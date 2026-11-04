import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { installCompetitionFixture } from "./fixtures/competition-workspace-fixture.mjs";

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
import { installCompetitionFixture } from "./tests/fixtures/competition-workspace-fixture.mjs";
import {PerformanceDraftProvider,usePerformanceDraftStore} from "./src/auth/performance-drafts";
import {SurfaceBrand,SurfaceNavigation} from "./src/august-mvp-shell/shell-navigation";
const query=new URLSearchParams(location.search),scenario=query.get("scenario")||"normal";
const qa=installCompetitionFixture(scenario);
function DraftProbe(){const store=usePerformanceDraftStore();useEffect(()=>{qa.drafts=store},[store]);return null;}
function Root(){const [view,setView]=useState(query.get('view')||'setup'),[panelEpoch,setPanelEpoch]=useState(0);useEffect(()=>{window.__competitionQA.remountWorkspace=(id)=>{const url=new URL(location.href);if(id)url.searchParams.set('contestId',id);else url.searchParams.delete('contestId');history.replaceState({},'',url);setPanelEpoch(n=>n+1)};window.__competitionQA.remountPanel=(state,id='active')=>{qa.changeContestState(state,id);const url=new URL(location.href);url.searchParams.set('contestId',id);history.replaceState({},'',url);setPanelEpoch(n=>n+1)};window.__competitionQA.navigate=(href)=>{window.__competitionQA.navigations.push(href);history.pushState({},'',href);setView(href.startsWith('/competition-results')?'results':href.startsWith('/competition-setup')?'setup':'leaderboard')};},[]);
 return React.createElement(PerformanceDraftProvider,null,React.createElement(DraftProbe),React.createElement(CompetitionPage,{key:panelEpoch,mode:view}));}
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
        // Resolve package files through Node so Windows dependency junctions do
        // not require native esbuild to enumerate the linked node_modules root.
        build.onResolve({ filter: /^(react|react-dom|scheduler)(\/.*)?$/ }, (args) => ({
          path: args.importer && path.isAbsolute(args.importer) ? createRequire(args.importer).resolve(args.path) : require.resolve(args.path),
        }));
        build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
        build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: "navigation", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/(\.\.\/)?auth$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({ loader: "js", resolveDir: appDir,
          contents: name === "link" ? 'import React from "react";export default function Link({children,onClick,href,...props}){return React.createElement("a",{...props,href,onClick(event){onClick?.(event);if(!event.defaultPrevented&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();window.__competitionQA.navigate(href)}}},children);}'
            : name === "navigation" ? 'export function useRouter(){return {push(href){window.__competitionQA.navigate(href)}}}'
            : `import React from "react";export function useAuthSession(){const context=React.useSyncExternalStore(callback=>{window.addEventListener('qa:identity',callback);return()=>window.removeEventListener('qa:identity',callback)},()=>window.__competitionQA.context);return {state:{kind:'authenticated',context},refreshSession:async()=>{}}}export function AuthControls(){return React.createElement('button',{className:'competition__button'},'Account')}export function resolveAuthenticatedPersonalRepContext(state){return state.context.rep?{kind:'resolved',context:state.context}:{kind:'unavailable'}}`,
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
  let socket, closeBrowser, disposed = false;
  const dispose = async () => {
    if (disposed) return; disposed = true;
    let observed;
    if (socket?.readyState === WebSocket.OPEN) {
      const state = await cdp("Runtime.evaluate", { expression: "({unexpected:window.__competitionQA?.unexpectedRequests,errors:window.__competitionQA?.errors})", returnByValue: true }).catch(() => null);
      observed = state?.result.value;
    }
    if (closeBrowser && socket?.readyState === WebSocket.OPEN) await Promise.race([closeBrowser().catch(() => {}), sleep(500)]);
    if (socket && socket.readyState !== WebSocket.CLOSED) { try { socket.close(); } catch {} }
    browser.kill(); server.closeAllConnections(); await Promise.race([new Promise((resolve) => server.close(resolve)), sleep(1000)]);
    if (observed) { assert.deepEqual(observed.unexpected, [], "All synthetic requests must match an explicit endpoint and action"); assert.deepEqual(observed.errors, [], "Rendered workspace must not throw"); }
  };
  t.after(dispose);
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
  await wait(scenario === "rep" && ["setup", "templates"].includes(view)
    ? "Boolean(document.body)&&document.body.innerText.includes('Admin access is required')"
    : "Boolean(document.querySelector('.competition'))&&window.__competitionQA.requests.length>0&&!/Loading competition\\.|Loading leaderboard\\.|Loading templates\\./.test(document.body.innerText)");
  return { cdp, evaluate, wait, dispose };
}
async function screenshot(cdp, name) {
  const dir = process.env.ZPE_COMPETITION_SCREENSHOT_DIR;
  if (!dir) return;
  mkdirSync(dir, { recursive: true }); const { data } = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  writeFileSync(path.join(dir, name), Buffer.from(data, "base64"));
  const measured = await cdp("Runtime.evaluate", { expression: `(()=>{const rect=element=>{const r=element.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};return {viewport:{width:innerWidth,height:innerHeight},document:{scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,scrollX,scrollY},focus:{tag:document.activeElement?.tagName,label:document.activeElement?.getAttribute('aria-label'),text:document.activeElement?.textContent?.trim().slice(0,160)},tabs:[...document.querySelectorAll('[role=tab]')].map(e=>({text:e.textContent,selected:e.getAttribute('aria-selected'),rect:rect(e)})),records:[...document.querySelectorAll('.competition__record-list li')].map(e=>({text:e.querySelector('strong')?.textContent,rect:rect(e),actions:[...e.querySelectorAll('button')].map(b=>({label:b.getAttribute('aria-label')||b.textContent,disabled:b.disabled,rect:rect(b)}))})),tables:[...document.querySelectorAll('table')].map(e=>({columns:e.tHead?.rows[0]?.cells.length,rows:e.tBodies[0]?.rows.length,rect:rect(e)})),dialogs:[...document.querySelectorAll('dialog[open],[role=dialog]')].map(e=>({label:e.getAttribute('aria-label'),rect:rect(e)}))}})()`, returnByValue: true });
  writeFileSync(path.join(dir, name.replace(/\.png$/, ".measurements.json")), JSON.stringify(measured.result.value, null, 2) + "\n");
}
const inputValue = (selector, value) => `(()=>{const input=document.querySelector(${JSON.stringify(selector)});Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event('input',{bubbles:true}));return true})()`;
const selectValue = (selector, value) => `(()=>{const input=document.querySelector(${JSON.stringify(selector)});input.value=${JSON.stringify(value)};input.dispatchEvent(new Event('change',{bubbles:true}));return true})()`;
const clickText = (text) => `(()=>{const button=[...document.querySelectorAll('button,a,summary')].find(item=>item.textContent.trim()===${JSON.stringify(text)});if(!button)throw Error('Missing '+${JSON.stringify(text)});button.focus();button.click();return true})()`;
const clickSelector = (selector) => `(()=>{const target=document.querySelector(${JSON.stringify(selector)});target.focus();target.click();return true})()`;
const browserOptions = { timeout: 120000 };
function browserReady(t) { if (!browserPath || typeof WebSocket === "undefined") { t.skip("Requires local Edge/Chrome and Node WebSocket support."); return false; } return true; }

const clickRow = (name, text) => `(()=>{const scope=[...document.querySelectorAll('article,tr,li')].find(item=>item.textContent.includes(${JSON.stringify(name)})&&[...item.querySelectorAll('button,a')].some(b=>b.textContent.trim()===${JSON.stringify(text)}));if(!scope)throw Error('Missing row '+${JSON.stringify(name)});[...scope.querySelectorAll('button,a')].find(b=>b.textContent.trim()===${JSON.stringify(text)}).click();return true})()`;
const tab = (name) => `(()=>{const button=[...document.querySelectorAll('[role=tab]')].find(e=>e.textContent.trim()===${JSON.stringify(name)});if(!button)throw Error('Missing tab '+${JSON.stringify(name)});button.click();return true})()`;
const commandList = (action) => `window.__competitionQA.requests.filter(r=>r.command?.action===${JSON.stringify(action)}).map(r=>r.command)`;
const textAreaValue = (value) => `(()=>{const input=document.querySelector('textarea');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event('input',{bubbles:true}));return true})()`;
async function desktopEvidence(page, stem, expression = "window.scrollTo(0,0);true") {
  for (const width of [1440, 1024]) {
    await page.cdp("Emulation.setDeviceMetricsOverride", { width, height: 980, deviceScaleFactor: 1, mobile: false });
    await page.evaluate(expression);
    await screenshot(page.cdp, `${stem}-${width}.png`);
    assert.equal(await page.evaluate("document.documentElement.scrollWidth<=innerWidth"), true, `${stem} must fit ${width}px desktop`);
  }
}
async function newDraft(page, name = "Fall Production Challenge") {
  await page.evaluate(clickText("New competition")); await page.wait("Boolean(document.querySelector('form'))");
  if (name) await page.evaluate(inputValue('input[maxlength="100"]', name));
}
async function chooseCalls(page, basis = "UNIT") {
  await page.evaluate(clickText("Choose metrics"));
  await page.evaluate(clickText("Add Calls"));
  await page.evaluate(selectValue('select[aria-label="Calls award basis"]', basis));
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "2"));
}
async function saveDraft(page) { await page.evaluate(clickText("Save draft")); await page.wait("document.body.innerText.includes('Saved')&&[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Activate'&&!b.disabled)"); }
async function openCurrent(page) { await page.evaluate(clickText("Open current competition")); await page.wait("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Edit competition')"); }
async function points(page, rep = "Sam Carter") { await page.evaluate(clickSelector(`button[aria-label="View points for ${rep}"]`)); await page.wait(`Boolean(document.querySelector('dialog[open][aria-label="Points for ${rep}"]'))&&!document.querySelector('dialog[open]').innerText.includes('Loading points.')`); }

test("Synthetic competition fixture rejects unknown routes, methods, query names and mutation actions", async () => {
  for (const [url, init] of [["/api/typo", {}], ["/api/competitions/results?repId=sam", {}], ["/api/competitions/results", { method: "POST", body: JSON.stringify({ action: "DELETE_DRAFT", commandId: "wrong" }) }], ["/api/competitions?typo=active", {}], ["/api/competitions/leaderboard?view=wrong", {}], ["/api/competition-templates", { method: "PUT" }], ["/api/competitions?typo=active", { method: "POST", body: JSON.stringify({ action: "FINALIZE", commandId: "wrong" }) }], ["/api/competitions", { method: "POST", body: JSON.stringify({ action: "TYPO_FINALIZE", commandId: "wrong" }) }], ["/api/competition-templates", { method: "POST", body: JSON.stringify({ action: "ACTIVATE", commandId: "wrong" }) }]]) {
    const sandbox = { window: {}, location: { origin: "http://synthetic.local" }, URL, Response, structuredClone };
    vm.runInNewContext(`(${installCompetitionFixture.toString()})('normal')`, sandbox);
    await assert.rejects(sandbox.window.fetch(url, init), /Unexpected synthetic competition request/);
    assert.equal(sandbox.window.__competitionQA.unexpectedRequests.length, 1);
    assert.equal(sandbox.window.__competitionQA.applied, 0);
    assert.equal(sandbox.window.__competitionQA.templateApplied, 0);
  }
});

test("Synthetic populated and precision score disclosures reconcile quantities, contributions, bonuses and total points", async () => {
  const add = (a, b) => ({ numerator: BigInt(a.numerator) * BigInt(b.denominator) + BigInt(b.numerator) * BigInt(a.denominator), denominator: BigInt(a.denominator) * BigInt(b.denominator) });
  const same = (a, b) => BigInt(a.numerator) * BigInt(b.denominator) === BigInt(b.numerator) * BigInt(a.denominator);
  for (const scenario of ["normal", "precision"]) {
    const sandbox = { window: {}, location: { origin: "http://synthetic.local" }, URL, Response, structuredClone };
    vm.runInNewContext(`(${installCompetitionFixture.toString()})(${JSON.stringify(scenario)})`, sandbox);
    for (const repId of ["sam", "courtney", "alex", "drew", "lee"]) {
      const { snapshot } = await (await sandbox.window.fetch(`/api/competitions/leaderboard?view=current&repId=${repId}`)).json();
      const score = snapshot.current.breakdown;
      let total = { numerator: 0n, denominator: 1n };
      for (const day of score.days) {
        const sum = day.contributions.reduce((value, item) => add(value, item.contribution), day.bonus);
        assert.equal(same(sum, day.total), true, `${scenario}/${repId}: each day reconciles`); total = add(total, day.total);
      }
      assert.equal(same(total, score.total), true, `${scenario}/${repId}: period reconciles`);
      for (const rule of snapshot.current.definition.metrics.filter(rule => rule.enabled)) assert.equal(score.days.flatMap(day => day.contributions).filter(item => item.metricRuleId === rule.id).reduce((sum, item) => sum + item.quantity, 0), score.metricTotals[rule.id] || 0, `${scenario}/${repId}/${rule.id}: quantities reconcile`);
    }
  }
});

test("Setup workspace keeps current status, compact queues and New competition under the existing navigation", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t);
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('[role=tab]')].map(e=>e.textContent.trim())"), ["Setup", "Leaderboard", "Templates", "Results"]);
  assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Current competition\"]').textContent.includes('October Team Sprint')"), true);
  assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Draft competitions\"]').textContent.includes('Retained custom dates')"), true);
  assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Scheduled competitions\"]').textContent.includes('November Sprint')"), true);
  assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Needs attention\"]').textContent.includes('Completed October Sprint')"), true);
  assert.equal(await page.evaluate("Boolean(document.querySelector('select[aria-label=Competition]'))"), false);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='New competition'&&!b.disabled)"), true);
  await desktopEvidence(page, "setup-overview");
  await desktopEvidence(page, "setup-queues", "document.querySelector('[aria-label=\"Draft competitions\"]').scrollIntoView({block:'center'});true");
  const resultReadStart = await page.evaluate("window.__competitionQA.requests.length");
  await page.evaluate(tab("Results")); await page.wait("document.querySelectorAll('[aria-label=\"Competition results\"] .competition__record-list li').length===6&&!document.querySelector('[aria-label=\"Competition results\"][aria-busy=true]')");
  assert.equal(await page.evaluate("Boolean(document.querySelector('.competition__board'))"), false);
  assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Competition results\"] button[aria-label=\"View results for September Team Sprint\"]:not(:disabled)'))"), true);
  assert.deepEqual(await page.evaluate(`window.__competitionQA.requests.slice(${resultReadStart}).filter(item=>item.method==='GET').map(item=>item.url)`), ["/api/competitions/results"]);
});

test("Fresh creation uses the Chicago week, four compact scoring columns and exact advanced settings before direct activation", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page);
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-10-26", "2026-11-01"]);
  await page.evaluate(inputValue('input[type="date"]:not([min])', "2026-11-02")); await page.evaluate(inputValue('input[type="date"][min]', "2026-11-08"));
  assert.equal(await page.evaluate("[...document.querySelectorAll('input[type=checkbox]')].filter(e=>e.checked&&['Sam Carter','Courtney Miller','Alex Rivera','Drew Jones','Lee Morgan'].some(name=>e.closest('label')?.textContent.includes(name))).length"), 5);
  await chooseCalls(page, "DAILY_GOAL_PROGRESS");
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "050.00"));
  assert.deepEqual(await page.evaluate("[...document.querySelector('select[aria-label=\"Calls award basis\"]').closest('table').tHead.rows[0].cells].map(e=>e.textContent.trim())"), ["Metric", "Award basis", "Points", "Show on board"]);
  await page.evaluate(clickText("Advanced adjustments"));
  await page.evaluate(inputValue('input[aria-label="Calls multiplier"]', "01.25")); await page.evaluate(inputValue('input[aria-label="Calls factor"]', "02"));
  await desktopEvidence(page, "setup-advanced", "document.querySelector('input[aria-label=\"Calls factor\"]').scrollIntoView({block:'center'});true");
  await page.evaluate(clickText("Add custom count")); await page.evaluate(inputValue('input[maxlength="80"]', "Contacts")); await page.evaluate(textAreaValue("A two-way conversation with a household.")); await page.evaluate(inputValue('input[aria-label="Contacts points"]', "3"));
  await desktopEvidence(page, "setup-create"); await saveDraft(page);
  const saved = (await page.evaluate(commandList("SAVE_DRAFT")))[0];
  assert.deepEqual(saved.definition.participantRepIds, ["sam", "courtney", "alex", "drew", "lee"]);
  assert.deepEqual(["points", "multiplier", "factor"].map(key => saved.definition.metrics.find(r => r.metricId === "CALLS")[key]), ["050.00", "01.25", "02"]);
  assert.equal(saved.definition.metrics.find(r => r.kind === "CUSTOM").definition, "A two-way conversation with a household.");
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(clickText("Activate")); assert.equal((await page.evaluate(commandList("ACTIVATE"))).length, 0);
  await page.evaluate("window.__competitionQA.confirm=true;true"); await page.evaluate(clickText("Activate")); await page.wait("!document.querySelector('form')");
  const activated = (await page.evaluate(commandList("ACTIVATE")))[0]; assert.equal(activated.contestId, "saved-1"); assert.equal(activated.expectedVersion, 1);
});

