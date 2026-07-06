"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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
  type ActivityDogfoodRow,
  type ActivityEntryFormValues,
  type ActivityFieldKey,
  type ActivityNumericFieldKey,
  type ActivityOfficialRow,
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

type ActivityViewMode = "table" | "calendar";

type SaveMessage = {
  tone: "safe" | "warning";
  text: string;
};

type DirtyState = {
  dirtyFields: readonly ActivityFieldKey[];
  dirty: boolean;
};

type ActivityRowStatus = "" | "Today" | "Changed" | "Needs detail" | "Invalid" | "Failed";

type ActivityDay = {
  repDateKey: string;
  repId: string;
  dateKey: string;
  dateLabel: string;
  dayOfWeek: string;
  isToday: boolean;
  isFuture: boolean;
  isWeekend: boolean;
  isEditable: boolean;
  editState: "not-entered" | "saved" | "changed" | "review-only";
  metrics: ActivityEntryFormValues;
  householdDetail: string;
  detailStatus: "not-needed" | "needs-detail" | "complete";
  rowStatus: ActivityRowStatus;
  validation: ReturnType<typeof validateActivityEntryForm>;
  dirtyState: DirtyState;
  existingRepositoryRow?: ActivityOfficialRow;
};

const summaryFields: readonly ActivityNumericFieldKey[] = [
  "calls",
  "talkTimeMinutes",
  "policyQuotes",
  "soldPolicies",
  "soldAllstateItems",
  "totalHouseholdsSold",
  "financialServicesReferrals",
];

const tableFields = activityMetricFields.filter(
  (field) =>
    field.key !== "soldAllstatePremium" && field.key !== "soldNonAllstatePremium",
);

const tableFieldLabels: Record<ActivityNumericFieldKey, string> = {
  calls: "Calls",
  talkTimeMinutes: "Talk",
  policyQuotes: "Quotes",
  soldPolicies: "Sold",
  soldAllstateItems: "SAI",
  soldNonAllstateItems: "Non-SAI",
  soldAllstatePremium: "SAI Premium",
  soldNonAllstatePremium: "Non-SAI Premium",
  totalHouseholdsSold: "HH",
  bundledHouseholds: "Bundle",
  financialServicesReferrals: "FS",
};

const summaryFieldLabels: Partial<Record<ActivityNumericFieldKey, string>> = {
  talkTimeMinutes: "Talk",
  policyQuotes: "Quotes",
  soldPolicies: "Sold",
  soldAllstateItems: "SAI",
  totalHouseholdsSold: "HH",
  financialServicesReferrals: "FS",
};

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const currencyFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

