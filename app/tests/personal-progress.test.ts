import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ActivityMonthSummary } from "../src/august-mvp-shell/activity/activity-entry-client";
import { buildTrendPoints, ExecutionMetricsList } from "../src/august-mvp-shell/activity/home-activity-status";
import { getDailyExecutionMetricPresentation } from "../src/august-mvp-shell/activity/daily-execution";
import { buildSavedActivityMonthSummary } from "../src/august-mvp-shell/activity/saved-activity-summary";
import { ActivityRowCountCard, ProgressCard } from "../src/august-mvp-shell/goals/goals-panel";
import { MetricCard, PeriodSummaryCard } from "../src/august-mvp-shell/stats/rep-stats-panel";
import { getPersonalValueLabel } from "../src/august-mvp-shell/stats/activity-read-state";
import type { ActivityRepositoryDurableStorageStatus } from "../src/august-mvp-shell/activity/activity-repository";
import {
  APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
  PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
  type ActivityOfficialRow,
  type ActivityRowValues,
} from "../src/august-mvp-shell/activity/types";
import type { RepId, UserId } from "../src/august-mvp-shell/mvp-setup/types";
import {
  buildPeriodRollups,
  filterRowsForRepAndPeriod,
  sumActivityRows,
  repStatsMetricCatalog,
} from "../src/august-mvp-shell/stats/metrics";
import { buildPersonalProgressModel } from "../src/august-mvp-shell/stats/personal-progress";
import { getCurrentRepStatsPeriods } from "../src/august-mvp-shell/stats/periods";

// Synthetic non-Ava identities at one fixed instant on agency October 14 in every host timezone.
const repId = "rep-cohesion-synthetic-a" as RepId;
const otherRepId = "rep-cohesion-synthetic-b" as RepId;
const now = new Date("2026-10-14T17:00:00Z");

test("Home trend uses calendar spacing and includes zero SAI on an entered day", () => {
  const rows = [
    { date: "2026-10-03", values: { calls: 2, soldAllstateItems: 0 } },
    { date: "2026-10-22", values: { soldAllstateItems: 4 } },
  ] as ActivityOfficialRow[];
  const trend = buildTrendPoints(rows);
  assert.deepEqual(trend.points.map((point) => [point.date, point.value]),
    [["2026-10-03", 0], ["2026-10-22", 4]]);
  assert.ok(trend.points[1].x - trend.points[0].x > trend.width / 2);
  assert.ok(trend.points[0].y > trend.points[1].y);
});
const periods = getCurrentRepStatsPeriods(now);
const month = periods.find((period) => period.kind === "month")!;
const zeroValues: ActivityRowValues = {
  calls: 0,
  talkTimeMinutes: 0,
  policyQuotes: 0,
  soldPolicies: 0,
  soldAllstateItems: 0,
  soldNonAllstateItems: 0,
  soldAllstatePremium: 0,
  soldNonAllstatePremium: 0,
  totalHouseholdsSold: 0,
  bundledHouseholds: 0,
  financialServicesReferrals: 0,
};

function row(
  id: string,
  date = "2026-10-14",
  values: Partial<ActivityRowValues> = {},
  owner = repId,
  production = true,
): ActivityOfficialRow {
  const boundary = production
    ? PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY
    : APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY;
  return {
    id,
    date,
    actingUser: { userId: "user-cohesion-synthetic" as UserId, displayName: "Synthetic user" },
    activityOwnerRep: { repId: owner, displayName: "Synthetic rep" },
    userRepMappingStatus: "RESOLVED_SELF_ENTRY",
    selfEntry: true,
    status: production ? "PRODUCTION_OFFICIAL_ACCEPTED" : "APP_LOCAL_OFFICIAL_ACCEPTED",
    createdAt: "2026-10-14T17:00:00Z",
    updatedAt: "2026-10-14T17:00:00Z",
    editCount: 0,
    editReviewState: "INSIDE_SELF_EDIT_WINDOW",
    values: { ...zeroValues, ...values },
    householdDetail: "",
    detailCompletion: {
      soldAllstatePremiumProvided: true,
      soldNonAllstatePremiumProvided: true,
      householdDetailProvided: true,
    },
    sourceProvenance: {
      sourceChannel: "ACTIVITY_PAGE_FORM",
      sourceDocuments: [],
      productionPersistence: production,
      officialProductionPersistence: production,
      appLocalOnly: !production,
      dogfoodMigrated: false,
      boundary,
    },
    boundary,
    storageMode: production ? "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" : "APP_LOCAL_BROWSER_DURABLE",
    productionPersistence: production,
    officialProductionPersistence: production,
    officialActivityState: true,
    sharedVisibleActivityState: false,
    feedsPersonalRepStats: true,
    feedsOfficialStats: false,
    feedsLeaderboard: false,
    feedsCompetitionStandings: false,
    feedsOperatingOverviewOfficialMetrics: false,
    feedsReportsOrExports: false,
    feedsCompensation: false,
    feedsCrmOrAllstate: false,
  };
}

