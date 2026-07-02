"use client";

import Link from "next/link";
import { useMemo } from "react";
import { usePrivatePlanningSession } from "../goals";
import {
  currentPrivatePlanningTarget,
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
  PERSONAL_REP_STATS_BOUNDARY,
  type GoalProgressResult,
} from "../stats/types";
import { useActivityRepository } from "./activity-repository";
import { APP_LOCAL_PERSONAL_READ_BOUNDARY } from "./types";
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
  category: string;
  detail: string;
  title: string;
  tone: "safe" | "warning" | "blocked";
  value: string;
};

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

function formatPercent(goalProgress: GoalProgressResult): string {
  if (goalProgress.kind === "protected") {
    return goalProgress.label;
  }

  if (goalProgress.value.percentToGoal === undefined) {
    return "Not computable";
  }

  return `${formatDecimal(goalProgress.value.percentToGoal * 100)}%`;
}

function formatPlanningTarget(value: number | undefined): string {
  return value === undefined ? "No private target" : `${formatWhole(value)} private SAI`;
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
      body:
        "Stage an explicit Activity row for today before treating same-day state as progress.",
      category: "NOT_ENOUGH_INFORMATION",
      detail: "Missing same-day Activity is not zero activity.",
      title: "Enter today's Activity row",
      tone: "blocked",
      value: "No local row",
    };
  }

  if (goalProgress.kind === "protected") {
    return {
      body: goalProgress.detail,
      category: goalProgress.reason,
      detail:
        "The focus card waits when pace cannot be computed safely.",
      title: "Needs more information",
      tone: "blocked",
      value: goalProgress.label,
    };
  }

  if (goalProgress.value.gapOrSurplus < 0) {
    return {
      body:
        "Current-month SAI is behind the default-workday pace for the official setup goal.",
      category: "BEHIND_PACE",
      detail:
        "Considers current-month Activity rows, official SAI goal, and default Monday-Friday workdays only.",
      title: "Close the SAI pace gap",
      tone: "warning",
      value: formatSigned(goalProgress.value.gapOrSurplus),
    };
  }

  if (pyramidProgress.kind === "computed" && !pyramidProgress.value.hit) {
    return {
      body:
        "Today has Activity, but the supported daily activity goals have not been met yet.",
      category: "PYRAMID_MOMENTUM",
      detail:
        "Considers same-day Activity and setup-supported daily activity goals only.",
      title: "Build pyramid momentum",
      tone: "warning",
      value: "Not hit",
    };
  }

  return {
    body:
      "Current-month SAI is at or ahead of default-workday pace for the official setup goal.",
    category: "AHEAD_OF_PACE",
    detail:
      "No peer comparison, Leaderboard advancement, ranking, or assignment signal is used.",
    title: "Keep the plan steady",
    tone: "safe",
    value: formatSigned(goalProgress.value.gapOrSurplus),
  };
}

function GoalProgressCard({
  goalProgress,
}: {
  goalProgress: GoalProgressResult;
}) {
  if (goalProgress.kind === "protected") {
    return (
      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">{goalProgress.reason}</span>
            <h3>Monthly SAI Progress</h3>
          </div>
          <strong>{goalProgress.label}</strong>
        </div>
        <p>{goalProgress.detail}</p>
      </article>
    );
  }

  const progress = goalProgress.value;
  const progressWidth = Math.max(
    0,
    Math.min(100, (progress.percentToGoal ?? 0) * 100),
  );

  return (
    <article className="august-card august-card--safe rep-stats-goal-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Official goal context</span>
          <h3>Monthly SAI Progress</h3>
        </div>
        <strong>{formatPercent(goalProgress)}</strong>
      </div>
      <div
        aria-label="Home SAI progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progressWidth}
        className="rep-stats-progress"
        role="progressbar"
      >
        <span style={{ width: `${progressWidth}%` }} />
      </div>
      <dl className="august-detail-list">
        <div>
          <dt>Current SAI</dt>
          <dd>{formatWhole(progress.actual)}</dd>
        </div>
        <div>
          <dt>Official goal</dt>
          <dd>{formatWhole(progress.target)}</dd>
        </div>
        <div>
          <dt>Gap/surplus</dt>
          <dd>{formatSigned(progress.gapOrSurplus)}</dd>
        </div>
        <div>
          <dt>Needed/workday</dt>
          <dd>{formatDecimal(progress.neededPerRemainingWorkday)}</dd>
        </div>
      </dl>
      <p>{goalProgress.detail}</p>
    </article>
  );
}

