// ZPE-TIME-001 owns this agency calendar; host/device timezone is not policy.
export const AGENCY_TIME_ZONE = "America/Chicago";

const agencyDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: AGENCY_TIME_ZONE,
  calendar: "gregory",
  numberingSystem: "latn",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getAgencyCalendarDate(instant = new Date()): string {
  if (!Number.isFinite(instant.getTime())) return "";
  const parts = agencyDateFormatter.formatToParts(instant);
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function isCalendarDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function getActivityEditWindow(reference: Date | string = new Date()):
  { today: string; firstEditableDay: string } | undefined {
  // A string is an already resolved agency calendar day, never a timestamp.
  const today = typeof reference === "string" ? reference : getAgencyCalendarDate(reference);
  if (!isCalendarDateKey(today)) return undefined;
  const year = Number(today.slice(0, 4));
  const monthIndex = Number(today.slice(5, 7)) - 1;
  const start = new Date(Date.UTC(year, monthIndex - 2, 1));
  return { today, firstEditableDay: start.toISOString().slice(0, 10) };
}

export function millisecondsUntilNextAgencyDay(instant = new Date()): number {
  const today = getAgencyCalendarDate(instant);
  if (!isCalendarDateKey(today)) return 60_000;
  const start = instant.getTime();
  let left = start;
  // Chicago's DST calendar days can be 23 or 25 hours, not a fixed 24 hours.
  let right = start + 27 * 60 * 60 * 1000;
  while (right - left > 1) {
    const middle = Math.floor((left + right) / 2);
    if (getAgencyCalendarDate(new Date(middle)) === today) left = middle;
    else right = middle;
  }
  return right - start;
}

export function observeAgencyCalendarDate<Timer>(
  onDate: (date: string) => void,
  clock: {
    now: () => Date;
    schedule: (callback: () => void, delay: number) => Timer;
    cancel: (timer: Timer) => void;
  },
): { refresh: () => void; stop: () => void } {
  let timer: Timer | undefined;
  let stopped = false;
  const refresh = () => {
    if (stopped) return;
    if (timer !== undefined) clock.cancel(timer);
    const now = clock.now();
    onDate(getAgencyCalendarDate(now));
    timer = clock.schedule(refresh, millisecondsUntilNextAgencyDay(now) + 1);
  };
  refresh();
  return {
    refresh,
    stop: () => {
      stopped = true;
      if (timer !== undefined) clock.cancel(timer);
    },
  };
}
