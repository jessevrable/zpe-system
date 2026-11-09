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

async function enterCalls(evaluate, value) {
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false', "confirmed calendar allows Calls editing");
  await evaluate(`(() => { const input = document.querySelector('.activity-month-row--today input[aria-label^="Calls"]');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, ${JSON.stringify(value)});
    input.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  await waitFor(evaluate, `document.querySelector('.activity-month-row--today input[aria-label^="Calls"]').value === ${JSON.stringify(value)} && document.querySelector('.activity-month-row--today').classList.contains('activity-month-row--changed')`, `Calls draft ${value}`);
}

async function clickDialog(evaluate, label) {
  await evaluate(`(() => { const button = [...document.querySelectorAll('[role="dialog"] button')].find(item => item.textContent.trim() === ${JSON.stringify(label)}); button.click(); return true; })()`);
}

async function openPlanning(evaluate, label) {
  if (!await evaluate('Boolean(document.querySelector(".activity-actions-popover,.activity-action-menu"))')) {
    await evaluate('document.querySelector(".activity-actions-trigger,[aria-label=\\"Activity options\\"]").click();true');
  }
  await waitFor(evaluate, `Boolean([...document.querySelectorAll('.activity-actions-popover button,.activity-action-menu button')].find(x=>x.textContent.trim()===${JSON.stringify(label)}))`, `${label} action is rendered`);
  await evaluate(`(()=>{[...document.querySelectorAll('.activity-actions-popover button,.activity-action-menu button')].find(x=>x.textContent.trim()===${JSON.stringify(label)}).click();return true;})()`);
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-dialog .activity-planning-dates"))', `${label} complete calendar`);
}

async function choosePlanningDates(evaluate, dates) {
  for (const date of dates) await evaluate(`(()=>{const input=document.querySelector('.activity-planning-dialog input[type=checkbox][value="${date}"]');if(!input||input.disabled)throw new Error('Calendar date unavailable: ${date}');if(!input.checked)input.click();return true;})()`);
}

async function submitPlanning(evaluate, label) { await clickDialog(evaluate, label); }

async function closePlanning(evaluate) {
  await evaluate('document.querySelector(".activity-planning-dialog button[aria-label=\\"Close calendar planning\\"]").click();true');
  await waitFor(evaluate, '!document.querySelector(".activity-planning-dialog")', "calendar popup closes");
  try {
    await waitFor(evaluate, '["Activity actions","Activity options"].includes(document.activeElement?.getAttribute("aria-label"))', "popup returns focus to gear");
  } catch (error) {
    throw new Error(`${error.message}; focus: ${JSON.stringify(await evaluate('({tag:document.activeElement?.tagName,label:document.activeElement?.getAttribute("aria-label"),text:document.activeElement?.textContent?.slice(0,100)})'))}`, {cause:error});
  }
}

async function setPlanningHours(evaluate, value) {
  await evaluate(`(()=>{const radio=document.querySelector('.activity-planning-dialog input[type=radio][value="custom"]');if(!radio.checked)radio.click();return true;})()`);
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-dialog input[type=number]"))', "custom working hours");
  await evaluate(`(()=>{const input=document.querySelector('.activity-planning-dialog input[type=number]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event('input',{bubbles:true}));return true;})()`);
}

async function addGearDate(evaluate, date) {
  await openPlanning(evaluate, "Add weekend day");
  await choosePlanningDates(evaluate, [date]);
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-success")?.textContent === "Added to calendar."', "confirmed calendar batch");
  await closePlanning(evaluate);
}

test("rendered Activity focuses today and guards links, Back, and reload with a draft", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate, notifications } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "today's first editable input");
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
  await evaluate('window.__qa.saveMode="failure";true');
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
  await waitFor(evaluate, `document.querySelector('#activity-month-select').value === ${JSON.stringify(todayMonth)} && document.activeElement?.matches('.activity-month-row--today input[aria-label^=Calls]')`, "Calls after same-page navigation");
  const offscreen = await evaluate(`(() => { const wrap=document.querySelector('.activity-month-table-wrap');
    const input=document.querySelector('.activity-month-row--today input[aria-label^=Calls]');
    wrap.scrollTop=0; if (input.getBoundingClientRect().top < wrap.getBoundingClientRect().bottom) wrap.scrollTop=wrap.scrollHeight;
    const cell=input.getBoundingClientRect(), frame=wrap.getBoundingClientRect();
    return cell.bottom < frame.top || cell.top > frame.bottom; })()`);
  assert.equal(offscreen, true, "today can be outside the scrollable table viewport");
  await evaluate('document.querySelector("[data-nav-item=activity]").click(); true');
  await waitFor(evaluate, `(() => { const cell=document.activeElement?.getBoundingClientRect();
    const wrap=document.querySelector('.activity-month-table-wrap')?.getBoundingClientRect();
    const heading=document.querySelector('.activity-month-table thead')?.getBoundingClientRect();
    return document.activeElement?.matches('.activity-month-row--today input[aria-label^=Calls]') &&
      cell && wrap && heading && cell.top >= heading.bottom - 1 && cell.bottom <= wrap.bottom + 1; })()`,
  "offscreen Calls focused and visible below sticky heading");
  const todayGeometry = await evaluate(`(() => { const row=document.querySelector('.activity-month-row--today').getBoundingClientRect();
    const wrap=document.querySelector('.activity-month-table-wrap').getBoundingClientRect();
    const heading=document.querySelector('.activity-month-table thead th').getBoundingClientRect();
    const totals=document.querySelector('.activity-table-region .activity-month-summary').getBoundingClientRect();
    const calls=document.activeElement.getBoundingClientRect();
    return {rowTop:row.top,rowBottom:row.bottom,rowHeight:row.height,wrapTop:wrap.top,wrapBottom:wrap.bottom,
      headingBottom:heading.bottom,totalsTop:totals.top,callsBottom:calls.bottom,viewportHeight:innerHeight}; })()`);
  assert.ok(todayGeometry.rowTop >= todayGeometry.headingBottom - 1 &&
    todayGeometry.rowBottom <= Math.min(todayGeometry.wrapBottom, todayGeometry.totalsTop) - 1,
  `Today row must be fully visible above saved totals: ${JSON.stringify(todayGeometry)}`);
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(button => button.textContent === "Calendar").click(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-grid"))', "calendar view");
  await evaluate('document.querySelector("[data-nav-item=activity]").click(); true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-month-table")) && document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "Calls after repeated navigation");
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

test("today navigation reveals the full row across viewport sizes", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaLateMonthToday=1", t);
  await waitFor(evaluate, `(() => { const row=document.querySelector('.activity-month-row--today').getBoundingClientRect();
    const wrap=document.querySelector('.activity-month-table-wrap').getBoundingClientRect();
    const heading=document.querySelector('.activity-month-table thead th').getBoundingClientRect();
    return document.activeElement?.matches('.activity-month-row--today input[aria-label^=Calls]') &&
      row.top >= heading.bottom - 1 && row.bottom <= Math.min(wrap.bottom, innerHeight) + 1; })()`,
  "full late-month row on initial Activity entry");
  for (const { width, height, mobile } of [
    { width: 1440, height: 900, mobile: false },
    { width: 1024, height: 600, mobile: false },
    { width: 390, height: 844, mobile: true },
    { width: 390, height: 600, mobile: true },
  ]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    await evaluate(`(() => { const wrap=document.querySelector('.activity-month-table-wrap');
      window.scrollTo(0, 0); wrap.scrollTop=0; wrap.scrollLeft=wrap.scrollWidth; return true; })()`);
    await evaluate('document.querySelector("[data-nav-item=activity]").click(); true');
    await waitFor(evaluate, `(() => { const row=document.querySelector('.activity-month-row--today').getBoundingClientRect();
      const wrap=document.querySelector('.activity-month-table-wrap').getBoundingClientRect();
      const heading=document.querySelector('.activity-month-table thead th').getBoundingClientRect();
      const calls=document.activeElement?.getBoundingClientRect();
      const date=document.querySelector('.activity-month-row--today td:first-child').getBoundingClientRect();
      return document.activeElement?.matches('.activity-month-row--today input[aria-label^=Calls]') &&
        row.top >= heading.bottom - 1 && row.bottom <= Math.min(wrap.bottom, innerHeight) + 1 &&
        calls.left >= date.right - 1 && calls.right <= innerWidth + 1; })()`,
      `full today row and Calls at ${width}x${height}`);
    const geometry = await evaluate(`(() => { const row=document.querySelector('.activity-month-row--today').getBoundingClientRect();
      const wrap=document.querySelector('.activity-month-table-wrap').getBoundingClientRect();
      const heading=document.querySelector('.activity-month-table thead th').getBoundingClientRect();
      const totals=document.querySelector('.activity-table-region .activity-month-summary').getBoundingClientRect();
      const bar=document.querySelector('.activity-month-bar').getBoundingClientRect();
      const calls=document.activeElement.getBoundingClientRect();
      const date=document.querySelector('.activity-month-row--today td:first-child').getBoundingClientRect();
      return {rowTop:row.top,rowBottom:row.bottom,rowHeight:row.height,wrapTop:wrap.top,wrapBottom:wrap.bottom,
        headingBottom:heading.bottom,totalsTop:totals.top,barBottom:bar.bottom,callsLeft:calls.left,
        callsRight:calls.right,dateRight:date.right,viewportWidth:innerWidth,viewportHeight:innerHeight}; })()`);
    assert.ok(geometry.rowTop >= Math.max(geometry.headingBottom, geometry.barBottom) - 1 &&
      geometry.rowBottom <= Math.min(geometry.wrapBottom, geometry.totalsTop, geometry.viewportHeight) + 1 &&
      geometry.callsLeft >= geometry.dateRight - 1 && geometry.callsRight <= geometry.viewportWidth + 1,
    `Full today row and Calls must fit at ${width}x${height}: ${JSON.stringify(geometry)}`);
  }
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1024, height: 720, deviceScaleFactor: 1, mobile: false });
  await evaluate('document.body.style.zoom="125%"; true');
  await evaluate('(() => { const wrap=document.querySelector(".activity-month-table-wrap"); wrap.scrollTop=0; return true; })()');
  assert.equal(await evaluate('(() => { const row=document.querySelector(".activity-month-row--today").getBoundingClientRect(); const wrap=document.querySelector(".activity-month-table-wrap").getBoundingClientRect(); return row.top >= wrap.bottom; })()'), true,
    "today starts below the table viewport before the zoomed navigation");
  await evaluate('document.querySelector("[data-nav-item=activity]").click(); true');
  await waitFor(evaluate, `(() => { const row=document.querySelector('.activity-month-row--today').getBoundingClientRect();
    const wrap=document.querySelector('.activity-month-table-wrap').getBoundingClientRect();
    const heading=document.querySelector('.activity-month-table thead th').getBoundingClientRect();
    return document.activeElement?.matches('.activity-month-row--today input[aria-label^=Calls]') &&
      row.top >= heading.bottom - 1 && row.bottom <= Math.min(wrap.bottom, innerHeight) + 1; })()`,
  "full today row at 125% CSS zoom");
  const beforeEntry = await evaluate('({tableScroll:document.querySelector(".activity-month-table-wrap").scrollTop,pageScroll:scrollY,rowTop:document.querySelector(".activity-month-row--today").getBoundingClientRect().top})');
  await enterCalls(evaluate, "17");
  await waitFor(evaluate, 'window.__qa.saves.length > 0 && document.querySelector(".activity-save-dock span")?.textContent === "Saved"', "confirmed synthetic autosave after typing");
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  assert.match(await evaluate('document.activeElement.getAttribute("aria-label")'), /^Talk Time \(Minutes\) for /);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, modifiers: 8 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, modifiers: 8 });
  assert.match(await evaluate('document.activeElement.getAttribute("aria-label")'), /^Calls for /);
  const afterEntry = await evaluate('({tableScroll:document.querySelector(".activity-month-table-wrap").scrollTop,pageScroll:scrollY,rowTop:document.querySelector(".activity-month-row--today").getBoundingClientRect().top})');
  assert.ok(Math.abs(afterEntry.tableScroll - beforeEntry.tableScroll) <= 1 &&
    Math.abs(afterEntry.pageScroll - beforeEntry.pageScroll) <= 1 &&
    Math.abs(afterEntry.rowTop - beforeEntry.rowTop) <= 1,
  `Typing, autosave, Tab and Shift+Tab must not move today's row: ${JSON.stringify({beforeEntry, afterEntry})}`);
  await evaluate('document.body.style.zoom=""; true');
  await cdp("Emulation.clearDeviceMetricsOverride");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("today navigation keeps an unused weekend hidden until the explicit popup batch", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaWeekendToday=1", t,
    'Boolean(document.querySelector(".activity-actions-trigger"))');
  await waitFor(evaluate, 'document.activeElement?.getAttribute("aria-label") === "Activity actions"', "unused weekend focuses explicit action");
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-month-row--today"))'), false);
  await evaluate('document.querySelector("[data-nav-item=activity]").click();true');
  await waitFor(evaluate, 'document.activeElement?.getAttribute("aria-label") === "Activity actions"', "repeated opt-in navigation");
  await openPlanning(evaluate, "Add weekend day");
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-actions-popover select"))'), false);
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-month-row--today"))'), false);
  assert.ok(await evaluate(`Boolean(document.querySelector('.activity-planning-dialog input[value="2026-10-31"]:not(:disabled)'))`), "future weekend appears in complete month list");
  await choosePlanningDates(evaluate, ["2026-10-24"]);
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-month-row--today")) && Boolean(document.querySelector(".activity-planning-success"))', "confirmed Add reveals date");
  await closePlanning(evaluate);
  assert.equal(await evaluate('document.activeElement?.getAttribute("aria-label")'), "Activity actions");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("blank holiday working-day intent survives reload and removal never creates Activity", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-month-row--today"))'), false);
  await addGearDate(evaluate, "2026-10-21");
  assert.deepEqual(await evaluate('({writes:window.__qaCalendar.requests.map(x=>x.action),activity:window.__qa.saves.length,rows:localStorage.getItem("__qa_rows")})'),
    { writes: ["SET_WORKING_DATES"], activity: 0, rows: null });
  const previousBoot = await evaluate('window.__qaCalendar.bootId');
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, `window.__qaCalendar?.bootId !== ${JSON.stringify(previousBoot)} && document.activeElement?.matches('.activity-month-row--today input[aria-label^=Calls]')`, "durable blank working date");
  await evaluate('document.querySelector(".activity-actions-trigger").click();true');
  await waitFor(evaluate, `Boolean(document.querySelector('button[aria-label^="Stop counting Oct 21"]'))`, "explicit removal");
  await evaluate(`document.querySelector('button[aria-label^="Stop counting Oct 21"]').click();true`);
  await waitFor(evaluate, '!document.querySelector(".activity-month-row--today") && window.__qaCalendar.requests[0]?.action === "REMOVE"', "blank holiday removed only from calendar");
  assert.equal(await evaluate('localStorage.getItem("__qa_rows")'), null);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("holiday batch failure stays unconfirmed and retry reuses its whole immutable request", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await evaluate('window.__qaCalendar.writeMode="failed";true');
  await openPlanning(evaluate, "Add weekend day");
  await choosePlanningDates(evaluate, ["2026-10-21", "2026-10-31"]);
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-error")?.textContent.includes("save is unconfirmed")', "uncertain batch");
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-month-row--today"))'), false);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await evaluate('window.__qaCalendar.writeMode="ready";true');
  await submitPlanning(evaluate, "Retry same request");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success")) && window.__qaCalendar.requests.length === 2', "retried confirmed batch");
  assert.equal(await evaluate('JSON.stringify(window.__qaCalendar.requests[0]) === JSON.stringify(window.__qaCalendar.requests[1])'), true);
  assert.ok(await evaluate('Object.values(window.__qaCalendar.selections).every(x=>x.version===1)'));
  assert.equal(await evaluate('Object.values(window.__qaCalendar.selections).length'), 2);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("lost batch response reconciles on reopen before a new REMOVE and SET intent", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await evaluate('window.__qaCalendar.writeMode="lost";true');
  await openPlanning(evaluate, "Add weekend day");
  await choosePlanningDates(evaluate, ["2026-10-21"]);
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-error")?.textContent.includes("save is unconfirmed")', "lost batch response");
  assert.equal(await evaluate('Object.values(window.__qaCalendar.selections)[0].version'), 1);
  await closePlanning(evaluate);
  await evaluate('window.__qaCalendar.writeMode="ready";true');
  await openPlanning(evaluate, "Add weekend day");
  assert.equal(await evaluate(`document.querySelector('.activity-planning-dialog input[value="2026-10-21"]').disabled`), true);
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-planning-error"))'), false);
  await closePlanning(evaluate);
  await evaluate('document.querySelector(".activity-actions-trigger").click();true');
  await waitFor(evaluate, `document.querySelector('button[aria-label^="Stop counting Oct 21"]')?.disabled === false`, "GET confirmed SET");
  await evaluate(`document.querySelector('button[aria-label^="Stop counting Oct 21"]').click();true`);
  await waitFor(evaluate, `document.querySelector('button[aria-label^="Count Oct 21"]')?.disabled === false`, "REMOVE version two");
  await evaluate(`document.querySelector('button[aria-label^="Count Oct 21"]').click();true`);
  await waitFor(evaluate, 'Object.values(window.__qaCalendar.selections)[0].version === 3', "new SET version three");
  assert.deepEqual(await evaluate('window.__qaCalendar.requests.map(x=>({action:x.action,expectedVersion:x.expectedVersion??x.entries[0].expectedVersion}))'),
    [{ action: "SET_WORKING_DATES", expectedVersion: null }, { action: "REMOVE", expectedVersion: 1 }, { action: "SET", expectedVersion: 2 }]);
  assert.equal(await evaluate('window.__qaCalendar.requests[0].commandId !== window.__qaCalendar.requests[2].commandId'), true);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("holiday calendar failure preserves visibility and worked Activity survives projection removal", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await addGearDate(evaluate, "2026-10-21");
  await enterCalls(evaluate, "9");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && !document.querySelector(".activity-month-row--today").classList.contains("activity-month-row--changed")', "worked holiday saved");
  await evaluate('document.querySelector(".activity-actions-trigger").click();true');
  await waitFor(evaluate, `Boolean(document.querySelector('button[aria-label^="Stop counting Oct 21"]'))`, "worked removal");
  await evaluate(`document.querySelector('button[aria-label^="Stop counting Oct 21"]').click();true`);
  await waitFor(evaluate, `window.__qaCalendar.requests.at(-1)?.action === "REMOVE" && document.querySelector('button[aria-label^="Count Oct 21"]')?.disabled === false`, "worked holiday removed only from calendar");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "9");
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("__qa_rows"))[0].values.calls'), 9);
  await evaluate('window.__qaCalendar.readMode="failed";window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate, 'document.body.innerText.includes("Workdays unavailable")', "calendar failure");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "9");
  assert.equal(await evaluate('[...document.querySelectorAll(".activity-month-row--today input")].every(x=>x.disabled)'), true, "Saved values remain visible while failed availability protects further edits");
  assert.equal(await evaluate('window.__qa.saves.length'), 1);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("denser today cells contain readable focus borders and preserve pointer and keyboard editing", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "today focus");
  const layout = await evaluate(`(() => {const input=document.activeElement;const cell=input.closest('td');const row=cell.closest('tr');
    const r=input.getBoundingClientRect(), c=cell.getBoundingClientRect(), styles=getComputedStyle(input), rowStyle=getComputedStyle(cell);
    return {height:row.getBoundingClientRect().height,inputHeight:r.height,inside:r.left>=c.left&&r.right<=c.right&&r.top>=c.top&&r.bottom<=c.bottom,
      outlineOffset:styles.outlineOffset,outlineWidth:styles.outlineWidth,rowOutline:rowStyle.outlineStyle,background:rowStyle.backgroundColor,
      fontSize:styles.fontSize};})()`);
  assert.ok(layout.height <= 50 && layout.inputHeight >= 32 && layout.inputHeight <= 36 && layout.inside, JSON.stringify(layout));
  assert.equal(layout.rowOutline, "none");
  assert.equal(layout.outlineOffset, "-2px");
  assert.equal(layout.outlineWidth, "2px");
  assert.equal(layout.background, "rgb(240, 251, 246)");
  await enterCalls(evaluate, "12345");
  const text = await evaluate(`(() => {const input=document.querySelector('.activity-month-row--today input[aria-label^=Calls]');const styles=getComputedStyle(input);
    const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');ctx.font=styles.font;
    return {value:input.value,needed:ctx.measureText(input.value).width+parseFloat(styles.paddingLeft)+parseFloat(styles.paddingRight),width:input.clientWidth};})()`);
  assert.ok(text.needed <= text.width && text.value === "12345", JSON.stringify(text));
  const ids = await evaluate('[...document.querySelectorAll(".activity-month-row--today .activity-grid-input")].map(x=>x.id)');
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  assert.equal(await evaluate('document.activeElement.id'), ids[1]);
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  assert.equal(await evaluate('document.activeElement.id'), ids[2]);
  const hoverPoint = await evaluate(`(() => { const r=document.getElementById(${JSON.stringify(ids[3])}).getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
  await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: hoverPoint.x, y: hoverPoint.y });
  assert.equal(await evaluate(`getComputedStyle(document.getElementById(${JSON.stringify(ids[3])})).borderTopColor`), "rgb(131, 170, 150)");
  assert.equal(await evaluate('document.activeElement.id'), ids[2], "hover leaves the editing cell focused");
  if (process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) {
    mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, { recursive: true });
    const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, "activity-today-focus-desktop.png"), Buffer.from(shot.data, "base64"));
    writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, "activity-today-layout.json"), JSON.stringify({
      viewport: { width: 1440, height: 900 }, layout, completeValue: text,
      tabAndArrowNavigation: "passed", hoverKeepsFocus: "passed", todayHighlightPreserved: true,
    }, null, 2) + "\n");
  }
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("late working-day confirmation cannot reveal a prior Rep's blank date", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await evaluate('window.__qaCalendar.writeMode="hold";true');
  await openPlanning(evaluate, "Add weekend day");
  await choosePlanningDates(evaluate, ["2026-10-21"]);
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'typeof window.__qaCalendar.releaseWrite === "function"', "held calendar command");
  await evaluate('window.__qa.setRep("qa-rep-two");true');
  await waitFor(evaluate, '!document.querySelector(".activity-month-row--today") && !document.body.innerText.includes("Checking workdays")', "new Rep calendar");
  await evaluate('window.__qaCalendar.releaseWrite();true');
  await waitFor(evaluate, 'Object.keys(window.__qaCalendar.selections).some(key=>key.includes(":qa-rep:"))', "prior Rep command confirmed at synthetic server");
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-month-row--today"))'), false);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("working-day confirmation preserves a deliberate switch away from Calendar", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(x=>x.textContent==="Calendar").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-day-card--unused-weekend button"))', "Calendar Add day");
  await evaluate('window.__qaCalendar.writeMode="hold";document.querySelector(".activity-day-card--unused-weekend button").click();true');
  await waitFor(evaluate, 'typeof window.__qaCalendar.releaseWrite === "function"', "pending Calendar Add day");
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(x=>x.textContent==="Table").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-month-table"))', "deliberate Table switch");
  await evaluate('window.__qaCalendar.releaseWrite();true');
  await waitFor(evaluate, 'Object.values(window.__qaCalendar.selections).some(x=>x.selected) && !document.body.innerText.includes("Saving working day") && !document.body.innerText.includes("Checking workdays")', "calendar confirmation after view switch");
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-calendar-dialog"))'), false);
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-month-table"))'), true);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Admin can select and remove an older weekend for the chosen Rep without creating Activity", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await addGearDate(evaluate, "2026-06-14");
  assert.equal(await evaluate('window.__qaCalendar.requests[0].repId'), "rep-one");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(x=>x.textContent==="Calendar").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(\'button[data-activity-calendar-date="2026-06-14"]\'))', "older selected weekend card");
  await evaluate('document.querySelector(\'button[data-activity-calendar-date="2026-06-14"]\').click();true');
  await waitFor(evaluate, `Boolean(document.querySelector('button[aria-label^="Stop counting Jun 14"]'))`, "selected Admin working date removal");
  await evaluate(`document.querySelector('button[aria-label^="Stop counting Jun 14"]').click();true`);
  await waitFor(evaluate, 'window.__qaCalendar.requests[1]?.action === "REMOVE"', "Admin calendar removal");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("today navigation falls back to month control while saved Activity is unavailable", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaReadUnavailable=1", t);
  await waitFor(evaluate, 'document.activeElement?.id === "activity-month-select"', "safe focus with an unavailable saved read");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled'), true);
  await evaluate('document.querySelector("[data-nav-item=activity]").click(); true');
  await waitFor(evaluate, 'document.activeElement?.id === "activity-month-select"', "safe repeated navigation with an unavailable read");
  assert.equal(await evaluate('document.querySelector(".activity-actions-trigger").getAttribute("aria-expanded")'), "false");
  await evaluate(`(() => { const retry=[...document.querySelectorAll('button')].find(button => button.textContent.includes('Retry loading saved entries'));
    retry.focus(); window.__qaReadStatus.kind='checking'; window.__qa.rerender(); return true; })()`);
  await waitFor(evaluate, 'document.querySelector(".activity-boundary-callout")?.textContent.includes("Checking")',
    "protected read rerendered in checking state");
  assert.equal(await evaluate('document.activeElement?.textContent.includes("Retry loading saved entries")'), true,
    "an incidental protected rerender must not steal focus from recovery controls");
  await evaluate('window.__qaReadStatus.kind="available"; window.__qa.rerender(); true');
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")',
    "pending focus reaches Calls when the saved read becomes available without another navigation");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("background competition refresh keeps the verified Activity grid in place", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaMidMonthToday=1", t);
  await waitFor(evaluate, '!document.body.innerText.includes("Checking competition fields.") && document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false', "initial confirmed reads");
  await evaluate(`(() => {
    const runway=document.createElement('div');runway.setAttribute('aria-hidden','true');runway.style.height='100vh';document.body.append(runway);
    const original=Response.prototype.json;
    Response.prototype.json=async function() {
      const body=await original.call(this);
      if(window.__qaHoldCompetition && body.ok && Array.isArray(body.snapshot?.contests) && Array.isArray(body.snapshot?.rows)) {
        return new Promise(resolve=>window.__qaReleaseCompetition=()=>resolve(body));
      }
      return body;
    };
    return true;
  })()`);
  const measure = () => evaluate(`(() => {
    const region=document.querySelector('.activity-table-region').getBoundingClientRect();
    return {documentTop:region.top+scrollY,pageY:scrollY};
  })()`);
  const before = await measure();
  await evaluate('window.__qaHoldCompetition=true;window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate, 'typeof window.__qaReleaseCompetition==="function" && Boolean(document.querySelector(".competition-count-refresh-status"))', "held same-scope refresh");
  const during = await measure();
  const announcement = await evaluate(`(() => {
    const status=document.querySelector('.competition-count-refresh-status'),style=getComputedStyle(status);
    return {role:status.getAttribute('role'),position:style.position,width:style.width,height:style.height,text:status.textContent};
  })()`);
  assert.deepEqual(announcement, {role:"status",position:"absolute",width:"1px",height:"1px",text:"Refreshing competition fields."});
  await evaluate('window.__qaHoldCompetition=false;window.__qaReleaseCompetition();true');
  await waitFor(evaluate, '!document.querySelector(".competition-count-refresh-status")', "confirmed refresh completes");
  const after = await measure();
  for (const point of [during, after]) for (const key of ["documentTop", "pageY"])
    assert.ok(Math.abs(point[key] - before[key]) <= 1, `Background refresh moved ${key}: ${JSON.stringify({before,during,after})}`);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Activity grid stays still through keyboard entry, autosave, details, and validation", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  // Keep this isolated component away from the document's maximum scroll.
  // Otherwise shrinking below-table validation text clamps the bare fixture's
  // page scroll, even with the pre-competition component and fixed grid geometry.
  await evaluate('(() => { const runway=document.createElement("div");runway.setAttribute("aria-hidden","true");runway.style.height="100vh";document.body.append(runway);return true; })()');
  const press = async (key, code, virtualKey, modifiers = 0) => {
    await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key, code, windowsVirtualKeyCode: virtualKey, modifiers });
    await cdp("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: virtualKey, modifiers });
  };
  const layout = () => evaluate(`(() => {
    const row=document.querySelector('.activity-month-row--today');
    const region=document.querySelector('.activity-table-region');
    const wrap=document.querySelector('.activity-month-table-wrap');
    const dock=document.querySelector('.activity-save-dock');
    return {rowHeight:row.getBoundingClientRect().height, regionTop:region.getBoundingClientRect().top,
      regionBottom:region.getBoundingClientRect().bottom, dockBottom:dock.getBoundingClientRect().bottom,
      tableWidth:document.querySelector('.activity-month-table').getBoundingClientRect().width,
      scrollTop:wrap.scrollTop, scrollLeft:wrap.scrollLeft, pageY:scrollY,
      notices:[...document.querySelectorAll('.activity-calendar-state')].map(item=>item.textContent)};
  })()`);
  const assertStable = (before, after, step) => {
    for (const key of ["rowHeight", "regionTop", "scrollTop", "pageY", "tableWidth"]) {
      assert.ok(Math.abs(before[key] - after[key]) <= 1, `${step} changed ${key}: ${before[key]} -> ${after[key]}; layout: ${JSON.stringify({before,after})}`);
    }
    assert.ok(after.dockBottom <= after.regionTop, `${step} save dock overlaps the table`);
  };
  const changeField = async (prefix, value) => {
    await evaluate(`(() => {
      const input=[...document.querySelectorAll('.activity-month-row--today input')]
        .find(item=>item.getAttribute('aria-label')?.startsWith(${JSON.stringify(prefix)}));
      const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
      setter.call(input,${JSON.stringify(value)});
      input.dispatchEvent(new Event('input',{bubbles:true})); return true;
    })()`);
  };

  await cdp("Emulation.setDeviceMetricsOverride", { width: 1100, height: 900, deviceScaleFactor: 1, mobile: false });
  await evaluate('(() => {const input=document.querySelector(".activity-month-row--today input.activity-grid-input");input.scrollIntoView({block:"center",inline:"center"});input.focus({preventScroll:true});return true})()');
  await sleep(250);
  const initial = await layout();
  await press("Tab", "Tab", 9);
  assertStable(initial, await layout(), "Tab in a visible row");
  await press("Tab", "Tab", 9, 8);
  assertStable(initial, await layout(), "Shift+Tab in a visible row");
  await press("ArrowRight", "ArrowRight", 39);
  assertStable(initial, await layout(), "ArrowRight in a visible row");

  await evaluate('window.__qa.saveMode="delay"; true');
  await enterCalls(evaluate, "13");
  await waitFor(evaluate, 'document.querySelector(".activity-save-dock span").textContent === "Pending save"', "pending save status");
  assertStable(initial, await layout(), "pending edit");
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && typeof window.__qa.finishSave === "function"', "autosave in flight");
  assert.equal(await evaluate('document.querySelector(".activity-save-dock span").textContent'), "Saving...");
  assertStable(initial, await layout(), "saving");
  await evaluate('window.__qa.saveMode="success";window.__qa.finishSave();true');
  await waitFor(evaluate, 'document.querySelector(".activity-save-dock span").textContent === "Saved"', "confirmed save status");
  assertStable(initial, await layout(), "confirmed save");
  assert.equal(await evaluate('document.querySelectorAll(".activity-month-row--today .activity-premium-detail-input").length'), 0,
    "zero-valued saved fields must not invent premium detail inputs on readback");

  await evaluate('window.__qa.saveMode="delay"; true');
  await changeField("Sold Allstate Items", "2");
  await changeField("Sold Non-Allstate Items", "1");
  await waitFor(evaluate, 'document.querySelectorAll(".activity-month-row--today .activity-premium-detail-input").length === 2', "both premium details");
  assertStable(initial, await layout(), "premium details revealed");
  await changeField("Total Households Sold", "3");
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today .activity-household-detail-button") !== null', "household detail action");
  assertStable(initial, await layout(), "premium and household details revealed");
  await changeField("Calls", "abc");
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-invalid=true]") && document.querySelector(".activity-save-dock span").textContent === "Needs review"', "invalid field feedback");
  assertStable(initial, await layout(), "field validation");
  assert.ok(await evaluate('document.querySelector(".activity-month-row--today input[aria-invalid=true]").getAttribute("aria-describedby")'),
    "field-specific validation remains accessible");
  assert.ok(await evaluate('[...document.querySelectorAll("#activity-save-review-panel button")].some(item=>item.textContent === "Fix first error")'),
    "the actionable validation review remains available below the table");
  assert.ok(await evaluate('[...document.querySelectorAll("#activity-save-review-panel .activity-review-errors li")].some(item=>item.textContent.includes("Calls:"))'),
    "the exact validation reason is visible in the review panel without expanding it");
  await evaluate('document.querySelector(".activity-save-dock button").click(); true');
  assert.equal(await evaluate('document.activeElement.id'), "activity-save-review-panel", "Review intentionally moves focus to actionable feedback");
  await evaluate('([...document.querySelectorAll("#activity-save-review-panel button")].find(item=>item.textContent === "Fix first error")).click();true');
  assert.ok(await evaluate('document.activeElement.matches(".activity-month-row--today input[aria-invalid=true]")'),
    "Fix first error intentionally returns focus to the invalid field");
  await evaluate('document.activeElement.scrollIntoView({block:"center",inline:"nearest"});true');
  const beforeLongValue = await layout();
  await changeField("Calls", "999999999999999999999");
  assertStable(beforeLongValue, await layout(), "long numeric value");

  await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await evaluate('(() => {const input=document.querySelector(".activity-month-row--today input.activity-grid-input");input.scrollIntoView({block:"center",inline:"center"});input.focus({preventScroll:true});return true})()');
  await sleep(250);
  const mobile = await layout();
  for (let index = 0; index < 8; index++) {
    await press("Tab", "Tab", 9);
    assertStable(mobile, await layout(), `mobile Tab ${index + 1}`);
  }
  assert.ok((await layout()).scrollLeft > mobile.scrollLeft, "offscreen fields scroll inside the wide table");
  await press("Tab", "Tab", 9, 8);
  assertStable(mobile, await layout(), "mobile Shift+Tab");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("failed saves and conflicts keep persistent actions without moving the Activity grid", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await evaluate('(() => {const input=document.querySelector(".activity-month-row--today input.activity-grid-input");input.scrollIntoView({block:"center",inline:"center"});input.focus({preventScroll:true});return true})()');
  await sleep(200);
  const layout = () => evaluate('({top:document.querySelector(".activity-table-region").getBoundingClientRect().top,height:document.querySelector(".activity-month-row--today").getBoundingClientRect().height,pageY:scrollY})');
  const initial = await layout();
  const assertStill = async (step) => {
    const now = await layout();
    for (const key of Object.keys(initial)) assert.ok(Math.abs(now[key] - initial[key]) <= 1,
      `${step} moved ${key}: ${initial[key]} -> ${now[key]}`);
  };

  await evaluate('window.__qa.saveMode="failure";true');
  await enterCalls(evaluate, "7");
  await waitFor(evaluate, 'document.querySelector(".activity-save-message[role=alert]")?.textContent.includes("Synthetic failure")', "actionable failed save");
  assert.equal(await evaluate('document.querySelector(".activity-save-dock span").textContent'), "Needs review");
  assert.ok(await evaluate('[...document.querySelectorAll("#activity-save-review-panel button")].some(item=>item.textContent === "Save changes")'));
  await assertStill("failed save");

  await evaluate('window.__qa.saveMode="success";[...document.querySelectorAll("#activity-save-review-panel button")].find(item=>item.textContent==="Save changes").click();true');
  await waitFor(evaluate, 'document.querySelector(".activity-save-dock span").textContent === "Saved"', "confirmed retry");
  await assertStill("confirmed retry");

  await evaluate('window.__qa.saveMode="conflict";true');
  await enterCalls(evaluate, "8");
  await waitFor(evaluate, 'document.querySelector("[aria-label=\\"Activity save conflicts\\"]") !== null', "explicit conflict review");
  assert.equal(await evaluate('document.querySelector(".activity-save-dock span").textContent'), "Needs review");
  assert.ok(await evaluate('[...document.querySelectorAll("#activity-save-review-panel button")].some(item=>item.textContent === "Retry loading saved entries")'),
    "a conflict without fresh readback offers the required reconciliation action");
  await assertStill("save conflict");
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
  assert.equal(await evaluate('document.querySelector(".activity-save-dock span").textContent'), "Needs review");
  assert.equal(await evaluate('document.querySelector(".activity-save-dock button")?.textContent'), "Review");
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
  assert.equal(await evaluate('document.querySelector(".activity-save-dock span").textContent'), "Needs review");
  assert.equal(await evaluate('document.querySelector(".activity-save-dock button")?.textContent'), "Review");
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
  await evaluate(`(() => { window.__qa.saveMode="delay";
    const input=document.getElementById(${JSON.stringify(otherDay)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'3');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'window.__qa.saves.length === 3', "independent second-day autosave");
  assert.equal(await evaluate('document.querySelector(".activity-save-dock span").textContent'), "Saving...",
    "an active save is distinguished from a separate unresolved conflict");
  assert.ok(await evaluate('document.querySelector(".activity-save-dock button")?.textContent === "Review"'),
    "the unresolved conflict remains reviewable while another day saves");
  await evaluate('window.__qa.saveMode="success";window.__qa.finishSave();true');
  await waitFor(evaluate, 'document.querySelector(".activity-save-dock span").textContent === "Needs review"', "other day saved, conflict remains");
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

test("a cent-precision premium remains positive Activity when its item field is cleared", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=\\"Sold Allstate Items\\"]")?.disabled===false', "confirmed calendar allows item and premium editing");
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
  assert.ok(await evaluate('window.__qa.saves.length >= 1'));
  assert.equal(await evaluate('Number(window.__qa.saves.at(-1).soldAllstatePremium)'), 0.4);
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("__qa_rows"))[0].values.soldAllstatePremium'), 0.4);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("premium cents survive autosave and reload, reject excess precision and recognize a cent-only amendment", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=\\"Sold Allstate Items\\"]")?.disabled===false', "confirmed calendar allows premium test entry");
  await evaluate(`(() => { const input=document.querySelector('.activity-month-row--today input[aria-label^="Sold Allstate Items"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'1');
    input.dispatchEvent(new Event('input',{bubbles:true}));return true;})()`);
  const premium = '.activity-month-row--today input[aria-label^="SAI premium"]';
  await waitFor(evaluate, `Boolean(document.querySelector(${JSON.stringify(premium)}))`, "premium detail field");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(premium)}).step`), "0.01");
  const setPremium = async (value) => evaluate(`(() => { const input=document.querySelector(${JSON.stringify(premium)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});
    input.dispatchEvent(new Event('input',{bubbles:true}));return true;})()`);
  await setPremium("100.25");
  await waitFor(evaluate, 'Number(window.__qa.saves.at(-1)?.soldAllstatePremium)===100.25', "cent value autosaved");
  const savedCount = await evaluate('window.__qa.saves.length');
  await setPremium("100.251");
  await sleep(1200);
  assert.equal(await evaluate('window.__qa.saves.length'), savedCount, "excess precision must not reach persistence");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(premium)}).value`), "100.251", "invalid input stays visible for correction");
  await setPremium("100.26");
  await waitFor(evaluate, 'Number(window.__qa.saves.at(-1)?.soldAllstatePremium)===100.26', "cent-only change saved");
  await waitFor(evaluate, 'document.querySelector(".activity-save-dock span")?.textContent === "Saved"', "cent amendment settled");
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, `document.querySelector(${JSON.stringify(premium)})?.value === "100.26"`, "cent value restored after reload");
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("__qa_rows"))[0].values.soldAllstatePremium'), 100.26);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("an unknown initial calendar protects Activity writes before confirmed normal editing and Today focus", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHoldInitialCalendar=1", t);
  await waitFor(evaluate, 'typeof window.__qaCalendar.releaseRead === "function"', "held initial workday read");
  assert.equal(await evaluate('[...document.querySelectorAll(".activity-month-row--today input")].every(x=>x.disabled)'), true, "Unconfirmed availability does not grant editing");
  await sleep(1100);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await evaluate('window.__qaCalendar.readMode="ready";window.__qaCalendar.releaseRead();true');
  await waitFor(evaluate, '!document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled', "confirmed default full day enables editing");
  await evaluate(`(() => { const input=document.querySelector('.activity-month-row--today input[aria-label^="Sold Allstate Items"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'1');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, '!!document.querySelector(".activity-month-row--today input[aria-label^=\\"SAI premium\\"]")', "premium editor after confirmed workday read");
  await evaluate(`(() => { const premium=document.querySelector('.activity-month-row--today input[aria-label^="SAI premium"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(premium,'0.4');
    premium.dispatchEvent(new Event('input',{bubbles:true})); premium.focus();
    const count=document.querySelector('.activity-month-row--today input[aria-label^="Sold Allstate Items"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(count,'');
    count.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  assert.equal(await evaluate('document.activeElement?.getAttribute("aria-label")?.startsWith("SAI premium")'), true);
  await sleep(1250);
  assert.equal(await evaluate('document.activeElement?.getAttribute("aria-label")?.startsWith("SAI premium")'), true);
  assert.equal(await evaluate('document.activeElement?.value'), "0.4");
  assert.ok(await evaluate('window.__qa.saves.length >= 1'));
  assert.equal(await evaluate('Number(window.__qa.saves.at(-1).soldAllstatePremium)'), 0.4);
  await evaluate('document.querySelector("[data-nav-item=activity]").click();true');
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "explicit Activity navigation still focuses Calls");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("explicit keyboard month selection fences stale initial navigation and later Today actions still work", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaLateMonthToday&qaHoldTodayNavigation", t);
  await waitFor(evaluate, 'window.__qaHeldTodayNavigation?.length>0&&document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false',
    "initial navigation is queued while current workdays are verified");
  await evaluate('document.querySelector("#activity-month-select").addEventListener("change",event=>window.__qaTrustedMonthChange=event.isTrusted,{once:true});document.querySelector("#activity-month-select").focus();true');
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowDown", code: "ArrowDown", windowsVirtualKeyCode: 40 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowDown", code: "ArrowDown", windowsVirtualKeyCode: 40 });
  await waitFor(evaluate, `document.querySelector('#activity-month-select').value==='2026-09'&&document.querySelector(${JSON.stringify(adminCell("2026-09-30"))})?.disabled===false`,
    "trusted September selection and its own workdays are verified");
  assert.equal(await evaluate('window.__qaTrustedMonthChange'), true, "the month change is a real keyboard event");
  // Deliberately replay cancelled old frames too: the app fence, rather than
  // the browser's normal cancelAnimationFrame delivery, must reject stale work.
  await evaluate('window.__qaReleaseTodayNavigation();new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'), "2026-09");
  assert.equal(await evaluate('document.activeElement?.id'), "activity-month-select", "stale navigation cannot steal the explicit selector focus");
  assert.equal(await evaluate('[...document.querySelectorAll("tr[data-activity-date]")].every(row=>row.dataset.activityDate.startsWith("2026-09-"))'), true);
  assert.equal(await evaluate('window.__qaCalendar.competitionReads.at(-1).monthKey'), "2026-09", "custom fields stay in the selected month");
  assert.equal(await evaluate('window.__qa.saves.length'), 0, "choosing and reading a month does not write Activity");
  if (process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) {
    await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, { recursive: true });
    const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, "activity-explicit-month-stale-navigation.png"), Buffer.from(shot.data, "base64"));
  }
  await setBrowserField(evaluate, adminCell("2026-09-30"), "23");
  await waitFor(evaluate, 'window.__qa.saves.length===1&&JSON.parse(localStorage.getItem("__qa_rows")||"[]")[0]?.date==="2026-09-30"&&document.querySelector(".activity-save-dock span")?.textContent==="Saved"',
    "accepted Activity remains scoped to September");
  await evaluate('[...document.querySelectorAll("button")].find(button=>button.textContent==="Today").click();true');
  await waitFor(evaluate, 'document.querySelector("#activity-month-select").value==="2026-10"&&document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")',
    "new explicit Today request still returns to October");
  await setBrowserField(evaluate, "#activity-month-select", "2026-09");
  await waitFor(evaluate, `document.querySelector(${JSON.stringify(adminCell("2026-09-30"))})?.value==='23'`, "saved September remains reachable");
  await evaluate('document.querySelector("[data-nav-item=activity]").click();true');
  await waitFor(evaluate, 'document.querySelector("#activity-month-select").value==="2026-10"&&document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")',
    "new Activity navigation still starts at today");
  assert.equal(await evaluate('window.__qa.saves.length'), 1);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("ordinary Rep recovery waits for its own month calendar and retains an OOO draft until restoration", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaLateMonthToday", t);
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false', "current October calendar ready");
  await setBrowserField(evaluate, "#activity-month-select", "2026-09");
  await waitFor(evaluate, `document.querySelector(${JSON.stringify(adminCell("2026-09-30"))})?.disabled===false`, "September's normal calendar verified");
  await evaluate('window.__qa.saveMode="failure";true');
  await setBrowserField(evaluate, adminCell("2026-09-30"), "19");
  await waitFor(evaluate, 'window.__qa.saves.length===1', "September draft remains unconfirmed");
  const boot=await evaluate('window.__qaCalendar.bootId');
  await evaluate('window.__qaCalendar.availability["qa-agency:qa-rep:2026-09-30"]={dateKey:"2026-09-30",workingHours:0,standardHours:8,version:1};sessionStorage.setItem("__qa_calendar_availability",JSON.stringify(window.__qaCalendar.availability));true');
  await cdp("Page.reload",{ignoreCache:true});
  await waitFor(evaluate, `window.__qaCalendar?.bootId&&window.__qaCalendar.bootId!==${JSON.stringify(boot)}&&document.querySelector('#activity-month-select')?.value==='2026-10'&&document.querySelector('.activity-month-row--today input[aria-label^=Calls]')?.disabled===false`, "reload stays on verified current October");
  await sleep(1200);
  assert.equal(await evaluate('window.__qa.saves.length'),0,"An off-month September draft cannot autosave using October availability");
  assert.equal(await evaluate('Boolean(document.querySelector(\'#activity-month-select option[value="2026-09"]\'))'),true,"A draft-only month remains reachable without saved rows");
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("__qa_rows")||"[]").length'),0);
  await evaluate('window.__qaCalendar.readMode="hold";true');
  await setBrowserField(evaluate,"#activity-month-select","2026-09");
  await waitFor(evaluate, 'document.querySelector("#activity-month-select").value==="2026-09"&&typeof window.__qaCalendar.releaseRead==="function"', "explicit review opens September without save or discard");
  assert.equal(await evaluate('document.querySelector("#activity-leave-title")'),null,"Reviewing an off-month draft does not deadlock on saving it first");
  assert.equal(await evaluate(adminValue("2026-09-30")),"19");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(adminCell("2026-09-30"))}).disabled`),true,"Unknown September availability protects the retained draft");
  assert.equal(await evaluate('window.__qa.saves.length'),0);
  await evaluate('window.__qaCalendar.readMode="ready";window.__qaCalendar.releaseRead();true');
  await waitFor(evaluate,'document.querySelector(\'tr[data-activity-date="2026-09-30"]\')?.classList.contains("activity-month-row--ooo")',"September OOO is authoritative");
  assert.equal(await evaluate(adminValue("2026-09-30")),"19");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(adminCell("2026-09-30"))}).disabled`),true);
  await sleep(1100);
  assert.equal(await evaluate('window.__qa.saves.length'),0,"Confirmed OOO does not submit or delete the draft");
  await evaluate('document.querySelector(\'tr[data-activity-date="2026-09-30"] button[aria-label^="Change availability"]\').click();true');
  await waitFor(evaluate,'Boolean(document.querySelector(".activity-planning-dialog"))',"scoped September restoration");
  await setPlanningHours(evaluate,"2");
  await submitPlanning(evaluate,"Save availability");
  await waitFor(evaluate,'Boolean(document.querySelector(".activity-planning-success"))',"September two-hour declaration confirmed");
  await clickDialog(evaluate,"Close");
  await waitFor(evaluate,'window.__qa.saves.length===1&&JSON.parse(localStorage.getItem("__qa_rows")||"[]")[0]?.values.calls===19',"original own September draft resumes after verified restoration");
  assert.equal(await evaluate('window.__qa.saves[0].date'),"2026-09-30");
  assert.equal(await evaluate('Object.values(window.__qaCalendar.availability).find(x=>x.dateKey==="2026-09-30").workingHours'),2);
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'),"2026-09");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'),[]);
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
    .find(item=>item.textContent.trim()==='Use saved version'); button.click(); return true; })()`);
  await waitFor(evaluate, 'document.querySelector(".activity-save-dock span").textContent === "No pending edits"', "resolved conflict leaves no pending work");
  assert.equal(await evaluate('document.querySelector(".activity-save-dock button")'), null);
  await evaluate('window.__qa.unmountActivity();true');
  assert.equal(await evaluate('Object.keys(localStorage).filter(key=>key.startsWith("zpe:activity-pending:v1:")).length'), 0);
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, '!!document.querySelector(".activity-month-row--today input[aria-label^=Calls]")', "Activity remount");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "7");
  assert.equal(await evaluate('!!document.querySelector("[aria-label=\\"Activity save conflicts\\"]")'), false);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Activity metric definitions appear on hover and keyboard focus within the scrolling table", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "calendar read and initial focus settle before hover geometry");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-metric-help"))', "metric definition trigger");
  const center = await evaluate(`(() => { const trigger=document.querySelector(".activity-metric-help");
    trigger.scrollIntoView({block:"nearest",inline:"nearest"});const r=trigger.getBoundingClientRect();
    return {x:r.left+r.width/2,y:r.top+r.height/2}; })()`);
  await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: center.x, y: center.y });
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-metric-tooltip"))', "hover definition");
  const hovered = await evaluate(`(() => { const popup=document.querySelector(".activity-metric-tooltip"),r=popup.getBoundingClientRect();
    return {parent:popup.parentElement.tagName,shown:getComputedStyle(popup).display!=="none",
      z:getComputedStyle(popup).zIndex,inView:r.top>=0&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,
      text:popup.textContent}; })()`);
  assert.deepEqual(hovered,{parent:"BODY",shown:true,z:"1000",inView:true,
    text:"Activity calls recorded for this rep and date."});
  await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: 0, y: 0 });
  await evaluate('document.querySelector(".activity-metric-help").focus();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-metric-tooltip"))', "keyboard definition");
  assert.equal(await evaluate('document.querySelector(".activity-metric-help").getAttribute("aria-describedby")==="activity-metric-tooltip-calls"'),true);
  assert.equal(await evaluate(`document.querySelector('[aria-label="Definition of Quotes"]')===null`),true);
  await evaluate('document.activeElement.blur();true');
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: center.x, y: center.y }] });
  await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-metric-tooltip"))', "tapped definition");
  await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 5, y: 5 }] });
  await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await waitFor(evaluate, '!document.querySelector(".activity-metric-tooltip")', "tap outside closes definition");
});

test("rendered Activity reveals an unused weekend and exposes readable metric help", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "initial Calls focus before month selection");
  const previousMonth = await evaluate('document.querySelector("#activity-month-select")?.options[1]?.value');
  assert.ok(previousMonth, "The previous editable month is available");
  await evaluate(`(() => { const select = document.querySelector('#activity-month-select');
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(select, ${JSON.stringify(previousMonth)});
    select.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
  await waitFor(evaluate, `document.querySelector('#activity-month-select')?.value === ${JSON.stringify(previousMonth)} && Boolean(document.querySelector('.activity-actions-trigger'))`, "previous editable month");
  await openPlanning(evaluate, "Add weekend day");
  const weekendDate = await evaluate('document.querySelector(".activity-planning-dialog input[type=checkbox]:not(:disabled)")?.value');
  assert.ok(weekendDate, "Previous month has an editable unused weekend");
  const weekendRow = `document.querySelector('tr[data-activity-date="${weekendDate}"]')`;
  assert.equal(await evaluate(`Boolean(${weekendRow})`), false);
  await closePlanning(evaluate);
  await evaluate('document.querySelector(".activity-month-table thead .activity-metric-help").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-metric-tooltip"))', "tapped metric definition");
  const help = await evaluate(`(() => { const popup=document.querySelector('.activity-metric-tooltip');
    const rect=popup.getBoundingClientRect();
    return { visible: getComputedStyle(popup).display !== 'none', parent:popup.parentElement.tagName,
      inView:rect.left>=0&&rect.top>=0&&rect.right<=innerWidth&&rect.bottom<=innerHeight,
      rowOpacity: getComputedStyle(document.querySelector('.activity-month-table tbody tr')).opacity }; })()`);
  assert.deepEqual(help, { visible: true, parent: "BODY", inView: true, rowOpacity: "1" });
  await addGearDate(evaluate, weekendDate);
  await waitFor(evaluate, `Boolean(${weekendRow})`, "confirmed added weekend row");
  assert.equal(await evaluate('document.activeElement?.getAttribute("aria-label")'), "Activity actions", "popup returns focus to gear");
  await evaluate(`${weekendRow}.querySelector('input[aria-label^="Calls"]').focus();true`);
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

test("Calendar day opens an accessible editor and keeps autosave across close", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  // A midmonth clock guarantees an arrived editable day and a future weekday.
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaMidMonthToday=1", t);
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")',
    "initial navigation settles before switching to Calendar");
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(item=>item.textContent==="Calendar").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-grid .activity-day-card--today"))', "calendar today");
  await evaluate('(() => { const day=document.querySelector(".activity-calendar-grid .activity-day-card--today"); day.focus(); day.click(); return true; })()');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-dialog[role=dialog]"))', "day editor");
  assert.ok(await evaluate('document.activeElement.closest(".activity-calendar-dialog") !== null'), "focus moves into the editor");
  assert.equal(await evaluate('document.querySelector(".activity-calendar-dialog input:disabled")'), null);
  await cdp("Emulation.setDeviceMetricsOverride", { width:390, height:844, deviceScaleFactor:1, mobile:true });
  const mobileEditor = await evaluate(`(() => { const rect=document.querySelector('.activity-calendar-dialog').getBoundingClientRect();
    return {left:rect.left,right:rect.right,viewport:document.documentElement.clientWidth,page:document.documentElement.scrollWidth}; })()`);
  assert.ok(mobileEditor.left >= 0 && mobileEditor.right <= mobileEditor.viewport && mobileEditor.page <= mobileEditor.viewport,
    `Calendar editor must fit the mobile viewport: ${JSON.stringify(mobileEditor)}`);
  await cdp("Emulation.clearDeviceMetricsOverride");
  await evaluate(`(() => { const input=[...document.querySelectorAll('.activity-calendar-dialog input')]
    .find(item=>item.closest('label')?.textContent?.includes('Calls'));
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'6');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'window.__qa.saves.length === 1 && document.querySelector(".activity-calendar-dialog [role=status]")?.textContent === "Saved"', "calendar edit autosaved");
  await cdp("Input.dispatchKeyEvent", { type:"rawKeyDown", key:"Escape", code:"Escape", windowsVirtualKeyCode:27 });
  await cdp("Input.dispatchKeyEvent", { type:"keyUp", key:"Escape", code:"Escape", windowsVirtualKeyCode:27 });
  await waitFor(evaluate, '!document.querySelector(".activity-calendar-dialog")', "Escape closes editor");
  await waitFor(evaluate, 'document.activeElement?.classList.contains("activity-day-card--today")', "focus returns to the Calendar day");
  const savedCount = await evaluate('window.__qa.saves.length');
  await evaluate('document.querySelector(".activity-calendar-grid .activity-day-card--muted").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-dialog"))', "future day review dialog");
  assert.ok(await evaluate('[...document.querySelectorAll(".activity-calendar-dialog input")].every(input=>input.disabled)'), "future day remains read-only");
  assert.equal(await evaluate('window.__qa.saves.length'), savedCount, "opening a day never writes Activity");
  await evaluate('document.querySelector(".activity-calendar-dialog button").click();true');
  await waitFor(evaluate, '!document.querySelector(".activity-calendar-dialog")', "future day review closes");
  const unusedWeekend = await evaluate('document.querySelector(".activity-day-card--unused-weekend button")?.textContent');
  if (unusedWeekend) {
    await evaluate('(() => { const add=document.querySelector(".activity-day-card--unused-weekend button"); add.focus(); add.click(); return true; })()');
    await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-dialog"))', "explicitly added weekend opens editor");
    assert.equal(await evaluate('window.__qa.saves.length'), savedCount, "adding an empty weekend does not create a saved row");
    await evaluate('document.querySelector(".activity-calendar-dialog button").click();true');
    await waitFor(evaluate, 'document.activeElement?.matches("button.activity-day-card--weekend")', "focus returns to the revealed weekend day");
  }
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(item=>item.textContent==="Table").click();true');
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "6");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Calendar priority metrics fit desktop and narrow day cards while detail retains other entries", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-month-row--today"))', "today row");
  await evaluate(`(() => {
    const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set;
    for (const [label,value] of [["Calls","12345"],["Policy Quotes","5"],["Talk Time","180"],["Sold Allstate Items","12"],["Sold Policies","2"]]) {
      const input=[...document.querySelectorAll('.activity-month-row--today input')].find(item=>item.getAttribute('aria-label')?.startsWith(label));
      setter.call(input,value); input.dispatchEvent(new Event('input',{bubbles:true}));
    }
    return true;
  })()`);
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(item=>item.textContent==="Calendar").click();true');
  await waitFor(evaluate, 'document.querySelector(".activity-day-card--today .activity-day-card__metrics")?.textContent.includes("180 min")', "four Calendar metrics");
  const summary = await evaluate('document.querySelector(".activity-day-card--today .activity-day-card__metrics").innerText');
  for (const value of ["Calls", "12,345", "Quotes", "Talk", "180 min", "SAI"]) assert.ok(summary.includes(value), summary);
  assert.equal(summary.includes("Sold Policies"), false);
  for (const width of [1440, 390]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    const layout = await evaluate(`(() => { const card=document.querySelector('.activity-day-card--today');
      const metrics=card.querySelector('.activity-day-card__metrics'); const rect=card.getBoundingClientRect();
      return { cardWidth:rect.width, cardHeight:rect.height, metricsWidth:metrics.clientWidth,
        metricsScrollWidth:metrics.scrollWidth, pageWidth:document.documentElement.scrollWidth,
        viewportWidth:document.documentElement.clientWidth, columns:getComputedStyle(metrics).gridTemplateColumns.split(' ').length }; })()`);
    assert.ok(layout.metricsScrollWidth <= layout.metricsWidth + 1 && layout.pageWidth <= layout.viewportWidth,
      `Calendar values must not clip or widen page at ${width}px: ${JSON.stringify(layout)}`);
    assert.ok(layout.cardHeight <= (width === 1440 ? 160 : 190),
      `Four priority metrics should keep a near-current day-card footprint at ${width}px: ${JSON.stringify(layout)}`);
    assert.equal(layout.columns, width === 1440 ? 2 : 1, `Calendar columns at ${width}px`);
  }
  await cdp("Emulation.clearDeviceMetricsOverride");
  await evaluate('document.querySelector(".activity-day-card--today").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-dialog"))', "Calendar detail");
  assert.equal(await evaluate('[...document.querySelectorAll(".activity-calendar-dialog input")].find(input=>input.closest("label")?.textContent?.includes("Sold Policies"))?.value'), "2");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Calendar draft yields keyboard focus to Back departure review and returns on Stay", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")',
    "initial navigation settles before Calendar departure workflow");
  await evaluate('[...document.querySelectorAll(".activity-view-toggle button")].find(item=>item.textContent==="Calendar").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-day-card--today"))', "Calendar today");
  await evaluate('(() => { const day=document.querySelector(".activity-day-card--today"); day.focus(); day.click(); return true; })()');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-dialog"))', "Calendar editor");
  await evaluate('window.__qa.saveMode="delay"; true');
  await evaluate(`(() => { const input=[...document.querySelectorAll('.activity-calendar-dialog input')]
    .find(item=>item.closest('label')?.textContent?.includes('Calls'));
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'7');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'Boolean(window.history.state?.__zpeActivityGuard)', "pending draft history guard");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("#activity-leave-title"))', "Back departure review");
  assert.equal(await evaluate('document.querySelectorAll("[role=dialog]").length'), 1, "only departure review remains modal");
  await waitFor(evaluate, 'document.activeElement?.closest("[role=dialog]")?.querySelector("#activity-leave-title") !== null', "focus enters departure review");
  await clickDialog(evaluate, "Stay on Activity");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-calendar-dialog"))', "Calendar editor returns after Stay");
  assert.equal(await evaluate('[...document.querySelectorAll(".activity-calendar-dialog input")].find(item=>item.closest("label")?.textContent?.includes("Calls")).value'), "7");
  assert.ok(await evaluate('document.activeElement?.closest(".activity-calendar-dialog") !== null'));
  await evaluate('history.back();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("#activity-leave-title"))', "second Back departure review");
  await evaluate('window.__qa.setRep("another-rep");true');
  await clickDialog(evaluate, "Stay on Activity");
  await waitFor(evaluate, '!document.querySelector("#activity-leave-title")', "departure review closes after Rep change");
  assert.equal(await evaluate('Boolean(document.querySelector(".activity-calendar-dialog"))'), false,
    "an editor from the previous Rep must not reopen after a scope change");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("mounted personal and shared pages keep their source states and fit desktop/mobile shells", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getSurfaceFixture(), "/", t, 'document.querySelector("h1")?.textContent === "Make today count, Synthetic."');
  const pages = [
    ["home", "Make today count, Synthetic."], ["goals", "Goals"], ["repStats", "Stats"],
    ["leaderboard", "Leaderboard"], ["operatingOverview", "Operating Overview"],
  ];
  for (const [surfaceId, title] of pages) {
    await evaluate(`window.__qa.renderSurface(${JSON.stringify(surfaceId)}); true`);
    await waitFor(evaluate, `document.querySelector("h1")?.textContent === ${JSON.stringify(title)}`, `${title} mount`);
    const content = await evaluate('document.body.innerText');
    assert.doesNotMatch(content, /Firestore slice|Local preview|August MVP|preview-only|disconnected reports/i);
    if (surfaceId === "leaderboard") {
      await waitFor(evaluate, 'document.body.innerText.includes("No active competition")', "honest empty competition read");
      assert.match(await evaluate('document.body.innerText'), /No active competition/);
    }
    if (surfaceId === "home") {
      await waitFor(evaluate, 'document.querySelector(".home-v2-card")?.textContent.includes("Your week so far")',
        "Home weekly fallback without a competition");
      assert.equal(await evaluate('window.__qaCalendar.competitionReads.some(read => read.view === "current")'), true);
    }
    if (surfaceId === "operatingOverview") assert.match(content, /Operating figures unavailable/);
    for (const width of [1440, 390]) {
      await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      const layout = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,heading:document.querySelector("h1")?.getBoundingClientRect().right})');
      assert.ok(layout.page <= layout.viewport && layout.heading <= layout.viewport,
        `${title} clips at ${width}px: ${JSON.stringify(layout)}`);
      if (surfaceId === "home" && process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) {
        mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, { recursive: true });
        const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
        writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, `home-${width}.png`), Buffer.from(shot.data, "base64"));
      }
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
    const barHeight = await evaluate('document.querySelector(".activity-month-bar").getBoundingClientRect().height');
    await evaluate('document.querySelector(".activity-actions-trigger").focus(); document.querySelector(".activity-actions-trigger").click(); true');
    const menu = await evaluate('(() => { const panel=document.querySelector(".activity-actions-popover").getBoundingClientRect(); const gear=document.querySelector(".activity-actions-trigger").getBoundingClientRect(); const bar=document.querySelector(".activity-month-bar").getBoundingClientRect(); return {left:panel.left,right:panel.right,top:panel.top,gearRight:gear.right,gearBottom:gear.bottom,barHeight:bar.height,width:innerWidth}; })()');
    assert.ok(menu.left >= 0 && menu.right <= menu.width && Math.abs(menu.right - menu.gearRight) <= 1 && menu.top >= menu.gearBottom,
      `Optional weekend popover must anchor to the gear inside the ${width}px viewport: ${JSON.stringify(menu)}`);
    assert.equal(menu.barHeight, barHeight, "the popover must not resize the sticky month toolbar");
    assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), "Activity actions", "opening the popover does not steal focus");
    assert.equal(await evaluate('document.querySelector(".activity-actions-trigger").getAttribute("aria-expanded")'), "true");
    await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    await waitFor(evaluate, '!document.querySelector(".activity-actions-popover")', "Escape closes actions popover");
    assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), "Activity actions", "Escape returns focus to gear");
    if (width === 390) {
      await evaluate('document.querySelector(".activity-actions-trigger").click(); true');
      await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
      await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
      assert.equal(await evaluate('document.activeElement.textContent.trim()'), "Add OOO", "Tab reaches the first concise calendar action");
      await evaluate('document.querySelector(".activity-view-toggle button").focus(); true');
      await waitFor(evaluate, '!document.querySelector(".activity-actions-popover")', "focus leaving the popover closes it");
      await evaluate('document.querySelector(".activity-actions-trigger").click(); true');
      await evaluate('document.querySelector("h1").dispatchEvent(new PointerEvent("pointerdown", {bubbles:true})); true');
      await waitFor(evaluate, '!document.querySelector(".activity-actions-popover")', "outside pointer closes the popover");
    }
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

