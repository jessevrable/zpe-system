"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import {
  resolveAuthenticatedPersonalRepContext,
  useAuthSession,
} from "../../auth";
import { usePrivatePlanningSession } from "../goals/private-planning-session-state";
import { guardOwnOfficialGoalResult, OwnOfficialGoalReadNotice, useOwnOfficialGoal } from "../../official-goals";
import type { DailyActivityGoal } from "../mvp-setup/types";
import { buildHomeProgressModel, HOME_PROJECTION_CUTOFF_LABEL, type HomeProgressModel } from "./home-projection";
import { useHomeProjectionClock } from "./use-home-projection-clock";
import { getPersonalValueLabel } from "../stats/activity-read-state";
import { projectionCalendarInputFromRead } from "../stats/projection-calendar";
import { getAgencyCalendarDate } from "./agency-calendar";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "./production-activity-truth-client";
import { getDailyExecutionMetricPresentation } from "./daily-execution";
import type {
  GoalProgressResult,
  PeriodMetricRollup,
  PyramidProgressResult,
} from "../stats/types";
import type { ActivityOfficialRow, ActivityRowValues } from "./types";
import {
  type ActivityRepositoryDurableStorageStatus,
  useActivityRepository,
} from "./activity-repository";

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

type Tone = "healthy" | "caution" | "action" | "neutral" | "secondary";

type DailyTargetMetric = Extract<
  DailyActivityGoal["metric"],
  "CALLS" | "TALK_TIME_MINUTES" | "POLICY_QUOTES" | "SOLD_POLICIES"
>;
type SnapshotMetricIconKind = "calendar" | "flag" | "shield" | "target";

type DailyTargetPlan = {
  currentValue: number | undefined;
  field: keyof ActivityRowValues;
  icon: ExecutionMetricIconKind;
  label: string;
  metric: DailyTargetMetric;
  targetValue: number | undefined;
  targetStatus?: string;
  unitLabel?: string;
};

type StorageKind = ActivityRepositoryDurableStorageStatus["kind"];
type ExecutionMetricIconKind = "phone" | "chat" | "clock" | "shield";

const noConfiguredDailyGoals: readonly DailyActivityGoal[] = [];

const dailyTargetConfig: readonly {
  field: keyof ActivityRowValues;
  icon: ExecutionMetricIconKind;
  label: string;
  metric: DailyTargetMetric;
  unitLabel?: string;
}[] = [
  { field: "calls", icon: "phone", label: "Calls", metric: "CALLS" },
  { field: "policyQuotes", icon: "chat", label: "Quotes", metric: "POLICY_QUOTES" },
  { field: "talkTimeMinutes", icon: "clock", label: "Talk Time", metric: "TALK_TIME_MINUTES", unitLabel: "min" },
  { field: "soldPolicies", icon: "shield", label: "Policies", metric: "SOLD_POLICIES" },
];

function formatWhole(value: number): string {
  return wholeFormatter.format(value);
}

function formatDecimal(value: number): string {
  return oneDecimalFormatter.format(value);
}

function formatSigned(value: number, suffix = ""): string {
  const sign = value > 0 ? "+" : "";

  return `${sign}${formatDecimal(value)}${suffix}`;
}

function formatPercent(value: number): string {
  return `${formatWhole(value * 100)}%`;
}

function formatDailyValue(value: number | undefined, unitLabel?: string): string {
  if (value === undefined || value === 0) {
    return "Not entered";
  }

  return `${formatWhole(value)}${unitLabel ? ` ${unitLabel}` : ""}`;
}

function buildDailyTargetPlans({
  dailyGoals,
  todayRow,
  targetStatus,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  todayRow: ActivityOfficialRow | undefined;
  targetStatus?: string;
}): readonly DailyTargetPlan[] {
  return dailyTargetConfig.map((config) => {
    const goal = dailyGoals.find((dailyGoal) => dailyGoal.metric === config.metric);

    return {
      ...config,
      currentValue: todayRow?.values[config.field],
      targetValue: goal?.targetValue,
      targetStatus,
    };
  });
}

function getPaceTone(progress: GoalProgressResult): Tone {
  if (progress.kind === "protected") {
    return progress.reason === "NO_DATA" ? "action" : "caution";
  }

  return progress.value.gapOrSurplus < -0.4 ? "caution" : "healthy";
}

