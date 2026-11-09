import assert from "node:assert/strict";
import { selectOwnOfficialGoalMonth } from "../src/official-goals/own-goal-state";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import test from "node:test";
import vm from "node:vm";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import type { AuthSessionState, AuthenticatedOperationalContext } from "../src/auth/auth-session";
import { resolveAuthenticatedPersonalRepContext } from "../src/auth/personal-rep-context";
import { PERSONAL_REP_CAPABILITIES } from "../src/auth/rep-participation";
import { visibleNavItems } from "../src/august-mvp-shell/content";
import { homeDefaultViewEvent } from "../src/august-mvp-shell/home-view-navigation";
import {
  createHomeAgencyReader, currentHomeAgencyReadState, homeAgencyReadKey, homeAgencyScope,
  matchesHomeAgencySummary, type HomeAgencyReadState, type HomeAgencySummary,
} from "../src/august-mvp-shell/home-agency-state";
import { canReadAgencyPerformance, currentPerformanceEditorAccess } from "../src/server/agency-setup/performance-read-access";
import { AGENCY_PERFORMANCE_CHANGED, savePerformance } from "../src/agency-setup/performance-api";

const user = { id: "synthetic-user", agencyId: "synthetic-agency", displayName: "Synthetic", email: "synthetic@example.test" };
const admin: AuthenticatedOperationalContext = { role: "ADMIN", scope: "AGENCY", user,
  capabilities: ["VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"], repParticipation: false };
const rep: AuthenticatedOperationalContext = { role: "REP", scope: "OWN_REP", user,
  capabilities: ["VIEW_HOME_REP_MODE", "VIEW_OWN_GOALS"], rep: { id: "synthetic-rep", displayName: "Synthetic Rep" } };
const scope = { userId: user.id, agencyId: user.agencyId, date: "2026-10-27", month: "2026-10" };
const actuals = {
  month: scope.month, today: scope.date,
  allstate: { items: 32, baselineItems: 30, coverageDate: "2026-10-26", additions: 2, officialReport: true },
  vc: { items: 0, coverageDate: null, officialReport: false, mayLagAllstate: true },
};
const summary: HomeAgencySummary = { ok: true, scope, ...actuals };

test("admitted non-Rep Admin and Rep can scope the shared summary without personal fallback", () => {
  for (const context of [admin, rep]) assert.deepEqual(homeAgencyScope({ kind: "authenticated", context }, scope.date), scope);
  assert.equal(resolveAuthenticatedPersonalRepContext({ kind: "authenticated", context: admin }).kind, "protected");
  assert.equal(homeAgencyScope({ kind: "authenticated", context: admin }, scope.date, true), undefined);
  assert.equal(homeAgencyScope({ kind: "authenticated", context: { ...admin, capabilities: [] } }, scope.date), undefined);
  for (const state of [{ kind: "loading" }, { kind: "anonymous" }, { kind: "protected" }] as AuthSessionState[])
    assert.equal(homeAgencyScope(state, scope.date), undefined);
  assert.equal(visibleNavItems(false, true).some((item) => item.id === "home"), true);
  assert.equal(visibleNavItems(false, true).some((item) => item.id === "repStats"), false);
  assert.equal(visibleNavItems(false, false).some((item) => item.id === "home"), false);
});

test("summary rejects stale identity, agency, month/day and malformed actual values", () => {
  assert.equal(matchesHomeAgencySummary(summary, scope), true);
  for (const field of ["userId", "agencyId", "date", "month"] as const)
    assert.equal(matchesHomeAgencySummary({ ...summary, scope: { ...scope, [field]: "foreign" } }, scope), false, field);
  assert.equal(matchesHomeAgencySummary({ ...summary, today: "2026-10-26" }, scope), false);
  assert.equal(matchesHomeAgencySummary({ ...summary, month: "2026-09" }, scope), false);
  assert.equal(matchesHomeAgencySummary({ ...summary, allstate: { ...summary.allstate, items: -1 } }, scope), false);
  assert.equal(matchesHomeAgencySummary({ ...summary, vc: { ...summary.vc, items: null } }, scope), false);
  const key = homeAgencyReadKey(scope, "admin-access", "/");
  const available: HomeAgencyReadState = { kind: "available", key, actuals };
  assert.equal(currentHomeAgencyReadState(available, key), available);
  assert.deepEqual(currentHomeAgencyReadState(available, homeAgencyReadKey(scope, "revoked-access", "/")),
    { kind: "loading", key: homeAgencyReadKey(scope, "revoked-access", "/") });
  assert.deepEqual(currentHomeAgencyReadState(available, null), { kind: "protected" });
});

