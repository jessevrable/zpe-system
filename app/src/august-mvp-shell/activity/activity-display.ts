import type {
  ActivityRepositoryDurableStorageStatus,
  ActivityRepositoryWriteResult,
} from "./activity-repository";

function protectedReasonNeedsSetup(reason: string): boolean {
  return [
    "PROVIDER_UNAVAILABLE",
    "FIRESTORE_UNAVAILABLE",
    "AUTH_UNAVAILABLE",
    "UNRESOLVED_USER_IDENTITY",
    "AMBIGUOUS_USER_REP_MAPPING",
    "MISSING_ACTIVE_PRIMARY_MAPPING",
    "MISSING_ROLE_CAPABILITY_CONTEXT",
  ].includes(String(reason));
}

export function getActivityStorageStatusDisplay(
  status: ActivityRepositoryDurableStorageStatus,
): { stateLabel: string; detail: string } {

  if (status.kind === "checking") {
    return {
      stateLabel: "Checking saved entries",
      detail: "Editing will be available after saved Activity is verified.",
    };
  }

  if (status.kind === "available") {
    return {
      stateLabel: "Saved",
      detail: "Saved entries are ready.",
    };
  }

  if (status.reason === "WRITE_OUTCOME_UNCONFIRMED") {
    return {
      stateLabel: "Save unconfirmed",
      detail: "Retry loading saved entries to confirm the result. Your unsaved entries remain in this session.",
    };
  }

  const stateLabel = protectedReasonNeedsSetup(status.reason) ? "Access needs attention" : "Saved Activity unavailable";

  return {
    stateLabel,
    detail: "Editing is paused because saved entries could not be verified. Retry loading them here.",
  };
}

export function getActivityWriteFailureDisplay(
  result: Extract<ActivityRepositoryWriteResult, { ok: false }>,
): string {
  if (result.protectedReason === "WRITE_OUTCOME_UNCONFIRMED") {
    return "Save could not be confirmed. Retry loading saved entries to reconcile it; keep this page open with your entries.";
  }
  return result.message || (protectedReasonNeedsSetup(result.protectedReason) ? "Access needs attention" : "Not saved");
}
