"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { usePerformanceDraft, usePerformanceDraftStore } from "../auth/performance-drafts";
import { requestPerformanceDeparture } from "../auth/performance-leave-request";
import { CompetitionApiError, COMPETITION_CHANGED } from "./api-client";
import type { CompetitionDetail } from "./api";
import type { CompetitionTemplate, CompetitionTemplateSettings } from "./template-domain";
import type { TemplateCommand, TemplateCopySnapshot, TemplateListSnapshot } from "./template-api";
import { loadCompetitionTemplate, loadCompetitionTemplates, mutateCompetitionTemplate } from "./template-api-client";
import { CompetitionMetricEditor } from "./competition-metric-editor";
import { freshCompetitionMetrics } from "./competition-workspace-model";
import { validateCompetitionScoringSettings } from "./validation";
import { useCompetitionTemplateRecovery, useCompetitionTemplateRecoveryOwner } from "./competition-template-recovery";

const errorMessage = (error: unknown) => error instanceof Error ? error.message : "Templates are unavailable. Try again.";
function Button({ primary, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return <button className={`competition__button${primary ? " competition__button--primary" : ""}`} {...props} />;
}
function useTemplateGuard(blocked: boolean, dirty = false) {
  useEffect(() => {
    const guard = (event: Event) => { if (blocked || dirty && !window.confirm("Leave this unsaved template? It will stay in this tab.")) event.preventDefault(); };
    window.addEventListener("zpe:performance-before-leave", guard);
    return () => window.removeEventListener("zpe:performance-before-leave", guard);
  }, [blocked, dirty]);
}
function identity(snapshot: { agencyId: string; userId: string }, actor: { agencyId: string; id: string }) {
  if (snapshot.agencyId !== actor.agencyId || snapshot.userId !== actor.id) throw new Error("Template context changed. Reload the page.");
}
type TemplateDraft = { name: string; settings: CompetitionTemplateSettings; pending: TemplateCommand | null };

function TemplateEditor({ template, onSaved, onCancel, onPending }: { template: CompetitionTemplate | null;
  onSaved: (notice?: string) => void; onCancel: () => void; onPending: (value: boolean) => void }) {
  const initial: TemplateDraft = { name: template?.name ?? "", settings: template?.settings ?? { metrics: freshCompetitionMetrics(), pyramidBonusEnabled: false }, pending: null };
  const key = `template:${template?.id ?? "new"}`, fingerprint = String(template?.version ?? 0);
  const draft = usePerformanceDraft("competitions", key, fingerprint, "template", initial), recovery = useCompetitionTemplateRecovery(), store = usePerformanceDraftStore();
  useCompetitionTemplateRecoveryOwner(key);
  const [busy, setBusy] = useState(false), [error, setError] = useState<Error | null>(null), [attempted, setAttempted] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null), feedback = useRef<HTMLDivElement>(null);
  const [knownRejected, setKnownRejected] = useState<string | null>(null);
  const retained = (draft.conflict?.value as TemplateDraft | undefined) ?? draft.value;
  const { name, settings } = retained;
  const originalPending = retained.pending;
  const pending = originalPending?.commandId === knownRejected ? null : originalPending;
  const dirty = name !== initial.name || JSON.stringify(settings) !== JSON.stringify(initial.settings);
  const issues = validateCompetitionScoringSettings(settings, { allowNoEnabledScoring: true });
  const locked = busy || Boolean(pending) || Boolean(draft.conflict);
  useTemplateGuard(busy || Boolean(pending), dirty);
  useEffect(() => { onPending(busy || Boolean(pending)); return () => onPending(false); }, [busy, onPending, pending]);
  useEffect(() => { if (!busy && (error || pending)) feedback.current?.focus(); }, [busy, error, pending]);
  useEffect(() => {
    if (knownRejected && !draft.conflict && draft.value.pending?.commandId === knownRejected)
      queueMicrotask(() => draft.setValue({ ...draft.value, pending: null }));
  }, [draft, knownRejected]);
  function update(next: Partial<TemplateDraft>) { draft.setValue({ ...draft.value, ...next, pending: null }); setError(null); }
  async function send(command: TemplateCommand) {
    if (busy) return;
    setBusy(true); setError(null); let revision: number | null = null;
    try { recovery.begin(command, () => { draft.setValue({ name, settings, pending: command }); revision = draft.submittedRevision(); return { key, fingerprint, period: "template", revision, form: { name, settings } }; });
      const result = await mutateCompetitionTemplate(command, Boolean(pending)); draft.clearSubmitted(revision); recovery.finish(command.commandId, revision, result.current.state === "DELETED" ? "Template was deleted. Existing competitions are unchanged." : "Template saved.");
      onSaved(result.current.state === "DELETED" ? "Template was deleted. Existing competitions are unchanged." : "Template saved."); }
    catch (failure) { setError(failure instanceof Error ? failure : new Error(errorMessage(failure)));
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") {
        recovery.finish(command.commandId, revision, `Original template request was not accepted. ${failure.message}`);
        if (revision !== null && store.revision("competitions", key) === revision) {
          if (draft.conflict) { draft.restore(); setKnownRejected(command.commandId); }
          else draft.setValue({ name, settings, pending: null });
        }
      } }
    finally { setBusy(false); }
  }
  function save(event: FormEvent) {
    event.preventDefault(); setAttempted(true);
    if (!name.trim()) { nameRef.current?.focus(); return; }
    if (locked || issues.length) return;
    void send({ action: "SAVE_TEMPLATE", ...(template ? { templateId: template.id } : {}), commandId: crypto.randomUUID(),
      expectedVersion: template?.version ?? null, name, settings });
  }
  return <form className="competition__panel" aria-label="Template settings" noValidate onSubmit={save}>
    <div className="competition__title"><h2>{template ? "Edit template" : "Create template"}</h2><span className="competition__badge">Reusable rules</span></div>
    {draft.conflict ? <div className="competition__notice competition__notice--error" role="alert"><p>This template changed. Your form is retained.</p>
      {!pending ? <div className="competition__actions"><Button onClick={draft.restore} type="button">Restore template for review</Button><Button onClick={draft.discard} type="button">Discard template changes</Button></div> : <p>Confirm the original request before reviewing another version.</p>}</div> : null}
    <fieldset disabled={locked}>
      <label className="competition__section">Template name<input ref={nameRef} autoComplete="off" maxLength={100} value={name} onChange={(event) => update({ name: event.target.value })} aria-invalid={attempted && !name.trim()} /></label>
      {attempted && !name.trim() ? <p className="competition__field-error" role="alert">Enter a template name.</p> : null}
      <div className="competition__section"><CompetitionMetricEditor metrics={settings.metrics} baselineMetrics={initial.settings.metrics} pyramidBonusEnabled={settings.pyramidBonusEnabled}
        onChange={(metrics, pyramidBonusEnabled) => update({ settings: { metrics, pyramidBonusEnabled } })} issues={attempted ? issues : []} disabled={locked} /></div>
    </fieldset>
    <div ref={feedback} tabIndex={-1} aria-label="Template request status">
      {error ? <div role="alert" className="competition__notice competition__notice--error"><p>{error.message}</p>
        {!pending && error instanceof CompetitionApiError && ["CONFLICT", "NOT_FOUND"].includes(error.reason) ? <Button type="button" onClick={() => onSaved()}>Load current templates</Button> : null}</div> : null}
      {pending ? <div className="competition__notice" role="status"><p>{busy ? "Checking the original template request…" : "Confirm the original request before another change."}</p>
        {!busy ? <Button type="button" onClick={() => void send(pending)}>Check original template request</Button> : null}</div> : null}
    </div>
    <div className="competition__actions competition__form-footer"><Button primary disabled={locked} type="submit">{busy ? "Saving…" : "Save template"}</Button>
      <Button disabled={locked} type="button" onClick={() => { if (requestPerformanceDeparture()) onCancel(); }}>Cancel</Button>
      {dirty && !locked ? <Button type="button" onClick={() => { draft.discard(); recovery.discardRejected(key); }}>Discard changes</Button> : null}
      <span className="competition__hint">{dirty ? "Unsaved changes" : template ? `Saved · version ${template.version}` : "Not saved"}</span></div>
  </form>;
}

