import { NextResponse, type NextRequest } from "next/server";
import { createFirestoreOperationalIdentityStore } from "../../../../server/auth/firestore-identity-store";
import {
  REP_CAPABILITIES,
  resolveOperationalIdentity,
} from "../../../../server/auth/operational-identity";
import {
  createServerSession,
  getSessionFailureHttpStatus,
  getSessionCookieOptions,
  SessionVerificationError,
  verifyServerSessionCookie,
  ZPE_SESSION_COOKIE_NAME,
} from "../../../../server/auth/session";

export const runtime = "nodejs";

type SessionCreateBody = {
  idToken?: unknown;
} & Record<string, unknown>;

function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");

  return !origin || origin === request.nextUrl.origin;
}

function authFailure(status: number, reason: string, authenticated = false) {
  return NextResponse.json(
    { authenticated, ok: false, reason },
    { headers: { "cache-control": "no-store" }, status },
  );
}

export async function GET(request: NextRequest) {
  try {
    const session = await verifyServerSessionCookie(
      request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value,
    );
    const resolution = await resolveOperationalIdentity({
      providerUid: session.providerUid,
      requiredCapabilities: REP_CAPABILITIES,
      store: createFirestoreOperationalIdentityStore(),
    });

    if (!resolution.ok) {
      return authFailure(403, resolution.reason, true);
    }

    return NextResponse.json(
      {
        authenticated: true,
        context: {
          rep: {
            displayName: resolution.context.rep.displayName,
            id: resolution.context.rep.id,
          },
          role: resolution.context.role,
          scope: resolution.context.scope,
          user: {
            displayName: resolution.context.user.displayName,
          },
        },
        ok: true,
      },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof SessionVerificationError) {
      return authFailure(getSessionFailureHttpStatus(error.reason), error.reason);
    }

    return authFailure(503, "AUTH_PROVIDER_UNAVAILABLE");
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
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
    const session = await createServerSession(body.idToken);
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
    if (error instanceof SessionVerificationError) {
      return authFailure(getSessionFailureHttpStatus(error.reason), error.reason);
    }

    return authFailure(503, "AUTH_PROVIDER_UNAVAILABLE");
  }
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) {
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
