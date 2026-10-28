import { getAgencyCalendarDate, isCalendarDateKey } from "../activity/agency-calendar";
import type { ActivityOfficialRow, ActivityRowValues } from "../activity/types";
import type { RepId } from "../mvp-setup";
import { getActivityReadProtection, type PersonalActivityReadState } from "./activity-read-state";
import { computedRepStatsValue, filterRowsForRepAndPeriod, protectedRepStatsValue, repStatsMetricCatalog } from "./metrics";
import { getDateKey } from "./periods";
import { resolveRepPeriodCapacity, type RepCapacityCalendarInput } from "./projection-calendar";
import type { RepStatsPeriod, RepStatsValue } from "./types";
import type { ReportAnalysisGroup, ReportAnalysisResult, ReportAnalysisSelection, ReportComparison,
  ReportConcentrationSelection, ReportCoverage, ReportFormat, ReportOutcome, ReportPeriodSummary,
  ReportPrimaryMetric, ReportProductionField, ReportStat, ReportStats } from "./report-stats-types";

export type * from "./report-stats-types";

type ReportInput = {
  rows: readonly ActivityOfficialRow[]; repId: RepId | undefined; readState: PersonalActivityReadState;
  period: RepStatsPeriod; calendar: RepCapacityCalendarInput; now: Date;
  /** Read-context provenance is required even when the successful row set is empty. */
  productionActivityTruthSlice?: boolean;
  analysis?: ReportAnalysisSelection; concentration?: ReportConcentrationSelection;
};

const metricFields = repStatsMetricCatalog.map((metric) => metric.field);
const zeroValues = (): ActivityRowValues => Object.fromEntries(metricFields.map((field) => [field, 0])) as ActivityRowValues;
const moneyFields = new Set<keyof ActivityRowValues>(["soldAllstatePremium", "soldNonAllstatePremium"]);
const zeroPolicy = "Unentered Activity contributes statistical zero after a successful read; this does not mean saved zero, attendance or completed reporting.";
const unavailable = <T>(detail: string) => protectedRepStatsValue<T>("NOT_COMPUTABLE", "Unavailable", detail);
const dateFromKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
};
const addDate = (key: string, days: number) => new Date(new Date(key + "T12:00:00Z").getTime() + days * 86_400_000).toISOString().slice(0, 10);
const dateRange = (first: string, last: string): string[] => {
  if (!isCalendarDateKey(first) || !isCalendarDateKey(last) || first > last) return [];
  const result: string[] = [];
  for (let date = first; date <= last; date = addDate(date, 1)) result.push(date);
  return result;
};
function makePeriod(first: string, last: string, label: string, kind: RepStatsPeriod["kind"] = "month", key = first + "_" + last): RepStatsPeriod {
  return { kind, key, label, rangeLabel: first === last ? first : first + " to " + last,
    startsAt: dateFromKey(first), endsAt: dateFromKey(last) };
}
function arrivedPeriod(period: RepStatsPeriod, now: Date): RepStatsPeriod {
  const first = getDateKey(period.startsAt), last = getDateKey(period.endsAt), today = getAgencyCalendarDate(now);
  if (!isCalendarDateKey(first) || !isCalendarDateKey(last) || !isCalendarDateKey(today)) return period;
  if (first > today) return { ...period, endsAt: dateFromKey(today),
    rangeLabel: period.rangeLabel.replace(/ \(not arrived\)$/, "") + " (not arrived)" };
  return { ...makePeriod(first, last < today ? last : today, period.label, period.kind, period.key) };
}
function validWindow(period: RepStatsPeriod): boolean {
  return Number.isFinite(period.startsAt.getTime()) && Number.isFinite(period.endsAt.getTime())
    && isCalendarDateKey(getDateKey(period.startsAt)) && isCalendarDateKey(getDateKey(period.endsAt))
    && period.startsAt <= period.endsAt;
}

