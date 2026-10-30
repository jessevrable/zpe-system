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
const browserPath = [
  process.env.ZPE_BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].find((candidate) => candidate && existsSync(candidate));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const browserTestOptions = { timeout: 120000 };
after(() => esbuild.stop());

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

async function setText(evaluate, selector, value) {
  await evaluate(`(()=>{const input=document.querySelector(${JSON.stringify(selector)});if(!input||input.disabled)throw Error('Editable field missing');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event('input',{bubbles:true}));return true;})()`);
}
const countSelector = (date, field = "Contacts") => `tr[data-activity-date="${date}"] input[aria-label^="${field} for"]`;
async function countsReady(evaluate, date) { await waitFor(evaluate, `document.querySelector(${JSON.stringify(countSelector(date))})?.disabled===false`, "verified custom count inputs"); }
async function screenshot(cdp, name) {
  if (!process.env.ZPE_COMPETITION_ACTIVITY_SCREENSHOT_DIR) return;
  mkdirSync(process.env.ZPE_COMPETITION_ACTIVITY_SCREENSHOT_DIR, { recursive: true });
  const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  writeFileSync(path.join(process.env.ZPE_COMPETITION_ACTIVITY_SCREENSHOT_DIR, name + ".png"), Buffer.from(shot.data, "base64"));
}
test("custom-only counts autosave atomically, reload and retain historic definitions without fabricating native Activity", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await setText(evaluate, countSelector("2026-10-30"), "3");
  await setText(evaluate, countSelector("2026-10-30", "Appointments"), "2");
  await waitFor(evaluate, 'Object.values(window.__qaCounts.rows)[0]?.counts.contacts===3&&!document.querySelector(".competition-count-recovery")', "atomic count save acknowledged");
  assert.equal(await evaluate('window.__qaCounts.saves.length'), 1);
  assert.deepEqual(await evaluate('Object.values(window.__qaCounts.rows)[0].counts'), { contacts: 3, appointments: 2 });
  assert.equal(await evaluate('window.__qa.saves.length'), 0, "No native write for a genuine custom-only day");
  assert.equal(await evaluate('localStorage.getItem("__qa_rows")'), null, "No native Activity row or entered flag created");
  assert.match(await evaluate('document.querySelector(".activity-month-summary-note").textContent'), /No saved activity/);
  await cdp("Page.reload", { ignoreCache: true });
  await countsReady(evaluate, "2026-10-30");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(countSelector("2026-10-30"))}).value`), "3");
  await evaluate('window.__qaCounts.historical=true;window.dispatchEvent(new Event("zpe:competition-updated"));true');
  await waitFor(evaluate, '!document.querySelector("th.activity-competition-count")', "ended contest columns hidden");
  await evaluate('document.querySelector(\'tr[data-activity-date="2026-10-30"] .activity-date-button\').click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".competition-day-fields"))', "historical count Day Detail");
  assert.match(await evaluate('document.querySelector(".competition-day-fields").textContent'), /Team effort.*Contacts.*Conversations with a reached customer/s);
  assert.equal(await evaluate('document.querySelector(".competition-day-fields input").value'), "3");
  assert.equal(await evaluate('document.querySelector(".competition-day-fields input").disabled'), false, "Authorized recent operational correction stays available after contest closes");
  await setText(evaluate, ".competition-day-fields input", "4");
  await waitFor(evaluate, 'Object.values(window.__qaCounts.rows)[0]?.counts.contacts===4', "historical custom correction saved");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false });
  await evaluate('document.querySelector(".competition-day-fields").scrollIntoView({block:"center"});true');
  await screenshot(cdp, "activity-counts-historic-detail");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});
test("held and lost acknowledgements preserve newer edits and replay the original custom save before new work", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await evaluate('window.__qaCounts.mode="hold";true');
  await setText(evaluate, countSelector("2026-10-30"), "2");
  await waitFor(evaluate, 'typeof window.__qaCounts.release==="function"', "first custom request held");
  await setText(evaluate, countSelector("2026-10-30"), "5");
  await evaluate('window.__qaCounts.mode="success";window.__qaCounts.release();true');
  await waitFor(evaluate, 'Object.values(window.__qaCounts.rows)[0]?.counts.contacts===5&&!document.querySelector(".competition-count-recovery")', "newer draft saved after older acknowledgement");
  assert.equal(await evaluate('window.__qaCounts.saves.length'), 2);
  assert.notEqual(await evaluate('window.__qaCounts.saves[0].commandId'), await evaluate('window.__qaCounts.saves[1].commandId'));
  assert.equal(await evaluate('window.__qaCounts.saves[1].expectedVersion'), 1);
  await evaluate('window.__qaCounts.mode="lost-ack";true');
  await setText(evaluate, countSelector("2026-10-30"), "8");
  await waitFor(evaluate, 'document.querySelector(".competition-count-recovery")?.textContent.includes("Save unconfirmed")', "unknown acknowledgement retained");
  const guarded = await evaluate('(()=>{const e=new Event("beforeunload",{cancelable:true});window.dispatchEvent(e);return e.defaultPrevented;})()');
  assert.equal(guarded, true);
  await evaluate('[...document.querySelectorAll(".competition-count-recovery button")].find(x=>x.textContent==="Confirm original save").click();true');
  await waitFor(evaluate, '!document.querySelector(".competition-count-recovery")', "original audited receipt reconciled");
  assert.equal(await evaluate('window.__qaCounts.saves[2].commandId===window.__qaCounts.saves[3].commandId'), true);
  assert.equal(await evaluate('Object.values(window.__qaCounts.rows)[0].version'), 3, "Original replay never increments quantity/version twice");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});
test("device recovery failure keeps the original uncertain custom save reachable", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await evaluate(`(()=>{const original=Storage.prototype.setItem;window.__qaRestoreStorage=()=>{Storage.prototype.setItem=original};Storage.prototype.setItem=function(key,value){if(String(key).startsWith("zpe:competition-count-pending:v1:"))throw new DOMException("Synthetic device quota failure","QuotaExceededError");return original.call(this,key,value)};window.__qaCounts.mode="lost-ack";return true;})()`);
  await setText(evaluate, countSelector("2026-10-30"), "6");
  await waitFor(evaluate, 'document.querySelector(".activity-calendar-state")?.textContent.includes("recovery is unavailable")&&document.querySelector(".competition-count-recovery")?.textContent.includes("Save unconfirmed")', "storage warning and uncertain command remain visible together");
  assert.equal(await evaluate('document.querySelector(".competition-count-recovery")?.textContent.includes("Confirm original save")'), true);
  await evaluate('[...document.querySelectorAll(".competition-count-recovery button")].find(x=>x.textContent==="Confirm original save").click();true');
  await waitFor(evaluate, '!document.querySelector(".competition-count-recovery")&&document.querySelector(".activity-save-hint")?.textContent.includes("Competition counts saved")', "original receipt confirms despite unavailable device storage");
  assert.equal(await evaluate('window.__qaCounts.saves.length'), 2);
  assert.equal(await evaluate('window.__qaCounts.saves[0].commandId===window.__qaCounts.saves[1].commandId'), true);
  assert.equal(await evaluate('Object.values(window.__qaCounts.rows)[0].version'), 1);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
  await evaluate('window.__qaRestoreStorage();true');
});

test("memory-only pending counts survive Today, rollover and older-field navigation until original receipts resolve", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "initial Activity navigation settles");
  const selectMonth = async (month) => {
    await evaluate(`(()=>{const s=document.querySelector('#activity-month-select');s.focus();Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(s,${JSON.stringify(month)});s.dispatchEvent(new Event('change',{bubbles:true}));return true;})()`);
    await waitFor(evaluate, `document.querySelector('#activity-month-select').value===${JSON.stringify(month)}&&document.querySelector('tr[data-activity-date="${month}-30"] input[aria-label^=Calls]')?.disabled===false`, "selected month workdays verified");
  };
  await selectMonth("2026-09");
  await setText(evaluate, 'tr[data-activity-date="2026-09-30"] input[aria-label^=Calls]', "abc");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-review-errors"))', "older invalid native draft remains available for review");
  await selectMonth("2026-10");
  await countsReady(evaluate, "2026-10-30");
  await evaluate(`(()=>{const original=Storage.prototype.setItem;window.__qaRestoreStorage=()=>{Storage.prototype.setItem=original};Storage.prototype.setItem=function(key,value){if(String(key).startsWith('zpe:competition-count-pending:v1:'))throw new DOMException('Synthetic device quota failure','QuotaExceededError');return original.call(this,key,value)};window.__qaCounts.mode='lost-ack';return true;})()`);
  await setText(evaluate, countSelector("2026-10-30"), "6");
  await waitFor(evaluate, 'document.querySelector(".competition-count-recovery")?.textContent.includes("Save unconfirmed")', "unknown custom save remains in memory despite storage failure");
  assert.equal(await evaluate('Object.keys(localStorage).some(key=>key.startsWith("zpe:competition-count-pending:v1:"))'), false);
  await evaluate('[...document.querySelectorAll("button")].find(button=>button.textContent==="Today").click();true');
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "same-month Today focus remains allowed");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(countSelector("2026-10-30"))}).value`), "6");
  await evaluate('[...document.querySelectorAll("#activity-save-review-panel button")].find(button=>button.textContent==="Fix first error").click();true');
  await waitFor(evaluate, 'document.querySelector(".activity-save-message")?.textContent.includes("pending competition counts")', "older-field navigation uses the existing pending-count guard");
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'), "2026-10");
  await evaluate('window.__qaSetClock("2026-11-02T17:00:00Z");true');
  await waitFor(evaluate, 'Boolean(document.querySelector("#activity-month-select option[value=\\"2026-11\\"]"))&&document.querySelector(\'tr[data-activity-date="2026-10-30"] input[aria-label^=Calls]\')?.disabled===false', "new agency month arrives with the pending October scope retained");
  await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'), "2026-10", "automatic rollover preserves pending custom-only work");
  for (const action of ["today", "activity"]) {
    await evaluate(action === "today" ? '[...document.querySelectorAll("button")].find(button=>button.textContent==="Today").click();true' : 'document.querySelector("[data-nav-item=activity]").click();true');
    assert.equal(await evaluate('document.querySelector("#activity-month-select").value'), "2026-10");
  }
  const openCounts = async () => {
    await evaluate('(()=>{const opener=document.querySelector(\'tr[data-activity-date="2026-10-30"] .activity-date-button\');opener.focus();opener.click();return true;})()');
    await waitFor(evaluate, 'Boolean(document.querySelector(".competition-day-fields input"))', "historical custom definitions remain reachable");
  };
  const closeCounts = async () => {
    await evaluate('document.querySelector(".activity-calendar-dialog .activity-detail-modal__heading button").click();true');
    await waitFor(evaluate, '!document.querySelector(".activity-calendar-dialog")', "historical custom detail closes");
  };
  await openCounts();
  assert.equal(await evaluate('document.querySelector(".competition-day-fields input").value'), "6");
  await closeCounts();
  const confirm = async () => {
    await evaluate('[...document.querySelectorAll(".competition-count-recovery button")].find(button=>button.textContent==="Confirm original save").click();true');
    await waitFor(evaluate, '!document.querySelector(".competition-count-recovery")', "original receipt resolves without losing the selected month");
    assert.equal(await evaluate('document.querySelector("#activity-month-select").value'), "2026-10", "a refused Today action never resumes automatically after resolution");
  };
  await confirm();
  await evaluate('window.__qaHoldNavigationFrames();[...document.querySelectorAll("button")].find(button=>button.textContent==="Today").click();true');
  await waitFor(evaluate, 'window.__qaHeldNavigationFrames.length>0', "cross-month Today navigation is queued before another custom edit");
  await openCounts();
  await evaluate('window.__qaCounts.mode="lost-ack";true');
  await setText(evaluate, ".competition-day-fields input", "7");
  await waitFor(evaluate, 'window.__qaCounts.saves.length===3&&document.querySelector(".competition-count-recovery")?.textContent.includes("Save unconfirmed")', "new pending counts arrive after navigation was queued");
  await closeCounts();
  await evaluate('window.__qaReleaseNavigationFrames();new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'), "2026-10", "queued navigation checks the latest pending state");
  await openCounts();
  assert.equal(await evaluate('document.querySelector(".competition-day-fields input").value'), "7");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false });
  await evaluate('document.querySelector(".competition-day-fields").scrollIntoView({block:"center"});true');
  await screenshot(cdp, "activity-memory-only-counts-retained");
  await closeCounts();
  await confirm();
  assert.equal(await evaluate('window.__qaCounts.saves[0].commandId===window.__qaCounts.saves[1].commandId&&window.__qaCounts.saves[2].commandId===window.__qaCounts.saves[3].commandId'), true);
  assert.equal(await evaluate('Object.values(window.__qaCounts.rows)[0].version'), 2);
  await evaluate('[...document.querySelectorAll("button")].find(button=>button.textContent==="Today").click();true');
  await waitFor(evaluate, 'document.querySelector("#activity-month-select").value==="2026-11"&&document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "new explicit Today works after counts resolve");
  assert.equal(await evaluate('window.__qa.saves.length'), 0, "custom recovery never fabricates a native Activity save");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
  await evaluate('window.__qaRestoreStorage();true');
});

