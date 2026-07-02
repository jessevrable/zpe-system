import type {
  ActivityOfficialRow,
  ActivityMetricId,
  ActivityRowValues,
} from "../activity/types";

export const PERSONAL_REP_STATS_BOUNDARY =
  "Personal app-local Activity repository computation only. Values are derived from accepted app-local official prototype rows for the current rep, are memory-only and not database-backed, are not official shared truth, and do not feed Leaderboard, competition standings, Operating Overview official metrics, reports, exports, compensation, CRM, or Allstate integrations.";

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
      authority: "APP_LOCAL_ACTIVITY_REPOSITORY_PERSONAL_DISPLAY_ONLY";
      appLocalOnly: true;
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
