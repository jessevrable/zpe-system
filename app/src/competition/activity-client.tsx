"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { CompetitionActivityContest, CompetitionActivityReadResult, CompetitionActivitySnapshot,
  CompetitionCountCommand, CompetitionCountMutationResult, CompetitionCountRow } from "./api";
import { countDayKey, listCountDrafts, parseCountInputs, purgeCountDraftsForActor, purgeCountDraftsForScope,
  reconcileCountAcknowledgement, removeMatchingCountDraft, sameCountValues, writeCountDraft,
  type CountDraft, type CountScope } from "./activity-count-recovery";

type ReadState = "idle" | "loading" | "ready" | "unavailable";
type Column = { contest: CompetitionActivityContest; field: CompetitionActivityContest["fields"][number] };
type Input = { agencyId?: string; userId?: string; repId?: string; ownRepId?: string; monthKey: string;
  enabled: boolean; canEditDate: (date: string) => boolean };
function object(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null && !Array.isArray(value); }
export function validateCompetitionActivitySnapshot(value: unknown, scope: Pick<CountScope, "agencyId" | "userId" | "repId" | "monthKey">): value is CompetitionActivitySnapshot {
  if (!object(value) || value.agencyId !== scope.agencyId || value.userId !== scope.userId || value.repId !== scope.repId ||
    value.monthKey !== scope.monthKey || typeof value.today !== "string" || typeof value.firstEditableDay !== "string" ||
    typeof value.isAdmin !== "boolean" || !Array.isArray(value.contests) || !Array.isArray(value.rows)) return false;
  const definitions = new Map<string, CompetitionActivityContest>();
  for (const raw of value.contests) {
    if (!object(raw) || typeof raw.id !== "string" || !raw.id || definitions.has(raw.id) || typeof raw.name !== "string" ||
      typeof raw.startDate !== "string" || typeof raw.endDate !== "string" || raw.startDate > raw.endDate ||
      !Number.isSafeInteger(raw.definitionVersion) || Number(raw.definitionVersion) < 1 || typeof raw.showInTable !== "boolean" ||
      !Array.isArray(raw.fields) || raw.fields.some((f) => !object(f) || typeof f.id !== "string" || !f.id ||
        typeof f.name !== "string" || typeof f.definition !== "string") ||
      new Set(raw.fields.map((f) => f.id)).size !== raw.fields.length) return false;
    definitions.set(raw.id, raw as CompetitionActivityContest);
  }
  const keys = new Set<string>();
  for (const raw of value.rows) {
    if (!object(raw) || typeof raw.contestId !== "string" || typeof raw.dateKey !== "string" ||
      !raw.dateKey.startsWith(scope.monthKey + "-") || !Number.isSafeInteger(raw.version) || Number(raw.version) < 1 || !object(raw.counts)) return false;
    const counts = raw.counts;
    const contest = definitions.get(raw.contestId); if (!contest || raw.definitionVersion !== contest.definitionVersion ||
      raw.dateKey < contest.startDate || raw.dateKey > contest.endDate ||
      contest.fields.some((field) => !Object.hasOwn(counts, field.id)) ||
      Object.entries(counts).some(([field, quantity]) => !contest.fields.some((f) => f.id === field) ||
        !Number.isSafeInteger(quantity) || Number(quantity) < 0)) return false;
    const key = countDayKey(raw.contestId, raw.dateKey); if (keys.has(key)) return false; keys.add(key);
  }
  return true;
}
function draftCounts(contest: CompetitionActivityContest, row?: CompetitionCountRow): Record<string, string> {
  return Object.fromEntries(contest.fields.map((field) => [field.id, row?.counts[field.id] === undefined ? "" : String(row.counts[field.id])]));
}
function sameRevision(row: CompetitionCountRow | undefined, draft: CountDraft): boolean { return (row?.version ?? null) === draft.expectedVersion; }
function definitionMatches(snapshot: CompetitionActivitySnapshot, draft: CountDraft): boolean {
  const contest = snapshot.contests.find((c) => c.id === draft.scope.contestId);
  return !!contest && contest.definitionVersion === draft.scope.definitionVersion &&
    draft.scope.dateKey >= contest.startDate && draft.scope.dateKey <= contest.endDate &&
    Object.keys(draft.counts).length === contest.fields.length && contest.fields.every((f) => Object.hasOwn(draft.counts, f.id));
}