function model(rows: readonly ActivityOfficialRow[], owner: RepId | undefined = repId) {
  return buildPersonalProgressModel({ dailyGoals: [], goal: undefined, now, repId: owner, rows });
}

test("real row filter retains only accepted personal rows for this rep and period", () => {
  const own = row("own", "2026-10-14", { calls: 12 });
  const preview = row("preview", "2026-10-13", { calls: 4 }, repId, false);
  const other = row("other", "2026-10-14", { calls: 500 }, otherRepId);
  const old = row("old", "2026-09-30", { calls: 500 });
  const unsupported = { ...row("unsupported"), boundary: "unsupported-provenance" };
  assert.deepEqual(filterRowsForRepAndPeriod([own, preview, other, old, unsupported], repId, month).map((item) => item.id), ["own", "preview"]);
});

test("real filter fails closed for every excluded shared-output or provenance flag", () => {
  const invalid = [
    { ...row("leaderboard"), feedsLeaderboard: true },
    { ...row("competition"), feedsCompetitionStandings: true },
    { ...row("overview"), feedsOperatingOverviewOfficialMetrics: true },
    { ...row("exports"), feedsReportsOrExports: true },
    { ...row("compensation"), feedsCompensation: true },
    { ...row("integration"), feedsCrmOrAllstate: true },
    { ...row("shared"), sharedVisibleActivityState: true },
    { ...row("official-stats"), feedsOfficialStats: true },
    { ...row("not-personal"), feedsPersonalRepStats: false },
    { ...row("not-official"), officialActivityState: false },
    { ...row("dogfood"), sourceProvenance: { ...row("dogfood").sourceProvenance, dogfoodMigrated: true } },
    { ...row("wrong-storage"), storageMode: "APP_LOCAL_BROWSER_DURABLE" },
  ] as unknown as ActivityOfficialRow[];
  assert.deepEqual(filterRowsForRepAndPeriod(invalid, repId, month), []);
  assert.deepEqual(filterRowsForRepAndPeriod([row("valid")], undefined, month), []);
});

test("real sum uses independently specified values for every metric", () => {
  const a = row("a", "2026-10-13", { calls: 12, talkTimeMinutes: 30, policyQuotes: 3, soldPolicies: 2, soldAllstateItems: 3, soldNonAllstateItems: 1, soldAllstatePremium: 125.25, soldNonAllstatePremium: 40.5, totalHouseholdsSold: 2, bundledHouseholds: 1, financialServicesReferrals: 2 });
  const b = row("b", "2026-10-14", { calls: 8, talkTimeMinutes: 20, policyQuotes: 2, soldPolicies: 1, soldAllstateItems: 2, soldNonAllstateItems: 2, soldAllstatePremium: 74.75, soldNonAllstatePremium: 9.5, totalHouseholdsSold: 1, bundledHouseholds: 0, financialServicesReferrals: 1 });
  assert.deepEqual(sumActivityRows([a, b]), {
    calls: 20, talkTimeMinutes: 50, policyQuotes: 5, soldPolicies: 3,
    soldAllstateItems: 5, soldNonAllstateItems: 3,
    soldAllstatePremium: 200, soldNonAllstatePremium: 50,
    totalHouseholdsSold: 3, bundledHouseholds: 1, financialServicesReferrals: 3,
  });
});

