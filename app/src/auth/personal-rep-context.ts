import type { RepId } from "../august-mvp-shell/mvp-setup/types";
import type { AuthSessionState } from "./auth-session";
import { PERSONAL_REP_CAPABILITIES } from "./rep-participation";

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

  if (!state.context || (state.context.role !== "REP" && state.context.role !== "ADMIN" && state.context.role !== "MANAGER")) {
    return { kind: "protected", reason: "NON_REP_ROLE" };
  }
  const own = state.context.role === "REP" ? state.context
    : state.context.repParticipation === true ? state.context.personalRep : undefined;
  if (!own) {
    return { kind: "protected", reason: "NON_REP_ROLE" };
  }

  const agencyId = state.context.user?.agencyId;
  const repId = own.rep?.id;
  const repDisplayName = own.rep?.displayName;
  const userId = state.context.user?.id;

  if (
    own.scope !== "OWN_REP" ||
    (state.context.role !== "REP" && (!Array.isArray(own.capabilities) || !PERSONAL_REP_CAPABILITIES.every((permission) => own.capabilities.includes(permission)))) ||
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
