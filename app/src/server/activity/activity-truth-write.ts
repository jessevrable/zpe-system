import "server-only";
import { createHash } from "node:crypto";
import type { Firestore, Transaction } from "firebase-admin/firestore";
import type { Rep, User } from "../../august-mvp-shell/mvp-setup";
import type {
  ActivityActorContext, ActivityOfficialRow, ActivityOfficialRowStatus,
  ActivityOwnerRepContext, ActivityTraceEntry, ActivityTraceValidationResult,
  ParsedActivityEntry,
} from "../../august-mvp-shell/activity/types";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY } from "../../august-mvp-shell/activity/types";
import { activityMetricFields, parseDateInput } from "../../august-mvp-shell/activity/validation";
import { canonicalizeApprovedEmail, LOCKED_ROLE_TEMPLATE_VERSION } from "../agency-setup/domain";
import { DELETED_EMAIL_CUTOFFS, DELETED_PROVIDER_CUTOFFS, deletedEmailCutoffDocumentId, deletedProviderCutoffDocumentId } from "../agency-setup/deletion-guard";

type FirestoreValue = { stringValue: string } | { integerValue: string } | { booleanValue: boolean };
type FirestoreDocument = { fields?: Record<string, FirestoreValue> };

export class ActivityTruthWriteError extends Error {
  constructor(
    readonly protectedReason: "ACTIVITY_ROW_CONFLICT" | "MISSING_ACTIVITY_ROW" | "SCHEMA_OR_VERSION_MISMATCH" | "UNAUTHORIZED_ACTOR",
    detail: string,
    readonly status = 502,
  ) { super(detail); }
}

export type ActivityWriteIdentity =
  | { kind: "B075_SMOKE" }
  | {
      kind: "PRODUCTION";
      agencyId: string;
      approvedEmail: string;
      authTimeSeconds?: number;
      mappingId: string;
      providerUid: string;
      repId: string;
      role: "REP" | "ADMIN";
      userId: string;
    };

export type ActivityRowRevision = Pick<ActivityOfficialRow, "updatedAt" | "editCount">;

function identityChanged(): never {
  throw new ActivityTruthWriteError(
    "UNAUTHORIZED_ACTOR",
    "Current Activity access is no longer eligible. These entries were not saved. Refresh saved Activity here to check access; ask an administrator if access should be restored.",
    403,
  );
}

