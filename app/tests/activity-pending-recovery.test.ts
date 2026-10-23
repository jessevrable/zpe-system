import assert from "node:assert/strict";
import test from "node:test";
import { createInitialActivityFormValues } from "../src/august-mvp-shell/activity/validation";
import { listPendingActivity, readPendingActivity, recoveryRevisionMatches, removeAllPendingActivity,
  removeMatchingPendingActivity, removeOtherRepPendingActivity, removeOtherUserPendingActivity, removePendingActivity,
  removeUserPendingActivity, writePendingActivity, type ActivityRecoveryScope } from
  "../src/august-mvp-shell/activity/activity-pending-recovery";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";

function memoryStorage() {
  const items = new Map<string, string>();
  return {
    get length() { return items.size; },
    getItem(key: string) { return items.get(key) ?? null; },
    setItem(key: string, value: string) { items.set(key, value); },
    removeItem(key: string) { items.delete(key); },
    key(index: number) { return [...items.keys()][index] ?? null; },
  };
}

const owner: ActivityRecoveryScope = { agencyId: "agency-a", userId: "user-a", repId: "rep-a", date: "2026-10-22" };
const other: ActivityRecoveryScope = { agencyId: "agency-a", userId: "user-b", repId: "rep-b", date: "2026-10-22" };

test("pending recovery is scoped to user, agency, rep and date and expires after seven days", () => {
  const storage = memoryStorage();
  const values = { ...createInitialActivityFormValues(owner.date), calls: "42" };
  writePendingActivity(storage, { scope: owner, values, origin: null, updatedAt: 1000 });
  assert.equal(readPendingActivity(storage, owner, 1001)?.values.calls, "42");
  assert.equal(readPendingActivity(storage, other, 1001), undefined);
  assert.equal(listPendingActivity(storage, owner.agencyId, owner.userId, owner.repId, 1001).length, 1);
  assert.equal(readPendingActivity(storage, owner, 1000 + 7 * 24 * 60 * 60 * 1000 + 1), undefined);
  assert.equal(storage.length, 0);
});

test("confirmed cleanup preserves another user's pending work and sign-out clears only the signed-out user", () => {
  const storage = memoryStorage();
  const now = Date.now();
  for (const scope of [owner, { ...owner, date: "2026-10-21" }, other]) {
    writePendingActivity(storage, { scope, values: createInitialActivityFormValues(scope.date), origin: null, updatedAt: now });
  }
  removePendingActivity(storage, owner);
  assert.equal(storage.length, 2);
  removeUserPendingActivity(storage, owner.agencyId, owner.userId);
  assert.equal(storage.length, 1);
  assert.ok(readPendingActivity(storage, other));
});

test("confirmed cleanup removes only its exact submitted snapshot", () => {
  const storage = memoryStorage();
  const submitted = { ...createInitialActivityFormValues(owner.date), calls: "01" };
  const newer = { ...submitted, calls: "11" };
  writePendingActivity(storage, { scope: owner, values: newer, origin: null, updatedAt: Date.now() });
  assert.equal(removeMatchingPendingActivity(storage, owner, submitted), false);
  assert.equal(readPendingActivity(storage, owner)?.values.calls, "11");
  assert.equal(removeMatchingPendingActivity(storage, owner, newer), true);
  assert.equal(readPendingActivity(storage, owner), undefined);
  writePendingActivity(storage, { scope: owner, values: submitted, origin: null, updatedAt: Date.now() - 1000 });
  const originalTime = readPendingActivity(storage, owner)!.updatedAt;
  writePendingActivity(storage, { scope: owner, values: submitted, origin: null, updatedAt: originalTime + 1 });
  assert.equal(removeMatchingPendingActivity(storage, owner, submitted, originalTime), false);
  assert.ok(readPendingActivity(storage, owner));
});

test("confirmed cleanup treats an absent pending record as already clear", () => {
  const storage = memoryStorage();
  storage.removeItem = () => { throw new Error("Synthetic removal failure"); };
  assert.equal(removeMatchingPendingActivity(storage, owner,
    { ...createInitialActivityFormValues(owner.date), calls: "1" }), false);
});

test("fresh authorization removes changed account or rep scope, and confirmed sign-out retry can clear all", () => {
  const storage = memoryStorage();
  const now = Date.now();
  for (const scope of [owner, { ...owner, repId: "old-rep" }, other]) {
    writePendingActivity(storage, { scope, values: createInitialActivityFormValues(scope.date), origin: null, updatedAt: now });
  }
  removeOtherUserPendingActivity(storage, owner.agencyId, owner.userId);
  assert.equal(storage.length, 2);
  removeOtherRepPendingActivity(storage, owner.agencyId, owner.userId, owner.repId);
  assert.equal(storage.length, 1);
  removeAllPendingActivity(storage);
  assert.equal(storage.length, 0);
});

test("recovery requires an exact current row revision before autosave eligibility", () => {
  const row = { id: "row-1", updatedAt: "2026-10-22T12:00:00Z", editCount: 3 } as ActivityOfficialRow;
  const revision = { id: row.id, updatedAt: row.updatedAt, editCount: row.editCount };
  assert.equal(recoveryRevisionMatches(row, revision), true);
  assert.equal(recoveryRevisionMatches({ ...row, editCount: 4 }, revision), false);
  assert.equal(recoveryRevisionMatches(undefined, revision), false);
  assert.equal(recoveryRevisionMatches(undefined, null), true);
  assert.equal(recoveryRevisionMatches(row, null), false);
});
