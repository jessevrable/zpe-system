import type { CompetitionDefinition, CompetitionDayInput, CompetitionGoalSnapshot, CompetitionParticipantSnapshot, CompetitionState } from "../../competition/domain";
import type { CompetitionActivationBlocker, CompetitionCommand, CompetitionCountCommand, CompetitionScoringPreviewRequest } from "../../competition/api";
import { isCalendarDateKey, getAgencyCalendarDate } from "../../august-mvp-shell/activity/agency-calendar";
import { validateCompetitionDefinition } from "../../competition/validation";

export class CompetitionError extends Error {
  constructor(readonly reason: "INVALID" | "FORBIDDEN" | "CONFLICT" | "NOT_FOUND" | "DATA_INVALID" | "UNAVAILABLE" | "OOO" | "GOALS_REQUIRED" | "NOT_DUE" | "OVERLAP", readonly issues: string[] = [], readonly receiptOutcome?: "NOT_ACCEPTED", readonly blockingCompetition?: CompetitionActivationBlocker) { super(reason); }
}
export const validId = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(v);
export const validIdentityId = (v: unknown): v is string => typeof v === "string" && v.length>0 && v.trim()===v && !v.includes("/");
export const object = (v: unknown): v is Record<string, unknown> => Boolean(v && typeof v === "object" && !Array.isArray(v));
export const validVersion = (v: unknown): v is number => typeof v === "number" && Number.isSafeInteger(v) && v >= 1;
export function parseCompetitionCommand(input: unknown): CompetitionCommand {
  if (!object(input) || !validId(input.commandId) || (input.contestId !== undefined && !validId(input.contestId))) throw new CompetitionError("INVALID");
  if (input.action === "SAVE_DRAFT") {
    if ((input.expectedVersion !== null && !validVersion(input.expectedVersion)) || !object(input.definition)) throw new CompetitionError("INVALID");
    const issues = validateCompetitionDefinition(input.definition as unknown as CompetitionDefinition);
    if (issues.length) throw new CompetitionError("INVALID", issues.map(i => i.message));
    if (Object.keys(input).some(k => !["action", "contestId", "commandId", "expectedVersion", "definition"].includes(k))) throw new CompetitionError("INVALID");
    return input as CompetitionCommand;
  }
  if (input.action === "SAVE_SCORING") {
    if (!validId(input.contestId) || !validVersion(input.expectedVersion) || !object(input.definition) ||
      typeof input.previewToken !== "string" || !/^[a-f0-9]{64}$/.test(input.previewToken) ||
      Object.keys(input).some(k => !["action", "contestId", "commandId", "expectedVersion", "definition", "previewToken"].includes(k))) throw new CompetitionError("INVALID");
    const issues = validateCompetitionDefinition(input.definition as unknown as CompetitionDefinition, { allowNoEnabledScoring: true });
    if (issues.length) throw new CompetitionError("INVALID", issues.map(i => i.message));
    return input as CompetitionCommand;
  }
  if ((input.action !== "ACTIVATE" && input.action !== "FINALIZE" && input.action !== "DEACTIVATE" && input.action !== "DELETE_DRAFT") || !validId(input.contestId) || !validVersion(input.expectedVersion) ||
    Object.keys(input).some(k => !["action", "contestId", "commandId", "expectedVersion"].includes(k))) throw new CompetitionError("INVALID");
  return input as CompetitionCommand;
}
export function parseCompetitionScoringPreview(input: unknown): CompetitionScoringPreviewRequest {
  if (!object(input) || input.action !== "PREVIEW_SCORING" || !validId(input.contestId) || !validVersion(input.expectedVersion) ||
    !object(input.definition) || Object.keys(input).some(k => !["action", "contestId", "expectedVersion", "definition"].includes(k))) throw new CompetitionError("INVALID");
  const issues = validateCompetitionDefinition(input.definition as unknown as CompetitionDefinition, { allowNoEnabledScoring: true });
  if (issues.length) throw new CompetitionError("INVALID", issues.map(i => i.message));
  return input as CompetitionScoringPreviewRequest;
}
export function parseCountCommand(input: unknown): CompetitionCountCommand {
  if (!object(input) || input.action !== "SAVE_COUNTS" || !validId(input.commandId) || !validId(input.contestId) ||
    !validVersion(input.definitionVersion) || typeof input.dateKey !== "string" || !isCalendarDateKey(input.dateKey) ||
    (input.repId !== undefined && !validIdentityId(input.repId)) || (input.expectedVersion !== null && !validVersion(input.expectedVersion)) ||
    !object(input.counts) || !Object.keys(input.counts).length || Object.entries(input.counts).some(([id,q]) => !validId(id) ||
      typeof q !== "number" || !Number.isSafeInteger(q) || q < 0) ||
    Object.keys(input).some(k => !["action","commandId","contestId","definitionVersion","repId","dateKey","counts","expectedVersion"].includes(k))) throw new CompetitionError("INVALID");
  return input as CompetitionCountCommand;
}
export function datesInWindow(start: string, end: string): string[] {
  if (!isCalendarDateKey(start) || !isCalendarDateKey(end) || end < start) throw new CompetitionError("DATA_INVALID");
  const dates: string[] = [];
  for (let ms = Date.parse(start + "T00:00:00Z"); ms <= Date.parse(end + "T00:00:00Z"); ms += 86400000) dates.push(new Date(ms).toISOString().slice(0,10));
  return dates;
}
function agencyDateHour(date: string, hour: number): Date {
  if (!isCalendarDateKey(date)) throw new CompetitionError("DATA_INVALID");
  const wanted = Date.parse(date + "T" + String(hour).padStart(2, "0") + ":00:00Z"); let instant = wanted;
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23" });
  for (let n=0;n<3;n++) {
    const parts=fmt.formatToParts(new Date(instant));const p=(k:string)=>parts.find(v=>v.type===k)?.value;
    const local=Date.parse(`${p("year")}-${p("month")}-${p("day")}T${p("hour")}:${p("minute")}:${p("second")}Z`);
    instant += wanted-local;
  }
  return new Date(instant);
}
const followingDate = (end: string) => new Date(Date.parse(end + "T00:00:00Z") + 86400000).toISOString().slice(0,10);
export function competitionCutoff(end: string): Date { return agencyDateHour(followingDate(end), 12); }
export function competitionPhaseEnd(end: string): Date { return agencyDateHour(followingDate(end), 0); }
export function competitionWindowStart(start: string): Date { return agencyDateHour(start, 0); }
export type PreciseTime = { seconds: number; nanoseconds: number };
export function preciseTime(value: unknown): PreciseTime {
  if (!object(value) || typeof value.seconds !== "number" || !Number.isInteger(value.seconds) || typeof value.nanoseconds !== "number" || !Number.isInteger(value.nanoseconds) || value.nanoseconds<0 || value.nanoseconds>=1e9) throw new CompetitionError("DATA_INVALID");
  return { seconds:value.seconds,nanoseconds:value.nanoseconds };
}
export function compareTime(a: PreciseTime,b: PreciseTime) { return a.seconds-b.seconds || a.nanoseconds-b.nanoseconds; }
export const timeDate = (t: PreciseTime) => new Date(t.seconds*1000+Math.floor(t.nanoseconds/1e6));
export type CompetitionBaseline = { repId:string; displayName:string; hireDate:string; eligible:boolean;
  activity:Record<string,Record<string,number>>; availability:Record<string,number> };
