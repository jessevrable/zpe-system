import {
  SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
} from "./scenario-data";
import type { SyntheticRosterRepPrototypeScenario } from "./scenario-data";

export const LOCAL_PROTOTYPE_DAILY_ACTION_DATA_KIND =
  "LOCAL_PROTOTYPE_SYNTHETIC_REP_DAILY_ACTION_DISPLAY_ASSISTANCE" as const;

export type LocalPrototypeDisplayNumber =
  | number
  | "UNKNOWN"
  | "UNAVAILABLE"
  | "NOT_COMPUTABLE";

export type LocalPrototypeDailyActionMetricId =
  | "SOLD_ALLSTATE_ITEMS"
  | "POLICY_QUOTES"
  | "CALLS"
  | "TALK_TIME_MINUTES"
  | "PYRAMID_HIT_REFERENCE";

export type LocalPrototypeDailyFocusMode =
  | "CLOSE_SOLD_ITEM_GAP"
  | "REFILL_QUOTE_PIPELINE"
  | "MAKE_CALLS_FIRST"
  | "REVIEW_UNKNOWN_TALK_TIME";

export type LocalPrototypePlanningTargetMode =
  | "BASELINE_TARGET"
  | "STRETCH_TARGET"
  | "RECOVERY_TARGET"
  | "CONSERVATIVE_TARGET";

export type LocalPrototypeDailyFocusOption = Readonly<{
  focusMode: LocalPrototypeDailyFocusMode;
  label: string;
  shortLabel: string;
  helperText: string;
  primaryMetricId: LocalPrototypeDailyActionMetricId;
  recommendationPrefix: string;
  emphasisLabel: string;
}>;

export type LocalPrototypePlanningTargetAdjustment = Readonly<{
  targetDelta: number;
  todayDisplayAssistDelta: number;
}>;

export type LocalPrototypePlanningTargetOption = Readonly<{
  planningTargetMode: LocalPrototypePlanningTargetMode;
  label: string;
  shortLabel: string;
  helperText: string;
  targetAdjustmentSummary: string;
  guidancePrefix: string;
  metricAdjustments: Readonly<
    Record<
      LocalPrototypeDailyActionMetricId,
      LocalPrototypePlanningTargetAdjustment
    >
  >;
}>;

export type LocalPrototypeDailyActionRecommendationState =
  | "ACTIONABLE_GAP"
  | "COMPLETE_OR_NO_DISPLAYED_GAP"
  | "UNKNOWN_CURRENT_VALUE"
  | "NOT_COMPUTABLE"
  | "UNAVAILABLE";

export type LocalPrototypeDailyActionDisplayTone =
  | "ACTIONABLE"
  | "REVIEW"
  | "COMPLETE"
  | "UNAVAILABLE";

export type LocalPrototypeDailyActionMetricInput = Readonly<{
  metricId: LocalPrototypeDailyActionMetricId;
  label: string;
  currentDisplayValue: LocalPrototypeDisplayNumber;
  localPrototypeTargetValue: LocalPrototypeDisplayNumber;
  todayDisplayAssistValue: LocalPrototypeDisplayNumber;
  unitLabel: string;
  boundaryNote: string;
}>;

export type LocalPrototypeDailyActionMetricProjection = Readonly<
  LocalPrototypeDailyActionMetricInput & {
    baselineLocalPrototypeTargetValue: LocalPrototypeDisplayNumber;
    baselineTodayDisplayAssistValue: LocalPrototypeDisplayNumber;
    displayGapValue: LocalPrototypeDisplayNumber;
    gapLabel: string;
    recommendationState: LocalPrototypeDailyActionRecommendationState;
    stateDisplayLabel: string;
    stateDisplayTone: LocalPrototypeDailyActionDisplayTone;
    shortRecommendation: string;
    compactReason: string;
    groupLabel: string;
    isActionable: boolean;
    recommendationReason: string;
    nextFocus: string;
    stateExplanation: string;
    displayAssistLimit:
      "LOCAL_PROTOTYPE_DISPLAY_ASSISTANCE_ONLY_NOT_OFFICIAL_FORMULA_OR_SHARED_OUTPUT";
  }
>;

export type LocalPrototypeDailyActionStateSummary = Readonly<{
  groupLabel: string;
  stateDisplayTone: LocalPrototypeDailyActionDisplayTone;
  stateDisplayLabel: string;
  metricCount: number;
  metricLabels: readonly string[];
}>;

export type LocalPrototypeDailyActionControlImpact = Readonly<{
  label: string;
  value: string;
  detail: string;
}>;

export type LocalPrototypeRepHomeProductItem = Readonly<{
  label: string;
  value: string;
  detail: string;
  source: string;
}>;

export type LocalPrototypePyramidContext = Readonly<{
  statusLabel: string;
  streakLabel: string;
  todayLabel: string;
  eligibilityLabel: string;
  motivation: string;
  protectedStateNotes: readonly LocalPrototypeRepHomeProductItem[];
}>;

export type LocalPrototypeLeaderboardRow = Readonly<{
  rankLabel: string;
  displayName: string;
  pointsLabel: string;
  relationLabel: string;
  isCurrentRep: boolean;
}>;

export type LocalPrototypeLeaderboardSnapshot = Readonly<{
  freshnessLabel: string;
  currentRepRankLabel: string;
  currentRepPointsLabel: string;
  leaderLabel: string;
  leaderPointsLabel: string;
  rows: readonly LocalPrototypeLeaderboardRow[];
  handoffLabel: string;
  boundaryNote: string;
}>;

export type LocalPrototypeAdjacentHandoff = Readonly<{
  label: string;
  detail: string;
}>;

export type LocalPrototypeFocusInterpretationPatternId =
  | "BEHIND_PACE"
  | "AHEAD_OF_PACE"
  | "NOT_ENOUGH_INFORMATION"
  | "SAME_DAY_RECOVERY"
  | "PRIVATE_PLANNING_GAP"
  | "STREAK_AT_RISK"
  | "PYRAMID_MOMENTUM"
  | "END_OF_MONTH_URGENCY";

export type LocalPrototypeFocusInterpretationSignalClass =
  | "SOLD_ALLSTATE_ITEMS_PACE_CONTEXT"
  | "SAME_DAY_LOCAL_QUICK_ENTRY_CONTEXT"
  | "PROTECTED_DISPLAY_STATE"
  | "PRIVATE_PLANNING_CONTEXT"
  | "PYRAMID_STREAK_CONTEXT"
  | "MONTH_PERIOD_CONTEXT";

export type LocalPrototypeFocusInterpretationSecondaryContext = Readonly<{
  label: string;
  value: string;
  detail: string;
}>;

export type LocalPrototypeFocusInterpretation = Readonly<{
  patternId: LocalPrototypeFocusInterpretationPatternId;
  patternLabel: string;
  primaryFocus: string;
  reason: string;
  signalClass: LocalPrototypeFocusInterpretationSignalClass;
  stateLabel: string;
  sourceHandoffLabel: "B055 Rep Home focus interpretation boundary";
  nonAuthorityBoundary: "Local display assistance only; not a task, not official activity tracking, and not manager approved.";
  secondaryContext: readonly LocalPrototypeFocusInterpretationSecondaryContext[];
}>;

export type LocalPrototypeTodayInputValues = Readonly<
  Record<LocalPrototypeDailyActionMetricId, LocalPrototypeDisplayNumber>
>;

export type LocalPrototypeMonthlyPaceSummary = Readonly<{
  targetMetricLabel: string;
  monthlyTargetValue: LocalPrototypeDisplayNumber;
  monthToDateProgressValue: LocalPrototypeDisplayNumber;
  projectedFinishValue: LocalPrototypeDisplayNumber;
  projectedGapOrSurplusValue: LocalPrototypeDisplayNumber;
  projectedGapOrSurplusLabel: string;
  neededPerRemainingWorkdayValue: LocalPrototypeDisplayNumber;
  neededPerRemainingWorkdayLabel: string;
  completedWorkdayCount: number;
  remainingWorkdayCount: number;
  paceStory: string;
  bestNextMove: string;
  projectionBasis: string;
}>;

