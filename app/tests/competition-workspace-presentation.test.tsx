import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { competitionFromTemplate, freshCompetitionDefinition } from "../src/competition/competition-workspace-model";
import { CompetitionPointsDrawer } from "../src/competition/competition-points-drawer";
import type { CompetitionDetail } from "../src/competition/api";

test("fresh competition uses the current agency week without sharing mutable definitions", () => {
  const old = freshCompetitionDefinition("2026-11-01", ["rep-a"]);
  const next = freshCompetitionDefinition("2026-11-02", ["rep-b"]);
  assert.deepEqual([old.startDate, old.endDate], ["2026-10-26", "2026-11-01"]);
  assert.deepEqual([next.startDate, next.endDate], ["2026-11-02", "2026-11-08"]);
  next.metrics[0].enabled = true;
  assert.equal(old.metrics[0].enabled, false);
  assert.deepEqual(old.participantRepIds, ["rep-a"]);
});

test("template use copies only scoring configuration with fresh roster, window, name and custom identities", () => {
  const definition = freshCompetitionDefinition("2026-11-03", ["old-rep"]);
  definition.metrics[0] = { ...definition.metrics[0], enabled: true, showOnBoard: false, mode: "DAILY_GOAL_PROGRESS", points: "025.50", multiplier: "1.25", factor: ".8" };
  definition.metrics.push({ id: "old-custom", kind: "CUSTOM", name: "Contacts", definition: "Confirmed contact", enabled: true, showOnBoard: true,
    mode: "UNIT", points: "7.125", multiplier: "1", factor: "1" });
  const copy = { today: "2026-11-03", currentWeek: { startDate: "2026-11-02", endDate: "2026-11-08" }, eligibleReps: [{ id: "new-rep" }, { id: "another-rep" }],
    template: { name: "Preset name", settings: { metrics: definition.metrics, pyramidBonusEnabled: true }, scores: [100], participantRepIds: ["old-rep"] } };
  const original = JSON.stringify(copy);
  let calls = 0;
  const first = competitionFromTemplate(copy, () => `custom_fresh_${++calls}`);
  assert.equal(calls, 1);
  assert.equal(first.name, "");
  assert.deepEqual(first.participantRepIds, ["new-rep", "another-rep"]);
  assert.deepEqual(first.metrics[0], definition.metrics[0]);
  assert.equal(first.metrics.at(-1)?.id, "custom_fresh_1");
  assert.equal(first.pyramidBonusEnabled, true);
  assert.deepEqual(Object.keys(first).sort(), ["endDate", "metrics", "name", "participantRepIds", "pyramidBonusEnabled", "startDate"]);
  const second = competitionFromTemplate(copy, () => `custom_fresh_${++calls}`);
  assert.notEqual(second.metrics.at(-1)?.id, first.metrics.at(-1)?.id);
  first.metrics[0].points = "0";
  assert.equal(JSON.stringify(copy), original);
});

function pointsDetail(): CompetitionDetail {
  const definition = freshCompetitionDefinition("2026-11-03", ["rep-a"]);
  definition.name = "November contest";
  definition.metrics[0] = { ...definition.metrics[0], enabled: true, showOnBoard: false };
  definition.pyramidBonusEnabled = true;
  const score = { repId: "rep-a", displayName: "Avery", rank: 1, total: { numerator: "451", denominator: "3" }, metricTotals: { CALLS: 7 }, days: [
    { dateKey: "2026-11-03", contributions: [{ metricRuleId: "CALLS", name: "Calls", quantity: 7, mode: "UNIT" as const, points: "1", multiplier: "1", factor: "1", goal: null,
      contribution: { numerator: "1", denominator: "3" } }], bonusEligible: true, goalsHit: 1, bonus: { numerator: "150", denominator: "1" }, total: { numerator: "451", denominator: "3" } },
  ] };
  const board = { status: "COMPUTABLE" as const, rows: [score], issues: [], asOf: "2026-11-03T16:00:00Z", hasAcceptedInputs: true };
  return { summary: { id: "contest-a", name: definition.name, startDate: definition.startDate, endDate: definition.endDate, state: "ACTIVE", version: 1, definitionVersion: 1, cutoffAt: "2026-11-09T18:00:00Z", hasResult: false },
    definition, board, breakdown: score, goals: [], result: null, excludedParticipantRepIds: [], participants: [{ repId: "rep-a", displayName: "Avery" }] };
}

test("points disclosure includes hidden-board metric contributions, bonus, exact total and full context", () => {
  const html = renderToStaticMarkup(<CompetitionPointsDrawer name="Avery" detail={pointsDetail()} loading={false} error={null} onClose={() => {}} onRetry={() => {}} />);
  assert.match(html, /Points for Avery/);
  assert.match(html, /November contest/);
  assert.match(html, /Nov 2, 2026 to Nov 8, 2026/);
  assert.match(html, /Calls/);
  assert.match(html, /Exact: 1\/3/);
  assert.match(html, /451\/3/);
  assert.match(html, /Daily Pyramid bonus/);
  assert.match(html, /150/);
});

test("unavailable private detail does not expose cached quantities or an invented zero total", () => {
  const html = renderToStaticMarkup(<CompetitionPointsDrawer name="Avery" detail={null} loading={false} error={null} onClose={() => {}} onRetry={() => {}} />);
  assert.match(html, /Daily points detail is unavailable/);
  assert.doesNotMatch(html, /Total points|Points by metric|November contest/);
});