/** One coordinated month: current MTD or a complete historical calendar month. */
export function reportMonthPeriod(monthKey: string, now: Date): RepStatsPeriod {
  if (!/^\d{4}-(?:0[1-9]|1[0-2])$/.test(monthKey) || !isCalendarDateKey(monthKey + "-01")) throw new Error("Invalid report month");
  const [year, month] = monthKey.split("-").map(Number);
  const first = monthKey + "-01";
  if (getDateKey(dateFromKey(first)) !== first) throw new Error("Invalid report month");
  const last = getDateKey(new Date(year, month, 0));
  return arrivedPeriod(makePeriod(first, last, monthKey === getAgencyCalendarDate(now).slice(0, 7) ? "Month to date" : "Selected month", "month", monthKey), now);
}

/** Optional day/week shortcuts have no implicit full-month comparison. */
export function priorReportPeriod(period: RepStatsPeriod, now: Date): RepStatsPeriod | undefined {
  if (period.kind !== "month" || !/^\d{4}-(?:0[1-9]|1[0-2])$/.test(period.key) || !validWindow(period)) return undefined;
  const [year, month] = period.key.split("-").map(Number);
  const priorFirst = new Date(year, month - 2, 1), priorEnd = new Date(year, month - 1, 0);
  const priorKey = getDateKey(priorFirst).slice(0, 7);
  const current = period.key === getAgencyCalendarDate(now).slice(0, 7);
  const last = current ? getDateKey(new Date(priorFirst.getFullYear(), priorFirst.getMonth(),
    Math.min(Number(getAgencyCalendarDate(now).slice(8)), priorEnd.getDate()))) : getDateKey(priorEnd);
  return makePeriod(priorKey + "-01", last, current ? "Prior month to date" : "Prior full month", "month", priorKey);
}

