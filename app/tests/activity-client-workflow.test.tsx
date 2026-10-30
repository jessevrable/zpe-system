import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ActivityTableView,
  buildActivityDays,
  isUnusedWeekendDay,
  reconcileConfirmedActivityDraftState,
} from "../src/august-mvp-shell/activity/activity-entry-client";
import { canLeaveAfterActivitySave, getActivityEditableMonthKeys, getActivityRolloverSelection } from "../src/august-mvp-shell/activity/activity-request-lifetime";
import { createInitialActivityFormValues, parseDateInput } from "../src/august-mvp-shell/activity/validation";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";

const date = "2026-10-14";
const rep = "synthetic-rep";
const monthDate = parseDateInput("2026-10-01")!;

test("unused weekends hide only after a complete read and retain saved or revealed dates", () => {
  const base = { drafts: {}, monthDate, rows: [] as ActivityOfficialRow[],
    saveFailedDateKeys: [], unconfirmedDateKeys: [], selectedRepId: rep,
    todayDate: "2026-10-22" };
  const ready = buildActivityDays(base);
  const weekend = ready.find((day) => day.dateKey === "2026-10-03")!;
  assert.equal(isUnusedWeekendDay(weekend, []), true);
  assert.equal(isUnusedWeekendDay(weekend, ["2026-10-03"]), false);
  assert.equal(isUnusedWeekendDay(ready.find((day) => day.dateKey === "2026-10-05")!, []), false);
  const blocked = buildActivityDays({ ...base, readAvailable: false });
  assert.equal(isUnusedWeekendDay(blocked.find((day) => day.dateKey === "2026-10-03")!, []), false);
  const saved = buildActivityDays({ ...base, rows: [{
    id: "saved-weekend", date: "2026-10-03", activityOwnerRep: { repId: rep },
    values: { calls: 2 }, householdDetail: "",
  } as unknown as ActivityOfficialRow] });
  assert.equal(isUnusedWeekendDay(saved.find((day) => day.dateKey === "2026-10-03")!, []), false);
});

test("metric definitions cover every established column except Quotes", () => {
  const weekday = buildActivityDays({ drafts: {}, monthDate, rows: [],
    saveFailedDateKeys: [], unconfirmedDateKeys: [], selectedRepId: rep,
    todayDate: "2026-10-22" }).find((day) => day.dateKey === "2026-10-22")!;
  const html = renderToStaticMarkup(createElement(ActivityTableView, {
    days: [weekday], onChange: () => {}, onNormalizePremium: () => {},
    onOpenHouseholdDetail: () => {}, onSelectDay: () => {}, selectedDayKey: weekday.dateKey,
  }));
  assert.match(html, /Definition of Calls/);
  assert.match(html, /Definition of Financial Services Referrals/);
  assert.doesNotMatch(html, /Definition of Quotes/);
  assert.equal((html.match(/class="activity-metric-help"/g) ?? []).length, 8);
});

test("month options include the current and previous two agency months across year end", () => {
  assert.deepEqual(getActivityEditableMonthKeys("2027-01-01"), ["2027-01", "2026-12", "2026-11"]);
  assert.deepEqual(getActivityEditableMonthKeys("2026-10-21"), ["2026-10", "2026-09", "2026-08"]);
});

test("agency midnight advances a selected today while retaining deliberate older context", () => {
  const base = {
    previousToday: "2026-10-14", today: "2026-10-15", selectedMonthKey: "2026-10",
    pendingPriorMonthDraft: true,
  };
  assert.deepEqual(getActivityRolloverSelection({ ...base, selectedDayKey: "2026-10-14" }),
    { monthKey: "2026-10", dayKey: "2026-10-15" });
  assert.deepEqual(getActivityRolloverSelection({ ...base, selectedDayKey: "2026-10-12" }),
    { monthKey: "2026-10", dayKey: "2026-10-12" });
  assert.deepEqual(getActivityRolloverSelection({ ...base, previousToday: "2026-10-31",
    today: "2026-11-01", selectedDayKey: "2026-10-31" }),
    { monthKey: "2026-10", dayKey: "2026-10-31" });
  assert.deepEqual(getActivityRolloverSelection({ ...base, previousToday: "2026-10-31",
    today: "2026-11-01", selectedDayKey: "2026-10-31", pendingPriorMonthDraft: false }),
    { monthKey: "2026-11", dayKey: "2026-11-01" });
});

