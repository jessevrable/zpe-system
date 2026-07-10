"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useActivityRepository } from "../activity";
import {
  getActivityDisplayModeDetail,
  getActivityDisplayModeLabel,
} from "../activity/activity-display";
import {
  currentRep,
  currentRepOfficialGoal,
  formatAgencyGoal,
  formatDailyGoals,
  setupData,
} from "../mvp-setup";
import { resolveSaiPlanningTargetProgress } from "../stats/goal-progress";
import { buildPersonalProgressModel } from "../stats/personal-progress";
import type { GoalProgressResult } from "../stats/types";
import { usePrivatePlanningSession } from "./private-planning-session-state";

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

function formatTarget(value: number | undefined): string {
  return value === undefined ? "Not entered" : `${formatWhole(value)} SAI`;
}

function ProgressCard({
  eyebrow,
  progress,
  title,
}: {
  eyebrow: string;
  progress: GoalProgressResult;
  title: string;
}) {
  if (progress.kind === "protected") {
    const detail =
      progress.reason === "NO_DATA"
        ? "Not entered"
        : progress.reason === "NO_GOAL_CONFIGURED"
          ? "Not entered"
          : "Protected";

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
      progress.reason === "NO_DATA" || progress.reason === "NO_GOAL_CONFIGURED"
        ? "Not entered"
        : "Protected";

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
        <strong>{formatDecimal(progress.value.neededPerRemainingWorkday)}</strong>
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

export function GoalsPanel() {
  const now = useMemo(() => new Date(), []);
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const {
    officialBaselineValue,
    periodKey,
    seedTargetValue,
    setSessionTargetValue,
    targetValue,
  } = usePrivatePlanningSession();
  const currentRepId = currentRep?.id;
  const rows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const progressModel = useMemo(
    () =>
      buildPersonalProgressModel({
        activityRowsProtected: durableStorageStatus.kind === "protected",
        dailyGoals: setupData.dailyActivityGoals,
        goal: currentRepOfficialGoal,
        now,
        repId: currentRepId,
        rows,
      }),
    [currentRepId, durableStorageStatus.kind, now, rows],
  );
  const privatePlanningProgress = resolveSaiPlanningTargetProgress({
    activityRowsProtected: durableStorageStatus.kind === "protected",
    monthPeriod: progressModel.monthRollup?.period,
    monthRows: progressModel.monthRollup?.rows ?? [],
    now,
    periodKey,
    targetValue,
  });
  const targetInputValue = targetValue === undefined ? "" : String(targetValue);
  const monthRows = progressModel.monthRollup?.rows.length ?? 0;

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
            Goals is protected because the shared MVP setup foundation did not resolve a
            current rep mapping.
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
            Official goals remain setup context. Personal progress reads current-rep
            Activity rows, while private planning stays session-only and separate from
            shared standings.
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
            <strong>{formatTarget(currentRepOfficialGoal?.targetValue)}</strong>
            <p>Not editable from this page.</p>
          </article>
          <article>
            <span>Private target</span>
            <strong>{formatTarget(targetValue)}</strong>
            <p>
              Session-only adjustment. Not entered remains distinct from zero.
            </p>
          </article>
          <article>
            <span>Activity rows</span>
            <strong>{monthRows}</strong>
            <p>Current-month Activity rows for {currentRep.displayName} only.</p>
          </article>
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
              disabled={seedTargetValue === undefined}
              onClick={() => setSessionTargetValue(seedTargetValue)}
              type="button"
            >
              Reset seed target
            </button>
            <button
              className="activity-secondary-button"
              disabled={officialBaselineValue === undefined}
              onClick={() => setSessionTargetValue(officialBaselineValue)}
              type="button"
            >
              Reset official baseline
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
            eyebrow="Official setup goal"
            progress={progressModel.goalProgress}
            title="Official SAI Progress"
          />
          <ProgressCard
            eyebrow="Private planning"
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
                  : "Protected"}
              </p>
            )}
          </article>
          <article className="august-card august-card--info">
            <div className="august-card__head">
              <div>
                <span className="august-card__eyebrow">Setup context</span>
                <h3>Daily Goals</h3>
              </div>
              <strong>{setupData.dailyActivityGoals.length}</strong>
            </div>
            <p>{formatDailyGoals()}</p>
          </article>
          <article className="august-card august-card--warning">
            <div className="august-card__head">
              <div>
                <span className="august-card__eyebrow">Agency context</span>
                <h3>Agency Goal</h3>
              </div>
              <strong>{formatAgencyGoal()}</strong>
            </div>
            <p>
              Agency goal display does not default to the sum of rep goals and is not
              affected by private planning.
            </p>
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
            <p>Official rep goal is displayed but never modified by this page.</p>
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
