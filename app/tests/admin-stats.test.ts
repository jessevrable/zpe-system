import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { roleHasPermissions, LOCKED_ROLE_TEMPLATES } from "../src/server/agency-setup/domain";
import { activityMetricFields } from "../src/august-mvp-shell/activity/validation";
import { getAgencyCalendarDate } from "../src/august-mvp-shell/activity/agency-calendar";
import { priorReportPeriod, reportMonthPeriod } from "../src/august-mvp-shell/stats/report-stats";
import { createScopedStatsReader, currentScopedStatsRead, matchesAdminStatsResponse, matchesAdminStatsRoster } from "../src/admin-stats/client-state";
import type { AdminStatsResponse, AdminStatsScope, AdminStatsRosterResponse } from "../src/admin-stats/types";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY, type ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";

const actor = { userId: "admin-one", providerUid: "provider-one", agencyId: "agency-one", role: "ADMIN" as const,
  approvedEmail: "admin@example.test", authTimeSeconds: 12345 };
const now = new Date("2026-10-30T18:00:00Z");
const scope: AdminStatsScope = { userId: actor.userId, agencyId: actor.agencyId, repId: "rep-one", month: "2026-10", date: "2026-10-30" };
const permissions = ["VIEW_REP_STATS", "VIEW_REP_DATA", "VIEW_REP_ACTIVITY", "VIEW_REP_OFFICIAL_GOALS"] as const;
const target = { agencyId: actor.agencyId, displayName: "Rep One", lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" };
function row(repId = scope.repId): ActivityOfficialRow {
  return { id: `production-activity-${repId}-2026-10-20`, date: "2026-10-20", activityOwnerRep: { repId, displayName: "Selected Rep" }, actingUser: { userId: "user-recorded", displayName: "Recorded User" },
    userRepMappingStatus: "RESOLVED_SELF_ENTRY", selfEntry: true, status: "PRODUCTION_OFFICIAL_ACCEPTED", createdAt: "2026-10-20T18:00:00Z", editReviewState: "INSIDE_SELF_EDIT_WINDOW",
    householdDetail: "", editCount: 0, updatedAt: "2026-10-20T18:00:00Z",
    values: { calls: 120, talkTimeMinutes: 0, policyQuotes: 0, soldPolicies: 0, soldAllstateItems: 0, soldNonAllstateItems: 0, soldAllstatePremium: 0, soldNonAllstatePremium: 0, totalHouseholdsSold: 0, bundledHouseholds: 0, financialServicesReferrals: 0 },
    detailCompletion: { soldAllstatePremiumProvided: false, soldNonAllstatePremiumProvided: false, householdDetailProvided: false },
    sourceProvenance: { sourceChannel: "ACTIVITY_PAGE_FORM", sourceDocuments: [], productionPersistence: true,
      officialProductionPersistence: true, appLocalOnly: false, dogfoodMigrated: false, boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY },
    boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY, storageMode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE", productionPersistence: true,
    officialActivityState: true, officialProductionPersistence: true, sharedVisibleActivityState: false, feedsPersonalRepStats: true,
    feedsOfficialStats: false, feedsLeaderboard: false, feedsCompetitionStandings: false, feedsOperatingOverviewOfficialMetrics: false,
    feedsReportsOrExports: false, feedsCompensation: false, feedsCrmOrAllstate: false };
}
function calendar(monthKey: string, repId = scope.repId) { return { userId: actor.userId, agencyId: actor.agencyId,
  repId, monthKey, today: scope.date, selections: [], availability: [], holidays: [] }; }
const officialGoal = { positionId: null, positionName: null, monthlyItems: 0, daily: null, monthlySource: "INDIVIDUAL" };
function response(selected: AdminStatsScope = scope): AdminStatsResponse { return { ok: true, scope: selected, target: { id: selected.repId, displayName: "Selected Rep" }, priorMonth: "2026-09",
  activity: { kind: "available", value: [row(selected.repId)] }, officialGoal: { kind: "available", value: officialGoal },
  calendar: { kind: "available", value: calendar(selected.month, selected.repId) }, priorCalendar: { kind: "available", value: calendar("2026-09", selected.repId) } }; }
function evaluate<T>(file: string, modules: Record<string, unknown>): T {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(readFileSync(resolve(file), "utf8"), { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, { exports, require(name: string) {
    if (!(name in modules)) throw new Error(`Unexpected dependency: ${name}`); return modules[name];
  } }); return exports as T;
}

test("existing Stats/data names close standard Admin read scopes for both compatible versions", () => {
  for (const version of [1, 2]) {
    assert.equal(roleHasPermissions("ADMIN", permissions, version), true);
    assert.equal(roleHasPermissions("REP", permissions, version), false);
    assert.equal(roleHasPermissions("ADMIN", ["VIEW_REP_STATS", "VIEW_REP_DATA"], version), true);
  }
  for (const version of [0, 3, null, "2"]) assert.equal(roleHasPermissions("ADMIN", permissions, version), false);
  assert.equal(LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes.VIEW_REP_STATS, "ALL_REPS");
  assert.equal(LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes.VIEW_REP_DATA, "ALL_REPS");
  assert.equal(permissions.includes("AMEND_ACTIVITY" as typeof permissions[number]), false);
});

test("selected Stats transport accepts zero/missing/independent failures only in its exact scope", () => {
  assert.equal(matchesAdminStatsResponse(response(), scope, "2026-09"), true);
  const empty = response(); empty.activity = { kind: "available", value: [] }; empty.officialGoal = { kind: "available", value: { ...officialGoal, monthlyItems: null } };
  assert.equal(matchesAdminStatsResponse(empty, scope, "2026-09"), true);
  for (const key of ["activity", "officialGoal", "calendar", "priorCalendar"] as const) {
    const failed = response(); failed[key] = { kind: "unavailable" };
    assert.equal(matchesAdminStatsResponse(failed, scope, "2026-09"), true);
  }
  for (const changed of [{ ...scope, repId: "rep-two" }, { ...scope, userId: "other-admin" },
    { ...scope, agencyId: "other-agency" }, { ...scope, month: "2026-09" }, { ...scope, date: "2026-10-29" }])
    assert.equal(matchesAdminStatsResponse(response(), changed, "2026-09"), false);
  const wrongRow = response(); wrongRow.activity = { kind: "available", value: [row("rep-two")] };
  assert.equal(matchesAdminStatsResponse(wrongRow, scope, "2026-09"), false);
  const wrongCalendar = response(); wrongCalendar.priorCalendar = { kind: "available", value: calendar("2026-08") };
  assert.equal(matchesAdminStatsResponse(wrongCalendar, scope, "2026-09"), false);
  assert.equal(matchesAdminStatsResponse({ ...response(), activity: { kind: "available" } }, scope, "2026-09"), false);
  const roster: AdminStatsRosterResponse = { ok: true, scope, targets: [{ id: "rep-one", displayName: "One" }] };
  assert.equal(matchesAdminStatsRoster(roster, scope), true);
  assert.equal(matchesAdminStatsRoster({ ...roster, targets: [...roster.targets, ...roster.targets] }, scope), false);
  assert.equal(matchesAdminStatsRoster(roster, { ...scope, agencyId: "other" }), false);
});

test("Rep/period switches and cancellation reject transports that resolve after abort", async () => {
  const reader = createScopedStatsReader<AdminStatsResponse>(); const states: unknown[] = [];
  let finishOld!: (data: unknown) => void;
  const old = reader.read("rep-one/October", () => new Promise((done) => { finishOld = done; }),
    (v): v is AdminStatsResponse => matchesAdminStatsResponse(v, scope, "2026-09"), (s) => states.push(s));
  const next = { ...scope, repId: "rep-two" };
  await reader.read("rep-two/October", async () => response(next),
    (v): v is AdminStatsResponse => matchesAdminStatsResponse(v, next, "2026-09"), (s) => states.push(s));
  finishOld(response()); await old;
  assert.equal((states.at(-1) as { key: string }).key, "rep-two/October");
  assert.equal(currentScopedStatsRead({ kind: "available", key: "old", value: response() }, "new").kind, "loading");
  assert.equal(currentScopedStatsRead({ kind: "available", key: "old", value: response() }, "").kind, "protected");
  let late!: (data: unknown) => void;
  const pending = reader.read("old", () => new Promise((done) => { late = done; }),
    (v): v is AdminStatsResponse => matchesAdminStatsResponse(v, scope, "2026-09"), (s) => states.push(s));
  reader.cancel(); const length = states.length; late(response()); await pending; assert.equal(states.length, length);
});

type Data = Record<string, unknown>;
function serviceFixture(options: { goalFails?: boolean; calendarFails?: string; rowsFail?: boolean; target?: Data; deleted?: boolean;
  version?: unknown; sessionRole?: string; revokedAfterInputs?: boolean } = {}) {
  const calls: string[] = []; let revoked = false;
  class AgencySetupError extends Error { constructor(readonly reason: string) { super(reason); } }
  class AdminActivityTargetError extends Error {}
  class ActivityTruthWriteError extends Error {}
  const targetData = options.target ?? target;
  type Ref = { path: string; doc(id: string): Ref; collection(id: string): Ref; where(...args: unknown[]): { get(): Promise<unknown> }; get(): Promise<unknown> };
  const ref = (path: string): Ref => ({ path,
    doc: (id) => ref(path + "/" + id), collection: (id) => ref(path + "/" + id),
    where: () => ({ get: async () => ({ docs: [{ id: scope.repId, data: () => targetData }] }) }),
    get: async () => ({ exists: options.deleted === true }),
  });
  const db = { collection: ref, async runTransaction<T>(operation: (tx: { get(r: ReturnType<typeof ref>): Promise<unknown> }) => Promise<T>) {
    return operation({ async get(r) {
      if (r.path === "zpeOperationalReps/" + scope.repId) return { exists: true, data: () => targetData };
      if (r.path.endsWith("/activityRows")) { if (options.rowsFail) throw new Error("Synthetic row read failure");
        return { docs: [{ id: "2026-10-20", data: () => ({ rowJson: JSON.stringify(row()) }) }] }; }
      return { exists: options.deleted === true, data: () => undefined };
    } });
  } };
  const authority = { AgencySetupError, async assertActorInTransaction(_tx: unknown, _db: unknown, actual: typeof actor, required: typeof permissions) {
    calls.push("authority:" + required.join(","));
    if (revoked || options.sessionRole === "REP" || actual.userId !== actor.userId || actual.providerUid !== actor.providerUid || actual.agencyId !== actor.agencyId ||
      !roleHasPermissions("ADMIN", required, options.version ?? 2)) throw new AgencySetupError("FORBIDDEN");
    return { role: "ADMIN" };
  } };
  const shared = evaluate<Record<string, unknown>>("src/server/activity/selected-activity-read.ts", {
    "server-only": {}, "../agency-setup/firestore-service": authority,
    "../agency-setup/deletion-guard": { DELETED_REP_IDS: "deleted-reps" },
    "./activity-truth-write": { ActivityTruthWriteError, AdminActivityTargetError, parseStoredRow: (v: { fields: { rowJson: { stringValue: string } } }) => JSON.parse(v.fields.rowJson.stringValue) },
    "../../august-mvp-shell/activity/validation": { activityMetricFields },
  });
  const service = evaluate<{ readSelectedAdminStats(a: typeof actor, rep: string, month: string, store: unknown, date: Date): Promise<AdminStatsResponse>;
    readAdminStatsRoster(a: typeof actor, store: unknown, date: Date): Promise<AdminStatsRosterResponse> }>("src/server/stats/selected-stats.ts", {
    "server-only": {}, "../firebase/admin": { getFirebaseAdminFirestore: () => db }, "../agency-setup/firestore-service": authority,
    "../activity/selected-activity-read": shared,
    "../agency-setup/performance-service": { async readPersonalOfficialGoal(s: { repId: string; month: string }) {
      calls.push("goal:" + s.repId + ":" + s.month); if (options.revokedAfterInputs) revoked = true;
      if (options.goalFails) throw new Error("Synthetic goal failure"); return officialGoal;
    } },
    "../working-calendar/service": { async readWorkingCalendar(_a: unknown, month: string, repId: string) {
      calls.push("calendar:" + repId + ":" + month); if (month === options.calendarFails) throw new Error("Synthetic calendar failure"); return calendar(month, repId);
    } },
    "../../august-mvp-shell/activity/agency-calendar": { getAgencyCalendarDate },
    "../../august-mvp-shell/stats/report-stats": { priorReportPeriod, reportMonthPeriod },
  });
  return { calls, read: () => service.readSelectedAdminStats(actor, scope.repId, scope.month, db, now),
    roster: () => service.readAdminStatsRoster(actor, db, now) };
}

test("selected read model uses dated target inputs and does not need Admin personal participation or mutation rights", async () => {
  for (const version of [1, 2]) {
    const f = serviceFixture({ version }); const data = await f.read();
    assert.equal(data.scope.repId, scope.repId); assert.equal(data.activity.kind, "available");
    assert.equal(data.officialGoal.kind, "available"); assert.equal(data.priorMonth, "2026-09");
    assert.ok(f.calls.includes("goal:rep-one:2026-10")); assert.ok(f.calls.includes("calendar:rep-one:2026-09"));
    assert.ok(f.calls.filter((s) => s.startsWith("authority:")).every((s) => !s.includes("AMEND_ACTIVITY")));
    assert.equal((await f.roster()).targets[0].id, scope.repId);
  }
});

test("failed optional selected inputs do not turn Activity into zero or erase confirmed totals", async () => {
  const goal = await serviceFixture({ goalFails: true }).read();
  assert.equal(goal.officialGoal.kind, "unavailable"); assert.equal(goal.activity.kind, "available");
  const prior = await serviceFixture({ calendarFails: "2026-09" }).read();
  assert.equal(prior.calendar.kind, "available"); assert.equal(prior.priorCalendar.kind, "unavailable");
  const rows = await serviceFixture({ rowsFail: true }).read();
  assert.equal(rows.activity.kind, "unavailable"); assert.equal(rows.officialGoal.kind, "available");
});

test("selected reads reject invalid assignments, test/inactive/deleted/foreign targets and revocation during input reads", async () => {
  for (const options of [{ version: 3 }, { sessionRole: "REP" }, { deleted: true },
    { target: { ...target, agencyId: "foreign" } }, { target: { ...target, lifecycleStatus: "INACTIVE" } },
    { target: { ...target, operationalStatus: "TEST" } }, { revokedAfterInputs: true }])
    await assert.rejects(serviceFixture(options).read());
});


function routeFixture(options: { role?: string; wrongUser?: boolean; wrongAgency?: boolean; denied?: boolean } = {}) {
  const calls: { kind: string; actor?: unknown; repId?: string; month?: string }[] = [];
  class AgencySetupError extends Error { constructor(readonly reason: string) { super(reason); } }
  class AppAdmissionError extends Error {}
  class AdminActivityTargetError extends Error {}
  class SessionVerificationError extends Error { constructor(readonly reason: string) { super(reason); } }
  const route = evaluate<{ GET(request: unknown): Promise<Response> }>("src/app/api/august-mvp/admin-stats/route.ts", {
    "next/server": { NextResponse: { json: (body: unknown, init: ResponseInit) => new Response(JSON.stringify(body), init) } },
    "../../../../server/auth/admitted-session": { async verifyAdmittedServerSession() { calls.push({ kind: "session" });
      return { user: { id: options.wrongUser ? "another-user" : actor.userId, agencyId: options.wrongAgency ? "other-agency" : actor.agencyId,
        role: options.role ?? "ADMIN" }, providerUid: actor.providerUid, email: actor.approvedEmail, authTimeSeconds: actor.authTimeSeconds }; } },
    "../../../../server/auth/session": { SessionVerificationError, ZPE_SESSION_COOKIE_NAME: "synthetic", getSessionFailureHttpStatus: () => 401 },
    "../../../../server/auth/app-admission": { AppAdmissionError },
    "../../../../server/agency-setup/firestore-service": { AgencySetupError,
      createFirestoreAgencySetupService: () => ({ async resolveActor() { calls.push({ kind: "actor" });
        if (options.denied) throw new AgencySetupError("FORBIDDEN"); return { userId: actor.userId, agencyId: actor.agencyId, providerUid: actor.providerUid }; } }) },
    "../../../../server/activity/activity-truth-write": { AdminActivityTargetError },
    "../../../../server/stats/selected-stats": {
      async readAdminStatsRoster(a: unknown) { calls.push({ kind: "roster", actor: a }); return { ok: true, targets: [] }; },
      async readSelectedAdminStats(a: unknown, repId: string, month: string) { calls.push({ kind: "report", actor: a, repId, month }); return response({ ...scope, repId, month }); },
    },
    "../../../../working-calendar/types": { isWorkingCalendarMonthKey: (value: unknown) => typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value) },
    "../../../../server/working-calendar/domain": { validCalendarId: (value: unknown) => typeof value === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value) },
    "../../../../august-mvp-shell/activity/agency-calendar": { getAgencyCalendarDate },
  });
  return { calls, get: (query = "") => route.GET({ nextUrl: new URL("https://synthetic.invalid/api/august-mvp/admin-stats" + query),
    cookies: { get: () => ({ value: "synthetic-only" }) } }) };
}