export type LocalPrototypeRepDailyActionProjection = Readonly<{
  dataKind: typeof LOCAL_PROTOTYPE_DAILY_ACTION_DATA_KIND;
  selectedSyntheticRep: SyntheticRosterRepPrototypeScenario;
  selectedFocusMode: LocalPrototypeDailyFocusMode;
  selectedFocusOption: LocalPrototypeDailyFocusOption;
  selectedPlanningTargetMode: LocalPrototypePlanningTargetMode;
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption;
  todayInputValues: LocalPrototypeTodayInputValues;
  localFocusControlBoundaryLabel:
    "Local prototype review emphasis only; not persisted, shared, production, queued, or tracked";
  localPlanningTargetControlBoundaryLabel:
    "Local prototype target simulation only; not persisted, shared, production, manager approved, or a goal mutation";
  planningPeriodLabel: "Local demo projection";
  planningTargetLabel: "Local prototype planning target";
  planningTargetAdjustmentSummary: string;
  officialTruthBoundaryLabel:
    "Not official state, not production persistence, not shared output";
  monthlyPaceSummary: LocalPrototypeMonthlyPaceSummary;
  focusInterpretation: LocalPrototypeFocusInterpretation;
  primaryMetric: LocalPrototypeDailyActionMetricProjection;
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[];
  stateSummary: readonly LocalPrototypeDailyActionStateSummary[];
  controlImpactNotes: readonly LocalPrototypeDailyActionControlImpact[];
  goalSituation: readonly LocalPrototypeRepHomeProductItem[];
  activitySnapshot: readonly LocalPrototypeRepHomeProductItem[];
  attentionSummary: readonly LocalPrototypeRepHomeProductItem[];
  planningInterpretation: readonly LocalPrototypeRepHomeProductItem[];
  pyramidContext: LocalPrototypePyramidContext;
  privatePlanningSummary: readonly LocalPrototypeRepHomeProductItem[];
  leaderboardSnapshot: LocalPrototypeLeaderboardSnapshot;
  adjacentHandoffs: readonly LocalPrototypeAdjacentHandoff[];
  stateLegend: readonly string[];
  todayGuidance: readonly string[];
  unavailableStateNotes: readonly string[];
  sourceBoundaryNotes: readonly string[];
  projectionLimit:
    "MODULE_LOCAL_DETERMINISTIC_DISPLAY_ASSISTANCE_NO_API_NO_PERSISTENCE_NO_MUTATION";
}>;

export const DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE =
  "CLOSE_SOLD_ITEM_GAP" as const satisfies LocalPrototypeDailyFocusMode;

export const DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE =
  "BASELINE_TARGET" as const satisfies LocalPrototypePlanningTargetMode;

export const LOCAL_PROTOTYPE_DAILY_FOCUS_OPTIONS = [
  {
    focusMode: "CLOSE_SOLD_ITEM_GAP",
    label: "Close the sold-item gap",
    shortLabel: "Sold-item gap",
    helperText:
      "Emphasizes the local displayed gap to the synthetic sold-item planning target.",
    primaryMetricId: "SOLD_ALLSTATE_ITEMS",
    recommendationPrefix: "Close the local sold-item gap",
    emphasisLabel: "Sold-item emphasis",
  },
  {
    focusMode: "REFILL_QUOTE_PIPELINE",
    label: "Review quote display",
    shortLabel: "Quote review",
    helperText:
      "Shows quote values as screen-local context without making them the focus driver.",
    primaryMetricId: "POLICY_QUOTES",
    recommendationPrefix: "Review the local quote display",
    emphasisLabel: "Quote context",
  },
  {
    focusMode: "MAKE_CALLS_FIRST",
    label: "Review call display",
    shortLabel: "Call review",
    helperText:
      "Shows call values as screen-local context without assigning call work.",
    primaryMetricId: "CALLS",
    recommendationPrefix: "Review the local call display",
    emphasisLabel: "Call context",
  },
  {
    focusMode: "REVIEW_UNKNOWN_TALK_TIME",
    label: "Review unknown talk time",
    shortLabel: "Talk-time review",
    helperText:
      "Keeps unknown talk time visible and treats it as review-needed, not zero.",
    primaryMetricId: "TALK_TIME_MINUTES",
    recommendationPrefix: "Review the unknown talk-time input",
    emphasisLabel: "Review emphasis",
  },
] as const satisfies readonly LocalPrototypeDailyFocusOption[];

export const LOCAL_PROTOTYPE_PLANNING_TARGET_OPTIONS = [
  {
    planningTargetMode: "BASELINE_TARGET",
    label: "Baseline target",
    shortLabel: "Baseline",
    helperText:
      "Keeps the baseline local prototype targets unchanged for comparison.",
    targetAdjustmentSummary:
      "No local target adjustment; baseline synthetic targets remain displayed.",
    guidancePrefix: "Baseline local view",
    metricAdjustments: {
      SOLD_ALLSTATE_ITEMS: { targetDelta: 0, todayDisplayAssistDelta: 0 },
      POLICY_QUOTES: { targetDelta: 0, todayDisplayAssistDelta: 0 },
      CALLS: { targetDelta: 0, todayDisplayAssistDelta: 0 },
      TALK_TIME_MINUTES: { targetDelta: 0, todayDisplayAssistDelta: 0 },
      PYRAMID_HIT_REFERENCE: { targetDelta: 0, todayDisplayAssistDelta: 0 },
    },
  },
  {
    planningTargetMode: "STRETCH_TARGET",
    label: "Stretch target",
    shortLabel: "Stretch",
    helperText:
      "Raises numeric local targets to test whether a more ambitious assumption clarifies the daily gap.",
    targetAdjustmentSummary:
      "Adds local prototype target pressure across numeric metrics.",
    guidancePrefix: "Stretch local target",
    metricAdjustments: {
      SOLD_ALLSTATE_ITEMS: { targetDelta: 5, todayDisplayAssistDelta: 1 },
      POLICY_QUOTES: { targetDelta: 2, todayDisplayAssistDelta: 1 },
      CALLS: { targetDelta: 10, todayDisplayAssistDelta: 2 },
      TALK_TIME_MINUTES: { targetDelta: 15, todayDisplayAssistDelta: 0 },
      PYRAMID_HIT_REFERENCE: { targetDelta: 1, todayDisplayAssistDelta: 1 },
    },
  },
  {
    planningTargetMode: "RECOVERY_TARGET",
    label: "Recovery target",
    shortLabel: "Recovery",
    helperText:
      "Adds a smaller catch-up target assumption and slightly stronger today guidance where values are computable.",
    targetAdjustmentSummary:
      "Adds a modest local catch-up target and daily assist adjustment.",
    guidancePrefix: "Recovery local target",
    metricAdjustments: {
      SOLD_ALLSTATE_ITEMS: { targetDelta: 2, todayDisplayAssistDelta: 1 },
      POLICY_QUOTES: { targetDelta: 1, todayDisplayAssistDelta: 1 },
      CALLS: { targetDelta: 5, todayDisplayAssistDelta: 1 },
      TALK_TIME_MINUTES: { targetDelta: 10, todayDisplayAssistDelta: 0 },
      PYRAMID_HIT_REFERENCE: { targetDelta: 1, todayDisplayAssistDelta: 0 },
    },
  },
  {
    planningTargetMode: "CONSERVATIVE_TARGET",
    label: "Conservative target",
    shortLabel: "Conservative",
    helperText:
      "Lowers numeric local targets to test whether a lighter assumption makes the next action easier to interpret.",
    targetAdjustmentSummary:
      "Reduces local prototype target pressure without changing official goals.",
    guidancePrefix: "Conservative local target",
    metricAdjustments: {
      SOLD_ALLSTATE_ITEMS: { targetDelta: -4, todayDisplayAssistDelta: -1 },
      POLICY_QUOTES: { targetDelta: -1, todayDisplayAssistDelta: 0 },
      CALLS: { targetDelta: -5, todayDisplayAssistDelta: -2 },
      TALK_TIME_MINUTES: { targetDelta: -10, todayDisplayAssistDelta: 0 },
      PYRAMID_HIT_REFERENCE: { targetDelta: 0, todayDisplayAssistDelta: 0 },
    },
  },
] as const satisfies readonly LocalPrototypePlanningTargetOption[];