export function useCompetitionActivity(input: Input) {
  const scopeKey = JSON.stringify([input.agencyId, input.userId, input.repId, input.monthKey]);
  const authorityGeneration = useRef(0);
  const activeScope = useRef(scopeKey); useLayoutEffect(() => { activeScope.current = scopeKey; authorityGeneration.current++; }, [scopeKey]);
  const inputRef = useRef(input); useLayoutEffect(() => { inputRef.current = input; }, [input]);
  const generation = useRef(0); const previousActor = useRef<{ agencyId: string; userId: string } | undefined>(undefined);
  const invalidate = useCallback(() => { ++generation.current; }, []);
  const [snapshot, setSnapshot] = useState<CompetitionActivitySnapshot>();
  const [status, setStatus] = useState<ReadState>("idle"); const [message, setMessage] = useState("");
  const [lastSaved, setLastSaved] = useState("");
  const [drafts, setDrafts] = useState<Record<string, CountDraft>>({}); const draftsRef = useRef(drafts);
  const inFlight = useRef(new Set<string>());
  const update = useCallback((change: (prior: Record<string, CountDraft>) => Record<string, CountDraft>) => {
    draftsRef.current = change(draftsRef.current); setDrafts(draftsRef.current);
  }, []);
  function persist(draft: CountDraft) {
    try { writeCountDraft(window.localStorage, draft); }
    catch { setMessage("Competition recovery is unavailable. Keep this tab open until counts are saved."); }
  }
  const refresh = useCallback(async () => {
    const current = inputRef.current;
    if (!current.enabled || !current.agencyId || !current.userId || !current.repId) return;
    const key = JSON.stringify([current.agencyId, current.userId, current.repId, current.monthKey]);
    const request = ++generation.current; setStatus("loading");
    try {
      const response = await fetch(`/api/competitions/activity?monthKey=${encodeURIComponent(current.monthKey)}&repId=${encodeURIComponent(current.repId)}`, { cache: "no-store" });
      const result = await response.json() as CompetitionActivityReadResult;
      if (request !== generation.current || key !== activeScope.current) return;
      if (!response.ok || !result.ok || !validateCompetitionActivitySnapshot(result.snapshot, {
        agencyId: current.agencyId, userId: current.userId, repId: current.repId, monthKey: current.monthKey })) {
        if (response.status === 403) {
          authorityGeneration.current++; setSnapshot(undefined); update(() => ({}));
          try { purgeCountDraftsForScope(window.localStorage, { agencyId: current.agencyId, userId: current.userId,
            repId: current.repId, monthKey: current.monthKey }); }
          catch { throw new Error("Competition access is unavailable and device recovery could not be cleared. Editing remains paused."); }
        }
        throw new Error(!result.ok ? result.message : "Competition fields could not be verified.");
      }
      const value = result.snapshot; setSnapshot(value); setStatus("ready"); setMessage("");
      let stored: CountDraft[] = [];
      try { stored = listCountDrafts(window.localStorage, { agencyId: current.agencyId, userId: current.userId, repId: current.repId, monthKey: current.monthKey }); }
      catch { setMessage("Competition recovery could not be checked. Keep this tab open until counts are saved."); }
      update((prior) => {
        const next: Record<string, CountDraft> = {};
        for (const record of [...stored, ...Object.values(prior)]) {
          if (record.scope.agencyId !== current.agencyId || record.scope.userId !== current.userId ||
            record.scope.repId !== current.repId || record.scope.monthKey !== current.monthKey) continue;
          const row = value.rows.find((r) => r.contestId === record.scope.contestId && r.dateKey === record.scope.dateKey);
          const id = countDayKey(record.scope.contestId, record.scope.dateKey);
          const uncertain = record.phase === "uncertain" || record.phase === "saving";
          next[id] = !definitionMatches(value, record) ? { ...record, phase: "conflict", message: "The saved contest definition differs. This draft has not been applied." } :
            uncertain ? { ...record, phase: "uncertain", message: "Confirm the earlier save using its original receipt." } :
            sameRevision(row, record) ? record : { ...record, phase: "conflict", message: "Saved counts changed elsewhere. Review before replacing them." };
        }
        return next;
      });
    } catch (error) {
      if (request !== generation.current || key !== activeScope.current) return;
      setStatus("unavailable"); setMessage(error instanceof Error ? error.message : "Competition fields are unavailable.");
    }
  }, [update]);
  useEffect(() => {
    invalidate();
    const prior = previousActor.current;
    if (prior && (prior.agencyId !== input.agencyId || prior.userId !== input.userId)) {
      try { purgeCountDraftsForActor(window.localStorage, prior.agencyId, prior.userId); } catch { /* hidden actor data is never reused */ }
    }
    previousActor.current = input.agencyId && input.userId ? { agencyId: input.agencyId, userId: input.userId } : undefined;
    const timer = window.setTimeout(() => {
      setSnapshot(undefined); setStatus(input.enabled ? "loading" : "idle"); update(() => ({})); setMessage(""); setLastSaved("");
      if (input.enabled) void refresh();
    }, 0);
    return () => { window.clearTimeout(timer); invalidate(); };
  }, [scopeKey, input.enabled, input.agencyId, input.userId, refresh, update, invalidate]);
  useEffect(() => {
    if (!input.enabled) return;
    const visible = () => { if (document.visibilityState === "visible" && inFlight.current.size === 0) void refresh(); };
    window.addEventListener("focus", visible); document.addEventListener("visibilitychange", visible);
    window.addEventListener("zpe:competition-updated", visible);
    return () => { window.removeEventListener("focus", visible); document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("zpe:competition-updated", visible); };
  }, [input.enabled, refresh]);
  const save = useCallback(async (id: string, replay = false) => {
    const record = draftsRef.current[id]; const current = inputRef.current;
    if (!record || inFlight.current.has(id) || activeScope.current !== JSON.stringify([record.scope.agencyId, record.scope.userId, record.scope.repId, record.scope.monthKey]) ||
      !current.enabled || (!replay && !current.canEditDate(record.scope.dateKey)) ||
      (!replay && record.phase !== "pending" && record.phase !== "failed")) return;
    const counts = replay ? record.requestCounts : parseCountInputs(record.counts);
    if (!counts) { update((prior) => prior[id] ? { ...prior, [id]: { ...prior[id], phase: "failed", message: "Enter whole counts of zero or more." } } : prior); return; }
    const captured = { ...record, requestCounts: counts, phase: "saving" as const };
    persist(captured); update((prior) => ({ ...prior, [id]: captured })); inFlight.current.add(id);
    const capturedScope = activeScope.current, capturedAuthority = authorityGeneration.current;
    const command: CompetitionCountCommand = { action: "SAVE_COUNTS", commandId: record.commandId,
      contestId: record.scope.contestId, definitionVersion: record.scope.definitionVersion,
      ...(record.scope.operationOrigin === "ADMIN" ? { repId: record.scope.repId } : {}),
      dateKey: record.scope.dateKey, counts, expectedVersion: record.expectedVersion };
    try {
      const response = await fetch("/api/competitions/activity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(command) });
      const result = await response.json() as CompetitionCountMutationResult;
      if (capturedScope !== activeScope.current || capturedAuthority !== authorityGeneration.current) return;
      if (response.status === 403) {
        authorityGeneration.current++; generation.current++; setSnapshot(undefined); setStatus("unavailable");
        let warning = "Editing is not authorized for this context. Refresh competition fields to check access.";
        try { purgeCountDraftsForScope(window.localStorage, record.scope); }
        catch { warning += " Device recovery could not be cleared."; }
        update((prior) => { const next = { ...prior }; delete next[id]; return next; });
        setMessage(warning); return;
      }
      if (!object(result) || typeof result.ok !== "boolean" || (!result.ok &&
        (typeof result.message !== "string" || !["INVALID", "FORBIDDEN", "CONFLICT", "NOT_FOUND", "DATA_INVALID", "UNAVAILABLE", "OOO", "GOALS_REQUIRED", "NOT_DUE", "OVERLAP"].includes(result.reason))))
        throw new Error("Save response could not be verified.");
      if (!response.ok || !result.ok) {
        if (response.status >= 500 || response.status === 408) throw new Error("Save outcome is unconfirmed.");
        update((prior) => {
          const item = prior[id]; if (!item || item.commandId !== record.commandId) return prior;
          if (replay && (result.ok || result.receiptOutcome !== "NOT_ACCEPTED")) {
            const unresolved: CountDraft = { ...item, requestCounts: counts, phase: "uncertain",
              message: "The original save could not be confirmed. Its command is retained; check access and confirm again." };
            persist(unresolved); return { ...prior, [id]: unresolved };
          }
          const rejected: CountDraft = { ...item, requestCounts: undefined,
            phase: !result.ok && result.reason === "CONFLICT" ? "conflict" : "failed",
            message: !result.ok ? result.message : "Counts were not saved." };
          persist(rejected); return { ...prior, [id]: rejected };
        });
        if (!result.ok && result.reason === "CONFLICT") await refresh();
        return;
      }
      const row = result.row;
      if (row.contestId !== record.scope.contestId || row.definitionVersion !== record.scope.definitionVersion || row.dateKey !== record.scope.dateKey ||
        !Number.isSafeInteger(row.version) || row.version < 1 || !sameCountValues(row.counts, counts)) throw new Error("Save acknowledgement could not be verified.");
      setSnapshot((prior) => prior ? { ...prior, rows: [...prior.rows.filter((r) => countDayKey(r.contestId, r.dateKey) !== id), row] } : prior);
      update((prior) => {
        const item = prior[id]; if (!item || item.commandId !== record.commandId) return prior;
        const replacement = reconcileCountAcknowledgement(item, record.commandId, counts, row.version, crypto.randomUUID());
        const next = { ...prior };
        if (replacement) { next[id] = replacement; persist(replacement); }
        else {
          try {
            if (!removeMatchingCountDraft(window.localStorage, item)) {
              const other = listCountDrafts(window.localStorage, item.scope).find((candidate) =>
                countDayKey(candidate.scope.contestId, candidate.scope.dateKey) === id);
              next[id] = { ...(other ?? item), phase: "conflict", message: "Another tab's pending counts remain. Review them against the saved counts." }; return next;
            }
          } catch { next[id] = { ...item, phase: "uncertain", message: "Counts saved; device recovery could not be cleared. Confirm again." }; return next; }
          delete next[id];
        }
        return next;
      });
      window.dispatchEvent(new Event("zpe:competition-counts-saved"));
      setLastSaved("Competition counts saved.");
    } catch {
      if (capturedScope !== activeScope.current || capturedAuthority !== authorityGeneration.current) return;
      update((prior) => {
        const item = prior[id]; if (!item || item.commandId !== record.commandId) return prior;
        const unknown: CountDraft = { ...item, requestCounts: counts, phase: "uncertain", message: "Save unconfirmed. Confirm the original save before retrying changes." };
        persist(unknown); return { ...prior, [id]: unknown };
      });
    } finally { inFlight.current.delete(id); }
  }, [update, refresh]);
  useEffect(() => {
    if (status !== "ready") return;
    const eligible = Object.entries(drafts).filter(([, item]) => item.phase === "pending" && input.canEditDate(item.scope.dateKey));
    if (!eligible.length) return;
    const timer = window.setTimeout(() => { for (const [id] of eligible) void save(id); }, 700);
    return () => window.clearTimeout(timer);
  }, [drafts, status, input, save]);

  function change(contest: CompetitionActivityContest, dateKey: string, fieldId: string, text: string) {
    if (status !== "ready" || !snapshot || snapshot.agencyId !== input.agencyId || snapshot.userId !== input.userId ||
      snapshot.repId !== input.repId || snapshot.monthKey !== input.monthKey || !input.canEditDate(dateKey) ||
      dateKey < contest.startDate || dateKey > contest.endDate || !contest.fields.some((f) => f.id === fieldId)) return;
    const id = countDayKey(contest.id, dateKey); const prior = draftsRef.current[id];
    setLastSaved("");
    const row = snapshot.rows.find((r) => r.contestId === contest.id && r.dateKey === dateKey);
    const scope: CountScope = { agencyId: snapshot.agencyId, userId: snapshot.userId, repId: snapshot.repId, monthKey: snapshot.monthKey,
      contestId: contest.id, definitionVersion: contest.definitionVersion, dateKey,
      operationOrigin: prior?.scope.operationOrigin ?? (snapshot.repId === input.ownRepId && dateKey >= snapshot.firstEditableDay ? "OWN_REP" : "ADMIN") };
    const counts = { ...(prior?.counts ?? draftCounts(contest, row)), [fieldId]: text };
    const draft: CountDraft = { scope, counts, expectedVersion: prior ? prior.expectedVersion : row?.version ?? null,
      commandId: !prior || prior.phase === "failed" ? crypto.randomUUID() : prior.commandId, updatedAt: Date.now(),
      phase: prior?.phase === "uncertain" || prior?.phase === "saving" || prior?.phase === "conflict" ? prior.phase : "pending",
      ...(prior?.requestCounts ? { requestCounts: prior.requestCounts } : {}), ...(prior?.message ? { message: prior.message } : {}) };
    persist(draft); update((previous) => ({ ...previous, [id]: draft }));
  }
  function discard(id?: string): boolean {
    const selected = Object.entries(draftsRef.current).filter(([key]) => !id || id === key);
    if (selected.some(([, d]) => d.phase === "saving" || d.phase === "uncertain")) return false;
    try {
      for (const [, d] of selected) if (!removeMatchingCountDraft(window.localStorage, d)) { setMessage("Another tab changed this draft. Refresh before discarding."); return false; }
      update((prior) => Object.fromEntries(Object.entries(prior).filter(([key]) => !selected.some(([id]) => id === key)))); return true;
    } catch { setMessage("Device recovery could not be cleared. Pending counts remain."); return false; }
  }
  function resolve(id: string, choice: "saved" | "draft") {
    const draft = draftsRef.current[id]; if (!draft || !snapshot || status !== "ready" || draft.phase !== "conflict") return;
    if (choice === "saved") { discard(id); return; }
    if (!definitionMatches(snapshot, draft)) { setMessage("This definition changed. Discard the old draft; it cannot be applied to another definition."); return; }
    const row = snapshot.rows.find((r) => r.contestId === draft.scope.contestId && r.dateKey === draft.scope.dateKey);
    const replacement: CountDraft = { ...draft, expectedVersion: row?.version ?? null, requestCounts: undefined,
      commandId: crypto.randomUUID(), phase: "pending", message: undefined, updatedAt: Date.now() };
    persist(replacement); update((prior) => ({ ...prior, [id]: replacement }));
  }
  const visibleSnapshot = snapshot && snapshot.agencyId === input.agencyId && snapshot.userId === input.userId &&
    snapshot.repId === input.repId && snapshot.monthKey === input.monthKey ? snapshot : undefined;
  const visibleDrafts = useMemo(() => Object.fromEntries(Object.entries(drafts).filter(([, d]) =>
    d.scope.agencyId === input.agencyId && d.scope.userId === input.userId && d.scope.repId === input.repId && d.scope.monthKey === input.monthKey)),
    [drafts, input.agencyId, input.userId, input.repId, input.monthKey]);
  const columns = useMemo(() => visibleSnapshot?.contests.filter((c) => c.showInTable).flatMap((contest) => contest.fields.map((field) => ({ contest, field }))) ?? [], [visibleSnapshot]);
  return { status: input.enabled ? visibleSnapshot || status === "unavailable" ? status : "loading" : "idle", message,
    lastSaved, snapshot: visibleSnapshot, drafts: visibleDrafts, columns, change, refresh, discard, resolve,
    retry: (id: string) => save(id, draftsRef.current[id]?.phase === "uncertain"),
    hasPending: Object.keys(visibleDrafts).length > 0,
    hasUncertain: Object.values(visibleDrafts).some((d) => d.phase === "saving" || d.phase === "uncertain"),
    protectedDates: [...new Set([...(visibleSnapshot?.rows.map((r) => r.dateKey) ?? []), ...Object.values(visibleDrafts).map((d) => d.scope.dateKey)])] };
}
export type CompetitionActivityModel = ReturnType<typeof useCompetitionActivity>;

export function navigateCompetitionCountGrid(event: React.KeyboardEvent<HTMLInputElement>): boolean {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return false;
  const input = event.currentTarget;
  if ((event.key === "ArrowLeft" && input.selectionStart !== 0) ||
    (event.key === "ArrowRight" && input.selectionEnd !== input.value.length) ||
    (input.selectionStart !== null && input.selectionEnd !== null && input.selectionStart !== input.selectionEnd)) return false;
  const table = input.closest("table"); const row = input.closest("tr"); if (!table || !row) return false;
  const selector = ".activity-month-table__metric input:not(:disabled), .activity-competition-count input:not(:disabled)";
  const rows = [...table.querySelectorAll<HTMLTableRowElement>("tbody tr")]; const rowIndex = rows.indexOf(row as HTMLTableRowElement);
  const fields = [...row.querySelectorAll<HTMLInputElement>(selector)]; const fieldIndex = fields.indexOf(input);
  if (rowIndex < 0 || fieldIndex < 0) return false;
  let target: HTMLInputElement | undefined;
  if (event.key === "ArrowLeft") target = fields[fieldIndex - 1];
  if (event.key === "ArrowRight") target = fields[fieldIndex + 1];
  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    const step = event.key === "ArrowUp" ? -1 : 1;
    for (let i = rowIndex + step; i >= 0 && i < rows.length; i += step) {
      const candidate = rows[i].querySelectorAll<HTMLInputElement>(selector)[fieldIndex]; if (candidate) { target = candidate; break; }
    }
  }
  if (!target) return false; event.preventDefault(); target.focus({ preventScroll: true }); target.scrollIntoView({ block: "nearest", inline: "nearest" }); return true;
}

