"use client";

import { createContext, Fragment, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePerformanceDraft, usePerformanceDraftStore } from "../auth/performance-drafts";
import { CompetitionApiError, mutateCompetition } from "./api-client";
import type { CompetitionCommand, CompetitionMutationResult } from "./api";
import type { CompetitionDefinition } from "./domain";
import { formatStatsDate } from "../august-mvp-shell/stats/date-display";

export type CompetitionDraftCommand = CompetitionCommand & { action: "SAVE_DRAFT" | "DELETE_DRAFT" };
export function isCompetitionDraftCommand(command: CompetitionCommand): command is CompetitionDraftCommand {
  return command.action === "SAVE_DRAFT" || command.action === "DELETE_DRAFT";
}
type Accepted = Extract<CompetitionMutationResult, { ok: true }>;
type Outcome = Accepted & { originKey: string; originCurrent: boolean; navigate: boolean };
type Origin = { key: string; fingerprint: string; period: string; revision: number | null; form: { definition: CompetitionDefinition } };
type Recovery = { command: CompetitionDraftCommand; origin: Origin; message?: string };
type Storage = { recovery: Recovery | null; retained: Recovery[] };
type ContextValue = {
  pending: boolean;
  outcome: Outcome | null;
  begin: (command: CompetitionDraftCommand, origin: () => Origin) => void;
  finish: (commandId: string, revision: number | null, result: Accepted, navigate?: boolean) => boolean;
  reject: (commandId: string, revision: number | null, message: string) => void;
  discardRetained: (key: string) => void;
  registerOwner: (key: string) => () => void;
  panel: ReactNode;
};
const Context = createContext<ContextValue | null>(null);
const KEY = "drafts:recovery-context", CHANGED = "zpe:competition-draft-recovery-changed";
const EMPTY: Storage = { recovery: null, retained: [] };
const terminalMessage = "Draft deleted. Activity and Results are unchanged.";

