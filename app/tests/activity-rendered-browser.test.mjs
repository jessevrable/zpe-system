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

async function enterCalls(evaluate, value) {
  await evaluate(`(() => { const input = document.querySelector('.activity-month-row--today input[aria-label^="Calls"]');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, ${JSON.stringify(value)});
    input.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  await waitFor(evaluate, `document.querySelector('.activity-month-row--today input[aria-label^="Calls"]').value === ${JSON.stringify(value)} && document.querySelector('.activity-month-row--today').classList.contains('activity-month-row--changed')`, `Calls draft ${value}`);
}

async function clickDialog(evaluate, label) {
  await evaluate(`(() => { const button = [...document.querySelectorAll('[role="dialog"] button')].find(item => item.textContent.trim() === ${JSON.stringify(label)}); button.click(); return true; })()`);
}

test("rendered Activity focuses today and guards links, Back, and reload with a draft", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate, notifications } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.classList.contains("activity-date-button") && document.activeElement?.closest(".activity-month-row--today") !== null', "today row focus");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  const desktopLayout = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,table:document.querySelector(".activity-month-table-wrap").clientWidth})');
  assert.ok(desktopLayout.page <= desktopLayout.viewport, `Activity page overflows at desktop: ${JSON.stringify(desktopLayout)}`);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const mobileLayout = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,table:document.querySelector(".activity-month-table-wrap").clientWidth,tableContent:document.querySelector(".activity-month-table-wrap").scrollWidth})');
  assert.ok(mobileLayout.page <= mobileLayout.viewport && mobileLayout.tableContent > mobileLayout.table,
    `Activity table must scroll inside the mobile page: ${JSON.stringify(mobileLayout)}`);
  await cdp("Emulation.clearDeviceMetricsOverride");
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'),
    await evaluate('new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit"}).format(new Date())'));
  await enterCalls(evaluate, "12");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/rep-stats").click(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog]"))', "link departure dialog");
  assert.equal(await evaluate('location.pathname'), "/activity");
  await clickDialog(evaluate, "Stay on Activity");
  await waitFor(evaluate, '!document.querySelector("[role=dialog]")', "closed departure dialog");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "12");
  await evaluate('history.back(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog]"))', "Back departure dialog");
  assert.equal(await evaluate('location.pathname'), "/activity");
  const reload = await evaluate('(() => { const event = new Event("beforeunload", { cancelable:true }); window.dispatchEvent(event); return { prevented:event.defaultPrevented, returnValue:event.returnValue }; })()');
  assert.equal(reload.prevented, true);
  await clickDialog(evaluate, "Stay on Activity");
  await waitFor(evaluate, '!document.querySelector("[role=dialog]")', "closed Back dialog");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "12");
  // Browser reload prompts need user activation; a CDP key event supplies it.
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(() => notifications.some((event) => event.method === "Page.javascriptDialogOpening"), "", "native reload warning");
  const nativeWarning = notifications.find((event) => event.method === "Page.javascriptDialogOpening");
  assert.equal(nativeWarning.params.type, "beforeunload");
  await cdp("Page.handleJavaScriptDialog", { accept: false });
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "12");
  await evaluate('history.back(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog]"))', "second Back departure dialog");
  await clickDialog(evaluate, "Discard and leave");
  await waitFor(evaluate, 'location.pathname === "/home"', "Back after discard");
  await evaluate('history.forward(); true');
  await waitFor(evaluate, 'location.pathname === "/activity"', "Forward after discard");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("rendered Activity Save and leave requires a confirmed synthetic save", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await enterCalls(evaluate, "8");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector("[role=dialog]"))', "save departure dialog");
  await evaluate('window.__qa.saveMode="failure"; true');
  await clickDialog(evaluate, "Save and leave");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && document.querySelector("[role=dialog] [role=alert]")?.textContent.includes("Synthetic failure") && [...document.querySelectorAll("[role=dialog] button")].find(button => button.textContent.trim() === "Save and leave")?.disabled === false', "settled failed save and enabled retry");
  assert.equal(await evaluate('location.pathname'), "/activity");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "8");
  await evaluate('window.__qa.saveMode="success"; true');
  await clickDialog(evaluate, "Save and leave");
  await waitFor(evaluate, 'location.pathname === "/"', "confirmed save departure");
  assert.equal(await evaluate('window.__qa.saves.length'), 2);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("mounted Activity navigation refocuses today and keyboard entry skips the date", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.closest(".activity-month-row--today") !== null', "initial today row");
  const todayMonth = await evaluate('document.querySelector("#activity-month-select").value');
  const previousMonth = await evaluate('document.querySelector("#activity-month-select").options[1].value');
  await evaluate(`(() => { const select = document.querySelector('#activity-month-select');
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(select, ${JSON.stringify(previousMonth)});
    select.dispatchEvent(new Event('change', { bubbles:true })); return true; })()`);
  await waitFor(evaluate, `document.querySelector('#activity-month-select').value === ${JSON.stringify(previousMonth)}`, "previous month selection");
  assert.equal(await evaluate('document.querySelector("[data-nav-item=activity]").getAttribute("href")'), "/activity?focus=today");
  await evaluate('document.querySelector("[data-nav-item=activity]").click(); true');
  await waitFor(evaluate, `document.querySelector('#activity-month-select').value === ${JSON.stringify(todayMonth)} && document.activeElement?.closest('.activity-month-row--today') !== null`, "today after same-page navigation");
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(button => button.textContent === "Calendar").click(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-grid"))', "calendar view");
  await evaluate('document.querySelector("[data-nav-item=activity]").click(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-month-table")) && document.activeElement?.closest(".activity-month-row--today") !== null', "today after repeated navigation");
  await waitFor(evaluate, `(() => { const date=document.activeElement?.getBoundingClientRect();
    const heading=document.querySelector('.activity-month-table thead')?.getBoundingClientRect();
    const table=document.querySelector('.activity-month-table-wrap')?.getBoundingClientRect();
    return Boolean(date && heading && table && date.top >= heading.bottom - 1 && date.bottom <= table.bottom + 1); })()`,
  "today visible below the sticky table heading");
  assert.deepEqual(await evaluate('window.__qa.routerPaths'), []);

  const cells = await evaluate(`(() => [...document.querySelectorAll('.activity-month-table tbody tr')]
    .filter(row => row.querySelector('input.activity-grid-input:not([disabled])'))
    .slice(0, 2).map(row => [...row.querySelectorAll('input.activity-grid-input')].map(input => input.id)))()`);
  assert.equal(cells.length, 2);
  assert.equal(await evaluate(`document.querySelector('#' + CSS.escape(${JSON.stringify(cells[1][0])})).type`), "text");
  assert.equal(await evaluate(`document.querySelector('#' + CSS.escape(${JSON.stringify(cells[1][0])})).closest('tr').querySelector('.activity-date-button').tabIndex`), -1);
  await evaluate(`document.getElementById(${JSON.stringify(cells[0].at(-1))}).focus(); true`);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  assert.equal(await evaluate('document.activeElement.id'), cells[1][0], "Tab passes the next row's read-only date");
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  assert.equal(await evaluate('document.activeElement.id'), cells[1][1], "Right moves to the next value at the caret edge");
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowUp", code: "ArrowUp", windowsVirtualKeyCode: 38 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowUp", code: "ArrowUp", windowsVirtualKeyCode: 38 });
  assert.equal(await evaluate('document.activeElement.id'), cells[0][1], "Up moves to the previous editable day");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Discard and leave clears device recovery before immediate unmount", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="failure"; true');
  await enterCalls(evaluate, "12");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 1', "pending draft on device");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, '!!document.querySelector("[role=dialog]")', "departure review");
  await waitFor(evaluate, '[...document.querySelectorAll("[role=dialog] button")].find(button=>button.textContent.trim()==="Discard and leave")?.disabled === false', "discard enabled");
  await evaluate('window.__qa.unmountOnNavigate=window.__qa.unmountActivity; true');
  await clickDialog(evaluate, "Discard and leave");
  await waitFor(evaluate, 'location.pathname === "/" && document.getElementById("root").childElementCount === 0', "immediate Activity unmount");
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 0);
  await evaluate('history.back(); true');
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, '!!document.querySelector(".activity-month-row--today input[aria-label^=Calls]")', "Activity remount");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("failed device cleanup keeps a discarded draft until retry", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="failure"; true');
  await enterCalls(evaluate, "12");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 1', "pending draft");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, '!!document.querySelector("[role=dialog]")', "departure dialog");
  await evaluate(`(() => { window.__qa.originalRemoveItem=Storage.prototype.removeItem;
    Storage.prototype.removeItem=function(key){if(key.startsWith('zpe:activity-pending:v1:'))throw Error('Synthetic storage failure');
      return window.__qa.originalRemoveItem.call(this,key)}; return true; })()`);
  await clickDialog(evaluate, "Discard and leave");
  await waitFor(evaluate, 'document.querySelector("[role=dialog] [role=alert]")?.textContent.includes("could not be cleared")', "failed discard warning");
  assert.equal(await evaluate('location.pathname'), "/activity");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "12");
  await evaluate('Storage.prototype.removeItem=window.__qa.originalRemoveItem; true');
  await clickDialog(evaluate, "Discard and leave");
  await waitFor(evaluate, 'location.pathname === "/"', "departure after cleanup retry");
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("discard leaves a newer same-account tab's device draft intact", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="failure"; true');
  await enterCalls(evaluate, "12");
  await waitFor(evaluate, 'Object.keys(localStorage).some(key=>key.startsWith("zpe:activity-pending:v1:"))', "first tab pending draft");
  await evaluate(`(() => { const key=Object.keys(localStorage).find(item=>item.startsWith('zpe:activity-pending:v1:'));
    const record=JSON.parse(localStorage.getItem(key)); record.values.calls='99'; record.updatedAt=Date.now();
    localStorage.setItem(key,JSON.stringify(record)); return true; })()`);
  assert.equal(await evaluate(`(() => { const key=Object.keys(localStorage).find(item=>item.startsWith('zpe:activity-pending:v1:'));
    return JSON.parse(localStorage.getItem(key)).values.calls; })()`), "99");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, '!!document.querySelector("[role=dialog]")', "discard review");
  assert.equal(await evaluate(`(() => { const key=Object.keys(localStorage).find(item=>item.startsWith('zpe:activity-pending:v1:'));
    return key ? JSON.parse(localStorage.getItem(key)).values.calls : null; })()`), "99");
  await clickDialog(evaluate, "Discard and leave");
  await waitFor(evaluate, 'location.pathname === "/"', "departure after discarding first tab");
  assert.equal(await evaluate(`(() => { const key=Object.keys(localStorage).find(item=>item.startsWith('zpe:activity-pending:v1:'));
    return JSON.parse(localStorage.getItem(key)).values.calls; })()`), "99");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("reverting a new positive day to zero clears its own pending device draft", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await enterCalls(evaluate, "5");
  await waitFor(evaluate, 'Object.keys(localStorage).some(key=>key.startsWith("zpe:activity-pending:v1:"))', "positive pending draft");
  await evaluate(`(() => { const input=document.querySelector('.activity-month-row--today input[aria-label^="Calls"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'0');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 0', "blank-equivalent draft cleanup");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Save and leave clears an exact canonicalized draft before immediate unmount", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "01");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 1', "raw pending draft on device");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, '!!document.querySelector("[role=dialog]")', "save departure review");
  await evaluate('window.__qa.unmountOnNavigate=window.__qa.unmountActivity; true');
  await clickDialog(evaluate, "Save and leave");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && typeof window.__qa.finishSave === "function"', "confirmed save request in flight");
  await evaluate('window.__qa.saveMode="success"; window.__qa.finishSave(); true');
  await waitFor(evaluate, 'location.pathname === "/" && document.getElementById("root").childElementCount === 0', "immediate Activity unmount after save");
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 0);
  await evaluate('history.back(); true');
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, '!!document.querySelector(".activity-month-row--today input[aria-label^=Calls]")', "Activity remount");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "1");
  assert.equal(await evaluate('!!document.querySelector("[aria-label=\\"Activity save conflicts\\"]")'), false);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("failed device cleanup holds confirmed Save and leave until retry succeeds", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "01");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 1', "pending device draft");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, '!!document.querySelector("[role=dialog]")', "departure review");
  await evaluate(`(() => { window.__qa.originalRemoveItem=Storage.prototype.removeItem;
    Storage.prototype.removeItem=function(key){if(key.startsWith('zpe:activity-pending:v1:'))throw Error('Synthetic storage failure');
      return window.__qa.originalRemoveItem.call(this,key)}; return true; })()`);
  await clickDialog(evaluate, "Save and leave");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && typeof window.__qa.finishSave === "function"', "confirmed request in flight");
  await evaluate('window.__qa.saveMode="success"; window.__qa.finishSave(); true');
  await waitFor(evaluate, '!![...document.querySelectorAll("[role=dialog] button")].find(button=>button.textContent.trim()==="Retry device cleanup")', "blocked departure and cleanup retry");
  assert.equal(await evaluate('location.pathname'), "/activity");
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 1);
  await evaluate('Storage.prototype.removeItem=window.__qa.originalRemoveItem; true');
  await clickDialog(evaluate, "Retry device cleanup");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 0', "confirmed draft removed after retry");
  await clickDialog(evaluate, "Continue");
  await waitFor(evaluate, 'location.pathname === "/"', "departure after retry");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("discarding another day also clears a confirmed save's failed device cleanup", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "01");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, '!!document.querySelector("[role=dialog]")', "departure review");
  await evaluate(`(() => { window.__qa.originalRemoveItem=Storage.prototype.removeItem;
    Storage.prototype.removeItem=function(key){if(key.startsWith('zpe:activity-pending:v1:'))throw Error('Synthetic storage failure');
      return window.__qa.originalRemoveItem.call(this,key)}; return true; })()`);
  await clickDialog(evaluate, "Save and leave");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && typeof window.__qa.finishSave === "function"', "first save in flight");
  await evaluate('window.__qa.saveMode="success"; window.__qa.finishSave(); true');
  await waitFor(evaluate, '!![...document.querySelectorAll("[role=dialog] button")].find(button=>button.textContent.trim()==="Retry device cleanup")', "failed cleanup");
  const otherDay = await evaluate(`(() => [...document.querySelectorAll('.activity-month-table tbody tr')]
    .find(item=>!item.classList.contains('activity-month-row--today') && !!item.querySelector('input[aria-label^="Calls"]:not(:disabled)'))
    ?.querySelector('input[aria-label^="Calls"]')?.id)()`);
  assert.ok(otherDay);
  await evaluate(`(() => { window.__qa.saveMode='failure'; const input=document.getElementById(${JSON.stringify(otherDay)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'2');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 2', "confirmed and unsaved pending dates");
  await evaluate('Storage.prototype.removeItem=window.__qa.originalRemoveItem; true');
  await clickDialog(evaluate, "Discard and leave");
  await waitFor(evaluate, 'location.pathname === "/"', "departure after both cleanups");
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("failed cleanup cannot cross a live authenticated rep remap", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "01");
  await evaluate('[...document.querySelectorAll(".august-nav a")].find(a=>a.getAttribute("href")==="/").click(); true');
  await waitFor(evaluate, '!!document.querySelector("[role=dialog]")', "departure review");
  await evaluate(`(() => { window.__qa.originalRemoveItem=Storage.prototype.removeItem;
    Storage.prototype.removeItem=function(key){if(key.startsWith('zpe:activity-pending:v1:'))throw Error('Synthetic storage failure');
      return window.__qa.originalRemoveItem.call(this,key)}; return true; })()`);
  await clickDialog(evaluate, "Save and leave");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && typeof window.__qa.finishSave === "function"', "save in flight");
  await evaluate('window.__qa.saveMode="success"; window.__qa.finishSave(); true');
  await waitFor(evaluate, '!![...document.querySelectorAll("[role=dialog] button")].find(button=>button.textContent.trim()==="Retry device cleanup")', "failed cleanup");
  await evaluate(`(() => { Storage.prototype.removeItem=window.__qa.originalRemoveItem;
    const key=Object.keys(localStorage).find(item=>item.startsWith('zpe:activity-pending:v1:'));
    const record=JSON.parse(localStorage.getItem(key)); record.scope.repId='qa-rep-b';
    const newKey='zpe:activity-pending:v1:'+encodeURIComponent(JSON.stringify([
      record.scope.agencyId,record.scope.userId,record.scope.repId,record.scope.date]));
    localStorage.setItem(newKey,JSON.stringify(record)); window.__qa.setRep('qa-rep-b'); return true; })()`);
  await waitFor(evaluate, '![...document.querySelectorAll("[role=dialog] button")].some(button=>button.textContent.trim()==="Retry device cleanup")', "old rep cleanup hidden");
  assert.equal(await evaluate(`(() => { const key=Object.keys(localStorage).find(item=>item.includes('qa-rep-b'));
    return key ? JSON.parse(localStorage.getItem(key)).values.calls : null; })()`), "01");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("rendered autosave keeps a newer edit made while the first row save is in flight", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "10");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && typeof window.__qa.finishSave === "function"', "first autosave in flight");
  await enterCalls(evaluate, "11");
  await evaluate('window.__qa.saveMode="success"; window.__qa.finishSave(); true');
  await waitFor(evaluate, 'window.__qa.saves.length === 2', "newer edit autosaved after first confirmation");
  assert.deepEqual(await evaluate('window.__qa.saves.map(item=>item.calls)'), ["10", "11"]);
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "11");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("typing in a second day does not postpone a stable first day's autosave", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await enterCalls(evaluate, "10");
  const otherDay = await evaluate(`(() => { const row=[...document.querySelectorAll('.activity-month-table tbody tr')].find(
    item=>!item.classList.contains('activity-month-row--today') && !!item.querySelector('input[aria-label^="Calls"]:not(:disabled)'));
    return row?.querySelector('input[aria-label^="Calls"]')?.id; })()`);
  assert.ok(otherDay, "A second editable date is available");
  for (let value = 1; value <= 4; value++) {
    await sleep(260);
    await evaluate(`(() => { const input=document.getElementById(${JSON.stringify(otherDay)});
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(String(value))});
      input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  }
  assert.equal(await evaluate('window.__qa.saves.some(item=>item.calls==="10")'), true,
    "The unchanged first day saves even while another day is being typed");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("a conflict on one day does not block another day's autosave", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await enterCalls(evaluate, "5");
  await waitFor(evaluate, 'window.__qa.saves.length === 1', "initial confirmed day");
  await evaluate('window.__qa.saveMode="conflict"; true');
  await enterCalls(evaluate, "9");
  await waitFor(evaluate, 'window.__qa.saves.length === 2 && !!document.querySelector("[aria-label=\\"Activity save conflicts\\"]")', "synthetic conflict on first day");
  const otherDay = await evaluate(`(() => [...document.querySelectorAll('.activity-month-table tbody tr')]
    .find(item=>!item.classList.contains('activity-month-row--today') && !!item.querySelector('input[aria-label^="Calls"]:not(:disabled)'))
    ?.querySelector('input[aria-label^="Calls"]')?.id)()`);
  assert.ok(otherDay, "A second editable day is available");
  await evaluate(`(() => { window.__qa.saveMode="success";
    const input=document.getElementById(${JSON.stringify(otherDay)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'3');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'window.__qa.saves.length === 3', "independent second-day autosave");
  assert.notEqual(await evaluate('window.__qa.saves[2].date'), await evaluate('window.__qa.saves[1].date'));
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "9");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("rendered zero-only input does not create an entered day or a saved row", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate(`(() => { const input = document.querySelector('.activity-month-row--today input[aria-label^="Calls"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '0');
    input.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  await evaluate('(() => { const input=document.querySelector(".activity-month-row--today input[aria-label^=Calls]"); input.focus(); input.blur(); return true; })()');
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value === ""', "zero shown blank");
  await sleep(1100);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("a sub-half-dollar premium alone does not create a zero-only row before blur", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate(`(() => { const input=document.querySelector('.activity-month-row--today input[aria-label^="Sold Allstate Items"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'1');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, '!!document.querySelector(".activity-month-row--today input[aria-label^=\\"SAI premium\\"]")', "premium input shown");
  await evaluate(`(() => { const input=document.querySelector('.activity-month-row--today input[aria-label^="SAI premium"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'0.4');
    input.dispatchEvent(new Event('input',{bubbles:true})); input.focus(); return true; })()`);
  await evaluate(`(() => { const input=document.querySelector('.activity-month-row--today input[aria-label^="Sold Allstate Items"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await sleep(1250);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=\\"SAI premium\\"]")?.value'), "0.4");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("pending same-account edit survives a synthetic reload and saves only after recovery", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate, notifications } = await launch(await getFixture(), "/", t);
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "15");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && typeof window.__qa.finishSave === "function"', "unconfirmed synthetic request");
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 1);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(() => notifications.some((event) => event.method === "Page.javascriptDialogOpening"), "", "native pending-save warning");
  await cdp("Page.handleJavaScriptDialog", { accept: true });
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.value === "15"', "same-account recovered value");
  await waitFor(evaluate, 'window.__qa.saves.length === 1', "recovered value autosaved");
  assert.equal(await evaluate('window.__qa.saves[0].calls'), "15");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 0', "confirmed recovery removed");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("recovered draft with a changed authoritative revision waits for explicit conflict review", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate, notifications } = await launch(await getFixture(), "/", t);
  await enterCalls(evaluate, "5");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 0', "first confirmed row");
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "9");
  await waitFor(evaluate, 'window.__qa.saves.length === 2 && typeof window.__qa.finishSave === "function"', "pending amendment");
  await evaluate(`(() => { const rows=JSON.parse(localStorage.getItem('__qa_rows'));
    rows[0].values.calls=7; rows[0].editCount+=1; rows[0].updatedAt='2026-10-22T20:00:00.000Z';
    localStorage.setItem('__qa_rows',JSON.stringify(rows)); return true; })()`);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(() => notifications.some((event) => event.method === "Page.javascriptDialogOpening"), "", "native pending-save warning");
  await cdp("Page.handleJavaScriptDialog", { accept: true });
  await waitFor(evaluate, "document.querySelector('[aria-label=\"Activity save conflicts\"]')?.textContent.includes('Review newer saved Activity')", "recovered conflict review");
  await sleep(1050);
  assert.equal(await evaluate('window.__qa.saves.length'), 0, "A stale recovery must not autosave");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "9");
  await evaluate(`([...document.querySelectorAll('[aria-label="Activity save conflicts"] button')]
    .find(button=>button.textContent.trim()==='Apply my full draft after review')).click(); true`);
  await waitFor(evaluate, 'window.__qa.saves.length === 1', "explicitly reviewed correction saved");
  assert.equal(await evaluate('window.__qa.saves[0].calls'), "9");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("discarding a recovered conflict does not mark a fresh edit stale on reload", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate, notifications } = await launch(await getFixture(), "/", t);
  await enterCalls(evaluate, "5");
  await waitFor(evaluate, 'window.__qa.saves.length === 1', "initial confirmed row");
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "9");
  await waitFor(evaluate, 'window.__qa.saves.length === 2 && typeof window.__qa.finishSave === "function"', "pending older revision");
  await evaluate(`(() => { const rows=JSON.parse(localStorage.getItem('__qa_rows'));
    rows[0].values.calls=7; rows[0].editCount+=1; rows[0].updatedAt='2026-10-22T20:00:00.000Z';
    localStorage.setItem('__qa_rows',JSON.stringify(rows)); return true; })()`);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(() => notifications.some((event) => event.method === "Page.javascriptDialogOpening"), "", "first pending warning");
  await cdp("Page.handleJavaScriptDialog", { accept: true });
  await waitFor(evaluate, '!!document.querySelector("[aria-label=\\"Activity save conflicts\\"]")', "recovered conflict");
  await evaluate(`(() => { const button=[...document.querySelectorAll('button')]
    .find(item=>item.textContent.trim()==='Discard changes'); button.click(); return true; })()`);
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.value === "7"', "saved value restored by discard");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 0', "old pending revision removed");
  await enterCalls(evaluate, "8");
  await waitFor(evaluate, 'Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length === 1', "fresh pending edit stored");
  const priorWarnings = notifications.filter((event) => event.method === "Page.javascriptDialogOpening").length;
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(() => notifications.filter((event) => event.method === "Page.javascriptDialogOpening").length > priorWarnings,
    "", "fresh pending warning");
  await cdp("Page.handleJavaScriptDialog", { accept: true });
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.value === "8"', "fresh draft recovered");
  assert.equal(await evaluate('!!document.querySelector("[aria-label=\\"Activity save conflicts\\"]")'), false);
  await waitFor(evaluate, 'window.__qa.saves.length === 1', "fresh edit autosaved after reload");
  assert.equal(await evaluate('window.__qa.saves[0].calls'), "8");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("using saved values clears stale recovery before immediate unmount", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate, notifications } = await launch(await getFixture(), "/", t);
  await enterCalls(evaluate, "5");
  await waitFor(evaluate, 'window.__qa.saves.length === 1', "initial saved row");
  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "9");
  await waitFor(evaluate, 'window.__qa.saves.length === 2 && typeof window.__qa.finishSave === "function"', "older edit in flight");
  await evaluate(`(() => { const rows=JSON.parse(localStorage.getItem('__qa_rows'));
    rows[0].values.calls=7; rows[0].editCount+=1; rows[0].updatedAt='2026-10-22T20:00:00.000Z';
    localStorage.setItem('__qa_rows',JSON.stringify(rows)); return true; })()`);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(() => notifications.some((event) => event.method === "Page.javascriptDialogOpening"), "", "pending warning");
  await cdp("Page.handleJavaScriptDialog", { accept: true });
  await waitFor(evaluate, '!!document.querySelector("[aria-label=\\"Activity save conflicts\\"]")', "stale recovery review");
  await evaluate(`(() => { const button=[...document.querySelectorAll('[aria-label="Activity save conflicts"] button')]
    .find(item=>item.textContent.trim()==='Use saved version'); button.click(); window.__qa.unmountActivity(); return true; })()`);
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 0);
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, '!!document.querySelector(".activity-month-row--today input[aria-label^=Calls]")', "Activity remount");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "7");
  assert.equal(await evaluate('!!document.querySelector("[aria-label=\\"Activity save conflicts\\"]")'), false);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("rendered Activity reveals an unused weekend and exposes readable metric help", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.classList.contains("activity-date-button") && document.activeElement?.closest(".activity-month-row--today") !== null', "initial today focus before month selection");
  const previousMonth = await evaluate('document.querySelector("#activity-month-select")?.options[1]?.value');
  assert.ok(previousMonth, "The previous editable month is available");
  await evaluate(`(() => { const select = document.querySelector('#activity-month-select');
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(select, ${JSON.stringify(previousMonth)});
    select.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
  await waitFor(evaluate, `document.querySelector('#activity-month-select')?.value === ${JSON.stringify(previousMonth)} && Boolean(document.querySelector('#activity-weekend-select'))`, "previous editable month");
  const weekendDate = await evaluate('document.querySelector("#activity-weekend-select")?.value');
  assert.ok(weekendDate, "Previous month has an editable unused weekend");
  const weekendLabel = await evaluate('document.querySelector("#activity-weekend-select")?.selectedOptions[0]?.textContent');
  const weekendRow = `([...document.querySelectorAll('.activity-month-table tbody tr')].find(row => row.querySelector('td:first-child strong')?.textContent === ${JSON.stringify(weekendLabel)}))`;
  assert.equal(await evaluate(`Boolean(${weekendRow})`), false);
  const help = await evaluate(`(() => { const metric = document.querySelector('.activity-month-table thead th.activity-month-table__metric');
    const details = metric.querySelector('.activity-metric-help'); details.querySelector('summary').click();
    document.activeElement.blur();
    const popup = details.querySelector('span'); const rect = popup.getBoundingClientRect();
    const top = document.elementFromPoint(rect.left + Math.min(100, rect.width - 8), rect.top + 8);
    return { open: details.open, visible: getComputedStyle(popup).display !== 'none', topIsPopup: top === popup || popup.contains(top),
      rowOpacity: getComputedStyle(document.querySelector('.activity-month-table tbody tr')).opacity }; })()`);
  assert.deepEqual(help, { open: true, visible: true, topIsPopup: true, rowOpacity: "1" });
  await evaluate('document.querySelector(".activity-weekend-add summary").click(); true');
  assert.equal(await evaluate('document.querySelector(".activity-weekend-add").open'), true);
  await evaluate('document.querySelector(".activity-weekend-add button").click(); true');
  await waitFor(evaluate, `Boolean(${weekendRow})`, "added weekend row");
  const weekendInput = await evaluate(`(() => { const row = ${weekendRow};
    const input = row?.querySelector('input[aria-label^="Calls"]'); return { enabled: !!input && !input.disabled, focused: document.activeElement === input }; })()`);
  assert.deepEqual(weekendInput, { enabled: true, focused: true });
  assert.match(await evaluate('document.querySelector(".activity-month-summary-note")?.textContent'), /No saved activity this month/);
  await evaluate(`(() => { const input = ${weekendRow}.querySelector('input[aria-label^="Calls"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '3');
    input.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  await waitFor(evaluate, `${weekendRow}?.classList.contains('activity-month-row--changed')`, "weekend draft");
  await waitFor(evaluate, 'window.__qa.saves.length === 1', "synthetic weekend autosave");
  assert.equal(await evaluate('window.__qa.saves[0].date'), weekendDate);
  assert.equal(await evaluate('window.__qa.saves[0].calls'), '3');
  assert.equal(await evaluate(`Boolean(${weekendRow})`), true);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("mounted personal and shared pages keep their source states and fit desktop/mobile shells", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getSurfaceFixture(), "/", t, 'document.querySelector("h1")?.textContent === "Home"');
  const pages = [
    ["home", "Home"], ["goals", "Goals"], ["repStats", "Stats"],
    ["leaderboard", "Leaderboard"], ["operatingOverview", "Operating Overview"],
  ];
  for (const [surfaceId, title] of pages) {
    await evaluate(`window.__qa.renderSurface(${JSON.stringify(surfaceId)}); true`);
    await waitFor(evaluate, `document.querySelector("h1")?.textContent === ${JSON.stringify(title)}`, `${title} mount`);
    const content = await evaluate('document.body.innerText');
    assert.doesNotMatch(content, /Firestore slice|Local preview|August MVP|preview-only|disconnected reports/i);
    if (surfaceId === "leaderboard") assert.match(content, /Standings unavailable/);
    if (surfaceId === "operatingOverview") assert.match(content, /Operating figures unavailable/);
    for (const width of [1440, 390]) {
      await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      const layout = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,heading:document.querySelector("h1")?.getBoundingClientRect().right})');
      assert.ok(layout.page <= layout.viewport && layout.heading <= layout.viewport,
        `${title} clips at ${width}px: ${JSON.stringify(layout)}`);
    }
    await cdp("Emulation.clearDeviceMetricsOverride");
  }
  await evaluate('window.__qa.renderSurface("activity"); true');
  await waitFor(evaluate, 'document.querySelector("h1")?.textContent === "Activity"', "Activity shell mount");
  const header = await evaluate('(() => { const bar=document.querySelector(".august-topbar"); const hero=document.querySelector(".august-hero"); const mark=document.querySelector(".august-brand__mark"); return {barBottom:bar.getBoundingClientRect().bottom,heroTop:hero.getBoundingClientRect().top,markDisplay:getComputedStyle(mark).display,markColor:getComputedStyle(mark).color}; })()');
  assert.ok(header.barBottom <= header.heroTop && header.markDisplay === "grid" && header.markColor === "rgb(255, 255, 255)",
    `Activity header must not cover its title and Z must remain visible: ${JSON.stringify(header)}`);
  for (const width of [320, 390, 768, 1440]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    await evaluate('document.querySelector(".activity-weekend-add").open = true; true');
    const menu = await evaluate('(() => { const box=document.querySelector(".activity-weekend-add__controls").getBoundingClientRect(); return {left:box.left,right:box.right,width:innerWidth}; })()');
    assert.ok(menu.left >= 0 && menu.right <= menu.width,
      `Optional weekend menu must stay inside the ${width}px viewport: ${JSON.stringify(menu)}`);
    await evaluate('document.querySelector(".activity-weekend-add").open = false; true');
    if (width === 390) {
      const totals = await evaluate(`(() => { const strip=document.querySelector('.activity-table-region .activity-month-summary');
        strip.scrollLeft=strip.scrollWidth; const last=strip.querySelector('article:last-of-type').getBoundingClientRect();
        return {lastRight:last.right, stripRight:strip.getBoundingClientRect().right}; })()`);
      assert.ok(totals.lastRight <= totals.stripRight + 1,
        `The last saved total must be reachable on mobile: ${JSON.stringify(totals)}`);
    }
  }
  await cdp("Emulation.clearDeviceMetricsOverride");
  if (process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) {
    mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, { recursive: true });
    for (const width of [1440, 390]) {
      await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      await evaluate('window.scrollTo(0, 0); true');
      const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, `activity-${width}.png`), Buffer.from(shot.data, "base64"));
    }
    await cdp("Emulation.clearDeviceMetricsOverride");
  }
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

