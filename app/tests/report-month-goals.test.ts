import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import {
  adaptOwnOfficialGoal, createOwnOfficialGoalReader, currentOwnOfficialGoalReadState,
  matchesOwnOfficialGoalResponse, ownOfficialGoalReadKey, selectOwnOfficialGoalMonth,
  type OwnOfficialGoalReadState, type OwnOfficialGoalScope,
} from "../src/official-goals/own-goal-state";
import { ownOfficialGoalReadScope } from "../src/server/agency-setup/personal-goal-read-access";
import { PERSONAL_REP_CAPABILITIES } from "../src/auth/rep-participation";
import type { AuthenticatedOperationalContext } from "../src/auth/auth-session";
import * as performanceDomain from "../src/server/agency-setup/performance-domain";
import { getAgencyCalendarDate } from "../src/august-mvp-shell/activity/agency-calendar";

const now = new Date("2026-10-28T17:00:00Z");
const current: OwnOfficialGoalScope = { userId: "report-user", agencyId: "report-agency",
  repId: "report-rep", date: "2026-10-28", month: "2026-10" };
const september = selectOwnOfficialGoalMonth(current, "2026-09")!;
const goal = (monthlyItems: number | null) => ({ positionId: null, positionName: null,
  monthlyItems, daily: null, monthlySource: monthlyItems === null ? "UNCONFIGURED" : "INDIVIDUAL" });
const response = (scope: OwnOfficialGoalScope, monthlyItems: number | null) => ({ ok: true, scope, ownGoal: goal(monthlyItems) });
const user = { id: current.userId, agencyId: current.agencyId, displayName: "Synthetic", email: "synthetic@example.invalid" };
const rep: AuthenticatedOperationalContext = { role: "REP", scope: "OWN_REP", user,
  rep: { id: current.repId, displayName: "Synthetic Rep" }, capabilities: [...PERSONAL_REP_CAPABILITIES] };