test("Dirty tab departure runs before unmount and retained new and saved drafts keep dates across a new week", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "Retained unsaved draft");
  await page.evaluate(inputValue('input[type="date"]:not([min])', "2026-12-03")); await page.evaluate(inputValue('input[type="date"][min]', "2026-12-06"));
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(tab("Templates"));
  assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Retained unsaved draft");
  await page.evaluate("window.__competitionQA.confirm=true;window.__competitionQA.today='2026-11-03';window.__competitionQA.currentWeek={startDate:'2026-11-02',endDate:'2026-11-08'};true");
  await page.evaluate(tab("Templates")); await page.wait("document.body.innerText.includes('Create template')");
  await page.evaluate(tab("Setup")); await page.wait("Boolean(document.querySelector('form'))");
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-12-03", "2026-12-06"]);
  await page.evaluate(clickText("All competitions")); await page.wait("Boolean(document.querySelector('[aria-label=\"Draft competitions\"]'))");
  await page.evaluate(clickRow("Retained custom dates", "Open draft")); await page.wait("Boolean(document.querySelector('form'))");
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-12-02", "2026-12-05"]);
});

test("Unknown draft and activation acknowledgements fence tabs and replay the original commands", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "Original request recovery"); await chooseCalls(page);
  await page.evaluate(inputValue('input[type="date"]:not([min])', "2026-11-02")); await page.evaluate(inputValue('input[type="date"][min]', "2026-11-08"));
  await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Save draft")); await page.wait("document.body.innerText.includes('Check original request')");
  await page.evaluate(tab("Templates")); assert.equal(await page.evaluate("Boolean(document.querySelector('form'))"), true);
  await page.evaluate(clickText("Check original request")); await page.wait("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Activate'&&!b.disabled)");
  const saves = await page.evaluate(commandList("SAVE_DRAFT")); assert.equal(saves.length, 2); assert.deepEqual(saves[0], saves[1]);
  await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Activate")); await page.wait("document.body.innerText.includes('Check original request')");
  await page.evaluate(clickText("Check original request")); await page.wait("!document.querySelector('form')");
  const activations = await page.evaluate(commandList("ACTIVATE")); assert.equal(activations.length, 2); assert.deepEqual(activations[0], activations[1]); assert.equal(await page.evaluate("window.__competitionQA.applied"), 2);
});

test("Activation errors stay visible beside the action footer and preserve the saved configuration", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const width of [1440, 1024]) {
    const page = await launch("setup", t); await page.cdp("Emulation.setDeviceMetricsOverride", { width, height: 980, deviceScaleFactor: 1, mobile: false });
    await newDraft(page, "Overlapping competition"); await chooseCalls(page); await saveDraft(page);
    await page.evaluate("document.querySelector('.competition__form-footer').scrollIntoView({block:'center'});window.__competitionQA.forceOverlap=true;true");
    await page.evaluate(clickText("Activate")); await page.wait("document.body.innerText.includes('These dates overlap an activated competition.')");
    const geometry = await page.evaluate("(()=>{const a=document.querySelector('[role=alert]').getBoundingClientRect(),f=document.querySelector('.competition__form-footer').getBoundingClientRect();return {top:a.top,bottom:a.bottom,footer:f.bottom,height:innerHeight,focused:document.activeElement?.getAttribute('aria-label')}})()");
    await screenshot(page.cdp, `setup-overlap-${width}.png`);
    // Device-pixel rounding can leave the footer border a fraction of a CSS pixel beyond the viewport.
    assert.ok(geometry.top >= 0 && geometry.bottom <= geometry.height + 1 && geometry.footer <= geometry.height + 1, JSON.stringify(geometry)); assert.equal(geometry.focused, "Competition request status");
    assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Overlapping competition");
    await page.evaluate("window.__competitionQA.forceOverlap=false;window.__competitionQA.forceGoals=true;true"); await page.evaluate(clickText("Activate")); await page.wait("document.body.innerText.includes('Positive goals are required.')");
    assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
  }
});

test("Current uses only the Active endpoint with exact ties and honest no-active, failure, zero and empty states", browserOptions, async t => {
  if (!browserReady(t)) return;
  const page = await launch("leaderboard", t, "precision");
  assert.equal(await page.evaluate("Boolean(document.querySelector('select[aria-label=Competition]'))"), false);
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('.competition__board tbody tr')].map(r=>r.cells[0].textContent)"), ["1", "1", "3", "4", "5"]);
  assert.equal(await page.evaluate("document.querySelector('.competition__board').innerText.includes('1/3')&&document.querySelector('.competition__board').innerText.includes('333333/1000000')"), true);
  assert.equal(await page.evaluate("[...document.querySelectorAll('.competition__board th')].some(e=>e.textContent==='Talk minutes')"), false);
  assert.equal(await page.evaluate("window.__competitionQA.requests.every(r=>r.url==='/api/competitions/leaderboard?view=current')"), true);
  await desktopEvidence(page, "leaderboard-current");
  await page.dispose();
  for (const scenario of ["noActive", "upcomingOnly", "awaitingOnly", "finalizedOnly", "cancelledOnly", "offline", "invalid", "zero", "empty", "emptySingleDay", "noEntrants"]) {
    const state = await launch("leaderboard", t, scenario), body = await state.evaluate("document.body.innerText");
    if (["noActive", "upcomingOnly", "awaitingOnly", "finalizedOnly", "cancelledOnly"].includes(scenario)) { assert.match(body, /No active competition/i); assert.equal(await state.evaluate("Boolean(document.querySelector('.competition__board'))"), false); }
    if (scenario === "offline") assert.match(body, /Synthetic read unavailable/);
    if (scenario === "invalid") { assert.match(body, /not computable/i); assert.equal(await state.evaluate("Boolean(document.querySelector('.competition__board'))"), false); }
    if (scenario === "zero") { assert.equal(await state.evaluate("document.querySelectorAll('.competition__board tbody tr').length"), 5); assert.doesNotMatch(body, /No saved Activity/); }
    if (scenario === "empty") assert.match(body, /No saved Activity for Oct 26, 2026 to Nov 1, 2026\. Points are 0\./);
    if (scenario === "emptySingleDay") { assert.match(body, /No saved Activity for Oct 30, 2026\. Points are 0\./); await desktopEvidence(state, "leaderboard-empty"); }
    if (scenario === "noEntrants") assert.match(body, /no eligible|no participants/i);
    await state.dispose();
  }
});

test("Last week shows each complete finalized result separately with truthful activated pending status", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("leaderboard", t); await page.evaluate(tab("Last week")); await page.wait("document.body.innerText.includes('Cross-week result')");
  const body = await page.evaluate("document.body.innerText");
  for (const name of ["Monday result", "Sunday result", "Cross-week result", "Completed October Sprint"]) assert.ok(body.includes(name), name);
  for (const name of ["Outside before", "Outside after", "Cancelled last week", "Never activated last week", "September Team Sprint"]) assert.equal(body.includes(name), false, name);
  assert.match(body, /Oct 19, 2026 to Oct 25, 2026/); assert.match(body, /Oct 10, 2026 to Oct 23, 2026/); assert.match(body, /awaiting finalization|not yet finalized/i);
  assert.equal(await page.evaluate("document.querySelectorAll('.competition__board').length"), 3);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Finalize results')"), false);
  await desktopEvidence(page, "leaderboard-last-week");
  await desktopEvidence(page, "leaderboard-last-week-cross-period", "document.querySelector('[aria-label=\"Results: Cross-week result\"]').scrollIntoView({block:'center'});true");
  const empty = await launch("leaderboard", t, "noLastWeek"); await empty.evaluate(tab("Last week")); await empty.wait("document.body.innerText.includes('No competitions ended last week')");
  assert.match(await empty.evaluate("document.body.innerText"), /no finalized|no competitions|no results/i);
  await page.evaluate("window.__competitionQA.failRead=true;true"); await page.evaluate(clickText("Refresh")); await page.wait("document.body.innerText.includes('Synthetic read unavailable')"); assert.equal(await page.evaluate("document.body.innerText.includes('Previously loaded scores may be stale')"), true);
});

test("Delayed Current and Last week responses cannot replace the currently selected view", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("leaderboard", t);
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 980, deviceScaleFactor: 1, mobile: false });
  await page.evaluate("window.__competitionQA.holdLeaderboardView='current';true"); await page.evaluate(clickText("Refresh")); await page.wait("typeof window.__competitionQA.finishLeaderboardRead==='function'");
  await page.evaluate(tab("Last week")); await page.wait("document.body.innerText.includes('Cross-week result')");
  await page.evaluate("window.__competitionQA.finishLeaderboardRead();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
  assert.equal(await page.evaluate("document.body.innerText.includes('Cross-week result')"), true); assert.equal(await page.evaluate("document.querySelector('[role=tab][aria-selected=true]')?.textContent==='Setup'"), false);
  await page.evaluate("window.__competitionQA.holdLeaderboardView='last-week';true"); await page.evaluate(clickText("Refresh")); await page.wait("window.__competitionQA.holdLeaderboardView==='last-week'&&typeof window.__competitionQA.finishLeaderboardRead==='function'");
  await page.evaluate(tab("Current")); await page.wait("document.body.innerText.includes('October Team Sprint')&&document.querySelectorAll('.competition__board').length===1");
  await page.evaluate("window.__competitionQA.finishLeaderboardRead();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))"); assert.equal(await page.evaluate("document.body.innerText.includes('Cross-week result')"), false);
});

test("Points disclosure is explicit, traps focus, closes with Escape and returns focus without board reflow", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("leaderboard", t);
  await desktopEvidence(page, "leaderboard-current-populated");
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 980, deviceScaleFactor: 1, mobile: false });
  assert.equal(await page.evaluate("Boolean(document.querySelector('dialog[open]'))"), false);
  const before = await page.evaluate("document.querySelector('.competition__board').getBoundingClientRect().width");
  await points(page); assert.equal(await page.evaluate("document.querySelector('dialog[open]').contains(document.activeElement)"), true);
  assert.equal(await page.evaluate("document.querySelector('dialog[open]').innerText.includes('Calls')&&document.querySelector('dialog[open]').innerText.includes('250')"), true);
  await desktopEvidence(page, "leaderboard-points");
  await page.evaluate("(()=>{const controls=[...document.querySelector('dialog[open]').querySelectorAll('button,a,input,select,textarea,summary,[tabindex]')].filter(e=>!e.disabled&&e.tabIndex>=0&&e.getClientRects().length);controls.at(-1).focus();return true})()");
  await page.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 }); await page.cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await screenshot(page.cdp, "leaderboard-points-keyboard.png");
  assert.equal(await page.evaluate("document.querySelector('dialog[open]').contains(document.activeElement)"), true);
  await page.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await page.cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }); await page.wait("!document.querySelector('dialog[open]')");
  assert.equal(await page.evaluate("document.activeElement?.getAttribute('aria-label')"), "View points for Sam Carter");
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 980, deviceScaleFactor: 1, mobile: false }); assert.equal(await page.evaluate("document.querySelector('.competition__board').getBoundingClientRect().width"), before);
  await page.evaluate("window.__competitionQA.holdDetailRep='sam';true"); await page.evaluate(clickSelector('button[aria-label="View points for Sam Carter"]')); await page.wait("typeof window.__competitionQA.finishLeaderboardRead==='function'");
  await page.evaluate(clickText("Close points")); await page.evaluate(tab("Last week")); await page.wait("document.body.innerText.includes('Cross-week result')"); await page.evaluate("window.__competitionQA.finishLeaderboardRead();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
  assert.equal(await page.evaluate("Boolean(document.querySelector('dialog[open]'))"), false);
});

test("Rep and Admin plus Rep boundaries preserve only authorized points disclosure and management tabs", browserOptions, async t => {
  if (!browserReady(t)) return; const denied = await launch("setup", t, "rep"); assert.match(await denied.evaluate("document.body.innerText"), /Admin access is required/); assert.equal(await denied.evaluate("window.__competitionQA.requests.length"), 0);
  const rep = await launch("leaderboard", t, "rep");
  assert.equal(await rep.evaluate("[...document.querySelectorAll('[role=tab]')].some(e=>['Setup','Templates'].includes(e.textContent.trim()))"), false);
  assert.equal(await rep.evaluate("document.querySelectorAll('button[aria-label^=\"View points for\"]').length"), 1); await points(rep);
  assert.equal(await rep.evaluate("document.querySelectorAll('.competition__own-row').length"), 1);
  const admin = await launch("leaderboard", t, "adminRep"); assert.equal(await admin.evaluate("document.querySelectorAll('.competition__own-row').length"), 1); assert.equal(await admin.evaluate("document.querySelectorAll('button[aria-label^=\"View points for\"]').length"), 5);
  assert.deepEqual(await admin.evaluate("[...document.querySelectorAll('.competition__workspace-tabs [role=tab]')].map(e=>e.textContent.trim())"), ["Leaderboard", "Results"]);
  const management = await launch("setup", t, "adminRep"); await management.evaluate(tab("Templates")); await management.wait("document.body.innerText.includes('Create template')");
  const inactive = await launch("leaderboard", t, "retainedInactive"); assert.equal(await inactive.evaluate("document.querySelector('.competition__board').innerText.includes('Lee Morgan')"), true); assert.equal(await inactive.evaluate("Boolean(document.querySelector('button[aria-label=\"View points for Lee Morgan\"]'))"), false);
});

test("Template use copies settings independently with a fresh week, all eligible Reps and new custom identities once per use", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t); await desktopEvidence(page, "templates-overview");
  const original = await page.evaluate("window.__competitionQA.inspect()");
  await page.evaluate(clickRow("Team scoring preset", "Use template")); await page.wait("Boolean(document.querySelector('form'))&&Boolean(document.querySelector('input[maxlength=\"100\"]'))");
  assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "");
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-10-26", "2026-11-01"]);
  assert.equal(await page.evaluate("window.__competitionQA.requests.some(r=>r.url==='/api/competition-templates?templateId=team-template&expectedVersion=3')"), true);
  await page.evaluate(inputValue('input[maxlength="100"]', "First independent copy"));
  const retainedCustomId = await page.evaluate("document.querySelector('input[maxlength=\"80\"]').closest('[data-metric-id]').dataset.metricId");
  await page.evaluate(tab("Templates")); await page.wait("document.body.innerText.includes('Create template')"); await page.evaluate(tab("Setup")); await page.wait("Boolean(document.querySelector('input[maxlength=\"80\"]'))");
  assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"80\"]').closest('[data-metric-id]').dataset.metricId"), retainedCustomId);
  await saveDraft(page);
  const first = (await page.evaluate(commandList("SAVE_DRAFT")))[0];
  assert.deepEqual(first.definition.participantRepIds, ["sam", "courtney", "alex", "drew", "lee"]);
  const firstCustom = first.definition.metrics.find(r => r.kind === "CUSTOM"); assert.notEqual(firstCustom.id, "appointments"); assert.equal(firstCustom.name, "Appointments set");
  const disabled = first.definition.metrics.find(r => r.metricId === "FINANCIAL_SERVICES_REFERRALS"); assert.deepEqual([disabled.enabled, disabled.showOnBoard, disabled.points, disabled.multiplier, disabled.factor], [false, true, "007.50", "1.25", "2"]);
  for (const key of ["goals", "board", "result", "counts", "baseline", "contestId", "state", "actor"]) assert.equal(key in first.definition, false, key);
  await page.evaluate(tab("Templates")); await page.wait("document.body.innerText.includes('Use template')");
  await page.evaluate("window.__competitionQA.today='2026-11-03';window.__competitionQA.currentWeek={startDate:'2026-11-02',endDate:'2026-11-08'};window.__competitionQA.inactiveRepIds=['lee'];true");
  await page.evaluate(clickRow("Team scoring preset", "Use template")); await page.wait("Boolean(document.querySelector('input[maxlength=\"100\"]'))");
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-11-02", "2026-11-08"]);
  assert.equal(await page.evaluate("[...document.querySelectorAll('.competition__participants input')].filter(e=>e.checked).length"), 4);
  await page.evaluate("[...document.querySelectorAll('.competition__participants label')].find(e=>e.textContent.includes('Courtney Miller')).querySelector('input').click();true");
  await page.evaluate(inputValue('input[maxlength="100"]', "Second independent copy")); await saveDraft(page);
  const second = (await page.evaluate(commandList("SAVE_DRAFT")))[1]; assert.notEqual(second.definition.metrics.find(r => r.kind === "CUSTOM").id, firstCustom.id); assert.deepEqual(second.definition.participantRepIds, ["sam", "alex", "drew"]);
  await page.evaluate(tab("Templates")); await page.wait("document.body.innerText.includes('Use template')");
  const copiedBeforeDelete = await page.evaluate("window.__competitionQA.inspect().definitions");
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(clickRow("Team scoring preset", "Delete template")); assert.equal((await page.evaluate(commandList("DELETE_TEMPLATE"))).length, 0);
  await page.evaluate("window.__competitionQA.confirm=true;true"); await page.evaluate(clickRow("Team scoring preset", "Delete template")); await page.wait("!document.body.innerText.includes('Team scoring preset')");
  assert.equal(await page.evaluate("window.__competitionQA.confirmations.at(-1).includes('Team scoring preset')"), true);
  assert.deepEqual(await page.evaluate("window.__competitionQA.inspect().definitions"), copiedBeforeDelete);
  assert.deepEqual((await page.evaluate("window.__competitionQA.inspect()")).facts, original.facts);
  assert.deepEqual((await page.evaluate(commandList("DELETE_TEMPLATE")))[0].expectedVersion, 3);
});

