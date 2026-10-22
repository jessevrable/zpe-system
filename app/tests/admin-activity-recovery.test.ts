import assert from "node:assert/strict";
import test from "node:test";
import { clearAdminPending, listAdminPending, removeMatchingAdminPending,
  writeAdminPending, type AdminRecoveryRecord } from "../src/august-mvp-shell/activity/admin-activity-recovery";
import { createInitialActivityFormValues } from "../src/august-mvp-shell/activity/validation";

class StorageFixture {
  data = new Map<string, string>();
  get length() { return this.data.size; }
  key(index: number) { return [...this.data.keys()][index] ?? null; }
  getItem(key: string) { return this.data.get(key) ?? null; }
  setItem(key: string, value: string) { this.data.set(key, value); }
  removeItem(key: string) { this.data.delete(key); }
  clear() { this.data.clear(); }
}

function record(userId = "admin-one", repId = "rep-one", updatedAt = 100_000): AdminRecoveryRecord {
  return { scope: { agencyId: "agency-one", userId, repId, date: "2026-10-13" },
    values: { ...createInitialActivityFormValues("2026-10-13"), calls: "15" },
    origin: { id: "row-one", updatedAt: "2026-10-13T17:00:00Z", editCount: 1 }, updatedAt };
}

test("Admin pending recovery stays scoped to account and selected Rep and expires", () => {
  const store = new StorageFixture();
  writeAdminPending(store as Storage, record());
  writeAdminPending(store as Storage, record("admin-two"));
  writeAdminPending(store as Storage, record("admin-one", "rep-two"));
  assert.equal(listAdminPending(store as Storage, { agencyId: "agency-one", userId: "admin-one", repId: "rep-one" }, 100_001).length, 1);
  assert.equal(listAdminPending(store as Storage, { agencyId: "agency-one", userId: "admin-one", repId: "rep-two" }, 100_001).length, 1);
  assert.equal(listAdminPending(store as Storage, { agencyId: "agency-one", userId: "admin-two", repId: "rep-one" }, 100_001).length, 1);
  assert.equal(listAdminPending(store as Storage, { agencyId: "agency-one", userId: "admin-one", repId: "rep-one" }, 100_000 + 8 * 86_400_000).length, 0);
});

test("confirmed cleanup never removes a newer local edit and sign-out clears Admin pending data", () => {
  const store = new StorageFixture();
  const original = record();
  writeAdminPending(store as Storage, original);
  writeAdminPending(store as Storage, { ...original, updatedAt: original.updatedAt + 1,
    values: { ...original.values, calls: "16" } });
  assert.equal(removeMatchingAdminPending(store as Storage, original), false);
  assert.equal(store.length, 1);
  clearAdminPending(store as Storage);
  assert.equal(store.length, 0);
  assert.equal(removeMatchingAdminPending(store as Storage, original), true, "an already cleared receipt needs no second cleanup");
});
