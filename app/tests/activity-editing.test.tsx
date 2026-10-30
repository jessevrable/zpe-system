import assert from "node:assert/strict";
import test from "node:test";
import { createElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ActivityCalendarView,
  ActivityChangeReview,
  ActivityTableView,
  buildActivityDays,
  getTodayEntryFocusKind,
  isUnusedNonWorkingDay,
  isUnusedWeekendDay,
  type ActivityDay,
} from "../src/august-mvp-shell/activity/activity-entry-client";
import { getActivityFieldIssueId, getActivityFieldTargetId } from "../src/august-mvp-shell/activity/activity-editing";
import { officialActivityRowToFormValues } from "../src/august-mvp-shell/activity/activity-repository";
import { createInitialActivityFormValues, parseDateInput } from "../src/august-mvp-shell/activity/validation";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY, type ActivityEntryFormValues, type ActivityFieldKey, type ActivityOfficialRow, type ActivityRowValues } from "../src/august-mvp-shell/activity/types";
import type { RepId, UserId } from "../src/august-mvp-shell/mvp-setup/types";
import type { PersonalActivityReadState } from "../src/august-mvp-shell/stats/activity-read-state";

// Source fixtures only: no Ava, real account, provider, server or production records.
const repId = "rep-cohesion-editing-a" as RepId;
const today = "2026-10-14";
const noop = () => {};
function row(date: string, values: Partial<ActivityRowValues> = {}, householdDetail = ""): ActivityOfficialRow {
  return {
    id: `synthetic-${date}`, date,
    actingUser: { userId: "user-cohesion-editing" as UserId, displayName: "Synthetic user" },
    activityOwnerRep: { repId, displayName: "Synthetic rep" },
    userRepMappingStatus: "RESOLVED_SELF_ENTRY", selfEntry: true,
    status: "PRODUCTION_OFFICIAL_ACCEPTED", createdAt: "2026-10-14T17:00:00Z", updatedAt: "2026-10-14T17:00:00Z",
    editCount: 0, editReviewState: "INSIDE_SELF_EDIT_WINDOW",
    values: { calls: 0, talkTimeMinutes: 0, policyQuotes: 0, soldPolicies: 0, soldAllstateItems: 0, soldNonAllstateItems: 0, soldAllstatePremium: 0, soldNonAllstatePremium: 0, totalHouseholdsSold: 0, bundledHouseholds: 0, financialServicesReferrals: 0, ...values },
    householdDetail,
    detailCompletion: { soldAllstatePremiumProvided: true, soldNonAllstatePremiumProvided: true, householdDetailProvided: Boolean(householdDetail) },
    sourceProvenance: { sourceChannel: "ACTIVITY_PAGE_FORM", sourceDocuments: [], productionPersistence: true, officialProductionPersistence: true, appLocalOnly: false, dogfoodMigrated: false, boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY },
    boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY, storageMode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
    productionPersistence: true, officialProductionPersistence: true, officialActivityState: true, sharedVisibleActivityState: false,
    feedsPersonalRepStats: true, feedsOfficialStats: false, feedsLeaderboard: false, feedsCompetitionStandings: false,
    feedsOperatingOverviewOfficialMetrics: false, feedsReportsOrExports: false, feedsCompensation: false, feedsCrmOrAllstate: false,
  };
}
function day(date = today, draft: Partial<ActivityEntryFormValues> = {}, saved?: ActivityOfficialRow): ActivityDay {
  const baseline = saved ? officialActivityRowToFormValues(saved) : createInitialActivityFormValues(date);
  return buildActivityDays({
    drafts: { [date]: { ...baseline, ...draft } }, monthDate: parseDateInput(`${date.slice(0, 7)}-01`)!,
    rows: saved ? [saved] : [], saveFailedDateKeys: [], unconfirmedDateKeys: [], selectedRepId: repId, todayDate: today,
  }).find((candidate) => candidate.dateKey === date)!;
}
function table(days: ActivityDay[], onChange: (date: string, field: ActivityFieldKey, value: string) => void = noop) {
  return createElement(ActivityTableView, { days, onChange, onNormalizePremium: noop, onOpenHouseholdDetail: noop, onSelectDay: noop, selectedDayKey: days[0].dateKey });
}
function review(days: ActivityDay[], onEditField: (date: string, field: ActivityFieldKey) => void = noop, saveBlocked = false, activityReadState: PersonalActivityReadState = { kind: "available" }) {
  return ActivityChangeReview({ activityReadState, changedDays: days, detailNeededCount: days.filter((value) => value.missingDetails.length > 0).length,
    invalidCount: days.filter((value) => !value.validation.valid).length, onDiscard: noop, onEditField, onSave: noop,
    reviewed: true, saving: false, saveBlocked, setReviewed: noop });
}
type ElementProps = { children?: ReactNode; onClick?: () => void; onChange?: (event: { target: { value: string } }) => void; id?: string; disabled?: boolean };
function elements(node: ReactNode): ReactElement<ElementProps>[] {
  if (Array.isArray(node)) return node.flatMap(elements);
  if (!isValidElement<ElementProps>(node)) return [];
  return [node, ...elements(node.props.children)];
}
function text(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(text).join("");
  return isValidElement<ElementProps>(node) ? text(node.props.children) : "";
}
function button(tree: ReactNode, label: string) {
  const result = elements(tree).find((element) => element.type === "button" && text(element.props.children) === label);
  assert.ok(result, `Missing actual component button: ${label}`);
  return result;
}
function calendar(days: ActivityDay[], selectedDayKey: string, onOpenDay: (date: string) => void = noop) {
  return ActivityCalendarView({ days, selectedDayKey, onOpenDay });
}