const adminRepSelector = ".activity-controls select";
const adminMonthSelector = "input[type=month]";
const adminCell = (date, field = "Calls") => `tr[data-activity-date="${date}"] input[aria-label^="${field}"]`;
const adminValue = (date, field = "Calls") => `document.querySelector(${JSON.stringify(adminCell(date, field))})?.value`;
async function setBrowserField(evaluate, selector, value) {
  await evaluate(`(()=>{const input=document.querySelector(${JSON.stringify(selector)});if(!input)throw new Error('Missing field '+${JSON.stringify(selector)});const proto=input.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event(input.tagName==='SELECT'?'change':'input',{bubbles:true}));return true;})()`);
}
async function selectAdminMonth(evaluate, month = "2026-06") {
  await waitFor(evaluate, 'Boolean(document.querySelector("input[type=month]"))', "Admin month selector");
  await setBrowserField(evaluate, adminMonthSelector, month);
  await waitFor(evaluate, `document.querySelector('input[type=month]')?.value===${JSON.stringify(month)}&&Boolean(document.querySelector('tr[data-activity-date^="${month}"]'))`, "selected Admin month table");
  await waitFor(evaluate, 'document.querySelector(".activity-month-table input[aria-label^=Calls]")?.disabled===false', "selected month calendar confirmed");
}
async function selectAdminRep(evaluate, rep = "rep-one", month = "2026-06") {
  await waitFor(evaluate, `Boolean(document.querySelector('${adminRepSelector} option[value="${rep}"]'))`, "verified Admin Rep choices");
  await setBrowserField(evaluate, adminRepSelector, rep);
  await waitFor(evaluate, `document.querySelector('${adminRepSelector}')?.value===${JSON.stringify(rep)}&&document.querySelector('input[type=month]')?.value==='2026-10'&&Boolean(document.querySelector('.activity-month-table'))`, "Rep selection defaults current agency month");
  if (month !== "2026-10") await selectAdminMonth(evaluate, month);
  await waitFor(evaluate, '!document.querySelector(".activity-month-table input[aria-label^=Calls]")?.disabled', "confirmed target calendar permits eligible edits");
}
async function launchAdmin(t, url = "/") {
  return launch(await getAdminFixture(), url, t, 'Boolean(document.querySelector(".activity-controls select option[value=rep-one]"))');
}
async function clickAdminAction(evaluate, label) {
  await waitFor(evaluate, `(()=>{const x=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(label)});return Boolean(x&&!x.disabled);})()`, `enabled ${label} action`);
  await evaluate(`(()=>{const action=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(label)});if(!action)throw new Error('Missing action '+${JSON.stringify(label)});action.click();return true;})()`);
}

