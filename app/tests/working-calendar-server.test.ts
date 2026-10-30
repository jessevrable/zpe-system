import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import { NextRequest } from "next/server";
import { providerBindingDocumentId, reservationDocumentId } from "../src/server/agency-setup/domain";
import { parseWorkingCalendarBatchCommand, parseWorkingCalendarCommand, WORKING_AVAILABILITY_POLICY } from "../src/server/working-calendar/domain";
import { isWorkingCalendarHours, isWorkingCalendarNonWorkingDate } from "../src/working-calendar/types";
import type { WorkingCalendarActor } from "../src/server/working-calendar/authority";

const testRequire = createRequire(import.meta.url);
const compiled = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? compiled + delimiter + process.env.NODE_PATH : compiled;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const service = import("../src/server/working-calendar/service");

type Data = Record<string, unknown>;
type Filter = { field: string; operator: string; value: unknown };
class Ref {
  constructor(readonly path: string) {}
  get id() { return this.path.split("/").at(-1)!; }
  collection(name: string) { return new Query(this.path + "/" + name); }
}
class Query {
  constructor(readonly path: string, readonly filters: Filter[] = [], readonly maximum?: number) {}
  doc(id: string) { return new Ref(this.path + "/" + id); }
  where(field: unknown, operator: string, value: unknown) {
    return new Query(this.path, [...this.filters, { field: typeof field === "string" ? field : "__name__", operator, value }], this.maximum);
  }
  limit(maximum: number) { return new Query(this.path, this.filters, maximum); }
}
class MemoryFirestore {
  data = new Map<string, Data>();
  fail: "before-commit" | "second-write" | "lost-response" | undefined;
  queue = Promise.resolve();
  collection(path: string) { return new Query(path); }
  doc(path: string) { return new Ref(path); }
  snapshot() { return JSON.stringify([...this.data]); }
  asFirestore() { return this as unknown as Firestore; }
  async runTransaction<T>(callback: (tx: {
    get(ref: Ref | Query): Promise<unknown>;
    set(ref: Ref, data: Data): void;
    create(ref: Ref, data: Data): void;
  }) => Promise<T>): Promise<T> {
    let release!: () => void;
    const prior = this.queue;
    this.queue = new Promise<void>((done) => { release = done; });
    await prior;
    try {
      const pending: [Ref, Data, boolean][] = [];
      const result = await callback({
        get: async (ref) => {
          assert.equal(pending.length, 0, "Firestore reads must precede all writes");
          if (ref instanceof Query) {
            const docs = [...this.data].filter(([path, value]) => {
              if (!path.startsWith(ref.path + "/") || path.slice(ref.path.length + 1).includes("/")) return false;
              return ref.filters.every((filter) => {
                const actual = filter.field === "__name__" ? path.split("/").at(-1)! : value[filter.field];
                if (filter.operator === "==") return actual === filter.value;
                if (filter.operator === ">=") return String(actual) >= String(filter.value);
                if (filter.operator === "<=") return String(actual) <= String(filter.value);
                throw new Error("Unsupported synthetic query");
              });
            }).slice(0, ref.maximum).map(([path, data]) => ({ id: path.split("/").at(-1),
              exists: true, data: () => structuredClone(data) }));
            return { docs };
          }
          const data = this.data.get(ref.path);
          return { id: ref.id, exists: data !== undefined, data: () => data === undefined ? undefined : structuredClone(data) };
        },
        set: (ref, data) => {
          if (this.fail === "second-write" && pending.length === 1) throw new Error("Synthetic write failure");
          pending.push([ref, structuredClone(data), false]);
        },
        create: (ref, data) => {
          if (this.fail === "second-write" && pending.length === 1) throw new Error("Synthetic write failure");
          assert.ok(!this.data.has(ref.path) && !pending.some(([other]) => other.path === ref.path), "Immutable event exists");
          pending.push([ref, structuredClone(data), true]);
        },
      });
      if (this.fail === "before-commit") throw new Error("Synthetic transaction failure");
      for (const [ref, data] of pending) this.data.set(ref.path, data);
      if (this.fail === "lost-response" && pending.length) throw new Error("Synthetic lost response after commit");
      return result;
    } finally { release(); }
  }
}

const now = new Date("2026-10-27T18:00:00.000Z");
const rep: WorkingCalendarActor = { userId: "user-a", providerUid: "provider-a", agencyId: "agency-a",
  approvedEmail: "rep@example.invalid", role: "REP", authTimeSeconds: 1000 };
const admin: WorkingCalendarActor = { userId: "user-admin", providerUid: "provider-admin", agencyId: "agency-a",
  approvedEmail: "admin@example.invalid", role: "ADMIN", authTimeSeconds: 1000 };
const root = "zpeAgencies/agency-a";
const datePath = (date = "2026-10-24", repId = "rep-a") => `${root}/repWorkingCalendars/${repId}/workingDates/${date}`;
const traceCount = (store: MemoryFirestore) => [...store.data.keys()].filter((key) => key.includes("/calendarTrace/")).length;

