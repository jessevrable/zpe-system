import type {
  ActivityDogfoodRow,
  ActivityMetricId,
  ActivityOfficialRow,
  ActivityTraceEntry,
} from "../activity/types";
import type { ActiveCompetitionSeed, LeaderboardStandingSeedRow } from "../leaderboard/seed";
import type {
  AgencyGoal,
  DailyActivityGoal,
  DefaultRole,
  ManagerTeamScope,
  MvpSetupSeedData,
  PrivatePlanningTarget,
  Rep,
  RepGoal,
  Team,
  User,
  UserRepMapping,
} from "../mvp-setup";
import type { RuntimeProtectedState, RuntimeValue } from "./protected-state";
import type { RuntimeSourceState } from "./source-state";

export type RuntimeRecordFamily =
  | "AGENCY_CONTEXT"
  | "USER_IDENTITY"
  | "REP_IDENTITY"
  | "USER_REP_MAPPING"
  | "ROLE_PERMISSION_SCOPE"
  | "TEAM_MANAGER_SCOPE"
  | "OFFICIAL_GOAL"
  | "PRIVATE_PLANNING_TARGET"
  | "ACTIVITY_ROW"
  | "ACTIVITY_TRACE"
  | "COMPUTED_PERSONAL_OUTPUT"
  | "COMPUTED_SHARED_OUTPUT"
  | "COMPETITION_CONTEXT"
  | "LEADERBOARD_STANDING"
  | "PROTECTED_STATE";

export type RuntimeFamilyPersistenceClass = "persisted-input" | "derived-output" | "protected-state";

export const runtimeRecordFamilyDefinitions: Record<
  RuntimeRecordFamily,
  {
    persistenceClass: RuntimeFamilyPersistenceClass;
    appLocalOnly: boolean;
    detail: string;
  }
> = {
  AGENCY_CONTEXT: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Agency setup context vocabulary for synthetic seed review; future official persistence requires source approval.",
  },
  USER_IDENTITY: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "User identity context remains separate from rep identity, role, scope, and authorization.",
  },
  REP_IDENTITY: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Rep identity and lifecycle context must preserve history, non-deletion, and rep ID non-reuse boundaries.",
  },
  USER_REP_MAPPING: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "User-to-rep mapping provides actor/target context but does not grant visibility, mutation, or workflow authority.",
  },
  ROLE_PERMISSION_SCOPE: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Role, permission, and scope vocabulary is source-readable only and not runtime authorization enforcement.",
  },
  TEAM_MANAGER_SCOPE: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Team and manager scope context preserves assigned-team boundaries and no all-rep fallback.",
  },
  OFFICIAL_GOAL: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Official goal context is manager/admin-controlled future persistence and not rep-editable in this shell.",
  },
  PRIVATE_PLANNING_TARGET: {
    persistenceClass: "derived-output",
    appLocalOnly: true,
    detail:
      "Private planning targets stay private by default and do not feed shared outputs, competitions, or reports.",
  },
  ACTIVITY_ROW: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Activity row meaning requires actor, affected rep, effective date, metric values, Household Detail boundary, official completion, and trace.",
  },
  ACTIVITY_TRACE: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Trace and provenance preserve reconstructability without becoming operational truth authority.",
  },
  COMPUTED_PERSONAL_OUTPUT: {
    persistenceClass: "derived-output",
    appLocalOnly: true,
    detail:
      "Personal Rep Stats, goal progress, pace, gap, projections, and pyramid display remain derived and protected-state-aware.",
  },
  COMPUTED_SHARED_OUTPUT: {
    persistenceClass: "derived-output",
    appLocalOnly: true,
    detail:
      "Shared outputs consume approved state without becoming truth, formula, authorization, report, export, or compensation authority.",
  },
  COMPETITION_CONTEXT: {
    persistenceClass: "persisted-input",
    appLocalOnly: true,
    detail:
      "Active competition setup context is synthetic only here; full setup, finalization, audit, Hall of Fame, and scoring mechanics are deferred.",
  },
  LEADERBOARD_STANDING: {
    persistenceClass: "derived-output",
    appLocalOnly: true,
    detail:
      "Leaderboard standings are current/live competition outputs and do not own finalized history, setup, reports, exports, or compensation.",
  },
  PROTECTED_STATE: {
    persistenceClass: "protected-state",
    appLocalOnly: true,
    detail:
      "Protected states preserve semantic differences such as unavailable, stale, unresolved, no goal, and not computable.",
  },
};

export type ActivityMetricIdentity = ActivityMetricId | "PYRAMID_HIT_REFERENCE";

