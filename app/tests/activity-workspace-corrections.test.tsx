import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { activityOperationOrigin, listWorkspacePending, normalizeActivityWorkspaceEdit, workspaceReceiptCandidate,
  removeMatchingWorkspacePending, replaceMatchingWorkspacePending, writeWorkspacePending,
  type WorkspaceRecoveryRecord } from "../src/august-mvp-shell/activity/activity-workspace-recovery";
import { createInitialActivityFormValues, parseDateInput } from "../src/august-mvp-shell/activity/validation";
import { writePendingActivity } from "../src/august-mvp-shell/activity/activity-pending-recovery";
import { ActivityTableView, buildActivityChangedDays, buildActivityDays } from "../src/august-mvp-shell/activity/activity-entry-client";
import { getActivityGridArrowTarget } from "../src/august-mvp-shell/activity/activity-editing";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";

class StorageFixture {
  data = new Map<string, string>();
  get length() { return this.data.size; }
  key(index: number) { return [...this.data.keys()][index] ?? null; }
  getItem(key: string) { return this.data.get(key) ?? null; }
  setItem(key: string, value: string) { this.data.set(key, value); }
  removeItem(key: string) { this.data.delete(key); }
  clear() { this.data.clear(); }
}
const scope = { agencyId: "agency-one", userId: "admin-one", repId: "rep-one" };
function pending(operationOrigin: "OWN_REP" | "ADMIN", date = "2026-08-31"): WorkspaceRecoveryRecord {
  return { scope: { ...scope, date }, operationOrigin, updatedAt: Date.now() - 1000, origin: { expectedAbsent: true },
    values: { ...createInitialActivityFormValues(date), calls: "19", soldAllstatePremium: "100.123" } };
}

test("fresh own recent uses OWN_REP, older own and other targets use ADMIN", () => {
  assert.equal(activityOperationOrigin("rep-one", "rep-one", "2026-10-29", "2026-10-29"), "OWN_REP");
  assert.equal(activityOperationOrigin("rep-one", "rep-one", "2026-06-15", "2026-10-29"), "ADMIN");
  assert.equal(activityOperationOrigin("rep-one", "rep-two", "2026-10-29", "2026-10-29"), "ADMIN");
});

test("recovered own entry does not acquire an Admin origin after its date ages out", () => {
  const store = new StorageFixture() as Storage;
  const own = pending("OWN_REP");
  writeWorkspacePending(store, own);
  assert.equal(activityOperationOrigin("rep-one", "rep-one", own.scope.date, "2026-11-01"), "ADMIN");
  const recovered = listWorkspacePending(store, scope, "rep-one");
  assert.equal(recovered[0].operationOrigin, "OWN_REP");
  assert.equal(recovered[0].values.soldAllstatePremium, "100.123");
  const revision = { ...recovered[0], updatedAt: Date.now(), values: { ...own.values, calls: "20" } };
  assert.equal(replaceMatchingWorkspacePending(store, recovered[0], { ...revision, operationOrigin: "ADMIN" }), false);
  assert.equal(listWorkspacePending(store, scope, "rep-one")[0].operationOrigin, "OWN_REP");
});

test("both same-date operation origins survive recovery and explicit cleanup touches only the chosen origin", () => {
  const store = new StorageFixture() as Storage;
  const own = pending("OWN_REP"), admin = pending("ADMIN");
  writeWorkspacePending(store, own); writeWorkspacePending(store, admin);
  const records = listWorkspacePending(store, scope, "rep-one");
  assert.deepEqual(records.map((item) => item.operationOrigin).sort(), ["ADMIN", "OWN_REP"]);
  assert.equal(store.length, 2);
  assert.equal(removeMatchingWorkspacePending(store, records.find((item) => item.operationOrigin === "OWN_REP")!), true);
  assert.deepEqual(listWorkspacePending(store, scope, "rep-one").map((item) => item.operationOrigin), ["ADMIN"]);
  assert.equal(store.length, 1);
  assert.equal(removeMatchingWorkspacePending(store, records.find((item) => item.operationOrigin === "ADMIN")!), true);
  const fresh = { ...pending(activityOperationOrigin("rep-one", "rep-one", own.scope.date, "2026-11-01")), updatedAt: Date.now() };
  writeWorkspacePending(store, fresh);
  assert.equal(listWorkspacePending(store, scope, "rep-one")[0].operationOrigin, "ADMIN");
});

