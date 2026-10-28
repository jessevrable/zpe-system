import { getActivityEditWindow, isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";
import { isWorkingCalendarNonWorkingDate, type WorkingCalendarSnapshot } from "./types";

export type CalendarPlanningDay = {
  dateKey: string;
  label: string;
  nonWorking: boolean;
  selected: boolean;
  eligible: boolean;
  future: boolean;
  hours: number;
  declared: boolean;
  holiday?: string;
};
const label = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });

/** A complete month checklist; visible/saved Activity never determines eligibility. */
export function calendarPlanningDays(snapshot: WorkingCalendarSnapshot, { selectedAdminTarget = false } = {}): CalendarPlanningDay[] {
  const window = getActivityEditWindow(snapshot.today);
  if (!window || !isCalendarDateKey(snapshot.monthKey + "-01")) return [];
  const [year, month] = snapshot.monthKey.split("-").map(Number);
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(Date.UTC(year, month - 1, index + 1));
    const dateKey = date.toISOString().slice(0, 10);
    const availability = snapshot.availability.find((entry) => entry.dateKey === dateKey);
    return { dateKey, label: label.format(date),
      nonWorking: isWorkingCalendarNonWorkingDate(dateKey, snapshot.holidays),
      selected: snapshot.selections.some((entry) => entry.dateKey === dateKey && entry.selected),
      eligible: (selectedAdminTarget || dateKey >= window.firstEditableDay) && snapshot.monthKey <= snapshot.today.slice(0, 7),
      future: dateKey > snapshot.today,
      hours: availability?.workingHours ?? 8, declared: Boolean(availability),
      holiday: snapshot.holidays.find((entry) => entry.dateKey === dateKey)?.name };
  });
}