test("Admin Stats GET derives the current actor and exposes no write or own-context prerequisite", async () => {
  const fixture = routeFixture(); const roster = await fixture.get(); assert.equal(roster.status, 200);
  assert.equal(roster.headers.get("cache-control"), "no-store");
  const report = await fixture.get("?repId=rep-one&month=2026-09"); assert.equal(report.status, 200);
  const call = fixture.calls.find((item) => item.kind === "report")!;
  assert.equal(call.repId, "rep-one"); assert.equal(call.month, "2026-09"); assert.deepEqual(JSON.parse(JSON.stringify(call.actor)), actor);
  assert.equal(fixture.calls.filter((item) => item.kind === "report").length, 1);
});

test("Admin Stats GET denies ordinary Rep, mismatched current identity and unsupported query assertions", async () => {
  for (const options of [{ role: "REP" }, { wrongUser: true }, { wrongAgency: true }, { denied: true }]) {
    const fixture = routeFixture(options); assert.equal((await fixture.get()).status, 403);
    assert.equal(fixture.calls.some((item) => item.kind === "roster" || item.kind === "report"), false);
  }
  for (const query of ["?agencyId=foreign", "?repId=rep-one", "?repId=rep-one&month=2026-13", "?repId=rep-one&month=9999-12",
    "?repId=rep-one&month=2026-10&repId=rep-two", "?repId=rep-one&month=2026-10&userId=another-user"]) {
    const fixture = routeFixture(); assert.equal((await fixture.get(query)).status, 400); assert.equal(fixture.calls.length, 0);
  }
});
