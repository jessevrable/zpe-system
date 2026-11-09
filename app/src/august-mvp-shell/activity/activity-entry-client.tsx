"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CompetitionCountCell, CompetitionCountDayFields, CompetitionCountHeader, CompetitionCountStatus,
  navigateCompetitionCountGrid, useCompetitionActivity, type CompetitionActivityModel } from "../../competition/activity-client";
import { useAuthSession } from "../../auth";
import { resolveAuthenticatedPersonalRepContext } from "../../auth/personal-rep-context";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import { ActivityCalendarPlanningDialog, type CalendarPlanningMode } from "../../working-calendar/activity-calendar-planning-dialog";
import { getPersonalValueLabel } from "../stats/activity-read-state";
import type { PersonalActivityReadState } from "../stats/activity-read-state";
import { canLeaveAfterActivitySave, clearConfirmedActivityDrafts, createActivitySaveGate, getActivityEditableMonthKeys, getActivityRolloverSelection, getActivityBatchSaveMessage, getActivityDirtyFields as getDirtyFields, getActivityRepositorySessionKey } from "./activity-request-lifetime";
import { observeAgencyCalendarDate } from "./agency-calendar";
import { pushActivityHistoryGuard, useActivityHistoryCleanup } from "./activity-history-cleanup";
import { requestActivityDeparture } from "../../auth/activity-leave-request";
import { useActivityContextIntent } from "./activity-context-provider";
import { focusActivityContextDate } from "./activity-context-navigation";
import { listPendingActivity, readPendingActivity, recoveryRevisionMatches, removeMatchingPendingActivity,
  removePendingActivity, removeUserPendingActivity,
  writePendingActivity, type ActivityRecoveryRevision, type ActivityRecoveryScope } from "./activity-pending-recovery";
import {
  currentRep,
  currentRepMapping,
  currentUser,
  type RepId,
} from "../mvp-setup";
import {
  officialActivityRowToFormValues,
  useActivityRepository,
  type ActivityRepositoryDurableStorageStatus,
} from "./activity-repository";
import {
  getActivityStorageStatusDisplay,
  getActivityWriteFailureDisplay,
} from "./activity-display";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "./production-activity-truth-client";
import { buildSavedActivityMonthSummary } from "./saved-activity-summary";
import {
  activityFocusTodayEvent,
  focusActivityField,
  getActivityFieldIssueId,
  getActivityFieldLabel,
  getActivityFieldFocusState,
  getActivityFieldNavigationTarget,
  getActivityFieldTargetId,
  getActivityGridArrowTarget,
  getActivityReviewChanges,
  shouldNavigateActivityGridArrow,
  type ActivityFieldNavigationTarget,
} from "./activity-editing";
import {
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
  hasCompletedPremiumInput,
  hasPositiveActivityMetric,
  isBlankEquivalentNumericInput,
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
  isHoliday?: boolean;
  holidayName?: string;
  workingDateSelected?: boolean;
  workingHours?: number;
  isOOO?: boolean;
  availabilityBlocked?: boolean;
  verificationPaused?: boolean;
  visibilityProtected?: boolean;
  isEditable: boolean;
  readBlocked?: boolean;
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

type ActivityDraftOrigin = {
  row?: ActivityOfficialRow;
  baseline: ActivityEntryFormValues;
};

type ActivityDraftState = {
  drafts: Record<string, ActivityEntryFormValues>;
  origins: Record<string, ActivityDraftOrigin>;
};

const activityBeforeLeaveEvent = "zpe:activity-before-leave";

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
    step: "0.01",
  },
  {
    key: "soldNonAllstatePremium",
    label: "Non-SAI premium",
    placeholder: "SNAI premium",
    step: "0.01",
  },
] as const satisfies readonly {
  key: Extract<ActivityDetailFieldKey, "soldAllstatePremium" | "soldNonAllstatePremium">;
  label: string;
  placeholder: string;
  step: "0.01";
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

// Product descriptions follow the ACTIVE Activity metric catalog. Quotes intentionally
// has no definition until the agency approves its eligibility meaning.
const metricDescriptions: Partial<Record<ActivityNumericFieldKey, string>> = {
  calls: "Activity calls recorded for this rep and date.",
  talkTimeMinutes: "Minutes spent talking during activity call work.",
  soldPolicies: "Policies sold and recorded as completed outcomes.",
  soldAllstateItems: "Sold items classified as Allstate business.",
  soldNonAllstateItems: "Sold items classified as non-Allstate business.",
  soldAllstatePremium: "Premium associated with sold Allstate outcomes.",
  soldNonAllstatePremium: "Premium associated with sold non-Allstate outcomes.",
  totalHouseholdsSold: "Distinct households associated with sold activity.",
  bundledHouseholds: "Households recorded as bundled; qualification rules are not defined here.",
  financialServicesReferrals: "Financial services referrals recorded for this rep and date.",
};

function MetricHelp({ fieldKey, label, description }: {
  fieldKey: ActivityNumericFieldKey; label: string; description: string;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const [location, setLocation] = useState<{ top: number; left: number } | null>(null);
  const tooltipId = `activity-metric-tooltip-${fieldKey}`;
  const show = useCallback(() => {
    const rect = trigger.current?.getBoundingClientRect();
    if (!rect) return;
    setLocation({
      top: rect.bottom + 8 + 86 < window.innerHeight ? rect.bottom + 8 : Math.max(8, rect.top - 86),
      left: Math.max(8, Math.min(rect.left, window.innerWidth - 228)),
    });
  }, []);
  useEffect(() => {
    if (!location) return;
    function closeOutside(event: PointerEvent) {
      if (!trigger.current?.contains(event.target as Node)) setLocation(null);
    }
    function closeOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setLocation(null);
    }
    function closeOnScroll() { setLocation(null); }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", closeOnScroll, true);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", closeOnScroll, true);
    };
  }, [location]);
  return <>
    <button aria-describedby={location ? tooltipId : undefined} aria-label={`Definition of ${getActivityFieldLabel(fieldKey)}`}
      className="activity-metric-help" onBlur={() => setLocation(null)} onClick={show}
      onFocus={show} onMouseEnter={show}
      onMouseLeave={() => { if (document.activeElement !== trigger.current) setLocation(null); }}
      ref={trigger} type="button">{label}</button>
    {location ? createPortal(<span className="activity-metric-tooltip" id={tooltipId} role="tooltip"
      style={{ top: location.top, left: location.left }}>{description}</span>, document.body) : null}
  </>;
}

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
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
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

export function reconcileConfirmedActivityDraftState(
  current: ActivityDraftState,
  confirmedDrafts: Record<string, ActivityEntryFormValues>,
  confirmedRows: Record<string, ActivityOfficialRow>,
): ActivityDraftState {
  const drafts = clearConfirmedActivityDrafts(current.drafts, confirmedDrafts);
  const origins = { ...current.origins };
  for (const [date, row] of Object.entries(confirmedRows)) {
    if (drafts[date]) origins[date] = { row, baseline: getInitialFormValues(row, date) };
    else delete origins[date];
  }
  return { drafts, origins };
}

function hasAnyEnteredValue(values: ActivityEntryFormValues): boolean {
  return activityMetricFields.some((field) => values[field.key].trim() !== "") ||
    values.householdDetail.trim() !== "";
}

