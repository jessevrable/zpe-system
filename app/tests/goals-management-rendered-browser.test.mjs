import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appRequire = createRequire(path.join(appDir, "package.json"));
const esbuild = createRequire(appRequire.resolve("tsx"))("esbuild");
const browserPath = [process.env.ZPE_BROWSER_PATH, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((candidate) => candidate && existsSync(candidate));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const entry = String.raw`
import React, {useSyncExternalStore} from "react";
import {createRoot} from "react-dom/client";
import {GoalsAccessPanel} from "./src/august-mvp-shell/goals/goals-access-panel";
import {PerformanceDraftProvider} from "./src/auth/performance-drafts";
const caps=["VIEW_AGENCY_SETUP","VIEW_REP_PROFILE","VIEW_REP_OFFICIAL_GOALS","VIEW_AGENCY_GOALS","VIEW_AGENCY_ITEM_TOTAL","EDIT_OFFICIAL_REP_GOALS","ASSIGN_PERFORMANCE_POSITION_TO_REP"];
const personal=location.search.includes("personal=1");
const role=location.search.includes("role=rep")?"REP":location.search.includes("role=manager")?"MANAGER":"ADMIN";
const context={role,capabilities:caps,user:{agencyId:"agency-a",id:"admin-a"},...(role==="REP"?{rep:{id:"self-rep",displayName:"Self Rep"}}:personal?{personalRep:{rep:{id:"self-rep",displayName:"Self Rep"},capabilities:[],scope:"OWN_REP"},repParticipation:true}:{})};
const user=(id,name,lifecycleStatus="ACTIVE",extra={})=>({id:"user-"+id,setupVersion:1,displayName:name,role:"REP",state:"ACTIVE",accessSetting:"READY_FOR_FIRST_SIGN_IN",approvedGoogleEmail:id+"@example.com",provider:{linked:true,status:"LINKED"},validationIssues:[],repProfile:{id,displayName:name,hireDate:"2026-01-01",lifecycleStatus},...extra});
const daily=(calls)=>({calls,policyQuotes:5,soldPolicies:2,talkMinutes:180});
window.__qa={state:{kind:"authenticated",context},requests:[],confirm:true,view:"goals",saveMode:"success",now:"2026-10-27T12:00:00Z",
 users:[user("rep-alpha","Alpha Rep"),user("rep-beta","Beta Rep"),user("rep-pending","Pending Rep","PENDING"),user("rep-inactive","Inactive Rep","INACTIVE"),user("rep-test","Test Rep","TEST"),user("rep-offline","Offline Rep","ACTIVE",{state:"INACTIVE",accessSetting:"INACTIVE"}),user("rep-duplicate","Duplicate One"),user("rep-duplicate","Duplicate Two"),user("rep-disabled-admin","Disabled participation","ACTIVE",{role:"ADMIN",repParticipation:false}),user("manager-rep","Participating Manager","ACTIVE",{role:"MANAGER",repParticipation:true})],
 data:{positions:[{id:"account",name:"Account position",version:1,history:[{effectiveMonth:"2026-01",value:{monthlyItems:40,daily:daily(250)}}]}],assignments:{"rep-alpha":{version:1,history:[{effectiveMonth:"2026-01",value:"account"}]},"rep-beta":{version:1,history:[{effectiveMonth:"2026-01",value:"account"}]}},repGoals:{},targets:{version:0,history:[]},holidays:[],reports:[],editorAccess:{positions:true,targets:false,holidays:true,reports:false},calendar:{month:"2026-10",today:"2026-10-27"},actuals:{month:"2026-10",today:"2026-10-27",targets:{allstateItems:null,vcItems:null},allstate:{items:0},vc:{items:0}}}};
window.confirm=()=>window.__qa.confirm;
window.__qa.changeAuth=(change)=>{window.__qa.state={kind:"authenticated",context:{...window.__qa.state.context,...change}};window.dispatchEvent(new Event("qa:auth"));};
window.__qa.navigate=(view)=>{window.__qa.view=view;window.dispatchEvent(new Event("qa:navigate"));};
window.fetch=async(input,init={})=>{
 const method=init.method||"GET";const url=String(input);window.__qa.requests.push({method,url,body:init.body?JSON.parse(init.body):null});
 const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json"}});
 if(url==="/api/agency-setup")return json({ok:true,users:window.__qa.users});
 if(method==="GET"){
   if(window.__qa.readPending)await new Promise(resolve=>window.__qa.finishRead=resolve);
   if(window.__qa.readFail)return json({ok:false,reason:"UNAVAILABLE"},503);
   return json({ok:true,...window.__qa.data});
 }
 if(window.__qa.saveMode==="pending")await new Promise(resolve=>window.__qa.finishSave=resolve);
 if(window.__qa.saveMode==="fail")return json({ok:false,reason:"UNAVAILABLE"},503);
 const command=JSON.parse(init.body);const bucket=command.action==="ASSIGN_POSITION"?"assignments":"repGoals";
 const before=window.__qa.data[bucket][command.repId]||{version:0,history:[]};
 if(before.version!==command.expectedVersion)return json({ok:false,reason:"CONFLICT"},409);
 const value=command.action==="ASSIGN_POSITION"?command.positionId:{monthlyItems:command.monthlyItems,daily:command.daily};
 window.__qa.data[bucket][command.repId]={version:before.version+1,history:[...before.history.filter(x=>x.effectiveMonth!==command.effectiveMonth),{effectiveMonth:command.effectiveMonth,value}]};
 return json({ok:true,result:window.__qa.data[bucket][command.repId]});
};
function Fixture(){useSyncExternalStore(fn=>{window.addEventListener("qa:navigate",fn);window.addEventListener("qa:auth",fn);return()=>{window.removeEventListener("qa:navigate",fn);window.removeEventListener("qa:auth",fn)}},()=>window.__qa.view+JSON.stringify(window.__qa.state));const c=window.__qa.state.context;return window.__qa.view==="goals"?React.createElement(GoalsAccessPanel,{key:c.user.agencyId+":"+c.user.id+":"+c.role}):React.createElement("p",null,"Another page");}
createRoot(document.getElementById("root")).render(React.createElement(PerformanceDraftProvider,null,React.createElement(Fixture)));
`;

let fixturePromise;
function fixture() {
  fixturePromise ??= (async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "zpe-goals-management-"));
    await esbuild.build({ stdin: { contents: entry, resolveDir: appDir, sourcefile: "goals-management-fixture.tsx", loader: "tsx" }, bundle: true, format: "iife", platform: "browser", target: "es2022", outfile: path.join(dir, "bundle.js"), define: { "process.env.NODE_ENV": '"production"' }, plugins: [{ name: "synthetic-goal-context", setup(build) {
      build.onResolve({ filter: /^(\.\.\/)+auth$/ }, () => ({ path: "auth", namespace: "qa" }));
      build.onResolve({ filter: /(^|\/)goals-panel$/ }, () => ({ path: "personal", namespace: "qa" }));
      build.onResolve({ filter: /(^|\/)official-goals$/ }, () => ({ path: "own-goal", namespace: "qa" }));
      build.onResolve({ filter: /activity-(session-state|repository)$/ }, () => ({ path: "provider", namespace: "qa" }));
      build.onResolve({ filter: /stats\/agency-date-clock$/ }, () => ({ path: "clock", namespace: "qa" }));
      build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
      build.onResolve({ filter: /\.module\.css$/ }, () => ({ path: "styles", namespace: "qa" }));
      build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({ loader: "js", resolveDir: appDir, contents:
        name === "auth" ? 'import React,{useSyncExternalStore} from "react";export function useAuthSession(){return {state:useSyncExternalStore(fn=>{window.addEventListener("qa:auth",fn);return()=>window.removeEventListener("qa:auth",fn)},()=>window.__qa.state)}};export function resolveAuthenticatedPersonalRepContext(state){const c=state.context;return c.role==="REP"?{kind:"resolved",context:{rep:c.rep}}:c.personalRep?{kind:"resolved",context:c.personalRep}:{kind:"protected"}};export function ProtectedPersonalAccess({children}){const {state}=useAuthSession();return resolveAuthenticatedPersonalRepContext(state).kind==="resolved"?children:React.createElement("p",null,"Personal protected");}' :
        name === "personal" ? 'import React from "react";export function GoalsPanel(){return React.createElement("div",{"data-private-planner":"true"},"Own Goals for Self Rep")}' :
        name === "own-goal" ? 'export function useOwnOfficialGoal(){return {refresh:async()=>{window.__qa.ownGoalRefreshes=(window.__qa.ownGoalRefreshes||0)+1}}}' :
        name === "provider" ? 'export function ActivityDogfoodProvider({children}){return children};export function ActivityRepositoryProvider({children}){return children}' :
        name === "clock" ? 'import {useState,useEffect} from "react";export function useAgencyDateClock(){const [date,setDate]=useState(()=>new Date(window.__qa.now));useEffect(()=>{const update=()=>setDate(new Date(window.__qa.now));window.addEventListener("qa:clock",update);return()=>window.removeEventListener("qa:clock",update)},[]);return date}' :
        name === "link" ? 'import React from "react";export default function Link({href,onClick,children,...props}){return React.createElement("a",{...props,href,onClick(event){onClick?.(event);if(!event.defaultPrevented){event.preventDefault();window.__qa.navigate("elsewhere")}}},children)}' : 'export default new Proxy({}, {get:(_target,key)=>String(key)});' }));
    } }] });
    writeFileSync(path.join(dir, "index.html"), '<!doctype html><html><body><div id="root"></div><script>window.__errors=[];addEventListener("error",e=>__errors.push(e.message));addEventListener("unhandledrejection",e=>__errors.push(String(e.reason)))</script><script src="/bundle.js"></script></body></html>');
    return dir;
  })();
  return fixturePromise;
}

