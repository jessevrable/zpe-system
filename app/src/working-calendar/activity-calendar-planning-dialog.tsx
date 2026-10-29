"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { validWorkingHours } from "./client-state";
import { calendarPlanningDays } from "./planning-days";
import type { WorkingCalendarSnapshot } from "./types";

export type CalendarPlanningMode = "availability" | "working-days";
export type AvailabilityChoice = "ooo" | "half" | "custom" | "full";

/** A blank partial day is an unfinished draft, never an implicit zero-hour day. */
export function availabilityChoiceHours(option: AvailabilityChoice, hours: string, canRestore: boolean): number | null {
  if (option === "ooo") return 0;
  if (option === "half") return 4;
  if (option === "full") return canRestore ? 8 : null;
  return /^\d+(?:\.\d{1,2})?$/.test(hours) && validWorkingHours(Number(hours)) ? Number(hours) : null;
}

export function AvailabilityChoiceFields({ option, hours, canRestore, locked, onOption, onHours }: {
  option: AvailabilityChoice;
  hours: string;
  canRestore: boolean;
  locked: boolean;
  onOption: (option: AvailabilityChoice) => void;
  onHours: (hours: string) => void;
}) {
  const validHours = availabilityChoiceHours(option, hours, canRestore) !== null;
  return <fieldset className="activity-planning-options" disabled={locked}>
    <legend>Working hours</legend>
    {([["ooo", "Out all day"], ["half", "Half day"], ["custom", "Partial day"]] as const).map(([value, text]) =>
      <label key={value}><input type="radio" name="availability-option" value={value}
        checked={option === value} onChange={() => onOption(value)} />{text}</label>)}
    {option === "custom" ? <label className="activity-planning-hours">Working hours
      <input aria-describedby="activity-planning-hours-help" inputMode="decimal" min="0" max="8" step="0.01"
        type="number" value={hours} onChange={(event) => onHours(event.target.value)} />
      <small id="activity-planning-hours-help">0-8 hours. A full day is 8 hours.</small>
      {hours !== "" && !validHours ? <small role="alert">Enter 0-8 hours with up to two decimals.</small> : null}
    </label> : null}
    {canRestore ? <button type="button" className="activity-secondary-button" aria-pressed={option === "full"}
      onClick={() => onOption("full")}>Restore full day</button> : null}
  </fieldset>;
}

