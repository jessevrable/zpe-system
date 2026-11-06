import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appRequire = createRequire(path.join(appDir, "package.json"));
const esbuild = createRequire(appRequire.resolve("tsx"))("esbuild");
const fixtureCleanups = new Set();
after(async () => {
  try {
    // Each launch owns its browser/server. Await any outstanding per-test cleanup
    // as well, including tests which open several independent browser fixtures.
    await Promise.all([...fixtureCleanups].map((close) => close()));
  } finally {
    const before = process.getActiveResourcesInfo();
    esbuild.stop();
    await new Promise((done) => setTimeout(done, 100));
    if (process.env.ZPE_BROWSER_ARTIFACT_DIR) {
      mkdirSync(process.env.ZPE_BROWSER_ARTIFACT_DIR, { recursive: true });
      writeFileSync(path.join(process.env.ZPE_BROWSER_ARTIFACT_DIR, "home-browser-cleanup.json"),
        JSON.stringify({ beforeCompilerStop: before, afterCompilerStop: process.getActiveResourcesInfo(),
          outstandingFixtures: fixtureCleanups.size }, null, 2));
    }
  }
});
const browserPath = [
  process.env.ZPE_BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].find((candidate) => candidate && existsSync(candidate));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const browserTestOptions = { timeout: 120000 };

async function captureReview(cdp, name) {
  if (!process.env.ZPE_BROWSER_ARTIFACT_DIR) return;
  mkdirSync(process.env.ZPE_BROWSER_ARTIFACT_DIR, { recursive: true });
  const result = await cdp("Page.captureScreenshot", { format: "png" });
  writeFileSync(path.join(process.env.ZPE_BROWSER_ARTIFACT_DIR, name), Buffer.from(result.data, "base64"));
}

async function waitFor(evaluate, expression, description, timeoutMs = 8000) {
  const started = performance.now();
  const maxAttempts = Math.max(20, Math.ceil(timeoutMs / 60));
  let attempts = 0;
  let lastValue;
  do {
    attempts++;
    lastValue = await evaluate(expression);
    if (lastValue) return lastValue;
    if (attempts >= maxAttempts || performance.now() - started >= timeoutMs) break;
    await sleep(60);
  } while (performance.now() - started < timeoutMs);
  throw new Error(`Timed out waiting for ${description} after ${attempts} attempts; last value: ${JSON.stringify(lastValue)}`);
}

const entry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { AgencySetupClient } from "./src/agency-setup/agency-setup-client";
const admin = {id:"qa-admin",setupVersion:1,displayName:"Sample Admin",approvedGoogleEmail:"admin@example.com",role:"ADMIN",repParticipation:false,accessSetting:"READY_FOR_FIRST_SIGN_IN",state:"ACTIVE",provider:{linked:true,status:"LINKED"},repProfile:null,validationIssues:[]};
const manager = {id:"qa-manager",setupVersion:1,displayName:"Sample Manager",approvedGoogleEmail:"manager@example.com",role:"MANAGER",repParticipation:false,accessSetting:"READY_FOR_FIRST_SIGN_IN",state:"AWAITING_FIRST_SIGN_IN",provider:{linked:false,status:"UNLINKED"},repProfile:null,validationIssues:[]};
if(location.search.includes("savedIssue=provider")) Object.assign(admin,{state:"SETUP_ISSUE",provider:{linked:true,status:"EMAIL_MISMATCH"},validationIssues:["The signed-in verified Google account does not match the approved email."]});
if(location.search.includes("savedIssue=role")) Object.assign(admin,{state:"SETUP_ISSUE",validationIssues:["Role and locked-template context are required."]});
const upgradeGrants=["VIEW_REP_ACTIVITY","AMEND_ACTIVITY","EDIT_OFFICIAL_REP_GOALS","MANAGE_AGENCY_GOALS","MANAGE_PERFORMANCE_POSITIONS","ASSIGN_PERFORMANCE_POSITION_TO_REP","MANAGE_AGENCY_HOLIDAY_LIST"].map(permission=>({
  permission,scope:permission==="MANAGE_AGENCY_GOALS"?"AGENCY_AGGREGATE":
    ["MANAGE_PERFORMANCE_POSITIONS","MANAGE_AGENCY_HOLIDAY_LIST"].includes(permission)?"SYSTEM":"ALL_REPS",
}));
const legacy={...admin,id:"qa-legacy",displayName:"Legacy Admin",approvedGoogleEmail:"legacy@example.com",setupVersion:3,templateVersion:1};
const payload = {users:location.search.includes("upgrade=1")?[admin,manager,legacy]:[admin,manager],adminTemplateUpgrade:{fromVersion:1,toVersion:2,grants:upgradeGrants},roles:[],summary:{activeUsers:1,awaitingFirstSignIn:1,inactiveUsers:0,setupIssues:0,activeRepProfiles:0,missingRepSetup:0}};
const hasPersonalRep = location.search.includes("personal=1");
window.__qa = {requests:[],routerPaths:[],patchAttempts:0,postMode:"duplicate",postAttempts:0,hasPersonalRep};
if(location.pathname==="/" && !location.search.includes("direct=1")) { history.replaceState({page:"before"},"","/before"); history.pushState({page:"setup"},"","/agency-setup"); }
window.addEventListener("popstate",()=>window.__qa.routerPaths.push(location.pathname));
window.fetch = async (input,init={}) => {
  const method = init.method || "GET";
  window.__qa.requests.push({method,body:init.body});
  const json = (body,status) => new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json"}});
  if(method==="GET" && String(input)==="/api/agency-setup") return json(payload,200);
  if(method==="GET" && String(input).startsWith("/api/agency-performance")) return json({ok:true,
    positions:[{id:"executive-account-manager",name:"Executive Account Manager",version:0,history:[{effectiveMonth:"0000-01",value:{monthlyItems:40,daily:{calls:250,policyQuotes:5,soldPolicies:2,talkMinutes:180}}}]}],
    assignments:{},repGoals:{},calendar:{month:"2026-10",today:"2026-10-23"},editorAccess:{positions:true,targets:true,holidays:true,reports:true},holidays:[]},200);
  if(method==="PATCH") {
    const input=JSON.parse(init.body);
    window.__qa.patchAttempts++;
    if(window.__qa.patchAttempts===1) return json({reason:"AGENCY_SETUP_UNAVAILABLE"},503);
    const saved={...admin,...input,id:admin.id,setupVersion:2,provider:admin.provider,repProfile:null,validationIssues:[],state:"ACTIVE"};
    payload.users[0]=saved;
    return json({user:saved},200);
  }
  if(method==="POST") {
    window.__qa.postAttempts++;
    if(window.__qa.postMode==="uncertain" && window.__qa.postAttempts===1) return json({reason:"AGENCY_SETUP_UNAVAILABLE"},503);
    if(window.__qa.postMode==="success" || window.__qa.postMode==="uncertain") {
      const input=JSON.parse(init.body);
      const user={id:"qa-created",setupVersion:1,displayName:input.displayName,approvedGoogleEmail:input.approvedGoogleEmail,role:input.role,repParticipation:false,accessSetting:input.accessSetting,state:"AWAITING_FIRST_SIGN_IN",provider:{linked:false,status:"UNLINKED"},repProfile:null,validationIssues:[]};
      payload.users.push(user);
      return json({user},200);
    }
    return new Promise(resolve=>{window.__qa.finishPost=()=>resolve(json({reason:"EMAIL_ALREADY_ASSIGNED",fieldErrors:{approvedGoogleEmail:"This Google email is already assigned."}},409));});
  }
  return json({reason:"AGENCY_SETUP_UNAVAILABLE"},503);
};
createRoot(document.getElementById("root")).render(React.createElement(AgencySetupClient));
`;

const performanceEntry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { PerformanceSetupClient } from "./src/agency-setup/performance-setup-client";
import { PersonGoalsPanel } from "./src/agency-setup/person-goals-panel";
import { AgencySetupClient } from "./src/agency-setup/agency-setup-client";
import { PrivateScenarioPanel } from "./src/august-mvp-shell/goals/private-scenario-panel";
import { HomeAgencySection } from "./src/august-mvp-shell/home-agency-section";
import { AugustMvpSurfacePage } from "./src/august-mvp-shell/app-frame";
import { SurfaceBrand, SurfaceNavigation } from "./src/august-mvp-shell/shell-navigation";
import { PerformanceDraftProvider } from "./src/auth/performance-drafts";
const month="2026-10";
const defaults=(calls)=>({monthlyItems:40,daily:{calls,policyQuotes:5,soldPolicies:2,talkMinutes:180}});
const positions=[
  {id:"executive-service-manager",name:"Executive Service Manager",version:0,history:[{effectiveMonth:"0000-01",value:defaults(100)}]},
  {id:"executive-account-manager",name:"Executive Account Manager",version:0,history:[{effectiveMonth:"0000-01",value:defaults(250)}]},
];
const actuals={month,today:"2026-10-23",targets:{allstateItems:400,vcItems:30},
  allstate:{items:94,baselineItems:90,coverageDate:"2026-10-22",additions:4,officialReport:true},
  vc:{items:18,coverageDate:"2026-10-20",officialReport:true,mayLagAllstate:true},
  ownGoal:{positionId:"executive-service-manager",positionName:"Executive Service Manager",monthlyItems:40,
    monthlySource:"POSITION",daily:defaults(100).daily}};
window.__qa={requests:[],role:location.search.includes("role=rep")?"REP":"ADMIN",
  agencyNow:"2026-10-23T12:00:00Z",
  hasPersonalRep:location.search.includes("role=rep")||location.search.includes("personal=1"),fullHome:location.search.includes("fullHome=1"),
  legacyAdmin:location.search.includes("legacy=1"),serverEditRevoked:location.search.includes("denied=1"),postMode:"fail",
  performance:{positions,assignments:{},repGoals:{},targets:{version:0,history:[]},holidays:[],reports:[],actuals,
    calendar:{month,today:actuals.today}}};
if(location.search.includes("persist=1") && sessionStorage.getItem("qa-performance")) window.__qa.performance=JSON.parse(sessionStorage.getItem("qa-performance"));
window.__qa.privateVersion=0;window.__qa.privateSaved=null;
if(location.search.includes("read=1")){
  window.__qa.performance.assignments["rep-qa"]={version:1,history:[{effectiveMonth:"2026-09",value:"executive-account-manager"}]};
  window.__qa.performance.repGoals["rep-qa"]={version:1,history:[{effectiveMonth:"2026-10",value:{monthlyItems:52,daily:null}}]};
  window.__qa.performance.targets={version:1,history:[{effectiveMonth:"2026-10",value:{allstateItems:400,vcItems:30}}]};
  window.__qa.performance.holidays=[{date:"2026-12-25",name:"Christmas",active:true,version:1}];
  window.__qa.performance.reports=[{stream:"VC",items:0,submissionDay:"2026-10-22",coverageDate:"2026-10-21",periodMonth:"2026-10",version:1,correctionCount:0}];
}
if(location.search.includes("vcMissing=1")) window.__qa.performance.actuals.vc={items:0,coverageDate:null,officialReport:false,mayLagAllstate:true};
if(location.search.includes("vcZero=1")) window.__qa.performance.actuals.vc={items:0,coverageDate:"2026-10-21",officialReport:true,mayLagAllstate:false};
window.__qa.navigate=(href)=>{history.pushState({},"",href);window.dispatchEvent(new Event("qa:navigate"));};
window.fetch=async(input,init={})=>{
  const method=init.method||"GET";
  window.__qa.requests.push({method,url:String(input),body:init.body});
  const json=(body,status)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json"}});
  if(String(input)==="/api/august-mvp/activity-truth") return json({ok:true,rows:[],trace:[],detail:"Synthetic Activity read"},200);
  if(String(input).startsWith("/api/private-goals")){
    if(method==="POST"){
      const command=JSON.parse(init.body);
      if(command.expectedVersion!==window.__qa.privateVersion) return json({ok:false,reason:"CONFLICT"},409);
      window.__qa.privateVersion++;window.__qa.privateSaved=command.action==="SAVE"?command.assumption:null;
      if(window.__qa.privateFailAfterPost) window.__qa.privateReadFail=true;
      return json({ok:true,version:window.__qa.privateVersion,savedAssumption:window.__qa.privateSaved},200);
    }
    if(window.__qa.privateReadFail) return json({ok:false,reason:"DATA_UNAVAILABLE"},503);
    const chosen=Number(new URL(String(input),location.origin).searchParams.get("window")||
      window.__qa.privateSaved?.windowMonths||1);
    const eligible=chosen===3;
    const coverage={historyFullWorkdays:65,historyEligibleDates:65,futureFullWorkdays:20,futureEligibleDates:20};
    const today=String(window.__qa.agencyNow||"2026-10-23T12:00:00Z").slice(0,10);
    const month=today.slice(0,7);
    const monthStart=(count)=>new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5))-count-1,1)).toISOString().slice(0,10);
    const windowEnd=new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5))-1,0)).toISOString().slice(0,10);
    return json({ok:true,version:window.__qa.privateVersion,savedAssumption:window.__qa.privateSaved,
      today,selectedWindow:chosen,window:{start:monthStart(chosen),end:windowEnd,monthCount:chosen},
      enteredDates:eligible?12:4,result:eligible?(window.__qa.privateSaved?{
        kind:"computed",startingActualThroughYesterday:3,plannedFromBeginningOfToday:37,historyRows:12,
        outputs:[{metric:"soldAllstateItems",kind:"computed",monthEnd:40,actualThroughYesterday:3}],coverage
      }:{kind:"ready",coverage}):{kind:"locked",coverage}},200);
  }
  const performanceView=String(input).startsWith("/api/agency-performance")
    ?new URL(String(input),location.origin).searchParams.get("view"):null;
  const person=window.__qa.person||(window.__qa.person={id:"qa-rep-user",setupVersion:1,
    displayName:"Sample Rep",approvedGoogleEmail:"rep@example.com",role:"REP",repParticipation:true,
    hireDate:"2025-01-01",accessSetting:"READY_FOR_FIRST_SIGN_IN",state:"ACTIVE",
    provider:{linked:true,status:"LINKED"},repProfile:{id:"rep-qa",displayName:"Sample Rep",hireDate:"2025-01-01",lifecycleStatus:"ACTIVE"},validationIssues:[]});
  if(String(input)==="/api/agency-setup"&&method==="GET") return json({users:[person],roles:[],
    adminTemplateUpgrade:{fromVersion:1,toVersion:2,grants:[]},
    summary:{activeUsers:1,awaitingFirstSignIn:0,inactiveUsers:0,setupIssues:0,activeRepProfiles:1,missingRepSetup:0}},200);
  if(String(input)==="/api/agency-setup"&&method==="PATCH"){
    const command=JSON.parse(init.body), data=window.__qa.performance, repId=person.repProfile.id;
    if(window.__qa.postMode==="pending") await new Promise(resolve=>{window.__qa.finishPerformancePost=resolve;});
    if(window.__qa.postMode==="fail") return json({ok:false,reason:"AGENCY_SETUP_UNAVAILABLE"},503);
    if(window.__qa.postMode==="conflict") return json({ok:false,reason:"GOALS_CHANGED"},409);
    const receipts=window.__qa.receipts||(window.__qa.receipts={});
    if(receipts[command.requestId]) return json(receipts[command.requestId],200);
    const goals=command.personGoals;
    if(goals && ((data.assignments[repId]?.version||0)!==goals.expectedAssignmentVersion ||
      (data.repGoals[repId]?.version||0)!==goals.expectedGoalVersion)) return json({ok:false,reason:"GOALS_CHANGED"},409);
    const profileChanged=command.displayName!==person.displayName||command.accessSetting!==person.accessSetting||
      command.role!==person.role||command.repProfile?.displayName!==person.repProfile.displayName;
    if(profileChanged) Object.assign(person,{displayName:command.displayName,accessSetting:command.accessSetting,
      role:command.role,setupVersion:person.setupVersion+1,repProfile:{...person.repProfile,...command.repProfile}});
    if(goals?.position) {
      const old=data.assignments[repId]||{version:0,history:[]};
      data.assignments[repId]={version:old.version+1,history:[...old.history.filter(e=>e.effectiveMonth!==data.calendar.month),
        {effectiveMonth:data.calendar.month,value:goals.position.positionId}]};
    }
    if(goals?.monthly){
      const old=data.repGoals[repId]||{version:0,history:[]};
      data.repGoals[repId]={version:old.version+1,history:[...old.history.filter(e=>e.effectiveMonth!==goals.monthly.effectiveMonth),
        {effectiveMonth:goals.monthly.effectiveMonth,value:{monthlyItems:goals.monthly.monthlyItems,daily:null}}]};
    }
    const result={ok:true,user:person,...(goals?{personGoals:{repId,agencyMonth:data.calendar.month,positions:data.positions,
      assignment:data.assignments[repId]||null,individual:data.repGoals[repId]||null}}:{})};
    receipts[command.requestId]=JSON.parse(JSON.stringify(result));
    if(location.search.includes("persist=1")) sessionStorage.setItem("qa-performance",JSON.stringify(data));
    if(window.__qa.loseSaveReply){window.__qa.loseSaveReply=false;return json({ok:false,reason:"AGENCY_SETUP_UNAVAILABLE"},503);}
    return json(result,200);
  }
  if(performanceView==="report"&&method==="GET"){
    const stream=new URL(String(input),location.origin).searchParams.get("stream");
    const result=()=>json({ok:true,report:{stream,submissionDay:"2026-09-15",coverageDate:"2026-09-14",
      periodMonth:"2026-09",items:stream==="VC"?20:80,version:2,correctionCount:1}},200);
    if(window.__qa.historyMode==="fail") return json({ok:false,reason:"AGENCY_PERFORMANCE_UNAVAILABLE"},503);
    if(window.__qa.historyMode==="pending") return new Promise(resolve=>{window.__qa.finishHistory=()=>resolve(result());});
    return result();
  }
  if(String(input).startsWith("/api/agency-performance")&&method==="GET"){
    if(window.__qa.serverDenied) return json({ok:false,reason:"ADMIN_ACCESS_REQUIRED"},403);
    if(window.__qa.failNextPerformanceGet){window.__qa.failNextPerformanceGet=false;
      return json({ok:false,reason:"AGENCY_PERFORMANCE_UNAVAILABLE"},503);}
    const canEdit=!window.__qa.serverEditRevoked;
    const editorAccess={positions:canEdit,targets:canEdit,holidays:canEdit,reports:!window.__qa.serverEditRevoked};
    if(performanceView==="setup") return json({ok:true,...window.__qa.performance,editorAccess},200);
    if(performanceView==="reporting") return json({ok:true,reports:window.__qa.performance.reports,actuals:window.__qa.performance.actuals,editorAccess},200);
    const {month,today,allstate,vc}=window.__qa.performance.actuals;
    const summary={ok:true,scope:{userId:"qa-admin",agencyId:"qa-agency",date:today,month},month,today,allstate:{...allstate},vc:{...vc}};
    if(window.__qa.summaryMode==="pending") return new Promise(resolve=>{window.__qa.finishSummary=()=>resolve(json(summary,200));});
    return json(summary,200);
  }
  if(String(input)==="/api/agency-performance"&&method==="POST"){
    if(window.__qa.role!=="ADMIN") return json({ok:false,reason:"ADMIN_ACCESS_REQUIRED"},403);
    if(window.__qa.postMode==="pending"){
      const succeeds=await new Promise(resolve=>{window.__qa.finishPerformancePost=resolve;});
      if(!succeeds) return json({ok:false,reason:"AGENCY_PERFORMANCE_UNAVAILABLE"},503);
    }
    if(window.__qa.postMode==="fail") return json({ok:false,reason:"AGENCY_PERFORMANCE_UNAVAILABLE"},503);
    if(window.__qa.postMode==="conflict") return json({ok:false,reason:"CONFLICT"},409);
    const command=JSON.parse(init.body);
    const data=window.__qa.performance;
    if(command.action==="POSITION_UPDATE"){
      const position=data.positions.find(item=>item.id===command.positionId);
      position.version++;
      position.name=command.name;
      position.history=[...position.history.filter(item=>item.effectiveMonth!==command.effectiveMonth),
        {effectiveMonth:command.effectiveMonth,value:{monthlyItems:command.monthlyItems,daily:command.daily}}];
    }
    if(command.action==="TARGETS"){
      data.targets.version++;
      data.targets.history=[...data.targets.history.filter(item=>item.effectiveMonth!==command.effectiveMonth),
        {effectiveMonth:command.effectiveMonth,value:{allstateItems:command.allstateItems,vcItems:command.vcItems}}];
    }
    if(command.action==="HOLIDAY_SAVE"){
      data.holidays=[...data.holidays.filter(item=>item.date!==command.date),
        {date:command.date,name:command.name,version:(data.holidays.find(item=>item.date===command.date)?.version||0)+1}];
    }
    if(command.action==="ASSIGN_POSITION"||command.action==="REP_GOAL"){
      const bucket=command.action==="ASSIGN_POSITION"?data.assignments:data.repGoals;
      const prior=bucket[command.repId]||{version:0,history:[]};
      const value=command.action==="ASSIGN_POSITION"?command.positionId:
        {monthlyItems:command.monthlyItems,daily:command.daily};
      bucket[command.repId]={version:prior.version+1,history:[...prior.history.filter(item=>item.effectiveMonth!==command.effectiveMonth),
        {effectiveMonth:command.effectiveMonth,value}]};
    }
    if(command.action==="REPORT"){
      const old=data.reports.find(item=>item.stream===command.stream&&item.submissionDay===(command.submissionDay||data.actuals.today));
      if(old){old.items=command.items;old.version++;old.correctionCount++;}
      else data.reports.push({stream:command.stream,submissionDay:data.actuals.today,
        coverageDate:command.stream==="ALLSTATE"?"2026-10-22":command.coverageDate,periodMonth:month,
        items:command.items,version:1,correctionCount:0});
    }
    if(location.search.includes("persist=1")) sessionStorage.setItem("qa-performance",JSON.stringify(data));
    return json({ok:true,result:command},200);
  }
  return json({ok:false,reason:"UNAVAILABLE"},503);
};
function currentView(){return location.search.includes("view=goals-full")?"goals-full":location.pathname.endsWith("/positions")||location.search.includes("view=positions")?"positions":
  location.pathname.endsWith("/settings")||location.search.includes("view=settings")?"settings":
  location.search.includes("view=person")?"person":location.search.includes("view=people-goals")?"people-goals":
    location.search.includes("view=private")?"private":"home";}
function FixtureApp(){
  const [view,setView]=React.useState(currentView);
  React.useEffect(()=>{const update=()=>setView(currentView());window.addEventListener("popstate",update);
    window.addEventListener("qa:navigate",update);return()=>{window.removeEventListener("popstate",update);
      window.removeEventListener("qa:navigate",update);};},[]);
  const home=React.createElement("main",{className:"august-shell august-shell--home"},React.createElement("div",{className:"august-shell__inner"},
    React.createElement("header",{className:"august-topbar"},React.createElement(SurfaceBrand),React.createElement(SurfaceNavigation,{activeId:"home"}),React.createElement("span",null,"Synthetic account")),
    React.createElement("section",{className:"august-hero"},React.createElement("div",{className:"august-hero__copy"},React.createElement("h1",null,"Home"))),
    React.createElement(HomeAgencySection)));
  const surface=view==="goals-full"?React.createElement(AugustMvpSurfacePage,{surfaceId:"goals"}):view==="home"?home:view==="people-goals"?React.createElement(AgencySetupClient):
    view==="private"?React.createElement(PrivateScenarioPanel,{scopeKey:"qa-agency:qa-user:rep-qa",officialMonthlyItems:40}):view==="person"
    ?React.createElement(PersonGoalsPanel,{repId:"rep-qa"})
    :React.createElement(PerformanceSetupClient,{mode:view,key:view});
  return React.createElement(PerformanceDraftProvider,null,surface);
}
createRoot(document.getElementById("root")).render(location.search.includes("strict=1")
  ?React.createElement(React.StrictMode,null,React.createElement(FixtureApp)):React.createElement(FixtureApp));
`;

