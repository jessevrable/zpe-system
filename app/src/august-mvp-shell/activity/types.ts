import type { RepId, UserId } from "../mvp-setup";

export const ACTIVITY_DOGFOOD_BOUNDARY =
  "Dogfood-only, session-memory Activity row state. It is non-production, disposable, not official activity truth, not shared, and connected only to current-rep personal Rep Stats display; it is not connected to official Stats, persistence, auth, reports, exports, Leaderboard, competition, compensation, CRM, or Allstate ingestion.";

export const HOUSEHOLD_DETAIL_THRESHOLD = 3;

export const ACTIVITY_SELF_EDIT_WINDOW_LABEL =
  "Current month plus previous two calendar months";

export type ActivityMetricId =
  | "CALLS"
  | "TALK_TIME_MINUTES"
  | "POLICY_QUOTES"
  | "SOLD_POLICIES"
  | "SOLD_ALLSTATE_ITEMS"
  | "SOLD_NON_ALLSTATE_ITEMS"
  | "SOLD_ALLSTATE_PREMIUM"
  | "SOLD_NON_ALLSTATE_PREMIUM"
  | "TOTAL_HOUSEHOLDS_SOLD"
  | "BUNDLED_HOUSEHOLDS"
  | "FINANCIAL_SERVICES_REFERRALS";

export type ActivityEntryFormValues = {
  date: string;
  calls: string;
  talkTimeMinutes: string;
  policyQuotes: string;
  soldPolicies: string;
  soldAllstateItems: string;
  soldNonAllstateItems: string;
  soldAllstatePremium: string;
  soldNonAllstatePremium: string;
  totalHouseholdsSold: string;
  bundledHouseholds: string;
  financialServicesReferrals: string;
  householdDetail: string;
};

export type ActivityFieldKey = keyof ActivityEntryFormValues;

export type ActivityNumericFieldKey = Exclude<ActivityFieldKey, "date" | "householdDetail">;

export type ActivityNumericFieldKind = "whole" | "currency";

export type ActivityMetricField = {
  key: ActivityNumericFieldKey;
  sourceMetricId: ActivityMetricId;
  label: string;
  kind: ActivityNumericFieldKind;
  inputMode: "numeric" | "decimal";
  step: string;
};

export type ActivityRowValues = {
  calls: number;
  talkTimeMinutes: number;
  policyQuotes: number;
  soldPolicies: number;
  soldAllstateItems: number;
  soldNonAllstateItems: number;
  soldAllstatePremium: number;
  soldNonAllstatePremium: number;
  totalHouseholdsSold: number;
  bundledHouseholds: number;
  financialServicesReferrals: number;
};

export type ActivityDogfoodRowStatus =
  | "DOGFOOD_SESSION_ENTRY"
  | "INVALID_INCOMPLETE"
  | "NOT_CONNECTED_TO_OFFICIAL_PERSISTENCE"
  | "NOT_OFFICIAL_SHARED_OUTPUT"
  | "OUTSIDE_EDITABLE_WINDOW"
  | "UNAVAILABLE_NOT_ENOUGH_INFORMATION";

export type ActivityDogfoodRow = {
  id: string;
  date: string;
  actorUserId: UserId;
  actorName: string;
  affectedRepId: RepId;
  affectedRepName: string;
  values: ActivityRowValues;
  householdDetail: string;
  status: "DOGFOOD_SESSION_ENTRY";
  capturedAt: string;
  updatedAt: string;
  editCount: number;
  boundary: string;
  storageMode: "SESSION_MEMORY_ONLY";
  productionPersistence: false;
  officialActivityState: false;
  sharedVisibleActivityState: false;
  feedsPersonalRepStats: true;
  feedsOfficialStats: false;
  feedsLeaderboard: false;
  feedsCompetitionStandings: false;
  feedsReportsOrExports: false;
  feedsCompensation: false;
};

export type ActivityValidationIssue = {
  field: ActivityFieldKey;
  message: string;
};

export type ParsedActivityEntry = {
  date: string;
  values: ActivityRowValues;
  householdDetail: string;
};

export type ActivityValidationResult =
  | {
      valid: true;
      issues: [];
      parsed: ParsedActivityEntry;
    }
  | {
      valid: false;
      issues: ActivityValidationIssue[];
      parsed?: undefined;
    };
