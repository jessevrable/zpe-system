import type { CompetitionDetail, CompetitionSummary } from "./api";
import type { CompetitionWeekWindow } from "./periods";

export type CompetitionLeaderboardView = "current" | "last-week";
export type CompetitionLeaderboardSnapshot = { agencyId: string; userId: string; ownRepId: string | null;
  isAdmin: boolean; today: string; view: CompetitionLeaderboardView; window: CompetitionWeekWindow | null;
  current: CompetitionDetail | null; results: CompetitionDetail[]; pending: CompetitionSummary[];
  eligibleReps: { id: string; displayName: string }[] };