test("numeric field markup connects its invalid explanation to the correct Rep/date input", () => {
  const selected = day(today, { calls: "-1" });
  const html = renderToStaticMarkup(table([selected]));
  assert.ok(html.includes(`id="${getActivityFieldTargetId(selected.repDateKey, "calls")}"`));
  assert.ok(html.includes(`aria-describedby="${getActivityFieldIssueId(selected.repDateKey, "calls")}"`));
  assert.ok(html.includes(`id="${getActivityFieldIssueId(selected.repDateKey, "calls")}"`));
  assert.ok(html.includes("Calls must be a whole non-negative number."));
  assert.ok(html.includes('aria-invalid="true"'));
});

test("table date is pointer-accessible but Tab starts with editable values", () => {
  const selected = day(today);
  const html = renderToStaticMarkup(table([selected]));
  assert.match(html, /class="activity-date-button"[^>]*tabindex="-1"/);
  assert.match(html, /aria-label="Calls for Oct 14"[^>]*type="text"/);
  assert.match(html, /aria-label="Definition of Calls"/);
  assert.doesNotMatch(html, /Definition of Policy Quotes/);
});

test("fractional counts and invalid premiums render their actual validator messages", () => {
  const selected = day(today, { calls: "1.5", soldAllstatePremium: "-15.5" });
  const html = renderToStaticMarkup(table([selected]));
  assert.ok(html.includes("Calls must be a whole non-negative number."));
  assert.ok(html.includes("Sold Allstate Premium must be a non-negative amount with at most two decimal places."));
  assert.ok(html.includes(`aria-describedby="${getActivityFieldIssueId(selected.repDateKey, "soldAllstatePremium")}"`));
});

test("correcting a numeric field removes its error association and explanation", () => {
  const html = renderToStaticMarkup(table([day(today, { calls: "15" })]));
  assert.ok(!html.includes('aria-invalid="true"'));
  assert.ok(!html.includes("Calls must be"));
  assert.ok(!html.includes("aria-describedby"));
});

test("actual input change callback retains the requested date and numeric field", () => {
  const events: unknown[] = [];
  const selected = day("2026-10-13", { calls: "15" });
  const tree = ActivityTableView({ days: [selected], onChange: (...args) => events.push(args), onNormalizePremium: noop, onOpenHouseholdDetail: noop, onSelectDay: noop, selectedDayKey: selected.dateKey });
  const input = elements(tree).find((element) => element.props.id === getActivityFieldTargetId(selected.repDateKey, "calls"));
  assert.ok(input?.props.onChange);
  input.props.onChange({ target: { value: "51" } });
  assert.deepEqual(events, [["2026-10-13", "calls", "51"]]);
});

