import { NextResponse, type NextRequest } from "next/server";
import { verifyAdmittedServerSession } from "../../../../server/auth/admitted-session";
import { AppAdmissionError } from "../../../../server/auth/app-admission";
import { getSessionFailureHttpStatus, SessionVerificationError, ZPE_SESSION_COOKIE_NAME } from "../../../../server/auth/session";
import { AgencySetupError } from "../../../../server/agency-setup/firestore-service";
import { hasTrustedMutationOrigin } from "../../../../server/security/mutation-origin";
import { readWorkingCalendar, writeWorkingCalendar, writeWorkingCalendarBatch } from "../../../../server/working-calendar/service";
import { WorkingCalendarError, validCalendarId } from "../../../../server/working-calendar/domain";
import type { WorkingCalendarActor } from "../../../../server/working-calendar/authority";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const response = (body: object, status = 200) => NextResponse.json(body, {
  status, headers: { "cache-control": "no-store" },
});
async function actor(request: NextRequest): Promise<WorkingCalendarActor> {
  const session = await verifyAdmittedServerSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value);
  if (session.user.role !== "REP" && session.user.role !== "ADMIN" && session.user.role !== "MANAGER")
    throw new WorkingCalendarError("FORBIDDEN");
  return { userId: session.user.id, providerUid: session.providerUid, agencyId: session.user.agencyId,
    approvedEmail: session.email, role: session.user.role, authTimeSeconds: session.authTimeSeconds };
}
function failure(error: unknown) {
  if (error instanceof SessionVerificationError) return response({ ok: false, reason: error.reason,
    message: "Sign in to load working dates." }, getSessionFailureHttpStatus(error.reason));
  if (error instanceof AppAdmissionError || error instanceof AgencySetupError ||
    (error instanceof WorkingCalendarError && error.reason === "FORBIDDEN"))
    return response({ ok: false, reason: "FORBIDDEN", message: "Working-date access could not be confirmed." }, 403);
  if (error instanceof WorkingCalendarError) return response({ ok: false, reason: error.reason,
    message: error.reason === "CONFLICT" ? "Working dates changed. Refresh and review before retrying." :
      error.reason === "INVALID" ? "This working-date request is not allowed." : "Working dates are unavailable. Keep your edits and retry." }, error.status);
  return response({ ok: false, reason: "UNAVAILABLE", message: "Working dates are unavailable. Keep your edits and retry." }, 503);
}
export async function GET(request: NextRequest) {
  try {
    const context = await actor(request);
    const query = request.nextUrl.searchParams;
    const monthKey = query.get("monthKey");
    const repId = query.get("repId");
    if (!monthKey || query.getAll("monthKey").length !== 1 ||
      (repId !== null && (!validCalendarId(repId) || query.getAll("repId").length !== 1)) ||
      [...query.keys()].some((key) => key !== "monthKey" && key !== "repId")) throw new WorkingCalendarError("INVALID");
    return response({ ok: true, snapshot: await readWorkingCalendar(context, monthKey, repId ?? undefined) });
  } catch (error) { return failure(error); }
}
export async function POST(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) return response({ ok: false, reason: "REQUEST_NOT_ALLOWED",
    message: "This working-date request is not allowed." }, 403);
  try {
    const context = await actor(request);
    const input: unknown = await request.json().catch(() => { throw new WorkingCalendarError("INVALID"); });
    const action = input && typeof input === "object" && !Array.isArray(input) ? (input as { action?: unknown }).action : undefined;
    return response(await (action === "SET_WORKING_DATES" || action === "SET_AVAILABILITY"
      ? writeWorkingCalendarBatch(context, input) : writeWorkingCalendar(context, input)));
  } catch (error) { return failure(error); }
}
