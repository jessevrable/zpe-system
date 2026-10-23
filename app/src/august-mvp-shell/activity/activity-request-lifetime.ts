import type { AuthSessionState } from "../../auth/auth-session";
import { resolveAuthenticatedPersonalRepContext } from "../../auth/personal-rep-context";
import type { ActivityEntryFormValues, ActivityFieldKey, ActivityOfficialRow } from "./types";
import { isCalendarDateKey } from "./agency-calendar";
import { activityMetricFields, isBlankEquivalentNumericInput, normalizePremiumInput } from "./validation";

export function getActivityDirtyFields(values: ActivityEntryFormValues, baseline: ActivityEntryFormValues):
  readonly ActivityFieldKey[] {
  return (Object.keys(values) as ActivityFieldKey[]).filter((field) => {
    if (values[field] === baseline[field]) return false;
    const metric = activityMetricFields.find((candidate) => candidate.key === field);
    // Currency is stored as rounded whole dollars. Compare the accepted value
    // while typing, so a fractional input cannot trigger the same save forever.
    if (metric?.kind === "currency" &&
        normalizePremiumInput(values[field]) === normalizePremiumInput(baseline[field])) return false;
    return !metric || !(
      isBlankEquivalentNumericInput(values[field], metric.kind) &&
      isBlankEquivalentNumericInput(baseline[field], metric.kind)
    );
  });
}

export function getActivityVisibleMonthDate(
  today: string, draftDates: readonly string[], isPending: (date: string) => boolean = () => true,
): string {
  // Keep pending prior-month work reachable across midnight; saving/discarding
  // the last draft returns the calendar to the current agency month.
  const firstDraftDate = draftDates.filter(isCalendarDateKey).filter(isPending).sort()[0];
  return `${(firstDraftDate ?? today).slice(0, 7)}-01`;
}

/** Agency calendar month keys that the own-Rep self-edit window can show. */
export function getActivityEditableMonthKeys(today: string): readonly string[] {
  const [year, month] = today.slice(0, 7).split("-").map(Number);
  return [0, 1, 2].map((offset) => {
    const date = new Date(Date.UTC(year, month - 1 - offset, 1));
    return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
  });
}

export function getActivityRolloverSelection({
  previousToday, today, selectedMonthKey, selectedDayKey, pendingPriorMonthDraft,
}: {
  previousToday: string;
  today: string;
  selectedMonthKey: string;
  selectedDayKey: string;
  pendingPriorMonthDraft: boolean;
}): { monthKey: string; dayKey: string } {
  const priorMonth = previousToday.slice(0, 7);
  const currentMonth = today.slice(0, 7);
  if (selectedDayKey !== previousToday || selectedMonthKey !== priorMonth ||
      (priorMonth !== currentMonth && pendingPriorMonthDraft)) {
    return { monthKey: selectedMonthKey, dayKey: selectedDayKey };
  }
  return { monthKey: currentMonth, dayKey: today };
}

export function createActivitySaveGate() {
  let pending = false;
  return {
    tryBegin() { if (pending) return false; pending = true; return true; },
    end() { pending = false; },
  };
}

/** A successful submitted batch cannot authorize departure after a newer edit. */
export function canLeaveAfterActivitySave({
  savedCount, attemptedCount, failedCount, uncertainCount,
  editRevisionAtSubmit, editRevisionNow,
}: {
  savedCount: number;
  attemptedCount: number;
  failedCount: number;
  uncertainCount: number;
  editRevisionAtSubmit: number;
  editRevisionNow: number;
}): boolean {
  return savedCount === attemptedCount && failedCount === 0 && uncertainCount === 0 &&
    editRevisionAtSubmit === editRevisionNow;
}

export function clearConfirmedActivityDrafts(
  drafts: Record<string, ActivityEntryFormValues>,
  submitted: Record<string, ActivityEntryFormValues>,
): Record<string, ActivityEntryFormValues> {
  const remaining = { ...drafts };
  for (const [date, values] of Object.entries(submitted)) {
    // Only clear the exact submitted snapshot. A newer edit during an in-flight
    // request must remain visible even when it rounds to the same saved value.
    if (remaining[date] && (Object.keys(values) as ActivityFieldKey[]).every(
      (field) => remaining[date][field] === values[field])) {
      delete remaining[date];
    }
  }
  return remaining;
}

export function getActivityBatchSaveMessage(
  saved: number, failed: number, unconfirmed: number,
): string {
  if (unconfirmed > 0) {
    const prefix = saved > 0 ? `Saved ${saved} day${saved === 1 ? "" : "s"}. ` : "";
    return prefix + "One save could not be confirmed. Retry loading saved entries to reconcile it; remaining entries are still in this session.";
  }
  if (saved > 0) return failed > 0
    ? `Saved ${saved} day${saved === 1 ? "" : "s"}; ${failed} not saved.`
    : `Saved ${saved} day${saved === 1 ? "" : "s"}.`;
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