export type JournalFact = { kind:string; repId?:string; dateKey?:string; entityKey:string; value:Record<string,unknown>|null; sourceVersion:string|number; acceptedAt:PreciseTime };
export type CompetitionActivation = { goals:CompetitionGoalSnapshot[]; participants:CompetitionParticipantSnapshot[];
  baselineReadTime:PreciseTime; holidays:Record<string,boolean> };

const metricFields = { CALLS:"calls",TALK_TIME_MINUTES:"talkTimeMinutes",POLICY_QUOTES:"policyQuotes",SOLD_POLICIES:"soldPolicies",SOLD_ALLSTATE_ITEMS:"soldAllstateItems",SOLD_NON_ALLSTATE_ITEMS:"soldNonAllstateItems",TOTAL_HOUSEHOLDS_SOLD:"totalHouseholdsSold",BUNDLED_HOUSEHOLDS:"bundledHouseholds",FINANCIAL_SERVICES_REFERRALS:"financialServicesReferrals" } as const;
/** Replay preserves provider timestamp precision and rejects ambiguous duplicate source versions. */
export function materializeCompetition(definition:CompetitionDefinition,activation:CompetitionActivation,baselines:CompetitionBaseline[],events:JournalFact[],boundary:PreciseTime,throughDate:string,contestId:string) {
  const states=new Map(baselines.map(b=>[b.repId,structuredClone(b)]));const holidays={...activation.holidays};
  const custom=new Map<string,Record<string,number>>();const lifecycle=new Map<string,{date:string;eligible:boolean}[]>();const excluded=new Set<string>();
  const eligibleEvents=events.filter(e=>compareTime(e.acceptedAt,activation.baselineReadTime)>0 && compareTime(e.acceptedAt,boundary)<0)
    .sort((a,b)=>compareTime(a.acceptedAt,b.acceptedAt)||Number(a.sourceVersion)-Number(b.sourceVersion));
  const seen=new Map<string,string>();
  for (const event of eligibleEvents) {
    const identity=JSON.stringify([event.kind,event.repId,event.entityKey,event.sourceVersion,event.acceptedAt.seconds,event.acceptedAt.nanoseconds]);const body=JSON.stringify(event.value);
    if(seen.has(identity)) {if(seen.get(identity)!==body)throw new CompetitionError("DATA_INVALID");continue;}seen.set(identity,body);
    const state=event.repId?states.get(event.repId):undefined;
    if(event.kind==="HOLIDAY"&&event.dateKey) holidays[event.dateKey]=event.value?.active===true;
    if(!state)continue;
    if(event.kind==="ACTIVITY"&&event.dateKey) {
      if(!event.value || !object(event.value.values))throw new CompetitionError("DATA_INVALID");
      state.activity[event.dateKey]=event.value.values as Record<string,number>;
    }
    if(event.kind==="AVAILABILITY"&&event.dateKey) {
      const hours=event.value?.workingHours;if(typeof hours!=="number"||hours<0||hours>8)throw new CompetitionError("DATA_INVALID");state.availability[event.dateKey]=hours;
    }
    if(event.kind==="CUSTOM_COUNT"&&event.dateKey&&event.value?.contestId && object(event.value.counts)) custom.set(state.repId+":"+event.dateKey+":"+event.value.contestId,event.value.counts as Record<string,number>);
    if(event.kind==="LIFECYCLE") {
      if(typeof event.value?.eligible!=="boolean")throw new CompetitionError("DATA_INVALID");
      const date=getAgencyCalendarDate(timeDate(event.acceptedAt));
      lifecycle.set(state.repId,[...(lifecycle.get(state.repId)??[]),{date,eligible:event.value.eligible}]);
      if(!event.value.eligible && date<definition.startDate)excluded.add(state.repId);
    }
  }
  const participants=activation.participants.filter(p=>!excluded.has(p.repId));const days:CompetitionDayInput[]=[];
  if(throughDate>=definition.startDate) for(const participant of participants) {
    const state=states.get(participant.repId);if(!state)throw new CompetitionError("DATA_INVALID");
    for(const date of datesInWindow(definition.startDate,throughDate<definition.endDate?throughDate:definition.endDate)) {
      const native=state.activity[date]??{};const quantities=Object.fromEntries(Object.entries(metricFields).map(([key,field])=>[key,native[field]??0]));
      const changes=(lifecycle.get(participant.repId)??[]).filter(e=>e.date<date || (e.date===date&&e.eligible));const eligible=changes.at(-1)?.eligible??state.eligible;
      const weekday=new Date(date+"T12:00:00Z").getUTCDay();
      days.push({repId:participant.repId,dateKey:date,quantities,customCounts:custom.get(participant.repId+":"+date+":"+contestId)??{},
        bonusEligible:eligible && (!state.hireDate||date>=state.hireDate) && weekday!==0 && weekday!==6 && !holidays[date] && (state.availability[date]??8)>0 });
    }
  }
  const hasAcceptedInputs=participants.some(p=>Object.keys(states.get(p.repId)?.activity??{}).some(d=>d>=definition.startDate&&d<=throughDate&&d<=definition.endDate)) || [...custom.keys()].some(k=>k.endsWith(":"+contestId));
  return {participants,days,excludedParticipantRepIds:[...excluded],hasAcceptedInputs};
}
export function stateFor(definition:CompetitionDefinition,activated:boolean,finalized:boolean,today:string):CompetitionState {
  if(!activated)return "DRAFT";if(finalized)return "FINALIZED";
  return today<definition.startDate?"UPCOMING":today>definition.endDate?"AWAITING_FINALIZATION":"ACTIVE";
}
