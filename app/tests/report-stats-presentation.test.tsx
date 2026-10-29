import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildReportBenchmark } from "../src/august-mvp-shell/stats/rep-stats-panel";
import { buildReportStats, buildReportComparison, reportMonthPeriod, priorReportPeriod } from "../src/august-mvp-shell/stats/report-stats";
import { defaultReportParameters, ReportStatsView, formatReportNumber, type ReportParameters } from "../src/august-mvp-shell/stats/report-stats-view";
import { computedRepStatsValue } from "../src/august-mvp-shell/stats/metrics";
import type { RepCapacityCalendarInput } from "../src/august-mvp-shell/stats/projection-calendar";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";
import { adaptOwnOfficialGoal, type OwnOfficialGoalReadState } from "../src/official-goals/own-goal-state";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";

const now = new Date("2026-10-28T17:00:00Z");
const repId = homeFixtureActivityRow.activityOwnerRep.repId;
const calendar: RepCapacityCalendarInput = { kind: "ready", months: [
  { monthKey: "2026-10", holidays: [], selections: [], availability: [] },
  { monthKey: "2026-09", holidays: [], selections: [], availability: [] },
  { monthKey: "2026-08", holidays: [], selections: [], availability: [] },
] };
function row(date: string, values: Partial<ActivityOfficialRow["values"]>): ActivityOfficialRow {
  return { ...homeFixtureActivityRow, id: "report-view-" + date, date, values: { ...homeFixtureActivityRow.values, ...values } };
}
const rows = [
  row("2026-10-01", { calls: 100, talkTimeMinutes: 60, policyQuotes: 8, soldPolicies: 3, soldAllstateItems: 4, soldNonAllstateItems: 1,
    soldAllstatePremium: 40.10, soldNonAllstatePremium: 10.05, totalHouseholdsSold: 2, bundledHouseholds: 1, financialServicesReferrals: 1 }),
  row("2026-10-02", { calls: 200, talkTimeMinutes: 120, policyQuotes: 12, soldPolicies: 5, soldAllstateItems: 6, soldNonAllstateItems: 1,
    soldAllstatePremium: 60.15, soldNonAllstatePremium: 20.05, totalHouseholdsSold: 3, bundledHouseholds: 1, financialServicesReferrals: 2 }),
  row("2026-09-01", { calls: 150, policyQuotes: 10, soldAllstateItems: 3, soldAllstatePremium: 70.50 }),
];
function goalState(target: number | null = 40, month = "2026-10"): OwnOfficialGoalReadState {
  return { kind: "available", key: month, scope: { userId: "user-fixture", agencyId: "agency-fixture", repId, date: "2026-10-28", month },
    ownGoal: { positionId: null, positionName: null, monthlyItems: target, monthlySource: "REP_OVERRIDE", daily: null } };
}
function view({ data = rows, read = "available", month = "2026-10", goal = goalState(), input = calendar, parameters = defaultReportParameters }: {
  data?: ActivityOfficialRow[]; read?: "available" | "checking" | "protected"; month?: string; goal?: OwnOfficialGoalReadState;
  input?: RepCapacityCalendarInput; parameters?: ReportParameters;
} = {}) {
  const period = reportMonthPeriod(month, now), previous = priorReportPeriod(period, now)!;
  const selection = parameters.threshold === "" ? undefined : { field: parameters.field, threshold: Number(parameters.threshold), outcome: parameters.outcome, nextWeekday: parameters.nextWeekday };
  const concentration = !parameters.concentrationStart || !parameters.concentrationEnd ? undefined : {
    field: parameters.concentrationField, start: parameters.concentrationStart, end: parameters.concentrationEnd,
  };
  const report = buildReportStats({ rows: data, repId, readState: { kind: read }, period, calendar: input, now,
    productionActivityTruthSlice: read === "available", analysis: selection, concentration });
  const prior = buildReportStats({ rows: data, repId, readState: { kind: read }, period: previous, calendar: input, now });
  const projection = computedRepStatsValue({ projectedFinish: 11, projectedGapOrSurplus: -29,
    workdays: { totalWorkdays: 22, elapsedWorkdays: 20, remainingWorkdaysIncludingToday: 3, limitation: "Synthetic confirmed calendar" } }, "Synthetic current-month projection");
  const benchmark = buildReportBenchmark({ report, state: goal, goal: adaptOwnOfficialGoal(goal).goal, projection, currentMonth: month === "2026-10" });
  return { report, benchmark, html: renderToStaticMarkup(createElement(ReportStatsView, {
    report, comparison: buildReportComparison(report, prior), benchmark, monthKey: month, parameters,
  })) };
}
function ratio(html: string, id: string): string {
  return html.match(new RegExp('data-report-stat="' + id + '"[\\s\\S]*?<dd>([^<]+)</dd>'))?.[1] ?? "NOT_FOUND";
}

