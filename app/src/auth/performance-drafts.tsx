"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuthSession } from "../auth";

export type PerformanceDraftKind = "positions" | "settings" | "reports" | "person-goals" | "competitions";

type DraftEntry = {
  actor: string;
  fingerprint: string;
  period: string;
  revision: number;
  value: unknown;
};

type DraftStore = {
  read: (kind: PerformanceDraftKind, key: string) => DraftEntry | null;
  write: <T>(kind: PerformanceDraftKind, key: string, fingerprint: string, period: string, value: T) => number;
  revision: (kind: PerformanceDraftKind, key: string) => number | null;
  clearIfRevision: (kind: PerformanceDraftKind, key: string, revision: number | null) => void;
  discard: (kind: PerformanceDraftKind, key: string) => void;
  revoke: (kind: PerformanceDraftKind) => void;
};

const DraftContext = createContext<DraftStore | null>(null);
export const clearPerformanceDraftsEvent = "zpe:performance-drafts-clear";
const permissions: Record<PerformanceDraftKind, readonly string[]> = {
  competitions: ["MANAGE_COMPETITION_SETUP"],
  "person-goals": ["EDIT_OFFICIAL_REP_GOALS", "ASSIGN_PERFORMANCE_POSITION_TO_REP"],
  positions: ["MANAGE_PERFORMANCE_POSITIONS"],
  settings: ["MANAGE_AGENCY_GOALS"],
  reports: ["SUBMIT_AGENCY_ALLSTATE_REPORT", "SUBMIT_AGENCY_VC_REPORT"],
};

function storageKey(kind: PerformanceDraftKind, key: string) { return `${kind}:${key}`; }

