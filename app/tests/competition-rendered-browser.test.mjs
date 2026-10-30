import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(appDir, "package.json"));
const esbuild = createRequire(require.resolve("tsx"))("esbuild");
const browserPath = [process.env.ZPE_BROWSER_PATH, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((item) => item && existsSync(item));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const entry = String.raw`
import React,{useState,useEffect} from "react";
import {createRoot} from "react-dom/client";
import {CompetitionPage,CompetitionPanel} from "./src/competition/competition-client";
import {PerformanceDraftProvider} from "./src/auth/performance-drafts";
import {SurfaceBrand,SurfaceNavigation} from "./src/august-mvp-shell/shell-navigation";
const query=new URLSearchParams(location.search),scenario=query.get("scenario")||"normal";
const native=[['CALLS','Calls'],['TALK_TIME_MINUTES','Talk minutes'],['POLICY_QUOTES','Quotes'],['SOLD_POLICIES','Policies'],['SOLD_ALLSTATE_ITEMS','Allstate items'],['SOLD_NON_ALLSTATE_ITEMS','Non-Allstate items'],['TOTAL_HOUSEHOLDS_SOLD','Households'],['BUNDLED_HOUSEHOLDS','Bundled households'],['FINANCIAL_SERVICES_REFERRALS','FS referrals']];
const reps=[{id:'sam',displayName:'Sam Carter'},{id:'courtney',displayName:'Courtney Miller'},{id:'alex',displayName:'Alex Rivera'},{id:'drew',displayName:'Drew Jones'},{id:'lee',displayName:'Lee Morgan'}];
const metrics=native.map(([metricId,name],i)=>({id:metricId,kind:'STANDARD',metricId,name,definition:'',mode:i<2?'DAILY_GOAL_PROGRESS':'UNIT',points:i===0?'50':i===1?'25':i===2?'8':i===4?'25':'0',multiplier:'1',factor:'1',enabled:i<5,showOnBoard:i!==1&&i<5}));
metrics.push({id:'appointments',kind:'CUSTOM',name:'Appointments set',definition:'An appointment agreed with a household for a specific date and time.',mode:'UNIT',points:'15',multiplier:'1',factor:'1',enabled:true,showOnBoard:true});
const definition={name:'October Team Sprint',startDate:scenario==='emptySingleDay'?'2026-10-30':'2026-10-26',endDate:scenario==='emptySingleDay'?'2026-10-30':'2026-11-01',participantRepIds:reps.map(r=>r.id),pyramidBonusEnabled:true,metrics};
const management=scenario.startsWith('management'),excludedBeforeStart=scenario==='managementExcluded'?['lee']:[];
if(management){definition.pyramidBonusEnabled=false;for(const rule of metrics){rule.mode='UNIT';rule.enabled=rule.id==='CALLS'||rule.id==='appointments';rule.points=rule.id==='CALLS'?'1':rule.id==='appointments'?'5':'0';rule.showOnBoard=rule.enabled}}
const rows=reps.map((rep,i)=>({repId:rep.id,displayName:rep.displayName,rank:[1,1,3,4,5][i],total:[{numerator:'2051',denominator:'2'},{numerator:'2051',denominator:'2'},{numerator:'1000',denominator:'1'},{numerator:'1',denominator:'3'},{numerator:'333333',denominator:'1000000'}][i],metricTotals:{CALLS:[1140,1230,890,20,10][i],TALK_TIME_MINUTES:350,POLICY_QUOTES:12,SOLD_POLICIES:5,SOLD_ALLSTATE_ITEMS:9,appointments:4}}));
const active={id:'active',name:definition.name,startDate:definition.startDate,endDate:definition.endDate,state:'ACTIVE',version:2,definitionVersion:1,cutoffAt:'2026-11-02T18:00:00.000Z',hasResult:false};
const ended={...active,id:'ended',name:'Completed October Sprint',startDate:'2026-10-19',endDate:'2026-10-25',state:'AWAITING_FINALIZATION',version:3,cutoffAt:'2026-10-26T17:00:00.000Z'};
const finished={...ended,id:'finished',name:'September Team Sprint',startDate:'2026-09-21',endDate:'2026-09-27',state:'FINALIZED',version:4,cutoffAt:'2026-09-28T17:00:00.000Z',hasResult:true};
const summaryMap=new Map([active,ended,finished].map(c=>[c.id,c]));const definitions=new Map([...summaryMap].map(([id,c])=>[id,{...definition,name:c.name,startDate:c.startDate,endDate:c.endDate}]));
if(management){const upcoming={...active,id:'upcoming',name:'November Sprint',state:'UPCOMING',startDate:'2026-11-02',endDate:'2026-11-08',cutoffAt:'2026-11-09T18:00:00.000Z'};summaryMap.set(upcoming.id,upcoming);definitions.set(upcoming.id,{...definition,name:upcoming.name,startDate:upcoming.startDate,endDate:upcoming.endDate})}
window.__competitionQA={errors:[],requests:[],navigations:[],confirmations:[],applied:0,failRead:scenario==='offline',lostAck:false,forceConflict:false,forceGoals:false,forceOverlap:false,overlapBlocker:'valid',confirm:true,holdActivation:false,inputEpoch:0,previewUnavailable:false,invalidPreview:false,holdPreview:false,inactiveRepIds:scenario==='retainedInactive'?['lee']:[],
 context:{role:scenario==='rep'?'REP':'ADMIN',scope:scenario==='rep'?'OWN_REP':'AGENCY',capabilities:scenario==='rep'?['VIEW_LEADERBOARD','VIEW_COMPETITION_STANDINGS']:['VIEW_COMPETITION_SETUP','MANAGE_COMPETITION_SETUP','VIEW_REP_ACTIVITY','AMEND_ACTIVITY'],
 user:{id:scenario==='rep'?'user-sam':'admin',agencyId:'agency',displayName:'Jesse',email:'admin@example.com'},...(scenario==='rep'?{rep:{id:'sam',displayName:'Sam Carter'}}:{repParticipation:false})}};
window.confirm=(message)=>{window.__competitionQA.confirmations.push(message);return window.__competitionQA.confirm};
const receipts=new Map();
const previews=new Map();let previewSequence=0;
const managementFacts=reps.map((rep,index)=>({repId:rep.id,calls:[150,120,90,60,30][index],appointments:2}));window.__competitionQA.originalFacts=managementFacts;
function managedRows(def){const call=def.metrics.find(rule=>rule.id==='CALLS'),custom=def.metrics.find(rule=>rule.id==='appointments');const values=managementFacts.filter(row=>!excludedBeforeStart.includes(row.repId)).map(row=>({...row,points:(call.enabled?row.calls*Number(call.points)*Number(call.multiplier)*Number(call.factor):0)+(custom.enabled?row.appointments*Number(custom.points)*Number(custom.multiplier)*Number(custom.factor):0)}));return values.map(row=>({repId:row.repId,displayName:reps.find(rep=>rep.id===row.repId).displayName,rank:1+values.filter(other=>other.points>row.points).length,total:{numerator:String(row.points),denominator:'1'},metricTotals:{CALLS:row.calls,appointments:row.appointments}}))}
function managedBoard(def){return {status:'COMPUTABLE',rows:managedRows(def),issues:[],asOf:'2026-10-30T18:05:00.000Z',hasAcceptedInputs:true}}
function json(value,status=200){return new Response(JSON.stringify(value),{status,headers:{'content-type':'application/json'}})}
function breakdown(repId){return {...rows.find(r=>r.repId===repId),days:[{dateKey:'2026-10-29',contributions:[{metricRuleId:'CALLS',name:'Calls',quantity:125,mode:'DAILY_GOAL_PROGRESS',points:'50',multiplier:'1',factor:'1',goal:100,contribution:{numerator:'125',denominator:'2'}},{metricRuleId:'appointments',name:'Appointments set',quantity:4,mode:'UNIT',points:'15',multiplier:'1',factor:'1',goal:null,contribution:{numerator:'60',denominator:'1'}}],bonusEligible:true,goalsHit:3,bonus:{numerator:'250',denominator:'1'},total:{numerator:'745',denominator:'2'}}]}}
window.fetch=async(input,init={})=>{
 const url=new URL(String(input),location.origin),q=window.__competitionQA;
 if(init.method==='POST'){
  const command=JSON.parse(init.body);q.requests.push({method:'POST',command});
  if(command.action==='PREVIEW_SCORING'){
   if(q.holdPreview)await new Promise(resolve=>q.finishPreview=()=>{q.holdPreview=false;resolve()});
   if(q.previewUnavailable)return json({ok:false,reason:'UNAVAILABLE',message:'The scoring preview is unavailable.'},503);
   const current=summaryMap.get(command.contestId);if(current.version!==command.expectedVersion)return json({ok:false,reason:'CONFLICT',message:'Saved competition changed. Reload and review.'},409);
   const token=(++previewSequence).toString(16).padStart(64,'0');previews.set(token,{version:current.version,epoch:q.inputEpoch,definition:JSON.stringify(command.definition)});
   return json({ok:true,preview:{contestId:command.contestId,version:current.version,previewToken:token,definition:command.definition,startDate:current.startDate,endDate:current.endDate,participants:reps.map(rep=>({repId:rep.id,displayName:rep.displayName})),excludedParticipantRepIds:excludedBeforeStart,currentBoard:managedBoard(definitions.get(command.contestId)),proposedBoard:{...managedBoard(command.definition),...(q.invalidPreview?{rows:[]}: {})}}});
  }
  if(receipts.has(command.commandId))return json({...receipts.get(command.commandId),replayed:true});
  if(q.forceConflict){q.forceConflict=false;const s=summaryMap.get(command.contestId);if(s)summaryMap.set(s.id,{...s,version:s.version+1});return json({ok:false,reason:'CONFLICT',message:'Saved competition changed. Reload and review.'},409)}
  if(q.forceGoals&&command.action==='ACTIVATE')return json({ok:false,reason:'GOALS_REQUIRED',message:'Positive goals are required.',issues:['Courtney · November 2026 · Calls: positive daily goal required.']},400);
  if(q.forceOverlap&&command.action==='ACTIVATE')return json({ok:false,reason:'OVERLAP',message:'These dates overlap an activated competition.',receiptOutcome:'NOT_ACCEPTED',...(q.overlapBlocker==='missing'?{}:{blockingCompetition:{id:q.overlapBlocker==='invalid'?'//foreign.example':'active',name:active.name,startDate:active.startDate,endDate:active.endDate}})},400);
  if(q.holdActivation&&command.action==='ACTIVATE')await new Promise(resolve=>q.finishActivation=()=>{q.holdActivation=false;resolve()});
  let id=command.contestId||'saved';let current=summaryMap.get(id);let next;
  if(command.action==='SAVE_DRAFT'){next={id,name:command.definition.name,startDate:command.definition.startDate,endDate:command.definition.endDate,state:'DRAFT',version:(current?.version||0)+1,definitionVersion:0,cutoffAt:'2026-11-02T18:00:00.000Z',hasResult:false};definitions.set(id,command.definition)}
  else if(command.action==='ACTIVATE')next={...current,state:current.startDate>'2026-10-30'?'UPCOMING':'ACTIVE',version:current.version+1,definitionVersion:1};
  else if(command.action==='SAVE_SCORING'){const preview=previews.get(command.previewToken);if(!preview||preview.version!==current.version||preview.epoch!==q.inputEpoch||preview.definition!==JSON.stringify(command.definition))return json({ok:false,reason:'CONFLICT',message:'Activity changed after the preview. Preview the scoring changes again.',receiptOutcome:'NOT_ACCEPTED'},409);definitions.set(id,command.definition);next={...current,version:current.version+1,scoringVersion:(current.scoringVersion||1)+1}}
  else if(command.action==='DEACTIVATE')next={...current,state:'DEACTIVATED',version:current.version+1,hasResult:false};
  else next={...current,state:'FINALIZED',version:current.version+1,hasResult:true};
  summaryMap.set(id,next);q.applied++;const result={ok:true,contestId:id,version:next.version,replayed:false};receipts.set(command.commandId,result);
  if(q.lostAck){q.lostAck=false;throw new Error('Synthetic lost acknowledgement')}
  return json(result);
 }
 q.requests.push({method:'GET',url:url.pathname+url.search});
 if(q.forbidRead)return json({ok:false,reason:'FORBIDDEN',message:'Access removed.'},403);
 if(q.failRead)return json({ok:false,reason:'UNAVAILABLE',message:'Synthetic read unavailable.'},503);
 const isAdmin=q.context.role==='ADMIN',contests=[...summaryMap.values()].filter(c=>isAdmin||c.state!=='DRAFT');
 if(isAdmin&&q.inactiveRepIds.includes(url.searchParams.get('repId')))return json({ok:false,reason:'FORBIDDEN',message:'Selected Rep is unavailable.'},403);
 const id=url.searchParams.get('contestId')||'active',summary=summaryMap.get(id);
 const repId=isAdmin?(url.searchParams.get('repId')||null):'sam';
 const visibleRows=scenario==='zero'||scenario==='empty'||scenario==='emptySingleDay'?rows.map(r=>({...r,rank:1,total:{numerator:'0',denominator:'1'},metricTotals:{}})):rows;
 const board=summary?.state==='DEACTIVATED'?{status:'NOT_COMPUTABLE',rows:[],issues:['Deactivated without Results.'],asOf:'2026-10-30T18:05:00.000Z',hasAcceptedInputs:false}:management?managedBoard(definitions.get(id)):{status:scenario==='invalid'?'NOT_COMPUTABLE':'COMPUTABLE',rows:scenario==='invalid'?[]:visibleRows,issues:scenario==='invalid'?['Required frozen goal context is unavailable.']:[],asOf:'2026-10-30T18:05:00.000Z',hasAcceptedInputs:scenario!=='empty'&&scenario!=='emptySingleDay'};
 const selected=summary?{summary,definition:definitions.get(id),participants:reps.map(rep=>({repId:rep.id,displayName:rep.displayName})),board,breakdown:repId&&summary.state!=='DEACTIVATED'?breakdown(repId):null,goals:repId?[{repId,monthKey:'2026-10',targets:{CALLS:100,TALK_TIME_MINUTES:180,POLICY_QUOTES:5,SOLD_POLICIES:2},provenance:'Individual override · version 3; position defaults · version 2.'}]:[],excludedParticipantRepIds:management?excludedBeforeStart:[],result:summary.hasResult?{finalizedAt:'2026-10-30T18:00:00.000Z',cutoffAt:summary.cutoffAt,board}:null}:null;
 return json({ok:true,snapshot:{agencyId:q.context.user.agencyId,userId:q.context.user.id,ownRepId:isAdmin?null:'sam',isAdmin,today:'2026-10-30',eligibleReps:isAdmin?reps.filter(rep=>!q.inactiveRepIds.includes(rep.id)):[],contests,selected}});
};
function Root(){const [view,setView]=useState(query.get('view')||'setup'),[panelEpoch,setPanelEpoch]=useState(0);useEffect(()=>{window.__competitionQA.remountPanel=(state,id='active')=>{const current=summaryMap.get(id);summaryMap.set(id,{...current,state,version:current.version+(state==='FINALIZED'?1:0),hasResult:state==='FINALIZED'});const url=new URL(location.href);url.searchParams.set('contestId',id);history.replaceState({},'',url);setPanelEpoch(n=>n+1)};window.__competitionQA.navigate=(href)=>{window.__competitionQA.navigations.push(href);history.pushState({},'',href);setView(href.startsWith('/competition-results')?'results':href.startsWith('/competition-setup')?'setup':'leaderboard')};},[]);
 return React.createElement(PerformanceDraftProvider,null,view==='leaderboard'?React.createElement('main',{className:'august-shell'},React.createElement('div',{className:'august-shell__inner'},React.createElement('header',{className:'august-topbar'},React.createElement(SurfaceBrand),React.createElement(SurfaceNavigation,{activeId:'leaderboard'})),React.createElement('section',{className:'august-hero'},React.createElement('h1',null,'Leaderboard')),React.createElement(CompetitionPanel,{key:panelEpoch,mode:'leaderboard'}))):React.createElement(CompetitionPage,{key:panelEpoch,mode:view}));}
createRoot(document.getElementById('root')).render(React.createElement(Root));
`;

let fixturePromise;
function fixture() {
  fixturePromise ??= (async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "zpe-competition-ui-"));
    await esbuild.build({ stdin: { contents: entry, resolveDir: appDir, sourcefile: "competition-ui-fixture.tsx", loader: "tsx" },
      bundle: true, platform: "browser", format: "iife", target: "es2022", outfile: path.join(dir, "bundle.js"),
      define: { "process.env.NODE_ENV": '"production"' }, loader: { ".module.css": "local-css" },
      plugins: [{ name: "synthetic-navigation-session", setup(build) {
        build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
        build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: "navigation", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/(\.\.\/)?auth$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({ loader: "js", resolveDir: appDir,
          contents: name === "link" ? 'import React from "react";export default function Link({children,onClick,href,...props}){return React.createElement("a",{...props,href,onClick(event){onClick?.(event);if(!event.defaultPrevented&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();window.__competitionQA.navigate(href)}}},children);}'
            : name === "navigation" ? 'export function useRouter(){return {push(href){window.__competitionQA.navigate(href)}}}'
            : `import React from "react";export function useAuthSession(){const context=React.useSyncExternalStore(callback=>{window.addEventListener('qa:identity',callback);return()=>window.removeEventListener('qa:identity',callback)},()=>window.__competitionQA.context);return {state:{kind:'authenticated',context},refreshSession:async()=>{}}}export function AuthControls(){return React.createElement('button',{className:'competition__button'},'Account')}export function resolveAuthenticatedPersonalRepContext(state){return state.context.role==='REP'?{kind:'resolved',context:state.context}:{kind:'unavailable'}}`,
        }));
      } }],
    });
    writeFileSync(path.join(dir, "style.css"), readFileSync(path.join(appDir, "src/app/globals.css")) + "\n" + readFileSync(path.join(dir, "bundle.css")));
    writeFileSync(path.join(dir, "index.html"), '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body><div id="root"></div><script>window.addEventListener("error",event=>window.__competitionQA?.errors.push(event.message))</script><script src="/bundle.js"></script></body></html>');
    return dir;
  })();
  return fixturePromise;
}