// Real personal presentation with isolated inputs; no repository, API or production records.
const personalHomeModule = String.raw`
import React from "react";
import { HomeProgressOverview } from "./src/august-mvp-shell/activity/home-activity-status.tsx";
import { buildHomeProgressModel as buildPersonalProgressModel } from "./src/august-mvp-shell/activity/home-projection.ts";
import { homeFixtureActivityRow } from "./tests/fixtures/login-home-fixtures.ts";
export function HomeActivityRepositoryStatus(){
  if(!window.__qa.fullHome) return React.createElement("p",{"data-personal-home":"true"},"Personal widgets");
  const now=new Date(window.__qa.agencyNow),month=window.__qa.performance.actuals.month;
  const row={...homeFixtureActivityRow,date:window.__qa.performance.actuals.today,values:{...homeFixtureActivityRow.values,calls:100,policyQuotes:2,soldAllstateItems:2}};
  const dailyGoals=[{metric:"CALLS",targetValue:100,unit:"count"},{metric:"POLICY_QUOTES",targetValue:5,unit:"count"},{metric:"SOLD_POLICIES",targetValue:2,unit:"count"},{metric:"TALK_TIME_MINUTES",targetValue:180,unit:"minutes"}].map((goal,index)=>({...goal,id:"daily-"+index,period:"DAILY",official:true,mutationConnected:true,boundary:"AGENCY_SETUP_PYRAMID"}));
  const goal={id:"synthetic-goal",repId:row.activityOwnerRep.repId,periodKey:month,metric:"SOLD_ALLSTATE_ITEMS",targetValue:40,unit:"items",official:true,repEditable:false,mutationConnected:true,boundary:"AGENCY_SETUP_OFFICIAL_GOAL"};
  const progressModel=buildPersonalProgressModel({activityReadState:{kind:"available"},dailyGoals,goal,now,repId:row.activityOwnerRep.repId,rows:[row]});
  return React.createElement("div",{"data-personal-home":"true"},React.createElement(HomeProgressOverview,{displayName:"Sample Rep",dailyGoals,officialTarget:40,storageKind:"available",targetValue:undefined,progressModel}));
}
`;

async function prepareFixture(outDir, source = entry) {
  await esbuild.build({
    stdin: { contents: source, resolveDir: appDir, sourcefile: "agency-qa-entry.tsx", loader: "tsx" },
    bundle: true, format: "iife", platform: "browser", target: "es2022",
    outfile: path.join(outDir, "bundle.js"),
    define: { "process.env.NODE_ENV": '"production"',
      "process.env.NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE": '"firestore"' },
    plugins: [{
      name: "synthetic-auth-and-styles",
      setup(build) {
        build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
        build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: "navigation", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/(\.\.\/)?auth$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onResolve({ filter: /official-goals$/ }, () => ({ path: "official-goals", namespace: "qa" }));
        build.onResolve({ filter: /activity\/home-activity-status$/ }, () => ({ path: "personal-home", namespace: "qa" }));
        build.onResolve({ filter: /stats\/agency-date-clock$/ }, () => ({ path: "agency-clock", namespace: "qa" }));
        build.onResolve({ filter: /\.module\.css$/ }, () => ({ path: "styles", namespace: "qa" }));
        build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({
          contents: name === "link"
             ? 'import React from "react"; export default function Link({href,children,onClick,...props}) { return React.createElement("a",{...props,href,onClick:(event)=>{onClick?.(event);if(window.__qa?.performance&&!event.defaultPrevented&&href.startsWith("/")){event.preventDefault();window.__qa.navigate(href);}}},children); }'
            : name === "navigation"
               ? 'export function useSearchParams(){return new URLSearchParams(location.search);} export function usePathname(){return location.pathname;} export function useRouter(){return {push(href){window.__qa.routerPaths.push(href);history.pushState({},"",href);window.dispatchEvent(new Event("qa:navigate"));}}}'
            : name === "auth"
              ? 'import React from "react";\nconst ownCapabilities=["VIEW_HOME_REP_MODE","VIEW_OWN_ACTIVITY","EDIT_OWN_RECENT_ACTIVITY","VIEW_OWN_GOALS","VIEW_OWN_STATS","VIEW_PRIVATE_PLANNING","EDIT_OWN_PRIVATE_PLANNING"];\nlet cachedKey,cachedState;\nexport function useAuthSession(){\n const role=window.__qa.role||"ADMIN",key=JSON.stringify([role,window.__qa.serverEditRevoked,window.__qa.hasPersonalRep]);\n if(key!==cachedKey){\n  const reads=["VIEW_AGENCY_SETUP","VIEW_REP_PROFILE","VIEW_REP_OFFICIAL_GOALS","VIEW_AGENCY_GOALS","VIEW_AGENCY_ITEM_TOTAL"];\n  const reports=["SUBMIT_AGENCY_ALLSTATE_REPORT","SUBMIT_AGENCY_VC_REPORT"];\n  const capabilities=role==="REP"?ownCapabilities:window.__qa.serverEditRevoked?[...reads,...reports]:[...reads,...reports,"VIEW_REP_ACTIVITY","AMEND_ACTIVITY","MANAGE_PERFORMANCE_POSITIONS","MANAGE_AGENCY_GOALS","MANAGE_AGENCY_HOLIDAY_LIST","EDIT_OFFICIAL_REP_GOALS","ASSIGN_PERFORMANCE_POSITION_TO_REP"];\n  const own={scope:"OWN_REP",rep:{id:"rep-qa",displayName:"Sample Rep"},capabilities:ownCapabilities};\n  cachedState={kind:"authenticated",context:{role,capabilities,user:{id:"qa-admin",agencyId:"qa-agency"},...(role==="REP"?own:window.__qa.hasPersonalRep?{repParticipation:true,personalRep:own}:{})}};\n  cachedKey=key;\n }\n return {state:cachedState,refreshSession:async()=>{}};\n}\nexport function resolveAuthenticatedPersonalRepContext(){return window.__qa.hasPersonalRep?{kind:"resolved",context:{rep:{id:"rep-qa",displayName:"Sample Rep"}}}:{kind:"protected"};}\nexport function ProtectedActivityAccess({children}){return children;}\nexport function ProtectedPersonalAccess({children}){return children;}\nexport function AuthControls({onSignOutRequest}){return React.createElement("button",{type:"button",onClick:()=>onSignOutRequest?.(async()=>{window.__qa.signOutCalls=(window.__qa.signOutCalls||0)+1;await new Promise(resolve=>setTimeout(resolve,30));window.dispatchEvent(new Event("zpe:performance-drafts-clear"));const event=new Event("beforeunload",{cancelable:true});window.dispatchEvent(event);window.__qa.signOutPrevented=event.defaultPrevented;})},"Sign out");}\n'
              : name === "official-goals"
                ? 'export function guardOwnOfficialGoalResult(_state,result){return result;} export function OwnOfficialGoalReadNotice(){return null;} export function useOwnOfficialGoalForMonth(){return useOwnOfficialGoal();} const refresh=async()=>{}; export function useOwnOfficialGoal(){const officialGoal=window.__qa.performance?.actuals?.ownGoal??null;const dailyGoals=officialGoal?.daily?[["CALLS",officialGoal.daily.calls],["POLICY_QUOTES",officialGoal.daily.policyQuotes],["SOLD_POLICIES",officialGoal.daily.soldPolicies],["TALK_TIME_MINUTES",officialGoal.daily.talkMinutes]].map(([metric,targetValue],index)=>({id:"daily-"+index,metric,targetValue,unit:metric==="TALK_TIME_MINUTES"?"minutes":"count",period:"DAILY",official:true,mutationConnected:true,boundary:"AGENCY_SETUP_PYRAMID"})):[]; const goal=officialGoal?.monthlyItems==null?undefined:{id:"synthetic-goal",repId:"rep-qa",periodKey:window.__qa.performance.calendar.month,metric:"SOLD_ALLSTATE_ITEMS",targetValue:officialGoal.monthlyItems,unit:"items",official:true,repEditable:false,mutationConnected:true,boundary:"AGENCY_SETUP_OFFICIAL_GOAL"}; return {state:{kind:"available"},officialGoal,refresh,dailyGoals,goal};}'
              : name === "agency-clock"
                ? 'import {useEffect,useState} from "react";export function useAgencyDateClock(){const [now,setNow]=useState(()=>new Date(window.__qa.agencyNow||"2026-10-23T12:00:00Z"));useEffect(()=>{const refresh=()=>setNow(new Date(window.__qa.agencyNow));window.addEventListener("qa:daychange",refresh);return()=>window.removeEventListener("qa:daychange",refresh)},[]);return now;}'
              : name === "personal-home"
                ? personalHomeModule
              : 'export default new Proxy({}, { get: (_target,key) => String(key) });',
          loader: "js", resolveDir: appDir,
        }));
      },
    }],
  });
  writeFileSync(path.join(outDir, "style.css"), readFileSync(path.join(appDir, "src/app/globals.css")) + "\n" + readFileSync(path.join(appDir, "src/agency-setup/agency-setup.module.css")) + "\n" + readFileSync(path.join(appDir, "src/agency-setup/performance.module.css")) + "\n" + readFileSync(path.join(appDir, "src/agency-setup/setup-header.module.css")) + "\n" + readFileSync(path.join(appDir, "src/august-mvp-shell/home-agency-section.module.css")));
  writeFileSync(path.join(outDir, "index.html"), '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body style="margin:0"><div id="root"></div><script>window.__qaRuntimeErrors=[];window.addEventListener("error",event=>window.__qaRuntimeErrors.push(event.message));window.addEventListener("unhandledrejection",event=>window.__qaRuntimeErrors.push(String(event.reason)));</script><script src="/bundle.js"></script></body></html>');
}

