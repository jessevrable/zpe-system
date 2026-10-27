import assert from "node:assert/strict";
import test from "node:test";
import {
  adaptOwnOfficialGoal, createOwnOfficialGoalReader, currentOwnOfficialGoalReadState,
  guardOwnOfficialGoalResult, matchesOwnOfficialGoalResponse, ownOfficialGoalScopeKey,
  ownOfficialGoalReadKey, observeOwnOfficialGoalRevalidation,
  OWN_OFFICIAL_GOALS_CHANGED,
  type OwnOfficialGoal, type OwnOfficialGoalReadState, type OwnOfficialGoalResponse, type OwnOfficialGoalScope,
} from "../src/official-goals/own-goal-state";
import { ownOfficialGoalReadScope } from "../src/server/agency-setup/personal-goal-read-access";
import { PERSONAL_REP_CAPABILITIES } from "../src/auth/rep-participation";
import type { AuthenticatedOperationalContext } from "../src/auth/auth-session";
import { savePerformance } from "../src/agency-setup/performance-api";

const scope: OwnOfficialGoalScope = {
  userId: "synthetic-user", agencyId: "synthetic-agency", repId: "synthetic-rep",
  date: "2026-10-27", month: "2026-10",
};
const ownGoal: OwnOfficialGoal = {
  positionId: "executive-account-manager", positionName: "Executive Account Manager", monthlyItems: 40,
  daily: { calls: 250, policyQuotes: 5, soldPolicies: 2, talkMinutes: 180 }, monthlySource: "POSITION",
};
const key = ownOfficialGoalScopeKey(scope);
function response(changes: Partial<OwnOfficialGoal> = {}): OwnOfficialGoalResponse {
  return { ok: true, scope, ownGoal: { ...ownGoal, ...changes } };
}
function available(goal = ownGoal): OwnOfficialGoalReadState { return { kind: "available", key, scope, ownGoal: goal }; }
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => { resolve = done; });
  return { promise, resolve };
}

test("one pure adapter preserves saved monthly and four daily inputs, including explicit zero", () => {
  const adapted = adaptOwnOfficialGoal(available());
  assert.equal(adapted.goal?.repId, scope.repId);
  assert.equal(adapted.goal?.periodKey, scope.month);
  assert.equal(adapted.goal?.targetValue, 40);
  assert.deepEqual(adapted.dailyGoals.map(({ metric, targetValue }) => [metric, targetValue]), [
    ["CALLS", 250], ["POLICY_QUOTES", 5], ["SOLD_POLICIES", 2], ["TALK_TIME_MINUTES", 180],
  ]);
  const zero = adaptOwnOfficialGoal(available({ ...ownGoal, monthlyItems: 0,
    daily: { calls: 0, policyQuotes: 0, soldPolicies: 0, talkMinutes: 0 } }));
  assert.equal(zero.goal?.targetValue, 0);
  assert.equal(zero.dailyGoals.length, 4);
  assert.ok(zero.dailyGoals.every(({ targetValue }) => targetValue === 0));
  const missing = adaptOwnOfficialGoal(available({ ...ownGoal, monthlyItems: null, daily: null }));
  assert.equal(missing.goal, undefined);
  assert.deepEqual(missing.dailyGoals, []);
  assert.equal(missing.officialGoal?.monthlyItems, null);
});

test("a response cannot substitute a selected Admin target, different account, agency or date", () => {
  assert.equal(matchesOwnOfficialGoalResponse(response(), scope), true);
  for (const change of [{ userId: "other" }, { agencyId: "other" }, { repId: "other" },
    { date: "2026-10-28" }, { month: "2026-11" }]) {
    assert.equal(matchesOwnOfficialGoalResponse({ ...response(), scope: { ...scope, ...change } }, scope), false);
  }
  for (const invalid of [undefined, null, { ...ownGoal, monthlyItems: -1 }, { ...ownGoal, daily: {} }]) {
    assert.equal(matchesOwnOfficialGoalResponse({ ...response(), ownGoal: invalid }, scope), false);
  }
});

test("identity, date and capability changes hide a saved read in the render before effects", () => {
  assert.equal(currentOwnOfficialGoalReadState(available(), key).kind, "available");
  for (const changedKey of [key + ":new-capabilities", ownOfficialGoalScopeKey({ ...scope, repId: "other" }),
    ownOfficialGoalScopeKey({ ...scope, userId: "other" }), ownOfficialGoalScopeKey({ ...scope, agencyId: "other" }),
    ownOfficialGoalScopeKey({ ...scope, date: "2026-11-01", month: "2026-11" })]) {
    const current = currentOwnOfficialGoalReadState(available(), changedKey);
    assert.equal(current.kind, "loading");
    assert.equal(adaptOwnOfficialGoal(current).goal, undefined);
  }
  assert.equal(currentOwnOfficialGoalReadState(available(), null).kind, "protected");
});

