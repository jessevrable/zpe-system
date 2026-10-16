import "server-only";

import type { DocumentData, QueryDocumentSnapshot, Firestore } from "firebase-admin/firestore";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import type {
  OperationalIdentityStore,
  OperationalRep,
  OperationalUser,
  OperationalUserRepMapping,
} from "./operational-identity";

export const OPERATIONAL_IDENTITY_COLLECTIONS = {
  mappings: "zpeOperationalUserRepMappings",
  reps: "zpeOperationalReps",
  users: "zpeOperationalUsers",
} as const;

function requireString(data: DocumentData, field: string): string {
  const value = data[field];

  if (typeof value !== "string" || !value.trim()) {
    throw new Error("OPERATIONAL_IDENTITY_RECORD_INVALID");
  }

  return value.trim();
}

function requireBoolean(data: DocumentData, field: string): boolean {
  const value = data[field];

  if (typeof value !== "boolean") {
    throw new Error("OPERATIONAL_IDENTITY_RECORD_INVALID");
  }

  return value;
}

function optionalString(data: DocumentData, field: string): string | undefined {
  const value = data[field];

  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function optionalBoolean(data: DocumentData, field: string): boolean | undefined {
  const value = data[field];

  return typeof value === "boolean" ? value : undefined;
}

function parseUser(document: QueryDocumentSnapshot): OperationalUser {
  const data = document.data();

  return {
    id: document.id,
    providerUid: optionalString(data, "providerUid"),
    displayName: requireString(data, "displayName"),
    verifiedEmail: optionalString(data, "verifiedEmail"),
    emailVerified: optionalBoolean(data, "emailVerified"),
    approvedEmail: optionalString(data, "approvedEmail"),
    accessSetting: optionalString(data, "accessSetting") as OperationalUser["accessSetting"],
    draft: optionalBoolean(data, "draft"),
    setupIssue: optionalString(data, "setupIssue"),
    agencyId: requireString(data, "agencyId"),
    status: requireString(data, "status") as OperationalUser["status"],
    operationalStatus: requireString(
      data,
      "operationalStatus",
    ) as OperationalUser["operationalStatus"],
    role: requireString(data, "role") as OperationalUser["role"],
    repParticipation: data.repParticipation === true,
    repParticipationRecoveryRequired: data.repParticipationRecoveryRequired === true,
    repId: optionalString(data, "repId"),
    mappingId: optionalString(data, "mappingId"),
  };
}

function parseMapping(document: QueryDocumentSnapshot): OperationalUserRepMapping {
  const data = document.data();

  return {
    id: document.id,
    userId: requireString(data, "userId"),
    repId: requireString(data, "repId"),
    agencyId: requireString(data, "agencyId"),
    status: requireString(data, "status") as OperationalUserRepMapping["status"],
    active: requireBoolean(data, "active"),
    primary: requireBoolean(data, "primary"),
  };
}

function parseRep(document: QueryDocumentSnapshot): OperationalRep {
  const data = document.data();

  return {
    id: document.id,
    displayName: requireString(data, "displayName"),
    agencyId: requireString(data, "agencyId"),
    lifecycleStatus: requireString(
      data,
      "lifecycleStatus",
    ) as OperationalRep["lifecycleStatus"],
    hireDate: optionalString(data, "hireDate"),
    operationalStatus: requireString(
      data,
      "operationalStatus",
    ) as OperationalRep["operationalStatus"],
  };
}

export function createFirestoreOperationalIdentityStore(firestore: Firestore = getFirebaseAdminFirestore()): OperationalIdentityStore {

  return {
    async findUsersByProviderUid(providerUid) {
      const snapshot = await firestore
        .collection(OPERATIONAL_IDENTITY_COLLECTIONS.users)
        .where("providerUid", "==", providerUid)
        .limit(2)
        .get();

      return snapshot.docs.map(parseUser);
    },

    async findMappingsByUserId(userId) {
      const snapshot = await firestore
        .collection(OPERATIONAL_IDENTITY_COLLECTIONS.mappings)
        .where("userId", "==", userId)
        .get();

      return snapshot.docs.map(parseMapping);
    },

    async findRepById(repId) {
      const snapshot = await firestore
        .collection(OPERATIONAL_IDENTITY_COLLECTIONS.reps)
        .doc(repId)
        .get();

      return snapshot.exists
        ? parseRep(snapshot as QueryDocumentSnapshot)
        : undefined;
    },
    async findMappingsByRepId(repId) {
      const snapshot = await firestore.collection(OPERATIONAL_IDENTITY_COLLECTIONS.mappings)
        .where("repId", "==", repId).get();
      return snapshot.docs.map(parseMapping);
    },
    async findRoleAssignmentByUserId(userId) {
      const snapshot = await firestore.collection("zpeAgencySetupRoleAssignments").doc(userId).get();
      const data = snapshot.data();
      if (!snapshot.exists || !data) return undefined;
      return {
        userId: requireString(data, "userId"), agencyId: requireString(data, "agencyId"),
        roleId: requireString(data, "roleId"), status: requireString(data, "status"),
        templateVersion: data.templateVersion,
      };
    },
  };
}
