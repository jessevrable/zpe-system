import type { AuthSessionState } from "./auth-session";
import { isAuthenticatedPayload } from "./session-payload";

export type SessionRefreshResult =
  | { kind: "state"; state: AuthSessionState; confirmedForbidden?: true }
  | { kind: "retry" };

function protectedReason(value: unknown): string {
  if (value && typeof value === "object" && "reason" in value && typeof value.reason === "string") return value.reason;
  return "AUTH_PROVIDER_UNAVAILABLE";
}

/** A status-confirmed denial clears the old identity even if its body is unreadable. */
export async function readSessionRefreshResult(
  response: Pick<Response, "status" | "ok" | "json">,
  preserveOnTransient: boolean,
): Promise<SessionRefreshResult> {
  if (response.status === 401) return { kind: "state", state: { kind: "anonymous" } };
  if (response.status === 403) {
    const payload = await response.json().catch(() => undefined) as unknown;
    return { kind: "state", state: { kind: "protected", reason: protectedReason(payload) }, confirmedForbidden: true };
  }
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return preserveOnTransient ? { kind: "retry" } :
      { kind: "state", state: { kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" } };
  }
  if (response.ok && isAuthenticatedPayload(payload)) {
    return { kind: "state", state: { kind: "authenticated", context: payload.context } };
  }
  return preserveOnTransient ? { kind: "retry" } :
    { kind: "state", state: { kind: "protected", reason: protectedReason(payload) } };
}
