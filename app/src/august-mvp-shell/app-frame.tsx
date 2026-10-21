import Link from "next/link";
import {
  AuthControls,
  ProtectedActivityAccess,
  ProtectedPersonalAccess,
} from "../auth";
import { ActivityEntryClient } from "./activity/activity-entry-client";
import { HomeActivityRepositoryStatus } from "./activity/home-activity-status";
import { surfaces, type CardTone, type SurfaceCard, type SurfaceId } from "./content";
import { GoalsPanel } from "./goals";
import { mvpSetupSurfaceSections, type MvpSetupSurfaceCard } from "./mvp-setup";
import { ActionRow, SurfaceBrand, SurfaceNavigation } from "./shell-navigation";
import { RepStatsPanel } from "./stats";

const toneClassNames: Record<CardTone, string> = {
  info: "august-card--info",
  safe: "august-card--safe",
  warning: "august-card--warning",
  blocked: "august-card--blocked",
};

type AugustMvpSurfacePageProps = {
  surfaceId: SurfaceId;
};

function BoundaryStrip({ status }: { status: string[] }) {
  return (
    <div className="august-boundary-strip" aria-label="Preview notes">
      {status.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function UnavailableDataSection({ id, title, body }: { id: string; title: string; body: string }) {
  return (
    <section className="august-section" aria-labelledby={`${id}-unavailable-title`}>
      <div className="section-heading">
        <p className="section-heading__eyebrow">Source unavailable</p>
        <h2 id={`${id}-unavailable-title`}>{title}</h2>
        <p className="section-heading__summary">{body}</p>
      </div>
    </section>
  );
}

function SurfaceCardView({ card }: { card: SurfaceCard }) {
  const toneClassName = toneClassNames[card.tone ?? "info"];
  const content = (
    <>
      <div className="august-card__head">
        <div>
          {card.eyebrow ? <span className="august-card__eyebrow">{card.eyebrow}</span> : null}
          <h3>{card.title}</h3>
        </div>
        {card.value ? <strong>{card.value}</strong> : null}
      </div>
      <p>{card.body}</p>
      {card.details ? (
        <dl className="august-detail-list">
          {card.details.map((detail) => (
            <div key={`${card.title}-${detail.label}`}>
              <dt>{detail.label}</dt>
              <dd>
                {detail.value}
                {detail.note ? <span>{detail.note}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {card.href && card.actionLabel ? (
        <span className="august-card__link">{card.actionLabel}</span>
      ) : null}
      {card.disabledAction ? (
        <button className="august-card__disabled" disabled type="button">
          {card.disabledAction}
        </button>
      ) : null}
    </>
  );

  if (card.href) {
    return (
      <Link className={`august-card august-card--linked ${toneClassName}`} href={card.href}>
        {content}
      </Link>
    );
  }

  return <article className={`august-card ${toneClassName}`}>{content}</article>;
}

function toSurfaceCard(card: MvpSetupSurfaceCard): SurfaceCard {
  return {
    body: card.body,
    details: card.details ? [...card.details] : undefined,
    disabledAction: card.disabledAction,
    eyebrow: card.eyebrow,
    title: card.title,
    tone: card.tone,
    value: card.value,
  };
}

function MvpSetupFoundationSections({ surfaceId }: { surfaceId: SurfaceId }) {
  const setupSections = mvpSetupSurfaceSections[surfaceId];

  return (
    <>
      {setupSections.map((section, index) => {
        const sectionId = `${surfaceId}-setup-section-${index}`;

        return (
          <section className="august-section" aria-labelledby={sectionId} key={section.title}>
            <div className="section-heading">
              <p className="section-heading__eyebrow">{section.eyebrow}</p>
              <h2 id={sectionId}>{section.title}</h2>
              <p className="section-heading__summary">{section.summary}</p>
            </div>
            <div className="august-grid">
              {section.cards.map((card) => (
                <SurfaceCardView card={toSurfaceCard(card)} key={card.title} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}

function SurfaceNarrativeSections({ surfaceId }: { surfaceId: SurfaceId }) {
  const surface = surfaces[surfaceId];

  return (
    <>
      {surface.sections.map((section, index) => {
        const sectionId = `${surface.id}-section-${index}`;

        return (
          <section className="august-section" aria-labelledby={sectionId} key={section.title}>
            <div className="section-heading">
              <p className="section-heading__eyebrow">{section.eyebrow}</p>
              <h2 id={sectionId}>{section.title}</h2>
              <p className="section-heading__summary">{section.summary}</p>
            </div>
            <div className="august-grid">
              {section.cards.map((card) => (
                <SurfaceCardView card={card} key={card.title} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}

function SurfaceSnapshotSection({ surfaceId }: { surfaceId: SurfaceId }) {
  const surface = surfaces[surfaceId];

  return (
    <section className="august-section" aria-labelledby={`${surface.id}-snapshot-title`}>
      <div className="section-heading">
        <p className="section-heading__eyebrow">Snapshot</p>
        <h2 id={`${surface.id}-snapshot-title`}>Current Page State</h2>
        <p className="section-heading__summary">
          Preview content for reviewing the page flow and navigation.
        </p>
      </div>
      <div className="august-grid august-grid--four">
        {surface.stats.map((card) => (
          <SurfaceCardView card={card} key={card.title} />
        ))}
      </div>
    </section>
  );
}

export function AugustMvpSurfacePage({ surfaceId }: AugustMvpSurfacePageProps) {
  const surface = surfaces[surfaceId];
  const shellClassName =
    surfaceId === "activity"
      ? "august-shell august-shell--activity"
      : surfaceId === "home"
        ? "august-shell august-shell--home"
        : "august-shell";

  return (
    <main className={shellClassName}>
      <div className="august-shell__inner">
        <header className="august-topbar">
          <SurfaceBrand />
          <SurfaceNavigation activeId={surfaceId} />
          <AuthControls />
        </header>

        <section className="august-hero" aria-labelledby={`${surface.id}-title`}>
          <div className="august-hero__copy">
            <p className="shell__eyebrow">{surface.eyebrow}</p>
            <h1 id={`${surface.id}-title`}>{surface.title}</h1>
            <p className="shell__summary">{surface.summary}</p>
            <ActionRow surfaceId={surfaceId} />
          </div>
          {surfaceId === "home" || surfaceId === "repStats" ? null : (
            <BoundaryStrip status={surface.status} />
          )}
        </section>

        {surfaceId === "activity" ? (
          <ProtectedActivityAccess>
            <ActivityEntryClient />
          </ProtectedActivityAccess>
        ) : surfaceId === "home" ? (
          <ProtectedPersonalAccess surfaceName="Home">
            <HomeActivityRepositoryStatus />
          </ProtectedPersonalAccess>
        ) : surfaceId === "goals" ? (
          <ProtectedPersonalAccess surfaceName="Goals">
            <GoalsPanel />
          </ProtectedPersonalAccess>
        ) : surfaceId === "repStats" ? (
          <ProtectedPersonalAccess surfaceName="Rep Stats">
            <RepStatsPanel />
          </ProtectedPersonalAccess>
        ) : surfaceId === "leaderboard" ? (
          <UnavailableDataSection id="leaderboard" title="Standings unavailable" body="There is no connected, authorized source for the current competition, eligible participants, scores, or standings. No rank is shown until those inputs are configured and verified." />
        ) : surfaceId === "operatingOverview" ? (
          <UnavailableDataSection id="operating-overview" title="Operating figures unavailable" body="There is no connected, authorized agency progress or assigned-team source for this view. Agency totals, support metrics, and the competition podium cannot be shown yet." />
        ) : (
          <>
            <SurfaceSnapshotSection surfaceId={surfaceId} />
            <MvpSetupFoundationSections surfaceId={surfaceId} />

            <SurfaceNarrativeSections surfaceId={surfaceId} />
          </>
        )}

        {surfaceId === "activity" || surfaceId === "home" || surfaceId === "repStats" || surfaceId === "leaderboard" || surfaceId === "operatingOverview" ? null : (
          <section className="august-section" aria-labelledby={`${surface.id}-protected-title`}>
            <div className="section-heading">
              <p className="section-heading__eyebrow">States</p>
              <h2 id={`${surface.id}-protected-title`}>What Stays Clear</h2>
            </div>
            <div className="august-protected-list">
              {surface.protectedStates.map((item) => (
                <article key={item}>
                  <span>State</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
