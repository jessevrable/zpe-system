"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Rep, User, UserRepMapping } from "../mvp-setup";
import {
  APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
  type ActivityActorContext,
  type ActivityEntryFormValues,
  type ActivityOfficialRow,
  type ActivityOfficialRowStatus,
  type ActivityOwnerRepContext,
  type ActivityTraceEntry,
  type ActivityTraceValidationResult,
  type ActivityValidationIssue,
  type ParsedActivityEntry,
} from "./types";
import {
  activityRowToFormValues,
  isActivityDateInsideSelfEditWindow,
  validateActivityEntryForm,
} from "./validation";

const activityRepositorySourceDocuments = [
  "20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-068_MVP_RUNTIME_DATA_MODEL_AND_STORAGE_BOUNDARY_PLAN.md",
  "20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md",
  "10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md",
] as const;

export type ActivityRepositoryProtectedReason =
  | "INVALID_ROW"
  | "UNAVAILABLE_CONTEXT"
  | "OUTSIDE_EDIT_WINDOW"
  | "UNRESOLVED_IDENTITY"
  | "DOGFOOD_ONLY_NOT_MIGRATED"
  | "NOT_OFFICIAL_PRODUCTION"
  | "OFFICIAL_PRODUCTION_STORAGE_UNAVAILABLE";

export type ActivityRepositoryWriteInput = {
  actor: User | undefined;
  ownerRep: Rep | undefined;
  mapping: UserRepMapping | undefined;
  formValues: ActivityEntryFormValues;
};

export type ActivityRepositoryWriteResult =
  | {
      ok: true;
      row: ActivityOfficialRow;
      trace: ActivityTraceEntry;
      message: string;
    }
  | {
      ok: false;
      issues: readonly ActivityValidationIssue[];
      protectedReason: ActivityRepositoryProtectedReason;
      trace: ActivityTraceEntry;
      message: string;
    };

type ActivityRepositoryContextValue = {
  boundary: string;
  createActivityRow: (input: ActivityRepositoryWriteInput) => ActivityRepositoryWriteResult;
  listActivityRowsForRep: (repId: Rep["id"]) => readonly ActivityOfficialRow[];
  listActivityTrace: (rowId?: string) => readonly ActivityTraceEntry[];
  rows: readonly ActivityOfficialRow[];
  trace: readonly ActivityTraceEntry[];
  updateActivityRow: (
    rowId: string,
    input: ActivityRepositoryWriteInput,
  ) => ActivityRepositoryWriteResult;
};

const ActivityRepositoryContext =
  createContext<ActivityRepositoryContextValue | undefined>(undefined);

function createRowId(repId: string, date: string): string {
  return `app-local-activity-${repId}-${date}-${Date.now()}`;
}

