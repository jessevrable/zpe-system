import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import { isCompatibleRoleTemplateVersion, roleHasPermissions } from "../src/server/agency-setup/domain";
import { activityMetricFields, getTodayDateValue, validateActivityEntryForm } from "../src/august-mvp-shell/activity/validation";

const actor = { agencyId: "agency-one", providerUid: "admin-provider", userId: "admin-one" };
const validAssignment = { agencyId: actor.agencyId, userId: actor.userId,
  roleId: "ADMIN", status: "ACTIVE", templateVersion: 2 };
const target = { agencyId: actor.agencyId, displayName: "Target Rep",
  lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" };
const date = "2026-10-20";
const formValues = { ...Object.fromEntries(activityMetricFields.map(({ key }) => [key, ""])),
  date, calls: "12", householdDetail: "" };
const row = { id: `production-activity-target-one-${date}`, date,
  activityOwnerRep: { repId: "target-one" }, actingUser: { userId: "recorded-user" },
  householdDetail: "", editCount: 0, updatedAt: "2026-10-20T18:00:00Z",
  values: Object.fromEntries(activityMetricFields.map(({ key }) => [key, key === "calls" ? 12 : 0])),
  detailCompletion: { soldAllstatePremiumProvided: false, soldNonAllstatePremiumProvided: false,
    householdDetailProvided: false } };
const amendment = { targetRepId: "target-one", rowId: row.id,
  expectedRevision: { updatedAt: row.updatedAt, editCount: 0 }, formValues };
const creation = { targetRepId: "target-one", expectedAbsent: true, formValues };

type FixtureOptions = {
  assignment?: Record<string, unknown> | null;
  sessionRole?: string;
  actorDenied?: boolean;
  sessionDenied?: boolean;
  transactionDenied?: boolean;
  trustedOrigin?: boolean;
  target?: Record<string, unknown>;
  storedValues?: Record<string, unknown>;
  writeFailure?: { protectedReason: string; status: number };
};

/** Executes real GET/POST code with real permission/validation helpers and no live dependencies. */
function routeFixture(options: FixtureOptions = {}) {
  const calls: Array<{ kind: string; actor?: typeof actor & { authTimeSeconds?: number }; targetRepId?: string }> = [];
  const assignment = "assignment" in options ? options.assignment : validAssignment;
  class AgencySetupError extends Error { constructor(readonly reason: string) { super(reason); } }
  class AppAdmissionError extends Error {}
  class SessionVerificationError extends Error { constructor(readonly reason: string) { super(reason); } }
  class ActivityTruthWriteError extends Error {
    constructor(readonly protectedReason: string, message: string, readonly status = 409) { super(message); }
  }
  class AdminActivityTargetError extends Error {}
  const targetData = options.target ?? target;
  function reference(path: string) {
    return { path,
      collection(name: string) { return reference(`${path}/${name}`); },
      doc(id: string) { return reference(`${path}/${id}`); },
      where(field: string, operator: string, value: string) {
        assert.deepEqual([field, operator, value], ["agencyId", "==", actor.agencyId]);
        return { async get() { return { docs: [{ id: "target-one", data: () => targetData }] }; } };
      },
      async get() { return { exists: false }; },
    };
  }
  const store = {
    collection(name: string) { calls.push({ kind: "store" }); return reference(name); },
    async runTransaction<T>(operation: (transaction: unknown) => Promise<T>) {
      return operation({ async get(ref: { path: string }) {
        if (ref.path === "zpeOperationalReps/target-one") return { exists: true, data: () => targetData };
        if (ref.path.endsWith("/activityRows")) return { docs: [{ id: date, data: () => ({
          rowJson: JSON.stringify({ ...row, values: { ...row.values, ...options.storedValues } }),
        }) }] };
        return { exists: false, data: () => undefined };
      } });
    },
  };
  const persist = (kind: string) => async (input: { actor: typeof actor; targetRepId: string }) => {
    calls.push({ kind, actor: JSON.parse(JSON.stringify(input.actor)), targetRepId: input.targetRepId });
    if (options.writeFailure) throw new ActivityTruthWriteError(options.writeFailure.protectedReason,
      "Synthetic business-state protection", options.writeFailure.status);
    return { row, outcome: "saved" };
  };
  const modules: Record<string, unknown> = {
    "next/server": { NextResponse: { json: (body: unknown, init?: ResponseInit) => new Response(JSON.stringify(body), init) } },
    "../../../../server/agency-setup/domain": { isCompatibleRoleTemplateVersion, roleHasPermissions },
    "../../../../server/agency-setup/firestore-service": { AgencySetupError,
      createFirestoreAgencySetupService: () => ({ async resolveActor(providerUid: string) {
        calls.push({ kind: "resolveActor" });
        assert.equal(providerUid, actor.providerUid);
        if (options.actorDenied) throw new AgencySetupError("FORBIDDEN");
        return actor;
      } }),
      async assertActorInTransaction(_tx: unknown, _store: unknown, checkedActor: typeof actor) {
        calls.push({ kind: "transactionAuthority", actor: JSON.parse(JSON.stringify(checkedActor)) });
        if (options.transactionDenied) throw new AgencySetupError("FORBIDDEN");
      },
    },
    "../../../../server/agency-setup/deletion-guard": { DELETED_REP_IDS: "deleted-reps" },
    "../../../../server/auth/firestore-identity-store": {
      createFirestoreOperationalIdentityStore: () => ({ async findRoleAssignmentByUserId(userId: string) {
        assert.equal(userId, actor.userId); return assignment;
      } }),
    },
    "../../../../server/auth/admitted-session": { async verifyAdmittedServerSession(cookie: string) {
      calls.push({ kind: "session" });
      assert.equal(cookie, "synthetic-session-cookie");
      if (options.sessionDenied) throw new SessionVerificationError("SESSION_EXPIRED");
      return { user: { role: options.sessionRole ?? "ADMIN" }, providerUid: actor.providerUid, authTimeSeconds: 123456 };
    } },
    "../../../../server/auth/app-admission": { AppAdmissionError },
    "../../../../server/auth/session": { SessionVerificationError,
      ZPE_SESSION_COOKIE_NAME: "synthetic-session", getSessionFailureHttpStatus: () => 401 },
    "../../../../server/security/mutation-origin": { hasTrustedMutationOrigin: () => options.trustedOrigin !== false },
    "../../../../server/firebase/admin": { getFirebaseAdminFirestore: () => store },
    "../../../../server/activity/activity-truth-write": { ActivityTruthWriteError, AdminActivityTargetError,
      parseStoredRow: (input: { fields: { rowJson: { stringValue: string } } }) => JSON.parse(input.fields.rowJson.stringValue),
      persistAdminActivityAmendment: persist("amend"), persistAdminActivityCreation: persist("create") },
    "../../../../august-mvp-shell/activity/validation": { activityMetricFields, getTodayDateValue, validateActivityEntryForm },
  };
  // Exercise the real extracted reader under the same isolated provider/authority doubles.
  const sharedSource = readFileSync(resolve("src/server/activity/selected-activity-read.ts"), "utf8");
  const sharedExports: Record<string, unknown> = {};
  const sharedModules: Record<string, unknown> = {
    "server-only": {},
    "../agency-setup/firestore-service": modules["../../../../server/agency-setup/firestore-service"],
    "../agency-setup/deletion-guard": modules["../../../../server/agency-setup/deletion-guard"],
    "./activity-truth-write": modules["../../../../server/activity/activity-truth-write"],
    "../../august-mvp-shell/activity/validation": modules["../../../../august-mvp-shell/activity/validation"],
  };
  vm.runInNewContext(ts.transpileModule(sharedSource, { compilerOptions: { module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022 } }).outputText, { exports: sharedExports, require(name: string) {
    if (!(name in sharedModules)) throw new Error(`Unexpected shared read dependency: ${name}`);
    return sharedModules[name];
  } });
  modules["../../../../server/activity/selected-activity-read"] = sharedExports;
  const source = readFileSync(resolve("src/app/api/august-mvp/admin-activity/route.ts"), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  } }).outputText;
  const exports: { GET?: (request: unknown) => Promise<Response>; POST?: (request: unknown) => Promise<Response> } = {};
  vm.runInNewContext(compiled, { exports, require(name: string) {
    if (!(name in modules)) throw new Error(`Unexpected route dependency: ${name}`);
    return modules[name];
  } });
  const cookies = { get(name: string) { assert.equal(name, "synthetic-session"); return { value: "synthetic-session-cookie" }; } };
  return { calls,
    get(query = "") { return exports.GET!({ cookies, nextUrl: new URL(`https://synthetic.invalid/api/august-mvp/admin-activity${query}`) }); },
    post(body: unknown = amendment) { return exports.POST!({ cookies, json: async () => body }); },
  };
}