test("Template create and edit retain disabled decimal settings and guard unsaved tab departure", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t);
  await page.evaluate(clickText("Create template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  assert.equal(await page.evaluate("document.querySelectorAll('input[type=date]').length"), 0);
  await page.evaluate(inputValue('input[maxlength="100"]', "Custom configured preset")); await chooseCalls(page, "DAILY_GOAL_PROGRESS");
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "007.50")); await page.evaluate(clickText("Advanced adjustments")); await page.evaluate(inputValue('input[aria-label="Calls multiplier"]', "1.25")); await page.evaluate(inputValue('input[aria-label="Calls factor"]', "2"));
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(tab("Setup")); assert.equal(await page.evaluate("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))"), true);
  await desktopEvidence(page, "template-editor", "document.querySelector('input[aria-label=\"Calls factor\"]').scrollIntoView({block:'center'});true");
  await page.evaluate(clickText("Save template")); await page.wait("!document.querySelector('form')&&document.body.innerText.includes('Custom configured preset')");
  const created = (await page.evaluate(commandList("SAVE_TEMPLATE")))[0]; assert.equal(created.expectedVersion, null); assert.deepEqual(Object.keys(created.settings).sort(), ["metrics", "pyramidBonusEnabled"]);
  await page.evaluate(clickRow("Custom configured preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "007.50");
  await page.evaluate(selectValue('select[aria-label="Calls award basis"]', "OFF")); await page.evaluate(clickText("Save template")); await page.wait("!document.querySelector('form')");
  const saved = (await page.evaluate(commandList("SAVE_TEMPLATE")))[1]; assert.equal(saved.expectedVersion, 1); const calls = saved.settings.metrics.find(r => r.metricId === "CALLS"); assert.deepEqual([calls.enabled, calls.points, calls.multiplier, calls.factor], [false, "007.50", "1.25", "2"]);
});

test("Template metric removal is repeatable, preserves unrelated configuration and returns keyboard focus to Choose metrics", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t);
  await page.evaluate(clickText("Create template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  await page.evaluate(inputValue('input[maxlength="100"]', "Removable metric preset")); await chooseCalls(page, "DAILY_GOAL_PROGRESS");
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "007.50"));
  await page.evaluate(clickText("Advanced adjustments")); await page.evaluate(inputValue('input[aria-label="Calls multiplier"]', "01.25")); await page.evaluate(inputValue('input[aria-label="Calls factor"]', "02"));
  await page.evaluate(clickSelector('input[aria-label="Show Calls on board"]'));
  await page.evaluate("document.querySelector('.competition__metric-chooser').open=true;true"); await page.evaluate(clickText("Add Quotes"));
  await page.evaluate(inputValue('input[aria-label="Quotes points"]', "08.50"));
  await page.evaluate(clickText("Add custom count")); await page.evaluate(inputValue('input[maxlength="80"]', "Contacts"));
  await page.evaluate(textAreaValue("A two-way conversation.")); await page.evaluate(inputValue('input[aria-label="Contacts points"]', "3.125"));
  const contactsId = await page.evaluate("document.querySelector('input[aria-label=\"Contacts name\"]').closest('[data-metric-id]').dataset.metricId");
  await page.evaluate(clickText("Add custom count"));
  await page.evaluate(inputValue('input[aria-label="Custom count name"]', "Appointments"));
  await page.evaluate("(()=>{const input=document.querySelector('textarea[aria-label=\"Appointments definition\"]');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(input,'An agreed appointment.');input.dispatchEvent(new Event('input',{bubbles:true}));return true})()");
  await page.evaluate(inputValue('input[aria-label="Appointments points"]', "15"));
  const appointmentsId = await page.evaluate("document.querySelector('input[aria-label=\"Appointments name\"]').closest('[data-metric-id]').dataset.metricId");
  for (let attempt = 0; attempt < 3; attempt++) {
    await page.evaluate(clickSelector('button[aria-label="Remove Calls metric"]'));
    assert.equal(await page.evaluate("Boolean(document.querySelector('select[aria-label=\"Calls award basis\"]'))"), false);
    assert.equal(await page.evaluate("document.activeElement===document.querySelector('.competition__metric-chooser summary')"), true);
    await page.evaluate("document.querySelector('.competition__metric-chooser').open=true;true"); await page.evaluate(clickText("Add Calls"));
    assert.deepEqual(await page.evaluate("['points','multiplier','factor'].map(field=>document.querySelector('input[aria-label=\"Calls '+field+'\"]').value)"), ["007.50", "01.25", "02"]);
    assert.equal(await page.evaluate("document.querySelectorAll('[data-metric-id=CALLS]').length"), 1);
    assert.equal(await page.evaluate("document.activeElement===document.querySelector('select[aria-label=\"Calls award basis\"]')"), true);
  }
  await page.evaluate(clickSelector('button[aria-label="Remove Quotes metric"]'));
  await page.evaluate(clickSelector('button[aria-label="Remove Contacts metric"]'));
  assert.equal(await page.evaluate("Boolean(document.querySelector('input[aria-label=\"Contacts name\"]'))"), false);
  assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Appointments name\"]').closest('[data-metric-id]').dataset.metricId"), appointmentsId);
  assert.equal(await page.evaluate("document.activeElement===document.querySelector('.competition__metric-chooser summary')"), true);
  await desktopEvidence(page, "template-metrics-removal", "document.querySelector('.competition__metric-editor').scrollIntoView({block:'start'});true");
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(tab("Leaderboard"));
  assert.equal(await page.evaluate("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))"), true);
  await page.evaluate(clickText("Save template")); await page.wait("!document.querySelector('form')&&document.body.innerText.includes('Removable metric preset')");
  const saved = (await page.evaluate(commandList("SAVE_TEMPLATE")))[0];
  const calls = saved.settings.metrics.find(rule => rule.metricId === "CALLS"), quotes = saved.settings.metrics.find(rule => rule.metricId === "POLICY_QUOTES");
  assert.deepEqual([calls.enabled, calls.showOnBoard, calls.points, calls.multiplier, calls.factor], [true, false, "007.50", "01.25", "02"]);
  assert.deepEqual([quotes.enabled, quotes.showOnBoard, quotes.points], [false, false, "08.50"]);
  assert.equal(saved.settings.metrics.some(rule => rule.id === contactsId), false);
  assert.deepEqual(saved.settings.metrics.find(rule => rule.id === appointmentsId), { id: appointmentsId, kind: "CUSTOM", name: "Appointments", definition: "An agreed appointment.", mode: "UNIT", points: "15", multiplier: "1", factor: "1", enabled: true, showOnBoard: true });
});

test("Removing a template metric during an edit leaves existing custom identities and cancellation recovery intact", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t);
  const original = await page.evaluate("window.__competitionQA.inspect().templates.find(template=>template.id==='team-template').settings");
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  await page.evaluate(clickSelector('button[aria-label="Remove Talk minutes metric"]'));
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(clickText("Cancel"));
  assert.equal(await page.evaluate("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))"), true);
  await page.evaluate("window.__competitionQA.confirm=true;true"); await page.evaluate(clickText("Cancel")); await page.wait("!document.querySelector('form')");
  assert.equal((await page.evaluate(commandList("SAVE_TEMPLATE"))).length, 0);
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  assert.equal(await page.evaluate("Boolean(document.querySelector('select[aria-label=\"Talk minutes award basis\"]'))"), false);
  await page.evaluate(clickText("Save template")); await page.wait("!document.querySelector('form')");
  const saved = (await page.evaluate(commandList("SAVE_TEMPLATE")))[0];
  for (const rule of original.metrics.filter(rule => rule.metricId !== "TALK_TIME_MINUTES")) assert.deepEqual(saved.settings.metrics.find(item => item.id === rule.id), rule);
  const talk = original.metrics.find(rule => rule.metricId === "TALK_TIME_MINUTES");
  assert.deepEqual(saved.settings.metrics.find(rule => rule.id === talk.id), { ...talk, enabled: false, showOnBoard: false });
  assert.equal(saved.expectedVersion, 3);
});

test("Leaderboard and Results entry hosts keep only team tabs while Admin management remains in Setup", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const role of ["normal", "adminRep", "rep"]) {
    const page = await launch("leaderboard", t, role);
    assert.deepEqual(await page.evaluate("[...document.querySelectorAll('.competition__workspace-tabs [role=tab]')].map(e=>e.textContent.trim())"), ["Leaderboard", "Results"]);
    await page.evaluate("document.querySelector('.competition__workspace-tabs [role=tab]').focus();true");
    await page.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "End", code: "End", windowsVirtualKeyCode: 35 });
    await page.cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "End", code: "End", windowsVirtualKeyCode: 35 });
    await page.wait("document.querySelector('#competition-tab-results')?.getAttribute('aria-selected')==='true'");
    assert.equal(await page.evaluate("document.activeElement?.id"), "competition-tab-results");
    await page.evaluate("window.__competitionQA.navigate('/competition-results?contestId=finished');true");
    await page.wait("Boolean(document.querySelector('[aria-label=\"Results: September Team Sprint\"]'))");
    assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Save rules as template')"), false);
    assert.equal(await page.evaluate("Boolean(document.querySelector('form'))"), false);
    await desktopEvidence(page, `results-team-tabs-${role}`);
    if (role !== "rep") {
      await page.evaluate("window.__competitionQA.navigate('/leaderboard');true"); await page.wait("Boolean(document.querySelector('.competition__board'))");
      await page.evaluate(tab("Last week")); await page.wait("Boolean(document.querySelector('[aria-label=\"Results awaiting finalization\"]'))");
      assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Results awaiting finalization\"] a')?.getAttribute('href')"), "/competition-setup?contestId=ended");
      await page.evaluate(clickSelector('[aria-label="Results awaiting finalization"] a'));
      await page.wait("Boolean(document.querySelector('#competition-tab-setup'))");
      assert.deepEqual(await page.evaluate("[...document.querySelectorAll('.competition__workspace-tabs [role=tab]')].map(e=>e.textContent.trim())"), ["Setup", "Leaderboard", "Templates", "Results"]);
    }
    await page.dispose();
  }
});

test("Removing unfinished native decimals uses the current template's valid settings across reset and remount", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t);
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  // A saved form unmounts before its list refresh finishes. Exercise that gap;
  // the next action must wait for the refreshed, enabled control rather than click a disabled old row.
  await page.evaluate("(()=>{const original=window.fetch;window.fetch=async(...args)=>{const response=await original(...args);const url=new URL(String(args[0]),location.origin);if((args[1]?.method||'GET')==='GET'&&url.pathname==='/api/competition-templates'&&!url.search)await new Promise(resolve=>setTimeout(resolve,300));return response};return true})()");
  const savedListReady = "!document.querySelector('form')&&document.body.innerText.includes('Template saved.')";
  const editReady = "[...document.querySelectorAll('.competition__record-list li')].some(row=>row.querySelector('strong')?.textContent==='Team scoring preset'&&[...row.querySelectorAll('button')].some(button=>button.textContent.trim()==='Edit template'&&!button.disabled))";
  const createReady = "[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Create template'&&!button.disabled)";
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "000.00"));
  await page.evaluate(clickText("Advanced adjustments")); await page.evaluate(inputValue('input[aria-label="Calls multiplier"]', "01.25")); await page.evaluate(inputValue('input[aria-label="Calls factor"]', "02"));
  await page.evaluate(clickText("Save template")); await page.wait(`${savedListReady}&&${editReady}`);
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  assert.equal(await page.evaluate("window.__competitionQA.requests.filter(request=>request.url.startsWith('/api/competition-templates?templateId=team-template&')).at(-1).url"), "/api/competition-templates?templateId=team-template&expectedVersion=4");
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "999")); await page.evaluate(clickText("Discard changes"));
  assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "000.00");
  await page.evaluate(inputValue('input[aria-label="Calls points"]', ""));
  await page.evaluate(clickText("Advanced adjustments")); await page.evaluate(inputValue('input[aria-label="Calls multiplier"]', "."));
  await page.evaluate(clickText("Cancel")); await page.wait("!document.querySelector('form')");
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "");
  await page.evaluate(clickSelector('button[aria-label="Remove Calls metric"]'));
  assert.equal(await page.evaluate("Boolean(document.querySelector('select[aria-label=\"Calls award basis\"]'))"), false);
  await page.evaluate(clickText("Save template")); await page.wait(`${savedListReady}&&${createReady}`);
  const saved = (await page.evaluate(commandList("SAVE_TEMPLATE")))[1], calls = saved.settings.metrics.find(rule => rule.metricId === "CALLS");
  assert.deepEqual([calls.enabled, calls.showOnBoard, calls.points, calls.multiplier, calls.factor], [false, false, "000.00", "01.25", "02"]);
  await page.evaluate(clickText("Create template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  await page.evaluate(inputValue('input[maxlength="100"]', "Different template context")); await chooseCalls(page);
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "09.50")); await page.evaluate(inputValue('input[aria-label="Calls points"]', ""));
  await page.evaluate(clickSelector('button[aria-label="Remove Calls metric"]'));
  await page.evaluate("document.querySelector('.competition__metric-chooser').open=true;true"); await page.evaluate(clickText("Add Calls"));
  assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "09.50");
  await page.evaluate(clickText("Save template")); await page.wait(`${savedListReady}&&${createReady}`);
  const other = (await page.evaluate(commandList("SAVE_TEMPLATE")))[2].settings.metrics.find(rule => rule.metricId === "CALLS");
  assert.deepEqual([other.points, other.multiplier, other.factor], ["09.50", "1", "1"]);
});

test("A newly added native metric with unfinished input remains removable after remounting a subset template", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t, "nativeSubset");
  const original = await page.evaluate("window.__competitionQA.inspect().templates.find(template=>template.id==='team-template').settings.metrics[0]");
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  await page.evaluate(clickText("Choose metrics")); await page.evaluate(clickText("Add Quotes"));
  await page.evaluate(inputValue('input[aria-label="Quotes points"]', ""));
  const addedId = await page.evaluate("document.querySelector('select[aria-label=\"Quotes award basis\"]').closest('[data-metric-id]').dataset.metricId");
  await page.evaluate(clickText("Cancel")); await page.wait("!document.querySelector('form')");
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
  assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Quotes points\"]').value"), "");
  await page.evaluate(clickSelector('button[aria-label="Remove Quotes metric"]')); await page.evaluate(clickText("Save template"));
  await page.wait("!document.querySelector('form')");
  const saved = (await page.evaluate(commandList("SAVE_TEMPLATE")))[0];
  assert.deepEqual(saved.settings.metrics.find(rule => rule.id === original.id), original);
  assert.deepEqual(saved.settings.metrics.find(rule => rule.id === addedId), { id: addedId, kind: "STANDARD", metricId: "POLICY_QUOTES", name: "Quotes", definition: "", mode: "UNIT", enabled: false, showOnBoard: false, points: "0", multiplier: "1", factor: "1" });
});