export function CompetitionCountHeader({ column }: { column: Column }) {
  return <span title={`${column.contest.name}: ${column.field.definition}`}>{column.field.name}<small className="competition-count-unit">Count</small></span>;
}
export function CompetitionCountCell({ model, column, dateKey, editable }: {
  model: CompetitionActivityModel; column: Column; dateKey: string; editable: boolean;
}) {
  const { contest, field } = column;
  if (dateKey < contest.startDate || dateKey > contest.endDate) return <span aria-label="Outside competition dates">—</span>;
  const id = countDayKey(contest.id, dateKey); const draft = model.drafts[id];
  const row = model.snapshot?.rows.find((r) => r.contestId === contest.id && r.dateKey === dateKey);
  const value = draft?.counts[field.id] ?? (row?.counts[field.id] === undefined ? "" : String(row.counts[field.id]));
  const invalid = draft && !parseCountInputs(draft.counts);
  return <input type="text" inputMode="numeric" value={value} className="activity-metric-input competition-count-input"
    aria-label={`${field.name} for ${dateKey} (${contest.name})`} aria-invalid={invalid ? "true" : undefined}
    title={`${contest.name}: ${field.definition}`} disabled={!editable || model.status !== "ready" || draft?.phase === "conflict"}
    onKeyDown={navigateCompetitionCountGrid}
    onChange={(event) => model.change(contest, dateKey, field.id, event.target.value)} />;
}
export function CompetitionCountStatus({ model }: { model: CompetitionActivityModel }) {
  if (model.status === "idle") return null;
  const refreshing = model.status === "loading" && Boolean(model.snapshot);
  if (model.status !== "ready" && !refreshing) return <p className="activity-calendar-state" role="status">
    <span>{model.message || "Checking competition fields."}</span>{model.status !== "loading" ?
      <button type="button" onClick={() => void model.refresh()}>Refresh competition fields</button> : null}</p>;
  const recoveryWarning = model.message ? <p className="activity-calendar-state" role="status">
    <span>{model.message}</span><button type="button" disabled={refreshing} onClick={() => void model.refresh()}>Refresh competition fields</button></p> : null;
  const refreshStatus = refreshing ? <span className="competition-count-refresh-status" role="status">Refreshing competition fields.</span> : null;
  if (!model.hasPending) return <>{refreshStatus}{recoveryWarning}{model.lastSaved ? <p className="activity-save-hint" role="status">{model.lastSaved}</p> : null}</>;
  return <>{refreshStatus}{recoveryWarning}<section className="competition-count-recovery" aria-label="Competition count save status">
    {Object.entries(model.drafts).map(([id, draft]) => <div key={id}>
      <strong>{draft.scope.dateKey}</strong><span role="status">{draft.message ?? (draft.phase === "saving" ? "Saving competition counts…" : "Competition counts pending save")}</span>
      {draft.phase === "uncertain" || draft.phase === "failed" ? <button type="button" disabled={refreshing} onClick={() => void model.retry(id)}>
        {draft.phase === "uncertain" ? "Confirm original save" : "Retry counts"}</button> : null}
      {draft.phase === "conflict" ? <><button type="button" disabled={refreshing} onClick={() => model.resolve(id, "saved")}>Use saved counts</button>
        <button type="button" disabled={model.status !== "ready"} onClick={() => void model.refresh()}>Refresh saved counts</button>
        <button type="button" disabled={model.status !== "ready"} onClick={() => model.resolve(id, "draft")}>Replace with my counts</button></> : null}
      {draft.phase !== "saving" && draft.phase !== "uncertain" ? <button type="button" disabled={refreshing} onClick={() => model.discard(id)}>Discard count changes</button> : null}
    </div>)}
  </section></>;
}
export function CompetitionCountDayFields({ model, dateKey, editable }: { model: CompetitionActivityModel; dateKey: string; editable: boolean }) {
  const contests = model.snapshot?.contests.filter((c) => dateKey >= c.startDate && dateKey <= c.endDate && c.fields.length);
  if (!contests?.length) return null;
  return <section className="competition-day-fields" aria-label="Competition counts">
    {contests.map((contest) => <fieldset key={contest.id}><legend>{contest.name}</legend>
      {contest.fields.map((field) => <label key={field.id}><span>{field.name}</span>
        <CompetitionCountCell model={model} column={{ contest, field }} dateKey={dateKey} editable={editable} />
        <small>{field.definition}</small></label>)}
    </fieldset>)}
  </section>;
}
