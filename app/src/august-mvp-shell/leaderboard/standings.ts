import {
  activeOperationalReps,
  currentRep,
  getRepById,
  inactiveOrArchivedReps,
  setupData,
  testReps,
  type Rep,
} from "../mvp-setup";
import { activeCompetitionSeed, type LeaderboardStandingSeedRow } from "./seed";

export type LeaderboardStanding = {
  row: LeaderboardStandingSeedRow;
  rep: Rep;
  tieVisible: boolean;
};

export type LeaderboardProtectedState = {
  label: string;
  detail: string;
  tone: "warning" | "blocked";
};

export type ActiveCompetitionStandingsModel = {
  competition: typeof activeCompetitionSeed;
  currentRepStanding: LeaderboardStanding | undefined;
  eligibleParticipantCount: number;
  excludedParticipantCount: number;
  protectedStates: readonly LeaderboardProtectedState[];
  rows: readonly LeaderboardStanding[];
  podiumRows: readonly LeaderboardStanding[];
};

function isEligibleActiveCompetitionRep(rep: Rep): boolean {
  return rep.lifecycleStatus === "ACTIVE" && !rep.isTest;
}

function resolveStandingRows(): LeaderboardStanding[] {
  const rankCounts = new Map<string, number>();

  for (const row of activeCompetitionSeed.rows) {
    rankCounts.set(row.rankLabel, (rankCounts.get(row.rankLabel) ?? 0) + 1);
  }

  return activeCompetitionSeed.rows.flatMap((row) => {
    const rep = getRepById(row.repId);

    if (!isEligibleActiveCompetitionRep(rep)) {
      return [];
    }

    return [
      {
        row,
        rep,
        tieVisible: (rankCounts.get(row.rankLabel) ?? 0) > 1,
      },
    ];
  });
}

export function getActiveCompetitionStandingsModel(): ActiveCompetitionStandingsModel {
  const rows = resolveStandingRows();
  const currentRepId = currentRep?.id;
  const currentRepStanding = currentRepId
    ? rows.find((standing) => standing.rep.id === currentRepId)
    : undefined;
  const pendingRepCount = setupData.reps.filter(
    (rep) => rep.lifecycleStatus === "PENDING",
  ).length;
  const excludedParticipantCount =
    testReps.length + inactiveOrArchivedReps.length + pendingRepCount;

  return {
    competition: activeCompetitionSeed,
    currentRepStanding,
    eligibleParticipantCount: activeOperationalReps.length,
    excludedParticipantCount,
    podiumRows: rows.slice(0, 3),
    protectedStates: [
      {
        label: "No active competition",
        detail:
          "If the primary active competition cannot be resolved, the surface shows a protected state instead of fallback standings.",
        tone: "blocked",
      },
      {
        label: "No eligible participants",
        detail:
          "Only active non-test reps participate by default. Inactive, archived, pending, and test reps stay out of active standings.",
        tone: "blocked",
      },
      {
        label: "Unresolved scoring input",
        detail:
          "Missing, unavailable, stale, unauthorized, or not-computable source values stay visible and do not become zero.",
        tone: "warning",
      },
      {
        label: "Visibility boundary",
        detail:
          "Viewing standings does not grant setup, finalization, audit, report, export, compensation, or full Activity-row access.",
        tone: "warning",
      },
      {
        label: "Agency override excluded",
        detail:
          "Agency Allstate Item Override values do not affect this synthetic competition standing.",
        tone: "warning",
      },
    ],
    rows,
  };
}
