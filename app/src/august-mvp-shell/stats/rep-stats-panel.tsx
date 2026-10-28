"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../../auth";
import { useActivityRepository } from "../activity";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { guardOwnOfficialGoalResult, OwnOfficialGoalReadNotice, useOwnOfficialGoal } from "../../official-goals";
import { repStatsMetricCatalog } from "./metrics";
import { useAgencyDateClock } from "./agency-date-clock";
import { getPersonalValueLabel } from "./activity-read-state";
import { combineRepCalendarMonths, projectionCalendarInputFromRead } from "./projection-calendar";
import { buildPersonalActivityPeriodRollup, buildPersonalProgressModel } from "./personal-progress";
import { getCurrentRepStatsPeriods, getDateKey } from "./periods";
import { buildCalculatedStats, elapsedStatsPeriod, type CalculatedStat } from "./calculated-stats";
import { calculateSaiBenchmark } from "./goal-progress";
import type { PeriodMetricRollup, RepStatsMetricDefinition, RepStatsValue } from "./types";

const wholeFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const oneDecimalFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const rateFormatter = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const currencyFormatter = new Intl.NumberFormat("en-US", { currency: "USD", maximumFractionDigits: 0, style: "currency" });
const premiumFormatter = new Intl.NumberFormat("en-US", { currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2, style: "currency" });
const capacityFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 5 });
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
          <h3>{rollup.period.rangeLabel}</h3>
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


function StatTooltip({ label, children }: { label: string; children: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return <span className="calculated-stats-tip" onMouseEnter={() => setOpen(true)}
    onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setOpen(false); }}>
    <button type="button" aria-label={label + " calculation"} aria-describedby={open ? id : undefined}
      onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
      onClick={() => setOpen(true)} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>i</button>
    {open ? <span id={id} role="tooltip">{children}</span> : null}
  </span>;
}
function statValue(value: RepStatsValue<number>, format: CalculatedStat["format"]) {
  if (value.kind === "protected") return getPersonalValueLabel(value);
  return format === "currency" ? premiumFormatter.format(value.value)
    : rateFormatter.format(value.value) + (format === "percent" ? "%" : "");
}
function CalculatedCard({ stat, window }: { stat: CalculatedStat; window: string }) {
  return <article className="calculated-stats-card" data-stat={stat.id}>
    <div className="calculated-stats-label"><h3>{stat.label}</h3>
      <StatTooltip label={stat.label}>{stat.formula + " " + window + ". " + stat.value.detail}</StatTooltip></div>
    <strong>{statValue(stat.value, stat.format)}</strong>
  </article>;
}

