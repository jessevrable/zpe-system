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
  missingLabel: "Not configured",
  missingDetail: "Official goal not configured",
  unsupportedLabel: "Protected",
  unsupportedDetail: "Protected",
  noMonthPeriodDetail: "Protected",
  noMonthRowsDetail: "Not entered",
  computedSamePeriodDetail:
    "Computed from current-month Activity rows against the same-period official setup goal context.",
  computedDifferentPeriodDetail:
    "Computed as a setup-goal benchmark because the setup goal period differs from the current calendar month.",
};

const privatePlanningCopy: SaiTargetCopy = {
  missingLabel: "Not entered",
  missingDetail: "Not entered",
  unsupportedLabel: "Protected",
  unsupportedDetail: "Protected",
  noMonthPeriodDetail: "Protected",
  noMonthRowsDetail: "Not entered",
  computedSamePeriodDetail:
    "Computed from current-month Activity rows against the same-period private planning target for personal display only.",
  computedDifferentPeriodDetail:
    "Computed as a planning benchmark because the private planning target period differs from the current calendar month.",
};

function resolveSaiTargetProgress({
  copy,
  monthPeriod,
  monthRows,
  activityRowsProtected = false,
  now,
  target,
}: {
  copy: SaiTargetCopy;
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  activityRowsProtected?: boolean;
  now: Date;
  target: SaiTarget | undefined;
}): GoalProgressResult {
  if (activityRowsProtected) {
    return protectedRepStatsValue(
      "PROTECTED_UNAVAILABLE",
      "Protected",
      "Protected",
    );
  }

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
      "Protected",
      copy.noMonthPeriodDetail,
    );
  }

  if (monthRows.length === 0) {
    return protectedRepStatsValue(
      "NO_DATA",
      "NA",
      copy.noMonthRowsDetail,
      true,
    );
  }

  const workdays = getWorkdayContext(monthPeriod, now);

  if (workdays.totalWorkdays <= 0 || workdays.elapsedWorkdays <= 0) {
    return protectedRepStatsValue(
      "NOT_COMPUTABLE",
      "Protected",
      "Protected",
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
      "Protected",
      "Protected",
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
  activityRowsProtected,
  monthPeriod,
  monthRows,
  now,
}: {
  goal: RepGoal | undefined;
  activityRowsProtected?: boolean;
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  now: Date;
}): GoalProgressResult {
  return resolveSaiTargetProgress({
    activityRowsProtected,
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
  activityRowsProtected,
  now,
  periodKey,
  targetValue,
}: {
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  activityRowsProtected?: boolean;
  now: Date;
  periodKey: string | undefined;
  targetValue: number | undefined;
}): GoalProgressResult {
  return resolveSaiTargetProgress({
    activityRowsProtected,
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
