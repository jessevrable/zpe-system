import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test, { before } from "node:test";
import { Timestamp, type Firestore } from "firebase-admin/firestore";
import {
  AGENCY_SETUP_COLLECTIONS,
  LOCKED_ROLE_TEMPLATE_VERSION,
  activationAuthorizationId,
  mappingDocumentId,
  providerBindingDocumentId,
  reservationDocumentId,
} from "../src/server/agency-setup/domain";
import type { AgencySetupActor } from "../src/server/agency-setup/firestore-service";

const DELETED_EMAIL_CUTOFFS = "zpeAgencySetupDeletedEmailCutoffs";
const DELETED_PROVIDER_CUTOFFS = "zpeAgencySetupDeletedProviderCutoffs";
const DELETED_REP_IDS = "zpeAgencySetupDeletedRepIds";
const DELETED_USER_IDS = "zpeAgencySetupDeletedUserIds";
const DELETION_AUDIT_EVENTS = "zpeAgencySetupDeletionAuditEvents";
const PROOF_COVERAGE_PATH = "zpeAgencySetupDeletionProofCoverage/current";
const syntheticReportDigest = "a".repeat(64);
process.env.ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256 = syntheticReportDigest;
process.env.ZPE_AGENCY_SETUP_DELETION_PROJECT_ID = "demo-zpe-agency-setup";
process.env.ZPE_AGENCY_SETUP_DELETION_DATABASE_ID = "(default)";
const VERIFIED_SYNTHETIC_COVERAGE = {
  status: "VERIFIED", schemaVersion: 1,
  writerGeneration: "B084_TARGET_SCOPED_V1", projectId: "demo-zpe-agency-setup",
  databaseId: "(default)", rootManifestDigest: "b".repeat(64),
  descendantManifestDigest: "c".repeat(64), indexManifestDigest: "d".repeat(64),
  queryManifestVersion: 1, reportDigest: syntheticReportDigest,
};
function deletedEmailCutoffDocumentId(email: string) {
  return createHash("sha256").update(`zpe-deleted-email-cutoff:${email}`).digest("hex");
}
function deletedProviderCutoffDocumentId(uid: string) {
  return createHash("sha256").update(`zpe-deleted-provider-cutoff:${uid}`).digest("hex");
}

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const deletionModule = import("../src/server/agency-setup/deletion-service");
before(async () => {
  Object.assign(VERIFIED_SYNTHETIC_COVERAGE,
    (await deletionModule).AGENCY_SETUP_DELETION_PROOF_MANIFEST);
});

type Data = Record<string, unknown>;
type Filter = { field: string; value: unknown };
type Write = { kind: "set" | "update" | "delete" | "create"; path: string; data?: Data };

class FakeSnapshot {
  constructor(readonly path: string, private readonly value?: Data, private readonly store?: FakeStore) {}
  get id() { return this.path.split("/").at(-1)!; }
  get ref() { return new FakeRef(this.path, this.store); }
  get exists() { return this.value !== undefined; }
  data() { return this.value && { ...this.value }; }
}

class FakeRef {
  constructor(readonly path: string, private readonly store?: FakeStore) {}
  get id() { return this.path.split("/").at(-1)!; }
  collection(id: string) { return new FakeQuery(`${this.path}/${id}`, false, [], undefined, this.store); }
  async listCollections() {
    if (!this.store) throw new Error("Missing fake store");
    const prefix = `${this.path}/`;
    return [...new Set([...this.store.data.keys()]
      .filter((path) => path.startsWith(prefix))
      .map((path) => path.slice(prefix.length).split("/")[0]))].map((id) => ({ id }));
  }
}

class FakeQuery {
  constructor(
    readonly path: string,
    readonly group = false,
    readonly filters: readonly Filter[] = [],
    readonly maximum?: number,
    readonly store?: FakeStore,
    readonly afterPath?: string,
  ) {}
  doc(id: string) { return new FakeRef(`${this.path}/${id}`, this.store); }
  async get() {
    if (!this.store) throw new Error("Missing fake store");
    return this.store.query(this);
  }
  async listDocuments() {
    if (!this.store || this.group) throw new Error("Unsupported fake listDocuments");
    const prefix = `${this.path}/`;
    const references = [...new Set([...this.store.data.keys()]
      .filter((path) => path.startsWith(prefix))
      .map((path) => path.slice(prefix.length).split("/")[0]))]
      .map((id) => this.doc(id));
    this.store.listedDocuments.push({ path: this.path, count: references.length });
    return references;
  }
  where(field: string, operator: string, value: unknown) {
    assert.equal(operator, "==");
    return new FakeQuery(this.path, this.group, [...this.filters, { field, value }], this.maximum, this.store, this.afterPath);
  }
  orderBy() { return this; }
  startAfter(snapshot: FakeSnapshot) {
    return new FakeQuery(this.path, this.group, this.filters, this.maximum, this.store, snapshot.path);
  }
  limit(maximum: number) {
    return new FakeQuery(this.path, this.group, this.filters, maximum, this.store, this.afterPath);
  }
}

function fieldAt(data: Data, field: string): unknown {
  return field.split(".").reduce<unknown>((value, key) =>
    value && typeof value === "object" ? (value as Data)[key] : undefined, data);
}

function compareFirestorePaths(left: string, right: string): number {
  const leftSegments = left.split("/");
  const rightSegments = right.split("/");
  for (let index = 0; index < Math.min(leftSegments.length, rightSegments.length); index++) {
    const comparison = Buffer.compare(Buffer.from(leftSegments[index]), Buffer.from(rightSegments[index]));
    if (comparison !== 0) return comparison;
  }
  return leftSegments.length - rightSegments.length;
}

