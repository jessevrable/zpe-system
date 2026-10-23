import type { ActivityEntryFormValues, ActivityOfficialRow } from "./types";
import { createInitialActivityFormValues } from "./validation";

const prefix = "zpe:admin-activity-pending:v1:";
const retentionMs = 7 * 24 * 60 * 60 * 1000;
export type AdminRecoveryScope = { agencyId: string; userId: string; repId: string; date: string };
export type AdminRecoveryRecord = {
  scope: AdminRecoveryScope;
  origin: { expectedAbsent: true } |
    ({ expectedAbsent?: false } & Pick<ActivityOfficialRow, "id" | "updatedAt" | "editCount">);
  values: ActivityEntryFormValues;
  updatedAt: number;
};

function key(scope: AdminRecoveryScope) {
  return prefix + encodeURIComponent(JSON.stringify([scope.agencyId, scope.userId, scope.repId, scope.date]));
}
function parse(raw: string | null, now: number): AdminRecoveryRecord | undefined {
  if (!raw) return;
  try {
    const value = JSON.parse(raw) as AdminRecoveryRecord;
    if (!value || !value.scope || typeof value.scope.agencyId !== "string" ||
      typeof value.scope.userId !== "string" || typeof value.scope.repId !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value.scope.date) ||
      !value.origin || (value.origin.expectedAbsent !== true &&
        (typeof value.origin.id !== "string" || typeof value.origin.updatedAt !== "string" ||
          !Number.isSafeInteger(value.origin.editCount))) ||
      !value.values || value.values.date !== value.scope.date ||
      Object.keys(createInitialActivityFormValues()).some((field) =>
        typeof value.values[field as keyof ActivityEntryFormValues] !== "string") ||
      typeof value.updatedAt !== "number" || !Number.isFinite(value.updatedAt) ||
      value.updatedAt > now || now - value.updatedAt > retentionMs) return;
    return value;
  } catch { return; }
}
export function listAdminPending(storage: Storage, scope: Omit<AdminRecoveryScope, "date">,
  now = Date.now()): AdminRecoveryRecord[] {
  const results: AdminRecoveryRecord[] = [];
  for (let index = storage.length - 1; index >= 0; index--) {
    const itemKey = storage.key(index);
    if (!itemKey?.startsWith(prefix)) continue;
    const record = parse(storage.getItem(itemKey), now);
    if (!record || key(record.scope) !== itemKey) storage.removeItem(itemKey);
    else if (record.scope.agencyId === scope.agencyId && record.scope.userId === scope.userId &&
      record.scope.repId === scope.repId) results.push(record);
  }
  return results;
}
export function writeAdminPending(storage: Storage, record: AdminRecoveryRecord) {
  storage.setItem(key(record.scope), JSON.stringify(record));
}
export function replaceMatchingAdminPending(storage: Storage, expected: AdminRecoveryRecord,
  replacement: AdminRecoveryRecord): boolean {
  if (key(expected.scope) !== key(replacement.scope)) return false;
  const current = parse(storage.getItem(key(expected.scope)), Date.now());
  if (!current || JSON.stringify(current) !== JSON.stringify(expected)) return false;
  storage.setItem(key(expected.scope), JSON.stringify(replacement));
  return true;
}
export function removeMatchingAdminPending(storage: Storage, record: AdminRecoveryRecord): boolean {
  const itemKey = key(record.scope);
  const raw = storage.getItem(itemKey);
  if (raw === null) return true;
  const current = parse(raw, Date.now());
  if (!current || current.updatedAt !== record.updatedAt ||
    JSON.stringify(current.values) !== JSON.stringify(record.values)) return false;
  storage.removeItem(itemKey);
  return true;
}
export function clearAdminPending(storage: Pick<Storage, "length" | "key" | "removeItem">) {
  for (let index = storage.length - 1; index >= 0; index--) {
    const itemKey = storage.key(index);
    if (itemKey?.startsWith(prefix)) storage.removeItem(itemKey);
  }
}

/** Keep only this freshly verified Admin's recoverable edits after a session or account change. */
export function removeOtherActorAdminPending(storage: Storage,
  actor: { agencyId: string; userId: string }, now = Date.now()): number {
  let removed = 0;
  for (let index = storage.length - 1; index >= 0; index--) {
    const itemKey = storage.key(index);
    if (!itemKey?.startsWith(prefix)) continue;
    const record = parse(storage.getItem(itemKey), now);
    if (record && key(record.scope) === itemKey &&
      record.scope.agencyId === actor.agencyId && record.scope.userId === actor.userId) continue;
    storage.removeItem(itemKey);
    removed++;
  }
  return removed;
}

/** A confirmed 403 on cold start has no trustworthy actor scope, so no Admin draft may survive it. */
export function purgeAdminPendingOnConfirmedForbidden(storage: Storage,
  actor?: { agencyId: string; userId: string }): number | undefined {
  if (actor) return purgeAdminPendingForActor(storage, actor);
  clearAdminPending(storage);
}

export function purgeAdminPendingForActor(storage: Storage,
  scope: { agencyId: string; userId: string; repId?: string }): number {
  let removed = 0;
  for (let index = storage.length - 1; index >= 0; index--) {
    const itemKey = storage.key(index);
    if (!itemKey?.startsWith(prefix)) continue;
    let record: AdminRecoveryRecord;
    try { record = JSON.parse(storage.getItem(itemKey) ?? "") as AdminRecoveryRecord; }
    catch { continue; }
    if (record?.scope?.agencyId !== scope.agencyId || record.scope.userId !== scope.userId ||
      (scope.repId && record.scope.repId !== scope.repId)) continue;
    storage.removeItem(itemKey);
    removed++;
  }
  return removed;
}
