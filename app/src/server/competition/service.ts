import "server-only";
/** B088's bounded consumer reads accepted native facts and their commit journal.
 * Historical personal-slice flags remain unchanged; no personal accumulator,
 * browser preview or synthetic standings are promoted into scoring authority. */
import { createHash, randomUUID } from "node:crypto";
import { FieldPath, FieldValue, Timestamp, type DocumentData, type Firestore, type Transaction } from "firebase-admin/firestore";
import type { CompetitionDefinition, CompetitionGoalSnapshot, CompetitionScoreResult } from "../../competition/domain";
import type { CompetitionActivationBlocker, CompetitionActivitySnapshot, CompetitionMutationResult, CompetitionCountMutationResult, CompetitionBoard, CompetitionCountRow, CompetitionCurrentState, CompetitionDetail, CompetitionResultsSnapshot, CompetitionSnapshot, CompetitionSummary, CompetitionScoringPreview } from "../../competition/api";
import { competitionMonths, validateCompetitionDefinition, validateCompetitionGoals, validateCompetitionScoringRevision } from "../../competition/validation";
import { scoreCompetition } from "../../competition/scoring";
import { getActivityEditWindow, getAgencyCalendarDate, isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";
import { AGENCY_SETUP_COLLECTIONS, canonicalizeApprovedEmail, isCompatibleRoleTemplateVersion } from "../agency-setup/domain";
import { DELETED_REP_IDS, DELETED_USER_IDS } from "../agency-setup/deletion-guard";
import { assertActorInTransaction } from "../agency-setup/firestore-service";
import { DEFAULT_POSITIONS, resolveRepGoals, selectDated, isMonthKey, nonNegativeItems, validDaily, type PerformancePosition, type RepGoalValue, type VersionedHistory } from "../agency-setup/performance-domain";
import { goalsLaunchMonth } from "../agency-setup/goals-release";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import { assertWorkingCalendarAuthority, type WorkingCalendarActor } from "../working-calendar/authority";
import { parseCalendarHoliday, parseStoredCalendarAvailability, WorkingCalendarError, WORKING_CALENDAR_COLLECTIONS } from "../working-calendar/domain";
import { parseStoredRow } from "../activity/activity-truth-write";
import { parseCompetitionResult, serializeCompetitionResult, validCompetitionResultManifest, type CompetitionResultManifest } from "./result-storage";
import { availableCompetitionDocs, DELETED_COMPETITION_DRAFTS, deletedDraftVersion } from "./draft-deletion";
import { assertCompetitionTechnicalBudget } from "./technical-budget";
import { appendCompetitionJournal, competitionEpochPath, COMPETITION_JOURNAL_COLLECTION } from "./journal";
import { compareTime, CompetitionError, competitionCutoff, competitionPhaseEnd, competitionWindowStart, materializeCompetition, object, parseCompetitionCommand, parseCompetitionScoringPreview, parseCountCommand, preciseTime, stateFor, timeDate, validId, validVersion,
  type CompetitionActivation, type CompetitionBaseline, type JournalFact, type PreciseTime, validIdentityId } from "./control";

import type { CompetitionLeaderboardSnapshot, CompetitionLeaderboardView } from "../../competition/leaderboard-api";
import { previousCompetitionWeek } from "../../competition/periods";
import { competitionDefinitionHash, controlFactInPhase, parseCompetitionControlFact, resolveCompetitionControls, type CompetitionControlResolution } from "./control-history";

export type CompetitionActor = WorkingCalendarActor;
type StoredCompetition = { schemaVersion:1; id:string; agencyId:string; version:number; definitionVersion:number;
  definition:CompetitionDefinition; activation:CompetitionActivation|null; result:StoredResult|null; controls?:CompetitionControlResolution };
type StoredResult = { finalizedAt:Timestamp; cutoffAt:string; manifest:CompetitionResultManifest; hasAcceptedInputs:boolean; definitionHash?:string; scoringVersion?:number };
const collections = (db:Firestore,agencyId:string) => {
  const agency=db.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(agencyId);
  return { agency,contests:agency.collection("competitions"),deletedDrafts:agency.collection(DELETED_COMPETITION_DRAFTS),requests:agency.collection("competitionRequests"),journal:agency.collection(COMPETITION_JOURNAL_COLLECTION),
    positions:agency.collection("performancePositions"),assignments:agency.collection("performanceAssignments"),goals:agency.collection("performanceRepGoals"),holidays:agency.collection("performanceHolidays") };
};
function parseContest(id:string,data:DocumentData|undefined,agencyId:string):StoredCompetition {
  if(!data||data.schemaVersion!==1||data.id!==id||data.agencyId!==agencyId||!validVersion(data.version)||!validVersion(data.definitionVersion)||
    !object(data.definition)||validateCompetitionDefinition(data.definition as CompetitionDefinition).length||
    (data.activation!==null&&!object(data.activation))||(data.result!==null&&!object(data.result)))throw new CompetitionError("DATA_INVALID");
  if(data.activation!==null) {
    const definition=data.definition as CompetitionDefinition;
    const a=data.activation;
    if(!Array.isArray(a.participants)||!Array.isArray(a.goals)||!object(a.holidays)||a.participants.length!==definition.participantRepIds.length||
      a.participants.some((p:unknown)=>!object(p)||!validIdentityId(p.repId)||typeof p.displayName!=="string"||!p.displayName.trim()||!definition.participantRepIds.includes(p.repId))||
      new Set(a.participants.map((p:{repId:string})=>p.repId)).size!==a.participants.length||Object.entries(a.holidays).some(([date,active])=>!isCalendarDateKey(date)||typeof active!=="boolean"))throw new CompetitionError("DATA_INVALID");
    preciseTime(a.baselineReadTime);
    for(const goal of a.goals)if(!object(goal)||!validIdentityId(goal.repId)||!definition.participantRepIds.includes(goal.repId)||typeof goal.monthKey!=="string"||!competitionMonths(definition.startDate,definition.endDate).includes(goal.monthKey)||typeof goal.provenance!=="string"||!object(goal.targets)||Object.values(goal.targets).some(q=>q!==null&&(typeof q!=="number"||!Number.isSafeInteger(q)||q<0)))throw new CompetitionError("DATA_INVALID");
  }
  if(data.result!==null) {
    const result=data.result;
    if((result.definitionHash!==undefined||result.scoringVersion!==undefined)&&(!validVersion(result.scoringVersion)||
      typeof result.definitionHash!=="string"||!/^[a-f0-9]{64}$/.test(result.definitionHash)))throw new CompetitionError("DATA_INVALID");
  }
  return data as StoredCompetition;
}
function justAfter(t:PreciseTime):PreciseTime {return t.nanoseconds===999999999?{seconds:t.seconds+1,nanoseconds:0}:{seconds:t.seconds,nanoseconds:t.nanoseconds+1};}
const hash=(value:unknown)=>createHash("sha256").update(JSON.stringify(value)).digest("hex");
const orderedCounts=(value:Record<string,number>)=>Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b)));
async function assertReader(tx:Transaction,db:Firestore,actor:CompetitionActor,management=false,now=new Date()) {
  if(actor.role==="ADMIN") {
    const user=await assertActorInTransaction(tx,db,actor,management?
      ["VIEW_ADMIN_TOOLS","VIEW_AUDIT_LOG","VIEW_COMPETITION_SETUP","MANAGE_COMPETITION_SETUP"]:["VIEW_LEADERBOARD","VIEW_COMPETITION_STANDINGS","VIEW_HALL_OF_FAME"]);
    if(canonicalizeApprovedEmail(user.approvedEmail)!==actor.approvedEmail)throw new CompetitionError("FORBIDDEN");
    if(user.repParticipation!==true)return null;
    try{return await assertWorkingCalendarAuthority(tx,db,actor,undefined,false,undefined,now);}
    catch(error){if(error instanceof WorkingCalendarError&&error.reason==="FORBIDDEN")return null;throw error;}
  }
  if(actor.role!=="REP"||management)throw new CompetitionError("FORBIDDEN");
  return assertWorkingCalendarAuthority(tx,db,actor,undefined,false,undefined,now);
}
function summary(contest:StoredCompetition,today:string,readTime?:PreciseTime):CompetitionSummary {
  return {id:contest.id,name:contest.definition.name,startDate:contest.definition.startDate,endDate:contest.definition.endDate,
    state:contest.controls?.deactivated?"DEACTIVATED":stateFor(contest.definition,!!contest.activation,!!contest.result,today),version:contest.version,definitionVersion:contest.definitionVersion,scoringVersion:contest.result?.scoringVersion??contest.controls?.scoringVersion??contest.definitionVersion,
    cutoffAt:competitionCutoff(contest.definition.endDate).toISOString(),hasResult:!!contest.result,
    ...(readTime?{canFinalize:!contest.controls?.deactivated&&!!contest.activation&&!contest.result&&today>contest.definition.endDate&&compareTime(readTime,preciseTime(Timestamp.fromDate(competitionCutoff(contest.definition.endDate))))>=0}:{})};
}
async function roster(tx:Transaction,db:Firestore,agencyId:string) {
  const [reps,users,mappings,assignments]=await Promise.all([tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.reps).where("agencyId","==",agencyId)),tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.users).where("agencyId","==",agencyId)),tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.mappings).where("agencyId","==",agencyId)),tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.roleAssignments).where("agencyId","==",agencyId))]);
  const removedReps=await Promise.all(reps.docs.map(r=>tx.get(db.collection(DELETED_REP_IDS).doc(r.id))));
  const removedUsers=await Promise.all(users.docs.map(u=>tx.get(db.collection(DELETED_USER_IDS).doc(u.id))));
  const eligible=reps.docs.flatMap(doc=>{
    const rep=doc.data();
    const mapsForRep=mappings.docs.filter(m=>{const d=m.data();return d.status==="ACTIVE"&&d.active===true&&d.primary===true&&d.repId===doc.id;});
    const mapping=mapsForRep.length===1?mapsForRep[0]:undefined;const m=mapping?.data();
    const user=users.docs.find(u=>u.id===m?.userId);const u=user?.data();
    const assignment=assignments.docs.find(a=>a.id===user?.id)?.data();
    const mapsForUser=mappings.docs.filter(m=>{const d=m.data();return d.status==="ACTIVE"&&d.active===true&&d.primary===true&&d.userId===user?.id;});
    if(removedReps.some(r=>r.id===doc.id&&r.exists)||removedUsers.some(r=>r.id===user?.id&&r.exists)||
      !assignment||assignment.agencyId!==agencyId||assignment.userId!==user?.id||assignment.roleId!==u?.role||assignment.status!=="ACTIVE"||!isCompatibleRoleTemplateVersion(assignment.templateVersion)||
      !m||m.repId!==doc.id||m.userId!==user?.id||m.agencyId!==agencyId||mapsForUser.length!==1||mapsForUser[0].id!==mapping?.id||
      (u?.role==="ADMIN"&&(u.repId!==doc.id||mapping?.id!==u.mappingId))||rep.agencyId!==agencyId||rep.lifecycleStatus!=="ACTIVE"||rep.operationalStatus!=="OPERATIONAL"||typeof rep.displayName!=="string"||!rep.displayName.trim()||
      !u||u.status!=="ACTIVE"||u.operationalStatus!=="OPERATIONAL"||u.draft!==false||u.accessSetting!=="READY_FOR_FIRST_SIGN_IN"||u.setupIssue||
      (u.role!=="REP"&&(u.role!=="ADMIN"||u.repParticipation!==true)))return [];
    return [{id:doc.id,displayName:rep.displayName.trim(),hireDate:typeof rep.hireDate==="string"?rep.hireDate:"",userId:user!.id}];
  });
  return eligible.sort((a,b)=>a.displayName.localeCompare(b.displayName));
}
export async function readCompetitionEligibleReps(tx:Transaction,db:Firestore,agencyId:string) {
  return (await roster(tx,db,agencyId)).map(rep=>({id:rep.id,displayName:rep.displayName}));
}
function readHistory<T>(data:DocumentData|undefined,agencyId:string,repId:string,kind:"ASSIGNMENT"|"GOALS"):VersionedHistory<T>|undefined {
  if(!data)return undefined;
  if(data.agencyId!==agencyId||data.repId!==repId||!Number.isSafeInteger(data.version)||data.version<0||!Array.isArray(data.history))throw new CompetitionError("DATA_INVALID");
  const months=new Set<string>();
  for(const entry of data.history) {
    if(!object(entry)||typeof entry.effectiveMonth!=="string"||!isMonthKey(entry.effectiveMonth)||months.has(entry.effectiveMonth))throw new CompetitionError("DATA_INVALID");months.add(entry.effectiveMonth);
    if(kind==="ASSIGNMENT") {if(entry.value!==null&&!validId(entry.value))throw new CompetitionError("DATA_INVALID");}
    else if(!object(entry.value)||(entry.value.monthlyItems!==null&&!nonNegativeItems(entry.value.monthlyItems))||(entry.value.daily!==null&&!validDaily(entry.value.daily)))throw new CompetitionError("DATA_INVALID");
  }
  return data as VersionedHistory<T>;
}
async function captureActivation(tx:Transaction,db:Firestore,actor:CompetitionActor,definition:CompetitionDefinition,readTime:Timestamp) {
  const c=collections(db,actor.agencyId);const eligible=await roster(tx,db,actor.agencyId);
  const selected=definition.participantRepIds.map(id=>eligible.find(r=>r.id===id));if(selected.some(r=>!r))throw new CompetitionError("INVALID",["Refresh participants: one or more Reps are no longer eligible."]);
  if(definition.pyramidBonusEnabled&&selected.some(r=>!r||!isCalendarDateKey(r.hireDate)))throw new CompetitionError("INVALID",["A valid Rep start date is required for Pyramid eligibility."]);
  const positionDocs=await tx.get(c.positions);
  for(const doc of positionDocs.docs){const p=doc.data();if((p.id!==undefined&&p.id!==doc.id)||p.agencyId!==actor.agencyId||typeof p.name!=="string"||!p.name.trim()||!Array.isArray(p.history)||p.history.some((entry:unknown)=>!object(entry)||typeof entry.effectiveMonth!=="string"||!isMonthKey(entry.effectiveMonth)||!object(entry.value)||!nonNegativeItems(entry.value.monthlyItems)||!validDaily(entry.value.daily)))throw new CompetitionError("DATA_INVALID");}
  const saved=positionDocs.docs.map(doc=>({...doc.data(),id:doc.id} as PerformancePosition));
  for(const p of saved)if(!Number.isSafeInteger(p.version)||!Array.isArray(p.history))throw new CompetitionError("DATA_INVALID");
  const positions=[...DEFAULT_POSITIONS.filter(p=>!saved.some(s=>s.id===p.id)),...saved];
  const holidaysSnapshot=await tx.get(c.holidays.where(FieldPath.documentId(),">=",definition.startDate).where(FieldPath.documentId(),"<=",definition.endDate));
  const holidays=Object.fromEntries(holidaysSnapshot.docs.map(doc=>[doc.id,!!parseCalendarHoliday(doc.id,doc.data(),actor.agencyId)]));
  const goals:CompetitionGoalSnapshot[]=[];const baselines:CompetitionBaseline[]=[];
  for(const rep of selected) {
    if(!rep)throw new CompetitionError("DATA_INVALID");
    const [assignmentDoc,goalDoc,activityDocs,availabilityDocs]=await Promise.all([tx.get(c.assignments.doc(rep.id)),tx.get(c.goals.doc(rep.id)),
      tx.get(db.collection("zpeFirstActivityTruthSliceReps").doc(rep.id).collection("activityRows").where(FieldPath.documentId(),">=",definition.startDate).where(FieldPath.documentId(),"<=",definition.endDate)),
      tx.get(c.agency.collection(WORKING_CALENDAR_COLLECTIONS.calendars).doc(rep.id).collection(WORKING_CALENDAR_COLLECTIONS.availability).where(FieldPath.documentId(),">=",definition.startDate).where(FieldPath.documentId(),"<=",definition.endDate))]);
    const assignment=readHistory<string|null>(assignmentDoc.data(),actor.agencyId,rep.id,"ASSIGNMENT"),individual=readHistory<RepGoalValue>(goalDoc.data(),actor.agencyId,rep.id,"GOALS");
    for(const monthKey of competitionMonths(definition.startDate,definition.endDate)) {
      const launchMonth=goalsLaunchMonth(),resolved=resolveRepGoals(monthKey,positions,assignment,individual,launchMonth),daily=resolved.daily;
      goals.push({repId:rep.id,monthKey,targets:{CALLS:daily?.calls??null,TALK_TIME_MINUTES:daily?.talkMinutes??null,POLICY_QUOTES:daily?.policyQuotes??null,SOLD_POLICIES:daily?.soldPolicies??null},
        provenance:JSON.stringify({monthKey,positionId:resolved.positionId,positionVersion:positions.find(p=>p.id===resolved.positionId)?.version??null,assignmentVersion:assignment?.version??null,individualVersion:individual?.version??null,positionName:resolved.positionName,source:(!launchMonth||monthKey<launchMonth)&&(individual&&selectDated(individual.history,monthKey)?.daily)!=null?"INDIVIDUAL":resolved.daily?"POSITION":"UNCONFIGURED"})});
    }
    const activity:CompetitionBaseline["activity"]={};for(const doc of activityDocs.docs) {
      const json=doc.data().rowJson;if(typeof json!=="string")throw new CompetitionError("DATA_INVALID");
      const row=parseStoredRow({fields:{rowJson:{stringValue:json}}});if(row.date!==doc.id||row.activityOwnerRep.repId!==rep.id)throw new CompetitionError("DATA_INVALID");activity[doc.id]={...row.values};
    }
    const availability=Object.fromEntries(availabilityDocs.docs.map(doc=>[doc.id,parseStoredCalendarAvailability(doc.id,doc.data(),actor.agencyId,rep.id).workingHours]));
    baselines.push({repId:rep.id,displayName:rep.displayName,hireDate:rep.hireDate,eligible:true,activity,availability});
  }
  const issues=validateCompetitionGoals(definition,goals);if(issues.length)throw new CompetitionError("GOALS_REQUIRED",issues.map(i=>i.path+": "+i.message));
  return {activation:{goals,participants:selected.map(r=>({repId:r!.id,displayName:r!.displayName})),baselineReadTime:preciseTime(readTime),holidays} satisfies CompetitionActivation,baselines,selected};
}
function parseJournal(data:DocumentData,agencyId:string,acceptedAt:PreciseTime):JournalFact {
  if(data.agencyId!==agencyId||data.schemaVersion!==1||!["ACTIVITY","CUSTOM_COUNT","AVAILABILITY","HOLIDAY","LIFECYCLE"].includes(data.kind)||typeof data.entityKey!=="string"||
    (data.value!==null&&!object(data.value))||(typeof data.sourceVersion!=="number"&&typeof data.sourceVersion!=="string"))throw new CompetitionError("DATA_INVALID");
  if(data.kind==="HOLIDAY") {
    if(typeof data.dateKey!=="string"||!isCalendarDateKey(data.dateKey)||!data.value)throw new CompetitionError("DATA_INVALID");
    parseCalendarHoliday(data.dateKey,data.value,agencyId);
  } else {
    if(!validIdentityId(data.repId)||!data.value)throw new CompetitionError("DATA_INVALID");
    if(data.kind==="LIFECYCLE") {if(typeof data.value.eligible!=="boolean"||!object(data.value.user)||(data.value.rep!==null&&(!object(data.value.rep)||data.value.rep.agencyId!==agencyId)))throw new CompetitionError("DATA_INVALID");}
    else {
      if(typeof data.dateKey!=="string"||!isCalendarDateKey(data.dateKey))throw new CompetitionError("DATA_INVALID");
      if(data.kind==="ACTIVITY") {const row=parseStoredRow({fields:{rowJson:{stringValue:JSON.stringify(data.value)}}});if(row.date!==data.dateKey||row.activityOwnerRep.repId!==data.repId)throw new CompetitionError("DATA_INVALID");}
      if(data.kind==="AVAILABILITY")parseStoredCalendarAvailability(data.dateKey,data.value,agencyId,data.repId);
      if(data.kind==="CUSTOM_COUNT"&&(!validId(data.value.contestId)||!validVersion(data.value.definitionVersion)||!validVersion(data.value.version)||data.value.dateKey!==data.dateKey||!object(data.value.counts)||Object.entries(data.value.counts).some(([k,q])=>!validId(k)||typeof q!=="number"||!Number.isSafeInteger(q)||q<0)))throw new CompetitionError("DATA_INVALID");
    }
  }
  return {kind:data.kind,entityKey:data.entityKey,value:data.value,sourceVersion:data.sourceVersion,acceptedAt,
    ...(typeof data.repId==="string"?{repId:data.repId}:{}),...(typeof data.dateKey==="string"?{dateKey:data.dateKey}:{})};
}
/** Firestore createTime/updateTime are output-only database timestamps, comparable
 * with the activation readTime. REQUEST_TIME fields cannot safely prefilter this
 * history: their millisecond request-processing time may precede the commit.
 * Scan the agency journal, then scope by immutable creation metadata. Large-history
 * query optimization is deferred rather than weakening cutoff completeness.
 */
