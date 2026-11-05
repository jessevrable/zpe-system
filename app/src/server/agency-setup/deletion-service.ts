import "server-only";
import { competitionHistoryDeletionBlocker } from "../competition/journal";

import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import {
  FieldPath,
  Timestamp,
  type DocumentData,
  type DocumentReference,
  type DocumentSnapshot,
  type Firestore,
  type Query,
  type QueryDocumentSnapshot,
  type Transaction,
} from "firebase-admin/firestore";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import {
  AGENCY_SETUP_COLLECTIONS,
  GLOBAL_BOOTSTRAP_MARKER_ID,
  isCompatibleRoleTemplateVersion,
  activationAuthorizationId,
  activationAuthorizationMatches,
  canonicalizeApprovedEmail,
  providerBindingDocumentId,
  reservationDocumentId,
  type AgencySetupUserRecord,
} from "./domain";
import {
  DELETED_EMAIL_CUTOFFS,
  DELETED_PROVIDER_CUTOFFS,
  DELETED_REP_IDS,
  DELETED_USER_IDS,
  DELETION_AUDIT_EVENTS,
  deletedEmailCutoffDocumentId,
  deletedProviderCutoffDocumentId,
} from "./deletion-guard";
import {
  AgencySetupError,
  assertActorInTransaction,
  parseUser,
  type AgencySetupActor,
} from "./firestore-service";

const ACTIVITY_ROOT = "zpeFirstActivityTruthSliceReps";
// These are per-target safety ceilings, never global collection scan limits.
// A target with too many setup receipts must be reviewed separately.
const PROOF_QUERY_DOCUMENT_LIMIT = 300;
const PROOF_QUERY_PAGE_SIZE = 100;
const HIERARCHY_READ_BATCH_SIZE = 32;
const DELETION_PROOF_COVERAGE = "zpeAgencySetupDeletionProofCoverage";
const COVERAGE_DOCUMENT_ID = "current";
const COVERAGE_WRITER_GENERATION = "B084_TARGET_SCOPED_V1";
const COVERAGE_QUERY_MANIFEST_VERSION = 1;
const PREVIEW_LIFETIME_MS = 5 * 60 * 1000;
const DELETE_PERMISSIONS = [
  "MANAGE_USERS", "VIEW_GOOGLE_ACCOUNT_LINK", "MANAGE_GOOGLE_ACCOUNT_LINK",
  "VIEW_REP_LIST", "VIEW_REP_PROFILE", "VIEW_REP_SETUP",
] as const;

