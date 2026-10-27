"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  resolveAuthenticatedPersonalRepContext,
  useAuthSession,
} from "../../auth";
import { useActivityRepository } from "../activity";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { guardOwnOfficialGoalResult, OwnOfficialGoalReadNotice, useOwnOfficialGoal } from "../../official-goals";
import { repStatsMetricCatalog } from "./metrics";
import { useAgencyDateClock } from "./agency-date-clock";
import { getPersonalValueLabel } from "./activity-read-state";
import { projectionCalendarInputFromRead } from "./projection-calendar";
import {
  buildPersonalProgressModel,
  type PersonalProgressModel,
} from "./personal-progress";
import {
  type PeriodMetricRollup,
  type RepStatsMetricDefinition,
} from "./types";

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});
const currencyFormatter = new Intl.NumberFormat("en-US", {
  currency: "USD",
  maximumFractionDigits: 0,
  style: "currency",
});


function formatWhole(value: number): string {
  return wholeFormatter.format(value);
}

function formatSigned(value: number, suffix = ""): string {
  const sign = value > 0 ? "+" : "";

  return `${sign}${oneDecimalFormatter.format(value)}${suffix}`;
}

function formatMetricValue(value: number, metric: RepStatsMetricDefinition): string {
  if (metric.kind === "currency") {
    return currencyFormatter.format(value);
  }

  if (metric.kind === "minutes") {
    return `${formatWhole(value)} min`;
  }

  return formatWhole(value);
}

function formatPercent(
  goalProgress: PersonalProgressModel["goalProgress"],
): string {
  if (goalProgress.kind === "protected") {
    return goalProgress.label;
  }

  if (goalProgress.value.percentToGoal === undefined) {
    return "NA";
  }

  return `${oneDecimalFormatter.format(goalProgress.value.percentToGoal * 100)}%`;
}

