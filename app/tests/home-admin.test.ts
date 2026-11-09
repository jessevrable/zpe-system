import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";
import { aggregateHomeOverview, homePeriodRange, summarizeHomeRep, type HomePeriod, type HomeRepSummary } from "../src/home-admin/overview-model";
import type { AdminStatsResponse } from "../src/admin-stats/types";

const now = new Date("2026-10-14T17:00:00Z"); // Noon Chicago, before B092's cutoff.
const target = { id: "rep-one", displayName: "Rep One" };
const row = { ...homeFixtureActivityRow, id: "production-activity-rep-one-2026-10-14",
  activityOwnerRep: { repId: "rep-one", displayName: "Rep One" },
  householdDetail: "PRIVATE CUSTOMER DETAIL", values: { ...homeFixtureActivityRow.values,
    calls: 80, policyQuotes: 1, soldPolicies: 2, soldAllstateItems: 3, totalHouseholdsSold: 2 } };
function snapshot(activity: AdminStatsResponse["activity"] = { kind: "available", value: [row] }): AdminStatsResponse {
  return { ok: true, scope: { userId: "admin", agencyId: "agency", repId: target.id, month: "2026-10", date: "2026-10-14" },
    target, activity, officialGoal: { kind: "available", value: { positionId: "sales", positionName: "Sales",
      monthlyItems: 40, daily: { calls: 70, policyQuotes: 2, soldPolicies: 1, talkMinutes: 60 }, monthlySource: "POSITION" } },
    calendar: { kind: "available", value: { userId: "admin", agencyId: "agency", repId: target.id,
      monthKey: "2026-10", today: "2026-10-14", holidays: [], selections: [], availability: [] } },
    priorCalendar: { kind: "unavailable" }, priorMonth: "2026-09" };
}

test("Chicago periods use calendar days, and Today remains partial", () => {
  const monday = new Date("2026-11-02T13:00:00Z");
  assert.deepEqual(homePeriodRange("week", monday), { key: "week", label: "This week",
    start: "2026-11-02", end: "2026-11-02", today: "2026-11-02" });
  assert.deepEqual(homePeriodRange("yesterday", monday), { key: "yesterday", label: "Yesterday",
    start: "2026-11-01", end: "2026-11-01", today: "2026-11-02" });
  assert.deepEqual(homePeriodRange("month", new Date("2026-11-01T02:00:00Z")),
    { key: "month", label: "Month to date", start: "2026-10-01", end: "2026-10-31", today: "2026-10-31" });
});

test("Admin Rep summary uses saved operational counts, independent Pyramid paths, and excludes private detail", () => {
  const summary = summarizeHomeRep(snapshot(), homePeriodRange("today", now), now);
  assert.deepEqual(summary.periodTotals, { calls: 80, quotes: 1, policies: 2, sai: 3, households: 2 });
  assert.equal(summary.callTarget, 70);
  assert.equal(summary.pyramidEarned, true);
  assert.deepEqual(summary.pyramid.filter((path) => path.met).map((path) => path.key), ["calls", "policies"]);
  assert.equal(summary.monthGoal, 40);
  assert.equal(JSON.stringify(summary).includes("PRIVATE CUSTOMER DETAIL"), false);
  assert.equal(JSON.stringify(summary).includes("privatePlanning"), false);
  const empty = summarizeHomeRep(snapshot({ kind: "available", value: [] }), homePeriodRange("today", now), now);
  assert.equal(empty.periodTotals?.calls, 0);
  assert.equal(empty.pyramid[0].actual, null); // No entry is distinct from a saved zero.
  assert.equal(empty.pyramidEarned, false);
  const missing = summarizeHomeRep(snapshot({ kind: "unavailable" }), homePeriodRange("today", now), now);
  assert.equal(missing.periodTotals, null);
  assert.equal(missing.monthSai, null);
  const wrongScope = snapshot();
  wrongScope.scope.repId = "foreign-rep";
  assert.throws(() => summarizeHomeRep(wrongScope, homePeriodRange("today", now), now), /scope/);
});

