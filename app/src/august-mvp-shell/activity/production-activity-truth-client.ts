import type {
  ActivityOfficialRow,
  ActivityTraceEntry,
  ActivityValidationIssue,
  ActivityEntryFormValues,
} from "./types";

export const PRODUCTION_ACTIVITY_TRUTH_MODE =
  process.env.NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE === "firestore";

export type ProductionActivityTruthProtectedReason =
  | "FIRESTORE_UNAVAILABLE"
  | "PROVIDER_UNAVAILABLE"
  | "READ_FAILURE"
  | "WRITE_FAILURE"
  | "WRITE_OUTCOME_UNCONFIRMED"
  | "AUTH_UNAVAILABLE"
  | "MISSING_SESSION"
  | "INVALID_SESSION"
  | "UNAUTHORIZED_ACTOR"
  | "UNKNOWN_PROVIDER_UID"
  | "AMBIGUOUS_INTERNAL_USER"
  | "INACTIVE_USER"
  | "TEST_USER"
  | "UNVERIFIED_USER_EMAIL"
  | "UNRESOLVED_USER_IDENTITY"
  | "AMBIGUOUS_USER_REP_MAPPING"
  | "MISSING_ACTIVE_PRIMARY_MAPPING"
  | "NO_ACTIVE_PRIMARY_MAPPING"
  | "MULTIPLE_ACTIVE_PRIMARY_MAPPINGS"
  | "INACTIVE_MAPPING"
  | "AGENCY_MISMATCH"
  | "MISSING_REP"
  | "INACTIVE_REP"
  | "TEST_REP"
  | "MISSING_REP_ROLE"
  | "MISSING_REQUIRED_CAPABILITY"
  | "MISSING_ROLE_CAPABILITY_CONTEXT"
  | "INVALID_ACTIVITY_ROW"
  | "FUTURE_DATE"
  | "OUTSIDE_EDITABLE_WINDOW"
  | "STALE_OR_NOT_YET_LOADED"
  | "MISSING_LIFECYCLE_CONTEXT"
  | "MISSING_OFFICIAL_GOAL_CONTEXT"
  | "MISSING_ACTIVITY_ROW"
  | "ACTIVITY_ROW_CONFLICT"
  | "ACTIVITY_DAY_OOO"
  | "ACTIVITY_AVAILABILITY_UNAVAILABLE"
  | "CALCULATION_NOT_COMPUTABLE"
  | "SCHEMA_OR_VERSION_MISMATCH"
  | "IMPORT_SEED_OR_MIGRATION_INCOMPLETE"
  | "DOWNSTREAM_CONSUMER_BLOCKED_BY_SOURCE";

export type ProductionActivityTruthReadResult =
  | {
      ok: true;
      rows: readonly ActivityOfficialRow[];
      trace: readonly ActivityTraceEntry[];
      detail: string;
    }
  | {
      ok: false;
      protectedReason: ProductionActivityTruthProtectedReason;
      detail: string;
    };

export type ProductionActivityTruthWriteResult =
  | {
      ok: true;
      row: ActivityOfficialRow;
      trace: ActivityTraceEntry;
      message: string;
    }
  | {
      ok: false;
      issues: readonly ActivityValidationIssue[];
      protectedReason: ProductionActivityTruthProtectedReason;
      trace?: ActivityTraceEntry;
      message: string;
    };

