"use client";

import type { PersonGoalsSaveInput } from "../server/agency-setup/domain";
import type { PersonGoalsSaveState } from "../server/agency-setup/person-goals-save";
import { editableMonth, nextMonth, performancePositionsVersion, selectDated } from "../server/agency-setup/performance-domain";
import type { SetupPerformance } from "./performance-api";
import { formatAgencyMonth } from "./month-label";
import styles from "./agency-setup.module.css";

export type PersonGoalsDraft = {
  userId: string;
  saved: PersonGoalsSaveState;
  positionId: string;
  monthlyItems: string;
  monthlyMonth: string;
  monthlyEdited: boolean;
};
export function savedPersonGoals(data: SetupPerformance, repId?: string): PersonGoalsSaveState {
  return { repId: repId ?? "", agencyMonth: data.calendar.month, positions: data.positions,
    assignment: repId ? data.assignments[repId] ?? null : null, individual: repId ? data.repGoals[repId] ?? null : null };
}
export function monthlyValue(saved: PersonGoalsSaveState, month: string) {
  const value = selectDated(saved.individual?.history ?? [], month)?.monthlyItems;
  return value == null ? "" : String(value);
}
export function newPersonGoalsDraft(userId: string, saved: PersonGoalsSaveState): PersonGoalsDraft {
  return { userId, saved, positionId: selectDated(saved.assignment?.history ?? [], saved.agencyMonth) ?? "",
    monthlyMonth: saved.agencyMonth, monthlyItems: monthlyValue(saved, saved.agencyMonth), monthlyEdited: false };
}
export function personGoalsInput(draft: PersonGoalsDraft | null): PersonGoalsSaveInput | undefined {
  if (!draft) return;
  const positionChanged = draft.positionId !== (selectDated(draft.saved.assignment?.history ?? [], draft.saved.agencyMonth) ?? "");
  const monthlyChanged = draft.monthlyItems !== monthlyValue(draft.saved, draft.monthlyMonth) ||
    (draft.monthlyEdited && draft.monthlyItems.trim() !== "" && !draft.saved.individual?.history.some((entry) => entry.effectiveMonth === draft.monthlyMonth));
  if (!positionChanged && !monthlyChanged) return;
  return { agencyMonth: draft.saved.agencyMonth, expectedAssignmentVersion: draft.saved.assignment?.version ?? 0,
    expectedGoalVersion: draft.saved.individual?.version ?? 0, expectedPositionsVersion: performancePositionsVersion(draft.saved.positions),
    ...(positionChanged ? { position: { positionId: draft.positionId || null } } : {}),
    ...(monthlyChanged ? { monthly: { effectiveMonth: draft.monthlyMonth, monthlyItems: draft.monthlyItems.trim() === "" ? null : Number(draft.monthlyItems) } } : {}) };
}
export function personGoalsChanged(saved: PersonGoalsSaveState, latest: PersonGoalsSaveState) {
  return saved.agencyMonth !== latest.agencyMonth || saved.repId !== latest.repId ||
    (saved.assignment?.version ?? 0) !== (latest.assignment?.version ?? 0) ||
    (saved.individual?.version ?? 0) !== (latest.individual?.version ?? 0) ||
    performancePositionsVersion(saved.positions) !== performancePositionsVersion(latest.positions);
}
export function confirmedPersonGoals(submitted: PersonGoalsDraft, current: PersonGoalsDraft, saved: PersonGoalsSaveState): PersonGoalsDraft {
  const canonical = newPersonGoalsDraft(submitted.userId, saved);
  const month = current.monthlyMonth;
  return { ...canonical, monthlyMonth: month,
    monthlyEdited: current.monthlyItems !== submitted.monthlyItems || month !== submitted.monthlyMonth ? current.monthlyEdited : false,
    positionId: current.positionId !== submitted.positionId ? current.positionId : canonical.positionId,
    monthlyItems: current.monthlyItems !== submitted.monthlyItems || month !== submitted.monthlyMonth
      ? current.monthlyItems : monthlyValue(saved, month) };
}

