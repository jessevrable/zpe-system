import assert from "node:assert/strict";
import test from "node:test";
import {
  focusActivityField,
  getActivityFieldIssueId,
  getActivityFieldFocusState,
  getActivityFieldNavigationTarget,
  getActivityFieldTargetId,
  getActivityGridArrowTarget,
  getActivityReviewChanges,
  shouldNavigateActivityGridArrow,
} from "../src/august-mvp-shell/activity/activity-editing";
import {
  createInitialActivityFormValues,
  validateActivityEntryForm,
} from "../src/august-mvp-shell/activity/validation";
import type { ActivityEntryFormValues } from "../src/august-mvp-shell/activity/types";

const date = "2026-10-14";
const repDateKey = `rep-cohesion-editing-a:${date}`;
const blank = () => createInitialActivityFormValues(date);
function changes(baseline: ActivityEntryFormValues, values: ActivityEntryFormValues) {
  return getActivityReviewChanges({ baseline, values, validation: validateActivityEntryForm(values, date) });
}

test("the review shows an actual 15-to-51 count edit", () => {
  const baseline = { ...blank(), calls: "15" };
  assert.deepEqual(changes(baseline, { ...baseline, calls: "51" }), [{
    field: "calls", label: "Calls", before: "15", after: "51", issue: undefined,
  }]);
});

test("a blank-to-zero count remains distinguishable from missing", () => {
  const [change] = changes(blank(), { ...blank(), calls: "0" });
  assert.equal(change.before, "Not entered");
  assert.equal(change.after, "0");
});

test("clearing a count explains the existing accepted zero submission", () => {
  const [change] = changes({ ...blank(), calls: "15" }, blank());
  assert.equal(change.before, "15");
  assert.equal(change.after, "Not entered (saved as 0)");
});

test("premium review uses the same whole-dollar normalization as submission", () => {
  const baseline = { ...blank(), soldAllstatePremium: "15" };
  const values = { ...baseline, soldAllstatePremium: "1500.6" };
  const [change] = changes(baseline, values);
  const validation = validateActivityEntryForm(values, date);
  assert.equal(change.before, "$15");
  assert.equal(change.after, "$1,501");
  assert.equal(validation.valid && validation.parsed.values.soldAllstatePremium, 1501);
});

test("missing premium detail is not displayed as an entered zero", () => {
  const [change] = changes({ ...blank(), soldAllstatePremium: "0" }, blank());
  assert.equal(change.before, "$0");
  assert.equal(change.after, "Not entered");
});

test("household review trims exactly as submission and preserves its text", () => {
  const baseline = { ...blank(), householdDetail: "Before household" };
  const values = { ...baseline, householdDetail: "  Synthetic household A\nSynthetic household B  " };
  const [change] = changes(baseline, values);
  const validation = validateActivityEntryForm(values, date);
  assert.equal(change.after, "Synthetic household A\nSynthetic household B");
  assert.equal(validation.valid && validation.parsed.householdDetail, change.after);
});

test("negative and fractional counts retain the real explanatory validator messages", () => {
  for (const value of ["-1", "1.5"]) {
    const [change] = changes(blank(), { ...blank(), calls: value });
    assert.equal(change.after, `${value} (invalid)`);
    assert.equal(change.issue, "Calls must be a whole non-negative number.");
  }
});

test("an invalid premium is not rounded into a valid-looking review value", () => {
  const [change] = changes(blank(), { ...blank(), soldAllstatePremium: "-15.5" });
  assert.equal(change.after, "-15.5 (invalid)");
  assert.equal(change.issue, "Sold Allstate Premium must be a non-negative whole-dollar amount.");
});

test("correcting a value clears its message without changing validation rules", () => {
  const [change] = changes(blank(), { ...blank(), calls: "15" });
  assert.equal(change.issue, undefined);
  assert.equal(change.after, "15");
});

test("missing household/premium detail remains an action item, not a hard error", () => {
  const values = { ...blank(), totalHouseholdsSold: "3", soldAllstateItems: "1" };
  assert.equal(validateActivityEntryForm(values, date).valid, true);
  assert.ok(changes(blank(), values).every((change) => change.issue === undefined));
});