class FakeStore {
  projectId = "demo-zpe-agency-setup";
  databaseId = "(default)";
  readonly data = new Map<string, Data>();
  readonly versions = new Map<string, number>();
  readonly listedDocuments: Array<{ path: string; count: number }> = [];
  readonly queriedDocuments: Array<{ path: string; group: boolean; filters: readonly Filter[]; count: number }> = [];
  failCommit = false;
  failQueryForPath?: string;
  failPageForQuery?: string;
  repeatPageForQuery?: string;
  beforeCommit?: () => void;
  committed = 0;
  constructor(seed: Record<string, Data> = {}) {
    for (const [path, data] of Object.entries(seed)) this.put(path, data);
  }
  toJSON() { return { projectId: this.projectId }; }
  put(path: string, data: Data) {
    this.data.set(path, { ...data });
    this.versions.set(path, (this.versions.get(path) ?? 0) + 1);
  }
  read(path: string) { return new FakeSnapshot(path, this.data.get(path), this); }
  collection(path: string) { return new FakeQuery(path, false, [], undefined, this); }
  collectionGroup(path: string) { return new FakeQuery(path, true, [], undefined, this); }
  async listCollections() {
    return [...new Set([...this.data.keys()].map((path) => path.split("/")[0]))]
      .map((id) => ({ id }));
  }
  query(query: FakeQuery) {
    if (this.failQueryForPath === query.path) throw new Error("FAKE_TARGET_QUERY_FAILURE");
    if (this.failPageForQuery === query.path && query.afterPath) {
      throw new Error("FAKE_SECOND_PAGE_READ_FAILURE");
    }
    const afterPath = this.repeatPageForQuery === query.path ? undefined : query.afterPath;
    const docs = [...this.data.entries()].filter(([path, data]) => {
      const parts = path.split("/");
      const inCollection = query.group
        ? parts.length >= 2 && parts.at(-2) === query.path
        : parts.length === query.path.split("/").length + 1 && path.startsWith(`${query.path}/`);
      return inCollection && (!afterPath || compareFirestorePaths(path, afterPath) > 0) &&
        query.filters.every(({ field, value }) => fieldAt(data, field) === value);
    }).sort(([a], [b]) => compareFirestorePaths(a, b))
      .slice(0, query.maximum ?? Number.MAX_SAFE_INTEGER)
      .map(([path, value]) => new FakeSnapshot(path, value, this));
    this.queriedDocuments.push({
      path: query.path, group: query.group, filters: query.filters, count: docs.length,
    });
    return { docs };
  }
  snapshot() { return JSON.stringify([...this.data.entries()].sort(([a], [b]) => a.localeCompare(b))); }
  async runTransaction<T>(callback: (transaction: {
    get: (reference: FakeRef | FakeQuery) => Promise<FakeSnapshot | { docs: FakeSnapshot[] }>;
    set: (reference: FakeRef, data: Data) => void;
    create: (reference: FakeRef, data: Data) => void;
    update: (reference: FakeRef, data: Data) => void;
    delete: (reference: FakeRef) => void;
  }) => Promise<T>): Promise<T> {
    for (let attempt = 0; attempt < 2; attempt++) {
      const reads = new Map<string, number>();
      const writes: Write[] = [];
      const transaction = {
        get: async (reference: FakeRef | FakeQuery) => {
          assert.equal(writes.length, 0, "Firestore reads must precede writes");
          if (reference instanceof FakeQuery) return this.query(reference);
          reads.set(reference.path, this.versions.get(reference.path) ?? 0);
          return this.read(reference.path);
        },
        set: (reference: FakeRef, data: Data) => { writes.push({ kind: "set", path: reference.path, data }); },
        create: (reference: FakeRef, data: Data) => { writes.push({ kind: "create", path: reference.path, data }); },
        update: (reference: FakeRef, data: Data) => { writes.push({ kind: "update", path: reference.path, data }); },
        delete: (reference: FakeRef) => { writes.push({ kind: "delete", path: reference.path }); },
      };
      const result = await callback(transaction);
      if (this.beforeCommit && writes.length) {
        const hook = this.beforeCommit;
        this.beforeCommit = undefined;
        hook();
      }
      if ([...reads].some(([path, version]) => (this.versions.get(path) ?? 0) !== version)) {
        if (attempt === 0) continue;
        throw new Error("FAKE_TRANSACTION_CONFLICT");
      }
      if (this.failCommit && writes.length) throw new Error("FAKE_AUDIT_COMMIT_FAILURE");
      for (const write of writes) {
        if (write.kind === "delete") this.data.delete(write.path);
        else if (write.kind === "update") {
          assert.ok(this.data.has(write.path));
          this.put(write.path, { ...this.data.get(write.path), ...write.data });
        } else {
          if (write.kind === "create") assert.equal(this.data.has(write.path), false);
          this.put(write.path, write.data!);
        }
      }
      this.committed += writes.length;
      return result;
    }
    throw new Error("FAKE_TRANSACTION_CONFLICT");
  }
}

const actor: AgencySetupActor = {
  agencyId: "agency-one", userId: "admin-one", providerUid: "admin-provider", authTimeSeconds: 1000,
};
const cookie = "opaque-verified-session-cookie-for-deletion-tests";
const fixedNow = () => 2_000_000;
const at = (collection: string, id: string) => `${collection}/${id}`;
const targetEmail = "person@example.com";
const repId = "rep-one";
const mappingId = mappingDocumentId("user-one");

