import type { AdminStatsResponse } from "../admin-stats/types";
import type { ActivityOfficialRow } from "../august-mvp-shell/activity/types";
import { getAgencyCalendarDate } from "../august-mvp-shell/activity/agency-calendar";
import { buildHomeProgressModel } from "../august-mvp-shell/activity/home-projection";
import { adaptResolvedOfficialGoal } from "../official-goals/own-goal-state";
import { projectionCalendarInputFromRead } from "../august-mvp-shell/stats/projection-calendar";
import type { WorkingCalendarSnapshot } from "../working-calendar/types";

export type HomePeriod = "today" | "yesterday" | "week" | "month";
export type HomePeriodRange = { key: HomePeriod; label: string; start: string; end: string; today: string };
export type HomeTotals = { calls: number; quotes: number; policies: number; sai: number; households: number };
export type HomeRecentEntry = HomeTotals & { repId: string; repName: string; date: string; savedAt?: string };
export type HomePyramidPath = { key: "calls" | "quotes" | "policies" | "talk"; label: string;
  actual: number | null; target: number | null; met: boolean };
export type HomeRepSummary = {
  id: string; name: string; activity: "available" | "unavailable"; periodTotals: HomeTotals | null;
  monthSai: number | null; monthHouseholds: number | null; monthGoal: number | null;
  goalStatus: "available" | "unconfigured" | "unavailable";
  positionName: string | null; projectedFinish: number | null;
  projectionContext: string | null; eligibleDays: number | null; callTarget: number | null;
  calendarStatus: "available" | "unavailable"; todayEligible: boolean | null;
  pyramidDayEligible: boolean | null;
  pyramid: HomePyramidPath[]; pyramidEarned: boolean | null; recent: HomeRecentEntry[];
  calendarNotes: { date: string; label: string }[];
};
export type HomeOverviewResponse = {
  ok: true; scope: { userId: string; agencyId: string; today: string; period: HomePeriod };
  range: HomePeriodRange; roster: { id: string; displayName: string }[];
  coverage: { complete: boolean; expected: number; read: number };
  team: HomeTotals | null; policiesPerQuote: number | null; saiPerQuote: number | null;
  reps: HomeRepSummary[]; recent: HomeRecentEntry[];
};
export type HomeSelectedResponse = {
  ok: true; scope: { userId: string; agencyId: string; today: string; period: HomePeriod; repId: string };
  range: HomePeriodRange; rep: HomeRepSummary;
};

