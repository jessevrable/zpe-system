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
const { readAppWorkspaceSession } = testRequire("../src/server/auth/app-workspace") as typeof import("../src/server/auth/app-workspace");
const { AgencySetupError } = testRequire("../src/server/agency-setup/firestore-service") as typeof import("../src/server/agency-setup/firestore-service");

const authTimeSeconds = 2_000_000_000;
const facts = { providerUid: "fixture-uid", authTimeSeconds, emailVerified: true, signInProvider: "google.com", verifiedEmail: "fixture@example.com" };
const noDeletedProviderCutoff = async () => undefined;
const noDeletedEmailCutoff = async () => undefined;
const user: OperationalUser = { id: "fixture-user", providerUid: facts.providerUid, displayName: "Stored Admin", approvedEmail: facts.verifiedEmail, agencyId: "fixture-agency", status: "ACTIVE", operationalStatus: "OPERATIONAL", role: "ADMIN", accessSetting: "READY_FOR_FIRST_SIGN_IN", draft: false };
function store(current: OperationalUser = user): OperationalIdentityStore {
  return {
    async findUsersByProviderUid(uid) { return uid === current.providerUid ? [current] : []; },
    async findMappingsByUserId() { throw new Error("Admin admission must not read Rep mappings"); },
    async findRepById() { throw new Error("Admin admission must not read Rep records"); },
  };
}
function auth(overrides: Partial<FirebaseSessionAuth> = {}): FirebaseSessionAuth {
  const decoded = { uid: facts.providerUid, auth_time: authTimeSeconds, email: facts.verifiedEmail, email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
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

test("a malformed second assignment read cannot regain Admin capabilities through a default version", async () => {
  const rights = ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY", "EDIT_OFFICIAL_REP_GOALS",
    "ASSIGN_PERFORMANCE_POSITION_TO_REP", "MANAGE_AGENCY_GOALS", "MANAGE_PERFORMANCE_POSITIONS",
    "MANAGE_AGENCY_HOLIDAY_LIST"];
  for (const templateVersion of [undefined, null, 0, 3, "1", 1, 2]) {
    // The first actor check succeeded; the later projection read must validate
    // its own version rather than accepting the resolver's omitted default.
    const result = await readAppWorkspaceSession("fixture-cookie", {
      verifySession: async () => ({ ok: true, user, email: facts.verifiedEmail, providerUid: facts.providerUid }),
      setupService: () => ({ async resolveActor() {
        return { agencyId: user.agencyId, providerUid: facts.providerUid, userId: user.id };
      } }),
      identityStore: () => ({ ...store(), async findRoleAssignmentByUserId() {
        return { userId: user.id, agencyId: user.agencyId, roleId: "ADMIN", status: "ACTIVE", templateVersion } as never;
      } }),
    });
    assert.ok(result.ok);
    const capabilities = result.context.capabilities;
    if (templateVersion === 1 || templateVersion === 2)
      assert.ok(rights.every((right) => capabilities.includes(right)), `compatible version ${templateVersion}`);
    else assert.deepEqual(capabilities, [], `invalid version ${String(templateVersion)}`);
  }
});

test("absent session fails before any provider/store initialization", async () => {
  await assert.rejects(() => verifyAdmittedServerSession(undefined), (error) => error instanceof SessionVerificationError && error.reason === "MISSING_SESSION");
});

test("existing cookie checks revocation then current allowed-user state on every request", async () => {
  let checks = 0;
  const dependencies = { auth: auth({ async verifySessionCookie(_cookie, revoked) { assert.equal(revoked, true); checks++; return { uid: facts.providerUid, auth_time: authTimeSeconds, email: facts.verifiedEmail, email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken; } }), store: store(), readDeletedProviderCutoff: noDeletedProviderCutoff, readDeletedEmailCutoff: noDeletedEmailCutoff };
  assert.equal((await verifyAdmittedServerSession("cookie", dependencies)).user.displayName, "Stored Admin");
  await assert.rejects(() => verifyAdmittedServerSession("cookie", { ...dependencies, store: store({ ...user, status: "INACTIVE" }) }), (error) => error instanceof AppAdmissionError && error.reason === "INACTIVE_USER");
  await assert.rejects(() => verifyAdmittedServerSession("cookie", { ...dependencies, store: store({ ...user, approvedEmail: "different@example.com" }) }), (error) => error instanceof AppAdmissionError && error.reason === "APPROVED_EMAIL_MISMATCH");
  assert.equal(checks, 3);
});

test("expired/revoked cookies are rejected before operational records are read", async () => {
  await assert.rejects(() => verifyAdmittedServerSession("cookie", { auth: auth({ async verifySessionCookie() { throw { code: "auth/session-cookie-revoked" }; } }), store: store(), readDeletedProviderCutoff: noDeletedProviderCutoff, readDeletedEmailCutoff: noDeletedEmailCutoff }), (error) => error instanceof SessionVerificationError && error.reason === "INVALID_OR_EXPIRED_SESSION");
});

test("a deleted provider requires a new Google authentication event before admission", async () => {
  let admittedReads = 0;
  const identityStore = {
    ...store(),
    async findUsersByProviderUid(uid: string) { admittedReads++; return store().findUsersByProviderUid(uid); },
  };
  const dependencies = {
    auth: auth(), store: identityStore,
    readDeletedProviderCutoff: async () => authTimeSeconds,
    readDeletedEmailCutoff: noDeletedEmailCutoff,
  };
  await assert.rejects(() => verifyAdmittedServerSession("old-cookie", dependencies),
    (error) => error instanceof AppAdmissionError && error.reason === "SESSION_PREDATES_ACCOUNT_RECREATION");
  assert.equal(admittedReads, 0);

  const freshAuth = auth({ async verifySessionCookie() {
    return { uid: facts.providerUid, auth_time: authTimeSeconds + 1, email: facts.verifiedEmail,
      email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
  } });
  assert.equal((await verifyAdmittedServerSession("fresh-cookie", { ...dependencies, auth: freshAuth })).user.id, user.id);
  assert.equal(admittedReads, 1);

  const missingAuthTime = auth({ async verifySessionCookie() {
    return { uid: facts.providerUid, email: facts.verifiedEmail,
      email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
  } });
  await assert.rejects(() => verifyAdmittedServerSession("missing-auth-time", { ...dependencies, auth: missingAuthTime }),
    (error) => error instanceof AppAdmissionError && error.reason === "SESSION_PREDATES_ACCOUNT_RECREATION");
  assert.equal(admittedReads, 1);
});

test("a deleted unlinked email blocks an old session after that email is reused", async () => {
  const emails: string[] = [];
  const dependencies = {
    auth: auth(),
    store: store({ ...user, approvedEmail: "  FIXTURE@EXAMPLE.COM " }),
    readDeletedProviderCutoff: noDeletedProviderCutoff,
    readDeletedEmailCutoff: async (email: string) => {
      emails.push(email);
      return authTimeSeconds;
    },
  };
  await assert.rejects(() => verifyAdmittedServerSession("old-cookie", dependencies),
    (error) => error instanceof AppAdmissionError && error.reason === "SESSION_PREDATES_ACCOUNT_RECREATION");
  assert.deepEqual(emails, ["fixture@example.com"]);

  const freshAuth = auth({ async verifySessionCookie() {
    return { uid: facts.providerUid, auth_time: authTimeSeconds + 1, email: facts.verifiedEmail,
      email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
  } });
  assert.equal((await verifyAdmittedServerSession("fresh-cookie", { ...dependencies, auth: freshAuth })).user.id, user.id);

  const missingAuthTime = auth({ async verifySessionCookie() {
    return { uid: facts.providerUid, email: facts.verifiedEmail,
      email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
  } });
  await assert.rejects(() => verifyAdmittedServerSession("missing-auth-time", { ...dependencies, auth: missingAuthTime }),
    (error) => error instanceof AppAdmissionError && error.reason === "SESSION_PREDATES_ACCOUNT_RECREATION");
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
    setupService: () => ({ async bindFirstSignIn(identity) { assert.equal(identity.authTimeSeconds, authTimeSeconds); steps.push("allowed-first-sign-in"); return "LINKED"; }, async resolveActor() { throw new Error("unused"); } }),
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

test("first sign-in cutoff rejection clears an existing cookie and never admits the account", async () => {
  const response = await endpoint({
    setupService: () => ({ async bindFirstSignIn(identity) {
      assert.equal(identity.authTimeSeconds, authTimeSeconds);
      return "SESSION_TOO_OLD";
    }, async resolveActor() { throw new Error("unused"); } }),
    requireAdmission: async () => { throw new Error("cutoff rejection must not reach admission"); },
  }).POST(request("POST", { idToken: "old-synthetic-token" }));
  assert.equal(response.status, 403);
  assert.equal((await response.json()).reason, "SESSION_PREDATES_ACCOUNT_RECREATION");
  assert.match(response.headers.get("set-cookie") ?? "", /Max-Age=0/);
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

test("signed allowed REP with missing or inactive mapping remains on the same denied Login/API decision", async () => {
  const repUser = { ...user, role: "REP" as const };
  for (const mappings of [[], [{ id: "fixture-mapping", userId: user.id, repId: "rep-fixture", agencyId: user.agencyId, active: false, primary: true, status: "INACTIVE" as const }]]) {
    const repStore = { ...store(repUser), async findMappingsByUserId() { return mappings; } };
    const dependencies = {
      verifySession: (cookie: string | undefined) => verifyAdmittedServerSession(cookie, { auth: auth(), store: repStore, readDeletedProviderCutoff: noDeletedProviderCutoff, readDeletedEmailCutoff: noDeletedEmailCutoff }),
      identityStore: () => repStore,
      setupService: () => ({ async bindFirstSignIn() { return "ALREADY_BOUND" as const; }, async resolveActor() { throw new Error("REP must not become Admin"); } }),
    };
    const page = await readAppWorkspaceSession("signed-fixture-cookie", dependencies);
    assert.equal(page.ok, false);
    if (!page.ok) assert.equal(page.reason, mappings.length === 0 ? "NO_ACTIVE_PRIMARY_MAPPING" : "INACTIVE_MAPPING");
    const response = await endpoint(dependencies).GET(request("GET"));
    assert.equal(response.status, 403);
    assert.equal((await response.json()).reason, page.ok ? "unexpected workspace" : page.reason);
  }
});

test("signed allowed Admin with denied actor stays on Login rather than looping back to app", async () => {
  const dependencies = {
    verifySession: (cookie: string | undefined) => verifyAdmittedServerSession(cookie, { auth: auth(), store: store(), readDeletedProviderCutoff: noDeletedProviderCutoff, readDeletedEmailCutoff: noDeletedEmailCutoff }),
    identityStore: () => store(),
    setupService: () => ({ async bindFirstSignIn() { return "ALREADY_BOUND" as const; }, async resolveActor() { throw new AgencySetupError("FORBIDDEN"); } }),
  };
  const page = await readAppWorkspaceSession("signed-fixture-cookie", dependencies);
  assert.deepEqual(page, { ok: false, reason: "ADMIN_ACCESS_REQUIRED", status: 403, authenticated: true });
  const response = await endpoint(dependencies).GET(request("GET"));
  assert.equal(response.status, 403);
  assert.equal((await response.json()).reason, "ADMIN_ACCESS_REQUIRED");
});

test("first-sign-in identity conflict clears prior cookie and returns a verified 409 denial", async () => {
  const response = await endpoint({ setupService: () => ({ async bindFirstSignIn() { throw new AgencySetupError("FIRST_SIGN_IN_CONFLICT"); }, async resolveActor() { throw new Error("unused"); } }) }).POST(request("POST", { idToken: "synthetic-token" }));
  assert.equal(response.status, 409);
  assert.deepEqual(await response.json(), { authenticated: true, ok: false, reason: "FIRST_SIGN_IN_NOT_ALLOWED" });
  assert.match(response.headers.get("set-cookie") ?? "", /Max-Age=0/);
});
