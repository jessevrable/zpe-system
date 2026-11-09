import { NextResponse, type NextRequest } from "next/server";
import { verifyAdmittedServerSession } from "../../../../server/auth/admitted-session";
import { getSessionFailureHttpStatus, SessionVerificationError, ZPE_SESSION_COOKIE_NAME } from "../../../../server/auth/session";
import { AppAdmissionError } from "../../../../server/auth/app-admission";
import { AgencySetupError, createFirestoreAgencySetupService } from "../../../../server/agency-setup/firestore-service";
import { AdminActivityTargetError } from "../../../../server/activity/activity-truth-write";
import { readAdminStatsRoster, readSelectedAdminStats, type AdminStatsActor } from "../../../../server/stats/selected-stats";
import { aggregateHomeOverview, homePeriodRange, summarizeHomeRep, type HomePeriod,
  type HomeRepSummary } from "../../../../home-admin/overview-model";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const periods = new Set<HomePeriod>(["today", "yesterday", "week", "month"]);
const idPattern = /^[A-Za-z0-9_-]{1,128}$/;
const response = (body: object, status = 200) => NextResponse.json(body, { status,
  headers: { "cache-control": "no-store" } });

/** B093: one server-authorized, read-only Home projection. No raw Activity detail reaches Home. */
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;
  const rawPeriod = query.get("period") ?? "today";
  const repId = query.get("repId");
  if (!periods.has(rawPeriod as HomePeriod) || query.getAll("period").length > 1 ||
    query.getAll("repId").length > 1 || query.size > (query.has("period") ? 1 : 0) + (repId ? 1 : 0) ||
    repId !== null && !idPattern.test(repId)) return response({ ok: false, reason: "INVALID" }, 400);
  try {
    const session = await verifyAdmittedServerSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value);
    if (session.user.role !== "ADMIN") return response({ ok: false, reason: "FORBIDDEN" }, 403);
    const current = await createFirestoreAgencySetupService().resolveActor(session.providerUid);
    if (session.user.id !== current.userId || session.user.agencyId !== current.agencyId)
      return response({ ok: false, reason: "FORBIDDEN" }, 403);
    const actor: AdminStatsActor = { ...current, role: "ADMIN", approvedEmail: session.email,
      authTimeSeconds: session.authTimeSeconds };
    const now = new Date();
    const range = homePeriodRange(rawPeriod as HomePeriod, now);
    const month = range.today.slice(0, 7);
    if (repId) {
      const selected = await readSelectedAdminStats(actor, repId, month, undefined, now);
      const rep = summarizeHomeRep(selected, range, now);
      if (rep.id !== repId) return response({ ok: false, reason: "SCOPE_CHANGED" }, 503);
      return response({ ok: true, scope: { userId: actor.userId, agencyId: actor.agencyId,
        today: range.today, period: range.key, repId }, range, rep });
    }
    const roster = await readAdminStatsRoster(actor, undefined, now);
    const reps = await Promise.all(roster.targets.map(async (target): Promise<HomeRepSummary> => {
      try { const rep = summarizeHomeRep(await readSelectedAdminStats(actor, target.id, month, undefined, now), range, now);
        if (rep.id !== target.id) throw new Error("Selected Home target changed");
        return rep; }
      catch { return { id: target.id, name: target.displayName, activity: "unavailable", periodTotals: null,
        monthSai: null, monthHouseholds: null, monthGoal: null, goalStatus: "unavailable", positionName: null,
        projectedFinish: null, projectionContext: null, eligibleDays: null, callTarget: null,
        calendarStatus: "unavailable", todayEligible: null, pyramidDayEligible: null, pyramid: [], pyramidEarned: null,
        recent: [], calendarNotes: [] }; }
    }));
    // Roster/actor read after all asynchronous selected reads closes the authority and membership window.
    const latest = await readAdminStatsRoster(actor, undefined, now);
    if (roster.scope.agencyId !== latest.scope.agencyId || roster.scope.userId !== latest.scope.userId ||
      roster.targets.map((target) => target.id).join("|") !== latest.targets.map((target) => target.id).join("|"))
      return response({ ok: false, reason: "ROSTER_CHANGED" }, 503);
    const aggregate = aggregateHomeOverview(reps);
    return response({ ok: true, scope: { userId: actor.userId, agencyId: actor.agencyId,
      today: range.today, period: range.key }, range, roster: roster.targets,
      ...aggregate, reps });
  } catch (error) {
    if (error instanceof SessionVerificationError) return response({ ok: false, reason: error.reason },
      getSessionFailureHttpStatus(error.reason));
    if (error instanceof AppAdmissionError || error instanceof AgencySetupError || error instanceof AdminActivityTargetError)
      return response({ ok: false, reason: "FORBIDDEN" }, 403);
    return response({ ok: false, reason: "UNAVAILABLE" }, 503);
  }
}