/** Decimal summation avoids 0.10 + 0.20 drift without rewriting historical values. */
function exactAmountSum(values: readonly number[], halve = false): number {
  const decimals = values.map((value) => {
    const [mantissa, exponentText] = value.toString().toLowerCase().split("e");
    const exponent = Number(exponentText ?? "0"), [whole, fraction = ""] = mantissa.split(".");
    const scale = fraction.length - exponent;
    return { coefficient: BigInt(whole + fraction) * (scale < 0 ? BigInt(10) ** BigInt(-scale) : BigInt(1)), scale: Math.max(scale, 0) };
  });
  const scale = Math.max(0, ...decimals.map((item) => item.scale));
  const coefficient = decimals.reduce((sum, item) => sum + item.coefficient * BigInt(10) ** BigInt(scale - item.scale), BigInt(0));
  return halve ? Number((coefficient * BigInt(5)).toString() + "e-" + (scale + 1))
    : Number(coefficient.toString() + "e-" + scale);
}
function sumRows(rows: readonly ActivityOfficialRow[]): ActivityRowValues {
  const totals = zeroValues();
  for (const field of metricFields) totals[field] = moneyFields.has(field)
    ? exactAmountSum(rows.map((row) => row.values[field])) : rows.reduce((sum, row) => sum + row.values[field], 0);
  return totals;
}
function scalar(totals: RepStatsValue<ActivityRowValues>, field: keyof ActivityRowValues): RepStatsValue<number> {
  return totals.kind === "protected" ? totals : computedRepStatsValue(totals.value[field], totals.detail, totals.productionActivityTruthSlice);
}
function ratio(totals: RepStatsValue<ActivityRowValues>, numerator: number, denominator: number, detail: string, multiplier = 1): RepStatsValue<number> {
  if (totals.kind === "protected") return totals;
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator <= 0)
    return unavailable("A positive denominator is required. " + detail);
  const value = numerator / denominator * multiplier;
  return Number.isFinite(value) ? computedRepStatsValue(value, detail + " " + zeroPolicy, totals.productionActivityTruthSlice)
    : unavailable("Calculation exceeds the supported numeric range.");
}
function totalsFor(input: ReportInput, period: RepStatsPeriod): { rows: readonly ActivityOfficialRow[]; totals: RepStatsValue<ActivityRowValues> } {
  const protection = getActivityReadProtection<ActivityRowValues>(input.readState)
    ?? (!input.repId ? protectedRepStatsValue<ActivityRowValues>("PROTECTED_UNAVAILABLE", "Unavailable", "Current own-Rep context is unavailable.") : undefined);
  if (protection) return { rows: [], totals: protection };
  if (!validWindow(period)) return { rows: [], totals: getDateKey(period.startsAt) > getAgencyCalendarDate(input.now)
    && isCalendarDateKey(getDateKey(period.startsAt))
    ? protectedRepStatsValue("NOT_YET_LOADED", "Not arrived", "No arrived dates in this report window.")
    : protectedRepStatsValue("PROTECTED_UNAVAILABLE", "Unavailable", "The report window is invalid.") };
  const candidates = input.rows.filter((row) => row.activityOwnerRep.repId === input.repId
    && row.date >= getDateKey(period.startsAt) && row.date <= getDateKey(period.endsAt)
    && row.officialActivityState === true && row.feedsPersonalRepStats === true);
  if (candidates.some((row) => metricFields.some((field) => !Number.isFinite(row.values[field]) || row.values[field] < 0)))
    return { rows: [], totals: protectedRepStatsValue("PROTECTED_UNAVAILABLE", "Unavailable", "Saved Activity contains invalid numeric inputs.") };
  const rows = filterRowsForRepAndPeriod(input.rows, input.repId, period);
  if (new Set(rows.map((row) => row.date)).size !== rows.length)
    return { rows: [], totals: protectedRepStatsValue("PROTECTED_UNAVAILABLE", "Unavailable", "Effective Activity contains conflicting rows for the same date.") };
  const totals = sumRows(rows);
  if (metricFields.some((field) => !Number.isFinite(totals[field]))) return { rows: [], totals: unavailable("Activity totals exceed the supported numeric range.") };
  return { rows, totals: computedRepStatsValue(totals,
    "Successful own-Rep Activity read; " + rows.length + " positive entered dates. " + zeroPolicy, input.productionActivityTruthSlice === true) };
}
function coverageFor(rows: readonly ActivityOfficialRow[], totals: RepStatsValue<ActivityRowValues>, capacity: ReportPeriodSummary["capacity"]): ReportCoverage {
  if (totals.kind === "protected") return { label: totals.label, detail: totals.detail, enteredDates: undefined, eligibleDates: undefined, enteredEligibleDates: undefined };
  if (capacity.kind === "protected") return { label: rows.length + " entered dates", detail: capacity.detail + " Scheduled-date coverage is unavailable; calendar failure does not remove confirmed Activity totals.",
    enteredDates: rows.length, eligibleDates: undefined, enteredEligibleDates: undefined };
  const entered = new Set(rows.map((row) => row.date));
  const eligible = capacity.value.elapsedDates;
  const count = eligible.filter((date) => entered.has(date)).length;
  return { label: count + "/" + eligible.length + " scheduled dates entered", enteredDates: rows.length,
    enteredEligibleDates: count, eligibleDates: eligible.length,
    detail: count + " positive-entered scheduled dates out of " + eligible.length + ". "
      + rows.length + " entered dates including worked non-working dates; elapsed capacity is " + capacity.value.elapsedWorkdays
      + " eight-hour day equivalents. " + zeroPolicy + " An entered date does not establish every metric is complete." };
}
function summarize(input: ReportInput, rawPeriod: RepStatsPeriod): ReportPeriodSummary & { rows: readonly ActivityOfficialRow[] } {
  const period = arrivedPeriod(rawPeriod, input.now);
  const { rows, totals } = totalsFor(input, period);
  const capacity = validWindow(period) ? resolveRepPeriodCapacity({ period, now: input.now, calendar: input.calendar })
    : protectedRepStatsValue<never>("NOT_YET_LOADED", "Not arrived", "No arrived dates in this report window.");
  return { period, rows, totals, capacity, coverage: coverageFor(rows, totals, capacity),
    averages: metricFields.map((field) => ({ field, value: totals.kind === "protected" ? totals : capacity.kind === "protected" ? capacity
      : ratio(totals, totals.value[field], capacity.value.elapsedWorkdays, "Period total divided by all elapsed scheduled working-hour capacity / 8.") })) };
}
function metricFormat(field: keyof ActivityRowValues): ReportFormat { return moneyFields.has(field) ? "currency" : "whole"; }
function primaryFor(summary: ReturnType<typeof summarize>): ReportPrimaryMetric[] {
  return repStatsMetricCatalog.map((metric) => {
    const values = summary.rows.map((row) => row.values[metric.field]).sort((a, b) => a - b);
    const sample = values.length;
    const bestValue = sample ? values[sample - 1] : undefined;
    const sampleProtection = summary.totals.kind === "protected" ? summary.totals : unavailable<number>("No positive entered dates for this entered-day sample.");
    return { field: metric.field, label: metric.shortLabel, format: metricFormat(metric.field),
      total: scalar(summary.totals, metric.field), average: summary.averages.find((item) => item.field === metric.field)!.value,
      median: sample && summary.totals.kind === "computed" ? computedRepStatsValue(sample % 2 ? values[Math.floor(sample / 2)]
        : moneyFields.has(metric.field) ? exactAmountSum([values[sample / 2 - 1], values[sample / 2]], true)
          : values[sample / 2 - 1] + (values[sample / 2] - values[sample / 2 - 1]) / 2,
        "Median over " + sample + " positive entered dates; unentered target metrics within that sample count as zero.", summary.totals.productionActivityTruthSlice) : sampleProtection,
      best: { value: bestValue !== undefined && summary.totals.kind === "computed"
        ? computedRepStatsValue(bestValue, "Maximum for this metric over positive entered dates; all tied dates are retained.", summary.totals.productionActivityTruthSlice) : sampleProtection,
      dates: bestValue === undefined ? [] : summary.rows.filter((row) => row.values[metric.field] === bestValue).map((row) => row.date).sort() } };
  });
}
function sectionsFor(totals: RepStatsValue<ActivityRowValues>): ReportStats["sections"] {
  const t = totals.kind === "computed" ? totals.value : zeroValues();
  const C=t.calls, M=t.talkTimeMinutes, Q=t.policyQuotes, P=t.soldPolicies, H=t.totalHouseholdsSold,
    B=t.bundledHouseholds, AI=t.soldAllstateItems, NI=t.soldNonAllstateItems,
    AP=t.soldAllstatePremium, NP=t.soldNonAllstatePremium, I=AI+NI, R=exactAmountSum([AP,NP]), F=t.financialServicesReferrals;
  const stat = (id: string, label: string, format: ReportFormat, n: number, d: number, formula: string, inputs: string, multiplier=1): ReportStat =>
    ({ id, label, format, formula, inputs, numerator:n, denominator:d, value:ratio(totals,n,d,formula,multiplier) });
  const whole = (id:string,label:string,value:number,formula:string,inputs:string):ReportStat => ({id,label,format:"currency",formula,inputs,
    value:totals.kind==="protected"?totals:!Number.isFinite(value)?unavailable("Calculation exceeds the supported numeric range.")
      :computedRepStatsValue(value,formula+" "+zeroPolicy,totals.productionActivityTruthSlice)});
  return [
    { id:"conversion", label:"Conversion & funnel", stats:[
      stat("policyToQuote","Policy-to-quote ratio","percent",P,Q,"100 x sold policies / quotes. Recorded period relationship; may exceed 100%, not matched-customer probability.",`Policies ${P}; quotes ${Q}`,100),
      stat("quotesPer100Calls","Quotes / 100 calls","rate",Q,C,"100 x quotes / calls.",`Quotes ${Q}; calls ${C}`,100),
      stat("callsPerHousehold","Calls / household","rate",C,H,"Calls / reported households.",`Calls ${C}; households ${H}`),
      stat("quotesPerHousehold","Quotes / household","rate",Q,H,"Quotes / reported households.",`Quotes ${Q}; households ${H}`),
      stat("policiesPer100Calls","Policies / 100 calls","rate",P,C,"100 x sold policies / calls.",`Policies ${P}; calls ${C}`,100),
      stat("householdsPer100Calls","Households / 100 calls","rate",H,C,"100 x reported households / calls.",`Households ${H}; calls ${C}`,100),
      stat("itemsPerQuote","Items / quote","rate",I,Q,"(Allstate items + non-Allstate items) / quotes; items are not policies or households.",`Items ${I}; quotes ${Q}`),
      stat("callsPerQuote","Calls / quote","rate",C,Q,"Calls / quotes.",`Calls ${C}; quotes ${Q}`),
      stat("callsPerPolicy","Calls / policy","rate",C,P,"Calls / sold policies; distinct from calls per household.",`Calls ${C}; policies ${P}`),
    ] },
    { id:"talk",label:"Talk-time efficiency",stats:[
      stat("quotesPerTalkHour","Quotes / talk hour","rate",Q,M/60,"Quotes / (talk minutes / 60).",`Quotes ${Q}; talk minutes ${M}`),
      stat("policiesPerTalkHour","Policies / talk hour","rate",P,M/60,"Policies / (talk minutes / 60).",`Policies ${P}; talk minutes ${M}`),
      stat("householdsPerTalkHour","Households / talk hour","rate",H,M/60,"Reported households / (talk minutes / 60).",`Households ${H}; talk minutes ${M}`),
      stat("callsPerTalkHour","Calls / talk hour","rate",C,M/60,"Calls / (talk minutes / 60).",`Calls ${C}; talk minutes ${M}`),
      stat("itemsPerTalkHour","Items / talk hour","rate",I,M/60,"Total items / (talk minutes / 60).",`Items ${I}; talk minutes ${M}`),
      stat("premiumPerTalkHour","Premium / talk hour","currency",R,M/60,"Total premium / (talk minutes / 60). Talk hours are not scheduled eight-hour days.",`Premium ${R}; talk minutes ${M}`),
      stat("minutesPerPolicy","Talk min / policy","rate",M,P,"Talk minutes / sold policies.",`Talk minutes ${M}; policies ${P}`),
      stat("minutesPerQuote","Talk min / quote","rate",M,Q,"Talk minutes / quotes.",`Talk minutes ${M}; quotes ${Q}`),
      stat("minutesPerHousehold","Talk min / household","rate",M,H,"Talk minutes / reported households.",`Talk minutes ${M}; households ${H}`),
      stat("talkPerCall","Talk min / call","rate",M,C,"Talk minutes / calls; a period relationship, not individual contact duration.",`Talk minutes ${M}; calls ${C}`),
    ] },
    { id:"household",label:"Households & bundles",stats:[
      stat("bundleRatio","Recorded bundle ratio","percent",B,H,"100 x bundled households / reported households. Submitted daily counts; no independent bundle qualification.",`Bundled households ${B}; households ${H}`,100),
      stat("policiesPerHousehold","Policies / household","rate",P,H,"Sold policies / reported households.",`Policies ${P}; households ${H}`),
      stat("itemsPerHousehold","Items / household","rate",I,H,"Total items / reported households.",`Items ${I}; households ${H}`),
      stat("premiumPerHousehold","Premium / household","currency",R,H,"Total premium / reported households.",`Premium ${R}; households ${H}`),
      stat("allstateItemsPerHousehold","Allstate items / household","rate",AI,H,"Allstate items / reported households.",`Allstate items ${AI}; households ${H}`),
      stat("nonAllstateItemsPerHousehold","Non-Allstate items / household","rate",NI,H,"Non-Allstate items / reported households.",`Non-Allstate items ${NI}; households ${H}`),
      stat("referralsPerHousehold","FS referrals / household","rate",F,H,"Native recorded Financial Services Referrals / reported households; not Life Leads or Assets Uncovered.",`FS referrals ${F}; households ${H}`),
      stat("referralsPer100Calls","FS referrals / 100 calls","rate",F,C,"100 x native recorded Financial Services Referrals / calls.",`FS referrals ${F}; calls ${C}`,100),
    ] },
    { id:"premium",label:"Premium & production value",stats:[
      whole("totalPremium","Total premium",R,"Allstate premium + non-Allstate premium, summed with decimal-safe arithmetic.",`Allstate premium ${AP}; non-Allstate premium ${NP}`),
      stat("premiumPerPolicy","Premium / policy","currency",R,P,"Total premium / sold policies.",`Premium ${R}; policies ${P}`),
      stat("premiumPerQuote","Premium / quote","currency",R,Q,"Total premium / quotes.",`Premium ${R}; quotes ${Q}`),
      stat("allstatePremiumShare","Allstate premium share","percent",AP,R,"100 x Allstate premium / total premium.",`Allstate premium ${AP}; total premium ${R}`,100),
      stat("allstatePremiumPerItem","Allstate premium / item","currency",AP,AI,"Allstate premium / Allstate items. Unentered premium contributes statistical zero.",`Allstate premium ${AP}; Allstate items ${AI}`),
      stat("nonAllstatePremiumPerItem","Non-Allstate premium / item","currency",NP,NI,"Non-Allstate premium / non-Allstate items. Unentered premium contributes statistical zero.",`Non-Allstate premium ${NP}; non-Allstate items ${NI}`),
      stat("premiumPer100Calls","Premium / 100 calls","currency",R,C,"100 x total premium / calls; currency, not a percentage.",`Premium ${R}; calls ${C}`,100),
      stat("saiShare","SAI item share","percent",AI,I,"100 x Allstate items / (Allstate items + non-Allstate items). Recorded item mix, not close rate.",`Allstate items ${AI}; all items ${I}`,100),
    ] },
  ];
}
function valueForField(values:ActivityRowValues,field:ReportProductionField):number {
  return field==="items"?values.soldAllstateItems+values.soldNonAllstateItems
    :field==="premium"?exactAmountSum([values.soldAllstatePremium,values.soldNonAllstatePremium]):values[field];
}
function concentrationFor(input:ReportInput,summary:ReturnType<typeof summarize>):ReportStat|undefined {
  const selection=input.concentration;
  if(!selection)return undefined;
  const stat:ReportStat={id:"concentration",label:"Selected-window concentration",format:"percent",formula:"100 x selected production metric within the chosen interval / the same metric over the whole report period.",inputs:`${selection.field}; ${selection.start} to ${selection.end}`,value:unavailable("Choose an interval within this arrived report period.")};
  if(summary.totals.kind==="protected")return{...stat,value:summary.totals};
  if(!isCalendarDateKey(selection.start)||!isCalendarDateKey(selection.end)||selection.start>selection.end
    ||selection.start<getDateKey(summary.period.startsAt)||selection.end>getDateKey(summary.period.endsAt))return stat;
  const numerator=valueForField(sumRows(summary.rows.filter((row)=>row.date>=selection.start&&row.date<=selection.end)),selection.field);
  const denominator=valueForField(summary.totals.value,selection.field);
  return{...stat,numerator,denominator,inputs:stat.inputs+`; selected ${numerator}; whole period ${denominator}`,
    value:ratio(summary.totals,numerator,denominator,stat.formula,100)};
}
function analysisFor(input:ReportInput,summary:ReturnType<typeof summarize>,daily:ReportStats["daily"]):ReportAnalysisResult|undefined {
  const selection=input.analysis;
  if(!selection)return undefined;
  if(summary.totals.kind==="protected")return{kind:"protected",label:summary.totals.label,detail:summary.totals.detail};
  if(summary.capacity.kind==="protected")return{kind:"protected",label:summary.capacity.label,detail:summary.capacity.detail};
  if(!["calls","talkTimeMinutes","policyQuotes"].includes(selection.field)||!Number.isFinite(selection.threshold)||selection.threshold<0)
    return{kind:"protected",label:"Unavailable",detail:"Choose an activity metric and finite nonnegative threshold in that metric's units."};
  const labels:Record<ReportOutcome,string>={quotesPerDate:"Quotes / sampled date",quotesPer100Calls:"Quotes / 100 calls",policiesPerDate:"Policies / sampled date",productionIncidence:"Dates with sold policies",saiPerDate:"SAI / sampled date",premiumPerDate:"Premium / sampled date"};
  if(!Object.hasOwn(labels,selection.outcome))return{kind:"protected",label:"Unavailable",detail:"Choose a supported recorded outcome."};
  const byDate=new Map(daily.map((day)=>[day.date,day]));
  const population=daily.filter((day)=>(day.weight??0)>0||day.entered).map((day)=>day.date);
  let excludedPairs=0,excludedNonWeekdayStarts=0;
  const pairs=population.flatMap((date)=>{
    if(!selection.nextWeekday)return[{date,outcomeDate:date}];
    const weekday=new Date(date+"T12:00:00Z").getUTCDay();
    if(weekday===0||weekday===6){excludedNonWeekdayStarts+=1;return[];}
    const outcomeDate=addDate(date,weekday===5?3:1);
    if(outcomeDate>getDateKey(summary.period.endsAt)){excludedPairs+=1;return[];}
    return[{date,outcomeDate}];
  });
  const group=(high:boolean):ReportAnalysisGroup=>{
    const selected=pairs.filter((pair)=>(byDate.get(pair.date)!.values[selection.field]>=selection.threshold)===high);
    const rows=selected.flatMap((pair)=>summary.rows.filter((row)=>row.date===pair.outcomeDate));
    const totals=sumRows(rows),count=selected.length;
    const numerator=selection.outcome==="quotesPerDate"||selection.outcome==="quotesPer100Calls"?totals.policyQuotes
      :selection.outcome==="policiesPerDate"?totals.soldPolicies:selection.outcome==="productionIncidence"?selected.filter((pair)=>(byDate.get(pair.outcomeDate)?.values.soldPolicies??0)>0).length
        :selection.outcome==="saiPerDate"?totals.soldAllstateItems:exactAmountSum([totals.soldAllstatePremium,totals.soldNonAllstatePremium]);
    const denominator=selection.outcome==="quotesPer100Calls"?totals.calls:count;
    const multiplier=selection.outcome==="quotesPer100Calls"||selection.outcome==="productionIncidence"?100:1;
    const formula=selection.outcome==="quotesPer100Calls"?"100 x pooled quotes / pooled calls in the sampled outcome dates."
      :selection.outcome==="productionIncidence"?"100 x sampled outcome dates with sold policies > 0 / sampled date count."
        :"Pooled recorded outcome / sampled date count; this sample mean is not the scheduled-workday average.";
    const dates=selected.map((pair)=>pair.date),outcomeDates=selected.map((pair)=>pair.outcomeDate);
    return{label:high?"At or above threshold":"Below threshold",dateCount:count,enteredCount:dates.filter((date)=>byDate.get(date)?.entered).length,
      outcomeEnteredCount:outcomeDates.filter((date)=>byDate.get(date)?.entered).length,dates,outcomeDates,
      outcome:{id:high?"highOutcome":"lowOutcome",label:labels[selection.outcome],format:selection.outcome==="premiumPerDate"?"currency":selection.outcome==="productionIncidence"?"percent":"rate",
        formula,inputs:`Numerator ${numerator}; denominator ${denominator}; sampled dates ${count}`,numerator,denominator,
        value:ratio(summary.totals,numerator,denominator,formula,multiplier)}};
  };
  return{kind:"computed",selection,populationDates:population,sampleCount:pairs.length,excludedPairs,excludedNonWeekdayStarts,
    detail:"Arrived positive-capacity dates plus positive accepted Activity outside that schedule. Missing inputs within this population count as zero; unused non-working/OOO/future dates are not manufactured as low samples. "
      +(selection.nextWeekday?"Starting dates are weekdays; Friday pairs with literal Monday, without skipping holidays. "
        +excludedNonWeekdayStarts+" non-weekday starting dates and "+excludedPairs+" out-of-period outcomes are excluded. ":"")
      +"These are descriptive associations, not goals, causation or forecasts. Historical report missing-input exclusions differ.",high:group(true),low:group(false)};
}