function fixture() {
  const store = new MemoryFirestore();
  for (const actor of [rep, admin]) {
    store.data.set(`zpeOperationalUsers/${actor.userId}`, {
      agencyId: actor.agencyId, providerUid: actor.providerUid, approvedEmail: actor.approvedEmail,
      displayName: actor.userId, role: actor.role, status: "ACTIVE", operationalStatus: "OPERATIONAL",
      accessSetting: "READY_FOR_FIRST_SIGN_IN", draft: false, setupVersion: 1, repParticipation: false,
    });
  }
  for (const id of ["rep-a", "rep-b"]) store.data.set(`zpeOperationalReps/${id}`, {
    agencyId: "agency-a", displayName: id, lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL", hireDate: "2026-01-01",
  });
  store.data.set("zpeOperationalUserRepMappings/mapping-a", {
    agencyId: "agency-a", userId: rep.userId, repId: "rep-a", status: "ACTIVE", active: true, primary: true,
  });
  for (const actor of [rep, admin]) store.data.set(`zpeAgencySetupRoleAssignments/${actor.userId}`, {
    userId: actor.userId, agencyId: actor.agencyId, roleId: actor.role, status: "ACTIVE", templateVersion: 1,
  });
  store.data.set(`zpeAgencySetupProviderBindings/${providerBindingDocumentId(admin.providerUid)}`, {
    providerUid: admin.providerUid, userId: admin.userId, agencyId: admin.agencyId, canonicalEmail: admin.approvedEmail,
  });
  store.data.set(`zpeAgencySetupEmailReservations/${reservationDocumentId(admin.approvedEmail)}`, {
    userId: admin.userId, agencyId: admin.agencyId, canonicalEmail: admin.approvedEmail, status: "RESERVED",
  });
  store.data.set(root + "/performanceHolidays/2026-10-26", {
    agencyId: "agency-a", date: "2026-10-26", name: "Agency day", active: true, version: 1,
  });
  store.data.set("zpeFirstActivityTruthSliceReps/rep-a/activityRows/2026-10-24", { rowJson: "saved Activity stays untouched" });
  return store;
}
const command = (overrides: Record<string, unknown> = {}) => ({ commandId: "request-a", action: "SET",
  dateKey: "2026-10-24", expectedVersion: null, ...overrides });
const write = async (store: MemoryFirestore, input = command(), actor = rep, clock = now) =>
  (await service).writeWorkingCalendar(actor, input, store.asFirestore(), clock);
const read = async (store: MemoryFirestore, actor = rep, target?: string, month = "2026-10") =>
  (await service).readWorkingCalendar(actor, month, target, store.asFirestore(), now);

test("strict command boundary rejects omitted absence, unsupported keys, bad dates and versions", () => {
  for (const input of [{}, command({ expectedVersion: undefined }), command({ expectedVersion: 0 }),
    command({ expectedVersion: "1" }), command({ action: "CREATE" }), command({ dateKey: "2026-02-30" }),
    command({ agencyId: "agency-b" }), command({ repId: "../rep-b" }), command({ commandId: "" })]) {
    assert.throws(() => parseWorkingCalendarCommand(input), /INVALID/);
  }
  assert.equal(isWorkingCalendarNonWorkingDate("2026-10-24", [{ dateKey: "2026-10-24", name: "Holiday" }]), true);
  assert.equal(isWorkingCalendarNonWorkingDate("2026-10-26", [{ dateKey: "2026-10-26", name: "Holiday" }]), true);
  assert.equal(isWorkingCalendarNonWorkingDate("2026-10-27", []), false);
});

test("blank Add persists only separate calendar intent, exact-date holiday names and scope", async () => {
  const store = fixture();
  const before = store.data.get("zpeFirstActivityTruthSliceReps/rep-a/activityRows/2026-10-24");
  const result = await write(store);
  assert.deepEqual(result, { ok: true, selection: { dateKey: "2026-10-24", selected: true, version: 1 }, changed: true, replayed: false });
  assert.deepEqual(store.data.get("zpeFirstActivityTruthSliceReps/rep-a/activityRows/2026-10-24"), before);
  assert.equal([...store.data.keys()].filter((path) => path.startsWith("zpeFirstActivityTruthSliceReps/")).length, 1);
  const snapshot = await read(store);
  assert.deepEqual(snapshot, { userId: "user-a", agencyId: "agency-a", repId: "rep-a", monthKey: "2026-10", today: "2026-10-27",
    holidays: [{ dateKey: "2026-10-26", name: "Agency day" }], selections: [{ dateKey: "2026-10-24", selected: true, version: 1 }], availability: [] });
  assert.equal(traceCount(store), 1);
});