test("Admin Pyramid follows the Rep Home weekday rule even when weekend capacity was added", () => {
  const saturday = new Date("2026-10-17T17:00:00Z");
  const weekend = snapshot({ kind: "available", value: [{ ...row, date: "2026-10-17",
    id: "production-activity-rep-one-2026-10-17" }] });
  weekend.scope.date = "2026-10-17";
  if (weekend.calendar.kind !== "available") throw new Error("Fixture calendar unavailable");
  weekend.calendar.value.today = "2026-10-17";
  weekend.calendar.value.selections = [{ dateKey: "2026-10-17", selected: true, version: 1 }];
  const summary = summarizeHomeRep(weekend, homePeriodRange("today", saturday), saturday);
  assert.equal(summary.todayEligible, true);
  assert.equal(summary.pyramidDayEligible, false);
  assert.equal(summary.pyramidEarned, false);
});

test("a selected agency holiday can add capacity without earning a Pyramid", () => {
  const friday = new Date("2026-11-06T16:00:00Z");
  const holiday = snapshot({ kind: "available", value: [{ ...row, date: "2026-11-06",
    id: "production-activity-rep-one-2026-11-06" }] });
  holiday.scope.month = "2026-11";
  holiday.scope.date = "2026-11-06";
  if (holiday.calendar.kind !== "available") throw new Error("Fixture calendar unavailable");
  holiday.calendar.value.monthKey = "2026-11";
  holiday.calendar.value.today = "2026-11-06";
  holiday.calendar.value.holidays = [{ dateKey: "2026-11-06", name: "Agency holiday" }];
  holiday.calendar.value.selections = [{ dateKey: "2026-11-06", selected: true, version: 1 }];
  const summary = summarizeHomeRep(holiday, homePeriodRange("today", friday), friday);
  assert.equal(summary.todayEligible, true);
  assert.equal(summary.pyramidDayEligible, false);
  assert.equal(summary.pyramidEarned, false);
  assert.equal(summary.pyramid.some((path) => path.met), true);
});

test("Team totals protect incomplete reads and pooled ratios preserve counts and units", () => {
  const one = summarizeHomeRep(snapshot(), homePeriodRange("today", now), now);
  const two: HomeRepSummary = { ...one, id: "rep-two", name: "Rep Two", periodTotals: { calls: 0, quotes: 0,
    policies: 0, sai: 0, households: 0 }, recent: [] };
  const complete = aggregateHomeOverview([one, two]);
  assert.equal(complete.coverage.complete, true);
  assert.equal(complete.policiesPerQuote, 200);
  assert.equal(complete.saiPerQuote, 3);
  assert.equal(aggregateHomeOverview([{ ...one, periodTotals: { calls: 0, quotes: 0, policies: 0, sai: 0,
    households: 0 } }]).policiesPerQuote, null);
  const incomplete = aggregateHomeOverview([one, { ...two, periodTotals: null, activity: "unavailable" }]);
  assert.equal(incomplete.coverage.complete, false);
  assert.equal(incomplete.team, null);
  assert.equal(incomplete.recent.length, 0);
});

test("team recent work keeps the ten newest dates even when one Rep supplied them", () => {
  const one = summarizeHomeRep(snapshot(), homePeriodRange("today", now), now);
  const newest = Array.from({ length: 10 }, (_, index) => ({ ...one.recent[0], date: `2026-10-${String(14 - index).padStart(2, "0")}` }));
  const older = { ...one.recent[0], repId: "rep-two", repName: "Rep Two", date: "2026-10-04" };
  const result = aggregateHomeOverview([{ ...one, recent: newest }, { ...one, id: "rep-two", recent: [older] }]);
  assert.equal(result.recent.length, 10);
  assert.deepEqual(result.recent.map((entry) => entry.date), newest.map((entry) => entry.date));
});