test("Template conflicts and unavailable original reads preserve the right draft without creating a competition", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t);
  await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form'))"); await page.evaluate(inputValue('input[maxlength="100"]', "Retained conflict name"));
  await page.evaluate("window.__competitionQA.forceTemplateConflict=true;true"); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Saved template changed')");
  assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Retained conflict name"); assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 0); assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
  const deleted = await launch("templates", t); await deleted.evaluate("window.__competitionQA.changeTemplate('DELETED');true"); await deleted.evaluate(clickRow("Team scoring preset", "Use template")); await deleted.wait("document.body.innerText.includes('Template is no longer available')");
  assert.equal(await deleted.evaluate("Boolean(document.querySelector('input[type=date]'))"), false); assert.equal(await deleted.evaluate("window.__competitionQA.applied"), 0);
});

test("Lost template save and Delete acknowledgements replay the original command and cannot resurrect a deleted preset", browserOptions, async t => {
  if (!browserReady(t)) return;
  const page = await launch("templates", t); await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form'))");
  await page.evaluate(inputValue('input[maxlength="100"]', "Accepted before deletion")); await page.evaluate("window.__competitionQA.lostTemplateAck=true;true"); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Check original template request')");
  await page.evaluate(tab("Setup")); assert.equal(await page.evaluate("Boolean(document.querySelector('form'))"), true);
  await page.evaluate("window.__competitionQA.changeTemplate('DELETED');true"); await page.evaluate(clickText("Check original template request")); await page.wait("!document.querySelector('form')");
  assert.match(await page.evaluate("document.body.innerText"), /deleted/i);
  assert.equal(await page.evaluate("window.__competitionQA.inspect().templates[0].deleted"), true); assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 1);
  const saves = await page.evaluate(commandList("SAVE_TEMPLATE")); assert.equal(saves.length, 2); assert.deepEqual(saves[0], saves[1]);
  const deleted = await launch("templates", t); const facts = await deleted.evaluate("window.__competitionQA.inspect().definitions"); await deleted.evaluate("window.__competitionQA.lostTemplateAck=true;true"); await deleted.evaluate(clickRow("Team scoring preset", "Delete template")); await deleted.wait("document.body.innerText.includes('Check original')");
  await deleted.evaluate(clickText("Check original template request")); await deleted.wait("!document.body.innerText.includes('Team scoring preset')");
  const deletes = await deleted.evaluate(commandList("DELETE_TEMPLATE")); assert.equal(deletes.length, 2); assert.deepEqual(deletes[0], deletes[1]); assert.equal(await deleted.evaluate("window.__competitionQA.templateApplied"), 1); assert.deepEqual(await deleted.evaluate("window.__competitionQA.inspect().definitions"), facts);
});

test("Save rules as template uses the confirmed contest version and excludes unsaved scoring edits", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page);
  await page.evaluate(clickText("Save rules as template")); await page.wait("Boolean(document.querySelector('input[maxlength=\"100\"]'))"); await page.evaluate(inputValue('input[maxlength="100"]', "Confirmed contest rules")); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Template saved.')");
  const command = (await page.evaluate(commandList("SAVE_RULES_AS_TEMPLATE")))[0]; assert.equal(command.contestId, "active"); assert.equal(command.expectedContestVersion, 2); assert.equal("settings" in command, false);
  assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
});

test("Only due Awaiting competitions finalize and unknown finalization replays into explicit preserved Results", browserOptions, async t => {
  if (!browserReady(t)) return;
  const failed = await launch("setup", t, "invalid"); await failed.evaluate(clickRow("Completed October Sprint", "View competition")); await failed.wait("document.body.innerText.includes('Scores are not computable')");
  assert.equal(await failed.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Finalize results'&&!b.disabled)"), false, "A failed score cannot be offered as executable finalization"); await failed.dispose();
  const page = await launch("setup", t);
  await page.evaluate(clickRow("Waiting for cutoff", "View competition")); await page.wait("document.body.innerText.includes('Waiting for cutoff')&&!document.querySelector('.competition[aria-busy=true]')");
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Finalize results'&&!b.disabled)"), false);
  await page.evaluate(clickText("All competitions")); await page.wait("Boolean(document.querySelector('[aria-label=\"Needs attention\"]'))");
  await page.evaluate(clickRow("Completed October Sprint", "View competition")); await page.wait("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Finalize results'&&!b.disabled)");
  await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Finalize results")); await page.wait("document.body.innerText.includes('Check original finalization')");
  await page.evaluate(tab("Templates")); assert.equal(await page.evaluate("document.body.innerText.includes('Check original finalization')"), true);
  await page.evaluate(clickText("Check original finalization")); await page.wait("document.body.innerText.includes('View final results')"); await page.evaluate(clickText("View final results")); await page.wait("document.body.innerText.includes('Finalized')&&Boolean(document.querySelector('.competition__board'))");
  assert.equal(await page.evaluate("Boolean(document.querySelector('form'))"), false); assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>['Activate','Finalize results','Edit competition','Deactivate'].includes(b.textContent.trim()))"), false);
  const finalizes = await page.evaluate(commandList("FINALIZE")); assert.equal(finalizes.length, 2); assert.deepEqual(finalizes[0], finalizes[1]); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1); await desktopEvidence(page, "competition-results");
});

test("Active scoring previews whole-period effects, retains failed previews, and saves without changing facts", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page); const facts = await page.evaluate("JSON.stringify(window.__competitionQA.originalFacts)");
  await page.evaluate(clickText("Edit competition")); await page.wait("document.body.innerText.includes('Edit competition scoring')"); assert.equal(await page.evaluate("document.querySelectorAll('input[type=date],input[maxlength=\"100\"],input[maxlength=\"80\"],textarea').length"), 0);
  await page.evaluate(inputValue('input[aria-label="Calls points"]', "2")); await page.evaluate("window.__competitionQA.previewUnavailable=true;true"); await page.evaluate(clickText("Preview scoring changes")); await page.wait("document.body.innerText.includes('The scoring preview is unavailable.')"); assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "2");
  await page.evaluate("window.__competitionQA.previewUnavailable=false;window.__competitionQA.invalidPreview=true;true"); await page.evaluate(clickText("Preview scoring changes")); await page.wait("document.body.innerText.includes('A complete current preview is unavailable.')");
  await page.evaluate("window.__competitionQA.invalidPreview=false;true"); await page.evaluate(clickText("Preview scoring changes")); await page.wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
  const effect = await page.evaluate("[...document.querySelectorAll('[aria-label=\"Scoring change preview\"] table')].at(-1).tBodies[0].rows[0].innerText"); assert.match(effect, /Sam Carter/); assert.match(effect, /160/); assert.match(effect, /310/);
  assert.equal(await page.evaluate("document.body.innerText.includes('Saving will recalculate points for the entire competition.')"), true); await desktopEvidence(page, "setup-scoring-preview", "document.querySelector('[aria-label=\"Scoring change preview\"]').scrollIntoView({block:'center'});true");
  await page.evaluate("window.__competitionQA.inputEpoch++;true"); await page.evaluate(clickText("Save scoring changes")); await page.wait("document.body.innerText.includes('Activity changed after the preview.')"); assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))"), false);
  await page.evaluate(clickText("Preview scoring changes")); await page.wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))"); await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(clickText("Save scoring changes")); assert.equal((await page.evaluate(commandList("SAVE_SCORING"))).length, 1);
  await page.evaluate("window.__competitionQA.confirm=true;window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Save scoring changes")); await page.wait("document.body.innerText.includes('Save outcome is unknown.')"); await page.evaluate(clickText("Check original request")); await page.wait("!document.querySelector('form')&&Boolean(document.querySelector('.competition__board'))");
  const commands = await page.evaluate(commandList("SAVE_SCORING")); assert.equal(commands.length, 3); assert.deepEqual(commands[1], commands[2]); assert.equal(commands[1].expectedVersion, 2); assert.equal(commands[1].definition.startDate, "2026-10-26"); assert.equal(commands[1].definition.endDate, "2026-11-01");
  assert.equal(await page.evaluate("JSON.stringify(window.__competitionQA.originalFacts)"), facts); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
});

test("Deactivate confirmation and original-request recovery cancel without saving a winner or Results", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page); const before = await page.evaluate("window.__competitionQA.inspect().facts");
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(clickText("Deactivate")); assert.equal((await page.evaluate(commandList("DEACTIVATE"))).length, 0);
  await page.evaluate("window.__competitionQA.confirm=true;window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Deactivate")); await page.wait("document.body.innerText.includes('Check original Deactivate')");
  await page.evaluate(tab("Leaderboard")); assert.equal(await page.evaluate("document.body.innerText.includes('Check original Deactivate')"), true);
  await page.evaluate(clickText("Check original Deactivate")); await page.wait("document.body.innerText.includes('Deactivated. No winner or Results were saved.')");
  assert.equal(await page.evaluate("Boolean(document.querySelector('.competition__board'))"), false); const commands = await page.evaluate(commandList("DEACTIVATE")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.deepEqual(await page.evaluate("window.__competitionQA.inspect().facts"), before); assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.find(c=>c.id==='active').hasResult"), false);
});

test("SPA provider continuity retains unknown scoring and Deactivate recovery after terminal phase changes", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const state of ["AWAITING_FINALIZATION", "FINALIZED"]) {
    const page = await launch("setup", t, "management"); await openCurrent(page); await page.evaluate(clickText("Edit competition")); await page.evaluate(inputValue('input[aria-label="Calls points"]', "2"));
    await page.evaluate(clickText("Preview scoring changes")); await page.wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
    await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Save scoring changes")); await page.wait("document.body.innerText.includes('Save outcome is unknown.')");
    await page.evaluate(`window.__competitionQA.remountPanel(${JSON.stringify(state)});true`); await page.wait("document.body.innerText.includes('Check original scoring save')");
    assert.equal(await page.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Refresh').disabled"), true);
    await page.evaluate(tab("Templates")); assert.equal(await page.evaluate("document.body.innerText.includes('Check original scoring save')"), true);
    await page.evaluate(clickText("Check original scoring save")); await page.wait("!document.body.innerText.includes('Check original scoring save')&&!document.querySelector('.competition[aria-busy=true]')");
    const saves = await page.evaluate(commandList("SAVE_SCORING")); assert.equal(saves.length, 2); assert.deepEqual(saves[0], saves[1]); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
    assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>['Edit competition','Deactivate'].includes(b.textContent.trim()))"), false);
  }
  const page = await launch("setup", t, "management"); await openCurrent(page); await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Deactivate")); await page.wait("document.body.innerText.includes('Check original Deactivate')");
  await page.evaluate("window.__competitionQA.remountPanel('DEACTIVATED');true"); await page.wait("document.body.innerText.includes('Check original Deactivate')"); await page.evaluate(clickText("Check original Deactivate")); await page.wait("!document.body.innerText.includes('Check original Deactivate')&&!document.querySelector('.competition[aria-busy=true]')");
  assert.equal(await page.evaluate("Boolean(document.querySelector('.competition__board'))"), false); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
});

test("Active all-off scoring preserves excluded entrants and leaves Upcoming and finalized controls restricted", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "managementExcluded"); await openCurrent(page); await page.evaluate(clickText("Edit competition"));
  await page.evaluate(selectValue('select[aria-label="Calls award basis"]', "OFF")); await page.evaluate(selectValue('select[aria-label="Appointments set award basis"]', "OFF")); await page.evaluate(clickText("Preview scoring changes")); await page.wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
  assert.equal(await page.evaluate("document.body.innerText.includes('Lee Morgan')&&document.body.innerText.includes('excluded before start')"), true);
  await page.evaluate(clickText("Save scoring changes")); await page.wait("!document.querySelector('form')&&document.querySelectorAll('.competition__board tbody tr').length===4");
  assert.equal(await page.evaluate("[...document.querySelectorAll('.competition__board tbody tr')].every(row=>row.cells[2].innerText.trim().startsWith('0'))"), true);
  await page.evaluate(clickText("All competitions")); await page.wait("Boolean(document.querySelector('[aria-label=\"Scheduled competitions\"]'))"); await page.evaluate(clickRow("November Sprint", "View competition")); await page.wait("document.body.innerText.includes('Scoring begins on the start date.')");
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Edit competition')"), false);
  await page.evaluate(clickText("Deactivate")); await page.wait("document.body.innerText.includes('Deactivated. No winner or Results were saved.')");
});

test("Selected Admin detail denial removes private data once and preserves shared placements", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("leaderboard", t); await points(page); await page.evaluate(clickText("Close points"));
  await page.evaluate("window.__competitionQA.inactiveRepIds=['sam'];true"); const before = await page.evaluate("window.__competitionQA.requests.length"); await page.evaluate(clickSelector('button[aria-label="View points for Sam Carter"]'));
  await page.wait("document.body.innerText.includes('detail is unavailable')||document.body.innerText.includes('Selected Rep is unavailable')");
  assert.equal(await page.evaluate("document.querySelector('.competition__board').innerText.includes('Sam Carter')"), true);
  assert.equal(await page.evaluate("Boolean(document.querySelector('dialog[open]'))"), false);
  assert.equal(await page.evaluate("window.__competitionQA.requests.length"), before + 2);
  assert.equal(await page.evaluate("window.__competitionQA.requests.at(-1).url.includes('repId=')"), false);
});

test("Competition points link to the selected Rep's arrived in-period Activity date under departure guards", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("leaderboard", t);
  assert.equal(await page.evaluate("[...document.querySelectorAll('a')].some(a=>a.textContent===\"Open selected Rep's Activity\")"), false);
  await points(page); assert.equal(await page.evaluate("[...document.querySelectorAll('dialog[open] a')].some(a=>a.getAttribute('href')==='/activity?repId=sam&month=2026-10&date=2026-10-30')"), true);
});

test("Scoring version conflicts and a phase change retain edits and reject a partial mutation", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const phase of ["ACTIVE", "AWAITING_FINALIZATION"]) {
    const page = await launch("setup", t, "management"); await openCurrent(page); await page.evaluate(clickText("Edit competition")); await page.evaluate(inputValue('input[aria-label="Calls points"]', "2"));
    await page.evaluate(clickText("Preview scoring changes")); await page.wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))");
    await page.evaluate(phase === "ACTIVE" ? "window.__competitionQA.forceConflict=true;true" : "window.__competitionQA.changeContestState('AWAITING_FINALIZATION');true");
    await page.evaluate(clickText("Save scoring changes")); await page.wait("document.body.innerText.includes('changed. Reload and review.')");
    assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Calls points\"]').value"), "2"); assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
    assert.equal(await page.evaluate("window.__competitionQA.inspect().definitions.find(([id])=>id==='active')[1].metrics.find(r=>r.id==='CALLS').points"), "1");
  }
});

test("A Deactivate version race cannot cancel a changed contest or overwrite its facts", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page); const facts = await page.evaluate("window.__competitionQA.inspect().facts");
  await page.evaluate("window.__competitionQA.forceConflict=true;true"); await page.evaluate(clickText("Deactivate")); await page.wait("document.body.innerText.includes('Saved competition changed. Reload and review.')");
  assert.equal(await page.evaluate("window.__competitionQA.applied"), 0); assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.find(c=>c.id==='active').state"), "ACTIVE"); assert.deepEqual(await page.evaluate("window.__competitionQA.inspect().facts"), facts);
});

test("An older scoring acknowledgement cannot clear a newer retained scoring revision", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page); await page.evaluate(clickText("Edit competition")); await page.evaluate(inputValue('input[aria-label="Calls points"]', "2"));
  await page.evaluate(clickText("Preview scoring changes")); await page.wait("Boolean(document.querySelector('[aria-label=\"Scoring change preview\"]'))"); await page.evaluate("window.__competitionQA.holdAckAction='SAVE_SCORING';true"); await page.evaluate(clickText("Save scoring changes")); await page.wait("typeof window.__competitionQA.finishCommandAck==='function'");
  const revision = await page.evaluate("(()=>{const q=window.__competitionQA,next=structuredClone(q.drafts.read('competitions','scoring:active').value);next.definition.metrics.find(r=>r.id==='CALLS').points='3';next.pending=null;return q.drafts.write('competitions','scoring:active','2','competition',next)})()");
  await page.evaluate("window.__competitionQA.finishCommandAck();true"); await page.wait("!document.querySelector('.competition[aria-busy=true]')&&!document.querySelector('form')");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','scoring:active').revision"), revision);
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','scoring:active').value.definition.metrics.find(r=>r.id==='CALLS').points"), "3");
  assert.equal(await page.evaluate("window.__competitionQA.inspect().definitions.find(([id])=>id==='active')[1].metrics.find(r=>r.id==='CALLS').points"), "2");
});