test("review shows the saved baseline and draft for the specific date and links back to its field", () => {
  const events: unknown[] = [];
  const selected = day(today, { calls: "51" }, row(today, { calls: 15 }));
  const tree = review([selected], (...args) => events.push(args));
  const html = renderToStaticMarkup(tree);
  assert.ok(html.includes("Oct 14"));
  assert.ok(html.includes("Before: 15"));
  assert.ok(html.includes("After: 51"));
  button(tree, "Calls").props.onClick!();
  assert.deepEqual(events, [[today, "calls"]]);
});

test("review treats clearing a positive value to zero as blank and retains other detail", () => {
  const selected = day(today, { calls: "0", soldAllstatePremium: "100.6", householdDetail: " Synthetic household " }, row(today, { calls: 12 }));
  const html = renderToStaticMarkup(review([selected]));
  assert.ok(html.includes("Before: 12"));
  assert.ok(html.includes("After: Not entered"));
  assert.ok(html.includes("After: $100.60"));
  assert.ok(html.includes("After: Synthetic household"));
});

test("review errors and Fix first error callbacks navigate to the right field and day", () => {
  const events: unknown[] = [];
  const selected = day("2026-10-13", { calls: "-1" });
  const tree = review([selected], (...args) => events.push(args));
  const html = renderToStaticMarkup(tree);
  assert.ok(html.includes("After: -1 (invalid)"));
  assert.ok(html.includes("Calls must be a whole non-negative number."));
  button(tree, "Fix first error").props.onClick!();
  button(tree, "Calls: Calls must be a whole non-negative number.").props.onClick!();
  assert.deepEqual(events, [["2026-10-13", "calls"], ["2026-10-13", "calls"]]);
  assert.equal(button(tree, "Save changes").props.disabled, true);
});

test("action-needed details stay separate from blocking validation errors", () => {
  const selected = day(today, { totalHouseholdsSold: "3", soldAllstateItems: "1" });
  const tree = review([selected]);
  assert.equal(selected.validation.valid, true);
  assert.equal(button(tree, "Save changes").props.disabled, false);
  assert.ok(renderToStaticMarkup(tree).includes("2 details needed after save"));
  assert.ok(!renderToStaticMarkup(tree).includes("Fix first error"));
});

test("uncertain or active save keeps the existing save/review/discard block intact", () => {
  const tree = review([day(today, { calls: "15" })], noop, true);
  for (const label of ["Review and save changes", "Discard changes", "Save changes", "Calls"]) {
    assert.equal(button(tree, label).props.disabled, true);
  }
});

test("calendar date click directly requests the day editor", () => {
  const opened: unknown[] = [];
  const selected = day("2026-10-13", { totalHouseholdsSold: "3" });
  const tree = calendar([selected, day()], today, (date) => opened.push(date));
  const dateButton = elements(tree).find((element) => element.type === "button" && text(element.props.children).startsWith("Oct 13"));
  assert.ok(dateButton?.props.onClick);
  dateButton.props.onClick();
  assert.deepEqual(opened, ["2026-10-13"]);
  assert.ok(!renderToStaticMarkup(tree).includes("Edit values"));
});

test("calendar day click retains drafts for its editor", () => {
  const events: unknown[] = [];
  const days = [day("2026-10-13", { calls: "51" }), day(today, { calls: "15" })];
  const before = JSON.stringify(days);
  const tree = calendar(days, "2026-10-13", (date) => events.push(date));
  elements(tree).find((element) => element.type === "button" && text(element.props.children).startsWith("Oct 13"))?.props.onClick?.();
  assert.deepEqual(events, ["2026-10-13"]);
  assert.equal(JSON.stringify(days), before);
});

test("calendar cards prioritize four entered metrics and keep other values in day detail", () => {
  const selected = day("2026-10-13", {
    calls: "12345", policyQuotes: "5", talkTimeMinutes: "180",
    soldAllstateItems: "12", soldPolicies: "2", financialServicesReferrals: "3",
  });
  const html = renderToStaticMarkup(calendar([selected], selected.dateKey));
  assert.match(html, /Calls<\/span><strong>12,345/);
  assert.match(html, /Quotes<\/span><strong>5/);
  assert.match(html, /Talk<\/span><strong>180 min/);
  assert.match(html, /SAI<\/span><strong>12/);
  assert.doesNotMatch(html, /<span>Sold<\/span>|<span>FS<\/span>/);
  assert.equal(selected.metrics.soldPolicies, "2");
  assert.equal(selected.metrics.financialServicesReferrals, "3");
  const blank = renderToStaticMarkup(calendar([day(today, { calls: "0", policyQuotes: "0", talkTimeMinutes: "0", soldAllstateItems: "0" })], today));
  assert.doesNotMatch(blank, /activity-day-card__metrics/);
});

