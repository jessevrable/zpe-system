import assert from "node:assert/strict";
import test from "node:test";
import { buildReportComparison, buildReportStats, priorReportPeriod, reportMonthPeriod,
  type ReportAnalysisSelection, type ReportStats } from "../src/august-mvp-shell/stats/report-stats";
import type { ActivityOfficialRow, ActivityRowValues } from "../src/august-mvp-shell/activity/types";
import type { RepCapacityCalendarInput } from "../src/august-mvp-shell/stats/projection-calendar";
import type { RepStatsPeriod, RepStatsValue } from "../src/august-mvp-shell/stats/types";
import { getDateKey } from "../src/august-mvp-shell/stats/periods";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";

const now = new Date("2026-10-14T17:00:00Z");
const repId = homeFixtureActivityRow.activityOwnerRep.repId;
const month = { monthKey: "2026-10", holidays: [], selections: [], availability: [] };
const calendar: RepCapacityCalendarInput = { kind: "ready", months: [month,
  { ...month, monthKey: "2026-09" }, { ...month, monthKey: "2026-08" }] };
const zeros: ActivityRowValues = { calls:0, talkTimeMinutes:0, policyQuotes:0, soldPolicies:0,
  soldAllstateItems:0, soldNonAllstateItems:0, soldAllstatePremium:0, soldNonAllstatePremium:0,
  totalHouseholdsSold:0, bundledHouseholds:0, financialServicesReferrals:0 };
function row(date:string, values:Partial<ActivityRowValues>, id="row-"+date):ActivityOfficialRow {
  return { ...homeFixtureActivityRow, id, date, values:{...zeros,...values},
    detailCompletion:{soldAllstatePremiumProvided:false,soldNonAllstatePremiumProvided:false,householdDetailProvided:false} };
}
function period(first:string,last:string):RepStatsPeriod {
  const from=(key:string)=>{const [y,m,d]=key.split("-").map(Number);return new Date(y,m-1,d);};
  return {kind:"month",key:first.slice(0,7),label:"Synthetic period",rangeLabel:first+" to "+last,startsAt:from(first),endsAt:from(last)};
}
function report(rows:ActivityOfficialRow[]=[], extra:Partial<Parameters<typeof buildReportStats>[0]>={}):ReportStats {
  return buildReportStats({rows,repId,readState:{kind:"available"},period:reportMonthPeriod("2026-10",now),
    calendar,now,productionActivityTruthSlice:true,...extra});
}
function number(value:RepStatsValue<number>):number {
  assert.equal(value.kind,"computed",value.detail);
  return value.value;
}
function approx(actual:number,expected:number){assert.ok(Math.abs(actual-expected)<1e-10,`${actual} != ${expected}`);}
function stat(data:ReportStats,id:string){const result=data.sections.flatMap((section)=>section.stats).find((item)=>item.id===id);assert.ok(result,id);return result;}
function primary(data:ReportStats,field:keyof ActivityRowValues){return data.primary.find((item)=>item.field===field)!;}

