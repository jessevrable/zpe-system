import type { RepId } from "../august-mvp-shell/mvp-setup/types";
import type { AuthSessionState } from "./auth-session";

export type AuthenticatedPersonalRepContext = {
  agencyId: string;
  rep: {
    id: RepId;
    displayName: string;
  };
  userId: string;
};

export type PersonalRepContextResult =
  | {
      kind: "resolved";
      context: AuthenticatedPersonalRepContext;
    }
  | {
      kind: "protected";
      reason:
        | "SESSION_LOADING"
        | "ANONYMOUS"
        | "CLIENT_SIGN_IN_FAILED"
        | "SESSION_PROTECTED"
        | "NON_REP_ROLE"
        | "INVALID_REP_CONTEXT";
    };

export function resolveAuthenticatedPersonalRepContext(
  state: AuthSessionState,
): PersonalRepContextResult {
  if (state.kind === "loading") {
    return { kind: "protected", reason: "SESSION_LOADING" };
  }

  if (state.kind === "anonymous") {
    return { kind: "protected", reason: "ANONYMOUS" };
  }

  if (state.kind === "sign-in-failed") {
    return { kind: "protected", reason: "CLIENT_SIGN_IN_FAILED" };
  }

  if (state.kind === "protected") {
    return { kind: "protected", reason: "SESSION_PROTECTED" };
  }

  if (state.context?.role !== "REP") {
    return { kind: "protected", reason: "NON_REP_ROLE" };
  }

  const agencyId = state.context.user?.agencyId;
  const repId = state.context.rep?.id;
  const repDisplayName = state.context.rep?.displayName;
  const userId = state.context.user?.id;

  if (
    state.context.scope !== "OWN_REP" ||
    typeof agencyId !== "string" || agencyId.trim().length === 0 ||
    typeof repId !== "string" || repId.trim().length === 0 ||
    typeof repDisplayName !== "string" || repDisplayName.trim().length === 0 ||
    typeof userId !== "string" || userId.trim().length === 0
  ) {
    return { kind: "protected", reason: "INVALID_REP_CONTEXT" };
  }

  return {
    kind: "resolved",
    context: {
      agencyId,
      rep: {
        // Preserve the server-resolved identity exactly; this projection grants no authority.
        id: repId,
        displayName: repDisplayName.trim(),
      },
      userId,
    },
  };
}