async function launch(view, t, scenario = "normal") {
  const dir = await fixture();
  const server = http.createServer((req, res) => { const file = req.url === "/style.css" ? "style.css" : req.url === "/bundle.js" ? "bundle.js" : "index.html";
    res.setHeader("content-type", file.endsWith("css") ? "text/css" : file.endsWith("js") ? "application/javascript" : "text/html"); res.end(readFileSync(path.join(dir, file))); });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`, profile = mkdtempSync(path.join(dir, "profile-"));
  const browser = spawn(browserPath, ["--headless=new", "--disable-gpu", "--disable-background-networking", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, `${origin}/?view=${view}&scenario=${scenario}`], { windowsHide: true, stdio: "ignore" });
  let socket, closeBrowser;
  t.after(async () => {
    if (closeBrowser && socket?.readyState === WebSocket.OPEN) await Promise.race([closeBrowser().catch(() => {}), sleep(500)]);
    if (socket && socket.readyState !== WebSocket.CLOSED) { try { socket.close(); } catch {} }
    browser.kill(); server.closeAllConnections(); await Promise.race([new Promise((resolve) => server.close(resolve)), sleep(1000)]);
  });
  let port;
  for (let i = 0; i < 250 && !port; i++) { try { port = Number(readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch { await sleep(100); } }
  assert.ok(port, "Synthetic browser DevTools unavailable");
  let page;
  for (let i = 0; i < 100 && !page; i++) { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((item) => item.type === "page" && item.url.startsWith(origin)); if (!page) await sleep(100); }
  assert.ok(page, "Synthetic competition page unavailable"); socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let nextId = 0; const pending = new Map();
  socket.onmessage = (event) => { const result = JSON.parse(event.data), request = pending.get(result.id); if (!request) return;
    pending.delete(result.id); clearTimeout(request.timer); if (result.error) request.reject(new Error(JSON.stringify(result.error))); else request.resolve(result.result); };
  socket.onclose = () => { for (const request of pending.values()) { clearTimeout(request.timer); request.reject(new Error("Synthetic browser closed")); } pending.clear(); };
  const cdp = (method, params = {}) => new Promise((resolve, reject) => { const id = ++nextId, timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP ${method} timed out`)); }, 20000);
    pending.set(id, { resolve, reject, timer }); socket.send(JSON.stringify({ id, method, params })); });
  closeBrowser = () => cdp("Browser.close");
  const evaluate = async (expression) => { const result = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails)); return result.result.value; };
  const wait = async (expression) => { for (let i = 0; i < 200; i++) { if (await evaluate(expression)) return; await sleep(40); } throw new Error(`UI wait failed: ${expression}\n${await evaluate('document.body.innerText')}`); };
  await wait("Boolean(document.querySelector('.competition')&&!document.querySelector('.competition[aria-busy=true]'))");
  return { cdp, evaluate, wait };
}
async function screenshot(cdp, name) {
  const dir = process.env.ZPE_COMPETITION_SCREENSHOT_DIR;
  if (!dir) return;
  mkdirSync(dir, { recursive: true }); const { data } = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  writeFileSync(path.join(dir, name), Buffer.from(data, "base64"));
}
const inputValue = (selector, value) => `(()=>{const input=document.querySelector(${JSON.stringify(selector)});Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event('input',{bubbles:true}));return true})()`;
const selectValue = (selector, value) => `(()=>{const input=document.querySelector(${JSON.stringify(selector)});input.value=${JSON.stringify(value)};input.dispatchEvent(new Event('change',{bubbles:true}));return true})()`;
const clickText = (text) => `(()=>{const button=[...document.querySelectorAll('button,a')].find(item=>item.textContent.trim()===${JSON.stringify(text)});if(!button)throw Error('Missing '+${JSON.stringify(text)});button.click();return true})()`;
const clickSelector = (selector) => `document.querySelector(${JSON.stringify(selector)}).click();true`;
const browserOptions = { timeout: 120000 };
function browserReady(t) { if (!browserPath || typeof WebSocket === "undefined") { t.skip("Requires local Edge/Chrome and Node WebSocket support."); return false; } return true; }

