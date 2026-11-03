import type { NextRequest } from "next/server";
import { CompetitionError, validIdentityId } from "../../../../server/competition/control";
import { competitionActor, competitionFailure, competitionResponse } from "../../../../server/competition/endpoint";
import { readCompetitionLeaderboard } from "../../../../server/competition/service";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams, view = q.get("view"), repId = q.get("repId");
    if ([...q.keys()].some(key => key !== "view" && key !== "repId") || q.getAll("view").length !== 1 || q.getAll("repId").length > 1 ||
      view !== "current" && view !== "last-week" || repId !== null && !validIdentityId(repId)) throw new CompetitionError("INVALID");
    return competitionResponse({ ok: true, snapshot: await readCompetitionLeaderboard(await competitionActor(request), view, repId ?? undefined) });
  } catch (error) { return competitionFailure(error); }
}
