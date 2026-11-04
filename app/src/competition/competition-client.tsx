"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AuthControls, useAuthSession } from "../auth";
import { usePerformanceDraft, usePerformanceDraftStore } from "../auth/performance-drafts";
import { requestPerformanceDeparture } from "../auth/performance-leave-request";
import { SurfaceBrand, SurfaceNavigation } from "../august-mvp-shell/shell-navigation";
import { formatStatsDate, formatStatsMonth, formatStatsSavedAt } from "../august-mvp-shell/stats/date-display";
import type { CompetitionBoard, CompetitionCommand, CompetitionCurrentState, CompetitionDetail, CompetitionResultsSnapshot, CompetitionScoringPreview, CompetitionSnapshot } from "./api";
import { COMPETITION_CHANGED, CompetitionApiError, loadCompetition, loadCompetitionResults, mutateCompetition, previewCompetitionScoring } from "./api-client";
import { COMPETITION_DAILY_GOAL_METRICS, COMPETITION_METRIC_LABELS,
  type CompetitionDefinition, type CompetitionGoalSnapshot, type CompetitionMetricRule, type CompetitionPrivateScore } from "./domain";
import { formatExactPoints, formatRankedPoints } from "./format";
import { formatConfiguredCompetitionDecimal } from "./configured-value-display";
import { competitionSetupHref } from "./context-link";
import { validateCompetitionDefinition, validateCompetitionScoringRevision } from "./validation";
import { activityContextHref } from "../august-mvp-shell/activity/activity-context-navigation";
import { CompetitionMetricEditor } from "./competition-metric-editor";
import { CompetitionPointsDrawer } from "./competition-points-drawer";
import { CompetitionTemplates, SaveRulesAsTemplate } from "./competition-templates";
import { competitionFromTemplate, freshCompetitionDefinition } from "./competition-workspace-model";
import { loadCompetitionLeaderboard } from "./leaderboard-api-client";
import type { CompetitionLeaderboardSnapshot } from "./leaderboard-api";
import type { TemplateCopySnapshot } from "./template-api";
import { CompetitionTemplateRecoveryProvider, useCompetitionTemplateRecovery } from "./competition-template-recovery";
import { CompetitionDraftRecoveryProvider, isCompetitionDraftCommand, useCompetitionDraftRecovery, useCompetitionDraftRecoveryOwner } from "./competition-draft-recovery";
import { CompetitionResultsIndex } from "./competition-results-index";
import "./competition.css";

