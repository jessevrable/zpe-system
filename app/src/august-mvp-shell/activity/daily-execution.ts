import type { PersonalActivityReadState } from "../stats/activity-read-state";

const wholeFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function getDailyExecutionMetricPresentation({
  activityReadState,
  currentValue,
  targetValue,
  unitLabel,
}: {
  activityReadState: PersonalActivityReadState;
  currentValue: number | undefined;
  targetValue: number | undefined;
  unitLabel?: string;
}): {
  state: "complete" | "in-progress" | "recorded" | "not-entered" | "protected";
  valueLabel: string;
  targetLabel: string;
} {
  const targetLabel = targetValue === undefined
    ? "Daily target not configured"
    : `Daily target: ${wholeFormatter.format(targetValue)}${unitLabel ? ` ${unitLabel}` : ""}`;

  if (activityReadState.kind !== "available") {
    return {
      state: "protected",
      valueLabel: activityReadState.kind === "checking" ? "Loading" : "Unavailable",
      targetLabel,
    };
  }

  if (currentValue === undefined || currentValue === 0) {
    return { state: "not-entered", valueLabel: "Not entered", targetLabel };
  }

  const actual = `${wholeFormatter.format(currentValue)}${unitLabel ? ` ${unitLabel}` : ""}`;
  if (targetValue === undefined || targetValue <= 0) {
    return { state: "recorded", valueLabel: actual, targetLabel };
  }

  return {
    state: currentValue >= targetValue ? "complete" : "in-progress",
    valueLabel: `${actual} / ${wholeFormatter.format(targetValue)}${unitLabel ? ` ${unitLabel}` : ""}`,
    targetLabel,
  };
}
