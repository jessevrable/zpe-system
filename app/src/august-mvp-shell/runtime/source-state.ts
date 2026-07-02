export const runtimeSourceStateDefinitions = {
  OFFICIAL_PERSISTED_INPUT: {
    label: "Official persisted input",
    officialInput: true,
    derivedOutput: false,
    productionPersistence: true,
    sharedOutputEligibleByDefault: true,
    detail:
      "A future source-approved persisted input such as users, reps, mappings, goals, Activity rows, trace, or active competition setup.",
  },
  OFFICIAL_DERIVED_OUTPUT: {
    label: "Official derived output",
    officialInput: false,
    derivedOutput: true,
    productionPersistence: false,
    sharedOutputEligibleByDefault: true,
    detail:
      "A future source-approved derived value produced by a bounded computation authority without replacing upstream source truth.",
  },
  SYNTHETIC_SEED_STATE: {
    label: "Synthetic seed state",
    officialInput: false,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Non-production app seed data for shell review only; not schema, production data, reports, exports, or official truth.",
  },
  DOGFOOD_SESSION_STATE: {
    label: "Dogfood session state",
    officialInput: false,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Current browser-session state used for local dogfood surfaces only; disposable and not official shared output.",
  },
  APP_LOCAL_OFFICIAL_ACTIVITY_STATE: {
    label: "App-local official Activity state",
    officialInput: true,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "Prototype official Activity input accepted through the app-local runtime boundary only; memory-scoped, non-production, and excluded from shared outputs.",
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
      "Presentation-only state that may help a surface render but cannot create official activity, authority, or shared truth.",
  },
  FUTURE_SOURCE_REQUIRED: {
    label: "Future source required",
    officialInput: false,
    derivedOutput: false,
    productionPersistence: false,
    sharedOutputEligibleByDefault: false,
    detail:
      "A state that cannot be represented safely until owning source and exact implementation approval define the boundary.",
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