test("entering another personal page invalidates an available same-account goal before revalidation", () => {
  const homeKey = ownOfficialGoalReadKey(scope, "same-access", "/");
  const goalsKey = ownOfficialGoalReadKey(scope, "same-access", "/goals");
  const statsKey = ownOfficialGoalReadKey(scope, "same-access", "/rep-stats");
  const saved: OwnOfficialGoalReadState = { ...available(), key: homeKey } as OwnOfficialGoalReadState;
  assert.equal(currentOwnOfficialGoalReadState(saved, homeKey).kind, "available");
  assert.equal(currentOwnOfficialGoalReadState(saved, goalsKey).kind, "loading");
  assert.equal(currentOwnOfficialGoalReadState(saved, statsKey).kind, "loading");
  assert.equal(adaptOwnOfficialGoal(currentOwnOfficialGoalReadState(saved, goalsKey)).goal, undefined);
});

test("focus and visibility revalidate visible workspaces, cancel hidden or detached work and never poll", async () => {
  const windowTarget = new EventTarget();
  const documentTarget = new EventTarget();
  let visible = true;
  let refreshes = 0;
  let invalidations = 0;
  const stop = observeOwnOfficialGoalRevalidation({ windowTarget, documentTarget,
    isVisible: () => visible, refresh: async () => { refreshes += 1; }, invalidate: () => { invalidations += 1; } });
  assert.equal(refreshes, 0);
  windowTarget.dispatchEvent(new Event("focus"));
  documentTarget.dispatchEvent(new Event("visibilitychange"));
  await Promise.resolve();
  assert.equal(refreshes, 1, "coalesced return events");
  visible = false;
  documentTarget.dispatchEvent(new Event("visibilitychange"));
  windowTarget.dispatchEvent(new Event("focus"));
  await Promise.resolve();
  assert.equal(refreshes, 1, "hidden events cannot read");
  assert.equal(invalidations, 2);
  visible = true; windowTarget.dispatchEvent(new Event("focus"));
  visible = false; documentTarget.dispatchEvent(new Event("visibilitychange"));
  await Promise.resolve();
  assert.equal(refreshes, 1, "hiding cancels an already queued return read");
  visible = true; documentTarget.dispatchEvent(new Event("visibilitychange"));
  await Promise.resolve();
  assert.equal(refreshes, 2);
  windowTarget.dispatchEvent(new Event("focus")); stop();
  await Promise.resolve();
  windowTarget.dispatchEvent(new Event("focus"));
  documentTarget.dispatchEvent(new Event("visibilitychange"));
  await Promise.resolve();
  assert.equal(refreshes, 2, "cleanup fences queued and later callbacks");
});

test("late responses and aborted reads cannot replace refreshed or changed-scope state", async () => {
  const reader = createOwnOfficialGoalReader();
  const slow = deferred<OwnOfficialGoalResponse>();
  const states: OwnOfficialGoalReadState[] = [];
  let oldSignal: AbortSignal | undefined;
  const first = reader.read(scope, key, (signal) => { oldSignal = signal; return slow.promise; }, (state) => states.push(state));
  const nextScope = { ...scope, repId: "second-synthetic-rep" };
  const nextKey = ownOfficialGoalScopeKey(nextScope);
  await reader.read(nextScope, nextKey, async () => ({ ...response({ monthlyItems: 52 }), scope: nextScope }), (state) => states.push(state));
  assert.equal(oldSignal?.aborted, true);
  slow.resolve(response({ monthlyItems: 99 }));
  await first;
  const final = states.at(-1)!;
  assert.equal(final.kind, "available");
  if (final.kind === "available") {
    assert.equal(final.scope.repId, nextScope.repId);
    assert.equal(final.ownGoal.monthlyItems, 52);
  }
  const canceled = deferred<OwnOfficialGoalResponse>();
  const pending = reader.read(scope, key, () => canceled.promise, (state) => states.push(state));
  const count = states.length;
  reader.cancel(); canceled.resolve(response()); await pending;
  assert.equal(states.length, count);
  const beforeSave = deferred<OwnOfficialGoalResponse>();
  const obsolete = reader.read(scope, key, () => beforeSave.promise, (state) => states.push(state));
  await reader.read(scope, key, async () => response({ monthlyItems: 61 }), (state) => states.push(state));
  beforeSave.resolve(response({ monthlyItems: 40 })); await obsolete;
  const refreshed = states.at(-1)!;
  assert.equal(refreshed.kind === "available" && refreshed.ownGoal.monthlyItems, 61);
});