export function CompetitionTemplates({ actor, onUse, onPending }: { actor: { agencyId: string; id: string };
  onUse: (copy: TemplateCopySnapshot) => void; onPending: (value: boolean) => void }) {
  const [list, setList] = useState<TemplateListSnapshot | null>(null), [editing, setEditing] = useState<CompetitionTemplate | "new" | null>(null);
  const [busy, setBusy] = useState(false), [error, setError] = useState<string | null>(null), [notice, setNotice] = useState<string | null>(null);
  const recovery = useCompetitionTemplateRecovery(), store = usePerformanceDraftStore();
  const generation = useRef(0), mounted = useRef(true);
  const operation = usePerformanceDraft<{ pending: TemplateCommand | null }>("competitions", "templates:operation", "1", "templates", { pending: null });
  const pending = operation.value.pending;
  useCompetitionTemplateRecoveryOwner(pending ? "templates:operation" : null);
  useTemplateGuard(busy || Boolean(pending));
  useEffect(() => { onPending(busy || Boolean(pending)); return () => onPending(false); }, [busy, onPending, pending]);
  const refresh = useCallback(async () => {
    const request = ++generation.current; setBusy(true); setError(null);
    try { const next = await loadCompetitionTemplates(); identity(next, actor); if (mounted.current && request === generation.current) setList(next); }
    catch (failure) { if (mounted.current && request === generation.current) { setList(null); setError(errorMessage(failure)); } }
    finally { if (mounted.current && request === generation.current) setBusy(false); }
  }, [actor]);
  const invalidate = useCallback(() => { mounted.current = false; generation.current++; }, []);
  useEffect(() => { mounted.current = true; queueMicrotask(() => { if (mounted.current) void refresh(); }); return invalidate; }, [invalidate, refresh]);
  useEffect(() => {
    const changed = () => { if (!editing && !busy && !pending) void refresh(); };
    window.addEventListener(COMPETITION_CHANGED, changed); return () => window.removeEventListener(COMPETITION_CHANGED, changed);
  }, [busy, editing, pending, refresh]);
  async function open(id: string, version: number, use: boolean) {
    if (busy || pending || !requestPerformanceDeparture()) return;
    const request = ++generation.current; setBusy(true); setError(null); setNotice(null);
    try { const copy = await loadCompetitionTemplate(id, version); identity(copy, actor);
      if (!mounted.current || request !== generation.current) return;
      if (use) onUse(copy); else setEditing(copy.template);
    } catch (failure) { if (mounted.current && request === generation.current) setError(errorMessage(failure)); }
    finally { if (mounted.current && request === generation.current) setBusy(false); }
  }
  async function sendDelete(command: TemplateCommand) {
    if (busy) return;
    setBusy(true); setError(null); let revision: number | null = null;
    try { recovery.begin(command, () => { operation.setValue({ pending: command }); revision = operation.submittedRevision(); return { key: "templates:operation", fingerprint: "1", period: "templates", revision,
      form: { name: "templateId" in command ? list?.templates.find((item) => item.id === command.templateId)?.name ?? "Template deletion" : "Template change" } }; });
      const result = await mutateCompetitionTemplate(command, Boolean(pending)); operation.clearSubmitted(revision); recovery.finish(command.commandId, revision, result.current.state === "DELETED" ? "Template deleted. Existing competitions are unchanged." : "Original template request confirmed.");
      setNotice(result.current.state === "DELETED" ? "Template deleted. Existing competitions are unchanged." : "Original request confirmed."); await refresh(); }
    catch (failure) { setError(errorMessage(failure)); if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") {
      if (revision !== null && store.revision("competitions", "templates:operation") === revision) operation.setValue({ pending: null });
      recovery.finish(command.commandId, revision);
    } }
    finally { if (mounted.current) setBusy(false); }
  }
  if (editing) return <TemplateEditor key={editing === "new" ? "new" : `${editing.id}:${editing.version}`} template={editing === "new" ? null : editing}
    onPending={onPending} onCancel={() => setEditing(null)} onSaved={(message) => { setNotice(message ?? null); setEditing(null); void refresh(); }} />;
  return <section className="competition__panel"><div className="competition__title"><div><h2>Templates</h2><p className="competition__hint">Reusable scoring rules. Each use creates an independent competition.</p></div>
    <Button primary disabled={busy || Boolean(pending) || recovery.blocked} onClick={() => { if (requestPerformanceDeparture()) { setNotice(null); setEditing("new"); } }}>Create template</Button></div>
    {error ? <div className="competition__notice competition__notice--error" role="alert"><p>{error}</p>{!pending ? <Button onClick={() => void refresh()}>Try again</Button> : null}</div> : null}
    {notice ? <p role="status" className="competition__notice">{notice}</p> : null}
    {pending ? <div className="competition__notice" role="status"><p>{busy ? "Checking the original template request…" : "Confirm the original request before another change."}</p>
      {!busy ? <Button onClick={() => void sendDelete(pending)}>Check original template request</Button> : null}</div> : null}
    {busy && !list ? <p role="status">Loading templates…</p> : list && !list.templates.length ? <p className="competition__hint">No templates yet.</p> : null}
    {list?.templates.length ? <ul className="competition__record-list">{list.templates.map((template) => <li key={template.id}><div><strong>{template.name}</strong></div>
      <div className="competition__actions"><Button disabled={busy || Boolean(pending) || recovery.blocked} onClick={() => void open(template.id, template.version, true)}>Use template</Button>
        <Button disabled={busy || Boolean(pending) || recovery.blocked} onClick={() => void open(template.id, template.version, false)}>Edit template</Button>
        <Button disabled={busy || Boolean(pending) || recovery.blocked} onClick={() => { if (window.confirm(`Delete “${template.name}”? Existing competitions and Results will not change.`)) void sendDelete({ action: "DELETE_TEMPLATE", templateId: template.id, commandId: crypto.randomUUID(), expectedVersion: template.version }); }}>Delete template</Button></div></li>)}</ul> : null}
  </section>;
}

