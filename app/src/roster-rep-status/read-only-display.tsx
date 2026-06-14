import { SYNTHETIC_ROSTER_REP_STATUS_READ_ONLY_PROJECTION } from "./projection";

const readOnlyBoundaryNotes = [
  "Synthetic, non-production roster/rep projection only.",
  "Display-only context; not source truth, authorization, schema, API, or persistence.",
  "No forms, input, mutation, sync, recalculation, scoring, compensation, or workflow behavior.",
] as const;

export function RosterRepStatusReadOnlyDisplay() {
  const projection = SYNTHETIC_ROSTER_REP_STATUS_READ_ONLY_PROJECTION;

  return (
    <section
      className="projection-display"
      aria-labelledby="projection-display-title"
    >
      <div className="section-heading">
        <p className="section-heading__eyebrow">Synthetic read-only display</p>
        <h2 id="projection-display-title">Roster/rep status projection</h2>
        <p className="section-heading__summary">
          B029 module-local projection rendered as static display context.
        </p>
      </div>

      <div className="projection-display__notes" aria-label="Display boundary">
        {readOnlyBoundaryNotes.map((note) => (
          <span key={note}>{note}</span>
        ))}
      </div>

      <div className="projection-summary" aria-label="Status summary">
        {projection.statusSummary.map((item) => (
          <article
            className="projection-summary__item"
            key={item.lifecycleStatus}
          >
            <span className="projection-summary__status">
              {item.lifecycleStatus}
            </span>
            <strong>{item.syntheticRecordCount}</strong>
            <p>{item.lifecycleStatusNote}</p>
          </article>
        ))}
      </div>

      <div className="projection-records" aria-label="Synthetic rep records">
        {projection.records.map((record) => (
          <article
            className="projection-record"
            key={record.syntheticRepIdentityRef}
          >
            <div>
              <h3>{record.syntheticDisplayName}</h3>
              <p>{record.syntheticRepIdentityRef}</p>
            </div>
            <dl>
              <div>
                <dt>Status</dt>
                <dd>{record.lifecycleStatus}</dd>
              </div>
              <div>
                <dt>Concept</dt>
                <dd>{record.conceptLabel}</dd>
              </div>
              <div>
                <dt>Identity source</dt>
                <dd>{record.identityContextSource}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <footer className="projection-display__footer">
        <span>Sources</span>
        {projection.sourceReferences.map((source) => (
          <code key={source}>{source}</code>
        ))}
      </footer>
    </section>
  );
}