async function checkProductionIdentityInTransaction(
  transaction: Transaction,
  store: Pick<Firestore, "doc">,
  identity: Extract<ActivityWriteIdentity, { kind: "PRODUCTION" }>,
) {
  const userRef = store.doc(`zpeOperationalUsers/${identity.userId}`);
  const repRef = store.doc(`zpeOperationalReps/${identity.repId}`);
  const mappingRef = store.doc(`zpeOperationalUserRepMappings/${identity.mappingId}`);
  const providerCutoffRef = store.doc(`${DELETED_PROVIDER_CUTOFFS}/${deletedProviderCutoffDocumentId(identity.providerUid)}`);
  const emailCutoffRef = store.doc(`${DELETED_EMAIL_CUTOFFS}/${deletedEmailCutoffDocumentId(identity.approvedEmail)}`);
  const assignmentRef = identity.role === "ADMIN"
    ? store.doc(`zpeAgencySetupRoleAssignments/${identity.userId}`)
    : undefined;
  const [userSnapshot, repSnapshot, mappingSnapshot, assignmentSnapshot, providerCutoffSnapshot, emailCutoffSnapshot] = await Promise.all([
    transaction.get(userRef),
    transaction.get(repRef),
    transaction.get(mappingRef),
    assignmentRef ? transaction.get(assignmentRef) : Promise.resolve(undefined),
    transaction.get(providerCutoffRef),
    transaction.get(emailCutoffRef),
  ]);
  const user = userSnapshot.data();
  const rep = repSnapshot.data();
  const mapping = mappingSnapshot.data();
  const assignment = assignmentSnapshot?.data();
  const providerCutoff = providerCutoffSnapshot.data()?.cutoffEpochSeconds;
  const emailCutoff = emailCutoffSnapshot.data()?.cutoffEpochSeconds;
  if (!userSnapshot.exists || !repSnapshot.exists || !mappingSnapshot.exists ||
    (providerCutoffSnapshot.exists && (!Number.isInteger(providerCutoff) || typeof providerCutoff !== "number" ||
      !Number.isInteger(identity.authTimeSeconds) || identity.authTimeSeconds! <= providerCutoff)) ||
    (emailCutoffSnapshot.exists && (!Number.isInteger(emailCutoff) || typeof emailCutoff !== "number" ||
      !Number.isInteger(identity.authTimeSeconds) || identity.authTimeSeconds! <= emailCutoff)) ||
    user?.agencyId !== identity.agencyId || user.providerUid !== identity.providerUid ||
    typeof user.approvedEmail !== "string" ||
    canonicalizeApprovedEmail(user.approvedEmail) !== identity.approvedEmail ||
    user.role !== identity.role || user.status !== "ACTIVE" ||
    user.operationalStatus !== "OPERATIONAL" ||
    user.accessSetting !== "READY_FOR_FIRST_SIGN_IN" || user.draft !== false ||
    user.setupIssue || user.repParticipationRecoveryRequired === true ||
    typeof user.displayName !== "string" || !user.displayName.trim() ||
    rep?.agencyId !== identity.agencyId || rep.lifecycleStatus !== "ACTIVE" ||
    rep.operationalStatus !== "OPERATIONAL" ||
    typeof rep.displayName !== "string" || !rep.displayName.trim() ||
    mapping?.agencyId !== identity.agencyId || mapping.userId !== identity.userId ||
    mapping.repId !== identity.repId || mapping.status !== "ACTIVE" ||
    mapping.active !== true || mapping.primary !== true ||
    (identity.role === "ADMIN" && (
      user.repParticipation !== true || user.repId !== identity.repId ||
      user.mappingId !== identity.mappingId || assignment?.userId !== identity.userId ||
      assignment.agencyId !== identity.agencyId || assignment.roleId !== "ADMIN" ||
      assignment.status !== "ACTIVE" || assignment.templateVersion !== LOCKED_ROLE_TEMPLATE_VERSION
    ))) identityChanged();
  return {
    actor: { id: identity.userId as User["id"], displayName: user.displayName.trim() },
    ownerRep: { id: identity.repId as Rep["id"], displayName: rep.displayName.trim() },
    repRef,
    userRef,
  };
}

const sourceDocuments = [
  "20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-071_PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md",
  "10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md",
  "10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md",
  "10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md",
  "10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md",
] as const;


function stringField(value: string): FirestoreValue { return { stringValue: value }; }
function integerField(value: number): FirestoreValue { return { integerValue: String(value) }; }
function booleanField(value: boolean): FirestoreValue { return { booleanValue: value }; }
function decodeStringField(document: FirestoreDocument, name: string): string | undefined {
  const field = document.fields?.[name];
  return field && "stringValue" in field ? field.stringValue : undefined;
}
function actorContext(actor: Pick<User, "id" | "displayName">): ActivityActorContext {
  return {
    displayName: actor.displayName,
    userId: actor.id,
  };
}

function ownerRepContext(
  ownerRep: Pick<Rep, "id" | "displayName">,
): ActivityOwnerRepContext {
  return {
    displayName: ownerRep.displayName,
    repId: ownerRep.id,
  };
}

