const boundaryItems = [
  "No customer data",
  "No Firestore or Firebase config",
  "No auth, deployment, or integrations",
  "No roster workflow or business logic"
];

export default function Home() {
  return (
    <main className="shell">
      <section className="shell__panel" aria-labelledby="shell-title">
        <p className="shell__eyebrow">Runtime foundation</p>
        <h1 id="shell-title">Zimmerman Performance Engine</h1>
        <p className="shell__summary">
          Minimal Next.js app shell for the first B024-authorized runtime
          foundation artifact path.
        </p>
        <div className="shell__status" aria-label="Scope boundaries">
          {boundaryItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
