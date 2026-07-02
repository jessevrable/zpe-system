"use client";

import Link from "next/link";
import { useMemo } from "react";
import { APP_LOCAL_PERSONAL_READ_BOUNDARY, useActivityRepository } from "../activity";
import {
  currentRep,
  currentRepMapping,
  currentRepOfficialGoal,
  currentUser,
  getRoleByKey,
  getTeamForRep,
  setupData,
} from "../mvp-setup";
import { repStatsMetricCatalog } from "./metrics";
import {
  buildPersonalProgressModel,
  type PersonalProgressModel,
} from "./personal-progress";
import {
  PERSONAL_REP_STATS_BOUNDARY,
  type PeriodMetricRollup,
  type RepStatsMetricDefinition,
  type RepStatsValue,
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

function formatProtectedValue(value: RepStatsValue<unknown>): string {
  return value.kind === "protected" ? value.label : "Computed";
}

function formatPercent(
  goalProgress: PersonalProgressModel["goalProgress"],
): string {
  if (goalProgress.kind === "protected") {
    return goalProgress.label;
  }

  if (goalProgress.value.percentToGoal === undefined) {
    return "Not computable";
  }

  return `${oneDecimalFormatter.format(goalProgress.value.percentToGoal * 100)}%`;
}

function PeriodSummaryCard({ rollup }: { rollup: PeriodMetricRollup }) {
  const totals = rollup.totals;

  return (
    <article className={`august-card ${totals.kind === "computed" ? "august-card--safe" : "august-card--blocked"}`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">{rollup.period.label}</span>
          <h3>{rollup.period.rangeLabel}</h3>
        </div>
        <strong>{totals.kind === "computed" ? `${rollup.rows.length} row${rollup.rows.length === 1 ? "" : "s"}` : "No data"}</strong>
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
      ) : (
        <p>{totals.detail}</p>
      )}
    </article>
  );
}

function MetricCard({
  metric,
  totals,
}: {
  metric: RepStatsMetricDefinition;
  totals: PeriodMetricRollup["totals"];
}) {
  const computed = totals.kind === "computed";

  return (
    <article className={`august-card ${computed ? "august-card--info" : "august-card--blocked"}`}>
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">{metric.sourceMetricId}</span>
          <h3>{metric.shortLabel}</h3>
        </div>
        <strong>
          {computed ? formatMetricValue(totals.value[metric.field], metric) : totals.label}
        </strong>
      </div>
      <p>
        {computed
          ? "Current-month app-local repository personal total. Display-only, not official shared truth."
          : totals.detail}
      </p>
    </article>
  );
}

