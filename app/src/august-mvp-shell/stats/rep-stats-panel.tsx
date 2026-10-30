"use client";

import Link from "next/link";
import { AdminStatsPanel } from "./admin-stats-panel";
import { buildReportBenchmark } from "./goal-benchmark";
export { buildReportBenchmark } from "./goal-benchmark";
import { activityContextHref } from "../activity/activity-context-navigation";
import { useState } from "react";
import { ProtectedPersonalAccess, resolveAuthenticatedPersonalRepContext, useAuthSession } from "../../auth";
import { useActivityRepository } from "../activity";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "../activity/production-activity-truth-client";
import { OwnOfficialGoalReadNotice, useOwnOfficialGoalForMonth } from "../../official-goals";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import { useAgencyDateClock } from "./agency-date-clock";
import { getPersonalValueLabel } from "./activity-read-state";
import { formatStatsRangeLabel } from "./date-display";
import { combineRepCalendarMonths, projectionCalendarInputFromRead } from "./projection-calendar";
import { buildPersonalProgressModel } from "./personal-progress";
import { buildReportStats, buildReportComparison, reportMonthPeriod, priorReportPeriod } from "./report-stats";
import { ReportStatsView } from "./report-stats-view";
import type { PeriodMetricRollup, RepStatsMetricDefinition } from "./types";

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



function OwnRepStatsPanel() {
  const now = useAgencyDateClock();
  const today = getAgencyCalendarDate(now), currentMonth = today.slice(0, 7);
  const { state } = useAuthSession();
  const personal = resolveAuthenticatedPersonalRepContext(state);
  const currentRep = personal.kind === "resolved" ? personal.context.rep : undefined;
  const currentRepId = currentRep?.id;
  // An empty month follows the agency's current month; an explicit historical month keeps tab memory.
  const [monthSelection, setMonthSelection] = useState("");
  const selectedMonth = monthSelection && monthSelection <= currentMonth ? monthSelection : currentMonth;
  const reportScope = JSON.stringify([personal.kind === "resolved" ? personal.context.userId : null,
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
  const rows = currentRepId ? listActivityRowsForRep(currentRepId).filter((row) => row.date <= today) : [];
  const readState = { kind: durableStorageStatus.kind };
  const productionActivityTruthSlice = PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind === "available";
  const report = buildReportStats({ rows, repId: currentRepId, readState, period, calendar: calendarInput, now,
    productionActivityTruthSlice });
  const priorReport = buildReportStats({ rows, repId: currentRepId, readState, period: previous, calendar: priorInput, now, productionActivityTruthSlice });
  const comparison = buildReportComparison(report, priorReport);
  const model = selectedMonth === currentMonth ? buildPersonalProgressModel({ activityReadState: readState,
    dailyGoals: official.dailyGoals, goal: official.goal, projectionCalendar, productionActivityTruthSlice, now, repId: currentRepId, rows }) : undefined;
  const benchmark = buildReportBenchmark({ report, state: official.state, goal: official.goal,
    projection: model?.goalProgress.officialProjection, currentMonth: selectedMonth === currentMonth });
  if (!currentRep) return <section className="august-section"><h2>Stats unavailable</h2><p role="status">Current Rep context is unavailable.</p></section>;
  return <div className="report-stats">
    <div className="stats-dashboard-header report-dashboard-header"><div><span>{currentRep.displayName}</span><p>{period.label} · {formatStatsRangeLabel(period.rangeLabel)}</p></div>
      <Link className="august-button august-button--primary" href={activityContextHref({ repId: currentRepId!, month: selectedMonth }) ?? "/activity"}>Enter Activity</Link></div>
    <div className="report-toolbar"><label>Report month<input type="month" aria-label="Report month" max={currentMonth} value={selectedMonth}
      onChange={(event) => { const month = event.target.value; if (/^\d{4}-(0[1-9]|1[0-2])$/.test(month) && month <= currentMonth) {
        try { reportMonthPeriod(month, now); } catch { return; }
        setMonthSelection(month === currentMonth ? "" : month);
      } }} /></label>
      <span>{selectedMonth === currentMonth ? "Month to date" : "Complete month"}</span>
      {report.totals.kind === "protected" ? <button type="button" onClick={() => void refreshActivityRows()}>Retry Activity</button> : null}
    </div>
    <ReportStatsView key={reportScope} report={report} comparison={comparison} benchmark={benchmark} monthKey={selectedMonth}
      onRetryCalendar={() => { void calendar.refresh(); void priorCalendar.refresh(); }} goalNotice={<OwnOfficialGoalReadNotice read={official} />} />
  </div>;
}

/** One standard Stats page; an Admin target never mutates personal provider identity. */
export function RepStatsPanel() {
  const { state } = useAuthSession();
  return state.kind === "authenticated" && state.context.role === "ADMIN" ? <AdminStatsPanel /> : <ProtectedPersonalAccess surfaceName="Rep Stats"><OwnRepStatsPanel /></ProtectedPersonalAccess>;
}