export function SaveRulesAsTemplate({ detail, onPending, blocked = false, onEditingChange }: { detail: CompetitionDetail; onPending: (value: boolean) => void; blocked?: boolean; onEditingChange?: (value: boolean) => void }) {
  const key = `template:from:${detail.summary.id}`, fingerprint = String(detail.summary.version);
  const draft = usePerformanceDraft<{ name: string; pending: TemplateCommand | null }>("competitions", key, fingerprint, "template-copy", { name: "", pending: null }), recovery = useCompetitionTemplateRecovery(), store = usePerformanceDraftStore();
  useCompetitionTemplateRecoveryOwner(key);
  const retained = (draft.conflict?.value as { name: string; pending: TemplateCommand | null } | undefined) ?? draft.value;
  const [open, setOpen] = useState(Boolean(retained.name || retained.pending)), [busy, setBusy] = useState(false), [error, setError] = useState<string | null>(null), [saved, setSaved] = useState(false);
  const [knownRejected, setKnownRejected] = useState<string | null>(null);
  const name = retained.name, pending = retained.pending?.commandId === knownRejected ? null : retained.pending;
  useTemplateGuard(busy || Boolean(pending), open && Boolean(name));
  useEffect(() => { onPending(busy || Boolean(pending)); return () => onPending(false); }, [busy, onPending, pending]);
  useEffect(() => { onEditingChange?.(open); return () => onEditingChange?.(false); }, [onEditingChange, open]);
  useEffect(() => {
    if (knownRejected && !draft.conflict && draft.value.pending?.commandId === knownRejected)
      queueMicrotask(() => draft.setValue({ ...draft.value, pending: null }));
  }, [draft, knownRejected]);
  async function send(command: TemplateCommand) {
    if (busy) return; setBusy(true); setError(null); let revision: number | null = null;
    try { recovery.begin(command, () => { draft.setValue({ name, pending: command }); revision = draft.submittedRevision(); return { key, fingerprint, period: "template-copy", revision, form: { name } }; });
      const result = await mutateCompetitionTemplate(command, Boolean(pending)); draft.clearSubmitted(revision); recovery.finish(command.commandId, revision, result.current.state === "DELETED" ? "Template was deleted. Existing competitions are unchanged." : "Template saved."); setOpen(false); setSaved(result.current.state === "AVAILABLE");
      if (result.current.state === "DELETED") setError("Template was deleted. Existing competitions are unchanged."); }
    catch (failure) { setError(errorMessage(failure)); if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") {
      recovery.finish(command.commandId, revision, `Original template request was not accepted. ${failure.message}`);
      if (revision !== null && store.revision("competitions", key) === revision) {
        if (draft.conflict) { draft.restore(); setKnownRejected(command.commandId); } else draft.setValue({ name, pending: null });
      }
    } }
    finally { setBusy(false); }
  }
  return <div className="competition__section">{!open ? <Button disabled={blocked} onClick={() => { setSaved(false); setOpen(true); }}>Save rules as template</Button> : <form className="competition__inline-form" onSubmit={(event) => { event.preventDefault(); if (!name.trim() || busy || pending || draft.conflict || blocked) return;
    void send({ action: "SAVE_RULES_AS_TEMPLATE", commandId: crypto.randomUUID(), name, contestId: detail.summary.id, expectedContestVersion: detail.summary.version }); }}>
    <label>Template name<input disabled={busy || Boolean(pending) || Boolean(draft.conflict) || blocked} value={name} required maxLength={100} onChange={(event) => draft.setValue({ name: event.target.value, pending: null })} /></label>
    <Button primary disabled={busy || Boolean(pending) || Boolean(draft.conflict) || blocked} type="submit">Save template</Button><Button disabled={busy || Boolean(pending) || blocked} type="button" onClick={() => { draft.discard(); setOpen(false); }}>Cancel</Button>
  </form>}{saved ? <p role="status" className="competition__hint">Template saved.</p> : null}
    {draft.conflict ? <div className="competition__notice" role="alert"><p>The competition version changed. {pending ? "Confirm the original template request before continuing." : "Reload its confirmed rules before saving a template."}</p>{!pending ? <Button type="button" onClick={draft.discard}>Discard template request</Button> : null}</div> : null}
    {error ? <p role="alert" className="competition__field-error">{error}</p> : null}
    {pending ? <div role="status" className="competition__notice"><p>{busy ? "Checking the original template request…" : "Confirm the original template request before continuing."}</p>{!busy ? <Button onClick={() => void send(pending)}>Check original template request</Button> : null}</div> : null}
  </div>;
}
