import assert from "node:assert/strict";
import test from "node:test";
import type { CompetitionDefinition, CompetitionGoalSnapshot, CompetitionScoreInput, CompetitionScoreResult } from "../src/competition/domain";
import { compareExactPoints, exactFromDecimal, scoreCompetition } from "../src/competition/scoring";
import { exactPointsText, formatExactPoints, formatRankedPoints } from "../src/competition/format";
import { competitionMonths, validateCompetitionDefinition, validateCompetitionGoals } from "../src/competition/validation";

function definition(overrides: Partial<CompetitionDefinition> = {}): CompetitionDefinition {
  return { name: "October sprint", startDate: "2026-10-30", endDate: "2026-10-30", participantRepIds: ["a"],
    metrics: [{ id: "calls", kind: "STANDARD", metricId: "CALLS", name: "Calls", definition: "", mode: "UNIT",
      points: "0.25", multiplier: "1", factor: "1", enabled: true, showOnBoard: true }],
    pyramidBonusEnabled: false, ...overrides };
}
function goals(repId = "a", calls = 100, monthKey = "2026-10"): CompetitionGoalSnapshot {
  return { repId, monthKey, targets: { CALLS: calls, TALK_TIME_MINUTES: 60, POLICY_QUOTES: 5, SOLD_POLICIES: 2 }, provenance: "fixture official override v3" };
}
function input(overrides: Partial<CompetitionScoreInput> = {}): CompetitionScoreInput {
  return { definition: definition(), participants: [{ repId: "a", displayName: "Rep A" }], goals: [], days: [],
    inputComplete: true, throughDate: "2026-10-30", ...overrides };
}
function computed(result: CompetitionScoreResult) {
  assert.equal(result.status, "COMPUTABLE", result.status === "NOT_COMPUTABLE" ? result.issues.join("; ") : "");
  if (result.status !== "COMPUTABLE") throw new Error("Expected computable fixture.");
  return result;
}
function quantity(calls: number, repId = "a", dateKey = "2026-10-30") {
  return { repId, dateKey, quantities: { CALLS: calls }, customCounts: {}, bonusEligible: true };
}

test("unit decimal points and both explicit factors are exact", () => {
  const config = definition(); config.metrics[0] = { ...config.metrics[0], multiplier: "2", factor: "1.5" };
  const result = computed(scoreCompetition(input({ definition: config, days: [quantity(12)] })));
  assert.deepEqual(result.standings[0].total, { numerator: "9", denominator: "1" });
});

test("equal role-goal progress earns equal points despite different call targets", () => {
  const config = definition({ participantRepIds: ["a", "b"] });
  config.metrics[0] = { ...config.metrics[0], mode: "DAILY_GOAL_PROGRESS", points: "50" };
  const result = computed(scoreCompetition(input({ definition: config,
    participants: [{ repId: "a", displayName: "A" }, { repId: "b", displayName: "B" }],
    goals: [goals("a", 100), goals("b", 250)], days: [quantity(100), quantity(250, "b")] })));
  assert.deepEqual(result.standings.map((row) => [row.rank, exactPointsText(row.total)]), [[1, "50"], [1, "50"]]);
});

test("goal progress is uncapped and sums daily contributions", () => {
  const config = definition({ endDate: "2026-10-31" }); config.metrics[0] = { ...config.metrics[0], mode: "DAILY_GOAL_PROGRESS", points: "50" };
  const result = computed(scoreCompetition(input({ definition: config, goals: [goals()], throughDate: "2026-10-31",
    days: [quantity(150), quantity(50, "a", "2026-10-31")] })));
  assert.equal(exactPointsText(result.standings[0].total), "100");
  assert.deepEqual(result.privateScores[0].days.map((day) => exactPointsText(day.total)), ["75", "25"]);
});

test("cross-month scoring uses each preserved month target", () => {
  const config = definition({ endDate: "2026-11-01" }); config.metrics[0] = { ...config.metrics[0], mode: "DAILY_GOAL_PROGRESS", points: "50" };
  const result = computed(scoreCompetition(input({ definition: config, goals: [goals(), goals("a", 120, "2026-11")],
    throughDate: "2026-11-01", days: [quantity(100), quantity(120, "a", "2026-11-01")] })));
  assert.equal(exactPointsText(result.standings[0].total), "100");
  assert.deepEqual(competitionMonths("2026-10-30", "2027-01-01"), ["2026-10", "2026-11", "2026-12", "2027-01"]);
});