test("holiday selection and removal preserve Activity and history, and holiday changes do not fabricate intent", async () => {
  const store = fixture();
  await write(store, command({ dateKey: "2026-10-26" }));
  const removed = await write(store, command({ commandId: "remove-a", dateKey: "2026-10-26", action: "REMOVE", expectedVersion: 1 }));
  assert.equal(removed.selection?.selected, false);
  assert.equal(removed.selection?.version, 2);
  assert.equal(traceCount(store), 2);
  assert.equal(store.data.get(datePath("2026-10-26") + "/calendarTrace/1")?.eventType, "CALENDAR_SET");
  assert.equal(store.data.get(datePath("2026-10-26") + "/calendarTrace/2")?.eventType, "CALENDAR_REMOVE");
  store.data.get(root + "/performanceHolidays/2026-10-26")!.active = false;
  const snapshot = await read(store);
  assert.deepEqual(snapshot.holidays, []);
  assert.deepEqual(snapshot.selections, [{ dateKey: "2026-10-26", selected: false, version: 2 }]);
  assert.ok(store.data.has("zpeFirstActivityTruthSliceReps/rep-a/activityRows/2026-10-24"));
  await assert.rejects(() => write(store, command({ commandId: "ordinary", dateKey: "2026-10-27" })), /INVALID/);
});

test("duplicate and no-op requests never duplicate an audit transition", async () => {
  const store = fixture();
  await write(store);
  assert.equal((await write(store)).replayed, true);
  assert.equal((await write(store, command({ commandId: "same-state", expectedVersion: 1 }))).changed, false);
  assert.equal(traceCount(store), 1);
  const absent = await write(store, command({ commandId: "remove-absent", action: "REMOVE", dateKey: "2026-10-25" }));
  assert.equal(absent.selection, null);
  assert.equal(absent.changed, false);
  assert.equal(store.data.has(datePath("2026-10-25")), false);
  assert.equal(traceCount(store), 1);
});

test("conflicting concurrent versions and command-id reuse fail atomically", async () => {
  const store = fixture();
  const results = await Promise.allSettled([write(store), write(store, command({ commandId: "competing" }))]);
  assert.equal(results.filter((result) => result.status === "fulfilled").length, 1);
  assert.equal(results.filter((result) => result.status === "rejected").length, 1);
  assert.equal(traceCount(store), 1);
  const before = store.snapshot();
  await assert.rejects(() => write(store, command({ action: "REMOVE", expectedVersion: 1 })), /CONFLICT/);
  assert.equal(store.snapshot(), before);
});

for (const failure of ["second-write", "before-commit"] as const) {
  test(`calendar ${failure} leaves state, audit and Activity unchanged`, async () => {
    const store = fixture();
    const before = store.snapshot();
    store.fail = failure;
    await assert.rejects(() => write(store));
    assert.equal(store.snapshot(), before);
  });
}

test("lost response retries a committed command without a duplicate transition", async () => {
  const store = fixture();
  store.fail = "lost-response";
  await assert.rejects(() => write(store));
  assert.equal(traceCount(store), 1);
  store.fail = undefined;
  const retry = await write(store);
  assert.equal(retry.replayed, true);
  assert.equal(retry.changed, false);
  assert.equal(traceCount(store), 1);
});

test("own calendar rejects future and older-than-window selections, preserving recent month boundaries", async () => {
  const store = fixture();
  for (const [dateKey, reason] of [["2026-10-31", "INVALID"], ["2026-07-25", "FORBIDDEN"]])
    await assert.rejects(() => write(store, command({ dateKey })), new RegExp(reason));
  await write(store, command({ dateKey: "2026-08-01" }));
  assert.equal((await read(store, rep, undefined, "2026-08")).selections.length, 1);
  const january = new Date("2027-01-03T18:00:00.000Z");
  await write(store, command({ commandId: "year-boundary", dateKey: "2026-11-01" }), rep, january);
  await assert.rejects(() => write(store, command({ commandId: "year-old", dateKey: "2026-10-31" }), rep, january), /FORBIDDEN/);
});

test("legacy/current nonparticipating Admin manages eligible historical selected Rep without personal fallback", async () => {
  for (const version of [1, 2]) {
    const store = fixture();
    store.data.get(`zpeAgencySetupRoleAssignments/${admin.userId}`)!.templateVersion = version;
    const result = await write(store, command({ repId: "rep-b", dateKey: "2026-07-04" }), admin);
    assert.equal(result.selection?.selected, true);
    assert.equal((await read(store, admin, "rep-b", "2026-07")).repId, "rep-b");
    await assert.rejects(() => read(store, admin), /FORBIDDEN/);
    await assert.rejects(() => write(store, command({ commandId: "no-fallback" }), admin), /FORBIDDEN/);
  }
});