test("all report relationship families use pooled, distinct existing inputs and correct units",()=>{
  const data=report([row("2026-10-05",{calls:100,talkTimeMinutes:60,policyQuotes:1,soldPolicies:1,totalHouseholdsSold:1,
    bundledHouseholds:1,soldAllstateItems:2,soldNonAllstateItems:1,soldAllstatePremium:100.25,soldNonAllstatePremium:50.05,financialServicesReferrals:1}),
    row("2026-10-06",{calls:200,talkTimeMinutes:120,policyQuotes:9,soldPolicies:3,totalHouseholdsSold:2,
      bundledHouseholds:1,soldAllstateItems:4,soldNonAllstateItems:1,soldAllstatePremium:1500.50,soldNonAllstatePremium:150,financialServicesReferrals:2})]);
  const C=300,M=180,Q=10,P=4,H=3,B=2,AI=6,NI=2,AP=1600.75,NP=200.05,I=8,R=1800.8,F=3;
  const expected:Record<string,number>={policyToQuote:100*P/Q,quotesPer100Calls:100*Q/C,callsPerHousehold:C/H,
    quotesPerHousehold:Q/H,policiesPer100Calls:100*P/C,householdsPer100Calls:100*H/C,itemsPerQuote:I/Q,callsPerQuote:C/Q,callsPerPolicy:C/P,
    quotesPerTalkHour:Q/(M/60),policiesPerTalkHour:P/(M/60),householdsPerTalkHour:H/(M/60),callsPerTalkHour:C/(M/60),itemsPerTalkHour:I/(M/60),
    premiumPerTalkHour:R/(M/60),minutesPerPolicy:M/P,minutesPerQuote:M/Q,minutesPerHousehold:M/H,talkPerCall:M/C,
    bundleRatio:100*B/H,policiesPerHousehold:P/H,itemsPerHousehold:I/H,premiumPerHousehold:R/H,allstateItemsPerHousehold:AI/H,
    nonAllstateItemsPerHousehold:NI/H,referralsPerHousehold:F/H,referralsPer100Calls:100*F/C,totalPremium:R,premiumPerPolicy:R/P,
    premiumPerQuote:R/Q,allstatePremiumShare:100*AP/R,allstatePremiumPerItem:AP/AI,nonAllstatePremiumPerItem:NP/NI,premiumPer100Calls:100*R/C,saiShare:100*AI/I};
  for(const [id,value] of Object.entries(expected))approx(number(stat(data,id).value),value);
  assert.equal(data.sections.reduce((count,section)=>count+section.stats.length,0),35);
  assert.equal(stat(data,"premiumPer100Calls").format,"currency");
  assert.equal(stat(data,"policyToQuote").format,"percent");
  assert.match(stat(data,"policyToQuote").formula,/not matched-customer probability/);
  assert.equal(number(primary(data,"financialServicesReferrals").total),3);
});

test("policy-to-quote pools sums instead of daily percentages and may exceed 100%",()=>{
  const pooled=report([row("2026-10-05",{policyQuotes:1,soldPolicies:1}),row("2026-10-06",{policyQuotes:9,soldPolicies:1})]);
  assert.equal(number(stat(pooled,"policyToQuote").value),20);
  assert.notEqual(number(stat(pooled,"policyToQuote").value),(100+100/9)/2);
  assert.equal(number(stat(report([row("2026-10-05",{policyQuotes:2,soldPolicies:3})]),"policyToQuote").value),150);
});

test("successful empty reads yield statistical zero with read-context provenance, never an entered sample",()=>{
  const data=report();
  assert.equal(number(primary(data,"calls").total),0);
  assert.equal(number(primary(data,"calls").average),0);
  assert.equal(data.totals.productionActivityTruthSlice,true);
  assert.equal(data.rows.length,0);
  assert.equal(data.coverage.enteredDates,0);
  assert.match(data.coverage.detail,/statistical zero/);
  assert.equal(primary(data,"calls").median.kind,"protected");
  assert.equal(primary(data,"calls").best.value.kind,"protected");
  assert.equal(stat(data,"policyToQuote").value.kind,"protected");
  assert.equal(data.daily.length,14);
  assert.ok(data.daily.every((day)=>!day.entered));
  assert.equal(report([], {productionActivityTruthSlice:false}).totals.productionActivityTruthSlice,false);
});

