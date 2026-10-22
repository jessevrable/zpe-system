"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  resolveAuthenticatedPersonalRepContext,
  useAuthSession,
} from "../../auth";
import { useActivityRepository } from "../activity";
import {
  getActivityDisplayModeDetail,
  getActivityDisplayModeLabel,
} from "../activity/activity-display";
import type { DailyActivityGoal } from "../mvp-setup/types";
import { buildPersonalProgressModel } from "../stats/personal-progress";
import { useAgencyDateClock } from "../stats/agency-date-clock";
import { getPersonalValueLabel } from "../stats/activity-read-state";
import type { GoalProgressResult, PeriodMetricRollup } from "../stats/types";
import { usePrivatePlanningSession } from "./private-planning-session-state";

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

const noConfiguredDailyGoals: readonly DailyActivityGoal[] = [];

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

function formatTarget(value: number | undefined): string {
  return value === undefined ? "Not entered" : `${formatWhole(value)} SAI`;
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
      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">{progress.reason}</span>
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

function WhatItTakesCard({ progress }: { progress: GoalProgressResult }) {
  if (progress.kind === "protected") {
    const detail =
      progress.reason === "NO_DATA"
        ? "Not entered"
        : progress.reason === "NO_GOAL_CONFIGURED"
          ? "Target not configured"
          : progress.detail;

    return (
      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">{progress.reason}</span>
            <h3>What It Takes</h3>
          </div>
          <strong>{progress.label}</strong>
        </div>
        <p>{detail}</p>
      </article>
    );
  }

  return (
    <article className="august-card august-card--warning">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Default workdays</span>
          <h3>What It Takes</h3>
        </div>
        <strong>{progress.value.neededPerRemainingWorkday === undefined
          ? "No workdays remain"
          : formatDecimal(progress.value.neededPerRemainingWorkday)}</strong>
      </div>
      <dl className="august-detail-list">
        <div>
          <dt>Expected</dt>
          <dd>{formatDecimal(progress.value.expectedThroughToday)}</dd>
        </div>
        <div>
          <dt>Projected</dt>
          <dd>{formatDecimal(progress.value.projectedFinish)}</dd>
        </div>
        <div>
          <dt>Projection gap</dt>
          <dd>{formatSigned(progress.value.projectedGapOrSurplus)}</dd>
        </div>
        <div>
          <dt>Workdays</dt>
          <dd>
            {progress.value.workdays.elapsedWorkdays}/
            {progress.value.workdays.totalWorkdays} elapsed,{" "}
            {progress.value.workdays.remainingWorkdaysIncludingToday} remaining
          </dd>
        </div>
      </dl>
      <p>{progress.value.workdays.limitation}</p>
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
      <p>{monthRollup?.totals.kind === "protected"
        ? monthRollup.totals.detail
        : `Current-month Activity rows for ${repDisplayName} only.`}</p>
    </article>
  );
}

export function GoalsPanel() {
  const now = useAgencyDateClock();
  const { state } = useAuthSession();
  const personalRep = resolveAuthenticatedPersonalRepContext(state);
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const {
    officialBaselineValue,
    periodKey,
    setSessionTargetValue,
    targetValue,
  } = usePrivatePlanningSession();
  const currentRep = personalRep.kind === "resolved" ? personalRep.context.rep : undefined;
  const currentRepId = currentRep?.id;
  const rows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const progressModel = useMemo(
    () =>
      buildPersonalProgressModel({
        activityReadState: { kind: durableStorageStatus.kind },
        dailyGoals: noConfiguredDailyGoals,
        goal: undefined,
        now,
        privatePlanningTarget: { periodKey, targetValue },
        repId: currentRepId,
        rows,
      }),
    [currentRepId, durableStorageStatus.kind, now, periodKey, rows, targetValue],
  );
  const privatePlanningProgress = progressModel.privatePlanningProgress;
  const targetInputValue = targetValue === undefined ? "" : String(targetValue);

  function updatePrivateTarget(value: string) {
    setSessionTargetValue(value === "" ? undefined : Number(value));
  }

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
          <p className="section-heading__eyebrow">Goals</p>
          <h2 id="goals-panel-title">Official Goal and Private Plan</h2>
          <p className="section-heading__summary">
            Personal progress reads Activity rows for the signed-in rep. Official goals
            remain unavailable until an authoritative goal source is connected, while
            private planning stays session-only and separate from shared standings.
          </p>
        </div>

        <div className="activity-boundary-callout activity-product-note" role="note">
          <strong>{getActivityDisplayModeLabel()}</strong>
          <p>{getActivityDisplayModeDetail()}</p>
          <p>
            These Goals reads do not change official goals or feed Leaderboard,
            Competition, exports, or integrations.
          </p>
        </div>

        <div className="activity-context-grid">
          <article>
            <span>Official rep goal</span>
            <strong>Not configured</strong>
            <p>No source-backed official goal is available for this authenticated rep.</p>
          </article>
          <article>
            <span>Private target</span>
            <strong>{formatTarget(targetValue)}</strong>
            <p>
              Session-only adjustment. Not entered remains distinct from zero.
            </p>
          </article>
          <ActivityRowCountCard
            monthRollup={progressModel.monthRollup}
            repDisplayName={currentRep.displayName}
          />
        </div>

        <form
          className="private-planning-control"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="activity-form-field" htmlFor="private-planning-target">
            <span>Private monthly SAI target</span>
            <input
              id="private-planning-target"
              inputMode="numeric"
              min="0"
              onChange={(event) => updatePrivateTarget(event.currentTarget.value)}
              placeholder="Not entered"
              step="1"
              type="number"
              value={targetInputValue}
            />
          </label>
          <div className="private-planning-control__actions">
            <button
              className="activity-secondary-button"
              disabled={officialBaselineValue === undefined}
              onClick={() => setSessionTargetValue(officialBaselineValue)}
              type="button"
            >
              Official baseline unavailable
            </button>
            <button className="august-card__disabled" disabled type="button">
              Not saved
            </button>
          </div>
        </form>
      </section>

      <section className="august-section" aria-labelledby="goals-progress-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Computed display</p>
          <h2 id="goals-progress-title">Progress and What It Takes</h2>
          <p className="section-heading__summary">
            Official and private planning values stay separated while reusing the same
            protected-aware computation layer.
          </p>
        </div>
        <div className="august-grid">
          <ProgressCard
            eyebrow="Official goal"
            progress={progressModel.goalProgress}
            title="Official SAI Progress"
          />
          <ProgressCard
            eyebrow="Private planning"
            missingGoalDetail="Private target not entered"
            progress={privatePlanningProgress}
            title="Private Target Progress"
          />
          <WhatItTakesCard progress={privatePlanningProgress} />
        </div>
      </section>

      <section className="august-section" aria-labelledby="goals-pyramid-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Pyramid</p>
          <h2 id="goals-pyramid-title">Daily Goal Context</h2>
          <p className="section-heading__summary">
            Pyramid state is personal preview display only and does not define scoring,
            payout, official completion, or competition results.
          </p>
        </div>
        <div className="august-grid">
          <article
            className={`august-card ${
              progressModel.pyramidProgress.kind === "computed"
                ? "august-card--info"
                : "august-card--blocked"
            }`}
          >
            <div className="august-card__head">
              <div>
                <span className="august-card__eyebrow">
                  {progressModel.pyramidProgress.kind === "computed"
                    ? "Daily activity goals"
                    : progressModel.pyramidProgress.reason}
                </span>
                <h3>Pyramid Hit State</h3>
              </div>
              <strong>
                {progressModel.pyramidProgress.kind === "computed"
                  ? progressModel.pyramidProgress.value.hit
                    ? "Hit"
                    : "Not hit"
                  : progressModel.pyramidProgress.label}
              </strong>
            </div>
            {progressModel.pyramidProgress.kind === "computed" ? (
              <dl className="august-detail-list">
                <div>
                  <dt>Matched</dt>
                  <dd>
                    {progressModel.pyramidProgress.value.matchedGoals.length > 0
                      ? progressModel.pyramidProgress.value.matchedGoals.join(" / ")
                      : "None"}
                  </dd>
                </div>
                <div>
                  <dt>Evaluated</dt>
                  <dd>
                    {progressModel.pyramidProgress.value.evaluatedGoals.join(" / ")}
                  </dd>
                </div>
              </dl>
            ) : (
              <p>
                {progressModel.pyramidProgress.reason === "NO_DATA"
                  ? "Not entered"
                  : progressModel.pyramidProgress.reason === "NO_GOAL_CONFIGURED"
                    ? "Daily goals not configured"
                  : progressModel.pyramidProgress.detail}
              </p>
            )}
          </article>
          <article className="august-card august-card--info">
            <div className="august-card__head">
              <div>
                <span className="august-card__eyebrow">Authenticated context</span>
                <h3>Daily Goals</h3>
              </div>
              <strong>Not configured</strong>
            </div>
            <p>No source-backed daily goal profile is available for this authenticated rep.</p>
          </article>
        </div>
      </section>

      <section className="august-section" aria-labelledby="goals-considers-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">What this considers</p>
          <h2 id="goals-considers-title">Personal Planning Inputs</h2>
        </div>
        <div className="august-protected-list">
          <article>
            <span>Official</span>
            <p>Official goal context is not configured and is never synthesized by this page.</p>
          </article>
          <article>
            <span>Private</span>
            <p>
              Private target is held in React session state only, stays private by
              default, and is not shared to Leaderboard or Competition.
            </p>
          </article>
          <article>
            <span>No data</span>
            <p>No Activity row suppresses progress instead of becoming zero progress.</p>
          </article>
          <article>
            <span>Zero</span>
            <p>A typed target of 0 remains a real zero private target, not missing.</p>
          </article>
          <article>
            <span>Not used</span>
            <p>
              No Leaderboard, Competition, export, or integration feed.
            </p>
          </article>
          <article>
            <span>Cross-links</span>
            <p>
              <Link href="/">Home</Link>, <Link href="/activity">Activity</Link>,{" "}
              <Link href="/rep-stats">Rep Stats</Link>, and{" "}
              <Link href="/leaderboard">Leaderboard</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
