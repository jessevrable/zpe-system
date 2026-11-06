import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HomeProgressOverview } from "../src/august-mvp-shell/activity/home-activity-status";
import { buildHomeProgressModel, getHomeProjectionWindow, millisecondsUntilHomeProjectionChange,
  observeHomeProjectionClock } from "../src/august-mvp-shell/activity/home-projection";
import { buildPersonalProgressModel } from "../src/august-mvp-shell/stats/personal-progress";
import type { RepProjectionCalendarInput } from "../src/august-mvp-shell/stats/projection-calendar";
import type { RepGoal } from "../src/august-mvp-shell/mvp-setup/types";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";

const repId = homeFixtureActivityRow.activityOwnerRep.repId;
const goal: RepGoal = { id: "rep-goal-synthetic-home", repId, periodKey: "2026-11", metric: "SOLD_ALLSTATE_ITEMS",
  targetValue: 40, unit: "items", official: true, repEditable: false, mutationConnected: true, boundary: "synthetic" };
const calendar: Extract<RepProjectionCalendarInput, { kind: "ready" }> = { kind: "ready", monthKey: "2026-11",
  holidays: [{ dateKey: "2026-11-11" }, { dateKey: "2026-11-26" }], selections: [], availability: [] };
function row(date: string, sai: number) {
  return { ...homeFixtureActivityRow, id: `synthetic-${date}`, date,
    values: { ...homeFixtureActivityRow.values, soldAllstateItems: sai } };
}
function input(iso = "2026-11-06T15:00:00Z") {
  return { dailyGoals: [], goal, now: new Date(iso), repId, rows: [row("2026-11-05", 5), row("2026-11-06", 7)],
    activityReadState: { kind: "available" as const }, productionActivityTruthSlice: true,
    projectionCalendar: calendar, privatePlanningTarget: { periodKey: "2026-11", targetValue: 60 } };
}
function computed(model: ReturnType<typeof buildHomeProgressModel>) {
  if (model.homeProjection.kind !== "computed") throw new Error(model.homeProjection.detail);
  return model.homeProjection.value;
}

