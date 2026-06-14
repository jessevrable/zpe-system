import {
  getRosterRepRecordReadModelSourceReferences,
  getRosterRepStatusBoundaryNote,
  ROSTER_REP_STATUS_NON_OWNERSHIP_BOUNDARIES,
  ROSTER_REP_STATUS_VALUES,
} from "./boundary";
import type { RosterRepStatusValue } from "./boundary";
import {
  ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS,
  SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
  SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
} from "./scenario-data";
import type {
  RosterRepPrototypeScenarioGroup,
  SyntheticRosterRepPrototypeScenario,
} from "./scenario-data";

export type RosterRepPrototypeScenarioCard = Readonly<{
  projectionKind: "STATIC_SYNTHETIC_ROSTER_REP_SCENARIO_CARD";
  syntheticScenarioId: SyntheticRosterRepPrototypeScenario["syntheticScenarioId"];
  syntheticRepIdentityRef: SyntheticRosterRepPrototypeScenario["syntheticRepIdentityRef"];
  syntheticDisplayName: SyntheticRosterRepPrototypeScenario["syntheticDisplayName"];
  lifecycleStatus: RosterRepStatusValue;
  lifecycleStatusNote: ReturnType<typeof getRosterRepStatusBoundaryNote>;
  scenarioGroup: RosterRepPrototypeScenarioGroup;
  syntheticRoleContextLabel: SyntheticRosterRepPrototypeScenario["syntheticRoleContextLabel"];
  staticPrototypeNarrative: string;
  staticBoundaryNote: string;
  representationLimit:
    "STATIC_DISPLAY_CARD_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC";
}>;

export type RosterRepPrototypeScenarioGroupSummary = Readonly<{
  scenarioGroup: RosterRepPrototypeScenarioGroup;
  syntheticScenarioCount: number;
  lifecycleStatuses: readonly RosterRepStatusValue[];
}>;

export type RosterRepPrototypeLifecycleStatusCount = Readonly<{
  lifecycleStatus: RosterRepStatusValue;
  lifecycleStatusNote: ReturnType<typeof getRosterRepStatusBoundaryNote>;
  syntheticScenarioCount: number;
}>;

export type RosterRepPrototypeDashboardSummary = Readonly<{
  summaryKind: "STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DASHBOARD_SUMMARY";
  totalSyntheticScenarios: number;
  scenarioGroupCount: number;
  lifecycleStatusCount: number;
  activeSellingScenarioCount: number;
  retainedOrHistoricalScenarioCount: number;
  nonProductionScenarioCount: number;
  dashboardLimit:
    "STATIC_SUMMARY_ONLY_NOT_OPERATIONAL_METRIC_NOT_BUSINESS_LOGIC";
}>;

export type RosterRepPrototypeSourceBoundaryProjection = Readonly<{
  projectionKind: "STATIC_SOURCE_BOUNDARY_PROJECTION";
  sourceReferences: ReturnType<typeof getRosterRepRecordReadModelSourceReferences>;
  scenarioDataKind: typeof SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND;
  boundaryNotes: readonly string[];
  blockedScopeReminder: readonly string[];
}>;

export type RosterRepPrototypeScenarioSection = Readonly<{
  scenarioGroup: RosterRepPrototypeScenarioGroup;
  summary: RosterRepPrototypeScenarioGroupSummary;
  scenarios: readonly RosterRepPrototypeScenarioCard[];
}>;

export type RosterRepPrototypeScenarioProjection = Readonly<{
  projectionKind: "STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION";
  scenarioCards: readonly RosterRepPrototypeScenarioCard[];
  groupSummaries: readonly RosterRepPrototypeScenarioGroupSummary[];
  lifecycleStatusCounts: readonly RosterRepPrototypeLifecycleStatusCount[];
  dashboardSummary: RosterRepPrototypeDashboardSummary;
  sourceBoundaryProjection: RosterRepPrototypeSourceBoundaryProjection;
  scenarioSections: readonly RosterRepPrototypeScenarioSection[];
  projectionLimit:
    "MODULE_LOCAL_STATIC_READ_ONLY_DETERMINISTIC_NO_EXTERNAL_STATE_NO_API_NO_PERSISTENCE_NO_INTERACTION";
}>;

const blockedScopeReminder = [
  "No real customer, user, rep, production, seed, migration, import, or export data.",
  "No schema, collections, DTOs, payload contracts, APIs, server actions, auth, claims, route guards, security rules, persistence, deployment, integrations, telemetry, or environment configuration.",
  "No mutation, forms, user input, search, filters, tabs, toggles, click handlers, local React state, browser storage, workflow, sync, recalculation, compensation, scoring, or business logic.",
  "No package, lockfile, dependency, config, generated inventory, executable test-runner, app/tests, broad UI redesign, shared design system, auto-approval, auto-merge, or merge.",
] as const;

