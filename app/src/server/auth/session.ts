import type { Auth, DecodedIdToken } from "firebase-admin/auth";

export const ZPE_SESSION_COOKIE_NAME = "zpe_session";
export const ZPE_SESSION_DURATION_MS = 5 * 24 * 60 * 60 * 1000;
const MAX_ID_TOKEN_AGE_SECONDS = 5 * 60;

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

export type FirebaseSessionAuth = Pick<
  Auth,
  "createSessionCookie" | "verifyIdToken" | "verifySessionCookie"
>;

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
): Promise<{ providerUid: string; sessionCookie: string }> {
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

    return { providerUid, sessionCookie };
  } catch (error) {
    if (error instanceof SessionVerificationError) {
      throw error;
    }

    throw new SessionVerificationError("INVALID_OR_EXPIRED_SESSION");
  }
}

export async function verifyServerSessionCookie(
  sessionCookie: string | undefined,
  auth?: FirebaseSessionAuth,
): Promise<{ providerUid: string }> {
  if (!sessionCookie?.trim()) {
    throw new SessionVerificationError("MISSING_SESSION");
  }

  try {
    const sessionAuth = auth ?? (await getDefaultSessionAuth());
    const decoded = await sessionAuth.verifySessionCookie(sessionCookie, true);

    return { providerUid: requireProviderUid(decoded) };
  } catch (error) {
    if (error instanceof SessionVerificationError) {
      throw error;
    }

    throw new SessionVerificationError("INVALID_OR_EXPIRED_SESSION");
  }
}
