export const AGENCY_ROLES = ["REP", "MANAGER", "ADMIN", "VIEWER"] as const;

export type AgencyRole = (typeof AGENCY_ROLES)[number];

export type AccessSetting = "READY_FOR_FIRST_SIGN_IN" | "INACTIVE";

export type SetupState =
  | "INACTIVE"
  | "SETUP_ISSUE"
  | "DRAFT"
  | "ACTIVE"
  | "AWAITING_FIRST_SIGN_IN";

export type RepProfile = {
  id?: string;
  displayName: string;
  hireDate: string;
  lifecycleStatus?: string;
};

export type ProviderConnection = {
  linked: boolean;
  status: string;
  verifiedEmail?: string | null;
};

export type AgencySetupUser = {
  id: string;
  setupVersion: number;
  templateVersion?: 1 | 2;
  displayName: string;
  hireDate?: string;
  pronouns?: "HE_HIM" | "SHE_HER" | "THEY_THEM";
  hireDateConflict?: boolean;
  approvedGoogleEmail: string;
  role: AgencyRole;
  repParticipation?: boolean;
  repSetupIssue?: string;
  accessSetting: AccessSetting;
  state: SetupState;
  provider: ProviderConnection;
  repProfile?: RepProfile | null;
  validationIssues: string[];
};

export type AgencySetupOverview = {
  activeUsers: number;
  awaitingFirstSignIn: number;
  inactiveUsers: number;
  setupIssues: number;
  activeRepProfiles: number;
  missingRepSetup: number;
};

export type AgencyRoleTemplate = {
  id: AgencyRole;
  label: string;
  description: string;
  permissions: string[];
};

export type AgencySetupPayload = {
  adminTemplateUpgrade: {
    fromVersion: 1;
    toVersion: 2;
    grants: { permission: string; scope: string }[];
  };
  summary: AgencySetupOverview;
  roles: AgencyRoleTemplate[];
  users: AgencySetupUser[];
};

export type EditableUser = {
  id: string;
  setupVersion: number;
  displayName: string;
  approvedGoogleEmail: string;
  role: AgencyRole;
  repParticipation: boolean;
  accessSetting: AccessSetting;
  repDisplayName: string;
  hireDate: string;
  pronouns?: "" | "HE_HIM" | "SHE_HER" | "THEY_THEM";
};

export type NewUserInput = {
  displayName: string;
  approvedGoogleEmail: string;
  role: AgencyRole | "";
  accessSetting: AccessSetting;
  repParticipation: boolean;
  repDisplayName: string;
  hireDate: string;
  pronouns?: "" | "HE_HIM" | "SHE_HER" | "THEY_THEM";
};

export type CreateUserInput = NewUserInput & { requestId: string };

export type SaveUserInput = EditableUser;

export const SETUP_STATE_LABELS: Record<SetupState, string> = {
  INACTIVE: "Inactive",
  SETUP_ISSUE: "Setup issue",
  DRAFT: "Draft",
  ACTIVE: "Active",
  AWAITING_FIRST_SIGN_IN: "Awaiting first sign-in",
};

export const ACCESS_SETTING_LABELS: Record<AccessSetting, string> = {
  READY_FOR_FIRST_SIGN_IN: "Ready for first sign-in",
  INACTIVE: "Inactive",
};

export function toEditableUser(user: AgencySetupUser): EditableUser {
  return {
    id: user.id,
    setupVersion: user.setupVersion,
    displayName: user.displayName,
    approvedGoogleEmail: user.approvedGoogleEmail,
    role: user.role,
    repParticipation: (user.role === "ADMIN" || user.role === "MANAGER") && user.repParticipation === true,
    accessSetting: user.accessSetting,
    repDisplayName: user.repProfile?.displayName ?? "",
    hireDate: user.hireDate ?? user.repProfile?.hireDate ?? "",
    pronouns: user.pronouns ?? "",
  };
}