test("A points response from a departed actor cannot reopen private detail in the new context", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("leaderboard", t);
  await page.evaluate("window.__competitionQA.holdDetailRep='sam';true"); await page.evaluate(clickSelector('button[aria-label="View points for Sam Carter"]')); await page.wait("typeof window.__competitionQA.finishLeaderboardRead==='function'");
  await page.evaluate("(()=>{const q=window.__competitionQA;q.context={...q.context,user:{...q.context.user,id:'other-admin'}};window.dispatchEvent(new Event('qa:identity'));return true})()");
  await page.wait("!document.querySelector('dialog[open]')&&Boolean(document.querySelector('.competition__board'))"); await page.evaluate("window.__competitionQA.finishLeaderboardRead();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
  assert.equal(await page.evaluate("Boolean(document.querySelector('dialog[open]'))"), false);
});

test("An accepted Save rules as template replay after deletion reports the current deleted state", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page);
  await page.evaluate(clickText("Save rules as template")); await page.evaluate(inputValue('input[maxlength="100"]', "Rules deleted after save")); await page.evaluate("window.__competitionQA.lostTemplateAck=true;true"); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Check original template request')");
  await page.evaluate("window.__competitionQA.changeTemplate('DELETED','created-template-1');true"); await page.evaluate(clickText("Check original template request")); await page.wait("document.body.innerText.includes('Template was deleted. Existing competitions are unchanged.')");
  assert.equal(await page.evaluate("document.body.innerText.includes('Template saved.')"), false); assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 1);
  const commands = await page.evaluate(commandList("SAVE_RULES_AS_TEMPLATE")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]);
  await page.evaluate(tab("Templates")); await page.wait("document.body.innerText.includes('Create template')"); assert.equal(await page.evaluate("document.body.innerText.includes('Rules deleted after save')"), false);
});

test("Intentional New competition after an unattended Sunday to Monday rollover reads fresh agency dates and eligibility", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "weekRollover");
  const before = await page.evaluate("window.__competitionQA.requests.length");
  await page.evaluate("window.__competitionQA.today='2026-11-02';window.__competitionQA.currentWeek={startDate:'2026-11-02',endDate:'2026-11-08'};window.__competitionQA.inactiveRepIds=['lee'];true");
  await newDraft(page, "Fresh Monday draft");
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-11-02", "2026-11-08"]);
  assert.ok(await page.evaluate("window.__competitionQA.requests.length") > before, "Intentional creation must refresh the authoritative context");
  await chooseCalls(page); await saveDraft(page);
  assert.deepEqual((await page.evaluate(commandList("SAVE_DRAFT")))[0].definition.participantRepIds, ["sam", "courtney", "alex", "drew"]);
  await page.evaluate(inputValue('input[type="date"]:not([min])', "2026-12-03")); await page.evaluate(inputValue('input[type="date"][min]', "2026-12-06"));
  await page.evaluate(tab("Templates")); await page.wait("document.body.innerText.includes('Create template')"); await page.evaluate("window.__competitionQA.today='2026-11-09';window.__competitionQA.currentWeek={startDate:'2026-11-09',endDate:'2026-11-15'};true");
  await page.evaluate(tab("Setup")); await page.wait("Boolean(document.querySelector('form'))"); assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-12-03", "2026-12-06"]);
});

test("Validation reveals and focuses an invalid advanced factor rather than leaving a hidden error", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "Advanced validation"); await chooseCalls(page);
  await page.evaluate(clickText("Advanced adjustments")); await page.evaluate(inputValue('input[aria-label="Calls factor"]', "invalid")); await page.evaluate(clickText("Advanced adjustments")); await page.evaluate(clickText("Save draft"));
  await page.wait("document.querySelector('input[aria-label=\"Calls factor\"]').getAttribute('aria-invalid')==='true'");
  assert.equal(await page.evaluate("document.querySelector('input[aria-label=\"Calls factor\"]').closest('details').open"), true);
  assert.equal(await page.evaluate("document.activeElement?.getAttribute('aria-label')"), "Calls factor"); assert.equal((await page.evaluate(commandList("SAVE_DRAFT"))).length, 0);
  await desktopEvidence(page, "setup-advanced-validation", "document.querySelector('input[aria-label=\"Calls factor\"]').scrollIntoView({block:'center'});true");
});

test("Unknown template editor requests remain recoverable after a newer version remount and cannot be discarded", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t); await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form'))");
  await page.evaluate(inputValue('input[maxlength="100"]', "Retained accepted template")); await page.evaluate("window.__competitionQA.lostTemplateAck=true;true"); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Check original template request')");
  const retained = await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template')");
  await page.evaluate("window.__competitionQA.remountPanel('ACTIVE');true"); await page.wait("document.querySelector('[aria-label=\"Earlier template request\"]')?.textContent.includes('Retained accepted template')&&!document.querySelector('form')&&Boolean(document.querySelector('.competition__record-list'))");
  assert.deepEqual(await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template')"), retained);
  const recovery = await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context').value.recovery"); assert.deepEqual(recovery.command, retained.value.pending); assert.equal(recovery.origin.revision, retained.revision); assert.deepEqual(recovery.origin.form, { name: retained.value.name, settings: retained.value.settings });
  const actions = await page.evaluate("[...document.querySelectorAll('button')].filter(b=>['Create template','Use template','Edit template','Delete template'].includes(b.textContent.trim())).map(b=>({label:b.textContent.trim(),disabled:b.disabled}))");
  assert.deepEqual(actions.map(b=>b.label), ["Create template", "Use template", "Edit template", "Delete template"]); assert.equal(actions.every(b=>b.disabled), true);
  await page.evaluate(clickRow("Retained accepted template", "Edit template")); assert.equal(await page.evaluate("Boolean(document.querySelector('form'))"), false);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>/Discard/.test(b.textContent)&&!b.disabled)"), false);
  await page.evaluate(tab("Setup")); assert.equal(await page.evaluate("document.querySelector('[role=tab][aria-selected=true]').textContent.trim()"), "Templates");
  await page.evaluate(clickText("Check original template request")); await page.wait("document.body.innerText.includes('Original template request confirmed.')&&!document.body.innerText.includes('Check original template request')");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template')"), null); assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context')"), null);
  const commands = await page.evaluate(commandList("SAVE_TEMPLATE")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], retained.value.pending); assert.deepEqual(commands[0], commands[1]); assert.equal(commands[0].expectedVersion, 3); assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 1); assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
  await page.wait("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Edit template'&&!b.disabled)"); await page.evaluate(clickRow("Retained accepted template", "Edit template")); await page.wait("Boolean(document.querySelector('form'))&&document.querySelector('input[maxlength=\"100\"]').value==='Retained accepted template'");
  assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').matches(':disabled')"), false); assert.equal(await page.evaluate("window.__competitionQA.requests.some(r=>r.url==='/api/competition-templates?templateId=team-template&expectedVersion=4')"), true); assert.equal((await page.evaluate(commandList("SAVE_TEMPLATE"))).length, 2);
});

test("Unknown Save rules as template survives a changed contest version and reconciles the original source command", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page); await page.evaluate(clickText("Save rules as template")); await page.evaluate(inputValue('input[maxlength="100"]', "Original version rules"));
  await page.evaluate("window.__competitionQA.lostTemplateAck=true;true"); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Check original template request')");
  await page.evaluate("window.__competitionQA.remountPanel('FINALIZED');true"); await page.wait("document.body.innerText.includes('Check original template request')&&document.body.innerText.includes('version changed')");
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>/Discard/.test(b.textContent)&&!b.disabled)"), false);
  await page.evaluate(clickText("Check original template request")); await page.wait("document.body.innerText.includes('Template saved.')&&!document.body.innerText.includes('Check original template request')");
  const commands = await page.evaluate(commandList("SAVE_RULES_AS_TEMPLATE")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(commands[0].expectedContestVersion, 2); assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 1);
});

test("A delayed fresh New response cannot replace a later existing draft or a departed context", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t);
  await page.evaluate("window.__competitionQA.holdCompetitionRead=true;true"); await page.evaluate(clickText("New competition")); await page.wait("typeof window.__competitionQA.finishCompetitionRead==='function'");
  await page.evaluate(clickRow("Retained custom dates", "Open draft")); await page.wait("Boolean(document.querySelector('form'))");
  await page.evaluate("window.__competitionQA.finishCompetitionRead();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
  assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Retained custom dates"); assert.deepEqual(await page.evaluate("[...document.querySelectorAll('input[type=date]')].map(e=>e.value)"), ["2026-12-02", "2026-12-05"]);
  await page.evaluate("window.__competitionQA.holdCompetitionRead=true;window.__competitionQA.finishCompetitionRead=null;true"); await page.evaluate(clickText("New competition")); await page.wait("typeof window.__competitionQA.finishCompetitionRead==='function'");
  await page.evaluate(tab("Templates"));
  const departed = await page.evaluate("document.querySelector('[role=tab][aria-selected=true]').textContent.trim()==='Templates'");
  if (!departed) assert.equal(await page.evaluate("document.querySelector('#competition-tab-templates').disabled"), true, "Creating may guard departure until the authoritative response arrives");
  await page.evaluate("window.__competitionQA.finishCompetitionRead();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
  if (departed) { assert.equal(await page.evaluate("document.querySelector('[role=tab][aria-selected=true]').textContent.trim()"), "Templates"); assert.equal(await page.evaluate("Boolean(document.querySelector('input[type=date]'))"), false); }
  await page.dispose();
  const changed = await launch("setup", t); await changed.evaluate("window.__competitionQA.holdCompetitionRead=true;true"); await changed.evaluate(clickText("New competition")); await changed.wait("typeof window.__competitionQA.finishCompetitionRead==='function'");
  await changed.evaluate("(()=>{const q=window.__competitionQA;q.context={...q.context,user:{...q.context.user,id:'other-admin'}};window.dispatchEvent(new Event('qa:identity'));return true})()"); await changed.wait("Boolean(document.querySelector('[aria-label=\"Current competition\"]'))");
  await changed.evaluate("window.__competitionQA.finishCompetitionRead();true"); await changed.evaluate("new Promise(resolve=>setTimeout(resolve,120))"); assert.equal(await changed.evaluate("Boolean(document.querySelector('form'))"), false);
});

test("Discarding an old unsaved seed during a fresh New read cannot reintroduce that discarded draft", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "Old draft to discard");
  const discardedKey = await page.evaluate("window.__competitionQA.drafts.read('competitions','workspace:new-context').value.activeKey");
  await page.evaluate("window.__competitionQA.holdCompetitionRead=true;true"); await page.evaluate(clickText("New competition")); await page.wait("typeof window.__competitionQA.finishCompetitionRead==='function'");
  await page.evaluate(clickText("Discard draft")); await page.wait("!document.querySelector('form')"); await page.evaluate("window.__competitionQA.finishCompetitionRead();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
  const keys = await page.evaluate("window.__competitionQA.drafts.read('competitions','workspace:new-context')?.value.seeds.map(seed=>seed.key)||[]"); assert.equal(keys.includes(discardedKey), false);
});

test("Overlap feedback remains actionable without trusting an absent or malformed optional blocker", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const kind of ["missing", "invalid"]) {
    const page = await launch("setup", t); await newDraft(page, "Retained overlap configuration"); await chooseCalls(page); await saveDraft(page);
    await page.evaluate(`window.__competitionQA.forceOverlap=true;window.__competitionQA.overlapBlocker=${JSON.stringify(kind)};true`); await page.evaluate(clickText("Activate")); await page.wait("document.body.innerText.includes('These dates overlap an activated competition.')");
    assert.equal(await page.evaluate("Boolean(document.querySelector('[role=alert] a'))"), false); assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Retained overlap configuration"); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1); await page.dispose();
  }
});

test("Direct activation requires the saved clean version and sends only one command while confirmation is pending", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "Saved activation definition"); await chooseCalls(page);
  await page.evaluate(inputValue('input[type="date"]:not([min])', "2026-11-02")); await page.evaluate(inputValue('input[type="date"][min]', "2026-11-08")); await saveDraft(page);
  await page.evaluate(inputValue('input[maxlength="100"]', "Unsaved later definition")); assert.equal(await page.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Activate').disabled"), true);
  await page.evaluate(clickText("Discard changes")); await page.wait("document.querySelector('input[maxlength=\"100\"]').value==='Saved activation definition'");
  await page.evaluate("window.__competitionQA.holdActivation=true;true"); await page.evaluate(clickText("Activate")); await page.wait("typeof window.__competitionQA.finishActivation==='function'");
  await page.wait("[...document.querySelectorAll('.competition__form-footer button')].some(b=>/^Activat/.test(b.textContent.trim())&&b.disabled)");
  await page.evaluate("(()=>{const b=[...document.querySelectorAll('.competition__form-footer button')].find(b=>/^Activat/.test(b.textContent.trim()));b.click();return true})()"); await page.evaluate(tab("Templates")); assert.equal(await page.evaluate("Boolean(document.querySelector('form'))"), true); assert.equal((await page.evaluate(commandList("ACTIVATE"))).length, 1);
  await page.evaluate("window.__competitionQA.finishActivation();true"); await page.wait("!document.querySelector('form')&&document.body.innerText.includes('Upcoming')"); assert.equal(await page.evaluate("window.__competitionQA.applied"), 2);
});

test("An unknown saved-draft update remains recoverable after the contest becomes Active", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await page.evaluate(clickRow("Retained custom dates", "Open draft")); await page.wait("Boolean(document.querySelector('form'))");
  await page.evaluate(inputValue('input[maxlength="100"]', "Accepted prior draft request")); await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Save draft")); await page.wait("document.body.innerText.includes('Check original request')");
  await page.evaluate("window.__competitionQA.today='2026-12-03';window.__competitionQA.remountPanel('ACTIVE','retained-draft');true"); await page.wait("document.body.innerText.includes('Check original draft save')");
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Edit competition').disabled"), true); assert.equal(await page.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Deactivate').disabled"), true);
  await page.evaluate(clickText("Check original draft save")); await page.wait("!document.body.innerText.includes('Check original draft save')&&document.body.innerText.includes('Accepted prior draft request')");
  const commands = await page.evaluate(commandList("SAVE_DRAFT")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
});

test("SPA return retains an unknown template edit after its preset disappears from the available list", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t); await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form'))");
  await page.evaluate(inputValue('input[maxlength="100"]', "Recovered deleted preset")); await page.evaluate("window.__competitionQA.lostTemplateAck=true;true"); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Check original template request')");
  const retained = await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context').value.recovery.command");
  await page.evaluate("window.__competitionQA.changeTemplate('DELETED');window.__competitionQA.remountPanel('ACTIVE');true"); await page.wait("Boolean(document.querySelector('[aria-label=\"Earlier template request\"]'))&&!document.querySelector('form')&&document.body.innerText.includes('No templates yet.')");
  assert.deepEqual(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context').value.recovery.command"), retained);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>['Use template','Edit template','Delete template'].includes(b.textContent.trim())&&!b.disabled)"), false);
  await page.evaluate(tab("Setup")); assert.equal(await page.evaluate("document.body.innerText.includes('Check original template request')"), true);
  await desktopEvidence(page, "templates-missing-preset-original-recovery");
  await page.evaluate(clickText("Check original template request")); await page.wait("document.body.innerText.includes('Template was deleted. Existing competitions are unchanged.')&&!document.body.innerText.includes('Check original template request')");
  assert.equal(await page.evaluate("[...document.querySelectorAll('.competition__record-list')].some(list=>list.textContent.includes('Recovered deleted preset'))"), false);
  const commands = await page.evaluate(commandList("SAVE_TEMPLATE")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 1);
});

