"use client";

import { useMemo, useState } from "react";

import {
  DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE,
  DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
  formatLocalPrototypeDisplayNumber,
  LOCAL_PROTOTYPE_DAILY_FOCUS_OPTIONS,
  LOCAL_PROTOTYPE_PLANNING_TARGET_OPTIONS,
  projectLocalPrototypeRepDailyActionForControls,
} from "./daily-action";
import type {
  LocalPrototypeDailyActionDisplayTone,
  LocalPrototypeDailyFocusMode,
  LocalPrototypeDisplayNumber,
  LocalPrototypePlanningTargetMode,
} from "./daily-action";
import styles from "./daily-action-control.module.css";

function formatMetricValue(
  value: LocalPrototypeDisplayNumber,
  unitLabel: string,
) {
  return `${formatLocalPrototypeDisplayNumber(value)}${
    typeof value === "number" ? ` ${unitLabel}` : ""
  }`;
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

export function LocalPrototypeDailyActionControl() {
  const [selectedFocusMode, setSelectedFocusMode] =
    useState<LocalPrototypeDailyFocusMode>(
      DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE,
    );
  const [selectedPlanningTargetMode, setSelectedPlanningTargetMode] =
    useState<LocalPrototypePlanningTargetMode>(
      DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
    );
  const dailyAction = useMemo(
    () =>
      projectLocalPrototypeRepDailyActionForControls(
        selectedFocusMode,
        selectedPlanningTargetMode,
      ),
    [selectedFocusMode, selectedPlanningTargetMode],
  );
  const primaryMetric = dailyAction.primaryMetric;
  const selectedRep = dailyAction.selectedSyntheticRep;
  const primaryMetricLabel = primaryMetric.label.toLowerCase();
  const visibleTodayGuidance = [
    `Primary move: ${primaryMetric.shortRecommendation}.`,
    `Why now: ${primaryMetric.gapLabel}.`,
    primaryMetric.nextFocus,
    "Keep unknown or not-computable prototype values visible; do not treat them as zero.",
  ];

  return (
    <>
      <section className={styles.repHome} aria-labelledby="rep-home-title">
        <div className={styles.repHomeHeader}>
          <div className={styles.todayMove}>
            <div className={styles.todayMoveHeader}>
              <p className="shell__eyebrow">
                B042 local prototype rep daily action
              </p>
              <span>{dailyAction.planningPeriodLabel}</span>
            </div>
            <h1 id="rep-home-title">What do I do today?</h1>
            <p className={styles.repHomeSummary}>
              For <strong>{selectedRep.syntheticDisplayName}</strong>, the
              local prototype recommends <strong>{primaryMetricLabel}</strong>{" "}
              because {primaryMetric.compactReason.toLowerCase()}.
            </p>
            <div
              className={styles.containmentStrip}
              aria-label="Local prototype containment"
            >
              <span>Local</span>
              <span>Synthetic</span>
              <span>Non-production</span>
              <span>Display assistance only</span>
            </div>
            <div className={styles.moveCallout}>
              <span>Do this today</span>
              <strong>{primaryMetric.shortRecommendation}</strong>
              <p>{primaryMetric.nextFocus}</p>
            </div>
            <ol className={styles.dailyStepList}>
              {visibleTodayGuidance.map((guidance) => (
                <li key={guidance}>{guidance}</li>
              ))}
            </ol>
            <div className={styles.statGrid} aria-label="Primary local target gap">
              <article>
                <span>Current</span>
                <strong>
                  {formatMetricValue(
                    primaryMetric.currentDisplayValue,
                    primaryMetric.unitLabel,
                  )}
                </strong>
              </article>
              <article>
                <span>Local target</span>
                <strong>
                  {formatMetricValue(
                    primaryMetric.localPrototypeTargetValue,
                    primaryMetric.unitLabel,
                  )}
                </strong>
              </article>
              <article>
                <span>Displayed gap</span>
                <strong>
                  {formatMetricValue(
                    primaryMetric.displayGapValue,
                    primaryMetric.unitLabel,
                  )}
                </strong>
              </article>
              <article>
                <span>Today assist</span>
                <strong>
                  {formatMetricValue(
                    primaryMetric.todayDisplayAssistValue,
                    primaryMetric.unitLabel,
                  )}
                </strong>
              </article>
            </div>
          </div>

          <div className={styles.contextStack}>
            <article className={styles.contextPanel}>
              <span>Selected synthetic rep</span>
              <strong>{selectedRep.syntheticRoleContextLabel}</strong>
              <p>{selectedRep.syntheticRepIdentityRef}</p>
              <p>Status context: {selectedRep.lifecycleStatus}</p>
            </article>
            <article className={styles.contextPanel}>
              <span>Current assumptions</span>
              <strong>{dailyAction.selectedFocusOption.shortLabel}</strong>
              <p>{dailyAction.selectedPlanningTargetOption.label}</p>
              <p>{dailyAction.planningTargetAdjustmentSummary}</p>
            </article>
            <div className={styles.prototypeBadge}>
              <span>Local prototype</span>
              <strong>Not saved, shared, official, or production</strong>
            </div>
          </div>
        </div>

        <div className={styles.boundaryChips} aria-label="Prototype boundary">
          <span>Synthetic values only</span>
          <span>Local display assistance</span>
          <span>No official formula or assignment</span>
          <span>No persistence, backend, auth, or real data</span>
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
              Test one assumption and watch the recommendation change
            </h2>
          </div>
          <p>
            These controls are screen-local only. They do not persist, publish,
            assign work, mutate goals, or create official planning state.
          </p>
        </div>

        <div className={styles.controlGrid}>
          <label className={styles.controlCard}>
            <span>Focus mode</span>
            <select
              aria-label="Local prototype daily focus mode"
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
                    {formatMetricValue(metric.currentDisplayValue, metric.unitLabel)}
                  </dd>
                </div>
                <div>
                  <dt>Local target</dt>
                  <dd>
                    {formatMetricValue(
                      metric.localPrototypeTargetValue,
                      metric.unitLabel,
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Displayed gap</dt>
                  <dd>
                    {formatMetricValue(metric.displayGapValue, metric.unitLabel)}
                  </dd>
                </div>
                <div>
                  <dt>Today assist</dt>
                  <dd>
                    {formatMetricValue(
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
            B042 improves the rep-facing local prototype path only. It does
            not create backend behavior, persistence, auth, official formulas,
            shared output, or real-data handling.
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
    </>
  );
}
