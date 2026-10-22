import type {
  ActivityRepositoryDurableStorageStatus,
  ActivityRepositoryWriteResult,
} from "./activity-repository";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "./production-activity-truth-client";

export type ActivityDisplayModeLabel = "Firestore slice" | "Local preview";

export function getActivityDisplayModeLabel(): ActivityDisplayModeLabel {
  return PRODUCTION_ACTIVITY_TRUTH_MODE ? "Firestore slice" : "Local preview";
}

export function getActivityDisplayModeDetail(): string {
  return PRODUCTION_ACTIVITY_TRUTH_MODE
    ? "Rows save to the current-rep Firestore slice."
    : "Rows save to this browser's local preview.";
}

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
): { modeLabel: ActivityDisplayModeLabel; stateLabel: string; detail: string } {
  const modeLabel = getActivityDisplayModeLabel();

  if (status.kind === "checking") {
    return {
      modeLabel,
      stateLabel: "Needs setup",
      detail: "Checking save mode.",
    };
  }

  if (status.kind === "available") {
    return {
      modeLabel,
      stateLabel: "Saved",
      detail: getActivityDisplayModeDetail(),
    };
  }

  if (status.reason === "WRITE_OUTCOME_UNCONFIRMED") {
    return {
      modeLabel,
      stateLabel: "Save unconfirmed",
      detail: "Refresh saved Activity here to confirm the result. Your unsaved entries remain in this session.",
    };
  }

  const stateLabel = protectedReasonNeedsSetup(status.reason) ? "Needs setup" : "Protected";

  return {
    modeLabel,
    stateLabel,
    detail: stateLabel === "Needs setup" ? "Not saved until setup is complete." : "Not saved.",
  };
}

export function getActivityWriteFailureDisplay(
  result: Extract<ActivityRepositoryWriteResult, { ok: false }>,
): string {
  if (result.protectedReason === "WRITE_OUTCOME_UNCONFIRMED") {
    return "Save could not be confirmed. Refresh saved Activity here to reconcile it; keep this page open with your entries.";
  }
  return result.message || (protectedReasonNeedsSetup(result.protectedReason) ? "Needs setup" : "Not saved");
}
