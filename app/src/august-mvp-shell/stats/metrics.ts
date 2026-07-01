import type { ActivityDogfoodRow, ActivityRowValues } from "../activity/types";
import type { DailyActivityGoal, RepId } from "../mvp-setup";
import { activityMetricFields } from "../activity/validation";
import { isDateValueWithinPeriod, isDefaultWorkdayDateValue } from "./periods";
import type {
  PeriodMetricRollup,
  PyramidProgressResult,
  RepStatsMetricDefinition,
  RepStatsPeriod,
  RepStatsProtectedReason,
  RepStatsValue,
} from "./types";

const zeroActivityTotals: ActivityRowValues = {
  calls: 0,
  talkTimeMinutes: 0,
  policyQuotes: 0,
  soldPolicies: 0,
  soldAllstateItems: 0,
  soldNonAllstateItems: 0,
  soldAllstatePremium: 0,
  soldNonAllstatePremium: 0,
  totalHouseholdsSold: 0,
  bundledHouseholds: 0,
  financialServicesReferrals: 0,
};

const pyramidMetricFields: Partial<
  Record<DailyActivityGoal["metric"], keyof ActivityRowValues>
> = {
  CALLS: "calls",
  POLICY_QUOTES: "policyQuotes",
  SOLD_POLICIES: "soldPolicies",
  TALK_TIME_MINUTES: "talkTimeMinutes",
};

export const repStatsMetricCatalog: readonly RepStatsMetricDefinition[] =
  activityMetricFields.map((field) => ({
    sourceMetricId: field.sourceMetricId,
    field: field.key,
    label: field.label,
    shortLabel:
      field.sourceMetricId === "TALK_TIME_MINUTES"
        ? "Talk Time"
        : field.label.replace(" (minutes)", ""),
    kind:
      field.kind === "currency"
        ? "currency"
        : field.sourceMetricId === "TALK_TIME_MINUTES"
          ? "minutes"
          : "whole",
  }));

export function computedRepStatsValue<T>(
  value: T,
  detail: string,
): RepStatsValue<T> {
  return {
    kind: "computed",
    value,
    authority: "DOGFOOD_PERSONAL_DISPLAY_ONLY",
    dogfoodOnly: true,
    officialSharedTruth: false,
    label: "Computed dogfood value",
    detail,
  };
}

export function protectedRepStatsValue<T>(
  reason: RepStatsProtectedReason,
  label: string,
  detail: string,
  dogfoodOnly = false,
): RepStatsValue<T> {
  return {
    kind: "protected",
    reason,
    label,
    detail,
    dogfoodOnly,
    officialSharedTruth: false,
  };
}

export function filterRowsForRepAndPeriod(
  rows: readonly ActivityDogfoodRow[],
  repId: RepId | undefined,
  period: RepStatsPeriod,
): readonly ActivityDogfoodRow[] {
  if (!repId) {
    return [];
  }

  return rows.filter(
    (row) =>
      row.affectedRepId === repId &&
      row.status === "DOGFOOD_SESSION_ENTRY" &&
      row.storageMode === "SESSION_MEMORY_ONLY" &&
      row.productionPersistence === false &&
      row.officialActivityState === false &&
      row.sharedVisibleActivityState === false &&
      row.feedsPersonalRepStats === true &&
      row.feedsOfficialStats === false &&
      row.feedsLeaderboard === false &&
      row.feedsCompetitionStandings === false &&
      row.feedsReportsOrExports === false &&
      row.feedsCompensation === false &&
      isDateValueWithinPeriod(row.date, period),
  );
}