test("unified Admin Activity requires a target, defaults each choice to current month and allows past history", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launchAdmin(t);
  assert.equal(await evaluate('document.querySelector(".activity-month-table")'), null, "Non-Rep Admin has no arbitrary initial target");
  assert.equal(await evaluate('window.__qa.reads'), 0);
  assert.equal(await evaluate('document.querySelector(".activity-admin-fields")'), null);
  assert.doesNotMatch(await evaluate('document.body.innerText'), /My Activity|Agency Rep Activity/);
  await selectAdminRep(evaluate, "rep-one", "2026-10");
  assert.equal(await evaluate(adminValue("2026-10-29")), "5", "A June saved row cannot select June implicitly");
  await selectAdminMonth(evaluate, "2026-06");
  assert.equal(await evaluate(adminValue("2026-06-15")), "12");
  await setBrowserField(evaluate, adminRepSelector, "rep-two");
  await waitFor(evaluate, 'document.querySelector("input[type=month]")?.value==="2026-10"&&window.__qa.readTargets.at(-1)==="rep-two"', "new target resets historical month");
  await selectAdminMonth(evaluate, "2026-06");
  assert.equal(await evaluate(adminValue("2026-06-15")), "70");
  await selectAdminMonth(evaluate, "2025-01");
  assert.equal(await evaluate('document.querySelector("input[type=month]").min'), "", "No artificial earliest history cutoff");
  assert.equal(await evaluate('window.__qa.saves.length+window.__qa.ownSaves.length'), 0);
  for (const width of [1440, 1280]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 950, deviceScaleFactor: 1, mobile: false });
    const layout = await evaluate('({page:document.documentElement.scrollWidth,viewport:innerWidth,table:document.querySelector(".activity-month-table").getBoundingClientRect().width,pane:document.querySelector(".activity-month-table-wrap").clientWidth})');
    assert.ok(layout.page <= layout.viewport && Math.abs(layout.table-layout.pane)<=1, JSON.stringify(layout));
  }
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Admin personal Activity defaults self and routes recent versus historical writes without authority fallback", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t, "/?qaAdminPersonal=1");
  await waitFor(evaluate, adminValue("2026-10-29")+'==="5"', "eligible Admin defaults own current table");
  assert.equal(await evaluate('document.querySelector(".activity-controls select").value'), "rep-one");
  await setBrowserField(evaluate, adminCell("2026-10-29"), "6");
  await waitFor(evaluate, 'window.__qa.ownSaves.length===1', "own recent command lane");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await selectAdminMonth(evaluate, "2026-06");
  await evaluate('window.__qa.saveMode="success";true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "13");
  await waitFor(evaluate, 'window.__qa.saves.length===1', "own historical Admin amendment lane");
  assert.equal(await evaluate('window.__qa.saves[0].targetRepId'), "rep-one");
  await selectAdminRep(evaluate, "rep-two");
  await setBrowserField(evaluate, adminCell("2026-06-15"), "71");
  await waitFor(evaluate, 'window.__qa.saves.length===2', "other target uses Admin lane");
  assert.equal(await evaluate('window.__qa.ownSaves.length'), 1);
  await selectAdminRep(evaluate, "rep-one", "2026-10");
  await evaluate('window.__qa.ownSaveMode="denied";true');
  await setBrowserField(evaluate, adminCell("2026-10-29"), "7");
  await waitFor(evaluate, 'window.__qa.ownSaves.length===2', "own rejection returned");
  await sleep(1100);
  assert.equal(await evaluate('window.__qa.saves.length'), 2, "Denied own write is not retried as an Admin write");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("non-Rep Admin can mark and restore an older selected Rep date without personal participation", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  const before=await evaluate('JSON.stringify(window.__qa.rowsByRep["rep-one"])');
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-06-15"]);
  await submitPlanning(evaluate, "Mark OOO");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "older selected Rep OOO confirmed");
  await closePlanning(evaluate);
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(adminCell("2026-06-15"))}).disabled`), true);
  assert.equal(await evaluate(adminValue("2026-06-15")), "12");
  await evaluate('document.querySelector(\'tr[data-activity-date="2026-06-15"] button[aria-label^="Change availability"]\').click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-dialog"))', "selected date availability restoration");
  await setPlanningHours(evaluate, "2");
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "older partial restoration confirmed");
  await clickDialog(evaluate, "Close");
  await waitFor(evaluate, `document.querySelector(${JSON.stringify(adminCell("2026-06-15"))})?.disabled===false`, "older Admin date editable under original authority");
  assert.equal(await evaluate('document.querySelector(\'tr[data-activity-date="2026-06-15"] .activity-availability-badge\').textContent'), "2h");
  assert.equal(await evaluate('JSON.stringify(window.__qa.rowsByRep["rep-one"])'),before);
  assert.equal(await evaluate('window.__qa.saves.length+window.__qa.ownSaves.length'),0);
  assert.equal(await evaluate('window.__qaCalendar.requests.every(x=>x.repId==="rep-one")'),true);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Admin own recent editing waits for the authoritative personal repository", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t, "/?qaAdminPersonal=1&qaOwnReadPending=1");
  await waitFor(evaluate, adminValue("2026-10-29")+'==="5"', "Admin target rows read independently");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(adminCell("2026-10-29"))}).disabled`), true);
  await sleep(1100);
  assert.equal(await evaluate('window.__qa.ownSaves.length+window.__qa.saves.length'), 0);
  await evaluate('window.__qa.setOwnRead("available");true');
  await waitFor(evaluate, `document.querySelector(${JSON.stringify(adminCell("2026-10-29"))})?.disabled===false`, "confirmed own repository permits own recent lane");
  assert.equal(await evaluate(adminValue("2026-10-29")), "5");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Admin own pending save guards a historical month switch and Stay retains its origin", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t, "/?qaAdminPersonal=1");
  await waitFor(evaluate, adminValue("2026-10-29")+'==="5"', "own current table");
  await evaluate('window.__qa.ownSaveMode="hold";true');
  await setBrowserField(evaluate, adminCell("2026-10-29"), "6");
  await waitFor(evaluate, 'window.__qa.ownSaves.length===1&&typeof window.__qa.releaseOwn==="function"', "own request in flight");
  await setBrowserField(evaluate, adminMonthSelector, "2026-06");
  await waitFor(evaluate, 'document.querySelector("[role=dialog]")?.textContent.includes("Change Activity view?")', "pending own month guard");
  await clickDialog(evaluate, "Stay on Activity");
  assert.equal(await evaluate('document.querySelector("input[type=month]").value'), "2026-10");
  assert.equal(await evaluate(adminValue("2026-10-29")), "6");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await evaluate('window.__qa.releaseOwn();true');
  await waitFor(evaluate, 'window.__qa.rowsByRep["rep-one"].find(x=>x.date==="2026-10-29").values.calls===6', "same own request confirms");
  assert.equal(await evaluate('window.__qa.ownSaves.length'), 1);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Admin own lost response confirms the original own receipt without rebasing or an Admin fallback", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  for (const externalOOO of [false, true]) {
  const { evaluate } = await launchAdmin(t, "/?qaAdminPersonal=1");
  await waitFor(evaluate, adminValue("2026-10-29")+'==="5"', "own current table");
  await evaluate('window.__qa.ownSaveMode="lost";true');
  await setBrowserField(evaluate, adminCell("2026-10-29"), "6");
  await waitFor(evaluate, 'window.__qa.ownSaves.length===1&&document.body.innerText.includes("Save outcome is uncertain")', "accepted own commit with lost reply");
  assert.equal(await evaluate('window.__qa.rowsByRep["rep-one"].find(x=>x.date==="2026-10-29").editCount'), 1);
  if (externalOOO) {
    await evaluate('window.__qaCalendar.availability["agency-one:rep-one:2026-10-29"]={dateKey:"2026-10-29",workingHours:0,standardHours:8,version:1};sessionStorage.setItem("__qa_calendar_availability",JSON.stringify(window.__qaCalendar.availability));window.dispatchEvent(new Event("focus"));true');
    await waitFor(evaluate, 'document.querySelector(\'tr[data-activity-date="2026-10-29"]\')?.classList.contains("activity-month-row--ooo")', "concurrent external OOO blocks new edits");
  }
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, 'window.__qa.reads>=2&&document.body.innerText.includes("Confirm prior save")', "fresh read recognizes a possible own receipt");
  assert.equal(await evaluate('[...document.querySelectorAll("button")].some(x=>x.textContent.includes("Apply pending"))'), false, "Confirmed-looking own lineage does not require a manual conflict rebase");
  await evaluate('window.__qa.ownSaveMode="success";true');
  await clickAdminAction(evaluate, "Confirm prior save");
  await waitFor(evaluate, 'window.__qa.ownSaves.length===2&&localStorage.length===0', "original own receipt confirmed");
  assert.deepEqual(await evaluate('window.__qa.ownSaves.map(x=>x.expectedRevision)'), [{updatedAt:"2026-06-15T18:00:00Z",editCount:0},{updatedAt:"2026-06-15T18:00:00Z",editCount:0}]);
  assert.equal(await evaluate('window.__qa.rowsByRep["rep-one"].find(x=>x.date==="2026-10-29").editCount'), 1, "Receipt confirmation does not write a second revision");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
  }
});