test("confirmed custom read revocation purges its scope and fences a late accepted acknowledgement", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await evaluate('window.__qaCounts.mode="hold";true');
  await setText(evaluate, countSelector("2026-10-30"), "6");
  await waitFor(evaluate, 'typeof window.__qaCounts.release==="function"', "captured original request is held");
  await evaluate(`(()=>{const prefix="zpe:competition-count-pending:v1:";const key=Object.keys(localStorage).find(k=>k.startsWith(prefix));const original=JSON.parse(localStorage.getItem(key));const other={...original,scope:{...original.scope,monthKey:"2026-09",dateKey:"2026-09-29"},phase:"uncertain",commandId:"other-month-original"};const s=other.scope;window.__qaOtherCountKey=prefix+encodeURIComponent(JSON.stringify([s.agencyId,s.userId,s.repId,s.monthKey,s.contestId,s.definitionVersion,s.dateKey,s.operationOrigin]));localStorage.setItem(window.__qaOtherCountKey,JSON.stringify(other));const fetcher=window.__qaFetchCounts;window.__qaRestoreCountFetch=()=>{window.__qaFetchCounts=fetcher};window.__qaFetchCounts=async(url,options)=>!options?.method||options.method==="GET"?new Response(JSON.stringify({ok:false,reason:"FORBIDDEN",message:"Fixture read access revoked"}),{status:403,headers:{"Content-Type":"application/json"}}):fetcher(url,options);const setter=Storage.prototype.setItem;window.__qaRestoreRevokedStorage=()=>{Storage.prototype.setItem=setter};Storage.prototype.setItem=function(key,value){if(String(key).startsWith(prefix))throw new DOMException("Synthetic recovery quota","QuotaExceededError");return setter.call(this,key,value)};return true;})()`);
  await setText(evaluate, countSelector("2026-10-30"), "7");
  await waitFor(evaluate, 'document.querySelector(".activity-calendar-state")?.textContent.includes("recovery is unavailable")', "device warning exposes explicit refresh while a request is held");
  await evaluate('[...document.querySelectorAll(".activity-calendar-state button")].find(x=>x.textContent==="Refresh competition fields").click();true');
  await waitFor(evaluate, 'document.body.textContent.includes("Fixture read access revoked")&&!document.querySelector(".competition-count-input")', "confirmed read revocation protects the context");
  assert.equal(await evaluate('Object.keys(localStorage).filter(k=>k.startsWith("zpe:competition-count-pending:v1:")&&k!==window.__qaOtherCountKey).length'), 0);
  assert.equal(await evaluate('localStorage.getItem(window.__qaOtherCountKey)!==null'), true);
  await evaluate('window.__qaCounts.mode="success";window.__qaCounts.release();true');
  await waitFor(evaluate, 'Object.values(window.__qaCounts.rows)[0]?.counts.contacts===6', "original response is delivered late");
  assert.equal(await evaluate('document.querySelector(".competition-count-input")===null'), true, "A late acknowledgement cannot restore revoked private context");
  await evaluate('window.__qaRestoreRevokedStorage();window.__qaRestoreCountFetch();window.dispatchEvent(new Event("focus"));true');
  await countsReady(evaluate, "2026-10-30");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(countSelector("2026-10-30"))}).value`), "6");
  assert.equal(await evaluate('document.querySelector(".competition-count-recovery")===null'), true);
  assert.equal(await evaluate('window.__qaCounts.saves.length'), 1, "Reauthorization reads accepted truth without restoring a purged pending command");
});

test("confirmed custom write revocation purges only the rejected date command", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await evaluate(`(()=>{const fetcher=window.__qaFetchCounts;window.__qaFetchCounts=async(url,options)=>{if(options?.method==="POST"){await new Promise(resolve=>window.__qaReleaseDeniedCount=resolve);return new Response(JSON.stringify({ok:false,reason:"FORBIDDEN",message:"Fixture write access revoked",receiptOutcome:"NOT_ACCEPTED"}),{status:403,headers:{"Content-Type":"application/json"}})}const response=await fetcher(url,options);if(window.__qaHoldLateRead)await new Promise(resolve=>window.__qaReleaseLateRead=resolve);return response};return true;})()`);
  await setText(evaluate, countSelector("2026-10-30"), "3");
  await waitFor(evaluate, 'typeof window.__qaReleaseDeniedCount==="function"', "write authority result is held");
  await evaluate(`(()=>{const prefix="zpe:competition-count-pending:v1:";window.__qaRejectedCountKey=Object.keys(localStorage).find(k=>k.startsWith(prefix));const original=JSON.parse(localStorage.getItem(window.__qaRejectedCountKey));const other={...original,scope:{...original.scope,dateKey:"2026-10-29"},phase:"uncertain",commandId:"other-date-original"};const s=other.scope;window.__qaOtherCountKey=prefix+encodeURIComponent(JSON.stringify([s.agencyId,s.userId,s.repId,s.monthKey,s.contestId,s.definitionVersion,s.dateKey,s.operationOrigin]));localStorage.setItem(window.__qaOtherCountKey,JSON.stringify(other));window.__qaHoldLateRead=true;const setter=Storage.prototype.setItem;window.__qaRestoreRevokedStorage=()=>{Storage.prototype.setItem=setter};Storage.prototype.setItem=function(key,value){if(String(key).startsWith(prefix))throw new DOMException("Synthetic recovery quota","QuotaExceededError");return setter.call(this,key,value)};return true;})()`);
  await setText(evaluate, countSelector("2026-10-30"), "4");
  await waitFor(evaluate, 'document.querySelector(".activity-calendar-state")?.textContent.includes("recovery is unavailable")', "device warning exposes explicit refresh");
  await evaluate('[...document.querySelectorAll(".activity-calendar-state button")].find(x=>x.textContent==="Refresh competition fields").click();true');
  await waitFor(evaluate, 'typeof window.__qaReleaseLateRead==="function"', "older authorized read is held");
  await evaluate('window.__qaReleaseDeniedCount();true');
  await waitFor(evaluate, 'document.body.textContent.includes("Editing is not authorized for this context")&&!document.querySelector(".competition-count-input")', "known write denial protects editing");
  assert.equal(await evaluate('localStorage.getItem(window.__qaRejectedCountKey)===null'), true);
  assert.equal(await evaluate('localStorage.getItem(window.__qaOtherCountKey)!==null'), true);
  await evaluate('window.__qaReleaseLateRead();true');
  await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
  assert.equal(await evaluate('document.querySelector(".competition-count-input")===null'), true, "An older authorized read cannot undo a newer write denial");
  assert.equal(await evaluate('window.__qaCounts.saves.length'), 0);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await evaluate('window.__qaRestoreRevokedStorage();true');
});

test("populated standard Activity keeps OOO custom work locked, partial days editable and keyboard navigation usable", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await setText(evaluate, countSelector("2026-10-30"), "7");
  await waitFor(evaluate, '!document.querySelector(".competition-count-recovery")&&Object.values(window.__qaCounts.rows).length===1', "saved quantities");
  await evaluate(`localStorage.setItem('__qa_rows',JSON.stringify([{id:'synthetic-populated-row',date:'2026-10-30',
    activityOwnerRep:{repId:'qa-rep',displayName:'Synthetic Rep'},actingUser:{userId:'qa-user',displayName:'Synthetic User'},
    values:{calls:120,talkTimeMinutes:180,policyQuotes:8,soldPolicies:4,soldAllstateItems:5,soldNonAllstateItems:2,
      soldAllstatePremium:12345.67,soldNonAllstatePremium:2345.89,totalHouseholdsSold:3,bundledHouseholds:1,financialServicesReferrals:2},
    householdDetail:'Synthetic household details retained',detailCompletion:{soldAllstatePremiumProvided:true,soldNonAllstatePremiumProvided:true,householdDetailProvided:true},
    status:'PRODUCTION_OFFICIAL_ACCEPTED',storageMode:'FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE',productionPersistence:true,
    officialActivityState:true,officialProductionPersistence:true,feedsPersonalRepStats:true,feedsCompetitionStandings:false,
    userRepMappingStatus:'RESOLVED_SELF_ENTRY',selfEntry:true,createdAt:'2026-10-30T17:00:00Z',updatedAt:'2026-10-30T17:00:00Z',editCount:0,
    boundary:window.__qa.nativeBoundary,editReviewState:'INSIDE_SELF_EDIT_WINDOW',sharedVisibleActivityState:false,feedsOfficialStats:false,feedsLeaderboard:false,feedsOperatingOverviewOfficialMetrics:false,feedsReportsOrExports:false,feedsCompensation:false,feedsCrmOrAllstate:false,sourceProvenance:{appLocalOnly:false,dogfoodMigrated:false}}]));true`);
  await cdp("Page.reload", { ignoreCache: true }); await countsReady(evaluate, "2026-10-30");
  assert.equal(await evaluate('document.querySelector(\'.activity-month-row--today input[aria-label^="Calls"]\').value'), "120");
  assert.match(await evaluate('document.querySelector(".activity-month-summary-note").textContent'), /Saved Activity from 1 day/);
  assert.equal(await evaluate('document.querySelector(".activity-month-summary strong").textContent'), "120");
  await evaluate('window.__qaCalendar.availability["qa-agency:qa-rep:2026-10-30"]={dateKey:"2026-10-30",workingHours:0,standardHours:8,version:1};window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate, `document.querySelector(${JSON.stringify(countSelector("2026-10-30"))})?.disabled===true&&document.querySelector('.activity-month-row--today')?.classList.contains('activity-month-row--ooo')`, "OOO lock reaches custom cells");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(countSelector("2026-10-30"))}).value`), "7");
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await screenshot(cdp, "activity-custom-full-ooo-retained");
  await evaluate('window.__qaCalendar.availability["qa-agency:qa-rep:2026-10-30"]={dateKey:"2026-10-30",workingHours:2,standardHours:8,version:2};window.dispatchEvent(new Event("focus"));true');
  await countsReady(evaluate, "2026-10-30");
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today .activity-availability-badge")?.textContent==="2h"', "partial day hours visible");
  for (const width of [1440, 1180]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 960, deviceScaleFactor: 1, mobile: false });
    const geometry = await evaluate('(()=>{const pane=document.querySelector(".activity-month-table-wrap"),row=document.querySelector(".activity-month-row--today");return {page:document.documentElement.scrollWidth,viewport:innerWidth,pane:pane.clientWidth,content:pane.scrollWidth,rowHeight:row.getBoundingClientRect().height,blankRows:[...pane.querySelectorAll("tbody tr")].filter(r=>!r.classList.contains("activity-month-row--today")&&![...r.querySelectorAll("input")].some(x=>x.value)).map(r=>r.getBoundingClientRect().height),inputs:[...row.querySelectorAll("input")].map(x=>({value:x.value,width:x.clientWidth,scroll:x.scrollWidth}))};})()');
    assert.ok(geometry.page <= geometry.viewport, JSON.stringify(geometry)); assert.ok(geometry.rowHeight <= 96, JSON.stringify(geometry)); assert.ok(geometry.blankRows.every(h=>h<=50),JSON.stringify(geometry));
    assert.ok(geometry.inputs.filter(x => x.value).every(x => x.scroll <= x.width + 1), JSON.stringify(geometry));
    if (process.env.ZPE_COMPETITION_ACTIVITY_SCREENSHOT_DIR) writeFileSync(path.join(process.env.ZPE_COMPETITION_ACTIVITY_SCREENSHOT_DIR,
      `activity-custom-geometry-${width}.json`), JSON.stringify(geometry, null, 2));
    await evaluate('document.querySelector(".activity-month-table-wrap").scrollLeft=document.querySelector(".activity-month-table-wrap").scrollWidth;true');
    await screenshot(cdp, `activity-custom-populated-partial-${width}`);
  }
  await evaluate(`document.querySelector(${JSON.stringify(countSelector("2026-10-30"))}).focus();document.activeElement.setSelectionRange(1,1);true`);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  assert.match(await evaluate('document.activeElement?.getAttribute("aria-label")'), /^Appointments for/);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});
