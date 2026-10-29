import type { ActivityOfficialRow, ActivityRowValues } from "../activity/types";
import type { DailyActivityGoal, RepGoal, RepId } from "../mvp-setup";
import { getActivityReadProtection, type PersonalActivityReadState } from "./activity-read-state";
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
import type { RepProjectionCalendarInput } from "./projection-calendar";
import type {
  GoalProgressComputed,
  GoalProgressResult,
  PeriodMetricRollup,
  PyramidGoalProgress,
  PyramidProgressResult,
  RepStatsPeriod,
} from "./types";

export type PersonalProgressModel = {
  activityReadState: PersonalActivityReadState;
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

export function buildPersonalActivityPeriodRollup({
  activityReadState,
  period,
  repId,
  rows,
}: {
  activityReadState: PersonalActivityReadState;
  period: RepStatsPeriod;
  repId: RepId | undefined;
  rows: readonly ActivityOfficialRow[];
}): PeriodMetricRollup {
  const protectedTotals = getActivityReadProtection<ActivityRowValues>(activityReadState)
    ?? (!repId ? protectedRepStatsValue<ActivityRowValues>(
      "PROTECTED_UNAVAILABLE", "Unavailable", "Current rep context is unavailable.",
    ) : undefined);

  return protectedTotals
    ? { period, rows: [], totals: protectedTotals }
    : buildPeriodRollups(rows, repId, [period])[0];
}

export function buildPersonalProgressModel({
  dailyGoals,
  goal,
  activityReadState,
  activityRowsProtected = false,
  now,
  privatePlanningTarget,
  projectionCalendar,
  productionActivityTruthSlice = false,
  repId,
  rows,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  goal: RepGoal | undefined;
  activityReadState?: PersonalActivityReadState;
  activityRowsProtected?: boolean;
  now: Date;
  privatePlanningTarget?: PersonalProgressPlanningTarget;
  projectionCalendar?: RepProjectionCalendarInput;
  productionActivityTruthSlice?: boolean;
  repId: RepId | undefined;
  rows: readonly ActivityOfficialRow[];
}): PersonalProgressModel {
  const readState = activityRowsProtected
    ? { kind: "protected" as const }
    : activityReadState ?? { kind: "available" as const };
  const periods = getCurrentRepStatsPeriods(now);
  const rollups = periods.map((period) => buildPersonalActivityPeriodRollup({
    activityReadState: readState, period, repId, rows,
  }));
  const dayRollup = getRollup(rollups, "day");
  const monthRollup = getRollup(rollups, "month");
  const todayRows = dayRollup?.rows ?? [];
  const monthRows = monthRollup?.rows ?? [];
  const goalProtection = goal
    ? getActivityReadProtection<GoalProgressComputed>(readState)
    : undefined;
  const goalProgress = goalProtection
    ? goalProtection
    : resolveSaiGoalProgress({
        goal,
        monthPeriod: monthRollup?.period,
        monthRows: monthRollup?.rows ?? [],
        now,
        projectionCalendar,
        activityReadConfirmed: Boolean(repId && activityReadState?.kind === "available"),
        productionActivityTruthSlice,
      });
  const privatePlanningProtection = privatePlanningTarget?.targetValue !== undefined
    && privatePlanningTarget.periodKey !== undefined
    ? getActivityReadProtection<GoalProgressComputed>(readState)
    : undefined;
  const privatePlanningProgress = privatePlanningProtection ?? resolveSaiPlanningTargetProgress({
    activityRowsProtected: false,
    monthPeriod: monthRollup?.period,
    monthRows,
    now,
    periodKey: privatePlanningTarget?.periodKey,
    targetValue: privatePlanningTarget?.targetValue,
  });
  const pyramidProtection = dailyGoals.length > 0
    ? getActivityReadProtection<PyramidGoalProgress>(readState)
    : undefined;
  const pyramidProgress = pyramidProtection
    ? pyramidProtection
    : resolvePyramidProgress({
        dailyGoals,
        todayKey: dayRollup?.period.key ?? "",
        todayRows,
      });

  return {
    activityReadState: readState,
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
