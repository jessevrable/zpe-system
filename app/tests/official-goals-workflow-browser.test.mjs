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
import { SurfaceBrand, SurfaceNavigation } from "./src/august-mvp-shell/shell-navigation";
import { usePathname } from "next/navigation";
import { useOwnOfficialGoal } from "./src/official-goals";
import { DEFAULT_POSITIONS, resolveRepGoals, upsertDated } from "./src/server/agency-setup/performance-domain";
import { PERSONAL_REP_CAPABILITIES } from "./src/auth/rep-participation";
import { getAgencyCalendarDate } from "./src/august-mvp-shell/activity/agency-calendar";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY } from "./src/august-mvp-shell/activity/types";

const query=new URLSearchParams(location.search);
const adminCapabilities=["VIEW_AGENCY_SETUP","VIEW_REP_LIST","VIEW_REP_PROFILE","VIEW_REP_OFFICIAL_GOALS",
  "VIEW_AGENCY_GOALS","VIEW_AGENCY_ITEM_TOTAL","VIEW_REP_ACTIVITY","AMEND_ACTIVITY",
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
const qa=window.__qa={requests:[],commands:[],pendingOwn:[],unexpected:[],ownMode:query.get("ownFail")==="1"?"fail":"ok",
  activityMode:query.get("activityFail")==="1"?"fail":"ok",postMode:"ok",now:query.get("qaDate")||"2026-10-14T17:00:00Z",
  calendarMode:query.get("calendarFail")==="1"?"fail":"ok",calendarAvailability:[],calendarFailures:query.get("priorCalendarFail")==="1"?["2026-09"]:[],
  calendarHolidays:query.get("calendarVariant")==="selected"?[{dateKey:"2026-10-12",name:"Synthetic agency holiday"}]:[],
  calendarSelections:query.get("calendarVariant")==="selected"?[
    {dateKey:"2026-10-03",selected:true,version:1},{dateKey:"2026-10-12",selected:true,version:1}]:[],
  session:session({role:query.get("role")||"ADMIN",personal:query.get("personal")==="1"}),
  positions:structuredClone(DEFAULT_POSITIONS),assignments:{
    "rep-a":{version:1,history:[{effectiveMonth:"2026-10",value:"executive-service-manager"}]},
    "rep-b":{version:1,history:[{effectiveMonth:"2026-10",value:"executive-account-manager"}]},
  },repGoals:{"rep-b":{version:1,history:[{effectiveMonth:"2026-10",value:{monthlyItems:65,daily:null}}]}}};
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
  targets:{version:0,history:[]},holidays:[],reports:[],actuals:actuals(),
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
function rows(){const id=ownRep()?.id;if(qa.activityRowsOverride)return qa.activityRowsOverride.map(item=>row(id,item.date,item.values));if(!id||id==="rep-c"||query.get("noActivity")==="1")return [];return [
  row(id,"2026-10-13",{soldAllstateItems:id==="rep-a"?12:3,soldPolicies:2,soldAllstatePremium:1200,totalHouseholdsSold:2}),
  row(id,"2026-10-14",{calls:id==="rep-a"?100:10})];}
if(query.get("statsFixture")==="1"){
 qa.activityRowsOverride=[
  {date:"2026-10-12",values:{calls:500,talkTimeMinutes:180,policyQuotes:20,soldPolicies:10,soldAllstateItems:50,soldNonAllstateItems:5,soldAllstatePremium:50000,soldNonAllstatePremium:2500,totalHouseholdsSold:30,bundledHouseholds:10,financialServicesReferrals:2}},
  {date:"2026-10-14",values:{calls:250,talkTimeMinutes:120,policyQuotes:10,soldPolicies:5,soldAllstateItems:25,soldNonAllstateItems:2,soldAllstatePremium:25000,soldNonAllstatePremium:1000,totalHouseholdsSold:15,bundledHouseholds:5,financialServicesReferrals:1}}
 ];
 qa.calendarAvailability=[{dateKey:"2026-10-14",workingHours:2,standardHours:8,version:1},
  {dateKey:"2026-10-16",workingHours:0,standardHours:8,version:1}];
 qa.calendarSelections=[{dateKey:"2026-10-17",selected:true,version:1}];
}
if(query.get("crossMonth")==="1")qa.activityRowsOverride=[
 {date:"2026-09-28",values:{calls:60,talkTimeMinutes:180}},{date:"2026-10-01",values:{calls:60}}];
function json(body,status=200){return new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json"}});}
window.fetch=async(input,init={})=>{
  const url=String(input),method=init.method||"GET";
  qa.requests.push({url,method,body:init.body});
  if(url==="/api/agency-setup"&&method==="GET")return json(setup());
  if(url==="/api/august-mvp/activity-truth"&&method==="GET")return qa.activityMode==="fail"
    ?json({ok:false,protectedReason:"READ_FAILURE",detail:"Synthetic Activity unavailable"},503)
    :json({ok:true,rows:rows(),trace:[],detail:"Synthetic authoritative rows"});
  if(url.startsWith("/api/august-mvp/working-calendar?")&&method==="GET"){
    const c=qa.session.context,rep=ownRep(),today=getAgencyCalendarDate(new Date(qa.now));
    const monthKey=new URL(url,location.origin).searchParams.get("monthKey");
    if(!rep)return json({ok:false,reason:"OWN_REP_REQUIRED"},403);
    if(qa.calendarMode==="fail"||qa.calendarFailures.includes(monthKey))return json({ok:false,reason:"UNAVAILABLE",message:"Synthetic calendar unavailable"},503);
    return json({ok:true,snapshot:{userId:c.user.id,agencyId:c.user.agencyId,repId:rep.id,monthKey,today,
      holidays:qa.calendarHolidays.filter(day=>day.dateKey.startsWith(monthKey+"-")),
      selections:qa.calendarSelections.filter(day=>day.dateKey.startsWith(monthKey+"-")),
      availability:qa.calendarAvailability.filter(day=>day.dateKey.startsWith(monthKey+"-"))}});
  }
  if(url.startsWith("/api/agency-performance")&&method==="GET"){
    const view=new URL(url,location.origin).searchParams.get("view");
    if(view==="own-goal"){
      const rep=ownRep(),c=qa.session.context,today=getAgencyCalendarDate(new Date(qa.now));
      if(!rep)return json({ok:false,reason:"OWN_GOAL_ACCESS_REQUIRED"},403);
      const response={ok:true,scope:{userId:c.user.id,agencyId:c.user.agencyId,repId:rep.id,date:today,month:today.slice(0,7)},
        ownGoal:goalFor(rep.id,today.slice(0,7))};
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
  ?<main><header className="august-topbar"><SurfaceBrand/><SurfaceNavigation activeId="agencySetup"/></header><h1>Synthetic Setup landing</h1></main>
  :<AugustMvpSurfacePage surfaceId={pathname==="/goals"?"goals":pathname==="/rep-stats"?"repStats":"home"}/>}</>;}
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
      "src/august-mvp-shell/home-agency-section.module.css"];
    writeFileSync(path.join(outDir, "style.css"), styles.map((p) => readFileSync(path.join(appDir, p), "utf8")).join("\n"));
    writeFileSync(path.join(outDir, "index.html"), '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body style="margin:0"><div id="root"></div><script>window.__qaRuntimeErrors=[];window.addEventListener("error",e=>window.__qaRuntimeErrors.push(e.message));window.addEventListener("unhandledrejection",e=>window.__qaRuntimeErrors.push(String(e.reason)));</script><script src="/bundle.js"></script></body></html>');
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
    res.setHeader("content-type", file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "application/javascript" : "text/html");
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
      browser.kill(); browser.unref(); server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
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

async function captureDesktop(cdp, name) {
  if (!process.env.ZPE_GOALS_SCREENSHOT_DIR) return;
  mkdirSync(process.env.ZPE_GOALS_SCREENSHOT_DIR, { recursive: true });
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1050, deviceScaleFactor: 1, mobile: false });
  const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  writeFileSync(path.join(process.env.ZPE_GOALS_SCREENSHOT_DIR, name), Buffer.from(shot.data, "base64"));
}

