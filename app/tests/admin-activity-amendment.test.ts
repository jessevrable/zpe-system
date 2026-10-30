import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY } from "../src/august-mvp-shell/activity/types";
import { createInitialActivityFormValues, validateActivityEntryForm } from "../src/august-mvp-shell/activity/validation";
import { filterRowsForRepAndPeriod, sumActivityRows } from "../src/august-mvp-shell/stats/metrics";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const writer = import("../src/server/activity/activity-truth-write");
const domain = import("../src/server/agency-setup/domain");
const deletion = import("../src/server/agency-setup/deletion-guard");

type Data = Record<string, unknown>;
type Ref = { path: string; id: string; collection(name: string): Collection };
type Query = { path: string; field: string; value: unknown; maximum: number; limit(count: number): Query };
type Collection = { doc(id: string): Ref; where(field: string, operator: string, value: unknown): Query };
type Snapshot = { id: string; exists: boolean; data(): Data | undefined };

class MemoryStore {
  records = new Map<string, Data>();
  versions = new Map<string, number>();
  beforeCommit?: () => void;
  failReadPath?: string;
  doc(path: string): Ref { return this.collection(path.slice(0, path.lastIndexOf("/"))).doc(path.slice(path.lastIndexOf("/") + 1)); }
  collection(path: string): Collection {
    return {
      doc: (id) => ({ path: `${path}/${id}`, id, collection: (name) => this.collection(`${path}/${id}/${name}`) }),
      where: (field, _operator, value) => ({ path, field, value,
        maximum: Number.MAX_SAFE_INTEGER, limit(count) { return { ...this, maximum: count }; } }),
    };
  }
  put(path: string, data: Data) {
    this.records.set(path, structuredClone(data));
    this.versions.set(path, (this.versions.get(path) ?? 0) + 1);
  }
  remove(path: string) {
    this.records.delete(path);
    this.versions.set(path, (this.versions.get(path) ?? 0) + 1);
  }
  async runTransaction<T>(callback: (transaction: {
    get(ref: Ref | Query): Promise<Snapshot | { docs: Snapshot[] }>;
    set(ref: Ref, data: Data): void;
    create(ref: Ref, data: Data): void;
    update(ref: Ref, data: Data): void;
  }) => Promise<T>): Promise<T> {
    for (let attempt = 0; attempt < 3; attempt++) {
      const reads = new Map<string, number>();
      const writes: { path: string; data: Data; kind: "set" | "create" | "update" }[] = [];
      const value = await callback({
        get: async (ref) => {
          if (ref.path === this.failReadPath) throw new Error("synthetic availability read failure");
          if ("field" in ref) {
            const docs = [...this.records.entries()]
              .filter(([path, data]) => path.startsWith(`${ref.path}/`) &&
                path.slice(ref.path.length + 1).indexOf("/") === -1 && data[ref.field] === ref.value)
              .slice(0, ref.maximum).map(([path, data]) => {
                reads.set(path, this.versions.get(path) ?? 0);
                return { id: path.slice(path.lastIndexOf("/") + 1), exists: true, data: () => structuredClone(data) };
              });
            return { docs };
          }
          reads.set(ref.path, this.versions.get(ref.path) ?? 0);
          const data = this.records.get(ref.path);
          return { id: ref.id, exists: !!data, data: () => data && structuredClone(data) };
        },
        set: (ref, data) => writes.push({ path: ref.path, data: structuredClone(data), kind: "set" }),
        create: (ref, data) => writes.push({ path: ref.path, data: structuredClone(data), kind: "create" }),
        update: (ref, data) => writes.push({ path: ref.path, data: structuredClone(data), kind: "update" }),
      });
      const hook = this.beforeCommit;
      this.beforeCommit = undefined;
      hook?.();
      if ([...reads].some(([path, version]) => (this.versions.get(path) ?? 0) !== version)) continue;
      const pendingRecords = new Map(this.records), pendingVersions = new Map(this.versions);
      for (const item of writes) {
        const prior = pendingRecords.get(item.path);
        if (item.kind === "create" && prior !== undefined) throw new Error("create target already exists");
        if (item.kind === "update" && prior === undefined) throw new Error("update target was deleted");
        pendingRecords.set(item.path, item.kind === "update" ? { ...prior, ...item.data } : item.data);
        pendingVersions.set(item.path, (pendingVersions.get(item.path) ?? 0) + 1);
      }
      this.records = pendingRecords; this.versions = pendingVersions;
      return value;
    }
    throw new Error("synthetic transaction retry exhausted");
  }
}

