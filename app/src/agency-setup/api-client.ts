import type {
  AgencySetupPayload,
  AgencySetupUser,
  CreateUserInput,
  EditableUser,
  SaveUserInput,
} from "./types";
import { hasRepParticipation } from "../auth/rep-participation";
import { isAccessOnlyDeactivation } from "./form-feedback";
import type { PersonGoalsSaveInput } from "../server/agency-setup/domain";
import type { PersonGoalsSaveState } from "../server/agency-setup/person-goals-save";

export type PersonSaveResult = { user: AgencySetupUser; personGoals?: PersonGoalsSaveState; saveSuperseded?: boolean };

const AGENCY_SETUP_ENDPOINT = "/api/agency-setup";

export class AgencySetupApiError extends Error {
  readonly fieldErrors?: Record<string, string>;
  readonly reason?: string;
  readonly status: number;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string>,
    reason?: string,
  ) {
    super(message);
    this.name = "AgencySetupApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.reason = reason;
  }
}

type ErrorEnvelope = {
  reason?: string;
  fieldErrors?: Record<string, string>;
};

const ERROR_MESSAGES: Record<string, string> = {
  SIGN_IN_REQUIRED: "Sign in with an active Admin account to continue.",
  ADMIN_ACCESS_REQUIRED: "Agency Setup requires an active Admin account.",
  USER_NOT_FOUND: "This user is no longer available.",
  CHECK_REQUIRED_FIELDS: "Check the highlighted fields and try again.",
  INVALID_CREATE_REQUEST: "Check the required fields and try again.",
  INVALID_SAVE_REQUEST: "Check the required fields and try again.",
  INVALID_TEMPLATE_UPGRADE_REQUEST: "Review the Admin template upgrade and try again.",
  TEMPLATE_UPGRADE_RETRY_CONFLICT: "This upgrade attempt changed. Reload People before trying again.",
  EMAIL_ALREADY_ASSIGNED: "This Google email is already assigned to another user.",
  CREATE_RETRY_CONFLICT: "This create attempt changed. Review the form and try again.",
  CREATE_ALREADY_REMOVED: "This create attempt belongs to a user who was later removed. Start a new setup after reviewing the current People list.",
  SAVE_RETRY_CONFLICT: "This save attempt changed. Review the latest saved values before trying again.",
  SAVE_ALREADY_REMOVED: "This user was removed after the save attempt. Review the latest People list.",
  SETUP_CHANGED_RELOAD_REQUIRED: "This user changed after you opened it. Reload Agency Setup before saving.",
  LAST_ACTIVE_ADMIN_REQUIRED: "The last active linked Admin cannot be deactivated or reassigned.",
  LINKED_EMAIL_LOCKED: "A linked Google email cannot be replaced.",
  GOOGLE_CONNECTION_CONFLICT: "This Google account is already connected to another user.",
  REP_SETUP_NEEDS_ATTENTION: "Rep setup needs attention before access can become active.",
  SETUP_NEEDS_ATTENTION: "Setup needs attention before access can become active.",
  REQUEST_NOT_ALLOWED: "This request could not be completed.",
  AGENCY_SETUP_UNAVAILABLE: "Agency Setup is temporarily unavailable. Try again.",
  GOALS_INVALID: "Review the position and Allstate Items goal.",
  GOALS_CHANGED: "Goals changed elsewhere. Review the latest goals before saving.",
  GOALS_MONTH_CHANGED: "The agency month changed. Review the goal timing before saving.",
  GOALS_REP_INELIGIBLE: "Keep Rep participation and access enabled to save these goals, or discard the goal changes.",
};

async function readJson(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return null;
  }
  return response.json();
}

async function request<T>(init?: RequestInit, endpoint = AGENCY_SETUP_ENDPOINT): Promise<T> {
  const response = await fetch(endpoint, {
    ...init,
    cache: "no-store",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const body = await readJson(response);
  if (!response.ok) {
    const envelope = body && typeof body === "object" ? (body as ErrorEnvelope) : {};
    throw new AgencySetupApiError(
      (envelope.reason && ERROR_MESSAGES[envelope.reason]) ??
        "Agency Setup could not complete the request.",
      response.status,
      envelope.fieldErrors,
      envelope.reason,
    );
  }
  return body as T;
}

function unwrapUser(body: unknown): AgencySetupUser {
  if (!body || typeof body !== "object" || !("user" in body)) {
    throw new AgencySetupApiError("Agency Setup returned an invalid user response.", 500);
  }
  return (body as { user: AgencySetupUser }).user;
}

export async function loadAgencySetup(signal?: AbortSignal): Promise<AgencySetupPayload> {
  const body = await request<AgencySetupPayload & { ok: true }>({ signal });
  return body;
}

export async function createAgencyUser(input: CreateUserInput): Promise<AgencySetupUser> {
  const body = await request<unknown>({
    method: "POST",
    body: JSON.stringify({
      displayName: input.displayName,
      hireDate: input.hireDate,
      pronouns: input.pronouns || null,
      approvedGoogleEmail: input.approvedGoogleEmail,
      role: input.role,
      accessSetting: input.accessSetting,
      requestId: input.requestId,
      ...((input.role === "ADMIN" || input.role === "MANAGER") ? { repParticipation: input.repParticipation } : {}),
      ...((input.role === "REP" || ((input.role === "ADMIN" || input.role === "MANAGER") && input.repParticipation))
        ? { repProfile: { displayName: input.repDisplayName, hireDate: input.hireDate } }
        : {}),
    }),
  });
  return unwrapUser(body);
}

export async function saveAgencyUser(input: SaveUserInput, saved: EditableUser | null = null, requestId: string = crypto.randomUUID(), reconcileHireDate = false): Promise<AgencySetupUser> {
  return (await saveUserRequest(input, saved, requestId, reconcileHireDate)).user;
}
export async function saveAgencyPerson(input: SaveUserInput, saved: EditableUser, requestId: string,
  reconcileHireDate: boolean, personGoals?: PersonGoalsSaveInput): Promise<PersonSaveResult> {
  return saveUserRequest(input, saved, requestId, reconcileHireDate, { saveMode: "PERSON_DIALOG", ...(personGoals ? { personGoals } : {}) });
}
async function saveUserRequest(input: SaveUserInput, saved: EditableUser | null, requestId: string,
  reconcileHireDate: boolean, extra: object = {}): Promise<PersonSaveResult> {
  const body = await request<unknown>({
    method: "PATCH",
    body: JSON.stringify({
      ...extra,
      userId: input.id,
      setupVersion: input.setupVersion,
      requestId,
      displayName: input.displayName,
      ...(!isAccessOnlyDeactivation(input, saved) ? {
        hireDate: input.hireDate, pronouns: input.pronouns || null,
        ...(reconcileHireDate ? { reconcileHireDate: true } : {}),
      } : {}),
      approvedGoogleEmail: input.approvedGoogleEmail,
      role: input.role,
      repParticipation: (input.role === "ADMIN" || input.role === "MANAGER") && input.repParticipation,
      accessSetting: input.accessSetting,
      repProfile:
        hasRepParticipation(input) && !isAccessOnlyDeactivation(input, saved)
          ? {
              displayName: input.repDisplayName,
              hireDate: input.hireDate,
            }
          : undefined,
    }),
  });
  return { ...(body as PersonSaveResult), user: unwrapUser(body) };
}
