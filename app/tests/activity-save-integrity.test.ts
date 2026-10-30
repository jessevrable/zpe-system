import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test, { mock } from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import { NextRequest } from "next/server";
import {
  createInitialActivityFormValues, validateActivityEntryForm, activityRowToFormValues,
} from "../src/august-mvp-shell/activity/validation";
import { buildPersonalProgressModel } from "../src/august-mvp-shell/stats/personal-progress";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";
import type { RepId } from "../src/august-mvp-shell/mvp-setup/types";
import { getActiveCompetitionStandingsModel } from "../src/august-mvp-shell/leaderboard/standings";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const writer = import("../src/server/activity/activity-truth-write");

type Data = Record<string, unknown>;
type Ref = { path: string; query?: boolean; field?: string; value?: unknown };
class MemoryStore {
  data = new Map<string, Data>();
  identityData = new Map<string, Data>();
  queue = Promise.resolve();
  fail: "second-set" | "before-commit" | "lost-response" | undefined;
  retryCallback = false;
  committed = 0;
  doc(path: string): Ref { return { path }; }
  snapshot() { return JSON.stringify({ rows: [...this.data], identity: [...this.identityData] }); }
  async runTransaction<T>(callback: (transaction: {
    get: (ref: Ref) => Promise<{ id: string; exists: boolean; data: () => Data | undefined; docs?: { id: string; data: () => Data }[] }>;
    set: (ref: Ref, data: Data) => void;
    create: (ref: Ref, data: Data) => void;
    update: (ref: Ref, data: Data) => void;
  }) => Promise<T>): Promise<T> {
    let release!: () => void;
    const prior = this.queue;
    this.queue = new Promise<void>((resolve) => { release = resolve; });
    await prior;
    try {
      const attempt = async () => {
        const pending: [string, Data, "set" | "create" | "update"][] = [];
        const result = await callback({
          get: async (ref) => {
            if (ref.query) return { id: "", exists: false, data: () => undefined,
              docs: [...this.data, ...this.identityData]
                .filter(([path, data]) => path.startsWith(`${ref.path}/`) &&
                  !path.slice(ref.path.length + 1).includes("/") &&
                  (!ref.field || data[ref.field] === ref.value))
                .map(([path, data]) => ({ id: path.slice(ref.path.length + 1), data: () => data })) };
            return { id: ref.path.slice(ref.path.lastIndexOf("/") + 1),
              exists: this.data.has(ref.path) || this.identityData.has(ref.path),
              data: () => this.data.get(ref.path) ?? this.identityData.get(ref.path) };
          },
          set: (ref, data) => {
            if (this.fail === "second-set" && pending.length === 1) throw new Error("synthetic trace failure");
            pending.push([ref.path, structuredClone(data), "set"]);
          },
          create: (ref, data) => pending.push([ref.path, structuredClone(data), "create"]),
          update: (ref, data) => pending.push([ref.path, structuredClone(data), "update"]),
        });
        return { pending, result };
      };
      if (this.retryCallback) { await attempt(); this.retryCallback = false; }
      const { pending, result } = await attempt();
      if (this.fail === "before-commit") throw new Error("synthetic transaction failure");
      const pendingData = new Map(this.data), pendingIdentity = new Map(this.identityData);
      for (const [path, data, operation] of pending) {
        const target = path.startsWith("zpeFirstActivityTruthSliceReps/") ? pendingData : pendingIdentity;
        const exists = pendingData.has(path) || pendingIdentity.has(path);
        if (operation === "create" && exists) throw new Error("create target already exists");
        if (operation === "update" && !exists) throw new Error("update target was deleted");
        target.set(path, operation === "update" ? { ...target.get(path), ...data } : data);
      }
      this.data = pendingData; this.identityData = pendingIdentity;
      this.committed += pending.length;
      if (this.fail === "lost-response") throw new Error("synthetic response lost after commit");
      return result;
    } finally { release(); }
  }
}