test("own recovery is isolated from other targets and protects a newer device value", () => {
  const store = new StorageFixture() as Storage;
  const own = pending("OWN_REP"); writeWorkspacePending(store, own);
  assert.equal(listWorkspacePending(store, scope, "other-rep").length, 0);
  writeWorkspacePending(store, { ...own, updatedAt: own.updatedAt + 1, values: { ...own.values, calls: "27" } });
  assert.equal(removeMatchingWorkspacePending(store, own), false);
  assert.equal(store.length, 1);
});

test("existing own recovery field order does not prevent explicit same-lane replacement", () => {
  const store = new StorageFixture() as Storage;
  const own = pending("OWN_REP");
  writePendingActivity(store, { values: own.values, origin: null, scope: own.scope, updatedAt: own.updatedAt });
  const recovered = listWorkspacePending(store, scope, "rep-one")[0];
  assert.equal(replaceMatchingWorkspacePending(store, recovered, { ...recovered, values: { ...recovered.values, calls: "20" } }), true);
});

test("currency normalization preserves cents and unchanged historical precision", () => {
  for (const value of ["0.01", "0.49", "100.123", "100.12", "000.010"]) {
    assert.equal(normalizeActivityWorkspaceEdit("soldAllstatePremium", value), value);
  }
  assert.equal(normalizeActivityWorkspaceEdit("soldAllstatePremium", "0.00"), "");
  assert.equal(normalizeActivityWorkspaceEdit("calls", "0"), "");
});

test("own lost-response candidate keeps its original command and requires exact actor, owner and lineage", () => {
  const record = pending("OWN_REP", "2026-10-29");
  const row = { date: record.scope.date, id: "row-own", editCount: 0,
    actingUser: { userId: scope.userId }, activityOwnerRep: { repId: scope.repId },
    selfEntry: true, userRepMappingStatus: "RESOLVED_SELF_ENTRY" } as ActivityOfficialRow;
  assert.equal(workspaceReceiptCandidate(row, record, scope.userId), true);
  assert.deepEqual(record.origin, { expectedAbsent: true });
  assert.equal(workspaceReceiptCandidate({ ...row, selfEntry: false, userRepMappingStatus: "ADMIN_CREATE" }, record, scope.userId), false);
  assert.equal(workspaceReceiptCandidate(row, record, "other-user"), false);
  assert.equal(workspaceReceiptCandidate({ ...row, activityOwnerRep: { repId: "other-rep", displayName: "Other" } }, record, scope.userId), false);
  const update = { ...record, origin: { id: row.id, editCount: 4, updatedAt: "2026-10-29T12:00:00Z" } };
  assert.equal(workspaceReceiptCandidate({ ...row, editCount: 5 }, update, scope.userId), true);
  assert.equal(workspaceReceiptCandidate({ ...row, editCount: 6 }, update, scope.userId), false);
});

function days(availability: { dateKey: string; workingHours: number }[], calendarAvailable = true) {
  return buildActivityDays({ drafts: { "2026-10-29": { ...createInitialActivityFormValues("2026-10-29"), calls: "12", soldAllstateItems: "1", soldAllstatePremium: "0.49" } },
    monthDate: parseDateInput("2026-10-01")!, todayDate: "2026-10-29", selectedRepId: "rep-one", rows: [],
    saveFailedDateKeys: [], unconfirmedDateKeys: [], availability, calendarAvailable });
}

test("full OOO locks values without deleting them; partial hours retain editable values", () => {
  const ooo = days([{ dateKey: "2026-10-29", workingHours: 0 }]).find((day) => day.dateKey === "2026-10-29")!;
  assert.equal(ooo.isEditable, false); assert.equal(ooo.isOOO, true);
  assert.equal(ooo.metrics.calls, "12"); assert.equal(ooo.metrics.soldAllstatePremium, "0.49");
  const partial = days([{ dateKey: "2026-10-29", workingHours: 2 }]).find((day) => day.dateKey === "2026-10-29")!;
  assert.equal(partial.isEditable, true); assert.equal(partial.workingHours, 2);
  const html = renderToStaticMarkup(createElement(ActivityTableView, { days: [ooo, partial], onChange() {}, onNormalizePremium() {},
    onOpenHouseholdDetail() {}, onSelectDay() {}, selectedDayKey: ooo.dateKey, onChangeAvailability() {} }));
  assert.match(html, /activity-month-row--ooo/); assert.match(html, />OOO</); assert.match(html, />2h</);
  assert.match(html, /Change availability for/); assert.match(html, /disabled=""[^>]*value="12"/);
});