/** Drafts live only in this mounted provider. They are never written to device or server storage. */
export function PerformanceDraftProvider({ children }: { children: ReactNode }) {
  const { state } = useAuthSession();
  const actor = state.kind === "authenticated" && state.context.role === "ADMIN"
    ? `${state.context.user.agencyId}:${state.context.user.id}` : null;
  const entries = useRef(new Map<string, DraftEntry>());
  const counter = useRef(0);
  const authority = useRef<{ actor: string | null; capabilities: readonly string[] }>({ actor: null, capabilities: [] });
  useLayoutEffect(() => {
    authority.current = { actor, capabilities: state.kind === "authenticated" && state.context.role === "ADMIN"
      ? state.context.capabilities : [] };
  }, [actor, state]);
  const canUse = useCallback((kind: PerformanceDraftKind) => Boolean(actor &&
    state.kind === "authenticated" && state.context.role === "ADMIN" &&
    permissions[kind].every((permission) => state.context.capabilities.includes(permission))), [actor, state]);
  const currentAuthority = useCallback((kind: PerformanceDraftKind, expectedActor: string | null) =>
    Boolean(expectedActor && authority.current.actor === expectedActor &&
      permissions[kind].every((permission) => authority.current.capabilities.includes(permission))), []);

  useEffect(() => {
    if (state.kind === "loading" || state.kind === "sign-in-failed") return;
    if (state.kind === "protected" &&
      ["AUTH_PROVIDER_UNAVAILABLE", "SIGN_OUT_UNCONFIRMED"].includes(state.reason ?? "")) return;
    for (const [key, entry] of entries.current) {
      const kind = key.split(":", 1)[0] as PerformanceDraftKind;
      if (entry.actor !== actor || !canUse(kind)) entries.current.delete(key);
    }
  }, [actor, canUse, state]);

  useEffect(() => {
    function clearConfirmedSession() { entries.current.clear(); }
    window.addEventListener(clearPerformanceDraftsEvent, clearConfirmedSession);
    return () => window.removeEventListener(clearPerformanceDraftsEvent, clearConfirmedSession);
  }, []);

  useEffect(() => {
    function beforeUnload(event: BeforeUnloadEvent) {
      if (![...entries.current].some(([key, entry]) => entry.actor === actor &&
        canUse(key.split(":", 1)[0] as PerformanceDraftKind))) return;
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [actor, canUse]);

  const store = useMemo<DraftStore>(() => ({
    read: (_kind, key) => {
      if (!canUse(_kind)) return null;
      const entry = entries.current.get(storageKey(_kind, key));
      return entry?.actor === actor ? entry : null;
    },
    write: (kind, key, fingerprint, period, value) => {
      if (!actor || !canUse(kind) || !currentAuthority(kind, actor)) return -1;
      const revision = ++counter.current;
      entries.current.set(storageKey(kind, key), { actor, fingerprint, period, revision, value });
      return revision;
    },
    revision: (kind, key) => {
      if (!canUse(kind)) return null;
      const entry = entries.current.get(storageKey(kind, key));
      return entry?.actor === actor ? entry.revision : null;
    },
    clearIfRevision: (kind, key, revision) => {
      const entry = entries.current.get(storageKey(kind, key));
      if (revision !== null && entry?.actor === actor && entry.revision === revision) {
        entries.current.delete(storageKey(kind, key));
      }
    },
    discard: (kind, key) => {
      const entry = entries.current.get(storageKey(kind, key));
      if (entry?.actor === actor) entries.current.delete(storageKey(kind, key));
    },
    revoke: (kind) => {
      for (const [key, entry] of entries.current) {
        if (entry.actor === actor && key.startsWith(`${kind}:`)) entries.current.delete(key);
      }
    },
  }), [actor, canUse, currentAuthority]);

  return <DraftContext.Provider value={store}>{children}</DraftContext.Provider>;
}

export function usePerformanceDraftStore() {
  const store = useContext(DraftContext);
  if (!store) throw new Error("Performance drafts require PerformanceDraftProvider.");
  return store;
}

export function usePerformanceDraft<T extends object>(kind: PerformanceDraftKind, key: string,
  fingerprint: string, period: string, initial: T) {
  const store = usePerformanceDraftStore();
  const [entry, setEntry] = useState(() => store.read(kind, key));
  const compatible = entry?.fingerprint === fingerprint && entry.period === period;
  const [value, setLocalValue] = useState<T>(() => compatible ? entry.value as T : initial);
  const conflict = entry && !compatible ? entry : null;
  const setValue = useCallback((next: T) => {
    if (conflict) return;
    setLocalValue(next);
    if (JSON.stringify(next) === JSON.stringify(initial)) {
      store.discard(kind, key);
      setEntry(null);
    } else {
      const revision = store.write(kind, key, fingerprint, period, next);
      setEntry({ actor: "", fingerprint, period, revision, value: next });
    }
  }, [conflict, fingerprint, initial, key, kind, period, store]);
  const discard = useCallback(() => {
    store.discard(kind, key);
    setEntry(null);
    setLocalValue(initial);
  }, [initial, key, kind, store]);
  const restore = useCallback(() => {
    if (!conflict) return;
    const restored = conflict.value as T;
    const revision = store.write(kind, key, fingerprint, period, restored);
    setEntry({ actor: "", fingerprint, period, revision, value: restored });
    setLocalValue(restored);
  }, [conflict, fingerprint, key, kind, period, store]);
  const submittedRevision = useCallback(() => store.revision(kind, key), [key, kind, store]);
  const clearSubmitted = useCallback((revision: number | null) => {
    if (revision === null || store.revision(kind, key) !== revision) return false;
    store.clearIfRevision(kind, key, revision);
    setEntry(null);
    setLocalValue(initial);
    return true;
  }, [initial, key, kind, store]);
  return { value, setValue, conflict, discard, restore, submittedRevision, clearSubmitted };
}

export function DraftConflictNotice({ entry, saved, onRestore, onDiscard, disabled = false }: {
  entry: { value: unknown; period: string }; saved: unknown; onRestore: () => void; onDiscard: () => void;
  disabled?: boolean;
}) {
  return <div role="alert">
    <p>Saved information changed while this draft was open. Review both versions before continuing.</p>
    <details open><summary>Compare saved values and your draft</summary>
      <p>Current saved values</p><pre>{JSON.stringify(saved, null, 2)}</pre>
      <p>Your draft for {entry.period}</p><pre>{JSON.stringify(entry.value, null, 2)}</pre>
    </details>
    <button disabled={disabled} onClick={onRestore} type="button">Restore draft for review</button>
    <button disabled={disabled} onClick={onDiscard} type="button">Discard draft</button>
  </div>;
}