test("participating Admin own calendar uses its mapped Rep while preserving the assignment representation", async () => {
  const store = fixture();
  const user = store.data.get(`zpeOperationalUsers/${admin.userId}`)!;
  user.repParticipation = true; user.repId = "rep-b"; user.mappingId = "mapping-admin";
  store.data.set("zpeOperationalUserRepMappings/mapping-admin", {
    agencyId: "agency-a", userId: admin.userId, repId: "rep-b", status: "ACTIVE", active: true, primary: true,
  });
  const assignment = structuredClone(store.data.get(`zpeAgencySetupRoleAssignments/${admin.userId}`));
  await write(store, command(), admin);
  assert.equal((await read(store, admin)).repId, "rep-b");
  assert.deepEqual(store.data.get(`zpeAgencySetupRoleAssignments/${admin.userId}`), assignment);
  await assert.rejects(() => write(store, command({ commandId: "old-own", dateKey: "2026-07-04" }), admin), /FORBIDDEN/);
  store.data.get("zpeOperationalUserRepMappings/mapping-admin")!.active = false;
  await assert.rejects(() => read(store, admin), /FORBIDDEN/);
});

test("transaction-time deleted-session and deleted-target guards prevent stale calendar writes", async () => {
  const guards = await import("../src/server/agency-setup/deletion-guard");
  for (const actor of [rep, admin]) {
    const store = fixture();
    store.data.set(guards.DELETED_PROVIDER_CUTOFFS + "/" + guards.deletedProviderCutoffDocumentId(actor.providerUid), {
      cutoffEpochSeconds: actor.authTimeSeconds,
    });
    const before = store.snapshot();
    await assert.rejects(() => write(store, command(actor.role === "ADMIN" ? { repId: "rep-b" } : {}), actor));
    assert.equal(store.snapshot(), before);
  }
  const store = fixture();
  store.data.set(guards.DELETED_REP_IDS + "/rep-b", { deleted: true });
  const before = store.snapshot();
  await assert.rejects(() => write(store, command({ repId: "rep-b" }), admin), /FORBIDDEN/);
  assert.equal(store.snapshot(), before);
});

test("selected Rep, role and same-agency boundaries reject unrelated or stale authority", async () => {
  const mutate = [
    (store: MemoryFirestore) => { store.data.get("zpeOperationalReps/rep-b")!.agencyId = "agency-b"; },
    (store: MemoryFirestore) => { store.data.get("zpeOperationalReps/rep-b")!.operationalStatus = "TEST"; },
    (store: MemoryFirestore) => { store.data.get("zpeOperationalReps/rep-b")!.lifecycleStatus = "INACTIVE"; },
    (store: MemoryFirestore) => { store.data.get(`zpeAgencySetupRoleAssignments/${admin.userId}`)!.templateVersion = 3; },
    (store: MemoryFirestore) => { store.data.get(`zpeAgencySetupRoleAssignments/${admin.userId}`)!.status = "INACTIVE"; },
    (store: MemoryFirestore) => { store.data.get(`zpeOperationalUsers/${admin.userId}`)!.status = "INACTIVE"; },
  ];
  for (const change of mutate) {
    const store = fixture(); change(store); const before = store.snapshot();
    await assert.rejects(() => write(store, command({ repId: "rep-b" }), admin));
    await assert.rejects(() => read(store, admin, "rep-b"));
    assert.equal(store.snapshot(), before);
  }
  const store = fixture(); const before = store.snapshot();
  await assert.rejects(() => write(store, command({ repId: "rep-b" })), /FORBIDDEN/);
  await assert.rejects(() => read(store, rep, "rep-b"), /FORBIDDEN/);
  for (const role of ["MANAGER", "VIEWER"])
    await assert.rejects(() => write(store, command(), { ...rep, role } as WorkingCalendarActor), /FORBIDDEN/);
  assert.equal(store.snapshot(), before);
});

test("own mapping changes and malformed calendar data are protected, never empty zero state", async () => {
  const store = fixture();
  store.data.get("zpeOperationalUserRepMappings/mapping-a")!.agencyId = "agency-b";
  await assert.rejects(() => read(store), /FORBIDDEN/);
  const malformedHoliday = fixture();
  malformedHoliday.data.get(root + "/performanceHolidays/2026-10-26")!.date = "2026-10-25";
  await assert.rejects(() => read(malformedHoliday), /DATA_INVALID/);
  const malformedIntent = fixture();
  await write(malformedIntent);
  malformedIntent.data.get(datePath())!.version = 0;
  await assert.rejects(() => read(malformedIntent), /DATA_INVALID/);
  const futureIntent = fixture();
  futureIntent.data.set(datePath("2026-10-31"), { agencyId: "agency-a", repId: "rep-a", dateKey: "2026-10-31",
    version: 1, selected: true, updatedAt: now.toISOString(), updatedByUserId: "user-a" });
  assert.equal((await read(futureIntent)).selections[0].dateKey, "2026-10-31");
});