let fixturePromise;
function getFixture() {
  fixturePromise ??= (async () => {
    const outDir = mkdtempSync(path.join(os.tmpdir(), "zpe-agency-browser-"));
    await prepareFixture(outDir);
    return outDir;
  })();
  return fixturePromise;
}
let performanceFixturePromise;
function getPerformanceFixture() {
  performanceFixturePromise ??= (async () => {
    const outDir = mkdtempSync(path.join(os.tmpdir(), "zpe-performance-browser-"));
    await prepareFixture(outDir, performanceEntry);
    return outDir;
  })();
  return performanceFixturePromise;
}

async function launch(outDir, url, t, readiness = 'document.querySelectorAll(".userRow").length===2') {
  const server = http.createServer((req, res) => {
    const file = req.url === "/style.css" ? "style.css" : req.url === "/bundle.js" ? "bundle.js" : "index.html";
    res.setHeader("content-type", file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "application/javascript" : "text/html");
    res.end(readFileSync(path.join(outDir, file)));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const profile = mkdtempSync(path.join(outDir, "profile-"));
  const browser = spawn(browserPath, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`,
    `http://127.0.0.1:${port}${url}`,
  ], { windowsHide: true, stdio: "ignore" });
  let ws;
  let closeBrowserProtocol;
  let closePromise;
  const browserHasExited = () => {
    if (browser.exitCode != null || browser.signalCode != null) return true;
    try { process.kill(browser.pid, 0); return false; }
    catch (error) { return error.code === "ESRCH"; }
  };
  const close = () => {
    if (closePromise) return closePromise;
    closePromise = (async () => {
    // Close this isolated browser through its own protocol before dropping the
    // socket. On Windows, terminating only the launcher can retain child handles.
    if (closeBrowserProtocol && ws?.readyState === WebSocket.OPEN) {
      try { await Promise.race([closeBrowserProtocol(), sleep(1500)]); } catch { /* Browser shutdown may close CDP before its reply. */ }
    }
    const socketClosed = new Promise((resolve) => {
      if (!ws || ws.readyState === WebSocket.CLOSED) return resolve();
      ws.addEventListener("close", resolve, { once: true });
      try { ws.close(); } catch { resolve(); }
    });
    // Let CDP finish its closing handshake before terminating this test's Edge.
    await Promise.race([socketClosed, sleep(500)]);
    function waitForBrowserExit(timeoutMs) {
      if (browserHasExited()) return Promise.resolve(true);
      return new Promise((resolve) => {
        const exited = () => { clearTimeout(timer); resolve(true); };
        const timer = setTimeout(() => { browser.off("exit", exited); resolve(browserHasExited()); }, timeoutMs);
        browser.once("exit", exited);
      });
    }
    let browserExited = await waitForBrowserExit(1000);
    if (!browserExited) { browser.kill(); browserExited = await waitForBrowserExit(3000); }
    let serverExited = false;
    const serverClosed = new Promise((resolve) => server.close(() => { serverExited = true; resolve(); }));
    server.closeAllConnections();
    await Promise.race([serverClosed, sleep(1000)]);
    if (!browserExited) {
      // A cleanup failure is a test failure, not a reason to hang the runner.
      browser.unref();
      throw new Error(`Synthetic browser ${browser.pid} did not exit after protocol close and termination.`);
    }
    browser.unref(); // The isolated process is confirmed gone, not abandoned.
    if (!serverExited) {
      server.unref();
      throw new Error(`Synthetic server on port ${port} did not close.`);
    }
    fixtureCleanups.delete(close);
    })();
    return closePromise;
  };
  // Register cleanup before waiting for Edge/CDP, including launch failures.
  fixtureCleanups.add(close);
  t.after(close);
  try {
  let debugPort;
  const portDeadline = Date.now() + 25000;
  while (!debugPort && Date.now() < portDeadline) {
    try { debugPort = Number(readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); }
    catch { await sleep(100); }
  }
  if (!debugPort) throw new Error(`Browser DevTools port unavailable (exit ${browser.exitCode}).`);
  let page;
  let lastListError;
  let observedTargets = [];
  const pageDeadline = Date.now() + 10000;
  while (!page && Date.now() < pageDeadline) {
    try {
      const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`, { signal: AbortSignal.timeout(1500) })).json();
      observedTargets = tabs.map((tab) => tab.url).slice(0, 10);
      page = tabs.find((tab) => tab.type === "page" && tab.url.startsWith(`http://127.0.0.1:${port}`));
    } catch (error) {
      lastListError = error;
      if (["EACCES", "EPERM"].includes(error.cause?.code)) break;
    }
    if (!page) await sleep(100);
  }
  if (!page) {
    const cause = lastListError?.cause;
    throw new Error(`Browser test page unavailable. DevTools /json/list at 127.0.0.1:${debugPort}: ${lastListError?.message ?? "no fetch error"}; cause: ${cause?.message ?? "none"}; observed targets: ${JSON.stringify(observedTargets)}`);
  }
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Browser DevTools WebSocket did not open within 10 seconds.")), 10000);
    ws.onopen = () => { clearTimeout(timer); resolve(); };
    ws.onerror = (error) => { clearTimeout(timer); reject(error); };
  });
  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject, timer } = pending.get(message.id);
    clearTimeout(timer);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  };
  ws.onclose = () => {
    for (const { reject, timer } of pending.values()) {
      clearTimeout(timer);
      reject(new Error("Browser DevTools WebSocket closed during a command."));
    }
    pending.clear();
  };
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    const detail = method === "Runtime.evaluate" ? `${method}: ${params.expression.slice(0, 100)}` : method;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Browser DevTools command timed out after 25 seconds: ${detail}`));
    }, 25000);
    pending.set(id, { resolve, reject, timer });
    try { ws.send(JSON.stringify({ id, method, params })); }
    catch (error) { clearTimeout(timer); pending.delete(id); reject(error); }
  });
  closeBrowserProtocol = () => cdp("Browser.close");
  const evaluate = async (expression) => {
    const result = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  try {
    await waitFor(evaluate, readiness, "loaded Agency Setup view", 25000);
  } catch (error) {
    let snapshot;
    try {
      snapshot = await Promise.race([
        evaluate('({url:location.href,readyState:document.readyState,userRows:document.querySelectorAll(".userRow").length,rootText:document.getElementById("root")?.innerText?.slice(0,500),rootHtmlLength:document.getElementById("root")?.innerHTML.length,requests:window.__qa?.requests?.map(x=>x.method).slice(0,10),runtimeErrors:window.__qaRuntimeErrors?.slice(0,5)})'),
        sleep(3000).then(() => ({ diagnostic: "snapshot timed out after 3 seconds" })),
      ]);
    } catch (diagnosticError) {
      snapshot = { diagnostic: String(diagnosticError) };
    }
    throw new Error(`${error.message}; readiness snapshot: ${JSON.stringify(snapshot)}`, { cause: error });
  }
  return { cdp, evaluate };
  } catch (error) {
    await close();
    throw error;
  }
}

async function key(cdp, name, code, virtualKey, modifiers = 0) {
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: name, code, windowsVirtualKeyCode: virtualKey, modifiers });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: name, code, windowsVirtualKeyCode: virtualKey, modifiers });
}

async function setField(evaluate, id, value) {
  await evaluate(`(()=>{const el=document.getElementById(${JSON.stringify(id)});const proto=el.tagName==="SELECT"?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,"value").set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event(el.tagName==="SELECT"?"change":"input",{bubbles:true}));return true})()`);
  await sleep(50);
}
async function setSelectorValue(evaluate, selector, value) {
  await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw new Error("Missing " + ${JSON.stringify(selector)});const proto=el.tagName==="SELECT"?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,"value").set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event(el.tagName==="SELECT"?"change":"input",{bubbles:true}));return true})()`);
  await sleep(50);
}

async function captureHomeScreenshot(cdp, name) {
  const directory = process.env.ZPE_BROWSER_ARTIFACT_DIR;
  if (!directory) return;
  mkdirSync(directory, { recursive: true });
  const result = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  writeFileSync(path.join(directory, name), Buffer.from(result.data, "base64"));
}

test("rendered Positions supports mobile Setup menu, persistent draft after failure, and versioned save", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const browser = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.body?.innerText.includes("Executive Service Manager")');
  const { cdp, evaluate } = browser;
  await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await waitFor(evaluate, 'document.documentElement.clientWidth===390', "mobile positions viewport");
  assert.equal(await evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth'), true);
  await evaluate('document.querySelector(".august-setup-menu__trigger").click();true');
  assert.equal(await evaluate('document.querySelector(".august-setup-menu__trigger").getAttribute("aria-expanded")'), "true");
  assert.equal(await evaluate('[...document.querySelectorAll(".august-setup-menu__item")].map(x=>x.innerText).join("|")'),
    "People|Positions & goals|Agency settings");
  await evaluate('document.querySelector(".august-setup-menu__trigger").dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));true');
  await waitFor(evaluate, 'document.querySelector(".august-setup-menu__trigger").getAttribute("aria-expanded")==="false"', "Escape closes Setup");
  await evaluate('const button=document.querySelector(".august-setup-menu__trigger");button.blur();button.focus();button.dispatchEvent(new MouseEvent("click",{bubbles:true,detail:0}));true');
  assert.equal(await evaluate('document.querySelector(".august-setup-menu__trigger").getAttribute("aria-expanded")'), "true");
  const serviceForm = 'form[data-position-id="executive-service-manager"]';
  await setSelectorValue(evaluate, `${serviceForm} input[type=number]`, "55");
  assert.equal(await evaluate('document.querySelector("form[data-position-id=executive-service-manager]").dataset.performanceDirty'), "true");
  await evaluate('window.__qa.confirmCalls=0;window.confirm=()=>{window.__qa.confirmCalls++;return false};document.querySelectorAll(".links a")[1].click();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "client navigation to settings");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")?.value==="55"', "position draft returns after Back");
  assert.equal(await evaluate('window.__qa.confirmCalls'), 0);
  await evaluate('document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").click();true');
  await waitFor(evaluate, 'document.querySelector("[role=alert]")?.innerText?.includes("Save could not be confirmed")', "failed save feedback");
  assert.equal(await evaluate('document.querySelector("form[data-position-id=executive-service-manager] input[type=number]").value'), "55");
  await evaluate('window.__qa.postMode="success";document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.positions[0].version===1', "position save");
  assert.equal(await evaluate('window.__qa.performance.positions[0].history.at(-1).effectiveMonth'), "2026-11");
  await setSelectorValue(evaluate, `${serviceForm} input[type=number]`, "61");
  await evaluate('window.__qa.performance.actuals.today="2026-11-01";window.__qa.performance.actuals.month="2026-11";window.__qa.performance.calendar.today="2026-11-01";window.__qa.performance.calendar.month="2026-11";window.__qa.agencyNow="2026-11-01T12:00:00Z";window.dispatchEvent(new Event("qa:daychange"));true');
  await waitFor(evaluate, 'document.body.innerText.includes("agency date changed")', "stale position draft warning");
  assert.equal(await evaluate('document.querySelector("form[data-position-id=executive-service-manager] input[type=number]").value'), "61");
  assert.equal(await evaluate('document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").closest("fieldset").disabled'), true);
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Refresh saved Setup").click();true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id=executive-service-manager] select")?.value==="2026-12"', "positions advance after refresh");
  assert.match(await evaluate('document.body.innerText'), /Saved information changed while this draft was open/);
});

test.skip("tab-only targets draft survives repeated Back and Forward, failed save, and explicit discard [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.body?.innerText.includes("Agency monthly targets")');
  const target = 'document.querySelectorAll("form")[0].querySelector("input[type=number]")';
  await setSelectorValue(evaluate, 'form input[type=number]', "490");
  assert.equal(await evaluate('localStorage.length'), 0);
  await evaluate('document.querySelectorAll(".links a")[1].click();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/positions"', "positions navigation");
  await evaluate('history.back();true');
  await waitFor(evaluate, `${target}?.value==="490"`, "target draft after Back");
  await evaluate('history.forward();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/positions"', "Forward navigation");
  await evaluate('history.back();true');
  await waitFor(evaluate, `${target}?.value==="490"`, "target draft after second Back");
  await evaluate('document.querySelectorAll("form")[0].querySelector("button[type=submit]").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Save could not be confirmed")', "failed target save");
  assert.equal(await evaluate(`${target}.value`), "490");
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Discard unsaved target changes").click();true');
  assert.equal(await evaluate(`${target}.value`), "");
  await evaluate('document.querySelectorAll(".links a")[1].click();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/positions"', "second positions navigation");
  await evaluate('history.back();true');
  await waitFor(evaluate, `${target}?.value===""`, "discarded target stays cleared");
});