function getPlanningLabel(targetValue: number | undefined): string {
  return targetValue === undefined ? "No private target" : `${formatWhole(targetValue)} SAI`;
}

function getDailyRemaining(plan: DailyTargetPlan): string {
  if (plan.targetValue === undefined) {
    return plan.targetStatus ?? "No daily target";
  }

  const current = plan.currentValue ?? 0;
  const remaining = Math.max(plan.targetValue - current, 0);

  return remaining === 0 ? "Met" : `${formatWhole(remaining)} left`;
}

function getStorageStateLabel(storageKind: StorageKind): string {
  return storageKind === "checking" ? "Loading" : storageKind === "protected" ? "Unavailable" : "Available";
}

function getActivityStateTitle(storageKind: StorageKind): string {
  return storageKind === "checking" ? "Loading saved Activity" : storageKind === "protected" ? "Activity unavailable" : "Activity data available";
}

function formatRowDateLabel(dateValue: string): string {
  const [, month, day] = dateValue.split("-");

  return month && day ? `${Number(month)}/${Number(day)}` : dateValue;
}

export function buildTrendPoints(monthRows: readonly ActivityOfficialRow[]) {
  const rows = [...monthRows].sort((left, right) => left.date.localeCompare(right.date));
  const width = 520;
  const height = 190;
  const paddingX = 24;
  const paddingTop = 24;
  const paddingBottom = 34;
  const values = rows.map((row) => row.values.soldAllstateItems);
  const maxValue = Math.max(1, ...values);
  const usableWidth = width - paddingX * 2;
  const usableHeight = height - paddingTop - paddingBottom;
  const [year, month] = (rows[0]?.date ?? "").split("-").map(Number);
  const daysInMonth = year && month ? new Date(year, month, 0).getDate() : 31;

  return {
    height,
    maxValue,
    points: rows.map((row) => {
      const calendarDay = Number(row.date.slice(8, 10));
      const x = paddingX + ((calendarDay - 1) / Math.max(1, daysInMonth - 1)) * usableWidth;
      const y = paddingTop + usableHeight - (row.values.soldAllstateItems / maxValue) * usableHeight;

      return {
        date: row.date,
        label: formatRowDateLabel(row.date),
        value: row.values.soldAllstateItems,
        x,
        y,
      };
    }),
    width,
  };
}

function getFocus({
  dailyPlans,
  goalProgress,
  pyramidProgress,
  storageKind,
  todayRow,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  goalProgress: GoalProgressResult;
  pyramidProgress: PyramidProgressResult;
  storageKind: StorageKind;
  todayRow: ActivityOfficialRow | undefined;
}): { title: string; detail: string; tone: Tone } {
  if (storageKind !== "available") {
    return {
      title: getActivityStateTitle(storageKind),
      detail: storageKind === "checking" ? "Loading saved Activity." : "Reload this page to check Activity.",
      tone: storageKind === "protected" ? "action" : "neutral",
    };
  }

  if (!todayRow) {
    return {
      title: "Enter today's Activity",
      detail: "Not entered",
      tone: "action",
    };
  }

  if (dailyPlans.every((plan) => plan.targetValue === undefined)) {
    return {
      title: dailyPlans[0]?.targetStatus ?? "Daily goals not configured",
      detail: pyramidProgress.kind === "protected" ? pyramidProgress.detail : "No supported daily goal is configured for this rep.",
      tone: "neutral",
    };
  }

  const firstOpenPlan = dailyPlans.find((plan) => {
    if (plan.targetValue === undefined) {
      return false;
    }

    return (plan.currentValue ?? 0) < plan.targetValue;
  });

  if (goalProgress.kind === "computed" && goalProgress.value.gapOrSurplus < -0.4) {
    return {
      title: "Push SAI pace",
      detail: `${formatDecimal(Math.abs(goalProgress.value.gapOrSurplus))} SAI behind expected pace. Work the closest remaining daily lane next.`,
      tone: "caution",
    };
  }

  if (firstOpenPlan) {
    return {
      title: `Close ${firstOpenPlan.label}`,
      detail: `${getDailyRemaining(firstOpenPlan)} against today's supported daily goal.`,
      tone: "action",
    };
  }

  if (pyramidProgress.kind === "computed" && pyramidProgress.value.hit) {
    return {
      title: "Protect the pace",
      detail: "Pyramid context is positive. Use the next block to add SAI or keep quote flow warm.",
      tone: "healthy",
    };
  }

  return {
    title: "Keep quote flow moving",
    detail: "Today has Activity entered. Use the next push to convert conversations into quotes and policies.",
    tone: "neutral",
  };
}

