import assert from "node:assert/strict";
import test from "node:test";
import { performConfirmedSignOut } from "../src/auth/confirmed-sign-out";
import { writePendingActivity } from "../src/august-mvp-shell/activity/activity-pending-recovery";
import { writeAdminPending } from "../src/august-mvp-shell/activity/admin-activity-recovery";
import { createInitialActivityFormValues } from "../src/august-mvp-shell/activity/validation";

test("failed sign-out preserves pending work; confirmed retry clears it even without prior auth state", async () => {
  const entries = new Map<string, string>();
  const storage = {
    get length() { return entries.size; },
    key(index: number) { return [...entries.keys()][index] ?? null; },
    getItem(key: string) { return entries.get(key) ?? null; },
    setItem(key: string, value: string) { entries.set(key, value); },
    removeItem(key: string) { entries.delete(key); },
  };
  const scope = { agencyId: "agency-a", userId: "user-a", repId: "rep-a", date: "2026-10-22" };
  writePendingActivity(storage, { scope, values: createInitialActivityFormValues(scope.date), origin: null, updatedAt: Date.now() });
  writeAdminPending(storage as Storage, { scope, values: createInitialActivityFormValues(scope.date),
    origin: { id: "saved-row", updatedAt: "2026-10-22T12:00:00Z", editCount: 1 }, updatedAt: Date.now() });
  let requests = 0;
  let providerCleanups = 0;
  const request = async () => {
    requests += 1;
    return new Response(JSON.stringify(requests === 1
      ? { ok: false, authenticated: true }
      : { ok: true, authenticated: false }), { status: requests === 1 ? 503 : 200 });
  };
  const providerCleanup = async () => { providerCleanups += 1; };
  await assert.rejects(performConfirmedSignOut({ request, providerCleanup, storage }), /SIGN_OUT_UNCONFIRMED/);
  assert.equal(storage.length, 2);
  assert.equal(providerCleanups, 0);
  await performConfirmedSignOut({ request, providerCleanup, storage });
  assert.equal(storage.length, 0);
  assert.equal(providerCleanups, 1);
});