test("calendar own-Rep reads and writes require a current compatible locked assignment", async () => {
  for (const version of [1, 2]) {
    const store = fixture();
    store.data.get(`zpeAgencySetupRoleAssignments/${rep.userId}`)!.templateVersion = version;
    await write(store);
    assert.equal((await read(store)).selections[0].selected, true);
    assert.equal(store.data.get(`zpeAgencySetupRoleAssignments/${rep.userId}`)!.templateVersion, version);
  }
  for (const invalid of [null, { status: "INACTIVE" }, { userId: "someone-else" }, { agencyId: "agency-b" },
    { roleId: "ADMIN" }, { templateVersion: 3 }, { templateVersion: "1" }]) {
    const store = fixture();
    const path = `zpeAgencySetupRoleAssignments/${rep.userId}`;
    if (invalid === null) store.data.delete(path);
    else Object.assign(store.data.get(path)!, invalid);
    const before = store.snapshot();
    await assert.rejects(() => read(store), /FORBIDDEN/);
    await assert.rejects(() => write(store), /FORBIDDEN/);
    assert.equal(store.snapshot(), before);
  }
});

test("replay rejects impossible null or mismatched state and only returns the narrow stored result", async () => {
  for (const replacement of [
    { selection: null, changed: true }, { selection: null, changed: false },
    { selection: { dateKey: "2026-10-24", selected: false, version: 1 }, changed: true },
    { selection: { dateKey: "2026-10-24", selected: true, version: 9 }, changed: true },
  ]) {
    const store = fixture(); await write(store);
    const receipt = [...store.data].find(([path]) => path.startsWith(root + "/workingCalendarRequests/"))![1];
    Object.assign(receipt.result as Data, replacement);
    const before = store.snapshot();
    await assert.rejects(() => write(store), /DATA_INVALID/);
    assert.equal(store.snapshot(), before);
  }
  const noOp = fixture();
  const remove = command({ action: "REMOVE" });
  await write(noOp, remove);
  assert.equal((await write(noOp, remove)).selection, null);
  const receipt = [...noOp.data].find(([path]) => path.startsWith(root + "/workingCalendarRequests/"))![1];
  (receipt.result as Data).changed = true;
  await assert.rejects(() => write(noOp, remove), /DATA_INVALID/);

  const narrow = fixture(); await write(narrow);
  const saved = [...narrow.data].find(([path]) => path.startsWith(root + "/workingCalendarRequests/"))![1].result as Data;
  saved.extra = "not part of response";
  (saved.selection as Data).extra = "not part of selection";
  assert.deepEqual(await write(narrow), { ok: true, selection: { dateKey: "2026-10-24", selected: true, version: 1 },
    changed: false, replayed: true });
});

test("same command id cannot create a second Admin target transition", async () => {
  const store = fixture();
  await write(store, command({ repId: "rep-a" }), admin);
  const before = store.snapshot();
  await assert.rejects(() => write(store, command({ repId: "rep-b" }), admin), /CONFLICT/);
  assert.equal(store.snapshot(), before);
});

test("route rejects anonymous requests and untrusted mutations without provider initialization", async () => {
  const route = await import("../src/app/api/august-mvp/working-calendar/route");
  const readResponse = await route.GET(new NextRequest("http://localhost:3000/api/august-mvp/working-calendar?monthKey=2026-10"));
  assert.equal(readResponse.status, 401);
  assert.equal(readResponse.headers.get("cache-control"), "no-store");
  const denied = await route.POST(new NextRequest("http://localhost:3000/api/august-mvp/working-calendar", {
    method: "POST", headers: { origin: "https://other.example" }, body: JSON.stringify(command()),
  }));
  assert.equal(denied.status, 403);
  const signedOut = await route.POST(new NextRequest("https://zpe-system-ajuiplwb6q-uc.a.run.app/api/august-mvp/working-calendar", {
    method: "POST", headers: { origin: "https://zpe-system-ajuiplwb6q-uc.a.run.app" }, body: JSON.stringify(command()),
  }));
  assert.equal(signedOut.status, 401);
});

const workingBatch = (overrides: Record<string, unknown> = {}) => ({ commandId: "batch-a", action: "SET_WORKING_DATES",
  monthKey: "2026-10", entries: [{ dateKey: "2026-10-24", expectedVersion: null }, { dateKey: "2026-10-25", expectedVersion: null }], ...overrides });
const availabilityBatch = (overrides: Record<string, unknown> = {}) => ({ commandId: "availability-a", action: "SET_AVAILABILITY",
  monthKey: "2026-10", entries: [{ dateKey: "2026-10-27", expectedVersion: null, workingHours: 2 },
    { dateKey: "2026-10-28", expectedVersion: null, workingHours: 4 }], ...overrides });
const batchWrite = async (store: MemoryFirestore, input: unknown = workingBatch(), actor = rep, clock = now) =>
  (await service).writeWorkingCalendarBatch(actor, input, store.asFirestore(), clock);
const availabilityPath = (date = "2026-10-27", repId = "rep-a") => `${root}/repWorkingCalendars/${repId}/availabilityDates/${date}`;
const availabilityTraces = (store: MemoryFirestore) => [...store.data.keys()].filter((key) => key.includes("/availabilityTrace/")).length;