const selectedSyntheticRep = SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS.find(
  (scenario) =>
    scenario.syntheticScenarioId === "SYNTHETIC_SCENARIO_ACTIVE_SELLER",
)!;

export const DEFAULT_LOCAL_PROTOTYPE_TODAY_INPUT_VALUES = {
  SOLD_ALLSTATE_ITEMS: 0,
  POLICY_QUOTES: 0,
  CALLS: 0,
  TALK_TIME_MINUTES: "UNKNOWN",
  PYRAMID_HIT_REFERENCE: 0,
} as const satisfies LocalPrototypeTodayInputValues;

const LOCAL_PROTOTYPE_COMPLETED_WORKDAY_COUNT = 13;
const LOCAL_PROTOTYPE_REMAINING_WORKDAY_COUNT = 9;

const localPrototypeMetricInputs = [
  {
    metricId: "SOLD_ALLSTATE_ITEMS",
    label: "Sold Allstate items",
    currentDisplayValue: 28,
    localPrototypeTargetValue: 40,
    todayDisplayAssistValue: 3,
    unitLabel: "items",
    boundaryNote:
      "Local planning display only; this does not mutate or replace an official goal.",
  },
  {
    metricId: "POLICY_QUOTES",
    label: "Policy quotes",
    currentDisplayValue: 6,
    localPrototypeTargetValue: 8,
    todayDisplayAssistValue: 2,
    unitLabel: "quotes",
    boundaryNote:
      "Prototype activity context only; this is not official activity tracking.",
  },
  {
    metricId: "CALLS",
    label: "Calls",
    currentDisplayValue: 18,
    localPrototypeTargetValue: 25,
    todayDisplayAssistValue: 7,
    unitLabel: "calls",
    boundaryNote:
      "Simple display assistance only; no workflow assignment or obligation is created.",
  },
  {
    metricId: "PYRAMID_HIT_REFERENCE",
    label: "Pyramid hits",
    currentDisplayValue: 2,
    localPrototypeTargetValue: 3,
    todayDisplayAssistValue: 1,
    unitLabel: "hits",
    boundaryNote:
      "Prototype pyramid reference only; this does not create pyramid-hit tracking, scoring, or compensation behavior.",
  },
  {
    metricId: "TALK_TIME_MINUTES",
    label: "Talk time",
    currentDisplayValue: "UNKNOWN",
    localPrototypeTargetValue: 90,
    todayDisplayAssistValue: "NOT_COMPUTABLE",
    unitLabel: "minutes",
    boundaryNote:
      "Unknown current value stays visible and is not collapsed into zero.",
  },
] as const satisfies readonly LocalPrototypeDailyActionMetricInput[];

function getLocalPrototypeDisplayGap(
  current: LocalPrototypeDisplayNumber,
  target: LocalPrototypeDisplayNumber,
): LocalPrototypeDisplayNumber {
  if (typeof current !== "number" || typeof target !== "number") {
    return "NOT_COMPUTABLE";
  }

  return Math.max(target - current, 0);
}

function getGapLabel(gapValue: LocalPrototypeDisplayNumber, unitLabel: string) {
  if (typeof gapValue !== "number") {
    return "Gap not computable from available prototype values";
  }

  if (gapValue === 0) {
    return `No displayed ${unitLabel} gap remains in this prototype view`;
  }

  return `${gapValue} ${unitLabel} displayed gap to local target`;
}

function getRecommendationState(
  metric: LocalPrototypeDailyActionMetricInput,
  displayGapValue: LocalPrototypeDisplayNumber,
): LocalPrototypeDailyActionRecommendationState {
  if (
    metric.currentDisplayValue === "UNAVAILABLE" ||
    metric.localPrototypeTargetValue === "UNAVAILABLE" ||
    metric.todayDisplayAssistValue === "UNAVAILABLE"
  ) {
    return "UNAVAILABLE";
  }

  if (metric.currentDisplayValue === "UNKNOWN") {
    return "UNKNOWN_CURRENT_VALUE";
  }

  if (
    displayGapValue === "NOT_COMPUTABLE" ||
    metric.todayDisplayAssistValue === "NOT_COMPUTABLE"
  ) {
    return "NOT_COMPUTABLE";
  }

  if (displayGapValue === 0) {
    return "COMPLETE_OR_NO_DISPLAYED_GAP";
  }

  return "ACTIONABLE_GAP";
}

function adjustLocalPrototypeDisplayNumber(
  value: LocalPrototypeDisplayNumber,
  delta: number,
): LocalPrototypeDisplayNumber {
  if (typeof value !== "number") {
    return value;
  }

  return Math.max(value + delta, 0);
}

function addLocalPrototypeTodayInputValue(
  value: LocalPrototypeDisplayNumber,
  todayValue: LocalPrototypeDisplayNumber,
): LocalPrototypeDisplayNumber {
  if (typeof value !== "number" || typeof todayValue !== "number") {
    return value;
  }

  return Math.max(value + todayValue, 0);
}

function applyLocalPrototypeTodayInput(
  metric: LocalPrototypeDailyActionMetricInput,
  todayInputValues: LocalPrototypeTodayInputValues,
): LocalPrototypeDailyActionMetricInput {
  const todayValue = todayInputValues[metric.metricId];

  if (metric.metricId === "TALK_TIME_MINUTES") {
    return metric;
  }

  return {
    ...metric,
    currentDisplayValue: addLocalPrototypeTodayInputValue(
      metric.currentDisplayValue,
      todayValue,
    ),
  };
}

export function applyLocalPrototypePlanningTargetMode(
  metric: LocalPrototypeDailyActionMetricInput,
  planningTargetMode: LocalPrototypePlanningTargetMode = DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
): LocalPrototypeDailyActionMetricInput {
  const planningTargetOption =
    getLocalPrototypePlanningTargetOption(planningTargetMode);
  const adjustment = planningTargetOption.metricAdjustments[metric.metricId];

  return {
    ...metric,
    localPrototypeTargetValue: adjustLocalPrototypeDisplayNumber(
      metric.localPrototypeTargetValue,
      adjustment.targetDelta,
    ),
    todayDisplayAssistValue: adjustLocalPrototypeDisplayNumber(
      metric.todayDisplayAssistValue,
      adjustment.todayDisplayAssistDelta,
    ),
    boundaryNote: `${metric.boundaryNote} ${planningTargetOption.shortLabel} mode is local target simulation only.`,
  };
}

function divideLocalPrototypeDisplayNumber(
  numerator: LocalPrototypeDisplayNumber,
  denominator: number,
): LocalPrototypeDisplayNumber {
  if (typeof numerator !== "number" || denominator <= 0) {
    return "NOT_COMPUTABLE";
  }

  return Number((numerator / denominator).toFixed(1));
}

function getLocalPrototypeProjectedFinish(
  progress: LocalPrototypeDisplayNumber,
  completedWorkdayCount: number,
  remainingWorkdayCount: number,
): LocalPrototypeDisplayNumber {
  if (typeof progress !== "number" || completedWorkdayCount <= 0) {
    return "NOT_COMPUTABLE";
  }

  const averagePerCompletedWorkday = progress / completedWorkdayCount;

  return Math.round(
    progress + averagePerCompletedWorkday * remainingWorkdayCount,
  );
}

function getProjectedGapOrSurplus(
  projectedFinish: LocalPrototypeDisplayNumber,
  target: LocalPrototypeDisplayNumber,
): LocalPrototypeDisplayNumber {
  if (typeof projectedFinish !== "number" || typeof target !== "number") {
    return "NOT_COMPUTABLE";
  }

  return projectedFinish - target;
}