test("historical recovery stays inactive until its month and calendar are selected", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate('window.__qa.saveMode="offline";true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "30");
  await waitFor(evaluate, 'window.__qa.saves.length===1&&document.body.innerText.includes("Save outcome is uncertain")', "historical recovery saved on device");
  await evaluate('window.__qa.saveMode="success";window.__qa.remount();true');
  await selectAdminRep(evaluate, "rep-one", "2026-10");
  await sleep(1200);
  assert.equal(await evaluate('window.__qa.saves.length'), 1, "June recovery cannot autosave under October calendar");
  assert.equal(await evaluate('document.querySelector("input[type=month]").value'), "2026-10");
  assert.equal(await evaluate('localStorage.length'), 1);
  await selectAdminMonth(evaluate, "2026-06");
  await waitFor(evaluate, adminValue("2026-06-15")+'==="30"', "recovery appears only in its selected historical month");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin serializes newer edits and cancelled Rep change retains the historical draft", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await setBrowserField(evaluate, adminCell("2026-06-15"), "20");
  await waitFor(evaluate, 'localStorage.length===1', "scoped pending amendment");
  await setBrowserField(evaluate, adminRepSelector, "rep-two");
  await waitFor(evaluate, 'document.querySelector("[role=dialog]")?.textContent.includes("Change Activity view?")', "Rep change draft guard");
  await clickDialog(evaluate, "Stay on Activity");
  assert.equal(await evaluate('document.querySelector(".activity-controls select").value'), "rep-one");
  assert.equal(await evaluate('document.querySelector("input[type=month]").value'), "2026-06");
  assert.equal(await evaluate(adminValue("2026-06-15")), "20");
  assert.equal(await evaluate('(()=>{const e=new Event("beforeunload",{cancelable:true});window.dispatchEvent(e);return e.defaultPrevented;})()'), true);
  await waitFor(evaluate, 'window.__qa.saves.length===1', "first debounced save");
  await setBrowserField(evaluate, adminCell("2026-06-15"), "25");
  assert.equal(await evaluate(adminValue("2026-06-15")), "25");
  assert.equal(await evaluate('[...document.querySelectorAll("button")].find(x=>x.textContent==="Discard pending changes").disabled'), true);
  await evaluate('window.__qa.release();true');
  await waitFor(evaluate, 'window.__qa.saves.length===2&&localStorage.length===0', "latest serialized edit confirmed");
  assert.deepEqual(await evaluate('window.__qa.saves.map(x=>({rep:x.targetRepId,calls:x.formValues.calls,revision:x.expectedRevision.editCount}))'),
    [{rep:"rep-one",calls:"20",revision:0},{rep:"rep-one",calls:"25",revision:1}]);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin recovery is fenced to the same actor and selected Rep", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate('window.__qa.saveMode="offline";true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "30");
  await waitFor(evaluate, 'document.body.innerText.includes("Save outcome is uncertain")', "uncertain pending edit");
  assert.equal(await evaluate('localStorage.length'), 1);
  await evaluate('window.__qa.saveMode="hold";window.__qa.remount();true');
  await selectAdminRep(evaluate);
  await waitFor(evaluate, adminValue("2026-06-15")+'==="30"', "same actor recovered values");
  await evaluate('window.__qa.userId="admin-two";window.__qa.remount();true');
  await selectAdminRep(evaluate);
  assert.equal(await evaluate(adminValue("2026-06-15")), "12");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin edit reversal clears recovery and an invalid date does not starve another save", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await setBrowserField(evaluate, adminCell("2026-06-15"), "13");
  await waitFor(evaluate, 'localStorage.length===1', "temporary draft");
  await setBrowserField(evaluate, adminCell("2026-06-15"), "12");
  await waitFor(evaluate, 'localStorage.length===0', "reverted edit cleanup");
  await setBrowserField(evaluate, adminCell("2026-06-15", "Talk Time"), "00");
  assert.equal(await evaluate(adminValue("2026-06-15", "Talk Time")), "");
  await sleep(1000);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await evaluate('window.__qa.saveMode="success";true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "-1");
  await waitFor(evaluate, 'document.body.innerText.includes("needs correction")', "invalid first date");
  await setBrowserField(evaluate, adminCell("2026-06-16"), "9");
  await waitFor(evaluate, 'window.__qa.saves.length===1', "valid second date saves independently");
  assert.equal(await evaluate('window.__qa.saves[0].formValues.date'), "2026-06-16");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin conflict needs a fresh read and revocation protects selected rows", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate('window.__qa.saveMode="conflict";true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "20");
  await waitFor(evaluate, 'window.__qa.saves.length===1&&document.body.innerText.includes("Refresh saved Activity")', "conflict requires fresh saved state");
  assert.equal(await evaluate('[...document.querySelectorAll("button")].some(x=>x.textContent.includes("Apply pending"))'), false);
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, 'window.__qa.reads>=2&&/Saved:\\s*17; pending:\\s*20/.test(document.body.innerText)', "fresh revision differences");
  await clickAdminAction(evaluate, "Apply pending values to latest saved day");
  await waitFor(evaluate, 'window.__qa.saves.length===2&&localStorage.length===0', "reviewed latest revision saved");
  assert.equal(await evaluate('window.__qa.saves[1].expectedRevision.editCount'), 1);
  await evaluate('window.__qa.saveMode="revoked";true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "21");
  await waitFor(evaluate, 'window.__qa.saves.length===3&&document.body.innerText.toLowerCase().includes("session could not be verified")', "session revocation protection");
  assert.equal(await evaluate('document.querySelector(".activity-month-table input:not(:disabled)")'), null);
  assert.equal(await evaluate('localStorage.length'), 1);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin authority and target denial preserve the existing scoped cleanup boundaries", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate('window.__qa.saveMode="denied";true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "20");
  await waitFor(evaluate, 'localStorage.length===1', "pending amendment before denial");
  await evaluate(`(()=>{const x=JSON.parse(localStorage.getItem(localStorage.key(0)));x.scope.repId='rep-two';localStorage.setItem('zpe:admin-activity-pending:v1:'+encodeURIComponent(JSON.stringify([x.scope.agencyId,x.scope.userId,x.scope.repId,x.scope.date])),JSON.stringify(x));return true;})()`);
  await waitFor(evaluate, 'window.__qa.saves.length===1&&localStorage.length===0', "authority denial purges actor-wide Admin drafts");
  assert.match(await evaluate('document.body.innerText'), /amendment authority was denied/i);
  await evaluate('window.__qa.saveMode="offline";window.__qaCalendar.readMode="hold";true');
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, adminValue("2026-06-15")+'==="12"', "authorized read restored");
  await waitFor(evaluate, 'typeof window.__qaCalendar.releaseRead==="function"', "restored target calendar is independently verifying");
  const eligibility = await evaluate(`(()=>{const field=document.querySelector(${JSON.stringify(adminCell("2026-06-15"))});
    return {value:field?.value,disabled:field?.disabled,readOnly:field?.readOnly,saves:window.__qa.saves.length,stored:localStorage.length};})()`);
  assert.equal(eligibility.value, "12");
  assert.ok(eligibility.disabled || eligibility.readOnly, "visible saved values do not supply calendar write eligibility");
  assert.equal(eligibility.saves, 1);
  assert.equal(eligibility.stored, 0);
  t.diagnostic(`restored-read-before-calendar: ${JSON.stringify(eligibility)}`);
  await evaluate('window.__qaCalendar.readMode="ready";window.__qaCalendar.releaseRead();true');
  await waitFor(evaluate, `(()=>{const field=document.querySelector(${JSON.stringify(adminCell("2026-06-15"))});
    return field&&field.value==="12"&&!field.disabled&&!field.readOnly;})()`, "authorized calendar and native read permit the next amendment");
  await setBrowserField(evaluate, adminCell("2026-06-15"), "21");
  await waitFor(evaluate, 'window.__qa.saves.length===2&&localStorage.length===1', "uncertain selected target edit");
  await evaluate(`(()=>{const x=JSON.parse(localStorage.getItem(localStorage.key(0)));x.scope.repId='rep-two';localStorage.setItem('zpe:admin-activity-pending:v1:'+encodeURIComponent(JSON.stringify([x.scope.agencyId,x.scope.userId,x.scope.repId,x.scope.date])),JSON.stringify(x));window.__qa.readMode='deniedTarget';return true;})()`);
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, 'localStorage.length===1&&document.querySelector(".activity-month-table input:not(:disabled)")===null', "target denial purges only selected target draft");
  assert.equal(await evaluate('JSON.parse(localStorage.getItem(localStorage.key(0))).scope.repId'), "rep-two");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin keeps same-millisecond recovery and discards only this tab's draft", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate(`(()=>{const now=Date.now,fixed=now();Date.now=()=>fixed;const x=document.querySelector(${JSON.stringify(adminCell("2026-06-15"))}),set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;for(const value of ['13','14']){set.call(x,value);x.dispatchEvent(new Event('input',{bubbles:true}));}Date.now=now;return true;})()`);
  await waitFor(evaluate, 'localStorage.length===1&&'+adminValue("2026-06-15")+'==="14"', "same-millisecond latest draft");
  await evaluate('window.__qa.saveMode="hold";window.__qa.remount();true');
  await selectAdminRep(evaluate);
  await waitFor(evaluate, adminValue("2026-06-15")+'==="14"', "same actor recovered latest edit");
  await evaluate(`(()=>{const key=localStorage.key(0),x=JSON.parse(localStorage.getItem(key));x.updatedAt=Date.now()+1;x.values.calls='22';localStorage.setItem(key,JSON.stringify(x));return true;})()`);
  await clickAdminAction(evaluate, "Discard pending changes");
  await waitFor(evaluate, adminValue("2026-06-15")+'==="12"', "this tab returns to saved values");
  assert.equal(await evaluate('JSON.parse(localStorage.getItem(localStorage.key(0))).values.calls'), "22");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin reports unavailable recovery and accepted-save cleanup failures", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await evaluate('localStorage.setItem("zpe:admin-activity-pending:v1:unreadable","{}");window.__qa.getItem=Storage.prototype.getItem;Storage.prototype.getItem=function(){throw new Error("synthetic read failure")};true');
  await selectAdminRep(evaluate);
  await waitFor(evaluate, 'document.body.innerText.includes("pending device edits could not be checked")', "recovery unavailable warning");
  await evaluate('Storage.prototype.getItem=window.__qa.getItem;localStorage.clear();window.__qa.saveMode="success";true');
  await evaluate('window.__qa.removeItem=Storage.prototype.removeItem;Storage.prototype.removeItem=function(){throw new Error("synthetic cleanup failure")};true');
  await setBrowserField(evaluate, adminCell("2026-06-15"), "20");
  await waitFor(evaluate, 'window.__qa.saves.length===1&&document.body.innerText.includes("device recovery cleanup failed")', "accepted save retains visible cleanup issue");
  assert.match(await evaluate('document.body.innerText'), /Save outcome is uncertain/);
  await evaluate('Storage.prototype.removeItem=window.__qa.removeItem;true');
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Admin failed read retry retains same-scope memory drafts when device recovery is unavailable", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate(`(()=>{
    window.__qa.getItem=Storage.prototype.getItem;window.__qa.setItem=Storage.prototype.setItem;
    Storage.prototype.getItem=function(){throw new Error('synthetic read failure');};
    Storage.prototype.setItem=function(){throw new Error('synthetic write failure');};
    window.__qa.saveMode='offline';return true;
  })()`);
  await setBrowserField(evaluate, adminCell("2026-06-15"), "20");
  try {
    await waitFor(evaluate, 'document.body.innerText.includes("Save outcome is uncertain")', "memory edit awaits confirmation without recovery storage");
  } catch (error) {
    throw new Error(`${error.message}; state=${JSON.stringify(await evaluate('({saves:window.__qa.saves,body:document.body.innerText,errors:window.__qaRuntimeErrors})'))}`, { cause: error });
  }
  assert.equal(await evaluate(adminValue("2026-06-15")), "20");
  assert.equal(await evaluate('localStorage.length'), 0, "the pending edit has no device-storage fallback");
  await evaluate('window.__qa.readMode="failed";true');
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, 'document.body.innerText.includes("Selected Rep Activity could not be verified")', "failed saved read is visible");
  assert.equal(await evaluate('document.querySelector(".activity-month-table input:not(:disabled)")'), null, "failed verification grants no editing");
  await evaluate('window.__qa.readMode="success";window.__qa.saveMode="hold";true');
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, 'document.querySelector('+JSON.stringify(adminCell("2026-06-15"))+')!==null', "same-scope retry shows verified saved rows");
  assert.equal(await evaluate(adminValue("2026-06-15")), "20", "the in-memory edit survives a failed read and successful same-scope retry");
  assert.equal(await evaluate('localStorage.length'), 0);
  assert.match(await evaluate('document.body.innerText'), /Pending edits are retained/);
  await evaluate('Storage.prototype.getItem=window.__qa.getItem;Storage.prototype.setItem=window.__qa.setItem;true');
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

for (const failure of ["saved read", "device recovery read"]) {
  test(`Admin retry restores stored drafts after the initial ${failure} failed`, browserTestOptions, async (t) => {
    if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
    const { evaluate } = await launchAdmin(t);
    await selectAdminRep(evaluate, "rep-one", "2026-10");
    await evaluate('window.__qa.saveMode="offline";true');
    await setBrowserField(evaluate, adminCell("2026-10-29"), "20");
    await waitFor(evaluate, 'localStorage.length===1&&document.body.innerText.includes("Save outcome is uncertain")', "device draft survives the first uncertain save");
    await evaluate(failure === "saved read" ? 'window.__qa.readMode="failed";true' :
      'window.__qa.getItem=Storage.prototype.getItem;Storage.prototype.getItem=function(){throw new Error("synthetic recovery read failure")};true');
    await evaluate('window.__qa.remount();true');
    await waitFor(evaluate, `document.querySelector('${adminRepSelector}')?.value===""`, "fresh Admin page has no in-memory draft");
    await setBrowserField(evaluate, adminRepSelector, "rep-one");
    await waitFor(evaluate, failure === "saved read" ? 'document.body.innerText.includes("Selected Rep Activity could not be verified")' :
      'document.body.innerText.includes("pending device edits could not be checked")', "initial read failure is visible");
    await evaluate(failure === "saved read" ? 'window.__qa.readMode="success";window.__qa.saveMode="hold";true' :
      'Storage.prototype.getItem=window.__qa.getItem;window.__qa.saveMode="hold";true');
    await clickAdminAction(evaluate, "Refresh saved Activity");
    await waitFor(evaluate, 'document.querySelector('+JSON.stringify(adminCell("2026-10-29"))+')!==null', "fresh saved read is visible");
    assert.equal(await evaluate(adminValue("2026-10-29")), "20", "successful retry reads the stored pending draft when no memory draft exists");
    assert.equal(await evaluate('localStorage.length'), 1);
    assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
  });
}

test("unified Admin creates a blank older table date with expected absence and preserves tiny premiums", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate('window.__qa.saveMode="success";true');
  await setBrowserField(evaluate, adminCell("2026-06-17"), "20");
  await waitFor(evaluate, 'window.__qa.saves.length===1&&localStorage.length===0', "blank historical table date created");
  assert.deepEqual(await evaluate('({expectedAbsent:window.__qa.saves[0].expectedAbsent,rowId:window.__qa.saves[0].rowId,revision:window.__qa.saves[0].expectedRevision,date:window.__qa.saves[0].formValues.date})'), {expectedAbsent:true,date:"2026-06-17"});
  await setBrowserField(evaluate, adminCell("2026-06-17", "Sold Allstate Items"), "1");
  await waitFor(evaluate, `Boolean(document.querySelector(${JSON.stringify(adminCell("2026-06-17", "SAI premium"))}))`, "historical premium editor");
  await setBrowserField(evaluate, adminCell("2026-06-17", "SAI premium"), "0.01");
  await waitFor(evaluate, 'window.__qa.saves.at(-1).formValues.soldAllstatePremium==="0.01"&&localStorage.length===0', "one-cent premium preserved");
  await setBrowserField(evaluate, adminCell("2026-06-17", "SAI premium"), "0.49");
  await waitFor(evaluate, 'window.__qa.saves.at(-1).formValues.soldAllstatePremium==="0.49"&&localStorage.length===0', "sub-dollar premium not normalized to blank");
  assert.equal(await evaluate(adminValue("2026-06-17", "SAI premium")), "0.49");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin create conflict preserves amendment origin through uncertain remount", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await selectAdminRep(evaluate);
  await evaluate('window.__qa.saveMode="createConflict";true');
  await setBrowserField(evaluate, adminCell("2026-06-17"), "20");
  await waitFor(evaluate, 'window.__qa.saves.length===1', "new day collision");
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, 'document.body.innerText.includes("Apply pending values to latest saved day")', "collision saved state loaded");
  await evaluate('window.__qa.saveMode="offline";true');
  await clickAdminAction(evaluate, "Apply pending values to latest saved day");
  await waitFor(evaluate, 'window.__qa.saves.length===2&&document.body.innerText.includes("Save outcome is uncertain")', "reviewed amendment outcome uncertain");
  assert.deepEqual(await evaluate('({origin:JSON.parse(localStorage.getItem(localStorage.key(0))).origin,request:window.__qa.saves[1].expectedRevision})'),
    {origin:{expectedAbsent:false,id:"production-activity-rep-one-2026-06-17",updatedAt:"2026-10-22T17:00:00Z",editCount:0},request:{updatedAt:"2026-10-22T17:00:00Z",editCount:0}});
  await evaluate('window.__qa.saveMode="hold";window.__qa.remount();true');
  await selectAdminRep(evaluate);
  await waitFor(evaluate, '/Pending save|Saving\.|Save outcome is uncertain/.test(document.body.innerText)', "recovered correct operation origin");
  assert.equal(await evaluate(adminValue("2026-06-17")), "20");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("unified Admin full page shows populated OOO and partial rows within the desktop workspace", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launchAdmin(t, "/?qaAdminFullShell=1");
  await selectAdminRep(evaluate, "rep-one", "2026-10");
  await evaluate(`(()=>{const p=window.__qa.rowsByRep['rep-one'].find(x=>x.date==='2026-10-29');window.__qa.rowsByRep['rep-one']=['2026-10-27','2026-10-28','2026-10-29'].map(date=>({...p,id:'production-activity-rep-one-'+date,date,values:{...p.values,calls:12345,talkTimeMinutes:480,policyQuotes:32,soldPolicies:8,soldAllstateItems:12,soldNonAllstateItems:3,soldAllstatePremium:123457.25,soldNonAllstatePremium:987654.49,totalHouseholdsSold:4,bundledHouseholds:2,financialServicesReferrals:1},householdDetail:'Selected Rep household evidence',detailCompletion:{soldAllstatePremiumProvided:true,soldNonAllstatePremiumProvided:true,householdDetailProvided:true}}));return true;})()`);
  await clickAdminAction(evaluate, "Refresh saved Activity");
  await waitFor(evaluate, adminValue("2026-10-29")+'==="12345"', "populated selected Rep rows");
  const saved=await evaluate('JSON.stringify(window.__qa.rowsByRep["rep-one"])');
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-28"]);
  await submitPlanning(evaluate, "Mark OOO");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "Admin selected Rep OOO acknowledged");
  await closePlanning(evaluate);
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-29"]);
  await setPlanningHours(evaluate, "2");
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "Admin selected Rep partial hours acknowledged");
  await closePlanning(evaluate);
  assert.equal(await evaluate('document.querySelector(".activity-controls select").value'), "rep-one");
  assert.equal(await evaluate('document.querySelector("input[type=month]").value'), "2026-10");
  assert.equal(await evaluate('document.querySelectorAll(".activity-month-table").length'), 1);
  assert.equal(await evaluate('document.querySelector(".activity-admin-fields")'), null);
  assert.equal(await evaluate('document.querySelector(\'tr[data-activity-date="2026-10-28"] input\').disabled'), true);
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input").disabled'), false);
  assert.equal(await evaluate('document.querySelector(".activity-month-summary strong").textContent'), "37,035");
  const layouts=[];
  for(const width of [1440,1280]){
    await cdp("Emulation.setDeviceMetricsOverride",{width,height:950,deviceScaleFactor:1,mobile:false});
    await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").focus();document.activeElement.scrollIntoView({block:"center",inline:"nearest"});window.scrollTo(0,0);true');
    const layout=await evaluate(`(()=>{const p=document.querySelector('.activity-month-table-wrap'),t=p.querySelector('table'),c=document.createElement('canvas').getContext('2d');return {width:innerWidth,page:document.documentElement.scrollWidth,pane:p.clientWidth,table:t.getBoundingClientRect().width,rows:[...t.querySelectorAll('tbody tr')].map(r=>({date:r.dataset.activityDate,height:r.getBoundingClientRect().height})),inputs:[...t.querySelectorAll('input')].filter(x=>x.value).map(x=>{const s=getComputedStyle(x);c.font=s.font;return {value:x.value,width:x.clientWidth,needed:c.measureText(x.value).width+parseFloat(s.paddingLeft)+parseFloat(s.paddingRight)}})};})()`);
    assert.ok(layout.page<=width&&Math.abs(layout.pane-layout.table)<=1,JSON.stringify(layout));
    assert.ok(layout.inputs.every(x=>x.needed<=x.width),JSON.stringify(layout.inputs));
    layouts.push(layout);
    if(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR){
      mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR,{recursive:true});
      const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});
      writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR,`activity-admin-populated-${width}.png`),Buffer.from(shot.data,"base64"));
      const size=(await cdp("Page.getLayoutMetrics")).cssContentSize;
      const full=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,clip:{x:0,y:0,width:size.width,height:size.height,scale:1}});
      writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR,`activity-admin-populated-${width}-full.png`),Buffer.from(full.data,"base64"));
    }
  }
  if(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR)writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR,"activity-admin-populated-geometry.json"),JSON.stringify(layouts,null,2));
  assert.equal(await evaluate('JSON.stringify(window.__qa.rowsByRep["rep-one"])'),saved);
  assert.equal(await evaluate('window.__qa.saves.length+window.__qa.ownSaves.length'),0);
  assert.equal(await evaluate('window.__qaCalendar.requests.every(x=>x.repId==="rep-one")'),true);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("late Admin saved rows cannot cross a newly selected Rep", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launchAdmin(t);
  await evaluate('window.__qa.readMode="hold";true');
  await setBrowserField(evaluate, adminRepSelector, "rep-one");
  await waitFor(evaluate, 'typeof window.__qa.releaseRead==="function"', "held first target read");
  await evaluate('window.__qa.readMode="success";true');
  await selectAdminRep(evaluate, "rep-two");
  assert.equal(await evaluate(adminValue("2026-06-15")), "70");
  await evaluate('window.__qa.releaseRead();true');
  await sleep(250);
  assert.equal(await evaluate('document.querySelector(".activity-controls select").value'), "rep-two");
  assert.equal(await evaluate(adminValue("2026-06-15")), "70");
  assert.equal(await evaluate('window.__qa.saves.length+window.__qa.ownSaves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("full Activity table keeps compact populated rows and uses the desktop scroll pane", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getSurfaceFixture(), "/?qaLateMonthToday", t,
    'document.querySelector("h1")?.textContent === "Home"');
  await evaluate('window.__qa.renderSurface("activity"); true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-month-row--today input"))', "Activity table");
  await enterCalls(evaluate, "12");
  await waitFor(evaluate, 'JSON.parse(localStorage.getItem("__qa_rows")||"[]").length === 1', "accepted synthetic row prototype");
  // Keep the same accepted-row metadata as a confirmed save. Vary only the
  // synthetic dates and values, so both populated cells and saved totals render.
  await evaluate(`(() => {
    const prototype=JSON.parse(localStorage.getItem('__qa_rows'))[0];
    const values={...prototype.values,calls:12345,talkTimeMinutes:480,policyQuotes:32,soldPolicies:8,
      soldAllstateItems:12,soldNonAllstateItems:3,soldAllstatePremium:123457,soldNonAllstatePremium:987654,
      totalHouseholdsSold:4,bundledHouseholds:2,financialServicesReferrals:1};
    const rows=['2026-10-27','2026-10-29','2026-10-30'].map(date=>({...prototype,id:'qa-row-'+date,date,values,
      householdDetail:'Synthetic household details retained',detailCompletion:{soldAllstatePremiumProvided:true,
        soldNonAllstatePremiumProvided:true,householdDetailProvided:true}}));
    localStorage.setItem('__qa_rows',JSON.stringify(rows)); return true;
  })()`);
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, 'document.querySelector("h1")?.textContent === "Home"', "synthetic reload");
  await evaluate('window.__qa.renderSurface("activity"); true');
  await waitFor(evaluate, 'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.value === "12345"',
    "populated accepted Activity rows");
  assert.equal(await evaluate('document.querySelector(".activity-month-summary strong").textContent'), "37,035");
  const savedRows = await evaluate('localStorage.getItem("__qa_rows")');
  const layouts = [];
  for (const width of [1728, 1440, 1280, 1100]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 950, deviceScaleFactor: 1, mobile: false });
    await evaluate(`(() => { const input=document.querySelector('.activity-month-row--today input[aria-label^=Calls]');
      input.focus(); input.scrollIntoView({block:'center',inline:'nearest'}); window.scrollTo(0,0); return true; })()`);
    const layout = await evaluate(`(() => {
      const box=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
      const wrap=document.querySelector('.activity-month-table-wrap'),table=wrap.querySelector('table'),head=table.querySelector('thead th');
      const frame=box(wrap),heading=box(head),rows=[...table.querySelectorAll('tbody tr')];
      const canvas=document.createElement('canvas').getContext('2d');
      return {width:innerWidth,page:document.documentElement.scrollWidth,frame,clientWidth:wrap.clientWidth,table:box(table),
        rows:rows.map(row=>({date:row.dataset.activityDate,...box(row),populated:Boolean(row.querySelector('input[value="12345"]'))})),
        visibleRows:rows.filter(row=>{const r=box(row);return r.top>=Math.max(frame.top,heading.bottom)-1&&
          r.bottom<=Math.min(frame.bottom,innerHeight)+1}).length,
        date:box(document.querySelector('.activity-month-row--today .activity-date-button')),
        details:box(document.querySelector('.activity-month-row--today .activity-details-cell')),
        populatedInputs:[...table.querySelectorAll('tbody input')].filter(input=>input.value).map(input=>{
          const style=getComputedStyle(input);canvas.font=style.font;
          return {label:input.getAttribute('aria-label'),value:input.value,contentWidth:input.clientWidth,
            needed:canvas.measureText(input.value).width+parseFloat(style.paddingLeft)+parseFloat(style.paddingRight),...box(input)};
        }),focus:{offset:getComputedStyle(document.activeElement).outlineOffset,
          outline:getComputedStyle(document.activeElement).outlineStyle},
        todayBackground:getComputedStyle(document.querySelector('.activity-month-row--today td')).backgroundColor};
    })()`);
    layouts.push(layout);
    if (process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) {
      mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, { recursive: true });
      const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, `activity-compact-populated-${width}.png`), Buffer.from(shot.data, "base64"));
    }
    assert.ok(layout.page <= width, `Page overflow at ${width}: ${JSON.stringify(layout)}`);
    assert.ok(Math.abs(layout.table.width - layout.clientWidth) <= 1,
      `The table must fill its scroll pane at ${width}, without an empty right band: ${JSON.stringify(layout)}`);
    assert.ok(layout.rows.every(row => row.height <= 54), `Date/detail controls made rows tall at ${width}: ${JSON.stringify(layout.rows)}`);
    assert.ok(layout.visibleRows >= (width >= 1440 ? 10 : 8),
      `Too few complete dates fit the desktop viewport at ${width}: ${JSON.stringify(layout)}`);
    assert.ok(layout.populatedInputs.every(input => input.needed <= input.contentWidth),
      `A populated numeric value is clipped at ${width}: ${JSON.stringify(layout.populatedInputs)}`);
    assert.equal(layout.focus.offset, "-2px");
    assert.equal(layout.focus.outline, "solid");
    assert.equal(layout.todayBackground, "rgb(240, 251, 246)");
  }
  if (process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) writeFileSync(
    path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, "activity-compact-populated-geometry.json"), JSON.stringify(layouts, null, 2));
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  assert.match(await evaluate('document.activeElement.getAttribute("aria-label")'), /^Talk Time \(Minutes\)/);
  await evaluate(`(() => { const opener=document.querySelector('.activity-month-row--today .activity-household-detail-button');
    opener.focus(); opener.click(); return true; })()`);
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-detail-modal textarea"))', "household detail editor");
  assert.equal(await evaluate('document.querySelector(".activity-detail-modal textarea").value'), "Synthetic household details retained");
  await evaluate(`document.querySelector('.activity-detail-modal__heading button').click();true`);
  await waitFor(evaluate, '!document.querySelector(".activity-detail-modal")', "household detail closes");
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today .activity-household-detail-button")',
    "household detail returns focus to its opener before opening Activity actions");
  assert.equal(await evaluate('localStorage.getItem("__qa_rows")'), savedRows, "layout and detail review preserve saved Activity");
  assert.equal(await evaluate('window.__qa.saves.length'), 0, "reviewing the compact table must not submit edits");
  await openPlanning(evaluate, "Add OOO");
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".activity-planning-options input[type=radio]")].map(x=>x.closest("label").textContent.trim())'),
    ["Out all day", "Half day", "Partial day"]);
  assert.equal(await evaluate('[...document.querySelectorAll(".activity-planning-dialog button")].some(x=>x.textContent === "Restore full day")'), false);
  await evaluate('document.querySelector(\'.activity-planning-dialog input[type=radio][value="custom"]\').click();true');
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog input[type=number]").value'), "");
  await choosePlanningDates(evaluate, ["2026-10-30"]);
  await setPlanningHours(evaluate, "2");
  for (const width of [1440, 1100]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 950, deviceScaleFactor: 1, mobile: false });
    const modal = await evaluate(`(()=>{const panel=document.querySelector('.activity-planning-dialog'),r=panel.getBoundingClientRect();
      const footer=panel.querySelector('.activity-detail-modal__actions').getBoundingClientRect();
      const exposed=element=>{const box=element.getBoundingClientRect();return panel.contains(document.elementFromPoint(box.left+box.width/2,box.top+box.height/2));};
      return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,titleExposed:exposed(panel.querySelector('h3')),
      closeExposed:exposed(panel.querySelector('button[aria-label="Close calendar planning"]')),
      width:innerWidth,height:innerHeight,footerBottom:footer.bottom,scrollWidth:panel.scrollWidth,clientWidth:panel.clientWidth};})()`);
    assert.ok(modal.left >= 0 && modal.right <= width && modal.top >= 0 && modal.bottom <= 950 && modal.footerBottom <= 950,
      `Calendar dialog and actions must fit ${width}px: ${JSON.stringify(modal)}`);
    assert.ok(modal.scrollWidth <= modal.clientWidth + 1, `Calendar choices must not clip at ${width}px: ${JSON.stringify(modal)}`);
    assert.ok(modal.titleExposed && modal.closeExposed, `Sticky page navigation must not cover the popup title or Close at ${width}px: ${JSON.stringify(modal)}`);
    if (process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) {
      const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, `activity-availability-populated-${width}.png`), Buffer.from(shot.data, "base64"));
    }
  }
  await closePlanning(evaluate);
  assert.equal(await evaluate('window.__qaCalendar.requests.length'), 0, "reviewing availability does not write a declaration");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("OOO and partial rows retain saved work, expose restoration and stay usable in the full desktop table", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getSurfaceFixture(), "/?qaLateMonthToday", t,
    'document.querySelector("h1")?.textContent === "Home"');
  await evaluate('window.__qa.renderSurface("activity");true');
  await waitFor(evaluate, '!document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled', "confirmed normal table");
  await enterCalls(evaluate, "12");
  await waitFor(evaluate, 'JSON.parse(localStorage.getItem("__qa_rows")||"[]").length===1', "accepted row prototype");
  await evaluate(`(()=>{const p=JSON.parse(localStorage.getItem('__qa_rows'))[0];const values={...p.values,calls:12345,talkTimeMinutes:480,policyQuotes:32,soldPolicies:8,soldAllstateItems:12,soldNonAllstateItems:3,soldAllstatePremium:123457.25,soldNonAllstatePremium:987654.49,totalHouseholdsSold:4,bundledHouseholds:2,financialServicesReferrals:1};localStorage.setItem('__qa_rows',JSON.stringify(['2026-10-27','2026-10-29','2026-10-30'].map(date=>({...p,id:'qa-row-'+date,date,values,householdDetail:'Saved household detail survives OOO',detailCompletion:{soldAllstatePremiumProvided:true,soldNonAllstatePremiumProvided:true,householdDetailProvided:true}}))));return true;})()`);
  await cdp("Page.reload", {ignoreCache:true});
  await waitFor(evaluate, 'document.querySelector("h1")?.textContent==="Home"', "populated reload");
  await evaluate('window.__qa.renderSurface("activity");true');
  await waitFor(evaluate, adminValue("2026-10-29")+'==="12345"', "populated prior date");
  const saved = await evaluate('localStorage.getItem("__qa_rows")');
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-29"]);
  assert.match(await evaluate('document.querySelector(".activity-planning-dialog").textContent'), /Saved Activity stays in totals\. Editing will be locked\./);
  await submitPlanning(evaluate, "Cancel");
  assert.equal(await evaluate('window.__qaCalendar.requests.length'), 0, "Cancel does not mark the saved date OOO");
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-29"]);
  await submitPlanning(evaluate, "Mark OOO");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "OOO acknowledged");
  await closePlanning(evaluate);
  await waitFor(evaluate, 'document.querySelector(\'tr[data-activity-date="2026-10-29"]\')?.classList.contains("activity-month-row--ooo")', "explicit OOO row");
  assert.equal(await evaluate('[...document.querySelectorAll(\'tr[data-activity-date="2026-10-29"] input\')].every(x=>x.disabled)'), true);
  assert.equal(await evaluate('document.querySelector(\'tr[data-activity-date="2026-10-29"] .activity-availability-badge\').textContent'), "OOO");
  assert.equal(await evaluate(adminValue("2026-10-29", "SAI premium")), "123457.25");
  assert.equal(await evaluate('localStorage.getItem("__qa_rows")'), saved, "OOO preserves values, details and saved history");
  assert.equal(await evaluate('document.querySelector(".activity-month-summary strong").textContent'), "37,035", "Saved OOO work remains in actuals");
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-30"]);
  await setPlanningHours(evaluate, "2");
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "two-hour declaration acknowledged");
  await closePlanning(evaluate);
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today .activity-availability-badge").textContent'), "2h");
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").disabled'), false);
  await evaluate('document.querySelector(\'tr[data-activity-date="2026-10-28"] input[aria-label^=Calls]\').focus();true');
  await cdp("Input.dispatchKeyEvent", {type:"rawKeyDown",key:"ArrowDown",code:"ArrowDown",windowsVirtualKeyCode:40});
  await cdp("Input.dispatchKeyEvent", {type:"keyUp",key:"ArrowDown",code:"ArrowDown",windowsVirtualKeyCode:40});
  assert.equal(await evaluate('document.activeElement?.closest("tr")?.dataset.activityDate'), "2026-10-30", "Arrow navigation skips locked OOO metrics");
  const geometry=[];
  for(const width of [1440,1280]){
    await cdp("Emulation.setDeviceMetricsOverride", {width,height:950,deviceScaleFactor:1,mobile:false});
    await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").focus();document.activeElement.scrollIntoView({block:"center"});window.scrollTo(0,0);true');
    const layout=await evaluate(`(()=>{const pane=document.querySelector('.activity-month-table-wrap'),table=pane.querySelector('table');return {width:innerWidth,page:document.documentElement.scrollWidth,pane:pane.clientWidth,table:table.getBoundingClientRect().width,rows:[...table.querySelectorAll('tbody tr')].map(x=>({date:x.dataset.activityDate,height:x.getBoundingClientRect().height,ooo:x.classList.contains('activity-month-row--ooo'),disabled:[...x.querySelectorAll('input')].every(i=>i.disabled)})),oooBackground:getComputedStyle(table.querySelector('.activity-month-row--ooo td')).backgroundColor,todayBackground:getComputedStyle(table.querySelector('.activity-month-row--today td')).backgroundColor,inputs:[...table.querySelectorAll('input')].filter(x=>x.value).map(x=>({value:x.value,width:x.clientWidth,scroll:x.scrollWidth}))};})()`);
    assert.ok(layout.page<=width&&Math.abs(layout.pane-layout.table)<=1,JSON.stringify(layout));
    assert.notEqual(layout.oooBackground,layout.todayBackground,"OOO is distinct from today's highlight");
    assert.ok(layout.inputs.every(x=>x.scroll<=x.width+1),JSON.stringify(layout.inputs));
    geometry.push(layout);
    if(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR){mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR,{recursive:true});const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR,`activity-populated-ooo-partial-${width}.png`),Buffer.from(shot.data,"base64"));}
  }
  if(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR)writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR,"activity-ooo-partial-geometry.json"),JSON.stringify(geometry,null,2));
  await evaluate('document.querySelector(\'tr[data-activity-date="2026-10-29"] .activity-household-detail-button\').click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-detail-modal textarea"))', "saved OOO details readable");
  assert.equal(await evaluate('document.querySelector(".activity-detail-modal textarea").value'), "Saved household detail survives OOO");
  assert.equal(await evaluate('document.querySelector(".activity-detail-modal textarea").disabled'), true);
  await evaluate('document.querySelector(".activity-detail-modal__heading button").click();true');
  await waitFor(evaluate, '!document.querySelector(".activity-detail-modal")', "saved household detail closes");
  await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
  const restore='tr[data-activity-date="2026-10-29"] button[aria-label^="Change availability"]';
  await evaluate(`document.querySelector(${JSON.stringify(restore)}).focus();true`);
  assert.equal(await evaluate(`document.activeElement===document.querySelector(${JSON.stringify(restore)})`), true);
  await cdp("Input.dispatchKeyEvent", {type:"keyDown",key:"Enter",code:"Enter",windowsVirtualKeyCode:13,text:"\r",unmodifiedText:"\r"});
  await cdp("Input.dispatchKeyEvent", {type:"keyUp",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-dialog"))', "keyboard restoration entry");
  assert.equal(await evaluate('document.querySelector(\'.activity-planning-dialog input[value="2026-10-29"]\').checked'), true);
  await clickDialog(evaluate, "Restore full day");
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "restoration acknowledged");
  await clickDialog(evaluate, "Close");
  await waitFor(evaluate, '!document.querySelector(".activity-planning-dialog")', "restoration closes");
  assert.equal(await evaluate('document.querySelector(\'tr[data-activity-date="2026-10-29"] input\').disabled'), false);
  assert.equal(await evaluate('document.querySelector(\'tr[data-activity-date="2026-10-29"] .activity-availability-badge\')'), null);
  assert.equal(await evaluate('localStorage.getItem("__qa_rows")'), saved);
  assert.equal(await evaluate('window.__qa.saves.length'), 0, "Availability changes never rewrite Activity");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("OOO selection protects invalid and unconfirmed drafts without blocking a different clean date", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaLateMonthToday", t);
  await waitFor(evaluate, '!document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled', "confirmed current day");
  await enterCalls(evaluate, "-1");
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-30"]);
  assert.match(await evaluate('document.querySelector(".activity-planning-dialog").textContent'), /Resolve pending Activity for the selected dates/);
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog .august-button--primary").disabled'), true);
  assert.equal(await evaluate('window.__qaCalendar.requests.length'), 0);
  await submitPlanning(evaluate, "Cancel");
  assert.equal(await evaluate(adminValue("2026-10-30")), "-1", "Calendar review does not discard invalid Activity");
  await evaluate('window.__qa.saveMode="failure";true');
  await enterCalls(evaluate, "19");
  await waitFor(evaluate, 'window.__qa.saves.length===1', "failed save remains pending");
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-30"]);
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog .august-button--primary").disabled'), true);
  await submitPlanning(evaluate, "Cancel");
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-29"]);
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog .august-button--primary").disabled'), false, "A different clean date is not blocked by the current draft");
  await submitPlanning(evaluate, "Mark OOO");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "clean selected date saved");
  await closePlanning(evaluate);
  assert.equal(await evaluate(adminValue("2026-10-30")), "19");
  assert.equal(await evaluate('window.__qaCalendar.requests.length'), 1);
  assert.equal(await evaluate('window.__qaCalendar.requests[0].entries[0].dateKey'), "2026-10-29");
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("__qa_rows")||"[]").length'), 0, "Failed Activity is not fabricated as saved by the calendar action");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("availability popup validates two-hour days, cancel, future planning and durable full-day restoration", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await openPlanning(evaluate, "Add OOO");
  assert.equal(await evaluate('document.querySelectorAll(".activity-planning-dates input[type=checkbox]").length'), 31);
  assert.equal(await evaluate(`document.querySelector('.activity-planning-dialog input[value="2026-10-21"]').disabled`), true, "unselected holiday is outside capacity");
  await choosePlanningDates(evaluate, ["2026-10-20", "2026-10-22"]);
  await setPlanningHours(evaluate, "");
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog .august-button--primary").disabled'), true, "blank is not OOO");
  await setPlanningHours(evaluate, "2.001");
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog .august-button--primary").disabled'), true);
  await setPlanningHours(evaluate, "2");
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-success")?.textContent === "Availability saved."', "two-hour dates confirmed");
  assert.deepEqual(await evaluate('Object.values(window.__qaCalendar.availability).map(x=>({date:x.dateKey,hours:x.workingHours,standard:x.standardHours,version:x.version}))'),
    [{date:"2026-10-20",hours:2,standard:8,version:1},{date:"2026-10-22",hours:2,standard:8,version:1}]);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  await closePlanning(evaluate);
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-20"]);
  await evaluate('document.querySelector(\'.activity-planning-dialog input[type=radio][value="half"]\').click();true');
  assert.match(await evaluate('document.querySelector(".activity-planning-review").textContent'), /2.*4 hours/);
  await submitPlanning(evaluate, "Cancel");
  await waitFor(evaluate, '!document.querySelector(".activity-planning-dialog")', "cancel closes unsaved declaration");
  assert.equal(await evaluate('Object.values(window.__qaCalendar.availability)[0].workingHours'), 2);
  const boot = await evaluate('window.__qaCalendar.bootId');
  await cdp("Page.reload", { ignoreCache: true });
  await waitFor(evaluate, `Boolean(window.__qaCalendar?.bootId) && window.__qaCalendar.bootId !== ${JSON.stringify(boot)} && document.readyState === "complete" && Boolean(document.querySelector('.activity-actions-trigger'))`, "availability reload");
  await openPlanning(evaluate, "Add OOO");
  assert.match(await evaluate(`document.querySelector('.activity-planning-dialog input[value="2026-10-20"]').closest('label').textContent`), /2 working hours/);
  await choosePlanningDates(evaluate, ["2026-10-20"]);
  await clickDialog(evaluate, "Restore full day");
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'Object.values(window.__qaCalendar.availability).find(x=>x.dateKey==="2026-10-20")?.version === 2', "explicit full-day restoration");
  assert.equal(await evaluate('Object.values(window.__qaCalendar.availability).find(x=>x.dateKey==="2026-10-20").workingHours'), 8);
  await closePlanning(evaluate);
  assert.ok(await evaluate(`document.querySelector('tr[data-activity-date="2026-10-22"] input').disabled`), "future Activity remains disabled");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("full-day restoration remains retryable after a lost response and authoritative refresh", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-20"]);
  await setPlanningHours(evaluate, "2");
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "initial partial date saved");
  await closePlanning(evaluate);
  await openPlanning(evaluate, "Add OOO");
  await choosePlanningDates(evaluate, ["2026-10-20"]);
  await clickDialog(evaluate, "Restore full day");
  await evaluate('window.__qaCalendar.writeMode="lost";true');
  await submitPlanning(evaluate, "Save availability");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-error")?.textContent.includes("unconfirmed")', "lost restoration response");
  await evaluate('window.dispatchEvent(new Event("focus"));true');
  await waitFor(evaluate, 'document.querySelector(".activity-planning-dialog input[value=\\"2026-10-20\\"]")?.closest("label").textContent.includes("8 working hours")', "refresh observes restored hours");
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog .august-button--primary").disabled'), false);
  await evaluate('window.__qaCalendar.writeMode="ready";true');
  await submitPlanning(evaluate, "Retry same request");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "same restoration acknowledged");
  assert.equal(await evaluate('window.__qaCalendar.requests.at(-1).commandId===window.__qaCalendar.requests.at(-2).commandId'), true);
  assert.equal(await evaluate('Object.values(window.__qaCalendar.availability)[0].version'), 2);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("calendar popup reviews a concurrent Added date without closing or losing the remaining choice", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await openPlanning(evaluate, "Add weekend day");
  await choosePlanningDates(evaluate, ["2026-10-24", "2026-10-25"]);
  await evaluate('window.__qaCalendar.writeMode="conflict-added";true');
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-error")?.textContent.includes("Nothing in this batch was saved")', "concurrent addition conflict");
  const state = await evaluate(`(()=>{const a=document.querySelector('.activity-planning-dialog input[value="2026-10-24"]');
    const b=document.querySelector('.activity-planning-dialog input[value="2026-10-25"]');return {a:a.checked,disabled:a.disabled,label:a.closest('label').textContent,b:b.checked};})()`);
  assert.deepEqual({a:state.a,disabled:state.disabled,b:state.b}, {a:true,disabled:false,b:true});
  assert.match(state.label, /Added/);
  await evaluate(`document.querySelector('.activity-planning-dialog input[value="2026-10-24"]').click();window.__qaCalendar.writeMode="ready";true`);
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "remaining checked date confirmed");
  assert.deepEqual(await evaluate('window.__qaCalendar.requests[1].entries.map(x=>x.dateKey)'), ["2026-10-25"]);
  assert.ok(await evaluate('Object.values(window.__qaCalendar.selections).every(x=>x.version===1)'));
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("calendar popup retains a removed holiday for explicit conflict review", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await openPlanning(evaluate, "Add weekend day");
  await choosePlanningDates(evaluate, ["2026-10-21", "2026-10-31"]);
  await evaluate('window.__qaCalendar.writeMode="conflict-holiday-removed";true');
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-error")?.textContent.includes("Nothing in this batch was saved")', "holiday removal conflict");
  const removed = await evaluate(`(()=>{const input=document.querySelector('.activity-planning-dialog input[value="2026-10-21"]');
    return {checked:input.checked,disabled:input.disabled,label:input.closest('label').textContent};})()`);
  assert.equal(removed.checked, true); assert.equal(removed.disabled, false);
  assert.match(removed.label, /No longer a non-working date/);
  assert.equal(await evaluate('document.querySelector(".activity-planning-dialog .august-button--primary").disabled'), true, "invalid retained date blocks save until reviewed");
  await evaluate(`document.querySelector('.activity-planning-dialog input[value="2026-10-21"]').click();window.__qaCalendar.writeMode="ready";true`);
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "remaining valid future weekend saved");
  assert.deepEqual(await evaluate('window.__qaCalendar.requests[1].entries.map(x=>x.dateKey)'), ["2026-10-31"]);
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("availability popup yields to dirty Activity departure review and restores choices on Stay", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { evaluate } = await launch(await getFixture(), "/", t);
  await waitFor(evaluate, 'document.activeElement?.matches(".activity-month-row--today input[aria-label^=Calls]")', "settled current day");
  await evaluate('window.__qa.saveMode="failure";true');
  await enterCalls(evaluate, "19");
  await openPlanning(evaluate, "Add OOO");
  const date = await evaluate('document.querySelector(".activity-planning-dialog input[type=checkbox]:not(:disabled)").value');
  await choosePlanningDates(evaluate, [date]);
  await setPlanningHours(evaluate, "2");
  await evaluate('history.back();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("#activity-leave-title"))', "Activity departure review takes priority");
  assert.equal(await evaluate('document.querySelectorAll("[role=dialog]").length'), 1);
  await clickDialog(evaluate, "Stay on Activity");
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-dialog"))', "availability choices return after Stay");
  assert.deepEqual(await evaluate('({dates:[...document.querySelectorAll(".activity-planning-dialog input[type=checkbox]:checked")].map(x=>x.value),hours:document.querySelector(".activity-planning-dialog input[type=number]").value})'), {dates:[date],hours:"2"});
  assert.ok(await evaluate('document.activeElement?.closest(".activity-planning-dialog") !== null'));
  await submitPlanning(evaluate, "Cancel");
  await waitFor(evaluate, '!document.querySelector(".activity-planning-dialog")', "unsaved availability cancelled");
  assert.equal(await evaluate('window.__qaCalendar.requests.length'), 0);
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'), "19");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("calendar popup conflict keeps the reviewed batch, prevents pending duplicates and traps focus", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getFixture(), "/?qaHolidayToday=1", t,
    'document.activeElement?.getAttribute("aria-label") === "Activity actions"');
  await openPlanning(evaluate, "Add weekend day");
  await choosePlanningDates(evaluate, ["2026-10-21", "2026-10-31"]);
  await evaluate('window.__qaCalendar.writeMode="conflict";true');
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'document.querySelector(".activity-planning-error")?.textContent.includes("Nothing in this batch was saved")', "definitive batch conflict");
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".activity-planning-dialog input:checked")].map(x=>x.value)'), ["2026-10-21", "2026-10-31"]);
  assert.equal(await evaluate('Object.keys(window.__qaCalendar.selections).length'), 0);
  await evaluate('window.__qaCalendar.writeMode="hold";true');
  await submitPlanning(evaluate, "Add to calendar");
  await waitFor(evaluate, 'typeof window.__qaCalendar.releaseWrite === "function"', "held batch");
  assert.ok(await evaluate('[...document.querySelectorAll(".activity-planning-dialog button")].every(x=>x.disabled)'), "pending duplicate and close controls disabled");
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  assert.ok(await evaluate('Boolean(document.querySelector(".activity-planning-dialog"))'));
  assert.equal(await evaluate('window.__qaCalendar.requests.length'), 2);
  await evaluate('window.__qaCalendar.releaseWrite();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".activity-planning-success"))', "whole batch confirmed");
  assert.equal(await evaluate('Object.keys(window.__qaCalendar.selections).length'), 2);
  assert.equal(await evaluate('window.__qaCalendar.requests[0].commandId === window.__qaCalendar.requests[1].commandId'), false, "definitive conflict begins reviewed new request");
  await evaluate('document.querySelector(".activity-planning-dialog button[aria-label=\\"Close calendar planning\\"]").focus();true');
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, modifiers: 8 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, modifiers: 8 });
  assert.ok(await evaluate('document.activeElement?.closest(".activity-planning-dialog") !== null'));
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await waitFor(evaluate, '!document.querySelector(".activity-planning-dialog") && document.activeElement?.getAttribute("aria-label") === "Activity actions"', "Escape closes and returns focus");
  assert.equal(await evaluate('window.__qa.saves.length'), 0);
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

const entry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { ActivityAccessPanel } from "./src/august-mvp-shell/activity/activity-access-panel";
import { SurfaceNavigation } from "./src/august-mvp-shell/shell-navigation";
const fixtureQuery = new URLSearchParams(location.search);
fixtureQuery.set("focus", "today");
history.replaceState({page:"home"}, "", "/home");
history.pushState({page:"activity"}, "", "/activity?" + fixtureQuery.toString());
window.__qa = {routerPaths:[], saves:[], saveMode:"success", repId:"qa-rep"};
window.__qa.setRep = (repId) => { window.__qa.repId = repId; window.dispatchEvent(new Event("qa-rep-change")); };
window.addEventListener("popstate", () => window.__qa.routerPaths.push(location.pathname));
const activityRoot = createRoot(document.getElementById("root"));
window.__qa.unmountActivity = () => activityRoot.unmount();
window.__qa.rerender = () => activityRoot.render(React.createElement(React.Fragment, null,
  React.createElement(SurfaceNavigation,{activeId:"activity"}), React.createElement(ActivityAccessPanel)));
window.__qa.rerender();
`;

