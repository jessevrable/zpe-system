import Link from "next/link";
import { getTeamForRep } from "../mvp-setup";
import {
  getActiveCompetitionStandingsModel,
  type ActiveCompetitionStandingsModel,
  type LeaderboardStanding,
} from "./standings";

function StandingRank({ standing }: { standing: LeaderboardStanding }) {
  return (
    <span className="leaderboard-rank">
      {standing.row.rankLabel}
      {standing.tieVisible ? <em>tie visible</em> : null}
    </span>
  );
}

function StandingDetails({ standing }: { standing: LeaderboardStanding }) {
  const team = getTeamForRep(standing.rep);

  return (
    <dl className="august-detail-list">
      <div>
        <dt>Eligibility</dt>
        <dd>Active rep, non-test seed</dd>
      </div>
      <div>
        <dt>Team</dt>
        <dd>{team?.name ?? "No team context"}</dd>
      </div>
      <div>
        <dt>State</dt>
        <dd>{standing.tieVisible ? "Visible shared rank" : "Seed standing"}</dd>
      </div>
    </dl>
  );
}

function CompetitionContextCards({ model }: { model: ActiveCompetitionStandingsModel }) {
  const { competition, currentRepStanding } = model;

  return (
    <div className="august-grid august-grid--four">
      <article className="august-card august-card--info">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Primary active</span>
            <h3>{competition.name}</h3>
          </div>
          <strong>Live</strong>
        </div>
        <dl className="august-detail-list">
          <div>
            <dt>Period</dt>
            <dd>{competition.periodLabel}</dd>
          </div>
          <div>
            <dt>Metric</dt>
            <dd>{competition.metricLabel}</dd>
          </div>
        </dl>
        <p>{competition.boundary}</p>
      </article>

      <article className="august-card august-card--safe">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Participants</span>
            <h3>Eligible Pool</h3>
          </div>
          <strong>{model.eligibleParticipantCount}</strong>
        </div>
        <p>
          Active non-test reps are eligible by default. {model.excludedParticipantCount} seeded
          inactive, archived, pending, or test participants stay excluded from active standings.
        </p>
      </article>

      <article className="august-card august-card--warning">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Tie behavior</span>
            <h3>No Hidden Breaker</h3>
          </div>
          <strong>T-2</strong>
        </div>
        <p>{competition.tieBehaviorLabel}. Rows with equal standing output remain visibly tied.</p>
      </article>

      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Current rep</span>
            <h3>Standing Context</h3>
          </div>
          <strong>{currentRepStanding?.row.rankLabel ?? "Protected"}</strong>
        </div>
        <p>
          {currentRepStanding
            ? `${currentRepStanding.rep.displayName} appears in the synthetic active standings only.`
            : "Current rep standing is protected because a matching eligible row was not resolved."}
        </p>
      </article>
    </div>
  );
}

