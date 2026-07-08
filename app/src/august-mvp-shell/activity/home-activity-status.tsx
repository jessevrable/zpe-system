"use client";

import Link from "next/link";
import { useMemo } from "react";
import { usePrivatePlanningSession } from "../goals";
import { getActiveCompetitionStandingsModel } from "../leaderboard";
import type { LeaderboardStanding } from "../leaderboard/standings";
import {
  type DailyActivityGoal,
  currentRep,
  currentRepOfficialGoal,
  getTeamForRep,
  setupData,
} from "../mvp-setup";
import {
  DEFAULT_WORKDAY_LIMITATION,
  countDefaultWorkdays,
  getDateKey,
} from "../stats/periods";
import { resolveSaiPlanningTargetProgress } from "../stats/goal-progress";
import {
  buildPersonalProgressModel,
  type PersonalProgressModel,
} from "../stats/personal-progress";
import {
  type GoalProgressResult,
  type PeriodMetricRollup,
} from "../stats/types";
import type { ActivityOfficialRow, ActivityRowValues } from "./types";
import { useActivityRepository } from "./activity-repository";
import { getTodayDateValue } from "./validation";

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

type DailyTargetMetric = Extract<
  DailyActivityGoal["metric"],
  "CALLS" | "TALK_TIME_MINUTES" | "POLICY_QUOTES" | "SOLD_POLICIES"
>;

type DailyTargetPlan = {
  currentValue: number | undefined;
  field: keyof ActivityRowValues;
  label: string;
  metric: DailyTargetMetric;
  targetValue: number | undefined;
  tone: "green" | "teal" | "purple" | "amber";
  unitLabel?: string;
};

type HotMetric = {
  icon: string;
  label: string;
  note: string;
  tone: "green" | "teal" | "purple";
  value: string;
  width: number;
};

type TrendPoint = {
  actual: number;
  day: number;
  required: number;
};

const pyramidLayerConfig: readonly {
  field: keyof ActivityRowValues;
  label: string;
  metric: DailyTargetMetric;
  tone: DailyTargetPlan["tone"];
  unitLabel?: string;
}[] = [
  { field: "soldPolicies", label: "Policies Sold", metric: "SOLD_POLICIES", tone: "green" },
  {
    field: "talkTimeMinutes",
    label: "Talk Time",
    metric: "TALK_TIME_MINUTES",
    tone: "purple",
    unitLabel: "min",
  },
  { field: "policyQuotes", label: "Quotes", metric: "POLICY_QUOTES", tone: "teal" },
  { field: "calls", label: "Calls", metric: "CALLS", tone: "amber" },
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
  return `${formatDecimal(value * 100)}%`;
}

function formatPaceLabel(gapOrSurplus: number): string {
  if (gapOrSurplus === 0) {
    return "On pace";
  }

  return gapOrSurplus > 0 ? "Ahead of pace" : "Needs push";
}

function formatPlanningTarget(value: number | undefined): string {
  return value === undefined ? "No private target" : `${formatWhole(value)} SAI`;
}

function formatLayerValue(plan: DailyTargetPlan): string {
  const target = plan.targetValue === undefined ? "Not set" : formatWhole(plan.targetValue);
  const current = plan.currentValue === undefined ? "Not entered" : formatWhole(plan.currentValue);
  const unit = plan.unitLabel ? ` ${plan.unitLabel}` : "";

  return `${current} / ${target}${unit}`;
}

function buildDailyTargetPlans({
  dailyGoals,
  todayRow,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  todayRow: ActivityOfficialRow | undefined;
}): readonly DailyTargetPlan[] {
  return pyramidLayerConfig.map((config) => {
    const goal = dailyGoals.find((dailyGoal) => dailyGoal.metric === config.metric);

    return {
      ...config,
      currentValue: todayRow?.values[config.field],
      targetValue: goal?.targetValue,
    };
  });
}

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, value));
}

function getProtectedLabel(value: GoalProgressResult, fallback = "Not enough data"): string {
  return value.kind === "protected" ? value.label : fallback;
}

function getMonthRows(progressModel: PersonalProgressModel): readonly ActivityOfficialRow[] {
  return progressModel.monthRollup?.rows ?? [];
}

