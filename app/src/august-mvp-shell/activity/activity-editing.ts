import { getActivityDirtyFields } from "./activity-request-lifetime";
import type { PersonalActivityReadState } from "../stats/activity-read-state";
import type { ActivityEntryFormValues, ActivityFieldKey, ActivityValidationResult } from "./types";
import { activityMetricFields, getFieldIssueMap, normalizePremiumInput } from "./validation";

const formatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function getActivityFieldLabel(field: ActivityFieldKey): string {
  if (field === "date") return "Date";
  if (field === "householdDetail") return "Household Detail";
  return activityMetricFields.find((metric) => metric.key === field)?.label ?? field;
}

export function getActivityFieldTargetId(repDateKey: string, field: ActivityFieldKey): string {
  return `activity-field-${encodeURIComponent(repDateKey)}-${field}`;
}

export function getActivityFieldIssueId(repDateKey: string, field: ActivityFieldKey): string {
  return `${getActivityFieldTargetId(repDateKey, field)}-error`;
}

function reviewValue(field: ActivityFieldKey, raw: string, after: boolean, invalid: boolean): string {
  const value = raw.trim();
  if (!value) {
    const metric = activityMetricFields.find((candidate) => candidate.key === field);
    return after && metric?.kind === "whole" ? "Not entered (saved as 0)" : "Not entered";
  }
  if (invalid) return `${value} (invalid)`;
  if (field === "date" || field === "householdDetail") return value;
  const metric = activityMetricFields.find((candidate) => candidate.key === field);
  const numeric = Number(metric?.kind === "currency" ? normalizePremiumInput(value) : value);
  if (!Number.isFinite(numeric)) return value;
  return `${metric?.kind === "currency" ? "$" : ""}${formatter.format(numeric)}`;
}

export function getActivityReviewChanges({
  baseline, values, validation, baselineReadState = { kind: "available" },
}: {
  baseline: ActivityEntryFormValues;
  values: ActivityEntryFormValues;
  validation: ActivityValidationResult;
  baselineReadState?: PersonalActivityReadState;
}) {
  const issues = getFieldIssueMap(validation.issues);
  return getActivityDirtyFields(values, baseline).map((field) => ({
    field,
    label: getActivityFieldLabel(field),
    before: baselineReadState.kind === "available" ? reviewValue(field, baseline[field], false, false)
      : baselineReadState.kind === "checking" ? "Loading" : "Unavailable",
    after: reviewValue(field, values[field], true, Boolean(issues[field])),
    issue: issues[field],
  }));
}

export type ActivityFieldNavigationTarget = {
  viewMode: "table";
  detailDayKey: string | undefined;
  inputId: string;
  fallbackId: string;
};

export function getActivityFieldNavigationTarget({
  repDateKey, dateKey, field, editable,
}: {
  repDateKey: string;
  dateKey: string;
  field: ActivityFieldKey;
  editable: boolean;
}): ActivityFieldNavigationTarget {
  const fallbackId = getActivityFieldTargetId(repDateKey, "date");
  return {
    viewMode: "table",
    detailDayKey: editable && field === "householdDetail" ? dateKey : undefined,
    inputId: editable ? getActivityFieldTargetId(repDateKey, field) : fallbackId,
    fallbackId,
  };
}

export function getActivityFieldFocusState(
  request: ActivityFieldNavigationTarget & { scopeKey: string },
  current: { scopeKey: string; viewMode: "table" | "calendar"; detailDayKey: string | undefined },
): "discard" | "wait" | "ready" {
  if (request.scopeKey !== current.scopeKey) return "discard";
  if (request.viewMode !== current.viewMode || request.detailDayKey !== current.detailDayKey) return "wait";
  return "ready";
}

// The caller waits for the target view/dialog to commit before resolving this ID.
// IDs include the current Rep/date; a disabled or unavailable input falls back to its row.
export function focusActivityField(
  documentRoot: Pick<Document, "getElementById">,
  target: Pick<ActivityFieldNavigationTarget, "inputId" | "fallbackId">,
): boolean {
  const input = documentRoot.getElementById(target.inputId);
  const element = input && !input.hasAttribute("disabled")
    ? input
    : documentRoot.getElementById(target.fallbackId);
  if (!element) return false;
  element.scrollIntoView({ block: "center", inline: "center" });
  element.focus({ preventScroll: true });
  return true;
}