/** Report-only consumption; legacy Home pace, pyramid and private planning are untouched. */
export function buildReportStats(input:ReportInput):ReportStats {
  const summary=summarize(input,input.period);
  const first=getDateKey(summary.period.startsAt),last=getDateKey(summary.period.endsAt);
  const daily:ReportStats["daily"]=summary.totals.kind==="protected"?[]:dateRange(first,last).map((date)=>{
    const rows=summary.rows.filter((row)=>row.date===date);
    const capacity=resolveRepPeriodCapacity({period:makePeriod(date,date,"Daily capacity","day",date),now:input.now,calendar:input.calendar});
    return{date,entered:rows.length>0,values:sumRows(rows),weight:capacity.kind==="computed"?capacity.value.elapsedWorkdays:undefined};
  });
  const weekly:ReportPeriodSummary[]=[];
  if(validWindow(summary.period))for(let cursor=first;cursor<=last;){
    const day=new Date(cursor+"T12:00:00Z").getUTCDay();
    const sunday=addDate(cursor,(7-day)%7),end=sunday<last?sunday:last;
    weekly.push(summarize(input,makePeriod(cursor,end,"Week","week")));
    cursor=addDate(end,1);
  }
  const month=first.slice(0,7);
  const [year,monthNumber]=month.split("-").map(Number);
  const monthEnd=getDateKey(new Date(year,monthNumber,0));
  const canonicalMonthWindow=summary.period.kind==="month"&&summary.period.key===month
    &&last===getDateKey(reportMonthPeriod(month,input.now).endsAt);
  const halves:ReportPeriodSummary[]=validWindow(summary.period)&&first.slice(8)==="01"&&last.slice(0,7)===month&&canonicalMonthWindow
    ?[summarize(input,makePeriod(month+"-01",month+"-15","First half","month",month+"_first-half")),
      summarize(input,makePeriod(month+"-16",monthEnd,"Second half","month",month+"_second-half"))]:[];
  return{...summary,primary:primaryFor(summary),sections:sectionsFor(summary.totals),daily,weekly,halves,
    analysis:analysisFor(input,summary,daily),concentration:concentrationFor(input,summary)};
}