test("availability, restoration and replay retain one committed journal version per actual change", async () => {
  const store = fixture();
  const events = () => [...store.data].filter(([path, value]) =>
    path.startsWith(root + "/competitionInputJournal/") && value.kind === "AVAILABILITY").map(([, value]) => value);
  await batchWrite(store, availabilityBatch());
  assert.equal(events().length, 2);
  assert.deepEqual(events().map((event) => (event.value as Data).workingHours).sort(), [2, 4]);
  assert.ok(events().every((event) => event.repId === "rep-a" && event.actorUserId === rep.userId));
  await batchWrite(store, availabilityBatch());
  assert.equal(events().length, 2, "original batch receipt replay adds no history");
  await batchWrite(store, availabilityBatch({ commandId: "restore-journal", entries: [
    { dateKey: "2026-10-27", expectedVersion: 1, workingHours: 8 }] }));
  assert.equal(events().length, 3);
  assert.equal((events().at(-1)!.value as Data).workingHours, 8);
  const before = store.snapshot();
  await assert.rejects(() => batchWrite(store, availabilityBatch({ commandId: "stale-journal", entries: [
    { dateKey: "2026-10-27", expectedVersion: 1, workingHours: 0 }] })), /CONFLICT/);
  assert.equal(store.snapshot(), before, "failed changes append neither facts nor journal");
});

test("batch parser bounds one month, unique dates, expected absence and canonical hours without coercion", () => {
  for (const hours of [0, 2, 4, 8, 0.01, 1.1, 7.99]) assert.equal(isWorkingCalendarHours(hours), true);
  for (const hours of ["", "2", null, undefined, NaN, Infinity, -1, 8.01, 2.001, 0.1 + 0.2]) {
    assert.equal(isWorkingCalendarHours(hours), false);
    assert.throws(() => parseWorkingCalendarBatchCommand(availabilityBatch({ entries: [
      { dateKey: "2026-10-27", expectedVersion: null, workingHours: hours }] })), /INVALID/);
  }
  for (const input of [workingBatch({ entries: [] }), workingBatch({ monthKey: "2026-13" }),
    workingBatch({ entries: [{ dateKey: "2026-10-24", expectedVersion: undefined }] }),
    workingBatch({ entries: [{ dateKey: "2026-10-24", expectedVersion: 0 }] }),
    workingBatch({ entries: [{ dateKey: "2026-10-24", expectedVersion: null, workingHours: 2 }] }),
    workingBatch({ entries: [{ dateKey: "2026-11-01", expectedVersion: null }] }),
    workingBatch({ entries: [{ dateKey: "2026-10-24", expectedVersion: null }, { dateKey: "2026-10-24", expectedVersion: null }] }),
    workingBatch({ monthKey: "2026-02", entries: [{ dateKey: "2026-02-30", expectedVersion: null }] }),
    workingBatch({ agencyId: "agency-b" }), workingBatch({ repId: "../rep" })])
    assert.throws(() => parseWorkingCalendarBatchCommand(input), /INVALID/);
  assert.deepEqual(parseWorkingCalendarBatchCommand(workingBatch({ entries: [
    { dateKey: "2026-10-25", expectedVersion: null }, { dateKey: "2026-10-24", expectedVersion: null }] })).entries.map((entry) => entry.dateKey),
  ["2026-10-24", "2026-10-25"]);
});

test("monthly mixed changed/no-op batch is atomic and replay never repeats transitions", async () => {
  const store = fixture(); await write(store);
  const input = workingBatch({ entries: [{ dateKey: "2026-10-24", expectedVersion: 1 }, { dateKey: "2026-10-25", expectedVersion: null }] });
  const result = await batchWrite(store, input);
  assert.deepEqual(result, { ok: true, action: "SET_WORKING_DATES", monthKey: "2026-10", selections: [
    { dateKey: "2026-10-24", selected: true, version: 1 }, { dateKey: "2026-10-25", selected: true, version: 1 }],
  availability: [], changed: true, replayed: false });
  assert.equal(traceCount(store), 2);
  assert.deepEqual(await batchWrite(store, input), { ...result, changed: false, replayed: true });
  const noOp = await batchWrite(store, workingBatch({ commandId: "all-noops", entries: [
    { dateKey: "2026-10-24", expectedVersion: 1 }, { dateKey: "2026-10-25", expectedVersion: 1 }] }));
  assert.equal(noOp.changed, false); assert.equal(traceCount(store), 2);
});

