"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  currentRep,
  currentRepMapping,
  currentUser,
  getRoleByKey,
  getTeamForRep,
} from "../mvp-setup";
import {
  officialActivityRowToFormValues,
  useActivityRepository,
  type ActivityRepositoryWriteResult,
} from "./activity-repository";
import { useActivityDogfoodState } from "./activity-session-state";
import {
  APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY,
  ACTIVITY_DOGFOOD_BOUNDARY,
  ACTIVITY_SELF_EDIT_WINDOW_LABEL,
  HOUSEHOLD_DETAIL_THRESHOLD,
  type ActivityDogfoodRow,
  type ActivityEntryFormValues,
  type ActivityFieldKey,
  type ActivityNumericFieldKey,
  type ActivityOfficialRow,
  type ActivityTraceEntry,
} from "./types";
import {
  activityMetricFields,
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

function issueForField(
  field: ActivityFieldKey,
  issueMap: Partial<Record<ActivityFieldKey, string>>,
): string | undefined {
  return issueMap[field];
}

function ProtectedStatePanel() {
  return (
    <div className="activity-protected-state-grid">
      <article>
        <span>Invalid rows</span>
        <p>Rows with missing or invalid values stay out of the preview.</p>
      </article>
      <article>
        <span>Unresolved identity</span>
        <p>Actor, owner rep, and self-entry mapping must resolve before acceptance.</p>
      </article>
      <article>
        <span>Outside window</span>
        <p>Rows outside {ACTIVITY_SELF_EDIT_WINDOW_LABEL} cannot be overwritten here.</p>
      </article>
      <article>
        <span>Preview storage</span>
        <p>Saved rows stay in this browser session.</p>
      </article>
      <article>
        <span>Older session rows</span>
        <p>Earlier session-only rows stay separate from the saved preview list.</p>
      </article>
      <article>
        <span>Downstream</span>
        <p>Leaderboard, Competition, and Operating Overview do not consume these rows.</p>
      </article>
    </div>
  );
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

function TodayRowPanel({ row }: { row: ActivityOfficialRow | undefined }) {
  if (!row) {
    return (
      <article className="activity-today-panel activity-today-panel--empty">
        <div>
          <span className="activity-status-pill activity-status-pill--warning">
            No accepted row
          </span>
          <h3>Today needs an Activity row</h3>
        </div>
        <p>
          Missing is not treated as zero. Enter explicit values, including 0 where no
          activity occurred, before saving this preview row.
        </p>
      </article>
    );
  }

  return (
    <article className="activity-today-panel">
      <div className="activity-row-heading">
        <div>
          <span className="activity-status-pill activity-status-pill--safe">
            Saved for this session
          </span>
          <h3>Today&apos;s row is ready for review</h3>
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
        Saved in this browser session at {formatTimestamp(row.updatedAt)}. It can help
        personalize Home and Rep Stats in the preview, but it is not shared or used for
        Leaderboard.
      </p>
    </article>
  );
}

function ActivityRowStatusLabels({ row }: { row: ActivityOfficialRow }) {
  return (
    <div className="activity-status-cluster" aria-label="Row status">
      <span className="activity-status-pill activity-status-pill--safe">
        {row.status === "APP_LOCAL_OFFICIAL_UPDATED" ? "Updated" : "Saved"}
      </span>
      <span className="activity-status-pill">Browser session</span>
      <span className="activity-status-pill">Personal preview</span>
      <span className="activity-status-pill">Not shared</span>
      <span className="activity-status-pill">Actor/owner resolved</span>
      <span className="activity-status-pill activity-status-pill--safe">
        Inside self-edit window
      </span>
    </div>
  );
}

function RecentRowsTable({
  onEdit,
  rows,
}: {
  onEdit: (row: ActivityOfficialRow) => void;
  rows: readonly ActivityOfficialRow[];
}) {
  if (rows.length === 0) {
    return (
      <div className="activity-empty-state">
        <span className="activity-status-pill activity-status-pill--warning">
          No recent rows
        </span>
        <p>
          Saved preview rows will appear here after valid entries are added. Reloading
          the browser or clearing rows removes them.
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
            <th>Actor / owner</th>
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
                  <span>Edit count {row.editCount}</span>
                </td>
                <td>
                  <span>Actor {row.actingUser.displayName}</span>
                  <span>Owner {row.activityOwnerRep.displayName}</span>
                  <span>{row.userRepMappingStatus}</span>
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
                      Amendment review needed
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

function TracePanel({ trace }: { trace: readonly ActivityTraceEntry[] }) {
  if (trace.length === 0) {
    return (
      <div className="activity-empty-state">
        <span className="activity-status-pill activity-status-pill--warning">
          No save attempts yet
        </span>
        <p>Create or update attempts will appear here for review.</p>
      </div>
    );
  }

  return (
    <div className="activity-trace-list">
      {trace.slice(0, 8).map((entry) => (
        <article key={entry.id}>
          <div className="activity-row-heading">
            <div>
              <span
                className={
                  entry.validationResult === "ACCEPTED"
                    ? "activity-status-pill activity-status-pill--safe"
                    : "activity-status-pill activity-status-pill--blocked"
                }
              >
                {entry.validationResult}
              </span>
              <h3>{entry.actionType} attempt</h3>
            </div>
            <strong>{formatTimestamp(entry.timestamp)}</strong>
          </div>
          <dl className="august-detail-list">
            <div>
              <dt>Actor</dt>
              <dd>{entry.actor?.displayName ?? "Unresolved"}</dd>
            </div>
            <div>
              <dt>Owner rep</dt>
              <dd>{entry.ownerRep?.displayName ?? "Unresolved"}</dd>
            </div>
            <div>
              <dt>Row date</dt>
              <dd>{entry.rowDate ? formatDateLabel(entry.rowDate) : "Unavailable"}</dd>
            </div>
            <div>
              <dt>Transition</dt>
              <dd>
                {entry.statusTransition
                  ? `${entry.statusTransition.from} -> ${entry.statusTransition.to}`
                  : "No transition"}
              </dd>
            </div>
            <div>
              <dt>Summary</dt>
              <dd>{entry.newValueSummary ?? "Rejected before value summary."}</dd>
            </div>
          </dl>
          {entry.validationMessages.length > 0 ? (
            <ul className="activity-trace-messages">
              {entry.validationMessages.map((message) => (
                <li key={`${entry.id}-${message}`}>{message}</li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}

function DogfoodRowsPanel({ rows }: { rows: readonly ActivityDogfoodRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="activity-empty-state">
        <span className="activity-status-pill">No older session rows</span>
        <p>
          Earlier session-only rows remain separate from the saved preview list.
        </p>
      </div>
    );
  }

  return (
    <div className="activity-trace-list">
      {rows.map((row) => (
        <article key={row.id}>
          <span className="activity-status-pill activity-status-pill--warning">
            Separate session row
          </span>
          <h3>{formatDateLabel(row.date)}</h3>
          <p>
            {row.affectedRepName}: calls {formatWhole(row.values.calls)}, talk{" "}
            {formatWhole(row.values.talkTimeMinutes)} min, SAI{" "}
            {formatWhole(row.values.soldAllstateItems)}. This row remains separate from
            the saved preview list.
          </p>
        </article>
      ))}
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
  const { rows: dogfoodRows } = useActivityDogfoodState();
  const {
    boundary,
    createActivityRow,
    listActivityRowsForRep,
    listActivityTrace,
    updateActivityRow,
  } = useActivityRepository();
  const currentRepId = currentRep?.id;
  const currentRepRows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const currentDogfoodRows = useMemo(
    () =>
      currentRepId
        ? dogfoodRows.filter((row) => row.affectedRepId === currentRepId)
        : [],
    [currentRepId, dogfoodRows],
  );
  const repositoryTrace = listActivityTrace();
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

  function applyRepositoryResult(result: ActivityRepositoryWriteResult) {
    if (!result.ok) {
      setSaveMessage({
        tone: "warning",
        text: "This row needs a little more information before it can be saved.",
      });
      return;
    }

    setEditingRowId(undefined);
    setSaveMessage({
      tone: "safe",
      text:
        "Activity row saved for this browser session. It can personalize Home and Rep Stats in the preview, but it is not shared or used for Leaderboard.",
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);

    const input = {
      actor: currentUser,
      formValues,
      mapping: currentRepMapping,
      ownerRep: currentRep,
    };

    const result = editingRowId
      ? updateActivityRow(editingRowId, input)
      : createActivityRow(input);

    applyRepositoryResult(result);
  }

  function handleEdit(row: ActivityOfficialRow) {
    setFormValues(officialActivityRowToFormValues(row));
    setEditingRowId(row.id);
    setSubmitAttempted(false);
    setSaveMessage({
      tone: "warning",
      text:
        "Editing this preview row only. Older locked rows still need amendment review.",
    });
  }

  if (!currentRep || !currentRepMapping) {
    return (
      <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Activity entry</p>
          <h2 id="activity-engine-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Activity entry needs a current rep before rows can be shown.
          </p>
        </div>
        <div className="activity-boundary-callout" role="note">
          <strong>Preview note</strong>
          <p>{APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Daily entry</p>
        <h2 id="activity-engine-title">Today&apos;s Activity Row</h2>
        <p className="section-heading__summary">
          Enter today&apos;s activity once, review recent rows, and keep Household Detail
          visible when it is required. Preview rows stay in this browser session.
        </p>
      </div>

      <div className="activity-boundary-callout activity-product-note" role="note">
        <strong>Preview note</strong>
        <p>{boundary}</p>
      </div>

      <div className="activity-context-grid">
        <article>
          <span>Activity owner rep</span>
          <strong>{currentRep.displayName}</strong>
          <p>{team ? team.name : "No team context resolved"}</p>
        </article>
        <article>
          <span>Acting user</span>
          <strong>{currentUser.displayName}</strong>
          <p>{role.label} view. Acting user and affected rep stay separate.</p>
        </article>
        <article>
          <span>Edit window</span>
          <strong>{ACTIVITY_SELF_EDIT_WINDOW_LABEL}</strong>
          <p>Rows outside this window are marked for amendment review.</p>
        </article>
      </div>

      <ProtectedStatePanel />

      <TodayRowPanel row={todayRow} />

      <form className="activity-form" onSubmit={handleSubmit}>
        <div className="activity-form__heading">
          <div>
            <span className="activity-status-pill activity-status-pill--safe">
              Preview entry
            </span>
            <h3>{editingRowId ? "Edit Activity row" : "Enter activity values"}</h3>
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
                placeholder="Household names or equivalent detail"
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
            {editingRowId ? "Update row" : "Save row"}
          </button>
          <button className="activity-secondary-button" onClick={resetForm} type="button">
            Reset form
          </button>
        </div>
      </form>

      <section className="activity-recent" aria-labelledby="activity-recent-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Recent rows</p>
          <h2 id="activity-recent-title">Activity Row Review</h2>
          <p className="section-heading__summary">
            Rows are editable inside the activity edit window. Older rows remain visible
            and are marked for amendment review.
          </p>
        </div>
        <RecentRowsTable onEdit={handleEdit} rows={currentRepRows} />
      </section>

      <section className="activity-recent" aria-labelledby="activity-trace-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Save history</p>
          <h2 id="activity-trace-title">Activity Save Review</h2>
          <p className="section-heading__summary">
            Recent save attempts show what changed and whether the row was accepted.
          </p>
        </div>
        <TracePanel trace={repositoryTrace} />
      </section>

      <section className="activity-recent" aria-labelledby="activity-dogfood-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Separate session rows</p>
          <h2 id="activity-dogfood-title">Earlier Preview Rows</h2>
          <p className="section-heading__summary">
            Earlier session-only Activity rows stay separate from the saved preview list.
          </p>
        </div>
        <div className="activity-boundary-callout activity-product-note" role="note">
          <strong>Preview note</strong>
          <p>{ACTIVITY_DOGFOOD_BOUNDARY}</p>
        </div>
        <DogfoodRowsPanel rows={currentDogfoodRows} />
      </section>
    </section>
  );
}
