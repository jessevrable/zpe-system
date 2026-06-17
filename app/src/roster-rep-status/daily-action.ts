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
  | "TALK_TIME_MINUTES";

export type LocalPrototypeDailyActionRecommendationState =
  | "ACTIONABLE_GAP"
  | "COMPLETE_OR_NO_DISPLAYED_GAP"
  | "UNKNOWN_CURRENT_VALUE"
  | "NOT_COMPUTABLE"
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
    displayGapValue: LocalPrototypeDisplayNumber;
    gapLabel: string;
    recommendationState: LocalPrototypeDailyActionRecommendationState;
    isActionable: boolean;
    recommendationReason: string;
    nextFocus: string;
    stateExplanation: string;
    displayAssistLimit:
      "LOCAL_PROTOTYPE_DISPLAY_ASSISTANCE_ONLY_NOT_OFFICIAL_FORMULA_OR_SHARED_OUTPUT";
  }
>;

export type LocalPrototypeRepDailyActionProjection = Readonly<{
  dataKind: typeof LOCAL_PROTOTYPE_DAILY_ACTION_DATA_KIND;
  selectedSyntheticRep: SyntheticRosterRepPrototypeScenario;
  planningPeriodLabel: "Synthetic current month";
  planningTargetLabel: "Local prototype planning target";
  officialTruthBoundaryLabel:
    "Not official state, not production persistence, not shared output";
  primaryMetric: LocalPrototypeDailyActionMetricProjection;
  metricProjections: readonly LocalPrototypeDailyActionMetricProjection[];
  todayGuidance: readonly string[];
  unavailableStateNotes: readonly string[];
  sourceBoundaryNotes: readonly string[];
  projectionLimit:
    "MODULE_LOCAL_DETERMINISTIC_DISPLAY_ASSISTANCE_NO_API_NO_PERSISTENCE_NO_MUTATION";
}>;

const selectedSyntheticRep = SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS.find(
  (scenario) =>
    scenario.syntheticScenarioId === "SYNTHETIC_SCENARIO_ACTIVE_SELLER",
)!;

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
        return "Create or advance quote opportunities before using this metric as completed.";
      case "CALLS":
        return "Use the call gap to refill near-term quote and sales opportunities.";
      case "TALK_TIME_MINUTES":
        return "Spend focused talk-time blocks only if the current value becomes known.";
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
): LocalPrototypeDailyActionMetricProjection {
  const displayGapValue = getLocalPrototypeDisplayGap(
    metric.currentDisplayValue,
    metric.localPrototypeTargetValue,
  );
  const recommendationState = getRecommendationState(metric, displayGapValue);

  return {
    ...metric,
    displayGapValue,
    gapLabel: getGapLabel(displayGapValue, metric.unitLabel),
    recommendationState,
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

export function projectLocalPrototypeRepDailyAction(): LocalPrototypeRepDailyActionProjection {
  const metricProjections = localPrototypeMetricInputs.map(
    projectLocalPrototypeDailyActionMetric,
  );
  const primaryMetric = metricProjections.find(
    (metric) => metric.metricId === "SOLD_ALLSTATE_ITEMS",
  )!;

  return {
    dataKind: LOCAL_PROTOTYPE_DAILY_ACTION_DATA_KIND,
    selectedSyntheticRep,
    planningPeriodLabel: "Synthetic current month",
    planningTargetLabel: "Local prototype planning target",
    officialTruthBoundaryLabel:
      "Not official state, not production persistence, not shared output",
    primaryMetric,
    metricProjections,
    todayGuidance: [
      `${primaryMetric.label} is the primary focus because its state is ${primaryMetric.recommendationState}.`,
      primaryMetric.nextFocus,
      "Leave unknown or not-computable values visible instead of turning them into zero.",
    ],
    unavailableStateNotes: [
      "Unknown talk-time progress is preserved as UNKNOWN_CURRENT_VALUE and shown as not computable for daily guidance.",
      "Unavailable or not-computable prototype inputs do not become zero-valued progress.",
      "Prototype guidance is narrative display assistance, not an official assignment, queue, workflow, or managerial commitment.",
    ],
    sourceBoundaryNotes: [
      "B042 local/prototype surface only.",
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

export const LOCAL_PROTOTYPE_REP_DAILY_ACTION_PROJECTION =
  projectLocalPrototypeRepDailyAction();
