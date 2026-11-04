import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  CompetitionMetricEditor, competitionMetricHasAdjustment, competitionMetricReward,
  removeCompetitionMetric, visibleCompetitionMetrics, withCompetitionAwardBasis,
} from "../src/competition/competition-metric-editor";
import type { CompetitionMetricRule } from "../src/competition/domain";

function rule(patch: Partial<CompetitionMetricRule> = {}): CompetitionMetricRule {
  return { id: "calls-original", kind: "STANDARD", metricId: "CALLS", name: "Calls", definition: "", mode: "DAILY_GOAL_PROGRESS",
    points: "050.00", multiplier: "1", factor: "1", enabled: true, showOnBoard: false, ...patch };
}
function render(metrics: CompetitionMetricRule[], props: Partial<React.ComponentProps<typeof CompetitionMetricEditor>> = {}) {
  return renderToStaticMarkup(<CompetitionMetricEditor metrics={metrics} pyramidBonusEnabled={false} onChange={() => {}} {...props} />);
}

test("award basis off preserves every retained setting and re-enabling preserves exact decimal strings", () => {
  const original = rule({ multiplier: "01.50", factor: "2.00", showOnBoard: true });
  const off = withCompetitionAwardBasis(original, "OFF");
  assert.deepEqual(off, { ...original, enabled: false });
  assert.deepEqual(withCompetitionAwardBasis(off, "DAILY_GOAL_PROGRESS"), original);
  assert.deepEqual(withCompetitionAwardBasis(off, "UNIT"), { ...original, mode: "UNIT" });
  assert.equal(original.enabled, true);
});

test("initial rows include scoring and quantity-only metrics while Choose metrics exposes unused choices", () => {
  const calls = rule(), quotes = rule({ id: "quotes", metricId: "POLICY_QUOTES", name: "Quotes", enabled: false, showOnBoard: true });
  const unused = rule({ id: "items", metricId: "SOLD_ALLSTATE_ITEMS", name: "Allstate items", mode: "UNIT", enabled: false, showOnBoard: false });
  assert.deepEqual(visibleCompetitionMetrics([calls, quotes, unused], []).map((item) => item.id), [calls.id, quotes.id]);
  const html = render([calls, quotes, unused]);
  assert.match(html, /Choose metrics/);
  assert.match(html, /Add Allstate items/);
  assert.match(html, /data-metric-id="calls-original"/);
  assert.match(html, /data-metric-id="quotes"/);
  assert.doesNotMatch(html, /data-metric-id="items"/);
  assert.match(html, /<th scope="col">Metric<\/th><th scope="col">Award basis<\/th><th scope="col">Points<\/th><th scope="col">Show on board/);
  assert.match(html, /aria-label="Show Calls on board"/);
  assert.match(html, /aria-label="Remove Calls metric"/);
});

test("a metric remains in the editing rows after scoring and its last quantity checkbox turn off", () => {
  const off = rule({ enabled: false, showOnBoard: false });
  assert.deepEqual(visibleCompetitionMetrics([off], [off.id]), [off]);
  assert.deepEqual(visibleCompetitionMetrics([off], []), []);
  assert.equal(off.points, "050.00");
});

test("removing a native metric hides its scoring and board row while preserving exact settings and every other rule", () => {
  const calls = rule({ multiplier: "01.50", factor: "2.00", showOnBoard: true });
  const quotes = rule({ id: "quotes", metricId: "POLICY_QUOTES", name: "Quotes", showOnBoard: true });
  const removed = removeCompetitionMetric([calls, quotes], calls.id);
  assert.deepEqual(removed[0], { ...calls, enabled: false, showOnBoard: false });
  assert.equal(removed[1], quotes);
  assert.deepEqual(visibleCompetitionMetrics(removed, []).map(item => item.id), [quotes.id]);
  assert.deepEqual(withCompetitionAwardBasis(removed[0], "DAILY_GOAL_PROGRESS"), { ...calls, showOnBoard: false });
  assert.deepEqual(removeCompetitionMetric(removed, calls.id), removed);
  assert.equal(calls.enabled, true);
});

test("removing one custom definition never regenerates or changes another custom identity or native setting", () => {
  const calls = rule(), first = rule({ id: "custom_first", kind: "CUSTOM", name: "Contacts", metricId: undefined, mode: "UNIT" });
  const second = rule({ ...first, id: "custom_second", name: "Appointments", definition: "An agreed appointment.", points: "03.125" });
  const remaining = removeCompetitionMetric([calls, first, second], first.id);
  assert.deepEqual(remaining, [calls, second]);
  assert.equal(remaining[1], second);
  assert.deepEqual(removeCompetitionMetric(remaining, first.id), remaining);
});

