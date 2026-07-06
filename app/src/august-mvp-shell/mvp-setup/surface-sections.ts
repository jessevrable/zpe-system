import {
  activeOperationalReps,
  agencyOfficialGoal,
  assignedManagerReps,
  assignedManagerScope,
  assignedManagerTeams,
  countMappedActiveOperationalReps,
  currentPrivatePlanningTarget,
  currentRep,
  currentRepOfficialGoal,
  currentRepMapping,
  currentUser,
  formatAgencyGoal,
  formatDailyGoals,
  formatPrivatePlanningTarget,
  formatRepGoal,
  formatRepList,
  getRepById,
  getRoleByKey,
  inactiveOrArchivedReps,
  lockedDefaultRoleLabel,
  noTeamManagerScope,
  setupData,
  testReps,
} from "./selectors";

type MvpSetupSurfaceKey =
  | "home"
  | "activity"
  | "goals"
  | "repStats"
  | "leaderboard"
  | "agencySetup"
  | "operatingOverview";

export type MvpSetupSurfaceCard = {
  title: string;
  eyebrow?: string;
  value?: string;
  body: string;
  tone?: "info" | "safe" | "warning" | "blocked";
  disabledAction?: string;
  details?: readonly {
    label: string;
    value: string;
    note?: string;
  }[];
};

export type MvpSetupSurfaceSection = {
  eyebrow: string;
  title: string;
  summary: string;
  cards: readonly MvpSetupSurfaceCard[];
};

const currentRepName = currentRep?.displayName ?? "Rep unavailable";
const currentRepTeam = currentRep?.teamId ?? "No team";
const currentUserRole = getRoleByKey(currentUser.assignedRoleKey);
const activeRepNames = formatRepList(activeOperationalReps);
const testRepNames = formatRepList(testReps);
const inactiveRepNames = formatRepList(inactiveOrArchivedReps);
const leaderboardPreview = setupData.leaderboardSeedRows
  .map((row) => `${row.rankLabel} ${getRepById(row.repId).displayName}`)
  .join(" / ");
const dailyActivityGoalSummary = formatDailyGoals();
const defaultRoleSummary = setupData.defaultRoles
  .map((role) => `${role.key}: locked`)
  .join(" / ");
const managerTeamSummary =
  assignedManagerTeams.length > 0
    ? assignedManagerTeams.map((team) => team.name).join(", ")
    : "No assigned team";

const sourceBoundary =
  "Preview setup data only. Shared saving, live access enforcement, official edits, advanced calculations, and scoring remain disconnected.";

const roleBoundary =
  "Default roles are locked and not editable in this MVP. Custom permissions are deferred, and role display is not live access enforcement.";

const officialPlanningBoundary =
  "Official goals are not rep-editable. Private planning targets remain separate and do not feed Leaderboard or competition standings by default.";

export const mvpSetupSurfaceSections: Record<
  MvpSetupSurfaceKey,
  readonly MvpSetupSurfaceSection[]