function evaluate<T>(file: string, modules: Record<string, unknown>): T {
  const source = readFileSync(resolve(file), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = {};
  vm.runInNewContext(compiled, { exports, URL, Date, require: (name: string) => {
    assert.ok(name in modules, `Unexpected isolated dependency ${name}`);
    return modules[name];
  } });
  return exports as T;
}

test("report month is only current/historical read context, without replacing identity or agency day", () => {
  assert.deepEqual(september, { ...current, month: "2026-09" });
  assert.deepEqual(selectOwnOfficialGoalMonth(current, "2026-10"), current);
  for (const invalid of ["2026-11", "2026-00", "2026-13", "2026-9", "2026-09-01", "", null, 202609])
    assert.equal(selectOwnOfficialGoalMonth(current, invalid), undefined, String(invalid));
  assert.equal(ownOfficialGoalReadScope(rep, now)?.month, "2026-10", "ordinary current read is unchanged");
});

test("historical response uses its dated goal period and preserves missing versus configured zero", () => {
  for (const amount of [40, 0, null]) {
    const state: OwnOfficialGoalReadState = { kind: "available", key: "selected", scope: september, ownGoal: goal(amount) };
    const adapted = adaptOwnOfficialGoal(state);
    assert.equal(adapted.goal?.periodKey, amount === null ? undefined : "2026-09");
    assert.equal(adapted.goal?.targetValue, amount ?? undefined);
  }
  assert.equal(matchesOwnOfficialGoalResponse(response(current, 99), september), false);
  assert.equal(matchesOwnOfficialGoalResponse(response(september, 40), september), true);
  const key = ownOfficialGoalReadKey(current, "same-access", "/rep-stats");
  const changed = ownOfficialGoalReadKey(september, "same-access", "/rep-stats");
  const old: OwnOfficialGoalReadState = { kind: "available", key, scope: current, ownGoal: goal(99) };
  assert.equal(adaptOwnOfficialGoal(currentOwnOfficialGoalReadState(old, changed)).goal, undefined);
});

test("repeated month changes, cancellation and failed reads cannot confirm an obsolete or current-month goal", async () => {
  const reader = createOwnOfficialGoalReader();
  const states: OwnOfficialGoalReadState[] = [];
  let resolveOld!: (value: unknown) => void;
  const old = reader.read(current, "october", () => new Promise((done) => { resolveOld = done; }), (state) => states.push(state));
  await reader.read(september, "september", async () => response(september, 41), (state) => states.push(state));
  resolveOld(response(current, 90)); await old;
  assert.equal(states.at(-1)?.kind === "available" && adaptOwnOfficialGoal(states.at(-1)!).goal?.targetValue, 41);
  const count = states.length;
  let resolveCanceled!: (value: unknown) => void;
  const canceled = reader.read(september, "september", () => new Promise((done) => { resolveCanceled = done; }), (state) => states.push(state));
  reader.cancel(); resolveCanceled(response(september, 70)); await canceled;
  assert.equal(states.length, count + 1, "only the pending loading state was published");
  await reader.read(september, "september", async () => { throw new Error("Synthetic offline"); }, (state) => states.push(state));
  assert.equal(states.at(-1)?.kind, "unavailable");
  await reader.read(september, "september", async () => response(current, 90), (state) => states.push(state));
  assert.equal(states.at(-1)?.kind, "unavailable", "same identity with wrong month is not accepted");
  await reader.read(september, "september", async () => response(september, 0), (state) => states.push(state));
  assert.equal(adaptOwnOfficialGoal(states.at(-1)!).goal?.targetValue, 0);
});

function routeFixture(context: AuthenticatedOperationalContext) {
  const calls: { agencyId: string; repId: string; month: string }[] = [];
  class PerformanceError extends Error { constructor(readonly reason: string) { super(reason); } }
  class AgencySetupError extends Error { constructor(readonly reason: string) { super(reason); } }
  const route = evaluate<{ GET(request: unknown): Promise<Response> }>("src/app/api/agency-performance/route.ts", {
    "next/server": { NextResponse: { json: (body: unknown, init: ResponseInit) => new Response(JSON.stringify(body), init) } },
    "../../../server/auth/app-workspace": { readAppWorkspaceSession: async () => ({ ok: true, context }) },
    "../../../server/auth/session": { ZPE_SESSION_COOKIE_NAME: "synthetic-only" },
    "../../../server/security/mutation-origin": { hasTrustedMutationOrigin: () => true },
    "../../../server/agency-setup/firestore-service": { AgencySetupError },
    "../../../server/agency-setup/performance-read-access": {},
    "../../../server/agency-setup/personal-goal-read-access": { ownOfficialGoalReadScope },
    "../../../official-goals/own-goal-state": { selectOwnOfficialGoalMonth },
    "../../../server/agency-setup/performance-service": { PerformanceError,
      readPersonalOfficialGoal: async (scope: { agencyId: string; repId: string; month: string }) => {
        calls.push({ ...scope }); return goal(scope.month === "2026-09" ? 41 : 90);
      } },
  });
  return { calls, get: (query: string) => route.GET({ cookies: { get: () => ({ value: "synthetic-only" }) },
    nextUrl: new URL("https://synthetic.invalid/api/agency-performance?view=own-goal&" + query) }) };
}

test("real own-goal route binds the selected month to server-derived current identity, ignoring foreign targets", async () => {
  const fixture = routeFixture(rep);
  const result = await fixture.get("month=2026-09&repId=foreign&agencyId=foreign");
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("cache-control"), "no-store");
  const body = await result.json();
  assert.equal(body.scope.month, "2026-09");
  assert.equal(body.scope.repId, current.repId);
  assert.equal(body.scope.agencyId, current.agencyId);
  assert.equal(body.ownGoal.monthlyItems, 41);
  assert.deepEqual(fixture.calls, [{ agencyId: current.agencyId, repId: current.repId, month: "2026-09" }]);
  const ordinary = await fixture.get("");
  assert.equal((await ordinary.json()).scope.month, getAgencyCalendarDate(new Date()).slice(0, 7));
});

test("real own-goal route rejects malformed, duplicate and future month context before service reads", async () => {
  const fixture = routeFixture(rep);
  for (const query of ["month=", "month=2026-00", "month=2026-13", "month=2026-9", "month=2026-09-01",
    "month=9999-12", "month=2026-08&month=2026-09"]) {
    assert.equal((await fixture.get(query)).status, 400, query);
  }
  assert.deepEqual(fixture.calls, []);
});

test("historical month cannot confer personal participation or missing own-goal read capability", async () => {
  const noGoalRead = { ...rep, capabilities: rep.capabilities.filter((item) => item !== "VIEW_OWN_GOALS") };
  const admin: AuthenticatedOperationalContext = { role: "ADMIN", scope: "AGENCY", user,
    capabilities: ["VIEW_AGENCY_SETUP"], repParticipation: false };
  for (const context of [noGoalRead, admin]) {
    const fixture = routeFixture(context);
    assert.equal((await fixture.get("month=2026-09&repId=foreign")).status, 403);
    assert.equal(fixture.calls.length, 0);
  }
});

