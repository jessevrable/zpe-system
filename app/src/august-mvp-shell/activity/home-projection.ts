import { AGENCY_TIME_ZONE, getAgencyCalendarDate, isCalendarDateKey } from "./agency-calendar";
import { computedRepStatsValue, protectedRepStatsValue, sumActivityRows } from "../stats/metrics";
import { buildPersonalProgressModel, type PersonalProgressModel } from "../stats/personal-progress";
import { resolveRepProjectionWorkdays } from "../stats/projection-calendar";
import type { OfficialProjectionComputed, RepStatsValue } from "../stats/types";

// B092: one Home-only policy value; Stats keeps its existing today-inclusive rule.
export const HOME_PROJECTION_CUTOFF = { hour: 17, minute: 0 } as const;
export const HOME_PROJECTION_CUTOFF_LABEL = `${HOME_PROJECTION_CUTOFF.hour % 12 || 12}${
  HOME_PROJECTION_CUTOFF.minute ? `:${String(HOME_PROJECTION_CUTOFF.minute).padStart(2, "0")}` : ""
} ${HOME_PROJECTION_CUTOFF.hour >= 12 ? "p.m." : "a.m."} Central`;
const agencyTime = new Intl.DateTimeFormat("en-US", {
  timeZone: AGENCY_TIME_ZONE, hourCycle: "h23", hour: "2-digit", minute: "2-digit",
});
export type HomeProjectionWindow = { today: string; throughDate: string; includesToday: boolean };
export type HomeProjectionComputed = OfficialProjectionComputed & { actual: number; wholeItems: number };
export type HomeProgressModel = PersonalProgressModel & {
  homeProjection: RepStatsValue<HomeProjectionComputed>;
  homeProjectionWindow: HomeProjectionWindow | undefined;
};

export function getHomeProjectionWindow(now: Date): HomeProjectionWindow | undefined {
  const today = getAgencyCalendarDate(now);
  if (!isCalendarDateKey(today)) return undefined;
  const parts = agencyTime.formatToParts(now);
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  const minute = Number(parts.find((part) => part.type === "minute")?.value);
  const includesToday = hour * 60 + minute >= HOME_PROJECTION_CUTOFF.hour * 60 + HOME_PROJECTION_CUTOFF.minute;
  // Shift a calendar key, not a Chicago instant: DST days need not be 24 hours.
  const yesterday = new Date(new Date(`${today}T00:00:00Z`).getTime() - 86_400_000).toISOString().slice(0, 10);
  return { today, throughDate: includesToday ? today : yesterday, includesToday };
}

function windowKey(now: Date): string {
  const window = getHomeProjectionWindow(now);
  return window ? `${window.today}:${window.throughDate}` : "invalid";
}

export function millisecondsUntilHomeProjectionChange(now: Date): number {
  if (!Number.isFinite(now.getTime())) return 60_000;
  const key = windowKey(now), start = now.getTime();
  let left = start, right = start + 27 * 60 * 60 * 1000;
  while (right - left > 1) {
    const middle = Math.floor((left + right) / 2);
    if (windowKey(new Date(middle)) === key) left = middle;
    else right = middle;
  }
  return right - start;
}

export function observeHomeProjectionClock<Timer>(onNow: (now: Date) => void, clock: {
  now: () => Date; schedule: (callback: () => void, delay: number) => Timer; cancel: (timer: Timer) => void;
}): { refresh: () => void; stop: () => void } {
  let timer: Timer | undefined, stopped = false;
  const refresh = () => {
    if (stopped) return;
    if (timer !== undefined) clock.cancel(timer);
    const now = clock.now();
    onNow(now);
    timer = clock.schedule(refresh, millisecondsUntilHomeProjectionChange(now) + 1);
  };
  refresh();
  return { refresh, stop: () => { stopped = true; if (timer !== undefined) clock.cancel(timer); } };
}

/** Reuse the confirmed shared inputs and protections, without changing Stats. */
export function buildHomeProgressModel(input: Parameters<typeof buildPersonalProgressModel>[0]): HomeProgressModel {
  const model = buildPersonalProgressModel(input);
  const window = getHomeProjectionWindow(input.now);
  const verified = model.goalProgress.officialProjection;
  let projection: RepStatsValue<HomeProjectionComputed>;
  if (verified?.kind === "protected") projection = verified;
  else if (!verified || !window || !input.goal || !input.projectionCalendar || !model.monthRollup) {
    projection = model.goalProgress.kind === "protected" ? model.goalProgress
      : protectedRepStatsValue("PROTECTED_UNAVAILABLE", "Unavailable", "Confirmed projection inputs are unavailable.");
  } else {
    // This resolver consumes only the agency date of its instant. UTC noon is
    // on the requested Chicago date in both CST and CDT, with no host TZ math.
    const capacity = resolveRepProjectionWorkdays({ period: model.monthRollup.period,
      now: new Date(`${window.throughDate}T12:00:00Z`), calendar: input.projectionCalendar });
    if (capacity.kind === "protected") projection = capacity;
    else {
      // Declared hours have two decimal places. Integer hundredths of an hour
      // avoid a binary sum turning an integral forecast into e.g. 23.9999999.
      const totalUnits = Math.round(capacity.value.totalWorkdays * 800);
      const elapsedUnits = Math.round(capacity.value.elapsedWorkdays * 800);
      if (totalUnits <= 0 || elapsedUnits <= 0) {
        projection = protectedRepStatsValue("NOT_COMPUTABLE", "Unavailable", "No completed workdays yet.");
      } else {
        const actual = sumActivityRows(model.monthRows.filter((row) => row.date <= window.throughDate)).soldAllstateItems;
        const projectedFinish = actual * totalUnits / elapsedUnits;
        projection = computedRepStatsValue({ actual, projectedFinish, wholeItems: Math.floor(projectedFinish),
          projectedGapOrSurplus: projectedFinish - input.goal.targetValue,
          workdays: { totalWorkdays: totalUnits / 800, elapsedWorkdays: elapsedUnits / 800,
            remainingWorkdaysIncludingToday: verified.value.workdays.remainingWorkdaysIncludingToday,
            limitation: capacity.value.limitation },
        }, `Saved Activity and scheduled capacity through ${window.throughDate}; Home's ${HOME_PROJECTION_CUTOFF_LABEL} cutoff.`,
        verified.productionActivityTruthSlice);
      }
    }
  }
  return { ...model, homeProjection: projection, homeProjectionWindow: window };
}
