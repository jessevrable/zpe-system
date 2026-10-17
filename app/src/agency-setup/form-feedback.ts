import { hasRepParticipation } from "../auth/rep-participation";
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
} as const;

export const ADD_FIELDS = {
  displayName: { id: "add-name", label: "Name" },
  approvedGoogleEmail: { id: "add-email", label: "Approved Google email" },
  role: { id: "add-role", label: "Role" },
  accessSetting: { id: "add-access", label: "Access setting" },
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
  return errors;
}

export function validateEditor(input: EditableUser): FieldErrors {
  const errors = validateNewUser(input);
  if (hasRepParticipation(input)) {
    if (!input.repDisplayName.trim()) {
      errors["repProfile.displayName"] = "Rep display name is required for personal production.";
    }
    if (!input.hireDate.trim()) {
      errors["repProfile.hireDate"] = "Hire date is required for personal production.";
    }
  }
  return errors;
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
    left.hireDate === right.hireDate
  );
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
