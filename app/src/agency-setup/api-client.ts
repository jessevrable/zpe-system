import type {
  AgencySetupPayload,
  AgencySetupUser,
  CreateUserInput,
  EditableUser,
  SaveUserInput,
} from "./types";
import { hasRepParticipation } from "../auth/rep-participation";
import { isAccessOnlyDeactivation } from "./form-feedback";

const AGENCY_SETUP_ENDPOINT = "/api/agency-setup";
const DELETION_ENDPOINT = `${AGENCY_SETUP_ENDPOINT}/deletion`;

export type AgencySetupDeletionPreview = {
  userId: string;
  displayName: string;
  setupVersion: number;
  eligible: boolean;
  blockingReasons: string[];
  effects: string[];
  previewRef?: string;
};

export type AgencySetupDeleteInput = {
  userId: string;
  setupVersion: number;
  previewRef: string;
  confirmUserId: string;
  confirmation: "DELETE";
};

export class AgencySetupApiError extends Error {
  readonly fieldErrors?: Record<string, string>;
  readonly blockingReasons?: string[];
  readonly reason?: string;
  readonly status: number;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string>,
    reason?: string,
    blockingReasons?: string[],
  ) {
    super(message);
    this.name = "AgencySetupApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.reason = reason;
    this.blockingReasons = blockingReasons;
  }
}

type ErrorEnvelope = {
  reason?: string;
  fieldErrors?: Record<string, string>;
  blockingReasons?: string[];
};

const ERROR_MESSAGES: Record<string, string> = {
  SIGN_IN_REQUIRED: "Sign in with an active Admin account to continue.",
  ADMIN_ACCESS_REQUIRED: "Agency Setup requires an active Admin account.",
  USER_NOT_FOUND: "This user is no longer available.",
  CHECK_REQUIRED_FIELDS: "Check the highlighted fields and try again.",
  INVALID_CREATE_REQUEST: "Check the required fields and try again.",
  INVALID_SAVE_REQUEST: "Check the required fields and try again.",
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
  DELETE_BLOCKED: "This user cannot be deleted while the listed safeguards apply.",
  DELETE_PREVIEW_STALE: "The deletion preview is out of date. Review a fresh preview.",
  DELETE_PREVIEW_INVALID: "The deletion preview expired or is no longer valid. Review a fresh preview.",
  DELETE_PROOF_UNAVAILABLE: "Deletion could not be confirmed right now. Retry the same request.",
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
      envelope.blockingReasons,
    );
  }
  return body as T;
}

export async function loadDeletionPreview(userId: string): Promise<AgencySetupDeletionPreview> {
  const body = await request<{ ok: true; preview: AgencySetupDeletionPreview }>(undefined,
    `${DELETION_ENDPOINT}?userId=${encodeURIComponent(userId)}`);
  return body.preview;
}

export async function deleteAgencyUser(input: AgencySetupDeleteInput): Promise<{ deletedUserId: string; replayed: boolean }> {
  const body = await request<{ ok: true; deletedUserId: string; replayed: boolean }>({
    method: "DELETE",
    body: JSON.stringify(input),
  }, DELETION_ENDPOINT);
  return { deletedUserId: body.deletedUserId, replayed: body.replayed };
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
      approvedGoogleEmail: input.approvedGoogleEmail,
      role: input.role,
      accessSetting: input.accessSetting,
      requestId: input.requestId,
      ...(input.role === "ADMIN" ? { repParticipation: input.repParticipation } : {}),
      ...((input.role === "REP" || (input.role === "ADMIN" && input.repParticipation))
        ? { repProfile: { displayName: input.repDisplayName, hireDate: input.hireDate } }
        : {}),
    }),
  });
  return unwrapUser(body);
}

export async function saveAgencyUser(input: SaveUserInput, saved: EditableUser | null = null, requestId: string = crypto.randomUUID()): Promise<AgencySetupUser> {
  const body = await request<unknown>({
    method: "PATCH",
    body: JSON.stringify({
      userId: input.id,
      setupVersion: input.setupVersion,
      requestId,
      displayName: input.displayName,
      approvedGoogleEmail: input.approvedGoogleEmail,
      role: input.role,
      repParticipation: input.role === "ADMIN" && input.repParticipation,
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
  return unwrapUser(body);
}