test("custom-only worked weekend and holiday remain visible after projection-day selection is removed", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await countsReady(evaluate, "2026-10-30");
  await evaluate('window.__qaCalendar.holidays=[{dateKey:"2026-10-21",name:"Synthetic agency holiday"}];window.dispatchEvent(new Event("focus"));true');
  await evaluate('document.querySelector(".activity-actions-trigger").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-actions-popover"))', "working-date action");
  await evaluate('[...document.querySelectorAll(".activity-actions-popover button")].find(x=>x.textContent==="Add weekend day").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-dialog"))', "working-date choices");
  for (const date of ["2026-10-21", "2026-10-24"]) await evaluate(`document.querySelector('.activity-planning-dialog input[value="${date}"]').click();true`);
  await evaluate('[...document.querySelectorAll(".activity-planning-dialog button")].find(x=>x.textContent==="Add to calendar").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "both working dates added");
  await evaluate('[...document.querySelectorAll(".activity-planning-dialog button")].find(x=>x.textContent==="Close").click();true');
  for (const date of ["2026-10-21", "2026-10-24"]) {
    await countsReady(evaluate, date); await setText(evaluate, countSelector(date), "2");
    await waitFor(evaluate, `Object.values(window.__qaCounts.rows).some(r=>r.dateKey==="${date}"&&r.counts.contacts===2)&&!document.querySelector('.competition-count-recovery')`, "custom-only nonworking-date saved");
    await evaluate(`document.querySelector('tr[data-activity-date="${date}"] .activity-date-button').click();true`);
    await waitFor(evaluate, 'Boolean(document.querySelector(".activity-working-day-control button"))', "projection selection control");
    await evaluate('document.querySelector(".activity-working-day-control button").click();true');
    await waitFor(evaluate, 'document.querySelector(".activity-working-day-control button")?.getAttribute("aria-pressed")==="false"', "projection date removed");
    await evaluate('document.querySelector(".activity-detail-modal__heading button").click();true');
    assert.equal(await evaluate(`document.querySelector(${JSON.stringify(countSelector(date))})?.value`), "2", "Saved custom work keeps the nonworking row reachable");
  }
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.equal(await evaluate('Object.values(window.__qaCounts.rows).reduce((n,r)=>n+r.counts.contacts,0)'), 4);
  assert.deepEqual(await evaluate('window.__qaCalendar.holidays'), [{ dateKey: "2026-10-21", name: "Synthetic agency holiday" }]);
  assert.match(await evaluate('document.querySelector(".activity-month-summary-note").textContent'), /No saved activity/);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});