export function PersonGoalsDraftEditor({ draft, latest, disabled, eligible, onChange }: {
  draft: PersonGoalsDraft; latest: PersonGoalsSaveState; disabled: boolean; eligible: boolean;
  onChange: (value: PersonGoalsDraft) => void;
}) {
  const dirty = Boolean(personGoalsInput(draft));
  const conflict = dirty && personGoalsChanged(draft.saved, latest);
  const selectedPosition = draft.saved.positions.find((position) => position.id === draft.positionId);
  const defaults = selectedPosition && selectDated(selectedPosition.history, draft.saved.agencyMonth);
  const scheduled = draft.saved.assignment?.history.find((entry) => entry.effectiveMonth > draft.saved.agencyMonth);
  function selectMonth(month: string) {
    const edited = draft.monthlyItems !== monthlyValue(draft.saved, draft.monthlyMonth);
    onChange({ ...draft, monthlyMonth: month, monthlyItems: edited ? draft.monthlyItems : monthlyValue(draft.saved, month) });
  }
  return <section className={styles.editorSection} aria-label="Position and goals">
    {conflict ? <div className={styles.conflictPanel} role="alert">
      <strong>Goals changed elsewhere</strong><p>Review the saved position and goal before saving your edits.</p>
      <p>Position: {latest.positions.find((position) => position.id === selectDated(latest.assignment?.history ?? [], latest.agencyMonth))?.name ?? "None"} · Allstate Items: {monthlyValue(latest, draft.monthlyMonth) || "Position default"}</p>
      <div className={styles.dialogActions}>
        <button type="button" className={styles.secondaryButton} disabled={disabled} onClick={() => onChange(newPersonGoalsDraft(draft.userId, latest))}>Use latest goals</button>
        <button type="button" className={styles.primaryButton} disabled={disabled} onClick={() => onChange({ ...draft, saved: latest })}>Keep my edits to review</button>
      </div>
    </div> : null}
    {!eligible && dirty ? <p className={styles.saveError} role="alert">Keep Rep participation and access enabled, or discard the goal changes before saving.</p> : null}
    <fieldset className={styles.goalFieldset} disabled={disabled || conflict || !eligible}>
      <label className={styles.field}><span>Position</span>
        <select aria-label="Position" value={draft.positionId} onChange={(event) => onChange({ ...draft, positionId: event.target.value })}>
          <option value="">Select a position</option>
          {draft.saved.positions.map((position) => <option key={position.id} value={position.id}>{position.name}</option>)}
        </select>
      </label>
      {scheduled ? <p className={styles.goalHint}>A saved position change starts {formatAgencyMonth(scheduled.effectiveMonth)}.</p> : null}
      {defaults ? <div className={styles.positionGoals} aria-label="Position goals">
        <div><strong>{defaults.monthlyItems}</strong><span>Allstate Items / month</span></div>
        <div><strong>{defaults.daily.calls}</strong><span>Calls / day</span></div>
        <div><strong>{defaults.daily.policyQuotes}</strong><span>Quotes / day</span></div>
        <div><strong>{defaults.daily.soldPolicies}</strong><span>Policies / day</span></div>
        <div><strong>{defaults.daily.talkMinutes}</strong><span>Talk minutes / day</span></div>
      </div> : null}
      <div className={styles.goalOverride}>
        <label className={styles.field}><span>Individual Allstate Items goal</span>
          <input type="number" min="0" max="1000000" step="1" placeholder="Use position goal"
            value={draft.monthlyItems} onChange={(event) => onChange({ ...draft, monthlyItems: event.target.value, monthlyEdited: true })} />
        </label>
        <label className={styles.field}><span>Apply goal</span><select value={draft.monthlyMonth} onChange={(event) => selectMonth(event.target.value)}>
          {!editableMonth(draft.monthlyMonth, latest.agencyMonth) ? <option value={draft.monthlyMonth}>Earlier draft ({formatAgencyMonth(draft.monthlyMonth)})</option> : null}
          <option value={latest.agencyMonth}>This month</option><option value={nextMonth(latest.agencyMonth)}>Next month</option>
        </select></label>
      </div>
      <p className={styles.goalHint}>Leave blank to use the position goal.</p>
    </fieldset>
  </section>;
}