const entry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { ActivityEntryClient } from "./src/august-mvp-shell/activity/activity-entry-client";
import { SurfaceNavigation } from "./src/august-mvp-shell/shell-navigation";
history.replaceState({page:"home"}, "", "/home");
history.pushState({page:"activity"}, "", "/activity?focus=today");
window.__qa = {routerPaths:[], saves:[], saveMode:"success", repId:"qa-rep"};
window.__qa.setRep = (repId) => { window.__qa.repId = repId; window.dispatchEvent(new Event("qa-rep-change")); };
window.addEventListener("popstate", () => window.__qa.routerPaths.push(location.pathname));
const activityRoot = createRoot(document.getElementById("root"));
window.__qa.unmountActivity = () => activityRoot.unmount();
activityRoot.render(React.createElement(React.Fragment, null,
  React.createElement(SurfaceNavigation,{activeId:"activity"}), React.createElement(ActivityEntryClient)));
`;

const surfaceEntry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { AugustMvpSurfacePage } from "./src/august-mvp-shell/app-frame";
import { PrivatePlanningSessionProvider } from "./src/august-mvp-shell/goals/private-planning-session-state";
window.__qa = {routerPaths:[],saves:[],saveMode:"success"};
const root = createRoot(document.getElementById("root"));
window.__qa.renderSurface = (surfaceId) => root.render(React.createElement(PrivatePlanningSessionProvider,null,
  React.createElement(AugustMvpSurfacePage,{surfaceId})));
window.__qa.renderSurface("home");
`;

