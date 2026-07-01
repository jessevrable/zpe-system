import type { ActivityDogfoodRow } from "../activity/types";
import type { RepGoal } from "../mvp-setup";
import { getWorkdayContext } from "./periods";
import { computedRepStatsValue, protectedRepStatsValue, sumActivityRows } from "./metrics";
import type { GoalProgressResult, RepStatsPeriod } from "./types";

export function resolveSaiGoalProgress({
  goal,
  monthPeriod,
  monthRows,
  now,
}: {
  goal: RepGoal | undefined;
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityDogfoodRow[];
  now: Date;
}): GoalProgressResult {
  if (!goal) {
    return protectedRepStatsValue(
      "NO_GOAL_CONFIGURED",
      "No official rep SAI goal",
      "The setup foundation did not resolve an official Sold Allstate Items goal for the current rep.",
    );
  }

  if (goal.metric !== "SOLD_ALLSTATE_ITEMS") {
    return protectedRepStatsValue(
      "NO_GOAL_CONFIGURED",
      "Unsupported goal metric",
      "Current Rep Stats dogfood progress supports official rep Sold Allstate Items goals only.",
    );
  }

  if (!monthPeriod) {
    return protectedRepStatsValue(
      "PROTECTED_UNAVAILABLE",
      "No current month period",
      "Current month period context was unavailable, so goal progress was suppressed.",
    );
  }

  if (monthRows.length === 0) {
    return protectedRepStatsValue(
      "NO_DATA",
      "No current-month dogfood rows",
      "Goal progress needs at least one current-month dogfood Activity row. Missing state is not zero progress.",
      true,
    );
  }

  const workdays = getWorkdayContext(monthPeriod, now);

  if (workdays.totalWorkdays <= 0 || workdays.elapsedWorkdays <= 0) {
    return protectedRepStatsValue(
      "NOT_COMPUTABLE",
      "Workday capacity unavailable",
      "Pace needs elapsed and total eligible workday capacity for the current month.",
      true,
    );
  }

  const actual = sumActivityRows(monthRows).soldAllstateItems;
  const target = goal.targetValue;
  const remaining = Math.max(target - actual, 0);

  if (remaining > 0 && workdays.remainingWorkdaysIncludingToday <= 0) {
    return protectedRepStatsValue(
      "NOT_COMPUTABLE",
      "No remaining workday capacity",
      "Remaining SAI need cannot be divided across zero remaining eligible workdays.",
      true,
    );
  }

  const expectedThroughToday = target * (workdays.elapsedWorkdays / workdays.totalWorkdays);
  const projectedFinish = (actual / workdays.elapsedWorkdays) * workdays.totalWorkdays;
  const samePeriod = goal.periodKey === monthPeriod.key;

  return computedRepStatsValue(
    {
      goalPeriodKey: goal.periodKey,
      activityPeriodKey: monthPeriod.key,
      samePeriod,
      target,
      actual,
      percentToGoal: target > 0 ? actual / target : undefined,
      remaining,
      expectedThroughToday,
      gapOrSurplus: actual - expectedThroughToday,
      projectedFinish,
      projectedGapOrSurplus: projectedFinish - target,
      neededPerRemainingWorkday:
        remaining === 0 ? 0 : remaining / workdays.remainingWorkdaysIncludingToday,
      workdays,
    },
    samePeriod
      ? "Computed from current-month dogfood SAI rows against the same-period official setup goal context."
      : "Computed as a dogfood setup-goal benchmark because the setup goal period differs from the current calendar month; it is not official same-period goal truth.",
  );
}