function buildMonthlyPaceSummary(
  soldItems: LocalPrototypeDailyActionMetricProjection,
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption,
): LocalPrototypeMonthlyPaceSummary {
  const projectedFinishValue = getLocalPrototypeProjectedFinish(
    soldItems.currentDisplayValue,
    LOCAL_PROTOTYPE_COMPLETED_WORKDAY_COUNT,
    LOCAL_PROTOTYPE_REMAINING_WORKDAY_COUNT,
  );
  const projectedGapOrSurplusValue = getProjectedGapOrSurplus(
    projectedFinishValue,
    soldItems.localPrototypeTargetValue,
  );
  const remainingNeed =
    typeof soldItems.displayGapValue === "number"
      ? soldItems.displayGapValue
      : "NOT_COMPUTABLE";
  const neededPerRemainingWorkdayValue = divideLocalPrototypeDisplayNumber(
    remainingNeed,
    LOCAL_PROTOTYPE_REMAINING_WORKDAY_COUNT,
  );
  const isBehind =
    typeof projectedGapOrSurplusValue === "number" &&
    projectedGapOrSurplusValue < 0;
  const isAhead =
    typeof projectedGapOrSurplusValue === "number" &&
    projectedGapOrSurplusValue > 0;
  const neededLabel =
    typeof neededPerRemainingWorkdayValue === "number"
      ? `${neededPerRemainingWorkdayValue} ${soldItems.unitLabel} per remaining workday`
      : "Needed-per-remaining-workday is not computable";
  const gapOrSurplusLabel =
    typeof projectedGapOrSurplusValue !== "number"
      ? "Projected gap or surplus is not computable"
      : projectedGapOrSurplusValue < 0
        ? `${Math.abs(projectedGapOrSurplusValue)} ${soldItems.unitLabel} projected gap`
        : projectedGapOrSurplusValue > 0
          ? `${projectedGapOrSurplusValue} ${soldItems.unitLabel} projected surplus`
          : "Projected to finish exactly at the local target";
  const paceStory =
    isBehind
      ? `You are on pace to finish below the ${selectedPlanningTargetOption.shortLabel.toLowerCase()} monthly item goal.`
      : isAhead
        ? `You are on pace to finish above the ${selectedPlanningTargetOption.shortLabel.toLowerCase()} monthly item goal.`
        : "You are on pace to finish at the local monthly item goal.";
  const bestNextMove =
    typeof neededPerRemainingWorkdayValue === "number" &&
    neededPerRemainingWorkdayValue > 0
      ? "Keep your month updated and focus today on activity that can move your monthly item projection."
      : "Keep the current month updated and use another computable gap if this one is closed or unavailable.";

  return {
    targetMetricLabel: soldItems.label,
    monthlyTargetValue: soldItems.localPrototypeTargetValue,
    monthToDateProgressValue: soldItems.currentDisplayValue,
    projectedFinishValue,
    projectedGapOrSurplusValue,
    projectedGapOrSurplusLabel: gapOrSurplusLabel,
    neededPerRemainingWorkdayValue,
    neededPerRemainingWorkdayLabel: neededLabel,
    completedWorkdayCount: LOCAL_PROTOTYPE_COMPLETED_WORKDAY_COUNT,
    remainingWorkdayCount: LOCAL_PROTOTYPE_REMAINING_WORKDAY_COUNT,
    paceStory,
    bestNextMove,
    projectionBasis:
      "Based on current month-to-date progress plus screen-local today input. This is local prototype display assistance.",
  };
}

function getStateDisplayLabel(
  recommendationState: LocalPrototypeDailyActionRecommendationState,
) {
  switch (recommendationState) {
    case "ACTIONABLE_GAP":
      return "Actionable gap";
    case "COMPLETE_OR_NO_DISPLAYED_GAP":
      return "No displayed gap";
    case "UNKNOWN_CURRENT_VALUE":
      return "Needs review";
    case "NOT_COMPUTABLE":
      return "Not enough information";
    case "UNAVAILABLE":
      return "Projection unavailable";
  }
}

function getStateDisplayTone(
  recommendationState: LocalPrototypeDailyActionRecommendationState,
): LocalPrototypeDailyActionDisplayTone {
  switch (recommendationState) {
    case "ACTIONABLE_GAP":
      return "ACTIONABLE";
    case "COMPLETE_OR_NO_DISPLAYED_GAP":
      return "COMPLETE";
    case "UNKNOWN_CURRENT_VALUE":
      return "REVIEW";
    case "NOT_COMPUTABLE":
    case "UNAVAILABLE":
      return "UNAVAILABLE";
  }
}

function getGroupLabel(
  recommendationState: LocalPrototypeDailyActionRecommendationState,
) {
  switch (recommendationState) {
    case "ACTIONABLE_GAP":
      return "Actionable";
    case "COMPLETE_OR_NO_DISPLAYED_GAP":
      return "Complete / no gap";
    case "UNKNOWN_CURRENT_VALUE":
      return "Review";
    case "NOT_COMPUTABLE":
    case "UNAVAILABLE":
      return "Unavailable / not computable";
  }
}

function getShortRecommendation(
  metric: LocalPrototypeDailyActionMetricInput,
  recommendationState: LocalPrototypeDailyActionRecommendationState,
) {
  switch (recommendationState) {
    case "ACTIONABLE_GAP":
      switch (metric.metricId) {
        case "SOLD_ALLSTATE_ITEMS":
          return "Focus today on activity that can move your monthly item projection";
        case "POLICY_QUOTES":
          return "Keep quote values as secondary local context";
        case "CALLS":
          return "Keep call values as secondary local context";
        case "TALK_TIME_MINUTES":
          return "Review talk-time input before using it for today's projection";
        case "PYRAMID_HIT_REFERENCE":
          return "Use the pyramid reference as local context, not scoring";
      }
      return "Use today's input to see how your projection changes";
    case "COMPLETE_OR_NO_DISPLAYED_GAP":
      return "Shift focus to another gap";
    case "UNKNOWN_CURRENT_VALUE":
      return "Confirm current value";
    case "NOT_COMPUTABLE":
      return "Use another computable gap";
    case "UNAVAILABLE":
      return "No focus calculated";
  }
}

function getCompactReason(
  metric: LocalPrototypeDailyActionMetricInput,
  displayGapValue: LocalPrototypeDisplayNumber,
  recommendationState: LocalPrototypeDailyActionRecommendationState,
  planningTargetOption: LocalPrototypePlanningTargetOption,
) {
  switch (recommendationState) {
    case "ACTIONABLE_GAP":
      return `${formatLocalPrototypeDisplayNumber(displayGapValue)} ${
        metric.unitLabel
      } displayed gap under ${planningTargetOption.shortLabel.toLowerCase()} mode`;
    case "COMPLETE_OR_NO_DISPLAYED_GAP":
      return "Local target has no displayed gap";
    case "UNKNOWN_CURRENT_VALUE":
      return "Current value is unknown, not zero";
    case "NOT_COMPUTABLE":
      return "Prototype inputs cannot produce a daily number";
    case "UNAVAILABLE":
      return "At least one prototype value is unavailable";
  }
}

function getRecommendationReason(
  metric: LocalPrototypeDailyActionMetricInput,
  displayGapValue: LocalPrototypeDisplayNumber,
  recommendationState: LocalPrototypeDailyActionRecommendationState,
) {
  switch (recommendationState) {
    case "ACTIONABLE_GAP":
      return `${metric.label} has ${formatLocalPrototypeDisplayNumber(
        displayGapValue,
      )} ${metric.unitLabel} of displayed gap against the local prototype target.`;
    case "COMPLETE_OR_NO_DISPLAYED_GAP":
      return `${metric.label} has no displayed gap remaining against the local prototype target.`;
    case "UNKNOWN_CURRENT_VALUE":
      return `${metric.label} is recommended for review because the current value is UNKNOWN and cannot be treated as zero.`;
    case "NOT_COMPUTABLE":
      return `${metric.label} is not computable from the available prototype values.`;
    case "UNAVAILABLE":
      return `${metric.label} has at least one UNAVAILABLE prototype value, so no action recommendation is calculated.`;
  }
}

