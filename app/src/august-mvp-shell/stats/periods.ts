import { parseDateInput } from "../activity/validation";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import type { RepStatsPeriod, WorkdayContext } from "./types";

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export const DEFAULT_WORKDAY_LIMITATION =
  "Default Monday-Friday workdays only; holiday, OOO, half-day, and full calendar support are not connected in this preview.";

export function getDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function cloneDate(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number): Date {
  const next = cloneDate(date);
  next.setDate(next.getDate() + days);
  return next;
}

function getMonthKey(date: Date): string {
  return `${date.getFullYear()}-${`${date.getMonth() + 1}`.padStart(2, "0")}`;
}

function getWeekStart(date: Date): Date {
  const day = date.getDay();
  const daysSinceMonday = (day + 6) % 7;

  return addDays(date, -daysSinceMonday);
}

function formatRange(start: Date, end: Date): string {
  if (getDateKey(start) === getDateKey(end)) {
    return dayFormatter.format(start);
  }

  return `${dayFormatter.format(start)} - ${dayFormatter.format(end)}`;
}

export function getCurrentRepStatsPeriods(now = new Date()): readonly RepStatsPeriod[] {
  const today = parseDateInput(getAgencyCalendarDate(now));
  if (!today) return [];
  const weekStart = getWeekStart(today);
  const weekEnd = addDays(weekStart, 6);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  return [
    {
      kind: "day",
      key: getDateKey(today),
      label: "Current day",
      rangeLabel: formatRange(today, today),
      startsAt: today,
      endsAt: today,
    },
    {
      kind: "week",
      key: `${getDateKey(weekStart)}_${getDateKey(weekEnd)}`,
      label: "Current week",
      rangeLabel: formatRange(weekStart, weekEnd),
      startsAt: weekStart,
      endsAt: weekEnd,
    },
    {
      kind: "month",
      key: getMonthKey(today),
      label: "Current month",
      rangeLabel: formatRange(monthStart, monthEnd),
      startsAt: monthStart,
      endsAt: monthEnd,
    },
  ] as const;
}

export function isDateValueWithinPeriod(
  dateValue: string,
  period: RepStatsPeriod,
): boolean {
  const parsed = parseDateInput(dateValue);

  if (!parsed) {
    return false;
  }

  return parsed >= period.startsAt && parsed <= period.endsAt;
}

function isDefaultWorkday(date: Date): boolean {
  const day = date.getDay();

  return day >= 1 && day <= 5;
}

export function countDefaultWorkdays(start: Date, end: Date): number {
  if (start > end) {
    return 0;
  }

  let count = 0;
  let cursor = cloneDate(start);

  while (cursor <= end) {
    if (isDefaultWorkday(cursor)) {
      count += 1;
    }

    cursor = addDays(cursor, 1);
  }

  return count;
}

export function isDefaultWorkdayDateValue(dateValue: string): boolean {
  const parsed = parseDateInput(dateValue);

  return parsed ? isDefaultWorkday(parsed) : false;
}

export function getWorkdayContext(
  period: RepStatsPeriod,
  now = new Date(),
): WorkdayContext {
  const today = parseDateInput(getAgencyCalendarDate(now));
  if (!today) return {
    totalWorkdays: 0, elapsedWorkdays: 0, remainingWorkdaysIncludingToday: 0,
    limitation: DEFAULT_WORKDAY_LIMITATION,
  };
  const periodEnd = period.endsAt;
  const elapsedEnd = today < period.startsAt ? period.startsAt : today > periodEnd ? periodEnd : today;
  const remainingStart =
    today < period.startsAt ? period.startsAt : today > periodEnd ? addDays(periodEnd, 1) : today;

  return {
    totalWorkdays: countDefaultWorkdays(period.startsAt, periodEnd),
    elapsedWorkdays: countDefaultWorkdays(period.startsAt, elapsedEnd),
    remainingWorkdaysIncludingToday: countDefaultWorkdays(remainingStart, periodEnd),
    limitation: DEFAULT_WORKDAY_LIMITATION,
  };
}
