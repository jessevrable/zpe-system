"use client";

import { useEffect, useState } from "react";
import {
  resolveAuthenticatedPersonalRepContext,
  useAuthSession,
} from "../../auth";
import { useActivityRepository } from "../activity";
import type { DailyActivityGoal, RepGoal } from "../mvp-setup/types";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { buildPersonalProgressModel } from "../stats/personal-progress";
import { useAgencyDateClock } from "../stats/agency-date-clock";
import { getPersonalValueLabel } from "../stats/activity-read-state";
import type { GoalProgressResult, PeriodMetricRollup } from "../stats/types";
import { usePrivatePlanningSession } from "./private-planning-session-state";
import { loadPerformance, type AgencyActuals } from "../../agency-setup/performance-api";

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

function WhatItTakesCard({ progress }: { progress: GoalProgressResult }) {
  if (progress.kind === "protected") {
    const detail =
      progress.reason === "NO_DATA"
        ? "Not entered"
        : progress.reason === "NO_GOAL_CONFIGURED"
          ? "Target not configured"
          : progress.detail;

    return (
      <article className={`august-card ${progress.reason === "NO_DATA" || progress.reason === "NO_GOAL_CONFIGURED" ? "august-card--info" : "august-card--blocked"}`}>
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Private planning</span>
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
  const {
    periodKey,
    setSessionTargetValue,
    targetValue,
  } = usePrivatePlanningSession();
  const currentRep = personalRep.kind === "resolved" ? personalRep.context.rep : undefined;
  const currentRepId = currentRep?.id;
  const month = getAgencyCalendarDate(now).slice(0, 7);
  const [goalState, setGoalState] = useState<{ repId: string; month: string; goal: AgencyActuals["ownGoal"] } | null>(null);
  const [goalError, setGoalError] = useState(false);
  useEffect(() => {
    if (!currentRepId) return;
    const controller = new AbortController();
    loadPerformance("summary", controller.signal).then((result) => {
      setGoalState({ repId: currentRepId, month, goal: result.ownGoal }); setGoalError(false);
    }).catch(() => { if (!controller.signal.aborted) setGoalError(true); });
    return () => controller.abort();
  }, [currentRepId, month]);
  const officialGoal = goalState && goalState.repId === currentRepId && goalState.month === month ? goalState.goal : undefined;
  const resolvedGoal: RepGoal | undefined = currentRepId && officialGoal?.monthlyItems != null ? {
    id: `rep-goal-${currentRepId}-${month}`, repId: currentRepId, periodKey: month,
    metric: "SOLD_ALLSTATE_ITEMS", targetValue: officialGoal.monthlyItems, unit: "items",
    official: true, repEditable: false, mutationConnected: true, boundary: "AGENCY_SETUP_OFFICIAL_GOAL",
  } : undefined;
  const daily = officialGoal?.daily;
  const dailyGoals: readonly DailyActivityGoal[] = daily ? [
    { id: "daily-goal-calls", metric: "CALLS", targetValue: daily.calls, unit: "count",
      official: true, period: "DAILY", mutationConnected: true, boundary: "AGENCY_SETUP_PYRAMID" },
    { id: "daily-goal-quotes", metric: "POLICY_QUOTES", targetValue: daily.policyQuotes, unit: "count",
      official: true, period: "DAILY", mutationConnected: true, boundary: "AGENCY_SETUP_PYRAMID" },
    { id: "daily-goal-policies", metric: "SOLD_POLICIES", targetValue: daily.soldPolicies, unit: "count",
      official: true, period: "DAILY", mutationConnected: true, boundary: "AGENCY_SETUP_PYRAMID" },
    { id: "daily-goal-talk", metric: "TALK_TIME_MINUTES", targetValue: daily.talkMinutes, unit: "minutes",
      official: true, period: "DAILY", mutationConnected: true, boundary: "AGENCY_SETUP_PYRAMID" },
  ] : [];
  const rows = currentRepId ? listActivityRowsForRep(currentRepId) : [];
  const progressModel = buildPersonalProgressModel({
        activityReadState: { kind: durableStorageStatus.kind },
        dailyGoals,
        goal: resolvedGoal,
        now,
        privatePlanningTarget: { periodKey, targetValue },
        repId: currentRepId,
        rows,
      });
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
          <h2 id="goals-panel-title">Official goal and private target</h2>
          <p className="section-heading__summary">
            Your official monthly goal and private session target are separate.
          </p>
        </div>

        <div className="goals-context-strip">
          <div>
            <span>Official rep goal</span>
            <strong>{goalError ? "Unavailable" : officialGoal === undefined ? "Loading" :
              officialGoal?.monthlyItems == null ? "Not configured" : `${officialGoal.monthlyItems} SAI`}</strong>
            {officialGoal?.positionName ? <small>{officialGoal.positionName}</small> : null}
          </div>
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
          <p className="private-planning-note">{formatTarget(targetValue)} in this session. Reloading the page clears this target; it does not change an official goal.</p>
        </form>
      </section>

      {resolvedGoal ? <section className="august-section" aria-labelledby="official-progress-title">
        <div className="section-heading"><h2 id="official-progress-title">Official monthly progress</h2></div>
        <div className="august-grid"><ProgressCard
          eyebrow="Official goal" progress={progressModel.goalProgress} title="Official SAI Progress" />
        </div>
      </section> : null}

      <section className="august-section" aria-labelledby="goals-progress-title">
        <div className="section-heading">
          <h2 id="goals-progress-title">Private planning progress</h2>
        </div>
        {targetValue === undefined ? <p className="goals-empty-note">Enter a private target to see private planning progress and what it takes.</p> : <div className="august-grid">
          <ProgressCard
            eyebrow="Private planning"
            missingGoalDetail="Private target not entered"
            progress={privatePlanningProgress}
            title="Private Target Progress"
          />
          <WhatItTakesCard progress={privatePlanningProgress} />
        </div>}
      </section>

      <section className="august-section" aria-labelledby="goals-pyramid-title">
        <div className="section-heading">
          <h2 id="goals-pyramid-title">Daily goals</h2>
        </div>
        <div className="august-grid">
          <article
            className={`august-card ${
              progressModel.pyramidProgress.kind === "computed"
                ? "august-card--info"
                : progressModel.pyramidProgress.reason === "NO_GOAL_CONFIGURED" || progressModel.pyramidProgress.reason === "NO_DATA"
                  ? "august-card--info" : "august-card--blocked"
            }`}
          >
            <div className="august-card__head">
              <div>
                <h3>Today&apos;s result</h3>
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
        </div>
      </section>
    </>
  );
}
