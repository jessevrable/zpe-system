import type {
  AgencySetupPayload,
  AgencySetupUser,
  NewUserInput,
  SaveUserInput,
} from "./types";
import { hasRepParticipation } from "../auth/rep-participation";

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
  EMAIL_ALREADY_ASSIGNED: "This Google email is already assigned to another user.",
  SETUP_CHANGED_RELOAD_REQUIRED: "This user changed after you opened it. Reload Agency Setup before saving.",
  LAST_ACTIVE_ADMIN_REQUIRED: "The last active linked Admin cannot be deactivated or reassigned.",
  LINKED_EMAIL_LOCKED: "A linked Google email cannot be replaced.",
  GOOGLE_CONNECTION_CONFLICT: "This Google account is already connected to another user.",
  REP_SETUP_NEEDS_ATTENTION: "Rep setup needs attention before access can become active.",
  SETUP_NEEDS_ATTENTION: "Setup needs attention before access can become active.",
  REQUEST_NOT_ALLOWED: "This request could not be completed.",
  AGENCY_SETUP_UNAVAILABLE: "Agency Setup is temporarily unavailable. Try again.",
};

async function readJson(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return null;
  }
  return response.json();
}

async function request<T>(init?: RequestInit): Promise<T> {
  const response = await fetch(AGENCY_SETUP_ENDPOINT, {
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

export async function createAgencyUser(input: NewUserInput): Promise<AgencySetupUser> {
  const body = await request<unknown>({
    method: "POST",
    body: JSON.stringify(input),
  });
  return unwrapUser(body);
}

export async function saveAgencyUser(input: SaveUserInput): Promise<AgencySetupUser> {
  const body = await request<unknown>({
    method: "PATCH",
    body: JSON.stringify({
      userId: input.id,
      setupVersion: input.setupVersion,
      displayName: input.displayName,
      approvedGoogleEmail: input.approvedGoogleEmail,
      role: input.role,
      repParticipation: input.role === "ADMIN" && input.repParticipation,
      accessSetting: input.accessSetting,
      repProfile:
        hasRepParticipation(input)
          ? {
              displayName: input.repDisplayName,
              hireDate: input.hireDate,
            }
          : undefined,
    }),
  });
  return unwrapUser(body);
}