export function ActivityCalendarPlanningDialog({ mode, snapshot, ready, canWrite, pending, error, errorReason, suspended = false,
  initialDates = [], activityBlockedDates = [], savedActivityDates = [], selectedAdminTarget = false,
  onClose, onSwitchMode, onRefresh, onAddWorkingDates, onSetAvailability }: {
  mode: CalendarPlanningMode;
  snapshot?: WorkingCalendarSnapshot;
  ready: boolean;
  canWrite: boolean;
  pending: boolean;
  error: string | null;
  errorReason: string | null;
  suspended?: boolean;
  initialDates?: readonly string[];
  activityBlockedDates?: readonly string[];
  savedActivityDates?: readonly string[];
  selectedAdminTarget?: boolean;
  onClose: () => void;
  onSwitchMode: (mode: CalendarPlanningMode) => void;
  onRefresh: () => void;
  onAddWorkingDates: (dates: readonly string[]) => Promise<boolean>;
  onSetAvailability: (dates: readonly string[], hours: number) => Promise<boolean>;
}) {
  const panel = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string[]>(() => [...initialDates]);
  const [option, setOption] = useState<AvailabilityChoice>("ooo");
  const [hours, setHours] = useState("");
  const [success, setSuccess] = useState(false);
  const days = useMemo(() => snapshot ? calendarPlanningDays(snapshot, { selectedAdminTarget }) : [], [snapshot, selectedAdminTarget]);
  const shownDays = mode === "working-days" ? days.filter((day) => day.nonWorking || selected.includes(day.dateKey)) : days;
  const uncertain = errorReason === "UNCONFIRMED";
  const locked = pending || uncertain;
  const selectedDays = days.filter((day) => selected.includes(day.dateKey));
  // Keep an explicitly chosen restoration retryable if a refresh observes its uncertain save.
  const canRestore = option === "full" || selectedDays.some((day) => day.declared && day.hours < 8);
  const workingHours = availabilityChoiceHours(option, hours, canRestore);
  const validHours = workingHours !== null;
  const selectedActivityBlocked = mode === "availability" && workingHours === 0 && selected.some((date) => activityBlockedDates.includes(date));
  const selectedSavedWork = mode === "availability" && workingHours === 0 && selected.some((date) => savedActivityDates.includes(date));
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
    if (!ready || !canWrite || pending || selectedActivityBlocked || !selected.length || !selectedEligible || workingHours === null) return;
    const confirmed = mode === "working-days" ? await onAddWorkingDates(selected) : await onSetAvailability(selected, workingHours);
    if (confirmed) { setSelected([]); setOption("ooo"); setHours(""); setSuccess(true); }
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
      {mode === "availability" ? <AvailabilityChoiceFields option={option} hours={hours} canRestore={canRestore} locked={locked}
        onOption={(value) => { setOption(value); setSuccess(false); }}
        onHours={(value) => { setHours(value); setSuccess(false); }} /> : null}
      {!ready ? <p role="status">Calendar unavailable while saved dates are checked.
        <button className="activity-secondary-button" disabled={pending} onClick={onRefresh} type="button">Retry calendar</button></p> :
        <fieldset className="activity-planning-dates" disabled={locked || !canWrite}>
          <legend>{mode === "working-days" ? "Weekends and agency holidays" : "Dates"}</legend>
          <div className="activity-planning-dates__grid">
            {shownDays.map((day) => {
              const unavailable = !day.eligible || (mode === "working-days" ? day.selected || !day.nonWorking : day.nonWorking && !day.selected);
              return <label key={day.dateKey} className={unavailable ? "activity-planning-date activity-planning-date--unavailable" : "activity-planning-date"}>
                <input type="checkbox" value={day.dateKey} checked={selected.includes(day.dateKey)} disabled={unavailable && !selected.includes(day.dateKey)}
                  onChange={(event) => { const next = event.target.checked ? [...selected, day.dateKey].sort()
                    : selected.filter((date) => date !== day.dateKey);
                    setSelected(next);
                    if (option === "full" && !days.some((item) => next.includes(item.dateKey) && item.declared && item.hours < 8)) setOption("ooo");
                    setSuccess(false); }} />
                <span><strong>{day.label}</strong><small>{!day.eligible ? "Read only" : mode === "working-days" && !day.nonWorking ? "No longer a non-working date"
                  : mode === "working-days" && day.selected ? "Added"
                  : mode === "availability" && day.nonWorking && !day.selected ? "Not scheduled"
                  : mode === "availability" && day.declared ? `${day.hours === 0 ? "OOO" : `${day.hours} working hours`}`
                  : day.holiday ?? (day.future ? "Planned date" : "")}</small></span>
              </label>;
            })}
          </div>
          {!shownDays.length ? <p>No weekend or holiday dates in this month.</p> : null}
        </fieldset>}
      {mode === "availability" && days.some((day) => day.nonWorking && !day.selected) ?
        <details><summary>Working a weekend or holiday?</summary>
          <button className="activity-secondary-button" disabled={locked} onClick={() => onSwitchMode("working-days")} type="button">Add weekend day</button>
        </details> : null}
      {selectedDays.length && mode === "availability" ? <p className="activity-planning-review">
        {selectedDays.length} date{selectedDays.length === 1 ? "" : "s"}{workingHours === null ? ": enter working hours." : `: ${workingHours} working hours each.`}
        {workingHours === null ? null : selectedDays.filter((day) => day.declared && day.hours !== workingHours).map((day) =>
          <span key={day.dateKey}>{day.label}: {day.hours} to {workingHours} hours.</span>)}
      </p> : null}
      {selectedActivityBlocked ? <p role="alert">Resolve pending Activity for the selected dates before changing availability. Saved work and drafts are retained.</p> : null}
      {selectedSavedWork ? <p className="activity-planning-review">Saved Activity stays in totals. Editing will be locked.</p> : null}
      {error ? <p className="activity-planning-error" role="alert">{error}</p> : null}
      {success ? <p className="activity-planning-success" role="status">{mode === "working-days" ? "Added to calendar." : "Availability saved."}</p> : null}
      <div className="activity-detail-modal__actions">
        <button className="activity-secondary-button" disabled={pending} onClick={close} type="button">{success || uncertain ? "Close" : "Cancel"}</button>
        <button className="august-button august-button--primary" disabled={!ready || !canWrite || pending || selectedActivityBlocked || !selected.length || !selectedEligible || !validHours}
          onClick={() => void save()} type="button">{pending ? "Saving…" : uncertain ? "Retry same request"
            : mode === "working-days" ? "Add to calendar" : workingHours === 0 ? "Mark OOO" : "Save availability"}</button>
      </div>
    </section>
  </div>, document.body);
}