const surfaceEntry = String.raw`
import React from "react";
import { createRoot } from "react-dom/client";
import { AugustMvpSurfacePage } from "./src/august-mvp-shell/app-frame";
import { PrivatePlanningSessionProvider } from "./src/august-mvp-shell/goals/private-planning-session-state";
import { PerformanceDraftProvider } from "./src/auth/performance-drafts";
window.__qa = {routerPaths:[],saves:[],saveMode:"success"};
const root = createRoot(document.getElementById("root"));
window.__qa.renderSurface = (surfaceId) => root.render(React.createElement(PerformanceDraftProvider,null,
  React.createElement(PrivatePlanningSessionProvider,null,
    React.createElement(AugustMvpSurfacePage,{surfaceId}))));
window.__qa.renderSurface("home");
`;

test("Rep Home opens its connected Activity editor without leaving Home", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getSurfaceFixture(), "/", t,
    'document.querySelector("h1")?.textContent === "Make today count, Synthetic."');
  await evaluate('document.querySelector(".home-v2-hero__action button").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector(".home-v2-popup:not([hidden]) .activity-engine"))',
    "Home Activity popup");
  await waitFor(evaluate, 'Boolean(document.querySelector(".home-v2-popup .activity-calendar-dialog"))',
    "today's Activity editor");
  assert.equal(await evaluate('location.pathname'), "/");
  assert.equal(await evaluate('document.querySelector(".home-v2-popup .activity-calendar-dialog__footer button")?.textContent'), "Save Activity");
  assert.equal(await evaluate('document.querySelector(".home-v2-popup .activity-calendar-dialog__footer button")?.disabled'), true);
  for (const { width, mobile } of [{ width: 1440, mobile: false }, { width: 390, mobile: true }]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile });
    const size = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,popup:document.querySelector(".home-v2-popup__panel").getBoundingClientRect().width})');
    assert.ok(size.page <= size.viewport && size.popup <= size.viewport,
      `Home Activity popup overflows at ${width}: ${JSON.stringify(size)}`);
    if (process.env.ZPE_ACTIVITY_SCREENSHOT_DIR) {
      mkdirSync(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, { recursive: true });
      const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      writeFileSync(path.join(process.env.ZPE_ACTIVITY_SCREENSHOT_DIR, `home-activity-popup-${width}.png`), Buffer.from(shot.data, "base64"));
    }
  }
  await cdp("Emulation.clearDeviceMetricsOverride");
  await evaluate(`(() => { const input=document.querySelector('.home-v2-popup .activity-calendar-dialog__field input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'10');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'document.querySelector(".home-v2-popup .activity-calendar-dialog__footer button")?.disabled === false',
    "Home quick entry can save an edited day");
  await evaluate('document.querySelector(".home-v2-popup .activity-calendar-dialog__footer button").click();true');
  await waitFor(evaluate, 'document.querySelector(".home-v2-popup .activity-calendar-dialog__footer [role=status]")?.textContent === "Saved"',
    "Home quick entry confirmed save");
  // The synthetic repository stores rows in a mutable array. Production's
  // provider publishes its own state update after a confirmed write.
  await evaluate('window.__qa.repositoryVersion=(window.__qa.repositoryVersion||0)+1;window.dispatchEvent(new Event("qa-own-repository"));true');
  await evaluate('document.querySelector(".home-v2-popup .activity-calendar-dialog .activity-detail-modal__heading button").click();true');
  assert.equal(await evaluate('document.querySelector(".home-v2-popup").hidden'), true);
  await waitFor(evaluate, 'document.querySelector(".home-v2-goal strong")?.textContent.includes("10")',
    "Home Pyramid reads the newly saved Activity");
  await waitFor(evaluate, 'document.activeElement === document.querySelector(".home-v2-hero__action button")',
    "Home Activity focus return");
  await evaluate('document.querySelector(".home-v2-hero__action button").click();true');
  assert.equal(await evaluate('Boolean(document.querySelector(".home-v2-popup .activity-calendar-dialog"))'), true);
  await evaluate(`(() => { const input=document.querySelector('.home-v2-popup .activity-calendar-dialog__field input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'11');
    input.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await waitFor(evaluate, 'document.querySelector(".home-v2-popup .activity-calendar-dialog__footer [role=status]")?.textContent === "Pending save"',
    "Home quick entry keeps an unsaved draft");
  await evaluate('document.querySelector(".home-v2-popup .activity-calendar-dialog .activity-detail-modal__heading button").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("#activity-leave-title"))',
    "Home quick entry confirms departure with unsaved work");
  await clickDialog(evaluate, "Stay on Activity");
  await waitFor(evaluate, 'document.querySelector(".home-v2-popup .activity-calendar-dialog__field input")?.value === "11"',
    "Home quick entry restores the draft after staying");
  await evaluate('document.querySelector(".home-v2-popup .activity-calendar-dialog .activity-detail-modal__heading button").click();true');
  await waitFor(evaluate, 'Boolean(document.querySelector("#activity-leave-title"))',
    "second Home quick entry departure review");
  await clickDialog(evaluate, "Discard and leave");
  await waitFor(evaluate, 'document.querySelector(".home-v2-popup")?.hidden === true',
    "discarded Home quick entry closes");
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

test("Rep Home renders a scoped active competition with accepted standings", browserTestOptions, async (t) => {
  if (!browserPath || typeof WebSocket === "undefined") return t.skip("Requires local Edge/Chrome and Node WebSocket support.");
  const { cdp, evaluate } = await launch(await getSurfaceFixture(), "/?qaActiveContest=1", t,
    'document.querySelector("h1")?.textContent === "Make today count, Synthetic."');
  await waitFor(evaluate, 'document.querySelector(".home-v2-card--contest h2")?.textContent === "Stack days. Climb together."',
    "active competition on Home");
  assert.equal(await evaluate('document.querySelector(".home-v2-card--contest .home-v2-kicker")?.textContent'), "Current competition");
  assert.equal(await evaluate('document.querySelector(".home-v2-contest-score")?.textContent.includes("#2")'), true);
  assert.equal(await evaluate('document.querySelectorAll(".home-v2-card--contest ol li").length'), 2);
  assert.equal(await evaluate('document.querySelector(".home-v2-card--contest a")?.getAttribute("href")'), "/leaderboard");
  for (const width of [1440, 390]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height: width === 390 ? 844 : 1100,
      deviceScaleFactor: 1, mobile: width === 390 });
    const size = await evaluate('({page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth})');
    assert.ok(size.page <= size.viewport, `Home competition overflows at ${width}: ${JSON.stringify(size)}`);
    if (process.env.ZPE_HOME_SCREENSHOT_DIR) {
      mkdirSync(process.env.ZPE_HOME_SCREENSHOT_DIR, { recursive: true });
      const shot = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
      writeFileSync(path.join(process.env.ZPE_HOME_SCREENSHOT_DIR, `rep-connected-active-${width}.png`),
        Buffer.from(shot.data, "base64"));
    }
  }
  assert.deepEqual(await evaluate('window.__qaRuntimeErrors'), []);
});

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
let clonedAdminKey,clonedAdminState;
export function useAuthSession(){
  React.useSyncExternalStore(notify=>{window.addEventListener("qa-rep-change",notify);return ()=>window.removeEventListener("qa-rep-change",notify)},
    ()=>[window.__qa?.repId,window.__qa?.userId,window.__qa?.adminPersonal,window.__qa?.authGeneration].join(":"));
  const qa=window.__qa;
  if(qa?.adminMode){adminState.context.user.id=qa.userId||"admin-one";adminState.context.repParticipation=qa.adminPersonal;
    adminState.context.personalRep=qa.adminPersonal?{scope:"OWN_REP",rep:{id:"rep-one",displayName:"Rep One"},capabilities:["VIEW_OWN_ACTIVITY","EDIT_OWN_RECENT_ACTIVITY"]}:undefined;
    if(qa.authGeneration!==undefined){const key=[qa.repId,qa.userId,qa.adminPersonal,qa.authGeneration].join(':');
      if(clonedAdminKey!==key){clonedAdminKey=key;clonedAdminState=structuredClone(adminState);}return {state:clonedAdminState};}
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
qa.refreshIdentity=()=>{qa.authGeneration=(qa.authGeneration||0)+1;window.dispatchEvent(new Event('qa-rep-change'));};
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
    if(qa.readMode==="failed") return json({ok:false,detail:"Synthetic transient read failure"},503);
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
  const calendar=window.__qaCalendar={bootId:crypto.randomUUID(),requests:[],competitionReads:[],selections:JSON.parse(sessionStorage.getItem(storeKey)||'{}'),
    availability:JSON.parse(sessionStorage.getItem(availabilityKey)||'{}'),
    holidays:new URLSearchParams(location.search).has('qaHolidayToday')?[{dateKey:today(),name:'Synthetic agency holiday'}]:[],
    readMode:new URLSearchParams(location.search).has('qaHoldInitialCalendar')?'hold':'ready',writeMode:'ready',receipts:{}};
  let otherFetch=window.fetch.bind(window);
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
  const fetchCalendar=async(input,init={})=>{
    const url=new URL(String(input),location.href);
    if(url.pathname==='/api/competitions/leaderboard'){
      if((init.method||'GET')!=='GET'||url.searchParams.get('view')!=='current'||url.searchParams.getAll('view').length!==1||[...url.searchParams.keys()].some(key=>key!=='view'))
        return json({ok:false,reason:'INVALID',message:'Only the explicit Current leaderboard read is used in this Activity fixture'},400);
      const qa=window.__qa||{},repId=qa.repId||'qa-rep';
      const agencyId=qa.adminMode?'agency-one':'qa-agency',userId=qa.adminMode?(qa.userId||'admin-one'):'qa-user';
      calendar.competitionReads.push({view:'current',repId});
      let current=null;
      if(location.search.includes('qaActiveContest=1')){
        const day=today(),name='Stack days. Climb together.';
        const summary={id:'qa-active',name,startDate:day,endDate:day,state:'ACTIVE',version:2,definitionVersion:1,
          cutoffAt:new Date(Date.parse(day+'T00:00:00Z')+2*86400000).toISOString(),hasResult:false};
        const definition={name,startDate:day,endDate:day,participantRepIds:[repId,'qa-rival'],
          metrics:[{id:'calls',kind:'STANDARD',metricId:'CALLS',name:'Calls',definition:'',mode:'UNIT',
            points:'1',multiplier:'1',factor:'1',enabled:true,showOnBoard:true}],pyramidBonusEnabled:false};
        const standing=(id,displayName,rank,points)=>({repId:id,displayName,rank,
          total:{numerator:String(points),denominator:'1'},metricTotals:{calls:points}});
        current={summary,definition,board:{status:'COMPUTABLE',hasAcceptedInputs:true,
          asOf:new Date().toISOString(),issues:[],rows:[standing('qa-rival','Rival Rep',1,920),standing(repId,'Synthetic Rep',2,860)]},
          breakdown:null,goals:[],result:null,excludedParticipantRepIds:[],
          participants:[{repId,displayName:'Synthetic Rep'},{repId:'qa-rival',displayName:'Rival Rep'}]};
      }
      return json({ok:true,snapshot:{agencyId,userId,ownRepId:qa.adminMode&&!qa.adminPersonal?null:repId,isAdmin:!!qa.adminMode,today:today(),eligibleReps:[],view:'current',window:null,current,results:[],pending:[]}});
    }
    if(url.pathname==='/api/competitions'||url.pathname==='/api/competitions/activity'){
      const qa=window.__qa||{},monthKey=url.searchParams.get('monthKey'),repId=url.searchParams.get('repId')||qa.repId||'qa-rep';
      const agencyId=qa.adminMode?'agency-one':'qa-agency',userId=qa.adminMode?(qa.userId||'admin-one'):'qa-user';
      if(init.method&&init.method!=='GET')return json({ok:false,reason:'INVALID',message:'No competition mutation is used in this Activity fixture'},400);
      calendar.competitionReads.push({monthKey,repId});
      return json({ok:true,snapshot:url.pathname.endsWith('/activity')?{agencyId,userId,repId,monthKey,today:today(),firstEditableDay:today(),isAdmin:!!qa.adminMode,contests:[],rows:[]}:
        {agencyId,userId,ownRepId:qa.adminMode&&!qa.adminPersonal?null:repId,isAdmin:!!qa.adminMode,today:today(),eligibleReps:[],contests:[],selected:null}});
    }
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
  const styles = ["src/app/globals.css", "src/august-mvp-shell/stats/report-stats.css", "src/competition/activity-counts.css"];
  writeFileSync(path.join(outDir, "style.css"), styles.map(file => readFileSync(path.join(appDir, file), "utf8")).join("\n"));
  const weekendClock = 'if(new URLSearchParams(location.search).has("qaWeekendToday")){const NativeDate=Date;const fixed=Date.parse("2026-10-24T17:00:00Z");window.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}}}';
  const holidayClock = 'if(new URLSearchParams(location.search).has("qaHolidayToday")){const NativeDate=Date;const fixed=Date.parse("2026-10-21T17:00:00Z");window.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}}}';
  const lateMonthClock = 'if(new URLSearchParams(location.search).has("qaLateMonthToday")){const NativeDate=Date;const fixed=Date.parse("2026-10-30T17:00:00Z");window.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}}}';
  const midMonthClock = 'if(new URLSearchParams(location.search).has("qaMidMonthToday")){const NativeDate=Date;const fixed=Date.parse("2026-10-14T17:00:00Z");window.Date=class extends NativeDate{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return fixed;}}}';
  const heldTodayNavigation = String.raw`if(new URLSearchParams(location.search).has("qaHoldTodayNavigation")){
    const original=window.requestAnimationFrame.bind(window);let holding=true;window.__qaHeldTodayNavigation=[];
    window.requestAnimationFrame=callback=>{if(holding&&(callback.name==="activityNavigationFrame"||String(callback).includes("getTodayEntryFocusKind"))){window.__qaHeldTodayNavigation.push(callback);return -window.__qaHeldTodayNavigation.length;}return original(callback);};
    window.__qaReleaseTodayNavigation=()=>{holding=false;window.__qaHeldTodayNavigation.splice(0).forEach(callback=>callback(performance.now()));};
  }`;
  writeFileSync(path.join(outDir, "index.html"), '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"></head><body style="margin:0"><div id="root"></div><script>window.__qaRuntimeErrors=[];window.addEventListener("error",event=>window.__qaRuntimeErrors.push(event.message));window.addEventListener("unhandledrejection",event=>window.__qaRuntimeErrors.push(String(event.reason)));</script><script>' + weekendClock + holidayClock + lateMonthClock + midMonthClock + heldTodayNavigation + calendarBoundary + '</script><script src="/bundle.js"></script></body></html>');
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

async function activityJumpSample(evaluate) {
  return evaluate(`(() => {
    const wrap=document.querySelector('.activity-month-table-wrap');
    const cell=document.querySelector('.activity-month-row--today input[aria-label^="Calls"]');
    const rect=element=>{const r=element?.getBoundingClientRect();return r?{top:r.top,left:r.left,height:r.height,width:r.width}:null;};
    return {scrollY,scrollX,tableScrollLeft:wrap?.scrollLeft,tableScrollTop:wrap?.scrollTop,table:rect(wrap),cell:rect(cell),
      focused:document.activeElement?.id||document.activeElement?.tagName,disabled:cell?.disabled,readOnly:cell?.readOnly,
      rowCount:document.querySelectorAll('tr[data-activity-date]').length};
  })()`);
}

function saveActivityJumpEvidence(name, record) {
  const directory=process.env.ZPE_ACTIVITY_JUMP_EVIDENCE;
  if(!directory)return;
  mkdirSync(directory,{recursive:true});
  writeFileSync(path.join(directory,name+'.json'),JSON.stringify(record,null,2)+'\n');
}

test("Activity refocus keeps the current cell and viewport steady through calendar verification", browserTestOptions, async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local Edge/Chrome and Node WebSocket support.');
  const {cdp,evaluate}=await launch(await getFixture(),'/?qaMidMonthToday',t);
  await cdp('Emulation.setDeviceMetricsOverride',{width:1024,height:900,deviceScaleFactor:1,mobile:false});
  await waitFor(evaluate,'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false','verified Activity cell');
  await evaluate(`(()=>{const input=document.querySelector('.activity-month-row--today input[aria-label^="Calls"]');input.focus({preventScroll:true});window.scrollTo(0,180);document.querySelector('.activity-month-table-wrap').scrollLeft=70;return true;})()`);
  await sleep(100);
  const before=await activityJumpSample(evaluate);
  await evaluate(`window.__qaCalendar.readMode='hold';window.dispatchEvent(new Event('focus'));true`);
  await waitFor(evaluate,'typeof window.__qaCalendar.releaseRead==="function"','held calendar recheck');
  await sleep(100);
  const checking=await activityJumpSample(evaluate);
  await evaluate('window.__qaCalendar.readMode="ready";window.__qaCalendar.releaseRead();true');
  await waitFor(evaluate,'(()=>{const x=document.querySelector(".activity-month-row--today input[aria-label^=Calls]");return x&&!x.disabled&&!x.readOnly;})()','calendar recheck completed');
  await sleep(100);
  const after=await activityJumpSample(evaluate);
  saveActivityJumpEvidence('refocus',{before,checking,after});
  assert.equal(checking.focused,before.focused,'passive verification must not transfer focus to a row button');
  assert.equal(checking.readOnly,true,'cached presentation never grants editing while calendar verification is pending');
  assert.equal(checking.rowCount,before.rowCount,'passive rechecks must not reveal extra calendar rows');
  assert.ok(Math.abs(checking.scrollY-before.scrollY)<=1,`refocus scrolled page: ${JSON.stringify({before,checking,after})}`);
  assert.ok(Math.abs(checking.table.top-before.table.top)<=1,'transient verification must not shift the table');
  assert.equal(after.focused,before.focused);
  assert.ok(Math.abs(after.scrollY-before.scrollY)<=1);
  assert.equal(after.tableScrollLeft,before.tableScrollLeft);
  assert.equal(after.tableScrollTop,before.tableScrollTop);
});

test("Admin Activity autosave does not insert a success message above the editing grid",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local Edge/Chrome and Node WebSocket support.');
  const {cdp,evaluate}=await launchAdmin(t,'/?qaAdminPersonal');
  await cdp('Emulation.setDeviceMetricsOverride',{width:1180,height:900,deviceScaleFactor:1,mobile:false});
  await waitFor(evaluate,'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false','Admin own Activity ready');
  await evaluate(`(()=>{window.__qa.ownSaveMode='hold';const cell=document.querySelector('.activity-month-row--today input[aria-label^="Calls"]');cell.focus({preventScroll:true});const wrap=document.querySelector('.activity-month-table-wrap');wrap.scrollTop=wrap.scrollHeight-wrap.clientHeight;wrap.scrollLeft=50;return true;})()`);
  await setBrowserField(evaluate,'.activity-month-row--today input[aria-label^=Calls]','12');
  await waitFor(evaluate,'typeof window.__qa.releaseOwn==="function"','held Admin own autosave');
  const before=await activityJumpSample(evaluate);
  await evaluate('window.__qa.releaseOwn();true');
  await waitFor(evaluate,'!document.querySelector(".activity-month-row--today").classList.contains("activity-month-row--changed")','Admin own save confirmed');
  await sleep(150);
  const after=await activityJumpSample(evaluate);
  saveActivityJumpEvidence('admin-autosave',{before,after});
  assert.ok(Math.abs(after.table.top-before.table.top)<=1,`confirmed autosave moved the grid: ${JSON.stringify({before,after})}`);
  assert.equal(after.tableScrollTop,before.tableScrollTop);
  assert.equal(after.tableScrollLeft,before.tableScrollLeft);
  assert.equal(after.focused,before.focused);
});

test("same-identity Admin verification keeps the mounted grid and pending values during the fresh row read",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local Edge/Chrome and Node WebSocket support.');
  const {cdp,evaluate}=await launchAdmin(t,'/?qaAdminPersonal');
  await cdp('Emulation.setDeviceMetricsOverride',{width:1024,height:900,deviceScaleFactor:1,mobile:false});
  await waitFor(evaluate,'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false','Admin own Activity ready');
  await evaluate('window.__qa.ownSaveMode="hold";true');
  await setBrowserField(evaluate,'.activity-month-row--today input[aria-label^=Calls]','19');
  await waitFor(evaluate,'typeof window.__qa.releaseOwn==="function"','pending own entry');
  await evaluate(`(()=>{const wrap=document.querySelector('.activity-month-table-wrap');wrap.scrollTop=wrap.scrollHeight-wrap.clientHeight;wrap.scrollLeft=60;document.querySelector('.activity-month-row--today input[aria-label^="Calls"]').focus({preventScroll:true});return true;})()`);
  const before=await activityJumpSample(evaluate);
  const readsBefore=await evaluate('window.__qa.reads');
  await evaluate(`window.__qa.readMode='hold';window.__qa.refreshIdentity();true`);
  await sleep(150);
  const checking=await activityJumpSample(evaluate);
  saveActivityJumpEvidence('admin-identity-refresh',{before,checking});
  assert.ok(checking.table,'same-identity checking must not unmount the Activity table');
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.value'),'19','newest local input survives identity refresh');
  assert.ok(Math.abs(checking.table.top-before.table.top)<=1);
  assert.equal(checking.tableScrollTop,before.tableScrollTop);
  assert.equal(await evaluate('window.__qa.reads'),readsBefore,'passive native reread waits for in-flight autosave rather than invalidating its acknowledgement');
  await evaluate('window.__qa.releaseOwn();true');
  await waitFor(evaluate,'typeof window.__qa.releaseRead==="function"','deferred fresh row read after autosave drains');
  await evaluate('window.__qa.readMode="success";window.__qa.releaseRead();true');
  await waitFor(evaluate,'(()=>{const x=document.querySelector(".activity-month-row--today input[aria-label^=Calls]");return x&&!x.disabled&&!x.readOnly;})()','fresh rows verified');
  const after=await activityJumpSample(evaluate);
  saveActivityJumpEvidence('admin-identity-refresh',{before,checking,after});
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'),'19');
  assert.equal(after.focused,before.focused);
  assert.ok(Math.abs(after.table.top-before.table.top)<=1);
});

test("Activity autosave completion keeps the latest viewport instead of restoring a pending-history scroll",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local Edge/Chrome and Node WebSocket support.');
  const {cdp,evaluate}=await launch(await getFixture(),'/?qaMidMonthToday',t);
  await cdp('Emulation.setDeviceMetricsOverride',{width:1024,height:900,deviceScaleFactor:1,mobile:false});
  await waitFor(evaluate,'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false','verified Activity cell');
  // The real shell has scrollable surrounding content; this fixture supplies
  // only that outside-root runway, without changing the Activity component.
  await evaluate('(()=>{const runway=document.createElement("div");runway.style.height="1200px";runway.setAttribute("aria-hidden","true");document.body.appendChild(runway);window.scrollTo(0,60);window.__qa.saveMode="delay";return true;})()');
  await enterCalls(evaluate,'12');
  await waitFor(evaluate,'window.__qa.saves.length===1&&typeof window.__qa.finishSave==="function"','held autosave');
  await evaluate(`(()=>{const input=document.querySelector('.activity-month-row--today input[aria-label^="Talk Time"]');input.focus({preventScroll:true});window.scrollTo(0,260);document.querySelector('.activity-month-table-wrap').scrollLeft=85;return true;})()`);
  await sleep(100);
  const before=await activityJumpSample(evaluate);
  await evaluate('window.__qa.finishSave();true');
  await waitFor(evaluate,'!document.querySelector(".activity-month-row--today").classList.contains("activity-month-row--changed")','confirmed autosave');
  await sleep(200);
  const after=await activityJumpSample(evaluate);
  saveActivityJumpEvidence('autosave-history',{before,after});
  assert.ok(Math.abs(after.scrollY-before.scrollY)<=1,`autosave restored an old scroll offset: ${JSON.stringify({before,after})}`);
  assert.equal(after.tableScrollLeft,before.tableScrollLeft);
  assert.equal(after.focused,before.focused);
  await waitFor(evaluate,'history.scrollRestoration==="auto"','normal scroll restoration resumes after sentinel cleanup');
  await evaluate('history.back();true');
  await waitFor(evaluate,'location.pathname==="/home"','real Back still navigates once after saved cleanup');
});

test("rapid Admin cell navigation remains editable while earlier autosaves finish and keeps newest values",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local Edge/Chrome and Node WebSocket support.');
  const {cdp,evaluate}=await launchAdmin(t,'/?qaAdminPersonal');
  await cdp('Emulation.setDeviceMetricsOverride',{width:1024,height:900,deviceScaleFactor:1,mobile:false});
  await waitFor(evaluate,'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false','editable own Admin row');
  await evaluate(`window.__qa.ownSaveMode='hold';document.querySelector('.activity-month-row--today input[aria-label^="Calls"]').focus();true`);
  await setBrowserField(evaluate,'.activity-month-row--today input[aria-label^=Calls]','12');
  await waitFor(evaluate,'typeof window.__qa.releaseOwn==="function"','first held save');
  await cdp('Input.dispatchKeyEvent',{type:'rawKeyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
  await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
  await waitFor(evaluate,'document.activeElement?.getAttribute("aria-label")?.startsWith("Talk Time")','Tab reaches talk time during save');
  await cdp('Input.insertText',{text:'7'});
  await cdp('Input.dispatchKeyEvent',{type:'rawKeyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  await waitFor(evaluate,'document.activeElement?.getAttribute("aria-label")?.startsWith("Policy Quotes")','arrow reaches quotes during save');
  await cdp('Input.insertText',{text:'2'});
  await sleep(100);
  const before=await activityJumpSample(evaluate);
  assert.equal(await evaluate('document.activeElement.readOnly||document.activeElement.disabled'),false,'ordinary autosave does not pause cell editing');
  await evaluate('window.__qa.releaseOwn();true');
  await waitFor(evaluate,'window.__qa.ownSaves.length===2','coalesced latest values submit after first acknowledgement');
  const earlier=await activityJumpSample(evaluate);
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=\\"Talk Time\\"]").value'),'7');
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=\\"Policy Quotes\\"]").value'),'2');
  await evaluate('window.__qa.releaseOwn();true');
  await waitFor(evaluate,'!document.querySelector(".activity-month-row--today").classList.contains("activity-month-row--changed")','latest values confirmed');
  await sleep(100);
  const after=await activityJumpSample(evaluate);
  saveActivityJumpEvidence('admin-rapid-autosave',{before,earlier,after});
  assert.ok(Math.abs(earlier.table.top-before.table.top)<=1&&Math.abs(after.table.top-before.table.top)<=1);
  assert.equal(earlier.focused,before.focused);assert.equal(after.focused,before.focused);
  assert.equal(after.tableScrollLeft,before.tableScrollLeft);assert.equal(after.tableScrollTop,before.tableScrollTop);
  assert.deepEqual(await evaluate('(()=>{const r=window.__qa.rowsByRep["rep-one"].find(r=>r.date==="2026-10-29");return [r.values.calls,r.values.talkTimeMinutes,r.values.policyQuotes];})()'),[12,7,2]);
});

test("automatic Activity history cleanup restores the prior browser mode on unmount",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local Edge/Chrome and Node WebSocket support.');
  const {evaluate}=await launch(await getFixture(),'/?qaMidMonthToday',t);
  await waitFor(evaluate,'document.querySelector(".activity-month-row--today input[aria-label^=Calls]")?.disabled===false','editable Activity row');
  await evaluate('window.__qa.cleanupCalls=0;history.back=()=>{window.__qa.cleanupCalls++;};history.scrollRestoration="auto";true');
  await enterCalls(evaluate,'17');
  await waitFor(evaluate,'window.__qa.cleanupCalls===1','automatic history cleanup starts');
  assert.equal(await evaluate('history.scrollRestoration'),'manual');
  await evaluate('window.__qa.unmountActivity();true');
  assert.equal(await evaluate('history.scrollRestoration'),'auto');
});

async function requestActivityContext(evaluate, query) {
  await evaluate(`history.pushState(history.state,'','/activity?'+${JSON.stringify(query)});window.dispatchEvent(new Event('qa-location-change'));true`);
}

test("contextual Admin entry selects the explicit Rep and past month without an own-default detour", browserTestOptions, async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const {evaluate}=await launchAdmin(t,'/?qaAdminPersonal&repId=rep-two&month=2026-06&date=2026-06-15');
  await waitFor(evaluate,adminValue('2026-06-15')+'==="70"','explicit target rows');
  await waitFor(evaluate,'document.activeElement?.closest("tr")?.dataset.activityDate==="2026-06-15"','explicit date focus');
  assert.equal(await evaluate('document.querySelector("select[aria-label=Rep]").value'),'rep-two');
  assert.equal(await evaluate('document.querySelector("input[type=month]").value'),'2026-06');
  assert.deepEqual(await evaluate('window.__qa.readTargets'),['rep-two']);
  assert.deepEqual(await evaluate('[window.__qa.saves.length,window.__qa.ownSaves.length,window.__qaCalendar.requests.length]'),[0,0,0]);
});

