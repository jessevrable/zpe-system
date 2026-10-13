import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";
import {
  ZPE_CLOUD_RUN_ORIGIN,
  hasTrustedMutationOrigin,
} from "../src/server/security/mutation-origin";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}`
  : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();

function request(
  path: string,
  method: string,
  origin?: string,
  body?: Record<string, unknown>,
  additionalHeaders: Record<string, string> = {},
) {
  return new NextRequest(`http://0.0.0.0:8080${path}`, {
    body: body === undefined ? undefined : JSON.stringify(body),
    headers: {
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      ...(origin === undefined ? {} : { origin }),
      ...additionalHeaders,
    },
    method,
  });
}

test("accepts the exact Cloud Run browser origin despite the internal proxy URL", () => {
  const proxiedRequest = request(
    "/api/auth/session",
    "POST",
    ZPE_CLOUD_RUN_ORIGIN,
    {},
  );

  assert.equal(proxiedRequest.nextUrl.origin, "http://0.0.0.0:8080");
  assert.equal(hasTrustedMutationOrigin(proxiedRequest, "production"), true);
});

test("rejects absent, null, malformed, multiple, foreign, protocol, and port origins", () => {
  const rejectedOrigins = [
    undefined,
    "null",
    "not-an-origin",
    `${ZPE_CLOUD_RUN_ORIGIN}, https://attacker.example`,
    "https://attacker.example",
    "http://zpe-system-ajuiplwb6q-uc.a.run.app",
    "https://zpe-system-ajuiplwb6q-uc.a.run.app:8443",
    "https://zpe-system-ajuiplwb6q-uc.a.run.app:443",
    "https://zpe-system-ajuiplwb6q-uc.a.run.app%0d%0a.example",
    `${ZPE_CLOUD_RUN_ORIGIN}/`,
  ];

  for (const origin of rejectedOrigins) {
    assert.equal(
      hasTrustedMutationOrigin(
        request("/api/auth/session", "POST", origin, {}),
        "production",
      ),
      false,
      `expected rejection for ${origin ?? "missing Origin"}`,
    );
  }
});

test("ignores spoofed host and proxy headers", () => {
  const spoofedHeaders = {
    forwarded: "host=zpe-system-ajuiplwb6q-uc.a.run.app;proto=https",
    host: "zpe-system-ajuiplwb6q-uc.a.run.app",
    "x-forwarded-host": "zpe-system-ajuiplwb6q-uc.a.run.app",
    "x-forwarded-proto": "https",
  };

  assert.equal(
    hasTrustedMutationOrigin(
      request(
        "/api/auth/session",
        "POST",
        "https://attacker.example",
        {},
        spoofedHeaders,
      ),
      "production",
    ),
    false,
  );
  assert.equal(
    hasTrustedMutationOrigin(
      request(
        "/api/auth/session",
        "POST",
        undefined,
        {},
        spoofedHeaders,
      ),
      "production",
    ),
    false,
  );
});

test("allows only explicit development origins outside production", () => {
  assert.equal(
    hasTrustedMutationOrigin(
      request("/api/auth/session", "POST", "http://localhost:3000", {}),
      "development",
    ),
    true,
  );
  assert.equal(
    hasTrustedMutationOrigin(
      request("/api/auth/session", "POST", "http://localhost:3001", {}),
      "development",
    ),
    false,
  );
  assert.equal(
    hasTrustedMutationOrigin(
      request("/api/auth/session", "POST", "http://localhost:3000", {}),
      "production",
    ),
    false,
  );
});

test("session POST reaches invalid-body validation on the legitimate Cloud Run origin", async () => {
  const { POST: createSession } = await import("../src/app/api/auth/session/route");
  const response = await createSession(
    request("/api/auth/session", "POST", ZPE_CLOUD_RUN_ORIGIN, {}),
  );

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    authenticated: false,
    ok: false,
    reason: "INVALID_SESSION_REQUEST",
  });
});

test("session DELETE succeeds only from the legitimate Cloud Run origin", async () => {
  const { DELETE: deleteSession } = await import("../src/app/api/auth/session/route");
  const accepted = await deleteSession(
    request("/api/auth/session", "DELETE", ZPE_CLOUD_RUN_ORIGIN),
  );
  const rejected = await deleteSession(
    request("/api/auth/session", "DELETE", "https://attacker.example"),
  );

  assert.equal(accepted.status, 200);
  assert.match(accepted.headers.get("set-cookie") ?? "", /zpe_session=;/);
  assert.equal(rejected.status, 403);
  assert.deepEqual(await rejected.json(), {
    authenticated: false,
    ok: false,
    reason: "CROSS_ORIGIN_SESSION_REQUEST_BLOCKED",
  });
});

test("both Agency Setup mutation routes preserve the same origin boundary", async () => {
  const { PATCH: updateAgencyUser, POST: createAgencyUser } = await import(
    "../src/app/api/agency-setup/route"
  );
  const legitimateCreate = await createAgencyUser(
    request("/api/agency-setup", "POST", ZPE_CLOUD_RUN_ORIGIN, {}),
  );
  const foreignCreate = await createAgencyUser(
    request("/api/agency-setup", "POST", "https://attacker.example", {}),
  );
  const legitimateUpdate = await updateAgencyUser(
    request("/api/agency-setup", "PATCH", ZPE_CLOUD_RUN_ORIGIN, {}),
  );
  const foreignUpdate = await updateAgencyUser(
    request("/api/agency-setup", "PATCH", "https://attacker.example", {}),
  );

  assert.equal(legitimateCreate.status, 400);
  assert.equal((await legitimateCreate.json()).reason, "INVALID_CREATE_REQUEST");
  assert.equal(foreignCreate.status, 403);
  assert.equal((await foreignCreate.json()).reason, "REQUEST_NOT_ALLOWED");
  assert.equal(legitimateUpdate.status, 400);
  assert.equal((await legitimateUpdate.json()).reason, "INVALID_SAVE_REQUEST");
  assert.equal(foreignUpdate.status, 403);
  assert.equal((await foreignUpdate.json()).reason, "REQUEST_NOT_ALLOWED");
});
