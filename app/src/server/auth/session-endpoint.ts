import { NextResponse, type NextRequest } from "next/server";
import { createFirestoreOperationalIdentityStore } from "./firestore-identity-store";
import {
  REP_CAPABILITIES,
  resolveOperationalIdentity,
} from "./operational-identity";
import {
  AgencySetupError,
  createFirestoreAgencySetupService,
} from "../agency-setup/firestore-service";
import { LOCKED_ROLE_TEMPLATES } from "../agency-setup/domain";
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
  try {
    const session = await dependencies.verifySession(
      request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value,
    );
    const store = dependencies.identityStore();
    if (session.user.role === "ADMIN") {
      const actor = await dependencies.setupService().resolveActor(
        session.providerUid,
      );

      return NextResponse.json(
        {
          authenticated: true,
          context: {
            capabilities: LOCKED_ROLE_TEMPLATES.ADMIN.permissions,
            role: "ADMIN",
            scope: "AGENCY",
            user: {
              agencyId: actor.agencyId,
              displayName: session.user.displayName,
              email: session.email,
              id: actor.userId,
            },
          },
          ok: true,
        },
        { headers: { "cache-control": "no-store" } },
      );
    }

    if (session.user.role !== "REP") {
      return authFailure(403, "ROLE_SURFACE_UNAVAILABLE", true);
    }

    const resolution = await resolveOperationalIdentity({
      providerUid: session.providerUid,
      requiredCapabilities: REP_CAPABILITIES,
      store,
    });

    if (!resolution.ok) {
      return authFailure(403, resolution.reason, true);
    }

    return NextResponse.json(
      {
        authenticated: true,
        context: {
          capabilities: resolution.context.capabilities,
          rep: {
            displayName: resolution.context.rep.displayName,
            id: resolution.context.rep.id,
          },
          role: resolution.context.role,
          scope: resolution.context.scope,
          user: {
            agencyId: resolution.context.user.agencyId,
            displayName: resolution.context.user.displayName,
            email: session.email,
            id: resolution.context.user.id,
          },
        },
        ok: true,
      },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof AppAdmissionError) return authFailure(403, error.reason, true);
    if (error instanceof SessionVerificationError) {
      return authFailure(getSessionFailureHttpStatus(error.reason), error.reason);
    }

    if (error instanceof AgencySetupError && error.reason === "FORBIDDEN") {
      return authFailure(403, "ADMIN_ACCESS_REQUIRED", true);
    }

    return authFailure(503, "AUTH_PROVIDER_UNAVAILABLE");
  }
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
