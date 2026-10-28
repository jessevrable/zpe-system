import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";
import type { WorkingCalendarBatchCommand, WorkingCalendarBatchWriteResult, WorkingCalendarSnapshot, WorkingCalendarWriteResult } from "./types";
import { isWorkingCalendarHours } from "./types";

export type WorkingCalendarReadScope = {
  userId: string;
  agencyId: string;
  repId: string;
  monthKey: string;
  today: string;
};

export function workingCalendarScopeKey(scope: WorkingCalendarReadScope): string {
  return JSON.stringify([scope.userId, scope.agencyId, scope.repId, scope.monthKey, scope.today]);
}

/** A response establishes only the exact verified context/date requested. */
export function matchesWorkingCalendarSnapshot(value: unknown, scope: WorkingCalendarReadScope): value is WorkingCalendarSnapshot {
  if (!value || typeof value !== "object") return false;
  const snapshot = value as Partial<WorkingCalendarSnapshot>;
  if (snapshot.userId !== scope.userId || snapshot.agencyId !== scope.agencyId ||
      snapshot.repId !== scope.repId || snapshot.monthKey !== scope.monthKey || snapshot.today !== scope.today ||
      !Array.isArray(snapshot.holidays) || !Array.isArray(snapshot.selections) || !Array.isArray(snapshot.availability)) return false;
  const holidayDates = new Set<string>();
  const selectionDates = new Set<string>();
  const availabilityDates = new Set<string>();
  const inMonth = (date: unknown): date is string => typeof date === "string" &&
    isCalendarDateKey(date) && date.slice(0, 7) === scope.monthKey;
  return snapshot.holidays.every((holiday) => {
    if (!holiday || !inMonth(holiday.dateKey) || typeof holiday.name !== "string" || !holiday.name.trim() ||
        holidayDates.has(holiday.dateKey)) return false;
    holidayDates.add(holiday.dateKey);
    return true;
  }) && snapshot.selections.every((selection) => {
    if (!selection || !inMonth(selection.dateKey) || typeof selection.selected !== "boolean" ||
        !Number.isSafeInteger(selection.version) || selection.version < 1 || selectionDates.has(selection.dateKey)) return false;
    selectionDates.add(selection.dateKey);
    return true;
  }) && snapshot.availability.every((entry) => {
    if (!entry || !inMonth(entry.dateKey) || !validWorkingHours(entry.workingHours) || entry.standardHours !== 8 ||
        !Number.isSafeInteger(entry.version) || entry.version < 1 || availabilityDates.has(entry.dateKey)) return false;
    availabilityDates.add(entry.dateKey);
    return true;
  });
}

export function validWorkingHours(value: unknown): value is number {
  return isWorkingCalendarHours(value);
}

export const WORKING_CALENDAR_CHANGED = "zpe:working-calendar-changed";

/** An incomplete success body is an uncertain write, never a confirmation. */
export function matchesWorkingCalendarWriteResult(value: unknown, dateKey: string, selected: boolean):
  value is Extract<WorkingCalendarWriteResult, { ok: true }> {
  if (!value || typeof value !== "object") return false;
  const result = value as Partial<Extract<WorkingCalendarWriteResult, { ok: true }>>;
  if (result.ok !== true || typeof result.changed !== "boolean" || typeof result.replayed !== "boolean") return false;
  if (result.selection === null) return !selected && result.changed === false;
  return Boolean(result.selection && result.selection.dateKey === dateKey && result.selection.selected === selected &&
    Number.isSafeInteger(result.selection.version) && result.selection.version >= 1);
}

/** Every submitted date must be confirmed, including equivalent no-op values. */
export function matchesWorkingCalendarBatchResult(value: unknown, command: WorkingCalendarBatchCommand):
  value is Extract<WorkingCalendarBatchWriteResult, { ok: true }> {
  if (!value || typeof value !== "object") return false;
  const result = value as Partial<Extract<WorkingCalendarBatchWriteResult, { ok: true }>>;
  if (result.ok !== true || result.action !== command.action || result.monthKey !== command.monthKey ||
      typeof result.changed !== "boolean" || typeof result.replayed !== "boolean" ||
      (result.replayed && result.changed) || !Array.isArray(result.selections) || !Array.isArray(result.availability)) return false;
  const dates = new Set<string>();
  const relevant = command.action === "SET_WORKING_DATES" ? result.selections : result.availability;
  if (relevant.length !== command.entries.length ||
      (command.action === "SET_WORKING_DATES" ? result.availability : result.selections).length !== 0) return false;
  return relevant.every((entry) => {
    if (!entry || typeof entry !== "object") return false;
    const expected = command.entries.find((item) => item.dateKey === entry.dateKey);
    if (!expected || dates.has(entry.dateKey) || !Number.isSafeInteger(entry.version) || entry.version < 1 ||
        (entry.version !== (expected.expectedVersion ?? 0) + 1 && entry.version !== expected.expectedVersion) ||
        (!result.changed && !result.replayed && entry.version !== expected.expectedVersion)) return false;
    dates.add(entry.dateKey);
    return command.action === "SET_WORKING_DATES"
      ? "selected" in entry && entry.selected === true
      : "workingHours" in entry && entry.standardHours === 8 && validWorkingHours(entry.workingHours) &&
        "workingHours" in expected && entry.workingHours === expected.workingHours;
  });
}
