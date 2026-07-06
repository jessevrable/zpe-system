import type { RepId, UserId } from "../mvp-setup";

export const ACTIVITY_DOGFOOD_BOUNDARY =
  "Preview Activity rows stay in the current browser session. They are available for personal Home and Rep Stats display only; they are not shared, exported, used for Leaderboard, or treated as finalized records.";

export const APP_LOCAL_OFFICIAL_ACTIVITY_BOUNDARY =
  "Saved Activity preview rows use browser-local durable storage after validation. They can support personal Home, Goals, and Rep Stats views for the current rep; they are not shared, exported, used for Leaderboard, or treated as finalized records.";

export const APP_LOCAL_PERSONAL_READ_BOUNDARY =
  "Personal Home, Goals, and Rep Stats can use saved preview Activity rows for the current rep only. These rows stay private to browser-local preview storage and do not feed Leaderboard, Competition, shared team views, exports, or integrations.";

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

export type ActivityDetailFieldKey =
  | "soldAllstatePremium"
  | "soldNonAllstatePremium"
  | "householdDetail";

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
  feedsPersonalRepStats: false;
  feedsOfficialStats: false;
  feedsLeaderboard: false;
  feedsCompetitionStandings: false;
  feedsReportsOrExports: false;
  feedsCompensation: false;
};

export type ActivityOfficialRowStatus =
  | "APP_LOCAL_OFFICIAL_ACCEPTED"
  | "APP_LOCAL_OFFICIAL_UPDATED";

export type ActivityTraceActionType = "CREATE" | "UPDATE";

export type ActivityTraceValidationResult = "ACCEPTED" | "REJECTED";

export type ActivityTraceSourceOrigin =
  | "ACTIVITY_PAGE_FORM"
  | "APP_LOCAL_REPOSITORY";

export type ActivityActorContext = {
  userId: UserId;
  displayName: string;
};

export type ActivityOwnerRepContext = {
  repId: RepId;
  displayName: string;
};

export type ActivityOfficialSourceProvenance = {
  sourceChannel: "ACTIVITY_PAGE_FORM";
  sourceDocuments: readonly string[];
  productionPersistence: false;
  officialProductionPersistence: false;
  appLocalOnly: true;
  dogfoodMigrated: false;
  boundary: string;
};

export type ActivityDetailCompletion = {
  soldAllstatePremiumProvided: boolean;
  soldNonAllstatePremiumProvided: boolean;
  householdDetailProvided: boolean;
};

export type ActivityOfficialRow = {
  id: string;
  date: string;
  actingUser: ActivityActorContext;
  activityOwnerRep: ActivityOwnerRepContext;
  userRepMappingStatus: "RESOLVED_SELF_ENTRY";
  selfEntry: true;
  status: ActivityOfficialRowStatus;
  createdAt: string;
  updatedAt: string;
  editCount: number;
  editReviewState: "INSIDE_SELF_EDIT_WINDOW";
  values: ActivityRowValues;
  householdDetail: string;
  detailCompletion: ActivityDetailCompletion;
  sourceProvenance: ActivityOfficialSourceProvenance;
  boundary: string;
  storageMode: "APP_LOCAL_BROWSER_DURABLE";
  productionPersistence: false;
  officialActivityState: true;
  officialProductionPersistence: false;
  sharedVisibleActivityState: false;
  feedsPersonalRepStats: true;
  feedsOfficialStats: false;
  feedsLeaderboard: false;
  feedsCompetitionStandings: false;
  feedsOperatingOverviewOfficialMetrics: false;
  feedsReportsOrExports: false;
  feedsCompensation: false;
  feedsCrmOrAllstate: false;
};

export type ActivityTraceEntry = {
  id: string;
  rowId?: string;
  rowDate?: string;
  actor?: ActivityActorContext;
  ownerRep?: ActivityOwnerRepContext;
  actionType: ActivityTraceActionType;
  timestamp: string;
  statusTransition?: {
    from: ActivityOfficialRowStatus | "NO_PRIOR_ROW";
    to: ActivityOfficialRowStatus | "REJECTED";
  };
  validationResult: ActivityTraceValidationResult;
  validationMessages: readonly string[];
  sourceOrigin: ActivityTraceSourceOrigin;
  priorValueSummary?: string;
  newValueSummary?: string;
  productionAuditStorage: false;
  appLocalOnly: true;
  boundary: string;
};

export type ActivityValidationIssue = {
  field: ActivityFieldKey;
  message: string;
};

export type ParsedActivityEntry = {
  date: string;
  values: ActivityRowValues;
  householdDetail: string;
  detailCompletion: ActivityDetailCompletion;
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