function FocusCard({ focus }: { focus: HomeFocus }) {
  return (
    <article className={`august-card august-card--${focus.tone} home-focus-card`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">{focus.category}</span>
          <h3>{focus.title}</h3>
        </div>
        <strong>{focus.value}</strong>
      </div>
      <p>{focus.body}</p>
      <dl className="august-detail-list">
        <div>
          <dt>Considers</dt>
          <dd>{focus.detail}</dd>
        </div>
        <div>
          <dt>Does not use</dt>
          <dd>Leaderboard rank, peer comparison, or manager assignment.</dd>
        </div>
      </dl>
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
          <span className="august-card__eyebrow">Rep-only planning</span>
          <h3>Private Target Context</h3>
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
        Adjust in Goals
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
        className="august-section home-rep-panel"
        aria-labelledby="home-computed-title"
      >
        <div className="section-heading">
          <p className="section-heading__eyebrow">Rep Home</p>
          <h2 id="home-computed-title">Today&apos;s Operating Snapshot</h2>
          <p className="section-heading__summary">
            Home uses your preview Activity rows and personal progress context. The
            view is private to this session and does not feed shared standings.
          </p>
        </div>

        <div className="activity-boundary-callout activity-product-note" role="note">
          <strong>Preview note</strong>
          <p>{PERSONAL_REP_STATS_BOUNDARY}</p>
          <p>{APP_LOCAL_PERSONAL_READ_BOUNDARY}</p>
        </div>

        <div className="activity-context-grid">
          <article>
            <span>Current rep</span>
            <strong>{currentRep.displayName}</strong>
            <p>{team ? team.name : "No team context resolved"}</p>
          </article>
          <article>
            <span>Activity feed</span>
            <strong>{monthRows} month row{monthRows === 1 ? "" : "s"}</strong>
            <p>
              Today is {todayRow ? "saved in this session" : "missing"}; missing
              same-day state is not zero.
            </p>
          </article>
          <article>
            <span>Leaderboard</span>
            <strong>Not connected</strong>
            <p>Preview Activity can feed personal Home, Goals, and Rep Stats only.</p>
          </article>
        </div>
      </section>

      <section className="august-section" aria-labelledby="home-progress-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Computed display</p>
          <h2 id="home-progress-title">SAI Progress, Focus, and Private Plan</h2>
          <p className="section-heading__summary">
            Pace and what-it-takes values appear only when the helper can preserve
            no-data, no-goal, and not-computable states safely.
          </p>
        </div>
        <div className="august-grid">
          <GoalProgressCard goalProgress={progressModel.goalProgress} />
          <FocusCard focus={focus} />
          <PrivatePlanningCard
            planningProgress={privatePlanningProgress}
            targetValue={targetValue}
          />
        </div>
      </section>

      <section className="august-section" aria-labelledby="home-considers-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">What this considers</p>
          <h2 id="home-considers-title">Personal Inputs Only</h2>
        </div>
        <div className="august-protected-list">
          <article>
            <span>Activity</span>
            <p>
              Saved Activity rows for {currentRep.displayName}; no row remains no data.
            </p>
          </article>
          <article>
            <span>Official goal</span>
            <p>
              {currentRepOfficialGoal
                ? `${formatWhole(currentRepOfficialGoal.targetValue)} SAI setup goal`
                : "Unresolved official goal"}
            </p>
          </article>
          <article>
            <span>Private plan</span>
            <p>
              {currentPrivatePlanningTarget
                ? "Seed target plus session-only adjustments, private by default."
                : "No seed private target; missing remains distinct from zero."}
            </p>
          </article>
          <article>
            <span>Workdays</span>
            <p>
              Default Monday-Friday workdays only; holidays and OOO are not connected in this preview.
            </p>
          </article>
          <article>
            <span>Leaderboard</span>
            <p>
              Linked for navigation only; preview Activity rows do not feed scoring,
              rank, or standings.
            </p>
          </article>
          <article>
            <span>Cross-links</span>
            <p>
              <Link href="/activity">Activity</Link>, <Link href="/goals">Goals</Link>,{" "}
              <Link href="/rep-stats">Rep Stats</Link>, and{" "}
              <Link href="/leaderboard">Leaderboard</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
