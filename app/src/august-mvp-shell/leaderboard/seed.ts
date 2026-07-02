import type { RepId } from "../mvp-setup";

export type LeaderboardStandingSeedRow = {
  repId: RepId;
  rankLabel: string;
  displayValue: string;
  sourceValue: number;
  syntheticStanding: true;
  scoringComputed: false;
  boundary: string;
};

export type ActiveCompetitionSeed = {
  id: `competition-${string}`;
  name: string;
  status: "ACTIVE";
  primaryActive: true;
  currentLive: true;
  periodLabel: string;
  periodKey: string;
  metricId: "SOLD_ALLSTATE_ITEMS";
  metricLabel: string;
  scoringModelFamily: "RAW_METRIC_RANKING";
  tieBehaviorLabel: string;
  visibilityLabel: string;
  freshnessLabel: string;
  homePodiumPreviewAllowed: true;
  setupConnected: false;
  persistenceConnected: false;
  authorizationEnforced: false;
  boundary: string;
  rows: readonly LeaderboardStandingSeedRow[];
};

export const activeCompetitionSeed: ActiveCompetitionSeed = {
  id: "competition-weekly-sai-sprint",
  name: "Weekly SAI Sprint",
  status: "ACTIVE",
  primaryActive: true,
  currentLive: true,
  periodLabel: "Current operational week",
  periodKey: "2026-W31",
  metricId: "SOLD_ALLSTATE_ITEMS",
  metricLabel: "SAI",
  scoringModelFamily: "RAW_METRIC_RANKING",
  tieBehaviorLabel: "Visible shared rank; no hidden tie-breaker",
  visibilityLabel: "Preview standings visibility only",
  freshnessLabel: "Current preview display",
  homePodiumPreviewAllowed: true,
  setupConnected: false,
  persistenceConnected: false,
  authorizationEnforced: false,
  boundary:
    "Preview active competition standings only; setup, finalization, reports, exports, Hall of Fame, and live scoring are not connected.",
  rows: [
    {
      repId: "rep-ben",
      rankLabel: "1",
      displayValue: "21 preview SAI",
      sourceValue: 21,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Preview active-competition standing only; not a report/export value.",
    },
    {
      repId: "rep-ava",
      rankLabel: "T-2",
      displayValue: "18 preview SAI",
      sourceValue: 18,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Visible tie row. No hidden tie-breaker, name sort, or timestamp order is used.",
    },
    {
      repId: "rep-carmen",
      rankLabel: "T-2",
      displayValue: "18 preview SAI",
      sourceValue: 18,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Visible tie row. No hidden tie-breaker, name sort, or timestamp order is used.",
    },
    {
      repId: "rep-devon",
      rankLabel: "4",
      displayValue: "14 preview SAI",
      sourceValue: 14,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Preview active-competition standing only; not a report/export value.",
    },
  ],
} as const;