async function setField(evaluate, selector, value) {
  await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw new Error("Missing field "+${JSON.stringify(selector)});const proto=el.tagName==="SELECT"?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,"value").set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event(el.tagName==="SELECT"?"change":"input",{bubbles:true}));return true})()`);
}
async function click(evaluate, selector) {
  await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw new Error("Missing action "+${JSON.stringify(selector)});el.click();return true})()`);
}
const repSelect = '[aria-label="Official goal management"] > label select';
const monthSelect = '[aria-label="Performance goals"] > .actions select';
const monthlyInput = '[data-person-goal] input[type="number"]';
const goalSubmit = '[data-person-goal] button[type="submit"]';
const probe = 'JSON.parse(document.querySelector("[data-goal-probe]").textContent)';
const homeMetrics = 'Object.fromEntries([...document.querySelectorAll("[aria-label=\\"Monthly snapshot\\"] dl > div")].map(x=>[x.querySelector("dt")?.textContent,x.querySelector("dd")?.textContent]))';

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
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="26.4"&&document.querySelector("[aria-label=\\"Monthly snapshot\\"] [role=\\"progressbar\\"]")!==null`, "real Home computed model and confirmed calendar");
  assert.deepEqual(await evaluate(homeMetrics), { "Current SAI": "12", Target: "60", "Needed / Day": "3.7", "Projected Finish": "26.4" });
  assert.match(await evaluate('document.querySelector(".home-execution-metrics").innerText'), /200/);
  assert.match(await evaluate('document.querySelector(".home-execution-summary").innerText'), /Open/);
  await captureDesktop(cdp, "home-official-goals-desktop.png");
  await click(evaluate, 'a[data-nav-item="repStats"]');
  await waitFor(evaluate, 'document.querySelector("[data-monthly-benchmark]")!==null', "real Stats official benchmark");
  const stats = await evaluate('Object.fromEntries([...document.querySelectorAll("[data-monthly-benchmark] > div")].map(x=>[x.querySelector("dt").textContent,x.querySelector("dd").textContent]))');
  assert.deepEqual(stats, { "Current SAI": "12", "Official goal": "60", Remaining: "48", Attainment: "20%", "Projected finish": "26.4" });
  assert.equal(await evaluate('document.querySelector("[data-monthly-benchmark]").innerText.includes("20%")'), true);
  assert.equal(await evaluate('document.querySelectorAll("[aria-label=\\"Stats period\\"] button").length'), 3);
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
  assert.equal(await evaluate('document.querySelector("[data-monthly-benchmark]").innerText.includes("30%")'), true);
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
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="26.4"&&document.querySelector("[aria-label=\\"Monthly snapshot\\"] [role=\\"progressbar\\"]")!==null`, "initial personal Home and confirmed calendar");
  // Independent oracle: October 14 has 22 weekdays, 10 elapsed and 13 remaining including today.
  assert.deepEqual(await evaluate(homeMetrics), { "Current SAI": "12", Target: "40", "Needed / Day": "2.2", "Projected Finish": "26.4" });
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
  assert.equal(await evaluate('document.querySelector("[aria-label=\\"Goals view\\"] button:nth-of-type(2)").getAttribute("aria-pressed")'), "true");
  assert.ok(await evaluate('window.__qa.requests.filter(x=>x.url.includes("view=own-goal")).length') > reads);
  assert.equal(await evaluate("window.__qa.commands.length"), 0, "Facet freshness must not depend on a same-tab goal save");
});