test("morning forecast is 5/4*19=23.75 -> 23; today's saved items remain in Current SAI", () => {
  const args = input(), before = JSON.stringify(args);
  const model = buildHomeProgressModel(args), projection = computed(model);
  assert.deepEqual([projection.actual, projection.workdays.elapsedWorkdays, projection.workdays.totalWorkdays], [5, 4, 19]);
  assert.equal(projection.projectedFinish, 23.75);
  assert.equal(projection.wholeItems, 23);
  assert.equal(model.goalProgress.kind === "computed" && model.goalProgress.value.actual, 12);
  assert.equal(JSON.stringify(args), before, "No input or saved row mutation");
  const html = renderToStaticMarkup(createElement(HomeProgressOverview, { displayName: "Synthetic Rep",
    storageKind: "available", targetValue: undefined, officialTarget: 40, progressModel: model }));
  const monthly = html.split('aria-label="Monthly snapshot"')[1].split("</section>")[0];
  assert.match(monthly, /Projected Finish<\/dt><dd>23<\/dd>/);
  assert.match(monthly, /Current SAI<\/dt><dd>12<\/dd>/);
  assert.match(monthly, /4\/19 workdays · Rounded down/);
  assert.match(monthly, /Forecast through 2026-11-05/);
  assert.match(monthly, /Today&#x27;s saved Activity joins at 5 p.m. Central/);
});

test("at exactly 5 p.m. Central both today's saved numerator and scheduled denominator join", () => {
  const before = computed(buildHomeProgressModel(input("2026-11-06T22:59:59.999Z")));
  const afterModel = buildHomeProgressModel(input("2026-11-06T23:00:00Z")), after = computed(afterModel);
  assert.equal(before.projectedFinish, 23.75);
  assert.deepEqual([after.actual, after.workdays.elapsedWorkdays, after.workdays.totalWorkdays], [12, 5, 19]);
  assert.equal(after.projectedFinish, 45.6);
  assert.equal(after.wholeItems, 45);
  assert.equal(afterModel.homeProjectionWindow?.includesToday, true);
});

test("first workday morning has no completed capacity, and after cutoff uses that day's actuals", () => {
  const args = { ...input("2026-11-02T15:00:00Z"), rows: [row("2026-11-02", 2)] };
  const morning = buildHomeProgressModel(args);
  assert.equal(morning.homeProjection.kind, "protected");
  if (morning.homeProjection.kind === "protected") assert.equal(morning.homeProjection.detail, "No completed workdays yet.");
  assert.equal(computed(buildHomeProgressModel({ ...args, now: new Date("2026-11-02T23:00:00Z") })).projectedFinish, 38);
});

test("confirmed empty read is zero after completed capacity; failure/loading cannot fall back", () => {
  assert.equal(computed(buildHomeProgressModel({ ...input(), rows: [] })).wholeItems, 0);
  for (const kind of ["checking", "protected"] as const) {
    assert.equal(buildHomeProgressModel({ ...input(), activityReadState: { kind } }).homeProjection.kind, "protected");
  }
  for (const projectionCalendar of [{ kind: "loading" }, { kind: "unavailable" }, { ...calendar, monthKey: "2026-10" },
    { ...calendar, availability: [{ dateKey: "2026-11-05", workingHours: 9, standardHours: 8 }] }] as RepProjectionCalendarInput[]) {
    assert.equal(buildHomeProgressModel({ ...input(), projectionCalendar }).homeProjection.kind, "protected");
  }
  assert.equal(buildHomeProgressModel({ ...input(), goal: undefined }).homeProjection.kind, "protected");
  assert.equal(buildHomeProgressModel({ ...input(), goal: { ...goal, periodKey: "2026-10" } }).homeProjection.kind, "protected");
  assert.equal(computed(buildHomeProgressModel({ ...input(), goal: { ...goal, targetValue: 0 }, rows: [] })).wholeItems, 0);
});

test("0, 2, 4 and 8-hour plans retain weighted capacity and accepted OOO work", () => {
  const previous = [{ dateKey: "2026-11-02", workingHours: 0, standardHours: 8 as const },
    { dateKey: "2026-11-03", workingHours: 4, standardHours: 8 as const },
    { dateKey: "2026-11-04", workingHours: 2, standardHours: 8 as const }];
  for (const [hours, total, afterElapsed, afterWhole] of [[0, 15.75, 1.75, 108], [2, 16, 2, 96], [4, 16.25, 2.25, 86], [8, 16.75, 2.75, 73]]) {
    const projectionCalendar = { ...calendar, availability: [...previous,
      { dateKey: "2026-11-06", workingHours: hours, standardHours: 8 as const }] };
    const before = computed(buildHomeProgressModel({ ...input(), projectionCalendar }));
    const after = computed(buildHomeProgressModel({ ...input("2026-11-06T23:00:00Z"), projectionCalendar }));
    assert.equal(before.workdays.totalWorkdays, total);
    assert.equal(before.workdays.elapsedWorkdays, 1.75);
    assert.equal(before.actual, 5);
    assert.equal(after.actual, 12, "OOO never erases accepted saved Activity");
    assert.equal(after.workdays.elapsedWorkdays, afterElapsed);
    assert.equal(after.wholeItems, afterWhole);
  }
});

test("holidays/weekends remain excluded unless explicitly added; current non-working sales join only at cutoff", () => {
  const args = { ...input("2026-11-07T15:00:00Z"), rows: [row("2026-11-06", 5), row("2026-11-07", 3)] };
  assert.equal(computed(buildHomeProgressModel(args)).projectedFinish, 19);
  assert.equal(computed(buildHomeProgressModel({ ...args, now: new Date("2026-11-07T23:00:00Z") })).projectedFinish, 30.4);
  const added = { ...calendar, selections: [{ dateKey: "2026-11-07", selected: true }, { dateKey: "2026-11-07", selected: true }],
    availability: [{ dateKey: "2026-11-07", workingHours: 4, standardHours: 8 as const }] };
  assert.deepEqual(computed(buildHomeProgressModel({ ...args, projectionCalendar: added })).workdays.totalWorkdays, 19.5);
  const after = computed(buildHomeProgressModel({ ...args, projectionCalendar: added, now: new Date("2026-11-07T23:00:00Z") }));
  assert.equal(after.workdays.elapsedWorkdays, 5.5);
  assert.equal(after.wholeItems, 28);
  const holiday = computed(buildHomeProgressModel({ ...input("2026-11-11T23:00:00Z"), rows: [row("2026-11-11", 5)] }));
  assert.equal(holiday.workdays.elapsedWorkdays, 7);
  assert.equal(holiday.workdays.totalWorkdays, 19);
  assert.equal(holiday.actual, 5);
});

test("fractional declared hours cannot floor a mathematically integral forecast one item short", () => {
  for (const workingHours of [0.01, 0.03, 0.07, 0.11, 0.21, 1.1, 2.25]) {
    const availability = Array.from({ length: 30 }, (_, index) => ({ dateKey: `2026-11-${String(index + 1).padStart(2, "0")}`,
      workingHours, standardHours: 8 as const }));
    const projection = computed(buildHomeProgressModel({ ...input(), rows: [row("2026-11-05", 4)],
      projectionCalendar: { ...calendar, availability } }));
    assert.equal(projection.projectedFinish, 19, `${workingHours} hours: 4 items / 4 dates * 19 dates`);
    assert.equal(projection.wholeItems, 19);
  }
});

test("future/foreign-month/foreign-Rep rows cannot enter the Home window; all shared calculations remain identical", () => {
  for (const iso of ["2026-11-06T15:00:00Z", "2026-11-06T23:00:00Z"]) {
    const args = input(iso);
    const shared = buildPersonalProgressModel(args), home = buildHomeProgressModel(args);
    const unchanged = Object.fromEntries(Object.entries(home).filter(([key]) =>
      key !== "homeProjection" && key !== "homeProjectionWindow"));
    assert.deepEqual(unchanged, shared, "Stats, needed-rate, pyramid, planner and rollups use unchanged shared model");
    const contaminated = buildHomeProgressModel({ ...args, rows: [...args.rows, row("2026-11-09", 500), row("2026-10-31", 500),
      { ...row("2026-11-05", 500), activityOwnerRep: { ...homeFixtureActivityRow.activityOwnerRep, repId: "other-rep" } }] });
    assert.deepEqual(contaminated.homeProjection, home.homeProjection);
  }
});

test("Chicago cutoff and next boundary cover standard/daylight time, DST transitions and month rollover", () => {
  for (const [before, at] of [["2026-11-06T22:59:59.999Z", "2026-11-06T23:00:00Z"],
    ["2026-07-06T21:59:59.999Z", "2026-07-06T22:00:00Z"]]) {
    assert.equal(getHomeProjectionWindow(new Date(before))?.includesToday, false);
    assert.equal(getHomeProjectionWindow(new Date(at))?.includesToday, true);
    assert.equal(millisecondsUntilHomeProjectionChange(new Date(before)), 1);
  }
  assert.equal(millisecondsUntilHomeProjectionChange(new Date("2026-03-08T07:30:00Z")), 14.5 * 3_600_000);
  assert.equal(millisecondsUntilHomeProjectionChange(new Date("2026-11-01T06:30:00Z")), 16.5 * 3_600_000);
  assert.deepEqual(getHomeProjectionWindow(new Date("2026-12-01T06:00:00Z")), {
    today: "2026-12-01", throughDate: "2026-11-30", includesToday: false,
  });
  assert.equal(millisecondsUntilHomeProjectionChange(new Date("2026-12-01T05:59:59Z")), 1000);
  assert.equal(getHomeProjectionWindow(new Date(NaN)), undefined);
});

test("clock observer refreshes at cutoff, reschedules midnight, reconciles focus return and stops", () => {
  let now = new Date("2026-11-06T22:59:59.990Z"), serial = 0;
  const timers = new Map<number, { callback: () => void; delay: number }>();
  const emitted: string[] = [];
  const observer = observeHomeProjectionClock((current) => emitted.push(getHomeProjectionWindow(current)!.throughDate), {
    now: () => now, schedule: (callback, delay) => { timers.set(++serial, { callback, delay }); return serial; },
    cancel: (timer) => { timers.delete(timer); },
  });
  assert.equal(timers.get(serial)?.delay, 11);
  now = new Date("2026-11-06T23:00:00.001Z"); timers.get(serial)!.callback();
  assert.deepEqual(emitted, ["2026-11-05", "2026-11-06"]);
  assert.equal(timers.get(serial)?.delay, 7 * 3_600_000);
  now = new Date("2026-12-01T15:00:00Z"); observer.refresh();
  assert.equal(emitted.at(-1), "2026-11-30");
  assert.equal(timers.size, 1);
  observer.stop(); assert.equal(timers.size, 0);
  observer.refresh(); assert.equal(emitted.length, 3);
});
