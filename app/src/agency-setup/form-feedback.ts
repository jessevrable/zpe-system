import { AGENCY_ROLES, type AgencySetupUser, type EditableUser, type NewUserInput } from "./types";

export type FieldErrors = Record<string, string>;
export type FieldMap = Record<string, { id: string; label: string }>;

export const EDITOR_FIELDS = {
  displayName: { id: "setup-name", label: "Name" },
  approvedGoogleEmail: { id: "setup-email", label: "Approved Google email" },
  accessSetting: { id: "setup-access", label: "Access setting" },
  role: { id: "setup-role-REP", label: "Role" },
  repParticipation: { id: "setup-rep-participation", label: "Rep participation" },
  "repProfile.displayName": { id: "setup-rep-name", label: "Rep display name" },
  "repProfile.hireDate": { id: "setup-hire-date", label: "Hire date" },
  hireDate: { id: "setup-hire-date", label: "Hire date" },
  pronouns: { id: "setup-pronouns", label: "Pronouns" },
} as const;

export const ADD_FIELDS = {
  displayName: { id: "add-name", label: "Name" },
  approvedGoogleEmail: { id: "add-email", label: "Approved Google email" },
  role: { id: "add-role", label: "Role" },
  accessSetting: { id: "add-access", label: "Access setting" },
  "repProfile.displayName": { id: "add-rep-name", label: "Rep display name" },
  "repProfile.hireDate": { id: "add-hire-date", label: "Hire date" },
  hireDate: { id: "add-hire-date", label: "Hire date" },
  pronouns: { id: "add-pronouns", label: "Pronouns" },
} as const;

export function firstInvalidId(errors: FieldErrors, fields: FieldMap): string | null {
  const field = Object.keys(fields).find((key) => Boolean(errors[key]));
  return field ? fields[field].id : null;
}

export function focusField(
  id: string | null,
  getTarget: (id: string) => Pick<HTMLElement, "focus" | "scrollIntoView"> | null,
): boolean {
  if (!id) return false;
  const target = getTarget(id);
  if (!target) return false;
  target.focus();
  target.scrollIntoView({ block: "center" });
  return true;
}

export function isSaveShortcut(event: Pick<KeyboardEvent, "key" | "ctrlKey" | "metaKey" | "altKey" | "shiftKey">): boolean {
  return event.key.toLowerCase() === "s" && (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey;
}

export function retainSelectedUser<T extends { id: string }>(matching: T[], selected: T | null): T[] {
  return selected && !matching.some((user) => user.id === selected.id)
    ? [selected, ...matching]
    : matching;
}

function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validateNewUser(input: NewUserInput): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.displayName.trim()) errors.displayName = "Name is required.";
  if (!input.approvedGoogleEmail.trim()) {
    errors.approvedGoogleEmail = "Google email is required.";
  } else if (!validateEmail(input.approvedGoogleEmail)) {
    errors.approvedGoogleEmail = "Enter a valid Google email address.";
  }
  if (!input.role || !AGENCY_ROLES.includes(input.role)) {
    errors.role = "Role and locked-template context are required.";
  }
  if (input.role === "REP" || ((input.role === "ADMIN" || input.role === "MANAGER") && input.repParticipation)) {
    if (!input.repDisplayName.trim()) {
      errors["repProfile.displayName"] = "Rep display name is required for personal production.";
    }
    if (!input.hireDate.trim()) {
      errors["repProfile.hireDate"] = "Hire date is required for personal production.";
    }
  }
  if (input.hireDate && !/^\d{4}-\d{2}-\d{2}$/.test(input.hireDate)) errors.hireDate = "Enter a valid hire date.";
  return errors;
}

export function isAccessOnlyDeactivation(input: EditableUser, saved: EditableUser | null): boolean {
  return Boolean(saved &&
    saved.accessSetting !== "INACTIVE" && input.accessSetting === "INACTIVE" &&
    input.id === saved.id && input.setupVersion === saved.setupVersion &&
    input.displayName === saved.displayName &&
    input.approvedGoogleEmail === saved.approvedGoogleEmail &&
    input.role === saved.role && input.repParticipation === saved.repParticipation &&
    input.repDisplayName === saved.repDisplayName && input.hireDate === saved.hireDate && input.pronouns === saved.pronouns);
}