test("Competition Setup saves and directly activates a non-Rep Admin's custom definition", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait, cdp } = await launch("setup", t);
  await evaluate(selectValue('select[aria-label="Competition"]', "new")); await wait("Boolean(document.querySelector('form'))");
  await evaluate(inputValue('input[maxlength="100"]', "Fall Production Challenge"));
  await evaluate(inputValue('input[type="date"]:not([min])', "2026-11-02")); await evaluate(inputValue('input[type="date"][min]', "2026-11-08"));
  await evaluate(clickSelector('input[aria-label="Score Calls"]'));
  await evaluate(inputValue('input[aria-label="Calls points"]', "050.00"));
  await evaluate(inputValue('input[aria-label="Calls multiplier"]', "01.00"));
  await evaluate(inputValue('input[aria-label="Calls factor"]', "01"));
  await evaluate(selectValue('select[aria-label="Calls scoring mode"]', "DAILY_GOAL_PROGRESS"));
  assert.equal(await evaluate("document.querySelector('select[aria-label=\"Calls scoring mode\"]').selectedOptions[0].textContent"), "Points at goal");
  assert.equal(await evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "050.00");
  await evaluate(clickText("Add custom count")); await evaluate(inputValue('input[maxlength="80"]', "Contacts"));
  await evaluate(`(()=>{const input=document.querySelector('textarea');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(input,'A two-way conversation with a household.');input.dispatchEvent(new Event('input',{bubbles:true}));return true})()`);
  await evaluate(inputValue('input[aria-label="Contacts points"]', "3"));
  await evaluate(clickText("Save draft")); await wait("document.body.innerText.includes('Saved · version 1')");
  const saved = await evaluate("window.__competitionQA.requests.filter(r=>r.method==='POST')[0].command");
  assert.equal(saved.action, "SAVE_DRAFT"); assert.equal(saved.definition.participantRepIds.length, 5);
  assert.equal(saved.definition.metrics.find((rule) => rule.metricId === "CALLS").mode, "DAILY_GOAL_PROGRESS");
  assert.deepEqual(["points", "multiplier", "factor"].map((key) => saved.definition.metrics.find((rule) => rule.metricId === "CALLS")[key]), ["050.00", "01.00", "01"]);
  assert.equal(saved.definition.metrics.find((rule) => rule.kind === "CUSTOM").definition, "A two-way conversation with a household.");
  assert.equal(await evaluate("[...document.querySelectorAll('button')].filter(button=>button.textContent.trim()==='Activate').length"), 1);
  assert.equal(await evaluate("document.body.innerText.includes('Review activation')"), false);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await evaluate("window.scrollTo(0,0);true"); await screenshot(cdp, "setup-populated-1440.png");
  await evaluate("document.querySelector('.competition__form-footer').scrollIntoView({block:'center'});true"); await screenshot(cdp, "setup-activate-1440.png");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1024, height: 980, deviceScaleFactor: 1, mobile: false });
  await evaluate("window.scrollTo(0,0);true"); assert.equal(await evaluate("document.documentElement.scrollWidth<=innerWidth"), true); await screenshot(cdp, "setup-populated-1024.png");
  await evaluate("document.querySelector('textarea').closest('tr').scrollIntoView({block:'center'});true"); await screenshot(cdp, "setup-custom-1024.png");
  await evaluate(clickText("Activate")); await wait("!document.querySelector('form')&&document.body.innerText.includes('Upcoming')");
  assert.equal(await evaluate("window.__competitionQA.applied"), 2); assert.deepEqual(await evaluate("window.__competitionQA.errors"), []);
  await evaluate("document.querySelector('.competition__rules summary').click();true");
  const displayedRate = await evaluate("(()=>{const row=[...document.querySelectorAll('.competition__rules tbody tr')].find(row=>row.cells[0].textContent==='Calls');return [...row.cells].slice(1,4).map(cell=>cell.textContent)})()");
  assert.deepEqual(displayedRate, ["50 at goal", "× 1", "× 1"]);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await screenshot(cdp, "rules-canonical-1440.png");
});

