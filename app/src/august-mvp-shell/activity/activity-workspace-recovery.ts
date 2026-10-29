import {
  listAdminPending, writeAdminPending, replaceMatchingAdminPending, removeMatchingAdminPending,
  type AdminRecoveryRecord, type AdminRecoveryScope,
} from "./admin-activity-recovery";
import {
  listPendingActivity, readPendingActivity, writePendingActivity, removeMatchingPendingActivity,
  type ActivityRecoveryRecord,
} from "./activity-pending-recovery";
import { isActivityDateInsideSelfEditWindow, isBlankEquivalentNumericInput } from "./validation";
import type { ActivityEntryFormValues, ActivityOfficialRow } from "./types";
import { activityMetricFields } from "./validation";

export type ActivityOperationOrigin = "OWN_REP" | "ADMIN";
export type WorkspaceRecoveryRecord = AdminRecoveryRecord & { operationOrigin: ActivityOperationOrigin };

/** Only a candidate for retrying the original command against the server's audit receipt. */
export function workspaceReceiptCandidate(row: ActivityOfficialRow | undefined, record: WorkspaceRecoveryRecord,
  actorId: string): boolean {
  if (!row || row.date !== record.scope.date || row.activityOwnerRep.repId !== record.scope.repId ||
    row.actingUser.userId !== actorId) return false;
  const lineage = record.operationOrigin === "OWN_REP" ? row.selfEntry === true && row.userRepMappingStatus === "RESOLVED_SELF_ENTRY" :
    row.selfEntry === false && row.userRepMappingStatus === (record.origin.expectedAbsent === true ? "ADMIN_CREATE" : "ADMIN_AMENDMENT");
  if (!lineage) return false;
  return record.origin.expectedAbsent === true ? row.editCount === 0 :
    row.id === record.origin.id && row.editCount === record.origin.editCount + 1;
}

/** A rejected command retains its original lane; this resolver is only used when editing starts. */
export function activityOperationOrigin(ownRepId: string | undefined, targetRepId: string, date: string, today: string): ActivityOperationOrigin {
  return ownRepId === targetRepId && isActivityDateInsideSelfEditWindow(date, today) ? "OWN_REP" : "ADMIN";
}

export function normalizeActivityWorkspaceEdit(field: keyof ActivityEntryFormValues, value: string): string {
  const metric = activityMetricFields.find((item) => item.key === field);
  return metric && value.trim() && isBlankEquivalentNumericInput(value, metric.kind) ? "" : value;
}

function ownRecord(record: WorkspaceRecoveryRecord): ActivityRecoveryRecord {
  return { scope: record.scope, values: record.values, updatedAt: record.updatedAt,
    origin: record.origin.expectedAbsent === true ? null : {
      id: record.origin.id, updatedAt: record.origin.updatedAt, editCount: record.origin.editCount,
    } };
}

function sameOwnRecord(current: ActivityRecoveryRecord, expected: ActivityRecoveryRecord): boolean {
  return current.updatedAt === expected.updatedAt && current.scope.agencyId === expected.scope.agencyId &&
    current.scope.userId === expected.scope.userId && current.scope.repId === expected.scope.repId &&
    current.scope.date === expected.scope.date && (current.origin === null ? expected.origin === null :
      expected.origin !== null && current.origin.id === expected.origin.id && current.origin.updatedAt === expected.origin.updatedAt &&
        current.origin.editCount === expected.origin.editCount) &&
    (Object.keys(expected.values) as (keyof ActivityEntryFormValues)[]).every((key) => current.values[key] === expected.values[key]);
}

export function listWorkspacePending(storage: Storage, scope: Omit<AdminRecoveryScope, "date">,
  ownRepId?: string): WorkspaceRecoveryRecord[] {
  const administrative = listAdminPending(storage, scope).map((record) => ({ ...record, operationOrigin: "ADMIN" as const }));
  if (scope.repId !== ownRepId) return administrative;
  const own = listPendingActivity(storage, scope.agencyId, scope.userId, scope.repId).map((record): WorkspaceRecoveryRecord => ({
    ...record, operationOrigin: "OWN_REP", origin: record.origin ? { ...record.origin, expectedAbsent: false } : { expectedAbsent: true },
  }));
  return [...administrative, ...own];
}

export function writeWorkspacePending(storage: Storage, record: WorkspaceRecoveryRecord): void {
  if (record.operationOrigin === "OWN_REP") writePendingActivity(storage, ownRecord(record));
  else writeAdminPending(storage, record);
}

export function removeMatchingWorkspacePending(storage: Storage, record: WorkspaceRecoveryRecord): boolean {
  if (record.operationOrigin === "ADMIN") return removeMatchingAdminPending(storage, record);
  const current = readPendingActivity(storage, record.scope);
  if (!current) return true;
  if (!sameOwnRecord(current, ownRecord(record))) return false;
  return removeMatchingPendingActivity(storage, record.scope, record.values, record.updatedAt);
}

export function replaceMatchingWorkspacePending(storage: Storage, expected: WorkspaceRecoveryRecord, replacement: WorkspaceRecoveryRecord): boolean {
  if (expected.operationOrigin !== replacement.operationOrigin) return false;
  if (expected.operationOrigin === "ADMIN") return replaceMatchingAdminPending(storage, expected, replacement);
  const current = readPendingActivity(storage, expected.scope);
  if (!current || !sameOwnRecord(current, ownRecord(expected))) return false;
  writePendingActivity(storage, ownRecord(replacement));
  return true;
}
