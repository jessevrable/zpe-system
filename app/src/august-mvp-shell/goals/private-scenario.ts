import { activityMetricFields } from "../activity/validation";
import type { ActivityNumericFieldKey, ActivityOfficialRow } from "../activity/types";
import type { WorkingCalendarSnapshot } from "../../working-calendar/types";
import { isCalendarDateKey } from "../activity/agency-calendar";

export const SCENARIO_WINDOWS = [1, 3, 12] as const;
export type ScenarioWindow = typeof SCENARIO_WINDOWS[number];
export type ScenarioCadence = "MONTHLY_TOTAL" | "PER_FULL_WORKDAY";
export type ScenarioAssumption = {
  metric: ActivityNumericFieldKey;
  amount: number;
  cadence: ScenarioCadence;
  windowMonths: ScenarioWindow;
};
export const SCENARIO_METRICS = activityMetricFields.map((field) =>
  ({ field: field.key, label: field.label, kind: field.kind }));

export function validScenarioAssumption(value: unknown): value is ScenarioAssumption {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return Object.keys(item).every((key) => ["metric", "amount", "cadence", "windowMonths"].includes(key)) &&
    SCENARIO_METRICS.some((metric) => metric.field === item.metric) &&
    typeof item.amount === "number" && Number.isFinite(item.amount) && item.amount >= 0 &&
    (item.cadence === "MONTHLY_TOTAL" || item.cadence === "PER_FULL_WORKDAY") &&
    SCENARIO_WINDOWS.includes(item.windowMonths as ScenarioWindow);
}

export function scenarioWindow(month: string, count: ScenarioWindow) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("INVALID_MONTH");
  const [year, number] = month.split("-").map(Number);
  const start = new Date(Date.UTC(year, number - count - 1, 1)).toISOString().slice(0, 10);
  const end = new Date(Date.UTC(year, number - 1, 0)).toISOString().slice(0, 10);
  return { start, end, monthCount: count };
}

const validRow = (row: ActivityOfficialRow, repId: string) =>
  row.activityOwnerRep.repId === repId && row.productionPersistence === true &&
  (row.status === "PRODUCTION_OFFICIAL_ACCEPTED" || row.status === "PRODUCTION_OFFICIAL_UPDATED") &&
  isCalendarDateKey(row.date) && SCENARIO_METRICS.every((metric) => {
    const value = row.values[metric.field];
    return Number.isFinite(value) && value >= 0 && (metric.kind !== "whole" || Number.isSafeInteger(value));
  });

function missingDetail(row: ActivityOfficialRow, metric: ActivityNumericFieldKey) {
  if (metric === "soldAllstatePremium" && row.values.soldAllstateItems > 0)
    return !row.detailCompletion.soldAllstatePremiumProvided;
  if (metric === "soldNonAllstatePremium" && row.values.soldNonAllstateItems > 0)
    return !row.detailCompletion.soldNonAllstatePremiumProvided;
  if ((metric === "totalHouseholdsSold" || metric === "bundledHouseholds") &&
    row.values.totalHouseholdsSold >= 3) return !row.detailCompletion.householdDetailProvided;
  return false;
}

export function scenarioCapacity(calendars: readonly WorkingCalendarSnapshot[], start: string, end: string) {
  const byMonth = new Map(calendars.map((calendar) => [calendar.monthKey, calendar]));
  let fullWorkdays = 0;
  let eligibleDates = 0;
  for (let cursor = new Date(start + "T00:00:00Z"); cursor.toISOString().slice(0, 10) <= end;
    cursor = new Date(cursor.getTime() + 86_400_000)) {
    const day = cursor.toISOString().slice(0, 10);
    const calendar = byMonth.get(day.slice(0, 7));
    if (!calendar) return null;
    const weekday = cursor.getUTCDay() >= 1 && cursor.getUTCDay() <= 5;
    const selected = calendar.selections.find((item) => item.dateKey === day)?.selected === true;
    const holiday = calendar.holidays.some((item) => item.dateKey === day);
    if ((!weekday || holiday) && !selected) continue;
    const availability = calendar.availability.find((item) => item.dateKey === day);
    const weight = availability ? availability.workingHours / 8 : 1;
    if (!Number.isFinite(weight) || weight < 0 || weight > 1) return null;
    if (weight > 0) eligibleDates++;
    fullWorkdays += weight;
  }
  return { fullWorkdays, eligibleDates };
}

