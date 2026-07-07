import type { ActivityOfficialRow } from "../activity/types";
import type { RepGoal } from "../mvp-setup";
import { getWorkdayContext } from "./periods";
import { computedRepStatsValue, protectedRepStatsValue, sumActivityRows } from "./metrics";
import type { GoalProgressResult, RepStatsPeriod } from "./types";

type SaiTarget = {
  metric: "SOLD_ALLSTATE_ITEMS";
  periodKey: string;
  targetValue: number;
};

type SaiTargetCopy = {
  missingLabel: string;
  missingDetail: string;
  unsupportedLabel: string;
  unsupportedDetail: string;
  noMonthPeriodDetail: string;
  noMonthRowsDetail: string;
  computedSamePeriodDetail: string;
  computedDifferentPeriodDetail: string;
};

const officialGoalCopy: SaiTargetCopy = {
  missingLabel: "No official rep SAI goal",
  missingDetail:
    "Setup does not have an official SAI goal for the current rep.",
  unsupportedLabel: "Unsupported goal metric",
  unsupportedDetail:
    "Current Rep Stats progress supports SAI goals only.",
  noMonthPeriodDetail:
    "Current month period context was unavailable, so goal progress was suppressed.",
  noMonthRowsDetail:
    "Goal progress needs at least one current-month Activity row. Missing state is not zero progress.",
  computedSamePeriodDetail:
    "Computed from current-month Activity rows against the same-period official setup goal context.",
  computedDifferentPeriodDetail:
    "Computed as a setup-goal benchmark because the setup goal period differs from the current calendar month.",
};

const privatePlanningCopy: SaiTargetCopy = {
  missingLabel: "No private planning target",
  missingDetail:
    "No session or setup private planning target is available. Missing planning state is not treated as a zero target.",
  unsupportedLabel: "Unsupported planning metric",
  unsupportedDetail:
    "Private planning progress supports SAI planning targets only.",
  noMonthPeriodDetail:
    "Current month period context was unavailable, so private planning progress was suppressed.",
  noMonthRowsDetail:
    "Private planning progress needs at least one current-month Activity row. Missing state is not zero progress.",
  computedSamePeriodDetail:
    "Computed from current-month Activity rows against the same-period private planning target for personal display only.",
  computedDifferentPeriodDetail:
    "Computed as a planning benchmark because the private planning target period differs from the current calendar month.",
};

function resolveSaiTargetProgress({
  copy,
  monthPeriod,
  monthRows,
  now,
  target,
}: {
  copy: SaiTargetCopy;
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  now: Date;
  target: SaiTarget | undefined;
}): GoalProgressResult {
  if (!target) {
    return protectedRepStatsValue(
      "NO_GOAL_CONFIGURED",
      copy.missingLabel,
      copy.missingDetail,
    );
  }

  if (target.metric !== "SOLD_ALLSTATE_ITEMS") {
    return protectedRepStatsValue(
      "NO_GOAL_CONFIGURED",
      copy.unsupportedLabel,
      copy.unsupportedDetail,
    );
  }

  if (!monthPeriod) {
    return protectedRepStatsValue(
      "PROTECTED_UNAVAILABLE",
      "No current month period",
      copy.noMonthPeriodDetail,
    );
  }

  if (monthRows.length === 0) {
    return protectedRepStatsValue(
      "NO_DATA",
      "No current-month Activity rows",
      copy.noMonthRowsDetail,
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
  const productionActivityTruthSlice =
    monthRows.length > 0 &&
    monthRows.every(
      (row) =>
        row.storageMode === "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" &&
        row.productionPersistence === true &&
        row.officialProductionPersistence === true,
    );
  const targetValue = target.targetValue;
  const remaining = Math.max(targetValue - actual, 0);

  if (remaining > 0 && workdays.remainingWorkdaysIncludingToday <= 0) {
    return protectedRepStatsValue(
      "NOT_COMPUTABLE",
      "No remaining workday capacity",
      "Remaining SAI need cannot be divided across zero remaining eligible workdays.",
      true,
    );
  }

  const expectedThroughToday =
    targetValue * (workdays.elapsedWorkdays / workdays.totalWorkdays);
  const projectedFinish = (actual / workdays.elapsedWorkdays) * workdays.totalWorkdays;
  const samePeriod = target.periodKey === monthPeriod.key;

  return computedRepStatsValue(
    {
      goalPeriodKey: target.periodKey,
      activityPeriodKey: monthPeriod.key,
      samePeriod,
      target: targetValue,
      actual,
      percentToGoal: targetValue > 0 ? actual / targetValue : undefined,
      remaining,
      expectedThroughToday,
      gapOrSurplus: actual - expectedThroughToday,
      projectedFinish,
      projectedGapOrSurplus: projectedFinish - targetValue,
      neededPerRemainingWorkday:
        remaining === 0 ? 0 : remaining / workdays.remainingWorkdaysIncludingToday,
      workdays,
    },
    samePeriod ? copy.computedSamePeriodDetail : copy.computedDifferentPeriodDetail,
    productionActivityTruthSlice,
  );
}

export function resolveSaiGoalProgress({
  goal,
  monthPeriod,
  monthRows,
  now,
}: {
  goal: RepGoal | undefined;
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  now: Date;
}): GoalProgressResult {
  return resolveSaiTargetProgress({
    copy: officialGoalCopy,
    monthPeriod,
    monthRows,
    now,
    target: goal,
  });
}

export function resolveSaiPlanningTargetProgress({
  monthPeriod,
  monthRows,
  now,
  periodKey,
  targetValue,
}: {
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  now: Date;
  periodKey: string | undefined;
  targetValue: number | undefined;
}): GoalProgressResult {
  return resolveSaiTargetProgress({
    copy: privatePlanningCopy,
    monthPeriod,
    monthRows,
    now,
    target:
      targetValue === undefined || !periodKey
        ? undefined
        : {
            metric: "SOLD_ALLSTATE_ITEMS",
            periodKey,
            targetValue,
          },
  });
}
