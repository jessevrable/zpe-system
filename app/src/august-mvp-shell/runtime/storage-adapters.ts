import type {
  ActivityDogfoodRow,
  ActivityOfficialRow,
  ActivityTraceEntry,
} from "../activity/types";
import { runtimeAvailableValue, runtimeProtectedValue } from "./protected-state";
import type {
  RuntimeActivityRowRecord,
  RuntimeCompetitionRecord,
  RuntimeDerivedOutputRecord,
  RuntimeGoalRecord,
  RuntimeLeaderboardStandingRecord,
  RuntimePrivatePlanningRecord,
  RuntimeRecordEnvelope,
  RuntimeRecordFamily,
  RuntimeRepRecord,
  RuntimeRoleRecord,
  RuntimeSetupSeedSnapshot,
  RuntimeTeamScopeRecord,
  RuntimeUserRecord,
  RuntimeUserRepMappingRecord,
} from "./record-families";
import type {
  RuntimeActivityRepository,
  RuntimeOfficialWriteBoundary,
  RuntimeReadResult,
  RuntimeRepositoryProvider,
  RuntimeSeedSnapshot,
  RuntimeWriteDeniedReason,
  RuntimeWriteResult,
} from "./storage-boundary";

const runtimeBoundarySourceDocuments = [
  "20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md",
  "20-build-readiness/ZPE-BUILD-068_MVP_RUNTIME_DATA_MODEL_AND_STORAGE_BOUNDARY_PLAN.md",
  "10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md",
  "10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md",
  "10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md",
] as const;

const syntheticSeedDetail =
  "Read from existing synthetic app seed data only. This adapter does not create production persistence, schema, auth, API, reports, exports, or official mutation.";

const dogfoodSessionDetail =
  "Dogfood Activity rows are current-session memory only and remain isolated from personal Home, Goals, and Rep Stats unless a future source-approved path explicitly accepts them into the app-local Activity repository. They do not feed official stats, Leaderboard, competitions, reports, exports, or compensation.";

const appLocalOfficialActivityDetail =
  "App-local official Activity rows are accepted into browser-local durable storage only after validation. They are not production persisted and do not feed Leaderboard, competitions, Operating Overview official metrics, reports, exports, compensation, CRM, or Allstate integrations.";

const productionActivityTruthSliceDetail =
  "Production Activity truth is limited to the Firestore-backed first Activity slice for current-rep self-entry and personal Activity, Home, Goals, and Rep Stats compute-on-read only. It is not a general provider foundation and does not feed shared downstream consumers.";

export function denyOfficialRuntimeWrite(
  reason: RuntimeWriteDeniedReason,
  detail: string,
): RuntimeWriteResult {
  return {
    ok: false,
    reason,
    sourceState: "FUTURE_SOURCE_REQUIRED",
    productionPersistence: false,
    officialSharedTruth: false,
    detail,
  };
}

function envelope<Family extends RuntimeRecordFamily, RecordShape>(
  family: Family,
  record: RecordShape,
  boundary: string,
): RuntimeRecordEnvelope<Family, RecordShape, "SYNTHETIC_SEED_STATE"> {
  return {
    family,
    record,
    sourceState: "SYNTHETIC_SEED_STATE",
    productionPersistence: false,
    officialSharedTruth: false,
    boundary,
  };
}

function officialWriteBoundary(): RuntimeOfficialWriteBoundary {
  const deny = (detail: string) =>
    denyOfficialRuntimeWrite("PRODUCTION_PERSISTENCE_NOT_APPROVED", detail);

  return {
    saveActivityTrace: () =>
      deny("Activity trace/audit persistence requires future source-defined storage, actor attribution, reconstruction, and approval."),
    saveCompetition: () =>
      deny("Competition setup, finalization, audit/history, Hall of Fame, and production scoring persistence are outside Phase 7C."),
    saveDefaultRole: () =>
      deny("Default roles are locked source vocabulary here; role schema, claims, ACLs, and route guards are not implemented."),
    saveManagerTeamScope: () =>
      deny("Manager team scope persistence and team assignment workflows require future source and approval."),
    saveOfficialActivityRow: () =>
      deny("Generic official Activity persistence remains unavailable. The only production path is the B073 first Activity truth slice route, which must enforce current-rep self-entry, Firestore containment, protected states, and downstream non-consumption."),
    saveOfficialGoal: () =>
      deny("Official goal mutation and persistence are not connected in this Phase 7C boundary."),
    savePrivatePlanningTarget: () =>
      deny("Private planning persistence is not implemented; session planning values must remain private and non-shared."),
    saveRep: () =>
      deny("Rep persistence, lifecycle mutation, deletion, merge, and rep ID changes require future source and approval."),
    saveTeam: () =>
      deny("Team persistence and team-builder behavior are outside this app-local storage skeleton."),
    saveUser: () =>
      deny("User persistence, authentication, authorization, claims, and role assignment storage are not implemented."),
    saveUserRepMapping: () =>
      deny("User-to-rep mapping persistence and ambiguity resolution require future source and approval."),
  };
}

