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

function projectLocalPrototypeDailyActionMetric(
  metric: LocalPrototypeDailyActionMetricInput,
): LocalPrototypeDailyActionMetricProjection {
  const displayGapValue = getLocalPrototypeDisplayGap(
    metric.currentDisplayValue,
    metric.localPrototypeTargetValue,
  );

  return {
    ...metric,
    displayGapValue,
    gapLabel: getGapLabel(displayGapValue, metric.unitLabel),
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
      `Use the ${primaryMetric.label.toLowerCase()} gap as the local prototype focus for today.`,
      "Treat quote and call values as display assistance for choosing where to spend attention.",
      "Leave unknown or not-computable values visible instead of turning them into zero.",
    ],
    unavailableStateNotes: [
      "Unknown talk-time progress is shown as not computable for daily guidance.",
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
