"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { AuthControls, useAuthSession } from "../auth";
import { DraftConflictNotice, usePerformanceDraft, usePerformanceDraftStore } from "../auth/performance-drafts";
import { getAgencyCalendarDate } from "../august-mvp-shell/activity/agency-calendar";
import { SurfaceBrand, SurfaceNavigation } from "../august-mvp-shell/shell-navigation";
import { useAgencyDateClock } from "../august-mvp-shell/stats/agency-date-clock";
import {
  nextMonth, previousDay, selectDated, type AgencyReport, type DailyThresholds,
  type PerformancePosition,
} from "../server/agency-setup/performance-domain";
import { loadAgencyReport, loadPerformance, savePerformance, PerformanceApiError, type AgencyActuals,
  type ReportingPerformance, type SetupPerformance } from "./performance-api";
import { formatAgencyMonth, formatEffectiveMonth } from "./month-label";
import styles from "./performance.module.css";

type SaveCommand = Parameters<typeof savePerformance>[0];
type Save = (command: SaveCommand, onConfirmed?: () => void) => Promise<boolean>;

function formNumber(value: string): number { return Number(value); }
function optionalNumber(value: string): number | null { return value.trim() === "" ? null : Number(value); }
function monthChoices(current: string) {
  return [{ value: nextMonth(current), label: "Next month" }, { value: current, label: "Current month" }];
}
function MonthSelect({ current, value, onChange }: { current: string; value: string; onChange: (month: string) => void }) {
  const choices = monthChoices(current);
  return <label className={styles.field}>Apply goal change
    <select onChange={(event) => onChange(event.target.value)} value={value}>
      {!choices.some((choice) => choice.value === value) ?
        <option disabled value={value}>Earlier draft period ({formatAgencyMonth(value)}) - choose a new month</option> : null}
      {choices.map((choice) => <option key={choice.value} value={choice.value}>{choice.label} ({formatAgencyMonth(choice.value)})</option>)}
    </select>
  </label>;
}
function DailyFields({ daily, setDaily }: {
  daily: Record<keyof DailyThresholds, string>;
  setDaily: (next: Record<keyof DailyThresholds, string>) => void;
}) {
  const labels: Record<keyof DailyThresholds, string> = {
    calls: "Calls", policyQuotes: "Policy quotes", soldPolicies: "Sold policies", talkMinutes: "Talk minutes",
  };
  return <>{(Object.keys(labels) as (keyof DailyThresholds)[]).map((key) => (
    <label key={key}>{labels[key]} <input min="0" onChange={(event) => setDaily({ ...daily, [key]: event.target.value })}
      required step="1" type="number" value={daily[key]} /></label>
  ))}</>;
}
function parseDaily(daily: Record<keyof DailyThresholds, string>): DailyThresholds {
  return {
    calls: formNumber(daily.calls), policyQuotes: formNumber(daily.policyQuotes),
    soldPolicies: formNumber(daily.soldPolicies), talkMinutes: formNumber(daily.talkMinutes),
  };
}
function PositionEditor({ position, current, onSave, busy }: {
  position?: PerformancePosition; current: string; onSave: Save; busy: boolean;
}) {
  const initialMonth = nextMonth(current);
  const initial = position ? selectDated(position.history, initialMonth) : undefined;
  const initialForm = {
    month: initialMonth, name: position?.name ?? "", monthly: String(initial?.monthlyItems ?? 40),
    daily: { calls: String(initial?.daily.calls ?? 100), policyQuotes: String(initial?.daily.policyQuotes ?? 5),
      soldPolicies: String(initial?.daily.soldPolicies ?? 2), talkMinutes: String(initial?.daily.talkMinutes ?? 180) },
  };
  const draft = usePerformanceDraft("positions", position?.id ?? "new",
    String(position?.version ?? 0), current, initialForm);
  const { month, name, monthly, daily } = draft.value;
  const expiredMonth = !monthChoices(current).some((choice) => choice.value === month);
  const conflictMonth = (draft.conflict?.value as typeof initialForm | undefined)?.month;
  const conflictSaved = conflictMonth && position ? selectDated(position.history, conflictMonth) : undefined;
  const conflictComparison = conflictMonth ? { month: conflictMonth, name: position?.name ?? "",
    monthly: String(conflictSaved?.monthlyItems ?? 40),
    daily: { calls: String(conflictSaved?.daily.calls ?? 100),
      policyQuotes: String(conflictSaved?.daily.policyQuotes ?? 5),
      soldPolicies: String(conflictSaved?.daily.soldPolicies ?? 2),
      talkMinutes: String(conflictSaved?.daily.talkMinutes ?? 180) } } : initialForm;
  function changeMonth(value: string) {
    if (expiredMonth) { draft.setValue({ ...draft.value, month: value }); return; }
    const resolved = position && selectDated(position.history, value);
    draft.setValue({ ...draft.value, month: value,
      ...(resolved ? { monthly: String(resolved.monthlyItems), daily: {
        calls: String(resolved.daily.calls), policyQuotes: String(resolved.daily.policyQuotes),
        soldPolicies: String(resolved.daily.soldPolicies), talkMinutes: String(resolved.daily.talkMinutes),
      } } : {}) });
  }
  const dirty = JSON.stringify(draft.value) !== JSON.stringify(initialForm);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (draft.conflict || expiredMonth) return;
    const values = { name: name.trim(), effectiveMonth: month, monthlyItems: formNumber(monthly), daily: parseDaily(daily) };
    const revision = draft.submittedRevision();
    void onSave(position
      ? { action: "POSITION_UPDATE", positionId: position.id, expectedVersion: position.version, ...values }
      : { action: "POSITION_CREATE", ...values }, () => { draft.clearSubmitted(revision); });
  }
  return <form className={styles.card} data-performance-dirty={dirty} data-position-id={position?.id ?? "new"} onSubmit={submit}>
    <h2>{position?.name ?? "Add position"}</h2>
    {draft.conflict ? <DraftConflictNotice disabled={busy} entry={draft.conflict} saved={conflictComparison}
      onDiscard={draft.discard} onRestore={draft.restore} /> : null}
    {expiredMonth && !draft.conflict ? <p role="status">This draft selected an earlier month. Choose current or next month to apply these values before saving.</p> : null}
    <fieldset disabled={Boolean(draft.conflict) || busy}>
    <p>Performance position only. Access remains controlled by the person&apos;s security role.</p>
    <div className={styles.fields}>
      <label>Position name <input maxLength={100} minLength={2} onChange={(event) => draft.setValue({ ...draft.value, name: event.target.value })} required value={name} /></label>
      <label>Monthly Sold Allstate Items <input min="0" onChange={(event) => draft.setValue({ ...draft.value, monthly: event.target.value })} required step="1" type="number" value={monthly} /></label>
      <DailyFields daily={daily} setDaily={(next) => draft.setValue({ ...draft.value, daily: next })} />
    </div>
    <div className={styles.actions}><MonthSelect current={current} onChange={changeMonth} value={month} />
      <button className={styles.button} disabled={busy || expiredMonth} type="submit">{busy ? "Saving…" : position ? "Save position" : "Add position"}</button>
    </div>
    <p className={styles.small}>Changes default to next month. Choose current month explicitly to change its full-month goal; no proration.</p>
    </fieldset>
    {dirty && !draft.conflict ? <button disabled={busy} onClick={draft.discard} type="button">Discard unsaved position changes</button> : null}
  </form>;
}
function TargetsEditor({ data, onSave, busy }: { data: SetupPerformance; onSave: Save; busy: boolean }) {
  const current = data.actuals.month;
  const initialMonth = nextMonth(current);
  const initial = selectDated(data.targets.history, initialMonth) ?? { allstateItems: null, vcItems: null };
  const initialForm = { month: initialMonth,
    allstate: initial.allstateItems == null ? "" : String(initial.allstateItems),
    vc: initial.vcItems == null ? "" : String(initial.vcItems) };
  const draft = usePerformanceDraft("settings", "targets", String(data.targets.version), current, initialForm);
  const { month, allstate, vc } = draft.value;
  const expiredMonth = !monthChoices(current).some((choice) => choice.value === month);
  const conflictMonth = (draft.conflict?.value as typeof initialForm | undefined)?.month;
  const conflictSaved = conflictMonth ? selectDated(data.targets.history, conflictMonth) : undefined;
  const conflictComparison = conflictMonth ? { month: conflictMonth,
    allstate: conflictSaved?.allstateItems == null ? "" : String(conflictSaved.allstateItems),
    vc: conflictSaved?.vcItems == null ? "" : String(conflictSaved.vcItems) } : initialForm;
  function changeMonth(value: string) {
    if (expiredMonth) { draft.setValue({ ...draft.value, month: value }); return; }
    const resolved = selectDated(data.targets.history, value) ?? { allstateItems: null, vcItems: null };
    draft.setValue({ month: value, allstate: resolved.allstateItems == null ? "" : String(resolved.allstateItems),
      vc: resolved.vcItems == null ? "" : String(resolved.vcItems) });
  }
  const dirty = JSON.stringify(draft.value) !== JSON.stringify(initialForm);
  return <form className={styles.card} data-performance-dirty={dirty} onSubmit={(event) => {
    event.preventDefault();
    if (draft.conflict || expiredMonth) return;
    const revision = draft.submittedRevision();
    void onSave({ action: "TARGETS", expectedVersion: data.targets.version, effectiveMonth: month,
      allstateItems: optionalNumber(allstate), vcItems: optionalNumber(vc) }, () => { draft.clearSubmitted(revision); });
  }}>
    <h2>Agency monthly targets</h2>
    {draft.conflict ? <DraftConflictNotice disabled={busy} entry={draft.conflict} saved={conflictComparison}
      onDiscard={draft.discard} onRestore={draft.restore} /> : null}
    {expiredMonth && !draft.conflict ? <p role="status">This draft selected an earlier month. Choose current or next month to apply these values before saving.</p> : null}
    <fieldset disabled={Boolean(draft.conflict) || busy}>
    <p>Allstate and VC targets are separate item counts. Blank means no target configured.</p>
    <div className={styles.fields}>
      <label>Allstate items <input min="0" onChange={(event) => draft.setValue({ ...draft.value, allstate: event.target.value })} step="1" type="number" value={allstate} /></label>
      <label>VC items <input min="0" onChange={(event) => draft.setValue({ ...draft.value, vc: event.target.value })} step="1" type="number" value={vc} /></label>
    </div>
    <div className={styles.actions}><MonthSelect current={current} onChange={changeMonth} value={month} />
      <button className={styles.button} disabled={busy || expiredMonth} type="submit">Save targets</button></div>
    </fieldset>
    {dirty && !draft.conflict ? <button disabled={busy} onClick={draft.discard} type="button">Discard unsaved target changes</button> : null}
  </form>;
}
export function ActualsCard({ actuals, compact = false }: { actuals: AgencyActuals; compact?: boolean }) {
  const [showWarning, setShowWarning] = useState(false);
  return <section className={`${styles.card} ${compact ? styles.compactActuals : ""}`}>
    <h2>Agency actuals · {formatAgencyMonth(actuals.month)}</h2>
    <div className={styles.metricRow}>
      <div className={styles.metric}><span>Allstate items</span><strong>{actuals.allstate.items}</strong>
        <span>{actuals.allstate.officialReport ? `Official through ${actuals.allstate.coverageDate} + ${actuals.allstate.additions} saved since` : "Saved Activity only; no official report yet"}</span></div>
      <div className={styles.metric}><span>VC items</span><strong>{actuals.vc.officialReport ? actuals.vc.items : "—"}</strong>
        <span>{actuals.vc.officialReport ? `Reported through ${actuals.vc.coverageDate}` : "Not reported"}</span></div>
    </div>
    {actuals.vc.mayLagAllstate ? <div className={styles.actions}>
      <button aria-describedby="vc-freshness-note" aria-label="VC reporting freshness" className={styles.lagButton}
        onClick={() => setShowWarning((shown) => !shown)} title="Newer Allstate sales may not yet be reflected in VC."
        type="button">ⓘ</button>
      <span className={styles.lagText} data-open={showWarning} id="vc-freshness-note">Newer Allstate sales may not yet be reflected in VC.</span>
    </div> : null}
  </section>;
}
export function ReportEditor({ data, onSave, busy }: { data: ReportingPerformance; onSave: Save; busy: boolean }) {
  const initialForm = { stream: "ALLSTATE" as "ALLSTATE" | "VC", report: null as AgencyReport | null,
    items: "", coverage: data.actuals.today, reason: "", historyDay: "" };
  const reportVersions = data.reports.map((item) => `${item.stream}:${item.submissionDay}:${item.version}`).join("|");
  const draft = usePerformanceDraft("reports", "agency-report", reportVersions, data.actuals.today, initialForm);
  const { stream, items, coverage, reason, historyDay } = draft.value;
  const [verifiedHistorical, setVerifiedHistorical] = useState<AgencyReport | null>(null);
  const [lookupBusy, setLookupBusy] = useState(false);
  const [lookupError, setLookupError] = useState("");
  const lookupGeneration = useRef(0);
  const mounted = useRef(false);
  useEffect(() => {
    const mountedRef = mounted;
    const generationRef = lookupGeneration;
    mountedRef.current = true;
    return () => { mountedRef.current = false; generationRef.current++; };
  }, []);
  const selected = draft.value.report;
  const currentListedReport = selected && data.reports.find((item) => item.stream === selected.stream &&
    item.submissionDay === selected.submissionDay);
  const currentReport = currentListedReport ?? (verifiedHistorical?.stream === selected?.stream &&
    verifiedHistorical?.submissionDay === selected?.submissionDay ? verifiedHistorical : null);
  const reportChanged = Boolean(selected && currentReport && selected.version !== currentReport.version);
  const reportUnverified = Boolean(selected && !currentReport);
  const report = selected ? currentReport : null;
  const allstateCoverage = previousDay(data.actuals.today);
  const noCurrentAllstateCoverage = !allstateCoverage.startsWith(data.actuals.month);
  useEffect(() => {
    if (!selected || currentListedReport || verifiedHistorical?.stream === selected.stream &&
      verifiedHistorical?.submissionDay === selected.submissionDay) return;
    let cancelled = false;
    loadAgencyReport(selected.stream, selected.submissionDay).then((result) => {
      if (!cancelled) setVerifiedHistorical(result);
    }).catch(() => { if (!cancelled) setLookupError("Verify this saved correction before continuing."); });
    return () => { cancelled = true; };
  }, [currentListedReport, selected, verifiedHistorical]);
  function chooseReport(value: string) {
    const selected = data.reports.find((item) => `${item.stream}_${item.submissionDay}` === value) ?? null;
    setVerifiedHistorical(null);
    draft.setValue(selected ? { ...draft.value, report: selected, stream: selected.stream,
      items: String(selected.items), coverage: selected.coverageDate, reason: "" } :
      { ...initialForm, stream: draft.value.stream });
  }
  async function lookupHistory() {
    const generation = ++lookupGeneration.current;
    const revision = draft.submittedRevision();
    const lookupStream = stream;
    const lookupDay = historyDay;
    setLookupBusy(true); setLookupError("");
    try {
      const selected = await loadAgencyReport(lookupStream, lookupDay);
      if (!mounted.current || generation !== lookupGeneration.current || draft.submittedRevision() !== revision) return;
      setVerifiedHistorical(selected);
      draft.setValue({ ...draft.value, report: selected, items: String(selected.items),
        coverage: selected.coverageDate, reason: "" });
    } catch (failure) {
      if (mounted.current && generation === lookupGeneration.current)
        setLookupError(failure instanceof Error ? `Report lookup failed: ${failure.message}` : "Report lookup failed.");
    } finally { if (mounted.current && generation === lookupGeneration.current) setLookupBusy(false); }
  }
  const dirty = JSON.stringify(draft.value) !== JSON.stringify(initialForm);
  return <form className={styles.card} data-performance-dirty={dirty} data-report-editor="true" onSubmit={(event) => {
    event.preventDefault();
    if (draft.conflict || reportChanged || reportUnverified) return;
    const revision = draft.submittedRevision();
    void onSave({ action: "REPORT", stream, items: formNumber(items), expectedVersion: report?.version ?? 0,
      ...(stream === "VC" ? { coverageDate: coverage } : {}),
      ...(report ? { submissionDay: report.submissionDay, reason: reason.trim() } : {}) },
    () => { draft.clearSubmitted(revision); });
  }}>
    <h2>Update reported actuals</h2>
    {draft.conflict ? <DraftConflictNotice disabled={busy} entry={draft.conflict} saved={{ today: data.actuals.today, reports: data.reports }}
      onDiscard={draft.discard} onRestore={draft.restore} /> : null}
    {reportChanged && currentReport ? <div role="alert"><p>This saved report changed. Compare the latest report with your draft before using the new version.</p>
      <details><summary>Compare report values</summary><pre>{JSON.stringify(currentReport, null, 2)}</pre>
        <pre>{JSON.stringify(draft.value, null, 2)}</pre></details>
      <button disabled={busy} onClick={() => draft.setValue({ ...draft.value, report: currentReport })} type="button">Use latest saved version with my entries</button>
      <button disabled={busy} onClick={draft.discard} type="button">Discard draft</button></div> : null}
    {reportUnverified ? <p role="status">Verifying the saved report before an amendment can continue.</p> : null}
    {reportUnverified && selected ? <div className={styles.actions}>
      <button disabled={busy} onClick={() => {
        setLookupError("");
        void loadAgencyReport(selected.stream, selected.submissionDay).then(setVerifiedHistorical)
          .catch(() => setLookupError("Report verification failed. Retry or discard this draft."));
      }} type="button">Retry report verification</button>
      <button disabled={busy} onClick={draft.discard} type="button">Discard unverified report draft</button>
    </div> : null}
    <fieldset disabled={Boolean(draft.conflict || reportChanged || reportUnverified || busy)}>
    <p>One ordinary submission each agency day for each stream. Select a saved report to make an audited correction.</p>
    <div className={styles.fields}>
      <label>Report <select onChange={(event) => chooseReport(event.target.value)}
        value={selected ? `${selected.stream}_${selected.submissionDay}` : ""}>
        <option value="">New report today</option>
        {report && !data.reports.some((item) => item.stream === report.stream && item.submissionDay === report.submissionDay) ?
          <option value={`${report.stream}_${report.submissionDay}`}>{report.stream} � {report.submissionDay} � historical correction</option> : null}
        {data.reports.map((item) => <option key={`${item.stream}_${item.submissionDay}`}
          value={`${item.stream}_${item.submissionDay}`}>{item.stream} · {item.submissionDay} · through {item.coverageDate}</option>)}
      </select></label>
      <div><label>Find an earlier report by submission date <input max={data.actuals.today}
        onChange={(event) => draft.setValue({ ...draft.value, historyDay: event.target.value })} type="date" value={historyDay} /></label>
        <button disabled={!historyDay || lookupBusy || busy} onClick={() => void lookupHistory()} type="button">Find report</button>
        {lookupError ? <p className={styles.error} role="alert">{lookupError}</p> : null}</div>
      <label>Stream <select data-report-stream="true" disabled={Boolean(report)} onChange={(event) => draft.setValue({ ...draft.value,
        stream: event.target.value as "ALLSTATE" | "VC" })} value={stream}>
        <option value="ALLSTATE">Allstate</option><option value="VC">VC</option>
      </select></label>
      <label>Month-to-date items <input min="0" onChange={(event) => draft.setValue({ ...draft.value, items: event.target.value })} required step="1" type="number" value={items} /></label>
      {stream === "VC" ? <label>VC coverage through <input data-vc-coverage="true" max={report?.submissionDay ?? data.actuals.today}
        min={(report?.periodMonth ?? data.actuals.month) + "-01"} onChange={(event) => draft.setValue({ ...draft.value, coverage: event.target.value })} required type="date" value={coverage} /></label> :
        <p>Allstate coverage is fixed through {report?.coverageDate ?? allstateCoverage}.</p>}
      {report ? <label>Correction reason <input maxLength={500} minLength={3} onChange={(event) => draft.setValue({ ...draft.value, reason: event.target.value })}
        required value={reason} /></label> : null}
    </div>
    {stream === "ALLSTATE" && !report && noCurrentAllstateCoverage ?
      <p className={styles.notice}>A new month has no through-yesterday Allstate report yet.</p> : null}
    <div className={styles.actions}><button className={styles.button}
      disabled={busy || (stream === "ALLSTATE" && !report && noCurrentAllstateCoverage)}
      type="submit">{report ? "Save correction" : "Save report"}</button></div>
    </fieldset>
    {dirty && !draft.conflict && !reportChanged && !reportUnverified ?
      <button disabled={busy} onClick={draft.discard} type="button">Discard unsaved report changes</button> : null}
  </form>;
}
function HolidaysEditor({ data, onSave, busy }: { data: SetupPerformance; onSave: Save; busy: boolean }) {
  const initialForm = { date: "", name: "" };
  const fingerprint = data.holidays.map((item) => `${item.date}:${item.version}`).join("|");
  const draft = usePerformanceDraft("settings", "holiday-entry", fingerprint, data.actuals.month, initialForm);
  const { date, name } = draft.value;
  const existing = data.holidays.find((item) => item.date === date);
  return <section className={styles.card}>
    <h2>Named holidays</h2>
    {draft.conflict ? <DraftConflictNotice disabled={busy} entry={draft.conflict} saved={data.holidays}
      onDiscard={draft.discard} onRestore={draft.restore} /> : null}
    <p>Annual date list for agency reference. These dates do not change pyramid or pacing calculations.</p>
    <form data-performance-dirty={date !== "" || name !== ""} onSubmit={(event) => {
      event.preventDefault();
      if (draft.conflict) return;
      const revision = draft.submittedRevision();
      void onSave({ action: "HOLIDAY_SAVE", date, name, expectedVersion: existing?.version ?? 0 },
        () => { draft.clearSubmitted(revision); });
    }}>
      <fieldset disabled={Boolean(draft.conflict) || busy}>
      <div className={styles.fields}>
        <label>Date <input onChange={(event) => draft.setValue({ ...draft.value, date: event.target.value })} required type="date" value={date} /></label>
        <label>Name <input maxLength={100} minLength={2} onChange={(event) => draft.setValue({ ...draft.value, name: event.target.value })} required value={name} /></label>
      </div>
      <div className={styles.actions}><button className={styles.button} disabled={busy} type="submit">Save date</button></div>
      </fieldset>
      {(date || name) && !draft.conflict ? <button disabled={busy} onClick={draft.discard} type="button">Discard unsaved date</button> : null}
    </form>
    <ul className={styles.list}>{[...data.holidays].sort((a, b) => a.date.localeCompare(b.date)).map((item) => (
      <li key={item.date}><span><strong>{item.date}</strong> · {item.name}</span>
        <button className={`${styles.button} ${styles.secondary}`} disabled={busy} onClick={() => void onSave({
          action: "HOLIDAY_REMOVE", date: item.date, expectedVersion: item.version,
        })} type="button">Remove</button></li>
    ))}</ul>
  </section>;
}
function PositionReadOnly({ data }: { data: SetupPerformance }) {
  const current = data.actuals.month;
  const following = nextMonth(current);
  return <div className={styles.stack}>
    {data.positions.map((position) => {
      const now = selectDated(position.history, current);
      const next = selectDated(position.history, following);
      return <section className={styles.card} key={position.id}>
        <h2>{position.name}</h2>
        <p>Performance position only; security access is separate.</p>
        <p>{formatAgencyMonth(current)}: <strong>{now?.monthlyItems ?? "Not configured"}</strong> monthly Sold Allstate Items.</p>
        <p>{formatAgencyMonth(following)}: <strong>{next?.monthlyItems ?? "Not configured"}</strong> monthly Sold Allstate Items.</p>
        {now ? <p>Daily pyramid: {now.daily.calls} calls, or {now.daily.policyQuotes} quotes, or {now.daily.soldPolicies} sold policies, or {now.daily.talkMinutes} talk minutes.</p> : null}
        <h3>Saved defaults history</h3>
        <ul className={styles.list}>{position.history.map((entry) =>
          <li key={entry.effectiveMonth}>{formatEffectiveMonth(entry.effectiveMonth)}: {entry.value.monthlyItems} monthly items;
            {entry.value.daily.calls} calls, {entry.value.daily.policyQuotes} quotes, {entry.value.daily.soldPolicies} sold policies,
            {entry.value.daily.talkMinutes} talk minutes daily.</li>)}</ul>
      </section>;
    })}
  </div>;
}
function SettingsReadOnly({ data }: { data: SetupPerformance }) {
  const current = data.actuals.month;
  const following = nextMonth(current);
  const targets = selectDated(data.targets.history, current);
  const nextTargets = selectDated(data.targets.history, following);
  return <div className={styles.stack}>
    <ActualsCard actuals={data.actuals} />
    <section className={styles.card}>
      <h2>Agency monthly targets</h2>
      <p>{formatAgencyMonth(current)}: Allstate {targets?.allstateItems ?? "not set"} items; VC {targets?.vcItems ?? "not set"} items.</p>
      <p>{formatAgencyMonth(following)}: Allstate {nextTargets?.allstateItems ?? "not set"} items; VC {nextTargets?.vcItems ?? "not set"} items.</p>
      <h3>Saved target history</h3>
      <ul className={styles.list}>{data.targets.history.map((entry) =>
        <li key={entry.effectiveMonth}>{formatEffectiveMonth(entry.effectiveMonth)}: Allstate {entry.value.allstateItems ?? "not set"} items;
          VC {entry.value.vcItems ?? "not set"} items.</li>)}</ul>
    </section>
    <section className={styles.card}>
      <h2>Current month report history</h2>
      {data.reports.length ? <ul className={styles.list}>{data.reports.map((report) =>
        <li key={report.stream + report.submissionDay}>{report.stream}: {report.items} items through {report.coverageDate};
          submitted {report.submissionDay}{report.correctionCount ? `; ${report.correctionCount} correction(s)` : ""}.</li>)}</ul> :
        <p>No agency reports saved for this month.</p>}
    </section>
    <section className={styles.card}>
      <h2>Named holidays</h2>
      <p>These dates do not change pyramid or pacing calculations.</p>
      {data.holidays.length ? <ul className={styles.list}>{[...data.holidays].sort((a, b) => a.date.localeCompare(b.date)).map((holiday) =>
        <li key={holiday.date}>{holiday.date}: {holiday.name}</li>)}</ul> : <p>No named holidays saved.</p>}
    </section>
  </div>;
}
export function PerformanceSetupClient({ mode }: { mode: "positions" | "settings" }) {
  const agencyDay = getAgencyCalendarDate(useAgencyDateClock());
  const { state } = useAuthSession();
  const drafts = usePerformanceDraftStore();
  const identityKey = state.kind === "authenticated" && state.context.role === "ADMIN"
    ? `${state.context.user.agencyId}:${state.context.user.id}` : null;
  const [savedData, setSavedData] = useState<SetupPerformance | null>(null);
  const [loadedIdentityKey, setLoadedIdentityKey] = useState<string | null>(null);
  const data = loadedIdentityKey === identityKey ? savedData : null;
  const serverCanEdit = mode === "positions" ? data?.editorAccess.positions :
    data?.editorAccess.targets && data?.editorAccess.holidays && data?.editorAccess.reports;
  const canEdit = serverCanEdit === true && state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes(mode === "positions" ? "MANAGE_PERFORMANCE_POSITIONS" : "MANAGE_AGENCY_GOALS");
  const canReport = mode === "settings" && data?.editorAccess.reports === true &&
    state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("SUBMIT_AGENCY_ALLSTATE_REPORT") &&
    state.context.capabilities.includes("SUBMIT_AGENCY_VC_REPORT");
  const [loading, setLoading] = useState(true);
  const [refreshRequired, setRefreshRequired] = useState(false);
  const [busy, setBusy] = useState(false);
  const departureConfirmedRef = useRef(false);
  const lastAutomaticKeyRef = useRef<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const stale = data !== null && data.actuals.today !== agencyDay;
  const acceptLoaded = useCallback((result: SetupPerformance) => {
    if (!result.editorAccess.positions) drafts.revoke("positions");
    if (!result.editorAccess.targets || !result.editorAccess.holidays) drafts.revoke("settings");
    if (!result.editorAccess.reports) drafts.revoke("reports");
    setSavedData(result); setLoadedIdentityKey(identityKey); setLoading(false); setRefreshRequired(false);
  }, [drafts, identityKey]);
  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const result = await loadPerformance("setup", signal);
      if (!signal?.aborted) acceptLoaded(result);
    } catch (failure) {
      if (!signal?.aborted) {
        if (failure instanceof PerformanceApiError && failure.status === 403) {
          drafts.revoke("positions"); drafts.revoke("settings"); drafts.revoke("reports");
        }
        setSavedData(null); setLoadedIdentityKey(null); setLoading(false);
        setRefreshRequired(true);
      }
      throw failure;
    }
  }, [acceptLoaded, drafts]);
  useEffect(() => {
    if (state.kind !== "authenticated" || state.context.role !== "ADMIN") return;
    if (refreshRequired) return;
    if (data && data.actuals.today === agencyDay) return;
    if (data && document.querySelector('[data-performance-dirty="true"]')) return;
    const key = `${identityKey}:${agencyDay}`;
    if (lastAutomaticKeyRef.current === key) return;
    lastAutomaticKeyRef.current = key;
    const controller = new AbortController();
    load(controller.signal).catch((failure) => {
      if (controller.signal.aborted) return;
      setLoading(false); setError(failure instanceof Error ? failure.message : "Setup unavailable.");
    });
    return () => {
      controller.abort();
      if (lastAutomaticKeyRef.current === key) lastAutomaticKeyRef.current = null;
    };
  }, [agencyDay, data, identityKey, load, refreshRequired, state]);
  useEffect(() => {
    function beforeUnload(event: BeforeUnloadEvent) {
      if (!departureConfirmedRef.current && (busy || document.querySelector('[data-performance-dirty="true"]'))) {
        event.preventDefault(); event.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [busy]);
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (busy) { event.preventDefault(); return; }
  }
  function requestSignOut(performSignOut: () => Promise<void>) {
    if (busy) return;
    if (!document.querySelector('[data-performance-dirty="true"]') ||
      window.confirm("Sign out with unsaved Setup changes?")) {
      departureConfirmedRef.current = true;
      void performSignOut().finally(() => { departureConfirmedRef.current = false; });
    }
  }
  async function save(command: SaveCommand, onConfirmed?: () => void) {
    if (busy || stale) return false;
    setBusy(true); setError(""); setMessage("");
    try {
      await savePerformance(command);
    } catch (failure) {
      setError(failure instanceof Error ? `Save could not be confirmed: ${failure.message}. Your entries are still here; reload before retrying if the network failed.` : "Save failed.");
      setBusy(false);
      return false;
    }
    onConfirmed?.();
    setMessage("Saved. History was recorded.");
    try {
      await load();
    } catch {
      setSavedData(null); setLoadedIdentityKey(null); setLoading(false);
      setRefreshRequired(true);
      setError("Saved, but the latest Setup could not be loaded. Use Try again before editing.");
    } finally { setBusy(false); }
    return true;
  }
  return <main className={styles.root}>
    <header className={`${styles.topbar} agency-topbar`}>
      <SurfaceBrand onNavigate={navigate} /><SurfaceNavigation activeId="agencySetup" onNavigate={navigate} />
      <AuthControls onSignOutRequest={requestSignOut} />
    </header>
    <div className={styles.content}>
      <div className={styles.heading}><div><h1>{mode === "positions" ? "Positions & goals" : "Agency settings"}</h1>
        <p>{mode === "positions" ? "Configure performance expectations separately from access." : "Set agency targets, reported actuals, and named holiday dates."}</p></div>
        <div className={styles.links}><Link href="/agency-setup" onClick={navigate}>People</Link>
          <Link href={mode === "positions" ? "/agency-setup/settings" : "/agency-setup/positions"}
            onClick={navigate}>{mode === "positions" ? "Agency settings" : "Positions & goals"}</Link></div>
      </div>
      {message ? <p className={styles.notice} role="status">{message}</p> : null}
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      {stale ? <div className={styles.notice} role="status">The agency date changed. Your entries remain visible, but refresh before saving for the new period.
        <button onClick={() => {
          setLoading(true); setError(""); void load().catch(() => { setLoading(false); setError("Setup unavailable."); });
        }} type="button">Refresh saved Setup</button></div> : null}
      {state.kind !== "authenticated" || state.context.role !== "ADMIN" ? <p>Admin access required.</p> :
        loading ? <p role="status">Loading saved setup…</p> : !data ?
          <button className={styles.button} onClick={() => void load().catch(() => setError("Setup unavailable."))} type="button">Try again</button> :
        !canEdit ? <div className={styles.stack}>
          {mode === "settings" ? <SettingsReadOnly data={data} /> : <PositionReadOnly data={data} />}
          {canReport ? <ReportEditor busy={busy || stale} data={data} key={"reports:" + data.actuals.today + ":" + data.reports.map((item) => item.version).join(",")} onSave={save} /> : null}
          <p role="status">This Admin account can view Setup, but its current role assignment does not authorize {canReport ? "target, holiday, or position changes" : "performance changes"}. An authorized Admin must update the role assignment in People before those controls are available.</p>
        </div> : mode === "positions" ? <div className={styles.stack}>
          <p>Initial positions: Executive Service Manager and Executive Account Manager. Both start at 40 monthly items.</p>
          <div className={styles.grid}>{data.positions.map((position) => <PositionEditor busy={busy || stale}
            current={data.actuals.month} key={position.id + ":" + position.version + ":" + data.actuals.today} onSave={save} position={position} />)}</div>
          <PositionEditor busy={busy || stale} current={data.actuals.month} key={"new:" + data.actuals.today} onSave={save} />
        </div> : <div className={styles.stack}>
          <ActualsCard actuals={data.actuals} />
          <div className={styles.grid}><TargetsEditor busy={busy || stale} data={data} key={"targets:" + data.targets.version + ":" + data.actuals.today} onSave={save} />
            <ReportEditor busy={busy || stale} data={data} key={"reports:" + data.actuals.today + ":" + data.reports.map((item) => item.version).join(",")} onSave={save} /></div>
          <HolidaysEditor busy={busy || stale} data={data} key={"holidays:" + data.actuals.today + ":" + data.holidays.map((item) => `${item.date}:${item.version}`).join("|")} onSave={save} />
        </div>}
    </div>
  </main>;
}
