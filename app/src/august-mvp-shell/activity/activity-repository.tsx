"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useAuthSession } from "../../auth";
import { resolveAuthenticatedPersonalRepContext } from "../../auth/personal-rep-context";
import { createActivityRequestLifetime, getActivityRepositorySessionKey, upsertActivityRow } from "./activity-request-lifetime";
import {
  type Rep,
  type User,
  type UserRepMapping,
} from "../mvp-setup";
import {
  APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
  PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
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
  PRODUCTION_ACTIVITY_TRUTH_MODE,
  readProductionActivityTruthRows,
  writeProductionActivityTruthRow,
  type ProductionActivityTruthProtectedReason,
} from "./production-activity-truth-client";
import {
  activityRowToFormValues,
  isActivityDateInsideSelfEditWindow,
  validateActivityEntryForm,
} from "./validation";

const activityRepositorySourceDocuments = [
  "20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-068_MVP_RUNTIME_DATA_MODEL_AND_STORAGE_BOUNDARY_PLAN.md",
  "20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md",
  "10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md",
] as const;

export type ActivityRepositoryProtectedReason =
  | "APP_LOCAL_DURABLE_STORAGE_UNAVAILABLE"
  | "INVALID_ROW"
  | "UNAVAILABLE_CONTEXT"
  | "OUTSIDE_EDIT_WINDOW"
  | "UNRESOLVED_IDENTITY"
  | "DOGFOOD_ONLY_NOT_MIGRATED"
  | "NOT_OFFICIAL_PRODUCTION"
  | "OFFICIAL_PRODUCTION_STORAGE_UNAVAILABLE"
  | ProductionActivityTruthProtectedReason;

export type ActivityRepositoryWriteInput = {
  actor: User | undefined;
  ownerRep: Rep | undefined;
  mapping: UserRepMapping | undefined;
  formValues: ActivityEntryFormValues;
  expectedRevision?: { updatedAt: string; editCount: number };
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
      trace?: ActivityTraceEntry;
      message: string;
    };

export type ActivityRepositoryDurableStorageStatus =
  | {
      kind: "checking";
      detail: string;
    }
  | {
      kind: "available";
      detail: string;
    }
  | {
      kind: "protected";
      reason:
        | "STORAGE_UNAVAILABLE"
        | "READ_FAILURE"
        | "WRITE_FAILURE"
        | ProductionActivityTruthProtectedReason;
      detail: string;
    };

type ActivityRepositoryContextValue = {
  boundary: string;
  createActivityRow: (
    input: ActivityRepositoryWriteInput,
  ) => Promise<ActivityRepositoryWriteResult>;
  durableStorageStatus: ActivityRepositoryDurableStorageStatus;
  listActivityRowsForRep: (repId: Rep["id"]) => readonly ActivityOfficialRow[];
  listActivityTrace: (rowId?: string) => readonly ActivityTraceEntry[];
  refreshActivityRows: () => Promise<
    | { ok: true; rows: readonly ActivityOfficialRow[] }
    | { ok: false; message: string }
  >;
  rows: readonly ActivityOfficialRow[];
  trace: readonly ActivityTraceEntry[];
  updateActivityRow: (
    rowId: string,
    input: ActivityRepositoryWriteInput,
  ) => Promise<ActivityRepositoryWriteResult>;
};

const ActivityRepositoryContext =
  createContext<ActivityRepositoryContextValue | undefined>(undefined);

const activityDurableStorageKey =
  "zpe:august-mvp:activity:app-local-official:v1";

type ActivityRepositoryState = {
  durableStorageStatus: ActivityRepositoryDurableStorageStatus;
  rows: ActivityOfficialRow[];
  trace: ActivityTraceEntry[];
};

const initialActivityRepositoryState: ActivityRepositoryState = {
  durableStorageStatus: {
    kind: "checking",
    detail: PRODUCTION_ACTIVITY_TRUTH_MODE
      ? "Checking Firestore first Activity truth slice."
      : "Checking browser-local Activity storage.",
  },
  rows: [],
  trace: [],
};

type StoredActivitySnapshot = {
  version: 1;
  rows: ActivityOfficialRow[];
  trace: ActivityTraceEntry[];
};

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

