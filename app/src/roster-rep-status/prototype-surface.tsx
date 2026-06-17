import {
  ROSTER_REP_RECORD_READ_MODEL_CONCEPTS,
  ROSTER_REP_RECORD_READ_MODEL_NON_OWNERSHIP_BOUNDARIES,
  ROSTER_REP_STATUS_PRESERVATION_RULES,
} from "./boundary";
import {
  formatLocalPrototypeDisplayNumber,
  LOCAL_PROTOTYPE_REP_DAILY_ACTION_PROJECTION,
} from "./daily-action";
import { SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION } from "./scenario-projection";

const prototypeLabels = [
  "B032 static expansion",
  "Synthetic scenarios only",
  "Read-only projections",
  "No real data, schema, API, auth, or persistence",
] as const;

const b032BoundaryReminders = [
  "Scenario groups are static display/projection groups only.",
  "Projection helpers are deterministic, read-only, non-mutating, and module-local.",
  "Lifecycle status is preserved from ZPE-LIFECYCLE-001 without reinterpretation.",
  "Displayable context is not source truth, authorization, official state, schema, API, or UI state contract.",
] as const;

const sourceReferenceNotes = [
  {
    source: "ZPE-BUILD-032",
    note: "Authorizes this later exact human-invoked static synthetic scenario data and projection expansion.",
  },
  {
    source: "ZPE-BUILD-031",
    note: "Controls the static read-only prototype app surface that this tranche expands.",
  },
  {
    source: "ZPE-BUILD-030",
    note: "Controls read-only UI display of synthetic roster/rep projection context.",
  },
  {
    source: "ZPE-BUILD-029",
    note: "Controls module-local synthetic static data and deterministic read-only projection helpers.",
  },
  {
    source: "ZPE-LIFECYCLE-001",
    note: "Controls roster and rep lifecycle status meanings.",
  },
  {
    source: "ZPE-LIFECYCLE-002",
    note: "Controls roster/rep record and read-model boundary meaning.",
  },
  {
    source: "ZPE-IDENTITY-001",
    note: "Controls identity-owned user, rep, and user-to-rep mapping context.",
  },
  {
    source: "ZPE-APP-002",
    note: "Controls display versus authority and official-state boundaries.",
  },
] as const;