function seed(linked = true): FakeStore {
  const records: Record<string, Data> = {
    [PROOF_COVERAGE_PATH]: VERIFIED_SYNTHETIC_COVERAGE,
    [at(AGENCY_SETUP_COLLECTIONS.users, "admin-one")]: {
      agencyId: "agency-one", approvedEmail: "admin@example.com", displayName: "Admin One",
      accessSetting: "READY_FOR_FIRST_SIGN_IN", status: "ACTIVE", draft: false,
      operationalStatus: "OPERATIONAL", role: "ADMIN", setupVersion: 1,
      providerUid: "admin-provider", verifiedEmail: "admin@example.com", emailVerified: true,
    },
    [at(AGENCY_SETUP_COLLECTIONS.users, "user-one")]: {
      agencyId: "agency-one", approvedEmail: targetEmail, displayName: "Person One",
      accessSetting: "READY_FOR_FIRST_SIGN_IN", status: "ACTIVE", draft: false,
      operationalStatus: "OPERATIONAL", role: "REP", setupVersion: 4,
      mappingId, repId,
      ...(linked ? { providerUid: "person-provider", verifiedEmail: targetEmail, emailVerified: true } : {}),
    },
    [at(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one")]: {
      agencyId: "agency-one", userId: "admin-one", roleId: "ADMIN",
      status: "ACTIVE", templateVersion: LOCKED_ROLE_TEMPLATE_VERSION,
    },
    [at(AGENCY_SETUP_COLLECTIONS.roleAssignments, "user-one")]: {
      agencyId: "agency-one", userId: "user-one", roleId: "REP",
      status: "ACTIVE", templateVersion: LOCKED_ROLE_TEMPLATE_VERSION,
    },
    [at(AGENCY_SETUP_COLLECTIONS.emailReservations, reservationDocumentId("admin@example.com"))]: {
      agencyId: "agency-one", userId: "admin-one", canonicalEmail: "admin@example.com", status: "RESERVED",
    },
    [at(AGENCY_SETUP_COLLECTIONS.emailReservations, reservationDocumentId(targetEmail))]: {
      agencyId: "agency-one", userId: "user-one", canonicalEmail: targetEmail, status: "RESERVED",
    },
    [at(AGENCY_SETUP_COLLECTIONS.providerBindings, providerBindingDocumentId("admin-provider"))]: {
      agencyId: "agency-one", userId: "admin-one", canonicalEmail: "admin@example.com", providerUid: "admin-provider",
    },
    [at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId)]: {
      agencyId: "agency-one", userId: "user-one", repId, active: true, primary: true, status: "ACTIVE",
    },
    [at(AGENCY_SETUP_COLLECTIONS.reps, repId)]: {
      agencyId: "agency-one", displayName: "Person One", hireDate: "2026-07-01",
      lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL",
    },
    [at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-setup")]: {
      actorUserId: "admin-one", actorType: "ADMIN", agencyId: "agency-one",
      eventId: "target-setup", occurredAt: Timestamp.fromMillis(1_700_000_000_000),
      targetUserId: "user-one", targetRepId: repId,
      eventType: "USER_SETUP_CREATED", outcome: "SUCCESS", setupVersion: 1,
      resultingApprovedEmail: targetEmail,
    },
    ...Object.fromEntries([2, 3, 4].map((setupVersion) => [
      at(AGENCY_SETUP_COLLECTIONS.auditEvents, `target-update-${setupVersion}`), {
        actorUserId: "admin-one", actorType: "ADMIN", agencyId: "agency-one",
        eventId: `target-update-${setupVersion}`,
        occurredAt: Timestamp.fromMillis(1_700_000_000_000 + setupVersion),
        targetUserId: "user-one", targetRepId: repId,
        eventType: "USER_SETUP_UPDATED", outcome: "SUCCESS", setupVersion,
        resultingApprovedEmail: targetEmail,
      },
    ])),
    [at(AGENCY_SETUP_COLLECTIONS.saveRequests, "save-receipt")]: {
      actorUserId: "admin-one", agencyId: "agency-one", userId: "user-one",
      baseVersion: 3, resultVersion: 4, fingerprint: "redacted-hash", fingerprintVersion: 1,
    },
  };
  if (linked) records[at(AGENCY_SETUP_COLLECTIONS.providerBindings, providerBindingDocumentId("person-provider"))] = {
    agencyId: "agency-one", userId: "user-one", canonicalEmail: targetEmail, providerUid: "person-provider",
  };
  return new FakeStore(records);
}

async function service(store: FakeStore) {
  const { FirestoreAgencySetupDeletionService } = await deletionModule;
  return new FirestoreAgencySetupDeletionService(store as unknown as Firestore, fixedNow);
}

async function previewAndDelete(store: FakeStore) {
  const deletion = await service(store);
  const beforePreview = store.snapshot();
  const writesBeforePreview = store.committed;
  const preview = await deletion.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  assert.ok(preview.previewRef);
  assert.equal(store.snapshot(), beforePreview);
  assert.equal(store.committed, writesBeforePreview);
  const result = await deletion.delete(actor, {
    userId: "user-one", setupVersion: preview.setupVersion,
    previewRef: preview.previewRef, confirmUserId: "user-one", confirmation: "DELETE",
  }, cookie);
  return { deletion, preview, result };
}

test("prelaunch proof defaults closed without a separately verified coverage report", async () => {
  for (const coverage of [undefined, { ...VERIFIED_SYNTHETIC_COVERAGE, reportDigest: "unverified" }]) {
    const store = seed();
    if (coverage) store.put(PROOF_COVERAGE_PATH, coverage);
    else store.data.delete(PROOF_COVERAGE_PATH);
    // Old data can hide a target dependency below an unrelated missing parent;
    // the new marker on a user alone cannot certify that the old data is clean.
    store.put(`${AGENCY_SETUP_COLLECTIONS.mappings}/missing-parent/legacyHistory/row`, {
      userId: "user-one",
    });
    const before = store.snapshot();
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
    assert.equal(store.snapshot(), before);
  }
});

test("a verified-looking report cannot authorize deletion without the release pin", async () => {
  const store = seed();
  const pinned = process.env.ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256;
  delete process.env.ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256;
  try {
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
    assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
  } finally {
    process.env.ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256 = pinned;
  }
});

test("coverage identity, manifest and generation mismatch fail closed", async () => {
  for (const patch of [
    { reportDigest: "f".repeat(64) }, { projectId: "live-project" },
    { databaseId: "other" }, { writerGeneration: "older-writer" },
    { rootManifestDigest: "f".repeat(64) },
    { descendantManifestDigest: "f".repeat(64) },
    { indexManifestDigest: "f".repeat(64) }, { queryManifestVersion: 2 },
  ]) {
    const store = seed();
    store.put(PROOF_COVERAGE_PATH, { ...VERIFIED_SYNTHETIC_COVERAGE, ...patch });
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE",
      JSON.stringify(patch));
  }
});

test("coverage cannot authorize a different actual Firestore client identity", async () => {
  for (const mismatch of ["projectId", "databaseId"] as const) {
    const store = seed();
    store[mismatch] = "other-demo-database";
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  }
});

test("the pre-competition B084 coverage cannot certify the extended retained competition stores", async () => {
  // Exact descriptor digest before B088's new nested stores/writers. Matching
  // project/database, VERIFIED status and the release pin do not renew coverage.
  const preCompetitionDigest = "b90cfee347dde69baafda3af53cd31b7fac1a23fe8a73e2a2f00c502e04e4b9a";
  const current = (await deletionModule).AGENCY_SETUP_DELETION_PROOF_MANIFEST;
  assert.notEqual(current.descendantManifestDigest, preCompetitionDigest);
  const store = seed();
  store.put(PROOF_COVERAGE_PATH, { ...VERIFIED_SYNTHETIC_COVERAGE,
    descendantManifestDigest: preCompetitionDigest });
  await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
});