test("SPA return retains unknown Save rules recovery after the source competition is Deactivated", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t, "management"); await openCurrent(page); const facts = await page.evaluate("window.__competitionQA.inspect().facts");
  await page.evaluate(clickText("Save rules as template")); await page.evaluate(inputValue('input[maxlength="100"]', "Rules copied before Deactivate")); await page.evaluate("window.__competitionQA.lostTemplateAck=true;true"); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Check original template request')");
  const retained = await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context').value.recovery.command");
  await page.evaluate("window.__competitionQA.remountPanel('DEACTIVATED');true"); await page.wait("document.body.innerText.includes('Deactivated')&&Boolean(document.querySelector('[aria-label=\"Earlier template request\"]'))&&!document.querySelector('.competition__inline-form')");
  assert.deepEqual(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context').value.recovery.command"), retained);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Save rules as template'&&!b.disabled)"), false);
  await desktopEvidence(page, "templates-deactivated-source-original-recovery");
  await page.evaluate(clickText("Check original template request")); await page.wait("document.body.innerText.includes('Original template request confirmed.')&&!document.body.innerText.includes('Check original template request')");
  const commands = await page.evaluate(commandList("SAVE_RULES_AS_TEMPLATE")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 1); assert.equal(await page.evaluate("window.__competitionQA.applied"), 0); assert.deepEqual(await page.evaluate("window.__competitionQA.inspect().facts"), facts);
});

test("A clean saved Draft copies only its confirmed source rules and locks competing edits during template entry", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "Unsaved source is unavailable");
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Save rules as template')"), false);
  await page.evaluate(clickText("Discard draft")); await page.wait("!document.querySelector('form')");
  await page.evaluate(clickRow("Retained custom dates", "Open draft")); await page.wait("Boolean(document.querySelector('[aria-label=\"Saved draft rules\"]'))");
  const before = await page.evaluate("window.__competitionQA.inspect()");
  await page.evaluate(inputValue('input[data-competition-path="name"]', "Dirty source is unavailable"));
  assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Saved draft rules\"]'))"), false);
  await page.evaluate(clickText("Discard changes")); await page.wait("Boolean(document.querySelector('[aria-label=\"Saved draft rules\"]'))");
  await page.evaluate(clickText("Save rules as template")); await page.wait("Boolean(document.querySelector('.competition__inline-form'))");
  assert.equal(await page.evaluate("Boolean(document.querySelector('form form'))"), false);
  assert.equal(await page.evaluate("document.querySelector('input[data-competition-path=name]').matches(':disabled')"), true);
  assert.equal(await page.evaluate("[...document.querySelectorAll('.competition__form-footer button')].filter(b=>['Save draft','Activate'].includes(b.textContent.trim())).every(b=>b.disabled)"), true);
  await page.evaluate(inputValue('.competition__inline-form input', "Confirmed saved draft rules")); await page.evaluate(clickText("Save template")); await page.wait("document.body.innerText.includes('Template saved.')");
  const commands = await page.evaluate(commandList("SAVE_RULES_AS_TEMPLATE")); assert.equal(commands.length, 1);
  assert.equal(commands[0].contestId, "retained-draft"); assert.equal(commands[0].expectedContestVersion, 1); assert.equal(commands[0].name, "Confirmed saved draft rules");
  assert.equal("settings" in commands[0], false); assert.equal("definition" in commands[0], false);
  const after = await page.evaluate("window.__competitionQA.inspect()"); assert.deepEqual(after.summaries, before.summaries); assert.deepEqual(after.definitions, before.definitions); assert.deepEqual(after.facts, before.facts);
  assert.deepEqual(after.templates.find(t=>t.name==="Confirmed saved draft rules").settings, (({ metrics, pyramidBonusEnabled })=>({ metrics, pyramidBonusEnabled }))(before.definitions.find(([id])=>id==="retained-draft")[1]));
  assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
});

test("A known-rejected prior Draft remains inspectable after activation and can be explicitly discarded", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await page.evaluate(clickRow("Retained custom dates", "Open draft")); await page.wait("Boolean(document.querySelector('form'))");
  await page.evaluate(inputValue('input[data-competition-path="name"]', "Rejected retained draft changes")); await page.evaluate("window.__competitionQA.forceConflict=true;true"); await page.evaluate(clickText("Save draft")); await page.wait("document.body.innerText.includes('Saved competition changed. Reload and review.')");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','retained-draft').value.pending"), null);
  const before = await page.evaluate("window.__competitionQA.inspect()");
  await page.evaluate("window.__competitionQA.today='2026-12-03';window.__competitionQA.remountPanel('ACTIVE','retained-draft');true"); await page.wait("document.body.innerText.includes('Inspect retained draft changes')&&!document.querySelector('form')");
  await page.evaluate(clickText("Inspect retained draft changes"));
  assert.equal(await page.evaluate("[...document.querySelectorAll('details[open]')].some(d=>d.textContent.includes('These draft changes were not applied')&&d.textContent.includes('Retained custom dates')&&d.textContent.includes('Rejected retained draft changes'))"), true);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Check original draft save')"), false);
  const discardControls = await page.evaluate("[...document.querySelectorAll('button')].filter(button=>button.textContent.trim()==='Discard retained draft').map(button=>({disabled:button.disabled,connected:button.isConnected}))");
  t.diagnostic(`Active retained Draft discard controls: ${JSON.stringify(discardControls)}`);
  assert.deepEqual(discardControls, [{ disabled: false, connected: true }], "The active retained context has one actionable Discard control");
  await page.evaluate(clickText("Discard retained draft")); await page.wait("!document.body.innerText.includes('Inspect retained draft changes')");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','retained-draft')"), null);
  await page.evaluate("window.__competitionQA.remountPanel('ACTIVE','retained-draft');true"); await page.wait("Boolean(document.querySelector('.competition__board'))");
  assert.equal(await page.evaluate("document.body.innerText.includes('Rejected retained draft changes')"), false);
  const after = await page.evaluate("window.__competitionQA.inspect()"); assert.deepEqual(after.definitions, before.definitions); assert.deepEqual(after.facts, before.facts);
  assert.equal((await page.evaluate(commandList("SAVE_DRAFT"))).length, 1); assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
});

test("A late original template acknowledgement reconciles a remounted recovery panel without clearing newer edits", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const replayFirst of [false, true]) {
    const page = await launch("templates", t); await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form'))");
    await page.evaluate(inputValue('input[maxlength="100"]', "Accepted held template save")); await page.evaluate("window.__competitionQA.holdAckAction='SAVE_TEMPLATE';true"); await page.evaluate(clickText("Save template")); await page.wait("typeof window.__competitionQA.finishCommandAck==='function'");
    await page.evaluate("window.__competitionQA.remountPanel('ACTIVE');true"); await page.wait("Boolean(document.querySelector('[aria-label=\"Earlier template request\"]'))&&!document.querySelector('form')");
    assert.equal(await page.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Create template').disabled"), true);
    let revision;
    if (replayFirst) {
      await page.evaluate(clickText("Check original template request")); await page.wait("document.body.innerText.includes('Original template request confirmed.')&&!document.body.innerText.includes('Check original template request')");
      await page.evaluate(clickRow("Accepted held template save", "Edit template")); await page.wait("Boolean(document.querySelector('form'))"); await page.evaluate(inputValue('input[maxlength="100"]', "Newer retained template edit"));
      revision = await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template').revision");
    }
    await page.evaluate("window.__competitionQA.finishCommandAck();true");
    await page.wait("!document.body.innerText.includes('Check original template request')");
    if (replayFirst) {
      await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
      assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Newer retained template edit");
      assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template').revision"), revision);
      assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template').value.name"), "Newer retained template edit");
    } else {
      await page.wait("[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Create template'&&!b.disabled)");
      assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Earlier template request\"]'))"), false);
      await page.evaluate(clickText("Create template")); await page.wait("Boolean(document.querySelector('form'))");
    }
    const commands = await page.evaluate(commandList("SAVE_TEMPLATE")); assert.equal(commands.length, replayFirst ? 2 : 1); if (replayFirst) assert.deepEqual(commands[0], commands[1]);
    assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), 1); assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context')"), null);
    await page.dispose();
  }
});

test("A known template rejection unlocks review and an old rejected response cannot overwrite a newer retry or recreate a discarded form", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const retry of [true, false]) {
    const page = await launch("templates", t); await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("Boolean(document.querySelector('form'))");
    await page.evaluate(inputValue('input[maxlength="100"]', "Retained rejected template"));
    await page.evaluate("window.__competitionQA.forceTemplateConflict=true;window.__competitionQA.holdAckAction='SAVE_TEMPLATE';true"); await page.evaluate(clickText("Save template")); await page.wait("typeof window.__competitionQA.finishCommandAck==='function'");
    await page.evaluate("window.__competitionQA.finishOldTemplateResponse=window.__competitionQA.finishCommandAck;window.__competitionQA.remountPanel('ACTIVE');true"); await page.wait("Boolean(document.querySelector('[aria-label=\"Earlier template request\"]'))&&!document.querySelector('form')");
    await page.evaluate(clickText("Check original template request")); await page.wait("Boolean(document.querySelector('[aria-label=\"Retained template draft\"]'))&&!document.body.innerText.includes('Check original template request')");
    assert.equal(await page.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Create template').disabled"), false);
    assert.equal(await page.evaluate("[...document.querySelectorAll('button')].filter(b=>['Use template','Edit template'].includes(b.textContent.trim())).every(b=>!b.disabled)"), true);
    await page.evaluate(clickText("Inspect retained template draft")); assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Retained template draft\"] details').open&&document.querySelector('[aria-label=\"Retained template draft\"] details').textContent.includes('Retained rejected template')"), true);
    if (retry) {
      await page.evaluate(clickText("Create template")); await page.wait("Boolean(document.querySelector('form'))"); assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), ""); await page.evaluate(clickText("Cancel")); await page.wait("!document.querySelector('form')");
      await page.evaluate(clickRow("Team scoring preset", "Edit template")); await page.wait("document.body.innerText.includes('This template changed. Your form is retained.')"); await page.evaluate(clickText("Restore template for review")); await page.wait("!document.querySelector('input[maxlength=\"100\"]').matches(':disabled')");
      assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Retained rejected template"); await page.evaluate(inputValue('input[maxlength="100"]', "Newer accepted template retry"));
      await page.evaluate("window.__competitionQA.holdAckAction='SAVE_TEMPLATE';true"); await page.evaluate(clickText("Save template")); await page.wait("window.__competitionQA.finishCommandAck!==window.__competitionQA.finishOldTemplateResponse&&window.__competitionQA.requests.filter(r=>r.command?.action==='SAVE_TEMPLATE').length===3");
      const newer = await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template')");
      await page.evaluate("window.__competitionQA.finishOldTemplateResponse();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
      assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "Newer accepted template retry");
      assert.deepEqual(await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template')"), newer);
      assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context').value.recovery.command.commandId"), newer.value.pending.commandId);
      await page.evaluate("window.__competitionQA.finishCommandAck();true"); await page.wait("!document.querySelector('form')&&document.body.innerText.includes('Template saved.')&&document.body.innerText.includes('Newer accepted template retry')");
    } else {
      await page.evaluate(clickText("Discard retained template draft")); await page.wait("!document.querySelector('[aria-label=\"Retained template draft\"]')");
      assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template')"), null);
      await page.evaluate("window.__competitionQA.finishOldTemplateResponse();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
      assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','template:team-template')"), null); assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Retained template draft\"]'))"), false);
      await page.evaluate(clickText("Create template")); await page.wait("Boolean(document.querySelector('form'))"); assert.equal(await page.evaluate("document.querySelector('input[maxlength=\"100\"]').value"), "");
    }
    const commands = await page.evaluate(commandList("SAVE_TEMPLATE")); assert.equal(commands.length, retry ? 3 : 2); assert.deepEqual(commands[0], commands[1]);
    if (retry) { assert.notEqual(commands[2].commandId, commands[0].commandId); assert.equal(commands[2].expectedVersion, 4); assert.equal(commands[2].name, "Newer accepted template retry"); }
    assert.equal(await page.evaluate("window.__competitionQA.templateApplied"), retry ? 1 : 0); assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
    await page.dispose();
  }
});

test("A late rejected Draft save cannot recreate discarded changes or a before-unload draft after activation", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await page.evaluate(clickRow("Retained custom dates", "Open draft")); await page.wait("Boolean(document.querySelector('form'))");
  await page.evaluate(inputValue('input[data-competition-path="name"]', "Rejected old Draft save")); await page.evaluate("window.__competitionQA.forceConflict=true;window.__competitionQA.holdAckAction='SAVE_DRAFT';true"); await page.evaluate(clickText("Save draft")); await page.wait("typeof window.__competitionQA.finishCommandAck==='function'");
  await page.evaluate("window.__competitionQA.today='2026-12-03';window.__competitionQA.remountPanel('ACTIVE','retained-draft');true"); await page.wait("document.body.innerText.includes('Check original draft save')&&!document.querySelector('form')");
  await page.evaluate(clickText("Check original draft save")); await page.wait("document.body.innerText.includes('Inspect retained draft changes')&&!document.body.innerText.includes('Check original draft save')");
  await page.evaluate(clickText("Inspect retained draft changes")); assert.equal(await page.evaluate("[...document.querySelectorAll('details[open]')].some(d=>d.textContent.includes('Rejected old Draft save'))"), true);
  const discardControls = await page.evaluate("[...document.querySelectorAll('button')].filter(button=>button.textContent.trim()==='Discard retained draft').map(button=>({disabled:button.disabled,connected:button.isConnected}))");
  t.diagnostic(`Active retained Draft discard controls: ${JSON.stringify(discardControls)}`);
  assert.deepEqual(discardControls, [{ disabled: false, connected: true }], "The active retained context has one actionable Discard control");
  await page.evaluate(clickText("Discard retained draft")); await page.wait("!document.body.innerText.includes('Inspect retained draft changes')");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','retained-draft')"), null);
  await page.evaluate("window.__competitionQA.finishCommandAck();true"); await page.evaluate("new Promise(resolve=>setTimeout(resolve,120))");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','retained-draft')"), null); assert.equal(await page.evaluate("document.body.innerText.includes('Rejected old Draft save')"), false);
  assert.equal(await page.evaluate("(()=>{const event=new Event('beforeunload',{cancelable:true});window.dispatchEvent(event);return event.defaultPrevented})()"), false);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Edit competition').disabled"), false);
  const commands = await page.evaluate(commandList("SAVE_DRAFT")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
});

test("Delete replay acknowledgement clears a remounted pending cache after the original acknowledgement arrives first", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("templates", t);
  // Gate the two real synthetic responses independently, after the fixture has
  // accepted/replayed the command. Application recovery state stays untouched.
  await page.evaluate(`(()=>{const q=window.__competitionQA,send=window.fetch;let count=0;q.releaseDeleteResponses=[];q.deleteAcknowledgements=[];window.fetch=async(input,init={})=>{const response=await send(input,init);if(init.method==='POST'&&JSON.parse(init.body).action==='DELETE_TEMPLATE'){const index=count++;q.deleteAcknowledgements[index]=await response.clone().json();await new Promise(resolve=>{q.releaseDeleteResponses[index]=resolve})}return response};return true})()`);
  await page.evaluate(clickRow("Team scoring preset", "Delete template")); await page.wait("typeof window.__competitionQA.releaseDeleteResponses[0]==='function'");
  const original = await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:operation')");
  await page.evaluate("window.__competitionQA.remountPanel('ACTIVE');true"); await page.wait("document.body.innerText.includes('Check original template request')&&!document.querySelector('[aria-label=\"Earlier template request\"]')");
  await page.evaluate(clickText("Check original template request")); await page.wait("typeof window.__competitionQA.releaseDeleteResponses[1]==='function'");
  const replay = await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:operation')"); assert.ok(replay.revision > original.revision); assert.deepEqual(replay.value.pending, original.value.pending);
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context').value.recovery.origin.revision"), replay.revision);
  const receipts = await page.evaluate("window.__competitionQA.deleteAcknowledgements"); assert.equal(receipts[0].ok, true); assert.equal(receipts[0].replayed, false); assert.equal(receipts[1].ok, true); assert.equal(receipts[1].replayed, true); assert.equal(receipts[1].current.state, "DELETED");
  await page.evaluate("window.__competitionQA.deleteReplayOwnerNode=document.querySelector('.competition__panel');window.__competitionQA.releaseDeleteResponses[0]();true");
  await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:operation').revision"), replay.revision);
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','templates:recovery-context')?.value.recovery?.origin.revision"), replay.revision, "The original acknowledgement must retain the newer replay's recovery revision");
  assert.equal(await page.evaluate("window.__competitionQA.deleteReplayOwnerNode.isConnected"), true, "The old acknowledgement must not prematurely remount the replay owner");
  await page.evaluate("window.__competitionQA.releaseDeleteResponses[1]();true"); await page.wait("!window.__competitionQA.drafts.read('competitions','templates:operation')");
  await page.wait("document.body.innerText.includes('No templates yet.')&&[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Create template'&&!b.disabled)&&!document.body.innerText.includes('Check original template request')");
  const observed = await page.evaluate("({origin:window.__competitionQA.drafts.read('competitions','templates:operation'),pointer:window.__competitionQA.drafts.read('competitions','templates:recovery-context'),checks:[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Check original template request').length,createDisabled:[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Create template').disabled,applied:window.__competitionQA.templateApplied})");
  t.diagnostic(`Delete original-before-replay state: ${JSON.stringify(observed)}`);
  const commands = await page.evaluate(commandList("DELETE_TEMPLATE")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]); assert.equal(observed.applied, 1);
  await desktopEvidence(page, "delete-original-before-replay-pending-cache");
  assert.equal(observed.createDisabled, false, "Both accepted acknowledgements must unlock Create without a third recovery request");
  assert.equal(observed.checks, 0, "No stale local recovery action may remain after the replay origin is cleared");
  await page.evaluate(clickText("Create template")); await page.wait("Boolean(document.querySelector('form[aria-label=\"Template settings\"]'))");
});