export function buildReportComparison(current:ReportStats,prior:ReportStats):ReportComparison {
  return{current,prior,metrics:repStatsMetricCatalog.map((metric)=>{
    const a=scalar(current.totals,metric.field),b=scalar(prior.totals,metric.field);
    const protection=a.kind==="protected"?a:b.kind==="protected"?b:undefined;
    const difference=moneyFields.has(metric.field)?exactAmountSum([a.kind==="computed"?a.value:0,-(b.kind==="computed"?b.value:0)])
      :(a.kind==="computed"?a.value:0)-(b.kind==="computed"?b.value:0);
    const delta=protection??(!Number.isFinite(difference)?unavailable<number>("Comparison exceeds the supported numeric range."):computedRepStatsValue(difference,
      "Current total minus prior total; both exact windows, capacities and coverage are shown.",current.totals.productionActivityTruthSlice));
    const change=b.kind==="computed"&&b.value>0?difference/b.value*100:NaN;
    const percentChange=protection??(b.kind!=="computed"||b.value<=0?unavailable<number>("Percent change requires a positive prior total.")
      :!Number.isFinite(change)?unavailable<number>("Comparison percentage exceeds the supported numeric range.")
        :computedRepStatsValue(change,"100 x (current - prior) / positive prior; totals are pooled.",current.totals.productionActivityTruthSlice));
    return{field:metric.field,label:metric.shortLabel,format:metricFormat(metric.field),current:a,prior:b,delta,percentChange};
  })};
}
