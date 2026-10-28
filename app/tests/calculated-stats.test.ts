import assert from "node:assert/strict";
import test from "node:test";
import { buildCalculatedStats, elapsedStatsPeriod } from "../src/august-mvp-shell/stats/calculated-stats";
import { buildPersonalActivityPeriodRollup } from "../src/august-mvp-shell/stats/personal-progress";
import { getCurrentRepStatsPeriods } from "../src/august-mvp-shell/stats/periods";
import { resolveRepPeriodCapacity, resolveRepProjectionWorkdays, type RepCapacityCalendarInput } from "../src/august-mvp-shell/stats/projection-calendar";
import { calculateSaiBenchmark } from "../src/august-mvp-shell/stats/goal-progress";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";

const now = new Date("2026-10-14T17:00:00Z");
const repId = homeFixtureActivityRow.activityOwnerRep.repId;
const month = { monthKey: "2026-10", holidays: [], selections: [], availability: [] };
const calendar: RepCapacityCalendarInput = { kind: "ready", months: [month] };
function row(date: string, values: Partial<ActivityOfficialRow["values"]>, complete = true): ActivityOfficialRow {
  return { ...homeFixtureActivityRow, id: "record-" + date, date,
    values: { ...homeFixtureActivityRow.values, ...values },
    detailCompletion: { ...homeFixtureActivityRow.detailCompletion, soldAllstatePremiumProvided: complete } };
}
function model(rows: ActivityOfficialRow[], kind: "day" | "week" | "month" = "week", input = calendar, instant = now) {
  const period = elapsedStatsPeriod(getCurrentRepStatsPeriods(instant).find((item) => item.kind === kind)!, instant);
  const rollup = buildPersonalActivityPeriodRollup({ activityReadState: { kind: "available" }, period, repId, rows });
  return { rollup, ...buildCalculatedStats({ rollup, calendar: input, now: instant }) };
}
function number(value: { kind: string; value?: number }) { assert.equal(value.kind, "computed"); return value.value; }

test("scheduled missing reporting retains capacity; zero metric in entered period stays recorded zero", () => {
  const data = model([row("2026-10-12", { calls: 60 }), row("2026-10-13", { calls: 60 }),
    row("2026-10-15", { calls: 9999 })]);
  assert.equal(number(data.dailyRates.find((item) => item.id === "calls")!.value), 40);
  assert.equal(number(data.dailyRates.find((item) => item.id === "soldAllstateItems")!.value), 0);
  assert.equal(data.coverage.label, "2/3 scheduled dates entered");
  assert.match(data.coverage.detail, /1 missing reporting date/);
  assert.equal(data.rollup.rows.length, 2);
});

test("hours weight handles two-hour, half-day, OOO and missing scheduled dates", () => {
  const period = { ...getCurrentRepStatsPeriods(now).find((item) => item.kind === "month")!,
    startsAt: new Date(2026, 9, 8), endsAt: new Date(2026, 9, 14) };
  const value = resolveRepPeriodCapacity({ period, now, calendar: { kind: "ready", months: [{ ...month,
    availability: [{ dateKey: "2026-10-09", workingHours: 4, standardHours: 8 },
      { dateKey: "2026-10-12", workingHours: 0, standardHours: 8 }] }] } });
  assert.equal(value.kind, "computed");
  if (value.kind === "computed") assert.equal(value.value.elapsedWorkdays, 3.5);
  const partial = model([row("2026-10-14", { calls: 30 })], "day", { kind: "ready", months: [{ ...month,
    availability: [{ dateKey: "2026-10-14", workingHours: 2, standardHours: 8 }] }] });
  assert.equal(number(partial.dailyRates[0].value), 120);
});

test("unselected nonworkday availability never adds capacity; selection removal/readd preserves the weight", () => {
  const sunday = new Date("2026-11-01T18:00:00Z");
  const period = getCurrentRepStatsPeriods(sunday).find((item) => item.kind === "day")!;
  const base = { monthKey: "2026-11", holidays: [{ dateKey: "2026-11-01" }], selections: [],
    availability: [{ dateKey: "2026-11-01", workingHours: 2, standardHours: 8 as const }] };
  for (const selected of [false, true, false, true]) {
    const value = resolveRepPeriodCapacity({ period, now: sunday, calendar: { kind: "ready",
      months: [{ ...base, selections: [{ dateKey: "2026-11-01", selected }] }] } });
    assert.equal(value.kind, "computed");
    if (value.kind === "computed") assert.equal(value.value.elapsedWorkdays, selected ? .25 : 0);
  }
  const data = model([row("2026-11-01", { calls: 20 })], "day", { kind: "ready", months: [base] }, sunday);
  assert.equal(data.rollup.totals.kind, "computed");
  assert.equal(data.dailyRates[0].value.kind, "protected");
});