test("future calendar dates remain review-only and table values stay disabled", () => {
  const events: unknown[] = [];
  const selected = day("2026-10-15");
  const tree = calendar([selected], selected.dateKey, (date) => events.push(date));
  const html = renderToStaticMarkup(tree);
  assert.ok(html.includes("activity-day-card--muted"));
  elements(tree).find((element) => element.type === "button" && text(element.props.children).startsWith("Oct 15"))?.props.onClick?.();
  assert.deepEqual(events, ["2026-10-15"]);
  assert.ok(renderToStaticMarkup(table([selected])).includes('disabled=""'));
});

test("older dates retain their read-only review route", () => {
  const selected = day("2026-07-31");
  assert.equal(selected.isEditable, false);
  const html = renderToStaticMarkup(calendar([selected], selected.dateKey));
  assert.ok(html.includes("activity-day-card--muted"));
});

test("zero-only saved weekends hide without deleting saved data; content, drafts and incomplete reads stay visible", () => {
  const zero = row("2026-10-10");
  const zeroDay = day(zero.date, {}, zero);
  assert.equal(isUnusedWeekendDay(zeroDay, []), true);
  assert.equal(zeroDay.existingRepositoryRow?.id, zero.id);
  assert.equal(isUnusedWeekendDay(zeroDay, [zero.date]), false);
  assert.equal(isUnusedWeekendDay(day(zero.date, { calls: "2" }, zero), []), false);
  assert.equal(isUnusedWeekendDay(day(zero.date, {}, row(zero.date, { calls: 2 })), []), false);
  assert.equal(isUnusedWeekendDay(day(zero.date, {}, row(zero.date, {}, "Saved detail")), []), false);
  assert.equal(isUnusedWeekendDay({ ...zeroDay, readBlocked: true }, []), false);
});

test("today focus uses Calls only for an editable visible day", () => {
  const weekday = day(today);
  const weekend = day("2026-10-10");
  assert.equal(getTodayEntryFocusKind(weekday, []), "calls");
  assert.equal(getTodayEntryFocusKind(weekend, []), "weekend-action");
  assert.equal(getTodayEntryFocusKind(weekend, [weekend.dateKey]), "calls");
  assert.equal(getTodayEntryFocusKind({ ...weekday, isEditable: false }, []), "month");
  assert.equal(getTodayEntryFocusKind({ ...weekend, isEditable: false, readBlocked: true }, []), "month");
});

test("holiday visibility preserves saved work, zero history, confirmed selections and protected drafts", () => {
  const date = "2026-10-14";
  const zero = row(date);
  const make = (options: Partial<Parameters<typeof buildActivityDays>[0]> = {}) => buildActivityDays({
    drafts: {}, monthDate: parseDateInput("2026-10-01")!, rows: [zero],
    saveFailedDateKeys: [], unconfirmedDateKeys: [], selectedRepId: repId, todayDate: today,
    holidays: [{ dateKey: date, name: "Agency holiday" }], ...options,
  }).find((item) => item.dateKey === date)!;
  const hidden = make();
  assert.equal(hidden.isWeekend, false);
  assert.equal(hidden.isHoliday, true);
  assert.equal(isUnusedNonWorkingDay(hidden, []), true);
  assert.equal(hidden.existingRepositoryRow, zero, "filtering retains the zero row identity and history");
  assert.equal(isUnusedNonWorkingDay(hidden, [date]), false);
  assert.equal(isUnusedNonWorkingDay(make({ selectedWorkingDateKeys: [date] }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ rows: [row(date, { calls: 2 })] }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ rows: [row(date, {}, "Saved detail")] }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ drafts: { [date]: { ...createInitialActivityFormValues(date), calls: "-2" } } }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ saveFailedDateKeys: [date] }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ unconfirmedDateKeys: [date] }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ protectedDateKeys: [date] }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ calendarAvailable: false }), []), false);
  assert.equal(isUnusedNonWorkingDay(make({ readAvailable: false }), []), false);
});