export function createSyntheticSeedRuntimeAdapter({
  activeCompetition,
  setupData,
}: RuntimeSeedSnapshot): RuntimeRepositoryProvider {
  const setupSnapshot = envelope(
    "AGENCY_CONTEXT",
    setupData,
    setupData.boundary,
  ) as RuntimeSetupSeedSnapshot;

  const users = setupData.users.map((user) =>
    envelope("USER_IDENTITY", user, user.boundary),
  ) as readonly RuntimeUserRecord[];

  const reps = setupData.reps.map((rep) =>
    envelope("REP_IDENTITY", rep, rep.boundary),
  ) as readonly RuntimeRepRecord[];

  const mappings = setupData.userRepMappings.map((mapping) =>
    envelope("USER_REP_MAPPING", mapping, mapping.boundary),
  ) as readonly RuntimeUserRepMappingRecord[];

  const roles = setupData.defaultRoles.map((role) =>
    envelope("ROLE_PERMISSION_SCOPE", role, role.boundary),
  ) as readonly RuntimeRoleRecord[];

  const teamScopes = [
    ...setupData.teams.map((team) =>
      envelope("TEAM_MANAGER_SCOPE", team, team.boundary),
    ),
    ...setupData.managerTeamScopes.map((scope) =>
      envelope("TEAM_MANAGER_SCOPE", scope, scope.boundary),
    ),
  ] as readonly RuntimeTeamScopeRecord[];

  const officialGoals = [
    ...setupData.repGoals,
    ...setupData.agencyGoals,
    ...setupData.dailyActivityGoals,
  ].map((goal) =>
    envelope("OFFICIAL_GOAL", goal, goal.boundary),
  ) as readonly RuntimeGoalRecord[];

  const privatePlanningTargets = setupData.privatePlanningTargets.map((target) =>
    ({
      ...envelope("PRIVATE_PLANNING_TARGET", target, target.boundary),
      sourceState: "PRIVATE_PLANNING_STATE",
    }),
  ) as readonly RuntimePrivatePlanningRecord[];

  const competition = envelope(
    "COMPETITION_CONTEXT",
    activeCompetition,
    activeCompetition.boundary,
  ) as RuntimeCompetitionRecord;

  const standings = activeCompetition.rows.map((row) =>
    envelope("LEADERBOARD_STANDING", row, row.boundary),
  ) as readonly RuntimeLeaderboardStandingRecord[];

  return {
    mode: "SYNTHETIC_SEED_READONLY",
    sourceState: "SYNTHETIC_SEED_STATE",
    boundary: syntheticSeedDetail,
    activity: {
      listDogfoodRows: () =>
        runtimeProtectedValue<readonly RuntimeActivityRowRecord[]>({
          detail:
            "Synthetic setup seed does not contain dogfood Activity session rows. Missing rows are not zero activity.",
          protectedState: "LOCAL_ONLY",
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "LOCAL_DISPLAY_STATE",
        }),
    },
    competition: {
      getActiveCompetition: () =>
        runtimeAvailableValue({
          detail: syntheticSeedDetail,
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: competition,
        }),
      listLeaderboardSeedStandings: () =>
        runtimeAvailableValue({
          detail:
            "Synthetic active standings rows preserve visible ties and do not compute scoring or finalization.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: standings,
        }),
    },
    goals: {
      listOfficialGoals: () =>
        runtimeAvailableValue({
          detail:
            "Official goal seed representations are not rep-editable and are not connected to persistence or mutation.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: officialGoals,
        }),
      listPrivatePlanningTargets: () =>
        runtimeAvailableValue({
          detail:
            "Private planning seed records remain private by default and do not feed shared outputs.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "PRIVATE_PLANNING_STATE",
          value: privatePlanningTargets,
        }),
      savePrivatePlanningSessionTarget: () => ({
        ok: true,
        detail:
          "Accepted as caller-owned session/private planning state only. It remains private by default and excluded from shared outputs.",
        officialSharedTruth: false,
        productionPersistence: false,
        sourceState: "DOGFOOD_SESSION_STATE",
      }),
    },
    derivedOutputs: {
      listPersonalDerivedOutputs: () =>
        runtimeProtectedValue<readonly RuntimeDerivedOutputRecord<unknown>[]>({
          detail:
            "Personal derived outputs are produced by existing app-local personal helpers at render time and are not stored in this adapter.",
          protectedState: "LOCAL_ONLY",
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "LOCAL_DISPLAY_STATE",
        }),
      listSharedDerivedOutputs: () =>
        runtimeProtectedValue<readonly RuntimeDerivedOutputRecord<unknown>[]>({
          detail:
            "Shared derived outputs require future official computation/output authority and are not stored as official truth in Phase 7C.",
          protectedState: "FUTURE_SOURCE_REQUIRED",
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "FUTURE_SOURCE_REQUIRED",
        }),
    },
    officialWrites: officialWriteBoundary(),
    setup: {
      getSeedSnapshot: () =>
        runtimeAvailableValue({
          detail: syntheticSeedDetail,
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: setupSnapshot,
        }),
      listDefaultRoles: () =>
        runtimeAvailableValue({
          detail:
            "Locked role vocabulary is seed display only and not production authorization enforcement.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: roles,
        }),
      listReps: () =>
        runtimeAvailableValue({
          detail:
            "Rep seed records preserve lifecycle/test/history boundaries without creating roster schema.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: reps,
        }),
      listTeamScopes: () =>
        runtimeAvailableValue({
          detail:
            "Team and manager scope seed records preserve assigned-team boundaries and no all-rep fallback.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: teamScopes,
        }),
      listUserRepMappings: () =>
        runtimeAvailableValue({
          detail:
            "User-to-rep mapping seed records provide actor/target context without granting authority.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: mappings,
        }),
      listUsers: () =>
        runtimeAvailableValue({
          detail:
            "User seed records are display context only and not authentication, claims, or permission records.",
          officialSharedTruth: false,
          sourceDocuments: runtimeBoundarySourceDocuments,
          sourceState: "SYNTHETIC_SEED_STATE",
          value: users,
        }),
    },
  };
}

