"use client";

import {
  resolveAuthenticatedPersonalRepContext,
  useAuthSession,
} from "../../auth";
import { useActivityRepository } from "../activity";
import { buildPersonalProgressModel } from "../stats/personal-progress";
import { useAgencyDateClock } from "../stats/agency-date-clock";
import { getPersonalValueLabel } from "../stats/activity-read-state";
import type { GoalProgressResult, PeriodMetricRollup } from "../stats/types";
import { PrivateScenarioPanel } from "./private-scenario-panel";
import { guardOwnOfficialGoalResult, OwnOfficialGoalReadNotice, useOwnOfficialGoal } from "../../official-goals";

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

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

function formatPercent(progress: GoalProgressResult): string {
  if (progress.kind === "protected") {
    return progress.label;
  }

  if (progress.value.percentToGoal === undefined) {
    return "NA";
  }

  return `${formatDecimal(progress.value.percentToGoal * 100)}%`;
}

export function ProgressCard({
  eyebrow,
  missingGoalDetail = "Official goal not configured",
  progress,
  title,
}: {
  eyebrow: string;
  missingGoalDetail?: string;
  progress: GoalProgressResult;
  title: string;
}) {
  if (progress.kind === "protected") {
    const detail =
      progress.reason === "NO_DATA"
        ? "Not entered"
        : progress.reason === "NO_GOAL_CONFIGURED"
          ? missingGoalDetail
          : progress.detail;

    return (
      <article className={`august-card ${progress.reason === "NO_DATA" || progress.reason === "NO_GOAL_CONFIGURED" ? "august-card--info" : "august-card--blocked"}`}>
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">{eyebrow}</span>
            <h3>{title}</h3>
          </div>
          <strong>{progress.label}</strong>
        </div>
        <p>{detail}</p>
      </article>
    );
  }

  const progressWidth = Math.max(
    0,
    Math.min(100, (progress.value.percentToGoal ?? 0) * 100),
  );

  return (
    <article className="august-card august-card--safe rep-stats-goal-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">{eyebrow}</span>
          <h3>{title}</h3>
        </div>
        <strong>{formatPercent(progress)}</strong>
      </div>
      <div
        aria-label={`${title} progress`}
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
          <dd>{formatWhole(progress.value.actual)}</dd>
        </div>
        <div>
          <dt>Target</dt>
          <dd>{formatWhole(progress.value.target)}</dd>
        </div>
        <div>
          <dt>Remaining</dt>
          <dd>{formatWhole(progress.value.remaining)}</dd>
        </div>
        <div>
          <dt>Gap/surplus</dt>
          <dd>{formatSigned(progress.value.gapOrSurplus)}</dd>
        </div>
      </dl>
      <p>{progress.detail}</p>
    </article>
  );
}

export function ActivityRowCountCard({
  monthRollup,
  repDisplayName,
}: {
  monthRollup: PeriodMetricRollup | undefined;
  repDisplayName: string;
}) {
  return (
    <article>
      <span>Activity rows</span>
      <strong>{monthRollup?.totals.kind === "computed"
        ? monthRollup.rows.length
        : monthRollup ? getPersonalValueLabel(monthRollup.totals) : "Unavailable"}</strong>
      {monthRollup?.totals.kind === "computed"
        ? <p>Current-month saved Activity for {repDisplayName} only.</p>
        : monthRollup?.totals.kind === "protected" && monthRollup.totals.reason !== "NO_DATA"
          ? <p>{monthRollup.totals.detail}</p> : null}
    </article>
  );
}