function buildHotMetrics(monthRollup: PeriodMetricRollup | undefined): readonly HotMetric[] {
  if (!monthRollup || monthRollup.totals.kind === "protected") {
    return [
      {
        icon: "%",
        label: "Close Ratio",
        note: "Needs policy quotes this month.",
        tone: "green",
        value: "Not enough data",
        width: 0,
      },
      {
        icon: "Q",
        label: "Quote Rate",
        note: "Needs calls this month.",
        tone: "teal",
        value: "Not enough data",
        width: 0,
      },
      {
        icon: "T",
        label: "Talk Time per Quote",
        note: "Needs policy quotes this month.",
        tone: "purple",
        value: "Not enough data",
        width: 0,
      },
    ];
  }

  const totals = monthRollup.totals.value;
  const closeRatio = totals.policyQuotes > 0
    ? totals.soldPolicies / totals.policyQuotes
    : undefined;
  const quoteRate = totals.calls > 0 ? totals.policyQuotes / totals.calls : undefined;
  const talkTimePerQuote =
    totals.policyQuotes > 0 ? totals.talkTimeMinutes / totals.policyQuotes : undefined;

  return [
    {
      icon: "%",
      label: "Close Ratio",
      note:
        totals.policyQuotes > 0
          ? `${formatWhole(totals.soldPolicies)} sold / ${formatWhole(totals.policyQuotes)} quotes this month`
          : "Needs policy quotes this month.",
      tone: "green",
      value: closeRatio === undefined ? "Not enough data" : formatPercent(closeRatio),
      width: closeRatio === undefined ? 0 : clampPercent(closeRatio * 100),
    },
    {
      icon: "Q",
      label: "Quote Rate",
      note:
        totals.calls > 0
          ? `${formatWhole(totals.policyQuotes)} quotes / ${formatWhole(totals.calls)} calls this month`
          : "Needs calls this month.",
      tone: "teal",
      value: quoteRate === undefined ? "Not enough data" : formatPercent(quoteRate),
      width: quoteRate === undefined ? 0 : clampPercent(quoteRate * 100),
    },
    {
      icon: "T",
      label: "Talk Time per Quote",
      note:
        totals.policyQuotes > 0
          ? `${formatWhole(totals.talkTimeMinutes)} min / ${formatWhole(totals.policyQuotes)} quotes this month`
          : "Needs policy quotes this month.",
      tone: "purple",
      value:
        talkTimePerQuote === undefined
          ? "Not enough data"
          : `${formatDecimal(talkTimePerQuote)} min`,
      width: talkTimePerQuote === undefined ? 0 : clampPercent((talkTimePerQuote / 60) * 100),
    },
  ];
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);

  return next;
}

function buildTrendPoints({
  goalProgress,
  monthRollup,
  now,
}: {
  goalProgress: GoalProgressResult;
  monthRollup: PeriodMetricRollup | undefined;
  now: Date;
}): readonly TrendPoint[] {
  if (goalProgress.kind === "protected" || !monthRollup) {
    return [];
  }

  const period = monthRollup.period;
  const target = goalProgress.value.target;
  const totalWorkdays = goalProgress.value.workdays.totalWorkdays;
  const rowsByDate = new Map<string, number>();

  for (const row of monthRollup.rows) {
    rowsByDate.set(
      row.date,
      (rowsByDate.get(row.date) ?? 0) + row.values.soldAllstateItems,
    );
  }

  const endDate = now < period.endsAt ? now : period.endsAt;
  const points: TrendPoint[] = [];
  let cursor = new Date(period.startsAt.getFullYear(), period.startsAt.getMonth(), period.startsAt.getDate());
  let runningActual = 0;

  while (cursor <= endDate) {
    const key = getDateKey(cursor);
    runningActual += rowsByDate.get(key) ?? 0;

    const elapsedWorkdays = countDefaultWorkdays(period.startsAt, cursor);
    const required =
      totalWorkdays > 0 ? target * (elapsedWorkdays / totalWorkdays) : 0;

    points.push({
      actual: runningActual,
      day: cursor.getDate(),
      required,
    });
    cursor = addDays(cursor, 1);
  }

  return points;
}