test("real Admin Activity GET and POST accept both compatible versions using server actor scope", async () => {
  for (const templateVersion of [1, 2]) {
    const fixture = routeFixture({ assignment: { ...validAssignment, templateVersion } });
    const list = await fixture.get();
    assert.equal(list.status, 200);
    assert.deepEqual(await list.json(), { ok: true, targets: [{ id: "target-one", displayName: target.displayName }] });
    const detail = await fixture.get("?repId=target-one");
    assert.equal(detail.status, 200);
    assert.equal((await detail.json()).rows[0].id, row.id);
    for (const body of [amendment, creation]) assert.equal((await fixture.post(body)).status, 200);
    const actions = fixture.calls.filter(({ kind }) => ["amend", "create"].includes(kind));
    assert.deepEqual(actions.map(({ kind }) => kind), ["amend", "create"]);
    for (const action of actions) {
      assert.deepEqual(action.actor, { ...actor, authTimeSeconds: 123456 });
      assert.equal(action.targetRepId, "target-one");
    }
    assert.equal(fixture.calls.filter(({ kind }) => kind === "transactionAuthority").length, 1);
  }
});

test("Admin readback preserves cents and legacy premium precision but keeps whole-count and numeric guards", async () => {
  for (const premium of [0.01, 0.49, 100, 100.25, 100.123]) {
    const fixture = routeFixture({ storedValues: { soldAllstatePremium: premium, soldNonAllstatePremium: premium } });
    const response = await fixture.get("?repId=target-one");
    assert.equal(response.status, 200, String(premium));
    const loaded = (await response.json()).rows[0];
    assert.equal(loaded.values.soldAllstatePremium, premium);
    assert.equal(loaded.values.soldNonAllstatePremium, premium);
  }
  for (const storedValues of [
    { calls: 0.5 }, { soldPolicies: Number.MAX_SAFE_INTEGER + 1 },
    { soldAllstatePremium: -0.01 }, { soldNonAllstatePremium: Number.NaN },
    { soldAllstatePremium: Number.POSITIVE_INFINITY }, { soldAllstatePremium: "1.25" },
  ]) {
    assert.notEqual((await routeFixture({ storedValues }).get("?repId=target-one")).status, 200);
  }
});

