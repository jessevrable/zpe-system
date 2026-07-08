"use client";

import Link from "next/link";
import { type CSSProperties, useMemo } from "react";
import { usePrivatePlanningSession } from "../goals";
import { getActiveCompetitionStandingsModel } from "../leaderboard";
import {
  type DailyActivityGoal,
  currentRep,
  currentRepOfficialGoal,
  getTeamForRep,
  setupData,
} from "../mvp-setup";
import { resolveSaiPlanningTargetProgress } from "../stats/goal-progress";
import {
  buildPersonalProgressModel,
  type PersonalProgressModel,
} from "../stats/personal-progress";
import type {
  GoalProgressResult,
  PeriodMetricRollup,
  PyramidProgressResult,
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

type Tone = "healthy" | "caution" | "action" | "neutral" | "secondary";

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
  unitLabel?: string;
};

const dailyTargetConfig: readonly {
  field: keyof ActivityRowValues;
  label: string;
  metric: DailyTargetMetric;
  unitLabel?: string;
}[] = [
  { field: "calls", label: "Calls", metric: "CALLS" },
  { field: "talkTimeMinutes", label: "Talk Time", metric: "TALK_TIME_MINUTES", unitLabel: "min" },
  { field: "policyQuotes", label: "Quotes", metric: "POLICY_QUOTES" },
  { field: "soldPolicies", label: "Policies", metric: "SOLD_POLICIES" },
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
  if (value === undefined) {
    return "Not entered";
  }

  return `${formatWhole(value)}${unitLabel ? ` ${unitLabel}` : ""}`;
}

function buildDailyTargetPlans({
  dailyGoals,
  todayRow,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  todayRow: ActivityOfficialRow | undefined;
}): readonly DailyTargetPlan[] {
  return dailyTargetConfig.map((config) => {
    const goal = dailyGoals.find((dailyGoal) => dailyGoal.metric === config.metric);

    return {
      ...config,
      currentValue: todayRow?.values[config.field],
      targetValue: goal?.targetValue,
    };
  });
}

function getMonthRows(progressModel: PersonalProgressModel): readonly ActivityOfficialRow[] {
  return progressModel.monthRollup?.rows ?? [];
}

function getPaceLabel(progress: GoalProgressResult): string {
  if (progress.kind === "protected") {
    return progress.label;
  }

  if (progress.value.gapOrSurplus > 0.4) {
    return "Ahead of pace";
  }

  if (progress.value.gapOrSurplus < -0.4) {
    return "Behind pace";
  }

  return "On pace";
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
    return "No daily target";
  }

  const current = plan.currentValue ?? 0;
  const remaining = Math.max(plan.targetValue - current, 0);

  return remaining === 0 ? "Met" : `${formatWhole(remaining)} left`;
}

function getDailyPercent(plan: DailyTargetPlan): number {
  if (!plan.targetValue || plan.targetValue <= 0) {
    return 0;
  }

  return Math.min(100, Math.max(0, ((plan.currentValue ?? 0) / plan.targetValue) * 100));
}

function formatRowDateLabel(dateValue: string): string {
  const [, month, day] = dateValue.split("-");

  return month && day ? `${Number(month)}/${Number(day)}` : dateValue;
}

