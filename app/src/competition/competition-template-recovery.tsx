"use client";

import { createContext, Fragment, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { usePerformanceDraft, usePerformanceDraftStore } from "../auth/performance-drafts";
import { CompetitionApiError, COMPETITION_CHANGED } from "./api-client";
import type { TemplateCommand } from "./template-api";
import type { CompetitionTemplateSettings } from "./template-domain";
import { mutateCompetitionTemplate } from "./template-api-client";

type RetainedForm = { name: string; settings?: CompetitionTemplateSettings };
type RecoveryOrigin = { key: string; fingerprint: string; period: string; revision: number | null; form: RetainedForm };
type Recovery = { command: TemplateCommand; origin: RecoveryOrigin; message?: string };
type Storage = { recovery: Recovery | null; rejected: Recovery[] };
type RecoveryContext = { pending: boolean; blocked: boolean; begin: (command: TemplateCommand, origin: () => RecoveryOrigin) => void;
  finish: (commandId: string, originRevision: number | null, notice?: string) => void; discardRejected: (key: string) => void; registerOwner: (key: string) => () => void; panel: ReactNode };
const Context = createContext<RecoveryContext | null>(null);
const KEY = "templates:recovery-context", CHANGED = "zpe:competition-template-recovery-changed", EMPTY: Storage = { recovery: null, rejected: [] };

/** One unresolved template operation and its retained rejected forms, only in the existing actor-scoped tab lifetime. */
export function CompetitionTemplateRecoveryProvider({ children }: { children: ReactNode }) {
  const draft = usePerformanceDraft("competitions", KEY, "1", "template-recovery", EMPTY), store = usePerformanceDraftStore();
  const [instance] = useState(() => ({})), [epoch, setEpoch] = useState(0);
  const [owner, setOwner] = useState<string | null>(null), [busy, setBusy] = useState(false), [error, setError] = useState<string | null>(null), [notice, setNotice] = useState<string | null>(null);
  const recovery = draft.value.recovery, rejected = draft.value.rejected ?? [];
  const read = useCallback((): Storage => {
    const saved = store.read("competitions", KEY)?.value as Storage | undefined;
    return saved ? { recovery: saved.recovery, rejected: saved.rejected ?? [] } : EMPTY;
  }, [store]);
  const { setValue } = draft;
  const notify = useCallback((commandId: string, message?: string) => window.dispatchEvent(new CustomEvent(CHANGED, { detail: { source: instance, commandId, message } })), [instance]);
  const begin = useCallback((command: TemplateCommand, origin: () => RecoveryOrigin) => {
    const current = read();
    if (current.recovery && current.recovery.command.commandId !== command.commandId) throw new Error("Confirm the earlier template request before another template change.");
    const nextOrigin = origin();
    setValue({ recovery: { command, origin: nextOrigin }, rejected: current.rejected.filter((item) => item.origin.key !== nextOrigin.key) });
    setNotice(null); setError(null);
  }, [read, setValue]);
  const finish = useCallback((commandId: string, originRevision: number | null, message?: string) => {
    const current = read();
    if (current.recovery?.command.commandId === commandId && current.recovery.origin.revision === originRevision) {
      setValue({ recovery: null, rejected: current.rejected }); notify(commandId, message);
    }
  }, [notify, read, setValue]);
  const discardRejected = useCallback((key: string) => {
    const current = read(), retained = current.rejected.find((item) => item.origin.key === key);
    const entry = store.read("competitions", key);
    if (retained) store.clearIfRevision("competitions", key, entry && !(entry.value as { pending?: unknown }).pending ? entry.revision : retained.origin.revision);
    setValue({ recovery: current.recovery, rejected: current.rejected.filter((item) => item.origin.key !== key) });
  }, [read, setValue, store]);
  const registerOwner = useCallback((key: string) => { setOwner(key); return () => setOwner((current) => current === key ? null : current); }, []);
  useEffect(() => {
    const guard = (event: Event) => { if (recovery || busy) event.preventDefault(); };
    window.addEventListener("zpe:performance-before-leave", guard);
    return () => window.removeEventListener("zpe:performance-before-leave", guard);
  }, [busy, recovery]);
  useEffect(() => {
    function sync(event?: Event) {
      const detail = (event as CustomEvent<{ source?: object; commandId?: string; message?: string }> | undefined)?.detail;
      if (detail?.source === instance) return;
      const current = read();
      if (JSON.stringify(current) !== JSON.stringify(draft.value)) {
        setValue(current);
        // A late callback belonged to an unmounted view. Re-read originating hook
        // entries too, rather than leaving their old local pending state mounted.
        setEpoch((value) => value + 1);
      }
      if (detail?.message && recovery?.command.commandId === detail.commandId && !current.recovery) setNotice(detail.message);
    }
    window.addEventListener(CHANGED, sync);
    queueMicrotask(() => sync());
    return () => window.removeEventListener(CHANGED, sync);
  }, [draft.value, instance, read, recovery, setValue]);
  async function reconcile() {
    const original = read().recovery; if (!original || busy) return;
    setBusy(true); setError(null);
    try {
      const result = await mutateCompetitionTemplate(original.command, true);
      store.clearIfRevision("competitions", original.origin.key, original.origin.revision);
      const message = result.current.state === "DELETED" ? "Template was deleted. Existing competitions are unchanged." : "Original template request confirmed.";
      finish(original.command.commandId, original.origin.revision, message); setNotice(message);
      window.dispatchEvent(new Event(COMPETITION_CHANGED));
    } catch (failure) {
      const message = failure instanceof Error ? failure.message : "The original template request is still unconfirmed.";
      setError(message);
      const current = read();
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION" && current.recovery?.command.commandId === original.command.commandId && current.recovery.origin.revision === original.origin.revision) {
        if (original.command.action === "DELETE_TEMPLATE") {
          store.clearIfRevision("competitions", original.origin.key, original.origin.revision); finish(original.command.commandId, original.origin.revision);
          setNotice(`Template deletion was not accepted. ${message}`); return;
        }
        let origin = original.origin;
        if (store.revision("competitions", origin.key) === origin.revision) {
          const revision = store.write("competitions", origin.key, origin.fingerprint, origin.period, { ...origin.form, pending: null });
          origin = { ...origin, revision };
        }
        setValue({ recovery: null, rejected: [...current.rejected.filter((item) => item.origin.key !== origin.key), { ...original, origin, message }] });
        notify(original.command.commandId);
      }
    } finally { setBusy(false); }
  }
  const panel = <>{recovery && owner !== recovery.origin.key ? <section className="competition__notice" aria-label="Earlier template request" role="status"><h3>Confirm earlier template request</h3>
    <p>{recovery.origin.form.name || "Template change"}</p><p>The original request must be confirmed before another change.</p>
    <button className="competition__button" disabled={busy} onClick={() => void reconcile()}>{busy ? "Checking…" : "Check original template request"}</button>
    {error ? <p className="competition__field-error" role="alert">{error}</p> : null}</section> : null}
    {rejected.filter((item) => item.origin.key !== owner).map((item) => <section key={item.origin.key} className="competition__notice" aria-label="Retained template draft"><h3>Retained template draft</h3><p>{item.message}</p>
      <details><summary>Inspect retained template draft</summary><p>{item.origin.form.name}</p>{item.origin.form.settings ? <ul>{item.origin.form.settings.metrics.map((rule) => <li key={rule.id}>{rule.name || "Custom count"}: {rule.enabled ? `${rule.points} points ${rule.mode === "UNIT" ? "per unit" : "at daily goal"}` : "Not scored"} · multiplier {rule.multiplier} · factor {rule.factor}{rule.definition ? ` · ${rule.definition}` : ""}</li>)}</ul> : <p>Source competition: {"contestId" in item.command ? item.command.contestId : "Unavailable"}</p>}</details>
      <p>{item.command.action === "SAVE_RULES_AS_TEMPLATE" ? "Return to the source competition to review its current saved rules, when available." : item.command.action === "SAVE_TEMPLATE" && !item.command.templateId ? "Use Create template to review the retained form." : "Use Edit template to review against the current saved version, when available."} Other templates remain usable.</p>
      <button className="competition__button" onClick={() => discardRejected(item.origin.key)}>Discard retained template draft</button>
    </section>)}
    {notice ? <p className="competition__notice" role="status">{notice}</p> : null}</>;
  return <Context.Provider value={{ pending: Boolean(recovery) || busy, blocked: Boolean(recovery) || busy, begin, finish, discardRejected, registerOwner, panel }}><Fragment key={epoch}>{children}</Fragment></Context.Provider>;
}

export function useCompetitionTemplateRecovery() {
  const context = useContext(Context); if (!context) throw new Error("Template recovery requires its workspace provider."); return context;
}
export function useCompetitionTemplateRecoveryOwner(key: string | null) {
  const { registerOwner } = useCompetitionTemplateRecovery();
  useEffect(() => key ? registerOwner(key) : undefined, [key, registerOwner]);
}
