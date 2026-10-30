import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import { scoreCompetition } from "../src/competition/scoring";
import type { CompetitionDefinition } from "../src/competition/domain";

const fixtureRequire=createRequire(import.meta.url);
const compiled=resolve(process.cwd(),"node_modules/next/dist/compiled");
process.env.NODE_PATH=process.env.NODE_PATH?compiled+delimiter+process.env.NODE_PATH:compiled;
(fixtureRequire("node:module") as {Module:{_initPaths():void}}).Module._initPaths();
const budget=import("../src/server/competition/technical-budget");
const storage=import("../src/server/competition/result-storage");

function definition(participantCount:number,disabledCount:number,showDisabled=false):CompetitionDefinition {
  return {name:"Preserved private totals",startDate:"2026-10-30",endDate:"2026-10-30",pyramidBonusEnabled:false,
    participantRepIds:Array.from({length:participantCount},(_,i)=>"rep-"+i),
    metrics:[{id:"calls",kind:"STANDARD",metricId:"CALLS",name:"Calls",definition:"Calls",mode:"UNIT",points:"0.25",multiplier:"1",factor:"1",enabled:true,showOnBoard:true},
      ...Array.from({length:disabledCount},(_,i)=>({id:`custom_${String(i).padStart(4,"0")}_${"x".repeat(108)}`,kind:"CUSTOM" as const,name:"Count "+i,definition:"A defined count",mode:"UNIT" as const,points:"1",multiplier:"1",factor:"1",enabled:false,showOnBoard:showDisabled}))]};
}
function score(config:CompetitionDefinition) {
  const result=scoreCompetition({definition:config,participants:config.participantRepIds.map(repId=>({repId,displayName:repId})),
    goals:[],days:config.participantRepIds.map(repId=>({repId,dateKey:config.startDate,quantities:{CALLS:1},customCounts:{}})),inputComplete:true,throughDate:config.endDate});
  assert.equal(result.status,"COMPUTABLE");if(result.status!=="COMPUTABLE")throw new Error("Fixture must compute");
  return {scores:result,excludedParticipantRepIds:[]};
}

test("activation rejects a small definition whose disabled private identities make final Results exceed the atomic budget",async()=>{
  const {assertCompetitionTechnicalBudget,competitionTechnicalEstimate}=await budget;
  const {MAX_COMPETITION_RESULT_BYTES,serializeCompetitionResult}=await storage;
  const config=definition(50,2000),payload=score(config);
  assert.ok(Buffer.byteLength(JSON.stringify(config),"utf8")<800*1024,"definition alone fits its document budget");
  assert.equal(Object.keys(payload.scores.privateScores[0].metricTotals).length,2001);
  assert.deepEqual(Object.keys(payload.scores.standings[0].metricTotals),["calls"]);
  const actualBytes=Buffer.byteLength(JSON.stringify(payload),"utf8");
  assert.ok(actualBytes>MAX_COMPETITION_RESULT_BYTES,"this is a genuine unfinalizable-result regression fixture");
  assert.throws(()=>serializeCompetitionResult(payload),/DATA_INVALID/);
  assert.ok(competitionTechnicalEstimate(config).estimatedResultBytes>=actualBytes);
  assert.throws(()=>assertCompetitionTechnicalBudget(config),/INVALID/);
  assert.equal(config.metrics.length,2001,"the fix never drops disabled identities or changes scoring");
});

test("accepted hidden-rule populations fit the preserved payload estimate and round-trip without pruning totals",async()=>{
  const {assertCompetitionTechnicalBudget}=await budget;
  const {serializeCompetitionResult,parseCompetitionResult,MAX_COMPETITION_RESULT_BYTES}=await storage;
  for(const disabledCount of [0,10,100]) {
    const config=definition(10,disabledCount),payload=score(config),estimate=assertCompetitionTechnicalBudget(config);
    const saved=serializeCompetitionResult(payload);
    assert.ok(saved.manifest.byteLength<=estimate.estimatedResultBytes);
    assert.ok(saved.manifest.byteLength<=MAX_COMPETITION_RESULT_BYTES);
    assert.deepEqual(parseCompetitionResult(saved.manifest,saved.chunks),payload);
    assert.equal(Object.keys(payload.scores.privateScores[0].metricTotals).length,disabledCount+1);
  }
});

test("selected disabled board totals are budgeted in addition to complete private totals while points stay unchanged",async()=>{
  const {assertCompetitionTechnicalBudget}=await budget;
  const {serializeCompetitionResult}=await storage;
  const hidden=definition(10,100,false),visible=definition(10,100,true);
  const hiddenPayload=score(hidden),visiblePayload=score(visible);
  const hiddenEstimate=assertCompetitionTechnicalBudget(hidden),visibleEstimate=assertCompetitionTechnicalBudget(visible);
  assert.deepEqual(hiddenPayload.scores.standings.map(r=>r.total),visiblePayload.scores.standings.map(r=>r.total));
  assert.equal(Object.keys(visiblePayload.scores.standings[0].metricTotals).length,101);
  assert.ok(visibleEstimate.estimatedResultBytes>hiddenEstimate.estimatedResultBytes);
  assert.ok(serializeCompetitionResult(visiblePayload).manifest.byteLength<=visibleEstimate.estimatedResultBytes);
});