test("Direct activation keeps confirmation, dirty-draft and pending-request guards", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait } = await launch("setup", t);
  await evaluate(selectValue('select[aria-label="Competition"]', "new")); await wait("Boolean(document.querySelector('form'))");
  await evaluate(inputValue('input[maxlength="100"]', "Confirmed activation"));
  await evaluate(clickSelector('input[aria-label="Score Calls"]')); await evaluate(clickText("Save draft"));
  await wait("document.body.innerText.includes('Saved')&&[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Activate'&&!button.disabled)");
  await evaluate("window.__competitionQA.confirm=false;true"); await evaluate(clickText("Activate"));
  assert.equal(await evaluate("window.__competitionQA.requests.filter(request=>request.method==='POST').length"), 1);
  assert.equal(await evaluate("window.__competitionQA.confirmations.length"), 1);
  assert.equal(await evaluate("window.__competitionQA.confirmations[0].includes('rules, participants and applicable goals')"), true);
  assert.equal(await evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Confirmed activation");
  await evaluate(inputValue('input[maxlength="100"]', "Unsaved change"));
  assert.equal(await evaluate("[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='Activate').disabled"), true);
  await evaluate(clickText("Activate")); assert.equal(await evaluate("window.__competitionQA.confirmations.length"), 1);
  await evaluate(clickText("Discard changes")); await wait("document.querySelector('input[maxlength=\"100\"]').value==='Confirmed activation'");
  await evaluate("window.__competitionQA.confirm=true;window.__competitionQA.holdActivation=true;true");
  await evaluate(clickText("Activate")); await wait("typeof window.__competitionQA.finishActivation==='function'");
  assert.equal(await evaluate("[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='Activating…').disabled"), true);
  assert.equal(await evaluate("[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='Save draft').disabled"), true);
  await evaluate(clickText("Activating…"));
  const commands = await evaluate("window.__competitionQA.requests.filter(request=>request.method==='POST'&&request.command.action==='ACTIVATE').map(request=>request.command)");
  assert.equal(commands.length, 1); assert.equal(commands[0].expectedVersion, 1); assert.equal(commands[0].contestId, "saved");
  await evaluate("window.__competitionQA.finishActivation();true"); await wait("!document.querySelector('form')");
  assert.equal(await evaluate("window.__competitionQA.applied"), 2); assert.deepEqual(await evaluate("window.__competitionQA.errors"), []);
});