function getNextFocus(
  metric: LocalPrototypeDailyActionMetricInput,
  recommendationState: LocalPrototypeDailyActionRecommendationState,
) {
  if (recommendationState === "ACTIONABLE_GAP") {
    switch (metric.metricId) {
      case "SOLD_ALLSTATE_ITEMS":
        return "Prioritize closing activity that can move the local sold-item gap today.";
      case "POLICY_QUOTES":
        return "Keep quote values explanatory while the B056 focus interpretation remains primary.";
      case "CALLS":
        return "Keep call values explanatory while the B056 focus interpretation remains primary.";
      case "TALK_TIME_MINUTES":
        return "Spend focused talk-time blocks only if the current value becomes known.";
      case "PYRAMID_HIT_REFERENCE":
        return "Protect one qualifying local pyramid-hit path without treating it as official scoring.";
    }
  }

  if (recommendationState === "COMPLETE_OR_NO_DISPLAYED_GAP") {
    return "Maintain momentum and shift attention to another metric with an actionable displayed gap.";
  }

  if (recommendationState === "UNKNOWN_CURRENT_VALUE") {
    return "Confirm the prototype source value before treating this metric as a daily focus.";
  }

  if (recommendationState === "UNAVAILABLE") {
    return "Leave the metric visible and do not calculate daily focus from unavailable prototype data.";
  }

  return "Do not convert this state into zero; use another actionable metric until inputs are computable.";
}

function getStateExplanation(
  metric: LocalPrototypeDailyActionMetricInput,
  displayGapValue: LocalPrototypeDisplayNumber,
  recommendationState: LocalPrototypeDailyActionRecommendationState,
) {
  switch (recommendationState) {
    case "ACTIONABLE_GAP":
      return "State caused by numeric current and target values with a positive displayed gap.";
    case "COMPLETE_OR_NO_DISPLAYED_GAP":
      return "State caused by numeric current and target values with no displayed gap remaining.";
    case "UNKNOWN_CURRENT_VALUE":
      return "State caused by an UNKNOWN current value; the displayed gap remains NOT_COMPUTABLE instead of zero.";
    case "NOT_COMPUTABLE":
      return `State caused by non-computable prototype inputs or a ${formatLocalPrototypeDisplayNumber(
        displayGapValue,
      )} displayed gap.`;
    case "UNAVAILABLE":
      return "State caused by one or more UNAVAILABLE prototype inputs.";
  }
}

function projectLocalPrototypeDailyActionMetric(
  metric: LocalPrototypeDailyActionMetricInput,
  planningTargetOption: LocalPrototypePlanningTargetOption,
): LocalPrototypeDailyActionMetricProjection {
  const displayGapValue = getLocalPrototypeDisplayGap(
    metric.currentDisplayValue,
    metric.localPrototypeTargetValue,
  );
  const recommendationState = getRecommendationState(metric, displayGapValue);

  return {
    ...metric,
    baselineLocalPrototypeTargetValue:
      localPrototypeMetricInputs.find(
        (input) => input.metricId === metric.metricId,
      )?.localPrototypeTargetValue ?? metric.localPrototypeTargetValue,
    baselineTodayDisplayAssistValue:
      localPrototypeMetricInputs.find(
        (input) => input.metricId === metric.metricId,
      )?.todayDisplayAssistValue ?? metric.todayDisplayAssistValue,
    displayGapValue,
    gapLabel: getGapLabel(displayGapValue, metric.unitLabel),
    recommendationState,
    stateDisplayLabel: getStateDisplayLabel(recommendationState),
    stateDisplayTone: getStateDisplayTone(recommendationState),
    shortRecommendation: getShortRecommendation(metric, recommendationState),
    compactReason: getCompactReason(
      metric,
      displayGapValue,
      recommendationState,
      planningTargetOption,
    ),
    groupLabel: getGroupLabel(recommendationState),
    isActionable: recommendationState === "ACTIONABLE_GAP",
    recommendationReason: getRecommendationReason(
      metric,
      displayGapValue,
      recommendationState,
    ),
    nextFocus: getNextFocus(metric, recommendationState),
    stateExplanation: getStateExplanation(
      metric,
      displayGapValue,
      recommendationState,
    ),
    displayAssistLimit:
      "LOCAL_PROTOTYPE_DISPLAY_ASSISTANCE_ONLY_NOT_OFFICIAL_FORMULA_OR_SHARED_OUTPUT",
  };
}

function getLocalPrototypeDailyFocusOption(
  focusMode: LocalPrototypeDailyFocusMode,
): LocalPrototypeDailyFocusOption {
  return (
    LOCAL_PROTOTYPE_DAILY_FOCUS_OPTIONS.find(
      (option) => option.focusMode === focusMode,
    ) ?? LOCAL_PROTOTYPE_DAILY_FOCUS_OPTIONS[0]
  );
}

function getLocalPrototypePlanningTargetOption(
  planningTargetMode: LocalPrototypePlanningTargetMode,
): LocalPrototypePlanningTargetOption {
  return (
    LOCAL_PROTOTYPE_PLANNING_TARGET_OPTIONS.find(
      (option) => option.planningTargetMode === planningTargetMode,
    ) ?? LOCAL_PROTOTYPE_PLANNING_TARGET_OPTIONS[0]
  );
}

function summarizeLocalPrototypeDailyActionStates(
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[],
): readonly LocalPrototypeDailyActionStateSummary[] {
  const groups = [
    {
      groupLabel: "Actionable",
      stateDisplayTone: "ACTIONABLE",
      stateDisplayLabel: "Actionable gap",
    },
    {
      groupLabel: "Review",
      stateDisplayTone: "REVIEW",
      stateDisplayLabel: "Review needed",
    },
    {
      groupLabel: "Complete / no gap",
      stateDisplayTone: "COMPLETE",
      stateDisplayLabel: "No displayed gap",
    },
    {
      groupLabel: "Unavailable / not computable",
      stateDisplayTone: "UNAVAILABLE",
      stateDisplayLabel: "Unavailable or not computable",
    },
  ] as const satisfies readonly Omit<
    LocalPrototypeDailyActionStateSummary,
    "metricCount" | "metricLabels"
  >[];

  return groups.map((group) => {
    const matchingMetrics = metricProjections.filter(
      (metric) => metric.groupLabel === group.groupLabel,
    );

    return {
      ...group,
      metricCount: matchingMetrics.length,
      metricLabels: matchingMetrics.map((metric) => metric.label),
    };
  });
}

function getLocalPrototypeDeltaLabel(
  adjustedValue: LocalPrototypeDisplayNumber,
  baselineValue: LocalPrototypeDisplayNumber,
  unitLabel: string,
) {
  if (typeof adjustedValue !== "number" || typeof baselineValue !== "number") {
    return "No numeric delta";
  }

  const delta = adjustedValue - baselineValue;

  if (delta === 0) {
    return `No change from baseline ${unitLabel}`;
  }

  return `${delta > 0 ? "+" : ""}${delta} ${unitLabel} from baseline`;
}

function summarizeLocalPrototypeControlImpact(
  primaryMetric: LocalPrototypeDailyActionMetricProjection,
  selectedFocusOption: LocalPrototypeDailyFocusOption,
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption,
): readonly LocalPrototypeDailyActionControlImpact[] {
  return [
    {
      label: "Focus assumption",
      value: selectedFocusOption.shortLabel,
      detail: `${selectedFocusOption.label} changes the lower review metric context; it does not override the B056 primary focus interpretation.`,
    },
    {
      label: "Planning target assumption",
      value: selectedPlanningTargetOption.shortLabel,
      detail: selectedPlanningTargetOption.targetAdjustmentSummary,
    },
    {
      label: "Target change",
      value: getLocalPrototypeDeltaLabel(
        primaryMetric.localPrototypeTargetValue,
        primaryMetric.baselineLocalPrototypeTargetValue,
        primaryMetric.unitLabel,
      ),
      detail: `Displayed target is ${formatLocalPrototypeDisplayNumber(
        primaryMetric.localPrototypeTargetValue,
      )} ${primaryMetric.unitLabel}; baseline is ${formatLocalPrototypeDisplayNumber(
        primaryMetric.baselineLocalPrototypeTargetValue,
      )} ${primaryMetric.unitLabel}.`,
    },
    {
      label: "Visible result",
      value: primaryMetric.stateDisplayLabel,
      detail: `${primaryMetric.gapLabel}. ${primaryMetric.shortRecommendation}.`,
    },
  ];
}