type Mode = "setup" | "leaderboard" | "templates" | "results";
const stateLabels = { DRAFT: "Draft", UPCOMING: "Upcoming", ACTIVE: "Active", AWAITING_FINALIZATION: "Awaiting finalization", FINALIZED: "Finalized", DEACTIVATED: "Deactivated" };
function dateRange(definition: { startDate: string; endDate: string }) {
  return `${formatStatsDate(definition.startDate)} to ${formatStatsDate(definition.endDate)}`;
}
function message(error: unknown) { return error instanceof Error ? error.message : "Competition data is unavailable. Try again."; }
function Button({ primary = false, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return <button className={`competition__button${primary ? " competition__button--primary" : ""}`} {...props} />;
}
function CompetitionLink({ href, children, className, onNavigate }: { href: string; children: React.ReactNode; className?: string; onNavigate?: () => void }) {
  return <Link href={href} className={className} onClick={(event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!requestPerformanceDeparture()) { event.preventDefault(); return; }
    onNavigate?.();
  }}>{children}</Link>;
}
function Notice({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  return <div className={`competition__notice${error ? " competition__notice--error" : ""}`} role={error ? "alert" : "status"}>{children}</div>;
}
function tabKey(event: React.KeyboardEvent<HTMLButtonElement>) {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  const buttons = [...event.currentTarget.parentElement!.querySelectorAll<HTMLButtonElement>('button[role="tab"]:not(:disabled)')];
  const current = buttons.indexOf(event.currentTarget);
  const index = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (current + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
  event.preventDefault(); buttons[index]?.focus(); buttons[index]?.click();
}
export function CompetitionRules({ definition, open = false }: { definition: CompetitionDefinition; open?: boolean }) {
  const rules = definition.metrics.filter((rule) => rule.enabled);
  return <details className="competition__rules" open={open || undefined}><summary>Scoring rules</summary>
    {rules.length ? <div className="competition__scroll"><table><thead><tr><th>Metric</th><th>Points</th><th>Multiplier</th><th>Factor</th><th>Board</th></tr></thead>
      <tbody>{rules.map((rule) => <tr key={rule.id}><td>{rule.name}{rule.kind === "CUSTOM" ? <p className="competition__hint">{rule.definition}</p> : null}</td>
        <td>{formatConfiguredCompetitionDecimal(rule.points)} {rule.mode === "UNIT" ? "per unit" : "at goal"}</td><td>× {formatConfiguredCompetitionDecimal(rule.multiplier)}</td><td>× {formatConfiguredCompetitionDecimal(rule.factor)}</td><td>{rule.showOnBoard ? "Shown" : "Hidden"}</td></tr>)}</tbody></table></div> : !definition.pyramidBonusEnabled ? <p className="competition__hint">All scoring is off.</p> : null}
    {definition.pyramidBonusEnabled ? <p className="competition__hint">Daily Pyramid: 0 / 150 / 200 / 250 / 300 points for 0 / 1 / 2 / 3 / 4 goals met.</p> : null}
    <p className="competition__hint">Total points decide placement. Goal progress is uncapped; exact ties share a rank. Working hours do not scale points or goals.</p>
  </details>;
}

function useLeaveGuard(blocked: boolean, dirty: boolean) {
  useEffect(() => {
    function guard(event: Event) {
      if (blocked || dirty && !window.confirm("Leave this unsaved competition draft? It will stay in this tab.")) event.preventDefault();
    }
    window.addEventListener("zpe:performance-before-leave", guard);
    return () => window.removeEventListener("zpe:performance-before-leave", guard);
  }, [blocked, dirty]);
}

type SetupDraft = { definition: CompetitionDefinition; pending: CompetitionCommand | null };
function CompetitionEditor({ snapshot, detail, seed, onConfirmed, onPending, onTemplatePending, onCancel, onDiscardNew }: { snapshot: CompetitionSnapshot; detail: CompetitionDetail | null;
  seed?: { key: string; definition: CompetitionDefinition } | null; onConfirmed: (contestId: string, current?: CompetitionCurrentState) => void; onPending: (pending: boolean) => void; onTemplatePending: (pending: boolean) => void; onCancel?: () => void; onDiscardNew?: () => void }) {
  const active = detail?.summary.state === "ACTIVE";
  const [initial] = useState<SetupDraft>(() => ({ definition: detail?.definition ?? seed?.definition ?? freshCompetitionDefinition(snapshot.today, snapshot.eligibleReps.map((rep) => rep.id)), pending: null }));
  const draftKey = active ? `scoring:${detail.summary.id}` : detail?.summary.id ?? seed?.key ?? "new";
  const draft = usePerformanceDraft("competitions", draftKey, String(detail?.summary.version ?? 0), "competition", initial);
  const draftRecovery = useCompetitionDraftRecovery();
  useCompetitionDraftRecoveryOwner(active ? null : draftKey);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const store = usePerformanceDraftStore();
  const [knownRejected, setKnownRejected] = useState<string | null>(null);
  const retained = (draft.conflict?.value as SetupDraft | undefined) ?? draft.value;
  const definition = retained.definition, pending = retained.pending?.commandId === knownRejected ? null : retained.pending;
  const [busy, setBusy] = useState(false), [error, setError] = useState<CompetitionApiError | Error | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [validationAttempt, setValidationAttempt] = useState(0), formRef = useRef<HTMLFormElement>(null);
  const [preview, setPreview] = useState<CompetitionScoringPreview | null>(null);
  const previewGeneration = useRef(0), previewAbort = useRef<AbortController | null>(null), previewRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const issues = active ? validateCompetitionScoringRevision(initial.definition, definition) : validateCompetitionDefinition(definition);
  const dirty = JSON.stringify(definition) !== JSON.stringify(initial.definition);
  const [copyingRules, setCopyingRules] = useState(false);
  const locked = busy || Boolean(pending) || Boolean(draft.conflict) || copyingRules || draftRecovery.pending;
  const blockingCompetition = error instanceof CompetitionApiError && error.reason === "OVERLAP" ? error.blockingCompetition : undefined;
  const blockingCompetitionHref = blockingCompetition ? competitionSetupHref(blockingCompetition.id) : null;
  useLeaveGuard(busy || Boolean(pending), dirty);
  useEffect(() => { onPending(busy || Boolean(pending) || active && dirty); return () => onPending(false); }, [busy, onPending, pending, active, dirty]);
  useEffect(() => () => { previewGeneration.current++; previewAbort.current?.abort(); }, []);
  useEffect(() => { if (preview) { previewRef.current?.focus({ preventScroll: true }); previewRef.current?.scrollIntoView({ block: "nearest" }); } }, [preview]);
  useEffect(() => {
    if (busy || !error && !pending) return;
    feedbackRef.current?.focus({ preventScroll: true });
    feedbackRef.current?.scrollIntoView({ block: "nearest" });
  }, [busy, error, pending]);
  useEffect(() => {
    if (knownRejected && !draft.conflict && draft.value.pending?.commandId === knownRejected)
      queueMicrotask(() => draft.setValue({ ...draft.value, pending: null }));
  }, [draft, knownRejected]);
  useEffect(() => {
    if (!validationAttempt) return;
    const timer = requestAnimationFrame(() => { requestAnimationFrame(() => {
      const first = issues[0]; if (!first) return;
      const controls = formRef.current?.querySelectorAll<HTMLElement>("[data-competition-path], [data-metric-path]");
      const target = [...controls ?? []].find((node) => node.dataset.competitionPath === first.path || node.dataset.metricPath === first.path);
      target?.focus(); target?.scrollIntoView({ block: "nearest" });
    }); });
    return () => cancelAnimationFrame(timer);
    // A submit is the focus boundary; typing must not move focus to another field.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validationAttempt]);

  function update(next: CompetitionDefinition) { previewGeneration.current++; previewAbort.current?.abort(); setPreview(null); draft.setValue({ definition: next, pending: null }); setError(null); }
  async function send(command: CompetitionCommand) {
    if (busy) return;
    setBusy(true); setError(null);
    let revision: number | null = null;
    try {
      if (isCompetitionDraftCommand(command)) draftRecovery.begin(command, () => {
        draft.setValue({ definition, pending: command }); revision = draft.submittedRevision();
        return { key: draftKey, fingerprint: String(detail?.summary.version ?? 0), period: "competition", revision, form: { definition } };
      }); else { draft.setValue({ definition, pending: command }); revision = draft.submittedRevision(); }
      const result = await mutateCompetition(command, Boolean(pending));
      const cleared = draft.clearSubmitted(revision);
      const reconciled = command.action === "SAVE_DRAFT" || command.action === "DELETE_DRAFT" ? draftRecovery.finish(command.commandId, revision, result) : true;
      // Draft deletion/save navigation owns its submitted revision. Other accepted
      // actions retain the existing same-owner refresh while clearSubmitted preserves newer edits.
      if (mounted.current && reconciled && (cleared || !isCompetitionDraftCommand(command))) onConfirmed(result.contestId, result.current);
    } catch (failure) {
      const error = failure instanceof Error ? failure : new Error(message(failure));
      setError(error);
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") {
        const key = active ? `scoring:${detail!.summary.id}` : detail?.summary.id ?? seed?.key ?? "new";
        if (revision !== null && store.revision("competitions", key) === revision) {
          if (draft.conflict) { draft.restore(); setKnownRejected(command.commandId); }
          else draft.setValue({ definition, pending: null });
        }
        setPreview(null);
        if (command.action === "SAVE_DRAFT" || command.action === "DELETE_DRAFT") draftRecovery.reject(command.commandId, revision, error.message);
      }
    } finally { setBusy(false); }
  }
  function save(event: FormEvent) {
    event.preventDefault(); setAttempted(true);
    if (issues.length) { setValidationAttempt((value) => value + 1); return; }
    if (locked) return;
    if (active && detail) {
      if (!dirty) return;
      if (!preview) { void reviewScoring(); return; }
      if (!window.confirm("Save these scoring changes? Points for the entire competition will be recalculated, including Activity already entered.")) return;
      void send({ action: "SAVE_SCORING", contestId: detail.summary.id, commandId: crypto.randomUUID(), expectedVersion: detail.summary.version,
        definition, previewToken: preview.previewToken });
      return;
    }
    void send({ action: "SAVE_DRAFT", ...(detail ? { contestId: detail.summary.id } : {}),
      commandId: crypto.randomUUID(), expectedVersion: detail?.summary.version ?? null, definition });
  }
  async function reviewScoring() {
    if (!detail || !active || locked || issues.length) return;
    const request = ++previewGeneration.current;
    previewAbort.current?.abort(); previewAbort.current = new AbortController(); setBusy(true); setError(null);
    try {
      const next = await previewCompetitionScoring({ action: "PREVIEW_SCORING", contestId: detail.summary.id,
        expectedVersion: detail.summary.version, definition }, previewAbort.current.signal);
      if (request === previewGeneration.current) setPreview(next);
    } catch (failure) { if (request === previewGeneration.current) setError(failure instanceof Error ? failure : new Error(message(failure))); }
    finally { if (request === previewGeneration.current) setBusy(false); }
  }
  function activate() {
    if (!detail || dirty || locked || issues.length || !window.confirm("Activate this competition? Its rules, participants and applicable goals will be preserved.")) return;
    void send({ action: "ACTIVATE", contestId: detail.summary.id, commandId: crypto.randomUUID(), expectedVersion: detail.summary.version });
  }
  function deleteDraft() {
    if (!detail || detail.summary.state !== "DRAFT" || busy || pending || locked || !window.confirm(dirty
      ? `Discard unsaved changes and delete saved draft "${detail.summary.name}"? Activated competitions, Activity and Results will not be deleted.`
      : `Delete draft "${detail.summary.name}"? Activated competitions, Activity and Results will not be deleted.`)) return;
    void send({ action: "DELETE_DRAFT", contestId: detail.summary.id, commandId: crypto.randomUUID(), expectedVersion: detail.summary.version });
  }
  function discardDraft() { draft.discard(); draftRecovery.discardRetained(draftKey); }
  return <><form ref={formRef} className="competition__panel competition__editor" noValidate onSubmit={save} data-competition-dirty={dirty}>
    <div className="competition__title"><div><h2>{active ? "Edit competition scoring" : detail ? "Edit draft" : "New competition"}</h2>
      {active ? <div className="competition__meta"><strong>{definition.name}</strong><span>{dateRange(definition)}</span></div> : null}</div><span className="competition__badge">{active ? "Active" : "Draft"}</span></div>
    {draft.conflict ? <Notice error><p>Saved values changed. Your draft is retained.</p>
      <details><summary>Compare versions</summary><p>Saved: {initial.definition.name || "Untitled"}</p><CompetitionRules definition={initial.definition} />
        <p>Your draft: {(draft.conflict.value as SetupDraft).definition.name || "Untitled"}</p><CompetitionRules definition={(draft.conflict.value as SetupDraft).definition} /></details>
      {!pending ? <div className="competition__actions"><Button onClick={draft.restore} type="button">Restore draft for review</Button><Button onClick={discardDraft} type="button">Discard draft</Button></div> : <p>Confirm the original request before reviewing another version.</p>}</Notice> : null}
    <fieldset disabled={locked}>
      {!active ? <><section className="competition__section"><h3>Details</h3><div className="competition__fields">
        <label>Competition name<input data-competition-path="name" aria-invalid={attempted && issues.some((issue) => issue.path === "name")} autoComplete="off" maxLength={100} required value={definition.name} onChange={(event) => update({ ...definition, name: event.target.value })} /></label>
        <label>Start date<input data-competition-path="startDate" aria-invalid={attempted && issues.some((issue) => issue.path === "startDate")} required type="date" value={definition.startDate} onChange={(event) => update({ ...definition, startDate: event.target.value })} /></label>
        <label>End date<input data-competition-path="endDate" aria-invalid={attempted && issues.some((issue) => issue.path === "endDate")} min={definition.startDate} required type="date" value={definition.endDate} onChange={(event) => update({ ...definition, endDate: event.target.value })} /></label>
      </div></section>
      <fieldset className="competition__section"><legend>Participants</legend>
        {!snapshot.eligibleReps.length ? <p className="competition__hint">No eligible Reps. Complete Rep setup before activating a competition.</p> : null}
        <div className="competition__participants">{snapshot.eligibleReps.map((rep) => <label className="competition__check" key={rep.id}>
          <input data-competition-path="participantRepIds" aria-invalid={attempted && issues.some((issue) => issue.path === "participantRepIds")} type="checkbox" checked={definition.participantRepIds.includes(rep.id)} onChange={(event) => update({ ...definition,
            participantRepIds: event.target.checked ? [...definition.participantRepIds, rep.id] : definition.participantRepIds.filter((id) => id !== rep.id) })} />{rep.displayName}</label>)}</div>
        {definition.participantRepIds.some((id) => !snapshot.eligibleReps.some((rep) => rep.id === id)) ? <p role="alert" className="competition__hint">A selected Rep is no longer eligible. Remove unavailable selections before activation.</p> : null}
        {definition.participantRepIds.filter((id) => !snapshot.eligibleReps.some((rep) => rep.id === id)).map((id) => <label key={id} className="competition__check"><input checked type="checkbox" onChange={() => update({ ...definition, participantRepIds: definition.participantRepIds.filter((item) => item !== id) })} />Unavailable Rep — remove selection</label>)}
      </fieldset></> : <details className="competition__section"><summary>Participants · {detail.participants.length}</summary><ul>{detail.participants.map((participant) => <li key={participant.repId}>{participant.displayName}</li>)}</ul></details>}
      <section className="competition__section"><CompetitionMetricEditor metrics={definition.metrics} baselineMetrics={initial.definition.metrics} pyramidBonusEnabled={definition.pyramidBonusEnabled}
        active={active} disabled={locked} issues={attempted ? issues : []} onChange={(metrics, pyramidBonusEnabled) => update({ ...definition, metrics, pyramidBonusEnabled })} /></section>
    </fieldset>
    {!active ? <section className="competition__summary competition__section" aria-label="Competition summary"><h3>Summary</h3><p><strong>{definition.name || "Untitled competition"}</strong> · {dateRange(definition)}</p>
      <p className="competition__hint">{definition.participantRepIds.length} participants · {definition.metrics.filter((rule) => rule.enabled).length} scoring metrics{definition.pyramidBonusEnabled ? " + daily Pyramid bonus" : ""}</p></section> : null}
    {preview ? <div ref={previewRef} tabIndex={-1} role="region" aria-label="Scoring change preview"><ScoringPreview preview={preview} original={initial.definition} /></div> : null}
    {attempted && issues.length ? <Notice error><ul>{issues.map((issue, index) => <li key={index}>{issue.message}</li>)}</ul></Notice> : null}
    <div ref={feedbackRef} role={error || pending ? "group" : undefined} aria-label={error || pending ? "Competition request status" : undefined} tabIndex={error || pending ? -1 : undefined}>
      {error ? <Notice error><p>{error instanceof CompetitionApiError && error.reason === "OVERLAP" ? "These dates overlap an activated competition." : error.message}</p>
        {blockingCompetition && blockingCompetitionHref ? <p><CompetitionLink href={blockingCompetitionHref} onNavigate={() => onConfirmed(blockingCompetition.id)}>{blockingCompetition.name}</CompetitionLink> · {dateRange(blockingCompetition)}</p> : null}
        {error instanceof CompetitionApiError && error.issues.length ? <ul>{error.issues.map((item, index) => <li key={index}>{item}</li>)}</ul> : null}
        {!pending && error instanceof CompetitionApiError && error.reason === "CONFLICT" ? <Button onClick={() => detail && onConfirmed(detail.summary.id)} type="button">Load saved version</Button> : null}</Notice> : null}
      {pending ? <Notice><p>{busy ? "Checking the original request…" : "This request needs confirmation before another change."}</p>
        {!busy ? <Button onClick={() => void send(pending)} type="button">Check original request</Button> : null}</Notice> : null}
    <div className="competition__actions competition__form-footer"><Button disabled={locked || active && !dirty} primary={!detail || dirty} type="submit">{active ? busy ? pending ? "Saving…" : "Loading preview…" : preview ? "Save scoring changes" : "Preview scoring changes" : busy && pending?.action === "SAVE_DRAFT" ? "Saving…" : "Save draft"}</Button>
      {dirty && !locked ? <Button onClick={discardDraft} type="button">Discard changes</Button> : null}
      {detail && !active ? <Button disabled={dirty || locked || issues.length > 0} onClick={activate} primary type="button">{busy && pending?.action === "ACTIVATE" ? "Activating…" : "Activate"}</Button> : null}
      {detail?.summary.state === "DRAFT" ? <Button disabled={locked} onClick={deleteDraft} type="button">{busy && pending?.action === "DELETE_DRAFT" ? "Deleting…" : "Delete draft"}</Button> : null}
      {active ? <Button disabled={locked} type="button" onClick={() => { draft.discard(); onCancel?.(); }}>Cancel editing</Button> : null}
      {!detail && onDiscardNew ? <Button disabled={locked} type="button" onClick={() => { if (requestPerformanceDeparture()) { draft.discard(); onDiscardNew(); } }}>Discard draft</Button> : null}
      {detail && !active && (dirty || issues.length > 0) ? <span className="competition__hint">{dirty ? "Save changes before activating." : "Complete the required setup before activating."}</span> : null}
      <span className="competition__hint">{dirty ? "Unsaved changes" : detail ? `Saved · version ${detail.summary.version}` : "Not saved"}</span>
    </div>
    </div>
  </form>{detail && !active && !dirty && !pending && !draft.conflict ? <section className="competition__panel" aria-label="Saved draft rules"><SaveRulesAsTemplate detail={detail} onPending={onTemplatePending} onEditingChange={setCopyingRules} blocked={busy} /></section> : null}</>;
}

function scoringRuleLabel(rule: CompetitionMetricRule) {
  return `${rule.enabled ? `${formatConfiguredCompetitionDecimal(rule.points)} ${rule.mode === "UNIT" ? "per unit" : "at goal"} × ${formatConfiguredCompetitionDecimal(rule.multiplier)} × ${formatConfiguredCompetitionDecimal(rule.factor)}` : "Not scored"} · ${rule.showOnBoard ? "Shown" : "Hidden"}`;
}
function ScoringPreview({ preview, original }: { preview: CompetitionScoringPreview; original: CompetitionDefinition }) {
  const ruleKey = (rule: CompetitionMetricRule) => JSON.stringify([rule.enabled, rule.mode, rule.points, rule.multiplier, rule.factor, rule.showOnBoard]);
  const changes = preview.definition.metrics.filter((rule) => ruleKey(rule) !== ruleKey(original.metrics.find((item) => item.id === rule.id)!));
  const previous = new Map(preview.currentBoard.rows.map((row) => [row.repId, row]));
  const proposed = new Map(preview.proposedBoard.rows.map((row) => [row.repId, row]));
  const points = formatRankedPoints([...preview.currentBoard.rows.map((row) => ({ ...row, repId: `before:${row.repId}` })),
    ...preview.proposedBoard.rows.map((row) => ({ ...row, repId: `after:${row.repId}` }))]);
  return <section className="competition__section"><h3>Review scoring changes</h3><p className="competition__hint">{dateRange(preview)}</p>
    <Notice>Saving will recalculate points for the entire competition.</Notice>
    {changes.length ? <div className="competition__scroll"><table><caption className="sr-only">Changed scoring rules</caption><thead><tr><th>Metric</th><th>Current</th><th>Proposed</th></tr></thead>
      <tbody>{changes.map((rule) => <tr key={rule.id}><td>{rule.name}</td><td>{scoringRuleLabel(original.metrics.find((item) => item.id === rule.id)!)}</td><td>{scoringRuleLabel(rule)}</td></tr>)}</tbody></table></div> : null}
    {preview.definition.pyramidBonusEnabled !== original.pyramidBonusEnabled ? <p>Daily Pyramid bonus: {original.pyramidBonusEnabled ? "On" : "Off"} → {preview.definition.pyramidBonusEnabled ? "On" : "Off"}</p> : null}
    <div className="competition__scroll"><table><caption className="sr-only">Whole-period scoring effect for all enrolled participants</caption>
      <thead><tr><th>Participant</th><th>Current rank</th><th>Current points</th><th>Proposed rank</th><th>Proposed points</th></tr></thead><tbody>{preview.participants.map((participant) => {
        const before = previous.get(participant.repId), after = proposed.get(participant.repId);
        return <tr key={participant.repId}><td>{participant.displayName}{preview.excludedParticipantRepIds.includes(participant.repId) ? <small className="competition__hint"> · excluded before start</small> : null}</td>
          <td>{before?.rank ?? "—"}</td><td>{before ? <details className="competition__exact"><summary>{points[`before:${participant.repId}`].text}</summary><small>{points[`before:${participant.repId}`].exact}</small></details> : "—"}</td>
          <td>{after?.rank ?? "—"}</td><td>{after ? <details className="competition__exact"><summary>{points[`after:${participant.repId}`].text}</summary><small>{points[`after:${participant.repId}`].exact}</small></details> : "—"}</td></tr>;
      })}</tbody></table></div>
    <p className="competition__hint">Inputs checked {formatStatsSavedAt(preview.proposedBoard.asOf)}. Saving rechecks this preview.</p>
  </section>;
}

export function CompetitionStandings({ board, definition, ownRepId, activityHref, onViewPoints, canViewPoints }: { board: CompetitionBoard; definition: CompetitionDefinition; ownRepId: string | null; activityHref?: string | null;
  onViewPoints?: (repId: string, name: string) => void; canViewPoints?: (repId: string) => boolean }) {
  if (board.status !== "COMPUTABLE") return <Notice error><p>Scores are not computable. No official ranking is shown.</p>{board.issues.length ? <ul>{board.issues.map((issue, index) => <li key={index}>{issue}</li>)}</ul> : null}</Notice>;
  if (!board.rows.length) return <p className="competition__hint">No eligible participants for this competition.</p>;
  const displayed = formatRankedPoints(board.rows);
  const columns = definition.metrics.filter((rule) => rule.showOnBoard);
  return <>{!board.hasAcceptedInputs ? <p className="competition__hint" role="status">No saved Activity for {definition.startDate === definition.endDate ? formatStatsDate(definition.startDate) : dateRange(definition)}. Points are 0. {activityHref ? <CompetitionLink href={activityHref}>Open Activity</CompetitionLink> : null}</p> : null}
    <div className="competition__scroll"><table className="competition__board"><caption className="sr-only">Competition standings by total exact points</caption>
    <thead><tr><th>Rank</th><th>Rep</th><th>Total points</th>{columns.map((rule) => <th key={rule.id}>{rule.name}</th>)}</tr></thead>
    <tbody>{board.rows.map((row) => <tr key={row.repId} className={row.repId === ownRepId ? "competition__own-row" : undefined}>
      <td className="competition__rank">{row.rank}</td><td>{row.displayName}{row.repId === ownRepId ? <small className="competition__hint"> · You</small> : null}</td>
      <td><details className="competition__exact"><summary><strong>{displayed[row.repId].text}</strong></summary><small>Exact points: {displayed[row.repId].exact}</small></details>
        {onViewPoints && canViewPoints?.(row.repId) ? <button className="competition__text-button" type="button" aria-label={`View points for ${row.displayName}`} onClick={() => onViewPoints(row.repId, row.displayName)}>View points</button> : null}</td>
      {columns.map((rule) => <td key={rule.id}>{row.metricTotals[rule.id] ?? 0}</td>)}</tr>)}</tbody></table></div></>;
}
function GoalsContext({ goals }: { goals: CompetitionGoalSnapshot[] }) {
  if (!goals.length) return null;
  return <details className="competition__section"><summary>Preserved goal context</summary><div className="competition__goals">{goals.map((goal) => <article key={`${goal.repId}:${goal.monthKey}`}>
    <strong>{formatStatsMonth(goal.monthKey)}</strong><dl>{COMPETITION_DAILY_GOAL_METRICS.map((metric) => <div key={metric}><dt>{COMPETITION_METRIC_LABELS[metric]}</dt><dd>{goal.targets[metric] ?? "Unavailable"}</dd></div>)}</dl>
    <p className="competition__hint">{goalSource(goal.provenance)}</p>
    <details className="competition__hint"><summary>Version detail</summary><code>{goal.provenance}</code></details></article>)}</div></details>;
}
function goalSource(provenance: string) {
  try {
    const value = JSON.parse(provenance) as { positionName?: unknown; source?: unknown };
    return `${typeof value.positionName === "string" ? value.positionName : "Saved official goals"} · ${value.source === "INDIVIDUAL" ? "Rep override" : "Position defaults"}`;
  } catch { return "Saved official goals"; }
}
function Breakdown({ score }: { score: CompetitionPrivateScore }) {
  return <details className="competition__section"><summary>{score.displayName} · daily score detail</summary>
    {score.days.map((day) => <details className="competition__section" key={day.dateKey}><summary>{formatStatsDate(day.dateKey)} · {formatExactPoints(day.total).text} points</summary>
      <div className="competition__scroll"><table><thead><tr><th>Metric</th><th>Quantity</th><th>Rate</th><th>Goal</th><th>Factors</th><th>Points</th></tr></thead><tbody>{day.contributions.map((contribution) => <tr key={contribution.metricRuleId}>
        <td>{contribution.name}</td><td>{contribution.quantity}</td><td>{formatConfiguredCompetitionDecimal(contribution.points)} {contribution.mode === "UNIT" ? "per unit" : "at goal"}</td><td>{contribution.goal ?? "—"}</td><td>× {formatConfiguredCompetitionDecimal(contribution.multiplier)} × {formatConfiguredCompetitionDecimal(contribution.factor)}</td>
        <td><details className="competition__exact"><summary>{formatExactPoints(contribution.contribution).text}</summary><small>{formatExactPoints(contribution.contribution).exact}</small></details></td></tr>)}</tbody></table></div>
      <p className="competition__hint">Daily bonus: {formatExactPoints(day.bonus).text} points · {day.bonusEligible ? `${day.goalsHit} goals met` : "Date is not bonus-eligible"}</p>
    </details>)}</details>;
}

function FinalizeAction({ detail, onConfirmed, onPending, blocked = false }: { detail: CompetitionDetail; onConfirmed: (id: string) => void; onPending: (pending: boolean) => void; blocked?: boolean }) {
  const initial: { pending: CompetitionCommand | null } = { pending: null };
  const draft = usePerformanceDraft("competitions", `finalize:${detail.summary.id}`, String(detail.summary.version), "competition", initial);
  const [busy, setBusy] = useState(false), [error, setError] = useState<Error | null>(null);
  const pending = draft.value.pending ?? (draft.conflict?.value as typeof initial | undefined)?.pending;
  useLeaveGuard(busy || Boolean(pending), false);
  useEffect(() => { onPending(busy || Boolean(pending)); return () => onPending(false); }, [busy, pending, onPending]);
  async function finalize() {
    if (busy || blocked || !pending && (detail.summary.state !== "AWAITING_FINALIZATION" || !detail.summary.canFinalize || detail.board.status !== "COMPUTABLE" || !window.confirm("Finalize this competition? The server will preserve accepted-before-cutoff scores. Results cannot be reopened."))) return;
    const command = pending ?? { action: "FINALIZE" as const, contestId: detail.summary.id,
      commandId: crypto.randomUUID(), expectedVersion: detail.summary.version };
    draft.setValue({ pending: command }); const revision = draft.submittedRevision(); setBusy(true); setError(null);
    try { const result = await mutateCompetition(command, Boolean(pending)); draft.clearSubmitted(revision); onConfirmed(result.contestId); }
    catch (failure) { setError(failure instanceof Error ? failure : new Error(message(failure)));
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") draft.clearSubmitted(revision); }
    finally { setBusy(false); }
  }
  if (detail.summary.state !== "AWAITING_FINALIZATION" && !pending) return null;
  return <section className="competition__panel"><div className="competition__lifecycle"><div><h3>{pending ? "Confirm earlier finalization" : "Preserve final results"}</h3><p className="competition__hint">Corrections close {formatStatsSavedAt(detail.summary.cutoffAt)}.</p></div>
    <Button disabled={busy || blocked || !pending && (!detail.summary.canFinalize || detail.board.status !== "COMPUTABLE")} onClick={() => void finalize()} primary>{busy ? "Checking…" : pending ? "Check original finalization" : "Finalize results"}</Button></div>
    {!pending && detail.board.status !== "COMPUTABLE" ? <p className="competition__hint">Scores are unavailable. Refresh complete scores before finalizing.</p> : null}
    {error ? <Notice error>{error.message}</Notice> : null}</section>;
}

function CompetitionManagementActions({ detail, onEdit, onConfirmed, onPending, onLeaderboard, blocked = false }: { detail: CompetitionDetail; onEdit: () => void;
  onConfirmed: (id: string, current?: CompetitionCurrentState) => void; onPending: (pending: boolean) => void; onLeaderboard: () => void; blocked?: boolean }) {
  const initial: { pending: CompetitionCommand | null } = { pending: null };
  const cancelDraft = usePerformanceDraft("competitions", `deactivate:${detail.summary.id}`, String(detail.summary.version), "competition", initial);
  const scoreInitial: SetupDraft = { definition: detail.definition, pending: null };
  const scoreDraft = usePerformanceDraft("competitions", `scoring:${detail.summary.id}`, String(detail.summary.version), "competition", scoreInitial);
  const definitionDraft = usePerformanceDraft("competitions", detail.summary.id, String(detail.summary.version), "competition", scoreInitial);
  const store = usePerformanceDraftStore();
  const draftRecovery = useCompetitionDraftRecovery(), mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const [busy, setBusy] = useState(false), [error, setError] = useState<Error | null>(null), [scoreRejected, setScoreRejected] = useState(false), [definitionRejected, setDefinitionRejected] = useState(false);
  const feedback = useRef<HTMLDivElement>(null);
  const cancelPending = cancelDraft.value.pending ?? (cancelDraft.conflict?.value as typeof initial | undefined)?.pending;
  const scoreValue = (scoreDraft.conflict?.value as SetupDraft | undefined) ?? scoreDraft.value;
  const scorePending = scoreRejected ? null : scoreValue.pending;
  const definitionValue = (definitionDraft.conflict?.value as SetupDraft | undefined) ?? definitionDraft.value;
  const definitionPending = definitionRejected ? null : definitionValue.pending;
  const pending = cancelPending ?? scorePending ?? definitionPending;
  const canDeactivate = detail.summary.state === "ACTIVE" || detail.summary.state === "UPCOMING";
  const retainedScoring = JSON.stringify(scoreValue.definition) !== JSON.stringify(detail.definition);
  const retainedDefinition = JSON.stringify(definitionValue.definition) !== JSON.stringify(detail.definition);
  // This mounted inspector owns both pending and rejected definition drafts, so
  // its local hook and recovery metadata are discarded together by one action.
  useCompetitionDraftRecoveryOwner(pending?.action === "SAVE_DRAFT" || retainedDefinition ? detail.summary.id : null);
  useLeaveGuard(busy || Boolean(pending), retainedScoring || retainedDefinition);
  useEffect(() => { onPending(busy || Boolean(pending)); return () => onPending(false); }, [busy, pending, onPending]);
  useEffect(() => {
    if (busy || !error && !pending) return;
    feedback.current?.focus({ preventScroll: true }); feedback.current?.scrollIntoView({ block: "nearest" });
  }, [busy, error, pending]);
  async function send(command: CompetitionCommand, replay: boolean) {
    if (busy) return;
    const recovery = command.action === "DEACTIVATE" ? cancelDraft : command.action === "SAVE_DRAFT" ? definitionDraft : scoreDraft;
    if (!replay) cancelDraft.setValue({ pending: command });
    const revision = recovery.submittedRevision(); setBusy(true); setError(null);
    try {
      const result = await mutateCompetition(command, replay), cleared = recovery.clearSubmitted(revision);
      const reconciled = command.action === "SAVE_DRAFT" ? draftRecovery.finish(command.commandId, revision, result) : true;
      if (mounted.current && reconciled && (cleared || command.action !== "SAVE_DRAFT")) onConfirmed(result.contestId, result.current);
    } catch (failure) {
      setError(failure instanceof Error ? failure : new Error(message(failure)));
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") {
        if (command.action === "DEACTIVATE") cancelDraft.clearSubmitted(revision);
        else if (command.action === "SAVE_DRAFT") {
          if (!retainedDefinition) definitionDraft.clearSubmitted(revision);
          else if (store.revision("competitions", detail.summary.id) === revision && store.write("competitions", detail.summary.id, String(detail.summary.version), "competition", { definition: definitionValue.definition, pending: null }) >= 0) setDefinitionRejected(true);
          draftRecovery.reject(command.commandId, revision, failure.message);
        }
        else if (store.revision("competitions", `scoring:${detail.summary.id}`) === revision &&
          store.write("competitions", `scoring:${detail.summary.id}`, String(detail.summary.version), "competition",
            { definition: scoreValue.definition, pending: null }) >= 0) setScoreRejected(true);
      }
    } finally { setBusy(false); }
  }
  function deactivate() {
    if (busy || pending || blocked || retainedScoring || !canDeactivate || !requestPerformanceDeparture() || !window.confirm("Deactivate this competition? It will stop without a winner or saved Results. Activity and custom counts will remain.")) return;
    void send({ action: "DEACTIVATE", contestId: detail.summary.id, commandId: crypto.randomUUID(), expectedVersion: detail.summary.version }, false);
  }
  return <div className="competition__section" ref={feedback} tabIndex={error || pending ? -1 : undefined} role={error || pending ? "group" : undefined}
    aria-label={error || pending ? "Competition management request status" : undefined}>
    <div className="competition__actions">
      {detail.summary.state === "ACTIVE" ? <Button disabled={busy || Boolean(pending) || blocked} onClick={() => { if (requestPerformanceDeparture()) onEdit(); }}>Edit competition</Button> : null}
      {canDeactivate ? <Button disabled={busy || Boolean(pending) || blocked || retainedScoring} onClick={deactivate}>Deactivate</Button> : null}
      {detail.summary.state === "ACTIVE" ? <Button disabled={busy || Boolean(pending) || blocked} onClick={onLeaderboard}>View leaderboard</Button> : null}
      {retainedScoring && !pending ? <Button disabled={busy} onClick={scoreDraft.discard}>Discard retained scoring changes</Button> : null}
    </div>
    {error ? <Notice error>{error.message}</Notice> : null}
    {retainedDefinition && !pending ? <div className="competition__notice"><details><summary>Inspect retained draft changes</summary><p>These draft changes were not applied to the activated competition.</p>
      <h4>Saved competition</h4><p>{detail.definition.name} · {dateRange(detail.definition)} · {detail.definition.participantRepIds.length} participants</p><CompetitionRules definition={detail.definition} />
      <h4>Retained draft</h4><p>{definitionValue.definition.name} · {dateRange(definitionValue.definition)} · {definitionValue.definition.participantRepIds.length} participants</p><CompetitionRules definition={definitionValue.definition} />
    </details><Button disabled={busy || blocked} onClick={() => { definitionDraft.discard(); draftRecovery.discardRetained(detail.summary.id); setDefinitionRejected(false); }}>Discard retained draft</Button></div> : null}
    {pending ? <Notice><p>{busy ? "Checking the original request." : "An earlier management request needs confirmation before another change."}</p>
      {!busy ? <Button onClick={() => void send(pending, true)}>Check original {pending.action === "DEACTIVATE" ? "Deactivate" : pending.action === "SAVE_DRAFT" ? "draft save" : "scoring save"}</Button> : null}</Notice> : null}
  </div>;
}

type WorkspaceActor = { agencyId: string; id: string };
type NewCompetitionSeed = { key: string; definition: CompetitionDefinition };
type PointTarget = { contestId: string; repId: string; name: string; today: string; view: "current" | "last-week" | null };
type CardMeta = { ownRepId: string | null; eligibleReps: { id: string }[]; today: string };
type CompetitionCardProps = { detail: CompetitionDetail; meta: CardMeta; view: PointTarget["view"]; final?: boolean; isAdmin: boolean; tab: Mode;
  managementWorkspace: boolean;
  managementPending: boolean;
  onChoose: (id?: string, tab?: Mode) => void; onEdit: (id: string) => void; onConfirmed: (id: string, current?: CompetitionCurrentState) => void;
  onManagementPending: (pending: boolean) => void; onTemplatePending: (pending: boolean) => void;
  onPoints: (detail: CompetitionDetail, repId: string, name: string, today: string, view: PointTarget["view"]) => void };
function CompetitionDetailCard({ detail, meta, view, final = false, isAdmin, tab, managementWorkspace, managementPending, onChoose, onEdit, onConfirmed, onManagementPending, onTemplatePending, onPoints }: CompetitionCardProps) {
  const activityDate = meta.today < detail.summary.endDate ? meta.today : detail.summary.endDate;
  const activityHref = meta.ownRepId && activityDate >= detail.summary.startDate && detail.summary.state !== "DEACTIVATED"
    ? activityContextHref({ repId: meta.ownRepId, month: activityDate.slice(0, 7), date: activityDate }) : null;
  return <section className="competition__panel" aria-label={`${final ? "Results" : "Competition"}: ${detail.summary.name}`}>
    <div className="competition__title"><div><h2>{detail.summary.name}</h2><div className="competition__meta"><span>{dateRange(detail.summary)}</span>
      <span className={`competition__badge${detail.summary.state === "ACTIVE" ? " competition__badge--active" : ""}`}>{stateLabels[detail.summary.state]}</span></div></div>
      {detail.result && tab === "setup" ? <Button onClick={() => onChoose(detail.summary.id, "results")}>View final results</Button> : null}</div>
    {detail.summary.state === "DEACTIVATED" ? <Notice>Deactivated. No winner or Results were saved. Activity and custom counts remain.</Notice> : final && detail.result ?
      <p className="competition__hint">Finalized {formatStatsSavedAt(detail.result.finalizedAt)} · corrections closed {formatStatsSavedAt(detail.result.cutoffAt)}</p> : <p className="competition__hint">{detail.summary.state === "UPCOMING" ? "Scoring begins on the start date." : `Updated ${formatStatsSavedAt(detail.board.asOf)}`}</p>}
    {isAdmin && tab === "setup" ? <CompetitionManagementActions key={`${detail.summary.id}:${detail.summary.version}`} detail={detail} onEdit={() => onEdit(detail.summary.id)} onConfirmed={onConfirmed} onPending={onManagementPending} onLeaderboard={() => onChoose(detail.summary.id, "leaderboard")} blocked={managementPending} /> : null}
    {detail.excludedParticipantRepIds.length ? <p className="competition__hint">{detail.excludedParticipantRepIds.length} participants excluded before start. Original enrollment is retained.</p> : null}
    {detail.summary.state === "DEACTIVATED" || detail.summary.state === "UPCOMING" ? null : final && !detail.result ? <Notice>Final results are unavailable.</Notice> : <CompetitionStandings
      board={final ? detail.result!.board : detail.board} definition={detail.definition} ownRepId={meta.ownRepId} activityHref={activityHref}
      canViewPoints={(repId) => repId === meta.ownRepId || isAdmin && meta.eligibleReps.some((rep) => rep.id === repId)}
      onViewPoints={(repId, name) => onPoints(detail, repId, name, meta.today, view)} />}
    <CompetitionRules definition={detail.definition} />
    <details className="competition__section"><summary>Participants · {detail.participants.length}</summary><ul>{detail.participants.map((participant) => <li key={participant.repId}>{participant.displayName}{detail.excludedParticipantRepIds.includes(participant.repId) ? " · excluded before start" : ""}</li>)}</ul></details>
    {managementWorkspace && isAdmin && (tab === "setup" || tab === "results") && detail.summary.state !== "DEACTIVATED" ? <SaveRulesAsTemplate key={`template:${detail.summary.id}:${detail.summary.version}`} detail={detail} onPending={onTemplatePending} blocked={managementPending} /> : null}
  </section>;
}

function CompetitionWorkspace({ mode, actor, isAdmin }: { mode: Mode; actor: WorkspaceActor; isAdmin: boolean }) {
  const managementWorkspace = isAdmin && (mode === "setup" || mode === "templates");
  const templateRecovery = useCompetitionTemplateRecovery(), draftRecovery = useCompetitionDraftRecovery();
  const context = usePerformanceDraft<{ seeds: NewCompetitionSeed[]; activeKey: string | null }>("competitions", "workspace:new-context", "1", "competition-workspace", { seeds: [], activeKey: null });
  const seed = context.value.seeds.find((item) => item.key === context.value.activeKey) ?? null;
  const [tab, setTab] = useState<Mode>(mode), [selection, setSelection] = useState<string | undefined>(() => {
    const id = typeof window === "undefined" ? undefined : new URLSearchParams(window.location.search).get("contestId") ?? undefined;
    if (draftRecovery.outcome?.current?.state === "DELETED" && (id === draftRecovery.outcome.contestId || seed?.key === draftRecovery.outcome.originKey)) return undefined;
    return id ?? (seed ? "new" : undefined);
  });
  const [snapshot, setSnapshot] = useState<CompetitionSnapshot | null>(null), [loading, setLoading] = useState(false), [error, setError] = useState<string | null>(null);
  const [boardView, setBoardView] = useState<"current" | "last-week">("current"), [leaderboard, setLeaderboard] = useState<CompetitionLeaderboardSnapshot | null>(null);
  const [boardLoading, setBoardLoading] = useState(false), [boardError, setBoardError] = useState<string | null>(null);
  const [resultsIndex, setResultsIndex] = useState<CompetitionResultsSnapshot | null>(null), [resultsLoading, setResultsLoading] = useState(false), [resultsError, setResultsError] = useState<string | null>(null);
  const [resultId, setResultId] = useState<string | null>(() => mode === "results" && typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("contestId") : null);
  const [resultSnapshot, setResultSnapshot] = useState<CompetitionSnapshot | null>(null), [resultLoading, setResultLoading] = useState(false), [resultError, setResultError] = useState<string | null>(null);
  const resultsGeneration = useRef(0), resultGeneration = useRef(0), resultsAbort = useRef<AbortController | null>(null);
  const resultRegion = useRef<HTMLDivElement>(null), resultFocusRequested = useRef(false);
  const [managementRequestPending, setManagementPending] = useState(false), [finalizationPending, setFinalizationPending] = useState(false), [templatePending, setTemplatePending] = useState(false);
  const [creating, setCreating] = useState(false);
  const managementPending = managementRequestPending || finalizationPending || templatePending || creating || templateRecovery.pending || draftRecovery.pending;
  const [editingScoring, setEditingScoring] = useState<string | null>(null);
  const [revision, setRevision] = useState(0), [accessDenied, setAccessDenied] = useState(false);
  const generation = useRef(0), boardGeneration = useRef(0), pointGeneration = useRef(0), creationGeneration = useRef(0), mounted = useRef(true);
  const [pointTarget, setPointTarget] = useState<PointTarget | null>(null), [pointDetail, setPointDetail] = useState<CompetitionDetail | null>(null);
  const [pointLoading, setPointLoading] = useState(false), [pointError, setPointError] = useState<string | null>(null);
  const [pointNotice, setPointNotice] = useState<string | null>(null);
  const lastDraftOutcome = useRef<object | null>(null);
  const sameActor = useCallback((next: { agencyId: string; userId: string }) => {
    if (next.agencyId !== actor.agencyId || next.userId !== actor.id) throw new Error("Competition context changed. Reload the page.");
  }, [actor.agencyId, actor.id]);
  const refresh = useCallback(async () => {
    const request = ++generation.current; setLoading(true);
    try { const next = await loadCompetition(selection === "new" ? undefined : selection); sameActor(next);
      if (!mounted.current || request !== generation.current) return;
      setSnapshot(next); setError(null); setAccessDenied(false);
    } catch (failure) { if (mounted.current && request === generation.current) {
      if (failure instanceof CompetitionApiError && ["FORBIDDEN", "NOT_FOUND"].includes(failure.reason)) { setSnapshot(null); setAccessDenied(true); }
      setError(message(failure));
    } } finally { if (mounted.current && request === generation.current) setLoading(false); }
  }, [sameActor, selection]);
  const refreshBoard = useCallback(async () => {
    const request = ++boardGeneration.current; setBoardLoading(true);
    try { const next = await loadCompetitionLeaderboard(boardView); sameActor(next);
      if (next.view !== boardView) throw new Error("The requested leaderboard view is unavailable.");
      if (!mounted.current || request !== boardGeneration.current) return;
      setLeaderboard(next); setBoardError(null); setAccessDenied(false);
    } catch (failure) { if (mounted.current && request === boardGeneration.current) {
      if (failure instanceof CompetitionApiError && ["FORBIDDEN", "NOT_FOUND"].includes(failure.reason)) { setLeaderboard(null); setAccessDenied(true); }
      setBoardError(message(failure));
    } } finally { if (mounted.current && request === boardGeneration.current) setBoardLoading(false); }
  }, [boardView, sameActor]);
  const refreshResults = useCallback(async () => {
    const request = ++resultsGeneration.current; resultsAbort.current?.abort(); resultsAbort.current = new AbortController(); setResultsLoading(true);
    try { const next = await loadCompetitionResults(resultsAbort.current.signal); sameActor(next);
      if (mounted.current && request === resultsGeneration.current) { setResultsIndex(next); setResultsError(null); }
    } catch (failure) { if (mounted.current && request === resultsGeneration.current) {
      if (failure instanceof CompetitionApiError && ["FORBIDDEN", "NOT_FOUND"].includes(failure.reason)) setResultsIndex(null);
      setResultsError(message(failure));
    } } finally { if (mounted.current && request === resultsGeneration.current) setResultsLoading(false); }
  }, [sameActor]);
  const refreshResult = useCallback(async () => {
    if (!resultId) return;
    const request = ++resultGeneration.current; setResultLoading(true);
    try { const next = await loadCompetition(resultId); sameActor(next);
      if (!next.selected || next.selected.summary.id !== resultId || next.selected.summary.state !== "FINALIZED" || !next.selected.result)
        throw new Error("A preserved finalized result is unavailable for this competition.");
      if (mounted.current && request === resultGeneration.current) { setResultSnapshot(next); setResultError(null); }
    } catch (failure) { if (mounted.current && request === resultGeneration.current) { setResultSnapshot(null); setResultError(message(failure)); } }
    finally { if (mounted.current && request === resultGeneration.current) setResultLoading(false); }
  }, [resultId, sameActor]);
  const invalidateReads = useCallback(() => { generation.current++; boardGeneration.current++; resultsGeneration.current++; resultGeneration.current++; resultsAbort.current?.abort(); }, []);
  const invalidateWorkspace = useCallback(() => { mounted.current = false; generation.current++; boardGeneration.current++; resultsGeneration.current++; resultGeneration.current++; resultsAbort.current?.abort(); pointGeneration.current++; creationGeneration.current++; }, []);
  useEffect(() => { mounted.current = true; return invalidateWorkspace; }, [invalidateWorkspace]);
  useEffect(() => {
    queueMicrotask(() => { if (mounted.current) { if (tab === "setup") void refresh(); else if (tab === "results") { void refreshResults(); void refreshResult(); } else if (tab === "leaderboard") void refreshBoard(); } });
    return invalidateReads;
  }, [invalidateReads, refresh, refreshBoard, refreshResult, refreshResults, revision, tab]);
  useEffect(() => {
    if (!resultFocusRequested.current || resultLoading || resultId && !resultSnapshot && !resultError) return;
    resultFocusRequested.current = false; resultRegion.current?.focus({ preventScroll: true }); resultRegion.current?.scrollIntoView({ block: "nearest" });
  }, [resultError, resultId, resultLoading, resultSnapshot]);
  useEffect(() => {
    const outcome = draftRecovery.outcome;
    if (!outcome?.current || lastDraftOutcome.current === outcome) return;
    lastDraftOutcome.current = outcome;
    queueMicrotask(() => { if (!mounted.current) return;
      const deleted = outcome.current?.state === "DELETED";
      const consumeSeed = deleted || outcome.originCurrent;
      const seeds = consumeSeed ? context.value.seeds.filter(item => item.key !== outcome.originKey) : context.value.seeds;
      if (consumeSeed && seeds.length !== context.value.seeds.length) {
        if (seeds.length) context.setValue({ seeds, activeKey: context.value.activeKey === outcome.originKey ? null : context.value.activeKey }); else context.discard();
      }
      if (deleted) {
        setSelection(current => current === outcome.contestId || current === "new" && seed?.key === outcome.originKey ? undefined : current);
        setSnapshot(current => current ? { ...current, contests: current.contests.filter(contest => contest.id !== outcome.contestId), selected: current.selected?.summary.id === outcome.contestId ? null : current.selected } : current);
        setEditingScoring(current => current === outcome.contestId ? null : current);
      } else if (outcome.originCurrent) {
        setSelection(current => outcome.navigate || current === "new" && seed?.key === outcome.originKey ? outcome.contestId : current);
        if (outcome.navigate) { setSnapshot(null); setEditingScoring(null); }
      }
      setRevision(value => value + 1);
    });
  }, [context, draftRecovery.outcome, seed?.key]);
  useEffect(() => {
    const focus = () => { if (managementPending || accessDenied || document.visibilityState === "hidden") return;
      if (tab === "leaderboard") void refreshBoard(); else if (tab === "results") { void refreshResults(); void refreshResult(); } else if (tab !== "templates") void refresh(); };
    window.addEventListener("focus", focus); window.addEventListener(COMPETITION_CHANGED, focus);
    const timer = tab === "leaderboard" ? window.setInterval(focus, 30000) : undefined;
    return () => { window.removeEventListener("focus", focus); window.removeEventListener(COMPETITION_CHANGED, focus); if (timer) window.clearInterval(timer); };
  }, [accessDenied, managementPending, refresh, refreshBoard, refreshResult, refreshResults, tab]);
  function closePoints() { pointGeneration.current++; setPointTarget(null); setPointDetail(null); setPointError(null); }
  function changeTab(next: Mode) {
    if (!managementWorkspace && (next === "setup" || next === "templates") || next === tab || !requestPerformanceDeparture()) return;
    creationGeneration.current++; setCreating(false);
    closePoints(); setTab(next); setAccessDenied(false);
  }
  function choose(id?: string, nextTab: Mode = "setup") {
    if (!managementWorkspace && (nextTab === "setup" || nextTab === "templates")) return;
    if (!requestPerformanceDeparture()) return;
    creationGeneration.current++; setCreating(false);
    if (nextTab === "leaderboard") { setBoardView("current"); setLeaderboard(null); setBoardError(null); }
    if (nextTab === "results") { resultGeneration.current++; setResultId(id ?? null); setResultSnapshot(null); setResultError(null); resultFocusRequested.current = true; }
    closePoints(); setSnapshot(null); setError(null); setSelection(id); setEditingScoring(null); setTab(nextTab); setAccessDenied(false); setRevision((value) => value + 1);
  }
  async function newCompetition() {
    if (!managementWorkspace || creating || !requestPerformanceDeparture()) return;
    const request = ++creationGeneration.current; setCreating(true); setError(null);
    try {
      const fresh = await loadCompetition(); sameActor(fresh);
      if (!mounted.current || request !== creationGeneration.current) return;
      const next = { key: `new:${crypto.randomUUID()}`, definition: freshCompetitionDefinition(fresh.today, fresh.eligibleReps.map((rep) => rep.id)) };
      closePoints(); setSnapshot(fresh); context.setValue({ seeds: [...context.value.seeds, next], activeKey: next.key });
      setSelection("new"); setEditingScoring(null); setTab("setup");
    } catch (failure) { if (mounted.current && request === creationGeneration.current) setError(message(failure)); }
    finally { if (mounted.current && request === creationGeneration.current) setCreating(false); }
  }
  function useTemplate(copy: TemplateCopySnapshot) {
    if (!managementWorkspace) return;
    sameActor(copy); closePoints(); const next = { key: `new:${crypto.randomUUID()}`, definition: competitionFromTemplate(copy, () => `custom_${crypto.randomUUID().replaceAll("-", "")}`) };
    context.setValue({ seeds: [...context.value.seeds, next], activeKey: next.key });
    setSnapshot(null); setSelection("new"); setEditingScoring(null); setTab("setup"); setRevision((value) => value + 1);
  }
  function confirmed(id: string, current?: CompetitionCurrentState) {
    if (selection === "new" && seed) { const seeds = context.value.seeds.filter((item) => item.key !== seed.key);
      if (seeds.length) context.setValue({ seeds, activeKey: null }); else context.discard(); }
    closePoints(); setSnapshot(null); setError(null); setEditingScoring(null); setSelection(current?.state === "DELETED" ? undefined : id); setRevision((value) => value + 1);
  }
  function discardNew() {
    if (!seed) return;
    creationGeneration.current++; setCreating(false);
    const seeds = context.value.seeds.filter((item) => item.key !== seed.key);
    if (seeds.length) context.setValue({ seeds, activeKey: null }); else context.discard();
    setSelection(undefined);
  }
  async function readPoints(target: PointTarget) {
    const request = ++pointGeneration.current; setPointLoading(true); setPointDetail(null); setPointError(null);
    try {
      let detail: CompetitionDetail | null;
      if (target.view) { const next = await loadCompetitionLeaderboard(target.view, isAdmin ? target.repId : undefined); sameActor(next);
        if (next.view !== target.view) throw new Error("The requested points context is unavailable.");
        detail = target.view === "current" ? next.current : next.results.find((item) => item.summary.id === target.contestId) ?? null;
      } else { const next = await loadCompetition(target.contestId, isAdmin ? target.repId : undefined); sameActor(next); detail = next.selected; }
      if (!detail || detail.summary.id !== target.contestId || detail.breakdown?.repId !== target.repId) throw new Error("Daily points detail is unavailable for this Rep. Standings remain available.");
      if (mounted.current && request === pointGeneration.current) setPointDetail(detail);
    } catch (failure) { if (mounted.current && request === pointGeneration.current) {
      if (isAdmin && failure instanceof CompetitionApiError && failure.reason === "FORBIDDEN") {
        pointGeneration.current++; setPointTarget(null); setPointDetail(null); setPointNotice("The selected Rep's daily detail is unavailable. Standings remain available.");
        if (target.view) void refreshBoard(); else if (tab === "results") void refreshResult(); else void refresh();
      } else setPointError(message(failure));
    } }
    finally { if (mounted.current && request === pointGeneration.current) setPointLoading(false); }
  }
  function openPoints(detail: CompetitionDetail, repId: string, name: string, today: string, view: PointTarget["view"]) {
    const target = { contestId: detail.summary.id, repId, name, today, view }; setPointNotice(null); setPointTarget(target); void readPoints(target);
  }
  function selectResult(id: string | null) {
    if (!requestPerformanceDeparture()) return;
    resultGeneration.current++; closePoints(); setResultId(id); setResultSnapshot(null); setResultError(null); resultFocusRequested.current = true;
  }
  const cardProps = { isAdmin, tab, managementWorkspace, managementPending, onChoose: choose, onEdit: setEditingScoring, onConfirmed: confirmed, onManagementPending: setManagementPending, onTemplatePending: setTemplatePending, onPoints: openPoints };
  const selected = selection && selection !== "new" && snapshot?.selected?.summary.id === selection ? snapshot.selected : null;
  const showNew = tab === "setup" && selection === "new";
  const current = snapshot?.contests.find((contest) => contest.state === "ACTIVE");
  const renderRows = (label: string, state: "DRAFT" | "UPCOMING" | "AWAITING_FINALIZATION") => {
    const rows = snapshot?.contests.filter((contest) => contest.state === state) ?? [];
    return rows.length ? <section className="competition__panel" aria-label={label}><h3>{label}</h3><ul className="competition__record-list">{rows.map((contest) => <li key={contest.id}><div><strong>{contest.name}</strong><small>{dateRange(contest)} · {stateLabels[contest.state]}</small></div><Button onClick={() => choose(contest.id)}>{state === "DRAFT" ? "Open draft" : "View competition"}</Button></li>)}</ul></section> : null;
  };
  const tabs: { id: Mode; label: string }[] = [...(managementWorkspace ? [{ id: "setup" as const, label: "Setup" }] : []), { id: "leaderboard", label: "Leaderboard" }, ...(managementWorkspace ? [{ id: "templates" as const, label: "Templates" }] : []), { id: "results", label: "Results" }];
  const pointsActivityDate = pointTarget && pointDetail ? pointTarget.today < pointDetail.summary.endDate ? pointTarget.today : pointDetail.summary.endDate : null;
  const pointsActivityHref = isAdmin && pointTarget && pointDetail && pointsActivityDate && pointsActivityDate >= pointDetail.summary.startDate
    ? activityContextHref({ repId: pointTarget.repId, month: pointsActivityDate.slice(0, 7), date: pointsActivityDate }) : null;
  return <div className="competition competition__workspace">
    {templateRecovery.panel}
    {draftRecovery.panel}
    <div className="competition__workspace-tabs" role="tablist" aria-label="Competition workspace">{tabs.map((item) => <button key={item.id} type="button" role="tab" id={`competition-tab-${item.id}`} aria-controls="competition-workspace-panel" aria-selected={tab === item.id} tabIndex={tab === item.id ? 0 : -1} disabled={managementPending} onKeyDown={tabKey} onClick={() => changeTab(item.id)}>{item.label}</button>)}</div>
    <div id="competition-workspace-panel" role="tabpanel" aria-labelledby={`competition-tab-${tab}`} className="competition__tab-panel">
      {pointNotice ? <Notice>{pointNotice}</Notice> : null}
      {tab === "templates" ? draftRecovery.pending ? <Notice>Confirm the earlier draft request before changing templates.</Notice> : <CompetitionTemplates actor={actor} onUse={useTemplate} onPending={setTemplatePending} /> : tab === "leaderboard" ? <>
        <div className="competition__toolbar"><div className="competition__segments" role="tablist" aria-label="Leaderboard period">{(["current", "last-week"] as const).map((view) => <button type="button" role="tab" aria-selected={boardView === view} tabIndex={boardView === view ? 0 : -1} key={view} onKeyDown={tabKey} onClick={() => { if (view !== boardView && requestPerformanceDeparture()) { closePoints(); setLeaderboard(null); setBoardError(null); setBoardView(view); setAccessDenied(false); } }}>{view === "current" ? "Current" : "Last week"}</button>)}</div>
          <Button disabled={boardLoading} onClick={() => { closePoints(); void refreshBoard(); }}>Refresh</Button></div>
        {boardError ? <Notice error><p>{leaderboard ? "Previously loaded scores may be stale. " : ""}{boardError}</p><Button onClick={() => void refreshBoard()}>Try again</Button></Notice> : null}
        {!leaderboard ? !boardError ? <p role="status">Loading leaderboard…</p> : null : boardView === "current" ? leaderboard.current?.summary.state === "ACTIVE" ? <CompetitionDetailCard {...cardProps} detail={leaderboard.current} meta={leaderboard} view="current" /> : <section className="competition__panel competition__empty"><h2>No active competition</h2><p>A competition appears here once an Admin activates it.</p></section> : <>
          <div className="competition__period-heading"><h2>Last week</h2>{leaderboard.window ? <p className="competition__hint">Competitions ending {dateRange(leaderboard.window)}</p> : null}</div>
          {leaderboard.results.map((detail) => <CompetitionDetailCard {...cardProps} key={detail.summary.id} detail={detail} meta={leaderboard} view="last-week" final />)}
          {leaderboard.pending.length ? <section className="competition__panel" aria-label="Results awaiting finalization"><h3>Results awaiting finalization</h3><ul className="competition__record-list">{leaderboard.pending.map((contest) => {
            const setupHref = competitionSetupHref(contest.id);
            return <li key={contest.id}><div><strong>{contest.name}</strong><small>{dateRange(contest)} · Corrections close {formatStatsSavedAt(contest.cutoffAt)}</small></div>
              {isAdmin && managementWorkspace ? <Button onClick={() => choose(contest.id)}>View competition</Button> : isAdmin && setupHref ? <CompetitionLink className="competition__button" href={setupHref}>View competition</CompetitionLink> : <span className="competition__badge">Awaiting finalization</span>}</li>;
          })}</ul></section> : null}
          {!leaderboard.results.length && !leaderboard.pending.length ? <section className="competition__panel competition__empty"><h3>No competitions ended last week</h3><p>Finalized results for this period will appear here.</p></section> : null}
        </>}
      </> : tab === "results" ? <div ref={resultRegion} tabIndex={-1} role="region" aria-label="Competition Results">
        {!resultId ? <CompetitionResultsIndex results={resultsIndex?.results ?? null} loading={resultsLoading} error={resultsError} onSelect={id => selectResult(id)} onRefresh={() => void refreshResults()} /> : <>
          <div className="competition__toolbar"><Button onClick={() => selectResult(null)}>All results</Button><Button disabled={resultLoading} onClick={() => { closePoints(); void refreshResult(); }}>Refresh result</Button></div>
          {resultError ? <Notice error><p>{resultError}</p><Button onClick={() => void refreshResult()}>Try again</Button></Notice> : null}
          {resultLoading && !resultSnapshot ? <p role="status">Loading preserved result…</p> : null}
          {resultSnapshot?.selected ? <CompetitionDetailCard {...cardProps} detail={resultSnapshot.selected} meta={resultSnapshot} view={null} final /> : null}
        </>}
      </div> : <>
        <div className="competition__toolbar"><div className="competition__actions">{tab === "setup" && selection ? <Button disabled={managementPending} onClick={() => choose()}>All competitions</Button> : null}
          <Button disabled={loading || managementPending} onClick={() => { if (requestPerformanceDeparture()) { closePoints(); void refresh(); } }}>Refresh</Button></div>
          {tab === "setup" ? <Button primary={!current} disabled={!snapshot || managementPending} onClick={newCompetition}>New competition</Button> : null}</div>
        {error ? <Notice error><p>{snapshot ? "Previously loaded competition data may be stale. " : ""}{error}</p><Button onClick={() => void refresh()}>Try again</Button></Notice> : null}
        {!snapshot ? !error ? <p role="status">Loading competition…</p> : null : !snapshot.isAdmin ? <Notice error>Admin access is required for Competition Setup.</Notice> : showNew || selected?.summary.state === "DRAFT" || selected?.summary.state === "ACTIVE" && editingScoring === selected.summary.id ?
          <CompetitionEditor key={showNew ? seed?.key ?? "new" : `${selected?.summary.id}:${selected?.summary.version}`} snapshot={snapshot} detail={showNew ? null : selected} seed={seed} onConfirmed={confirmed} onPending={setManagementPending} onTemplatePending={setTemplatePending} onCancel={() => setEditingScoring(null)} onDiscardNew={discardNew} /> : selected ? <>
            {<CompetitionDetailCard {...cardProps} detail={selected} meta={snapshot} view={null} final={selected.summary.state === "FINALIZED"} />}
            <FinalizeAction key={`finalize:${selected.summary.id}:${selected.summary.version}`} detail={selected} onConfirmed={confirmed} onPending={setFinalizationPending} blocked={managementRequestPending || templatePending} />
          </> : <>
            <section className="competition__panel competition__current-card" aria-label="Current competition"><div className="competition__title"><div><p className="competition__eyebrow">Current competition</p><h2>{current?.name ?? "No active competition"}</h2>
              {current ? <div className="competition__meta"><span>{dateRange(current)}</span><span className="competition__badge competition__badge--active">Active</span></div> : <p className="competition__hint">Create a competition or activate a saved draft to get started.</p>}</div>
              {current ? <Button primary onClick={() => choose(current.id)}>Open current competition</Button> : null}</div></section>
            {renderRows("Needs attention", "AWAITING_FINALIZATION")}{renderRows("Scheduled competitions", "UPCOMING")}{renderRows("Draft competitions", "DRAFT")}
            {context.value.seeds.length ? <section className="competition__panel" aria-label="Unsaved in this tab"><h3>Unsaved in this tab</h3><ul className="competition__record-list">{context.value.seeds.map((item) => <li key={item.key}><div><strong>{item.definition.name || "New competition"}</strong><small>{dateRange(item.definition)}</small></div>
              <Button disabled={managementPending} onClick={() => { if (requestPerformanceDeparture()) { creationGeneration.current++; setCreating(false); context.setValue({ ...context.value, activeKey: item.key }); setSelection("new"); } }}>Resume draft</Button></li>)}</ul></section> : null}
          </>}
      </>}
    </div>
    {pointTarget ? <CompetitionPointsDrawer key={`${pointTarget.contestId}:${pointTarget.repId}`} name={pointTarget.name} detail={pointDetail} loading={pointLoading} error={pointError} onClose={closePoints} onRetry={() => void readPoints(pointTarget)}>
      {pointDetail?.breakdown ? <><Breakdown score={pointDetail.breakdown} /><GoalsContext goals={pointDetail.goals} />
        {pointsActivityHref ? <CompetitionLink className="competition__button competition__section" href={pointsActivityHref}>Open selected Rep&apos;s Activity</CompetitionLink> : null}</> : null}
    </CompetitionPointsDrawer> : null}
  </div>;
}

export function CompetitionPanel({ mode = "leaderboard" }: { mode?: Mode }) {
  const { state } = useAuthSession();
  if (state.kind !== "authenticated") return <div className="competition"><Notice>Sign in to view competitions.</Notice></div>;
  const canManage = state.context.role === "ADMIN" && state.context.capabilities.includes("MANAGE_COMPETITION_SETUP");
  if ((mode === "setup" || mode === "templates") && !canManage)
    return <div className="competition"><Notice error>Admin access is required for Competition Setup.</Notice></div>;
  const scope = `${state.context.user.agencyId}:${state.context.user.id}:${canManage}`;
  return <CompetitionDraftRecoveryProvider key={scope} scope={scope}><CompetitionTemplateRecoveryProvider><CompetitionWorkspace key={mode} mode={mode} actor={state.context.user} isAdmin={canManage} /></CompetitionTemplateRecoveryProvider></CompetitionDraftRecoveryProvider>;
}
export function CompetitionPage({ mode }: { mode: Mode }) {
  return <main className="august-shell"><div className="august-shell__inner"><header className="august-topbar"><SurfaceBrand />
    <SurfaceNavigation activeId="leaderboard" setupActive={mode === "setup"} suppressActive={mode === "results"} /><AuthControls /></header>
    <section className="august-hero competition__page-heading"><h1>Competitions</h1></section><CompetitionPanel mode={mode} /></div></main>;
}
