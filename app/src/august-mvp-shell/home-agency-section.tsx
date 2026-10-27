"use client";

import Link from "next/link";
import { useOwnOfficialGoal } from "../official-goals";
import { useCallback, useEffect, useRef, useState } from "react";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { requestPerformanceDeparture } from "../auth/performance-leave-request";
import { usePerformanceDraftStore } from "../auth/performance-drafts";
import { ActualsCard, ReportEditor } from "../agency-setup/performance-setup-client";
import { loadPerformance, savePerformance, PerformanceApiError, type AgencyActuals, type ReportingPerformance } from "../agency-setup/performance-api";
import { HomeActivityRepositoryStatus } from "./activity/home-activity-status";
import { getAgencyCalendarDate } from "./activity/agency-calendar";
import { useAgencyDateClock } from "./stats/agency-date-clock";
import styles from "../agency-setup/performance.module.css";

export function HomeAgencySection() {
  const now = useAgencyDateClock();
  const agencyDay = getAgencyCalendarDate(now);
  const { state } = useAuthSession();
  const drafts = usePerformanceDraftStore();
  const role = state.kind === "authenticated" ? state.context.role : null;
  const clientCanReport = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("SUBMIT_AGENCY_ALLSTATE_REPORT") &&
    state.context.capabilities.includes("SUBMIT_AGENCY_VC_REPORT");
  const identityKey = state.kind === "authenticated"
    ? `${state.context.user.agencyId}:${state.context.user.id}:${state.context.role}` : null;
  const fetchKey = identityKey ? `${identityKey}:${agencyDay}:${clientCanReport ? "report-editor" : "summary"}` : null;
  const personal = resolveAuthenticatedPersonalRepContext(state);
  const official = useOwnOfficialGoal();
  const [actuals, setActuals] = useState<AgencyActuals | null>(null);
  const [reporting, setReporting] = useState<ReportingPerformance | null>(null);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const confirmedExit = useRef(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    function dirtyReport() { return Boolean(document.querySelector('[data-report-editor="true"][data-performance-dirty="true"]')); }
    function beforeLeave(event: Event) {
      if (busy) event.preventDefault();
    }
    function beforeUnload(event: BeforeUnloadEvent) {
      if (!confirmedExit.current && (busy || dirtyReport())) { event.preventDefault(); event.returnValue = ""; }
    }
    function clearOnConfirmedSessionExit() { confirmedExit.current = true; }
    window.addEventListener("zpe:performance-before-leave", beforeLeave);
    window.addEventListener("beforeunload", beforeUnload);
    window.addEventListener("zpe:performance-drafts-clear", clearOnConfirmedSessionExit);
    return () => {
      window.removeEventListener("zpe:performance-before-leave", beforeLeave);
      window.removeEventListener("beforeunload", beforeUnload);
      window.removeEventListener("zpe:performance-drafts-clear", clearOnConfirmedSessionExit);
    };
  }, [busy]);
  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      if (role === "ADMIN" && clientCanReport) {
        const result = await loadPerformance("reporting", signal);
        if (signal?.aborted) return;
        if (!result.editorAccess.reports) drafts.revoke("reports");
        setReporting(result);
        setActuals(result.actuals);
        setLoadedKey(fetchKey);
      } else if (role === "ADMIN" || role === "REP") {
        const result = await loadPerformance("summary", signal);
        if (signal?.aborted) return;
        setReporting(null);
        setActuals(result);
        setLoadedKey(fetchKey);
      }
    } catch (failure) {
      if (failure instanceof PerformanceApiError && failure.status === 403) {
        drafts.revoke("reports");
        setReporting(null); setActuals(null); setLoadedKey(null);
      }
      throw failure;
    }
  }, [role, clientCanReport, drafts, fetchKey]);
  useEffect(() => {
    if (!role) return;
    const controller = new AbortController();
    Promise.resolve().then(() => load(controller.signal)).catch((failure) => {
      if (!controller.signal.aborted) setError(failure instanceof Error ? failure.message : "Agency actuals unavailable.");
    });
    return () => controller.abort();
  }, [load, role]);
  async function save(command: Parameters<typeof savePerformance>[0], onConfirmed?: () => void): Promise<boolean> {
    if (busy) return false;
    setBusy(true); setError(""); setNotice("");
    try {
      await savePerformance(command);
    } catch (failure) {
      setError(failure instanceof Error ? `Save could not be confirmed: ${failure.message}. Your entries remain for review.` : "Save failed.");
      setBusy(false);
      return false;
    }
    onConfirmed?.();
    setNotice("Reported actuals saved with history.");
    try {
      await load();
    } catch {
      setReporting(null); setActuals(null); setLoadedKey(null);
      setError("Saved, but the latest agency actuals could not be loaded. Use Try again before editing.");
    } finally { setBusy(false); }
    return true;
  }
  if (!role) return <section className="august-section"><p role="status">Sign in to see agency progress.</p></section>;
  const shownActuals = loadedKey === fetchKey ? actuals : null;
  const shownReporting = loadedKey === fetchKey ? reporting : null;
  const canReport = clientCanReport && shownReporting?.editorAccess.reports === true;
  return <>
    {personal.kind === "resolved" ? <HomeActivityRepositoryStatus /> : null}
    {role === "REP" && personal.kind === "resolved" && official.officialGoal ?
      <section aria-label="Individual official goals" className="august-section">
        <div className="section-heading"><h2>Official goals for {personal.context.rep.displayName}</h2></div>
        <div className={styles.card}>
          <p>Monthly Sold Allstate Items: <strong>{official.officialGoal.monthlyItems ?? "Not configured"}</strong>
            {official.officialGoal.positionName ? ` · ${official.officialGoal.positionName}` : ""}</p>
          {official.officialGoal.daily ? <p>Daily pyramid: {official.officialGoal.daily.calls} calls, or {official.officialGoal.daily.policyQuotes} policy quotes, or {official.officialGoal.daily.soldPolicies} sold policies, or {official.officialGoal.daily.talkMinutes} minutes talk.</p> : null}
        </div>
      </section> : null}
    <section aria-label="Agency progress" className={`august-section ${role === "REP" ? "home-agency-section--rep" : ""}`}>
      {role === "REP" ? null : <div className="section-heading"><h2>Agency actuals</h2></div>}
      {error ? <p className={styles.error} role="alert">{error} <button onClick={() => { setError(""); void load().catch(() => setError("Agency actuals unavailable.")); }} type="button">Try again</button></p> : null}
      {notice ? <p className={styles.notice} role="status">{notice}</p> : null}
      {shownActuals ? <>
        <ActualsCard actuals={shownActuals} compact={role === "REP"} />
        <p>Monthly targets: Allstate {shownActuals.targets.allstateItems ?? "not set"} items · VC {shownActuals.targets.vcItems ?? "not set"} items.</p>
      </> : <p role="status">Loading agency actuals.</p>}
      {role === "ADMIN" ? <div className={styles.stack}>
        {canReport && shownReporting ? <ReportEditor busy={busy} data={shownReporting} key={shownReporting.actuals.today + ":" + shownReporting.reports.map((report) => `${report.stream}:${report.submissionDay}:${report.version}`).join("|")} onSave={save} /> :
          (!clientCanReport || shownReporting && !shownReporting.editorAccess.reports) ?
            <p>This Admin account can view agency actuals, but its current role assignment does not authorize report updates.</p> : null}
        <p><Link href="/agency-setup/settings" onClick={(event) => {
          if (!requestPerformanceDeparture()) event.preventDefault();
        }}>Agency settings and targets</Link></p>
      </div> : null}
    </section>
    {role !== "REP" && personal.kind === "resolved" && official.officialGoal ? <section aria-label="Individual official goals" className="august-section">
      <div className="section-heading"><p className="section-heading__eyebrow">Individual goals</p>
        <h2>Official goals for {personal.context.rep.displayName}</h2></div>
      <div className={styles.card}>
        <p>Monthly Sold Allstate Items: <strong>{official.officialGoal.monthlyItems ?? "Not configured"}</strong>
          {official.officialGoal.positionName ? ` · ${official.officialGoal.positionName}` : ""}</p>
        {official.officialGoal.daily ? <p>Daily pyramid: {official.officialGoal.daily.calls} calls, or {official.officialGoal.daily.policyQuotes} policy quotes, or {official.officialGoal.daily.soldPolicies} sold policies, or {official.officialGoal.daily.talkMinutes} minutes talk.</p> : null}
      </div>
    </section> : null}
  </>;
}