function GoalProgressCard({
  goalProgress,
}: {
  goalProgress: PersonalProgressModel["goalProgress"];
}) {
  if (goalProgress.kind === "protected") {
    return (
      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">{goalProgress.reason}</span>
            <h3>SAI Goal Progress</h3>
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
          <span className="august-card__eyebrow">Monthly SAI</span>
          <h3>SAI Goal Progress</h3>
        </div>
        <strong>{formatPercent(goalProgress)}</strong>
      </div>
      <div
        aria-label="App-local SAI progress"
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
      <p>{goalProgress.detail}</p>
    </article>
  );
}

function PaceCard({
  goalProgress,
}: {
  goalProgress: PersonalProgressModel["goalProgress"];
}) {
  if (goalProgress.kind === "protected") {
    return (
      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">{goalProgress.reason}</span>
            <h3>Pace / Gap / Needed</h3>
          </div>
          <strong>{goalProgress.label}</strong>
        </div>
        <p>{goalProgress.detail}</p>
      </article>
    );
  }

  const progress = goalProgress.value;

  return (
    <article className="august-card august-card--warning">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">App-local derived values</span>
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
          <dd>{oneDecimalFormatter.format(progress.projectedFinish)}</dd>
        </div>
        <div>
          <dt>Projection gap</dt>
          <dd>{formatSigned(progress.projectedGapOrSurplus)}</dd>
        </div>
        <div>
          <dt>Needed/workday</dt>
          <dd>{oneDecimalFormatter.format(progress.neededPerRemainingWorkday)}</dd>
        </div>
        <div>
          <dt>Workdays</dt>
          <dd>
            {progress.workdays.elapsedWorkdays}/{progress.workdays.totalWorkdays} elapsed,
            {` ${progress.workdays.remainingWorkdaysIncludingToday}`} remaining
          </dd>
        </div>
      </dl>
      <p>{progress.workdays.limitation}</p>
    </article>
  );
}

function PyramidCard({
  pyramidProgress,
}: {
  pyramidProgress: PersonalProgressModel["pyramidProgress"];
}) {
  if (pyramidProgress.kind === "protected") {
    return (
      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">{pyramidProgress.reason}</span>
            <h3>Pyramid Hit State</h3>
          </div>
          <strong>{pyramidProgress.label}</strong>
        </div>
        <p>{pyramidProgress.detail}</p>
      </article>
    );
  }

  return (
    <article className="august-card august-card--info">
      <div className="august-card__head">
        <div>
          <span className="august-card__eyebrow">Daily activity goals</span>
          <h3>Pyramid Hit State</h3>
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
      <p>{pyramidProgress.detail}</p>
    </article>
  );
}

export function RepStatsPanel() {
  const now = useMemo(() => new Date(), []);
  const { listActivityRowsForRep } = useActivityRepository();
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
  const { goalProgress, monthRollup, pyramidProgress, rollups } = progressModel;
  const role = getRoleByKey(currentUser.assignedRoleKey);
  const team = currentRep ? getTeamForRep(currentRep) : undefined;

  if (!currentRep || !currentRepMapping) {
    return (
      <section className="august-section" aria-labelledby="rep-stats-engine-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Personal Rep Stats</p>
          <h2 id="rep-stats-engine-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Rep Stats is protected because the shared MVP setup foundation did not
            resolve a current rep mapping.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        className="august-section rep-stats-engine"
        aria-labelledby="rep-stats-engine-title"
      >
        <div className="section-heading">
          <p className="section-heading__eyebrow">Personal Rep Stats</p>
          <h2 id="rep-stats-engine-title">App-Local Personal Computation</h2>
          <p className="section-heading__summary">
            Accepted app-local Activity repository rows for {currentRep.displayName}
            are summarized for current day, current week, and current month only.
            These values are not production database-backed or official shared truth.
          </p>
        </div>

        <div className="activity-boundary-callout" role="note">
          <strong>App-local/non-production personal read boundary</strong>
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
            <span>Actor context</span>
            <strong>{currentUser.displayName}</strong>
            <p>
              {role.label} display only; no production auth, permission enforcement, or
              route guard behavior.
            </p>
          </article>
          <article>
            <span>Leaderboard boundary</span>
            <strong>Not connected</strong>
            <p>
              App-local Activity repository rows feed personal Rep Stats, Home, and
              Goals only. Leaderboard and active competition standings remain
              synthetic/protected.
            </p>
          </article>
        </div>

        <div className="august-actions">
          <Link className="august-button august-button--primary" href="/activity">
            Enter Activity
          </Link>
          <Link className="august-button august-button--secondary" href="/goals">
            Review Goals
          </Link>
        </div>
      </section>

      <section className="august-section" aria-labelledby="rep-stats-period-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Period totals</p>
          <h2 id="rep-stats-period-title">Current Day / Week / Month</h2>
          <p className="section-heading__summary">
            Week uses the source-defined Monday-Sunday operational week. Month uses the
            calendar month containing the current operating date.
          </p>
        </div>
        <div className="august-grid">
          {rollups.map((rollup) => (
            <PeriodSummaryCard key={rollup.period.kind} rollup={rollup} />
          ))}
        </div>
      </section>

      <section className="august-section" aria-labelledby="rep-stats-metrics-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Primary activity metrics</p>
          <h2 id="rep-stats-metrics-title">Current-Month Metric Totals</h2>
          <p className="section-heading__summary">
            These are source-catalog metric lanes only. They do not become official
            production totals, reports, exports, compensation, or competition scoring.
          </p>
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
                  label: "Unavailable",
                  detail: "Current-month period rollup was unavailable.",
                  appLocalOnly: true,
                  officialSharedTruth: false,
                }
              }
            />
          ))}
        </div>
      </section>

      <section className="august-section" aria-labelledby="rep-stats-goal-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Goals and pace</p>
          <h2 id="rep-stats-goal-title">Personal SAI Goal Progress</h2>
          <p className="section-heading__summary">
            Official goal setup remains not rep-editable. App-local Activity repository
            totals are used only for this current-rep personal display.
          </p>
        </div>
        <div className="august-grid">
          <GoalProgressCard goalProgress={goalProgress} />
          <PaceCard goalProgress={goalProgress} />
          <PyramidCard pyramidProgress={pyramidProgress} />
        </div>
      </section>

      <section className="august-section" aria-labelledby="rep-stats-protected-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Protected state examples</p>
          <h2 id="rep-stats-protected-title">Zero Is Not Missing</h2>
          <p className="section-heading__summary">
            The computation layer preserves missing, no-goal, not-computable,
            unavailable, app-local-only, and real zero states separately.
          </p>
        </div>
        <div className="august-protected-list">
          <article>
            <span>No data</span>
            <p>No accepted app-local repository row means no data, not zero activity.</p>
          </article>
          <article>
            <span>No goal</span>
            <p>Missing official SAI goal context suppresses percent-to-goal output.</p>
          </article>
          <article>
            <span>Not computable</span>
            <p>Needed-per-workday is suppressed when remaining capacity is unavailable.</p>
          </article>
          <article>
            <span>App-local only</span>
            <p>
              Computed values are memory-only personal display values and not official
              shared truth.
            </p>
          </article>
          <article>
            <span>Leaderboard</span>
            <p>
              App-local Activity rows do not feed Leaderboard, competition standings,
              or Operating Overview official metrics.
            </p>
          </article>
          <article>
            <span>{formatProtectedValue(goalProgress)}</span>
            <p>Current SAI goal-progress state: {goalProgress.detail}</p>
          </article>
        </div>
      </section>
    </>
  );
}
