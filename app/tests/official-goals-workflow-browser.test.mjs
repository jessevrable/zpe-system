import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

// Isolated synthetic transport only: no Firebase initialization, credentials or
// live API calls. Render the actual management/personal composition and stores.
const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appRequire = createRequire(path.join(appDir, "package.json"));
const esbuild = createRequire(appRequire.resolve("tsx"))("esbuild");
after(() => esbuild.stop());
const browserPath = [process.env.ZPE_BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].find((candidate) => candidate && existsSync(candidate));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const browserOptions = { timeout: 120000 };

const entry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { AppAccessBoundary } from "./src/auth/app-access-boundary";
import { PerformanceDraftProvider } from "./src/auth/performance-drafts";
import { AugustMvpSurfacePage } from "./src/august-mvp-shell/app-frame";
import { AgencySetupClient } from "./src/agency-setup/agency-setup-client";
import { SurfaceBrand, SurfaceNavigation } from "./src/august-mvp-shell/shell-navigation";
import { usePathname } from "next/navigation";
import { useOwnOfficialGoal } from "./src/official-goals";
import { DEFAULT_POSITIONS, resolveRepGoals, upsertDated } from "./src/server/agency-setup/performance-domain";
import { PERSONAL_REP_CAPABILITIES } from "./src/auth/rep-participation";
import { getAgencyCalendarDate } from "./src/august-mvp-shell/activity/agency-calendar";
import { reportMonthPeriod, priorReportPeriod } from "./src/august-mvp-shell/stats/report-stats";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY } from "./src/august-mvp-shell/activity/types";
import { scenarioWindow } from "./src/august-mvp-shell/goals/private-scenario";

const query=new URLSearchParams(location.search);
const adminCapabilities=["VIEW_AGENCY_SETUP","VIEW_REP_LIST","VIEW_REP_PROFILE","VIEW_REP_OFFICIAL_GOALS",
  "VIEW_AGENCY_GOALS","VIEW_AGENCY_ITEM_TOTAL","VIEW_REP_ACTIVITY","AMEND_ACTIVITY","VIEW_REP_STATS","VIEW_REP_DATA",
  "EDIT_OFFICIAL_REP_GOALS","MANAGE_AGENCY_GOALS","MANAGE_PERFORMANCE_POSITIONS",
  "ASSIGN_PERFORMANCE_POSITION_TO_REP","MANAGE_AGENCY_HOLIDAY_LIST",
  "SUBMIT_AGENCY_ALLSTATE_REPORT","SUBMIT_AGENCY_VC_REPORT"];
const names={"rep-a":"Alpha Rep","rep-b":"Beta Rep","rep-c":"Unconfigured Rep"};
function session({role="ADMIN",personal=false,repId="rep-a",userId,agencyId="agency-a"}={}){
  const own={scope:"OWN_REP",rep:{id:repId,displayName:names[repId]},capabilities:[...PERSONAL_REP_CAPABILITIES]};
  return {kind:"authenticated",context:{role,scope:role==="ADMIN"?"AGENCY":"OWN_REP",
    user:{id:userId||(role==="ADMIN"?"admin-a":"user-"+repId),agencyId,displayName:"Synthetic Actor",email:"synthetic@example.invalid"},
    capabilities:role==="ADMIN"?[...adminCapabilities]:[...PERSONAL_REP_CAPABILITIES],
    ...(role==="ADMIN"?{repParticipation:personal,...(personal?{personalRep:own}:{})}:{rep:own.rep})}};
}
const qa=window.__qa={adminStatsMode:"ok",pendingAdminStats:[],adminRowsByRep:{},savedAdminRows:{},adminActivitySaves:[],adminCalendarsByRep:{},adminRosterMode:"ok",requests:[],commands:[],activitySaves:[],savedActivityRows:{},pendingOwn:[],unexpected:[],ownMode:query.get("ownFail")==="1"?"fail":"ok",
  activityMode:query.get("activityFail")==="1"?"fail":"ok",postMode:"ok",now:query.get("qaDate")||"2026-10-14T17:00:00Z",
  calendarMode:query.get("calendarFail")==="1"?"fail":"ok",pendingCalendar:[],calendarAvailability:[],calendarFailures:query.get("priorCalendarFail")==="1"?["2026-09"]:[],
  calendarHolidays:query.get("calendarVariant")==="selected"?[{dateKey:"2026-10-12",name:"Synthetic agency holiday"}]:[],
  calendarSelections:query.get("calendarVariant")==="selected"?[
    {dateKey:"2026-10-03",selected:true,version:1},{dateKey:"2026-10-12",selected:true,version:1}]:[],
  session:session({role:query.get("role")||"ADMIN",personal:query.get("personal")==="1"}),
  positions:structuredClone(DEFAULT_POSITIONS),assignments:{
    "rep-a":{version:1,history:[{effectiveMonth:"2026-10",value:"executive-service-manager"}]},
    "rep-b":{version:1,history:[{effectiveMonth:"2026-10",value:"executive-account-manager"}]},
  },repGoals:{"rep-b":{version:1,history:[{effectiveMonth:"2026-10",value:{monthlyItems:65,daily:null}}]}}};
// Every real consumer, including Home's unmocked cutoff clock, sees the same
// synthetic instant. Explicit opt-out remains available for clock diagnostics.
if(query.get("fixedClock")!=="0"){
  const NativeDate=globalThis.Date;
  globalThis.Date=class extends NativeDate{
    constructor(...args){super(...(args.length?args:[qa.now]));}
    static now(){return new NativeDate(qa.now).getTime();}
  };
}
if(query.get("homeProjection")==="1"){
  qa.activityRowsOverride=[{date:"2026-11-05",values:{soldAllstateItems:5,soldAllstatePremium:500}},
    {date:"2026-11-06",values:{soldAllstateItems:7,soldAllstatePremium:700}}];
  qa.calendarHolidays=[{dateKey:"2026-11-11",name:"Synthetic holiday"},
    {dateKey:"2026-11-26",name:"Synthetic holiday"}];
}
if(query.has("target"))qa.repGoals["rep-a"]={version:1,history:[{effectiveMonth:"2026-10",value:{monthlyItems:Number(query.get("target")),daily:null}}]};
qa.setSession=(options)=>{qa.session=session(options);window.dispatchEvent(new Event("qa:session"));};
qa.navigate=(href)=>{history.pushState({},"",href);window.dispatchEvent(new Event("qa:navigate"));};
qa.refreshGoal=()=>window.dispatchEvent(new Event("zpe:official-goals-changed"));
qa.setDate=(iso)=>{qa.now=iso;window.dispatchEvent(new Event("qa:date"));};
window.confirm=()=>true;
function ownRep(){const c=qa.session.context;return c.role==="REP"?c.rep:c.repParticipation?c.personalRep?.rep:undefined;}
function goalFor(repId,month){return resolveRepGoals(month,qa.positions,qa.assignments[repId],qa.repGoals[repId]);}
function profile(repId,role="REP",id="user-"+repId){return {id,setupVersion:1,templateVersion:1,role,
  repParticipation:role==="ADMIN",displayName:names[repId],approvedGoogleEmail:id+"@example.invalid",
  accessSetting:"READY_FOR_FIRST_SIGN_IN",state:"ACTIVE",provider:{linked:true,status:"LINKED"},
  repProfile:{id:repId,displayName:names[repId],hireDate:"2026-01-01",lifecycleStatus:"ACTIVE"},validationIssues:[]};}
function setup(){const c=qa.session.context;return {users:[
  profile("rep-a",c.role==="ADMIN"&&c.repParticipation?"ADMIN":"REP",c.role==="ADMIN"&&c.repParticipation?c.user.id:"user-rep-a"),
  profile("rep-b"),profile("rep-c")],roles:[],adminTemplateUpgrade:{fromVersion:1,toVersion:2,grants:[]},
  summary:{activeUsers:3,awaitingFirstSignIn:0,inactiveUsers:0,setupIssues:0,activeRepProfiles:3,missingRepSetup:0}};}
function actuals(){const today=getAgencyCalendarDate(new Date(qa.now));return {month:today.slice(0,7),today,
  targets:{allstateItems:400,vcItems:30},allstate:{items:12,baselineItems:null,coverageDate:null,additions:12,officialReport:false},
  vc:{items:0,coverageDate:null,officialReport:false,mayLagAllstate:true},ownGoal:ownRep()?goalFor(ownRep().id,today.slice(0,7)):null};}
function performance(){return {positions:qa.positions,assignments:qa.assignments,repGoals:qa.repGoals,
  targets:{version:0,history:[]},holidays:[],reports:[],actuals:actuals(),calendar:{month:actuals().month,today:actuals().today},
  editorAccess:{positions:true,targets:true,holidays:true,reports:true}};}
const zero={calls:0,talkTimeMinutes:0,policyQuotes:0,soldPolicies:0,soldAllstateItems:0,soldNonAllstateItems:0,
  soldAllstatePremium:0,soldNonAllstatePremium:0,totalHouseholdsSold:0,bundledHouseholds:0,financialServicesReferrals:0};
function row(repId,date,values){return {id:"production-activity-"+repId+"-"+date,date,
  actingUser:{userId:"user-"+repId,displayName:names[repId]},activityOwnerRep:{repId,displayName:names[repId]},
  userRepMappingStatus:"RESOLVED_SELF_ENTRY",selfEntry:true,status:"PRODUCTION_OFFICIAL_ACCEPTED",
  createdAt:"2026-10-14T17:00:00Z",updatedAt:"2026-10-14T17:00:00Z",editCount:0,editReviewState:"INSIDE_SELF_EDIT_WINDOW",
  values:{...zero,...values},householdDetail:"Synthetic detail",detailCompletion:{soldAllstatePremiumProvided:true,soldNonAllstatePremiumProvided:true,householdDetailProvided:true},
  sourceProvenance:{sourceChannel:"ACTIVITY_PAGE_FORM",sourceDocuments:[],productionPersistence:true,
    officialProductionPersistence:true,appLocalOnly:false,dogfoodMigrated:false,boundary:PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY},
  boundary:PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,storageMode:"FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
  productionPersistence:true,officialActivityState:true,officialProductionPersistence:true,sharedVisibleActivityState:false,
  feedsPersonalRepStats:true,feedsOfficialStats:false,feedsLeaderboard:false,feedsCompetitionStandings:false,
  feedsOperatingOverviewOfficialMetrics:false,feedsReportsOrExports:false,feedsCompensation:false,feedsCrmOrAllstate:false};}
function baseRowsFor(id){if(qa.adminRowsByRep[id])return qa.adminRowsByRep[id].map(item=>row(id,item.date,item.values));if(qa.activityRowsOverride)return qa.activityRowsOverride.map(item=>row(id,item.date,item.values));if(!id||id==="rep-c"||query.get("noActivity")==="1")return [];return [
  row(id,"2026-10-13",{soldAllstateItems:id==="rep-a"?12:3,soldPolicies:2,soldAllstatePremium:1200,totalHouseholdsSold:2}),
  row(id,"2026-10-14",{calls:id==="rep-a"?100:10})];}
function rowsFor(id){return baseRowsFor(id).map(item=>qa.savedAdminRows[id]?.[item.date]||(qa.savedActivityRows[item.date]?.activityOwnerRep.repId===id?qa.savedActivityRows[item.date]:item));}
function rows(){return rowsFor(ownRep()?.id);}
if(query.get("statsFixture")==="1"){
 qa.activityRowsOverride=[
  {date:"2026-09-12",values:{calls:100,talkTimeMinutes:60,policyQuotes:5,soldPolicies:1,soldAllstateItems:4,soldNonAllstateItems:1,soldAllstatePremium:4000.10,soldNonAllstatePremium:800.05,totalHouseholdsSold:2,bundledHouseholds:1,financialServicesReferrals:1}},
  {date:"2026-09-14",values:{calls:50,talkTimeMinutes:30,policyQuotes:5,soldPolicies:1,soldAllstateItems:2,soldNonAllstateItems:0,soldAllstatePremium:2000.20,totalHouseholdsSold:1}},
  {date:"2026-10-12",values:{calls:500,talkTimeMinutes:180,policyQuotes:20,soldPolicies:10,soldAllstateItems:50,soldNonAllstateItems:5,soldAllstatePremium:50000.25,soldNonAllstatePremium:2500.10,totalHouseholdsSold:30,bundledHouseholds:10,financialServicesReferrals:2}},
  {date:"2026-10-14",values:{calls:250,talkTimeMinutes:120,policyQuotes:10,soldPolicies:5,soldAllstateItems:25,soldNonAllstateItems:2,soldAllstatePremium:25000.05,soldNonAllstatePremium:1000.20,totalHouseholdsSold:15,bundledHouseholds:5,financialServicesReferrals:1}}
 ];
 qa.assignments["rep-a"]={version:1,history:[{effectiveMonth:"2026-09",value:"executive-service-manager"}]};
 qa.repGoals["rep-a"]={version:2,history:[{effectiveMonth:"2026-09",value:{monthlyItems:30,daily:null}},{effectiveMonth:"2026-10",value:{monthlyItems:40,daily:null}}]};
 qa.calendarAvailability=[{dateKey:"2026-10-14",workingHours:2,standardHours:8,version:1},
  {dateKey:"2026-10-16",workingHours:0,standardHours:8,version:1}];
 qa.calendarSelections=[{dateKey:"2026-10-17",selected:true,version:1}];
}
if(query.get("crossMonth")==="1")qa.activityRowsOverride=[
 {date:"2026-09-28",values:{calls:60,talkTimeMinutes:180}},{date:"2026-10-01",values:{calls:60}}];