/** The original command outlives its detail/editor, only in the existing agency/actor/capability-scoped tab store. */
export function CompetitionDraftRecoveryProvider({ children, scope }: { children: ReactNode; scope: string }) {
  const draft = usePerformanceDraft("competitions", KEY, "1", "draft-recovery", EMPTY), store = usePerformanceDraftStore();
  const [instance] = useState(() => ({})), [epoch, setEpoch] = useState(0), [owner, setOwner] = useState<string | null>(null);
  const [busy, setBusy] = useState(false), [error, setError] = useState<string | null>(null), [notice, setNotice] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const replayGeneration = useRef(0);
  useEffect(() => () => { replayGeneration.current++; }, []);
  const recovery = draft.value.recovery, retained = draft.value.retained;
  const { setValue } = draft;
  const read = useCallback((): Storage => (store.read("competitions", KEY)?.value as Storage | undefined) ?? EMPTY, [store]);
  const notify = useCallback((commandId: string, result?: Outcome, message?: string) => window.dispatchEvent(new CustomEvent(CHANGED,
    { detail: { source: instance, scope, commandId, result, message } })), [instance, scope]);
  const begin = useCallback((command: CompetitionDraftCommand, origin: () => Origin) => {
    const current = read();
    if (current.recovery && current.recovery.command.commandId !== command.commandId)
      throw new Error("Confirm the earlier draft request before another change.");
    const next = origin();
    if (next.revision === null || next.revision < 0) throw new Error("Competition context changed. Reload the page.");
    setValue({ recovery: { command, origin: next }, retained: current.retained.filter(item => item.origin.key !== next.key) });
    setError(null); setNotice(null);
  }, [read, setValue]);
  const finish = useCallback((commandId: string, revision: number | null, result: Accepted, navigate = false) => {
    const current = read(), original = current.recovery;
    if (!original || original.command.commandId !== commandId || original.origin.revision !== revision) return false;
    const entry = store.read("competitions", original.origin.key);
    let retained = current.retained;
    if (result.current?.state === "DELETED" && entry && entry.revision !== revision) {
      const value = entry.value as { definition?: CompetitionDefinition; pending?: unknown };
      if (value.definition && !value.pending) retained = [...retained.filter(item => item.origin.key !== original.origin.key),
        { ...original, origin: { ...original.origin, revision: entry.revision, form: { definition: value.definition } },
          message: "This draft was deleted. Newer unsaved changes were not applied." }];
    }
    store.clearIfRevision("competitions", original.origin.key, revision);
    const outcome = { ...result, originKey: original.origin.key, originCurrent: !entry || entry.revision === revision, navigate };
    setValue({ recovery: null, retained }); setOutcome(outcome);
    const message = result.current?.state === "DELETED" ? terminalMessage : "Original draft request confirmed.";
    setNotice(message); setError(null); notify(commandId, outcome, message); return true;
  }, [notify, read, setValue, store]);
  const reject = useCallback((commandId: string, revision: number | null, message: string) => {
    const current = read(), original = current.recovery;
    if (!original || original.command.commandId !== commandId || original.origin.revision !== revision) return;
    let origin = original.origin;
    const entry = store.read("competitions", origin.key), value = entry?.value as { definition?: CompetitionDefinition; pending?: unknown } | undefined;
    if (entry && value?.definition) origin = { ...origin, revision: entry.revision, form: { definition: value.definition } };
    setValue({ recovery: null, retained: [...current.retained.filter(item => item.origin.key !== origin.key), { ...original, origin, message }] });
    setNotice(`Draft request was not accepted. ${message}`); notify(commandId, undefined, message);
  }, [notify, read, setValue, store]);
  const discardRetained = useCallback((key: string) => {
    const current = read(), item = current.retained.find(value => value.origin.key === key);
    if (item) store.clearIfRevision("competitions", key, item.origin.revision);
    setValue({ recovery: current.recovery, retained: current.retained.filter(value => value.origin.key !== key) });
  }, [read, setValue, store]);
  const registerOwner = useCallback((key: string) => { setOwner(key); return () => setOwner(current => current === key ? null : current); }, []);
  useEffect(() => {
    const guard = (event: Event) => { if (recovery || busy) event.preventDefault(); };
    window.addEventListener("zpe:performance-before-leave", guard);
    return () => window.removeEventListener("zpe:performance-before-leave", guard);
  }, [busy, recovery]);
  useEffect(() => {
    function sync(event?: Event) {
      const detail = (event as CustomEvent<{ source?: object; scope?: string; commandId?: string; result?: Outcome; message?: string }> | undefined)?.detail;
      if (detail?.source === instance || detail && detail.scope !== scope) return;
      const current = read();
      if (JSON.stringify(current) !== JSON.stringify(draft.value)) { setValue(current); setEpoch(value => value + 1); }
      if (detail?.commandId === recovery?.command.commandId && !current.recovery) {
        replayGeneration.current++; setBusy(false); setError(null);
      }
      if (detail?.result) setOutcome(detail.result);
      if (detail?.message && !current.recovery) setNotice(detail.message);
    }
    window.addEventListener(CHANGED, sync); queueMicrotask(() => sync());
    return () => window.removeEventListener(CHANGED, sync);
  }, [draft.value, instance, read, recovery, scope, setValue]);
  async function reconcile() {
    const original = read().recovery; if (!original || busy) return;
    const request = ++replayGeneration.current; setBusy(true); setError(null);
    try { const result = await mutateCompetition(original.command, true);
      if (request !== replayGeneration.current) return;
      if (finish(original.command.commandId, original.origin.revision, result, true)) setEpoch(value => value + 1);
    } catch (failure) {
      if (request !== replayGeneration.current) return;
      const message = failure instanceof Error ? failure.message : "The original draft request is still unconfirmed.";
      setError(message);
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") {
        const current = read();
        if (current.recovery?.command.commandId === original.command.commandId && current.recovery.origin.revision === original.origin.revision) {
          if (store.revision("competitions", original.origin.key) === original.origin.revision)
            store.write("competitions", original.origin.key, original.origin.fingerprint, original.origin.period, { ...original.origin.form, pending: null });
          reject(original.command.commandId, original.origin.revision, message); setEpoch(value => value + 1);
        }
      }
    } finally { if (request === replayGeneration.current) setBusy(false); }
  }
  const panel = <>{recovery && owner !== recovery.origin.key ? <section className="competition__notice" role="status" aria-label="Earlier competition draft request">
    <h3>Confirm earlier draft request</h3><p>{recovery.origin.form.definition.name || "Competition draft"}</p>
    <p>The original request must be confirmed before another change.</p>
    <button type="button" className="competition__button" disabled={busy} onClick={() => void reconcile()}>{busy ? "Checking…" : "Check original draft request"}</button>
    {error ? <p role="alert" className="competition__field-error">{error}</p> : null}</section> : null}
    {retained.filter(item => item.origin.key !== owner).map(item => <section key={item.origin.key} className="competition__notice" aria-label="Retained competition draft">
      <h3>Retained competition draft</h3><p>{item.message}</p><details><summary>Inspect retained draft</summary>
        <p>{item.origin.form.definition.name || "Untitled competition"}</p><p>{formatStatsDate(item.origin.form.definition.startDate)} to {formatStatsDate(item.origin.form.definition.endDate)}</p>
        <ul>{item.origin.form.definition.metrics.map(rule => <li key={rule.id}>{rule.name || "Custom count"}: {rule.enabled ? `${rule.points} points` : "Not scored"} · multiplier {rule.multiplier} · factor {rule.factor}</li>)}</ul>
      </details><button type="button" className="competition__button" onClick={() => discardRetained(item.origin.key)}>Discard retained draft</button>
    </section>)}{notice ? <p className="competition__notice" role="status">{notice}</p> : null}</>;
  return <Context.Provider value={{ pending: Boolean(recovery) || busy, outcome, begin, finish, reject, discardRetained, registerOwner, panel }}><Fragment key={epoch}>{children}</Fragment></Context.Provider>;
}

export function useCompetitionDraftRecovery() {
  const value = useContext(Context); if (!value) throw new Error("Draft recovery requires its workspace provider."); return value;
}
export function useCompetitionDraftRecoveryOwner(key: string | null) {
  const { registerOwner } = useCompetitionDraftRecovery();
  useEffect(() => key ? registerOwner(key) : undefined, [key, registerOwner]);
}