test("last-date version conflict or new ineligibility leaves all batch state, receipts and trace unchanged", async () => {
  for (const last of [{ dateKey: "2026-10-25", expectedVersion: 1 }, { dateKey: "2026-10-27", expectedVersion: null }]) {
    const store = fixture(); const before = store.snapshot();
    await assert.rejects(() => batchWrite(store, workingBatch({ entries: [
      { dateKey: "2026-10-24", expectedVersion: null }, last] })), /CONFLICT|INVALID/);
    assert.equal(store.snapshot(), before);
  }
  for (const failure of ["before-commit", "second-write"] as const) {
    const store = fixture(); const before = store.snapshot(); store.fail = failure;
    await assert.rejects(() => batchWrite(store)); assert.equal(store.snapshot(), before);
  }
});

test("lost batch response retries the whole immutable intent and command reuse with changed payload conflicts", async () => {
  const store = fixture(); store.fail = "lost-response";
  await assert.rejects(() => batchWrite(store)); assert.equal(traceCount(store), 2);
  store.fail = undefined;
  assert.equal((await batchWrite(store)).replayed, true); assert.equal(traceCount(store), 2);
  const before = store.snapshot();
  await assert.rejects(() => batchWrite(store, workingBatch({ entries: [{ dateKey: "2026-10-31", expectedVersion: null }] })), /CONFLICT/);
  await assert.rejects(() => batchWrite(store, availabilityBatch({ commandId: "batch-a" })), /CONFLICT/);
  assert.equal(store.snapshot(), before);
});

test("two-hour and future availability persist baseline/policy and restore Full day with distinct immutable history", async () => {
  const store = fixture(); const activityBefore = store.data.get("zpeFirstActivityTruthSliceReps/rep-a/activityRows/2026-10-24");
  await batchWrite(store, availabilityBatch());
  assert.deepEqual((await read(store)).availability, [
    { dateKey: "2026-10-27", workingHours: 2, standardHours: 8, version: 1 },
    { dateKey: "2026-10-28", workingHours: 4, standardHours: 8, version: 1 }]);
  assert.equal(store.data.get(availabilityPath())!.normalizationPolicy, WORKING_AVAILABILITY_POLICY);
  const restore = availabilityBatch({ commandId: "restore", entries: [{ dateKey: "2026-10-27", expectedVersion: 1, workingHours: 8 }] });
  await batchWrite(store, restore); assert.equal(availabilityTraces(store), 3);
  assert.equal(store.data.get(availabilityPath() + "/availabilityTrace/2")!.eventType, "AVAILABILITY_SET");
  assert.equal(((store.data.get(availabilityPath() + "/availabilityTrace/2")!.before) as Data).workingHours, 2);
  await batchWrite(store, availabilityBatch({ commandId: "already-full", entries: [{ dateKey: "2026-10-27", expectedVersion: 2, workingHours: 8 }] }));
  assert.equal(availabilityTraces(store), 3);
  assert.deepEqual(store.data.get("zpeFirstActivityTruthSliceReps/rep-a/activityRows/2026-10-24"), activityBefore);
});

test("availability batch conflict saves none, missing markers read as empty, malformed normalization is protected", async () => {
  const store = fixture(); assert.deepEqual((await read(store)).availability, []);
  const before = store.snapshot();
  await assert.rejects(() => batchWrite(store, availabilityBatch({ entries: [
    { dateKey: "2026-10-27", expectedVersion: null, workingHours: 0 },
    { dateKey: "2026-10-28", expectedVersion: 1, workingHours: 2 }] })), /CONFLICT/);
  assert.equal(store.snapshot(), before);
  await batchWrite(store, availabilityBatch());
  for (const change of [{ standardHours: 10 }, { normalizationPolicy: "other" }, { workingHours: 2.001 }, { agencyId: "agency-b" }]) {
    const value = store.data.get(availabilityPath())!; const original = structuredClone(value); Object.assign(value, change);
    await assert.rejects(() => read(store), /DATA_INVALID/); store.data.set(availabilityPath(), original);
  }
});

test("future calendar month is independently bounded and remove/re-add preserves saved availability and Activity", async () => {
  const store = fixture();
  await batchWrite(store, workingBatch({ entries: [{ dateKey: "2026-10-31", expectedVersion: null }] }));
  await batchWrite(store, availabilityBatch({ entries: [{ dateKey: "2026-10-31", expectedVersion: null, workingHours: 2 }] }));
  const availabilityBefore = structuredClone(store.data.get(availabilityPath("2026-10-31")));
  await write(store, command({ action: "REMOVE", commandId: "remove-planned", dateKey: "2026-10-31", monthKey: "2026-10", expectedVersion: 1 }));
  assert.deepEqual(store.data.get(availabilityPath("2026-10-31")), availabilityBefore);
  await batchWrite(store, workingBatch({ commandId: "re-add-planned", entries: [{ dateKey: "2026-10-31", expectedVersion: 2 }] }));
  assert.deepEqual(store.data.get(availabilityPath("2026-10-31")), availabilityBefore);
  assert.equal((await read(store)).selections[0].version, 3);
  const before = store.snapshot();
  for (const input of [workingBatch({ monthKey: "2026-11", entries: [{ dateKey: "2026-11-01", expectedVersion: null }] }),
    availabilityBatch({ monthKey: "2026-07", entries: [{ dateKey: "2026-07-27", expectedVersion: null, workingHours: 2 }] })])
    await assert.rejects(() => batchWrite(store, input), /INVALID|FORBIDDEN/);
  await assert.rejects(() => write(store, command({ dateKey: "2026-10-31", monthKey: "2026-09" })), /INVALID/);
  assert.equal(store.snapshot(), before);
  assert.ok(store.data.has("zpeFirstActivityTruthSliceReps/rep-a/activityRows/2026-10-24"));
});