function summarizeValues(
  parsed: Pick<ParsedActivityEntry, "date" | "values">,
): string {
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isFiniteNonNegativeNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isActivityRowValues(value: unknown): value is ActivityOfficialRow["values"] {
  if (!isRecord(value)) {
    return false;
  }

  return [
    "calls",
    "talkTimeMinutes",
    "policyQuotes",
    "soldPolicies",
    "soldAllstateItems",
    "soldNonAllstateItems",
    "soldAllstatePremium",
    "soldNonAllstatePremium",
    "totalHouseholdsSold",
    "bundledHouseholds",
    "financialServicesReferrals",
  ].every((key) => isFiniteNonNegativeNumber(value[key]));
}

function isActivityActorContext(value: unknown): value is ActivityActorContext {
  return (
    isRecord(value) &&
    isString(value.userId) &&
    isString(value.displayName)
  );
}

function isActivityOwnerRepContext(value: unknown): value is ActivityOwnerRepContext {
  return (
    isRecord(value) &&
    isString(value.repId) &&
    isString(value.displayName)
  );
}

function isActivityDetailCompletion(
  value: unknown,
): value is ActivityOfficialRow["detailCompletion"] {
  return (
    isRecord(value) &&
    typeof value.soldAllstatePremiumProvided === "boolean" &&
    typeof value.soldNonAllstatePremiumProvided === "boolean" &&
    typeof value.householdDetailProvided === "boolean"
  );
}

function isActivityOfficialSourceProvenance(
  value: unknown,
): value is ActivityOfficialRow["sourceProvenance"] {
  return (
    isRecord(value) &&
    value.sourceChannel === "ACTIVITY_PAGE_FORM" &&
    Array.isArray(value.sourceDocuments) &&
    value.sourceDocuments.every(isString) &&
    value.productionPersistence === false &&
    value.officialProductionPersistence === false &&
    value.appLocalOnly === true &&
    value.dogfoodMigrated === false &&
    value.boundary === APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY
  );
}

function isDurableActivityRow(value: unknown): value is ActivityOfficialRow {
  return (
    isRecord(value) &&
    isString(value.id) &&
    isString(value.date) &&
    isActivityActorContext(value.actingUser) &&
    isActivityOwnerRepContext(value.activityOwnerRep) &&
    value.userRepMappingStatus === "RESOLVED_SELF_ENTRY" &&
    value.selfEntry === true &&
    (value.status === "APP_LOCAL_OFFICIAL_ACCEPTED" ||
      value.status === "APP_LOCAL_OFFICIAL_UPDATED") &&
    isString(value.createdAt) &&
    isString(value.updatedAt) &&
    Number.isInteger(value.editCount) &&
    (value.editCount as number) >= 0 &&
    value.editReviewState === "INSIDE_SELF_EDIT_WINDOW" &&
    isActivityRowValues(value.values) &&
    isString(value.householdDetail) &&
    isActivityDetailCompletion(value.detailCompletion) &&
    isActivityOfficialSourceProvenance(value.sourceProvenance) &&
    value.boundary === APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY &&
    value.storageMode === "APP_LOCAL_BROWSER_DURABLE" &&
    value.productionPersistence === false &&
    value.officialActivityState === true &&
    value.officialProductionPersistence === false &&
    value.sharedVisibleActivityState === false &&
    value.feedsPersonalRepStats === true &&
    value.feedsOfficialStats === false &&
    value.feedsLeaderboard === false &&
    value.feedsCompetitionStandings === false &&
    value.feedsOperatingOverviewOfficialMetrics === false &&
    value.feedsReportsOrExports === false &&
    value.feedsCompensation === false &&
    value.feedsCrmOrAllstate === false
  );
}

function isDurableActivityTrace(value: unknown): value is ActivityTraceEntry {
  return (
    isRecord(value) &&
    isString(value.id) &&
    (value.rowId === undefined || isString(value.rowId)) &&
    (value.rowDate === undefined || isString(value.rowDate)) &&
    (value.actor === undefined || isActivityActorContext(value.actor)) &&
    (value.ownerRep === undefined || isActivityOwnerRepContext(value.ownerRep)) &&
    (value.actionType === "CREATE" || value.actionType === "UPDATE") &&
    isString(value.timestamp) &&
    value.validationResult === "ACCEPTED" &&
    Array.isArray(value.validationMessages) &&
    value.validationMessages.every(isString) &&
    (value.sourceOrigin === "ACTIVITY_PAGE_FORM" ||
      value.sourceOrigin === "APP_LOCAL_REPOSITORY") &&
    value.productionAuditStorage === false &&
    value.appLocalOnly === true &&
    value.boundary === APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY
  );
}

function getBrowserActivityStorage():
  | { ok: true; storage: Storage }
  | { ok: false; status: ActivityRepositoryDurableStorageStatus } {
  if (typeof window === "undefined") {
    return {
      ok: false,
      status: {
        kind: "protected",
        reason: "STORAGE_UNAVAILABLE",
        detail:
          "Browser-local Activity storage is unavailable, so saved rows cannot be read or written durably.",
      },
    };
  }

  try {
    return { ok: true, storage: window.localStorage };
  } catch {
    return {
      ok: false,
      status: {
        kind: "protected",
        reason: "STORAGE_UNAVAILABLE",
        detail:
          "Browser-local Activity storage is blocked, so saved rows cannot be read or written durably.",
      },
    };
  }
}

function readDurableActivityState(): ActivityRepositoryState {
  const storageResult = getBrowserActivityStorage();

  if (!storageResult.ok) {
    return {
      ...initialActivityRepositoryState,
      durableStorageStatus: storageResult.status,
    };
  }

  try {
    const rawSnapshot = storageResult.storage.getItem(activityDurableStorageKey);

    if (!rawSnapshot) {
      return {
        durableStorageStatus: {
          kind: "available",
          detail:
            "Browser-local Activity storage is available. No saved preview rows were found.",
        },
        rows: [],
        trace: [],
      };
    }

    const parsed = JSON.parse(rawSnapshot) as unknown;

    if (!isRecord(parsed) || parsed.version !== 1) {
      throw new Error("Unsupported Activity storage snapshot.");
    }

    const rows = Array.isArray(parsed.rows) ? parsed.rows : undefined;
    const trace = Array.isArray(parsed.trace) ? parsed.trace : undefined;

    if (!rows || !trace || !rows.every(isDurableActivityRow) || !trace.every(isDurableActivityTrace)) {
      throw new Error("Invalid Activity storage snapshot.");
    }

    return {
      durableStorageStatus: {
        kind: "available",
        detail:
          "Browser-local Activity storage loaded saved preview rows for this browser.",
      },
      rows,
      trace,
    };
  } catch {
    return {
      durableStorageStatus: {
        kind: "protected",
        reason: "READ_FAILURE",
        detail:
          "Saved Activity preview rows could not be read, so the app keeps the storage state protected instead of treating missing rows as zero.",
      },
      rows: [],
      trace: [],
    };
  }
}

function writeDurableActivityState({
  rows,
  trace,
}: {
  rows: readonly ActivityOfficialRow[];
  trace: readonly ActivityTraceEntry[];
}): ActivityRepositoryDurableStorageStatus {
  const storageResult = getBrowserActivityStorage();

  if (!storageResult.ok) {
    return storageResult.status;
  }

  const snapshot: StoredActivitySnapshot = {
    version: 1,
    rows: [...rows],
    trace: trace.filter((entry) => entry.validationResult === "ACCEPTED"),
  };

  try {
    storageResult.storage.setItem(activityDurableStorageKey, JSON.stringify(snapshot));

    return {
      kind: "available",
      detail:
        "Activity preview rows were saved to browser-local durable storage.",
    };
  } catch {
    return {
      kind: "protected",
      reason: "WRITE_FAILURE",
      detail:
        "Activity preview rows passed validation but browser-local durable storage could not save them.",
    };
  }
}

function mergeActivityRows(
  storedRows: readonly ActivityOfficialRow[],
  currentRows: readonly ActivityOfficialRow[],
): ActivityOfficialRow[] {
  return currentRows.reduce<ActivityOfficialRow[]>(
    (mergedRows, row) => upsertActivityRow(mergedRows, row),
    [...storedRows],
  );
}

function mergeActivityTrace(
  storedTrace: readonly ActivityTraceEntry[],
  currentTrace: readonly ActivityTraceEntry[],
): ActivityTraceEntry[] {
  const traceById = new Map<string, ActivityTraceEntry>();

  for (const entry of [...storedTrace, ...currentTrace]) {
    traceById.set(entry.id, entry);
  }

  return Array.from(traceById.values()).sort((a, b) =>
    b.timestamp.localeCompare(a.timestamp),
  );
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
      message: "User-to-rep mapping is unresolved, so this row cannot be saved yet.",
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
      message: "Activity owner rep must be an active, non-test rep.",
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
    detailCompletion: parsed.detailCompletion,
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
    storageMode: "APP_LOCAL_BROWSER_DURABLE",
    productionPersistence: false,
    officialActivityState: true,
    officialProductionPersistence: false,
    sharedVisibleActivityState: false,
    feedsPersonalRepStats: true,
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
  const { state } = useAuthSession();
  return (
    <ActivityRepositorySessionScope key={getActivityRepositorySessionKey(state)}>
      {children}
    </ActivityRepositorySessionScope>
  );
}

function ActivityRepositorySessionScope({ children }: { children: ReactNode }) {
  const { state: authSessionState } = useAuthSession();
  const [requestLifetime] = useState(createActivityRequestLifetime);
  useEffect(() => {
    requestLifetime.renew();
    return () => requestLifetime.end();
  }, [requestLifetime]);
  const [repositoryState, setRepositoryState] = useState<ActivityRepositoryState>(
    initialActivityRepositoryState,
  );
  const repositoryStateRef = useRef<ActivityRepositoryState>(
    initialActivityRepositoryState,
  );

  const refreshActivityRows = useCallback(async (): Promise<
    | { ok: true; rows: readonly ActivityOfficialRow[] }
    | { ok: false; message: string }
  > => {
    if (!PRODUCTION_ACTIVITY_TRUTH_MODE) {
      const durableState = readDurableActivityState();
      repositoryStateRef.current = durableState;
      setRepositoryState(durableState);
      return durableState.durableStorageStatus.kind === "available"
        ? { ok: true, rows: durableState.rows }
        : { ok: false, message: durableState.durableStorageStatus.detail };
    }
    const requestGeneration = requestLifetime.capture();
    const readResult = await readProductionActivityTruthRows();
    if (!requestLifetime.isCurrent(requestGeneration)) {
      return { ok: false, message: "Activity session changed during refresh." };
    }
    if (!readResult.ok) {
      const nextState: ActivityRepositoryState = {
        ...repositoryStateRef.current,
        durableStorageStatus: {
          kind: "protected",
          reason: readResult.protectedReason,
          detail: readResult.detail,
        },
      };
      repositoryStateRef.current = nextState;
      setRepositoryState(nextState);
      return { ok: false, message: readResult.detail };
    }
    const nextState: ActivityRepositoryState = {
      durableStorageStatus: { kind: "available", detail: readResult.detail },
      rows: mergeActivityRows(readResult.rows, repositoryStateRef.current.rows),
      trace: mergeActivityTrace(readResult.trace, repositoryStateRef.current.trace),
    };
    repositoryStateRef.current = nextState;
    setRepositoryState(nextState);
    return { ok: true, rows: nextState.rows };
  }, [requestLifetime]);

  useEffect(() => {
    if (authSessionState.kind === "loading") {
      return;
    }

    if (
      resolveAuthenticatedPersonalRepContext(authSessionState).kind !== "resolved"
    ) {
      const reason =
        authSessionState.kind === "anonymous"
          ? "MISSING_SESSION" as const
          : authSessionState.kind === "authenticated"
            ? "UNAUTHORIZED_ACTOR" as const
            : "UNRESOLVED_USER_IDENTITY" as const;
      const nextState: ActivityRepositoryState = {
        durableStorageStatus: {
          kind: "protected",
          reason,
          detail: "Activity data requires a resolved own-Rep context. No Activity rows were returned.",
        },
        rows: [],
        trace: [],
      };

      const timeout = window.setTimeout(() => {
        repositoryStateRef.current = nextState;
        setRepositoryState(nextState);
      }, 0);
      return () => window.clearTimeout(timeout);
    }

    if (PRODUCTION_ACTIVITY_TRUTH_MODE) {
      let cancelled = false;

      const requestGeneration = requestLifetime.capture();
      async function loadProductionActivityTruth() {
        const readResult = await readProductionActivityTruthRows();

        if (cancelled || !requestLifetime.isCurrent(requestGeneration)) {
          return;
        }

        if (repositoryStateRef.current.durableStorageStatus.kind === "protected" &&
            repositoryStateRef.current.durableStorageStatus.reason === "WRITE_OUTCOME_UNCONFIRMED") return;

        if (!readResult.ok) {
          const nextState = {
            durableStorageStatus: {
              kind: "protected" as const,
              reason: readResult.protectedReason,
              detail: readResult.detail,
            },
            rows: repositoryStateRef.current.rows,
            trace: repositoryStateRef.current.trace,
          };

          repositoryStateRef.current = nextState;
          setRepositoryState(nextState);

          return;
        }

        const nextState = {
          durableStorageStatus: {
            kind: "available" as const,
            detail: readResult.detail,
          },
          rows: mergeActivityRows(readResult.rows, repositoryStateRef.current.rows),
          trace: mergeActivityTrace(readResult.trace, repositoryStateRef.current.trace),
        };

        repositoryStateRef.current = nextState;
        setRepositoryState(nextState);
      }

      void loadProductionActivityTruth();

      return () => {
        cancelled = true;
      };
    }

    const durableState = readDurableActivityState();

    setRepositoryState((currentState) => {
      if (durableState.durableStorageStatus.kind === "protected") {
        const nextState = {
          ...currentState,
          durableStorageStatus: durableState.durableStorageStatus,
        };

        repositoryStateRef.current = nextState;

        return nextState;
      }

      const nextState = {
        durableStorageStatus: durableState.durableStorageStatus,
        rows: mergeActivityRows(durableState.rows, currentState.rows),
        trace: mergeActivityTrace(durableState.trace, currentState.trace),
      };

      repositoryStateRef.current = nextState;

      return nextState;
    });
  }, [authSessionState, requestLifetime]);

  const writeAttempt = useCallback(
    async ({
      actionType,
      input,
      rowId,
    }: {
      actionType: "CREATE" | "UPDATE";
      input: ActivityRepositoryWriteInput;
      rowId?: string;
    }): Promise<ActivityRepositoryWriteResult> => {
      const currentRepositoryState = repositoryStateRef.current;
      const timestamp = new Date().toISOString();
      const existingRow =
        rowId === undefined
          ? undefined
          : currentRepositoryState.rows.find((candidate) => candidate.id === rowId);

      if (PRODUCTION_ACTIVITY_TRUTH_MODE) {
        if (currentRepositoryState.durableStorageStatus.kind !== "available") {
          return {
            ok: false,
            issues: [{ field: "date", message: "Saved Activity must be verified before editing." }],
            protectedReason: currentRepositoryState.durableStorageStatus.kind === "protected" &&
              currentRepositoryState.durableStorageStatus.reason === "WRITE_OUTCOME_UNCONFIRMED"
              ? "WRITE_OUTCOME_UNCONFIRMED" : "STALE_OR_NOT_YET_LOADED",
            message: "Saved Activity is not verified. Refresh Activity before saving.",
          };
        }
        const requestGeneration = requestLifetime.capture();
        const staleResult = {
          ok: false as const,
          issues: [{ field: "date" as const, message: "Activity session changed. Refresh saved Activity before saving." }],
          protectedReason: "STALE_OR_NOT_YET_LOADED" as const,
          message: "Activity session changed. Refresh saved Activity before saving. Your entries remain on this page.",
        };
        if (!requestLifetime.isCurrent(requestGeneration)) return staleResult;
        if (actionType === "UPDATE" && !input.expectedRevision) {
          return {
            ok: false,
            issues: [{ field: "date", message: "The original saved version is unavailable." }],
            protectedReason: "STALE_OR_NOT_YET_LOADED",
            message: "The original saved version is unavailable. Refresh Activity before saving.",
          };
        }
        const productionResult = await writeProductionActivityTruthRow({
          actionType,
          formValues: input.formValues,
          rowId,
          expectedRevision: actionType === "UPDATE" ? input.expectedRevision : undefined,
        });

        if (!requestLifetime.isCurrent(requestGeneration)) return staleResult;
        if (!productionResult.ok) {
          const uncertain = productionResult.protectedReason === "WRITE_OUTCOME_UNCONFIRMED";
          const nextState = {
            ...repositoryStateRef.current,
            durableStorageStatus: uncertain
              ? { kind: "protected" as const, reason: "WRITE_OUTCOME_UNCONFIRMED" as const,
                  detail: productionResult.message }
              : repositoryStateRef.current.durableStorageStatus,
            trace: productionResult.trace
              ? [productionResult.trace, ...repositoryStateRef.current.trace]
              : repositoryStateRef.current.trace,
          };

          repositoryStateRef.current = nextState;
          setRepositoryState(nextState);

          return {
            ok: false,
            issues: productionResult.issues,
            protectedReason: productionResult.protectedReason,
            trace:
              productionResult.trace ??
              (productionResult.protectedReason === "WRITE_OUTCOME_UNCONFIRMED" ? undefined : createTrace({
                actionType,
                actor: input.actor,
                ownerRep: input.ownerRep,
                result: "REJECTED",
                rowDate: input.formValues.date || existingRow?.date,
                rowId,
                timestamp,
                validationMessages: [productionResult.message],
              })),
            message: productionResult.message,
          };
        }

        const nextRows = upsertActivityRow(
          repositoryStateRef.current.rows,
          productionResult.row,
        );
        const nextState = {
          durableStorageStatus: {
            ...(repositoryStateRef.current.durableStorageStatus.kind === "protected" &&
                repositoryStateRef.current.durableStorageStatus.reason === "WRITE_OUTCOME_UNCONFIRMED"
              ? repositoryStateRef.current.durableStorageStatus
              : { kind: "available" as const, detail: productionResult.message }),
          },
          rows: nextRows,
          trace: [productionResult.trace, ...repositoryStateRef.current.trace],
        };

        repositoryStateRef.current = nextState;
        setRepositoryState(nextState);

        return productionResult;
      }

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
          message: "Requested Activity row is unavailable for update.",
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

        const nextState = {
          ...repositoryStateRef.current,
          trace: [rejectedTrace, ...repositoryStateRef.current.trace],
        };

        repositoryStateRef.current = nextState;
        setRepositoryState(nextState);

        return {
          ok: false,
          issues,
          protectedReason,
          trace: rejectedTrace,
          message: "This Activity row needs more information before it can be saved.",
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
        validationMessages: ["Activity row saved for this preview."],
      });
      const latestState = repositoryStateRef.current;
      const nextRows = upsertActivityRow(latestState.rows, row);
      const durableTrace = [
        acceptedTrace,
        ...latestState.trace.filter((entry) => entry.validationResult === "ACCEPTED"),
      ];
      const durableStorageStatus = writeDurableActivityState({
        rows: nextRows,
        trace: durableTrace,
      });

      if (durableStorageStatus.kind === "protected") {
        const storageFailureTrace = createTrace({
          actionType,
          actor: identityValidation.actor,
          newValueSummary: summarizeValues(parsed),
          ownerRep: identityValidation.ownerRep,
          prior: existingRow,
          result: "REJECTED",
          rowDate: row.date,
          rowId: row.id,
          timestamp,
          validationMessages: [durableStorageStatus.detail],
        });
        const nextState = {
          ...repositoryStateRef.current,
          durableStorageStatus,
          trace: [storageFailureTrace, ...repositoryStateRef.current.trace],
        };

        repositoryStateRef.current = nextState;
        setRepositoryState(nextState);

        return {
          ok: false,
          issues: [
            {
              field: "date",
              message: durableStorageStatus.detail,
            },
          ],
          protectedReason: "APP_LOCAL_DURABLE_STORAGE_UNAVAILABLE",
          trace: storageFailureTrace,
          message:
            "Activity storage is unavailable, so this row was not saved durably.",
        };
      }

      const nextState = {
        durableStorageStatus,
        rows: nextRows,
        trace: [acceptedTrace, ...repositoryStateRef.current.trace],
      };

      repositoryStateRef.current = nextState;
      setRepositoryState(nextState);

      return {
        ok: true,
        row,
        trace: acceptedTrace,
        message: "Activity row saved in this browser preview.",
      };
    },
    [requestLifetime],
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
      repositoryState.rows
        .filter((row) => row.activityOwnerRep.repId === repId)
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date)),
    [repositoryState.rows],
  );

  const listActivityTrace = useCallback(
    (rowId?: string) =>
      rowId
        ? repositoryState.trace.filter((entry) => entry.rowId === rowId)
        : repositoryState.trace,
    [repositoryState.trace],
  );

  const value = useMemo(
    () => ({
      boundary: PRODUCTION_ACTIVITY_TRUTH_MODE
        ? PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY
        : APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
      createActivityRow,
      durableStorageStatus: repositoryState.durableStorageStatus,
      listActivityRowsForRep,
      listActivityTrace,
      refreshActivityRows,
      rows: repositoryState.rows,
      trace: repositoryState.trace,
      updateActivityRow,
    }),
    [
      createActivityRow,
      repositoryState.durableStorageStatus,
      repositoryState.rows,
      repositoryState.trace,
      listActivityRowsForRep,
      listActivityTrace,
      refreshActivityRows,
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
    detailCompletion: row.detailCompletion,
    householdDetail: row.householdDetail,
    values: row.values,
  });
}
