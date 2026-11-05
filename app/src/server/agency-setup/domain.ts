import { createHash } from "node:crypto";
import { hasRepParticipation, PERSONAL_REP_CAPABILITIES } from "../../auth/rep-participation";

export const AGENCY_SETUP_COLLECTIONS = {
  agencies: "zpeAgencies",
  auditEvents: "zpeAgencySetupAuditEvents",
  bootstrapMarkers: "zpeAgencySetupBootstrapMarkers",
  createRequests: "zpeAgencySetupCreateRequests",
  emailReservations: "zpeAgencySetupEmailReservations",
  mappings: "zpeOperationalUserRepMappings",
  providerBindings: "zpeAgencySetupProviderBindings",
  reps: "zpeOperationalReps",
  roleAssignments: "zpeAgencySetupRoleAssignments",
  templateUpgradeRequests: "zpeAgencySetupTemplateUpgradeRequests",
  saveRequests: "zpeAgencySetupSaveRequests",
  users: "zpeOperationalUsers",
} as const;

export const GLOBAL_BOOTSTRAP_MARKER_ID = "GLOBAL";
export const LOCKED_ROLE_TEMPLATE_VERSION = 2 as const;
export const LEGACY_ROLE_TEMPLATE_VERSION = 1 as const;
export const ADMIN_TEMPLATE_UPGRADE_CONFIRMATION = "GRANT_LOCKED_ADMIN_TEMPLATE_V2" as const;
export function isCompatibleRoleTemplateVersion(value: unknown): value is 1 | 2 {
  return value === LEGACY_ROLE_TEMPLATE_VERSION || value === LOCKED_ROLE_TEMPLATE_VERSION;
}
export const AGENCY_SETUP_ROLES = ["REP", "MANAGER", "ADMIN", "VIEWER"] as const;
export type AgencySetupRole = (typeof AGENCY_SETUP_ROLES)[number];
export const AGENCY_SETUP_ACCESS_SETTINGS = ["READY_FOR_FIRST_SIGN_IN", "INACTIVE"] as const;
export type AgencySetupAccessSetting = (typeof AGENCY_SETUP_ACCESS_SETTINGS)[number];
export const AGENCY_SETUP_STATES = ["INACTIVE", "SETUP_ISSUE", "DRAFT", "ACTIVE", "AWAITING_FIRST_SIGN_IN"] as const;
export type AgencySetupState = (typeof AGENCY_SETUP_STATES)[number];
export const PERSON_PRONOUNS = ["HE_HIM", "SHE_HER", "THEY_THEM"] as const;
export type PersonPronouns = (typeof PERSON_PRONOUNS)[number];

export type AgencySetupIssue =
  | "GOOGLE_EMAIL_MISMATCH"
  | "GOOGLE_ACCOUNT_CONFLICT"
  | "EMAIL_RESERVATION_CONFLICT"
  | "REP_SETUP_INCOMPLETE"
  | "ROLE_ASSIGNMENT_CONFLICT"
  | "REP_LIFECYCLE_CONFLICT"
  | "REP_SETUP_CONFLICT";

