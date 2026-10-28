"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { validWorkingHours } from "./client-state";
import { calendarPlanningDays } from "./planning-days";
import type { WorkingCalendarSnapshot } from "./types";

export type CalendarPlanningMode = "availability" | "working-days";

export function ActivityCalendarPlanningDialog({ mode, snapshot, ready, canWrite, pending, error, errorReason, suspended = false,
  onClose, onSwitchMode, onRefresh, onAddWorkingDates, onSetAvailability }: {
  mode: CalendarPlanningMode;
  snapshot?: WorkingCalendarSnapshot;
  ready: boolean;
  canWrite: boolean;
  pending: boolean;
  error: string | null;
  errorReason: string | null;
  suspended?: boolean;
  onClose: () => void;
  onSwitchMode: (mode: CalendarPlanningMode) => void;
  onRefresh: () => void;
  onAddWorkingDates: (dates: readonly string[]) => Promise<boolean>;
  onSetAvailability: (dates: readonly string[], hours: number) => Promise<boolean>;
}) {
  const panel = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [option, setOption] = useState("ooo");
  const [hours, setHours] = useState("2");
  const [success, setSuccess] = useState(false);
  const days = useMemo(() => snapshot ? calendarPlanningDays(snapshot) : [], [snapshot]);
  const shownDays = mode === "working-days" ? days.filter((day) => day.nonWorking || selected.includes(day.dateKey)) : days;
  const workingHours = option === "ooo" ? 0 : option === "half" ? 4 : option === "full" ? 8 : Number(hours);
  const validHours = option !== "custom" || /^\d+(?:\.\d{1,2})?$/.test(hours) && validWorkingHours(workingHours);
  const uncertain = errorReason === "UNCONFIRMED";
  const locked = pending || uncertain;
  const selectedDays = days.filter((day) => selected.includes(day.dateKey));
  const selectedEligible = selectedDays.length === selected.length && selectedDays.every((day) => day.eligible &&
    (mode === "working-days" ? day.nonWorking : !day.nonWorking || day.selected));

  useEffect(() => {
    if (suspended) return;
    if (pending) { panel.current?.focus({ preventScroll: true }); return; }
    panel.current?.querySelector<HTMLElement>("button:not(:disabled), input:not(:disabled)")?.focus({ preventScroll: true });
  }, [suspended, pending]);

  function close() { if (!pending) onClose(); }
  function keepFocus(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") { event.preventDefault(); close(); return; }
    if (event.key !== "Tab") return;
    const controls = [...event.currentTarget.querySelectorAll<HTMLElement>(
      "button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex='0']",
    )];
    const first = controls[0], last = controls.at(-1);
    if (!first || !last) { event.preventDefault(); panel.current?.focus(); return; }
    if (event.shiftKey && (document.activeElement === first || !panel.current?.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !panel.current?.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  }
  async function save() {
    if (!ready || !canWrite || pending || !selected.length || !selectedEligible || !validHours) return;
    const confirmed = mode === "working-days" ? await onAddWorkingDates(selected) : await onSetAvailability(selected, workingHours);
    if (confirmed) { setSelected([]); setSuccess(true); }
  }
  if (suspended) return null;
  return createPortal(<div className="activity-detail-modal activity-detail-modal--planning" role="presentation">
    <section aria-labelledby="activity-planning-title" aria-modal="true" role="dialog" tabIndex={-1}
      ref={panel} onKeyDown={keepFocus} className="activity-detail-modal__panel activity-planning-dialog">
      <div className="activity-detail-modal__heading">
        <div><h3 id="activity-planning-title">{mode === "working-days" ? "Add weekend day" : "Add OOO"}</h3>
          <p>{snapshot?.monthKey ?? "Selected month"}</p></div>
        <button aria-label="Close calendar planning" className="activity-secondary-button" disabled={pending}
          onClick={close} type="button">Close</button>
      </div>
      {mode === "availability" ? <fieldset className="activity-planning-options" disabled={locked}>
        <legend>Availability</legend>
        {[["ooo", "OOO"], ["half", "Half day · 4 hours"], ["custom", "Working hours"], ["full", "Full day · 8 hours"]].map(([value, text]) =>
          <label key={value}><input type="radio" name="availability-option" value={value}
            checked={option === value} onChange={() => { setOption(value); setSuccess(false); }} />{text}</label>)}
        {option === "custom" ? <label className="activity-planning-hours">Working hours
          <input aria-describedby="activity-planning-hours-help" inputMode="decimal" min="0" max="8" step="0.01"
            type="number" value={hours} onChange={(event) => { setHours(event.target.value); setSuccess(false); }} />
          <small id="activity-planning-hours-help">0–8 hours. 2 hours = ¼ day.</small>
          {!validHours ? <small role="alert">Enter 0–8 hours with up to two decimals.</small> : null}
        </label> : null}
      </fieldset> : null}
      {!ready ? <p role="status">Calendar unavailable while saved dates are checked.
        <button className="activity-secondary-button" disabled={pending} onClick={onRefresh} type="button">Retry calendar</button></p> :
        <fieldset className="activity-planning-dates" disabled={locked || !canWrite}>
          <legend>{mode === "working-days" ? "Weekends and agency holidays" : "Dates"}</legend>
          <div className="activity-planning-dates__grid">
            {shownDays.map((day) => {
              const unavailable = !day.eligible || (mode === "working-days" ? day.selected || !day.nonWorking : day.nonWorking && !day.selected);
              return <label key={day.dateKey} className={unavailable ? "activity-planning-date activity-planning-date--unavailable" : "activity-planning-date"}>
                <input type="checkbox" value={day.dateKey} checked={selected.includes(day.dateKey)} disabled={unavailable && !selected.includes(day.dateKey)}
                  onChange={(event) => { setSelected((current) => event.target.checked ? [...current, day.dateKey].sort()
                    : current.filter((date) => date !== day.dateKey)); setSuccess(false); }} />
                <span><strong>{day.label}</strong><small>{!day.eligible ? "Read only" : mode === "working-days" && !day.nonWorking ? "No longer a non-working date"
                  : mode === "working-days" && day.selected ? "Added"
                  : mode === "availability" && day.nonWorking && !day.selected ? "Add weekend day first"
                  : mode === "availability" && day.declared ? `${day.hours === 0 ? "OOO" : `${day.hours} working hours`}`
                  : day.holiday ?? (day.future ? "Planned date" : "")}</small></span>
              </label>;
            })}
          </div>
          {!shownDays.length ? <p>No weekend or holiday dates in this month.</p> : null}
        </fieldset>}
      {mode === "availability" && days.some((day) => day.nonWorking && !day.selected) ?
        <button className="activity-secondary-button" disabled={locked} onClick={() => onSwitchMode("working-days")} type="button">Add weekend day first</button> : null}
      {selectedDays.length && mode === "availability" ? <p className="activity-planning-review">
        {selectedDays.length} date{selectedDays.length === 1 ? "" : "s"} → {workingHours} working hours each.
        {selectedDays.filter((day) => day.declared && day.hours !== workingHours).map((day) =>
          <span key={day.dateKey}>{day.label}: {day.hours} → {workingHours} hours.</span>)}
      </p> : null}
      {error ? <p className="activity-planning-error" role="alert">{error}</p> : null}
      {success ? <p className="activity-planning-success" role="status">{mode === "working-days" ? "Added to calendar." : "Availability saved."}</p> : null}
      <div className="activity-detail-modal__actions">
        <button className="activity-secondary-button" disabled={pending} onClick={close} type="button">{success || uncertain ? "Close" : "Cancel"}</button>
        <button className="august-button august-button--primary" disabled={!ready || !canWrite || pending || !selected.length || !selectedEligible || !validHours}
          onClick={() => void save()} type="button">{pending ? "Saving…" : uncertain ? "Retry same request"
            : mode === "working-days" ? "Add to calendar" : "Save availability"}</button>
      </div>
    </section>
  </div>, document.body);
}
