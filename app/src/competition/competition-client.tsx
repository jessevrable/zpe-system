"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AuthControls, useAuthSession } from "../auth";
import { usePerformanceDraft, usePerformanceDraftStore } from "../auth/performance-drafts";
import { requestPerformanceDeparture } from "../auth/performance-leave-request";
import { SurfaceBrand, SurfaceNavigation } from "../august-mvp-shell/shell-navigation";
import { formatStatsDate, formatStatsMonth, formatStatsSavedAt } from "../august-mvp-shell/stats/date-display";
import type { CompetitionBoard, CompetitionCommand, CompetitionDetail, CompetitionScoringPreview, CompetitionSnapshot } from "./api";
import { COMPETITION_CHANGED, CompetitionApiError, loadCompetition, mutateCompetition, previewCompetitionScoring } from "./api-client";
import { COMPETITION_DAILY_GOAL_METRICS, COMPETITION_METRIC_LABELS, COMPETITION_STANDARD_METRICS,
  type CompetitionDefinition, type CompetitionGoalSnapshot, type CompetitionMetricRule, type CompetitionPrivateScore } from "./domain";
import { formatExactPoints, formatRankedPoints } from "./format";
import { formatConfiguredCompetitionDecimal } from "./configured-value-display";
import { competitionSetupHref } from "./context-link";
import { validateCompetitionDefinition, validateCompetitionScoringRevision } from "./validation";
import { activityContextHref } from "../august-mvp-shell/activity/activity-context-navigation";
import "./competition.css";