export function projectRosterRepPrototypeScenarioCards(
  scenarios: readonly SyntheticRosterRepPrototypeScenario[] =
    SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
): readonly RosterRepPrototypeScenarioCard[] {
  return scenarios.map((scenario) => ({
    projectionKind: "STATIC_SYNTHETIC_ROSTER_REP_SCENARIO_CARD",
    syntheticScenarioId: scenario.syntheticScenarioId,
    syntheticRepIdentityRef: scenario.syntheticRepIdentityRef,
    syntheticDisplayName: scenario.syntheticDisplayName,
    lifecycleStatus: scenario.lifecycleStatus,
    lifecycleStatusNote: getRosterRepStatusBoundaryNote(
      scenario.lifecycleStatus,
    ),
    scenarioGroup: scenario.scenarioGroup,
    syntheticRoleContextLabel: scenario.syntheticRoleContextLabel,
    staticPrototypeNarrative: scenario.staticPrototypeNarrative,
    staticBoundaryNote: scenario.staticBoundaryNote,
    representationLimit:
      "STATIC_DISPLAY_CARD_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  }));
}

export function summarizeRosterRepPrototypeScenarioGroups(
  scenarios: readonly SyntheticRosterRepPrototypeScenario[] =
    SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
): readonly RosterRepPrototypeScenarioGroupSummary[] {
  return ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS.map((scenarioGroup) => ({
    scenarioGroup,
    syntheticScenarioCount: scenarios.filter(
      (scenario) => scenario.scenarioGroup === scenarioGroup,
    ).length,
    lifecycleStatuses: ROSTER_REP_STATUS_VALUES.filter((status) =>
      scenarios.some(
        (scenario) =>
          scenario.scenarioGroup === scenarioGroup &&
          scenario.lifecycleStatus === status,
      ),
    ),
  }));
}

export function countRosterRepPrototypeLifecycleStatuses(
  scenarios: readonly SyntheticRosterRepPrototypeScenario[] =
    SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
): readonly RosterRepPrototypeLifecycleStatusCount[] {
  return ROSTER_REP_STATUS_VALUES.map((lifecycleStatus) => ({
    lifecycleStatus,
    lifecycleStatusNote: getRosterRepStatusBoundaryNote(lifecycleStatus),
    syntheticScenarioCount: scenarios.filter(
      (scenario) => scenario.lifecycleStatus === lifecycleStatus,
    ).length,
  }));
}

export function getRosterRepPrototypeDashboardSummary(
  scenarios: readonly SyntheticRosterRepPrototypeScenario[] =
    SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
): RosterRepPrototypeDashboardSummary {
  return {
    summaryKind: "STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DASHBOARD_SUMMARY",
    totalSyntheticScenarios: scenarios.length,
    scenarioGroupCount: ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS.length,
    lifecycleStatusCount: ROSTER_REP_STATUS_VALUES.length,
    activeSellingScenarioCount: scenarios.filter(
      (scenario) => scenario.scenarioGroup === "active selling",
    ).length,
    retainedOrHistoricalScenarioCount: scenarios.filter((scenario) =>
      ["inactive/historical", "archived/retained"].includes(
        scenario.scenarioGroup,
      ),
    ).length,
    nonProductionScenarioCount: scenarios.filter(
      (scenario) =>
        scenario.syntheticDataKind ===
        SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    ).length,
    dashboardLimit:
      "STATIC_SUMMARY_ONLY_NOT_OPERATIONAL_METRIC_NOT_BUSINESS_LOGIC",
  };
}

export function getRosterRepPrototypeSourceBoundaryProjection(): RosterRepPrototypeSourceBoundaryProjection {
  return {
    projectionKind: "STATIC_SOURCE_BOUNDARY_PROJECTION",
    sourceReferences: getRosterRepRecordReadModelSourceReferences(),
    scenarioDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    boundaryNotes: ROSTER_REP_STATUS_NON_OWNERSHIP_BOUNDARIES,
    blockedScopeReminder,
  };
}

export function getRosterRepPrototypeScenarioSections(
  scenarioCards: readonly RosterRepPrototypeScenarioCard[] =
    projectRosterRepPrototypeScenarioCards(),
  groupSummaries: readonly RosterRepPrototypeScenarioGroupSummary[] =
    summarizeRosterRepPrototypeScenarioGroups(),
): readonly RosterRepPrototypeScenarioSection[] {
  return ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS.map((scenarioGroup) => ({
    scenarioGroup,
    summary: groupSummaries.find(
      (summary) => summary.scenarioGroup === scenarioGroup,
    )!,
    scenarios: scenarioCards.filter(
      (scenario) => scenario.scenarioGroup === scenarioGroup,
    ),
  }));
}

export function projectRosterRepPrototypeScenarios(
  scenarios: readonly SyntheticRosterRepPrototypeScenario[] =
    SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
): RosterRepPrototypeScenarioProjection {
  const scenarioCards = projectRosterRepPrototypeScenarioCards(scenarios);
  const groupSummaries = summarizeRosterRepPrototypeScenarioGroups(scenarios);

  return {
    projectionKind: "STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION",
    scenarioCards,
    groupSummaries,
    lifecycleStatusCounts: countRosterRepPrototypeLifecycleStatuses(scenarios),
    dashboardSummary: getRosterRepPrototypeDashboardSummary(scenarios),
    sourceBoundaryProjection: getRosterRepPrototypeSourceBoundaryProjection(),
    scenarioSections: getRosterRepPrototypeScenarioSections(
      scenarioCards,
      groupSummaries,
    ),
    projectionLimit:
      "MODULE_LOCAL_STATIC_READ_ONLY_DETERMINISTIC_NO_EXTERNAL_STATE_NO_API_NO_PERSISTENCE_NO_INTERACTION",
  };
}

export const SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION =
  projectRosterRepPrototypeScenarios();