function getMissingDetails(
  values: ActivityEntryFormValues,
): readonly ActivityDetailRequirement[] {
  const missingDetails: ActivityDetailRequirement[] = [];

  if (shouldRequireSoldAllstatePremium(values) && !hasCompletedPremiumInput(values.soldAllstatePremium)) {
    missingDetails.push({
      field: "soldAllstatePremium",
      label: "Needs SAI Premium",
      shortLabel: "SAI Premium",
    });
  }

  if (
    shouldRequireSoldNonAllstatePremium(values) &&
    !hasCompletedPremiumInput(values.soldNonAllstatePremium)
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

function calendarMetricSummaries(day: ActivityDay): readonly { key: ActivityNumericFieldKey; label: string; value: string }[] {
  const metricSummaryFields = [
    { key: "calls", label: "Calls" },
    { key: "policyQuotes", label: "Quotes" },
    { key: "talkTimeMinutes", label: "Talk" },
    { key: "soldAllstateItems", label: "SAI" },
  ] as const;

  return metricSummaryFields.flatMap(({ key, label }) => {
    const rawValue = day.metrics[key].trim();
    const value = Number(rawValue);

    if (!rawValue || !Number.isFinite(value) || value <= 0) {
      return [];
    }

    return [{ key, label, value: `${formatWhole(value)}${key === "talkTimeMinutes" ? " min" : ""}` }];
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
  draftOrigins = {},
  holidays = [],
  selectedWorkingDateKeys = [],
  availability = [],
  administrative = false,
  dateEditable = () => true,
  protectedDateKeys = [],
  calendarAvailable = true,
  calendarPresentationAvailable = calendarAvailable,
  monthDate,
  readAvailable = true,
  readVerificationPending = false,
  rows,
  saveFailedDateKeys,
  unconfirmedDateKeys,
  selectedRepId,
  todayDate,
}: {
  drafts: Record<string, ActivityEntryFormValues>;
  draftOrigins?: Record<string, ActivityDraftOrigin>;
  holidays?: readonly { dateKey: string; name: string }[];
  selectedWorkingDateKeys?: readonly string[];
  availability?: readonly { dateKey: string; workingHours: number }[];
  administrative?: boolean;
  dateEditable?: (date: string) => boolean;
  protectedDateKeys?: readonly string[];
  calendarAvailable?: boolean;
  calendarPresentationAvailable?: boolean;
  monthDate: Date;
  readAvailable?: boolean;
  readVerificationPending?: boolean;
  rows: readonly ActivityOfficialRow[];
  saveFailedDateKeys: readonly string[];
  unconfirmedDateKeys: readonly string[];
  selectedRepId: string;
  todayDate: string;
}): readonly ActivityDay[] {
  const rowsByDate = new Map(rows.map((row) => [row.date, row]));
  const saveFailedDateKeySet = new Set(saveFailedDateKeys);
  const unconfirmedDateKeySet = new Set(unconfirmedDateKeys);
  const holidaysByDate = new Map(holidays.map((holiday) => [holiday.dateKey, holiday.name]));
  const selectedWorkingDates = new Set(selectedWorkingDateKeys);
  const hoursByDate = new Map(availability.map((item) => [item.dateKey, item.workingHours]));
  const protectedDates = new Set([...protectedDateKeys, ...saveFailedDateKeys, ...unconfirmedDateKeys]);
  const today = todayDate;
  const todayKey = todayDate;

  return getMonthDays(monthDate).map((date) => {
    const dateKey = toDateKey(date);
    const origin = draftOrigins[dateKey];
    const existingRepositoryRow = origin ? origin.row : rowsByDate.get(dateKey);
    const baseline = origin ? origin.baseline : getInitialFormValues(existingRepositoryRow, dateKey);
    const values = drafts[dateKey] ?? baseline;
    const dirtyFields = getDirtyFields(values, baseline);
    const dirty = dirtyFields.length > 0;
    const isFuture = dateKey > todayKey;
    const workingHours = hoursByDate.get(dateKey) ?? 8;
    const dateCalendarAvailable = calendarAvailable && Number.isFinite(workingHours) && workingHours >= 0 && workingHours <= 8;
    const knownCalendarPresentation = calendarPresentationAvailable && Number.isFinite(workingHours) && workingHours >= 0 && workingHours <= 8;
    const isOOO = knownCalendarPresentation && workingHours === 0;
    const dateAllowed = dateEditable(dateKey);
    const isEditable = readAvailable && dateAllowed && dateCalendarAvailable && !isOOO && !isFuture &&
      (administrative || isActivityDateInsideSelfEditWindow(dateKey, today));
    const validation = validateActivityEntryForm(values, today, { allowOlderExistingRowAmendment: administrative });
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
      isHoliday: holidaysByDate.has(dateKey),
      holidayName: holidaysByDate.get(dateKey),
      workingDateSelected: selectedWorkingDates.has(dateKey),
      workingHours: knownCalendarPresentation ? workingHours : undefined,
      isOOO,
      availabilityBlocked: !dateCalendarAvailable,
      verificationPaused: (readAvailable || readVerificationPending) && (!readAvailable || !dateCalendarAvailable) && knownCalendarPresentation && dateAllowed &&
        !isOOO && !isFuture && (administrative || isActivityDateInsideSelfEditWindow(dateKey, today)),
      visibilityProtected: !knownCalendarPresentation || protectedDates.has(dateKey),
      isEditable,
      readBlocked: !readAvailable || !dateAllowed,
      editState: !isEditable
        ? "review-only"
        : dirty
          ? "changed"
          : existingRepositoryRow && hasPositiveActivityMetric(existingRepositoryRow.values)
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

/** Off-month recovery is reviewable, but its calendar has not been verified by this workspace. */
export function buildActivityChangedDays({ selectedMonthKey, selectedDays, ...input }: {
  selectedMonthKey: string;
  selectedDays: readonly ActivityDay[];
} & Omit<Parameters<typeof buildActivityDays>[0], "monthDate" | "calendarAvailable" | "availability" | "holidays" | "selectedWorkingDateKeys">): readonly ActivityDay[] {
  const months = [...new Set([selectedMonthKey, ...Object.keys(input.drafts).map((date) => date.slice(0, 7))])];
  return months.flatMap((monthKey) => {
    if (monthKey === selectedMonthKey) return selectedDays;
    const monthDate = parseDateInput(`${monthKey}-01`);
    return monthDate ? buildActivityDays({ ...input, monthDate, calendarAvailable: false }) : [];
  }).filter((day) => day.dirtyState.dirty);
}

export function isUnusedWeekendDay(day: ActivityDay, revealedWeekendDateKeys: readonly string[]): boolean {
  return day.isWeekend && isUnusedNonWorkingDay(day, revealedWeekendDateKeys);
}

export function isNonWorkingActivityDay(day: ActivityDay): boolean {
  return day.isWeekend || day.isHoliday === true;
}

export function isUnusedNonWorkingDay(day: ActivityDay, revealedDateKeys: readonly string[]): boolean {
  const saved = day.existingRepositoryRow;
  const hasMeaningfulSavedContent = saved &&
    (hasPositiveActivityMetric(saved.values) || saved.householdDetail.trim().length > 0);
  return isNonWorkingActivityDay(day) && !day.readBlocked && !day.visibilityProtected &&
    !hasMeaningfulSavedContent && !day.workingDateSelected && !day.dirtyState.dirty &&
    !["Invalid", "Failed", "Unconfirmed", "Changed", "Needs detail"].includes(day.rowStatus) &&
    !revealedDateKeys.includes(day.dateKey);
}

export function getTodayEntryFocusKind(day: ActivityDay, revealedWeekendDateKeys: readonly string[]):
  "calls" | "weekend-action" | "month" {
  if (isUnusedNonWorkingDay(day, revealedWeekendDateKeys)) return "weekend-action";
  return day.isEditable ? "calls" : "month";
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

  if (day.readBlocked) return "Editing is paused while saved Activity is being verified.";
  if (day.availabilityBlocked) return "Editing is paused while availability is being verified.";
  if (day.isOOO) return "Out all day. Saved Activity stays in totals. Change availability to edit.";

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
      <p className={totals.kind === "computed" || totals.reason === "NO_DATA" ? "activity-month-summary-note" : "activity-row-protected"}>
        {totals.kind === "computed"
          ? `Saved Activity from ${summary.rows.length} day${summary.rows.length === 1 ? "" : "s"}. Unsaved edits are not included.`
          : totals.reason === "NO_DATA"
            ? "No saved activity this month."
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

function ActivityTableFocusBoundary({ days, children }: { days: readonly ActivityDay[]; children: ReactNode }) {
  const table = useRef<HTMLDivElement>(null);
  const focusedEditor = useRef<{ date: string; element: HTMLInputElement } | null>(null);
  useLayoutEffect(() => {
    const prior = focusedEditor.current;
    if (!prior) return;
    if (!prior.element.isConnected) { focusedEditor.current = null; return; }
    const day = days.find((day) => day.dateKey === prior.date);
    if (!prior.element.disabled) {
      if (day?.isEditable && document.activeElement === document.body) prior.element.focus({ preventScroll: true });
      return;
    }
    // A passive verification pause is not an OOO transition or a request to
    // navigate. Retain the user's editor intent without scrolling to a button.
    if (!day || day.readBlocked || day.availabilityBlocked || day.isEditable ||
      (document.activeElement !== prior.element && document.activeElement !== document.body)) return;
    const row = [...(table.current?.querySelectorAll<HTMLElement>("tr[data-activity-date]") ?? [])]
      .find((element) => element.dataset.activityDate === prior.date);
    (row?.querySelector<HTMLElement>(".activity-availability-change") ?? row?.querySelector<HTMLElement>(".activity-date-button"))?.focus({ preventScroll: true });
    focusedEditor.current = null;
  }, [days]);
  useEffect(() => {
    const clearOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !table.current?.contains(event.target)) focusedEditor.current = null;
    };
    document.addEventListener("pointerdown", clearOutside);
    return () => document.removeEventListener("pointerdown", clearOutside);
  }, []);
  return (
    <div className="activity-table-wrap activity-month-table-wrap" ref={table} onFocusCapture={(event) => {
      if (event.target instanceof HTMLInputElement) {
        const row = event.target.closest<HTMLElement>("tr[data-activity-date]");
        if (row?.dataset.activityDate) focusedEditor.current = { date: row.dataset.activityDate, element: event.target };
      } else focusedEditor.current = null;
    }} onBlurCapture={(event) => {
      if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) focusedEditor.current = null;
    }}>
      {children}
    </div>
  );
}

export function ActivityTableView({
  days,
  onChange,
  onNormalizePremium,
  onOpenHouseholdDetail,
  onSelectDay,
  selectedDayKey,
  onChangeAvailability,
  competitionCounts,
  onOpenDayDetail,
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
  onChangeAvailability?: (dateKey: string) => void;
  competitionCounts?: CompetitionActivityModel;
  onOpenDayDetail?: (dateKey: string) => void;
}) {
  function onGridArrow(
    event: KeyboardEvent<HTMLInputElement>, day: ActivityDay, field: ActivityNumericFieldKey,
  ) {
    if (competitionCounts?.columns.length && navigateCompetitionCountGrid(event)) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    const key = event.key as "ArrowLeft" | "ArrowRight" | "ArrowUp" | "ArrowDown";
    const input = event.currentTarget;
    if (!shouldNavigateActivityGridArrow({
      key, value: input.value, selectionStart: input.selectionStart, selectionEnd: input.selectionEnd,
    })) return;
    const target = getActivityGridArrowTarget({
      days, fields: tableFields.map((item) => item.key), dateKey: day.dateKey, field, key,
    });
    if (!target) return;
    const element = document.getElementById(getActivityFieldTargetId(target.repDateKey, target.field));
    if (!(element instanceof HTMLInputElement) || element.disabled) return;
    event.preventDefault();
    onSelectDay(target.dateKey);
    element.scrollIntoView({ block: "nearest", inline: "nearest" });
    element.focus({ preventScroll: true });
  }

  return (
    <ActivityTableFocusBoundary days={days}>
      <table className={`activity-table activity-month-table${competitionCounts?.columns.length ? " activity-month-table--competition" : ""}`}
        style={competitionCounts?.columns.length ? { minWidth: `${1100 + competitionCounts.columns.length * 100}px` } : undefined}>
        <thead>
          <tr>
            <th>Date</th>
            {tableFields.map((field) => (
              <th
                className={`activity-month-table__metric activity-month-table__metric--${field.key}`}
                key={field.key}
              >
                {metricDescriptions[field.key] ?
                  <MetricHelp description={metricDescriptions[field.key]!} fieldKey={field.key}
                    label={tableFieldLabels[field.key]} /> :
                  <span>{tableFieldLabels[field.key]}</span>}
              </th>
            ))}
            {competitionCounts?.columns.map((column) => <th className="activity-competition-count" key={`${column.contest.id}:${column.field.id}`}>
              <CompetitionCountHeader column={column} /></th>)}
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => {
            const hasCompetitionDetail = Boolean(onOpenDayDetail && competitionCounts?.snapshot?.contests.some((contest) =>
              contest.fields.length && day.dateKey >= contest.startDate && day.dateKey <= contest.endDate));
            const issueMap = getFieldIssueMap(
              day.dirtyState.dirty && !day.validation.valid ? day.validation.issues : [],
            );

            return (
              <tr
                className={[
                  day.isToday ? "activity-month-row--today" : "",
                  day.isWeekend ? "activity-month-row--weekend" : "",
                  day.isHoliday ? "activity-month-row--holiday" : "",
                  day.isOOO ? "activity-month-row--ooo" : "",
                  day.isFuture || !day.isEditable ? "activity-month-row--muted" : "",
                  day.dirtyState.dirty ? "activity-month-row--changed" : "",
                  selectedDayKey === day.dateKey ? "activity-month-row--selected" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                data-activity-date={day.dateKey}
                key={day.repDateKey}
              >
                <td>
                  <button
                    id={getActivityFieldTargetId(day.repDateKey, "date")}
                    aria-describedby={issueMap.date ? getActivityFieldIssueId(day.repDateKey, "date") : undefined}
                    className="activity-date-button"
                    onClick={() => { onSelectDay(day.dateKey); if (hasCompetitionDetail) onOpenDayDetail?.(day.dateKey); }}
                    tabIndex={hasCompetitionDetail ? 0 : -1}
                    title={day.holidayName}
                    type="button"
                  >
                    <strong>{day.dateLabel}</strong>
                    <span>{day.dayOfWeek}</span>
                    {day.rowStatus ? (
                      <span className={statusClassName(day)}>{day.rowStatus}</span>
                    ) : null}
                    {day.isOOO ? <span className="activity-availability-badge">OOO</span> :
                      day.workingHours !== undefined && day.workingHours < 8 ?
                        <span className="activity-availability-badge">{day.workingHours}h</span> : null}
                  </button>
                  {onChangeAvailability && (day.isOOO || (day.workingHours !== undefined && day.workingHours < 8)) ?
                    <button className="activity-availability-change" type="button"
                      aria-label={`Change availability for ${day.dateLabel}`}
                      onClick={() => onChangeAvailability(day.dateKey)}>Change availability</button> : null}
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
                        disabled={!day.isEditable && !day.verificationPaused}
                        readOnly={day.verificationPaused}
                        inputMode={field.inputMode}
                        onChange={(event) =>
                          day.isEditable && onChange(day.dateKey, field.key, event.target.value)
                        }
                        onKeyDown={(event) => onGridArrow(event, day, field.key)}
                        onBlur={(event) => {
                          if (!day.isEditable) return;
                          if (event.target.value && isBlankEquivalentNumericInput(event.target.value, field.kind)) {
                            onChange(day.dateKey, field.key, "");
                          }
                        }}
                        type="text"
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
                {competitionCounts?.columns.map((column) => <td className="activity-competition-count" key={`${column.contest.id}:${column.field.id}`}>
                  <CompetitionCountCell model={competitionCounts} column={column} dateKey={day.dateKey} editable={day.isEditable} /></td>)}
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
    </ActivityTableFocusBoundary>
  );
}

export function ActivityCalendarView({
  days,
  onAddWeekend,
  onOpenDay,
  revealedWeekendDateKeys = [],
  selectedDayKey,
}: {
  days: readonly ActivityDay[];
  onAddWeekend?: (dateKey: string) => void;
  onOpenDay: (dateKey: string) => void;
  revealedWeekendDateKeys?: readonly string[];
  selectedDayKey: string;
}) {
  const cells = buildCalendarCells(days);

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
        if (isUnusedNonWorkingDay(day, revealedWeekendDateKeys)) {
          return (
            <div className="activity-day-card activity-day-card--unused-weekend" data-activity-calendar-date={day.dateKey} key={day.repDateKey}>
              <strong title={day.holidayName}>{day.dateLabel}</strong>
              {day.isEditable && onAddWeekend ? (
                <button onClick={() => onAddWeekend(day.dateKey)} type="button">Add day</button>
              ) : day.isFuture ? null : <span>Not entered</span>}
            </div>
          );
        }
        const metricSummaries = calendarMetricSummaries(day);

        return (
          <button
            aria-selected={selectedDayKey === day.dateKey}
            className={[
              "activity-day-card",
              day.isToday ? "activity-day-card--today" : "",
              day.isWeekend ? "activity-day-card--weekend" : "",
              day.isHoliday ? "activity-day-card--holiday" : "",
              day.isFuture || !day.isEditable ? "activity-day-card--muted" : "",
              day.dirtyState.dirty ? "activity-day-card--changed" : "",
              selectedDayKey === day.dateKey ? "activity-day-card--selected" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            data-activity-calendar-date={day.dateKey}
            key={day.repDateKey}
            onClick={() => onOpenDay(day.dateKey)}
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
            {day.isOOO ? <span className="activity-availability-badge">OOO</span> :
              day.workingHours !== undefined && day.workingHours < 8 ?
                <span className="activity-availability-badge">{day.workingHours}h working</span> : null}
            {metricSummaries.length > 0 ? (
              <span className="activity-day-card__metrics">
                {metricSummaries.map((summary) => (
                  <span className="activity-day-card__metric" key={`${day.dateKey}-${summary.key}`}>
                    <span>{summary.label}</span><strong>{summary.value}</strong>
                  </span>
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
    </>
  );
}

function keepFocusInActivityDialog(event: KeyboardEvent<HTMLElement>, onClose: () => void) {
  if (event.key === "Escape") {
    event.preventDefault();
    onClose();
  }
  if (event.key !== "Tab") return;
  const controls = [...event.currentTarget.querySelectorAll<HTMLElement>(
    "button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled)",
  )];
  const first = controls[0];
  const last = controls.at(-1);
  if (!first || !last) return;
  if (event.shiftKey && (document.activeElement === first || !event.currentTarget.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !event.currentTarget.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

function WorkingDateControl({ day, disabled, pending, onSetWorkingDate }: {
  day: ActivityDay;
  disabled: boolean;
  pending: boolean;
  onSetWorkingDate: (dateKey: string, selected: boolean) => void;
}) {
  if (!isNonWorkingActivityDay(day) || !day.isEditable) return null;
  return <span className="activity-working-day-control">
    <span>{day.dateLabel} projection day</span>
    <button aria-label={`${day.workingDateSelected ? "Stop counting" : "Count"} ${day.dateLabel} as a projection workday`}
      aria-pressed={Boolean(day.workingDateSelected)} disabled={disabled || pending}
      onClick={() => onSetWorkingDate(day.dateKey, !day.workingDateSelected)} type="button">
      {pending ? "Saving day…" : day.workingDateSelected ? "Stop counting" : "Count day"}
    </button>
  </span>;
}

export function ActivityCalendarDayDialog({ day, onChange, onClose, onNormalizePremium, onReviewSave, onSave, saveDisabled, saveNeedsReview, saveStatusLabel, competitionCounts,
  onSetWorkingDate, onChangeAvailability, workingDateDisabled = true, workingDatePending = false }: {
  day: ActivityDay;
  onChange: (dateKey: string, field: ActivityFieldKey, value: string) => void;
  onClose: () => void;
  onNormalizePremium: (dateKey: string, field: Extract<ActivityDetailFieldKey, "soldAllstatePremium" | "soldNonAllstatePremium">, value: string) => void;
  onReviewSave: () => void;
  onSave?: () => void;
  saveDisabled?: boolean;
  saveNeedsReview: boolean;
  saveStatusLabel: string;
  onSetWorkingDate?: (dateKey: string, selected: boolean) => void;
  onChangeAvailability?: (dateKey: string) => void;
  workingDateDisabled?: boolean;
  workingDatePending?: boolean;
  competitionCounts?: CompetitionActivityModel;
}) {
  const dialog = useRef<HTMLElement>(null);
  useEffect(() => {
    const first = dialog.current?.querySelector<HTMLElement>("input:not(:disabled)") ??
      dialog.current?.querySelector<HTMLElement>("button");
    first?.focus({ preventScroll: true });
  }, [day.dateKey, day.isEditable]);
  useEffect(() => {
    if (!day.isEditable && dialog.current &&
        (!dialog.current.contains(document.activeElement) || document.activeElement?.matches(":disabled"))) {
      dialog.current.querySelector<HTMLElement>("button:not(:disabled)")?.focus({ preventScroll: true });
    }
  }, [day.isEditable]);
  const issues = getFieldIssueMap(day.dirtyState.dirty && !day.validation.valid ? day.validation.issues : []);
  const locked = readOnlyMessage(day);
  return (
    <div className="activity-detail-modal" role="presentation">
      <section aria-labelledby="activity-calendar-dialog-title" aria-modal="true" className="activity-detail-modal__panel activity-calendar-dialog"
        onKeyDown={(event) => keepFocusInActivityDialog(event, onClose)} ref={dialog} role="dialog">
        <div className="activity-detail-modal__heading">
          <div><h3 id="activity-calendar-dialog-title">{day.dateLabel} Activity</h3></div>
          <button className="activity-secondary-button" onClick={onClose} type="button">Close</button>
        </div>
        {locked ? <p className="activity-read-only-note" role="note">{locked}</p> : null}
        {onChangeAvailability && (day.isOOO || (day.workingHours !== undefined && day.workingHours < 8)) ?
          <button className="activity-secondary-button" onClick={() => onChangeAvailability(day.dateKey)} type="button">Change availability</button> : null}
        <div className="activity-calendar-dialog__fields">
          {tableFields.map((field) => (
            <label className="activity-calendar-dialog__field" key={field.key}>
              <span>{field.label}</span>
              <input aria-describedby={issues[field.key] ? getActivityFieldIssueId(day.repDateKey, field.key) : undefined}
                aria-invalid={issues[field.key] ? "true" : undefined} disabled={!day.isEditable}
                inputMode={field.inputMode} onBlur={(event) => {
                  if (event.target.value && isBlankEquivalentNumericInput(event.target.value, field.kind)) onChange(day.dateKey, field.key, "");
                }}
                onChange={(event) => onChange(day.dateKey, field.key, event.target.value)} type="text" value={day.metrics[field.key]} />
              {issues[field.key] ? <small className="activity-calendar-dialog__error" id={getActivityFieldIssueId(day.repDateKey, field.key)}>{issues[field.key]}</small> : null}
            </label>
          ))}
          {premiumDetailFields.filter((field) => shouldShowPremiumInput(day.metrics, field.key)).map((field) => (
            <label className="activity-calendar-dialog__field" key={field.key}>
              <span>{field.label}</span>
              <input aria-describedby={issues[field.key] ? getActivityFieldIssueId(day.repDateKey, field.key) : undefined}
                aria-invalid={issues[field.key] ? "true" : undefined} disabled={!day.isEditable} inputMode="decimal" step={field.step}
                onBlur={(event) => onNormalizePremium(day.dateKey, field.key, event.target.value)}
                onChange={(event) => onChange(day.dateKey, field.key, event.target.value)} type="text" value={day.metrics[field.key]} />
              {issues[field.key] ? <small className="activity-calendar-dialog__error" id={getActivityFieldIssueId(day.repDateKey, field.key)}>{issues[field.key]}</small> : null}
            </label>
          ))}
        </div>
        {shouldShowHouseholdDetailAction(day) ? (
          <label className="activity-calendar-dialog__field">
            <span>Household Detail</span>
            <textarea aria-describedby={issues.householdDetail ? getActivityFieldIssueId(day.repDateKey, "householdDetail") : undefined}
              aria-invalid={issues.householdDetail ? "true" : undefined} disabled={!day.isEditable}
              onChange={(event) => onChange(day.dateKey, "householdDetail", event.target.value)}
              value={day.metrics.householdDetail} />
            {issues.householdDetail ? <small className="activity-calendar-dialog__error" id={getActivityFieldIssueId(day.repDateKey, "householdDetail")}>{issues.householdDetail}</small> : null}
          </label>
        ) : null}
        {competitionCounts ? <CompetitionCountDayFields model={competitionCounts} dateKey={day.dateKey} editable={day.isEditable} /> : null}
        <div className="activity-calendar-dialog__footer">
          <span role="status">{saveStatusLabel}</span>
          {onSave ? <button className="august-button august-button--primary" disabled={saveDisabled}
            onClick={onSave} type="button">Save Activity</button> : null}
          {onSetWorkingDate ? <WorkingDateControl day={day} disabled={workingDateDisabled}
            pending={workingDatePending} onSetWorkingDate={onSetWorkingDate} /> : null}
          {saveNeedsReview ? <button className="activity-secondary-button" onClick={onReviewSave} type="button">Review save issue</button> : null}
        </div>
      </section>
    </div>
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
      <strong>{display.stateLabel}</strong>
      <p>{display.detail}</p>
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
                <span>{field.key === "soldAllstatePremium" ? "SAI $" : "Non-SAI $"}</span>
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
                  step={field.step}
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

export function HouseholdDetailDialog({
  day,
  onChange,
  onClose,
}: {
  day: ActivityDay;
  onChange: (dateKey: string, field: ActivityFieldKey, value: string) => void;
  onClose: () => void;
}) {
  const [value, setValue] = useState(day.householdDetail);
  const originalValue = useRef(day.householdDetail);
  const selectedReadOnlyMessage = readOnlyMessage(day);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => { window.requestAnimationFrame(() => { if (opener?.isConnected) opener.focus({ preventScroll: true }); }); };
  }, [day.repDateKey]);
  useEffect(() => {
    panel.current?.querySelector<HTMLElement>("textarea:not(:disabled), button")?.focus({ preventScroll: true });
  }, [day.repDateKey, day.isEditable]);

  function saveHouseholdDetail() {
    onClose();
  }

  function cancelHouseholdDetail() {
    if (value !== originalValue.current) onChange(day.dateKey, "householdDetail", originalValue.current);
    onClose();
  }

  return (
    <div className="activity-detail-modal" role="presentation">
      <section
        aria-labelledby="activity-household-detail-title"
        aria-modal="true"
        className="activity-detail-modal__panel"
        role="dialog"
        ref={panel}
        onKeyDown={(event) => keepFocusInActivityDialog(event, cancelHouseholdDetail)}
      >
        <div className="activity-detail-modal__heading">
          <div>
            <span>{day.dateLabel}</span>
            <h3 id="activity-household-detail-title">Household Detail</h3>
            <p>Household details are needed when Total Households Sold is 3 or more.</p>
          </div>
          <button className="activity-secondary-button" onClick={cancelHouseholdDetail} type="button">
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
            onChange={(event) => {
              setValue(event.target.value);
              onChange(day.dateKey, "householdDetail", event.target.value);
            }}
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
          <button className="activity-secondary-button" onClick={cancelHouseholdDetail} type="button">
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
  discardBlocked,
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
  discardBlocked?: boolean;
  invalidCount: number;
  onDiscard: () => void;
  onEditField: (dateKey: string, field: ActivityFieldKey) => void;
  onSave: () => void | Promise<unknown>;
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
            <button className="activity-secondary-button" disabled={discardBlocked ?? saveBlocked} onClick={onDiscard} type="button">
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

      {(reviewed || invalidCount > 0) && hasChanges ? (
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

export function ActivityEntryClient({ embeddedToday = false, embeddedOpen = false, onEmbeddedClose }: {
  embeddedToday?: boolean; embeddedOpen?: boolean; onEmbeddedClose?: () => void;
} = {}) {
  const contextIntent = useActivityContextIntent();
  const contextIntentRef = useRef(contextIntent);
  useLayoutEffect(() => { contextIntentRef.current = contextIntent; }, [contextIntent]);
  const [contextNotice, setContextNotice] = useState<string>();
  const handledContextIntent = useRef("");
  const [contextFocus, setContextFocus] = useState<{ key: string; scope: string; month: string; date: string }>();
  const cleanupHistorySentinel = useActivityHistoryCleanup();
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
  const [draftState, setDraftState] = useState<ActivityDraftState>({ drafts: {}, origins: {} });
  const { drafts, origins: draftOrigins } = draftState;
  const editRevisionRef = useRef(0);
  const [lastEditedAtByDate, setLastEditedAtByDate] = useState<Record<string, number>>({});
  const [recoveryReadyScope, setRecoveryReadyScope] = useState<string>();
  const [recoveredConflictOrigins, setRecoveredConflictOrigins] = useState<Record<string, ActivityRecoveryRevision>>({});
  const [confirmedRecoveryCleanup, setConfirmedRecoveryCleanup] = useState<{
    scopeKey: string;
    drafts: Record<string, ActivityEntryFormValues>;
  }>();
  const ownedPendingSnapshots = useRef<Record<string, {
    scopeKey: string;
    values: ActivityEntryFormValues;
    updatedAt: number;
  }>>({});
  const previousAuthorizedScope = useRef<ActivityRecoveryScope | undefined>(undefined);
  const [selectedMonthKey, setSelectedMonthKey] = useState(() => todayDate.slice(0, 7));
  const previousTodayDate = useRef(todayDate);
  const handledTodayFocusRequest = useRef(-1);
  const handledTodayFocusScope = useRef("");
  const protectedTodayFocusRequest = useRef(-1);
  const protectedTodayFocusScope = useRef("");
  const [todayFocusRequest, setTodayFocusRequest] = useState(0);
  const navigationGeneration = useRef(0);
  const navigationContext = useRef({ month: selectedMonthKey, todayMonth: todayDate.slice(0, 7),
    pendingCounts: false, request: todayFocusRequest, scope: "" });
  const queueNavigationFrame = useCallback((apply: () => void) => {
    const generation = navigationGeneration.current;
    let cancelled = false;
    const frame = window.requestAnimationFrame(function activityNavigationFrame() {
      if (!cancelled && generation === navigationGeneration.current) apply();
    });
    return () => { cancelled = true; window.cancelAnimationFrame(frame); };
  }, []);
  const [selectedDayKey, setSelectedDayKey] = useState(todayDate);
  const [revealedWeekendDateKeys, setRevealedWeekendDateKeys] = useState<readonly string[]>([]);
  const [planningDialog, setPlanningDialog] = useState<{ mode: CalendarPlanningMode; scope: string; dates?: string[] } | null>(null);
  const [calendarDialogDayKey, setCalendarDialogDayKey] = useState<string | undefined>(embeddedToday ? todayDate : undefined);
  const previousEmbeddedOpen = useRef(embeddedOpen);
  useEffect(() => {
    if (embeddedToday && embeddedOpen && !previousEmbeddedOpen.current) setCalendarDialogDayKey(todayDate);
    previousEmbeddedOpen.current = embeddedOpen;
  }, [embeddedToday, embeddedOpen, todayDate]);
  const [actionsOpen, setActionsOpen] = useState(false);
  const actionsAnchor = useRef<HTMLDivElement>(null);
  const actionsTrigger = useRef<HTMLButtonElement>(null);
  const dialogReturnFocus = useRef<HTMLElement | null>(null);
  const departureDialog = useRef<HTMLElement>(null);
  const suspendedDialog = useRef<{ scopeKey: string; calendarDayKey?: string; actions: boolean; householdDayKey?: string;
    opener: HTMLElement | null } | null>(null);
  useEffect(() => {
    if (!actionsOpen) return;
    function dismissOutside(event: PointerEvent | FocusEvent) {
      if (event.target instanceof Node && !actionsAnchor.current?.contains(event.target)) setActionsOpen(false);
    }
    function dismissOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setActionsOpen(false);
      actionsTrigger.current?.focus({ preventScroll: true });
    }
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [actionsOpen]);
  const [householdDetailDayKey, setHouseholdDetailDayKey] = useState<string | undefined>();
  const [reviewed, setReviewed] = useState(false);
  const [saveMessage, setSaveMessage] = useState<SaveMessage | undefined>();
  const refusePendingMonthChange = useCallback((month: string) => {
    const context = navigationContext.current;
    if (!context.pendingCounts || context.month === month) return false;
    setSaveMessage({ tone: "warning", text: "Save, confirm or discard pending competition counts before changing month." });
    return true;
  }, []);
  const refusePendingTodayMonthChange = useCallback(() => {
    const context = navigationContext.current;
    if (!refusePendingMonthChange(context.todayMonth)) return false;
    navigationGeneration.current += 1;
    handledTodayFocusRequest.current = context.request;
    handledTodayFocusScope.current = context.scope;
    return true;
  }, [refusePendingMonthChange]);
  const requestTodayFocus = useCallback(() => {
    if (refusePendingTodayMonthChange()) return;
    navigationGeneration.current += 1;
    setContextFocus(undefined);
    setTodayFocusRequest((count) => count + 1);
  }, [refusePendingTodayMonthChange]);
  const [saveFailedDateKeys, setSaveFailedDateKeys] = useState<readonly string[]>([]);
  const [unconfirmedDateKeys, setUnconfirmedDateKeys] = useState<readonly string[]>([]);
  const [conflictedDateKeys, setConflictedDateKeys] = useState<readonly string[]>([]);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pendingDeparture, setPendingDeparture] = useState<(() => void | Promise<void>) | undefined>();
  const queryDeparture = useRef<{ key: string; scope: string; action: () => void } | undefined>(undefined);
  const allowDepartureRef = useRef(false);
  const historyGuardRef = useRef<{ marker: string; state: object; url: string; restoration: ScrollRestoration } | undefined>(undefined);
  const [saveGate] = useState(createActivitySaveGate);
  const {
    createActivityRow,
    durableStorageStatus,
    listActivityRowsForRep,
    refreshActivityRows,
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
  const workingCalendar = useWorkingCalendar({ monthKey: selectedMonthKey,
    enabled: PRODUCTION_ACTIVITY_TRUTH_MODE && Boolean(currentRepId) });
  const calendarReady = !PRODUCTION_ACTIVITY_TRUTH_MODE || workingCalendar.status === "ready";
  const competitionCounts = useCompetitionActivity({ agencyId: authenticatedContext?.agencyId,
    userId: authenticatedContext?.userId, repId: currentRepId, ownRepId: currentRepId, monthKey: selectedMonthKey,
    enabled: PRODUCTION_ACTIVITY_TRUTH_MODE && Boolean(authenticatedContext && currentRepId),
    canEditDate: (date) => calendarReady && !workingCalendar.pending && durableStorageStatus.kind === "available" && !refreshing &&
      isActivityDateInsideSelfEditWindow(date, todayDate) && date <= todayDate &&
      !workingCalendar.snapshot?.availability.some((item) => item.dateKey === date && item.workingHours === 0) });
  const currentRepRows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const recoveryScope = useMemo(() => authSession.state.kind === "authenticated" && currentRepId &&
    PRODUCTION_ACTIVITY_TRUTH_MODE ? {
      agencyId: authSession.state.context.user.agencyId,
      userId: authSession.state.context.user.id,
      repId: currentRepId,
    } : undefined, [authSession.state, currentRepId]);
  const recoveryScopeKey = recoveryScope ? JSON.stringify([
    recoveryScope.agencyId, recoveryScope.userId, recoveryScope.repId,
  ]) : undefined;
  const clearOwnedPending = useCallback((date: string, resolvedValues?: ActivityEntryFormValues): void => {
    const snapshot = ownedPendingSnapshots.current[date];
    if (!snapshot || !recoveryScope || snapshot.scopeKey !== recoveryScopeKey ||
        (resolvedValues && !Object.keys(resolvedValues).every((field) =>
          resolvedValues[field as keyof ActivityEntryFormValues] ===
            snapshot.values[field as keyof ActivityEntryFormValues]))) return;
    removeMatchingPendingActivity(window.localStorage, { ...recoveryScope, date },
      snapshot.values, snapshot.updatedAt);
    delete ownedPendingSnapshots.current[date];
  }, [recoveryScope, recoveryScopeKey]);
  useEffect(() => {
    if (!recoveryScope || !recoveryScopeKey) return;
    const prior = previousAuthorizedScope.current;
    if (prior && JSON.stringify([prior.agencyId, prior.userId, prior.repId]) !== recoveryScopeKey) {
      if (prior.userId !== recoveryScope.userId || prior.agencyId !== recoveryScope.agencyId) {
        try { removeUserPendingActivity(window.localStorage, prior.agencyId, prior.userId); } catch { /* best effort */ }
      }
      setDraftState({ drafts: {}, origins: {} });
      setConflictedDateKeys([]);
      setRecoveredConflictOrigins({});
      setConfirmedRecoveryCleanup(undefined);
      setUnconfirmedDateKeys([]);
      setSaveFailedDateKeys([]);
      setRecoveryReadyScope(undefined);
    }
    previousAuthorizedScope.current = { ...recoveryScope, date: "" };
  }, [recoveryScope, recoveryScopeKey]);
  useEffect(() => {
    if (!recoveryScope || !recoveryScopeKey || recoveryReadyScope === recoveryScopeKey ||
        durableStorageStatus.kind !== "available" || refreshing) return;
    try {
      const recovered = listPendingActivity(window.localStorage,
        recoveryScope.agencyId, recoveryScope.userId, recoveryScope.repId);
      const restored: Record<string, ActivityEntryFormValues> = {};
      const origins: Record<string, ActivityDraftOrigin> = {};
      const conflicts: string[] = [];
      const conflictOrigins: Record<string, ActivityRecoveryRevision> = {};
      for (const item of recovered) {
        if (!isActivityDateInsideSelfEditWindow(item.scope.date, todayDate)) {
          removePendingActivity(window.localStorage, item.scope);
          continue;
        }
        const row = currentRepRows.find((candidate) => candidate.date === item.scope.date);
        const baseline = getInitialFormValues(row, item.scope.date);
        if (getDirtyFields(item.values, baseline).length === 0) {
          removePendingActivity(window.localStorage, item.scope);
          continue;
        }
        restored[item.scope.date] = item.values;
        ownedPendingSnapshots.current[item.scope.date] = {
          scopeKey: recoveryScopeKey, values: item.values, updatedAt: item.updatedAt,
        };
        origins[item.scope.date] = { row, baseline };
        if (!recoveryRevisionMatches(row, item.origin)) {
          conflicts.push(item.scope.date);
          conflictOrigins[item.scope.date] = item.origin;
        }
      }
      const frame = window.requestAnimationFrame(() => {
        if (Object.keys(restored).length > 0) {
          setDraftState((current) => ({
            drafts: { ...restored, ...current.drafts },
            origins: { ...origins, ...current.origins },
          }));
          setConflictedDateKeys((current) => [...new Set([...current, ...conflicts])]);
          setRecoveredConflictOrigins((current) => ({ ...current, ...conflictOrigins }));
          setSaveMessage({ tone: "warning", text: conflicts.length > 0
            ? "Pending entries were recovered on this device. Saved values changed; review each conflict before saving."
            : "Pending entries were recovered on this device. Check them while autosave confirms the latest values." });
        }
        setRecoveryReadyScope(recoveryScopeKey);
      });
      return () => window.cancelAnimationFrame(frame);
    } catch {
      const frame = window.requestAnimationFrame(() => {
        setSaveMessage({ tone: "warning", text: "Device recovery storage is unavailable. Keep this tab open until your entries are confirmed saved." });
        setRecoveryReadyScope(recoveryScopeKey);
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [recoveryScope, recoveryScopeKey, recoveryReadyScope, durableStorageStatus.kind, refreshing, currentRepRows, todayDate]);
  const editableMonthKeys = useMemo(() => getActivityEditableMonthKeys(todayDate), [todayDate]);
  const selectedMonth = useMemo(
    () => parseDateInput(`${selectedMonthKey}-01`) ?? new Date(), [selectedMonthKey],
  );
  useEffect(() => {
    const priorToday = previousTodayDate.current;
    if (priorToday === todayDate) return;
    const pendingPriorMonthDraft = (competitionCounts.hasPending && selectedMonthKey === priorToday.slice(0, 7)) || Object.keys(drafts).some((key) =>
      key.startsWith(`${priorToday.slice(0, 7)}-`) && getDirtyFields(drafts[key],
        draftOrigins[key]?.baseline ?? getInitialFormValues(currentRepRows.find((row) => row.date === key), key)).length > 0);
    const selection = getActivityRolloverSelection({
      previousToday: priorToday, today: todayDate, selectedMonthKey, selectedDayKey,
      pendingPriorMonthDraft,
    });
    return queueNavigationFrame(() => {
      previousTodayDate.current = todayDate;
      if (selection.monthKey !== selectedMonthKey && refusePendingMonthChange(selection.monthKey)) return;
      if (selection.monthKey !== selectedMonthKey) setSelectedMonthKey(selection.monthKey);
      if (selection.dayKey !== selectedDayKey) setSelectedDayKey(selection.dayKey);
    });
  }, [todayDate, selectedMonthKey, selectedDayKey, drafts, draftOrigins, currentRepRows, queueNavigationFrame, competitionCounts.hasPending, refusePendingMonthChange]);
  const days = useMemo(
    () =>
      currentRepId
        ? buildActivityDays({
            drafts,
            draftOrigins,
            holidays: workingCalendar.snapshot?.holidays,
            availability: workingCalendar.snapshot?.availability,
            selectedWorkingDateKeys: workingCalendar.snapshot?.selections.filter((item) => item.selected).map((item) => item.dateKey),
            protectedDateKeys: [...competitionCounts.protectedDates, ...conflictedDateKeys, ...workingCalendar.pendingDates, ...(workingCalendar.pendingDate ? [workingCalendar.pendingDate] : [])],
            calendarAvailable: calendarReady,
            calendarPresentationAvailable: !PRODUCTION_ACTIVITY_TRUTH_MODE || Boolean(workingCalendar.snapshot),
            monthDate: selectedMonth,
            readAvailable: !PRODUCTION_ACTIVITY_TRUTH_MODE ||
              (durableStorageStatus.kind === "available" && !refreshing),
            readVerificationPending: PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind === "available" && refreshing,
            rows: currentRepRows,
            saveFailedDateKeys,
            unconfirmedDateKeys,
            selectedRepId: currentRepId,
            todayDate,
          })
        : [],
    [currentRepId, currentRepRows, drafts, draftOrigins, durableStorageStatus.kind, refreshing, saveFailedDateKeys, unconfirmedDateKeys, selectedMonth, todayDate,
      workingCalendar.snapshot, workingCalendar.pendingDate, workingCalendar.pendingDates, conflictedDateKeys, calendarReady, competitionCounts.protectedDates],
  );
  const visibleTableDays = days.filter((day) => !isUnusedNonWorkingDay(day, revealedWeekendDateKeys));
  const selectableMonths = [...new Set([
    selectedMonthKey, ...editableMonthKeys, ...currentRepRows.map((row) => row.date.slice(0, 7)),
    ...Object.keys(drafts).map((date) => date.slice(0, 7)),
  ])].sort().reverse();
  const selectedDay = days.find((day) => day.dateKey === selectedDayKey) ??
    days.find((day) => day.dateKey === todayDate) ?? days[0];
  const householdDetailDay = householdDetailDayKey
    ? days.find((day) => day.dateKey === householdDetailDayKey)
    : undefined;
  const changedDays = currentRepId ? buildActivityChangedDays({
    selectedMonthKey, selectedDays: days, drafts, draftOrigins,
    readAvailable: !PRODUCTION_ACTIVITY_TRUTH_MODE || (durableStorageStatus.kind === "available" && !refreshing),
    rows: currentRepRows, saveFailedDateKeys, unconfirmedDateKeys, selectedRepId: currentRepId, todayDate,
  }) : [];
  useEffect(() => {
    if (!recoveryScope || recoveryReadyScope !== recoveryScopeKey) return;
    let warningTimer: number | undefined;
    try {
      const pendingDates = new Set<string>();
      for (const [date, values] of Object.entries(drafts)) {
        const row = currentRepRows.find((candidate) => candidate.date === date);
        const origin = draftOrigins[date];
        if (getDirtyFields(values, getInitialFormValues(row, date)).length === 0) continue;
        pendingDates.add(date);
        const scope = { ...recoveryScope, date };
        const existing = readPendingActivity(window.localStorage, scope);
        const sameValues = existing && Object.keys(values).every((field) =>
          existing.values[field as keyof ActivityEntryFormValues] ===
            values[field as keyof ActivityEntryFormValues]);
        if (sameValues || (existing && existing.updatedAt >= (lastEditedAtByDate[date] ?? 0))) continue;
        const updatedAt = Date.now();
        writePendingActivity(window.localStorage, {
          scope, values,
          origin: Object.hasOwn(recoveredConflictOrigins, date) ? recoveredConflictOrigins[date] : origin?.row ? {
            id: origin.row.id, updatedAt: origin.row.updatedAt, editCount: origin.row.editCount,
          } : null,
          updatedAt,
        });
        ownedPendingSnapshots.current[date] = { scopeKey: recoveryScopeKey!, values, updatedAt };
      }
      for (const [date, snapshot] of Object.entries(ownedPendingSnapshots.current)) {
        if (snapshot.scopeKey === recoveryScopeKey && !pendingDates.has(date)) clearOwnedPending(date);
      }
    } catch {
      warningTimer = window.setTimeout(() => setSaveMessage({ tone: "warning",
        text: "Device recovery storage is unavailable. Keep this tab open until your entries are confirmed saved." }), 0);
    }
    return () => { if (warningTimer !== undefined) window.clearTimeout(warningTimer); };
  }, [drafts, draftOrigins, recoveredConflictOrigins, currentRepRows, recoveryScope,
    recoveryScopeKey, recoveryReadyScope, lastEditedAtByDate, clearOwnedPending]);
  const saveOutcomeUnconfirmed = unconfirmedDateKeys.length > 0 ||
    (durableStorageStatus.kind === "protected" && durableStorageStatus.reason === "WRITE_OUTCOME_UNCONFIRMED");
  const recoveryCleanupNeeded = !!confirmedRecoveryCleanup && confirmedRecoveryCleanup.scopeKey === recoveryScopeKey &&
    Object.keys(confirmedRecoveryCleanup.drafts).length > 0;
  const departureNeeded = changedDays.length > 0 || saveOutcomeUnconfirmed || saving || refreshing || recoveryCleanupNeeded || competitionCounts.hasPending;
  useEffect(() => {
    function requestDeparture(event: Event) {
      if (!departureNeeded || allowDepartureRef.current) return;
      const request = event as CustomEvent<{ continueNavigation?: () => void | Promise<void> }>;
      const continueNavigation = request.detail?.continueNavigation;
      if (typeof continueNavigation !== "function") return;
      if (continueNavigation !== queryDeparture.current?.action) queryDeparture.current = undefined;
      event.preventDefault();
      setPendingDeparture(() => continueNavigation);
    }
    window.addEventListener(activityBeforeLeaveEvent, requestDeparture);
    return () => window.removeEventListener(activityBeforeLeaveEvent, requestDeparture);
  }, [departureNeeded]);
  useEffect(() => {
    if (!departureNeeded) return;
    function warnBeforeUnload(event: BeforeUnloadEvent) {
      if (allowDepartureRef.current) return;
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => window.removeEventListener("beforeunload", warnBeforeUnload);
  }, [departureNeeded]);
  useEffect(() => {
    if (!departureNeeded) {
      const guard = historyGuardRef.current;
      historyGuardRef.current = undefined;
      if (guard && !allowDepartureRef.current && window.history.state?.__zpeActivityGuard === guard.marker) {
        cleanupHistorySentinel(guard.restoration);
      }
      return;
    }
    const navigation = (window as Window & { navigation?: { canGoBack?: boolean } }).navigation;
    if (window.history.length <= 1 || navigation?.canGoBack === false) return;
    if (!historyGuardRef.current) {
      const marker = crypto.randomUUID();
      const currentState = window.history.state;
      const state = { ...(currentState && typeof currentState === "object" ? currentState : {}),
        __zpeActivityGuard: marker };
      const restoration = window.history.scrollRestoration;
      historyGuardRef.current = { marker, state, url: window.location.href, restoration };
      pushActivityHistoryGuard(state, window.location.href, restoration);
    }
    function guardHistoryNavigation(event: PopStateEvent) {
      const guard = historyGuardRef.current;
      if (!guard || allowDepartureRef.current || window.history.state?.__zpeActivityGuard === guard.marker) return;
      // Keep Next from treating even a same-URL sentinel pop as a completed route change.
      event.stopImmediatePropagation();
      queryDeparture.current = undefined;
      pushActivityHistoryGuard(guard.state, guard.url, guard.restoration);
      setPendingDeparture(() => () => {
        allowDepartureRef.current = true;
        window.history.go(-2);
      });
    }
    window.addEventListener("popstate", guardHistoryNavigation, true);
    return () => window.removeEventListener("popstate", guardHistoryNavigation, true);
  }, [departureNeeded, cleanupHistorySentinel]);

  function currentDepartureIntent(): boolean {
    const query = queryDeparture.current;
    if (!query) return true;
    if (contextIntentRef.current.kind === "requested" && contextIntentRef.current.key === query.key &&
      navigationContext.current.scope === query.scope) return true;
    queryDeparture.current = undefined; setPendingDeparture(undefined);
    setContextNotice("This Activity link changed. Your pending entries are unchanged.");
    return false;
  }

  async function continueDeparture() {
    if (!currentDepartureIntent()) return;
    if (competitionCounts.hasPending) return;
    const action = pendingDeparture;
    if (!action) return;
    allowDepartureRef.current = true;
    suspendedDialog.current = null;
    setPendingDeparture(undefined);
    queryDeparture.current = undefined;
    try { await action(); }
    finally { window.setTimeout(() => { allowDepartureRef.current = false; }, 1000); }
  }

  function stayOnActivity() {
    queryDeparture.current = undefined;
    const prior = suspendedDialog.current;
    suspendedDialog.current = null;
    setPendingDeparture(undefined);
    if (prior?.scopeKey !== activityScopeKey) {
      window.requestAnimationFrame(() => document.querySelector<HTMLElement>("#activity-month-select, .august-nav a")?.focus({ preventScroll: true }));
      return;
    }
    if (prior?.calendarDayKey) setCalendarDialogDayKey(prior.calendarDayKey);
    else if (prior?.actions) {
      setActionsOpen(true);
      window.requestAnimationFrame(() => {
        (prior.opener?.isConnected ? prior.opener : actionsTrigger.current)?.focus({ preventScroll: true });
      });
    }
    else if (prior?.householdDayKey) setHouseholdDetailDayKey(prior.householdDayKey);
    else window.requestAnimationFrame(() => { if (prior?.opener?.isConnected) prior.opener.focus({ preventScroll: true }); });
  }

  const invalidChangedDays = changedDays.filter((day) => !day.validation.valid);
  const changedDaysMissingDetails = changedDays.filter(
    (day) => day.missingDetails.length > 0,
  );

  const focusScopeKey = PRODUCTION_ACTIVITY_TRUTH_MODE
    ? getActivityRepositorySessionKey(authSession.state)
    : JSON.stringify(["preview", currentRepId]);
  const activityScopeKey = JSON.stringify([focusScopeKey, currentRepId]);
  useLayoutEffect(() => { navigationGeneration.current += 1; }, [focusScopeKey, currentRepId]);
  useLayoutEffect(() => {
    navigationContext.current = { month: selectedMonthKey, todayMonth: todayDate.slice(0, 7),
      pendingCounts: competitionCounts.hasPending, request: todayFocusRequest, scope: focusScopeKey };
  }, [selectedMonthKey, todayDate, competitionCounts.hasPending, todayFocusRequest, focusScopeKey]);
  function consumeTodayNavigation() {
    navigationGeneration.current += 1;
    setContextFocus(undefined);
    handledTodayFocusRequest.current = todayFocusRequest;
    handledTodayFocusScope.current = focusScopeKey;
  }
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
    const pendingQuery = queryDeparture.current;
    if (pendingQuery && (contextIntentRef.current.kind !== "requested" ||
      contextIntentRef.current.key !== pendingQuery.key || navigationContext.current.scope !== pendingQuery.scope)) {
      queryDeparture.current = undefined; setPendingDeparture(undefined);
    }
    if (contextIntent.kind === "none") return;
    const key = JSON.stringify([focusScopeKey, currentRepId, contextIntent.key]);
    if (handledContextIntent.current === key) return;
    if (contextIntent.kind === "invalid") {
      handledContextIntent.current = key; setContextNotice(contextIntent.message); return;
    }
    if (!currentRepId || !authenticatedContext ||
      durableStorageStatus.kind !== "available" || refreshing || workingCalendar.pending ||
      recoveryScopeKey && recoveryReadyScope !== recoveryScopeKey) return;
    handledContextIntent.current = key;
    if (contextIntent.context.repId !== currentRepId || contextIntent.context.month > todayDate.slice(0, 7)) {
      setContextNotice("This Activity link is not available for your Rep or month. Your current Activity is unchanged."); return;
    }
    const request = contextIntent;
    const scope = focusScopeKey;
    const apply = () => {
      allowDepartureRef.current = false;
      if (contextIntentRef.current.kind !== "requested" || contextIntentRef.current.key !== request.key ||
        navigationContext.current.scope !== scope) return;
      navigationGeneration.current += 1;
      handledTodayFocusRequest.current = navigationContext.current.request;
      handledTodayFocusScope.current = scope;
      const date = request.context.date ?? (request.context.month === todayDate.slice(0, 7) ? todayDate : `${request.context.month}-01`);
      setSelectedMonthKey(request.context.month); setSelectedDayKey(date); setViewMode("table");
      setCalendarDialogDayKey(undefined); setHouseholdDetailDayKey(undefined); setPlanningDialog(null);
      setActionsOpen(false); setPendingFocus(undefined); setReviewed(false); setContextNotice(undefined);
      setRevealedWeekendDateKeys((current) => [...new Set([...current, date])]);
      setContextFocus({ key: request.key, scope, month: request.context.month, date });
      allowDepartureRef.current = false;
    };
    queryDeparture.current = { key: request.key, scope, action: apply };
    if (requestActivityDeparture(apply)) { queryDeparture.current = undefined; apply(); }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [contextIntent, focusScopeKey, currentRepId, authenticatedContext, durableStorageStatus.kind, refreshing,
    workingCalendar.pending, recoveryScopeKey, recoveryReadyScope, todayDate]);
  useEffect(() => {
    if (!contextFocus || contextFocus.scope !== focusScopeKey || contextIntent.kind !== "requested" ||
      contextFocus.key !== contextIntent.key || contextFocus.month !== selectedMonthKey || !calendarReady ||
      durableStorageStatus.kind !== "available" || refreshing) return;
    return queueNavigationFrame(() => {
      if (contextIntentRef.current.kind !== "requested" || contextIntentRef.current.key !== contextFocus.key) return;
      if (focusActivityContextDate(contextFocus.date)) setContextFocus(undefined);
    });
  }, [contextFocus, focusScopeKey, contextIntent, selectedMonthKey, calendarReady, durableStorageStatus.kind, refreshing, queueNavigationFrame]);
  const addInteractionKey = JSON.stringify([activityScopeKey, selectedMonthKey, selectedDayKey, viewMode]);
  const addInteraction = useRef(addInteractionKey);
  useLayoutEffect(() => { addInteraction.current = addInteractionKey; }, [addInteractionKey]);
  const dialogScopeKey = useRef(activityScopeKey);
  useEffect(() => {
    if (dialogScopeKey.current === activityScopeKey) return;
    dialogScopeKey.current = activityScopeKey;
    setCalendarDialogDayKey(undefined);
    setPlanningDialog(null);
    setActionsOpen(false);
    setRevealedWeekendDateKeys([]);
  }, [activityScopeKey]);
  useEffect(() => {
    if (!pendingDeparture || suspendedDialog.current) return;
    suspendedDialog.current = { scopeKey: activityScopeKey, calendarDayKey: calendarDialogDayKey, actions: actionsOpen,
      householdDayKey: householdDetailDayKey,
      opener: document.activeElement instanceof HTMLElement ? document.activeElement : null };
    setCalendarDialogDayKey(undefined);
    setActionsOpen(false);
    setHouseholdDetailDayKey(undefined);
    window.requestAnimationFrame(() => {
      departureDialog.current?.querySelector<HTMLElement>("button:not(:disabled)")?.focus({ preventScroll: true });
    });
  }, [pendingDeparture, calendarDialogDayKey, actionsOpen, householdDetailDayKey, activityScopeKey]);
  useEffect(() => {
    window.addEventListener(activityFocusTodayEvent, requestTodayFocus);
    return () => window.removeEventListener(activityFocusTodayEvent, requestTodayFocus);
  }, [requestTodayFocus]);
  useEffect(() => {
    const requestedByUrl = contextIntent.kind === "none" && new URLSearchParams(window.location.search).get("focus") === "today";
    if (PRODUCTION_ACTIVITY_TRUTH_MODE && workingCalendar.status === "loading") return;
    if (!currentRepId || (!requestedByUrl && todayFocusRequest === 0) ||
        (handledTodayFocusRequest.current === todayFocusRequest &&
          handledTodayFocusScope.current === focusScopeKey)) return;
    if (PRODUCTION_ACTIVITY_TRUTH_MODE && (durableStorageStatus.kind !== "available" || refreshing) &&
        protectedTodayFocusRequest.current === todayFocusRequest &&
        protectedTodayFocusScope.current === focusScopeKey) return;
    const preserveInitialEditor = () => {
      const active = document.activeElement;
      if (todayFocusRequest !== 0 ||
          (!(active instanceof HTMLInputElement) && !(active instanceof HTMLTextAreaElement)) ||
          active.disabled || active.readOnly) return false;
      // The initial URL request can outlive calendar loading. Once editing has
      // begun, completing that read must not blur or normalize the user's field.
      handledTodayFocusRequest.current = todayFocusRequest;
      handledTodayFocusScope.current = focusScopeKey;
      return true;
    };
    if (preserveInitialEditor()) return;
    if (viewMode !== "table") {
      return queueNavigationFrame(() => {
        if (refusePendingTodayMonthChange()) return;
        setCalendarDialogDayKey(undefined);
        setHouseholdDetailDayKey(undefined);
        setActionsOpen(false);
        setViewMode("table");
      });
    }
    const todayMonth = todayDate.slice(0, 7);
    if (selectedMonthKey !== todayMonth) {
      if (refusePendingTodayMonthChange()) return;
      return queueNavigationFrame(() => {
        if (refusePendingTodayMonthChange()) return;
        setSelectedMonthKey(todayMonth);
        setSelectedDayKey(todayDate);
      });
    }
    const todayDay = days.find((day) => day.dateKey === todayDate);
    if (!todayDay) return;
    return queueNavigationFrame(() => {
      if (refusePendingTodayMonthChange()) return;
      if (preserveInitialEditor()) return;
      const focusKind = getTodayEntryFocusKind(todayDay, revealedWeekendDateKeys);
      const calls = document.getElementById(getActivityFieldTargetId(todayDay.repDateKey, "calls"));
      const target = focusKind === "calls" && calls instanceof HTMLInputElement && !calls.disabled
        ? calls : focusKind === "weekend-action" ? actionsTrigger.current : document.getElementById("activity-month-select");
      if (!target) return;
      setActionsOpen(false);
      setSelectedDayKey(todayDate);
      target.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (focusKind === "calls") {
        const row = target.closest("tr");
        row?.scrollIntoView({ block: "center", inline: "nearest" });
        const scrollArea = target.closest(".activity-month-table-wrap");
        const stickyDate = row?.querySelector("td:first-child");
        if (scrollArea instanceof HTMLElement && stickyDate instanceof HTMLElement) {
          const coveredWidth = stickyDate.getBoundingClientRect().right + 8 - target.getBoundingClientRect().left;
          if (coveredWidth > 0) scrollArea.scrollLeft -= coveredWidth;
        }
      }
      target.focus({ preventScroll: true });
      if (todayDay.readBlocked) {
        protectedTodayFocusRequest.current = todayFocusRequest;
        protectedTodayFocusScope.current = focusScopeKey;
      } else {
        handledTodayFocusRequest.current = todayFocusRequest;
        handledTodayFocusScope.current = focusScopeKey;
      }
    });
  }, [contextIntent.kind, currentRepId, selectedMonthKey, todayDate, viewMode, days, revealedWeekendDateKeys, durableStorageStatus.kind, refreshing, todayFocusRequest, focusScopeKey, workingCalendar.status, queueNavigationFrame, refusePendingTodayMonthChange, competitionCounts.hasPending]);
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
    const day = days.find((candidate) => candidate.dateKey === dateKey) ??
      changedDays.find((candidate) => candidate.dateKey === dateKey);
    if (!day) return;
    const target = getActivityFieldNavigationTarget({
      repDateKey: day.repDateKey, dateKey, field, editable: day.isEditable,
    });
    if (refusePendingMonthChange(dateKey.slice(0, 7))) return;
    consumeTodayNavigation();
    setSelectedDayKey(dateKey);
    setSelectedMonthKey(dateKey.slice(0, 7));
    setViewMode(target.viewMode);
    setHouseholdDetailDayKey(target.detailDayKey);
    setReviewed(false);
    setPendingFocus({ ...target, scopeKey: focusScopeKey });
  }

  async function addWeekendDay(dateKey: string) {
    const day = days.find((candidate) => candidate.dateKey === dateKey);
    if (!day || !isNonWorkingActivityDay(day) || !day.isEditable || !calendarReady || workingCalendar.pendingDate ||
      !isUnusedNonWorkingDay(day, revealedWeekendDateKeys)) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const interactionAtStart = addInteraction.current;
    if (PRODUCTION_ACTIVITY_TRUTH_MODE && !await workingCalendar.setWorkingDate(dateKey, true)) return;
    if (addInteraction.current !== interactionAtStart) return;
    setRevealedWeekendDateKeys((current) => [...new Set([...current, dateKey])]);
    setActionsOpen(false);
    if (viewMode === "calendar") {
      dialogReturnFocus.current = opener;
      setSelectedDayKey(dateKey);
      setCalendarDialogDayKey(dateKey);
    } else editDayField(dateKey, "calls");
  }

  async function setWorkingDateSelection(dateKey: string, selected: boolean) {
    const day = days.find((candidate) => candidate.dateKey === dateKey);
    if (!PRODUCTION_ACTIVITY_TRUTH_MODE || !day || !isNonWorkingActivityDay(day) || !day.isEditable ||
      !calendarReady || workingCalendar.pendingDate) return;
    if (await workingCalendar.setWorkingDate(dateKey, selected)) {
      setRevealedWeekendDateKeys((current) => selected ? [...new Set([...current, dateKey])] :
        current.filter((key) => key !== dateKey));
    }
  }

  function openCalendarDay(dateKey: string) {
    const day = days.find((candidate) => candidate.dateKey === dateKey);
    if (!day || isUnusedNonWorkingDay(day, revealedWeekendDateKeys)) return;
    dialogReturnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setHouseholdDetailDayKey(undefined);
    setSelectedDayKey(dateKey);
    setCalendarDialogDayKey(dateKey);
  }

  function closeActivityDialog(close: () => void) {
    const fallbackDateKey = calendarDialogDayKey;
    close();
    const opener = dialogReturnFocus.current;
    window.requestAnimationFrame(() => {
      const replacementDay = fallbackDateKey ? document.querySelector<HTMLElement>(`[data-activity-calendar-date="${fallbackDateKey}"]`) : null;
      const target = opener?.isConnected && opener !== document.body ? opener :
        replacementDay?.matches("button, [tabindex]") ? replacementDay : actionsTrigger.current;
      target?.focus({ preventScroll: true });
    });
  }

  function closeCalendarDayDialog() {
    if (embeddedToday && onEmbeddedClose) onEmbeddedClose();
    else closeActivityDialog(() => setCalendarDialogDayKey(undefined));
  }

  function openPlanningDialog(mode: CalendarPlanningMode, dates?: string[]) {
    dialogReturnFocus.current = dates && document.activeElement instanceof HTMLElement ? document.activeElement : actionsTrigger.current;
    setActionsOpen(false);
    setCalendarDialogDayKey(undefined);
    setHouseholdDetailDayKey(undefined);
    setPlanningDialog({ mode, scope: JSON.stringify([activityScopeKey, selectedMonthKey]), dates });
    void workingCalendar.preparePlanning();
  }

  function closePlanningDialog() {
    const date = planningDialog?.dates?.[0];
    setPlanningDialog(null);
    window.requestAnimationFrame(() => {
      const opener = dialogReturnFocus.current;
      const usable = opener?.isConnected && !(opener instanceof HTMLInputElement && opener.disabled);
      const row = date ? document.querySelector<HTMLElement>(`tr[data-activity-date="${date}"]`) : null;
      (usable ? opener : row?.querySelector<HTMLElement>(".activity-availability-change, .activity-date-button") ?? actionsTrigger.current)?.focus({ preventScroll: true });
    });
  }

  function openHouseholdDetail(dateKey: string) {
    setSelectedDayKey(dateKey);
    setHouseholdDetailDayKey(dateKey);
  }

  function updateDayField(dateKey: string, field: ActivityFieldKey, value: string) {
    if (PRODUCTION_ACTIVITY_TRUTH_MODE && (durableStorageStatus.kind !== "available" || refreshing)) return;
    if (!days.find((day) => day.dateKey === dateKey)?.isEditable) return;
    editRevisionRef.current += 1;
    setLastEditedAtByDate((current) => ({ ...current, [dateKey]: Date.now() }));
    const row = currentRepRows.find((candidate) => candidate.date === dateKey);
    const baseline = getInitialFormValues(row, dateKey);

    setDraftState((current) => ({
      origins: current.origins[dateKey] ? current.origins : {
        ...current.origins, [dateKey]: { row, baseline },
      },
      drafts: {
        ...current.drafts,
        [dateKey]: { ...(current.drafts[dateKey] ?? baseline), [field]: value },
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

  async function saveChangedDays(targetDateKeys?: readonly string[]) {
    const attemptedDays = targetDateKeys
      ? changedDays.filter((day) => targetDateKeys.includes(day.dateKey))
      : changedDays;
    if (attemptedDays.length === 0) return false;
    if (saveOutcomeUnconfirmed || saving || refreshing ||
        (PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind !== "available")) return false;
    if (attemptedDays.some((day) => conflictedDateKeys.includes(day.dateKey))) {
      setSaveMessage({ tone: "warning", text: "Review the newer saved values for each conflict before saving." });
      return false;
    }
    if (attemptedDays.some((day) => !day.isEditable)) {
      setSaveMessage({ tone: "warning", text: "One or more changed dates are locked. Keep the entries for review; they were not saved." });
      return false;
    }
    if (attemptedDays.some((day) => !day.validation.valid)) {
      setReviewed(true);
      setSaveMessage({
        tone: "warning",
        text: "Some changed days need correction before saving.",
      });
      return false;
    }

    if (saveOutcomeUnconfirmed || !saveGate.tryBegin()) return false;
    const editRevisionAtSubmit = editRevisionRef.current;
    setSaving(true);
    try {
      let savedCount = 0;
      const confirmedDrafts: Record<string, ActivityEntryFormValues> = {};
      const confirmedRows: Record<string, ActivityOfficialRow> = {};
      const failedDateKeys: string[] = [];
      const uncertainDates: string[] = [];
      const conflictDates: string[] = [];
      const failureMessages: string[] = [];
      for (const day of attemptedDays) {
        const input = {
          actor: currentUser, formValues: day.metrics,
          mapping: currentRepMapping, ownerRep: currentRep,
          expectedRevision: day.existingRepositoryRow
            ? { updatedAt: day.existingRepositoryRow.updatedAt, editCount: day.existingRepositoryRow.editCount }
            : undefined,
        };
        const result = day.existingRepositoryRow
          ? await updateActivityRow(day.existingRepositoryRow.id, input)
          : await createActivityRow(input);
        if (result.ok) {
          savedCount += 1;
          confirmedDrafts[day.dateKey] = day.metrics;
          confirmedRows[day.dateKey] = result.row;
        } else if (!result.ok && result.protectedReason === "WRITE_OUTCOME_UNCONFIRMED") {
          uncertainDates.push(day.dateKey);
          failureMessages.push(`${day.dateLabel}: ${getActivityWriteFailureDisplay(result)}`);
          break;
        } else {
          failedDateKeys.push(day.dateKey);
          if (!result.ok && result.protectedReason === "ACTIVITY_ROW_CONFLICT") conflictDates.push(day.dateKey);
          if (!result.ok) failureMessages.push(`${day.dateLabel}: ${getActivityWriteFailureDisplay(result)}`);
        }
      }
      setSaveFailedDateKeys((current) => [...new Set([
        ...current.filter((date) => !attemptedDays.some((day) => day.dateKey === date)),
        ...failedDateKeys,
      ])]);
      setConflictedDateKeys((current) => [...new Set([...current, ...conflictDates])]);
      setUnconfirmedDateKeys((current) => [...new Set([...current, ...uncertainDates])]);
      const newerEditRemains = editRevisionRef.current !== editRevisionAtSubmit;
      let recoveryCleanupFailed = false;
      if (recoveryScope && !newerEditRemains) {
        try {
          for (const [date, values] of Object.entries(confirmedDrafts)) {
            clearOwnedPending(date, values);
          }
        } catch { recoveryCleanupFailed = true; }
      }
      setConfirmedRecoveryCleanup((current) => {
        if (!recoveryScopeKey) return undefined;
        const next = current?.scopeKey === recoveryScopeKey ? { ...current.drafts } : {};
        for (const date of Object.keys(confirmedDrafts)) {
          if (recoveryCleanupFailed) next[date] = confirmedDrafts[date];
          else delete next[date];
        }
        return Object.keys(next).length > 0 ? { scopeKey: recoveryScopeKey, drafts: next } : undefined;
      });
      if (savedCount > 0) {
        setDraftState((current) => reconcileConfirmedActivityDraftState(current, confirmedDrafts, confirmedRows));
        setReviewed(false);
      }
      if (failedDateKeys.length > 0 || uncertainDates.length > 0) setReviewed(true);
      const otherPendingCount = changedDays.length - attemptedDays.length;
      setSaveMessage({
        tone: failedDateKeys.length > 0 || uncertainDates.length > 0 || newerEditRemains ||
          otherPendingCount > 0 || recoveryCleanupFailed ? "warning" : "safe",
        text: getActivityBatchSaveMessage(savedCount, failedDateKeys.length,
          uncertainDates.length) +
          (failureMessages.length > 0 ? ` ${failureMessages.join(" ")}` : "") +
          (otherPendingCount > 0 ? ` ${otherPendingCount} other day${otherPendingCount === 1 ? "" : "s"} still pending.` : "") +
          (newerEditRemains ? " A newer edit remains in this session; review and save it before leaving." : "") +
          (recoveryCleanupFailed ? " Pending device recovery could not be cleared. Retry device cleanup before leaving." : ""),
      });
      return !recoveryCleanupFailed && canLeaveAfterActivitySave({
        savedCount, attemptedCount: changedDays.length,
        failedCount: failedDateKeys.length, uncertainCount: uncertainDates.length,
        editRevisionAtSubmit, editRevisionNow: editRevisionRef.current,
      });
    } finally {
      saveGate.end();
      setSaving(false);
    }
  }
  const saveChangedDaysRef = useRef(saveChangedDays);
  useEffect(() => { saveChangedDaysRef.current = saveChangedDays; });

  // Every row keeps its own pause deadline. The single save gate still
  // serializes submissions and retries rows whose timer fired during a save.
  const autosaveScheduleKey = JSON.stringify(changedDays.filter((day) => day.isEditable && day.validation.valid &&
    !saveFailedDateKeys.includes(day.dateKey) &&
    !unconfirmedDateKeys.includes(day.dateKey) &&
    !conflictedDateKeys.includes(day.dateKey)).map((day) => ({
      dateKey: day.dateKey, editedAt: lastEditedAtByDate[day.dateKey] ?? 0,
    })));
  const autosaveSchedule = useMemo(() => JSON.parse(autosaveScheduleKey) as
    { dateKey: string; editedAt: number }[], [autosaveScheduleKey]);
  useEffect(() => {
    if (autosaveSchedule.length === 0 || saving || refreshing || saveOutcomeUnconfirmed ||
        (PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind !== "available")) return;
    const timers = autosaveSchedule.map(({ dateKey, editedAt }) => window.setTimeout(() => {
      void saveChangedDaysRef.current([dateKey]);
    }, editedAt ? Math.max(0, 800 - (Date.now() - editedAt)) : 800));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [autosaveSchedule, saving, refreshing, saveOutcomeUnconfirmed, durableStorageStatus.kind]);

  function retryConfirmedRecoveryCleanup() {
    if (!recoveryScope || !confirmedRecoveryCleanup || confirmedRecoveryCleanup.scopeKey !== recoveryScopeKey) return;
    try {
      for (const [date, values] of Object.entries(confirmedRecoveryCleanup.drafts)) {
        clearOwnedPending(date, values);
      }
      setConfirmedRecoveryCleanup(undefined);
      setSaveMessage({ tone: "safe", text: "The confirmed save is resolved. Any newer pending edits remain on this device." });
    } catch {
      setSaveMessage({ tone: "warning", text: "Pending device recovery could not be cleared. Retry device cleanup before leaving." });
    }
  }

  function discardChangedDays(): boolean {
    if (changedDays.length === 0 || saving || saveOutcomeUnconfirmed) {
      return false;
    }
    if (recoveryScope) {
      try {
        if (confirmedRecoveryCleanup && confirmedRecoveryCleanup.scopeKey === recoveryScopeKey) {
          for (const date of Object.keys(confirmedRecoveryCleanup.drafts)) {
            clearOwnedPending(date);
          }
          setConfirmedRecoveryCleanup(undefined);
        }
        for (const date of Object.keys(drafts)) {
          clearOwnedPending(date);
        }
      } catch {
        setSaveMessage({ tone: "warning", text: "Pending device edits could not be cleared. Stay on Activity and retry Discard." });
        return false;
      }
    }

    setDraftState({ drafts: {}, origins: {} });
    setRevealedWeekendDateKeys([]);
    setSaveFailedDateKeys([]);
    setConflictedDateKeys([]);
    setRecoveredConflictOrigins({});
    setHouseholdDetailDayKey(undefined);
    setReviewed(false);
    setSaveMessage({
      tone: "safe",
      text: "Discarded unsaved Activity changes.",
    });
    return true;
  }

  async function refreshSavedActivity() {
    if (saving || refreshing) return;
    setRefreshing(true);
    try {
      const result = await refreshActivityRows();
      if (!result.ok) {
        setSaveMessage({ tone: "warning", text: `Saved Activity could not be verified. Your entries remain here. ${result.message}` });
        return;
      }
      const confirmed: Record<string, ActivityEntryFormValues> = {};
      const conflicts: string[] = [];
      for (const [date, values] of Object.entries(drafts)) {
        const row = result.rows.find((candidate) => candidate.date === date &&
          candidate.activityOwnerRep.repId === currentRepId);
        const baseline = getInitialFormValues(row, date);
        if (getDirtyFields(values, baseline).length === 0) confirmed[date] = values;
        else {
          const origin = draftOrigins[date];
          if (Object.hasOwn(recoveredConflictOrigins, date) || !origin || origin.row?.updatedAt !== row?.updatedAt ||
              origin.row?.editCount !== row?.editCount || origin.row?.id !== row?.id) {
            conflicts.push(date);
          }
        }
      }
      const failedCleanup: Record<string, ActivityEntryFormValues> = {};
      for (const [date, values] of Object.entries(confirmed)) {
        try { clearOwnedPending(date, values); }
        catch { failedCleanup[date] = values; }
      }
      setConfirmedRecoveryCleanup((current) => {
        if (!recoveryScopeKey) return undefined;
        const next = current?.scopeKey === recoveryScopeKey ? { ...current.drafts } : {};
        for (const date of Object.keys(confirmed)) {
          if (failedCleanup[date]) next[date] = failedCleanup[date];
          else delete next[date];
        }
        return Object.keys(next).length > 0 ? { scopeKey: recoveryScopeKey, drafts: next } : undefined;
      });
      setDraftState((current) => {
        const next = { ...current.origins };
        for (const date of Object.keys(confirmed)) delete next[date];
        return { drafts: clearConfirmedActivityDrafts(current.drafts, confirmed), origins: next };
      });
      setUnconfirmedDateKeys([]);
      setSaveFailedDateKeys([]);
      setConflictedDateKeys(conflicts);
      setRecoveredConflictOrigins((current) => {
        const next = { ...current };
        for (const date of Object.keys(confirmed)) delete next[date];
        return next;
      });
      setReviewed(true);
      const remaining = conflicts.length;
      setSaveMessage({
        tone: remaining > 0 || Object.keys(failedCleanup).length > 0 ? "warning" : "safe",
        text: (remaining > 0
          ? `Saved Activity was refreshed. ${remaining} day${remaining === 1 ? "" : "s"} changed elsewhere. Review each before retrying; your draft remains here.`
          : Object.keys(confirmed).length > 0
            ? "Saved Activity was refreshed. Confirmed entries match the saved version; other drafts remain here."
            : "Saved Activity was refreshed. Your drafts remain here.") +
          (Object.keys(failedCleanup).length > 0 ? " Pending device recovery could not be cleared. Retry device cleanup before leaving." : ""),
      });
    } finally {
      setRefreshing(false);
    }
  }

  function resolveConflict(date: string, choice: "saved" | "draft") {
    const row = currentRepRows.find((candidate) => candidate.date === date);
    if (choice === "saved") {
      if (recoveryScope && drafts[date]) {
        try {
          clearOwnedPending(date);
        } catch {
          setSaveMessage({ tone: "warning", text: "Pending device edits could not be cleared. Stay on Activity and retry using saved values." });
          return;
        }
      }
      setDraftState((current) => {
        const drafts = { ...current.drafts };
        const origins = { ...current.origins };
        delete drafts[date];
        delete origins[date];
        return { drafts, origins };
      });
    } else {
      setDraftState((current) => ({ ...current, origins: { ...current.origins,
        [date]: { row, baseline: getInitialFormValues(row, date) },
      } }));
    }
    setConflictedDateKeys((current) => current.filter((key) => key !== date));
    setRecoveredConflictOrigins((current) => {
      const next = { ...current }; delete next[date]; return next;
    });
    setSaveFailedDateKeys((current) => current.filter((key) => key !== date));
    setSaveMessage({ tone: choice === "draft" ? "warning" : "safe", text: choice === "draft"
      ? `${formatDateLabel(date)} is ready for a new review. Saving it will replace the shown saved values with your full draft for that day.`
      : `${formatDateLabel(date)} now shows the latest saved values.` });
    setReviewed(true);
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
      </section>
    );
  }

  const saveNeedsReview = durableStorageStatus.kind !== "available" || saveOutcomeUnconfirmed ||
    conflictedDateKeys.length > 0 || saveFailedDateKeys.length > 0 ||
    invalidChangedDays.length > 0 || recoveryCleanupNeeded || saveMessage?.tone === "warning";
  const confirmedLatestSave = !saveNeedsReview && !saving && changedDays.length === 0 &&
    saveMessage?.tone === "safe" && /^Saved \d+ day/.test(saveMessage.text);
  const saveStatusLabel = saving ? "Saving..." : saveNeedsReview ? "Needs review" :
    changedDays.length > 0 ? "Pending save" : confirmedLatestSave ? "Saved" : "No pending edits";

  function openSaveReview() {
    const review = document.getElementById("activity-save-review-panel");
    review?.scrollIntoView({ block: "nearest" });
    review?.focus({ preventScroll: true });
  }

  return (
    <section className="activity-engine" aria-label="Activity workspace">
      {contextNotice ? <p role="alert">{contextNotice}</p> : null}
      <div className="activity-month-bar">
        <div className="activity-month-context">
          <label htmlFor="activity-month-select">Month</label>
          <select
            id="activity-month-select"
            onChange={(event) => {
              const month = event.target.value;
              if (refusePendingMonthChange(month)) return;
              consumeTodayNavigation();
              setSelectedMonthKey(month);
              setSelectedDayKey(month === todayDate.slice(0, 7) ? todayDate : `${month}-01`);
              setHouseholdDetailDayKey(undefined);
              setCalendarDialogDayKey(undefined);
              setActionsOpen(false);
              setPendingFocus(undefined);
            }}
            value={selectedMonthKey}
          >
            {selectableMonths.map((month) => (
              <option key={month} value={month}>
                {formatMonthLabel(parseDateInput(`${month}-01`) ?? selectedMonth)}
                {editableMonthKeys.includes(month) ? "" : " (review only)"}
              </option>
            ))}
          </select>
        </div>
        <span className="activity-rep-context">{currentRepDisplayName}</span>
        <div className="activity-view-toggle" aria-label="Activity view">
          <button
            aria-pressed={viewMode === "table"}
            onClick={() => { setCalendarDialogDayKey(undefined); setViewMode("table"); }}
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
        <button className="activity-secondary-button" onClick={requestTodayFocus} type="button">Today</button>
        <div className={`activity-save-dock${saveNeedsReview ? " activity-save-dock--warning" : ""}`}>
          <span aria-atomic="true" aria-live="polite" role="status">{saveStatusLabel}</span>
          {saveNeedsReview ? <button onClick={openSaveReview} type="button">Review</button> : null}
        </div>
        <div className="activity-actions-anchor" ref={actionsAnchor}>
          <button aria-controls="activity-actions-popover" aria-expanded={actionsOpen}
            aria-label="Activity actions" className="activity-actions-trigger" onClick={() => setActionsOpen((open) => !open)}
            ref={actionsTrigger} title="Activity actions" type="button">⚙</button>
          {actionsOpen ? (
            <div aria-label="Activity actions" className="activity-actions-popover" id="activity-actions-popover" role="group">
              <button className="activity-secondary-button" disabled={workingCalendar.pending}
                onClick={() => openPlanningDialog("availability")} type="button">Add OOO</button>
              <button className="activity-secondary-button" disabled={workingCalendar.pending}
                onClick={() => openPlanningDialog("working-days")} type="button">Add weekend day</button>
              {PRODUCTION_ACTIVITY_TRUTH_MODE && selectedDay ? <WorkingDateControl day={selectedDay}
                disabled={!calendarReady} pending={workingCalendar.pending}
                onSetWorkingDate={(dateKey, selected) => void setWorkingDateSelection(dateKey, selected)} /> : null}
            </div>
          ) : null}
        </div>
      </div>
      {PRODUCTION_ACTIVITY_TRUTH_MODE && (workingCalendar.status !== "ready" || workingCalendar.error || workingCalendar.pending) ?
        <p className={`activity-calendar-state${workingCalendar.status === "loading" && workingCalendar.snapshot && !workingCalendar.pending && !workingCalendar.error ? " activity-refresh-status" : ""}`} role="status">
          <span>{workingCalendar.pending ? "Saving calendar…" : workingCalendar.error ??
            (workingCalendar.status === "loading" ? "Checking workdays…" : "Workdays unavailable.")}</span>
          {workingCalendar.status !== "loading" ? <button disabled={workingCalendar.pending}
            onClick={() => void workingCalendar.refresh()} type="button">Retry workdays</button> : null}
        </p> : null}
      {calendarReady && (!PRODUCTION_ACTIVITY_TRUTH_MODE || durableStorageStatus.kind === "available" && !refreshing) &&
        !days.some((day) => day.isEditable) ? <p className="activity-edit-window-note" role="note">This month is read-only.</p> : null}
      <CompetitionCountStatus model={competitionCounts} />
      {viewMode === "table" ? (
        <div className="activity-table-region">
          <ActivityTableView
            days={visibleTableDays}
            onChange={updateDayField}
            onNormalizePremium={normalizePremiumField}
            onOpenHouseholdDetail={openHouseholdDetail}
            onSelectDay={setSelectedDayKey}
            selectedDayKey={selectedDay.dateKey}
            onChangeAvailability={(date) => openPlanningDialog("availability", [date])}
            competitionCounts={competitionCounts}
            onOpenDayDetail={openCalendarDay}
          />
          <ActivityMonthSummary monthDate={selectedMonth} repId={currentRepId} rows={currentRepRows} status={durableStorageStatus} />
        </div>
      ) : (
        <>
          <ActivityCalendarView
            days={days}
            onAddWeekend={addWeekendDay}
            onOpenDay={openCalendarDay}
            revealedWeekendDateKeys={revealedWeekendDateKeys}
            selectedDayKey={selectedDay.dateKey}
          />
          <ActivityMonthSummary monthDate={selectedMonth} repId={currentRepId} rows={currentRepRows} status={durableStorageStatus} />
        </>
      )}

      <div className="activity-save-feedback" id="activity-save-review-panel" tabIndex={-1}>
      {durableStorageStatus.kind !== "available" ? <ActivityDurableStorageStatusNote status={durableStorageStatus} /> : null}
      {PRODUCTION_ACTIVITY_TRUTH_MODE ? (
        durableStorageStatus.kind !== "available" || saveOutcomeUnconfirmed || conflictedDateKeys.length > 0 ||
          saveFailedDateKeys.length > 0 || recoveryCleanupNeeded ? (
          <div className="activity-recovery-actions">
            {recoveryCleanupNeeded ? <button className="activity-secondary-button" disabled={saving || refreshing}
              onClick={retryConfirmedRecoveryCleanup} type="button">
              Retry device cleanup
            </button> : null}
            <button className="activity-secondary-button" disabled={saving || refreshing} onClick={() => void refreshSavedActivity()} type="button">
              {refreshing ? "Checking saved entries..." : "Retry loading saved entries"}
            </button>
          </div>
        ) : <details className="activity-more-actions">
          <summary>More actions</summary>
          <button className="activity-secondary-button" disabled={saving || refreshing} onClick={() => void refreshSavedActivity()} type="button">
            {refreshing ? "Checking saved entries..." : "Check latest saved entries"}
          </button>
        </details>
      ) : null}

      {conflictedDateKeys.length > 0 ? (
        <section aria-label="Activity save conflicts" className="activity-change-review" role="alert">
          <h3>Review newer saved Activity</h3>
          <p>Your drafts are still here. For each date, choose whether to keep the newer saved row or explicitly apply your full draft over it.</p>
          {conflictedDateKeys.map((date) => {
            const latestRow = currentRepRows.find((row) => row.date === date);
            const originRow = draftOrigins[date]?.row;
            const latestLoaded = Object.hasOwn(recoveredConflictOrigins, date) || latestRow?.id !== originRow?.id ||
              latestRow?.updatedAt !== originRow?.updatedAt ||
              latestRow?.editCount !== originRow?.editCount;
            const savedValues = getInitialFormValues(latestRow, date);
            const draft = drafts[date];
            return (
              <article key={date}>
                <strong>{formatDateLabel(date)}</strong>
                {!latestLoaded || !draft ? <p>Refresh saved Activity to load the latest version before resolving this date.</p> : (
                  <>
                    <dl className="activity-review-diff">
                      {getDirtyFields(draft, savedValues).map((field) => (
                        <div key={field}>
                          <dt>{getActivityFieldLabel(field)}</dt>
                          <dd><span>Saved: {savedValues[field] || "Blank"}</span><span>Your draft: {draft[field] || "Blank"}</span></dd>
                        </div>
                      ))}
                    </dl>
                    <div className="activity-review-actions">
                      <button className="activity-secondary-button" onClick={() => resolveConflict(date, "saved")} type="button">Use saved version</button>
                      <button className="activity-secondary-button" onClick={() => resolveConflict(date, "draft")} type="button">Apply my full draft after review</button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </section>
      ) : null}

      {saveMessage ? <div className={`activity-save-message activity-save-message--${saveMessage.tone}`} role={saveMessage.tone === "warning" ? "alert" : "status"}>{saveMessage.text}</div> : null}

      {changedDays.length > 0 ? <p className="activity-edit-window-note">
        {saving ? "Saving changed entries..." : saveOutcomeUnconfirmed || conflictedDateKeys.length > 0
          ? "Save needs review. Your pending entries remain on this page."
          : invalidChangedDays.length > 0 ? "Fix the highlighted entry before it can save."
          : saveFailedDateKeys.length > 0 ? "A save failed. Review the message and retry."
          : "Pending entries are saved after a short pause. Keep this tab open until saving is confirmed."}
        {recoveryScope ? " Pending edits may be stored on this device for up to seven days; other people using this browser profile may see them." : ""}
      </p> : null}

      {changedDays.length > 0 && (reviewed || invalidChangedDays.length > 0 ||
        saveFailedDateKeys.length > 0 || saveOutcomeUnconfirmed || conflictedDateKeys.length > 0) ? <ActivityChangeReview
        activityReadState={durableStorageStatus}
        changedDays={changedDays}
        detailNeededCount={changedDaysMissingDetails.length}
        discardBlocked={saving || refreshing || saveOutcomeUnconfirmed}
        invalidCount={invalidChangedDays.length}
        onDiscard={discardChangedDays}
        onEditField={editDayField}
        onSave={() => { void saveChangedDays(); }}
        reviewed={reviewed}
        saveMessage={undefined}
        saving={saving}
        saveBlocked={saving || refreshing || saveOutcomeUnconfirmed || conflictedDateKeys.length > 0 ||
          (PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind !== "available")}
        setReviewed={setReviewed}
      /> : null}

      </div>

      {planningDialog?.scope === JSON.stringify([activityScopeKey, selectedMonthKey]) ? <ActivityCalendarPlanningDialog
        key={JSON.stringify([planningDialog.scope, planningDialog.mode])} mode={planningDialog.mode}
        snapshot={workingCalendar.snapshot} ready={workingCalendar.status === "ready"} canWrite={workingCalendar.canWrite}
        initialDates={planningDialog.dates}
        activityBlockedDates={[...Object.values(competitionCounts.drafts).map((draft) => draft.scope.dateKey), ...changedDays.map((day) => day.dateKey), ...unconfirmedDateKeys, ...conflictedDateKeys]}
        savedActivityDates={[...currentRepRows.map((row) => row.date), ...(competitionCounts.snapshot?.rows.map((row) => row.dateKey) ?? [])]}
        pending={workingCalendar.pending} error={workingCalendar.error} errorReason={workingCalendar.errorReason}
        suspended={Boolean(pendingDeparture)} onClose={closePlanningDialog} onSwitchMode={openPlanningDialog}
        onRefresh={() => void workingCalendar.preparePlanning()} onAddWorkingDates={workingCalendar.addWorkingDates}
        onSetAvailability={workingCalendar.setAvailability} /> : null}

      {calendarDialogDayKey ? (() => {
        const day = days.find((candidate) => candidate.dateKey === calendarDialogDayKey);
        return day ? <ActivityCalendarDayDialog day={day} key={day.dateKey} onChange={updateDayField}
          onClose={closeCalendarDayDialog}
          onNormalizePremium={normalizePremiumField} onReviewSave={() => {
            setCalendarDialogDayKey(undefined);
            window.requestAnimationFrame(openSaveReview);
          }} saveNeedsReview={Boolean(saveNeedsReview) || competitionCounts.hasPending} saveStatusLabel={competitionCounts.hasPending ? "Competition counts pending" : saveStatusLabel}
          onSave={embeddedToday ? () => { void saveChangedDays(); } : undefined}
          saveDisabled={changedDays.length === 0 || saving || refreshing || saveOutcomeUnconfirmed ||
            conflictedDateKeys.length > 0 || competitionCounts.hasPending ||
            (PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind !== "available")}
          competitionCounts={competitionCounts}
          onChangeAvailability={(date) => openPlanningDialog("availability", [date])}
          onSetWorkingDate={PRODUCTION_ACTIVITY_TRUTH_MODE ?
            (dateKey, selected) => void setWorkingDateSelection(dateKey, selected) : undefined}
          workingDateDisabled={!calendarReady} workingDatePending={workingCalendar.pending} /> : null;
      })() : null}

      {householdDetailDay ? (
        <HouseholdDetailDialog
          day={householdDetailDay}
          key={householdDetailDay.dateKey}
          onChange={updateDayField}
          onClose={() => setHouseholdDetailDayKey(undefined)}
        />
      ) : null}
      {pendingDeparture ? (
        <div className="activity-detail-modal" role="presentation">
          <section aria-labelledby="activity-leave-title" aria-modal="true" className="activity-detail-modal__panel"
            onKeyDown={(event) => keepFocusInActivityDialog(event, stayOnActivity)} ref={departureDialog} role="dialog">
            <div className="activity-detail-modal__heading">
              <div>
                <h3 id="activity-leave-title">Leave Activity?</h3>
                <p>{competitionCounts.hasPending ? "Competition counts are not confirmed saved. Resolve them before leaving." : saving || refreshing
                  ? "Wait for the current request to finish before leaving."
                  : saveOutcomeUnconfirmed
                    ? "A save has not been confirmed. Refresh saved Activity here before deciding what to do with your draft."
                  : recoveryCleanupNeeded
                    ? "Your entries are saved, but pending device recovery needs cleanup before leaving."
                  : changedDays.length > 0
                      ? `${changedDays.length} day${changedDays.length === 1 ? "" : "s"} of entries are not saved.`
                      : "Your Activity entries are resolved."}</p>
              </div>
            </div>
            {saveMessage?.tone === "warning" ? <p role="alert">{saveMessage.text}</p> : null}
            <div className="activity-detail-modal__actions">
              {competitionCounts.hasPending ? <button className="activity-secondary-button" type="button" onClick={stayOnActivity}>Review competition counts</button> : null}
              {recoveryCleanupNeeded ? <button className="activity-secondary-button" disabled={saving || refreshing}
                onClick={retryConfirmedRecoveryCleanup} type="button">
                Retry device cleanup
              </button> : null}
              {changedDays.length > 0 ? (
                <button className="august-button august-button--primary"
                  disabled={saving || refreshing || saveOutcomeUnconfirmed || competitionCounts.hasPending || conflictedDateKeys.length > 0 ||
                    (PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind !== "available")}
                  onClick={() => { if (currentDepartureIntent()) void saveChangedDays().then((saved) => { if (saved) void continueDeparture(); }); }}
                  type="button">Save and leave</button>
              ) : null}
              {changedDays.length > 0 && !saveOutcomeUnconfirmed ? (
                <button className="activity-secondary-button" disabled={saving || refreshing}
                  onClick={() => { if (currentDepartureIntent() && discardChangedDays()) void continueDeparture(); }} type="button">Discard and leave</button>
              ) : null}
              {!departureNeeded ? <button className="activity-secondary-button" onClick={() => void continueDeparture()} type="button">Continue</button> : null}
              <button className="activity-secondary-button" onClick={stayOnActivity} type="button">Stay on Activity</button>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