type ProductionActivityTruthWriteRequest = {
  actionType: "CREATE" | "UPDATE";
  expectedRevision?: Pick<ActivityOfficialRow, "updatedAt" | "editCount">;
  formValues: ActivityEntryFormValues;
  rowId?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isProtectedReason(value: unknown): value is ProductionActivityTruthProtectedReason {
  return (
    typeof value === "string" &&
    [
      "FIRESTORE_UNAVAILABLE",
      "PROVIDER_UNAVAILABLE",
      "READ_FAILURE",
      "WRITE_FAILURE",
      "WRITE_OUTCOME_UNCONFIRMED",
      "AUTH_UNAVAILABLE",
      "MISSING_SESSION",
      "INVALID_SESSION",
      "UNAUTHORIZED_ACTOR",
      "UNKNOWN_PROVIDER_UID",
      "AMBIGUOUS_INTERNAL_USER",
      "INACTIVE_USER",
      "TEST_USER",
      "UNVERIFIED_USER_EMAIL",
      "UNRESOLVED_USER_IDENTITY",
      "AMBIGUOUS_USER_REP_MAPPING",
      "MISSING_ACTIVE_PRIMARY_MAPPING",
      "NO_ACTIVE_PRIMARY_MAPPING",
      "MULTIPLE_ACTIVE_PRIMARY_MAPPINGS",
      "INACTIVE_MAPPING",
      "AGENCY_MISMATCH",
      "MISSING_REP",
      "INACTIVE_REP",
      "TEST_REP",
      "MISSING_REP_ROLE",
      "MISSING_REQUIRED_CAPABILITY",
      "MISSING_ROLE_CAPABILITY_CONTEXT",
      "INVALID_ACTIVITY_ROW",
      "FUTURE_DATE",
      "OUTSIDE_EDITABLE_WINDOW",
      "STALE_OR_NOT_YET_LOADED",
      "MISSING_LIFECYCLE_CONTEXT",
      "MISSING_OFFICIAL_GOAL_CONTEXT",
      "MISSING_ACTIVITY_ROW",
      "ACTIVITY_ROW_CONFLICT",
      "ACTIVITY_DAY_OOO",
      "ACTIVITY_AVAILABILITY_UNAVAILABLE",
      "CALCULATION_NOT_COMPUTABLE",
      "SCHEMA_OR_VERSION_MISMATCH",
      "IMPORT_SEED_OR_MIGRATION_INCOMPLETE",
      "DOWNSTREAM_CONSUMER_BLOCKED_BY_SOURCE",
    ].includes(value)
  );
}

async function readJson(response: Response): Promise<unknown> {
  return (await response.json()) as unknown;
}

function isReadResult(value: unknown): value is ProductionActivityTruthReadResult {
  if (!isRecord(value) || typeof value.ok !== "boolean") {
    return false;
  }

  if (value.ok) {
    return (
      Array.isArray(value.rows) &&
      Array.isArray(value.trace) &&
      typeof value.detail === "string"
    );
  }

  return isProtectedReason(value.protectedReason) && typeof value.detail === "string";
}

function isWriteResult(value: unknown): value is ProductionActivityTruthWriteResult {
  if (!isRecord(value) || typeof value.ok !== "boolean") {
    return false;
  }

  if (value.ok) {
    return (
      isRecord(value.row) &&
      isRecord(value.trace) &&
      typeof value.message === "string"
    );
  }

  return (
    Array.isArray(value.issues) &&
    isProtectedReason(value.protectedReason) &&
    typeof value.message === "string"
  );
}

export async function readProductionActivityTruthRows(): Promise<ProductionActivityTruthReadResult> {
  try {
    const response = await fetch("/api/august-mvp/activity-truth", {
      cache: "no-store",
      credentials: "same-origin",
      method: "GET",
    });
    const payload = await readJson(response);

    if (!isReadResult(payload)) {
      return {
        ok: false,
        protectedReason: "READ_FAILURE",
        detail:
          "Production Activity truth read returned an unreadable protected-state response.",
      };
    }

    return payload;
  } catch {
    return {
      ok: false,
      protectedReason: "READ_FAILURE",
      detail:
        "Production Activity truth read failed before Firestore returned a protected result.",
    };
  }
}

export async function writeProductionActivityTruthRow(
  request: ProductionActivityTruthWriteRequest,
): Promise<ProductionActivityTruthWriteResult> {
  try {
    const response = await fetch("/api/august-mvp/activity-truth", {
      body: JSON.stringify(request),
      headers: {
        "content-type": "application/json",
      },
      credentials: "same-origin",
      method: "POST",
    });
    const payload = await readJson(response);

    if (!isWriteResult(payload)) {
      return {
        ok: false,
        issues: [
          {
            field: "date",
            message:
              "Production Activity truth write returned an unreadable protected-state response.",
          },
        ],
        protectedReason: "WRITE_OUTCOME_UNCONFIRMED",
        message: "Save could not be confirmed. Refresh saved Activity here to reconcile it; keep this page open with your entries.",
      };
    }

    return payload;
  } catch {
    return {
      ok: false,
      issues: [
        {
          field: "date",
          message:
            "Production Activity truth write failed before Firestore returned a protected result.",
        },
      ],
      protectedReason: "WRITE_OUTCOME_UNCONFIRMED",
      message: "Save could not be confirmed. Refresh saved Activity here to reconcile it; keep this page open with your entries.",
    };
  }
}