if(query.get("pooledFixture")==="1")qa.activityRowsOverride=[
 {date:"2026-10-12",values:{calls:100,policyQuotes:1,soldPolicies:1}},
 {date:"2026-10-14",values:{calls:100,policyQuotes:9,soldPolicies:1}}];
if(query.get("over100Fixture")==="1")qa.activityRowsOverride=[
 {date:"2026-10-14",values:{calls:20,policyQuotes:2,soldPolicies:3,soldAllstateItems:3,totalHouseholdsSold:1}}];
function json(body,status=200){return new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json"}});}
window.fetch=async(input,init={})=>{
  const url=String(input),method=init.method||"GET";
  qa.requests.push({url,method,body:init.body});
  if(url.startsWith("/api/competitions/activity?")&&method==="GET"){
    const target=new URL(url,location.origin),c=qa.session.context,rep=ownRep(),today=getAgencyCalendarDate(new Date(qa.now));
    const repId=target.searchParams.get("repId")||rep?.id;
    if(!repId||(c.role!=="ADMIN"&&repId!==rep?.id))return json({ok:false,reason:"FORBIDDEN",message:"Synthetic Rep access unavailable"},403);
    return json({ok:true,snapshot:{agencyId:c.user.agencyId,userId:c.user.id,repId,
      monthKey:target.searchParams.get("monthKey"),today,firstEditableDay:today,isAdmin:c.role==="ADMIN",contests:[],rows:[]}});
  }
  if(url.startsWith("/api/private-goals")&&method==="GET"){
    const today=getAgencyCalendarDate(new Date(qa.now));
    const selectedWindow=Number(new URL(url,location.origin).searchParams.get("window")||1);
    const window=scenarioWindow(today.slice(0,7),selectedWindow);
    return json({ok:true,version:0,today,selectedWindow,window,savedAssumption:null,enteredDates:0,result:{kind:"locked"}});
  }
  if((url==="/api/competitions"||url.startsWith("/api/competitions?"))&&method==="GET"){
    const c=qa.session.context,today=getAgencyCalendarDate(new Date(qa.now));
    return json({ok:true,snapshot:{agencyId:c.user.agencyId,userId:c.user.id,ownRepId:ownRep()?.id||null,
      isAdmin:c.role==="ADMIN",today,eligibleReps:[],contests:[],selected:null}});
  }
  if(url.startsWith("/api/august-mvp/admin-activity")&&method==="GET"){
    const c=qa.session.context,repId=new URL(url,location.origin).searchParams.get("repId");
    if(c.role!=="ADMIN")return json({ok:false,detail:"Forbidden"},403);
    if(!repId)return json({ok:true,targets:Object.entries(names).map(([id,displayName])=>({id,displayName}))});
    return names[repId]?json({ok:true,target:{id:repId,displayName:names[repId]},rows:rowsFor(repId)}):json({ok:false,detail:"Forbidden"},403);
  }
  if(url==="/api/august-mvp/admin-activity"&&method==="POST"){
    const body=JSON.parse(init.body),c=qa.session.context,current=rowsFor(body.targetRepId).find(item=>item.date===body.formValues.date);
    if(c.role!=="ADMIN"||!c.capabilities.includes("AMEND_ACTIVITY")||!current)return json({ok:false,detail:"Forbidden"},403);
    qa.adminActivitySaves.push(body);
    const saved={...current,values:Object.fromEntries(Object.keys(zero).map(field=>[field,Number(body.formValues[field]||0)])),
      updatedAt:"2026-10-14T17:01:00.000Z",editCount:current.editCount+1};
    (qa.savedAdminRows[body.targetRepId]||={})[saved.date]=saved;
    return json({ok:true,row:saved,outcome:"saved"});
  }
  if(url.startsWith("/api/august-mvp/admin-stats")&&method==="GET"){
    const c=qa.session.context,today=getAgencyCalendarDate(new Date(qa.now)),params=new URL(url,location.origin).searchParams;
    if(c.role!=="ADMIN"||!["VIEW_REP_STATS","VIEW_REP_DATA","VIEW_REP_ACTIVITY","VIEW_REP_OFFICIAL_GOALS"].every(p=>c.capabilities.includes(p)))return json({ok:false,reason:"FORBIDDEN"},403);
    const repId=params.get("repId"),month=params.get("month");
    if(!repId)return qa.adminRosterMode==="fail"?json({ok:false,reason:"UNAVAILABLE"},503):json({ok:true,scope:{userId:c.user.id,agencyId:c.user.agencyId,date:today},targets:Object.entries(names).map(([id,displayName])=>({id,displayName}))});
    if(!names[repId]||qa.adminStatsMode==="revoked")return json({ok:false,reason:"FORBIDDEN"},403);
    if(qa.adminStatsMode==="fail")return json({ok:false,reason:"UNAVAILABLE"},503);
    const priorMonth=(priorReportPeriod(reportMonthPeriod(month,new Date(qa.now)),new Date(qa.now))||{key:month}).key;
    const cal=(key)=>qa.calendarMode==="fail"||qa.calendarFailures.includes(key)?{kind:"unavailable"}:{kind:"available",value:{userId:c.user.id,agencyId:c.user.agencyId,repId,monthKey:key,today,
      holidays:qa.calendarHolidays.filter(day=>day.dateKey.startsWith(key+"-")),selections:qa.calendarSelections.filter(day=>day.dateKey.startsWith(key+"-")),
      availability:(qa.adminCalendarsByRep[repId]||qa.calendarAvailability).filter(day=>day.dateKey.startsWith(key+"-"))}};
    const result={ok:true,scope:{userId:c.user.id,agencyId:c.user.agencyId,repId,month,date:today},target:{id:repId,displayName:names[repId]},priorMonth,
      activity:qa.activityMode==="fail"?{kind:"unavailable"}:{kind:"available",value:rowsFor(repId)},
      officialGoal:qa.ownMode==="fail"?{kind:"unavailable"}:{kind:"available",value:goalFor(repId,month)},calendar:cal(month),priorCalendar:cal(priorMonth)};
    if(qa.adminStatsMode==="pending")return new Promise(finish=>qa.pendingAdminStats.push({repId,month,finish:()=>finish(json(result))}));
    return json(result);
  }
  if(url==="/api/agency-setup"&&method==="PATCH"){
    const c=JSON.parse(init.body);(qa.popupCommands||(qa.popupCommands=[])).push(c);
    if(qa.session.context.role!=="ADMIN")return json({reason:"ADMIN_ACCESS_REQUIRED"},403);
    const user=setup().users.find(u=>u.id===c.userId),repId=user?.repProfile?.id,g=c.personGoals;
    if(!repId)return json({reason:"USER_NOT_FOUND"},404);
    if(g?.position){const old=qa.assignments[repId]||{version:0,history:[]};qa.assignments[repId]={version:old.version+1,history:upsertDated(old.history,g.agencyMonth,g.position.positionId)};}
    if(g?.monthly){const old=qa.repGoals[repId]||{version:0,history:[]};qa.repGoals[repId]={version:old.version+1,history:upsertDated(old.history,g.monthly.effectiveMonth,{monthlyItems:g.monthly.monthlyItems,daily:null})};}
    return json({ok:true,user,personGoals:{repId,agencyMonth:actuals().month,positions:qa.positions,assignment:qa.assignments[repId]||null,individual:qa.repGoals[repId]||null}});
  }
  if(url==="/api/agency-setup"&&method==="GET")return json(setup());
  if(url==="/api/august-mvp/activity-truth"&&method==="GET")return qa.activityMode==="fail"
    ?json({ok:false,protectedReason:"READ_FAILURE",detail:"Synthetic Activity unavailable"},503)
    :json({ok:true,rows:rows(),trace:[],detail:"Synthetic authoritative rows"});
  if(url==="/api/august-mvp/activity-truth"&&method==="POST"){
    const body=JSON.parse(init.body);qa.activitySaves.push(body);
    const current=rows().find(item=>item.date===body.formValues.date);
    if(!current)return json({ok:false,protectedReason:"MISSING_ACTIVITY_ROW",issues:[],message:"Synthetic row missing"},409);
    const values=Object.fromEntries(Object.keys(zero).map(field=>[field,Number(body.formValues[field]||0)]));
    const saved={...current,values,householdDetail:body.formValues.householdDetail,
      updatedAt:"2026-10-14T17:01:00.000Z",editCount:current.editCount+1};
    qa.savedActivityRows[saved.date]=saved;
    return json({ok:true,row:saved,trace:{},message:"Saved synthetic Activity"});
  }
  if(url.startsWith("/api/august-mvp/working-calendar?")&&method==="GET"){
    const c=qa.session.context,params=new URL(url,location.origin).searchParams,selected=params.get("repId"),rep=c.role==="ADMIN"&&selected&&names[selected]?{id:selected}:ownRep(),today=getAgencyCalendarDate(new Date(qa.now));
    if(c.role!=="ADMIN"&&selected&&selected!==rep?.id)return json({ok:false,reason:"FORBIDDEN"},403);
    const monthKey=params.get("monthKey");
    if(!rep)return json({ok:false,reason:"OWN_REP_REQUIRED"},403);
    if(qa.calendarMode==="fail"||qa.calendarFailures.includes(monthKey))return json({ok:false,reason:"UNAVAILABLE",message:"Synthetic calendar unavailable"},503);
    const response={ok:true,snapshot:{userId:c.user.id,agencyId:c.user.agencyId,repId:rep.id,monthKey,today,
      holidays:qa.calendarHolidays.filter(day=>day.dateKey.startsWith(monthKey+"-")),
      selections:qa.calendarSelections.filter(day=>day.dateKey.startsWith(monthKey+"-")),
      availability:qa.calendarAvailability.filter(day=>day.dateKey.startsWith(monthKey+"-"))}};
    if(qa.calendarMode==="pending")return new Promise(resolve=>qa.pendingCalendar.push({monthKey,finish:()=>resolve(json(response))}));
    return json(response);
  }
  if(url.startsWith("/api/agency-performance")&&method==="GET"){
    const view=new URL(url,location.origin).searchParams.get("view");
    if(view==="own-goal"){
      const rep=ownRep(),c=qa.session.context,today=getAgencyCalendarDate(new Date(qa.now));
      if(!rep)return json({ok:false,reason:"OWN_GOAL_ACCESS_REQUIRED"},403);
      const month=new URL(url,location.origin).searchParams.get("month")||today.slice(0,7);
      const response={ok:true,scope:{userId:c.user.id,agencyId:c.user.agencyId,repId:rep.id,date:today,month},
        ownGoal:goalFor(rep.id,month)};
      if(qa.ownMode==="fail")return json({ok:false,reason:"SYNTHETIC_GOAL_FAILURE"},503);
      if(qa.ownMode==="pending")return new Promise(resolve=>qa.pendingOwn.push(()=>resolve(json(response))));
      return json(response);
    }
    if(view==="setup")return json({ok:true,...performance()});
    if(view==="reporting")return json({ok:true,reports:[],actuals:actuals(),editorAccess:performance().editorAccess});
    if(view==="summary"){
      const c=qa.session.context,source=actuals();
      return json({ok:true,scope:{userId:c.user.id,agencyId:c.user.agencyId,date:source.today,month:source.month},
        month:source.month,today:source.today,allstate:source.allstate,vc:source.vc});
    }
  }
  if(url==="/api/agency-performance"&&method==="POST"){
    const c=JSON.parse(init.body);qa.commands.push(c);
    if(qa.session.context.role!=="ADMIN")return json({ok:false,reason:"ADMIN_ACCESS_REQUIRED"},403);
    if(qa.postMode==="fail")return json({ok:false,reason:"SYNTHETIC_SAVE_FAILURE"},503);
    const bucket=c.action==="ASSIGN_POSITION"?qa.assignments:c.action==="REP_GOAL"?qa.repGoals:null;
    if(!bucket)throw new Error("Unexpected synthetic command "+c.action);
    const prior=bucket[c.repId]||{version:0,history:[]};
    if(prior.version!==c.expectedVersion)return json({ok:false,reason:"CONFLICT"},409);
    const value=c.action==="ASSIGN_POSITION"?c.positionId:{monthlyItems:c.monthlyItems,daily:c.daily};
    bucket[c.repId]={version:prior.version+1,history:upsertDated(prior.history,c.effectiveMonth,value)};
    return json({ok:true,result:bucket[c.repId]});
  }
  qa.unexpected.push({url,method});throw new Error("Unexpected synthetic transport "+method+" "+url);
};
function Probe(){const goal=useOwnOfficialGoal();return <output hidden data-goal-probe>{JSON.stringify({
  kind:goal.state.kind,scope:goal.state.kind==="available"?goal.state.scope:null,target:goal.goal?.targetValue,
  daily:goal.dailyGoals.map(g=>({metric:g.metric,target:g.targetValue}))})}</output>;}
function Routes(){const pathname=usePathname();return <><Probe />{pathname.startsWith("/agency-setup")
  ?query.get("realPeople")==="1"?<AgencySetupClient/>:<main><header className="august-topbar"><SurfaceBrand/><SurfaceNavigation activeId="agencySetup"/></header><h1>Synthetic Setup landing</h1></main>
  :<AugustMvpSurfacePage surfaceId={pathname==="/activity"?"activity":pathname==="/goals"?"goals":pathname==="/rep-stats"?"repStats":"home"}/>}</>;}
createRoot(document.getElementById("root")).render(<PerformanceDraftProvider><AppAccessBoundary><Routes/></AppAccessBoundary></PerformanceDraftProvider>);
`;

const authMock = String.raw`
import React from "react";
import {resolveAuthenticatedPersonalRepContext} from "./src/auth/personal-rep-context";
export {resolveAuthenticatedPersonalRepContext};
function subscribe(notify){window.addEventListener("qa:session",notify);return ()=>window.removeEventListener("qa:session",notify);}
export function useAuthSession(){const state=React.useSyncExternalStore(subscribe,()=>window.__qa.session,()=>window.__qa.session);
 return {state,busy:false,verificationUnavailable:false,refreshSession:async()=>true,signInWithGoogle:async()=>{},signOut:async()=>{}};}
export function AuthControls(){return React.createElement("button",{type:"button"},"Sign out");}
export function ProtectedPersonalAccess({children}){const {state}=useAuthSession();return resolveAuthenticatedPersonalRepContext(state).kind==="resolved"?children:React.createElement("p",{role:"status"},"Personal context unavailable");}
export const ProtectedActivityAccess=ProtectedPersonalAccess;
export function AuthSessionProvider({children}){return children;}
export function AgencySetupNavigationLink(){return null;}
`;
const routerMock = String.raw`
import {useSyncExternalStore} from "react";
function subscribe(notify){window.addEventListener("qa:navigate",notify);return ()=>window.removeEventListener("qa:navigate",notify);}
export function usePathname(){return useSyncExternalStore(subscribe,()=>location.pathname,()=>location.pathname);}
export function useRouter(){return {push:href=>window.__qa.navigate(href),replace:href=>window.__qa.navigate(href)};}
export function useSearchParams(){return new URLSearchParams(location.search);}
`;

let fixture;
function getFixture() {
  fixture ??= (async () => {
    const outDir = mkdtempSync(path.join(os.tmpdir(), "zpe-official-goals-browser-"));
    await esbuild.build({
      stdin: { contents: entry, resolveDir: appDir, sourcefile: "official-goals-qa.tsx", loader: "tsx" },
      bundle: true, format: "iife", platform: "browser", target: "es2022", outfile: path.join(outDir, "bundle.js"),
      define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE": '"firestore"' },
      plugins: [{ name: "synthetic-auth-transport-clock-router", setup(build) {
        build.onResolve({ filter: /(?:^|\/)auth(?:\/index)?$|(?:^|\/)auth-session$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: "router", namespace: "qa" }));
        build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
        build.onResolve({ filter: /(?:^|\/)agency-date-clock$/ }, () => ({ path: "clock", namespace: "qa" }));
        build.onResolve({ filter: /\.module\.css$/ }, () => ({ path: "styles", namespace: "qa" }));
        build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({ resolveDir: appDir, loader: "js", contents:
          name === "auth" ? authMock : name === "router" ? routerMock : name === "link"
            ? 'import React from "react";export default function Link({href,onClick,children,...props}){return React.createElement("a",{...props,href,onClick:event=>{onClick?.(event);if(!event.defaultPrevented&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){event.preventDefault();window.__qa.navigate(href);}}},children);}'
            : name === "clock"
              ? 'import {useEffect,useState} from "react";export function useAgencyDateClock(){const [now,setNow]=useState(()=>new Date(window.__qa.now));useEffect(()=>{const update=()=>setNow(new Date(window.__qa.now));window.addEventListener("qa:date",update);return()=>window.removeEventListener("qa:date",update);},[]);return now;}'
              : 'export default new Proxy({}, {get:(_target,key)=>String(key)});',
        }));
      }}],
    });
    const styles = ["src/app/globals.css", "src/agency-setup/agency-setup.module.css", "src/agency-setup/performance.module.css",
      "src/august-mvp-shell/home-agency-section.module.css", "src/august-mvp-shell/stats/report-stats.css", "src/competition/activity-counts.css"];
    writeFileSync(path.join(outDir, "style.css"), styles.map((p) => readFileSync(path.join(appDir, p), "utf8")).join("\n"));
    writeFileSync(path.join(outDir, "index.html"), '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body style="margin:0"><div id="root"></div><script>window.__qaRuntimeErrors=[];window.addEventListener("error",e=>window.__qaRuntimeErrors.push(e.message));window.addEventListener("unhandledrejection",e=>window.__qaRuntimeErrors.push(String(e.reason)));</script><script src="/bundle.js"></script></body></html>');
    return outDir;
  })();
  return fixture;
}

async function waitFor(evaluate, expression, description, timeout = 12000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    if (await evaluate(expression)) return;
    await sleep(60);
  }
  const diagnostic = await evaluate('({path:location.pathname,text:document.body.innerText.slice(0,1800),errors:window.__qaRuntimeErrors,requests:window.__qa?.requests?.slice(-8)})');
  throw new Error(`Timed out: ${description}; ${JSON.stringify(diagnostic)}`);
}

async function launch(url, t) {
  const outDir = await getFixture();
  const server = http.createServer((req, res) => {
    const file = req.url === "/style.css" ? "style.css" : req.url === "/bundle.js" ? "bundle.js" : "index.html";
    res.setHeader("content-type", (file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "application/javascript" : "text/html") + "; charset=utf-8");
    res.end(readFileSync(path.join(outDir, file)));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const profile = mkdtempSync(path.join(outDir, "profile-"));
  const browser = spawn(browserPath, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, `http://127.0.0.1:${port}${url}`], { windowsHide: true, stdio: "ignore" });
  let ws;
  let evaluate;
  let closeBrowser;
  t.after(async () => {
    try {
      if (evaluate && ws?.readyState === WebSocket.OPEN) {
        assert.deepEqual(await evaluate("window.__qaRuntimeErrors"), [], "No browser runtime errors");
        assert.deepEqual(await evaluate("window.__qa.unexpected"), [], "No unexpected/live API transport");
      }
    } finally {
      // Windows Edge can survive ChildProcess.kill; close this isolated profile
      // through its own CDP session before releasing the transport and process.
      if (closeBrowser && ws?.readyState === WebSocket.OPEN) {
        await Promise.race([closeBrowser().catch(() => {}), sleep(1000)]);
      }
      if (ws && ws.readyState !== WebSocket.CLOSED) {
        const closing = new Promise((resolve) => ws.addEventListener("close", resolve, { once: true }));
        ws.close(); await Promise.race([closing, sleep(500)]);
      }
      const hasExited=()=>{
        if(browser.exitCode!==null||browser.signalCode!==null)return true;
        try{process.kill(browser.pid,0);return false;}catch(error){return error.code==="ESRCH";}
      };
      const waitForExit=async(timeout)=>{
        const until=Date.now()+timeout;
        while(!hasExited()&&Date.now()<until)await sleep(60);
        return hasExited();
      };
      if(!await waitForExit(1000)){browser.kill();await waitForExit(3000);}
      const serverClosed=new Promise((resolve)=>server.close(resolve));
      server.closeAllConnections();
      await Promise.race([serverClosed,sleep(1000)]);
      browser.unref();
      assert.equal(hasExited(),true,"Isolated synthetic browser exits after protocol close/termination");
    }
  });
  let debugPort;
  for (let attempt = 0; attempt < 250 && !debugPort; attempt++) {
    try { debugPort = Number(readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch { await sleep(100); }
  }
  assert.ok(debugPort, `Synthetic browser failed to expose DevTools (exit ${browser.exitCode}).`);
  let page;
  for (let attempt = 0; attempt < 100 && !page; attempt++) {
    const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
    page = targets.find((x) => x.type === "page" && x.url.startsWith(`http://127.0.0.1:${port}`));
    if (!page) await sleep(100);
  }
  assert.ok(page, "Synthetic browser page unavailable.");
  ws = new WebSocket(page.pageWebSocketDebuggerUrl || page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let serial = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id); clearTimeout(request.timer);
    if (message.error) request.reject(new Error(JSON.stringify(message.error))); else request.resolve(message.result);
  };
  ws.onclose=()=>{
    for(const request of pending.values()){
      clearTimeout(request.timer);request.reject(new Error("Synthetic browser transport closed during a command."));
    }
    pending.clear();
  };
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++serial;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP ${method} timed out.`)); }, 25000);
    pending.set(id, { resolve, reject, timer }); ws.send(JSON.stringify({ id, method, params }));
  });
  closeBrowser = () => cdp("Browser.close");
  evaluate = async (expression) => {
    const result = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  await waitFor(evaluate, 'Boolean(window.__qa&&document.querySelector("[data-goal-probe]"))', "mounted real workflow");
  return { cdp, evaluate };
}

async function captureDesktop(cdp, name, { width = 1440, fullPage = false } = {}) {
  if (!process.env.ZPE_GOALS_SCREENSHOT_DIR) return;
  mkdirSync(process.env.ZPE_GOALS_SCREENSHOT_DIR, { recursive: true });
  await cdp("Emulation.setDeviceMetricsOverride", { width, height: 1050, deviceScaleFactor: 1, mobile: false });
  const dimensions = fullPage ? (await cdp("Page.getLayoutMetrics")).cssContentSize : null;
  const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: fullPage,
    ...(dimensions ? { clip: { x: 0, y: 0, width: dimensions.width, height: dimensions.height, scale: 1 } } : {}) });
  writeFileSync(path.join(process.env.ZPE_GOALS_SCREENSHOT_DIR, name), Buffer.from(shot.data, "base64"));
  if(fullPage&&dimensions){
    for(const [part,y] of [["top",0],["middle",Math.floor(dimensions.height/2)],["bottom",Math.max(0,dimensions.height-1050)]]){
      const image=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,clip:{x:0,y,width:dimensions.width,height:Math.min(1050,dimensions.height-y),scale:1}});
      writeFileSync(path.join(process.env.ZPE_GOALS_SCREENSHOT_DIR,name.replace(/\.png$/,"-"+part+".png")),Buffer.from(image.data,"base64"));
    }
  }
}

async function setField(evaluate, selector, value) {
  await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw new Error("Missing field "+${JSON.stringify(selector)});const proto=el.tagName==="SELECT"?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,"value").set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event(el.tagName==="SELECT"?"change":"input",{bubbles:true}));return true})()`);
}
async function click(evaluate, selector) {
  await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw new Error("Missing action "+${JSON.stringify(selector)});el.click();return true})()`);
}
async function homeAfterConfirmedActivity(evaluate, rowSelector) {
  await waitFor(evaluate,`!document.querySelector(${JSON.stringify(rowSelector)})?.classList.contains("activity-month-row--changed")`,"Activity save reconciled in the actual row");
  await click(evaluate,'a[data-nav-item="home"]');
  await waitFor(evaluate,'location.pathname!=="/activity"||document.body.innerText.includes("Your Activity entries are resolved.")',"confirmed Activity departure");
  if(await evaluate('location.pathname==="/activity"')){
    // A navigation requested while the save was settling can retain its guard.
    // Continue only after the real UI confirms every entry has resolved.
    assert.equal(await evaluate('document.body.innerText.includes("Your Activity entries are resolved.")'),true);
    await clickText(evaluate,"Continue");
  }
}
async function clickPointer(cdp, evaluate, selector) {
  const point=await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw new Error('Missing pointer action');el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`);
  await cdp("Input.dispatchMouseEvent",{type:"mouseMoved",...point});
  await cdp("Input.dispatchMouseEvent",{type:"mousePressed",...point,button:"left",clickCount:1});
  await cdp("Input.dispatchMouseEvent",{type:"mouseReleased",...point,button:"left",clickCount:1});
}
const repSelect = '[aria-label="Official goal management"] > label select';
const monthSelect = '[aria-label="Performance goals"] > .actions select';
const monthlyInput = '[data-person-goal] input[type="number"]';
const goalSubmit = '[data-person-goal] button[type="submit"]';
const probe = 'JSON.parse(document.querySelector("[data-goal-probe]").textContent)';
const homeMetrics = 'Object.fromEntries([...document.querySelectorAll("[aria-label=\\"Monthly snapshot\\"] dl > div")].map(x=>[x.querySelector("dt")?.textContent,x.querySelector("dd")?.textContent]))';

