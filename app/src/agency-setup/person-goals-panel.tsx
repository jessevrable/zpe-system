"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAuthSession } from "../auth";
import { getAgencyCalendarDate } from "../august-mvp-shell/activity/agency-calendar";
import { useAgencyDateClock } from "../august-mvp-shell/stats/agency-date-clock";
import { nextMonth, resolveRepGoals, selectDated, type DailyThresholds } from "../server/agency-setup/performance-domain";
import { loadPerformance, savePerformance, type SetupPerformance } from "./performance-api";
import { formatAgencyMonth, formatEffectiveMonth } from "./month-label";
import styles from "./performance.module.css";

function PersonEditors({ repId, data, refresh, stale }: {
  repId: string; data: SetupPerformance; refresh: () => Promise<void>; stale: boolean;
}) {
  const current = data.actuals.month;
  const initialMonth = nextMonth(current);
  const assignment = data.assignments[repId];
  const individual = data.repGoals[repId];
  const initialPosition = selectDated(assignment?.history ?? [], initialMonth) ?? "";
  const initialGoal = selectDated(individual?.history ?? [], initialMonth);
  const [month, setMonth] = useState(initialMonth);
  const [positionId, setPositionId] = useState(initialPosition);
  const [monthlyItems, setMonthlyItems] = useState(initialGoal?.monthlyItems == null ? "" : String(initialGoal.monthlyItems));
  const [dailyEnabled, setDailyEnabled] = useState(initialGoal?.daily != null);
  const [daily, setDaily] = useState<Record<keyof DailyThresholds, string>>({
    calls: String(initialGoal?.daily?.calls ?? 100),
    policyQuotes: String(initialGoal?.daily?.policyQuotes ?? 5),
    soldPolicies: String(initialGoal?.daily?.soldPolicies ?? 2),
    talkMinutes: String(initialGoal?.daily?.talkMinutes ?? 180),
  });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const resolvedCurrent = resolveRepGoals(current, data.positions, assignment, individual);
  const resolvedNext = resolveRepGoals(initialMonth, data.positions, assignment, individual);
  function changeMonth(value: string) {
    setMonth(value);
    setPositionId(selectDated(assignment?.history ?? [], value) ?? "");
    const goal = selectDated(individual?.history ?? [], value);
    setMonthlyItems(goal?.monthlyItems == null ? "" : String(goal.monthlyItems));
    setDailyEnabled(goal?.daily != null);
    if (goal?.daily) setDaily({
      calls: String(goal.daily.calls), policyQuotes: String(goal.daily.policyQuotes),
      soldPolicies: String(goal.daily.soldPolicies), talkMinutes: String(goal.daily.talkMinutes),
    });
  }
  const positionDirty = positionId !== initialPosition || month !== initialMonth;
  const goalDirty = monthlyItems !== (initialGoal?.monthlyItems == null ? "" : String(initialGoal.monthlyItems)) ||
    dailyEnabled !== (initialGoal?.daily != null) || month !== initialMonth ||
    (dailyEnabled && JSON.stringify(daily) !== JSON.stringify({
      calls: String(initialGoal?.daily?.calls ?? 100),
      policyQuotes: String(initialGoal?.daily?.policyQuotes ?? 5),
      soldPolicies: String(initialGoal?.daily?.soldPolicies ?? 2),
      talkMinutes: String(initialGoal?.daily?.talkMinutes ?? 180),
    }));
  async function save(command: Parameters<typeof savePerformance>[0]) {
    if (stale || busy) return;
    setBusy(true); setNotice(""); setError("");
    try {
      await savePerformance(command);
      setNotice("Saved with history.");
      await refresh();
    } catch (failure) {
      setError(failure instanceof Error ? `Save could not be confirmed: ${failure.message}. Your entries remain for review.` : "Save failed.");
    } finally { setBusy(false); }
  }
  function submitPosition(event: FormEvent) {
    event.preventDefault();
    void save({ action: "ASSIGN_POSITION", repId, positionId: positionId || null,
      effectiveMonth: month, expectedVersion: assignment?.version ?? 0 });
  }
  function submitGoal(event: FormEvent) {
    event.preventDefault();
    const values = { calls: Number(daily.calls), policyQuotes: Number(daily.policyQuotes),
      soldPolicies: Number(daily.soldPolicies), talkMinutes: Number(daily.talkMinutes) };
    void save({ action: "REP_GOAL", repId, effectiveMonth: month,
      expectedVersion: individual?.version ?? 0,
      monthlyItems: monthlyItems.trim() === "" ? null : Number(monthlyItems),
      daily: dailyEnabled ? values : null });
  }
  return <section className={styles.card} aria-label="Performance goals">
    <h3>Position &amp; individual goals</h3>
    <p>Performance settings are independent of this person&apos;s access and Rep participation.</p>
    <div className={styles.metricRow}>
      <div className={styles.metric}><span>This month</span><strong>{resolvedCurrent.monthlyItems ?? "—"}</strong>
        <span>{resolvedCurrent.positionName ?? "No position"} · {resolvedCurrent.monthlySource.toLowerCase()}</span></div>
      <div className={styles.metric}><span>Next month</span><strong>{resolvedNext.monthlyItems ?? "—"}</strong>
        <span>{resolvedNext.positionName ?? "No position"} · {resolvedNext.monthlySource.toLowerCase()}</span></div>
    </div>
    <div className={styles.actions}><label className={styles.field}>Apply change
      <select onChange={(event) => changeMonth(event.target.value)} value={month}>
        <option value={initialMonth}>Next month ({formatAgencyMonth(initialMonth)})</option>
        <option value={current}>Current month ({formatAgencyMonth(current)})</option>
      </select></label></div>
    {notice ? <p className={styles.notice} role="status">{notice}</p> : null}
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    <div className={styles.grid}>
      <form data-performance-dirty={positionDirty} data-person-position="true" onSubmit={submitPosition}>
        <div className={styles.fields}><label>Performance position
          <select onChange={(event) => setPositionId(event.target.value)} value={positionId}>
            <option value="">No position</option>
            {data.positions.map((position) => <option key={position.id} value={position.id}>{position.name}</option>)}
          </select></label></div>
        <div className={styles.actions}><button className={styles.button} disabled={busy || stale} type="submit">Save position</button></div>
      </form>
      <form data-performance-dirty={goalDirty} data-person-goal="true" onSubmit={submitGoal}>
        <div className={styles.fields}><label>Individual monthly Sold Allstate Items
          <input min="0" onChange={(event) => setMonthlyItems(event.target.value)} placeholder="Use position goal"
            step="1" type="number" value={monthlyItems} /></label></div>
        <label className={styles.field}><span><input checked={dailyEnabled}
          onChange={(event) => setDailyEnabled(event.target.checked)} type="checkbox" /> Individual daily pyramid exception</span></label>
        {dailyEnabled ? <div className={styles.fields}>{([
          ["calls", "Calls"], ["policyQuotes", "Policy quotes"], ["soldPolicies", "Sold policies"], ["talkMinutes", "Talk minutes"],
        ] as const).map(([key, label]) => <label key={key}>{label}
          <input min="0" onChange={(event) => setDaily({ ...daily, [key]: event.target.value })}
            required step="1" type="number" value={daily[key]} /></label>)}</div> : null}
        <div className={styles.actions}><button className={styles.button} disabled={busy || stale} type="submit">Save individual goals</button></div>
        <p>Clear the monthly value and daily exception to reset to the position defaults. An individual value lasts until changed or reset.</p>
      </form>
    </div>
    <p><a href="/agency-setup/positions">Edit position defaults</a> · <a href="/agency-setup/settings">Agency targets</a></p>
  </section>;
}

