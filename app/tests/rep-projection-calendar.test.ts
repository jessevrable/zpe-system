import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HomeProgressOverview } from "../src/august-mvp-shell/activity/home-activity-status";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";
import type { RepGoal } from "../src/august-mvp-shell/mvp-setup/types";
import { resolveSaiGoalProgress } from "../src/august-mvp-shell/stats/goal-progress";
import { buildPersonalProgressModel } from "../src/august-mvp-shell/stats/personal-progress";
import { buildHomeProgressModel } from "../src/august-mvp-shell/activity/home-projection";
import { getCurrentRepStatsPeriods } from "../src/august-mvp-shell/stats/periods";
import {
  projectionCalendarInputFromRead,
  resolveRepProjectionWorkdays,
  type RepProjectionCalendarInput,
} from "../src/august-mvp-shell/stats/projection-calendar";
import type { GoalProgressResult } from "../src/august-mvp-shell/stats/types";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";

const now = new Date("2026-10-14T17:00:00Z");
const monthPeriod = getCurrentRepStatsPeriods(now).find((period) => period.kind === "month")!;
const repId = homeFixtureActivityRow.activityOwnerRep.repId;
const goal: RepGoal = {
  id: "rep-goal-projection-fixture", repId, periodKey: "2026-10", metric: "SOLD_ALLSTATE_ITEMS",
  targetValue: 40, unit: "items", official: true, repEditable: false, mutationConnected: true, boundary: "synthetic",
};
const calendar: Extract<RepProjectionCalendarInput, { kind: "ready" }> = {
  kind: "ready", availability: [], monthKey: "2026-10", holidays: [{ dateKey: "2026-10-12" }], selections: [],
};
function row(date: string, sai: number): ActivityOfficialRow {
  return { ...homeFixtureActivityRow, id: `projection-${date}`, date,
    values: { ...homeFixtureActivityRow.values, calls: 1, soldAllstateItems: sai } };
}
const rows = [row("2026-10-10", 5), row("2026-10-14", 7)];
function progress(projectionCalendar: RepProjectionCalendarInput | undefined, activityRows = rows) {
  return resolveSaiGoalProgress({ goal, monthPeriod, monthRows: activityRows, now, projectionCalendar });
}
function legacyOnly(value: GoalProgressResult) {
  const result = { ...value };
  delete result.officialProjection;
  return result;
}

test("calendar dates count once: weekday holidays excluded, selected weekends/holidays included, ordinary dates not doubled", () => {
  const result = resolveRepProjectionWorkdays({ period: monthPeriod, now, calendar: {
    ...calendar, holidays: [...calendar.holidays, { dateKey: "2026-10-03" }],
    selections: [
      { dateKey: "2026-10-03", selected: true }, { dateKey: "2026-10-03", selected: true },
      { dateKey: "2026-10-12", selected: true }, { dateKey: "2026-10-13", selected: true },
      { dateKey: "2026-10-04", selected: false },
    ],
  } });
  assert.equal(result.kind, "computed");
  if (result.kind !== "computed") return;
  assert.equal(result.value.totalWorkdays, 23);
  assert.equal(result.value.elapsedWorkdays, 11);
  assert.equal(result.value.remainingWorkdaysIncludingToday, 13);
});

test("blank elapsed choices affect capacity without supplying or suppressing any Activity", () => {
  const before = progress(calendar);
  const after = progress({ ...calendar, selections: [
    { dateKey: "2026-10-03", selected: true },
    { dateKey: "2026-10-10", selected: true },
  ] });
  assert.deepEqual(legacyOnly(after), before.kind === "computed" ? legacyOnly(before) : before);
  assert.equal(after.kind, "computed");
  if (after.kind !== "computed" || before.kind !== "computed"
    || after.officialProjection?.kind !== "computed" || before.officialProjection?.kind !== "computed") return;
  assert.equal(before.value.actual, 12);
  assert.equal(after.value.actual, 12);
  assert.equal(before.officialProjection.value.projectedFinish, (12 / 9) * 21);
  assert.equal(after.officialProjection.value.projectedFinish, (12 / 11) * 23);
  assert.equal(after.officialProjection.value.projectedGapOrSurplus, (12 / 11) * 23 - 40);
  assert.equal(rows.length, 2);
  assert.equal(rows.some((item) => item.date === "2026-10-03"), false);
});

