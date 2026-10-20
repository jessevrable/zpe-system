import "server-only";

import { createHash } from "node:crypto";
import type { Firestore } from "firebase-admin/firestore";
import { getFirebaseAdminFirestore } from "../firebase/admin";

/** Kept after a ZPE account is deleted so an older Google session cannot regain access. */
export const DELETED_PROVIDER_CUTOFFS = "zpeAgencySetupDeletedProviderCutoffs";
export const DELETED_EMAIL_CUTOFFS = "zpeAgencySetupDeletedEmailCutoffs";
export const DELETED_USER_IDS = "zpeAgencySetupDeletedUserIds";
export const DELETED_REP_IDS = "zpeAgencySetupDeletedRepIds";
export const DELETION_AUDIT_EVENTS = "zpeAgencySetupDeletionAuditEvents";

export function deletedProviderCutoffDocumentId(providerUid: string): string {
  return createHash("sha256")
    .update(`zpe-deleted-provider-cutoff:${providerUid}`)
    .digest("hex");
}

export function deletedEmailCutoffDocumentId(canonicalEmail: string): string {
  return createHash("sha256")
    .update(`zpe-deleted-email-cutoff:${canonicalEmail}`)
    .digest("hex");
}

function parseCutoff(value: unknown, invalidReason: string): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
    throw new Error(invalidReason);
  }
  return value;
}

export async function readDeletedProviderCutoff(
  providerUid: string,
  firestore: Pick<Firestore, "collection"> = getFirebaseAdminFirestore(),
): Promise<number | undefined> {
  const snapshot = await firestore.collection(DELETED_PROVIDER_CUTOFFS)
    .doc(deletedProviderCutoffDocumentId(providerUid)).get();
  if (!snapshot.exists) return undefined;
  return parseCutoff(snapshot.data()?.cutoffEpochSeconds, "INVALID_DELETED_PROVIDER_CUTOFF");
}

/** A deleted unlinked setup also requires a new verified sign-in before email reuse. */
export async function readDeletedEmailCutoff(
  canonicalEmail: string,
  firestore: Pick<Firestore, "collection"> = getFirebaseAdminFirestore(),
): Promise<number | undefined> {
  const snapshot = await firestore.collection(DELETED_EMAIL_CUTOFFS)
    .doc(deletedEmailCutoffDocumentId(canonicalEmail)).get();
  if (!snapshot.exists) return undefined;
  return parseCutoff(snapshot.data()?.cutoffEpochSeconds, "INVALID_DELETED_EMAIL_CUTOFF");
}