test("Admin selected-Rep counts use current month, guard pending switches and preserve historical context", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local browser and Node WebSocket.");
  const { evaluate } = await launch(await getAdminFixture(), "/", t, 'Boolean(document.querySelector(\'select[aria-label="Rep"]\'))');
  assert.equal(await evaluate('document.querySelector(\'select[aria-label="Rep"]\').value'), "");
  await evaluate('(()=>{const s=document.querySelector(\'select[aria-label="Rep"]\');s.value="rep-two";s.dispatchEvent(new Event("change",{bubbles:true}));return true;})()');
  await countsReady(evaluate, "2026-10-29");
  assert.equal(await evaluate('document.querySelector(\'input[aria-label="Month"]\').value'), "2026-10");
  await evaluate('window.__qaCounts.mode="hold";true');
  await setText(evaluate, countSelector("2026-10-29"), "6");
  await waitFor(evaluate, 'typeof window.__qaCounts.release==="function"', "Admin count write in flight");
  await evaluate('(()=>{const s=document.querySelector(\'select[aria-label="Rep"]\');s.value="rep-one";s.dispatchEvent(new Event("change",{bubbles:true}));return true;})()');
  await waitFor(evaluate, 'Boolean(document.querySelector("#activity-context-title"))', "pending count guards Rep switch");
  assert.equal(await evaluate('window.__qaCounts.saves[0].repId'), "rep-two");
  await evaluate('window.__qaCounts.mode="success";window.__qaCounts.release();true');
  await waitFor(evaluate, 'Boolean([...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Continue"))', "saved count permits switch");
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(x=>x.textContent==="Continue").click();true');
  await countsReady(evaluate, "2026-10-29");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(countSelector("2026-10-29"))}).value`), "");
  await evaluate('(()=>{const s=document.querySelector(\'input[aria-label="Month"]\');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(s,"2026-06");s.dispatchEvent(new Event("input",{bubbles:true}));s.dispatchEvent(new Event("change",{bubbles:true}));return true;})()');
  await waitFor(evaluate, 'Boolean(document.querySelector(\'tr[data-activity-date="2026-06-15"] .activity-date-button\'))', "past-month original contest detail entry");
  await evaluate('document.querySelector(\'tr[data-activity-date="2026-06-15"] .activity-date-button\').click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".competition-day-fields input"))', "past-month custom definitions");
  assert.equal(await evaluate('document.querySelector(".competition-day-fields input").value'), "", "Same field name in another contest never inherits prior counts");
  assert.equal(await evaluate('document.querySelector(".competition-day-fields input").disabled'), false, "Admin historical lane remains available");
  await evaluate('document.querySelector(".activity-detail-modal__heading button").click();true');
  await evaluate('(()=>{const s=document.querySelector(\'select[aria-label="Rep"]\');s.value="rep-two";s.dispatchEvent(new Event("change",{bubbles:true}));return true;})()');
  await countsReady(evaluate, "2026-10-29");
  assert.equal(await evaluate('document.querySelector(\'input[aria-label="Month"]\').value'), "2026-10", "Changing Rep returns to current agency month");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(countSelector("2026-10-29"))}).value`), "6", "Original Rep's saved contest facts remain scoped");
  assert.equal(await evaluate('window.__qa.saves.length'), 0, "Admin custom-only entry uses no native amendment");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});


// This isolated harness renders the actual standard Activity components; all boundaries below are synthetic.
const entry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { ActivityEntryClient } from "./src/august-mvp-shell/activity/activity-entry-client";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY } from "./src/august-mvp-shell/activity/types";
import { SurfaceNavigation } from "./src/august-mvp-shell/shell-navigation";
const fixtureQuery = new URLSearchParams(location.search);
fixtureQuery.set("focus", "today");
history.replaceState({page:"home"}, "", "/home");
history.pushState({page:"activity"}, "", "/activity?" + fixtureQuery.toString());
window.__qa = {routerPaths:[], saves:[], saveMode:"success", repId:"qa-rep", nativeBoundary:PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY};
window.__qa.setRep = (repId) => { window.__qa.repId = repId; window.dispatchEvent(new Event("qa-rep-change")); };
window.addEventListener("popstate", () => window.__qa.routerPaths.push(location.pathname));
const activityRoot = createRoot(document.getElementById("root"));
window.__qa.unmountActivity = () => activityRoot.unmount();
window.__qa.rerender = () => activityRoot.render(React.createElement(React.Fragment, null,
  React.createElement(SurfaceNavigation,{activeId:"activity"}), React.createElement(ActivityEntryClient)));