test("read failure and malformed scope stay unavailable until explicit refresh succeeds", async () => {
  const reader = createOwnOfficialGoalReader();
  const states: OwnOfficialGoalReadState[] = [];
  const publish = (state: OwnOfficialGoalReadState) => states.push(state);
  await reader.read(scope, key, async () => { throw new Error("denied or offline"); }, publish);
  assert.equal(states.at(-1)?.kind, "unavailable");
  assert.equal(adaptOwnOfficialGoal(states.at(-1)!).officialGoal, undefined);
  await reader.read(scope, key, async () => ({ ...response(), scope: { ...scope, agencyId: "foreign" } }), publish);
  assert.equal(states.at(-1)?.kind, "unavailable");
  await reader.read(scope, key, async () => response({ monthlyItems: 0 }), publish);
  assert.equal(states.at(-1)?.kind, "available");
  assert.equal(adaptOwnOfficialGoal(states.at(-1)!).goal?.targetValue, 0);
  assert.deepEqual(states.map((state) => state.kind), ["loading", "unavailable", "loading", "unavailable", "loading", "available"]);
});

test("read guard protects official calculations without relabeling available missing or zero", () => {
  const missing = { kind: "protected", reason: "NO_GOAL_CONFIGURED", label: "Not configured", detail: "Missing",
    appLocalOnly: false, productionActivityTruthSlice: false, officialSharedTruth: false } as const;
  assert.equal(guardOwnOfficialGoalResult(available(), missing), missing);
  const loading = guardOwnOfficialGoalResult({ kind: "loading", key }, missing);
  assert.equal(loading.kind === "protected" && loading.reason, "NOT_YET_LOADED");
  const unavailable = guardOwnOfficialGoalResult({ kind: "unavailable", key }, missing);
  assert.equal(unavailable.kind === "protected" && unavailable.reason, "PROTECTED_UNAVAILABLE");
  assert.equal(unavailable.label, "Unavailable");
});

test("server derives own scope separately from Admin management and ignores other Rep identity", () => {
  const user = { id: scope.userId, agencyId: scope.agencyId, displayName: "Synthetic", email: "synthetic@example.test" };
  const rep: AuthenticatedOperationalContext = { role: "REP", scope: "OWN_REP", user,
    rep: { id: scope.repId, displayName: "Synthetic Rep" }, capabilities: [...PERSONAL_REP_CAPABILITIES] };
  const admin: AuthenticatedOperationalContext = { role: "ADMIN", scope: "AGENCY", user,
    capabilities: ["EDIT_OFFICIAL_REP_GOALS", "VIEW_REP_OFFICIAL_GOALS"], repParticipation: true,
    personalRep: { scope: "OWN_REP", rep: rep.rep, capabilities: [...PERSONAL_REP_CAPABILITIES] } };
  const now = new Date("2026-10-27T14:00:00Z");
  assert.deepEqual(ownOfficialGoalReadScope(rep, now), scope);
  assert.deepEqual(ownOfficialGoalReadScope(admin, now), scope);
  assert.equal(ownOfficialGoalReadScope({ ...admin, personalRep: undefined }, now), undefined);
  assert.equal(ownOfficialGoalReadScope({ ...admin, repParticipation: false }, now), undefined);
  assert.equal(ownOfficialGoalReadScope({ ...admin, personalRep: { ...admin.personalRep!, capabilities: ["VIEW_OWN_GOALS"] } }, now), undefined);
  assert.equal(ownOfficialGoalReadScope({ ...rep, capabilities: [] }, now), undefined);
  const beforeChicagoMonth = ownOfficialGoalReadScope(rep, new Date("2026-11-01T04:30:00Z"));
  assert.equal(beforeChicagoMonth?.date, "2026-10-31");
  assert.equal(beforeChicagoMonth?.month, "2026-10");
});

test("only confirmed relevant official saves notify shared goal reads", async () => {
  const originalFetch = globalThis.fetch;
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const events = new EventTarget();
  let changes = 0;
  events.addEventListener(OWN_OFFICIAL_GOALS_CHANGED, () => { changes += 1; });
  Object.defineProperty(globalThis, "window", { configurable: true, value: events });
  const command = { action: "REP_GOAL", repId: scope.repId, expectedVersion: 0,
    effectiveMonth: scope.month, monthlyItems: 40, daily: null } as const;
  try {
    globalThis.fetch = async () => new Response(JSON.stringify({ ok: true, result: {} }), { status: 200 });
    await savePerformance(command);
    assert.equal(changes, 1);
    await savePerformance({ action: "REPORT", stream: "ALLSTATE", items: 10, expectedVersion: 0 });
    assert.equal(changes, 1);
    globalThis.fetch = async () => new Response(JSON.stringify({ ok: false, reason: "CONFLICT" }), { status: 409 });
    await assert.rejects(savePerformance(command));
    assert.equal(changes, 1);
    globalThis.fetch = async () => { throw new Error("outcome unconfirmed"); };
    await assert.rejects(savePerformance(command));
    assert.equal(changes, 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
    else Reflect.deleteProperty(globalThis, "window");
  }
});