const now = new Date("2026-10-13T17:00:00.000Z");
function parsed(calls = "12", sai = "2", premium = "200") {
  const result = validateActivityEntryForm({
    ...createInitialActivityFormValues("2026-10-13"), calls, soldAllstateItems: sai,
    talkTimeMinutes: "20", soldAllstatePremium: premium,
  }, now);
  assert.equal(result.valid, true);
  if (!result.valid) throw new Error("Invalid synthetic fixture");
  return result.parsed;
}
async function save(store: MemoryStore, repId: RepId = "rep-jordan", options: {
  calls?: string; sai?: string; premium?: string; actionType?: "CREATE" | "UPDATE"; timestamp?: string;
  expectedRevision?: Pick<ActivityOfficialRow, "updatedAt" | "editCount">;
} = {}) {
  const rowPath = `zpeFirstActivityTruthSliceReps/${repId}/activityRows/2026-10-13`;
  const stored = store.data.get(rowPath)?.rowJson;
  const currentRow = typeof stored === "string" ? JSON.parse(stored) as ActivityOfficialRow : undefined;
  return (await writer).persistActivityTruthWrite({
    store: store as unknown as Firestore,
    rowPath,
    tracePath: (id) => `zpeFirstActivityTruthSliceReps/${repId}/activityRows/2026-10-13/activityTrace/${id}`,
    actor: { id: repId === "rep-jordan" ? "user-jordan" : "user-taylor", displayName: repId },
    ownerRep: { id: repId, displayName: repId },
    identity: { kind: "B075_SMOKE" },
    parsed: parsed(options.calls, options.sai, options.premium),
    actionType: options.actionType ?? "CREATE",
    expectedRevision: options.actionType === "UPDATE"
      ? options.expectedRevision ?? (currentRow && { updatedAt: currentRow.updatedAt, editCount: currentRow.editCount })
      : undefined,
    timestamp: options.timestamp ?? "2026-10-13T12:00:00.000Z",
  });
}

test("date eligibility rejects tomorrow in the same month and preserves previous-two-month boundary", () => {
  for (const [date, valid] of [
    ["2026-10-13", true], ["2026-10-14", false], ["2026-08-01", true],
    ["2026-07-31", false], ["2026-11-01", false], ["2026-02-30", false],
  ] as const) {
    assert.equal(validateActivityEntryForm(createInitialActivityFormValues(date), now).valid, valid, date);
  }
  const endOfDay = new Date("2026-11-01T04:59:00.000Z");
  assert.equal(validateActivityEntryForm(createInitialActivityFormValues("2026-10-31"), endOfDay).valid, true);
  const nextDay = new Date("2026-11-01T05:00:00.000Z");
  assert.equal(validateActivityEntryForm(createInitialActivityFormValues("2026-11-02"), nextDay).valid, false);
  assert.equal(validateActivityEntryForm(createInitialActivityFormValues("2026-09-01"), nextDay).valid, true);
  assert.equal(validateActivityEntryForm(createInitialActivityFormValues("2026-08-31"), nextDay).valid, false);
});

test("row and accepted trace commit together with unchanged downstream exclusions", async () => {
  const store = new MemoryStore();
  const standings = JSON.stringify(getActiveCompetitionStandingsModel());
  const { row, trace } = await save(store);
  assert.equal(store.data.size, 2);
  assert.equal(trace.rowId, row.id);
  assert.equal(trace.productionAuditStorage, true);
  for (const key of ["feedsLeaderboard", "feedsCompetitionStandings", "feedsOperatingOverviewOfficialMetrics",
    "feedsReportsOrExports", "feedsCompensation", "feedsCrmOrAllstate", "sharedVisibleActivityState"] as const) {
    assert.equal(row[key], false, key);
  }
  assert.equal(JSON.stringify(getActiveCompetitionStandingsModel()), standings);
});

test("premium cents survive persistence, retry, cent-only update and reconstructable audit", async () => {
  const store = new MemoryStore();
  const first = await save(store, "rep-jordan", { premium: "100.25" });
  const rowPath = "zpeFirstActivityTruthSliceReps/rep-jordan/activityRows/2026-10-13";
  const reloaded = (await writer).parseStoredRow({ fields: {
    rowJson: { stringValue: String(store.data.get(rowPath)?.rowJson) },
  } });
  assert.equal(reloaded.values.soldAllstatePremium, 100.25);
  assert.equal(activityRowToFormValues(reloaded).soldAllstatePremium, "100.25");
  const originalTrace = JSON.stringify(first.trace);
  assert.match(first.trace.newValueSummary ?? "", /Allstate premium 100\.25/);
  const writes = store.committed;
  const retry = await save(store, "rep-jordan", { premium: "100.2500", timestamp: "2026-10-13T12:01:00.000Z" });
  assert.equal(retry.trace.id, first.trace.id);
  assert.equal(store.committed, writes);
  const edited = await save(store, "rep-jordan", { premium: "100.26", actionType: "UPDATE",
    timestamp: "2026-10-13T12:02:00.000Z" });
  assert.equal(edited.row.values.soldAllstatePremium, 100.26);
  assert.equal(edited.row.editCount, 1);
  assert.match(edited.trace.priorValueSummary ?? "", /Allstate premium 100\.25/);
  assert.match(edited.trace.newValueSummary ?? "", /Allstate premium 100\.26/);
  assert.equal(JSON.stringify(first.trace), originalTrace);
  assert.equal(first.row.values.soldAllstatePremium, 100.25);
  assert.equal(store.data.size, 3);
});

for (const fail of ["second-set", "before-commit"] as const) {
  test(`transaction ${fail} preserves both prior row and audit history`, async () => {
    const store = new MemoryStore();
    await save(store);
    const before = store.snapshot();
    store.fail = fail;
    await assert.rejects(() => save(store, "rep-jordan", { calls: "14", actionType: "UPDATE" }));
    assert.equal(store.snapshot(), before);
  });
}