test("Activation rejection is visible beside the long-form action footer at desktop widths", browserOptions, async (t) => {
  if (!browserReady(t)) return;
  for (const width of [1440, 1024]) {
    const { evaluate, wait, cdp } = await launch("setup", t);
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 980, deviceScaleFactor: 1, mobile: false });
    await evaluate(selectValue('select[aria-label="Competition"]', "new")); await wait("Boolean(document.querySelector('form'))");
    await evaluate(inputValue('input[maxlength="100"]', "Overlapping competition"));
    await evaluate(clickSelector('input[aria-label="Score Calls"]')); await evaluate(clickText("Save draft"));
    await wait("document.body.innerText.includes('Saved')&&[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Activate'&&!button.disabled)");
    await evaluate("document.querySelector('.competition__form-footer').scrollIntoView({block:'center'});window.__competitionQA.forceOverlap=true;true");
    const before = await evaluate("(()=>{const footer=document.querySelector('.competition__form-footer').getBoundingClientRect();return {scrollY,footerTop:footer.top,footerBottom:footer.bottom,viewport:innerHeight}})()");
    await evaluate(clickText("Activate")); await wait("document.body.innerText.includes('These dates overlap an activated competition.')");
    const geometry = await evaluate("(()=>{const alert=document.querySelector('[role=alert]'),footer=document.querySelector('.competition__form-footer'),status=document.querySelector('[aria-label=\"Competition request status\"]');const a=alert.getBoundingClientRect(),f=footer.getBoundingClientRect(),header=document.querySelector('.august-topbar').getBoundingClientRect();return {width:innerWidth,viewport:innerHeight,scrollY,alertTop:a.top,alertBottom:a.bottom,footerTop:f.top,footerBottom:f.bottom,headerBottom:header.bottom,focusedStatus:document.activeElement===status,activatedRequests:window.__competitionQA.requests.filter(request=>request.method==='POST'&&request.command.action==='ACTIVATE').length,applied:window.__competitionQA.applied}})()");
    const phase = process.env.ZPE_COMPETITION_FEEDBACK_PHASE || "after";
    if (process.env.ZPE_COMPETITION_SCREENSHOT_DIR) writeFileSync(path.join(process.env.ZPE_COMPETITION_SCREENSHOT_DIR, `activation-overlap-${phase}-${width}.json`), JSON.stringify({ before, after: geometry }, null, 2));
    await screenshot(cdp, `activation-overlap-${phase}-${width}.png`);
    assert.ok(geometry.alertTop >= geometry.headerBottom, JSON.stringify(geometry));
    assert.ok(geometry.alertBottom <= geometry.viewport, JSON.stringify(geometry));
    assert.ok(geometry.footerBottom <= geometry.viewport, JSON.stringify(geometry));
    assert.equal(geometry.focusedStatus, true);
    assert.equal(geometry.activatedRequests, 1); assert.equal(geometry.applied, 1);
    assert.equal(await evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Overlapping competition");
    assert.equal(await evaluate("[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='Activate').disabled"), false);
    assert.equal(await evaluate("document.body.innerText.includes('Check original request')"), false);
    assert.equal(await evaluate("document.querySelector('[role=alert] a').getAttribute('href')"), "/competition-setup?contestId=active");
    assert.equal(await evaluate("document.querySelector('[role=alert]').textContent.includes('October Team Sprint')"), true);
    assert.equal(await evaluate("document.querySelector('[role=alert]').textContent.includes('Oct 26, 2026 to Nov 1, 2026')"), true);
    await evaluate("document.querySelector('[role=alert] a').dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,ctrlKey:true}));true");
    assert.equal(await evaluate("window.__competitionQA.navigations.length"), 0);
    await evaluate("window.addEventListener('zpe:performance-before-leave',event=>event.preventDefault(),{once:true});document.querySelector('[role=alert] a').click();true");
    assert.equal(await evaluate("window.__competitionQA.navigations.length"), 0);
    assert.equal(await evaluate("Boolean(document.querySelector('form'))"), true);
    await evaluate("document.querySelector('[role=alert] a').click();true");
    await wait("!document.querySelector('form')&&document.querySelector('.competition__panel h2')?.textContent==='October Team Sprint'");
    assert.equal(await evaluate("window.__competitionQA.requests.filter(request=>request.method==='GET').at(-1).url.includes('contestId=active')"), true);
    assert.deepEqual(await evaluate("window.__competitionQA.errors"), []);
  }
});

test("Overlap feedback stays honest when an optional blocker is absent or malformed", browserOptions, async (t) => {
  if (!browserReady(t)) return;
  for (const kind of ["missing", "invalid"]) {
    const { evaluate, wait } = await launch("setup", t);
    await evaluate(selectValue('select[aria-label="Competition"]', "new")); await wait("Boolean(document.querySelector('form'))");
    await evaluate(inputValue('input[maxlength="100"]', "Overlap fallback"));
    await evaluate(clickSelector('input[aria-label="Score Calls"]')); await evaluate(clickText("Save draft"));
    await wait("document.body.innerText.includes('Saved')&&[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Activate'&&!button.disabled)");
    await evaluate(`window.__competitionQA.forceOverlap=true;window.__competitionQA.overlapBlocker=${JSON.stringify(kind)};true`);
    await evaluate(clickText("Activate")); await wait("document.body.innerText.includes('These dates overlap an activated competition.')");
    assert.equal(await evaluate("Boolean(document.querySelector('[role=alert] a'))"), false);
    assert.equal(await evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Overlap fallback");
    assert.equal(await evaluate("window.__competitionQA.applied"), 1);
    assert.deepEqual(await evaluate("window.__competitionQA.errors"), []);
  }
});

test("Unknown direct activation acknowledgement preserves and replays its original command", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait } = await launch("setup", t);
  await evaluate(selectValue('select[aria-label="Competition"]', "new")); await wait("Boolean(document.querySelector('form'))");
  await evaluate(inputValue('input[maxlength="100"]', "Activation receipt recovery"));
  await evaluate(clickSelector('input[aria-label="Score Calls"]')); await evaluate(clickText("Save draft"));
  await wait("document.body.innerText.includes('Saved')&&[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Activate'&&!button.disabled)");
  await evaluate("window.__competitionQA.lostAck=true;true"); await evaluate(clickText("Activate"));
  await wait("document.body.innerText.includes('Check original request')");
  assert.equal(await evaluate("window.__competitionQA.applied"), 2);
  assert.equal(await evaluate("[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='Activate').disabled"), true);
  const recovery = await evaluate("(()=>{const button=[...document.querySelectorAll('button')].find(button=>button.textContent==='Check original request'),rect=button.getBoundingClientRect(),header=document.querySelector('.august-topbar').getBoundingClientRect();return {top:rect.top,bottom:rect.bottom,viewport:innerHeight,headerBottom:header.bottom,focusedStatus:document.activeElement?.getAttribute('aria-label')==='Competition request status'}})()");
  assert.ok(recovery.top >= recovery.headerBottom && recovery.bottom <= recovery.viewport, JSON.stringify(recovery));
  assert.equal(recovery.focusedStatus, true);
  await evaluate(clickText("Check original request")); await wait("!document.querySelector('form')");
  const commands = await evaluate("window.__competitionQA.requests.filter(request=>request.method==='POST'&&request.command.action==='ACTIVATE').map(request=>request.command)");
  assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]);
  assert.equal(await evaluate("window.__competitionQA.applied"), 2); assert.deepEqual(await evaluate("window.__competitionQA.errors"), []);
});

test("Leaderboard renders exact ties, distinguishing fractions, selected columns and private detail at desktop widths", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, cdp, wait } = await launch("leaderboard", t);
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.competition__board tbody tr')].map(r=>r.cells[0].textContent)"), ["1", "1", "3", "4", "5"]);
  assert.equal(await evaluate("document.querySelector('.competition__board').innerText.includes('1/3')"), true);
  assert.equal(await evaluate("document.querySelector('.competition__board').innerText.includes('333333/1000000')"), true);
  assert.equal(await evaluate("[...document.querySelectorAll('.competition__board th')].some(e=>e.textContent==='Talk minutes')"), false);
  for (const width of [1440, 1024]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 980, deviceScaleFactor: 1, mobile: false });
    assert.equal(await evaluate("document.documentElement.scrollWidth<=innerWidth"), true);
    assert.equal(await evaluate("[...document.querySelectorAll('.competition__board td')].every(e=>getComputedStyle(e).fontSize!=='0px')"), true);
    await screenshot(cdp, `leaderboard-${width}.png`);
  }
  await evaluate(selectValue('.competition > label select', "sam")); await wait("document.body.innerText.includes('Sam Carter · daily score detail')");
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').at(-1).url.includes('repId=sam')"), true);
  await evaluate("[...document.querySelectorAll('summary')].find(e=>e.textContent.includes('daily score detail')).click();true");
  await evaluate("[...document.querySelectorAll('summary')].find(e=>e.textContent.includes('Oct 29, 2026')).click();true");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false }); await screenshot(cdp, "leaderboard-breakdown-1440.png");
  await evaluate("document.querySelector('.competition__exact summary').focus();true");
  assert.notEqual(await evaluate("getComputedStyle(document.activeElement).outlineStyle"), "none");
  const beforeDenial = await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').length");
  await evaluate("window.__competitionQA.forbidRead=true;true"); await evaluate(clickText("Refresh"));
  await wait(`document.body.innerText.includes('Access removed.')&&document.querySelector('.competition').getAttribute('aria-busy')==='false'&&window.__competitionQA.requests.filter(r=>r.method==='GET').length>=${beforeDenial + 2}`);
  assert.equal(await evaluate("Boolean(document.querySelector('.competition__board'))"), false);
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').length"), beforeDenial + 2);
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').at(-1).url.includes('repId=')"), false);
  await evaluate("window.dispatchEvent(new Event('focus'));new Promise(resolve=>setTimeout(resolve,100))");
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').length"), beforeDenial + 2);
  await evaluate(clickText("Try again"));
  await wait(`window.__competitionQA.requests.filter(r=>r.method==='GET').length===${beforeDenial + 3}&&document.querySelector('.competition').getAttribute('aria-busy')==='false'`);
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').at(-1).url.includes('repId=')"), false);
  assert.deepEqual(await evaluate("window.__competitionQA.errors"), []);
});

