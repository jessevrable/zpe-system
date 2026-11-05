import "server-only";
import { appendCompetitionJournal } from "../competition/journal";
import { createHash } from "node:crypto";
import { hasRepParticipation } from "../../auth/rep-participation";
import { PersonGoalsSaveError, preparePersonGoalsSave, readPersonGoalsSaveState, validPersonGoalsInput, type PersonGoalsSaveState } from "./person-goals-save";
import { agencyMonth, performancePositionsVersion } from "./performance-domain";

import {
  FieldValue,
  Timestamp,
  type DocumentData,
  type DocumentReference,
  type DocumentSnapshot,
  type Firestore,
  type Transaction,
} from "firebase-admin/firestore";
import { createFirestoreOperationalIdentityStore } from "../auth/firestore-identity-store";
import { resolveBaseOperationalIdentity } from "../auth/operational-identity";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import {
  DELETED_EMAIL_CUTOFFS,
  DELETED_PROVIDER_CUTOFFS,
  DELETED_REP_IDS,
  DELETED_USER_IDS,
  deletedEmailCutoffDocumentId,
  deletedProviderCutoffDocumentId,
} from "./deletion-guard";
import {
  AGENCY_SETUP_COLLECTIONS,
  ADMIN_TEMPLATE_UPGRADE_CONFIRMATION,
  ADMIN_TEMPLATE_UPGRADE_GRANTS,
  LEGACY_ROLE_TEMPLATE_VERSION,
  LOCKED_ROLE_TEMPLATES,
  LOCKED_ROLE_TEMPLATE_VERSION,
  activationAuthorizationId,
  activationAuthorizationMatches,
  canonicalizeApprovedEmail,
  createRequestDocumentId,
  hasConflictingLegacyEmailOwner,
  isEffectiveLinkedAdmin,
  isCompatibleRoleTemplateVersion,
  isAgencySetupAccessSetting,
  isAgencySetupRole,
  isCreateRequestId,
  isIsoCalendarDate,
  mappingDocumentId,
  providerBindingDocumentId,
  reservationDocumentId,
  roleHasPermissions,
  saveRequestDocumentId,
  summarizeAgencySetupUsers,
  templateUpgradeRequestDocumentId,
  toAgencySetupUserDto,
  validateCreateInput,
  validateSaveInput,
  type AgencySetupActivationAuthorization,
  type AgencySetupCreateInput,
  type AgencySetupFieldErrors,
  type AgencySetupPermission,
  type AgencySetupRepProfileRecord,
  type AgencySetupSaveInput,
  type AgencySetupUserDto,
  type AgencySetupUserRecord,
  type AdminTemplateUpgradeInput,
} from "./domain";

export type AgencySetupActor = {
  agencyId: string;
  authTimeSeconds?: number;
  providerUid: string;
  userId: string;
};

export type FirstSignInIdentity = {
  authTimeSeconds?: number;
  emailVerified: boolean;
  providerUid: string;
  signInProvider?: string;
  verifiedEmail?: string;
};

export type FirstSignInLinkResult =
  | "LINKED"
  | "ALREADY_BOUND"
  | "NO_PREPARED_MATCH"
  | "INACTIVE"
  | "NOT_READY"
  | "SESSION_TOO_OLD";

export type AgencySetupErrorReason =
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "VALIDATION_FAILED"
  | "VERSION_CONFLICT"
  | "EMAIL_ALREADY_ASSIGNED"
  | "LINKED_EMAIL_CHANGE_NOT_ALLOWED"
  | "PROVIDER_ALREADY_CONNECTED"
  | "LAST_ACTIVE_ADMIN"
  | "REP_LIFECYCLE_NOT_ELIGIBLE"
  | "REP_SETUP_CONFLICT"
  | "SETUP_INTEGRITY_CONFLICT"
  | "FIRST_SIGN_IN_CONFLICT"
  | "CREATE_REQUEST_CONFLICT"
  | "CREATE_ALREADY_REMOVED"
  | "SAVE_REQUEST_CONFLICT"
  | "SAVE_ALREADY_REMOVED"
  | "TEMPLATE_UPGRADE_REQUEST_CONFLICT"
  | "SESSION_PREDATES_ACCOUNT_RECREATION";

export class AgencySetupError extends Error {
  constructor(
    readonly reason: AgencySetupErrorReason,
    readonly fieldErrors?: AgencySetupFieldErrors,
  ) {
    super(reason);
  }
}

export type AgencySetupSaveResult = AgencySetupUserDto & { personGoals?: PersonGoalsSaveState; saveSuperseded?: boolean };

export interface AgencySetupService {
  resolveActor(providerUid: string): Promise<AgencySetupActor>;
  list(actor: AgencySetupActor): Promise<{
    adminTemplateUpgrade: { fromVersion: 1; toVersion: 2; grants: typeof ADMIN_TEMPLATE_UPGRADE_GRANTS };
    roles: (typeof LOCKED_ROLE_TEMPLATES)[keyof typeof LOCKED_ROLE_TEMPLATES][];
    summary: ReturnType<typeof summarizeAgencySetupUsers>;
    users: AgencySetupUserDto[];
  }>;
  create(actor: AgencySetupActor, input: AgencySetupCreateInput): Promise<AgencySetupUserDto>;
  save(actor: AgencySetupActor, input: AgencySetupSaveInput): Promise<AgencySetupSaveResult>;
  /** Deprecated command: authenticated historical receipts or a write-free current-state response. */
  upgradeAdminTemplate(actor: AgencySetupActor, input: AdminTemplateUpgradeInput): Promise<{
    changed: boolean; setupVersion: number; templateVersion: 1 | 2; userId: string;
  }>;
  bindFirstSignIn(identity: FirstSignInIdentity): Promise<FirstSignInLinkResult>;
}

const PAGE_PERMISSIONS = ["VIEW_ADMIN_TOOLS", "VIEW_AGENCY_SETUP", "VIEW_USERS", "VIEW_ROLES"] as const;
const CREATE_PERMISSIONS = [
  "MANAGE_USERS",
  "ASSIGN_ROLE_TO_USER",
  "MANAGE_GOOGLE_ACCOUNT_LINK",
] as const;
const SAVE_PERMISSIONS = [
  ...CREATE_PERMISSIONS,
  "VIEW_GOOGLE_ACCOUNT_LINK",
  "VIEW_REP_LIST",
  "VIEW_REP_PROFILE",
  "VIEW_REP_SETUP",
  "CREATE_REP",
  "EDIT_REP_DETAILS",
  "MANAGE_REP_STATUS",
] as const;
const TEMPLATE_UPGRADE_PERMISSIONS = [
  ...PAGE_PERMISSIONS, "MANAGE_USERS", "ASSIGN_ROLE_TO_USER",
] as const;

function requiredString(data: DocumentData, field: string): string {
  const value = data[field];
  if (typeof value !== "string" || !value.trim()) throw new AgencySetupError("NOT_FOUND");
  return value.trim();
}

