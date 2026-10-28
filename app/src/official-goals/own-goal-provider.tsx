"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { getAgencyCalendarDate } from "../august-mvp-shell/activity/agency-calendar";
import { useAgencyDateClock } from "../august-mvp-shell/stats/agency-date-clock";
import {
  adaptOwnOfficialGoal, createOwnOfficialGoalReader, currentOwnOfficialGoalReadState, ownOfficialGoalReadKey,
  observeOwnOfficialGoalRevalidation, selectOwnOfficialGoalMonth,
  OWN_OFFICIAL_GOALS_CHANGED, type OwnOfficialGoalReadState, type OwnOfficialGoalScope,
} from "./own-goal-state";

export type OwnOfficialGoalContextValue = ReturnType<typeof adaptOwnOfficialGoal> & {
  state: OwnOfficialGoalReadState;
  refresh: () => Promise<void>;
};
const OwnOfficialGoalContext = createContext<OwnOfficialGoalContextValue | null>(null);

function useScopedOwnOfficialGoal(month?: string, enabled = true): OwnOfficialGoalContextValue {
  const { state: session, verificationUnavailable } = useAuthSession();
  const pathname = usePathname();
  const now = useAgencyDateClock();
  const date = getAgencyCalendarDate(now);
  const own = resolveAuthenticatedPersonalRepContext(session);
  const personal = own.kind === "resolved" ? own.context : undefined;
  const userId = personal?.userId;
  const agencyId = personal?.agencyId;
  const repId = personal?.rep.id;
  const canRead = session.kind === "authenticated" && (session.context.role === "REP"
    ? session.context.capabilities.includes("VIEW_OWN_GOALS")
    : session.context.personalRep?.capabilities.includes("VIEW_OWN_GOALS"));
  const scope = useMemo<OwnOfficialGoalScope | undefined>(() => {
    if (!enabled || !userId || !agencyId || !repId || !canRead || verificationUnavailable) return;
    const current = { userId, agencyId, repId, date, month: date.slice(0, 7) };
    return month === undefined ? current : selectOwnOfficialGoalMonth(current, month);
  }, [enabled, userId, agencyId, repId, date, month, canRead, verificationUnavailable]);
  // Capabilities are part of the lifetime, including changes that retain the same identity.
  const accessKey = session.kind === "authenticated" ? JSON.stringify([
    session.context.role, [...session.context.capabilities].sort(),
    session.context.role === "ADMIN" ? [...(session.context.personalRep?.capabilities ?? [])].sort() : [],
  ]) : session.kind;
  const key = scope ? ownOfficialGoalReadKey(scope, accessKey, pathname) : null;
  const [snapshot, setSnapshot] = useState<OwnOfficialGoalReadState>({ kind: "protected" });
  const [reader] = useState(createOwnOfficialGoalReader);
  const refresh = useCallback(async () => {
    if (!scope || !key) { reader.cancel(); setSnapshot({ kind: "protected" }); return; }
    if (document.visibilityState !== "visible") {
      reader.cancel(); setSnapshot({ kind: "loading", key }); return;
    }
    await reader.read(scope, key, async (signal) => {
      const response = await fetch("/api/agency-performance?view=own-goal"
        + (month === undefined ? "" : "&month=" + encodeURIComponent(scope.month)), {
        cache: "no-store", credentials: "same-origin", signal,
      });
      if (!response.ok) throw new Error("OWN_GOAL_UNAVAILABLE");
      return response.json();
    }, setSnapshot);
  }, [key, month, reader, scope]);
  useEffect(() => {
    let canceled = false;
    void Promise.resolve().then(() => { if (!canceled) return refresh(); });
    return () => { canceled = true; reader.cancel(); };
  }, [reader, refresh]);
  useLayoutEffect(() => {
    const reload = () => { void refresh(); };
    const stopRevalidation = observeOwnOfficialGoalRevalidation({
      windowTarget: window, documentTarget: document,
      isVisible: () => document.visibilityState === "visible",
      refresh,
      invalidate: () => {
        reader.cancel();
        setSnapshot(key ? { kind: "loading", key } : { kind: "protected" });
      },
    });
    window.addEventListener(OWN_OFFICIAL_GOALS_CHANGED, reload);
    return () => { stopRevalidation(); reader.cancel(); window.removeEventListener(OWN_OFFICIAL_GOALS_CHANGED, reload); };
  }, [key, reader, refresh]);
  // A render after route/access/identity/date change cannot expose the prior snapshot while effects wait.
  const state = currentOwnOfficialGoalReadState(snapshot, key);
  return useMemo(() => ({ state, ...adaptOwnOfficialGoal(state), refresh }), [state, refresh]);
}

export function OwnOfficialGoalProvider({ children }: { children: ReactNode }) {
  const value = useScopedOwnOfficialGoal();
  return <OwnOfficialGoalContext.Provider value={value}>{children}</OwnOfficialGoalContext.Provider>;
}

export function useOwnOfficialGoal(): OwnOfficialGoalContextValue {
  const context = useContext(OwnOfficialGoalContext);
  if (!context) throw new Error("useOwnOfficialGoal must be used inside OwnOfficialGoalProvider.");
  return context;
}

/** Current month shares the existing read; historical reads have their own fenced lifetime. */
export function useOwnOfficialGoalForMonth(monthKey: string): OwnOfficialGoalContextValue {
  const current = useOwnOfficialGoal();
  const currentMonth = getAgencyCalendarDate(useAgencyDateClock()).slice(0, 7);
  const selected = useScopedOwnOfficialGoal(monthKey, monthKey !== currentMonth);
  return monthKey === currentMonth ? current : selected;
}

export function OwnOfficialGoalReadNotice({ read }: { read?: OwnOfficialGoalContextValue } = {}) {
  const current = useOwnOfficialGoal();
  const { state, refresh } = read ?? current;
  if (state.kind === "available") return null;
  if (state.kind === "loading") return <p role="status">Loading official goals.</p>;
  return <p role="status">Official goals unavailable.{state.kind === "unavailable"
    ? <> <button onClick={() => void refresh()} type="button">Try again</button></> : null}</p>;
}