test("Unknown setup acknowledgement replays the original command exactly once without duplicate application", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait } = await launch("setup", t);
  await evaluate(selectValue('select[aria-label="Competition"]', "new")); await wait("Boolean(document.querySelector('form'))");
  await evaluate(inputValue('input[maxlength="100"]', "Receipt recovery")); await evaluate(clickSelector('input[aria-label="Score Calls"]')); await evaluate('window.__competitionQA.lostAck=true;true');
  await evaluate(clickText("Save draft")); await wait("document.body.innerText.includes('Check original request')");
  assert.equal(await evaluate("window.__competitionQA.applied"), 1); assert.equal(await evaluate("document.querySelector('input[maxlength=\"100\"]').matches(':disabled')"), true);
  assert.equal(await evaluate("[...document.querySelectorAll('button')].find(e=>e.textContent==='Refresh').disabled"), true);
  await evaluate(clickText("Live Leaderboard")); assert.equal(await evaluate("window.__competitionQA.navigations.length"), 0);
  await evaluate(clickText("Check original request")); await wait("document.body.innerText.includes('Saved · version 1')");
  const commands = await evaluate("window.__competitionQA.requests.filter(r=>r.method==='POST').map(r=>r.command)");
  assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(await evaluate("window.__competitionQA.applied"), 1);
});

test("Setup cancellation retains a scoped draft and goal-validation errors preserve saved configuration", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait } = await launch("setup", t);
  await evaluate(selectValue('select[aria-label="Competition"]', "new")); await wait("Boolean(document.querySelector('form'))");
  await evaluate(inputValue('input[maxlength="100"]', "Retained draft")); await evaluate('window.__competitionQA.confirm=false;true');
  await evaluate(selectValue('select[aria-label="Competition"]', "active"));
  assert.equal(await evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Retained draft");
  await evaluate('window.__competitionQA.confirm=true;true'); await evaluate(clickSelector('input[aria-label="Score Calls"]'));
  await evaluate(inputValue('input[type="date"]:not([min])', "2026-11-02")); await evaluate(inputValue('input[type="date"][min]', "2026-11-08"));
  await evaluate(clickText("Save draft")); await wait("document.body.innerText.includes('Saved · version 1')");
  await evaluate('window.__competitionQA.forceGoals=true;true'); await evaluate(clickText("Activate"));
  await wait("document.body.innerText.includes('Positive goals are required.')");
  assert.equal(await evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Retained draft");
  assert.equal(await evaluate("document.body.innerText.includes('November 2026 · Calls')"), true);
});

test("Admin finalization opens separate preserved Results and never edits an activated definition", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait, cdp } = await launch("setup", t);
  await evaluate(selectValue('select[aria-label="Competition"]', "ended")); await wait("document.body.innerText.includes('Finalize results')");
  assert.equal(await evaluate("Boolean(document.querySelector('form'))"), false);
  await evaluate("window.__competitionQA.lostAck=true;true"); await evaluate(clickText("Finalize results"));
  await wait("document.body.innerText.includes('Check original finalization')");
  assert.equal(await evaluate("document.querySelector('.competition > label select').disabled"), true);
  const pendingReadCount = await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').length");
  await evaluate(selectValue('.competition > label select', "sam"));
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').length"), pendingReadCount);
  assert.equal(await evaluate("document.body.innerText.includes('Check original finalization')"), true);
  await evaluate(clickText("Check original finalization"));
  await wait("document.body.innerText.includes('View final results')"); await evaluate(clickText("View final results"));
  await wait("document.querySelector('h1')?.textContent==='Competition Results'&&document.body.innerText.includes('Finalized Oct')");
  assert.equal(await evaluate("Boolean(document.querySelector('form'))"), false);
  assert.equal(await evaluate("[...document.querySelectorAll('button')].some(e=>/^Activate$|Finalize results|Save draft/.test(e.textContent))"), false);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false }); await screenshot(cdp, "results-1440.png");
  assert.deepEqual(await evaluate("window.__competitionQA.errors"), []);
  const commands = await evaluate("window.__competitionQA.requests.filter(r=>r.method==='POST'&&r.command.action==='FINALIZE').map(r=>r.command)");
  assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(await evaluate("window.__competitionQA.applied"), 1);
});

test("Read failures and invalid scores stay distinct from a complete zero board", browserOptions, async (t) => {
  if (!browserReady(t)) return;
  for (const scenario of ["offline", "invalid", "zero", "empty", "emptySingleDay"]) {
    const { evaluate, cdp } = await launch("leaderboard", t, scenario);
    if (scenario === "offline") { assert.equal(await evaluate("document.body.innerText.includes('Synthetic read unavailable')"), true); assert.equal(await evaluate("Boolean(document.querySelector('.competition__board'))"), false); }
    if (scenario === "invalid") { assert.equal(await evaluate("document.body.innerText.includes('Scores are not computable')"), true); assert.equal(await evaluate("Boolean(document.querySelector('.competition__board'))"), false); }
    if (scenario === "zero") { assert.equal(await evaluate("document.querySelectorAll('.competition__board tbody tr').length"), 5); assert.equal(await evaluate("document.querySelector('.competition__board tbody tr').cells[2].innerText.trim()"), "0"); assert.equal(await evaluate("document.body.innerText.includes('No saved Activity')"), false); }
    if (scenario === "empty") { assert.equal(await evaluate("document.body.innerText.includes('No saved Activity for Oct 26, 2026 to Nov 1, 2026. Points are 0.')"), true); assert.equal(await evaluate("document.querySelectorAll('.competition__board tbody tr').length"), 5); }
    if (scenario === "emptySingleDay") {
      assert.equal(await evaluate("document.body.innerText.includes('No saved Activity for Oct 30, 2026. Points are 0.')"), true);
      assert.equal(await evaluate("document.body.innerText.includes('Oct 30, 2026 to Oct 30, 2026. Points are 0.')"), false);
      assert.equal(await evaluate("document.querySelectorAll('.competition__board tbody tr').length"), 5);
      for (const width of [1440, 1024]) {
        await cdp("Emulation.setDeviceMetricsOverride", { width, height: 980, deviceScaleFactor: 1, mobile: false });
        assert.equal(await evaluate("document.documentElement.scrollWidth<=innerWidth"), true);
        await screenshot(cdp, `leaderboard-empty-${width}.png`);
      }
    }
  }
});

