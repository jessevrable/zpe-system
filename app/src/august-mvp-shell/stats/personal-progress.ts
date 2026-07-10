import type { ActivityOfficialRow, ActivityRowValues } from "../activity/types";
import type { DailyActivityGoal, RepGoal, RepId } from "../mvp-setup";
import {
  resolveSaiGoalProgress,
  resolveSaiPlanningTargetProgress,
} from "./goal-progress";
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
  monthRows: readonly ActivityOfficialRow[];
  periods: readonly RepStatsPeriod[];
  privatePlanningProgress: GoalProgressResult;
  pyramidProgress: PyramidProgressResult;
  rollups: readonly PeriodMetricRollup[];
  todayRow: ActivityOfficialRow | undefined;
  todayRows: readonly ActivityOfficialRow[];
};

export type PersonalProgressPlanningTarget = {
  periodKey: string | undefined;
  targetValue: number | undefined;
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
  privatePlanningTarget,
  repId,
  rows,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  goal: RepGoal | undefined;
  activityRowsProtected?: boolean;
  now: Date;
  privatePlanningTarget?: PersonalProgressPlanningTarget;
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
  const todayRows = dayRollup?.rows ?? [];
  const monthRows = monthRollup?.rows ?? [];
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
  const privatePlanningProgress = resolveSaiPlanningTargetProgress({
    activityRowsProtected,
    monthPeriod: monthRollup?.period,
    monthRows,
    now,
    periodKey: privatePlanningTarget?.periodKey,
    targetValue: privatePlanningTarget?.targetValue,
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
        todayRows,
      });

  return {
    dayRollup,
    goalProgress,
    monthRollup,
    monthRows,
    periods,
    privatePlanningProgress,
    pyramidProgress,
    rollups,
    todayRow: todayRows[0],
    todayRows,
  };
}
