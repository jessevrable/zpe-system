import type {
  B035OfficialGoalInput,
  B035OfficialGoalRecord,
  B035PersistedFoundationState,
  B035PrivatePlanningTargetInput,
  B035PrivatePlanningTargetRecord,
  B035RepFoundationRecord,
  B035RepRecordInput,
} from "./types";
import {
  validateOfficialGoalInput,
  validatePlanningTargetInput,
  validateRepRecordInput,
} from "./validation";

export const emptyB035FoundationState: B035PersistedFoundationState = {
  version: 1,
  reps: [],
  officialGoals: [],
  planningTargets: [],
};

function normalizeIdPart(value: string): string {
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return normalized || "record";
}

function makeRecordId(prefix: string, naturalKey: string): string {
  return `${prefix}-${normalizeIdPart(naturalKey)}`;
}

function upsertById<T extends { id: string }>(
  records: readonly T[],
  record: T,
): readonly T[] {
  const existingIndex = records.findIndex((item) => item.id === record.id);

  if (existingIndex === -1) {
    return [...records, record];
  }

  return records.map((item, index) => (index === existingIndex ? record : item));
}

export function upsertRepFoundationRecord(
  state: B035PersistedFoundationState,
  input: B035RepRecordInput,
  now = new Date().toISOString(),
): B035PersistedFoundationState {
  const validation = validateRepRecordInput(input);

  if (!validation.valid) {
    throw new Error(validation.issues.map((issue) => issue.message).join(" "));
  }

  const id = input.id || makeRecordId("rep", input.repIdentityReference);
  const existing = state.reps.find((record) => record.id === id);
  const record: B035RepFoundationRecord = {
    id,
    repIdentityReference: input.repIdentityReference.trim(),
    displayName: input.displayName.trim(),
    lifecycleContext: {
      lifecycleStatus: input.lifecycleStatus,
      productionClassification: input.productionClassification,
      historicalPreservationRequired: true,
      repIdReusable: false,
    },
    notes: input.notes.trim(),
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  return {
    ...state,
    reps: upsertById(state.reps, record),
  };
}

export function upsertOfficialGoalRecord(
  state: B035PersistedFoundationState,
  input: B035OfficialGoalInput,
  now = new Date().toISOString(),
): B035PersistedFoundationState {
  const validation = validateOfficialGoalInput(input);

  if (!validation.valid) {
    throw new Error(validation.issues.map((issue) => issue.message).join(" "));
  }

  const id =
    input.id ||
    makeRecordId(
      "official-goal",
      `${input.repIdentityReference}-${input.periodKey}-${input.metric}`,
    );
  const existing = state.officialGoals.find((record) => record.id === id);
  const record: B035OfficialGoalRecord = {
    id,
    repIdentityReference: input.repIdentityReference.trim(),
    periodKey: input.periodKey.trim(),
    metric: input.metric,
    targetValue: input.targetValue,
    unresolvedGoal: input.unresolvedGoal,
    zeroValueGoal: input.zeroValueGoal,
    authorityContext: input.authorityContext,
    notes: input.notes.trim(),
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  return {
    ...state,
    officialGoals: upsertById(state.officialGoals, record),
  };
}

export function upsertPrivatePlanningTargetRecord(
  state: B035PersistedFoundationState,
  input: B035PrivatePlanningTargetInput,
  now = new Date().toISOString(),
): B035PersistedFoundationState {
  const validation = validatePlanningTargetInput(input);

  if (!validation.valid) {
    throw new Error(validation.issues.map((issue) => issue.message).join(" "));
  }

  const id =
    input.id ||
    makeRecordId(
      "planning-target",
      `${input.repIdentityReference}-${input.periodKey}-${input.metric}`,
    );
  const existing = state.planningTargets.find((record) => record.id === id);
  const record: B035PrivatePlanningTargetRecord = {
    id,
    repIdentityReference: input.repIdentityReference.trim(),
    periodKey: input.periodKey.trim(),
    metric: input.metric,
    targetValue: input.targetValue,
    baselineWindow: input.baselineWindow,
    privateByDefault: true,
    userControlled: true,
    officialGoalMutationAllowed: false,
    operationalTruthMutationAllowed: false,
    sharedOutputFeedAllowed: false,
    notes: input.notes.trim(),
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  return {
    ...state,
    planningTargets: upsertById(state.planningTargets, record),
  };
}
