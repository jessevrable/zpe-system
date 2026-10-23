export type UserId = `user-${string}`;
// Rep identities are stable opaque IDs; persisted Firestore IDs need no seed prefix.
export type RepId = string;
export type TeamId = `team-${string}`;
export type RoleKey = "REP" | "MANAGER" | "ADMIN" | "VIEWER";
export type RepLifecycleStatus = "PENDING" | "ACTIVE" | "INACTIVE" | "ARCHIVED" | "TEST";

export type ActivityMetricKey =
  | "CALLS"
  | "TALK_TIME_MINUTES"
  | "POLICY_QUOTES"
  | "SOLD_POLICIES"
  | "SOLD_ALLSTATE_ITEMS";

export type SetupGoalMetricKey = "SOLD_ALLSTATE_ITEMS";
export type MappingStatus = "ACTIVE" | "MISSING" | "AMBIGUOUS" | "UNRESOLVED";
export type ExternalAccountLinkStatus = "LINKED" | "MISSING" | "NOT_APPLICABLE";

export type User = {
  id: UserId;
  displayName: string;
  email: string;
  assignedRoleKey: RoleKey;
  roleDisplayIsSecurityEnforcement: false;
  productionAuthImplemented: false;
  boundary: string;
};

export type Rep = {
  id: RepId;
  displayName: string;
  lifecycleStatus: RepLifecycleStatus;
  isTest: boolean;
  teamId?: TeamId;
  externalAccountLinkStatus: ExternalAccountLinkStatus;
  hasHistory: boolean;
  deletionAllowed: false;
  repIdReuseAllowed: false;
  requiresUserMappingContext: boolean;
  boundary: string;
};

export type Team = {
  id: TeamId;
  name: string;
  managerUserIds: readonly UserId[];
  repIds: readonly RepId[];
  operatingOverviewScope: "ASSIGNED_TEAM_ONLY";
  managerAllRepFallbackAllowed: false;
  boundary: string;
};

export type DefaultRole = {
  key: RoleKey;
  label: string;
  locked: true;
  editableInMvp: false;
  customRoleEditorDeferred: true;
  directUserLevelCustomPermissionGrantsAllowed: false;
  roleDisplayIsSecurityEnforcement: false;
  scopeSummary: string;
  boundary: string;
};

export type UserRepMapping = {
  userId: UserId;
  repId?: RepId;
  status: MappingStatus;
  isPrimary: boolean;
  active: boolean;
  productionAuthImplemented: false;
  boundary: string;
};

export type RepGoal = {
  id: `rep-goal-${string}`;
  repId: RepId;
  periodKey: string;
  metric: SetupGoalMetricKey;
  targetValue: number;
  unit: "items";
  official: true;
  repEditable: false;
  mutationConnected: boolean;
  boundary: string;
};

export type AgencyGoal = {
  id: `agency-goal-${string}`;
  periodKey: string;
  metric: SetupGoalMetricKey;
  targetValue: number;
  unit: "items";
  official: true;
  repEditable: false;
  mutationConnected: false;
  boundary: string;
};

export type DailyActivityGoal = {
  id: `daily-goal-${string}`;
  metric: Exclude<ActivityMetricKey, "SOLD_ALLSTATE_ITEMS">;
  targetValue: number;
  unit: "count" | "minutes";
  official: true;
  period: "DAILY";
  mutationConnected: boolean;
  boundary: string;
};

export type PrivatePlanningTarget = {
  id: `private-plan-${string}`;
  userId: UserId;
  repId: RepId;
  periodKey: string;
  metric: SetupGoalMetricKey;
  targetValue: number;
  unit: "items";
  official: false;
  visibility: "PRIVATE_BY_DEFAULT";
  feedsLeaderboard: false;
  feedsCompetitionStandings: false;
  feedsReportsOrExports: false;
  mutationConnected: false;
  boundary: string;
};

export type ManagerTeamScope = {
  managerUserId: UserId;
  assignedTeamIds: readonly TeamId[];
  allRepFallbackAllowed: false;
  selectedRepSubsetAllowed: false;
  boundary: string;
};

export type LeaderboardSeedRow = {
  rankLabel: string;
  repId: RepId;
  displayValue: string;
  syntheticStanding: true;
  computed: false;
  boundary: string;
};

export type ActivityMetricSeedValue = {
  metric: ActivityMetricKey;
  label: string;
  displayValue: string;
  officialActivityState: false;
  computed: false;
  boundary: string;
};

export type MvpSetupSeedData = {
  boundary: string;
  currentUserId: UserId;
  operatingManagerUserId: UserId;
  noTeamManagerUserId: UserId;
  periodKey: string;
  users: readonly User[];
  reps: readonly Rep[];
  teams: readonly Team[];
  defaultRoles: readonly DefaultRole[];
  userRepMappings: readonly UserRepMapping[];
  repGoals: readonly RepGoal[];
  agencyGoals: readonly AgencyGoal[];
  dailyActivityGoals: readonly DailyActivityGoal[];
  privatePlanningTargets: readonly PrivatePlanningTarget[];
  managerTeamScopes: readonly ManagerTeamScope[];
  leaderboardSeedRows: readonly LeaderboardSeedRow[];
  activityMetricSeedValues: readonly ActivityMetricSeedValue[];
};