test("Rep Setup is denied while own score detail remains available without an Admin selector", browserOptions, async (t) => {
  if (!browserReady(t)) return; const denied = await launch("setup", t, "rep");
  assert.equal(await denied.evaluate("document.body.innerText.includes('Admin access is required')"), true);
  assert.equal(await denied.evaluate("window.__competitionQA.requests.length"), 0);
  const own = await launch("leaderboard", t, "rep");
  assert.equal(await own.evaluate("document.body.innerText.includes('Sam Carter · daily score detail')"), true);
  assert.equal(await own.evaluate("document.body.innerText.includes('Score detail for')"), false);
  assert.equal(await own.evaluate("document.querySelectorAll('.competition__own-row').length"), 1);
});

test("Retained inactive placement is preserved while private detail choices and a mid-selection denial recover safely", browserOptions, async (t) => {
  if (!browserReady(t)) return;
  const retained = await launch("leaderboard", t, "retainedInactive");
  assert.equal(await retained.evaluate("[...document.querySelectorAll('.competition__board tbody tr')].some(row=>row.cells[1].textContent.includes('Lee Morgan'))"), true);
  assert.equal(await retained.evaluate("[...document.querySelectorAll('.competition > label select option')].some(option=>option.value==='lee')"), false);
  await retained.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 980, deviceScaleFactor: 1, mobile: false });
  await screenshot(retained.cdp, "leaderboard-inactive-retained-1440.png");
  const race = await launch("leaderboard", t);
  const before = await race.evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').length");
  await race.evaluate("window.__competitionQA.inactiveRepIds=['sam'];true");
  await race.evaluate(selectValue('.competition > label select', "sam"));
  await race.wait("document.body.innerText.includes('daily detail is unavailable. Standings remain available.')&&Boolean(document.querySelector('.competition__board'))");
  assert.equal(await race.evaluate("[...document.querySelectorAll('.competition__board tbody tr')].some(row=>row.cells[1].textContent.includes('Sam Carter'))"), true);
  assert.equal(await race.evaluate("[...document.querySelectorAll('.competition > label select option')].some(option=>option.value==='sam')"), false);
  assert.equal(await race.evaluate("document.querySelector('.competition > label select').value"), "");
  assert.equal(await race.evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').length"), before + 2);
  assert.equal(await race.evaluate("window.__competitionQA.requests.filter(r=>r.method==='GET').at(-1).url.includes('repId=')"), false);
  assert.equal(await race.evaluate("document.body.innerText.includes('Sam Carter · daily score detail')"), false);
  assert.deepEqual(await race.evaluate("window.__competitionQA.errors"), []);
  await race.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 980, deviceScaleFactor: 1, mobile: false });
  await screenshot(race.cdp, "leaderboard-detail-recovered-1440.png");
});

test("Active scoring previews the whole period before a confirmed versioned save", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait, cdp } = await launch("setup", t, "management");
  const facts = await evaluate("JSON.stringify(window.__competitionQA.originalFacts)");
  await evaluate(clickText("Edit competition")); await wait("document.body.innerText.includes('Edit competition scoring')");
  assert.equal(await evaluate("document.querySelectorAll('input[type=\"date\"],input[maxlength=\"100\"],input[maxlength=\"80\"],textarea').length"), 0);
  assert.equal(await evaluate("document.body.innerText.includes('Add custom count')||document.body.innerText.includes('Remove custom count')"), false);
  await evaluate(inputValue('input[aria-label="Calls points"]', "2"));
  await evaluate(clickText("Preview scoring changes")); await wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
  assert.equal(await evaluate("document.body.innerText.includes('Saving will recalculate points for the entire competition.')"), true);
  assert.equal(await evaluate("document.querySelector('[aria-label=\"Scoring change preview\"] table:last-of-type')!==null"), true);
  const effect = await evaluate("[...document.querySelectorAll('[aria-label=\"Scoring change preview\"] table')].at(-1).tBodies[0].rows[0].innerText");
  assert.match(effect, /Sam Carter/); assert.match(effect, /160/); assert.match(effect, /310/);
  for (const width of [1440, 1024]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 980, deviceScaleFactor: 1, mobile: false });
    await evaluate("document.querySelector('[aria-label=\"Scoring change preview\"]').scrollIntoView({block:'center'});true");
    assert.equal(await evaluate("document.documentElement.scrollWidth<=innerWidth"), true);
    await screenshot(cdp, `setup-scoring-preview-${width}.png`);
  }
  await evaluate("window.__competitionQA.confirm=false;true"); await evaluate(clickText("Save scoring changes"));
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.command?.action==='SAVE_SCORING').length"), 0);
  await evaluate("window.__competitionQA.confirm=true;true"); await evaluate(clickText("Save scoring changes"));
  await wait("!document.querySelector('form')&&document.querySelector('.competition__board tbody tr').cells[2].innerText.trim()==='310'");
  const commands = await evaluate("window.__competitionQA.requests.filter(r=>r.method==='POST').map(r=>r.command)");
  assert.equal(commands.filter((item) => item.action === "PREVIEW_SCORING").length, 1);
  const saved = commands.find((item) => item.action === "SAVE_SCORING");
  assert.equal(saved.expectedVersion, 2); assert.equal(saved.previewToken, "0".repeat(63) + "1");
  assert.equal(saved.definition.name, "October Team Sprint"); assert.equal(saved.definition.startDate, "2026-10-26");
  assert.equal(saved.definition.endDate, "2026-11-01"); assert.deepEqual(saved.definition.participantRepIds, ["sam", "courtney", "alex", "drew", "lee"]);
  assert.equal(saved.definition.metrics.find((rule) => rule.id === "appointments").definition, "An appointment agreed with a household for a specific date and time.");
  assert.equal(await evaluate("JSON.stringify(window.__competitionQA.originalFacts)"), facts);
  assert.equal(await evaluate("window.__competitionQA.applied"), 1);
});

test("Failed partial and stale scoring previews retain the draft and require a fresh complete preview", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait } = await launch("setup", t, "management");
  await evaluate(clickText("Edit competition")); await evaluate(inputValue('input[aria-label="Calls points"]', "2"));
  await evaluate("window.__competitionQA.previewUnavailable=true;true"); await evaluate(clickText("Preview scoring changes"));
  await wait("document.body.innerText.includes('The scoring preview is unavailable.')");
  assert.equal(await evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "2");
  await evaluate("window.__competitionQA.previewUnavailable=false;window.__competitionQA.invalidPreview=true;true");
  await evaluate(clickText("Preview scoring changes")); await wait("document.body.innerText.includes('A complete current preview is unavailable.')");
  assert.equal(await evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Save scoring changes')"), false);
  await evaluate("window.__competitionQA.invalidPreview=false;true"); await evaluate(clickText("Preview scoring changes"));
  await wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
  await evaluate("window.__competitionQA.inputEpoch++;true"); await evaluate(clickText("Save scoring changes"));
  await wait("document.body.innerText.includes('Activity changed after the preview.')");
  assert.equal(await evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "2");
  assert.equal(await evaluate("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))"), false);
  await evaluate(clickText("Preview scoring changes")); await wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
  await evaluate(clickText("Save scoring changes")); await wait("!document.querySelector('form')&&document.querySelector('.competition__board tbody tr')?.cells[2]?.innerText.trim()==='310'");
  assert.equal(await evaluate("window.__competitionQA.applied"), 1);
});

