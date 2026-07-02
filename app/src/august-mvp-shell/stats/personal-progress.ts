import type { ActivityOfficialRow } from "../activity/types";
import type { DailyActivityGoal, RepGoal, RepId } from "../mvp-setup";
import { resolveSaiGoalProgress } from "./goal-progress";
import { buildPeriodRollups, resolvePyramidProgress } from "./metrics";
import { getCurrentRepStatsPeriods } from "./periods";
import type {
  GoalProgressResult,
  PeriodMetricRollup,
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
  now,
  repId,
  rows,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  goal: RepGoal | undefined;
  now: Date;
  repId: RepId | undefined;
  rows: readonly ActivityOfficialRow[];
}): PersonalProgressModel {
  const periods = getCurrentRepStatsPeriods(now);
  const rollups = buildPeriodRollups(rows, repId, periods);
  const dayRollup = getRollup(rollups, "day");
  const monthRollup = getRollup(rollups, "month");
  const goalProgress = resolveSaiGoalProgress({
    goal,
    monthPeriod: monthRollup?.period,
    monthRows: monthRollup?.rows ?? [],
    now,
  });
  const pyramidProgress = resolvePyramidProgress({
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
