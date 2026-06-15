import {
  REP_PERFORMANCE_SNAPSHOT_ATTENTION_GROUPS,
  REP_PERFORMANCE_SNAPSHOT_BOUNDARY_REMINDERS,
  REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS,
  REP_PERFORMANCE_SNAPSHOT_SOURCE_REFERENCES,
  type RepPerformanceSnapshotAttentionGroup,
  type RepPerformanceSnapshotMetricKey,
  type SyntheticRepPerformanceSnapshotRecord,
} from "./boundary";
import { SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS } from "./static-data";

type StaticMetricOverview = {
  readonly metricKey: RepPerformanceSnapshotMetricKey;
  readonly label: string;
  readonly staticPrototypeTotal: number;
  readonly staticPrototypeTargetExampleTotal: number;
  readonly staticPrototypeGapExampleTotal: number;
  readonly unitLabel: string;
  readonly boundaryNote: string;
};

type StaticAttentionSummaryGroup = {
  readonly attentionGroup: RepPerformanceSnapshotAttentionGroup;
  readonly syntheticSnapshotCount: number;
  readonly labels: readonly string[];
};

type StaticPerformanceSnapshotCard = {
  readonly syntheticSnapshotId: string;
  readonly syntheticRepId: string;
  readonly syntheticDisplayName: string;
  readonly snapshotWindowLabel: string;
  readonly staticDashboardSummaryLabel: string;
  readonly metrics: readonly StaticMetricOverview[];
  readonly staticAttentionSummary: SyntheticRepPerformanceSnapshotRecord["staticAttentionSummary"];
  readonly staticBoundaryNote: string;
  readonly representationLimit: string;
};

type StaticTargetGapSummary = {
  readonly syntheticRepId: string;
  readonly syntheticDisplayName: string;
  readonly gapSummaryLabel: string;
  readonly gapItems: readonly {
    readonly metricKey: RepPerformanceSnapshotMetricKey;
    readonly label: string;
    readonly staticPrototypeGapExample: number;
    readonly unitLabel: string;
  }[];
};

type StaticDashboardSummary = {
  readonly label: string;
  readonly totalSyntheticSnapshots: number;
  readonly totalStaticCalls: number;
  readonly totalStaticQuotes: number;
  readonly totalStaticTalkTimeMinutes: number;
  readonly totalStaticPyramidHits: number;
  readonly attentionGroupCount: number;
  readonly boundaryNote: string;
};

const sumMetricValue = (
  records: readonly SyntheticRepPerformanceSnapshotRecord[],
  metricKey: RepPerformanceSnapshotMetricKey,
  valueKey:
    | "prototypeValue"
    | "staticPrototypeTargetExample"
    | "staticPrototypeGapExample",
) =>
  records.reduce(
    (total, record) => total + record.metrics[metricKey][valueKey],
    0,
  );

const buildStaticMetricOverview = (
  records: readonly SyntheticRepPerformanceSnapshotRecord[],
): readonly StaticMetricOverview[] =>
  REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS.map((metricKey) => {
    const firstMetric = records[0].metrics[metricKey];

    return {
      metricKey,
      label: firstMetric.label,
      staticPrototypeTotal: sumMetricValue(
        records,
        metricKey,
        "prototypeValue",
      ),
      staticPrototypeTargetExampleTotal: sumMetricValue(
        records,
        metricKey,
        "staticPrototypeTargetExample",
      ),
      staticPrototypeGapExampleTotal: sumMetricValue(
        records,
        metricKey,
        "staticPrototypeGapExample",
      ),
      unitLabel: firstMetric.unitLabel,
      boundaryNote:
        "Static prototype display total only; not an official formula, target, gap, score, or production metric.",
    };
  });

