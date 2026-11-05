"use client";

import { useId, useState, type ReactNode } from "react";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { HomeActivityRepositoryStatus } from "./activity/home-activity-status";
import {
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
  const { state: session } = useAuthSession();
  const personal = resolveAuthenticatedPersonalRepContext(session);
  return personal.kind === "resolved" ? <HomeActivityRepositoryStatus /> : null;
}