// These fixture assertions keep the rendered tests honest about transport and
// role boundaries. Authoritative transaction behavior is tested server-side.
test("Synthetic draft receipts retain the original accepted version and expose current deletion without resurrection", async () => {
  const sandbox = { window: {}, location: { origin: "http://synthetic.local" }, URL, Response, structuredClone };
  vm.runInNewContext(`(${installCompetitionFixture.toString()})('normal')`, sandbox);
  const send = async command => (await sandbox.window.fetch("/api/competitions", { method: "POST", body: JSON.stringify(command) })).json();
  const original = sandbox.window.__competitionQA.inspect();
  const definition = original.definitions.find(([id]) => id === "retained-draft")[1];
  const save = { action: "SAVE_DRAFT", contestId: "retained-draft", expectedVersion: 1, commandId: "save-before-delete", definition };
  assert.equal((await send(save)).current.state, "AVAILABLE");
  const remove = { action: "DELETE_DRAFT", contestId: "retained-draft", expectedVersion: 2, commandId: "delete-saved-draft" };
  const deleted = await send(remove), replay = await send(save);
  assert.deepEqual(deleted.current, { state: "DELETED", version: 3 });
  assert.equal(replay.version, 2); assert.equal(replay.replayed, true); assert.deepEqual(replay.current, deleted.current);
  assert.equal((await send({ ...save, expectedVersion: null, commandId: "new-save-deleted-id" })).reason, "CONFLICT");
  const after = sandbox.window.__competitionQA.inspect();
  assert.equal(after.summaries.some(item => item.id === "retained-draft"), false);
  assert.deepEqual(after.facts, original.facts); assert.deepEqual(after.templates, original.templates);
  assert.equal(sandbox.window.__competitionQA.applied, 2);
});

test("Synthetic Results index is finalized-only, complete and shared while private detail remains own or Admin", async () => {
  for (const scenario of ["normal", "nonparticipantRep", "rep"]) {
    const sandbox = { window: {}, location: { origin: "http://synthetic.local" }, URL, Response, structuredClone };
    vm.runInNewContext(`(${installCompetitionFixture.toString()})(${JSON.stringify(scenario)})`, sandbox);
    const { snapshot } = await (await sandbox.window.fetch("/api/competitions/results")).json();
    assert.deepEqual(snapshot.results.map(item => item.id), ["outside-after", "sunday-result", "cross-week-result", "monday-result", "outside-before", "finished"]);
    assert.equal(snapshot.results.every(item => item.state === "FINALIZED" && item.hasResult), true);
    assert.equal(snapshot.results.some(item => "board" in item || "definition" in item || "breakdown" in item), false);
    assert.equal(snapshot.isAdmin, scenario === "normal");
    assert.equal(snapshot.ownRepId, scenario === "normal" ? null : scenario === "rep" ? "sam" : "outsider");
    if (scenario !== "normal") {
      const denied = await sandbox.window.fetch("/api/competitions?contestId=finished&repId=courtney");
      assert.equal(denied.status, 403); assert.equal((await denied.json()).reason, "FORBIDDEN");
    }
  }
});

async function openSavedDraft(page) {
  await page.evaluate(clickRow("Retained custom dates", "Open draft"));
  await page.wait("Boolean(document.querySelector('form'))&&[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Delete draft'&&!button.disabled)");
}
const hasDelete = "[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Delete draft')";
const hasOriginalDraftRecovery = "[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Check original draft request')";
const resultRows = "[...document.querySelectorAll('[aria-label=\"Competition results\"] .competition__record-list li strong')].map(item=>item.textContent)";
const viewResult = name => clickSelector(`button[aria-label="View results for ${name}"]`);

test("Saved Draft deletion names the saved record, supports clean and dirty cancellation, and preserves unrelated facts", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await openSavedDraft(page);
  const before = await page.evaluate("window.__competitionQA.inspect()");
  await page.evaluate("window.__competitionQA.confirm=false;true"); await page.evaluate(clickText("Delete draft"));
  assert.equal(await page.evaluate("window.__competitionQA.confirmations.at(-1)"), 'Delete draft "Retained custom dates"? Activated competitions, Activity and Results will not be deleted.');
  assert.equal(await page.evaluate("document.activeElement?.textContent"), "Delete draft");
  assert.equal((await page.evaluate(commandList("DELETE_DRAFT"))).length, 0);
  await page.evaluate(inputValue('input[data-competition-path="name"]', "Unsaved renamed draft"));
  await page.evaluate(clickText("Delete draft"));
  assert.equal(await page.evaluate("window.__competitionQA.confirmations.at(-1)"), 'Discard unsaved changes and delete saved draft "Retained custom dates"? Activated competitions, Activity and Results will not be deleted.');
  assert.equal(await page.evaluate("document.querySelector('input[data-competition-path=name]').value"), "Unsaved renamed draft");
  assert.equal((await page.evaluate(commandList("DELETE_DRAFT"))).length, 0);
  await desktopEvidence(page, "draft-delete-dirty-cancel");
  await page.evaluate("window.__competitionQA.confirm=true;true"); await page.evaluate(clickText("Delete draft"));
  await page.wait("document.body.innerText.includes('Draft deleted. Activity and Results are unchanged.')&&!document.querySelector('form')");
  const after = await page.evaluate("window.__competitionQA.inspect()");
  assert.equal(after.summaries.some(item => item.id === "retained-draft"), false);
  assert.equal(after.definitions.some(([id]) => id === "retained-draft"), false);
  assert.deepEqual(after.summaries, before.summaries.filter(item => item.id !== "retained-draft"));
  assert.deepEqual(after.definitions, before.definitions.filter(([id]) => id !== "retained-draft"));
  assert.deepEqual(after.templates, before.templates); assert.deepEqual(after.facts, before.facts);
  const commands = await page.evaluate(commandList("DELETE_DRAFT"));
  assert.equal(commands.length, 1); assert.equal(commands[0].contestId, "retained-draft"); assert.equal(commands[0].expectedVersion, 1);
  assert.equal("definition" in commands[0], false); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
  await desktopEvidence(page, "draft-delete-confirmed-overview");
});

test("Delete draft is absent for unsaved forms, active, upcoming, awaiting and finalized competitions", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "Only local form");
  assert.equal(await page.evaluate(hasDelete), false); assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Discard draft')"), true);
  await page.evaluate(clickText("Discard draft")); await page.wait("!document.querySelector('form')");
  for (const [id, expected] of [["active", "October Team Sprint"], ["upcoming", "November Sprint"], ["ended", "Completed October Sprint"], ["finished", "September Team Sprint"]]) {
    await page.evaluate(`window.__competitionQA.navigate('/competition-setup?contestId=${id}');window.__competitionQA.remountWorkspace('${id}');true`);
    await page.wait(`Boolean(document.querySelector('section[aria-label="'+${JSON.stringify(id === 'finished' ? 'Results: ' : 'Competition: ')}+${JSON.stringify(expected)}+'"]'))&&!document.querySelector('.competition[aria-busy=true]')`);
    assert.equal(await page.evaluate(hasDelete), false, `${id} cannot offer Delete draft`);
  }
  assert.equal((await page.evaluate(commandList("DELETE_DRAFT"))).length, 0);
});

test("Draft deletion rejects stale versions and a concurrent activation without dropping local edits", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const flag of ["forceConflict", "forceDeleteActivation"]) {
    const page = await launch("setup", t); await openSavedDraft(page);
    await page.evaluate(inputValue('input[data-competition-path="name"]', "Keep these local changes"));
    const before = await page.evaluate("window.__competitionQA.inspect()");
    await page.evaluate(`window.__competitionQA.${flag}=true;true`); await page.evaluate(clickText("Delete draft"));
    await page.wait("Boolean(document.querySelector('[role=alert]'))&&/changed|phase/i.test(document.querySelector('[role=alert]').textContent)");
    assert.equal(await page.evaluate("document.querySelector('input[data-competition-path=name]').value"), "Keep these local changes");
    assert.equal(await page.evaluate("window.__competitionQA.applied"), 0);
    assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.some(item=>item.id==='retained-draft')"), true);
    assert.deepEqual(await page.evaluate("window.__competitionQA.inspect().facts"), before.facts);
    assert.deepEqual(await page.evaluate("window.__competitionQA.inspect().templates"), before.templates);
    assert.equal((await page.evaluate(commandList("DELETE_DRAFT"))).length, 1);
    await page.dispose();
  }
});

test("Lost Delete draft acknowledgement recovers the original command after its row and detail disappear", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await openSavedDraft(page);
  await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Delete draft")); await page.wait("document.body.innerText.includes('Check original request')");
  const first = (await page.evaluate(commandList("DELETE_DRAFT")))[0];
  await page.evaluate("window.__competitionQA.remountWorkspace('retained-draft');true");
  await page.wait("Boolean(document.querySelector('[aria-label=\"Earlier competition draft request\"]'))&&!document.querySelector('form')");
  assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Draft competitions\"]')?.textContent.includes('Retained custom dates')||false"), false);
  assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.some(item=>item.id==='retained-draft')"), false);
  await desktopEvidence(page, "draft-delete-missing-record-recovery");
  await page.evaluate(clickText("Check original draft request")); await page.wait("document.body.innerText.includes('Draft deleted. Activity and Results are unchanged.')&&!document.querySelector('[aria-label=\"Earlier competition draft request\"]')");
  const commands = await page.evaluate(commandList("DELETE_DRAFT")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], first); assert.deepEqual(commands[1], first);
  assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='New competition'&&!button.disabled)"), true);
});

test("A pending Delete draft sends once and a late acknowledgement cannot clear a newer form after recovery", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await openSavedDraft(page);
  await page.evaluate("(()=>{const send=window.fetch;window.fetch=async(input,init={})=>{const url=new URL(String(input),location.origin);if((init.method||'GET')==='GET'&&url.pathname==='/api/competitions'&&!url.search)await new Promise(resolve=>setTimeout(resolve,300));return send(input,init)};return true})()");
  await page.evaluate("window.__competitionQA.holdAckAction='DELETE_DRAFT';true"); await page.evaluate(clickText("Delete draft")); await page.wait("typeof window.__competitionQA.finishCommandAck==='function'");
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(button=>/^Deleting/.test(button.textContent)&&button.disabled)"), true);
  await page.evaluate("[...document.querySelectorAll('button')].find(button=>/^Deleting/.test(button.textContent)).click();true");
  assert.equal((await page.evaluate(commandList("DELETE_DRAFT"))).length, 1);
  await page.evaluate("window.__competitionQA.remountWorkspace();true"); await page.wait(hasOriginalDraftRecovery);
  await page.evaluate(clickText("Check original draft request")); await page.wait("document.body.innerText.includes('Draft deleted. Activity and Results are unchanged.')&&!document.querySelector('[aria-label=\"Earlier competition draft request\"]')");
  t.diagnostic(`Delete terminal action readiness: ${JSON.stringify(await page.evaluate("({newButton:[...document.querySelectorAll('button')].filter(button=>button.textContent.trim()==='New competition').map(button=>({disabled:button.disabled,connected:button.isConnected})),form:Boolean(document.querySelector('form')),recovery:window.__competitionQA.drafts.read('competitions','drafts:recovery-context')?.value,requests:window.__competitionQA.requests.map(item=>item.url)})"))}`);
  await page.wait("[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='New competition'&&!button.disabled)");
  await newDraft(page, "Newer draft after confirmed deletion"); await chooseCalls(page);
  const retained = await page.evaluate("({context:window.__competitionQA.drafts.read('competitions','workspace:new-context'),form:window.__competitionQA.drafts.read('competitions',window.__competitionQA.drafts.read('competitions','workspace:new-context').value.activeKey)})");
  await page.evaluate("window.__competitionQA.finishCommandAck();true"); await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await page.evaluate("document.querySelector('input[data-competition-path=name]').value"), "Newer draft after confirmed deletion");
  assert.deepEqual(await page.evaluate("({context:window.__competitionQA.drafts.read('competitions','workspace:new-context'),form:window.__competitionQA.drafts.read('competitions',window.__competitionQA.drafts.read('competitions','workspace:new-context').value.activeKey)})"), retained);
  assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
  const commands = await page.evaluate(commandList("DELETE_DRAFT")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]);
});

test("An accepted earlier Save draft reports current Deleted on recovery instead of reopening a removed identity", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await openSavedDraft(page);
  await page.evaluate(inputValue('input[data-competition-path="name"]', "Saved then deleted elsewhere"));
  await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Save draft")); await page.wait("document.body.innerText.includes('Check original request')");
  await page.evaluate("window.__competitionQA.deleteDraftElsewhere();window.__competitionQA.remountWorkspace('retained-draft');true"); await page.wait(hasOriginalDraftRecovery);
  await page.evaluate(clickText("Check original draft request")); await page.wait("document.body.innerText.includes('Draft deleted. Activity and Results are unchanged.')&&!document.querySelector('form')");
  assert.equal(await page.evaluate("document.body.innerText.includes('Saved then deleted elsewhere')"), false);
  assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.some(item=>item.id==='retained-draft')"), false);
  const saves = await page.evaluate(commandList("SAVE_DRAFT")); assert.equal(saves.length, 2); assert.deepEqual(saves[0], saves[1]);
  assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
});

test("A departed Admin's delayed Delete draft cannot alter a different actor's new draft or recovery state", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await openSavedDraft(page);
  await page.evaluate("window.__competitionQA.holdAckAction='DELETE_DRAFT';true"); await page.evaluate(clickText("Delete draft")); await page.wait("typeof window.__competitionQA.finishCommandAck==='function'");
  await page.evaluate("(()=>{const q=window.__competitionQA;q.context={...q.context,user:{...q.context.user,id:'other-admin'}};window.dispatchEvent(new Event('qa:identity'));return true})()");
  await page.wait("Boolean(document.querySelector('[aria-label=\"Current competition\"]'))&&!document.querySelector('form')");
  assert.equal(await page.evaluate(hasOriginalDraftRecovery), false);
  await newDraft(page, "Other Admin working draft"); await chooseCalls(page);
  const newer = await page.evaluate("window.__competitionQA.drafts.read('competitions','workspace:new-context')");
  await page.evaluate("window.__competitionQA.finishCommandAck();true"); await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await page.evaluate("document.querySelector('input[data-competition-path=name]').value"), "Other Admin working draft");
  assert.deepEqual(await page.evaluate("window.__competitionQA.drafts.read('competitions','workspace:new-context')"), newer);
  assert.equal(await page.evaluate("document.body.innerText.includes('Draft deleted. Activity and Results are unchanged.')"), false);
});

