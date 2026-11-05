import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import {
  DEFAULT_POSITIONS, editableMonth, reconcileAgencyActuals, resolveRepGoals,
  selectDated, upsertDated, type AgencyReport, type QualifyingActivity,
  type RepGoalValue,
} from "../src/server/agency-setup/performance-domain";
import { LOCKED_ROLE_TEMPLATES, roleHasPermissions } from "../src/server/agency-setup/domain";
import { canReadAgencyPerformance } from "../src/server/agency-setup/performance-read-access";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();

test("retained Setup reads use bounded calendar context without retired scorecard data", async () => {
  const { readAgencySetupPerformance } = await import("../src/server/agency-setup/performance-service");
  const reads: string[] = [];
  function collection(path: string): unknown {
    return {
      doc(id: string) { return { collection: (name: string) => collection(`${path}/${id}/${name}`) }; },
      async get() {
        reads.push(path);
        if (/performanceTargets|performanceReports|activityRows/.test(path)) throw new Error("retired scorecard read");
        return { docs: path.endsWith("performanceHolidays") ? [{ data: () => ({ date: "2026-12-25", name: "Christmas", active: true, version: 1 }) }] : [] };
      },
    };
  }
  const db = { collection } as unknown as Firestore;
  const result = await readAgencySetupPerformance({ agencyId: "agency-a" }, db, new Date("2026-11-05T12:00:00Z"));
  assert.deepEqual(result.calendar, { month: "2026-11", today: "2026-11-05" });
  assert.equal(result.holidays[0]?.name, "Christmas");
  assert.ok(result.positions.length >= 1);
  assert.equal(reads.length, 4);
  assert.equal(Object.hasOwn(result, "actuals"), false);
  assert.equal(Object.hasOwn(result, "targets"), false);
  assert.equal(Object.hasOwn(result, "reports"), false);
});

test("compatible legacy and current Admin templates expose the same standard agency capabilities", () => {
  const legacy = { role: "ADMIN", capabilities: LOCKED_ROLE_TEMPLATES.ADMIN.permissions
    .filter((permission) => roleHasPermissions("ADMIN", [permission], 1)) };
  const current = { role: "ADMIN", capabilities: LOCKED_ROLE_TEMPLATES.ADMIN.permissions
    .filter((permission) => roleHasPermissions("ADMIN", [permission], 2)) };
  assert.deepEqual(legacy.capabilities, current.capabilities);
  for (const view of ["setup", "reporting", "report", "summary"] as const) {
    assert.equal(canReadAgencyPerformance(legacy, view), true, view);
    assert.equal(canReadAgencyPerformance(current, view), true, view);
  }
  for (const permission of ["VIEW_REP_OFFICIAL_GOALS", "VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"] as const)
    assert.equal(roleHasPermissions("ADMIN", [permission], 1), true, permission);
  for (const permission of ["SUBMIT_AGENCY_ALLSTATE_REPORT", "SUBMIT_AGENCY_VC_REPORT"] as const) {
    assert.equal(roleHasPermissions("ADMIN", [permission], 1), true, permission);
    assert.equal(roleHasPermissions("REP", [permission], 1), false, permission);
  }
  for (const permission of ["EDIT_OFFICIAL_REP_GOALS", "MANAGE_AGENCY_GOALS", "MANAGE_PERFORMANCE_POSITIONS",
    "ASSIGN_PERFORMANCE_POSITION_TO_REP", "MANAGE_AGENCY_HOLIDAY_LIST", "VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"] as const) {
    assert.equal(roleHasPermissions("ADMIN", [permission], 1), true, permission);
    assert.equal(roleHasPermissions("ADMIN", [permission], 2), true, permission);
    assert.equal(roleHasPermissions("REP", [permission], 1), false, permission);
    for (const invalidVersion of [0, 3, "1", null])
      assert.equal(roleHasPermissions("ADMIN", [permission], invalidVersion), false, `${permission}: ${invalidVersion}`);
  }
  const missing = { ...legacy, capabilities: legacy.capabilities.filter((permission) => permission !== "VIEW_AGENCY_ITEM_TOTAL") };
  assert.equal(canReadAgencyPerformance(missing, "setup"), true);
  for (const view of ["reporting", "report", "summary"] as const)
    assert.equal(canReadAgencyPerformance(missing, view), false, view);
  const rep = { role: "REP", capabilities: ["VIEW_HOME_REP_MODE", "VIEW_OWN_GOALS"] };
  assert.equal(canReadAgencyPerformance(rep, "summary"), true);
  for (const view of ["setup", "reporting", "report"] as const)
    assert.equal(canReadAgencyPerformance(rep, view), false, view);
  assert.equal(canReadAgencyPerformance({ role: "MANAGER", capabilities: current.capabilities }, "setup"), false);
});

