"use client";

import Link from "next/link";
import { useMemo } from "react";
import { usePrivatePlanningSession } from "../goals";
import { getActiveCompetitionStandingsModel } from "../leaderboard";
import {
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

function formatPlanningTarget(value: number | undefined): string {
  return value === undefined ? "No private target" : `${formatWhole(value)} private SAI`;
}

function formatPaceLabel(gapOrSurplus: number): string {
  if (gapOrSurplus === 0) {
    return "On pace";
  }

  return gapOrSurplus > 0 ? "Ahead of pace" : "Behind pace";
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
      body: "Start with today. Once Activity is entered, Home can make the rest of the day easier to read.",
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
      detail: "The focus card waits when pace cannot be computed safely.",
      title: "Needs more information",
      tone: "blocked",
      value: goalProgress.label,
    };
  }

  if (goalProgress.value.gapOrSurplus < 0) {
    return {
      body: "Put the next action toward SAI. The month is still workable if today gets a clean entry.",
      category: "BEHIND_PACE",
      detail: "Uses current-month Activity, official SAI goal, and default workdays.",
      title: "Close the SAI pace gap",
      tone: "warning",
      value: formatSigned(goalProgress.value.gapOrSurplus),
    };
  }

  if (pyramidProgress.kind === "computed" && !pyramidProgress.value.hit) {
    return {
      body: "Today has Activity. Add enough activity quality to make the daily pyramid visible.",
      category: "PYRAMID_MOMENTUM",
      detail: "Uses same-day Activity and supported daily activity goals.",
      title: "Build pyramid momentum",
      tone: "warning",
      value: "Not hit",
    };
  }

  return {
    body: "You are in a good spot. Keep the day clean and protect the pace you already have.",
    category: "AHEAD_OF_PACE",
    detail: "No peer, rank, or manager-assignment signal is used.",
    title: "Keep the plan steady",
    tone: "safe",
    value: formatSigned(goalProgress.value.gapOrSurplus),
  };
}

function HomeHeroProgress({
  goalProgress,
}: {
  goalProgress: GoalProgressResult;
}) {
  if (goalProgress.kind === "protected") {
    return (
      <article className="home-command-hero home-command-hero--blocked">
        <div>
          <span className="august-card__eyebrow">{goalProgress.reason}</span>
          <h2>Monthly SAI</h2>
          <strong>{goalProgress.label}</strong>
          <p>{goalProgress.detail}</p>
        </div>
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
    </article>
  );
}

function TodayCard({
  monthRows,
  todayRowSaved,
}: {
  monthRows: number;
  todayRowSaved: boolean;
}) {
  return (
    <article className={`august-card ${todayRowSaved ? "august-card--safe" : "august-card--warning"} home-today-card`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Today</span>
          <h3>{todayRowSaved ? "Activity entered" : "Activity needed"}</h3>
        </div>
        <strong>{todayRowSaved ? "Updated" : "Not entered"}</strong>
      </div>
      <p>
        {todayRowSaved
          ? `${monthRows} month row${monthRows === 1 ? "" : "s"} saved for this personal view.`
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
          <span className="august-card__eyebrow">{focus.category}</span>
          <h3>{focus.title}</h3>
        </div>
        <strong>{focus.value}</strong>
      </div>
      <p>{focus.body}</p>
      <small>{focus.detail}</small>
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

function CompactLeaderboardPreview() {
  const model = getActiveCompetitionStandingsModel();
  const { competition, currentRepStanding } = model;

  return (
    <article className="august-card august-card--info home-leaderboard-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Leaderboard</span>
          <h3>{competition.name}</h3>
        </div>
        <strong>{currentRepStanding?.row.rankLabel ?? "Unavailable"}</strong>
      </div>
      <p>
        {currentRepStanding
          ? `${currentRepStanding.row.displayValue}. Shallow active-competition context only.`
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
            Start with monthly SAI, today&apos;s Activity status, and one focus.
          </p>
        </div>

        <div className="home-command-layout">
          <HomeHeroProgress goalProgress={progressModel.goalProgress} />
          <TodayCard monthRows={monthRows} todayRowSaved={Boolean(todayRow)} />
        </div>

        <div className="home-priority-grid">
          <FocusCard focus={focus} />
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
