import { getAgencyCalendarDate, isCalendarDateKey } from "../activity/agency-calendar";
import { isWorkingCalendarHours } from "../../working-calendar/types";
import { computedRepStatsValue, protectedRepStatsValue } from "./metrics";
import { getDateKey } from "./periods";
import type { RepStatsPeriod, RepStatsValue, WorkdayContext } from "./types";

type CalendarMonth = {
  monthKey: string;
  holidays: readonly { dateKey: string }[];
  selections: readonly { dateKey: string; selected: boolean }[];
  availability: readonly { dateKey: string; workingHours: number; standardHours: 8 }[];
};
/** Named consumers only: official projected finish and recorded Stats daily rates. */
export type RepProjectionCalendarInput = ({ kind: "ready" } & CalendarMonth)
  | { kind: "loading" | "unavailable" };
export type RepCapacityCalendarInput = { kind: "ready"; months: readonly CalendarMonth[] }
  | { kind: "loading" | "unavailable" };
export type RepCapacity = WorkdayContext & { elapsedDates: readonly string[] };

export function projectionCalendarInputFromRead({ status, snapshot }: {
  status: "loading" | "ready" | "failed" | "protected";
  snapshot?: CalendarMonth;
}): RepProjectionCalendarInput {
  return status === "ready" && snapshot
    ? { kind: "ready", monthKey: snapshot.monthKey, holidays: snapshot.holidays,
        selections: snapshot.selections, availability: snapshot.availability }
    : { kind: status === "loading" ? "loading" : "unavailable" };
}

export function combineRepCalendarMonths(inputs: readonly RepProjectionCalendarInput[]): RepCapacityCalendarInput {
  if (inputs.some((input) => input.kind === "unavailable")) return { kind: "unavailable" };
  if (inputs.some((input) => input.kind === "loading")) return { kind: "loading" };
  return { kind: "ready", months: inputs.flatMap((input) => input.kind === "ready" ? [input] : []) };
}

const unavailable = () => protectedRepStatsValue<RepCapacity>(
  "PROTECTED_UNAVAILABLE", "Unavailable", "Workdays unavailable");

function validMonth(month: CalendarMonth): boolean {
  if (!/^\d{4}-(?:0[1-9]|1[0-2])$/.test(month.monthKey)
    || !Array.isArray(month.holidays) || !Array.isArray(month.selections) || !Array.isArray(month.availability)) return false;
  const inMonth = (dateKey: string) => isCalendarDateKey(dateKey) && dateKey.slice(0, 7) === month.monthKey;
  const seenAvailability = new Set<string>();
  return month.holidays.every((item) => inMonth(item.dateKey))
    && month.selections.every((item) => inMonth(item.dateKey) && typeof item.selected === "boolean")
    && month.availability.every((item) => {
      if (!inMonth(item.dateKey) || seenAvailability.has(item.dateKey) || item.standardHours !== 8
        || !isWorkingCalendarHours(item.workingHours)) return false;
      seenAvailability.add(item.dateKey);
      return true;
    });
}

/** Complete requested range is mandatory, including a Monday WTD in the prior month. */
export function resolveRepPeriodCapacity({ period, now, calendar }: {
  period: RepStatsPeriod; now: Date; calendar: RepCapacityCalendarInput;
}): RepStatsValue<RepCapacity> {
  if (calendar.kind !== "ready") return calendar.kind === "loading"
    ? protectedRepStatsValue("NOT_YET_LOADED", "Loading", "Loading calendar and availability.") : unavailable();
  const today = getAgencyCalendarDate(now);
  const first = getDateKey(period.startsAt), last = getDateKey(period.endsAt);
  if (!isCalendarDateKey(today) || !isCalendarDateKey(first) || !isCalendarDateKey(last) || first > last
    || !calendar.months.every(validMonth)) return unavailable();
  const months = new Map(calendar.months.map((month) => [month.monthKey, month]));
  if (months.size !== calendar.months.length) return unavailable();
  let totalWorkdays = 0, elapsedWorkdays = 0, remainingWorkdaysIncludingToday = 0;
  const elapsedDates: string[] = [];
  for (let cursor = new Date(first + "T00:00:00.000Z"); cursor.toISOString().slice(0, 10) <= last;
    cursor = new Date(cursor.getTime() + 86_400_000)) {
    const dateKey = cursor.toISOString().slice(0, 10);
    const month = months.get(dateKey.slice(0, 7));
    if (!month) return unavailable();
    const weekday = cursor.getUTCDay() >= 1 && cursor.getUTCDay() <= 5;
    const eligible = weekday && !month.holidays.some((item) => item.dateKey === dateKey)
      || month.selections.some((item) => item.dateKey === dateKey && item.selected);
    if (!eligible) continue;
    const declaration = month.availability.find((item) => item.dateKey === dateKey);
    const weight = declaration ? declaration.workingHours / declaration.standardHours : 1;
    totalWorkdays += weight;
    if (dateKey <= today) { elapsedWorkdays += weight; if (weight > 0) elapsedDates.push(dateKey); }
    if (dateKey >= today) remainingWorkdaysIncludingToday += weight;
  }
  return computedRepStatsValue({ totalWorkdays, elapsedWorkdays, remainingWorkdaysIncludingToday, elapsedDates,
    limitation: "Scheduled weekdays minus agency holidays, plus your added days; declared working hours / 8. Missing Activity retains scheduled capacity.",
  }, "Confirmed Rep calendar and working-hour capacity");
}

export function resolveRepProjectionWorkdays({ period, now, calendar }: {
  period: RepStatsPeriod; now: Date; calendar: RepProjectionCalendarInput;
}): RepStatsValue<WorkdayContext> {
  if (period.kind !== "month" || calendar.kind === "ready" && calendar.monthKey !== period.key) return unavailable();
  return resolveRepPeriodCapacity({ period, now, calendar: calendar.kind === "ready"
    ? { kind: "ready", months: [calendar] } : calendar });
}
