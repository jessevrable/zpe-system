import { NextResponse, type NextRequest } from "next/server";
import {
  AgencySetupDeletionError,
  createFirestoreAgencySetupDeletionService,
  type AgencySetupDeleteInput,
} from "../../../../server/agency-setup/deletion-service";
import {
  AgencySetupError,
  createFirestoreAgencySetupService,
} from "../../../../server/agency-setup/firestore-service";
import { verifyAdmittedServerSession } from "../../../../server/auth/admitted-session";
import { AppAdmissionError } from "../../../../server/auth/app-admission";
import {
  getSessionFailureHttpStatus,
  SessionVerificationError,
  ZPE_SESSION_COOKIE_NAME,
} from "../../../../server/auth/session";
import { hasTrustedMutationOrigin } from "../../../../server/security/mutation-origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function response(payload: object, status = 200) {
  return NextResponse.json(payload, { status, headers: { "cache-control": "no-store" } });
}

function failure(status: number, reason: string, blockingReasons?: readonly string[]) {
  return response({ ok: false, reason, ...(blockingReasons ? { blockingReasons } : {}) }, status);
}

function mappedError(error: unknown) {
  if (error instanceof AppAdmissionError) return failure(403, error.reason);
  if (error instanceof SessionVerificationError) {
    return failure(getSessionFailureHttpStatus(error.reason), "SIGN_IN_REQUIRED");
  }
  if (error instanceof AgencySetupError && error.reason === "FORBIDDEN") return failure(403, "ADMIN_ACCESS_REQUIRED");
  if (error instanceof AgencySetupDeletionError) {
    if (error.reason === "FORBIDDEN") return failure(403, "ADMIN_ACCESS_REQUIRED");
    if (error.reason === "NOT_FOUND") return failure(404, "USER_NOT_FOUND");
    if (error.reason === "PREVIEW_INVALID") return failure(400, "DELETE_PREVIEW_INVALID");
    if (error.reason === "PREVIEW_STALE") return failure(409, "DELETE_PREVIEW_STALE");
    if (error.reason === "DELETE_BLOCKED") return failure(409, "DELETE_BLOCKED", error.blockers);
  }
  return failure(503, "DELETE_PROOF_UNAVAILABLE");
}

async function authenticatedContext(request: NextRequest) {
  const sessionCookie = request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value;
  const session = await verifyAdmittedServerSession(sessionCookie);
  const service = createFirestoreAgencySetupService();
  const resolvedActor = await service.resolveActor(session.providerUid);
  return {
    actor: { ...resolvedActor, authTimeSeconds: session.authTimeSeconds },
    deletion: createFirestoreAgencySetupDeletionService(),
    sessionCookie: sessionCookie!,
  };
}

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  if (!userId || !userId.trim()) return failure(400, "USER_ID_REQUIRED");
  try {
    const { actor, deletion, sessionCookie } = await authenticatedContext(request);
    const preview = await deletion.preview(actor, userId, sessionCookie);
    return response({ ok: true, preview });
  } catch (error) { return mappedError(error); }
}

export async function DELETE(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) return failure(403, "REQUEST_NOT_ALLOWED");
  let body: unknown;
  try { body = await request.json(); }
  catch { return failure(400, "INVALID_DELETE_REQUEST"); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return failure(400, "INVALID_DELETE_REQUEST");
  const candidate = body as Record<string, unknown>;
  const allowed = ["userId", "setupVersion", "previewRef", "confirmUserId", "confirmation"];
  if (Object.keys(candidate).some((key) => !allowed.includes(key)) ||
    typeof candidate.userId !== "string" || !candidate.userId.trim() ||
    !Number.isInteger(candidate.setupVersion) ||
    typeof candidate.previewRef !== "string" || !candidate.previewRef ||
    typeof candidate.confirmUserId !== "string" ||
    candidate.confirmation !== "DELETE") return failure(400, "INVALID_DELETE_REQUEST");
  try {
    const { actor, deletion, sessionCookie } = await authenticatedContext(request);
    const result = await deletion.delete(actor, candidate as AgencySetupDeleteInput, sessionCookie);
    return response({ ok: true, ...result });
  } catch (error) { return mappedError(error); }
}
