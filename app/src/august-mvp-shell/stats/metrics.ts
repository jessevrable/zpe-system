import {
  APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
  PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
  type ActivityOfficialRow,
  type ActivityRowValues,
} from "../activity/types";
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
  productionActivityTruthSlice = false,
): RepStatsValue<T> {
  return {
    kind: "computed",
    value,
    authority: productionActivityTruthSlice
      ? "PRODUCTION_ACTIVITY_TRUTH_SLICE_PERSONAL_COMPUTE_ON_READ"
      : "APP_LOCAL_ACTIVITY_REPOSITORY_PERSONAL_DISPLAY_ONLY",
    appLocalOnly: !productionActivityTruthSlice,
    productionActivityTruthSlice,
    officialSharedTruth: false,
    label: productionActivityTruthSlice ? "Production personal value" : "Preview value",
    detail,
  };
}

export function protectedRepStatsValue<T>(
  reason: RepStatsProtectedReason,
  label: string,
  detail: string,
  appLocalOnly = false,
): RepStatsValue<T> {
  return {
    kind: "protected",
    reason,
    label,
    detail,
    appLocalOnly,
    productionActivityTruthSlice: false,
    officialSharedTruth: false,
  };
}

function isAppLocalPersonalActivityRow(row: ActivityOfficialRow): boolean {
  return (
    (row.status === "APP_LOCAL_OFFICIAL_ACCEPTED" ||
      row.status === "APP_LOCAL_OFFICIAL_UPDATED") &&
    row.storageMode === "APP_LOCAL_BROWSER_DURABLE" &&
    row.productionPersistence === false &&
    row.officialProductionPersistence === false &&
    row.sourceProvenance.appLocalOnly === true &&
    row.boundary === APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY
  );
}

function isProductionPersonalActivityRow(row: ActivityOfficialRow): boolean {
  return (
    (row.status === "PRODUCTION_OFFICIAL_ACCEPTED" ||
      row.status === "PRODUCTION_OFFICIAL_UPDATED") &&
    row.storageMode === "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" &&
    row.productionPersistence === true &&
    row.officialProductionPersistence === true &&
    row.sourceProvenance.appLocalOnly === false &&
    row.boundary === PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY
  );
}

function isPersonalActivityRowSource(row: ActivityOfficialRow): boolean {
  return isAppLocalPersonalActivityRow(row) || isProductionPersonalActivityRow(row);
}

function isProductionActivityTruthSliceRollup(
  rows: readonly ActivityOfficialRow[],
): boolean {
  return rows.length > 0 && rows.every(isProductionPersonalActivityRow);
}

export function filterRowsForRepAndPeriod(
  rows: readonly ActivityOfficialRow[],
  repId: RepId | undefined,
  period: RepStatsPeriod,
): readonly ActivityOfficialRow[] {
  if (!repId) {
    return [];
  }

  return rows.filter(
    (row) =>
      row.activityOwnerRep.repId === repId &&
      isPersonalActivityRowSource(row) &&
      row.officialActivityState === true &&
      row.sharedVisibleActivityState === false &&
      row.feedsPersonalRepStats === true &&
      row.feedsOfficialStats === false &&
      row.feedsLeaderboard === false &&
      row.feedsCompetitionStandings === false &&
      row.feedsOperatingOverviewOfficialMetrics === false &&
      row.feedsReportsOrExports === false &&
      row.feedsCompensation === false &&
      row.feedsCrmOrAllstate === false &&
      row.sourceProvenance.dogfoodMigrated === false &&
      isDateValueWithinPeriod(row.date, period),
  );
}

export function sumActivityRows(rows: readonly ActivityOfficialRow[]): ActivityRowValues {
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
  rows: readonly ActivityOfficialRow[],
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
              "No Activity rows",
              `No current-rep Activity rows are saved for ${period.label.toLowerCase()}. Missing state is not treated as zero.`,
              true,
            )
          : computedRepStatsValue(
              sumActivityRows(periodRows),
              `Summed ${periodRows.length} saved Activity row${
                periodRows.length === 1 ? "" : "s"
              } for ${period.label.toLowerCase()}.`,
              isProductionActivityTruthSliceRollup(periodRows),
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
  todayRows: readonly ActivityOfficialRow[];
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
      "This preview treats Monday-Friday as eligible and does not include holiday or OOO calendar state.",
      true,
    );
  }

  if (todayRows.length === 0) {
    return protectedRepStatsValue(
      "NO_DATA",
      "No current-day Activity row",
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
    isProductionActivityTruthSliceRollup(todayRows),
  );
}
