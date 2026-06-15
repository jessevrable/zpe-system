import {
  B035_BASELINE_WINDOWS,
  B035_GOAL_METRICS,
  B035_LIFECYCLE_STATUS_VALUES,
  B035_PRODUCTION_CLASSIFICATIONS,
} from "./boundary";
import type {
  B035OfficialGoalInput,
  B035PrivatePlanningTargetInput,
  B035RepRecordInput,
  B035ValidationIssue,
  B035ValidationResult,
} from "./types";

function textRequired(field: string, value: string): B035ValidationIssue[] {
  return value.trim()
    ? []
    : [{ field, message: "Required for the B035 local foundation record." }];
}

function nonNegativeNumber(field: string, value: number): B035ValidationIssue[] {
  return Number.isFinite(value) && value >= 0
    ? []
    : [{ field, message: "Must be a non-negative number." }];
}

function result(issues: B035ValidationIssue[]): B035ValidationResult {
  return {
    valid: issues.length === 0,
    issues,
  };
}

export function validateRepRecordInput(
  input: B035RepRecordInput,
): B035ValidationResult {
  const issues: B035ValidationIssue[] = [
    ...textRequired("repIdentityReference", input.repIdentityReference),
    ...textRequired("displayName", input.displayName),
  ];

  if (!B035_LIFECYCLE_STATUS_VALUES.includes(input.lifecycleStatus)) {
    issues.push({
      field: "lifecycleStatus",
      message: "Must preserve a lifecycle-owned status value.",
    });
  }

  if (!B035_PRODUCTION_CLASSIFICATIONS.includes(input.productionClassification)) {
    issues.push({
      field: "productionClassification",
      message: "Must preserve production versus test distinction.",
    });
  }

  return result(issues);
}
export function validateOfficialGoalInput(
  input: B035OfficialGoalInput,
): B035ValidationResult {
  const issues: B035ValidationIssue[] = [
    ...textRequired("repIdentityReference", input.repIdentityReference),
    ...textRequired("periodKey", input.periodKey),
    ...nonNegativeNumber("targetValue", input.targetValue),
  ];

  if (!B035_GOAL_METRICS.includes(input.metric)) {
    issues.push({
      field: "metric",
      message: "Metric must stay within current B035 goal record scope.",
    });
  }

  if (input.unresolvedGoal && input.zeroValueGoal) {
    issues.push({
      field: "goalState",
      message: "Unresolved goal and intentionally zero-valued goal must remain distinct.",
    });
  }

  return result(issues);
}

export function validatePlanningTargetInput(
  input: B035PrivatePlanningTargetInput,
): B035ValidationResult {
  const issues: B035ValidationIssue[] = [
    ...textRequired("repIdentityReference", input.repIdentityReference),
    ...textRequired("periodKey", input.periodKey),
    ...nonNegativeNumber("targetValue", input.targetValue),
  ];

  if (!B035_GOAL_METRICS.includes(input.metric)) {
    issues.push({
      field: "metric",
      message: "Metric must stay within current B035 planning target scope.",
    });
  }

  if (!B035_BASELINE_WINDOWS.includes(input.baselineWindow)) {
    issues.push({
      field: "baselineWindow",
      message: "Baseline window must stay within ZPE-GOALS-002 approved windows.",
    });
  }

  return result(issues);
}
