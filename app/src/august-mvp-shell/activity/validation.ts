import { getActivityEditWindow, getAgencyCalendarDate, isCalendarDateKey } from "./agency-calendar";
import {
  ACTIVITY_SELF_EDIT_WINDOW_LABEL,
  HOUSEHOLD_DETAIL_THRESHOLD,
  type ActivityEntryFormValues,
  type ActivityFieldKey,
  type ActivityMetricField,
  type ActivityNumericFieldKey,
  type ActivityRowValues,
  type ActivityValidationIssue,
  type ActivityValidationResult,
} from "./types";

export const activityMetricFields: readonly ActivityMetricField[] = [
  {
    key: "calls",
    sourceMetricId: "CALLS",
    label: "Calls",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "talkTimeMinutes",
    sourceMetricId: "TALK_TIME_MINUTES",
    label: "Talk Time (Minutes)",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "policyQuotes",
    sourceMetricId: "POLICY_QUOTES",
    label: "Policy Quotes",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "soldPolicies",
    sourceMetricId: "SOLD_POLICIES",
    label: "Sold Policies",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "soldAllstateItems",
    sourceMetricId: "SOLD_ALLSTATE_ITEMS",
    label: "Sold Allstate Items",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "soldNonAllstateItems",
    sourceMetricId: "SOLD_NON_ALLSTATE_ITEMS",
    label: "Sold Non-Allstate Items",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "soldAllstatePremium",
    sourceMetricId: "SOLD_ALLSTATE_PREMIUM",
    label: "Sold Allstate Premium",
    kind: "currency",
    inputMode: "decimal",
    step: "0.01",
  },
  {
    key: "soldNonAllstatePremium",
    sourceMetricId: "SOLD_NON_ALLSTATE_PREMIUM",
    label: "Sold Non-Allstate Premium",
    kind: "currency",
    inputMode: "decimal",
    step: "0.01",
  },
  {
    key: "totalHouseholdsSold",
    sourceMetricId: "TOTAL_HOUSEHOLDS_SOLD",
    label: "Total Households Sold",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "bundledHouseholds",
    sourceMetricId: "BUNDLED_HOUSEHOLDS",
    label: "Bundled Households",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
  {
    key: "financialServicesReferrals",
    sourceMetricId: "FINANCIAL_SERVICES_REFERRALS",
    label: "Financial Services Referrals",
    kind: "whole",
    inputMode: "numeric",
    step: "1",
  },
] as const;

/** An accepted row can exist for audit and revision without being an entered day. */
export function hasPositiveActivityMetric(values: ActivityRowValues): boolean {
  return activityMetricFields.some((field) => values[field.key] > 0);
}

export function isBlankEquivalentNumericInput(value: string, kind: ActivityMetricField["kind"]): boolean {
  const trimmed = value.trim();
  return trimmed === "" || (Number(trimmed) === 0 &&
    (kind === "whole" ? wholeNumberPattern : currencyPattern).test(trimmed));
}

export function hasCompletedPremiumInput(value: string): boolean {
  const parsed = parsePremiumValue(value.trim());
  return parsed !== undefined && parsed > 0;
}

const wholeNumberPattern = /^\d+$/;
const currencyPattern = /^\d+(?:\.\d+)?$/;

function hasPremiumCentPrecision(value: string): boolean {
  return currencyPattern.test(value) && (value.split(".")[1] ?? "").replace(/0+$/, "").length <= 2;
}

/** Accept cents as entered; extra trailing zeroes do not add meaningful precision. */
function parsePremiumValue(value: string): number | undefined {
  if (!hasPremiumCentPrecision(value)) return undefined;
  const [whole, fraction = ""] = value.split(".");
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return undefined;
  const exact = `${whole.replace(/^0+(?=\d)/, "")}.${fraction.slice(0, 2).padEnd(2, "0")}`;
  // The row stores a number. Reject input that number cannot retain rather than
  // accepting an amount whose submitted cents change during serialization.
  return parsed.toFixed(2) === exact ? parsed : undefined;
}

export function getTodayDateValue(date = new Date()): string {
  return getAgencyCalendarDate(date);
}

export function createInitialActivityFormValues(
  date = getTodayDateValue(),
): ActivityEntryFormValues {
  return {
    date,
    calls: "",
    talkTimeMinutes: "",
    policyQuotes: "",
    soldPolicies: "",
    soldAllstateItems: "",
    soldNonAllstateItems: "",
    soldAllstatePremium: "",
    soldNonAllstatePremium: "",
    totalHouseholdsSold: "",
    bundledHouseholds: "",
    financialServicesReferrals: "",
    householdDetail: "",
  };
}

export function activityRowToFormValues(row: {
  date: string;
  detailCompletion?: {
    soldAllstatePremiumProvided: boolean;
    soldNonAllstatePremiumProvided: boolean;
    householdDetailProvided: boolean;
  };
  values: ActivityRowValues;
  householdDetail: string;
}): ActivityEntryFormValues {
  return {
    date: row.date,
    calls: row.values.calls > 0 ? String(row.values.calls) : "",
    talkTimeMinutes: row.values.talkTimeMinutes > 0 ? String(row.values.talkTimeMinutes) : "",
    policyQuotes: row.values.policyQuotes > 0 ? String(row.values.policyQuotes) : "",
    soldPolicies: row.values.soldPolicies > 0 ? String(row.values.soldPolicies) : "",
    soldAllstateItems: row.values.soldAllstateItems > 0 ? String(row.values.soldAllstateItems) : "",
    soldNonAllstateItems: row.values.soldNonAllstateItems > 0 ? String(row.values.soldNonAllstateItems) : "",
    soldAllstatePremium:
      row.values.soldAllstatePremium <= 0 || row.detailCompletion?.soldAllstatePremiumProvided === false
        ? ""
        : formatCurrencyInput(row.values.soldAllstatePremium),
    soldNonAllstatePremium:
      row.values.soldNonAllstatePremium <= 0 || row.detailCompletion?.soldNonAllstatePremiumProvided === false
        ? ""
        : formatCurrencyInput(row.values.soldNonAllstatePremium),
    totalHouseholdsSold: row.values.totalHouseholdsSold > 0 ? String(row.values.totalHouseholdsSold) : "",
    bundledHouseholds: row.values.bundledHouseholds > 0 ? String(row.values.bundledHouseholds) : "",
    financialServicesReferrals: row.values.financialServicesReferrals > 0 ? String(row.values.financialServicesReferrals) : "",
    householdDetail:
      row.detailCompletion?.householdDetailProvided === false ? "" : row.householdDetail,
  };
}

export function parseDateInput(value: string): Date | undefined {
  if (!isCalendarDateKey(value)) return undefined;
  const parts = value.split("-").map((part) => Number(part));

  if (parts.length !== 3 || parts.some((part) => !Number.isInteger(part))) {
    return undefined;
  }

  const year = parts[0];
  const month = parts[1];
  const day = parts[2];

  if (year === undefined || month === undefined || day === undefined) {
    return undefined;
  }

  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return undefined;
  }

  return parsed;
}