function createTraceId(): string {
  return `production-activity-trace-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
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

export function createTrace({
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
  actor?: Pick<User, "id" | "displayName">;
  newValueSummary?: string;
  ownerRep?: Pick<Rep, "id" | "displayName">;
  prior?: ActivityOfficialRow;
  result: ActivityTraceValidationResult;
  rowDate?: string;
  rowId?: string;
  timestamp: string;
  validationMessages: readonly string[];
}): ActivityTraceEntry {
  const acceptedStatus: ActivityOfficialRowStatus =
    actionType === "CREATE"
      ? "PRODUCTION_OFFICIAL_ACCEPTED"
      : "PRODUCTION_OFFICIAL_UPDATED";

  return {
    id: createTraceId(),
    rowId,
    rowDate,
    actor: actor ? actorContext(actor) : undefined,
    ownerRep: ownerRep ? ownerRepContext(ownerRep) : undefined,
    actionType,
    timestamp,
    statusTransition: {
      from: prior?.status ?? "NO_PRIOR_ROW",
      to: result === "ACCEPTED" ? acceptedStatus : "REJECTED",
    },
    validationResult: result,
    validationMessages,
    sourceOrigin: "PRODUCTION_ACTIVITY_TRUTH_SLICE",
    priorValueSummary: prior
      ? summarizeValues({
          date: prior.date,
          values: prior.values,
        })
      : undefined,
    newValueSummary,
    productionAuditStorage: result === "ACCEPTED",
    appLocalOnly: false,
    boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
  };
}


function buildProductionRow({
  actor,
  existingRow,
  ownerRep,
  parsed,
  timestamp,
}: {
  actor: Pick<User, "id" | "displayName">;
  existingRow?: ActivityOfficialRow;
  ownerRep: Pick<Rep, "id" | "displayName">;
  parsed: ParsedActivityEntry;
  timestamp: string;
}): ActivityOfficialRow {
  return {
    id: existingRow?.id ?? `production-activity-${ownerRep.id}-${parsed.date}`,
    date: parsed.date,
    actingUser: actorContext(actor),
    activityOwnerRep: ownerRepContext(ownerRep),
    userRepMappingStatus: "RESOLVED_SELF_ENTRY",
    selfEntry: true,
    status: existingRow ? "PRODUCTION_OFFICIAL_UPDATED" : "PRODUCTION_OFFICIAL_ACCEPTED",
    createdAt: existingRow?.createdAt ?? timestamp,
    updatedAt: timestamp,
    editCount: existingRow ? existingRow.editCount + 1 : 0,
    editReviewState: "INSIDE_SELF_EDIT_WINDOW",
    values: parsed.values,
    householdDetail: parsed.householdDetail,
    detailCompletion: parsed.detailCompletion,
    sourceProvenance: {
      sourceChannel: "ACTIVITY_PAGE_FORM",
      sourceDocuments,
      productionPersistence: true,
      officialProductionPersistence: true,
      appLocalOnly: false,
      dogfoodMigrated: false,
      boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
    },
    boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
    storageMode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
    productionPersistence: true,
    officialActivityState: true,
    officialProductionPersistence: true,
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

function rowToDocument(row: ActivityOfficialRow): FirestoreDocument {
  return {
    fields: {
      schemaVersion: integerField(1),
      boundary: stringField(PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY),
      rowJson: stringField(JSON.stringify(row)),
      activityOwnerRepId: stringField(row.activityOwnerRep.repId),
      activityDate: stringField(row.date),
      actingUserId: stringField(row.actingUser.userId),
      productionPersistence: booleanField(true),
      officialProductionPersistence: booleanField(true),
      feedsLeaderboard: booleanField(false),
      feedsCompetitionStandings: booleanField(false),
      feedsOperatingOverviewOfficialMetrics: booleanField(false),
      feedsReportsOrExports: booleanField(false),
      feedsCompensation: booleanField(false),
      feedsCrmOrAllstate: booleanField(false),
      updatedAt: stringField(row.updatedAt),
    },
  };
}

function traceToDocument(trace: ActivityTraceEntry): FirestoreDocument {
  return {
    fields: {
      schemaVersion: integerField(1),
      boundary: stringField(PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY),
      traceJson: stringField(JSON.stringify(trace)),
      validationResult: stringField(trace.validationResult),
      productionAuditStorage: booleanField(trace.productionAuditStorage),
      appLocalOnly: booleanField(false),
      timestamp: stringField(trace.timestamp),
    },
  };
}

export function parseStoredRow(document: FirestoreDocument): ActivityOfficialRow {
  const rowJson = decodeStringField(document, "rowJson");

  if (!rowJson) {
    throw new ActivityTruthWriteError(
      "SCHEMA_OR_VERSION_MISMATCH",
      "Firestore Activity row document is missing the stored row payload.",
    );
  }

  let parsed: ActivityOfficialRow;

  try {
    parsed = JSON.parse(rowJson) as ActivityOfficialRow;
  } catch {
    throw new ActivityTruthWriteError(
      "SCHEMA_OR_VERSION_MISMATCH",
      "Firestore Activity row document has an unreadable stored row payload.",
    );
  }

  const record = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);
  const values = record(parsed) ? parsed.values : undefined;
  const validMetrics = record(values) && activityMetricFields.every((field) => {
    const value = values[field.key];
    return typeof value === "number" && Number.isFinite(value) && value >= 0 &&
      (field.kind !== "whole" || Number.isSafeInteger(value));
  });
  if (
    !record(parsed) || typeof parsed.id !== "string" || !parsed.id ||
    typeof parsed.date !== "string" || !parseDateInput(parsed.date) ||
    !record(parsed.actingUser) || typeof parsed.actingUser.userId !== "string" ||
    !record(parsed.activityOwnerRep) || typeof parsed.activityOwnerRep.repId !== "string" ||
    !validMetrics || typeof parsed.householdDetail !== "string" ||
    !record(parsed.detailCompletion) ||
    typeof parsed.detailCompletion.soldAllstatePremiumProvided !== "boolean" ||
    typeof parsed.detailCompletion.soldNonAllstatePremiumProvided !== "boolean" ||
    typeof parsed.detailCompletion.householdDetailProvided !== "boolean" ||
    !Number.isSafeInteger(parsed.editCount) || parsed.editCount < 0 ||
    typeof parsed.createdAt !== "string" || !Number.isFinite(Date.parse(parsed.createdAt)) ||
    typeof parsed.updatedAt !== "string" || !Number.isFinite(Date.parse(parsed.updatedAt)) ||
    !record(parsed.sourceProvenance) || parsed.sourceProvenance.appLocalOnly !== false ||
    parsed.sourceProvenance.dogfoodMigrated !== false ||
    parsed.status !== "PRODUCTION_OFFICIAL_ACCEPTED" && parsed.status !== "PRODUCTION_OFFICIAL_UPDATED" ||
    parsed.userRepMappingStatus !== "RESOLVED_SELF_ENTRY" || parsed.selfEntry !== true ||
    parsed.boundary !== PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY ||
    parsed.storageMode !== "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" ||
    parsed.productionPersistence !== true ||
    parsed.officialProductionPersistence !== true ||
    parsed.sharedVisibleActivityState !== false ||
    parsed.feedsLeaderboard !== false ||
    parsed.feedsCompetitionStandings !== false ||
    parsed.feedsOperatingOverviewOfficialMetrics !== false
  ) {
    throw new ActivityTruthWriteError(
      "SCHEMA_OR_VERSION_MISMATCH",
      "Firestore Activity row document does not match the first Activity truth slice boundary.",
    );
  }

  return parsed;
}


function storedData(document: FirestoreDocument): Record<string, string | number | boolean> {
  return Object.fromEntries(Object.entries(document.fields ?? {}).map(([key, field]) => [
    key,
    "stringValue" in field ? field.stringValue :
      "integerValue" in field ? Number(field.integerValue) : field.booleanValue,
  ]));
}

function traceIdForRow(row: ActivityOfficialRow): string {
  return "production-activity-trace-" + createHash("sha256")
    .update(JSON.stringify([row.id, row.updatedAt, row.editCount])).digest("hex");
}

function matchesSubmission(row: ActivityOfficialRow, parsed: ParsedActivityEntry, actorId: string): boolean {
  return row.actingUser.userId === actorId &&
    Object.entries(parsed.values).every(([key, value]) =>
      row.values[key as keyof ParsedActivityEntry["values"]] === value) &&
    row.householdDetail === parsed.householdDetail &&
    row.detailCompletion.soldAllstatePremiumProvided === parsed.detailCompletion.soldAllstatePremiumProvided &&
    row.detailCompletion.soldNonAllstatePremiumProvided === parsed.detailCompletion.soldNonAllstatePremiumProvided &&
    row.detailCompletion.householdDetailProvided === parsed.detailCompletion.householdDetailProvided;
}

/** Both existing documents are written atomically; retries never manufacture a second accepted edit. */
export async function persistActivityTruthWrite({
  store, rowPath, tracePath, actor, ownerRep, identity, parsed, actionType, expectedRevision, rowId, timestamp,
}: {
  store: Pick<Firestore, "doc" | "runTransaction">;
  rowPath: string;
  tracePath: (traceId: string) => string;
  actor: Pick<User, "id" | "displayName">;
  ownerRep: Pick<Rep, "id" | "displayName">;
  identity: ActivityWriteIdentity;
  parsed: ParsedActivityEntry;
  actionType: "CREATE" | "UPDATE";
  expectedRevision?: ActivityRowRevision;
  rowId?: string;
  timestamp: string;
}): Promise<{ row: ActivityOfficialRow; trace: ActivityTraceEntry }> {
  return store.runTransaction(async (transaction: Transaction) => {
    const current = identity.kind === "PRODUCTION"
      ? await checkProductionIdentityInTransaction(transaction, store, identity)
      : undefined;
    if (current && (actor.id !== current.actor.id || ownerRep.id !== current.ownerRep.id)) {
      identityChanged();
    }
    const currentActor = current?.actor ?? actor;
    const currentOwnerRep = current?.ownerRep ?? ownerRep;
    const rowRef = store.doc(rowPath);
    const snapshot = await transaction.get(rowRef);
    const existingRow = snapshot.exists
      ? parseStoredRow({ fields: { rowJson: stringField(snapshot.data()?.rowJson ?? "") } })
      : undefined;

    if (existingRow && (existingRow.activityOwnerRep.repId !== currentOwnerRep.id || existingRow.date !== parsed.date)) {
      throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Stored Activity ownership or date is inconsistent.");
    }
    if (actionType === "UPDATE" && !existingRow) {
      throw new ActivityTruthWriteError("MISSING_ACTIVITY_ROW", "Requested production Activity row is missing for update.", 404);
    }

    if (actionType === "UPDATE" && rowId && rowId !== existingRow?.id) {
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "This Activity day changed since it was loaded. Your entries were not saved; review the latest saved row before trying again.", 409);
    }

    if (existingRow && matchesSubmission(existingRow, parsed, currentActor.id)) {
      const previousTrace = await transaction.get(store.doc(tracePath(traceIdForRow(existingRow))));
      if (previousTrace.exists) {
        let trace: ActivityTraceEntry;
        try { trace = JSON.parse(previousTrace.data()?.traceJson ?? "") as ActivityTraceEntry; }
        catch { throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Stored Activity trace is unreadable."); }
        if (trace.id !== traceIdForRow(existingRow) || trace.rowId !== existingRow.id ||
            trace.ownerRep?.repId !== currentOwnerRep.id || trace.actor?.userId !== currentActor.id ||
            trace.rowDate !== parsed.date || trace.boundary !== PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY ||
            trace.timestamp !== existingRow.updatedAt ||
            trace.validationResult !== "ACCEPTED" || trace.productionAuditStorage !== true) {
          throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Stored Activity trace is inconsistent.");
        }
        return { row: existingRow, trace };
      }
      // Legacy rows used random trace IDs. A normal audited update establishes the deterministic receipt.
    }

    if (existingRow && actionType === "CREATE" && !matchesSubmission(existingRow, parsed, currentActor.id)) {
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "This Activity day already has saved entries. Your entries were not saved; review the saved row before trying again.", 409);
    }
    if (actionType === "UPDATE" && (!expectedRevision ||
        expectedRevision.updatedAt !== existingRow?.updatedAt ||
        expectedRevision.editCount !== existingRow?.editCount)) {
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "This Activity day changed since it was loaded. Your entries were not saved; review the latest saved row before trying again.", 409);
    }

    const row = buildProductionRow({ actor: currentActor, ownerRep: currentOwnerRep, existingRow, parsed, timestamp });
    const trace = createTrace({
      actionType: existingRow ? "UPDATE" : actionType,
      actor: currentActor, ownerRep: currentOwnerRep, prior: existingRow, result: "ACCEPTED",
      rowDate: row.date, rowId: row.id, timestamp,
      newValueSummary: summarizeValues(parsed),
      validationMessages: ["Production Activity row accepted for the first truth slice."],
    });
    trace.id = traceIdForRow(row);
    if (current) {
      transaction.update(current.userRef, { hasOperationalActivity: true });
      transaction.update(current.repRef, { hasOperationalActivity: true });
    }
    transaction.set(rowRef, storedData(rowToDocument(row)));
    transaction.set(store.doc(tracePath(trace.id)), storedData(traceToDocument(trace)));
    return { row, trace };
  });
}
