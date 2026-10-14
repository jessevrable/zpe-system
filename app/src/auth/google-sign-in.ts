export type AuthSignInFailureStage = "INITIALIZE" | "POPUP" | "TOKEN" | "SESSION";

export type AuthSignInFailureCode =
  | "POPUP_BLOCKED"
  | "POPUP_CLOSED"
  | "POPUP_CANCELLED"
  | "WEB_STORAGE_UNSUPPORTED"
  | "UNAUTHORIZED_DOMAIN"
  | "NETWORK_REQUEST_FAILED"
  | "TOKEN_REFRESH_FAILED"
  | "SESSION_REJECTED"
  | "SESSION_UNAVAILABLE"
  | "CLIENT_CONFIG_UNAVAILABLE"
  | "CLIENT_INITIALIZATION_FAILED"
  | "UNKNOWN";

export type AuthSignInFailure = {
  code: AuthSignInFailureCode;
  stage: AuthSignInFailureStage;
};

export type GoogleSignInResult =
  | { kind: "success" }
  | { kind: "operational-denied"; reason?: string }
  | { failure: AuthSignInFailure; kind: "client-failure" };

type SessionExchangeResult = {
  authenticated: boolean;
  ok: boolean;
  status: number;
  reason?: string;
};

type GoogleSignInDependencies<Credential> = {
  createSession: (idToken: string) => Promise<SessionExchangeResult>;
  getIdToken: (credential: Credential) => Promise<string>;
  openPopup: () => Promise<Credential>;
};

const popupFailureCodes: Readonly<Record<string, AuthSignInFailureCode>> = {
  "auth/cancelled-popup-request": "POPUP_CANCELLED",
  "auth/network-request-failed": "NETWORK_REQUEST_FAILED",
  "auth/operation-not-supported-in-this-environment": "WEB_STORAGE_UNSUPPORTED",
  "auth/popup-blocked": "POPUP_BLOCKED",
  "auth/popup-closed-by-user": "POPUP_CLOSED",
  "auth/unauthorized-domain": "UNAUTHORIZED_DOMAIN",
  "auth/web-storage-unsupported": "WEB_STORAGE_UNSUPPORTED",
};

const tokenFailureCodes: Readonly<Record<string, AuthSignInFailureCode>> = {
  "auth/network-request-failed": "NETWORK_REQUEST_FAILED",
  "auth/too-many-requests": "TOKEN_REFRESH_FAILED",
  "auth/user-disabled": "TOKEN_REFRESH_FAILED",
  "auth/user-token-expired": "TOKEN_REFRESH_FAILED",
};

function readFirebaseErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") {
    return undefined;
  }

  try {
    const code = (error as { code?: unknown }).code;
    return typeof code === "string" ? code : undefined;
  } catch {
    return undefined;
  }
}

export function sanitizeFirebaseAuthFailure(
  error: unknown,
  stage: "POPUP" | "TOKEN",
): AuthSignInFailure {
  const code = readFirebaseErrorCode(error);
  const allowlist = stage === "POPUP" ? popupFailureCodes : tokenFailureCodes;

  return {
    code: (code && allowlist[code]) || "UNKNOWN",
    stage,
  };
}

export async function runGooglePopupSignIn<Credential>(
  dependencies: GoogleSignInDependencies<Credential>,
): Promise<GoogleSignInResult> {
  let credential: Credential;

  try {
    // Keep popup creation in the synchronous portion of the user-tap call stack.
    credential = await dependencies.openPopup();
  } catch (error) {
    return {
      failure: sanitizeFirebaseAuthFailure(error, "POPUP"),
      kind: "client-failure",
    };
  }

  let idToken: string;

  try {
    idToken = await dependencies.getIdToken(credential);
  } catch (error) {
    return {
      failure: sanitizeFirebaseAuthFailure(error, "TOKEN"),
      kind: "client-failure",
    };
  }

  let response: SessionExchangeResult;

  try {
    response = await dependencies.createSession(idToken);
  } catch {
    return {
      failure: { code: "SESSION_UNAVAILABLE", stage: "SESSION" },
      kind: "client-failure",
    };
  }

  if (response.ok) {
    return { kind: "success" };
  }

  if ((response.status === 403 || response.status === 409) && response.authenticated) {
    return { kind: "operational-denied", ...(response.reason ? { reason: safeSessionDenialReason(response.reason) } : {}) };
  }

  return {
    failure: {
      code:
        response.status === 401 || response.status === 403
          ? "SESSION_REJECTED"
          : "SESSION_UNAVAILABLE",
      stage: "SESSION",
    },
    kind: "client-failure",
  };
}

export function safeSessionDenialReason(value: unknown): string {
  return typeof value === "string" && [
    "ACCOUNT_NOT_ALLOWED", "APPROVED_EMAIL_MISMATCH", "USER_SETUP_NOT_READY",
    "INACTIVE_USER", "AGENCY_SETUP_NOT_READY", "NO_PREPARED_USER_MATCH",
    "GOOGLE_ACCOUNT_ALREADY_CONNECTED", "FIRST_SIGN_IN_NOT_ALLOWED",
  ].includes(value) ? value : "ACCOUNT_NOT_ALLOWED";
}
