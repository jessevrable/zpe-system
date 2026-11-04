import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";

export type CompetitionWeekWindow = { startDate: string; endDate: string };
const dateAt = (milliseconds: number) => new Date(milliseconds).toISOString().slice(0, 10);
/** Civil date arithmetic after the server resolves the agency day; DST never adds or removes a date. */
export function competitionWeekWindow(today: string): CompetitionWeekWindow {
  if (!isCalendarDateKey(today)) throw new Error("Invalid agency date.");
  const milliseconds = Date.parse(today + "T00:00:00Z");
  const weekday = new Date(milliseconds).getUTCDay();
  const monday = milliseconds - ((weekday + 6) % 7) * 86_400_000;
  return { startDate: dateAt(monday), endDate: dateAt(monday + 6 * 86_400_000) };
}
export function previousCompetitionWeek(today: string): CompetitionWeekWindow {
  const current = competitionWeekWindow(today);
  return competitionWeekWindow(dateAt(Date.parse(current.startDate + "T00:00:00Z") - 86_400_000));
}
