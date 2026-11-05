import { getAgencyCalendarDate, isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";

export type DailyThresholds = {
  calls: number;
  policyQuotes: number;
  soldPolicies: number;
  talkMinutes: number;
};
export type PositionDefaults = { monthlyItems: number; daily: DailyThresholds };
export type DatedValue<T> = { effectiveMonth: string; value: T };
export type PerformancePosition = {
  id: string;
  name: string;
  version: number;
  history: DatedValue<PositionDefaults>[];
};
export function performancePositionsVersion(positions: readonly PerformancePosition[]): string {
  return positions.map((position) => `${position.id}:${position.version}`).sort().join("|");
}
export type VersionedHistory<T> = {
  version: number;
  history: DatedValue<T>[];
};
export type RepGoalValue = {
  monthlyItems: number | null;
  daily: DailyThresholds | null;
};
export type AgencyTargetValue = {
  allstateItems: number | null;
  vcItems: number | null;
};
export type ReportStream = "ALLSTATE" | "VC";
export type AgencyReport = {
  stream: ReportStream;
  submissionDay: string;
  coverageDate: string;
  periodMonth: string;
  items: number;
  version: number;
  correctionCount: number;
};
export type QualifyingActivity = { key: string; date: string; soldAllstateItems: number };

export const DEFAULT_POSITIONS: readonly PerformancePosition[] = [
  { id: "executive-service-manager", name: "Executive Service Manager", version: 0,
    history: [{ effectiveMonth: "0000-01", value: { monthlyItems: 40,
      daily: { calls: 100, policyQuotes: 5, soldPolicies: 2, talkMinutes: 180 } } }] },
  { id: "executive-account-manager", name: "Executive Account Manager", version: 0,
    history: [{ effectiveMonth: "0000-01", value: { monthlyItems: 40,
      daily: { calls: 250, policyQuotes: 5, soldPolicies: 2, talkMinutes: 180 } } }] },
];

export function isMonthKey(value: string): boolean {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}
export function agencyMonth(now = new Date()): string {
  return getAgencyCalendarDate(now).slice(0, 7);
}
export function nextMonth(month: string): string {
  if (!isMonthKey(month)) throw new Error("INVALID_MONTH");
  return new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 1)).toISOString().slice(0, 7);
}
export function previousDay(date: string): string {
  if (!isCalendarDateKey(date)) throw new Error("INVALID_DATE");
  return new Date(Date.parse(date + "T00:00:00Z") - 86_400_000).toISOString().slice(0, 10);
}
export function editableMonth(month: string, current = agencyMonth()): boolean {
  return month === current || month === nextMonth(current);
}
export function nonNegativeItems(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000;
}
export function validDaily(value: unknown): value is DailyThresholds {
  if (!value || typeof value !== "object") return false;
  const daily = value as Partial<DailyThresholds>;
  return nonNegativeItems(daily.calls) && nonNegativeItems(daily.policyQuotes) &&
    nonNegativeItems(daily.soldPolicies) && nonNegativeItems(daily.talkMinutes);
}
export function selectDated<T>(history: readonly DatedValue<T>[], month: string): T | undefined {
  return history.filter((entry) => entry.effectiveMonth <= month)
    .sort((a, b) => a.effectiveMonth.localeCompare(b.effectiveMonth)).at(-1)?.value;
}
export function upsertDated<T>(history: readonly DatedValue<T>[], effectiveMonth: string, value: T): DatedValue<T>[] {
  return [...history.filter((entry) => entry.effectiveMonth !== effectiveMonth), { effectiveMonth, value }]
    .sort((a, b) => a.effectiveMonth.localeCompare(b.effectiveMonth));
}
export function resolveRepGoals(
  month: string,
  positions: readonly PerformancePosition[],
  assignment: VersionedHistory<string | null> | undefined,
  individual: VersionedHistory<RepGoalValue> | undefined,
  launchMonth: string | null = null,
) {
  const positionId = assignment && selectDated(assignment.history, month);
  const position = positions.find((candidate) => candidate.id === positionId);
  const defaults = position && selectDated(position.history, month);
  const override = individual && selectDated(individual.history, month);
  return {
    positionId: position?.id ?? null,
    positionName: position?.name ?? null,
    monthlyItems: override?.monthlyItems ?? defaults?.monthlyItems ?? null,
    daily: launchMonth && month >= launchMonth ? defaults?.daily ?? null : override?.daily ?? defaults?.daily ?? null,
    monthlySource: override?.monthlyItems != null ? "INDIVIDUAL" : defaults ? "POSITION" : "UNCONFIGURED",
  };
}
export function selectLatestReport(reports: readonly AgencyReport[], stream: ReportStream, month: string): AgencyReport | undefined {
  return reports.filter((report) => report.stream === stream && report.periodMonth === month &&
    report.coverageDate.startsWith(month))
    .sort((a, b) => a.coverageDate.localeCompare(b.coverageDate) ||
      a.submissionDay.localeCompare(b.submissionDay)).at(-1);
}
export function reconcileAgencyActuals(
  month: string,
  reports: readonly AgencyReport[],
  activity: readonly QualifyingActivity[],
  today = getAgencyCalendarDate(),
) {
  const allstateReport = selectLatestReport(reports, "ALLSTATE", month);
  const vcReport = selectLatestReport(reports, "VC", month);
  const seen = new Set<string>();
  let additions = 0;
  let newestAllstateDate: string | null = null;
  for (const row of activity) {
    if (seen.has(row.key) || !row.date.startsWith(month) || row.date > today ||
      !nonNegativeItems(row.soldAllstateItems)) continue;
    seen.add(row.key);
    if (row.soldAllstateItems > 0 && (!newestAllstateDate || row.date > newestAllstateDate))
      newestAllstateDate = row.date;
    if (!allstateReport || row.date > allstateReport.coverageDate) additions += row.soldAllstateItems;
  }
  return {
    allstate: {
      items: (allstateReport?.items ?? 0) + additions,
      baselineItems: allstateReport?.items ?? null,
      coverageDate: allstateReport?.coverageDate ?? null,
      additions,
      officialReport: Boolean(allstateReport),
    },
    vc: {
      items: vcReport?.items ?? 0,
      coverageDate: vcReport?.coverageDate ?? null,
      officialReport: Boolean(vcReport),
      mayLagAllstate: Boolean(newestAllstateDate && (!vcReport || newestAllstateDate > vcReport.coverageDate)),
    },
  };
}
