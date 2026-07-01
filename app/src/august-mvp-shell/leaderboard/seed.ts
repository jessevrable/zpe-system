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
  metricLabel: "Sold Allstate Items",
  scoringModelFamily: "RAW_METRIC_RANKING",
  tieBehaviorLabel: "Visible shared rank; no hidden tie-breaker",
  visibilityLabel: "Synthetic standings visibility only",
  freshnessLabel: "Seed current/live display",
  homePodiumPreviewAllowed: true,
  setupConnected: false,
  persistenceConnected: false,
  authorizationEnforced: false,
  boundary:
    "Synthetic/non-production active competition seed only; no setup, persistence, schema, API, auth enforcement, audit, finalization, reports, exports, Hall of Fame, compensation, or production scoring.",
  rows: [
    {
      repId: "rep-ben",
      rankLabel: "1",
      displayValue: "21 seed SAI",
      sourceValue: 21,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Seeded active-competition standing only; not official activity truth, not a report/export value, and not compensation.",
    },
    {
      repId: "rep-ava",
      rankLabel: "T-2",
      displayValue: "18 seed SAI",
      sourceValue: 18,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Seeded visible tie row. No hidden tie-breaker, storage order, name sort, or timestamp order is used.",
    },
    {
      repId: "rep-carmen",
      rankLabel: "T-2",
      displayValue: "18 seed SAI",
      sourceValue: 18,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Seeded visible tie row. No hidden tie-breaker, storage order, name sort, or timestamp order is used.",
    },
    {
      repId: "rep-devon",
      rankLabel: "4",
      displayValue: "14 seed SAI",
      sourceValue: 14,
      syntheticStanding: true,
      scoringComputed: false,
      boundary:
        "Seeded active-competition standing only; not official activity truth, not a report/export value, and not compensation.",
    },
  ],
} as const;