test("missing, duplicate or malformed prelaunch setup audit lineage blocks deletion", async () => {
  for (const alter of [
    (store: FakeStore) => { store.data.delete(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-update-3")); },
    (store: FakeStore) => { store.put(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "duplicate-v2"), {
      ...store.read(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-update-2")).data(),
      eventId: "duplicate-v2",
    }); },
    (store: FakeStore) => { store.put(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-update-4"), {
      ...store.read(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-update-4")).data(),
      occurredAt: "not-a-timestamp",
    }); },
  ]) {
    const store = seed();
    alter(store);
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false);
    assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
    assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
  }
});

test("eligible linked Rep deletion removes ZPE identity atomically and keeps restricted receipts", async () => {
  const store = seed();
  const { deletion, preview, result } = await previewAndDelete(store);
  assert.deepEqual(result, { deletedUserId: "user-one", replayed: false });
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, false);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.reps, repId)).exists, false);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId)).exists, false);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.emailReservations, reservationDocumentId(targetEmail))).exists, false);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.providerBindings, providerBindingDocumentId("person-provider"))).exists, false);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-setup")).exists, false);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.saveRequests, "save-receipt")).data()?.removedAt !== undefined, true);
  assert.equal(store.read(at(DELETED_USER_IDS, "user-one")).exists, true);
  assert.equal(store.read(at(DELETED_REP_IDS, repId)).exists, true);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "admin-one")).data()?.hasAdministrativeHistory, true);
  assert.equal(store.read(at(DELETED_EMAIL_CUTOFFS, deletedEmailCutoffDocumentId(targetEmail))).data()?.cutoffEpochSeconds, 2000);
  assert.equal(store.read(at(DELETED_PROVIDER_CUTOFFS, deletedProviderCutoffDocumentId("person-provider"))).data()?.cutoffEpochSeconds, 2000);
  assert.equal([...store.data.keys()].filter((path) => path.startsWith(`${DELETION_AUDIT_EVENTS}/`)).length, 1);
  assert.equal(store.snapshot().includes("person-provider"), false);
  const replay = await deletion.delete(actor, {
    userId: "user-one", setupVersion: preview.setupVersion, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE",
  }, "fresh-session-cookie-after-uncertain-response");
  assert.deepEqual(replay, { deletedUserId: "user-one", replayed: true });
});

test("unlinked deletion still writes hashed email cutoff", async () => {
  const store = seed(false);
  await previewAndDelete(store);
  assert.equal(store.read(at(DELETED_EMAIL_CUTOFFS, deletedEmailCutoffDocumentId(targetEmail))).exists, true);
  assert.equal([...store.data.keys()].some((path) => path.startsWith(`${DELETED_PROVIDER_CUTOFFS}/`)), false);
});

test("no-Rep setup can be removed without inventing a Rep tombstone", async () => {
  const store = seed(false);
  const targetPath = at(AGENCY_SETUP_COLLECTIONS.users, "user-one");
  const target = store.read(targetPath).data()!;
  delete target.mappingId;
  delete target.repId;
  store.put(targetPath, { ...target, role: "VIEWER" });
  store.put(at(AGENCY_SETUP_COLLECTIONS.roleAssignments, "user-one"), {
    agencyId: "agency-one", userId: "user-one", roleId: "VIEWER",
    status: "ACTIVE", templateVersion: LOCKED_ROLE_TEMPLATE_VERSION,
  });
  store.data.delete(at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId));
  store.data.delete(at(AGENCY_SETUP_COLLECTIONS.reps, repId));
  for (const auditId of ["target-setup", "target-update-2", "target-update-3", "target-update-4"]) {
    const path = at(AGENCY_SETUP_COLLECTIONS.auditEvents, auditId);
    store.put(path, { ...store.read(path).data(), targetRepId: null });
  }
  await previewAndDelete(store);
  assert.equal([...store.data.keys()].some((path) => path.startsWith(`${DELETED_REP_IDS}/`)), false);
});

test("one exclusive legacy mapping ID remains eligible after lineage proof", async () => {
  const store = seed(false);
  const legacyMappingId = "legacy-primary-map";
  const targetPath = at(AGENCY_SETUP_COLLECTIONS.users, "user-one");
  store.put(targetPath, { ...store.read(targetPath).data(), mappingId: legacyMappingId });
  store.put(at(AGENCY_SETUP_COLLECTIONS.mappings, legacyMappingId),
    store.read(at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId)).data()!);
  store.data.delete(at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId));
  await previewAndDelete(store);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.mappings, legacyMappingId)).exists, false);
});

test("target owner and actor Activity rows block without mutation", async () => {
  for (const [path, data] of [
    ["zpeFirstActivityTruthSliceReps/rep-one/activityRows/2026-10-01", {
      actingUserId: "someone-else", activityOwnerRepId: repId,
      rowJson: JSON.stringify({ actingUser: { userId: "someone-else" }, activityOwnerRep: { repId } }),
    }],
    ["zpeFirstActivityTruthSliceReps/other-rep/activityRows/2026-10-01", {
      actingUserId: "user-one", activityOwnerRepId: "other-rep",
      rowJson: JSON.stringify({ actingUser: { userId: "user-one" }, activityOwnerRep: { repId: "other-rep" } }),
    }],
  ] as const) {
    const store = seed();
    store.put(path, data);
    const before = store.snapshot();
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false, path);
    assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
    assert.equal(store.snapshot(), before);
  }
});

test("monotonic marker and actor setup history block deletion", async () => {
  const store = seed();
  store.put(at(AGENCY_SETUP_COLLECTIONS.users, "user-one"), {
    ...store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).data(), hasOperationalActivity: true,
  });
  store.put(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "acted-elsewhere"), {
    agencyId: "agency-one", actorUserId: "user-one", targetUserId: "other-user",
  });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
  assert.ok(preview.blockingReasons.includes("ACTOR_HISTORY"));
});