test("Admin explicit context uses the existing draft guard and consumes a cancelled request once",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const {evaluate}=await launchAdmin(t);await selectAdminRep(evaluate);
  await setBrowserField(evaluate,adminCell('2026-06-15'),'-1');
  await waitFor(evaluate,'document.body.innerText.includes("needs correction")','invalid draft retained');
  const query='repId=rep-two&month=2026-06&date=2026-06-15';
  await requestActivityContext(evaluate,query);
  await waitFor(evaluate,'Boolean(document.querySelector("#activity-context-title"))','existing context guard');
  await clickAdminAction(evaluate,'Stay on Activity');
  assert.equal(await evaluate(adminValue('2026-06-15')),'-1');
  assert.equal(await evaluate('document.querySelector("select[aria-label=Rep]").value'),'rep-one');
  await evaluate('window.__qa.refreshIdentity();true');await sleep(150);
  assert.equal(await evaluate('document.querySelector("#activity-context-title")'),null,'same request must not reopen after Stay');
  await requestActivityContext(evaluate,query+'&source=stats');
  await waitFor(evaluate,'Boolean(document.querySelector("#activity-context-title"))','new explicit request');
  await clickAdminAction(evaluate,'Discard and change view');
  await waitFor(evaluate,adminValue('2026-06-15')+'==="70"','guarded target change');
  assert.equal(await evaluate('document.querySelector("input[type=month]").value'),'2026-06');
  assert.equal(await evaluate('window.__qa.saves.length'),0);
});

