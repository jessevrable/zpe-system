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

/** Derived from the current server-resolved assignment on each authoritative read. */
export function currentPerformanceEditorAccess(context: ReadContext) {
  const allowed = (permission: string) => context.role === "ADMIN" &&
    context.capabilities.includes(permission);
  return {
    positions: allowed("MANAGE_PERFORMANCE_POSITIONS"),
    targets: allowed("MANAGE_AGENCY_GOALS"),
    holidays: allowed("MANAGE_AGENCY_HOLIDAY_LIST"),
    reports: allowed("SUBMIT_AGENCY_ALLSTATE_REPORT") && allowed("SUBMIT_AGENCY_VC_REPORT"),
  };
}