test("raw formatting edits retain the existing dirty-field behavior and show submitted values", () => {
  const baseline = { ...blank(), calls: "15", householdDetail: "Synthetic household" };
  const review = changes(baseline, { ...baseline, calls: " 15 ", householdDetail: " Synthetic household " });
  assert.deepEqual(review.map((change) => change.field), ["calls", "householdDetail"]);
  assert.ok(review.every((change) => change.before === change.after));
});

test("navigation resolves the requested date and metric without changing any values", () => {
  assert.deepEqual(getActivityFieldNavigationTarget({ repDateKey, dateKey: date, field: "calls", editable: true }), {
    viewMode: "table", detailDayKey: undefined,
    inputId: getActivityFieldTargetId(repDateKey, "calls"),
    fallbackId: getActivityFieldTargetId(repDateKey, "date"),
  });
});

test("household navigation explicitly targets its detail dialog", () => {
  const target = getActivityFieldNavigationTarget({ repDateKey, dateKey: date, field: "householdDetail", editable: true });
  assert.equal(target.detailDayKey, date);
  assert.equal(target.inputId, getActivityFieldTargetId(repDateKey, "householdDetail"));
});

test("locked-day navigation remains review-only and never opens an editable detail target", () => {
  const target = getActivityFieldNavigationTarget({ repDateKey, dateKey: date, field: "householdDetail", editable: false });
  assert.equal(target.detailDayKey, undefined);
  assert.equal(target.inputId, target.fallbackId);
});

test("target and error IDs are unique across Reps, dates and fields", () => {
  const keys = [repDateKey, "rep-cohesion-editing-b:2026-10-14", "rep-cohesion-editing-a:2026-10-13"];
  const ids = keys.flatMap((key) => [getActivityFieldTargetId(key, "calls"), getActivityFieldTargetId(key, "policyQuotes"), getActivityFieldIssueId(key, "calls")]);
  assert.equal(new Set(ids).size, ids.length);
});

test("grid arrows skip locked dates and wrap only between editable fields", () => {
  const days = [
    { dateKey: "2026-10-12", repDateKey: "rep:2026-10-12", isEditable: true },
    { dateKey: "2026-10-13", repDateKey: "rep:2026-10-13", isEditable: false },
    { dateKey: "2026-10-14", repDateKey: "rep:2026-10-14", isEditable: true },
  ];
  const target = (dateKey: string, field: "calls" | "talkTimeMinutes", key: "ArrowLeft" | "ArrowRight" | "ArrowUp" | "ArrowDown") =>
    getActivityGridArrowTarget({ days, fields: ["calls", "talkTimeMinutes"], dateKey, field, key });
  assert.deepEqual(target("2026-10-12", "talkTimeMinutes", "ArrowRight"),
    { dateKey: "2026-10-14", repDateKey: "rep:2026-10-14", field: "calls" });
  assert.deepEqual(target("2026-10-14", "calls", "ArrowLeft"),
    { dateKey: "2026-10-12", repDateKey: "rep:2026-10-12", field: "talkTimeMinutes" });
  assert.deepEqual(target("2026-10-12", "calls", "ArrowDown"),
    { dateKey: "2026-10-14", repDateKey: "rep:2026-10-14", field: "calls" });
  assert.equal(target("2026-10-12", "calls", "ArrowUp"), undefined);
  assert.equal(target("2026-10-13", "calls", "ArrowDown"), undefined);
});

test("horizontal arrows leave text editing intact until the caret reaches an edge", () => {
  const check = (key: "ArrowLeft" | "ArrowRight" | "ArrowUp" | "ArrowDown", start: number, end = start) =>
    shouldNavigateActivityGridArrow({ key, value: "123", selectionStart: start, selectionEnd: end });
  assert.equal(check("ArrowLeft", 1), false);
  assert.equal(check("ArrowLeft", 0), true);
  assert.equal(check("ArrowRight", 2), false);
  assert.equal(check("ArrowRight", 3), true);
  assert.equal(check("ArrowRight", 0, 3), false);
  assert.equal(check("ArrowUp", 1), true);
});

