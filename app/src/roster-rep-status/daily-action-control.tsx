"use client";

import { useMemo, useState } from "react";

import {
  DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE,
  DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
  DEFAULT_LOCAL_PROTOTYPE_TODAY_INPUT_VALUES,
  formatLocalPrototypeDisplayNumber,
  formatRepHomeProtectedDisplayValue,
  LOCAL_PROTOTYPE_DAILY_FOCUS_OPTIONS,
  LOCAL_PROTOTYPE_PLANNING_TARGET_OPTIONS,
  projectLocalPrototypeRepDailyActionForControls,
} from "./daily-action";
import type {
  LocalPrototypeDailyActionDisplayTone,
  LocalPrototypeDailyFocusMode,
  LocalPrototypeDisplayNumber,
  LocalPrototypeFocusInterpretationSignalClass,
  LocalPrototypePlanningTargetMode,
  LocalPrototypeTodayInputValues,
} from "./daily-action";
import styles from "./daily-action-control.module.css";

function formatMetricValue(
  value: LocalPrototypeDisplayNumber,
  unitLabel: string,
) {
  return `${formatRepHomeProtectedDisplayValue(value)}${
    typeof value === "number" ? ` ${unitLabel}` : ""
  }`;
}

function formatReviewMetricValue(
  value: LocalPrototypeDisplayNumber,
  unitLabel: string,
) {
  return `${formatLocalPrototypeDisplayNumber(value)}${
    typeof value === "number" ? ` ${unitLabel}` : ""
  }`;
}

function getFocusSignalDisplayLabel(
  signalClass: LocalPrototypeFocusInterpretationSignalClass,
) {
  switch (signalClass) {
    case "SOLD_ALLSTATE_ITEMS_PACE_CONTEXT":
      return "Sold Allstate pace";
    case "SAME_DAY_LOCAL_QUICK_ENTRY_CONTEXT":
      return "Updated today";
    case "PROTECTED_DISPLAY_STATE":
      return "Not enough information";
    case "PRIVATE_PLANNING_CONTEXT":
      return "Private planning";
    case "PYRAMID_STREAK_CONTEXT":
      return "Pyramid streak";
    case "MONTH_PERIOD_CONTEXT":
      return "Month timing";
  }
}

function getToneClass(tone: LocalPrototypeDailyActionDisplayTone) {
  switch (tone) {
    case "ACTIONABLE":
      return styles.toneActionable;
    case "REVIEW":
      return styles.toneReview;
    case "COMPLETE":
      return styles.toneComplete;
    case "UNAVAILABLE":
      return styles.toneUnavailable;
  }
}

function getLocalTimeGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 17) {
    return "Good afternoon";
  }

  return "Good evening";
}

const LOCAL_PROTOTYPE_VISIBLE_REP_FIRST_NAME = "Jesse";

function coerceLocalPrototypeNumberInput(
  value: string,
  emptyState: LocalPrototypeDisplayNumber = 0,
): LocalPrototypeDisplayNumber {
  if (value.trim() === "") {
    return emptyState;
  }

  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue)) {
    return emptyState;
  }

  return Math.max(Math.round(parsedValue), 0);
}

const todayInputConfigs = [
  {
    metricId: "SOLD_ALLSTATE_ITEMS",
    label: "Sold Allstate Items",
    helper: "Updates the local month-to-date and monthly pace display.",
  },
  {
    metricId: "POLICY_QUOTES",
    label: "Policy Quotes",
    helper: "Updates local quote display assistance only.",
  },
  {
    metricId: "CALLS",
    label: "Calls",
    helper: "Updates local call display assistance only.",
  },
  {
    metricId: "TALK_TIME_MINUTES",
    label: "Talk Time Minutes",
    helper: "Blank keeps talk time not entered yet.",
  },
  {
    metricId: "PYRAMID_HIT_REFERENCE",
    label: "Pyramid hit",
    helper: "Reference-only; not scoring or compensation behavior.",
  },
] as const satisfies readonly {
  metricId: keyof LocalPrototypeTodayInputValues;
  label: string;
  helper: string;
}[];