for(const kind of ["checking","protected"] as const)test(kind+" Activity stays protected even with previously present rows",()=>{
  const data=report([row("2026-10-05",{calls:500})],{readState:{kind}});
  assert.equal(data.totals.kind,"protected");
  assert.equal(primary(data,"calls").average.kind,"protected");
  assert.equal(stat(data,"quotesPer100Calls").value.kind,"protected");
  assert.equal(data.daily.length,0);
  assert.equal(data.coverage.enteredDates,undefined);
  assert.doesNotMatch(data.coverage.label,/0\//);
});

test("no own Rep cannot turn a successful but unscoped read into zero",()=>{
  assert.equal(report([], {repId:undefined}).totals.kind,"protected");
});

test("zero-only retained rows do not become entered days or median samples",()=>{
  const data=report([row("2026-10-05",{policyQuotes:1,calls:0}),row("2026-10-06",{calls:10}),
    row("2026-10-07",{calls:20}),row("2026-10-08",{})],{period:period("2026-10-05","2026-10-08")});
  assert.equal(number(primary(data,"calls").total),30);
  assert.equal(number(primary(data,"calls").average),7.5);
  assert.equal(number(primary(data,"calls").median),10);
  assert.equal(data.coverage.label,"3/4 scheduled dates entered");
  assert.equal(data.rows.length,3);
  assert.equal(data.daily.find((day)=>day.date==="2026-10-08")!.entered,false);
});

test("median even sample and tied best dates are metric-specific and accessible",()=>{
  const data=report([row("2026-10-05",{calls:1,policyQuotes:5}),row("2026-10-06",{calls:3,policyQuotes:0}),
    row("2026-10-07",{calls:3,policyQuotes:2}),row("2026-10-08",{calls:7,policyQuotes:5})]);
  assert.equal(number(primary(data,"calls").median),3);
  assert.equal(number(primary(data,"policyQuotes").median),3.5);
  assert.deepEqual(primary(data,"policyQuotes").best.dates,["2026-10-05","2026-10-08"]);
  assert.deepEqual(primary(data,"calls").best.dates,["2026-10-08"]);
});

test("two-hour, missing, OOO and added half-weekend produce 3.75 day equivalents",()=>{
  const input:RepCapacityCalendarInput={kind:"ready",months:[{...month,selections:[{dateKey:"2026-10-10",selected:true}],
    availability:[{dateKey:"2026-10-07",workingHours:2,standardHours:8},{dateKey:"2026-10-09",workingHours:0,standardHours:8},
      {dateKey:"2026-10-10",workingHours:4,standardHours:8}]}]};
  const data=report([row("2026-10-05",{calls:100}),row("2026-10-06",{calls:100}),row("2026-10-10",{calls:100})],
    {calendar:input,period:period("2026-10-05","2026-10-10")});
  assert.equal(data.capacity.kind,"computed");
  if(data.capacity.kind==="computed")assert.equal(data.capacity.value.elapsedWorkdays,3.75);
  assert.equal(number(primary(data,"calls").average),80);
  assert.equal(data.coverage.eligibleDates,5);
  assert.equal(data.daily.find((day)=>day.date==="2026-10-07")!.weight,.25);
  assert.equal(data.daily.find((day)=>day.date==="2026-10-09")!.weight,0);
});

test("worked holidays, weekends and OOO count in actuals independently of eligible calendar",()=>{
  const input:RepCapacityCalendarInput={kind:"ready",months:[{...month,holidays:[{dateKey:"2026-10-05"}],
    availability:[{dateKey:"2026-10-06",workingHours:0,standardHours:8}]}]};
  const data=report([row("2026-10-03",{calls:10}),row("2026-10-05",{calls:20}),row("2026-10-06",{calls:30})],
    {calendar:input,period:period("2026-10-03","2026-10-06")});
  assert.equal(number(primary(data,"calls").total),60);
  assert.equal(primary(data,"calls").average.kind,"protected");
  assert.equal(data.coverage.enteredDates,3);
  assert.equal(data.coverage.enteredEligibleDates,0);
});

test("unavailable or incomplete-range calendar protects capacity-dependent results only",()=>{
  const rows=[row("2026-09-30",{calls:10,policyQuotes:2}),row("2026-10-01",{calls:10,policyQuotes:2})];
  for(const input of [{kind:"unavailable"} as const,{kind:"loading"} as const,{kind:"ready",months:[month]} as const]){
    const data=report(rows,{calendar:input,period:period("2026-09-30","2026-10-01")});
    assert.equal(number(primary(data,"calls").total),20);
    assert.equal(number(stat(data,"quotesPer100Calls").value),20);
    assert.equal(primary(data,"calls").average.kind,"protected");
    assert.equal(data.coverage.eligibleDates,undefined);
    assert.equal(number(primary(data,"calls").median),10);
  }
});

test("future Activity and another Rep never enter any report population",()=>{
  const foreign={...row("2026-10-05",{calls:999}),activityOwnerRep:{...homeFixtureActivityRow.activityOwnerRep,repId:"rep-other" as typeof repId}};
  const data=report([row("2026-10-05",{calls:10}),row("2026-10-15",{calls:999}),foreign]);
  assert.equal(number(primary(data,"calls").total),10);
  assert.equal(data.rows.length,1);
  assert.ok(data.daily.every((day)=>day.date<="2026-10-14"));
});

test("invalid numeric and conflicting effective rows cannot fabricate a successful empty read",()=>{
  for(const bad of [NaN,Infinity,-1]){
    const data=report([row("2026-10-05",{calls:bad,policyQuotes:1})]);
    assert.equal(data.totals.kind,"protected");
    assert.equal(primary(data,"calls").total.kind,"protected");
  }
  assert.equal(report([row("2026-10-05",{calls:1},"a"),row("2026-10-05",{calls:2},"b")]).totals.kind,"protected");
});

test("blank opposite-carrier, bundle and premium fields use zero without suppressing valid ratios",()=>{
  const data=report([row("2026-10-05",{soldAllstateItems:3,totalHouseholdsSold:2})]);
  assert.equal(number(stat(data,"saiShare").value),100);
  assert.equal(number(stat(data,"bundleRatio").value),0);
  assert.equal(number(stat(data,"allstatePremiumPerItem").value),0);
  assert.equal(stat(data,"nonAllstatePremiumPerItem").value.kind,"protected");
  assert.equal(stat(data,"allstatePremiumShare").value.kind,"protected");
});

test("future cents and historical higher precision aggregate exactly without per-record quantization",()=>{
  const cents=report([row("2026-10-05",{soldAllstatePremium:.10}),row("2026-10-06",{soldAllstatePremium:.20})]);
  assert.equal(number(primary(cents,"soldAllstatePremium").total),.3);
  assert.equal(number(primary(cents,"soldAllstatePremium").median),.15);
  const history=report([row("2026-10-05",{soldAllstatePremium:100.125}),row("2026-10-06",{soldAllstatePremium:.125})]);
  assert.equal(number(primary(history,"soldAllstatePremium").total),100.25);
  assert.equal(history.rows[0].values.soldAllstatePremium,100.125);
  assert.equal(number(stat(history,"totalPremium").value),100.25);
});

test("weekly Monday-Sunday intervals clip to report bounds and reconcile totals",()=>{
  const data=report([row("2026-10-01",{calls:1}),row("2026-10-04",{calls:2}),row("2026-10-05",{calls:4}),row("2026-10-14",{calls:8})]);
  assert.deepEqual(data.weekly.map((week)=>[getDateKey(week.period.startsAt),getDateKey(week.period.endsAt)]),
    [["2026-10-01","2026-10-04"],["2026-10-05","2026-10-11"],["2026-10-12","2026-10-14"]]);
  const weeklyCalls=data.weekly.map((week)=>week.totals.kind==="computed"?week.totals.value.calls:NaN);
  assert.deepEqual(weeklyCalls,[3,4,8]);
  assert.equal(weeklyCalls.reduce((a,b)=>a+b,0),number(primary(data,"calls").total));
});

test("month helpers cap unfinished matching prior MTD and use complete historical months",()=>{
  const current=reportMonthPeriod("2026-10",now),prior=priorReportPeriod(current,now)!;
  assert.equal(getDateKey(current.endsAt),"2026-10-14");
  assert.equal(getDateKey(prior.endsAt),"2026-09-14");
  const endOctober=new Date("2026-10-31T17:00:00Z");
  assert.equal(getDateKey(priorReportPeriod(reportMonthPeriod("2026-10",endOctober),endOctober)!.endsAt),"2026-09-30");
  const historical=reportMonthPeriod("2026-09",now);
  assert.equal(getDateKey(historical.endsAt),"2026-09-30");
  assert.equal(getDateKey(priorReportPeriod(historical,now)!.endsAt),"2026-08-31");
  assert.equal(priorReportPeriod({...current,kind:"day"},now),undefined);
  assert.throws(()=>reportMonthPeriod("2026-13",now));
  assert.throws(()=>reportMonthPeriod("0001-01",now));
});

test("generic halves are 1-15 and 16-end, with unarrived half protected",()=>{
  const current=report();
  assert.equal(getDateKey(current.halves[0].period.startsAt),"2026-10-01");
  assert.equal(getDateKey(current.halves[0].period.endsAt),"2026-10-14");
  assert.equal(current.halves[1].totals.kind,"protected");
  assert.equal(current.halves[1].period.rangeLabel,"2026-10-16 to 2026-10-31 (not arrived)");
  const historical=report([row("2026-09-15",{calls:10}),row("2026-09-16",{calls:20})],{period:reportMonthPeriod("2026-09",now)});
  assert.deepEqual(historical.halves.map((half)=>[getDateKey(half.period.startsAt),getDateKey(half.period.endsAt)]),
    [["2026-09-01","2026-09-15"],["2026-09-16","2026-09-30"]]);
  assert.deepEqual(historical.halves.map((half)=>half.totals.kind==="computed"?half.totals.value.calls:NaN),[10,20]);
});

test("prior comparison uses differences, positive-prior percentages and independent exact premium subtraction",()=>{
  const a=report([row("2026-10-05",{calls:30,soldAllstatePremium:.3})]);
  const b=report([row("2026-09-05",{calls:20,soldAllstatePremium:.1})],{period:reportMonthPeriod("2026-09",now)});
  const comparison=buildReportComparison(a,b),calls=comparison.metrics.find((metric)=>metric.field==="calls")!;
  assert.equal(number(calls.delta),10);
  assert.equal(number(calls.percentChange),50);
  assert.equal(number(comparison.metrics.find((metric)=>metric.field==="soldAllstatePremium")!.delta),.2);
  const zero=buildReportComparison(a,report());
  assert.equal(zero.metrics[0].percentChange.kind,"protected");
  const failed=buildReportComparison(a,report([],{readState:{kind:"protected"}}));
  assert.equal(failed.metrics[0].delta.kind,"protected");
});

test("manual concentration stays unset, checks interval bounds and uses selected production metric",()=>{
  const rows=[row("2026-10-05",{soldAllstateItems:2}),row("2026-10-06",{soldAllstateItems:6})];
  assert.equal(report(rows).concentration,undefined);
  const data=report(rows,{concentration:{field:"soldAllstateItems",start:"2026-10-05",end:"2026-10-05"}});
  assert.equal(number(data.concentration!.value),25);
  assert.equal(data.concentration!.numerator,2);
  assert.equal(data.concentration!.denominator,8);
  assert.equal(report(rows,{concentration:{field:"soldAllstateItems",start:"2026-10-01",end:"2026-10-15"}}).concentration!.value.kind,"protected");
  assert.equal(report([],{concentration:{field:"soldAllstateItems",start:"2026-10-01",end:"2026-10-05"}}).concentration!.value.kind,"protected");
});

const selection:ReportAnalysisSelection={field:"calls",threshold:100,outcome:"quotesPerDate"};
test("exploratory threshold has zero-inclusive declared population, not every unused calendar date",()=>{
  const input:RepCapacityCalendarInput={kind:"ready",months:[{...month,holidays:[{dateKey:"2026-10-07"}],availability:[{dateKey:"2026-10-08",workingHours:0,standardHours:8}]}]};
  const rows=[row("2026-10-05",{calls:100,policyQuotes:10}),row("2026-10-07",{policyQuotes:2}),
    row("2026-10-08",{calls:10,policyQuotes:1}),row("2026-10-10",{calls:40,policyQuotes:2})];
  const data=report(rows,{calendar:input,period:period("2026-10-05","2026-10-11"),analysis:selection});
  assert.equal(data.analysis?.kind,"computed");
  if(data.analysis?.kind!=="computed")assert.fail("Expected exploratory result");
  assert.deepEqual(data.analysis.populationDates,["2026-10-05","2026-10-06","2026-10-07","2026-10-08","2026-10-09","2026-10-10"]);
  assert.equal(data.analysis.high.dateCount,1);
  assert.equal(data.analysis.low.dateCount,5);
  assert.equal(number(data.analysis.high.outcome.value),10);
  assert.equal(number(data.analysis.low.outcome.value),1);
  assert.equal(data.analysis.low.enteredCount,3);
  assert.match(data.analysis.detail,/not goals, causation or forecasts/);
  assert.equal(report(rows).analysis,undefined);
});

test("exploratory pooled ratios and production incidence use group samples, not weighted-day averages",()=>{
  const rows=[row("2026-10-05",{calls:100,policyQuotes:1,soldPolicies:1}),row("2026-10-06",{calls:200,policyQuotes:9})];
  const base={period:period("2026-10-05","2026-10-06")};
  const pooled=report(rows,{...base,analysis:{...selection,threshold:0,outcome:"quotesPer100Calls"}}).analysis;
  assert.equal(pooled?.kind,"computed");
  if(pooled?.kind!=="computed")assert.fail("Expected analysis");
  approx(number(pooled.high.outcome.value),1000/300);
  assert.equal(pooled.low.outcome.value.kind,"protected");
  const incidence=report(rows,{...base,analysis:{...selection,threshold:0,outcome:"productionIncidence"}}).analysis;
  if(incidence?.kind!=="computed")assert.fail("Expected analysis");
  assert.equal(number(incidence.high.outcome.value),50);
  assert.equal(incidence.high.outcome.format,"percent");
});

test("next-weekday pairing is literal Friday-Monday and excludes outcomes outside arrived period",()=>{
  const instant=new Date("2026-10-13T17:00:00Z");
  const rows=[row("2026-10-09",{calls:150}),row("2026-10-10",{calls:150}),row("2026-10-12",{soldPolicies:1})];
  const input:RepCapacityCalendarInput={kind:"ready",months:[{...month,holidays:[{dateKey:"2026-10-12"}]}]};
  const data=report(rows,{now:instant,calendar:input,period:period("2026-10-09","2026-10-13"),
    analysis:{...selection,outcome:"productionIncidence",nextWeekday:true}});
  if(data.analysis?.kind!=="computed")assert.fail("Expected next-weekday analysis");
  assert.deepEqual(data.analysis.high.dates,["2026-10-09"]);
  assert.deepEqual(data.analysis.high.outcomeDates,["2026-10-12"]);
  assert.equal(number(data.analysis.high.outcome.value),100);
  assert.equal(data.analysis.high.outcomeEnteredCount,1);
  assert.equal(data.analysis.excludedPairs,1);
  assert.equal(data.analysis.excludedNonWeekdayStarts,1);
});

test("invalid exploratory thresholds and failed calendars remain protected",()=>{
  for(const threshold of [NaN,Infinity,-1])assert.equal(report([],{analysis:{...selection,threshold}}).analysis?.kind,"protected");
  assert.equal(report([],{calendar:{kind:"unavailable"},analysis:selection}).analysis?.kind,"protected");
});

test("future month and invalid window cannot be represented as a successful empty report",()=>{
  const data=report([],{period:reportMonthPeriod("2026-11",now)});
  assert.equal(data.totals.kind,"protected");
  assert.equal(data.totals.label,"Not arrived");
  assert.equal(data.daily.length,0);
  assert.equal(data.weekly.length,0);
});

test("nonfinite derived totals and comparison percentages stay unavailable without rewriting finite inputs",()=>{
  const huge=report([row("2026-10-05",{calls:1e308,soldAllstatePremium:1e308,soldNonAllstatePremium:1e308})]);
  assert.equal(number(primary(huge,"soldAllstatePremium").total),1e308);
  assert.equal(stat(huge,"totalPremium").value.kind,"protected");
  assert.equal(stat(huge,"premiumPerTalkHour").value.kind,"protected");
  const prior=report([row("2026-09-05",{calls:1})],{period:reportMonthPeriod("2026-09",now)});
  assert.equal(buildReportComparison(huge,prior).metrics.find((metric)=>metric.field==="calls")!.percentChange.kind,"protected");
});