test("future plans affect only monthly planned capacity and become elapsed when date arrives", () => {
  const period = getCurrentRepStatsPeriods(now).find((item) => item.kind === "month")!;
  const input = { kind: "ready" as const, ...month, selections: [{ dateKey: "2026-10-17", selected: true }],
    availability: [{ dateKey: "2026-10-16", workingHours: 0, standardHours: 8 as const },
      { dateKey: "2026-10-17", workingHours: 2, standardHours: 8 as const }] };
  const value = resolveRepProjectionWorkdays({ period, now, calendar: input });
  assert.equal(value.kind, "computed");
  if (value.kind === "computed") {
    assert.equal(value.value.totalWorkdays, 21.25);
    assert.equal(value.value.elapsedWorkdays, 10);
  }
  const arrived = resolveRepProjectionWorkdays({ period, now: new Date("2026-10-17T18:00:00Z"), calendar: input });
  if (arrived.kind === "computed") assert.equal(arrived.value.elapsedWorkdays, 11.25);
  else assert.fail("Calendar arrival should remain computable");
});

test("cross-month WTD requires complete calendar; totals and independent ratios survive failed capacity", () => {
  const instant = new Date("2026-10-01T17:00:00Z");
  const rows = [row("2026-09-28", { calls: 10, talkTimeMinutes: 30 }), row("2026-10-01", { calls: 10 })];
  const incomplete = model(rows, "week", calendar, instant);
  assert.equal(incomplete.dailyRates[0].value.kind, "protected");
  assert.equal(number(incomplete.ratios[0].value), 1.5);
  assert.equal(incomplete.rollup.totals.kind, "computed");
  const complete = model(rows, "week", { kind: "ready", months: [month,
    { ...month, monthKey: "2026-09" }] }, instant);
  assert.equal(number(complete.dailyRates[0].value), 5);
  const unavailable = model(rows, "week", { kind: "unavailable" }, instant);
  assert.equal(unavailable.dailyRates[0].value.kind, "protected");
  assert.equal(number(unavailable.ratios[0].value), 1.5);
});

test("premium lanes pool totals, reject unmatched rows and stay independent", () => {
  const data = model([row("2026-10-12", { soldAllstateItems: 1, soldAllstatePremium: 100 }),
    row("2026-10-13", { soldAllstateItems: 9, soldAllstatePremium: 1800 })]);
  assert.equal(number(data.ratios.find((item) => item.id === "allstatePremiumPerItem")!.value), 190);
  const incomplete = model([row("2026-10-12", { soldAllstateItems: 2, soldNonAllstateItems: 2, soldNonAllstatePremium: 500 }, false)]);
  assert.equal(incomplete.ratios.find((item) => item.id === "allstatePremiumPerItem")!.value.label, "Incomplete");
  assert.equal(number(incomplete.ratios.find((item) => item.id === "nonAllstatePremiumPerItem")!.value), 250);
  const orphan = model([row("2026-10-12", { soldAllstatePremium: 20, calls: 1 })]);
  assert.equal(orphan.ratios.find((item) => item.id === "allstatePremiumPerItem")!.value.label, "Incomplete");
});

test("missing/zero-only entered population, zero goal and invalid calendar remain distinct", () => {
  for (const rows of [[], [row("2026-10-14", {})]]) {
    const data = model(rows);
    assert.equal(data.dailyRates[0].value.kind, "protected");
    if (data.dailyRates[0].value.kind === "protected") assert.equal(data.dailyRates[0].value.reason, "NO_DATA");
  }
  assert.deepEqual(calculateSaiBenchmark(12, 0), { actual: 12, target: 0, remaining: 0, percentToGoal: undefined });
  for (const hours of [2.001, 2.00000000001, -1, 9, NaN]) {
    const data = model([row("2026-10-14", { calls: 1 })], "day", { kind: "ready", months: [{ ...month,
      availability: [{ dateKey: "2026-10-14", workingHours: hours, standardHours: 8 }] }] });
    assert.equal(data.dailyRates[0].value.kind, "protected");
  }
});

test("unavailable Activity does not claim missing reporting dates from an unknown population", () => {
  const period = elapsedStatsPeriod(getCurrentRepStatsPeriods(now).find((item) => item.kind === "week")!, now);
  for (const kind of ["checking", "protected"] as const) {
    const rollup = buildPersonalActivityPeriodRollup({ activityReadState: { kind }, period, repId, rows: [] });
    const data = buildCalculatedStats({ rollup, calendar, now });
    assert.equal(data.coverage.label, kind === "checking" ? "Loading" : "Unavailable");
    assert.doesNotMatch(data.coverage.label + data.coverage.detail, /missing reporting|0\/3/);
  }
});
