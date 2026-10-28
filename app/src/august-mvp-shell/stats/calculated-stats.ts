import { getAgencyCalendarDate } from "../activity/agency-calendar";
import type { ActivityOfficialRow, ActivityRowValues } from "../activity/types";
import { computedRepStatsValue, protectedRepStatsValue } from "./metrics";
import { getDateKey } from "./periods";
import { resolveRepPeriodCapacity, type RepCapacityCalendarInput, type RepCapacity } from "./projection-calendar";
import type { PeriodMetricRollup, RepStatsPeriod, RepStatsValue } from "./types";

export type CalculatedStat = { id: string; label: string; format: "rate" | "percent" | "currency";
  value: RepStatsValue<number>; formula: string };
export const DAILY_RATE_FIELDS = [
  ["calls", "Calls"], ["policyQuotes", "Quotes"], ["talkTimeMinutes", "Talk minutes"],
  ["soldPolicies", "Sold policies"], ["soldAllstateItems", "SAI"], ["soldNonAllstateItems", "Non-SAI"],
] as const;

/** Display the arrived window without changing legacy period/pace/pyramid semantics. */
export function elapsedStatsPeriod(period: RepStatsPeriod, now: Date): RepStatsPeriod {
  const today = getAgencyCalendarDate(now);
  const endKey = getDateKey(period.endsAt) < today ? getDateKey(period.endsAt) : today;
  const [year, month, day] = endKey.split("-").map(Number);
  const endsAt = new Date(year, month - 1, day);
  const formatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
  const rangeLabel = getDateKey(period.startsAt) === endKey ? formatter.format(endsAt)
    : formatter.format(period.startsAt) + " – " + formatter.format(endsAt);
  return { ...period, endsAt, rangeLabel };
}

function recordedRatio(rollup: PeriodMetricRollup, numerator: number, denominator: number,
  detail: string): RepStatsValue<number> {
  if (rollup.totals.kind === "protected") return rollup.totals;
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || numerator < 0 || denominator <= 0)
    return protectedRepStatsValue("NOT_COMPUTABLE", "Unavailable", "No positive denominator for " + detail + ".");
  return computedRepStatsValue(numerator / denominator, detail, rollup.totals.productionActivityTruthSlice);
}

function premiumRatio(rollup: PeriodMetricRollup, allstate: boolean): RepStatsValue<number> {
  if (rollup.totals.kind === "protected") return rollup.totals;
  const items = allstate ? "soldAllstateItems" : "soldNonAllstateItems";
  const premium = allstate ? "soldAllstatePremium" : "soldNonAllstatePremium";
  const provided = allstate ? "soldAllstatePremiumProvided" : "soldNonAllstatePremiumProvided";
  const incomplete = rollup.rows.filter((row) => row.values[items] > 0 && !row.detailCompletion?.[provided]
    || row.values[premium] > 0 && row.values[items] === 0);
  if (incomplete.length) return protectedRepStatsValue("NOT_ENOUGH_INFORMATION", "Incomplete",
    "Item/premium pairing is incomplete on " + incomplete.map((row) => row.date).join(", ") + ".");
  return recordedRatio(rollup, rollup.totals.value[premium], rollup.totals.value[items],
    allstate ? "Allstate premium per Allstate item" : "Non-Allstate premium per Non-Allstate item");
}

export function buildCalculatedStats({ rollup, calendar, now }: {
  rollup: PeriodMetricRollup; calendar: RepCapacityCalendarInput; now: Date;
}) {
  const capacity = resolveRepPeriodCapacity({ period: rollup.period, now, calendar });
  const rate = (field: keyof ActivityRowValues): RepStatsValue<number> => {
    if (rollup.totals.kind === "protected") return rollup.totals;
    if (capacity.kind === "protected") return capacity;
    return recordedRatio(rollup, rollup.totals.value[field], capacity.value.elapsedWorkdays,
      "recorded output per elapsed scheduled workday");
  };
  const totals = rollup.totals.kind === "computed" ? rollup.totals.value : undefined;
  const dailyRates: CalculatedStat[] = DAILY_RATE_FIELDS.map(([field, label]) => ({
    id: field, label: label + "/day", format: "rate", value: rate(field),
    formula: "Recorded " + label.toLowerCase() + " ÷ elapsed scheduled capacity. Working hours / 8; missing Activity keeps its scheduled capacity.",
  }));
  const ratios: CalculatedStat[] = [
    { id: "talkPerCall", label: "Minutes/call", format: "rate",
      value: recordedRatio(rollup, totals?.talkTimeMinutes ?? 0, totals?.calls ?? 0, "recorded talk minutes per call"),
      formula: "Total recorded talk minutes ÷ calls. A period relationship, not contact duration." },
    { id: "callsPerPolicy", label: "Calls/policy", format: "rate",
      value: recordedRatio(rollup, totals?.calls ?? 0, totals?.soldPolicies ?? 0, "recorded calls per sold policy"),
      formula: "Total recorded calls ÷ sold policies. Pooled period totals, not matched-sale conversion." },
    { id: "saiShare", label: "SAI item share", format: "percent",
      value: recordedRatio(rollup, (totals?.soldAllstateItems ?? 0) * 100,
        (totals?.soldAllstateItems ?? 0) + (totals?.soldNonAllstateItems ?? 0), "SAI item share"),
      formula: "100 × SAI ÷ (SAI + Non-SAI). Item mix, not a close rate." },
    { id: "allstatePremiumPerItem", label: "Allstate premium/item", format: "currency",
      value: premiumRatio(rollup, true), formula: "Recorded Allstate premium ÷ Allstate items. Every row must have complete matching item/premium detail." },
    { id: "nonAllstatePremiumPerItem", label: "Non-Allstate premium/item", format: "currency",
      value: premiumRatio(rollup, false), formula: "Recorded Non-Allstate premium ÷ Non-Allstate items. Every row must have complete matching item/premium detail." },
  ];
  const coverage = rollup.totals.kind === "protected" && rollup.totals.reason !== "NO_DATA"
    ? { label: getReadLabel(rollup.totals), detail: rollup.totals.detail }
    : reportingCoverage(rollup.rows, capacity);
  return { dailyRates, ratios, capacity, coverage };
}

function getReadLabel(value: RepStatsValue<unknown>) { return value.kind === "protected" ? value.label : "Saved"; }

function reportingCoverage(rows: readonly ActivityOfficialRow[], capacity: RepStatsValue<RepCapacity>) {
  if (capacity.kind === "protected") return { label: capacity.label, detail: capacity.detail };
  const dates = new Set(rows.map((row) => row.date));
  const elapsed = capacity.value.elapsedDates;
  const entered = elapsed.filter((date) => dates.has(date)).length;
  const missing = elapsed.length - entered;
  return { label: entered + "/" + elapsed.length + " scheduled dates entered",
    detail: missing + " missing reporting date" + (missing === 1 ? "" : "s") + ". Missing reporting is unknown activity, never verified zero or OOO. An entered date does not prove every metric is complete." };
}