function formatMonthLabel(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatDateLabel(dateValue: string): string {
  const parsed = parseDateInput(dateValue);

  if (!parsed) {
    return dateValue || "Unavailable";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(parsed);
}

function formatWhole(value: number): string {
  return wholeFormatter.format(value);
}

function formatMetricValue(value: number, fieldKey: ActivityNumericFieldKey): string {
  const field = activityMetricFields.find((candidate) => candidate.key === fieldKey);

  if (field?.kind === "currency") {
    return `$${currencyFormatter.format(value)}`;
  }

  return formatWhole(value);
}

function metricInputClassName(
  fieldKey: ActivityNumericFieldKey,
  invalid: boolean,
): string {
  return [
    "activity-grid-input",
    fieldKey === "talkTimeMinutes"
      ? "activity-grid-input--talk"
      : "activity-grid-input--count",
    invalid ? "activity-grid-input--invalid" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getMonthDays(monthDate: Date): readonly Date[] {
  const days: Date[] = [];
  const cursor = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);

  while (cursor.getMonth() === monthDate.getMonth()) {
    days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

function getWeekdayLabel(date: Date): string {
  return new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date);
}

function getInitialFormValues(row: ActivityOfficialRow | undefined, dateKey: string) {
  return row ? officialActivityRowToFormValues(row) : createInitialActivityFormValues(dateKey);
}

function hasAnyEnteredValue(values: ActivityEntryFormValues): boolean {
  return activityMetricFields.some((field) => values[field.key].trim() !== "") ||
    values.householdDetail.trim() !== "";
}

function getDirtyFields(
  values: ActivityEntryFormValues,
  baseline: ActivityEntryFormValues,
): readonly ActivityFieldKey[] {
  return (Object.keys(values) as ActivityFieldKey[]).filter(
    (field) => values[field] !== baseline[field],
  );
}

function getRowStatus({
  detailStatus,
  dirty,
  isEditable,
  isToday,
  saveFailed,
  validation,
  values,
}: {
  detailStatus: ActivityDay["detailStatus"];
  dirty: boolean;
  isEditable: boolean;
  isToday: boolean;
  saveFailed: boolean;
  validation: ReturnType<typeof validateActivityEntryForm>;
  values: ActivityEntryFormValues;
}): ActivityRowStatus {
  if (!isEditable) {
    return "";
  }

  if (saveFailed) {
    return "Failed";
  }

  if ((dirty || hasAnyEnteredValue(values)) && !validation.valid) {
    return "Invalid";
  }

  if (detailStatus === "needs-detail") {
    return "Needs detail";
  }

  if (dirty) {
    return "Changed";
  }

  if (isToday) {
    return "Today";
  }

  return "";
}

function buildActivityDays({
  drafts,
  monthDate,
  rows,
  saveFailedDateKeys,
  selectedRepId,
  todayDate,
}: {
  drafts: Record<string, ActivityEntryFormValues>;
  monthDate: Date;
  rows: readonly ActivityOfficialRow[];
  saveFailedDateKeys: readonly string[];
  selectedRepId: string;
  todayDate: string;
}): readonly ActivityDay[] {
  const rowsByDate = new Map(rows.map((row) => [row.date, row]));
  const saveFailedDateKeySet = new Set(saveFailedDateKeys);
  const today = parseDateInput(todayDate) ?? new Date();
  const todayKey = toDateKey(today);

  return getMonthDays(monthDate).map((date) => {
    const dateKey = toDateKey(date);
    const existingRepositoryRow = rowsByDate.get(dateKey);
    const baseline = getInitialFormValues(existingRepositoryRow, dateKey);
    const values = drafts[dateKey] ?? baseline;
    const dirtyFields = getDirtyFields(values, baseline);
    const dirty = dirtyFields.length > 0;
    const isFuture = dateKey > todayKey;
    const isEditable = !isFuture && isActivityDateInsideSelfEditWindow(dateKey, today);
    const validation = validateActivityEntryForm(values, today);
    const detailRequired = shouldRequireHouseholdDetail(values);
    const detailStatus: ActivityDay["detailStatus"] = !detailRequired
      ? "not-needed"
      : values.householdDetail.trim()
        ? "complete"
        : "needs-detail";
    const rowStatus = getRowStatus({
      detailStatus,
      dirty,
      isEditable,
      isToday: dateKey === todayDate,
      saveFailed: saveFailedDateKeySet.has(dateKey),
      validation,
      values,
    });

    return {
      repDateKey: `${selectedRepId}:${dateKey}`,
      repId: selectedRepId,
      dateKey,
      dateLabel: formatDateLabel(dateKey),
      dayOfWeek: getWeekdayLabel(date),
      isToday: dateKey === todayDate,
      isFuture,
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
      isEditable,
      editState: !isEditable
        ? "review-only"
        : dirty
          ? "changed"
          : existingRepositoryRow
            ? "saved"
            : "not-entered",
      metrics: values,
      householdDetail: values.householdDetail,
      detailStatus,
      rowStatus,
      validation,
      dirtyState: {
        dirty,
        dirtyFields,
      },
      existingRepositoryRow,
    };
  });
}

function getStatusTone(day: ActivityDay): "safe" | "warning" | "blocked" | undefined {
  if (day.rowStatus === "Invalid" || day.rowStatus === "Failed") {
    return "blocked";
  }

  if (day.rowStatus === "Changed" || day.rowStatus === "Needs detail") {
    return "warning";
  }

  if (day.rowStatus === "Today") {
    return "safe";
  }

  return undefined;
}

function statusClassName(day: ActivityDay): string {
  const tone = getStatusTone(day);

  return tone ? `activity-status-pill activity-status-pill--${tone}` : "activity-status-pill";
}

function readOnlyMessage(day: ActivityDay): string | undefined {
  if (day.isEditable) {
    return undefined;
  }

  if (day.isFuture) {
    return "Future days cannot be edited yet.";
  }

  return "Older rows are read-only here.";
}

function detailSaveStateLabel(day: ActivityDay): string {
  if (day.rowStatus) {
    return day.rowStatus;
  }

  if (!day.isEditable) {
    return "Read-only";
  }

  if (day.existingRepositoryRow) {
    return "Saved";
  }

  return "Editable";
}

function changedFieldLabels(day: ActivityDay): string {
  if (!day.dirtyState.dirty) {
    return "No changed fields";
  }

  return day.dirtyState.dirtyFields
    .map((fieldKey) => {
      if (fieldKey === "date") {
        return "Date";
      }

      if (fieldKey === "householdDetail") {
        return "Household Detail";
      }

      return activityMetricFields.find((field) => field.key === fieldKey)?.label ?? fieldKey;
    })
    .join(", ");
}

function ActivityMonthSummary({
  days,
  rows,
}: {
  days: readonly ActivityDay[];
  rows: readonly ActivityOfficialRow[];
}) {
  const savedCurrentMonthRows = rows.filter((row) =>
    days.some((day) => day.dateKey === row.date),
  );
  const totals = savedCurrentMonthRows.reduce<Record<ActivityNumericFieldKey, number>>(
    (accumulator, row) => {
      for (const field of activityMetricFields) {
        accumulator[field.key] += row.values[field.key];
      }

      return accumulator;
    },
    {
      calls: 0,
      talkTimeMinutes: 0,
      policyQuotes: 0,
      soldPolicies: 0,
      soldAllstateItems: 0,
      soldNonAllstateItems: 0,
      soldAllstatePremium: 0,
      soldNonAllstatePremium: 0,
      totalHouseholdsSold: 0,
      bundledHouseholds: 0,
      financialServicesReferrals: 0,
    },
  );

  return (
    <section className="activity-month-summary" aria-label="Month-to-date totals">
      {summaryFields.map((fieldKey) => {
        const field = activityMetricFields.find((candidate) => candidate.key === fieldKey);

        return (
          <article key={fieldKey}>
            <span>{summaryFieldLabels[fieldKey] ?? field?.label ?? fieldKey}</span>
            <strong>{formatMetricValue(totals[fieldKey], fieldKey)}</strong>
          </article>
        );
      })}
    </section>
  );
}

function ActivityTableView({
  days,
  onChange,
  onSelectDay,
  selectedDayKey,
}: {
  days: readonly ActivityDay[];
  onChange: (dateKey: string, field: ActivityFieldKey, value: string) => void;
  onSelectDay: (dateKey: string) => void;
  selectedDayKey: string;
}) {
  return (
    <div className="activity-table-wrap activity-month-table-wrap">
      <table className="activity-table activity-month-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
            {tableFields.map((field) => (
              <th
                className={`activity-month-table__metric activity-month-table__metric--${field.key}`}
                key={field.key}
              >
                {tableFieldLabels[field.key]}
              </th>
            ))}
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => {
            const issueMap = getFieldIssueMap(
              day.dirtyState.dirty && !day.validation.valid ? day.validation.issues : [],
            );

            return (
              <tr
                className={[
                  day.isToday ? "activity-month-row--today" : "",
                  day.isWeekend ? "activity-month-row--weekend" : "",
                  day.isFuture || !day.isEditable ? "activity-month-row--muted" : "",
                  day.dirtyState.dirty ? "activity-month-row--changed" : "",
                  selectedDayKey === day.dateKey ? "activity-month-row--selected" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={day.repDateKey}
              >
                <td>
                  <button
                    className="activity-date-button"
                    onClick={() => onSelectDay(day.dateKey)}
                    type="button"
                  >
                    <strong>{day.dateLabel}</strong>
                    <span>{day.dayOfWeek}</span>
                  </button>
                </td>
                <td>
                  {day.rowStatus ? (
                    <span className={statusClassName(day)}>{day.rowStatus}</span>
                  ) : null}
                </td>
                {tableFields.map((field) => {
                  const issue = issueMap[field.key];

                  return (
                    <td
                      className={`activity-month-table__metric activity-month-table__metric--${field.key}`}
                      key={`${day.dateKey}-${field.key}`}
                    >
                      <input
                        aria-label={`${field.label} for ${day.dateLabel}`}
                        aria-invalid={issue ? "true" : undefined}
                        className={metricInputClassName(field.key, Boolean(issue))}
                        disabled={!day.isEditable}
                        inputMode={field.inputMode}
                        min="0"
                        onChange={(event) =>
                          onChange(day.dateKey, field.key, event.target.value)
                        }
                        step={field.step}
                        type="number"
                        value={day.metrics[field.key]}
                      />
                    </td>
                  );
                })}
                <td>
                  <button
                    className={
                      day.detailStatus === "needs-detail"
                        ? "activity-detail-button activity-detail-button--warning"
                        : "activity-detail-button"
                    }
                    onClick={() => onSelectDay(day.dateKey)}
                    type="button"
                  >
                    {day.detailStatus === "needs-detail"
                      ? "Needs detail"
                      : day.detailStatus === "complete"
                        ? "Complete"
                        : "None"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ActivityCalendarView({
  days,
  onSelectDay,
  selectedDayKey,
}: {
  days: readonly ActivityDay[];
  onSelectDay: (dateKey: string) => void;
  selectedDayKey: string;
}) {
  return (
    <div className="activity-calendar-grid" aria-label="Calendar activity cards">
      {days.map((day) => (
        <button
          className={[
            "activity-day-card",
            day.isToday ? "activity-day-card--today" : "",
            day.isWeekend ? "activity-day-card--weekend" : "",
            day.isFuture || !day.isEditable ? "activity-day-card--muted" : "",
            day.dirtyState.dirty ? "activity-day-card--changed" : "",
            selectedDayKey === day.dateKey ? "activity-day-card--selected" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          key={day.repDateKey}
          onClick={() => onSelectDay(day.dateKey)}
          type="button"
        >
          <span className="activity-day-card__date">
            <strong>{day.dateLabel}</strong>
            <em>{day.dayOfWeek}</em>
          </span>
          {day.rowStatus ? (
            <span className={statusClassName(day)}>{day.rowStatus}</span>
          ) : null}
          <span className="activity-day-card__metrics">
            <span>Calls {day.metrics.calls || "-"}</span>
            <span>Quotes {day.metrics.policyQuotes || "-"}</span>
            <span>SAI {day.metrics.soldAllstateItems || "-"}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

function ActivityDayDetailPanel({
  day,
  onChange,
}: {
  day: ActivityDay;
  onChange: (dateKey: string, field: ActivityFieldKey, value: string) => void;
}) {
  const issueMap = getFieldIssueMap(
    day.dirtyState.dirty && !day.validation.valid ? day.validation.issues : [],
  );
  const householdDetailRequired = shouldRequireHouseholdDetail(day.metrics);
  const selectedReadOnlyMessage = readOnlyMessage(day);

  return (
    <section className="activity-day-detail" aria-labelledby="activity-day-detail-title">
      <div className="activity-row-heading">
        <div>
          {day.rowStatus ? (
            <span className={statusClassName(day)}>{day.rowStatus}</span>
          ) : null}
          <h3 id="activity-day-detail-title">{day.dateLabel}</h3>
        </div>
        <strong>{day.dayOfWeek}</strong>
      </div>

      {selectedReadOnlyMessage ? (
        <div className="activity-read-only-note" role="note">
          {selectedReadOnlyMessage}
        </div>
      ) : null}

      <div className="activity-detail-meta">
        <article>
          <span>Save state</span>
          <strong>
            {day.dirtyState.dirty ? "Unsaved changes" : detailSaveStateLabel(day)}
          </strong>
        </article>
        <article>
          <span>Changed fields</span>
          <strong>{changedFieldLabels(day)}</strong>
        </article>
        <article>
          <span>Details</span>
          <strong>
            {day.detailStatus === "needs-detail"
              ? "Needs detail"
              : day.detailStatus === "complete"
                ? "Complete"
                : "Not needed"}
          </strong>
        </article>
      </div>

      {day.dirtyState.dirty && !day.validation.valid ? (
        <div className="activity-validation-summary" role="alert">
          <strong>Needs correction</strong>
          <ul>
            {day.validation.issues.map((issue) => (
              <li key={`${day.dateKey}-${issue.field}-${issue.message}`}>
                {issue.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="activity-detail-field-grid">
        {activityMetricFields.map((field) => {
          const issue = issueMap[field.key];

          return (
            <label
              className="activity-form-field"
              htmlFor={`detail-${day.dateKey}-${field.key}`}
              key={field.key}
            >
              <span>{field.label}</span>
              <input
                aria-invalid={issue ? "true" : undefined}
                disabled={!day.isEditable}
                id={`detail-${day.dateKey}-${field.key}`}
                inputMode={field.inputMode}
                min="0"
                onChange={(event) => onChange(day.dateKey, field.key, event.target.value)}
                step={field.step}
                type="number"
                value={day.metrics[field.key]}
              />
              {issue ? <small className="activity-field-error">{issue}</small> : null}
            </label>
          );
        })}
      </div>

      <div className="activity-household-detail activity-day-detail__household">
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
          <h3>Household details are required when Total Households Sold is 3 or more.</h3>
          <p>
            Current Total Households Sold value:{" "}
            {day.metrics.totalHouseholdsSold || "not entered"}.
          </p>
        </div>
        <label
          className="activity-form-field"
          htmlFor={`detail-${day.dateKey}-householdDetail`}
        >
          <span>Household Detail</span>
          <textarea
            aria-invalid={issueMap.householdDetail ? "true" : undefined}
            disabled={!day.isEditable}
            id={`detail-${day.dateKey}-householdDetail`}
            onChange={(event) =>
              onChange(day.dateKey, "householdDetail", event.target.value)
            }
            placeholder={
              householdDetailRequired
                ? "Household names or equivalent detail"
                : "Optional unless Total Households Sold is 3 or more"
            }
            value={day.householdDetail}
          />
          {issueMap.householdDetail ? (
            <small className="activity-field-error">{issueMap.householdDetail}</small>
          ) : null}
        </label>
      </div>
    </section>
  );
}

function ActivityChangeReview({
  changedDays,
  invalidCount,
  onSave,
  reviewed,
  saveMessage,
  setReviewed,
}: {
  changedDays: readonly ActivityDay[];
  invalidCount: number;
  onSave: () => void;
  reviewed: boolean;
  saveMessage?: SaveMessage;
  setReviewed: (reviewed: boolean) => void;
}) {
  return (
    <section className="activity-change-review" aria-labelledby="activity-review-title">
      <div className="activity-row-heading">
        <div>
          <span className="activity-status-pill">
            {changedDays.length} changed day{changedDays.length === 1 ? "" : "s"}
          </span>
          <h3 id="activity-review-title">Review Changes</h3>
        </div>
        <button
          className="activity-secondary-button"
          disabled={changedDays.length === 0}
          onClick={() => setReviewed(!reviewed)}
          type="button"
        >
          {reviewed ? "Hide review" : "Review changes"}
        </button>
      </div>

      {saveMessage ? (
        <div
          className={`activity-save-message activity-save-message--${saveMessage.tone}`}
          role="status"
        >
          {saveMessage.text}
        </div>
      ) : null}

      {reviewed ? (
        changedDays.length === 0 ? (
          <p>No unsaved changes.</p>
        ) : (
          <div className="activity-review-list">
            {changedDays.map((day) => (
              <article key={`review-${day.repDateKey}`}>
                {day.rowStatus ? (
                  <span className={statusClassName(day)}>{day.rowStatus}</span>
                ) : null}
                <strong>{day.dateLabel}</strong>
                <p>{changedFieldLabels(day)}</p>
                {!day.validation.valid ? (
                  <small>{day.validation.issues.length} issue(s) to fix</small>
                ) : null}
              </article>
            ))}
          </div>
        )
      ) : null}

      <div className="activity-form-actions">
        <button
          className="august-button august-button--primary"
          disabled={changedDays.length === 0 || invalidCount > 0}
          onClick={onSave}
          type="button"
        >
          Save changes
        </button>
        {invalidCount > 0 ? (
          <span className="activity-row-protected">
            Fix {invalidCount} changed day{invalidCount === 1 ? "" : "s"} before saving.
          </span>
        ) : null}
      </div>
    </section>
  );
}

function DogfoodRowsPanel({ rows }: { rows: readonly ActivityDogfoodRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="activity-empty-state">
        <span className="activity-status-pill">No older session rows</span>
        <p>Earlier preview rows remain separate from saved month rows.</p>
      </div>
    );
  }

  return (
    <div className="activity-review-list">
      {rows.slice(0, 4).map((row) => (
        <article key={row.id}>
          <span className="activity-status-pill activity-status-pill--warning">
            Separate preview row
          </span>
          <strong>{formatDateLabel(row.date)}</strong>
          <p>
            Calls {formatWhole(row.values.calls)}, Quotes{" "}
            {formatWhole(row.values.policyQuotes)}, SAI{" "}
            {formatWhole(row.values.soldAllstateItems)}
          </p>
        </article>
      ))}
    </div>
  );
}

export function ActivityEntryClient() {
  const todayDate = useMemo(() => getTodayDateValue(), []);
  const selectedMonth = useMemo(() => parseDateInput(todayDate) ?? new Date(), [todayDate]);
  const [viewMode, setViewMode] = useState<ActivityViewMode>("table");
  const [drafts, setDrafts] = useState<Record<string, ActivityEntryFormValues>>({});
  const [selectedDayKey, setSelectedDayKey] = useState(todayDate);
  const [reviewed, setReviewed] = useState(false);
  const [saveMessage, setSaveMessage] = useState<SaveMessage | undefined>();
  const [saveFailedDateKeys, setSaveFailedDateKeys] = useState<readonly string[]>([]);
  const { rows: dogfoodRows } = useActivityDogfoodState();
  const { createActivityRow, listActivityRowsForRep, updateActivityRow } =
    useActivityRepository();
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
  const team = currentRep ? getTeamForRep(currentRep) : undefined;
  const role = getRoleByKey(currentUser.assignedRoleKey);
  const days = useMemo(
    () =>
      currentRepId
        ? buildActivityDays({
            drafts,
            monthDate: selectedMonth,
            rows: currentRepRows,
            saveFailedDateKeys,
            selectedRepId: currentRepId,
            todayDate,
          })
        : [],
    [currentRepId, currentRepRows, drafts, saveFailedDateKeys, selectedMonth, todayDate],
  );
  const selectedDay = days.find((day) => day.dateKey === selectedDayKey) ?? days[0];
  const changedDays = days.filter((day) => day.dirtyState.dirty);
  const invalidChangedDays = changedDays.filter((day) => !day.validation.valid);

  function updateDayField(dateKey: string, field: ActivityFieldKey, value: string) {
    const row = currentRepRows.find((candidate) => candidate.date === dateKey);
    const baseline = getInitialFormValues(row, dateKey);

    setDrafts((currentDrafts) => ({
      ...currentDrafts,
      [dateKey]: {
        ...(currentDrafts[dateKey] ?? baseline),
        [field]: value,
      },
    }));
    setSelectedDayKey(dateKey);
    setReviewed(false);
    setSaveMessage(undefined);
    setSaveFailedDateKeys((currentFailedDateKeys) =>
      currentFailedDateKeys.filter((failedDateKey) => failedDateKey !== dateKey),
    );
  }

  function applyRepositoryResult(result: ActivityRepositoryWriteResult): boolean {
    if (!result.ok) {
      setSaveMessage({
        tone: "warning",
        text: result.message,
      });
      return false;
    }

    return true;
  }

  function saveChangedDays() {
    if (invalidChangedDays.length > 0) {
      setReviewed(true);
      setSaveMessage({
        tone: "warning",
        text: "Some changed days need correction before saving.",
      });
      return;
    }

    let savedCount = 0;
    const savedDateKeys: string[] = [];
    const failedDateKeys: string[] = [];

    for (const day of changedDays) {
      const input = {
        actor: currentUser,
        formValues: day.metrics,
        mapping: currentRepMapping,
        ownerRep: currentRep,
      };
      const result = day.existingRepositoryRow
        ? updateActivityRow(day.existingRepositoryRow.id, input)
        : createActivityRow(input);

      if (applyRepositoryResult(result)) {
        savedCount += 1;
        savedDateKeys.push(day.dateKey);
      } else {
        failedDateKeys.push(day.dateKey);
      }
    }

    setSaveFailedDateKeys(failedDateKeys);

    if (savedCount > 0) {
      setDrafts((currentDrafts) => {
        const nextDrafts = { ...currentDrafts };

        for (const dateKey of savedDateKeys) {
          delete nextDrafts[dateKey];
        }

        return nextDrafts;
      });
      setReviewed(false);
      setSaveMessage({
        tone: failedDateKeys.length > 0 ? "warning" : "safe",
        text:
          failedDateKeys.length > 0
            ? `Saved ${savedCount} day${savedCount === 1 ? "" : "s"}; ${failedDateKeys.length} still failed.`
            : `Saved ${savedCount} day${savedCount === 1 ? "" : "s"} for this session.`,
      });
    }
  }

  if (!currentRep || !currentRepMapping || !selectedDay) {
    return (
      <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Activity</p>
          <h2 id="activity-engine-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Activity needs a current rep before monthly rows can be shown.
          </p>
        </div>
        <div className="activity-boundary-callout activity-product-note" role="note">
          <strong>Preview note</strong>
          <p>{APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="august-section activity-engine" aria-labelledby="activity-engine-title">
      <div className="section-heading activity-workspace-heading">
        <div>
          <p className="section-heading__eyebrow">Activity</p>
          <h2 id="activity-engine-title">Activity</h2>
          <p className="section-heading__summary">
            {currentRep.displayName} / {team ? team.name : "No team"} /{" "}
            {formatMonthLabel(selectedMonth)}
          </p>
        </div>
        <div className="activity-heading-links" aria-label="Activity links">
          <Link href="/">Home</Link>
          <Link href="/rep-stats">Stats</Link>
        </div>
      </div>

      <div className="activity-month-bar">
        <div className="activity-month-context">
          <span>Rep / team</span>
          <strong>{currentRep.displayName}</strong>
          <p>
            {team ? team.name : "No team"} / {currentUser.displayName} / {role.label}
          </p>
        </div>
        <div className="activity-month-context">
          <span>Selected month</span>
          <strong>{formatMonthLabel(selectedMonth)}</strong>
          <p>{ACTIVITY_SELF_EDIT_WINDOW_LABEL}</p>
        </div>
        <div className="activity-view-toggle" aria-label="Activity view">
          <button
            aria-pressed={viewMode === "table"}
            onClick={() => setViewMode("table")}
            type="button"
          >
            Table
          </button>
          <button
            aria-pressed={viewMode === "calendar"}
            onClick={() => setViewMode("calendar")}
            type="button"
          >
            Calendar
          </button>
        </div>
      </div>

      <ActivityMonthSummary days={days} rows={currentRepRows} />

      <div className="activity-change-bar">
        <span className={changedDays.length > 0 ? "activity-status-pill activity-status-pill--warning" : "activity-status-pill"}>
          {changedDays.length} unsaved day{changedDays.length === 1 ? "" : "s"}
        </span>
        <p>
          {currentRepRows.length === 0
            ? "Blank cells stay blank until you enter values."
            : "Saved rows populate the month. Blank cells stay blank until you enter values."}
        </p>
      </div>

      {viewMode === "table" ? (
        <ActivityTableView
          days={days}
          onChange={updateDayField}
          onSelectDay={setSelectedDayKey}
          selectedDayKey={selectedDay.dateKey}
        />
      ) : (
        <ActivityCalendarView
          days={days}
          onSelectDay={setSelectedDayKey}
          selectedDayKey={selectedDay.dateKey}
        />
      )}

      <ActivityDayDetailPanel day={selectedDay} onChange={updateDayField} />

      <ActivityChangeReview
        changedDays={changedDays}
        invalidCount={invalidChangedDays.length}
        onSave={saveChangedDays}
        reviewed={reviewed}
        saveMessage={saveMessage}
        setReviewed={setReviewed}
      />

      <section className="activity-recent-compact" aria-labelledby="activity-session-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Preview rows</p>
          <h2 id="activity-session-title">Earlier Preview Rows</h2>
          <p className="section-heading__summary">
            Older preview rows are kept compact so the month grid stays primary.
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
