import {
  ROSTER_REP_STATUS_BOUNDARY_NOTES,
  ROSTER_REP_STATUS_NON_OWNERSHIP_BOUNDARIES,
  ROSTER_REP_STATUS_PRESERVATION_RULES,
  ROSTER_REP_STATUS_SOURCE,
  ROSTER_REP_STATUS_VALUES,
} from "../roster-rep-status";

const boundaryItems = [
  "No customer data",
  "No Firestore or Firebase config",
  "No auth, deployment, or integrations",
  "No roster workflow or business logic"
];

const statusProjection = ROSTER_REP_STATUS_VALUES.map((status, index) => ({
  status,
  note: ROSTER_REP_STATUS_BOUNDARY_NOTES[index],
}));

export default function Home() {
  return (
    <main className="shell">
      <div className="shell__panel">
        <section className="shell__intro" aria-labelledby="shell-title">
          <p className="shell__eyebrow">Runtime foundation</p>
          <h1 id="shell-title">Zimmerman Performance Engine</h1>
          <p className="shell__summary">
            Static read-only projection of the lifecycle-owned roster/rep status
            boundary from {ROSTER_REP_STATUS_SOURCE}.
          </p>
          <div className="shell__status" aria-label="Scope boundaries">
            {boundaryItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section
          className="status-projection"
          aria-labelledby="status-projection-title"
        >
          <div className="section-heading">
            <p className="section-heading__eyebrow">Read-only boundary</p>
            <h2 id="status-projection-title">Roster/rep status values</h2>
          </div>
          <div className="status-grid">
            {statusProjection.map(({ status, note }) => (
              <article className="status-card" key={status}>
                <span className="status-card__value">{status}</span>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="boundary-grid" aria-label="Boundary rules">
          <div className="boundary-block">
            <h2>Preservation</h2>
            <ul>
              {ROSTER_REP_STATUS_PRESERVATION_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
          <div className="boundary-block">
            <h2>Non-ownership</h2>
            <ul>
              {ROSTER_REP_STATUS_NON_OWNERSHIP_BOUNDARIES.map((boundary) => (
                <li key={boundary}>{boundary}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
