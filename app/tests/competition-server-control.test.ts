import test from "node:test";
import assert from "node:assert/strict";
import { competitionCutoff, compareTime, datesInWindow, materializeCompetition, parseCompetitionCommand, parseCountCommand, stateFor,
  type CompetitionActivation, type CompetitionBaseline, type JournalFact } from "../src/server/competition/control";
import type { CompetitionDefinition } from "../src/competition/domain";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
const requireForBudget=createRequire(import.meta.url);
const compiled=resolve(process.cwd(),"node_modules/next/dist/compiled");
process.env.NODE_PATH=process.env.NODE_PATH?compiled+delimiter+process.env.NODE_PATH:compiled;
(requireForBudget("node:module") as {Module:{_initPaths():void}}).Module._initPaths();
const budget=import("../src/server/competition/technical-budget");

const definition:CompetitionDefinition={name:"Calls",startDate:"2026-10-26",endDate:"2026-10-27",participantRepIds:["rep-a"],pyramidBonusEnabled:false,
  metrics:[{id:"calls",kind:"STANDARD",metricId:"CALLS",name:"Calls",definition:"Calls",mode:"UNIT",points:"0.25",multiplier:"1",factor:"1",enabled:true,showOnBoard:true}]};
const t=(value:string,nanos=0)=>({seconds:Math.floor(Date.parse(value)/1000),nanoseconds:nanos});
const activation:CompetitionActivation={participants:[{repId:"rep-a",displayName:"A"}],goals:[],baselineReadTime:t("2026-10-25T12:00:00Z"),holidays:{}};
const baseline:CompetitionBaseline={repId:"rep-a",displayName:"A",hireDate:"2026-01-01",eligible:true,activity:{"2026-10-26":{calls:100}},availability:{}};
function fact(kind:string,value:Record<string,unknown>,accepted:string,version=1,nanos=0):JournalFact{return {kind,value,repId:"rep-a",dateKey:"2026-10-26",entityKey:kind+":rep-a:2026-10-26",sourceVersion:version,acceptedAt:t(accepted,nanos)};}
function materialize(events:JournalFact[],end="2026-10-28T17:00:00Z",baselines=[baseline]) {return materializeCompetition(definition,activation,baselines,events,t(end),"2026-10-27","contest-a");}

