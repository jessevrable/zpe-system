"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CompetitionCountStatus, useCompetitionActivity } from "../../competition/activity-client";
import { useAuthSession } from "../../auth";
import { resolveAuthenticatedPersonalRepContext } from "../../auth/personal-rep-context";
import type { User, Rep, UserRepMapping } from "../mvp-setup/types";
import { useActivityRepository } from "./activity-repository";
import { pushActivityHistoryGuard, useActivityHistoryCleanup } from "./activity-history-cleanup";
import { useActivityContextIntent } from "./activity-context-provider";
import { focusActivityContextDate, type ActivityContext } from "./activity-context-navigation";
import { ActivityTableView, ActivityCalendarView, ActivityCalendarDayDialog, ActivityMonthSummary,
  HouseholdDetailDialog, buildActivityDays, isUnusedNonWorkingDay } from "./activity-entry-client";
import { ActivityCalendarPlanningDialog, type CalendarPlanningMode } from "../../working-calendar/activity-calendar-planning-dialog";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import { activityRowToFormValues, activityMetricFields, createInitialActivityFormValues, getTodayDateValue, isActivityDateInsideSelfEditWindow, normalizePremiumInput, parseDateInput, validateActivityEntryForm } from "./validation";
import type { ActivityEntryFormValues, ActivityOfficialRow, ActivityFieldKey } from "./types";
import { purgeAdminPendingForActor, type AdminRecoveryScope } from "./admin-activity-recovery";
import { activityOperationOrigin, workspaceReceiptCandidate, normalizeActivityWorkspaceEdit as normalizedEdit,
  listWorkspacePending as listAdminPending, removeMatchingWorkspacePending as removeMatchingAdminPending,
  replaceMatchingWorkspacePending as replaceMatchingAdminPending, writeWorkspacePending as writeAdminPending,
  type WorkspaceRecoveryRecord as AdminRecoveryRecord } from "./activity-workspace-recovery";

type Target = { id: string; displayName: string };
type Draft = { record: AdminRecoveryRecord; phase: "pending" | "saving" | "failed" | "uncertain" | "conflict"; confirmReceipt?: boolean };
type ContextSwitch = ActivityContext & { intentKey?: string; authorityKey?: string };
type ReadResult = { ok: true; rows: ActivityOfficialRow[]; target: Target } | { ok: false; detail: string;
  protectedReason?: string };

