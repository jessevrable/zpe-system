"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  currentRep,
  currentRepMapping,
  currentUser,
  getRoleByKey,
  getTeamForRep,
} from "../mvp-setup";
import { useActivityDogfoodState } from "./activity-session-state";
import {
  ACTIVITY_DOGFOOD_BOUNDARY,
  ACTIVITY_SELF_EDIT_WINDOW_LABEL,
  HOUSEHOLD_DETAIL_THRESHOLD,
  type ActivityDogfoodRow,
  type ActivityEntryFormValues,
  type ActivityFieldKey,
  type ActivityNumericFieldKey,
  type ParsedActivityEntry,
} from "./types";
import {
  activityMetricFields,
  activityRowToFormValues,
  createInitialActivityFormValues,
  getFieldIssueMap,
  getTodayDateValue,
  isActivityDateInsideSelfEditWindow,
  parseDateInput,
  shouldRequireHouseholdDetail,
  validateActivityEntryForm,
} from "./validation";

type SaveMessage = {
  tone: "safe" | "warning";
  text: string;
};

const requiredMarker = "Required";

function createActivityRowId(repId: string, date: string): string {
  return `dogfood-activity-${repId}-${date}-${Date.now()}`;
}

function formatDateLabel(dateValue: string): string {
  const parsed = parseDateInput(dateValue);

  if (!parsed) {
    return dateValue || "Unavailable";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

function formatTimestamp(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatWhole(value: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
}

function buildDogfoodRow(
  parsed: ParsedActivityEntry,
  existingRow: ActivityDogfoodRow | undefined,
): ActivityDogfoodRow {
  const now = new Date().toISOString();

  if (!currentRep) {
    throw new Error("Cannot create Activity dogfood row without current rep context.");
  }

  return {
    id: existingRow?.id ?? createActivityRowId(currentRep.id, parsed.date),
    date: parsed.date,
    actorUserId: currentUser.id,
    actorName: currentUser.displayName,
    affectedRepId: currentRep.id,
    affectedRepName: currentRep.displayName,
    values: parsed.values,
    householdDetail: parsed.householdDetail,
    status: "DOGFOOD_SESSION_ENTRY",
    capturedAt: existingRow?.capturedAt ?? now,
    updatedAt: now,
    editCount: existingRow ? existingRow.editCount + 1 : 0,
    boundary: ACTIVITY_DOGFOOD_BOUNDARY,
    storageMode: "SESSION_MEMORY_ONLY",
    productionPersistence: false,
    officialActivityState: false,
    sharedVisibleActivityState: false,
    feedsPersonalRepStats: true,
    feedsOfficialStats: false,
    feedsLeaderboard: false,
    feedsCompetitionStandings: false,
    feedsReportsOrExports: false,
    feedsCompensation: false,
  };
}

function issueForField(
  field: ActivityFieldKey,
  issueMap: Partial<Record<ActivityFieldKey, string>>,
): string | undefined {
  return issueMap[field];
}

function ActivityMetricInput({
  fieldKey,
  issue,
  onFieldChange,
  value,
}: {
  fieldKey: ActivityNumericFieldKey;
  issue?: string;
  onFieldChange: (field: ActivityFieldKey, value: string) => void;
  value: string;
}) {
  const field = activityMetricFields.find((candidate) => candidate.key === fieldKey);

  if (!field) {
    return null;
  }

  const issueId = `${field.key}-issue`;

  return (
    <label className="activity-form-field" htmlFor={field.key}>
      <span>
        {field.label}
        <em>{requiredMarker}</em>
      </span>
      <input
        aria-describedby={issue ? issueId : undefined}
        aria-invalid={issue ? "true" : undefined}
        id={field.key}
        inputMode={field.inputMode}
        min="0"
        name={field.key}
        onChange={(event) => onFieldChange(field.key, event.target.value)}
        placeholder={field.kind === "currency" ? "0.00" : "0"}
        step={field.step}
        type="number"
        value={value}
      />
      {issue ? (
        <small className="activity-field-error" id={issueId}>
          {issue}
        </small>
      ) : null}
    </label>
  );
}

function TodayRowPanel({ row }: { row: ActivityDogfoodRow | undefined }) {
  if (!row) {
    return (
      <article className="activity-today-panel activity-today-panel--empty">
        <div>
          <span className="activity-status-pill activity-status-pill--warning">
            No entry yet
          </span>
          <h3>Today needs a dogfood Activity row</h3>
        </div>
        <p>
          Missing is not treated as zero. Enter explicit values, including 0 where no
          activity occurred, before staging a session-only row.
        </p>
      </article>
    );
  }

  return (
    <article className="activity-today-panel">
      <div className="activity-row-heading">
        <div>
          <span className="activity-status-pill activity-status-pill--safe">
            Dogfood/session row
          </span>
          <h3>Today&apos;s row is staged locally</h3>
        </div>
        <strong>{formatDateLabel(row.date)}</strong>
      </div>
      <div className="activity-compact-metrics">
        <span>Calls {formatWhole(row.values.calls)}</span>
        <span>Talk {formatWhole(row.values.talkTimeMinutes)} min</span>
        <span>Quotes {formatWhole(row.values.policyQuotes)}</span>
        <span>SAI {formatWhole(row.values.soldAllstateItems)}</span>
      </div>
      <p>
        Captured in session memory only at {formatTimestamp(row.updatedAt)}. This row is
        available to personal Rep Stats only and is not connected to official
        persistence or shared output.
      </p>
    </article>
  );
}

function ActivityRowStatusLabels({ row }: { row: ActivityDogfoodRow }) {
  const editable = isActivityDateInsideSelfEditWindow(row.date);
  const hasHouseholdDetailRequirement =
    row.values.totalHouseholdsSold >= HOUSEHOLD_DETAIL_THRESHOLD;

  return (
    <div className="activity-status-cluster" aria-label="Row status">
      <span className="activity-status-pill activity-status-pill--safe">
        Dogfood/local entry
      </span>
      <span className="activity-status-pill">Not official shared output</span>
      <span className="activity-status-pill activity-status-pill--safe">
        Personal Stats only
      </span>
      <span className="activity-status-pill">No official persistence</span>
      {editable ? (
        <span className="activity-status-pill activity-status-pill--safe">
          Inside self-edit window
        </span>
      ) : (
        <span className="activity-status-pill activity-status-pill--blocked">
          Outside editable window
        </span>
      )}
      {hasHouseholdDetailRequirement ? (
        <span className="activity-status-pill activity-status-pill--warning">
          Household Detail present
        </span>
      ) : null}
    </div>
  );
}

function RecentRowsTable({
  onEdit,
  rows,
}: {
  onEdit: (row: ActivityDogfoodRow) => void;
  rows: readonly ActivityDogfoodRow[];
}) {
  if (rows.length === 0) {
    return (
      <div className="activity-empty-state">
        <span className="activity-status-pill activity-status-pill--warning">
          No recent dogfood rows
        </span>
        <p>
          Session-only rows will appear here after valid entries are staged. Reloading
          the browser or resetting the session clears them.
        </p>
      </div>
    );
  }

  return (
    <div className="activity-table-wrap">
      <table className="activity-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Core activity</th>
            <th>Households</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const editable = isActivityDateInsideSelfEditWindow(row.date);

            return (
              <tr key={row.id}>
                <td>
                  <strong>{formatDateLabel(row.date)}</strong>
                  <span>Updated {formatTimestamp(row.updatedAt)}</span>
                </td>
                <td>
                  <span>Calls {formatWhole(row.values.calls)}</span>
                  <span>Talk {formatWhole(row.values.talkTimeMinutes)} min</span>
                  <span>Quotes {formatWhole(row.values.policyQuotes)}</span>
                  <span>SAI {formatWhole(row.values.soldAllstateItems)}</span>
                </td>
                <td>
                  <span>Total {formatWhole(row.values.totalHouseholdsSold)}</span>
                  <span>Bundled {formatWhole(row.values.bundledHouseholds)}</span>
                  <span>
                    Household Detail{" "}
                    {row.householdDetail ? "supplied" : "not required"}
                  </span>
                </td>
                <td>
                  <ActivityRowStatusLabels row={row} />
                </td>
                <td>
                  {editable ? (
                    <button
                      className="activity-row-action"
                      onClick={() => onEdit(row)}
                      type="button"
                    >
                      Edit row
                    </button>
                  ) : (
                    <span className="activity-row-protected">
                      Protected: future admin amendment source required
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function ActivityEntryClient() {
  const todayDate = useMemo(() => getTodayDateValue(), []);
  const [formValues, setFormValues] = useState<ActivityEntryFormValues>(() =>
    createInitialActivityFormValues(todayDate),
  );
  const [editingRowId, setEditingRowId] = useState<string | undefined>();
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [saveMessage, setSaveMessage] = useState<SaveMessage | undefined>();
  const { resetActivityRows, rows, saveActivityRow } = useActivityDogfoodState();
  const currentRepId = currentRep?.id;

  const currentRepRows = useMemo(
    () =>
      currentRepId
        ? rows
            .filter((row) => row.affectedRepId === currentRepId)
            .slice()
            .sort((a, b) => b.date.localeCompare(a.date))
        : [],
    [currentRepId, rows],
  );
  const todayRow = currentRepRows.find((row) => row.date === todayDate);
  const validation = validateActivityEntryForm(formValues);
  const visibleIssues = submitAttempted && !validation.valid ? validation.issues : [];
  const issueMap = getFieldIssueMap(visibleIssues);
  const householdDetailRequired = shouldRequireHouseholdDetail(formValues);
  const team = currentRep ? getTeamForRep(currentRep) : undefined;
  const role = getRoleByKey(currentUser.assignedRoleKey);

  function updateField(field: ActivityFieldKey, value: string) {
    setFormValues((current) => ({
      ...current,
      [field]: value,
    }));
    setSaveMessage(undefined);
  }

  function resetForm() {
    setFormValues(createInitialActivityFormValues(todayDate));
    setEditingRowId(undefined);
    setSubmitAttempted(false);
    setSaveMessage(undefined);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);

    const result = validateActivityEntryForm(formValues);

    if (!result.valid) {
      setSaveMessage({
        tone: "warning",
        text: "Invalid/incomplete entry. The row was not accepted into dogfood session state.",
      });
      return;
    }

    const existingRow = currentRepRows.find(
      (row) => row.id === editingRowId || row.date === result.parsed.date,
    );
    const row = buildDogfoodRow(result.parsed, existingRow);
    saveActivityRow(row);
    setEditingRowId(undefined);
    setSaveMessage({
      tone: "safe",
      text:
        "Dogfood Activity row staged in session memory only. It can feed personal Rep Stats only; it is not official, not shared, and not persisted.",
    });
  }

  function handleEdit(row: ActivityDogfoodRow) {
    setFormValues(activityRowToFormValues(row));
    setEditingRowId(row.id);
    setSubmitAttempted(false);
    setSaveMessage({
      tone: "warning",
      text:
        "Editing a dogfood/session row only. This is not an official correction or admin amendment.",
    });
  }

  function handleResetRows() {
    resetActivityRows();
    resetForm();
    setSaveMessage({
      tone: "warning",
      text: "Session-only dogfood Activity rows were cleared from memory.",
    });
  }

  if (!currentRep || !currentRepMapping) {
    return (
      <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Activity entry engine</p>
          <h2 id="activity-engine-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Activity entry is protected because the shared MVP setup foundation did not
            resolve a current rep mapping.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Activity entry engine</p>
        <h2 id="activity-engine-title">Today&apos;s Activity Row</h2>
        <p className="section-heading__summary">
          Session-only dogfood entry for early product feel. Values are validated before
          local staging, but they are not official activity state.
        </p>
      </div>

      <div className="activity-boundary-callout" role="note">
        <strong>Dogfood boundary</strong>
        <p>{ACTIVITY_DOGFOOD_BOUNDARY}</p>
      </div>

      <div className="activity-context-grid">
        <article>
          <span>Current rep</span>
          <strong>{currentRep.displayName}</strong>
          <p>{team ? team.name : "No team context resolved"}</p>
        </article>
        <article>
          <span>Actor context</span>
          <strong>{currentUser.displayName}</strong>
          <p>
            {role.label} display only; not production auth, permission enforcement, or
            route guard behavior.
          </p>
        </article>
        <article>
          <span>Edit window</span>
          <strong>{ACTIVITY_SELF_EDIT_WINDOW_LABEL}</strong>
          <p>Rows outside this window show protected copy; admin amendment is not implemented.</p>
        </article>
      </div>

      <TodayRowPanel row={todayRow} />

      <form className="activity-form" onSubmit={handleSubmit}>
        <div className="activity-form__heading">
          <div>
            <span className="activity-status-pill activity-status-pill--warning">
              Non-production controls
            </span>
            <h3>{editingRowId ? "Edit dogfood row" : "Enter activity values"}</h3>
          </div>
          <button className="activity-secondary-button" onClick={resetForm} type="button">
            Reset form
          </button>
        </div>

        {visibleIssues.length > 0 ? (
          <div className="activity-validation-summary" role="alert">
            <strong>Invalid/incomplete entry</strong>
            <ul>
              {visibleIssues.map((issue) => (
                <li key={`${issue.field}-${issue.message}`}>{issue.message}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {saveMessage ? (
          <div
            className={`activity-save-message activity-save-message--${saveMessage.tone}`}
            role="status"
          >
            {saveMessage.text}
          </div>
        ) : null}

        <div className="activity-form-grid">
          <label className="activity-form-field" htmlFor="activity-date">
            <span>
              Date
              <em>{requiredMarker}</em>
            </span>
            <input
              aria-describedby={
                issueForField("date", issueMap) ? "activity-date-issue" : undefined
              }
              aria-invalid={issueForField("date", issueMap) ? "true" : undefined}
              id="activity-date"
              name="date"
              onChange={(event) => updateField("date", event.target.value)}
              type="date"
              value={formValues.date}
            />
            {issueForField("date", issueMap) ? (
              <small className="activity-field-error" id="activity-date-issue">
                {issueForField("date", issueMap)}
              </small>
            ) : null}
          </label>

          {activityMetricFields.map((field) => (
            <ActivityMetricInput
              fieldKey={field.key}
              issue={issueForField(field.key, issueMap)}
              key={field.key}
              onFieldChange={updateField}
              value={formValues[field.key]}
            />
          ))}
        </div>

        <div className="activity-household-detail">
          <div>
            <span
              className={
                householdDetailRequired
                  ? "activity-status-pill activity-status-pill--warning"
                  : "activity-status-pill"
              }
            >
              Household Detail
            </span>
            <h3>
              Triggered by Total Households Sold of {HOUSEHOLD_DETAIL_THRESHOLD} or more
            </h3>
            <p>
              Current Total Households Sold value:{" "}
              {formValues.totalHouseholdsSold || "not entered"}. Household Detail is
              separately represented from generic notes.
            </p>
          </div>

          {householdDetailRequired ? (
            <label className="activity-form-field" htmlFor="householdDetail">
              <span>
                Household Detail
                <em>{requiredMarker}</em>
              </span>
              <textarea
                aria-describedby={
                  issueForField("householdDetail", issueMap)
                    ? "householdDetail-issue"
                    : undefined
                }
                aria-invalid={
                  issueForField("householdDetail", issueMap) ? "true" : undefined
                }
                id="householdDetail"
                name="householdDetail"
                onChange={(event) => updateField("householdDetail", event.target.value)}
                placeholder="Household names or equivalent source-defined household detail"
                value={formValues.householdDetail}
              />
              {issueForField("householdDetail", issueMap) ? (
                <small className="activity-field-error" id="householdDetail-issue">
                  {issueForField("householdDetail", issueMap)}
                </small>
              ) : null}
            </label>
          ) : (
            <p className="activity-household-detail__inactive">
              Not required for this row unless Total Households Sold reaches{" "}
              {HOUSEHOLD_DETAIL_THRESHOLD}. Missing detail remains distinct from zero
              household activity.
            </p>
          )}
        </div>

        <div className="activity-form-actions">
          <button className="august-button august-button--primary" type="submit">
            {editingRowId ? "Update dogfood row" : "Stage dogfood row"}
          </button>
          <button
            className="activity-secondary-button"
            onClick={handleResetRows}
            type="button"
          >
            Reset session rows
          </button>
        </div>
      </form>

      <section className="activity-recent" aria-labelledby="activity-recent-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Recent dogfood rows</p>
          <h2 id="activity-recent-title">Session Row Review</h2>
          <p className="section-heading__summary">
            Rows are editable only inside the source-defined self-edit window. Outside
            that window, this MVP shows protected copy and does not implement admin
            amendment or official corrections.
          </p>
        </div>
        <RecentRowsTable onEdit={handleEdit} rows={currentRepRows} />
      </section>
    </section>
  );
}
