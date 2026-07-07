import type {
  ActivityDogfoodRow,
  ActivityOfficialRow,
} from "../activity/types";
import type { ActiveCompetitionSeed } from "../leaderboard/seed";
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
import type { RuntimeValue } from "./protected-state";
import type {
  RuntimeActivityRowRecord,
  RuntimeActivityTraceRecord,
  RuntimeActivityTraceSkeleton,
  RuntimeCompetitionRecord,
  RuntimeDerivedOutputRecord,
  RuntimeGoalRecord,
  RuntimeLeaderboardStandingRecord,
  RuntimePrivatePlanningRecord,
  RuntimeRepRecord,
  RuntimeRoleRecord,
  RuntimeSetupSeedSnapshot,
  RuntimeTeamScopeRecord,
  RuntimeUserRecord,
  RuntimeUserRepMappingRecord,
} from "./record-families";
import type { RuntimeSourceState } from "./source-state";

export type RuntimeStorageMode =
  | "SYNTHETIC_SEED_READONLY"
  | "DOGFOOD_SESSION_MEMORY"
  | "APP_LOCAL_BROWSER_DURABLE"
  | "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE"
  | "FUTURE_OFFICIAL_PERSISTENCE_PLACEHOLDER";

export type RuntimeReadResult<T> = RuntimeValue<T>;

export type RuntimeWriteDeniedReason =
  | "PRODUCTION_PERSISTENCE_NOT_APPROVED"
  | "SCHEMA_NOT_DEFINED"
  | "AUTHORIZATION_NOT_IMPLEMENTED"
  | "OFFICIAL_WORKFLOW_NOT_DEFINED"
  | "FUTURE_SOURCE_REQUIRED";

export type RuntimeWriteResult =
  | {
      ok: true;
      sourceState:
        | "DOGFOOD_SESSION_STATE"
        | "APP_LOCAL_OFFICIAL_ACTIVITY_STATE"
        | "PRODUCTION_ACTIVITY_TRUTH_SLICE";
      productionPersistence: boolean;
      officialSharedTruth: false;
      detail: string;
    }
  | {
      ok: false;
      reason: RuntimeWriteDeniedReason;
      sourceState: RuntimeSourceState;
      productionPersistence: false;
      officialSharedTruth: false;
      detail: string;
    };

export type RuntimeSetupRepository = {
  getSeedSnapshot(): RuntimeReadResult<RuntimeSetupSeedSnapshot>;
  listUsers(): RuntimeReadResult<readonly RuntimeUserRecord[]>;
  listReps(): RuntimeReadResult<readonly RuntimeRepRecord[]>;
  listUserRepMappings(): RuntimeReadResult<readonly RuntimeUserRepMappingRecord[]>;
  listDefaultRoles(): RuntimeReadResult<readonly RuntimeRoleRecord[]>;
  listTeamScopes(): RuntimeReadResult<readonly RuntimeTeamScopeRecord[]>;
};

export type RuntimeGoalRepository = {
  listOfficialGoals(): RuntimeReadResult<readonly RuntimeGoalRecord[]>;
  listPrivatePlanningTargets(): RuntimeReadResult<
    readonly RuntimePrivatePlanningRecord[]
  >;
  savePrivatePlanningSessionTarget?(
    target: PrivatePlanningTarget,
  ): RuntimeWriteResult;
};

export type RuntimeActivityRepository = {
  listDogfoodRows(): RuntimeReadResult<readonly RuntimeActivityRowRecord[]>;
  listAppLocalOfficialRows?(): RuntimeReadResult<readonly RuntimeActivityRowRecord[]>;
  listAppLocalActivityTrace?(): RuntimeReadResult<readonly RuntimeActivityTraceRecord[]>;
  saveAppLocalOfficialRow?(row: ActivityOfficialRow): RuntimeWriteResult;
  saveDogfoodSessionRow?(row: ActivityDogfoodRow): RuntimeWriteResult;
  resetDogfoodSessionRows?(): RuntimeWriteResult;
  writeActivityTraceSkeleton?(
    trace: RuntimeActivityTraceSkeleton,
  ): RuntimeWriteResult;
};

export type RuntimeCompetitionRepository = {
  getActiveCompetition(): RuntimeReadResult<RuntimeCompetitionRecord>;
  listLeaderboardSeedStandings(): RuntimeReadResult<
    readonly RuntimeLeaderboardStandingRecord[]
  >;
};

export type RuntimeDerivedOutputRepository = {
  listPersonalDerivedOutputs(): RuntimeReadResult<
    readonly RuntimeDerivedOutputRecord<unknown>[]
  >;
  listSharedDerivedOutputs(): RuntimeReadResult<
    readonly RuntimeDerivedOutputRecord<unknown>[]
  >;
};

export type RuntimeOfficialWriteBoundary = {
  saveOfficialActivityRow(row: ActivityDogfoodRow): RuntimeWriteResult;
  saveActivityTrace(trace: RuntimeActivityTraceSkeleton): RuntimeWriteResult;
  saveOfficialGoal(goal: RepGoal | AgencyGoal | DailyActivityGoal): RuntimeWriteResult;
  savePrivatePlanningTarget(target: PrivatePlanningTarget): RuntimeWriteResult;
  saveUser(user: User): RuntimeWriteResult;
  saveRep(rep: Rep): RuntimeWriteResult;
  saveUserRepMapping(mapping: UserRepMapping): RuntimeWriteResult;
  saveDefaultRole(role: DefaultRole): RuntimeWriteResult;
  saveTeam(team: Team): RuntimeWriteResult;
  saveManagerTeamScope(scope: ManagerTeamScope): RuntimeWriteResult;
  saveCompetition(competition: ActiveCompetitionSeed): RuntimeWriteResult;
};

export type RuntimeRepositoryProvider = {
  mode: RuntimeStorageMode;
  sourceState: RuntimeSourceState;
  setup: RuntimeSetupRepository;
  goals: RuntimeGoalRepository;
  activity: RuntimeActivityRepository;
  competition: RuntimeCompetitionRepository;
  derivedOutputs: RuntimeDerivedOutputRepository;
  officialWrites: RuntimeOfficialWriteBoundary;
  boundary: string;
};

export type RuntimeSeedSnapshot = {
  setupData: MvpSetupSeedData;
  activeCompetition: ActiveCompetitionSeed;
};
