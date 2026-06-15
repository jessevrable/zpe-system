const boundaryItems = [
  "Dedicated static prototype route",
  "Expanded synthetic roster/rep scenarios",
  "Static synthetic performance snapshot",
  "No schema, API, auth, persistence, or workflow",
  "No forms, inputs, state, mutation, sync, or business logic",
];

export default function Home() {
  return (
    <main className="shell">
      <div className="shell__panel">
        <section className="shell__intro" aria-labelledby="shell-title">
          <p className="shell__eyebrow">Runtime foundation</p>
          <h1 id="shell-title">Zimmerman Performance Engine</h1>
          <p className="shell__summary">
            Static root summary for the B032 roster/rep status prototype
            expansion and the B033 rep performance snapshot prototype. The
            detailed inspection pages remain synthetic, read-only,
            deterministic, non-mutating, and non-production.
          </p>
          <div className="shell__status" aria-label="Scope boundaries">
            {boundaryItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <a className="shell__link" href="/roster-rep-status">
            Open roster/rep status prototype
          </a>
          <a className="shell__link shell__link--secondary" href="/rep-performance-snapshot">
            Open rep performance snapshot prototype
          </a>
        </section>
      </div>
    </main>
  );
}