function StandingsTable({ model }: { model: ActiveCompetitionStandingsModel }) {
  if (model.rows.length === 0) {
    return (
      <article className="august-card august-card--blocked">
        <div className="august-card__head">
          <div>
            <span className="august-card__eyebrow">Protected</span>
            <h3>No Eligible Standings</h3>
          </div>
          <strong>None</strong>
        </div>
        <p>No active non-test participants resolved for the synthetic active competition.</p>
      </article>
    );
  }

  return (
    <div className="leaderboard-table-wrap">
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th scope="col">Rank</th>
            <th scope="col">Participant</th>
            <th scope="col">Seed value</th>
            <th scope="col">Eligibility</th>
            <th scope="col">Boundary</th>
          </tr>
        </thead>
        <tbody>
          {model.rows.map((standing) => (
            <tr key={`${standing.row.rankLabel}-${standing.rep.id}`}>
              <td>
                <StandingRank standing={standing} />
              </td>
              <td>
                <strong>{standing.rep.displayName}</strong>
                <span>{getTeamForRep(standing.rep)?.name ?? "No team context"}</span>
              </td>
              <td>
                <strong>{standing.row.displayValue}</strong>
                <span>Source-resolved seed</span>
              </td>
              <td>
                <strong>Eligible</strong>
                <span>Active rep, non-test</span>
              </td>
              <td>
                <span>{standing.row.boundary}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProtectedStateGrid({ model }: { model: ActiveCompetitionStandingsModel }) {
  return (
    <div className="august-protected-list">
      {model.protectedStates.map((state) => (
        <article
          className={state.tone === "blocked" ? "leaderboard-protected--blocked" : undefined}
          key={state.label}
        >
          <span>{state.label}</span>
          <p>{state.detail}</p>
        </article>
      ))}
    </div>
  );
}

export function LeaderboardPanel() {
  const model = getActiveCompetitionStandingsModel();

  return (
    <>
      <section className="august-section" aria-labelledby="leaderboard-active-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Active competition</p>
          <h2 id="leaderboard-active-title">Current Standings</h2>
          <p className="section-heading__summary">
            Synthetic current/live standings for the primary active competition. The page
            shows source-routed rank, eligibility, tie, and protected-state boundaries
            without setup, persistence, auth enforcement, finalization, reports, exports,
            Hall of Fame, or compensation behavior.
          </p>
        </div>
        <CompetitionContextCards model={model} />
      </section>

      <section className="august-section" aria-labelledby="leaderboard-standings-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Standings table</p>
          <h2 id="leaderboard-standings-title">Eligible Active Rep Rows</h2>
          <p className="section-heading__summary">
            Rank labels are seed-resolved display state. Equal output rows keep the same
            visible rank because no approved tie-breaker exists in this MVP scope.
          </p>
        </div>
        <StandingsTable model={model} />
      </section>

      <section className="august-section" aria-labelledby="leaderboard-guardrail-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Protected states</p>
          <h2 id="leaderboard-guardrail-title">Leaderboard Guardrails</h2>
          <p className="section-heading__summary">
            These states are part of the visible surface so missing or unsafe values do
            not collapse into false active standings.
          </p>
        </div>
        <ProtectedStateGrid model={model} />
      </section>
    </>
  );
}

export function HomeCompetitionContext() {
  const model = getActiveCompetitionStandingsModel();
  const { competition, currentRepStanding } = model;

  return (
    <section className="august-section" aria-labelledby="home-leaderboard-context-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Competition context</p>
        <h2 id="home-leaderboard-context-title">Compact Leaderboard Context</h2>
        <p className="section-heading__summary">
          Home shows shallow active competition context only. It does not drive the
          daily focus card, private planning, reports, exports, compensation, or
          competition setup behavior.
        </p>
      </div>

      <div className="august-grid">
        <article className="august-card august-card--info">
          <div className="august-card__head">
            <div>
              <span className="august-card__eyebrow">Primary active</span>
              <h3>{competition.name}</h3>
            </div>
            <strong>{competition.periodKey}</strong>
          </div>
          <p>{competition.metricLabel} standings are seed-only and current/live, not finalized history.</p>
          <Link className="august-card__link" href="/leaderboard">
            Open Leaderboard
          </Link>
        </article>

        <article className="august-card august-card--safe">
          <div className="august-card__head">
            <div>
              <span className="august-card__eyebrow">Current rep</span>
              <h3>{currentRepStanding?.rep.displayName ?? "Protected standing"}</h3>
            </div>
            <strong>{currentRepStanding?.row.rankLabel ?? "None"}</strong>
          </div>
          <p>
            {currentRepStanding
              ? `${currentRepStanding.row.displayValue}. Tie status remains visible where applicable.`
              : "No eligible synthetic current-rep standing resolved."}
          </p>
        </article>

        <article className="august-card august-card--warning">
          <div className="august-card__head">
            <div>
              <span className="august-card__eyebrow">Boundary</span>
              <h3>Shallow Preview</h3>
            </div>
            <strong>View only</strong>
          </div>
          <p>
            Home preview does not grant Activity row detail, setup, audit, finalization,
            reports, exports, or compensation authority.
          </p>
        </article>
      </div>
    </section>
  );
}

export function OperatingOverviewCompetitionPodium() {
  const model = getActiveCompetitionStandingsModel();

  return (
    <section className="august-section" aria-labelledby="operating-competition-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Universal competition context</p>
        <h2 id="operating-competition-title">Weekly Competition Podium</h2>
        <p className="section-heading__summary">
          Operating Overview Lite can show a shallow universal podium. It is not
          manager team-scoped, not a deeper all-rep operational view, and not permission
          to inspect why another rep is ahead.
        </p>
      </div>

      <div className="august-grid">
        {model.podiumRows.map((standing) => (
          <article className="august-card august-card--info" key={standing.rep.id}>
            <div className="august-card__head">
              <div>
                <span className="august-card__eyebrow">{standing.row.rankLabel}</span>
                <h3>{standing.rep.displayName}</h3>
              </div>
              <strong>{standing.row.displayValue}</strong>
            </div>
            <StandingDetails standing={standing} />
          </article>
        ))}

        <article className="august-card august-card--blocked">
          <div className="august-card__head">
            <div>
              <span className="august-card__eyebrow">Manager boundary</span>
              <h3>No All-Rep Fallback</h3>
            </div>
            <strong>Protected</strong>
          </div>
          <p>
            Assigned-team rep summaries remain scoped. Universal podium context does
            not create all-rep row detail or manager comparison analytics.
          </p>
        </article>
      </div>
    </section>
  );
}