test("mathematically equal fractions tie, nearby unequal value ranks third", () => {
  const config = definition({ participantRepIds: ["a", "b", "c"] });
  config.metrics[0] = { ...config.metrics[0], mode: "DAILY_GOAL_PROGRESS", points: "1" };
  const result = computed(scoreCompetition(input({ definition: config,
    participants: ["a", "b", "c"].map((repId) => ({ repId, displayName: repId })),
    goals: [goals("a", 3), goals("b", 6), goals("c", 1000000)],
    days: [quantity(1), quantity(2, "b"), quantity(333333, "c")] })));
  assert.deepEqual(result.standings.map((row) => [row.rank, exactPointsText(row.total)]), [[1, "1/3"], [1, "1/3"], [3, "333333/1000000"]]);
  const display = formatRankedPoints(result.standings);
  assert.equal(display.a.text, "1/3"); assert.equal(display.b.text, "1/3"); assert.equal(display.c.text, "333333/1000000");
});

test("10, 10, 9 rank 1, 1, 3 with no secondary policy or name criteria", () => {
  const config = definition({ participantRepIds: ["z", "a", "b"] }); config.metrics[0].points = "1";
  const result = computed(scoreCompetition(input({ definition: config,
    participants: ["z", "a", "b"].map((repId) => ({ repId, displayName: repId })),
    days: [quantity(10, "z"), quantity(10, "a"), quantity(9, "b")] })));
  assert.deepEqual(result.standings.map((row) => [row.repId, row.rank]), [["z", 1], ["a", 1], ["b", 3]]);
});

for (const [hitCount, expected] of [0, 150, 200, 250, 300].entries()) test(`daily ${hitCount}-goal bonus is one lookup amount`, () => {
  const config = definition({ metrics: [], pyramidBonusEnabled: true });
  const metricKeys = ["CALLS", "TALK_TIME_MINUTES", "POLICY_QUOTES", "SOLD_POLICIES"] as const;
  const quantities = Object.fromEntries(metricKeys.map((metric, index) => [metric, index < hitCount ? 1 : 0]));
  const result = computed(scoreCompetition(input({ definition: config,
    goals: [{ ...goals(), targets: { CALLS: 1, TALK_TIME_MINUTES: 1, POLICY_QUOTES: 1, SOLD_POLICIES: 1 } }],
    days: [{ repId: "a", dateKey: "2026-10-30", quantities, customCounts: {}, bonusEligible: true }] })));
  assert.equal(exactPointsText(result.standings[0].total), String(expected));
  assert.equal(result.privateScores[0].days[0].goalsHit, hitCount);
});

test("disabled direct policy points can still qualify for the four-goal bonus", () => {
  const config = definition({ pyramidBonusEnabled: true }); config.metrics[0].points = "0";
  const result = computed(scoreCompetition(input({ definition: config, goals: [goals()],
    days: [{ ...quantity(0), quantities: { SOLD_POLICIES: 2 } }] })));
  assert.equal(exactPointsText(result.standings[0].total), "150");
});

test("worked weekend/holiday or OOO facts score direct points without an ineligible bonus", () => {
  const config = definition({ startDate: "2026-10-31", endDate: "2026-10-31", pyramidBonusEnabled: true });
  const result = computed(scoreCompetition(input({ definition: config, goals: [goals()], throughDate: "2026-10-31",
    days: [{ ...quantity(100, "a", "2026-10-31"), bonusEligible: false }] })));
  assert.equal(exactPointsText(result.standings[0].total), "25");
  assert.equal(result.privateScores[0].days[0].goalsHit, 0);
});

test("partial availability does not scale a frozen goal or points", () => {
  const config = definition({ pyramidBonusEnabled: true });
  config.metrics[0] = { ...config.metrics[0], mode: "DAILY_GOAL_PROGRESS", points: "50" };
  const result = computed(scoreCompetition(input({ definition: config, goals: [goals()], days: [quantity(50)] })));
  assert.equal(exactPointsText(result.standings[0].total), "25");
});

test("custom-only counts score without fabricated standard Activity", () => {
  const config = definition({ metrics: [{ id: "appointments_v1", kind: "CUSTOM", name: "Appointments", definition: "Appointments set",
    mode: "UNIT", points: "8", multiplier: "1", factor: "1", enabled: true, showOnBoard: false }] });
  const result = computed(scoreCompetition(input({ definition: config,
    days: [{ repId: "a", dateKey: "2026-10-30", quantities: {}, customCounts: { appointments_v1: 3 }, bonusEligible: false }] })));
  assert.equal(exactPointsText(result.standings[0].total), "24");
  assert.deepEqual(result.standings[0].metricTotals, {});
  assert.equal(result.privateScores[0].metricTotals.appointments_v1, 3);
  assert.equal(result.privateScores[0].days[0].contributions[0].quantity, 3);
});