test("Unknown scoring and Deactivate acknowledgements recover their original commands without duplicate changes", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait, cdp } = await launch("setup", t, "management");
  const facts = await evaluate("JSON.stringify(window.__competitionQA.originalFacts)");
  await evaluate(clickText("Edit competition")); await evaluate(inputValue('input[aria-label="Calls points"]', "2"));
  await evaluate(clickText("Preview scoring changes")); await wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
  await evaluate("window.__competitionQA.lostAck=true;true"); await evaluate(clickText("Save scoring changes"));
  await wait("document.body.innerText.includes('Save outcome is unknown.')");
  await evaluate(clickText("Check original request")); await wait("!document.querySelector('form')&&document.querySelector('.competition__board tbody tr').cells[2].innerText.trim()==='310'");
  const scoring = await evaluate("window.__competitionQA.requests.filter(r=>r.command?.action==='SAVE_SCORING').map(r=>r.command)");
  assert.equal(scoring.length, 2); assert.deepEqual(scoring[0], scoring[1]);
  await evaluate("window.__competitionQA.confirm=false;true"); await evaluate(clickText("Deactivate"));
  assert.equal(await evaluate("window.__competitionQA.requests.filter(r=>r.command?.action==='DEACTIVATE').length"), 0);
  await evaluate("window.__competitionQA.confirm=true;window.__competitionQA.lostAck=true;true"); await evaluate(clickText("Deactivate"));
  await wait("document.body.innerText.includes('An earlier management request needs confirmation')");
  await evaluate(clickText("View leaderboard")); assert.equal(await evaluate("window.__competitionQA.navigations.length"), 0);
  await evaluate(clickText("Check original Deactivate")); await wait("document.body.innerText.includes('Deactivated. No winner or Results were saved.')");
  const cancelled = await evaluate("window.__competitionQA.requests.filter(r=>r.command?.action==='DEACTIVATE').map(r=>r.command)");
  assert.equal(cancelled.length, 2); assert.deepEqual(cancelled[0], cancelled[1]);
  assert.equal(await evaluate("Boolean(document.querySelector('.competition__board'))"), false);
  assert.equal(await evaluate("document.body.innerText.includes('Score detail for')||document.body.innerText.includes('View final results')"), false);
  assert.equal(await evaluate("JSON.stringify(window.__competitionQA.originalFacts)"), facts);
  assert.equal(await evaluate("window.__competitionQA.applied"), 2);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 980, deviceScaleFactor: 1, mobile: false });
  await screenshot(cdp, "setup-deactivated-1440.png");
});

test("Active all-off revisions preserve before-start exclusions and terminal contests keep their proper controls", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait } = await launch("setup", t, "managementExcluded");
  await evaluate(clickText("Edit competition")); await evaluate(clickSelector('input[aria-label="Score Calls"]'));
  await evaluate(clickSelector('input[aria-label="Score Appointments set"]')); await evaluate(clickText("Preview scoring changes"));
  await wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
  assert.equal(await evaluate("document.body.innerText.includes('Lee Morgan')&&document.body.innerText.includes('excluded before start')"), true);
  assert.equal(await evaluate("[...document.querySelectorAll('[aria-label=\"Scoring change preview\"] table')].at(-1).tBodies[0].rows.length"), 5);
  await evaluate(clickText("Save scoring changes")); await wait("!document.querySelector('form')&&document.querySelector('.competition__board tbody tr').cells[2].innerText.trim()==='0'");
  assert.equal(await evaluate("document.querySelectorAll('.competition__board tbody tr').length"), 4);
  await evaluate(selectValue('select[aria-label="Competition"]', "upcoming")); await wait("document.body.innerText.includes('Scoring begins on the start date.')");
  assert.equal(await evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Edit competition')"), false);
  await evaluate(clickText("Deactivate")); await wait("document.body.innerText.includes('Deactivated. No winner or Results were saved.')");
  await evaluate(selectValue('select[aria-label="Competition"]', "finished")); await wait("document.body.innerText.includes('September Team Sprint')");
  assert.equal(await evaluate("[...document.querySelectorAll('button')].some(b=>['Edit competition','Deactivate'].includes(b.textContent.trim()))"), false);
  assert.equal(await evaluate("document.body.innerText.includes('View final results')"), true);
  await evaluate(selectValue('select[aria-label="Competition"]', "ended")); await wait("document.body.innerText.includes('Preserve final results')");
  assert.equal(await evaluate("[...document.querySelectorAll('button')].some(b=>['Edit competition','Deactivate'].includes(b.textContent.trim()))"), false);
});

test("Competition Activity links carry an explicitly selected Rep and an arrived in-period date", browserOptions, async (t) => {
  if (!browserReady(t)) return; const { evaluate, wait } = await launch("setup", t, "management");
  assert.equal(await evaluate("[...document.querySelectorAll('a')].some(a=>a.textContent==='Open selected Rep’s Activity')"), false);
  await evaluate(selectValue('.competition > label select', "sam")); await wait("document.body.innerText.includes('Sam Carter · daily score detail')");
  assert.equal(await evaluate("[...document.querySelectorAll('a')].find(a=>a.textContent==='Open selected Rep’s Activity').getAttribute('href')"), "/activity?repId=sam&month=2026-10&date=2026-10-30");
});

test("SPA provider continuity keeps original management recovery available after phase changes", browserOptions, async (t) => {
  if (!browserReady(t)) return;
  for (const state of ["AWAITING_FINALIZATION", "FINALIZED"]) {
    const { evaluate, wait } = await launch("setup", t, "management");
    await evaluate(clickText("Edit competition")); await evaluate(inputValue('input[aria-label="Calls points"]', "2"));
    await evaluate(clickText("Preview scoring changes")); await wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
    await evaluate("window.__competitionQA.lostAck=true;true"); await evaluate(clickText("Save scoring changes"));
    await wait("document.body.innerText.includes('Save outcome is unknown.')");
    await evaluate(`window.__competitionQA.remountPanel(${JSON.stringify(state)});true`);
    await wait("document.body.innerText.includes('Check original scoring save')");
    assert.equal(await evaluate("[...document.querySelectorAll('.competition__toolbar button')].find(b=>b.textContent.trim()==='Refresh').disabled"), true);
    if (state === "AWAITING_FINALIZATION") assert.equal(await evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Finalize results').disabled"), true);
    await evaluate(clickText("Check original scoring save"));
    await wait("!document.body.innerText.includes('Check original scoring save')&&!document.querySelector('.competition[aria-busy=true]')");
    const saves = await evaluate("window.__competitionQA.requests.filter(r=>r.command?.action==='SAVE_SCORING').map(r=>r.command)");
    assert.equal(saves.length, 2); assert.deepEqual(saves[0], saves[1]); assert.equal(await evaluate("window.__competitionQA.applied"), 1);
    assert.equal(await evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Edit competition'||b.textContent.trim()==='Deactivate')"), false);
  }
  const cancelled = await launch("setup", t, "management");
  await cancelled.evaluate("window.__competitionQA.lostAck=true;true"); await cancelled.evaluate(clickText("Deactivate"));
  await cancelled.wait("document.body.innerText.includes('An earlier management request needs confirmation')");
  await cancelled.evaluate("window.__competitionQA.remountPanel('DEACTIVATED');true"); await cancelled.wait("document.body.innerText.includes('Check original Deactivate')");
  assert.equal(await cancelled.evaluate("Boolean(document.querySelector('.competition__board'))"), false);
  await cancelled.evaluate(clickText("Check original Deactivate"));
  await cancelled.wait("!document.body.innerText.includes('Check original Deactivate')&&!document.querySelector('.competition[aria-busy=true]')");
  assert.equal(await cancelled.evaluate("window.__competitionQA.applied"), 1);
  const commands = await cancelled.evaluate("window.__competitionQA.requests.filter(r=>r.command?.action==='DEACTIVATE').map(r=>r.command)");
  assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]);
});
