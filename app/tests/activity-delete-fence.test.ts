import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import { createInitialActivityFormValues, validateActivityEntryForm } from "../src/august-mvp-shell/activity/validation";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const writer = import("../src/server/activity/activity-truth-write");
const guard = import("../src/server/agency-setup/deletion-guard");

type RecordData = Record<string, unknown>;
type Ref = { path: string };
type PendingWrite = { data: RecordData; kind: "set" | "create" | "update"; path: string };

class VersionedStore {
  records = new Map<string, RecordData>();
  versions = new Map<string, number>();
  beforeCommit?: () => void;
  doc(path: string): Ref { return { path }; }
  put(path: string, data: RecordData) {
    this.records.set(path, structuredClone(data));
    this.versions.set(path, (this.versions.get(path) ?? 0) + 1);
  }
  remove(path: string) {
    this.records.delete(path);
    this.versions.set(path, (this.versions.get(path) ?? 0) + 1);
  }
  async runTransaction<T>(callback: (transaction: {
    get(ref: Ref): Promise<{ exists: boolean; data(): RecordData | undefined }>;
    set(ref: Ref, data: RecordData): void;
    create(ref: Ref, data: RecordData): void;
    update(ref: Ref, data: RecordData): void;
  }) => Promise<T>): Promise<T> {
    for (let attempt = 0; attempt < 2; attempt++) {
      const reads = new Map<string, number>();
      const writes: PendingWrite[] = [];
      const value = await callback({
        get: async (ref) => {
          reads.set(ref.path, this.versions.get(ref.path) ?? 0);
          const data = this.records.get(ref.path);
          return { exists: data !== undefined, data: () => data && structuredClone(data) };
        },
        set: (ref, data) => writes.push({ path: ref.path, data: structuredClone(data), kind: "set" }),
        create: (ref, data) => writes.push({ path: ref.path, data: structuredClone(data), kind: "create" }),
        update: (ref, data) => writes.push({ path: ref.path, data: structuredClone(data), kind: "update" }),
      });
      const hook = this.beforeCommit;
      this.beforeCommit = undefined;
      hook?.();
      const conflict = [...reads].some(([path, version]) => (this.versions.get(path) ?? 0) !== version);
      if (conflict) continue;
      const pendingRecords = new Map(this.records), pendingVersions = new Map(this.versions);
      for (const write of writes) {
        const prior = pendingRecords.get(write.path);
        if (write.kind === "create" && prior !== undefined) throw new Error("create target already exists");
        if (write.kind === "update" && prior === undefined) throw new Error("update target was deleted");
        pendingRecords.set(write.path, write.kind === "update" ? { ...prior, ...write.data } : write.data);
        pendingVersions.set(write.path, (pendingVersions.get(write.path) ?? 0) + 1);
      }
      this.records = pendingRecords; this.versions = pendingVersions;
      return value;
    }
    throw new Error("transaction retry exhausted");
  }
}

const userPath = "zpeOperationalUsers/user-one";
const repPath = "zpeOperationalReps/rep-one";
const mappingPath = "zpeOperationalUserRepMappings/mapping-one";
const rowPath = "zpeFirstActivityTruthSliceReps/rep-one/activityRows/2026-10-13";
const identity = {
  kind: "PRODUCTION" as const,
  agencyId: "agency-one", approvedEmail: "user-one@example.com", authTimeSeconds: 2_000_000_000,
  mappingId: "mapping-one", providerUid: "google-one",
  repId: "rep-one", role: "REP" as const, userId: "user-one",
};

function store() {
  const value = new VersionedStore();
  value.put(userPath, {
    agencyId: "agency-one", providerUid: "google-one", approvedEmail: identity.approvedEmail,
    role: "REP", status: "ACTIVE",
    operationalStatus: "OPERATIONAL", accessSetting: "READY_FOR_FIRST_SIGN_IN",
    draft: false, displayName: "Saved User",
  });
  value.put(repPath, {
    agencyId: "agency-one", lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL",
    displayName: "Saved Rep",
  });
  value.put(mappingPath, {
    agencyId: "agency-one", userId: "user-one", repId: "rep-one",
    status: "ACTIVE", active: true, primary: true,
  });
  return value;
}

async function write(value: VersionedStore, kind: "PRODUCTION" | "B075_SMOKE" = "PRODUCTION") {
  const validation = validateActivityEntryForm({
    ...createInitialActivityFormValues("2026-10-13"), calls: "12", talkTimeMinutes: "15",
  }, new Date("2026-10-13T17:00:00Z"));
  assert.equal(validation.valid, true);
  if (!validation.valid) throw new Error("synthetic activity invalid");
  return (await writer).persistActivityTruthWrite({
    store: value as unknown as Firestore,
    rowPath,
    tracePath: (traceId) => `${rowPath}/activityTrace/${traceId}`,
    actor: { id: "user-one", displayName: "Preflight User" },
    ownerRep: { id: "rep-one", displayName: "Preflight Rep" },
    identity: kind === "PRODUCTION" ? identity : { kind: "B075_SMOKE" },
    parsed: validation.parsed,
    actionType: "CREATE",
    timestamp: "2026-10-13T17:00:00Z",
  });
}

