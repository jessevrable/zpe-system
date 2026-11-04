import "server-only";
import type { DocumentData } from "firebase-admin/firestore";
import { CompetitionError, preciseTime, validId, validIdentityId, validVersion } from "./control";

/** Kept outside competitions: legacy readers require every contest document to
 * contain a complete definition. This guard retains no deleted settings. Legacy
 * writers do not honor it, so rollback after deletion requires compatible code. */
export const DELETED_COMPETITION_DRAFTS = "deletedCompetitionDrafts";
export function deletedDraftVersion(id: string, data: DocumentData | undefined, agencyId: string): number | null {
  if (data === undefined) return null;
  if (data.schemaVersion !== 1 || data.id !== id || data.agencyId !== agencyId || data.state !== "DELETED" ||
    !validId(id) || !validVersion(data.version) || data.version < 2 || !validIdentityId(data.actorUserId) ||
    !validId(data.commandId) || typeof data.fingerprint !== "string" || !/^[a-f0-9]{64}$/.test(data.fingerprint) ||
    Object.keys(data).some(key => !["schemaVersion", "id", "agencyId", "state", "version", "actorUserId", "commandId", "fingerprint", "acceptedAt"].includes(key)))
    throw new CompetitionError("DATA_INVALID");
  preciseTime(data.acceptedAt);
  return data.version;
}

/** The terminal identity dominates any incompatible old-writer resurrection.
 * Quarantine that identity without disabling unrelated competitions or erasing
 * the conflicting record/history. Direct identity reads reject it separately. */
export function availableCompetitionDocs<T extends { id: string }>(contests: readonly T[], guards: readonly { id: string; data(): DocumentData }[], agencyId: string): T[] {
  const deleted = new Set<string>();
  for (const guard of guards) {
    deletedDraftVersion(guard.id, guard.data(), agencyId);
    deleted.add(guard.id);
  }
  return contests.filter(doc => !deleted.has(doc.id));
}