function projectedForm(row: ActivityOfficialRow): ActivityEntryFormValues {
  const values = activityRowToFormValues(row);
  for (const field of activityMetricFields) if (row.values[field.key] === 0) values[field.key] = "";
  return values;
}
function sameRevision(row: ActivityOfficialRow | undefined, origin: AdminRecoveryRecord["origin"]): boolean {
  if (origin.expectedAbsent === true) return !row;
  return row?.id === origin.id && row.updatedAt === origin.updatedAt && row.editCount === origin.editCount;
}
function sameValues(left: ActivityEntryFormValues, right: ActivityEntryFormValues): boolean {
  const leftParsed = validateActivityEntryForm(left, new Date(), { allowOlderExistingRowAmendment: true });
  const rightParsed = validateActivityEntryForm(right, new Date(), { allowOlderExistingRowAmendment: true });
  if (!leftParsed.valid || !rightParsed.valid)
    return Object.keys(left).every((key) => left[key as keyof ActivityEntryFormValues] === right[key as keyof ActivityEntryFormValues]);
  return leftParsed.parsed.date === rightParsed.parsed.date &&
    leftParsed.parsed.householdDetail === rightParsed.parsed.householdDetail &&
    JSON.stringify(leftParsed.parsed.values) === JSON.stringify(rightParsed.parsed.values) &&
    JSON.stringify(leftParsed.parsed.detailCompletion) === JSON.stringify(rightParsed.parsed.detailCompletion);
}
export function AdminActivityClient() {
  const contextIntent = useActivityContextIntent();
  const contextIntentRef = useRef(contextIntent);
  useLayoutEffect(() => { contextIntentRef.current = contextIntent; }, [contextIntent]);
  const cleanupHistorySentinel = useActivityHistoryCleanup();
  const { state } = useAuthSession();
  const user = state.kind === "authenticated" && state.context.role === "ADMIN" ? state.context.user : undefined;
  const canAmend = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("AMEND_ACTIVITY");
  const personal = useMemo(() => resolveAuthenticatedPersonalRepContext(state), [state]);
  const ownRepId = personal.kind === "resolved" ? personal.context.rep.id : undefined;
  const ownRepository = useActivityRepository();
  const [targets, setTargets] = useState<Target[]>([]);
  const [verifiedTargetsAuthority, setVerifiedTargetsAuthority] = useState("");
  const [targetId, setTargetId] = useState("");
  const [rows, setRows] = useState<ActivityOfficialRow[]>([]);
  const [verifiedTargetId, setVerifiedTargetId] = useState("");
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [recoveryCollisions, setRecoveryCollisions] = useState<AdminRecoveryRecord[]>([]);
  const draftsRef = useRef(drafts);
  const recoveryCollisionsRef = useRef(recoveryCollisions);
  useLayoutEffect(() => { recoveryCollisionsRef.current = recoveryCollisions; }, [recoveryCollisions]);
  const [month, setMonth] = useState(() => getTodayDateValue().slice(0, 7));
  const [selectedDate, setSelectedDate] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "calendar">("table");
  const [detailDate, setDetailDate] = useState<string>();
  const [calendarDate, setCalendarDate] = useState<string>();
  const [actionsOpen, setActionsOpen] = useState(false);
  const [planning, setPlanning] = useState<{ mode: CalendarPlanningMode; dates?: string[]; scope: string } | null>(null);
  const [pendingSwitch, setPendingSwitch] = useState<ContextSwitch | null>(null);
  const [contextNotice, setContextNotice] = useState<string>();
  const handledContextIntent = useRef("");
  const [contextFocus, setContextFocus] = useState<ContextSwitch | null>(null);
  const [revealedContextDate, setRevealedContextDate] = useState<ActivityContext | null>(null);
  const gear = useRef<HTMLButtonElement>(null);
  const planningOpener = useRef<HTMLElement | null>(null);
  const contextDialog = useRef<HTMLElement>(null);
  const contextOpener = useRef<HTMLElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const authorityKey = state.kind === "authenticated" && state.context.role === "ADMIN" && user ? JSON.stringify([
    user.agencyId, user.id, state.context.role,
    state.context.capabilities.filter((capability) => capability === "VIEW_REP_ACTIVITY" || capability === "AMEND_ACTIVITY").sort(), ownRepId,
    state.context.personalRep ? [...state.context.personalRep.capabilities].sort() : [],
  ]) : "";
  const rowReadScope = JSON.stringify([authorityKey, targetId, month]);
  const currentRowReadScope = useRef(rowReadScope);
  const verifiedRowsScope = useRef("");
  // Retaining an in-memory draft is recovery, never evidence that rows or
  // authority are verified. A failed same-scope read must not erase it.
  const memoryDraftScope = useRef("");
  const [verifiedReadScope, setVerifiedReadScope] = useState("");
  const rememberVerifiedScope = useCallback((key: string) => {
    verifiedRowsScope.current = key;
    setVerifiedReadScope(key);
  }, []);
  const deferredRefreshScope = useRef<string | undefined>(undefined);
  useLayoutEffect(() => { currentRowReadScope.current = rowReadScope; }, [rowReadScope]);
  const savingRef = useRef(false);
  const workingCalendar = useWorkingCalendar({ monthKey: month, repId: targetId,
    enabled: Boolean(user && targetId && verifiedTargetId === targetId) });
  const { status: calendarStatus, snapshot: calendarSnapshot, pending: calendarPending, refresh: refreshCalendar } = workingCalendar;
  const competitionCounts = useCompetitionActivity({ agencyId: user?.agencyId, userId: user?.id,
    repId: targetId, ownRepId, monthKey: month, enabled: Boolean(user && targetId),
    canEditDate: (date) => Boolean(canAmend && targetId && verifiedTargetId === targetId && !loading &&
      calendarStatus === "ready" && !calendarPending && date <= getTodayDateValue() &&
      !calendarSnapshot?.availability.some((item) => item.dateKey === date && item.workingHours === 0)) });
  const requestGeneration = useRef(0);
  const historyGuard = useRef<{ marker: string; state: object; url: string; restoration: ScrollRestoration } | undefined>(undefined);
  const storageWarning = "Device recovery is unavailable. Keep this page open until the latest change is confirmed saved.";
  const updateDrafts = useCallback((next: (current: Record<string, Draft>) => Record<string, Draft>) => {
    const result = next(draftsRef.current);
    draftsRef.current = result;
    setDrafts(result);
  }, []);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    void fetch("/api/august-mvp/admin-activity", { cache: "no-store" })
      .then(async (response) => ({ response, data: await response.json() as { ok?: boolean; targets?: Target[]; detail?: string } }))
      .then(({ response, data }) => {
        if (cancelled) return;
        if (response.status === 403) {
          let cleanupFailed = false;
          try { purgeAdminPendingForActor(window.localStorage,
            { agencyId: user.agencyId, userId: user.id }); }
          catch { cleanupFailed = true; }
          ++requestGeneration.current;
          memoryDraftScope.current = "";
          setVerifiedTargetsAuthority("");
          setTargets([]); setRows([]); setVerifiedTargetId(""); setRecoveryCollisions([]); updateDrafts(() => ({}));
          setMessage(cleanupFailed ? "Admin access was denied. Saved rows are hidden, but device drafts could not be removed; clear browser storage before using this profile again." :
            "Admin access was denied. Saved rows are hidden and this account's Admin device drafts were removed.");
          return;
        }
        if (!response.ok || !data.ok || !Array.isArray(data.targets)) throw new Error(data.detail || "Rep list unavailable.");
        setTargets(data.targets);
        setVerifiedTargetsAuthority(authorityKey);
        if (contextIntentRef.current.kind === "none" && ownRepId && data.targets.some((target) => target.id === ownRepId)) setTargetId((current) => current || ownRepId);
      }).catch(() => { if (!cancelled) { setTargets([]); setRows([]); setVerifiedTargetId(""); setRecoveryCollisions([]);
        setVerifiedTargetsAuthority("");
        setMessage("Admin Rep list could not be verified. Saved rows are hidden; retry after checking your access."); } });
    return () => { cancelled = true; };
  }, [user, ownRepId, authorityKey, updateDrafts]);

  const loadRows = useCallback(async (repId: string, recover: boolean) => {
    if (!user || !repId) return;
    const requestScope = JSON.stringify([authorityKey, repId, month]);
    const preserveScopedRead = recover && verifiedRowsScope.current === requestScope;
    const sameMemoryScope = memoryDraftScope.current === requestScope;
    const preserveScopedDrafts = recover && sameMemoryScope &&
      (Object.keys(draftsRef.current).length > 0 || recoveryCollisionsRef.current.length > 0);
    const generation = ++requestGeneration.current;
    setLoading(true);
    if (!preserveScopedRead) { rememberVerifiedScope(""); setRows([]); setVerifiedTargetId(""); }
    if (!recover || !sameMemoryScope) {
      memoryDraftScope.current = requestScope;
      setSelectedDate(""); setRecoveryCollisions([]); updateDrafts(() => ({}));
    }
    try {
      const response = await fetch(`/api/august-mvp/admin-activity?repId=${encodeURIComponent(repId)}`,
        { cache: "no-store" });
      const result = await response.json() as ReadResult;
      if (generation !== requestGeneration.current || currentRowReadScope.current !== requestScope) return;
      if (response.status === 403) {
        let cleanupFailed = false;
        const targetOnly = !result.ok && result.protectedReason === "TARGET_INELIGIBLE";
        try { purgeAdminPendingForActor(window.localStorage,
          { agencyId: user.agencyId, userId: user.id, ...(targetOnly ? { repId } : {}) }); }
        catch { cleanupFailed = true; }
        memoryDraftScope.current = "";
        rememberVerifiedScope(""); setRows([]); setVerifiedTargetId(""); setRecoveryCollisions([]); updateDrafts(() => ({}));
        setMessage(cleanupFailed ? "Admin or selected Rep access was denied. Saved rows are hidden, but device drafts could not be removed; clear browser storage before using this profile again." :
          targetOnly ? "Selected Rep access was denied. Saved rows are hidden and this Rep's Admin device drafts were removed." :
            "Admin access was denied. Saved rows are hidden and this account's Admin device drafts were removed.");
        return;
      }
      if (!response.ok || !result.ok || !Array.isArray(result.rows)) throw new Error(
        result.ok ? "Saved Activity read is incomplete." : result.detail);
      if (result.rows.some((row) => row.activityOwnerRep.repId !== repId)) throw new Error("Selected Rep read is inconsistent.");
      setRows(result.rows);
      rememberVerifiedScope(requestScope);
      setVerifiedTargetId(repId);
      if (!preserveScopedDrafts) {
        const restored: Record<string, Draft> = {};
        let storageReadFailed = false;
        try {
          const records = listAdminPending(window.localStorage,
            { agencyId: user.agencyId, userId: user.id, repId }, ownRepId)
            .filter((record) => record.scope.date.startsWith(month));
          const counts = new Map<string, number>();
          for (const item of records) counts.set(item.scope.date, (counts.get(item.scope.date) ?? 0) + 1);
          setRecoveryCollisions(records.filter((item) => (counts.get(item.scope.date) ?? 0) > 1));
          for (const item of records) {
            if ((counts.get(item.scope.date) ?? 0) > 1) continue;
            const saved = result.rows.find((row) => row.date === item.scope.date);
            restored[item.scope.date] = {
              record: item, phase: sameRevision(saved, item.origin) ? "pending" :
                workspaceReceiptCandidate(saved, item, user.id) && saved &&
                sameValues(projectedForm(saved), item.values) ? "uncertain" : "conflict",
            };
          }
        } catch { storageReadFailed = true; }
        updateDrafts(() => restored);
        if (!preserveScopedRead) setSelectedDate(month === getTodayDateValue().slice(0, 7) ? getTodayDateValue() : `${month}-01`);
        setMessage(storageReadFailed ? `Saved Activity loaded, but pending device edits could not be checked. ${storageWarning}` : Object.keys(restored).length
          ? "Pending edits were recovered for this signed-in Admin and Rep. Review conflicts before saving."
          : result.rows.some((row) => row.date.startsWith(month)) ? "" : "No saved Activity this month.");
      } else {
        updateDrafts((current) => {
          const next = { ...current };
          for (const [date, draft] of Object.entries(current)) {
            const saved = result.rows.find((row) => row.date === date);
            if (!sameRevision(saved, draft.record.origin)) {
              // Equal values alone cannot prove that this Admin's correction was accepted.
              // The original revision is retained for the server's audited receipt check.
              next[date] = { ...draft, phase: workspaceReceiptCandidate(saved, draft.record, user.id) && saved &&
                sameValues(projectedForm(saved), draft.record.values) ? "uncertain" : "conflict" };
            } else next[date] = { ...draft, phase: "pending" };
          }
          return next;
        });
        setMessage(Object.keys(draftsRef.current).length ? "Saved Activity refreshed. Pending edits are retained." : "");
      }
    } catch {
      if (generation !== requestGeneration.current || currentRowReadScope.current !== requestScope) return;
      rememberVerifiedScope(""); setRows([]); setVerifiedTargetId("");
      setMessage("Selected Rep Activity could not be verified. Pending edits are retained on this page; check access and retry.");
    } finally { if (generation === requestGeneration.current) setLoading(false); }
  }, [user, authorityKey, ownRepId, month, updateDrafts, rememberVerifiedScope]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (!targetId) return;
      const sameScope = memoryDraftScope.current === rowReadScope;
      if (sameScope && (savingRef.current || Object.keys(draftsRef.current).length > 0)) {
        deferredRefreshScope.current = rowReadScope;
        return;
      }
      deferredRefreshScope.current = undefined;
      void loadRows(targetId, sameScope);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [targetId, loadRows, rowReadScope]);

  const pending = Object.keys(drafts).length > 0 || recoveryCollisions.length > 0 || saving || workingCalendar.pending || competitionCounts.hasPending;
  useEffect(() => {
    if (saving || Object.keys(drafts).length > 0 || !targetId || deferredRefreshScope.current !== rowReadScope) return;
    deferredRefreshScope.current = undefined;
    if (verifiedRowsScope.current === rowReadScope) void loadRows(targetId, true);
  }, [saving, drafts, targetId, rowReadScope, loadRows]);
  useEffect(() => {
    if (!pending) return;
    const beforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    const beforeLeave = (event: Event) => { event.preventDefault(); setMessage(
      "Wait for the latest amendment to save, or discard pending changes before leaving."); };
    window.addEventListener("beforeunload", beforeUnload);
    window.addEventListener("zpe:activity-before-leave", beforeLeave);
    return () => { window.removeEventListener("beforeunload", beforeUnload);
      window.removeEventListener("zpe:activity-before-leave", beforeLeave); };
  }, [pending]);
  useEffect(() => {
    if (!pending) {
      const guard = historyGuard.current;
      historyGuard.current = undefined;
      if (guard && window.history.state?.__zpeAdminActivityGuard === guard.marker) cleanupHistorySentinel(guard.restoration);
      return;
    }
    if (window.history.length <= 1) return;
    if (!historyGuard.current) {
      const marker = crypto.randomUUID();
      const prior = window.history.state;
      const state = { ...(prior && typeof prior === "object" ? prior : {}), __zpeAdminActivityGuard: marker };
      const restoration = window.history.scrollRestoration;
      historyGuard.current = { marker, state, url: window.location.href, restoration };
      pushActivityHistoryGuard(state, window.location.href, restoration);
    }
    function onBack(event: PopStateEvent) {
      const guard = historyGuard.current;
      if (!guard || window.history.state?.__zpeAdminActivityGuard === guard.marker) return;
      event.stopImmediatePropagation();
      pushActivityHistoryGuard(guard.state, guard.url, guard.restoration);
      setMessage("Pending Admin Activity edits remain. Wait for save or discard them before using Back.");
    }
    window.addEventListener("popstate", onBack, true);
    return () => window.removeEventListener("popstate", onBack, true);
  }, [pending, cleanupHistorySentinel]);

  const saveDate = useCallback(async (date: string) => {
    const draft = draftsRef.current[date];
    const saved = rows.find((row) => row.date === date);
    const possibleReceipt = draft && user && workspaceReceiptCandidate(saved, draft.record, user.id) && saved &&
      sameValues(projectedForm(saved), draft.record.values);
    if (!user || !targetId || verifiedTargetId !== targetId || !draft ||
      (!sameRevision(saved, draft.record.origin) && !possibleReceipt) ||
      draft.phase !== "pending" || savingRef.current || !canAmend) return;
    const receiptRetry = Boolean(draft.confirmReceipt && possibleReceipt);
    if (!date.startsWith(month) || (!receiptRetry && calendarStatus !== "ready") || calendarPending ||
      (draft.record.operationOrigin === "OWN_REP" && ownRepository.durableStorageStatus.kind !== "available")) return;
    if (!receiptRetry && calendarSnapshot?.availability.some((item) => item.dateKey === date && item.workingHours === 0)) {
      updateDrafts((current) => current[date] ? { ...current, [date]: { ...current[date], phase: "failed" } } : current);
      setMessage("This date is OOO. Your draft is retained. Change availability before editing or retrying.");
      return;
    }
    const validation = validateActivityEntryForm(draft.record.values, new Date(), { allowOlderExistingRowAmendment: draft.record.operationOrigin === "ADMIN" });
    if (!validation.valid) {
      updateDrafts((current) => current[date] ? { ...current,
        [date]: { ...current[date], phase: "failed" } } : current);
      setMessage(`${date} needs correction: ${validation.issues.map((issue) => issue.message).join(" ")}`);
      return;
    }
    savingRef.current = true;
    setSaving(true);
    updateDrafts((current) => ({ ...current, [date]: { ...current[date], phase: "saving" } }));
    const generation = requestGeneration.current;
    try {
      let status: number;
      let result: { ok?: boolean; row?: ActivityOfficialRow; detail?: string; protectedReason?: string };
      if (draft.record.operationOrigin === "OWN_REP") {
        if (ownRepId !== targetId || personal.kind !== "resolved") return;
        // These legacy client references are display/preview inputs only. Production
        // authority, mapping and audit identity are re-resolved by the existing server lane.
        const actor: User = { id: user.id as User["id"], displayName: user.displayName, email: user.email,
          assignedRoleKey: "ADMIN", roleDisplayIsSecurityEnforcement: false, productionAuthImplemented: false,
          boundary: "AUTHENTICATED_OWN_REP_CLIENT_REFERENCE" };
        const ownerRep: Rep = { id: personal.context.rep.id, displayName: personal.context.rep.displayName,
          lifecycleStatus: "ACTIVE", isTest: false, externalAccountLinkStatus: "NOT_APPLICABLE", hasHistory: rows.length > 0,
          deletionAllowed: false, repIdReuseAllowed: false, requiresUserMappingContext: true,
          boundary: "AUTHENTICATED_OWN_REP_CLIENT_REFERENCE" };
        const mapping: UserRepMapping = { userId: actor.id, repId: ownerRep.id, status: "ACTIVE", isPrimary: true,
          active: true, productionAuthImplemented: false, boundary: "AUTHENTICATED_OWN_REP_CLIENT_REFERENCE" };
        const input = { actor, ownerRep, mapping,
          formValues: draft.record.values,
          ...(draft.record.origin.expectedAbsent === true ? {} : { expectedRevision: {
            updatedAt: draft.record.origin.updatedAt, editCount: draft.record.origin.editCount } }) };
        const ownResult = draft.record.origin.expectedAbsent === true ? await ownRepository.createActivityRow(input) :
          await ownRepository.updateActivityRow(draft.record.origin.id, input);
        result = ownResult.ok ? { ok: true, row: ownResult.row } : {
          ok: false, detail: ownResult.message, protectedReason: ownResult.protectedReason };
        status = ownResult.ok ? 200 : ownResult.protectedReason === "WRITE_OUTCOME_UNCONFIRMED" ? 0 :
          ownResult.protectedReason === "ACTIVITY_ROW_CONFLICT" || ownResult.protectedReason === "ACTIVITY_DAY_OOO" ? 409 : 400;
      } else {
      const response = await fetch("/api/august-mvp/admin-activity", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ targetRepId: targetId,
          ...(draft.record.origin.expectedAbsent === true ? { expectedAbsent: true } : {
            rowId: draft.record.origin.id,
            expectedRevision: { updatedAt: draft.record.origin.updatedAt,
              editCount: draft.record.origin.editCount },
          }), formValues: draft.record.values }),
      });
      result = await response.json() as typeof result;
      status = response.status;
      }
      if (generation !== requestGeneration.current) return;
      if (status < 200 || status >= 300 || !result.ok || !result.row || result.row.activityOwnerRep.repId !== targetId) {
        const businessBlocked = result.protectedReason === "ACTIVITY_DAY_OOO" || result.protectedReason === "ACTIVITY_AVAILABILITY_UNAVAILABLE";
        if (businessBlocked) void refreshCalendar();
        const confirmedDenied = status === 403 && result.protectedReason !== "MUTATION_ORIGIN_DENIED";
        const targetOnly = result.protectedReason === "TARGET_INELIGIBLE";
        const authorityLost = status === 401 || confirmedDenied;
        const phase = businessBlocked ? "failed" : status === 409 ? "conflict" : authorityLost || status === 0 ? "uncertain" : "failed";
        updateDrafts((current) => current[date] ? { ...current, [date]: { ...current[date], phase } } : current);
        if (authorityLost || (status === 409 && !businessBlocked)) { setRows([]); setVerifiedTargetId(""); }
        if (confirmedDenied) {
          let cleanupFailed = false;
          try { purgeAdminPendingForActor(window.localStorage,
            { agencyId: user.agencyId, userId: user.id, ...(targetOnly ? { repId: targetId } : {}) }); }
          catch { cleanupFailed = true; }
          memoryDraftScope.current = "";
          setRecoveryCollisions([]); updateDrafts(() => ({}));
          setMessage(cleanupFailed ? "Admin amendment authority was denied. Saved rows are hidden, but device drafts could not be removed; clear browser storage before using this profile again." :
            targetOnly ? "Selected Rep access was denied. Saved rows are hidden and this Rep's Admin device drafts were removed." :
              "Admin amendment authority was denied. Saved rows are hidden and this account's Admin device drafts were removed.");
          return;
        }
        setMessage(authorityLost ? "Admin session could not be verified. The Rep's saved Activity is hidden; refresh after signing in again. Pending edits remain scoped to this account on this device." :
          result.protectedReason === "ACTIVITY_DAY_OOO" ? "This date is OOO. Your draft is retained. Change availability before retrying." :
          result.protectedReason === "ACTIVITY_AVAILABILITY_UNAVAILABLE" ? "Availability could not be verified. Your draft is retained; refresh the calendar before retrying." :
          status === 409 ? "The saved day changed. Refresh saved Activity and review the current values before applying your pending edit." :
             result.detail || "Save was not confirmed. Check saved Activity before retrying.");
        return;
      }
      const acceptedRow = result.row;
      setRows((current) => current.some((row) => row.date === date) ?
        current.map((row) => row.date === date ? acceptedRow : row) : [...current, acceptedRow]);
      let saveMessage = draft.record.origin.expectedAbsent === true ?
        "Saved new Activity day for the selected Rep." : "Saved Admin amendment for the selected Rep.";
      updateDrafts((current) => {
        const latest = current[date];
        if (!latest) return current;
        if (latest.record.updatedAt === draft.record.updatedAt &&
          sameValues(latest.record.values, draft.record.values)) {
          try { if (!removeMatchingAdminPending(window.localStorage, draft.record)) {
            saveMessage = "Saved this amendment. A different pending edit from another tab remains on this device.";
          } } catch { saveMessage = "Saved, but device recovery cleanup failed. Keep this page open and retry cleanup.";
            return { ...current, [date]: { ...latest, phase: "uncertain" } }; }
          const next = { ...current }; delete next[date]; return next;
        }
        const revised = { ...latest.record, origin: { expectedAbsent: false as const, id: acceptedRow.id,
          updatedAt: acceptedRow.updatedAt, editCount: acceptedRow.editCount } };
        try { writeAdminPending(window.localStorage, revised); }
        catch { saveMessage = `Saved the earlier amendment. Latest edits remain pending. ${storageWarning}`; }
        if (saveMessage === "Saved Admin amendment for the selected Rep." ||
          saveMessage === "Saved new Activity day for the selected Rep.")
          saveMessage = "Saved the earlier amendment. Latest edits are still pending.";
        return { ...current, [date]: { record: revised, phase: "pending" } };
      });
      setMessage(saveMessage);
      if (draft.record.operationOrigin === "ADMIN" && targetId === ownRepId) void ownRepository.refreshActivityRows();
    } catch {
      if (generation === requestGeneration.current) {
        updateDrafts((current) => current[date] ? { ...current,
          [date]: { ...current[date], phase: "uncertain" } } : current);
        setMessage("Save outcome is uncertain. Refresh saved Activity before retrying; your pending values remain on this device.");
      }
    } finally { savingRef.current = false; setSaving(false); }
  }, [user, targetId, verifiedTargetId, rows, canAmend, updateDrafts, ownRepId, ownRepository, personal, month,
    calendarStatus, calendarSnapshot, calendarPending, refreshCalendar]);

  useEffect(() => {
    const next = Object.entries(drafts).find(([date, draft]) => date.startsWith(month) && draft.phase === "pending");
    if (!next || loading || saving) return;
    const timer = window.setTimeout(() => { void saveDate(next[0]); }, Math.max(0, next[1].record.updatedAt + 900 - Date.now()));
    return () => window.clearTimeout(timer);
  }, [drafts, loading, saving, saveDate, month]);

  function edit(date: string, field: keyof ActivityEntryFormValues, value: string, eventTime: number) {
    const saved = rows.find((row) => row.date === date);
    if (!user || !targetId || verifiedTargetId !== targetId || !canAmend ||
      !parseDateInput(date) || date > getTodayDateValue() || workingCalendar.status !== "ready" ||
      recoveryCollisions.some((record) => record.scope.date === date) ||
      workingCalendar.snapshot?.availability.some((item) => item.dateKey === date && item.workingHours === 0)) return;
    const prior = draftsRef.current[date];
    const operationOrigin = prior?.record.operationOrigin ?? activityOperationOrigin(ownRepId, targetId, date, getTodayDateValue());
    if (operationOrigin === "OWN_REP" && (ownRepository.durableStorageStatus.kind !== "available" ||
      !isActivityDateInsideSelfEditWindow(date, getTodayDateValue()))) return;
    const scope: AdminRecoveryScope = { agencyId: user.agencyId, userId: user.id, repId: targetId, date };
    const original = saved ? projectedForm(saved) : createInitialActivityFormValues(date);
    const values = { ...(prior?.record.values ?? original),
      [field]: normalizedEdit(field, value) };
    if (sameValues(values, original)) {
      if (!prior) return;
      if (prior.phase === "pending" || prior.phase === "failed") {
        try {
          if (!removeMatchingAdminPending(window.localStorage, prior.record)) {
            updateDrafts((current) => { const next = { ...current }; delete next[date]; return next; });
            setMessage("Saved values restored on this page. A different pending edit from another tab remains on this device.");
            return;
          }
          updateDrafts((current) => { const next = { ...current }; delete next[date]; return next; });
          setMessage("Saved values restored. No amendment is pending for this day.");
          return;
        } catch { setMessage("Device recovery could not be cleared. Keep the pending edit until storage is available."); return; }
      }
    }
    // Keep a real wall-clock timestamp: recovery expiry must never see a locally invented future time.
    const updatedAt = eventTime;
    const record: AdminRecoveryRecord = { scope, values, updatedAt,
      operationOrigin,
      origin: prior?.record.origin ?? (saved ? { expectedAbsent: false, id: saved.id,
        updatedAt: saved.updatedAt, editCount: saved.editCount } : { expectedAbsent: true }) };
    try { writeAdminPending(window.localStorage, record); }
    catch { setMessage(storageWarning); }
    updateDrafts((current) => ({ ...current, [date]: {
      record, phase: current[date]?.phase === "conflict" ? "conflict" : "pending",
    } }));
  }

  const today = getTodayDateValue();
  const monthDate = useMemo(() => parseDateInput(`${month}-01`) ?? parseDateInput(`${today.slice(0, 7)}-01`)!, [month, today]);
  const showVerifiedTarget = Boolean(targetId && verifiedTargetId === targetId && verifiedReadScope === rowReadScope);
  const ready = showVerifiedTarget && !loading;
  const days = useMemo(() => buildActivityDays({
    monthDate, todayDate: today, selectedRepId: targetId,
    rows, drafts: Object.fromEntries(Object.entries(drafts).map(([date, item]) => [date, item.record.values])),
    saveFailedDateKeys: Object.entries(drafts).filter(([, item]) => item.phase === "failed").map(([date]) => date),
    unconfirmedDateKeys: Object.entries(drafts).filter(([, item]) => item.phase === "uncertain").map(([date]) => date),
    protectedDateKeys: [...competitionCounts.protectedDates, ...Object.keys(drafts), ...recoveryCollisions.map((record) => record.scope.date)], administrative: true,
    dateEditable: (date) => !recoveryCollisions.some((record) => record.scope.date === date) &&
      ((drafts[date]?.record.operationOrigin ?? activityOperationOrigin(ownRepId, targetId, date, today)) !== "OWN_REP" ||
        (ownRepository.durableStorageStatus.kind === "available" && isActivityDateInsideSelfEditWindow(date, today))),
    readAvailable: ready && canAmend, calendarAvailable: workingCalendar.status === "ready",
    readVerificationPending: showVerifiedTarget && loading && canAmend,
    calendarPresentationAvailable: Boolean(workingCalendar.snapshot),
    availability: workingCalendar.snapshot?.availability, holidays: workingCalendar.snapshot?.holidays,
    selectedWorkingDateKeys: workingCalendar.snapshot?.selections.filter((item) => item.selected).map((item) => item.dateKey),
  }), [monthDate, today, targetId, rows, drafts, recoveryCollisions, ready, showVerifiedTarget, loading, canAmend, ownRepId,
    ownRepository.durableStorageStatus.kind, workingCalendar.status, workingCalendar.snapshot, competitionCounts.protectedDates]);
  const selectedDay = days.find((day) => day.dateKey === selectedDate) ?? days.find((day) => day.dateKey === today) ?? days[0];
  const calendarDay = days.find((day) => day.dateKey === calendarDate);
  const householdDay = days.find((day) => day.dateKey === detailDate);
  const scope = JSON.stringify([user?.agencyId, user?.id, targetId, month]);
  const hasUncertain = Object.values(drafts).some((draft) => draft.phase === "uncertain") || competitionCounts.hasUncertain;

  useEffect(() => {
    if (!actionsOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !gear.current?.parentElement?.contains(event.target)) setActionsOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActionsOpen(false); gear.current?.focus(); }
    };
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", escape);
    return () => { window.removeEventListener("pointerdown", closeOutside); window.removeEventListener("keydown", escape); };
  }, [actionsOpen]);
  useEffect(() => {
    if (!pendingSwitch) return;
    const frame = window.requestAnimationFrame(() => contextDialog.current?.querySelector<HTMLElement>("button:not(:disabled)")?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [pendingSwitch]);

  const currentContextIntent = useCallback((next: ContextSwitch) => !next.intentKey || !(next.authorityKey !== authorityKey || verifiedTargetsAuthority !== authorityKey ||
      contextIntentRef.current.kind !== "requested" || contextIntentRef.current.key !== next.intentKey ||
      !targets.some((target) => target.id === next.repId) || next.month > today.slice(0, 7)),
  [authorityKey, verifiedTargetsAuthority, targets, today]);
  const applyContext = useCallback((next: ContextSwitch) => {
    if (!currentContextIntent(next)) {
      setContextNotice("This Activity link is no longer available. Choose a Rep and month directly.");
      setPendingSwitch(null); return;
    }
    ++requestGeneration.current;
    setPlanning(null); setActionsOpen(false); setCalendarDate(undefined); setDetailDate(undefined);
    setSelectedDate(next.date ?? (next.month === today.slice(0, 7) ? today : `${next.month}-01`));
    setMonth(next.month); setPendingSwitch(null);
    setRevealedContextDate(next.intentKey ? next : null);
    setContextFocus(next.intentKey ? next : null);
    if (next.intentKey) setViewMode("table");
    if (next.repId !== targetId) {
      setRows([]); setVerifiedTargetId(""); setRecoveryCollisions([]); updateDrafts(() => ({})); setTargetId(next.repId);
    }
  }, [currentContextIntent, today, targetId, updateDrafts]);
  const switchContext = useCallback((next: ContextSwitch) => {
    if (!next.intentKey) setContextNotice(undefined);
    if (!next.intentKey && next.repId === targetId && next.month === month) return;
    if (pending || workingCalendar.pending) {
      contextOpener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setCalendarDate(undefined); setDetailDate(undefined); setActionsOpen(false); setPendingSwitch(next); return;
    }
    applyContext(next);
  }, [targetId, month, pending, workingCalendar.pending, applyContext]);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
    setPendingSwitch((current) => current?.intentKey && !currentContextIntent(current) ? null : current);
    if (contextIntent.kind === "none") return;
    const key = JSON.stringify([authorityKey, contextIntent.key]);
    if (handledContextIntent.current === key) return;
    if (contextIntent.kind === "invalid") {
      handledContextIntent.current = key; setContextNotice(contextIntent.message); setPendingSwitch(null); setContextFocus(null); return;
    }
    if (!authorityKey || verifiedTargetsAuthority !== authorityKey) return;
    handledContextIntent.current = key;
    if (!targets.some((target) => target.id === contextIntent.context.repId) || contextIntent.context.month > today.slice(0, 7)) {
      setContextNotice("This Activity link is not available for the selected Rep or month. Choose a Rep and month directly.");
      setPendingSwitch(null); setContextFocus(null); return;
    }
    setContextNotice(undefined);
    switchContext({ ...contextIntent.context, intentKey: contextIntent.key, authorityKey });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [contextIntent, authorityKey, verifiedTargetsAuthority, targets, today, switchContext, currentContextIntent]);
  useEffect(() => {
    if (!contextFocus || !ready || workingCalendar.status !== "ready" || workingCalendar.pending ||
      contextIntent.kind !== "requested" || contextFocus.intentKey !== contextIntent.key ||
      contextFocus.repId !== targetId || contextFocus.month !== month || contextFocus.authorityKey !== authorityKey) return;
    const date = contextFocus.date ?? (month === today.slice(0, 7) ? today : `${month}-01`);
    const frame = window.requestAnimationFrame(() => {
      if (contextIntentRef.current.kind !== "requested" || contextIntentRef.current.key !== contextFocus.intentKey) return;
      if (focusActivityContextDate(date)) { setSelectedDate(date); setContextFocus(null); }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [contextFocus, contextIntent, ready, workingCalendar.status, workingCalendar.pending, targetId, month, authorityKey, today]);
  function stayInContext() {
    setPendingSwitch(null);
    window.requestAnimationFrame(() => contextOpener.current?.isConnected && contextOpener.current.focus());
  }
  function discardAllPending(): boolean {
    if (saving || hasUncertain || recoveryCollisions.length) return false;
    if (!competitionCounts.discard()) return false;
    try {
      for (const item of Object.values(draftsRef.current)) {
        if (!removeMatchingAdminPending(window.localStorage, item.record)) {
          setMessage("This page's draft was discarded. A different edit from another tab remains on this device.");
        }
      }
      updateDrafts(() => ({}));
      setMessage("Pending changes on this page discarded. Saved Activity remains unchanged.");
      return true;
    } catch { setMessage("Device recovery could not be cleared. Keep the pending state until storage is available."); return false; }
  }
  function openPlanning(mode: CalendarPlanningMode, dates?: string[]) {
    planningOpener.current = dates && document.activeElement instanceof HTMLElement ? document.activeElement : gear.current;
    setActionsOpen(false); setCalendarDate(undefined); setDetailDate(undefined);
    setPlanning({ mode, dates, scope });
    void workingCalendar.preparePlanning();
  }
  function closePlanning() {
    const date = planning?.dates?.[0];
    setPlanning(null);
    window.requestAnimationFrame(() => {
      const opener = planningOpener.current;
      const usable = opener?.isConnected && !(opener instanceof HTMLInputElement && opener.disabled);
      const row = date ? document.querySelector<HTMLElement>(`tr[data-activity-date="${date}"]`) : null;
      (usable ? opener : row?.querySelector<HTMLElement>(".activity-availability-change, .activity-date-button") ?? gear.current)?.focus();
    });
  }
  function changeField(date: string, field: ActivityFieldKey, value: string) { edit(date, field, value, Date.now()); }
  function normalizePremium(date: string, field: "soldAllstatePremium" | "soldNonAllstatePremium", value: string) {
    const normalized = normalizePremiumInput(value);
    if (normalized !== value) changeField(date, field, normalized);
  }
  function discardDate(date: string) {
    const draft = draftsRef.current[date];
    if (!draft || saving || draft.phase === "uncertain") return;
    try {
      if (!removeMatchingAdminPending(window.localStorage, draft.record)) setMessage("Another tab's pending edit remains on this device.");
      updateDrafts((current) => { const next = { ...current }; delete next[date]; return next; });
    } catch { setMessage("Device recovery could not be cleared. Your pending edit remains."); }
  }

  return <section className="activity-engine" aria-label="Activity workspace">
    {contextNotice ? <p role="alert">{contextNotice}</p> : null}
    <div className="activity-month-bar">
      <div className="activity-admin-context activity-controls">
        <label>Rep <select aria-label="Rep" value={targetId} disabled={loading}
          onChange={(event) => switchContext({ repId: event.target.value, month: today.slice(0, 7) })}>
          <option value="">Choose a Rep</option>{targets.map((target) =>
            <option key={target.id} value={target.id}>{target.displayName}</option>)}
        </select></label>
        <label>Month <input aria-label="Month" type="month" value={month} max={today.slice(0, 7)}
          disabled={!targetId || loading} onChange={(event) => {
            const next = event.target.value;
            if (parseDateInput(`${next}-01`) && next <= today.slice(0, 7)) switchContext({ repId: targetId, month: next });
          }} /></label>
      </div>
      <div className="activity-view-toggle" aria-label="Activity view">
        <button aria-pressed={viewMode === "table"} onClick={() => { setContextFocus(null); setCalendarDate(undefined); setViewMode("table"); }} type="button">Table</button>
        <button aria-pressed={viewMode === "calendar"} onClick={() => { setContextFocus(null); setViewMode("calendar"); }} type="button">Calendar</button>
      </div>
      <div className="activity-actions-anchor">
        <button ref={gear} className="activity-actions-trigger" aria-label="Activity actions" title="Activity actions"
          aria-controls="activity-actions-popover" aria-expanded={actionsOpen} disabled={!ready}
          onClick={() => setActionsOpen((value) => !value)} type="button">⚙</button>
        {actionsOpen ? <div className="activity-actions-popover" id="activity-actions-popover" role="group" aria-label="Activity actions">
          <button onClick={() => openPlanning("availability")} type="button">Add OOO</button>
          <button onClick={() => openPlanning("working-days")} type="button">Add weekend day</button>
        </div> : null}
      </div>
    </div>
    {showVerifiedTarget && workingCalendar.status !== "ready" ? <p className={`activity-calendar-state${workingCalendar.status === "loading" && workingCalendar.snapshot ? " activity-refresh-status" : ""}`} role="status">
      Availability is being verified; editing is paused.
      {workingCalendar.status !== "loading" ? <button type="button" disabled={workingCalendar.pending} onClick={() => void workingCalendar.refresh()}>Retry workdays</button> : null}
    </p> : null}
    <CompetitionCountStatus model={competitionCounts} />
    {showVerifiedTarget ? viewMode === "table" ? <div className="activity-table-region">
        <ActivityTableView days={days.filter((day) => !isUnusedNonWorkingDay(day,
          revealedContextDate?.repId === targetId && revealedContextDate.month === month && revealedContextDate.date ? [revealedContextDate.date] : []))}
        onChange={changeField} onNormalizePremium={normalizePremium} onOpenHouseholdDetail={setDetailDate}
        onSelectDay={(date) => { setContextFocus(null); setSelectedDate(date); }} selectedDayKey={selectedDay?.dateKey ?? ""}
        onChangeAvailability={(date) => openPlanning("availability", [date])} competitionCounts={competitionCounts} onOpenDayDetail={setCalendarDate} />
        <ActivityMonthSummary monthDate={monthDate} repId={targetId} rows={rows}
          status={{ kind: "available", detail: "Selected Rep Activity verified." }} />
      </div> : <>
        <ActivityCalendarView days={days} onAddWeekend={(date) => { void workingCalendar.setWorkingDate(date, true); }}
          onOpenDay={setCalendarDate} revealedWeekendDateKeys={[]} selectedDayKey={selectedDay?.dateKey ?? ""} />
        <ActivityMonthSummary monthDate={monthDate} repId={targetId} rows={rows}
          status={{ kind: "available", detail: "Selected Rep Activity verified." }} />
      </> : !targetId ? <p>Choose a Rep to view Activity.</p> : null}
    {loading || message ? <p className="activity-calendar-state" role="status">{loading ? "Loading saved Activity…" : message}</p> : null}
    {targetId ? <div className="activity-recovery-actions">
      <small className="activity-save-hint">Edits recorded as {user?.displayName}.</small>
      <details className="activity-more-actions"><summary>More actions</summary>
        <button className="activity-secondary-button" type="button" disabled={loading || saving || workingCalendar.pending}
          onClick={() => { void loadRows(targetId, true); void workingCalendar.refresh();
            if (targetId === ownRepId) void ownRepository.refreshActivityRows(); }}>Refresh saved Activity</button>
      </details>
    </div> : null}
    {Object.entries(drafts).map(([date, draft]) => <section className="activity-change-review" key={date} aria-label={`Pending Activity ${date}`}>
      <strong>{date} · {draft.record.operationOrigin === "OWN_REP" ? "Own entry" : "Admin amendment"}</strong>
      <p>{draft.phase === "pending" ? "Pending save" : draft.phase === "saving" ? "Saving…" : draft.phase === "uncertain" ?
        "Save outcome is uncertain. Refresh saved Activity before retrying." : draft.phase === "conflict" ?
          "Saved values changed. Refresh and review the differences." : "Needs review. Your draft is retained."}</p>
      {!date.startsWith(month) ? <button type="button" disabled={saving || workingCalendar.pending} onClick={() => {
        setMonth(date.slice(0, 7)); setSelectedDate(date); setPlanning(null); setPendingSwitch(null);
      }}>Review pending month {date.slice(0, 7)}</button> : null}
      {draft.phase === "conflict" && ready ? <>
        <dl className="activity-review-diff">{[...activityMetricFields.map((field) => ({ key: field.key, label: field.label })),
          { key: "householdDetail" as const, label: "Household detail" }].filter((field) =>
            (rows.find((row) => row.date === date) ? projectedForm(rows.find((row) => row.date === date)!)[field.key] : "") !== draft.record.values[field.key]).map((field) =>
            <div key={field.key}><dt>{field.label}</dt><dd>Saved: {rows.find((row) => row.date === date) ? projectedForm(rows.find((row) => row.date === date)!)[field.key] || "blank" : "blank"}; pending: {draft.record.values[field.key] || "blank"}</dd></div>)}</dl>
        <button type="button" disabled={saving} onClick={() => {
          const latest = rows.find((row) => row.date === date);
          const revised: AdminRecoveryRecord = { ...draft.record, updatedAt: Date.now(), origin: latest ?
            { expectedAbsent: false, id: latest.id, updatedAt: latest.updatedAt, editCount: latest.editCount } : { expectedAbsent: true } };
          try {
            if (!replaceMatchingAdminPending(window.localStorage, draft.record, revised)) { setMessage("A different device draft must be reviewed first."); return; }
            updateDrafts((current) => ({ ...current, [date]: { record: revised, phase: "pending" } }));
          } catch { setMessage("Pending edit could not be stored. Your existing draft remains."); }
        }}>Apply pending values to latest saved day</button>
      </> : null}
      {draft.phase === "failed" || draft.phase === "uncertain" ? <button type="button" disabled={saving || !ready}
        onClick={() => updateDrafts((current) => ({ ...current, [date]: { ...current[date], phase: "pending", confirmReceipt: draft.phase === "uncertain" } }))}>
        {draft.phase === "uncertain" ? "Confirm prior save" : "Retry save"}</button> : null}
      <button type="button" disabled={saving || draft.phase === "uncertain"} onClick={() => discardDate(date)}>Discard pending changes</button>
      {days.find((day) => day.dateKey === date)?.isOOO ? <button type="button" onClick={() => openPlanning("availability", [date])}>Change availability</button> : null}
    </section>)}
    {ready && recoveryCollisions.length ? <section className="activity-change-review" role="alert" aria-label="Separate pending operation origins">
      <h3>Review separate pending edits</h3>
      <p>Own entry and Admin amendments exist for the same date. Both drafts are retained; resolve them separately before editing.</p>
      {recoveryCollisions.map((record) => <div key={`${record.operationOrigin}:${record.scope.date}`}>
        <strong>{record.scope.date} · {record.operationOrigin === "OWN_REP" ? "Own entry" : "Admin amendment"}</strong>
        <dl className="activity-review-diff">{activityMetricFields.filter((field) => record.values[field.key]).map((field) =>
          <div key={field.key}><dt>{field.label}</dt><dd>{record.values[field.key]}</dd></div>)}</dl>
        {record.values.householdDetail ? <p>Household detail: {record.values.householdDetail}</p> : null}
        <button disabled={saving} type="button" onClick={() => {
          try {
            if (!removeMatchingAdminPending(window.localStorage, record)) { setMessage("A newer edit from another tab must be reviewed first."); return; }
            void loadRows(targetId, false);
          } catch { setMessage("Device recovery could not be cleared. Both drafts remain."); }
        }}>Discard {record.operationOrigin === "OWN_REP" ? "own entry" : "Admin amendment"} for {record.scope.date}</button>
      </div>)}
    </section> : null}
    {planning?.scope === scope ? <ActivityCalendarPlanningDialog key={JSON.stringify([planning.scope, planning.mode, planning.dates])}
      mode={planning.mode} initialDates={planning.dates} snapshot={workingCalendar.snapshot} ready={workingCalendar.status === "ready"}
      selectedAdminTarget
      canWrite={workingCalendar.canWrite} pending={workingCalendar.pending} error={workingCalendar.error} errorReason={workingCalendar.errorReason}
      savedActivityDates={[...rows.map((row) => row.date), ...(competitionCounts.snapshot?.rows.map((row) => row.dateKey) ?? [])]} activityBlockedDates={[...Object.values(competitionCounts.drafts).map((draft) => draft.scope.dateKey), ...Object.keys(drafts), ...recoveryCollisions.map((record) => record.scope.date)]}
      suspended={Boolean(pendingSwitch)} onClose={closePlanning} onSwitchMode={(mode) => openPlanning(mode)}
      onRefresh={() => void workingCalendar.preparePlanning()} onAddWorkingDates={workingCalendar.addWorkingDates}
      onSetAvailability={(dates, hours) => {
        if (hours === 0 && dates.some((date) => Object.values(competitionCounts.drafts).some((draft) => draft.scope.dateKey === date) || draftsRef.current[date] || recoveryCollisions.some((record) => record.scope.date === date))) return Promise.resolve(false);
        return workingCalendar.setAvailability(dates, hours);
      }} /> : null}
    {calendarDay ? <ActivityCalendarDayDialog day={calendarDay} onChange={changeField} onNormalizePremium={normalizePremium}
      competitionCounts={competitionCounts}
      onClose={() => setCalendarDate(undefined)} onReviewSave={() => setCalendarDate(undefined)}
      onChangeAvailability={(date) => openPlanning("availability", [date])}
      onSetWorkingDate={(date, selected) => {
        if (draftsRef.current[date] || Object.values(competitionCounts.drafts).some((draft) => draft.scope.dateKey === date)) { setMessage("Resolve this date's pending Activity before changing its working-day selection."); return; }
        void workingCalendar.setWorkingDate(date, selected);
      }} workingDateDisabled={workingCalendar.status !== "ready"} workingDatePending={workingCalendar.pending}
      saveNeedsReview={pending} saveStatusLabel={saving ? "Saving…" : pending ? "Needs review" : "No pending edits"} /> : null}
    {householdDay ? <HouseholdDetailDialog key={householdDay.repDateKey} day={householdDay} onChange={changeField} onClose={() => setDetailDate(undefined)} /> : null}
    {pendingSwitch ? <div className="activity-detail-modal" role="presentation"><section className="activity-detail-modal__panel"
      role="dialog" aria-modal="true" aria-labelledby="activity-context-title" ref={contextDialog}
      onKeyDown={(event) => {
        if (event.key === "Escape") { event.preventDefault(); stayInContext(); }
        if (event.key !== "Tab") return;
        const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
        if (!buttons.length) return;
        if (event.shiftKey && document.activeElement === buttons[0]) { event.preventDefault(); buttons.at(-1)?.focus(); }
        else if (!event.shiftKey && document.activeElement === buttons.at(-1)) { event.preventDefault(); buttons[0].focus(); }
      }}>
      <h3 id="activity-context-title">Change Activity view?</h3>
      <p>{saving || workingCalendar.pending ? "Wait for the current request to finish." : hasUncertain ?
        "Refresh saved Activity to confirm the earlier save before changing views." : pending ?
          "Save or explicitly discard pending Activity before changing Rep or month." : "Your entries are resolved."}</p>
      {!pending && !workingCalendar.pending ? <button type="button" onClick={() => applyContext(pendingSwitch)}>Continue</button> : null}
      {!saving && !hasUncertain && (Object.keys(drafts).length || competitionCounts.hasPending) ? <button type="button"
        onClick={() => {
          if (!currentContextIntent(pendingSwitch)) {
            setPendingSwitch(null); setContextNotice("This Activity link changed. Your pending entries are unchanged."); return;
          }
          if (discardAllPending()) applyContext(pendingSwitch);
        }}>Discard and change view</button> : null}
      <button type="button" onClick={stayInContext}>Stay on Activity</button>
    </section></div> : null}
  </section>;
}