test("confirmed Rep calendar changes only official Home and Stats forecast, leaving pace and actuals intact", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/?role=REP&calendarVariant=selected", t);
  // October has 22 weekdays. Remove one agency holiday, then add that holiday
  // and one blank Saturday for this Rep: 23 total, 11 elapsed, 12 saved SAI.
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="25.1"`, "confirmed Rep forecast on Home");
  assert.deepEqual(await evaluate(homeMetrics), {
    "Current SAI": "12", Target: "40", "Needed / Day": "2.2", "Projected Finish": "25.1",
  });
  assert.match(await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText'), /11\/23 workdays/);
  await click(evaluate, 'a[data-nav-item="repStats"]');
  const benchmark = 'Object.fromEntries([...document.querySelectorAll("[data-monthly-benchmark] > div")].map(x=>[x.querySelector("dt").textContent,x.querySelector("dd").textContent.trim()]))';
  await waitFor(evaluate, `${benchmark}["Projected finish"]==="25.1"`, "same confirmed Rep forecast on Stats");
  assert.deepEqual(await evaluate(benchmark), { "Official goal": "40", "Current SAI": "12", Attainment: "30%", Remaining: "28", "Projected finish": "25.1" });
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
});

test("calendar read failure withholds official forecast, then visible refresh uses confirmed holiday dates", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/?role=REP&calendarFail=1", t);
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="Unavailable"&&${homeMetrics}["Current SAI"]==="12"`, "calendar unavailable with known actuals");
  assert.equal((await evaluate(homeMetrics))["Needed / Day"], "2.2");
  assert.match(await evaluate('document.querySelector("[aria-label=\\"Monthly snapshot\\"]").innerText'), /Workdays unavailable/);
  await evaluate('window.__qa.calendarMode="ok";window.__qa.calendarHolidays=[{dateKey:"2026-10-12",name:"Synthetic holiday"}];window.dispatchEvent(new Event("focus"));true');
  // Same 12 saved SAI, 21 agency weekdays minus holiday, nine elapsed dates.
  await waitFor(evaluate, `${homeMetrics}["Projected Finish"]==="28"`, "fresh calendar replaces unavailable forecast");
  assert.equal((await evaluate(homeMetrics))["Needed / Day"], "2.2");
  assert.equal(await evaluate('window.__qa.commands.length'), 0);
});