test.skip("prior-current-month position and target drafts require explicit rollover mapping [target control retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const positions = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  const positionForm = 'form[data-position-id=executive-service-manager]';
  await setSelectorValue(positions.evaluate, `${positionForm} select`, "2026-10");
  await setSelectorValue(positions.evaluate, `${positionForm} input[type=number]`, "55");
  await positions.evaluate('window.__qa.performance.actuals.today="2026-11-01";window.__qa.performance.actuals.month="2026-11";window.__qa.performance.calendar.today="2026-11-01";window.__qa.performance.calendar.month="2026-11";window.__qa.agencyNow="2026-11-01T12:00:00Z";window.dispatchEvent(new Event("qa:daychange"));true');
  await waitFor(positions.evaluate, 'document.body.innerText.includes("agency date changed")', "position rollover warning");
  await positions.evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Refresh saved Setup").click();true');
  await waitFor(positions.evaluate, 'document.body.innerText.includes("Saved information changed while this draft was open")', "position rollover review");
  await positions.evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Restore draft for review").click();true');
  await waitFor(positions.evaluate, 'document.querySelector("form[data-position-id=executive-service-manager] select")?.value==="2026-10"', "expired position month shown honestly");
  assert.equal(await positions.evaluate('document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").disabled'), true);
  await setSelectorValue(positions.evaluate, `${positionForm} select`, "2026-11");
  assert.equal(await positions.evaluate('document.querySelector("form[data-position-id=executive-service-manager] input[type=number]").value'), "55");
  await positions.evaluate('window.__qa.postMode="success";document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").click();true');
  await waitFor(positions.evaluate, 'window.__qa.performance.positions[0].version===1', "remapped position save");
  assert.equal(await positions.evaluate('JSON.parse(window.__qa.requests.filter(x=>x.method==="POST").at(-1).body).effectiveMonth'), "2026-11");

  const settings = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.body?.innerText.includes("Agency monthly targets")');
  await setSelectorValue(settings.evaluate, 'form select', "2026-10");
  await setSelectorValue(settings.evaluate, 'form input[type=number]', "490");
  await settings.evaluate('window.__qa.performance.actuals.today="2026-11-01";window.__qa.performance.actuals.month="2026-11";window.__qa.performance.calendar.today="2026-11-01";window.__qa.performance.calendar.month="2026-11";window.__qa.agencyNow="2026-11-01T12:00:00Z";window.dispatchEvent(new Event("qa:daychange"));true');
  await waitFor(settings.evaluate, 'document.body.innerText.includes("agency date changed")', "target rollover warning");
  await settings.evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Refresh saved Setup").click();true');
  await waitFor(settings.evaluate, 'document.body.innerText.includes("Saved information changed while this draft was open")', "target rollover review");
  await settings.evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Restore draft for review").click();true');
  await waitFor(settings.evaluate, 'document.querySelector("form select")?.value==="2026-10"', "expired target month shown honestly");
  assert.equal(await settings.evaluate('document.querySelector("form button[type=submit]").disabled'), true);
  await setSelectorValue(settings.evaluate, 'form select', "2026-11");
  assert.equal(await settings.evaluate('document.querySelector("form input[type=number]").value'), "490");
  await settings.evaluate('window.__qa.postMode="success";document.querySelector("form button[type=submit]").click();true');
  await waitFor(settings.evaluate, 'window.__qa.performance.targets.version===1', "remapped target save");
  assert.equal(await settings.evaluate('JSON.parse(window.__qa.requests.filter(x=>x.method==="POST").at(-1).body).effectiveMonth'), "2026-11");
});

test.skip("Setup report draft survives navigation and failed save, then clears on confirmed save [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.querySelector("form[data-report-editor]")!==null');
  const items = 'document.querySelector("form[data-report-editor] input[type=number]")';
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=number]', "95");
  await evaluate('window.__qa.navigate("/agency-setup/positions");true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id]")!==null', "positions navigation from settings");
  await evaluate('history.back();true');
  await waitFor(evaluate, `${items}?.value==="95"`, "report draft back in settings");
  await evaluate('document.querySelector("form[data-report-editor] button[type=submit]").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Save could not be confirmed")', "failed Setup report save");
  assert.equal(await evaluate(`${items}.value`), "95");
  await evaluate('window.__qa.postMode="success";document.querySelector("form[data-report-editor] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.reports.length===1', "confirmed report save");
  await waitFor(evaluate, `${items}?.value===""`, "submitted report draft cleared");
});

test.skip("failed verification of a retained historical correction permits retry or discard [report editor retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.querySelector("form[data-report-editor]")!==null');
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=date]', "2026-09-15");
  await evaluate('[...document.querySelectorAll("form[data-report-editor] button")].find(x=>x.innerText==="Find report").click();true');
  await waitFor(evaluate, 'document.querySelector("form[data-report-editor] input[type=number]")?.value==="80"', "historical report draft");
  await evaluate('window.__qa.navigate("/agency-setup/positions");true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/positions"', "positions between historical reports");
  await evaluate('window.__qa.historyMode="fail";history.back();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Retry report verification")', "recoverable verification failure");
  assert.equal(await evaluate('document.querySelector("form[data-report-editor] fieldset").disabled'), true);
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Discard unverified report draft").click();true');
  await waitFor(evaluate, 'document.querySelector("form[data-report-editor] input[type=number]")?.value===""', "historical draft discarded");
});

test.skip("late historical lookup cannot overwrite newer edits after navigation [report editor retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.querySelector("form[data-report-editor]")!==null');
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=date]', "2026-09-15");
  await evaluate('window.__qa.historyMode="pending";[...document.querySelectorAll("form[data-report-editor] button")].find(x=>x.innerText==="Find report").click();true');
  await waitFor(evaluate, 'typeof window.__qa.finishHistory==="function"', "pending historical lookup");
  await evaluate('window.__qa.navigate("/agency-setup/positions");true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id]")!==null', "positions after pending lookup");
  await evaluate('window.__qa.navigate("/agency-setup/settings");true');
  await waitFor(evaluate, 'document.querySelector("form[data-report-editor] input[type=number]")!==null', "Setup report after navigation");
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=number]', "95");
  await evaluate('window.__qa.finishHistory();true');
  assert.equal(await evaluate('document.querySelector("form[data-report-editor] input[type=number]").value'), "95");
  await evaluate('window.__qa.navigate("/agency-setup/positions");true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id]")!==null', "positions after newer report edits");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'document.querySelector("form[data-report-editor] input[type=number]")?.value==="95"', "newer draft wins over late lookup");
});

test.skip("confirmed Setup save with failed refresh reports success and reloads before editing [target control retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.body?.innerText.includes("Agency monthly targets")');
  await setSelectorValue(evaluate, 'form input[type=number]', "490");
  await evaluate('window.__qa.postMode="success";window.__qa.failNextPerformanceGet=true;document.querySelector("form button[type=submit]").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Saved, but the latest Setup could not be loaded")', "confirmed Setup save with failed refresh");
  assert.equal(await evaluate('window.__qa.performance.targets.version'), 1);
  assert.equal(await evaluate('document.querySelector("form")===null'), true);
  assert.equal(await evaluate('document.body.innerText.includes("Save could not be confirmed")'), false);
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Try again").click();true');
  await waitFor(evaluate, 'document.querySelector("form input[type=number]")?.value==="490"', "fresh saved targets after retry");
});

test.skip("confirmed Setup report save with failed refresh never presents an uncertain write [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.querySelector("form[data-report-editor]")!==null');
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=number]', "95");
  await evaluate('window.__qa.postMode="success";window.__qa.failNextPerformanceGet=true;document.querySelector("form[data-report-editor] button[type=submit]").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Saved, but the latest Setup could not be loaded")', "confirmed Setup report save with failed refresh");
  assert.equal(await evaluate('window.__qa.performance.reports.length'), 1);
  assert.equal(await evaluate('document.querySelector("form[data-report-editor]")===null'), true);
  assert.equal(await evaluate('document.body.innerText.includes("Save could not be confirmed")'), false);
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Try again").click();true');
  await waitFor(evaluate, 'document.querySelector("form[data-report-editor] input[type=number]")?.value===""', "fresh Setup report editor after retry");
});

test("changed saved position requires explicit draft review before submission", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  const input = 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")';
  await setSelectorValue(evaluate, 'form[data-position-id=executive-service-manager] input[type=number]', "55");
  await evaluate('document.querySelectorAll(".links a")[1].click();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "settings navigation before conflict");
  await evaluate('window.__qa.performance.positions[0].version=2;window.__qa.performance.positions[0].name="Updated elsewhere";history.back();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Saved information changed while this draft was open")', "position conflict review");
  assert.equal(await evaluate(`${input}?.value`), "40");
  assert.equal(await evaluate('document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").closest("fieldset").disabled'), true);
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Restore draft for review").click();true');
  await waitFor(evaluate, `${input}?.value==="55"`, "explicit position draft restore");
  await evaluate('window.__qa.postMode="success";document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.positions[0].version===3', "reviewed position save");
  assert.equal(await evaluate('JSON.parse(window.__qa.requests.filter(x=>x.method==="POST").at(-1).body).expectedVersion'), 2);
});

test("a verified change away from Admin clears tab-only performance drafts", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  await setSelectorValue(evaluate, 'form[data-position-id=executive-service-manager] input[type=number]', "55");
  await evaluate('window.__qa.role="REP";window.__qa.navigate("/");true');
  await waitFor(evaluate, 'location.pathname==="/"', "Rep Home after role change");
  await evaluate('window.__qa.role="ADMIN";window.__qa.navigate("/agency-setup/positions");true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")?.value==="40"', "draft cleared after role change");
});

test("loss of Admin edit permission clears the affected tab draft", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  await setSelectorValue(evaluate, 'form[data-position-id=executive-service-manager] input[type=number]', "55");
  await evaluate('window.__qa.serverEditRevoked=true;window.__qa.navigate("/agency-setup/settings");true');
  await waitFor(evaluate, 'document.body.innerText.includes("Named holidays")', "read-only Admin view");
  await evaluate('window.__qa.serverEditRevoked=false;window.__qa.navigate("/agency-setup/positions");true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")?.value==="40"', "draft cleared after edit permission loss");
});

test("a fresh server read blocks stale-client draft restoration after edit grant revocation", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  await setSelectorValue(evaluate, 'form[data-position-id=executive-service-manager] input[type=number]', "55");
  await evaluate('document.querySelectorAll(".links a")[1].click();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "settings route before server revocation");
  await evaluate('window.__qa.serverEditRevoked=true;history.back();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Saved defaults history")', "fresh server edit denial");
  assert.equal(await evaluate('document.querySelector("form[data-position-id=executive-service-manager]")===null'), true);
  await evaluate('window.__qa.serverEditRevoked=false;window.__qa.navigate("/agency-setup/settings");true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "settings after restored server grant");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")?.value==="40"', "revoked draft was cleared");
});

test("confirmed server denial purges drafts while a temporary read failure retains them", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  const input = 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")';
  await setSelectorValue(evaluate, 'form[data-position-id=executive-service-manager] input[type=number]', "55");
  await evaluate('window.__qa.navigate("/agency-setup/settings");true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "settings before temporary failure");
  await evaluate('window.__qa.failNextPerformanceGet=true;history.back();true');
  await waitFor(evaluate, 'document.body.innerText.includes("AGENCY_PERFORMANCE_UNAVAILABLE")', "temporary Setup read failure");
  await waitFor(evaluate, '[...document.querySelectorAll("button")].some(x=>x.innerText==="Try again")', "temporary read retry control");
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Try again").click();true');
  await waitFor(evaluate, `${input}?.value==="55"`, "draft retained after temporary read failure");
  await evaluate('window.__qa.navigate("/agency-setup/settings");true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "settings before confirmed denial");
  await evaluate('window.__qa.serverDenied=true;history.back();true');
  await waitFor(evaluate, 'document.body.innerText.includes("ADMIN_ACCESS_REQUIRED")', "confirmed Setup denial");
  await waitFor(evaluate, '[...document.querySelectorAll("button")].some(x=>x.innerText==="Try again")', "confirmed denial retry control");
  assert.equal(await evaluate('document.querySelector("form[data-position-id=executive-service-manager]")===null'), true);
  await evaluate('window.__qa.serverDenied=false;[...document.querySelectorAll("button")].find(x=>x.innerText==="Try again").click();true');
  await waitFor(evaluate, `${input}?.value==="40"`, "draft purged after confirmed denial");
});

test("interrupted pending save keeps its draft until a failed outcome is known", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  const input = 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")';
  await setSelectorValue(evaluate, 'form[data-position-id=executive-service-manager] input[type=number]', "55");
  await evaluate('window.__qa.postMode="pending";document.querySelector("form[data-position-id=executive-service-manager] button[type=submit]").click();true');
  await waitFor(evaluate, 'typeof window.__qa.finishPerformancePost==="function"', "pending position save");
  assert.equal(await evaluate('[...document.querySelectorAll("button")].find(x=>x.innerText==="Discard unsaved position changes").disabled'), true);
  await evaluate('window.__qa.navigate("/agency-setup/settings");true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "browser-mandated navigation during save");
  await evaluate('window.__qa.finishPerformancePost(false);true');
  await evaluate('history.back();true');
  await waitFor(evaluate, `${input}?.value==="55"`, "failed pending save draft returned");
  assert.equal(await evaluate('window.__qa.performance.positions[0].version'), 0);
});

test("confirmed sign-out clears the in-memory draft before document departure", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=positions", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  await setSelectorValue(evaluate, 'form[data-position-id=executive-service-manager] input[type=number]', "55");
  await evaluate('window.confirm=()=>true;[...document.querySelectorAll("button")].find(x=>x.innerText==="Sign out").click();true');
  await waitFor(evaluate, 'window.__qa.signOutCalls===1 && window.__qa.signOutPrevented===false', "confirmed sign-out without second leave warning");
  await evaluate('window.__qa.navigate("/agency-setup/settings");true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup/settings"', "post-sign-out test route");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'document.querySelector("form[data-position-id=executive-service-manager] input[type=number]")?.value==="40"', "signed-out draft removed");
});

test("rendered People has no obsolete upgrade ceremony or request for a legacy Admin", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?upgrade=1", t,
    'document.querySelectorAll(".userRow").length===3');
  await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await evaluate('[...document.querySelectorAll(".userRow")].find(x=>x.innerText.includes("Legacy Admin")).click();true');
  await waitFor(evaluate, 'document.getElementById("selected-user-title")?.textContent==="Legacy Admin"', "legacy Admin selected");
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Admin permission template upgrade\\"]")===null'), true);
  assert.equal(await evaluate('document.body.innerText.includes("Upgrade Admin")'), false);
  assert.equal(await evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth'), true);
  assert.deepEqual(await evaluate('window.__qa.requests.filter(x=>x.method==="PATCH")'), []);
  assert.equal(await evaluate('window.__qaRuntimeErrors.length'), 0);
});

test.skip("rendered Agency settings supports dated report correction and compact VC freshness text [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings", t,
    'document.body?.innerText.includes("Update reported actuals")');
  assert.equal(await evaluate('document.body.innerText.includes("Official through 2026-10-22")'), true);
  await evaluate("document.querySelector('[aria-label=\"VC reporting freshness\"]').click();true");
  assert.equal(await evaluate('document.body.innerText.includes("Newer Allstate sales may not yet be reflected in VC.")'), true);
  await evaluate('window.__qa.postMode="success";true');
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=number]:required', "91");
  await evaluate('document.querySelector("form[data-report-editor] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.reports.length===1', "new report saved");
  await setSelectorValue(evaluate, 'form[data-report-editor] select', "ALLSTATE_2026-10-23");
  await waitFor(evaluate, 'document.body.innerText.includes("Correction reason")', "correction editor");
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=number]:required', "92");
  await setSelectorValue(evaluate, 'form[data-report-editor] input[minlength="3"]', "Corrected report typo");
  await evaluate('document.querySelector("form[data-report-editor] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.reports[0]?.correctionCount===1', "audited correction form");
  assert.equal(await evaluate('JSON.parse(window.__qa.requests.filter(x=>x.method==="POST").at(-1).body).reason'), "Corrected report typo");
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=date]', "2026-09-15");
  await evaluate('[...document.querySelectorAll("form[data-report-editor] button")].find(x=>x.innerText==="Find report").click();true');
  await waitFor(evaluate, 'document.querySelector("form[data-report-editor] input[type=number]")?.value==="80"', "historical correction lookup");
  assert.equal(await evaluate('document.body.innerText.includes("Correction reason")'), true);
  await setSelectorValue(evaluate, 'form[data-report-editor] select', "");
  await setSelectorValue(evaluate, 'form[data-report-editor] select[data-report-stream]', "VC");
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=date]', "2026-09-15");
  await evaluate('[...document.querySelectorAll("form[data-report-editor] button")].find(x=>x.innerText==="Find report").click();true');
  await waitFor(evaluate, 'document.querySelector("form[data-report-editor] input[type=number]")?.value==="20"', "historical VC lookup");
  assert.equal(await evaluate('document.querySelector("form[data-report-editor] input[data-vc-coverage]")?.min'), "2026-09-01");
  await setSelectorValue(evaluate, 'form[data-report-editor] input[type=number]:required', "21");
  await setSelectorValue(evaluate, 'form[data-report-editor] input[minlength="3"]', "Corrected old VC report");
  await evaluate('document.querySelector("form[data-report-editor] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.requests.filter(x=>x.method==="POST").length===3', "historical VC correction submitted");
  assert.equal(await evaluate('JSON.parse(window.__qa.requests.filter(x=>x.method==="POST").at(-1).body).submissionDay'), "2026-09-15");
});