function buildSvgPath(points: readonly TrendPoint[], valueKey: "actual" | "required"): string {
  if (points.length === 0) {
    return "";
  }

  const maxValue = Math.max(
    1,
    ...points.flatMap((point) => [point.actual, point.required]),
  );
  const width = 320;
  const height = 150;
  const xStep = points.length === 1 ? 0 : width / (points.length - 1);

  return points
    .map((point, index) => {
      const x = index * xStep;
      const y = height - (point[valueKey] / maxValue) * (height - 18) - 9;

      return `${index === 0 ? "M" : "L"} ${formatDecimal(x)} ${formatDecimal(y)}`;
    })
    .join(" ");
}

function MonthlySnapshotStrip({
  goalProgress,
}: {
  goalProgress: GoalProgressResult;
}) {
  if (goalProgress.kind === "protected") {
    return (
      <section className="home-monthly-strip home-monthly-strip--protected" aria-label="Monthly Snapshot">
        <div className="home-monthly-strip__title">
          <span className="home-section-kicker">Monthly Snapshot</span>
          <strong>{goalProgress.label}</strong>
        </div>
        <p>{goalProgress.detail}</p>
        <Link className="home-text-link" href="/activity">
          Open Activity
        </Link>
      </section>
    );
  }

  const progress = goalProgress.value;
  const progressPercent = clampPercent((progress.percentToGoal ?? 0) * 100);

  return (
    <section className="home-monthly-strip" aria-label="Monthly Snapshot">
      <div className="home-monthly-strip__title">
        <span className="home-section-kicker">Monthly Snapshot</span>
        <strong>{formatPaceLabel(progress.gapOrSurplus)}</strong>
      </div>
      <dl className="home-monthly-strip__metrics">
        <div>
          <dt>Current SAI</dt>
          <dd>{formatWhole(progress.actual)}</dd>
        </div>
        <div>
          <dt>Needed / Workday</dt>
          <dd>{formatDecimal(progress.neededPerRemainingWorkday)}</dd>
        </div>
        <div>
          <dt>Projected Finish</dt>
          <dd>{formatDecimal(progress.projectedFinish)}</dd>
        </div>
        <div>
          <dt>Pace Status</dt>
          <dd>{formatSigned(progress.gapOrSurplus, " SAI")}</dd>
        </div>
      </dl>
      <div
        aria-label="Monthly SAI progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progressPercent}
        className="home-pace-ring"
        role="progressbar"
        style={{
          background: `conic-gradient(#1f9f8f ${progressPercent}%, #d9eef2 0)`,
        }}
      >
        <span>{formatWhole(progressPercent)}%</span>
      </div>
    </section>
  );
}

function TodayPyramidCard({
  dailyPlans,
}: {
  dailyPlans: readonly DailyTargetPlan[];
}) {
  return (
    <article className="home-command-card home-pyramid-card">
      <div className="home-card-heading">
        <span className="home-section-kicker">Today</span>
        <h2>Today&apos;s Pyramid</h2>
        <p>Build from the base. Every call gives the pyramid a chance to grow.</p>
      </div>
      <div className="home-pyramid" aria-label="Today's pyramid goals">
        {dailyPlans.map((plan, index) => (
          <div
            className={`home-pyramid__layer home-pyramid__layer--${plan.tone}`}
            key={plan.metric}
            style={{ width: `${54 + index * 14}%` }}
          >
            <span>{plan.label}</span>
            <strong>{formatLayerValue(plan)}</strong>
          </div>
        ))}
      </div>
      <Link className="home-text-link" href="/activity">
        Open Activity
      </Link>
    </article>
  );
}