test("Admin POST preserves distinct OOO and unavailable protections instead of reporting authority revocation", async () => {
  for (const [protectedReason, status] of [["ACTIVITY_DAY_OOO", 409], ["ACTIVITY_AVAILABILITY_UNAVAILABLE", 503]] as const) {
    for (const body of [creation, amendment]) {
      const response = await routeFixture({ writeFailure: { protectedReason, status } }).post(body);
      assert.equal(response.status, status);
      assert.equal((await response.json()).protectedReason, protectedReason);
    }
  }
});

test("real route denies malformed or unknown assignment versions before data access or writes", async () => {
  for (const templateVersion of [undefined, null, 0, 3, "1", {}, []]) {
    const fixture = routeFixture({ assignment: { ...validAssignment, templateVersion } });
    assert.equal((await fixture.get("?repId=target-one")).status, 403);
    assert.equal((await fixture.post()).status, 403);
    assert.ok(fixture.calls.every(({ kind }) => ["session", "resolveActor"].includes(kind)));
  }
});

test("real route keeps current role, identity, assignment and agency denials", async () => {
  const denied: FixtureOptions[] = [
    { sessionRole: "REP" }, { actorDenied: true }, { assignment: null },
    { assignment: { ...validAssignment, userId: "other-admin" } },
    { assignment: { ...validAssignment, agencyId: "other-agency" } },
    { assignment: { ...validAssignment, roleId: "REP" } },
    { assignment: { ...validAssignment, status: "INACTIVE" } },
  ];
  for (const options of denied) {
    const fixture = routeFixture(options);
    assert.equal((await fixture.get()).status, 403);
    assert.equal((await fixture.post()).status, 403);
    assert.ok(fixture.calls.every(({ kind }) => ["session", "resolveActor"].includes(kind)));
  }
  const expired = routeFixture({ sessionDenied: true });
  assert.equal((await expired.get()).status, 401);
  assert.equal((await expired.post()).status, 401);
  assert.ok(expired.calls.every(({ kind }) => kind === "session"));
});

test("real POST rejects asserted actor or authority fields and untrusted origins before authentication", async () => {
  for (const field of ["actor", "actorUserId", "userId", "providerUid", "agencyId", "role", "capabilities", "templateVersion"]) {
    const fixture = routeFixture();
    assert.equal((await fixture.post({ ...amendment, [field]: "asserted-by-client" })).status, 400);
    assert.deepEqual(fixture.calls, []);
  }
  const untrusted = routeFixture({ trustedOrigin: false });
  assert.equal((await untrusted.post()).status, 403);
  assert.deepEqual(untrusted.calls, []);
  const query = routeFixture();
  assert.equal((await query.get("?repId=target-one&agencyId=other-agency")).status, 400);
  assert.ok(query.calls.every(({ kind }) => ["session", "resolveActor"].includes(kind)));
});

test("compatible legacy route retains transactional revocation and eligible-target read fences", async () => {
  const revoked = routeFixture({ assignment: { ...validAssignment, templateVersion: 1 }, transactionDenied: true });
  assert.equal((await revoked.get("?repId=target-one")).status, 403);
  for (const targetPatch of [{ agencyId: "other-agency" }, { lifecycleStatus: "INACTIVE" }, { operationalStatus: "TEST" }]) {
    const fixture = routeFixture({ assignment: { ...validAssignment, templateVersion: 1 }, target: { ...target, ...targetPatch } });
    assert.equal((await fixture.get("?repId=target-one")).status, 403);
    assert.deepEqual((await (await fixture.get()).json()).targets, []);
    assert.ok(fixture.calls.every(({ kind }) => !["amend", "create"].includes(kind)));
  }
});