test.skip("rendered Home shows agency actuals for Rep and Admin without non-rep personal widgets [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const rep = await launch(await getPerformanceFixture(), "/?role=rep", t,
    'document.querySelectorAll("[data-home-agency-summary] dd").length===4');
  assert.equal(await rep.evaluate(`document.querySelector('[data-home-agency-summary]').compareDocumentPosition(document.querySelector('[data-personal-home]')) & Node.DOCUMENT_POSITION_FOLLOWING`), 4);
  assert.equal(await rep.evaluate('document.querySelector("[data-personal-home]")!==null'), true);
  assert.equal(await rep.evaluate('document.querySelector("form, input")===null'), true);
  assert.equal(await rep.evaluate('document.body.innerText.includes("Monthly targets")||document.body.innerText.includes("Official goals for")'), false);
  assert.deepEqual(await rep.evaluate('[...document.querySelectorAll("[data-home-agency-summary] dt")].map(x=>x.innerText.replace(/\\s+i$/,""))'),
    ["SAI actual", "SAI month projection", "VC actual", "VC month projection"]);
  assert.deepEqual(await rep.evaluate('[...document.querySelectorAll("[data-home-agency-summary] dd")].map(x=>x.textContent)'),
    ["94", "—Unavailable", "18", "—Unavailable"]);
  assert.deepEqual(await rep.evaluate('window.__qa.requests.filter(x=>x.method==="GET").map(x=>x.url)'),
    ["/api/agency-performance?view=summary"]);
  const admin = await launch(await getPerformanceFixture(), "/?role=admin", t,
    'document.querySelectorAll("[data-home-agency-summary] dd").length===4');
  assert.equal(await admin.evaluate('document.querySelector("[data-personal-home]")===null'), true);
  assert.equal(await admin.evaluate('document.querySelector("form, input")===null'), true);
  assert.deepEqual(await admin.evaluate('[...document.querySelectorAll("[data-home-agency-summary] dd")].map(x=>x.textContent)'),
    ["94", "—Unavailable", "18", "—Unavailable"]);
  assert.deepEqual(await admin.evaluate('window.__qa.requests.filter(x=>x.method==="GET").map(x=>x.url)'),
    ["/api/agency-performance?view=summary"]);
  assert.equal(await admin.evaluate('window.__qa.requests.some(x=>x.method!=="GET")'), false);
});

test.skip("compact Home layout keeps four values, accessible freshness notes, and usable narrow layout [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getPerformanceFixture(), "/?role=rep", t,
    'document.querySelectorAll("[data-home-agency-summary] dd").length===4');
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1280, height: 620, deviceScaleFactor: 1, mobile: false });
  const desktop = await evaluate(`(()=>{const root=document.querySelector('[data-home-agency-summary]'),metrics=root.querySelector('dl'),box=root.getBoundingClientRect();return {height:box.height,columns:getComputedStyle(metrics).gridTemplateColumns.split(' ').length,values:[...root.querySelectorAll('dd')].map(el=>({text:el.textContent,clipped:el.scrollWidth>el.clientWidth})),overflow:document.documentElement.scrollWidth>innerWidth};})()`);
  assert.ok(desktop.height <= 130, JSON.stringify(desktop));
  assert.equal(desktop.columns, 4);
  assert.equal(desktop.overflow, false);
  assert.equal(desktop.values.some((value) => value.clipped), false);
  await captureHomeScreenshot(cdp, "home-agency-compact-desktop.png");
  await evaluate(`document.querySelector('[aria-label="SAI actuals source"]').focus();true`);
  assert.equal(await evaluate(`getComputedStyle(document.getElementById(document.activeElement.getAttribute('aria-describedby'))).display`), "block");
  await key(cdp, "Tab", "Tab", 9);
  assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), "VC reporting freshness");
  assert.equal(await evaluate('getComputedStyle(document.activeElement).outlineStyle!=="none"'), true);
  assert.equal(await evaluate(`document.getElementById(document.activeElement.getAttribute('aria-describedby')).textContent.includes('Reported through 2026-10-20')`), true);
  await key(cdp, "Escape", "Escape", 27);
  assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), "VC reporting freshness");
  assert.equal(await evaluate(`getComputedStyle(document.getElementById(document.activeElement.getAttribute('aria-describedby'))).display`), "none");
  await evaluate('document.activeElement.blur();document.querySelector("[aria-label=\\"VC reporting freshness\\"]").click();true');
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"VC reporting freshness\\"]").getAttribute("aria-expanded")'), "true");
  await captureHomeScreenshot(cdp, "home-agency-freshness-desktop.png");
  await evaluate('document.querySelector("[aria-label=\\"VC reporting freshness\\"]").click();document.activeElement.blur();true');
  await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 640, deviceScaleFactor: 1, mobile: true });
  assert.equal(await evaluate('getComputedStyle(document.querySelector("[data-home-agency-summary] dl")).gridTemplateColumns.split(" ").length'), 2);
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'), true);
  assert.equal(await evaluate('[...document.querySelectorAll("[data-home-agency-summary] dd")].every(el=>el.scrollWidth<=el.clientWidth)'), true);
  await captureHomeScreenshot(cdp, "home-agency-compact-narrow.png");
  assert.equal(await evaluate('window.__qaRuntimeErrors.length'), 0);
});

test.skip("Home refreshes confirmed saves and visible return while rejecting late prior-day results [agency scorecard retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?role=admin", t,
    'document.querySelectorAll("[data-home-agency-summary] dd").length===4');
  await evaluate('window.__qa.performance.actuals.allstate.items=96;window.dispatchEvent(new Event("zpe:agency-performance-changed"));true');
  await waitFor(evaluate, 'document.querySelector("[data-home-agency-summary] dd")?.textContent==="96"', "confirmed-save summary refresh");
  await evaluate('window.__qa.failNextPerformanceGet=true;window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate, 'document.body.innerText.includes("Agency actuals unavailable")', "unavailable refresh state");
  assert.equal(await evaluate('document.querySelectorAll("[data-home-agency-summary] dd").length'), 0);
  await evaluate('[...document.querySelectorAll("button")].find(el=>el.textContent==="Try again").click();true');
  await waitFor(evaluate, 'document.querySelector("[data-home-agency-summary] dd")?.textContent==="96"', "retry current actuals");
  await evaluate('window.__qa.summaryMode="pending";window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate, 'typeof window.__qa.finishSummary==="function"', "pending prior-day request");
  await evaluate('window.__qa.summaryMode="ready";window.__qa.agencyNow="2026-10-24T12:00:00Z";window.__qa.performance.actuals.today="2026-10-24";window.__qa.performance.actuals.allstate.items=97;window.dispatchEvent(new Event("qa:daychange"));true');
  await waitFor(evaluate, 'document.querySelector("[data-home-agency-summary] dd")?.textContent==="97"', "new agency-day summary");
  await evaluate('window.__qa.finishSummary();true');
  assert.equal(await evaluate('document.querySelector("[data-home-agency-summary] dd").textContent'), "97");
  assert.equal(await evaluate('window.__qa.requests.some(request=>request.method!=="GET")'), false);
  assert.equal(await evaluate('window.__qaRuntimeErrors.length'), 0);
});

test.skip("full synthetic Home places the compact agency strip below its heading and before the real pyramid [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const rep = await launch(await getPerformanceFixture(), "/?role=rep&fullHome=1", t,
    'document.querySelectorAll("[data-home-agency-summary] dd").length===4&&document.querySelector(".home-execution-section")!==null');
  await rep.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  const positions = await rep.evaluate(`(()=>{const box=selector=>{const value=document.querySelector(selector).getBoundingClientRect();return {top:value.top,bottom:value.bottom,height:value.height}};return {heading:box('.august-hero'),strip:box('[data-home-agency-summary]'),personal:box('[data-personal-home]'),pyramid:box('.home-execution-section'),cells:document.querySelectorAll('[data-home-agency-summary] dd').length,editor:!!document.querySelector('form[data-report-editor]'),overflow:document.documentElement.scrollWidth>innerWidth};})()`);
  assert.equal(positions.cells, 4);
  assert.equal(positions.editor, false);
  assert.equal(positions.overflow, false);
  assert.ok(positions.strip.height<=130, JSON.stringify(positions));
  assert.ok(positions.strip.top>=positions.heading.bottom&&positions.strip.top-positions.heading.bottom<=26, JSON.stringify(positions));
  assert.ok(positions.strip.bottom<=positions.personal.top&&positions.strip.bottom<=positions.pyramid.top, JSON.stringify(positions));
  await captureHomeScreenshot(rep.cdp, "home-full-rep-desktop.png");
  if(process.env.ZPE_BROWSER_ARTIFACT_DIR) writeFileSync(path.join(process.env.ZPE_BROWSER_ARTIFACT_DIR,"home-full-rep-layout.json"),JSON.stringify(positions,null,2));
  const admin = await launch(await getPerformanceFixture(), "/?role=admin&fullHome=1", t,
    'document.querySelectorAll("[data-home-agency-summary] dd").length===4');
  await admin.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  assert.equal(await admin.evaluate('document.querySelector("[data-personal-home], .home-execution-section, form[data-report-editor]")===null'), true);
  assert.equal(await admin.evaluate('document.querySelector("[data-nav-item=home]")?.getAttribute("href")'), "/");
  assert.equal(await admin.evaluate('document.querySelector("[data-nav-item=repStats]")===null'), true);
  await captureHomeScreenshot(admin.cdp, "home-non-rep-admin-desktop.png");
  assert.equal(await rep.evaluate('window.__qaRuntimeErrors.length'), 0);
  assert.equal(await admin.evaluate('window.__qaRuntimeErrors.length'), 0);
});

test.skip("legacy Admin has the same agency settings and report editors [report and target editors retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=settings&legacy=1", t,
    '[...document.querySelectorAll("form")].some(form=>form.querySelector("h2")?.textContent==="Agency monthly targets")');
  assert.equal(await evaluate('document.body.innerText.includes("Agency actuals")'), true);
  assert.equal(await evaluate('document.querySelector("form[data-report-editor]")!==null'), true);
  assert.equal(await evaluate('[...document.querySelectorAll("form")].some(form=>form.querySelector("h2")?.textContent==="Agency monthly targets")'), true);
  const home = await launch(await getPerformanceFixture(), "/?legacy=1", t,
    'document.querySelectorAll("[data-home-agency-summary] dd").length===4');
  assert.deepEqual(await home.evaluate('window.__qa.requests.filter(x=>x.method==="GET").map(x=>x.url)'),
    ["/api/agency-performance?view=summary"]);
  assert.equal(await home.evaluate('document.querySelector("form[data-report-editor]")===null'), true);
});

test("retired agency scorecards and editors are absent while named holidays remain", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const settings = await launch(await getPerformanceFixture(), "/?view=settings&read=1", t,
    'document.body?.innerText.includes("Named holidays")');
  assert.equal(await settings.evaluate('document.body.innerText.includes("Christmas")'), true);
  assert.equal(await settings.evaluate('document.querySelector("form[data-report-editor]")===null'), true);
  assert.equal(await settings.evaluate('document.body.innerText.includes("Agency monthly targets")'), false);
  assert.equal(await settings.evaluate('document.body.innerText.includes("Agency actuals")'), false);
  const home = await launch(await getPerformanceFixture(), "/?role=rep", t,
    'document.body?.innerText.includes("Home")');
  assert.equal(await home.evaluate('document.querySelector("[data-home-agency-summary]")===null'), true);
  assert.equal(await home.evaluate('window.__qa.requests.some(x=>x.url.includes("view=summary"))'), false);
});

test("unavailable edit authority retains saved position, goals and history without edit controls", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const positions = await launch(await getPerformanceFixture(), "/?view=positions&denied=1&read=1", t,
    'document.body?.innerText.includes("Saved defaults history")');
  const positionText = await positions.evaluate('document.body.innerText');
  assert.match(positionText, /Executive Account Manager/);
  assert.match(positionText, /October, 2026/);
  assert.match(positionText, /250 calls/);
  assert.equal(await positions.evaluate('document.querySelector("form[data-position-id]")===null'), true);
  const settings = await launch(await getPerformanceFixture(), "/?view=settings&denied=1&read=1", t,
    'document.body?.innerText.includes("Named holidays")');
  const settingsText = await settings.evaluate('document.body.innerText');
  assert.match(settingsText, /Christmas/);
  assert.doesNotMatch(settingsText, /Saved target history|VC: 0 items through/);
  assert.equal(await settings.evaluate('document.querySelector("form[data-report-editor]")===null'), true);
  const person = await launch(await getPerformanceFixture(), "/?view=person&denied=1&read=1", t,
    'document.body?.innerText.includes("goal editing is unavailable")');
  await person.evaluate('document.querySelector("details").open=true;true');
  const personText = await person.evaluate('document.body.innerText');
  assert.match(personText, /Executive Account Manager/);
  assert.match(personText, /52 SAI/);
  assert.match(personText, /Saved individual goal history/);
  assert.equal(await person.evaluate('document.querySelector("form[data-person-goal]")===null'), true);
});

test("People uses concise fields while Save and Discard retain draft behavior", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?direct=1", t,
    'document.querySelectorAll(".userRow").length===2');
  await evaluate('document.querySelector(".userRow").click();true');
  await waitFor(evaluate, 'Boolean(document.getElementById("setup-name"))', "person dialog");
  assert.equal(await evaluate('document.querySelector(".personDialog .formIntro")===null'), true);
  assert.equal(await evaluate('document.querySelector(".saveBar")===null'), true);
  await setField(evaluate, "setup-name", "Edited Admin");
  assert.equal(await evaluate('[...document.querySelectorAll("[aria-labelledby=selected-user-title] button")].some(x=>x.textContent==="Save changes")'), true);
  await evaluate('[...document.querySelectorAll("[aria-labelledby=selected-user-title] button")].find(x=>x.textContent==="Discard").click();true');
  await waitFor(evaluate, 'document.getElementById("setup-name")?.value==="Sample Admin"', "discarded People draft");
  await evaluate('document.querySelectorAll(".userRow")[1].focus();document.querySelectorAll(".userRow")[1].click();true');
  await waitFor(evaluate, 'document.getElementById("selected-user-title")?.textContent==="Sample Manager"', "incomplete user selection");
  assert.equal(await evaluate('document.querySelector(".personDialog .formIntro")===null'), true);
});

test("shared navigation aligns across both Setup shells at desktop and narrow widths", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const people = await launch(await getFixture(), "/?direct=1", t, 'Boolean(document.querySelector(".agency-topbar"))');
  const positions = await launch(await getPerformanceFixture(), "/?view=positions", t, 'Boolean(document.querySelector(".agency-topbar"))');
  for (const width of [1440, 390]) {
    const bars = [];
    for (const surface of [people, positions]) {
      await surface.cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      bars.push(await surface.evaluate(`(() => { const bar=document.querySelector('.agency-topbar,.august-topbar').getBoundingClientRect();
        return {left:bar.left,right:bar.right,page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}; })()`));
    }
    for (const bar of bars) assert.ok(bar.page <= bar.viewport, `Navigation must not widen ${width}px page: ${JSON.stringify(bars)}`);
    assert.ok(bars.every((bar) => Math.abs(bar.left - bars[0].left) <= 1 && Math.abs(bar.right - bars[0].right) <= 1),
      `Navigation alignment differs at ${width}px: ${JSON.stringify(bars)}`);
  }
});

