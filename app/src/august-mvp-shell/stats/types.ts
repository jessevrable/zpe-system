import type {
  ActivityDogfoodRow,
  ActivityMetricId,
  ActivityRowValues,
} from "../activity/types";

export const PERSONAL_REP_STATS_BOUNDARY =
  "Personal dogfood Rep Stats computation only. Values are derived from current browser session Activity rows for the current rep, are non-production display values, are not official shared truth, and do not feed Leaderboard, competition standings, reports, exports, compensation, CRM, or Allstate integrations.";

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
  | "NO_GOAL_CONFIGURED"
  | "NOT_ENOUGH_INFORMATION"
  | "NOT_COMPUTABLE"
  | "PROTECTED_UNAVAILABLE";

export type RepStatsValue<T> =
  | {
      kind: "computed";
      value: T;
      authority: "DOGFOOD_PERSONAL_DISPLAY_ONLY";
      dogfoodOnly: true;
      officialSharedTruth: false;
      label: string;
      detail: string;
    }
  | {
      kind: "protected";
      reason: RepStatsProtectedReason;
      label: string;
      detail: string;
      dogfoodOnly: boolean;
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
  rows: readonly ActivityDogfoodRow[];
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
  neededPerRemainingWorkday: number;
  workdays: WorkdayContext;
};

export type GoalProgressResult = RepStatsValue<GoalProgressComputed>;

export type PyramidGoalProgress = {
  hit: boolean;
  matchedGoals: readonly string[];
  evaluatedGoals: readonly string[];
};

export type PyramidProgressResult = RepStatsValue<PyramidGoalProgress>;
