import { NextResponse, type NextRequest } from "next/server";
import { verifyAdmittedServerSession } from "../../../../server/auth/admitted-session";
import { getSessionFailureHttpStatus, SessionVerificationError, ZPE_SESSION_COOKIE_NAME } from "../../../../server/auth/session";
import { AppAdmissionError } from "../../../../server/auth/app-admission";
import { AgencySetupError, createFirestoreAgencySetupService } from "../../../../server/agency-setup/firestore-service";
import { AdminActivityTargetError } from "../../../../server/activity/activity-truth-write";
import { readAdminStatsRoster, readSelectedAdminStats, type AdminStatsActor } from "../../../../server/stats/selected-stats";
import { isWorkingCalendarMonthKey } from "../../../../working-calendar/types";
import { validCalendarId } from "../../../../server/working-calendar/domain";
import { getAgencyCalendarDate } from "../../../../august-mvp-shell/activity/agency-calendar";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const response = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams, repId = query.get("repId"), month = query.get("month");
  if (query.size && (!repId || !month || query.size !== 2 || query.getAll("repId").length !== 1 ||
    query.getAll("month").length !== 1 || !validCalendarId(repId) || !isWorkingCalendarMonthKey(month) ||
    month > getAgencyCalendarDate(new Date()).slice(0, 7))) return response({ ok: false, reason: "INVALID" }, 400);
  try {
    const session = await verifyAdmittedServerSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value);
    if (session.user.role !== "ADMIN") return response({ ok: false, reason: "FORBIDDEN" }, 403);
    const current = await createFirestoreAgencySetupService().resolveActor(session.providerUid);
    if (session.user.id !== current.userId || session.user.agencyId !== current.agencyId)
      return response({ ok: false, reason: "FORBIDDEN" }, 403);
    const actor: AdminStatsActor = { ...current, role: "ADMIN", approvedEmail: session.email,
      authTimeSeconds: session.authTimeSeconds };
    return response(repId && month ? await readSelectedAdminStats(actor, repId, month) : await readAdminStatsRoster(actor));
  } catch (error) {
    if (error instanceof SessionVerificationError) return response({ ok: false, reason: error.reason }, getSessionFailureHttpStatus(error.reason));
    if (error instanceof AppAdmissionError || error instanceof AgencySetupError || error instanceof AdminActivityTargetError)
      return response({ ok: false, reason: "FORBIDDEN" }, 403);
    return response({ ok: false, reason: "UNAVAILABLE" }, 503);
  }
}