test("Home completed-day projection consumes actual Activity saves and confirmed calendar while Stats keeps today", browserOptions, async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate,cdp}=await launch("/?role=REP&homeProjection=1&qaDate=2026-11-06T15:00:00Z",t);
  await waitFor(evaluate,`${homeMetrics}["Projected Finish"]==="23"&&${homeMetrics}["Current SAI"]==="12"`,"5 completed-window items / 4 of 19 workdays");
  await cdp("Emulation.setTimezoneOverride",{timezoneId:"Asia/Tokyo"});
  assert.match(await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText'),/4\/19 workdays · Rounded down/);
  const forecastNote='[aria-label="Monthly snapshot"] .home-metric-tile:last-child [role="note"]';
  assert.match(await evaluate(`document.querySelector(${JSON.stringify(forecastNote)}).getAttribute("aria-label")`),/through 2026-11-05/);
  await captureDesktop(cdp,"home-projection-completed-desktop.png");
  if(process.env.ZPE_GOALS_SCREENSHOT_DIR){
    await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:700,deviceScaleFactor:1,mobile:true});
    const shot=await cdp("Page.captureScreenshot",{format:"png"});
    writeFileSync(path.join(process.env.ZPE_GOALS_SCREENSHOT_DIR,"home-projection-completed-mobile.png"),Buffer.from(shot.data,"base64"));
    assert.equal(await evaluate('document.documentElement.scrollWidth<=window.innerWidth'),true,"Projection note fits narrow Home");
    await cdp("Emulation.setDeviceMetricsOverride",{width:1440,height:1050,deviceScaleFactor:1,mobile:false});
  }
  await click(evaluate,'a[data-nav-item="repStats"]');
  await waitFor(evaluate,`${statsBenchmark}["Projected finish"]==="45.6"`,"Stats retains 12 items / 5 arrived days * 19");
  await click(evaluate,'a[data-nav-item="activity"]');
  const today='.activity-month-row--today input[aria-label^="Sold Allstate Items"]';
  await waitFor(evaluate,`document.querySelector(${JSON.stringify(today)})?.value==="7"`,"real today Activity editor");
  await setField(evaluate,today,"9");await evaluate('document.activeElement?.blur();true');
  await waitFor(evaluate,'window.__qa.activitySaves.length===1&&window.__qa.savedActivityRows["2026-11-06"]?.values.soldAllstateItems===9',"today's actual autosave confirmed");
  await homeAfterConfirmedActivity(evaluate,'.activity-month-row--today');
  await waitFor(evaluate,`${homeMetrics}["Current SAI"]==="14"&&${homeMetrics}["Projected Finish"]==="23"`,"today's save changes actuals without entering completed-day forecast");
  await click(evaluate,'a[data-nav-item="activity"]');
  const previous='tr[data-activity-date="2026-11-05"] input[aria-label^="Sold Allstate Items"]';
  await waitFor(evaluate,`document.querySelector(${JSON.stringify(previous)})?.value==="5"`,"completed-date editor");
  await setField(evaluate,previous,"6");await evaluate('document.activeElement?.blur();true');
  await waitFor(evaluate,'window.__qa.activitySaves.length===2&&window.__qa.savedActivityRows["2026-11-05"]?.values.soldAllstateItems===6',"completed-date autosave confirmed");
  await homeAfterConfirmedActivity(evaluate,'tr[data-activity-date="2026-11-05"]');
  await waitFor(evaluate,`${homeMetrics}["Current SAI"]==="15"&&${homeMetrics}["Projected Finish"]==="28"`,"completed-date save enters forecast: 6/4*19=28.5");
  await evaluate('window.__qa.calendarAvailability=[{dateKey:"2026-11-02",workingHours:4,standardHours:8,version:1}];window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate,`${homeMetrics}["Projected Finish"]==="31"&&${homeMetrics}["Current SAI"]==="15"`,"confirmed half-day calendar refresh: 6/3.5*18.5, floored");
  await click(evaluate,'a[data-nav-item="repStats"]');
  await waitFor(evaluate,`${statsBenchmark}["Projected finish"]==="61.7"`,"Stats still includes today: 15/4.5*18.5");
  assert.equal(await evaluate('window.__qa.activitySaves.length'),2);
  assert.equal(await evaluate('window.__qa.commands.length'),0,"No goal mutation needed for projection reads");
});

