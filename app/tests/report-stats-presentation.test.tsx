import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildReportBenchmark } from "../src/august-mvp-shell/stats/rep-stats-panel";
import { buildReportStats, buildReportComparison, reportMonthPeriod, priorReportPeriod } from "../src/august-mvp-shell/stats/report-stats";
import { ReportStatsView, formatReportNumber } from "../src/august-mvp-shell/stats/report-stats-view";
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
function view({ data = rows, read = "available", month = "2026-10", goal = goalState(), input = calendar }: {
  data?: ActivityOfficialRow[]; read?: "available" | "checking" | "protected"; month?: string; goal?: OwnOfficialGoalReadState;
  input?: RepCapacityCalendarInput;
} = {}) {
  const period = reportMonthPeriod(month, now), previous = priorReportPeriod(period, now)!;
  const report = buildReportStats({ rows: data, repId, readState: { kind: read }, period, calendar: input, now,
    productionActivityTruthSlice: read === "available" });
  const prior = buildReportStats({ rows: data, repId, readState: { kind: read }, period: previous, calendar: input, now });
  const projection = computedRepStatsValue({ projectedFinish: 11, projectedGapOrSurplus: -29,
    workdays: { totalWorkdays: 22, elapsedWorkdays: 20, remainingWorkdaysIncludingToday: 3, limitation: "Synthetic confirmed calendar" } }, "Synthetic current-month projection");
  const benchmark = buildReportBenchmark({ report, state: goal, goal: adaptOwnOfficialGoal(goal).goal, projection, currentMonth: month === "2026-10" });
  return { report, benchmark, html: renderToStaticMarkup(createElement(ReportStatsView, {
    report, comparison: buildReportComparison(report, prior), benchmark, monthKey: month,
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

test("current report has no deferred panels, controls, instructions or hidden selected analyses", () => {
  const { html, report } = view();
  assert.doesNotMatch(html, /High \/ low activity|Selected production window|Comparison metric|Threshold|Comparison outcome|Next weekday outcome|Production metric|Interval start|Interval end/);
  assert.doesNotMatch(html, /report-analysis-|report-concentration-|Exploratory date population|Next weekday and selected interval|Choose a threshold|Choose an interval|Analysis control, not a goal/);
  assert.equal(report.analysis, undefined);
  assert.equal(report.concentration, undefined);
  assert.match(html, /Period comparisons/);
  assert.match(html, /First half \/ second half/);
  assert.match(html, /Prior-period change/);
  assert.match(html, /Median and best entered day/);
});

test("ordinary prior-period and half-month comparisons keep exact totals, windows and capacities", () => {
  const { report, html } = view();
  const prior = buildReportStats({ rows, repId, readState: { kind: "available" }, period: priorReportPeriod(report.period, now)!, calendar, now });
  const calls = buildReportComparison(report, prior).metrics.find((item) => item.field === "calls")!;
  assert.equal(calls.current.kind === "computed" && calls.current.value, 300);
  assert.equal(calls.prior.kind === "computed" && calls.prior.value, 150);
  assert.equal(calls.delta.kind === "computed" && calls.delta.value, 150);
  assert.equal(calls.percentChange.kind === "computed" && calls.percentChange.value, 100);
  assert.equal(prior.period.rangeLabel, "2026-09-01 to 2026-09-28");
  assert.deepEqual(report.halves.map((half) => half.totals.kind === "computed" && half.totals.value.calls), [300, 0]);
  assert.deepEqual(report.halves.map((half) => half.capacity.kind === "computed" && half.capacity.value.elapsedWorkdays), [11, 9]);
  assert.match(html, /Sep 1, 2026 to Sep 28, 2026/);
  assert.match(html, /Oct 1, 2026 to Oct 15, 2026/);
  assert.match(html, /Oct 16, 2026 to Oct 28, 2026/);
});

test("the shared personal report view ignores even a legacy deferred-analysis payload", () => {
  const { report, benchmark } = view();
  const legacy = buildReportStats({ rows, repId, readState: { kind: "available" }, period: report.period, calendar, now,
    analysis: { field: "calls", threshold: 150, outcome: "quotesPer100Calls" },
    concentration: { field: "soldAllstateItems", start: "2026-10-01", end: "2026-10-01" } });
  assert.equal(legacy.analysis?.kind, "computed");
  assert.equal(legacy.concentration?.value.kind === "computed" && legacy.concentration.value.value, 40);
  Object.defineProperties(legacy, {
    analysis: { get() { throw new Error("The current report must not consume deferred analysis"); } },
    concentration: { get() { throw new Error("The current report must not consume deferred concentration"); } },
  });
  const html = renderToStaticMarkup(createElement(ReportStatsView, {
    report: legacy, comparison: buildReportComparison(report, report), benchmark, monthKey: "2026-10",
  }));
  assert.doesNotMatch(html, /High \/ low activity|Selected production window|data-report-stat="concentration"/);
  assert.equal(ratio(html, "policyToQuote"), "40.0%");
});

test("display precision retains cents and uses half-away final rounding for signed changes", () => {
  assert.equal(formatReportNumber(10.025, "currency"), "$10.03");
  assert.equal(formatReportNumber(-10.025, "currency"), "-$10.03");
  assert.equal(formatReportNumber(1.25, "rate"), "1.3");
  assert.equal(formatReportNumber(-1.25, "rate"), "-1.3");
});

test("report dates stay readable across tables and source evidence while model dates stay ISO", () => {
  const { html, report } = view();
  assert.match(html.replace(/<[^>]*>/g, ""), /Oct 1, 2026 to Oct 4, 2026/);
  assert.match(html, /<time datetime="2026-10-01">Oct 1, 2026<\/time>/i);
  assert.match(html, /title="Oct 1, 2026: 100/);
  assert.match(html, /<span class="report-chart-date">1<\/span>/);
  assert.doesNotMatch(html.replace(/<[^>]*>/g, ""), /\b\d{4}-\d{2}-\d{2}\b/);
  assert.equal(report.period.rangeLabel, "2026-10-01 to 2026-10-28");
  assert.equal(report.rows[0].date, "2026-10-01");
});