test("empty periods never become computed zero totals", () => {
  for (const rollup of buildPeriodRollups([], repId, periods)) {
    assert.equal(rollup.totals.kind, "protected");
    if (rollup.totals.kind === "protected") assert.equal(rollup.totals.reason, "NO_DATA");
  }
  assert.equal(model([]).todayRow, undefined);
});

test("a recorded all-zero row remains in history but does not count as an entered day", () => {
  const value = model([row("zero")]);
  assert.equal(value.dayRollup?.totals.kind, "protected");
  assert.equal(value.monthRollup?.totals.kind, "protected");
  assert.equal(value.todayRow, undefined);
  assert.deepEqual(filterRowsForRepAndPeriod([row("zero")], repId, month), []);
  assert.equal(row("zero").values.calls, 0);
});

test("same actual helpers agree on day/week/month values and leave goals unconfigured", () => {
  const rows = [row("today", "2026-10-14", { calls: 12, soldAllstateItems: 2 }), row("yesterday", "2026-10-13", { calls: 8, soldAllstateItems: 3 }), row("old-week", "2026-10-02", { calls: 5, soldAllstateItems: 1 })];
  const value = model(rows);
  assert.deepEqual(value.rollups.map((rollup) => rollup.totals.kind === "computed" ? rollup.totals.value.calls : undefined), [12, 20, 25]);
  assert.equal(value.goalProgress.kind, "protected");
  if (value.goalProgress.kind === "protected") assert.equal(value.goalProgress.reason, "NO_GOAL_CONFIGURED");
  assert.equal(value.pyramidProgress.kind, "protected");
  if (value.pyramidProgress.kind === "protected") assert.equal(value.pyramidProgress.reason, "NO_GOAL_CONFIGURED");
});

test("changing the current rep cannot carry the other rep's totals or rows", () => {
  const rows = [row("a", "2026-10-14", { calls: 12 }), row("b", "2026-10-14", { calls: 3 }, otherRepId)];
  const a = model(rows);
  const b = model(rows, otherRepId);
  assert.deepEqual(a.todayRows.map((item) => item.id), ["a"]);
  assert.deepEqual(b.todayRows.map((item) => item.id), ["b"]);
  assert.equal(b.dayRollup?.totals.kind === "computed" ? b.dayRollup.totals.value.calls : undefined, 3);
  assert.deepEqual(buildPersonalProgressModel({ dailyGoals: [], goal: undefined, now, repId: undefined, rows }).todayRows, []);
});

test("protected source suppresses previously supplied row values", () => {
  const value = buildPersonalProgressModel({ activityRowsProtected: true, dailyGoals: [], goal: undefined, now, repId, rows: [row("old", "2026-10-14", { calls: 999 })] });
  assert.deepEqual(value.todayRows, []);
  assert.deepEqual(value.monthRows, []);
  assert.equal(value.monthRollup?.totals.kind, "protected");
});

test("checking source remains loading even when old rows are present", () => {
  const value = buildPersonalProgressModel({ activityReadState: { kind: "checking" }, dailyGoals: [], goal: undefined, now, repId, rows: [row("old", "2026-10-14", { calls: 999 })] });
  assert.deepEqual(value.todayRows, []);
  assert.equal(value.monthRollup?.totals.kind, "protected");
  if (value.monthRollup?.totals.kind === "protected") {
    assert.equal(value.monthRollup.totals.reason, "NOT_YET_LOADED");
    assert.equal(value.monthRollup.totals.label, "Loading");
  }
});

test("failed read stays unavailable and cannot masquerade as an empty success", () => {
  const value = buildPersonalProgressModel({ activityReadState: { kind: "protected" }, dailyGoals: [], goal: undefined, now, repId, rows: [] });
  assert.equal(value.monthRollup?.totals.kind, "protected");
  if (value.monthRollup?.totals.kind === "protected") {
    assert.equal(value.monthRollup.totals.reason, "PROTECTED_UNAVAILABLE");
    assert.equal(value.monthRollup.totals.label, "Unavailable");
  }
});

