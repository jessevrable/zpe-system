import type { Auth, DecodedIdToken } from "firebase-admin/auth";

export const ZPE_SESSION_COOKIE_NAME = "zpe_session";
export const ZPE_SESSION_DURATION_MS = 5 * 24 * 60 * 60 * 1000;
const MAX_ID_TOKEN_AGE_SECONDS = 5 * 60;
const UNAUTHENTICATED_FIREBASE_AUTH_CODES = new Set([
  "auth/argument-error",
  "auth/id-token-expired",
  "auth/id-token-revoked",
  "auth/invalid-id-token",
  "auth/invalid-session-cookie",
  "auth/session-cookie-expired",
  "auth/session-cookie-revoked",
  "auth/user-disabled",
  "auth/user-not-found",
]);

export type SessionFailureReason =
  | "MISSING_SESSION"
  | "INVALID_OR_EXPIRED_SESSION"
  | "RECENT_SIGN_IN_REQUIRED"
  | "AUTH_PROVIDER_UNAVAILABLE";

export class SessionVerificationError extends Error {
  constructor(readonly reason: SessionFailureReason) {
    super(reason);
  }
}

export function getSessionFailureHttpStatus(
  reason: SessionFailureReason,
): 401 | 503 {
  return reason === "AUTH_PROVIDER_UNAVAILABLE" ? 503 : 401;
}

function normalizeSessionFailure(error: unknown): SessionVerificationError {
  if (error instanceof SessionVerificationError) {
    return error;
  }

  const code =
    typeof error === "object" && error !== null && "code" in error
      ? (error as { code?: unknown }).code
      : undefined;

  return new SessionVerificationError(
    typeof code === "string" && UNAUTHENTICATED_FIREBASE_AUTH_CODES.has(code)
      ? "INVALID_OR_EXPIRED_SESSION"
      : "AUTH_PROVIDER_UNAVAILABLE",
  );
}

export type FirebaseSessionAuth = Pick<
  Auth,
  "createSessionCookie" | "verifyIdToken" | "verifySessionCookie"
>;

export type VerifiedFirstSignInIdentity = {
  authTimeSeconds?: number;
  emailVerified: boolean;
  providerUid: string;
  signInProvider?: string;
  verifiedEmail?: string;
};

async function getDefaultSessionAuth(): Promise<FirebaseSessionAuth> {
  const { getFirebaseAdminAuth } = await import("../firebase/admin");

  return getFirebaseAdminAuth();
}

export function getSessionCookieOptions(production: boolean) {
  return {
    httpOnly: true,
    maxAge: Math.floor(ZPE_SESSION_DURATION_MS / 1000),
    path: "/",
    sameSite: "lax" as const,
    secure: production,
  };
}

function requireProviderUid(decoded: DecodedIdToken): string {
  const providerUid = decoded.uid?.trim();

  if (!providerUid) {
    throw new SessionVerificationError("INVALID_OR_EXPIRED_SESSION");
  }

  return providerUid;
}

export async function createServerSession(
  idToken: string,
  auth?: FirebaseSessionAuth,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<VerifiedFirstSignInIdentity & { sessionCookie: string }> {
  if (!idToken.trim()) {
    throw new SessionVerificationError("INVALID_OR_EXPIRED_SESSION");
  }

  try {
    const sessionAuth = auth ?? (await getDefaultSessionAuth());
    const decoded = await sessionAuth.verifyIdToken(idToken, true);
    const providerUid = requireProviderUid(decoded);

    if (
      typeof decoded.auth_time !== "number" ||
      nowSeconds - decoded.auth_time > MAX_ID_TOKEN_AGE_SECONDS
    ) {
      throw new SessionVerificationError("RECENT_SIGN_IN_REQUIRED");
    }

    const sessionCookie = await sessionAuth.createSessionCookie(idToken, {
      expiresIn: ZPE_SESSION_DURATION_MS,
    });

    const verifiedEmail =
      typeof decoded.email === "string" && decoded.email.trim()
        ? decoded.email.trim()
        : undefined;
    const signInProvider =
      typeof decoded.firebase?.sign_in_provider === "string"
        ? decoded.firebase.sign_in_provider
        : undefined;

    return {
      authTimeSeconds: decoded.auth_time,
      emailVerified: decoded.email_verified === true,
      providerUid,
      sessionCookie,
      ...(signInProvider ? { signInProvider } : {}),
      ...(verifiedEmail ? { verifiedEmail } : {}),
    };
  } catch (error) {
    throw normalizeSessionFailure(error);
  }
}

export async function verifyServerSessionCookie(
  sessionCookie: string | undefined,
  auth?: FirebaseSessionAuth,
): Promise<{ providerUid: string }> {
  const identity = await verifyServerSessionIdentity(sessionCookie, auth);
  return { providerUid: identity.providerUid };
}

export async function verifyServerSessionIdentity(
  sessionCookie: string | undefined,
  auth?: FirebaseSessionAuth,
): Promise<VerifiedFirstSignInIdentity> {
  if (!sessionCookie?.trim()) {
    throw new SessionVerificationError("MISSING_SESSION");
  }

  try {
    const sessionAuth = auth ?? (await getDefaultSessionAuth());
    const decoded = await sessionAuth.verifySessionCookie(sessionCookie, true);

    return {
      providerUid: requireProviderUid(decoded),
      ...(Number.isInteger(decoded.auth_time) && decoded.auth_time > 0
        ? { authTimeSeconds: decoded.auth_time }
        : {}),
      emailVerified: decoded.email_verified === true,
      ...(typeof decoded.email === "string" ? { verifiedEmail: decoded.email } : {}),
      ...(typeof decoded.firebase?.sign_in_provider === "string"
        ? { signInProvider: decoded.firebase.sign_in_provider }
        : {}),
    };
  } catch (error) {
    throw normalizeSessionFailure(error);
  }
}
