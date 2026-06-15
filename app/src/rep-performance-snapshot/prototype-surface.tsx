import {
  REP_PERFORMANCE_SNAPSHOT_BOUNDARY_LABEL,
  REP_PERFORMANCE_SNAPSHOT_BOUNDARY_REMINDERS,
} from "./boundary";
import { SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROJECTION } from "./projection";

const prototypeLabels = [
  "B033 static implementation tranche",
  "Synthetic records only",
  "Read-only deterministic display",
  "No CRM, Allstate, production, schema, API, auth, or persistence",
] as const;

const blockedScopeHighlights = [
  "No official formulas, scorecards, goals, targets, compensation, ranking, or leaderboard logic.",
  "No real customer, user, rep, CRM, Allstate, financial, seed, migration, or production data.",
  "No forms, inputs, search, filters, tabs, toggles, click handlers, state, effects, or browser storage.",
  "No workflow, synchronization, recalculation, mutation, telemetry, route guard, or deployment behavior.",
] as const;

export function RepPerformanceSnapshotPrototypeSurface() {
  const projection = SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROJECTION;
  const dashboard = projection.dashboardSummary;

  return (
    <main className="shell prototype-shell performance-snapshot">
      <div className="shell__panel prototype-shell__panel">
        <section
          className="prototype-hero performance-snapshot__hero"
          aria-labelledby="performance-snapshot-title"
        >
          <p className="shell__eyebrow">Rep performance snapshot prototype</p>
          <h1 id="performance-snapshot-title">
            {REP_PERFORMANCE_SNAPSHOT_BOUNDARY_LABEL}
          </h1>
          <p className="shell__summary">
            B033-authorized static prototype surface for calls, quotes, talk
            time, pyramid hits, targets, gaps, attention summaries, and a
            dashboard-style snapshot. Every value is synthetic, deterministic,
            read-only, visibly non-production, and display-only.
          </p>
          <div className="shell__status" aria-label="Prototype boundaries">
            {prototypeLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="snapshot-dashboard-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Static dashboard summary</p>
            <h2 id="snapshot-dashboard-title">{dashboard.label}</h2>
            <p className="section-heading__summary">
              Totals are static prototype summaries assembled from synthetic
              records. They are not official shared output behavior, formula
              results, operational truth, targets, rankings, or scorecards.
            </p>
          </div>

          <div className="performance-dashboard-grid">
            <article>
              <span>Synthetic snapshots</span>
              <strong>{dashboard.totalSyntheticSnapshots}</strong>
              <p>{dashboard.boundaryNote}</p>
            </article>
            <article>
              <span>Static calls</span>
              <strong>{dashboard.totalStaticCalls}</strong>
              <p>Display total only; no official call log or formula.</p>
            </article>
            <article>
              <span>Static quotes</span>
              <strong>{dashboard.totalStaticQuotes}</strong>
              <p>Display total only; no CRM, Allstate, or official quote source.</p>
            </article>
            <article>
              <span>Static talk time</span>
              <strong>{dashboard.totalStaticTalkTimeMinutes}</strong>
              <p>Minutes shown as synthetic prototype display context.</p>
            </article>
            <article>
              <span>Static pyramid hits</span>
              <strong>{dashboard.totalStaticPyramidHits}</strong>
              <p>No official pyramid eligibility, streak, scoring, or payout.</p>
            </article>
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="snapshot-cards-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Synthetic rep cards</p>
            <h2 id="snapshot-cards-title">Static rep performance cards</h2>
            <p className="section-heading__summary">
              These cards show prototype-only calls, quotes, talk time, pyramid
              hits, target examples, gap examples, and attention summaries. They
              do not define official metric truth or production dashboard
              behavior.
            </p>
          </div>

          <div className="performance-card-grid">
            {projection.performanceSnapshotCards.map((card) => (
              <article
                className="performance-card"
                key={card.syntheticSnapshotId}
              >
                <div className="performance-card__header">
                  <span>{card.snapshotWindowLabel}</span>
                  <code>{card.syntheticRepId}</code>
                </div>
                <h3>{card.syntheticDisplayName}</h3>
                <p>{card.staticDashboardSummaryLabel}</p>

                <div className="performance-card__metrics">
                  {card.metrics.map((metric) => (
                    <div key={metric.metricKey}>
                      <span>{metric.label}</span>
                      <strong>
                        {metric.staticPrototypeTotal} {metric.unitLabel}
                      </strong>
                      <p>
                        Static target example:{" "}
                        {metric.staticPrototypeTargetExampleTotal}; static gap
                        example: {metric.staticPrototypeGapExampleTotal}.
                      </p>
                    </div>
                  ))}
                </div>

                <div className="performance-card__attention">
                  <span>{card.staticAttentionSummary.attentionGroup}</span>
                  <strong>{card.staticAttentionSummary.label}</strong>
                  <p>{card.staticAttentionSummary.summary}</p>
                </div>

                <p className="performance-card__boundary">
                  {card.staticBoundaryNote}
                </p>
                <p className="performance-card__boundary">
                  {card.representationLimit}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="metric-overview-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Metric snapshot overview</p>
            <h2 id="metric-overview-title">Static metric display sections</h2>
            <p className="section-heading__summary">
              Metric sections are deterministic display groupings only. They do
              not define official calculations, goal progress, target values, or
              output consumption eligibility.
            </p>
          </div>

          <div className="performance-metric-grid">
            {projection.metricOverview.map((metric) => (
              <article key={metric.metricKey}>
                <span>{metric.label}</span>
                <strong>
                  {metric.staticPrototypeTotal} {metric.unitLabel}
                </strong>
                <dl>
                  <div>
                    <dt>Static target</dt>
                    <dd>{metric.staticPrototypeTargetExampleTotal}</dd>
                  </div>
                  <div>
                    <dt>Static gap</dt>
                    <dd>{metric.staticPrototypeGapExampleTotal}</dd>
                  </div>
                </dl>
                <p>{metric.boundaryNote}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="target-gap-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Target and gap examples</p>
            <h2 id="target-gap-title">Static target/gap prototype panel</h2>
            <p className="section-heading__summary">
              Target and gap values are fake display examples. They are not
              official goals, official targets, formula outputs, planning
              targets, coaching assignments, or required actions.
            </p>
          </div>

          <div className="performance-gap-grid">
            {projection.targetGapSummaries.map((summary) => (
              <article key={summary.syntheticRepId}>
                <h3>{summary.syntheticDisplayName}</h3>
                <p>{summary.gapSummaryLabel}</p>
                <dl>
                  {summary.gapItems.map((item) => (
                    <div key={item.metricKey}>
                      <dt>{item.label}</dt>
                      <dd>
                        {item.staticPrototypeGapExample} {item.unitLabel}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="attention-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">What needs attention</p>
            <h2 id="attention-title">Static attention summary groups</h2>
            <p className="section-heading__summary">
              Attention groups are prototype labels only. They do not create
              alerts, notifications, prioritization algorithms, coaching
              workflows, manager tasks, ranking, or performance management.
            </p>
          </div>

          <div className="performance-attention-grid">
            {projection.attentionSummaryGroups.map((group) => (
              <article key={group.attentionGroup}>
                <span>{group.attentionGroup}</span>
                <strong>{group.syntheticSnapshotCount}</strong>
                <p>
                  {group.labels.length > 0
                    ? group.labels.join("; ")
                    : "No synthetic records currently use this static attention label."}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="snapshot-boundary-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Source and boundary</p>
            <h2 id="snapshot-boundary-title">Static source reminders</h2>
            <p className="section-heading__summary">
              Source references keep adjacent authority visible without
              redefining metrics, goals, formulas, outputs, or runtime state.
            </p>
          </div>

          <div className="performance-boundary-grid">
            {REP_PERFORMANCE_SNAPSHOT_BOUNDARY_REMINDERS.map((note) => (
              <article key={note}>
                <h3>Boundary reminder</h3>
                <p>{note}</p>
              </article>
            ))}
          </div>

          <div className="performance-source-grid">
            {projection.sourceReferences.map((source) => (
              <article key={source}>
                <code>{source}</code>
                <p>
                  Static review context only; this prototype does not transfer
                  or redefine the source authority owned by this document.
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="prototype-section"
          aria-labelledby="snapshot-blocked-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Blocked scope</p>
            <h2 id="snapshot-blocked-title">B033 exclusions kept out</h2>
            <p className="section-heading__summary">
              The prototype remains static and non-operational. These exclusions
              are not implemented anywhere in this tranche.
            </p>
          </div>

          <div className="blocked-scope-grid">
            {blockedScopeHighlights.map((note) => (
              <article key={note}>
                <h3>Blocked</h3>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