function DailySaiTrendCard({
  goalProgress,
  monthRollup,
  now,
}: {
  goalProgress: GoalProgressResult;
  monthRollup: PeriodMetricRollup | undefined;
  now: Date;
}) {
  const points = buildTrendPoints({ goalProgress, monthRollup, now });
  const actualPath = buildSvgPath(points, "actual");
  const requiredPath = buildSvgPath(points, "required");
  const lastPoint = points[points.length - 1];

  return (
    <article className="home-command-card home-trend-card">
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">This month</span>
          <h2>Daily SAI Trend</h2>
        </div>
        <span className="home-preview-pill">Personal</span>
      </div>
      {goalProgress.kind === "computed" && points.length > 0 ? (
        <>
          <svg
            aria-label="Daily SAI Trend actual versus required pace"
            className="home-trend-chart"
            role="img"
            viewBox="0 0 340 180"
          >
            <line className="home-trend-chart__axis" x1="12" x2="328" y1="162" y2="162" />
            <line className="home-trend-chart__axis" x1="12" x2="12" y1="12" y2="162" />
            <path className="home-trend-chart__required" d={requiredPath} />
            <path className="home-trend-chart__actual" d={actualPath} />
          </svg>
          <div className="home-chart-legend">
            <span><i className="home-chart-legend__dot home-chart-legend__dot--actual" />Actual SAI</span>
            <span><i className="home-chart-legend__dot home-chart-legend__dot--required" />Required pace</span>
          </div>
          <dl className="home-compact-details">
            <div>
              <dt>Latest Actual</dt>
              <dd>{lastPoint ? formatDecimal(lastPoint.actual) : "Not enough data"}</dd>
            </div>
            <div>
              <dt>Required Pace</dt>
              <dd>{lastPoint ? formatDecimal(lastPoint.required) : "Not enough data"}</dd>
            </div>
          </dl>
          <p>{DEFAULT_WORKDAY_LIMITATION}</p>
        </>
      ) : (
        <div className="home-protected-panel">
          <strong>{getProtectedLabel(goalProgress)}</strong>
          <p>
            Daily SAI Trend needs current-month Activity rows and supported pace
            context before it can draw an honest chart.
          </p>
        </div>
      )}
    </article>
  );
}

