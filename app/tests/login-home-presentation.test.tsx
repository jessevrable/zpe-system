import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { LoginScreen } from "../src/auth/login-screen";
import { AccountMenu } from "../src/auth/account-menu";
import { HomeProgressOverview } from "../src/august-mvp-shell/activity/home-activity-status";
import { homeFixture } from "./fixtures/login-home-fixtures";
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
test("full clean Home preserves loading, failed, missing and saved zero display states", () => {
  const loading = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("checking", true)));
  const failed = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("protected", true)));
  const missing = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("available")));
  const zero = renderToStaticMarkup(createElement(HomeProgressOverview, homeFixture("available", true)));
  assert.match(loading, /Loading saved Activity/);
  assert.match(failed, /Activity unavailable/);
  assert.match(missing, /Not entered/);
  assert.match(zero, /home-execution-metric--recorded/);
  assert.match(zero, /<strong>0 min<\/strong>/);
  assert.match(zero, /Daily goals not configured/);
  for (const html of [loading, failed, missing, zero]) {
    assert.match(html, /No official target/);
    assert.match(html, /Daily target not configured/);
    assert.match(html, /Standings unavailable/);
    assert.match(html, /Approved competition standings are not connected yet/);
    assert.doesNotMatch(html, /Sample standings only|Current operational week/);
    assert.doesNotMatch(html, /hero-mountain|<img/);
  }
});
