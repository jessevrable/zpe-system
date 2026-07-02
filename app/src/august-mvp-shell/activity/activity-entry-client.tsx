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
        <p>Rejected rows stay out of app-local official prototype state.</p>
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
        <span>Production storage</span>
        <p>Database persistence, schema, APIs, auth, and route guards are unavailable.</p>
      </article>
      <article>
        <span>Dogfood rows</span>
        <p>Existing dogfood/session rows are not auto-migrated into official state.</p>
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
          <h3>Today needs an app-local official Activity row</h3>
        </div>
        <p>
          Missing is not treated as zero. Enter explicit values, including 0 where no
          activity occurred, before the repository can accept a row.
        </p>
      </article>
    );
  }

  return (
    <article className="activity-today-panel">
      <div className="activity-row-heading">
        <div>
          <span className="activity-status-pill activity-status-pill--safe">
            App-local official prototype
          </span>
          <h3>Today&apos;s row is accepted locally</h3>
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
        Accepted in app memory at {formatTimestamp(row.updatedAt)}. Refreshing the app
        may reset this prototype state. It does not feed Leaderboard, Competition,
        Operating Overview, reports, exports, compensation, CRM, or Allstate systems.
      </p>
    </article>
  );
}

function ActivityRowStatusLabels({ row }: { row: ActivityOfficialRow }) {
  return (
    <div className="activity-status-cluster" aria-label="Row status">
      <span className="activity-status-pill activity-status-pill--safe">
        {row.status === "APP_LOCAL_OFFICIAL_UPDATED" ? "Updated" : "Accepted"}
      </span>
      <span className="activity-status-pill">App-local memory</span>
      <span className="activity-status-pill">No database</span>
      <span className="activity-status-pill">No shared output feed</span>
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
          No accepted app-local rows
        </span>
        <p>
          Accepted rows will appear here after validation and identity mapping pass.
          They are in memory only and may disappear on refresh.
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
                      Protected: outside edit window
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
          No app-local trace yet
        </span>
        <p>Create or update attempts will add local provenance entries here.</p>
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
        <span className="activity-status-pill">No dogfood/session rows</span>
        <p>
          Existing dogfood state remains separate and is not imported into the app-local
          official Activity repository.
        </p>
      </div>
    );
  }

  return (
    <div className="activity-trace-list">
      {rows.map((row) => (
        <article key={row.id}>
          <span className="activity-status-pill activity-status-pill--warning">
            Dogfood only
          </span>
          <h3>{formatDateLabel(row.date)}</h3>
          <p>
            {row.affectedRepName}: calls {formatWhole(row.values.calls)}, talk{" "}
            {formatWhole(row.values.talkTimeMinutes)} min, SAI{" "}
            {formatWhole(row.values.soldAllstateItems)}. This row is disposable and was
            not migrated.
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
        text: `${result.message} Protected state: ${result.protectedReason}.`,
      });
      return;
    }

    setEditingRowId(undefined);
    setSaveMessage({
      tone: "safe",
      text: result.message,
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
        "Editing an app-local official Activity prototype row inside the self-edit window. No admin amendment or production correction workflow is implemented.",
    });
  }

  if (!currentRep || !currentRepMapping) {
    return (
      <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Activity repository boundary</p>
          <h2 id="activity-engine-title">Protected: Unresolved Identity</h2>
          <p className="section-heading__summary">
            Activity entry is blocked because the shared MVP setup foundation did not
            resolve an acting user to activity owner rep mapping. The app will not
            default to elevated access.
          </p>
        </div>
        <div className="activity-boundary-callout" role="note">
          <strong>App-local protected state</strong>
          <p>{APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Activity repository boundary</p>
        <h2 id="activity-engine-title">App-Local Official Activity</h2>
        <p className="section-heading__summary">
          The Activity page now writes validated rows through the app-local repository
          boundary. This is a prototype official-state boundary only, stored in memory.
        </p>
      </div>

      <div className="activity-boundary-callout" role="note">
        <strong>Non-production persistence boundary</strong>
        <p>{boundary}</p>
        <p>
          Refreshing the app may reset accepted rows. Production storage is explicitly
          unavailable, and accepted rows do not feed Leaderboard, Competition, Operating
          Overview official metrics, reports, exports, compensation, CRM, or Allstate.
        </p>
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
          <p>
            {role.label} display only; not production auth, permission enforcement, or
            route guard behavior.
          </p>
        </article>
        <article>
          <span>User-to-rep mapping</span>
          <strong>{currentRepMapping.status}</strong>
          <p>
            Self-entry only for {currentRep.displayName}; ambiguous identity does not
            become manager/admin authority.
          </p>
        </article>
      </div>

      <ProtectedStatePanel />

      <TodayRowPanel row={todayRow} />

      <form className="activity-form" onSubmit={handleSubmit}>
        <div className="activity-form__heading">
          <div>
            <span className="activity-status-pill activity-status-pill--safe">
              App-local official prototype
            </span>
            <h3>{editingRowId ? "Update accepted row" : "Enter activity values"}</h3>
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
            {editingRowId ? "Update app-local row" : "Save app-local row"}
          </button>
          <button className="activity-secondary-button" onClick={resetForm} type="button">
            Reset form
          </button>
        </div>
      </form>

      <section className="activity-recent" aria-labelledby="activity-recent-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Accepted app-local rows</p>
          <h2 id="activity-recent-title">Official Prototype Row Review</h2>
          <p className="section-heading__summary">
            Rows inside the self-edit window can be updated. Rows outside that window
            remain protected; no admin amendment or manager approval workflow exists.
          </p>
        </div>
        <RecentRowsTable onEdit={handleEdit} rows={currentRepRows} />
      </section>

      <section className="activity-recent" aria-labelledby="activity-trace-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Trace and provenance</p>
          <h2 id="activity-trace-title">App-Local Attempt Trace</h2>
          <p className="section-heading__summary">
            Trace entries are local provenance only. They are not reports, exports,
            production audit storage, or a durable reconstruction system.
          </p>
        </div>
        <TracePanel trace={repositoryTrace} />
      </section>

      <section className="activity-recent" aria-labelledby="activity-dogfood-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Dogfood/session boundary</p>
          <h2 id="activity-dogfood-title">Separate Non-Migrated Rows</h2>
          <p className="section-heading__summary">
            Older dogfood/session Activity rows stay disposable and separate. This PR
            does not import or migrate them into app-local official state.
          </p>
        </div>
        <div className="activity-boundary-callout" role="note">
          <strong>Dogfood remains separate</strong>
          <p>{ACTIVITY_DOGFOOD_BOUNDARY}</p>
        </div>
        <DogfoodRowsPanel rows={currentDogfoodRows} />
      </section>
    </section>
  );
}
