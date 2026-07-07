export const runtimeSourceStateDefinitions = {
  OFFICIAL_PERSISTED_INPUT: {
    label: "Shared saved input",
    officialInput: true,
    derivedOutput: false,
    productionPersistence: true,
    sharedOutputEligibleByDefault: true,
    detail:
      "A future shared input such as users, reps, mappings, goals, Activity rows, trace, or active competition setup.",
  },
  OFFICIAL_DERIVED_OUTPUT: {
    label: "Shared calculated output",
    officialInput: false,
    derivedOutput: true,
    productionPersistence: false,
    sharedOutputEligibleByDefault: true,
    detail:
      "A future calculated value produced from approved upstream inputs without replacing the underlying records.",
  },
  SYNTHETIC_SEED_STATE: {
    label: "Preview setup state",
    officialInput: false,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Preview setup data for page review only; not shared data, reports, exports, or official records.",
  },
  DOGFOOD_SESSION_STATE: {
    label: "Session preview state",
    officialInput: false,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Current browser-session state used for personal preview surfaces only; disposable and not shared output.",
  },
  APP_LOCAL_OFFICIAL_ACTIVITY_STATE: {
    label: "Saved Activity preview state",
    officialInput: true,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Prototype Activity input accepted for this preview only; browser-local durable and excluded from shared outputs.",
  },
  PRODUCTION_ACTIVITY_TRUTH_SLICE: {
    label: "Production Activity truth slice",
    officialInput: true,
    derivedOutput: false,
    productionPersistence: true,
    sharedOutputEligibleByDefault: false,
    detail:
      "Firestore-backed first production Activity truth slice for current-rep self-entry and personal Activity/Home/Goals/Rep Stats compute-on-read only. It is excluded from Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, Allstate, manager/admin all-rep reads, team views, and agency aggregates.",
  },
  PRIVATE_PLANNING_STATE: {
    label: "Private planning state",
    officialInput: false,
    derivedOutput: true,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Rep-private planning or what-if interpretation that does not feed official goals, competitions, reports, exports, or compensation by default.",
  },
  LOCAL_DISPLAY_STATE: {
    label: "Local display state",
    officialInput: false,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Presentation-only state that may help a page render but cannot create shared Activity, access, or team records.",
  },
  FUTURE_SOURCE_REQUIRED: {
    label: "Needs future setup",
    officialInput: false,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "A state that needs future setup and exact approval before the app can represent it as live behavior.",
  },
} as const;

export type RuntimeSourceState = keyof typeof runtimeSourceStateDefinitions;

export type RuntimeSourceStateDefinition =
  (typeof runtimeSourceStateDefinitions)[RuntimeSourceState];

export const runtimeSourceStates = Object.keys(
  runtimeSourceStateDefinitions,
) as RuntimeSourceState[];

export function isProductionPersistedSourceState(
  sourceState: RuntimeSourceState,
): boolean {
  return runtimeSourceStateDefinitions[sourceState].productionPersistence;
}

export function isSharedOutputEligibleSourceState(
  sourceState: RuntimeSourceState,
): boolean {
  return runtimeSourceStateDefinitions[sourceState].sharedOutputEligibleByDefault;
}