function fakeDocument(disabled = false) {
  const calls: unknown[] = [];
  const input = { hasAttribute: () => disabled, scrollIntoView: (options: unknown) => calls.push(["input-scroll", options]), focus: (options: unknown) => calls.push(["input-focus", options]) };
  const row = { hasAttribute: () => false, scrollIntoView: (options: unknown) => calls.push(["row-scroll", options]), focus: (options: unknown) => calls.push(["row-focus", options]) };
  const target = getActivityFieldNavigationTarget({ repDateKey, dateKey: date, field: "calls", editable: true });
  const document = { getElementById: (id: string) => id === target.inputId ? input : id === target.fallbackId ? row : null } as unknown as Pick<Document, "getElementById">;
  return { document, calls, target };
}

test("the actual focus helper scrolls and focuses the specific input", () => {
  const { document, calls, target } = fakeDocument();
  assert.equal(focusActivityField(document, target), true);
  assert.deepEqual(calls, [["input-scroll", { block: "nearest", inline: "nearest" }], ["input-focus", { preventScroll: true }]]);
});

test("disabled controls fall back to the row without weakening their lock", () => {
  const { document, calls, target } = fakeDocument(true);
  assert.equal(focusActivityField(document, target), true);
  assert.deepEqual(calls.map((call) => (call as string[])[0]), ["row-scroll", "row-focus"]);
});

test("an absent DOM target is reported without inventing a different day's focus", () => {
  const document = { getElementById: () => null } as unknown as Pick<Document, "getElementById">;
  assert.equal(focusActivityField(document, { inputId: "missing", fallbackId: "missing-row" }), false);
});

test("focus waits for the table or requested detail dialog to be committed", () => {
  const target = { ...getActivityFieldNavigationTarget({ repDateKey, dateKey: date, field: "calls", editable: true }), scopeKey: "synthetic-scope-a" };
  assert.equal(getActivityFieldFocusState(target, { scopeKey: target.scopeKey, viewMode: "calendar", detailDayKey: undefined }), "wait");
  assert.equal(getActivityFieldFocusState(target, { scopeKey: target.scopeKey, viewMode: "table", detailDayKey: date }), "wait");
  assert.equal(getActivityFieldFocusState(target, { scopeKey: target.scopeKey, viewMode: "table", detailDayKey: undefined }), "ready");
  const detail = { ...getActivityFieldNavigationTarget({ repDateKey, dateKey: date, field: "householdDetail", editable: true }), scopeKey: target.scopeKey };
  assert.equal(getActivityFieldFocusState(detail, { scopeKey: target.scopeKey, viewMode: "table", detailDayKey: undefined }), "wait");
  assert.equal(getActivityFieldFocusState(detail, { scopeKey: target.scopeKey, viewMode: "table", detailDayKey: date }), "ready");
});

test("a pending focus request is discarded when the canonical agency, user or Rep scope changes", () => {
  const target = { ...getActivityFieldNavigationTarget({ repDateKey, dateKey: date, field: "calls", editable: true }), scopeKey: JSON.stringify(["synthetic-agency-a", "synthetic-user-a", "rep-cohesion-editing-a"]) };
  const scopes = [
    ["synthetic-agency-b", "synthetic-user-a", "rep-cohesion-editing-a"],
    ["synthetic-agency-a", "synthetic-user-b", "rep-cohesion-editing-a"],
    ["synthetic-agency-a", "synthetic-user-a", "rep-cohesion-editing-b"],
  ];
  for (const scope of scopes) assert.equal(getActivityFieldFocusState(target, { scopeKey: JSON.stringify(scope), viewMode: "table", detailDayKey: undefined }), "discard");
});

test("unknown saved baselines retain loading/unavailable states rather than numeric or empty claims", () => {
  const baseline = { ...blank(), calls: "15" };
  const values = { ...baseline, calls: "51" };
  for (const kind of ["checking", "protected"] as const) {
    const [change] = getActivityReviewChanges({ baseline, values, validation: validateActivityEntryForm(values, date), baselineReadState: { kind } });
    assert.equal(change.before, kind === "checking" ? "Loading" : "Unavailable");
    assert.equal(change.after, "51");
  }
});