test("superseded Admin context cannot focus an old date after a held read finishes",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const {evaluate}=await launchAdmin(t);await selectAdminRep(evaluate);
  await evaluate('window.__qa.readMode="hold";true');
  await requestActivityContext(evaluate,'repId=rep-two&month=2026-06&date=2026-06-15');
  await waitFor(evaluate,'typeof window.__qa.releaseRead==="function"','held explicit target read');
  await requestActivityContext(evaluate,'repId=rep-two&repId=rep-one&month=2026-06&date=2026-06-15');
  await waitFor(evaluate,'document.body.innerText.includes("Activity link is invalid")','superseding invalid intent');
  await evaluate('window.__qa.readMode="success";window.__qa.releaseRead();true');
  await waitFor(evaluate,adminValue('2026-06-15')+'==="70"','accepted target rows arrive');await sleep(150);
  assert.notEqual(await evaluate('document.activeElement?.closest("tr")?.dataset.activityDate'),'2026-06-15','superseded focus must not run');
  await requestActivityContext(evaluate,'repId=rep-two&month=2026-06&date=2026-06-16');
  await waitFor(evaluate,'document.activeElement?.closest("tr")?.dataset.activityDate==="2026-06-16"','new same-page explicit date applies');
  assert.deepEqual(await evaluate('[window.__qa.saves.length,window.__qaCalendar.requests.length]'),[0,0]);
});