const statsBenchmark = 'Object.fromEntries([...document.querySelectorAll("[data-monthly-benchmark] > div")].map(x=>[x.querySelector("dt").textContent,x.querySelector("dd").textContent.trim()]))';

test("calculated Stats renders populated desktop layouts with one period selector, precise partial capacity and working tooltips", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { cdp, evaluate } = await launch("/rep-stats?role=REP&statsFixture=1", t);
  await waitFor(evaluate, 'document.querySelector("[data-rate=calls] b")?.textContent==="81.1"', "confirmed weighted daily rate");
  assert.equal(await evaluate('document.querySelector("[data-total=calls] > strong").textContent'), "750");
  assert.equal(await evaluate('document.querySelector(".calculated-stats-coverage").textContent.startsWith("2/10 scheduled dates entered")'), true);
  const monthly = await evaluate(statsBenchmark);
  assert.deepEqual(monthly, { "Official goal": "40", "Current SAI": "75", Attainment: "187.5%", Remaining: "0", "Projected finish": "172.3" });
  await click(evaluate, '[aria-label="Stats period"] button:first-child');
  await waitFor(evaluate, 'document.querySelector("[data-rate=calls] b")?.textContent==="1,000.0"', "two-hour Today denominator");
  assert.deepEqual(await evaluate(statsBenchmark), monthly, "Monthly goal context must not turn into a daily goal");
  await click(evaluate, '[aria-label="Stats period"] button:nth-child(2)');
  await waitFor(evaluate, 'document.querySelector("[data-rate=calls] b")?.textContent==="333.3"', "WTD weighted scheduled capacity");
  const tooltip = 'button[aria-label="Calls calculation"]';
  await click(evaluate, tooltip);
  await waitFor(evaluate, 'document.querySelector("[role=tooltip]")?.innerText.includes("Working hours / 8")', "first click opens the tooltip");
  assert.match(await evaluate('document.querySelector("[role=tooltip]").innerText'), /Elapsed capacity: 2\.25/);
  await evaluate('document.querySelector(' + JSON.stringify(tooltip) + ').focus();true');
  await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await waitFor(evaluate, '!document.querySelector("[role=tooltip]")', "Escape dismisses the tooltip");
  await click(evaluate, tooltip);
  assert.equal(await evaluate('document.querySelector("[role=tooltip]")!==null'), true, "Click on already-focused control must reopen");
  await evaluate('document.activeElement.blur();true');

  for (const width of [1728, 1100]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 1050, deviceScaleFactor: 1, mobile: false });
    const layout = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,cards:[...document.querySelectorAll(".calculated-stats-card")].map(el=>({width:el.clientWidth,scroll:el.scrollWidth,height:el.getBoundingClientRect().height})),selectors:document.querySelectorAll("[aria-label=\\\"Stats period\\\"]").length})');
    assert.ok(layout.page <= layout.viewport, JSON.stringify(layout));
    assert.equal(layout.selectors, 1);
    assert.ok(layout.cards.every(card=>card.scroll<=card.width && card.height<180 && card.width>180), JSON.stringify(layout));
    if(process.env.ZPE_GOALS_SCREENSHOT_DIR){
      mkdirSync(process.env.ZPE_GOALS_SCREENSHOT_DIR,{recursive:true});
      const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});
      writeFileSync(path.join(process.env.ZPE_GOALS_SCREENSHOT_DIR,"stats-activity-"+width+".png"),Buffer.from(shot.data,"base64"));
    }
    await click(evaluate, '[aria-label="Stats view"] button:nth-child(2)');
    await waitFor(evaluate, 'document.querySelector("[data-stat=allstatePremiumPerItem] > strong")?.textContent==="$1,000.00"', "pooled premium per item");
    assert.equal(await evaluate('document.querySelector("[data-stat=saiShare] > strong").textContent'), "91.5%");
    assert.equal(await evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth'), true);
    if(process.env.ZPE_GOALS_SCREENSHOT_DIR){
      const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});
      writeFileSync(path.join(process.env.ZPE_GOALS_SCREENSHOT_DIR,"stats-production-"+width+".png"),Buffer.from(shot.data,"base64"));
    }
    await click(evaluate, '[aria-label="Stats view"] button:first-child');
  }
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
  assert.deepEqual(await evaluate("window.__qa.unexpected"), []);
});

