import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { LoginScreen } from "../src/auth/login-screen";
import { AccountMenu } from "../src/auth/account-menu";
import { HomeProgressOverview } from "../src/august-mvp-shell/activity/home-activity-status";
import { computedRepStatsValue } from "../src/august-mvp-shell/stats/metrics";
import { homeFixture, homeFixtureActivityRow } from "./fixtures/login-home-fixtures";
import type { AuthSessionState } from "../src/auth/auth-session";

const actions = { busy: false, onSignIn() {}, onSignOut() {}, onRetry() {} };
function login(state: AuthSessionState, initialReason?: string) {
  return renderToStaticMarkup(createElement(LoginScreen, { ...actions, state, initialReason }));
}

test("Login loading has no app navigation, user identity, preview records or sign-in action", () => {
  const html = login({ kind: "loading" });
  assert.match(html, /Checking access/);
  assert.doesNotMatch(html, /<nav|Sign in with Google|Agency Setup Name|rep-ava|Leaderboard Snapshot/);
});
test("anonymous, expired, denied and provider-outage Login states are distinct", () => {
  assert.match(login({ kind: "anonymous" }), /Sign in with Google/);
  assert.match(login({ kind: "anonymous" }, "INVALID_OR_EXPIRED_SESSION"), /session has ended/);
  assert.match(login({ kind: "protected", reason: "INACTIVE_USER" }), /This account cannot access ZPE/);
  assert.match(login({ kind: "anonymous" }, "APPROVED_EMAIL_MISMATCH"), /This account cannot access ZPE/);
  assert.match(login({ kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" }), /Check access again/);
  assert.match(login({ kind: "protected", reason: "ROLE_SURFACE_UNAVAILABLE" }), /Workspace not available yet/);
});
test("unconfirmed sign-out is visible and offers retry rather than claiming success", () => {
  const html = login({ kind: "protected", reason: "SIGN_OUT_UNCONFIRMED" });
  assert.match(html, /Sign-out could not be confirmed/);
  assert.match(html, /Retry sign-out/);
});
test("account trigger uses stored display name and exposes no profile/email editing controls", () => {
  const html = renderToStaticMarkup(createElement(AccountMenu, { name: "Stored Agency Name", email: "synthetic@example.com", busy: false, onSignOut() {} }));
  assert.match(html, /Stored Agency Name/);
  assert.match(html, /aria-haspopup="menu"/);
  assert.doesNotMatch(html, /<input|<select|contenteditable|Edit profile/);
});
test("full clean Home preserves loading, failed, missing, zero-only, and recorded zero-field states", () => {
  const loading = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("checking", true)));
  const failed = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("protected", true)));
  const missing = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("available")));
  const zeroOnly = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("available", true)));
  const recorded = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("available", true, {
    ...homeFixtureActivityRow,
    values: { ...homeFixtureActivityRow.values, policyQuotes: 1 },
  })));
  assert.match(loading, /Loading saved Activity/);
  assert.match(failed, /Activity unavailable/);
  assert.match(missing, /Not entered/);
  assert.match(zeroOnly, /<strong>Not entered<\/strong>/);
  assert.match(zeroOnly, /Official monthly goal not set/);
  assert.match(zeroOnly, /<span>Calls<\/span><\/div><strong>—/);
  assert.match(recorded, /<span>Quotes<\/span><\/div><strong>1/);
  assert.match(recorded, /<span>Calls<\/span><\/div><strong>0/);
  assert.match(recorded, /<span>Talk Time<\/span><\/div><strong>0/);
  assert.match(recorded, /<span>Policies<\/span>/);
  for (const html of [missing, zeroOnly, recorded]) assert.match(html, /Official monthly goal not set/);
  for (const html of [loading, failed, missing, zeroOnly, recorded]) {
    assert.doesNotMatch(html, /Daily goal not configured/);
    assert.match(html, /Checking the current competition/);
    assert.doesNotMatch(html, /Sample standings only|Current operational week/);
    assert.doesNotMatch(html, /hero-mountain|<img/);
  }
});

test("recognition stays hidden on a weekend even if a stale progress result says earned", () => {
  const fixture = homeFixture("available", true);
  const progressModel = { ...fixture.progressModel, pyramidProgress: computedRepStatsValue({
    hit: true, matchedGoals: ["CALLS 70"], evaluatedGoals: ["CALLS 70"],
  }, "synthetic stale result", true) };
  const html = renderToStaticMarkup(createElement(HomeProgressOverview, { ...fixture, progressModel,
    todayKey: "2026-11-07", calendarStatus: "ready", calendarSnapshot: {
      userId: "user-login-home-fixture", agencyId: "agency", repId: "rep-login-home-fixture",
      monthKey: "2026-11", today: "2026-11-07", holidays: [], selections: [], availability: [],
    } }));
  assert.match(html, /No Pyramid day today/);
  assert.doesNotMatch(html, /Your momentum|Pyramid earned today/);
});
