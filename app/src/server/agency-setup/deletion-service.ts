import "server-only";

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
  LOCKED_ROLE_TEMPLATE_VERSION,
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
// These are safety ceilings, not truncation points. Every relevant query and
// known hierarchy must be exhausted; exceeding either budget denies deletion.
const PROOF_QUERY_DOCUMENT_LIMIT = 5_000;
const PROOF_HIERARCHY_REFERENCE_LIMIT = 5_000;
const PROOF_QUERY_PAGE_SIZE = 200;
const HIERARCHY_READ_BATCH_SIZE = 32;
const PREVIEW_LIFETIME_MS = 5 * 60 * 1000;
const DELETE_PERMISSIONS = [
  "MANAGE_USERS", "VIEW_GOOGLE_ACCOUNT_LINK", "MANAGE_GOOGLE_ACCOUNT_LINK",
  "VIEW_REP_LIST", "VIEW_REP_PROFILE", "VIEW_REP_SETUP",
] as const;

const KNOWN_ROOT_COLLECTIONS = new Set<string>([
  ...Object.values(AGENCY_SETUP_COLLECTIONS), ACTIVITY_ROOT,
  DELETED_EMAIL_CUTOFFS, DELETED_PROVIDER_CUTOFFS, DELETED_REP_IDS,
  DELETED_USER_IDS, DELETION_AUDIT_EVENTS,
]);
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
      const page = await transaction.get((cursor ? orderedQuery.startAfter(cursor) : orderedQuery)
        .limit(PROOF_QUERY_PAGE_SIZE));
      if (page.docs.length > PROOF_QUERY_PAGE_SIZE) {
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
      if (page.docs.length < PROOF_QUERY_PAGE_SIZE) return docs;
      cursor = page.docs.at(-1);
    }
  } catch (error) {
    if (error instanceof AgencySetupDeletionError) throw error;
    // Missing collection-group indexes or incomplete provider reads cannot prove absence.
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
}

function activityReference(
  stored: DocumentData,
  nestedField: "rowJson" | "traceJson",
): { actorUserId?: string; ownerRepId?: string } | undefined {
  if (typeof stored[nestedField] !== "string") return undefined;
  try {
    const item = JSON.parse(stored[nestedField]);
    const actorUserId = nestedField === "rowJson"
      ? item?.actingUser?.userId : item?.actor?.userId;
    const ownerRepId = nestedField === "rowJson"
      ? item?.activityOwnerRep?.repId : item?.ownerRep?.repId;
    if (typeof actorUserId !== "string" || typeof ownerRepId !== "string") return undefined;
    return { actorUserId, ownerRepId };
  } catch { return undefined; }
}