function MetricTile({
  className,
  icon,
  label,
  note,
  noteTitle,
  tone = "neutral",
  value,
}: {
  className?: string;
  icon?: SnapshotMetricIconKind;
  label: string;
  note?: string;
  noteTitle?: string;
  tone?: Tone;
  value: string;
}) {
  return (
    <div className={`home-metric-tile home-metric-tile--${tone}${className ? ` ${className}` : ""}`}>
      <dt>{icon ? <SnapshotMetricIcon icon={icon} /> : null}{label}</dt>
      <dd>{value}</dd>
      {note ? <span role={noteTitle ? "note" : undefined} aria-label={noteTitle} title={noteTitle}>{note}</span> : null}
    </div>
  );
}

function SnapshotMetricIcon({ icon }: { icon: SnapshotMetricIconKind }) {
  if (icon === "target") {
    return (
      <svg aria-hidden="true" className="home-snapshot-icon home-snapshot-icon--target" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    );
  }

  if (icon === "calendar") {
    return (
      <svg aria-hidden="true" className="home-snapshot-icon home-snapshot-icon--calendar" viewBox="0 0 24 24">
        <path d="M5 5h14v15H5z" />
        <path d="M8 3v4M16 3v4M5 10h14M9 14h2M13 14h2M9 17h2" />
      </svg>
    );
  }

  if (icon === "flag") {
    return (
      <svg aria-hidden="true" className="home-snapshot-icon home-snapshot-icon--flag" viewBox="0 0 24 24">
        <path d="M6 21V4" />
        <path d="M6 5h10l-1.5 4L16 13H6" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="home-snapshot-icon home-snapshot-icon--shield" viewBox="0 0 24 24">
      <path d="M12 3l7 3v5c0 5 -3 8 -7 10 -4 -2 -7 -5 -7 -10V6z" />
      <path d="M9 12l2 2 4 -5" />
    </svg>
  );
}

function MonthlySnapshotStrip({
  goalProgress,
  homeProjection,
  projectionWindow,
  monthRollup,
  officialTarget,
  storageKind,
}: {
  goalProgress: GoalProgressResult;
  homeProjection: HomeProgressModel["homeProjection"];
  projectionWindow: HomeProgressModel["homeProjectionWindow"];
  monthRollup: PeriodMetricRollup | undefined;
  officialTarget?: number;
  storageKind: StorageKind;
}) {
  const projection = homeProjection;
  const projectionValue = projection.kind === "computed" ? formatWhole(projection.value.wholeItems) : projection.label;
  const projectionNote = projection.kind === "computed"
    ? `${projection.value.workdays.elapsedWorkdays}/${projection.value.workdays.totalWorkdays} workdays · Rounded down`
    : projection.detail !== projection.label ? projection.detail : undefined;
  const projectionCoverage = projection.kind === "computed" && projectionWindow
    ? `Forecast through ${projectionWindow.throughDate}. ${projectionWindow.includesToday ? "Includes today's saved Activity." : `Today's saved Activity joins at ${HOME_PROJECTION_CUTOFF_LABEL}.`} Rounded down to whole items.`
    : undefined;
  if (storageKind !== "available") {
    return (
      <section className="home-monthly-strip home-monthly-strip--protected" aria-label="Monthly snapshot">
        <div className="home-monthly-strip__intro">
          <h2>Monthly Snapshot</h2>
          <p>{getActivityStateTitle(storageKind)}</p>
        </div>
        <dl className="home-monthly-strip__metrics">
          <MetricTile icon="shield" label="Current SAI" tone="neutral" value={getStorageStateLabel(storageKind)} />
          <MetricTile icon="target" label="Target" tone="neutral" value={officialTarget !== undefined ? formatWhole(officialTarget) : goalProgress.kind === "protected" && goalProgress.reason === "NO_GOAL_CONFIGURED" ? "Not configured" : getStorageStateLabel(storageKind)} />
          <MetricTile icon="calendar" label="Needed / Day" tone="neutral" value={getStorageStateLabel(storageKind)} />
          <MetricTile icon="flag" label="Projected Finish" tone="neutral" value={getStorageStateLabel(storageKind)} />
        </dl>
      </section>
    );
  }

  if (goalProgress.kind === "protected") {
    const monthTotals =
      monthRollup?.totals.kind === "computed" ? monthRollup.totals.value : undefined;

    return (
      <section className="home-monthly-strip home-monthly-strip--protected" aria-label="Monthly snapshot">
        <div className="home-monthly-strip__intro">
          <h2>Monthly Snapshot</h2>
          <p>
            {goalProgress.reason === "NO_GOAL_CONFIGURED"
              ? "Official goal not configured."
              : goalProgress.detail}
          </p>
        </div>
        <dl className="home-monthly-strip__metrics home-monthly-strip__metrics--limited">
          <MetricTile
            icon="shield"
            label="Current SAI"
            tone="healthy"
            value={monthTotals ? formatWhole(monthTotals.soldAllstateItems) : "Not entered"}
          />
          <MetricTile icon="target" label="Target" tone="neutral" value={officialTarget !== undefined ? formatWhole(officialTarget) : goalProgress.reason === "NO_GOAL_CONFIGURED" ? "Not configured" : goalProgress.label} />
          <MetricTile icon="flag" label="Projected Finish" value={projectionValue} note={projectionNote} noteTitle={projectionCoverage} />
        </dl>
      </section>
    );
  }

  const progress = goalProgress.value;
  const percentToGoal = progress.percentToGoal ?? 0;
  const paceTone = getPaceTone(goalProgress);
  const boundedPercent = Math.min(100, Math.max(0, percentToGoal * 100));

  return (
    <section className={`home-monthly-strip home-monthly-strip--${paceTone}`} aria-label="Monthly snapshot">
      <div className="home-monthly-strip__intro">
        <h2>Monthly Snapshot</h2>
      </div>
      <div
        aria-label="Monthly SAI progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={boundedPercent}
        className="home-pace-ring"
        role="progressbar"
        style={{
          background: `conic-gradient(#1e78d6 ${boundedPercent}%, #dce8f2 0)`,
        }}
      >
        <span>{formatPercent(percentToGoal)}</span>
      </div>
      <dl className="home-monthly-strip__metrics">
        <MetricTile icon="shield" label="Current SAI" tone="healthy" value={formatWhole(progress.actual)} />
        <MetricTile icon="target" label="Target" value={formatWhole(progress.target)} />
        <MetricTile icon="calendar" label="Needed / Day" tone={progress.remaining > 0 ? "action" : "healthy"} value={progress.neededPerRemainingWorkday === undefined ? "No workdays remain" : formatDecimal(progress.neededPerRemainingWorkday)} />
        <MetricTile icon="flag" label="Projected Finish" value={projectionValue} note={projectionNote} noteTitle={projectionCoverage} />
      </dl>
    </section>
  );
}


function ExecutionMetricIcon({ icon }: { icon: ExecutionMetricIconKind }) {
  const className = `home-execution-metric__icon home-execution-metric__icon--${icon}`;

  if (icon === "phone") {
    return (
      <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
        <path d="M7 4l3 5 -2 2c1.2 2.4 2.9 4.1 5.3 5.2l2 -2 4.7 3 -2 3c-6.8 -0.7 -12.3 -6.2 -13 -13z" />
        <path d="M8 13c1.4 1.7 3 3 5 3.9" />
      </svg>
    );
  }

  if (icon === "chat") {
    return (
      <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
        <path d="M5 5h14v10H9l-4 4v-14z" />
        <path d="M8 10h8" />
      </svg>
    );
  }

  if (icon === "clock") {
    return (
      <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l4 2" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
      <path d="M12 3l7 3v5c0 5 -3 8 -7 10 -4 -2 -7 -5 -7 -10V6z" />
      <path d="M8.5 12l2.3 2.3 4.8 -5" />
    </svg>
  );
}

export function ExecutionMetricsList({
  dailyPlans,
  storageKind,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  storageKind: StorageKind;
}) {
  const rows = dailyPlans.map((plan) => {
    return {
      plan,
      ...getDailyExecutionMetricPresentation({
        activityReadState: { kind: storageKind },
        currentValue: plan.currentValue,
        targetValue: plan.targetValue,
        unitLabel: plan.unitLabel,
      }),
    };
  });

  return (
    <dl className="home-execution-metrics" aria-label="Daily execution metrics">
      {rows.map(({ plan, state, targetLabel, valueLabel }) => (
        <div className={`home-execution-metric home-execution-metric--${state}`} key={plan.metric}>
          <dt>
            <ExecutionMetricIcon icon={plan.icon} />
            <span>{plan.label}</span>
          </dt>
          <dd>
            <strong>{valueLabel}</strong>
            <small>{plan.targetStatus ?? targetLabel}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ExecutionMetricsSection({
  dailyPlans,
  focus,
  pyramidProgress,
  storageKind,
  todayRow,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  focus: ReturnType<typeof getFocus>;
  pyramidProgress: PyramidProgressResult;
  storageKind: StorageKind;
  todayRow: ActivityOfficialRow | undefined;
}) {
  const dailySai = todayRow?.values.soldAllstateItems;
  const activityUnavailable = storageKind !== "available";
  const cardTone = activityUnavailable
    ? storageKind === "protected"
      ? "action"
      : "neutral"
    : pyramidProgress.kind === "computed" && pyramidProgress.value.hit
      ? "healthy"
      : pyramidProgress.kind === "protected"
         ? pyramidProgress.reason === "NO_GOAL_CONFIGURED" ? "neutral" : "action"
        : focus.tone;
  const executionTitle = "Today's Pyramid";
  const dailySaiLabel = activityUnavailable
    ? getStorageStateLabel(storageKind)
    : formatDailyValue(dailySai);
  const pyramidContextLabel = activityUnavailable
    ? getStorageStateLabel(storageKind)
    : pyramidProgress.kind === "computed"
      ? pyramidProgress.value.hit
        ? "Hit"
        : "Open"
       : pyramidProgress.reason === "NO_GOAL_CONFIGURED" ? "Daily goals not configured" : pyramidProgress.label;

  return (
    <article className={`home-execution-section home-execution-section--${cardTone}`}>
      <div className="home-execution-heading">
        <div>
          <h2>{executionTitle}</h2>
        </div>
        <dl className="home-execution-summary" aria-label="Execution supporting context">
          <div>
            <dt>Daily SAI</dt>
            <dd>{dailySaiLabel}</dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>{pyramidContextLabel}</dd>
          </div>
        </dl>
        <Link className="home-execution-action" href="/activity?focus=today">Enter Activity</Link>
      </div>
      <div className="home-execution-body">
        <ExecutionMetricsList dailyPlans={dailyPlans} storageKind={storageKind} />
        {storageKind !== "available" || todayRow ? <div className={`home-focus-callout home-focus-callout--${focus.tone}`}>
          <span>Focus cue</span>
          <strong>{focus.title}</strong>
        </div> : null}
      </div>
    </article>
  );
}

function SaiTrendCard({
  goalProgress,
  monthRows,
  officialTarget,
  storageKind,
}: {
  goalProgress: GoalProgressResult;
  monthRows: readonly ActivityOfficialRow[];
  officialTarget?: number;
  storageKind: StorageKind;
}) {
  const chart = buildTrendPoints(monthRows);
  const hasRows = storageKind === "available" && chart.points.length > 0;
  const targetValue = officialTarget ?? (goalProgress.kind === "computed" ? goalProgress.value.target : undefined);

  return (
    <article className="home-command-card home-command-card--feature home-command-card--trend">
      <div className="home-card-heading home-card-heading--row">
        <div>
          <h2>Daily SAI Trend</h2>
        </div>
        <span className="home-preview-pill">{targetValue !== undefined ? `${formatWhole(targetValue)} target` : goalProgress.kind === "protected" && goalProgress.reason !== "NO_GOAL_CONFIGURED" ? goalProgress.label : "No official target"}</span>
      </div>
      {hasRows ? <div className="home-trend-chart">
        <svg aria-label="Current month daily SAI trend" role="img" viewBox={`0 0 ${chart.width} ${chart.height}`}>
            <line className="home-trend-gridline" x1="24" x2="496" y1="156" y2="156" />
            <line className="home-trend-gridline" x1="24" x2="496" y1="90" y2="90" />
            <line className="home-trend-gridline" x1="24" x2="24" y1="24" y2="156" />
            <line className="home-trend-gridline" x1="496" x2="496" y1="24" y2="156" />
            {chart.points.slice(1).map((point, index) => {
              const previous = chart.points[index];
              const dayGap = (Date.parse(`${point.date}T12:00:00Z`) - Date.parse(`${previous.date}T12:00:00Z`)) / 86_400_000;
              return dayGap === 1 ? <line className="home-trend-line" key={`${previous.date}-${point.date}`} x1={previous.x} y1={previous.y} x2={point.x} y2={point.y} /> : null;
            })}
            {chart.points.map((point) => (
              <g key={point.date}>
                <circle className="home-trend-point" cx={point.x} cy={point.y} r="6" />
                <text className="home-trend-value" x={point.x} y={point.y - 12}>
                  {formatWhole(point.value)}
                </text>
              </g>
            ))}
            {chart.points.length > 0 ? (
              <>
                <text className="home-trend-axis" x={chart.points[0]?.x} y="182">
                  {chart.points[0]?.label}
                </text>
                {chart.points.length > 1 ? <text className="home-trend-axis" textAnchor="end" x={chart.points[chart.points.length - 1]?.x} y="182">
                  {chart.points[chart.points.length - 1]?.label}
                </text> : null}
              </>
            ) : null}
          </svg>
      </div> : null}
      <p>{hasRows ? "Saved days only. Gaps mean no entry was saved." : storageKind === "available" ? "No activity entered for this month." : getActivityStateTitle(storageKind)}</p>
    </article>
  );
}

function StatsSnapshotCard({
  monthRollup,
}: {
  monthRollup: PeriodMetricRollup | undefined;
}) {
  const totals = monthRollup?.totals.kind === "computed" ? monthRollup.totals.value : undefined;
  const protectedValue = monthRollup ? getPersonalValueLabel(monthRollup.totals) : "Unavailable";

  return (
    <article className="home-mini-card home-mini-card--neutral">
      <div>
        <h3>Stats Snapshot</h3>
      </div>
      <dl className="home-mini-details">
        <MetricTile label="SAI" value={totals ? formatWhole(totals.soldAllstateItems) : protectedValue} />
        <MetricTile label="Calls" value={totals ? formatWhole(totals.calls) : protectedValue} />
        <MetricTile label="Quotes" value={totals ? formatWhole(totals.policyQuotes) : protectedValue} />
        <MetricTile label="Households" value={totals ? formatWhole(totals.totalHouseholdsSold) : protectedValue} />
      </dl>
      {monthRollup?.totals.kind === "protected" ? <p>{monthRollup.totals.detail}</p> : null}
      <Link className="home-text-link" href="/rep-stats">
        Open Stats
      </Link>
    </article>
  );
}

function GoalsSnapshotCard({
  planningProgress,
  targetValue,
}: {
  planningProgress: GoalProgressResult;
  targetValue: number | undefined;
}) {
  const planningTone =
    planningProgress.kind === "computed" && planningProgress.value.gapOrSurplus >= 0
      ? "healthy"
      : planningProgress.kind === "protected"
        ? "action"
        : "caution";

  return (
    <article className="home-mini-card home-mini-card--secondary">
      <div>
        <span className="home-section-kicker">Goals Snapshot</span>
        <h3>{getPlanningLabel(targetValue)}</h3>
      </div>
      <dl className="home-mini-details">
        <MetricTile
          label="Private Gap"
          tone={planningTone}
          value={
            planningProgress.kind === "computed"
              ? formatSigned(planningProgress.value.gapOrSurplus, " SAI")
              : getPersonalValueLabel(planningProgress)
          }
        />
        <MetricTile
          label="Needed / Workday"
          value={
            planningProgress.kind === "computed"
              ? planningProgress.value.neededPerRemainingWorkday === undefined
                ? "No workdays remain"
                : formatDecimal(planningProgress.value.neededPerRemainingWorkday)
              : getPersonalValueLabel(planningProgress)
          }
        />
      </dl>
      <Link className="home-text-link" href="/goals">
        Review Goals
      </Link>
    </article>
  );
}

function LeaderboardSnapshotCard() {
  return (
    <article className="home-mini-card home-mini-card--secondary home-mini-card--leaderboard">
      <div className="home-card-heading--row">
        <div>
          <span className="home-section-kicker">Leaderboard Snapshot</span>
          <h3>Standings unavailable</h3>
        </div>
      </div>
      <p>Competition standings are not available yet.</p>
      <Link className="home-text-link" href="/leaderboard">
        Open Leaderboard
      </Link>
    </article>
  );
}

export function HomeActivityRepositoryStatus() {
  const now = useHomeProjectionClock();
  const { state } = useAuthSession();
  const personalRep = resolveAuthenticatedPersonalRepContext(state);
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const { periodKey, targetValue } = usePrivatePlanningSession();
  const official = useOwnOfficialGoal();
  const currentRep = personalRep.kind === "resolved" ? personalRep.context.rep : undefined;
  const currentRepId = currentRep?.id;
  const calendar = useWorkingCalendar({
    monthKey: getAgencyCalendarDate(now).slice(0, 7), enabled: Boolean(currentRepId),
  });
  const projectionCalendar = useMemo(() => projectionCalendarInputFromRead({ status: calendar.status, snapshot: calendar.snapshot }),
    [calendar.status, calendar.snapshot]);
  const rows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const progressModel = useMemo(
    () => {
      const model = buildHomeProgressModel({
        activityReadState: { kind: durableStorageStatus.kind },
        productionActivityTruthSlice: PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind === "available",
        dailyGoals: official.dailyGoals,
        goal: official.goal,
        projectionCalendar,
        now,
        privatePlanningTarget: { periodKey, targetValue },
        repId: currentRepId,
        rows,
      });
      return { ...model, goalProgress: guardOwnOfficialGoalResult(official.state, model.goalProgress),
        homeProjection: guardOwnOfficialGoalResult(official.state, model.homeProjection),
        pyramidProgress: guardOwnOfficialGoalResult(official.state, model.pyramidProgress) };
    },
    [currentRepId, durableStorageStatus.kind, now, official, periodKey, projectionCalendar, rows, targetValue],
  );
  if (!currentRep) {
    return (
      <section className="august-section" aria-labelledby="home-computed-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Home computed display</p>
          <h2 id="home-computed-title">Current Rep Context</h2>
        </div>
      </section>
    );
  }

  return <><OwnOfficialGoalReadNotice /><HomeProgressOverview dailyGoals={official.dailyGoals}
    dailyGoalStatus={official.state.kind === "available" ? undefined : official.state.kind === "loading" ? "Loading goals" : "Goals unavailable"}
    displayName={currentRep.displayName} officialTarget={official.goal?.targetValue} progressModel={progressModel} storageKind={durableStorageStatus.kind} targetValue={targetValue} /></>;
}

export function HomeProgressOverview({ dailyGoals = noConfiguredDailyGoals, dailyGoalStatus, displayName, officialTarget, progressModel, storageKind, targetValue }: {
  dailyGoals?: readonly DailyActivityGoal[];
  dailyGoalStatus?: string;
  officialTarget?: number;
  displayName: string;
  progressModel: HomeProgressModel;
  storageKind: Parameters<typeof getFocus>[0]["storageKind"];
  targetValue: number | undefined;
}) {
  const todayRow = progressModel.todayRow;
  const monthRows = progressModel.monthRows;
  const privatePlanningProgress = progressModel.privatePlanningProgress;
  const dailyPlans = buildDailyTargetPlans({ dailyGoals, todayRow, targetStatus: dailyGoalStatus });
  const focus = getFocus({ dailyPlans, goalProgress: progressModel.goalProgress, pyramidProgress: progressModel.pyramidProgress, storageKind, todayRow });
  return (
    <section
      className="august-section home-rep-panel home-command-center"
      aria-label={`Home for ${displayName}`}
    >
      <MonthlySnapshotStrip
        goalProgress={progressModel.goalProgress}
        homeProjection={progressModel.homeProjection}
        projectionWindow={progressModel.homeProjectionWindow}
        monthRollup={progressModel.monthRollup}
        officialTarget={officialTarget}
        storageKind={storageKind}
      />

      <div className="home-feature-grid">
        <ExecutionMetricsSection
          dailyPlans={dailyPlans}
          focus={focus}
          pyramidProgress={progressModel.pyramidProgress}
          storageKind={storageKind}
          todayRow={todayRow}
        />
        <SaiTrendCard
          goalProgress={progressModel.goalProgress}
          monthRows={monthRows}
          officialTarget={officialTarget}
          storageKind={storageKind}
        />
      </div>

      <div className="home-secondary-grid">
        <StatsSnapshotCard
          monthRollup={progressModel.monthRollup}
        />
        <GoalsSnapshotCard
          planningProgress={privatePlanningProgress}
          targetValue={targetValue}
        />
        <LeaderboardSnapshotCard />
      </div>
    </section>
  );
}