const date = "2026-06-15";
const rowPath = `zpeFirstActivityTruthSliceReps/rep-one/activityRows/${date}`;
const actor = { agencyId: "agency-one", authTimeSeconds: 2_000_000_000, providerUid: "provider-one", userId: "admin-one" };

function originalRow(): ActivityOfficialRow {
  return {
    id: `production-activity-rep-one-${date}`, date,
    actingUser: { userId: "user-rep", displayName: "Original Rep" },
    activityOwnerRep: { repId: "rep-one", displayName: "Rep One" },
    userRepMappingStatus: "RESOLVED_SELF_ENTRY", selfEntry: true,
    status: "PRODUCTION_OFFICIAL_ACCEPTED", createdAt: "2026-06-15T18:00:00.000Z",
    updatedAt: "2026-06-15T18:00:00.000Z", editCount: 0,
    editReviewState: "INSIDE_SELF_EDIT_WINDOW",
    values: { calls: 12, talkTimeMinutes: 0, policyQuotes: 0, soldPolicies: 0, soldAllstateItems: 0,
      soldNonAllstateItems: 0, soldAllstatePremium: 0, soldNonAllstatePremium: 0,
      totalHouseholdsSold: 0, bundledHouseholds: 0, financialServicesReferrals: 0 },
    householdDetail: "", detailCompletion: { soldAllstatePremiumProvided: false,
      soldNonAllstatePremiumProvided: false, householdDetailProvided: false },
    sourceProvenance: { sourceChannel: "ACTIVITY_PAGE_FORM", sourceDocuments: [], productionPersistence: true,
      officialProductionPersistence: true, appLocalOnly: false, dogfoodMigrated: false,
      boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY },
    boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY, storageMode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
    productionPersistence: true, officialActivityState: true, officialProductionPersistence: true,
    sharedVisibleActivityState: false, feedsPersonalRepStats: true, feedsOfficialStats: false,
    feedsLeaderboard: false, feedsCompetitionStandings: false, feedsOperatingOverviewOfficialMetrics: false,
    feedsReportsOrExports: false, feedsCompensation: false, feedsCrmOrAllstate: false,
  };
}