test("hiding a board column never removes its scoring contribution", () => {
  const config = definition(); config.metrics[0].showOnBoard = false;
  const result = computed(scoreCompetition(input({ definition: config, days: [quantity(100)] })));
  assert.equal(exactPointsText(result.standings[0].total), "25");
  assert.deepEqual(result.standings[0].metricTotals, {});
  assert.equal("days" in result.standings[0], false);
});

test("complete empty authoritative quantities score zero, failed reads do not", () => {
  assert.equal(exactPointsText(computed(scoreCompetition(input())).standings[0].total), "0");
  assert.equal(scoreCompetition(input({ inputComplete: false })).status, "NOT_COMPUTABLE");
});

test("zero, missing and duplicate frozen goal contexts cannot create official scores", () => {
  const config = definition({ pyramidBonusEnabled: true });
  for (const frozen of [[], [goals("a", 0)], [goals(), goals()]])
    assert.equal(scoreCompetition(input({ definition: config, goals: frozen, days: [quantity(0)] })).status, "NOT_COMPUTABLE");
});

test("bonus-enabled empty dates still require authoritative eligibility coverage", () => {
  assert.equal(scoreCompetition(input({ definition: definition({ pyramidBonusEnabled: true }), goals: [goals()] })).status, "NOT_COMPUTABLE");
});

test("future required month goals are validated before activation", () => {
  const config = definition({ endDate: "2026-11-01", pyramidBonusEnabled: true });
  assert.ok(validateCompetitionGoals(config, [goals()]).some((issue) => issue.path === "a.2026-11"));
});

test("exact positive goals are required even for disabled direct bonus metrics", () => {
  const config = definition({ pyramidBonusEnabled: true });
  const invalid = goals(); invalid.targets.SOLD_POLICIES = 0;
  assert.ok(validateCompetitionGoals(config, [invalid]).some((issue) => issue.path.endsWith("SOLD_POLICIES")));
});

test("new future entrants can be excluded by authoritative server filtering without erasing frozen definitions", () => {
  const config = definition({ participantRepIds: ["a", "b"] });
  const result = computed(scoreCompetition(input({ definition: config, days: [quantity(4)] })));
  assert.equal(result.standings.length, 1);
  assert.deepEqual(config.participantRepIds, ["a", "b"]);
});

test("an upcoming contest never accepts future Activity facts", () => {
  const config = definition({ startDate: "2026-11-01", endDate: "2026-11-01" });
  const result = computed(scoreCompetition(input({ definition: config })));
  assert.equal(exactPointsText(result.standings[0].total), "0");
  assert.equal(scoreCompetition(input({ definition: config, days: [quantity(4, "a", "2026-11-01")] })).status, "NOT_COMPUTABLE");
});

test("negative/fractional counts, unknown definitions, duplicate rows and foreign rep facts fail closed", () => {
  for (const days of [[quantity(-1)], [quantity(1.5)], [quantity(Number.MAX_SAFE_INTEGER + 1)],
    [quantity(1), quantity(1)], [quantity(1, "foreign")], [{ ...quantity(1), customCounts: { unknown: 1 } }]])
    assert.equal(scoreCompetition(input({ days })).status, "NOT_COMPUTABLE");
});

test("unsupported premiums, custom goal weighting and implicit factors are rejected", () => {
  const premium = definition(); premium.metrics[0].metricId = "SOLD_ALLSTATE_PREMIUM" as never;
  const custom = definition(); custom.metrics[0] = { ...custom.metrics[0], kind: "CUSTOM", metricId: undefined,
    definition: "Appointments", mode: "DAILY_GOAL_PROGRESS" };
  const factor = definition(); factor.metrics[0].factor = "";
  for (const config of [premium, custom, factor]) assert.ok(validateCompetitionDefinition(config).length > 0);
});

test("duplicate native scoring lanes cannot double count a metric", () => {
  const config = definition(); config.metrics.push({ ...config.metrics[0], id: "second_calls" });
  assert.ok(validateCompetitionDefinition(config).length > 0);
});

test("formatting is exact for finite short values and visibly approximate for repeated decimals", () => {
  assert.deepEqual(formatExactPoints(exactFromDecimal("0.25")), { text: "0.25", exact: "1/4", approximate: false });
  assert.deepEqual(formatExactPoints({ numerator: "1", denominator: "3" }), { text: "≈ 0.33", exact: "1/3", approximate: true });
  assert.equal(compareExactPoints({ numerator: "1", denominator: "3" }, { numerator: "2", denominator: "6" }), 0);
  assert.equal(compareExactPoints({ numerator: "1", denominator: "3" }, { numerator: "333333", denominator: "1000000" }), 1);
});