function journalFacts(docs:readonly {createTime?:unknown;updateTime?:unknown;data():DocumentData}[],agencyId:string,baseline:PreciseTime,boundary:PreciseTime):JournalFact[] {
  return docs.flatMap(doc=>{
    const acceptedAt=preciseTime(doc.createTime);
    if(compareTime(acceptedAt,baseline)<=0||compareTime(acceptedAt,boundary)>=0)return [];
    if(compareTime(acceptedAt,preciseTime(doc.updateTime))!==0)throw new CompetitionError("DATA_INVALID");
    const data=doc.data();
    if(data.kind==="SCORING_RULES"||data.kind==="CANCELLATION")return [];
    return [parseJournal(data,agencyId,acceptedAt)];
  });
}
async function compute(tx:Transaction,db:Firestore,actor:CompetitionActor,contest:StoredCompetition,boundary:PreciseTime,throughDate:string,overrideDefinition?:CompetitionDefinition) {
  if(!contest.activation)throw new CompetitionError("DATA_INVALID");
  const c=collections(db,actor.agencyId);
  const [baselineDocs,journalDocs]=await Promise.all([tx.get(c.contests.doc(contest.id).collection("baselines")),tx.get(c.journal)]);
  const baselines=baselineDocs.docs.map(doc=>doc.data() as CompetitionBaseline);
  if(baselines.length!==contest.activation.participants.length||baselines.some(b=>!contest.activation!.participants.some(p=>p.repId===b.repId)))throw new CompetitionError("DATA_INVALID");
  const controls=resolveCompetitionControls(contest,journalDocs.docs,boundary);
  if(controls.deactivated)throw new CompetitionError("CONFLICT",["This competition was deactivated."]);
  const definition=overrideDefinition??controls.definition;
  const events=journalFacts(journalDocs.docs,actor.agencyId,contest.activation.baselineReadTime,boundary);
  for(const event of events)if(event.kind==="CUSTOM_COUNT"&&event.value?.contestId===contest.id)parseCountRow({...event.value,agencyId:actor.agencyId,repId:event.repId},contest,event.repId!,event.dateKey!);
  const state=materializeCompetition(definition,contest.activation,baselines,events,boundary,throughDate,contest.id);
  const scores=scoreCompetition({definition,participants:state.participants,goals:contest.activation.goals,days:state.days,inputComplete:true,throughDate,allowNoEnabledScoring:!!overrideDefinition||controls.scoringVersion!==contest.definitionVersion});
  return {scores,definition,baselines,scoringVersion:controls.scoringVersion,participants:state.participants,excludedParticipantRepIds:state.excludedParticipantRepIds,hasAcceptedInputs:state.hasAcceptedInputs};
}
async function preservedResult(tx:Transaction,db:Firestore,actor:CompetitionActor,contest:StoredCompetition) {
  if(!contest.result)throw new CompetitionError("DATA_INVALID");
  if(typeof contest.result.cutoffAt!=="string"||contest.result.cutoffAt!==competitionCutoff(contest.definition.endDate).toISOString()||typeof contest.result.hasAcceptedInputs!=="boolean")throw new CompetitionError("DATA_INVALID");
  preciseTime(contest.result.finalizedAt);
  const docs=await tx.get(collections(db,actor.agencyId).contests.doc(contest.id).collection("resultChunks"));
  for(const doc of docs.docs){const data=doc.data();if(data.agencyId!==actor.agencyId||data.contestId!==contest.id||data.schemaVersion!==1)throw new CompetitionError("DATA_INVALID");}
  return parseCompetitionResult(contest.result.manifest,docs.docs.map(d=>d.data()));
}
function board(scores:CompetitionScoreResult,asOf:string,hasAcceptedInputs=false):CompetitionBoard {
  return {status:scores.status,rows:scores.status==="COMPUTABLE"?scores.standings:[],issues:scores.status==="COMPUTABLE"?[]:scores.issues,asOf,hasAcceptedInputs};
}
function receipt(tx:Transaction,db:Firestore,actor:CompetitionActor,commandId:string,fingerprint:string,result:object) {
  const c=collections(db,actor.agencyId),id=hash([actor.userId,commandId]);
  tx.set(db.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId),{hasCompetitionHistory:true,...(actor.role==="ADMIN"?{hasAdministrativeHistory:true}:{})},{merge:true});
  tx.create(c.requests.doc(id),{agencyId:actor.agencyId,actorUserId:actor.userId,commandId,fingerprint,result,acceptedAt:FieldValue.serverTimestamp()});
  tx.create(c.agency.collection("competitionAudit").doc(),{agencyId:actor.agencyId,actorUserId:actor.userId,commandId,fingerprint,result,acceptedAt:FieldValue.serverTimestamp()});
}
async function readCompetitionSnapshot(actor:CompetitionActor,contestId:string|undefined,selectedRepId:string|undefined,db:Firestore,now:Date,view?:CompetitionLeaderboardView):Promise<CompetitionSnapshot|CompetitionLeaderboardSnapshot> {
  if((contestId!==undefined&&!validId(contestId))||(selectedRepId!==undefined&&!validIdentityId(selectedRepId)))throw new CompetitionError("INVALID");
  return db.runTransaction(async tx=>{
    const ownRepId=await assertReader(tx,db,actor,false,now);if(selectedRepId&&actor.role!=="ADMIN"&&selectedRepId!==ownRepId)throw new CompetitionError("FORBIDDEN");
    if(selectedRepId&&actor.role==="ADMIN")await assertWorkingCalendarAuthority(tx,db,actor,selectedRepId,false,undefined,now);
    const c=collections(db,actor.agencyId);const epoch=await tx.get(db.doc(competitionEpochPath(actor.agencyId)));const readTime=preciseTime(epoch.readTime),today=getAgencyCalendarDate(timeDate(preciseTime(epoch.readTime)));
    const [docs,eligible,journalDocs,guards]=await Promise.all([tx.get(c.contests),actor.role==="ADMIN"?roster(tx,db,actor.agencyId):Promise.resolve([]),tx.get(c.journal),tx.get(c.deletedDrafts)]);
    const all=availableCompetitionDocs(docs.docs,guards.docs,actor.agencyId).map(doc=>{const contest=parseContest(doc.id,doc.data(),actor.agencyId);
      const boundary=contest.result?preciseTime(Timestamp.fromDate(competitionCutoff(contest.definition.endDate))):justAfter(readTime);
      const controls=resolveCompetitionControls(contest,journalDocs.docs,boundary);
      if(contest.result){
        const {definitionHash,scoringVersion}=contest.result;
        if(definitionHash===undefined&&scoringVersion===undefined){
          // Before control revisions existed, activation and finalization were the only post-draft version increments.
          if(contest.version!==contest.definitionVersion+2)throw new CompetitionError("DATA_INVALID");
        }else if(scoringVersion!==controls.scoringVersion||definitionHash!==competitionDefinitionHash(controls.definition))throw new CompetitionError("DATA_INVALID");
      }
      return {...contest,controls};});
    const visible=all.filter(d=>(actor.role==="ADMIN"||d.activation)&&(!d.controls.deactivated||d.id===contestId));
    const summaries=visible.filter(d=>!d.controls.deactivated).map(d=>summary(d,today,readTime)).sort((a,b)=>b.startDate.localeCompare(a.startDate)||a.id.localeCompare(b.id));
    const active=visible.filter(c=>summary(c,today).state==="ACTIVE");
    if(view==="current"&&active.length>1)throw new CompetitionError("DATA_INVALID");
    const selected=view==="current"?active[0]:contestId?visible.find(c=>c.id===contestId):visible.find(c=>summary(c,today).state==="ACTIVE")??visible.filter(c=>summary(c,today).state==="AWAITING_FINALIZATION").sort((a,b)=>b.definition.endDate.localeCompare(a.definition.endDate))[0]??visible.filter(c=>summary(c,today).state==="UPCOMING").sort((a,b)=>a.definition.startDate.localeCompare(b.definition.startDate))[0]??visible.filter(c=>!!c.result).sort((a,b)=>b.definition.endDate.localeCompare(a.definition.endDate))[0]??visible[0];
    if(contestId&&!selected)throw new CompetitionError("NOT_FOUND");
    async function detailFor(selected:typeof all[number]):Promise<CompetitionDetail> {
      let scores:CompetitionScoreResult={status:"NOT_COMPUTABLE",issues:[selected.controls?.deactivated?"This competition was deactivated without saved Results.":"Activate this draft to publish standings."],standings:[],privateScores:[]},excluded:string[]=[],hasAcceptedInputs=false;
      if(selected.result){const result=await preservedResult(tx,db,actor,selected);scores=result.scores;excluded=result.excludedParticipantRepIds;hasAcceptedInputs=selected.result.hasAcceptedInputs;}
      else if(selected.activation&&!selected.controls?.deactivated){const cutoff=preciseTime(Timestamp.fromDate(competitionCutoff(selected.definition.endDate)));const boundary=compareTime(readTime,cutoff)>=0?cutoff:justAfter(readTime);
        const computed=await compute(tx,db,actor,selected,boundary,today<selected.definition.endDate?today:selected.definition.endDate);scores=computed.scores;excluded=computed.excludedParticipantRepIds;hasAcceptedInputs=computed.hasAcceptedInputs;}
      const target=selectedRepId??ownRepId;const allowedTarget=actor.role==="ADMIN"||target===ownRepId?target:null;
      const cutoffTime=preciseTime(Timestamp.fromDate(competitionCutoff(selected.definition.endDate)));
      const currentBoard=board(scores,selected.result?.cutoffAt??timeDate(compareTime(readTime,cutoffTime)>0?cutoffTime:readTime).toISOString(),hasAcceptedInputs);
      const publicBoard=actor.role==="REP"&&currentBoard.status==="NOT_COMPUTABLE"?{...currentBoard,issues:["Scores are unavailable while required inputs are checked."]}:currentBoard;
      return {summary:summary(selected,today,readTime),definition:selected.controls?.definition??selected.definition,board:publicBoard,breakdown:scores.status==="COMPUTABLE"?scores.privateScores.find(s=>s.repId===allowedTarget)??null:null,
        goals:selected.activation?.goals.filter(g=>g.repId===allowedTarget)??[],result:selected.result?{cutoffAt:selected.result.cutoffAt,finalizedAt:timeDate(preciseTime(selected.result.finalizedAt)).toISOString(),board:currentBoard}:null,excludedParticipantRepIds:actor.role==="ADMIN"?excluded:[],participants:selected.activation?.participants??[]};
    }
    const context={agencyId:actor.agencyId,userId:actor.userId,ownRepId,isAdmin:actor.role==="ADMIN",today,eligibleReps:eligible.map(r=>({id:r.id,displayName:r.displayName}))};
    if(view==="last-week") {
      const window=previousCompetitionWeek(today);
      const matches=visible.filter(c=>c.definition.endDate>=window.startDate&&c.definition.endDate<=window.endDate);
      const finalized=matches.filter(c=>!!c.result).sort((a,b)=>a.definition.endDate.localeCompare(b.definition.endDate)||a.id.localeCompare(b.id));
      const results:CompetitionDetail[]=[];for(const contest of finalized)results.push(await detailFor(contest));
      return {...context,view,window,current:null,results,pending:matches.filter(c=>!!c.activation&&!c.controls.deactivated&&summary(c,today).state==="AWAITING_FINALIZATION").map(c=>summary(c,today,readTime))};
    }
    const detail=selected?await detailFor(selected):null;
    if(view==="current")return {...context,view,window:null,current:detail,results:[],pending:[]};
    return {...context,contests:summaries,selected:detail};
  });
}
export async function readCompetitions(actor:CompetitionActor,contestId?:string,selectedRepId?:string,db=getFirebaseAdminFirestore(),now=new Date()):Promise<CompetitionSnapshot> {
  return await readCompetitionSnapshot(actor,contestId,selectedRepId,db,now) as CompetitionSnapshot;
}
/** Discover all preserved Results without scoring a current contest, loading
 * every result payload, or exposing entrant-private daily facts. A selected
 * result still verifies its complete preserved payload through readCompetitions. */