test("B091 target performance history blocks read-only preview and stale final deletion", async () => {
  for (const collection of ["performanceAssignments", "performanceRepGoals"]) {
    const store = seed();
    const deletion = await service(store);
    const clean = await deletion.preview(actor, "user-one", cookie);
    assert.equal(clean.eligible, true);
    store.put(`${AGENCY_SETUP_COLLECTIONS.agencies}/agency-one/${collection}/${repId}`, { agencyId: "agency-one", version: 1, history: [] });
    const before = store.snapshot();
    const preview = await deletion.preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false);
    assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
    assert.equal(preview.previewRef, undefined);
    assert.equal(store.snapshot(), before);
    await assert.rejects(() => deletion.delete(actor, { userId: "user-one", setupVersion: clean.setupVersion,
      previewRef: clean.previewRef!, confirmUserId: "user-one", confirmation: "DELETE" }, cookie),
    (error: unknown) => (error as { reason?: string }).reason === "DELETE_BLOCKED");
    assert.equal(store.snapshot(), before);
  }
});
test("B091 missing performance parents with descendants fail closed", async () => {
  for (const collection of ["performanceAssignments", "performanceRepGoals"]) {
    const store = seed();
    store.put(`${AGENCY_SETUP_COLLECTIONS.agencies}/agency-one/${collection}/${repId}/unexpected/history`, { value: true });
    const before = store.snapshot();
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
    assert.equal(store.snapshot(), before);
  }
});
test("B091 unrelated performance histories do not block the target", async () => {
  const store = seed();
  store.put(`${AGENCY_SETUP_COLLECTIONS.agencies}/agency-one/performanceAssignments/other-rep`, { version: 1, history: [] });
  store.put(`${AGENCY_SETUP_COLLECTIONS.agencies}/other-agency/performanceRepGoals/${repId}`, { version: 1, history: [] });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
});

test("prior destructive actor history remains restricted and blocks deleting that Admin", async () => {
  const store = seed();
  store.put(at(DELETION_AUDIT_EVENTS, "prior-delete"), {
    actorUserId: "user-one", agencyId: "agency-one", targetUserId: "other-user",
    action: "NO_HISTORY_ZPE_USER_DELETED",
  });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("ACTOR_HISTORY"));
});

test("prior restricted deletion audit referring to target Rep or mapping blocks reuse", async () => {
  for (const reference of [{ targetRepId: repId }, { targetMappingId: mappingId }]) {
    const store = seed();
    store.put(at(DELETION_AUDIT_EVENTS, "prior-delete"), {
      actorUserId: "other-admin", agencyId: "agency-one",
      targetUserId: "other-user", ...reference,
      action: "NO_HISTORY_ZPE_USER_DELETED",
    });
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false);
    assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
  }
});

test("duplicate or foreign reservation and binding identity claims block deletion", async () => {
  const cases: Array<[string, Data, boolean]> = [
    [at(AGENCY_SETUP_COLLECTIONS.emailReservations, "other-reservation"), {
      agencyId: "foreign-agency", userId: "foreign-user", canonicalEmail: targetEmail,
    }, true],
    [at(AGENCY_SETUP_COLLECTIONS.providerBindings, "other-provider-binding"), {
      agencyId: "foreign-agency", userId: "foreign-user", providerUid: "person-provider",
      canonicalEmail: "foreign@example.com",
    }, true],
    [at(AGENCY_SETUP_COLLECTIONS.providerBindings, "other-email-binding"), {
      agencyId: "foreign-agency", userId: "foreign-user", providerUid: "foreign-provider",
      canonicalEmail: targetEmail,
    }, true],
    [at(AGENCY_SETUP_COLLECTIONS.providerBindings, "unlinked-email-binding"), {
      agencyId: "foreign-agency", userId: "foreign-user", providerUid: "foreign-provider",
      canonicalEmail: targetEmail,
    }, false],
  ];
  for (const [path, data, linked] of cases) {
    const store = seed(linked);
    store.put(path, data);
    const before = store.snapshot();
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false, path);
    assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"), path);
    assert.equal(store.snapshot(), before);
  }
});

test("shared or ambiguous Rep mapping and recovery markers block deletion", async () => {
  const store = seed();
  store.put(at(AGENCY_SETUP_COLLECTIONS.mappings, "foreign"), {
    agencyId: "agency-one", userId: "other-user", repId, active: false, primary: true, status: "INACTIVE",
  });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("SHARED_REP"));
});

test("foreign users referencing the mapping directly or through activation authorization block deletion", async () => {
  for (const foreignReference of [
    { mappingId },
    { activationAuthorization: { mappingId } },
  ]) {
    const store = seed();
    store.put(at(AGENCY_SETUP_COLLECTIONS.users, "foreign-user"), {
      agencyId: "foreign-agency", ...foreignReference,
    });
    const before = store.snapshot();
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false);
    assert.ok(preview.blockingReasons.includes("SHARED_REP"));
    assert.equal(store.snapshot(), before);
  }
});

test("target activation authorization with a different mapping blocks deletion", async () => {
  const store = seed(false);
  const path = at(AGENCY_SETUP_COLLECTIONS.users, "user-one");
  store.put(path, { ...store.read(path).data(), activationAuthorization: {
    repId, mappingId: "other-mapping", userId: "user-one",
  } });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
});

test("foreign activation authorization user or approved email references block deletion", async () => {
  for (const foreignReference of [
    { userId: "user-one", approvedEmail: "foreign@example.com" },
    { userId: "foreign-user", approvedEmail: targetEmail },
  ]) {
    const store = seed();
    store.put(at(AGENCY_SETUP_COLLECTIONS.users, "foreign-user"), {
      agencyId: "foreign-agency", activationAuthorization: {
        repId: "other-rep", mappingId: "other-mapping", ...foreignReference,
      },
    });
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false);
    assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
  }
});

test("target activation authorization identity fields must match the setup record", async () => {
  const validAuthorization = {
    authorizationId: activationAuthorizationId("user-one", 4), agencyId: "agency-one",
    approvedEmail: targetEmail, mappingId, repId, role: "REP",
    setupVersion: 4, userId: "user-one",
  };
  const valid = seed(false);
  const path = at(AGENCY_SETUP_COLLECTIONS.users, "user-one");
  valid.put(path, { ...valid.read(path).data(), activationAuthorization: validAuthorization });
  assert.equal((await (await service(valid)).preview(actor, "user-one", cookie)).eligible, true);
  for (const patch of [
    { userId: "foreign-user" }, { agencyId: "foreign-agency" },
    { approvedEmail: "foreign@example.com" }, { repId: "other-rep" },
    { mappingId: "other-mapping" }, { role: "ADMIN" },
    { setupVersion: 3 }, { authorizationId: "wrong-authorization" },
  ]) {
    const store = seed(false);
    store.put(path, { ...store.read(path).data(), activationAuthorization: { ...validAuthorization, ...patch } });
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false, JSON.stringify(patch));
    assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"), JSON.stringify(patch));
  }
  const consumed = seed(false);
  consumed.put(path, { ...consumed.read(path).data(), activationAuthorization: {
    ...validAuthorization, setupVersion: 3,
    authorizationId: activationAuthorizationId("user-one", 3), consumedAt: "earlier-sign-in",
  } });
  assert.equal((await (await service(consumed)).preview(actor, "user-one", cookie)).eligible, true);
});

