import { mvpSetupSeedData } from "./seed";
import type {
  AgencyGoal,
  DefaultRole,
  ManagerTeamScope,
  PrivatePlanningTarget,
  Rep,
  RepGoal,
  RepId,
  Team,
  User,
  UserId,
  UserRepMapping,
} from "./types";

export const setupData = mvpSetupSeedData;

export const currentUser = getUserById(setupData.currentUserId);
export const currentRepMapping = setupData.userRepMappings.find(
  (mapping) => mapping.userId === currentUser.id && mapping.active,
);
export const currentRep = currentRepMapping?.repId ? getRepById(currentRepMapping.repId) : undefined;
export const currentRepOfficialGoal = currentRep
  ? getRepGoalForRep(currentRep.id)
  : undefined;
export const currentPrivatePlanningTarget = currentRep
  ? getPrivatePlanningTargetForRep(currentRep.id)
  : undefined;
export const agencyOfficialGoal = setupData.agencyGoals[0];

export const activeOperationalReps = setupData.reps.filter(
  (rep) => rep.lifecycleStatus === "ACTIVE" && !rep.isTest,
);
export const testReps = setupData.reps.filter((rep) => rep.lifecycleStatus === "TEST");
export const inactiveOrArchivedReps = setupData.reps.filter((rep) =>
  rep.lifecycleStatus === "INACTIVE" || rep.lifecycleStatus === "ARCHIVED",
);

export const lockedDefaultRoleLabel = setupData.defaultRoles
  .map((role) => role.key)
  .join(" / ");

export const assignedManagerScope = getManagerScope(setupData.operatingManagerUserId);
export const noTeamManagerScope = getManagerScope(setupData.noTeamManagerUserId);
export const assignedManagerTeams = assignedManagerScope
  ? assignedManagerScope.assignedTeamIds.map((teamId) => getTeamById(teamId))
  : [];
export const assignedManagerReps = assignedManagerTeams.flatMap((team) =>
  team.repIds.map((repId) => getRepById(repId)),
);

export function getUserById(userId: UserId): User {
  const user = setupData.users.find((candidate) => candidate.id === userId);

  if (!user) {
    throw new Error(`Missing synthetic user seed for ${userId}`);
  }

  return user;
}

export function getRepById(repId: RepId): Rep {
  const rep = setupData.reps.find((candidate) => candidate.id === repId);

  if (!rep) {
    throw new Error(`Missing synthetic rep seed for ${repId}`);
  }

  return rep;
}

export function getTeamById(teamId: Team["id"]): Team {
  const team = setupData.teams.find((candidate) => candidate.id === teamId);

  if (!team) {
    throw new Error(`Missing synthetic team seed for ${teamId}`);
  }

  return team;
}

export function getRoleByKey(roleKey: DefaultRole["key"]): DefaultRole {
  const role = setupData.defaultRoles.find((candidate) => candidate.key === roleKey);

  if (!role) {
    throw new Error(`Missing locked default role seed for ${roleKey}`);
  }

  return role;
}

export function getRepGoalForRep(repId: RepId): RepGoal | undefined {
  return setupData.repGoals.find((goal) => goal.repId === repId);
}

export function getPrivatePlanningTargetForRep(
  repId: RepId,
): PrivatePlanningTarget | undefined {
  return setupData.privatePlanningTargets.find((target) => target.repId === repId);
}

export function getManagerScope(userId: UserId): ManagerTeamScope | undefined {
  return setupData.managerTeamScopes.find((scope) => scope.managerUserId === userId);
}

export function getMappingForRep(repId: RepId): UserRepMapping | undefined {
  return setupData.userRepMappings.find((mapping) => mapping.repId === repId && mapping.active);
}

export function getTeamForRep(rep: Rep): Team | undefined {
  return rep.teamId ? getTeamById(rep.teamId) : undefined;
}

export function formatRepGoal(goal: RepGoal | undefined): string {
  if (!goal) {
    return "Unresolved official goal";
  }

  return `${goal.targetValue} Sold Allstate Items`;
}

export function formatAgencyGoal(goal: AgencyGoal | undefined = agencyOfficialGoal): string {
  if (!goal) {
    return "Unresolved agency goal";
  }

  return `${goal.targetValue} Sold Allstate Items`;
}

export function formatPrivatePlanningTarget(
  target: PrivatePlanningTarget | undefined = currentPrivatePlanningTarget,
): string {
  if (!target) {
    return "No private planning target";
  }

  return `${target.targetValue} private SAI target`;
}

export function formatRepList(reps: readonly Rep[]): string {
  return reps.map((rep) => rep.displayName).join(", ");
}

export function formatDailyGoals(): string {
  return setupData.dailyActivityGoals
    .map((goal) => `${goal.metric}: ${goal.targetValue}${goal.unit === "minutes" ? " min" : ""}`)
    .join(" / ");
}

export function formatMappingStatus(rep: Rep): string {
  const mapping = getMappingForRep(rep.id);

  if (!mapping) {
    return rep.requiresUserMappingContext
      ? "Missing active user mapping context"
      : "Mapping not required for this seed status";
  }

  return `${mapping.status} mapping`;
}

export function countMappedActiveOperationalReps(): number {
  return activeOperationalReps.filter((rep) => getMappingForRep(rep.id)).length;
}
