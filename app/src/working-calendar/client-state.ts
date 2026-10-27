import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";
import type { WorkingCalendarSnapshot, WorkingCalendarWriteResult } from "./types";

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
      !Array.isArray(snapshot.holidays) || !Array.isArray(snapshot.selections)) return false;
  const holidayDates = new Set<string>();
  const selectionDates = new Set<string>();
  const inMonth = (date: unknown): date is string => typeof date === "string" &&
    isCalendarDateKey(date) && date.slice(0, 7) === scope.monthKey;
  return snapshot.holidays.every((holiday) => {
    if (!holiday || !inMonth(holiday.dateKey) || typeof holiday.name !== "string" || !holiday.name.trim() ||
        holidayDates.has(holiday.dateKey)) return false;
    holidayDates.add(holiday.dateKey);
    return true;
  }) && snapshot.selections.every((selection) => {
    if (!selection || !inMonth(selection.dateKey) || selection.dateKey > scope.today || typeof selection.selected !== "boolean" ||
        !Number.isSafeInteger(selection.version) || selection.version < 1 || selectionDates.has(selection.dateKey)) return false;
    selectionDates.add(selection.dateKey);
    return true;
  });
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
