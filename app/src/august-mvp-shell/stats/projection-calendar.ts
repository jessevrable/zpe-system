import { getAgencyCalendarDate, isCalendarDateKey } from "../activity/agency-calendar";
import { computedRepStatsValue, protectedRepStatsValue } from "./metrics";
import type { RepStatsPeriod, RepStatsValue, WorkdayContext } from "./types";

/** This input is only for official projected finish, never pyramid or pace math. */
export type RepProjectionCalendarInput =
  | {
      kind: "ready";
      monthKey: string;
      holidays: readonly { dateKey: string }[];
      selections: readonly { dateKey: string; selected: boolean }[];
    }
  | { kind: "loading" | "unavailable" };

export function projectionCalendarInputFromRead({ status, snapshot }: {
  status: "loading" | "ready" | "failed" | "protected";
  snapshot?: {
    monthKey: string;
    holidays: readonly { dateKey: string }[];
    selections: readonly { dateKey: string; selected: boolean }[];
  };
}): RepProjectionCalendarInput {
  return status === "ready" && snapshot
    ? { kind: "ready", monthKey: snapshot.monthKey, holidays: snapshot.holidays, selections: snapshot.selections }
    : { kind: status === "loading" ? "loading" : "unavailable" };
}

export function resolveRepProjectionWorkdays({ period, now, calendar }: {
  period: RepStatsPeriod;
  now: Date;
  calendar: RepProjectionCalendarInput;
}): RepStatsValue<WorkdayContext> {
  if (calendar.kind !== "ready") {
    return protectedRepStatsValue(
      calendar.kind === "loading" ? "NOT_YET_LOADED" : "PROTECTED_UNAVAILABLE",
      calendar.kind === "loading" ? "Loading" : "Unavailable",
      calendar.kind === "loading" ? "Loading workdays" : "Workdays unavailable",
    );
  }
  const today = getAgencyCalendarDate(now);
  const validMonth = /^\d{4}-(?:0[1-9]|1[0-2])$/.test(calendar.monthKey);
  if (!validMonth || calendar.monthKey !== period.key || period.kind !== "month"
    || !isCalendarDateKey(today)
    || [...calendar.holidays, ...calendar.selections].some(({ dateKey }) =>
      !isCalendarDateKey(dateKey) || dateKey.slice(0, 7) !== calendar.monthKey)
    || calendar.selections.some(({ dateKey, selected }) => selected && dateKey > today)) {
    return protectedRepStatsValue("PROTECTED_UNAVAILABLE", "Unavailable", "Workday context changed");
  }

  const holidays = new Set(calendar.holidays.map(({ dateKey }) => dateKey));
  const selected = new Set(calendar.selections.filter((item) => item.selected).map(({ dateKey }) => dateKey));
  const [year, month] = calendar.monthKey.split("-").map(Number);
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  let totalWorkdays = 0;
  let elapsedWorkdays = 0;
  let remainingWorkdaysIncludingToday = 0;
  for (let day = 1; day <= days; day += 1) {
    const date = new Date(Date.UTC(year, month - 1, day));
    const dateKey = date.toISOString().slice(0, 10);
    const weekday = date.getUTCDay() >= 1 && date.getUTCDay() <= 5;
    if (!(weekday && !holidays.has(dateKey)) && !selected.has(dateKey)) continue;
    totalWorkdays += 1;
    if (dateKey <= today) elapsedWorkdays += 1;
    if (dateKey >= today) remainingWorkdaysIncludingToday += 1;
  }
  return computedRepStatsValue({
    totalWorkdays,
    elapsedWorkdays,
    remainingWorkdaysIncludingToday,
    limitation: "Weekdays minus agency holidays, plus your added working days.",
  }, "Confirmed Rep projection workdays");
}