export type AgencySetupPermission =
  | "VIEW_ADMIN_TOOLS" | "VIEW_AGENCY_SETUP" | "VIEW_USERS" | "VIEW_ROLES"
  | "MANAGE_USERS" | "ASSIGN_ROLE_TO_USER"
  | "VIEW_REP_LIST" | "VIEW_REP_PROFILE" | "VIEW_REP_SETUP" | "CREATE_REP"
  | "EDIT_REP_DETAILS" | "MANAGE_REP_STATUS"
  | "VIEW_GOOGLE_ACCOUNT_LINK" | "MANAGE_GOOGLE_ACCOUNT_LINK"
  | "VIEW_OWN_ACTIVITY" | "EDIT_OWN_RECENT_ACTIVITY" | "VIEW_HOME_REP_MODE"
  | "VIEW_OWN_GOALS" | "VIEW_OWN_STATS" | "VIEW_PRIVATE_PLANNING" | "EDIT_OWN_PRIVATE_PLANNING"
  | "VIEW_LEADERBOARD" | "VIEW_COMPETITION_STANDINGS" | "VIEW_HALL_OF_FAME"
  | "VIEW_COMPETITION_SETUP" | "MANAGE_COMPETITION_SETUP" | "VIEW_COMPETITION_AUDIT" | "MANAGE_COMPETITION_FINALIZATION" | "VIEW_AUDIT_LOG"
  | "VIEW_REP_ACTIVITY" | "AMEND_ACTIVITY" | "VIEW_REP_STATS" | "VIEW_REP_DATA"
  | "VIEW_REP_OFFICIAL_GOALS" | "EDIT_OFFICIAL_REP_GOALS"
  | "VIEW_AGENCY_GOALS" | "MANAGE_AGENCY_GOALS" | "VIEW_AGENCY_ITEM_TOTAL"
  | "MANAGE_PERFORMANCE_POSITIONS" | "ASSIGN_PERFORMANCE_POSITION_TO_REP"
  | "MANAGE_AGENCY_HOLIDAY_LIST" | "SUBMIT_AGENCY_ALLSTATE_REPORT" | "SUBMIT_AGENCY_VC_REPORT";

export type LockedRoleTemplate = {
  id: AgencySetupRole;
  label: string;
  description: string;
  permissions: readonly AgencySetupPermission[];
  permissionScopes: Readonly<Partial<Record<AgencySetupPermission, "SYSTEM" | "ALL_REPS" | "OWN_REP" | "AGENCY_AGGREGATE">>>;
};

const ADMIN_ALL_REPS_PERMISSIONS = [
  "VIEW_REP_LIST", "VIEW_REP_PROFILE", "VIEW_REP_SETUP", "CREATE_REP",
  "EDIT_REP_DETAILS", "MANAGE_REP_STATUS", "VIEW_REP_ACTIVITY", "AMEND_ACTIVITY", "VIEW_REP_STATS", "VIEW_REP_DATA",
  "VIEW_REP_OFFICIAL_GOALS", "EDIT_OFFICIAL_REP_GOALS", "ASSIGN_PERFORMANCE_POSITION_TO_REP",
] as const satisfies readonly AgencySetupPermission[];
const ADMIN_SYSTEM_PERMISSIONS = [
  "VIEW_ADMIN_TOOLS", "VIEW_AGENCY_SETUP", "VIEW_USERS", "VIEW_ROLES",
  "MANAGE_USERS", "ASSIGN_ROLE_TO_USER", "VIEW_GOOGLE_ACCOUNT_LINK",
  "MANAGE_GOOGLE_ACCOUNT_LINK",
  "MANAGE_PERFORMANCE_POSITIONS", "MANAGE_AGENCY_HOLIDAY_LIST",
] as const satisfies readonly AgencySetupPermission[];
const ADMIN_AGENCY_PERMISSIONS = [
  "VIEW_AGENCY_GOALS", "MANAGE_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL",
  "SUBMIT_AGENCY_ALLSTATE_REPORT", "SUBMIT_AGENCY_VC_REPORT",
] as const satisfies readonly AgencySetupPermission[];
const REP_OWN_PERMISSIONS = PERSONAL_REP_CAPABILITIES;
const COMPETITION_SHARED_PERMISSIONS = ["VIEW_LEADERBOARD", "VIEW_COMPETITION_STANDINGS", "VIEW_HALL_OF_FAME"] as const satisfies readonly AgencySetupPermission[];
const COMPETITION_ADMIN_PERMISSIONS = ["VIEW_COMPETITION_SETUP", "MANAGE_COMPETITION_SETUP", "VIEW_COMPETITION_AUDIT", "MANAGE_COMPETITION_FINALIZATION", "VIEW_AUDIT_LOG"] as const satisfies readonly AgencySetupPermission[];

