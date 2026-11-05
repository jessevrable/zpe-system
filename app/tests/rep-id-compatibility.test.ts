import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { DecodedIdToken } from "firebase-admin/auth";
import { resolveAuthenticatedPersonalRepContext } from "../src/auth/personal-rep-context";
import type { AuthSessionState } from "../src/auth/auth-session";
import { getActivityRepositorySessionKey } from "../src/august-mvp-shell/activity/activity-request-lifetime";
import { buildPersonalProgressModel } from "../src/august-mvp-shell/stats/personal-progress";
import { homeFixtureActivityRow } from "./fixtures/login-home-fixtures";
import { REP_CAPABILITIES, type OperationalIdentityStore, type OperationalUser, type OperationalRep, type OperationalUserRepMapping } from "../src/server/auth/operational-identity";
import type { FirebaseSessionAuth } from "../src/server/auth/session";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const { readAppWorkspaceSession } = testRequire("../src/server/auth/app-workspace") as typeof import("../src/server/auth/app-workspace");
const { verifyAdmittedServerSession } = testRequire("../src/server/auth/admitted-session") as typeof import("../src/server/auth/admitted-session");

// Synthetic Firestore-shaped auto IDs only; no SDK provider, account or database access.
const firstRepId = "Q7m3Xb9Kp2Nc5Vz8Ra1D";
const secondRepId = "T8v4Nz2Rm6Qa9Xp3Ls5C";
const user: OperationalUser = {
  id: "U4r8Jq2Hs6Wt9Fn3Ld5A", providerUid: "synthetic-provider-uid", displayName: "Prepared Fixture Rep",
  approvedEmail: "prepared-fixture@example.invalid", agencyId: "A3h7Ks1Vp5Zd9Qn2Bt6C", status: "ACTIVE",
  operationalStatus: "OPERATIONAL", role: "REP", accessSetting: "READY_FOR_FIRST_SIGN_IN", draft: false,
};
const rep: OperationalRep = { id: firstRepId, displayName: user.displayName, agencyId: user.agencyId,
  lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL", hireDate: "2026-01-01" };
const mapping: OperationalUserRepMapping = { id: "M6c2Yv8Rq4Xs1Np5Da9K", userId: user.id, repId: rep.id, agencyId: user.agencyId, status: "ACTIVE", active: true, primary: true };
function dependencies(currentUser = user, currentReps: OperationalRep[] = [rep], mappings: OperationalUserRepMapping[] = [mapping]) {
  const store: OperationalIdentityStore = {
    async findUsersByProviderUid(uid) { return uid === currentUser.providerUid ? [currentUser] : []; },
    async findMappingsByUserId() { return mappings; },
    async findRepById(id) { return currentReps.find((candidate) => candidate.id === id); },
  };
  const decoded = { uid: user.providerUid, email: user.approvedEmail, email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
  const auth: FirebaseSessionAuth = {
    async verifySessionCookie(_cookie, revoked) { assert.equal(revoked, true); return decoded; },
    async verifyIdToken() { throw new Error("Provider exchange is not used by this fixture"); },
    async createSessionCookie() { throw new Error("Cookie issuance is not used by this fixture"); },
  };
  return {
    verifySession: (cookie: string | undefined) => verifyAdmittedServerSession(cookie, {
      auth,
      store,
      readDeletedProviderCutoff: async () => undefined,
      readDeletedEmailCutoff: async () => undefined,
    }),
    identityStore: () => store,
    setupService: () => ({ async resolveActor(): Promise<never> { throw new Error("REP cannot use an Admin actor"); } }),
  };
}
function session(repId = firstRepId): AuthSessionState {
  return { kind: "authenticated", context: { role: "REP", scope: "OWN_REP", capabilities: REP_CAPABILITIES,
    user: { id: user.id, agencyId: user.agencyId, displayName: user.displayName, email: user.approvedEmail! }, rep: { id: repId, displayName: rep.displayName } } };
}

test("valid opaque and legacy Rep IDs survive the actual server-to-personal handoff without renaming", async () => {
  for (const id of [firstRepId, secondRepId, "rep-existing-history"]) {
    const workspace = await readAppWorkspaceSession("synthetic-cookie", dependencies(user, [{ ...rep, id }], [{ ...mapping, repId: id }]));
    assert.equal(workspace.ok, true);
    if (!workspace.ok) throw new Error("Fixture workspace did not resolve");
    const personal = resolveAuthenticatedPersonalRepContext({ kind: "authenticated", context: workspace.context });
    assert.equal(personal.kind, "resolved");
    if (personal.kind !== "resolved") throw new Error("Fixture personal context did not resolve");
    assert.equal(personal.context.rep.id, id);
    assert.equal(personal.context.userId, user.id);
    assert.equal(personal.context.agencyId, user.agencyId);
  }
});

test("the client projection preserves exact admitted identity strings and trims only the label", () => {
  const input = session(" Opaque.History-ID ");
  if (input.kind !== "authenticated" || input.context.role !== "REP") throw new Error("Invalid fixture");
  input.context.user.id = " Historical User "; input.context.user.agencyId = " Historical Agency ";
  input.context.rep.displayName = "  Display Label  ";
  const result = resolveAuthenticatedPersonalRepContext(input);
  assert.deepEqual(result, { kind: "resolved", context: { userId: " Historical User ", agencyId: " Historical Agency ", rep: { id: " Opaque.History-ID ", displayName: "Display Label" } } });
});

test("missing, non-string, blank and wrong-scope personal contexts fail closed without throwing", () => {
  const valid = session();
  if (valid.kind !== "authenticated") throw new Error("Invalid fixture");
  const malformed: unknown[] = [
    { kind: "authenticated", context: undefined },
    { ...valid, context: { ...valid.context, rep: undefined } },
    { ...valid, context: { ...valid.context, user: undefined } },
    { ...valid, context: { ...valid.context, scope: "AGENCY" } },
    ...[undefined, null, 17, "", "   "].flatMap((value) => [
      { ...valid, context: { ...valid.context, rep: { id: value, displayName: "Fixture" } } },
      { ...valid, context: { ...valid.context, rep: { id: firstRepId, displayName: value } } },
      { ...valid, context: { ...valid.context, user: { ...valid.context.user, id: value } } },
      { ...valid, context: { ...valid.context, user: { ...valid.context.user, agencyId: value } } },
    ]),
  ];
  for (const input of malformed) assert.equal(resolveAuthenticatedPersonalRepContext(input as AuthSessionState).kind, "protected");
  for (const input of [{ kind: "loading" }, { kind: "anonymous" }, { kind: "protected" }, { kind: "authenticated", context: { ...valid.context, role: "ADMIN" } }]) {
    assert.equal(resolveAuthenticatedPersonalRepContext(input as AuthSessionState).kind, "protected");
  }
});

test("opaque IDs retain exact current-user, agency, mapping and lifecycle denials", async () => {
  const cases: Array<[ReturnType<typeof dependencies>, string]> = [
    [dependencies({ ...user, status: "INACTIVE" }), "INACTIVE_USER"],
    [dependencies({ ...user, operationalStatus: "TEST" }), "TEST_USER"],
    [dependencies({ ...user, approvedEmail: "different@example.invalid" }), "APPROVED_EMAIL_MISMATCH"],
    [dependencies({ ...user, providerUid: "other-provider" }), "UNKNOWN_PROVIDER_UID"],
    [dependencies({ ...user, role: "MANAGER" }), "ROLE_SURFACE_UNAVAILABLE"],
    [dependencies(user, [rep], []), "NO_ACTIVE_PRIMARY_MAPPING"],
    [dependencies(user, [rep], [{ ...mapping, userId: "other-user" }]), "AGENCY_MISMATCH"],
    [dependencies(user, [rep], [{ ...mapping, agencyId: "other-agency" }]), "AGENCY_MISMATCH"],
    [dependencies(user, [{ ...rep, agencyId: "other-agency" }]), "AGENCY_MISMATCH"],
    [dependencies(user, [rep], [{ ...mapping, repId: secondRepId }]), "MISSING_REP"],
    [dependencies(user, [rep], [{ ...mapping, active: false }]), "INACTIVE_MAPPING"],
    [dependencies(user, [rep], [mapping, { ...mapping, id: "second-mapping" }]), "MULTIPLE_ACTIVE_PRIMARY_MAPPINGS"],
    ...(["PENDING", "INACTIVE", "ARCHIVED"] as const).map((lifecycleStatus): [ReturnType<typeof dependencies>, string] => [dependencies(user, [{ ...rep, lifecycleStatus }]), "INACTIVE_REP"]),
    [dependencies(user, [{ ...rep, operationalStatus: "TEST" }]), "TEST_REP"],
  ];
  for (const [deps, reason] of cases) {
    const result = await readAppWorkspaceSession("synthetic-cookie", deps);
    assert.equal(result.ok, false, reason);
    if (!result.ok) assert.equal(result.reason, reason);
  }
});

test("changed current mapping selects the new opaque identity without carrying the prior Rep context", async () => {
  const mappings = [{ ...mapping }];
  const deps = dependencies(user, [rep, { ...rep, id: secondRepId, displayName: "Second Fixture Rep" }], mappings);
  const first = await readAppWorkspaceSession("synthetic-cookie", deps);
  mappings[0] = { ...mapping, repId: secondRepId };
  const second = await readAppWorkspaceSession("synthetic-cookie", deps);
  assert.equal(first.ok, true); assert.equal(second.ok, true);
  if (!first.ok || !second.ok) throw new Error("Invalid fixture");
  const before = { kind: "authenticated" as const, context: first.context };
  const after = { kind: "authenticated" as const, context: second.context };
  const personal = resolveAuthenticatedPersonalRepContext(after);
  assert.equal(personal.kind === "resolved" && personal.context.rep.id, secondRepId);
  assert.notEqual(getActivityRepositorySessionKey(before), getActivityRepositorySessionKey(after));
  assert.equal(first.context.role === "REP" && first.context.rep.id, firstRepId);
});

test("opaque personal identity reads only its own Activity rows and preserves missing versus zero", () => {
  const zero = { ...homeFixtureActivityRow, values: { ...homeFixtureActivityRow.values, policyQuotes: 1 } };
  const own = { ...zero, id: "opaque-own-row", activityOwnerRep: { repId: firstRepId, displayName: rep.displayName } };
  const other = { ...zero, id: "opaque-other-row", activityOwnerRep: { repId: secondRepId, displayName: "Other Fixture" }, values: { ...zero.values, calls: 999 } };
  const input = { now: new Date("2026-10-14T17:00:00Z"), dailyGoals: [], goal: undefined, activityReadState: { kind: "available" as const }, repId: firstRepId };
  const populated = buildPersonalProgressModel({ ...input, rows: [own, other] });
  const missing = buildPersonalProgressModel({ ...input, rows: [other] });
  assert.equal(populated.todayRow?.id, own.id);
  assert.equal(populated.todayRow?.values.calls, 0);
  assert.deepEqual(populated.monthRows.map((row) => row.id), [own.id]);
  assert.equal(missing.todayRow, undefined);
  assert.equal(missing.monthRows.length, 0);
});