test.skip("VC not reported is distinct from a saved zero report on Home and Settings [retired by B089]", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  for (const view of ["home", "settings"]) {
    const path = view === "home" ? "/" : "/?view=settings";
    const separator = path.includes("?") ? "&" : "?";
    const missing = await launch(await getPerformanceFixture(), path + separator + "vcMissing=1", t,
      'document.body?.innerText.includes("Not reported")');
    if (view === "home") assert.equal(await missing.evaluate('document.querySelectorAll("[data-home-agency-summary] dd")[2].innerText'), "Not reported");
    else assert.match(await missing.evaluate('document.body.innerText'), /VC items\s+—\s+Not reported/);
    const savedZero = await launch(await getPerformanceFixture(), path + separator + "vcZero=1", t,
      view === "home" ? 'document.querySelectorAll("[data-home-agency-summary] dd").length===4'
        : 'document.body?.innerText.includes("Reported through 2026-10-21")');
    if (view === "home") {
      assert.equal(await savedZero.evaluate('document.querySelectorAll("[data-home-agency-summary] dd")[2].innerText'), "0");
      await savedZero.evaluate('document.querySelector("[aria-label=\\"VC reporting freshness\\"]").click();true');
      assert.equal(await savedZero.evaluate('document.body.innerText.includes("Reported through 2026-10-21")'), true);
    } else assert.match(await savedZero.evaluate('document.body.innerText'), /VC items\s+0\s+Reported through 2026-10-21/);
  }
});

test("StrictMode effect replay reloads Setup and People after the first request is canceled", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const positions = await launch(await getPerformanceFixture(), "/?view=positions&strict=1", t,
    'document.querySelector("form[data-position-id=executive-service-manager]")!==null');
  assert.equal(await positions.evaluate('document.body.innerText.includes("Loading saved setup")'), false);
  const person = await launch(await getPerformanceFixture(), "/?view=person&strict=1", t,
    'document.querySelector("form[data-person-goal]")!==null');
  assert.equal(await person.evaluate('document.body.innerText.includes("Loading position and goal settings")'), false);
});

test("rendered People position and individual goal edits keep history and reset to position default", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=person", t,
    'document.querySelector("[data-person-position]")!==null');
  await evaluate('window.__qa.postMode="success";true');
  await setSelectorValue(evaluate, 'form[data-person-position] select', "executive-service-manager");
  await evaluate('document.querySelector("form[data-person-position] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.assignments["rep-qa"]?.version===1', "position assignment");
  await setSelectorValue(evaluate, 'form[data-person-goal] input[type=number]', "52");
  await evaluate('document.querySelector("form[data-person-goal] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.repGoals["rep-qa"]?.version===1', "individual override");
  assert.equal(await evaluate('window.__qa.performance.repGoals["rep-qa"].history[0].value.monthlyItems'), 52);
  assert.equal(await evaluate('document.body.innerText.includes("Next month")&&document.body.innerText.includes("52")'), true);
  await setSelectorValue(evaluate, 'form[data-person-goal] input[type=number]', "");
  await evaluate('document.querySelector("form[data-person-goal] button[type=submit]").click();true');
  await waitFor(evaluate, 'window.__qa.performance.repGoals["rep-qa"]?.version===2', "individual reset");
  assert.equal(await evaluate('window.__qa.performance.repGoals["rep-qa"].history[0].value.monthlyItems'), null);
  assert.equal(await evaluate('document.body.innerText.includes("Next month")&&document.body.innerText.includes("40")'), true);
  await waitFor(evaluate, '!document.querySelector("[data-performance-dirty=true]")', "confirmed reset clears this editor draft");
  await evaluate('window.__qa.performance.actuals.today="2026-11-01";window.__qa.performance.actuals.month="2026-11";window.__qa.performance.calendar.today="2026-11-01";window.__qa.performance.calendar.month="2026-11";window.__qa.agencyNow="2026-11-01T12:00:00Z";window.dispatchEvent(new Event("qa:daychange"));true');
  await waitFor(evaluate, 'document.querySelector("section[aria-label=\\"Performance goals\\"] select")?.value==="2026-12"', "People goal editor advances month");
});

test("rendered Agency Setup validation, Back guard, Save retry, and mobile dialog", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const outDir = await getFixture();
  const browser = await launch(outDir, "/", t);
  const { cdp, evaluate } = browser;
  assert.equal((await evaluate('document.querySelectorAll(".userRow").length')), 2);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  const shell = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,nav:document.querySelector(".august-nav")?.getAttribute("aria-label")})');
  assert.ok(shell.page <= shell.viewport && shell.nav === "Primary navigation",
    `Agency Setup shared desktop shell is clipped: ${JSON.stringify(shell)}`);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 756, height: 844, deviceScaleFactor: 1, mobile: false });
  await evaluate('document.querySelector(".hero button").click();true');
  await waitFor(evaluate, 'document.activeElement.id==="add-name"', "Add User initial focus");
  assert.equal(await evaluate("document.activeElement.id"), "add-name");
  await evaluate('document.querySelector("[role=dialog] button[type=submit]").click();true');
  await waitFor(evaluate, 'document.querySelectorAll("[role=dialog] [aria-invalid=true]").length===3', "three required-field errors");
  const empty = await evaluate('({focus:document.activeElement.id,errors:[...document.querySelectorAll("[role=dialog] [aria-invalid=true]")].map(x=>x.id),summary:document.querySelector("[role=dialog] [role=alert]")?.innerText,posts:window.__qa.requests.filter(x=>x.method==="POST").length})');
  assert.equal(empty.focus, "add-name");
  assert.deepEqual(empty.errors, ["add-name", "add-email", "add-role"]);
  assert.match(empty.summary, /Complete these fields/);
  assert.equal(empty.posts, 0);
  const desktop = await evaluate('({right:document.querySelector("[role=dialog]").getBoundingClientRect().right,viewport:document.documentElement.clientWidth})');
  assert.ok(desktop.right <= desktop.viewport, `Dialog clips at 756 px: ${JSON.stringify(desktop)}`);
  await key(cdp, "Tab", "Tab", 9);
  await waitFor(evaluate, 'document.activeElement.id==="add-email"', "keyboard Tab focus");
  assert.equal(await evaluate("document.activeElement.id"), "add-email");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await waitFor(evaluate, 'document.documentElement.clientWidth===390', "390 px mobile viewport");
  const mobile = await evaluate('({left:document.querySelector("[role=dialog]").getBoundingClientRect().left,right:document.querySelector("[role=dialog]").getBoundingClientRect().right,viewport:document.documentElement.clientWidth})');
  assert.ok(mobile.left >= 0 && mobile.right <= mobile.viewport, `Dialog clips at 390 px: ${JSON.stringify(mobile)}`);
  await evaluate('document.querySelector("[role=dialog]").scrollTop=document.querySelector("[role=dialog]").scrollHeight;true');
  const action = await evaluate('({top:document.querySelector("[role=dialog] button[type=submit]").getBoundingClientRect().top,bottom:document.querySelector("[role=dialog] button[type=submit]").getBoundingClientRect().bottom,viewport:document.documentElement.clientHeight})');
  assert.ok(action.top >= 0 && action.bottom <= action.viewport, `Mobile action unreachable: ${JSON.stringify(action)}`);
  await setField(evaluate, "add-name", "New Admin");
  await setField(evaluate, "add-email", "newadmin@example.com");
  await setField(evaluate, "add-role", "ADMIN");
  await evaluate('document.getElementById("add-rep-participation").click();true');
  await waitFor(evaluate, 'Boolean(document.getElementById("add-rep-name"))', "conditional Rep fields");
  assert.equal(await evaluate('document.getElementById("add-rep-name").getAttribute("aria-required")'), "true");
  await evaluate('document.querySelector("[role=dialog] button[type=submit]").click();true');
  await waitFor(evaluate, 'document.activeElement.id==="add-rep-name"', "conditional field error focus");
  assert.equal(await evaluate("document.activeElement.id"), "add-rep-name");
  await key(cdp, "Escape", "Escape", 27);
  await waitFor(evaluate, 'Boolean(document.getElementById("add-keep-editing"))', "Add User leave prompt");
  assert.equal(await evaluate('document.getElementById("add-keep-editing")?.textContent'), "Keep editing");
  await evaluate('document.getElementById("add-keep-editing").click();true');
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Cancel").click();true');
  await waitFor(evaluate, 'Boolean([...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard form"))', "Add User discard prompt");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard form").click();true');
  await waitFor(evaluate, '!document.querySelector("[role=dialog]")', "Add User dialog closure");
  await evaluate('document.querySelector(".userRow").click();true');
  await waitFor(evaluate, 'Boolean(document.getElementById("setup-name"))', "person editor opens");
  await setField(evaluate, "setup-name", "Edited Admin");
  assert.equal(await evaluate('Boolean([...document.querySelectorAll("[aria-labelledby=selected-user-title] button")].find(x=>x.textContent==="Save changes"))'), true);
  await evaluate("history.back();true");
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog][aria-labelledby=unsaved-user-title]"))', "editor Back guard");
  const guarded = await evaluate('({path:location.pathname,guard:document.querySelector("[role=dialog][aria-labelledby=unsaved-user-title]")?.getAttribute("aria-labelledby"),paths:window.__qa.routerPaths})');
  assert.equal(guarded.path, "/agency-setup");
  assert.equal(guarded.guard, "unsaved-user-title");
  assert.ok(guarded.paths.every((path) => path === "/agency-setup"));
  await evaluate('[...document.querySelectorAll("[role=dialog][aria-labelledby=unsaved-user-title] button")].find(x=>x.textContent==="Stay").click();true');
  await evaluate('[...document.querySelectorAll("[aria-labelledby=selected-user-title] button")].find(x=>x.textContent==="Save changes").click();true');
  await waitFor(evaluate, 'document.querySelector("[aria-labelledby=selected-user-title] [role=alert]")?.textContent.includes("retry the same request")', "unconfirmed Save retry feedback");
  assert.equal(await evaluate('document.getElementById("setup-name").value'), "Edited Admin");
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="PATCH").length'), 1);
  await evaluate('[...document.querySelectorAll("[aria-labelledby=selected-user-title] button")].find(x=>x.textContent==="Retry confirmation").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".successToast"))', "confirmed Save feedback");
  const saved = await evaluate('({value:document.getElementById("setup-name").value,success:document.querySelector(".successToast")?.innerText,ids:window.__qa.requests.filter(x=>x.method==="PATCH").map(x=>JSON.parse(x.body).requestId)})');
  assert.equal(saved.value, "Edited Admin");
  assert.match(saved.success, /was saved/);
  assert.equal(saved.ids.length, 2);
  assert.equal(saved.ids[0], saved.ids[1]);
  await key(cdp, "Escape", "Escape", 27);
  await waitFor(evaluate, '!document.getElementById("selected-user-title")', "saved person dialog closes");
  await evaluate('document.querySelector(".hero button").click();true');
  await setField(evaluate, "add-name", "Second Admin");
  await setField(evaluate, "add-email", "admin@example.com");
  await setField(evaluate, "add-role", "MANAGER");
  await evaluate('document.querySelector("[role=dialog] button[type=submit]").click();true');
  await waitFor(evaluate, 'typeof window.__qa.finishPost==="function" && Boolean(document.querySelector("[role=dialog] [role=status]"))', "Create progress feedback");
  assert.match(await evaluate('[...document.querySelectorAll("[role=dialog] [role=status]")].map(x=>x.innerText).join(" ")'), /Creating this user/);
  await evaluate('window.__qa.finishPost();true');
  await waitFor(evaluate, 'document.activeElement.id==="add-email" && Boolean(document.getElementById("add-email-error"))', "duplicate email field error");
  assert.equal(await evaluate("document.activeElement.id"), "add-email");
  assert.match(await evaluate('document.getElementById("add-email-error").innerText'), /already assigned/);
  await evaluate("history.back();true");
  await waitFor(evaluate, 'Boolean(document.getElementById("add-keep-editing"))', "Add User Back guard");
  assert.equal(await evaluate('document.getElementById("add-keep-editing")?.textContent'), "Keep editing");
  assert.equal(await evaluate("location.pathname"), "/agency-setup");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard form").click();true');
  await waitFor(evaluate, 'location.pathname==="/before"', "confirmed Back navigation");
  const confirmedBack = await evaluate('({path:location.pathname,routerPaths:window.__qa.routerPaths})');
  assert.equal(confirmedBack.path, "/before");
  assert.equal(confirmedBack.routerPaths.at(-1), "/before");
  console.log(`Rendered browser evidence: ${outDir}`);
});

test("direct-entry Back keeps later edits guarded", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const outDir = await getFixture();
  const browser = await launch(outDir, "/?direct=1", t);
  const { evaluate } = browser;
  const initial = await evaluate('({length:history.length,canGoBack:window.navigation?.canGoBack??null,path:location.pathname})');
  if (initial.length > 1 && initial.canGoBack !== false) return t.skip(`Browser supplied prior history: ${JSON.stringify(initial)}`);
  await evaluate('document.querySelector(".hero button").click();true');
  await setField(evaluate, "add-name", "Direct Entry");
  assert.equal(await evaluate('Boolean(history.state?.__zpeAgencySetupGuard)'), false);
  await evaluate("history.back();true");
  await waitFor(evaluate, 'document.getElementById("add-name")?.value==="Direct Entry"', "direct-entry Add draft retained");
  assert.equal(await evaluate("location.pathname"), "/");
  assert.equal(await evaluate('document.getElementById("add-name").value'), "Direct Entry");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Cancel").click();true');
  await waitFor(evaluate, 'Boolean([...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard form"))', "direct-entry discard prompt");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard form").click();true');
  await waitFor(evaluate, '!document.querySelector("[role=dialog]")', "direct-entry Add closure");
  await evaluate('document.querySelector(".userRow").click();true');
  await waitFor(evaluate, 'Boolean(document.getElementById("setup-name"))', "direct-entry person editor");
  await setField(evaluate, "setup-name", "Later Edit");
  const guarded = await evaluate('(()=>{const event=new Event("beforeunload",{cancelable:true});window.dispatchEvent(event);return {prevented:event.defaultPrevented,historyLength:history.length,marker:Boolean(history.state?.__zpeAgencySetupGuard)}})()');
  assert.equal(guarded.prevented, true);
  assert.equal(guarded.marker, false);
  assert.equal(guarded.historyLength, initial.length);
});

test("confirmed sign-out and in-app navigation avoid a second unload prompt", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const outDir = await getFixture();
  const browser = await launch(outDir, "/?direct=1&personal=1", t);
  const { evaluate } = browser;
  await evaluate('document.querySelector(".userRow").click();true');
  await waitFor(evaluate, 'Boolean(document.getElementById("setup-name"))', "sign-out person editor");
  await setField(evaluate, "setup-name", "Unsaved for sign-out");
  await evaluate('[...document.querySelectorAll(".agency-topbar button")].find(x=>x.textContent==="Sign out").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog][aria-labelledby=unsaved-user-title]"))', "sign-out leave guard");
  await evaluate('[...document.querySelectorAll("[role=dialog][aria-labelledby=unsaved-user-title] button")].find(x=>x.textContent==="Discard changes").click();true');
  await waitFor(evaluate, 'window.__qa.signOutCalls===1 && window.__qa.signOutPrevented===false', "confirmed sign-out without second unload prompt");
  assert.equal(await evaluate('window.__qa.signOutCalls'), 1);
  assert.equal(await evaluate('window.__qa.signOutPrevented'), false);
  await evaluate('document.querySelector(".userRow").click();true');
  await waitFor(evaluate, 'Boolean(document.getElementById("setup-name"))', "later person editor");
  await setField(evaluate, "setup-name", "Later unsaved edit");
  await sleep(1100);
  assert.equal(await evaluate('(()=>{const event=new Event("beforeunload",{cancelable:true});window.dispatchEvent(event);return event.defaultPrevented})()'), true);
  await evaluate('window.addEventListener("beforeunload",event=>sessionStorage.setItem("qa-unload-prevented",String(event.defaultPrevented)));true');
  await evaluate("document.querySelector('a[href^=\"/activity\"]').click();true");
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog][aria-labelledby=unsaved-user-title]"))', "sidebar leave guard");
  await evaluate('[...document.querySelectorAll("[role=dialog][aria-labelledby=unsaved-user-title] button")].find(x=>x.textContent==="Discard changes").click();true');
  await waitFor(evaluate, 'location.pathname==="/activity"', "approved sidebar navigation");
  assert.equal(await evaluate('sessionStorage.getItem("qa-unload-prevented")'), "false");
  assert.equal(await evaluate("location.pathname"), "/activity");
});