function PersonReadOnly({ data, repId }: { data: SetupPerformance; repId: string }) {
  const current = data.actuals.month;
  const following = nextMonth(current);
  const assignment = data.assignments[repId];
  const individual = data.repGoals[repId];
  const goals = [current, following].map((month) => ({
    month, resolved: resolveRepGoals(month, data.positions, assignment, individual),
  }));
  return <section className={styles.card} aria-label="Performance goals">
    <h3>Position &amp; individual goals</h3>
    {goals.map(({ month, resolved }) => <p key={month}>{formatAgencyMonth(month)}: {resolved.positionName ?? "No position"};
      monthly Sold Allstate Items <strong>{resolved.monthlyItems ?? "Not configured"}</strong> ({resolved.monthlySource.toLowerCase()}).
      {resolved.daily ? ` Daily pyramid: ${resolved.daily.calls} calls, or ${resolved.daily.policyQuotes} quotes, or ${resolved.daily.soldPolicies} sold policies, or ${resolved.daily.talkMinutes} talk minutes.` : ""}</p>)}
    <h4>Saved position history</h4>
    {assignment?.history.length ? <ul className={styles.list}>{assignment.history.map((entry) =>
      <li key={entry.effectiveMonth}>{formatEffectiveMonth(entry.effectiveMonth)}: {data.positions.find((position) => position.id === entry.value)?.name ?? "No position"}.</li>)}</ul> :
      <p>No position assignment saved.</p>}
    <h4>Saved individual goal history</h4>
    {individual?.history.length ? <ul className={styles.list}>{individual.history.map((entry) =>
      <li key={entry.effectiveMonth}>{formatEffectiveMonth(entry.effectiveMonth)}: monthly goal {entry.value.monthlyItems ?? "position fallback"};
        {entry.value.daily ? `; daily ${entry.value.daily.calls} calls, ${entry.value.daily.policyQuotes} quotes, ${entry.value.daily.soldPolicies} sold policies, ${entry.value.daily.talkMinutes} talk minutes` : "; daily position fallback"}.</li>)}</ul> :
      <p>No individual overrides saved.</p>}
    <p>This Admin account can view Setup, but its current role assignment does not authorize goal or position changes.</p>
  </section>;
}