> = {
  home: [
    {
      eyebrow: "Shared setup foundation",
      title: "Current Rep Context",
      summary: sourceBoundary,
      cards: [
        {
          title: "Current user-to-rep mapping",
          eyebrow: "Identity display",
          value: currentRepName,
          body: "Home reads the current user and active rep mapping from the shared setup preview.",
          tone: "safe",
          details: [
            { label: "User", value: currentUser.displayName },
            { label: "Role", value: currentUserRole.key },
            { label: "Mapping", value: currentRepMapping?.status ?? "Unresolved" },
            { label: "Team", value: currentRepTeam },
          ],
        },
        {
          title: "Official versus private target",
          eyebrow: "Goal context",
          value: formatRepGoal(currentRepOfficialGoal),
          body: officialPlanningBoundary,
          tone: "warning",
          details: [
            { label: "Official", value: formatRepGoal(currentRepOfficialGoal) },
            { label: "Private", value: formatPrivatePlanningTarget(currentPrivatePlanningTarget) },
          ],
        },
        {
          title: "Daily setup goals",
          eyebrow: "Activity context",
          body: "Daily activity and pyramid goal examples come from setup preview data, while shared activity completion is not connected.",
          tone: "info",
          details: [{ label: "Daily goals", value: dailyActivityGoalSummary }],
        },
      ],
    },
  ],
  activity: [
    {
      eyebrow: "Shared setup foundation",
      title: "Activity Actor Context",
      summary: sourceBoundary,
      cards: [
        {
          title: "Actor and affected rep",
          eyebrow: "Identity mapping",
          value: currentRepName,
          body: "Activity uses the shared current user-to-rep mapping for display context.",
          tone: "safe",
          details: [
            { label: "Actor", value: currentUser.displayName },
            { label: "Affected rep", value: currentRepName },
            { label: "Official state", value: "Not created" },
          ],
        },
        {
          title: "Activity metric seed row",
          eyebrow: "Display-only",
          body: "Metric values are preview display values, not submitted shared rows, formulas, or shared outputs.",
          tone: "warning",
          details: setupData.activityMetricSeedValues.map((metric) => ({
            label: metric.label,
            value: metric.displayValue,
          })),
        },
        {
          title: "Daily goal examples",
          eyebrow: "Setup preview",
          value: "No entry",
          body: "Daily goals are represented for setup context only. Shared save, correction, audit storage, and completion flows are not connected.",
          tone: "blocked",
          details: [{ label: "Goal lanes", value: dailyActivityGoalSummary }],
        },
      ],
    },
  ],
  goals: [
    {
      eyebrow: "Shared setup foundation",
      title: "Official Goal Setup Context",
      summary: sourceBoundary,
      cards: [
        {
          title: "Official rep goal",
          eyebrow: "Not rep-editable",
          value: formatRepGoal(currentRepOfficialGoal),
          body: currentRepOfficialGoal?.boundary ?? officialPlanningBoundary,
          tone: "info",
          details: [
            { label: "Rep", value: currentRepName },
            { label: "Period", value: setupData.periodKey },
            { label: "Editing", value: "Disabled" },
          ],
        },
        {
          title: "Official agency goal",
          eyebrow: "Agency context",
          value: formatAgencyGoal(agencyOfficialGoal),
          body: agencyOfficialGoal.boundary,
          tone: "warning",
          details: [
            { label: "Metric", value: agencyOfficialGoal.metric },
            { label: "Rep sum", value: "Not assumed" },
          ],
        },
        {
          title: "Private planning target",
          eyebrow: "Private by default",
          value: formatPrivatePlanningTarget(currentPrivatePlanningTarget),
          body: currentPrivatePlanningTarget?.boundary ?? officialPlanningBoundary,
          tone: "safe",
          details: [
            { label: "Official", value: "false" },
            { label: "Leaderboard feed", value: "false" },
            { label: "Editing", value: "Disabled" },
          ],
        },
      ],
    },
  ],
  repStats: [
    {
      eyebrow: "Shared setup foundation",
      title: "Rep Stats Context",
      summary: sourceBoundary,
      cards: [
        {
          title: "Rep and period",
          eyebrow: "Display context",
          value: currentRepName,
          body: "Rep Stats reads the same current rep and period as Home and Goals.",
          tone: "safe",
          details: [
            { label: "Lifecycle", value: currentRep?.lifecycleStatus ?? "Unresolved" },
            { label: "Team", value: currentRepTeam },
            { label: "Period", value: setupData.periodKey },
          ],
        },
        {
          title: "Official goal reference",
          eyebrow: "Personal Stats context",
          value: formatRepGoal(currentRepOfficialGoal),
          body: "The official goal may be displayed as context for personal Rep Stats without becoming rep-editable or shared output.",
          tone: "warning",
        },
        {
          title: "Metric lanes",
          eyebrow: "Metric catalog",
          body: "Activity metric lanes use the standard catalog and may be computed only from browser-local rows for current-rep personal display.",
          tone: "blocked",
          details: setupData.activityMetricSeedValues.slice(0, 4).map((metric) => ({
            label: metric.label,
            value: metric.displayValue,
          })),
        },
      ],
    },
  ],
  leaderboard: [
    {
      eyebrow: "Shared setup foundation",
      title: "Leaderboard Participant Context",
      summary: sourceBoundary,
      cards: [
        {
          title: "Eligible operational reps",
          eyebrow: "Active non-test",
          value: `${activeOperationalReps.length}`,
          body: "Leaderboard rows draw names from active non-test reps in setup preview data, while standings remain preview-only.",
          tone: "info",
          details: [{ label: "Participants", value: activeRepNames }],
        },
        {
          title: "Standings preview",
          eyebrow: "No scoring",
          value: "Preview only",
          body: "Rank labels and values are fixed preview content. Live computation, scoring, refresh, eligibility engine, and finalization are not connected.",
          tone: "blocked",
          details: [{ label: "Rows", value: leaderboardPreview }],
        },
        {
          title: "Excluded contexts",
          eyebrow: "Protected",
          body: "Test, inactive, and archived reps remain separated from operational standings by default.",
          tone: "warning",
          details: [
            { label: "Test reps", value: testRepNames },
            { label: "Inactive/archive", value: inactiveRepNames },
          ],
        },
      ],
    },
  ],
  agencySetup: [
    {
      eyebrow: "Shared setup foundation",
      title: "Roster, Lifecycle, and Mapping",
      summary: sourceBoundary,
      cards: [
        {
          title: "Active operational reps",
          eyebrow: "Default view",
          value: `${activeOperationalReps.length}`,
          body: "Active non-test reps are the default operational setup view. Active non-test reps are expected to have user mapping context.",
          tone: "safe",
          details: [
            { label: "Mapped active", value: `${countMappedActiveOperationalReps()}` },
            { label: "Reps", value: activeRepNames },
          ],
        },
        {
          title: "Test reps",
          eyebrow: "Separated",
          value: `${testReps.length}`,
          body: "Test reps remain distinguishable from operational reps and are not operational output participants by default.",
          tone: "warning",
          details: [{ label: "Preview reps", value: testRepNames }],
        },
        {
          title: "Inactive and archived",
          eyebrow: "Hidden by default",
          value: `${inactiveOrArchivedReps.length}`,
          body: "Inactive/archive states preserve history. Reps with history are not deleted, and rep IDs are not reused.",
          tone: "blocked",
          details: [{ label: "Retained reps", value: inactiveRepNames }],
        },
      ],
    },
    {
      eyebrow: "Roles and teams",
      title: "Locked Roles and Manager Scope",
      summary: roleBoundary,
      cards: [
        {
          title: "Locked default roles",
          eyebrow: "Not editable",
          value: lockedDefaultRoleLabel,
          body: "The MVP setup foundation represents REP, MANAGER, ADMIN, and VIEWER as locked default roles. The custom role editor is deferred.",
          tone: "safe",
          details: [
            { label: "Roles", value: defaultRoleSummary },
            { label: "Direct grants", value: "Prohibited" },
            { label: "Access", value: "Display only" },
          ],
        },
        {
          title: "Team assignment",
          eyebrow: "Assigned-team only",
          value: `${setupData.teams.length}`,
          body: "Teams represent assigned reps and managers without creating ad hoc selected-rep access.",
          tone: "info",
          details: setupData.teams.map((team) => ({
            label: team.name,
            value: `${team.repIds.length} reps / ${team.managerUserIds.length} managers`,
          })),
        },
        {
          title: "Manager scope",
          eyebrow: "No fallback",
          value: managerTeamSummary,
          body:
            assignedManagerScope?.boundary ??
            "Manager team scope is unavailable until an assigned team is resolved.",
          tone: "warning",
          details: [
            { label: "Assigned manager reps", value: formatRepList(assignedManagerReps) },
            {
              label: "No-team manager",
              value: noTeamManagerScope?.boundary ?? "Missing team assignment",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "Goals and deferred controls",
      title: "Official Goals, Private Planning, and Disabled Edits",
      summary: officialPlanningBoundary,
      cards: [
        {
          title: "Official rep goals",
          eyebrow: "Not rep-editable",
          value: `${setupData.repGoals.length}`,
          body: "Rep official SAI goals are represented for setup review only; shared goal editing is not connected.",
          tone: "info",
          details: setupData.repGoals.map((goal) => ({
            label: getRepById(goal.repId).displayName,
            value: `${goal.targetValue} ${goal.unit}`,
          })),
        },
        {
          title: "Official agency goal",
          eyebrow: "Agency SAI",
          value: formatAgencyGoal(agencyOfficialGoal),
          body: agencyOfficialGoal.boundary,
          tone: "warning",
          details: [{ label: "Editing", value: "Disabled" }],
        },
        {
          title: "Deferred setup actions",
          eyebrow: "Protected",
          body: "Add, edit, delete, save, custom role editing, access checks, and live goal editing remain disconnected.",
          tone: "blocked",
          disabledAction: "Editing disabled",
          details: [
            { label: "Private planning", value: formatPrivatePlanningTarget(currentPrivatePlanningTarget) },
            { label: "Daily goals", value: dailyActivityGoalSummary },
          ],
        },
      ],
    },
  ],
  operatingOverview: [
    {
      eyebrow: "Shared setup foundation",
      title: "Operating Overview Scope Context",
      summary: sourceBoundary,
      cards: [
        {
          title: "Agency goal context",
          eyebrow: "Official setup",
          value: formatAgencyGoal(agencyOfficialGoal),
          body: "Operating Overview can reference the official agency SAI goal from setup preview data, but displayed progress is preview-only.",
          tone: "info",
          details: [{ label: "Period", value: agencyOfficialGoal.periodKey }],
        },
        {
          title: "Assigned-team focus",
          eyebrow: "Manager view",
          value: managerTeamSummary,
          body:
            assignedManagerScope?.boundary ??
            "Assigned manager scope is unavailable until team assignment is resolved.",
          tone: "safe",
          details: [
            { label: "Reps", value: formatRepList(assignedManagerReps) },
            { label: "All-rep fallback", value: "false" },
          ],
        },
        {
          title: "Protected no-team manager",
          eyebrow: "No fallback",
          body:
            noTeamManagerScope?.boundary ??
            "Manager without assigned team stays limited.",
          tone: "blocked",
          disabledAction: "No team assigned",
        },
      ],
    },
  ],
};
