import assert from "node:assert/strict";
import test from "node:test";
import { calculatePrivateScenario, scenarioWindow, validScenarioAssumption } from
  "../src/august-mvp-shell/goals/private-scenario";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";
import type { WorkingCalendarSnapshot } from "../src/working-calendar/types";

const values = { calls: 0, talkTimeMinutes: 0, policyQuotes: 0, soldPolicies: 0,
  soldAllstateItems: 0, soldNonAllstateItems: 0, soldAllstatePremium: 0,
  soldNonAllstatePremium: 0, totalHouseholdsSold: 0, bundledHouseholds: 0,
  financialServicesReferrals: 0 };
function row(date: string, patch: Partial<typeof values>): ActivityOfficialRow {
  return { date, status: "PRODUCTION_OFFICIAL_ACCEPTED", productionPersistence: true,
    activityOwnerRep: { repId: "own-rep", displayName: "Own Rep" },
    values: { ...values, ...patch }, detailCompletion: { soldAllstatePremiumProvided: true,
      soldNonAllstatePremiumProvided: true, householdDetailProvided: true } } as ActivityOfficialRow;
}
function calendar(monthKey: string): WorkingCalendarSnapshot {
  return { userId: "own-user", agencyId: "own-agency", repId: "own-rep", monthKey,
    today: "2026-11-05", holidays: [], selections: [], availability: [] };
}
const assumption = { metric: "soldAllstateItems" as const, amount: 40, cadence: "MONTHLY_TOTAL" as const,
  windowMonths: 1 as const };
const tenDates = Array.from({ length: 10 }, (_, index) => row(`2026-10-${String(index + 1).padStart(2, "0")}`,
  { soldAllstateItems: 1, calls: 10 }));

test("private scenario uses exact prior complete month and locks below ten distinct positive dates", () => {
  assert.deepEqual(scenarioWindow("2026-11", 1), { start: "2026-10-01", end: "2026-10-31", monthCount: 1 });
  assert.deepEqual(scenarioWindow("2026-01", 3), { start: "2025-10-01", end: "2025-12-31", monthCount: 3 });
  const result = calculatePrivateScenario({ assumption, today: "2026-11-05", repId: "own-rep",
    rows: tenDates.slice(0, 9), calendars: [calendar("2026-10"), calendar("2026-11")] });
  assert.equal(result.kind, "locked");
  if (result.kind === "locked") assert.equal(result.coverage.enteredDates, 9);
  assert.equal(validScenarioAssumption({ ...assumption, metric: "PYRAMID_HIT_REFERENCE" }), false);
});

test("private scenario excludes today's saved Activity and uses today as future capacity", () => {
  const result = calculatePrivateScenario({ assumption, today: "2026-11-05", repId: "own-rep",
    rows: [...tenDates, row("2026-11-04", { soldAllstateItems: 2 }),
      row("2026-11-05", { soldAllstateItems: 100 })],
    calendars: [calendar("2026-10"), calendar("2026-11")] });
  assert.equal(result.kind, "computed");
  if (result.kind !== "computed") return;
  assert.equal(result.startingActualThroughYesterday, 2);
  assert.equal(result.plannedFromBeginningOfToday, 38);
  assert.ok(result.coverage.futureFullWorkdays > 0);
  const self = result.outputs.find((item) => item.metric === "soldAllstateItems");
  assert.equal(self?.kind, "computed");
  if (self?.kind === "computed") assert.equal(self.monthEnd, 40);
  const calls = result.outputs.find((item) => item.metric === "calls");
  assert.equal(calls?.kind, "computed");
  if (calls?.kind === "computed") assert.equal(calls.plannedFromToday, 380);
});

test("invalid historical pairs remain protected without blocking the selected metric", () => {
  const result = calculatePrivateScenario({ assumption: { ...assumption, metric: "calls", amount: 100 },
    today: "2026-11-05", repId: "own-rep",
    rows: tenDates.map((item) => row(item.date, { soldAllstateItems: 1 })),
    calendars: [calendar("2026-10"), calendar("2026-11")] });
  assert.equal(result.kind, "computed");
  if (result.kind !== "computed") return;
  assert.equal(result.outputs.find((item) => item.metric === "calls")?.kind, "computed");
  const other = result.outputs.find((item) => item.metric === "soldAllstateItems");
  assert.equal(other?.kind, "protected");
  if (other?.kind === "protected") assert.equal(other.reason, "ZERO_DENOMINATOR");
});
