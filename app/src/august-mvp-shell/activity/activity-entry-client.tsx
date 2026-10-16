"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuthSession } from "../../auth";
import { resolveAuthenticatedPersonalRepContext } from "../../auth/personal-rep-context";
import { getPersonalValueLabel } from "../stats/activity-read-state";
import type { PersonalActivityReadState } from "../stats/activity-read-state";
import { clearConfirmedActivityDrafts, createActivitySaveGate, getActivityBatchSaveMessage, getActivityDirtyFields as getDirtyFields, getActivityRepositorySessionKey, getActivityVisibleMonthDate } from "./activity-request-lifetime";
import { observeAgencyCalendarDate } from "./agency-calendar";
import {
  currentRep,
  currentRepMapping,
  currentUser,
  getRoleByKey,
  getTeamForRep,
  type RepId,
} from "../mvp-setup";
import {
  officialActivityRowToFormValues,
  useActivityRepository,
  type ActivityRepositoryDurableStorageStatus,
  type ActivityRepositoryWriteResult,
} from "./activity-repository";
import {
  getActivityDisplayModeDetail,
  getActivityDisplayModeLabel,
  getActivityStorageStatusDisplay,
  getActivityWriteFailureDisplay,
} from "./activity-display";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "./production-activity-truth-client";
import { buildSavedActivityMonthSummary } from "./saved-activity-summary";
import {
  focusActivityField,
  getActivityFieldIssueId,
  getActivityFieldLabel,
  getActivityFieldFocusState,
  getActivityFieldNavigationTarget,
  getActivityFieldTargetId,
  getActivityReviewChanges,
  type ActivityFieldNavigationTarget,
} from "./activity-editing";
import {
  ACTIVITY_SELF_EDIT_WINDOW_LABEL,
  type ActivityEntryFormValues,
  type ActivityDetailFieldKey,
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
  normalizePremiumInput,
  parseDateInput,
  shouldRequireHouseholdDetail,
  shouldRequireSoldAllstatePremium,
  shouldRequireSoldNonAllstatePremium,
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

type ActivityRowStatus = "" | "Today" | "Changed" | "Needs detail" | "Invalid" | "Failed" | "Unconfirmed";

export type ActivityDay = {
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
  baseline: ActivityEntryFormValues;
  householdDetail: string;
  detailStatus: "not-needed" | "needs-detail" | "complete";
  missingDetails: readonly ActivityDetailRequirement[];
  rowStatus: ActivityRowStatus;
  validation: ReturnType<typeof validateActivityEntryForm>;
  dirtyState: DirtyState;
  existingRepositoryRow?: ActivityOfficialRow;
};

type ActivityDetailRequirement = {
  field: ActivityDetailFieldKey;
  label: string;
  shortLabel: string;
};

type ActivityCalendarCell =
  | {
      type: "blank";
      key: string;
    }
  | {
      type: "day";
      day: ActivityDay;
    };

const weekdayHeaders = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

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

const premiumDetailFields = [
  {
    key: "soldAllstatePremium",
    label: "SAI premium",
    placeholder: "SAI premium",
  },
  {
    key: "soldNonAllstatePremium",
    label: "Non-SAI premium",
    placeholder: "SNAI premium",
  },
] as const satisfies readonly {
  key: Extract<ActivityDetailFieldKey, "soldAllstatePremium" | "soldNonAllstatePremium">;
  label: string;
  placeholder: string;
}[];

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
  maximumFractionDigits: 0,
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

function shouldShowSoldAllstatePremiumInput(values: ActivityEntryFormValues): boolean {
  return shouldRequireSoldAllstatePremium(values) || values.soldAllstatePremium.trim() !== "";
}

function shouldShowSoldNonAllstatePremiumInput(values: ActivityEntryFormValues): boolean {
  return (
    shouldRequireSoldNonAllstatePremium(values) ||
    values.soldNonAllstatePremium.trim() !== ""
  );
}

function shouldShowPremiumInput(
  values: ActivityEntryFormValues,
  field: Extract<ActivityDetailFieldKey, "soldAllstatePremium" | "soldNonAllstatePremium">,
): boolean {
  return field === "soldAllstatePremium"
    ? shouldShowSoldAllstatePremiumInput(values)
    : shouldShowSoldNonAllstatePremiumInput(values);
}

function shouldShowHouseholdDetailAction(day: ActivityDay): boolean {
  return shouldRequireHouseholdDetail(day.metrics) || day.householdDetail.trim() !== "";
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

function buildCalendarCells(days: readonly ActivityDay[]): readonly ActivityCalendarCell[] {
  const firstDay = days[0];
  const firstDate = firstDay ? parseDateInput(firstDay.dateKey) : undefined;
  const leadingBlankCount = firstDate ? firstDate.getDay() : 0;
  const leadingCells: ActivityCalendarCell[] = Array.from(
    { length: leadingBlankCount },
    (_, index) => ({
      type: "blank",
      key: `leading-${index}`,
    }),
  );
  const dayCells: ActivityCalendarCell[] = days.map((day) => ({
    type: "day",
    day,
  }));
  const trailingBlankCount = (7 - ((leadingCells.length + dayCells.length) % 7)) % 7;
  const trailingCells: ActivityCalendarCell[] = Array.from(
    { length: trailingBlankCount },
    (_, index) => ({
      type: "blank",
      key: `trailing-${index}`,
    }),
  );

  return [...leadingCells, ...dayCells, ...trailingCells];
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

function getMissingDetails(
  values: ActivityEntryFormValues,
): readonly ActivityDetailRequirement[] {
  const missingDetails: ActivityDetailRequirement[] = [];

  if (shouldRequireSoldAllstatePremium(values) && values.soldAllstatePremium.trim() === "") {
    missingDetails.push({
      field: "soldAllstatePremium",
      label: "Needs SAI Premium",
      shortLabel: "SAI Premium",
    });
  }

  if (
    shouldRequireSoldNonAllstatePremium(values) &&
    values.soldNonAllstatePremium.trim() === ""
  ) {
    missingDetails.push({
      field: "soldNonAllstatePremium",
      label: "Needs Non-SAI Premium",
      shortLabel: "Non-SAI Premium",
    });
  }

  if (shouldRequireHouseholdDetail(values) && values.householdDetail.trim() === "") {
    missingDetails.push({
      field: "householdDetail",
      label: "Needs Household Detail",
      shortLabel: "Household Detail",
    });
  }

  return missingDetails;
}

function detailStatusLabel(day: ActivityDay): string {
  if (day.missingDetails.length === 1) {
    return day.missingDetails[0]?.label ?? "Needs detail";
  }

  if (day.missingDetails.length > 1) {
    return `${day.missingDetails.length} details needed`;
  }

  return day.detailStatus === "complete" ? "Complete" : "Not needed";
}

function calendarMetricSummaries(day: ActivityDay): readonly string[] {
  const metricSummaryFields: readonly ActivityNumericFieldKey[] = [
    "calls",
    "policyQuotes",
    "soldAllstateItems",
  ];

  return metricSummaryFields.flatMap((fieldKey) => {
    const rawValue = day.metrics[fieldKey].trim();
    const value = Number(rawValue);

    if (!rawValue || !Number.isFinite(value) || value <= 0) {
      return [];
    }

    const label =
      fieldKey === "calls"
        ? "calls"
        : fieldKey === "policyQuotes"
          ? "quotes"
          : "SAI";

    return [`${formatWhole(value)} ${label}`];
  });
}

function getRowStatus({
  detailStatus,
  dirty,
  isEditable,
  isToday,
  saveFailed,
  saveUnconfirmed,
  validation,
  values,
}: {
  detailStatus: ActivityDay["detailStatus"];
  dirty: boolean;
  isEditable: boolean;
  isToday: boolean;
  saveFailed: boolean;
  saveUnconfirmed: boolean;
  validation: ReturnType<typeof validateActivityEntryForm>;
  values: ActivityEntryFormValues;
}): ActivityRowStatus {
  if (!isEditable) {
    return "";
  }

  if (saveUnconfirmed) return "Unconfirmed";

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

export function buildActivityDays({
  drafts,
  monthDate,
  rows,
  saveFailedDateKeys,
  unconfirmedDateKeys,
  selectedRepId,
  todayDate,
}: {
  drafts: Record<string, ActivityEntryFormValues>;
  monthDate: Date;
  rows: readonly ActivityOfficialRow[];
  saveFailedDateKeys: readonly string[];
  unconfirmedDateKeys: readonly string[];
  selectedRepId: string;
  todayDate: string;
}): readonly ActivityDay[] {
  const rowsByDate = new Map(rows.map((row) => [row.date, row]));
  const saveFailedDateKeySet = new Set(saveFailedDateKeys);
  const unconfirmedDateKeySet = new Set(unconfirmedDateKeys);
  const today = todayDate;
  const todayKey = todayDate;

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
    const missingDetails = getMissingDetails(values);
    const detailRequired =
      shouldRequireSoldAllstatePremium(values) ||
      shouldRequireSoldNonAllstatePremium(values) ||
      shouldRequireHouseholdDetail(values);
    const detailStatus: ActivityDay["detailStatus"] =
      missingDetails.length > 0 ? "needs-detail" : detailRequired ? "complete" : "not-needed";
    const rowStatus = getRowStatus({
      detailStatus,
      dirty,
      isEditable,
      isToday: dateKey === todayDate,
      saveFailed: saveFailedDateKeySet.has(dateKey),
      saveUnconfirmed: unconfirmedDateKeySet.has(dateKey),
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
      baseline,
      householdDetail: values.householdDetail,
      detailStatus,
      missingDetails,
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

  if (day.rowStatus === "Changed" || day.rowStatus === "Needs detail" || day.rowStatus === "Unconfirmed") {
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

export function ActivityMonthSummary({
  monthDate,
  repId,
  rows,
  status,
}: {
  monthDate: Date;
  repId: RepId | undefined;
  rows: readonly ActivityOfficialRow[];
  status: ActivityRepositoryDurableStorageStatus;
}) {
  const summary = buildSavedActivityMonthSummary({
    activityReadState: status, monthDate, repId, rows,
  });
  const totals = summary.totals;

  return (
    <>
      <p className="activity-row-protected">
        {totals.kind === "computed"
          ? `Saved ${totals.productionActivityTruthSlice ? "Activity" : "preview Activity"} from ${summary.rows.length} day${summary.rows.length === 1 ? "" : "s"}. Draft edits are not included.`
          : totals.reason === "NO_DATA"
            ? "No activity entered for this month."
            : totals.detail}
      </p>
      <section className="activity-month-summary" aria-label="Saved month-to-date Activity totals">
        {summaryFields.map((fieldKey) => {
          const field = activityMetricFields.find((candidate) => candidate.key === fieldKey);

          return (
            <article key={fieldKey}>
              <span>{summaryFieldLabels[fieldKey] ?? field?.label ?? fieldKey}</span>
              <strong>{totals.kind === "computed"
                ? formatMetricValue(totals.value[fieldKey], fieldKey)
                : getPersonalValueLabel(totals)}</strong>
            </article>
          );
        })}
      </section>
    </>
  );
}

export function ActivityTableView({
  days,
  onChange,
  onNormalizePremium,
  onOpenHouseholdDetail,
  onSelectDay,
  selectedDayKey,
}: {
  days: readonly ActivityDay[];
  onChange: (dateKey: string, field: ActivityFieldKey, value: string) => void;
  onNormalizePremium: (
    dateKey: string,
    field: Extract<ActivityDetailFieldKey, "soldAllstatePremium" | "soldNonAllstatePremium">,
    value: string,
  ) => void;
  onOpenHouseholdDetail: (dateKey: string) => void;
  onSelectDay: (dateKey: string) => void;
  selectedDayKey: string;
}) {
  return (
    <div className="activity-table-wrap activity-month-table-wrap">
      <table className="activity-table activity-month-table">
        <thead>
          <tr>
            <th>Date</th>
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
                    id={getActivityFieldTargetId(day.repDateKey, "date")}
                    aria-describedby={issueMap.date ? getActivityFieldIssueId(day.repDateKey, "date") : undefined}
                    className="activity-date-button"
                    onClick={() => onSelectDay(day.dateKey)}
                    type="button"
                  >
                    <strong>{day.dateLabel}</strong>
                    <span>{day.dayOfWeek}</span>
                    {day.rowStatus ? (
                      <span className={statusClassName(day)}>{day.rowStatus}</span>
                    ) : null}
                  </button>
                  {issueMap.date ? (
                    <small className="activity-field-error" id={getActivityFieldIssueId(day.repDateKey, "date")}>
                      {issueMap.date}
                    </small>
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
                        id={getActivityFieldTargetId(day.repDateKey, field.key)}
                        aria-label={`${field.label} for ${day.dateLabel}`}
                        aria-invalid={issue ? "true" : undefined}
                        aria-describedby={issue ? getActivityFieldIssueId(day.repDateKey, field.key) : undefined}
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
                      {issue ? (
                        <small className="activity-field-error" id={getActivityFieldIssueId(day.repDateKey, field.key)}>
                          {issue}
                        </small>
                      ) : null}
                    </td>
                  );
                })}
                <td>
                  <ActivityDetailsCell
                    day={day}
                    onChange={onChange}
                    onNormalizePremium={onNormalizePremium}
                    onOpenHouseholdDetail={onOpenHouseholdDetail}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function ActivityCalendarView({
  days,
  onEditField,
  onOpenHouseholdDetail,
  onSelectDay,
  selectedDayKey,
}: {
  days: readonly ActivityDay[];
  onEditField: (dateKey: string, field: ActivityFieldKey) => void;
  onOpenHouseholdDetail: (dateKey: string) => void;
  onSelectDay: (dateKey: string) => void;
  selectedDayKey: string;
}) {
  const cells = buildCalendarCells(days);
  const selectedDay = days.find((day) => day.dateKey === selectedDayKey);

  return (
    <>
    <div className="activity-calendar-grid" aria-label="Calendar activity cards" role="grid">
      {weekdayHeaders.map((weekday) => (
        <div className="activity-calendar-weekday" key={weekday} role="columnheader">
          {weekday}
        </div>
      ))}
      {cells.map((cell) => {
        if (cell.type === "blank") {
          return (
            <div
              aria-hidden="true"
              className="activity-day-card activity-day-card--blank"
              key={cell.key}
            />
          );
        }

        const { day } = cell;
        const metricSummaries = calendarMetricSummaries(day);

        return (
          <button
            aria-selected={selectedDayKey === day.dateKey}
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
            role="gridcell"
            type="button"
          >
            <span className="activity-day-card__date">
              <strong>{day.dateLabel}</strong>
              <em>{day.dayOfWeek}</em>
            </span>
            {day.rowStatus ? (
              <span className={statusClassName(day)}>{day.rowStatus}</span>
            ) : null}
            {metricSummaries.length > 0 ? (
              <span className="activity-day-card__metrics">
                {metricSummaries.map((summary) => (
                  <span key={`${day.dateKey}-${summary}`}>{summary}</span>
                ))}
              </span>
            ) : null}
            {day.detailStatus === "needs-detail" ? (
              <span className="activity-day-card__detail">Needs details</span>
            ) : null}
          </button>
        );
      })}
    </div>
    {selectedDay ? (
      <section className="activity-calendar-selection" aria-label={`Selected day ${selectedDay.dateLabel}`}>
        <strong>Selected day: {selectedDay.dateLabel}</strong>
        {readOnlyMessage(selectedDay) ? <p>{readOnlyMessage(selectedDay)}</p> : null}
        <div className="activity-calendar-selection__actions">
          <button
            className="activity-secondary-button"
            onClick={() => onEditField(selectedDay.dateKey, selectedDay.isEditable ? "calls" : "date")}
            type="button"
          >
            {selectedDay.isEditable ? "Edit values" : "View values"}
          </button>
          {shouldShowHouseholdDetailAction(selectedDay) ? (
            <button className="activity-secondary-button" onClick={() => onOpenHouseholdDetail(selectedDay.dateKey)} type="button">
              Household Detail
            </button>
          ) : null}
        </div>
      </section>
    ) : null}
    </>
  );
}

function ActivityDurableStorageStatusNote({
  status,
}: {
  status: ActivityRepositoryDurableStorageStatus;
}) {
  const display = getActivityStorageStatusDisplay(status);

  return (
    <div className="activity-boundary-callout activity-product-note" role="status">
      <strong>{display.modeLabel}</strong>
      <p>
        {display.stateLabel} / {display.detail}
      </p>
    </div>
  );
}

function ActivityDetailsCell({
  day,
  onChange,
  onNormalizePremium,
  onOpenHouseholdDetail,
}: {
  day: ActivityDay;
  onChange: (dateKey: string, field: ActivityFieldKey, value: string) => void;
  onNormalizePremium: (
    dateKey: string,
    field: Extract<ActivityDetailFieldKey, "soldAllstatePremium" | "soldNonAllstatePremium">,
    value: string,
  ) => void;
  onOpenHouseholdDetail: (dateKey: string) => void;
}) {
  const issueMap = getFieldIssueMap(
    day.dirtyState.dirty && !day.validation.valid ? day.validation.issues : [],
  );
  const visiblePremiumFields = premiumDetailFields.filter((field) =>
    shouldShowPremiumInput(day.metrics, field.key),
  );
  const showHouseholdDetailAction = shouldShowHouseholdDetailAction(day);

  return (
    <div className="activity-details-cell">
      {visiblePremiumFields.length > 0 ? (
        <div className="activity-premium-detail-inputs">
          {visiblePremiumFields.map((field) => {
            const issue = issueMap[field.key];

            return (
              <label
                className="activity-premium-detail-field"
                key={`${day.dateKey}-${field.key}`}
              >
                <span>{field.label}</span>
                <input
                  id={getActivityFieldTargetId(day.repDateKey, field.key)}
                  aria-label={`${field.label} for ${day.dateLabel}`}
                  aria-invalid={issue ? "true" : undefined}
                  aria-describedby={issue ? getActivityFieldIssueId(day.repDateKey, field.key) : undefined}
                  className={[
                    "activity-premium-detail-input",
                    issue ? "activity-premium-detail-input--invalid" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  disabled={!day.isEditable}
                  inputMode="decimal"
                  onBlur={(event) =>
                    onNormalizePremium(day.dateKey, field.key, event.target.value)
                  }
                  onChange={(event) => onChange(day.dateKey, field.key, event.target.value)}
                  placeholder={field.placeholder}
                  type="text"
                  value={day.metrics[field.key]}
                />
                {issue ? (
                  <small className="activity-field-error" id={getActivityFieldIssueId(day.repDateKey, field.key)}>
                    {issue}
                  </small>
                ) : null}
              </label>
            );
          })}
        </div>
      ) : null}
      {showHouseholdDetailAction ? (
        <button
          className={
            shouldRequireHouseholdDetail(day.metrics) && day.householdDetail.trim() === ""
              ? "activity-household-detail-button activity-household-detail-button--warning"
              : "activity-household-detail-button"
          }
          onClick={() => onOpenHouseholdDetail(day.dateKey)}
          type="button"
        >
          HH detail
        </button>
      ) : null}
      {visiblePremiumFields.length === 0 && !showHouseholdDetailAction ? (
        <span className="activity-details-empty" aria-label="No details needed" />
      ) : null}
    </div>
  );
}

function HouseholdDetailDialog({
  day,
  onChange,
  onClose,
}: {
  day: ActivityDay;
  onChange: (dateKey: string, field: ActivityFieldKey, value: string) => void;
  onClose: () => void;
}) {
  const [value, setValue] = useState(day.householdDetail);
  const selectedReadOnlyMessage = readOnlyMessage(day);

  function saveHouseholdDetail() {
    onChange(day.dateKey, "householdDetail", value);
    onClose();
  }

  return (
    <div className="activity-detail-modal" role="presentation">
      <section
        aria-labelledby="activity-household-detail-title"
        aria-modal="true"
        className="activity-detail-modal__panel"
        role="dialog"
      >
        <div className="activity-detail-modal__heading">
          <div>
            <span>{day.dateLabel}</span>
            <h3 id="activity-household-detail-title">Household Detail</h3>
            <p>Household details are needed when Total Households Sold is 3 or more.</p>
          </div>
          <button className="activity-secondary-button" onClick={onClose} type="button">
            Close
          </button>
        </div>

        {selectedReadOnlyMessage ? (
          <div className="activity-read-only-note" role="note">
            {selectedReadOnlyMessage}
          </div>
        ) : null}

        <label
          className="activity-form-field activity-form-field--wide"
          htmlFor={getActivityFieldTargetId(day.repDateKey, "householdDetail")}
        >
          <span>Household Detail</span>
          <textarea
            disabled={!day.isEditable}
            id={getActivityFieldTargetId(day.repDateKey, "householdDetail")}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Household names or equivalent detail"
            value={value}
          />
        </label>

        <div className="activity-detail-modal__actions">
          <button
            className="august-button august-button--primary"
            disabled={!day.isEditable}
            onClick={saveHouseholdDetail}
            type="button"
          >
            Done
          </button>
          <button className="activity-secondary-button" onClick={onClose} type="button">
            Cancel
          </button>
        </div>
      </section>
    </div>
  );
}

export function ActivityChangeReview({
  activityReadState,
  changedDays,
  detailNeededCount,
  invalidCount,
  onDiscard,
  onEditField,
  onSave,
  reviewed,
  saveMessage,
  saving,
  saveBlocked,
  setReviewed,
}: {
  activityReadState: PersonalActivityReadState;
  changedDays: readonly ActivityDay[];
  detailNeededCount: number;
  invalidCount: number;
  onDiscard: () => void;
  onEditField: (dateKey: string, field: ActivityFieldKey) => void;
  onSave: () => void | Promise<void>;
  reviewed: boolean;
  saveMessage?: SaveMessage;
  saving: boolean;
  saveBlocked: boolean;
  setReviewed: (reviewed: boolean) => void;
}) {
  const hasChanges = changedDays.length > 0;
  const firstInvalidDay = changedDays.find((day) => !day.validation.valid);
  const firstIssue = firstInvalidDay?.validation.issues[0];

  return (
    <section
      className={[
        "activity-change-review",
        hasChanges ? "activity-change-review--active" : "activity-change-review--quiet",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby="activity-review-title"
    >
      <div className="activity-review-toolbar">
        <div>
          <span
            className={
              hasChanges
                ? "activity-status-pill activity-status-pill--warning"
                : "activity-status-pill"
            }
          >
            {hasChanges
              ? `${changedDays.length} day${changedDays.length === 1 ? "" : "s"} changed`
              : "No unsaved changes"}
          </span>
          <h3 id="activity-review-title">Save / Review Changes</h3>
          <p>
            {hasChanges && invalidCount > 0
              ? "Fix invalid values before saving. Missing detail fields are action items, not hard validation failures."
              : hasChanges && detailNeededCount > 0
                ? "Rows can save with missing details and will remain action-needed until completed."
                : hasChanges
                  ? "Review changed days before saving or discard the edits from this session."
                  : "Saved rows populate the month. Blank cells stay blank until you enter values."}
          </p>
        </div>
        {hasChanges ? (
          <div className="activity-review-actions">
            {firstInvalidDay && firstIssue ? (
              <button className="activity-secondary-button" disabled={saveBlocked} onClick={() => onEditField(firstInvalidDay.dateKey, firstIssue.field)} type="button">
                Fix first error
              </button>
            ) : null}
            <button
              className="august-button august-button--primary"
              disabled={saveBlocked}
              onClick={() => setReviewed(true)}
              type="button"
            >
              Review and save changes
            </button>
            <button className="activity-secondary-button" disabled={saveBlocked} onClick={onDiscard} type="button">
              Discard changes
            </button>
          </div>
        ) : null}
      </div>

      {saveMessage ? (
        <div
          className={`activity-save-message activity-save-message--${saveMessage.tone}`}
          role="status"
        >
          {saveMessage.text}
        </div>
      ) : null}

      {reviewed && hasChanges ? (
        <div className="activity-review-list">
          {changedDays.map((day) => (
            <article key={`review-${day.repDateKey}`}>
              {day.rowStatus ? (
                <span className={statusClassName(day)}>{day.rowStatus}</span>
              ) : null}
              <strong>{day.dateLabel}</strong>
              <dl className="activity-review-diff">
                {getActivityReviewChanges({ baseline: day.baseline, values: day.metrics, validation: day.validation, baselineReadState: activityReadState }).map((change) => (
                  <div key={change.field}>
                    <dt>
                      <button className="activity-review-field-link" disabled={saveBlocked} onClick={() => onEditField(day.dateKey, change.field)} type="button">
                        {change.label}
                      </button>
                    </dt>
                    <dd>
                      <span>Before: {change.before}</span><span>After: {change.after}</span>
                      {activityReadState.kind === "available" && change.before === change.after ? <span>Same value after formatting.</span> : null}
                    </dd>
                  </div>
                ))}
              </dl>
              {!day.validation.valid ? (
                <ul className="activity-review-errors" aria-label={`Errors for ${day.dateLabel}`}>
                  {day.validation.issues.map((issue) => (
                    <li key={issue.field}>
                      <button className="activity-review-field-link" disabled={saveBlocked} onClick={() => onEditField(day.dateKey, issue.field)} type="button">
                        {getActivityFieldLabel(issue.field)}: {issue.message}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : day.missingDetails.length > 0 ? (
                <small>{detailStatusLabel(day)} after save</small>
              ) : null}
            </article>
          ))}
        </div>
      ) : null}

      {reviewed && hasChanges ? (
        <div className="activity-form-actions">
          <button
            className="august-button august-button--primary"
            disabled={invalidCount > 0 || saveBlocked}
            onClick={onSave}
            type="button"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
          {invalidCount > 0 ? (
            <span className="activity-row-protected">
              Fix {invalidCount} changed day{invalidCount === 1 ? "" : "s"} before saving.
            </span>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export function ActivityEntryClient() {
  const authSession = useAuthSession();
  const [todayDate, setTodayDate] = useState(getTodayDateValue);
  useEffect(() => {
    const observer = observeAgencyCalendarDate(setTodayDate, {
      now: () => new Date(),
      schedule: (callback, delay) => window.setTimeout(callback, delay),
      cancel: (timer) => window.clearTimeout(timer),
    });
    const refreshVisible = () => {
      if (document.visibilityState === "visible") observer.refresh();
    };
    window.addEventListener("focus", observer.refresh);
    document.addEventListener("visibilitychange", refreshVisible);
    return () => {
      observer.stop();
      window.removeEventListener("focus", observer.refresh);
      document.removeEventListener("visibilitychange", refreshVisible);
    };
  }, []);
  const [viewMode, setViewMode] = useState<ActivityViewMode>("table");
  const [pendingFocus, setPendingFocus] = useState<(ActivityFieldNavigationTarget & { scopeKey: string }) | undefined>();
  const consumedFocus = useRef<typeof pendingFocus>(undefined);
  const [drafts, setDrafts] = useState<Record<string, ActivityEntryFormValues>>({});
  const [selectedDayKey, setSelectedDayKey] = useState(todayDate);
  const [householdDetailDayKey, setHouseholdDetailDayKey] = useState<string | undefined>();
  const [reviewed, setReviewed] = useState(false);
  const [saveMessage, setSaveMessage] = useState<SaveMessage | undefined>();
  const [saveFailedDateKeys, setSaveFailedDateKeys] = useState<readonly string[]>([]);
  const [unconfirmedDateKeys, setUnconfirmedDateKeys] = useState<readonly string[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveGate] = useState(createActivitySaveGate);
  const {
    createActivityRow,
    durableStorageStatus,
    listActivityRowsForRep,
    updateActivityRow,
  } =
    useActivityRepository();
  const personalRep = resolveAuthenticatedPersonalRepContext(authSession.state);
  const authenticatedContext = personalRep.kind === "resolved" ? personalRep.context : undefined;
  const currentRepId = (
    PRODUCTION_ACTIVITY_TRUTH_MODE
      ? authenticatedContext?.rep.id
      : currentRep?.id
  ) as RepId | undefined;
  const currentRepDisplayName = PRODUCTION_ACTIVITY_TRUTH_MODE
    ? authenticatedContext?.rep.displayName
    : currentRep?.displayName;
  const currentUserDisplayName = PRODUCTION_ACTIVITY_TRUTH_MODE
    ? authSession.state.kind === "authenticated" ? authSession.state.context.user.displayName : undefined
    : currentUser.displayName;
  const currentRepRows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const selectedMonth = useMemo(
    () => parseDateInput(getActivityVisibleMonthDate(todayDate, Object.keys(drafts), (date) =>
      saving || unconfirmedDateKeys.includes(date) || getDirtyFields(drafts[date],
        getInitialFormValues(currentRepRows.find((row) => row.date === date), date)).length > 0,
    )) ?? new Date(),
    [todayDate, drafts, currentRepRows, saving, unconfirmedDateKeys],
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
            unconfirmedDateKeys,
            selectedRepId: currentRepId,
            todayDate,
          })
        : [],
    [currentRepId, currentRepRows, drafts, saveFailedDateKeys, unconfirmedDateKeys, selectedMonth, todayDate],
  );
  const selectedDay = days.find((day) => day.dateKey === selectedDayKey) ?? days[0];
  const householdDetailDay = householdDetailDayKey
    ? days.find((day) => day.dateKey === householdDetailDayKey)
    : undefined;
  const changedDays = days.filter((day) => day.dirtyState.dirty);
  const invalidChangedDays = changedDays.filter((day) => !day.validation.valid);
  const changedDaysMissingDetails = changedDays.filter(
    (day) => day.missingDetails.length > 0,
  );

  const focusScopeKey = PRODUCTION_ACTIVITY_TRUTH_MODE
    ? getActivityRepositorySessionKey(authSession.state)
    : JSON.stringify(["preview", currentRepId]);
  useEffect(() => {
    if (!pendingFocus || consumedFocus.current === pendingFocus) return;
    const focusState = getActivityFieldFocusState(pendingFocus, {
      scopeKey: focusScopeKey, viewMode, detailDayKey: householdDetailDayKey,
    });
    if (focusState === "discard") {
      consumedFocus.current = pendingFocus;
      return;
    }
    if (focusState === "wait") return;
    focusActivityField(document, pendingFocus);
    consumedFocus.current = pendingFocus;
  }, [pendingFocus, viewMode, householdDetailDayKey, focusScopeKey]);

  function editDayField(dateKey: string, field: ActivityFieldKey) {
    const day = days.find((candidate) => candidate.dateKey === dateKey);
    if (!day) return;
    const target = getActivityFieldNavigationTarget({
      repDateKey: day.repDateKey, dateKey, field, editable: day.isEditable,
    });
    setSelectedDayKey(dateKey);
    setViewMode(target.viewMode);
    setHouseholdDetailDayKey(target.detailDayKey);
    setReviewed(false);
    setPendingFocus({ ...target, scopeKey: focusScopeKey });
  }

  function openHouseholdDetail(dateKey: string) {
    setSelectedDayKey(dateKey);
    setHouseholdDetailDayKey(dateKey);
  }

  const saveOutcomeUnconfirmed = unconfirmedDateKeys.length > 0 ||
    (durableStorageStatus.kind === "protected" && durableStorageStatus.reason === "WRITE_OUTCOME_UNCONFIRMED");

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
    if (!saveOutcomeUnconfirmed) setSaveMessage(undefined);
    setSaveFailedDateKeys((currentFailedDateKeys) =>
      currentFailedDateKeys.filter((failedDateKey) => failedDateKey !== dateKey),
    );
  }

  function normalizePremiumField(
    dateKey: string,
    field: Extract<ActivityDetailFieldKey, "soldAllstatePremium" | "soldNonAllstatePremium">,
    value: string,
  ) {
    updateDayField(dateKey, field, normalizePremiumInput(value));
  }

  function applyRepositoryResult(result: ActivityRepositoryWriteResult): boolean {
    if (!result.ok) {
      setSaveMessage({
        tone: "warning",
        text: getActivityWriteFailureDisplay(result),
      });
      return false;
    }

    return true;
  }

  async function saveChangedDays() {
    if (saveOutcomeUnconfirmed || saving) return;
    if (invalidChangedDays.length > 0) {
      setReviewed(true);
      setSaveMessage({
        tone: "warning",
        text: "Some changed days need correction before saving.",
      });
      return;
    }

    if (saveOutcomeUnconfirmed || !saveGate.tryBegin()) return;
    setSaving(true);
    try {
      let savedCount = 0;
      const confirmedDrafts: Record<string, ActivityEntryFormValues> = {};
      const failedDateKeys: string[] = [];
      const uncertainDates: string[] = [];
      for (const day of changedDays) {
        const input = {
          actor: currentUser, formValues: day.metrics,
          mapping: currentRepMapping, ownerRep: currentRep,
        };
        const result = day.existingRepositoryRow
          ? await updateActivityRow(day.existingRepositoryRow.id, input)
          : await createActivityRow(input);
        if (applyRepositoryResult(result)) {
          savedCount += 1;
          confirmedDrafts[day.dateKey] = day.metrics;
        } else if (!result.ok && result.protectedReason === "WRITE_OUTCOME_UNCONFIRMED") {
          uncertainDates.push(day.dateKey);
          break;
        } else {
          failedDateKeys.push(day.dateKey);
        }
      }
      setSaveFailedDateKeys(failedDateKeys);
      setUnconfirmedDateKeys(uncertainDates);
      if (savedCount > 0) {
        setDrafts((currentDrafts) => clearConfirmedActivityDrafts(currentDrafts, confirmedDrafts));
        setReviewed(false);
      }
      setSaveMessage({
        tone: failedDateKeys.length > 0 || uncertainDates.length > 0 ? "warning" : "safe",
        text: getActivityBatchSaveMessage(savedCount, failedDateKeys.length,
          uncertainDates.length, getActivityDisplayModeLabel()),
      });
    } finally {
      saveGate.end();
      setSaving(false);
    }
  }

  function discardChangedDays() {
    if (changedDays.length === 0 || saving || saveOutcomeUnconfirmed) {
      return;
    }

    setDrafts({});
    setSaveFailedDateKeys([]);
    setHouseholdDetailDayKey(undefined);
    setReviewed(false);
    setSaveMessage({
      tone: "safe",
      text: "Discarded unsaved Activity changes.",
    });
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
          <strong>{getActivityDisplayModeLabel()}</strong>
          <p>{getActivityDisplayModeDetail()}</p>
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
            {currentRepDisplayName} / {PRODUCTION_ACTIVITY_TRUTH_MODE ? "Own rep" : team ? team.name : "No team"} /{" "}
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
          <strong>{currentRepDisplayName}</strong>
          <p>
            {PRODUCTION_ACTIVITY_TRUTH_MODE ? "Own rep" : team ? team.name : "No team"} / {currentUserDisplayName} / {PRODUCTION_ACTIVITY_TRUTH_MODE ? "Rep" : role.label}
          </p>
        </div>
        <div className="activity-month-context">
          <span>Selected month</span>
          <strong>{formatMonthLabel(selectedMonth)}</strong>
          <p>{ACTIVITY_SELF_EDIT_WINDOW_LABEL}</p>
        </div>
        <div className="activity-month-context">
          <span>Save mode</span>
          <strong>{getActivityDisplayModeLabel()}</strong>
          <p>{getActivityStorageStatusDisplay(durableStorageStatus).stateLabel}</p>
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

      <ActivityDurableStorageStatusNote status={durableStorageStatus} />

      <ActivityMonthSummary
        monthDate={selectedMonth}
        repId={currentRepId}
        rows={currentRepRows}
        status={durableStorageStatus}
      />

      <ActivityChangeReview
        activityReadState={durableStorageStatus}
        changedDays={changedDays}
        detailNeededCount={changedDaysMissingDetails.length}
        invalidCount={invalidChangedDays.length}
        onDiscard={discardChangedDays}
        onEditField={editDayField}
        onSave={saveChangedDays}
        reviewed={reviewed}
        saveMessage={saveMessage}
        saving={saving}
        saveBlocked={saving || saveOutcomeUnconfirmed}
        setReviewed={setReviewed}
      />

      {viewMode === "table" ? (
        <ActivityTableView
          days={days}
          onChange={updateDayField}
          onNormalizePremium={normalizePremiumField}
          onOpenHouseholdDetail={openHouseholdDetail}
          onSelectDay={setSelectedDayKey}
          selectedDayKey={selectedDay.dateKey}
        />
      ) : (
        <ActivityCalendarView
          days={days}
          onEditField={editDayField}
          onOpenHouseholdDetail={openHouseholdDetail}
          onSelectDay={setSelectedDayKey}
          selectedDayKey={selectedDay.dateKey}
        />
      )}

      {householdDetailDay ? (
        <HouseholdDetailDialog
          day={householdDetailDay}
          key={householdDetailDay.dateKey}
          onChange={updateDayField}
          onClose={() => setHouseholdDetailDayKey(undefined)}
        />
      ) : null}
    </section>
  );
}