test("custom cutoff is noon Chicago on next calendar day across both DST changes",()=>{
  assert.equal(competitionCutoff("2026-03-07").toISOString(),"2026-03-08T17:00:00.000Z");
  assert.equal(competitionCutoff("2026-10-31").toISOString(),"2026-11-01T18:00:00.000Z");
  assert.equal(competitionCutoff("2026-12-31").toISOString(),"2027-01-01T18:00:00.000Z");
});
test("agency date window is inclusive across month and leap-year boundaries",()=>{
  assert.deepEqual(datesInWindow("2028-02-28","2028-03-01"),["2028-02-28","2028-02-29","2028-03-01"]);
});
test("state derives from authoritative agency date and preserved activation/result",()=>{
  assert.equal(stateFor(definition,false,false,"2026-10-26"),"DRAFT");
  assert.equal(stateFor(definition,true,false,"2026-10-25"),"UPCOMING");
  assert.equal(stateFor(definition,true,false,"2026-10-27"),"ACTIVE");
  assert.equal(stateFor(definition,true,false,"2026-10-28"),"AWAITING_FINALIZATION");
  assert.equal(stateFor(definition,true,true,"2026-10-28"),"FINALIZED");
});
test("accepted correction replaces baseline once and post-cutoff latest value cannot erase it",()=>{
  const before=fact("ACTIVITY",{values:{calls:120}},"2026-10-28T16:59:59Z",1);
  const after=fact("ACTIVITY",{values:{calls:999}},"2026-10-28T17:00:00Z",2);
  const out=materialize([after,before]);assert.equal(out.days[0].quantities.CALLS,120);
  assert.equal(out.days[1].quantities.CALLS,0);
});
test("commit nanoseconds rather than milliseconds or UUID order determine the last effective value",()=>{
  const early=fact("ACTIVITY",{values:{calls:120}},"2026-10-27T12:00:00Z",1,100);
  const later=fact("ACTIVITY",{values:{calls:140}},"2026-10-27T12:00:00Z",2,900);
  assert.equal(compareTime(early.acceptedAt,later.acceptedAt),-800);
  assert.equal(materialize([later,early]).days[0].quantities.CALLS,140);
});
test("baseline boundary excludes events already incorporated in the consistent activation snapshot",()=>{
  const before=fact("ACTIVITY",{values:{calls:1}},"2026-10-25T11:59:59Z");
  const same=fact("ACTIVITY",{values:{calls:2}},"2026-10-25T12:00:00Z");
  assert.equal(materialize([before,same]).days[0].quantities.CALLS,100);
});
test("OOO and holiday changes accepted after cutoff cannot rewrite a prior bonus eligibility",()=>{
  const before=fact("AVAILABILITY",{workingHours:4},"2026-10-28T16:00:00Z");
  const after=fact("AVAILABILITY",{workingHours:0},"2026-10-28T17:00:00Z",2);
  const holiday={...fact("HOLIDAY",{active:true},"2026-10-28T17:00:00Z"),repId:undefined};
  assert.equal(materialize([after,holiday,before]).days[0].bonusEligible,true);
});
test("precutoff full OOO suppresses bonus while retaining worked native actuals",()=>{
  const out=materialize([fact("AVAILABILITY",{workingHours:0},"2026-10-27T10:00:00Z")]);
  assert.equal(out.days[0].bonusEligible,false);assert.equal(out.days[0].quantities.CALLS,100);
});
test("same-day inactivation retains already-earned bonus and placement but later dates are ineligible",()=>{
  const event=fact("LIFECYCLE",{eligible:false},"2026-10-26T16:00:00Z");
  const out=materialize([event]);assert.equal(out.participants.length,1);assert.equal(out.days[0].bonusEligible,true);assert.equal(out.days[1].bonusEligible,false);
});
test("inactivation before an upcoming start excludes participation while preserving original snapshot",()=>{
  const out=materialize([fact("LIFECYCLE",{eligible:false},"2026-10-25T16:00:00Z")]);
  assert.deepEqual(out.participants,[]);assert.deepEqual(out.excludedParticipantRepIds,["rep-a"]);assert.equal(activation.participants.length,1);
});
test("custom zero counts are accepted inputs without fabricating any native Activity row",()=>{
  const value={contestId:"contest-a",definitionVersion:1,dateKey:"2026-10-26",counts:{contacts:0},version:1};
  const out=materialize([fact("CUSTOM_COUNT",value,"2026-10-26T16:00:00Z")],undefined,[{...baseline,activity:{}}]);
  assert.deepEqual(out.days[0].customCounts,{contacts:0});assert.equal(out.days[0].quantities.CALLS,0);assert.equal(out.hasAcceptedInputs,true);
});
test("different contest custom fields cannot leak into this contest",()=>{
  const value={contestId:"contest-other",counts:{contacts:10}};
  const out=materialize([fact("CUSTOM_COUNT",value,"2026-10-26T16:00:00Z")],undefined,[{...baseline,activity:{}}]);
  assert.deepEqual(out.days[0].customCounts,{});assert.equal(out.hasAcceptedInputs,false);
});
test("invalid and ambiguous event payloads fail closed rather than publishing a complete zero score",()=>{
  const a=fact("ACTIVITY",{values:{calls:120}},"2026-10-27T12:00:00Z",1,100);
  assert.throws(()=>materialize([a,{...a,value:{values:{calls:130}}}]),/DATA_INVALID/);
  assert.throws(()=>materialize([fact("AVAILABILITY",{workingHours:100},"2026-10-27T12:00:00Z")]),/DATA_INVALID/);
});
test("atomic custom command requires exact contest version and nonnegative integer quantities",()=>{
  const input={action:"SAVE_COUNTS",commandId:"request-a",contestId:"contest-a",definitionVersion:1,dateKey:"2026-10-26",counts:{contacts:0},expectedVersion:null};
  assert.deepEqual(parseCountCommand(input),input);
  assert.throws(()=>parseCountCommand({...input,counts:{contacts:.5}}),/INVALID/);
  assert.throws(()=>parseCountCommand({...input,awardedPoints:99}),/INVALID/);
  assert.throws(()=>parseCountCommand({...input,definitionVersion:0}),/INVALID/);
});
test("setup parser rejects authority fields and unsupported scoring definitions",()=>{
  assert.equal(parseCompetitionCommand({action:"SAVE_DRAFT",commandId:"save-a",expectedVersion:null,definition}).action,"SAVE_DRAFT");
  assert.throws(()=>parseCompetitionCommand({action:"ACTIVATE",contestId:"contest-a",commandId:"save-a",expectedVersion:1,agencyId:"other"}),/INVALID/);
  assert.throws(()=>parseCompetitionCommand({action:"SAVE_DRAFT",commandId:"save-a",expectedVersion:null,definition:{...definition,metrics:[{...definition.metrics[0],metricId:"SOLD_ALLSTATE_PREMIUM"}]}}),/INVALID/);
});