test("removing an unfinished native input restores only known valid target decimals including explicit zero", () => {
  const calls = rule({ points: "", multiplier: ".", factor: "bad" });
  const quotes = rule({ id: "quotes", metricId: "POLICY_QUOTES", name: "Quotes", points: "8.125" });
  const result = removeCompetitionMetric([calls, quotes], calls.id, { points: "000.00", multiplier: "01.25", factor: "02" });
  assert.deepEqual(result[0], { ...calls, points: "000.00", multiplier: "01.25", factor: "02", enabled: false, showOnBoard: false });
  assert.equal(result[1], quotes);
  assert.equal(removeCompetitionMetric([calls], calls.id)[0].points, "", "No valid baseline means no invented replacement rate");
});

test("an entirely unused new definition still offers every native metric and custom creation", () => {
  const html = render([]);
  for (const label of ["Calls", "Talk minutes", "Quotes", "Policies", "Allstate items", "Non-Allstate items", "Households", "Bundled households", "FS referrals"])
    assert.ok(html.includes(`Add ${label}`), label);
  assert.match(html, /Choose a metric to configure its points/);
  assert.match(html, /Add custom count/);
  assert.match(html, /Daily Pyramid bonus/);
});

test("configured effective reward is exact and neutral padded factors do not falsely show an adjustment", () => {
  assert.equal(competitionMetricHasAdjustment(rule({ multiplier: "01.000", factor: "1.0" })), false);
  const adjusted = rule({ points: "0.25", multiplier: "2", factor: "1.5" });
  assert.equal(competitionMetricHasAdjustment(adjusted), true);
  assert.deepEqual(competitionMetricReward(adjusted), { text: "0.75", exact: "3/4" });
  const html = render([adjusted]);
  assert.match(html, /Adjusted: × 2 × 1.5/);
  assert.match(html, /Effective: 0.75 points at daily goal/);
  assert.match(html, /Exact effective reward: 3\/4/);
  assert.equal(competitionMetricReward(rule({ points: "." })), null);
});

test("large decimal settings are never rounded through Number", () => {
  const value = "9007199254740993.125";
  const reward = competitionMetricReward(rule({ points: value }));
  assert.equal(reward?.exact, "72057594037927945/8");
  assert.ok(render([rule({ points: value })]).includes(`value="${value}"`));
});

test("validation reveals hidden metric controls and opens Advanced without hidden native-required traps", () => {
  const hidden = rule({ enabled: false, multiplier: "" });
  const html = render([hidden], { issues: [{ path: "metrics.0.multiplier", message: "Enter an explicit nonnegative decimal." }] });
  assert.match(html, /data-metric-id="calls-original"/);
  assert.match(html, /competition__metric-advanced" open=""/);
  assert.match(html, /aria-label="Calls multiplier"[^>]*aria-invalid="true"/);
  assert.match(html, /Enter an explicit nonnegative decimal/);
  assert.doesNotMatch(html, /\brequired=|\bpattern=/);
});

test("only supported native metrics offer daily-goal mode; custom definitions stay editable only in drafts", () => {
  const custom = rule({ id: "custom_original", kind: "CUSTOM", metricId: undefined, name: "Appointments", definition: "An agreed appointment.", mode: "UNIT" });
  const draft = render([custom]);
  assert.match(draft, /Appointments name/);
  assert.match(draft, /Appointments definition/);
  assert.match(draft, /Remove Appointments metric/);
  assert.doesNotMatch(draft, /value="DAILY_GOAL_PROGRESS"/);
  const active = render([custom], { active: true });
  assert.match(active, /An agreed appointment/);
  assert.doesNotMatch(active, /Appointments name|Appointments definition|Remove metric|Add custom count/);
  assert.match(active, /<button[^>]*disabled=""[^>]*>Add Calls/);
});

test("disabled editing retains settings, board-only rows and independently selected Pyramid state", () => {
  const html = render([rule({ enabled: false, showOnBoard: true, multiplier: "2" })], { disabled: true, pyramidBonusEnabled: true });
  assert.match(html, /<fieldset disabled=""/);
  assert.match(html, /value="050.00"/);
  assert.match(html, /Adjusted: × 2 × 1/);
  assert.match(html, /Not scored · rate retained/);
  assert.match(html, /data-metric-path="pyramidBonusEnabled" checked=""/);
});