test("availability never adds an unselected nonworking day; holiday eligibility changes abort the full add batch", async () => {
  const store = fixture(); const before = store.snapshot();
  await assert.rejects(() => batchWrite(store, availabilityBatch({ entries: [{ dateKey: "2026-10-26", expectedVersion: null, workingHours: 2 }] })), /INVALID/);
  assert.equal(store.snapshot(), before);
  store.data.get(root + "/performanceHolidays/2026-10-26")!.active = false;
  const changed = store.snapshot();
  await assert.rejects(() => batchWrite(store, workingBatch({ entries: [
    { dateKey: "2026-10-24", expectedVersion: null }, { dateKey: "2026-10-26", expectedVersion: null }] })), /INVALID/);
  assert.equal(store.snapshot(), changed);
});

test("batch authority rechecks legacy/current Admin, target agency/status and Rep own boundary", async () => {
  for (const version of [1, 2]) {
    const store = fixture(); store.data.get(`zpeAgencySetupRoleAssignments/${admin.userId}`)!.templateVersion = version;
    await batchWrite(store, availabilityBatch({ repId: "rep-b" }), admin);
    assert.equal((await read(store, admin, "rep-b")).availability.length, 2);
    assert.equal(store.data.get(`zpeAgencySetupRoleAssignments/${admin.userId}`)!.templateVersion, version);
    await assert.rejects(() => batchWrite(store, availabilityBatch({ commandId: "admin-no-personal" }), admin), /FORBIDDEN/);
  }
  for (const change of [{ agencyId: "agency-b" }, { operationalStatus: "TEST" }, { lifecycleStatus: "INACTIVE" }]) {
    const store = fixture(); Object.assign(store.data.get("zpeOperationalReps/rep-b")!, change); const before = store.snapshot();
    await assert.rejects(() => batchWrite(store, availabilityBatch({ repId: "rep-b" }), admin), /FORBIDDEN/);
    assert.equal(store.snapshot(), before);
  }
  const store = fixture(); const before = store.snapshot();
  await assert.rejects(() => batchWrite(store, availabilityBatch({ repId: "rep-b" })), /FORBIDDEN/);
  store.data.get(`zpeAgencySetupRoleAssignments/${rep.userId}`)!.status = "INACTIVE";
  await assert.rejects(() => batchWrite(store, availabilityBatch()), /FORBIDDEN/);
  assert.equal(availabilityTraces(store), 0); assert.ok(before);
});

test("availability lost-response replay is narrow and mixed full/no-op changes create only real traces", async () => {
  const store = fixture(); store.fail = "lost-response";
  await assert.rejects(() => batchWrite(store, availabilityBatch())); store.fail = undefined;
  const receipt = [...store.data].find(([path]) => path.startsWith(root + "/workingCalendarRequests/"))![1];
  (receipt.result as Data).extra = "not public";
  ((receipt.result as Data).availability as Data[])[0].extra = "not public";
  const result = await batchWrite(store, availabilityBatch());
  assert.equal(result.replayed, true); assert.equal("extra" in result, false);
  assert.equal("extra" in result.availability[0], false); assert.equal(availabilityTraces(store), 2);
  await batchWrite(store, availabilityBatch({ commandId: "mixed", entries: [
    { dateKey: "2026-10-27", expectedVersion: 1, workingHours: 2 }, { dateKey: "2026-10-28", expectedVersion: 1, workingHours: 0 }] }));
  assert.equal(availabilityTraces(store), 3);
  const before = store.snapshot();
  await assert.rejects(() => batchWrite(store, availabilityBatch({ entries: [{ dateKey: "2026-10-27", expectedVersion: 1, workingHours: 4 }] })), /CONFLICT/);
  assert.equal(store.snapshot(), before);
});

test("calendar version exhaustion cannot commit an unsafe next version", async () => {
  const store = fixture(); await batchWrite(store, availabilityBatch());
  store.data.get(availabilityPath())!.version = Number.MAX_SAFE_INTEGER;
  const before = store.snapshot();
  await assert.rejects(() => batchWrite(store, availabilityBatch({ commandId: "overflow", entries: [
    { dateKey: "2026-10-27", expectedVersion: Number.MAX_SAFE_INTEGER, workingHours: 4 }] })), /DATA_INVALID/);
  assert.equal(store.snapshot(), before);
});
