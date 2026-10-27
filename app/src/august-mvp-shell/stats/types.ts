import type {
  ActivityOfficialRow,
  ActivityMetricId,
  ActivityRowValues,
} from "../activity/types";

export const PERSONAL_REP_STATS_BOUNDARY =
  "Personal Home, Goals, and Rep Stats values compute on read from current-rep Activity rows only. Supported rows are either browser-local preview rows or the first production Activity truth slice; neither path feeds Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, or Allstate integrations.";

export type RepStatsMetricId = ActivityMetricId | "PYRAMID_HIT_REFERENCE";

export type RepStatsMetricKind = "whole" | "minutes" | "currency";

export type RepStatsMetricDefinition = {
  sourceMetricId: ActivityMetricId;
  field: keyof ActivityRowValues;
  label: string;
  shortLabel: string;
  kind: RepStatsMetricKind;
};

export type RepStatsProtectedReason =
  | "NO_DATA"
  | "NOT_YET_LOADED"
  | "NO_GOAL_CONFIGURED"
  | "NOT_ENOUGH_INFORMATION"
  | "NOT_COMPUTABLE"
  | "PROTECTED_UNAVAILABLE";

export type RepStatsValue<T> =
  | {
      kind: "computed";
      value: T;
      authority:
        | "APP_LOCAL_ACTIVITY_REPOSITORY_PERSONAL_DISPLAY_ONLY"
        | "PRODUCTION_ACTIVITY_TRUTH_SLICE_PERSONAL_COMPUTE_ON_READ";
      appLocalOnly: boolean;
      productionActivityTruthSlice: boolean;
      officialSharedTruth: false;
      label: string;
      detail: string;
    }
  | {
      kind: "protected";
      reason: RepStatsProtectedReason;
      label: string;
      detail: string;
      appLocalOnly: boolean;
      productionActivityTruthSlice: boolean;
      officialSharedTruth: false;
    };

export type RepStatsPeriodKind = "day" | "week" | "month";

export type RepStatsPeriod = {
  kind: RepStatsPeriodKind;
  key: string;
  label: string;
  rangeLabel: string;
  startsAt: Date;
  endsAt: Date;
};

export type PeriodMetricRollup = {
  period: RepStatsPeriod;
  rows: readonly ActivityOfficialRow[];
  totals: RepStatsValue<ActivityRowValues>;
};

export type WorkdayContext = {
  totalWorkdays: number;
  elapsedWorkdays: number;
  remainingWorkdaysIncludingToday: number;
  limitation: string;
};

export type GoalProgressComputed = {
  goalPeriodKey: string;
  activityPeriodKey: string;
  samePeriod: boolean;
  target: number;
  actual: number;
  percentToGoal: number | undefined;
  remaining: number;
  expectedThroughToday: number;
  gapOrSurplus: number;
  projectedFinish: number;
  projectedGapOrSurplus: number;
  neededPerRemainingWorkday: number | undefined;
  workdays: WorkdayContext;
};

export type OfficialProjectionComputed = {
  projectedFinish: number;
  projectedGapOrSurplus: number;
  workdays: WorkdayContext;
};

export type GoalProgressResult = RepStatsValue<GoalProgressComputed> & {
  /** Present only when the official projection calendar is explicitly supplied. */
  officialProjection?: RepStatsValue<OfficialProjectionComputed>;
};

export type PyramidGoalProgress = {
  hit: boolean;
  matchedGoals: readonly string[];
  evaluatedGoals: readonly string[];
};

export type PyramidProgressResult = RepStatsValue<PyramidGoalProgress>;