function getFocusInterpretationPatternLabel(
  patternId: LocalPrototypeFocusInterpretationPatternId,
) {
  switch (patternId) {
    case "BEHIND_PACE":
      return "Behind pace";
    case "AHEAD_OF_PACE":
      return "Ahead of pace";
    case "NOT_ENOUGH_INFORMATION":
      return "Not enough information";
    case "SAME_DAY_RECOVERY":
      return "Same-day recovery";
    case "PRIVATE_PLANNING_GAP":
      return "Private planning gap";
    case "STREAK_AT_RISK":
      return "Streak at risk";
    case "PYRAMID_MOMENTUM":
      return "Pyramid momentum";
    case "END_OF_MONTH_URGENCY":
      return "End-of-month urgency";
  }
}

function buildFocusInterpretationSecondaryContext(
  soldItemsMetric: LocalPrototypeDailyActionMetricProjection,
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption,
  pyramidContext: LocalPrototypePyramidContext,
  todayInputValues: LocalPrototypeTodayInputValues,
): readonly LocalPrototypeFocusInterpretationSecondaryContext[] {
  const soldItemsUpdatedToday =
    typeof todayInputValues.SOLD_ALLSTATE_ITEMS === "number" &&
    todayInputValues.SOLD_ALLSTATE_ITEMS > 0;

  return [
    {
      label: "Same-day quick entry",
      value: soldItemsUpdatedToday ? "Updated today" : "Not entered yet",
      detail:
        "Screen-local input can refresh this display only; it is not official activity tracking.",
    },
    {
      label: "Private planning",
      value: selectedPlanningTargetOption.shortLabel,
      detail:
        "The selected planning target changes private local interpretation only.",
    },
    {
      label: "Pyramid streak",
      value: pyramidContext.streakLabel,
      detail:
        "Streak context is motivational only; it does not create scoring, ranking, or compensation behavior.",
    },
    {
      label: "Leaderboard handoff",
      value: "Open Leaderboard later",
      detail:
        "Leaderboard, rank, points, and peer context do not drive this focus.",
    },
    {
      label: "Sold Allstate pace",
      value: getFormattedMetricValue(
        soldItemsMetric,
        soldItemsMetric.currentDisplayValue,
      ),
      detail:
        "Sold Allstate Items pace remains the source-safe monthly focus signal in this prototype.",
    },
  ];
}

function buildLocalPrototypeFocusInterpretation(
  soldItemsMetric: LocalPrototypeDailyActionMetricProjection,
  primaryMetric: LocalPrototypeDailyActionMetricProjection,
  monthlyPaceSummary: LocalPrototypeMonthlyPaceSummary,
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption,
  pyramidContext: LocalPrototypePyramidContext,
  todayInputValues: LocalPrototypeTodayInputValues,
): LocalPrototypeFocusInterpretation {
  const projectedGapOrSurplus =
    monthlyPaceSummary.projectedGapOrSurplusValue;
  const hasSameDaySoldItemsUpdate =
    typeof todayInputValues.SOLD_ALLSTATE_ITEMS === "number" &&
    todayInputValues.SOLD_ALLSTATE_ITEMS > 0;
  const hasProtectedPrimaryState =
    primaryMetric.recommendationState === "UNKNOWN_CURRENT_VALUE" ||
    primaryMetric.recommendationState === "NOT_COMPUTABLE" ||
    primaryMetric.recommendationState === "UNAVAILABLE";
  const hasPrivatePlanningGap =
    selectedPlanningTargetOption.planningTargetMode !== "BASELINE_TARGET" &&
    typeof soldItemsMetric.displayGapValue === "number" &&
    soldItemsMetric.displayGapValue > 0;
  const isEndOfMonthPressure =
    monthlyPaceSummary.remainingWorkdayCount <= 3 &&
    typeof projectedGapOrSurplus === "number" &&
    projectedGapOrSurplus < 0;

  let patternId: LocalPrototypeFocusInterpretationPatternId;
  let signalClass: LocalPrototypeFocusInterpretationSignalClass;
  let primaryFocus: string;
  let reason: string;
  let stateLabel: string;

  if (hasProtectedPrimaryState) {
    patternId = "NOT_ENOUGH_INFORMATION";
    signalClass = "PROTECTED_DISPLAY_STATE";
    primaryFocus = "Worth your attention: keep the protected state visible";
    reason = `${primaryMetric.label} is ${primaryMetric.stateDisplayLabel.toLowerCase()}; this view cannot compute that yet.`;
    stateLabel = primaryMetric.stateDisplayLabel;
  } else if (hasSameDaySoldItemsUpdate) {
    patternId = "SAME_DAY_RECOVERY";
    signalClass = "SAME_DAY_LOCAL_QUICK_ENTRY_CONTEXT";
    primaryFocus = "Focus for today: use the updated Sold Allstate view";
    reason =
      "Updated today: screen-local Sold Allstate Items input refreshed the month-to-date display. Use this as a local planning signal only.";
    stateLabel = "Updated today";
  } else if (hasPrivatePlanningGap) {
    patternId = "PRIVATE_PLANNING_GAP";
    signalClass = "PRIVATE_PLANNING_CONTEXT";
    primaryFocus = "Worth your attention: review the private planning gap";
    reason = `${selectedPlanningTargetOption.shortLabel} private planning leaves ${soldItemsMetric.gapLabel.toLowerCase()}.`;
    stateLabel = selectedPlanningTargetOption.shortLabel;
  } else if (isEndOfMonthPressure) {
    patternId = "END_OF_MONTH_URGENCY";
    signalClass = "MONTH_PERIOD_CONTEXT";
    primaryFocus = "Focus for today: protect the month-end pace";
    reason = `${monthlyPaceSummary.remainingWorkdayCount} remaining workdays makes the local pace time-sensitive while preserving source-owned period boundaries.`;
    stateLabel = "Month period context";
  } else if (typeof projectedGapOrSurplus !== "number") {
    patternId = "NOT_ENOUGH_INFORMATION";
    signalClass = "PROTECTED_DISPLAY_STATE";
    primaryFocus = "Not enough information for a monthly focus";
    reason =
      "Projected gap or surplus is not computable from the available local prototype values.";
    stateLabel = "Not enough information";
  } else if (projectedGapOrSurplus < 0) {
    patternId = "BEHIND_PACE";
    signalClass = "SOLD_ALLSTATE_ITEMS_PACE_CONTEXT";
    primaryFocus = "Focus for today: close the Sold Allstate pace gap";
    reason = `${Math.abs(
      projectedGapOrSurplus,
    )} items are below the local projected finish target, so today is worth your attention.`;
    stateLabel = "Behind local pace";
  } else if (projectedGapOrSurplus > 0) {
    patternId = "AHEAD_OF_PACE";
    signalClass = "SOLD_ALLSTATE_ITEMS_PACE_CONTEXT";
    primaryFocus = "Focus for today: keep the Sold Allstate pace visible";
    reason = `${projectedGapOrSurplus} items are above the local projected finish target. Keep the month updated and use this as a local planning signal.`;
    stateLabel = "Ahead of local pace";
  } else if (pyramidContext.statusLabel === "Pyramid hit open") {
    patternId = "STREAK_AT_RISK";
    signalClass = "PYRAMID_STREAK_CONTEXT";
    primaryFocus = "Worth your attention: keep the streak visible";
    reason =
      "Pyramid context is open in this local view; treat it as motivational context only.";
    stateLabel = pyramidContext.streakLabel;
  } else {
    patternId = "PYRAMID_MOMENTUM";
    signalClass = "PYRAMID_STREAK_CONTEXT";
    primaryFocus = "Focus for today: carry the pyramid momentum forward";
    reason =
      "The local pyramid context shows momentum, but it remains motivational and non-authoritative.";
    stateLabel = pyramidContext.streakLabel;
  }

  return {
    patternId,
    patternLabel: getFocusInterpretationPatternLabel(patternId),
    primaryFocus,
    reason,
    signalClass,
    stateLabel,
    sourceHandoffLabel: "B055 Rep Home focus interpretation boundary",
    nonAuthorityBoundary:
      "Local display assistance only; not a task, not official activity tracking, and not manager approved.",
    secondaryContext: buildFocusInterpretationSecondaryContext(
      soldItemsMetric,
      selectedPlanningTargetOption,
      pyramidContext,
      todayInputValues,
    ),
  };
}

