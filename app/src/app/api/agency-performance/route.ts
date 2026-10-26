import { NextResponse, type NextRequest } from "next/server";
import { readAppWorkspaceSession } from "../../../server/auth/app-workspace";
import { ZPE_SESSION_COOKIE_NAME } from "../../../server/auth/session";
import { hasTrustedMutationOrigin } from "../../../server/security/mutation-origin";
import { AgencySetupError } from "../../../server/agency-setup/firestore-service";
import { canReadAgencyPerformance, currentPerformanceEditorAccess } from "../../../server/agency-setup/performance-read-access";
import {
  PerformanceError, readAgencyActuals, readAgencyReport, readAgencyReportingPerformance,
  readAgencySetupPerformance, readPersonalOfficialGoal, writeAgencyPerformance,
  type PerformanceCommand,
} from "../../../server/agency-setup/performance-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function response(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}
async function workspace(request: NextRequest) {
  return readAppWorkspaceSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value);
}
function mappedError(error: unknown) {
  if (error instanceof AgencySetupError) {
    if (error.reason === "FORBIDDEN" || error.reason === "SESSION_PREDATES_ACCOUNT_RECREATION")
      return response({ ok: false, reason: "ADMIN_ACCESS_REQUIRED" }, 403);
    return response({ ok: false, reason: "SETUP_CHANGED_RELOAD_REQUIRED" }, 409);
  }
  if (error instanceof PerformanceError) {
    const status = error.reason === "INVALID" ? 400 :
      error.reason === "FORBIDDEN" ? 403 :
      error.reason === "NOT_FOUND" ? 404 :
      error.reason === "DATA_INVALID" ? 503 : 409;
    return response({ ok: false, reason: error.reason }, status);
  }
  return response({ ok: false, reason: "AGENCY_PERFORMANCE_UNAVAILABLE" }, 503);
}
export async function GET(request: NextRequest) {
  const access = await workspace(request);
  if (!access.ok) return response({ ok: false, reason: access.reason }, access.status);
  try {
    const view = request.nextUrl.searchParams.get("view");
    if (view === "report") {
      if (!canReadAgencyPerformance(access.context, view)) return response({ ok: false, reason: "ADMIN_ACCESS_REQUIRED" }, 403);
      const stream = request.nextUrl.searchParams.get("stream");
      const submissionDay = request.nextUrl.searchParams.get("submissionDay");
      if ((stream !== "ALLSTATE" && stream !== "VC") || !submissionDay)
        return response({ ok: false, reason: "INVALID" }, 400);
      const report = await readAgencyReport({ agencyId: access.context.user.agencyId }, stream, submissionDay);
      return response({ ok: true, report });
    }
    if (view === "setup") {
      if (access.context.role !== "ADMIN" || !canReadAgencyPerformance(access.context, view))
        return response({ ok: false, reason: "ADMIN_ACCESS_REQUIRED" }, 403);
      const agencyId = access.context.user.agencyId;
      const [setup, ownGoal] = await Promise.all([
        readAgencySetupPerformance({ agencyId }),
        access.context.repParticipation === true && access.context.personalRep
          ? readPersonalOfficialGoal({ agencyId, repId: access.context.personalRep.rep.id }) : Promise.resolve(null),
      ]);
      return response({ ok: true, ...setup, editorAccess: currentPerformanceEditorAccess(access.context),
        actuals: { ...setup.actuals, ownGoal } });
    }
    if (view === "reporting") {
      if (access.context.role !== "ADMIN" || !canReadAgencyPerformance(access.context, view))
        return response({ ok: false, reason: "ADMIN_ACCESS_REQUIRED" }, 403);
      const agencyId = access.context.user.agencyId;
      const [reporting, ownGoal] = await Promise.all([
        readAgencyReportingPerformance({ agencyId }),
        access.context.repParticipation === true && access.context.personalRep
          ? readPersonalOfficialGoal({ agencyId, repId: access.context.personalRep.rep.id }) : Promise.resolve(null),
      ]);
      return response({ ok: true, ...reporting, editorAccess: currentPerformanceEditorAccess(access.context),
        actuals: { ...reporting.actuals, ownGoal } });
    }
    if (view !== "summary") return response({ ok: false, reason: "INVALID_VIEW" }, 400);
    if (!canReadAgencyPerformance(access.context, view))
      return response({ ok: false, reason: "PERFORMANCE_READ_NOT_ALLOWED" }, 403);
    const agencyId = access.context.user.agencyId;
    const repId = access.context.role === "REP" ? access.context.rep.id :
      access.context.repParticipation === true ? access.context.personalRep?.rep.id : undefined;
    const [actuals, ownGoal] = await Promise.all([
      readAgencyActuals({ agencyId }),
      repId ? readPersonalOfficialGoal({ agencyId, repId }) : Promise.resolve(null),
    ]);
    return response({ ok: true, ...actuals, ownGoal });
  } catch (error) { return mappedError(error); }
}
export async function POST(request: NextRequest) {
  if (!hasTrustedMutationOrigin(request)) return response({ ok: false, reason: "REQUEST_NOT_ALLOWED" }, 403);
  const access = await workspace(request);
  if (!access.ok) return response({ ok: false, reason: access.reason }, access.status);
  if (access.context.role !== "ADMIN") return response({ ok: false, reason: "ADMIN_ACCESS_REQUIRED" }, 403);
  let body: unknown;
  try { body = await request.json(); } catch { return response({ ok: false, reason: "INVALID" }, 400); }
  if (!body || typeof body !== "object" || Array.isArray(body) ||
    !["POSITION_CREATE", "POSITION_UPDATE", "ASSIGN_POSITION", "REP_GOAL", "TARGETS",
      "HOLIDAY_SAVE", "HOLIDAY_REMOVE", "REPORT"].includes(String((body as { action?: unknown }).action))) {
    return response({ ok: false, reason: "INVALID" }, 400);
  }
  try {
    const result = await writeAgencyPerformance({
      agencyId: access.context.user.agencyId,
      providerUid: access.admission.providerUid,
      userId: access.context.user.id,
      ...(access.admission.authTimeSeconds === undefined ? {} :
        { authTimeSeconds: access.admission.authTimeSeconds }),
    }, body as PerformanceCommand);
    return response({ ok: true, result });
  } catch (error) { return mappedError(error); }
}