function createTraceId(): string {
  return `activity-trace-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function actorContext(actor: User): ActivityActorContext {
  return {
    displayName: actor.displayName,
    userId: actor.id,
  };
}

function ownerRepContext(ownerRep: Rep): ActivityOwnerRepContext {
  return {
    displayName: ownerRep.displayName,
    repId: ownerRep.id,
  };
}

function summarizeValues(parsed: ParsedActivityEntry): string {
  return [
    `date ${parsed.date}`,
    `calls ${parsed.values.calls}`,
    `talk ${parsed.values.talkTimeMinutes}`,
    `quotes ${parsed.values.policyQuotes}`,
    `SAI ${parsed.values.soldAllstateItems}`,
    `households ${parsed.values.totalHouseholdsSold}`,
  ].join(" / ");
}

function issuesToMessages(issues: readonly ActivityValidationIssue[]): readonly string[] {
  return issues.map((issue) => issue.message);
}

function createTrace({
  actionType,
  actor,
  newValueSummary,
  ownerRep,
  prior,
  result,
  rowDate,
  rowId,
  timestamp,
  validationMessages,
}: {
  actionType: "CREATE" | "UPDATE";
  actor?: User;
  newValueSummary?: string;
  ownerRep?: Rep;
  prior?: ActivityOfficialRow;
  result: ActivityTraceValidationResult;
  rowDate?: string;
  rowId?: string;
  timestamp: string;
  validationMessages: readonly string[];
}): ActivityTraceEntry {
  const priorStatus = prior?.status ?? "NO_PRIOR_ROW";
  const acceptedStatus: ActivityOfficialRowStatus =
    actionType === "CREATE" ? "APP_LOCAL_OFFICIAL_ACCEPTED" : "APP_LOCAL_OFFICIAL_UPDATED";

  return {
    id: createTraceId(),
    rowId,
    rowDate,
    actor: actor ? actorContext(actor) : undefined,
    ownerRep: ownerRep ? ownerRepContext(ownerRep) : undefined,
    actionType,
    timestamp,
    statusTransition: {
      from: priorStatus,
      to: result === "ACCEPTED" ? acceptedStatus : "REJECTED",
    },
    validationResult: result,
    validationMessages,
    sourceOrigin: "ACTIVITY_PAGE_FORM",
    priorValueSummary: prior
      ? summarizeValues({
          date: prior.date,
          householdDetail: prior.householdDetail,
          values: prior.values,
        })
      : undefined,
    newValueSummary,
    productionAuditStorage: false,
    appLocalOnly: true,
    boundary: APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
  };
}

function validateIdentityContext({
  actor,
  mapping,
  ownerRep,
}: Pick<ActivityRepositoryWriteInput, "actor" | "mapping" | "ownerRep">):
  | { ok: true; actor: User; ownerRep: Rep; mapping: UserRepMapping }
  | { ok: false; issues: ActivityValidationIssue[]; reason: ActivityRepositoryProtectedReason } {
  const issues: ActivityValidationIssue[] = [];

  if (!actor) {
    issues.push({ field: "date", message: "Acting user is required." });
  }

  if (!ownerRep) {
    issues.push({ field: "date", message: "Activity owner rep is required." });
  }

  if (!mapping) {
    issues.push({
      field: "date",
      message: "User-to-rep mapping is unresolved; app-local official acceptance is blocked.",
    });
  }

  if (actor && mapping && mapping.userId !== actor.id) {
    issues.push({
      field: "date",
      message: "User-to-rep mapping does not belong to the acting user.",
    });
  }

  if (ownerRep && mapping?.repId !== ownerRep.id) {
    issues.push({
      field: "date",
      message: "Self-entry requires the acting user's active mapping to resolve to the activity owner rep.",
    });
  }

  if (mapping && (!mapping.active || mapping.status !== "ACTIVE" || !mapping.isPrimary)) {
    issues.push({
      field: "date",
      message: "Ambiguous, inactive, non-primary, or unresolved identity mapping cannot default to elevated access.",
    });
  }

  if (ownerRep && (ownerRep.lifecycleStatus !== "ACTIVE" || ownerRep.isTest)) {
    issues.push({
      field: "date",
      message: "Activity owner rep must resolve to an active non-test rep for this app-local boundary.",
    });
  }

  if (issues.length > 0 || !actor || !ownerRep || !mapping) {
    return {
      ok: false,
      issues,
      reason: actor || ownerRep || mapping ? "UNRESOLVED_IDENTITY" : "UNAVAILABLE_CONTEXT",
    };
  }

  return { ok: true, actor, ownerRep, mapping };
}

function buildOfficialRow({
  actor,
  existingRow,
  ownerRep,
  parsed,
  timestamp,
}: {
  actor: User;
  existingRow?: ActivityOfficialRow;
  ownerRep: Rep;
  parsed: ParsedActivityEntry;
  timestamp: string;
}): ActivityOfficialRow {
  return {
    id: existingRow?.id ?? createRowId(ownerRep.id, parsed.date),
    date: parsed.date,
    actingUser: actorContext(actor),
    activityOwnerRep: ownerRepContext(ownerRep),
    userRepMappingStatus: "RESOLVED_SELF_ENTRY",
    selfEntry: true,
    status: existingRow ? "APP_LOCAL_OFFICIAL_UPDATED" : "APP_LOCAL_OFFICIAL_ACCEPTED",
    createdAt: existingRow?.createdAt ?? timestamp,
    updatedAt: timestamp,
    editCount: existingRow ? existingRow.editCount + 1 : 0,
    editReviewState: "INSIDE_SELF_EDIT_WINDOW",
    values: parsed.values,
    householdDetail: parsed.householdDetail,
    sourceProvenance: {
      sourceChannel: "ACTIVITY_PAGE_FORM",
      sourceDocuments: activityRepositorySourceDocuments,
      productionPersistence: false,
      officialProductionPersistence: false,
      appLocalOnly: true,
      dogfoodMigrated: false,
      boundary: APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
    },
    boundary: APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
    storageMode: "APP_LOCAL_MEMORY_ONLY",
    productionPersistence: false,
    officialActivityState: true,
    officialProductionPersistence: false,
    sharedVisibleActivityState: false,
    feedsPersonalRepStats: false,
    feedsOfficialStats: false,
    feedsLeaderboard: false,
    feedsCompetitionStandings: false,
    feedsOperatingOverviewOfficialMetrics: false,
    feedsReportsOrExports: false,
    feedsCompensation: false,
    feedsCrmOrAllstate: false,
  };
}

export function ActivityRepositoryProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<ActivityOfficialRow[]>([]);
  const [trace, setTrace] = useState<ActivityTraceEntry[]>([]);

  const writeAttempt = useCallback(
    ({
      actionType,
      input,
      rowId,
    }: {
      actionType: "CREATE" | "UPDATE";
      input: ActivityRepositoryWriteInput;
      rowId?: string;
    }): ActivityRepositoryWriteResult => {
      const timestamp = new Date().toISOString();
      const existingRow =
        rowId === undefined ? undefined : rows.find((candidate) => candidate.id === rowId);
      const formValidation = validateActivityEntryForm(input.formValues);
      const identityValidation = validateIdentityContext(input);
      const issues: ActivityValidationIssue[] = [];

      if (!formValidation.valid) {
        issues.push(...formValidation.issues);
      }

      if (!identityValidation.ok) {
        issues.push(...identityValidation.issues);
      }

      if (actionType === "UPDATE" && !existingRow) {
        issues.push({
          field: "date",
          message: "Requested app-local official Activity row is unavailable for update.",
        });
      }

      if (
        actionType === "UPDATE" &&
        existingRow &&
        !isActivityDateInsideSelfEditWindow(existingRow.date)
      ) {
        issues.push({
          field: "date",
          message: "Rows outside the self-edit window cannot be silently overwritten.",
        });
      }

      const parsed = formValidation.valid ? formValidation.parsed : undefined;
      const protectedReason: ActivityRepositoryProtectedReason =
        issues.some((issue) => issue.message.includes("outside"))
          ? "OUTSIDE_EDIT_WINDOW"
          : !identityValidation.ok
            ? identityValidation.reason
            : "INVALID_ROW";

      if (issues.length > 0 || !parsed || !identityValidation.ok) {
        const rejectedTrace = createTrace({
          actionType,
          actor: input.actor,
          newValueSummary: parsed ? summarizeValues(parsed) : undefined,
          ownerRep: input.ownerRep,
          prior: existingRow,
          result: "REJECTED",
          rowDate: input.formValues.date || existingRow?.date,
          rowId,
          timestamp,
          validationMessages: issuesToMessages(issues),
        });

        setTrace((currentTrace) => [rejectedTrace, ...currentTrace]);

        return {
          ok: false,
          issues,
          protectedReason,
          trace: rejectedTrace,
          message:
            "Invalid or protected Activity input was not accepted into app-local official prototype state.",
        };
      }

      const row = buildOfficialRow({
        actor: identityValidation.actor,
        existingRow,
        ownerRep: identityValidation.ownerRep,
        parsed,
        timestamp,
      });
      const acceptedTrace = createTrace({
        actionType,
        actor: identityValidation.actor,
        newValueSummary: summarizeValues(parsed),
        ownerRep: identityValidation.ownerRep,
        prior: existingRow,
        result: "ACCEPTED",
        rowDate: row.date,
        rowId: row.id,
        timestamp,
        validationMessages: ["Accepted by app-local official Activity repository validation."],
      });

      setRows((currentRows) => {
        const replacementIndex = currentRows.findIndex(
          (candidate) =>
            candidate.id === row.id ||
            (candidate.activityOwnerRep.repId === row.activityOwnerRep.repId &&
              candidate.date === row.date),
        );

        if (replacementIndex === -1) {
          return [row, ...currentRows];
        }

        return currentRows.map((candidate, index) =>
          index === replacementIndex ? row : candidate,
        );
      });
      setTrace((currentTrace) => [acceptedTrace, ...currentTrace]);

      return {
        ok: true,
        row,
        trace: acceptedTrace,
        message:
          "Accepted into app-local official Activity prototype state only. No production persistence or downstream shared output was updated.",
      };
    },
    [rows],
  );

  const createActivityRow = useCallback(
    (input: ActivityRepositoryWriteInput) =>
      writeAttempt({
        actionType: "CREATE",
        input,
      }),
    [writeAttempt],
  );

  const updateActivityRow = useCallback(
    (rowId: string, input: ActivityRepositoryWriteInput) =>
      writeAttempt({
        actionType: "UPDATE",
        input,
        rowId,
      }),
    [writeAttempt],
  );

  const listActivityRowsForRep = useCallback(
    (repId: Rep["id"]) =>
      rows
        .filter((row) => row.activityOwnerRep.repId === repId)
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date)),
    [rows],
  );

  const listActivityTrace = useCallback(
    (rowId?: string) =>
      rowId ? trace.filter((entry) => entry.rowId === rowId) : trace,
    [trace],
  );

  const value = useMemo(
    () => ({
      boundary: APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
      createActivityRow,
      listActivityRowsForRep,
      listActivityTrace,
      rows,
      trace,
      updateActivityRow,
    }),
    [
      createActivityRow,
      listActivityRowsForRep,
      listActivityTrace,
      rows,
      trace,
      updateActivityRow,
    ],
  );

  return (
    <ActivityRepositoryContext.Provider value={value}>
      {children}
    </ActivityRepositoryContext.Provider>
  );
}

export function useActivityRepository(): ActivityRepositoryContextValue {
  const value = useContext(ActivityRepositoryContext);

  if (!value) {
    throw new Error("ActivityRepositoryProvider is required before using Activity repository.");
  }

  return value;
}

export function officialActivityRowToFormValues(
  row: ActivityOfficialRow,
): ActivityEntryFormValues {
  return activityRowToFormValues({
    date: row.date,
    householdDetail: row.householdDetail,
    values: row.values,
  });
}