async function prepareFixture(outDir, source = entry) {
  await esbuild.build({
    stdin: { contents: source, resolveDir: appDir, sourcefile: "activity-qa-entry.tsx", loader: "tsx" },
    bundle: true, format: "iife", platform: "browser", target: "es2022",
    outfile: path.join(outDir, "bundle.js"),
    define: { "process.env.NODE_ENV": '"production"',
      "process.env.NEXT_PUBLIC_ZPE_ACTIVITY_TRUTH_SLICE_MODE": '"firestore"' },
    plugins: [{
      name: "synthetic-activity-boundaries",
      setup(build) {
        build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "qa" }));
        build.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: "navigation", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/\.\.\/auth$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/auth$/ }, () => ({ path: "auth", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/auth\/personal-rep-context$/ }, () => ({ path: "personal", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/\.\.\/auth\/personal-rep-context$/ }, () => ({ path: "personal", namespace: "qa" }));
        build.onResolve({ filter: /^\.\.\/mvp-setup$/ }, () => ({ path: "mvp", namespace: "qa" }));
        build.onResolve({ filter: /^\.\/activity-repository$/ }, () => ({ path: "repository", namespace: "qa" }));
        build.onResolve({ filter: /\.module\.css$/ }, () => ({ path: "styles", namespace: "qa" }));
        build.onLoad({ filter: /.*/, namespace: "qa" }, ({ path: name }) => ({
          contents: name === "link"
            ? 'import React from "react"; export default function Link({href,children,...props}) { return React.createElement("a",{...props,href},children); }'
            : name === "navigation"
              ? 'export function useRouter(){return {push(href){window.__qa.routerPaths.push(href);history.pushState({},"",href);window.__qa.unmountOnNavigate?.();}}}'
            : name === "auth"
               ? 'import React from "react";const state={kind:"authenticated",context:{user:{id:"qa-user",agencyId:"qa-agency",displayName:"Synthetic User"},role:"REP"}};export function useAuthSession(){React.useSyncExternalStore((notify)=>{window.addEventListener("qa-rep-change",notify);return ()=>window.removeEventListener("qa-rep-change",notify)},()=>window.__qa?.repId??"qa-rep");return {state};}export function resolveAuthenticatedPersonalRepContext(){return {kind:"resolved",context:{rep:{id:window.__qa?.repId??"qa-rep",displayName:"Synthetic Rep"}}};}export function AuthControls(){return React.createElement("button",{type:"button"},"Sign out");}export function ProtectedActivityAccess({children}){return children;}export function ProtectedPersonalAccess({children}){return children;}'
            : name === "personal"
               ? 'export function resolveAuthenticatedPersonalRepContext(){return {kind:"resolved",context:{rep:{id:window.__qa?.repId??"qa-rep",displayName:"Synthetic Rep"}}};}'
            : name === "mvp"
              ? 'export const currentRep={id:"qa-rep",displayName:"Synthetic Rep"};export const currentRepMapping={id:"qa-mapping"};export const currentUser={id:"qa-user",displayName:"Synthetic User",assignedRoleKey:"REP"};export function getRoleByKey(){return {label:"Rep"}};export function getTeamForRep(){return {name:"Synthetic Team"}};'
            : name === "repository"
              ? 'import {PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY} from "./src/august-mvp-shell/activity/types";const rows=JSON.parse(localStorage.getItem("__qa_rows")||"[]");const available={kind:"available",detail:"Synthetic local read available."};const repRows=()=>rows;export function officialActivityRowToFormValues(row){return {date:row.date,...Object.fromEntries(Object.entries(row.values).map(([key,value])=>[key,String(value)])),householdDetail:row.householdDetail};}export function useActivityRepository(){return {durableStorageStatus:available,listActivityRowsForRep:repRows,refreshActivityRows:async()=>({ok:true,rows}),createActivityRow:async({formValues})=>{window.__qa.saves.push(formValues);if(window.__qa.saveMode==="failure") return {ok:false,protectedReason:"WRITE_FAILURE",issues:[],message:"Synthetic failure"};if(window.__qa.saveMode==="delay") await new Promise(resolve=>window.__qa.finishSave=resolve);const values=Object.fromEntries(Object.entries(formValues).filter(([key])=>key!=="date"&&key!=="householdDetail").map(([key,value])=>[key,Number(value||0)]));const row={id:"qa-row-"+formValues.date,date:formValues.date,activityOwnerRep:{repId:"qa-rep",displayName:"Synthetic Rep"},actingUser:{userId:"qa-user",displayName:"Synthetic User"},values,householdDetail:formValues.householdDetail,detailCompletion:{soldAllstatePremiumProvided:false,soldNonAllstatePremiumProvided:false,householdDetailProvided:false},status:"PRODUCTION_OFFICIAL_ACCEPTED",storageMode:"FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",productionPersistence:true,officialProductionPersistence:true,officialActivityState:true,sharedVisibleActivityState:false,feedsPersonalRepStats:true,feedsOfficialStats:false,feedsLeaderboard:false,feedsCompetitionStandings:false,feedsOperatingOverviewOfficialMetrics:false,feedsReportsOrExports:false,feedsCompensation:false,feedsCrmOrAllstate:false,sourceProvenance:{appLocalOnly:false,dogfoodMigrated:false},boundary:PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,updatedAt:new Date().toISOString(),createdAt:new Date().toISOString(),editCount:0};rows.push(row);localStorage.setItem("__qa_rows",JSON.stringify(rows));return {ok:true,row,trace:{},message:"Saved"};},updateActivityRow:async(_id,{formValues})=>{window.__qa.saves.push(formValues);const row=rows.find(item=>item.date===formValues.date);if(!row)return {ok:false,protectedReason:"MISSING_ACTIVITY_ROW",issues:[],message:"Missing"};if(window.__qa.saveMode==="failure")return {ok:false,protectedReason:"WRITE_FAILURE",issues:[],message:"Synthetic failure"};if(window.__qa.saveMode==="conflict")return {ok:false,protectedReason:"ACTIVITY_ROW_CONFLICT",issues:[],message:"Synthetic row conflict"};if(window.__qa.saveMode==="delay") await new Promise(resolve=>window.__qa.finishSave=resolve);row.values=Object.fromEntries(Object.entries(formValues).filter(([key])=>key!=="date"&&key!=="householdDetail").map(([key,value])=>[key,Number(value||0)]));row.householdDetail=formValues.householdDetail;row.editCount++;row.updatedAt=new Date().toISOString();localStorage.setItem("__qa_rows",JSON.stringify(rows));return {ok:true,row:{...row},trace:{},message:"Saved"};}};}'
              : 'export default new Proxy({}, { get: (_target,key) => String(key) });',
          loader: "js", resolveDir: appDir,
        }));
      },
    }],
  });
  writeFileSync(path.join(outDir, "style.css"), readFileSync(path.join(appDir, "src/app/globals.css")));
  writeFileSync(path.join(outDir, "index.html"), '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body style="margin:0"><div id="root"></div><script>window.__qaRuntimeErrors=[];window.addEventListener("error",event=>window.__qaRuntimeErrors.push(event.message));window.addEventListener("unhandledrejection",event=>window.__qaRuntimeErrors.push(String(event.reason)));</script><script src="/bundle.js"></script></body></html>');
}

