import { isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";
import type { WorkingCalendarCommand, WorkingCalendarHoliday, WorkingCalendarSelection } from "../../working-calendar/types";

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

export function parseWorkingCalendarCommand(value: unknown): WorkingCalendarCommand {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new WorkingCalendarError("INVALID");
  const input = value as Record<string, unknown>;
  if (Object.keys(input).some((key) => !["commandId", "action", "dateKey", "expectedVersion", "repId"].includes(key)) ||
    !validCalendarId(input.commandId) || (input.action !== "SET" && input.action !== "REMOVE") ||
    typeof input.dateKey !== "string" || !isCalendarDateKey(input.dateKey) ||
    (input.expectedVersion !== null && !validCalendarVersion(input.expectedVersion)) ||
    (input.repId !== undefined && !validCalendarId(input.repId))) throw new WorkingCalendarError("INVALID");
  return { commandId: input.commandId, action: input.action, dateKey: input.dateKey,
    expectedVersion: input.expectedVersion, ...(input.repId === undefined ? {} : { repId: input.repId }) };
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
