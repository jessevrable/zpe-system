import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(appDir, "package.json"));
const esbuild = createRequire(require.resolve("tsx"))("esbuild");
const browserPath = [process.env.ZPE_BROWSER_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((candidate) => candidate && existsSync(candidate));
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
after(() => esbuild.stop());

const entry = `
import React from "react";
import { createRoot } from "react-dom/client";
import { AdminHome } from "./src/home-admin/admin-home";
const today = "2026-11-06";
const base = { id: "rep-one", name: "Avery Jordan", activity: "available", positionName: "Producer",
  periodTotals: { calls: 80, quotes: 4, policies: 2, sai: 3, households: 2 },
  monthSai: 12, monthHouseholds: 7, monthGoal: 40, goalStatus: "available",
  projectedFinish: 36, projectionContext: "2026-11-05", eligibleDays: 1, callTarget: 80,
  calendarStatus: "available", todayEligible: true, pyramidDayEligible: true, pyramidEarned: true,
  pyramid: [{ key: "calls", label: "Calls", actual: 80, target: 80, met: true },
    { key: "quotes", label: "Quotes", actual: 4, target: 7, met: false },
    { key: "policies", label: "Policies", actual: 2, target: 2, met: true },
    { key: "talk", label: "Talk time", actual: 90, target: 140, met: false }],
  recent: [{ repId: "rep-one", repName: "Avery Jordan", date: today,
    calls: 80, quotes: 4, policies: 2, sai: 3, households: 2 }], calendarNotes: [] };
window.__qa = { mode: "normal", requests: [], competition: "active" };
window.fetch = async (input, options) => {
  const url = new URL(String(input), location.href), period = url.searchParams.get("period") ?? "today";
  if (url.pathname === "/api/competitions/leaderboard") return { ok: false, json: async () => ({ ok: false }) };
  const selected = url.searchParams.get("repId");
  window.__qa.requests.push({ period, selected });
  await new Promise((resolve) => setTimeout(resolve, 20));
  if (options?.signal?.aborted) throw new Error("aborted");
  if (window.__qa.mode === "failure") return { ok: false, json: async () => ({ ok: false }) };
  const zeroQuotes = window.__qa.mode === "zero";
  const current = zeroQuotes ? { ...base, periodTotals: { ...base.periodTotals, quotes: 0 },
    recent: base.recent.map((entry) => ({ ...entry, quotes: 0 })) } : base;
  const range = { key: period, label: period === "yesterday" ? "Yesterday" : period === "week" ? "This week" : "Today",
    start: period === "yesterday" ? "2026-11-05" : period === "week" ? "2026-11-02" : today,
    end: period === "yesterday" ? "2026-11-05" : today, today };
  const scope = { userId: "admin", agencyId: "agency", today, period };
  if (selected) return { ok: true, json: async () => ({ ok: true, scope: { ...scope, repId: selected },
    range, rep: { ...current, privatePlanning: "SECRET PRIVATE PLAN" } }) };
  const complete = window.__qa.mode !== "partial";
  return { ok: true, json: async () => ({ ok: true, scope, range,
    roster: [{ id: base.id, displayName: base.name }],
    coverage: { complete, expected: 1, read: complete ? 1 : 0 },
    team: complete ? current.periodTotals : null,
    policiesPerQuote: complete && !zeroQuotes ? 50 : null, saiPerQuote: complete && !zeroQuotes ? .75 : null,
    reps: complete ? [current] : [{ ...current, activity: "unavailable", periodTotals: null,
      monthSai: null, monthHouseholds: null, recent: [] }],
    recent: complete ? current.recent : [] }) };
};
createRoot(document.getElementById("root")).render(<AdminHome />);
`;

async function waitFor(evaluate, expression, label) {
  for (let attempt = 0; attempt < 120; attempt++) {
    if (await evaluate(expression)) return;
    await delay(60);
  }
  throw new Error(`Timed out waiting for ${label}`);
}

test("Admin Home switches scoped Rep and period, protects incomplete data and recovers from failure", { timeout: 120000 }, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Chrome/Edge and Node WebSocket.");
  const fixture = mkdtempSync(path.join(os.tmpdir(), "zpe-home-admin-browser-"));
  await esbuild.build({ stdin: { contents: entry, resolveDir: appDir, sourcefile: "home-admin-qa.tsx", loader: "tsx" },
    bundle: true, platform: "browser", format: "iife", target: "es2022", outfile: path.join(fixture, "bundle.js"),
    define: { "process.env.NODE_ENV": '"production"' }, plugins: [{ name: "home-admin-fixture", setup(build) {
      build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
      build.onResolve({ filter: /^\.\.\/auth$/ }, () => ({ path: "auth", namespace: "qa" }));
      build.onResolve({ filter: /leaderboard-api-client$/ }, () => ({ path: "competition", namespace: "qa" }));
      build.onResolve({ filter: /use-home-projection-clock$/ }, () => ({ path: "clock", namespace: "qa" }));
      build.onResolve({ filter: /\.module\.css$/ }, () => ({ path: "styles", namespace: "qa" }));
      build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({ contents: name === "link"
        ? 'import React from "react"; export default function Link({href,children,...props}) { return React.createElement("a",{href,...props},children); }'
        : name === "auth" ? 'const state={kind:"authenticated",context:{role:"ADMIN",user:{id:"admin",agencyId:"agency",displayName:"Howie"},capabilities:[]}};export function useAuthSession(){return {state};}'
        : name === "competition" ? 'export async function loadCompetitionLeaderboard(){const row={repId:"rep-one",displayName:"Avery Jordan",rank:1,total:{numerator:"920",denominator:"1"},metricTotals:{}};return {isAdmin:true,userId:window.__qa.competition==="foreign"?"other":"admin",agencyId:"agency",today:"2026-11-06",current:window.__qa.competition==="none"?null:{summary:{name:"Stack days. Climb together.",startDate:"2026-11-02",endDate:"2026-11-08"},board:{status:"COMPUTABLE",hasAcceptedInputs:true,rows:[row]}}};}'
        : name === "clock" ? 'export function useHomeProjectionClock(){return new Date("2026-11-06T16:00:00Z");}'
        : 'export default new Proxy({}, {get:(_target,key)=>String(key)});', loader: "js", resolveDir: appDir }));
    } }] });
  writeFileSync(path.join(fixture, "index.html"), '<!doctype html><html><body><div id="root"></div><script src="/bundle.js"></script></body></html>');
  const server = http.createServer((request, response) => {
    const file = request.url === "/bundle.js" ? "bundle.js" : "index.html";
    response.setHeader("content-type", file.endsWith(".js") ? "application/javascript" : "text/html");
    response.end(readFileSync(path.join(fixture, file)));
  });
  const sockets = new Set();
  server.on("connection", (socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const profile = mkdtempSync(path.join(fixture, "profile-"));
  const browser = spawn(browserPath, ["--headless=new", "--disable-gpu", "--no-first-run",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, `http://127.0.0.1:${port}/`],
  { windowsHide: true, stdio: "ignore" });
  let ws;
  t.after(async () => { try { ws?.close(); } catch { /* closed */ }
    browser.kill(); for (const socket of sockets) socket.destroy();
    server.closeAllConnections(); await new Promise((resolve) => server.close(resolve)); });
  let debugPort;
  for (let attempt = 0; attempt < 250 && !debugPort; attempt++) {
    try { debugPort = Number(readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); }
    catch { await delay(100); }
  }
  if (!debugPort) throw new Error("Browser DevTools port unavailable.");
  let page;
  for (let attempt = 0; attempt < 100 && !page; attempt++) {
    const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
    page = tabs.find((tab) => tab.type === "page" && tab.url.startsWith(`http://127.0.0.1:${port}`));
    if (!page) await delay(100);
  }
  if (!page) throw new Error("Browser page unavailable.");
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (event) => { const result = JSON.parse(event.data);
    if (!result.id || !pending.has(result.id)) return;
    const { resolve, reject } = pending.get(result.id); pending.delete(result.id);
    if (result.error) reject(new Error(JSON.stringify(result.error))); else resolve(result.result); };
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId; pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => { const result = await cdp("Runtime.evaluate", { expression,
    awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value; };
  await cdp("Page.enable");
  await waitFor(evaluate, 'document.body?.innerText?.includes("Team activity")', "team overview");
  await waitFor(evaluate, 'document.body?.innerText?.includes("The weekly race.")', "authorized active competition");
  assert.equal(await evaluate('window.__qa.requests[0].period'), "week");
  assert.equal(await evaluate('document.body.innerText.includes("80")'), true);
  assert.equal(await evaluate('document.querySelector(".table").innerText.includes("2 policies / 4 quotes")'), true);
  assert.equal(await evaluate('document.querySelector(".table").innerText.includes("3 SAI / 4 quotes")'), true);
  await evaluate('(()=>{const x=document.querySelector("select[aria-label=\\"Show Reps\\"]");x.value="empty";x.dispatchEvent(new Event("change",{bubbles:true}));return true;})()');
  await waitFor(evaluate, 'document.body.innerText.includes("No Reps match this view.")', "fact-based Rep filter");
  assert.equal(await evaluate('document.body.innerText.includes("80")'), true, "display filter never changes team totals");
  await evaluate('(()=>{const x=document.querySelector("select[aria-label=\\"Show Reps\\"]");x.value="all";x.dispatchEvent(new Event("change",{bubbles:true}));return true;})()');
  await waitFor(evaluate, 'Boolean(document.querySelector(".table button"))', "all Reps restored");
  await evaluate('document.querySelectorAll(".periods button")[1].click();true');
  await waitFor(evaluate, 'window.__qa.requests.some(x=>x.period==="yesterday"&&!x.selected)&&Boolean(document.querySelector(".table button"))', "team yesterday period");
  await evaluate('document.querySelector(".table button").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Rep Home")', "selected Rep Home");
  assert.equal(await evaluate('document.body.innerText.includes("SECRET PRIVATE PLAN")'), false);
  assert.equal(await evaluate('window.__qa.requests.some(x=>x.selected==="rep-one")'), true);
  assert.equal(await evaluate('document.querySelector(".periods") === null'), true);
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.selected).every(x=>x.period==="today")'), true);
  await evaluate('window.__qa.beforeRefresh=window.__qa.requests.filter(x=>x.selected).length;[...document.querySelectorAll("button")].find(x=>x.textContent==="Refresh").click();true');
  await waitFor(evaluate, 'window.__qa.requests.filter(x=>x.selected).length>window.__qa.beforeRefresh&&document.body.innerText.includes("Four paths. One Pyramid.")', "selected Rep refresh");
  assert.equal(await evaluate('document.querySelector(".periods") === null'), true);
  await evaluate('window.dispatchEvent(new Event("zpe:home-default-view"));true');
  await waitFor(evaluate, 'document.body.innerText.includes("Team activity")', "primary Home return");
  assert.equal(await evaluate('document.querySelector(".periods button[aria-current=true]").textContent'), "Yesterday");
  assert.equal(await evaluate('document.querySelectorAll(".periods button").length'), 4);
  assert.equal(await evaluate('document.querySelector("select[aria-label=\\"Home view\\"]").value'), "");
  await evaluate('window.__qa.competition="foreign";[...document.querySelectorAll("button")].find(x=>x.textContent==="Refresh").click();true');
  await waitFor(evaluate, '!document.body.innerText.includes("The weekly race.")', "foreign competition excluded");
  await evaluate('window.__qa.mode="zero";[...document.querySelectorAll("button")].find(x=>x.textContent==="Refresh").click();true');
  await waitFor(evaluate, 'document.querySelector(".table")?.innerText.includes("0 quotes · not computable")', "zero quote protection");
  assert.equal(await evaluate('document.querySelector(".table").innerText.includes("Infinity")'), false);
  await evaluate('window.__qa.mode="partial";[...document.querySelectorAll("button")].find(x=>x.textContent==="Refresh").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Coverage incomplete")', "incomplete coverage");
  assert.equal(await evaluate('document.body.innerText.includes("Team totals are pending")'), true);
  await evaluate('window.__qa.mode="failure";[...document.querySelectorAll("button")].find(x=>x.textContent==="Refresh").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Operating overview unavailable")', "failed read");
  await evaluate('window.__qa.mode="normal";[...document.querySelectorAll("button")].find(x=>x.textContent==="Retry").click();true');
  await waitFor(evaluate, 'document.body.innerText.includes("Team activity")&&document.querySelectorAll(".mobileRep").length===1', "retry recovery");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const mobile = await evaluate('({viewport:document.documentElement.clientWidth,page:document.documentElement.scrollWidth,mobileCards:document.querySelectorAll(".mobileRep").length})');
  assert.ok(mobile.page <= mobile.viewport && mobile.mobileCards === 1, JSON.stringify(mobile));
});
