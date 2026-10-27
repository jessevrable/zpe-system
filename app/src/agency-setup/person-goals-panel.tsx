"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useAuthSession } from "../auth";
import { DraftConflictNotice, usePerformanceDraft, usePerformanceDraftStore } from "../auth/performance-drafts";
import { requestPerformanceDeparture } from "../auth/performance-leave-request";
import { getAgencyCalendarDate } from "../august-mvp-shell/activity/agency-calendar";
import { useAgencyDateClock } from "../august-mvp-shell/stats/agency-date-clock";
import { editableMonth, nextMonth, resolveRepGoals, selectDated, type DailyThresholds } from "../server/agency-setup/performance-domain";
import { loadPerformance, savePerformance, PerformanceApiError, type SetupPerformance } from "./performance-api";
import { formatAgencyMonth, formatEffectiveMonth } from "./month-label";
import styles from "./performance.module.css";

const dailyFields = [["calls", "Calls"], ["policyQuotes", "Policy quotes"], ["soldPolicies", "Sold policies"], ["talkMinutes", "Talk minutes"]] as const;
function dailyForm(value: DailyThresholds): Record<keyof DailyThresholds, string> {
  return { calls: String(value.calls), policyQuotes: String(value.policyQuotes), soldPolicies: String(value.soldPolicies), talkMinutes: String(value.talkMinutes) };
}
function goalForm(data: SetupPerformance, repId: string, month: string) {
  const saved = selectDated(data.repGoals[repId]?.history ?? [], month);
  const resolved = resolveRepGoals(month, data.positions, data.assignments[repId], data.repGoals[repId]);
  return { monthlyItems: saved?.monthlyItems == null ? "" : String(saved.monthlyItems), dailyEnabled: saved?.daily != null,
    daily: dailyForm(saved?.daily ?? resolved.daily ?? { calls: 100, policyQuotes: 5, soldPolicies: 2, talkMinutes: 180 }) };
}
function SavedGoalHistory({ data, repId }: { data: SetupPerformance; repId: string }) {
  const assignment = data.assignments[repId];
  const individual = data.repGoals[repId];
  return <details><summary>Saved history</summary><h4>Saved position history</h4>
    {assignment?.history.length ? <ul className={styles.list}>{assignment.history.map((entry) => <li key={entry.effectiveMonth}>
      {formatEffectiveMonth(entry.effectiveMonth)}: {data.positions.find((position) => position.id === entry.value)?.name ?? "No position"}.</li>)}</ul> : <p>No position assignment saved.</p>}
    <h4>Saved individual goal history</h4>
    {individual?.history.length ? <ul className={styles.list}>{individual.history.map((entry) => <li key={entry.effectiveMonth}>
      {formatEffectiveMonth(entry.effectiveMonth)}: monthly goal {entry.value.monthlyItems ?? "position fallback"};
      {entry.value.daily ? ` daily ${entry.value.daily.calls} calls, ${entry.value.daily.policyQuotes} policy quotes, ${entry.value.daily.soldPolicies} sold policies, ${entry.value.daily.talkMinutes} talk minutes` : " daily position fallback"}.</li>)}</ul> : <p>No individual overrides saved.</p>}
  </details>;
}
function ResolvedGoals({ data, repId }: { data: SetupPerformance; repId: string }) {
  return <div className={styles.metricRow}>{[data.actuals.month, nextMonth(data.actuals.month)].map((month) => {
    const goal = resolveRepGoals(month, data.positions, data.assignments[repId], data.repGoals[repId]);
    return <div className={styles.metric} key={month}><span>{formatAgencyMonth(month)}</span>
      <strong>{goal.monthlyItems == null ? "Not configured" : `${goal.monthlyItems} SAI`}</strong>
      <span>{goal.positionName ?? "No position"} · {goal.monthlySource.toLowerCase()}</span>
      {goal.daily ? <span>{goal.daily.calls} calls / {goal.daily.policyQuotes} policy quotes / {goal.daily.soldPolicies} sold policies / {goal.daily.talkMinutes} talk minutes</span> : <span>Daily goals not configured</span>}
    </div>;
  })}</div>;
}