export const runtimeActivityMetricIdentities = [
  "CALLS",
  "TALK_TIME_MINUTES",
  "POLICY_QUOTES",
  "SOLD_POLICIES",
  "SOLD_ALLSTATE_ITEMS",
  "SOLD_NON_ALLSTATE_ITEMS",
  "SOLD_ALLSTATE_PREMIUM",
  "SOLD_NON_ALLSTATE_PREMIUM",
  "TOTAL_HOUSEHOLDS_SOLD",
  "BUNDLED_HOUSEHOLDS",
  "FINANCIAL_SERVICES_REFERRALS",
  "PYRAMID_HIT_REFERENCE",
] as const satisfies readonly ActivityMetricIdentity[];

export type RuntimeAgencyContext = {
  periodKey: string;
  agencyGoal: RuntimeValue<AgencyGoal>;
  boundary: string;
};

export type RuntimeTeamMembership = {
  team: Team;
  reps: readonly Rep[];
  managerScopes: readonly ManagerTeamScope[];
  selectedRepSubsetAllowed: false;
  allRepFallbackAllowed: false;
};

export type RuntimeGoalPeriodEffectiveContext = {
  periodKey: string;
  effectiveDate?: string;
  sourceState: RuntimeSourceState;
  boundary: string;
};

export type RuntimeActivityRowIdentity = {
  activityRowId: ActivityDogfoodRow["id"];
  activityDate: ActivityDogfoodRow["date"];
  actingUserId: ActivityDogfoodRow["actorUserId"];
  activityOwnerRepId: ActivityDogfoodRow["affectedRepId"];
};

export type RuntimeActivityMetricFieldKey =
  | "calls"
  | "talkTimeMinutes"
  | "policyQuotes"
  | "soldPolicies"
  | "soldAllstateItems"
  | "soldNonAllstateItems"
  | "soldAllstatePremium"
  | "soldNonAllstatePremium"
  | "totalHouseholdsSold"
  | "bundledHouseholds"
  | "financialServicesReferrals";

export type RuntimeHouseholdDetail = {
  value: string;
  requiredWhenTotalHouseholdsSoldAtLeast: 3;
  sourceMetricIdentity: "TOTAL_HOUSEHOLDS_SOLD";
  boundary: string;
};

export type RuntimeActivityEditReviewState =
  | "DOGFOOD_SESSION_EDITABLE"
  | "OFFICIAL_COMPLETION_REQUIRED"
  | "REVIEW_REQUIRED"
  | "OUTSIDE_SELF_EDIT_WINDOW"
  | "CORRECTION_OR_SUPERSESSION_REQUIRED"
  | "FUTURE_SOURCE_REQUIRED";

export type RuntimeActivityTraceSkeleton = {
  activityRowId: ActivityDogfoodRow["id"];
  actingUserId: ActivityDogfoodRow["actorUserId"];
  activityOwnerRepId: ActivityDogfoodRow["affectedRepId"];
  capturedAt: ActivityDogfoodRow["capturedAt"];
  updatedAt: ActivityDogfoodRow["updatedAt"];
  editCount: ActivityDogfoodRow["editCount"];
  sourceState: RuntimeSourceState;
  productionAuditStorage: false;
  boundary: string;
};

export type RuntimePersonalMetricTotals = {
  metricTotals: Partial<Record<ActivityMetricIdentity, RuntimeValue<number>>>;
  sourceState: RuntimeSourceState;
  boundary: string;
};

export type RuntimePeriodSummary = {
  periodKey: string;
  periodLabel: string;
  totals: RuntimePersonalMetricTotals;
  protectedState?: RuntimeProtectedState;
};

export type RuntimeSaiGoalProgressOutput = {
  officialGoal: RuntimeValue<RepGoal | AgencyGoal>;
  actualSai: RuntimeValue<number>;
  percentToGoal: RuntimeValue<number>;
  unresolvedIsNotZero: true;
};

export type RuntimePaceGapNeededOutput = {
  pace: RuntimeValue<number>;
  gapOrSurplus: RuntimeValue<number>;
  projectedFinish: RuntimeValue<number>;
  neededPerWorkday: RuntimeValue<number>;
};

export type RuntimePyramidActivityProgressOutput = {
  pyramidHitReference: RuntimeValue<boolean>;
  dailyActivityGoals: readonly DailyActivityGoal[];
  boundary: string;
};

export type RuntimeHomeFocusProgressOutput = {
  primaryFocus: RuntimeValue<string>;
  homeProgress: RuntimeValue<number>;
  sourceState: RuntimeSourceState;
  feedsCompetition: false;
  feedsLeaderboard: false;
};

