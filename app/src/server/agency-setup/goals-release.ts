import "server-only";
import { isMonthKey } from "./performance-domain";

/** Set once at the approved rollout, in agency-calendar YYYY-MM; never derive it from a later request. */
export function goalsLaunchMonth(): string | null {
  const value = process.env.ZPE_GOALS_V2_LAUNCH_MONTH;
  if (value && isMonthKey(value)) return value;
  if (process.env.NODE_ENV === "production") throw new Error("GOALS_LAUNCH_MONTH_NOT_BOUND");
  return null;
}
