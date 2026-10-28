import assert from "node:assert/strict";
import test from "node:test";
import { matchesWorkingCalendarBatchResult, matchesWorkingCalendarSnapshot, matchesWorkingCalendarWriteResult, validWorkingHours, workingCalendarScopeKey } from "../src/working-calendar/client-state";
import { calendarPlanningDays } from "../src/working-calendar/planning-days";
import type { WorkingCalendarBatchCommand } from "../src/working-calendar/types";

const scope = { userId: "user-a", agencyId: "agency-a", repId: "rep-a", monthKey: "2026-10", today: "2026-10-27" };
const snapshot = { ...scope, holidays: [{ dateKey: "2026-10-12", name: "Agency holiday" }], availability: [],
  selections: [{ dateKey: "2026-10-17", selected: true, version: 1 }, { dateKey: "2026-10-18", selected: false, version: 2 }] };

test("calendar response is scoped to actor, agency, Rep, month and agency date", () => {
  assert.equal(matchesWorkingCalendarSnapshot(snapshot, scope), true);
  for (const [field, replacement] of Object.entries({ userId: "user-b", agencyId: "agency-b", repId: "rep-b", monthKey: "2026-11", today: "2026-10-28" })) {
    const stale = { ...snapshot, [field]: replacement };
    assert.equal(matchesWorkingCalendarSnapshot(stale, scope), false, field);
    assert.notEqual(workingCalendarScopeKey({ ...scope, [field]: replacement }), workingCalendarScopeKey(scope));
  }
});

test("missing, malformed and duplicate populations cannot masquerade as a complete calendar", () => {
  for (const invalid of [null, {}, { ...snapshot, holidays: null }, { ...snapshot, selections: undefined },
    { ...snapshot, holidays: [...snapshot.holidays, ...snapshot.holidays] },
    { ...snapshot, holidays: [{ dateKey: "2026-10-32", name: "Invalid" }] },
    { ...snapshot, holidays: [{ dateKey: "2026-11-01", name: "Wrong month" }] },
    { ...snapshot, selections: [...snapshot.selections, snapshot.selections[0]] },
    { ...snapshot, selections: [{ dateKey: "2026-10-17", selected: true, version: 0 }] },
    { ...snapshot, selections: [{ dateKey: "2026-11-01", selected: true, version: 1 }] },
    { ...snapshot, availability: undefined },
    { ...snapshot, availability: [{ dateKey: "2026-10-20", workingHours: 2, standardHours: 6, version: 1 }] },
    { ...snapshot, selections: [{ dateKey: "2026-10-17", selected: "true", version: 1 }] }]) {
    assert.equal(matchesWorkingCalendarSnapshot(invalid, scope), false);
  }
  assert.equal(matchesWorkingCalendarSnapshot({ ...scope, holidays: [], selections: [], availability: [] }, scope), true);
  assert.equal(matchesWorkingCalendarSnapshot({ ...snapshot, selections: [{ dateKey: "2026-10-31", selected: true, version: 1 }],
    availability: [{ dateKey: "2026-10-30", workingHours: 2, standardHours: 8, version: 1 }] }, scope), true);
});

test("working hours share exact server bounds including common two-hour days", () => {
  for (const value of [0, 2, 4, 8, 2.25]) assert.equal(validWorkingHours(value), true);
  for (const value of ["", "2", NaN, Infinity, -1, 8.01, 2.001, 2.000000000001]) assert.equal(validWorkingHours(value), false);
});

test("calendar planning shows all month nonworking dates including future and worked selections", () => {
  const days = calendarPlanningDays({ ...snapshot,
    holidays: [{ dateKey: "2026-10-31", name: "Weekend holiday" }, ...snapshot.holidays],
    availability: [{ dateKey: "2026-10-20", workingHours: 2, standardHours: 8, version: 1 }] });
  assert.equal(days.length, 31);
  assert.equal(days.filter((day) => day.dateKey === "2026-10-31").length, 1);
  assert.equal(days.find((day) => day.dateKey === "2026-10-31")?.eligible, true);
  assert.equal(days.find((day) => day.dateKey === "2026-10-31")?.future, true);
  assert.equal(days.find((day) => day.dateKey === "2026-10-17")?.selected, true);
  assert.equal(days.find((day) => day.dateKey === "2026-10-20")?.hours, 2);
  const old = { ...snapshot, monthKey: "2026-01", holidays: [], selections: [] };
  assert.ok(calendarPlanningDays(old).every((day) => !day.eligible));
  assert.ok(calendarPlanningDays(old, { selectedAdminTarget: true }).every((day) => day.eligible));
});

test("batch confirmations require every requested date, intended hours and versions", () => {
  const command: WorkingCalendarBatchCommand = { commandId: "batch-one", monthKey: "2026-10", action: "SET_AVAILABILITY",
    entries: [{ dateKey: "2026-10-20", expectedVersion: null, workingHours: 2 },
      { dateKey: "2026-10-21", expectedVersion: 3, workingHours: 4 }] };
  const result = { ok: true, action: command.action, monthKey: command.monthKey, selections: [], changed: true, replayed: false,
    availability: [{ dateKey: "2026-10-20", workingHours: 2, standardHours: 8, version: 1 },
      { dateKey: "2026-10-21", workingHours: 4, standardHours: 8, version: 3 }] };
  assert.equal(matchesWorkingCalendarBatchResult(result, command), true);
  for (const invalid of [{ ...result, availability: result.availability.slice(0, 1) },
    { ...result, availability: [null, result.availability[1]] },
    { ...result, changed: false }, { ...result, replayed: true },
    { ...result, monthKey: "2026-11" }, { ...result, selections: [{ dateKey: "2026-10-20", selected: true, version: 1 }] },
    { ...result, availability: result.availability.map((entry) => ({ ...entry, workingHours: 8 })) },
    { ...result, availability: [...result.availability, result.availability[0]] },
    { ...result, availability: result.availability.map((entry) => ({ ...entry, version: 9 })) }]) {
    assert.equal(matchesWorkingCalendarBatchResult(invalid, command), false);
  }
});

test("malformed successful calendar replies remain unconfirmed rather than claiming a durable Add", () => {
  const selection = { dateKey: "2026-10-17", selected: true, version: 1 };
  const success = { ok: true, changed: true, replayed: false, selection };
  assert.equal(matchesWorkingCalendarWriteResult(success, selection.dateKey, true), true);
  for (const invalid of [{ ok: true }, { ...success, selection: null }, { ...success, changed: "true" },
    { ...success, replayed: undefined }, { ...success, selection: { ...selection, selected: false } },
    { ...success, selection: { ...selection, dateKey: "2026-10-18" } },
    { ...success, selection: { ...selection, version: 0 } }]) {
    assert.equal(matchesWorkingCalendarWriteResult(invalid, selection.dateKey, true), false);
  }
  assert.equal(matchesWorkingCalendarWriteResult({ ok: true, changed: false, replayed: false, selection: null }, selection.dateKey, false), true);
});