test("participating user missing Rep pointers fails closed", async () => {
  const store = seed(false);
  const path = at(AGENCY_SETUP_COLLECTIONS.users, "user-one");
  const user = store.read(path).data()!;
  delete user.repId;
  delete user.mappingId;
  store.put(path, user);
  store.data.delete(at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId));
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
});

test("self and sole linked Admin cannot be deleted", async () => {
  const store = seed();
  const preview = await (await service(store)).preview(actor, "admin-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("SELF_DELETION_NOT_ALLOWED"));
  assert.ok(preview.blockingReasons.includes("LAST_ACTIVE_ADMIN"));
});

test("stale preview, changed session and changed confirmation do not delete", async () => {
  const store = seed();
  const deletion = await service(store);
  const preview = await deletion.preview(actor, "user-one", cookie);
  const request = {
    userId: "user-one", setupVersion: 4, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE" as const,
  };
  const before = store.snapshot();
  await assert.rejects(() => deletion.delete(actor, request, "other-session"),
    (error: unknown) => (error as { reason?: string }).reason === "PREVIEW_INVALID");
  await assert.rejects(() => deletion.delete(actor, { ...request, confirmUserId: "someone-else" }, cookie),
    (error: unknown) => (error as { reason?: string }).reason === "PREVIEW_INVALID");
  assert.equal(store.snapshot(), before);
  store.put(at(AGENCY_SETUP_COLLECTIONS.users, "user-one"), {
    ...store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).data(), displayName: "Updated Person",
  });
  await assert.rejects(() => deletion.delete(actor, request, cookie),
    (error: unknown) => (error as { reason?: string }).reason === "PREVIEW_STALE");
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
});

test("concurrent first Activity marker wins the transaction fence", async () => {
  const store = seed();
  const deletion = await service(store);
  const preview = await deletion.preview(actor, "user-one", cookie);
  store.beforeCommit = () => {
    store.put(at(AGENCY_SETUP_COLLECTIONS.users, "user-one"), {
      ...store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).data(), hasOperationalActivity: true,
    });
  };
  await assert.rejects(() => deletion.delete(actor, {
    userId: "user-one", setupVersion: 4, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE",
  }, cookie), (error: unknown) => (error as { reason?: string }).reason === "DELETE_BLOCKED");
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
  assert.equal(store.read(at(DELETED_USER_IDS, "user-one")).exists, false);
});

test("concurrent Admin action on another user wins the actor-history fence", async () => {
  const store = seed();
  const deletion = await service(store);
  const preview = await deletion.preview(actor, "user-one", cookie);
  store.beforeCommit = () => {
    store.put(at(AGENCY_SETUP_COLLECTIONS.users, "user-one"), {
      ...store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).data(),
      hasAdministrativeHistory: true,
    });
  };
  await assert.rejects(() => deletion.delete(actor, {
    userId: "user-one", setupVersion: 4, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE",
  }, cookie), (error: unknown) => (error as { reason?: string }).reason === "DELETE_BLOCKED");
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
  assert.equal(store.read(at(DELETED_USER_IDS, "user-one")).exists, false);
});

test("failed audit commit leaves all records and allows a new preview", async () => {
  const store = seed();
  const deletion = await service(store);
  const preview = await deletion.preview(actor, "user-one", cookie);
  const before = store.snapshot();
  store.failCommit = true;
  await assert.rejects(() => deletion.delete(actor, {
    userId: "user-one", setupVersion: 4, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE",
  }, cookie), (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal(store.snapshot(), before);
  store.failCommit = false;
  assert.equal((await deletion.preview(actor, "user-one", cookie)).eligible, true);
});

test("more than 6,000 unrelated known-shape records do not affect target proof", async () => {
  const store = seed();
  for (let index = 0; index < 1_250; index++) {
    store.put(at(DELETED_EMAIL_CUTOFFS, `foreign-cutoff-${index}`), { cutoffEpochSeconds: 1 });
    store.put(at(AGENCY_SETUP_COLLECTIONS.users, `foreign-user-${index}`), {
      agencyId: `foreign-agency-${index % 4}`, approvedEmail: `foreign-${index}@example.com`,
    });
    store.put(at(AGENCY_SETUP_COLLECTIONS.auditEvents, `foreign-audit-${index}`), {
      agencyId: `foreign-agency-${index % 4}`, actorUserId: "foreign-admin", targetUserId: `foreign-user-${index}`,
      eventType: "USER_SETUP_UPDATED", outcome: "SUCCESS",
    });
    store.put(at(AGENCY_SETUP_COLLECTIONS.mappings, `foreign-mapping-${index}`), {
      agencyId: `foreign-agency-${index % 4}`, userId: `foreign-user-${index}`,
      repId: "foreign-rep", active: true, primary: true, status: "ACTIVE",
    });
    const row = `zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/${String(index).padStart(4, "0")}`;
    store.put(row, {
      actingUserId: `foreign-user-${index}`, activityOwnerRepId: "foreign-rep",
      rowJson: JSON.stringify({ actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "foreign-rep" } }),
    });
    store.put(`${row}/activityTrace/trace`, {
      traceJson: JSON.stringify({ actor: { userId: "foreign-user" }, ownerRep: { repId: "foreign-rep" } }),
    });
  }
  const { result } = await previewAndDelete(store);
  assert.equal(result.replayed, false);
  assert.equal(store.read(at(DELETED_EMAIL_CUTOFFS, "foreign-cutoff-1249")).exists, true);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "foreign-audit-1249")).exists, true);
  assert.equal(store.read("zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/1249").exists, true);
  assert.equal(store.listedDocuments.some(({ path }) => path.split("/").length === 1 ||
    path.includes("foreign-rep")), false, JSON.stringify(store.listedDocuments));
  assert.equal(store.queriedDocuments.some(({ path, filters }) =>
    (path === AGENCY_SETUP_COLLECTIONS.auditEvents || path === DELETION_AUDIT_EVENTS ||
      path === "activityRows" || path === "activityTrace") && filters.length === 0), false);
  assert.ok(store.queriedDocuments.reduce((sum, query) => sum + query.count, 0) < 200,
    "Both proofs must read a bounded set of target documents, not the unrelated records");
});