test("late summary responses ignoring abort cannot replace a newer read or cross month context", async () => {
  const reader = createHomeAgencyReader();
  const states: HomeAgencyReadState[] = [];
  let finishOld!: (value: unknown) => void;
  const old = reader.read(scope, "old", () => new Promise((done) => { finishOld = done; }), (state) => states.push(state));
  await reader.read(scope, "current", async () => summary, (state) => states.push(state));
  finishOld({ ...summary, allstate: { ...summary.allstate, items: 99 } });
  await old;
  assert.equal(states.at(-1)?.kind, "available");
  const latest = states.at(-1);
  assert.equal(latest?.kind === "available" && latest.key, "current");
  assert.equal(states.some((state) => state.kind === "available" && state.key === "old"), false);
  await reader.read({ ...scope, date: "2026-11-01", month: "2026-11" }, "next-month", async () => summary, (state) => states.push(state));
  assert.deepEqual(states.at(-1), { kind: "unavailable", key: "next-month" });
  await reader.read(scope, "retry", async () => { throw new Error("synthetic unavailable"); }, (state) => states.push(state));
  assert.deepEqual(states.at(-1), { kind: "unavailable", key: "retry" });
});

function routeFixture(context: AuthenticatedOperationalContext) {
  const calls: { agencyId: string }[] = [];
  class PerformanceError extends Error { constructor(readonly reason: string) { super(reason); } }
  class AgencySetupError extends Error { constructor(readonly reason: string) { super(reason); } }
  const modules: Record<string, unknown> = {
    "next/server": { NextResponse: { json: (body: unknown, init: ResponseInit) => new Response(JSON.stringify(body), init) } },
    "../../../server/auth/app-workspace": { readAppWorkspaceSession: async () => ({ ok: true, context }) },
    "../../../server/auth/session": { ZPE_SESSION_COOKIE_NAME: "synthetic" },
    "../../../server/security/mutation-origin": { hasTrustedMutationOrigin: () => true },
    "../../../server/agency-setup/firestore-service": { AgencySetupError },
    "../../../server/agency-setup/performance-read-access": { canReadAgencyPerformance, currentPerformanceEditorAccess },
    "../../../server/agency-setup/personal-goal-read-access": {},
    "../../../official-goals/own-goal-state": { selectOwnOfficialGoalMonth },
    "../../../server/agency-setup/performance-service": { PerformanceError,
      readAgencyActuals: async (requested: { agencyId: string }) => {
        calls.push(requested);
        return { ...actuals, targets: { allstateItems: 900, vcItems: 90 }, ownGoal: { monthlyItems: 80 }, reports: ["private editor history"] };
      },
    },
  };
  const compiled = ts.transpileModule(readFileSync(resolve("src/app/api/agency-performance/route.ts"), "utf8"),
    { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports: { GET?: (request: unknown) => Promise<Response> } = {};
  vm.runInNewContext(compiled, { exports, require: (name: string) => {
    if (!(name in modules)) throw new Error(`Unexpected dependency ${name}`);
    return modules[name];
  } });
  return { calls, get: () => exports.GET!({ cookies: { get: () => ({ value: "synthetic" }) },
    nextUrl: new URL("https://synthetic.invalid/api/agency-performance?view=summary&agencyId=foreign&repId=foreign") }) };
}

test("summary route returns only own-agency shared fields and server-resolved scope", async () => {
  for (const context of [admin, rep]) {
    const fixture = routeFixture(context);
    const response = await fixture.get();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const body = await response.json();
    assert.deepEqual(Object.keys(body).sort(), ["allstate", "month", "ok", "scope", "today", "vc"]);
    assert.deepEqual(body.scope, scope);
    assert.equal(fixture.calls.length, 1);
    assert.equal(fixture.calls[0]?.agencyId, user.agencyId);
  }
  const denied = routeFixture({ ...admin, capabilities: [] });
  assert.equal((await denied.get()).status, 403);
  assert.deepEqual(denied.calls, []);
});

const nodeRequire = createRequire(import.meta.url);
let renderSession: AuthSessionState = { kind: "authenticated", context: admin };
function homeComponents(overviewViewKey: string | null = null,
  requestDeparture: (continueNavigation: () => void) => boolean = () => true) {
  let currentViewKey = overviewViewKey;
  const viewWindow = new EventTarget();
  let effectRegistered = false;
  const source = readFileSync(resolve("src/august-mvp-shell/home-agency-section.tsx"), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  } }).outputText;
  const modules: Record<string, unknown> = {
    "react": { useState: () => [currentViewKey, (value: string | null) => { currentViewKey = value; }],
      useEffect: (effect: () => void) => { if (!effectRegistered) { effectRegistered = true; effect(); } } },
    "react/jsx-runtime": nodeRequire("react/jsx-runtime"),
    "next/navigation": { usePathname: () => "/" },
    "../auth": { resolveAuthenticatedPersonalRepContext, useAuthSession: () => ({ state: renderSession, verificationUnavailable: false }) },
    "../auth/activity-leave-request": { requestActivityDeparture: requestDeparture },
    "../agency-setup/performance-api": { AGENCY_PERFORMANCE_CHANGED },
    "../official-goals/own-goal-state": {},
    "./activity/home-activity-status": { HomeActivityRepositoryStatus: () => createElement("p", { "data-personal-home": "true" }, "Personal widgets") },
    "../home-admin/admin-home": { AdminHome: ({ onOpenPersonalHome }: { onOpenPersonalHome?: () => void }) =>
      createElement("div", { "data-admin-home": "true" }, "Admin operating overview",
        onOpenPersonalHome ? createElement("button", { "data-my-home-action": "true" }, "My Home") : null) },
    "../home-admin/admin-home.module.css": { __esModule: true, default: { viewReturn: "view-return" } },
    "./home-view-navigation": { homeDefaultViewEvent },
    "./activity/agency-calendar": { getAgencyCalendarDate: () => scope.date },
    "./stats/agency-date-clock": { useAgencyDateClock: () => new Date("2026-10-27T17:00:00Z") },
    "./home-agency-state": { createHomeAgencyReader, currentHomeAgencyReadState, homeAgencyReadKey, homeAgencyScope },
    "./home-agency-section.module.css": { __esModule: true, default: new Proxy({}, { get: (_target, key) => String(key) }) },
  };
  const exports: Record<string, unknown> = {};
  vm.runInNewContext(compiled, { exports, window: viewWindow, require: (name: string) => {
    if (!(name in modules)) throw new Error(`Unexpected component dependency ${name}`);
    return modules[name];
  } });
  exports.viewWindow = viewWindow;
  return exports as {
    HomeAgencySection: () => ReturnType<typeof createElement>;
    viewWindow: EventTarget;
  };
}