export function isActivityDateInsideSelfEditWindow(
  dateValue: string,
  today: Date | string = new Date(),
): boolean {
  const window = getActivityEditWindow(today);
  return Boolean(window && isCalendarDateKey(dateValue) &&
    dateValue >= window.firstEditableDay && dateValue <= window.today);
}

export function shouldRequireHouseholdDetail(values: ActivityEntryFormValues): boolean {
  const totalHouseholds = Number(values.totalHouseholdsSold);

  return Number.isFinite(totalHouseholds) && totalHouseholds >= HOUSEHOLD_DETAIL_THRESHOLD;
}

export function shouldRequireSoldAllstatePremium(
  values: ActivityEntryFormValues,
): boolean {
  const soldAllstateItems = Number(values.soldAllstateItems);

  return Number.isFinite(soldAllstateItems) && soldAllstateItems >= 1;
}

export function shouldRequireSoldNonAllstatePremium(
  values: ActivityEntryFormValues,
): boolean {
  const soldNonAllstateItems = Number(values.soldNonAllstateItems);

  return Number.isFinite(soldNonAllstateItems) && soldNonAllstateItems >= 1;
}

export function validateActivityEntryForm(
  values: ActivityEntryFormValues,
  today: Date | string = new Date(),
  options: { allowOlderExistingRowAmendment?: boolean } = {},
): ActivityValidationResult {
  const issues: ActivityValidationIssue[] = [];
  const parsedValues = {} as Record<ActivityNumericFieldKey, number>;

  if (!values.date) {
    issues.push({ field: "date", message: "Date is required." });
  } else if (!parseDateInput(values.date)) {
    issues.push({ field: "date", message: "Use a valid date." });
  } else if (options.allowOlderExistingRowAmendment
    ? values.date > getTodayDateValue(typeof today === "string" ? new Date(`${today}T12:00:00`) : today)
    : !isActivityDateInsideSelfEditWindow(values.date, today)) {
    issues.push({
      field: "date",
      message: options.allowOlderExistingRowAmendment
        ? "Future dates cannot be amended."
        : `Date is outside the activity edit window: ${ACTIVITY_SELF_EDIT_WINDOW_LABEL}.`,
    });
  }

  for (const field of activityMetricFields) {
    const rawValue = values[field.key].trim();

    if (!rawValue) {
      parsedValues[field.key] = 0;
      continue;
    }

    if (field.kind === "whole" && !wholeNumberPattern.test(rawValue)) {
      issues.push({
        field: field.key,
        message: `${field.label} must be a whole non-negative number.`,
      });
      continue;
    }

    if (field.kind === "currency" && !hasPremiumCentPrecision(rawValue)) {
      issues.push({
        field: field.key,
        message: `${field.label} must be a non-negative amount with at most two decimal places.`,
      });
      continue;
    }

    const parsed = field.kind === "currency" ? parsePremiumValue(rawValue) : Number(rawValue);

    if (parsed === undefined) {
      issues.push({ field: field.key, message: `${field.label} is too large to preserve cents.` });
      continue;
    }

    if (!Number.isFinite(parsed) || parsed < 0) {
      issues.push({
        field: field.key,
        message: `${field.label} must be non-negative.`,
      });
      continue;
    }

    parsedValues[field.key] = parsed;
  }

  if (issues.length > 0) {
    return { valid: false, issues };
  }

  return {
    valid: true,
    issues: [],
    parsed: {
      date: values.date,
      values: parsedValues as ActivityRowValues,
      householdDetail: values.householdDetail.trim(),
      detailCompletion: {
        soldAllstatePremiumProvided: parsedValues.soldAllstatePremium > 0,
        soldNonAllstatePremiumProvided:
          parsedValues.soldNonAllstatePremium > 0,
        householdDetailProvided: values.householdDetail.trim().length > 0,
      },
    },
  };
}

export function getFieldIssueMap(
  issues: readonly ActivityValidationIssue[],
): Partial<Record<ActivityFieldKey, string>> {
  return issues.reduce<Partial<Record<ActivityFieldKey, string>>>((issueMap, issue) => {
    issueMap[issue.field] = issue.message;
    return issueMap;
  }, {});
}

export function formatCurrencyInput(value: number): string {
  return String(value);
}

export function normalizePremiumInput(value: string): string {
  const trimmed = value.trim();

  if (!trimmed) {
    return "";
  }

  const parsed = parsePremiumValue(trimmed);
  if (parsed === undefined) return trimmed;
  return parsed === 0 ? "" : String(parsed);
}