window.__qa.rerender();
`;

const personalFixtureModule = String.raw`
export function resolveAuthenticatedPersonalRepContext(){
  const qa=window.__qa;
  if(qa?.adminMode&&!qa.adminPersonal)return {kind:"protected",reason:"NON_REP_ROLE"};
  return {kind:"resolved",context:{agencyId:qa?.adminMode?"agency-one":"qa-agency",userId:qa?.adminMode?qa.userId:"qa-user",
    rep:{id:qa?.repId??"qa-rep",displayName:qa?.adminMode?"Rep One":"Synthetic Rep"}}};
}
`;
const authFixtureModule = String.raw`
import React from "react";
`+personalFixtureModule+String.raw`
const repState={kind:"authenticated",context:{scope:"OWN_REP",user:{id:"qa-user",agencyId:"qa-agency",displayName:"Synthetic User"},
  role:"REP",rep:{id:"qa-rep",displayName:"Synthetic Rep"},capabilities:["VIEW_OWN_ACTIVITY","EDIT_OWN_RECENT_ACTIVITY"]}};
const adminState={kind:"authenticated",context:{scope:"AGENCY",user:{id:"admin-one",agencyId:"agency-one",displayName:"Admin One"},
  role:"ADMIN",capabilities:["VIEW_AGENCY_SETUP","VIEW_REP_ACTIVITY","AMEND_ACTIVITY"]}};
export function useAuthSession(){
  React.useSyncExternalStore(notify=>{window.addEventListener("qa-rep-change",notify);return ()=>window.removeEventListener("qa-rep-change",notify)},
    ()=>[window.__qa?.repId,window.__qa?.userId,window.__qa?.adminPersonal].join(":"));
  const qa=window.__qa;
  if(qa?.adminMode){adminState.context.user.id=qa.userId||"admin-one";adminState.context.repParticipation=qa.adminPersonal;
    adminState.context.personalRep=qa.adminPersonal?{scope:"OWN_REP",rep:{id:"rep-one",displayName:"Rep One"},capabilities:["VIEW_OWN_ACTIVITY","EDIT_OWN_RECENT_ACTIVITY"]}:undefined;
    return {state:adminState};}
  return {state:repState};
}
export function AuthControls(){return React.createElement("button",{type:"button"},"Sign out");}
export function ProtectedActivityAccess({children}){return children;}
export function ProtectedPersonalAccess({children}){return children;}
`;

const adminEntry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { ActivityAccessPanel } from "./src/august-mvp-shell/activity/activity-access-panel";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY } from "./src/august-mvp-shell/activity/types";
import { AugustMvpSurfacePage } from "./src/august-mvp-shell/app-frame";
import { PerformanceDraftProvider } from "./src/auth/performance-drafts";
import { PrivatePlanningSessionProvider } from "./src/august-mvp-shell/goals/private-planning-session-state";
const NativeDate=globalThis.Date,fixed=NativeDate.parse("2026-10-29T17:00:00Z");
globalThis.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}};
const values={calls:12,talkTimeMinutes:0,policyQuotes:0,soldPolicies:0,soldAllstateItems:0,
  soldNonAllstateItems:0,soldAllstatePremium:0,soldNonAllstatePremium:0,totalHouseholdsSold:0,
  bundledHouseholds:0,financialServicesReferrals:0};
function makeRow(repId,date,calls=12){return {id:"production-activity-"+repId+"-"+date,date,updatedAt:"2026-06-15T18:00:00Z",
  createdAt:"2026-06-15T18:00:00Z",editCount:0,values:{...values,calls},householdDetail:"",detailCompletion:{soldAllstatePremiumProvided:false,
  soldNonAllstatePremiumProvided:false,householdDetailProvided:false},activityOwnerRep:{repId:"rep-one",displayName:"Rep One"},
  actingUser:{userId:"rep-user",displayName:"Rep One"},userRepMappingStatus:"RESOLVED_SELF_ENTRY",selfEntry:true,
  status:"PRODUCTION_OFFICIAL_ACCEPTED",storageMode:"FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",productionPersistence:true,
  officialActivityState:true,officialProductionPersistence:true,sharedVisibleActivityState:false,feedsPersonalRepStats:true,
  feedsOfficialStats:false,feedsLeaderboard:false,feedsCompetitionStandings:false,feedsOperatingOverviewOfficialMetrics:false,
  feedsReportsOrExports:false,feedsCompensation:false,feedsCrmOrAllstate:false,boundary:PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,
  sourceProvenance:{appLocalOnly:false,dogfoodMigrated:false}};}
const qa=window.__qa={adminMode:true,adminPersonal:new URLSearchParams(location.search).has("qaAdminPersonal"),
  repId:"rep-one",userId:"admin-one",reads:0,readTargets:[],saves:[],ownSaves:[],release:null,routerPaths:[],
  saveMode:"defer",readMode:"success",ownReceipts:{},rowsByRep:{"rep-one":[makeRow("rep-one","2026-06-15"),makeRow("rep-one","2026-06-16"),makeRow("rep-one","2026-10-29",5)],
    "rep-two":[{...makeRow("rep-two","2026-06-15",70),activityOwnerRep:{repId:"rep-two",displayName:"Rep Two"}}]}};
const rowAt=(repId,date)=>qa.rowsByRep[repId]?.find(x=>x.date===date);
function writeRow(repId,formValues,origin){
  const prior=rowAt(repId,formValues.date),saved={...(prior||makeRow(repId,formValues.date)),
    values:Object.fromEntries(Object.keys(values).map(key=>[key,Number(formValues[key]||0)])),householdDetail:formValues.householdDetail||"",
    activityOwnerRep:{repId,displayName:repId==="rep-one"?"Rep One":"Rep Two"},actingUser:{userId:qa.userId,displayName:"Admin One"},
    userRepMappingStatus:origin,updatedAt:"2026-10-29T18:00:00."+(qa.saves.length+qa.ownSaves.length)+"Z",editCount:prior?prior.editCount+1:0};
  saved.detailCompletion={soldAllstatePremiumProvided:saved.values.soldAllstatePremium>0,soldNonAllstatePremiumProvided:saved.values.soldNonAllstatePremium>0,householdDetailProvided:!!saved.householdDetail.trim()};
  qa.rowsByRep[repId]=(qa.rowsByRep[repId]||[]).filter(x=>x.date!==saved.date).concat(saved);return saved;
}
qa.ownRepository={durableStorageStatus:new URLSearchParams(location.search).has("qaOwnReadPending")?{kind:"loading",detail:"Synthetic own read pending"}:{kind:"available",detail:"Synthetic own read"},
  listActivityRowsForRep:(repId)=>qa.adminPersonal&&repId==="rep-one"?qa.rowsByRep[repId]:[],
  refreshActivityRows:async()=>({ok:true,rows:qa.adminPersonal?qa.rowsByRep["rep-one"]:[]}),
  createActivityRow:async({formValues})=>{qa.ownSaves.push({kind:"create",formValues});return {ok:true,row:writeRow("rep-one",formValues,"RESOLVED_SELF_ENTRY"),trace:{},message:"Saved own Activity"};},
  updateActivityRow:async(id,{formValues,expectedRevision})=>{qa.ownSaves.push({kind:"update",id,formValues,expectedRevision});
    const fingerprint=JSON.stringify({id,formValues,expectedRevision});
    if(qa.ownReceipts[fingerprint])return {ok:true,row:qa.ownReceipts[fingerprint],trace:{},message:"Confirmed original own receipt"};
    if(qa.ownSaveMode==="denied")return {ok:false,protectedReason:"EDIT_WINDOW_CLOSED",issues:[],message:"Own edit denied"};
    if(qa.ownSaveMode==="hold")await new Promise(resolve=>qa.releaseOwn=resolve);
    const saved=writeRow("rep-one",formValues,"RESOLVED_SELF_ENTRY");qa.ownReceipts[fingerprint]=saved;
    if(qa.ownSaveMode==="lost")return {ok:false,protectedReason:"WRITE_OUTCOME_UNCONFIRMED",issues:[],message:"Synthetic reply lost after own commit"};
    return {ok:true,row:saved,trace:{},message:"Saved own Activity"};}};
qa.setOwnRead=(kind)=>{qa.ownRepository.durableStorageStatus={kind,detail:"Synthetic personal read"};qa.repositoryVersion=(qa.repositoryVersion||0)+1;window.dispatchEvent(new Event("qa-own-repository"));};
window.fetch=async(input,init={})=>{
  const url=String(input);
  const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{"content-type":"application/json"}});
  if(url==="/api/august-mvp/admin-activity" && !init.method)
    return json({ok:true,targets:[{id:"rep-one",displayName:"Rep One"},{id:"rep-two",displayName:"Rep Two"}]});
  if(url.startsWith("/api/august-mvp/admin-activity?")){
    const repId=new URL(url,location.href).searchParams.get("repId");qa.reads++;qa.readTargets.push(repId);
    if(qa.readMode==="deniedTarget") return json({ok:false,detail:"Target access denied",protectedReason:"TARGET_INELIGIBLE"},403);
    const data={ok:true,target:{id:repId,displayName:repId==="rep-one"?"Rep One":"Rep Two"},rows:structuredClone(qa.rowsByRep[repId]||[])};
    if(qa.readMode==="hold")return new Promise(resolve=>qa.releaseRead=()=>resolve(json(data)));
    return json(data);}
  if(init.method==="POST"){
    const body=JSON.parse(init.body);qa.saves.push(body);
    if(qa.saveMode==="offline") throw new Error("synthetic offline");
    if(qa.saveMode==="hold") return new Promise(()=>{});
    if(qa.saveMode==="revoked") return json({ok:false,detail:"Session unavailable"},401);
    if(qa.saveMode==="denied") return json({ok:false,detail:"Admin Activity access is unavailable",protectedReason:"ADMIN_AUTHORITY_DENIED"},403);
    if(qa.saveMode==="conflict") {
      const current=rowAt(body.targetRepId,body.formValues.date);current.values={...current.values,calls:17};current.updatedAt="2026-10-22T17:00:00Z";current.editCount++;
      qa.saveMode="success";
      return json({ok:false,detail:"Saved row changed"},409);
    }
    if(qa.saveMode==="createConflict" && body.expectedAbsent===true) {
      const collision={...makeRow(body.targetRepId,body.formValues.date,17),updatedAt:"2026-10-22T17:00:00Z"};
      qa.rowsByRep[body.targetRepId].push(collision);qa.saveMode="success";
      return json({ok:false,detail:"Rep saved this day first"},409);
    }
    const complete=()=>json({ok:true,row:writeRow(body.targetRepId,body.formValues,body.expectedAbsent?"ADMIN_CREATE":"ADMIN_AMENDMENT")});
    if(qa.saveMode==="defer" && qa.saves.length===1)
      return new Promise(resolve=>{qa.release=()=>resolve(complete());});
    return complete();
  }
  return json({ok:false,detail:"Unexpected synthetic request"},503);
};
const root=createRoot(document.getElementById("root"));
const content=()=>new URLSearchParams(location.search).has("qaAdminFullShell")?React.createElement(PerformanceDraftProvider,null,
  React.createElement(PrivatePlanningSessionProvider,null,React.createElement(AugustMvpSurfacePage,{surfaceId:"activity"}))):React.createElement(ActivityAccessPanel);
window.__qa.remount=()=>{root.render(null);setTimeout(()=>root.render(content()),20);};
root.render(content());
`;