export function calculatePrivateScenario(input: {
  assumption: ScenarioAssumption; today: string; repId: string;
  rows: readonly ActivityOfficialRow[]; calendars: readonly WorkingCalendarSnapshot[];
}) {
  const { assumption, today, repId, rows, calendars } = input;
  if (!isCalendarDateKey(today) || !validScenarioAssumption(assumption) ||
    rows.some((row) => !validRow(row, repId))) return { kind: "protected" as const, reason: "INVALID_SOURCE" };
  const month = today.slice(0, 7);
  const window = scenarioWindow(month, assumption.windowMonths);
  const monthEnd = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 0)).toISOString().slice(0, 10);
  const history = rows.filter((row) => row.date >= window.start && row.date <= window.end);
  const current = rows.filter((row) => row.date >= month + "-01" && row.date < today);
  const enteredDates = new Set(history.filter((row) => SCENARIO_METRICS.some((metric) => row.values[metric.field] > 0))
    .map((row) => row.date)).size;
  const historyCapacity = scenarioCapacity(calendars, window.start, window.end);
  const futureCapacity = scenarioCapacity(calendars, today, monthEnd);
  if (!historyCapacity || !futureCapacity) return { kind: "protected" as const, reason: "CALENDAR_UNAVAILABLE", window, enteredDates };
  const coverage = { enteredDates, requiredEnteredDates: 10, historyEligibleDates: historyCapacity.eligibleDates,
    historyFullWorkdays: historyCapacity.fullWorkdays, futureFullWorkdays: futureCapacity.fullWorkdays,
    futureEligibleDates: futureCapacity.eligibleDates };
  if (enteredDates < 10) return { kind: "locked" as const, window, coverage };
  const driver = assumption.metric;
  const driverDetailsMissing = history.some((row) => missingDetail(row, driver));
  const historicalDriver = history.reduce((total, row) => total + row.values[driver], 0);
  const actualDriver = current.reduce((total, row) => total + row.values[driver], 0);
  const plannedDriver = assumption.cadence === "MONTHLY_TOTAL"
    ? Math.max(0, assumption.amount - actualDriver) : assumption.amount * futureCapacity.fullWorkdays;
  if (![historicalDriver, actualDriver, plannedDriver].every(Number.isFinite))
    return { kind: "protected" as const, reason: "OVERFLOW", window, coverage };
  if (assumption.cadence === "MONTHLY_TOTAL" && plannedDriver > 0 && futureCapacity.fullWorkdays === 0)
    return { kind: "protected" as const, reason: "ZERO_CAPACITY", window, coverage,
      startingActualThroughYesterday: actualDriver, goalGap: plannedDriver };
  const outputs = SCENARIO_METRICS.map((metric) => {
    const actual = current.reduce((total, row) => total + row.values[metric.field], 0);
    if (!Number.isFinite(actual) || metric.field === driver && !Number.isFinite(actual + plannedDriver)) return {
      metric: metric.field, kind: "protected" as const, reason: "OVERFLOW", historyDetailCoverage: 0 };
    const currentDetailMissing = current.some((row) => missingDetail(row, metric.field));
    if (currentDetailMissing) return { metric: metric.field, kind: "protected" as const,
      reason: "MISSING_CURRENT_DETAIL", historyDetailCoverage: history.length -
        history.filter((row) => missingDetail(row, metric.field)).length };
    if (metric.field === driver) return { metric: metric.field, kind: "computed" as const,
      actualThroughYesterday: actual, plannedFromToday: plannedDriver, monthEnd: actual + plannedDriver,
      historyDetailCoverage: history.length - history.filter((row) => missingDetail(row, metric.field)).length };
    const detailCoverage = history.length - history.filter((row) => missingDetail(row, metric.field)).length;
    const historicalOutput = history.reduce((total, row) => total + row.values[metric.field], 0);
    const reason = driverDetailsMissing || detailCoverage < history.length ? "MISSING_DETAIL"
      : historicalDriver <= 0 ? "ZERO_DENOMINATOR" :
      ![historicalOutput, actual].every(Number.isFinite) ? "INVALID_VALUE" : null;
    if (reason) return { metric: metric.field, kind: "protected" as const, reason, historyDetailCoverage: detailCoverage };
    const planned = plannedDriver * (historicalOutput / historicalDriver);
    if (!Number.isFinite(planned) || !Number.isFinite(actual + planned)) return {
      metric: metric.field, kind: "protected" as const, reason: "OVERFLOW", historyDetailCoverage: detailCoverage };
    return { metric: metric.field, kind: "computed" as const, actualThroughYesterday: actual,
      plannedFromToday: planned, monthEnd: actual + planned, historyDetailCoverage: detailCoverage };
  });
  return { kind: "computed" as const, window, coverage, historyRows: history.length, selectedMetric: driver,
    startingActualThroughYesterday: actualDriver, plannedFromBeginningOfToday: plannedDriver, outputs };
}