test("The complete Results index serves old and recent finalized competitions to nonparticipant Reps and non-Rep Admins", browserOptions, async t => {
  if (!browserReady(t)) return;
  for (const role of ["nonparticipantRep", "normal"]) {
    const page = await launch("results", t, role); await page.wait("document.querySelectorAll('[aria-label=\"Competition results\"] .competition__record-list li').length===6");
    assert.deepEqual(await page.evaluate(resultRows), ["Outside after", "Sunday result", "Cross-week result", "Monday result", "Outside before", "September Team Sprint"]);
    assert.deepEqual(await page.evaluate("[...document.querySelectorAll('.competition__workspace-tabs [role=tab]')].map(item=>item.textContent.trim())"), ["Leaderboard", "Results"]);
    assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Competition results\"]').textContent.includes('Never activated last week')"), false);
    assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Competition results\"]').textContent.includes('Cancelled last week')"), false);
    assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Competition results\"]').textContent.includes('Completed October Sprint')"), false);
    assert.equal(await page.evaluate("window.__competitionQA.requests.some(item=>item.method==='GET'&&item.url.split('?')[0]==='/api/competitions')"), false, "No complete board is preloaded for the index");
    await desktopEvidence(page, `complete-results-index-${role}`);
    await page.evaluate(viewResult("September Team Sprint")); await page.wait("Boolean(document.querySelector('[aria-label=\"Results: September Team Sprint\"]'))");
    const board = await page.evaluate("(()=>{const board=document.querySelector('[aria-label=\"Results: September Team Sprint\"]');return {rows:board.querySelectorAll('.competition__board tbody tr').length,text:board.textContent,points:board.querySelectorAll('button[aria-label^=\"View points for\"]').length}})()");
    assert.equal(board.rows, 5); assert.match(board.text, /Sam Carter/); assert.match(board.text, /1025\.5/);
    assert.equal(board.points, role === "normal" ? 5 : 0);
    assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(button=>['Save rules as template','Activate','Deactivate','Delete draft'].includes(button.textContent.trim()))"), false);
    const detailRequests = await page.evaluate("window.__competitionQA.requests.filter(item=>item.url.startsWith('/api/competitions?contestId=')).map(item=>item.url)");
    assert.equal(detailRequests.length, 1); assert.equal(detailRequests[0], "/api/competitions?contestId=finished");
    await desktopEvidence(page, `complete-results-selected-old-${role}`); await page.dispose();
  }
});

test("Results loading distinguishes empty, failed and stale index reads and retries without replacing Current or Last week", browserOptions, async t => {
  if (!browserReady(t)) return;
  const empty = await launch("results", t, "resultsEmpty"); await empty.wait("document.body.innerText.includes('No finalized results yet.')");
  assert.equal(await empty.evaluate("Boolean(document.querySelector('[role=alert]'))"), false); assert.deepEqual(await empty.evaluate(resultRows), []); await empty.dispose();
  const failed = await launch("results", t, "resultsOffline"); await failed.wait("document.body.innerText.includes('Results could not be loaded.')");
  assert.equal(await failed.evaluate("document.body.innerText.includes('No finalized results yet.')"), false);
  await failed.evaluate("window.__competitionQA.failResultsRead=false;true"); await failed.evaluate(clickSelector('button[aria-label="Refresh results"]'));
  await failed.wait("document.querySelectorAll('[aria-label=\"Competition results\"] .competition__record-list li').length===6");
  await failed.evaluate("window.__competitionQA.failResultsRead=true;true"); await failed.evaluate(clickSelector('button[aria-label="Refresh results"]'));
  await failed.wait("document.body.innerText.includes('Previously loaded results may be stale.')");
  assert.equal((await failed.evaluate(resultRows)).length, 6); assert.equal(await failed.evaluate("document.body.innerText.includes('No finalized results yet.')"), false);
  await failed.evaluate(tab("Leaderboard")); await failed.wait("Boolean(document.querySelector('[aria-label=\"Current competition standings\"]'))||Boolean(document.querySelector('.competition__board'))");
  await failed.evaluate(tab("Last week")); await failed.wait("Boolean(document.querySelector('[aria-label=\"Results: Monday result\"]'))");
  assert.equal(await failed.evaluate("document.querySelectorAll('[aria-label^=\"Results: \" ]').length"), 3);
  assert.equal(await failed.evaluate("document.body.innerText.includes('Outside after')"), false);
});

test("Results list keyboard selection reveals preserved detail and limits point disclosures to own or Admin", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("results", t, "rep");
  await page.wait("Boolean(document.querySelector('button[aria-label=\"View results for September Team Sprint\"]:not(:disabled)'))");
  await page.evaluate("(()=>{const q=window.__competitionQA;q.keyboardEvents=[];for(const type of ['keydown','keyup','click'])document.addEventListener(type,event=>q.keyboardEvents.push({type,trusted:event.isTrusted,key:event.key,target:event.target?.getAttribute('aria-label'),active:document.activeElement?.getAttribute('aria-label')}));document.querySelector('button[aria-label=\"View results for September Team Sprint\"]').focus();return true})()");
  t.diagnostic(`Results keyboard readiness: ${JSON.stringify(await page.evaluate("({disabled:document.querySelector('button[aria-label=\"View results for September Team Sprint\"]').disabled,active:document.activeElement?.getAttribute('aria-label'),loading:document.querySelector('[aria-label=\"Competition results\"]').getAttribute('aria-busy')})"))}`);
  await page.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
  await page.cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  t.diagnostic(`Results dispatched keyboard events: ${JSON.stringify(await page.evaluate("window.__competitionQA.keyboardEvents"))}`);
  await page.wait("Boolean(document.querySelector('[aria-label=\"Results: September Team Sprint\"]'))");
  assert.equal(await page.evaluate("document.activeElement?.getAttribute('aria-label')"), "Competition Results");
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='All results')"), true);
  assert.deepEqual(await page.evaluate("[...document.querySelectorAll('button[aria-label^=\"View points for\"]')].map(item=>item.getAttribute('aria-label'))"), ["View points for Sam Carter"]);
  await points(page); assert.equal(await page.evaluate("document.querySelector('dialog[open]').textContent.includes('Individual override')"), true);
  await page.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await page.cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await page.wait("!document.querySelector('dialog[open]')"); assert.equal(await page.evaluate("document.activeElement?.getAttribute('aria-label')"), "View points for Sam Carter");
  await desktopEvidence(page, "complete-results-own-detail-keyboard");
});

test("Rapid Results selection fences an old preserved board and a departed actor's delayed detail", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("results", t);
  await page.wait("Boolean(document.querySelector('button[aria-label=\"View results for September Team Sprint\"]'))");
  await page.evaluate("window.__competitionQA.holdResultReadId='finished';true"); await page.evaluate(viewResult("September Team Sprint")); await page.wait("typeof window.__competitionQA.heldResultReleases.finished==='function'");
  await page.evaluate(clickText("All results")); await page.wait("Boolean(document.querySelector('button[aria-label=\"View results for Sunday result\"]'))&&!document.querySelector('[aria-label=\"Competition results\"][aria-busy=true]')");
  await page.evaluate(viewResult("Sunday result")); await page.wait("Boolean(document.querySelector('[aria-label=\"Results: Sunday result\"]'))");
  await page.evaluate("window.__competitionQA.heldResultReleases.finished();true"); await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Results: September Team Sprint\"]'))"), false);
  assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Results: Sunday result\"]'))"), true);
  await page.evaluate(clickText("All results")); await page.wait("Boolean(document.querySelector('button[aria-label=\"View results for September Team Sprint\"]'))&&!document.querySelector('[aria-label=\"Competition results\"][aria-busy=true]')");
  await page.evaluate("window.__competitionQA.heldResultReleases.finished=null;window.__competitionQA.holdResultReadId='finished';true"); await page.evaluate(viewResult("September Team Sprint")); await page.wait("typeof window.__competitionQA.heldResultReleases.finished==='function'");
  await page.evaluate("(()=>{const q=window.__competitionQA;q.context={...q.context,user:{...q.context.user,id:'other-admin'}};window.dispatchEvent(new Event('qa:identity'));return true})()");
  await page.wait("!document.querySelector('[aria-label=\"Results: September Team Sprint\"]')");
  await page.evaluate("window.__competitionQA.heldResultReleases.finished();true"); await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await page.evaluate("Boolean(document.querySelector('[aria-label=\"Results: September Team Sprint\"]'))"), false);
  assert.equal(await page.evaluate("Boolean(document.querySelector('dialog[open]'))"), false);
});


test("Original Delete acceptance arriving before a remounted replay unlocks recovery without clearing the next draft", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await openSavedDraft(page);
  await page.evaluate(`(()=>{const q=window.__competitionQA,send=window.fetch;let count=0;q.releaseDraftDelete=[];q.draftDeleteReceipts=[];window.fetch=async(input,init={})=>{const response=await send(input,init);if(init.method==='POST'&&JSON.parse(init.body).action==='DELETE_DRAFT'){const index=count++;q.draftDeleteReceipts[index]=await response.clone().json();await new Promise(resolve=>{q.releaseDraftDelete[index]=resolve})}return response};return true})()`);
  await page.evaluate(clickText("Delete draft")); await page.wait("typeof window.__competitionQA.releaseDraftDelete[0]==='function'");
  await page.evaluate("window.__competitionQA.remountWorkspace();true"); await page.wait(hasOriginalDraftRecovery);
  await page.evaluate(clickText("Check original draft request")); await page.wait("typeof window.__competitionQA.releaseDraftDelete[1]==='function'");
  const receipts = await page.evaluate("window.__competitionQA.draftDeleteReceipts");
  assert.equal(receipts[0].replayed, false); assert.equal(receipts[1].replayed, true); assert.equal(receipts[1].current.state, "DELETED");
  await page.evaluate("window.__competitionQA.releaseDraftDelete[0]();true");
  await page.wait("!document.querySelector('[aria-label=\"Earlier competition draft request\"]')&&[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='New competition'&&!button.disabled)");
  await newDraft(page, "Started after authoritative Delete acknowledgement"); await chooseCalls(page);
  const newKey = await page.evaluate("window.__competitionQA.drafts.read('competitions','workspace:new-context').value.activeKey");
  const newer = await page.evaluate(`window.__competitionQA.drafts.read('competitions',${JSON.stringify(newKey)})`);
  await page.evaluate("window.__competitionQA.releaseDraftDelete[1]();true"); await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await page.evaluate("document.querySelector('input[data-competition-path=name]').value"), "Started after authoritative Delete acknowledgement");
  assert.deepEqual(await page.evaluate(`window.__competitionQA.drafts.read('competitions',${JSON.stringify(newKey)})`), newer);
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','drafts:recovery-context')?.value.recovery||null"), null);
  assert.equal(await page.evaluate(hasOriginalDraftRecovery), false); assert.equal(await page.evaluate("window.__competitionQA.applied"), 1);
  const commands = await page.evaluate(commandList("DELETE_DRAFT")); assert.equal(commands.length, 2); assert.deepEqual(commands[0], commands[1]);
});

test("Delete recovery retains a newer origin revision for explicit inspection without offering resurrection", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await openSavedDraft(page);
  await page.evaluate("window.__competitionQA.holdAckAction='DELETE_DRAFT';true"); await page.evaluate(clickText("Delete draft")); await page.wait("typeof window.__competitionQA.finishCommandAck==='function'");
  const newerRevision = await page.evaluate("(()=>{const q=window.__competitionQA,entry=q.drafts.read('competitions','retained-draft'),value=structuredClone(entry.value);value.definition.name='Newer changes preserved for inspection';value.pending=null;return q.drafts.write('competitions','retained-draft','1','competition',value)})()");
  await page.evaluate("window.__competitionQA.remountWorkspace();true"); await page.wait(hasOriginalDraftRecovery);
  await page.evaluate(clickText("Check original draft request")); await page.wait("Boolean(document.querySelector('[aria-label=\"Retained competition draft\"]'))");
  await page.evaluate(clickText("Inspect retained draft"));
  assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Retained competition draft\"]').textContent.includes('Newer changes preserved for inspection')"), true);
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','retained-draft').revision"), newerRevision);
  assert.equal(await page.evaluate("[...document.querySelectorAll('button')].some(button=>/restore|copy as new/i.test(button.textContent))"), false);
  await page.evaluate("window.__competitionQA.finishCommandAck();true"); await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','retained-draft').revision"), newerRevision);
  assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.some(item=>item.id==='retained-draft')"), false);
  await desktopEvidence(page, "draft-delete-newer-retained-origin");
  await page.evaluate(clickText("Discard retained draft")); await page.wait("!document.querySelector('[aria-label=\"Retained competition draft\"]')");
  assert.equal(await page.evaluate("window.__competitionQA.drafts.read('competitions','retained-draft')"), null);
});


test("A failed preserved result read stays unavailable rather than showing an empty board or a different competition", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("results", t);
  await page.wait("Boolean(document.querySelector('button[aria-label=\"View results for September Team Sprint\"]'))");
  await page.evaluate("window.__competitionQA.failRead=true;true"); await page.evaluate(viewResult("September Team Sprint"));
  await page.wait("Boolean(document.querySelector('[role=alert]'))&&document.body.innerText.includes('Synthetic read unavailable.')");
  assert.equal(await page.evaluate("Boolean(document.querySelector('.competition__board'))"), false);
  assert.equal(await page.evaluate("document.body.innerText.includes('No finalized results yet.')"), false);
  assert.equal(await page.evaluate("document.body.innerText.includes('No accepted activity yet.')"), false);
  assert.equal(await page.evaluate("document.body.innerText.includes('October Team Sprint')"), false);
  await page.evaluate("window.__competitionQA.failRead=false;true"); await page.evaluate(clickText("Try again"));
  await page.wait("Boolean(document.querySelector('[aria-label=\"Results: September Team Sprint\"] .competition__board'))");
  assert.equal(await page.evaluate("document.querySelector('[aria-label=\"Results: September Team Sprint\"] .competition__board tbody').rows.length"), 5);
  await desktopEvidence(page, "complete-results-detail-recovered");
});

test("A delayed Results index from a departed actor cannot install stale list state or context errors", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("results", t);
  await page.wait("document.querySelectorAll('[aria-label=\"Competition results\"] .competition__record-list li').length===6");
  await page.evaluate("window.__competitionQA.holdResultsRead=true;true"); await page.evaluate(clickSelector('button[aria-label="Refresh results"]')); await page.wait("typeof window.__competitionQA.finishResultsRead==='function'");
  await page.evaluate("(()=>{const q=window.__competitionQA;q.context={...q.context,user:{...q.context.user,id:'other-admin'}};window.dispatchEvent(new Event('qa:identity'));return true})()");
  await page.wait("document.querySelectorAll('[aria-label=\"Competition results\"] .competition__record-list li').length===6&&!document.querySelector('[aria-label=\"Competition results\"][aria-busy=true]')");
  const refreshed = await page.evaluate(resultRows);
  await page.evaluate("window.__competitionQA.finishResultsRead();true"); await page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.deepEqual(await page.evaluate(resultRows), refreshed);
  assert.equal(await page.evaluate("Boolean(document.querySelector('[role=alert]'))"), false);
  assert.equal(await page.evaluate("Boolean(document.querySelector('.competition__board'))"), false);
  assert.equal(await page.evaluate("Boolean(document.querySelector('dialog[open]'))"), false);
});


test("A new draft's accepted Save reconciles globally into its saved identity rather than a ghost seed or duplicate creation", browserOptions, async t => {
  if (!browserReady(t)) return; const page = await launch("setup", t); await newDraft(page, "First accepted new competition"); await chooseCalls(page);
  const seedKey = await page.evaluate("window.__competitionQA.drafts.read('competitions','workspace:new-context').value.activeKey");
  await page.evaluate("window.__competitionQA.lostAck=true;true"); await page.evaluate(clickText("Save draft")); await page.wait("document.body.innerText.includes('Check original request')");
  assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.filter(item=>item.name==='First accepted new competition').length"), 1);
  // Select an already-known record without using the new, unacknowledged ID.
  await page.evaluate("window.__competitionQA.remountWorkspace('active');true"); await page.wait(hasOriginalDraftRecovery);
  await page.evaluate(clickText("Check original draft request"));
  await page.wait("Boolean(document.querySelector('input[data-competition-path=name]'))&&document.querySelector('input[data-competition-path=name]').value==='First accepted new competition'&&!document.body.innerText.includes('Check original draft request')");
  assert.equal(await page.evaluate(`window.__competitionQA.drafts.read('competitions',${JSON.stringify(seedKey)})`), null);
  assert.equal(await page.evaluate(`window.__competitionQA.drafts.read('competitions','workspace:new-context')?.value.seeds.some(item=>item.key===${JSON.stringify(seedKey)})||false`), false);
  await page.evaluate(inputValue('input[data-competition-path="name"]', "Updated same accepted competition")); await page.evaluate(clickText("Save draft"));
  await page.wait("[...document.querySelectorAll('button')].some(button=>button.textContent.trim()==='Activate'&&!button.disabled)");
  const saves = await page.evaluate(commandList("SAVE_DRAFT")); assert.equal(saves.length, 3); assert.deepEqual(saves[0], saves[1]);
  assert.equal(saves[2].contestId, "saved-1"); assert.equal(saves[2].expectedVersion, 1);
  assert.equal(await page.evaluate("window.__competitionQA.inspect().summaries.filter(item=>item.id.startsWith('saved-')).length"), 1);
  assert.equal(await page.evaluate("window.__competitionQA.applied"), 2);
});