test("actual Home clock switches at cutoff without reload and reconciles focus and month rollover",browserOptions,async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate,cdp}=await launch("/?role=REP&homeProjection=1&qaDate=2026-11-06T22:59:59Z",t);
  await waitFor(evaluate,`${homeMetrics}["Projected Finish"]==="23"`,"pre-cutoff Home");
  const before=await evaluate('({url:location.href,scroll:window.scrollY,requests:window.__qa.requests.length})');
  // No focus, QA-date event, navigation or provider refresh: the real Home
  // observer's already scheduled one-second timer must perform this switch.
  await evaluate('window.__qa.now="2026-11-06T23:00:00Z";true');
  await waitFor(evaluate,`${homeMetrics}["Projected Finish"]==="45"`,"real scheduled Home cutoff callback");
  assert.match(await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText'),/5\/19 workdays · Rounded down/);
  assert.equal(await evaluate('location.href'),before.url);
  assert.equal(await evaluate('window.scrollY'),before.scroll);
  assert.equal(await evaluate('window.__qa.requests.length'),before.requests,"Cutoff refresh requires no data write or extra read");
  await captureDesktop(cdp,"home-projection-includes-today-desktop.png");
  await evaluate('window.__qa.setDate("2026-11-10T15:00:00Z");window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate,`${homeMetrics}["Projected Finish"]==="38"`,"visible focus uses new completed dates");
  await evaluate('window.__qa.setDate("2026-12-01T15:00:00Z");document.dispatchEvent(new Event("visibilitychange"));true');
  await waitFor(evaluate,`${homeMetrics}["Projected Finish"]==="Unavailable"&&document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText.includes("No completed workdays yet")`,"new month does not reuse last month's projection");
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method!=="GET").length'),0);
});

async function chooseRep(evaluate, id = "rep-a") {
  await waitFor(evaluate, `Boolean(document.querySelector(${JSON.stringify(repSelect)}))`, "Admin roster");
  await setField(evaluate, repSelect, id);
  await waitFor(evaluate, `Boolean(document.querySelector(${JSON.stringify(monthlyInput)}))`, "official editor");
}
async function saveGoal(evaluate, value) {
  const prior = await evaluate("window.__qa.commands.length");
  await setField(evaluate, monthlyInput, value);
  await click(evaluate, goalSubmit);
  await waitFor(evaluate, `window.__qa.commands.length===${prior + 1}&&!document.querySelector(${JSON.stringify(goalSubmit)})?.disabled`, "confirmed goal save and reload");
}

test("non-Rep Admin reaches Goals from header and manages next/current override, reset and zero", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { cdp, evaluate } = await launch("/agency-setup?role=ADMIN", t);
  await click(evaluate, 'a[data-nav-item="goals"]');
  await chooseRep(evaluate);
  await captureDesktop(cdp, "official-goals-desktop.png");
  assert.equal(await evaluate("location.pathname"), "/goals");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(monthSelect)}).value`), "2026-11");
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.url.includes("view=own-goal")||x.url.includes("activity-truth")).length'), 0);
  await saveGoal(evaluate, "80");
  assert.deepEqual(await evaluate("window.__qa.commands.at(-1)"), { action: "REP_GOAL", repId: "rep-a", effectiveMonth: "2026-11", expectedVersion: 0, monthlyItems: 80, daily: null });
  assert.deepEqual(await evaluate('window.__qa.assignments["rep-a"].history'), [{ effectiveMonth: "2026-10", value: "executive-service-manager" }]);
  await setField(evaluate, monthSelect, "2026-10");
  await saveGoal(evaluate, "60");
  assert.equal(await evaluate('window.__qa.repGoals["rep-a"].history.find(x=>x.effectiveMonth==="2026-10").value.monthlyItems'), 60);
  await saveGoal(evaluate, "0");
  await waitFor(evaluate, 'document.querySelector("[aria-label=\\"Performance goals\\"]").innerText.includes("0 SAI")', "explicit zero shown");
  await saveGoal(evaluate, "");
  await waitFor(evaluate, 'document.querySelector("[aria-label=\\"Performance goals\\"]").innerText.includes("40 SAI")', "reset to position fallback");
  assert.equal(await evaluate('window.__qa.repGoals["rep-a"].history.find(x=>x.effectiveMonth==="2026-11").value.monthlyItems'), 80);
  await setField(evaluate, repSelect, "rep-c");
  await waitFor(evaluate, 'document.querySelector("[aria-label=\\"Performance goals\\"]").innerText.includes("Not configured")', "unconfigured Rep distinguished");
  for (const width of [1440, 390]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: width < 600 });
    assert.equal(await evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth"), true, `No ${width}px overflow`);
  }
  await evaluate(`document.querySelector(${JSON.stringify(repSelect)}).focus();true`);
  assert.equal(await evaluate(`document.activeElement===document.querySelector(${JSON.stringify(repSelect)})`), true);
});

test("saved current official goals drive real Home daily plans, pyramid and Stats without changing math", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { cdp, evaluate } = await launch("/goals?role=ADMIN&personal=1", t);
  await chooseRep(evaluate);
  await setField(evaluate, monthSelect, "2026-10");
  await click(evaluate, '[data-person-goal] input[type="checkbox"]');
  // Input order is monthly target followed by the four labelled daily thresholds.
  await evaluate('(()=>{const el=[...document.querySelectorAll("[data-person-goal] label")].find(x=>x.textContent==="Calls").querySelector("input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(el,"200");el.dispatchEvent(new Event("input",{bubbles:true}));return true})()');
  await saveGoal(evaluate, "60");
  await waitFor(evaluate, `${probe}.kind==="available"&&${probe}.target===60`, "shared provider refreshed after actual save");
  await click(evaluate, 'a[data-nav-item="home"]');
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="29"&&document.querySelector("[aria-label=\\"Monthly snapshot\\"] [role=\\"progressbar\\"]")!==null`, "real Home computed model and confirmed calendar");
  assert.deepEqual(await evaluate(homeMetrics), { "Current SAI": "12", Target: "60", "Needed / Day": "3.7", "Projected Finish": "29" });
  assert.match(await evaluate('document.querySelector(".home-execution-metrics").innerText'), /200/);
  assert.match(await evaluate('document.querySelector(".home-execution-summary").innerText'), /Open/);
  await captureDesktop(cdp, "home-official-goals-desktop.png");
  await click(evaluate, 'a[data-nav-item="repStats"]');
  await waitFor(evaluate, 'document.querySelector("[data-monthly-benchmark]")!==null', "real Stats official benchmark");
  const stats = await evaluate('Object.fromEntries([...document.querySelectorAll("[data-monthly-benchmark] > div")].map(x=>[x.querySelector("dt").textContent,x.querySelector("dd").textContent]))');
  assert.deepEqual(stats, { "Current SAI": "12", "Official goal": "60", Remaining: "48", Attainment: "20.0%", "Projected finish": "26.4" });
  assert.equal(await evaluate('document.querySelector("[data-monthly-benchmark]").innerText.includes("20.0%")'), true);
  assert.equal(await evaluate('document.querySelectorAll("[aria-label=\\"Report month\\"]").length'), 1);
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.url.includes("view=own-goal")).length>=2'), true);
});