function PersonEditors({ repId, data, month, stale, onBusy, refresh }: {
  repId: string; data: SetupPerformance; month: string; stale: boolean;
  onBusy: (busy: boolean) => void; refresh: () => Promise<void>;
}) {
  const assignment = data.assignments[repId];
  const individual = data.repGoals[repId];
  const positionsVersion = data.positions.map((position) => `${position.id}:${position.version}`).sort().join("|");
  const initialPosition = { positionId: selectDated(assignment?.history ?? [], month) ?? "" };
  const initialGoal = goalForm(data, repId, month);
  const positionDraft = usePerformanceDraft("person-goals", `position:${repId}:${month}`,
    `${assignment?.version ?? 0}:${positionsVersion}`, month, initialPosition);
  const goalDraft = usePerformanceDraft("person-goals", `goal:${repId}:${month}`,
    `${individual?.version ?? 0}:${assignment?.version ?? 0}:${positionsVersion}`, month, initialGoal);
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [needsRefresh, setNeedsRefresh] = useState(false);
  const positionDirty = JSON.stringify(positionDraft.value) !== JSON.stringify(initialPosition);
  const goalDirty = JSON.stringify(goalDraft.value) !== JSON.stringify(initialGoal);
  const expired = !editableMonth(month, data.actuals.month);
  const pending = positionDirty || goalDirty || Boolean(positionDraft.conflict || goalDraft.conflict);
  useEffect(() => {
    function beforeLeave(event: Event) {
      if (saving.current || (pending && !window.confirm("Leave this goal editor? Unsaved changes stay in this tab."))) event.preventDefault();
    }
    window.addEventListener("zpe:performance-before-leave", beforeLeave);
    return () => window.removeEventListener("zpe:performance-before-leave", beforeLeave);
  }, [pending]);
  async function save(command: Parameters<typeof savePerformance>[0], confirmed: () => void) {
    if (stale || expired || saving.current) return;
    saving.current = true; setBusy(true); onBusy(true); setNotice(""); setError("");
    try { await savePerformance(command); }
    catch (failure) {
      setError(failure instanceof Error ? `Save could not be confirmed: ${failure.message}. Your entries remain for review.` : "Save could not be confirmed. Your entries remain for review.");
      if (failure instanceof PerformanceApiError && failure.status === 409) {
        try { await refresh(); } catch { /* Keep the original draft and save error. */ }
      }
      saving.current = false; setBusy(false); onBusy(false); return;
    }
    confirmed(); setNotice("Saved with history.");
    try { await refresh(); }
    catch { setNeedsRefresh(true); setError("Saved, but the latest goals could not be loaded. Refresh goals before saving again."); }
    finally { saving.current = false; setBusy(false); onBusy(false); }
  }
  function submitPosition(event: FormEvent) {
    event.preventDefault();
    if (positionDraft.conflict) return;
    const revision = positionDraft.submittedRevision();
    void save({ action: "ASSIGN_POSITION", repId, positionId: positionDraft.value.positionId || null,
      effectiveMonth: month, expectedVersion: assignment?.version ?? 0 }, () => { positionDraft.clearSubmitted(revision); });
  }
  function submitGoal(event: FormEvent) {
    event.preventDefault();
    if (goalDraft.conflict) return;
    const revision = goalDraft.submittedRevision();
    const value = goalDraft.value;
    void save({ action: "REP_GOAL", repId, effectiveMonth: month, expectedVersion: individual?.version ?? 0,
      monthlyItems: value.monthlyItems.trim() === "" ? null : Number(value.monthlyItems),
      daily: value.dailyEnabled ? { calls: Number(value.daily.calls), policyQuotes: Number(value.daily.policyQuotes),
        soldPolicies: Number(value.daily.soldPolicies), talkMinutes: Number(value.daily.talkMinutes) } : null,
    }, () => { goalDraft.clearSubmitted(revision); });
  }
  const disabled = busy || stale || expired || needsRefresh;
  return <>
    {notice ? <p className={styles.notice} role="status">{notice}</p> : null}
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    {expired ? <p role="status">This draft is for an earlier month. It remains in this tab; select current or next month to edit that period.</p> : null}
    <div className={styles.grid}>
      <form data-performance-dirty={positionDirty || Boolean(positionDraft.conflict)} data-person-position="true" onSubmit={submitPosition}>
        {positionDraft.conflict ? <DraftConflictNotice disabled={busy} entry={positionDraft.conflict} saved={initialPosition} onDiscard={positionDraft.discard} onRestore={positionDraft.restore} /> : null}
        <fieldset disabled={disabled || Boolean(positionDraft.conflict)}>
          <div className={styles.fields}><label>Performance position<select onChange={(event) => positionDraft.setValue({ positionId: event.target.value })} value={positionDraft.value.positionId}>
            <option value="">No position</option>{data.positions.map((position) => <option key={position.id} value={position.id}>{position.name}</option>)}
          </select></label></div>
          <div className={styles.actions}><button className={styles.button} type="submit">Save position</button></div>
        </fieldset>
        {positionDirty && !positionDraft.conflict ? <button disabled={busy} onClick={positionDraft.discard} type="button">Discard position changes</button> : null}
      </form>
      <form data-performance-dirty={goalDirty || Boolean(goalDraft.conflict)} data-person-goal="true" onSubmit={submitGoal}>
        {goalDraft.conflict ? <DraftConflictNotice disabled={busy} entry={goalDraft.conflict} saved={initialGoal} onDiscard={goalDraft.discard} onRestore={goalDraft.restore} /> : null}
        <fieldset disabled={disabled || Boolean(goalDraft.conflict)}>
          <div className={styles.fields}><label>Individual monthly Sold Allstate Items<input min="0" max="1000000" onChange={(event) => goalDraft.setValue({ ...goalDraft.value, monthlyItems: event.target.value })}
            placeholder="Use position goal" step="1" type="number" value={goalDraft.value.monthlyItems} /></label></div>
          <label className={styles.checkField}><input checked={goalDraft.value.dailyEnabled} onChange={(event) => goalDraft.setValue({ ...goalDraft.value,
            dailyEnabled: event.target.checked, daily: event.target.checked ? goalDraft.value.daily : initialGoal.daily })}
            type="checkbox" /> Individual daily pyramid exception</label>
          {goalDraft.value.dailyEnabled ? <div className={styles.fields}>{dailyFields.map(([key, label]) => <label key={key}>{label}<input min="0" max="1000000"
            onChange={(event) => goalDraft.setValue({ ...goalDraft.value, daily: { ...goalDraft.value.daily, [key]: event.target.value } })}
            required step="1" type="number" value={goalDraft.value.daily[key]} /></label>)}</div> : null}
          <div className={styles.actions}><button className={styles.button} type="submit">Save individual goals</button></div>
          <p>Blank monthly goal and no daily exception use the position defaults. Individual values continue until changed or reset.</p>
        </fieldset>
        {goalDirty && !goalDraft.conflict ? <button disabled={busy} onClick={goalDraft.discard} type="button">Discard individual goal changes</button> : null}
      </form>
    </div>
  </>;
}

