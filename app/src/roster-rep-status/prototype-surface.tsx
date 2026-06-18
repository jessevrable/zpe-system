import {
  ROSTER_REP_RECORD_READ_MODEL_NON_OWNERSHIP_BOUNDARIES,
  ROSTER_REP_STATUS_PRESERVATION_RULES,
} from "./boundary";
import { LocalPrototypeDailyActionControl } from "./daily-action-control";
import { SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION } from "./scenario-projection";

const prototypeLabels = [
  "B045 source-backed monthly pace prototype",
  "Synthetic values only",
  "Local prototype display assistance",
  "No real data, schema, API, auth, backend, or production persistence",
] as const;

const prototypeDetailNotes = [
  {
    title: "Source boundary",
    body: "The visible rep-home sections are mapped to ACTIVE app, identity, lifecycle, goals, activity, computation, output, and build-readiness source.",
  },
  {
    title: "Local-only product surface",
    body: "The page can help a rep understand a synthetic daily move without saving, publishing, assigning, ranking, scoring, or mutating operational truth.",
  },
  {
    title: "Protected states",
    body: "Unknown, unresolved, unavailable, and not-computable states stay visible and must not be flattened into zero.",
  },
] as const;

export function RosterRepStatusPrototypeSurface() {
  const projection = SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION;
  const dashboard = projection.dashboardSummary;

  return (
    <main className="shell prototype-shell">
      <div className="shell__panel prototype-shell__panel">
        <LocalPrototypeDailyActionControl />

        <section className="prototype-section" aria-labelledby="details-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Prototype details</p>
            <h2 id="details-title">Boundary and source trace</h2>
            <p className="section-heading__summary">
              These details stay available for review, but they no longer lead
              the product experience.
            </p>
          </div>

          <div className="shell__status" aria-label="Prototype boundaries">
            {prototypeLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>

          <div className="prototype-note-grid">
            {prototypeDetailNotes.map((note) => (
              <article key={note.title}>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="context-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Synthetic context</p>
            <h2 id="context-title">Roster scenario footprint</h2>
            <p className="section-heading__summary">
              The rep-home view still comes from module-local synthetic
              roster/rep scenarios. Scenario counts remain context only.
            </p>
          </div>

          <div className="prototype-metrics" aria-label="Synthetic context">
            <article>
              <span>Total synthetic scenarios</span>
              <strong>{dashboard.totalSyntheticScenarios}</strong>
              <p>No customer, user, rep, seed, migration, or production data.</p>
            </article>
            <article>
              <span>Scenario groups</span>
              <strong>{dashboard.scenarioGroupCount}</strong>
              <p>Static grouping only; not assignment or workflow behavior.</p>
            </article>
            <article>
              <span>Active selling scenarios</span>
              <strong>{dashboard.activeSellingScenarioCount}</strong>
              <p>Display context; not authorization or official output proof.</p>
            </article>
            <article>
              <span>Retained or historical</span>
              <strong>{dashboard.retainedOrHistoricalScenarioCount}</strong>
              <p>Historical continuity stays visible without deletion or ID reuse.</p>
            </article>
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="source-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Source boundary</p>
            <h2 id="source-title">What stays outside this prototype</h2>
            <p className="section-heading__summary">
              Boundary reminders are intentionally compact and review-oriented.
              They do not create app behavior, schema, auth, shared outputs, or
              official formulas.
            </p>
          </div>

          <div className="boundary-panel">
            <article>
              <h3>Lifecycle preservation</h3>
              <ul>
                {ROSTER_REP_STATUS_PRESERVATION_RULES.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Read-model non-ownership</h3>
              <ul>
                {ROSTER_REP_RECORD_READ_MODEL_NON_OWNERSHIP_BOUNDARIES.map(
                  (note) => (
                    <li key={note}>{note}</li>
                  ),
                )}
              </ul>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
