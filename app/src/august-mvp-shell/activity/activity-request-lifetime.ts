import type { AuthSessionState } from "../../auth/auth-session";
import { resolveAuthenticatedPersonalRepContext } from "../../auth/personal-rep-context";
import type { ActivityEntryFormValues, ActivityFieldKey, ActivityOfficialRow } from "./types";
import { isCalendarDateKey } from "./agency-calendar";

export function getActivityDirtyFields(values: ActivityEntryFormValues, baseline: ActivityEntryFormValues):
  readonly ActivityFieldKey[] {
  return (Object.keys(values) as ActivityFieldKey[]).filter((field) => values[field] !== baseline[field]);
}

export function getActivityVisibleMonthDate(
  today: string, draftDates: readonly string[], isPending: (date: string) => boolean = () => true,
): string {
  // Keep pending prior-month work reachable across midnight; saving/discarding
  // the last draft returns the calendar to the current agency month.
  const firstDraftDate = draftDates.filter(isCalendarDateKey).filter(isPending).sort()[0];
  return `${(firstDraftDate ?? today).slice(0, 7)}-01`;
}

export function createActivitySaveGate() {
  let pending = false;
  return {
    tryBegin() { if (pending) return false; pending = true; return true; },
    end() { pending = false; },
  };
}

export function clearConfirmedActivityDrafts(
  drafts: Record<string, ActivityEntryFormValues>,
  submitted: Record<string, ActivityEntryFormValues>,
): Record<string, ActivityEntryFormValues> {
  const remaining = { ...drafts };
  for (const [date, values] of Object.entries(submitted)) {
    if (remaining[date] && (Object.keys(values) as (keyof ActivityEntryFormValues)[])
      .every((field) => remaining[date][field] === values[field])) delete remaining[date];
  }
  return remaining;
}

export function getActivityBatchSaveMessage(
  saved: number, failed: number, unconfirmed: number, mode: string,
): string {
  if (unconfirmed > 0) {
    const prefix = saved > 0 ? `Saved ${saved} day${saved === 1 ? "" : "s"}. ` : "";
    return prefix + "One or more saves could not be confirmed. Reload Activity before trying again.";
  }
  if (saved > 0) return failed > 0
    ? `Saved ${saved} day${saved === 1 ? "" : "s"}; ${failed} not saved.`
    : `Saved ${saved} day${saved === 1 ? "" : "s"} to ${mode}.`;
  return failed > 0 ? "Not saved." : "No changes to save.";
}

export function upsertActivityRow(
  rows: readonly ActivityOfficialRow[], row: ActivityOfficialRow,
): ActivityOfficialRow[] {
  const index = rows.findIndex((existing) => existing.id === row.id ||
    (existing.activityOwnerRep.repId === row.activityOwnerRep.repId && existing.date === row.date));
  if (index < 0) return [row, ...rows];
  const current = rows[index];
  if (current.editCount > row.editCount ||
      (current.editCount === row.editCount && current.updatedAt > row.updatedAt)) return [...rows];
  return rows.map((existing, position) => position === index ? row : existing);
}

export function getActivityRepositorySessionKey(state: AuthSessionState): string {
  if (state.kind !== "authenticated") return state.kind;
  const personal = resolveAuthenticatedPersonalRepContext(state);
  return JSON.stringify([state.context.user.agencyId, state.context.user.id, state.context.role,
    personal.kind === "resolved" ? personal.context.rep.id : null]);
}

/** A response belongs only to the mounted session and effect generation that issued it. */
export function createActivityRequestLifetime() {
  let generation = 0;
  let active = true;
  return {
    capture: () => generation,
    isCurrent: (requestGeneration: number) => active && requestGeneration === generation,
    renew() { active = true; generation += 1; },
    end() { active = false; generation += 1; },
  };
}
