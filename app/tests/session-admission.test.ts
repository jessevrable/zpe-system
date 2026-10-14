import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import type { DecodedIdToken } from "firebase-admin/auth";
import { NextRequest } from "next/server";
import { AppAdmissionError } from "../src/server/auth/app-admission";
import { ZPE_CLOUD_RUN_ORIGIN } from "../src/server/security/mutation-origin";
import { SessionVerificationError, type FirebaseSessionAuth } from "../src/server/auth/session";
import type { OperationalIdentityStore, OperationalUser } from "../src/server/auth/operational-identity";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const { verifyAdmittedServerSession } = testRequire("../src/server/auth/admitted-session") as typeof import("../src/server/auth/admitted-session");
const { createSessionEndpoint } = testRequire("../src/server/auth/session-endpoint") as typeof import("../src/server/auth/session-endpoint");

const facts = { providerUid: "fixture-uid", emailVerified: true, signInProvider: "google.com", verifiedEmail: "fixture@example.com" };
const user: OperationalUser = { id: "fixture-user", providerUid: facts.providerUid, displayName: "Stored Admin", approvedEmail: facts.verifiedEmail, agencyId: "fixture-agency", status: "ACTIVE", operationalStatus: "OPERATIONAL", role: "ADMIN", accessSetting: "READY_FOR_FIRST_SIGN_IN", draft: false };
function store(current: OperationalUser = user): OperationalIdentityStore {
  return {
    async findUsersByProviderUid(uid) { return uid === current.providerUid ? [current] : []; },
    async findMappingsByUserId() { throw new Error("Admin admission must not read Rep mappings"); },
    async findRepById() { throw new Error("Admin admission must not read Rep records"); },
  };
}
function auth(overrides: Partial<FirebaseSessionAuth> = {}): FirebaseSessionAuth {
  const decoded = { uid: facts.providerUid, email: facts.verifiedEmail, email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
  return { async verifySessionCookie() { return decoded; }, async verifyIdToken() { return decoded; }, async createSessionCookie() { return "fixture-cookie"; }, ...overrides };
}
function request(method: string, body?: unknown, origin = ZPE_CLOUD_RUN_ORIGIN) {
  return new NextRequest("https://zpe.invalid/api/auth/session", { method, headers: { origin, "content-type": "application/json", cookie: "zpe_session=prior-account" }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
}
function endpoint(overrides: Parameters<typeof createSessionEndpoint>[0] = {}) {
  return createSessionEndpoint({
    verifySession: async () => ({ ok: true, user, email: facts.verifiedEmail, providerUid: facts.providerUid }),
    createSession: async () => ({ ...facts, sessionCookie: "fixture-cookie" }),
    requireAdmission: async () => ({ ok: true, user, email: facts.verifiedEmail, providerUid: facts.providerUid }),
    identityStore: () => store(),
    setupService: () => ({ async bindFirstSignIn() { return "ALREADY_BOUND"; }, async resolveActor() { return { agencyId: user.agencyId, providerUid: facts.providerUid, userId: user.id }; } }),
    ...overrides,
  });
}

test("absent session fails before any provider/store initialization", async () => {
  await assert.rejects(() => verifyAdmittedServerSession(undefined), (error) => error instanceof SessionVerificationError && error.reason === "MISSING_SESSION");
});

test("existing cookie checks revocation then current allowed-user state on every request", async () => {
  let checks = 0;
  const dependencies = { auth: auth({ async verifySessionCookie(_cookie, revoked) { assert.equal(revoked, true); checks++; return { uid: facts.providerUid, email: facts.verifiedEmail, email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken; } }), store: store() };
  assert.equal((await verifyAdmittedServerSession("cookie", dependencies)).user.displayName, "Stored Admin");
  await assert.rejects(() => verifyAdmittedServerSession("cookie", { ...dependencies, store: store({ ...user, status: "INACTIVE" }) }), (error) => error instanceof AppAdmissionError && error.reason === "INACTIVE_USER");
  await assert.rejects(() => verifyAdmittedServerSession("cookie", { ...dependencies, store: store({ ...user, approvedEmail: "different@example.com" }) }), (error) => error instanceof AppAdmissionError && error.reason === "APPROVED_EMAIL_MISMATCH");
  assert.equal(checks, 3);
});

test("expired/revoked cookies are rejected before operational records are read", async () => {
  await assert.rejects(() => verifyAdmittedServerSession("cookie", { auth: auth({ async verifySessionCookie() { throw { code: "auth/session-cookie-revoked" }; } }), store: store() }), (error) => error instanceof SessionVerificationError && error.reason === "INVALID_OR_EXPIRED_SESSION");
});

test("session endpoint returns stored name/read-only email for admitted Admin without a Rep", async () => {
  const response = await endpoint().GET(request("GET"));
  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.deepEqual(payload.context.user, { agencyId: user.agencyId, displayName: "Stored Admin", email: facts.verifiedEmail, id: user.id });
  assert.equal(payload.context.rep, undefined);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("successful exchange issues cookie only after first-sign-in resolution and admission", async () => {
  const steps: string[] = [];
  const response = await endpoint({
    createSession: async () => { steps.push("verify-google"); return { ...facts, sessionCookie: "fixture-cookie" }; },
    setupService: () => ({ async bindFirstSignIn() { steps.push("allowed-first-sign-in"); return "LINKED"; }, async resolveActor() { throw new Error("unused"); } }),
    requireAdmission: async () => { steps.push("current-admission"); return { ok: true, user, email: facts.verifiedEmail, providerUid: facts.providerUid }; },
  }).POST(request("POST", { idToken: "synthetic-token" }));
  assert.equal(response.status, 200);
  assert.deepEqual(steps, ["verify-google", "allowed-first-sign-in", "current-admission"]);
  assert.match(response.headers.get("set-cookie") ?? "", /zpe_session=fixture-cookie/);
});

test("verified unlisted/disabled/unfinished account switch clears prior cookie and issues no new session", async () => {
  for (const result of ["NO_PREPARED_MATCH", "INACTIVE", "NOT_READY"] as const) {
    const response = await endpoint({ setupService: () => ({ async bindFirstSignIn() { return result; }, async resolveActor() { throw new Error("unused"); } }), requireAdmission: async () => { throw new Error("denial must not proceed"); } }).POST(request("POST", { idToken: "synthetic-token" }));
    assert.equal(response.status, 403);
    assert.match(response.headers.get("set-cookie") ?? "", /zpe_session=;/);
    assert.match(response.headers.get("set-cookie") ?? "", /Max-Age=0/);
    assert.doesNotMatch(response.headers.get("set-cookie") ?? "", /fixture-cookie/);
  }
});

test("admission denial after verified exchange also clears stale prior account", async () => {
  const response = await endpoint({ requireAdmission: async () => { throw new AppAdmissionError("APPROVED_EMAIL_MISMATCH"); } }).POST(request("POST", { idToken: "synthetic-token" }));
  assert.equal(response.status, 403);
  assert.match(response.headers.get("set-cookie") ?? "", /Max-Age=0/);
});

test("cross-origin and malformed exchanges cannot verify tokens or clear another session", async () => {
  const handlers = endpoint({ createSession: async () => { throw new Error("must not verify"); } });
  for (const input of [request("POST", { idToken: "token" }, "https://attacker.invalid"), request("POST", { idToken: "token", userId: "spoofed" })]) {
    const response = await handlers.POST(input);
    assert.ok([400, 403].includes(response.status));
    assert.equal(response.headers.get("set-cookie"), null);
  }
});

test("sign-out clears server cookie only for trusted mutation origin", async () => {
  assert.equal((await endpoint().DELETE(request("DELETE", undefined, "https://attacker.invalid"))).status, 403);
  const response = await endpoint().DELETE(request("DELETE"));
  assert.deepEqual(await response.json(), { authenticated: false, ok: true });
  assert.match(response.headers.get("set-cookie") ?? "", /Max-Age=0/);
});

test("current admission denial and provider outage stay distinct session responses", async () => {
  for (const [error, status, reason] of [[new AppAdmissionError("INACTIVE_USER"), 403, "INACTIVE_USER"], [new SessionVerificationError("AUTH_PROVIDER_UNAVAILABLE"), 503, "AUTH_PROVIDER_UNAVAILABLE"]] as const) {
    const response = await endpoint({ verifySession: async () => { throw error; } }).GET(request("GET"));
    assert.equal(response.status, status);
    assert.equal((await response.json()).reason, reason);
  }
});
