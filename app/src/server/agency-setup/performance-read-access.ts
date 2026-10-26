type PerformanceReadView = "setup" | "reporting" | "report" | "summary";

type ReadContext = {
  role: string;
  capabilities: readonly string[];
};

const ADMIN_READS: Readonly<Record<PerformanceReadView, readonly string[]>> = {
  setup: ["VIEW_AGENCY_SETUP", "VIEW_REP_PROFILE", "VIEW_REP_OFFICIAL_GOALS",
    "VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"],
  reporting: ["VIEW_AGENCY_SETUP", "VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"],
  report: ["VIEW_AGENCY_SETUP", "VIEW_AGENCY_ITEM_TOTAL"],
  summary: ["VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"],
};

/** Call only after the server resolves the current assignment and acting agency. */
export function canReadAgencyPerformance(context: ReadContext, view: PerformanceReadView): boolean {
  if (context.role === "ADMIN") {
    return ADMIN_READS[view].every((permission) => context.capabilities.includes(permission));
  }
  return context.role === "REP" && view === "summary" &&
    context.capabilities.includes("VIEW_HOME_REP_MODE") && context.capabilities.includes("VIEW_OWN_GOALS");
}
