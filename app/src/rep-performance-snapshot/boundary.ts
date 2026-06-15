export const REP_PERFORMANCE_SNAPSHOT_BOUNDARY_LABEL =
  "Static synthetic rep performance snapshot" as const;

export const REP_PERFORMANCE_SNAPSHOT_DATA_KIND =
  "SYNTHETIC_NON_PRODUCTION_REP_PERFORMANCE_SNAPSHOT" as const;

export const REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS = [
  "calls",
  "quotes",
  "talkTime",
  "pyramidHits",
] as const;

export const REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS = {
  calls: "calls",
  quotes: "quotes",
  talkTime: "talk time",
  pyramidHits: "pyramid hits",
} as const satisfies Record<RepPerformanceSnapshotMetricKey, string>;

export const REP_PERFORMANCE_SNAPSHOT_ATTENTION_GROUPS = [
  "Static call activity attention",
  "Static quote activity attention",
  "Static talk-time attention",
  "Static pyramid-hit attention",
  "Static target-gap attention",
] as const;

export const REP_PERFORMANCE_SNAPSHOT_BOUNDARY_REMINDERS = [
  "Synthetic performance snapshot only",
  "Read-only deterministic prototype display",
  "No official formula, scorecard, ranking, compensation, or leaderboard logic",
  "No production, CRM, Allstate, customer, financial, seed, migration, or real rep data",
  "No schema, API, auth, persistence, telemetry, workflow, sync, recalculation, or mutation",
] as const;

export const REP_PERFORMANCE_SNAPSHOT_SOURCE_REFERENCES = [
  "ZPE-BUILD-033",
  "ZPE-ACTIVITY-002",
  "ZPE-ACTIVITY-006",
  "ZPE-GOALS-001",
  "ZPE-GOALS-002",
  "ZPE-COMP-002",
  "ZPE-OUTPUT-002",
  "ZPE-APP-002",
] as const;

export type RepPerformanceSnapshotMetricKey =
  (typeof REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS)[number];

export type RepPerformanceSnapshotAttentionGroup =
  (typeof REP_PERFORMANCE_SNAPSHOT_ATTENTION_GROUPS)[number];

export type RepPerformanceSnapshotDataKind =
  typeof REP_PERFORMANCE_SNAPSHOT_DATA_KIND;

export type RepPerformanceSnapshotMetricDisplay = {
  readonly metricKey: RepPerformanceSnapshotMetricKey;
  readonly label: (typeof REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS)[RepPerformanceSnapshotMetricKey];
  readonly prototypeValue: number;
  readonly staticPrototypeTargetExample: number;
  readonly staticPrototypeGapExample: number;
  readonly unitLabel: string;
  readonly boundaryNote: string;
};

export type RepPerformanceSnapshotMetricValues = Record<
  RepPerformanceSnapshotMetricKey,
  RepPerformanceSnapshotMetricDisplay
>;

export type RepPerformanceSnapshotAttentionSummary = {
  readonly attentionGroup: RepPerformanceSnapshotAttentionGroup;
  readonly label: string;
  readonly summary: string;
};

export type SyntheticRepPerformanceSnapshotRecord = {
  readonly syntheticSnapshotId: string;
  readonly syntheticRepId: string;
  readonly syntheticDisplayName: string;
  readonly snapshotWindowLabel: string;
  readonly staticDashboardSummaryLabel: string;
  readonly metrics: RepPerformanceSnapshotMetricValues;
  readonly staticAttentionSummary: RepPerformanceSnapshotAttentionSummary;
  readonly staticBoundaryNote: string;
  readonly representationLimit: string;
  readonly syntheticDataKind: RepPerformanceSnapshotDataKind;
};