export function createDogfoodSessionActivityRepository({
  readRows,
  resetRows,
  saveRow,
}: {
  readRows: () => readonly ActivityDogfoodRow[];
  resetRows: () => void;
  saveRow: (row: ActivityDogfoodRow) => void;
}): RuntimeActivityRepository {
  const readRecords = (): RuntimeReadResult<readonly RuntimeActivityRowRecord[]> =>
    runtimeAvailableValue({
      detail: dogfoodSessionDetail,
      officialSharedTruth: false,
      sourceDocuments: runtimeBoundarySourceDocuments,
      sourceState: "DOGFOOD_SESSION_STATE",
      value: readRows().map((row) => ({
        boundary: row.boundary,
        family: "ACTIVITY_ROW",
        officialSharedTruth: false,
        productionPersistence: false,
        record: row,
        sourceState: "DOGFOOD_SESSION_STATE",
      })),
    });

  return {
    listDogfoodRows: readRecords,
    resetDogfoodSessionRows: () => {
      resetRows();

      return {
        ok: true,
        detail:
          "Cleared dogfood session rows from the caller-owned in-memory store only. No production persistence was touched.",
        officialSharedTruth: false,
        productionPersistence: false,
        sourceState: "DOGFOOD_SESSION_STATE",
      };
    },
    saveDogfoodSessionRow: (row: ActivityDogfoodRow) => {
      saveRow(row);

      return {
        ok: true,
        detail:
          "Saved one dogfood row to the caller-owned in-memory store only. It remains excluded from official stats, Leaderboard, competitions, reports, exports, and compensation.",
        officialSharedTruth: false,
        productionPersistence: false,
        sourceState: "DOGFOOD_SESSION_STATE",
      };
    },
  };
}