function loadRoute(role: string, failedRep = "") {
  const source = readFileSync("src/app/api/august-mvp/home-overview/route.ts", "utf8");
  const exports: Record<string, unknown> = {};
  const calls: string[] = [];
  const actor = { userId: "admin", agencyId: "agency", providerUid: "provider" };
  const roster = [{ id: "rep-one", displayName: "Rep One" }, { id: "rep-two", displayName: "Rep Two" }];
  class SessionVerificationError extends Error { reason = "INVALID_OR_EXPIRED_SESSION"; }
  class AppAdmissionError extends Error {}
  class AgencySetupError extends Error {}
  class AdminActivityTargetError extends Error {}
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022 } }).outputText, { exports, require(name: string) {
    const modules: Record<string, unknown> = {
      "next/server": { NextResponse: { json: (body: unknown, init: ResponseInit) => new Response(JSON.stringify(body), init) } },
      "../../../../server/auth/admitted-session": { async verifyAdmittedServerSession() {
        return { user: { role, id: actor.userId, agencyId: actor.agencyId }, providerUid: actor.providerUid,
          email: "admin@example.test", authTimeSeconds: 1 }; } },
      "../../../../server/auth/session": { SessionVerificationError, ZPE_SESSION_COOKIE_NAME: "session",
        getSessionFailureHttpStatus: () => 401 },
      "../../../../server/auth/app-admission": { AppAdmissionError },
      "../../../../server/agency-setup/firestore-service": { AgencySetupError,
        createFirestoreAgencySetupService: () => ({ resolveActor: async () => actor }) },
      "../../../../server/activity/activity-truth-write": { AdminActivityTargetError },
      "../../../../server/stats/selected-stats": {
        async readAdminStatsRoster() { calls.push("roster"); return { scope: { userId: actor.userId, agencyId: actor.agencyId }, targets: roster }; },
        async readSelectedAdminStats(_actor: unknown, repId: string) { calls.push(repId);
          if (repId === failedRep) throw new Error("selected read failed"); return { target: { id: repId, displayName: repId } }; },
      },
      "../../../../home-admin/overview-model": { homePeriodRange: (period: HomePeriod) => ({ key: period, label: "Today",
        start: "2026-10-14", end: "2026-10-14", today: "2026-10-14" }),
        summarizeHomeRep: (selected: { target: { id: string; displayName: string } }) => ({ id: selected.target.id,
          name: selected.target.displayName, activity: "available", periodTotals: { calls: 1, quotes: 1,
            policies: 1, sai: 1, households: 1 }, recent: [] }), aggregateHomeOverview },
    };
    if (!(name in modules)) throw new Error(`Unexpected route dependency ${name}`);
    return modules[name];
  } });
  const get = exports.GET as (request: { cookies: { get(): { value: string } }; nextUrl: URL }) => Promise<Response>;
  const request = (query = "") => ({ cookies: { get: () => ({ value: "synthetic" }) },
    nextUrl: new URL(`https://zpe.test/api/august-mvp/home-overview${query}`) });
  return { calls, request, get };
}

test("Admin Home route denies Rep and protects agency totals when any selected read fails", async () => {
  const rep = loadRoute("REP");
  assert.equal((await rep.get(rep.request())).status, 403);
  assert.deepEqual(rep.calls, []);
  const admin = loadRoute("ADMIN", "rep-two");
  const result = await admin.get(admin.request("?period=today"));
  assert.equal(result.status, 200);
  const body = await result.json();
  assert.equal(body.coverage.complete, false);
  assert.equal(body.team, null);
  assert.deepEqual(admin.calls, ["roster", "rep-one", "rep-two", "roster"]);
  const selected = await admin.get(admin.request("?period=today&repId=rep-one"));
  assert.equal(selected.status, 200);
  assert.equal((await selected.json()).scope.repId, "rep-one");
  assert.equal(admin.calls.at(-1), "rep-one");
});