const KNOWN_ROOT_COLLECTIONS = new Set<string>([
  ...Object.values(AGENCY_SETUP_COLLECTIONS), ACTIVITY_ROOT,
  DELETED_EMAIL_CUTOFFS, DELETED_PROVIDER_CUTOFFS, DELETED_REP_IDS,
  DELETED_USER_IDS, DELETION_AUDIT_EVENTS, DELETION_PROOF_COVERAGE,
]);
// These manifests identify the historical paths and indexes covered by the
// separately reviewed baseline report. Changing a path or selector requires a
// new report and a new owner-controlled release digest before deletion opens.
const DESCENDANT_MANIFEST = [
  `${DELETION_PROOF_COVERAGE}/{current}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.users}/{targetUserId}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.roleAssignments}/{targetUserId}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.emailReservations}/{targetEmail}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.providerBindings}/{targetProviderUid}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.mappings}/{targetMappingId}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.reps}/{targetRepId}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/performanceAssignments/{targetRepId}:reject-history,no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/performanceRepGoals/{targetRepId}:reject-history,no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.createRequests}/{targetCreateRequestId}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.saveRequests}/{targetSaveRequestId}:no-subcollections`,
  `${AGENCY_SETUP_COLLECTIONS.auditEvents}/{targetAuditId}:no-subcollections`,
  `${DELETED_EMAIL_CUTOFFS}/{targetEmail}:no-subcollections`,
  `${DELETED_PROVIDER_CUTOFFS}/{targetProviderUid}:no-subcollections`,
  `${DELETED_USER_IDS}/{targetUserId}:no-subcollections`,
  `${DELETED_REP_IDS}/{targetRepId}:no-subcollections`,
  `${ACTIVITY_ROOT}/{targetRepId}/activityRows/{rowId}/activityTrace/{traceId}:reject-all`,
  // B088 changes the retained reference/writer boundary. Old B084 attestations
  // must fail manifest matching; these entries do not certify a new baseline
  // or open deletion. A separately reviewed owner baseline/pin is still required.
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitions/{contestId}:definition.participantRepIds,activation.participants.repId,activation.goals.repId,updatedByUserId,activatedByUserId,finalizedByUserId`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitions/{contestId}/baselines/{repId}:repId`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitions/{contestId}/counts/{repDate}:agencyId,repId,actorUserId,contestId`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitions/{contestId}/resultChunks/{index}:agencyId,contestId,json-retained-identities`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitionRequests/{requestId}:agencyId,actorUserId,result`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitionAudit/{auditId}:agencyId,actorUserId,result`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitionInputJournal/{eventId}:agencyId,repId,actorUserId,entityKey,value`,
  `${AGENCY_SETUP_COLLECTIONS.agencies}/{agencyId}/competitionState/{epoch}:version-writer-fence`,
] as const;
const INDEX_MANIFEST = [
  `${AGENCY_SETUP_COLLECTIONS.roleAssignments}:userId`,
  `${AGENCY_SETUP_COLLECTIONS.emailReservations}:userId,canonicalEmail`,
  `${AGENCY_SETUP_COLLECTIONS.providerBindings}:userId,providerUid,canonicalEmail`,
  `${AGENCY_SETUP_COLLECTIONS.createRequests}:userId,actorUserId`,
  `${AGENCY_SETUP_COLLECTIONS.saveRequests}:userId,actorUserId`,
  `${DELETION_AUDIT_EVENTS}:actorUserId,targetUserId,targetRepId,targetMappingId`,
  `${DELETED_USER_IDS}:actorUserId`,
  `${DELETED_REP_IDS}:userId`,
  `${AGENCY_SETUP_COLLECTIONS.users}:approvedEmail,verifiedEmail,providerUid,repId,mappingId,activationAuthorization.repId,activationAuthorization.mappingId,activationAuthorization.userId,activationAuthorization.approvedEmail`,
  `${AGENCY_SETUP_COLLECTIONS.mappings}:userId,repId`,
  `${AGENCY_SETUP_COLLECTIONS.auditEvents}:targetUserId,actorUserId,targetRepId`,
  `collectionGroup(activityRows):actingUserId,activityOwnerRepId`,
] as const;
const DELETABLE_SETUP_AUDIT_EVENTS = new Set([
  "USER_SETUP_CREATED", "USER_SETUP_UPDATED", "USER_DEACTIVATED", "USER_REACTIVATED",
  "ROLE_CHANGED", "REP_PROFILE_CREATED", "REP_PROFILE_CHANGED", "REP_LIFECYCLE_ACTIVATED",
  "PROVIDER_LINKED", "ACCESS_ACTIVATED",
  "ONBOARDING_ACTIVATION_AUTHORIZATION_ISSUED",
  "ONBOARDING_ACTIVATION_AUTHORIZATION_INVALIDATED",
  "ONBOARDING_ACTIVATION_AUTHORIZATION_CONSUMED",
]);

export type DeletionBlocker =
  | "SELF_DELETION_NOT_ALLOWED"
  | "LAST_ACTIVE_ADMIN"
  | "OPERATIONAL_HISTORY"
  | "ACTOR_HISTORY"
  | "SHARED_REP"
  | "SETUP_DEPENDENCY_CONFLICT"
  | "BOOTSTRAP_IDENTITY"
  | "UNREADABLE_HISTORY";

export type DeletionFailureReason =
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "PROOF_UNAVAILABLE"
  | "DELETE_BLOCKED"
  | "PREVIEW_INVALID"
  | "PREVIEW_STALE";

export class AgencySetupDeletionError extends Error {
  constructor(readonly reason: DeletionFailureReason, readonly blockers: readonly DeletionBlocker[] = []) {
    super(reason);
  }
}

export type AgencySetupDeletionPreview = {
  userId: string;
  displayName: string;
  setupVersion: number;
  eligible: boolean;
  blockingReasons: DeletionBlocker[];
  effects: string[];
  previewRef?: string;
};

export type AgencySetupDeleteInput = {
  userId: string;
  setupVersion: number;
  previewRef: string;
  confirmUserId: string;
  confirmation: "DELETE";
};

type PreviewSeal = {
  agencyId: string;
  actorUserId: string;
  targetUserId: string;
  setupVersion: number;
  proofFingerprint: string;
  issuedAtMs: number;
  nonce: string;
};

type Proof = {
  target: AgencySetupUserRecord;
  blockers: DeletionBlocker[];
  fingerprint: string;
  auditRefs: DocumentReference[];
  saveReceiptRefs: DocumentReference[];
  targetRef: DocumentReference;
  assignmentRef: DocumentReference;
  reservationRef: DocumentReference;
  providerBindingRef?: DocumentReference;
  mappingRef?: DocumentReference;
  repRef?: DocumentReference;
  createRequestRef?: DocumentReference;
  emailCutoffRef: DocumentReference;
  providerCutoffRef?: DocumentReference;
  previousEmailCutoff: number;
  previousProviderCutoff: number;
};

function digest(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

export const AGENCY_SETUP_DELETION_PROOF_MANIFEST = Object.freeze({
  queryManifestVersion: COVERAGE_QUERY_MANIFEST_VERSION,
  rootManifestDigest: digest([...KNOWN_ROOT_COLLECTIONS].sort()),
  descendantManifestDigest: digest(DESCENDANT_MANIFEST),
  indexManifestDigest: digest(INDEX_MANIFEST),
});

function addBlocker(blockers: DeletionBlocker[], blocker: DeletionBlocker): void {
  if (!blockers.includes(blocker)) blockers.push(blocker);
}

function validCutoff(snapshot: DocumentSnapshot): number {
  if (!snapshot.exists) return 0;
  const value = snapshot.data()?.cutoffEpochSeconds;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
  return value;
}

function actualFirestoreIdentity(firestore: Firestore): { projectId: string; databaseId: string } {
  try {
    // Firestore 8.6 exposes databaseId and implements toJSON() with the
    // initialized client's projectId. The latter is documented publicly but
    // omitted from this installed version's TypeScript declaration.
    const serialized = (firestore as Firestore & { toJSON?: () => unknown }).toJSON?.();
    const projectId = serialized && typeof serialized === "object" && "projectId" in serialized
      ? serialized.projectId : undefined;
    const databaseId = firestore.databaseId;
    if (typeof projectId !== "string" || !projectId.trim() ||
      typeof databaseId !== "string" || !databaseId.trim()) {
      throw new Error("Firestore identity unavailable");
    }
    return { projectId, databaseId };
  } catch {
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
}

function verifiedCoverage(snapshot: DocumentSnapshot, firestore: Firestore): DocumentData {
  if (!snapshot.exists) throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  const data = snapshot.data();
  const actualIdentity = actualFirestoreIdentity(firestore);
  const releaseDigest = process.env.ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256;
  const deploymentProjectId = process.env.ZPE_AGENCY_SETUP_DELETION_PROJECT_ID;
  const deploymentDatabaseId = process.env.ZPE_AGENCY_SETUP_DELETION_DATABASE_ID;
  if (!data || Object.keys(data).sort().join(",") !==
      "databaseId,descendantManifestDigest,indexManifestDigest,projectId,queryManifestVersion,reportDigest,rootManifestDigest,schemaVersion,status,writerGeneration" ||
    data.status !== "VERIFIED" || data.schemaVersion !== 1 ||
    data.writerGeneration !== COVERAGE_WRITER_GENERATION ||
    data.queryManifestVersion !== AGENCY_SETUP_DELETION_PROOF_MANIFEST.queryManifestVersion ||
    typeof releaseDigest !== "string" || !/^[a-f0-9]{64}$/.test(releaseDigest) ||
    data.reportDigest !== releaseDigest ||
    typeof deploymentProjectId !== "string" || !deploymentProjectId.trim() ||
    typeof deploymentDatabaseId !== "string" || !deploymentDatabaseId.trim() ||
    data.projectId !== deploymentProjectId || data.databaseId !== deploymentDatabaseId ||
    data.projectId !== actualIdentity.projectId || data.databaseId !== actualIdentity.databaseId ||
    data.rootManifestDigest !== AGENCY_SETUP_DELETION_PROOF_MANIFEST.rootManifestDigest ||
    data.descendantManifestDigest !== AGENCY_SETUP_DELETION_PROOF_MANIFEST.descendantManifestDigest ||
    data.indexManifestDigest !== AGENCY_SETUP_DELETION_PROOF_MANIFEST.indexManifestDigest) {
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
  return data;
}

function matchingOne(
  docs: readonly QueryDocumentSnapshot[],
  id: string,
): boolean {
  return docs.length === 1 && docs[0].id === id;
}

function sealPreview(payload: PreviewSeal, sessionCookie: string): string {
  const key = createHash("sha256").update(sessionCookie).digest();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString("base64url");
}

function openPreview(reference: string, sessionCookie: string, nowMs: number): PreviewSeal {
  if (!reference || reference.length > 4096 || !sessionCookie) {
    throw new AgencySetupDeletionError("PREVIEW_INVALID");
  }
  try {
    const bytes = Buffer.from(reference, "base64url");
    if (bytes.length < 29) throw new Error("short preview");
    const key = createHash("sha256").update(sessionCookie).digest();
    const decipher = createDecipheriv("aes-256-gcm", key, bytes.subarray(0, 12));
    decipher.setAuthTag(bytes.subarray(12, 28));
    const payload = JSON.parse(Buffer.concat([
      decipher.update(bytes.subarray(28)), decipher.final(),
    ]).toString("utf8")) as Partial<PreviewSeal>;
    if (typeof payload.agencyId !== "string" || typeof payload.actorUserId !== "string" ||
      typeof payload.targetUserId !== "string" || !Number.isInteger(payload.setupVersion) ||
      typeof payload.proofFingerprint !== "string" || typeof payload.nonce !== "string" ||
      !Number.isInteger(payload.issuedAtMs) || payload.issuedAtMs! > nowMs) {
      throw new Error("invalid preview claims");
    }
    return payload as PreviewSeal;
  } catch {
    throw new AgencySetupDeletionError("PREVIEW_INVALID");
  }
}

async function boundedQuery(
  transaction: Transaction,
  query: Query<DocumentData>,
  budget: { count: number },
): Promise<QueryDocumentSnapshot[]> {
  try {
    const orderedQuery = query.orderBy(FieldPath.documentId());
    const docs: QueryDocumentSnapshot[] = [];
    const seenPaths = new Set<string>();
    let cursor: QueryDocumentSnapshot | undefined;
    for (;;) {
      const pageLimit = Math.min(PROOF_QUERY_PAGE_SIZE, PROOF_QUERY_DOCUMENT_LIMIT - budget.count + 1);
      const page = await transaction.get((cursor ? orderedQuery.startAfter(cursor) : orderedQuery)
        .limit(pageLimit));
      if (page.docs.length > pageLimit) {
        throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
      }
      for (const doc of page.docs) {
        if (seenPaths.has(doc.ref.path)) throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
        seenPaths.add(doc.ref.path);
      }
      budget.count += page.docs.length;
      if (budget.count > PROOF_QUERY_DOCUMENT_LIMIT) {
        throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
      }
      docs.push(...page.docs);
      if (page.docs.length < pageLimit) return docs;
      cursor = page.docs.at(-1);
    }
  } catch (error) {
    if (error instanceof AgencySetupDeletionError) throw error;
    // Missing collection-group indexes or incomplete provider reads cannot prove absence.
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
}

async function assertNoNestedCollections(refs: readonly (DocumentReference | undefined)[]): Promise<void> {
  try {
    const present = refs.filter((ref): ref is DocumentReference => Boolean(ref));
    for (let index = 0; index < present.length; index += HIERARCHY_READ_BATCH_SIZE) {
      const nested = await Promise.all(present.slice(index, index + HIERARCHY_READ_BATCH_SIZE)
        .map((ref) => ref.listCollections()));
      if (nested.some((collections) => collections.length !== 0)) {
        throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
      }
    }
  } catch {
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
}

async function hasTargetActivityDescendants(firestore: Firestore, repId: string): Promise<boolean> {
  try {
    const root = firestore.collection(ACTIVITY_ROOT).doc(repId);
    const children = await root.listCollections();
    if (children.some((child) => child.id !== "activityRows")) {
      throw new Error("unknown target Activity descendant");
    }
    const rows = root.collection("activityRows");
    // A real row is enough to block, so do not materialize all of its peers.
    if ((await rows.limit(1).get()).docs.length !== 0) return true;
    // listDocuments also sees a missing row parent whose trace survived deletion.
    // The Admin SDK has no page-size argument here, so first use the bounded
    // concrete-row probe above and reject an oversized target-owned listing.
    // Certified Activity writers share the target user/Rep transaction fence;
    // this hierarchy listing itself is outside the final Firestore transaction.
    const possibleOrphanRows = await rows.listDocuments();
    if (possibleOrphanRows.length > PROOF_QUERY_DOCUMENT_LIMIT) {
      throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
    }
    return possibleOrphanRows.length !== 0;
  } catch {
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
}

export class FirestoreAgencySetupDeletionService {
  constructor(
    private readonly firestore: Firestore = getFirebaseAdminFirestore(),
    private readonly now: () => number = Date.now,
  ) {}

  private async inventory(): Promise<string[]> {
    try {
      const collections = (await this.firestore.listCollections()).map((collection) => collection.id).sort();
      if (collections.some((name) => !KNOWN_ROOT_COLLECTIONS.has(name))) {
        throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
      }
      return collections;
    } catch {
      throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
    }
  }

  private async prove(
    transaction: Transaction,
    actor: AgencySetupActor,
    targetUserId: string,
    inventory: readonly string[],
  ): Promise<Proof> {
    await assertActorInTransaction(transaction, this.firestore, actor, DELETE_PERMISSIONS);
    const coverageRef = this.firestore.collection(DELETION_PROOF_COVERAGE).doc(COVERAGE_DOCUMENT_ID);
    const coverage = verifiedCoverage(await transaction.get(coverageRef), this.firestore);
    await assertNoNestedCollections([coverageRef]);
    const targetRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(targetUserId);
    const targetSnapshot = await transaction.get(targetRef);
    if (!targetSnapshot.exists) throw new AgencySetupDeletionError("NOT_FOUND");
    let target: AgencySetupUserRecord;
    try { target = parseUser(targetSnapshot); }
    catch { throw new AgencySetupDeletionError("PROOF_UNAVAILABLE"); }
    if (target.agencyId !== actor.agencyId) throw new AgencySetupDeletionError("NOT_FOUND");
    const blockers: DeletionBlocker[] = [];
    if (target.id === actor.userId) addBlocker(blockers, "SELF_DELETION_NOT_ALLOWED");
    if (targetSnapshot.data()?.repParticipationRecoveryRequired === true) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }
    if (targetSnapshot.data()?.hasOperationalActivity === true) addBlocker(blockers, "OPERATIONAL_HISTORY");
    else if (targetSnapshot.data()?.hasOperationalActivity !== undefined &&
      targetSnapshot.data()?.hasOperationalActivity !== false) addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    const userCompetitionHistory = competitionHistoryDeletionBlocker(targetSnapshot.data()?.hasCompetitionHistory);
    if (userCompetitionHistory) addBlocker(blockers, userCompetitionHistory);
    if (targetSnapshot.data()?.hasAdministrativeHistory === true) addBlocker(blockers, "ACTOR_HISTORY");
    else if (targetSnapshot.data()?.hasAdministrativeHistory !== undefined &&
      targetSnapshot.data()?.hasAdministrativeHistory !== false) addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    if (!Number.isInteger(targetSnapshot.data()?.setupVersion) || !target.approvedEmail ||
      canonicalizeApprovedEmail(target.approvedEmail) !== target.approvedEmail) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }

    const assignments = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments);
    const reservations = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations);
    const bindings = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings);
    const mappings = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings);
    const reps = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.reps);
    const users = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users);
    const createRequests = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.createRequests);
    const saveRequests = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.saveRequests);
    const assignmentRef = assignments.doc(target.id);
    const reservationRef = reservations.doc(reservationDocumentId(target.approvedEmail));
    const providerBindingRef = target.providerUid
      ? bindings.doc(providerBindingDocumentId(target.providerUid)) : undefined;
    const mappingRef = target.mappingId ? mappings.doc(target.mappingId) : undefined;
    const repRef = target.repId ? reps.doc(target.repId) : undefined;
    const performanceRoot = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(actor.agencyId);
    const performanceRefs = target.repId ? [performanceRoot.collection("performanceAssignments").doc(target.repId),
      performanceRoot.collection("performanceRepGoals").doc(target.repId)] : [];
    const emailCutoffRef = this.firestore.collection(DELETED_EMAIL_CUTOFFS)
      .doc(deletedEmailCutoffDocumentId(target.approvedEmail));
    const providerCutoffRef = target.providerUid
      ? this.firestore.collection(DELETED_PROVIDER_CUTOFFS)
        .doc(deletedProviderCutoffDocumentId(target.providerUid)) : undefined;
    const userTombstoneRef = this.firestore.collection(DELETED_USER_IDS).doc(target.id);
    const repTombstoneRef = repRef
      ? this.firestore.collection(DELETED_REP_IDS).doc(repRef.id) : undefined;
    const markerId = targetSnapshot.data()?.createRequestMarkerId;
    const createRequestRef = typeof markerId === "string" && markerId
      ? createRequests.doc(markerId) : undefined;
    await assertNoNestedCollections([
      targetRef, assignmentRef, reservationRef, providerBindingRef,
      mappingRef, repRef, createRequestRef, emailCutoffRef, providerCutoffRef,
      userTombstoneRef, repTombstoneRef, ...performanceRefs,
    ]);
    const performanceHistory = await Promise.all(performanceRefs.map((reference) => transaction.get(reference)));
    if (performanceHistory.some((snapshot) => snapshot.exists)) addBlocker(blockers, "OPERATIONAL_HISTORY");

    const [assignment, reservation, binding, mapping, rep, marker, emailCutoff, providerCutoff,
      userTombstone, repTombstone, bootstrap] = await Promise.all([
      transaction.get(assignmentRef), transaction.get(reservationRef),
      providerBindingRef ? transaction.get(providerBindingRef) : Promise.resolve(undefined),
      mappingRef ? transaction.get(mappingRef) : Promise.resolve(undefined),
      repRef ? transaction.get(repRef) : Promise.resolve(undefined),
      createRequestRef ? transaction.get(createRequestRef) : Promise.resolve(undefined),
      transaction.get(emailCutoffRef),
      providerCutoffRef ? transaction.get(providerCutoffRef) : Promise.resolve(undefined),
      transaction.get(userTombstoneRef),
      repTombstoneRef ? transaction.get(repTombstoneRef) : Promise.resolve(undefined),
      transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.bootstrapMarkers).doc(GLOBAL_BOOTSTRAP_MARKER_ID)),
    ]);
    if (bootstrap.exists && bootstrap.data()?.userId === target.id) addBlocker(blockers, "BOOTSTRAP_IDENTITY");
    if (userTombstone.exists || repTombstone?.exists) addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    const previousEmailCutoff = validCutoff(emailCutoff);
    const previousProviderCutoff = providerCutoff ? validCutoff(providerCutoff) : 0;
    const queryBudget = { count: 0 };
    // Serialize proof queries so a parallel page cannot overrun the per-target
    // budget before another query reports its own result.
    let queryTail: Promise<unknown> = Promise.resolve();
    const scopedQuery = (query: Query<DocumentData>) => {
      const result = queryTail.then(() => boundedQuery(transaction, query, queryBudget));
      queryTail = result;
      return result;
    };

    const [assignmentOwners, reservationOwners, reservationEmailOwners,
      bindingOwners, bindingProviderOwners, bindingEmailOwners, requestOwners, saveReceipts,
      authoredCreateRequests, authoredSaveRequests, deletionActorAudits,
      deletionTargetAudits, deletionRepAudits, deletionMappingAudits,
      priorDeletionTombstones, priorRepTombstones,
      approvedOwners, verifiedOwners, providerOwners, userMappings, repMappings,
      repUsers, authorizedRepUsers, mappingUsers, authorizedMappingUsers,
      authorizedUserIdUsers, authorizedEmailUsers,
      targetAudits, authoredAudits, repAudits, actorRows, ownerRows] = await Promise.all([
      scopedQuery(assignments.where("userId", "==", target.id)),
      scopedQuery(reservations.where("userId", "==", target.id)),
      scopedQuery(reservations.where("canonicalEmail", "==", target.approvedEmail)),
      scopedQuery(bindings.where("userId", "==", target.id)),
      target.providerUid ? scopedQuery(bindings.where("providerUid", "==", target.providerUid)) : Promise.resolve([]),
      scopedQuery(bindings.where("canonicalEmail", "==", target.approvedEmail)),
      scopedQuery(createRequests.where("userId", "==", target.id)),
      scopedQuery(saveRequests.where("userId", "==", target.id)),
      scopedQuery(createRequests.where("actorUserId", "==", target.id)),
      scopedQuery(saveRequests.where("actorUserId", "==", target.id)),
      scopedQuery(this.firestore.collection(DELETION_AUDIT_EVENTS).where("actorUserId", "==", target.id)),
      scopedQuery(this.firestore.collection(DELETION_AUDIT_EVENTS).where("targetUserId", "==", target.id)),
      target.repId ? scopedQuery(this.firestore.collection(DELETION_AUDIT_EVENTS).where("targetRepId", "==", target.repId)) : Promise.resolve([]),
      target.mappingId ? scopedQuery(this.firestore.collection(DELETION_AUDIT_EVENTS).where("targetMappingId", "==", target.mappingId)) : Promise.resolve([]),
      scopedQuery(this.firestore.collection(DELETED_USER_IDS).where("actorUserId", "==", target.id)),
      scopedQuery(this.firestore.collection(DELETED_REP_IDS).where("userId", "==", target.id)),
      scopedQuery(users.where("approvedEmail", "==", target.approvedEmail)),
      scopedQuery(users.where("verifiedEmail", "==", target.approvedEmail)),
      target.providerUid ? scopedQuery(users.where("providerUid", "==", target.providerUid)) : Promise.resolve([]),
      scopedQuery(mappings.where("userId", "==", target.id)),
      target.repId ? scopedQuery(mappings.where("repId", "==", target.repId)) : Promise.resolve([]),
      target.repId ? scopedQuery(users.where("repId", "==", target.repId)) : Promise.resolve([]),
      target.repId ? scopedQuery(users.where("activationAuthorization.repId", "==", target.repId)) : Promise.resolve([]),
      target.mappingId ? scopedQuery(users.where("mappingId", "==", target.mappingId)) : Promise.resolve([]),
      target.mappingId ? scopedQuery(users.where("activationAuthorization.mappingId", "==", target.mappingId)) : Promise.resolve([]),
      scopedQuery(users.where("activationAuthorization.userId", "==", target.id)),
      scopedQuery(users.where("activationAuthorization.approvedEmail", "==", target.approvedEmail)),
      scopedQuery(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.auditEvents).where("targetUserId", "==", target.id)),
      scopedQuery(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.auditEvents).where("actorUserId", "==", target.id)),
      target.repId ? scopedQuery(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.auditEvents).where("targetRepId", "==", target.repId)) : Promise.resolve([]),
      scopedQuery(this.firestore.collectionGroup("activityRows").where("actingUserId", "==", target.id)),
      target.repId ? scopedQuery(this.firestore.collectionGroup("activityRows").where("activityOwnerRepId", "==", target.repId)) : Promise.resolve([]),
    ]);
    const assignmentData = assignment.data();
    if (!assignment.exists || assignmentData?.userId !== target.id || assignmentData.agencyId !== target.agencyId ||
      assignmentData.roleId !== target.role || assignmentData.status !== "ACTIVE" ||
      !isCompatibleRoleTemplateVersion(assignmentData.templateVersion) ||
      !matchingOne(assignmentOwners, assignmentRef.id)) addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    const reservationData = reservation.data();
    if (!reservation.exists || reservationData?.userId !== target.id ||
      reservationData.agencyId !== target.agencyId || reservationData.canonicalEmail !== target.approvedEmail ||
      reservationData.status !== "RESERVED" || !matchingOne(reservationOwners, reservationRef.id) ||
      !matchingOne(reservationEmailOwners, reservationRef.id) ||
      !matchingOne(approvedOwners, target.id) ||
      verifiedOwners.some((candidate) => candidate.id !== target.id)) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }
    if (target.providerUid) {
      const bindingData = binding?.data();
      if (!binding?.exists || bindingData?.providerUid !== target.providerUid ||
        bindingData.userId !== target.id || bindingData.agencyId !== target.agencyId ||
        bindingData.canonicalEmail !== target.approvedEmail ||
        !matchingOne(bindingOwners, providerBindingRef!.id) ||
        !matchingOne(bindingProviderOwners, providerBindingRef!.id) ||
        !matchingOne(bindingEmailOwners, providerBindingRef!.id) ||
        !matchingOne(providerOwners, target.id) ||
        target.verifiedEmail !== target.approvedEmail || target.emailVerified !== true) {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      }
    } else if (bindingOwners.length || bindingProviderOwners.length || bindingEmailOwners.length ||
      providerOwners.length || target.verifiedEmail || target.emailVerified) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }
    if (createRequestRef) {
      const data = marker?.data();
      if (!marker?.exists || data?.userId !== target.id || data.agencyId !== target.agencyId ||
        !matchingOne(requestOwners, createRequestRef.id)) addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    } else if (requestOwners.length || markerId !== undefined) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }
    for (const receipt of saveReceipts) {
      const data = receipt.data();
      if (data.agencyId !== target.agencyId || data.userId !== target.id ||
        data.removedAt || !Number.isInteger(data.baseVersion) ||
        !Number.isInteger(data.resultVersion) || typeof data.fingerprint !== "string") {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      }
    }
    await assertNoNestedCollections(saveReceipts.map((receipt) => receipt.ref));
    if (authoredCreateRequests.some((request) => request.data().userId !== target.id) ||
      authoredSaveRequests.some((request) => request.data().userId !== target.id) ||
      deletionActorAudits.length ||
      priorDeletionTombstones.length || priorRepTombstones.length) {
      addBlocker(blockers, "ACTOR_HISTORY");
    }
    if (deletionTargetAudits.length || deletionRepAudits.length || deletionMappingAudits.length) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }

    if (authorizedUserIdUsers.some((candidate) => candidate.id !== target.id) ||
      authorizedEmailUsers.some((candidate) => candidate.id !== target.id)) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }
    if (Boolean(target.repId) !== Boolean(target.mappingId) ||
      ((target.role === "REP" || target.repParticipation === true) && !target.repId)) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }
    const authorization = target.activationAuthorization;
    if (authorization) {
      if (target.role !== "REP" && target.role !== "ADMIN" && target.role !== "MANAGER") {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      } else {
        // A consumed authorization can describe an earlier setup version. The
        // current pending one must match the current version exactly.
        const authorizationVersion = authorization.consumedAt
          ? authorization.setupVersion : target.setupVersion;
        if (!target.repId || !target.mappingId || !Number.isInteger(authorizationVersion) ||
          authorizationVersion < 1 || authorizationVersion > target.setupVersion ||
          !activationAuthorizationMatches({ ...authorization, consumedAt: undefined }, {
            authorizationId: activationAuthorizationId(target.id, authorizationVersion),
            agencyId: target.agencyId, approvedEmail: target.approvedEmail,
            mappingId: target.mappingId, repId: target.repId, role: target.role,
            ...(target.role !== "REP" ? { repParticipation: true } : {}),
            setupVersion: authorizationVersion, userId: target.id,
          })) {
          addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
        }
      }
    }
    if (target.repId && target.mappingId) {
      const repData = rep?.data();
      const mappingData = mapping?.data();
      if (!rep?.exists || repData?.agencyId !== target.agencyId ||
        !["OPERATIONAL", "TEST"].includes(repData.operationalStatus) ||
        !["PENDING", "ACTIVE", "INACTIVE", "ARCHIVED", "TEST"].includes(repData.lifecycleStatus) ||
        !mapping?.exists ||
        mappingData?.agencyId !== target.agencyId || mappingData.userId !== target.id ||
        mappingData.repId !== target.repId || mappingData.primary !== true ||
        !((mappingData.status === "ACTIVE" && mappingData.active === true) ||
          (mappingData.status === "INACTIVE" && mappingData.active === false)) ||
        !matchingOne(userMappings, target.mappingId) || !matchingOne(repMappings, target.mappingId) ||
        !matchingOne(repUsers, target.id) || !matchingOne(mappingUsers, target.id) ||
        authorizedRepUsers.some((candidate) => candidate.id !== target.id) ||
        authorizedMappingUsers.some((candidate) => candidate.id !== target.id)) {
        addBlocker(blockers, "SHARED_REP");
      }
      if (repData?.hasOperationalActivity === true) addBlocker(blockers, "OPERATIONAL_HISTORY");
      else if (repData?.hasOperationalActivity !== undefined && repData?.hasOperationalActivity !== false) {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      }
      const repCompetitionHistory = competitionHistoryDeletionBlocker(repData?.hasCompetitionHistory);
      if (repCompetitionHistory) addBlocker(blockers, repCompetitionHistory);
    } else if (userMappings.length || mappingUsers.length || authorizedMappingUsers.length) {
      addBlocker(blockers, "SHARED_REP");
    }

    const auditRefs: DocumentReference[] = [];
    for (const audit of targetAudits) {
      const data = audit.data();
      if (data.targetRepId && data.targetRepId !== target.repId) addBlocker(blockers, "SHARED_REP");
      if (data.agencyId !== target.agencyId || data.targetUserId !== target.id ||
        data.eventId !== audit.id || data.outcome !== "SUCCESS" ||
        !DELETABLE_SETUP_AUDIT_EVENTS.has(data.eventType) ||
        !(data.occurredAt instanceof Timestamp) ||
        !Number.isFinite(data.occurredAt.toMillis()) ||
        typeof data.actorUserId !== "string" || !data.actorUserId ||
        !((data.actorType === "SYSTEM" && data.actorUserId === "SYSTEM") ||
          (data.actorType === "ADMIN" && data.actorUserId !== "SYSTEM"))) {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      } else {
        auditRefs.push(audit.ref);
      }
    }
    // The earlier prepared-user writer emitted a v1 create audit before request
    // markers existed; each later Save emitted one update audit for the next
    // setup version. A new marker cannot retroactively prove an older lineage.
    const updateAuditsByVersion = new Map<number, number>();
    let creationAudits = 0;
    for (const audit of targetAudits) {
      const data = audit.data();
      if (!Number.isInteger(data.setupVersion) || data.setupVersion < 1 ||
        data.setupVersion > target.setupVersion) {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      }
      if (data.eventType === "USER_SETUP_CREATED") {
        creationAudits += 1;
        if (data.setupVersion !== 1) addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      } else if (data.eventType === "USER_SETUP_UPDATED") {
        updateAuditsByVersion.set(data.setupVersion,
          (updateAuditsByVersion.get(data.setupVersion) ?? 0) + 1);
      }
    }
    if (creationAudits !== 1 || target.setupVersion < 1 ||
      target.setupVersion > PROOF_QUERY_DOCUMENT_LIMIT || updateAuditsByVersion.has(1)) {
      addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    }
    for (let version = 2; version <= Math.min(target.setupVersion, PROOF_QUERY_DOCUMENT_LIMIT); version++) {
      if (updateAuditsByVersion.get(version) !== 1) {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      }
    }
    if (authoredAudits.some((audit) => audit.data().targetUserId !== target.id)) {
      addBlocker(blockers, "ACTOR_HISTORY");
    }
    if (repAudits.some((audit) => audit.data().targetUserId !== target.id)) {
      addBlocker(blockers, "SHARED_REP");
    }
    // Firestore does not remove subcollections when their parent document is deleted.
    // Every setup audit selected for deletion must therefore have no descendants.
    await assertNoNestedCollections(auditRefs);
    if (actorRows.length || ownerRows.length) addBlocker(blockers, "OPERATIONAL_HISTORY");
    if (target.repId) {
      const activityRoot = await transaction.get(this.firestore.collection(ACTIVITY_ROOT).doc(target.repId));
      // The registered Activity writer leaves its Rep parent document absent.
      if (activityRoot.exists) addBlocker(blockers, "UNREADABLE_HISTORY");
      if (await hasTargetActivityDescendants(this.firestore, target.repId)) {
        addBlocker(blockers, "OPERATIONAL_HISTORY");
      }
    }
    // A separately verified active ADMIN is the actor. Self-deletion remains forbidden.
    if (target.role === "ADMIN" && target.providerUid && target.id === actor.userId) {
      addBlocker(blockers, "LAST_ACTIVE_ADMIN");
    }
    const fingerprint = digest({
      inventory, coverage, target: targetSnapshot.data(), assignment: assignmentData,
      reservation: reservationData, binding: binding?.data(), mapping: mapping?.data(),
      rep: rep?.data(), marker: marker?.data(), emailCutoff: emailCutoff.data(),
      providerCutoff: providerCutoff?.data(),
      audit: targetAudits.map((audit) => ({ path: audit.ref.path, data: audit.data() })),
      saveReceipts: saveReceipts.map((receipt) => ({ path: receipt.ref.path, data: receipt.data() })),
      authoredCreateRequests: authoredCreateRequests.map((request) => request.ref.path),
      authoredSaveRequests: authoredSaveRequests.map((request) => request.ref.path),
      authoredAudits: authoredAudits.map((audit) => audit.ref.path),
      repAudits: repAudits.map((audit) => audit.ref.path),
      deletionActorAudits: deletionActorAudits.map((event) => event.ref.path),
      deletionTargetAudits: deletionTargetAudits.map((event) => event.ref.path),
      deletionRepAudits: deletionRepAudits.map((event) => event.ref.path),
      deletionMappingAudits: deletionMappingAudits.map((event) => event.ref.path),
      actorRows: actorRows.map((row) => row.ref.path),
      ownerRows: ownerRows.map((row) => row.ref.path),
      blockers,
    });
    return {
      target, blockers, fingerprint, auditRefs,
      saveReceiptRefs: saveReceipts.map((receipt) => receipt.ref),
      targetRef, assignmentRef, reservationRef,
      providerBindingRef, mappingRef, repRef, createRequestRef, emailCutoffRef,
      providerCutoffRef, previousEmailCutoff, previousProviderCutoff,
    };
  }

  async preview(actor: AgencySetupActor, userId: string, sessionCookie: string): Promise<AgencySetupDeletionPreview> {
    if (!userId.trim() || !sessionCookie) throw new AgencySetupDeletionError("PREVIEW_INVALID");
    const inventory = await this.inventory();
    let proof: Proof;
    try {
      proof = await this.firestore.runTransaction((transaction) => this.prove(transaction, actor, userId, inventory));
    } catch (error) {
      if (error instanceof AgencySetupDeletionError) throw error;
      if (error instanceof AgencySetupError) {
        throw new AgencySetupDeletionError(error.reason === "FORBIDDEN" ? "FORBIDDEN" : "PROOF_UNAVAILABLE");
      }
      throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
    }
    const eligible = proof.blockers.length === 0;
    return {
      userId: proof.target.id,
      displayName: proof.target.displayName,
      setupVersion: proof.target.setupVersion,
      eligible,
      blockingReasons: proof.blockers,
      effects: [
        "Remove this user from ZPE setup and release the approved email for a new setup.",
        ...(proof.target.repId ? ["Remove the exclusive Rep profile and mapping if the final check still proves no history."] : []),
        "Keep the Google account untouched. Existing sign-in must be renewed before a new ZPE setup can be linked.",
        "This ZPE removal cannot be undone; the user and Rep IDs cannot be reused.",
      ],
      ...(eligible ? {
        previewRef: sealPreview({
          agencyId: actor.agencyId, actorUserId: actor.userId, targetUserId: proof.target.id,
          setupVersion: proof.target.setupVersion, proofFingerprint: proof.fingerprint,
          issuedAtMs: this.now(), nonce: randomBytes(16).toString("hex"),
        }, sessionCookie),
      } : {}),
    };
  }

  async delete(
    actor: AgencySetupActor,
    input: AgencySetupDeleteInput,
    sessionCookie: string,
  ): Promise<{ deletedUserId: string; replayed: boolean }> {
    if (!input.userId.trim() || input.confirmUserId !== input.userId ||
      input.confirmation !== "DELETE" || !Number.isInteger(input.setupVersion) || input.setupVersion < 0) {
      throw new AgencySetupDeletionError("PREVIEW_INVALID");
    }
    try {
      return await this.firestore.runTransaction(async (transaction) => {
        await assertActorInTransaction(transaction, this.firestore, actor, DELETE_PERMISSIONS);
        const tombstoneRef = this.firestore.collection(DELETED_USER_IDS).doc(input.userId);
        const tombstone = await transaction.get(tombstoneRef);
        if (tombstone.exists) {
          const data = tombstone.data();
          if (data?.agencyId === actor.agencyId && data.actorUserId === actor.userId &&
            data.previewDigest === digest(input.previewRef) && data.setupVersion === input.setupVersion) {
            return { deletedUserId: input.userId, replayed: true };
          }
          throw new AgencySetupDeletionError("NOT_FOUND");
        }
        const seal = openPreview(input.previewRef, sessionCookie, this.now());
        if (seal.actorUserId !== actor.userId || seal.agencyId !== actor.agencyId ||
          seal.targetUserId !== input.userId || seal.setupVersion !== input.setupVersion) {
          throw new AgencySetupDeletionError("PREVIEW_INVALID");
        }
        if (this.now() - seal.issuedAtMs > PREVIEW_LIFETIME_MS) {
          throw new AgencySetupDeletionError("PREVIEW_INVALID");
        }
        const inventory = await this.inventory();
        const proof = await this.prove(transaction, actor, input.userId, inventory);
        if (proof.blockers.length) throw new AgencySetupDeletionError("DELETE_BLOCKED", proof.blockers);
        if (proof.target.setupVersion !== input.setupVersion || proof.fingerprint !== seal.proofFingerprint) {
          throw new AgencySetupDeletionError("PREVIEW_STALE");
        }
        const timestamp = Timestamp.fromMillis(this.now());
        const cutoffEpochSeconds = Math.floor(this.now() / 1000);
        // All reads and absence proofs are complete before any write. Firestore retries
        // this entire callback if Activity, Save or first sign-in changes a read document.
        transaction.update(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId), {
          hasAdministrativeHistory: true,
        });
        transaction.delete(proof.targetRef);
        transaction.delete(proof.assignmentRef);
        transaction.delete(proof.reservationRef);
        if (proof.providerBindingRef) transaction.delete(proof.providerBindingRef);
        if (proof.mappingRef) transaction.delete(proof.mappingRef);
        if (proof.repRef) transaction.delete(proof.repRef);
        for (const reference of proof.auditRefs) transaction.delete(reference);
        if (proof.createRequestRef) {
          transaction.update(proof.createRequestRef, {
            removedAt: timestamp, removedByUserId: actor.userId,
          });
        }
        for (const reference of proof.saveReceiptRefs) {
          transaction.update(reference, { removedAt: timestamp });
        }
        transaction.set(proof.emailCutoffRef, {
          cutoffEpochSeconds: Math.max(cutoffEpochSeconds, proof.previousEmailCutoff),
          updatedAt: timestamp,
        });
        if (proof.providerCutoffRef) {
          transaction.set(proof.providerCutoffRef, {
            cutoffEpochSeconds: Math.max(cutoffEpochSeconds, proof.previousProviderCutoff),
            updatedAt: timestamp,
          });
        }
        transaction.create(tombstoneRef, {
          actorUserId: actor.userId, agencyId: actor.agencyId,
          deletedAt: timestamp, previewDigest: digest(input.previewRef),
          setupVersion: input.setupVersion, userId: input.userId,
        });
        if (proof.repRef) {
          transaction.create(this.firestore.collection(DELETED_REP_IDS).doc(proof.repRef.id), {
            agencyId: actor.agencyId, deletedAt: timestamp,
            repId: proof.repRef.id, userId: input.userId,
          });
        }
        transaction.create(this.firestore.collection(DELETION_AUDIT_EVENTS).doc(digest(input.previewRef)), {
          actorUserId: actor.userId, agencyId: actor.agencyId, action: "NO_HISTORY_ZPE_USER_DELETED",
          occurredAt: timestamp, targetUserId: input.userId,
          targetRepId: proof.repRef?.id ?? null, eligibility: "NO_OPERATIONAL_HISTORY",
          setupVersion: input.setupVersion,
          authCutoffEpochSeconds: cutoffEpochSeconds,
        });
        return { deletedUserId: input.userId, replayed: false };
      });
    } catch (error) {
      if (error instanceof AgencySetupDeletionError) throw error;
      if (error instanceof AgencySetupError) {
        throw new AgencySetupDeletionError(error.reason === "FORBIDDEN" ? "FORBIDDEN" : "PROOF_UNAVAILABLE");
      }
      throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
    }
  }
}

export function createFirestoreAgencySetupDeletionService(
  firestore: Firestore = getFirebaseAdminFirestore(),
): FirestoreAgencySetupDeletionService {
  return new FirestoreAgencySetupDeletionService(firestore);
}