type Mode = "setup" | "leaderboard" | "results";
const stateLabels = { DRAFT: "Draft", UPCOMING: "Upcoming", ACTIVE: "Active", AWAITING_FINALIZATION: "Awaiting finalization", FINALIZED: "Finalized", DEACTIVATED: "Deactivated" };
function newDefinition(today: string, repIds: string[]): CompetitionDefinition {
  return { name: "", startDate: today, endDate: today, participantRepIds: repIds, pyramidBonusEnabled: false,
    metrics: COMPETITION_STANDARD_METRICS.map((metricId) => ({ id: metricId, kind: "STANDARD", metricId,
      name: COMPETITION_METRIC_LABELS[metricId], definition: "", enabled: false, showOnBoard: false,
      mode: "UNIT", points: "0", multiplier: "1", factor: "1" })) };
}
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
function CompetitionEditor({ snapshot, detail, onConfirmed, onPending, onCancel }: { snapshot: CompetitionSnapshot; detail: CompetitionDetail | null;
  onConfirmed: (contestId: string) => void; onPending: (pending: boolean) => void; onCancel?: () => void }) {
  const active = detail?.summary.state === "ACTIVE";
  const initial: SetupDraft = { definition: detail?.definition ?? newDefinition(snapshot.today, snapshot.eligibleReps.map((rep) => rep.id)), pending: null };
  const draft = usePerformanceDraft("competitions", active ? `scoring:${detail.summary.id}` : detail?.summary.id ?? "new", String(detail?.summary.version ?? 0), "competition", initial);
  const { definition, pending } = draft.value;
  const [busy, setBusy] = useState(false), [error, setError] = useState<CompetitionApiError | Error | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [preview, setPreview] = useState<CompetitionScoringPreview | null>(null);
  const previewGeneration = useRef(0), previewAbort = useRef<AbortController | null>(null), previewRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const issues = active ? validateCompetitionScoringRevision(initial.definition, definition) : validateCompetitionDefinition(definition);
  const dirty = JSON.stringify(definition) !== JSON.stringify(initial.definition);
  const locked = busy || Boolean(pending) || Boolean(draft.conflict);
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

  function update(next: CompetitionDefinition) { previewGeneration.current++; previewAbort.current?.abort(); setPreview(null); draft.setValue({ definition: next, pending: null }); setError(null); }
  function updateRule(id: string, change: Partial<CompetitionMetricRule>) {
    update({ ...definition, metrics: definition.metrics.map((rule) => rule.id === id ? { ...rule, ...change } : rule) });
  }
  async function send(command: CompetitionCommand) {
    if (busy) return;
    setBusy(true); setError(null);
    draft.setValue({ definition, pending: command });
    const revision = draft.submittedRevision();
    try {
      const result = await mutateCompetition(command, Boolean(pending));
      draft.clearSubmitted(revision);
      onConfirmed(result.contestId);
    } catch (failure) {
      const error = failure instanceof Error ? failure : new Error(message(failure));
      setError(error);
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION")
        { draft.setValue({ definition, pending: null }); setPreview(null); }
    } finally { setBusy(false); }
  }
  function save(event: FormEvent) {
    event.preventDefault(); setAttempted(true);
    if (issues.length || locked) return;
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
  return <form className="competition__panel" onSubmit={save} data-competition-dirty={dirty}>
    <div className="competition__title"><div><h2>{active ? "Edit competition scoring" : detail ? "Edit draft" : "New competition"}</h2>
      {active ? <div className="competition__meta"><strong>{definition.name}</strong><span>{dateRange(definition)}</span></div> : null}</div><span className="competition__badge">{active ? "Active" : "Draft"}</span></div>
    {draft.conflict ? <Notice error><p>Saved values changed. Your draft is retained.</p>
      <details><summary>Compare versions</summary><p>Saved: {initial.definition.name || "Untitled"}</p><CompetitionRules definition={initial.definition} />
        <p>Your draft: {(draft.conflict.value as SetupDraft).definition.name || "Untitled"}</p><CompetitionRules definition={(draft.conflict.value as SetupDraft).definition} /></details>
      <div className="competition__actions"><Button onClick={draft.restore} type="button">Restore draft for review</Button><Button onClick={draft.discard} type="button">Discard draft</Button></div></Notice> : null}
    <fieldset disabled={locked}>
      {!active ? <><div className="competition__fields competition__section">
        <label>Competition name<input autoComplete="off" maxLength={100} required value={definition.name} onChange={(event) => update({ ...definition, name: event.target.value })} /></label>
        <label>Start date<input required type="date" value={definition.startDate} onChange={(event) => update({ ...definition, startDate: event.target.value })} /></label>
        <label>End date<input min={definition.startDate} required type="date" value={definition.endDate} onChange={(event) => update({ ...definition, endDate: event.target.value })} /></label>
      </div>
      <fieldset className="competition__section"><legend>Participants</legend>
        {!snapshot.eligibleReps.length ? <p className="competition__hint">No eligible Reps. Complete Rep setup before activating a competition.</p> : null}
        <div className="competition__participants">{snapshot.eligibleReps.map((rep) => <label className="competition__check" key={rep.id}>
          <input type="checkbox" checked={definition.participantRepIds.includes(rep.id)} onChange={(event) => update({ ...definition,
            participantRepIds: event.target.checked ? [...definition.participantRepIds, rep.id] : definition.participantRepIds.filter((id) => id !== rep.id) })} />{rep.displayName}</label>)}</div>
        {definition.participantRepIds.some((id) => !snapshot.eligibleReps.some((rep) => rep.id === id)) ? <p role="alert" className="competition__hint">A selected Rep is no longer eligible. Remove unavailable selections before activation.</p> : null}
        {definition.participantRepIds.filter((id) => !snapshot.eligibleReps.some((rep) => rep.id === id)).map((id) => <label key={id} className="competition__check"><input checked type="checkbox" onChange={() => update({ ...definition, participantRepIds: definition.participantRepIds.filter((item) => item !== id) })} />Unavailable Rep — remove selection</label>)}
      </fieldset></> : <details className="competition__section"><summary>Participants · {detail.participants.length}</summary><ul>{detail.participants.map((participant) => <li key={participant.repId}>{participant.displayName}</li>)}</ul></details>}
      <div className="competition__section"><h3>Scoring metrics</h3>
        <div className="competition__scroll"><table className="competition__metric-table"><thead><tr><th>Score</th><th>Metric</th><th>Scoring mode</th><th>Points</th><th>Multiplier</th><th>Factor</th><th>Board</th></tr></thead>
          <tbody>{definition.metrics.map((rule) => <tr key={rule.id}><td><input aria-label={`Score ${rule.name || "custom count"}`} type="checkbox" checked={rule.enabled} onChange={(event) => updateRule(rule.id, { enabled: event.target.checked })} /></td>
            <td><div className="competition__metric-label">{rule.kind === "STANDARD" ? rule.name : active ? <><strong>{rule.name}</strong><p className="competition__hint">{rule.definition}</p></> : <><label>Count name<input required maxLength={80} value={rule.name} onChange={(event) => updateRule(rule.id, { name: event.target.value })} /></label>
              <label>What counts?<textarea required maxLength={400} value={rule.definition} onChange={(event) => updateRule(rule.id, { definition: event.target.value })} /></label>
              <Button onClick={() => update({ ...definition, metrics: definition.metrics.filter((item) => item.id !== rule.id) })} type="button">Remove custom count</Button></>}</div></td>
            <td><select aria-label={`${rule.name} scoring mode`} value={rule.mode} onChange={(event) => updateRule(rule.id, { mode: event.target.value as CompetitionMetricRule["mode"] })}>
              <option value="UNIT">Points per unit</option>{rule.kind === "STANDARD" && COMPETITION_DAILY_GOAL_METRICS.includes(rule.metricId as typeof COMPETITION_DAILY_GOAL_METRICS[number]) ? <option value="DAILY_GOAL_PROGRESS">Points at goal</option> : null}</select></td>
            {(["points", "multiplier", "factor"] as const).map((key) => <td key={key}><input aria-label={`${rule.name} ${key}`} inputMode="decimal" required pattern="(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)" value={rule[key]} onChange={(event) => updateRule(rule.id, { [key]: event.target.value })} /></td>)}
            <td><input aria-label={`Show ${rule.name || "custom count"} on board`} checked={rule.showOnBoard} type="checkbox" onChange={(event) => updateRule(rule.id, { showOnBoard: event.target.checked })} /></td></tr>)}</tbody></table></div>
        <div className="competition__actions competition__section">{!active ? <Button onClick={() => update({ ...definition, metrics: [...definition.metrics,
          { id: `custom_${crypto.randomUUID().replaceAll("-", "")}`, kind: "CUSTOM", name: "", definition: "", mode: "UNIT", points: "0", multiplier: "1", factor: "1", enabled: true, showOnBoard: true }] })} type="button">Add custom count</Button> : null}
          <label className="competition__check"><input checked={definition.pyramidBonusEnabled} type="checkbox" onChange={(event) => update({ ...definition, pyramidBonusEnabled: event.target.checked })} />Daily Pyramid bonus</label></div>
        <p className="competition__hint">Daily-goal points use each Rep’s saved goal. Multipliers and factors of 1 leave the rate unchanged. Board visibility does not change scoring.</p>
      </div>
    </fieldset>
    {preview ? <div ref={previewRef} tabIndex={-1} role="region" aria-label="Scoring change preview"><ScoringPreview preview={preview} original={initial.definition} /></div> : null}
    {attempted && issues.length ? <Notice error><ul>{issues.map((issue, index) => <li key={index}>{issue.message}</li>)}</ul></Notice> : null}
    <div ref={feedbackRef} role={error || pending ? "group" : undefined} aria-label={error || pending ? "Competition request status" : undefined} tabIndex={error || pending ? -1 : undefined}>
      {error ? <Notice error><p>{error instanceof CompetitionApiError && error.reason === "OVERLAP" ? "These dates overlap an activated competition." : error.message}</p>
        {blockingCompetition && blockingCompetitionHref ? <p><CompetitionLink href={blockingCompetitionHref} onNavigate={() => onConfirmed(blockingCompetition.id)}>{blockingCompetition.name}</CompetitionLink> · {dateRange(blockingCompetition)}</p> : null}
        {error instanceof CompetitionApiError && error.issues.length ? <ul>{error.issues.map((item, index) => <li key={index}>{item}</li>)}</ul> : null}
        {error instanceof CompetitionApiError && error.reason === "CONFLICT" ? <Button onClick={() => detail && onConfirmed(detail.summary.id)} type="button">Load saved version</Button> : null}</Notice> : null}
      {pending ? <Notice><p>{busy ? "Checking the original request…" : "This request needs confirmation before another change."}</p>
        {!busy ? <Button onClick={() => void send(pending)} type="button">Check original request</Button> : null}</Notice> : null}
    <div className="competition__actions competition__form-footer"><Button disabled={locked || active && !dirty} primary={!detail || dirty} type="submit">{active ? busy ? pending ? "Saving…" : "Loading preview…" : preview ? "Save scoring changes" : "Preview scoring changes" : busy && pending?.action === "SAVE_DRAFT" ? "Saving…" : "Save draft"}</Button>
      {dirty && !locked ? <Button onClick={draft.discard} type="button">Discard changes</Button> : null}
      {detail && !active ? <Button disabled={dirty || locked || issues.length > 0} onClick={activate} primary type="button">{busy && pending?.action === "ACTIVATE" ? "Activating…" : "Activate"}</Button> : null}
      {active ? <Button disabled={locked} type="button" onClick={() => { draft.discard(); onCancel?.(); }}>Cancel editing</Button> : null}
      <span className="competition__hint">{dirty ? "Unsaved changes" : detail ? `Saved · version ${detail.summary.version}` : "Not saved"}</span>
    </div>
    </div>
  </form>;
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

export function CompetitionStandings({ board, definition, ownRepId, activityHref }: { board: CompetitionBoard; definition: CompetitionDefinition; ownRepId: string | null; activityHref?: string | null }) {
  if (board.status !== "COMPUTABLE") return <Notice error><p>Scores are not computable. No official ranking is shown.</p>{board.issues.length ? <ul>{board.issues.map((issue, index) => <li key={index}>{issue}</li>)}</ul> : null}</Notice>;
  if (!board.rows.length) return <p className="competition__hint">No eligible participants for this competition.</p>;
  const displayed = formatRankedPoints(board.rows);
  const columns = definition.metrics.filter((rule) => rule.showOnBoard);
  return <>{!board.hasAcceptedInputs ? <p className="competition__hint" role="status">No saved Activity for {definition.startDate === definition.endDate ? formatStatsDate(definition.startDate) : dateRange(definition)}. Points are 0. {activityHref ? <CompetitionLink href={activityHref}>Open Activity</CompetitionLink> : null}</p> : null}
    <div className="competition__scroll"><table className="competition__board"><caption className="sr-only">Competition standings by total exact points</caption>
    <thead><tr><th>Rank</th><th>Rep</th><th>Total points</th>{columns.map((rule) => <th key={rule.id}>{rule.name}</th>)}</tr></thead>
    <tbody>{board.rows.map((row) => <tr key={row.repId} className={row.repId === ownRepId ? "competition__own-row" : undefined}>
      <td className="competition__rank">{row.rank}</td><td>{row.displayName}{row.repId === ownRepId ? <small className="competition__hint"> · You</small> : null}</td>
      <td><details className="competition__exact"><summary>{displayed[row.repId].text}</summary><small>Exact points: {displayed[row.repId].exact}</small></details></td>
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
    if (busy || blocked || !pending && (detail.summary.state !== "AWAITING_FINALIZATION" || !window.confirm("Finalize this competition? The server will preserve accepted-before-cutoff scores. Results cannot be reopened."))) return;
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
    <Button disabled={busy || blocked} onClick={() => void finalize()} primary>{busy ? "Checking…" : pending ? "Check original finalization" : "Finalize results"}</Button></div>
    {error ? <Notice error>{error.message}</Notice> : null}</section>;
}

function CompetitionManagementActions({ detail, onEdit, onConfirmed, onPending }: { detail: CompetitionDetail; onEdit: () => void;
  onConfirmed: (id: string) => void; onPending: (pending: boolean) => void }) {
  const initial: { pending: CompetitionCommand | null } = { pending: null };
  const cancelDraft = usePerformanceDraft("competitions", `deactivate:${detail.summary.id}`, String(detail.summary.version), "competition", initial);
  const scoreInitial: SetupDraft = { definition: detail.definition, pending: null };
  const scoreDraft = usePerformanceDraft("competitions", `scoring:${detail.summary.id}`, String(detail.summary.version), "competition", scoreInitial);
  const store = usePerformanceDraftStore();
  const [busy, setBusy] = useState(false), [error, setError] = useState<Error | null>(null), [scoreRejected, setScoreRejected] = useState(false);
  const feedback = useRef<HTMLDivElement>(null);
  const cancelPending = cancelDraft.value.pending ?? (cancelDraft.conflict?.value as typeof initial | undefined)?.pending;
  const scoreValue = (scoreDraft.conflict?.value as SetupDraft | undefined) ?? scoreDraft.value;
  const scorePending = scoreRejected ? null : scoreValue.pending;
  const pending = cancelPending ?? scorePending;
  const canDeactivate = detail.summary.state === "ACTIVE" || detail.summary.state === "UPCOMING";
  const retainedScoring = JSON.stringify(scoreValue.definition) !== JSON.stringify(detail.definition);
  useLeaveGuard(busy || Boolean(pending), retainedScoring);
  useEffect(() => { onPending(busy || Boolean(pending)); return () => onPending(false); }, [busy, pending, onPending]);
  useEffect(() => {
    if (busy || !error && !pending) return;
    feedback.current?.focus({ preventScroll: true }); feedback.current?.scrollIntoView({ block: "nearest" });
  }, [busy, error, pending]);
  async function send(command: CompetitionCommand, replay: boolean) {
    if (busy) return;
    const recovery = command.action === "DEACTIVATE" ? cancelDraft : scoreDraft;
    if (!replay) cancelDraft.setValue({ pending: command });
    const revision = recovery.submittedRevision(); setBusy(true); setError(null);
    try {
      const result = await mutateCompetition(command, replay); recovery.clearSubmitted(revision); onConfirmed(result.contestId);
    } catch (failure) {
      setError(failure instanceof Error ? failure : new Error(message(failure)));
      if (failure instanceof CompetitionApiError && failure.outcome === "KNOWN_REJECTION") {
        if (command.action === "DEACTIVATE") cancelDraft.clearSubmitted(revision);
        else if (store.revision("competitions", `scoring:${detail.summary.id}`) === revision &&
          store.write("competitions", `scoring:${detail.summary.id}`, String(detail.summary.version), "competition",
            { definition: scoreValue.definition, pending: null }) >= 0) setScoreRejected(true);
      }
    } finally { setBusy(false); }
  }
  function deactivate() {
    if (busy || pending || !canDeactivate || !window.confirm("Deactivate this competition? It will stop without a winner or saved Results. Activity and custom counts will remain.")) return;
    void send({ action: "DEACTIVATE", contestId: detail.summary.id, commandId: crypto.randomUUID(), expectedVersion: detail.summary.version }, false);
  }
  return <div className="competition__section" ref={feedback} tabIndex={error || pending ? -1 : undefined} role={error || pending ? "group" : undefined}
    aria-label={error || pending ? "Competition management request status" : undefined}>
    <div className="competition__actions">
      {detail.summary.state === "ACTIVE" ? <Button disabled={busy || Boolean(pending)} onClick={onEdit}>Edit competition</Button> : null}
      {canDeactivate ? <Button disabled={busy || Boolean(pending)} onClick={deactivate}>Deactivate</Button> : null}
      {canDeactivate || detail.summary.state === "AWAITING_FINALIZATION" ? <CompetitionLink className="competition__button" href={`/leaderboard?contestId=${encodeURIComponent(detail.summary.id)}`}>View leaderboard</CompetitionLink> : null}
      {retainedScoring && !pending ? <Button disabled={busy} onClick={scoreDraft.discard}>Discard retained scoring changes</Button> : null}
    </div>
    {error ? <Notice error>{error.message}</Notice> : null}
    {pending ? <Notice><p>{busy ? "Checking the original request." : "An earlier management request needs confirmation before another change."}</p>
      {!busy ? <Button onClick={() => void send(pending, true)}>Check original {pending.action === "DEACTIVATE" ? "Deactivate" : "scoring save"}</Button> : null}</Notice> : null}
  </div>;
}

function CompetitionWorkspace({ mode, actor }: { mode: Mode; actor: { agencyId: string; id: string } }) {
  const [snapshot, setSnapshot] = useState<CompetitionSnapshot | null>(null), [selection, setSelection] = useState<string | undefined>(() =>
    typeof window === "undefined" ? undefined : new URLSearchParams(window.location.search).get("contestId") ?? undefined);
  const [repId, setRepId] = useState<string | undefined>(), [loading, setLoading] = useState(true), [error, setError] = useState<string | null>(null);
  const [managementRequestPending, setManagementPending] = useState(false), [finalizationPending, setFinalizationPending] = useState(false);
  const managementPending = managementRequestPending || finalizationPending;
  const [editingScoring, setEditingScoring] = useState<string | null>(null);
  const [detailRecovery, setDetailRecovery] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const generation = useRef(0), mounted = useRef(true);
  const refresh = useCallback(async () => {
    const request = ++generation.current; setLoading(true);
    try {
      const next = await loadCompetition(selection === "new" ? undefined : selection, repId);
      if (!mounted.current || generation.current !== request) return;
      if (next.agencyId !== actor.agencyId || next.userId !== actor.id) throw new Error("Competition context changed. Reload the page.");
      setSnapshot(next); setError(null); setAccessDenied(false);
    } catch (failure) { if (mounted.current && generation.current === request) {
      if (failure instanceof CompetitionApiError && ["FORBIDDEN", "NOT_FOUND"].includes(failure.reason)) setSnapshot(null);
      if (failure instanceof CompetitionApiError && failure.reason === "FORBIDDEN" && repId) {
        // A selected Rep may lose eligibility between the chooser and the protected read.
        // Retry the base board once, with no selected target; a base denial never loops.
        setDetailRecovery(true); setRepId(undefined);
      }
      if (failure instanceof CompetitionApiError && failure.reason === "FORBIDDEN" && !repId) setAccessDenied(true);
      setError(message(failure));
    } }
    finally { if (mounted.current && generation.current === request) setLoading(false); }
  }, [actor.agencyId, actor.id, repId, selection]);
  const invalidate = useCallback(() => { mounted.current = false; generation.current++; }, []);
  useEffect(() => { mounted.current = true; queueMicrotask(() => { if (mounted.current) void refresh(); }); return invalidate; }, [invalidate, refresh]);
  useEffect(() => {
    function focus() { if (!managementPending && !accessDenied && document.visibilityState !== "hidden") void refresh(); }
    window.addEventListener("focus", focus); window.addEventListener(COMPETITION_CHANGED, focus);
    const timer = mode === "leaderboard" ? window.setInterval(focus, 30000) : undefined;
    return () => { window.removeEventListener("focus", focus); window.removeEventListener(COMPETITION_CHANGED, focus); if (timer) window.clearInterval(timer); };
  }, [accessDenied, managementPending, mode, refresh]);
  function choose(id: string) {
    if (!requestPerformanceDeparture()) return;
    if (id !== selection) { setSnapshot(null); setLoading(true); }
    setEditingScoring(null); setDetailRecovery(false); setRepId(undefined); setSelection(id);
  }
  function confirmed(id: string) {
    // An accepted write invalidates the old saved version. Never relabel that old form as the new saved truth.
    setEditingScoring(null); setSnapshot(null); setLoading(true); setDetailRecovery(false); setRepId(undefined); setSelection(id);
    if (id === selection) void refresh();
  }
  const detail = snapshot?.selected ?? null;
  const eligibleChoices = snapshot?.contests.filter((contest) => contest.state !== "DEACTIVATED" && (mode === "setup" || mode === "results" ? mode === "setup" || contest.state === "FINALIZED" : contest.state !== "DRAFT" && contest.state !== "FINALIZED")) ?? [];
  const finalized = snapshot?.contests.filter((contest) => contest.state === "FINALIZED") ?? [];
  const selectedIsFinalized = detail?.summary.state === "FINALIZED";
  const displayDetail = mode === "results" ? selectedIsFinalized ? detail : null : mode === "leaderboard" && (selectedIsFinalized || detail?.summary.state === "DRAFT") ? null : detail;
  const privateRows = displayDetail?.summary.state === "DEACTIVATED" ? [] : displayDetail?.board.rows.filter((row) => snapshot?.eligibleReps.some((rep) => rep.id === row.repId)) ?? [];
  const activityRepId = snapshot?.isAdmin ? repId && privateRows.some((row) => row.repId === repId) ? repId : snapshot.ownRepId : snapshot?.ownRepId;
  const activityDate = displayDetail && snapshot ? snapshot.today < displayDetail.summary.endDate ? snapshot.today : displayDetail.summary.endDate : undefined;
  const activityHref = activityRepId && activityDate && displayDetail && activityDate >= displayDetail.summary.startDate && displayDetail.summary.state !== "DEACTIVATED"
    ? activityContextHref({ repId: activityRepId, month: activityDate.slice(0, 7), date: activityDate }) : null;
  const showNew = mode === "setup" && (selection === "new" || snapshot && !snapshot.contests.length);
  return <div className="competition" aria-busy={loading}>
    <div className="competition__toolbar"><label>Competition<select aria-label="Competition" disabled={managementPending || loading && !snapshot} value={showNew ? "new" : displayDetail?.summary.id ?? ""} onChange={(event) => choose(event.target.value)}>
      <option value="">{mode === "results" ? "Select a finalized competition" : "Select a competition"}</option>{eligibleChoices.map((contest) => <option key={contest.id} value={contest.id}>{contest.name} · {stateLabels[contest.state]}</option>)}
      {displayDetail?.summary.state === "DEACTIVATED" ? <option disabled value={displayDetail.summary.id}>{displayDetail.summary.name} · Deactivated</option> : null}
      {mode === "setup" ? <option value="new">New competition</option> : null}</select></label>
      <div className="competition__actions"><Button disabled={loading || managementPending} onClick={() => { if (requestPerformanceDeparture()) void refresh(); }} type="button">{loading ? "Refreshing…" : "Refresh"}</Button>
        {mode !== "setup" && snapshot?.isAdmin ? <CompetitionLink className="competition__button" href="/competition-setup">Competition Setup</CompetitionLink> : null}
        {mode !== "leaderboard" ? <CompetitionLink className="competition__button" href="/leaderboard">Live Leaderboard</CompetitionLink> : null}</div></div>
    {error ? <Notice error><p>{snapshot ? "Previously loaded scores may be stale. " : ""}{error}</p><Button onClick={() => void refresh()} type="button">Try again</Button></Notice> : null}
    {detailRecovery && !repId && snapshot?.isAdmin ? <Notice>The selected Rep’s daily detail is unavailable. Standings remain available.</Notice> : null}
    {!snapshot ? !error ? <p role="status">Loading competition…</p> : null : <>
      {mode === "setup" && !snapshot.isAdmin ? <Notice error>Admin access is required for Competition Setup.</Notice> : showNew || mode === "setup" && (displayDetail?.summary.state === "DRAFT" || displayDetail?.summary.state === "ACTIVE" && editingScoring === displayDetail.summary.id) ?
        <CompetitionEditor key={`${actor.id}:${showNew ? "new" : displayDetail?.summary.id}:${showNew ? 0 : displayDetail?.summary.version}`} snapshot={snapshot} detail={showNew ? null : displayDetail} onConfirmed={confirmed} onPending={setManagementPending} onCancel={() => setEditingScoring(null)} /> : displayDetail ? <>
          <section className="competition__panel"><div className="competition__title"><div><h2>{displayDetail.summary.name}</h2><div className="competition__meta"><span>{dateRange(displayDetail.summary)}</span>
            <span className={`competition__badge${displayDetail.summary.state === "ACTIVE" ? " competition__badge--active" : ""}`}>{stateLabels[displayDetail.summary.state]}</span></div></div>
            {displayDetail.result && mode !== "results" ? <CompetitionLink className="competition__button" href={`/competition-results?contestId=${encodeURIComponent(displayDetail.summary.id)}`}>View final results</CompetitionLink> : null}</div>
            {displayDetail.summary.state === "DEACTIVATED" ? <Notice>Deactivated. No winner or Results were saved. Activity and custom counts remain.</Notice> : mode === "results" && displayDetail.result ? <p className="competition__hint">Finalized {formatStatsSavedAt(displayDetail.result.finalizedAt)} · corrections closed {formatStatsSavedAt(displayDetail.result.cutoffAt)}</p> :
              <p className="competition__hint">{displayDetail.summary.state === "UPCOMING" ? "Scoring begins on the start date." : `Updated ${formatStatsSavedAt(displayDetail.board.asOf)}`}{error ? " · Refresh unavailable" : ""}</p>}
            {snapshot.isAdmin && mode === "setup" ? <CompetitionManagementActions key={`${displayDetail.summary.id}:${displayDetail.summary.version}`} detail={displayDetail} onEdit={() => setEditingScoring(displayDetail.summary.id)} onConfirmed={confirmed} onPending={setManagementPending} /> : null}
            {displayDetail.excludedParticipantRepIds.length ? <p className="competition__hint">{displayDetail.excludedParticipantRepIds.length} previously enrolled participant(s) excluded from this future-starting contest. Original enrollment is retained.</p> : null}
            {displayDetail.summary.state === "DEACTIVATED" ? null : mode === "results" && !displayDetail.result ? <Notice>Final results are not available.</Notice> : displayDetail.summary.state === "UPCOMING" ? null :
              <CompetitionStandings board={mode === "results" ? displayDetail.result!.board : displayDetail.board} definition={displayDetail.definition} ownRepId={snapshot.ownRepId} activityHref={activityHref} />}
            <CompetitionRules definition={displayDetail.definition} />
            <details className="competition__section"><summary>Participants · {displayDetail.participants.length}</summary>
              <ul>{displayDetail.participants.map((participant) => <li key={participant.repId}>{participant.displayName}
                {displayDetail.excludedParticipantRepIds.includes(participant.repId) ? " · excluded before start" : ""}</li>)}</ul></details>
          </section>
          {snapshot.isAdmin && mode === "setup" ? <FinalizeAction key={`finalize:${displayDetail.summary.id}:${displayDetail.summary.version}`} detail={displayDetail} onConfirmed={confirmed} onPending={setFinalizationPending} blocked={managementRequestPending} /> : null}
          {snapshot.isAdmin && privateRows.length ? <label>Score detail for<select disabled={managementPending || loading} value={repId ?? (privateRows.some((row) => row.repId === snapshot.ownRepId) ? snapshot.ownRepId! : "")} onChange={(event) => {
            if (!requestPerformanceDeparture()) return;
            setSnapshot(null); setLoading(true); setDetailRecovery(false); setRepId(event.target.value || undefined);
          }}><option value="">Select a Rep</option>{privateRows.map((row) => <option key={row.repId} value={row.repId}>{row.displayName}</option>)}</select></label> : null}
          {activityHref && snapshot.isAdmin ? <CompetitionLink className="competition__button" href={activityHref}>Open selected Rep’s Activity</CompetitionLink> : null}
          {displayDetail.summary.state !== "DEACTIVATED" && displayDetail.breakdown ? <section className="competition__panel"><Breakdown score={displayDetail.breakdown} /><GoalsContext goals={displayDetail.goals} /></section> : null}
        </> : <section className="competition__panel competition__empty"><h2>{mode === "results" ? "No result selected" : "No active competition"}</h2>
          <p>{mode === "results" ? "Open the result from its competition context." : "A competition will appear here once an Admin activates it."}</p>
          {mode !== "setup" && finalized[0] ? <CompetitionLink className="competition__button" href={`/competition-results?contestId=${encodeURIComponent(finalized[0].id)}`}>View {finalized[0].name} results</CompetitionLink> : null}
          {mode === "setup" ? <Button primary onClick={() => choose("new")}>New competition</Button> : null}</section>}
    </>}
  </div>;
}

export function CompetitionPanel({ mode = "leaderboard" }: { mode?: Mode }) {
  const { state } = useAuthSession();
  if (state.kind !== "authenticated") return <div className="competition"><Notice>Sign in to view competitions.</Notice></div>;
  if (mode === "setup" && (state.context.role !== "ADMIN" || !state.context.capabilities.includes("MANAGE_COMPETITION_SETUP")))
    return <div className="competition"><Notice error>Admin access is required for Competition Setup.</Notice></div>;
  return <CompetitionWorkspace key={`${state.context.user.agencyId}:${state.context.user.id}:${mode}`} mode={mode} actor={state.context.user} />;
}
export function CompetitionPage({ mode }: { mode: "setup" | "results" }) {
  const title = mode === "setup" ? "Competition Setup" : "Competition Results";
  return <main className="august-shell"><div className="august-shell__inner"><header className="august-topbar"><SurfaceBrand />
    <SurfaceNavigation activeId="leaderboard" setupActive={mode === "setup"} suppressActive={mode === "results"} /><AuthControls /></header>
    <section className="august-hero"><h1>{title}</h1></section><CompetitionPanel mode={mode} /></div></main>;
}
