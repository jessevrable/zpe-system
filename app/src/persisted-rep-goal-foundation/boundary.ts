export const B035_TARGET_ID = "FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION" as const;

export const B035_STORAGE_NAMESPACE =
  "zpe:b035:first-persisted-rep-goal-foundation:v1" as const;

export const B035_SOURCE_REFERENCES = [
  "ZPE-BUILD-034",
  "ZPE-BUILD-035",
  "ZPE-APP-002",
  "ZPE-LIFECYCLE-001",
  "ZPE-LIFECYCLE-002",
  "ZPE-IDENTITY-001",
  "ZPE-GOALS-001",
  "ZPE-GOALS-002",
] as const;

export const B035_FOUNDATION_BOUNDARIES = [
  "Local browser persistence only.",
  "Non-production foundation surface.",
  "Create, read, and update only.",
  "No delete behavior.",
  "No activity tracking.",
  "No dashboards or shared outputs.",
  "No formulas, projections, scoring, ranking, compensation, or integrations.",
  "No auth, security-rule, route-guard, deployment, package, config, or dependency changes.",
] as const;

export const B035_RECORD_CLASSES = [
  "Persistence-backed rep foundation records.",
  "Roster/rep lifecycle status context.",
  "Official goal record representations.",
  "Private planning target record representations.",
] as const;

export const B035_BLOCKED_SCOPE = [
  "Firestore schema, collections, API routes, auth, security rules, route guards, deployment, package, config, or dependency changes.",
  "User-to-rep mapping implementation, role enforcement, permissions, manager hierarchy, or production workflow authority.",
  "Delete behavior, activity submission, correction, audit, shared output publication, dashboard operation, formula execution, or recalculation.",
  "Scoring, ranking, leaderboard, compensation, CRM, Allstate integration, production data ingestion, or customer-data handling.",
] as const;

export const B035_LIFECYCLE_STATUS_VALUES = [
  "PENDING",
  "ACTIVE",
  "INACTIVE",
  "ARCHIVED",
  "TEST",
] as const;

export const B035_PRODUCTION_CLASSIFICATIONS = [
  "PRODUCTION",
  "TEST",
] as const;

export const B035_GOAL_METRICS = [
  "SOLD_ALLSTATE_ITEMS",
  "CALLS",
  "POLICY_QUOTES",
  "SOLD_POLICIES",
  "TALK_TIME_MINUTES",
] as const;

export const B035_BASELINE_WINDOWS = [
  "LAST_30_DAYS",
  "LAST_60_DAYS",
  "LAST_FULL_MONTH",
  "LAST_3_FULL_MONTHS",
] as const;
