import assert from "node:assert/strict";
import test from "node:test";
import { readSessionRefreshResult } from "../src/auth/session-refresh-result";

test("confirmed session denials clear a prior identity even without a readable body", async () => {
  assert.deepEqual(await readSessionRefreshResult(new Response("", { status: 401 }), true), {
    kind: "state", state: { kind: "anonymous" },
  });
  assert.deepEqual(await readSessionRefreshResult(new Response("", { status: 403 }), true), {
    kind: "state", state: { kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" }, confirmedForbidden: true,
  });
});

test("background service and response failures request retry without clearing the prior workspace", async () => {
  assert.deepEqual(await readSessionRefreshResult(new Response("", { status: 503 }), true), { kind: "retry" });
  assert.deepEqual(await readSessionRefreshResult(new Response("{}", { status: 200 }), true), { kind: "retry" });
  assert.deepEqual(await readSessionRefreshResult(new Response("", { status: 503 }), false), {
    kind: "state", state: { kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" },
  });
});

test("a verified response replaces the prior workspace context", async () => {
  const context = {
    capabilities: [],
    rep: { id: "rep-1", displayName: "Example Rep" },
    role: "REP",
    scope: "OWN_REP",
    user: { agencyId: "agency-1", displayName: "Example Rep", email: "rep@example.test", id: "user-1" },
  };
  assert.deepEqual(await readSessionRefreshResult(new Response(JSON.stringify({ ok: true, context }), { status: 200 }), true), {
    kind: "state", state: { kind: "authenticated", context },
  });
});