test("removing a selected worked day changes only projection capacity, not saved work, pace or private planning", () => {
  const input = { dailyGoals: [], goal, now, repId, rows,
    privatePlanningTarget: { periodKey: "2026-10", targetValue: 60 } };
  const baseline = buildPersonalProgressModel(input);
  const selected = buildPersonalProgressModel({ ...input, projectionCalendar: {
    ...calendar, selections: [{ dateKey: "2026-10-10", selected: true }],
  } });
  const removed = buildPersonalProgressModel({ ...input, projectionCalendar: {
    ...calendar, selections: [{ dateKey: "2026-10-10", selected: false }],
  } });
  assert.deepEqual(legacyOnly(selected.goalProgress), baseline.goalProgress);
  assert.deepEqual(legacyOnly(removed.goalProgress), baseline.goalProgress);
  assert.deepEqual(selected.privatePlanningProgress, baseline.privatePlanningProgress);
  assert.deepEqual(removed.privatePlanningProgress, baseline.privatePlanningProgress);
  assert.deepEqual(selected.pyramidProgress, baseline.pyramidProgress);
  assert.deepEqual(removed.rollups, baseline.rollups);
  assert.deepEqual(selected.monthRows, rows);
  assert.deepEqual(removed.monthRows, rows);
});

test("loading, unavailable and stale calendars protect only official projection", () => {
  const baseline = progress(undefined);
  for (const input of [{ kind: "loading" }, { kind: "unavailable" }, { ...calendar, monthKey: "2026-09" }] as RepProjectionCalendarInput[]) {
    const result = progress(input);
    assert.deepEqual(legacyOnly(result), baseline);
    assert.equal(result.officialProjection?.kind, "protected");
    if (result.officialProjection?.kind === "protected") {
      assert.equal(result.officialProjection.reason, input.kind === "loading" ? "NOT_YET_LOADED" : "PROTECTED_UNAVAILABLE");
    }
  }
});

test("a known calendar with no elapsed capacity is unavailable, not a zero forecast or lost actuals", () => {
  const input: RepProjectionCalendarInput = { ...calendar, holidays: [
    "2026-10-01", "2026-10-02", "2026-10-05", "2026-10-06", "2026-10-07",
    "2026-10-08", "2026-10-09", "2026-10-12", "2026-10-13", "2026-10-14",
  ].map((dateKey) => ({ dateKey })) };
  const value = progress(input);
  assert.deepEqual(legacyOnly(value), progress(undefined));
  assert.equal(value.kind, "computed");
  assert.equal(value.officialProjection?.kind, "protected");
  if (value.kind === "computed") assert.equal(value.value.actual, 12);
  if (value.officialProjection?.kind === "protected") assert.equal(value.officialProjection.reason, "NOT_COMPUTABLE");
});

test("missing rows and missing goals remain different from accepted zero SAI and a zero goal", () => {
  assert.equal(progress(calendar, []).officialProjection?.kind, "protected");
  const missing = resolveSaiGoalProgress({ goal: undefined, monthPeriod, monthRows: rows, now, projectionCalendar: calendar });
  if (missing.officialProjection?.kind === "protected") assert.equal(missing.officialProjection.reason, "NO_GOAL_CONFIGURED");
  const noRows = progress(calendar, []);
  if (noRows.officialProjection?.kind === "protected") assert.equal(noRows.officialProjection.reason, "NO_DATA");
  const zero = resolveSaiGoalProgress({ goal: { ...goal, targetValue: 0 }, monthPeriod,
    monthRows: [row("2026-10-14", 0)], now, projectionCalendar: calendar });
  assert.equal(zero.officialProjection?.kind, "computed");
  if (zero.officialProjection?.kind === "computed") {
    assert.equal(zero.officialProjection.value.projectedFinish, 0);
    assert.equal(zero.officialProjection.value.projectedGapOrSurplus, 0);
  }
});