async function waitFor(evaluate, expression, description) {
  const end = Date.now() + 10000;
  while (Date.now() < end) { if (await evaluate(`Boolean(${expression})`)) return; await sleep(50); }
  throw new Error(`Timed out: ${description}; ${await evaluate('document.body.innerText.slice(0,1800)')}`);
}
async function launch(t, query = "") {
  const dir = await fixture();
  const server = http.createServer((req, res) => { res.setHeader("content-type", req.url === "/bundle.js" ? "application/javascript" : "text/html"); res.end(readFileSync(path.join(dir, req.url === "/bundle.js" ? "bundle.js" : "index.html"))); });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const profile = mkdtempSync(path.join(dir, "profile-"));
  const browser = spawn(browserPath, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--remote-debugging-port=0", `--user-data-dir=${profile}`, `http://127.0.0.1:${port}/${query}`], { windowsHide: true, stdio: "ignore" });
  let ws;
  t.after(async () => {
    const socketClosed = new Promise(resolve => {
      if (!ws || ws.readyState === WebSocket.CLOSED) return resolve();
      ws.addEventListener("close", resolve, { once: true }); ws.close();
    });
    await Promise.race([socketClosed, sleep(500)]);
    browser.kill();
    const serverClosed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections();
    await Promise.race([serverClosed, sleep(1000)]);
  });
  const end = Date.now() + 25000;
  let debugPort;
  while (!debugPort && Date.now() < end) { try { debugPort = Number(readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch { await sleep(80); } }
  assert.ok(debugPort, "Synthetic browser opened its debugging port");
  let target;
  while (!target && Date.now() < end) { const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json(); target = targets.find(tab => tab.type === "page" && tab.url.startsWith(`http://127.0.0.1:${port}`)); if (!target) await sleep(80); }
  assert.ok(target, "Synthetic fixture page opened");
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (event) => { const message = JSON.parse(event.data); const item = pending.get(message.id); if (!item) return; pending.delete(message.id); clearTimeout(item.timer); if (message.error) item.reject(new Error(JSON.stringify(message.error))); else item.resolve(message.result); };
  const cdp = (method, params) => new Promise((resolve, reject) => { const id = ++nextId; const timer = setTimeout(() => { pending.delete(id); reject(new Error("Synthetic browser command timed out")); }, 15000); pending.set(id, { resolve, reject, timer }); ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async expression => { const result = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails)); return result.result.value; };
  await waitFor(evaluate, 'document.body?.innerText.includes("Choose a Rep")||document.querySelector("[data-private-planner]")', "Goals loaded");
  return { evaluate };
}
async function setSelect(evaluate, selector, value) { await evaluate(`(()=>{const field=document.querySelector(${JSON.stringify(selector)});field.value=${JSON.stringify(value)};field.dispatchEvent(new Event("change",{bubbles:true}));return true})()`); }
async function setInput(evaluate, selector, value) { await evaluate(`(()=>{const field=document.querySelector(${JSON.stringify(selector)});Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(field,${JSON.stringify(value)});field.dispatchEvent(new Event("input",{bubbles:true}));return true})()`); }
async function selectRep(evaluate, id = "rep-alpha") { await setSelect(evaluate, 'section[aria-label="Official goal management"] > label select', id); await waitFor(evaluate, 'Boolean(document.querySelector("[data-person-goal]"))', "official editor"); }
async function submit(evaluate, selector) { await evaluate(`document.querySelector(${JSON.stringify(selector)}).requestSubmit();true`); }
const options = { timeout: 90000, skip: !browserPath || typeof WebSocket === "undefined" };

test("non-Rep Admin sets current/next official monthly goals, zero, fallback and no daily override", options, async t => {
  const { evaluate } = await launch(t);
  const choices = await evaluate('[...document.querySelectorAll("section[aria-label=\\"Official goal management\\"] > label option")].map(x=>x.value)');
  assert.deepEqual(choices, ["", "rep-alpha", "rep-beta", "rep-pending", "rep-offline", "manager-rep"]);
  assert.equal(await evaluate('document.querySelector("[data-private-planner]")===null'), true);
  await selectRep(evaluate);
  assert.equal(await evaluate('document.querySelector("section[aria-label=\\"Performance goals\\"] > .actions select").value'), "2026-11");
  await setInput(evaluate, '[data-person-goal] input[type="number"]', "0");
  await submit(evaluate, '[data-person-goal]');
  await waitFor(evaluate, 'window.__qa.data.repGoals["rep-alpha"]?.version===1&&document.querySelector("section[aria-label=\\"Performance goals\\"] .metricRow > .metric:last-child strong")?.textContent==="0 SAI"', "next-month zero saved");
  assert.deepEqual(await evaluate('window.__qa.requests.filter(x=>x.method==="POST")[0].body'), { action: "REP_GOAL", repId: "rep-alpha", effectiveMonth: "2026-11", expectedVersion: 0, monthlyItems: 0, daily: null });
  await setInput(evaluate, '[data-person-goal] input[type="number"]', "");
  await submit(evaluate, '[data-person-goal]');
  await waitFor(evaluate, 'window.__qa.data.repGoals["rep-alpha"]?.version===2&&document.querySelector("section[aria-label=\\"Performance goals\\"] .metricRow > .metric:last-child strong")?.textContent==="40 SAI"', "position fallback restored");
  await setSelect(evaluate, 'section[aria-label="Performance goals"] > .actions select', "2026-10");
  await setInput(evaluate, '[data-person-goal] input[type="number"]', "55");
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=checkbox]")'), null);
  await submit(evaluate, '[data-person-goal]');
  await waitFor(evaluate, 'window.__qa.data.repGoals["rep-alpha"]?.version===3&&document.body.innerText.includes("55 SAI")', "current-month exception saved");
  const saved = await evaluate('window.__qa.data.repGoals["rep-alpha"].history.find(x=>x.effectiveMonth==="2026-10").value');
  assert.deepEqual(saved, { monthlyItems: 55, daily: null });
  assert.deepEqual(await evaluate('window.__errors'), []);
});

test("official drafts survive Rep changes and route returns, and pending/conflicting saves require review", options, async t => {
  const { evaluate } = await launch(t);
  await selectRep(evaluate);
  await setInput(evaluate, '[data-person-goal] input[type="number"]', "77");
  await evaluate('window.__qa.confirm=false;true');
  await setSelect(evaluate, 'section[aria-label="Official goal management"] > label select', "rep-beta");
  assert.equal(await evaluate('document.querySelector("section[aria-label=\\"Official goal management\\"] > label select").value'), "rep-alpha");
  await evaluate('window.__qa.confirm=true;true');
  await selectRep(evaluate, "rep-beta");
  await selectRep(evaluate);
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "77");
  await evaluate('window.__qa.navigate("elsewhere");true');
  await waitFor(evaluate, 'document.body.innerText.includes("Another page")', "route departure");
  await evaluate('window.__qa.navigate("goals");true');
  await waitFor(evaluate, 'document.body.innerText.includes("Choose a Rep")', "route return");
  await selectRep(evaluate);
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "77");
  await evaluate('window.__qa.saveMode="pending";true');
  await submit(evaluate, '[data-person-goal]');
  await waitFor(evaluate, 'Boolean(window.__qa.finishSave)', "pending command");
  await setSelect(evaluate, 'section[aria-label="Official goal management"] > label select', "rep-beta");
  assert.equal(await evaluate('document.querySelector("section[aria-label=\\"Official goal management\\"] > label select").value'), "rep-alpha");
  await evaluate('window.__qa.saveMode="fail";window.__qa.finishSave();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Save could not be confirmed")', "uncertain save retained");
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "77");
  await evaluate('window.__qa.data.repGoals["rep-alpha"]={version:1,history:[{effectiveMonth:"2026-11",value:{monthlyItems:88,daily:null}}]};window.__qa.saveMode="success";true');
  await submit(evaluate, '[data-person-goal]');
  await waitFor(evaluate, 'document.body.innerText.includes("Saved information changed")', "conflicting draft review");
  assert.equal(await evaluate('window.__qa.data.repGoals["rep-alpha"].history[0].value.monthlyItems'), 88);
  await evaluate('[...document.querySelectorAll("button")].find(x=>x.textContent==="Restore draft for review").click();true');
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "77");
  await submit(evaluate, '[data-person-goal]');
  await waitFor(evaluate, 'window.__qa.data.repGoals["rep-alpha"].version===2&&document.body.innerText.includes("77 SAI")', "reviewed draft saved against new version");
  assert.deepEqual(await evaluate('window.__errors'), []);
});