export function PersonGoalsPanel({ repId }: { repId: string }) {
  const agencyDay = getAgencyCalendarDate(useAgencyDateClock());
  const { state } = useAuthSession();
  const drafts = usePerformanceDraftStore();
  const isAdmin = state.kind === "authenticated" && state.context.role === "ADMIN";
  const canEdit = isAdmin && state.context.capabilities.includes("EDIT_OFFICIAL_REP_GOALS") && state.context.capabilities.includes("ASSIGN_PERFORMANCE_POSITION_TO_REP");
  const actorKey = isAdmin ? `${state.context.user.agencyId}:${state.context.user.id}` : "";
  const scopeKey = `${actorKey}:${repId}`;
  const currentScope = useRef(scopeKey);
  useLayoutEffect(() => {
    currentScope.current = scopeKey;
    return () => { currentScope.current = ""; };
  }, [scopeKey]);
  const requestGeneration = useRef(0);
  const [loaded, setLoaded] = useState<{ scope: string; data: SetupPerformance } | null>(null);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");
  const data = loaded?.scope === scopeKey ? loaded.data : null;
  const stale = data !== null && data.actuals.today !== agencyDay;
  const refresh = useCallback(async (signal?: AbortSignal) => {
    const generation = ++requestGeneration.current;
    if (!signal?.aborted && currentScope.current === scopeKey) setReading(true);
    try {
      const result = await loadPerformance("setup", signal);
      if (signal?.aborted || currentScope.current !== scopeKey || generation !== requestGeneration.current) return;
      setLoaded({ scope: scopeKey, data: result }); setError("");
    } catch (failure) {
      if (failure instanceof PerformanceApiError && failure.status === 403 && currentScope.current === scopeKey) { drafts.revoke("person-goals"); setLoaded(null); }
      if (!signal?.aborted && currentScope.current === scopeKey && generation === requestGeneration.current)
        setError(failure instanceof Error ? failure.message : "Goals unavailable.");
      throw failure;
    } finally {
      if (currentScope.current === scopeKey && generation === requestGeneration.current) setReading(false);
    }
  }, [scopeKey, drafts]);
  useEffect(() => {
    if (!isAdmin) return;
    const controller = new AbortController();
    void Promise.resolve().then(() => refresh(controller.signal)).catch((failure) => {
      if (!controller.signal.aborted) setError(failure instanceof Error ? failure.message : "Goals unavailable.");
    });
    return () => { controller.abort(); };
  }, [isAdmin, refresh, agencyDay]);
  if (!isAdmin) return <p role="status">Official goal management requires an Admin account.</p>;
  const retry = () => { void refresh().catch(() => setError("Goals unavailable. Try again.")); };
  if (error && !data) return <section className={styles.card}><p className={styles.error} role="alert">{error}</p><button className={styles.button} onClick={retry} type="button">Try again</button></section>;
  if (!data) return <p role="status">Loading position and goal settings.</p>;
  const month = selectedMonth || nextMonth(data.actuals.month);
  return <section className={styles.card} aria-label="Performance goals">
    <h3>Position &amp; individual goals</h3><ResolvedGoals data={data} repId={repId} />
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    <div className={styles.actions}><label className={styles.field}>Apply change<select disabled={busy || reading} onChange={(event) => { if (requestPerformanceDeparture()) setSelectedMonth(event.target.value); }} value={month}>
      {!editableMonth(month, data.actuals.month) ? <option disabled value={month}>Earlier draft ({formatAgencyMonth(month)})</option> : null}
      <option value={nextMonth(data.actuals.month)}>Next month ({formatAgencyMonth(nextMonth(data.actuals.month))})</option><option value={data.actuals.month}>Current month ({formatAgencyMonth(data.actuals.month)})</option>
    </select></label><button disabled={busy || reading} onClick={retry} type="button">Refresh goals</button></div>
    {stale ? <p className={styles.notice} role="status">The agency date changed. Your draft stays in this tab; refresh goals before saving.</p> : null}
    <p>Current-month changes apply to the whole month. No proration.</p>
    {canEdit ? <PersonEditors data={data} key={`${scopeKey}:${month}:${data.actuals.month}:${data.assignments[repId]?.version ?? 0}:${data.repGoals[repId]?.version ?? 0}:${data.positions.map((position) => position.version).join(",")}`}
      month={month} onBusy={setBusy} refresh={refresh} repId={repId} stale={stale || Boolean(error) || reading} /> : <p>This Admin account can view saved goals, but goal editing is unavailable.</p>}
    <SavedGoalHistory data={data} repId={repId} />
    <p><Link href="/agency-setup/positions" onClick={(event) => { if (!requestPerformanceDeparture()) event.preventDefault(); }}>Edit position defaults</Link>{" · "}
      <Link href="/agency-setup/settings" onClick={(event) => { if (!requestPerformanceDeparture()) event.preventDefault(); }}>Agency targets</Link></p>
  </section>;
}