function mapPermissionScopes(
  permissions: readonly AgencySetupPermission[],
  scope: "SYSTEM" | "ALL_REPS" | "OWN_REP" | "AGENCY_AGGREGATE",
) {
  return Object.fromEntries(permissions.map((permission) => [permission, scope])) as
    Partial<Record<AgencySetupPermission, typeof scope>>;
}

export const LOCKED_ROLE_TEMPLATES: Readonly<Record<AgencySetupRole, LockedRoleTemplate>> = {
  REP: {
    id: "REP",
    label: "Rep",
    description: "Own-rep Activity and personal surfaces after setup is active.",
    permissions: [...REP_OWN_PERMISSIONS, ...COMPETITION_SHARED_PERMISSIONS],
    permissionScopes: { ...mapPermissionScopes(REP_OWN_PERMISSIONS, "OWN_REP"), ...mapPermissionScopes(COMPETITION_SHARED_PERMISSIONS, "AGENCY_AGGREGATE") },
  },
  MANAGER: {
    id: "MANAGER",
    label: "Manager",
    description: "Personal Home, Activity, Goals and Stats when own Rep participation is saved and eligible; no team access.",
    permissions: [],
    permissionScopes: {},
  },
  ADMIN: {
    id: "ADMIN",
    label: "Admin",
    description: "Agency Setup administration, with optional own-Rep participation after explicit setup.",
    permissions: [...ADMIN_SYSTEM_PERMISSIONS, ...ADMIN_ALL_REPS_PERMISSIONS, ...ADMIN_AGENCY_PERMISSIONS, ...REP_OWN_PERMISSIONS, ...COMPETITION_SHARED_PERMISSIONS, ...COMPETITION_ADMIN_PERMISSIONS],
    permissionScopes: {
      ...mapPermissionScopes(ADMIN_SYSTEM_PERMISSIONS, "SYSTEM"),
      ...mapPermissionScopes(ADMIN_ALL_REPS_PERMISSIONS, "ALL_REPS"),
      ...mapPermissionScopes(ADMIN_AGENCY_PERMISSIONS, "AGENCY_AGGREGATE"),
      ...mapPermissionScopes(REP_OWN_PERMISSIONS, "OWN_REP"),
      ...mapPermissionScopes(COMPETITION_SHARED_PERMISSIONS, "AGENCY_AGGREGATE"),
      ...mapPermissionScopes(COMPETITION_ADMIN_PERMISSIONS, "SYSTEM"),
    },
  },
  VIEWER: {
    id: "VIEWER",
    label: "Viewer",
    description: "Stored for verified identity; no viewer surface is enabled yet.",
    permissions: [],
    permissionScopes: {},
  },
};

export type AgencySetupActivationAuthorization = {
  authorizationId: string;
  agencyId: string;
  approvedEmail: string;
  mappingId: string;
  repId: string;
  role: "REP" | "ADMIN" | "MANAGER";
  repParticipation?: boolean;
  setupVersion: number;
  userId: string;
  consumedAt?: unknown;
};

export type AgencySetupUserRecord = {
  id: string;
  accessSetting: AgencySetupAccessSetting;
  activationAuthorization?: AgencySetupActivationAuthorization;
  agencyId: string;
  approvedEmail: string;
  displayName: string;
  hireDate?: string;
  pronouns?: PersonPronouns;
  draft: boolean;
  emailVerified?: boolean;
  mappingId?: string;
  operationalStatus: "OPERATIONAL" | "TEST";
  providerUid?: string;
  repId?: string;
  role: AgencySetupRole;
  repParticipation?: boolean;
  repParticipationRecoveryRequired?: boolean;
  setupIssue?: AgencySetupIssue;
  setupVersion: number;
  status: "ACTIVE" | "INACTIVE";
  verifiedEmail?: string;
};

