import assert from "node:assert/strict";
import test from "node:test";
import { matchesWorkingCalendarSnapshot, workingCalendarScopeKey } from "../src/working-calendar/client-state";

const scope = { userId: "user-a", agencyId: "agency-a", repId: "rep-a", monthKey: "2026-10", today: "2026-10-27" };
const snapshot = { ...scope, holidays: [{ dateKey: "2026-10-12", name: "Agency holiday" }],
  selections: [{ dateKey: "2026-10-17", selected: true, version: 1 }, { dateKey: "2026-10-18", selected: false, version: 2 }] };

test("calendar response is scoped to actor, agency, Rep, month and agency date", () => {
  assert.equal(matchesWorkingCalendarSnapshot(snapshot, scope), true);
  for (const [field, replacement] of Object.entries({ userId: "user-b", agencyId: "agency-b", repId: "rep-b", monthKey: "2026-11", today: "2026-10-28" })) {
    const stale = { ...snapshot, [field]: replacement };
    assert.equal(matchesWorkingCalendarSnapshot(stale, scope), false, field);
    assert.notEqual(workingCalendarScopeKey({ ...scope, [field]: replacement }), workingCalendarScopeKey(scope));
  }
});

test("missing, malformed, duplicate and future intent cannot masquerade as a complete calendar", () => {
  for (const invalid of [null, {}, { ...snapshot, holidays: null }, { ...snapshot, selections: undefined },
    { ...snapshot, holidays: [...snapshot.holidays, ...snapshot.holidays] },
    { ...snapshot, holidays: [{ dateKey: "2026-10-32", name: "Invalid" }] },
    { ...snapshot, holidays: [{ dateKey: "2026-11-01", name: "Wrong month" }] },
    { ...snapshot, selections: [...snapshot.selections, snapshot.selections[0]] },
    { ...snapshot, selections: [{ dateKey: "2026-10-17", selected: true, version: 0 }] },
    { ...snapshot, selections: [{ dateKey: "2026-10-31", selected: true, version: 1 }] },
    { ...snapshot, selections: [{ dateKey: "2026-10-17", selected: "true", version: 1 }] }]) {
    assert.equal(matchesWorkingCalendarSnapshot(invalid, scope), false);
  }
  assert.equal(matchesWorkingCalendarSnapshot({ ...scope, holidays: [], selections: [] }, scope), true);
});