export function validateEditor(input: EditableUser, saved: EditableUser | null = null): FieldErrors {
  const errors = validateNewUser(input);
  if (isAccessOnlyDeactivation(input, saved)) {
    delete errors["repProfile.displayName"];
    delete errors["repProfile.hireDate"];
    delete errors.hireDate;
  }
  return errors;
}

export function equalNewUser(left: NewUserInput, right: NewUserInput): boolean {
  return left.displayName === right.displayName &&
    left.approvedGoogleEmail === right.approvedGoogleEmail &&
    left.role === right.role && left.accessSetting === right.accessSetting &&
    left.repParticipation === right.repParticipation &&
    left.repDisplayName === right.repDisplayName && left.hireDate === right.hireDate && left.pronouns === right.pronouns;
}

// Only fields edited after a request was sent override its confirmed server result.
export function mergeConfirmedDraft(
  submitted: EditableUser,
  current: EditableUser,
  confirmed: AgencySetupUser,
): EditableUser {
  const canonical = {
    id: confirmed.id,
    setupVersion: confirmed.setupVersion,
    displayName: confirmed.displayName,
    approvedGoogleEmail: confirmed.approvedGoogleEmail,
    role: confirmed.role,
    repParticipation: (confirmed.role === "ADMIN" || confirmed.role === "MANAGER") && confirmed.repParticipation === true,
    accessSetting: confirmed.accessSetting,
    repDisplayName: confirmed.repProfile?.displayName ?? "",
    hireDate: confirmed.hireDate ?? confirmed.repProfile?.hireDate ?? "",
    pronouns: confirmed.pronouns ?? "" as const,
  };
  return {
    ...canonical,
    displayName: current.displayName !== submitted.displayName ? current.displayName : canonical.displayName,
    approvedGoogleEmail: current.approvedGoogleEmail !== submitted.approvedGoogleEmail ? current.approvedGoogleEmail : canonical.approvedGoogleEmail,
    role: current.role !== submitted.role ? current.role : canonical.role,
    repParticipation: current.repParticipation !== submitted.repParticipation ? current.repParticipation : canonical.repParticipation,
    accessSetting: current.accessSetting !== submitted.accessSetting ? current.accessSetting : canonical.accessSetting,
    repDisplayName: current.repDisplayName !== submitted.repDisplayName ? current.repDisplayName : canonical.repDisplayName,
    hireDate: current.hireDate !== submitted.hireDate ? current.hireDate : canonical.hireDate,
    pronouns: current.pronouns !== submitted.pronouns ? current.pronouns : canonical.pronouns,
  };
}

export function equalDraft(left: EditableUser | null, right: EditableUser | null): boolean {
  if (!left || !right) return left === right;
  return (
    left.id === right.id &&
    left.setupVersion === right.setupVersion &&
    left.displayName === right.displayName &&
    left.approvedGoogleEmail === right.approvedGoogleEmail &&
    left.role === right.role &&
    left.repParticipation === right.repParticipation &&
    left.accessSetting === right.accessSetting &&
    left.repDisplayName === right.repDisplayName &&
    left.hireDate === right.hireDate && left.pronouns === right.pronouns
  );
}

export function requiresEditorGuard(
  draft: EditableUser | null, saved: EditableUser | null, saveUncertain: boolean, saveConflict: boolean,
  saving = false,
): boolean {
  return Boolean((draft && saved && !equalDraft(draft, saved)) || saveUncertain || saveConflict || saving);
}

export function requiresLeaveGuard(state: {
  editorNeedsGuard: boolean;
  saving: boolean;
  addDirty: boolean;
  adding: boolean;
  addUncertain: boolean;
}): boolean {
  return Object.values(state).some(Boolean);
}

export function changedFieldCount(left: EditableUser, right: EditableUser): number {
  return [
    left.displayName !== right.displayName,
    left.approvedGoogleEmail !== right.approvedGoogleEmail,
    left.role !== right.role,
    left.repParticipation !== right.repParticipation,
    left.accessSetting !== right.accessSetting,
    left.repDisplayName !== right.repDisplayName,
    left.hireDate !== right.hireDate,
    left.pronouns !== right.pronouns,
  ].filter(Boolean).length;
}

export async function attemptSave(
  draft: EditableUser,
  save: (input: EditableUser) => Promise<AgencySetupUser>,
): Promise<{ kind: "saved"; user: AgencySetupUser } | { kind: "failed"; error: unknown }> {
  try {
    return { kind: "saved", user: await save(draft) };
  } catch (error) {
    return { kind: "failed", error };
  }
}
