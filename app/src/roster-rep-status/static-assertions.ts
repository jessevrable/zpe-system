import type { RosterRepStatusValue } from "./boundary";
import type {
  ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS,
  SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS,
} from "./scenario-data";
import type { SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION } from "./scenario-projection";
import type { SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS } from "./static-data";

type AssertTrue<T extends true> = T;

type IsExact<A, B> = (<T>() => T extends A ? 1 : 2) extends <
  T,
>() => T extends B ? 1 : 2
  ? (<T>() => T extends B ? 1 : 2) extends <T>() => T extends A ? 1 : 2
    ? true
    : false
  : false;

export type AssertSyntheticRosterRepStatusesCoverBoundaryStatuses =
  AssertTrue<
    IsExact<
      (typeof SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS)[number]["lifecycleStatus"],
      RosterRepStatusValue
    >
  >;

export type AssertSyntheticRosterRepProjectionStaysSynthetic =
  AssertTrue<
    (typeof SYNTHETIC_ROSTER_REP_READ_MODEL_RECORDS)[number]["dataKind"] extends "SYNTHETIC_NON_PRODUCTION_ROSTER_REP_READ_MODEL_SAMPLE"
      ? true
      : false
  >;

export type AssertB032ScenarioGroupsAreAllRepresented = AssertTrue<
  IsExact<
    (typeof SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS)[number]["scenarioGroup"],
    (typeof ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS)[number]
  >
>;

export type AssertB032ScenarioLifecycleStatusesStayBoundaryStatuses =
  AssertTrue<
    (typeof SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS)[number]["lifecycleStatus"] extends RosterRepStatusValue
      ? true
      : false
  >;

export type AssertB032ScenarioDataStaysSynthetic = AssertTrue<
  (typeof SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIOS)[number]["syntheticDataKind"] extends "SYNTHETIC_NON_PRODUCTION_ROSTER_REP_PROTOTYPE_SCENARIO"
    ? true
    : false
>;

export type AssertB032ProjectionGroupKeysAlignWithScenarioGroups =
  AssertTrue<
    IsExact<
      (typeof SYNTHETIC_ROSTER_REP_PROTOTYPE_SCENARIO_PROJECTION)["groupSummaries"][number]["scenarioGroup"],
      (typeof ROSTER_REP_PROTOTYPE_SCENARIO_GROUPS)[number]
    >
  >;
