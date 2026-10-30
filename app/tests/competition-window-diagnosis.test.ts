import assert from "node:assert/strict";
import test from "node:test";
import type { CompetitionDefinition } from "../src/competition/domain";
import { exactPointsText } from "../src/competition/format";
import { scoreCompetition } from "../src/competition/scoring";
import {
  materializeCompetition,
  type CompetitionActivation,
  type CompetitionBaseline,
  type JournalFact,
} from "../src/server/competition/control";

// B088's inclusive contest window and consistently captured existing inputs apply
// independently of the Rep's other monthly Activity. These are synthetic facts.
const definition: CompetitionDefinition = {
  name: "Synthetic one-day window",
  startDate: "2026-10-30",
  endDate: "2026-10-30",
  participantRepIds: ["rep-a", "rep-b"],
  pyramidBonusEnabled: false,
  metrics: (["CALLS", "TALK_TIME_MINUTES", "POLICY_QUOTES", "SOLD_ALLSTATE_ITEMS", "SOLD_NON_ALLSTATE_ITEMS"] as const)
    .map((metricId) => ({ id: metricId, kind: "STANDARD", metricId, name: metricId, definition: "",
      mode: "UNIT", points: "01", multiplier: "1", factor: "1", enabled: true, showOnBoard: true })),
};
const time = (value: string) => ({ seconds: Math.floor(Date.parse(value) / 1000), nanoseconds: 0 });
const activation: CompetitionActivation = {
  participants: [{ repId: "rep-a", displayName: "Synthetic A" }, { repId: "rep-b", displayName: "Synthetic B" }],
  goals: definition.participantRepIds.map((repId) => ({ repId, monthKey: "2026-10", provenance: "Synthetic unit-only context",
    targets: { CALLS: null, TALK_TIME_MINUTES: null, POLICY_QUOTES: null, SOLD_POLICIES: null } })),
  baselineReadTime: time("2026-10-30T19:22:00Z"),
  holidays: {},
};
const baselines = (activity: CompetitionBaseline["activity"] = {}): CompetitionBaseline[] =>
  activation.participants.map((rep) => ({ ...rep, hireDate: "2026-01-01", eligible: true,
    activity: rep.repId === "rep-a" ? activity : {}, availability: {} }));
function native(dateKey: string, calls: number, acceptedAt = "2026-10-30T19:23:00Z"): JournalFact {
  return { kind: "ACTIVITY", repId: "rep-a", dateKey, entityKey: `synthetic/rep-a/${dateKey}`,
    sourceVersion: 1, value: { values: { calls } }, acceptedAt: time(acceptedAt) };
}
function compute(events: JournalFact[], baseline = baselines()) {
  const state = materializeCompetition(definition, activation, baseline, events,
    time("2026-10-30T20:00:00Z"), "2026-10-30", "synthetic-contest");
  const score = scoreCompetition({ definition, participants: state.participants, goals: activation.goals,
    days: state.days, throughDate: "2026-10-30", inputComplete: true });
  assert.equal(score.status, "COMPUTABLE");
  if (score.status !== "COMPUTABLE") throw new Error("Synthetic score must be computable.");
  return { state, score };
}

test("a one-day competition remains an honest empty zero despite 100 calls on the preceding date", () => {
  const { state, score } = compute([native("2026-10-29", 100)]);
  assert.equal(state.hasAcceptedInputs, false);
  assert.deepEqual(state.days.map((day) => day.dateKey), ["2026-10-30", "2026-10-30"]);
  assert.deepEqual(score.standings.map((rep) => [rep.repId, exactPointsText(rep.total), rep.rank]),
    [["rep-a", "0", 1], ["rep-b", "0", 1]]);
  assert.equal(score.standings[0].metricTotals.CALLS, 0);
});

test("accepted calls on that competition date produce points without changing its missing unit-only goals", () => {
  const day = native("2026-10-30", 100);
  const { state, score } = compute([native("2026-10-29", 100), day, structuredClone(day)]);
  assert.equal(state.hasAcceptedInputs, true);
  assert.deepEqual(score.standings.map((rep) => [rep.repId, exactPointsText(rep.total), rep.rank]),
    [["rep-a", "100", 1], ["rep-b", "0", 2]]);
  assert.equal(score.standings[0].metricTotals.CALLS, 100);
  assert.equal(score.privateScores[0].days[0].contributions[0].goal, null);
});

test("an existing in-window baseline counts once while an already-captured journal version is ignored", () => {
  const { state, score } = compute([native("2026-10-30", 100, "2026-10-30T19:22:00Z")],
    baselines({ "2026-10-29": { calls: 100 }, "2026-10-30": { calls: 100 } }));
  assert.equal(state.hasAcceptedInputs, true);
  assert.equal(exactPointsText(score.standings[0].total), "100");
  assert.equal(score.standings[0].metricTotals.CALLS, 100);
});