test("compact exact and approximate labels that look equal expose unequal fractions inline", () => {
  const display = formatRankedPoints([{ repId: "exact", total: exactFromDecimal("0.33") },
    { repId: "repeating", total: { numerator: "1", denominator: "3" } }]);
  assert.equal(display.exact.text, "33/100"); assert.equal(display.repeating.text, "1/3");
});

test("large exact decimal configuration is not rounded through Number", () => {
  const config = definition(); config.metrics[0].points = "9007199254740993.01";
  const result = computed(scoreCompetition(input({ definition: config, days: [quantity(1)] })));
  assert.deepEqual(result.standings[0].total, { numerator: "900719925474099301", denominator: "100" });
});

test("malformed frozen targets and array-shaped fact maps fail closed", () => {
  const config = definition({ pyramidBonusEnabled: true });
  assert.equal(scoreCompetition(input({ definition: config, goals: [{ ...goals(), targets: undefined as never }],
    days: [quantity(0)] })).status, "NOT_COMPUTABLE");
  assert.equal(scoreCompetition(input({ days: [{ ...quantity(0), quantities: [] as never }] })).status, "NOT_COMPUTABLE");
  assert.equal(scoreCompetition(input({ participants: [{ repId: "a", displayName: " " }] })).status, "NOT_COMPUTABLE");
});

test("a valid opaque rep identity cannot mutate the formatted-points result prototype", () => {
  const display = formatRankedPoints([{ repId: "__proto__", total: exactFromDecimal("1") }]);
  assert.equal(Object.getPrototypeOf(display), null);
  assert.equal(display.__proto__.text, "1");
});


test("whole-period role-weighted revision fixture preserves quantities and produces an exact shared tie",()=>{
  const original=definition({startDate:"2026-10-26",endDate:"2026-10-27",participantRepIds:["a","b"],metrics:[
    {id:"calls",kind:"STANDARD",metricId:"CALLS",name:"Calls",definition:"",mode:"DAILY_GOAL_PROGRESS",points:"50",multiplier:"1",factor:"1",enabled:true,showOnBoard:true},
    {id:"quotes",kind:"STANDARD",metricId:"POLICY_QUOTES",name:"Quotes",definition:"",mode:"UNIT",points:"8",multiplier:"1",factor:"1",enabled:true,showOnBoard:true},
    {id:"contacts",kind:"CUSTOM",name:"Contacts",definition:"Contacts reached",mode:"UNIT",points:"3",multiplier:"1",factor:"1",enabled:true,showOnBoard:true}]});
  const days=[{repId:"a",dateKey:"2026-10-26",quantities:{CALLS:100,POLICY_QUOTES:2},customCounts:{contacts:3}},
    {repId:"b",dateKey:"2026-10-26",quantities:{CALLS:250,POLICY_QUOTES:2},customCounts:{contacts:5}},
    {repId:"a",dateKey:"2026-10-27",quantities:{CALLS:50,POLICY_QUOTES:1},customCounts:{contacts:1}},
    {repId:"b",dateKey:"2026-10-27",quantities:{CALLS:125,POLICY_QUOTES:1},customCounts:{contacts:1}}];
  const baseline=JSON.stringify(days),base=input({definition:original,participants:[{repId:"a",displayName:"A"},{repId:"b",displayName:"B"}],goals:[goals("a",100),goals("b",250)],days,throughDate:"2026-10-27"});
  const totals=(config:CompetitionDefinition)=>computed(scoreCompetition({...base,definition:config}));
  assert.deepEqual(Object.fromEntries(totals(original).standings.map(r=>[r.repId,exactPointsText(r.total)])),{b:"117",a:"111"});
  const revised={...original,metrics:original.metrics.map(m=>m.id==="calls"?{...m,points:"100"}:m.id==="quotes"?{...m,points:"16"}:{...m,enabled:false})};
  const tied=totals(revised);assert.deepEqual(tied.standings.map(r=>[exactPointsText(r.total),r.rank]),[["198",1],["198",1]]);
  const restored={...revised,metrics:revised.metrics.map(m=>m.id==="contacts"?{...m,enabled:true}:m)};
  assert.deepEqual(Object.fromEntries(totals(restored).standings.map(r=>[r.repId,exactPointsText(r.total)])),{b:"216",a:"210"});assert.equal(JSON.stringify(days),baseline);
});
