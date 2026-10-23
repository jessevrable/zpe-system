import assert from "node:assert/strict";
import test from "node:test";
import { clearAdminPending, listAdminPending, purgeAdminPendingForActor, purgeAdminPendingOnConfirmedForbidden, removeMatchingAdminPending, replaceMatchingAdminPending,
  removeOtherActorAdminPending,
  writeAdminPending, type AdminRecoveryRecord } from "../src/august-mvp-shell/activity/admin-activity-recovery";
import { createInitialActivityFormValues } from "../src/august-mvp-shell/activity/validation";
import { readSessionRefreshResult } from "../src/auth/session-refresh-result";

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

test("expected-absent pending edits retain a distinct create origin for the same actor and Rep", () => {
  const store = new StorageFixture();
  const absent: AdminRecoveryRecord = { ...record(), updatedAt: Date.now(), origin: { expectedAbsent: true } };
  writeAdminPending(store as Storage, absent);
  assert.deepEqual(listAdminPending(store as Storage,
    { agencyId: "agency-one", userId: "admin-one", repId: "rep-one" })[0]?.origin,
    { expectedAbsent: true });
  assert.equal(listAdminPending(store as Storage,
    { agencyId: "agency-one", userId: "admin-two", repId: "rep-one" }).length, 0);
  assert.equal(removeMatchingAdminPending(store as Storage, absent), true);
  assert.equal(store.length, 0);
});

test("create conflict becomes a durable revision amendment without replacing another tab's pending edit", () => {
  const store = new StorageFixture();
  const pending: AdminRecoveryRecord = { ...record(), updatedAt: Date.now(), origin: { expectedAbsent: true } };
  const amended: AdminRecoveryRecord = { ...pending, updatedAt: pending.updatedAt + 1,
    origin: { expectedAbsent: false, id: "saved-row", updatedAt: "2026-10-23T12:00:00Z", editCount: 0 } };
  writeAdminPending(store as Storage, pending);
  assert.equal(replaceMatchingAdminPending(store as Storage, pending, amended), true);
  assert.deepEqual(listAdminPending(store as Storage,
    { agencyId: "agency-one", userId: "admin-one", repId: "rep-one" }, amended.updatedAt)[0]?.origin,
    amended.origin, "reload retains the amendment revision, not an expected-absent create");
  assert.equal(replaceMatchingAdminPending(store as Storage, pending, amended), false,
    "stale tabs cannot replace the later recovery record");
});

test("confirmed authority loss purges only the denied actor or selected Rep's device drafts", () => {
  const store = new StorageFixture();
  const first = record();
  const otherRep = record("admin-one", "rep-two");
  const otherActor = record("admin-two");
  for (const item of [first, otherRep, otherActor]) writeAdminPending(store as Storage, item);
  assert.equal(purgeAdminPendingForActor(store as Storage,
    { agencyId: "agency-one", userId: "admin-one", repId: "rep-one" }), 1);
  assert.equal(store.length, 2);
  assert.equal(purgeAdminPendingForActor(store as Storage,
    { agencyId: "agency-one", userId: "admin-one" }), 1);
  assert.equal(store.length, 1);
  assert.equal(listAdminPending(store as Storage,
    { agencyId: "agency-one", userId: "admin-two", repId: "rep-one" }, 100_001).length, 1);
});

test("fresh Admin authentication retains only the verified actor's pending edits after a cold start", () => {
  const store = new StorageFixture();
  writeAdminPending(store as Storage, record("admin-one"));
  writeAdminPending(store as Storage, record("admin-two"));
  writeAdminPending(store as Storage, { ...record("admin-two", "rep-two"),
    scope: { ...record("admin-two", "rep-two").scope, agencyId: "other-agency" } });
  assert.equal(removeOtherActorAdminPending(store as Storage,
    { agencyId: "agency-one", userId: "admin-two" }, 100_001), 2);
  assert.equal(listAdminPending(store as Storage,
    { agencyId: "agency-one", userId: "admin-one", repId: "rep-one" }, 100_001).length, 0);
  assert.equal(listAdminPending(store as Storage,
    { agencyId: "agency-one", userId: "admin-two", repId: "rep-one" }, 100_001).length, 1);
});

test("cold-start session 403 purges Admin recovery without a prior actor; 401 and 503 keep it for reauthorization", async () => {
  const store = new StorageFixture();
  writeAdminPending(store as Storage, record());
  writeAdminPending(store as Storage, record("admin-two"));
  for (const status of [401, 503]) {
    const result = await readSessionRefreshResult(new Response("", { status }), false);
    assert.equal(result.kind, "state");
    if (result.kind === "state") assert.notEqual(result.confirmedForbidden, true);
    assert.equal(store.length, 2);
  }
  const forbidden = await readSessionRefreshResult(new Response("", { status: 403 }), false);
  assert.equal(forbidden.kind, "state");
  if (forbidden.kind === "state" && forbidden.confirmedForbidden)
    purgeAdminPendingOnConfirmedForbidden(store as Storage);
  assert.equal(store.length, 0);
});