test("known official target stays visible when Activity is unavailable or no days were entered", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  for (const fixture of [{ target: 40, query: "activityFail=1", state: "Unavailable" }, { target: 0, query: "noActivity=1", state: "Not entered" }]) {
    const { evaluate } = await launch(`/?role=REP&target=${fixture.target}&${fixture.query}`, t);
    await waitFor(evaluate, `${probe}.kind==="available"&&document.querySelector("[aria-label=\\"Monthly snapshot\\"]")?.innerText.includes(${JSON.stringify(fixture.state)})`, "known goal and protected/empty Activity");
    const metrics = await evaluate(homeMetrics);
    assert.equal(metrics.Target, String(fixture.target));
    assert.equal(metrics["Current SAI"], fixture.state);
    assert.doesNotMatch(await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText'), /not configured/i);
  }
});

test("failed own-goal transport remains unavailable across Home and Stats while Activity stays known", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/?role=REP&ownFail=1", t);
  await waitFor(evaluate, `${probe}.kind==="unavailable"&&document.querySelector("[aria-label=\\"Monthly snapshot\\"]")?.innerText.includes("12")`, "failed goal read with known Activity");
  const home = await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText');
  assert.match(home, /unavailable/i);
  assert.doesNotMatch(home, /not configured/i);
  assert.doesNotMatch(await evaluate('document.querySelector(".home-execution-section").innerText'), /not configured/i);
  await click(evaluate, 'a[data-nav-item="repStats"]');
  await waitFor(evaluate, 'document.querySelector("#rep-stats-goal-title")!==null', "Stats after failure");
  const stats = await evaluate('document.querySelector("#rep-stats-goal-title").closest("section").innerText');
  assert.match(stats, /unavailable/i); assert.doesNotMatch(stats, /not configured/i);
  await evaluate('window.__qa.ownMode="ok";window.__qa.refreshGoal();true');
  await waitFor(evaluate, 'document.querySelector("[data-monthly-benchmark]")!==null', "retry returns official benchmark");
  assert.equal(await evaluate('document.querySelector("[data-monthly-benchmark]").innerText.includes("30.0%")'), true);
});

test("late goal response cannot replace a new own-Rep context", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/rep-stats?role=REP", t);
  await waitFor(evaluate, `${probe}.kind==="available"&&${probe}.target===40`, "initial own goal");
  await evaluate('window.__qa.ownMode="pending";window.__qa.refreshGoal();true');
  await waitFor(evaluate, 'window.__qa.pendingOwn.length===1', "old response held independently of abort");
  await evaluate('window.__qa.ownMode="ok";window.__qa.setSession({role:"REP",repId:"rep-b"});true');
  await waitFor(evaluate, `${probe}.kind==="available"&&${probe}.scope.repId==="rep-b"&&${probe}.target===65`, "new identity goal");
  await evaluate('window.__qa.pendingOwn.splice(0).forEach(finish=>finish());true');
  await sleep(100);
  assert.equal(await evaluate(`${probe}.scope.repId`), "rep-b");
  assert.equal(await evaluate(`${probe}.target`), 65);
  await waitFor(evaluate, 'document.querySelector("[data-monthly-benchmark]")?.innerText.includes("65")', "new Stats target retained");
  assert.doesNotMatch(await evaluate('document.querySelector(".stats-dashboard-header").innerText'), /Alpha/);
});

test("Admin management draft survives personal eligibility loss and clears on actual account change", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/goals?role=ADMIN&personal=1", t);
  await chooseRep(evaluate);
  await setField(evaluate, monthlyInput, "777");
  await evaluate('window.__qa.setSession({role:"ADMIN",personal:false});true');
  await waitFor(evaluate, `${probe}.kind==="protected"`, "personal authority removed");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(monthlyInput)}).value`), "777");
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Official goal management\\"]")!==null'), true);
  assert.equal(await evaluate("window.__qa.commands.length"), 0, "Losing personal context must never autosubmit management drafts");
  await evaluate('window.__qa.setSession({role:"ADMIN",personal:false,userId:"admin-b"});true');
  await waitFor(evaluate, `Boolean(document.querySelector(${JSON.stringify(repSelect)}))&&document.querySelector(${JSON.stringify(repSelect)}).value===""`, "actual account replaces management workspace");
  await chooseRep(evaluate);
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(monthlyInput)}).value`), "");
  assert.equal(await evaluate("window.__qa.commands.length"), 0);
});

test("external official-goal changes refresh on personal route entry and visible focus", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/?role=REP", t);
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="29"&&document.querySelector("[aria-label=\\"Monthly snapshot\\"] [role=\\"progressbar\\"]")!==null`, "initial personal Home and confirmed calendar");
  // Independent oracle: October 14 has 22 weekdays: Home uses 9 completed days; needed/day still includes today.
  assert.deepEqual(await evaluate(homeMetrics), { "Current SAI": "12", Target: "40", "Needed / Day": "2.2", "Projected Finish": "29" });
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Monthly SAI progress\\"]").getAttribute("aria-valuenow")'), "30");
  assert.match(await evaluate('document.querySelector(".home-execution-summary").innerText'), /Hit/);
  const reads = await evaluate('window.__qa.requests.filter(x=>x.url.includes("view=own-goal")).length');
  // Update only server fixture state. No same-tab save or goal-change event fires.
  await evaluate('window.__qa.repGoals["rep-a"]={version:1,history:[{effectiveMonth:"2026-10",value:{monthlyItems:55,daily:null}}]};true');
  await click(evaluate, 'a[data-nav-item="repStats"]');
  await waitFor(evaluate, `${probe}.kind==="available"&&${probe}.target===55&&document.querySelector("[data-monthly-benchmark]")?.innerText.includes("55")`, "external change read on route entry");
  assert.ok(await evaluate('window.__qa.requests.filter(x=>x.url.includes("view=own-goal")).length') > reads);
  await evaluate('window.__qa.repGoals["rep-a"]={version:2,history:[{effectiveMonth:"2026-10",value:{monthlyItems:75,daily:null}}]};window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate, `${probe}.kind==="available"&&${probe}.target===75&&document.querySelector("[data-monthly-benchmark]")?.innerText.includes("75")`, "external change read on visible focus");
  assert.equal(await evaluate("window.__qa.commands.length"), 0, "External refresh proof must not rely on this tab saving");
});

test("Admin My goals facet revalidates external changes without changing pathname or saving", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/goals?role=ADMIN&personal=1", t);
  await chooseRep(evaluate);
  await waitFor(evaluate, `${probe}.kind==="available"&&${probe}.target===40`, "initial own goal while managing official goals");
  const pathname = await evaluate("location.pathname");
  const reads = await evaluate('window.__qa.requests.filter(x=>x.url.includes("view=own-goal")).length');
  // Mutate the server fixture only. This tab has not saved or emitted a refresh event.
  await evaluate('window.__qa.repGoals["rep-a"]={version:1,history:[{effectiveMonth:"2026-10",value:{monthlyItems:72,daily:null}}]};true');
  await click(evaluate, '[aria-label="Goals view"] button:nth-of-type(2)');
  await waitFor(evaluate, `${probe}.kind==="available"&&${probe}.target===72&&document.querySelector(".goals-panel")?.innerText.includes("72 SAI")`, "fresh personal facet on the same Goals route");
  assert.equal(await evaluate("location.pathname"), pathname);
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Goals view\\"] button:nth-of-type(2)").getAttribute("aria-selected")'), "true");
  assert.ok(await evaluate('window.__qa.requests.filter(x=>x.url.includes("view=own-goal")).length') > reads);
  assert.equal(await evaluate("window.__qa.commands.length"), 0, "Facet freshness must not depend on a same-tab goal save");
});

test("confirmed Rep calendar changes only official Home and Stats forecast, leaving pace and actuals intact", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/?role=REP&calendarVariant=selected", t);
  // October has 22 weekdays. Remove one agency holiday, then add that holiday
  // and one blank Saturday: 23 total, Home 10 completed days, Stats 11 arrived days.
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="27"`, "confirmed Rep forecast on Home");
  assert.deepEqual(await evaluate(homeMetrics), {
    "Current SAI": "12", Target: "40", "Needed / Day": "2.2", "Projected Finish": "27",
  });
  assert.match(await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText'), /10\/23 workdays/);
  await click(evaluate, 'a[data-nav-item="repStats"]');
  const benchmark = 'Object.fromEntries([...document.querySelectorAll("[data-monthly-benchmark] > div")].map(x=>[x.querySelector("dt").textContent,x.querySelector("dd").textContent.trim()]))';
  await waitFor(evaluate, `${benchmark}["Projected finish"]==="25.1"`, "Stats retains its today-inclusive confirmed Rep forecast");
  assert.deepEqual(await evaluate(benchmark), { "Official goal": "40", "Current SAI": "12", Attainment: "30.0%", Remaining: "28", "Projected finish": "25.1" });
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
});

test("calendar read failure withholds official forecast, then visible refresh uses confirmed holiday dates", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/?role=REP&calendarFail=1", t);
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="Unavailable"&&${homeMetrics}["Current SAI"]==="12"`, "calendar unavailable with known actuals");
  assert.equal((await evaluate(homeMetrics))["Needed / Day"], "2.2");
  assert.match(await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText'), /Workdays unavailable/);
  await evaluate('window.__qa.calendarMode="ok";window.__qa.calendarHolidays=[{dateKey:"2026-10-12",name:"Synthetic holiday"}];window.dispatchEvent(new Event("focus"));true');
  // Same 12 saved SAI, 21 planned workdays and eight completed dates: 31.5 -> 31.
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="31"`, "fresh calendar replaces unavailable forecast");
  assert.equal((await evaluate(homeMetrics))["Needed / Day"], "2.2");
  assert.equal(await evaluate('window.__qa.commands.length'), 0);
});

const statsBenchmark = 'Object.fromEntries([...document.querySelectorAll("[data-monthly-benchmark] > div")].map(x=>[x.querySelector("dt").textContent,x.querySelector("dd").textContent.trim()]))';

const statsRepSelect = '[aria-label="Stats Rep"]';
const reportMonth = '[aria-label="Report month"]';
const reportAverage = (field) => 'document.querySelector(' + JSON.stringify('[data-report-primary="' + field + '"] > strong') + ')?.textContent';
const reportTotal = (field) => 'document.querySelector(' + JSON.stringify('[data-report-primary="' + field + '"] .report-primary-total b') + ')?.textContent';
const reportStat = (id) => 'document.querySelector(' + JSON.stringify('[data-report-stat="' + id + '"] dd') + ')?.textContent';
async function clickText(evaluate, label) {
  await evaluate(`(()=>{const button=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(label)});if(!button)throw new Error('Missing '+${JSON.stringify(label)});button.click();return true})()`);
}