function optionalString(data: DocumentData, field: string): string | undefined {
  const value = data[field];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function parseUser(snapshot: DocumentSnapshot): AgencySetupUserRecord {
  const data = snapshot.data();
  if (!snapshot.exists || !data) throw new AgencySetupError("NOT_FOUND");
  const role = data.role;
  if (!isAgencySetupRole(role)) throw new AgencySetupError("NOT_FOUND");
  if (!["ACTIVE", "INACTIVE"].includes(data.status)) {
    throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
  }
  if (!["OPERATIONAL", "TEST"].includes(data.operationalStatus)) {
    throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
  }
  const status = data.status as AgencySetupUserRecord["status"];
  const operationalStatus = data.operationalStatus as AgencySetupUserRecord["operationalStatus"];
  const accessSetting = isAgencySetupAccessSetting(data.accessSetting)
    ? data.accessSetting
    : status === "INACTIVE" ? "INACTIVE" : "READY_FOR_FIRST_SIGN_IN";
  const providerUid = optionalString(data, "providerUid");
  const approvedEmail = canonicalizeApprovedEmail(
    optionalString(data, "approvedEmail") ?? optionalString(data, "verifiedEmail") ?? "",
  );
  const setupIssue = [
    "GOOGLE_EMAIL_MISMATCH",
    "GOOGLE_ACCOUNT_CONFLICT",
    "EMAIL_RESERVATION_CONFLICT",
    "REP_SETUP_INCOMPLETE",
    "ROLE_ASSIGNMENT_CONFLICT",
    "REP_LIFECYCLE_CONFLICT",
    "REP_SETUP_CONFLICT",
  ].includes(data.setupIssue) ? data.setupIssue : undefined;

  return {
    id: snapshot.id,
    accessSetting,
    ...(data.activationAuthorization && typeof data.activationAuthorization === "object"
      ? { activationAuthorization: data.activationAuthorization as AgencySetupActivationAuthorization }
      : {}),
    agencyId: requiredString(data, "agencyId"),
    approvedEmail,
    displayName: requiredString(data, "displayName"),
    ...(optionalString(data, "hireDate") ? { hireDate: optionalString(data, "hireDate") } : {}),
    ...(["HE_HIM", "SHE_HER", "THEY_THEM"].includes(data.pronouns) ? { pronouns: data.pronouns } : {}),
    draft: typeof data.draft === "boolean" ? data.draft : !providerUid && !approvedEmail,
    ...(typeof data.emailVerified === "boolean" ? { emailVerified: data.emailVerified } : {}),
    ...(optionalString(data, "mappingId") ? { mappingId: optionalString(data, "mappingId") } : {}),
    operationalStatus,
    ...(providerUid ? { providerUid } : {}),
    ...(optionalString(data, "repId") ? { repId: optionalString(data, "repId") } : {}),
    role,
    repParticipation: data.repParticipation === true,
    repParticipationRecoveryRequired: data.repParticipationRecoveryRequired === true,
    ...(setupIssue ? { setupIssue } : {}),
    setupVersion: Number.isInteger(data.setupVersion) && data.setupVersion >= 0 ? data.setupVersion : 0,
    status,
    ...(optionalString(data, "verifiedEmail") ? { verifiedEmail: optionalString(data, "verifiedEmail") } : {}),
  };
}

function parseRep(snapshot: DocumentSnapshot): AgencySetupRepProfileRecord {
  const data = snapshot.data();
  if (!snapshot.exists || !data) throw new AgencySetupError("NOT_FOUND");
  const lifecycle = data.lifecycleStatus;
  if (!["PENDING", "ACTIVE", "INACTIVE", "ARCHIVED", "TEST"].includes(lifecycle)) {
    throw new AgencySetupError("NOT_FOUND");
  }
  if (!["OPERATIONAL", "TEST"].includes(data.operationalStatus)) {
    throw new AgencySetupError("REP_SETUP_CONFLICT");
  }
  return {
    id: snapshot.id,
    agencyId: requiredString(data, "agencyId"),
    displayName: requiredString(data, "displayName"),
    hireDate: optionalString(data, "hireDate") ?? "",
    lifecycleStatus: lifecycle,
    operationalStatus: data.operationalStatus,
  } as AgencySetupRepProfileRecord;
}

type IntegritySnapshot = Pick<DocumentSnapshot, "data" | "exists" | "id">;
type MappingQuerySnapshot = { docs: readonly IntegritySnapshot[] };

function activePrimaryMappingDocuments(
  snapshot: MappingQuerySnapshot | undefined,
): IntegritySnapshot[] {
  return snapshot?.docs.filter((document) => {
    const data = document.data();
    return data?.status === "ACTIVE" && data.active === true && data.primary === true;
  }) ?? [];
}

function hasExactRepMappingContext({
  mappingSnapshot,
  mappingsForRep,
  mappingsForUser,
  repSnapshot,
  user,
}: {
  mappingSnapshot: IntegritySnapshot | undefined;
  mappingsForRep: MappingQuerySnapshot | undefined;
  mappingsForUser: MappingQuerySnapshot | undefined;
  repSnapshot: IntegritySnapshot | undefined;
  user: AgencySetupUserRecord;
}): boolean {
  const activeForUser = activePrimaryMappingDocuments(mappingsForUser);
  const activeForRep = activePrimaryMappingDocuments(mappingsForRep);
  const mapping = mappingSnapshot?.data();
  const rep = repSnapshot?.data();

  return Boolean(
    user.repId &&
    user.mappingId &&
    repSnapshot?.exists &&
    repSnapshot.id === user.repId &&
    rep?.agencyId === user.agencyId &&
    mappingSnapshot?.exists &&
    mappingSnapshot.id === user.mappingId &&
    mapping?.agencyId === user.agencyId &&
    mapping.userId === user.id &&
    mapping.repId === user.repId &&
    mapping.status === "ACTIVE" &&
    mapping.active === true &&
    mapping.primary === true &&
    activeForUser.length === 1 &&
    activeForUser[0].id === user.mappingId &&
    activeForRep.length === 1 &&
    activeForRep[0].id === user.mappingId
  );
}

function hasExactInactiveRepMappingContext({
  mappingSnapshot,
  mappingsForRep,
  mappingsForUser,
  repSnapshot,
  user,
}: {
  mappingSnapshot: IntegritySnapshot | undefined;
  mappingsForRep: MappingQuerySnapshot | undefined;
  mappingsForUser: MappingQuerySnapshot | undefined;
  repSnapshot: IntegritySnapshot | undefined;
  user: AgencySetupUserRecord;
}): boolean {
  const mapping = mappingSnapshot?.data();
  const rep = repSnapshot?.data();

  return Boolean(
    user.repId &&
    user.mappingId &&
    repSnapshot?.exists &&
    repSnapshot.id === user.repId &&
    rep?.agencyId === user.agencyId &&
    mappingSnapshot?.exists &&
    mappingSnapshot.id === user.mappingId &&
    mapping?.agencyId === user.agencyId &&
    mapping.userId === user.id &&
    mapping.repId === user.repId &&
    mapping.status === "INACTIVE" &&
    mapping.active === false &&
    mapping.primary === true &&
    mappingsForUser?.docs.length === 1 &&
    mappingsForUser.docs[0].id === user.mappingId &&
    mappingsForRep?.docs.length === 1 &&
    mappingsForRep.docs[0].id === user.mappingId
  );
}

type ValidatedRepMappingContext = {
  currentMappingExists: boolean;
  currentRep?: AgencySetupRepProfileRecord;
  mappingRef: DocumentReference;
  repRef: DocumentReference;
};

async function resolveRepMappingContextForSave(
  transaction: Transaction,
  firestore: Firestore,
  user: AgencySetupUserRecord,
  target: Pick<AgencySetupSaveInput, "role" | "repParticipation">,
): Promise<ValidatedRepMappingContext | undefined> {
  if (user.repParticipationRecoveryRequired && hasRepParticipation(target)) throw new AgencySetupError("REP_SETUP_CONFLICT");
  const hasRepPointer = Boolean(user.repId);
  const hasMappingPointer = Boolean(user.mappingId);
  if (hasRepPointer !== hasMappingPointer) throw new AgencySetupError("REP_SETUP_CONFLICT");

  if (!hasRepPointer && !hasMappingPointer && !hasRepParticipation(user) && !hasRepParticipation(target)) {
    return undefined;
  }

  const mappings = firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings);
  const reps = firestore.collection(AGENCY_SETUP_COLLECTIONS.reps);

  if (!hasRepPointer || !hasMappingPointer) {
    const isInitialRepDraft = (user.role === "REP" && hasRepParticipation(target) && user.draft) ||
      ((target.role === "ADMIN" || target.role === "MANAGER") && target.repParticipation === true && !hasRepParticipation(user));
    if (!isInitialRepDraft) {
      if (hasRepParticipation(user) || hasRepParticipation(target)) {
        throw new AgencySetupError("REP_SETUP_CONFLICT");
      }
      return undefined;
    }

    const repRef = reps.doc();
    const mappingRef = mappings.doc(mappingDocumentId(user.id));
    const [repSnapshot, mappingSnapshot, mappingsForUser, mappingsForRep] = await Promise.all([
      transaction.get(repRef),
      transaction.get(mappingRef),
      transaction.get(mappings.where("userId", "==", user.id)),
      transaction.get(mappings.where("repId", "==", repRef.id)),
    ]);
    if (
      repSnapshot.exists ||
      mappingSnapshot.exists ||
      mappingsForUser.docs.length !== 0 ||
      mappingsForRep.docs.length !== 0
    ) {
      throw new AgencySetupError("REP_SETUP_CONFLICT");
    }
    return { currentMappingExists: false, mappingRef, repRef };
  }

  const repRef = reps.doc(user.repId!);
  const mappingRef = mappings.doc(user.mappingId!);
  const [repSnapshot, mappingSnapshot, mappingsForUser, mappingsForRep] = await Promise.all([
    transaction.get(repRef),
    transaction.get(mappingRef),
    transaction.get(mappings.where("userId", "==", user.id)),
    transaction.get(mappings.where("repId", "==", user.repId!)),
  ]);
  const context = { mappingSnapshot, mappingsForRep, mappingsForUser, repSnapshot, user };
  const hasRequiredRelationship = hasRepParticipation(user) || hasRepParticipation(target)
    ? hasExactRepMappingContext(context) ||
      ((user.role === "ADMIN" || user.role === "MANAGER") && !hasRepParticipation(user) && hasRepParticipation(target) && hasExactInactiveRepMappingContext(context))
    : hasExactInactiveRepMappingContext(context);
  if (!hasRequiredRelationship) {
    throw new AgencySetupError("REP_SETUP_CONFLICT");
  }
  return {
    currentMappingExists: true,
    currentRep: parseRep(repSnapshot),
    mappingRef,
    repRef,
  };
}

function hasErrors(errors: AgencySetupFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

function createRequestFingerprint(input: AgencySetupCreateInput): string {
  const normalized = {
    accessSetting: input.accessSetting,
    approvedGoogleEmail: canonicalizeApprovedEmail(input.approvedGoogleEmail),
    displayName: input.displayName.trim(),
    hireDate: input.hireDate?.trim() || input.repProfile?.hireDate.trim() || null,
    pronouns: input.pronouns ?? null,
    role: input.role,
    repParticipation: (input.role === "ADMIN" || input.role === "MANAGER") && input.repParticipation === true,
    ...(hasRepParticipation(input) ? {
      repProfile: {
        displayName: input.repProfile!.displayName.trim(),
        hireDate: input.repProfile!.hireDate.trim(),
      },
    } : {}),
  };
  return createHash("sha256").update(JSON.stringify(normalized)).digest("hex");
}

function saveRequestFingerprint(input: AgencySetupSaveInput): string {
  const profile = createHash("sha256").update(JSON.stringify({
    accessSetting: input.accessSetting,
    approvedGoogleEmail: canonicalizeApprovedEmail(input.approvedGoogleEmail),
    displayName: input.displayName.trim(),
    hireDate: input.hireDate?.trim() || input.repProfile?.hireDate.trim() || null,
    pronouns: input.pronouns ?? null,
    reconcileHireDate: input.reconcileHireDate === true,
    repParticipation: input.repParticipation ?? null,
    ...(input.repProfile ? { repProfile: {
      displayName: input.repProfile.displayName.trim(),
      hireDate: input.repProfile.hireDate.trim(),
    } } : {}),
    role: input.role,
    setupVersion: input.setupVersion,
    userId: input.userId,
  })).digest("hex");
  if (input.saveMode !== "PERSON_DIALOG") return profile;
  const goals = input.personGoals;
  return createHash("sha256").update(JSON.stringify({ profile, protocol: 2, goals: goals ? {
    agencyMonth: goals.agencyMonth, expectedAssignmentVersion: goals.expectedAssignmentVersion,
    expectedGoalVersion: goals.expectedGoalVersion, expectedPositionsVersion: goals.expectedPositionsVersion,
    ...(goals.position ? { positionId: goals.position.positionId } : {}),
    ...(goals.monthly ? { monthlyMonth: goals.monthly.effectiveMonth, monthlyItems: goals.monthly.monthlyItems } : {}),
  } : null })).digest("hex");
}

async function replayUserDto(
  transaction: Transaction,
  firestore: Firestore,
  snapshot: DocumentSnapshot,
  agencyId: string,
): Promise<AgencySetupUserDto> {
  const user = parseUser(snapshot);
  if (user.agencyId !== agencyId) throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
  let rep: AgencySetupRepProfileRecord | undefined;
  let repSetupIssue: string | undefined;
  if (user.repId && user.mappingId) {
    const mappings = firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings);
    const [repSnapshot, mappingSnapshot, mappingsForUser, mappingsForRep] = await Promise.all([
      transaction.get(firestore.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(user.repId)),
      transaction.get(mappings.doc(user.mappingId)),
      transaction.get(mappings.where("userId", "==", user.id)),
      transaction.get(mappings.where("repId", "==", user.repId)),
    ]);
    const relationship = { mappingSnapshot, mappingsForRep, mappingsForUser, repSnapshot, user };
    if (hasExactRepMappingContext(relationship) || hasExactInactiveRepMappingContext(relationship)) {
      try { rep = parseRep(repSnapshot); } catch (error) {
        if (!(error instanceof AgencySetupError)) throw error;
      }
    }
  }
  if (hasRepParticipation(user) && !rep && user.role === "ADMIN") {
    repSetupIssue = "Personal Rep access is unavailable. Review the Rep profile and mapping; Admin access is separate.";
  }
  const assignment = await transaction.get(firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(user.id));
  assertRoleAssignment(assignment.data(), user, []);
  return toAgencySetupUserDto(user, rep, repSetupIssue, assignment.data()!.templateVersion);
}

export function assertRoleAssignment(
  data: DocumentData | undefined,
  user: AgencySetupUserRecord,
  required: readonly AgencySetupPermission[],
): void {
  if (
    !data ||
    data.status !== "ACTIVE" ||
    data.userId !== user.id ||
    data.agencyId !== user.agencyId ||
    data.roleId !== user.role ||
    !isCompatibleRoleTemplateVersion(data.templateVersion) ||
    !roleHasPermissions(user.role, required, data.templateVersion)
  ) {
    throw new AgencySetupError("FORBIDDEN");
  }
}

