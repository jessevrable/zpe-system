"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuthSession } from "../auth";
import { resolveAuthenticatedPersonalRepContext } from "../auth/personal-rep-context";
import { getAgencyCalendarDate, isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";
import { useAgencyDateClock } from "../august-mvp-shell/stats/agency-date-clock";
import { matchesWorkingCalendarBatchResult, matchesWorkingCalendarSnapshot, matchesWorkingCalendarWriteResult, validWorkingHours, workingCalendarScopeKey, WORKING_CALENDAR_CHANGED,
  type WorkingCalendarReadScope } from "./client-state";
import type { WorkingCalendarBatchCommand, WorkingCalendarSnapshot } from "./types";

type CalendarStatus = "loading" | "ready" | "failed" | "protected";
type CalendarRead = { key: string; status: CalendarStatus; snapshot?: WorkingCalendarSnapshot };
type CalendarWriteError = { key: string; message: string; reason: string };
type PendingCommand = { commandId: string; expectedVersion: number | null };
const emptyPendingDates: string[] = [];

function newCommandId(): string {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID() : `calendar-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Server-only calendar intent; local visibility and Activity drafts are separate. */
export function useWorkingCalendar({ monthKey, repId, enabled = true }: {
  monthKey: string;
  repId?: string;
  enabled?: boolean;
}) {
  const { state, verificationUnavailable } = useAuthSession();
  const pathname = usePathname();
  const now = useAgencyDateClock();
  const today = getAgencyCalendarDate(now);
  const personal = resolveAuthenticatedPersonalRepContext(state);
  const actor = state.kind === "authenticated" ? state.context : undefined;
  const selectedAdmin = actor?.role === "ADMIN" && repId !== undefined;
  const ownPermissions = actor?.role === "REP" ? actor.capabilities : actor?.personalRep?.capabilities;
  const canRead = selectedAdmin ? actor.capabilities.includes("VIEW_REP_ACTIVITY") :
    personal.kind === "resolved" && Boolean(ownPermissions?.includes("VIEW_OWN_ACTIVITY"));
  const canWrite = selectedAdmin ? actor.capabilities.includes("AMEND_ACTIVITY") && canRead :
    canRead && Boolean(ownPermissions?.includes("EDIT_OWN_RECENT_ACTIVITY"));
  const targetRepId = selectedAdmin ? repId : personal.kind === "resolved" ? personal.context.rep.id : undefined;
  const scope: WorkingCalendarReadScope | undefined = enabled && actor && canRead && targetRepId &&
    !verificationUnavailable && /^\d{4}-(0[1-9]|1[0-2])$/.test(monthKey)
    ? { userId: actor.user.id, agencyId: actor.user.agencyId, repId: targetRepId, monthKey, today } : undefined;
  const key = scope ? JSON.stringify([workingCalendarScopeKey(scope), actor?.role, selectedAdmin,
    ownPermissions, actor?.capabilities]) : "";
  const accessKey = JSON.stringify([key, actor?.role, selectedAdmin, canRead, canWrite, pathname]);
  const [read, setRead] = useState<CalendarRead>({ key: "", status: "protected" });
  const [pending, setPending] = useState<{ key: string; dateKey: string } | null>(null);
  const [pendingBatch, setPendingBatch] = useState<{ key: string; dates: string[] } | null>(null);
  const [writeError, setWriteError] = useState<CalendarWriteError | null>(null);
  const current = useRef({ key, scope, selectedAdmin, canWrite });
  const readRef = useRef(read);
  useLayoutEffect(() => {
    current.current = { key, scope, selectedAdmin, canWrite };
    readRef.current = read;
  });
  const generation = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const writing = useRef(new Set<string>());
  const retryCommands = useRef(new Map<string, PendingCommand>());
  const batchRetry = useRef<{ key: string; intent: string; command: WorkingCalendarBatchCommand } | null>(null);
  const instance = useRef(newCommandId());

  const refresh = useCallback(async () => {
    const request = current.current;
    const requestGeneration = ++generation.current;
    controller.current?.abort();
    if (!request.key || !request.scope) return false;
    const abort = new AbortController();
    controller.current = abort;
    // Keep only this already-verified scope's presentation while rechecking.
    // Loading still pauses consumers/writes; failure or a new scope drops it.
    setRead((previous) => ({ key: request.key, status: "loading",
      ...(previous.key === request.key && previous.snapshot ? { snapshot: previous.snapshot } : {}) }));
    const params = new URLSearchParams({ monthKey: request.scope.monthKey });
    if (request.selectedAdmin) params.set("repId", request.scope.repId);
    const stillCurrent = () => !abort.signal.aborted && generation.current === requestGeneration &&
      current.current.key === request.key;
    try {
      const response = await fetch(`/api/august-mvp/working-calendar?${params}`, {
        cache: "no-store", credentials: "same-origin", signal: abort.signal,
      });
      const result = await response.json().catch(() => null);
      if (!stillCurrent()) return false;
      if (response.ok && result?.ok === true && matchesWorkingCalendarSnapshot(result.snapshot, request.scope)) {
        setRead({ key: request.key, status: "ready", snapshot: result.snapshot });
        return true;
      } else {
        setRead({ key: request.key, status: response.status === 401 || response.status === 403 ? "protected" : "failed" });
      }
    } catch {
      if (stillCurrent()) setRead({ key: request.key, status: "failed" });
    }
    return false;
  }, []);

  useEffect(() => { retryCommands.current.clear(); batchRetry.current = null; }, [key]);

  useEffect(() => {
    void refresh();
    return () => { generation.current += 1; controller.current?.abort(); };
  }, [accessKey, refresh]);

  useEffect(() => {
    const visibleRefresh = () => { if (document.visibilityState === "visible") void refresh(); };
    const changed = (event: Event) => {
      const detail = (event as CustomEvent<{ agencyId?: string; repId?: string; source?: string }>).detail;
      if (detail?.source === instance.current) return;
      const active = current.current.scope;
      if (!detail || active && detail.agencyId === active.agencyId && detail.repId === active.repId) void refresh();
    };
    window.addEventListener("focus", visibleRefresh);
    document.addEventListener("visibilitychange", visibleRefresh);
    window.addEventListener(WORKING_CALENDAR_CHANGED, changed);
    window.addEventListener("zpe:agency-performance-changed", visibleRefresh);
    return () => {
      window.removeEventListener("focus", visibleRefresh);
      document.removeEventListener("visibilitychange", visibleRefresh);
      window.removeEventListener(WORKING_CALENDAR_CHANGED, changed);
      window.removeEventListener("zpe:agency-performance-changed", visibleRefresh);
    };
  }, [refresh]);

  const setWorkingDate = useCallback(async (dateKey: string, selected: boolean): Promise<boolean> => {
    const request = current.current;
    const snapshot = readRef.current.key === request.key && readRef.current.status === "ready" ? readRef.current.snapshot : undefined;
    if (!request.key || !request.scope || !request.canWrite || !snapshot || writing.current.has(request.key) ||
        !isCalendarDateKey(dateKey) || dateKey.slice(0, 7) !== request.scope.monthKey) return false;
    writing.current.add(request.key);
    setPending({ key: request.key, dateKey });
    setWriteError(null);
    const expectedVersion = snapshot.selections.find((day) => day.dateKey === dateKey)?.version ?? null;
    // A later authoritative version starts a new intent, not a retry of an older command.
    const retryKey = JSON.stringify([request.key, dateKey, selected, expectedVersion]);
    let command = retryCommands.current.get(retryKey);
    if (!command) {
      command = { commandId: newCommandId(), expectedVersion };
      retryCommands.current.set(retryKey, command);
    }
    const stillCurrent = () => current.current.key === request.key;
    try {
      const response = await fetch("/api/august-mvp/working-calendar", {
        method: "POST", cache: "no-store", credentials: "same-origin", headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...command, action: selected ? "SET" : "REMOVE", dateKey, monthKey: request.scope.monthKey,
          ...(request.selectedAdmin ? { repId: request.scope.repId } : {}) }),
      });
      const result = await response.json().catch(() => null);
      if (!stillCurrent()) return false;
      if (response.ok && !matchesWorkingCalendarWriteResult(result, dateKey, selected)) {
        setWriteError({ key: request.key, reason: "UNCONFIRMED",
          message: "Working-day save is unconfirmed. Retry to check the same request." });
        return false;
      }
      if (!response.ok || result?.ok !== true) {
        const reason = typeof result?.reason === "string" ? result.reason : "UNAVAILABLE";
        if (response.status >= 400 && response.status < 500) retryCommands.current.delete(retryKey);
        setWriteError({ key: request.key, reason, message: response.status === 409
          ? "Working day changed. Review the refreshed calendar and try again."
          : response.status === 401 || response.status === 403 ? "Working-day access could not be verified."
          : response.status === 400 ? "This date cannot be selected as a working day."
          : "Working-day save is unconfirmed. Retry to check the same request." });
        await refresh();
        return false;
      }
      retryCommands.current.delete(retryKey);
      await refresh();
      if (!stillCurrent()) return false;
      window.dispatchEvent(new CustomEvent(WORKING_CALENDAR_CHANGED, { detail: {
        agencyId: request.scope.agencyId, repId: request.scope.repId, source: instance.current,
      } }));
      return true;
    } catch {
      if (stillCurrent()) setWriteError({ key: request.key, reason: "UNCONFIRMED",
        message: "Working day save is unconfirmed. Retry to check the same request." });
      return false;
    } finally {
      writing.current.delete(request.key);
      setPending((previous) => previous?.key === request.key && previous.dateKey === dateKey ? null : previous);
    }
  }, [refresh]);

  const saveBatch = useCallback(async (dates: readonly string[], workingHours?: number): Promise<boolean> => {
    const request = current.current;
    const snapshot = readRef.current.key === request.key && readRef.current.status === "ready" ? readRef.current.snapshot : undefined;
    const uniqueDates = [...new Set(dates)].sort();
    if (!request.key || !request.scope || !request.canWrite || !snapshot || writing.current.has(request.key) ||
        !uniqueDates.length || uniqueDates.length !== dates.length ||
        uniqueDates.some((date) => !isCalendarDateKey(date) || date.slice(0, 7) !== request.scope!.monthKey) ||
        (workingHours !== undefined && !validWorkingHours(workingHours))) return false;
    const action = workingHours === undefined ? "SET_WORKING_DATES" : "SET_AVAILABILITY";
    const intent = JSON.stringify([action, uniqueDates, workingHours]);
    if (batchRetry.current?.key === request.key && batchRetry.current.intent !== intent) {
      setWriteError({ key: request.key, reason: "UNCONFIRMED",
        message: "The previous calendar save is unconfirmed. Retry its unchanged dates and hours, or reload to check saved state." });
      return false;
    }
    const base = { commandId: newCommandId(), monthKey: request.scope.monthKey,
      ...(request.selectedAdmin ? { repId: request.scope.repId } : {}) };
    const command: WorkingCalendarBatchCommand = batchRetry.current?.key === request.key ? batchRetry.current.command :
      workingHours === undefined ? { ...base, action: "SET_WORKING_DATES", entries: uniqueDates.map((dateKey) => ({
        dateKey, expectedVersion: snapshot.selections.find((entry) => entry.dateKey === dateKey)?.version ?? null,
      })) } : { ...base, action: "SET_AVAILABILITY", entries: uniqueDates.map((dateKey) => ({
        dateKey, workingHours, expectedVersion: snapshot.availability.find((entry) => entry.dateKey === dateKey)?.version ?? null,
      })) };
    batchRetry.current = { key: request.key, intent, command };
    writing.current.add(request.key);
    setPendingBatch({ key: request.key, dates: uniqueDates });
    setWriteError(null);
    const stillCurrent = () => current.current.key === request.key;
    const uncertain = () => setWriteError({ key: request.key, reason: "UNCONFIRMED",
      message: "Calendar save is unconfirmed. Retry the same dates and hours to check this request." });
    try {
      const response = await fetch("/api/august-mvp/working-calendar", {
        method: "POST", cache: "no-store", credentials: "same-origin", headers: { "content-type": "application/json" },
        body: JSON.stringify(command),
      });
      const result = await response.json().catch(() => null);
      if (!stillCurrent()) return false;
      if (response.ok && matchesWorkingCalendarBatchResult(result, command)) {
        batchRetry.current = null;
        await refresh();
        if (!stillCurrent()) return false;
        window.dispatchEvent(new CustomEvent(WORKING_CALENDAR_CHANGED, { detail: {
          agencyId: request.scope.agencyId, repId: request.scope.repId, source: instance.current,
        } }));
        return true;
      }
      if (!response.ok && response.status >= 400 && response.status < 500) {
        batchRetry.current = null;
        setWriteError({ key: request.key, reason: response.status === 409 ? "CONFLICT" : String(result?.reason ?? "INVALID"),
          message: response.status === 409 ? "Calendar changed. Nothing in this batch was saved. Review the refreshed dates before saving again."
            : response.status === 401 || response.status === 403 ? "Calendar access could not be verified."
            : "These calendar dates or hours are not allowed. Review your selection." });
        await refresh();
      } else uncertain();
      return false;
    } catch {
      if (stillCurrent()) uncertain();
      return false;
    } finally {
      writing.current.delete(request.key);
      setPendingBatch((value) => value?.key === request.key ? null : value);
    }
  }, [refresh]);

  const addWorkingDates = useCallback((dates: readonly string[]) => saveBatch(dates), [saveBatch]);
  const setAvailability = useCallback((dates: readonly string[], hours: number) => saveBatch(dates, hours), [saveBatch]);
  const preparePlanning = useCallback(async () => {
    const requestKey = current.current.key;
    if (writing.current.has(requestKey)) return;
    if (await refresh() && current.current.key === requestKey) {
      // Reopening reconciles saved state before replacing an uncertain popup intent.
      batchRetry.current = null;
      setWriteError(null);
    }
  }, [refresh]);

  const currentRead = key && read.key === key ? read : { key, status: key ? "loading" : "protected" } as CalendarRead;
  return {
    status: currentRead.status,
    snapshot: currentRead.snapshot,
    pendingDate: pending?.key === key ? pending.dateKey : null,
    pendingDates: pendingBatch?.key === key ? pendingBatch.dates : emptyPendingDates,
    pending: pending?.key === key || pendingBatch?.key === key,
    canWrite: Boolean(key && canWrite),
    error: writeError?.key === key ? writeError.message : null,
    errorReason: writeError?.key === key ? writeError.reason : null,
    refresh,
    setWorkingDate,
    addWorkingDates,
    setAvailability,
    preparePlanning,
  };
}