function referencesTarget(value: unknown, target: AgencySetupUserRecord): boolean {
  const serialized = JSON.stringify(value);
  if (typeof serialized !== "string") return false;
  return Boolean(
    (target.providerUid && serialized.includes(target.providerUid)) ||
    (target.approvedEmail && serialized.includes(target.approvedEmail)) ||
    serialized.includes(target.id) ||
    (target.mappingId && serialized.includes(target.mappingId)) ||
    (target.repId && serialized.includes(target.repId)),
  );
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

async function forEachHierarchyBatch<T>(
  items: readonly T[],
  inspect: (item: T) => Promise<void>,
): Promise<void> {
  for (let index = 0; index < items.length; index += HIERARCHY_READ_BATCH_SIZE) {
    await Promise.all(items.slice(index, index + HIERARCHY_READ_BATCH_SIZE).map(inspect));
  }
}

function countHierarchyReferences(budget: { count: number }, count: number): void {
  budget.count += count;
  if (budget.count > PROOF_HIERARCHY_REFERENCE_LIMIT) {
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
}

async function assertActivityHierarchy(
  firestore: Firestore,
  budget: { count: number },
  targetRepId?: string,
): Promise<void> {
  try {
    const activity = firestore.collection(ACTIVITY_ROOT);
    // listDocuments includes missing parent documents with live subcollections.
    const listedRoots = await activity.listDocuments();
    countHierarchyReferences(budget, listedRoots.length);
    const roots = new Map(listedRoots.map((ref) => [ref.path, ref]));
    if (targetRepId) {
      const targetRoot = activity.doc(targetRepId);
      if (!roots.has(targetRoot.path)) countHierarchyReferences(budget, 1);
      roots.set(targetRoot.path, targetRoot);
    }
    await forEachHierarchyBatch([...roots.values()], async (root) => {
      const children = await root.listCollections();
      if (children.some((child) => child.id !== "activityRows")) {
        throw new Error("unknown Activity root descendant");
      }
      const rowRefs = await root.collection("activityRows").listDocuments();
      countHierarchyReferences(budget, rowRefs.length);
      await forEachHierarchyBatch(rowRefs, async (row) => {
        const rowChildren = await row.listCollections();
        if (rowChildren.some((child) => child.id !== "activityTrace")) {
          throw new Error("unknown Activity row descendant");
        }
        const traceRefs = await row.collection("activityTrace").listDocuments();
        countHierarchyReferences(budget, traceRefs.length);
        await assertNoNestedCollections(traceRefs);
      });
    });
  } catch {
    // This enumeration is outside the transaction. Known writers are fenced by
    // transactional user/Rep markers; an unregistered writer cannot be proven safe.
    throw new AgencySetupDeletionError("PROOF_UNAVAILABLE");
  }
}

async function assertKnownRootHierarchy(firestore: Firestore, targetRepId?: string): Promise<void> {
  try {
    // The known setup collections are flat. Traverse all of them, not just the
    // target's refs: an unrelated or missing parent can hide a target reference.
    const setupRoots = [...KNOWN_ROOT_COLLECTIONS].filter((name) => name !== ACTIVITY_ROOT);
    const budget = { count: 0 };
    for (const name of setupRoots) {
      // Firestore's public listDocuments API includes missing parents but does
      // not expose a page cursor. Reject an oversized complete result before
      // traversing it; never accept a prefix as proof of absence.
      const refs = await firestore.collection(name).listDocuments();
      countHierarchyReferences(budget, refs.length);
      await assertNoNestedCollections(refs);
    }
    await assertActivityHierarchy(firestore, budget, targetRepId);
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
    const emailCutoffRef = this.firestore.collection(DELETED_EMAIL_CUTOFFS)
      .doc(deletedEmailCutoffDocumentId(target.approvedEmail));
    const providerCutoffRef = target.providerUid
      ? this.firestore.collection(DELETED_PROVIDER_CUTOFFS)
        .doc(deletedProviderCutoffDocumentId(target.providerUid)) : undefined;
    const markerId = targetSnapshot.data()?.createRequestMarkerId;
    const createRequestRef = typeof markerId === "string" && markerId
      ? createRequests.doc(markerId) : undefined;
    await assertNoNestedCollections([
      targetRef, assignmentRef, reservationRef, providerBindingRef,
      mappingRef, repRef, createRequestRef,
    ]);

    const [assignment, reservation, binding, mapping, rep, marker, emailCutoff, providerCutoff,
      userTombstone, repTombstone, bootstrap] = await Promise.all([
      transaction.get(assignmentRef), transaction.get(reservationRef),
      providerBindingRef ? transaction.get(providerBindingRef) : Promise.resolve(undefined),
      mappingRef ? transaction.get(mappingRef) : Promise.resolve(undefined),
      repRef ? transaction.get(repRef) : Promise.resolve(undefined),
      createRequestRef ? transaction.get(createRequestRef) : Promise.resolve(undefined),
      transaction.get(emailCutoffRef),
      providerCutoffRef ? transaction.get(providerCutoffRef) : Promise.resolve(undefined),
      transaction.get(this.firestore.collection(DELETED_USER_IDS).doc(target.id)),
      repRef ? transaction.get(this.firestore.collection(DELETED_REP_IDS).doc(repRef.id)) : Promise.resolve(undefined),
      transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.bootstrapMarkers).doc(GLOBAL_BOOTSTRAP_MARKER_ID)),
    ]);
    if (bootstrap.exists && bootstrap.data()?.userId === target.id) addBlocker(blockers, "BOOTSTRAP_IDENTITY");
    if (userTombstone.exists || repTombstone?.exists) addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
    const previousEmailCutoff = validCutoff(emailCutoff);
    const previousProviderCutoff = providerCutoff ? validCutoff(providerCutoff) : 0;
    const queryBudget = { count: 0 };
    const scopedQuery = (query: Query<DocumentData>) => boundedQuery(transaction, query, queryBudget);

    const [assignmentOwners, reservationOwners, reservationEmailOwners,
      bindingOwners, bindingProviderOwners, bindingEmailOwners, requestOwners, saveReceipts,
      authoredCreateRequests, authoredSaveRequests, priorDeletionAudits, priorDeletionTombstones,
      priorRepTombstones,
      approvedOwners, verifiedOwners, providerOwners, userMappings, repMappings,
      repUsers, authorizedRepUsers, mappingUsers, authorizedMappingUsers,
      authorizedUserIdUsers, authorizedEmailUsers,
      audits, activityRoots, rows, traces] = await Promise.all([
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
      scopedQuery(this.firestore.collection(DELETION_AUDIT_EVENTS)),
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
      scopedQuery(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.auditEvents)),
      scopedQuery(this.firestore.collection(ACTIVITY_ROOT)),
      scopedQuery(this.firestore.collectionGroup("activityRows")),
      scopedQuery(this.firestore.collectionGroup("activityTrace")),
    ]);
    const assignmentData = assignment.data();
    if (!assignment.exists || assignmentData?.userId !== target.id || assignmentData.agencyId !== target.agencyId ||
      assignmentData.roleId !== target.role || assignmentData.status !== "ACTIVE" ||
      assignmentData.templateVersion !== LOCKED_ROLE_TEMPLATE_VERSION ||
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
    if (authoredCreateRequests.some((request) => request.data().userId !== target.id) ||
      authoredSaveRequests.some((request) => request.data().userId !== target.id) ||
      priorDeletionAudits.some((event) => event.data().actorUserId === target.id) ||
      priorDeletionTombstones.length || priorRepTombstones.length) {
      addBlocker(blockers, "ACTOR_HISTORY");
    }
    if (priorDeletionAudits.some((event) => referencesTarget(event.data(), target))) {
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
      if (target.role !== "REP" && target.role !== "ADMIN") {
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
            ...(target.role === "ADMIN" ? { repParticipation: true } : {}),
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
    } else if (userMappings.length || mappingUsers.length || authorizedMappingUsers.length) {
      addBlocker(blockers, "SHARED_REP");
    }

    const auditRefs: DocumentReference[] = [];
    for (const audit of audits) {
      const data = audit.data();
      if (data.targetUserId === target.id) {
        if (data.targetRepId && data.targetRepId !== target.repId) addBlocker(blockers, "SHARED_REP");
        if (data.agencyId !== target.agencyId || data.outcome !== "SUCCESS" ||
          !DELETABLE_SETUP_AUDIT_EVENTS.has(data.eventType)) {
          addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
        } else {
          auditRefs.push(audit.ref);
        }
      } else if (data.actorUserId === target.id) {
        addBlocker(blockers, "ACTOR_HISTORY");
      } else if (referencesTarget(data, target)) {
        addBlocker(blockers, "SETUP_DEPENDENCY_CONFLICT");
      }
    }
    // Firestore does not remove subcollections when their parent document is deleted.
    // Every setup audit selected for deletion must therefore have no descendants.
    await assertNoNestedCollections(auditRefs);
    await assertKnownRootHierarchy(this.firestore, target.repId);
    // The current Activity writer leaves the Rep parent document absent. An
    // existing parent document has an unclassified schema and may hold history.
    if (activityRoots.length) addBlocker(blockers, "UNREADABLE_HISTORY");
    for (const row of rows) {
      const data = row.data();
      const references = activityReference(data, "rowJson");
      if (!references) addBlocker(blockers, "UNREADABLE_HISTORY");
      else if (references.actorUserId === target.id ||
        (target.repId && row.ref.path.startsWith(`${ACTIVITY_ROOT}/${target.repId}/`)) ||
        (target.repId && references.ownerRepId === target.repId) ||
        data.actingUserId === target.id || (target.repId && data.activityOwnerRepId === target.repId)) {
        addBlocker(blockers, "OPERATIONAL_HISTORY");
      }
    }
    for (const trace of traces) {
      const references = activityReference(trace.data(), "traceJson");
      if (!references) addBlocker(blockers, "UNREADABLE_HISTORY");
      else if (references.actorUserId === target.id ||
        (target.repId && trace.ref.path.startsWith(`${ACTIVITY_ROOT}/${target.repId}/`)) ||
        (target.repId && references.ownerRepId === target.repId)) {
        addBlocker(blockers, "OPERATIONAL_HISTORY");
      }
    }
    // A separately verified active ADMIN is the actor. Self-deletion remains forbidden.
    if (target.role === "ADMIN" && target.providerUid && target.id === actor.userId) {
      addBlocker(blockers, "LAST_ACTIVE_ADMIN");
    }
    const fingerprint = digest({
      inventory, target: targetSnapshot.data(), assignment: assignmentData,
      reservation: reservationData, binding: binding?.data(), mapping: mapping?.data(),
      rep: rep?.data(), marker: marker?.data(), emailCutoff: emailCutoff.data(),
      providerCutoff: providerCutoff?.data(),
      audit: audits.map((audit) => ({ path: audit.ref.path, data: audit.data() })),
      saveReceipts: saveReceipts.map((receipt) => ({ path: receipt.ref.path, data: receipt.data() })),
      authoredCreateRequests: authoredCreateRequests.map((request) => request.ref.path),
      authoredSaveRequests: authoredSaveRequests.map((request) => request.ref.path),
      priorDeletionAudits: priorDeletionAudits.map((event) => ({ path: event.ref.path, data: event.data() })),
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
