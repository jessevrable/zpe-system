import { isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";
import { isWorkingCalendarHours, isWorkingCalendarMonthKey,
  type WorkingCalendarAvailability, type WorkingCalendarBatchCommand, type WorkingCalendarCommand,
  type WorkingCalendarHoliday, type WorkingCalendarSelection } from "../../working-calendar/types";

export class WorkingCalendarError extends Error {
  constructor(readonly reason: "INVALID" | "FORBIDDEN" | "CONFLICT" | "DATA_INVALID", readonly status =
    reason === "INVALID" ? 400 : reason === "FORBIDDEN" ? 403 : reason === "CONFLICT" ? 409 : 503) {
    super(reason);
  }
}
export const validCalendarId = (value: unknown): value is string =>
  typeof value === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value);
/** Existing resolved server identity keys are not client command identifiers. */
export const validCalendarIdentityId = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0 && value.trim() === value && !value.includes("/");
export const validCalendarVersion = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 1;
export function nextCalendarVersion(prior: number | undefined): number {
  const next = (prior ?? 0) + 1;
  if (!validCalendarVersion(next)) throw new WorkingCalendarError("DATA_INVALID");
  return next;
}

export function parseWorkingCalendarCommand(value: unknown): WorkingCalendarCommand {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new WorkingCalendarError("INVALID");
  const input = value as Record<string, unknown>;
  if (Object.keys(input).some((key) => !["commandId", "action", "dateKey", "expectedVersion", "repId", "monthKey"].includes(key)) ||
    !validCalendarId(input.commandId) || (input.action !== "SET" && input.action !== "REMOVE") ||
    typeof input.dateKey !== "string" || !isCalendarDateKey(input.dateKey) ||
    (input.expectedVersion !== null && !validCalendarVersion(input.expectedVersion)) ||
    (input.repId !== undefined && !validCalendarId(input.repId)) ||
    (input.monthKey !== undefined && (!isWorkingCalendarMonthKey(input.monthKey) ||
      input.dateKey.slice(0, 7) !== input.monthKey))) throw new WorkingCalendarError("INVALID");
  return { commandId: input.commandId, action: input.action, dateKey: input.dateKey,
    expectedVersion: input.expectedVersion, ...(input.repId === undefined ? {} : { repId: input.repId }),
    ...(input.monthKey === undefined ? {} : { monthKey: input.monthKey }) };
}

export function parseWorkingCalendarBatchCommand(value: unknown): WorkingCalendarBatchCommand {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new WorkingCalendarError("INVALID");
  const input = value as Record<string, unknown>;
  if (Object.keys(input).some((key) => !["commandId", "action", "monthKey", "entries", "repId"].includes(key)) ||
    !validCalendarId(input.commandId) || !isWorkingCalendarMonthKey(input.monthKey) ||
    (input.action !== "SET_WORKING_DATES" && input.action !== "SET_AVAILABILITY") ||
    !Array.isArray(input.entries) || input.entries.length < 1 || input.entries.length > 31 ||
    (input.repId !== undefined && !validCalendarId(input.repId))) throw new WorkingCalendarError("INVALID");
  const dates = new Set<string>();
  const entries = input.entries.map((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new WorkingCalendarError("INVALID");
    const entry = item as Record<string, unknown>;
    const keys = input.action === "SET_AVAILABILITY" ? ["dateKey", "expectedVersion", "workingHours"] : ["dateKey", "expectedVersion"];
    if (Object.keys(entry).some((key) => !keys.includes(key)) || typeof entry.dateKey !== "string" ||
      !isCalendarDateKey(entry.dateKey) || entry.dateKey.slice(0, 7) !== input.monthKey || dates.has(entry.dateKey) ||
      (entry.expectedVersion !== null && !validCalendarVersion(entry.expectedVersion)) ||
      (input.action === "SET_AVAILABILITY" && !isWorkingCalendarHours(entry.workingHours)))
      throw new WorkingCalendarError("INVALID");
    dates.add(entry.dateKey);
    return { dateKey: entry.dateKey, expectedVersion: entry.expectedVersion,
      ...(input.action === "SET_AVAILABILITY" ? { workingHours: entry.workingHours as number } : {}) };
  }).sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  const common = { commandId: input.commandId, monthKey: input.monthKey,
    ...(input.repId === undefined ? {} : { repId: input.repId }) };
  return input.action === "SET_AVAILABILITY"
    ? { ...common, action: input.action, entries: entries as Extract<WorkingCalendarBatchCommand, { action: "SET_AVAILABILITY" }>["entries"] }
    : { ...common, action: input.action, entries };
}

export const WORKING_AVAILABILITY_POLICY = "WORKING_HOURS_8_V1";
export const WORKING_CALENDAR_COLLECTIONS = {
  calendars: "repWorkingCalendars", dates: "workingDates", requests: "workingCalendarRequests", trace: "calendarTrace",
  availability: "availabilityDates", availabilityTrace: "availabilityTrace",
} as const;
export function parseStoredCalendarAvailability(
  id: string, data: Record<string, unknown> | undefined, agencyId: string, repId: string,
): WorkingCalendarAvailability {
  if (!data || !isCalendarDateKey(id) || data.dateKey !== id || data.agencyId !== agencyId ||
    data.repId !== repId || !isWorkingCalendarHours(data.workingHours) || data.standardHours !== 8 ||
    data.normalizationPolicy !== WORKING_AVAILABILITY_POLICY || !validCalendarVersion(data.version) ||
    typeof data.updatedAt !== "string" || !Number.isFinite(Date.parse(data.updatedAt)) ||
    !validCalendarIdentityId(data.updatedByUserId)) throw new WorkingCalendarError("DATA_INVALID");
  return { dateKey: id, workingHours: data.workingHours, standardHours: 8, version: data.version };
}

export function parseStoredCalendarSelection(
  id: string, data: Record<string, unknown> | undefined, agencyId: string, repId: string,
): WorkingCalendarSelection {
  if (!data || !isCalendarDateKey(id) || data.dateKey !== id || data.agencyId !== agencyId ||
    data.repId !== repId || typeof data.selected !== "boolean" || !validCalendarVersion(data.version) ||
    typeof data.updatedAt !== "string" || !Number.isFinite(Date.parse(data.updatedAt)) ||
    !validCalendarIdentityId(data.updatedByUserId)) throw new WorkingCalendarError("DATA_INVALID");
  return { dateKey: id, selected: data.selected, version: data.version };
}

/** Inactive exact-date records are validated as well; unavailable is never an empty list. */
export function parseCalendarHoliday(
  id: string, data: Record<string, unknown> | undefined, agencyId: string,
): WorkingCalendarHoliday | null {
  if (!data || !isCalendarDateKey(id) || data.date !== id || data.agencyId !== agencyId ||
    typeof data.active !== "boolean" || !validCalendarVersion(data.version) ||
    typeof data.name !== "string" || data.name.trim().length < 2 || data.name.trim().length > 100)
    throw new WorkingCalendarError("DATA_INVALID");
  return data.active ? { dateKey: id, name: data.name.trim() } : null;
}
