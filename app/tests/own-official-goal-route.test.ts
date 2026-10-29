import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import type { AuthenticatedOperationalContext } from "../src/auth/auth-session";
import { PERSONAL_REP_CAPABILITIES } from "../src/auth/rep-participation";
import { ownOfficialGoalReadScope } from "../src/server/agency-setup/personal-goal-read-access";
import { selectOwnOfficialGoalMonth } from "../src/official-goals/own-goal-state";
import { canReadAgencyPerformance, currentPerformanceEditorAccess } from "../src/server/agency-setup/performance-read-access";

const user = { id: "synthetic-user", agencyId: "synthetic-agency", displayName: "Synthetic", email: "synthetic@example.test" };
const personal = { scope: "OWN_REP", rep: { id: "synthetic-own-rep", displayName: "Synthetic Rep" },
  capabilities: [...PERSONAL_REP_CAPABILITIES] } as const;
const admin: AuthenticatedOperationalContext = { role: "ADMIN", scope: "AGENCY", user,
  capabilities: ["VIEW_AGENCY_SETUP", "VIEW_REP_PROFILE", "VIEW_REP_OFFICIAL_GOALS", "VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"],
  repParticipation: true, personalRep: personal };
const ownGoal = { positionId: null, positionName: null, monthlyItems: 0, daily: null, monthlySource: "INDIVIDUAL" };

/** Runs the real route with isolated service/session doubles; no Firebase, network or records. */
function routeFixture(context: AuthenticatedOperationalContext, failPersonal = false, failAgency = false) {
  const calls: string[] = [];
  class PerformanceError extends Error { constructor(readonly reason: string) { super(reason); } }
  class AgencySetupError extends Error { constructor(readonly reason: string) { super(reason); } }
  const actuals = { month: "2026-10", today: "2026-10-27", allstate: { items: 7 }, vc: { items: 2 } };
  function agency(name: string, value: unknown) {
    calls.push(name);
    if (failAgency) throw new Error("Synthetic agency dependency failed");
    return value;
  }
  const modules: Record<string, unknown> = {
    "next/server": { NextResponse: { json: (body: unknown, init: ResponseInit) =>
      new Response(JSON.stringify(body), init) } },
    "../../../server/auth/app-workspace": { readAppWorkspaceSession: async () => ({ ok: true, context }) },
    "../../../server/auth/session": { ZPE_SESSION_COOKIE_NAME: "synthetic-session" },
    "../../../server/security/mutation-origin": { hasTrustedMutationOrigin: () => true },
    "../../../server/agency-setup/firestore-service": { AgencySetupError },
    "../../../server/agency-setup/performance-read-access": { canReadAgencyPerformance, currentPerformanceEditorAccess },
    "../../../server/agency-setup/personal-goal-read-access": { ownOfficialGoalReadScope },
    "../../../official-goals/own-goal-state": { selectOwnOfficialGoalMonth },
    "../../../server/agency-setup/performance-service": {
      PerformanceError,
      readPersonalOfficialGoal: async (scope: { agencyId: string; repId: string }) => {
        calls.push(`own:${scope.agencyId}:${scope.repId}`);
        if (failPersonal) throw new PerformanceError("NOT_FOUND");
        return ownGoal;
      },
      readAgencyActuals: async () => agency("actuals", actuals),
      readAgencySetupPerformance: async () => agency("setup", { actuals, positions: [], assignments: {}, repGoals: {} }),
      readAgencyReportingPerformance: async () => agency("reporting", { actuals, reports: [] }),
    },
  };
  const source = readFileSync(resolve("src/app/api/agency-performance/route.ts"), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports: { GET?: (request: unknown) => Promise<Response> } = {};
  vm.runInNewContext(compiled, { exports, require: (name: string) => {
    if (!(name in modules)) throw new Error(`Unexpected route dependency: ${name}`);
    return modules[name];
  } });
  return {
    calls,
    get(view: string) {
      return exports.GET!({ cookies: { get: () => ({ value: "synthetic-only" }) },
        nextUrl: new URL(`https://synthetic.invalid/api/agency-performance?view=${view}&repId=foreign-selected-rep&agencyId=foreign-agency`) });
    },
  };
}

test("own-goal route derives only OWN_REP and does not depend on agency actuals or Setup", async () => {
  const fixture = routeFixture(admin, false, true);
  const response = await fixture.get("own-goal");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  const body = await response.json();
  assert.deepEqual(Object.keys(body).sort(), ["ok", "ownGoal", "scope"]);
  assert.equal(body.scope.userId, user.id);
  assert.equal(body.scope.agencyId, user.agencyId);
  assert.equal(body.scope.repId, personal.rep.id);
  assert.equal(body.ownGoal.monthlyItems, 0);
  assert.deepEqual(fixture.calls, [`own:${user.agencyId}:${personal.rep.id}`]);
});

test("optional own-goal failure cannot block agency summary, reporting or Setup", async () => {
  for (const view of ["summary", "reporting", "setup"]) {
    const fixture = routeFixture(admin, true);
    const response = await fixture.get(view);
    assert.equal(response.status, 200, view);
    const body = await response.json();
    assert.equal("ownGoal" in body, false);
    assert.equal("ownGoal" in (body.actuals ?? {}), false);
    assert.deepEqual(fixture.calls, [view === "summary" ? "actuals" : view]);
  }
});

test("own-goal failure is isolated and a nonparticipating Admin cannot select a management target", async () => {
  const failed = routeFixture(admin, true);
  const unavailable = await failed.get("own-goal");
  assert.equal(unavailable.status, 404);
  assert.deepEqual(await unavailable.json(), { ok: false, reason: "NOT_FOUND" });
  const managementOnly = routeFixture({ ...admin, repParticipation: false, personalRep: undefined });
  const denied = await managementOnly.get("own-goal");
  assert.equal(denied.status, 403);
  assert.deepEqual(managementOnly.calls, []);
  assert.equal((await managementOnly.get("setup")).status, 200);
});