test("lost response after commit then identical retry returns the original row and trace", async () => {
  const store = new MemoryStore();
  store.fail = "lost-response";
  await assert.rejects(() => save(store));
  assert.equal(store.data.size, 2);
  const committed = store.committed;
  store.fail = undefined;
  const retry = await save(store, "rep-jordan", { timestamp: "2026-10-13T12:01:00.000Z" });
  assert.equal(retry.row.editCount, 0);
  assert.equal(retry.row.updatedAt, "2026-10-13T12:00:00.000Z");
  assert.equal(store.committed, committed);
  assert.equal(store.data.size, 2);
});

test("repeated and concurrent identical saves create one rep/date row and one trace", async () => {
  const store = new MemoryStore();
  const results = await Promise.all([save(store), save(store), save(store)]);
  assert.equal(store.data.size, 2);
  assert.equal(new Set(results.map((result) => result.trace.id)).size, 1);
  assert.equal(results.every((result) => result.row.editCount === 0), true);
});

test("transaction callback retry commits only one row and accepted trace", async () => {
  const store = new MemoryStore();
  store.retryCallback = true;
  await save(store);
  assert.equal(store.committed, 2);
  assert.equal(store.data.size, 2);
});

test("valid edit preserves created time and reconstructable prior/new summaries", async () => {
  const store = new MemoryStore();
  const first = await save(store);
  const edited = await save(store, "rep-jordan", {
    calls: "18", sai: "3", actionType: "UPDATE", timestamp: "2026-10-13T12:02:00.000Z",
  });
  assert.equal(edited.row.id, first.row.id);
  assert.equal(edited.row.createdAt, first.row.createdAt);
  assert.equal(edited.row.editCount, 1);
  assert.match(edited.trace.priorValueSummary ?? "", /calls 12/);
  assert.match(edited.trace.newValueSummary ?? "", /calls 18/);
  assert.equal(edited.trace.actionType, "UPDATE");
  assert.equal(store.data.size, 3);
  const retry = await save(store, "rep-jordan", { calls: "18", sai: "3", actionType: "UPDATE" });
  assert.equal(retry.row.editCount, 1);
  assert.equal(store.data.size, 3);
});

test("missing row update stays missing rather than producing an accepted zero row", async () => {
  const store = new MemoryStore();
  await assert.rejects(() => save(store, "rep-jordan", { actionType: "UPDATE" }),
    (error: unknown) => (error as { protectedReason?: string }).protectedReason === "MISSING_ACTIVITY_ROW");
  assert.equal(store.data.size, 0);
});

test("CREATE after an incomplete read cannot replace a previously saved day", async () => {
  const store = new MemoryStore();
  await save(store, "rep-jordan", { calls: "10", sai: "5" });
  const before = store.snapshot();
  await assert.rejects(() => save(store, "rep-jordan", { calls: "11", sai: "0", actionType: "CREATE" }),
    (error: unknown) => (error as { protectedReason?: string }).protectedReason === "ACTIVITY_ROW_CONFLICT");
  assert.equal(store.snapshot(), before);
});

test("stale editor cannot replace a newer saved row after another tab edits", async () => {
  const store = new MemoryStore();
  const initial = await save(store, "rep-jordan", { calls: "10", sai: "0" });
  const expectedRevision = { updatedAt: initial.row.updatedAt, editCount: initial.row.editCount };
  await save(store, "rep-jordan", { calls: "20", sai: "0", actionType: "UPDATE",
    expectedRevision, timestamp: "2026-10-13T12:01:00.000Z" });
  const before = store.snapshot();
  await assert.rejects(() => save(store, "rep-jordan", { calls: "10", sai: "1", actionType: "UPDATE",
    expectedRevision, timestamp: "2026-10-13T12:02:00.000Z" }),
    (error: unknown) => (error as { protectedReason?: string }).protectedReason === "ACTIVITY_ROW_CONFLICT");
  assert.equal(store.snapshot(), before);
});