function assertActorContext(
  user: AgencySetupUserRecord,
  actor: AgencySetupActor,
  assignment: IntegritySnapshot,
  binding: IntegritySnapshot,
  reservation: IntegritySnapshot,
  providerUsers: MappingQuerySnapshot,
  required: readonly AgencySetupPermission[],
): void {
  const bindingData = binding.data();
  const reservationData = reservation.data();
  if (
    user.id !== actor.userId ||
    user.providerUid !== actor.providerUid ||
    user.agencyId !== actor.agencyId ||
    user.role !== "ADMIN" ||
    user.status !== "ACTIVE" ||
    user.accessSetting !== "READY_FOR_FIRST_SIGN_IN" ||
    user.operationalStatus !== "OPERATIONAL" ||
    user.draft ||
    user.setupIssue ||
    !binding.exists ||
    bindingData?.providerUid !== actor.providerUid ||
    bindingData.userId !== user.id ||
    bindingData.agencyId !== user.agencyId ||
    bindingData.canonicalEmail !== user.approvedEmail ||
    !reservation.exists ||
    reservationData?.userId !== user.id ||
    reservationData.agencyId !== user.agencyId ||
    reservationData.canonicalEmail !== user.approvedEmail ||
    reservationData.status !== "RESERVED" ||
    providerUsers.docs.length !== 1 ||
    providerUsers.docs[0].id !== user.id
  ) {
    throw new AgencySetupError("FORBIDDEN");
  }
  assertRoleAssignment(assignment.data(), user, required);
}

export async function assertActorInTransaction(
  transaction: Transaction,
  firestore: Firestore,
  actor: AgencySetupActor,
  required: readonly AgencySetupPermission[],
): Promise<AgencySetupUserRecord> {
  const userRef = firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId);
  const userSnapshot = await transaction.get(userRef);
  const user = parseUser(userSnapshot);
  const [providerCutoffSnapshot, emailCutoffSnapshot] = await Promise.all([
    transaction.get(firestore.collection(DELETED_PROVIDER_CUTOFFS)
      .doc(deletedProviderCutoffDocumentId(actor.providerUid))),
    transaction.get(firestore.collection(DELETED_EMAIL_CUTOFFS)
      .doc(deletedEmailCutoffDocumentId(canonicalizeApprovedEmail(user.approvedEmail)))),
  ]);
  for (const cutoffSnapshot of [providerCutoffSnapshot, emailCutoffSnapshot]) {
    if (!cutoffSnapshot.exists) continue;
    const cutoff = cutoffSnapshot.data()?.cutoffEpochSeconds;
    if (!Number.isInteger(cutoff) || typeof cutoff !== "number" || cutoff < 0 ||
      !Number.isInteger(actor.authTimeSeconds) || actor.authTimeSeconds! <= cutoff) {
      throw new AgencySetupError("SESSION_PREDATES_ACCOUNT_RECREATION");
    }
  }
  const assignmentRef = firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(actor.userId);
  const bindingRef = firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings).doc(
    providerBindingDocumentId(actor.providerUid),
  );
  const reservationRef = firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations).doc(
    reservationDocumentId(user.approvedEmail),
  );
  const users = firestore.collection(AGENCY_SETUP_COLLECTIONS.users);
  const [assignmentSnapshot, bindingSnapshot, reservationSnapshot, providerUsers] = await Promise.all([
    transaction.get(assignmentRef),
    transaction.get(bindingRef),
    transaction.get(reservationRef),
    transaction.get(users.where("providerUid", "==", actor.providerUid).limit(2)),
  ]);
  assertActorContext(
    user,
    actor,
    assignmentSnapshot,
    bindingSnapshot,
    reservationSnapshot,
    providerUsers,
    required,
  );
  return user;
}

export function setAudit(
  transaction: Transaction,
  firestore: Firestore,
  actor: AgencySetupActor | { userId: "SYSTEM"; agencyId: string },
  eventType: string,
  targetUserId: string,
  setupVersion: number,
  occurredAt: Timestamp,
  context: DocumentData = {},
): void {
  const reference = firestore.collection(AGENCY_SETUP_COLLECTIONS.auditEvents).doc();
  transaction.set(reference, {
    actorUserId: actor.userId,
    actorType: actor.userId === "SYSTEM" ? "SYSTEM" : "ADMIN",
    agencyId: actor.agencyId,
    eventId: reference.id,
    eventType,
    occurredAt,
    outcome: "SUCCESS",
    setupVersion,
    targetUserId,
    ...context,
  });
}

class FirestoreAgencySetupService implements AgencySetupService {
  constructor(private readonly firestore: Firestore, private readonly clock: () => Date = () => new Date()) {}