test("a target Activity reference after 250 unrelated rows still blocks deletion", async () => {
  const store = seed();
  for (let index = 0; index < 300; index++) {
    store.put(`zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/${String(index).padStart(4, "0")}`, {
      actingUserId: "foreign-user", activityOwnerRepId: "foreign-rep",
      rowJson: JSON.stringify({ actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "foreign-rep" } }),
    });
  }
  store.put("zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/zz-target", {
    actingUserId: "user-one", activityOwnerRepId: "foreign-rep",
    rowJson: JSON.stringify({ actingUser: { userId: "user-one" }, activityOwnerRep: { repId: "foreign-rep" } }),
  });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
});

test("targeted Activity query sees a target path after unrelated segment-order boundary", async () => {
  const store = seed();
  for (let index = 0; index < 200; index++) {
    store.put(`zpeFirstActivityTruthSliceReps/rep/activityRows/${String(index).padStart(4, "0")}`, {
      actingUserId: "foreign-user", activityOwnerRepId: "rep",
      rowJson: JSON.stringify({ actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "rep" } }),
    });
  }
  store.put("zpeFirstActivityTruthSliceReps/rep-1/activityRows/after-boundary", {
    actingUserId: "foreign-user", activityOwnerRepId: "rep-1",
    rowJson: JSON.stringify({ actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "rep-1" } }),
  });
  // Segment order places "rep" before "rep-1"; a joined-string comparison
  // incorrectly reverses them because '-' sorts before '/'.
  assert.equal(compareFirestorePaths(
    "zpeFirstActivityTruthSliceReps/rep/activityRows/0199",
    "zpeFirstActivityTruthSliceReps/rep-1/activityRows/after-boundary",
  ) < 0, true);
  const deletion = await service(store);
  assert.equal((await deletion.preview(actor, "user-one", cookie)).eligible, true);
  store.put("zpeFirstActivityTruthSliceReps/rep-1/activityRows/target-after-boundary", {
    actingUserId: "user-one", activityOwnerRepId: "rep-1",
    rowJson: JSON.stringify({ actingUser: { userId: "user-one" }, activityOwnerRep: { repId: "rep-1" } }),
  });
  const preview = await deletion.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
});

test("a failed target Activity query never accepts partial proof", async () => {
  const store = seed();
  store.failQueryForPath = "activityRows";
  const before = store.snapshot();
  await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal(store.snapshot(), before);
});

test("multiple target actor rows remain blocking even when a targeted query is bounded", async () => {
  const store = seed();
  for (let index = 0; index < 3; index++) {
    store.put(`zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/${String(index).padStart(4, "0")}`, {
      actingUserId: "user-one", activityOwnerRepId: "foreign-rep",
      rowJson: JSON.stringify({ actingUser: { userId: "user-one" }, activityOwnerRep: { repId: "foreign-rep" } }),
    });
  }
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
  assert.ok(store.queriedDocuments.filter(({ path }) => path === "activityRows")
    .every(({ count }) => count <= 100));
});

