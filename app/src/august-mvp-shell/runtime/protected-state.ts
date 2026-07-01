import type { RuntimeSourceState } from "./source-state";

export const runtimeProtectedStateDefinitions = {
  UNKNOWN: {
    label: "Unknown",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The value is not known. It must not be flattened into zero, unavailable, or official truth.",
  },
  UNAVAILABLE: {
    label: "Unavailable",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "Required source context is not available, so the consumer must preserve a protected state or suppress the value.",
  },
  STALE: {
    label: "Stale",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The value may no longer represent current approved state and must not silently appear authoritative.",
  },
  INVALIDATED: {
    label: "Invalidated",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The value lost authoritative validity due to upstream mutation, correction, supersession, or invalidation.",
  },
  RECALCULATION_PENDING: {
    label: "Recalculation pending",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The value depends on a recalculation or propagation path that has not completed.",
  },
  NOT_COMPUTABLE: {
    label: "Not computable",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The value cannot be calculated safely from available source-defined inputs and denominator/capacity context.",
  },
  NOT_ENOUGH_INFORMATION: {
    label: "Not enough information",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The consumer lacks source-defined input, scope, period, or meaning needed to present a safe value.",
  },
  UNRESOLVED_IDENTITY: {
    label: "Unresolved identity",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "Actor, affected rep, user-to-rep mapping, or target context is ambiguous or missing.",
  },
  NO_GOAL_CONFIGURED: {
    label: "No goal configured",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "No source-resolved goal is available. This is distinct from an official zero-value goal.",
  },
  NO_ACTIVE_COMPETITION: {
    label: "No active competition",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "No primary active competition is source-resolved, so standings or podium content must not be invented.",
  },
  NO_ELIGIBLE_PARTICIPANTS: {
    label: "No eligible participants",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "No source-eligible active non-test participant set is available for active standings.",
  },
  UNAUTHORIZED_VISIBILITY: {
    label: "Unauthorized visibility",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The actor, scope, or audience lacks approved visibility for the requested value.",
  },
  LOCAL_ONLY: {
    label: "Local only",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The value is local display or session state and cannot feed shared outputs by default.",
  },
  FUTURE_SOURCE_REQUIRED: {
    label: "Future source required",
    zeroEquivalent: false,
    currentOfficialTruth: false,
    detail:
      "The value needs additional owning source before the app may represent it as runtime behavior.",
  },
} as const;

export type RuntimeProtectedState = keyof typeof runtimeProtectedStateDefinitions;

export type RuntimeProtectedStateDefinition =
  (typeof runtimeProtectedStateDefinitions)[RuntimeProtectedState];

export const runtimeProtectedStates = Object.keys(
  runtimeProtectedStateDefinitions,
) as RuntimeProtectedState[];

export type RuntimeValueProvenance = {
  sourceState: RuntimeSourceState;
  sourceDocuments: readonly string[];
  detail: string;
};

export type RuntimeValue<T> =
  | {
      kind: "available";
      value: T;
      officialSharedTruth: boolean;
      provenance: RuntimeValueProvenance;
    }
  | {
      kind: "protected";
      protectedState: RuntimeProtectedState;
      officialSharedTruth: false;
      provenance: RuntimeValueProvenance;
    };

export function runtimeAvailableValue<T>({
  detail,
  officialSharedTruth,
  sourceDocuments,
  sourceState,
  value,
}: {
  detail: string;
  officialSharedTruth: boolean;
  sourceDocuments: readonly string[];
  sourceState: RuntimeSourceState;
  value: T;
}): RuntimeValue<T> {
  return {
    kind: "available",
    value,
    officialSharedTruth,
    provenance: {
      detail,
      sourceDocuments,
      sourceState,
    },
  };
}

export function runtimeProtectedValue<T>({
  detail,
  protectedState,
  sourceDocuments,
  sourceState,
}: {
  detail: string;
  protectedState: RuntimeProtectedState;
  sourceDocuments: readonly string[];
  sourceState: RuntimeSourceState;
}): RuntimeValue<T> {
  return {
    kind: "protected",
    protectedState,
    officialSharedTruth: false,
    provenance: {
      detail,
      sourceDocuments,
      sourceState,
    },
  };
}