test("two non-Ava reps reconcile independent totals after synthetic save/edit/reload", async () => {
  const store = new MemoryStore();
  await save(store);
  await save(store, "rep-taylor", { calls: "30", sai: "5" });
  await save(store, "rep-jordan", { calls: "18", sai: "3", actionType: "UPDATE" });
  const reloaded = [...store.data.values()].flatMap((data) =>
    typeof data.rowJson === "string" ? [JSON.parse(data.rowJson) as ActivityOfficialRow] : []);
  for (const [repId, calls, sai] of [["rep-jordan", 18, 3], ["rep-taylor", 30, 5]] as const) {
    const model = buildPersonalProgressModel({ dailyGoals: [], goal: undefined, now, repId, rows: reloaded });
    assert.equal(model.dayRollup?.totals.kind, "computed");
    if (model.dayRollup?.totals.kind === "computed") assert.equal(model.dayRollup.totals.value.calls, calls);
    if (model.monthRollup?.totals.kind === "computed") assert.equal(model.monthRollup.totals.value.soldAllstateItems, sai);
    assert.equal(model.goalProgress.kind, "protected");
    assert.equal(model.todayRows.every((row) => row.activityOwnerRep.repId === repId), true);
  }
  const missing = buildPersonalProgressModel({ dailyGoals: [], goal: undefined, now, repId: "rep-missing", rows: reloaded });
  assert.equal(missing.dayRollup?.totals.kind, "protected");
  const zero = await save(new MemoryStore(), "rep-jordan", { calls: "0", sai: "0" });
  const model = buildPersonalProgressModel({ dailyGoals: [], goal: undefined, now, repId: "rep-jordan", rows: [zero.row] });
  // This fixture also has positive talk time and premium, so clearing calls and SAI
  // does not turn the whole day into an unentered day.
  assert.equal(model.dayRollup?.totals.kind, "computed");
  assert.equal(model.todayRow?.id, zero.row.id);
  assert.equal(zero.row.values.calls, 0);
});

test("legacy row receives one normal audited update before retry deduplication", async () => {
  const store = new MemoryStore();
  const first = await save(store);
  const originalTracePath = [...store.data.keys()].find((path) => path.includes("/activityTrace/"))!;
  const originalTraceData = store.data.get(originalTracePath)!;
  store.data.delete(originalTracePath);
  store.data.set(originalTracePath.replace(first.trace.id, "legacy-random-trace"), originalTraceData);
  const updated = await save(store, "rep-jordan", { timestamp: "2026-10-13T12:03:00.000Z" });
  assert.equal(updated.row.editCount, 1);
  assert.equal(store.data.size, 3);
  await save(store);
  assert.equal(store.data.size, 3);
});

test("corrupt or cross-rep replay receipt fails closed without another write", async () => {
  const store = new MemoryStore();
  await save(store);
  const traceData = [...store.data.values()].find((data) => typeof data.traceJson === "string")!;
  const trace = JSON.parse(String(traceData.traceJson));
  trace.ownerRep.repId = "rep-other";
  traceData.traceJson = JSON.stringify(trace);
  const before = store.snapshot();
  await assert.rejects(() => save(store),
    (error: unknown) => (error as { protectedReason?: string }).protectedReason === "SCHEMA_OR_VERSION_MISMATCH");
  assert.equal(store.snapshot(), before);
});