test("Add User Create and continue validates, retains a failed attempt, then resumes Back once", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const outDir = await getFixture();
  const browser = await launch(outDir, "/", t);
  const { evaluate } = browser;
  await evaluate('window.__qa.postMode="uncertain";document.querySelector(".hero button").click();true');
  await setField(evaluate, "add-name", "New Manager");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'Boolean([...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Create user and continue"))', "Create and continue option");
  assert.equal(await evaluate('document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby")'), "add-user-title");
  assert.equal(await evaluate('Boolean([...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Create user and continue"))'), true);
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Create user and continue").click();true');
  await waitFor(evaluate, 'document.activeElement.id==="add-email"', "invalid Create and continue focus");
  assert.equal(await evaluate('document.activeElement.id'), "add-email");
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
  assert.equal(await evaluate('location.pathname'), "/agency-setup");
  await setField(evaluate, "add-email", "created@example.com");
  await setField(evaluate, "add-role", "MANAGER");
  await evaluate('document.querySelector("[role=dialog] button[type=submit]").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".dialogError"))', "uncertain Create feedback");
  assert.match(await evaluate('document.querySelector(".dialogError")?.innerText'), /could not be confirmed/);
  assert.equal(await evaluate('document.getElementById("add-name").value'), "New Manager");
  assert.equal(await evaluate('document.querySelector("[role=dialog] button[type=submit]").textContent'), "Retry and continue");
  await evaluate('document.querySelector("[role=dialog] button[type=submit]").click();true');
  await waitFor(evaluate, 'location.pathname==="/before"', "Create retry resumes Back");
  const completed = await evaluate('({path:location.pathname,ids:window.__qa.requests.filter(x=>x.method==="POST").map(x=>JSON.parse(x.body).requestId),paths:window.__qa.routerPaths})');
  assert.equal(completed.path, "/before");
  assert.equal(completed.ids.length, 2);
  assert.equal(completed.ids[0], completed.ids[1]);
  assert.equal(completed.paths.at(-1), "/before");
});

test("Add User valid Create and continue resumes Back after one save", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const outDir = await getFixture();
  const browser = await launch(outDir, "/", t);
  const { evaluate } = browser;
  await evaluate('window.__qa.postMode="success";document.querySelector(".hero button").click();true');
  await setField(evaluate, "add-name", "New Manager");
  await setField(evaluate, "add-email", "created@example.com");
  await setField(evaluate, "add-role", "MANAGER");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'Boolean([...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Create user and continue"))', "valid Create and continue option");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Create user and continue").click();true');
  await waitFor(evaluate, 'location.pathname==="/before"', "valid Create resumes Back");
  const completed = await evaluate('({path:location.pathname,posts:window.__qa.requests.filter(x=>x.method==="POST").length,paths:window.__qa.routerPaths})');
  assert.equal(completed.path, "/before");
  assert.equal(completed.posts, 1);
  assert.equal(completed.paths.at(-1), "/before");
});

test("clearing an invalid Add draft cancels its pending Back action", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const outDir = await getFixture();
  const { evaluate } = await launch(outDir, "/", t);
  await evaluate('window.__qa.postMode="success";document.querySelector(".hero button").click();true');
  await setField(evaluate, "add-name", "Temporary name");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'Boolean([...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Create user and continue"))', "invalid Create and continue option");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Create user and continue").click();true');
  await waitFor(evaluate, 'document.activeElement.id==="add-email"', "invalid Add focus before reset");
  assert.equal(await evaluate('document.activeElement.id'), "add-email");
  await setField(evaluate, "add-name", "");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Cancel").click();true');
  await waitFor(evaluate, '!document.querySelector("[role=dialog]")', "cleared Add closure");
  assert.equal(await evaluate('Boolean(document.querySelector("[role=dialog]"))'), false);
  assert.equal(await evaluate('location.pathname'), "/agency-setup");
  await evaluate('document.querySelector(".hero button").click();true');
  await setField(evaluate, "add-name", "Later Manager");
  await setField(evaluate, "add-email", "later@example.com");
  await setField(evaluate, "add-role", "MANAGER");
  await evaluate('document.querySelector("[role=dialog] button[type=submit]").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".successToast"))', "later Create feedback");
  const completed = await evaluate('({path:location.pathname,posts:window.__qa.requests.filter(x=>x.method==="POST").length,success:document.querySelector(".successToast")?.innerText})');
  assert.equal(completed.path, "/agency-setup");
  assert.equal(completed.posts, 1);
  assert.match(completed.success, /Later Manager was created/);
});

test("confirmed sidebar navigation leaves one Setup Back stop", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const outDir = await getFixture();
  const browser = await launch(outDir, "/?personal=1", t);
  const { evaluate } = browser;
  await evaluate('document.querySelector(".userRow").click();true');
  await waitFor(evaluate, 'Boolean(document.getElementById("setup-name"))', "sidebar person editor");
  await setField(evaluate, "setup-name", "Unsaved name");
  await waitFor(evaluate, 'Boolean(history.state?.__zpeAgencySetupGuard)', "unsaved navigation sentinel");
  assert.equal(await evaluate('Boolean(history.state?.__zpeAgencySetupGuard)'), true);
  await evaluate('[...document.querySelectorAll("a")].find(a=>a.getAttribute("href")?.startsWith("/activity")).click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog][aria-labelledby=unsaved-user-title]"))', "sidebar unsaved guard");
  await evaluate('[...document.querySelectorAll("[role=dialog][aria-labelledby=unsaved-user-title] button")].find(x=>x.textContent==="Discard changes").click();true');
  await waitFor(evaluate, 'location.pathname==="/activity"', "confirmed sidebar destination");
  assert.equal(await evaluate('location.pathname'), "/activity");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup"', "first Back to Setup");
  assert.equal(await evaluate('location.pathname'), "/agency-setup");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'location.pathname==="/before"', "second Back to previous route");
  assert.equal(await evaluate('location.pathname'), "/before");
});

test("People tabs keep one draft and close offers Save Discard and Stay", browserTestOptions, async(t)=>{
  const {cdp,evaluate}=await launch(await getPerformanceFixture(),"/?view=people-goals",t,'!!document.querySelector(".userRow")');
  await evaluate('document.querySelector(".userRow").click()');
  await setSelectorValue(evaluate,"#setup-name","Updated Rep");
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  await waitFor(evaluate,'!!document.querySelector("select[aria-label=Position]")',"unified goal editor");
  await setSelectorValue(evaluate,'select[aria-label=Position]',"executive-account-manager");
  await setSelectorValue(evaluate,'.goalOverride input',"60");
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Access").click()');
  assert.equal(await evaluate('!!document.querySelector(".guardDialog")'),false);
  await evaluate('document.querySelector(".personDialog .dialogClose").click()');
  await waitFor(evaluate,'!!document.getElementById("unsaved-user-title")',"whole popup guard");
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".guardDialog button")].map(e=>e.textContent)'),["Save changes","Discard changes","Stay"]);
  await evaluate('[...document.querySelectorAll(".guardDialog button")].find(e=>e.textContent==="Stay").click()');
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  assert.equal(await evaluate('document.querySelector(".goalOverride input").value'),"60");
  await evaluate('window.__qa.postMode="success";document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'!!document.querySelector(".successToast")',"atomic save confirmation");
  const commands=await evaluate('window.__qa.requests.filter(r=>r.method==="PATCH").map(r=>JSON.parse(r.body))');
  assert.equal(commands.length,1);assert.equal(commands[0].saveMode,"PERSON_DIALOG");
  assert.equal(commands[0].displayName,"Updated Rep");assert.equal(commands[0].personGoals.position.positionId,"executive-account-manager");
  assert.equal(commands[0].personGoals.monthly.monthlyItems,60);
  assert.equal(await evaluate('window.__qa.requests.some(r=>r.method==="POST")'),false);
  await evaluate('document.querySelector(".personDialog .dialogClose").click()');
  await waitFor(evaluate,'!document.querySelector(".personDialog")',"clean popup close");
  await evaluate('document.querySelector(".userRow").click()');
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  await waitFor(evaluate,'document.querySelector(".goalOverride input")?.value==="60"',"saved goal reopens");
  await setSelectorValue(evaluate,'.goalOverride input',"70");
  await key(cdp,"Escape","Escape",27);
  await waitFor(evaluate,'!!document.querySelector(".guardDialog")',"escape guard");
  await evaluate('[...document.querySelectorAll(".guardDialog button")].find(e=>e.textContent==="Discard changes").click()');
  await waitFor(evaluate,'!document.querySelector(".personDialog")',"discard closes");
  assert.equal(await evaluate('window.__qa.performance.repGoals["rep-qa"].history[0].value.monthlyItems'),60);
});

test("private Goals scenario stays locked for short history, saves one assumption and resets to official baseline", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=private", t,
    'document.body?.innerText.includes("Private what-if scenario")');
  await waitFor(evaluate, 'document.body.innerText.includes("4 entered dates")', "locked one-month history");
  assert.equal(await evaluate('document.querySelector(".private-planning-control fieldset")?.disabled'), true);
  await setSelectorValue(evaluate, ".private-planning-control select", "3");
  await waitFor(evaluate, 'document.body.innerText.includes("12 entered dates")', "eligible three-month history");
  assert.equal(await evaluate('document.querySelector(".private-planning-control fieldset")?.disabled'), false);
  await evaluate('[...document.querySelectorAll(".private-planning-control button")].find(el=>el.textContent==="Save private assumption").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("projected month end")', "saved scenario projection");
  assert.deepEqual(await evaluate('Object.keys(window.__qa.privateSaved).sort()'), ["amount", "cadence", "metric", "windowMonths"]);
  await evaluate('[...document.querySelectorAll(".private-planning-control button")].find(el=>el.textContent==="Reset").click();true');
  await waitFor(evaluate, 'window.__qa.privateSaved===null&&document.querySelector(".scenario-fields input").value==="40"', "official baseline reset");
  assert.equal(await evaluate('document.body.innerText.includes("projected month end")'), false);
});

test("failed private history switch keeps the exact choice without showing stale coverage", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=private", t,
    'document.body?.innerText.includes("4 entered dates")');
  await evaluate('window.__qa.privateReadFail=true;true');
  await setSelectorValue(evaluate, ".private-planning-control select", "3");
  await waitFor(evaluate, 'document.body.innerText.includes("This history window is unavailable")', "failed exact history window");
  assert.equal(await evaluate('document.querySelector(".private-planning-control select").value'), "3");
  assert.equal(await evaluate('document.querySelector(".scenario-coverage span").textContent'), "2026-07-01 – 2026-09-30");
  assert.equal(await evaluate('document.body.innerText.includes("4 entered dates")'), false);
  assert.equal(await evaluate('document.querySelector(".private-planning-control fieldset")?.disabled'), true);
  await evaluate('window.__qa.privateReadFail=false;[...document.querySelectorAll("button")].find(el=>el.textContent==="Retry window read").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("12 entered dates")', "retried exact window");
});

test("private planner refreshes its authoritative date and results on agency-day rollover", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=private", t,
    'document.body?.innerText.includes("4 entered dates")');
  await setSelectorValue(evaluate, ".private-planning-control select", "3");
  await waitFor(evaluate, 'document.body.innerText.includes("12 entered dates")', "eligible private window");
  await evaluate('[...document.querySelectorAll(".private-planning-control button")].find(el=>el.textContent==="Save private assumption").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("projected month end")', "initial private projection");
  const before = await evaluate('window.__qa.requests.filter(item=>item.url?.startsWith("/api/private-goals")&&item.method==="GET").length');
  await evaluate('window.__qa.privateReadFail=true;window.__qa.agencyNow="2026-10-24T12:00:00Z";window.dispatchEvent(new Event("qa:daychange"));true');
  await waitFor(evaluate, 'document.body.innerText.includes("This history window is unavailable")', "rollover read failed closed");
  assert.equal(await evaluate('document.body.innerText.includes("projected month end")'), false);
  assert.equal(await evaluate('document.querySelector(".private-planning-control fieldset")?.disabled'), true);
  assert.ok(await evaluate('window.__qa.requests.filter(item=>item.url?.startsWith("/api/private-goals")&&item.method==="GET").length') > before);
  await evaluate('window.__qa.privateReadFail=false;[...document.querySelectorAll("button")].find(el=>el.textContent==="Retry window read").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("projected month end")', "current-day projection restored");
});

test("confirmed private save with failed follow-up read stays saved and requires a fresh read", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getPerformanceFixture(), "/?view=private", t,
    'document.body?.innerText.includes("4 entered dates")');
  await setSelectorValue(evaluate, ".private-planning-control select", "3");
  await waitFor(evaluate, 'document.body.innerText.includes("12 entered dates")', "eligible private window");
  await evaluate('window.__qa.privateFailAfterPost=true;[...document.querySelectorAll(".private-planning-control button")].find(el=>el.textContent==="Save private assumption").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Private assumption saved. Latest calculation unavailable")', "confirmed save and failed refresh");
  assert.equal(await evaluate('window.__qa.privateVersion'), 1);
  assert.equal(await evaluate('document.querySelector(".private-planning-control fieldset")?.disabled'), true);
  assert.equal(await evaluate('document.body.innerText.includes("projected month end")'), false);
  await evaluate('window.__qa.privateFailAfterPost=false;window.__qa.privateReadFail=false;[...document.querySelectorAll("button")].find(el=>el.textContent==="Retry window read").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("projected month end")', "saved assumption refreshed");
});

test("person header and actions stay visible around scrolled fields at desktop narrow and short sizes", browserTestOptions, async(t)=>{
  const {cdp,evaluate}=await launch(await getFixture(),"/?direct=1",t);
  await evaluate('document.querySelector(".peopleTableRow button").click()');
  await waitFor(evaluate,'!!document.querySelector(".personDialog")',"person popup");
  assert.equal(await evaluate('document.querySelector("#setup-email").readOnly'),true);
  assert.equal(await evaluate('document.querySelector(".emailStatus").textContent'),"Linked");
  assert.equal(await evaluate('document.querySelector(".personDialog").innerText.includes("Saved role")'),false);
  await evaluate('document.getElementById("setup-rep-participation").click()');
  await waitFor(evaluate,'!!document.getElementById("setup-rep-name")',"staged Rep fields");
  assert.equal(await evaluate('document.querySelector("#setup-hire-date").closest("label").innerText.includes("Required for Reps")'),true);
  await setField(evaluate,"setup-hire-date","2025-01-01");
  await setField(evaluate,"setup-rep-name","Sample Rep");
  assert.equal(await evaluate('document.querySelector("#setup-hire-date").closest("label").innerText.includes("Required")'),false);
  assert.equal(await evaluate('document.querySelector("#setup-rep-name").closest("label").innerText.includes("Required")'),false);
  for(const [width,height] of [[1280,800],[390,500],[320,300]]) {
    await cdp("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});
    await evaluate('document.querySelector(".dialogBody").scrollTop=9999');
    const bounds=await evaluate(`(()=>{const view=${height};return [...document.querySelectorAll('.personDialog .dialogClose,.personFooter button')].map(el=>{const r=el.getBoundingClientRect();return {text:el.textContent,visible:r.top>=0&&r.bottom<=view,left:r.left,right:r.right}})})()`);
    assert.equal(bounds.length,3);
    assert.equal(bounds.every(item=>item.visible&&item.left>=0&&item.right<=width),true,JSON.stringify(bounds));
    await captureReview(cdp,`people-profile-${width}x${height}.png`);
  }
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'),[]);
});

test("a current-month position save propagates to the People table and its refreshed read", browserTestOptions, async(t)=>{
  const {cdp,evaluate}=await launch(await getPerformanceFixture(),"/?view=people-goals&persist=1",t,'!!document.querySelector(".userRow")');
  await evaluate('document.querySelector(".userRow").click()');
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  await waitFor(evaluate,'!!document.querySelector("select[aria-label=Position]")',"position editor");
  await setSelectorValue(evaluate,'select[aria-label=Position]',"executive-account-manager");
  await setSelectorValue(evaluate,'.goalOverride select',"2026-11");
  await setSelectorValue(evaluate,'.goalOverride input',"0");
  await evaluate('window.__qa.postMode="success";document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'!!document.querySelector(".successToast")',"confirmed assignment");
  await cdp("Emulation.setDeviceMetricsOverride",{width:1280,height:800,deviceScaleFactor:1,mobile:false});
  await captureReview(cdp,"people-goals-1280x800.png");
  await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:500,deviceScaleFactor:1,mobile:true});
  await captureReview(cdp,"people-goals-390x500.png");
  await evaluate('document.querySelector(".dialogBody").scrollTop=document.querySelector(".dialogBody").scrollHeight;true');
  await captureReview(cdp,"people-goals-390x500-scrolled.png");
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Access").click()');
  assert.equal(await evaluate('document.querySelector(".dialogBody").scrollTop'),0);
  await cdp("Emulation.setDeviceMetricsOverride",{width:1280,height:800,deviceScaleFactor:1,mobile:false});
  await captureReview(cdp,"people-access-1280x800.png");
  await evaluate('document.querySelector(".personDialog .dialogClose").click()');
  await waitFor(evaluate,'!document.querySelector(".personDialog")',"closed person");
  const position='document.querySelector(".peopleTableRow[role=row]:nth-child(2) [role=cell]:nth-child(3)")?.textContent';
  await waitFor(evaluate,position+'==="Executive Account Manager"',"table position");
  const command=await evaluate('JSON.parse(window.__qa.requests.find(r=>r.method==="PATCH").body)');
  assert.equal(command.personGoals.agencyMonth,"2026-10");assert.equal(command.personGoals.monthly.effectiveMonth,"2026-11");
  assert.equal(await evaluate('window.__qa.performance.assignments["rep-qa"].history[0].effectiveMonth'),"2026-10");
  await cdp("Page.reload");await waitFor(evaluate,position+'==="Executive Account Manager"',"refreshed table position");
});

