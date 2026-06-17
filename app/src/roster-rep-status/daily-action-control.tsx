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
  LocalPrototypeDailyFocusMode,
  LocalPrototypePlanningTargetMode,
} from "./daily-action";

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

  return (
    <>
      <section
        className="prototype-section"
        aria-labelledby="daily-action-title"
      >
        <div className="section-heading">
          <p className="section-heading__eyebrow">B046 local daily action</p>
          <h2 id="daily-action-title">What do I do today?</h2>
          <p className="section-heading__summary">
            Local prototype display assistance for one selected synthetic rep.
            The focus and planning-target selectors change only screen-local
            guidance; they are not persisted, shared, official, assigned,
            tracked, manager visible, or goal mutations.
          </p>
        </div>

        <div className="scenario-card-grid">
          <article className="scenario-card">
            <div className="scenario-card__header">
              <span>{dailyAction.selectedSyntheticRep.lifecycleStatus}</span>
              <code>
                {dailyAction.selectedSyntheticRep.syntheticScenarioId}
              </code>
            </div>
            <h4>{dailyAction.selectedSyntheticRep.syntheticDisplayName}</h4>
            <p className="scenario-card__identity">
              {dailyAction.selectedSyntheticRep.syntheticRepIdentityRef}
            </p>
            <dl>
              <div>
                <dt>Context</dt>
                <dd>
                  {dailyAction.selectedSyntheticRep.syntheticRoleContextLabel}
                </dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>{dailyAction.planningPeriodLabel}</dd>
              </div>
              <div>
                <dt>Target</dt>
                <dd>{dailyAction.selectedPlanningTargetOption.label}</dd>
              </div>
            </dl>
            <p className="scenario-card__boundary">
              {dailyAction.officialTruthBoundaryLabel}
            </p>
          </article>

          <article className="scenario-card">
            <div className="scenario-card__header">
              <span>Local focus control</span>
              <code>B045_LOCAL</code>
            </div>
            <h4>Choose a focus assumption</h4>
            <label>
              <span className="scenario-card__identity">Focus mode</span>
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
            </label>
            <p>{dailyAction.selectedFocusOption.helperText}</p>
            <p className="scenario-card__boundary">
              {dailyAction.localFocusControlBoundaryLabel}
            </p>
          </article>

          <article className="scenario-card">
            <div className="scenario-card__header">
              <span>Local target simulation</span>
              <code>B046_LOCAL</code>
            </div>
            <h4>Compare a planning target</h4>
            <label>
              <span className="scenario-card__identity">
                Planning target mode
              </span>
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
            </label>
            <p>{dailyAction.selectedPlanningTargetOption.helperText}</p>
            <p>{dailyAction.planningTargetAdjustmentSummary}</p>
            <p className="scenario-card__boundary">
              {dailyAction.localPlanningTargetControlBoundaryLabel}
            </p>
          </article>

          <article className="scenario-card">
            <div className="scenario-card__header">
              <span>{dailyAction.selectedFocusOption.emphasisLabel}</span>
              <code>{dailyAction.selectedFocusOption.shortLabel}</code>
            </div>
            <h4>{dailyAction.primaryMetric.label}</h4>
            <dl>
              <div>
                <dt>Current</dt>
                <dd>
                  {formatLocalPrototypeDisplayNumber(
                    dailyAction.primaryMetric.currentDisplayValue,
                  )}{" "}
                  {dailyAction.primaryMetric.unitLabel}
                </dd>
              </div>
              <div>
                <dt>Target</dt>
                <dd>
                  {formatLocalPrototypeDisplayNumber(
                    dailyAction.primaryMetric.localPrototypeTargetValue,
                  )}{" "}
                  {dailyAction.primaryMetric.unitLabel}
                </dd>
              </div>
              <div>
                <dt>Baseline</dt>
                <dd>
                  {formatLocalPrototypeDisplayNumber(
                    dailyAction.primaryMetric.baselineLocalPrototypeTargetValue,
                  )}{" "}
                  {dailyAction.primaryMetric.unitLabel}
                </dd>
              </div>
              <div>
                <dt>Gap</dt>
                <dd>{dailyAction.primaryMetric.gapLabel}</dd>
              </div>
              <div>
                <dt>State</dt>
                <dd>{dailyAction.primaryMetric.stateDisplayLabel}</dd>
              </div>
            </dl>
            <p>{dailyAction.primaryMetric.compactReason}</p>
            <p>{dailyAction.primaryMetric.nextFocus}</p>
            <p className="scenario-card__boundary">
              {dailyAction.selectedPlanningTargetOption.label};{" "}
              {dailyAction.selectedFocusOption.recommendationPrefix}:{" "}
              {dailyAction.primaryMetric.shortRecommendation}.
            </p>
          </article>

          <article className="scenario-card">
            <div className="scenario-card__header">
              <span>State summary</span>
              <code>LOCAL_ONLY</code>
            </div>
            <h4>Scan the metric set</h4>
            <dl>
              {dailyAction.stateSummary.map((summary) => (
                <div key={summary.groupLabel}>
                  <dt>{summary.groupLabel}</dt>
                  <dd>
                    {summary.metricCount}{" "}
                    {summary.metricCount === 1 ? "metric" : "metrics"}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="scenario-card__boundary">
              Labels are local prototype display labels, not official workflow
              or assignment states.
            </p>
          </article>
        </div>
      </section>

      <section className="prototype-section" aria-labelledby="daily-gap-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Display assistance</p>
          <h2 id="daily-gap-title">Current state, target, and visible gap</h2>
          <p className="section-heading__summary">
            Gaps are deterministic local subtraction helpers for this prototype
            surface only. Unknown and not-computable states remain visible.
          </p>
        </div>

        <div className="prototype-metrics" aria-label="B044 state summary">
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

        <div className="prototype-metrics" aria-label="B045 display values">
          {dailyAction.metricProjections.map((metric) => (
            <article key={metric.metricId}>
              <span>
                {metric.metricId === dailyAction.primaryMetric.metricId
                  ? dailyAction.selectedFocusOption.emphasisLabel
                  : metric.groupLabel}
              </span>
              <strong>
                {formatLocalPrototypeDisplayNumber(metric.displayGapValue)}
              </strong>
              <h3>{metric.label}</h3>
              <p>
                Current:{" "}
                {formatLocalPrototypeDisplayNumber(metric.currentDisplayValue)}{" "}
                | Target:{" "}
                {formatLocalPrototypeDisplayNumber(
                  metric.localPrototypeTargetValue,
                )}{" "}
                | Baseline:{" "}
                {formatLocalPrototypeDisplayNumber(
                  metric.baselineLocalPrototypeTargetValue,
                )}{" "}
                | Today:{" "}
                {formatLocalPrototypeDisplayNumber(metric.todayDisplayAssistValue)}
              </p>
              <p>
                Planning target: {dailyAction.selectedPlanningTargetOption.label}
                .
              </p>
              <p>
                {metric.stateDisplayLabel}: {metric.shortRecommendation}
              </p>
              <p>{metric.compactReason}</p>
              <p className="scenario-card__boundary">
                Raw review state: {metric.recommendationState}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="prototype-section"
        aria-labelledby="daily-guidance-title"
      >
        <div className="section-heading">
          <p className="section-heading__eyebrow">Guidance boundary</p>
          <h2 id="daily-guidance-title">Today-focused guidance</h2>
          <p className="section-heading__summary">
            Narrative guidance is local and prototype-only. It does not create
            official tasks, obligations, queues, workflows, activity tracking,
            or managerial commitments.
          </p>
        </div>

        <div className="boundary-panel">
          <article>
            <h3>Prototype guidance</h3>
            <ul>
              {dailyAction.todayGuidance.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Legend and containment</h3>
            <ul>
              {[
                ...dailyAction.stateLegend,
                ...dailyAction.unavailableStateNotes,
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