test("full report renders all eight sections with informative pooled values rather than hidden tabs", () => {
  const { html } = view();
  assert.deepEqual([...html.matchAll(/data-report-section="([^"]+)"/g)].map((item) => item[1]),
    ["primary", "conversion", "talk", "household", "premium", "daily", "patterns", "evidence"]);
  assert.equal((html.match(/data-report-primary=/g) ?? []).length, 11);
  assert.equal(ratio(html, "policyToQuote"), "40.0%");
  assert.equal(ratio(html, "quotesPerTalkHour"), "6.7");
  assert.equal(ratio(html, "bundleRatio"), "40.0%");
  assert.equal(ratio(html, "totalPremium"), "$130.35");
  assert.equal(ratio(html, "premiumPer100Calls"), "$43.45");
  assert.equal(ratio(html, "allstatePremiumPerItem"), "$10.03");
  assert.match(html, /data-report-primary="calls"[\s\S]*?<strong>15\.0<\/strong>/);
  assert.match(html, /Median entered day/);
  assert.match(html, /150\.0/);
  assert.match(html, /Oct 1, 2026 to Oct 28, 2026/);
  assert.match(html, /Sep 1, 2026 to Sep 28, 2026/);
  assert.match(html, /Monthly SAI<\/h3><span>October 2026<\/span>/);
  assert.equal(view().report.period.rangeLabel, "2026-10-01 to 2026-10-28");
  assert.match(html, /This \/ day/);
  assert.match(html, /Prior \/ day/);
  assert.match(html, /data-weekly-metric="calls"[\s\S]*?<strong>300<\/strong><span class="report-week-average">150\.0 \/ day<\/span>/);
  assert.match(html, /Weekly breakdown · totals and scheduled-day averages/);
  assert.doesNotMatch(html, /aria-label="Stats view"|>Activity<\/button>|>Production<\/button>/);
});

test("successful empty Activity displays statistical zeros while zero-denominator ratios remain unavailable", () => {
  const { html, benchmark } = view({ data: [] });
  assert.match(html, /data-report-primary="calls"[\s\S]*?<strong>0\.0<\/strong>/);
  assert.equal(ratio(html, "policyToQuote"), "Unavailable");
  assert.equal(ratio(html, "totalPremium"), "$0.00");
  assert.equal(benchmark.actual.kind === "computed" && benchmark.actual.value, 0);
  assert.equal(benchmark.attainment.kind === "computed" && benchmark.attainment.value, 0);
  assert.equal(benchmark.remaining.kind === "computed" && benchmark.remaining.value, 40);
  assert.match(html, /No entered sample/);
  assert.match(html, /Unentered Activity contributes zero/);
});

test("failed and loading reads cannot masquerade as empty saved zeros", () => {
  for (const read of ["protected", "checking"] as const) {
    const { html, benchmark } = view({ data: [], read });
    const label = read === "checking" ? "Loading" : "Unavailable";
    assert.equal(ratio(html, "policyToQuote"), label);
    assert.equal(ratio(html, "totalPremium"), label);
    assert.match(html, new RegExp('data-report-primary="calls"[\\s\\S]*?<strong>' + label + '<\\/strong>'));
    assert.doesNotMatch(html, /data-report-chart/);
    assert.equal(benchmark.projection?.kind, "protected");
  }
});

test("calendar failure protects daily rates without hiding confirmed totals or independent ratios", () => {
  const { html } = view({ input: { kind: "unavailable" } });
  assert.match(html, /data-report-primary="calls"[\s\S]*?<strong>Unavailable<\/strong>[\s\S]*?<b>300<\/b>/);
  assert.equal(ratio(html, "policyToQuote"), "40.0%");
  assert.equal(ratio(html, "totalPremium"), "$130.35");
});

