import { computedRepStatsValue, protectedRepStatsValue } from "./metrics";
import type { ReportStats } from "./report-stats-types";
import type { ReportBenchmark } from "./report-stats-view";
import type { RepGoal } from "../mvp-setup/types";
import type { OfficialProjectionComputed, RepStatsValue } from "./types";
import type { OwnOfficialGoalReadState } from "../../official-goals/own-goal-state";
export type ReportGoalReadState = OwnOfficialGoalReadState | { kind: "available"; scope: { month: string } } | { kind: "loading" | "unavailable" | "protected" };

/** Presentation benchmark only: selected-month resolution stays with the scoped goal reader. */
export function buildReportBenchmark({ report, state, goal, projection, currentMonth }: {
  report: ReportStats; state: ReportGoalReadState; goal: RepGoal | undefined;
  projection?: RepStatsValue<OfficialProjectionComputed>; currentMonth: boolean;
}): ReportBenchmark {
  const actual = report.totals.kind === "computed"
    ? computedRepStatsValue(report.totals.value.soldAllstateItems, report.totals.detail, report.totals.productionActivityTruthSlice)
    : report.totals;
  const goalProtection = state.kind !== "available" ? protectedRepStatsValue<number>(state.kind === "loading" ? "NOT_YET_LOADED" : "PROTECTED_UNAVAILABLE",
    state.kind === "loading" ? "Loading" : "Unavailable", state.kind === "loading" ? "Loading official goals." : "Official goals unavailable.")
    : state.scope.month !== report.period.key || goal && goal.periodKey !== report.period.key
      ? protectedRepStatsValue<number>("PROTECTED_UNAVAILABLE", "Unavailable", "Official goal does not match the selected report month.")
    : !goal ? protectedRepStatsValue<number>("NO_GOAL_CONFIGURED", "Not configured", "No official SAI goal is configured for this month.") : undefined;
  const goalValue = goalProtection ?? computedRepStatsValue(goal!.targetValue, "Selected month's dated official SAI goal.");
  const result = (percent: boolean): RepStatsValue<number> => {
    if (goalProtection) return goalProtection;
    if (actual.kind === "protected") return actual;
    if (percent && goal!.targetValue <= 0) return protectedRepStatsValue("NOT_COMPUTABLE", "Unavailable", "A positive official goal is required for attainment.");
    return computedRepStatsValue(percent ? actual.value / goal!.targetValue * 100 : Math.max(goal!.targetValue - actual.value, 0),
      percent ? "100 × current SAI / positive official goal." : "max(official goal − current SAI, 0).", actual.productionActivityTruthSlice);
  };
  const projected = currentMonth ? goalProtection ?? (actual.kind === "protected" ? actual : projection?.kind === "computed" ? {
    ...projection, value: projection.value.projectedFinish,
  } : projection ?? protectedRepStatsValue<number>("PROTECTED_UNAVAILABLE", "Unavailable", "Current-month projection inputs are unavailable.")) : undefined;
  return { goal: goalValue, actual, attainment: result(true), remaining: result(false), ...(projected ? { projection: projected } : {}) };
}

