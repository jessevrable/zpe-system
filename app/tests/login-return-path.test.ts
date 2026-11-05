import assert from "node:assert/strict";
import test from "node:test";
import { APP_PAGE_PATHS, defaultAppPath, loginPath, safeReturnPath } from "../src/auth/return-path";

test("return paths preserve known app routes and their local query/hash", () => {
  for (const path of APP_PAGE_PATHS) assert.equal(safeReturnPath(path), path);
  assert.equal(safeReturnPath("/activity?month=2026-10#entry"), "/activity?month=2026-10#entry");
  assert.equal(safeReturnPath("/competition-results?contestId=finished"), "/competition-results?contestId=finished");
  assert.equal(safeReturnPath("/competition-setup"), "/competition-setup");
});

test("external, malformed, login, API and unknown return paths cannot redirect out or loop", () => {
  for (const path of ["https://example.com", "//example.com", "/\\example.com", "/%5cexample.com", "/%2fexample.com", "/login", "/api/auth/session", "/unknown", "/activity\n", " /activity", "/activity%00", "/%", undefined, 42]) {
    assert.equal(safeReturnPath(path, "/agency-setup"), "/agency-setup", String(path));
  }
});

test("default workspace preserves role boundaries and login encodes a safe return", () => {
  assert.equal(defaultAppPath("ADMIN"), "/agency-setup");
  assert.equal(defaultAppPath("REP"), "/");
  assert.equal(defaultAppPath("MANAGER"), "/");
  for (const role of ["VIEWER", "UNKNOWN"]) assert.equal(defaultAppPath(role), undefined);
  const url = new URL(loginPath("/activity?month=2026-10", "INACTIVE_USER"), "https://zpe.invalid");
  assert.equal(url.pathname, "/login");
  assert.equal(url.searchParams.get("returnTo"), "/activity?month=2026-10");
  assert.equal(url.searchParams.get("reason"), "INACTIVE_USER");
});