// Synthetic server boundary for the real working-calendar client hook. No
// Activity row is created by these requests; backend persistence is tested separately.
const calendarBoundary = String.raw`
(() => {
  const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const storeKey='__qa_calendar_selections',availabilityKey='__qa_calendar_availability';
  const calendar=window.__qaCalendar={bootId:crypto.randomUUID(),requests:[],selections:JSON.parse(sessionStorage.getItem(storeKey)||'{}'),
    availability:JSON.parse(sessionStorage.getItem(availabilityKey)||'{}'),
    holidays:new URLSearchParams(location.search).has('qaHolidayToday')?[{dateKey:today(),name:'Synthetic agency holiday'}]:[],
    readMode:new URLSearchParams(location.search).has('qaHoldInitialCalendar')?'hold':'ready',writeMode:'ready',receipts:{}};
  let otherFetch=window.fetch.bind(window);
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
  const fetchCalendar=async(input,init={})=>{
    const url=new URL(String(input),location.href);
    if(url.pathname==='/api/competitions/activity')return window.__qaFetchCounts(input,init);
    if(url.pathname!=='/api/august-mvp/working-calendar')return otherFetch(input,init);
    const qa=window.__qa||{};const repId=url.searchParams.get('repId')||qa.repId||'qa-rep';
    const userId=qa.adminMode?(qa.userId||'admin-one'):'qa-user';const agencyId=qa.adminMode?'agency-one':'qa-agency';
    if(!init.method||init.method==='GET'){
      if(calendar.readMode==='failed')return json({ok:false,reason:'UNAVAILABLE',message:'Synthetic calendar unavailable'},503);
      const monthKey=url.searchParams.get('monthKey');
      const read=()=>json({ok:true,snapshot:{userId,agencyId,repId,monthKey,today:today(),holidays:calendar.holidays.filter(h=>h.dateKey.startsWith(monthKey)),
        selections:Object.entries(calendar.selections).filter(([key])=>key.startsWith(agencyId+':'+repId+':'+monthKey)).map(([,value])=>value),
        availability:Object.entries(calendar.availability).filter(([key])=>key.startsWith(agencyId+':'+repId+':'+monthKey)).map(([,value])=>value)}});
      if(calendar.readMode==='hold')return new Promise(resolve=>{calendar.releaseRead=()=>resolve(read());});
      return read();
    }
    const command=JSON.parse(init.body);calendar.requests.push(command);
    const targetRep=command.repId||repId;const key=agencyId+':'+targetRep+':'+command.dateKey;
    const apply=()=>{
      if(calendar.receipts[command.commandId]){
        const receipt=calendar.receipts[command.commandId];
        return JSON.stringify(command)===receipt.fingerprint?json({...receipt.response,replayed:true,changed:false}):json({ok:false,reason:'CONFLICT'},409);
      }
      if(command.action==='SET_WORKING_DATES'||command.action==='SET_AVAILABILITY'){
        const data=command.action==='SET_AVAILABILITY'?calendar.availability:calendar.selections;
        for(const entry of command.entries){
          if((data[agencyId+':'+targetRep+':'+entry.dateKey]?.version??null)!==entry.expectedVersion)return json({ok:false,reason:'CONFLICT',message:'Synthetic calendar changed'},409);
        }
        let changed=false;
        const confirmed=command.entries.map(entry=>{
          const entryKey=agencyId+':'+targetRep+':'+entry.dateKey,prior=data[entryKey];
          const same=command.action==='SET_AVAILABILITY'?prior?.workingHours===entry.workingHours:prior?.selected===true;
          const after=command.action==='SET_AVAILABILITY'?{dateKey:entry.dateKey,workingHours:entry.workingHours,standardHours:8,version:same?prior.version:(prior?.version??0)+1}
            :{dateKey:entry.dateKey,selected:true,version:same?prior.version:(prior?.version??0)+1};
          if(!same){changed=true;data[entryKey]=after;}
          return after;
        });
        sessionStorage.setItem(storeKey,JSON.stringify(calendar.selections));sessionStorage.setItem(availabilityKey,JSON.stringify(calendar.availability));
        const response={ok:true,action:command.action,monthKey:command.monthKey,selections:command.action==='SET_WORKING_DATES'?confirmed:[],availability:command.action==='SET_AVAILABILITY'?confirmed:[],changed,replayed:false};
        calendar.receipts[command.commandId]={fingerprint:JSON.stringify(command),response};return json(response);
      }
      const existing=calendar.selections[key];
      if((existing?.version??null)!==command.expectedVersion)return json({ok:false,reason:'CONFLICT',message:'Synthetic calendar changed'},409);
      const selection={dateKey:command.dateKey,selected:command.action==='SET',version:(existing?.version??0)+1};
      calendar.selections[key]=selection;sessionStorage.setItem(storeKey,JSON.stringify(calendar.selections));
      const response={ok:true,selection,changed:true,replayed:false};calendar.receipts[command.commandId]={fingerprint:JSON.stringify(command),response};return json(response);
    };
    if(calendar.writeMode==='failed')throw new Error('Synthetic calendar offline');
    if(calendar.writeMode==='lost'){apply();throw new Error('Synthetic response lost after commit');}
    if(calendar.writeMode==='conflict-added'){
      const dateKey=command.entries[0].dateKey;calendar.selections[agencyId+':'+targetRep+':'+dateKey]={dateKey,selected:true,version:1};
      sessionStorage.setItem(storeKey,JSON.stringify(calendar.selections));return json({ok:false,reason:'CONFLICT',message:'Synthetic concurrent add'},409);
    }
    if(calendar.writeMode==='conflict-holiday-removed'){
      calendar.holidays=calendar.holidays.filter(h=>h.dateKey!==command.entries[0].dateKey);
      return json({ok:false,reason:'CONFLICT',message:'Synthetic holiday removed'},409);
    }
    if(calendar.writeMode==='conflict')return json({ok:false,reason:'CONFLICT',message:'Synthetic calendar conflict'},409);
    if(calendar.writeMode==='hold')return new Promise(resolve=>{calendar.releaseWrite=()=>resolve(apply());});
    return apply();
  };
  Object.defineProperty(window,'fetch',{configurable:true,get:()=>fetchCalendar,set:(next)=>{otherFetch=next;}});
})();
`;