test("missing, configured zero and failed goals stay distinct and do not conceal actual SAI", () => {
  const missing = view({ goal: goalState(null) });
  const zero = view({ goal: goalState(0) });
  const failed = view({ goal: { kind: "unavailable", key: "failed" } });
  assert.equal(missing.benchmark.goal.kind, "protected");
  assert.equal(missing.benchmark.goal.label, "Not configured");
  assert.equal(zero.benchmark.goal.kind === "computed" && zero.benchmark.goal.value, 0);
  assert.equal(zero.benchmark.attainment.kind, "protected");
  assert.equal(failed.benchmark.goal.label, "Unavailable");
  for (const fixture of [missing, zero, failed]) assert.equal(fixture.benchmark.actual.kind === "computed" && fixture.benchmark.actual.value, 10);
});

test("historical benchmark uses the selected month's goal and omits current-month forecast", () => {
  const { html, benchmark } = view({ month: "2026-09", goal: goalState(80, "2026-09") });
  assert.equal(benchmark.goal.kind === "computed" && benchmark.goal.value, 80);
  assert.equal(benchmark.actual.kind === "computed" && benchmark.actual.value, 3);
  assert.equal(benchmark.projection, undefined);
  assert.doesNotMatch(html, /<dt>Projected finish<\/dt>/);
  assert.match(html, /Sep 1, 2026 to Sep 30, 2026/);
});

test("a stale goal from another month is unavailable rather than reused as the selected goal", () => {
  const { benchmark } = view({ goal: goalState(80, "2026-09") });
  assert.equal(benchmark.goal.kind, "protected");
  assert.equal(benchmark.goal.label, "Unavailable");
  assert.equal(benchmark.attainment.kind, "protected");
  assert.equal(benchmark.projection?.kind, "protected");
  assert.equal(benchmark.actual.kind === "computed" && benchmark.actual.value, 10);
});

test("exploratory controls start unset and selected analysis exposes samples plus manual concentration", () => {
  const initial = view();
  assert.match(initial.html, /Choose a threshold to compare activity groups/);
  assert.match(initial.html, /aria-label="Threshold"[^>]*value=""/);
  assert.match(initial.html, /Choose an interval to see its share/);
  const selected = view({ parameters: { ...defaultReportParameters, threshold: "150", concentrationStart: "2026-10-01", concentrationEnd: "2026-10-01" } });
  assert.equal(ratio(selected.html, "concentration"), "40.0%");
  assert.match(selected.html, /1 sampled dates/);
  assert.match(selected.html, /19 sampled dates/);
  assert.match(selected.html, /Analysis control, not a goal/);
});

test("display precision retains cents and uses half-away final rounding for signed changes", () => {
  assert.equal(formatReportNumber(10.025, "currency"), "$10.03");
  assert.equal(formatReportNumber(-10.025, "currency"), "-$10.03");
  assert.equal(formatReportNumber(1.25, "rate"), "1.3");
  assert.equal(formatReportNumber(-1.25, "rate"), "-1.3");
});

test("report dates stay readable across tables and source evidence while input/model dates stay ISO", () => {
  const parameters = { ...defaultReportParameters, threshold: "150", concentrationStart: "2026-10-01", concentrationEnd: "2026-10-02" };
  const { html, report } = view({ parameters });
  assert.match(html.replace(/<[^>]*>/g, ""), /Oct 1, 2026 to Oct 4, 2026/);
  assert.match(html, /<time datetime="2026-10-01">Oct 1, 2026<\/time>/i);
  assert.match(html, /title="Oct 1, 2026: 100/);
  assert.match(html, /<span class="report-chart-date">1<\/span>/);
  assert.match(html, /aria-label="Interval start"[^>]*value="2026-10-01"/);
  assert.match(html, /aria-label="Interval end"[^>]*value="2026-10-02"/);
  assert.doesNotMatch(html.replace(/<[^>]*>/g, ""), /\b\d{4}-\d{2}-\d{2}\b/);
  assert.equal(report.period.rangeLabel, "2026-10-01 to 2026-10-28");
  assert.equal(report.rows[0].date, "2026-10-01");
  assert.match(report.concentration?.inputs ?? "", /2026-10-01 to 2026-10-02/);
  assert.equal(report.concentration?.numerator, 10);
});
