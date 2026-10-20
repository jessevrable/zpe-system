import { NextResponse, type NextRequest } from "next/server";
import { createFirestoreOperationalIdentityStore } from "./firestore-identity-store";
import {
  AgencySetupError,
  createFirestoreAgencySetupService,
} from "../agency-setup/firestore-service";
import {
  createServerSession,
  getSessionFailureHttpStatus,
  getSessionCookieOptions,
  SessionVerificationError,
  ZPE_SESSION_COOKIE_NAME,
} from "./session";
import { hasTrustedMutationOrigin } from "../security/mutation-origin";
import { requireAllowedAppIdentity, verifyAdmittedServerSession } from "./admitted-session";
import { AppAdmissionError } from "./app-admission";
import { readAppWorkspaceSession } from "./app-workspace";

type SessionEndpointDependencies = {
  verifySession: typeof verifyAdmittedServerSession;
  createSession: typeof createServerSession;
  requireAdmission: typeof requireAllowedAppIdentity;
  identityStore: typeof createFirestoreOperationalIdentityStore;
  setupService: () => Pick<ReturnType<typeof createFirestoreAgencySetupService>, "resolveActor" | "bindFirstSignIn">;
};

const defaultDependencies: SessionEndpointDependencies = {
  verifySession: verifyAdmittedServerSession,
  createSession: createServerSession,
  requireAdmission: requireAllowedAppIdentity,
  identityStore: createFirestoreOperationalIdentityStore,
  setupService: createFirestoreAgencySetupService,
};

type SessionCreateBody = {
  idToken?: unknown;
} & Record<string, unknown>;

function authFailure(status: number, reason: string, authenticated = false, clearPriorSession = false) {
  const response = NextResponse.json(
    { authenticated, ok: false, reason },
    { headers: { "cache-control": "no-store" }, status },
  );
  if (clearPriorSession) {
    response.cookies.set(ZPE_SESSION_COOKIE_NAME, "", {
      ...getSessionCookieOptions(process.env.NODE_ENV === "production"), maxAge: 0,
    });
  }
  return response;
}

export function createSessionEndpoint(overrides: Partial<SessionEndpointDependencies> = {}) {
  const dependencies = { ...defaultDependencies, ...overrides };
async function GET(request: NextRequest) {
  const session = await readAppWorkspaceSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value, dependencies);
  if (!session.ok) return authFailure(session.status, session.reason, session.authenticated);
  return NextResponse.json(
    { authenticated: true, context: session.context, ok: true },
    { headers: { "cache-control": "no-store" } },
  );
}

async function POST(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) {
    return authFailure(403, "CROSS_ORIGIN_SESSION_REQUEST_BLOCKED");
  }

  let body: SessionCreateBody;

  try {
    body = (await request.json()) as SessionCreateBody;
  } catch {
    return authFailure(400, "INVALID_SESSION_REQUEST");
  }

  if (
    !body ||
    typeof body !== "object" ||
    typeof body.idToken !== "string" ||
    Object.keys(body).some((key) => key !== "idToken")
  ) {
    return authFailure(400, "INVALID_SESSION_REQUEST");
  }

  try {
    const session = await dependencies.createSession(body.idToken);
    const linkResult = await dependencies.setupService().bindFirstSignIn({
      authTimeSeconds: session.authTimeSeconds,
      emailVerified: session.emailVerified,
      providerUid: session.providerUid,
      signInProvider: session.signInProvider,
      verifiedEmail: session.verifiedEmail,
    });

    if (linkResult === "INACTIVE") {
      return authFailure(403, "INACTIVE_USER", true, true);
    }

    if (linkResult === "NOT_READY") {
      return authFailure(403, "AGENCY_SETUP_NOT_READY", true, true);
    }

    if (linkResult === "NO_PREPARED_MATCH") {
      return authFailure(403, "NO_PREPARED_USER_MATCH", true, true);
    }
    if (linkResult === "SESSION_TOO_OLD") {
      return authFailure(403, "SESSION_PREDATES_ACCOUNT_RECREATION", true, true);
    }

    await dependencies.requireAdmission(session);

    const response = NextResponse.json(
      { authenticated: true, ok: true },
      { headers: { "cache-control": "no-store" } },
    );

    response.cookies.set(
      ZPE_SESSION_COOKIE_NAME,
      session.sessionCookie,
      getSessionCookieOptions(process.env.NODE_ENV === "production"),
    );

    return response;
  } catch (error) {
    if (error instanceof AppAdmissionError) return authFailure(403, error.reason, true, true);
    if (error instanceof SessionVerificationError) {
      return authFailure(getSessionFailureHttpStatus(error.reason), error.reason);
    }


    if (error instanceof AgencySetupError) {
      return authFailure(
        error.reason === "PROVIDER_ALREADY_CONNECTED" ||
          error.reason === "FIRST_SIGN_IN_CONFLICT"
          ? 409
          : 403,
        error.reason === "PROVIDER_ALREADY_CONNECTED"
          ? "GOOGLE_ACCOUNT_ALREADY_CONNECTED"
          : "FIRST_SIGN_IN_NOT_ALLOWED",
        true,
        true,
      );
    }

    return authFailure(503, "AUTH_PROVIDER_UNAVAILABLE");
  }
}

async function DELETE(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) {
    return authFailure(403, "CROSS_ORIGIN_SESSION_REQUEST_BLOCKED");
  }

  const response = NextResponse.json(
    { authenticated: false, ok: true },
    { headers: { "cache-control": "no-store" } },
  );

  response.cookies.set(ZPE_SESSION_COOKIE_NAME, "", {
    ...getSessionCookieOptions(process.env.NODE_ENV === "production"),
    maxAge: 0,
  });

  return response;
}

  return { GET, POST, DELETE };
}