export function LocalPrototypeDailyActionControl() {
  const [timeGreeting] = useState(() => getLocalTimeGreeting());
  const [selectedFocusMode, setSelectedFocusMode] =
    useState<LocalPrototypeDailyFocusMode>(
      DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE,
    );
  const [selectedPlanningTargetMode, setSelectedPlanningTargetMode] =
    useState<LocalPrototypePlanningTargetMode>(
      DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
    );
  const [todayInputFields, setTodayInputFields] = useState<
    Record<keyof LocalPrototypeTodayInputValues, string>
  >({
    SOLD_ALLSTATE_ITEMS: String(
      DEFAULT_LOCAL_PROTOTYPE_TODAY_INPUT_VALUES.SOLD_ALLSTATE_ITEMS,
    ),
    POLICY_QUOTES: String(
      DEFAULT_LOCAL_PROTOTYPE_TODAY_INPUT_VALUES.POLICY_QUOTES,
    ),
    CALLS: String(DEFAULT_LOCAL_PROTOTYPE_TODAY_INPUT_VALUES.CALLS),
    TALK_TIME_MINUTES: "",
    PYRAMID_HIT_REFERENCE: String(
      DEFAULT_LOCAL_PROTOTYPE_TODAY_INPUT_VALUES.PYRAMID_HIT_REFERENCE,
    ),
  });
  const todayInputValues = useMemo<LocalPrototypeTodayInputValues>(
    () => ({
      SOLD_ALLSTATE_ITEMS: coerceLocalPrototypeNumberInput(
        todayInputFields.SOLD_ALLSTATE_ITEMS,
      ),
      POLICY_QUOTES: coerceLocalPrototypeNumberInput(
        todayInputFields.POLICY_QUOTES,
      ),
      CALLS: coerceLocalPrototypeNumberInput(todayInputFields.CALLS),
      TALK_TIME_MINUTES: coerceLocalPrototypeNumberInput(
        todayInputFields.TALK_TIME_MINUTES,
        "UNKNOWN",
      ),
      PYRAMID_HIT_REFERENCE: coerceLocalPrototypeNumberInput(
        todayInputFields.PYRAMID_HIT_REFERENCE,
      ),
    }),
    [todayInputFields],
  );
  const dailyAction = useMemo(
    () =>
      projectLocalPrototypeRepDailyActionForControls(
        selectedFocusMode,
        selectedPlanningTargetMode,
        todayInputValues,
      ),
    [selectedFocusMode, selectedPlanningTargetMode, todayInputValues],
  );
  const primaryMetric = dailyAction.primaryMetric;
  const monthlyPace = dailyAction.monthlyPaceSummary;
  const focusInterpretation = dailyAction.focusInterpretation;
  const pyramidContext = dailyAction.pyramidContext;
  const leaderboardSnapshot = dailyAction.leaderboardSnapshot;
  const repFirstName = LOCAL_PROTOTYPE_VISIBLE_REP_FIRST_NAME;

  return (
    <>
      <section className={styles.repHome} aria-labelledby="rep-home-title">
        <div className={styles.repHomeHeader}>
          <div className={styles.monthlyCoach}>
            <div className={styles.monthlyCoachHeader}>
              <p className="shell__eyebrow">Rep Home</p>
              <span>{dailyAction.planningPeriodLabel}</span>
            </div>
            <h1 id="rep-home-title">Rep Home</h1>
            <p className={styles.repHomeSummary}>
              {timeGreeting}, {repFirstName}. {monthlyPace.paceStory}{" "}
              {monthlyPace.bestNextMove}
            </p>
            <div
              className={styles.containmentStrip}
              aria-label="Local prototype containment"
            >
              <span>Local demo</span>
              <span>Based on prototype values</span>
              <span>Not official activity tracking</span>
            </div>

            <div className={styles.monthlyPaceGrid} aria-label="Monthly pace">
              <article>
                <span>Monthly target</span>
                <strong>
                  {formatMetricValue(
                    monthlyPace.monthlyTargetValue,
                    "items",
                  )}
                </strong>
                <p>{dailyAction.selectedPlanningTargetOption.label}</p>
              </article>
              <article>
                <span>Month-to-date</span>
                <strong>
                  {formatMetricValue(
                    monthlyPace.monthToDateProgressValue,
                    "items",
                  )}
                </strong>
                <p>Includes screen-local today input.</p>
              </article>
              <article>
                <span>Projected finish</span>
                <strong>
                  {formatMetricValue(
                    monthlyPace.projectedFinishValue,
                    "items",
                  )}
                </strong>
                <p>Local display projection.</p>
              </article>
              <article>
                <span>Gap or surplus</span>
                <strong>{monthlyPace.projectedGapOrSurplusLabel}</strong>
                <p>Does not mutate the target.</p>
              </article>
              <article>
                <span>Needed per remaining workday</span>
                <strong>
                  {formatMetricValue(
                    monthlyPace.neededPerRemainingWorkdayValue,
                    "items",
                  )}
                </strong>
                <p>{monthlyPace.remainingWorkdayCount} remaining workdays.</p>
              </article>
              <article>
                <span>Planning mode</span>
                <strong>{dailyAction.selectedPlanningTargetOption.shortLabel}</strong>
                <p>{dailyAction.planningTargetAdjustmentSummary}</p>
              </article>
            </div>

            <div className={styles.bestMoveCard}>
              <div className={styles.focusInterpretationHeader}>
                <span>Focus for today</span>
                <em>{focusInterpretation.patternLabel}</em>
              </div>
              <strong>{focusInterpretation.primaryFocus}</strong>
              <p>{focusInterpretation.reason}</p>
              <div
                className={styles.focusInterpretationGrid}
                aria-label="Focus guidance details"
              >
                <article>
                  <span>Why this focus</span>
                  <strong>
                    {getFocusSignalDisplayLabel(
                      focusInterpretation.signalClass,
                    )}
                  </strong>
                </article>
                <article>
                  <span>What this is</span>
                  <strong>Local focus guidance</strong>
                </article>
                <article>
                  <span>Current view</span>
                  <strong>{focusInterpretation.stateLabel}</strong>
                </article>
              </div>
              <p className={styles.focusBoundary}>
                {focusInterpretation.nonAuthorityBoundary}
              </p>
              <details className={styles.focusContextDetails}>
                <summary>What this considers</summary>
                <p>
                  These signals explain the focus. They do not create tasks,
                  tracking, ranking, compensation, or manager approval.
                </p>
                <div
                  className={styles.focusSecondaryGrid}
                  aria-label="Secondary focus context"
                >
                  {focusInterpretation.secondaryContext.map((item) => (
                    <article key={item.label}>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                      <p>{item.detail}</p>
                    </article>
                  ))}
                </div>
              </details>
            </div>
          </div>

          <div className={styles.contextStack}>
            <article className={styles.contextPanel}>
              <span>Rep context</span>
              <strong>{repFirstName}</strong>
              <p>Local demo rep from the synthetic active-selling scenario.</p>
              <p>Prototype review details remain collapsed below.</p>
            </article>
            <article className={styles.contextPanel}>
              <span>Current assumptions</span>
              <strong>
                {monthlyPace.completedWorkdayCount} reflected workdays
              </strong>
              <p>
                {monthlyPace.remainingWorkdayCount} remaining workdays in this
                local prototype month.
              </p>
              <p>{monthlyPace.projectionBasis}</p>
            </article>
            <div className={styles.prototypeBadge}>
              <span>Local prototype</span>
              <strong>Not saved, shared, official, or production</strong>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.todayInputPanel} aria-labelledby="today-input-title">
        <div className={styles.panelHeading}>
          <div>
            <p className="section-heading__eyebrow">Same-day quick entry</p>
            <h2 id="today-input-title">Update today&apos;s numbers</h2>
          </div>
          <p>
            These values stay in this screen session. They are not persisted,
            not shared, not manager approved, and not official activity tracking.
          </p>
        </div>

        <div className={styles.todayInputGrid}>
          {todayInputConfigs.map((config) => (
            <label className={styles.todayInputCard} key={config.metricId}>
              <span>{config.label}</span>
              <input
                aria-label={`Today's local ${config.label} input`}
                min="0"
                inputMode="numeric"
                type="number"
                value={todayInputFields[config.metricId]}
                placeholder={config.metricId === "TALK_TIME_MINUTES" ? "Unknown" : "0"}
                onChange={(event) =>
                  setTodayInputFields((currentFields) => ({
                    ...currentFields,
                    [config.metricId]: event.target.value,
                  }))
                }
              />
              <em>{config.helper}</em>
            </label>
          ))}
        </div>
      </section>

      <section
        className={styles.repHomeSnapshotPanel}
        aria-labelledby="pyramid-title"
      >
        <div className={styles.panelHeading}>
          <div>
            <p className="section-heading__eyebrow">Pyramid streak</p>
            <h2 id="pyramid-title">Keep the streak alive</h2>
          </div>
          <p>
            Pyramid context is motivational and local to this prototype. It is
            not scoring, compensation, ranking, validation, or manager approval.
          </p>
        </div>

        <div className={styles.pyramidGrid}>
          <article className={styles.pyramidLeadCard}>
            <span>{pyramidContext.eligibilityLabel}</span>
            <strong>{pyramidContext.statusLabel}</strong>
            <p>{pyramidContext.motivation}</p>
            <em>{pyramidContext.streakLabel}</em>
          </article>
          {pyramidContext.protectedStateNotes.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.repHomeSnapshotPanel}
        aria-labelledby="private-planning-title"
      >
        <div className={styles.panelHeading}>
          <div>
            <p className="section-heading__eyebrow">Private planning</p>
            <h2 id="private-planning-title">Your private planning context</h2>
          </div>
          <p>
            These cards explain the current local assumption. They do not
            publish a commitment, mutate goals, or feed reports or leaderboard
            results.
          </p>
        </div>

        <div className={styles.productGrid}>
          {dailyAction.privatePlanningSummary.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.repHomeSnapshotPanel}
        aria-labelledby="leaderboard-title"
      >
        <div className={styles.panelHeading}>
          <div>
            <p className="section-heading__eyebrow">Competition snapshot</p>
            <h2 id="leaderboard-title">Compact leaderboard</h2>
          </div>
          <p>
            A shallow synthetic snapshot for active competition context only.
            Open the full Leaderboard later for future detail.
          </p>
        </div>

        <div className={styles.leaderboardShell}>
          <div className={styles.leaderboardSummary}>
            <article>
              <span>Your rank</span>
              <strong>{leaderboardSnapshot.currentRepRankLabel}</strong>
              <p>{leaderboardSnapshot.currentRepPointsLabel}</p>
            </article>
            <article>
              <span>Current leader</span>
              <strong>{leaderboardSnapshot.leaderLabel}</strong>
              <p>{leaderboardSnapshot.leaderPointsLabel}</p>
            </article>
            <article>
              <span>Freshness</span>
              <strong>{leaderboardSnapshot.freshnessLabel}</strong>
              <p>{leaderboardSnapshot.handoffLabel}</p>
            </article>
          </div>
          <div className={styles.leaderboardRows}>
            {leaderboardSnapshot.rows.map((row) => (
              <article
                className={row.isCurrentRep ? styles.currentLeaderboardRow : ""}
                key={`${row.rankLabel}-${row.displayName}`}
              >
                <span>{row.rankLabel}</span>
                <strong>{row.displayName}</strong>
                <p>{row.pointsLabel}</p>
                <em>{row.relationLabel}</em>
              </article>
            ))}
          </div>
          <p className={styles.leaderboardBoundary}>
            {leaderboardSnapshot.boundaryNote}
          </p>
        </div>
      </section>

      <section
        className={styles.repHomeSnapshotPanel}
        aria-labelledby="handoffs-title"
      >
        <div className={styles.sectionHeadingCompact}>
          <p className="section-heading__eyebrow">Next places</p>
          <h2 id="handoffs-title">Where deeper work belongs</h2>
        </div>
        <div className={styles.handoffGrid}>
          {dailyAction.adjacentHandoffs.map((handoff) => (
            <article key={handoff.label}>
              <strong>{handoff.label}</strong>
              <p>{handoff.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.planningPanel}
        aria-labelledby="local-planning-title"
      >
        <div className={styles.panelHeading}>
          <div>
            <p className="section-heading__eyebrow">Local planning panel</p>
            <h2 id="local-planning-title">
              Test one assumption and watch the local context change
            </h2>
          </div>
          <p>
            These controls are screen-local only. They do not persist, publish,
            assign work, mutate goals, or create official planning state.
          </p>
        </div>

        <div className={styles.controlGrid}>
          <label className={styles.controlCard}>
            <span>Review emphasis</span>
            <select
              aria-label="Local prototype review emphasis"
              value={selectedFocusMode}
              onChange={(event) =>
                setSelectedFocusMode(
                  event.target.value as LocalPrototypeDailyFocusMode,
                )
              }
            >
              {LOCAL_PROTOTYPE_DAILY_FOCUS_OPTIONS.map((option) => (
                <option key={option.focusMode} value={option.focusMode}>
                  {option.label}
                </option>
              ))}
            </select>
            <em>{dailyAction.selectedFocusOption.helperText}</em>
          </label>

          <label className={styles.controlCard}>
            <span>Planning target mode</span>
            <select
              aria-label="Local prototype planning target mode"
              value={selectedPlanningTargetMode}
              onChange={(event) =>
                setSelectedPlanningTargetMode(
                  event.target.value as LocalPrototypePlanningTargetMode,
                )
              }
            >
              {LOCAL_PROTOTYPE_PLANNING_TARGET_OPTIONS.map((option) => (
                <option
                  key={option.planningTargetMode}
                  value={option.planningTargetMode}
                >
                  {option.label}
                </option>
              ))}
            </select>
            <em>{dailyAction.selectedPlanningTargetOption.helperText}</em>
          </label>
        </div>

        <div className={styles.changePanel} aria-label="What changed">
          <div className={styles.changePanelHeading}>
            <span>What changed</span>
            <strong>{primaryMetric.stateDisplayLabel}</strong>
          </div>
          <div className={styles.changeGrid}>
            {dailyAction.controlImpactNotes.map((note) => (
              <article key={note.label}>
                <span>{note.label}</span>
                <strong>{note.value}</strong>
                <p>{note.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <details className={styles.reviewDetails}>
        <summary className={styles.reviewDetailsSummary}>
          Prototype review details
        </summary>
        <div className={styles.reviewDetailsBody}>
      <section className={styles.productSection} aria-labelledby="goal-title">
        <div className={styles.sectionHeadingCompact}>
          <p className="section-heading__eyebrow">Goal situation</p>
          <h2 id="goal-title">Target, progress, and planning context</h2>
          <p>
            The rep home separates the synthetic official target from the
            private planning target so the daily gap stays useful without
            becoming official truth.
          </p>
        </div>
        <div className={styles.productGrid}>
          {dailyAction.goalSituation.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
              <code>{item.source}</code>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.productSection}
        aria-labelledby="activity-snapshot-title"
      >
        <div className={styles.sectionHeadingCompact}>
          <p className="section-heading__eyebrow">Activity snapshot</p>
          <h2 id="activity-snapshot-title">Synthetic activity signals</h2>
          <p>
            Calls, quotes, talk time, pyramid hits, and sold items are
            source-backed prototype display concepts only.
          </p>
        </div>
        <div className={styles.activityGrid}>
          {dailyAction.activitySnapshot.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
              <code>{item.source}</code>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.productSection}
        aria-labelledby="attention-title"
      >
        <div className={styles.sectionHeadingCompact}>
          <p className="section-heading__eyebrow">What needs attention</p>
          <h2 id="attention-title">Visible gaps and protected review states</h2>
          <p>
            This summary groups display states for the rep only. It does not
            assign tasks, alert a manager, rank work, or create a workflow.
          </p>
        </div>
        <div className={styles.productGrid}>
          {dailyAction.attentionSummary.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
              <code>{item.source}</code>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.productSection}
        aria-labelledby="planning-interpretation-title"
      >
        <div className={styles.sectionHeadingCompact}>
          <p className="section-heading__eyebrow">What it takes</p>
          <h2 id="planning-interpretation-title">
            Local planning interpretation
          </h2>
          <p>
            Needed-today and what-it-takes language stays local, synthetic, and
            display-only. It is not an official formula engine.
          </p>
        </div>
        <div className={styles.productGrid}>
          {dailyAction.planningInterpretation.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
              <code>{item.source}</code>
            </article>
          ))}
        </div>
      </section>

      <section className="prototype-section" aria-labelledby="target-gap-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Metric detail</p>
          <h2 id="target-gap-title">Current local target detail</h2>
          <p className="section-heading__summary">
            Numeric gaps are local display helpers. Unknown and not-computable
            inputs stay visible and are not collapsed into zero.
          </p>
        </div>

        <div className={styles.metricGrid} aria-label="Local metric projections">
          {dailyAction.metricProjections.map((metric) => (
            <article
              className={`${styles.metricCard} ${getToneClass(
                metric.stateDisplayTone,
              )}`}
              key={metric.metricId}
            >
              <div className={styles.metricHeader}>
                <span>
                  {metric.metricId === primaryMetric.metricId
                    ? dailyAction.selectedFocusOption.emphasisLabel
                    : metric.groupLabel}
                </span>
                <strong>{metric.stateDisplayLabel}</strong>
              </div>
              <h3>{metric.label}</h3>
              <dl>
                <div>
                  <dt>Current</dt>
                  <dd>
                    {formatReviewMetricValue(
                      metric.currentDisplayValue,
                      metric.unitLabel,
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Local target</dt>
                  <dd>
                    {formatReviewMetricValue(
                      metric.localPrototypeTargetValue,
                      metric.unitLabel,
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Displayed gap</dt>
                  <dd>
                    {formatReviewMetricValue(
                      metric.displayGapValue,
                      metric.unitLabel,
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Today assist</dt>
                  <dd>
                    {formatReviewMetricValue(
                      metric.todayDisplayAssistValue,
                      metric.unitLabel,
                    )}
                  </dd>
                </div>
              </dl>
              <p>{metric.recommendationReason}</p>
              <p className={styles.rawState}>
                Raw review state: {metric.recommendationState}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="prototype-section"
        aria-labelledby="review-states-title"
      >
        <div className="section-heading">
          <p className="section-heading__eyebrow">Review states</p>
          <h2 id="review-states-title">Unknown and not-computable stay visible</h2>
          <p className="section-heading__summary">
            The lower review path keeps the prototype inspection details without
            making them the first thing a rep has to parse.
          </p>
        </div>

        <div className="prototype-metrics" aria-label="Local state summary">
          {dailyAction.stateSummary.map((summary) => (
            <article key={summary.groupLabel}>
              <span>{summary.groupLabel}</span>
              <strong>{summary.metricCount}</strong>
              <p>{summary.stateDisplayLabel}</p>
              <p>
                {summary.metricLabels.length > 0
                  ? summary.metricLabels.join(", ")
                  : "No metrics in this local prototype state."}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="prototype-section"
        aria-labelledby="local-boundary-title"
      >
        <div className="section-heading">
          <p className="section-heading__eyebrow">Local prototype boundary</p>
          <h2 id="local-boundary-title">Why this is still non-production</h2>
          <p className="section-heading__summary">
            B056/B057 refine the rep-facing focus interpretation path only.
            They do not create backend behavior, persistence, auth, official
            formulas, shared output, or real-data handling.
          </p>
        </div>

        <div className="boundary-panel">
          <article>
            <h3>Control boundaries</h3>
            <ul>
              <li>{dailyAction.localFocusControlBoundaryLabel}</li>
              <li>{dailyAction.localPlanningTargetControlBoundaryLabel}</li>
              <li>{dailyAction.officialTruthBoundaryLabel}</li>
            </ul>
          </article>
          <article>
            <h3>Legend and containment</h3>
            <ul>
              {[
                ...dailyAction.stateLegend,
                ...dailyAction.unavailableStateNotes,
                ...dailyAction.sourceBoundaryNotes,
              ].map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
        </div>
      </details>
    </>
  );
}