test("report Stats exposes full useful report sections, pooled relationships, cents and populated desktop layouts", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { cdp, evaluate } = await launch("/rep-stats?role=REP&statsFixture=1", t);
  await waitFor(evaluate, reportAverage("calls") + '==="81.1"', "750 calls / 9.25 elapsed day equivalents");
  assert.deepEqual(await evaluate('[...document.querySelectorAll("[data-report-section]")].map(x=>x.dataset.reportSection)'),
    ["primary", "conversion", "talk", "household", "premium", "daily", "patterns", "evidence"]);
  assert.equal(await evaluate(reportTotal("calls")), "750");
  assert.match(await evaluate('document.querySelector(".report-coverage").textContent'), /2\/10/);
  assert.deepEqual(await evaluate(statsBenchmark), { "Official goal": "40", "Current SAI": "75", Attainment: "187.5%", Remaining: "0", "Projected finish": "172.3" });
  const expected = { policyToQuote: "50.0%", callsPerPolicy: "50.0", quotesPerTalkHour: "6.0", callsPerTalkHour: "150.0",
    bundleRatio: "33.3%", premiumPerTalkHour: "$15,700.12", totalPremium: "$78,500.60", allstatePremiumPerItem: "$1,000.00",
    nonAllstatePremiumPerItem: "$500.04", premiumPer100Calls: "$10,466.75", saiShare: "91.5%" };
  for (const [id, value] of Object.entries(expected)) assert.equal(await evaluate(reportStat(id)), value, id);
  assert.equal(await evaluate('document.querySelectorAll("[aria-label=\\"Report month\\"]").length'), 1);
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Stats view\\"]")'), null, "No activity/production segment hides useful report families");
  assert.equal(await evaluate('document.querySelector(".report-analysis-controls")'), null, "Deferred analysis controls are absent");
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Interval start\\"]")'), null);
  assert.equal(await evaluate('document.querySelectorAll("[data-report-chart] .report-chart-day").length'), 14);
  const distribution = await evaluate('(()=>{const row=[...document.querySelectorAll(".report-distribution-table tbody tr")].find(x=>x.querySelector("th").textContent==="Calls");return [...row.querySelectorAll("td")].map(x=>x.textContent)})()');
  assert.deepEqual(distribution.slice(0, 3), ["81.1", "375.0", "500"]);
  assert.match(distribution[3], /Oct 12/);
  const weeks = await evaluate('[...document.querySelectorAll(".report-weekly-table tbody tr")].map(x=>[...x.querySelectorAll("td")].map(c=>c.querySelector("strong")?.textContent??c.textContent))');
  assert.equal(weeks.length, 3);
  assert.equal(weeks.reduce((sum, row) => sum + Number(row[0].replaceAll(",", "")), 0), 750);
  assert.match(await evaluate('document.querySelectorAll("[data-weekly-metric=calls] .report-week-average")[2].textContent'), /333\.3/);
  const callsComparison = await evaluate('(()=>{const row=[...document.querySelectorAll(".report-comparison-table tbody tr")].find(x=>x.querySelector("th").textContent==="Calls");return [...row.querySelectorAll("td")].map(x=>x.textContent)})()');
  assert.ok(callsComparison.includes("750") && callsComparison.includes("150") && callsComparison.includes("400.0%"), JSON.stringify(callsComparison));
  assert.match(await evaluate('document.querySelector(".report-comparison-windows").textContent'), /Sep 1, 2026 to Sep 14, 2026/);
  assert.doesNotMatch(await evaluate('document.querySelector("[data-report-section=patterns]").textContent'), /Oct 16, 2026 to Oct 14, 2026/, "Unarrived halves must not display reversed ranges");
  await setField(evaluate,reportMonth,"0001-01");
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Report month\\"]").value'),"2026-10","Unsupported low-year month is safely rejected");
  assert.equal(await evaluate(reportTotal("calls")),"750");
  const tooltip = 'button[aria-label="Calls daily average calculation"]';
  await clickPointer(cdp, evaluate, tooltip);
  await waitFor(evaluate, 'document.querySelector("[role=tooltip]")?.innerText.includes("Working hours / 8")', "physical first-click calculation tooltip");
  await evaluate('document.querySelector(' + JSON.stringify(tooltip) + ').focus();true');
  await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await waitFor(evaluate, '!document.querySelector("[role=tooltip]")', "Escape closes calculation tooltip");
  await click(evaluate, tooltip);
  assert.equal(await evaluate('document.querySelector("[role=tooltip]")!==null'), true, "Click while already focused reopens");
  await evaluate('window.scrollBy(0,80);true');
  await waitFor(evaluate,'!document.querySelector("[role=tooltip]")',"Scrolling closes a displaced calculation tooltip");
  await evaluate('document.activeElement?.blur();true');
  await cdp("Input.dispatchMouseEvent", { type:"mouseMoved",x:5,y:5 });
  await evaluate('window.scrollTo(0,0);true');
  for (const width of [1440, 1280]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 1050, deviceScaleFactor: 1, mobile: false });
    const layout=await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,cards:[...document.querySelectorAll(".report-primary-card")].map(x=>({width:x.clientWidth,scroll:x.scrollWidth})),sections:[...document.querySelectorAll("[data-report-section]")].map(x=>({id:x.dataset.reportSection,width:x.clientWidth,scroll:x.scrollWidth}))})');
    assert.ok(layout.page<=layout.viewport, JSON.stringify(layout));
    assert.ok(layout.cards.every(x=>x.scroll<=x.width), JSON.stringify(layout));
    assert.ok(layout.sections.every(x=>x.scroll<=x.width), JSON.stringify(layout));
    await captureDesktop(cdp, `report-stats-full-${width}.png`, { width, fullPage:true });
  }
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
});

test("report ratios pool periods, may exceed 100 percent and apply the explicit unentered-zero rule",browserOptions,async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const pooled=await launch("/rep-stats?role=REP&pooledFixture=1",t);
  await waitFor(pooled.evaluate,reportStat("policyToQuote")+'==="20.0%"',"two policies / ten pooled quotes");
  assert.notEqual(await pooled.evaluate(reportStat("policyToQuote")),"55.6%","Do not average daily 100% and 11.1% ratios");
  const over=await launch("/rep-stats?role=REP&over100Fixture=1",t);
  await waitFor(over.evaluate,reportStat("policyToQuote")+'==="150.0%"',"three recorded policies / two quotes");
  assert.equal(await over.evaluate(reportStat("saiShare")),"100.0%","Unentered non-Allstate items contribute zero");
  assert.equal(await over.evaluate(reportStat("bundleRatio")),"0.0%","Unentered bundled households contribute zero");
  assert.equal(await over.evaluate(reportStat("allstatePremiumPerItem")),"$0.00","Unentered premium contributes zero with a positive item denominator");
  assert.equal(await over.evaluate(reportStat("nonAllstatePremiumPerItem")),"Unavailable","Zero denominator remains unavailable");
  await click(over.evaluate,'button[aria-label="Policy-to-quote ratio calculation"]');
  await waitFor(over.evaluate,'document.querySelector("[role=tooltip]")?.textContent.includes("not matched-customer probability")',"ratio business meaning available on demand");
});

test("team Stats defers both interactive analyses for Reps and Admins while retaining ordinary comparisons", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  for (const role of ["REP", "ADMIN"]) {
    const { cdp, evaluate }=await launch(`/rep-stats?role=${role}&personal=1&statsFixture=1&threshold=300&intervalStart=2026-10-12&intervalEnd=2026-10-14`, t);
    await waitFor(evaluate, reportAverage("calls")+'==="81.1"', `${role} report ready`);
    const deferred = await evaluate('({controls:document.querySelectorAll(".report-analysis-controls,.report-analysis-results,[aria-label=Threshold],[aria-label=\\"Interval start\\"],[aria-label=\\"Interval end\\"],[data-report-stat=concentration]").length,text:document.querySelector("[data-report-section=patterns]").textContent})');
    assert.equal(deferred.controls, 0, `${role} has no interactive analysis surface or result`);
    assert.doesNotMatch(deferred.text, /High\s*\/\s*low activity|Selected production window|sampled dates|At or above threshold/i);
    assert.match(deferred.text, /Period comparisons/);
    assert.equal(await evaluate(reportTotal("calls")), "750");
    assert.equal(await evaluate(reportStat("policyToQuote")), "50.0%");
    assert.equal(await evaluate('document.querySelectorAll(".report-weekly-table tbody tr").length'), 3);
    assert.match(await evaluate('document.querySelector(".report-comparison-windows").textContent'), /Sep 1, 2026 to Sep 14, 2026/);
    await setField(evaluate, reportMonth, "2026-09");
    await waitFor(evaluate, reportTotal("calls")+'==="150"', `${role} completed month still computes`);
    assert.equal(await evaluate('document.querySelector(".report-analysis-controls,.report-analysis-results,[data-report-stat=concentration]")'), null);
    assert.match(await evaluate('document.querySelector(".report-comparison-windows").textContent'), /Sep 1, 2026 to Sep 30, 2026/);
    assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0, "Viewing comparisons does not write Activity or configuration");
    await captureDesktop(cdp,`report-stats-deferred-panels-${role.toLowerCase()}-1440.png`,{width:1440,fullPage:true});
  }
});

test("historical report uses dated goals, full selected/prior months and never a retrospective projection", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { cdp,evaluate }=await launch("/rep-stats?role=REP&statsFixture=1",t);
  await waitFor(evaluate,reportAverage("calls")+'==="81.1"',"current report");
  await setField(evaluate,reportMonth,"2026-09");
  await waitFor(evaluate,`${statsBenchmark}["Official goal"]==="30"&&${reportTotal("calls")}==="150"`,"dated September goal and accepted September actuals");
  assert.deepEqual(await evaluate(statsBenchmark),{"Official goal":"30","Current SAI":"6",Attainment:"20.0%",Remaining:"24"});
  assert.equal(await evaluate('document.querySelectorAll("[data-report-chart] .report-chart-day").length'),30);
  assert.match(await evaluate('document.querySelector(".report-comparison-windows").textContent'),/Aug 1, 2026 to Aug 31, 2026/);
  assert.equal(await evaluate('window.__qa.requests.some(x=>x.url.includes("view=own-goal&month=2026-09"))'),true);
  assert.equal(await evaluate('window.__qa.requests.some(x=>x.url.includes("working-calendar?monthKey=2026-08"))'),true);
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Report month\\"]").max'),"2026-10");
  await captureDesktop(cdp,"report-stats-historical-1440.png",{width:1440,fullPage:true});
  await setField(evaluate,reportMonth,"2026-10");
  await evaluate('window.__qa.ownMode="fail";true');
  await setField(evaluate,reportMonth,"2026-09");
  await waitFor(evaluate,`${statsBenchmark}["Official goal"]==="Unavailable"&&${reportTotal("calls")}==="150"`,"historical goal failure protects only dependent benchmarks");
  assert.equal(await evaluate(reportStat("policyToQuote")),"20.0%");
  await evaluate('window.__qa.ownMode="ok";true');
  await clickText(evaluate,"Try again");
  await waitFor(evaluate,`${statsBenchmark}["Official goal"]==="30"`,"historical goal retry stays in selected month");
  await setField(evaluate,reportMonth,"2026-10");
  await waitFor(evaluate,`${statsBenchmark}["Official goal"]==="40"&&${statsBenchmark}["Projected finish"]==="172.3"`,"return to current dated goal and planned projection");
});

test("report calendar failures protect dependent rates without hiding totals or ratios, and retry is read-only", browserOptions, async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate}=await launch("/rep-stats?role=REP&calendarFail=1",t);
  await waitFor(evaluate,reportAverage("calls")+'==="Unavailable"',"calendar dependent average protected");
  assert.equal(await evaluate(reportTotal("calls")),"100");
  assert.equal(await evaluate(reportStat("callsPerPolicy")),"50.0");
  assert.equal((await evaluate(statsBenchmark))["Projected finish"],"Unavailable");
  await evaluate('window.__qa.calendarMode="ok";true');
  await clickText(evaluate,"Retry calendar");
  await waitFor(evaluate,reportAverage("calls")+'==="10.0"',"complete calendar retry");
  assert.equal((await evaluate(statsBenchmark))["Projected finish"],"26.4");
  const prior=await launch("/rep-stats?role=REP&statsFixture=1&priorCalendarFail=1",t);
  await waitFor(prior.evaluate,reportAverage("calls")+'==="81.1"',"current denominator independent of prior calendar failure");
  assert.equal(await prior.evaluate(reportStat("policyToQuote")),"50.0%");
  assert.equal(await prior.evaluate('window.__qa.requests.some(x=>x.url.includes("working-calendar?monthKey=2026-09"))'),true);
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'),0);
});

test("successful empty Activity is zero in report Stats while failed reads, missing goals and zero denominators stay distinct",browserOptions,async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const empty=await launch("/rep-stats?role=REP&noActivity=1",t);
  await waitFor(empty.evaluate,reportAverage("calls")+'==="0.0"',"successful empty scheduled average zero");
  assert.equal(await empty.evaluate(reportTotal("calls")),"0");
  assert.equal(await empty.evaluate(reportStat("policyToQuote")),"Unavailable");
  assert.deepEqual(await empty.evaluate(statsBenchmark),{"Official goal":"40","Current SAI":"0",Attainment:"0.0%",Remaining:"40","Projected finish":"0.0"});
  assert.match(await empty.evaluate('document.querySelector(".report-coverage").textContent'),/0\/10/);
  const failed=await launch("/rep-stats?role=REP&activityFail=1",t);
  await waitFor(failed.evaluate,reportTotal("calls")+'==="Unavailable"',"failed read is unavailable, not zero");
  assert.equal(await failed.evaluate(reportAverage("calls")),"Unavailable");
  assert.doesNotMatch(await failed.evaluate('document.querySelector(".report-coverage").textContent'),/0\/|dates entered/);
  await failed.evaluate('window.__qa.activityMode="ok";true');
  await clickText(failed.evaluate,"Retry Activity");
  await waitFor(failed.evaluate,reportTotal("calls")+'==="100"&&'+reportAverage("calls")+'==="10.0"',"explicit Activity retry returns known reporting");
  const zeroGoal=await launch("/rep-stats?role=REP&target=0&noActivity=1",t);
  await waitFor(zeroGoal.evaluate,`${statsBenchmark}["Official goal"]==="0"&&${statsBenchmark}["Current SAI"]==="0"`,"configured goal zero");
  assert.equal((await zeroGoal.evaluate(statsBenchmark)).Attainment,"Unavailable");
  await zeroGoal.evaluate('window.__qa.setSession({role:"REP",repId:"rep-c"});true');
  await waitFor(zeroGoal.evaluate,`${statsBenchmark}["Official goal"]==="Not configured"`,"missing own goal distinct from configured zero");
  assert.equal((await zeroGoal.evaluate(statsBenchmark))["Current SAI"],"0");
  await zeroGoal.evaluate('window.__qa.setSession({role:"ADMIN",personal:false});true');
  await waitFor(zeroGoal.evaluate,`document.querySelector(${JSON.stringify(statsRepSelect)})?.value===""&&document.querySelector("[data-monthly-benchmark]")===null`,"non-Rep Admin selects a target before report widgets");
  assert.equal(await empty.evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'),0);
});