export function PeriodSummaryCard({ rollup }: { rollup: PeriodMetricRollup }) {
  const totals = rollup.totals;

  return (
    <article className={`august-card stats-period-card ${rollup.rows.length === 0 ? "stats-period-card--empty" : ""} ${totals.kind === "computed" ? "august-card--safe" : "august-card--info"}`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">{rollup.period.label}</span>
          <h3>{rollup.period.rangeLabel}</h3>
        </div>
        <strong>{totals.kind === "computed" ? `${rollup.rows.length} saved day${rollup.rows.length === 1 ? "" : "s"}` : getPersonalValueLabel(totals)}</strong>
      </div>
      {totals.kind === "computed" ? (
        <dl className="august-detail-list">
          <div>
            <dt>Calls</dt>
            <dd>{formatWhole(totals.value.calls)}</dd>
          </div>
          <div>
            <dt>Talk Time</dt>
            <dd>{formatWhole(totals.value.talkTimeMinutes)} min</dd>
          </div>
          <div>
            <dt>Policy Quotes</dt>
            <dd>{formatWhole(totals.value.policyQuotes)}</dd>
          </div>
          <div>
            <dt>SAI</dt>
            <dd>{formatWhole(totals.value.soldAllstateItems)}</dd>
          </div>
        </dl>
      ) : totals.detail !== getPersonalValueLabel(totals) ? <p>{totals.detail}</p> : null}
    </article>
  );
}

export function MetricCard({
  metric,
  totals,
}: {
  metric: RepStatsMetricDefinition;
  totals: PeriodMetricRollup["totals"];
}) {
  const computed = totals.kind === "computed";

  return (
    <article className="august-card stats-metric-card august-card--info">
      <span className="august-card__eyebrow">{metric.shortLabel}</span>
      <strong>
        {computed ? formatMetricValue(totals.value[metric.field], metric) : getPersonalValueLabel(totals)}
      </strong>
      {!computed && totals.detail !== getPersonalValueLabel(totals) ? <p>{totals.detail}</p> : null}
    </article>
  );
}

function GoalProgressCard({
  goalProgress,
}: {
  goalProgress: PersonalProgressModel["goalProgress"];
}) {
  if (goalProgress.kind === "protected") {
    const detail =
      goalProgress.reason === "NO_DATA"
        ? "Not entered"
        : goalProgress.reason === "NO_GOAL_CONFIGURED"
          ? "Official goal not configured"
          : goalProgress.detail;

    return (
      <article className="august-card august-card--info">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Official goal</span>
            <h3>SAI Goal Progress</h3>
          </div>
          <strong>{goalProgress.label}</strong>
        </div>
        <p>{detail}</p>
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
          <span className="august-card__eyebrow">Monthly SAI</span>
          <h3>SAI Goal Progress</h3>
        </div>
        <strong>{formatPercent(goalProgress)}</strong>
      </div>
      <div
        aria-label="SAI progress"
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
          <dt>Remaining</dt>
          <dd>{formatWhole(progress.remaining)}</dd>
        </div>
        <div>
          <dt>Period match</dt>
          <dd>{progress.samePeriod ? "Same period" : "Setup benchmark"}</dd>
        </div>
      </dl>
    </article>
  );
}

function PaceCard({
  goalProgress,
}: {
  goalProgress: PersonalProgressModel["goalProgress"];
}) {
  if (goalProgress.kind === "protected") {
    const detail =
      goalProgress.reason === "NO_DATA"
        ? "Not entered"
        : goalProgress.reason === "NO_GOAL_CONFIGURED"
          ? "Official goal not configured"
          : goalProgress.detail;

    return (
      <article className="august-card august-card--info">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Pace</span>
            <h3>Pace / Gap / Needed</h3>
          </div>
          <strong>{goalProgress.label}</strong>
        </div>
        <p>{detail}</p>
        {goalProgress.officialProjection ? <ProjectionDetails goalProgress={goalProgress} /> : null}
      </article>
    );
  }

  const progress = goalProgress.value;

  return (
    <article className="august-card august-card--warning stats-pace-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Pace values</span>
          <h3>Pace / Gap / Needed</h3>
        </div>
        <strong>{formatSigned(progress.gapOrSurplus)}</strong>
      </div>
      <dl className="august-detail-list">
        <div>
          <dt>Expected</dt>
          <dd>{oneDecimalFormatter.format(progress.expectedThroughToday)}</dd>
        </div>
        <div>
          <dt>Gap/Surplus</dt>
          <dd>{formatSigned(progress.gapOrSurplus)}</dd>
        </div>
        <div>
          <dt>Projected</dt>
          <dd>{goalProgress.officialProjection
            ? goalProgress.officialProjection.kind === "computed"
              ? oneDecimalFormatter.format(goalProgress.officialProjection.value.projectedFinish)
              : goalProgress.officialProjection.label
            : oneDecimalFormatter.format(progress.projectedFinish)}</dd>
        </div>
        <div>
          <dt>Projection gap</dt>
          <dd>{goalProgress.officialProjection
            ? goalProgress.officialProjection.kind === "computed"
              ? formatSigned(goalProgress.officialProjection.value.projectedGapOrSurplus)
              : goalProgress.officialProjection.label
            : formatSigned(progress.projectedGapOrSurplus)}</dd>
        </div>
        <div>
          <dt>Needed/workday</dt>
          <dd>{progress.neededPerRemainingWorkday === undefined
            ? "No workdays remain"
            : oneDecimalFormatter.format(progress.neededPerRemainingWorkday)}</dd>
        </div>
        <div>
          <dt>{goalProgress.officialProjection ? "Pace workdays" : "Workdays"}</dt>
          <dd>
            {progress.workdays.elapsedWorkdays}/{progress.workdays.totalWorkdays} elapsed,
            {` ${progress.workdays.remainingWorkdaysIncludingToday}`} remaining
          </dd>
        </div>
      </dl>
      {goalProgress.officialProjection ? <ProjectionDetails goalProgress={goalProgress} countsOnly /> : null}
    </article>
  );
}

function ProjectionDetails({ goalProgress, countsOnly = false }: {
  goalProgress: PersonalProgressModel["goalProgress"];
  countsOnly?: boolean;
}) {
  const projection = goalProgress.officialProjection;
  if (!projection) return null;
  if (projection.kind === "protected") {
    return <p role="status">{projection.detail}</p>;
  }
  return <dl className="august-detail-list">
    {!countsOnly ? <div><dt>Projected</dt><dd>{oneDecimalFormatter.format(projection.value.projectedFinish)}</dd></div> : null}
    <div><dt>Projection workdays</dt><dd>
      {projection.value.workdays.elapsedWorkdays}/{projection.value.workdays.totalWorkdays} elapsed
    </dd></div>
  </dl>;
}

function PyramidCard({
  pyramidProgress,
}: {
  pyramidProgress: PersonalProgressModel["pyramidProgress"];
}) {
  if (pyramidProgress.kind === "protected") {
    const detail =
      pyramidProgress.reason === "NO_DATA"
        ? "Not entered"
        : pyramidProgress.reason === "NO_GOAL_CONFIGURED"
          ? "Daily goals not configured"
          : pyramidProgress.detail;

    return (
      <article className="august-card august-card--info">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Daily goals</span>
            <h3>Daily Activity Goal</h3>
          </div>
          <strong>{pyramidProgress.label}</strong>
        </div>
        <p>{detail}</p>
      </article>
    );
  }

  return (
    <article className="august-card august-card--info stats-pyramid-card">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Daily activity goals</span>
          <h3>Daily Activity Goal</h3>
        </div>
        <strong>{pyramidProgress.value.hit ? "Hit" : "Not hit"}</strong>
      </div>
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
          <dd>{pyramidProgress.value.evaluatedGoals.join(" / ")}</dd>
        </div>
      </dl>
    </article>
  );
}

export function RepStatsPanel() {
  const now = useAgencyDateClock();
  const { state } = useAuthSession();
  const personalRep = resolveAuthenticatedPersonalRepContext(state);
  const official = useOwnOfficialGoal();
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const currentRep = personalRep.kind === "resolved" ? personalRep.context.rep : undefined;
  const currentRepId = currentRep?.id;
  const calendar = useWorkingCalendar({
    monthKey: getAgencyCalendarDate(now).slice(0, 7), enabled: Boolean(currentRepId),
  });
  const projectionCalendar = useMemo(() => projectionCalendarInputFromRead({ status: calendar.status, snapshot: calendar.snapshot }),
    [calendar.status, calendar.snapshot]);
  const rows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const progressModel = useMemo(
    () => {
      const model = buildPersonalProgressModel({
        activityReadState: { kind: durableStorageStatus.kind },
        dailyGoals: official.dailyGoals,
        goal: official.goal,
        projectionCalendar,
        now,
        repId: currentRepId,
        rows,
      });
      return { ...model, goalProgress: guardOwnOfficialGoalResult(official.state, model.goalProgress),
        pyramidProgress: guardOwnOfficialGoalResult(official.state, model.pyramidProgress) };
    },
    [currentRepId, durableStorageStatus.kind, now, official, projectionCalendar, rows],
  );
  const { goalProgress, monthRollup, pyramidProgress, rollups } = progressModel;
  const monthContext = monthRollup?.period.rangeLabel ?? "Current month";

  if (!currentRep) {
    return (
      <section className="august-section" aria-labelledby="rep-stats-engine-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Personal Rep Stats</p>
          <h2 id="rep-stats-engine-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Rep Stats needs a current rep before personal analytics can be shown.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="stats-dashboard-header">
          <span>{currentRep.displayName} · {monthContext}</span>
          <Link className="august-button august-button--primary" href="/activity?focus=today">
            Enter Activity
          </Link>
      </div>

      <section className="august-section" aria-labelledby="rep-stats-period-title">
        <div className="section-heading">
          <h2 id="rep-stats-period-title">Day / Week / Month</h2>
        </div>
        <div className="august-grid">
          {rollups.map((rollup) => (
            <PeriodSummaryCard key={rollup.period.kind} rollup={rollup} />
          ))}
        </div>
      </section>

      <section className="august-section" aria-labelledby="rep-stats-metrics-title">
        <div className="section-heading">
          <h2 id="rep-stats-metrics-title">Month-To-Date Totals</h2>
        </div>
        <div className="august-grid august-grid--four">
          {repStatsMetricCatalog.map((metric) => (
            <MetricCard
              key={metric.sourceMetricId}
              metric={metric}
              totals={
                monthRollup?.totals ?? {
                  kind: "protected",
                  reason: "PROTECTED_UNAVAILABLE",
                  label: "Protected",
                  detail: "Protected",
                  appLocalOnly: true,
                  productionActivityTruthSlice: false,
                  officialSharedTruth: false,
                }
              }
            />
          ))}
        </div>
      </section>

      <section className="august-section" aria-labelledby="rep-stats-goal-title">
        <OwnOfficialGoalReadNotice />
        <div className="section-heading">
            <h2 id="rep-stats-goal-title">Goals and pace</h2>
        </div>
        {goalProgress.kind === "protected" && goalProgress.reason === "NO_GOAL_CONFIGURED" ? (
          <p className="stats-goal-note">Official goals are not configured. Saved Activity totals above remain available.</p>
        ) : <div className="august-grid">
          <GoalProgressCard goalProgress={goalProgress} />
          <PaceCard goalProgress={goalProgress} />
        </div>}
        {pyramidProgress.kind === "protected" && pyramidProgress.reason === "NO_GOAL_CONFIGURED" ? null : (
          <div className="august-grid"><PyramidCard pyramidProgress={pyramidProgress} /></div>
        )}
      </section>
    </>
  );
}