const readStates: readonly ActivityRepositoryDurableStorageStatus[] = [
  { kind: "checking", detail: "Synthetic delayed read" },
  { kind: "protected", reason: "READ_FAILURE", detail: "Synthetic failed read" },
  { kind: "available", detail: "Synthetic complete read" },
];

test("Activity and Stats use the same real rollup for mixed accepted and excluded rows", () => {
  const rows = [
    row("a", "2026-10-14", { calls: 12, policyQuotes: 3 }),
    row("b", "2026-10-13", { calls: 8, policyQuotes: 2 }),
    row("other", "2026-10-14", { calls: 999 }, otherRepId),
    row("outside", "2026-09-30", { calls: 999 }),
    { ...row("excluded"), feedsLeaderboard: true } as unknown as ActivityOfficialRow,
  ];
  const summary = buildSavedActivityMonthSummary({ activityReadState: { kind: "available" }, monthDate: now, repId, rows });
  const statsTotals = model(rows).monthRollup!.totals;
  assert.equal(summary.totals.kind, "computed");
  assert.equal(statsTotals.kind, "computed");
  if (summary.totals.kind === "computed" && statsTotals.kind === "computed") {
    assert.deepEqual(summary.totals.value, statsTotals.value);
    assert.equal(summary.totals.authority, statsTotals.authority);
    assert.equal(summary.totals.officialSharedTruth, false);
  }
  assert.deepEqual(summary.rows.map((item) => item.id), ["a", "b"]);
  if (summary.totals.kind === "computed") {
    assert.equal(summary.totals.value.calls, 20);
    assert.equal(summary.totals.value.policyQuotes, 5);
  }
});

test("production, preview, and mixed source rollups preserve their personal-only labels", () => {
  const production = model([row("production", "2026-10-14", { calls: 1 })]).monthRollup!.totals;
  const preview = model([row("preview", "2026-10-14", { calls: 1 }, repId, false)]).monthRollup!.totals;
  const mixed = model([row("production", "2026-10-14", { calls: 1 }), row("preview", "2026-10-13", { calls: 1 }, repId, false)]).monthRollup!.totals;
  assert.equal(production.productionActivityTruthSlice, true);
  assert.equal(preview.productionActivityTruthSlice, false);
  assert.equal(mixed.productionActivityTruthSlice, false);
  for (const value of [production, preview, mixed]) assert.equal(value.officialSharedTruth, false);
});

test("Home displays actual counts without a target and keeps a zero target distinct from missing", () => {
  assert.deepEqual(getDailyExecutionMetricPresentation({ activityReadState: { kind: "available" }, currentValue: 12, targetValue: undefined }), {
    state: "recorded", valueLabel: "12", targetLabel: "Daily target not configured",
  });
  assert.deepEqual(getDailyExecutionMetricPresentation({ activityReadState: { kind: "available" }, currentValue: 0, targetValue: 0 }), {
    state: "not-entered", valueLabel: "Not entered", targetLabel: "Daily target: 0",
  });
  assert.equal(getDailyExecutionMetricPresentation({ activityReadState: { kind: "available" }, currentValue: 25, targetValue: undefined, unitLabel: "min" }).valueLabel, "25 min");
  assert.equal(getDailyExecutionMetricPresentation({ activityReadState: { kind: "available" }, currentValue: undefined, targetValue: 10 }).valueLabel, "Not entered");
});

test("Home never displays retained counts while checking or unavailable", () => {
  for (const state of readStates.slice(0, 2)) {
    const value = getDailyExecutionMetricPresentation({ activityReadState: state, currentValue: 999, targetValue: undefined });
    assert.equal(value.valueLabel, state.kind === "checking" ? "Loading" : "Unavailable");
    assert.equal(value.state, "protected");
    assert.equal(value.targetLabel, "Daily target not configured");
  }
});