test("tracked Admin management survives personal eligibility loss and Rep Goals never load management", options, async t => {
  const admin = await launch(t, "?personal=1");
  await selectRep(admin.evaluate, "rep-beta");
  await setInput(admin.evaluate, '[data-person-goal] input[type="number"]', "73");
  await admin.evaluate('[...document.querySelectorAll("button")].find(x=>x.textContent==="My goals").click();true');
  await waitFor(admin.evaluate, 'Boolean(document.querySelector("[data-private-planner]"))', "own personal facet");
  assert.equal(await admin.evaluate('window.__qa.ownGoalRefreshes'), 1);
  await admin.evaluate('window.__qa.savedPersonal=window.__qa.state.context.personalRep;window.__qa.changeAuth({personalRep:undefined,repParticipation:false});true');
  await waitFor(admin.evaluate, 'document.querySelector("[data-private-planner]")===null&&!document.querySelector("section[aria-label=\\"Official goal management\\"]").parentElement.hidden', "administrative facet survives");
  assert.equal(await admin.evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "73");
  await admin.evaluate('window.__qa.changeAuth({personalRep:window.__qa.savedPersonal,repParticipation:true});true');
  await waitFor(admin.evaluate, 'document.querySelector("[aria-label=\\"Goals view\\"]")&&document.querySelector("[data-private-planner]")===null', "personal return keeps official selection");
  assert.equal(await admin.evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "73");
  const rep = await launch(t, "?role=rep");
  assert.equal(await rep.evaluate('document.querySelector("section[aria-label=\\"Official goal management\\"]")===null'), true);
  assert.deepEqual(await rep.evaluate('window.__qa.requests'), []);
  assert.deepEqual(await admin.evaluate('window.__errors'), []);
});