test("Goals tabs agree with the visible view through rapid repeated history and keyboard switches", browserTestOptions, async(t)=>{
  const {cdp,evaluate}=await launch(await getPerformanceFixture(),"/goals?view=goals-full&personal=1",t,'!!document.querySelector(".viewTabs")');
  const snapshot=()=>evaluate('({personal:document.getElementById("goals-tab-personal").getAttribute("aria-selected"),official:document.getElementById("goals-tab-official").getAttribute("aria-selected"),visible:[...document.querySelectorAll("[role=tabpanel]")].filter(p=>getComputedStyle(p).display!=="none").map(p=>p.id),y:scrollY})');
  await evaluate('for(const view of ["personal","official","personal","official","personal"])document.getElementById("goals-tab-"+view).click()');
  await waitFor(evaluate,'!!document.querySelector("#goals-view-personal .scenario-fields")',"personal view");
  assert.deepEqual(await snapshot(),{personal:"true",official:"false",visible:["goals-view-personal"],y:0});
  const historyLength=await evaluate('history.length');
  await evaluate('document.getElementById("goals-tab-personal").click();document.getElementById("goals-tab-personal").click()');
  assert.equal(await evaluate('history.length'),historyLength);
  await setSelectorValue(evaluate,'.scenario-history select',"3");
  await waitFor(evaluate,'!document.querySelector(".scenario-fields").disabled',"eligible history");
  await setSelectorValue(evaluate,'.scenario-fields input',"73");
  await evaluate('document.getElementById("goals-tab-official").click();document.getElementById("goals-tab-personal").click()');
  assert.equal(await evaluate('document.querySelector(".scenario-fields input").value'),"73");
  await evaluate('history.back()');
  await waitFor(evaluate,'document.getElementById("goals-tab-official").getAttribute("aria-selected")==="true"',"history official view");
  assert.deepEqual((await snapshot()).visible,["goals-view-official"]);
  await evaluate('history.forward()');
  await waitFor(evaluate,'document.activeElement?.id==="goals-tab-personal"',"history selected-tab focus");
  await key(cdp,"ArrowLeft","ArrowLeft",37);
  await waitFor(evaluate,'document.activeElement?.id==="goals-tab-official"',"keyboard official tab");
  await key(cdp,"End","End",35);
  await waitFor(evaluate,'document.getElementById("goals-tab-personal").getAttribute("aria-selected")==="true"',"keyboard personal tab");
  for(const [width,height] of [[1440,900],[390,700]]) {
    await cdp("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});
    await evaluate('scrollTo(0,0)');
    assert.equal(await evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth'),true);
    const dimensions=await evaluate('(()=>{const input=document.querySelector(".scenario-fields input").getBoundingClientRect();const select=document.querySelector(".scenario-fields select").getBoundingClientRect();const bar=document.querySelector(".august-topbar").getBoundingClientRect();const heading=document.getElementById("goals-panel-title").getBoundingClientRect();return {input:input.height,select:select.height,noOverlap:heading.top>=bar.bottom}})()');
    assert.equal(dimensions.input>=44&&dimensions.select>=44&&dimensions.noOverlap,true,JSON.stringify(dimensions));
    await captureReview(cdp,`goals-personal-${width}x${height}.png`);
    if (width < 600) {
      await evaluate('document.getElementById("private-scenario-heading").scrollIntoView({block:"start"})');
      await captureReview(cdp,`goals-planner-${width}x${height}.png`);
    }
  }
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'),[]);
});

test("saved setup conflicts retain their cause without restoring generic setup banners", browserTestOptions, async(t)=>{
  for(const [issue,text] of [["provider","The signed-in verified Google account does not match the approved email."],["role","Role and locked-template context are required."]]){
    const {evaluate}=await launch(await getFixture(),"/?direct=1&savedIssue="+issue,t);
    await evaluate('document.querySelector(".peopleTableRow button").click()');
    await waitFor(evaluate,'!!document.querySelector(".savedIssues")',"saved issue details");
    assert.equal(await evaluate(`document.querySelector('.savedIssues').innerText.includes(${JSON.stringify(text)})`),true);
    assert.equal(await evaluate('document.querySelector(".personDialog .formIntro")===null'),true);
    if(issue==="provider"){
      assert.equal(await evaluate('document.querySelector(".emailStatus").textContent'),"Invalid");
      assert.equal(await evaluate('document.getElementById("setup-email").readOnly'),true);
      assert.equal(await evaluate('document.querySelector(".savedIssues").innerText.includes("sign in with the approved Google account")'),true);
    }
    await evaluate('[...document.querySelectorAll("[role=tab]")].find(el=>el.textContent==="Access").click()');
    assert.equal(await evaluate(`document.querySelector('.savedIssues').innerText.includes(${JSON.stringify(text)})`),true);
    assert.equal(await evaluate('window.__qa.requests.some(r=>r.method==="PATCH")'),false);
  }
});

test("cancelable Goals switches can stay while native Back and Forward retain the official draft", browserTestOptions, async(t)=>{
  const {evaluate}=await launch(await getPerformanceFixture(),"/goals?view=goals-full&personal=1",t,'!!document.querySelector(".viewTabs")');
  await evaluate('document.getElementById("goals-tab-personal").click();document.getElementById("goals-tab-official").click()');
  await setSelectorValue(evaluate,'[aria-label="Official goal management"] > label select',"rep-qa");
  await waitFor(evaluate,'!!document.querySelector("[data-person-goal] input")',"official editor");
  await setSelectorValue(evaluate,'[data-person-goal] input',"61");
  await waitFor(evaluate,'document.querySelector("[data-person-goal]").dataset.performanceDirty==="true"',"dirty official goal");
  await evaluate('window.__qa.confirmCount=0;window.confirm=()=>{window.__qa.confirmCount++;return false};document.getElementById("goals-tab-personal").click()');
  assert.equal(await evaluate('window.__qa.confirmCount'),1);
  assert.equal(await evaluate('document.getElementById("goals-tab-official").getAttribute("aria-selected")'),"true");
  await evaluate('history.back()');
  await waitFor(evaluate,'document.getElementById("goals-tab-personal").getAttribute("aria-selected")==="true"',"native Back follows destination");
  assert.equal(await evaluate('new URLSearchParams(location.search).get("goalsView")'),"personal");
  await evaluate('history.forward()');
  await waitFor(evaluate,'document.getElementById("goals-tab-official").getAttribute("aria-selected")==="true"',"native Forward returns to official editor");
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input").value'),"61");
  assert.equal(await evaluate('window.__qa.requests.filter(r=>r.method==="POST").length'),0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'),[]);
});

test("native cross-route Back and Forward retain a same-account official Goals draft", browserTestOptions, async(t)=>{
  const {evaluate}=await launch(await getPerformanceFixture(),"/?personal=1",t,'!!document.querySelector(".august-shell--home")');
  await evaluate('window.__qa.navigate("/goals?view=goals-full&personal=1")');
  await waitFor(evaluate,'!!document.querySelector(".viewTabs")',"Goals route");
  await setSelectorValue(evaluate,'[aria-label="Official goal management"] > label select',"rep-qa");
  await waitFor(evaluate,'!!document.querySelector("[data-person-goal] input")',"official editor");
  await setSelectorValue(evaluate,'[data-person-goal] input',"62");
  await waitFor(evaluate,'document.querySelector("[data-person-goal]").dataset.performanceDirty==="true"',"unsaved goal");
  await evaluate('history.back()');
  await waitFor(evaluate,'location.pathname==="/"&&!!document.querySelector(".august-shell--home")',"native Back reaches prior page");
  await evaluate('history.forward()');
  await waitFor(evaluate,'!!document.querySelector(".viewTabs")',"Forward returns to Goals");
  await setSelectorValue(evaluate,'[aria-label="Official goal management"] > label select',"rep-qa");
  await waitFor(evaluate,'document.querySelector("[data-person-goal] input")?.value==="62"',"official draft retained across route return");
  assert.equal(await evaluate('window.__qa.requests.filter(r=>r.method==="POST").length'),0);
});

test("clicking outside a person uses its existing unsaved guard and closes a clean popup", browserTestOptions, async(t)=>{
  const {cdp,evaluate}=await launch(await getFixture(),"/?direct=1",t);
  await cdp("Emulation.setDeviceMetricsOverride",{width:1280,height:800,deviceScaleFactor:1,mobile:false});
  await evaluate('document.querySelector(".peopleTableRow button").click()');
  await setField(evaluate,"setup-name","Keep this draft");
  async function outside(){
    await cdp("Input.dispatchMouseEvent",{type:"mousePressed",x:4,y:4,button:"left",clickCount:1});
    await cdp("Input.dispatchMouseEvent",{type:"mouseReleased",x:4,y:4,button:"left",clickCount:1});
  }
  await outside();
  await waitFor(evaluate,'!!document.getElementById("unsaved-user-title")',"popup departure guard");
  assert.equal(await evaluate('document.getElementById("setup-name").value'),"Keep this draft");
  await evaluate('[...document.querySelectorAll("button")].find(el=>el.textContent==="Stay").click()');
  await waitFor(evaluate,'!document.getElementById("unsaved-user-title")',"stay in popup");
  await evaluate('[...document.querySelectorAll(".personFooter button")].find(el=>el.textContent==="Discard").click()');
  await outside();
  await waitFor(evaluate,'!document.querySelector(".personDialog")',"clean popup closes outside");
  assert.equal(await evaluate('window.__qa.requests.some(r=>r.method==="PATCH")'),false);
});


test("B091 lost combined-save reply retries the same intent and preserves newer profile edits",browserTestOptions,async(t)=>{
  const {evaluate}=await launch(await getPerformanceFixture(),"/?view=people-goals",t,'!!document.querySelector(".userRow")');
  await evaluate('document.querySelector(".userRow").click()');
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  await waitFor(evaluate,'!!document.querySelector(".goalOverride input")',"goals");
  await setSelectorValue(evaluate,'.goalOverride input',"60");
  await evaluate('window.__qa.postMode="success";window.__qa.loseSaveReply=true;document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'document.querySelector(".personFooter .primaryButton")?.textContent==="Retry confirmation"',"uncertain receipt");
  assert.equal(await evaluate('window.__qa.performance.repGoals["rep-qa"].version'),1);
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Profile").click()');
  await setSelectorValue(evaluate,'#setup-name',"Newer edit");
  await evaluate('document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'document.querySelector(".saveNotice")?.textContent.includes("Edits made during Save")',"old intent confirmed; new draft retained");
  assert.equal(await evaluate('document.querySelector("#setup-name").value'),"Newer edit");
  const first=await evaluate('window.__qa.requests.filter(r=>r.method==="PATCH").map(r=>JSON.parse(r.body))');
  assert.equal(first.length,2);assert.deepEqual(first[0],first[1]);
  assert.equal(await evaluate('window.__qa.performance.repGoals["rep-qa"].version'),1);
  await evaluate('document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'window.__qa.person.displayName==="Newer edit"',"new edits save separately");
  const all=await evaluate('window.__qa.requests.filter(r=>r.method==="PATCH").map(r=>JSON.parse(r.body))');
  assert.notEqual(all[2].requestId,all[0].requestId);assert.equal(all[2].personGoals,undefined);
});

test("B091 server goal conflict preserves the full popup until explicit review",browserTestOptions,async(t)=>{
  const {evaluate}=await launch(await getPerformanceFixture(),"/?view=people-goals",t,'!!document.querySelector(".userRow")');
  await evaluate('document.querySelector(".userRow").click()');
  await setSelectorValue(evaluate,'#setup-name',"Reviewed name");
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  await waitFor(evaluate,'!!document.querySelector(".goalOverride input")',"goals");
  await setSelectorValue(evaluate,'.goalOverride input',"60");
  await evaluate('window.__qa.performance.repGoals["rep-qa"]={version:1,history:[{effectiveMonth:"2026-10",value:{monthlyItems:75,daily:null}}]};window.__qa.postMode="conflict";document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'!!document.querySelector(".conflictPanel")',"latest goal review");
  assert.equal(await evaluate('window.__qa.person.displayName'),"Sample Rep");
  assert.equal(await evaluate('document.querySelector(".goalOverride input").value'),"60");
  await evaluate('[...document.querySelectorAll(".conflictPanel button")].find(e=>e.textContent==="Keep my edits to review").click();window.__qa.postMode="success"');
  await evaluate('document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'window.__qa.person.displayName==="Reviewed name"&&window.__qa.performance.repGoals["rep-qa"].version===2',"reviewed atomic save");
  const command=await evaluate('JSON.parse(window.__qa.requests.filter(r=>r.method==="PATCH").at(-1).body)');
  assert.equal(command.personGoals.expectedGoalVersion,1);
});

test("B091 newly checked Rep profile permits provisional Goals without granting access",browserTestOptions,async(t)=>{
  const {evaluate}=await launch(await getFixture(),"/agency-setup?direct=1",t);
  await evaluate('document.querySelector(".userRow").click()');
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  await waitFor(evaluate,'document.querySelector(".personDialog")?.innerText.includes("To set goals, please make this user a rep")',"non-Rep prompt");
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Profile").click()');
  await evaluate('document.getElementById("setup-rep-participation").click()');
  await setSelectorValue(evaluate,'#setup-rep-name',"Admin production");
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Goals").click()');
  await waitFor(evaluate,'!!document.querySelector("select[aria-label=Position]")',"staged goal editor");
  await setSelectorValue(evaluate,'select[aria-label=Position]',"executive-account-manager");
  assert.equal(await evaluate('window.__qa.hasPersonalRep'),false);
  assert.equal(await evaluate('window.__qa.requests.filter(r=>r.method==="PATCH").length'),0);
  await evaluate('[...document.querySelectorAll("[role=tab]")].find(e=>e.textContent==="Profile").click()');
  await waitFor(evaluate,'!!document.getElementById("setup-rep-participation")',"profile tab renders");
  await evaluate('document.getElementById("setup-rep-participation").click()');
  await evaluate('document.querySelector(".personFooter .primaryButton").click()');
  await waitFor(evaluate,'document.querySelector(".saveError")?.textContent.includes("Keep Rep participation")',"dirty goals prevent accidental participation removal");
  assert.equal(await evaluate('window.__qa.requests.filter(r=>r.method==="PATCH").length'),0);
});
