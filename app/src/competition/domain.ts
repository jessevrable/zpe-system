/** B088 wire types. Decimal configuration and rational scores never use rounded numbers as truth. */
export const COMPETITION_STANDARD_METRICS = [
  "CALLS", "TALK_TIME_MINUTES", "POLICY_QUOTES", "SOLD_POLICIES", "SOLD_ALLSTATE_ITEMS",
  "SOLD_NON_ALLSTATE_ITEMS", "TOTAL_HOUSEHOLDS_SOLD", "BUNDLED_HOUSEHOLDS", "FINANCIAL_SERVICES_REFERRALS",
] as const;
export type CompetitionStandardMetricId = typeof COMPETITION_STANDARD_METRICS[number];
export const COMPETITION_DAILY_GOAL_METRICS = ["CALLS", "TALK_TIME_MINUTES", "POLICY_QUOTES", "SOLD_POLICIES"] as const;
export type CompetitionDailyGoalMetricId = typeof COMPETITION_DAILY_GOAL_METRICS[number];
export type CompetitionScoringMode = "UNIT" | "DAILY_GOAL_PROGRESS";
export type ExactPoints = { numerator: string; denominator: string };
export type CompetitionMetricRule = {
  /** Stable within this contest. A custom display name is never a field identity. */
  id: string;
  kind: "STANDARD" | "CUSTOM";
  metricId?: CompetitionStandardMetricId;
  name: string;
  definition: string;
  mode: CompetitionScoringMode;
  points: string;
  multiplier: string;
  factor: string;
  enabled: boolean;
  showOnBoard: boolean;
};
export type CompetitionDefinition = {
  name: string;
  startDate: string;
  endDate: string;
  participantRepIds: string[];
  metrics: CompetitionMetricRule[];
  pyramidBonusEnabled: boolean;
};
export type CompetitionState = "DRAFT" | "UPCOMING" | "ACTIVE" | "AWAITING_FINALIZATION" | "FINALIZED" | "DEACTIVATED";
export type CompetitionGoalSnapshot = {
  repId: string;
  monthKey: string;
  targets: Partial<Record<CompetitionDailyGoalMetricId, number | null>>;
  /** Frozen resolution/version context, supplied by the existing official-goal resolver. */
  provenance: string;
};
export type CompetitionParticipantSnapshot = {
  repId: string;
  displayName: string;
};
export type CompetitionDayInput = {
  repId: string;
  dateKey: string;
  quantities: Partial<Record<CompetitionStandardMetricId, number>>;
  customCounts: Record<string, number>;
  /** Authoritative historical eligibility, not today's lifecycle or projection-calendar choice. */
  bonusEligible?: boolean;
};
export type CompetitionScoreInput = {
  definition: CompetitionDefinition;
  /** Server has already applied the retained-current versus excluded-future entrant policy. */
  participants: CompetitionParticipantSnapshot[];
  goals: CompetitionGoalSnapshot[];
  days: CompetitionDayInput[];
  /** Includes confirmed absent dates/fields only after complete authoritative reads. */
  inputComplete: boolean;
  /** Only an already validated active scoring revision may intentionally disable every scoring lane. */
  allowNoEnabledScoring?: boolean;
  /** Authoritative agency date; future dates must not be scored. */
  throughDate: string;
};
export type CompetitionMetricContribution = {
  metricRuleId: string;
  name: string;
  quantity: number;
  mode: CompetitionScoringMode;
  points: string;
  multiplier: string;
  factor: string;
  goal: number | null;
  contribution: ExactPoints;
};
export type CompetitionDayBreakdown = {
  dateKey: string;
  contributions: CompetitionMetricContribution[];
  bonusEligible: boolean;
  goalsHit: number;
  bonus: ExactPoints;
  total: ExactPoints;
};
export type CompetitionStanding = {
  repId: string;
  displayName: string;
  rank: number;
  total: ExactPoints;
  /** Rule identities and period totals only; no raw Activity or personal daily targets. */
  metricTotals: Record<string, number>;
};
export type CompetitionPrivateScore = CompetitionStanding & { days: CompetitionDayBreakdown[] };
export type CompetitionScoreResult = {
  status: "COMPUTABLE";
  standings: CompetitionStanding[];
  privateScores: CompetitionPrivateScore[];
} | {
  status: "NOT_COMPUTABLE";
  issues: string[];
  /** Known contributions are evidence only, never a complete official score or rank. */
  standings: [];
  privateScores: [];
};
export type CompetitionIssue = { path: string; message: string };
export const COMPETITION_BONUS_POINTS = [0, 150, 200, 250, 300] as const;
export const COMPETITION_METRIC_LABELS: Record<CompetitionStandardMetricId, string> = {
  CALLS: "Calls", TALK_TIME_MINUTES: "Talk minutes", POLICY_QUOTES: "Quotes", SOLD_POLICIES: "Policies",
  SOLD_ALLSTATE_ITEMS: "Allstate items", SOLD_NON_ALLSTATE_ITEMS: "Non-Allstate items",
  TOTAL_HOUSEHOLDS_SOLD: "Households", BUNDLED_HOUSEHOLDS: "Bundled households", FINANCIAL_SERVICES_REFERRALS: "FS referrals",
};
