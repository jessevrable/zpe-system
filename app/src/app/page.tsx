import Link from "next/link";

const productLoopItems = [
  {
    title: "See rep context",
    body: "Start from one synthetic rep and the local roster/rep status context already shown by the prototype.",
  },
  {
    title: "Select planning assumptions",
    body: "Adjust local focus mode and local planning target mode without saving, sharing, or mutating official goals.",
  },
  {
    title: "Read the target and gap",
    body: "See display-only target, gap, and today-assist values while unknown and not-computable states remain visible.",
  },
  {
    title: "Choose today focus",
    body: "Use the prototype recommendation to understand what the rep should focus on today.",
  },
] as const;

const workingDemoItems = [
  "Rep home demo",
  "Local focus control",
  "Local planning target control",
  "State-aware guidance",
  "Unknown/not-computable handling",
] as const;

const blockedDemoItems = [
  "Real data",
  "Persistence",
  "Backend",
  "Auth",
  "CRM/Allstate integrations",
  "Official scoring, compensation, or workflow",
] as const;

export default function Home() {
  return (
    <main className="shell entry-shell">
      <div className="shell__panel">
        <section className="shell__intro entry-hero" aria-labelledby="shell-title">
          <p className="shell__eyebrow">Local prototype entry</p>
          <h1 id="shell-title">Zimmerman Performance Engine</h1>
          <p className="shell__summary">
            ZPE is a local/prototype performance engine. The current working
            demo helps a rep answer &quot;what do I do today?&quot; using
            synthetic data only.
          </p>
          <p className="entry-hero__boundary">
            The demo is not production, not official, not persisted, and not
            connected to real systems.
          </p>
          <Link className="shell__link entry-hero__cta" href="/roster-rep-status">
            Open rep home demo
          </Link>
        </section>

        <section className="entry-section" aria-labelledby="product-loop-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Product loop</p>
            <h2 id="product-loop-title">Current prototype story</h2>
            <p className="section-heading__summary">
              The root experience points to the demo-worthy rep home surface
              without expanding production authority.
            </p>
          </div>
          <div className="entry-loop-grid">
            {productLoopItems.map((item) => (
              <article key={item.title}>
                <span>{item.title}</span>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="entry-section" aria-labelledby="demo-status-title">
          <div className="section-heading">
            <p className="section-heading__eyebrow">Current demo status</p>
            <h2 id="demo-status-title">What works, and what stays blocked</h2>
            <p className="section-heading__summary">
              B048 keeps the app entry local, synthetic, inspectable, and
              bounded to the existing prototype demo.
            </p>
          </div>
          <div className="entry-status-grid">
            <article>
              <h3>Working now</h3>
              <ul>
                {workingDemoItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Intentionally not included</h3>
              <ul>
                {blockedDemoItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
