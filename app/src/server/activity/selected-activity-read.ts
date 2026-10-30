import "server-only";
import type { Firestore, Transaction } from "firebase-admin/firestore";
import { assertActorInTransaction, type AgencySetupActor } from "../agency-setup/firestore-service";
import type { AgencySetupPermission } from "../agency-setup/domain";
import { DELETED_REP_IDS } from "../agency-setup/deletion-guard";
import { ActivityTruthWriteError, AdminActivityTargetError, parseStoredRow } from "./activity-truth-write";
import { activityMetricFields } from "../../august-mvp-shell/activity/validation";
import type { ActivityOfficialRow } from "../../august-mvp-shell/activity/types";

export type SelectedActivityTarget = { id: string; displayName: string };
export function isEligibleActivityTarget(data: FirebaseFirestore.DocumentData | undefined, agencyId: string): boolean {
  return data?.agencyId === agencyId && data.lifecycleStatus === "ACTIVE" &&
    data.operationalStatus === "OPERATIONAL" && typeof data.displayName === "string" && !!data.displayName.trim();
}

export function assertReadableAdminRow(row: ActivityOfficialRow, documentId: string, repId: string): void {
  if (!row || typeof row !== "object" || row.date !== documentId ||
    !/^\d{4}-\d{2}-\d{2}$/.test(row.date) ||
    row.id !== `production-activity-${repId}-${row.date}` ||
    row.activityOwnerRep?.repId !== repId || !row.actingUser?.userId ||
    typeof row.householdDetail !== "string" ||
    !Number.isSafeInteger(row.editCount) || row.editCount < 0 ||
    typeof row.updatedAt !== "string" || !row.updatedAt ||
    !row.values || typeof row.values !== "object" ||
    !row.detailCompletion || typeof row.detailCompletion !== "object" ||
    [row.detailCompletion.soldAllstatePremiumProvided,
      row.detailCompletion.soldNonAllstatePremiumProvided,
      row.detailCompletion.householdDetailProvided].some((value) => typeof value !== "boolean") ||
    activityMetricFields.some((field) => !Number.isFinite(row.values[field.key]) ||
      row.values[field.key] < 0 || (field.kind === "whole" && !Number.isSafeInteger(row.values[field.key])))) {
    throw new ActivityTruthWriteError("SCHEMA_OR_VERSION_MISMATCH", "Stored Activity day is incomplete or inconsistent.");
  }
}


export async function assertSelectedActivityTarget(tx: Transaction, db: Firestore, actor: AgencySetupActor,
  repId: string, required: readonly AgencySetupPermission[] = ["VIEW_REP_ACTIVITY"]): Promise<SelectedActivityTarget> {
  await assertActorInTransaction(tx, db, actor, required);
  const [rep, removed] = await Promise.all([tx.get(db.collection("zpeOperationalReps").doc(repId)),
    tx.get(db.collection(DELETED_REP_IDS).doc(repId))]);
  if (removed.exists || !rep.exists || !isEligibleActivityTarget(rep.data(), actor.agencyId))
    throw new AdminActivityTargetError("Selected Rep access is unavailable.");
  return { id: repId, displayName: rep.data()!.displayName as string };
}

/** Same selected-Rep read boundary for Activity and the separately authorized Stats consumer. */
export async function readSelectedActivityTargets(db: Firestore, actor: AgencySetupActor): Promise<SelectedActivityTarget[]> {
  // Keep roster behavior unchanged; every selected data read is reverified transactionally below.
  const snapshot = await db.collection("zpeOperationalReps").where("agencyId", "==", actor.agencyId).get();
  const candidates = snapshot.docs.filter((doc) => isEligibleActivityTarget(doc.data(), actor.agencyId));
  const removed = await Promise.all(candidates.map((doc) => db.collection(DELETED_REP_IDS).doc(doc.id).get()));
  return candidates.filter((_doc, index) => !removed[index].exists)
    .map((doc) => ({ id: doc.id, displayName: doc.data().displayName as string }))
    .sort((a, b) => a.displayName.localeCompare(b.displayName));
}

export async function readSelectedActivityRows(db: Firestore, actor: AgencySetupActor, repId: string,
  required: readonly AgencySetupPermission[] = ["VIEW_REP_ACTIVITY"]): Promise<{ target: SelectedActivityTarget; rows: ActivityOfficialRow[] }> {
  const result = await db.runTransaction(async (tx) => {
    const target = await assertSelectedActivityTarget(tx, db, actor, repId, required);
    const saved = await tx.get(db.collection("zpeFirstActivityTruthSliceReps").doc(repId).collection("activityRows"));
    return { target, documents: saved.docs.map((doc) => ({ id: doc.id, data: doc.data() })) };
  });
  const rows = result.documents.map(({ id, data }) => {
    const row = parseStoredRow({ fields: { rowJson: { stringValue: data.rowJson } } });
    assertReadableAdminRow(row, id, repId); return row;
  }).sort((a, b) => b.date.localeCompare(a.date));
  return { target: result.target, rows };
}