test("position defaults and persistent individual values resolve independently of security roles", () => {
  const assignment = { version: 1, history: [{ effectiveMonth: "2026-10", value: "executive-service-manager" }] };
  const individual = { version: 2, history: [
    { effectiveMonth: "2026-10", value: { monthlyItems: 52, daily: null } },
    { effectiveMonth: "2026-12", value: { monthlyItems: null, daily: null } },
  ] satisfies { effectiveMonth: string; value: RepGoalValue }[] };
  const october = resolveRepGoals("2026-10", DEFAULT_POSITIONS, assignment, individual);
  const november = resolveRepGoals("2026-11", DEFAULT_POSITIONS, assignment, individual);
  const december = resolveRepGoals("2026-12", DEFAULT_POSITIONS, assignment, individual);
  assert.equal(october.monthlyItems, 52);
  assert.equal(october.daily?.calls, 100);
  assert.equal(november.monthlyItems, 52);
  assert.equal(december.monthlyItems, 40);
  assert.equal(roleHasPermissions("REP", ["MANAGE_PERFORMANCE_POSITIONS"]), false);
  assert.equal(roleHasPermissions("ADMIN", ["MANAGE_PERFORMANCE_POSITIONS"], 2), true);
  assert.equal(roleHasPermissions("ADMIN", ["MANAGE_PERFORMANCE_POSITIONS"], 1), true);
});

test("fixed launch month ignores later individual daily history while preserving earlier history and monthly goals", () => {
  const assignment = { version: 1, history: [{ effectiveMonth: "2026-01", value: "executive-service-manager" }] };
  const individual = { version: 1, history: [{ effectiveMonth: "2026-01", value: {
    monthlyItems: 55, daily: { calls: 500, policyQuotes: 8, soldPolicies: 4, talkMinutes: 240 },
  } }] };
  const prior = resolveRepGoals("2026-10", DEFAULT_POSITIONS, assignment, individual, "2026-11");
  const launch = resolveRepGoals("2026-11", DEFAULT_POSITIONS, assignment, individual, "2026-11");
  const later = resolveRepGoals("2027-02", DEFAULT_POSITIONS, assignment, individual, "2026-11");
  assert.equal(prior.daily?.calls, 500);
  assert.equal(launch.daily?.calls, 100);
  assert.equal(later.daily?.calls, 100);
  assert.equal(launch.monthlyItems, 55);
});

test("default position edits next month preserve the current and past month", () => {
  const position = DEFAULT_POSITIONS[1];
  const history = upsertDated(position.history, "2026-11", {
    monthlyItems: 60, daily: { calls: 275, policyQuotes: 5, soldPolicies: 2, talkMinutes: 180 },
  });
  assert.equal(selectDated(history, "2026-09")?.monthlyItems, 40);
  assert.equal(selectDated(history, "2026-10")?.monthlyItems, 40);
  assert.equal(selectDated(history, "2026-11")?.monthlyItems, 60);
  assert.equal(editableMonth("2026-09", "2026-10"), false);
  assert.equal(editableMonth("2026-10", "2026-10"), true);
  assert.equal(editableMonth("2026-11", "2026-10"), true);
});

const report = (stream: "ALLSTATE" | "VC", submissionDay: string,
  coverageDate: string, items: number): AgencyReport => ({
  stream, submissionDay, coverageDate, periodMonth: coverageDate.slice(0, 7), items,
  version: 1, correctionCount: 0,
});
const activity = (key: string, date: string, soldAllstateItems: number): QualifyingActivity =>
  ({ key, date, soldAllstateItems });

test("missed Allstate updates use latest through-yesterday baseline plus subsequent saved days once", () => {
  const rows = [
    activity("rep-a:2026-10-09", "2026-10-09", 4),
    activity("rep-a:2026-10-10", "2026-10-10", 3),
    activity("rep-a:2026-10-11", "2026-10-11", 2),
    activity("rep-a:2026-10-11", "2026-10-11", 2),
  ];
  const first = reconcileAgencyActuals("2026-10", [report("ALLSTATE", "2026-10-10", "2026-10-09", 90)],
    rows, "2026-10-11");
  assert.equal(first.allstate.items, 95);
  assert.equal(first.allstate.additions, 5);
  const second = reconcileAgencyActuals("2026-10", [
    report("ALLSTATE", "2026-10-10", "2026-10-09", 90),
    report("ALLSTATE", "2026-10-12", "2026-10-11", 96),
  ], [...rows, activity("rep-a:2026-10-12", "2026-10-12", 1)], "2026-10-12");
  assert.equal(second.allstate.items, 97);
  assert.equal(second.allstate.additions, 1);
});

test("saved Activity edits recompute, VC stays independent, and a new month resets without a fabricated report", () => {
  const reports = [report("ALLSTATE", "2026-10-10", "2026-10-09", 90),
    report("VC", "2026-10-10", "2026-10-07", 18)];
  const updated = reconcileAgencyActuals("2026-10", reports,
    [activity("rep-a:2026-10-10", "2026-10-10", 6)], "2026-10-10");
  assert.equal(updated.allstate.items, 96);
  assert.equal(updated.vc.items, 18);
  assert.equal(updated.vc.mayLagAllstate, true);
  const newMonth = reconcileAgencyActuals("2026-11", reports,
    [activity("rep-a:2026-10-31", "2026-10-31", 6)], "2026-11-01");
  assert.equal(newMonth.allstate.items, 0);
  assert.equal(newMonth.allstate.officialReport, false);
  assert.equal(newMonth.vc.items, 0);
});
