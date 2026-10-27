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
const appRequire = createRequire(path.join(appDir, "package.json"));
const esbuild = createRequire(appRequire.resolve("tsx"))("esbuild");
const browserPath = [process.env.ZPE_BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((item) => item && existsSync(item));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const entry = String.raw`
import React from "react";
import {createRoot} from "react-dom/client";
import {AgencySetupClient} from "./src/agency-setup/agency-setup-client";
import {PerformanceSetupClient} from "./src/agency-setup/performance-setup-client";
import {PerformanceDraftProvider} from "./src/auth/performance-drafts";
import {SurfaceBrand,SurfaceNavigation} from "./src/august-mvp-shell/shell-navigation";
import {AccountMenu} from "./src/auth/account-menu";
window.__headerQA={navigation:[],signOutRequests:0,signOuts:0,errors:[]};
const person={id:"qa-admin",setupVersion:1,displayName:"Sample Admin",approvedGoogleEmail:"admin@example.com",
  role:"ADMIN",repParticipation:false,accessSetting:"READY_FOR_FIRST_SIGN_IN",state:"ACTIVE",
  provider:{linked:true,status:"LINKED"},repProfile:null,validationIssues:[]};
const setup={users:[person],roles:[],summary:{activeUsers:1,awaitingFirstSignIn:0,inactiveUsers:0,setupIssues:0,activeRepProfiles:0,missingRepSetup:0}};
const performance={positions:[],assignments:{},repGoals:{},targets:{version:0,history:[]},holidays:[],reports:[],
  editorAccess:{positions:false,targets:false,holidays:false,reports:false},
  actuals:{month:"2026-10",today:"2026-10-23",targets:{allstateItems:null,vcItems:null},
    allstate:{items:0,baselineItems:0,coverageDate:null,additions:0,officialReport:false},
    vc:{items:0,coverageDate:null,officialReport:false,mayLagAllstate:false},ownGoal:null}};
window.fetch=async(input)=>new Response(JSON.stringify(String(input)==="/api/agency-setup"?setup:{ok:true,...performance}),
  {status:200,headers:{"content-type":"application/json"}});
const view=new URLSearchParams(location.search).get("view")||"people";
createRoot(document.getElementById("root")).render(React.createElement(PerformanceDraftProvider,null,
  ["home","stats"].includes(view)?React.createElement(React.Fragment,null,
    React.createElement("header",{className:"august-topbar"},React.createElement(SurfaceBrand),
      React.createElement(SurfaceNavigation,{activeId:view==="home"?"home":"repStats"}),
      React.createElement(AccountMenu,{name:"Sample Admin",email:"admin@example.com",busy:false,onSignOut:()=>{}})),
    React.createElement("main",null,React.createElement("h1",null,view==="home"?"Home":"Stats"))):
    view==="people"?React.createElement(AgencySetupClient):React.createElement(PerformanceSetupClient,{mode:view})));
`;

let fixturePromise;
function fixture() {
  fixturePromise ??= (async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "zpe-setup-header-"));
    await esbuild.build({
      stdin: { contents: entry, resolveDir: appDir, sourcefile: "setup-header-fixture.tsx", loader: "tsx" },
      bundle: true, format: "iife", platform: "browser", target: "es2022", outfile: path.join(dir, "bundle.js"),
      loader: { ".module.css": "local-css" }, define: { "process.env.NODE_ENV": '"production"' },
      plugins: [{ name: "synthetic-session", setup(build) {
        build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
        build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: "navigation", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/(\.\.\/)?auth$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onResolve({ filter: /stats\/agency-date-clock$/ }, () => ({ path: "clock", namespace: "qa" }));
        build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({
          loader: "js", resolveDir: appDir,
          contents: name === "link" ? 'import React from "react";export default function Link({children,...props}){return React.createElement("a",props,children);}'
            : name === "navigation" ? 'export function useRouter(){return {push(href){window.__headerQA.navigation.push(href)}}}'
            : name === "clock" ? 'export function useAgencyDateClock(){return new Date("2026-10-23T12:00:00Z")}'
            : `import React from "react";import {AccountMenu} from "./src/auth/account-menu";
              export function useAuthSession(){return {state:{kind:"authenticated",context:{role:"ADMIN",
                user:{id:"qa-admin",agencyId:"qa-agency",displayName:"Sample Admin",email:"admin@example.com"},
                capabilities:["VIEW_AGENCY_SETUP","VIEW_REP_ACTIVITY","AMEND_ACTIVITY","VIEW_REP_OFFICIAL_GOALS","VIEW_AGENCY_ITEM_TOTAL"]}},refreshSession:async()=>{}}}
              export function resolveAuthenticatedPersonalRepContext(){return {kind:"resolved",context:{rep:{id:"qa-rep"}}}}
              export function AuthControls({onSignOutRequest}={}){return React.createElement(AccountMenu,{name:"Sample Admin",email:"admin@example.com",busy:false,
                onSignOut:()=>{window.__headerQA.signOutRequests++;const perform=async()=>{window.__headerQA.signOuts++};if(onSignOutRequest)onSignOutRequest(perform);else void perform();}})}`,
        }));
      } }],
    });
    writeFileSync(path.join(dir, "style.css"), readFileSync(path.join(appDir, "src/app/globals.css")) + "\n" + readFileSync(path.join(dir, "bundle.css")));
    writeFileSync(path.join(dir, "index.html"), '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body><div id="root"></div><script>window.addEventListener("error",e=>window.__headerQA?.errors.push(e.message));</script><script src="/bundle.js"></script></body></html>');
    return dir;
  })();
  return fixturePromise;
}

