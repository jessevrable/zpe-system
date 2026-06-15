import {
  REP_PERFORMANCE_SNAPSHOT_DATA_KIND,
  REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS,
  type SyntheticRepPerformanceSnapshotRecord,
} from "./boundary";

export const SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_RECORDS = [
  {
    syntheticSnapshotId: "SYNTHETIC_PERFORMANCE_SNAPSHOT_ACTIVE_SELLER_TODAY",
    syntheticRepId: "SYNTHETIC_PERFORMANCE_REP_ACTIVE_SELLER",
    syntheticDisplayName: "Synthetic Active Seller",
    snapshotWindowLabel: "Today static prototype window",
    staticDashboardSummaryLabel: "Balanced static activity with small prototype gaps",
    metrics: {
      calls: {
        metricKey: "calls",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.calls,
        prototypeValue: 44,
        staticPrototypeTargetExample: 50,
        staticPrototypeGapExample: 6,
        unitLabel: "calls",
        boundaryNote:
          "Static call count example only; not an official call log or formula input.",
      },
      quotes: {
        metricKey: "quotes",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.quotes,
        prototypeValue: 11,
        staticPrototypeTargetExample: 12,
        staticPrototypeGapExample: 1,
        unitLabel: "quotes",
        boundaryNote:
          "Static quote count example only; not CRM, Allstate, or official quote evidence.",
      },
      talkTime: {
        metricKey: "talkTime",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.talkTime,
        prototypeValue: 128,
        staticPrototypeTargetExample: 135,
        staticPrototypeGapExample: 7,
        unitLabel: "minutes",
        boundaryNote:
          "Static talk-time example only; not telephony, rounding, or source-system truth.",
      },
      pyramidHits: {
        metricKey: "pyramidHits",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.pyramidHits,
        prototypeValue: 1,
        staticPrototypeTargetExample: 1,
        staticPrototypeGapExample: 0,
        unitLabel: "prototype hits",
        boundaryNote:
          "Static pyramid-hit display only; not official pyramid scoring or eligibility logic.",
      },
    },
    staticAttentionSummary: {
      attentionGroup: "Static target-gap attention",
      label: "Small static quote gap",
      summary:
        "Prototype display suggests quotes are the closest visible gap, without creating coaching workflow or required action.",
    },
    staticBoundaryNote:
      "This record is synthetic, read-only, deterministic, non-production, and non-mutating.",
    representationLimit:
      "No official scorecard, compensation, ranking, leaderboard, target, formula, CRM, Allstate, or production data authority.",
    syntheticDataKind: REP_PERFORMANCE_SNAPSHOT_DATA_KIND,
  },
  {
    syntheticSnapshotId: "SYNTHETIC_PERFORMANCE_SNAPSHOT_NEW_PRODUCER_WEEK",
    syntheticRepId: "SYNTHETIC_PERFORMANCE_REP_NEW_PRODUCER",
    syntheticDisplayName: "Synthetic New Producer",
    snapshotWindowLabel: "This week static prototype window",
    staticDashboardSummaryLabel: "Early ramp static activity with call focus",
    metrics: {
      calls: {
        metricKey: "calls",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.calls,
        prototypeValue: 112,
        staticPrototypeTargetExample: 150,
        staticPrototypeGapExample: 38,
        unitLabel: "calls",
        boundaryNote:
          "Static call count example only; not official activity state.",
      },
      quotes: {
        metricKey: "quotes",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.quotes,
        prototypeValue: 18,
        staticPrototypeTargetExample: 24,
        staticPrototypeGapExample: 6,
        unitLabel: "quotes",
        boundaryNote:
          "Static quote count example only; not official quote qualification.",
      },
      talkTime: {
        metricKey: "talkTime",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.talkTime,
        prototypeValue: 244,
        staticPrototypeTargetExample: 330,
        staticPrototypeGapExample: 86,
        unitLabel: "minutes",
        boundaryNote:
          "Static talk-time example only; not a telephony integration output.",
      },
      pyramidHits: {
        metricKey: "pyramidHits",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.pyramidHits,
        prototypeValue: 2,
        staticPrototypeTargetExample: 5,
        staticPrototypeGapExample: 3,
        unitLabel: "prototype hits",
        boundaryNote:
          "Static pyramid-hit example only; not streak, bonus, or payout logic.",
      },
    },
    staticAttentionSummary: {
      attentionGroup: "Static call activity attention",
      label: "Call volume ramp visible",
      summary:
        "Prototype display highlights call volume as an attention label without assigning workflow, ranking, or coaching authority.",
    },
    staticBoundaryNote:
      "This record is synthetic ramp-context display only and is not a real producer record.",
    representationLimit:
      "No official goal progress, live tracker, scorecard, CRM, Allstate, production, or compensation meaning.",
    syntheticDataKind: REP_PERFORMANCE_SNAPSHOT_DATA_KIND,
  },
  {
    syntheticSnapshotId: "SYNTHETIC_PERFORMANCE_SNAPSHOT_COACHING_FOCUS_TODAY",
    syntheticRepId: "SYNTHETIC_PERFORMANCE_REP_COACHING_FOCUS",
    syntheticDisplayName: "Synthetic Coaching Focus Rep",
    snapshotWindowLabel: "Today static prototype window",
    staticDashboardSummaryLabel: "Static attention example with talk-time gap",
    metrics: {
      calls: {
        metricKey: "calls",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.calls,
        prototypeValue: 29,
        staticPrototypeTargetExample: 45,
        staticPrototypeGapExample: 16,
        unitLabel: "calls",
        boundaryNote:
          "Static call count example only; not a performance-management trigger.",
      },
      quotes: {
        metricKey: "quotes",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.quotes,
        prototypeValue: 4,
        staticPrototypeTargetExample: 10,
        staticPrototypeGapExample: 6,
        unitLabel: "quotes",
        boundaryNote:
          "Static quote count example only; not official quote source truth.",
      },
      talkTime: {
        metricKey: "talkTime",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.talkTime,
        prototypeValue: 61,
        staticPrototypeTargetExample: 120,
        staticPrototypeGapExample: 59,
        unitLabel: "minutes",
        boundaryNote:
          "Static talk-time example only; not official talk-time log data.",
      },
      pyramidHits: {
        metricKey: "pyramidHits",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.pyramidHits,
        prototypeValue: 0,
        staticPrototypeTargetExample: 1,
        staticPrototypeGapExample: 1,
        unitLabel: "prototype hits",
        boundaryNote:
          "Static pyramid-hit display only; not eligibility, streak, or scoring truth.",
      },
    },
    staticAttentionSummary: {
      attentionGroup: "Static talk-time attention",
      label: "Talk-time gap visible",
      summary:
        "Prototype display groups the largest static gap for review without creating an alert, task, or coaching workflow.",
    },
    staticBoundaryNote:
      "This record uses fake labels and values for B033 display inspection only.",
    representationLimit:
      "No official target values, formula math, production activity logs, ranking, or compensation logic.",
    syntheticDataKind: REP_PERFORMANCE_SNAPSHOT_DATA_KIND,
  },
  {
    syntheticSnapshotId: "SYNTHETIC_PERFORMANCE_SNAPSHOT_CONSISTENT_CALLER_WEEK",
    syntheticRepId: "SYNTHETIC_PERFORMANCE_REP_CONSISTENT_CALLER",
    syntheticDisplayName: "Synthetic Consistent Caller",
    snapshotWindowLabel: "This week static prototype window",
    staticDashboardSummaryLabel: "Strong static call activity with quote gap",
    metrics: {
      calls: {
        metricKey: "calls",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.calls,
        prototypeValue: 188,
        staticPrototypeTargetExample: 175,
        staticPrototypeGapExample: 0,
        unitLabel: "calls",
        boundaryNote:
          "Static call count example only; no official surplus, pace, or score implied.",
      },
      quotes: {
        metricKey: "quotes",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.quotes,
        prototypeValue: 16,
        staticPrototypeTargetExample: 28,
        staticPrototypeGapExample: 12,
        unitLabel: "quotes",
        boundaryNote:
          "Static quote count example only; not official conversion or close-ratio logic.",
      },
      talkTime: {
        metricKey: "talkTime",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.talkTime,
        prototypeValue: 402,
        staticPrototypeTargetExample: 390,
        staticPrototypeGapExample: 0,
        unitLabel: "minutes",
        boundaryNote:
          "Static talk-time example only; no official pace or telephony interpretation.",
      },
      pyramidHits: {
        metricKey: "pyramidHits",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.pyramidHits,
        prototypeValue: 4,
        staticPrototypeTargetExample: 5,
        staticPrototypeGapExample: 1,
        unitLabel: "prototype hits",
        boundaryNote:
          "Static pyramid-hit example only; no official pyramid target or streak meaning.",
      },
    },
    staticAttentionSummary: {
      attentionGroup: "Static quote activity attention",
      label: "Quote activity lagging static call volume",
      summary:
        "Prototype display contrasts static calls and quotes without defining close-ratio, conversion, or formula behavior.",
    },
    staticBoundaryNote:
      "This display card remains synthetic and cannot be used as operational evidence.",
    representationLimit:
      "No official calls, quotes, talk time, pyramid hits, targets, gaps, formulas, or dashboard authority.",
    syntheticDataKind: REP_PERFORMANCE_SNAPSHOT_DATA_KIND,
  },
  {
    syntheticSnapshotId: "SYNTHETIC_PERFORMANCE_SNAPSHOT_QUOTE_BUILDER_TODAY",
    syntheticRepId: "SYNTHETIC_PERFORMANCE_REP_QUOTE_BUILDER",
    syntheticDisplayName: "Synthetic Quote Builder",
    snapshotWindowLabel: "Today static prototype window",
    staticDashboardSummaryLabel: "Quote-heavy static activity with pyramid attention",
    metrics: {
      calls: {
        metricKey: "calls",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.calls,
        prototypeValue: 36,
        staticPrototypeTargetExample: 42,
        staticPrototypeGapExample: 6,
        unitLabel: "calls",
        boundaryNote:
          "Static call count example only; not official activity-source data.",
      },
      quotes: {
        metricKey: "quotes",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.quotes,
        prototypeValue: 15,
        staticPrototypeTargetExample: 14,
        staticPrototypeGapExample: 0,
        unitLabel: "quotes",
        boundaryNote:
          "Static quote count example only; no official surplus or qualification implied.",
      },
      talkTime: {
        metricKey: "talkTime",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.talkTime,
        prototypeValue: 118,
        staticPrototypeTargetExample: 120,
        staticPrototypeGapExample: 2,
        unitLabel: "minutes",
        boundaryNote:
          "Static talk-time example only; no official rounding or source integration implied.",
      },
      pyramidHits: {
        metricKey: "pyramidHits",
        label: REP_PERFORMANCE_SNAPSHOT_METRIC_LABELS.pyramidHits,
        prototypeValue: 0,
        staticPrototypeTargetExample: 1,
        staticPrototypeGapExample: 1,
        unitLabel: "prototype hits",
        boundaryNote:
          "Static pyramid-hit example only; not official pyramid-hit tracking.",
      },
    },
    staticAttentionSummary: {
      attentionGroup: "Static pyramid-hit attention",
      label: "Pyramid-hit example not visible",
      summary:
        "Prototype display shows a pyramid-hit attention label without defining eligibility, scoring, bonus, or compensation behavior.",
    },
    staticBoundaryNote:
      "This synthetic snapshot is display-only and does not mutate or persist anything.",
    representationLimit:
      "No CRM, Allstate, official pyramid-hit, scorecard, leaderboard, ranking, or workflow authority.",
    syntheticDataKind: REP_PERFORMANCE_SNAPSHOT_DATA_KIND,
  },
] as const satisfies readonly SyntheticRepPerformanceSnapshotRecord[];