export async function readCompetitionResults(actor:CompetitionActor,db=getFirebaseAdminFirestore(),now=new Date()):Promise<CompetitionResultsSnapshot> {
  return db.runTransaction(async tx=>{
    const ownRepId=await assertReader(tx,db,actor,false,now),c=collections(db,actor.agencyId);
    const [docs,guards]=await Promise.all([tx.get(c.contests),tx.get(c.deletedDrafts)]);
    const today=getAgencyCalendarDate(timeDate(preciseTime(docs.readTime)));
    const results=availableCompetitionDocs(docs.docs,guards.docs,actor.agencyId).flatMap(doc=>{
      const raw=doc.data();if(raw.result===null||raw.result===undefined)return [];
      const contest=parseContest(doc.id,raw,actor.agencyId),result=contest.result!;
      if(!contest.activation||!validCompetitionResultManifest(result.manifest)||typeof result.hasAcceptedInputs!=="boolean"||
        result.cutoffAt!==competitionCutoff(contest.definition.endDate).toISOString()||
        compareTime(preciseTime(result.finalizedAt),preciseTime(Timestamp.fromDate(competitionCutoff(contest.definition.endDate))))<0||
        (result.scoringVersion===undefined?contest.version!==contest.definitionVersion+2:result.scoringVersion>=contest.version))throw new CompetitionError("DATA_INVALID");
      return [summary(contest,today)];
    }).sort((a,b)=>b.endDate.localeCompare(a.endDate)||a.id.localeCompare(b.id));
    return {agencyId:actor.agencyId,userId:actor.userId,ownRepId,isAdmin:actor.role==="ADMIN",today,results};
  });
}
export async function readCompetitionLeaderboard(actor:CompetitionActor,view:CompetitionLeaderboardView,selectedRepId?:string,db=getFirebaseAdminFirestore(),now=new Date()):Promise<CompetitionLeaderboardSnapshot> {
  if(view!=="current"&&view!=="last-week")throw new CompetitionError("INVALID");
  return await readCompetitionSnapshot(actor,undefined,selectedRepId,db,now,view) as CompetitionLeaderboardSnapshot;
}
/** Server-only accepted configuration copy. Templates never become dependencies of the source contest. */
export async function readAcceptedCompetitionRules(tx:Transaction,db:Firestore,actor:CompetitionActor,contestId:string,expectedVersion:number):Promise<CompetitionDefinition> {
  const c=collections(db,actor.agencyId);
  const [epoch,doc,journal,guard]=await Promise.all([tx.get(db.doc(competitionEpochPath(actor.agencyId))),tx.get(c.contests.doc(contestId)),tx.get(c.journal),tx.get(c.deletedDrafts.doc(contestId))]);
  if(deletedDraftVersion(contestId,guard.data(),actor.agencyId)!==null)throw new CompetitionError("NOT_FOUND");
  if(!doc.exists)throw new CompetitionError("NOT_FOUND");
  const contest=parseContest(doc.id,doc.data(),actor.agencyId);
  if(contest.version!==expectedVersion)throw new CompetitionError("CONFLICT");
  const boundary=contest.result?preciseTime(Timestamp.fromDate(competitionCutoff(contest.definition.endDate))):justAfter(preciseTime(epoch.readTime));
  const controls=resolveCompetitionControls(contest,journal.docs,boundary);
  if(controls.deactivated)throw new CompetitionError("CONFLICT");
  if(contest.result&&((contest.result.definitionHash===undefined&&contest.result.scoringVersion===undefined)?
    contest.version!==contest.definitionVersion+2:
    contest.result.scoringVersion!==controls.scoringVersion||contest.result.definitionHash!==competitionDefinitionHash(controls.definition)))throw new CompetitionError("DATA_INVALID");
  return structuredClone(controls.definition);
}
type PendingControlOutcome = { controlAcceptance: true; controlFactId: string; contestId: string; version: number;
  controlAction: "SAVE_SCORING" | "DEACTIVATE"; replayed: boolean };
