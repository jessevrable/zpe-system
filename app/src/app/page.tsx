import { RosterRepStatusReadOnlyDisplay } from "../roster-rep-status";

const boundaryItems = [
  "Synthetic data only",
  "Read-only static display",
  "No schema, API, auth, or persistence",
  "No workflow, mutation, sync, or business logic"
];

export default function Home() {
  return (
    <main className="shell">
      <div className="shell__panel">
        <section className="shell__intro" aria-labelledby="shell-title">
          <p className="shell__eyebrow">Runtime foundation</p>
          <h1 id="shell-title">Zimmerman Performance Engine</h1>
          <p className="shell__summary">
            Static B030 display of the B029 synthetic roster/rep status
            projection. This surface is non-production, read-only, and
            display-only.
          </p>
          <div className="shell__status" aria-label="Scope boundaries">
            {boundaryItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <RosterRepStatusReadOnlyDisplay />
      </div>
    </main>
  );
}
