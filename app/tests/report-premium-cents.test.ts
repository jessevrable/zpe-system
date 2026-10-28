import assert from "node:assert/strict";
import test from "node:test";
import { getActivityReviewChanges } from "../src/august-mvp-shell/activity/activity-editing";
import { getActivityDirtyFields } from "../src/august-mvp-shell/activity/activity-request-lifetime";
import {
  activityMetricFields, activityRowToFormValues, createInitialActivityFormValues,
  formatCurrencyInput, hasCompletedPremiumInput, normalizePremiumInput, validateActivityEntryForm,
} from "../src/august-mvp-shell/activity/validation";

const date = "2026-10-28";
const blank = () => createInitialActivityFormValues(date);

test("both premium fields accept cents without whole-dollar rounding", () => {
  for (const raw of ["0.01", "0.10", "0.40", "100.25", "100.2500", "1234567.89"]) {
    const result = validateActivityEntryForm({ ...blank(), soldAllstatePremium: raw, soldNonAllstatePremium: raw }, date);
    assert.equal(result.valid, true, raw);
    if (!result.valid) throw new Error("Invalid synthetic premium fixture");
    assert.equal(result.parsed.values.soldAllstatePremium, Number(raw));
    assert.equal(result.parsed.values.soldNonAllstatePremium, Number(raw));
    assert.equal(result.parsed.detailCompletion.soldAllstatePremiumProvided, true);
    assert.equal(result.parsed.detailCompletion.soldNonAllstatePremiumProvided, true);
  }
  assert.ok(activityMetricFields.filter((field) => field.kind === "currency").every((field) => field.step === "0.01"));
});

test("excess meaningful premium precision is rejected and stays visible through blur", () => {
  for (const raw of ["0.001", "100.251", "100.2501", "-1.00", "1e2", "Infinity"]) {
    const result = validateActivityEntryForm({ ...blank(), soldAllstatePremium: raw }, date);
    assert.equal(result.valid, false, raw);
    assert.ok(result.issues.some((issue) => issue.field === "soldAllstatePremium"));
    assert.equal(normalizePremiumInput(raw), raw);
    assert.equal(hasCompletedPremiumInput(raw), false);
  }
});

test("a number that cannot retain submitted cents is rejected instead of silently changed", () => {
  const raw = "999999999999999999999999999999.99";
  const result = validateActivityEntryForm({ ...blank(), soldAllstatePremium: raw }, date);
  assert.equal(result.valid, false);
  assert.ok(result.issues.some((issue) => issue.message.includes("too large to preserve cents")));
  assert.equal(normalizePremiumInput(raw), raw);
});

test("blur keeps accepted cents and existing zero-as-blank behavior", () => {
  for (const [raw, expected] of [[" 00100.2500 ", "100.25"], ["0.10", "0.1"], ["0.40", "0.4"],
    ["100", "100"], ["", ""], ["0.00", ""], ["0.0000", ""]]) {
    assert.equal(normalizePremiumInput(raw), expected);
  }
  assert.equal(hasCompletedPremiumInput("0.01"), true);
  assert.equal(hasCompletedPremiumInput("0.00"), false);
});

test("a cent change is dirty while equivalent premium formatting is not", () => {
  const base = { ...blank(), soldAllstatePremium: "100.25" };
  assert.deepEqual(getActivityDirtyFields({ ...base, soldAllstatePremium: "100.26" }, base), ["soldAllstatePremium"]);
  assert.deepEqual(getActivityDirtyFields({ ...base, soldAllstatePremium: "0100.2500" }, base), []);
  assert.deepEqual(getActivityDirtyFields({ ...base, soldAllstatePremium: "100.251" }, base), ["soldAllstatePremium"]);
  assert.deepEqual(getActivityDirtyFields({ ...blank(), soldAllstatePremium: "0.01" }, blank()), ["soldAllstatePremium"]);
});

test("change review displays the exact accepted cent-only edit and invalid raw precision", () => {
  const baseline = { ...blank(), soldAllstatePremium: "100.25" };
  const values = { ...baseline, soldAllstatePremium: "100.26" };
  const [change] = getActivityReviewChanges({ baseline, values, validation: validateActivityEntryForm(values, date) });
  assert.equal(change.before, "$100.25");
  assert.equal(change.after, "$100.26");
  const invalid = { ...values, soldAllstatePremium: "100.261" };
  const [bad] = getActivityReviewChanges({ baseline, values: invalid, validation: validateActivityEntryForm(invalid, date) });
  assert.equal(bad.after, "100.261 (invalid)");
});

test("form readback preserves accepted cents and historical whole amounts without mutating the row", () => {
  const parsed = validateActivityEntryForm({ ...blank(), soldAllstatePremium: "100.25", soldNonAllstatePremium: "100" }, date);
  if (!parsed.valid) throw new Error("Invalid synthetic premium fixture");
  const row = { ...parsed.parsed };
  const before = JSON.stringify(row);
  const form = activityRowToFormValues(row);
  assert.equal(form.soldAllstatePremium, "100.25");
  assert.equal(form.soldNonAllstatePremium, "100");
  assert.equal(formatCurrencyInput(100.25), "100.25");
  assert.equal(formatCurrencyInput(100), "100");
  assert.equal(JSON.stringify(row), before);
  assert.equal(validateActivityEntryForm(form, date).valid, true);
});

test("legacy excess stored precision remains visible and is never silently normalized", () => {
  const parsed = validateActivityEntryForm(blank(), date);
  if (!parsed.valid) throw new Error("Invalid synthetic premium fixture");
  const row = { ...parsed.parsed, values: { ...parsed.parsed.values, soldAllstatePremium: 100.255 },
    detailCompletion: { ...parsed.parsed.detailCompletion, soldAllstatePremiumProvided: true } };
  const form = activityRowToFormValues(row);
  assert.equal(form.soldAllstatePremium, "100.255");
  assert.equal(normalizePremiumInput(form.soldAllstatePremium), "100.255");
  assert.equal(row.values.soldAllstatePremium, 100.255);
  assert.equal(validateActivityEntryForm(form, date).valid, false);
  const corrected = { ...form, soldAllstatePremium: "100.25" };
  const [change] = getActivityReviewChanges({ baseline: form, values: corrected,
    validation: validateActivityEntryForm(corrected, date) });
  assert.equal(change.before, "$100.255");
  assert.equal(change.after, "$100.25");
});