test("weekday holidays use Add day focus and weekend holidays remain one calendar date", () => {
  const holidays = [{ dateKey: today, name: "Weekday holiday" }, { dateKey: "2026-10-10", name: "Weekend holiday" }];
  const days = buildActivityDays({ drafts: {}, monthDate: parseDateInput("2026-10-01")!, rows: [],
    saveFailedDateKeys: [], unconfirmedDateKeys: [], selectedRepId: repId, todayDate: today, holidays });
  assert.equal(getTodayEntryFocusKind(days.find((item) => item.dateKey === today)!, []), "weekend-action");
  assert.equal(days.filter((item) => item.dateKey === "2026-10-10").length, 1);
  const html = renderToStaticMarkup(calendar([...days], today));
  assert.equal((html.match(/data-activity-calendar-date="2026-10-10"/g) ?? []).length, 1);
});

test("review includes all changed dates with their own baselines", () => {
  const selected = [day("2026-10-13", { calls: "51" }, row("2026-10-13", { calls: 15 })), day(today, { calls: "7" }, row(today, { calls: 3 }))];
  const html = renderToStaticMarkup(review(selected));
  for (const expected of ["Oct 13", "Oct 14", "Before: 15", "After: 51", "Before: 3", "After: 7"]) assert.ok(html.includes(expected));
});

test("review does not fabricate a saved baseline while it is checking or unavailable", () => {
  for (const kind of ["checking", "protected"] as const) {
    const selected = day(today, { calls: "51", householdDetail: kind === "checking" ? "Loading" : "Unavailable" }, row(today, { calls: 15 }));
    const html = renderToStaticMarkup(review([selected], noop, false, { kind }));
    assert.ok(html.includes(`Before: ${kind === "checking" ? "Loading" : "Unavailable"}`));
    assert.ok(!html.includes("Before: 15"));
    assert.ok(!html.includes("Before: Not entered"));
    assert.ok(html.includes("After: 51"));
    assert.ok(!html.includes("Same value after formatting"));
  }
});

test("cached calendar presentation preserves dates and OOO while verification still withholds editing", () => {
  const base = { drafts: {}, monthDate: parseDateInput("2026-10-01")!, rows: [], saveFailedDateKeys: [],
    unconfirmedDateKeys: [], selectedRepId: repId, todayDate: today,
    holidays: [{ dateKey: "2026-10-12", name: "Synthetic holiday" }], selectedWorkingDateKeys: ["2026-10-10"],
    availability: [{ dateKey: "2026-10-13", workingHours: 0 }] };
  const ready = buildActivityDays({ ...base, calendarAvailable: true });
  const checking = buildActivityDays({ ...base, calendarAvailable: false, calendarPresentationAvailable: true });
  assert.deepEqual(checking.map((item) => isUnusedNonWorkingDay(item, [])), ready.map((item) => isUnusedNonWorkingDay(item, [])));
  const editable = checking.find((item) => item.dateKey === today)!;
  assert.equal(editable.isEditable, false);
  assert.equal(editable.verificationPaused, true);
  const calls = renderToStaticMarkup(table([editable])).match(/<input[^>]+aria-label="Calls[^>]+>/)?.[0] ?? "";
  assert.match(calls, /readOnly|readonly/);
  assert.doesNotMatch(calls, /disabled/);
  const ooo = checking.find((item) => item.dateKey === "2026-10-13")!;
  assert.equal(ooo.isOOO, true);
  assert.equal(ooo.verificationPaused, false);
  assert.match(renderToStaticMarkup(table([ooo])).match(/<input[^>]+aria-label="Calls[^>]+>/)?.[0] ?? "", /disabled/);
  const unknown = buildActivityDays({ ...base, calendarAvailable: false, calendarPresentationAvailable: false });
  assert.equal(unknown.find((item) => item.dateKey === today)!.verificationPaused, false);
  assert.equal(isUnusedNonWorkingDay(unknown.find((item) => item.dateKey === "2026-10-12")!, []), false);
});