test("failed availability is not implicit full capacity and arrow navigation skips OOO", () => {
  const unknown = days([], false).find((day) => day.dateKey === "2026-10-29")!;
  assert.equal(unknown.isEditable, false); assert.equal(unknown.isOOO, false); assert.equal(unknown.workingHours, undefined);
  const list = days([{ dateKey: "2026-10-28", workingHours: 0 }]);
  assert.equal(getActivityGridArrowTarget({ days: list, fields: ["calls"], dateKey: "2026-10-27", field: "calls", key: "ArrowDown" })?.dateKey, "2026-10-29");
});

test("Admin historical eligibility is explicit and cannot enable future dates", () => {
  const make = (administrative: boolean) => buildActivityDays({ administrative, drafts: {}, rows: [], selectedRepId: "rep-one", saveFailedDateKeys: [], unconfirmedDateKeys: [],
    monthDate: parseDateInput("2026-06-01")!, todayDate: "2026-10-29" });
  assert.equal(make(false)[0].isEditable, false); assert.equal(make(true)[0].isEditable, true);
  const future = buildActivityDays({ administrative: true, drafts: {}, rows: [], selectedRepId: "rep-one", saveFailedDateKeys: [], unconfirmedDateKeys: [],
    monthDate: parseDateInput("2026-11-01")!, todayDate: "2026-10-29" });
  assert.equal(future[0].isEditable, false);
});

test("ordinary Rep off-month recovery has unknown availability and cannot autosave using the visible month's calendar", () => {
  const date = "2026-09-29";
  const draft = { ...createInitialActivityFormValues(date), calls: "12", soldAllstateItems: "1", soldAllstatePremium: "0.49" };
  const input = { drafts: { [date]: draft }, rows: [], selectedRepId: "rep-one", todayDate: "2026-10-29",
    saveFailedDateKeys: [], unconfirmedDateKeys: [] };
  const october = buildActivityDays({ ...input, monthDate: parseDateInput("2026-10-01")!, calendarAvailable: true });
  const review = buildActivityChangedDays({ ...input, selectedMonthKey: "2026-10", selectedDays: october });
  assert.equal(review.length, 1);
  assert.equal(review[0].dateKey, date);
  assert.equal(review[0].isEditable, false);
  assert.equal(review[0].availabilityBlocked, true);
  assert.equal(review[0].workingHours, undefined);
  assert.equal(review[0].isOOO, false, "unknown availability is not an inferred OOO declaration");
  assert.deepEqual(review[0].metrics, draft, "review preserves the original recovery values");
  assert.equal(review.filter((day) => day.isEditable && day.validation.valid).length, 0, "the autosave population excludes unverified off-month recovery");
});

test("selecting the pending month reuses that month's verified OOO/partial/normal capacity without deleting recovery", () => {
  const date = "2026-09-29";
  const draft = { ...createInitialActivityFormValues(date), calls: "12" };
  const input = { drafts: { [date]: draft }, rows: [], selectedRepId: "rep-one", todayDate: "2026-10-29",
    saveFailedDateKeys: [], unconfirmedDateKeys: [] };
  for (const hours of [undefined, 0, 2, 8]) {
    const selectedDays = buildActivityDays({ ...input, monthDate: parseDateInput("2026-09-01")!,
      calendarAvailable: hours !== undefined, availability: hours === undefined ? [] : [{ dateKey: date, workingHours: hours }] });
    const review = buildActivityChangedDays({ ...input, selectedMonthKey: "2026-09", selectedDays });
    assert.equal(review[0], selectedDays.find((day) => day.dateKey === date));
    assert.equal(review[0].isEditable, hours !== undefined && hours > 0);
    assert.equal(review[0].isOOO, hours === 0);
    assert.deepEqual(review[0].metrics, draft);
  }
});
