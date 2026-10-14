import { protectedRepStatsValue } from "./metrics";
import type { RepStatsValue } from "./types";

// Presentation state only; the Activity repository remains the read authority.
export type PersonalActivityReadState = {
  kind: "checking" | "available" | "protected";
};

export function getActivityReadProtection<T>(
  state: PersonalActivityReadState,
): RepStatsValue<T> | undefined {
  if (state.kind === "checking") {
    return protectedRepStatsValue(
      "NOT_YET_LOADED",
      "Loading",
      "Loading saved Activity.",
    );
  }

  if (state.kind === "protected") {
    return protectedRepStatsValue(
      "PROTECTED_UNAVAILABLE",
      "Unavailable",
      "Activity is unavailable. Reload this page to check again.",
    );
  }

  return undefined;
}

export function getPersonalValueLabel(value: RepStatsValue<unknown>): string {
  if (value.kind === "computed") return "Saved";
  return value.reason === "NO_DATA" ? "Not entered" : value.label;
}