test("late historical goal and calendar responses cannot replace a newer selected month or identity",browserOptions,async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate}=await launch("/rep-stats?role=REP&statsFixture=1",t);
  await waitFor(evaluate,reportAverage("calls")+'==="81.1"',"initial report");
  await evaluate('window.__qa.ownMode="pending";window.__qa.calendarMode="pending";true');
  await setField(evaluate,reportMonth,"2026-09");
  await waitFor(evaluate,'window.__qa.pendingOwn.length>=1&&window.__qa.pendingCalendar.some(x=>x.monthKey==="2026-09")',"historical responses held despite abort");
  await evaluate('window.__qa.ownMode="ok";window.__qa.calendarMode="ok";true');
  await setField(evaluate,reportMonth,"2026-10");
  await waitFor(evaluate,`${statsBenchmark}["Official goal"]==="40"&&${reportAverage("calls")}==="81.1"`,"current context restored");
  await evaluate('window.__qa.pendingOwn.splice(0).forEach(finish=>finish());window.__qa.pendingCalendar.splice(0).forEach(item=>item.finish());true');
  await sleep(100);
  assert.equal((await evaluate(statsBenchmark))["Official goal"],"40");
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Report month\\"]").value'),"2026-10");
  assert.equal(await evaluate(reportTotal("calls")),"750");
  await evaluate('window.__qa.setSession({role:"REP",repId:"rep-b"});true');
  await waitFor(evaluate,`${statsBenchmark}["Official goal"]==="65"`,"new own-Rep history");
  assert.equal(await evaluate('document.querySelector("[aria-label=Threshold],[aria-label=\\"Interval start\\"],.report-analysis-controls")'),null,"Deferred controls remain absent after an identity change");
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Report month\\"]").value'),"2026-10");
  assert.equal(await evaluate('document.querySelector(".stats-dashboard-header").textContent.includes("Alpha Rep")'),false);
  assert.equal(await evaluate('window.__qa.requests.some(x=>x.url.includes("repId="))'),false,"Personal Stats does not select another Rep via browser parameters");
});

test("readable Stats dates cover report windows, tooltips and source evidence without changing ISO inputs",browserOptions,async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {cdp,evaluate}=await launch("/rep-stats?role=REP&statsFixture=1",t);
  await waitFor(evaluate,reportAverage("calls")+'==="81.1"',"unchanged populated report calculations");
  const currentRange="Oct 1, 2026 to Oct 14, 2026";
  assert.ok((await evaluate('document.querySelector(".stats-dashboard-header").textContent')).includes(currentRange));
  assert.equal(await evaluate('document.querySelector(".report-goal .report-subheading > span").textContent'),"October 2026");
  assert.equal(await evaluate('document.querySelector(".report-weekly-table tbody th").textContent'),"Oct 1, 2026 to Oct 4, 2026");
  assert.match(await evaluate('document.querySelector(".report-comparison-windows").textContent'),/Sep 1, 2026 to Sep 14, 2026/);
  assert.match(await evaluate('document.querySelector("[data-report-section=patterns]").textContent'),/Oct 16, 2026 to Oct 31, 2026 \(not arrived\)/);
  assert.equal(await evaluate('document.querySelector(".report-evidence-summary dd").textContent'),currentRange);
  assert.match(await evaluate('document.querySelector(".report-chart-bar").title'),/^Oct 1, 2026:/);
  assert.equal(await evaluate('document.querySelector(".report-chart-date").textContent'),"1");
  const isoInputs=await evaluate('({month:document.querySelector("[aria-label=\\"Report month\\"]").value,monthMax:document.querySelector("[aria-label=\\"Report month\\"]").max,dates:document.querySelectorAll(".report-analysis-controls input[type=date]").length})');
  assert.deepEqual(isoInputs,{month:"2026-10",monthMax:"2026-10",dates:0});
  await evaluate('document.querySelectorAll(".report-details").forEach(x=>x.open=true);true');
  assert.equal(await evaluate('document.querySelector(".report-daily-table tbody th").textContent'),"Oct 1, 2026");
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".report-source-dates time")].map(x=>x.textContent)'),["Oct 14, 2026","Oct 12, 2026"]);
  assert.match(await evaluate('document.querySelector(".report-source-dates span").textContent'),/Oct 14, 2026.*CDT/);
  assert.equal(await evaluate('document.querySelector(".report-source-dates time").getAttribute("datetime")'),"2026-10-14");
  await click(evaluate,'button[aria-label="Calls / policy calculation"]');
  await waitFor(evaluate,'document.querySelector("[role=tooltip]")?.textContent.includes("Oct 1, 2026 to Oct 14, 2026")',"retained metric tooltip uses readable report window");
  assert.doesNotMatch(await evaluate('document.querySelector("[role=tooltip]").textContent'),/2026-10-01|2026-10-14/);
  await evaluate('document.querySelector("button[aria-label=\\"Calls / policy calculation\\"]").dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));true');
  await waitFor(evaluate,'!document.querySelector("[role=tooltip]")',"tooltip dismissed before desktop capture");
  await evaluate('document.activeElement?.blur();window.scrollTo(0,0);true');
  for(const width of [1440,1280]){
    await cdp("Emulation.setDeviceMetricsOverride",{width,height:1050,deviceScaleFactor:1,mobile:false});
    const layout=await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,wraps:[...document.querySelectorAll(".report-table-wrap")].map(x=>({width:x.clientWidth,scroll:x.scrollWidth})),weeks:[...document.querySelectorAll(".report-weekly-table tbody th")].map(x=>({text:x.textContent,width:x.getBoundingClientRect().width,height:x.getBoundingClientRect().height,scroll:x.scrollWidth,client:x.clientWidth,whiteSpace:getComputedStyle(x).whiteSpace,overflowWrap:getComputedStyle(x).overflowWrap}))})');
    assert.ok(layout.page<=layout.viewport,JSON.stringify(layout));
    assert.ok(layout.wraps.every(x=>x.scroll<=x.width),JSON.stringify(layout));
    assert.ok(layout.weeks.every(x=>x.scroll<=x.client),JSON.stringify(layout));
    const endpoints=await evaluate('[...document.querySelectorAll(".report-weekly-table tbody th > span")].map(x=>{const r=x.getBoundingClientRect(),cell=x.parentElement.getBoundingClientRect();return {text:x.textContent,whiteSpace:getComputedStyle(x).whiteSpace,lineBoxes:x.getClientRects().length,fitsCell:r.left>=cell.left-1&&r.right<=cell.right+1}})');
    assert.equal(endpoints.length,6,"Three weekly ranges retain both whole date endpoints");
    assert.ok(endpoints.every(x=>x.whiteSpace==="nowrap"&&x.lineBoxes===1&&x.fitsCell),JSON.stringify(endpoints));
    if(process.env.ZPE_GOALS_SCREENSHOT_DIR)writeFileSync(path.join(process.env.ZPE_GOALS_SCREENSHOT_DIR,`readable-dates-layout-${width}.json`),JSON.stringify({...layout,endpoints},null,2));
    await evaluate('window.scrollTo(0,0);true');
    await captureDesktop(cdp,`readable-dates-top-${width}.png`,{width});
    await evaluate('window.scrollTo(0,document.querySelector(".report-weekly-table").getBoundingClientRect().top+scrollY-84);true');
    await captureDesktop(cdp,`readable-dates-weekly-${width}.png`,{width});
    await evaluate('window.scrollTo(0,document.querySelector(".report-comparison-windows").getBoundingClientRect().top+scrollY-84);true');
    await captureDesktop(cdp,`readable-dates-comparison-${width}.png`,{width});
    await evaluate('document.querySelector(".report-source-dates").scrollIntoView({block:"center"});true');
    await captureDesktop(cdp,`readable-dates-source-${width}.png`,{width});
  }
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'),0);
});

test("readable Stats dates preserve year boundaries and are independent of the browser timezone",browserOptions,async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {cdp,evaluate}=await launch("/rep-stats?role=REP&qaDate=2027-01-04T17:00:00Z",t);
  await waitFor(evaluate,'document.querySelector(".report-comparison-windows")?.textContent.includes("Jan 1, 2027 to Jan 4, 2027")',"January report boundary");
  assert.match(await evaluate('document.querySelector(".report-comparison-windows").textContent'),/Dec 1, 2026 to Dec 4, 2026/);
  for(const timezoneId of ["America/Los_Angeles","Pacific/Kiritimati"]){
    await cdp("Emulation.setTimezoneOverride",{timezoneId});
    await evaluate('window.__qa.setDate("2027-01-05T17:00:00Z");true');
    await waitFor(evaluate,'document.querySelector(".stats-dashboard-header").textContent.includes("Jan 1, 2027 to Jan 5, 2027")',"date labels rerender after timezone override");
    await evaluate('window.__qa.setDate("2027-01-04T17:00:00Z");true');
    await waitFor(evaluate,'document.querySelector(".stats-dashboard-header").textContent.includes("Jan 1, 2027 to Jan 4, 2027")',"same agency date across browser timezones");
    assert.equal(await evaluate('document.querySelector(".report-weekly-table tbody th").textContent'),"Jan 1, 2027 to Jan 3, 2027");
    assert.equal(await evaluate('document.querySelector("[aria-label=\\"Report month\\"]").value'),"2027-01");
  }
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'),0);
});

test("Activity autosave then Stats return still refreshes totals while displaying readable tied dates",browserOptions,async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate}=await launch("/rep-stats?role=REP&statsFixture=1&fixedClock=1",t);
  await waitFor(evaluate,reportTotal("calls")+'==="750"',"initial Stats total");
  await click(evaluate,'a[data-nav-item="activity"]');
  const todayCalls='.activity-month-row--today input[aria-label^="Calls"]';
  await waitFor(evaluate,`document.querySelector(${JSON.stringify(todayCalls)})?.value==="250"`,"real Activity current-day input");
  await setField(evaluate,todayCalls,"500");
  await evaluate('document.activeElement?.blur();true');
  await waitFor(evaluate,'window.__qa.activitySaves.length===1&&window.__qa.savedActivityRows["2026-10-14"]?.values.calls===500',"actual Activity autosave transport confirmed");
  await waitFor(evaluate,'!document.querySelector(".activity-month-row--today")?.classList.contains("activity-month-row--changed")',"confirmed save leaves no unsaved row");
  await click(evaluate,'a[data-nav-item="repStats"]');
  await waitFor(evaluate,reportTotal("calls")+'==="1,000"&&'+reportAverage("calls")+'==="108.1"',"Stats immediately reads the recent saved input");
  assert.equal(await evaluate('window.__qa.activitySaves.length'),1,"Stats consumes the confirmed shared-store update without another write");
  const best=await evaluate('(()=>{const row=[...document.querySelectorAll(".report-distribution-table tbody tr")].find(x=>x.querySelector("th").textContent==="Calls");return row.querySelector("td:last-child span").title})()');
  assert.match(best,/Oct 12, 2026/);assert.match(best,/Oct 14, 2026/);assert.doesNotMatch(best,/2026-10-/);
  assert.equal(await evaluate('window.__qa.activitySaves[0].formValues.date'),"2026-10-14");
  assert.equal(await evaluate('window.__qa.activitySaves[0].formValues.calls'),"500");
  assert.match(await evaluate('document.querySelector(".stats-dashboard-header").textContent'),/Oct 1, 2026 to Oct 14, 2026/);
});