export function PersonGoalsPanel({ repId }: { repId: string }) {
  const agencyDay = getAgencyCalendarDate(useAgencyDateClock());
  const { state } = useAuthSession();
  const canEdit = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("EDIT_OFFICIAL_REP_GOALS") &&
    state.context.capabilities.includes("ASSIGN_PERFORMANCE_POSITION_TO_REP");
  const [data, setData] = useState<SetupPerformance | null>(null);
  const [loadedRepId, setLoadedRepId] = useState<string | null>(null);
  const lastAutomaticKeyRef = useRef<string | null>(null);
  const [error, setError] = useState("");
  const stale = data !== null && data.actuals.today !== agencyDay;
  async function refresh(signal?: AbortSignal) {
    const result = await loadPerformance("setup", signal);
    setData(result); setLoadedRepId(repId);
  }
  useEffect(() => {
    if (loadedRepId === repId && data?.actuals.today === agencyDay) return;
    if (loadedRepId === repId && data && document.querySelector('[data-performance-dirty="true"]')) return;
    const key = `${repId}:${agencyDay}`;
    if (lastAutomaticKeyRef.current === key) return;
    lastAutomaticKeyRef.current = key;
    const controller = new AbortController();
    loadPerformance("setup", controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setData(result); setLoadedRepId(repId);
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(failure instanceof Error ? failure.message : "Goals unavailable.");
    });
    return () => {
      controller.abort();
      if (lastAutomaticKeyRef.current === key) lastAutomaticKeyRef.current = null;
    };
  }, [repId, agencyDay, data, loadedRepId]);
  useEffect(() => {
    function beforeUnload(event: BeforeUnloadEvent) {
      if (document.querySelector('[data-performance-dirty="true"]')) { event.preventDefault(); event.returnValue = ""; }
    }
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, []);
  if (error) return <section className={styles.card}><p className={styles.error} role="alert">{error}</p>
    <button className={styles.button} onClick={() => { setError(""); void refresh().catch(() => setError("Goals unavailable.")); }} type="button">Try again</button></section>;
  if (!data) return <p role="status">Loading position and goal settings…</p>;
  if (loadedRepId !== repId) return <p role="status">Loading position and goal settings.</p>;
  if (!canEdit) return <PersonReadOnly data={data} repId={repId} />;
  const editor = <PersonEditors data={data} key={repId + ":" + data.actuals.today + ":" +
    (data.assignments[repId]?.version ?? 0) + ":" + (data.repGoals[repId]?.version ?? 0)}
    refresh={() => refresh()} repId={repId} stale={stale} />;
  if (!stale) return editor;
  return <><p className={styles.notice} role="status">The agency date changed. Your entries remain visible, but refresh before saving for the new period.
    <button onClick={() => {
      if (document.querySelector('[data-performance-dirty="true"]') && !window.confirm("Discard these unsaved goal entries and refresh?")) return;
      lastAutomaticKeyRef.current = null; setData(null); setError("");
    }} type="button">Refresh goals</button></p>{editor}</>;
}
