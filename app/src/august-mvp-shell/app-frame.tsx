import Link from "next/link";
import {
  AgencySetupNavigationLink,
  AuthControls,
  ProtectedActivityAccess,
  ProtectedPersonalAccess,
} from "../auth";
import { ActivityEntryClient } from "./activity/activity-entry-client";
import { HomeActivityRepositoryStatus } from "./activity/home-activity-status";
import { navItems, surfaces, type CardTone, type SurfaceCard, type SurfaceId } from "./content";
import { GoalsPanel } from "./goals";
import {
  LeaderboardPanel,
  OperatingOverviewCompetitionPodium,
} from "./leaderboard";
import { mvpSetupSurfaceSections, type MvpSetupSurfaceCard } from "./mvp-setup";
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

function SurfaceNavigation({ activeId }: { activeId: SurfaceId }) {
  return (
    <nav className="august-nav" aria-label="August MVP navigation">
      {navItems.map((item) =>
        item.id === "agencySetup" ? (
          <AgencySetupNavigationLink active={item.id === activeId} key={item.id} />
        ) : (
          <Link
            aria-current={item.id === activeId ? "page" : undefined}
            className="august-nav__link"
            data-nav-item={item.id}
            href={item.href}
            key={item.id}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

function ActionRow({ surfaceId }: { surfaceId: SurfaceId }) {
  const surface = surfaces[surfaceId];

  return (
    <div className="august-actions" aria-label={`${surface.title} actions`}>
      {surface.actions.map((action) => (
        <Link
          className={
            action.variant === "primary"
              ? "august-button august-button--primary"
              : action.variant === "secondary"
                ? "august-button august-button--secondary"
                : "august-button"
          }
          href={action.href}
          key={`${surface.id}-${action.href}-${action.label}`}
        >
          {action.label}
        </Link>
      ))}
    </div>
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
          <Link className="august-brand" href="/">
            <span>Zimmerman Performance Engine</span>
            <strong>August MVP</strong>
          </Link>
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
          <>
            <LeaderboardPanel />
            <MvpSetupFoundationSections surfaceId={surfaceId} />
            <SurfaceNarrativeSections surfaceId={surfaceId} />
          </>
        ) : surfaceId === "operatingOverview" ? (
          <>
            <OperatingOverviewCompetitionPodium />
            <SurfaceSnapshotSection surfaceId={surfaceId} />
            <MvpSetupFoundationSections surfaceId={surfaceId} />
            <SurfaceNarrativeSections surfaceId={surfaceId} />
          </>
        ) : (
          <>
            <SurfaceSnapshotSection surfaceId={surfaceId} />
            <MvpSetupFoundationSections surfaceId={surfaceId} />

            <SurfaceNarrativeSections surfaceId={surfaceId} />
          </>
        )}

        {surfaceId === "activity" || surfaceId === "home" || surfaceId === "repStats" ? null : (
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
