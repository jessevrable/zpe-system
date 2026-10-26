"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { AuthControls, useAuthSession } from "../auth";
import { getAgencyCalendarDate } from "../august-mvp-shell/activity/agency-calendar";
import { SurfaceBrand, SurfaceNavigation } from "../august-mvp-shell/shell-navigation";
import { useAgencyDateClock } from "../august-mvp-shell/stats/agency-date-clock";
import {
  nextMonth, previousDay, selectDated, type AgencyReport, type DailyThresholds,
  type PerformancePosition,
} from "../server/agency-setup/performance-domain";
import { loadAgencyReport, loadPerformance, savePerformance, type AgencyActuals,
  type ReportingPerformance, type SetupPerformance } from "./performance-api";
import styles from "./performance.module.css";

type SaveCommand = Parameters<typeof savePerformance>[0];
type Save = (command: SaveCommand) => Promise<boolean>;

function formNumber(value: string): number { return Number(value); }
function optionalNumber(value: string): number | null { return value.trim() === "" ? null : Number(value); }
function monthChoices(current: string) {
  return [{ value: nextMonth(current), label: "Next month" }, { value: current, label: "Current month" }];
}
function MonthSelect({ current, value, onChange }: { current: string; value: string; onChange: (month: string) => void }) {
  return <label className={styles.field}>Apply goal change
    <select onChange={(event) => onChange(event.target.value)} value={value}>
      {monthChoices(current).map((choice) => <option key={choice.value} value={choice.value}>{choice.label} ({choice.value})</option>)}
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
  const [month, setMonth] = useState(initialMonth);
  const [name, setName] = useState(position?.name ?? "");
  const [monthly, setMonthly] = useState(String(initial?.monthlyItems ?? 40));
  const [daily, setDaily] = useState({
    calls: String(initial?.daily.calls ?? 100),
    policyQuotes: String(initial?.daily.policyQuotes ?? 5),
    soldPolicies: String(initial?.daily.soldPolicies ?? 2),
    talkMinutes: String(initial?.daily.talkMinutes ?? 180),
  });
  function changeMonth(value: string) {
    setMonth(value);
    const resolved = position && selectDated(position.history, value);
    if (resolved) {
      setMonthly(String(resolved.monthlyItems));
      setDaily({
        calls: String(resolved.daily.calls), policyQuotes: String(resolved.daily.policyQuotes),
        soldPolicies: String(resolved.daily.soldPolicies), talkMinutes: String(resolved.daily.talkMinutes),
      });
    }
  }
  const dirty = name !== (position?.name ?? "") || monthly !== String(initial?.monthlyItems ?? 40) ||
    month !== initialMonth || JSON.stringify(daily) !== JSON.stringify({
      calls: String(initial?.daily.calls ?? 100), policyQuotes: String(initial?.daily.policyQuotes ?? 5),
      soldPolicies: String(initial?.daily.soldPolicies ?? 2), talkMinutes: String(initial?.daily.talkMinutes ?? 180),
    });
  function submit(event: FormEvent) {
    event.preventDefault();
    const values = { name: name.trim(), effectiveMonth: month, monthlyItems: formNumber(monthly), daily: parseDaily(daily) };
    void onSave(position
      ? { action: "POSITION_UPDATE", positionId: position.id, expectedVersion: position.version, ...values }
      : { action: "POSITION_CREATE", ...values });
  }
  return <form className={styles.card} data-performance-dirty={dirty} data-position-id={position?.id ?? "new"} onSubmit={submit}>
    <h2>{position?.name ?? "Add position"}</h2>
    <p>Performance position only. Access remains controlled by the person&apos;s security role.</p>
    <div className={styles.fields}>
      <label>Position name <input maxLength={100} minLength={2} onChange={(event) => setName(event.target.value)} required value={name} /></label>
      <label>Monthly Sold Allstate Items <input min="0" onChange={(event) => setMonthly(event.target.value)} required step="1" type="number" value={monthly} /></label>
      <DailyFields daily={daily} setDaily={setDaily} />
    </div>
    <div className={styles.actions}><MonthSelect current={current} onChange={changeMonth} value={month} />
      <button className={styles.button} disabled={busy} type="submit">{busy ? "Saving…" : position ? "Save position" : "Add position"}</button>
    </div>
    <p className={styles.small}>Changes default to next month. Choose current month explicitly to change its full-month goal; no proration.</p>
  </form>;
}
function TargetsEditor({ data, onSave, busy }: { data: SetupPerformance; onSave: Save; busy: boolean }) {
  const current = data.actuals.month;
  const initialMonth = nextMonth(current);
  const initial = selectDated(data.targets.history, initialMonth) ?? { allstateItems: null, vcItems: null };
  const [month, setMonth] = useState(initialMonth);
  const [allstate, setAllstate] = useState(initial.allstateItems == null ? "" : String(initial.allstateItems));
  const [vc, setVc] = useState(initial.vcItems == null ? "" : String(initial.vcItems));
  function changeMonth(value: string) {
    setMonth(value);
    const resolved = selectDated(data.targets.history, value) ?? { allstateItems: null, vcItems: null };
    setAllstate(resolved.allstateItems == null ? "" : String(resolved.allstateItems));
    setVc(resolved.vcItems == null ? "" : String(resolved.vcItems));
  }
  const dirty = month !== initialMonth || allstate !== (initial.allstateItems == null ? "" : String(initial.allstateItems)) ||
    vc !== (initial.vcItems == null ? "" : String(initial.vcItems));
  return <form className={styles.card} data-performance-dirty={dirty} onSubmit={(event) => {
    event.preventDefault();
    void onSave({ action: "TARGETS", expectedVersion: data.targets.version, effectiveMonth: month,
      allstateItems: optionalNumber(allstate), vcItems: optionalNumber(vc) });
  }}>
    <h2>Agency monthly targets</h2>
    <p>Allstate and VC targets are separate item counts. Blank means no target configured.</p>
    <div className={styles.fields}>
      <label>Allstate items <input min="0" onChange={(event) => setAllstate(event.target.value)} step="1" type="number" value={allstate} /></label>
      <label>VC items <input min="0" onChange={(event) => setVc(event.target.value)} step="1" type="number" value={vc} /></label>
    </div>
    <div className={styles.actions}><MonthSelect current={current} onChange={changeMonth} value={month} />
      <button className={styles.button} disabled={busy} type="submit">Save targets</button></div>
  </form>;
}
export function ActualsCard({ actuals }: { actuals: AgencyActuals }) {
  const [showWarning, setShowWarning] = useState(false);
  return <section className={styles.card}>
    <h2>Agency actuals · {actuals.month}</h2>
    <div className={styles.metricRow}>
      <div className={styles.metric}><span>Allstate items</span><strong>{actuals.allstate.items}</strong>
        <span>{actuals.allstate.officialReport ? `Official through ${actuals.allstate.coverageDate} + ${actuals.allstate.additions} saved since` : "Saved Activity only; no official report yet"}</span></div>
      <div className={styles.metric}><span>VC items</span><strong>{actuals.vc.items}</strong>
        <span>{actuals.vc.officialReport ? `Reported through ${actuals.vc.coverageDate}` : "No VC report yet"}</span></div>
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
  const [stream, setStream] = useState<"ALLSTATE" | "VC">("ALLSTATE");
  const [report, setReport] = useState<AgencyReport | null>(null);
  const [items, setItems] = useState("");
  const [coverage, setCoverage] = useState(data.actuals.today);
  const [reason, setReason] = useState("");
  const [historyDay, setHistoryDay] = useState("");
  const [lookupBusy, setLookupBusy] = useState(false);
  const [lookupError, setLookupError] = useState("");
  const allstateCoverage = previousDay(data.actuals.today);
  const noCurrentAllstateCoverage = !allstateCoverage.startsWith(data.actuals.month);
  function chooseReport(value: string) {
    const selected = data.reports.find((item) => `${item.stream}_${item.submissionDay}` === value) ?? null;
    setReport(selected);
    if (selected) { setStream(selected.stream); setItems(String(selected.items)); setCoverage(selected.coverageDate); }
    else { setItems(""); setCoverage(data.actuals.today); setReason(""); }
  }
  async function lookupHistory() {
    setLookupBusy(true); setLookupError("");
    try {
      const selected = await loadAgencyReport(stream, historyDay);
      setReport(selected); setItems(String(selected.items)); setCoverage(selected.coverageDate); setReason("");
    } catch (failure) {
      setLookupError(failure instanceof Error ? `Report lookup failed: ${failure.message}` : "Report lookup failed.");
    } finally { setLookupBusy(false); }
  }
  const dirty = Boolean(report) || items !== "" || reason !== "";
  return <form className={styles.card} data-performance-dirty={dirty} data-report-editor="true" onSubmit={(event) => {
    event.preventDefault();
    void onSave({ action: "REPORT", stream, items: formNumber(items), expectedVersion: report?.version ?? 0,
      ...(stream === "VC" ? { coverageDate: coverage } : {}),
      ...(report ? { submissionDay: report.submissionDay, reason: reason.trim() } : {}) }).then((saved) => {
      if (saved) { setReport(null); setItems(""); setReason(""); setHistoryDay(""); }
    });
  }}>
    <h2>Update reported actuals</h2>
    <p>One ordinary submission each agency day for each stream. Select a saved report to make an audited correction.</p>
    <div className={styles.fields}>
      <label>Report <select onChange={(event) => chooseReport(event.target.value)}
        value={report ? `${report.stream}_${report.submissionDay}` : ""}>
        <option value="">New report today</option>
        {report && !data.reports.some((item) => item.stream === report.stream && item.submissionDay === report.submissionDay) ?
          <option value={`${report.stream}_${report.submissionDay}`}>{report.stream} � {report.submissionDay} � historical correction</option> : null}
        {data.reports.map((item) => <option key={`${item.stream}_${item.submissionDay}`}
          value={`${item.stream}_${item.submissionDay}`}>{item.stream} · {item.submissionDay} · through {item.coverageDate}</option>)}
      </select></label>
      <div><label>Find an earlier report by submission date <input max={data.actuals.today}
        onChange={(event) => setHistoryDay(event.target.value)} type="date" value={historyDay} /></label>
        <button disabled={!historyDay || lookupBusy || busy} onClick={() => void lookupHistory()} type="button">Find report</button>
        {lookupError ? <p className={styles.error} role="alert">{lookupError}</p> : null}</div>
      <label>Stream <select data-report-stream="true" disabled={Boolean(report)} onChange={(event) => setStream(event.target.value as "ALLSTATE" | "VC")} value={stream}>
        <option value="ALLSTATE">Allstate</option><option value="VC">VC</option>
      </select></label>
      <label>Month-to-date items <input min="0" onChange={(event) => setItems(event.target.value)} required step="1" type="number" value={items} /></label>
      {stream === "VC" ? <label>VC coverage through <input data-vc-coverage="true" max={report?.submissionDay ?? data.actuals.today}
        min={(report?.periodMonth ?? data.actuals.month) + "-01"} onChange={(event) => setCoverage(event.target.value)} required type="date" value={coverage} /></label> :
        <p>Allstate coverage is fixed through {report?.coverageDate ?? allstateCoverage}.</p>}
      {report ? <label>Correction reason <input maxLength={500} minLength={3} onChange={(event) => setReason(event.target.value)}
        required value={reason} /></label> : null}
    </div>
    {stream === "ALLSTATE" && !report && noCurrentAllstateCoverage ?
      <p className={styles.notice}>A new month has no through-yesterday Allstate report yet.</p> : null}
    <div className={styles.actions}><button className={styles.button}
      disabled={busy || (stream === "ALLSTATE" && !report && noCurrentAllstateCoverage)}
      type="submit">{report ? "Save correction" : "Save report"}</button></div>
  </form>;
}
function HolidaysEditor({ data, onSave, busy }: { data: SetupPerformance; onSave: Save; busy: boolean }) {
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const existing = data.holidays.find((item) => item.date === date);
  return <section className={styles.card}>
    <h2>Named holidays</h2>
    <p>Annual date list for agency reference. These dates do not change pyramid or pacing calculations.</p>
    <form data-performance-dirty={date !== "" || name !== ""} onSubmit={(event) => {
      event.preventDefault();
      void onSave({ action: "HOLIDAY_SAVE", date, name, expectedVersion: existing?.version ?? 0 }).then((saved) => {
        if (saved) { setDate(""); setName(""); }
      });
    }}>
      <div className={styles.fields}>
        <label>Date <input onChange={(event) => setDate(event.target.value)} required type="date" value={date} /></label>
        <label>Name <input maxLength={100} minLength={2} onChange={(event) => setName(event.target.value)} required value={name} /></label>
      </div>
      <div className={styles.actions}><button className={styles.button} disabled={busy} type="submit">Save date</button></div>
    </form>
    <ul className={styles.list}>{[...data.holidays].sort((a, b) => a.date.localeCompare(b.date)).map((item) => (
      <li key={item.date}><span><strong>{item.date}</strong> · {item.name}</span>
        <button className={`${styles.button} ${styles.secondary}`} disabled={busy} onClick={() => void onSave({
          action: "HOLIDAY_REMOVE", date: item.date, expectedVersion: item.version,
        })} type="button">Remove</button></li>
    ))}</ul>
  </section>;
}
export function PerformanceSetupClient({ mode }: { mode: "positions" | "settings" }) {
  const agencyDay = getAgencyCalendarDate(useAgencyDateClock());
  const { state } = useAuthSession();
  const identityKey = state.kind === "authenticated" && state.context.role === "ADMIN"
    ? `${state.context.user.agencyId}:${state.context.user.id}` : null;
  const canEdit = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes(mode === "positions" ? "MANAGE_PERFORMANCE_POSITIONS" : "MANAGE_AGENCY_GOALS");
  const [savedData, setSavedData] = useState<SetupPerformance | null>(null);
  const [loadedIdentityKey, setLoadedIdentityKey] = useState<string | null>(null);
  const data = loadedIdentityKey === identityKey ? savedData : null;
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const departureConfirmedRef = useRef(false);
  const lastAutomaticKeyRef = useRef<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const stale = data !== null && data.actuals.today !== agencyDay;
  const load = useCallback(async (signal?: AbortSignal) => {
    const result = await loadPerformance("setup", signal);
    setSavedData(result); setLoadedIdentityKey(identityKey);
    setLoading(false);
  }, [identityKey]);
  useEffect(() => {
    if (state.kind !== "authenticated" || state.context.role !== "ADMIN") return;
    if (data && data.actuals.today === agencyDay) return;
    if (data && document.querySelector('[data-performance-dirty="true"]')) return;
    const key = `${identityKey}:${agencyDay}`;
    if (lastAutomaticKeyRef.current === key) return;
    lastAutomaticKeyRef.current = key;
    const controller = new AbortController();
    loadPerformance("setup", controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setSavedData(result); setLoadedIdentityKey(identityKey); setLoading(false);
    }).catch((failure) => {
      if (controller.signal.aborted) return;
      setLoading(false); setError(failure instanceof Error ? failure.message : "Setup unavailable.");
    });
    return () => {
      controller.abort();
      if (lastAutomaticKeyRef.current === key) lastAutomaticKeyRef.current = null;
    };
  }, [agencyDay, data, identityKey, load, state]);
  useEffect(() => {
    function beforeUnload(event: BeforeUnloadEvent) {
      if (!departureConfirmedRef.current && (busy || document.querySelector('[data-performance-dirty="true"]'))) {
        event.preventDefault(); event.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [busy]);
  function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (busy) { event.preventDefault(); return; }
    if (document.querySelector('[data-performance-dirty="true"]')) {
      event.preventDefault();
      if (window.confirm("Leave Setup with unsaved changes?")) {
        departureConfirmedRef.current = true; window.location.assign(href);
      }
    }
  }
  function requestSignOut(performSignOut: () => Promise<void>) {
    if (busy) return;
    if (!document.querySelector('[data-performance-dirty="true"]') ||
      window.confirm("Sign out with unsaved Setup changes?")) {
      departureConfirmedRef.current = true;
      void performSignOut().finally(() => { departureConfirmedRef.current = false; });
    }
  }
  async function save(command: SaveCommand) {
    if (busy || stale) return false;
    setBusy(true); setError(""); setMessage("");
    try {
      await savePerformance(command);
      setMessage("Saved. History was recorded.");
      await load();
      return true;
    } catch (failure) {
      setError(failure instanceof Error ? `Save could not be confirmed: ${failure.message}. Your entries are still here; reload before retrying if the network failed.` : "Save failed.");
      return false;
    } finally { setBusy(false); }
  }
  return <main className={styles.root}>
    <header className={styles.topbar}>
      <SurfaceBrand onNavigate={navigate} /><SurfaceNavigation activeId="agencySetup" onNavigate={navigate} />
      <AuthControls onSignOutRequest={requestSignOut} />
    </header>
    <div className={styles.content}>
      <div className={styles.heading}><div><h1>{mode === "positions" ? "Positions & goals" : "Agency settings"}</h1>
        <p>{mode === "positions" ? "Configure performance expectations separately from access." : "Set agency targets, reported actuals, and named holiday dates."}</p></div>
        <div className={styles.links}><a href="/agency-setup" onClick={(event) => navigate(event, "/agency-setup")}>People</a>
          <a href={mode === "positions" ? "/agency-setup/settings" : "/agency-setup/positions"}
            onClick={(event) => navigate(event, event.currentTarget.href)}>{mode === "positions" ? "Agency settings" : "Positions & goals"}</a></div>
      </div>
      {message ? <p className={styles.notice} role="status">{message}</p> : null}
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      {stale ? <div className={styles.notice} role="status">The agency date changed. Your entries remain visible, but refresh before saving for the new period.
        <button onClick={() => {
          if (document.querySelector('[data-performance-dirty="true"]') && !window.confirm("Discard these unsaved Setup entries and refresh?")) return;
          setLoading(true); setError(""); void load().catch(() => { setLoading(false); setError("Setup unavailable."); });
        }} type="button">Refresh Setup</button></div> : null}
      {state.kind !== "authenticated" || state.context.role !== "ADMIN" ? <p>Admin access required.</p> :
        loading ? <p role="status">Loading saved setup…</p> : !data ?
          <button className={styles.button} onClick={() => void load().catch(() => setError("Setup unavailable."))} type="button">Try again</button> :
        !canEdit ? <div className={styles.stack}>
          {mode === "settings" ? <ActualsCard actuals={data.actuals} /> :
            <p>{data.positions.map((position) => position.name).join(", ")}</p>}
          <p role="status">This Admin account can view Setup, but its current role assignment does not authorize performance changes. An authorized Admin must update the role assignment in People before these controls are available.</p>
        </div> : mode === "positions" ? <div className={styles.stack}>
          <p>Initial positions: Executive Service Manager and Executive Account Manager. Both start at 40 monthly items.</p>
          <div className={styles.grid}>{data.positions.map((position) => <PositionEditor busy={busy || stale}
            current={data.actuals.month} key={position.id + ":" + position.version + ":" + data.actuals.today} onSave={save} position={position} />)}</div>
          <PositionEditor busy={busy || stale} current={data.actuals.month} key={"new:" + data.actuals.today} onSave={save} />
        </div> : <div className={styles.stack}>
          <ActualsCard actuals={data.actuals} />
          <div className={styles.grid}><TargetsEditor busy={busy || stale} data={data} key={"targets:" + data.targets.version + ":" + data.actuals.today} onSave={save} />
            <ReportEditor busy={busy || stale} data={data} key={"reports:" + data.actuals.today + ":" + data.reports.map((item) => item.version).join(",")} onSave={save} /></div>
          <HolidaysEditor busy={busy || stale} data={data} onSave={save} />
        </div>}
    </div>
  </main>;
}
