import type { ActivityOfficialRow, ActivityRowValues } from "../activity/types";
import type { DailyActivityGoal, RepGoal, RepId } from "../mvp-setup";
import { resolveSaiGoalProgress } from "./goal-progress";
import {
  buildPeriodRollups,
  protectedRepStatsValue,
  resolvePyramidProgress,
} from "./metrics";
import { getCurrentRepStatsPeriods } from "./periods";
import type {
  GoalProgressComputed,
  GoalProgressResult,
  PeriodMetricRollup,
  PyramidGoalProgress,
  PyramidProgressResult,
  RepStatsPeriod,
} from "./types";

export type PersonalProgressModel = {
  dayRollup: PeriodMetricRollup | undefined;
  goalProgress: GoalProgressResult;
  monthRollup: PeriodMetricRollup | undefined;
  periods: readonly RepStatsPeriod[];
  pyramidProgress: PyramidProgressResult;
  rollups: readonly PeriodMetricRollup[];
};

function getRollup(
  rollups: readonly PeriodMetricRollup[],
  kind: PeriodMetricRollup["period"]["kind"],
): PeriodMetricRollup | undefined {
  return rollups.find((rollup) => rollup.period.kind === kind);
}

export function buildPersonalProgressModel({
  dailyGoals,
  goal,
  activityRowsProtected = false,
  now,
  repId,
  rows,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  goal: RepGoal | undefined;
  activityRowsProtected?: boolean;
  now: Date;
  repId: RepId | undefined;
  rows: readonly ActivityOfficialRow[];
}): PersonalProgressModel {
  const periods = getCurrentRepStatsPeriods(now);
  const rollups = activityRowsProtected
    ? periods.map((period) => ({
        period,
        rows: [],
        totals: protectedRepStatsValue<ActivityRowValues>(
          "PROTECTED_UNAVAILABLE",
          "Protected",
          "Protected",
        ),
      }))
    : buildPeriodRollups(rows, repId, periods);
  const dayRollup = getRollup(rollups, "day");
  const monthRollup = getRollup(rollups, "month");
  const goalProgress = activityRowsProtected
    ? protectedRepStatsValue<GoalProgressComputed>(
        "PROTECTED_UNAVAILABLE",
        "Protected",
        "Protected",
      )
    : resolveSaiGoalProgress({
        goal,
        monthPeriod: monthRollup?.period,
        monthRows: monthRollup?.rows ?? [],
        now,
      });
  const pyramidProgress = activityRowsProtected
    ? protectedRepStatsValue<PyramidGoalProgress>(
        "PROTECTED_UNAVAILABLE",
        "Protected",
        "Protected",
      )
    : resolvePyramidProgress({
        dailyGoals,
        todayKey: dayRollup?.period.key ?? "",
        todayRows: dayRollup?.rows ?? [],
      });

  return {
    dayRollup,
    goalProgress,
    monthRollup,
    periods,
    pyramidProgress,
    rollups,
  };
}
