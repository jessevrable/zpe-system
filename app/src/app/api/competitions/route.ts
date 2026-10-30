import type { NextRequest } from "next/server";
import { CompetitionError, validId, validIdentityId } from "../../../server/competition/control";
import { competitionActor, competitionFailure, competitionResponse, requireCompetitionOrigin } from "../../../server/competition/endpoint";
import { mutateCompetition, readCompetitions, previewCompetitionScoring } from "../../../server/competition/service";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest) {
  try {
    const q=request.nextUrl.searchParams,contestId=q.get("contestId"),repId=q.get("repId");
    if([...q.keys()].some(k=>k!=="contestId"&&k!=="repId")||(contestId!==null&&(!validId(contestId)||q.getAll("contestId").length!==1))||(repId!==null&&(!validIdentityId(repId)||q.getAll("repId").length!==1)))throw new CompetitionError("INVALID");
    return competitionResponse({ok:true,snapshot:await readCompetitions(await competitionActor(request),contestId??undefined,repId??undefined)});
  } catch(error){return competitionFailure(error);}
}
export async function POST(request:NextRequest) {
  try {requireCompetitionOrigin(request);const actor=await competitionActor(request);const input:unknown=await request.json().catch(()=>{throw new CompetitionError("INVALID");});return competitionResponse(input&&typeof input==="object"&&"action" in input&&input.action==="PREVIEW_SCORING"?{ok:true,preview:await previewCompetitionScoring(actor,input)}:await mutateCompetition(actor,input));}
  catch(error){return competitionFailure(error);}
}