export function RepStatsPanel() {
  const now = useAgencyDateClock();
  const { state } = useAuthSession();
  const personalRep = resolveAuthenticatedPersonalRepContext(state);
  const official = useOwnOfficialGoal();
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const currentRep = personalRep.kind === "resolved" ? personalRep.context.rep : undefined;
  const currentRepId = currentRep?.id;
  const [selectedPeriod, setSelectedPeriod] = useState<"day" | "week" | "month">("month");
  const [segment, setSegment] = useState<"activity" | "production">("activity");
  const today = getAgencyCalendarDate(now), monthKey = today.slice(0, 7);
  const periods = getCurrentRepStatsPeriods(now);
  const weekMonth = getDateKey(periods.find((period) => period.kind === "week")!.startsAt).slice(0, 7);
  const calendar = useWorkingCalendar({ monthKey, enabled: Boolean(currentRepId) });
  const priorCalendar = useWorkingCalendar({ monthKey: weekMonth, enabled: Boolean(currentRepId) && weekMonth !== monthKey });
  const projectionCalendar = projectionCalendarInputFromRead(calendar);
  const priorInput = projectionCalendarInputFromRead(priorCalendar);
  const capacityCalendar = combineRepCalendarMonths(selectedPeriod === "week" && weekMonth !== monthKey
    ? [projectionCalendar, priorInput] : [projectionCalendar]);
  const rows = useMemo(() => currentRepId ? listActivityRowsForRep(currentRepId).filter((row) => row.date <= today) : [],
    [currentRepId, listActivityRowsForRep, today]);
  const period = elapsedStatsPeriod(periods.find((item) => item.kind === selectedPeriod)!, now);
  const rollup = buildPersonalActivityPeriodRollup({ activityReadState: { kind: durableStorageStatus.kind },
    period, repId: currentRepId, rows });
  const calculated = buildCalculatedStats({ rollup, calendar: capacityCalendar, now });
  const model = buildPersonalProgressModel({ activityReadState: { kind: durableStorageStatus.kind },
    dailyGoals: official.dailyGoals, goal: official.goal, projectionCalendar, now, repId: currentRepId, rows });
  const goalProgress = guardOwnOfficialGoalResult(official.state, model.goalProgress);
  const monthTotals = model.monthRollup?.totals;
  const benchmark = official.goal && monthTotals?.kind === "computed"
    ? calculateSaiBenchmark(monthTotals.value.soldAllstateItems, official.goal.targetValue) : undefined;
  const goalState = getPersonalValueLabel(goalProgress);
  const projection = official.state.kind === "available" ? model.goalProgress.officialProjection : undefined;
  const metricFields = segment === "activity"
    ? ["calls", "policyQuotes", "talkTimeMinutes", "financialServicesReferrals"]
    : ["soldPolicies", "soldAllstateItems", "soldNonAllstateItems", "soldAllstatePremium", "soldNonAllstatePremium", "totalHouseholdsSold", "bundledHouseholds"];
  const ratios = calculated.ratios.filter((stat) => segment === "activity"
    ? ["talkPerCall", "callsPerPolicy"].includes(stat.id) : !["talkPerCall", "callsPerPolicy"].includes(stat.id));
  const window = period.rangeLabel + ", through " + today + " (agency calendar)";
  const capacityContext = calculated.capacity.kind === "computed"
    ? " Elapsed capacity: " + capacityFormatter.format(calculated.capacity.value.elapsedWorkdays) + " scheduled days (8-hour equivalents)."
    : " " + calculated.capacity.detail;
  const projectionContext = projection?.kind === "computed"
    ? " Elapsed capacity: " + capacityFormatter.format(projection.value.workdays.elapsedWorkdays)
      + "; planned monthly capacity: " + capacityFormatter.format(projection.value.workdays.totalWorkdays) + " (8-hour days)."
    : projection ? " " + projection.detail : "";
  if (!currentRep) return <section className="august-section"><h2>Stats unavailable</h2><p role="status">Current Rep context is unavailable.</p></section>;

  return <div className="calculated-stats">
    <div className="stats-dashboard-header"><span>{currentRep.displayName}</span>
      <Link className="august-button august-button--primary" href="/activity?focus=today">Enter Activity</Link></div>
    <div className="calculated-stats-toolbar">
      <div className="calculated-stats-segments" role="group" aria-label="Stats period">
        {(["day", "week", "month"] as const).map((kind, index) => <button key={kind} type="button"
          aria-pressed={selectedPeriod === kind} onClick={() => setSelectedPeriod(kind)}>{["Today", "WTD", "MTD"][index]}</button>)}
      </div>
      <span className="calculated-stats-window">{period.rangeLabel}</span>
      <span className="calculated-stats-coverage">{calculated.coverage.label}
        <StatTooltip label="Reporting coverage">{calculated.coverage.detail + capacityContext}</StatTooltip></span>
    </div>
    <div className="calculated-stats-segments calculated-stats-views" role="group" aria-label="Stats view">
      <button type="button" aria-pressed={segment === "activity"} onClick={() => setSegment("activity")}>Activity</button>
      <button type="button" aria-pressed={segment === "production"} onClick={() => setSegment("production")}>Production</button>
    </div>
    <section aria-label={segment === "activity" ? "Activity stats" : "Production stats"} className="calculated-stats-grid">
      {repStatsMetricCatalog.filter((metric) => metricFields.includes(metric.field)).map((metric) => {
        const daily = calculated.dailyRates.find((stat) => stat.id === metric.field);
        return <article className="calculated-stats-card" key={metric.field} data-total={metric.field}>
          <div className="calculated-stats-label"><h3>{metric.shortLabel}</h3>
            <StatTooltip label={metric.shortLabel}>{window + ". Recorded accepted Activity only. " + (daily ? daily.formula + capacityContext : "Recorded period total.")}</StatTooltip></div>
          <strong>{rollup.totals.kind === "computed" ? formatMetricValue(rollup.totals.value[metric.field], metric) : getPersonalValueLabel(rollup.totals)}</strong>
          {daily ? <div className="calculated-stats-rate" data-rate={metric.field}>
            <b>{statValue(daily.value, daily.format)}</b><span>/ scheduled day</span></div> : null}
        </article>;
      })}
    </section>
    <section aria-label="Calculated relationships" className="calculated-stats-grid calculated-stats-ratios">
      {ratios.map((stat) => <CalculatedCard key={stat.id} stat={stat} window={window} />)}
    </section>
    {calculated.capacity.kind === "protected" ? <p className="calculated-stats-status" role="status">
      Calendar capacity {calculated.capacity.label.toLowerCase()}.
      <button type="button" className="calculated-stats-retry" onClick={() => { void calendar.refresh(); if (weekMonth !== monthKey) void priorCalendar.refresh(); }}>Retry</button>
    </p> : null}
    <section aria-labelledby="rep-stats-goal-title" className="calculated-stats-monthly">
      <div className="calculated-stats-section-title"><h2 id="rep-stats-goal-title">Monthly SAI</h2><span>{monthKey}</span>
        <StatTooltip label="Monthly SAI benchmark">{"Monthly official goal and month-to-date saved SAI, regardless of the period selected above. Attainment = SAI / positive goal; remaining = max(goal - SAI, 0). Projected finish = SAI / elapsed working-hour capacity × planned monthly capacity. Future plans affect planned capacity only." + projectionContext}</StatTooltip></div>
      <OwnOfficialGoalReadNotice />
      <dl className="calculated-stats-benchmark" data-monthly-benchmark>
        <div><dt>Official goal</dt><dd>{official.goal ? formatWhole(official.goal.targetValue) : goalState}</dd></div>
        <div><dt>Current SAI</dt><dd>{monthTotals?.kind === "computed" ? formatWhole(monthTotals.value.soldAllstateItems) : monthTotals ? getPersonalValueLabel(monthTotals) : "Unavailable"}</dd></div>
        <div><dt>Attainment</dt><dd>{benchmark ? benchmark.percentToGoal === undefined ? "Unavailable" : oneDecimalFormatter.format(benchmark.percentToGoal * 100) + "%" : goalState}</dd></div>
        <div><dt>Remaining</dt><dd>{benchmark ? formatWhole(benchmark.remaining) : goalState}</dd></div>
        <div><dt>Projected finish</dt><dd>{projection ? projection.kind === "computed" ? oneDecimalFormatter.format(projection.value.projectedFinish) : getPersonalValueLabel(projection) : goalState}</dd></div>
      </dl>
    </section>
  </div>;
}