const buildSnapshotCards = (
  records: readonly SyntheticRepPerformanceSnapshotRecord[],
): readonly StaticPerformanceSnapshotCard[] =>
  records.map((record) => ({
    syntheticSnapshotId: record.syntheticSnapshotId,
    syntheticRepId: record.syntheticRepId,
    syntheticDisplayName: record.syntheticDisplayName,
    snapshotWindowLabel: record.snapshotWindowLabel,
    staticDashboardSummaryLabel: record.staticDashboardSummaryLabel,
    metrics: REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS.map((metricKey) => {
      const metric = record.metrics[metricKey];

      return {
        metricKey,
        label: metric.label,
        staticPrototypeTotal: metric.prototypeValue,
        staticPrototypeTargetExampleTotal: metric.staticPrototypeTargetExample,
        staticPrototypeGapExampleTotal: metric.staticPrototypeGapExample,
        unitLabel: metric.unitLabel,
        boundaryNote: metric.boundaryNote,
      };
    }),
    staticAttentionSummary: record.staticAttentionSummary,
    staticBoundaryNote: record.staticBoundaryNote,
    representationLimit: record.representationLimit,
  }));

const buildTargetGapSummaries = (
  records: readonly SyntheticRepPerformanceSnapshotRecord[],
): readonly StaticTargetGapSummary[] =>
  records.map((record) => ({
    syntheticRepId: record.syntheticRepId,
    syntheticDisplayName: record.syntheticDisplayName,
    gapSummaryLabel:
      "Static target/gap examples only; no official target values or formula math.",
    gapItems: REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS.map((metricKey) => ({
      metricKey,
      label: record.metrics[metricKey].label,
      staticPrototypeGapExample:
        record.metrics[metricKey].staticPrototypeGapExample,
      unitLabel: record.metrics[metricKey].unitLabel,
    })),
  }));

const buildAttentionSummaryGroups = (
  records: readonly SyntheticRepPerformanceSnapshotRecord[],
): readonly StaticAttentionSummaryGroup[] =>
  REP_PERFORMANCE_SNAPSHOT_ATTENTION_GROUPS.map((attentionGroup) => {
    const matchingRecords = records.filter(
      (record) =>
        record.staticAttentionSummary.attentionGroup === attentionGroup,
    );

    return {
      attentionGroup,
      syntheticSnapshotCount: matchingRecords.length,
      labels: matchingRecords.map(
        (record) => record.staticAttentionSummary.label,
      ),
    };
  });

export const createStaticRepPerformanceSnapshotProjection = (
  records: readonly SyntheticRepPerformanceSnapshotRecord[],
) => {
  const metricOverview = buildStaticMetricOverview(records);

  return {
    dashboardSummary: {
      label: "Static synthetic dashboard summary",
      totalSyntheticSnapshots: records.length,
      totalStaticCalls: sumMetricValue(records, "calls", "prototypeValue"),
      totalStaticQuotes: sumMetricValue(records, "quotes", "prototypeValue"),
      totalStaticTalkTimeMinutes: sumMetricValue(
        records,
        "talkTime",
        "prototypeValue",
      ),
      totalStaticPyramidHits: sumMetricValue(
        records,
        "pyramidHits",
        "prototypeValue",
      ),
      attentionGroupCount: REP_PERFORMANCE_SNAPSHOT_ATTENTION_GROUPS.length,
      boundaryNote:
        "Dashboard summary is deterministic synthetic display context only, not official shared output behavior.",
    } satisfies StaticDashboardSummary,
    performanceSnapshotCards: buildSnapshotCards(records),
    metricOverview,
    targetGapSummaries: buildTargetGapSummaries(records),
    attentionSummaryGroups: buildAttentionSummaryGroups(records),
    sourceBoundaryReminders: REP_PERFORMANCE_SNAPSHOT_BOUNDARY_REMINDERS,
    sourceReferences: REP_PERFORMANCE_SNAPSHOT_SOURCE_REFERENCES,
  } as const;
};

export const SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROJECTION =
  createStaticRepPerformanceSnapshotProjection(
    SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS,
  );