const emptyTotals = (): HomeTotals => ({ calls: 0, quotes: 0, policies: 0, sai: 0, households: 0 });
export function addHomeTotals(left: HomeTotals, right: HomeTotals): HomeTotals {
  const result = { calls: left.calls + right.calls, quotes: left.quotes + right.quotes,
    policies: left.policies + right.policies, sai: left.sai + right.sai,
    households: left.households + right.households };
  if (Object.values(result).some((value) => !Number.isSafeInteger(value) || value < 0))
    throw new Error("Invalid Home Activity aggregate");
  return result;
}
function rowTotals(row: ActivityOfficialRow): HomeTotals {
  return { calls: row.values.calls, quotes: row.values.policyQuotes, policies: row.values.soldPolicies,
    sai: row.values.soldAllstateItems, households: row.values.totalHouseholdsSold };
}
function shiftDay(date: string, days: number): string {
  return new Date(Date.parse(`${date}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}
export function homePeriodRange(period: HomePeriod, now = new Date()): HomePeriodRange {
  const today = getAgencyCalendarDate(now);
  if (!today) throw new Error("Agency date unavailable");
  const yesterday = shiftDay(today, -1);
  const weekday = new Date(`${today}T12:00:00Z`).getUTCDay();
  const monday = shiftDay(today, -(weekday + 6) % 7);
  const start = period === "today" ? today : period === "yesterday" ? yesterday :
    period === "week" ? monday : `${today.slice(0, 7)}-01`;
  return { key: period, label: period === "today" ? "Today" : period === "yesterday" ? "Yesterday" :
    period === "week" ? "This week" : "Month to date", start,
    end: period === "yesterday" ? yesterday : today, today };
}
function periodRows(rows: readonly ActivityOfficialRow[], start: string, end: string) {
  return rows.filter((row) => row.date >= start && row.date <= end);
}
function sumRows(rows: readonly ActivityOfficialRow[]): HomeTotals {
  return rows.reduce((sum, row) => addHomeTotals(sum, rowTotals(row)), emptyTotals());
}
function eligibleDates(snapshot: WorkingCalendarSnapshot, start: string, end: string): string[] {
  const dates: string[] = [];
  for (let date = start; date <= end; date = shiftDay(date, 1)) {
    if (date.slice(0, 7) !== snapshot.monthKey) return [];
    const day = new Date(`${date}T12:00:00Z`).getUTCDay();
    const scheduled = day > 0 && day < 6 && !snapshot.holidays.some((holiday) => holiday.dateKey === date) ||
      snapshot.selections.some((selection) => selection.dateKey === date && selection.selected);
    if (scheduled && !snapshot.availability.some((item) => item.dateKey === date && item.workingHours === 0)) dates.push(date);
  }
  return dates;
}
function notes(snapshot: WorkingCalendarSnapshot, today: string) {
  const list = [
    ...snapshot.holidays.map((item) => ({ date: item.dateKey, label: item.name || "Agency holiday" })),
    ...snapshot.availability.filter((item) => item.workingHours !== 8).map((item) => ({ date: item.dateKey,
      label: item.workingHours === 0 ? "Out of office" : `${item.workingHours} planned hours` })),
    ...snapshot.selections.filter((item) => item.selected).map((item) => ({ date: item.dateKey, label: "Added workday" })),
  ];
  return list.filter((item) => item.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
}
export function summarizeHomeRep(snapshot: AdminStatsResponse, range: HomePeriodRange, now = new Date()): HomeRepSummary {
  const { target, activity, officialGoal, calendar } = snapshot;
  if (snapshot.scope.repId !== target.id || snapshot.scope.month !== range.today.slice(0, 7) ||
    snapshot.scope.date !== range.today) throw new Error("Inconsistent selected Home scope");
  const activityReady = activity.kind === "available";
  const rows = activityReady ? activity.value.filter((row) => row.activityOwnerRep.repId === target.id && row.date <= range.today) : [];
  // A foreign/malformed row is a failed read, never silently dropped from an agency total.
  if (activityReady && rows.length !== activity.value.length) throw new Error("Inconsistent selected Activity read");
  const scopedRows = periodRows(rows, range.start, range.end);
  const monthRows = periodRows(rows, `${range.today.slice(0, 7)}-01`, range.today);
  const goalReady = officialGoal.kind === "available";
  const goal = goalReady ? adaptResolvedOfficialGoal({ repId: target.id, month: range.today.slice(0, 7) }, officialGoal.value) : undefined;
  const calendarReady = calendar.kind === "available" && calendar.value.monthKey === range.today.slice(0, 7);
  if (calendarReady && (calendar.value.repId !== target.id || calendar.value.agencyId !== snapshot.scope.agencyId ||
    calendar.value.userId !== snapshot.scope.userId || calendar.value.today !== range.today))
    throw new Error("Inconsistent selected calendar scope");
  const calendarInput = projectionCalendarInputFromRead({ status: calendarReady ? "ready" : "failed",
    snapshot: calendarReady ? calendar.value : undefined });
  const progress = activityReady && goalReady ? buildHomeProgressModel({
    activityReadState: { kind: "available" }, productionActivityTruthSlice: true,
    dailyGoals: goal?.dailyGoals ?? [], goal: goal?.goal, projectionCalendar: calendarInput,
    now, repId: target.id, rows,
  }) : undefined;
  const todayRow = rows.find((row) => row.date === range.today);
  const daily = goalReady ? officialGoal.value.daily : null;
  const rawPaths: HomePyramidPath[] = [
    { key: "calls", label: "Calls", actual: activityReady ? todayRow?.values.calls ?? null : null, target: daily?.calls ?? null, met: false },
    { key: "quotes", label: "Quotes", actual: activityReady ? todayRow?.values.policyQuotes ?? null : null, target: daily?.policyQuotes ?? null, met: false },
    { key: "policies", label: "Policies", actual: activityReady ? todayRow?.values.soldPolicies ?? null : null, target: daily?.soldPolicies ?? null, met: false },
    { key: "talk", label: "Talk time", actual: activityReady ? todayRow?.values.talkTimeMinutes ?? null : null, target: daily?.talkMinutes ?? null, met: false },
  ];
  const paths = rawPaths.map((path) => ({ ...path, met: Boolean(todayRow) && path.actual !== null &&
    path.target !== null && path.actual >= path.target }));
  const eligible = calendarReady && range.start.slice(0, 7) === calendar.value.monthKey && range.end.slice(0, 7) === calendar.value.monthKey
    ? eligibleDates(calendar.value, range.start, range.end) : null;
  const todayEligible = calendarReady ? eligibleDates(calendar.value, range.today, range.today).length > 0 : null;
  const todayWeekday = new Date(`${range.today}T12:00:00Z`).getUTCDay();
  // Rep Home and GOALS-001 exclude holidays and out-of-office dates even when selected for capacity.
  const pyramidDayEligible = !calendarReady ? null : todayWeekday > 0 && todayWeekday < 6 &&
    !calendar.value.holidays.some((holiday) => holiday.dateKey === range.today) &&
    !calendar.value.availability.some((item) => item.dateKey === range.today && item.workingHours === 0);
  const periodTotals = activityReady ? sumRows(scopedRows) : null;
  const monthly = activityReady ? sumRows(monthRows) : null;
  const recent = activityReady ? scopedRows.map((row): HomeRecentEntry => ({ ...rowTotals(row), repId: target.id,
    repName: target.displayName, date: row.date, ...(row.updatedAt ? { savedAt: row.updatedAt } : {}) }))
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10) : [];
  return { id: target.id, name: target.displayName, activity: activityReady ? "available" : "unavailable",
    periodTotals, monthSai: monthly?.sai ?? null, monthHouseholds: monthly?.households ?? null,
    monthGoal: goalReady ? officialGoal.value.monthlyItems : null,
    goalStatus: !goalReady ? "unavailable" : officialGoal.value.monthlyItems === null ? "unconfigured" : "available",
    positionName: goalReady ? officialGoal.value.positionName : null,
    projectedFinish: progress?.homeProjection.kind === "computed" ? progress.homeProjection.value.wholeItems : null,
    projectionContext: progress?.homeProjection.kind === "computed" ? progress.homeProjectionWindow?.throughDate ?? null : null,
    eligibleDays: eligible?.length ?? null,
    callTarget: eligible && daily ? eligible.length * daily.calls : null,
    calendarStatus: calendarReady ? "available" : "unavailable", todayEligible, pyramidDayEligible,
    pyramid: paths, pyramidEarned: activityReady && goalReady && Boolean(daily) && pyramidDayEligible !== null
      ? pyramidDayEligible && progress?.pyramidProgress.kind === "computed" && progress.pyramidProgress.value.hit : null,
    recent, calendarNotes: calendarReady ? notes(calendar.value, range.today) : [] };
}
export function aggregateHomeOverview(reps: readonly HomeRepSummary[]) {
  const read = reps.filter((rep) => rep.periodTotals !== null).length;
  const complete = read === reps.length;
  const team = complete ? reps.reduce((sum, rep) => addHomeTotals(sum, rep.periodTotals!), emptyTotals()) : null;
  return { coverage: { complete, expected: reps.length, read }, team,
    policiesPerQuote: team && team.quotes > 0 ? 100 * team.policies / team.quotes : null,
    saiPerQuote: team && team.quotes > 0 ? team.sai / team.quotes : null,
    recent: complete ? reps.flatMap((rep) => rep.recent).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10) : [] };
}
