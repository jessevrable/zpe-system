const boundaryItems = [
  "Dedicated static prototype route",
  "Expanded synthetic roster/rep scenarios",
  "Static synthetic performance snapshot",
  "B035 local persisted rep and goal foundation",
  "No schema, API, auth, production persistence, or workflow",
  "No delete, activity tracking, sync, formulas, or business logic",
];

export default function Home() {
  return (
    <main className="shell">
      <div className="shell__panel">
        <section className="shell__intro" aria-labelledby="shell-title">
          <p className="shell__eyebrow">Runtime foundation</p>
          <h1 id="shell-title">Zimmerman Performance Engine</h1>
          <p className="shell__summary">
            Root summary for the B032 roster/rep status prototype expansion,
            the B033 rep performance snapshot prototype, and the B035 local
            persisted rep and goal foundation. The inspection pages remain
            deterministic, bounded, and non-production.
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
          <a className="shell__link shell__link--tertiary" href="/persisted-rep-goal-foundation">
            Open B035 persisted foundation
          </a>
        </section>
      </div>
    </main>
  );
}
