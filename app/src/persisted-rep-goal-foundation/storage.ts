import { B035_STORAGE_NAMESPACE } from "./boundary";
import { emptyB035FoundationState } from "./records";
import type { B035PersistedFoundationState } from "./types";

function canUseLocalStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function isFoundationState(value: unknown): value is B035PersistedFoundationState {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<B035PersistedFoundationState>;

  return (
    candidate.version === 1 &&
    Array.isArray(candidate.reps) &&
    Array.isArray(candidate.officialGoals) &&
    Array.isArray(candidate.planningTargets)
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