export type AgencySetupRepProfileRecord = {
  id: string;
  agencyId: string;
  displayName: string;
  hireDate: string;
  lifecycleStatus: "PENDING" | "ACTIVE" | "INACTIVE" | "ARCHIVED" | "TEST";
  operationalStatus: "OPERATIONAL" | "TEST";
};

export type AgencySetupProviderStatus = "NOT_LINKED" | "LINKED" | "EMAIL_MISMATCH" | "DUPLICATE_CONFLICT";
export type AgencySetupUserDto = {
  id: string;
  accessSetting: AgencySetupAccessSetting;
  approvedGoogleEmail: string;
  displayName: string;
  hireDate?: string;
  pronouns?: PersonPronouns;
  hireDateConflict?: boolean;
  provider: { linked: boolean; status: AgencySetupProviderStatus; verifiedEmail?: string };
  repProfile?: { id: string; displayName: string; hireDate: string; lifecycleStatus: AgencySetupRepProfileRecord["lifecycleStatus"] };
  role: AgencySetupRole;
  templateVersion?: 1 | 2;
  repParticipation?: boolean;
  repSetupIssue?: string;
  setupVersion: number;
  state: AgencySetupState;
  validationIssues: string[];
};

export type AgencySetupSummary = {
  activeRepProfiles: number;
  activeUsers: number;
  awaitingFirstSignIn: number;
  inactiveUsers: number;
  missingRepSetup: number;
  setupIssues: number;
};

export type AgencySetupCreateInput = {
  accessSetting: AgencySetupAccessSetting;
  approvedGoogleEmail: string;
  displayName: string;
  hireDate?: string;
  pronouns?: PersonPronouns | null;
  repProfile?: { displayName: string; hireDate: string };
  role: AgencySetupRole;
  repParticipation?: boolean;
  requestId: string;
};

export type PersonGoalsSaveInput = {
  agencyMonth: string;
  expectedAssignmentVersion: number;
  expectedGoalVersion: number;
  expectedPositionsVersion: string;
  position?: { positionId: string | null };
  monthly?: { effectiveMonth: string; monthlyItems: number | null };
};

export type AgencySetupSaveInput = {
  accessSetting: AgencySetupAccessSetting;
  approvedGoogleEmail: string;
  displayName: string;
  hireDate?: string;
  pronouns?: PersonPronouns | null;
  reconcileHireDate?: boolean;
  repProfile?: { displayName: string; hireDate: string };
  role: AgencySetupRole;
  repParticipation?: boolean;
  requestId: string;
  setupVersion: number;
  userId: string;
  saveMode?: "PERSON_DIALOG";
  personGoals?: PersonGoalsSaveInput;
};

export type AdminTemplateUpgradeInput = {
  confirmation: typeof ADMIN_TEMPLATE_UPGRADE_CONFIRMATION;
  requestId: string;
  setupVersion: number;
  templateVersion: 1 | 2;
  userId: string;
};

export type AgencySetupFieldErrors = Partial<Record<
  "displayName" | "approvedGoogleEmail" | "role" | "accessSetting" | "repParticipation" | "hireDate" | "pronouns" |
  "repProfile.displayName" | "repProfile.hireDate",
  string
>>;

const GOOGLE_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
export function isIsoCalendarDate(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) === value;
}
const CREATE_REQUEST_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function canonicalizeApprovedEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isCreateRequestId(value: unknown): value is string {
  return typeof value === "string" && CREATE_REQUEST_ID_PATTERN.test(value);
}

function stableDocumentId(namespace: string, value: string): string {
  return createHash("sha256").update(`${namespace}:${value}`).digest("hex");
}

export function reservationDocumentId(canonicalEmail: string): string {
  return stableDocumentId("approved-google-email", canonicalEmail);
}

export function createRequestDocumentId(agencyId: string, requestId: string): string {
  return stableDocumentId("agency-setup-create-request", `${agencyId}:${requestId.toLowerCase()}`);
}