export function GoalsPanel() {
  const now = useAgencyDateClock();
  const { state } = useAuthSession();
  const personalRep = resolveAuthenticatedPersonalRepContext(state);
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const currentRep = personalRep.kind === "resolved" ? personalRep.context.rep : undefined;
  const currentRepId = currentRep?.id;
  const { state: goalState, officialGoal, goal: resolvedGoal, dailyGoals } = useOwnOfficialGoal();
  const rows = currentRepId ? listActivityRowsForRep(currentRepId) : [];
  const progressModel = buildPersonalProgressModel({
        activityReadState: { kind: durableStorageStatus.kind },
        dailyGoals,
        goal: resolvedGoal,
        now,
        repId: currentRepId,
        rows,
      });
  const pyramidProgress = guardOwnOfficialGoalResult(goalState, progressModel.pyramidProgress);

  if (!currentRep) {
    return (
      <section className="august-section" aria-labelledby="goals-panel-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Goals computed display</p>
          <h2 id="goals-panel-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Goals is protected because the authenticated personal rep context did not resolve.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="august-section goals-panel" aria-labelledby="goals-panel-title">
        <div className="section-heading">
          <h2 id="goals-panel-title">Official monthly goal</h2>
          <p className="section-heading__summary">
            Your official monthly Sold Allstate Items goal.
          </p>
        </div>

        <div className="goals-context-strip">
          <div>
            <span>Official rep goal</span>
            <strong>{goalState.kind === "loading" ? "Loading" : goalState.kind !== "available" ? "Unavailable" :
              officialGoal?.monthlyItems == null ? "Not configured" : `${officialGoal.monthlyItems} SAI`}</strong>
            {officialGoal?.positionName ? <small>{officialGoal.positionName}</small> : null}
          </div>
          <ActivityRowCountCard
            monthRollup={progressModel.monthRollup}
            repDisplayName={currentRep.displayName}
          />
        </div>
        <OwnOfficialGoalReadNotice />

      </section>

      {resolvedGoal ? <section className="august-section" aria-labelledby="official-progress-title">
        <div className="section-heading"><h2 id="official-progress-title">Official monthly progress</h2></div>
        <div className="august-grid"><ProgressCard
          eyebrow="Official goal" progress={guardOwnOfficialGoalResult(goalState, progressModel.goalProgress)} title="Official SAI Progress" />
        </div>
      </section> : null}

      <PrivateScenarioPanel
        officialMonthlyItems={goalState.kind === "available" ? officialGoal?.monthlyItems ?? null : undefined}
        scopeKey={`${state.kind === "authenticated" ? `${state.context.user.agencyId}:${state.context.user.id}` : "protected"}:${currentRep.id}`}
      />

      <section className="august-section" aria-labelledby="goals-pyramid-title">
        <div className="section-heading">
          <h2 id="goals-pyramid-title">Daily goals</h2>
        </div>
        <div className="august-grid">
          <article
            className={`august-card ${
              pyramidProgress.kind === "computed"
                ? "august-card--info"
                : pyramidProgress.reason === "NO_GOAL_CONFIGURED" || pyramidProgress.reason === "NO_DATA"
                  ? "august-card--info" : "august-card--blocked"
            }`}
          >
            <div className="august-card__head">
              <div>
                <h3>Today&apos;s result</h3>
              </div>
              <strong>
                {pyramidProgress.kind === "computed"
                  ? pyramidProgress.value.hit
                    ? "Hit"
                    : "Not hit"
                  : pyramidProgress.label}
              </strong>
            </div>
            {pyramidProgress.kind === "computed" ? (
              <dl className="august-detail-list">
                <div>
                  <dt>Matched</dt>
                  <dd>
                    {pyramidProgress.value.matchedGoals.length > 0
                      ? pyramidProgress.value.matchedGoals.join(" / ")
                      : "None"}
                  </dd>
                </div>
                <div>
                  <dt>Evaluated</dt>
                  <dd>
                    {pyramidProgress.value.evaluatedGoals.join(" / ")}
                  </dd>
                </div>
              </dl>
            ) : (
              <p>
                {pyramidProgress.reason === "NO_DATA"
                  ? "Not entered"
                  : pyramidProgress.reason === "NO_GOAL_CONFIGURED"
                    ? "Daily goals not configured"
                  : pyramidProgress.detail}
              </p>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