test("atomic preflight accepts a useful full-month multi-Rep contest without a point cap",async()=>{
  const {assertCompetitionTechnicalBudget,competitionTechnicalEstimate}=await budget;
  const config={...definition,startDate:"2026-10-01",endDate:"2026-10-31",participantRepIds:Array.from({length:10},(_,i)=>"rep-"+i),
    metrics:[...definition.metrics,{...definition.metrics[0],id:"contacts",kind:"CUSTOM" as const,metricId:undefined,name:"Contacts",definition:"Conversations",points:"8"}]};
  assert.doesNotThrow(()=>assertCompetitionTechnicalBudget(config));
  assert.ok(competitionTechnicalEstimate(config).estimatedResultBytes>0);
});
test("oversize atomic work is rejected before activation without truncating the definition",async()=>{
  const {assertCompetitionTechnicalBudget}=await budget;
  const config={...definition,startDate:"2026-01-01",endDate:"2035-12-31",participantRepIds:Array.from({length:149},(_,i)=>"rep-"+i)};
  assert.throws(()=>assertCompetitionTechnicalBudget(config),/INVALID/);assert.equal(config.participantRepIds.length,149);
});
test("opaque historical Rep identities remain distinct from strict new contest and field IDs",()=>{
  const command={action:"SAVE_COUNTS",commandId:"save-a",contestId:"contest-a",definitionVersion:1,repId:"Opaque.History-ID",dateKey:"2026-10-26",counts:{contacts:2},expectedVersion:null};
  assert.equal(parseCountCommand(command).repId,"Opaque.History-ID");
  assert.throws(()=>parseCountCommand({...command,contestId:"contest.bad"}),/INVALID/);
  assert.throws(()=>parseCountCommand({...command,repId:"foreign/rep"}),/INVALID/);
});


test("phase midnight and correction noon retain calendar-hour boundaries across DST",async()=>{
  const {competitionPhaseEnd,competitionWindowStart}=await import("../src/server/competition/control");
  assert.equal(competitionPhaseEnd("2026-03-07").toISOString(),"2026-03-08T06:00:00.000Z");
  assert.equal(competitionCutoff("2026-03-07").toISOString(),"2026-03-08T17:00:00.000Z");
  assert.equal(competitionPhaseEnd("2026-10-31").toISOString(),"2026-11-01T05:00:00.000Z");
  assert.equal(competitionCutoff("2026-10-31").toISOString(),"2026-11-01T18:00:00.000Z");
  assert.equal(competitionWindowStart("2026-11-01").toISOString(),"2026-11-01T05:00:00.000Z");
});