test("Stats calendar failure protects rates only, and retry refreshes without manufacturing zero", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { cdp, evaluate } = await launch("/rep-stats?role=REP&calendarFail=1", t);
  await waitFor(evaluate, 'document.querySelector("[data-rate=calls] b")?.textContent==="Unavailable"', "protected capacity-dependent rate");
  assert.equal(await evaluate('document.querySelector("[data-total=calls] > strong").textContent'), "100");
  assert.equal(await evaluate('document.querySelector("[data-stat=callsPerPolicy] > strong").textContent'), "50.0");
  assert.equal((await evaluate(statsBenchmark))["Projected finish"], "Unavailable");
  if(process.env.ZPE_GOALS_SCREENSHOT_DIR) await captureDesktop(cdp,"stats-calendar-unavailable.png");
  await evaluate('window.__qa.calendarMode="ok";true');
  await click(evaluate, ".calculated-stats-retry");
  await waitFor(evaluate, 'document.querySelector("[data-rate=calls] b")?.textContent==="10.0"', "authoritative retry");
  assert.equal((await evaluate(statsBenchmark))["Projected finish"], "26.4");
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
});

test("WTD reads the prior month and Activity read failure preserves unknown reporting", browserOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires installed Edge/Chrome and Node WebSocket.");
  const { evaluate } = await launch("/rep-stats?role=REP&crossMonth=1&priorCalendarFail=1&qaDate=2026-10-01T17:00:00Z", t);
  await click(evaluate, '[aria-label="Stats period"] button:nth-child(2)');
  await waitFor(evaluate, 'document.querySelector("[data-total=calls] > strong")?.textContent==="120"&&document.querySelector("[data-rate=calls] b")?.textContent==="Unavailable"', "failed prior calendar protects only denominator");
  assert.equal(await evaluate('document.querySelector("[data-stat=talkPerCall] > strong").textContent'), "1.5");
  assert.ok(await evaluate('window.__qa.requests.some(x=>x.url.includes("working-calendar?monthKey=2026-09"))'));
  await evaluate('window.__qa.calendarFailures=[];true');
  await click(evaluate, ".calculated-stats-retry");
  await waitFor(evaluate, 'document.querySelector("[data-rate=calls] b")?.textContent==="30.0"', "complete four-date WTD");
  const unknown = await launch("/rep-stats?role=REP&activityFail=1", t);
  await waitFor(unknown.evaluate, 'document.querySelector("[data-total=calls] > strong")?.textContent==="Unavailable"', "unknown Activity population");
  const reporting = await unknown.evaluate('document.querySelector(".calculated-stats-coverage").textContent');
  assert.match(reporting, /Unavailable/);
  assert.doesNotMatch(reporting, /0\/|dates entered/);
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
});