export function createAppLocalOfficialActivityRepository({
  readRows,
  readTrace,
  saveRow,
}: {
  readRows: () => readonly ActivityOfficialRow[];
  readTrace: () => readonly ActivityTraceEntry[];
  saveRow: (row: ActivityOfficialRow) => void;
}): RuntimeActivityRepository {
  return {
    listAppLocalActivityTrace: () =>
      runtimeAvailableValue({
        detail:
          "Trace/provenance is app-local and non-production. It is not report/export behavior or durable production audit storage.",
        officialSharedTruth: false,
        sourceDocuments: runtimeBoundarySourceDocuments,
        sourceState: "APP_LOCAL_OFFICIAL_ACTIVITY_STATE",
        value: readTrace().map((trace) => ({
          boundary: trace.boundary,
          family: "ACTIVITY_TRACE",
          officialSharedTruth: false,
          productionPersistence: false,
          record: trace,
          sourceState: "APP_LOCAL_OFFICIAL_ACTIVITY_STATE",
        })),
      }),
    listAppLocalOfficialRows: () =>
      runtimeAvailableValue({
        detail: appLocalOfficialActivityDetail,
        officialSharedTruth: false,
        sourceDocuments: runtimeBoundarySourceDocuments,
        sourceState: "APP_LOCAL_OFFICIAL_ACTIVITY_STATE",
        value: readRows().map((row) => ({
          boundary: row.boundary,
          family: "ACTIVITY_ROW",
          officialSharedTruth: false,
          productionPersistence: false,
          record: row,
          sourceState: "APP_LOCAL_OFFICIAL_ACTIVITY_STATE",
        })),
      }),
    listDogfoodRows: () =>
      runtimeProtectedValue<readonly RuntimeActivityRowRecord[]>({
        detail:
          "Dogfood/session rows remain separate and are not automatically migrated into app-local official Activity state.",
        protectedState: "LOCAL_ONLY",
        sourceDocuments: runtimeBoundarySourceDocuments,
        sourceState: "DOGFOOD_SESSION_STATE",
      }),
    saveAppLocalOfficialRow: (row: ActivityOfficialRow) => {
      saveRow(row);

      return {
        ok: true,
        detail: appLocalOfficialActivityDetail,
        officialSharedTruth: false,
        productionPersistence: false,
        sourceState: "APP_LOCAL_OFFICIAL_ACTIVITY_STATE",
      };
    },
  };
}

export function createFutureOfficialRuntimePlaceholder(): RuntimeRepositoryProvider {
  const protectedRead = <T>(detail: string): RuntimeReadResult<T> =>
    runtimeProtectedValue({
      detail,
      protectedState: "FUTURE_SOURCE_REQUIRED",
      sourceDocuments: runtimeBoundarySourceDocuments,
      sourceState: "FUTURE_SOURCE_REQUIRED",
    });

  return {
    mode: "FUTURE_OFFICIAL_PERSISTENCE_PLACEHOLDER",
    sourceState: "FUTURE_SOURCE_REQUIRED",
    boundary:
      "Placeholder for non-slice official runtime persistence. B073 separately bounds the first Firestore Activity truth slice; all other production persistence, schema, API/server actions, auth/security enforcement, deployment, reports, exports, and runtime official mutation require future source and exact approval.",
    activity: {
      listDogfoodRows: () =>
        protectedRead(
          "Official persistence cannot read or promote dogfood Activity rows. The B073 production Activity truth slice accepts only validated current-rep self-entry rows through its bounded route.",
        ),
    },
    competition: {
      getActiveCompetition: () =>
        protectedRead(
          "Official active competition persistence, setup, audit, finalization, and scoring are future-source-required.",
        ),
      listLeaderboardSeedStandings: () =>
        protectedRead(
          "Official leaderboard standings require source-approved scoring, eligibility, visibility, and freshness boundaries.",
        ),
    },
    goals: {
      listOfficialGoals: () =>
        protectedRead(
          "Official goal persistence and mutation are future-source-required.",
        ),
      listPrivatePlanningTargets: () =>
        protectedRead(
          "Private planning persistence is future-source-required and remains private/non-shared by default.",
        ),
      savePrivatePlanningSessionTarget: () => ({
        ok: true,
        detail:
          "Accepted as caller-owned session/private planning state only. No production persistence, shared output, or official goal mutation occurs.",
        officialSharedTruth: false,
        productionPersistence: false,
        sourceState: "DOGFOOD_SESSION_STATE",
      }),
    },
    derivedOutputs: {
      listPersonalDerivedOutputs: () =>
        protectedRead(
          "Personal derived outputs are render-time app-local values and are not persisted as official truth.",
        ),
      listSharedDerivedOutputs: () =>
        protectedRead(
          "Shared derived output reads require future official computation/output authority.",
        ),
    },
    officialWrites: officialWriteBoundary(),
    setup: {
      getSeedSnapshot: () =>
        protectedRead("Official setup persistence is not represented in Phase 7C."),
      listDefaultRoles: () =>
        protectedRead("Role persistence, claims, ACLs, and permission checks are not implemented."),
      listReps: () =>
        protectedRead("Official roster persistence is future-source-required."),
      listTeamScopes: () =>
        protectedRead("Official team and manager scope persistence is future-source-required."),
      listUserRepMappings: () =>
        protectedRead("Official user-to-rep mapping persistence is future-source-required."),
      listUsers: () =>
        protectedRead("Official user persistence and auth identity storage are future-source-required."),
    },
  };
}

export function createProductionActivityTruthSliceRuntimeAdapter(): RuntimeRepositoryProvider {
  const placeholder = createFutureOfficialRuntimePlaceholder();

  return {
    ...placeholder,
    mode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
    sourceState: "PRODUCTION_ACTIVITY_TRUTH_SLICE",
    boundary: productionActivityTruthSliceDetail,
  };
}