test("an unknown root and an oversized target-owned proof fail closed", async () => {
  const unknown = seed();
  unknown.put("unknownOperationalStore/record", { userId: "user-one" });
  await assert.rejects(() => (async () => (await service(unknown)).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  const overflow = seed();
  for (let index = 0; index <= 5_000; index++) {
    overflow.put(at(AGENCY_SETUP_COLLECTIONS.saveRequests, `target-${index}`), {
      agencyId: "agency-one", userId: "user-one", actorUserId: "admin-one",
      baseVersion: 3, resultVersion: 4, fingerprint: "redacted-hash",
    });
  }
  await assert.rejects(() => (async () => (await service(overflow)).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
});

test("uncertified legacy missing-parent data remains blocked past 250 unrelated records", async () => {
  const store = seed();
  store.data.delete(PROOF_COVERAGE_PATH);
  for (let index = 0; index < 300; index++) {
    store.put(at(DELETED_EMAIL_CUTOFFS, `unrelated-${index}`), { cutoffEpochSeconds: 1 });
  }
  store.put(`${AGENCY_SETUP_COLLECTIONS.mappings}/missing-parent/legacyHistory/row`, {
    userId: "user-one",
  });
  const before = store.snapshot();
  await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal(store.snapshot(), before);
});

test("final proof rejects a target Activity row added after preview", async () => {
  const store = seed();
  for (let index = 0; index < 300; index++) {
    store.put(`zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/${String(index).padStart(4, "0")}`, {
      actingUserId: "foreign-user", activityOwnerRepId: "foreign-rep",
      rowJson: JSON.stringify({ actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "foreign-rep" } }),
    });
  }
  const deletion = await service(store);
  const preview = await deletion.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true);
  store.put("zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/zz-target", {
    actingUserId: "user-one", activityOwnerRepId: "foreign-rep",
    rowJson: JSON.stringify({ actingUser: { userId: "user-one" }, activityOwnerRep: { repId: "foreign-rep" } }),
  });
  await assert.rejects(() => deletion.delete(actor, {
    userId: "user-one", setupVersion: preview.setupVersion, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE",
  }, cookie), (error: unknown) => (error as { reason?: string }).reason === "DELETE_BLOCKED");
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
});

test("unknown nested user or Rep dependency fails closed", async () => {
  for (const path of [
    `${AGENCY_SETUP_COLLECTIONS.users}/user-one/privateHistory/row`,
    `${AGENCY_SETUP_COLLECTIONS.reps}/${repId}/legacyStats/row`,
  ]) {
    const store = seed();
    store.put(path, { operationalReference: "user-one" });
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
    assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
  }
});

test("uncertified nested data under unrelated known-root documents fails closed", async () => {
  for (const path of [
    `${AGENCY_SETUP_COLLECTIONS.users}/admin-one/legacyActivity/item`,
    `${AGENCY_SETUP_COLLECTIONS.mappings}/unrelated-missing-parent/legacyActivity/item`,
    `${AGENCY_SETUP_COLLECTIONS.auditEvents}/unrelated-audit/legacyActivity/item`,
  ]) {
    const store = seed();
    store.data.delete(PROOF_COVERAGE_PATH);
    store.put(path, { userId: "user-one" });
    const before = store.snapshot();
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
    assert.equal(store.snapshot(), before);
  }
});

test("coverage revocation after preview blocks final delete", async () => {
  const store = seed();
  const deletion = await service(store);
  const preview = await deletion.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true);
  store.put(`${AGENCY_SETUP_COLLECTIONS.users}/admin-one/legacyActivity/item`, { userId: "user-one" });
  store.data.delete(PROOF_COVERAGE_PATH);
  const before = store.snapshot();
  await assert.rejects(() => deletion.delete(actor, {
    userId: "user-one", setupVersion: preview.setupVersion, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE",
  }, cookie), (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal(store.snapshot(), before);
});

test("flat known setup roots and the verified Activity row/trace hierarchy remain eligible", async () => {
  const store = seed();
  store.put(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "unrelated-audit"), {
    agencyId: "agency-one", actorUserId: "admin-one", targetUserId: "other-user",
    eventType: "USER_SETUP_UPDATED", outcome: "SUCCESS",
  });
  const row = "zpeFirstActivityTruthSliceReps/other-rep/activityRows/2026-10-01";
  store.put(row, { actingUserId: "other-user", activityOwnerRepId: "other-rep", rowJson: JSON.stringify({
    actingUser: { userId: "other-user" }, activityOwnerRep: { repId: "other-rep" },
  }) });
  store.put(`${row}/activityTrace/trace-one`, { traceJson: JSON.stringify({
    actor: { userId: "other-user" }, ownerRep: { repId: "other-rep" },
  }) });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
});

test("unknown Activity descendants fail closed even beneath missing parent documents", async () => {
  const unrelatedRow = "zpeFirstActivityTruthSliceReps/other-rep/activityRows/2026-10-01";
  const unrelatedTrace = `${unrelatedRow}/activityTrace/trace-one`;
  const cases: Array<Record<string, Data>> = [
    { "zpeFirstActivityTruthSliceReps/rep-one/legacyHistory/item": { ownerRepId: repId } },
    { "zpeFirstActivityTruthSliceReps/other-rep/legacyHistory/item": { userId: "user-one" } },
    {
      [unrelatedRow]: { rowJson: JSON.stringify({
        actingUser: { userId: "other-user" }, activityOwnerRep: { repId: "other-rep" },
      }) },
      [`${unrelatedRow}/unknownHistory/item`]: { userId: "user-one" },
    },
    {
      [unrelatedRow]: { rowJson: JSON.stringify({
        actingUser: { userId: "other-user" }, activityOwnerRep: { repId: "other-rep" },
      }) },
      [unrelatedTrace]: { traceJson: JSON.stringify({
        actor: { userId: "other-user" }, ownerRep: { repId: "other-rep" },
      }) },
      [`${unrelatedTrace}/unknownHistory/item`]: { userId: "user-one" },
    },
  ];
  for (const added of cases) {
    const store = seed();
    if (!Object.keys(added).some((path) => path.includes("/rep-one/"))) {
      // A foreign orphan is outside the certified writer shape. The coverage
      // prerequisite must remain absent until a separate inventory verifies it.
      store.data.delete(PROOF_COVERAGE_PATH);
    }
    for (const [path, data] of Object.entries(added)) store.put(path, data);
    const before = store.snapshot();
    await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
      (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
    assert.equal(store.snapshot(), before);
  }
});

test("unclassified target Activity parent or uncertified foreign parent blocks deletion", async () => {
  for (const rep of ["rep-one", "other-rep"]) {
    const store = seed();
    if (rep !== "rep-one") store.data.delete(PROOF_COVERAGE_PATH);
    store.put(`zpeFirstActivityTruthSliceReps/${rep}`, { futureOperationalData: "user-one" });
    if (rep === "rep-one") {
      const preview = await (await service(store)).preview(actor, "user-one", cookie);
      assert.equal(preview.eligible, false);
      assert.ok(preview.blockingReasons.includes("UNREADABLE_HISTORY"));
    } else {
      await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
        (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
    }
  }
});

test("known unrelated Activity row and trace remain eligible, while target path overrides a false owner", async () => {
  const store = seed();
  const rowData = { actingUserId: "other-user", activityOwnerRepId: "other-rep", rowJson: JSON.stringify({
    actingUser: { userId: "other-user" }, activityOwnerRep: { repId: "other-rep" },
  }) };
  store.put("zpeFirstActivityTruthSliceReps/other-rep/activityRows/2026-10-01", rowData);
  store.put("zpeFirstActivityTruthSliceReps/other-rep/activityRows/2026-10-01/activityTrace/trace-one", {
    traceJson: JSON.stringify({ actor: { userId: "other-user" }, ownerRep: { repId: "other-rep" } }),
  });
  assert.equal((await (await service(store)).preview(actor, "user-one", cookie)).eligible, true);
  store.put("zpeFirstActivityTruthSliceReps/rep-one/activityRows/2026-10-01", rowData);
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
});

test("target Rep row with a missing parent and live trace descendant blocks deletion", async () => {
  const store = seed();
  store.put("zpeFirstActivityTruthSliceReps/rep-one/activityRows/missing-parent/activityTrace/trace-one", {
    traceJson: JSON.stringify({ actor: { userId: "other-user" }, ownerRep: { repId: "rep-one" } }),
  });
  const preview = await (await service(store)).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.users, "user-one")).exists, true);
});

test("Activity hierarchy is checked again during the final delete transaction", async () => {
  const store = seed();
  const deletion = await service(store);
  const preview = await deletion.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true);
  store.put("zpeFirstActivityTruthSliceReps/rep-one/legacyHistory/item", { userId: "user-one" });
  const before = store.snapshot();
  await assert.rejects(() => deletion.delete(actor, {
    userId: "user-one", setupVersion: preview.setupVersion, previewRef: preview.previewRef!,
    confirmUserId: "user-one", confirmation: "DELETE",
  }, cookie), (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal(store.snapshot(), before);
});

test("setup audit selected for deletion with nested descendants fails closed", async () => {
  const store = seed();
  store.put(`${AGENCY_SETUP_COLLECTIONS.auditEvents}/target-setup/legacyMetadata/item`, {
    targetUserId: "user-one", operationalReference: "rep-one",
  });
  const before = store.snapshot();
  await assert.rejects(() => (async () => (await service(store)).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal(store.snapshot(), before);
  assert.equal(store.read(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-setup")).exists, true);
});

test("foreign or unknown target audit events are preserved and block deletion", async () => {
  for (const patch of [
    { agencyId: "foreign-agency" },
    { eventType: "FUTURE_OPERATIONAL_ACTION" },
    { outcome: "UNKNOWN" },
  ]) {
    const store = seed();
    const auditPath = at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-setup");
    store.put(auditPath, { ...store.read(auditPath).data(), ...patch });
    const before = store.snapshot();
    const preview = await (await service(store)).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, false);
    assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
    assert.equal(store.snapshot(), before);
    assert.equal(store.read(auditPath).exists, true);
  }
});