test("Home resolves Admin overview without personal widgets and keeps Rep Home personal", () => {
  const { HomeAgencySection } = homeComponents();
  renderSession = { kind: "authenticated", context: admin };
  const adminHtml = renderToStaticMarkup(createElement(HomeAgencySection));
  assert.match(adminHtml, /data-admin-home/);
  assert.doesNotMatch(adminHtml, /data-personal-home|<input|report-editor/);
  renderSession = { kind: "authenticated", context: rep };
  const repHtml = renderToStaticMarkup(createElement(HomeAgencySection));
  assert.match(repHtml, /data-personal-home/);
  assert.doesNotMatch(repHtml, /data-admin-home/);
});

test("participating Admin can reach only their own personal Home and revocation closes it", () => {
  const participatingAdmin: AuthenticatedOperationalContext = { role: "ADMIN", scope: "AGENCY", user,
    capabilities: admin.capabilities, repParticipation: true,
    personalRep: { scope: "OWN_REP", rep: { id: "synthetic-rep", displayName: "Synthetic Rep" },
      capabilities: PERSONAL_REP_CAPABILITIES } };
  renderSession = { kind: "authenticated", context: participatingAdmin };
  let canLeave = false;
  let continueNavigation: (() => void) | undefined;
  const { HomeAgencySection, viewWindow } = homeComponents(null, (continueHome) => {
    continueNavigation = continueHome;
    return canLeave;
  });
  function clickTeamOverview() {
    const ownTree = HomeAgencySection() as unknown as { props: { children: [
      { props: { children: { props: { onClick: () => void } } } }, unknown] } };
    ownTree.props.children[0].props.children.props.onClick();
  }
  const defaultHtml = renderToStaticMarkup(createElement(HomeAgencySection));
  assert.match(defaultHtml, /data-personal-home/);
  assert.doesNotMatch(defaultHtml, /data-admin-home/);
  const ownHtml = renderToStaticMarkup(createElement(HomeAgencySection));
  assert.match(ownHtml, /data-personal-home/);
  assert.match(ownHtml, /Team overview/);
  assert.doesNotMatch(ownHtml, /data-admin-home/);
  clickTeamOverview();
  assert.match(renderToStaticMarkup(createElement(HomeAgencySection)), /data-personal-home/);
  assert.equal(typeof continueNavigation, "function");
  continueNavigation!();
  assert.match(renderToStaticMarkup(createElement(HomeAgencySection)), /data-admin-home/);
  (HomeAgencySection().props as { onOpenPersonalHome?: () => void }).onOpenPersonalHome?.();
  canLeave = true;
  clickTeamOverview();
  assert.match(renderToStaticMarkup(createElement(HomeAgencySection)), /data-admin-home/);
  (HomeAgencySection().props as { onOpenPersonalHome?: () => void }).onOpenPersonalHome?.();
  clickTeamOverview();
  viewWindow.dispatchEvent(new Event(homeDefaultViewEvent));
  assert.match(renderToStaticMarkup(createElement(HomeAgencySection)), /data-personal-home/);
  (HomeAgencySection().props as { onOpenPersonalHome?: () => void }).onOpenPersonalHome?.();
  renderSession = { kind: "authenticated", context: admin };
  const revokedHtml = renderToStaticMarkup(createElement(HomeAgencySection));
  assert.match(revokedHtml, /data-admin-home/);
  assert.doesNotMatch(revokedHtml, /data-personal-home|data-my-home-action/);
  renderSession = { kind: "authenticated", context: { ...participatingAdmin,
    personalRep: { ...participatingAdmin.personalRep!, capabilities: [] } } };
  const incompleteHtml = renderToStaticMarkup(createElement(HomeAgencySection));
  assert.doesNotMatch(incompleteHtml, /data-personal-home|data-my-home-action/);
  renderSession = { kind: "authenticated", context: participatingAdmin };
  clickTeamOverview();
  assert.match(renderToStaticMarkup(createElement(HomeAgencySection)), /data-admin-home/);
  renderSession = { kind: "authenticated", context: { ...participatingAdmin,
    user: { ...user, id: "other-user" } } };
  assert.match(renderToStaticMarkup(createElement(HomeAgencySection)), /data-personal-home/);
});

test("only confirmed performance writes publish the shared refresh event", async () => {
  const previousFetch = globalThis.fetch;
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const target = new EventTarget();
  let notifications = 0;
  target.addEventListener(AGENCY_PERFORMANCE_CHANGED, () => { notifications += 1; });
  Object.defineProperty(globalThis, "window", { configurable: true, value: target });
  try {
    globalThis.fetch = async () => new Response(JSON.stringify({ ok: false, reason: "CONFLICT" }), { status: 409 });
    await assert.rejects(savePerformance({ action: "REPORT", stream: "VC", items: 0, expectedVersion: 0 }));
    assert.equal(notifications, 0);
    globalThis.fetch = async () => new Response(JSON.stringify({ ok: true, result: {} }), { status: 200 });
    await savePerformance({ action: "REPORT", stream: "VC", items: 0, expectedVersion: 0 });
    assert.equal(notifications, 1);
  } finally {
    globalThis.fetch = previousFetch;
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
    else Reflect.deleteProperty(globalThis, "window");
  }
});