test("selected first weekend can project while unchanged weekday pace has no elapsed capacity", () => {
  const sunday = new Date("2026-11-01T18:00:00Z");
  const month = getCurrentRepStatsPeriods(sunday).find((period) => period.kind === "month")!;
  const monthRows = [row("2026-11-01", 2)];
  const input = { goal: { ...goal, periodKey: "2026-11" }, monthPeriod: month, monthRows, now: sunday };
  const noSelection = resolveSaiGoalProgress({ ...input, projectionCalendar: { kind: "ready", availability: [], monthKey: "2026-11", holidays: [], selections: [] } });
  const result = resolveSaiGoalProgress({ ...input, projectionCalendar: { kind: "ready", availability: [], monthKey: "2026-11", holidays: [], selections: [{ dateKey: "2026-11-01", selected: true }] } });
  assert.deepEqual(legacyOnly(result), resolveSaiGoalProgress(input));
  assert.equal(result.kind, "protected");
  if (noSelection.officialProjection?.kind === "protected") assert.equal(noSelection.officialProjection.reason, "NOT_COMPUTABLE");
  assert.equal(result.officialProjection?.kind, "computed");
  if (result.officialProjection?.kind === "computed") {
    assert.equal(result.officialProjection.value.workdays.elapsedWorkdays, 1);
    assert.equal(result.officialProjection.value.workdays.totalWorkdays, 22);
    assert.equal(result.officialProjection.value.projectedFinish, 44);
  }
});

test("cross-month and invalid dates cannot become ready projection counts", () => {
  const inputs = [
    { ...calendar, holidays: [{ dateKey: "2026-10-32" }] },
    { ...calendar, selections: [{ dateKey: "2026-09-30", selected: true }] },
  ];
  for (const input of inputs) {
    assert.equal(resolveRepProjectionWorkdays({ period: monthPeriod, now, calendar: input }).kind, "protected");
  }
});

test("read mapping never reuses retained snapshots from failed or loading reads", () => {
  const snapshot = { ...calendar, monthKey: "2026-10" };
  assert.deepEqual(projectionCalendarInputFromRead({ status: "failed", snapshot }), { kind: "unavailable" });
  assert.deepEqual(projectionCalendarInputFromRead({ status: "loading", snapshot }), { kind: "loading" });
  assert.equal(projectionCalendarInputFromRead({ status: "ready", snapshot }).kind, "ready");
});

test("official projection excludes future and foreign-month actuals while retaining legacy arithmetic", () => {
  const future = [...rows, row("2026-10-17", 500), row("2026-09-30", 500)];
  const result = progress(calendar, future);
  const baseline = progress(calendar);
  assert.equal(result.officialProjection?.kind, "computed");
  assert.deepEqual(result.officialProjection, baseline.officialProjection);
  assert.deepEqual(legacyOnly(result), legacyOnly(progress(undefined, future)));
});

test("Home official projection displays calendar unavailability instead of the legacy forecast", () => {
  const progressModel = buildHomeProgressModel({ dailyGoals: [], goal, now, repId, rows,
    projectionCalendar: { kind: "unavailable" } });
  const html = renderToStaticMarkup(createElement(HomeProgressOverview, {
    displayName: "Projection fixture", storageKind: "available", targetValue: undefined,
    officialTarget: 40, progressModel,
  }));
  // B093 renamed/restructured the monthly card; preserve the projection boundary.
  const marker = 'aria-label="This month&#x27;s progress"';
  assert.ok(html.includes(marker), "The current monthly progress section must render");
  const monthly = html.split(marker)[1].split("</section>")[0];
  assert.equal(progressModel.homeProjection.kind, "protected");
  assert.match(monthly, /home-v2-month__metric--protected/);
  assert.match(monthly, /Projected finish<\/span><strong>\u2014<\/strong>/);
  assert.match(monthly, /Monthly pace is unavailable/);
  assert.match(monthly, /title="Workdays unavailable"/);
  assert.match(monthly, /<strong>12<\/strong><span>of 40 items/);
  if (progressModel.homeProjection.kind === "protected") {
    assert.ok(monthly.includes(`title="${progressModel.homeProjection.detail}"`),
      "The unavailable calendar explanation remains accessible on the forecast");
  }
  assert.doesNotMatch(monthly, /Projected finish<\/span><strong>26\.4/);
});
