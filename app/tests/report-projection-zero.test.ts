import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HomeProgressOverview } from "../src/august-mvp-shell/activity/home-activity-status";
import type { RepGoal } from "../src/august-mvp-shell/mvp-setup/types";
import { resolveSaiGoalProgress } from "../src/august-mvp-shell/stats/goal-progress";
import { buildPersonalProgressModel } from "../src/august-mvp-shell/stats/personal-progress";
import { buildHomeProgressModel } from "../src/august-mvp-shell/activity/home-projection";
import { getCurrentRepStatsPeriods } from "../src/august-mvp-shell/stats/periods";
import type { RepProjectionCalendarInput } from "../src/august-mvp-shell/stats/projection-calendar";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";

const now = new Date("2026-10-14T17:00:00Z");
const monthPeriod = getCurrentRepStatsPeriods(now).find((period) => period.kind === "month")!;
const repId = homeFixtureActivityRow.activityOwnerRep.repId;
const goal: RepGoal = { id: "rep-goal-report", repId, metric: "SOLD_ALLSTATE_ITEMS", periodKey: "2026-10",
  targetValue: 40, unit: "items", official: true, repEditable: false, mutationConnected: true, boundary: "synthetic" };
const calendar: RepProjectionCalendarInput = { kind: "ready", monthKey: "2026-10", holidays: [], selections: [], availability: [] };
const input = { goal, monthPeriod, monthRows: [], now, projectionCalendar: calendar };

test("confirmed empty current Activity projects zero with read-context provenance; legacy pace stays empty", () => {
  const baseline = resolveSaiGoalProgress(input);
  const value = resolveSaiGoalProgress({ ...input, activityReadConfirmed: true, productionActivityTruthSlice: true });
  assert.equal(baseline.kind, "protected");
  assert.equal(value.kind, "protected");
  if (value.kind === "protected") assert.equal(value.reason, "NO_DATA");
  assert.equal(value.officialProjection?.kind, "computed");
  if (value.officialProjection?.kind === "computed") {
    assert.equal(value.officialProjection.value.projectedFinish, 0);
    assert.equal(value.officialProjection.value.projectedGapOrSurplus, -40);
    assert.equal(value.officialProjection.productionActivityTruthSlice, true);
  }
  const preview = resolveSaiGoalProgress({ ...input, activityReadConfirmed: true });
  assert.equal(preview.officialProjection?.productionActivityTruthSlice, false);
});

test("no successful read never fabricates an empty production projection", () => {
  const value = resolveSaiGoalProgress({ ...input, productionActivityTruthSlice: true });
  assert.equal(value.officialProjection?.kind, "protected");
  assert.equal(value.officialProjection?.productionActivityTruthSlice, false);
  const failed = resolveSaiGoalProgress({ ...input, activityReadConfirmed: true, activityRowsProtected: true });
  assert.equal(failed.officialProjection?.kind, "protected");
});

test("missing goals, stale periods and unavailable calendar remain protected after successful empty reads", () => {
  for (const extra of [
    { goal: undefined },
    { goal: { ...goal, periodKey: "2026-09" } },
    { goal: { ...goal, targetValue: Number.NaN } },
    { projectionCalendar: { kind: "loading" as const } },
    { projectionCalendar: { kind: "unavailable" as const } },
    { projectionCalendar: { ...calendar, monthKey: "2026-09" } as RepProjectionCalendarInput },
  ]) {
    const value = resolveSaiGoalProgress({ ...input, activityReadConfirmed: true, ...extra });
    assert.equal(value.officialProjection?.kind, "protected");
  }
  const historical = resolveSaiGoalProgress({ ...input, now: new Date("2026-11-01T18:00:00Z"), activityReadConfirmed: true });
  assert.equal(historical.officialProjection?.kind, "protected");
});

test("zero elapsed capacity is unavailable even on a confirmed empty read", () => {
  const value = resolveSaiGoalProgress({ ...input, now: new Date("2026-11-01T18:00:00Z"),
    goal: { ...goal, periodKey: "2026-11" }, activityReadConfirmed: true,
    monthPeriod: getCurrentRepStatsPeriods(new Date("2026-11-01T18:00:00Z")).find((period) => period.kind === "month"),
    projectionCalendar: { kind: "ready", monthKey: "2026-11", holidays: [], selections: [], availability: [] } });
  assert.equal(value.officialProjection?.kind, "protected");
  if (value.officialProjection?.kind === "protected") assert.equal(value.officialProjection.reason, "NOT_COMPUTABLE");
});

test("Home model forwards explicit successful context without changing pyramid, planner or legacy rollups", () => {
  const common = { dailyGoals: [], goal, now, repId, rows: [], projectionCalendar: calendar,
    privatePlanningTarget: { periodKey: "2026-10", targetValue: 50 } };
  const legacy = buildPersonalProgressModel(common);
  const confirmed = buildPersonalProgressModel({ ...common, activityReadState: { kind: "available" }, productionActivityTruthSlice: true });
  assert.equal(legacy.goalProgress.officialProjection?.kind, "protected");
  assert.equal(confirmed.goalProgress.officialProjection?.kind, "computed");
  assert.deepEqual(confirmed.pyramidProgress, legacy.pyramidProgress);
  assert.deepEqual(confirmed.privatePlanningProgress, legacy.privatePlanningProgress);
  assert.deepEqual(confirmed.rollups, legacy.rollups);
  for (const kind of ["checking", "protected"] as const) {
    const protectedModel = buildPersonalProgressModel({ ...common, activityReadState: { kind }, productionActivityTruthSlice: true });
    assert.equal(protectedModel.goalProgress.kind, "protected");
    assert.notEqual(protectedModel.goalProgress.officialProjection?.kind, "computed");
  }
});

test("Home renders its confirmed zero projection while retaining unentered actuals and pace", () => {
  const progressModel = buildHomeProgressModel({ dailyGoals: [], goal, now, repId, rows: [],
    projectionCalendar: calendar, activityReadState: { kind: "available" }, productionActivityTruthSlice: true });
  const html = renderToStaticMarkup(createElement(HomeProgressOverview, {
    displayName: "Synthetic Rep", storageKind: "available", targetValue: undefined,
    officialTarget: 40, progressModel,
  }));
  // B093 renamed/restructured the monthly card; preserve the projection boundary.
  const marker = 'aria-label="This month&#x27;s progress"';
  assert.ok(html.includes(marker), "The current monthly progress section must render");
  const monthly = html.split(marker)[1].split("</section>")[0];
  assert.match(monthly, /Projected finish<\/span><strong>0<small> items<\/small><\/strong>/);
  assert.match(monthly, /<strong>Not entered<\/strong><span>of 40 items/);
  assert.match(monthly, /Needed per workday<\/span><strong>\u2014<\/strong>/);
  assert.equal(progressModel.privatePlanningProgress.kind, "protected");
  assert.equal(progressModel.pyramidProgress.kind, "protected");
});