function controlPhaseAllowed(contest: StoredCompetition, readTime: PreciseTime, action: "SAVE_SCORING" | "DEACTIVATE") {
  return compareTime(readTime,preciseTime(Timestamp.fromDate(competitionPhaseEnd(contest.definition.endDate))))<0 &&
    (action==="DEACTIVATE" || compareTime(readTime,preciseTime(Timestamp.fromDate(competitionWindowStart(contest.definition.startDate))))>=0);
}
function scoringPreviewToken(actor:CompetitionActor,contest:StoredCompetition,definition:CompetitionDefinition,epoch:{data():DocumentData|undefined;readTime:Timestamp}) {
  const epochVersion=epoch.data()?.version??0;
  if(!Number.isSafeInteger(epochVersion)||epochVersion<0)throw new CompetitionError("DATA_INVALID");
  // This is a freshness/CAS fingerprint, not authority or a credential. Every save rechecks current server authority.
  return hash([actor.agencyId,actor.userId,contest.id,contest.version,definition,epochVersion,getAgencyCalendarDate(timeDate(preciseTime(epoch.readTime)))]);
}
async function resolveControlOutcome(actor:CompetitionActor,pending:PendingControlOutcome,db:Firestore):Promise<CompetitionMutationResult> {
  try {
  const snapshot=await collections(db,actor.agencyId).journal.doc(pending.controlFactId).get();
  if(!snapshot.exists)throw new CompetitionError("UNAVAILABLE");
  const fact=parseCompetitionControlFact(snapshot as unknown as Parameters<typeof parseCompetitionControlFact>[0],actor.agencyId);
  if(fact.contestId!==pending.contestId||fact.version!==pending.version||fact.action!==pending.controlAction||fact.actorUserId!==actor.userId)throw new CompetitionError("DATA_INVALID");
  if(!controlFactInPhase(fact))return {ok:false,reason:"INVALID",message:"The competition period ended before this change was accepted.",
    issues:["The competition period ended before this change was accepted. It was not applied."],receiptOutcome:"NOT_ACCEPTED"};
  return {ok:true,contestId:pending.contestId,version:pending.version,replayed:pending.replayed};
  } catch { throw new CompetitionError("UNAVAILABLE",["The original competition change could not yet be confirmed. Keep it pending and retry the original request."]); }
}
export async function previewCompetitionScoring(actor:CompetitionActor,input:unknown,db=getFirebaseAdminFirestore(),now=new Date()):Promise<CompetitionScoringPreview> {
  const request=parseCompetitionScoringPreview(input);
  return db.runTransaction(async tx=>{
    await assertReader(tx,db,actor,true,now);
    const c=collections(db,actor.agencyId),[epoch,doc,guard]=await Promise.all([tx.get(db.doc(competitionEpochPath(actor.agencyId))),tx.get(c.contests.doc(request.contestId)),tx.get(c.deletedDrafts.doc(request.contestId))]);
    if(deletedDraftVersion(request.contestId,guard.data(),actor.agencyId)!==null)throw new CompetitionError("NOT_FOUND");
    if(!doc.exists)throw new CompetitionError("NOT_FOUND");const current=parseContest(doc.id,doc.data(),actor.agencyId);
    if(current.version!==request.expectedVersion)throw new CompetitionError("CONFLICT");
    if(!current.activation||current.result||!controlPhaseAllowed(current,preciseTime(epoch.readTime),"SAVE_SCORING"))throw new CompetitionError("CONFLICT",["Only an Active competition can change scoring."]);
    const issues=validateCompetitionScoringRevision(current.definition,request.definition);if(issues.length)throw new CompetitionError("INVALID",issues.map(i=>i.message));
    const boundary=justAfter(preciseTime(epoch.readTime)),today=getAgencyCalendarDate(timeDate(preciseTime(epoch.readTime)));
    const before=await compute(tx,db,actor,current,boundary,today);
    const goals=validateCompetitionGoals(request.definition,current.activation.goals,before.participants.map(p=>p.repId));
    if(goals.length)throw new CompetitionError("GOALS_REQUIRED",goals.map(i=>i.path+": "+i.message));
    assertCompetitionTechnicalBudget(request.definition,current.activation,before.baselines);
    const after=await compute(tx,db,actor,current,boundary,today,request.definition);
    if(before.scores.status!=="COMPUTABLE"||after.scores.status!=="COMPUTABLE")throw new CompetitionError("DATA_INVALID",before.scores.status!=="COMPUTABLE"?before.scores.issues:after.scores.status!=="COMPUTABLE"?after.scores.issues:[]);
    const asOf=timeDate(preciseTime(epoch.readTime)).toISOString();
    return {contestId:current.id,version:current.version,previewToken:scoringPreviewToken(actor,current,request.definition,epoch),definition:request.definition,
      currentBoard:board(before.scores,asOf,before.hasAcceptedInputs),proposedBoard:board(after.scores,asOf,after.hasAcceptedInputs),
      participants:current.activation.participants,excludedParticipantRepIds:before.excludedParticipantRepIds,startDate:current.definition.startDate,endDate:current.definition.endDate};
  });
}
export async function mutateCompetition(actor:CompetitionActor,input:unknown,db=getFirebaseAdminFirestore(),now=new Date()) {
  const command=parseCompetitionCommand(input);const id=command.contestId??randomUUID();const fingerprint=hash(command);
  const outcome=await db.runTransaction<CompetitionMutationResult|PendingControlOutcome>(async tx=>{
    await assertReader(tx,db,actor,true,now);if(command.action==="FINALIZE")await assertActorInTransaction(tx,db,actor,["MANAGE_COMPETITION_FINALIZATION","VIEW_COMPETITION_AUDIT","VIEW_AUDIT_LOG"]);
    const c=collections(db,actor.agencyId);const ref=c.contests.doc(id);const [epoch,doc,priorRequest,guardDoc]=await Promise.all([tx.get(db.doc(competitionEpochPath(actor.agencyId))),tx.get(ref),tx.get(c.requests.doc(hash([actor.userId,command.commandId]))),tx.get(c.deletedDrafts.doc(id))]);
    const deletedVersion=deletedDraftVersion(id,guardDoc.data(),actor.agencyId);
    if(priorRequest.exists){const prior=priorRequest.data()!;if(prior.actorUserId!==actor.userId||prior.fingerprint!==fingerprint||!object(prior.result))throw new CompetitionError("CONFLICT");
      if(prior.result.controlAcceptance===true){if(deletedVersion!==null)throw new CompetitionError("CONFLICT");if(!validId(prior.result.controlFactId)||prior.result.contestId!==id||!validVersion(prior.result.version)||
        (prior.result.controlAction!=="SAVE_SCORING"&&prior.result.controlAction!=="DEACTIVATE"))throw new CompetitionError("DATA_INVALID");return {...prior.result,replayed:true} as PendingControlOutcome;}
      if(typeof prior.result.ok!=="boolean")throw new CompetitionError("DATA_INVALID");
      if(prior.result.ok&&(command.action==="SAVE_DRAFT"||command.action==="DELETE_DRAFT")) {
        const original=prior.result;if(!validId(original.contestId)||!validVersion(original.version)||command.contestId!==undefined&&original.contestId!==command.contestId)throw new CompetitionError("DATA_INVALID");
        // SAVE_DRAFT historically allowed server-generated IDs. Reconcile the
        // accepted ID, never the new random candidate ID of this replay.
        const [acceptedDoc,acceptedGuard]=original.contestId===id?[doc,guardDoc]:await Promise.all([tx.get(c.contests.doc(original.contestId)),tx.get(c.deletedDrafts.doc(original.contestId))]);
        const terminal=deletedDraftVersion(original.contestId,acceptedGuard.data(),actor.agencyId);
        const current:CompetitionCurrentState=terminal!==null?{state:"DELETED",version:terminal}:
          acceptedDoc.exists?{state:"AVAILABLE",version:parseContest(acceptedDoc.id,acceptedDoc.data(),actor.agencyId).version}:(()=>{throw new CompetitionError("DATA_INVALID");})();
        if(current.state==="AVAILABLE"&&current.version<original.version||command.action==="DELETE_DRAFT"&&current.state!=="DELETED")throw new CompetitionError("DATA_INVALID");
        return {...original,replayed:true,current} as CompetitionMutationResult;
      }
      if(prior.result.ok&&deletedVersion!==null)throw new CompetitionError("CONFLICT");
      return {...prior.result,replayed:true} as CompetitionMutationResult;}
    const reject=(reason:"INVALID"|"CONFLICT"|"GOALS_REQUIRED"|"NOT_DUE"|"OVERLAP",issues:string[]=[],blockingCompetition?:CompetitionActivationBlocker)=>{
      const result={ok:false as const,reason,message:issues[0]??"This original competition request was not accepted.",receiptOutcome:"NOT_ACCEPTED" as const,issues,...(blockingCompetition?{blockingCompetition}:{})};
      receipt(tx,db,actor,command.commandId,fingerprint,result);return result;
    };
    if(deletedVersion!==null)return reject("CONFLICT",["This draft was deleted. Start a new competition instead."]);
    const current=doc.exists?parseContest(id,doc.data(),actor.agencyId):null;
    if(command.action==="FINALIZE"&&current?.result)return {ok:true as const,contestId:id,version:current.version,replayed:true};
    if((current?.version??null)!==command.expectedVersion)return reject("CONFLICT");
    const version=(current?.version??0)+1;let next:StoredCompetition;
    if(command.action==="SAVE_DRAFT") {
      if(current?.activation||current?.result)return reject("CONFLICT");
      next={schemaVersion:1,id,agencyId:actor.agencyId,version,definitionVersion:version,definition:command.definition,activation:null,result:null};
      tx.set(ref,{...next,updatedAt:FieldValue.serverTimestamp(),updatedByUserId:actor.userId});
    } else if(command.action==="DELETE_DRAFT") {
      const raw=doc.data();
      if(!current||current.activation||current.result||current.version!==current.definitionVersion||
        raw?.activatedAt!==undefined||raw?.activatedByUserId!==undefined||raw?.finalizedByUserId!==undefined)
        return reject("CONFLICT",["Only a never-activated draft can be deleted."]);
      const [baselines,counts,resultChunks,history,requests]=await Promise.all([
        tx.get(ref.collection("baselines").limit(1)),tx.get(ref.collection("counts").limit(1)),tx.get(ref.collection("resultChunks").limit(1)),tx.get(c.journal),tx.get(c.requests)]);
      const linkedHistory=history.docs.some(item=>{const fact=item.data();
        if(object(fact.value)&&fact.value.contestId===id)return true;
        // Native rep/date facts remain independent even if a contest happens
        // to share a Rep ID. Unknown explicitly contest-keyed history is protected.
        if(["ACTIVITY","AVAILABILITY","HOLIDAY","LIFECYCLE"].includes(fact.kind))return false;
        return fact.entityKey===id||typeof fact.entityKey==="string"&&fact.entityKey.startsWith(id+":");});
      const linkedControl=requests.docs.some(item=>{const result=item.data().result;return object(result)&&result.controlAcceptance===true&&result.contestId===id;});
      if(!baselines.empty||!counts.empty||!resultChunks.empty||linkedHistory||linkedControl)
        return reject("CONFLICT",["This draft has protected competition history and cannot be deleted."]);
      // All dependency/authority/CAS reads precede the atomic removal. No
      // settings snapshot, score payload, Activity or template cascade remains.
      tx.create(c.deletedDrafts.doc(id),{schemaVersion:1,id,agencyId:actor.agencyId,state:"DELETED",version,
        actorUserId:actor.userId,commandId:command.commandId,fingerprint,acceptedAt:FieldValue.serverTimestamp()});
      tx.delete(ref);
      tx.set(db.doc(competitionEpochPath(actor.agencyId)),{version:FieldValue.increment(1)},{merge:true});
    } else if(command.action==="ACTIVATE") {
      if(!current||current.activation)return reject("CONFLICT");
      if(compareTime(preciseTime(epoch.readTime),preciseTime(Timestamp.fromDate(competitionCutoff(current.definition.endDate))))>=0)return reject("INVALID",["This contest's correction cutoff has passed. Choose a current or future window."]);
      const [all,controlDocs,guards]=await Promise.all([tx.get(c.contests),tx.get(c.journal),tx.get(c.deletedDrafts)]);
      const overlap=availableCompetitionDocs(all.docs,guards.docs,actor.agencyId).map(d=>parseContest(d.id,d.data(),actor.agencyId)).find(other=>other.id!==id&&other.activation&&
        !resolveCompetitionControls(other,controlDocs.docs,justAfter(preciseTime(epoch.readTime))).deactivated&&
        other.definition.startDate<=current.definition.endDate&&other.definition.endDate>=current.definition.startDate);
      if(overlap)return reject("OVERLAP",[],{id:overlap.id,name:overlap.definition.name,startDate:overlap.definition.startDate,endDate:overlap.definition.endDate});
      let captured;try{assertCompetitionTechnicalBudget(current.definition);captured=await captureActivation(tx,db,actor,current.definition,epoch.readTime);assertCompetitionTechnicalBudget(current.definition,captured.activation,captured.baselines);}catch(error){if(error instanceof CompetitionError&&(error.reason==="GOALS_REQUIRED"||error.reason==="INVALID"))return reject(error.reason,error.issues);throw error;}
      next={...current,version,activation:captured.activation};
      for(const baseline of captured.baselines)tx.create(ref.collection("baselines").doc(baseline.repId),baseline);
      for(const rep of captured.selected){tx.set(db.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(rep!.id),{hasCompetitionHistory:true},{merge:true});tx.set(db.collection(AGENCY_SETUP_COLLECTIONS.users).doc(rep!.userId),{hasCompetitionHistory:true},{merge:true});}
      tx.set(db.doc(competitionEpochPath(actor.agencyId)),{version:FieldValue.increment(1)},{merge:true});
      tx.set(ref,{...next,activatedAt:FieldValue.serverTimestamp(),activatedByUserId:actor.userId});
    } else if(command.action==="SAVE_SCORING"||command.action==="DEACTIVATE") {
      if(!current?.activation||current.result||!controlPhaseAllowed(current,preciseTime(epoch.readTime),command.action))return reject("CONFLICT",["This competition is no longer in the permitted phase."]);
      const controlDocs=await tx.get(c.journal),controls=resolveCompetitionControls(current,controlDocs.docs,justAfter(preciseTime(epoch.readTime)));
      if(controls.deactivated)return reject("CONFLICT",["This competition was already deactivated."]);
      if(command.action==="SAVE_SCORING") {
        const issues=validateCompetitionScoringRevision(current.definition,command.definition);if(issues.length)return reject("INVALID",issues.map(i=>i.message));
        if(scoringPreviewToken(actor,current,command.definition,epoch)!==command.previewToken)return reject("CONFLICT",["Competition inputs changed. Preview the scoring again before saving."]);
        const before=await compute(tx,db,actor,current,justAfter(preciseTime(epoch.readTime)),getAgencyCalendarDate(timeDate(preciseTime(epoch.readTime))));
        const goals=validateCompetitionGoals(command.definition,current.activation.goals,before.participants.map(p=>p.repId));if(goals.length)return reject("GOALS_REQUIRED",goals.map(i=>i.path+": "+i.message));
        try{assertCompetitionTechnicalBudget(command.definition,current.activation,before.baselines);}catch(error){if(error instanceof CompetitionError&&error.reason==="INVALID")return reject("INVALID",error.issues);throw error;}
        const after=await compute(tx,db,actor,current,justAfter(preciseTime(epoch.readTime)),getAgencyCalendarDate(timeDate(preciseTime(epoch.readTime))),command.definition);
        if(before.scores.status!=="COMPUTABLE"||after.scores.status!=="COMPUTABLE")throw new CompetitionError("DATA_INVALID");
      }
      const controlFactId=appendCompetitionJournal(tx,db,{kind:command.action==="SAVE_SCORING"?"SCORING_RULES":"CANCELLATION",agencyId:actor.agencyId,
        entityKey:id,value:{contestId:id,startDate:current.definition.startDate,endDate:current.definition.endDate,version,expectedVersion:current.version,
          definitionVersion:current.definitionVersion,...(command.action==="SAVE_SCORING"?{definition:command.definition}:{})},actorUserId:actor.userId,sourceVersion:version});
      // This reserves the CAS version only. The original definition is never overwritten by a provisional/request-time outcome.
      tx.set(ref,{...current,version,updatedAt:FieldValue.serverTimestamp(),updatedByUserId:actor.userId});
      const pending:PendingControlOutcome={controlAcceptance:true,controlFactId,contestId:id,version,controlAction:command.action,replayed:false};
      receipt(tx,db,actor,command.commandId,fingerprint,pending);return pending;
    } else {
      if(!current?.activation)return reject("CONFLICT");
      if(current.result)return {ok:true as const,contestId:id,version:current.version,replayed:true};
      const cutoff=competitionCutoff(current.definition.endDate);if(compareTime(preciseTime(epoch.readTime),preciseTime(Timestamp.fromDate(cutoff)))<0)return reject("NOT_DUE");
      const computed=await compute(tx,db,actor,current,preciseTime(Timestamp.fromDate(cutoff)),current.definition.endDate);
      if(computed.scores.status!=="COMPUTABLE")throw new CompetitionError("DATA_INVALID",computed.scores.issues);
      const packed=serializeCompetitionResult({scores:computed.scores,excludedParticipantRepIds:computed.excludedParticipantRepIds});
      for(const chunk of packed.chunks)tx.create(ref.collection("resultChunks").doc(String(chunk.index).padStart(4,"0")),{schemaVersion:1,agencyId:actor.agencyId,contestId:id,...chunk});
      next={...current,version,result:{finalizedAt:FieldValue.serverTimestamp() as unknown as Timestamp,cutoffAt:cutoff.toISOString(),manifest:packed.manifest,hasAcceptedInputs:computed.hasAcceptedInputs,definitionHash:competitionDefinitionHash(computed.definition),scoringVersion:computed.scoringVersion}};
      tx.set(ref,{...next,finalizedByUserId:actor.userId});
    }
    const result={ok:true as const,contestId:id,version,replayed:false,...(command.action==="SAVE_DRAFT"||command.action==="DELETE_DRAFT"?
      {current:{state:command.action==="DELETE_DRAFT"?"DELETED" as const:"AVAILABLE" as const,version}}:{})};receipt(tx,db,actor,command.commandId,fingerprint,result);return result;
  });
  const result="controlAcceptance" in outcome?await resolveControlOutcome(actor,outcome,db):outcome;
  if(result.ok===false)throw new CompetitionError(result.reason,result.issues??[],result.receiptOutcome,result.blockingCompetition);
  return result;
}

