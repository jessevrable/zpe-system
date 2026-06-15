import type {
  REP_PERFORMANCE_SNAPSHOT_ATTENTION_GROUPS,
  REP_PERFORMANCE_SNAPSHOT_DATA_KIND,
  REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS,
  RepPerformanceSnapshotMetricKey,
} from "./boundary";
import type { SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROJECTION } from "./projection";
import type { SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS } from "./static-data";

type AssertTrue<T extends true> = T;

type IsExact<A, B> = (<T>() => T extends A ? 1 : 2) extends <
  T,
>() => T extends B ? 1 : 2
  ? (<T>() => T extends B ? 1 : 2) extends <T>() => T extends A ? 1 : 2
    ? true
    : false
  : false;

type RecordMetricKeys =
  keyof (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS)[number]["metrics"];

type RecordAttentionGroups =
  (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS)[number]["staticAttentionSummary"]["attentionGroup"];

export type AssertB033MetricLabelsAreAllRepresented = AssertTrue<
  IsExact<RecordMetricKeys, (typeof REP_PERFORMANCE_SNAPSHOT_METRIC_KEYS)[number]>
>;

export type AssertB033MetricKeysStayOnBoundary = AssertTrue<
  IsExact<RecordMetricKeys, RepPerformanceSnapshotMetricKey>
>;

export type AssertB033RecordsStaySynthetic = AssertTrue<
  (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS)[number]["syntheticDataKind"] extends typeof REP_PERFORMANCE_SNAPSHOT_DATA_KIND
    ? true
    : false
>;

export type AssertB033AttentionGroupsAreRepresented = AssertTrue<
  IsExact<
    RecordAttentionGroups,
    (typeof REP_PERFORMANCE_SNAPSHOT_ATTENTION_GROUPS)[number]
  >
>;

export type AssertB033ProjectionMetricKeysAlignWithStaticData =
  AssertTrue<
    IsExact<
      (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROJECTION)["metricOverview"][number]["metricKey"],
      RecordMetricKeys
    >
  >;

export type AssertB033NoRealSourceFields = AssertTrue<
  "crmRecordId" extends keyof (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS)[number]
    ? false
    : "allstateRecordId" extends keyof (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS)[number]
      ? false
      : "productionRecordId" extends keyof (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS)[number]
        ? false
        : "realRepId" extends keyof (typeof SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS)[number]
          ? false
          : true
>;
