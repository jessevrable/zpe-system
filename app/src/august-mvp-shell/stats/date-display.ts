import { isCalendarDateKey } from "../activity/agency-calendar";

const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const longMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** A calendar key is a date, not an instant: never convert it to the viewer's timezone. */
export function formatStatsDate(key: string): string {
  if (!isCalendarDateKey(key)) return key;
  return `${shortMonths[Number(key.slice(5, 7)) - 1]} ${Number(key.slice(8))}, ${key.slice(0, 4)}`;
}

/** Presentation of existing model/evidence prose; keys and calculation inputs stay ISO. */
export function formatStatsDateText(text: string): string {
  return text.replace(/\b\d{4}-\d{2}-\d{2}\b/g, formatStatsDate);
}

export function formatStatsRangeLabel(label: string): string {
  return formatStatsDateText(label).replace(" - ", " to ");
}

export function formatStatsMonth(key: string): string {
  if (!/^\d{4}-\d{2}$/.test(key) || !isCalendarDateKey(key + "-01")) return key;
  return `${longMonths[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`;
}

export function formatStatsSavedAt(timestamp: string): string {
  const instant = new Date(timestamp);
  if (!Number.isFinite(instant.getTime())) return "Unavailable";
  return instant.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric",
    hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: "America/Chicago", timeZoneName: "short" });
}