export function saveRequestDocumentId(agencyId: string, requestId: string): string {
  return stableDocumentId("agency-setup-save-request", `${agencyId}:${requestId.toLowerCase()}`);
}

export function templateUpgradeRequestDocumentId(agencyId: string, requestId: string): string {
  return stableDocumentId("agency-setup-template-upgrade-request", `${agencyId}:${requestId.toLowerCase()}`);
}

export function providerBindingDocumentId(providerUid: string): string {
  return stableDocumentId("google-provider-uid", providerUid);
}

export function mappingDocumentId(userId: string): string {
  return stableDocumentId("primary-user-rep-mapping", userId);
}

type IntegrityRecord = Readonly<Record<string, unknown>>;

export function isEffectiveLinkedAdmin(
  user: AgencySetupUserRecord,
  roleAssignment: IntegrityRecord | undefined,
  providerBinding: IntegrityRecord | undefined,
): boolean {
  const providerUid = user.providerUid;

  return Boolean(
    providerUid &&
    user.role === "ADMIN" &&
    user.status === "ACTIVE" &&
    user.accessSetting === "READY_FOR_FIRST_SIGN_IN" &&
    user.operationalStatus === "OPERATIONAL" &&
    user.draft === false &&
    !user.setupIssue &&
    user.emailVerified === true &&
    user.verifiedEmail &&
    canonicalizeApprovedEmail(user.verifiedEmail) === user.approvedEmail &&
    roleAssignment?.userId === user.id &&
    roleAssignment.agencyId === user.agencyId &&
    roleAssignment.roleId === "ADMIN" &&
    roleAssignment.status === "ACTIVE" &&
    isCompatibleRoleTemplateVersion(roleAssignment.templateVersion) &&
    providerBinding?.userId === user.id &&
    providerBinding.agencyId === user.agencyId &&
    providerBinding.providerUid === providerUid &&
    providerBinding.canonicalEmail === user.approvedEmail
  );
}

export function hasConflictingLegacyEmailOwner(
  candidateUserIds: readonly string[],
  currentUserId?: string,
): boolean {
  return candidateUserIds.some((candidateUserId) => candidateUserId !== currentUserId);
}

export function activationAuthorizationId(userId: string, setupVersion: number): string {
  return stableDocumentId("pending-rep-activation", `${userId}:${setupVersion}`);
}

export function isAgencySetupRole(value: unknown): value is AgencySetupRole {
  return typeof value === "string" && AGENCY_SETUP_ROLES.includes(value as AgencySetupRole);
}

export function isAgencySetupAccessSetting(value: unknown): value is AgencySetupAccessSetting {
  return typeof value === "string" && AGENCY_SETUP_ACCESS_SETTINGS.includes(value as AgencySetupAccessSetting);
}

export function permissionsForRole(role: AgencySetupRole): readonly AgencySetupPermission[] {
  return LOCKED_ROLE_TEMPLATES[role].permissions;
}

export function roleHasPermissions(
  role: AgencySetupRole,
  required: readonly AgencySetupPermission[],
  templateVersion: unknown = LOCKED_ROLE_TEMPLATE_VERSION,
): boolean {
  if (!isCompatibleRoleTemplateVersion(templateVersion)) return false;
  // Compatible stored versions describe history, not different standard Admin rights.
  const template = LOCKED_ROLE_TEMPLATES[role];
  const dependencyClosed = required.includes("VIEW_REP_STATS") ? [...required, "VIEW_REP_DATA"] as const : required;
  return dependencyClosed.every((permission) => {
    const expectedScope = REP_OWN_PERMISSIONS.includes(permission as (typeof REP_OWN_PERMISSIONS)[number])
      ? "OWN_REP"
      : ADMIN_ALL_REPS_PERMISSIONS.includes(permission as (typeof ADMIN_ALL_REPS_PERMISSIONS)[number])
        ? "ALL_REPS"
        : (ADMIN_AGENCY_PERMISSIONS.includes(permission as (typeof ADMIN_AGENCY_PERMISSIONS)[number]) || COMPETITION_SHARED_PERMISSIONS.includes(permission as (typeof COMPETITION_SHARED_PERMISSIONS)[number]))
          ? "AGENCY_AGGREGATE"
          : "SYSTEM";
    return template.permissions.includes(permission) && template.permissionScopes[permission] === expectedScope;
  });
}

