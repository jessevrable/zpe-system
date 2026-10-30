"use client";
import Link from "next/link";
import { useState } from "react";
import { useAdminStatsContext, useAdminStatsRoster, useSelectedAdminStats } from "../../admin-stats/use-admin-stats";
import { readAdminStatsTabChoice, rememberAdminStatsTabChoice } from "../../admin-stats/tab-memory";
import type { AdminStatsScope } from "../../admin-stats/types";
import { adaptResolvedOfficialGoal } from "../../official-goals/own-goal-state";
import { activityContextHref } from "../activity/activity-context-navigation";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "../activity/production-activity-truth-client";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { useAgencyDateClock } from "./agency-date-clock";
import { buildReportBenchmark, type ReportGoalReadState } from "./goal-benchmark";
import { combineRepCalendarMonths, projectionCalendarInputFromRead } from "./projection-calendar";
import { buildPersonalProgressModel } from "./personal-progress";
import { buildReportStats, buildReportComparison, reportMonthPeriod, priorReportPeriod } from "./report-stats";
import { ReportStatsView } from "./report-stats-view";
import { formatStatsRangeLabel } from "./date-display";

export function AdminStatsPanel() {
  const now = useAgencyDateClock(), today = getAgencyCalendarDate(now), currentMonth = today.slice(0, 7);
  const context = useAdminStatsContext();
  const roster = useAdminStatsRoster(context.scope, context.identityKey);
  const [choice, setChoice] = useState(() => ({ identity: context.identityKey, ...readAdminStatsTabChoice(context.identityKey) }));
  const currentChoice = choice.identity === context.identityKey ? choice : { identity: context.identityKey, ...readAdminStatsTabChoice(context.identityKey) };
  const setReportChoice = (next: { repId?: string; monthSelection: string }) => {
    rememberAdminStatsTabChoice(context.identityKey, next); setChoice({ identity: context.identityKey, ...next });
  };
  // These independent Stats UI choices survive route unmount; Activity never retargets them.
  const monthSelection = currentChoice.monthSelection;
  const selectedMonth = monthSelection && monthSelection <= currentMonth ? monthSelection : currentMonth;
  const requestedRep = currentChoice.repId ?? context.ownRepId ?? "";
  const targets = roster.state.kind === "available" ? roster.state.value.targets : [];
  const target = targets.find((candidate) => candidate.id === requestedRep);
  const period = reportMonthPeriod(selectedMonth, now), previous = priorReportPeriod(period, now) ?? period;
  const scope: AdminStatsScope | undefined = context.scope && target ?
    { ...context.scope, repId: target.id, month: selectedMonth } : undefined;
  const selected = useSelectedAdminStats(scope, previous.key, context.identityKey);
  const snapshot = selected.state.kind === "available" ? selected.state.value : undefined;
  const activityAvailable = snapshot?.activity.kind === "available";
  const rows = snapshot?.activity.kind === "available" ? snapshot.activity.value.filter((row) => row.date <= today) : [];
  const readState = { kind: activityAvailable ? "available" as const : selected.state.kind === "loading" ? "checking" as const : "protected" as const };
  const calendarRead = { status: snapshot?.calendar.kind === "available" ? "ready" as const : selected.state.kind === "loading" ? "loading" as const : "failed" as const,
    snapshot: snapshot?.calendar.kind === "available" ? snapshot.calendar.value : undefined };
  const priorRead = { status: snapshot?.priorCalendar.kind === "available" ? "ready" as const : selected.state.kind === "loading" ? "loading" as const : "failed" as const,
    snapshot: snapshot?.priorCalendar.kind === "available" ? snapshot.priorCalendar.value : undefined };
  const projectionCalendar = projectionCalendarInputFromRead(calendarRead);
  const calendarInput = combineRepCalendarMonths([projectionCalendar]);
  const priorInput = combineRepCalendarMonths([previous.key === selectedMonth ? projectionCalendar : projectionCalendarInputFromRead(priorRead)]);
  const productionActivityTruthSlice = PRODUCTION_ACTIVITY_TRUTH_MODE && activityAvailable;
  const report = buildReportStats({ rows, repId: target?.id, readState, period, calendar: calendarInput, now, productionActivityTruthSlice });
  const priorReport = buildReportStats({ rows, repId: target?.id, readState, period: previous, calendar: priorInput, now, productionActivityTruthSlice });
  const goalRead: ReportGoalReadState = snapshot?.officialGoal.kind === "available" ? { kind: "available", scope: { month: selectedMonth } }
    : { kind: selected.state.kind === "loading" ? "loading" : "unavailable" };
  const official = snapshot?.officialGoal.kind === "available" && target ?
    adaptResolvedOfficialGoal({ repId: target.id, month: selectedMonth }, snapshot.officialGoal.value) : { goal: undefined, dailyGoals: [] };
  const model = selectedMonth === currentMonth ? buildPersonalProgressModel({ activityReadState: readState,
    dailyGoals: official.dailyGoals, goal: official.goal, projectionCalendar, productionActivityTruthSlice, now, repId: target?.id, rows }) : undefined;
  const benchmark = buildReportBenchmark({ report, state: goalRead, goal: official.goal, projection: model?.goalProgress.officialProjection,
    currentMonth: selectedMonth === currentMonth });
  const unavailable = selected.state.kind === "unavailable" || snapshot && [snapshot.activity, snapshot.officialGoal, snapshot.calendar, snapshot.priorCalendar].some((input) => input.kind === "unavailable");
  return <div className="report-stats">
    <div className="report-toolbar">
      <label>Rep<select aria-label="Stats Rep" value={target?.id ?? ""} disabled={roster.state.kind !== "available"}
        onChange={(event) => setReportChoice({ ...currentChoice, repId: event.target.value })}>
        <option value="">Choose a Rep</option>{targets.map((rep) => <option key={rep.id} value={rep.id}>{rep.displayName}</option>)}
      </select></label>
      <label>Report month<input type="month" aria-label="Report month" max={currentMonth} value={selectedMonth}
        onChange={(event) => { const month = event.target.value; if (/^\d{4}-(0[1-9]|1[0-2])$/.test(month) && month <= currentMonth) {
          try { reportMonthPeriod(month, now); } catch { return; }
          setReportChoice({ ...currentChoice, monthSelection: month === currentMonth ? "" : month });
        } }} /></label>
      <span>{selectedMonth === currentMonth ? "Month to date" : "Complete month"}</span>
      {roster.state.kind === "unavailable" ? <button type="button" onClick={() => void roster.refresh()}>Retry Rep list</button> :
        target && unavailable ? <button type="button" onClick={() => void selected.refresh()}>Retry Stats</button> : null}
    </div>
    {!target ? <p role="status">{!context.canRead ? "Stats access is unavailable." : roster.state.kind === "loading" ? "Loading Reps." :
      roster.state.kind === "unavailable" ? "Rep list unavailable." : targets.length ? "Choose a Rep to view Stats." : "No eligible Reps."}</p> : <>
      <div className="stats-dashboard-header report-dashboard-header"><div><span>{snapshot?.target.displayName ?? target.displayName}</span>
        <p>{period.label} · {formatStatsRangeLabel(period.rangeLabel)}</p></div>
        <Link className="august-button august-button--primary" href={activityContextHref({ repId: target.id, month: selectedMonth }) ?? "/activity"}>View Activity</Link>
      </div>
      <ReportStatsView key={JSON.stringify([context.identityKey, target.id, selectedMonth])} report={report}
        comparison={buildReportComparison(report, priorReport)} benchmark={benchmark} monthKey={selectedMonth}
        onRetryCalendar={() => void selected.refresh()} goalNotice={goalRead.kind === "available" ? null :
          <p role="status">{goalRead.kind === "loading" ? "Loading official goals." : "Official goals unavailable."}</p>} />
    </>}
  </div>;
}