test("loading and unavailable sources leave independently absent goals visibly unconfigured", () => {
  for (const state of readStates) {
    const value = buildPersonalProgressModel({ activityReadState: state, dailyGoals: [], goal: undefined, now, repId, rows: [] });
    assert.equal(value.goalProgress.kind, "protected");
    if (value.goalProgress.kind === "protected") {
      assert.equal(value.goalProgress.reason, "NO_GOAL_CONFIGURED");
      assert.equal(value.goalProgress.label, "Not configured");
    }
    assert.equal(value.pyramidProgress.label, "Not configured");
  }
});

test("configured private planning preserves checking and unavailable source states", () => {
  for (const state of readStates.slice(0, 2)) {
    const value = buildPersonalProgressModel({ activityReadState: state, dailyGoals: [], goal: undefined, now, privatePlanningTarget: { periodKey: "2026-10", targetValue: 40 }, repId, rows: [row("old", "2026-10-14", { soldAllstateItems: 999 })] });
    assert.equal(value.privatePlanningProgress.kind, "protected");
    assert.equal(value.privatePlanningProgress.label, state.kind === "checking" ? "Loading" : "Unavailable");
  }
});

test("month-end keeps known private progress when no workdays remain", () => {
  const monthEnd = new Date("2026-10-31T17:00:00Z"); // Saturday, Chicago agency date.
  const value = buildPersonalProgressModel({
    activityReadState: { kind: "available" },
    dailyGoals: [],
    goal: undefined,
    now: monthEnd,
    privatePlanningTarget: { periodKey: "2026-10", targetValue: 10 },
    repId,
    rows: [row("october-last", "2026-10-30", { soldAllstateItems: 6 })],
  }).privatePlanningProgress;

  assert.equal(value.kind, "computed");
  if (value.kind === "computed") {
    assert.equal(value.value.actual, 6);
    assert.equal(value.value.target, 10);
    assert.equal(value.value.remaining, 4);
    assert.equal(value.value.gapOrSurplus, -4);
    assert.equal(value.value.workdays.remainingWorkdaysIncludingToday, 0);
    assert.equal(value.value.neededPerRemainingWorkday, undefined);
  }
});

test("personal periods advance at Chicago midnight, including the fall DST boundary", () => {
  const beforeMidnight = getCurrentRepStatsPeriods(new Date("2026-11-01T04:59:00Z"));
  const afterMidnight = getCurrentRepStatsPeriods(new Date("2026-11-01T05:01:00Z"));

  assert.equal(beforeMidnight.find((period) => period.kind === "day")?.key, "2026-10-31");
  assert.equal(beforeMidnight.find((period) => period.kind === "month")?.key, "2026-10");
  assert.equal(afterMidnight.find((period) => period.kind === "day")?.key, "2026-11-01");
  assert.equal(afterMidnight.find((period) => period.kind === "month")?.key, "2026-11");
});

test("server-rendered Activity summary keeps zero-only history separate from entered days", () => {
  const cases = [
    { status: readStates[0], rows: [row("old", "2026-10-14", { calls: 999 })], label: "Loading" },
    { status: readStates[1], rows: [], label: "Unavailable" },
    { status: readStates[2], rows: [], label: "Not entered" },
    { status: readStates[2], rows: [row("zero")], label: "Not entered" },
    { status: readStates[2], rows: [row("entered", "2026-10-14", { calls: 12 })], label: "12" },
  ];
  for (const input of cases) {
    const markup = renderToStaticMarkup(createElement(ActivityMonthSummary, { ...input, monthDate: now, repId }));
    assert.ok(markup.includes(`<strong>${input.label}</strong>`));
    assert.doesNotMatch(markup, /<strong>999<\/strong>/);
    if (input.label === "12") assert.match(markup, /Saved Activity from 1 day/);
    else assert.doesNotMatch(markup, /Saved Activity from 1 day/);
  }
});

