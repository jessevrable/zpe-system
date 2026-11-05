import "server-only";
import type { DocumentData, Firestore, QueryDocumentSnapshot, Transaction } from "firebase-admin/firestore";
import { getActivityEditWindow, isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";
import { canonicalizeApprovedEmail, AGENCY_SETUP_COLLECTIONS,
  isCompatibleRoleTemplateVersion, roleHasPermissions } from "../agency-setup/domain";
import { assertActorInTransaction, type AgencySetupActor } from "../agency-setup/firestore-service";
import { DELETED_EMAIL_CUTOFFS, DELETED_PROVIDER_CUTOFFS, DELETED_REP_IDS, DELETED_USER_IDS,
  deletedEmailCutoffDocumentId, deletedProviderCutoffDocumentId } from "../agency-setup/deletion-guard";
import { resolveAppAdmission } from "../auth/app-admission";
import { resolveOperationalIdentity, type OperationalIdentityStore, type OperationalUser,
  type OperationalRep, type OperationalUserRepMapping } from "../auth/operational-identity";
import { WorkingCalendarError, validCalendarId, validCalendarIdentityId } from "./domain";
import { isWorkingCalendarMonthKey } from "../../working-calendar/types";

export type WorkingCalendarActor = AgencySetupActor & { approvedEmail: string; role: "REP" | "ADMIN" | "MANAGER" };

const string = (data: DocumentData, key: string): string => {
  const value = data[key];
  if (typeof value !== "string" || !value.trim()) throw new WorkingCalendarError("FORBIDDEN");
  return value.trim();
};
function user(doc: QueryDocumentSnapshot): OperationalUser {
  const data = doc.data();
  return { ...data, id: doc.id, providerUid: string(data, "providerUid"),
    displayName: string(data, "displayName"), agencyId: string(data, "agencyId"),
    approvedEmail: string(data, "approvedEmail"), role: string(data, "role") as OperationalUser["role"],
    status: string(data, "status") as OperationalUser["status"],
    operationalStatus: string(data, "operationalStatus") as OperationalUser["operationalStatus"] };
}
function mapping(doc: QueryDocumentSnapshot): OperationalUserRepMapping {
  const data = doc.data();
  if (typeof data.active !== "boolean" || typeof data.primary !== "boolean") throw new WorkingCalendarError("FORBIDDEN");
  return { id: doc.id, userId: string(data, "userId"), repId: string(data, "repId"),
    agencyId: string(data, "agencyId"), status: string(data, "status") as OperationalUserRepMapping["status"],
    active: data.active, primary: data.primary };
}

/** Reuse the existing identity resolver with reads inside the same authoritative transaction. */
function identityStore(tx: Transaction, db: Firestore): OperationalIdentityStore {
  return {
    async findUsersByProviderUid(providerUid) {
      const snapshot = await tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.users).where("providerUid", "==", providerUid).limit(2));
      return snapshot.docs.map(user);
    },
    async findMappingsByUserId(userId) {
      return (await tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.mappings).where("userId", "==", userId))).docs.map(mapping);
    },
    async findMappingsByRepId(repId) {
      return (await tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.mappings).where("repId", "==", repId))).docs.map(mapping);
    },
    async findRepById(repId) {
      const [doc, removed] = await Promise.all([
        tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(repId)),
        tx.get(db.collection(DELETED_REP_IDS).doc(repId)),
      ]);
      if (!doc.exists || removed.exists) return undefined;
      const data = doc.data()!;
      return { ...data, id: doc.id, displayName: string(data, "displayName"), agencyId: string(data, "agencyId"),
        lifecycleStatus: string(data, "lifecycleStatus") as OperationalRep["lifecycleStatus"],
        operationalStatus: string(data, "operationalStatus") as OperationalRep["operationalStatus"] };
    },
    async findRoleAssignmentByUserId(userId) {
      const doc = await tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).doc(userId));
      if (!doc.exists) return undefined;
      const data = doc.data()!;
      return { userId: string(data, "userId"), agencyId: string(data, "agencyId"),
        roleId: string(data, "roleId"), status: string(data, "status"), templateVersion: data.templateVersion };
    },
  };
}