export function RosterRepStatusPrototypeSurface() {
  const projection = SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION;
  const dashboard = projection.dashboardSummary;
  const dailyAction = LOCAL_PROTOTYPE_REP_DAILY_ACTION_PROJECTION;

  return (
    <main className="shell prototype-shell">
      <div className="shell__panel prototype-shell__panel">
        <section className="prototype-hero" aria-labelledby="prototype-title">
          <p className="shell__eyebrow">Roster/rep status prototype</p>
          <h1 id="prototype-title">Static synthetic roster/rep scenarios</h1>
          <p className="shell__summary">
            B032-authorized synthetic prototype expansion for inspecting richer
            roster/rep scenarios, static groups, lifecycle distribution,
            dashboard helpers, and source-boundary reminders.
          </p>
          <div className="shell__status" aria-label="Prototype boundaries">
            {prototypeLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="daily-action-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">B042 local daily action</p>
            <h2 id="daily-action-title">What do I do today?</h2>
            <p className="section-heading__summary">
              Local prototype display assistance for one selected synthetic rep.
              These values are not official state, official formulas,
              production persistence, shared output, compensation, scoring, or
              workflow assignment.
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
                    {
                      dailyAction.selectedSyntheticRep
                        .syntheticRoleContextLabel
                    }
                  </dd>
                </div>
                <div>
                  <dt>Period</dt>
                  <dd>{dailyAction.planningPeriodLabel}</dd>
                </div>
                <div>
                  <dt>Target</dt>
                  <dd>{dailyAction.planningTargetLabel}</dd>
                </div>
              </dl>
              <p className="scenario-card__boundary">
                {dailyAction.officialTruthBoundaryLabel}
              </p>
            </article>

            <article className="scenario-card">
              <div className="scenario-card__header">
                <span>Today focus</span>
                <code>B042_LOCAL</code>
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
                Labels are local prototype display labels, not official
                workflow or assignment states.
              </p>
            </article>
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="daily-gap-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Display assistance</p>
            <h2 id="daily-gap-title">Current state, target, and visible gap</h2>
            <p className="section-heading__summary">
              Gaps are deterministic local subtraction helpers for this
              prototype surface only. Unknown and not-computable states remain
              visible.
            </p>
          </div>

          <div
            className="prototype-metrics"
            aria-label="B044 state summary"
          >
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

          <div className="prototype-metrics" aria-label="B042 display values">
            {dailyAction.metricProjections.map((metric) => (
              <article key={metric.metricId}>
                <span>{metric.groupLabel}</span>
                <strong>
                  {formatLocalPrototypeDisplayNumber(metric.displayGapValue)}
                </strong>
                <h3>{metric.label}</h3>
                <p>
                  Current:{" "}
                  {formatLocalPrototypeDisplayNumber(
                    metric.currentDisplayValue,
                  )}{" "}
                  | Target:{" "}
                  {formatLocalPrototypeDisplayNumber(
                    metric.localPrototypeTargetValue,
                  )}{" "}
                  | Today:{" "}
                  {formatLocalPrototypeDisplayNumber(
                    metric.todayDisplayAssistValue,
                  )}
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
              Narrative guidance is local and prototype-only. It does not
              create official tasks, obligations, queues, workflows, activity
              tracking, or managerial commitments.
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

        <section
          className="prototype-section"
          aria-labelledby="dashboard-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Static dashboard</p>
            <h2 id="dashboard-title">B032 synthetic summary</h2>
            <p className="section-heading__summary">
              These dashboard values are deterministic helper output from
              module-local synthetic scenarios only. They are not operational
              metrics, scoring, compensation, workflow, or business logic.
            </p>
          </div>

          <div className="prototype-metrics" aria-label="Static dashboard">
            <article>
              <span>Total synthetic scenarios</span>
              <strong>{dashboard.totalSyntheticScenarios}</strong>
              <p>No real customer, user, rep, seed, migration, or production data.</p>
            </article>
            <article>
              <span>Scenario groups</span>
              <strong>{dashboard.scenarioGroupCount}</strong>
              <p>All B032-authorized static scenario groups are represented.</p>
            </article>
            <article>
              <span>Active selling scenarios</span>
              <strong>{dashboard.activeSellingScenarioCount}</strong>
              <p>Display-only context; not authorization or workflow proof.</p>
            </article>
            <article>
              <span>Retained or historical</span>
              <strong>{dashboard.retainedOrHistoricalScenarioCount}</strong>
              <p>Historical continuity stays visible without deletion or ID reuse.</p>
            </article>
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="groups-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Scenario group overview</p>
            <h2 id="groups-title">Static scenario groups</h2>
            <p className="section-heading__summary">
              Groups organize synthetic display context only. They do not define
              workflow state, route access, hierarchy, assignment, schema fields,
              API resources, persistence collections, or production status.
            </p>
          </div>

          <div className="scenario-group-grid">
            {projection.groupSummaries.map((summary) => (
              <article key={summary.scenarioGroup}>
                <span>{summary.scenarioGroup}</span>
                <strong>{summary.syntheticScenarioCount}</strong>
                <p>
                  Status context:{" "}
                  {summary.lifecycleStatuses.length > 0
                    ? summary.lifecycleStatuses.join(", ")
                    : "none"}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="distribution-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Lifecycle distribution</p>
            <h2 id="distribution-title">Status-count projection</h2>
            <p className="section-heading__summary">
              Counts preserve lifecycle status meanings from ZPE-LIFECYCLE-001
              and do not create eligibility, authorization, output, sync, or
              calculation behavior.
            </p>
          </div>

          <div className="lifecycle-distribution">
            {projection.lifecycleStatusCounts.map((item) => (
              <article key={item.lifecycleStatus}>
                <span>{item.lifecycleStatus}</span>
                <strong>{item.syntheticScenarioCount}</strong>
                <p>{item.lifecycleStatusNote}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="scenarios-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Synthetic scenarios</p>
            <h2 id="scenarios-title">Richer static roster/rep cards</h2>
            <p className="section-heading__summary">
              Every card is non-production prototype display context. Scenario
              text is narrative only and does not create seed data, migration
              data, database records, DTOs, API payloads, or test fixtures.
            </p>
          </div>

          <div className="scenario-section-stack">
            {projection.scenarioSections.map((section) => (
              <section
                className="scenario-section"
                aria-label={section.scenarioGroup}
                key={section.scenarioGroup}
              >
                <div className="scenario-section__heading">
                  <h3>{section.scenarioGroup}</h3>
                  <span>{section.summary.syntheticScenarioCount} synthetic</span>
                </div>
                <div className="scenario-card-grid">
                  {section.scenarios.map((scenario) => (
                    <article
                      className="scenario-card"
                      key={scenario.syntheticScenarioId}
                    >
                      <div className="scenario-card__header">
                        <span>{scenario.lifecycleStatus}</span>
                        <code>{scenario.syntheticScenarioId}</code>
                      </div>
                      <h4>{scenario.syntheticDisplayName}</h4>
                      <p className="scenario-card__identity">
                        {scenario.syntheticRepIdentityRef}
                      </p>
                      <dl>
                        <div>
                          <dt>Group</dt>
                          <dd>{scenario.scenarioGroup}</dd>
                        </div>
                        <div>
                          <dt>Context</dt>
                          <dd>{scenario.syntheticRoleContextLabel}</dd>
                        </div>
                      </dl>
                      <p>{scenario.staticPrototypeNarrative}</p>
                      <p className="scenario-card__boundary">
                        {scenario.staticBoundaryNote}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="boundary-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Source and boundary</p>
            <h2 id="boundary-title">Projection boundary panel</h2>
            <p className="section-heading__summary">
              Source and boundary helpers expose static review context only.
              They do not create domain meaning or approve implementation
              expansion.
            </p>
          </div>

          <div className="boundary-panel">
            <article>
              <h3>B032 boundary reminders</h3>
              <ul>
                {b032BoundaryReminders.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Lifecycle and read-model non-ownership</h3>
              <ul>
                {[
                  ...projection.sourceBoundaryProjection.boundaryNotes,
                  ...ROSTER_REP_RECORD_READ_MODEL_NON_OWNERSHIP_BOUNDARIES,
                ].map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="concepts-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Read-model references</p>
            <h2 id="concepts-title">Conceptual source references</h2>
            <p className="section-heading__summary">
              Concept references remain source-boundary language, not database
              records, field names, API payloads, DTOs, or UI state contracts.
            </p>
          </div>

          <div className="prototype-concepts">
            {ROSTER_REP_RECORD_READ_MODEL_CONCEPTS.map((entry) => (
              <article key={entry.concept}>
                <span>{entry.source}</span>
                <h3>{entry.label}</h3>
                <p>{entry.boundary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="preserve-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Preservation</p>
            <h2 id="preserve-title">Lifecycle preservation notes</h2>
            <p className="section-heading__summary">
              Preservation notes restate source boundaries for inspection only.
              They do not create runtime transition, approval, workflow, sync,
              recalculation, or mutation behavior.
            </p>
          </div>

          <div className="prototype-note-grid">
            {ROSTER_REP_STATUS_PRESERVATION_RULES.map((rule) => (
              <article key={rule}>
                <h3>Preservation</h3>
                <p>{rule}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="blocked-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Blocked scope</p>
            <h2 id="blocked-title">Explicit B032 exclusions</h2>
            <p className="section-heading__summary">
              These exclusions keep the prototype from becoming runtime
              implementation, data design, interactive presentation state, or
              production readiness.
            </p>
          </div>

          <div className="blocked-scope-grid">
            {projection.sourceBoundaryProjection.blockedScopeReminder.map(
              (note) => (
                <article key={note}>
                  <h3>Blocked</h3>
                  <p>{note}</p>
                </article>
              ),
            )}
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="sources-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Source references</p>
            <h2 id="sources-title">Controlling route and boundary sources</h2>
            <p className="section-heading__summary">
              Source references are displayed as static review context only.
              Human review remains required for approval, readiness, promotion,
              and merge.
            </p>
          </div>

          <div className="prototype-sources">
            {sourceReferenceNotes.map((item) => (
              <article key={item.source}>
                <code>{item.source}</code>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