function StatsSnapshotCard({
  monthRollup,
}: {
  monthRollup: PeriodMetricRollup | undefined;
}) {
  const metrics = buildHotMetrics(monthRollup);

  return (
    <article className="home-command-card home-stats-card">
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">Stats Snapshot</span>
          <h2>Hot metrics this month</h2>
        </div>
        <Link className="home-text-link" href="/rep-stats">
          Open Stats
        </Link>
      </div>
      <div className="home-hot-metrics">
        {metrics.map((metric) => (
          <div className={`home-hot-metric home-hot-metric--${metric.tone}`} key={metric.label}>
            <span className="home-hot-metric__icon" aria-hidden="true">{metric.icon}</span>
            <div>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <p>{metric.note}</p>
              <div className="home-hot-metric__bar" aria-hidden="true">
                <i style={{ width: `${metric.width}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function PrivatePlanningCard({
  planningProgress,
  targetValue,
}: {
  planningProgress: GoalProgressResult;
  targetValue: number | undefined;
}) {
  return (
    <article className="home-command-card home-goals-card">
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">Goals</span>
          <h2>Private target</h2>
        </div>
        <Link className="home-text-link" href="/goals">
          Review Goals
        </Link>
      </div>
      <dl className="home-compact-details">
        <div>
          <dt>Private Target</dt>
          <dd>{formatPlanningTarget(targetValue)}</dd>
        </div>
        <div>
          <dt>Private Gap</dt>
          <dd>
            {planningProgress.kind === "computed"
              ? formatSigned(planningProgress.value.gapOrSurplus)
              : planningProgress.label}
          </dd>
        </div>
        <div>
          <dt>Needed / Workday</dt>
          <dd>
            {planningProgress.kind === "computed"
              ? formatDecimal(planningProgress.value.neededPerRemainingWorkday)
              : "Not enough data"}
          </dd>
        </div>
        <div>
          <dt>Projected Gap</dt>
          <dd>
            {planningProgress.kind === "computed"
              ? formatSigned(planningProgress.value.projectedGapOrSurplus)
              : "Not enough data"}
          </dd>
        </div>
      </dl>
    </article>
  );
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getNextHighestStanding({
  currentRepStanding,
  rows,
}: {
  currentRepStanding: LeaderboardStanding | undefined;
  rows: readonly LeaderboardStanding[];
}): LeaderboardStanding | undefined {
  if (!currentRepStanding) {
    return undefined;
  }

  return rows
    .filter((standing) => standing.row.sourceValue > currentRepStanding.row.sourceValue)
    .sort((a, b) => a.row.sourceValue - b.row.sourceValue)[0];
}

function LeaderboardSnapshotCard() {
  const model = getActiveCompetitionStandingsModel();
  const { competition, currentRepStanding, podiumRows, rows } = model;
  const nextHighest = getNextHighestStanding({ currentRepStanding, rows });
  const gap =
    currentRepStanding && nextHighest
      ? nextHighest.row.sourceValue - currentRepStanding.row.sourceValue
      : undefined;

  return (
    <article className="home-command-card home-leaderboard-card">
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">Leaderboard Snapshot</span>
          <h2>{competition.name}</h2>
        </div>
        <span className="home-preview-pill">Preview / Not Official</span>
      </div>
      <ol className="home-leaderboard-list">
        {podiumRows.map((standing) => (
          <li key={standing.rep.id}>
            <span className="home-avatar" aria-hidden="true">{getInitials(standing.rep.displayName)}</span>
            <div>
              <strong>{standing.rep.displayName}</strong>
              <span>{standing.row.rankLabel} - {standing.row.displayValue}</span>
            </div>
          </li>
        ))}
      </ol>
      <dl className="home-compact-details">
        <div>
          <dt>Your place</dt>
          <dd>{currentRepStanding?.row.rankLabel ?? "Unavailable"}</dd>
        </div>
        <div>
          <dt>Gap to next</dt>
          <dd>
            {gap === undefined || !nextHighest
              ? "No higher preview row"
              : `${formatWhole(gap)} SAI to ${nextHighest.rep.displayName}`}
          </dd>
        </div>
      </dl>
      <Link className="home-text-link" href="/leaderboard">
        Open Leaderboard
      </Link>
    </article>
  );
}

function CoachingStrip() {
  return (
    <section className="home-coaching-strip" aria-label="Coaching note">
      <strong>You&apos;ve got the plan. Now bring the energy.</strong>
      <p>Consistency compounds. Protect your activity blocks and trust the process.</p>
    </section>
  );
}

export function HomeActivityRepositoryStatus() {
  const now = useMemo(() => new Date(), []);
  const todayDate = getTodayDateValue(now);
  const { listActivityRowsForRep } = useActivityRepository();
  const { periodKey, targetValue } = usePrivatePlanningSession();
  const currentRepId = currentRep?.id;
  const rows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const progressModel = useMemo(
    () =>
      buildPersonalProgressModel({
        dailyGoals: setupData.dailyActivityGoals,
        goal: currentRepOfficialGoal,
        now,
        repId: currentRepId,
        rows,
      }),
    [currentRepId, now, rows],
  );
  const todayRow = rows.find((row) => row.date === todayDate);
  const dailyPlans = buildDailyTargetPlans({
    dailyGoals: setupData.dailyActivityGoals,
    todayRow,
  });
  const privatePlanningProgress = resolveSaiPlanningTargetProgress({
    monthPeriod: progressModel.monthRollup?.period,
    monthRows: getMonthRows(progressModel),
    now,
    periodKey,
    targetValue,
  });
  const team = currentRep ? getTeamForRep(currentRep) : undefined;

  if (!currentRep) {
    return (
      <section className="august-section" aria-labelledby="home-computed-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Home computed display</p>
          <h2 id="home-computed-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Home needs a current rep before personal progress can be shown.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="august-section home-rep-panel home-command-center"
      aria-label={`Momentum Command Center for ${currentRep.displayName}${team ? `, ${team.name}` : ""}`}
    >
      <MonthlySnapshotStrip goalProgress={progressModel.goalProgress} />

      <div className="home-working-row">
        <TodayPyramidCard dailyPlans={dailyPlans} />
        <DailySaiTrendCard
          goalProgress={progressModel.goalProgress}
          monthRollup={progressModel.monthRollup}
          now={now}
        />
      </div>

      <div className="home-support-row">
        <StatsSnapshotCard monthRollup={progressModel.monthRollup} />
        <PrivatePlanningCard
          planningProgress={privatePlanningProgress}
          targetValue={targetValue}
        />
        <LeaderboardSnapshotCard />
      </div>

      <CoachingStrip />
    </section>
  );
}