export const ADMIN_TEMPLATE_UPGRADE_GRANTS = LOCKED_ROLE_TEMPLATES.ADMIN.permissions
  .filter((permission) => !roleHasPermissions("ADMIN", [permission], LEGACY_ROLE_TEMPLATE_VERSION))
  .map((permission) => ({
    permission,
    scope: LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes[permission]!,
  }));

function validateUserFields(input: Pick<AgencySetupCreateInput, "displayName" | "approvedGoogleEmail" | "role" | "accessSetting">): AgencySetupFieldErrors {
  const errors: AgencySetupFieldErrors = {};
  const email = canonicalizeApprovedEmail(input.approvedGoogleEmail);
  if (!input.displayName.trim()) errors.displayName = "Name is required.";
  if (!email) errors.approvedGoogleEmail = "Google email is required.";
  else if (!GOOGLE_EMAIL_PATTERN.test(email)) errors.approvedGoogleEmail = "Enter a valid Google email address.";
  if (!isAgencySetupRole(input.role)) errors.role = "Role and locked-template context are required.";
  if (!isAgencySetupAccessSetting(input.accessSetting)) {
    errors.accessSetting = "Choose Ready for first sign-in or Inactive.";
  }
  return errors;
}

function validateRepFields(
  input: Pick<AgencySetupCreateInput, "role" | "repParticipation" | "repProfile">,
  errors: AgencySetupFieldErrors,
): void {
  if (input.repParticipation !== undefined && typeof input.repParticipation !== "boolean") {
    errors.repParticipation = "Choose whether this Admin or Manager participates as a Rep.";
  }
  if (input.repParticipation === true && !["ADMIN", "MANAGER", "REP"].includes(input.role)) {
    errors.repParticipation = "Rep participation is available only to Admin, Manager and Rep users.";
  }
  if (hasRepParticipation(input)) {
    const context = input.role === "REP" ? "REP" : `${input.role === "ADMIN" ? "Admin" : "Manager"} Rep participation`;
    if (!input.repProfile?.displayName.trim()) errors["repProfile.displayName"] = `Rep display name is required for ${context}.`;
    if (!input.repProfile?.hireDate.trim() || !isIsoCalendarDate(input.repProfile.hireDate.trim())) {
      errors["repProfile.hireDate"] = `Hire date is required for ${context}.`;
    }
  }
}

export function validateCreateInput(input: AgencySetupCreateInput): AgencySetupFieldErrors {
  const errors = validateUserFields(input);
  validatePersonFields(input, errors);
  validateRepFields(input, errors);
  if (!hasRepParticipation(input) && input.repProfile) {
    errors["repProfile.displayName"] = "A Rep profile is available only to participating users.";
  }
  return errors;
}

export function validateSaveInput(input: AgencySetupSaveInput, options: { skipRepProfile?: boolean } = {}): AgencySetupFieldErrors {
  const errors = validateUserFields(input);
  validatePersonFields(input, errors, options.skipRepProfile === true);
  if (!options.skipRepProfile) validateRepFields(input, errors);
  return errors;
}