export type RuntimeCompetitionPeriod = {
  periodKey: string;
  periodLabel: string;
  sourceState: RuntimeSourceState;
};

export type RuntimeCompetitionMetricModelReference = {
  metricIdentity: ActivityMetricIdentity;
  scoringModelFamily: ActiveCompetitionSeed["scoringModelFamily"];
  exactScoringFormulaDefined: false;
};

export type RuntimeEligibleParticipantReference = {
  rep: Rep;
  lifecycleStatus: Rep["lifecycleStatus"];
  activeNonTestParticipant: boolean;
};

export type RuntimeRankTieState = {
  rankLabel: string;
  tieVisible: boolean;
  hiddenTieBreakerUsed: false;
};

export type RuntimeProtectedStandingsState = {
  protectedState: Extract<
    RuntimeProtectedState,
    | "NO_ACTIVE_COMPETITION"
    | "NO_ELIGIBLE_PARTICIPANTS"
    | "NOT_COMPUTABLE"
    | "STALE"
    | "UNAVAILABLE"
    | "UNAUTHORIZED_VISIBILITY"
    | "FUTURE_SOURCE_REQUIRED"
  >;
  detail: string;
};

export type RuntimeRecordEnvelope<
  Family extends RuntimeRecordFamily,
  RecordShape,
  SourceState extends RuntimeSourceState = RuntimeSourceState,
> = {
  family: Family;
  record: RecordShape;
  sourceState: SourceState;
  productionPersistence: boolean;
  officialSharedTruth: boolean;
  boundary: string;
};

export type RuntimeSetupSeedSnapshot = RuntimeRecordEnvelope<
  "AGENCY_CONTEXT",
  MvpSetupSeedData,
  "SYNTHETIC_SEED_STATE"
>;

export type RuntimeUserRecord = RuntimeRecordEnvelope<
  "USER_IDENTITY",
  User,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeRepRecord = RuntimeRecordEnvelope<
  "REP_IDENTITY",
  Rep,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeUserRepMappingRecord = RuntimeRecordEnvelope<
  "USER_REP_MAPPING",
  UserRepMapping,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeRoleRecord = RuntimeRecordEnvelope<
  "ROLE_PERMISSION_SCOPE",
  DefaultRole,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeTeamScopeRecord = RuntimeRecordEnvelope<
  "TEAM_MANAGER_SCOPE",
  Team | ManagerTeamScope,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeGoalRecord = RuntimeRecordEnvelope<
  "OFFICIAL_GOAL",
  RepGoal | AgencyGoal | DailyActivityGoal,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimePrivatePlanningRecord = RuntimeRecordEnvelope<
  "PRIVATE_PLANNING_TARGET",
  PrivatePlanningTarget,
  "PRIVATE_PLANNING_STATE" | "SYNTHETIC_SEED_STATE"
>;

export type RuntimeActivityRowRecord = RuntimeRecordEnvelope<
  "ACTIVITY_ROW",
  ActivityDogfoodRow | ActivityOfficialRow,
  "DOGFOOD_SESSION_STATE" | "APP_LOCAL_OFFICIAL_ACTIVITY_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeActivityTraceRecord = RuntimeRecordEnvelope<
  "ACTIVITY_TRACE",
  ActivityTraceEntry,
  "APP_LOCAL_OFFICIAL_ACTIVITY_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeDerivedOutputRecord<T> = RuntimeRecordEnvelope<
  "COMPUTED_PERSONAL_OUTPUT" | "COMPUTED_SHARED_OUTPUT",
  RuntimeValue<T>,
  "DOGFOOD_SESSION_STATE" | "OFFICIAL_DERIVED_OUTPUT" | "PRIVATE_PLANNING_STATE"
>;

export type RuntimeCompetitionRecord = RuntimeRecordEnvelope<
  "COMPETITION_CONTEXT",
  ActiveCompetitionSeed,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_PERSISTED_INPUT"
>;

export type RuntimeLeaderboardStandingRecord = RuntimeRecordEnvelope<
  "LEADERBOARD_STANDING",
  LeaderboardStandingSeedRow,
  "SYNTHETIC_SEED_STATE" | "OFFICIAL_DERIVED_OUTPUT"
>;

export type RuntimeProtectedStateRecord = RuntimeRecordEnvelope<
  "PROTECTED_STATE",
  RuntimeProtectedState,
  "LOCAL_DISPLAY_STATE" | "FUTURE_SOURCE_REQUIRED"
>;
