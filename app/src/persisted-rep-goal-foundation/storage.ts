import {
  B035_BASELINE_WINDOWS,
  B035_GOAL_METRICS,
  B035_LIFECYCLE_STATUS_VALUES,
  B035_PRODUCTION_CLASSIFICATIONS,
  B035_STORAGE_NAMESPACE,
} from "./boundary";
import { emptyB035FoundationState } from "./records";
import type {
  B035LifecycleContext,
  B035OfficialGoalRecord,
  B035PersistedFoundationState,
  B035PrivatePlanningTargetRecord,
  B035RepFoundationRecord,
} from "./types";

const B035_GOAL_AUTHORITY_CONTEXTS = [
  "MANAGER_CONTROLLED_EXPECTATION",
  "ADMIN_CONTROLLED_EXPECTATION",
] as const;

function canUseLocalStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function isIncluded<T extends readonly string[]>(
  values: T,
  value: unknown,
): value is T[number] {
  return typeof value === "string" && values.includes(value);
}

function isB035LifecycleContext(value: unknown): value is B035LifecycleContext {
  return (
    isRecord(value) &&
    isIncluded(B035_LIFECYCLE_STATUS_VALUES, value.lifecycleStatus) &&
    isIncluded(B035_PRODUCTION_CLASSIFICATIONS, value.productionClassification) &&
    value.historicalPreservationRequired === true &&
    value.repIdReusable === false
  );
}

function hasRecordState(value: Record<string, unknown>): boolean {
  return isNonEmptyString(value.createdAt) && isNonEmptyString(value.updatedAt);
}

function isRepFoundationRecord(value: unknown): value is B035RepFoundationRecord {
  return (
    isRecord(value) &&
    hasRecordState(value) &&
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.repIdentityReference) &&
    isNonEmptyString(value.displayName) &&
    isB035LifecycleContext(value.lifecycleContext) &&
    isString(value.notes)
  );
}

function isOfficialGoalRecord(value: unknown): value is B035OfficialGoalRecord {
  return (
    isRecord(value) &&
    hasRecordState(value) &&
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.repIdentityReference) &&
    isNonEmptyString(value.periodKey) &&
    isIncluded(B035_GOAL_METRICS, value.metric) &&
    isNonNegativeNumber(value.targetValue) &&
    isBoolean(value.unresolvedGoal) &&
    isBoolean(value.zeroValueGoal) &&
    !(value.unresolvedGoal && value.zeroValueGoal) &&
    isIncluded(B035_GOAL_AUTHORITY_CONTEXTS, value.authorityContext) &&
    isString(value.notes)
  );
}

function isPrivatePlanningTargetRecord(
  value: unknown,
): value is B035PrivatePlanningTargetRecord {
  return (
    isRecord(value) &&
    hasRecordState(value) &&
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.repIdentityReference) &&
    isNonEmptyString(value.periodKey) &&
    isIncluded(B035_GOAL_METRICS, value.metric) &&
    isNonNegativeNumber(value.targetValue) &&
    isIncluded(B035_BASELINE_WINDOWS, value.baselineWindow) &&
    value.privateByDefault === true &&
    value.userControlled === true &&
    value.officialGoalMutationAllowed === false &&
    value.operationalTruthMutationAllowed === false &&
    value.sharedOutputFeedAllowed === false &&
    isString(value.notes)
  );
}

function isFoundationState(value: unknown): value is B035PersistedFoundationState {
  if (!isRecord(value)) {
    return false;
  }

  return (
    value.version === 1 &&
    Array.isArray(value.reps) &&
    value.reps.every(isRepFoundationRecord) &&
    Array.isArray(value.officialGoals) &&
    value.officialGoals.every(isOfficialGoalRecord) &&
    Array.isArray(value.planningTargets) &&
    value.planningTargets.every(isPrivatePlanningTargetRecord)
  );
}

export function readB035FoundationState(): B035PersistedFoundationState {
  if (!canUseLocalStorage()) {
    return emptyB035FoundationState;
  }

  const rawValue = window.localStorage.getItem(B035_STORAGE_NAMESPACE);

  if (!rawValue) {
    return emptyB035FoundationState;
  }

  try {
    const parsed = JSON.parse(rawValue);
    return isFoundationState(parsed) ? parsed : emptyB035FoundationState;
  } catch {
    return emptyB035FoundationState;
  }
}

export function writeB035FoundationState(
  state: B035PersistedFoundationState,
): B035PersistedFoundationState {
  if (canUseLocalStorage()) {
    window.localStorage.setItem(B035_STORAGE_NAMESPACE, JSON.stringify(state));
  }

  return state;
}

export function getB035StorageNamespace() {
  return B035_STORAGE_NAMESPACE;
}
