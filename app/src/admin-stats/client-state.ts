import { activityMetricFields, parseDateInput } from "../august-mvp-shell/activity/validation";
import { isResolvedOfficialGoal } from "../official-goals/own-goal-state";
import { matchesWorkingCalendarSnapshot } from "../working-calendar/client-state";
import type { AdminStatsActorScope, AdminStatsScope, AdminStatsRosterResponse, AdminStatsResponse } from "./types";

export const adminStatsActorScopeKey = (scope: AdminStatsActorScope) => JSON.stringify([scope.userId, scope.agencyId, scope.date]);
export const adminStatsScopeKey = (scope: AdminStatsScope) => JSON.stringify([adminStatsActorScopeKey(scope), scope.repId, scope.month]);
export function matchesAdminStatsRoster(value: unknown, scope: AdminStatsActorScope): value is AdminStatsRosterResponse {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<AdminStatsRosterResponse>;
  const ids = new Set<string>();
  return v.ok === true && Boolean(v.scope && adminStatsActorScopeKey(v.scope) === adminStatsActorScopeKey(scope)) &&
    Array.isArray(v.targets) && v.targets.every((target) => target && typeof target.id === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(target.id) &&
      !ids.has(target.id) && Boolean(ids.add(target.id)) && typeof target.displayName === "string" && Boolean(target.displayName.trim()));
}
export function matchesAdminStatsResponse(value: unknown, scope: AdminStatsScope, priorMonth: string): value is AdminStatsResponse {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<AdminStatsResponse>;
  if (v.ok !== true || !v.scope || adminStatsScopeKey(v.scope) !== adminStatsScopeKey(scope) ||
    v.target?.id !== scope.repId || typeof v.target.displayName !== "string" || !v.target.displayName.trim() || v.priorMonth !== priorMonth) return false;
  const state = (input: unknown, valid: (data: unknown) => boolean) => {
    if (!input || typeof input !== "object") return false;
    const i = input as { kind?: unknown; value?: unknown };
    return i.kind === "unavailable" && i.value === undefined || i.kind === "available" && valid(i.value);
  };
  return state(v.activity, (data) => {
    const dates = new Set<string>();
    return Array.isArray(data) && data.every((row) => row && typeof row.date === "string" && parseDateInput(row.date) &&
      !dates.has(row.date) && Boolean(dates.add(row.date)) && row.activityOwnerRep?.repId === scope.repId &&
      row.id === `production-activity-${scope.repId}-${row.date}` && typeof row.householdDetail === "string" &&
      row.actingUser?.userId && row.detailCompletion && [row.detailCompletion.soldAllstatePremiumProvided,
        row.detailCompletion.soldNonAllstatePremiumProvided, row.detailCompletion.householdDetailProvided].every((provided) => typeof provided === "boolean") &&
      Number.isSafeInteger(row.editCount) && row.editCount >= 0 && typeof row.updatedAt === "string" &&
      row.values && activityMetricFields.every((field) => Number.isFinite(row.values[field.key]) && row.values[field.key] >= 0 &&
        (field.kind !== "whole" || Number.isSafeInteger(row.values[field.key]))));
  }) && state(v.officialGoal, isResolvedOfficialGoal) &&
    state(v.calendar, (data) => matchesWorkingCalendarSnapshot(data, { ...scope, monthKey: scope.month, today: scope.date })) &&
    state(v.priorCalendar, (data) => matchesWorkingCalendarSnapshot(data, { ...scope, monthKey: priorMonth, today: scope.date }));
}
export type ScopedStatsRead<T> = { kind: "protected" } | { kind: "loading" | "unavailable"; key: string } |
  { kind: "available"; key: string; value: T };
export function currentScopedStatsRead<T>(snapshot: ScopedStatsRead<T>, key: string): ScopedStatsRead<T> {
  return !key ? { kind: "protected" } : snapshot.kind !== "protected" && snapshot.key === key ? snapshot : { kind: "loading", key };
}
/** Abort plus generation fencing also covers transports that ignore abort. */
export function createScopedStatsReader<T>() {
  let generation = 0; let controller: AbortController | undefined;
  const cancel = () => { generation += 1; controller?.abort(); };
  return { cancel, async read(key: string, load: (signal: AbortSignal) => Promise<unknown>, matches: (value: unknown) => value is T,
    publish: (state: ScopedStatsRead<T>) => void) {
    cancel(); const current = generation, request = new AbortController(); controller = request;
    publish({ kind: "loading", key });
    try { const value = await load(request.signal); if (request.signal.aborted || current !== generation) return;
      publish(matches(value) ? { kind: "available", key, value } : { kind: "unavailable", key });
    } catch { if (!request.signal.aborted && current === generation) publish({ kind: "unavailable", key }); }
  } };
}