function validatePersonFields(
  input: Pick<AgencySetupCreateInput, "hireDate" | "pronouns" | "repProfile" | "role" | "repParticipation">,
  errors: AgencySetupFieldErrors,
  skipRequired = false,
): void {
  const hireDate = input.hireDate?.trim() || input.repProfile?.hireDate.trim() || "";
  if (hireDate && !isIsoCalendarDate(hireDate)) errors.hireDate = "Enter a valid date-only hire date.";
  if (!skipRequired && hasRepParticipation(input) && !hireDate) errors.hireDate = "Hire date is required for a Rep.";
  if (input.hireDate !== undefined && input.repProfile?.hireDate !== undefined && input.hireDate !== input.repProfile.hireDate)
    errors.hireDate = "The person and Rep hire dates must match.";
  if (input.pronouns !== undefined && input.pronouns !== null &&
    !PERSON_PRONOUNS.includes(input.pronouns)) errors.pronouns = "Choose a listed pronoun option.";
}

export function deriveAgencySetupState(
  user: Pick<AgencySetupUserRecord, "accessSetting" | "draft" | "providerUid" | "setupIssue" | "status">,
): AgencySetupState {
  if (user.accessSetting === "INACTIVE" || user.status === "INACTIVE") return "INACTIVE";
  if (user.setupIssue === "REP_SETUP_INCOMPLETE") return "DRAFT";
  if (user.setupIssue) return "SETUP_ISSUE";
  if (user.draft) return "DRAFT";
  if (user.providerUid) return "ACTIVE";
  return "AWAITING_FIRST_SIGN_IN";
}

export function deriveProviderStatus(
  user: Pick<AgencySetupUserRecord, "providerUid" | "setupIssue">,
): AgencySetupProviderStatus {
  if (user.setupIssue === "GOOGLE_EMAIL_MISMATCH") return "EMAIL_MISMATCH";
  if (user.setupIssue === "GOOGLE_ACCOUNT_CONFLICT" || user.setupIssue === "EMAIL_RESERVATION_CONFLICT") return "DUPLICATE_CONFLICT";
  return user.providerUid ? "LINKED" : "NOT_LINKED";
}

export function validationIssuesForUser(user: AgencySetupUserRecord, rep?: AgencySetupRepProfileRecord): string[] {
  const issues: string[] = [];
  if (!user.displayName.trim()) issues.push("Name is required.");
  if (!user.approvedEmail.trim()) issues.push("Google email is required.");
  else if (!GOOGLE_EMAIL_PATTERN.test(user.approvedEmail)) issues.push("Enter a valid Google email address.");
  if (user.role === "REP" && user.setupIssue !== "REP_SETUP_CONFLICT") {
    if (!rep?.displayName.trim()) issues.push("Rep display name is required for REP.");
    if (!rep?.hireDate || !isIsoCalendarDate(rep.hireDate)) issues.push("A valid hire date is required for REP.");
  }
  if (user.setupIssue === "GOOGLE_EMAIL_MISMATCH") issues.push("The signed-in verified Google account does not match the approved email.");
  else if (user.setupIssue === "GOOGLE_ACCOUNT_CONFLICT") issues.push("The Google account is already connected to another user.");
  else if (user.setupIssue === "EMAIL_RESERVATION_CONFLICT") issues.push("The approved Google email must be unique.");
  else if (user.setupIssue === "ROLE_ASSIGNMENT_CONFLICT") issues.push("Role and locked-template context are required.");
  else if (user.setupIssue === "REP_LIFECYCLE_CONFLICT" || user.setupIssue === "REP_SETUP_CONFLICT") {
    issues.push("Rep setup needs attention before access can become active.");
  }
  return issues;
}

