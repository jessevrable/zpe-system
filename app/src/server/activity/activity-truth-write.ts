import "server-only";
import { createHash } from "node:crypto";
import type { Firestore, Transaction } from "firebase-admin/firestore";
import { assertActorInTransaction, type AgencySetupActor } from "../agency-setup/firestore-service";
import type { Rep, User } from "../../august-mvp-shell/mvp-setup";
import type {
  ActivityActorContext, ActivityOfficialRow, ActivityOfficialRowStatus,
  ActivityOwnerRepContext, ActivityTraceEntry, ActivityTraceValidationResult,
  ParsedActivityEntry,
} from "../../august-mvp-shell/activity/types";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY } from "../../august-mvp-shell/activity/types";
import { activityMetricFields, getTodayDateValue, parseDateInput } from "../../august-mvp-shell/activity/validation";
import { isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";
import { AGENCY_SETUP_COLLECTIONS, canonicalizeApprovedEmail, isCompatibleRoleTemplateVersion } from "../agency-setup/domain";
import { DELETED_EMAIL_CUTOFFS, DELETED_PROVIDER_CUTOFFS, DELETED_REP_IDS, deletedEmailCutoffDocumentId, deletedProviderCutoffDocumentId } from "../agency-setup/deletion-guard";
import { parseStoredCalendarAvailability, WORKING_CALENDAR_COLLECTIONS } from "../working-calendar/domain";
import { appendCompetitionJournal } from "../competition/journal";

type FirestoreValue = { stringValue: string } | { integerValue: string } | { booleanValue: boolean };
type FirestoreDocument = { fields?: Record<string, FirestoreValue> };

export class ActivityTruthWriteError extends Error {
  constructor(
    readonly protectedReason: "ACTIVITY_ROW_CONFLICT" | "MISSING_ACTIVITY_ROW" | "SCHEMA_OR_VERSION_MISMATCH" | "UNAUTHORIZED_ACTOR" |
      "ACTIVITY_DAY_OOO" | "ACTIVITY_AVAILABILITY_UNAVAILABLE",
    detail: string,
    readonly status = 502,
  ) { super(detail); }
}

export class AdminActivityTargetError extends ActivityTruthWriteError {
  constructor(detail: string) { super("UNAUTHORIZED_ACTOR", detail, 403); }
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
      role: "REP" | "ADMIN" | "MANAGER";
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
  const assignmentRef = identity.role === "ADMIN" || identity.role === "MANAGER"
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
    ((identity.role === "ADMIN" || identity.role === "MANAGER") && (
      user.repParticipation !== true || user.repId !== identity.repId ||
      user.mappingId !== identity.mappingId || assignment?.userId !== identity.userId ||
      assignment.agencyId !== identity.agencyId || assignment.roleId !== identity.role ||
      assignment.status !== "ACTIVE" || !isCompatibleRoleTemplateVersion(assignment.templateVersion)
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
  const premium = (value: number) => {
    const cents = value.toFixed(2);
    return Number(cents) === value ? cents : String(value);
  };
  return [
    `date ${parsed.date}`,
    `calls ${parsed.values.calls}`,
    `talk ${parsed.values.talkTimeMinutes}`,
    `quotes ${parsed.values.policyQuotes}`,
    `SAI ${parsed.values.soldAllstateItems}`,
    `Allstate premium ${premium(parsed.values.soldAllstatePremium)}`,
    `Non-Allstate premium ${premium(parsed.values.soldNonAllstatePremium)}`,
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
  actionType: "CREATE" | "UPDATE" | "AMEND";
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
  const validEntryLineage = record(parsed) &&
    ((parsed.userRepMappingStatus === "RESOLVED_SELF_ENTRY" && parsed.selfEntry === true) ||
      (parsed.userRepMappingStatus === "ADMIN_CREATE" && parsed.selfEntry === false &&
        parsed.status === "PRODUCTION_OFFICIAL_ACCEPTED" && parsed.editCount === 0) ||
      (parsed.userRepMappingStatus === "ADMIN_AMENDMENT" && parsed.selfEntry === false &&
        parsed.status === "PRODUCTION_OFFICIAL_UPDATED" && Number.isSafeInteger(parsed.editCount) &&
        parsed.editCount > 0));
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
    !validEntryLineage ||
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

function matchesValues(row: ActivityOfficialRow, parsed: ParsedActivityEntry): boolean {
  return Object.entries(parsed.values).every(([key, value]) =>
    row.values[key as keyof ParsedActivityEntry["values"]] === value) &&
    row.householdDetail === parsed.householdDetail &&
    row.detailCompletion.soldAllstatePremiumProvided === parsed.detailCompletion.soldAllstatePremiumProvided &&
    row.detailCompletion.soldNonAllstatePremiumProvided === parsed.detailCompletion.soldNonAllstatePremiumProvided &&
    row.detailCompletion.householdDetailProvided === parsed.detailCompletion.householdDetailProvided;
}

/** Read the same document that availability batches write so Firestore retries either race ordering. */
async function assertActivityAvailabilityInTransaction(
  transaction: Transaction, store: Pick<Firestore, "doc">,
  agencyId: string, repId: string, date: string,
): Promise<void> {
  let workingHours: number | undefined;
  try {
    const ref = store.doc(`${AGENCY_SETUP_COLLECTIONS.agencies}/${agencyId}/` +
      `${WORKING_CALENDAR_COLLECTIONS.calendars}/${repId}/${WORKING_CALENDAR_COLLECTIONS.availability}/${date}`);
    const snapshot = await transaction.get(ref);
    // Successful authoritative absence is normal capacity; no Activity/attendance is inferred.
    if (!snapshot.exists) return;
    workingHours = parseStoredCalendarAvailability(snapshot.id, snapshot.data(), agencyId, repId).workingHours;
  } catch {
    throw new ActivityTruthWriteError("ACTIVITY_AVAILABILITY_UNAVAILABLE",
      "Availability could not be confirmed for this day. Keep your entries and refresh availability before saving.", 503);
  }
  if (workingHours === 0) {
    throw new ActivityTruthWriteError("ACTIVITY_DAY_OOO",
      "This day is marked OOO. Saved Activity stays in totals. Change availability before editing.", 409);
  }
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

    if (identity.kind === "PRODUCTION") {
      await assertActivityAvailabilityInTransaction(transaction, store, identity.agencyId, currentOwnerRep.id, parsed.date);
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
    if (identity.kind === "PRODUCTION") appendCompetitionJournal(transaction, store, {
      kind: "ACTIVITY", agencyId: identity.agencyId, repId: currentOwnerRep.id,
      dateKey: row.date, entityKey: rowRef.path, value: row as unknown as Record<string, unknown>,
      actorUserId: currentActor.id, sourceVersion: row.editCount,
    });
    return { row, trace };
  });
}

/** Admin correction is deliberately separate from self-entry, including its authority and audit lineage. */
export async function persistAdminActivityAmendment({
  store, actor, targetRepId, parsed, expectedRevision, rowId, timestamp,
}: {
  store: Firestore;
  actor: AgencySetupActor;
  targetRepId: string;
  parsed: ParsedActivityEntry;
  expectedRevision: ActivityRowRevision;
  rowId: string;
  timestamp: string;
}): Promise<{ row: ActivityOfficialRow; trace: ActivityTraceEntry }> {
  return store.runTransaction(async (transaction) => {
    const currentActor = await assertActorInTransaction(transaction, store, actor,
      ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"]);
    const targetRef = store.collection("zpeOperationalReps").doc(targetRepId);
    const deletedRef = store.collection(DELETED_REP_IDS).doc(targetRepId);
    const rowRef = store.collection("zpeFirstActivityTruthSliceReps").doc(targetRepId)
      .collection("activityRows").doc(parsed.date);
    const [targetSnapshot, deletedSnapshot, rowSnapshot] = await Promise.all([
      transaction.get(targetRef), transaction.get(deletedRef), transaction.get(rowRef),
    ]);
    const target = targetSnapshot.data();
    if (!targetSnapshot.exists || deletedSnapshot.exists || target?.agencyId !== currentActor.agencyId ||
      target.lifecycleStatus !== "ACTIVE" || target.operationalStatus !== "OPERATIONAL" ||
      typeof target.displayName !== "string" || !target.displayName.trim()) {
      throw new AdminActivityTargetError("The selected Rep is no longer eligible for Admin Activity amendment.");
    }
    if (!rowSnapshot.exists) {
      throw new ActivityTruthWriteError("MISSING_ACTIVITY_ROW", "Admin amendment requires an existing saved Activity day.", 404);
    }
    const prior = parseStoredRow({ fields: { rowJson: stringField(rowSnapshot.data()?.rowJson ?? "") } });
    if (prior.activityOwnerRep.repId !== targetRepId || prior.date !== parsed.date) {
      throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Stored Activity owner or date is inconsistent.");
    }
    if (rowId !== prior.id) {
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "The selected day changed; review the current saved row.", 409);
    }
    const traceRef = rowRef.collection("activityTrace").doc(traceIdForRow(prior));
    // A lost response can be reconciled only against the exact accepted prior revision and actor.
    if (matchesSubmission(prior, parsed, currentActor.id)) {
      const receiptSnapshot = await transaction.get(traceRef);
      if (receiptSnapshot.exists) {
        let receipt: ActivityTraceEntry;
        try { receipt = JSON.parse(receiptSnapshot.data()?.traceJson ?? "") as ActivityTraceEntry; }
        catch { throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Admin amendment receipt is unreadable."); }
        if (receipt.id === traceRef.id && receipt.actionType === "AMEND" &&
          receipt.actor?.userId === currentActor.id && receipt.ownerRep?.repId === targetRepId &&
          receipt.rowId === prior.id && receipt.rowDate === parsed.date &&
          receipt.boundary === PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY &&
          receipt.timestamp === prior.updatedAt && receipt.productionAuditStorage === true &&
          receipt.amendment?.priorRevision.updatedAt === expectedRevision.updatedAt &&
          receipt.amendment.priorRevision.editCount === expectedRevision.editCount &&
          receipt.amendment.resultingRevision.updatedAt === prior.updatedAt &&
          receipt.amendment.resultingRevision.editCount === prior.editCount &&
          receipt.amendment.actorRole === "ADMIN" && receipt.amendment.outcome === "ACCEPTED" &&
          receipt.amendment.agencyId === currentActor.agencyId &&
          JSON.stringify(receipt.amendment.submittedValues) === JSON.stringify(parsed.values) &&
          JSON.stringify(receipt.amendment.resultingValues) === JSON.stringify(prior.values) &&
          receipt.amendment.submittedHouseholdDetail === parsed.householdDetail &&
          receipt.amendment.resultingHouseholdDetail === prior.householdDetail &&
          JSON.stringify(receipt.amendment.submittedDetailCompletion) === JSON.stringify(parsed.detailCompletion) &&
          JSON.stringify(receipt.amendment.resultingDetailCompletion) === JSON.stringify(prior.detailCompletion) &&
          typeof receipt.amendment.priorHouseholdDetail === "string" &&
          receipt.amendment.priorDetailCompletion !== undefined &&
          receipt.validationResult === "ACCEPTED") return { row: prior, trace: receipt };
        throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Admin amendment receipt is inconsistent.");
      }
    }
    if (prior.updatedAt !== expectedRevision.updatedAt || prior.editCount !== expectedRevision.editCount) {
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "The selected day changed; review the current saved row.", 409);
    }
    if (matchesValues(prior, parsed)) {
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "There is no new Activity change to amend.", 409);
    }
    await assertActivityAvailabilityInTransaction(transaction, store, currentActor.agencyId, targetRepId, parsed.date);
    const row: ActivityOfficialRow = {
      ...prior,
      actingUser: actorContext({ id: currentActor.id as User["id"], displayName: currentActor.displayName }),
      activityOwnerRep: ownerRepContext({ id: targetRepId as Rep["id"], displayName: target.displayName.trim() }),
      userRepMappingStatus: "ADMIN_AMENDMENT",
      selfEntry: false,
      status: "PRODUCTION_OFFICIAL_UPDATED",
      updatedAt: timestamp,
      editCount: prior.editCount + 1,
      editReviewState: "ADMIN_EXISTING_ROW_AMENDMENT",
      values: parsed.values,
      householdDetail: parsed.householdDetail,
      detailCompletion: parsed.detailCompletion,
      sourceProvenance: {
        ...prior.sourceProvenance,
        sourceDocuments: [...prior.sourceProvenance.sourceDocuments,
          "20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md"],
      },
    };
    const trace = createTrace({
      actionType: "AMEND", actor: { id: currentActor.id as User["id"], displayName: currentActor.displayName },
      ownerRep: { id: targetRepId as Rep["id"], displayName: target.displayName.trim() },
      prior, result: "ACCEPTED", rowDate: row.date, rowId: row.id, timestamp,
      newValueSummary: summarizeValues(parsed), validationMessages: ["Agency Admin corrected an existing Activity day."],
    });
    trace.id = traceIdForRow(row);
    trace.amendment = {
      agencyId: currentActor.agencyId,
      actorRole: "ADMIN", capabilities: ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"],
      priorRevision: { updatedAt: prior.updatedAt, editCount: prior.editCount },
      resultingRevision: { updatedAt: row.updatedAt, editCount: row.editCount },
      priorValues: prior.values, submittedValues: parsed.values, resultingValues: row.values,
      priorHouseholdDetail: prior.householdDetail,
      submittedHouseholdDetail: parsed.householdDetail,
      resultingHouseholdDetail: row.householdDetail,
      priorDetailCompletion: prior.detailCompletion,
      submittedDetailCompletion: parsed.detailCompletion,
      resultingDetailCompletion: row.detailCompletion,
      outcome: "ACCEPTED",
    };
    transaction.set(rowRef, storedData(rowToDocument(row)));
    transaction.set(rowRef.collection("activityTrace").doc(trace.id), storedData(traceToDocument(trace)));
    appendCompetitionJournal(transaction, store, { kind: "ACTIVITY", agencyId: actor.agencyId,
      repId: targetRepId, dateKey: row.date, entityKey: rowRef.path,
      value: row as unknown as Record<string, unknown>, actorUserId: actor.userId, sourceVersion: row.editCount });
    return { row, trace };
  });
}

/** A missing Admin day has a separate expected-absent transaction and CREATE lineage. */
export async function persistAdminActivityCreation({
  store, actor, targetRepId, parsed, timestamp,
}: {
  store: Firestore;
  actor: AgencySetupActor;
  targetRepId: string;
  parsed: ParsedActivityEntry;
  timestamp: string;
}): Promise<{ row: ActivityOfficialRow; trace: ActivityTraceEntry }> {
  if (!activityMetricFields.some((field) => parsed.values[field.key] > 0) &&
      !parsed.householdDetail.trim()) {
    throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "Enter Activity or a meaningful note before creating this day.", 400);
  }
  return store.runTransaction(async (transaction) => {
    if (!isCalendarDateKey(parsed.date) || parsed.date > getTodayDateValue()) {
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "Future or invalid Activity dates cannot be created.", 400);
    }
    const currentActor = await assertActorInTransaction(transaction, store, actor,
      ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"]);
    const targetRef = store.collection("zpeOperationalReps").doc(targetRepId);
    const deletedRef = store.collection(DELETED_REP_IDS).doc(targetRepId);
    const mappingsQuery = store.collection("zpeOperationalUserRepMappings").where("repId", "==", targetRepId);
    const rowRef = store.collection("zpeFirstActivityTruthSliceReps").doc(targetRepId)
      .collection("activityRows").doc(parsed.date);
    const [targetSnapshot, deletedSnapshot, rowSnapshot, mappingsSnapshot] = await Promise.all([
      transaction.get(targetRef), transaction.get(deletedRef), transaction.get(rowRef),
      transaction.get(mappingsQuery),
    ]);
    const target = targetSnapshot.data();
    if (!targetSnapshot.exists || deletedSnapshot.exists || target?.agencyId !== currentActor.agencyId ||
      target.lifecycleStatus !== "ACTIVE" || target.operationalStatus !== "OPERATIONAL" ||
      typeof target.displayName !== "string" || !target.displayName.trim()) {
      throw new AdminActivityTargetError("The selected Rep is no longer eligible for Admin Activity creation.");
    }
    const activeMappings = mappingsSnapshot.docs.filter((item) => {
      const mapping = item.data();
      return mapping?.active === true && mapping.primary === true && mapping.status === "ACTIVE";
    });
    if (activeMappings.length > 1 || activeMappings.some((item) =>
      item.data()?.agencyId !== currentActor.agencyId ||
      typeof item.data()?.userId !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(item.data()!.userId))) {
      throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Selected Rep ownership mapping is inconsistent.");
    }
    const ownerUserRef = activeMappings.length === 1
      ? store.collection("zpeOperationalUsers").doc(activeMappings[0].data()!.userId as string) : undefined;
    if (ownerUserRef) {
      const ownerUser = (await transaction.get(ownerUserRef)).data();
      if (!ownerUser || ownerUser.agencyId !== currentActor.agencyId || ownerUser.repId !== targetRepId ||
        ownerUser.mappingId !== activeMappings[0].id) {
        throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Selected Rep owner is inconsistent.");
      }
    }
    if (rowSnapshot.exists) {
      const prior = parseStoredRow({ fields: { rowJson: stringField(rowSnapshot.data()?.rowJson ?? "") } });
      if (prior.activityOwnerRep.repId !== targetRepId || prior.date !== parsed.date) {
        throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Stored Activity owner or date is inconsistent.");
      }
      if (prior.userRepMappingStatus === "ADMIN_CREATE" && prior.editCount === 0 &&
        matchesSubmission(prior, parsed, currentActor.id)) {
        const traceRef = rowRef.collection("activityTrace").doc(traceIdForRow(prior));
        const receiptSnapshot = await transaction.get(traceRef);
        if (receiptSnapshot.exists) {
          let receipt: ActivityTraceEntry;
          try { receipt = JSON.parse(receiptSnapshot.data()?.traceJson ?? "") as ActivityTraceEntry; }
          catch { throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Admin creation receipt is unreadable."); }
          if (receipt.id === traceRef.id && receipt.actionType === "CREATE" &&
            receipt.actor?.userId === currentActor.id && receipt.ownerRep?.repId === targetRepId &&
            receipt.rowId === prior.id && receipt.rowDate === parsed.date &&
            receipt.timestamp === prior.updatedAt && receipt.boundary === PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY &&
            receipt.productionAuditStorage === true && receipt.validationResult === "ACCEPTED" &&
            receipt.adminCreation?.priorState === "ABSENT" &&
            receipt.adminCreation.agencyId === currentActor.agencyId &&
            receipt.adminCreation.actorRole === "ADMIN" && receipt.adminCreation.outcome === "ACCEPTED" &&
            JSON.stringify(receipt.adminCreation.capabilities) === JSON.stringify(["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"]) &&
            JSON.stringify(receipt.adminCreation.submittedValues) === JSON.stringify(parsed.values) &&
            JSON.stringify(receipt.adminCreation.resultingValues) === JSON.stringify(prior.values) &&
            receipt.adminCreation.submittedHouseholdDetail === parsed.householdDetail &&
            receipt.adminCreation.resultingHouseholdDetail === prior.householdDetail &&
            JSON.stringify(receipt.adminCreation.submittedDetailCompletion) === JSON.stringify(parsed.detailCompletion) &&
            JSON.stringify(receipt.adminCreation.resultingDetailCompletion) === JSON.stringify(prior.detailCompletion) &&
            receipt.adminCreation.resultingRevision.updatedAt === prior.updatedAt &&
            receipt.adminCreation.resultingRevision.editCount === prior.editCount) return { row: prior, trace: receipt };
          throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Admin creation receipt is inconsistent.");
        }
      }
      throw new ActivityTruthWriteError("ACTIVITY_ROW_CONFLICT", "This day was saved by someone else or has changed. Review the saved row before trying again.", 409);
    }
    await assertActivityAvailabilityInTransaction(transaction, store, currentActor.agencyId, targetRepId, parsed.date);
    const ownerRep = { id: targetRepId as Rep["id"], displayName: target.displayName.trim() };
    const row: ActivityOfficialRow = {
      ...buildProductionRow({ actor: { id: currentActor.id as User["id"], displayName: currentActor.displayName },
        ownerRep, parsed, timestamp }),
      userRepMappingStatus: "ADMIN_CREATE", selfEntry: false,
      editReviewState: "ADMIN_ABSENT_DAY_CREATION",
      sourceProvenance: { sourceChannel: "ACTIVITY_PAGE_FORM", sourceDocuments: [...sourceDocuments,
        "20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md"],
        productionPersistence: true, officialProductionPersistence: true, appLocalOnly: false,
        dogfoodMigrated: false, boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY },
    };
    const trace = createTrace({ actionType: "CREATE", actor: { id: currentActor.id as User["id"],
      displayName: currentActor.displayName }, ownerRep, result: "ACCEPTED", rowDate: row.date,
      rowId: row.id, timestamp, newValueSummary: summarizeValues(parsed),
      validationMessages: ["Agency Admin created one absent Activity day."] });
    trace.id = traceIdForRow(row);
    trace.adminCreation = {
      agencyId: currentActor.agencyId, actorRole: "ADMIN", capabilities: ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"],
      priorState: "ABSENT", resultingRevision: { updatedAt: row.updatedAt, editCount: row.editCount },
      submittedValues: parsed.values, resultingValues: row.values,
      submittedHouseholdDetail: parsed.householdDetail, resultingHouseholdDetail: row.householdDetail,
      submittedDetailCompletion: parsed.detailCompletion, resultingDetailCompletion: row.detailCompletion,
      outcome: "ACCEPTED",
    };
    transaction.update(targetRef, { hasOperationalActivity: true });
    if (ownerUserRef) transaction.update(ownerUserRef, { hasOperationalActivity: true });
    transaction.set(rowRef, storedData(rowToDocument(row)));
    transaction.set(rowRef.collection("activityTrace").doc(trace.id), storedData(traceToDocument(trace)));
    appendCompetitionJournal(transaction, store, { kind: "ACTIVITY", agencyId: actor.agencyId,
      repId: targetRepId, dateKey: row.date, entityKey: rowRef.path,
      value: row as unknown as Record<string, unknown>, actorUserId: actor.userId, sourceVersion: row.editCount });
    return { row, trace };
  });
}
