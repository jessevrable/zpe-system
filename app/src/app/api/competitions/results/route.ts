import type { NextRequest } from "next/server";
import { CompetitionError } from "../../../../server/competition/control";
import { competitionActor, competitionFailure, competitionResponse } from "../../../../server/competition/endpoint";
import { readCompetitionResults } from "../../../../server/competition/service";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest) {
  try {
    if([...request.nextUrl.searchParams.keys()].length)throw new CompetitionError("INVALID");
    return competitionResponse({ok:true,snapshot:await readCompetitionResults(await competitionActor(request))});
  } catch(error){return competitionFailure(error);}
}