const competitionBoundary = String.raw`
(() => {
 const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const state=window.__qaCounts={rows:JSON.parse(localStorage.getItem('__qa_counts_rows')||'{}'),receipts:JSON.parse(localStorage.getItem('__qa_counts_receipts')||'{}'),saves:[],mode:'success',historical:false};
 const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
 const key=(repId,contestId,date)=>[repId,contestId,date].join(':');
 window.__qaFetchCounts=async(input,init={})=>{
  const url=new URL(String(input),location.href),qa=window.__qa||{},repId=url.searchParams.get('repId')||qa.repId||'qa-rep';
  const agencyId=qa.adminMode?'agency-one':'qa-agency',userId=qa.adminMode?qa.userId:'qa-user';
  if(!init.method||init.method==='GET'){
   const monthKey=url.searchParams.get('monthKey'),contestId='synthetic-'+monthKey;
   const read=()=>json({ok:true,snapshot:{agencyId,userId,repId,monthKey,today:today(),firstEditableDay:new Date(Date.UTC(Number(today().slice(0,4)),Number(today().slice(5,7))-3,1)).toISOString().slice(0,10),isAdmin:!!qa.adminMode,
    contests:[{id:contestId,name:'Team effort',startDate:monthKey+'-01',endDate:new Date(Date.UTC(Number(monthKey.slice(0,4)),Number(monthKey.slice(5,7)),0)).toISOString().slice(0,10),definitionVersion:1,showInTable:!state.historical&&monthKey===today().slice(0,7),
    fields:[{id:'contacts',name:'Contacts',definition:'Conversations with a reached customer'},{id:'appointments',name:'Appointments',definition:'Appointments agreed with a customer'}]}],
    rows:Object.entries(state.rows).filter(([k,r])=>k.startsWith(repId+':')&&r.dateKey.startsWith(monthKey)).map(([,r])=>r)}});
   if(state.mode==='hold-read')return new Promise(resolve=>state.releaseRead=()=>resolve(read()));
   return read();
  }
  const command=JSON.parse(init.body);state.saves.push(command);
  const target=command.repId||(qa.adminMode?'rep-one':qa.repId||'qa-rep'),id=key(target,command.contestId,command.dateKey);
  if(state.receipts[command.commandId])return json({...state.receipts[command.commandId],replayed:true});
  const apply=()=>{
   if(window.__qaCalendar.availability[agencyId+':'+target+':'+command.dateKey]?.workingHours===0)return json({ok:false,reason:'OOO',message:'This date is OOO.'},409);
   const prior=state.rows[id];
   if((prior?.version??null)!==command.expectedVersion)return json({ok:false,reason:'CONFLICT',message:'Counts changed elsewhere.'},409);
   const row={contestId:command.contestId,definitionVersion:command.definitionVersion,dateKey:command.dateKey,counts:command.counts,version:(prior?.version||0)+1};state.rows[id]=row;
   const result={ok:true,row,replayed:false};state.receipts[command.commandId]=result;
   localStorage.setItem('__qa_counts_rows',JSON.stringify(state.rows));localStorage.setItem('__qa_counts_receipts',JSON.stringify(state.receipts));return json(result);
  };
  if(state.mode==='hold')return new Promise(resolve=>state.release=()=>resolve(apply()));
  const result=apply();if(state.mode==='lost-ack'){state.mode='success';throw new Error('Synthetic lost acknowledgement');}return result;
 };
})();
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
        // This existing presentation fixture intentionally has confirmed missing
        // goals. The dedicated official-goals workflow fixture tests real reads.
        build.onResolve({ filter: /(?:^|\/)official-goals$/ }, () => ({ path: "official-goals", namespace: "qa" }));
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
              ? 'import React from "react"; export function useSearchParams(){const search=React.useSyncExternalStore(notify=>{window.addEventListener("popstate",notify);window.addEventListener("qa-location-change",notify);return()=>{window.removeEventListener("popstate",notify);window.removeEventListener("qa-location-change",notify)}},()=>location.search,()=>"");return new URLSearchParams(search);} export function usePathname(){return location.pathname;} export function useRouter(){return {push(href){window.__qa.routerPaths.push(href);history.pushState({},"",href);window.dispatchEvent(new Event("qa-location-change"));window.__qa.unmountOnNavigate?.();}}}'
            : name === "official-goals"
              ? 'export function useOwnOfficialGoal(){return {state:{kind:"available"},officialGoal:{positionId:null,positionName:null,monthlyItems:null,daily:null,monthlySource:"UNCONFIGURED"},goal:undefined,dailyGoals:[],refresh:async()=>{}};} export function useOwnOfficialGoalForMonth(month){const value=useOwnOfficialGoal();return {...value,state:{kind:"available",scope:{userId:"qa-user",agencyId:"qa-agency",repId:"qa-rep",date:new Date().toISOString().slice(0,10),month},ownGoal:value.officialGoal}};} export function guardOwnOfficialGoalResult(_state,result){return result;} export function OwnOfficialGoalReadNotice(){return null;}'
            : name === "auth"
              ? authFixtureModule
            : name === "personal"
              ? personalFixtureModule
            : name === "mvp"
              ? 'export const currentRep={id:"qa-rep",displayName:"Synthetic Rep"};export const currentRepMapping={id:"qa-mapping"};export const currentUser={id:"qa-user",displayName:"Synthetic User",assignedRoleKey:"REP"};export function getRoleByKey(){return {label:"Rep"}};export function getTeamForRep(){return {name:"Synthetic Team"}};'
            : name === "repository"
              ? 'import React from "react";import {PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY} from "./src/august-mvp-shell/activity/types";import {activityRowToFormValues} from "./src/august-mvp-shell/activity/validation";const rows=JSON.parse(localStorage.getItem("__qa_rows")||"[]");const available={kind:"available",detail:"Synthetic local read available."};const readStatus=/qaReadUnavailable/.test(location.search)?{kind:"protected",reason:"READ_FAILURE",detail:"Synthetic saved read unavailable."}:available;window.__qaReadStatus=readStatus;const repRows=()=>rows;export function officialActivityRowToFormValues(row){return activityRowToFormValues(row);}export function useActivityRepository(){React.useSyncExternalStore(notify=>{window.addEventListener("qa-own-repository",notify);return ()=>window.removeEventListener("qa-own-repository",notify)},()=>window.__qa?.repositoryVersion||0);if(window.__qa?.adminMode)return window.__qa.ownRepository;return {durableStorageStatus:readStatus,listActivityRowsForRep:repRows,refreshActivityRows:async()=>({ok:true,rows}),createActivityRow:async({formValues})=>{window.__qa.saves.push(formValues);if(window.__qa.saveMode==="failure") return {ok:false,protectedReason:"WRITE_FAILURE",issues:[],message:"Synthetic failure"};if(window.__qa.saveMode==="delay") await new Promise(resolve=>window.__qa.finishSave=resolve);const values=Object.fromEntries(Object.entries(formValues).filter(([key])=>key!=="date"&&key!=="householdDetail").map(([key,value])=>[key,Number(value||0)]));const row={id:"qa-row-"+formValues.date,date:formValues.date,activityOwnerRep:{repId:"qa-rep",displayName:"Synthetic Rep"},actingUser:{userId:"qa-user",displayName:"Synthetic User"},values,householdDetail:formValues.householdDetail,detailCompletion:{soldAllstatePremiumProvided:values.soldAllstatePremium>0,soldNonAllstatePremiumProvided:values.soldNonAllstatePremium>0,householdDetailProvided:formValues.householdDetail.trim().length>0},status:"PRODUCTION_OFFICIAL_ACCEPTED",storageMode:"FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",productionPersistence:true,officialProductionPersistence:true,officialActivityState:true,sharedVisibleActivityState:false,feedsPersonalRepStats:true,feedsOfficialStats:false,feedsLeaderboard:false,feedsCompetitionStandings:false,feedsOperatingOverviewOfficialMetrics:false,feedsReportsOrExports:false,feedsCompensation:false,feedsCrmOrAllstate:false,sourceProvenance:{appLocalOnly:false,dogfoodMigrated:false},boundary:PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY,updatedAt:new Date().toISOString(),createdAt:new Date().toISOString(),editCount:0};rows.push(row);localStorage.setItem("__qa_rows",JSON.stringify(rows));return {ok:true,row,trace:{},message:"Saved"};},updateActivityRow:async(_id,{formValues})=>{window.__qa.saves.push(formValues);const row=rows.find(item=>item.date===formValues.date);if(!row)return {ok:false,protectedReason:"MISSING_ACTIVITY_ROW",issues:[],message:"Missing"};if(window.__qa.saveMode==="failure")return {ok:false,protectedReason:"WRITE_FAILURE",issues:[],message:"Synthetic failure"};if(window.__qa.saveMode==="conflict")return {ok:false,protectedReason:"ACTIVITY_ROW_CONFLICT",issues:[],message:"Synthetic row conflict"};if(window.__qa.saveMode==="delay") await new Promise(resolve=>window.__qa.finishSave=resolve);row.values=Object.fromEntries(Object.entries(formValues).filter(([key])=>key!=="date"&&key!=="householdDetail").map(([key,value])=>[key,Number(value||0)]));row.householdDetail=formValues.householdDetail;row.detailCompletion={soldAllstatePremiumProvided:row.values.soldAllstatePremium>0,soldNonAllstatePremiumProvided:row.values.soldNonAllstatePremium>0,householdDetailProvided:formValues.householdDetail.trim().length>0};row.editCount++;row.updatedAt=new Date().toISOString();localStorage.setItem("__qa_rows",JSON.stringify(rows));return {ok:true,row:{...row},trace:{},message:"Saved"};}};}'
              : 'export default new Proxy({}, { get: (_target,key) => String(key) });',
          loader: "js", resolveDir: appDir,
        }));
      },
    }],
  });
  writeFileSync(path.join(outDir, "style.css"), readFileSync(path.join(appDir, "src/app/globals.css"), "utf8") + "\n" + readFileSync(path.join(appDir, "src/august-mvp-shell/stats/report-stats.css"), "utf8") + "\n" + readFileSync(path.join(appDir, "src/competition/activity-counts.css"), "utf8"));
  const weekendClock = 'if(new URLSearchParams(location.search).has("qaWeekendToday")){const NativeDate=Date;const fixed=Date.parse("2026-10-24T17:00:00Z");window.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}}}';
  const holidayClock = 'if(new URLSearchParams(location.search).has("qaHolidayToday")){const NativeDate=Date;const fixed=Date.parse("2026-10-21T17:00:00Z");window.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}}}';
  const lateMonthClock = String.raw`if(new URLSearchParams(location.search).has("qaLateMonthToday")){
    const NativeDate=Date;let fixed=Date.parse("2026-10-30T17:00:00Z");window.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}};
    window.__qaSetClock=iso=>{fixed=NativeDate.parse(iso);window.dispatchEvent(new Event('focus'));};
    const original=window.requestAnimationFrame.bind(window);let holding=false;window.__qaHeldNavigationFrames=[];
    window.requestAnimationFrame=callback=>{if(holding&&callback.name==='activityNavigationFrame'){window.__qaHeldNavigationFrames.push(callback);return -window.__qaHeldNavigationFrames.length;}return original(callback);};
    window.__qaHoldNavigationFrames=()=>{holding=true;};window.__qaReleaseNavigationFrames=()=>{holding=false;window.__qaHeldNavigationFrames.splice(0).forEach(callback=>callback(performance.now()));};
  }`;
  writeFileSync(path.join(outDir, "index.html"), '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body style="margin:0"><div id="root"></div><script>window.__qaRuntimeErrors=[];window.addEventListener("error",event=>window.__qaRuntimeErrors.push(event.message));window.addEventListener("unhandledrejection",event=>window.__qaRuntimeErrors.push(String(event.reason)));</script><script>' + weekendClock + holidayClock + lateMonthClock + calendarBoundary + competitionBoundary + '</script><script src="/bundle.js"></script></body></html>');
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

let adminFixturePromise;
function getAdminFixture() {
  adminFixturePromise ??= (async () => {
    const outDir = mkdtempSync(path.join(os.tmpdir(), "zpe-admin-activity-browser-"));
    await prepareFixture(outDir, adminEntry);
    return outDir;
  })();
  return adminFixturePromise;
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
  let closeBrowserProtocol;
  let closed = false;
  const close = async () => {
    if (closed) return;
    closed = true;
    if (closeBrowserProtocol && ws?.readyState === WebSocket.OPEN) {
      try { await Promise.race([closeBrowserProtocol(), sleep(1500)]); } catch { /* Shutdown may close CDP before its reply. */ }
    }
    const socketClosed = new Promise((resolve) => {
      if (!ws || ws.readyState === WebSocket.CLOSED) return resolve();
      ws.addEventListener("close", resolve, { once: true });
      try { ws.close(); } catch { resolve(); }
    });
    // Let CDP finish its closing handshake before terminating this test's Edge.
    await Promise.race([socketClosed, sleep(500)]);
    function browserHasExited() {
      if (browser.exitCode !== null || browser.signalCode !== null) return true;
      // Windows can delay the ChildProcess exit event after protocol shutdown.
      // Confirm OS absence before releasing that stale launcher handle.
      try { process.kill(browser.pid, 0); return false; }
      catch (error) { return error.code === "ESRCH"; }
    }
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
    const serverClosed = new Promise((resolve) => server.close(resolve));
    server.closeAllConnections();
    await Promise.race([serverClosed, sleep(1000)]);
    if (!browserExited) {
      browser.unref();
      throw new Error(`Synthetic browser ${browser.pid} did not exit after protocol close and termination.`);
    }
    browser.unref();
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
  closeBrowserProtocol = () => cdp("Browser.close");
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
