import {
  ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
  ROSTER_REP_RECORD_READ_MODEL_SOURCE,
  ROSTER_REP_STATUS_SOURCE,
} from "./boundary";
import type { RosterRepStatusValue } from "./boundary";

export const SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND =
  "SYNTHETIC_NON_PRODUCTION_ROSTER_REP_PROTOTYPE_SCENARIO" as const;

export const ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS = [
  "pending onboarding",
  "active selling",
  "inactive/historical",
  "test/training rep",
  "archived/retained",
] as const;

export type RosterRepPrototypeScenarioGroup =
  (typeof ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS)[number];

export type SyntheticRosterRepPrototypeScenario = Readonly<{
  syntheticDataKind: typeof SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND;
  syntheticScenarioId: `SYNTHETIC_SCENARIO_${string}`;
  syntheticRepIdentityRef: `SYNTHETIC_REP_${string}`;
  syntheticDisplayName: `Synthetic ${string}`;
  lifecycleStatus: RosterRepStatusValue;
  scenarioGroup: RosterRepPrototypeScenarioGroup;
  syntheticRoleContextLabel: `Synthetic ${string}`;
  staticPrototypeNarrative: string;
  staticBoundaryNote: string;
  lifecycleStatusSource: typeof ROSTER_REP_STATUS_SOURCE;
  lifecycleRecordSource: typeof ROSTER_REP_RECORD_READ_MODEL_SOURCE;
  identityContextSource: typeof ROSTER_REP_IDENTITY_CONTEXT_SOURCE;
  representationLimit:
    "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC";
}>;

export const SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS = [
  {
    syntheticDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    syntheticScenarioId: "SYNTHETIC_SCENARIO_PENDING_ONBOARDING",
    syntheticRepIdentityRef: "SYNTHETIC_REP_ONBOARDING",
    syntheticDisplayName: "Synthetic Onboarding Rep",
    lifecycleStatus: "PENDING",
    scenarioGroup: "pending onboarding",
    syntheticRoleContextLabel: "Synthetic New Seller Context",
    staticPrototypeNarrative:
      "Static onboarding scenario for a rep identity that exists only as non-production prototype display context.",
    staticBoundaryNote:
      "PENDING remains lifecycle display context only and does not create workflow, auth, schema, or persistence behavior.",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  },
  {
    syntheticDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    syntheticScenarioId: "SYNTHETIC_SCENARIO_ACTIVE_SELLER",
    syntheticRepIdentityRef: "SYNTHETIC_REP_ACTIVE_SELLER",
    syntheticDisplayName: "Synthetic Active Seller",
    lifecycleStatus: "ACTIVE",
    scenarioGroup: "active selling",
    syntheticRoleContextLabel: "Synthetic Current Production Context",
    staticPrototypeNarrative:
      "Static active-selling scenario for inspecting current roster display without implying real production data.",
    staticBoundaryNote:
      "ACTIVE display does not prove authorization, official truth, workflow execution, output eligibility, or business results.",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  },
  {
    syntheticDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    syntheticScenarioId: "SYNTHETIC_SCENARIO_ACTIVE_FIELD_REP",
    syntheticRepIdentityRef: "SYNTHETIC_REP_ACTIVE_FIELD",
    syntheticDisplayName: "Synthetic Active Field Rep",
    lifecycleStatus: "ACTIVE",
    scenarioGroup: "active selling",
    syntheticRoleContextLabel: "Synthetic Field Seller Context",
    staticPrototypeNarrative:
      "Second static active scenario to make the prototype summary feel populated while remaining synthetic.",
    staticBoundaryNote:
      "Scenario grouping is display-only and does not define assignment, routing, role, scope, or manager hierarchy.",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  },
  {
    syntheticDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    syntheticScenarioId: "SYNTHETIC_SCENARIO_HISTORICAL_REP",
    syntheticRepIdentityRef: "SYNTHETIC_REP_HISTORICAL",
    syntheticDisplayName: "Synthetic Historical Rep",
    lifecycleStatus: "INACTIVE",
    scenarioGroup: "inactive/historical",
    syntheticRoleContextLabel: "Synthetic Historical Continuity Context",
    staticPrototypeNarrative:
      "Static historical scenario for a preserved rep context that remains inspectable without being operationally active.",
    staticBoundaryNote:
      "INACTIVE preserves historical continuity and must not be treated as deletion, ID reuse, or historical rewrite.",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  },
  {
    syntheticDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    syntheticScenarioId: "SYNTHETIC_SCENARIO_RETURNING_REP",
    syntheticRepIdentityRef: "SYNTHETIC_REP_RETURNING",
    syntheticDisplayName: "Synthetic Returning Rep",
    lifecycleStatus: "INACTIVE",
    scenarioGroup: "inactive/historical",
    syntheticRoleContextLabel: "Synthetic Reactivation Review Context",
    staticPrototypeNarrative:
      "Static inactive scenario for reviewing possible future reactivation context without creating workflow state.",
    staticBoundaryNote:
      "Possible reactivation context is narrative-only and does not create transition, approval, or synchronization logic.",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  },
  {
    syntheticDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    syntheticScenarioId: "SYNTHETIC_SCENARIO_TRAINING_REP",
    syntheticRepIdentityRef: "SYNTHETIC_REP_TRAINING",
    syntheticDisplayName: "Synthetic Training Rep",
    lifecycleStatus: "TEST",
    scenarioGroup: "test/training rep",
    syntheticRoleContextLabel: "Synthetic Training Sandbox Context",
    staticPrototypeNarrative:
      "Static test/training scenario for an explicitly non-production rep used only to display the TEST boundary.",
    staticBoundaryNote:
      "TEST remains distinguishable from production and is not a security model, role, permission, or visibility boundary.",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  },
  {
    syntheticDataKind: SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_DATA_KIND,
    syntheticScenarioId: "SYNTHETIC_SCENARIO_ARCHIVED_REP",
    syntheticRepIdentityRef: "SYNTHETIC_REP_ARCHIVED_RETAINED",
    syntheticDisplayName: "Synthetic Archived Rep",
    lifecycleStatus: "ARCHIVED",
    scenarioGroup: "archived/retained",
    syntheticRoleContextLabel: "Synthetic Retained History Context",
    staticPrototypeNarrative:
      "Static archived scenario for retained historical interpretation that remains available for review context.",
    staticBoundaryNote:
      "ARCHIVED excludes active operational context by default but remains available for history, audit, reconstruction, and approved historical views.",
    lifecycleStatusSource: ROSTER_REP_STATUS_SOURCE,
    lifecycleRecordSource: ROSTER_REP_RECORD_READ_MODEL_SOURCE,
    identityContextSource: ROSTER_REP_IDENTITY_CONTEXT_SOURCE,
    representationLimit:
      "STATIC_PROTOTYPE_DISPLAY_ONLY_NOT_SCHEMA_API_AUTH_PERSISTENCE_WORKFLOW_OR_BUSINESS_LOGIC",
  },
] as const satisfies readonly SyntheticRosterRepPrototypeScenario[];