test("an unavailable saved read leaves even today's blank inputs disabled", () => {
  const days = buildActivityDays({
    drafts: {}, monthDate, readAvailable: false, rows: [], saveFailedDateKeys: [],
    unconfirmedDateKeys: [], selectedRepId: rep, todayDate: date,
  });
  const today = days.find((day) => day.dateKey === date)!;
  assert.equal(today.isEditable, false);
  assert.equal(today.readBlocked, true);
  assert.equal(today.verificationPaused, false);
  const html = renderToStaticMarkup(createElement(ActivityTableView, {
    days: [today], onChange: () => {}, onNormalizePremium: () => {},
    onOpenHouseholdDetail: () => {}, onSelectDay: () => {}, selectedDayKey: date,
  }));
  assert.match(html, /disabled=""/);
  const calls = html.match(/<input[^>]+aria-label="Calls[^>]+>/)?.[0] ?? "";
  assert.match(calls, /disabled=""/);
  assert.doesNotMatch(calls, /readOnly|readonly/);
});

test("only an explicit verified-scope native recheck permits a readonly focus pause", () => {
  const base = { drafts: {}, monthDate, rows: [] as ActivityOfficialRow[], saveFailedDateKeys: [],
    unconfirmedDateKeys: [], selectedRepId: rep, todayDate: date, readAvailable: false };
  const markup = (day: ReturnType<typeof buildActivityDays>[number]) => renderToStaticMarkup(createElement(ActivityTableView, {
    days: [day], onChange: () => {}, onNormalizePremium: () => {}, onOpenHouseholdDetail: () => {},
    onSelectDay: () => {}, selectedDayKey: date,
  })).match(/<input[^>]+aria-label="Calls[^>]+>/)?.[0] ?? "";
  const checking = buildActivityDays({ ...base, readVerificationPending: true }).find((day) => day.dateKey === date)!;
  assert.equal(checking.isEditable, false);
  assert.equal(checking.verificationPaused, true);
  assert.match(markup(checking), /readOnly|readonly/);
  assert.doesNotMatch(markup(checking), /disabled/);
  for (const options of [
    { calendarAvailable: true },
    { calendarAvailable: false, calendarPresentationAvailable: true },
    { readVerificationPending: true, dateEditable: () => false },
    { readVerificationPending: true, availability: [{ dateKey: date, workingHours: 0 }] },
  ]) {
    const blocked = buildActivityDays({ ...base, ...options }).find((day) => day.dateKey === date)!;
    assert.equal(blocked.verificationPaused, false);
    assert.match(markup(blocked), /disabled=""/);
    assert.doesNotMatch(markup(blocked), /readOnly|readonly/);
  }
});

test("an edited row keeps its original baseline and revision after a newer read", () => {
  const original = {
    id: "synthetic-row", date, updatedAt: "2026-10-14T12:00:00Z", editCount: 0,
    activityOwnerRep: { repId: rep }, values: { calls: 10 }, householdDetail: "",
  } as unknown as ActivityOfficialRow;
  const newer = {
    ...original, updatedAt: "2026-10-14T12:01:00Z", editCount: 1,
    values: { ...original.values, calls: 20 },
  };
  const baseline = createInitialActivityFormValues(date);
  const draft = { ...baseline, calls: "15" };
  const day = buildActivityDays({
    drafts: { [date]: draft },
    draftOrigins: { [date]: { row: original, baseline: { ...baseline, calls: "10" } } },
    monthDate, rows: [newer], saveFailedDateKeys: [], unconfirmedDateKeys: [],
    selectedRepId: rep, todayDate: date,
  }).find((candidate) => candidate.dateKey === date)!;
  assert.equal(day.baseline.calls, "10");
  assert.equal(day.metrics.calls, "15");
  assert.equal(day.existingRepositoryRow?.updatedAt, original.updatedAt);
  assert.equal(day.existingRepositoryRow?.editCount, 0);
});

test("a newer keystroke during an in-flight save survives and pins the confirmed revision", () => {
  const baseline = createInitialActivityFormValues(date);
  const submitted = { ...baseline, calls: "15" };
  const laterEdit = { ...baseline, calls: "20" };
  const accepted = {
    id: "synthetic-accepted", date, updatedAt: "2026-10-14T12:01:00Z", editCount: 1,
    activityOwnerRep: { repId: rep }, householdDetail: "",
    values: {
      calls: 15, talkTimeMinutes: 0, policyQuotes: 0, soldPolicies: 0,
      soldAllstateItems: 0, soldNonAllstateItems: 0, soldAllstatePremium: 0,
      soldNonAllstatePremium: 0, totalHouseholdsSold: 0, bundledHouseholds: 0,
      financialServicesReferrals: 0,
    },
  } as unknown as ActivityOfficialRow;
  const current = {
    drafts: { [date]: laterEdit }, origins: { [date]: { baseline, row: undefined } },
  };
  const reconciled = reconcileConfirmedActivityDraftState(current, { [date]: submitted }, { [date]: accepted });
  assert.equal(reconciled.drafts[date].calls, "20");
  assert.equal(reconciled.origins[date].row?.updatedAt, accepted.updatedAt);
  assert.equal(reconciled.origins[date].baseline.calls, "15");
  assert.equal(canLeaveAfterActivitySave({ savedCount: 1, attemptedCount: 1,
    failedCount: 0, uncertainCount: 0, editRevisionAtSubmit: 1, editRevisionNow: 2 }), false);
  assert.equal(canLeaveAfterActivitySave({ savedCount: 1, attemptedCount: 1,
    failedCount: 0, uncertainCount: 0, editRevisionAtSubmit: 1, editRevisionNow: 1 }), true);
  const unchanged = reconcileConfirmedActivityDraftState(
    { drafts: { [date]: submitted }, origins: current.origins },
    { [date]: submitted }, { [date]: accepted },
  );
  assert.equal(unchanged.drafts[date], undefined);
  assert.equal(unchanged.origins[date], undefined);
});