async function fixture() {
  const store = new MemoryStore();
  const d = await domain;
  store.put("zpeOperationalUsers/admin-one", { agencyId: actor.agencyId, providerUid: actor.providerUid,
    approvedEmail: "admin@example.com", displayName: "Admin One", role: "ADMIN", status: "ACTIVE",
    accessSetting: "READY_FOR_FIRST_SIGN_IN", operationalStatus: "OPERATIONAL", draft: false });
  store.put("zpeAgencySetupRoleAssignments/admin-one", { agencyId: actor.agencyId, userId: actor.userId,
    roleId: "ADMIN", status: "ACTIVE", templateVersion: 2 });
  store.put(`zpeAgencySetupProviderBindings/${d.providerBindingDocumentId(actor.providerUid)}`,
    { agencyId: actor.agencyId, userId: actor.userId, providerUid: actor.providerUid,
      canonicalEmail: "admin@example.com" });
  store.put(`zpeAgencySetupEmailReservations/${d.reservationDocumentId("admin@example.com")}`,
    { agencyId: actor.agencyId, userId: actor.userId, canonicalEmail: "admin@example.com", status: "RESERVED" });
  store.put("zpeOperationalReps/rep-one", { agencyId: actor.agencyId, displayName: "Rep One",
    lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" });
  store.put("zpeOperationalUsers/user-rep", { agencyId: actor.agencyId, repId: "rep-one",
    mappingId: "mapping-rep-one", displayName: "Rep One", role: "REP", status: "ACTIVE" });
  store.put("zpeOperationalUserRepMappings/mapping-rep-one", { agencyId: actor.agencyId,
    userId: "user-rep", repId: "rep-one", active: true, primary: true, status: "ACTIVE" });
  store.put(rowPath, { rowJson: JSON.stringify(originalRow()) });
  return store;
}

function amendment(calls = "20") {
  const result = validateActivityEntryForm({ ...createInitialActivityFormValues(date), calls },
    new Date("2026-10-22T18:00:00Z"), { allowOlderExistingRowAmendment: true });
  assert.equal(result.valid, true);
  if (!result.valid) throw new Error("invalid synthetic amendment");
  return result.parsed;
}

async function amend(store: MemoryStore, calls = "20") {
  return (await writer).persistAdminActivityAmendment({ store: store as unknown as Firestore, actor,
    targetRepId: "rep-one", parsed: amendment(calls), rowId: originalRow().id,
    expectedRevision: { updatedAt: originalRow().updatedAt, editCount: 0 },
    timestamp: "2026-10-22T18:00:00.000Z" });
}

test("older saved row is amended with Admin actor, target owner and full revision lineage", async () => {
  const store = await fixture();
  const { row, trace } = await amend(store);
  assert.equal(row.selfEntry, false);
  assert.equal(row.actingUser.userId, actor.userId);
  assert.equal(row.activityOwnerRep.repId, "rep-one");
  assert.equal(row.editCount, 1);
  assert.equal(trace.actionType, "AMEND");
  assert.equal(trace.amendment?.agencyId, actor.agencyId);
  assert.equal(trace.amendment?.priorValues.calls, 12);
  assert.equal(trace.amendment?.resultingValues.calls, 20);
  assert.equal(trace.amendment?.priorRevision.editCount, 0);
  assert.equal(trace.amendment?.resultingRevision.editCount, 1);
  assert.equal((await amend(store)).row.editCount, 1, "uncertain retry returns the accepted amendment");
  const later = await (await writer).persistAdminActivityAmendment({
    store: store as unknown as Firestore, actor, targetRepId: "rep-one", parsed: amendment("23"),
    rowId: row.id, expectedRevision: { updatedAt: row.updatedAt, editCount: row.editCount },
    timestamp: "2026-10-22T18:00:01.000Z",
  });
  assert.equal(later.row.values.calls, 23, "a later audited correction can read the prior Admin-amended row");
  assert.equal(later.row.editCount, 2);
  const repPeriod = { kind: "month" as const, key: "2026-06", label: "June", rangeLabel: "June 2026",
    startsAt: new Date(2026, 5, 1), endsAt: new Date(2026, 5, 30) };
  const persisted = (await writer).parseStoredRow({ fields: {
    rowJson: { stringValue: store.records.get(rowPath)?.rowJson as string },
  } });
  const repRows = filterRowsForRepAndPeriod([persisted], "rep-one", repPeriod);
  assert.equal(repRows.length, 1, "the owning Rep's personal metrics retain the Admin-amended row");
  assert.equal(sumActivityRows(repRows).calls, 23);
});

const availabilityPath = `zpeAgencies/${actor.agencyId}/repWorkingCalendars/rep-one/availabilityDates/${date}`;
function availability(workingHours: number, patch: Data = {}): Data {
  return { agencyId: actor.agencyId, repId: "rep-one", dateKey: date, workingHours,
    standardHours: 8, normalizationPolicy: "WORKING_HOURS_8_V1", version: 1,
    updatedAt: "2026-10-22T17:00:00.000Z", updatedByUserId: actor.userId, ...patch };
}

async function ownFixture() {
  const store = await fixture();
  store.put("zpeOperationalUsers/user-rep", { agencyId: actor.agencyId, providerUid: "provider-rep",
    approvedEmail: "rep@example.com", displayName: "Rep One", role: "REP", status: "ACTIVE",
    accessSetting: "READY_FOR_FIRST_SIGN_IN", operationalStatus: "OPERATIONAL", draft: false,
    repId: "rep-one", mappingId: "mapping-rep-one" });
  return store;
}

async function ownWrite(store: MemoryStore, calls = "20", prior?: ActivityOfficialRow) {
  return (await writer).persistActivityTruthWrite({ store: store as unknown as Firestore, rowPath,
    tracePath: (id) => `${rowPath}/activityTrace/${id}`,
    actor: { id: "user-rep", displayName: "Rep One" }, ownerRep: { id: "rep-one", displayName: "Rep One" },
    identity: { kind: "PRODUCTION", agencyId: actor.agencyId, providerUid: "provider-rep",
      approvedEmail: "rep@example.com", userId: "user-rep", repId: "rep-one", mappingId: "mapping-rep-one", role: "REP" },
    parsed: amendment(calls), actionType: prior ? "UPDATE" : "CREATE",
    ...(prior ? { rowId: prior.id, expectedRevision: { updatedAt: prior.updatedAt, editCount: prior.editCount } } : {}),
    timestamp: "2026-10-22T18:00:00.000Z" });
}

test("full-day OOO locks own and Admin create/amend without changing saved values or audit", async () => {
  for (const lane of ["own-create", "own-update", "admin-create", "admin-amend"] as const) {
    const store = lane.startsWith("own") ? await ownFixture() : await fixture();
    if (lane.endsWith("create")) store.remove(rowPath);
    store.put(availabilityPath, availability(0));
    const before = structuredClone([...store.records]);
    const write = lane === "own-create" ? () => ownWrite(store) : lane === "own-update"
      ? () => ownWrite(store, "20", originalRow()) : lane === "admin-create"
        ? () => createOnAbsent(store) : () => amend(store);
    await assert.rejects(write, (error: unknown) =>
      (error as { protectedReason?: string; status?: number }).protectedReason === "ACTIVITY_DAY_OOO" &&
      (error as { status?: number }).status === 409);
    assert.deepEqual([...store.records], before, lane);
  }
});

test("normal absence, two-hour/half/full declarations and restoration retain ordinary write lanes", async () => {
  for (const hours of [undefined, 2, 4, 8]) {
    for (const lane of ["own-create", "own-update", "admin-create", "admin-amend"] as const) {
      const store = lane.startsWith("own") ? await ownFixture() : await fixture();
      if (lane.endsWith("create")) store.remove(rowPath);
      if (hours !== undefined) store.put(availabilityPath, availability(hours));
      const result = lane === "own-create" ? await ownWrite(store) : lane === "own-update"
        ? await ownWrite(store, "20", originalRow()) : lane === "admin-create"
          ? await createOnAbsent(store) : await amend(store);
      assert.equal(result.row.values.calls, 20, `${lane}:${hours}`);
      assert.equal(result.row.activityOwnerRep.repId, "rep-one");
    }
  }
  const store = await ownFixture();
  store.remove(rowPath);
  store.put(availabilityPath, availability(0));
  await assert.rejects(() => ownWrite(store));
  store.put(availabilityPath, availability(2, { version: 2 }));
  assert.equal((await ownWrite(store)).row.values.calls, 20);
});

test("failed, foreign, malformed or invalid availability cannot become normal capacity", async () => {
  for (const lane of ["own", "admin"] as const) {
    for (const patch of [
      { agencyId: "foreign-agency" }, { repId: "foreign-rep" }, { dateKey: "2026-06-16" },
      { workingHours: -1 }, { workingHours: 9 }, { workingHours: 2.001 }, { workingHours: "2" },
      { standardHours: 7 }, { version: 0 }, { normalizationPolicy: "UNKNOWN" },
      { updatedAt: "invalid" }, { updatedByUserId: "" },
    ]) {
      const store = lane === "own" ? await ownFixture() : await fixture();
      store.put(availabilityPath, availability(2, patch));
      const before = structuredClone([...store.records]);
      await assert.rejects(() => lane === "own" ? ownWrite(store, "20", originalRow()) : amend(store),
        (error: unknown) => (error as { protectedReason?: string }).protectedReason === "ACTIVITY_AVAILABILITY_UNAVAILABLE");
      assert.deepEqual([...store.records], before);
    }
    const store = lane === "own" ? await ownFixture() : await fixture();
    store.failReadPath = availabilityPath;
    const before = structuredClone([...store.records]);
    await assert.rejects(() => lane === "own" ? ownWrite(store, "20", originalRow()) : amend(store),
      (error: unknown) => (error as { protectedReason?: string }).protectedReason === "ACTIVITY_AVAILABILITY_UNAVAILABLE");
    assert.deepEqual([...store.records], before);
  }
});

test("concurrent OOO commit wins against uncommitted own/Admin Activity via the shared read fence", async () => {
  for (const lane of ["own-create", "own-update", "admin-create", "admin-amend"] as const) {
    const store = lane.startsWith("own") ? await ownFixture() : await fixture();
    if (lane.endsWith("create")) store.remove(rowPath);
    const original = store.records.get(rowPath);
    store.beforeCommit = () => store.put(availabilityPath, availability(0));
    const write = lane === "own-create" ? () => ownWrite(store) : lane === "own-update"
      ? () => ownWrite(store, "20", originalRow()) : lane === "admin-create"
        ? () => createOnAbsent(store) : () => amend(store);
    await assert.rejects(write, (error: unknown) =>
      (error as { protectedReason?: string }).protectedReason === "ACTIVITY_DAY_OOO");
    assert.deepEqual(store.records.get(rowPath), original, lane);
    assert.equal([...store.records.keys()].some((path) => path.includes("/activityTrace/")), false);
  }
});

test("Activity committed before OOO remains in actuals and genuine own/Admin receipt replay stays read-only", async () => {
  for (const lane of ["own-create", "own-update", "admin-create", "admin-amend"] as const) {
    const store = lane.startsWith("own") ? await ownFixture() : await fixture();
    if (lane.endsWith("create")) store.remove(rowPath);
    const write = lane === "own-create" ? () => ownWrite(store) : lane === "own-update"
      ? () => ownWrite(store, "20", originalRow()) : lane === "admin-create"
        ? () => createOnAbsent(store) : () => amend(store);
    const first = await write();
    store.put(availabilityPath, availability(0));
    const before = structuredClone([...store.records]);
    const replayed = await write();
    assert.equal(replayed.trace.id, first.trace.id, lane);
    assert.deepEqual([...store.records], before, lane);
    const official = (await writer).parseStoredRow({ fields: {
      rowJson: { stringValue: String(store.records.get(rowPath)?.rowJson) },
    } });
    assert.equal(sumActivityRows([official]).calls, 20, "OOO does not filter saved Activity actuals");
  }
});

test("stored Admin rows with an invalid amendment lineage still fail closed", async () => {
  for (const mismatch of [
    { selfEntry: true, status: "PRODUCTION_OFFICIAL_UPDATED", editCount: 1 },
    { selfEntry: false, status: "PRODUCTION_OFFICIAL_ACCEPTED", editCount: 1 },
    { selfEntry: false, status: "PRODUCTION_OFFICIAL_UPDATED", editCount: 0 },
  ]) {
    const store = await fixture();
    store.put(rowPath, { rowJson: JSON.stringify({ ...originalRow(),
      userRepMappingStatus: "ADMIN_AMENDMENT", ...mismatch }) });
    await assert.rejects(() => amend(store), (error: unknown) =>
      (error as { protectedReason?: string }).protectedReason === "SCHEMA_OR_VERSION_MISMATCH");
  }
});

test("detail-only Admin amendment preserves prior and resulting official detail in its immutable receipt", async () => {
  const store = await fixture();
  const before = { ...originalRow(), householdDetail: "Original household note",
    detailCompletion: { ...originalRow().detailCompletion, householdDetailProvided: true } };
  store.put(rowPath, { rowJson: JSON.stringify(before) });
  const form = { ...createInitialActivityFormValues(date), calls: "12",
    householdDetail: "Corrected household note" };
  const validation = validateActivityEntryForm(form, new Date("2026-10-22T18:00:00Z"),
    { allowOlderExistingRowAmendment: true });
  assert.equal(validation.valid, true);
  if (!validation.valid) throw new Error("invalid synthetic detail amendment");
  const { row, trace } = await (await writer).persistAdminActivityAmendment({
    store: store as unknown as Firestore, actor, targetRepId: "rep-one", parsed: validation.parsed,
    rowId: before.id, expectedRevision: { updatedAt: before.updatedAt, editCount: before.editCount },
    timestamp: "2026-10-22T18:00:00.000Z",
  });
  assert.equal(row.householdDetail, "Corrected household note");
  assert.deepEqual(trace.amendment?.priorValues, before.values);
  assert.equal(trace.amendment?.priorHouseholdDetail, "Original household note");
  assert.equal(trace.amendment?.submittedHouseholdDetail, "Corrected household note");
  assert.equal(trace.amendment?.resultingHouseholdDetail, row.householdDetail);
  assert.deepEqual(trace.amendment?.priorDetailCompletion, before.detailCompletion);
  assert.deepEqual(trace.amendment?.resultingDetailCompletion, row.detailCompletion);
});

test("an unchanged Admin submission does not manufacture an amendment and a corrupt receipt fails closed", async () => {
  const store = await fixture();
  await assert.rejects(() => amend(store, "12"), (error: unknown) =>
    (error as { protectedReason?: string }).protectedReason === "ACTIVITY_ROW_CONFLICT");
  assert.equal([...store.records.keys()].filter((path) => path.includes("/activityTrace/")).length, 0);
  const accepted = await amend(store);
  const tracePath = `${rowPath}/activityTrace/${accepted.trace.id}`;
  const traceData = store.records.get(tracePath)!;
  const trace = JSON.parse(traceData.traceJson as string);
  trace.amendment.priorRevision.editCount = 999;
  store.put(tracePath, { ...traceData, traceJson: JSON.stringify(trace) });
  await assert.rejects(() => amend(store), (error: unknown) =>
    (error as { protectedReason?: string }).protectedReason === "SCHEMA_OR_VERSION_MISMATCH");
  assert.equal(JSON.parse(store.records.get(rowPath)!.rowJson as string).editCount, 1);
});

test("Admin amendment rejects invalid or inactive assignments, cross-agency, TEST, missing and deleted targets", async () => {
  const guard = await deletion;
  for (const mutate of [
    (s: MemoryStore) => s.put("zpeAgencySetupRoleAssignments/admin-one", { agencyId: actor.agencyId,
      userId: actor.userId, roleId: "ADMIN", status: "ACTIVE", templateVersion: 3 }),
    (s: MemoryStore) => s.put("zpeAgencySetupRoleAssignments/admin-one", { agencyId: actor.agencyId,
      userId: actor.userId, roleId: "ADMIN", status: "ACTIVE", templateVersion: "1" }),
    (s: MemoryStore) => s.put("zpeAgencySetupRoleAssignments/admin-one", { agencyId: actor.agencyId,
      userId: actor.userId, roleId: "ADMIN", status: "INACTIVE", templateVersion: 1 }),
    (s: MemoryStore) => s.remove("zpeAgencySetupRoleAssignments/admin-one"),
    (s: MemoryStore) => s.put("zpeOperationalReps/rep-one", { agencyId: "another-agency",
      displayName: "Rep One", lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" }),
    (s: MemoryStore) => s.put("zpeOperationalReps/rep-one", { agencyId: actor.agencyId,
      displayName: "Rep One", lifecycleStatus: "TEST", operationalStatus: "TEST" }),
    (s: MemoryStore) => s.remove(rowPath),
    (s: MemoryStore) => s.put(`${guard.DELETED_REP_IDS}/rep-one`, { userId: "former-user" }),
  ]) {
    const store = await fixture();
    mutate(store);
    const before = structuredClone([...store.records]);
    await assert.rejects(() => amend(store));
    assert.deepEqual([...store.records], before, "denial must not write Activity, traces or history markers");
    assert.equal(JSON.parse(store.records.get(rowPath)?.rowJson as string || "null")?.values.calls ?? 12, 12);
  }
});

test("row revision race and transaction-time role revocation cannot overwrite the latest row", async () => {
  for (const changedPath of [rowPath, "zpeAgencySetupRoleAssignments/admin-one"]) {
    const store = await fixture();
    store.beforeCommit = () => {
      const existing = store.records.get(changedPath)!;
      store.put(changedPath, changedPath === rowPath
        ? { ...existing, rowJson: JSON.stringify({ ...originalRow(), updatedAt: "2026-10-22T17:00:00Z", editCount: 1 }) }
        : { ...existing, status: "INACTIVE" });
    };
    await assert.rejects(() => amend(store));
    assert.equal([...store.records.keys()].filter((path) => path.includes("/activityTrace/")).length, 0);
  }
});

async function createOnAbsent(store: MemoryStore, calls = "20", householdDetail = "") {
  const result = validateActivityEntryForm({ ...createInitialActivityFormValues(date), calls, householdDetail },
    new Date("2026-10-22T18:00:00Z"), { allowOlderExistingRowAmendment: true });
  assert.equal(result.valid, true);
  if (!result.valid) throw new Error("invalid synthetic Admin creation");
  return (await writer).persistAdminActivityCreation({ store: store as unknown as Firestore, actor,
    targetRepId: "rep-one", parsed: result.parsed, timestamp: "2026-10-22T18:00:00.000Z" });
}

test("legacy and current Admin assignments can amend and create with the same audit protections and no migration", async () => {
  const assignmentPath = "zpeAgencySetupRoleAssignments/admin-one";
  for (const templateVersion of [1, 2]) {
    const amendmentStore = await fixture();
    amendmentStore.put(assignmentPath, { ...amendmentStore.records.get(assignmentPath), templateVersion });
    const priorAssignment = structuredClone(amendmentStore.records.get(assignmentPath));
    const amended = await amend(amendmentStore);
    assert.equal(amended.row.values.calls, 20);
    assert.equal(amended.trace.actionType, "AMEND");
    assert.equal(amended.row.actingUser.userId, actor.userId);
    assert.equal(amended.row.activityOwnerRep.repId, "rep-one");
    assert.equal(amended.trace.amendment?.priorRevision.editCount, 0);
    assert.equal(amended.trace.amendment?.resultingRevision.editCount, 1);
    assert.deepEqual(amendmentStore.records.get(assignmentPath), priorAssignment);

    const creationStore = await fixture();
    creationStore.put(assignmentPath, { ...creationStore.records.get(assignmentPath), templateVersion });
    creationStore.remove(rowPath);
    const creationAssignment = structuredClone(creationStore.records.get(assignmentPath));
    const created = await createOnAbsent(creationStore);
    assert.equal(created.trace.actionType, "CREATE");
    assert.equal(created.trace.adminCreation?.priorState, "ABSENT");
    assert.equal(created.row.actingUser.userId, actor.userId);
    assert.equal(created.row.activityOwnerRep.repId, "rep-one");
    assert.deepEqual(creationStore.records.get(assignmentPath), creationAssignment);
  }
});

test("Admin creates an absent older day with immutable absent-state CREATE lineage and safe receipt retry", async () => {
  const store = await fixture();
  store.remove(rowPath);
  const { row, trace } = await createOnAbsent(store);
  assert.equal(row.userRepMappingStatus, "ADMIN_CREATE");
  assert.equal(row.selfEntry, false);
  assert.equal(row.editCount, 0);
  assert.equal(row.actingUser.userId, actor.userId);
  assert.equal(row.activityOwnerRep.repId, "rep-one");
  assert.equal(trace.actionType, "CREATE");
  assert.equal(trace.statusTransition?.from, "NO_PRIOR_ROW");
  assert.equal(trace.adminCreation?.priorState, "ABSENT");
  assert.equal(trace.adminCreation?.agencyId, actor.agencyId);
  assert.deepEqual(trace.adminCreation?.submittedValues, row.values);
  assert.equal(store.records.get("zpeOperationalReps/rep-one")?.hasOperationalActivity, true);
  assert.equal(store.records.get("zpeOperationalUsers/user-rep")?.hasOperationalActivity, true);
  assert.equal((await createOnAbsent(store)).trace.id, trace.id, "uncertain retry confirms exact CREATE receipt");
  const parsed = (await writer).parseStoredRow({ fields: {
    rowJson: { stringValue: store.records.get(rowPath)?.rowJson as string },
  } });
  assert.equal(parsed.userRepMappingStatus, "ADMIN_CREATE");
  const changed = await (await writer).persistAdminActivityAmendment({
    store: store as unknown as Firestore, actor, targetRepId: "rep-one", parsed: amendment("24"),
    rowId: row.id, expectedRevision: { updatedAt: row.updatedAt, editCount: row.editCount },
    timestamp: "2026-10-22T18:00:01.000Z",
  });
  assert.equal(changed.row.editCount, 1);
  assert.equal(changed.trace.amendment?.priorValues.calls, 20);
});

test("empty and zero-only Admin create leaves the day absent; meaningful note-only stays non-active", async () => {
  const store = await fixture();
  store.remove(rowPath);
  await assert.rejects(() => createOnAbsent(store, "0"), (error: unknown) =>
    (error as { status?: number }).status === 400);
  assert.equal(store.records.has(rowPath), false);
  const { row, trace } = await createOnAbsent(store, "", "Customer follow-up note");
  assert.equal(row.values.calls, 0);
  assert.equal(row.householdDetail, "Customer follow-up note");
  assert.equal(trace.adminCreation?.priorState, "ABSENT");
  assert.equal(sumActivityRows([row]).calls, 0);
  assert.equal(store.records.get("zpeOperationalReps/rep-one")?.hasOperationalActivity, true);
  assert.equal(store.records.get("zpeOperationalUsers/user-rep")?.hasOperationalActivity, true);
});

test("concurrent Rep creation conflicts with an Admin expected-absent create without overwrite", async () => {
  const store = await fixture();
  store.remove(rowPath);
  store.beforeCommit = () => store.put(rowPath, { rowJson: JSON.stringify(originalRow()) });
  await assert.rejects(() => createOnAbsent(store), (error: unknown) =>
    (error as { protectedReason?: string }).protectedReason === "ACTIVITY_ROW_CONFLICT");
  assert.equal(JSON.parse(store.records.get(rowPath)?.rowJson as string).values.calls, 12);
  assert.equal([...store.records.keys()].filter((path) => path.includes("/activityTrace/")).length, 0);
});

test("Admin create rejects a stale owner mapping without writing Activity or history markers", async () => {
  const store = await fixture();
  store.remove(rowPath);
  store.put("zpeOperationalUsers/user-rep", { ...store.records.get("zpeOperationalUsers/user-rep"),
    mappingId: "other-mapping" });
  await assert.rejects(() => createOnAbsent(store), (error: unknown) =>
    (error as { protectedReason?: string }).protectedReason === "SCHEMA_OR_VERSION_MISMATCH");
  assert.equal(store.records.has(rowPath), false);
  assert.equal(store.records.get("zpeOperationalReps/rep-one")?.hasOperationalActivity, undefined);
  assert.equal(store.records.get("zpeOperationalUsers/user-rep")?.hasOperationalActivity, undefined);
});

test("Admin create denies cross-agency, TEST, deleted target and transaction-time role revocation", async () => {
  const guard = await deletion;
  for (const mutate of [
    (store: MemoryStore) => store.put("zpeOperationalReps/rep-one", { agencyId: "other-agency",
      displayName: "Rep One", lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" }),
    (store: MemoryStore) => store.put("zpeOperationalReps/rep-one", { agencyId: actor.agencyId,
      displayName: "Rep One", lifecycleStatus: "TEST", operationalStatus: "TEST" }),
    (store: MemoryStore) => store.put(`${guard.DELETED_REP_IDS}/rep-one`, { userId: "old-user" }),
    (store: MemoryStore) => { store.beforeCommit = () => store.put("zpeAgencySetupRoleAssignments/admin-one",
      { agencyId: actor.agencyId, userId: actor.userId, roleId: "ADMIN", status: "INACTIVE", templateVersion: 2 }); },
  ]) {
    const store = await fixture();
    store.remove(rowPath);
    mutate(store);
    await assert.rejects(() => createOnAbsent(store));
    assert.equal(store.records.has(rowPath), false);
  }
});

test("Admin create rejects a corrupt CREATE receipt and a future effective date", async () => {
  const store = await fixture();
  store.remove(rowPath);
  const { trace } = await createOnAbsent(store);
  const tracePath = `${rowPath}/activityTrace/${trace.id}`;
  const stored = store.records.get(tracePath)!;
  const altered = JSON.parse(stored.traceJson as string);
  altered.adminCreation.priorState = "PRESENT";
  store.put(tracePath, { ...stored, traceJson: JSON.stringify(altered) });
  await assert.rejects(() => createOnAbsent(store), (error: unknown) =>
    (error as { protectedReason?: string }).protectedReason === "SCHEMA_OR_VERSION_MISMATCH");
  const parsed = amendment("20");
  const write = await writer;
  await assert.rejects(() => write.persistAdminActivityCreation({
    store: store as unknown as Firestore, actor, targetRepId: "rep-one",
    parsed: { ...parsed, date: "2999-01-01" }, timestamp: "2026-10-22T18:00:00.000Z",
  }), (error: unknown) => (error as { status?: number }).status === 400);
});

test("Admin create rejects noncanonical duplicate date keys before any row write", async () => {
  const store = await fixture();
  store.remove(rowPath);
  const write = await writer;
  for (const invalidDate of ["2026-06-17 ", "2026-6-17", "2026-06-32"]) {
    const validated = validateActivityEntryForm({ ...createInitialActivityFormValues(date),
      date: invalidDate, calls: "20" }, new Date("2026-10-22T18:00:00Z"),
    { allowOlderExistingRowAmendment: true });
    assert.equal(validated.valid, false);
    await assert.rejects(() => write.persistAdminActivityCreation({
      store: store as unknown as Firestore, actor, targetRepId: "rep-one",
      parsed: { ...amendment("20"), date: invalidDate }, timestamp: "2026-10-22T18:00:00.000Z",
    }), (error: unknown) => (error as { status?: number }).status === 400);
  }
  assert.equal(store.records.has(rowPath), false);
  assert.equal([...store.records.keys()].filter((path) => path.includes("/activityRows/")).length, 0);
});