  async resolveActor(providerUid: string): Promise<AgencySetupActor> {
    const resolution = await resolveBaseOperationalIdentity({
      providerUid,
      store: createFirestoreOperationalIdentityStore(this.firestore),
    });
    if (!resolution.ok || resolution.context.role !== "ADMIN") {
      throw new AgencySetupError("FORBIDDEN");
    }
    const resolvedUser = resolution.context.user;
    const actor = { agencyId: resolvedUser.agencyId, providerUid, userId: resolvedUser.id };
    const users = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users);
    const [userSnapshot, assignment, binding, providerUsers] = await Promise.all([
      users.doc(actor.userId).get(),
      this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(actor.userId).get(),
      this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings)
        .doc(providerBindingDocumentId(providerUid))
        .get(),
      users.where("providerUid", "==", providerUid).limit(2).get(),
    ]);
    const user = parseUser(userSnapshot);
    const reservation = await this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations)
      .doc(reservationDocumentId(user.approvedEmail))
      .get();
    assertActorContext(user, actor, assignment, binding, reservation, providerUsers, PAGE_PERMISSIONS);
    return actor;
  }

  async list(actor: AgencySetupActor) {
    const usersCollection = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users);
    const [actorUser, actorAssignment, actorBinding, actorProviderUsers] = await Promise.all([
      usersCollection.doc(actor.userId).get(),
      this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(actor.userId).get(),
      this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings)
        .doc(providerBindingDocumentId(actor.providerUid))
        .get(),
      usersCollection.where("providerUid", "==", actor.providerUid).limit(2).get(),
    ]);
    const parsedActor = parseUser(actorUser);
    const actorReservation = await this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations)
      .doc(reservationDocumentId(parsedActor.approvedEmail))
      .get();
    assertActorContext(
      parsedActor,
      actor,
      actorAssignment,
      actorBinding,
      actorReservation,
      actorProviderUsers,
      PAGE_PERMISSIONS,
    );

    const snapshot = await usersCollection
      .where("agencyId", "==", actor.agencyId)
      .get();
    const records = snapshot.docs.map(parseUser);
    const mappings = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings);
    const reps = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.reps);
    const integritySnapshots = await Promise.all(records.map(async (user) => {
      const [
        assignment,
        reservation,
        binding,
        providerUsers,
        mapping,
        rep,
        mappingsForUser,
        mappingsForRep,
      ] = await Promise.all([
        this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(user.id).get(),
        user.approvedEmail
          ? this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations).doc(reservationDocumentId(user.approvedEmail)).get()
          : Promise.resolve(undefined),
        user.providerUid
          ? this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings).doc(providerBindingDocumentId(user.providerUid)).get()
          : Promise.resolve(undefined),
        user.providerUid
          ? usersCollection.where("providerUid", "==", user.providerUid).limit(2).get()
          : Promise.resolve(undefined),
        (user.role === "REP" || user.role === "ADMIN") && user.mappingId
          ? mappings.doc(user.mappingId).get()
          : Promise.resolve(undefined),
        (user.role === "REP" || user.role === "ADMIN") && user.repId
          ? reps.doc(user.repId).get()
          : Promise.resolve(undefined),
        user.role === "REP" || user.role === "ADMIN"
          ? mappings.where("userId", "==", user.id).get()
          : Promise.resolve(undefined),
        (user.role === "REP" || user.role === "ADMIN") && user.repId
          ? mappings.where("repId", "==", user.repId).get()
          : Promise.resolve(undefined),
      ]);
      return { assignment, binding, mapping, mappingsForRep, mappingsForUser, providerUsers, rep, reservation, user };
    }));
    const validatedRecords = integritySnapshots.map(({
      assignment,
      binding,
      mapping,
      mappingsForRep,
      mappingsForUser,
      providerUsers,
      rep,
      reservation,
      user,
    }) => {
      let setupIssue = user.setupIssue;
      let draft = user.draft;
      let safeRep: AgencySetupRepProfileRecord | undefined;
      let repSetupIssue: string | undefined;
      const assignmentData = assignment.data();
      if (!assignment.exists || assignmentData?.userId !== user.id || assignmentData?.agencyId !== user.agencyId ||
        assignmentData?.roleId !== user.role || assignmentData?.status !== "ACTIVE" ||
        !isCompatibleRoleTemplateVersion(assignmentData?.templateVersion)) {
        setupIssue = "ROLE_ASSIGNMENT_CONFLICT";
      }
      if (!reservation?.exists || reservation.data()?.userId !== user.id ||
        reservation.data()?.agencyId !== user.agencyId ||
        reservation.data()?.canonicalEmail !== user.approvedEmail || reservation.data()?.status !== "RESERVED") {
        setupIssue = "EMAIL_RESERVATION_CONFLICT";
      }
      if (user.providerUid && (!binding?.exists || binding.data()?.providerUid !== user.providerUid ||
        binding.data()?.userId !== user.id || binding.data()?.agencyId !== user.agencyId ||
        binding.data()?.canonicalEmail !== user.approvedEmail ||
        providerUsers?.docs.length !== 1 || providerUsers.docs[0].id !== user.id)) {
        setupIssue = "GOOGLE_ACCOUNT_CONFLICT";
      }
      if (user.providerUid && user.verifiedEmail &&
        canonicalizeApprovedEmail(user.verifiedEmail) !== user.approvedEmail) {
        setupIssue = "GOOGLE_EMAIL_MISMATCH";
      }
      if (user.role === "REP") {
        const hasPointer = Boolean(user.repId || user.mappingId);
        const hasUnexpectedActiveMapping = activePrimaryMappingDocuments(mappingsForUser).length > 0;
        if (!hasPointer && !hasUnexpectedActiveMapping) {
          draft = true;
        } else if (!hasExactRepMappingContext({
          mappingSnapshot: mapping,
          mappingsForRep,
          mappingsForUser,
          repSnapshot: rep,
          user,
        })) {
          setupIssue = "REP_SETUP_CONFLICT";
        } else {
          safeRep = parseRep(rep!);
          if (user.hireDate && user.hireDate !== safeRep.hireDate) setupIssue = "REP_SETUP_CONFLICT";
          if (user.providerUid && safeRep.lifecycleStatus !== "ACTIVE") {
            setupIssue = "REP_LIFECYCLE_CONFLICT";
          }
        }
      }
      if ((user.role === "ADMIN" || user.role === "MANAGER") && (hasRepParticipation(user) || user.repId)) {
        const exact = hasRepParticipation(user)
          ? hasExactRepMappingContext({ mappingSnapshot: mapping, mappingsForRep, mappingsForUser, repSnapshot: rep, user })
          : hasExactInactiveRepMappingContext({ mappingSnapshot: mapping, mappingsForRep, mappingsForUser, repSnapshot: rep, user });
        if (exact) {
          try { safeRep = parseRep(rep!); } catch (error) {
            if (!(error instanceof AgencySetupError)) throw error;
          }
        }
        if (hasRepParticipation(user) && (!exact || !safeRep?.hireDate || !isIsoCalendarDate(safeRep.hireDate) ||
          (user.hireDate && user.hireDate !== safeRep.hireDate) ||
          safeRep.operationalStatus !== "OPERATIONAL" ||
          ![user.providerUid ? "ACTIVE" : "PENDING", "ACTIVE"].includes(safeRep.lifecycleStatus))) {
          repSetupIssue = "Personal Rep access is unavailable. Review the Rep profile and mapping; role access is separate.";
        }
      }
      return { rep: safeRep, repSetupIssue, templateVersion: isCompatibleRoleTemplateVersion(assignmentData?.templateVersion)
        ? assignmentData.templateVersion : undefined,
        user: { ...user, draft, ...(setupIssue ? { setupIssue } : {}) } };
    });
    const users = validatedRecords
      .map(({ rep, repSetupIssue, templateVersion, user }) => toAgencySetupUserDto(user, rep, repSetupIssue, templateVersion))
      .sort((left, right) => left.displayName.localeCompare(right.displayName) || left.id.localeCompare(right.id));
    return {
      adminTemplateUpgrade: { fromVersion: LEGACY_ROLE_TEMPLATE_VERSION, toVersion: LOCKED_ROLE_TEMPLATE_VERSION,
        grants: ADMIN_TEMPLATE_UPGRADE_GRANTS },
      roles: [LOCKED_ROLE_TEMPLATES.REP, LOCKED_ROLE_TEMPLATES.MANAGER, LOCKED_ROLE_TEMPLATES.ADMIN, LOCKED_ROLE_TEMPLATES.VIEWER],
      summary: summarizeAgencySetupUsers(users),
      users,
    };
  }

  async create(actor: AgencySetupActor, input: AgencySetupCreateInput): Promise<AgencySetupUserDto> {
    const errors = validateCreateInput(input);
    if (hasErrors(errors)) throw new AgencySetupError("VALIDATION_FAILED", errors);
    if (!isCreateRequestId(input.requestId)) throw new AgencySetupError("VALIDATION_FAILED");
    const email = canonicalizeApprovedEmail(input.approvedGoogleEmail);
    const participates = hasRepParticipation(input);
    const requestFingerprint = createRequestFingerprint(input);
    const userRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc();
    const assignmentRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(userRef.id);
    const reservationRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations).doc(reservationDocumentId(email));
    const requestRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.createRequests)
      .doc(createRequestDocumentId(actor.agencyId, input.requestId));
    const repRef = participates ? this.firestore.collection(AGENCY_SETUP_COLLECTIONS.reps).doc() : undefined;
    const mappingRef = participates
      ? this.firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings).doc(mappingDocumentId(userRef.id))
      : undefined;
    const deletedUserRef = this.firestore.collection(DELETED_USER_IDS).doc(userRef.id);
    const deletedRepRef = repRef ? this.firestore.collection(DELETED_REP_IDS).doc(repRef.id) : undefined;

    return this.firestore.runTransaction(async (transaction) => {
      await assertActorInTransaction(transaction, this.firestore, actor, SAVE_PERMISSIONS);
      const existingRequest = await transaction.get(requestRef);
      if (existingRequest.exists) {
        const marker = existingRequest.data();
        if (marker?.agencyId !== actor.agencyId || marker.actorUserId !== actor.userId ||
          marker.fingerprint !== requestFingerprint || marker.fingerprintVersion !== 1 ||
          typeof marker.userId !== "string") {
          throw new AgencySetupError("CREATE_REQUEST_CONFLICT");
        }
        if (marker.removedAt) throw new AgencySetupError("CREATE_ALREADY_REMOVED");
        const existingUserSnapshot = await transaction.get(
          this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(marker.userId),
        );
        if (!existingUserSnapshot.exists) throw new AgencySetupError("CREATE_ALREADY_REMOVED");
        if (existingUserSnapshot.data()?.createRequestMarkerId !== requestRef.id) {
          throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
        }
        return replayUserDto(transaction, this.firestore, existingUserSnapshot, actor.agencyId);
      }
      const users = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users);
      const mappings = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings);
      const [userSnapshot, assignmentSnapshot, deletedUser, deletedRep, reservation, approvedEmailUsers, verifiedEmailUsers, repSnapshot, mappingSnapshot, mappingsForUser, mappingsForRep] = await Promise.all([
        transaction.get(userRef),
        transaction.get(assignmentRef),
        transaction.get(deletedUserRef),
        deletedRepRef ? transaction.get(deletedRepRef) : Promise.resolve(undefined),
        transaction.get(reservationRef),
        transaction.get(users.where("approvedEmail", "==", email).limit(2)),
        transaction.get(users.where("verifiedEmail", "==", email).limit(2)),
        repRef ? transaction.get(repRef) : Promise.resolve(undefined),
        mappingRef ? transaction.get(mappingRef) : Promise.resolve(undefined),
        mappingRef ? transaction.get(mappings.where("userId", "==", userRef.id)) : Promise.resolve(undefined),
        repRef ? transaction.get(mappings.where("repId", "==", repRef.id)) : Promise.resolve(undefined),
      ]);
      const legacyEmailOwnerIds = [
        ...approvedEmailUsers.docs.map((document) => document.id),
        ...verifiedEmailUsers.docs.map((document) => document.id),
      ];
      if (reservation.exists || hasConflictingLegacyEmailOwner(legacyEmailOwnerIds)) {
        throw new AgencySetupError("EMAIL_ALREADY_ASSIGNED", {
          approvedGoogleEmail: "The approved Google email must be unique.",
        });
      }
      if (userSnapshot.exists || assignmentSnapshot.exists || deletedUser.exists || deletedRep?.exists) {
        throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
      }
      if (repSnapshot?.exists || mappingSnapshot?.exists ||
        mappingsForUser?.docs.length || mappingsForRep?.docs.length) {
        throw new AgencySetupError("REP_SETUP_CONFLICT");
      }
      const now = Timestamp.now();
      const status = input.accessSetting === "INACTIVE" ? "INACTIVE" : "ACTIVE";
      const activationAuthorization = participates && repRef && mappingRef && status === "ACTIVE"
        ? {
          authorizationId: activationAuthorizationId(userRef.id, 1),
          agencyId: actor.agencyId,
          approvedEmail: email,
          mappingId: mappingRef.id,
          repId: repRef.id,
          role: input.role as "REP" | "ADMIN" | "MANAGER",
          ...(input.role !== "REP" ? { repParticipation: true } : {}),
          setupVersion: 1,
          userId: userRef.id,
        } satisfies AgencySetupActivationAuthorization
        : undefined;
      const user: AgencySetupUserRecord = {
        id: userRef.id,
        accessSetting: input.accessSetting,
        ...(activationAuthorization ? { activationAuthorization } : {}),
        agencyId: actor.agencyId,
        approvedEmail: email,
        displayName: input.displayName.trim(),
        ...(input.hireDate || input.repProfile?.hireDate ? { hireDate: (input.hireDate || input.repProfile?.hireDate)!.trim() } : {}),
        ...(input.pronouns ? { pronouns: input.pronouns } : {}),
        draft: false,
        ...(mappingRef ? { mappingId: mappingRef.id } : {}),
        operationalStatus: "OPERATIONAL",
        ...(repRef ? { repId: repRef.id } : {}),
        role: input.role,
        repParticipation: (input.role === "ADMIN" || input.role === "MANAGER") && input.repParticipation === true,
        setupVersion: 1,
        status,
      };
      transaction.set(userRef, {
        accessSetting: user.accessSetting,
        ...(activationAuthorization ? { activationAuthorization } : {}),
        agencyId: user.agencyId,
        approvedEmail: user.approvedEmail,
        createRequestMarkerId: requestRef.id,
        createdAt: now,
        displayName: user.displayName,
        ...(user.hireDate ? { hireDate: user.hireDate } : {}),
        ...(user.pronouns ? { pronouns: user.pronouns } : {}),
        draft: user.draft,
        ...(mappingRef ? { mappingId: mappingRef.id } : {}),
        operationalStatus: user.operationalStatus,
        ...(repRef ? { repId: repRef.id } : {}),
        role: user.role,
        repParticipation: user.repParticipation,
        setupVersion: user.setupVersion,
        status: user.status,
        updatedAt: now,
      });
      transaction.set(assignmentRef, {
        agencyId: actor.agencyId,
        createdAt: now,
        roleId: input.role,
        status: "ACTIVE",
        templateVersion: LOCKED_ROLE_TEMPLATE_VERSION,
        updatedAt: now,
        userId: userRef.id,
      });
      transaction.set(reservationRef, {
        agencyId: actor.agencyId,
        canonicalEmail: email,
        createdAt: now,
        status: "RESERVED",
        updatedAt: now,
        userId: userRef.id,
      });
      let rep: AgencySetupRepProfileRecord | undefined;
      if (participates && repRef && mappingRef) {
        rep = {
          id: repRef.id,
          agencyId: actor.agencyId,
          displayName: input.repProfile!.displayName.trim(),
          hireDate: input.repProfile!.hireDate.trim(),
          lifecycleStatus: "PENDING",
          operationalStatus: "OPERATIONAL",
        };
        transaction.set(repRef, {
          agencyId: rep.agencyId,
          createdAt: now,
          displayName: rep.displayName,
          hireDate: rep.hireDate,
          lifecycleStatus: rep.lifecycleStatus,
          operationalStatus: rep.operationalStatus,
          updatedAt: now,
        });
        transaction.set(mappingRef, {
          active: true,
          agencyId: actor.agencyId,
          createdAt: now,
          primary: true,
          repId: rep.id,
          status: "ACTIVE",
          updatedAt: now,
          userId: userRef.id,
        });
      }
      transaction.set(requestRef, {
        actorUserId: actor.userId,
        agencyId: actor.agencyId,
        createdAt: now,
        fingerprint: requestFingerprint,
        fingerprintVersion: 1,
        userId: userRef.id,
      });
      setAudit(transaction, this.firestore, actor, "USER_SETUP_CREATED", userRef.id, 1, now, {
        resultingAccess: input.accessSetting,
        resultingApprovedEmail: email,
        resultingProviderLink: "NOT_LINKED",
        resultingRole: input.role,
        resultingRepParticipation: user.repParticipation,
        resultingHireDate: user.hireDate ?? null,
        resultingPronouns: user.pronouns ?? null,
        resultingSavedState: status === "INACTIVE" ? "INACTIVE" : "AWAITING_FIRST_SIGN_IN",
        targetRepId: rep?.id ?? null,
      });
      if (rep) {
        setAudit(transaction, this.firestore, actor, "REP_PROFILE_CREATED", userRef.id, 1, now, {
          resultingDisplayName: rep.displayName,
          resultingHireDate: rep.hireDate,
          resultingLifecycle: rep.lifecycleStatus,
          resultingOperationalStatus: rep.operationalStatus,
          targetRepId: rep.id,
        });
      }
      if (activationAuthorization) {
        setAudit(transaction, this.firestore, actor, "ONBOARDING_ACTIVATION_AUTHORIZATION_ISSUED", userRef.id, 1, now, {
          activationAuthorizationId: activationAuthorization.authorizationId,
          activationAuthorizationVersion: 1,
          reason: "PENDING_REP_AWAITING_FIRST_SIGN_IN",
          targetRepId: activationAuthorization.repId,
        });
      }
      transaction.update(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId), {
        hasAdministrativeHistory: true,
      });
      return toAgencySetupUserDto(user, rep, undefined, LOCKED_ROLE_TEMPLATE_VERSION);
    });
  }

  async save(actor: AgencySetupActor, input: AgencySetupSaveInput): Promise<AgencySetupSaveResult> {
    const composite = input.saveMode === "PERSON_DIALOG";
    if ((input.saveMode !== undefined && !composite) || (input.personGoals && (!composite || !validPersonGoalsInput(input.personGoals)))) {
      throw new AgencySetupError("VALIDATION_FAILED");
    }
    // A pure access deactivation may be the only safe action when Rep setup is damaged.
    // Its exact scope is checked against the current record inside the transaction.
    const errors = validateSaveInput(input, { skipRepProfile: input.accessSetting === "INACTIVE" });
    if (hasErrors(errors)) throw new AgencySetupError("VALIDATION_FAILED", errors);
    if (!isCreateRequestId(input.requestId)) throw new AgencySetupError("VALIDATION_FAILED");
    if (!Number.isInteger(input.setupVersion) || input.setupVersion < 0 || !input.userId.trim()) {
      throw new AgencySetupError("VALIDATION_FAILED");
    }
    const requestFingerprint = saveRequestFingerprint(input);
    const requestRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.saveRequests)
      .doc(saveRequestDocumentId(actor.agencyId, input.requestId));
    const targetRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(input.userId);

    return this.firestore.runTransaction(async (transaction) => {
      const authorize = (permissions: readonly AgencySetupPermission[]) => assertActorInTransaction(transaction, this.firestore, actor, permissions);
      await authorize(composite ? ["VIEW_AGENCY_SETUP"] : SAVE_PERMISSIONS);
      const transactionDate = this.clock();
      const existingRequest = await transaction.get(requestRef);
      if (existingRequest.exists) {
        const marker = existingRequest.data();
        if (marker?.agencyId !== actor.agencyId || marker.actorUserId !== actor.userId ||
          marker.userId !== input.userId || marker.baseVersion !== input.setupVersion ||
          marker.fingerprint !== requestFingerprint || marker.fingerprintVersion !== (composite ? 2 : 1)) {
          throw new AgencySetupError("SAVE_REQUEST_CONFLICT");
        }
        if (!Number.isInteger(marker.resultVersion) || marker.resultVersion !== input.setupVersion + (composite && marker.profileChanged === false ? 0 : 1)) {
          throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
        }
        if (marker.removedAt) throw new AgencySetupError("SAVE_ALREADY_REMOVED");
        const replaySnapshot = await transaction.get(targetRef);
        if (!replaySnapshot.exists) throw new AgencySetupError("SAVE_ALREADY_REMOVED");
        const replayUser = parseUser(replaySnapshot);
        if (replayUser.agencyId !== actor.agencyId) throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
        if (replayUser.setupVersion < marker.resultVersion) throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
        if (!composite && replayUser.setupVersion > marker.resultVersion) throw new AgencySetupError("VERSION_CONFLICT");
        if (composite && marker.profileChanged) await authorize(SAVE_PERMISSIONS);
        const projection = await replayUserDto(transaction, this.firestore, replaySnapshot, actor.agencyId);
        if (composite && input.personGoals) {
          await authorize([
            ...(marker.positionChanged ? ["VIEW_REP_PROFILE" as const, "ASSIGN_PERFORMANCE_POSITION_TO_REP" as const] : []),
            ...(marker.monthlyChanged ? ["VIEW_REP_OFFICIAL_GOALS" as const, "EDIT_OFFICIAL_REP_GOALS" as const] : [])]);
          if (typeof marker.repId !== "string") throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
          const personGoals = await readPersonGoalsSaveState(transaction, this.firestore, actor, marker.repId, transactionDate);
          const saveSuperseded = replayUser.setupVersion !== marker.resultVersion || projection.repProfile?.id !== marker.repId ||
            (personGoals.assignment?.version ?? 0) !== marker.assignmentVersion || (personGoals.individual?.version ?? 0) !== marker.goalVersion ||
            performancePositionsVersion(personGoals.positions) !== marker.positionsVersion;
          return { ...projection, personGoals, saveSuperseded };
        }
        return { ...projection, ...(composite ? { saveSuperseded: replayUser.setupVersion !== marker.resultVersion } : {}) };
      }
      const targetSnapshot = await transaction.get(targetRef);
      const current = parseUser(targetSnapshot);
      if (current.agencyId !== actor.agencyId) throw new AgencySetupError("NOT_FOUND");
      if (current.setupVersion !== input.setupVersion) throw new AgencySetupError("VERSION_CONFLICT");
      const repParticipation = (input.role === "ADMIN" || input.role === "MANAGER") &&
        (input.repParticipation ?? (current.role === input.role && current.repParticipation === true));
      const targetParticipation = { role: input.role, repParticipation };
      const accessOnlyDeactivation = input.accessSetting === "INACTIVE" &&
        current.accessSetting !== "INACTIVE" && current.status === "ACTIVE" &&
        input.displayName.trim() === current.displayName &&
        canonicalizeApprovedEmail(input.approvedGoogleEmail) === current.approvedEmail &&
        input.role === current.role &&
        repParticipation === (current.repParticipation === true) &&
        (input.hireDate === undefined || input.hireDate === current.hireDate) &&
        (input.pronouns === undefined || input.pronouns === (current.pronouns ?? null)) &&
        input.repProfile === undefined;
      const participationErrors = validateSaveInput(
        { ...input, repParticipation },
        { skipRepProfile: accessOnlyDeactivation },
      );
      if (hasErrors(participationErrors)) throw new AgencySetupError("VALIDATION_FAILED", participationErrors);
      if (!accessOnlyDeactivation && repParticipation && current.operationalStatus !== "OPERATIONAL") {
        throw new AgencySetupError("FORBIDDEN");
      }

      const email = canonicalizeApprovedEmail(input.approvedGoogleEmail);
      if (current.providerUid && email !== current.approvedEmail) {
        throw new AgencySetupError("LINKED_EMAIL_CHANGE_NOT_ALLOWED", {
          approvedGoogleEmail: "A linked Google email cannot be replaced.",
        });
      }
      const assignmentRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(current.id);
      const newReservationRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations).doc(reservationDocumentId(email));
      const oldReservationRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations).doc(reservationDocumentId(current.approvedEmail));
      const providerBindingRef = current.providerUid
        ? this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings).doc(
          providerBindingDocumentId(current.providerUid),
        )
        : undefined;
      const users = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users);
      const [
        assignmentSnapshot,
        newReservationSnapshot,
        oldReservationSnapshot,
        approvedEmailUsers,
        verifiedEmailUsers,
        providerBindingSnapshot,
        providerUsersSnapshot,
      ] = await Promise.all([
        transaction.get(assignmentRef),
        transaction.get(newReservationRef),
        transaction.get(oldReservationRef),
        transaction.get(users.where("approvedEmail", "==", email).limit(2)),
        transaction.get(users.where("verifiedEmail", "==", email).limit(2)),
        providerBindingRef ? transaction.get(providerBindingRef) : Promise.resolve(undefined),
        current.providerUid
          ? transaction.get(users.where("providerUid", "==", current.providerUid).limit(2))
          : Promise.resolve(undefined),
      ]);
      assertRoleAssignment(assignmentSnapshot.data(), current, []);
      const priorTemplateVersion = assignmentSnapshot.data()!.templateVersion as 1 | 2;
      const resultingTemplateVersion = input.role === current.role ? priorTemplateVersion : LOCKED_ROLE_TEMPLATE_VERSION;
      const legacyEmailOwnerIds = [
        ...approvedEmailUsers.docs.map((document) => document.id),
        ...verifiedEmailUsers.docs.map((document) => document.id),
      ];
      if (hasConflictingLegacyEmailOwner(legacyEmailOwnerIds, current.id) ||
        (newReservationSnapshot.exists && newReservationSnapshot.data()?.userId !== current.id)) {
        throw new AgencySetupError("EMAIL_ALREADY_ASSIGNED", {
          approvedGoogleEmail: "The approved Google email must be unique.",
        });
      }
      const oldReservation = oldReservationSnapshot.data();
      if (!oldReservationSnapshot.exists || oldReservation?.userId !== current.id ||
        oldReservation.agencyId !== current.agencyId ||
        oldReservation.canonicalEmail !== current.approvedEmail || oldReservation.status !== "RESERVED") {
        throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
      }
      if (email === current.approvedEmail) {
        const currentReservation = newReservationSnapshot.data();
        if (!newReservationSnapshot.exists || currentReservation?.userId !== current.id ||
          currentReservation.agencyId !== current.agencyId ||
          currentReservation.canonicalEmail !== email || currentReservation.status !== "RESERVED") {
          throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
        }
      } else if (newReservationSnapshot.exists) {
        throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
      }
      if (current.providerUid) {
        const providerBinding = providerBindingSnapshot?.data();
        if (!providerBindingSnapshot?.exists || providerBinding?.providerUid !== current.providerUid ||
          providerBinding.userId !== current.id || providerBinding.agencyId !== current.agencyId ||
          providerBinding.canonicalEmail !== current.approvedEmail ||
          providerUsersSnapshot?.docs.length !== 1 || providerUsersSnapshot.docs[0].id !== current.id) {
          throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
        }
      }

      const demotesActiveLinkedAdmin = current.role === "ADMIN" && current.status === "ACTIVE" && Boolean(current.providerUid) &&
        (input.role !== "ADMIN" || input.accessSetting === "INACTIVE");
      if (demotesActiveLinkedAdmin) {
        const agencyUsers = await transaction.get(
          this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).where("agencyId", "==", actor.agencyId),
        );
        const otherLinkedAdmins = agencyUsers.docs.map(parseUser).filter((user) =>
          user.id !== current.id && user.role === "ADMIN" && Boolean(user.providerUid),
        );
        const integrityChecks = await Promise.all(otherLinkedAdmins.map(async (user) => {
          const providerUid = user.providerUid;
          if (!providerUid) return false;
          const [roleAssignment, providerBinding, reservation, providerUsers] = await Promise.all([
            transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(user.id)),
            transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings).doc(
              providerBindingDocumentId(providerUid),
            )),
            transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations).doc(
              reservationDocumentId(user.approvedEmail),
            )),
            transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users)
              .where("providerUid", "==", providerUid)
              .limit(2)),
          ]);
          const reservationData = reservation.data();
          return isEffectiveLinkedAdmin(user, roleAssignment.data(), providerBinding.data()) &&
            reservation.exists &&
            reservationData?.userId === user.id &&
            reservationData.agencyId === user.agencyId &&
            reservationData.canonicalEmail === user.approvedEmail &&
            reservationData.status === "RESERVED" &&
            providerUsers.docs.length === 1 &&
            providerUsers.docs[0].id === user.id;
        }));
        if (!integrityChecks.some(Boolean)) throw new AgencySetupError("LAST_ACTIVE_ADMIN");
      }

      const nextVersion = current.setupVersion + 1;
      if (accessOnlyDeactivation) {
        if (input.personGoals) throw new PersonGoalsSaveError("GOALS_REP_INELIGIBLE");
        if (composite) await authorize(SAVE_PERMISSIONS);
        const currentProjection = await replayUserDto(transaction, this.firestore, targetSnapshot, actor.agencyId);
        const now = Timestamp.now();
        transaction.update(targetRef, {
          accessSetting: "INACTIVE",
          activationAuthorization: FieldValue.delete(),
          setupVersion: nextVersion,
          status: "INACTIVE",
          updatedAt: now,
        });
        if (current.repId) appendCompetitionJournal(transaction, this.firestore, {
          kind: "LIFECYCLE", agencyId: actor.agencyId, repId: current.repId,
          entityKey: targetRef.path, actorUserId: actor.userId, sourceVersion: nextVersion,
          value: { rep: null, user: { id: current.id, role: current.role, status: "INACTIVE",
            accessSetting: "INACTIVE", operationalStatus: current.operationalStatus,
            draft: false, repParticipation: hasRepParticipation(current) }, eligible: false },
        });
        transaction.set(requestRef, {
          actorUserId: actor.userId,
          agencyId: actor.agencyId,
          baseVersion: input.setupVersion,
          createdAt: now,
          fingerprint: requestFingerprint,
          fingerprintVersion: composite ? 2 : 1,
          ...(composite ? { profileChanged: true } : {}),
          resultVersion: nextVersion,
          userId: current.id,
        });
        setAudit(transaction, this.firestore, actor, "USER_SETUP_UPDATED", current.id, nextVersion, now, {
          priorAccess: current.accessSetting,
          priorApprovedEmail: current.approvedEmail,
          priorProviderLink: current.providerUid ? "LINKED" : "NOT_LINKED",
          priorRole: current.role,
          priorRepParticipation: hasRepParticipation(current),
          resultingAccess: "INACTIVE",
          resultingApprovedEmail: current.approvedEmail,
          resultingProviderLink: current.providerUid ? "LINKED" : "NOT_LINKED",
          resultingRole: current.role,
          resultingRepParticipation: hasRepParticipation(current),
          targetRepId: current.repId ?? null,
        });
        setAudit(transaction, this.firestore, actor, "USER_DEACTIVATED", current.id, nextVersion, now, {
          priorAccess: current.accessSetting,
          priorStatus: current.status,
          resultingAccess: "INACTIVE",
          resultingStatus: "INACTIVE",
        });
        if (current.activationAuthorization && !current.activationAuthorization.consumedAt) {
          setAudit(transaction, this.firestore, actor, "ONBOARDING_ACTIVATION_AUTHORIZATION_INVALIDATED", current.id, nextVersion, now, {
            activationAuthorizationId: current.activationAuthorization.authorizationId,
            activationAuthorizationVersion: current.activationAuthorization.setupVersion,
            reason: "ACCESS_DEACTIVATED",
            targetRepId: current.activationAuthorization.repId,
          });
        }
        if (actor.userId !== current.id) {
          transaction.update(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId), {
            hasAdministrativeHistory: true,
          });
        }
        return {
          ...currentProjection,
          accessSetting: "INACTIVE",
          setupVersion: nextVersion,
          state: "INACTIVE",
        };
      }
      let repContext: ValidatedRepMappingContext | undefined;
      let unresolvedMappingPreserved = false;
      try {
        repContext = await resolveRepMappingContextForSave(transaction, this.firestore, current, targetParticipation);
      } catch (error) {
        if (!((current.role === "ADMIN" || current.role === "MANAGER") && current.repParticipation === true && input.role === current.role &&
          input.repParticipation === false && error instanceof AgencySetupError &&
          (error.reason === "REP_SETUP_CONFLICT" || error.reason === "NOT_FOUND"))) throw error;
        // Explicitly revoke optional eligibility without repairing an untrusted association.
        unresolvedMappingPreserved = true;
      }
      let rep: AgencySetupRepProfileRecord | undefined;
      const repRef = repContext?.repRef;
      const mappingRef = repContext?.mappingRef;
      const currentRep = repContext?.currentRep;
      const currentMappingExists = repContext?.currentMappingExists ?? false;
      const personHireDate = input.hireDate !== undefined ? input.hireDate.trim()
        : input.repProfile?.hireDate.trim() ?? current.hireDate ?? "";
      if (hasRepParticipation(targetParticipation) && current.hireDate && currentRep?.hireDate &&
        current.hireDate !== currentRep.hireDate && input.reconcileHireDate !== true) {
        throw new AgencySetupError("REP_SETUP_CONFLICT");
      }
      if (hasRepParticipation(targetParticipation)) {
        if (!repRef || !mappingRef) throw new AgencySetupError("REP_SETUP_CONFLICT");
        if (currentRep && (currentRep.operationalStatus !== "OPERATIONAL" ||
          !["PENDING", "ACTIVE"].includes(currentRep.lifecycleStatus))) {
          throw new AgencySetupError("REP_LIFECYCLE_NOT_ELIGIBLE");
        }
        let lifecycleStatus = currentRep?.lifecycleStatus ?? "PENDING";
        if (current.providerUid && input.accessSetting === "READY_FOR_FIRST_SIGN_IN" && lifecycleStatus === "PENDING") {
          lifecycleStatus = "ACTIVE";
        }
        rep = {
          id: repRef.id,
          agencyId: actor.agencyId,
          displayName: input.repProfile!.displayName.trim(),
          hireDate: personHireDate,
          lifecycleStatus,
          operationalStatus: "OPERATIONAL",
        };
      }

      const profileChanged = !composite || current.draft || Boolean(current.setupIssue) ||
        input.accessSetting !== current.accessSetting || email !== current.approvedEmail || input.displayName.trim() !== current.displayName ||
        input.role !== current.role || repParticipation !== (current.repParticipation === true) ||
        personHireDate !== (current.hireDate ?? currentRep?.hireDate ?? "") ||
        (input.pronouns !== undefined && input.pronouns !== (current.pronouns ?? null)) || input.reconcileHireDate === true ||
        (hasRepParticipation(targetParticipation) && (!currentRep || !currentMappingExists || input.repProfile!.displayName.trim() !== currentRep.displayName));
      if (composite && profileChanged) await authorize(SAVE_PERMISSIONS);
      const goalPlan = input.personGoals ? await preparePersonGoalsSave(transaction, this.firestore, actor, input.personGoals,
        { repId: repRef?.id ?? "", eligible: current.operationalStatus === "OPERATIONAL" && hasRepParticipation(targetParticipation) && Boolean(rep) && input.accessSetting === "READY_FOR_FIRST_SIGN_IN" },
        transactionDate, authorize) : undefined;
      const goalReceipt = goalPlan ? {
        repId: goalPlan.state.repId, assignmentVersion: goalPlan.state.assignment?.version ?? 0,
        goalVersion: goalPlan.state.individual?.version ?? 0, positionsVersion: performancePositionsVersion(goalPlan.state.positions),
        positionChanged: goalPlan.positionChanged, monthlyChanged: goalPlan.monthlyChanged,
      } : {};
      const assertGoalCalendar = () => {
        if (input.personGoals && agencyMonth(this.clock()) !== input.personGoals.agencyMonth) throw new PersonGoalsSaveError("GOALS_MONTH_CHANGED");
      };
      if (!profileChanged) {
        const projection = await replayUserDto(transaction, this.firestore, targetSnapshot, actor.agencyId);
        assertGoalCalendar();
        if (goalPlan?.changed) {
          goalPlan.write();
          transaction.set(requestRef, { actorUserId: actor.userId, agencyId: actor.agencyId, baseVersion: input.setupVersion,
            createdAt: Timestamp.now(), fingerprint: requestFingerprint, fingerprintVersion: 2, profileChanged: false,
            resultVersion: current.setupVersion, userId: current.id, ...goalReceipt });
        }
        return { ...projection, ...(goalPlan ? { personGoals: goalPlan.state } : {}) };
      }

      const now = Timestamp.now();
      const status = input.accessSetting === "INACTIVE" ? "INACTIVE" : "ACTIVE";
      const userUpdate: DocumentData = {
        accessSetting: input.accessSetting,
        approvedEmail: email,
        displayName: input.displayName.trim(),
        ...(personHireDate ? { hireDate: personHireDate } : { hireDate: FieldValue.delete() }),
        ...(input.pronouns !== undefined ? { pronouns: input.pronouns ?? FieldValue.delete() } : {}),
        draft: false,
        role: input.role,
        repParticipation,
        ...(unresolvedMappingPreserved ? { repParticipationRecoveryRequired: true } : {}),
        setupIssue: FieldValue.delete(),
        setupVersion: nextVersion,
        status,
        updatedAt: now,
      };
      assertGoalCalendar();
      if (hasRepParticipation(targetParticipation) && rep && repRef && mappingRef) {
        userUpdate.repId = rep.id;
        userUpdate.mappingId = mappingRef.id;
        if (!current.providerUid && status === "ACTIVE" && rep.lifecycleStatus === "PENDING") {
          userUpdate.activationAuthorization = {
            authorizationId: activationAuthorizationId(current.id, nextVersion),
            agencyId: actor.agencyId,
            approvedEmail: email,
            mappingId: mappingRef.id,
            repId: rep.id,
            role: input.role as "REP" | "ADMIN" | "MANAGER",
            ...(input.role !== "REP" ? { repParticipation: true } : {}),
            setupVersion: nextVersion,
            userId: current.id,
          } satisfies AgencySetupActivationAuthorization;
        } else {
          userUpdate.activationAuthorization = FieldValue.delete();
        }
        transaction.set(repRef, {
          agencyId: rep.agencyId,
          ...(!currentRep ? { createdAt: now } : {}),
          displayName: rep.displayName,
          hireDate: rep.hireDate,
          lifecycleStatus: rep.lifecycleStatus,
          operationalStatus: rep.operationalStatus,
          updatedAt: now,
        }, { merge: true });
        transaction.set(mappingRef, {
          active: true,
          agencyId: actor.agencyId,
          ...(!currentMappingExists ? { createdAt: now } : {}),
          primary: true,
          repId: rep.id,
          status: "ACTIVE",
          updatedAt: now,
          userId: current.id,
        }, { merge: true });
      } else {
        userUpdate.activationAuthorization = FieldValue.delete();
        if (mappingRef && hasRepParticipation(current) && !hasRepParticipation(targetParticipation)) {
          transaction.set(mappingRef, { active: false, status: "INACTIVE", updatedAt: now }, { merge: true });
        }
      }

      goalPlan?.write();
      transaction.update(targetRef, userUpdate);
      const competitionRepId = rep?.id ?? current.repId;
      if (competitionRepId) appendCompetitionJournal(transaction, this.firestore, {
        kind: "LIFECYCLE", agencyId: actor.agencyId, repId: competitionRepId,
        entityKey: targetRef.path, actorUserId: actor.userId, sourceVersion: nextVersion,
        value: { rep: rep ?? currentRep ?? null,
          user: { id: current.id, role: input.role, status, accessSetting: input.accessSetting,
            operationalStatus: current.operationalStatus, draft: false,
            repParticipation: hasRepParticipation(targetParticipation) },
          eligible: hasRepParticipation(targetParticipation) && status === "ACTIVE" &&
            (rep ?? currentRep)?.lifecycleStatus === "ACTIVE" &&
            (rep ?? currentRep)?.operationalStatus === "OPERATIONAL" },
      });
      transaction.set(requestRef, {
        actorUserId: actor.userId,
        agencyId: actor.agencyId,
        baseVersion: input.setupVersion,
        createdAt: now,
        fingerprint: requestFingerprint,
        fingerprintVersion: composite ? 2 : 1,
        ...(composite ? { profileChanged: true, ...goalReceipt } : {}),
        resultVersion: nextVersion,
        userId: current.id,
      });
      transaction.set(assignmentRef, {
        agencyId: actor.agencyId,
        roleId: input.role,
        status: "ACTIVE",
        templateVersion: resultingTemplateVersion,
        updatedAt: now,
        userId: current.id,
      }, { merge: true });
      transaction.set(newReservationRef, {
        agencyId: actor.agencyId,
        canonicalEmail: email,
        status: "RESERVED",
        updatedAt: now,
        userId: current.id,
      }, { merge: true });
      if (email !== current.approvedEmail && oldReservationSnapshot.data()?.userId === current.id) {
        transaction.delete(oldReservationRef);
      }
      setAudit(transaction, this.firestore, actor, "USER_SETUP_UPDATED", current.id, nextVersion, now, {
        priorTemplateVersion,
        resultingTemplateVersion,
        priorAccess: current.accessSetting,
        priorApprovedEmail: current.approvedEmail,
        priorProviderLink: current.providerUid ? "LINKED" : "NOT_LINKED",
        priorRole: current.role,
        priorRepParticipation: hasRepParticipation(current),
        priorHireDate: current.hireDate ?? currentRep?.hireDate ?? null,
        priorPronouns: current.pronouns ?? null,
        resultingAccess: input.accessSetting,
        resultingApprovedEmail: email,
        resultingProviderLink: current.providerUid ? "LINKED" : "NOT_LINKED",
        resultingRole: input.role,
        resultingRepParticipation: hasRepParticipation(targetParticipation),
        resultingHireDate: personHireDate || null,
        resultingPronouns: input.pronouns === undefined ? current.pronouns ?? null : input.pronouns,
        ...(input.reconcileHireDate ? { hireDateReconciled: true } : {}),
        ...(unresolvedMappingPreserved ? { unresolvedMappingPreserved: true } : {}),
        targetRepId: rep?.id ?? repContext?.currentRep?.id ?? null,
      });
      if (current.status !== status) {
        setAudit(transaction, this.firestore, actor, status === "INACTIVE" ? "USER_DEACTIVATED" : "USER_REACTIVATED", current.id, nextVersion, now, {
          priorAccess: current.accessSetting,
          priorStatus: current.status,
          resultingAccess: input.accessSetting,
          resultingStatus: status,
        });
      }
      if (current.status === "INACTIVE" && status === "ACTIVE" && current.providerUid) {
        setAudit(transaction, this.firestore, actor, "ACCESS_ACTIVATED", current.id, nextVersion, now, {
          priorAccess: current.accessSetting,
          priorStatus: current.status,
          resultingAccess: input.accessSetting,
          resultingStatus: status,
        });
      }
      if (current.role !== input.role) {
        setAudit(transaction, this.firestore, actor, "ROLE_CHANGED", current.id, nextVersion, now, {
          priorRole: current.role,
          resultingRole: input.role,
        });
      }
      if (hasRepParticipation(targetParticipation) && rep) {
        setAudit(transaction, this.firestore, actor, currentRep ? "REP_PROFILE_CHANGED" : "REP_PROFILE_CREATED", current.id, nextVersion, now, {
          priorDisplayName: currentRep?.displayName ?? null,
          priorHireDate: currentRep?.hireDate ?? null,
          priorLifecycle: currentRep?.lifecycleStatus ?? null,
          priorOperationalStatus: currentRep?.operationalStatus ?? null,
          resultingDisplayName: rep.displayName,
          resultingHireDate: rep.hireDate,
          resultingLifecycle: rep.lifecycleStatus,
          resultingOperationalStatus: rep.operationalStatus,
          targetRepId: rep.id,
        });
        if (currentRep?.lifecycleStatus === "PENDING" && rep.lifecycleStatus === "ACTIVE") {
          setAudit(transaction, this.firestore, actor, "REP_LIFECYCLE_ACTIVATED", current.id, nextVersion, now, {
            reason: "LINKED_ADMIN_SAVE",
            targetRepId: rep.id,
          });
          setAudit(transaction, this.firestore, actor, "ACCESS_ACTIVATED", current.id, nextVersion, now, {
            priorAccess: current.accessSetting,
            priorLifecycle: currentRep.lifecycleStatus,
            priorProviderLink: "LINKED",
            resultingAccess: input.accessSetting,
            resultingLifecycle: rep.lifecycleStatus,
            resultingProviderLink: "LINKED",
            targetRepId: rep.id,
          });
        }
      }
      if (current.activationAuthorization && !current.activationAuthorization.consumedAt) {
        setAudit(transaction, this.firestore, actor, "ONBOARDING_ACTIVATION_AUTHORIZATION_INVALIDATED", current.id, nextVersion, now, {
          activationAuthorizationId: current.activationAuthorization.authorizationId,
          activationAuthorizationVersion: current.activationAuthorization.setupVersion,
          reason: "SETUP_VERSION_CHANGED",
          targetRepId: current.activationAuthorization.repId,
        });
      }
      const issuedAuthorization = userUpdate.activationAuthorization;
      if (issuedAuthorization && typeof issuedAuthorization === "object" &&
        "authorizationId" in issuedAuthorization) {
        setAudit(transaction, this.firestore, actor, "ONBOARDING_ACTIVATION_AUTHORIZATION_ISSUED", current.id, nextVersion, now, {
          activationAuthorizationId: issuedAuthorization.authorizationId,
          activationAuthorizationVersion: issuedAuthorization.setupVersion,
          reason: "PENDING_REP_AWAITING_FIRST_SIGN_IN",
          targetRepId: issuedAuthorization.repId,
        });
      }
      if (actor.userId !== current.id) {
        transaction.update(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId), {
          hasAdministrativeHistory: true,
        });
      }

      const updated: AgencySetupUserRecord = {
        ...current,
        accessSetting: input.accessSetting,
        approvedEmail: email,
        displayName: input.displayName.trim(),
        hireDate: personHireDate || undefined,
        pronouns: input.pronouns === undefined ? current.pronouns : input.pronouns ?? undefined,
        draft: false,
        ...(hasRepParticipation(targetParticipation) && rep && mappingRef ? { repId: rep.id, mappingId: mappingRef.id } : {}),
        role: input.role,
        repParticipation,
        repParticipationRecoveryRequired: current.repParticipationRecoveryRequired || unresolvedMappingPreserved,
        setupIssue: undefined,
        setupVersion: nextVersion,
        status,
      };
      return { ...toAgencySetupUserDto(updated, rep ?? ((input.role === "ADMIN" || input.role === "MANAGER") ? currentRep : undefined), undefined, resultingTemplateVersion),
        ...(goalPlan ? { personGoals: goalPlan.state } : {}) };
    });
  }

  async upgradeAdminTemplate(actor: AgencySetupActor, input: AdminTemplateUpgradeInput) {
    if (!isCreateRequestId(input.requestId) ||
      typeof input.userId !== "string" || !input.userId.trim() || input.userId.includes("/") ||
      !Number.isInteger(input.setupVersion) || input.setupVersion < 0 ||
      (input.templateVersion !== LEGACY_ROLE_TEMPLATE_VERSION && input.templateVersion !== LOCKED_ROLE_TEMPLATE_VERSION) ||
      input.confirmation !== ADMIN_TEMPLATE_UPGRADE_CONFIRMATION) {
      throw new AgencySetupError("VALIDATION_FAILED");
    }
    if (actor.userId === input.userId) throw new AgencySetupError("FORBIDDEN");

    const users = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users);
    const targetRef = users.doc(input.userId);
    const assignmentRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(input.userId);
    const requestRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.templateUpgradeRequests)
      .doc(templateUpgradeRequestDocumentId(actor.agencyId, input.requestId));

    return this.firestore.runTransaction(async (transaction) => {
      await assertActorInTransaction(transaction, this.firestore, actor, TEMPLATE_UPGRADE_PERMISSIONS);
      const [requestSnapshot, targetSnapshot, assignmentSnapshot] = await Promise.all([
        transaction.get(requestRef), transaction.get(targetRef), transaction.get(assignmentRef),
      ]);
      const target = parseUser(targetSnapshot);
      if (target.agencyId !== actor.agencyId) throw new AgencySetupError("NOT_FOUND");
      if (!target.providerUid) throw new AgencySetupError("FORBIDDEN");
      const [binding, reservation, providerUsers] = await Promise.all([
        transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings)
          .doc(providerBindingDocumentId(target.providerUid))),
        transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations)
          .doc(reservationDocumentId(target.approvedEmail))),
        transaction.get(users.where("providerUid", "==", target.providerUid).limit(2)),
      ]);
      assertActorContext(target, {
        agencyId: target.agencyId, providerUid: target.providerUid, userId: target.id,
      }, assignmentSnapshot, binding, reservation, providerUsers, []);
      if (target.activationAuthorization && !target.activationAuthorization.consumedAt) {
        throw new AgencySetupError("SETUP_INTEGRITY_CONFLICT");
      }
      const assignment = assignmentSnapshot.data()!;
      const marker = requestSnapshot.data();
      if (requestSnapshot.exists) {
        if (marker?.agencyId !== actor.agencyId || marker.actorUserId !== actor.userId ||
          marker.userId !== input.userId || marker.baseVersion !== input.setupVersion ||
          marker.baseTemplateVersion !== input.templateVersion || marker.resultTemplateVersion !== LOCKED_ROLE_TEMPLATE_VERSION) {
          throw new AgencySetupError("TEMPLATE_UPGRADE_REQUEST_CONFLICT");
        }
        if (target.setupVersion !== marker.resultVersion || assignment.templateVersion !== LOCKED_ROLE_TEMPLATE_VERSION) {
          throw new AgencySetupError("VERSION_CONFLICT");
        }
        return { changed: true, setupVersion: target.setupVersion, templateVersion: LOCKED_ROLE_TEMPLATE_VERSION, userId: target.id };
      }
      if (target.setupVersion !== input.setupVersion || assignment.templateVersion !== input.templateVersion) {
        throw new AgencySetupError("VERSION_CONFLICT");
      }
      // Standard Admin rights no longer need an assignment transition. Keep the
      // historical receipt branch above, but never create another upgrade or audit.
      return { changed: false, setupVersion: target.setupVersion,
        templateVersion: input.templateVersion, userId: target.id };
    });
  }

  async bindFirstSignIn(identity: FirstSignInIdentity): Promise<FirstSignInLinkResult> {
    const providerUid = identity.providerUid.trim();
    const email = identity.verifiedEmail ? canonicalizeApprovedEmail(identity.verifiedEmail) : "";
    if (!providerUid || identity.signInProvider !== "google.com" || !identity.emailVerified || !email) {
      return "NO_PREPARED_MATCH";
    }
    const bindingRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings).doc(providerBindingDocumentId(providerUid));
    const reservationRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.emailReservations).doc(reservationDocumentId(email));
    const deletedProviderRef = this.firestore.collection(DELETED_PROVIDER_CUTOFFS)
      .doc(deletedProviderCutoffDocumentId(providerUid));
    const deletedEmailRef = this.firestore.collection(DELETED_EMAIL_CUTOFFS)
      .doc(deletedEmailCutoffDocumentId(email));

    return this.firestore.runTransaction(async (transaction) => {
      const [bindingSnapshot, reservationSnapshot, providerUsers, deletedProvider, deletedEmail] = await Promise.all([
        transaction.get(bindingRef),
        transaction.get(reservationRef),
        transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).where("providerUid", "==", providerUid).limit(2)),
        transaction.get(deletedProviderRef),
        transaction.get(deletedEmailRef),
      ]);
      for (const cutoffSnapshot of [deletedProvider, deletedEmail]) {
        if (!cutoffSnapshot.exists) continue;
        const cutoff = cutoffSnapshot.data()?.cutoffEpochSeconds;
        if (!Number.isInteger(cutoff) || typeof cutoff !== "number" || cutoff < 0) {
          throw new AgencySetupError("FIRST_SIGN_IN_CONFLICT");
        }
        if (!Number.isInteger(identity.authTimeSeconds) || identity.authTimeSeconds! <= cutoff) {
          return "SESSION_TOO_OLD";
        }
      }
      if (bindingSnapshot.exists) {
        const binding = bindingSnapshot.data();
        if (binding?.providerUid !== providerUid || providerUsers.docs.length !== 1 ||
          providerUsers.docs[0].id !== binding.userId) {
          throw new AgencySetupError("FIRST_SIGN_IN_CONFLICT");
        }
        const boundUser = parseUser(providerUsers.docs[0]);
        const boundData = providerUsers.docs[0].data();
        if (boundUser.agencyId !== binding.agencyId || boundUser.providerUid !== providerUid) {
          throw new AgencySetupError("FIRST_SIGN_IN_CONFLICT");
        }
        if (!optionalString(boundData, "approvedEmail") || canonicalizeApprovedEmail(boundData.approvedEmail) !== email) return "NO_PREPARED_MATCH";
        if (boundUser.operationalStatus !== "OPERATIONAL") return "NOT_READY";
        if (boundUser.status !== "ACTIVE" || boundUser.accessSetting === "INACTIVE") return "INACTIVE";
        if (boundData.accessSetting !== "READY_FOR_FIRST_SIGN_IN" || boundData.draft !== false || boundData.setupIssue) return "NOT_READY";
        return "ALREADY_BOUND";
      }
      if (providerUsers.docs.length > 1) throw new AgencySetupError("FIRST_SIGN_IN_CONFLICT");
      if (providerUsers.docs.length === 1) {
        const existing = parseUser(providerUsers.docs[0]);
        const existingData = providerUsers.docs[0].data();
        if (!optionalString(existingData, "approvedEmail") || canonicalizeApprovedEmail(existingData.approvedEmail) !== email) return "NO_PREPARED_MATCH";
        if (existing.status !== "ACTIVE" || existing.accessSetting === "INACTIVE") return "INACTIVE";
        if (existing.operationalStatus !== "OPERATIONAL" || existingData.accessSetting !== "READY_FOR_FIRST_SIGN_IN" || existingData.draft !== false || existingData.setupIssue) {
          return "NOT_READY";
        }
        if (existing.role !== "REP" || !existing.repId || !existing.mappingId) return "NOT_READY";
        const repRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(existing.repId);
        const mappings = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings);
        const mappingRef = mappings.doc(existing.mappingId);
        const [repSnapshot, mappingSnapshot, mappingsForUser, mappingsForRep] = await Promise.all([
          transaction.get(repRef),
          transaction.get(mappingRef),
          transaction.get(mappings.where("userId", "==", existing.id)),
          transaction.get(mappings.where("repId", "==", existing.repId)),
        ]);
        if (!hasExactRepMappingContext({
          mappingSnapshot,
          mappingsForRep,
          mappingsForUser,
          repSnapshot,
          user: existing,
        })) {
          return "NOT_READY";
        }
        const existingRep = parseRep(repSnapshot);
        if (existingRep.operationalStatus !== "OPERATIONAL" || existingRep.lifecycleStatus !== "ACTIVE") {
          return "NOT_READY";
        }
        const now = Timestamp.now();
        transaction.set(bindingRef, {
          agencyId: existing.agencyId,
          canonicalEmail: existing.approvedEmail || existing.verifiedEmail || email,
          createdAt: now,
          providerUid,
          userId: existing.id,
        });
        setAudit(transaction, this.firestore, { agencyId: existing.agencyId, userId: "SYSTEM" }, "PROVIDER_LINKED", existing.id, existing.setupVersion, now, {
          authenticatedPrincipalUid: providerUid,
          priorBinding: "MISSING",
          priorProviderLink: "LINKED",
          providerUid,
          reason: "PR240_COMPATIBILITY_BINDING_BACKFILL",
          resultingBinding: "LINKED",
          resultingProviderLink: "LINKED",
        });
        return "ALREADY_BOUND";
      }
      if (!reservationSnapshot.exists) return "NO_PREPARED_MATCH";
      const userId = reservationSnapshot.data()?.userId;
      if (typeof userId !== "string" || !userId) throw new AgencySetupError("FIRST_SIGN_IN_CONFLICT");
      const userRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc(userId);
      const assignmentRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(userId);
      const [userSnapshot, assignmentSnapshot, preparedUsers] = await Promise.all([
        transaction.get(userRef),
        transaction.get(assignmentRef),
        transaction.get(this.firestore.collection(AGENCY_SETUP_COLLECTIONS.users).where("approvedEmail", "==", email).limit(2)),
      ]);
      const user = parseUser(userSnapshot);
      const preparedData = userSnapshot.data()!;
      if (preparedUsers.docs.length !== 1 || preparedUsers.docs[0].id !== user.id ||
        reservationSnapshot.data()?.canonicalEmail !== email ||
        reservationSnapshot.data()?.agencyId !== user.agencyId || reservationSnapshot.data()?.status !== "RESERVED") {
        throw new AgencySetupError("FIRST_SIGN_IN_CONFLICT");
      }
      if (user.providerUid) {
        if (user.providerUid !== providerUid) throw new AgencySetupError("PROVIDER_ALREADY_CONNECTED");
        return "ALREADY_BOUND";
      }
      if (user.status !== "ACTIVE" || user.accessSetting === "INACTIVE") return "INACTIVE";
      if (user.operationalStatus !== "OPERATIONAL" || preparedData.draft !== false ||
        preparedData.accessSetting !== "READY_FOR_FIRST_SIGN_IN" ||
        preparedData.approvedEmail !== email || preparedData.setupIssue) return "NOT_READY";
      assertRoleAssignment(assignmentSnapshot.data(), user, []);

      let repRef;
      let rep: AgencySetupRepProfileRecord | undefined;
      if (hasRepParticipation(user)) {
        if (user.repParticipationRecoveryRequired || !user.repId || !user.mappingId) return "NOT_READY";
        repRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(user.repId);
        const mappingRef = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings).doc(user.mappingId);
        const mappings = this.firestore.collection(AGENCY_SETUP_COLLECTIONS.mappings);
        const [repSnapshot, mappingSnapshot, mappingsForUser, mappingsForRep] = await Promise.all([
          transaction.get(repRef),
          transaction.get(mappingRef),
          transaction.get(mappings.where("userId", "==", user.id)),
          transaction.get(mappings.where("repId", "==", user.repId)),
        ]);
        if (!hasExactRepMappingContext({
          mappingSnapshot,
          mappingsForRep,
          mappingsForUser,
          repSnapshot,
          user,
        })) {
          return "NOT_READY";
        }
        rep = parseRep(repSnapshot);
        if (rep.operationalStatus !== "OPERATIONAL") return "NOT_READY";
        if (!isIsoCalendarDate(rep.hireDate)) return "NOT_READY";
        if (rep.lifecycleStatus === "PENDING") {
          const expected = {
            authorizationId: activationAuthorizationId(user.id, user.setupVersion),
            agencyId: user.agencyId,
            approvedEmail: user.approvedEmail,
            mappingId: user.mappingId,
            repId: user.repId,
            role: user.role as "REP" | "ADMIN" | "MANAGER",
            ...(user.role !== "REP" ? { repParticipation: true } : {}),
            setupVersion: user.setupVersion,
            userId: user.id,
          };
          if (!activationAuthorizationMatches(user.activationAuthorization, expected)) return "NOT_READY";
        } else if (rep.lifecycleStatus !== "ACTIVE") {
          return "NOT_READY";
        }
      }

      const now = Timestamp.now();
      const pendingRepActivated = Boolean(repRef && rep?.lifecycleStatus === "PENDING");
      if (pendingRepActivated && repRef) {
        transaction.update(repRef, { lifecycleStatus: "ACTIVE", updatedAt: now });
      }
      transaction.set(bindingRef, {
        agencyId: user.agencyId,
        canonicalEmail: email,
        createdAt: now,
        providerUid,
        userId: user.id,
      });
      transaction.update(userRef, {
        ...(user.activationAuthorization
          ? { activationAuthorization: { ...user.activationAuthorization, consumedAt: now } }
          : {}),
        emailVerified: true,
        providerUid,
        setupIssue: FieldValue.delete(),
        updatedAt: now,
        verifiedEmail: email,
      });
      if (repRef && rep) appendCompetitionJournal(transaction, this.firestore, {
        kind: "LIFECYCLE", agencyId: user.agencyId, repId: repRef.id,
        entityKey: userRef.path, actorUserId: user.id, sourceVersion: `${user.setupVersion}:PROVIDER_LINKED`,
        value: { rep: { ...rep, lifecycleStatus: "ACTIVE" },
          user: { id: user.id, role: user.role, status: user.status, accessSetting: user.accessSetting,
            operationalStatus: user.operationalStatus, draft: user.draft,
            repParticipation: hasRepParticipation(user) }, eligible: true },
      });
      const linkAuditContext = {
        authenticatedPrincipalUid: providerUid,
        priorAccess: user.accessSetting,
        priorApprovedEmail: user.approvedEmail,
        priorProviderLink: "NOT_LINKED",
        priorRole: user.role,
        providerUid,
        resultingAccess: user.accessSetting,
        resultingApprovedEmail: email,
        resultingProviderLink: "LINKED",
        resultingRole: user.role,
        targetRepId: user.repId ?? null,
      };
      setAudit(transaction, this.firestore, { agencyId: user.agencyId, userId: "SYSTEM" }, "PROVIDER_LINKED", user.id, user.setupVersion, now, linkAuditContext);
      setAudit(transaction, this.firestore, { agencyId: user.agencyId, userId: "SYSTEM" }, "ACCESS_ACTIVATED", user.id, user.setupVersion, now, linkAuditContext);
      if (pendingRepActivated && user.activationAuthorization) {
        setAudit(transaction, this.firestore, { agencyId: user.agencyId, userId: "SYSTEM" }, "REP_LIFECYCLE_ACTIVATED", user.id, user.setupVersion, now, {
          ...linkAuditContext,
          priorLifecycle: "PENDING",
          resultingLifecycle: "ACTIVE",
        });
        setAudit(transaction, this.firestore, { agencyId: user.agencyId, userId: "SYSTEM" }, "ONBOARDING_ACTIVATION_AUTHORIZATION_CONSUMED", user.id, user.setupVersion, now, {
          ...linkAuditContext,
          activationAuthorizationId: user.activationAuthorization.authorizationId,
          activationAuthorizationVersion: user.activationAuthorization.setupVersion,
          reason: "VERIFIED_FIRST_GOOGLE_SIGN_IN",
        });
      }
      return "LINKED";
    });
  }
}

export function createFirestoreAgencySetupService(
  firestore: Firestore = getFirebaseAdminFirestore(),
  clock?: () => Date,
): AgencySetupService {
  return new FirestoreAgencySetupService(firestore, clock);
}
