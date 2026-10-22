import type { ActivityEntryFormValues, ActivityOfficialRow } from "./types";
import { createInitialActivityFormValues } from "./validation";

const prefix = "zpe:activity-pending:v1:";
const retentionMs = 7 * 24 * 60 * 60 * 1000;

export type ActivityRecoveryScope = {
  agencyId: string;
  userId: string;
  repId: string;
  date: string;
};

export type ActivityRecoveryRevision = Pick<ActivityOfficialRow, "id" | "updatedAt" | "editCount"> | null;

export type ActivityRecoveryRecord = {
  scope: ActivityRecoveryScope;
  values: ActivityEntryFormValues;
  origin: ActivityRecoveryRevision;
  updatedAt: number;
};

type Storage = Pick<globalThis.Storage, "getItem" | "setItem" | "removeItem" | "key" | "length">;

function keyFor(scope: ActivityRecoveryScope): string {
  return prefix + encodeURIComponent(JSON.stringify([
    scope.agencyId, scope.userId, scope.repId, scope.date,
  ]));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validValues(value: unknown, date: string): value is ActivityEntryFormValues {
  if (!isRecord(value) || value.date !== date) return false;
  return Object.keys(createInitialActivityFormValues(date)).every((field) =>
    typeof value[field] === "string");
}

function validRevision(value: unknown): value is ActivityRecoveryRevision {
  return value === null || (isRecord(value) && typeof value.id === "string" &&
    typeof value.updatedAt === "string" && Number.isSafeInteger(value.editCount));
}

function parseRecord(raw: string | null, now: number): ActivityRecoveryRecord | undefined {
  if (!raw) return;
  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value) || !isRecord(value.scope) ||
        typeof value.scope.agencyId !== "string" || typeof value.scope.userId !== "string" ||
        typeof value.scope.repId !== "string" || typeof value.scope.date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value.scope.date) ||
        !validValues(value.values, value.scope.date) || !validRevision(value.origin) ||
        typeof value.updatedAt !== "number" || !Number.isFinite(value.updatedAt) ||
        value.updatedAt > now || now - value.updatedAt > retentionMs) return;
    return value as ActivityRecoveryRecord;
  } catch { return; }
}

export function readPendingActivity(storage: Storage, scope: ActivityRecoveryScope, now = Date.now()): ActivityRecoveryRecord | undefined {
  const key = keyFor(scope);
  const raw = storage.getItem(key);
  if (raw === null) return;
  const record = parseRecord(raw, now);
  if (!record || keyFor(record.scope) !== key) {
    storage.removeItem(key);
    return;
  }
  return record;
}

export function listPendingActivity(storage: Storage, agencyId: string, userId: string, repId: string,
  now = Date.now()): ActivityRecoveryRecord[] {
  const found: ActivityRecoveryRecord[] = [];
  for (let index = storage.length - 1; index >= 0; index -= 1) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix)) continue;
    const record = parseRecord(storage.getItem(key), now);
    if (!record || keyFor(record.scope) !== key) {
      storage.removeItem(key);
    } else if (record.scope.agencyId === agencyId && record.scope.userId === userId &&
        record.scope.repId === repId) found.push(record);
  }
  return found;
}

export function writePendingActivity(storage: Storage, record: ActivityRecoveryRecord): void {
  storage.setItem(keyFor(record.scope), JSON.stringify(record));
}

export function removePendingActivity(storage: Storage, scope: ActivityRecoveryScope): void {
  storage.removeItem(keyFor(scope));
}

/** Remove only the exact draft this tab resolved, leaving a newer device edit intact. */
export function removeMatchingPendingActivity(
  storage: Storage, scope: ActivityRecoveryScope, values: ActivityEntryFormValues,
  expectedUpdatedAt?: number,
): boolean {
  const pending = readPendingActivity(storage, scope);
  if (!pending || (expectedUpdatedAt !== undefined && pending.updatedAt !== expectedUpdatedAt) ||
    !Object.keys(values).every((field) =>
    pending.values[field as keyof ActivityEntryFormValues] === values[field as keyof ActivityEntryFormValues])) return false;
  removePendingActivity(storage, scope);
  return true;
}

export function removeUserPendingActivity(storage: Storage, agencyId: string, userId: string): void {
  for (let index = storage.length - 1; index >= 0; index -= 1) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix)) continue;
    const record = parseRecord(storage.getItem(key), Date.now());
    if (!record || (record.scope.agencyId === agencyId && record.scope.userId === userId)) {
      storage.removeItem(key);
    }
  }
}

export function removeOtherUserPendingActivity(storage: Storage, agencyId: string, userId: string): void {
  for (let index = storage.length - 1; index >= 0; index -= 1) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix)) continue;
    const record = parseRecord(storage.getItem(key), Date.now());
    if (!record || record.scope.agencyId !== agencyId || record.scope.userId !== userId) {
      storage.removeItem(key);
    }
  }
}

export function removeOtherRepPendingActivity(storage: Storage, agencyId: string, userId: string, repId: string): void {
  for (let index = storage.length - 1; index >= 0; index -= 1) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix)) continue;
    const record = parseRecord(storage.getItem(key), Date.now());
    if (!record || (record.scope.agencyId === agencyId && record.scope.userId === userId &&
        record.scope.repId !== repId)) storage.removeItem(key);
  }
}

export function removeRepPendingActivity(storage: Storage, agencyId: string, userId: string, repId: string): void {
  for (let index = storage.length - 1; index >= 0; index -= 1) {
    const key = storage.key(index);
    if (!key?.startsWith(prefix)) continue;
    const record = parseRecord(storage.getItem(key), Date.now());
    if (!record || (record.scope.agencyId === agencyId && record.scope.userId === userId &&
        record.scope.repId === repId)) storage.removeItem(key);
  }
}

export function removeAllPendingActivity(storage: Pick<Storage, "length" | "key" | "removeItem">): void {
  for (let index = storage.length - 1; index >= 0; index -= 1) {
    const key = storage.key(index);
    if (key?.startsWith(prefix)) storage.removeItem(key);
  }
}

export function recoveryRevisionMatches(row: ActivityOfficialRow | undefined, revision: ActivityRecoveryRevision): boolean {
  if (!revision) return !row;
  return row?.id === revision.id && row.updatedAt === revision.updatedAt &&
    row.editCount === revision.editCount;
}