export function toAgencySetupUserDto(user: AgencySetupUserRecord, rep?: AgencySetupRepProfileRecord, repSetupIssue?: string, templateVersion?: 1 | 2): AgencySetupUserDto {
  if (user.repParticipationRecoveryRequired) repSetupIssue = "Personal Rep setup needs an identity review before participation can be enabled. Admin access remains available.";
  const trustedRep = rep?.agencyId === user.agencyId && rep.id === user.repId ? rep : undefined;
  if (hasRepParticipation(user) && trustedRep && !isIsoCalendarDate(trustedRep.hireDate))
    repSetupIssue = "Personal Rep access is unavailable. Enter a valid hire date on Profile.";
  const repIncomplete = user.role === "REP" && (
    !user.repId || !user.mappingId || !trustedRep?.displayName.trim() || !isIsoCalendarDate(trustedRep.hireDate)
  );
  const normalizedUser: AgencySetupUserRecord = {
    ...user,
    draft: user.draft || repIncomplete,
    ...(!user.setupIssue && user.role === "REP" && user.providerUid && trustedRep?.lifecycleStatus !== "ACTIVE"
      ? { setupIssue: "REP_LIFECYCLE_CONFLICT" }
      : {}),
  };
  return {
    id: user.id,
    accessSetting: user.accessSetting,
    approvedGoogleEmail: user.approvedEmail,
    displayName: user.displayName,
    provider: {
      linked: Boolean(user.providerUid),
      status: deriveProviderStatus(normalizedUser),
      ...(user.verifiedEmail ? { verifiedEmail: user.verifiedEmail } : {}),
    },
    ...((user.role === "ADMIN" || user.role === "MANAGER") ? { repParticipation: user.repParticipation === true, ...(repSetupIssue ? { repSetupIssue } : {}) } : {}),
    ...(user.hireDate || trustedRep?.hireDate ? { hireDate: user.hireDate || trustedRep?.hireDate } : {}),
    ...(user.pronouns ? { pronouns: user.pronouns } : {}),
    ...(hasRepParticipation(user) && user.hireDate && trustedRep?.hireDate && user.hireDate !== trustedRep.hireDate
      ? { hireDateConflict: true } : {}),
    ...((user.role === "REP" || user.role === "ADMIN" || user.role === "MANAGER") && trustedRep ? {
      repProfile: {
        id: trustedRep.id,
        displayName: trustedRep.displayName,
        hireDate: trustedRep.hireDate,
        lifecycleStatus: trustedRep.lifecycleStatus,
      },
    } : {}),
    role: user.role,
    ...(templateVersion ? { templateVersion } : {}),
    setupVersion: user.setupVersion,
    state: deriveAgencySetupState(normalizedUser),
    validationIssues: validationIssuesForUser(normalizedUser, trustedRep),
  };
}

export function summarizeAgencySetupUsers(users: readonly AgencySetupUserDto[]): AgencySetupSummary {
  return users.reduce<AgencySetupSummary>((summary, user) => {
    if (user.state === "ACTIVE") summary.activeUsers += 1;
    if (user.state === "AWAITING_FIRST_SIGN_IN") summary.awaitingFirstSignIn += 1;
    if (user.state === "INACTIVE") summary.inactiveUsers += 1;
    if (user.state === "SETUP_ISSUE") summary.setupIssues += 1;
    if (hasRepParticipation(user) && user.repProfile?.lifecycleStatus === "ACTIVE") summary.activeRepProfiles += 1;
    if (hasRepParticipation(user) && (!user.repProfile || !user.repProfile.displayName || !isIsoCalendarDate(user.repProfile.hireDate) || user.repSetupIssue)) {
      summary.missingRepSetup += 1;
    }
    return summary;
  }, { activeRepProfiles: 0, activeUsers: 0, awaitingFirstSignIn: 0, inactiveUsers: 0, missingRepSetup: 0, setupIssues: 0 });
}

export function activationAuthorizationMatches(
  authorization: AgencySetupActivationAuthorization | undefined,
  expected: Omit<AgencySetupActivationAuthorization, "consumedAt">,
): boolean {
  return Boolean(authorization && !authorization.consumedAt &&
    authorization.authorizationId === expected.authorizationId &&
    authorization.agencyId === expected.agencyId && authorization.approvedEmail === expected.approvedEmail &&
    authorization.mappingId === expected.mappingId && authorization.repId === expected.repId &&
    authorization.role === expected.role && authorization.setupVersion === expected.setupVersion &&
    authorization.userId === expected.userId &&
    (expected.role === "REP" || (authorization.repParticipation === true && expected.repParticipation === true)));
}
