import type { Rep, User, UserRepMapping } from "../mvp-setup";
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
  | "AUTH_UNAVAILABLE"
  | "UNAUTHORIZED_ACTOR"
  | "UNRESOLVED_USER_IDENTITY"
  | "AMBIGUOUS_USER_REP_MAPPING"
  | "MISSING_ACTIVE_PRIMARY_MAPPING"
  | "INACTIVE_REP"
  | "TEST_REP"
  | "MISSING_ROLE_CAPABILITY_CONTEXT"
  | "INVALID_ACTIVITY_ROW"
  | "FUTURE_DATE"
  | "OUTSIDE_EDITABLE_WINDOW"
  | "STALE_OR_NOT_YET_LOADED"
  | "MISSING_LIFECYCLE_CONTEXT"
  | "MISSING_OFFICIAL_GOAL_CONTEXT"
  | "MISSING_ACTIVITY_ROW"
  | "CALCULATION_NOT_COMPUTABLE"
  | "SCHEMA_OR_VERSION_MISMATCH"
  | "IMPORT_SEED_OR_MIGRATION_INCOMPLETE"
  | "DOWNSTREAM_CONSUMER_BLOCKED_BY_SOURCE";

export type ProductionActivityTruthContext = {
  actor: User | undefined;
  mapping: UserRepMapping | undefined;
  ownerRep: Rep | undefined;
};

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

type ProductionActivityTruthWriteRequest = ProductionActivityTruthContext & {
  actionType: "CREATE" | "UPDATE";
  formValues: ActivityEntryFormValues;
  rowId?: string;
};

function appendContextSearchParams(
  searchParams: URLSearchParams,
  context: ProductionActivityTruthContext,
): void {
  if (context.actor) {
    searchParams.set("actorId", context.actor.id);
  }

  if (context.mapping) {
    searchParams.set("mappingUserId", context.mapping.userId);
    searchParams.set("mappingRepId", context.mapping.repId ?? "");
    searchParams.set("mappingStatus", context.mapping.status);
    searchParams.set("mappingPrimary", String(context.mapping.isPrimary));
    searchParams.set("mappingActive", String(context.mapping.active));
  }

  if (context.ownerRep) {
    searchParams.set("ownerRepId", context.ownerRep.id);
    searchParams.set("ownerRepStatus", context.ownerRep.lifecycleStatus);
    searchParams.set("ownerRepIsTest", String(context.ownerRep.isTest));
  }
}

async function readJson<ResponseShape>(response: Response): Promise<ResponseShape> {
  return (await response.json()) as ResponseShape;
}

export async function readProductionActivityTruthRows(
  context: ProductionActivityTruthContext,
): Promise<ProductionActivityTruthReadResult> {
  const searchParams = new URLSearchParams();
  appendContextSearchParams(searchParams, context);

  try {
    const response = await fetch(`/api/august-mvp/activity-truth?${searchParams}`, {
      method: "GET",
    });
    const payload = await readJson<ProductionActivityTruthReadResult>(response);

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
      method: "POST",
    });
    const payload = await readJson<ProductionActivityTruthWriteResult>(response);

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
      protectedReason: "WRITE_FAILURE",
      message:
        "Production Activity truth write failed, so no official production row was accepted.",
    };
  }
}
