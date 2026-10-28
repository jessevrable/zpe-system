import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";

/** Explicit working-date intent, separate from Activity, holidays and OOO. */
export type WorkingCalendarSelection = { dateKey: string; selected: boolean; version: number };
export type WorkingCalendarHoliday = { dateKey: string; name: string };
/** Declared capacity, never evidence of attendance or completed Activity. */
export type WorkingCalendarAvailability = {
  dateKey: string;
  workingHours: number;
  standardHours: 8;
  version: number;
};
export type WorkingCalendarSnapshot = {
  userId: string;
  agencyId: string;
  repId: string;
  monthKey: string;
  today: string;
  holidays: WorkingCalendarHoliday[];
  selections: WorkingCalendarSelection[];
  availability: WorkingCalendarAvailability[];
};
export type WorkingCalendarCommand = {
  commandId: string;
  action: "SET" | "REMOVE";
  dateKey: string;
  expectedVersion: number | null;
  /** Calendar-only planning context; never permits future Activity entry. */
  monthKey?: string;
  /** Only the existing authorized Admin selected-Rep context accepts this. */
  repId?: string;
};
export type WorkingCalendarBatchCommand = {
  commandId: string;
  monthKey: string;
  repId?: string;
} & ({
  action: "SET_WORKING_DATES";
  entries: { dateKey: string; expectedVersion: number | null }[];
} | {
  action: "SET_AVAILABILITY";
  entries: { dateKey: string; expectedVersion: number | null; workingHours: number }[];
});
export type WorkingCalendarFailure = { ok: false; reason: string; message: string };
export type WorkingCalendarReadResult = { ok: true; snapshot: WorkingCalendarSnapshot } | WorkingCalendarFailure;
export type WorkingCalendarWriteResult = {
  ok: true;
  selection: WorkingCalendarSelection | null;
  changed: boolean;
  replayed: boolean;
} | WorkingCalendarFailure;
export type WorkingCalendarBatchWriteResult = {
  ok: true;
  action: WorkingCalendarBatchCommand["action"];
  monthKey: string;
  selections: WorkingCalendarSelection[];
  availability: WorkingCalendarAvailability[];
  changed: boolean;
  replayed: boolean;
} | WorkingCalendarFailure;

export function isWorkingCalendarHours(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 8 &&
    /^\d+(?:\.\d{1,2})?$/.test(String(value));
}

export function isWorkingCalendarMonthKey(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value) &&
    isCalendarDateKey(value + "-01");
}

export function isWorkingCalendarNonWorkingDate(
  dateKey: string, holidays: readonly WorkingCalendarHoliday[],
): boolean {
  if (!isCalendarDateKey(dateKey)) return false;
  const weekday = new Date(dateKey + "T00:00:00.000Z").getUTCDay();
  return weekday === 0 || weekday === 6 || holidays.some((holiday) => holiday.dateKey === dateKey);
}
