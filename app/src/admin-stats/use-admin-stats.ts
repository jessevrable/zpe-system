"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuthSession, resolveAuthenticatedPersonalRepContext } from "../auth";
import { useAgencyDateClock } from "../august-mvp-shell/stats/agency-date-clock";
import { getAgencyCalendarDate } from "../august-mvp-shell/activity/agency-calendar";
import { observeOwnOfficialGoalRevalidation, OWN_OFFICIAL_GOALS_CHANGED } from "../official-goals/own-goal-state";
import { WORKING_CALENDAR_CHANGED } from "../working-calendar/client-state";
import { createScopedStatsReader, currentScopedStatsRead, matchesAdminStatsResponse, matchesAdminStatsRoster, type ScopedStatsRead } from "./client-state";
import type { AdminStatsActorScope, AdminStatsScope, AdminStatsResponse, AdminStatsRosterResponse } from "./types";

export function useAdminStatsContext() {
  const { state, verificationUnavailable } = useAuthSession();
  const personal = resolveAuthenticatedPersonalRepContext(state);
  const actor = state.kind === "authenticated" && state.context.role === "ADMIN" ? state.context : undefined;
  const ownRepId = personal.kind === "resolved" ? personal.context.rep.id : undefined;
  const date = getAgencyCalendarDate(useAgencyDateClock());
  const canRead = Boolean(actor && ["VIEW_REP_STATS", "VIEW_REP_DATA", "VIEW_REP_ACTIVITY", "VIEW_REP_OFFICIAL_GOALS"].every((permission) => actor.capabilities.includes(permission)) && !verificationUnavailable);
  const identityKey = actor ? JSON.stringify([actor.user.id, actor.user.agencyId, actor.role, [...actor.capabilities].sort(), ownRepId]) : "";
  const scope = useMemo<AdminStatsActorScope | undefined>(() => canRead && actor ?
    { userId: actor.user.id, agencyId: actor.user.agencyId, date } : undefined, [canRead, actor, date]);
  return { identityKey, scope, ownRepId, canRead };
}

function useAdminRead<T>(key: string, url: string, matches: (data: unknown) => data is T) {
  const [reader] = useState(createScopedStatsReader<T>);
  const [snapshot, setSnapshot] = useState<ScopedStatsRead<T>>({ kind: "protected" });
  const refresh = useCallback(async () => {
    if (!key) { reader.cancel(); setSnapshot({ kind: "protected" }); return; }
    if (document.visibilityState !== "visible") { reader.cancel(); setSnapshot({ kind: "loading", key }); return; }
    await reader.read(key, async (signal) => {
      const response = await fetch(url, { cache: "no-store", credentials: "same-origin", signal });
      if (!response.ok) throw new Error("SELECTED_STATS_UNAVAILABLE");
      return response.json();
    }, matches, setSnapshot);
  }, [key, url, matches, reader]);
  useEffect(() => { let cancelled = false; void Promise.resolve().then(() => { if (!cancelled) return refresh(); });
    return () => { cancelled = true; reader.cancel(); }; }, [reader, refresh]);
  useLayoutEffect(() => {
    const reload = () => { void refresh(); };
    const stop = observeOwnOfficialGoalRevalidation({ windowTarget: window, documentTarget: document,
      isVisible: () => document.visibilityState === "visible", refresh,
      invalidate: () => { reader.cancel(); setSnapshot(key ? { kind: "loading", key } : { kind: "protected" }); } });
    window.addEventListener(OWN_OFFICIAL_GOALS_CHANGED, reload); window.addEventListener(WORKING_CALENDAR_CHANGED, reload);
    window.addEventListener("zpe:agency-performance-changed", reload);
    return () => { stop(); reader.cancel(); window.removeEventListener(OWN_OFFICIAL_GOALS_CHANGED, reload);
      window.removeEventListener(WORKING_CALENDAR_CHANGED, reload); window.removeEventListener("zpe:agency-performance-changed", reload); };
  }, [key, reader, refresh]);
  return { state: currentScopedStatsRead(snapshot, key), refresh };
}
export function useAdminStatsRoster(scope: AdminStatsActorScope | undefined, identityKey: string) {
  const pathname = usePathname();
  const key = scope ? JSON.stringify([identityKey, scope, pathname]) : "";
  const matches = useCallback((value: unknown): value is AdminStatsRosterResponse => Boolean(scope && matchesAdminStatsRoster(value, scope)), [scope]);
  return useAdminRead(key, "/api/august-mvp/admin-stats", matches);
}
export function useSelectedAdminStats(scope: AdminStatsScope | undefined, priorMonth: string, identityKey: string) {
  const pathname = usePathname(); const key = scope ? JSON.stringify([identityKey, scope, priorMonth, pathname]) : "";
  // Only immutable scope fields enter the callback lifetime; the caller may reconstruct its object on render.
  const userId = scope?.userId, agencyId = scope?.agencyId, repId = scope?.repId, month = scope?.month, date = scope?.date;
  const matches = useCallback((value: unknown): value is AdminStatsResponse => {
    if (!userId || !agencyId || !repId || !month || !date) return false;
    return matchesAdminStatsResponse(value, { userId, agencyId, repId, month, date }, priorMonth);
  }, [userId, agencyId, repId, month, date, priorMonth]);
  return useAdminRead(key, scope ? "/api/august-mvp/admin-stats?" + new URLSearchParams({ repId: scope.repId, month: scope.month }) : "", matches);
}
