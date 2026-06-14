import {
  ROSTER_REP_RECORD_READ_MODEL_CONCEPTS,
  ROSTER_REP_RECORD_READ_MODEL_NON_OWNERSHIP_BOUNDARIES,
  ROSTER_REP_STATUS_NON_OWNERSHIP_BOUNDARIES,
  ROSTER_REP_STATUS_PRESERVATION_RULES,
} from "./boundary";
import { SYNTHETIC_ROSTER_REP_STATUS_READ_ONLY_PROJECTION } from "./projection";
import { RosterRepStatusReadOnlyDisplay } from "./read-only-display";

const prototypeLabels = [
  "Static prototype",
  "Synthetic records only",
  "Read-only and non-mutating",
  "No real data, schema, API, auth, or persistence",
] as const;

const blockedScopeNotes = [
  "No workflow, synchronization, recalculation, compensation, scoring, or business logic.",
  "No forms, inputs, filters, tabs, toggles, search, local React state, click handlers, or browser storage.",
  "No Firestore schema, collections, DTOs, payload contracts, API routes, server actions, auth claims, route guards, security rules, or deployment.",
  "No package, lockfile, dependency, config, generated inventory, executable test-runner, or app/tests changes.",
] as const;

const sourceReferenceNotes = [
  {
    source: "ZPE-BUILD-031",
    note: "Authorizes this later exact human-invoked static read-only prototype app surface scope.",
  },
  {
    source: "ZPE-BUILD-030",
    note: "Controls read-only UI display of the B029 synthetic projection.",
  },
  {
    source: "ZPE-BUILD-029",
    note: "Controls synthetic static data and deterministic read-only projection helpers.",
  },
  {
    source: "ZPE-LIFECYCLE-001",
    note: "Controls roster and rep status meanings.",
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
  const projection = SYNTHETIC_ROSTER_REP_STATUS_READ_ONLY_PROJECTION;
  const totalSyntheticRecords = projection.records.length;
  const activeLikeRecords = projection.records.filter(
    (record) => record.lifecycleStatus === "ACTIVE",
  ).length;
  const nonActiveRecords = totalSyntheticRecords - activeLikeRecords;

  return (
    <main className="shell prototype-shell">
      <div className="shell__panel prototype-shell__panel">
        <section className="prototype-hero" aria-labelledby="prototype-title">
          <p className="shell__eyebrow">Roster/rep status prototype</p>
          <h1 id="prototype-title">Static read-only roster/rep status surface</h1>
          <p className="shell__summary">
            B031-authorized synthetic prototype for inspecting the B029/B030
            roster/rep status projection. This page is non-production,
            deterministic, display-only, and non-mutating.
          </p>
          <div className="shell__status" aria-label="Prototype boundaries">
            {prototypeLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="summary-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Prototype overview</p>
            <h2 id="summary-title">Static projection summary</h2>
            <p className="section-heading__summary">
              Summary counts are derived only from the module-local synthetic
              projection and do not represent real users, customers, reps, seed
              data, migration data, or production evidence.
            </p>
          </div>

          <div className="prototype-metrics" aria-label="Static counts">
            <article>
              <span>Total synthetic records</span>
              <strong>{totalSyntheticRecords}</strong>
              <p>No real data or production data is included.</p>
            </article>
            <article>
              <span>Lifecycle statuses shown</span>
              <strong>{projection.statusSummary.length}</strong>
              <p>Statuses preserve ZPE-LIFECYCLE-001 meanings.</p>
            </article>
            <article>
              <span>Active synthetic records</span>
              <strong>{activeLikeRecords}</strong>
              <p>Display context only; not authorization or workflow proof.</p>
            </article>
            <article>
              <span>Non-active/test records</span>
              <strong>{nonActiveRecords}</strong>
              <p>Historical and test boundaries remain explicit.</p>
            </article>
          </div>
        </section>

        <RosterRepStatusReadOnlyDisplay />

        <section className="prototype-section" aria-labelledby="lifecycle-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Lifecycle overview</p>
            <h2 id="lifecycle-title">Status notes and preservation boundaries</h2>
            <p className="section-heading__summary">
              These notes restate lifecycle source boundaries for inspection;
              they do not create workflow, authorization, truth, sync,
              calculation, schema, or API behavior.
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

        <section className="prototype-section" aria-labelledby="concepts-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Read-model boundary</p>
            <h2 id="concepts-title">Conceptual roster/rep read-model references</h2>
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

        <section className="prototype-section" aria-labelledby="boundary-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Boundary notes</p>
            <h2 id="boundary-title">What this prototype is not</h2>
            <p className="section-heading__summary">
              The surface is intentionally non-operational: no real data, no
              schema, no API, no auth, no persistence, and no workflow.
            </p>
          </div>

          <div className="prototype-boundaries">
            <article>
              <h3>Lifecycle non-ownership</h3>
              <ul>
                {ROSTER_REP_STATUS_NON_OWNERSHIP_BOUNDARIES.map((note) => (
                  <li key={note}>{note}</li>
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

        <section className="prototype-section" aria-labelledby="blocked-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Blocked scope</p>
            <h2 id="blocked-title">Explicit B031 exclusions</h2>
            <p className="section-heading__summary">
              These reminders keep the prototype from being mistaken for broad
              app implementation, runtime workflow, or production readiness.
            </p>
          </div>

          <div className="prototype-note-grid">
            {blockedScopeNotes.map((note) => (
              <article key={note}>
                <h3>Blocked</h3>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="prototype-section" aria-labelledby="sources-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Source references</p>
            <h2 id="sources-title">Controlling route and boundary sources</h2>
            <p className="section-heading__summary">
              Source references are displayed as static review context only.
              They do not approve implementation expansion, source promotion, or
              merge.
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