function getFormattedMetricValue(
  metric: LocalPrototypeDailyActionMetricProjection,
  value: LocalPrototypeDisplayNumber,
) {
  return `${formatLocalPrototypeDisplayNumber(value)}${
    typeof value === "number" ? ` ${metric.unitLabel}` : ""
  }`;
}

function findMetricProjection(
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[],
  metricId: LocalPrototypeDailyActionMetricId,
) {
  return metricProjections.find((metric) => metric.metricId === metricId)!;
}

function summarizeGoalSituation(
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[],
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption,
): readonly LocalPrototypeRepHomeProductItem[] {
  const soldItems = findMetricProjection(
    metricProjections,
    "SOLD_ALLSTATE_ITEMS",
  );

  return [
    {
      label: "Official goal context",
      value: "Synthetic official target shown separately",
      detail: `${getFormattedMetricValue(
        soldItems,
        soldItems.baselineLocalPrototypeTargetValue,
      )} remains the source-backed display target; unresolved and zero states must stay distinct.`,
      source: "ZPE-GOALS-001",
    },
    {
      label: "Private planning target",
      value: selectedPlanningTargetOption.label,
      detail:
        "The selected planning target changes local interpretation only and does not mutate the official goal.",
      source: "ZPE-GOALS-002",
    },
    {
      label: "Target / gap",
      value: soldItems.gapLabel,
      detail:
        "The displayed gap is local prototype display assistance, not official formula output or shared truth.",
      source: "ZPE-COMP-002 + ZPE-OUTPUT-002",
    },
  ];
}

function summarizeActivitySnapshot(
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[],
): readonly LocalPrototypeRepHomeProductItem[] {
  return [
    findMetricProjection(metricProjections, "CALLS"),
    findMetricProjection(metricProjections, "POLICY_QUOTES"),
    findMetricProjection(metricProjections, "TALK_TIME_MINUTES"),
    findMetricProjection(metricProjections, "PYRAMID_HIT_REFERENCE"),
    findMetricProjection(metricProjections, "SOLD_ALLSTATE_ITEMS"),
  ].map((metric) => ({
    label: metric.label,
    value: getFormattedMetricValue(metric, metric.currentDisplayValue),
    detail: metric.boundaryNote,
    source:
      metric.metricId === "PYRAMID_HIT_REFERENCE"
        ? "ZPE-ACTIVITY-006 + ZPE-GOALS-001"
        : "ZPE-ACTIVITY-006",
  }));
}

function summarizeAttention(
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[],
): readonly LocalPrototypeRepHomeProductItem[] {
  const actionable = metricProjections.filter((metric) => metric.isActionable);
  const review = metricProjections.filter(
    (metric) => metric.recommendationState === "UNKNOWN_CURRENT_VALUE",
  );
  const notComputable = metricProjections.filter(
    (metric) =>
      metric.recommendationState === "NOT_COMPUTABLE" ||
      metric.recommendationState === "UNAVAILABLE",
  );

  return [
    {
      label: "Actionable gaps",
      value: `${actionable.length} visible`,
      detail:
        actionable.length > 0
          ? actionable.map((metric) => metric.label).join(", ")
          : "No metric currently has an actionable local numeric gap.",
      source: "ZPE-BUILD-033 + ZPE-BUILD-041",
    },
    {
      label: "Review before acting",
      value: `${review.length} review state`,
      detail:
        review.length > 0
          ? review.map((metric) => metric.label).join(", ")
          : "No current value is marked UNKNOWN in this synthetic view.",
      source: "ZPE-COMP-002",
    },
    {
      label: "Not computable",
      value: `${notComputable.length} protected`,
      detail:
        "Unknown, unavailable, and not-computable states stay visible instead of becoming zero.",
      source: "ZPE-COMP-002 + ZPE-OUTPUT-002",
    },
  ];
}

function summarizePlanningInterpretation(
  primaryMetric: LocalPrototypeDailyActionMetricProjection,
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption,
): readonly LocalPrototypeRepHomeProductItem[] {
  return [
    {
      label: "What it takes",
      value: primaryMetric.shortRecommendation,
      detail:
        "Interpretation is based on remaining local display gap and today assist only.",
      source: "ZPE-COMP-002",
    },
    {
      label: "Needed today",
      value: getFormattedMetricValue(
        primaryMetric,
        primaryMetric.todayDisplayAssistValue,
      ),
      detail:
        "Needed-today language is local display assistance, not an official needed-per-day formula.",
      source: "ZPE-COMP-002 + ZPE-GOALS-002",
    },
    {
      label: "Planning mode",
      value: selectedPlanningTargetOption.shortLabel,
      detail:
        "Private planning interpretation remains non-official and private by default.",
      source: "ZPE-GOALS-002 + ZPE-OUTPUT-002",
    },
  ];
}

function summarizePyramidContext(
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[],
): LocalPrototypePyramidContext {
  const pyramidHit = findMetricProjection(
    metricProjections,
    "PYRAMID_HIT_REFERENCE",
  );
  const hasKnownGap = typeof pyramidHit.displayGapValue === "number";
  const isHitRecorded = hasKnownGap && pyramidHit.displayGapValue === 0;

  return {
    statusLabel: isHitRecorded ? "Pyramid hit recorded" : "Pyramid hit open",
    streakLabel: isHitRecorded ? "4-day streak protected" : "3-day streak",
    todayLabel: isHitRecorded
      ? "Updated today"
      : "One local pyramid hit still helps the streak story",
    eligibilityLabel: "Eligible day",
    motivation: isHitRecorded
      ? "Nice work. Keep the streak visible and move to the next focus."
      : "Keep the streak alive with one more local pyramid hit path today.",
    protectedStateNotes: [
      {
        label: "Eligible day",
        value: "Active selling day",
        detail:
          "Eligible days, days off, holidays, and not-enough-information states stay separate so your streak is not treated unfairly.",
        source: "ZPE-GOALS-001",
      },
      {
        label: "Pyramid daily goal",
        value: getFormattedMetricValue(
          pyramidHit,
          pyramidHit.localPrototypeTargetValue,
        ),
        detail:
          "This is local display context only; it is not scoring, compensation, payout, or official validation.",
        source: "ZPE-GOALS-001 + ZPE-ACTIVITY-006",
      },
      {
        label: "Streak context",
        value: isHitRecorded ? "Protected today" : "Needs review",
        detail:
          "Streak language is motivational prototype context and does not create leaderboard points or manager approval.",
        source: "ZPE-BUILD-053",
      },
    ],
  };
}

function summarizePrivatePlanning(
  primaryMetric: LocalPrototypeDailyActionMetricProjection,
  selectedPlanningTargetOption: LocalPrototypePlanningTargetOption,
): readonly LocalPrototypeRepHomeProductItem[] {
  return [
    {
      label: "Private planning",
      value: selectedPlanningTargetOption.label,
      detail:
        "Only this screen uses the selected planning assumption; it is not shared, approved, or saved.",
      source: "ZPE-GOALS-002",
    },
    {
      label: "Today interpretation",
      value: primaryMetric.shortRecommendation,
      detail:
        "The recommendation is a local planning interpretation, not assigned work or an official action plan.",
      source: "ZPE-BUILD-053",
    },
    {
      label: "Visibility",
      value: "Private planning",
      detail:
        "This context is rep-private in the prototype and is not manager-visible, report-visible, or leaderboard input.",
      source: "ZPE-AUTH-001 + ZPE-OUTPUT-002",
    },
  ];
}