test("Admin Stats defaults eligible self, preserves period on Rep change, and keeps personal provider identity", browserOptions, async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate,cdp}=await launch("/rep-stats?role=ADMIN&personal=1&statsFixture=1",t);
  await waitFor(evaluate,reportTotal("calls")+'==="750"',"Admin own default report");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(statsRepSelect)}).value`),"rep-a");
  await setField(evaluate,reportMonth,"2026-09");
  await waitFor(evaluate,reportTotal("calls")+'==="150"',"historical report");
  await evaluate('window.__qa.adminRowsByRep["rep-b"]=[{date:"2026-09-15",values:{calls:80,soldAllstateItems:8}}];window.__qa.repGoals["rep-b"]={version:1,history:[{effectiveMonth:"2026-09",value:{monthlyItems:20,daily:null}}]};window.__qa.adminCalendarsByRep["rep-b"]=[{dateKey:"2026-09-15",workingHours:2,standardHours:8,version:1}];true');
  await setField(evaluate,statsRepSelect,"rep-b");
  await waitFor(evaluate,reportTotal("calls")+'==="80"&&'+reportAverage("calls")+'==="3.8"',"selected Rep historical totals and weighted calendar");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(reportMonth)}).value`),"2026-09");
  assert.equal((await evaluate(statsBenchmark))["Official goal"],"20");
  assert.equal((await evaluate(probe)).scope.repId,"rep-a","Administrative selection never retargets the global own goal provider");
  assert.equal(await evaluate('document.querySelector(".stats-dashboard-header").textContent.includes("Beta Rep")'),true);
  for(const width of [1440,1100]){
    await cdp("Emulation.setDeviceMetricsOverride",{width,height:1050,deviceScaleFactor:1,mobile:false});
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'),true,"Selected Stats does not overflow the desktop page");
    await captureDesktop(cdp,`admin-stats-selected-${width}.png`,{width,fullPage:true});
  }
});

test("Admin Stats requires explicit non-Rep selection and ordinary Reps remain own-only", browserOptions, async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const admin=await launch("/rep-stats?role=ADMIN",t);
  await waitFor(admin.evaluate,`document.querySelector(${JSON.stringify(statsRepSelect)})&&!document.querySelector(${JSON.stringify(statsRepSelect)}).disabled`,"non-Rep Admin selector");
  assert.equal(await admin.evaluate(`document.querySelector(${JSON.stringify(statsRepSelect)}).value`),"");
  assert.equal(await admin.evaluate('document.querySelector("[data-report-primary]")'),null);
  await setField(admin.evaluate,statsRepSelect,"rep-b");
  await waitFor(admin.evaluate,reportTotal("calls")+'==="10"',"selected Beta report without personal participation");
  assert.equal((await admin.evaluate(statsBenchmark))["Official goal"],"65");
  assert.equal(await admin.evaluate('window.__qa.requests.some(r=>r.url.startsWith("/api/agency-performance?view=own-goal"))'),false);
  const rep=await launch("/rep-stats?role=REP",t);
  await waitFor(rep.evaluate,reportTotal("calls")+'==="100"',"ordinary own report");
  assert.equal(await rep.evaluate(`document.querySelector(${JSON.stringify(statsRepSelect)})`),null);
  assert.equal(await rep.evaluate('window.__qa.requests.some(r=>r.url.startsWith("/api/august-mvp/admin-stats"))'),false);
});

test("Admin Stats rejects delayed Rep, period and account responses", browserOptions, async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate}=await launch("/rep-stats?role=ADMIN&personal=1",t);
  await waitFor(evaluate,reportTotal("calls")+'==="100"',"initial self report");
  await evaluate('window.__qa.adminStatsMode="pending";true');
  await setField(evaluate,statsRepSelect,"rep-b");
  await waitFor(evaluate,'window.__qa.pendingAdminStats.some(r=>r.repId==="rep-b")',"Beta request held");
  assert.notEqual(await evaluate(reportTotal("calls")),"100","Alpha totals are not shown under Beta");
  await setField(evaluate,reportMonth,"2026-09");
  await waitFor(evaluate,'window.__qa.pendingAdminStats.some(r=>r.month==="2026-09")',"historical request held");
  await evaluate('window.__qa.adminStatsMode="ok";window.__qa.setSession({role:"ADMIN",personal:false,userId:"other-admin",agencyId:"other-agency"});true');
  await waitFor(evaluate,`document.querySelector(${JSON.stringify(statsRepSelect)})?.value===""`,"new account starts unselected");
  await evaluate('window.__qa.pendingAdminStats.splice(0).forEach(r=>r.finish());true');await sleep(100);
  assert.equal(await evaluate('document.querySelector("[data-report-primary]")'),null,"No prior actor's report leaks after late replies");
  await setField(evaluate,statsRepSelect,"rep-c");
  await waitFor(evaluate,reportTotal("calls")+'==="0"',"new actor confirmed empty report");
});

test("Admin Stats keeps missing goals, failed sources and confirmed empty Activity distinct", browserOptions, async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate}=await launch("/rep-stats?role=ADMIN",t);
  await waitFor(evaluate,`Boolean(document.querySelector(${JSON.stringify(statsRepSelect)}))&&!document.querySelector(${JSON.stringify(statsRepSelect)}).disabled`,"roster ready");
  await setField(evaluate,statsRepSelect,"rep-c");
  await waitFor(evaluate,reportTotal("calls")+'==="0"&&'+reportAverage("calls")+'==="0.0"',"confirmed empty report");
  assert.equal((await evaluate(statsBenchmark))["Official goal"],"Not configured");
  await evaluate('window.__qa.ownMode="fail";true');await setField(evaluate,statsRepSelect,"rep-a");
  await waitFor(evaluate,reportTotal("calls")+'==="100"',"confirmed totals survive goal failure");
  assert.equal((await evaluate(statsBenchmark))["Official goal"],"Unavailable");
  await evaluate('window.__qa.calendarMode="fail";window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate,reportAverage("calls")+'==="Unavailable"',"calendar failure protects averages");
  assert.equal(await evaluate(reportTotal("calls")),"100");
  await evaluate('window.__qa.activityMode="fail";window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate,reportTotal("calls")+'==="Unavailable"',"failed Activity is not a zero report");
  await evaluate('window.__qa.activityMode="ok";window.__qa.calendarMode="ok";window.__qa.ownMode="ok";true');
  await clickText(evaluate,"Retry Stats");
  await waitFor(evaluate,reportTotal("calls")+'==="100"&&'+reportAverage("calls")+'==="10.0"',"explicit retry restores current input scope");
});

test("Admin Stats consumes a confirmed selected-Rep Activity amendment on return", browserOptions, async(t)=>{
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const {evaluate}=await launch("/rep-stats?role=ADMIN",t);
  await waitFor(evaluate,`Boolean(document.querySelector(${JSON.stringify(statsRepSelect)}))&&!document.querySelector(${JSON.stringify(statsRepSelect)}).disabled`,"Admin roster");
  await setField(evaluate,statsRepSelect,"rep-b");await waitFor(evaluate,reportTotal("calls")+'==="10"',"selected report");
  const href=await evaluate('[...document.querySelectorAll("a")].find(a=>a.textContent.trim()==="View Activity").getAttribute("href")');
  assert.equal(href,"/activity?repId=rep-b&month=2026-10");
  await evaluate(`window.__qa.navigate(${JSON.stringify(href)});true`);
  const calls='tr[data-activity-date="2026-10-14"] .activity-month-table__metric--calls input';
  await waitFor(evaluate,`Boolean(document.querySelector(${JSON.stringify(calls)}))&&!document.querySelector(${JSON.stringify(calls)}).disabled`,"contextual selected Activity editor");
  await setField(evaluate,calls,"30");
  await waitFor(evaluate,'window.__qa.adminActivitySaves.length===1&&window.__qa.savedAdminRows["rep-b"]?.["2026-10-14"]?.values.calls===30',"confirmed Admin amendment");
  await waitFor(evaluate,'!document.body.innerText.includes("Saving amendment")',"amendment settled");
  await click(evaluate,'a[data-nav-item="repStats"]');
  await waitFor(evaluate,`Boolean(document.querySelector(${JSON.stringify(statsRepSelect)}))&&!document.querySelector(${JSON.stringify(statsRepSelect)}).disabled`,"Stats return roster");
  await waitFor(evaluate,`document.querySelector(${JSON.stringify(statsRepSelect)})?.value==="rep-b"`,"Stats restores its independent selected Rep after unmount");
  await waitFor(evaluate,reportTotal("calls")+'==="30"',"Stats reads the newly confirmed selected Activity");
  assert.equal(await evaluate('window.__qa.adminActivitySaves.length'),1);
});

test("confirmed monthly goal and Position assignment reach the shared Goals Home and Stats readers", browserOptions, async(t)=>{
  const {evaluate}=await launch("/goals?role=ADMIN&personal=1",t);
  await chooseRep(evaluate);
  await setField(evaluate,monthSelect,"2026-10");
  await saveGoal(evaluate,"60");
  await setField(evaluate,'[data-person-position] select',"executive-account-manager");
  const before=await evaluate('window.__qa.commands.length');
  await click(evaluate,'[data-person-position] button[type=submit]');
  await waitFor(evaluate,`window.__qa.commands.length===${before+1}&&${probe}.target===60&&${probe}.daily.some(g=>g.metric==="CALLS"&&g.target===250)`,"shared provider updated for confirmed Position and override");
  await click(evaluate,'#goals-tab-personal');
  await waitFor(evaluate,'document.querySelector("#goals-view-personal .goals-context-strip")?.innerText.includes("60 SAI")',"personal Goals reads confirmed override");
  await click(evaluate,'a[data-nav-item="home"]');
  await waitFor(evaluate,`${homeMetrics}.Target==="60"&&document.querySelector(".home-execution-metrics")?.innerText.includes("250")`,"Home monthly and daily Position goals");
  assert.deepEqual(await evaluate(homeMetrics),{"Current SAI":"12",Target:"60","Needed / Day":"3.7","Projected Finish":"29"});
  await click(evaluate,'a[data-nav-item="repStats"]');
  await waitFor(evaluate,'document.querySelector("[data-monthly-benchmark]")?.innerText.includes("60")',"Stats confirmed goal benchmark");
  const stats=await evaluate('Object.fromEntries([...document.querySelectorAll("[data-monthly-benchmark] > div")].map(x=>[x.querySelector("dt").textContent,x.querySelector("dd").textContent]))');
  assert.equal(stats["Official goal"],"60");
  assert.equal(stats.Attainment,"20.0%");
  assert.equal(await evaluate('window.__qa.commands.length'),2);
});


test("B091 popup Save reaches real shared Goals Home Activity and Stats readers", browserOptions, async(t)=>{
  const {evaluate}=await launch("/agency-setup?role=ADMIN&personal=1&realPeople=1",t);
  await waitFor(evaluate,'!!document.querySelector(".userRow")',"People list");
  await click(evaluate,'.userRow');
  await clickText(evaluate,"Goals");
  await waitFor(evaluate,'!!document.querySelector("select[aria-label=Position]")',"popup Goals");
  await setField(evaluate,'select[aria-label=Position]',"executive-account-manager");
  await setField(evaluate,'.goalOverride input',"60");
  await click(evaluate,'.personFooter .primaryButton');
  await waitFor(evaluate,`window.__qa.popupCommands?.length===1&&${probe}.target===60&&${probe}.daily.some(g=>g.metric==="CALLS"&&g.target===250)`,"popup invalidates actual shared provider");
  await click(evaluate,'.personDialog .dialogClose');
  await waitFor(evaluate,'!document.querySelector(".personDialog")',"clean close");
  await evaluate('window.__qa.navigate("/goals?goalsView=personal");true');
  await waitFor(evaluate,'document.querySelector("#goals-view-personal .goals-context-strip")?.innerText.includes("60 SAI")',"Goals confirmed popup override");
  await click(evaluate,'a[data-nav-item="home"]');
  await waitFor(evaluate,`${homeMetrics}.Target==="60"&&document.querySelector(".home-execution-metrics")?.innerText.includes("250")`,"Home monthly and daily propagation");
  await click(evaluate,'a[data-nav-item="activity"]');
  await waitFor(evaluate,'!!document.querySelector(".activity-month-table")',"Activity still connected and available");
  await click(evaluate,'a[data-nav-item="repStats"]');
  await waitFor(evaluate,'document.querySelector("[data-monthly-benchmark]")?.innerText.includes("60")',"Stats updated goal");
  assert.equal(await evaluate('window.__qa.popupCommands.length'),1);
  assert.equal(await evaluate('window.__qa.commands.length'),0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'),[]);
});
