"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../../auth";
import { useActivityRepository } from "../activity";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "../activity/production-activity-truth-client";
import { OwnOfficialGoalReadNotice, useOwnOfficialGoalForMonth } from "../../official-goals";
import type { OwnOfficialGoalReadState } from "../../official-goals/own-goal-state";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import { useAgencyDateClock } from "./agency-date-clock";
import { getPersonalValueLabel } from "./activity-read-state";
import { formatStatsRangeLabel } from "./date-display";
import { combineRepCalendarMonths, projectionCalendarInputFromRead } from "./projection-calendar";
import { buildPersonalProgressModel } from "./personal-progress";
import { buildReportStats, buildReportComparison, reportMonthPeriod, priorReportPeriod } from "./report-stats";
import { defaultReportParameters, ReportStatsView, type ReportBenchmark, type ReportParameters } from "./report-stats-view";
import { computedRepStatsValue, protectedRepStatsValue } from "./metrics";
import type { RepGoal } from "../mvp-setup/types";
import type { ReportStats } from "./report-stats-types";
import type { OfficialProjectionComputed, PeriodMetricRollup, RepStatsMetricDefinition, RepStatsValue } from "./types";

const wholeFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const currencyFormatter = new Intl.NumberFormat("en-US", { currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2, style: "currency" });
const formatWhole = (value: number) => wholeFormatter.format(value);
function formatMetricValue(value: number, metric: RepStatsMetricDefinition): string {
  return metric.kind === "currency" ? currencyFormatter.format(value)
    : metric.kind === "minutes" ? formatWhole(value) + " min" : formatWhole(value);
}
export function PeriodSummaryCard({ rollup }: { rollup: PeriodMetricRollup }) {
  const totals = rollup.totals;

  return (
    <article className={`august-card stats-period-card ${rollup.rows.length === 0 ? "stats-period-card--empty" : ""} ${totals.kind === "computed" ? "august-card--safe" : "august-card--info"}`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">{rollup.period.label}</span>
          <h3>{formatStatsRangeLabel(rollup.period.rangeLabel)}</h3>
        </div>
        <strong>{totals.kind === "computed" ? `${rollup.rows.length} saved day${rollup.rows.length === 1 ? "" : "s"}` : getPersonalValueLabel(totals)}</strong>
      </div>
      {totals.kind === "computed" ? (
        <dl className="august-detail-list">
          <div>
            <dt>Calls</dt>
            <dd>{formatWhole(totals.value.calls)}</dd>
          </div>
          <div>
            <dt>Talk Time</dt>
            <dd>{formatWhole(totals.value.talkTimeMinutes)} min</dd>
          </div>
          <div>
            <dt>Policy Quotes</dt>
            <dd>{formatWhole(totals.value.policyQuotes)}</dd>
          </div>
          <div>
            <dt>SAI</dt>
            <dd>{formatWhole(totals.value.soldAllstateItems)}</dd>
          </div>
        </dl>
      ) : totals.detail !== getPersonalValueLabel(totals) ? <p>{totals.detail}</p> : null}
    </article>
  );
}

export function MetricCard({
  metric,
  totals,
}: {
  metric: RepStatsMetricDefinition;
  totals: PeriodMetricRollup["totals"];
}) {
  const computed = totals.kind === "computed";

  return (
    <article className="august-card stats-metric-card august-card--info">
      <span className="august-card__eyebrow">{metric.shortLabel}</span>
      <strong>
        {computed ? formatMetricValue(totals.value[metric.field], metric) : getPersonalValueLabel(totals)}
      </strong>
      {!computed && totals.detail !== getPersonalValueLabel(totals) ? <p>{totals.detail}</p> : null}
    </article>
  );
}



/** Presentation benchmark only: selected-month resolution stays with the scoped goal reader. */
export function buildReportBenchmark({ report, state, goal, projection, currentMonth }: {
  report: ReportStats; state: OwnOfficialGoalReadState; goal: RepGoal | undefined;
  projection?: RepStatsValue<OfficialProjectionComputed>; currentMonth: boolean;
}): ReportBenchmark {
  const actual = report.totals.kind === "computed"
    ? computedRepStatsValue(report.totals.value.soldAllstateItems, report.totals.detail, report.totals.productionActivityTruthSlice)
    : report.totals;
  const goalProtection = state.kind !== "available" ? protectedRepStatsValue<number>(state.kind === "loading" ? "NOT_YET_LOADED" : "PROTECTED_UNAVAILABLE",
    state.kind === "loading" ? "Loading" : "Unavailable", state.kind === "loading" ? "Loading official goals." : "Official goals unavailable.")
    : state.scope.month !== report.period.key || goal && goal.periodKey !== report.period.key
      ? protectedRepStatsValue<number>("PROTECTED_UNAVAILABLE", "Unavailable", "Official goal does not match the selected report month.")
    : !goal ? protectedRepStatsValue<number>("NO_GOAL_CONFIGURED", "Not configured", "No official SAI goal is configured for this month.") : undefined;
  const goalValue = goalProtection ?? computedRepStatsValue(goal!.targetValue, "Selected month's dated official SAI goal.");
  const result = (percent: boolean): RepStatsValue<number> => {
    if (goalProtection) return goalProtection;
    if (actual.kind === "protected") return actual;
    if (percent && goal!.targetValue <= 0) return protectedRepStatsValue("NOT_COMPUTABLE", "Unavailable", "A positive official goal is required for attainment.");
    return computedRepStatsValue(percent ? actual.value / goal!.targetValue * 100 : Math.max(goal!.targetValue - actual.value, 0),
      percent ? "100 × current SAI / positive official goal." : "max(official goal − current SAI, 0).", actual.productionActivityTruthSlice);
  };
  const projected = currentMonth ? goalProtection ?? (actual.kind === "protected" ? actual : projection?.kind === "computed" ? {
    ...projection, value: projection.value.projectedFinish,
  } : projection ?? protectedRepStatsValue<number>("PROTECTED_UNAVAILABLE", "Unavailable", "Current-month projection inputs are unavailable.")) : undefined;
  return { goal: goalValue, actual, attainment: result(true), remaining: result(false), ...(projected ? { projection: projected } : {}) };
}

export function RepStatsPanel() {
  const now = useAgencyDateClock();
  const today = getAgencyCalendarDate(now), currentMonth = today.slice(0, 7);
  const { state } = useAuthSession();
  const personal = resolveAuthenticatedPersonalRepContext(state);
  const currentRep = personal.kind === "resolved" ? personal.context.rep : undefined;
  const currentRepId = currentRep?.id;
  // An empty month follows the agency's current month; an explicit historical month keeps tab memory.
  const [selection, setSelection] = useState<{ month: string; parameters: { scope: string; value: ReportParameters } }>(() => ({
    month: "", parameters: { scope: "", value: { ...defaultReportParameters } },
  }));
  const selectedMonth = selection.month && selection.month <= currentMonth ? selection.month : currentMonth;
  const parameterScope = JSON.stringify([personal.kind === "resolved" ? personal.context.userId : null,
    personal.kind === "resolved" ? personal.context.agencyId : null, currentRepId, selectedMonth]);
  const period = reportMonthPeriod(selectedMonth, now);
  const previous = priorReportPeriod(period, now) ?? period;
  const official = useOwnOfficialGoalForMonth(selectedMonth);
  const { durableStorageStatus, listActivityRowsForRep, refreshActivityRows } = useActivityRepository();
  const calendar = useWorkingCalendar({ monthKey: selectedMonth, enabled: Boolean(currentRepId) });
  const priorCalendar = useWorkingCalendar({ monthKey: previous.key, enabled: Boolean(currentRepId) && previous.key !== selectedMonth });
  const projectionCalendar = projectionCalendarInputFromRead(calendar);
  const calendarInput = combineRepCalendarMonths([projectionCalendar]);
  const priorInput = combineRepCalendarMonths([previous.key === selectedMonth ? projectionCalendar : projectionCalendarInputFromRead(priorCalendar)]);
  const rows = useMemo(() => currentRepId ? listActivityRowsForRep(currentRepId).filter((row) => row.date <= today) : [],
    [currentRepId, listActivityRowsForRep, today]);
  const readState = { kind: durableStorageStatus.kind };
  const productionActivityTruthSlice = PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind === "available";
  // Never render a previous Rep's analysis controls while effects or reads catch up.
  const parameters = selection.parameters.scope === parameterScope ? selection.parameters.value : defaultReportParameters;
  const threshold = parameters.threshold.trim() === "" ? undefined : Number(parameters.threshold);
  const analysis = threshold !== undefined && Number.isFinite(threshold) && threshold >= 0 ? {
    field: parameters.field, threshold, outcome: parameters.outcome, nextWeekday: parameters.nextWeekday,
  } : undefined;
  const concentration = parameters.concentrationStart && parameters.concentrationEnd ? {
    field: parameters.concentrationField, start: parameters.concentrationStart, end: parameters.concentrationEnd,
  } : undefined;
  const report = buildReportStats({ rows, repId: currentRepId, readState, period, calendar: calendarInput, now,
    productionActivityTruthSlice, analysis, concentration });
  const priorReport = buildReportStats({ rows, repId: currentRepId, readState, period: previous, calendar: priorInput, now, productionActivityTruthSlice });
  const comparison = buildReportComparison(report, priorReport);
  const model = selectedMonth === currentMonth ? buildPersonalProgressModel({ activityReadState: readState,
    dailyGoals: official.dailyGoals, goal: official.goal, projectionCalendar, productionActivityTruthSlice, now, repId: currentRepId, rows }) : undefined;
  const benchmark = buildReportBenchmark({ report, state: official.state, goal: official.goal,
    projection: model?.goalProgress.officialProjection, currentMonth: selectedMonth === currentMonth });
  if (!currentRep) return <section className="august-section"><h2>Stats unavailable</h2><p role="status">Current Rep context is unavailable.</p></section>;
  return <div className="report-stats">
    <div className="stats-dashboard-header report-dashboard-header"><div><span>{currentRep.displayName}</span><p>{period.label} · {formatStatsRangeLabel(period.rangeLabel)}</p></div>
      <Link className="august-button august-button--primary" href="/activity?focus=today">Enter Activity</Link></div>
    <div className="report-toolbar"><label>Report month<input type="month" aria-label="Report month" max={currentMonth} value={selectedMonth}
      onChange={(event) => { const month = event.target.value; if (/^\d{4}-(0[1-9]|1[0-2])$/.test(month) && month <= currentMonth) {
        try { reportMonthPeriod(month, now); } catch { return; }
        setSelection({ month: month === currentMonth ? "" : month, parameters: { scope: "", value: { ...defaultReportParameters } } });
      } }} /></label>
      <span>{selectedMonth === currentMonth ? "Month to date" : "Complete month"}</span>
      {report.totals.kind === "protected" ? <button type="button" onClick={() => void refreshActivityRows()}>Retry Activity</button> : null}
    </div>
    <ReportStatsView key={parameterScope} report={report} comparison={comparison} benchmark={benchmark} monthKey={selectedMonth}
      parameters={parameters} onParametersChange={(next) => setSelection({ month: selection.month, parameters: { scope: parameterScope, value: next } })}
      onRetryCalendar={() => { void calendar.refresh(); void priorCalendar.refresh(); }} goalNotice={<OwnOfficialGoalReadNotice read={official} />} />
  </div>;
}