test("participating Admin historical reads remain its own Rep rather than a management-selected Rep", async () => {
  const context: AuthenticatedOperationalContext = { role: "ADMIN", scope: "AGENCY", user,
    capabilities: ["VIEW_AGENCY_SETUP", "VIEW_REP_OFFICIAL_GOALS"], repParticipation: true,
    personalRep: { scope: "OWN_REP", rep: { id: current.repId, displayName: "Own synthetic Rep" },
      capabilities: [...PERSONAL_REP_CAPABILITIES] } };
  const fixture = routeFixture(context);
  const result = await fixture.get("month=2026-09&repId=management-selected-rep");
  assert.equal(result.status, 200);
  assert.equal((await result.json()).scope.repId, current.repId);
  assert.equal(fixture.calls[0].month, "2026-09");
});

function serviceFixture(repAgency = current.agencyId) {
  let reads = 0;
  const positions = [{ id: "historical-position", name: "Historical Position", version: 2, history: [
    { effectiveMonth: "2026-07", value: { monthlyItems: 30, daily: { calls: 100, policyQuotes: 4, soldPolicies: 1, talkMinutes: 60 } } },
    { effectiveMonth: "2026-10", value: { monthlyItems: 90, daily: { calls: 250, policyQuotes: 8, soldPolicies: 3, talkMinutes: 180 } } },
  ] }];
  const assignment = { agencyId: current.agencyId, version: 1, history: [{ effectiveMonth: "2026-07", value: "historical-position" }] };
  const individual = { agencyId: current.agencyId, version: 2, history: [
    { effectiveMonth: "2026-08", value: { monthlyItems: 41, daily: null } },
    { effectiveMonth: "2026-10", value: { monthlyItems: null, daily: null } },
  ] };
  const doc = (data: unknown, exists = true) => ({ exists, data: () => data });
  const collections: Record<string, unknown> = {
    performancePositions: { get: async () => { reads++; return { docs: positions.map((position) => ({ id: position.id, data: () => position })) }; } },
    performanceAssignments: { doc: () => ({ get: async () => { reads++; return doc(assignment); } }) },
    performanceRepGoals: { doc: () => ({ get: async () => { reads++; return doc(individual); } }) },
  };
  const db = { collection: (name: string) => ({ doc: () => name === "reps"
    ? { get: async () => { reads++; return doc({ agencyId: repAgency, operationalStatus: "OPERATIONAL" }); } }
    : { collection: (sub: string) => collections[sub] } }) };
  const service = evaluate<{ readPersonalOfficialGoal(scope: { agencyId: string; repId: string; month?: string }, db: unknown, now: Date): Promise<ReturnType<typeof goal>> }>(
    "src/server/agency-setup/performance-service.ts", {
      "server-only": {}, "node:crypto": {}, "firebase-admin/firestore": {},
      "../../august-mvp-shell/activity/agency-calendar": { getAgencyCalendarDate },
      "../firebase/admin": { getFirebaseAdminFirestore: () => { throw new Error("No production Firestore"); } },
      "./goals-release": { goalsLaunchMonth: () => null },
      "./deletion-guard": { DELETED_REP_IDS: "synthetic-deleted-reps" },
      "../competition/journal": { appendCompetitionJournal: () => {
        assert.fail("Reading official goals must not write a competition journal event.");
      } },
      "./domain": { AGENCY_SETUP_COLLECTIONS: { agencies: "agencies", reps: "reps" } },
      "./firestore-service": {}, "./performance-domain": performanceDomain,
    });
  return { read: (month?: string) => service.readPersonalOfficialGoal({ agencyId: current.agencyId, repId: current.repId, month }, db, now),
    reads: () => reads };
}

test("real service resolves the selected history, override removal and unchanged current defaults", async () => {
  const fixture = serviceFixture();
  assert.equal((await fixture.read("2026-07")).monthlyItems, 30);
  assert.equal((await fixture.read("2026-09")).monthlyItems, 41);
  assert.equal((await fixture.read("2026-10")).monthlyItems, 90);
  assert.equal((await fixture.read()).monthlyItems, 90);
  const missing = await fixture.read("2026-06");
  assert.equal(missing.monthlyItems, null);
});

test("real service keeps invalid future context and foreign Rep agency protected", async () => {
  const fixture = serviceFixture();
  for (const month of ["2026-00", "2026-13", "2026-11", "bad"])
    await assert.rejects(fixture.read(month), { message: "INVALID" });
  assert.equal(fixture.reads(), 0);
  await assert.rejects(serviceFixture("foreign-agency").read("2026-09"), { message: "NOT_FOUND" });
});