async function launch(view, t) {
  const dir = await fixture();
  const server = http.createServer((req, res) => {
    const file = req.url === "/style.css" ? "style.css" : req.url === "/bundle.js" ? "bundle.js" : "index.html";
    res.setHeader("content-type", file.endsWith("css") ? "text/css" : file.endsWith("js") ? "application/javascript" : "text/html");
    res.end(readFileSync(path.join(dir, file)));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const profile = mkdtempSync(path.join(dir, "profile-"));
  const browser = spawn(browserPath, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, `${origin}/?view=${view}`], { windowsHide: true, stdio: "ignore" });
  let socket;
  let requestBrowserClose;
  t.after(async () => {
    if (requestBrowserClose && socket?.readyState === WebSocket.OPEN) {
      await Promise.race([requestBrowserClose().catch(() => {}), sleep(500)]);
    }
    const closed = new Promise((resolve) => {
      if (!socket || socket.readyState === WebSocket.CLOSED) return resolve();
      socket.addEventListener("close", resolve, { once: true });
      try { socket.close(); } catch { resolve(); }
    });
    await Promise.race([closed, sleep(500)]);
    browser.kill();
    const stopped = new Promise((resolve) => server.close(resolve));
    server.closeAllConnections();
    await Promise.race([stopped, sleep(1000)]);
  });
  let port;
  for (let attempt = 0; attempt < 250 && !port; attempt++) {
    try { port = Number(readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch { await sleep(100); }
  }
  assert.ok(port, `Browser DevTools unavailable (exit ${browser.exitCode})`);
  let page;
  for (let attempt = 0; attempt < 100 && !page; attempt++) {
    const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    page = tabs.find((item) => item.type === "page" && item.url.startsWith(origin));
    if (!page) await sleep(100);
  }
  assert.ok(page, "Synthetic header page unavailable");
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let nextId = 0;
  const pending = new Map();
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data), request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id); clearTimeout(request.timer);
    if (message.error) request.reject(new Error(JSON.stringify(message.error))); else request.resolve(message.result);
  };
  socket.onclose = () => {
    for (const request of pending.values()) { clearTimeout(request.timer); request.reject(new Error("Synthetic header browser closed")); }
    pending.clear();
  };
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP ${method} timed out`)); }, 25000);
    pending.set(id, { resolve, reject, timer }); socket.send(JSON.stringify({ id, method, params }));
  });
  requestBrowserClose = () => cdp("Browser.close");
  const evaluate = async (expression) => {
    const result = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  for (let attempt = 0; attempt < 200; attempt++) {
    if (await evaluate('Boolean(document.querySelector("header .account-menu__trigger")&&document.querySelector("h1"))')) return { evaluate, cdp };
    await sleep(50);
  }
  throw new Error(`Header did not mount: ${await evaluate('document.body.innerText')}`);
}

const geometry = `(() => {
  const box=(element)=>{const r=element.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,height:r.height,center:r.top+r.height/2}};
  const nav=document.querySelector('.august-nav'), trigger=nav.querySelector('.august-setup-menu__trigger');
  const links=[...nav.children].map(child=>child.matches('.august-setup-menu')?child.querySelector('button'):child);
  const fonts=links.map(link=>{const style=getComputedStyle(link);return {family:style.fontFamily,size:style.fontSize,line:style.lineHeight}});
  const heading=getComputedStyle(document.querySelector('h1'));
  return {bar:box(document.querySelector('.agency-topbar')),nav:box(nav),trigger:box(trigger),links:links.map(box),fonts,
    heading:{family:heading.fontFamily,weight:heading.fontWeight,size:heading.fontSize,line:heading.lineHeight},
    contentFamilies:[...new Set([...document.querySelectorAll('main h1,main h2,main h3,main h4,main strong')].map(element=>getComputedStyle(element).fontFamily))],
    page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth};
})()`;

async function screenshot(cdp, name, clip) {
  const dir = process.env.ZPE_SETUP_HEADER_SCREENSHOT_DIR;
  if (!dir) return;
  mkdirSync(dir, { recursive: true });
  const image = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false, ...(clip ? { clip } : {}) });
  writeFileSync(path.join(dir, name), Buffer.from(image.data, "base64"));
}

test("Setup headers share nav centers, typography and breakpoints with real scoped CSS", { timeout: 180000 }, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const surfaces = [];
  for (const view of ["people", "positions", "settings"]) surfaces.push({ view, ...await launch(view, t) });
  for (const width of [1440, 1180, 1140, 1100, 1024, 760, 390]) {
    const results = [];
    for (const surface of surfaces) {
      await surface.cdp("Emulation.setDeviceMetricsOverride", { width, height: 950, deviceScaleFactor: 1, mobile: width < 600 });
      const result = await surface.evaluate(geometry);
      results.push({ view: surface.view, ...result });
      assert.ok(result.page <= result.viewport, `${surface.view} navigation overflow at ${width}: ${JSON.stringify(result)}`);
      const sameRow = result.links.filter((link) => Math.abs(link.top - result.trigger.top) < 8);
      assert.ok(sameRow.length > 1, `Setup has no peer on its nav row at ${width}`);
      assert.ok(sameRow.every((link) => Math.abs(link.center - result.trigger.center) <= 1),
        `${surface.view} Setup label shifts vertically at ${width}: ${JSON.stringify(result)}`);
      assert.ok(result.fonts.every((font) => JSON.stringify(font) === JSON.stringify(result.fonts[0])),
        `${surface.view} nav typography differs at ${width}: ${JSON.stringify(result.fonts)}`);
      assert.ok(result.contentFamilies.every((family) => family.startsWith("Arial")),
        `${surface.view} content typography differs at ${width}: ${JSON.stringify(result.contentFamilies)}`);
      if (width === 1440 || surface.view === "people" && [1140, 390].includes(width)) {
        await screenshot(surface.cdp, `${surface.view}-${width}.png`);
        if (process.env.ZPE_SETUP_HEADER_SCREENSHOT_DIR) writeFileSync(
          path.join(process.env.ZPE_SETUP_HEADER_SCREENSHOT_DIR, `${surface.view}-${width}-geometry.json`), JSON.stringify(result, null, 2));
      }
    }
    const first = results[0];
    assert.ok(results.every((result) => ["left", "right", "height"].every((key) => Math.abs(result.bar[key] - first.bar[key]) <= 1)),
      `Setup header geometry differs at ${width}: ${JSON.stringify(results)}`);
    assert.ok(results.every((result) => Math.abs(result.nav.top - first.nav.top) <= 1), `Setup wrap point differs at ${width}`);
    assert.ok(results.every((result) => JSON.stringify(result.heading) === JSON.stringify(first.heading)),
      `Setup page-title typography differs at ${width}: ${JSON.stringify(results.map(result=>result.heading))}`);
  }
});

test("shared Setup header keeps hover, touch, keyboard, account and navigation handlers", { timeout: 180000 }, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  for (const view of ["people", "positions", "settings"]) {
    const { evaluate, cdp } = await launch(view, t);
    await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 950, deviceScaleFactor: 1, mobile: false });
    await evaluate(`document.querySelector('.august-setup-menu').dispatchEvent(new PointerEvent('pointerover',{bubbles:true,pointerType:'mouse'}));true`);
    assert.equal(await evaluate(`document.querySelector('.august-setup-menu__trigger').getAttribute('aria-expanded')`), "true");
    await evaluate(`document.querySelector('.august-setup-menu__trigger').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));true`);
    assert.equal(await evaluate(`document.querySelector('.august-setup-menu__trigger').getAttribute('aria-expanded')`), "false");
    await evaluate(`document.querySelector('h1').tabIndex=-1;document.querySelector('h1').focus();document.querySelector('.august-setup-menu').dispatchEvent(new PointerEvent('pointerover',{bubbles:true,pointerType:'touch'}));true`);
    assert.equal(await evaluate(`document.querySelector('.august-setup-menu__trigger').getAttribute('aria-expanded')`), "false");
    await evaluate(`document.querySelector('.august-setup-menu__trigger').click();true`);
    assert.equal(await evaluate(`document.querySelector('.august-setup-menu__trigger').getAttribute('aria-expanded')`), "true");
    await evaluate(`document.querySelector('.august-setup-menu__trigger').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));true`);
    await evaluate(`document.querySelector('h1').tabIndex=-1;document.querySelector('h1').focus();document.querySelector('.august-setup-menu__trigger').focus();true`);
    assert.equal(await evaluate(`document.querySelector('.august-setup-menu__trigger').getAttribute('aria-expanded')`), "true");
    await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    assert.equal(await evaluate('document.activeElement.textContent'), "People");
    assert.notEqual(await evaluate('getComputedStyle(document.activeElement).outlineStyle'), "none");
    await evaluate(`document.querySelector('.august-setup-menu__item').focus();document.querySelector('.account-menu__trigger').click();true`);
    assert.equal(await evaluate('document.activeElement.textContent.trim()'), "Sign Out");
    await evaluate(`document.activeElement.click();true`);
    assert.equal(await evaluate('window.__headerQA.signOutRequests'), 1);
    assert.equal(await evaluate('window.__headerQA.signOuts'), 1);
    assert.deepEqual(await evaluate('window.__headerQA.errors'), []);
  }
});

test("Setup has no arrow or native grey, and pointer hover then click keeps its menu usable", { timeout: 120000 }, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const results = [];
  for (const view of ["home", "people", "stats"]) {
    const { evaluate, cdp } = await launch(view, t);
    await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 950, deviceScaleFactor: 1, mobile: false });
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1400, y: 300 });
    await evaluate(`document.querySelector('h1').tabIndex=-1;document.querySelector('h1').focus();true`);
    const readState = `(() => {const button=document.querySelector('.august-setup-menu__trigger'),style=getComputedStyle(button),
      panel=document.querySelector('.august-setup-menu__items'),rect=button.getBoundingClientRect();return {
      text:button.textContent,childElements:button.children.length,disabled:button.disabled,current:button.getAttribute('aria-current'),
      background:style.backgroundColor,appearance:style.appearance,outline:style.outlineStyle,focusVisible:button.matches(':focus-visible'),
      expanded:button.getAttribute('aria-expanded'),panel:getComputedStyle(panel).display,
      x:rect.left+rect.width/2,y:rect.top+rect.height/2};})()`;
    const idle = await evaluate(readState);
    assert.equal(idle.text, "Setup");
    assert.equal(idle.childElements, 0, "Setup has an unwanted arrow/icon");
    assert.equal(idle.disabled, false);
    assert.equal(idle.appearance, "none");
    assert.equal(idle.background, view === "people" ? "rgb(232, 242, 237)" : "rgba(0, 0, 0, 0)");
    assert.equal(idle.current, view === "people" ? "page" : null);
    await screenshot(cdp, `${view}-setup-idle-desktop.png`, { x: 0, y: 0, width: 1440, height: 72, scale: 1 });
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: idle.x, y: idle.y });
    assert.equal((await evaluate(readState)).expanded, "true", "Hover must open Setup");
    for (const type of ["mousePressed", "mouseReleased"]) {
      await cdp("Input.dispatchMouseEvent", { type, x: idle.x, y: idle.y, button: "left", clickCount: 1 });
    }
    assert.equal((await evaluate(readState)).expanded, "true", "Click after hover must leave Setup open");
    const item = await evaluate(`(()=>{const r=document.querySelector('.august-setup-menu__item').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: item.x, y: item.y });
    assert.equal((await evaluate(readState)).panel, "grid", "Pointer transit into menu must keep it open");
    await screenshot(cdp, `${view}-setup-menu-pointer-desktop.png`);
    await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    assert.equal((await evaluate(readState)).expanded, "false");
    assert.equal(await evaluate(`document.activeElement.matches('.august-setup-menu__trigger')`), true);
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1400, y: 300 });
    await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: idle.x, y: idle.y });
    assert.equal((await evaluate(readState)).expanded, "true", "A new hover after Escape must reopen Setup");
    for (const type of ["mousePressed", "mouseReleased"]) {
      await cdp("Input.dispatchMouseEvent", { type, x: 1400, y: 300, button: "left", clickCount: 1 });
    }
    assert.equal((await evaluate(readState)).expanded, "false", "Outside click must close Setup");
    await evaluate(`document.querySelector('.august-nav a[href="/leaderboard"]').focus();true`);
    await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    assert.equal(await evaluate(`document.activeElement.matches('.august-setup-menu__trigger')`), true,
      "Tab from the preceding navigation link must enter Setup");
    const keyboard = await evaluate(readState);
    assert.equal(keyboard.expanded, "true");
    assert.equal(keyboard.background, "rgb(232, 242, 237)");
    assert.equal(keyboard.focusVisible, true);
    assert.notEqual(keyboard.outline, "none");
    await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    assert.equal(await evaluate('document.activeElement.textContent'), "People");
    assert.deepEqual(await evaluate('window.__headerQA.errors'), []);
    results.push({ view, idle, keyboard });
  }
  if (process.env.ZPE_SETUP_HEADER_SCREENSHOT_DIR) writeFileSync(
    path.join(process.env.ZPE_SETUP_HEADER_SCREENSHOT_DIR, "setup-dropdown-states.json"), JSON.stringify(results, null, 2));
});
