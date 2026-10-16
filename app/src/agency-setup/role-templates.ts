import type { AgencyRole, AgencyRoleTemplate } from "./types";

const FALLBACK_TEMPLATES: Record<AgencyRole, AgencyRoleTemplate> = {
  REP: {
    id: "REP",
    label: "Rep",
    description: "Personal production access for the connected Rep identity.",
    permissions: ["Own Activity", "Personal production", "Own Rep profile"],
  },
  MANAGER: {
    id: "MANAGER",
    label: "Manager",
    description: "Locked manager context; team behavior is not available in this release.",
    permissions: [],
  },
  ADMIN: {
    id: "ADMIN",
    label: "Admin",
    description: "Agency administration for users, roles, Rep setup, and Google connections.",
    permissions: [
      "View and manage Agency Setup",
      "Create users and assign locked roles",
      "Manage Rep setup and eligible status changes",
      "View and manage Google account connections",
    ],
  },
  VIEWER: {
    id: "VIEWER",
    label: "Viewer",
    description: "Locked view-only context; no new operating surfaces are enabled here.",
    permissions: [],
  },
};

export function roleTemplateFor(
  role: AgencyRole,
  templates: AgencyRoleTemplate[],
): AgencyRoleTemplate {
  return templates.find((template) => template.id === role) ?? FALLBACK_TEMPLATES[role];
}

const PERMISSION_LABELS: Record<string, string> = {
  VIEW_ADMIN_TOOLS: "View Admin tools",
  VIEW_AGENCY_SETUP: "View Agency Setup",
  VIEW_USERS: "View users",
  VIEW_ROLES: "View locked roles",
  MANAGE_USERS: "Manage users",
  ASSIGN_ROLE_TO_USER: "Assign a locked role",
  VIEW_REP_LIST: "View the Rep list",
  VIEW_REP_PROFILE: "View Rep profiles",
  VIEW_REP_SETUP: "View Rep setup",
  CREATE_REP: "Create a Rep profile",
  EDIT_REP_DETAILS: "Edit Rep details",
  MANAGE_REP_STATUS: "Manage eligible Rep status changes",
  VIEW_GOOGLE_ACCOUNT_LINK: "View Google account connections",
  MANAGE_GOOGLE_ACCOUNT_LINK: "Manage Google account connections",
  VIEW_OWN_ACTIVITY: "View own Activity",
  EDIT_OWN_RECENT_ACTIVITY: "Edit own recent Activity",
  VIEW_HOME_REP_MODE: "View own Home experience",
  VIEW_OWN_GOALS: "View own Goals",
  VIEW_OWN_STATS: "View own Stats",
  VIEW_PRIVATE_PLANNING: "View own private planning",
  EDIT_OWN_PRIVATE_PLANNING: "Edit own private planning",
};

export function permissionLabel(permission: string): string {
  return PERMISSION_LABELS[permission] ?? permission;
}
