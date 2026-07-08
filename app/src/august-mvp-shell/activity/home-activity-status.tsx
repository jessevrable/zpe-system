"use client";

import Link from "next/link";
import { useMemo } from "react";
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
        <span className="home-section-kicker">Rep Command Center</span>
        <h2>{currentRep?.displayName ?? "Current rep"}</h2>
        <p>
          {teamName ? `${teamName}. ` : ""}
          Monthly SAI, today&apos;s execution, and the fastest path to deeper work.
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
  label,
  note,
  tone = "neutral",
  value,
}: {
  label: string;
  note?: string;
  tone?: Tone;
  value: string;
}) {
  return (
    <div className={`home-metric-tile home-metric-tile--${tone}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
      {note ? <span>{note}</span> : null}
    </div>
  );
}

function MonthlyMomentumCard({ goalProgress }: { goalProgress: GoalProgressResult }) {
  if (goalProgress.kind === "protected") {
    return (
      <article className="home-command-card home-command-card--primary home-command-card--action">
        <div className="home-card-heading">
          <span className="home-section-kicker">Monthly Momentum</span>
          <h2>{goalProgress.label}</h2>
          <p>{goalProgress.detail}</p>
        </div>
        <dl className="home-metric-grid home-metric-grid--two">
          <MetricTile label="Current SAI" tone="action" value="Missing data" />
          <MetricTile label="Target" tone="neutral" value="Protected" />
          <MetricTile label="Needed / Workday" tone="action" value="Not computable" />
          <MetricTile label="Projected Finish" tone="action" value="Not computable" />
        </dl>
        <Link className="home-button-link" href="/activity">
          Enter Activity
        </Link>
      </article>
    );
  }

  const progress = goalProgress.value;
  const percentToGoal = progress.percentToGoal ?? 0;
  const paceTone = getPaceTone(goalProgress);

  return (
    <article className={`home-command-card home-command-card--primary home-command-card--${paceTone}`}>
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">Monthly Momentum</span>
          <h2>{getPaceLabel(goalProgress)}</h2>
          <p>{progress.workdays.limitation}</p>
        </div>
        <div
          aria-label="Monthly SAI progress"
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.min(100, Math.max(0, percentToGoal * 100))}
          className="home-pace-ring"
          role="progressbar"
          style={{
            background: `conic-gradient(#158f80 ${Math.min(100, Math.max(0, percentToGoal * 100))}%, #e3edf1 0)`,
          }}
        >
          <span>{formatPercent(percentToGoal)}</span>
        </div>
      </div>
      <dl className="home-metric-grid">
        <MetricTile label="Current SAI" tone="healthy" value={formatWhole(progress.actual)} />
        <MetricTile label="Monthly Target" value={formatWhole(progress.target)} />
        <MetricTile label="Progress" tone="healthy" value={formatPercent(percentToGoal)} />
        <MetricTile label="Pace" tone={paceTone} value={formatSigned(progress.gapOrSurplus, " SAI")} />
        <MetricTile label="Remaining SAI" tone={progress.remaining > 0 ? "action" : "healthy"} value={formatWhole(progress.remaining)} />
        <MetricTile label="Needed / Workday" tone={progress.remaining > 0 ? "action" : "healthy"} value={formatDecimal(progress.neededPerRemainingWorkday)} />
        <MetricTile label="Projected Finish" value={formatDecimal(progress.projectedFinish)} />
        <MetricTile label="Projected Gap" tone={progress.projectedGapOrSurplus < 0 ? "caution" : "healthy"} value={formatSigned(progress.projectedGapOrSurplus, " SAI")} />
      </dl>
    </article>
  );
}

function TodayExecutionCard({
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

  return (
    <article className={`home-command-card home-command-card--primary home-command-card--${focus.tone}`}>
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">Today&apos;s Execution</span>
          <h2>{todayRow ? "Activity entered" : "No Activity entered"}</h2>
          <p>{focus.detail}</p>
        </div>
        <Link className="home-button-link" href="/activity">
          Update Activity
        </Link>
      </div>
      <dl className="home-metric-grid">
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
        <span>Next action</span>
        <strong>{focus.title}</strong>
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

function FocusCard({ focus }: { focus: ReturnType<typeof getFocus> }) {
  return (
    <article className={`home-mini-card home-mini-card--${focus.tone}`}>
      <div>
        <span className="home-section-kicker">Focus for Today</span>
        <h3>{focus.title}</h3>
      </div>
      <p>{focus.detail}</p>
      <span className={`home-status-pill home-status-pill--${focus.tone}`}>Guidance only</span>
    </article>
  );
}

function StatsSnapshotCard({ monthRollup }: { monthRollup: PeriodMetricRollup | undefined }) {
  const totals = monthRollup?.totals.kind === "computed" ? monthRollup.totals.value : undefined;

  return (
    <article className="home-mini-card home-mini-card--neutral">
      <div>
        <span className="home-section-kicker">Stats Snapshot</span>
        <h3>Month-to-date lanes</h3>
      </div>
      <dl className="home-mini-details">
        <MetricTile label="Calls" value={totals ? formatWhole(totals.calls) : "No data"} />
        <MetricTile label="Quotes" value={totals ? formatWhole(totals.policyQuotes) : "No data"} />
        <MetricTile label="Policies" value={totals ? formatWhole(totals.soldPolicies) : "No data"} />
        <MetricTile label="Talk Time" value={totals ? `${formatWhole(totals.talkTimeMinutes)} min` : "No data"} />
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
  return (
    <article className="home-mini-card home-mini-card--secondary">
      <div>
        <span className="home-section-kicker">Goals Snapshot</span>
        <h3>{getPlanningLabel(targetValue)}</h3>
      </div>
      <dl className="home-mini-details">
        <MetricTile
          label="Private Gap"
          tone={planningProgress.kind === "computed" && planningProgress.value.gapOrSurplus >= 0 ? "healthy" : "caution"}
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

function LeaderboardSnapshotCard() {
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

      <div className="home-command-zone">
        <MonthlyMomentumCard goalProgress={progressModel.goalProgress} />
        <TodayExecutionCard
          dailyPlans={dailyPlans}
          focus={focus}
          pyramidProgress={progressModel.pyramidProgress}
          todayRow={todayRow}
        />
      </div>

      <div className="home-secondary-grid">
        <ActivityStatusCard
          monthRows={monthRows}
          storageDetail={durableStorageStatus.detail}
          storageKind={durableStorageStatus.kind}
          todayRow={todayRow}
        />
        <FocusCard focus={focus} />
        <StatsSnapshotCard monthRollup={progressModel.monthRollup} />
        <GoalsSnapshotCard
          planningProgress={privatePlanningProgress}
          targetValue={targetValue}
        />
        <LeaderboardSnapshotCard />
      </div>
    </section>
  );
}