export async function assertWorkingCalendarAuthority(tx: Transaction, db: Firestore,
  actor: WorkingCalendarActor, targetRepId: string | undefined, writing: boolean, dateKey: string | undefined, now: Date,
  selectedMonth?: string,
): Promise<string> {
  if (!validCalendarIdentityId(actor.userId) || !validCalendarIdentityId(actor.agencyId) || !actor.providerUid ||
    !actor.approvedEmail || (actor.role !== "REP" && actor.role !== "ADMIN" && actor.role !== "MANAGER")) throw new WorkingCalendarError("FORBIDDEN");
  const window = getActivityEditWindow(now);
  if (!window || (writing && (!dateKey || !isCalendarDateKey(dateKey) ||
    (selectedMonth === undefined ? dateKey > window.today :
      !isWorkingCalendarMonthKey(selectedMonth) || selectedMonth > window.today.slice(0, 7) ||
      dateKey.slice(0, 7) !== selectedMonth))))
    throw new WorkingCalendarError("INVALID");
  const deletedUser = await tx.get(db.collection(DELETED_USER_IDS).doc(actor.userId));
  if (deletedUser.exists) throw new WorkingCalendarError("FORBIDDEN");
  if (actor.role === "ADMIN") {
    const current = await assertActorInTransaction(tx, db, actor, targetRepId === undefined ? [] :
      writing ? ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"] : ["VIEW_REP_ACTIVITY"]);
    if (canonicalizeApprovedEmail(current.approvedEmail) !== actor.approvedEmail) throw new WorkingCalendarError("FORBIDDEN");
  }
  if (targetRepId !== undefined) {
    if (actor.role !== "ADMIN" || !validCalendarId(targetRepId)) throw new WorkingCalendarError("FORBIDDEN");
    const [target, removed] = await Promise.all([
      tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(targetRepId)),
      tx.get(db.collection(DELETED_REP_IDS).doc(targetRepId)),
    ]);
    const data = target.data();
    if (!target.exists || removed.exists || data?.agencyId !== actor.agencyId ||
      data.lifecycleStatus !== "ACTIVE" || data.operationalStatus !== "OPERATIONAL" ||
      typeof data.displayName !== "string" || !data.displayName.trim()) throw new WorkingCalendarError("FORBIDDEN");
    return targetRepId;
  }

  const store = identityStore(tx, db);
  const [admission, providerCutoff, emailCutoff] = await Promise.all([
    resolveAppAdmission({ identity: { providerUid: actor.providerUid, verifiedEmail: actor.approvedEmail,
      emailVerified: true, signInProvider: "google.com", authTimeSeconds: actor.authTimeSeconds }, store }),
    tx.get(db.collection(DELETED_PROVIDER_CUTOFFS).doc(deletedProviderCutoffDocumentId(actor.providerUid))),
    tx.get(db.collection(DELETED_EMAIL_CUTOFFS).doc(deletedEmailCutoffDocumentId(actor.approvedEmail))),
  ]);
  for (const cutoffDoc of [providerCutoff, emailCutoff]) {
    if (!cutoffDoc.exists) continue;
    const cutoff = cutoffDoc.data()?.cutoffEpochSeconds;
    if (typeof cutoff !== "number" || !Number.isInteger(cutoff) || cutoff < 0 ||
      !Number.isInteger(actor.authTimeSeconds) || actor.authTimeSeconds! <= cutoff) throw new WorkingCalendarError("FORBIDDEN");
  }
  if (!admission.ok || admission.user.id !== actor.userId || admission.user.agencyId !== actor.agencyId ||
    admission.user.role !== actor.role) throw new WorkingCalendarError("FORBIDDEN");
  const required = writing ? ["VIEW_OWN_ACTIVITY", "EDIT_OWN_RECENT_ACTIVITY"] as const : ["VIEW_OWN_ACTIVITY"] as const;
  const assignment = await store.findRoleAssignmentByUserId?.(actor.userId);
  if (!assignment || assignment.userId !== actor.userId || assignment.agencyId !== actor.agencyId ||
    assignment.roleId !== actor.role || assignment.status !== "ACTIVE" ||
    !isCompatibleRoleTemplateVersion(assignment.templateVersion) ||
    (actor.role === "ADMIN" && !roleHasPermissions(actor.role, required, assignment.templateVersion)))
    throw new WorkingCalendarError("FORBIDDEN");
  const own = await resolveOperationalIdentity({ providerUid: actor.providerUid, store, requiredCapabilities: required });
  if (!own.ok || own.context.user.id !== actor.userId || own.context.user.agencyId !== actor.agencyId ||
    own.context.role !== actor.role) throw new WorkingCalendarError("FORBIDDEN");
  if (writing && dateKey! < window.firstEditableDay) throw new WorkingCalendarError("FORBIDDEN");
  return own.context.rep.id;
}
