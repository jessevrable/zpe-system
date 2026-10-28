import type { ActivityOfficialRow } from "../activity/types";
import type { RepGoal } from "../mvp-setup";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { getWorkdayContext } from "./periods";
import { computedRepStatsValue, protectedRepStatsValue, sumActivityRows } from "./metrics";
import { resolveRepProjectionWorkdays, type RepProjectionCalendarInput } from "./projection-calendar";
import type { GoalProgressResult, OfficialProjectionComputed, RepStatsPeriod, RepStatsValue } from "./types";

type SaiTarget = {
  metric: "SOLD_ALLSTATE_ITEMS";
  periodKey: string;
  targetValue: number;
};

export function calculateSaiBenchmark(actual: number, target: number) {
  return { actual, target, remaining: Math.max(target - actual, 0),
    percentToGoal: target > 0 ? actual / target : undefined };
}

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
  const benchmark = calculateSaiBenchmark(actual, targetValue);
  const remaining = benchmark.remaining;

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
      percentToGoal: benchmark.percentToGoal,
      remaining,
      expectedThroughToday,
      gapOrSurplus: actual - expectedThroughToday,
      projectedFinish,
      projectedGapOrSurplus: projectedFinish - targetValue,
      neededPerRemainingWorkday:
        remaining === 0
          ? 0
          : workdays.remainingWorkdaysIncludingToday > 0
            ? remaining / workdays.remainingWorkdaysIncludingToday
            : undefined,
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
  projectionCalendar,
  activityReadConfirmed = false,
  productionActivityTruthSlice = false,
}: {
  goal: RepGoal | undefined;
  activityRowsProtected?: boolean;
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  now: Date;
  projectionCalendar?: RepProjectionCalendarInput;
  activityReadConfirmed?: boolean;
  productionActivityTruthSlice?: boolean;
}): GoalProgressResult {
  const progress = resolveSaiTargetProgress({
    activityRowsProtected,
    copy: officialGoalCopy,
    monthPeriod,
    monthRows,
    now,
    target: goal,
  });
  if (!projectionCalendar) return progress;

  // Keep legacy pace/needed-rate/private planning protection and workdays intact.
  // The separate forecast can still resolve on an explicitly added first weekend.
  return { ...progress, officialProjection: resolveOfficialProjection({
    goal, activityRowsProtected, monthPeriod, monthRows, now, calendar: projectionCalendar,
    activityReadConfirmed, productionActivityTruthSlice,
  }) };
}

function resolveOfficialProjection({ goal, activityRowsProtected, monthPeriod, monthRows, now, calendar,
  activityReadConfirmed, productionActivityTruthSlice: confirmedReadIsProduction }: {
  goal: RepGoal | undefined;
  activityRowsProtected?: boolean;
  monthPeriod: RepStatsPeriod | undefined;
  monthRows: readonly ActivityOfficialRow[];
  now: Date;
  calendar: RepProjectionCalendarInput;
  activityReadConfirmed: boolean;
  productionActivityTruthSlice: boolean;
}): RepStatsValue<OfficialProjectionComputed> {
  if (activityRowsProtected) return protectedRepStatsValue("PROTECTED_UNAVAILABLE", "Protected", "Protected");
  if (!goal || goal.metric !== "SOLD_ALLSTATE_ITEMS") {
    return protectedRepStatsValue("NO_GOAL_CONFIGURED", "Not configured", "Official goal not configured");
  }
  if (!monthPeriod) return protectedRepStatsValue("PROTECTED_UNAVAILABLE", "Protected", "Protected");
  const today = getAgencyCalendarDate(now);
  if (monthPeriod.key !== today.slice(0, 7) || goal.periodKey !== monthPeriod.key
    || !Number.isFinite(goal.targetValue) || goal.targetValue < 0) {
    return protectedRepStatsValue("NOT_COMPUTABLE", "Unavailable", "Current-month official goal required for a projection");
  }
  const confirmedRows = monthRows.filter((row) => row.date <= today && row.date.slice(0, 7) === monthPeriod.key);
  if (confirmedRows.length === 0 && !activityReadConfirmed) {
    return protectedRepStatsValue("NO_DATA", "NA", "A successful saved Activity read is required");
  }
  const workdays = resolveRepProjectionWorkdays({ period: monthPeriod, now, calendar });
  if (workdays.kind === "protected") return workdays;
  if (workdays.value.totalWorkdays <= 0 || workdays.value.elapsedWorkdays <= 0) {
    return protectedRepStatsValue("NOT_COMPUTABLE", "Unavailable", "No elapsed projection workdays");
  }
  const actual = sumActivityRows(confirmedRows).soldAllstateItems;
  const projectedFinish = (actual / workdays.value.elapsedWorkdays) * workdays.value.totalWorkdays;
  const productionActivityTruthSlice = confirmedRows.length === 0 ? confirmedReadIsProduction : confirmedRows.every((row) =>
    row.storageMode === "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE"
    && row.productionPersistence === true && row.officialProductionPersistence === true);
  return computedRepStatsValue({
    projectedFinish,
    projectedGapOrSurplus: projectedFinish - goal.targetValue,
    workdays: workdays.value,
  }, "Computed from successfully read Activity and confirmed Rep projection workdays; unentered Activity counts as zero", productionActivityTruthSlice);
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
