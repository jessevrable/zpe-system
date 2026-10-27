"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuthSession } from "../../auth";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import { activityRowToFormValues, activityMetricFields, createInitialActivityFormValues, getTodayDateValue, parseDateInput, validateActivityEntryForm } from "./validation";
import type { ActivityEntryFormValues, ActivityOfficialRow } from "./types";
import { listAdminPending, purgeAdminPendingForActor, removeMatchingAdminPending, replaceMatchingAdminPending, writeAdminPending,
  type AdminRecoveryRecord, type AdminRecoveryScope } from "./admin-activity-recovery";

type Target = { id: string; displayName: string };
type Draft = { record: AdminRecoveryRecord; phase: "pending" | "saving" | "failed" | "uncertain" | "conflict" };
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
function normalizedEdit(field: keyof ActivityEntryFormValues, value: string): string {
  const metric = activityMetricFields.find((item) => item.key === field);
  const raw = value.trim();
  if (!metric || !raw || !/^\d+(?:\.\d+)?$/.test(raw) ||
    (metric.kind === "whole" && raw.includes("."))) return value;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && (metric.kind === "currency" ? Math.round(parsed) : parsed) === 0 ? "" : value;
}

export function AdminActivityClient() {
  const { state } = useAuthSession();
  const user = state.kind === "authenticated" && state.context.role === "ADMIN" ? state.context.user : undefined;
  const canAmend = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("AMEND_ACTIVITY");
  const [targets, setTargets] = useState<Target[]>([]);
  const [targetId, setTargetId] = useState("");
  const [rows, setRows] = useState<ActivityOfficialRow[]>([]);
  const [verifiedTargetId, setVerifiedTargetId] = useState("");
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const draftsRef = useRef(drafts);
  const [month, setMonth] = useState(() => getTodayDateValue().slice(0, 7));
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("Choose a Rep to review saved Activity.");
  const savingRef = useRef(false);
  const workingCalendar = useWorkingCalendar({ monthKey: month, repId: targetId,
    enabled: Boolean(user && targetId && verifiedTargetId === targetId && !loading) });
  const requestGeneration = useRef(0);
  const historyGuard = useRef<{ marker: string; state: object; url: string } | undefined>(undefined);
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
          setTargets([]); setRows([]); setVerifiedTargetId(""); updateDrafts(() => ({}));
          setMessage(cleanupFailed ? "Admin access was denied. Saved rows are hidden, but device drafts could not be removed; clear browser storage before using this profile again." :
            "Admin access was denied. Saved rows are hidden and this account's Admin device drafts were removed.");
          return;
        }
        if (!response.ok || !data.ok || !Array.isArray(data.targets)) throw new Error(data.detail || "Rep list unavailable.");
        setTargets(data.targets);
      }).catch(() => { if (!cancelled) { setTargets([]); setRows([]); setVerifiedTargetId("");
        setMessage("Admin Rep list could not be verified. Saved rows are hidden; retry after checking your access."); } });
    return () => { cancelled = true; };
  }, [user, updateDrafts]);

  const loadRows = useCallback(async (repId: string, recover: boolean) => {
    if (!user || !repId) return;
    const generation = ++requestGeneration.current;
    setLoading(true);
    if (!recover) { setRows([]); setVerifiedTargetId(""); setSelectedDate(""); updateDrafts(() => ({})); }
    try {
      const response = await fetch(`/api/august-mvp/admin-activity?repId=${encodeURIComponent(repId)}`,
        { cache: "no-store" });
      const result = await response.json() as ReadResult;
      if (generation !== requestGeneration.current) return;
      if (response.status === 403) {
        let cleanupFailed = false;
        const targetOnly = !result.ok && result.protectedReason === "TARGET_INELIGIBLE";
        try { purgeAdminPendingForActor(window.localStorage,
          { agencyId: user.agencyId, userId: user.id, ...(targetOnly ? { repId } : {}) }); }
        catch { cleanupFailed = true; }
        setRows([]); setVerifiedTargetId(""); updateDrafts(() => ({}));
        setMessage(cleanupFailed ? "Admin or selected Rep access was denied. Saved rows are hidden, but device drafts could not be removed; clear browser storage before using this profile again." :
          targetOnly ? "Selected Rep access was denied. Saved rows are hidden and this Rep's Admin device drafts were removed." :
            "Admin access was denied. Saved rows are hidden and this account's Admin device drafts were removed.");
        return;
      }
      if (!response.ok || !result.ok || !Array.isArray(result.rows)) throw new Error(
        result.ok ? "Saved Activity read is incomplete." : result.detail);
      if (result.rows.some((row) => row.activityOwnerRep.repId !== repId)) throw new Error("Selected Rep read is inconsistent.");
      setRows(result.rows);
      setVerifiedTargetId(repId);
      if (!recover) {
        const restored: Record<string, Draft> = {};
        let storageReadFailed = false;
        try {
          for (const item of listAdminPending(window.localStorage,
            { agencyId: user.agencyId, userId: user.id, repId })) {
            const saved = result.rows.find((row) => row.date === item.scope.date);
            if (saved || item.origin.expectedAbsent === true) restored[item.scope.date] = {
              record: item, phase: sameRevision(saved, item.origin) ? "pending" :
                saved && item.origin.expectedAbsent === true && saved.actingUser.userId === user.id &&
                saved.userRepMappingStatus === "ADMIN_CREATE" && saved.editCount === 0 &&
                sameValues(projectedForm(saved), item.values) ? "uncertain" : "conflict",
            };
          }
        } catch { storageReadFailed = true; }
        updateDrafts(() => restored);
        const selected = result.rows.find((row) => row.date === getTodayDateValue()) ?? result.rows[0];
        setSelectedDate(selected?.date ?? getTodayDateValue());
        setMonth(selected?.date.slice(0, 7) ?? getTodayDateValue().slice(0, 7));
        setMessage(storageReadFailed ? `Saved Activity loaded, but pending device edits could not be checked. ${storageWarning}` : Object.keys(restored).length
          ? "Pending edits were recovered for this signed-in Admin and Rep. Review conflicts before saving."
          : result.rows.length ? "Saved Activity loaded. Select a saved or blank day." :
            "No saved Activity yet. Select a past or current day to enter Activity.");
      } else {
        updateDrafts((current) => {
          const next = { ...current };
          for (const [date, draft] of Object.entries(current)) {
            const saved = result.rows.find((row) => row.date === date);
            if (!sameRevision(saved, draft.record.origin)) {
              // Equal values alone cannot prove that this Admin's correction was accepted.
              // The original revision is retained for the server's audited receipt check.
              next[date] = { ...draft, phase: saved &&
                saved.actingUser.userId === user.id &&
                (draft.record.origin.expectedAbsent === true ?
                  saved.userRepMappingStatus === "ADMIN_CREATE" && saved.editCount === 0 :
                  saved.userRepMappingStatus === "ADMIN_AMENDMENT" &&
                  saved.editCount === draft.record.origin.editCount + 1) &&
                sameValues(projectedForm(saved), draft.record.values) ? "uncertain" : "conflict" };
            } else next[date] = { ...draft, phase: "pending" };
          }
          return next;
        });
        setMessage("Saved Activity was refreshed. Pending values remain until the Admin save receipt is confirmed or you discard them.");
      }
    } catch {
      if (generation !== requestGeneration.current) return;
      setRows([]); setVerifiedTargetId("");
      setMessage("Selected Rep Activity could not be verified. Pending device recovery remains scoped to your account; check access and reload.");
    } finally { if (generation === requestGeneration.current) setLoading(false); }
  }, [user, updateDrafts]);

  const pending = Object.keys(drafts).length > 0 || saving;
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
      if (guard && window.history.state?.__zpeAdminActivityGuard === guard.marker) window.history.back();
      return;
    }
    if (window.history.length <= 1) return;
    if (!historyGuard.current) {
      const marker = crypto.randomUUID();
      const prior = window.history.state;
      const state = { ...(prior && typeof prior === "object" ? prior : {}), __zpeAdminActivityGuard: marker };
      historyGuard.current = { marker, state, url: window.location.href };
      window.history.pushState(state, "", window.location.href);
    }
    function onBack(event: PopStateEvent) {
      const guard = historyGuard.current;
      if (!guard || window.history.state?.__zpeAdminActivityGuard === guard.marker) return;
      event.stopImmediatePropagation();
      window.history.pushState(guard.state, "", guard.url);
      setMessage("Pending Admin Activity edits remain. Wait for save or discard them before using Back.");
    }
    window.addEventListener("popstate", onBack, true);
    return () => window.removeEventListener("popstate", onBack, true);
  }, [pending]);

  const saveDate = useCallback(async (date: string) => {
    const draft = draftsRef.current[date];
    const saved = rows.find((row) => row.date === date);
    const possibleCreateReceipt = draft?.record.origin.expectedAbsent === true && saved &&
      saved.actingUser.userId === user?.id && saved.userRepMappingStatus === "ADMIN_CREATE" &&
      saved.editCount === 0 && sameValues(projectedForm(saved), draft.record.values);
    if (!user || !targetId || verifiedTargetId !== targetId || !draft ||
      (!sameRevision(saved, draft.record.origin) && !possibleCreateReceipt) ||
      draft.phase !== "pending" || savingRef.current || !canAmend) return;
    const validation = validateActivityEntryForm(draft.record.values, new Date(), { allowOlderExistingRowAmendment: true });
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
      const response = await fetch("/api/august-mvp/admin-activity", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ targetRepId: targetId,
          ...(draft.record.origin.expectedAbsent === true ? { expectedAbsent: true } : {
            rowId: draft.record.origin.id,
            expectedRevision: { updatedAt: draft.record.origin.updatedAt,
              editCount: draft.record.origin.editCount },
          }), formValues: draft.record.values }),
      });
      const result = await response.json() as { ok?: boolean; row?: ActivityOfficialRow; detail?: string;
        protectedReason?: string };
      if (generation !== requestGeneration.current) return;
      if (!response.ok || !result.ok || !result.row || result.row.activityOwnerRep.repId !== targetId) {
        const confirmedDenied = response.status === 403 && result.protectedReason !== "MUTATION_ORIGIN_DENIED";
        const targetOnly = result.protectedReason === "TARGET_INELIGIBLE";
        const authorityLost = response.status === 401 || confirmedDenied;
        const phase = response.status === 409 ? "conflict" : authorityLost ? "uncertain" : "failed";
        updateDrafts((current) => current[date] ? { ...current, [date]: { ...current[date], phase } } : current);
        if (authorityLost || response.status === 409) { setRows([]); setVerifiedTargetId(""); }
        if (confirmedDenied) {
          let cleanupFailed = false;
          try { purgeAdminPendingForActor(window.localStorage,
            { agencyId: user.agencyId, userId: user.id, ...(targetOnly ? { repId: targetId } : {}) }); }
          catch { cleanupFailed = true; }
          updateDrafts(() => ({}));
          setMessage(cleanupFailed ? "Admin amendment authority was denied. Saved rows are hidden, but device drafts could not be removed; clear browser storage before using this profile again." :
            targetOnly ? "Selected Rep access was denied. Saved rows are hidden and this Rep's Admin device drafts were removed." :
              "Admin amendment authority was denied. Saved rows are hidden and this account's Admin device drafts were removed.");
          return;
        }
        setMessage(authorityLost ? "Admin session could not be verified. The Rep's saved Activity is hidden; refresh after signing in again. Pending edits remain scoped to this account on this device." :
          response.status === 409 ? "The saved day changed. Refresh saved Activity and review the current values before applying your pending edit." :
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
    } catch {
      if (generation === requestGeneration.current) {
        updateDrafts((current) => current[date] ? { ...current,
          [date]: { ...current[date], phase: "uncertain" } } : current);
        setMessage("Save outcome is uncertain. Refresh saved Activity before retrying; your pending values remain on this device.");
      }
    } finally { savingRef.current = false; setSaving(false); }
  }, [user, targetId, verifiedTargetId, rows, canAmend, updateDrafts]);

  useEffect(() => {
    const next = Object.entries(drafts).find(([, draft]) => draft.phase === "pending");
    if (!next || loading || saving) return;
    const timer = window.setTimeout(() => { void saveDate(next[0]); }, Math.max(0, next[1].record.updatedAt + 900 - Date.now()));
    return () => window.clearTimeout(timer);
  }, [drafts, loading, saving, saveDate]);

  function edit(date: string, field: keyof ActivityEntryFormValues, value: string, eventTime: number) {
    const saved = rows.find((row) => row.date === date);
    if (!user || !targetId || verifiedTargetId !== targetId || !canAmend ||
      !parseDateInput(date) || date > getTodayDateValue()) return;
    const prior = draftsRef.current[date];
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
      origin: prior?.record.origin ?? (saved ? { expectedAbsent: false, id: saved.id,
        updatedAt: saved.updatedAt, editCount: saved.editCount } : { expectedAbsent: true }) };
    try { writeAdminPending(window.localStorage, record); }
    catch { setMessage(storageWarning); }
    updateDrafts((current) => ({ ...current, [date]: {
      record, phase: current[date]?.phase === "conflict" ? "conflict" : "pending",
    } }));
  }

  const visibleRows = useMemo(() => rows.filter((row) => row.date.startsWith(month)).sort((a, b) => b.date.localeCompare(a.date)), [rows, month]);
  const editorDate = verifiedTargetId === targetId && parseDateInput(selectedDate) &&
    selectedDate <= getTodayDateValue() && selectedDate.startsWith(month) ? selectedDate : "";
  const row = rows.find((candidate) => candidate.date === editorDate);
  const draft = editorDate ? drafts[editorDate] : undefined;
  const values = editorDate ? draft?.record.values ?? (row ? projectedForm(row) : createInitialActivityFormValues(editorDate)) : undefined;

  const editorCalendarDate = parseDateInput(editorDate);
  const editorIsNonWorking = Boolean(editorCalendarDate && (editorCalendarDate.getDay() === 0 ||
    editorCalendarDate.getDay() === 6 || workingCalendar.snapshot?.holidays.some((item) => item.dateKey === editorDate)));
  const editorWorkingDateSelected = workingCalendar.snapshot?.selections.some((item) => item.dateKey === editorDate && item.selected) ?? false;

  function discardAllPending() {
    if (saving) return;
    try {
      for (const item of Object.values(draftsRef.current)) {
        if (!removeMatchingAdminPending(window.localStorage, item.record)) {
          setMessage("This page's pending edits were discarded. Different pending edits from another tab remain on this device.");
        }
      }
      updateDrafts(() => ({}));
      setMessage("Pending Admin amendments on this page were discarded. Saved Activity was not changed; edits from another tab remain if present.");
    } catch { setMessage("Device recovery could not be cleared. Keep the pending state until storage is available."); }
  }

  return <section className="august-section" aria-label="Agency Rep Activity review">
    <h2>Agency Rep Activity</h2>
    <p>Select an active agency Rep to correct a saved day or enter Activity on a blank past or current day. The Rep remains the owner; your Admin identity is recorded on every accepted change.</p>
    <div className="activity-controls">
      <label>Rep <select value={targetId} disabled={pending || loading} onChange={(event) => {
        const next = event.target.value;
        setTargetId(next); setRows([]); setVerifiedTargetId(""); updateDrafts(() => ({}));
        if (next) void loadRows(next, false);
      }}><option value="">Choose a Rep</option>{targets.map((target) =>
        <option key={target.id} value={target.id}>{target.displayName}</option>)}</select></label>
      <label>Month <input type="month" value={month} max={getTodayDateValue().slice(0, 7)} onChange={(event) => {
        const nextMonth = event.target.value;
        setMonth(nextMonth);
        setSelectedDate((current) => current.startsWith(nextMonth) ? current :
          rows.find((candidate) => candidate.date.startsWith(nextMonth))?.date ?? "");
      }} /></label>
      <label>Day <input type="date" value={selectedDate} max={getTodayDateValue()}
        disabled={verifiedTargetId !== targetId || !targetId || loading}
        onChange={(event) => { setSelectedDate(event.target.value); setMonth(event.target.value.slice(0, 7)); }} /></label>
      <button type="button" disabled={!targetId || loading || saving} onClick={() => void loadRows(targetId, true)}>Refresh saved Activity</button>
    </div>
    <p role="status">{loading ? "Loading saved Activity…" : message}</p>
    {targetId && verifiedTargetId === targetId && (workingCalendar.status !== "ready" || workingCalendar.error || workingCalendar.pendingDate) ?
      <p className="activity-calendar-state" role="status">
        <span>{workingCalendar.pendingDate ? "Saving working day…" : workingCalendar.error ??
          (workingCalendar.status === "loading" ? "Checking workdays…" : "Workdays unavailable.")}</span>
        {workingCalendar.status !== "loading" ? <button disabled={Boolean(workingCalendar.pendingDate)}
          onClick={() => void workingCalendar.refresh()} type="button">Retry workdays</button> : null}
      </p> : null}
    {pending && !row ? <button type="button" disabled={saving} onClick={discardAllPending}>
      Discard pending edits on this device
    </button> : null}
    {targetId && verifiedTargetId === targetId && !loading && visibleRows.length === 0 ?
      <p>No saved days in this month. Choose a past or current day above to enter Activity.</p> : null}
    {visibleRows.length > 0 ? <div className="activity-controls" role="group" aria-label="Saved days">
      {visibleRows.map((item) => <button key={item.date} type="button"
        aria-pressed={editorDate === item.date} onClick={() => setSelectedDate(item.date)}>{item.date}{drafts[item.date] ? " · Pending" : ""}</button>)}
    </div> : null}
    {editorDate && values ? <div className="activity-admin-editor" key={`${targetId}:${editorDate}`}>
      <h3>{editorDate} · {targets.find((target) => target.id === targetId)?.displayName}</h3>
      {editorIsNonWorking && canAmend ? <span className="activity-working-day-control">
        <span>Rep projection day</span>
        <button aria-pressed={editorWorkingDateSelected}
          aria-label={`${editorWorkingDateSelected ? "Stop counting" : "Count"} ${editorDate} as a Rep projection workday`}
          disabled={workingCalendar.status !== "ready" || Boolean(workingCalendar.pendingDate)}
          onClick={() => void workingCalendar.setWorkingDate(editorDate, !editorWorkingDateSelected)} type="button">
          {workingCalendar.pendingDate ? "Saving day…" : editorWorkingDateSelected ? "Stop counting" : "Count day"}
        </button>
      </span> : null}
      <p>{row ? `Saved revision ${row.editCount}.` : "No saved Activity day yet."}
        {draft ? ` Pending ${row ? "amendment" : "creation"}: ${draft.phase}.` : row ? " Saved values are current." : " Enter Activity or a meaningful note to create this day."}
        {saving ? " An earlier change is still saving; wait for confirmation before discarding." : ""}</p>
      <div className="activity-admin-fields">{activityMetricFields.map((field) =>
        <label key={field.key}>{field.label}<input type="number" inputMode={field.inputMode} min="0" step={field.step}
          value={values[field.key]} disabled={!canAmend || verifiedTargetId !== targetId}
          onChange={(event) => edit(editorDate, field.key, event.target.value, Date.now())} /></label>)}</div>
      <label>Household detail <textarea value={values.householdDetail} disabled={!canAmend || verifiedTargetId !== targetId}
        onChange={(event) => edit(editorDate, "householdDetail", event.target.value, Date.now())} /></label>
      {draft?.phase === "failed" ? <button type="button" onClick={() => updateDrafts((current) => ({ ...current,
        [editorDate]: { ...current[editorDate], phase: "pending" } }))}>Retry save</button> : null}
      {draft?.phase === "uncertain" ? <button type="button" onClick={() => updateDrafts((current) => ({ ...current,
        [editorDate]: { ...current[editorDate], phase: "pending" } }))}>Confirm prior save</button> : null}
      {draft?.phase === "conflict" && row ? <button type="button" onClick={() => {
        const latest = rows.find((item) => item.date === editorDate);
        if (!latest) return;
        const current = draftsRef.current[editorDate];
        if (!current || current.phase !== "conflict") return;
        const revised: AdminRecoveryRecord = { ...current.record, updatedAt: Date.now(),
          origin: { expectedAbsent: false, id: latest.id,
            updatedAt: latest.updatedAt, editCount: latest.editCount } };
        try {
          if (!replaceMatchingAdminPending(window.localStorage, current.record, revised)) {
            setMessage("A different pending edit is stored on this device. Review it before applying this change.");
            return;
          }
        } catch { setMessage(`Pending edit could not be stored. ${storageWarning}`); return; }
        updateDrafts((existing) => ({ ...existing, [editorDate]: { record: revised, phase: "pending" } }));
        setMessage("You chose to apply pending values over the refreshed saved revision.");
      }}>Apply pending values to latest saved day</button> : null}
      {draft?.phase === "conflict" && row ? <div role="group" aria-label="Saved and pending value differences">
        <p>Review these saved and pending values before applying the amendment:</p>
        <ul>{[...activityMetricFields.map((field) => ({ key: field.key, label: field.label })),
          { key: "householdDetail" as const, label: "Household detail" }].filter((field) =>
          projectedForm(row)[field.key] !== draft.record.values[field.key]).map((field) =>
          <li key={field.key}>{field.label}: saved {projectedForm(row)[field.key] || "blank"}; pending {draft.record.values[field.key] || "blank"}</li>)}</ul>
      </div> : null}
      {draft ? <button type="button" disabled={saving} onClick={() => {
        try { if (!removeMatchingAdminPending(window.localStorage, draft.record)) {
          setMessage("This page's draft was discarded. A different pending edit from another tab remains on this device.");
        } } catch { setMessage("Device recovery could not be cleared. Keep the draft until storage is available."); return; }
        updateDrafts((current) => { const next = { ...current }; delete next[editorDate]; return next; });
        setMessage("Pending Admin change on this page discarded. Saved Activity remains unchanged; edits from another tab remain if present.");
      }}>Discard pending changes</button> : null}
    </div> : null}
    <p>Pending edits are kept temporarily on this device for up to seven days. Anyone with access to this browser profile may be able to inspect local storage. A sudden tab close cannot guarantee a server save.</p>
  </section>;
}
