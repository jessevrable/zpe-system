import type { NextRequest } from "next/server";
import { CompetitionError, validIdentityId } from "../../../../server/competition/control";
import { competitionActor, competitionFailure, competitionResponse, requireCompetitionOrigin } from "../../../../server/competition/endpoint";
import { mutateCompetitionCounts, readCompetitionActivity } from "../../../../server/competition/service";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest) {
  try {
    const q=request.nextUrl.searchParams,monthKey=q.get("monthKey"),repId=q.get("repId");
    if(!monthKey||q.getAll("monthKey").length!==1||[...q.keys()].some(k=>k!=="monthKey"&&k!=="repId")||(repId!==null&&(!validIdentityId(repId)||q.getAll("repId").length!==1)))throw new CompetitionError("INVALID");
    return competitionResponse({ok:true,snapshot:await readCompetitionActivity(await competitionActor(request),monthKey,repId??undefined)});
  } catch(error){return competitionFailure(error);}
}
export async function POST(request:NextRequest) {
  try {requireCompetitionOrigin(request);const actor=await competitionActor(request);const input:unknown=await request.json().catch(()=>{throw new CompetitionError("INVALID");});return competitionResponse(await mutateCompetitionCounts(actor,input));}
  catch(error){return competitionFailure(error);}
}
