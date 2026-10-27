"use client";

import { useCallback, useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { AGENCY_PERFORMANCE_CHANGED, loadPerformance } from "../agency-setup/performance-api";
import { observeOwnOfficialGoalRevalidation } from "../official-goals/own-goal-state";
import { HomeActivityRepositoryStatus } from "./activity/home-activity-status";
import { getAgencyCalendarDate } from "./activity/agency-calendar";
import { useAgencyDateClock } from "./stats/agency-date-clock";
import {
  createHomeAgencyReader, currentHomeAgencyReadState, homeAgencyReadKey, homeAgencyScope,
  type HomeAgencyReadState,
} from "./home-agency-state";
import styles from "./home-agency-section.module.css";

function ActualsSource({ label, warning = false, children }: { label: string; warning?: boolean; children: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  return <span className={styles.agencySource} data-open={open} data-warning={warning} data-dismissed={dismissed}
    onPointerEnter={() => setDismissed(false)}
    onFocus={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDismissed(false); }}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setOpen(false); setDismissed(false); } }}>
    <button aria-label={label} aria-describedby={id} aria-expanded={open}
      onClick={() => { setOpen((value) => !value); setDismissed(open); }}
      onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); setDismissed(true); } }}
      type="button">i</button>
    <span id={id} role="tooltip">{children}</span>
  </span>;
}

export function HomeAgencyResults({ state, month, onRetry }: {
  state: HomeAgencyReadState; month: string; onRetry: () => void;
}) {
  const monthLabel = /^\d{4}-\d{2}$/.test(month)
    ? new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(month + "-01T12:00:00Z")) : "";
  const actuals = state.kind === "available" ? state.actuals : undefined;
  return <section aria-label="Agency actuals" className={styles.agencySummary} data-home-agency-summary="true">
    <div className={styles.agencyHeading}><h2>Agency actuals</h2><span>{monthLabel}</span></div>
    {actuals ? <dl className={styles.agencyMetrics}>
      <div><dt>SAI actual <ActualsSource label="SAI actuals source">{actuals.allstate.officialReport
        ? `Official through ${actuals.allstate.coverageDate}, plus ${actuals.allstate.additions} saved since.`
        : "Saved Activity only; no official report yet."}</ActualsSource></dt><dd>{actuals.allstate.items.toLocaleString("en-US")}</dd></div>
      <div><dt>SAI month projection</dt><dd><span aria-label="Unavailable">—</span><small>Unavailable</small></dd></div>
      <div><dt>VC actual <ActualsSource label="VC reporting freshness" warning={actuals.vc.mayLagAllstate}>
        {actuals.vc.officialReport ? `Reported through ${actuals.vc.coverageDate}.` : "Not reported."}
        {actuals.vc.mayLagAllstate ? " Newer Allstate sales may not yet be reflected in VC." : ""}
      </ActualsSource></dt><dd>{actuals.vc.officialReport ? actuals.vc.items.toLocaleString("en-US") : <span className={styles.agencyMissing}>Not reported</span>}</dd></div>
      <div><dt>VC month projection</dt><dd><span aria-label="Unavailable">—</span><small>Unavailable</small></dd></div>
    </dl> : state.kind === "loading" ? <p role="status">Loading agency actuals.</p>
      : <p role="status">Agency actuals unavailable.{state.kind === "unavailable"
        ? <> <button className={styles.agencyRetry} onClick={onRetry} type="button">Try again</button></> : null}</p>}
  </section>;
}

export function HomeAgencySection() {
  const now = useAgencyDateClock();
  const date = getAgencyCalendarDate(now);
  const pathname = usePathname();
  const { state: session, verificationUnavailable } = useAuthSession();
  const personal = resolveAuthenticatedPersonalRepContext(session);
  const userId = session.kind === "authenticated" ? session.context.user.id : undefined;
  const agencyId = session.kind === "authenticated" ? session.context.user.agencyId : undefined;
  const accessKey = session.kind === "authenticated"
    ? JSON.stringify([session.context.role, [...session.context.capabilities].sort()]) : session.kind;
  const canRead = Boolean(homeAgencyScope(session, date, verificationUnavailable));
  const scope = useMemo(() => canRead && userId && agencyId ? {
    userId, agencyId, date, month: date.slice(0, 7),
  } : undefined, [userId, agencyId, canRead, date]);
  const key = scope ? homeAgencyReadKey(scope, accessKey, pathname) : null;
  const [snapshot, setSnapshot] = useState<HomeAgencyReadState>({ kind: "protected" });
  const [reader] = useState(createHomeAgencyReader);
  const refresh = useCallback(async () => {
    if (!scope || !key) { reader.cancel(); setSnapshot({ kind: "protected" }); return; }
    if (document.visibilityState !== "visible") { reader.cancel(); setSnapshot({ kind: "loading", key }); return; }
    await reader.read(scope, key, (signal) => loadPerformance("summary", signal), setSnapshot);
  }, [key, reader, scope]);
  useEffect(() => {
    let canceled = false;
    void Promise.resolve().then(() => { if (!canceled) return refresh(); });
    return () => { canceled = true; reader.cancel(); };
  }, [reader, refresh]);
  useEffect(() => {
    const reload = () => { void refresh(); };
    const stop = observeOwnOfficialGoalRevalidation({ windowTarget: window, documentTarget: document,
      isVisible: () => document.visibilityState === "visible", refresh,
      invalidate: () => { reader.cancel(); setSnapshot(key ? { kind: "loading", key } : { kind: "protected" }); },
    });
    window.addEventListener(AGENCY_PERFORMANCE_CHANGED, reload);
    return () => { stop(); reader.cancel(); window.removeEventListener(AGENCY_PERFORMANCE_CHANGED, reload); };
  }, [key, reader, refresh]);
  const shown = currentHomeAgencyReadState(snapshot, key);
  return <>
    <HomeAgencyResults month={date.slice(0, 7)} onRetry={() => void refresh()} state={shown} />
    {personal.kind === "resolved" ? <HomeActivityRepositoryStatus /> : null}
  </>;
}
