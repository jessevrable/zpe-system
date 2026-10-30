import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAdmittedServerSession } from "../auth/admitted-session";
import { AppAdmissionError } from "../auth/app-admission";
import { SessionVerificationError, getSessionFailureHttpStatus, ZPE_SESSION_COOKIE_NAME } from "../auth/session";
import { AgencySetupError } from "../agency-setup/firestore-service";
import { WorkingCalendarError } from "../working-calendar/domain";
import { hasTrustedMutationOrigin } from "../security/mutation-origin";
import { CompetitionError } from "./control";
import type { CompetitionActor } from "./service";

export const competitionResponse=(body:object,status=200)=>NextResponse.json(body,{status,headers:{"cache-control":"no-store"}});
export async function competitionActor(request:NextRequest):Promise<CompetitionActor> {
  const context=await verifyAdmittedServerSession(request.cookies.get(ZPE_SESSION_COOKIE_NAME)?.value);
  if(context.user.role!=="REP"&&context.user.role!=="ADMIN")throw new CompetitionError("FORBIDDEN");
  return {userId:context.user.id,agencyId:context.user.agencyId,providerUid:context.providerUid,approvedEmail:context.email,role:context.user.role,authTimeSeconds:context.authTimeSeconds};
}
export function competitionFailure(error:unknown) {
  if(error instanceof SessionVerificationError)return competitionResponse({ok:false,reason:error.reason,message:"Sign in to view competitions."},getSessionFailureHttpStatus(error.reason));
  if(error instanceof AppAdmissionError||error instanceof AgencySetupError||(error instanceof WorkingCalendarError&&error.reason==="FORBIDDEN"))
    return competitionResponse({ok:false,reason:"FORBIDDEN",message:"Competition access could not be confirmed."},403);
  const reason=error instanceof CompetitionError||error instanceof WorkingCalendarError?error.reason:"UNAVAILABLE";
  const status=reason==="FORBIDDEN"?403:reason==="NOT_FOUND"?404:reason==="CONFLICT"?409:["INVALID","OOO","GOALS_REQUIRED","NOT_DUE","OVERLAP"].includes(reason)?400:503;
  const message=reason==="CONFLICT"?"This competition changed. Refresh and review before retrying.":reason==="GOALS_REQUIRED"?"Positive daily goals are required for this scoring configuration.":
    reason==="OOO"?"This date is out all day. Change availability before editing.":reason==="NOT_DUE"?"Results can be finalized after the correction cutoff.":
      reason==="OVERLAP"?"These dates overlap an activated competition.":reason==="INVALID"?"Review this competition request.":reason==="FORBIDDEN"?"Competition access could not be confirmed.":"Competition data is unavailable. Keep your edits and retry.";
  return competitionResponse({ok:false,reason,message,...(error instanceof CompetitionError&&error.issues.length?{issues:error.issues}:{}),...(error instanceof CompetitionError&&error.receiptOutcome?{receiptOutcome:error.receiptOutcome}:{}),...(error instanceof CompetitionError&&reason==="OVERLAP"&&error.blockingCompetition?{blockingCompetition:error.blockingCompetition}:{})},status);
}
export function requireCompetitionOrigin(request:NextRequest) {if(!hasTrustedMutationOrigin(request))throw new CompetitionError("FORBIDDEN");}