function getCompactLeaderboardSnapshot(): LocalPrototypeLeaderboardSnapshot {
  return {
    freshnessLabel: "Leaderboard not updated",
    currentRepRankLabel: "Rank 4",
    currentRepPointsLabel: "74 pts",
    leaderLabel: "Jordan",
    leaderPointsLabel: "92 pts",
    rows: [
      {
        rankLabel: "2",
        displayName: "Casey",
        pointsLabel: "86 pts",
        relationLabel: "Above",
        isCurrentRep: false,
      },
      {
        rankLabel: "3",
        displayName: "Morgan",
        pointsLabel: "79 pts",
        relationLabel: "Above",
        isCurrentRep: false,
      },
      {
        rankLabel: "4",
        displayName: "You",
        pointsLabel: "74 pts",
        relationLabel: "Current rep",
        isCurrentRep: true,
      },
      {
        rankLabel: "5",
        displayName: "Riley",
        pointsLabel: "71 pts",
        relationLabel: "Below",
        isCurrentRep: false,
      },
      {
        rankLabel: "6",
        displayName: "Avery",
        pointsLabel: "68 pts",
        relationLabel: "Below",
        isCurrentRep: false,
      },
    ],
    handoffLabel: "Open Leaderboard later",
    boundaryNote:
      "Synthetic active competition snapshot only; points and rank are not official formulas, compensation, payout, or competition rules.",
  };
}

function getAdjacentHandoffs(): readonly LocalPrototypeAdjacentHandoff[] {
  return [
    {
      label: "Rep Stats",
      detail: "Deeper personal performance detail.",
    },
    {
      label: "Goals / Planning",
      detail: "More private planning context.",
    },
    {
      label: "Activity Review",
      detail: "Historical, late, correction, or review workflows.",
    },
    {
      label: "Full Leaderboard",
      detail: "Detailed competition context after later source defines it.",
    },
    {
      label: "Admin / Prototype Review",
      detail: "Source trace and review details.",
    },
  ];
}

export function projectLocalPrototypeRepDailyAction(): LocalPrototypeRepDailyActionProjection {
  return projectLocalPrototypeRepDailyActionForControls(
    DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE,
    DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
  );
}

export function projectLocalPrototypeRepDailyActionForFocusMode(
  focusMode: LocalPrototypeDailyFocusMode = DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE,
): LocalPrototypeRepDailyActionProjection {
  return projectLocalPrototypeRepDailyActionForControls(
    focusMode,
    DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
  );
}

export function projectLocalPrototypeRepDailyActionForControls(
  focusMode: LocalPrototypeDailyFocusMode = DEFAULT_LOCAL_PROTOTYPE_DAILY_FOCUS_MODE,
  planningTargetMode: LocalPrototypePlanningTargetMode = DEFAULT_LOCAL_PROTOTYPE_PLANNING_TARGET_MODE,
  todayInputValues: LocalPrototypeTodayInputValues = DEFAULT_LOCAL_PROTOTYPE_TODAY_INPUT_VALUES,
): LocalPrototypeRepDailyActionProjection {
  const selectedFocusOption = getLocalPrototypeDailyFocusOption(focusMode);
  const selectedPlanningTargetOption =
    getLocalPrototypePlanningTargetOption(planningTargetMode);
  const metricProjections = localPrototypeMetricInputs
    .map((metric) =>
      applyLocalPrototypeTodayInput(metric, todayInputValues),
    )
    .map((metric) =>
      applyLocalPrototypePlanningTargetMode(
        metric,
        selectedPlanningTargetOption.planningTargetMode,
      ),
    )
    .map((metric) =>
      projectLocalPrototypeDailyActionMetric(
        metric,
        selectedPlanningTargetOption,
      ),
    );
  const primaryMetric = metricProjections.find(
    (metric) => metric.metricId === selectedFocusOption.primaryMetricId,
  )!;
  const soldItemsMetric = findMetricProjection(
    metricProjections,
    "SOLD_ALLSTATE_ITEMS",
  );
  const monthlyPaceSummary = buildMonthlyPaceSummary(
    soldItemsMetric,
    selectedPlanningTargetOption,
  );
  const pyramidContext = summarizePyramidContext(metricProjections);
  const focusInterpretation = buildLocalPrototypeFocusInterpretation(
    soldItemsMetric,
    primaryMetric,
    monthlyPaceSummary,
    selectedPlanningTargetOption,
    pyramidContext,
    todayInputValues,
  );

  return {
    dataKind: LOCAL_PROTOTYPE_DAILY_ACTION_DATA_KIND,
    selectedSyntheticRep,
    selectedFocusMode: selectedFocusOption.focusMode,
    selectedFocusOption,
    selectedPlanningTargetMode:
      selectedPlanningTargetOption.planningTargetMode,
    selectedPlanningTargetOption,
    todayInputValues,
    localFocusControlBoundaryLabel:
      "Local prototype review emphasis only; not persisted, shared, production, queued, or tracked",
    localPlanningTargetControlBoundaryLabel:
      "Local prototype target simulation only; not persisted, shared, production, manager approved, or a goal mutation",
    planningPeriodLabel: "Local demo projection",
    planningTargetLabel: "Local prototype planning target",
    planningTargetAdjustmentSummary:
      selectedPlanningTargetOption.targetAdjustmentSummary,
    officialTruthBoundaryLabel:
      "Not official state, not production persistence, not shared output",
    monthlyPaceSummary,
    focusInterpretation,
    primaryMetric,
    metricProjections,
    stateSummary: summarizeLocalPrototypeDailyActionStates(metricProjections),
    controlImpactNotes: summarizeLocalPrototypeControlImpact(
      primaryMetric,
      selectedFocusOption,
      selectedPlanningTargetOption,
    ),
    goalSituation: summarizeGoalSituation(
      metricProjections,
      selectedPlanningTargetOption,
    ),
    activitySnapshot: summarizeActivitySnapshot(metricProjections),
    attentionSummary: summarizeAttention(metricProjections),
    planningInterpretation: summarizePlanningInterpretation(
      primaryMetric,
      selectedPlanningTargetOption,
    ),
    pyramidContext,
    privatePlanningSummary: summarizePrivatePlanning(
      primaryMetric,
      selectedPlanningTargetOption,
    ),
    leaderboardSnapshot: getCompactLeaderboardSnapshot(),
    adjacentHandoffs: getAdjacentHandoffs(),
    stateLegend: [
      "Actionable gap = local numeric gap that can guide lower review context.",
      "Review needed = value must be confirmed before it can inform local context.",
      "No displayed gap = local prototype target shows no remaining gap.",
      "Unavailable or not computable = visible but not converted into zero.",
    ],
    todayGuidance: [
      `Selected local review emphasis: ${selectedFocusOption.label}.`,
      `Selected local planning target: ${selectedPlanningTargetOption.label}.`,
      selectedPlanningTargetOption.targetAdjustmentSummary,
      `${selectedFocusOption.recommendationPrefix}: ${primaryMetric.shortRecommendation}.`,
      `${primaryMetric.label}: ${primaryMetric.shortRecommendation}.`,
      `${primaryMetric.stateDisplayLabel}: ${primaryMetric.compactReason}.`,
      "Leave unknown or not-computable values visible instead of turning them into zero.",
    ],
    unavailableStateNotes: [
      "Unknown talk-time progress stays visible as review-needed/not-computable guidance.",
      "Unavailable or not-computable prototype inputs do not become zero-valued progress.",
      "Prototype guidance is narrative display assistance, not an official assignment, queue, workflow, or managerial commitment.",
    ],
    sourceBoundaryNotes: [
      "B056 local/prototype Rep Home focus interpretation refinement only.",
      "Synthetic data only; no real rep, customer, financial, CRM, or Allstate data.",
      "No official formulas, projection engine, compensation, scoring, ranking, leaderboard, backend, schema, auth, API, or production persistence.",
    ],
    projectionLimit:
      "MODULE_LOCAL_DETERMINISTIC_DISPLAY_ASSISTANCE_NO_API_NO_PERSISTENCE_NO_MUTATION",
  };
}

export function formatLocalPrototypeDisplayNumber(
  value: LocalPrototypeDisplayNumber,
) {
  return typeof value === "number" ? value.toLocaleString("en-US") : value;
}

export function formatRepHomeProtectedDisplayValue(
  value: LocalPrototypeDisplayNumber,
) {
  switch (value) {
    case "UNKNOWN":
      return "Not entered yet";
    case "NOT_COMPUTABLE":
      return "Not enough information";
    case "UNAVAILABLE":
      return "Projection unavailable";
    default:
      return value.toLocaleString("en-US");
  }
}

export const LOCAL_PROTOTYPE_REP_DAILY_ACTION_PROJECTION =
  projectLocalPrototypeRepDailyAction();