test("participating Manager opens only personal Goals and appears in Admin's official Rep choices", options, async t => {
  const manager = await launch(t, "?role=manager&personal=1");
  assert.equal(await manager.evaluate('document.querySelector("[data-private-planner]")!==null'), true);
  assert.equal(await manager.evaluate('document.querySelector("section[aria-label^=Official]")===null'), true);
  assert.deepEqual(await manager.evaluate('window.__qa.requests'), []);
  const admin = await launch(t);
  assert.equal(await admin.evaluate('[...document.querySelectorAll("section[aria-label^=Official] option")].some(x=>x.value==="manager-rep")'), true);
  assert.deepEqual(await manager.evaluate('window.__errors'), []);
});

test("month rollover retains the effective-month draft and a failed refresh pauses writes", options, async t => {
  const { evaluate } = await launch(t);
  await selectRep(evaluate);
  await setInput(evaluate, '[data-person-goal] input[type="number"]', "77");
  await evaluate('window.__qa.now="2026-11-02T12:00:00Z";window.__qa.data.calendar.month="2026-11";window.__qa.data.calendar.today="2026-11-02";window.dispatchEvent(new Event("qa:clock"));true');
  await waitFor(evaluate, 'document.querySelector("section[aria-label=\\"Performance goals\\"] > .actions select")?.value==="2026-12"', "next-month default rolls forward");
  await setSelect(evaluate, 'section[aria-label="Performance goals"] > .actions select', "2026-11");
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "77");
  await evaluate('window.__qa.readFail=true;[...document.querySelectorAll("button")].find(x=>x.textContent==="Refresh goals").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("section[aria-label=\\"Performance goals\\"] > [role=alert]"))', "read failure distinguished");
  assert.equal(await evaluate('document.querySelector("[data-person-goal] fieldset").disabled'), true);
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "77");
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="POST").length'), 0);
  await evaluate('window.__qa.readFail=false;window.__qa.readPending=true;[...document.querySelectorAll("button")].find(x=>x.textContent==="Refresh goals").click();true');
  await waitFor(evaluate, 'Boolean(window.__qa.finishRead)', "retry awaits verified read");
  assert.equal(await evaluate('document.querySelector("[data-person-goal] fieldset").disabled'), true);
  await evaluate('window.__qa.readPending=false;window.__qa.finishRead();true');
  await waitFor(evaluate, '!document.querySelector("[data-person-goal] fieldset").disabled', "verified read restores editing");
  assert.equal(await evaluate('document.querySelector("[data-person-goal] input[type=number]").value'), "77");
  assert.deepEqual(await evaluate('window.__errors'), []);
});