test("server-rendered Stats cards separate zero-only history from zero totals in an entered month", () => {
  const calls = repStatsMetricCatalog.find((metric) => metric.field === "calls")!;
  for (const [state, rows, label] of [
    [readStates[0], [row("old", "2026-10-14", { calls: 999 })], "Loading"],
    [readStates[1], [], "Unavailable"],
    [readStates[2], [], "Not entered"],
    [readStates[2], [row("zero")], "Not entered"],
    [readStates[2], [row("other-metric", "2026-10-14", { soldAllstateItems: 2 })], "0"],
    [readStates[2], [row("calls", "2026-10-14", { calls: 12 })], "12"],
  ] as const) {
    const rollup = buildPersonalProgressModel({ activityReadState: state, dailyGoals: [], goal: undefined, now, repId, rows }).monthRollup!;
    assert.equal(getPersonalValueLabel(rollup.totals), label === "12" || rows[0]?.id === "other-metric" ? "Saved" : label);
    const metric = renderToStaticMarkup(createElement(MetricCard, { metric: calls, totals: rollup.totals }));
    assert.ok(metric.includes(`<strong>${label}</strong>`));
    const period = renderToStaticMarkup(createElement(PeriodSummaryCard, { rollup }));
    assert.doesNotMatch(period, /<dd>999<\/dd>/);
    if (label !== "12") assert.doesNotMatch(period, /<dd>12<\/dd>/);
  }
});

test("server-rendered Home confirms saved work independently of goal configuration", () => {
  const value = model([row("saved", "2026-10-14", { calls: 12 })]);
  const markup = renderToStaticMarkup(createElement(ExecutionMetricsList, {
    storageKind: "available",
    dailyPlans: [{ currentValue: value.todayRow?.values.calls, field: "calls", icon: "phone", label: "Calls", metric: "CALLS", targetValue: undefined }],
  }));
  assert.match(markup, /<strong>12<\/strong>/);
  assert.match(markup, /Daily target not configured/);
  assert.doesNotMatch(markup, /home-execution-metric--complete/);
});

test("server-rendered Goals keeps an absent official goal visibly unconfigured", () => {
  const value = model([row("saved", "2026-10-14", { soldAllstateItems: 2 })]);
  const markup = renderToStaticMarkup(createElement(ProgressCard, { eyebrow: "Official goal", progress: value.goalProgress, title: "Official SAI Progress" }));
  assert.match(markup, /Not configured/);
  assert.match(markup, /Official goal not configured/);
  assert.doesNotMatch(markup, /role="progressbar"/);
});

test("server-rendered Goals row count cannot imply empty data during loading or failure", () => {
  for (const [state, rows, label] of [
    [readStates[0], [row("old")], "Loading"],
    [readStates[1], [], "Unavailable"],
    [readStates[2], [], "Not entered"],
    [readStates[2], [row("zero")], "Not entered"],
    [readStates[2], [row("entered", "2026-10-14", { calls: 12 })], "1"],
  ] as const) {
    const value = buildPersonalProgressModel({ activityReadState: state, dailyGoals: [], goal: undefined, now, repId, rows });
    const markup = renderToStaticMarkup(createElement(ActivityRowCountCard, { monthRollup: value.monthRollup, repDisplayName: "Synthetic rep" }));
    assert.ok(markup.includes(`<strong>${label}</strong>`));
    assert.doesNotMatch(markup, /<strong>0<\/strong>/);
  }
});

test("server-rendered Home treats a zero field as blank while retaining protected states", () => {
  for (const [storageKind, currentValue, label] of [
    ["available", undefined, "Not entered"],
    ["available", 0, "Not entered"],
    ["checking", 999, "Loading"],
    ["protected", 999, "Unavailable"],
  ] as const) {
    const markup = renderToStaticMarkup(createElement(ExecutionMetricsList, { storageKind, dailyPlans: [{ currentValue, field: "calls", icon: "phone", label: "Calls", metric: "CALLS", targetValue: undefined }] }));
    assert.ok(markup.includes(`<strong>${label}</strong>`));
    assert.doesNotMatch(markup, /<strong>999<\/strong>/);
    assert.match(markup, /Daily target not configured/);
  }
});
