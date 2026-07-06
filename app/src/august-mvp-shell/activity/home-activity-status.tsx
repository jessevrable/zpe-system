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
import {
  type GoalProgressResult,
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

type HomeFocus = {
  body: string;
  title: string;
  tone: "safe" | "warning" | "blocked";
  value: string;
};

type DailyTargetMetric = Extract<
  DailyActivityGoal["metric"],
  "CALLS" | "TALK_TIME_MINUTES" | "POLICY_QUOTES" | "SOLD_POLICIES"
>;

type DailyTargetPlan = {
  currentValue: number | undefined;
  field: keyof ActivityRowValues;
  label: string;
  metric: DailyTargetMetric;
  remainingValue: number | undefined;
  targetValue: number | undefined;
  unitLabel?: string;
};

const dailyTargetOrder: readonly {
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

function formatPlanningTarget(value: number | undefined): string {
  return value === undefined ? "No private target" : `${formatWhole(value)} private SAI`;
}

function formatPaceLabel(gapOrSurplus: number): string {
  if (gapOrSurplus === 0) {
    return "On pace";
  }

  return gapOrSurplus > 0 ? "Ahead of pace" : "Behind pace";
}

function formatTargetValue(value: number | undefined, unitLabel?: string): string {
  if (value === undefined) {
    return "Not set";
  }

  return `${formatWhole(value)}${unitLabel ? ` ${unitLabel}` : ""}`;
}

function formatCurrentVsTarget(plan: DailyTargetPlan, hasTodayRow: boolean): string {
  if (!hasTodayRow) {
    return formatTargetValue(plan.targetValue, plan.unitLabel);
  }

  if (plan.currentValue === undefined) {
    return "Not entered";
  }

  if (plan.targetValue === undefined) {
    return `${formatWhole(plan.currentValue)}${plan.unitLabel ? ` ${plan.unitLabel}` : ""}`;
  }

  return `${formatWhole(plan.currentValue)} / ${formatWhole(plan.targetValue)}${
    plan.unitLabel ? ` ${plan.unitLabel}` : ""
  }`;
}

function formatRemainingTarget(plan: DailyTargetPlan, hasTodayRow: boolean): string {
  if (!hasTodayRow) {
    return "Target for today";
  }

  if (plan.targetValue === undefined || plan.currentValue === undefined) {
    return "Target not set";
  }

  const remainingValue = plan.remainingValue;

  if (remainingValue === undefined) {
    return "Target not set";
  }

  if (remainingValue <= 0) {
    return "Target met";
  }

  return `${formatWhole(remainingValue)}${plan.unitLabel ? ` ${plan.unitLabel}` : ""} left`;
}

function buildDailyTargetPlans({
  dailyGoals,
  todayRow,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  todayRow: ActivityOfficialRow | undefined;
}): readonly DailyTargetPlan[] {
  return dailyTargetOrder.map((config) => {
    const goal = dailyGoals.find((dailyGoal) => dailyGoal.metric === config.metric);
    const currentValue = todayRow?.values[config.field];
    const targetValue = goal?.targetValue;

    return {
      ...config,
      currentValue,
      targetValue,
      remainingValue:
        currentValue === undefined || targetValue === undefined
          ? undefined
          : Math.max(targetValue - currentValue, 0),
    };
  });
}

function resolveHomeFocus({
  goalProgress,
  hasTodayRow,
  pyramidProgress,
}: {
  goalProgress: GoalProgressResult;
  hasTodayRow: boolean;
  pyramidProgress: PersonalProgressModel["pyramidProgress"];
}): HomeFocus {
  if (!hasTodayRow) {
    return {
      body: "Start there so the rest of the day is easier to read.",
      title: "Enter today's activity",
      tone: "blocked",
      value: "Not entered",
    };
  }

  if (goalProgress.kind === "protected") {
    return {
      body: "Keep the day updated and use Stats when more detail is available.",
      title: "Keep the plan steady",
      tone: "blocked",
      value: goalProgress.label,
    };
  }

  if (goalProgress.value.gapOrSurplus < 0) {
    return {
      body: "Put the next push toward items today.",
      title: "Close the SAI pace gap",
      tone: "warning",
      value: formatSigned(goalProgress.value.gapOrSurplus),
    };
  }

  if (pyramidProgress.kind === "computed" && !pyramidProgress.value.hit) {
    return {
      body: "Keep the activity targets moving while the day is still open.",
      title: "Push activity today",
      tone: "warning",
      value: "In progress",
    };
  }

  return {
    body: "You are in a good spot. Keep the day clean and protect the pace.",
    title: "Keep the plan steady",
    tone: "safe",
    value: formatSigned(goalProgress.value.gapOrSurplus),
  };
}

function HomeHeroProgress({
  goalProgress,
  officialGoalTarget,
}: {
  goalProgress: GoalProgressResult;
  officialGoalTarget: number | undefined;
}) {
  if (goalProgress.kind === "protected") {
    return (
      <article className="home-command-hero home-command-hero--blocked">
        <div>
          <span className="august-card__eyebrow">Monthly SAI</span>
          <h2>Monthly SAI</h2>
          <strong>
            {goalProgress.reason === "NO_DATA" ? "Not entered yet" : goalProgress.label}
            {officialGoalTarget === undefined ? "" : ` / ${formatWhole(officialGoalTarget)}`}
          </strong>
          <p>Enter Activity to unlock pace, projected finish, and remaining workday needs.</p>
        </div>
        <div
          aria-label="Home SAI progress unavailable"
          aria-valuetext="Progress unavailable"
          className="rep-stats-progress home-command-hero__progress"
          role="progressbar"
        >
          <span style={{ width: "0%" }} />
        </div>
        <dl className="home-command-hero__metrics">
          <div>
            <dt>Remaining</dt>
            <dd>Needs Activity</dd>
          </div>
          <div>
            <dt>Needed / day</dt>
            <dd>Needs Activity</dd>
          </div>
          <div>
            <dt>Projected</dt>
            <dd>Needs Activity</dd>
          </div>
        </dl>
        <Link className="august-card__link" href="/rep-stats">
          Open Stats
        </Link>
      </article>
    );
  }

  const progress = goalProgress.value;
  const progressWidth = Math.max(
    0,
    Math.min(100, (progress.percentToGoal ?? 0) * 100),
  );

  return (
    <article className="home-command-hero">
      <div className="home-command-hero__main">
        <span className="august-card__eyebrow">Monthly SAI</span>
        <h2>{formatWhole(progress.actual)} / {formatWhole(progress.target)}</h2>
        <p>{formatPaceLabel(progress.gapOrSurplus)}: {formatSigned(progress.gapOrSurplus)} SAI vs pace.</p>
      </div>
      <div
        aria-label="Home SAI progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progressWidth}
        className="rep-stats-progress home-command-hero__progress"
        role="progressbar"
      >
        <span style={{ width: `${progressWidth}%` }} />
      </div>
      <dl className="home-command-hero__metrics">
        <div>
          <dt>Remaining</dt>
          <dd>{formatWhole(progress.remaining)}</dd>
        </div>
        <div>
          <dt>Needed / day</dt>
          <dd>{formatDecimal(progress.neededPerRemainingWorkday)}</dd>
        </div>
        <div>
          <dt>Projected</dt>
          <dd>{formatDecimal(progress.projectedFinish)}</dd>
        </div>
      </dl>
      <Link className="august-card__link" href="/rep-stats">
        Open Stats
      </Link>
    </article>
  );
}

function TodayPacePlanCard({
  dailyPlans,
  goalProgress,
  hasTodayRow,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  goalProgress: GoalProgressResult;
  hasTodayRow: boolean;
}) {
  const monthlyPace =
    goalProgress.kind === "computed" ? goalProgress.value : undefined;

  return (
    <article className="august-card august-card--safe home-pace-plan-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Today</span>
          <h3>Today&apos;s Pace Plan</h3>
        </div>
        <strong>
          {monthlyPace ? formatDecimal(monthlyPace.neededPerRemainingWorkday) : "Needs Activity"}
        </strong>
      </div>
      <div className="home-pace-plan-grid">
        <div className="home-pace-plan-group">
          <h4>Monthly Item Pace</h4>
          <dl className="august-detail-list">
            <div>
              <dt>Current SAI</dt>
              <dd>{monthlyPace ? formatWhole(monthlyPace.actual) : "Needs Activity"}</dd>
            </div>
            <div>
              <dt>Monthly Item Target</dt>
              <dd>
                {monthlyPace
                  ? formatWhole(monthlyPace.target)
                  : formatTargetValue(currentRepOfficialGoal?.targetValue)}
              </dd>
            </div>
            <div>
              <dt>Remaining SAI</dt>
              <dd>{monthlyPace ? formatWhole(monthlyPace.remaining) : "Needs Activity"}</dd>
            </div>
            <div>
              <dt>Needed/workday</dt>
              <dd>{monthlyPace ? formatDecimal(monthlyPace.neededPerRemainingWorkday) : "Not enough info"}</dd>
            </div>
            <div>
              <dt>Projected finish</dt>
              <dd>{monthlyPace ? formatDecimal(monthlyPace.projectedFinish) : "Not enough info"}</dd>
            </div>
            <div>
              <dt>Pace</dt>
              <dd>{monthlyPace ? formatPaceLabel(monthlyPace.gapOrSurplus) : goalProgress.label}</dd>
            </div>
          </dl>
        </div>
        <div className="home-pace-plan-group">
          <h4>Daily Targets</h4>
          <div className="home-daily-targets">
            {dailyPlans.map((plan) => (
              <div key={plan.metric}>
                <span>{plan.label}</span>
                <strong>{formatCurrentVsTarget(plan, hasTodayRow)}</strong>
                <small>{formatRemainingTarget(plan, hasTodayRow)}</small>
              </div>
            ))}
            <div>
              <span>SAI pace</span>
              <strong>
                {monthlyPace
                  ? `${formatDecimal(monthlyPace.neededPerRemainingWorkday)} needed/day`
                  : "Not enough info"}
              </strong>
              <small>Monthly pace value</small>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ActivitySnapshotCard({
  monthRows,
  todayRowSaved,
}: {
  monthRows: number;
  todayRowSaved: boolean;
}) {
  return (
    <article className={`august-card ${todayRowSaved ? "august-card--safe" : "august-card--warning"} home-snapshot-card`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Today&apos;s Activity</span>
          <h3>{todayRowSaved ? "Activity entered" : "Activity needed"}</h3>
        </div>
        <strong>{todayRowSaved ? "Updated" : "Not entered"}</strong>
      </div>
      <p>
        {todayRowSaved
          ? `${monthRows} saved row${monthRows === 1 ? "" : "s"} this month.`
          : "Enter today before reading pace as complete."}
      </p>
      <Link className="august-card__link" href="/activity">
        Open Activity
      </Link>
    </article>
  );
}

function FocusCard({ focus }: { focus: HomeFocus }) {
  return (
    <article className={`august-card august-card--${focus.tone} home-focus-card`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Focus for Today</span>
          <h3>{focus.title}</h3>
        </div>
        <strong>{focus.value}</strong>
      </div>
      <p>{focus.body}</p>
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
  const tone = planningProgress.kind === "computed" ? "warning" : "blocked";

  return (
    <article className={`august-card august-card--${tone}`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Goals</span>
          <h3>Private Target</h3>
        </div>
        <strong>{formatPlanningTarget(targetValue)}</strong>
      </div>
      {planningProgress.kind === "computed" ? (
        <dl className="august-detail-list">
          <div>
            <dt>Private gap</dt>
            <dd>{formatSigned(planningProgress.value.gapOrSurplus)}</dd>
          </div>
          <div>
            <dt>Needed/workday</dt>
            <dd>{formatDecimal(planningProgress.value.neededPerRemainingWorkday)}</dd>
          </div>
          <div>
            <dt>Projected gap</dt>
            <dd>{formatSigned(planningProgress.value.projectedGapOrSurplus)}</dd>
          </div>
        </dl>
      ) : (
        <p>{planningProgress.detail}</p>
      )}
      <Link className="august-card__link" href="/goals">
        Review Goals
      </Link>
    </article>
  );
}

function StatsSnapshotCard({ goalProgress }: { goalProgress: GoalProgressResult }) {
  return (
    <article className="august-card august-card--info home-snapshot-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Stats</span>
          <h3>Pace Snapshot</h3>
        </div>
        <strong>
          {goalProgress.kind === "computed"
            ? formatPaceLabel(goalProgress.value.gapOrSurplus)
            : goalProgress.label}
        </strong>
      </div>
      {goalProgress.kind === "computed" ? (
        <dl className="august-detail-list">
          <div>
            <dt>Projected</dt>
            <dd>{formatDecimal(goalProgress.value.projectedFinish)}</dd>
          </div>
          <div>
            <dt>Needed/day</dt>
            <dd>{formatDecimal(goalProgress.value.neededPerRemainingWorkday)}</dd>
          </div>
        </dl>
      ) : (
        <p>Open Stats after Activity is entered for the deeper pace view.</p>
      )}
      <Link className="august-card__link" href="/rep-stats">
        Open Stats
      </Link>
    </article>
  );
}

function CompactLeaderboardPreview() {
  const model = getActiveCompetitionStandingsModel();
  const { competition, currentRepStanding } = model;

  return (
    <article className="august-card august-card--info home-leaderboard-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Leaderboard Snapshot</span>
          <h3>{competition.name}</h3>
        </div>
        <strong>{currentRepStanding?.row.rankLabel ?? "Unavailable"}</strong>
      </div>
      <p>
        {currentRepStanding
          ? `${currentRepStanding.row.displayValue}.`
          : "No eligible current-rep standing resolved."}
      </p>
      <Link className="august-card__link" href="/leaderboard">
        Open Leaderboard
      </Link>
    </article>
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
    monthRows: progressModel.monthRollup?.rows ?? [],
    now,
    periodKey,
    targetValue,
  });
  const focus = resolveHomeFocus({
    goalProgress: progressModel.goalProgress,
    hasTodayRow: Boolean(todayRow),
    pyramidProgress: progressModel.pyramidProgress,
  });
  const team = currentRep ? getTeamForRep(currentRep) : undefined;
  const monthRows = progressModel.monthRollup?.rows.length ?? 0;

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
    <>
      <section
        className="august-section home-rep-panel home-command-center"
        aria-labelledby="home-computed-title"
      >
        <div className="section-heading">
          <p className="section-heading__eyebrow">{currentRep.displayName}{team ? ` / ${team.name}` : ""}</p>
          <h2 id="home-computed-title">Daily Command Center</h2>
          <p className="section-heading__summary">
            Start with Monthly SAI, today&apos;s pace plan, and one clear push.
          </p>
        </div>

        <div className="home-command-layout">
          <HomeHeroProgress
            goalProgress={progressModel.goalProgress}
            officialGoalTarget={currentRepOfficialGoal?.targetValue}
          />
          <TodayPacePlanCard
            dailyPlans={dailyPlans}
            goalProgress={progressModel.goalProgress}
            hasTodayRow={Boolean(todayRow)}
          />
        </div>

        <div className="home-priority-grid">
          <ActivitySnapshotCard monthRows={monthRows} todayRowSaved={Boolean(todayRow)} />
          <FocusCard focus={focus} />
          <StatsSnapshotCard goalProgress={progressModel.goalProgress} />
          <PrivatePlanningCard
            planningProgress={privatePlanningProgress}
            targetValue={targetValue}
          />
          <CompactLeaderboardPreview />
        </div>
      </section>
    </>
  );
}