let fixturePromise;
function getFixture() {
  fixturePromise ??= (async () => {
    const outDir = mkdtempSync(path.join(os.tmpdir(), "zpe-activity-browser-"));
    await prepareFixture(outDir);
    return outDir;
  })();
  return fixturePromise;
}

let surfaceFixturePromise;
function getSurfaceFixture() {
  surfaceFixturePromise ??= (async () => {
    const outDir = mkdtempSync(path.join(os.tmpdir(), "zpe-surfaces-browser-"));
    await prepareFixture(outDir, surfaceEntry);
    return outDir;
  })();
  return surfaceFixturePromise;
}

async function launch(outDir, url, t, readyExpression = 'document.querySelectorAll(".activity-month-row--today").length===1') {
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
  const notifications = [];
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (!message.id) { notifications.push(message); return; }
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
  await cdp("Page.enable");
  try {
    await waitFor(evaluate, readyExpression, "browser fixture", 25000);
  } catch (error) {
    let snapshot;
    try {
      snapshot = await Promise.race([
        evaluate('({url:location.href,readyState:document.readyState,todayRows:document.querySelectorAll(".activity-month-row--today").length,rootText:document.getElementById("root")?.innerText?.slice(0,500),rootHtmlLength:document.getElementById("root")?.innerHTML.length,runtimeErrors:window.__qaRuntimeErrors?.slice(0,5)})'),
        sleep(3000).then(() => ({ diagnostic: "snapshot timed out after 3 seconds" })),
      ]);
    } catch (diagnosticError) {
      snapshot = { diagnostic: String(diagnosticError) };
    }
    throw new Error(`${error.message}; readiness snapshot: ${JSON.stringify(snapshot)}`, { cause: error });
  }
  return { cdp, evaluate, notifications };
  } catch (error) {
    await close();
    throw error;
  }
}