export function sumActivityRows(rows: readonly ActivityDogfoodRow[]): ActivityRowValues {
  return rows.reduce<ActivityRowValues>(
    (totals, row) => ({
      calls: totals.calls + row.values.calls,
      talkTimeMinutes: totals.talkTimeMinutes + row.values.talkTimeMinutes,
      policyQuotes: totals.policyQuotes + row.values.policyQuotes,
      soldPolicies: totals.soldPolicies + row.values.soldPolicies,
      soldAllstateItems: totals.soldAllstateItems + row.values.soldAllstateItems,
      soldNonAllstateItems:
        totals.soldNonAllstateItems + row.values.soldNonAllstateItems,
      soldAllstatePremium:
        totals.soldAllstatePremium + row.values.soldAllstatePremium,
      soldNonAllstatePremium:
        totals.soldNonAllstatePremium + row.values.soldNonAllstatePremium,
      totalHouseholdsSold:
        totals.totalHouseholdsSold + row.values.totalHouseholdsSold,
      bundledHouseholds: totals.bundledHouseholds + row.values.bundledHouseholds,
      financialServicesReferrals:
        totals.financialServicesReferrals + row.values.financialServicesReferrals,
    }),
    zeroActivityTotals,
  );
}

export function buildPeriodRollups(
  rows: readonly ActivityDogfoodRow[],
  repId: RepId | undefined,
  periods: readonly RepStatsPeriod[],
): readonly PeriodMetricRollup[] {
  return periods.map((period) => {
    const periodRows = filterRowsForRepAndPeriod(rows, repId, period);

    return {
      period,
      rows: periodRows,
      totals:
        periodRows.length === 0
          ? protectedRepStatsValue(
              "NO_DATA",
              "No dogfood Activity rows",
              `No current-rep dogfood Activity rows were staged for ${period.label.toLowerCase()}. Missing state is not treated as zero.`,
              true,
            )
          : computedRepStatsValue(
              sumActivityRows(periodRows),
              `Summed ${periodRows.length} session-only row${
                periodRows.length === 1 ? "" : "s"
              } for ${period.label.toLowerCase()}.`,
            ),
    };
  });
}

export function resolvePyramidProgress({
  dailyGoals,
  todayKey,
  todayRows,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  todayKey: string;
  todayRows: readonly ActivityDogfoodRow[];
}): PyramidProgressResult {
  if (dailyGoals.length === 0) {
    return protectedRepStatsValue(
      "NO_GOAL_CONFIGURED",
      "No daily activity goals",
      "No setup-supported daily activity or pyramid goals are available.",
    );
  }

  if (!isDefaultWorkdayDateValue(todayKey)) {
    return protectedRepStatsValue(
      "NOT_COMPUTABLE",
      "Not an eligible default workday",
      "The conservative dogfood helper treats Monday-Friday as eligible and does not implement holiday or OOO calendar state.",
      true,
    );
  }

  if (todayRows.length === 0) {
    return protectedRepStatsValue(
      "NO_DATA",
      "No current-day dogfood row",
      "Pyramid hit state needs an explicit current-day Activity row. Missing state is not a miss or a zero.",
      true,
    );
  }

  const todayTotals = sumActivityRows(todayRows);
  const evaluatedGoals = dailyGoals.flatMap((goal) => {
    const field = pyramidMetricFields[goal.metric];

    return field ? [`${goal.metric} ${goal.targetValue}`] : [];
  });
  const matchedGoals = dailyGoals.flatMap((goal) => {
    const field = pyramidMetricFields[goal.metric];

    if (!field || todayTotals[field] < goal.targetValue) {
      return [];
    }

    return [`${goal.metric} ${goal.targetValue}`];
  });

  if (evaluatedGoals.length === 0) {
    return protectedRepStatsValue(
      "NOT_ENOUGH_INFORMATION",
      "No supported pyramid metrics",
      "Daily goals exist, but none map to the current Activity row metric catalog.",
      true,
    );
  }

  return computedRepStatsValue(
    {
      hit: matchedGoals.length > 0,
      matchedGoals,
      evaluatedGoals,
    },
    "Pyramid hit state is true when at least one supported daily activity goal is met on a default eligible workday.",
  );
}
