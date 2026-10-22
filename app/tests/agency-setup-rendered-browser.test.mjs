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
const browserPath = [
  process.env.ZPE_BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].find((candidate) => candidate && existsSync(candidate));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const browserTestOptions = { timeout: 120000 };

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
const payload = {users:[admin,manager],roles:[],summary:{activeUsers:1,awaitingFirstSignIn:1,inactiveUsers:0,setupIssues:0,activeRepProfiles:0,missingRepSetup:0}};
const hasPersonalRep = location.search.includes("personal=1");
window.__qa = {requests:[],routerPaths:[],patchAttempts:0,postMode:"duplicate",postAttempts:0,hasPersonalRep};
if(location.pathname==="/" && !location.search.includes("direct=1")) { history.replaceState({page:"before"},"","/before"); history.pushState({page:"setup"},"","/agency-setup"); }
window.addEventListener("popstate",()=>window.__qa.routerPaths.push(location.pathname));
window.fetch = async (input,init={}) => {
  const method = init.method || "GET";
  window.__qa.requests.push({method,body:init.body});
  const json = (body,status) => new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json"}});
  if(method==="GET" && String(input)==="/api/agency-setup") return json(payload,200);
  if(method==="PATCH") {
    window.__qa.patchAttempts++;
    if(window.__qa.patchAttempts===1) return json({reason:"AGENCY_SETUP_UNAVAILABLE"},503);
    const input=JSON.parse(init.body);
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

async function prepareFixture(outDir) {
  await esbuild.build({
    stdin: { contents: entry, resolveDir: appDir, sourcefile: "agency-qa-entry.tsx", loader: "tsx" },
    bundle: true, format: "iife", platform: "browser", target: "es2022",
    outfile: path.join(outDir, "bundle.js"),
    define: { "process.env.NODE_ENV": '"production"' },
    plugins: [{
      name: "synthetic-auth-and-styles",
      setup(build) {
        build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
        build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: "navigation", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/auth$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onResolve({ filter: /\.module\.css$/ }, () => ({ path: "styles", namespace: "qa" }));
        build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({
          contents: name === "link"
            ? 'import React from "react"; export default function Link({href,children,...props}) { return React.createElement("a",{...props,href},children); }'
            : name === "navigation"
              ? 'export function useRouter(){return {push(href){window.__qa.routerPaths.push(href);history.pushState({},"",href);}}}'
            : name === "auth"
              ? 'import React from "react"; export function useAuthSession(){return {state:{kind:"authenticated",context:{role:"ADMIN",user:{id:"qa-admin",agencyId:"qa-agency"}}},refreshSession:async()=>{}}}; export function resolveAuthenticatedPersonalRepContext(){return {kind:window.__qa.hasPersonalRep?"resolved":"protected"};} export function AuthControls({onSignOutRequest}){return React.createElement("button",{type:"button",onClick:()=>onSignOutRequest?.(async()=>{window.__qa.signOutCalls=(window.__qa.signOutCalls||0)+1;await new Promise(resolve=>setTimeout(resolve,30));const event=new Event("beforeunload",{cancelable:true});window.dispatchEvent(event);window.__qa.signOutPrevented=event.defaultPrevented;})},"Sign out");}'
              : 'export default new Proxy({}, { get: (_target,key) => String(key) });',
          loader: "js", resolveDir: appDir,
        }));
      },
    }],
  });
  writeFileSync(path.join(outDir, "style.css"), readFileSync(path.join(appDir, "src/app/globals.css")) + "\n" + readFileSync(path.join(appDir, "src/agency-setup/agency-setup.module.css")));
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

async function launch(outDir, url, t) {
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
  let closed = false;
  const close = async () => {
    if (closed) return;
    closed = true;
    const socketClosed = new Promise((resolve) => {
      if (!ws || ws.readyState === WebSocket.CLOSED) return resolve();
      ws.addEventListener("close", resolve, { once: true });
      try { ws.close(); } catch { resolve(); }
    });
    // Let CDP finish its closing handshake before terminating this test's Edge.
    await Promise.race([socketClosed, sleep(500)]);
    browser.kill();
    const serverClosed = new Promise((resolve) => server.close(resolve));
    server.closeAllConnections();
    await Promise.race([serverClosed, sleep(1000)]);
  };
  // Register cleanup before waiting for Edge/CDP, including launch failures.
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
  const evaluate = async (expression) => {
    const result = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  try {
    await waitFor(evaluate, 'document.querySelectorAll(".userRow").length===2', "two loaded Agency Setup users", 25000);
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
  await setField(evaluate, "setup-name", "Edited Admin");
  await waitFor(evaluate, 'Boolean(document.querySelector(".saveBar"))', "unsaved editor controls");
  assert.equal(await evaluate('Boolean(document.querySelector(".saveBar"))'), true);
  await evaluate("history.back();true");
  await waitFor(evaluate, 'document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby")==="unsaved-user-title"', "editor Back guard");
  const guarded = await evaluate('({path:location.pathname,guard:document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby"),paths:window.__qa.routerPaths})');
  assert.equal(guarded.path, "/agency-setup");
  assert.equal(guarded.guard, "unsaved-user-title");
  assert.ok(guarded.paths.every((path) => path === "/agency-setup"));
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Cancel").click();true');
  await evaluate('[...document.querySelectorAll(".saveBar button")].find(x=>x.textContent==="Save changes").click();true');
  await waitFor(evaluate, 'Boolean([...document.querySelectorAll(".saveBar button")].find(x=>x.textContent==="Retry confirmation"))', "unconfirmed Save retry control");
  assert.equal(await evaluate('document.getElementById("setup-name").value'), "Edited Admin");
  assert.equal(await evaluate('window.__qa.requests.filter(x=>x.method==="PATCH").length'), 1);
  await evaluate('[...document.querySelectorAll(".saveBar button")].find(x=>x.textContent==="Retry confirmation").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".successToast"))', "confirmed Save feedback");
  const saved = await evaluate('({value:document.getElementById("setup-name").value,success:document.querySelector(".successToast")?.innerText,ids:window.__qa.requests.filter(x=>x.method==="PATCH").map(x=>JSON.parse(x.body).requestId)})');
  assert.equal(saved.value, "Edited Admin");
  assert.match(saved.success, /was saved/);
  assert.equal(saved.ids.length, 2);
  assert.equal(saved.ids[0], saved.ids[1]);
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
  await setField(evaluate, "setup-name", "Unsaved for sign-out");
  await evaluate('[...document.querySelectorAll(".auth button")].find(x=>x.textContent==="Sign out").click();true');
  await waitFor(evaluate, 'document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby")==="unsaved-user-title"', "sign-out leave guard");
  assert.equal(await evaluate('document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby")'), "unsaved-user-title");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard changes").click();true');
  await waitFor(evaluate, 'window.__qa.signOutCalls===1 && window.__qa.signOutPrevented===false', "confirmed sign-out without second unload prompt");
  assert.equal(await evaluate('window.__qa.signOutCalls'), 1);
  assert.equal(await evaluate('window.__qa.signOutPrevented'), false);
  await setField(evaluate, "setup-name", "Later unsaved edit");
  await sleep(1100);
  assert.equal(await evaluate('(()=>{const event=new Event("beforeunload",{cancelable:true});window.dispatchEvent(event);return event.defaultPrevented})()'), true);
  await evaluate('window.addEventListener("beforeunload",event=>sessionStorage.setItem("qa-unload-prevented",String(event.defaultPrevented)));true');
  await evaluate("document.querySelector('a[href=\"/activity\"]').click();true");
  await waitFor(evaluate, 'document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby")==="unsaved-user-title"', "sidebar leave guard");
  assert.equal(await evaluate('document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby")'), "unsaved-user-title");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard changes").click();true');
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
  await setField(evaluate, "setup-name", "Unsaved name");
  await waitFor(evaluate, 'Boolean(history.state?.__zpeAgencySetupGuard)', "unsaved navigation sentinel");
  assert.equal(await evaluate('Boolean(history.state?.__zpeAgencySetupGuard)'), true);
  await evaluate('[...document.querySelectorAll("a")].find(a=>a.getAttribute("href")==="/activity").click();true');
  await waitFor(evaluate, 'document.querySelector("[role=dialog]")?.getAttribute("aria-labelledby")==="unsaved-user-title"', "sidebar unsaved guard");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Discard changes").click();true');
  await waitFor(evaluate, 'location.pathname==="/activity"', "confirmed sidebar destination");
  assert.equal(await evaluate('location.pathname'), "/activity");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'location.pathname==="/agency-setup"', "first Back to Setup");
  assert.equal(await evaluate('location.pathname'), "/agency-setup");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'location.pathname==="/before"', "second Back to previous route");
  assert.equal(await evaluate('location.pathname'), "/before");
});