function buildTrendPoints(monthRows: readonly ActivityOfficialRow[]) {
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

  return {
    height,
    maxValue,
    points: rows.map((row, index) => {
      const x =
        rows.length === 1
          ? width / 2
          : paddingX + (index / (rows.length - 1)) * usableWidth;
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
  todayRow,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  goalProgress: GoalProgressResult;
  pyramidProgress: PyramidProgressResult;
  todayRow: ActivityOfficialRow | undefined;
}): { title: string; detail: string; tone: Tone } {
  if (!todayRow) {
    return {
      title: "Enter today's Activity",
      detail: "No current-day Activity row is saved yet. Start there so Home can show a real daily read.",
      tone: "action",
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

function CommandHeader({
  goalProgress,
  monthRows,
  teamName,
  todayRow,
}: {
  goalProgress: GoalProgressResult;
  monthRows: readonly ActivityOfficialRow[];
  teamName: string | undefined;
  todayRow: ActivityOfficialRow | undefined;
}) {
  const paceTone = getPaceTone(goalProgress);

  return (
    <section className="home-command-header" aria-label="Home command status">
      <div>
        <span className="home-section-kicker">Daily Command Status</span>
        <h2>{currentRep?.displayName ?? "Current rep"}</h2>
        <p>
          {teamName ? `${teamName}. ` : ""}
          Personal Activity, goals, and focus signals for today&apos;s operating rhythm.
        </p>
      </div>
      <div className="home-status-strip" aria-label="Current operating states">
        <span className={`home-status-pill home-status-pill--${paceTone}`}>
          {getPaceLabel(goalProgress)}
        </span>
        <span className={`home-status-pill home-status-pill--${todayRow ? "healthy" : "action"}`}>
          {todayRow ? "Activity entered" : "No Activity today"}
        </span>
        <span className={`home-status-pill home-status-pill--${monthRows.length > 0 ? "neutral" : "action"}`}>
          {monthRows.length > 0 ? `${monthRows.length} month row${monthRows.length === 1 ? "" : "s"}` : "Month data missing"}
        </span>
      </div>
    </section>
  );
}

function MetricTile({
  className,
  label,
  note,
  tone = "neutral",
  value,
}: {
  className?: string;
  label: string;
  note?: string;
  tone?: Tone;
  value: string;
}) {
  return (
    <div className={`home-metric-tile home-metric-tile--${tone}${className ? ` ${className}` : ""}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
      {note ? <span>{note}</span> : null}
    </div>
  );
}

function MonthlySnapshotStrip({ goalProgress }: { goalProgress: GoalProgressResult }) {
  if (goalProgress.kind === "protected") {
    return (
      <section className="home-monthly-strip home-monthly-strip--protected" aria-label="Monthly snapshot">
        <div className="home-monthly-strip__intro">
          <span className="home-section-kicker">Monthly Snapshot</span>
          <h2>{goalProgress.label}</h2>
          <p>{goalProgress.detail}</p>
        </div>
        <dl className="home-monthly-strip__metrics">
          <MetricTile label="Current SAI" tone="action" value="Unavailable" />
          <MetricTile label="Target" tone="neutral" value="Protected" />
          <MetricTile label="Needed / Day" tone="action" value="Not computable" />
          <MetricTile label="Projected Finish" tone="action" value="Not computable" />
        </dl>
        <Link className="home-button-link" href="/activity">
          Enter Activity
        </Link>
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
        <span className="home-section-kicker">Monthly Snapshot</span>
        <h2>{getPaceLabel(goalProgress)}</h2>
        <p>{progress.workdays.limitation}</p>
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
        <MetricTile label="Current SAI" tone="healthy" value={formatWhole(progress.actual)} />
        <MetricTile label="Target" value={formatWhole(progress.target)} />
        <MetricTile label="Needed / Day" tone={progress.remaining > 0 ? "action" : "healthy"} value={formatDecimal(progress.neededPerRemainingWorkday)} />
        <MetricTile label="Projected Finish" value={formatDecimal(progress.projectedFinish)} />
      </dl>
    </section>
  );
}

function PyramidVisualCard({
  dailyPlans,
  focus,
  pyramidProgress,
  todayRow,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  focus: ReturnType<typeof getFocus>;
  pyramidProgress: PyramidProgressResult;
  todayRow: ActivityOfficialRow | undefined;
}) {
  const dailySai = todayRow?.values.soldAllstateItems;
  const cardTone =
    pyramidProgress.kind === "computed" && pyramidProgress.value.hit
      ? "healthy"
      : pyramidProgress.kind === "protected"
        ? "action"
        : focus.tone;

  return (
    <article className={`home-command-card home-command-card--feature home-command-card--${cardTone}`}>
      <div className="home-card-heading">
        <div>
          <span className="home-section-kicker">Today&apos;s Pyramid</span>
          <h2>
            {pyramidProgress.kind === "computed"
              ? pyramidProgress.value.hit
                ? "Pyramid lane hit"
                : "Pyramid lane open"
              : pyramidProgress.label}
          </h2>
          <p>
            {pyramidProgress.kind === "computed"
              ? "Daily goal context is personal display only and stays separate from scoring, payout, and task assignment."
              : pyramidProgress.detail}
          </p>
        </div>
      </div>
      <div className="home-pyramid-visual" aria-hidden="true">
        {dailyPlans.map((plan) => (
          <div
            className={`home-pyramid-level home-pyramid-level--${(plan.currentValue ?? 0) >= (plan.targetValue ?? Number.POSITIVE_INFINITY) ? "complete" : "open"}`}
            key={plan.metric}
            style={{ "--level-progress": `${getDailyPercent(plan)}%` } as CSSProperties}
          >
            <span>{plan.label}</span>
            <strong>{formatDailyValue(plan.currentValue, plan.unitLabel)}</strong>
          </div>
        ))}
      </div>
      <dl className="home-metric-grid home-metric-grid--pyramid">
        {dailyPlans.map((plan) => (
          <MetricTile
            key={plan.metric}
            label={plan.label}
            note={getDailyRemaining(plan)}
            tone={
              plan.targetValue !== undefined && (plan.currentValue ?? 0) >= plan.targetValue
                ? "healthy"
                : todayRow
                  ? "action"
                  : "neutral"
            }
            value={formatDailyValue(plan.currentValue, plan.unitLabel)}
          />
        ))}
        <MetricTile
          label="Daily SAI"
          tone={dailySai && dailySai > 0 ? "healthy" : todayRow ? "action" : "neutral"}
          value={formatDailyValue(dailySai)}
        />
        <MetricTile
          label="Pyramid Context"
          note={pyramidProgress.kind === "computed" ? "Personal preview only" : pyramidProgress.detail}
          tone={
            pyramidProgress.kind === "computed" && pyramidProgress.value.hit
              ? "healthy"
              : pyramidProgress.kind === "protected"
                ? "action"
                : "neutral"
          }
          value={
            pyramidProgress.kind === "computed"
              ? pyramidProgress.value.hit
                ? "Hit"
                : "Open"
              : pyramidProgress.label
          }
        />
      </dl>
      <div className={`home-focus-callout home-focus-callout--${focus.tone}`}>
        <span>Focus cue</span>
        <strong>{focus.title}</strong>
      </div>
    </article>
  );
}

function SaiTrendCard({
  goalProgress,
  monthRows,
}: {
  goalProgress: GoalProgressResult;
  monthRows: readonly ActivityOfficialRow[];
}) {
  const chart = buildTrendPoints(monthRows);
  const polyline = chart.points.map((point) => `${point.x},${point.y}`).join(" ");
  const hasRows = chart.points.length > 0;
  const targetValue = goalProgress.kind === "computed" ? goalProgress.value.target : undefined;

  return (
    <article className="home-command-card home-command-card--feature home-command-card--trend">
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">Daily SAI Trend</span>
          <h2>{hasRows ? "Current-month actuals" : "No trend available"}</h2>
          <p>
            {hasRows
              ? "Each plotted point is a saved current-month Activity row for the current rep."
              : "Trend stays unavailable until current-month Activity rows exist. Missing state is not zero."}
          </p>
        </div>
        {targetValue !== undefined ? <span className="home-preview-pill">{formatWhole(targetValue)} target</span> : null}
      </div>
      <div className={`home-trend-chart${hasRows ? "" : " home-trend-chart--empty"}`}>
        {hasRows ? (
          <svg aria-label="Current month daily SAI trend" role="img" viewBox={`0 0 ${chart.width} ${chart.height}`}>
            <line className="home-trend-gridline" x1="24" x2="496" y1="156" y2="156" />
            <line className="home-trend-gridline" x1="24" x2="496" y1="90" y2="90" />
            {chart.points.length > 1 ? <polyline className="home-trend-line" points={polyline} /> : null}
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
                <text className="home-trend-axis" x="24" y="182">
                  {chart.points[0]?.label}
                </text>
                <text className="home-trend-axis" textAnchor="end" x="496" y="182">
                  {chart.points[chart.points.length - 1]?.label}
                </text>
              </>
            ) : null}
          </svg>
        ) : (
          <div>
            <strong>Activity rows needed</strong>
            <span>Open Activity to enter current-month rows.</span>
          </div>
        )}
      </div>
    </article>
  );
}

function ActivityStatusCard({
  monthRows,
  storageDetail,
  storageKind,
  todayRow,
}: {
  monthRows: readonly ActivityOfficialRow[];
  storageDetail: string;
  storageKind: "checking" | "available" | "protected";
  todayRow: ActivityOfficialRow | undefined;
}) {
  return (
    <article className={`home-mini-card home-mini-card--${storageKind === "protected" ? "action" : todayRow ? "healthy" : "caution"}`}>
      <div>
        <span className="home-section-kicker">Activity Status</span>
        <h3>{todayRow ? "Today is entered" : "Needs today's row"}</h3>
      </div>
      <p>{storageDetail}</p>
      <dl className="home-mini-details">
        <MetricTile label="Today" tone={todayRow ? "healthy" : "action"} value={todayRow ? "Entered" : "Missing"} />
        <MetricTile label="Month Rows" value={formatWhole(monthRows.length)} />
      </dl>
      <Link className="home-text-link" href="/activity">
        Open Activity
      </Link>
    </article>
  );
}

function StatsSnapshotCard({ monthRollup }: { monthRollup: PeriodMetricRollup | undefined }) {
  const totals = monthRollup?.totals.kind === "computed" ? monthRollup.totals.value : undefined;

  return (
    <article className="home-mini-card home-mini-card--neutral">
      <div>
        <span className="home-section-kicker">Stats Snapshot</span>
        <h3>{totals ? "Month-to-date lanes" : "No current-month rows"}</h3>
      </div>
      <dl className="home-mini-details">
        <MetricTile label="SAI" value={totals ? formatWhole(totals.soldAllstateItems) : "No data"} />
        <MetricTile label="Calls" value={totals ? formatWhole(totals.calls) : "No data"} />
        <MetricTile label="Quotes" value={totals ? formatWhole(totals.policyQuotes) : "No data"} />
        <MetricTile label="Households" value={totals ? formatWhole(totals.totalHouseholdsSold) : "No data"} />
      </dl>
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
              : planningProgress.label
          }
        />
        <MetricTile
          label="Needed / Workday"
          value={
            planningProgress.kind === "computed"
              ? formatDecimal(planningProgress.value.neededPerRemainingWorkday)
              : "Not computable"
          }
        />
      </dl>
      <Link className="home-text-link" href="/goals">
        Review Goals
      </Link>
    </article>
  );
}

function LeaderboardSnapshotCard({ focus }: { focus: ReturnType<typeof getFocus> }) {
  const { competition, currentRepStanding, podiumRows } = getActiveCompetitionStandingsModel();

  return (
    <article className="home-mini-card home-mini-card--secondary">
      <div className="home-card-heading--row">
        <div>
          <span className="home-section-kicker">Leaderboard Snapshot</span>
          <h3>{competition.name}</h3>
        </div>
        <span className="home-preview-pill">Preview</span>
      </div>
      <ol className="home-compact-leaderboard">
        {podiumRows.slice(0, 3).map((standing) => (
          <li key={standing.rep.id}>
            <strong>{standing.row.rankLabel}</strong>
            <span>{standing.rep.displayName}</span>
            <em>{standing.row.displayValue}</em>
          </li>
        ))}
      </ol>
      <p>
        Your place: {currentRepStanding?.row.rankLabel ?? "Unavailable"}. Not official and not used for focus.
      </p>
      <span className={`home-status-pill home-status-pill--${focus.tone}`}>Focus remains personal</span>
      <Link className="home-text-link" href="/leaderboard">
        Open Leaderboard
      </Link>
    </article>
  );
}

export function HomeActivityRepositoryStatus() {
  const now = useMemo(() => new Date(), []);
  const todayDate = getTodayDateValue(now);
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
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
  const monthRows = getMonthRows(progressModel);
  const privatePlanningProgress = resolveSaiPlanningTargetProgress({
    monthPeriod: progressModel.monthRollup?.period,
    monthRows,
    now,
    periodKey,
    targetValue,
  });
  const focus = getFocus({
    dailyPlans,
    goalProgress: progressModel.goalProgress,
    pyramidProgress: progressModel.pyramidProgress,
    todayRow,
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
      aria-label={`Home command center for ${currentRep.displayName}${team ? `, ${team.name}` : ""}`}
    >
      <CommandHeader
        goalProgress={progressModel.goalProgress}
        monthRows={monthRows}
        teamName={team?.name}
        todayRow={todayRow}
      />

      <MonthlySnapshotStrip goalProgress={progressModel.goalProgress} />

      <div className="home-feature-grid">
        <PyramidVisualCard
          dailyPlans={dailyPlans}
          focus={focus}
          pyramidProgress={progressModel.pyramidProgress}
          todayRow={todayRow}
        />
        <SaiTrendCard
          goalProgress={progressModel.goalProgress}
          monthRows={monthRows}
        />
      </div>

      <div className="home-secondary-grid">
        <ActivityStatusCard
          monthRows={monthRows}
          storageDetail={durableStorageStatus.detail}
          storageKind={durableStorageStatus.kind}
          todayRow={todayRow}
        />
        <StatsSnapshotCard monthRollup={progressModel.monthRollup} />
        <GoalsSnapshotCard
          planningProgress={privatePlanningProgress}
          targetValue={targetValue}
        />
        <LeaderboardSnapshotCard focus={focus} />
      </div>
    </section>
  );
}