test("invalid or unauthorized Admin context cannot silently select personal data",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const {evaluate}=await launchAdmin(t,'/?qaAdminPersonal&repId=foreign-rep&month=2026-06');
  await waitFor(evaluate,'document.body.innerText.includes("Activity link is not available")','ineligible target notice');
  assert.equal(await evaluate('document.querySelector("select[aria-label=Rep]").value'),'');
  assert.equal(await evaluate('window.__qa.reads'),0);
  await requestActivityContext(evaluate,'repId=rep-one&month=2027-01');
  await waitFor(evaluate,'document.body.innerText.includes("Activity link is not available")','future month rejected');
  assert.equal(await evaluate('window.__qa.reads'),0);
});

test("own explicit history overrides queued Today focus and reveals without adding a working day",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const {evaluate}=await launch(await getFixture(),'/?qaMidMonthToday&repId=qa-rep&month=2026-06&date=2026-06-14&focus=today',t);
  await waitFor(evaluate,'document.querySelector("#activity-month-select").value==="2026-06"','own historical context');
  await waitFor(evaluate,'document.activeElement?.closest("tr")?.dataset.activityDate==="2026-06-14"','explicit Sunday revealed and focused');
  assert.ok(await evaluate('document.querySelector("tr[data-activity-date=\\"2026-06-14\\"] input").disabled'),'old own date remains read-only');
  await evaluate('window.dispatchEvent(new Event("focus"));window.__qa.rerender();true');await sleep(150);
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'),'2026-06');
  assert.deepEqual(await evaluate('[window.__qa.saves.length,window.__qaCalendar.requests.length]'),[0,0]);
});

test("own same-page contextual navigation preserves invalid drafts on Stay",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const {evaluate}=await launch(await getFixture(),'/?qaMidMonthToday',t);
  await enterCalls(evaluate,'-1');
  const original=await evaluate('document.querySelector("#activity-month-select").value');
  await requestActivityContext(evaluate,'repId=qa-rep&month=2026-06&date=2026-06-15');
  await waitFor(evaluate,'Boolean(document.querySelector("#activity-leave-title"))','existing own departure guard');
  await clickDialog(evaluate,'Stay on Activity');
  assert.equal(await evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'),'-1');
  assert.equal(await evaluate('document.querySelector("#activity-month-select").value'),original);
  await requestActivityContext(evaluate,'repId=qa-rep&month=2026-06&date=2026-06-15&source=stats');
  await waitFor(evaluate,'Boolean(document.querySelector("#activity-leave-title"))','new own request asks again');
  await clickDialog(evaluate,'Discard and leave');
  await waitFor(evaluate,'document.querySelector("#activity-month-select").value==="2026-06"','accepted own context');
  assert.equal(await evaluate('window.__qa.saves.length'),0);
});

test("own contextual links reject another Rep and keep future dates noneditable",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const {evaluate}=await launch(await getFixture(),'/?qaMidMonthToday&repId=other-rep&month=2026-06',t);
  await waitFor(evaluate,'document.body.innerText.includes("Activity link is not available for your Rep")','foreign own request rejected');
  assert.notEqual(await evaluate('document.querySelector("#activity-month-select").value'),'2026-06');
  await requestActivityContext(evaluate,'repId=qa-rep&month=2026-10&date=2026-10-31');
  await waitFor(evaluate,'document.activeElement?.closest("tr")?.dataset.activityDate==="2026-10-31"','future date is review only');
  assert.ok(await evaluate('document.querySelector("tr[data-activity-date=\\"2026-10-31\\"] input").disabled'));
  assert.deepEqual(await evaluate('[window.__qa.saves.length,window.__qaCalendar.requests.length]'),[0,0]);
});

async function holdContextFrames(evaluate) {
  await evaluate(`(()=>{const request=window.requestAnimationFrame,cancel=window.cancelAnimationFrame,frames=new Map();let next=1000000;
    window.requestAnimationFrame=callback=>{const id=++next;frames.set(id,callback);return id;};
    window.cancelAnimationFrame=id=>{if(!frames.delete(id))cancel(id);};
    window.__qa.restoreFrames=()=>{window.requestAnimationFrame=request;window.cancelAnimationFrame=cancel;for(const callback of frames.values())request(callback);frames.clear();};return true;})()`);
}

test("superseded query confirmations cannot discard Admin or own drafts before current-intent validation",browserTestOptions,async(t)=>{
  if(!browserPath||typeof WebSocket==='undefined')return t.skip('Requires local browser support.');
  const admin=await launchAdmin(t);await selectAdminRep(admin.evaluate);
  await setBrowserField(admin.evaluate,adminCell('2026-06-15'),'-1');
  await waitFor(admin.evaluate,'document.body.innerText.includes("needs correction")','Admin invalid draft');
  await requestActivityContext(admin.evaluate,'repId=rep-two&month=2026-06&date=2026-06-15');
  await waitFor(admin.evaluate,'Boolean(document.querySelector("#activity-context-title"))','Admin query guard');
  await holdContextFrames(admin.evaluate);
  await requestActivityContext(admin.evaluate,'');await sleep(80);
  assert.ok(await admin.evaluate('Boolean(document.querySelector("#activity-context-title"))'),'old query dialog is still rendered before its cleanup frame');
  await clickAdminAction(admin.evaluate,'Discard and change view');
  await admin.evaluate('window.__qa.restoreFrames();true');await sleep(80);
  assert.equal(await admin.evaluate(adminValue('2026-06-15')),'-1','stale confirmation cannot discard Admin memory');
  assert.equal(await admin.evaluate('document.querySelector("select[aria-label=Rep]").value'),'rep-one');
  await setBrowserField(admin.evaluate,adminRepSelector,'rep-two');
  await waitFor(admin.evaluate,'Boolean(document.querySelector("#activity-context-title"))','ordinary manual switch still guarded');
  await clickAdminAction(admin.evaluate,'Discard and change view');
  await waitFor(admin.evaluate,'document.querySelector("select[aria-label=Rep]").value==="rep-two"&&document.querySelector("input[type=month]").value==="2026-10"','ordinary switch remains usable');

  const own=await launch(await getFixture(),'/?qaMidMonthToday',t);
  await enterCalls(own.evaluate,'-1');
  await requestActivityContext(own.evaluate,'repId=qa-rep&month=2026-06&date=2026-06-15');
  await waitFor(own.evaluate,'Boolean(document.querySelector("#activity-leave-title"))','own query guard');
  await holdContextFrames(own.evaluate);
  await requestActivityContext(own.evaluate,'');await sleep(80);
  assert.ok(await own.evaluate('Boolean(document.querySelector("#activity-leave-title"))'),'old own dialog precedes cleanup');
  await clickDialog(own.evaluate,'Discard and leave');
  await own.evaluate('window.__qa.restoreFrames();true');await sleep(80);
  assert.equal(await own.evaluate('document.querySelector(".activity-month-row--today input[aria-label^=Calls]").value'),'-1','stale confirmation cannot discard own memory');
  await own.evaluate('window.__qa.manualLeave=0;window.dispatchEvent(new CustomEvent("zpe:activity-before-leave",{cancelable:true,detail:{continueNavigation:()=>{window.__qa.manualLeave++;}}}));true');
  await waitFor(own.evaluate,'Boolean(document.querySelector("#activity-leave-title"))','ordinary departure remains guarded');
  await clickDialog(own.evaluate,'Discard and leave');
  await waitFor(own.evaluate,'window.__qa.manualLeave===1','ordinary departure continues');
  assert.equal(await own.evaluate('window.__qa.saves.length'),0);
});