test("actual Activity routes preserve opaque REP and explicit Admin own identities and reject client assertions", async () => {
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = "zpe-synthetic-activity-tests";
  const { getFirebaseAdminAuth, getFirebaseAdminFirestore } = await import("../src/server/firebase/admin");
  const { GET, POST } = await import("../src/app/api/august-mvp/activity-truth/route");
  const { GET: adminGET } = await import("../src/app/api/august-mvp/admin-activity/route");
  const { providerBindingDocumentId, reservationDocumentId } = await import("../src/server/agency-setup/domain");
  const { getApps } = testRequire("firebase-admin/app") as typeof import("firebase-admin/app");
  const auth = getFirebaseAdminAuth();
  const firestore = getFirebaseAdminFirestore();
  const store = new MemoryStore();
  const fixture = (suffix: string) => ({
    user: { id: suffix === "opaque" ? "U4r8Jq2Hs6Wt9Fn3Ld5A" : "user-" + suffix, providerUid: "provider-" + suffix, displayName: suffix,
      agencyId: "agency-fixture", status: "ACTIVE", operationalStatus: "OPERATIONAL", role: suffix === "admin" ? "ADMIN" : "REP",
      ...(suffix === "admin" ? { repParticipation: true, repId: "rep-admin", mappingId: "mapping-admin" } : {}),
      approvedEmail: suffix + "@example.com", accessSetting: "READY_FOR_FIRST_SIGN_IN", draft: false },
    mapping: { id: "mapping-" + suffix, userId: suffix === "opaque" ? "U4r8Jq2Hs6Wt9Fn3Ld5A" : "user-" + suffix, repId: suffix === "opaque" ? "Q7m3Xb9Kp2Nc5Vz8Ra1D" : "rep-" + suffix,
      agencyId: "agency-fixture", active: true, primary: true, status: "ACTIVE" },
    rep: { id: suffix === "opaque" ? "Q7m3Xb9Kp2Nc5Vz8Ra1D" : "rep-" + suffix, displayName: suffix, agencyId: "agency-fixture",
      lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL", hireDate: "2026-07-01" },
  });
  const fixtures = [fixture("jordan"), fixture("taylor"), fixture("opaque"), fixture("admin")];
  const adminAssignment = { id: "user-admin", userId: "user-admin", agencyId: "agency-fixture", roleId: "ADMIN", status: "ACTIVE", templateVersion: 1 };
  for (const item of fixtures) {
    store.identityData.set(`zpeOperationalUsers/${item.user.id}`, structuredClone(item.user));
    store.identityData.set(`zpeOperationalReps/${item.rep.id}`, structuredClone(item.rep));
    store.identityData.set(`zpeOperationalUserRepMappings/${item.mapping.id}`, structuredClone(item.mapping));
  }
  store.identityData.set("zpeAgencySetupRoleAssignments/user-admin", structuredClone(adminAssignment));
  const document = (data: Data & { id: string }) => ({ id: data.id, exists: true, data: () => data });
  const collection = mock.method(firestore, "collection", (name: string) => {
    let filter: [string, unknown] | undefined;
    const candidates = name === "zpeOperationalUsers" ? fixtures.map((x) => x.user)
      : name === "zpeOperationalUserRepMappings" ? fixtures.map((x) => x.mapping)
        : name === "zpeAgencySetupRoleAssignments" ? [adminAssignment] : fixtures.map((x) => x.rep);
    const query = {
      path: name, query: true, get field() { return filter?.[0]; }, get value() { return filter?.[1]; },
      where: (field: string, _operator: unknown, value: unknown) => { filter = [field, value]; return query; },
      limit: () => query,
      get: async () => ({ docs: candidates.filter((data) =>
        !filter || (data as Data)[filter[0]] === filter[1]).map(document) }),
      doc: (id: string) => ({ path: `${name}/${id}`, id,
        collection: (child: string) => ({ path: `${name}/${id}/${child}`, query: true }),
        get: async () => {
          const data = store.identityData.get(`${name}/${id}`) ?? store.data.get(`${name}/${id}`) ??
            candidates.find((item) => item.id === id);
          return data ? { id, exists: true, data: () => data } : { id, exists: false, data: () => undefined };
        } }),
    };
    return query;
  });
  const transaction = mock.method(firestore, "runTransaction", (callback: Parameters<MemoryStore["runTransaction"]>[0]) =>
    store.runTransaction(callback));
  const verify = mock.method(auth, "verifySessionCookie", async (cookie: string) => ({
    uid: cookie, email: cookie.replace("provider-", "") + "@example.com", email_verified: true,
    firebase: { identities: {}, sign_in_provider: "google.com" },
  }));
  // Intercept the credential method before any access-token request; no credentials are read.
  const credential = getApps()[0].options.credential!;
  const accessToken = mock.method(credential, "getAccessToken", async () => ({ access_token: "synthetic-no-network-token", expires_in: 3600 }));
  let allowSyntheticRead = false;
  let paginateOwnerId: string | undefined;
  let failSecondPage = false;
  const network = mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    assert.equal(allowSyntheticRead, true, "No unplanned fixture network call");
    const url = new URL(String(input));
    assert.equal(url.hostname, "firestore.googleapis.com");
    assert.ok(url.pathname.includes("/projects/zpe-synthetic-activity-tests/"));
    const ownerId = decodeURIComponent(url.pathname.split("/zpeFirstActivityTruthSliceReps/")[1]?.split("/")[0] ?? "");
    assert.ok(fixtures.some((item) => item.rep.id === ownerId));
    const documents = [...store.data.entries()]
      .filter(([key, data]) => key.startsWith(`zpeFirstActivityTruthSliceReps/${ownerId}/activityRows/`) && typeof data.rowJson === "string")
      .map(([, data]) => ({ fields: { rowJson: { stringValue: data.rowJson } } }));
    if (ownerId === paginateOwnerId) {
      if (failSecondPage && url.searchParams.get("pageToken") === "page-two") {
        return new Response("synthetic continuation failure", { status: 500 });
      }
      return new Response(JSON.stringify(url.searchParams.get("pageToken") === "page-two"
        ? { documents: documents.slice(1) }
        : { documents: documents.slice(0, 1), nextPageToken: "page-two" }), { status: 200 });
    }
    return new Response(JSON.stringify({ documents }), { status: 200 });
  });
  mock.timers.enable({ apis: ["Date"], now });
  try {
    const send = (suffix: string, formDate = "2026-10-13", extra: Data = {}) => POST(new NextRequest(
      "http://localhost/api/august-mvp/activity-truth", {
        method: "POST", headers: { "content-type": "application/json", cookie: "zpe_session=provider-" + suffix },
        body: JSON.stringify({ actionType: "CREATE",
          formValues: { ...createInitialActivityFormValues(formDate), calls: suffix === "jordan" ? "12" : "30" }, ...extra }),
      }));
    for (const premium of ["soldAllstatePremium", "soldNonAllstatePremium"]) {
      const before = store.snapshot();
      const rejected = await send("jordan", "2026-10-13", {
        formValues: { ...createInitialActivityFormValues("2026-10-13"), [premium]: "100.251" },
      });
      assert.equal(rejected.status, 400);
      const payload = await rejected.json();
      assert.equal(payload.protectedReason, "INVALID_ACTIVITY_ROW");
      assert.ok(payload.issues.some((issue: { field: string }) => issue.field === premium));
      assert.equal(store.snapshot(), before, "invalid precision cannot persist an Activity row or audit trace");
    }
    for (const suffix of ["jordan", "taylor", "opaque", "admin"]) {
      const response = await send(suffix);
      assert.equal(response.status, 200);
      const payload = await response.json();
      assert.equal(payload.row.activityOwnerRep.repId, fixture(suffix).rep.id);
      assert.equal(payload.row.actingUser.userId, fixture(suffix).user.id);
      assert.equal(store.identityData.get(`zpeOperationalUsers/${fixture(suffix).user.id}`)?.hasOperationalActivity, true);
      assert.equal(store.identityData.get(`zpeOperationalReps/${fixture(suffix).rep.id}`)?.hasOperationalActivity, true);
      const journalForRep = () => [...store.identityData].filter(([path, data]) =>
        path.startsWith("zpeAgencies/agency-fixture/competitionInputJournal/") && data.repId === fixture(suffix).rep.id);
      const recorded = journalForRep();
      assert.equal(recorded.length, 1);
      assert.equal(recorded[0][1].kind, "ACTIVITY");
      assert.equal(recorded[0][1].actorUserId, fixture(suffix).user.id);
      assert.deepEqual((recorded[0][1].value as Data).values, payload.row.values);
      assert.equal((await send(suffix)).status, 200, "lost acknowledgement can replay the original receipt");
      assert.equal(journalForRep().length, 1, "receipt replay cannot append another scoring contribution");
    }
    assert.equal(network.mock.callCount(), 0);
    allowSyntheticRead = true;
    for (const suffix of ["jordan", "opaque", "admin"]) {
      const response = await GET(new NextRequest("http://localhost/api/august-mvp/activity-truth", { headers: { cookie: "zpe_session=provider-" + suffix } }));
      assert.equal(response.status, 200);
      const payload = await response.json();
      assert.equal(payload.rows.length, 1);
      assert.equal(payload.rows[0].activityOwnerRep.repId, fixture(suffix).rep.id);
      assert.equal(payload.rows[0].actingUser.userId, fixture(suffix).user.id);
    }
    const readCalls = network.mock.callCount();
    const assertedRead = await GET(new NextRequest("http://localhost/api/august-mvp/activity-truth?repId=rep-taylor", { headers: { cookie: "zpe_session=provider-opaque" } }));
    assert.equal(assertedRead.status, 403);
    assert.equal(network.mock.callCount(), readCalls);
    const foreignAdminRead = await GET(new NextRequest("http://localhost/api/august-mvp/activity-truth?repId=rep-taylor", { headers: { cookie: "zpe_session=provider-admin" } }));
    assert.equal(foreignAdminRead.status, 403);
    assert.equal(network.mock.callCount(), readCalls);
    allowSyntheticRead = false;
    const adminRead = (suffix: string, repId = "rep-jordan") => adminGET(new NextRequest(
      `http://localhost/api/august-mvp/admin-activity?repId=${repId}`,
      { headers: { cookie: "zpe_session=provider-" + suffix } }));
    const repForgedAdminRead = await adminRead("jordan", "rep-taylor");
    assert.equal(repForgedAdminRead.status, 403);
    assert.equal((await repForgedAdminRead.json()).protectedReason, "ADMIN_AUTHORITY_DENIED");
    assert.equal(network.mock.callCount(), readCalls);
    const legacyAdminRead = await adminRead("admin");
    assert.equal(legacyAdminRead.status, 403, "v1 Admin must not gain the new cross-Rep capability");
    assert.equal((await legacyAdminRead.json()).protectedReason, "ADMIN_AUTHORITY_DENIED");
    const adminUser = fixtures.find((item) => item.user.role === "ADMIN")!.user;
    store.identityData.set(`zpeAgencySetupProviderBindings/${providerBindingDocumentId("provider-admin")}`,
      { agencyId: "agency-fixture", userId: adminUser.id, providerUid: "provider-admin",
        canonicalEmail: "admin@example.com" });
    store.identityData.set(`zpeAgencySetupEmailReservations/${reservationDocumentId("admin@example.com")}`,
      { agencyId: "agency-fixture", userId: adminUser.id,
        canonicalEmail: "admin@example.com", status: "RESERVED" });
    adminAssignment.templateVersion = 2;
    store.identityData.set("zpeAgencySetupRoleAssignments/user-admin", structuredClone(adminAssignment));
    const { createFirestoreAgencySetupService } = await import("../src/server/agency-setup/firestore-service");
    await createFirestoreAgencySetupService().resolveActor("provider-admin");
    const selectedAdminRead = await adminRead("admin");
    assert.equal(selectedAdminRead.status, 200);
    assert.deepEqual((await selectedAdminRead.json()).rows.map((row: ActivityOfficialRow) => row.activityOwnerRep.repId), ["rep-jordan"]);
    const targetPath = "zpeOperationalReps/rep-jordan";
    const targetData = structuredClone(store.identityData.get(targetPath)!);
    for (const change of [
      { agencyId: "another-agency" }, { lifecycleStatus: "INACTIVE" },
      { lifecycleStatus: "TEST", operationalStatus: "TEST" },
    ]) {
      store.identityData.set(targetPath, { ...targetData, ...change });
      const denied = await adminRead("admin");
      assert.equal(denied.status, 403);
      assert.equal((await denied.json()).protectedReason, "TARGET_INELIGIBLE");
    }
    store.identityData.set(targetPath, targetData);
    store.identityData.set("zpeAgencySetupDeletedRepIds/rep-jordan", { repId: "rep-jordan" });
    const deletedTarget = await adminRead("admin");
    assert.equal(deletedTarget.status, 403, "deleted targets cannot be read");
    assert.equal((await deletedTarget.json()).protectedReason, "TARGET_INELIGIBLE");
    store.identityData.delete("zpeAgencySetupDeletedRepIds/rep-jordan");
    const rowPath = "zpeFirstActivityTruthSliceReps/rep-jordan/activityRows/2026-10-13";
    const validRowData = structuredClone(store.data.get(rowPath)!);
    store.data.set(rowPath, { ...validRowData, rowJson: JSON.stringify({
      ...JSON.parse(validRowData.rowJson as string), values: undefined,
    }) });
    assert.notEqual((await adminRead("admin")).status, 200, "malformed stored rows fail closed");
    store.data.set(rowPath, validRowData);
    assert.equal(network.mock.callCount(), readCalls, "Admin selected reads use the guarded transaction only");
    adminAssignment.templateVersion = 1;
    const before = store.snapshot();
    const conflictingCreate = await send("jordan", "2026-10-13", {
      formValues: { ...createInitialActivityFormValues("2026-10-13"), calls: "99" },
    });
    assert.equal(conflictingCreate.status, 409);
    assert.equal((await conflictingCreate.json()).protectedReason, "ACTIVITY_ROW_CONFLICT");
    const missingRevisionEdit = await send("jordan", "2026-10-13", {
      actionType: "UPDATE",
      formValues: { ...createInitialActivityFormValues("2026-10-13"), calls: "99" },
    });
    assert.equal(missingRevisionEdit.status, 409);
    assert.equal((await missingRevisionEdit.json()).protectedReason, "ACTIVITY_ROW_CONFLICT");
    assert.equal(store.snapshot(), before);
    const future = await send("jordan", "2026-10-14");
    assert.equal(future.status, 400);
    assert.equal((await future.json()).protectedReason, "FUTURE_DATE");
    const asserted = await send("jordan", "2026-10-13", { repId: "rep-taylor" });
    assert.equal(asserted.status, 403);
    assert.equal(store.snapshot(), before);
    const adminFixture = fixtures.find((item) => item.user.role === "ADMIN")!;
    for (const condition of ["NOT_ENABLED", "TEST_REP", "INACTIVE_REP", "INACTIVE_USER", "ASSIGNMENT_INVALID"] as const) {
      adminFixture.user.repParticipation = condition !== "NOT_ENABLED";
      adminFixture.user.status = condition === "INACTIVE_USER" ? "INACTIVE" : "ACTIVE";
      adminFixture.rep.lifecycleStatus = condition === "TEST_REP" ? "TEST" : condition === "INACTIVE_REP" ? "INACTIVE" : "ACTIVE";
      adminAssignment.status = condition === "ASSIGNMENT_INVALID" ? "INACTIVE" : "ACTIVE";
      store.identityData.set(`zpeOperationalUsers/${adminFixture.user.id}`, structuredClone(adminFixture.user));
      store.identityData.set(`zpeOperationalReps/${adminFixture.rep.id}`, structuredClone(adminFixture.rep));
      store.identityData.set("zpeAgencySetupRoleAssignments/user-admin", structuredClone(adminAssignment));
      const beforeDenied = store.snapshot();
      const denied = await send("admin", "2026-10-12");
      assert.equal(denied.status, 403, condition);
      assert.equal(store.snapshot(), beforeDenied, condition);
    }
    adminFixture.user.repParticipation = true;
    adminFixture.user.status = "ACTIVE";
    adminFixture.rep.lifecycleStatus = "ACTIVE";
    adminAssignment.status = "ACTIVE";
    store.identityData.set(`zpeOperationalUsers/${adminFixture.user.id}`, structuredClone(adminFixture.user));
    store.identityData.set(`zpeOperationalReps/${adminFixture.rep.id}`, structuredClone(adminFixture.rep));
    store.identityData.set("zpeAgencySetupRoleAssignments/user-admin", structuredClone(adminAssignment));
    mock.timers.setTime(new Date("2026-10-14T01:00:00.000Z").getTime());
    const centralTomorrow = await send("jordan", "2026-10-14");
    assert.equal(centralTomorrow.status, 400);
    assert.equal((await centralTomorrow.json()).protectedReason, "FUTURE_DATE");
    mock.timers.setTime(new Date("2026-11-01T01:00:00.000Z").getTime());
    const historical = await send("jordan", "2026-08-01");
    assert.equal(historical.status, 200);
    const historicalPayload = await historical.json();
    assert.equal(historicalPayload.row.date, "2026-08-01");
    assert.equal(historicalPayload.row.updatedAt, "2026-11-01T01:00:00.000Z");
    mock.timers.setTime(new Date("2026-11-01T05:00:00.000Z").getTime());
    const justExpired = await send("jordan", "2026-08-31");
    assert.equal(justExpired.status, 400);
    assert.equal((await justExpired.json()).protectedReason, "OUTSIDE_EDITABLE_WINDOW");
    mock.timers.setTime(now.getTime());
    const beforeFailure = store.snapshot();
    store.fail = "before-commit";
    const failed = await send("jordan", "2026-10-12");
    assert.equal(failed.status, 502);
    const failure = await failed.json();
    assert.equal(failure.protectedReason, "WRITE_OUTCOME_UNCONFIRMED");
    assert.match(failure.message, /Refresh saved Activity here/);
    assert.doesNotMatch(failure.message, /reload/i);
    assert.equal(store.snapshot(), beforeFailure);
    assert.equal(network.mock.callCount(), readCalls);
    store.fail = undefined;
    allowSyntheticRead = true;
    paginateOwnerId = fixture("jordan").rep.id;
    const pagedRead = await GET(new NextRequest("http://localhost/api/august-mvp/activity-truth", {
      headers: { cookie: "zpe_session=provider-jordan" },
    }));
    assert.equal(pagedRead.status, 200);
    const pagedPayload = await pagedRead.json();
    assert.deepEqual(pagedPayload.rows.map((row: ActivityOfficialRow) => row.date).sort(), ["2026-08-01", "2026-10-13"]);
    const jordanPath = `zpeFirstActivityTruthSliceReps/${fixture("jordan").rep.id}/activityRows/2026-10-13`;
    const intactRow = store.data.get(jordanPath)!;
    const invalidRow = JSON.parse(intactRow.rowJson as string) as ActivityOfficialRow;
    store.data.set(jordanPath, { ...intactRow, rowJson: JSON.stringify({ ...invalidRow, values: {} }) });
    paginateOwnerId = undefined;
    const malformedRead = await GET(new NextRequest("http://localhost/api/august-mvp/activity-truth", {
      headers: { cookie: "zpe_session=provider-jordan" },
    }));
    assert.equal(malformedRead.status, 502);
    const malformedPayload = await malformedRead.json();
    assert.equal(malformedPayload.ok, false);
    assert.equal(malformedPayload.protectedReason, "SCHEMA_OR_VERSION_MISMATCH");
    store.data.set(jordanPath, intactRow);
    paginateOwnerId = fixture("jordan").rep.id;
    failSecondPage = true;
    const incompleteRead = await GET(new NextRequest("http://localhost/api/august-mvp/activity-truth", {
      headers: { cookie: "zpe_session=provider-jordan" },
    }));
    assert.equal(incompleteRead.status, 502);
    const incompletePayload = await incompleteRead.json();
    assert.equal(incompletePayload.ok, false);
    assert.equal(incompletePayload.protectedReason, "READ_FAILURE");
  } finally {
    mock.timers.reset();
    collection.mock.restore(); transaction.mock.restore(); verify.mock.restore(); accessToken.mock.restore(); network.mock.restore();
  }
});

test("actual Activity POST fails closed without a session or with an expired session", async () => {
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = "zpe-synthetic-activity-tests";
  const { getFirebaseAdminAuth } = await import("../src/server/firebase/admin");
  const auth = getFirebaseAdminAuth();
  const { POST } = await import("../src/app/api/august-mvp/activity-truth/route");
  const network = mock.method(globalThis, "fetch", async () => { throw new Error("Network forbidden in fixture tests"); });
  const verify = mock.method(auth, "verifySessionCookie", async () => { throw { code: "auth/session-cookie-expired" }; });
  try {
    for (const cookie of [undefined, "zpe_session=synthetic-expired"]) {
      const request = new NextRequest("http://localhost/api/august-mvp/activity-truth", {
        method: "POST", headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}) },
        body: JSON.stringify({ actionType: "CREATE", formValues: activityRowToFormValues({ ...parsed(), householdDetail: "" }) }),
      });
      const response = await POST(request);
      assert.equal(response.status, 401);
    }
    assert.equal(network.mock.callCount(), 0);
  } finally { verify.mock.restore(); network.mock.restore(); }
});