async function excludedBeforeStart(tx:Transaction,db:Firestore,actor:CompetitionActor,contest:StoredCompetition,boundary:PreciseTime):Promise<Set<string>> {
  if(!contest.activation)return new Set();
  const docs=await tx.get(collections(db,actor.agencyId).journal);
  const excluded=new Set<string>();
  for(const event of journalFacts(docs.docs,actor.agencyId,contest.activation.baselineReadTime,boundary))if(event.kind==="LIFECYCLE"&&event.repId&&event.value?.eligible===false&&getAgencyCalendarDate(timeDate(event.acceptedAt))<contest.definition.startDate)excluded.add(event.repId);
  return excluded;
}
function parseCountRow(data:DocumentData,contest:StoredCompetition,repId:string,dateKey:string):CompetitionCountRow {
  const fields=contest.definition.metrics.filter(m=>m.kind==="CUSTOM").map(m=>m.id);
  const originallyRequired=contest.definition.metrics.filter(m=>m.kind==="CUSTOM"&&m.enabled).map(m=>m.id);
  if(data.agencyId!==contest.agencyId||data.repId!==repId||data.contestId!==contest.id||data.definitionVersion!==contest.definitionVersion||data.dateKey!==dateKey||!validVersion(data.version)||!object(data.counts)||
    originallyRequired.some(k=>!(k in data.counts))||Object.keys(data.counts).some(k=>!fields.includes(k))||Object.values(data.counts).some(q=>typeof q!=="number"||!Number.isSafeInteger(q)||q<0))throw new CompetitionError("DATA_INVALID");
  // Known original inapplicability becomes a derived zero, never a persisted backfill or synthetic row.
  return {contestId:contest.id,definitionVersion:data.definitionVersion,dateKey,counts:Object.fromEntries(fields.map(id=>[id,(data.counts as Record<string,number>)[id]??0])),version:data.version};
}
export async function readCompetitionActivity(actor:CompetitionActor,monthKey:string,targetRepId?:string,db=getFirebaseAdminFirestore(),now=new Date()):Promise<CompetitionActivitySnapshot> {
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(monthKey)||monthKey>getAgencyCalendarDate(now).slice(0,7))throw new CompetitionError("INVALID");
  return db.runTransaction(async tx=>{
    const repId=await assertWorkingCalendarAuthority(tx,db,actor,actor.role==="REP"?undefined:targetRepId,false,undefined,now);if(targetRepId&&targetRepId!==repId)throw new CompetitionError("FORBIDDEN");const c=collections(db,actor.agencyId);const epoch=await tx.get(db.doc(competitionEpochPath(actor.agencyId)));const [docs,controlDocs,guards]=await Promise.all([tx.get(c.contests),tx.get(c.journal),tx.get(c.deletedDrafts)]);const authoritativeNow=timeDate(preciseTime(epoch.readTime)),today=getAgencyCalendarDate(authoritativeNow),window=getActivityEditWindow(authoritativeNow)!;
    const contests:CompetitionActivitySnapshot["contests"]=[],rows:CompetitionCountRow[]=[];
    for(const doc of availableCompetitionDocs(docs.docs,guards.docs,actor.agencyId)){const contest=parseContest(doc.id,doc.data(),actor.agencyId);if(!contest.activation||!contest.activation.participants.some(p=>p.repId===repId)||contest.definition.endDate<monthKey+"-01"||contest.definition.startDate>monthKey+"-31")continue;
      if((await excludedBeforeStart(tx,db,actor,contest,justAfter(preciseTime(epoch.readTime)))).has(repId))continue;
      const controls=resolveCompetitionControls(contest,controlDocs.docs,justAfter(preciseTime(epoch.readTime)));
      const fields=contest.definition.metrics.filter(m=>m.kind==="CUSTOM").map(m=>({id:m.id,name:m.name,definition:m.definition}));if(!fields.length)continue;
      const countDocs=await tx.get(c.contests.doc(contest.id).collection("counts").where("repId","==",repId));
      for(const saved of countDocs.docs){const data=saved.data();if(typeof data.dateKey!=="string")throw new CompetitionError("DATA_INVALID");if(data.dateKey.startsWith(monthKey))rows.push(parseCountRow(data,contest,repId,data.dateKey));}
      contests.push({id:contest.id,name:contest.definition.name,startDate:contest.definition.startDate,endDate:contest.definition.endDate,definitionVersion:contest.definitionVersion,
        showInTable:!controls.deactivated&&today>=contest.definition.startDate&&authoritativeNow<competitionCutoff(contest.definition.endDate)&&!contest.result,fields});
    }
    return {agencyId:actor.agencyId,userId:actor.userId,repId,monthKey,today,firstEditableDay:window.firstEditableDay,isAdmin:actor.role==="ADMIN",contests,rows};
  });
}
export async function mutateCompetitionCounts(actor:CompetitionActor,input:unknown,db=getFirebaseAdminFirestore(),now=new Date()) {
  const command=parseCountCommand(input);
  const outcome=await db.runTransaction<CompetitionCountMutationResult>(async tx=>{
    const repId=await assertWorkingCalendarAuthority(tx,db,actor,command.repId,false,undefined,now);const c=collections(db,actor.agencyId),ref=c.contests.doc(command.contestId);
    const rowRef=ref.collection("counts").doc(repId+"_"+command.dateKey),receiptRef=c.requests.doc(hash([actor.userId,command.commandId]));
    const availabilityRef=c.agency.collection(WORKING_CALENDAR_COLLECTIONS.calendars).doc(repId).collection(WORKING_CALENDAR_COLLECTIONS.availability).doc(command.dateKey);
    const [doc,rowDoc,priorRequest,availabilityDoc,epoch,guard]=await Promise.all([tx.get(ref),tx.get(rowRef),tx.get(receiptRef),tx.get(availabilityRef),tx.get(db.doc(competitionEpochPath(actor.agencyId))),tx.get(c.deletedDrafts.doc(command.contestId))]);
    if(deletedDraftVersion(command.contestId,guard.data(),actor.agencyId)!==null)throw new CompetitionError("NOT_FOUND");
    if(!doc.exists)throw new CompetitionError("NOT_FOUND");const contest=parseContest(doc.id,doc.data(),actor.agencyId);
    const fingerprint=hash({...command,repId,counts:orderedCounts(command.counts)});
    if(priorRequest.exists){const prior=priorRequest.data()!;if(prior.actorUserId!==actor.userId||prior.fingerprint!==fingerprint||!object(prior.result))throw new CompetitionError("CONFLICT");
      if(prior.result.ok===true){if(!object(prior.result.row))throw new CompetitionError("DATA_INVALID");return {...prior.result,row:parseCountRow({...prior.result.row,agencyId:actor.agencyId,repId},contest,repId,command.dateKey),replayed:true} as CompetitionCountMutationResult;}
      return {...prior.result,replayed:true} as CompetitionCountMutationResult;}
    const reject=(reason:"INVALID"|"CONFLICT"|"OOO")=>{
      const result={ok:false as const,reason,message:"This original count request was not accepted.",receiptOutcome:"NOT_ACCEPTED" as const};
      receipt(tx,db,actor,command.commandId,fingerprint,result);return result;
    };
    if(command.dateKey>getAgencyCalendarDate(now))throw new CompetitionError("INVALID");
    await assertWorkingCalendarAuthority(tx,db,actor,command.repId,true,command.dateKey,now);
    if(!contest.activation||contest.definitionVersion!==command.definitionVersion||!contest.activation.participants.some(p=>p.repId===repId)||command.dateKey<contest.definition.startDate||command.dateKey>contest.definition.endDate)return reject("INVALID");
    if((await excludedBeforeStart(tx,db,actor,contest,justAfter(preciseTime(epoch.readTime)))).has(repId))throw new CompetitionError("FORBIDDEN");
    const fields=contest.definition.metrics.filter(m=>m.kind==="CUSTOM").map(m=>m.id),requiredFields=contest.definition.metrics.filter(m=>m.kind==="CUSTOM"&&m.enabled).map(m=>m.id);
    if(Object.keys(command.counts).some(k=>!fields.includes(k))||requiredFields.some(k=>!(k in command.counts)))return reject("INVALID");
    const controlDocs=await tx.get(c.journal),controls=resolveCompetitionControls(contest,controlDocs.docs,justAfter(preciseTime(epoch.readTime)));
    const rawPriorCounts=rowDoc.exists&&object(rowDoc.data()!.counts)?rowDoc.data()!.counts as Record<string,number>:null;
    if(controls.deactivated&&(!rawPriorCounts||Object.entries(command.counts).some(([field,q])=>!(field in rawPriorCounts)&&q!==0)))return reject("INVALID");
    const availability=availabilityDoc.exists?parseStoredCalendarAvailability(availabilityDoc.id,availabilityDoc.data(),actor.agencyId,repId):null;if(availability?.workingHours===0)return reject("OOO");
    const prior=rowDoc.exists?parseCountRow(rowDoc.data()!,contest,repId,command.dateKey):null;if((prior?.version??null)!==command.expectedVersion)return reject("CONFLICT");
    const counts=controls.deactivated?Object.fromEntries(Object.entries(command.counts).filter(([field])=>Object.hasOwn(rawPriorCounts!,field))):command.counts;
    const storedRow:CompetitionCountRow={contestId:contest.id,definitionVersion:contest.definitionVersion,dateKey:command.dateKey,counts:orderedCounts(counts),version:(prior?.version??0)+1};
    const row=parseCountRow({...storedRow,agencyId:actor.agencyId,repId},contest,repId,command.dateKey);
    tx.set(rowRef,{...storedRow,agencyId:actor.agencyId,repId,actorUserId:actor.userId,actorLane:command.repId===undefined?"OWN_REP":"ADMIN_AMENDMENT",acceptedAt:FieldValue.serverTimestamp()});
    appendCompetitionJournal(tx,db,{kind:"CUSTOM_COUNT",agencyId:actor.agencyId,repId,dateKey:command.dateKey,entityKey:contest.id+":"+repId+":"+command.dateKey,value:{...storedRow},actorUserId:actor.userId,sourceVersion:storedRow.version});
    tx.set(db.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(repId),{hasCompetitionHistory:true},{merge:true});
    if(command.repId===undefined)tx.set(db.collection(AGENCY_SETUP_COLLECTIONS.users).doc(actor.userId),{hasCompetitionHistory:true},{merge:true});
    const result={ok:true as const,row,replayed:false};receipt(tx,db,actor,command.commandId,fingerprint,result);return result;
  });
  if(outcome.ok===false)throw new CompetitionError(outcome.reason,outcome.issues??[],outcome.receiptOutcome);
  return outcome;
}