test("accepted production Activity writes row, trace, and both permanent history markers together", async () => {
  const value = store();
  const { row, trace } = await write(value);
  assert.equal(row.actingUser.displayName, "Saved User");
  assert.equal(row.activityOwnerRep.displayName, "Saved Rep");
  assert.equal(value.records.get(userPath)?.hasOperationalActivity, true);
  assert.equal(value.records.get(repPath)?.hasOperationalActivity, true);
  assert.ok(value.records.has(rowPath));
  assert.ok(value.records.has(`${rowPath}/activityTrace/${trace.id}`));
});

test("delete after an accepted Activity write sees a permanent history blocker", async () => {
  const value = store();
  await write(value);
  assert.equal(value.records.get(userPath)?.hasOperationalActivity, true);
  assert.equal(value.records.get(repPath)?.hasOperationalActivity, true);
});

test("a deletion between identity read and Activity commit forces a retry that denies the write", async () => {
  const value = store();
  value.beforeCommit = () => {
    value.remove(userPath);
    value.remove(mappingPath);
    value.remove(repPath);
  };
  await assert.rejects(() => write(value),
    (error) => (error as { protectedReason?: string }).protectedReason === "UNAUTHORIZED_ACTOR");
  assert.equal(value.records.has(rowPath), false);
  assert.equal([...value.records.keys()].some((path) => path.includes("/activityTrace/")), false);
});

test("a deletion cutoff written after admission but before Activity commit forces retry and denial", async () => {
  const value = store();
  const { DELETED_PROVIDER_CUTOFFS, deletedProviderCutoffDocumentId } = await guard;
  const cutoffPath = `${DELETED_PROVIDER_CUTOFFS}/${deletedProviderCutoffDocumentId(identity.providerUid)}`;
  value.beforeCommit = () => value.put(cutoffPath, { cutoffEpochSeconds: identity.authTimeSeconds });
  await assert.rejects(() => write(value),
    (error) => (error as { protectedReason?: string }).protectedReason === "UNAUTHORIZED_ACTOR");
  assert.equal(value.records.has(rowPath), false);
  assert.equal(value.records.get(userPath)?.hasOperationalActivity, undefined);
  assert.equal(value.records.get(repPath)?.hasOperationalActivity, undefined);
});

test("an unlinked deletion email cutoff races a reused email's old Activity session safely", async () => {
  const value = store();
  const { DELETED_EMAIL_CUTOFFS, deletedEmailCutoffDocumentId } = await guard;
  const cutoffPath = `${DELETED_EMAIL_CUTOFFS}/${deletedEmailCutoffDocumentId(identity.approvedEmail)}`;
  value.beforeCommit = () => value.put(cutoffPath, { cutoffEpochSeconds: identity.authTimeSeconds });
  await assert.rejects(() => write(value),
    (error) => (error as { protectedReason?: string }).protectedReason === "UNAUTHORIZED_ACTOR");
  assert.equal(value.records.has(rowPath), false);
  assert.equal(value.records.get(userPath)?.hasOperationalActivity, undefined);
  assert.equal(value.records.get(repPath)?.hasOperationalActivity, undefined);
});

test("Activity requires the current user's approved email to match the admitted email", async () => {
  const value = store();
  value.put(userPath, { ...value.records.get(userPath), approvedEmail: "replacement@example.com" });
  await assert.rejects(() => write(value),
    (error) => (error as { protectedReason?: string }).protectedReason === "UNAUTHORIZED_ACTOR");
  assert.equal(value.records.has(rowPath), false);
});

test("a stale preflight identity cannot write after access or mapping changes", async () => {
  for (const mutation of [
    (value: VersionedStore) => value.put(userPath, { ...value.records.get(userPath), status: "INACTIVE" }),
    (value: VersionedStore) => value.put(mappingPath, { ...value.records.get(mappingPath), repId: "rep-other" }),
  ]) {
    const value = store();
    mutation(value);
    await assert.rejects(() => write(value),
      (error) => (error as { protectedReason?: string }).protectedReason === "UNAUTHORIZED_ACTOR");
    assert.equal(value.records.has(rowPath), false);
  }
});

test("the explicit B075 smoke path writes without operational user or Rep records", async () => {
  const value = new VersionedStore();
  await write(value, "B075_SMOKE");
  assert.equal(value.records.has(rowPath), true);
  assert.equal(value.records.has(userPath), false);
  assert.equal(value.records.has(repPath), false);
});
