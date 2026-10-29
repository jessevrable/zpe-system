import type { ActivityOfficialRow, ActivityRowValues } from "../activity/types";
import type { RepCapacity } from "./projection-calendar";
import type { RepStatsPeriod, RepStatsValue } from "./types";

export type ReportFormat = "whole" | "rate" | "percent" | "currency";
export type ReportStat = {
  id: string; label: string; format: ReportFormat; value: RepStatsValue<number>;
  formula: string; inputs: string; numerator?: number; denominator?: number;
};
export type ReportCoverage = {
  label: string; detail: string; enteredDates: number | undefined;
  enteredEligibleDates: number | undefined; eligibleDates: number | undefined;
};
export type ReportPeriodSummary = {
  period: RepStatsPeriod; totals: RepStatsValue<ActivityRowValues>;
  capacity: RepStatsValue<RepCapacity>; coverage: ReportCoverage;
  averages: readonly { field: keyof ActivityRowValues; value: RepStatsValue<number> }[];
};
export type ReportPrimaryMetric = {
  field: keyof ActivityRowValues; label: string; format: ReportFormat;
  total: RepStatsValue<number>; average: RepStatsValue<number>; median: RepStatsValue<number>;
  best: { value: RepStatsValue<number>; dates: readonly string[] };
};
export type ReportAnalysisField = "calls" | "talkTimeMinutes" | "policyQuotes";
export type ReportOutcome = "quotesPerDate" | "quotesPer100Calls" | "policiesPerDate"
  | "productionIncidence" | "saiPerDate" | "premiumPerDate";
export type ReportProductionField = "soldPolicies" | "soldAllstateItems" | "soldNonAllstateItems"
  | "soldAllstatePremium" | "soldNonAllstatePremium" | "totalHouseholdsSold"
  | "bundledHouseholds" | "items" | "premium";
export type ReportAnalysisSelection = {
  field: ReportAnalysisField; threshold: number; outcome: ReportOutcome; nextWeekday?: boolean;
};
export type ReportAnalysisGroup = {
  label: string; dateCount: number; enteredCount: number; outcomeEnteredCount: number;
  dates: readonly string[]; outcomeDates: readonly string[]; outcome: ReportStat;
};
export type ReportAnalysisResult = {
  kind: "computed"; selection: ReportAnalysisSelection; populationDates: readonly string[];
  sampleCount: number; excludedPairs: number; excludedNonWeekdayStarts: number; detail: string;
  high: ReportAnalysisGroup; low: ReportAnalysisGroup;
} | { kind: "protected"; label: string; detail: string };
export type ReportConcentrationSelection = {
  field: ReportProductionField; start: string; end: string;
};
export type ReportStats = ReportPeriodSummary & {
  rows: readonly ActivityOfficialRow[];
  primary: readonly ReportPrimaryMetric[];
  sections: readonly { id: "conversion" | "talk" | "household" | "premium"; label: string; stats: readonly ReportStat[] }[];
  daily: readonly { date: string; entered: boolean; values: ActivityRowValues; weight?: number }[];
  weekly: readonly ReportPeriodSummary[]; halves: readonly ReportPeriodSummary[];
  analysis?: ReportAnalysisResult; concentration?: ReportStat;
};
export type ReportComparison = {
  current: ReportPeriodSummary; prior: ReportPeriodSummary;
  metrics: readonly {
    field: keyof ActivityRowValues; label: string; format: ReportFormat;
    current: RepStatsValue<number>; prior: RepStatsValue<number>;
    delta: RepStatsValue<number>; percentChange: RepStatsValue<number>;
  }[];
};
