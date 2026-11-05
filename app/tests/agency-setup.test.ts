import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import { currentPerformanceEditorAccess } from "../src/server/agency-setup/performance-read-access";
import { formatAgencyMonth, formatEffectiveMonth } from "../src/agency-setup/month-label";
import type { DecodedIdToken } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";
import { FieldPath, FieldValue } from "firebase-admin/firestore";
import {
  AGENCY_SETUP_COLLECTIONS,
  ADMIN_TEMPLATE_UPGRADE_CONFIRMATION,
  ADMIN_TEMPLATE_UPGRADE_GRANTS,
  LOCKED_ROLE_TEMPLATES,
  LOCKED_ROLE_TEMPLATE_VERSION,
  activationAuthorizationId,
  activationAuthorizationMatches,
  canonicalizeApprovedEmail,
  createRequestDocumentId,
  deriveAgencySetupState,
  hasConflictingLegacyEmailOwner,
  isEffectiveLinkedAdmin,
  isIsoCalendarDate,
  mappingDocumentId,
  providerBindingDocumentId,
  reservationDocumentId,
  roleHasPermissions,
  summarizeAgencySetupUsers,
  templateUpgradeRequestDocumentId,
  toAgencySetupUserDto,
  validateSaveInput,
  type AgencySetupRepProfileRecord,
  type AgencySetupUserRecord,
  type AgencySetupSaveInput,
} from "../src/server/agency-setup/domain";
import type { AgencySetupActor } from "../src/server/agency-setup/firestore-service";
import {
  REP_CAPABILITIES,
  resolveBaseOperationalIdentity,
  resolveOperationalIdentity,
  type OperationalIdentityStore,
  type OperationalUser,
  type OperationalRep,
  type OperationalUserRepMapping,
} from "../src/server/auth/operational-identity";
import { resolveAuthenticatedPersonalRepContext } from "../src/auth/personal-rep-context";
import {
  createServerSession,
  type FirebaseSessionAuth,
} from "../src/server/auth/session";

type FakeDocument = Record<string, unknown>;
type FakeSeed = Record<string, Record<string, FakeDocument>>;
type FakeFilter = { field: string | FieldPath; operator: "==" | ">=" | "<="; value: unknown };
type FakeWrite =
  | { kind: "set"; reference: FakeDocumentReference; data: FakeDocument; merge: boolean }
  | { kind: "create"; reference: FakeDocumentReference; data: FakeDocument }
  | { kind: "update"; reference: FakeDocumentReference; data: FakeDocument }
  | { kind: "delete"; reference: FakeDocumentReference };

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}`
  : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const {
  DELETED_EMAIL_CUTOFFS,
  DELETED_PROVIDER_CUTOFFS,
  DELETED_REP_IDS,
  DELETED_USER_IDS,
  deletedEmailCutoffDocumentId,
  deletedProviderCutoffDocumentId,
} = testRequire("../src/server/agency-setup/deletion-guard") as typeof import("../src/server/agency-setup/deletion-guard");

class FakeDocumentSnapshot {
  constructor(readonly id: string, private readonly value?: FakeDocument) {}

  get exists() {
    return this.value !== undefined;
  }

  data() {
    return this.value ? { ...this.value } : undefined;
  }
}

class FakeQuery {
  constructor(
    protected readonly firestore: FakeFirestore,
    readonly collectionName: string,
    readonly filters: readonly FakeFilter[] = [],
    readonly maximum?: number,
  ) {}

  where(field: string | FieldPath, operator: string, value: unknown) {
    assert.ok(["==", ">=", "<="].includes(operator));
    return new FakeQuery(this.firestore, this.collectionName,
      [...this.filters, { field, operator: operator as FakeFilter["operator"], value }], this.maximum);
  }

  limit(maximum: number) {
    return new FakeQuery(this.firestore, this.collectionName, this.filters, maximum);
  }

  get() {
    return Promise.resolve(this.firestore.query(this.collectionName, this.filters, this.maximum));
  }
}

class FakeCollectionReference extends FakeQuery {
  doc(id?: string) {
    return new FakeDocumentReference(
      this.firestore,
      this.collectionName,
      id ?? this.firestore.nextId(this.collectionName),
    );
  }
}

class FakeDocumentReference {
  constructor(
    readonly firestore: FakeFirestore,
    readonly collectionName: string,
    readonly id: string,
  ) {}

  get path() { return `${this.collectionName}/${this.id}`; }

  get() {
    return Promise.resolve(this.firestore.read(this.collectionName, this.id));
  }

  collection(name: string) {
    return new FakeCollectionReference(this.firestore, `${this.collectionName}/${this.id}/${name}`);
  }
}

class FakeTransaction {
  readonly writes: FakeWrite[] = [];
  private writeStarted = false;

  constructor(private readonly firestore: FakeFirestore) {}

  get(reference: FakeDocumentReference | FakeQuery) {
    if (this.writeStarted) throw new Error("FAKE_TRANSACTION_READ_AFTER_WRITE");
    if (reference instanceof FakeDocumentReference) {
      return Promise.resolve(this.firestore.read(reference.collectionName, reference.id));
    }
    return Promise.resolve(this.firestore.query(reference.collectionName, reference.filters, reference.maximum));
  }

  set(reference: FakeDocumentReference, data: FakeDocument, options?: { merge?: boolean }) {
    if (this.firestore.failAuditSet && reference.collectionName === AGENCY_SETUP_COLLECTIONS.auditEvents) {
      throw new Error("SYNTHETIC_AUDIT_WRITE_FAILURE");
    }
    this.writeStarted = true;
    this.firestore.attemptedMutations += 1;
    this.writes.push({ kind: "set", reference, data: { ...data }, merge: options?.merge === true });
    return this;
  }

  create(reference: FakeDocumentReference, data: FakeDocument) {
    if (this.firestore.failAuditSet && reference.collectionName === AGENCY_SETUP_COLLECTIONS.auditEvents) throw new Error("SYNTHETIC_AUDIT_WRITE_FAILURE");
    this.writeStarted = true;
    this.firestore.attemptedMutations += 1;
    this.writes.push({ kind: "create", reference, data: { ...data } });
    return this;
  }

  update(reference: FakeDocumentReference, data: FakeDocument) {
    this.writeStarted = true;
    this.firestore.attemptedMutations += 1;
    this.writes.push({ kind: "update", reference, data: { ...data } });
    return this;
  }

  delete(reference: FakeDocumentReference) {
    this.writeStarted = true;
    this.firestore.attemptedMutations += 1;
    this.writes.push({ kind: "delete", reference });
    return this;
  }
}

class FakeFirestore {
  failAuditSet = false;
  attemptedMutations = 0;
  committedMutations = 0;
  readonly transactionMutationAttempts: number[] = [];
  private readonly collections = new Map<string, Map<string, FakeDocument>>();
  private readonly counters = new Map<string, number>();
  private transactionQueue: Promise<void> = Promise.resolve();

  constructor(seed: FakeSeed) {
    for (const [collectionName, documents] of Object.entries(seed)) {
      for (const [id, document] of Object.entries(documents)) this.put(collectionName, id, document);
    }
  }

  collection(name: string) {
    return new FakeCollectionReference(this, name);
  }

  doc(path: string) {
    const slash = path.lastIndexOf("/");
    assert.ok(slash > 0 && slash < path.length - 1, "A document path must include its collection and ID");
    return new FakeDocumentReference(this, path.slice(0, slash), path.slice(slash + 1));
  }

  nextId(collectionName: string) {
    const next = (this.counters.get(collectionName) ?? 0) + 1;
    this.counters.set(collectionName, next);
    return `auto-${collectionName}-${next}`;
  }

  read(collectionName: string, id: string) {
    const value = this.collections.get(collectionName)?.get(id);
    return new FakeDocumentSnapshot(id, value ? { ...value } : undefined);
  }

  query(collectionName: string, filters: readonly FakeFilter[], maximum?: number) {
    const matches = [...(this.collections.get(collectionName)?.entries() ?? [])]
      .filter(([id, document]) => filters.every(({ field, operator, value }) => {
        const candidate = typeof field === "string" ? document[field] : id;
        if (operator === "==") return candidate === value;
        if (typeof candidate !== "string" || typeof value !== "string") return false;
        return operator === ">=" ? candidate >= value : candidate <= value;
      }))
      .sort(([left], [right]) => left.localeCompare(right));
    const documents = (maximum === undefined ? matches : matches.slice(0, maximum))
      .map(([id, document]) => new FakeDocumentSnapshot(id, { ...document }));
    return { docs: documents };
  }

  put(collectionName: string, id: string, document: FakeDocument) {
    let collection = this.collections.get(collectionName);
    if (!collection) {
      collection = new Map();
      this.collections.set(collectionName, collection);
    }
    collection.set(id, { ...document });
  }

  patch(collectionName: string, id: string, patch: FakeDocument) {
    const current = this.collections.get(collectionName)?.get(id);
    assert.ok(current, `Missing fake document ${collectionName}/${id}`);
    this.put(collectionName, id, { ...current, ...patch });
  }

  remove(collectionName: string, id: string) {
    this.collections.get(collectionName)?.delete(id);
  }

  documents(collectionName: string): Array<FakeDocument & { id: string }> {
    return [...(this.collections.get(collectionName)?.entries() ?? [])]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([id, document]) => ({ id, ...document }) as FakeDocument & { id: string });
  }

  snapshot() {
    return [...this.collections.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([collectionName, documents]) => [
        collectionName,
        [...documents.entries()]
          .sort(([left], [right]) => left.localeCompare(right))
          .map(([id, document]) => [id, { ...document }]),
      ]);
  }

  runTransaction<T>(callback: (transaction: FakeTransaction) => Promise<T>): Promise<T> {
    const run = this.transactionQueue.then(async () => {
      const transaction = new FakeTransaction(this);
      try {
        const result = await callback(transaction);
        this.transactionMutationAttempts.push(transaction.writes.length);
        for (const write of transaction.writes) this.apply(write);
        this.committedMutations += transaction.writes.length;
        return result;
      } catch (error) {
        this.transactionMutationAttempts.push(transaction.writes.length);
        throw error;
      }
    });
    this.transactionQueue = run.then(() => undefined, () => undefined);
    return run;
  }

  private apply(write: FakeWrite) {
    const { collectionName, id } = write.reference;
    if (write.kind === "delete") {
      this.remove(collectionName, id);
      return;
    }
    const prior = this.collections.get(collectionName)?.get(id);
    if (write.kind === "create") {
      assert.equal(prior, undefined, `Cannot create existing fake document ${collectionName}/${id}`);
      this.put(collectionName, id, write.data);
      return;
    }
    const merged = { ...prior, ...write.data };
    for (const [field, value] of Object.entries(write.data)) {
      if (value instanceof FieldValue && value.isEqual(FieldValue.delete())) delete merged[field];
    }
    if (write.kind === "update") {
      assert.ok(prior, `Cannot update missing fake document ${collectionName}/${id}`);
      this.put(collectionName, id, merged);
      return;
    }
    this.put(collectionName, id, write.merge ? merged : write.data);
  }
}

const agencySetupActor: AgencySetupActor = {
  agencyId: "agency-one",
  providerUid: "admin-provider-uid",
  userId: "admin-one",
};

const saveRepInput = {
  accessSetting: "READY_FOR_FIRST_SIGN_IN" as const,
  approvedGoogleEmail: "person@example.com",
  displayName: "Person One",
  repProfile: { displayName: "Person One", hireDate: "2026-07-01" },
  role: "REP" as const,
  setupVersion: 4,
  userId: "user-one",
};

function agencySetupStore(): FakeFirestore {
  const adminEmail = "admin@example.com";
  const targetEmail = "person@example.com";
  const authorization = {
    authorizationId: activationAuthorizationId("user-one", 4),
    agencyId: "agency-one",
    approvedEmail: targetEmail,
    mappingId: "mapping-one",
    repId: "rep-one",
    role: "REP",
    setupVersion: 4,
    userId: "user-one",
  };
  return new FakeFirestore({
    [AGENCY_SETUP_COLLECTIONS.auditEvents]: {},
    [AGENCY_SETUP_COLLECTIONS.emailReservations]: {
      [reservationDocumentId(adminEmail)]: {
        agencyId: "agency-one", canonicalEmail: adminEmail, status: "RESERVED", userId: "admin-one",
      },
      [reservationDocumentId(targetEmail)]: {
        agencyId: "agency-one", canonicalEmail: targetEmail, status: "RESERVED", userId: "user-one",
      },
    },
    [AGENCY_SETUP_COLLECTIONS.mappings]: {
      "mapping-one": {
        active: true,
        agencyId: "agency-one",
        primary: true,
        repId: "rep-one",
        status: "ACTIVE",
        userId: "user-one",
      },
    },
    [AGENCY_SETUP_COLLECTIONS.providerBindings]: {
      [providerBindingDocumentId("admin-provider-uid")]: {
        agencyId: "agency-one", canonicalEmail: adminEmail,
        providerUid: "admin-provider-uid", userId: "admin-one",
      },
    },
    [AGENCY_SETUP_COLLECTIONS.reps]: {
      "rep-one": {
        agencyId: "agency-one",
        displayName: "Person One",
        hireDate: "2026-07-01",
        lifecycleStatus: "PENDING",
        operationalStatus: "OPERATIONAL",
      },
    },
    [AGENCY_SETUP_COLLECTIONS.roleAssignments]: {
      "admin-one": {
        agencyId: "agency-one", roleId: "ADMIN", status: "ACTIVE",
        templateVersion: LOCKED_ROLE_TEMPLATE_VERSION, userId: "admin-one",
      },
      "user-one": {
        agencyId: "agency-one", roleId: "REP", status: "ACTIVE",
        templateVersion: LOCKED_ROLE_TEMPLATE_VERSION, userId: "user-one",
      },
    },
    [AGENCY_SETUP_COLLECTIONS.users]: {
      "admin-one": {
        accessSetting: "READY_FOR_FIRST_SIGN_IN",
        agencyId: "agency-one",
        approvedEmail: adminEmail,
        displayName: "Admin One",
        draft: false,
        emailVerified: true,
        operationalStatus: "OPERATIONAL",
        providerUid: "admin-provider-uid",
        role: "ADMIN",
        setupVersion: 1,
        status: "ACTIVE",
        verifiedEmail: adminEmail,
      },
      "user-one": {
        accessSetting: "READY_FOR_FIRST_SIGN_IN",
        activationAuthorization: authorization,
        agencyId: "agency-one",
        approvedEmail: targetEmail,
        displayName: "Person One",
        draft: false,
        mappingId: "mapping-one",
        operationalStatus: "OPERATIONAL",
        repId: "rep-one",
        role: "REP",
        setupVersion: 4,
        status: "ACTIVE",
      },
    },
  });
}

async function agencySetupService(firestore: FakeFirestore, clock?: () => Date) {
  const { createFirestoreAgencySetupService } = await import(
    "../src/server/agency-setup/firestore-service"
  );
  const service = createFirestoreAgencySetupService(firestore as unknown as Firestore, clock);
  return {
    bindFirstSignIn: service.bindFirstSignIn.bind(service),
    create: service.create.bind(service),
    list: service.list.bind(service),
    resolveActor: service.resolveActor.bind(service),
    save: (actor: AgencySetupActor, input: Omit<AgencySetupSaveInput, "requestId"> & { requestId?: string }) =>
      service.save(actor, { ...input, requestId: input.requestId ?? randomUUID() }),
    upgradeAdminTemplate: service.upgradeAdminTemplate.bind(service),
  };
}

const popupClock = () => new Date("2026-11-15T18:00:00Z");
const popupRoot = `${AGENCY_SETUP_COLLECTIONS.agencies}/agency-one`;
function popupInput(): AgencySetupSaveInput {
  return { ...saveRepInput, saveMode: "PERSON_DIALOG", requestId: randomUUID(), personGoals: {
    agencyMonth: "2026-11", expectedAssignmentVersion: 0, expectedGoalVersion: 0,
    expectedPositionsVersion: "executive-account-manager:0|executive-service-manager:0", position: { positionId: "executive-account-manager" },
    monthly: { effectiveMonth: "2026-12", monthlyItems: 0 },
  } };
}
test("B091 atomic popup changes profile, current-month position and next-month zero goal together", async () => {
  const store = agencySetupStore();
  const service = await agencySetupService(store, popupClock);
  const input = { ...popupInput(), displayName: "Updated Person" };
  const saved = await service.save(agencySetupActor, input);
  assert.equal(saved.setupVersion, 5);
  assert.equal(saved.displayName, "Updated Person");
  assert.deepEqual(saved.personGoals?.assignment, { version: 1, history: [{ effectiveMonth: "2026-11", value: "executive-account-manager" }] });
  assert.deepEqual(saved.personGoals?.individual, { version: 1, history: [{ effectiveMonth: "2026-12", value: { monthlyItems: 0, daily: null } }] });
  const writes = store.committedMutations;
  assert.deepEqual(await service.save(agencySetupActor, input), { ...saved, saveSuperseded: false });
  assert.equal(store.committedMutations, writes);
  await assert.rejects(() => service.save(agencySetupActor, { ...input, personGoals: { ...input.personGoals!, position: { positionId: null } } }), /SAVE_REQUEST_CONFLICT/);
});
test("B091 Goals-only preserves setup version, activation authorization, Rep lifecycle and profile audit", async () => {
  const store = agencySetupStore();
  const beforeUser = store.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data();
  const beforeRep = store.read(AGENCY_SETUP_COLLECTIONS.reps, "rep-one").data();
  const service = await agencySetupService(store, popupClock);
  const input = popupInput();
  const saved = await service.save(agencySetupActor, input);
  assert.equal(saved.setupVersion, 4);
  assert.deepEqual(store.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data(), beforeUser);
  assert.deepEqual(store.read(AGENCY_SETUP_COLLECTIONS.reps, "rep-one").data(), beforeRep);
  const audits = store.query(AGENCY_SETUP_COLLECTIONS.auditEvents, []).docs.map(doc => doc.data());
  assert.equal(audits.length, 2);
  assert.ok(audits.every(audit => audit?.eventType === "AGENCY_PERFORMANCE_CHANGE" && audit?.targetRepId === "rep-one"));
  const committed = store.committedMutations;
  await service.save(agencySetupActor, input);
  assert.equal(store.committedMutations, committed);
});
test("B091 no-op writes no setup, receipt, goals or audit documents", async () => {
  const store = agencySetupStore();
  const service = await agencySetupService(store, popupClock);
  await service.save(agencySetupActor, { ...saveRepInput, saveMode: "PERSON_DIALOG" });
  assert.equal(store.committedMutations, 0);
  const input = popupInput();
  input.personGoals = { ...input.personGoals!, position: { positionId: null }, monthly: { effectiveMonth: "2026-11", monthlyItems: null } };
  await service.save(agencySetupActor, input);
  assert.equal(store.committedMutations, 0);
});
test("B091 goal dependency conflict or month rollover rejects every facet without writes", async () => {
  for (const change of ["assignment", "goal", "position", "rollover", "tombstone", "ineligible"] as const) {
    const store = agencySetupStore();
    const input = popupInput(); input.displayName = "Must not save";
    if (change === "assignment") store.put(`${popupRoot}/performanceAssignments`, "rep-one", { agencyId: "agency-one", repId: "rep-one", version: 1, history: [] });
    if (change === "goal") store.put(`${popupRoot}/performanceRepGoals`, "rep-one", { agencyId: "agency-one", repId: "rep-one", version: 1, history: [] });
    if (change === "position") input.personGoals!.expectedPositionsVersion = "stale";
    if (change === "tombstone") store.put(DELETED_REP_IDS, "rep-one", { userId: "user-one" });
    if (change === "ineligible") input.accessSetting = "INACTIVE";
    const service = await agencySetupService(store, change === "rollover" ? () => new Date("2026-12-01T18:00:00Z") : popupClock);
    await assert.rejects(() => service.save(agencySetupActor, input), /GOALS_CHANGED|GOALS_MONTH_CHANGED|GOALS_REP_INELIGIBLE/);
    assert.equal(store.committedMutations, 0, change);
    assert.equal(store.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data()?.displayName, "Person One");
  }
});
test("B091 preserves future position and old daily history while clearing current position and override", async () => {
  const store = agencySetupStore();
  store.put(`${popupRoot}/performanceAssignments`, "rep-one", { agencyId: "agency-one", repId: "rep-one", version: 3, history: [
    { effectiveMonth: "2026-10", value: "executive-service-manager" }, { effectiveMonth: "2026-12", value: "executive-account-manager" },
  ] });
  const daily = { calls: 77, policyQuotes: 3, soldPolicies: 1, talkMinutes: 60 };
  store.put(`${popupRoot}/performanceRepGoals`, "rep-one", { agencyId: "agency-one", repId: "rep-one", version: 2, history: [
    { effectiveMonth: "2026-10", value: { monthlyItems: 55, daily } }, { effectiveMonth: "2026-11", value: { monthlyItems: 60, daily } },
  ] });
  const service = await agencySetupService(store, popupClock);
  const input = popupInput();
  input.personGoals = { ...input.personGoals!, expectedAssignmentVersion: 3, expectedGoalVersion: 2,
    position: { positionId: null }, monthly: { effectiveMonth: "2026-11", monthlyItems: null } };
  const saved = await service.save(agencySetupActor, input);
  assert.deepEqual(saved.personGoals?.assignment?.history, [
    { effectiveMonth: "2026-10", value: "executive-service-manager" }, { effectiveMonth: "2026-11", value: null },
    { effectiveMonth: "2026-12", value: "executive-account-manager" },
  ]);
  assert.deepEqual(saved.personGoals?.individual?.history, [
    { effectiveMonth: "2026-10", value: { monthlyItems: 55, daily } }, { effectiveMonth: "2026-11", value: { monthlyItems: null, daily } },
  ]);
});
test("B091 retry confirms committed save while explicitly reporting newer changes and rechecking authority", async () => {
  const store = agencySetupStore();
  const service = await agencySetupService(store, popupClock);
  const input = popupInput();
  await service.save(agencySetupActor, input);
  store.put(`${popupRoot}/performanceRepGoals`, "rep-one", { agencyId: "agency-one", repId: "rep-one", version: 2, history: [{ effectiveMonth: "2026-12", value: { monthlyItems: 99, daily: null } }] });
  const writes = store.committedMutations;
  const replay = await service.save(agencySetupActor, input);
  assert.equal(replay.saveSuperseded, true);
  assert.equal(replay.personGoals?.individual?.history[0].value.monthlyItems, 99);
  assert.equal(store.committedMutations, writes);
  store.patch(AGENCY_SETUP_COLLECTIONS.users, "admin-one", { accessSetting: "INACTIVE", status: "INACTIVE" });
  await assert.rejects(() => service.save(agencySetupActor, input), /FORBIDDEN/);
});
test("B091 newly enabled Admin Rep goals use server-derived same-user identity in the same commit", async () => {
  const store = agencySetupStore();
  const service = await agencySetupService(store, popupClock);
  const input: AgencySetupSaveInput = { ...popupInput(), userId: "admin-one", setupVersion: 1,
    approvedGoogleEmail: "admin@example.com", displayName: "Admin One", role: "ADMIN", repParticipation: true,
    hireDate: "2026-07-01", repProfile: { displayName: "Admin Production", hireDate: "2026-07-01" } };
  const saved = await service.save(agencySetupActor, input);
  assert.ok(saved.repProfile?.id);
  assert.notEqual(saved.repProfile?.id, "rep-one");
  assert.equal(saved.personGoals?.repId, saved.repProfile?.id);
  assert.ok(store.read(`${popupRoot}/performanceAssignments`, saved.repProfile!.id).exists);
  assert.equal(store.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()?.repId, saved.repProfile?.id);
});
test("B091 explicit same-valued next-month override remains independent from later current-month edits", async () => {
  const store = agencySetupStore();
  store.put(`${popupRoot}/performanceRepGoals`, "rep-one", { agencyId: "agency-one", repId: "rep-one", version: 1,
    history: [{ effectiveMonth: "2026-11", value: { monthlyItems: 40, daily: null } }] });
  const service = await agencySetupService(store, popupClock);
  const first = popupInput();
  first.personGoals = { ...first.personGoals!, expectedGoalVersion: 1, position: undefined, monthly: { effectiveMonth: "2026-12", monthlyItems: 40 } };
  await service.save(agencySetupActor, first);
  const second = popupInput();
  second.personGoals = { ...second.personGoals!, expectedGoalVersion: 2, position: undefined, monthly: { effectiveMonth: "2026-11", monthlyItems: 60 } };
  const saved = await service.save(agencySetupActor, second);
  assert.deepEqual(saved.personGoals?.individual?.history.map((entry) => [entry.effectiveMonth, entry.value.monthlyItems]), [["2026-11", 60], ["2026-12", 40]]);
});
test("B091 rollover during dependency reads and mismatched Rep history identities reject without writes", async () => {
  for (const change of ["rollover", "performanceAssignments", "performanceRepGoals"]) {
    const store = agencySetupStore();
    let calls = 0;
    const service = await agencySetupService(store, () => change === "rollover" && calls++ > 0 ? new Date("2026-12-01T18:00:00Z") : popupClock());
    if (change !== "rollover") store.put(`${popupRoot}/${change}`, "rep-one", { agencyId: "agency-one", repId: "other-rep", version: 0, history: [] });
    await assert.rejects(() => service.save(agencySetupActor, { ...popupInput(), displayName: "Must not save" }), /GOALS_MONTH_CHANGED|GOALS_INVALID/);
    assert.equal(store.committedMutations, 0);
  }
});
test("B091 failure after staging goal and profile writes leaves every facet uncommitted", async () => {
  const store = agencySetupStore();
  const service = await agencySetupService(store, popupClock);
  store.failAuditSet = true;
  const input = { ...popupInput(), displayName: "Must not save", repProfile: { ...saveRepInput.repProfile, displayName: "Must not save" } };
  await assert.rejects(() => service.save(agencySetupActor, input), /SYNTHETIC_AUDIT_WRITE_FAILURE/);
  assert.ok(store.attemptedMutations > 0);
  assert.equal(store.committedMutations, 0);
  assert.equal(store.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data()?.displayName, "Person One");
  assert.equal(store.read(`${popupRoot}/performanceAssignments`, "rep-one").exists, false);
  store.failAuditSet = false;
  const saved = await service.save(agencySetupActor, input);
  assert.equal(saved.displayName, "Must not save");
});
test("B091 changed goal facets require their existing exact permission union", async () => {
  const { preparePersonGoalsSave } = await import("../src/server/agency-setup/person-goals-save");
  for (const facet of ["position", "monthly", "none"] as const) {
    const store = agencySetupStore();
    const requested: string[][] = [];
    await store.runTransaction(async (tx) => {
      const input = popupInput().personGoals!;
      if (facet !== "position") delete input.position;
      if (facet !== "monthly") delete input.monthly;
      if (facet === "none") input.position = { positionId: null };
      await preparePersonGoalsSave(tx as unknown as import("firebase-admin/firestore").Transaction, store as unknown as Firestore,
        agencySetupActor, input, { repId: "rep-one", eligible: true }, popupClock(), async (permissions) => { requested.push([...permissions]); });
    });
    assert.deepEqual(requested, facet === "position" ? [["VIEW_REP_PROFILE", "ASSIGN_PERFORMANCE_POSITION_TO_REP"]] :
      facet === "monthly" ? [["VIEW_REP_OFFICIAL_GOALS", "EDIT_OFFICIAL_REP_GOALS"]] : []);
  }
});
test("B091 post-cutoff monthly edit preserves old daily history without creating another daily override", async () => {
  const previous = process.env.ZPE_GOALS_V2_LAUNCH_MONTH;
  process.env.ZPE_GOALS_V2_LAUNCH_MONTH = "2026-11";
  try {
    const store = agencySetupStore();
    const daily = { calls: 77, policyQuotes: 3, soldPolicies: 1, talkMinutes: 60 };
    store.put(`${popupRoot}/performanceRepGoals`, "rep-one", { agencyId: "agency-one", repId: "rep-one", version: 1,
      history: [{ effectiveMonth: "2026-10", value: { monthlyItems: 55, daily } }] });
    const input = popupInput(); input.personGoals = { ...input.personGoals!, expectedGoalVersion: 1, monthly: { effectiveMonth: "2026-11", monthlyItems: 60 } };
    const saved = await (await agencySetupService(store, popupClock)).save(agencySetupActor, input);
    assert.deepEqual(saved.personGoals?.individual?.history, [
      { effectiveMonth: "2026-10", value: { monthlyItems: 55, daily } }, { effectiveMonth: "2026-11", value: { monthlyItems: 60, daily: null } },
    ]);
  } finally {
    if (previous === undefined) delete process.env.ZPE_GOALS_V2_LAUNCH_MONTH; else process.env.ZPE_GOALS_V2_LAUNCH_MONTH = previous;
  }
});
test("B091 combined command preserves last-Admin protection before any goal write", async () => {
  const store = agencySetupStore();
  const input: AgencySetupSaveInput = { ...popupInput(), userId: "admin-one", setupVersion: 1,
    approvedGoogleEmail: "admin@example.com", displayName: "Admin One" };
  await assert.rejects(() => (async () => (await agencySetupService(store, popupClock)).save(agencySetupActor, input))(), /LAST_ACTIVE_ADMIN/);
  assert.equal(store.committedMutations, 0);
});

function seedLegacyAdmin(firestore: FakeFirestore, agencyId = "agency-one") {
  const userId = "legacy-admin";
  const providerUid = "legacy-admin-uid";
  const email = "legacy-admin@example.com";
  firestore.put(AGENCY_SETUP_COLLECTIONS.users, userId, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", agencyId, approvedEmail: email,
    displayName: "Legacy Admin", draft: false, emailVerified: true,
    operationalStatus: "OPERATIONAL", providerUid, role: "ADMIN",
    setupVersion: 3, status: "ACTIVE", verifiedEmail: email,
  });
  firestore.put(AGENCY_SETUP_COLLECTIONS.roleAssignments, userId, {
    agencyId, roleId: "ADMIN", status: "ACTIVE", templateVersion: 1, userId,
  });
  firestore.put(AGENCY_SETUP_COLLECTIONS.providerBindings, providerBindingDocumentId(providerUid), {
    agencyId, canonicalEmail: email, providerUid, userId,
  });
  firestore.put(AGENCY_SETUP_COLLECTIONS.emailReservations, reservationDocumentId(email), {
    agencyId, canonicalEmail: email, status: "RESERVED", userId,
  });
}

function legacyUpgradeInput(requestId = randomUUID()) {
  return {
    confirmation: ADMIN_TEMPLATE_UPGRADE_CONFIRMATION,
    requestId, setupVersion: 3, templateVersion: 1 as const, userId: "legacy-admin",
  };
}

test("agency month labels are display-only and retain valid period keys", () => {
  assert.equal(formatAgencyMonth("2026-10"), "October, 2026");
  assert.equal(formatAgencyMonth("2027-01"), "January, 2027");
  assert.equal(formatAgencyMonth("invalid"), "invalid");
  assert.equal(formatEffectiveMonth("0000-01"), "Initial default");
});

test("compatible Admin assignments share all seven management rights without upgrade grants", () => {
  const capabilities = ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY", "EDIT_OFFICIAL_REP_GOALS",
    "ASSIGN_PERFORMANCE_POSITION_TO_REP", "MANAGE_AGENCY_GOALS", "MANAGE_PERFORMANCE_POSITIONS",
    "MANAGE_AGENCY_HOLIDAY_LIST"] as const;
  for (const version of [1, 2]) {
    assert.equal(roleHasPermissions("ADMIN", capabilities, version), true);
    for (const role of ["REP", "MANAGER", "VIEWER"] as const)
      assert.equal(roleHasPermissions(role, capabilities, version), false);
  }
  for (const version of [0, 3, "1", null])
    assert.equal(roleHasPermissions("ADMIN", capabilities, version), false);
  assert.deepEqual(ADMIN_TEMPLATE_UPGRADE_GRANTS, []);
});

test("fresh server-resolved capabilities fence performance draft restoration", () => {
  const readOnly = currentPerformanceEditorAccess({ role: "ADMIN",
    capabilities: ["VIEW_AGENCY_SETUP", "VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"] });
  assert.deepEqual(readOnly, { positions: false, targets: false, holidays: false, reports: false });
  const current = currentPerformanceEditorAccess({ role: "ADMIN", capabilities: [
    "MANAGE_PERFORMANCE_POSITIONS", "MANAGE_AGENCY_GOALS", "MANAGE_AGENCY_HOLIDAY_LIST",
    "SUBMIT_AGENCY_ALLSTATE_REPORT", "SUBMIT_AGENCY_VC_REPORT",
  ] });
  assert.deepEqual(current, { positions: true, targets: false, holidays: true, reports: false });
  assert.equal(currentPerformanceEditorAccess({ role: "ADMIN", capabilities: [
    "SUBMIT_AGENCY_ALLSTATE_REPORT",
  ] }).reports, false);
  assert.equal(currentPerformanceEditorAccess({ role: "REP", capabilities: [
    "MANAGE_PERFORMANCE_POSITIONS", "MANAGE_AGENCY_GOALS", "MANAGE_AGENCY_HOLIDAY_LIST",
    "SUBMIT_AGENCY_ALLSTATE_REPORT", "SUBMIT_AGENCY_VC_REPORT",
  ] }).positions, false);
});

function seedHistoricalUpgrade(firestore: FakeFirestore, input = legacyUpgradeInput()) {
  seedLegacyAdmin(firestore);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, input.userId, { setupVersion: 4 });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, input.userId, { templateVersion: 2 });
  firestore.put(AGENCY_SETUP_COLLECTIONS.templateUpgradeRequests,
    templateUpgradeRequestDocumentId(agencySetupActor.agencyId, input.requestId), {
      actorUserId: agencySetupActor.userId, agencyId: agencySetupActor.agencyId,
      baseTemplateVersion: 1, baseVersion: 3, resultTemplateVersion: 2, resultVersion: 4,
      requestId: input.requestId, userId: input.userId,
    });
  firestore.put(AGENCY_SETUP_COLLECTIONS.auditEvents, "historical-upgrade-audit", {
    eventType: "ADMIN_TEMPLATE_UPGRADED", actorUserId: agencySetupActor.userId,
    userId: input.userId, priorTemplateVersion: 1, resultingTemplateVersion: 2,
    requestId: input.requestId, grantedPermissions: [{ permission: "AMEND_ACTIVITY", scope: "ALL_REPS" }],
  });
  return input;
}

test("retired upgrade returns actual v1 or v2 state without writes, markers or empty grant audits", async () => {
  for (const version of [1, 2] as const) {
    const firestore = agencySetupStore();
    seedLegacyAdmin(firestore);
    firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "legacy-admin", { templateVersion: version });
    firestore.failAuditSet = true;
    const service = await agencySetupService(firestore);
    const before = firestore.snapshot();
    const input = { ...legacyUpgradeInput(), templateVersion: version };
    const expected = { changed: false, setupVersion: 3, templateVersion: version, userId: "legacy-admin" };
    assert.deepEqual(await service.upgradeAdminTemplate(agencySetupActor, input), expected);
    const results = await Promise.all([
      service.upgradeAdminTemplate(agencySetupActor, input),
      service.upgradeAdminTemplate(agencySetupActor, { ...input, requestId: randomUUID() }),
    ]);
    assert.deepEqual(results, [expected, expected]);
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(firestore.attemptedMutations, 0);
    assert.equal(firestore.committedMutations, 0);
  }
});

test("authenticated historical upgrade retry reads its receipt and preserves every record", async () => {
  const firestore = agencySetupStore();
  const input = seedHistoricalUpgrade(firestore);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, agencySetupActor.userId, { templateVersion: 1 });
  const before = firestore.snapshot();
  const service = await agencySetupService(firestore);
  const result = { changed: true, setupVersion: 4, templateVersion: 2, userId: input.userId };
  assert.deepEqual(await service.upgradeAdminTemplate(agencySetupActor, input), result);
  assert.deepEqual(await service.upgradeAdminTemplate(agencySetupActor, input), result);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(firestore.attemptedMutations, 0);
});

test("historical upgrade readback rejects altered receipts, stale state and revoked authority", async () => {
  for (const mutation of ["input", "state", "actor", "target", "marker"] as const) {
    const firestore = agencySetupStore();
    const input = seedHistoricalUpgrade(firestore);
    const service = await agencySetupService(firestore);
    if (mutation === "state") firestore.patch(AGENCY_SETUP_COLLECTIONS.users, input.userId, { setupVersion: 5 });
    if (mutation === "actor") firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, agencySetupActor.userId, { status: "INACTIVE" });
    if (mutation === "target") firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, input.userId, { templateVersion: 99 });
    if (mutation === "marker") firestore.patch(AGENCY_SETUP_COLLECTIONS.templateUpgradeRequests,
      templateUpgradeRequestDocumentId(agencySetupActor.agencyId, input.requestId), { actorUserId: "another-admin" });
    const before = firestore.snapshot();
    await assert.rejects(() => service.upgradeAdminTemplate(agencySetupActor,
      mutation === "input" ? { ...input, setupVersion: 4 } : input));
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(firestore.attemptedMutations, 0);
  }
});

test("retired upgrade still rejects self, Rep actor, cross-agency target and stale state without writes", async () => {
  for (const [actor, targetAgency] of [
    [{ agencyId: "agency-one", providerUid: "legacy-admin-uid", userId: "legacy-admin" }, "agency-one"],
    [{ agencyId: "agency-one", providerUid: "rep-uid", userId: "user-one" }, "agency-one"],
    [agencySetupActor, "agency-two"],
  ] as const) {
    const firestore = agencySetupStore();
    seedLegacyAdmin(firestore, targetAgency);
    const before = firestore.snapshot();
    const service = await agencySetupService(firestore);
    await assert.rejects(() => service.upgradeAdminTemplate(actor, legacyUpgradeInput()),
      (error: unknown) => ["FORBIDDEN", "NOT_FOUND"].includes((error as { reason?: string })?.reason ?? ""));
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(firestore.attemptedMutations, 0);
  }
  const firestore = agencySetupStore();
  seedLegacyAdmin(firestore);
  const service = await agencySetupService(firestore);
  const before = firestore.snapshot();
  await assert.rejects(() => service.upgradeAdminTemplate(agencySetupActor,
    { ...legacyUpgradeInput(), setupVersion: 2 }),
    (error: unknown) => (error as { reason?: string }).reason === "VERSION_CONFLICT");
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(firestore.attemptedMutations, 0);
});

test("unknown or malformed assignments remain denied without management writes", async () => {
  const { writeAgencyPerformance } = await import("../src/server/agency-setup/performance-service");
  for (const templateVersion of [0, 3, "1", null, undefined]) {
    const firestore = agencySetupStore();
    firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { templateVersion });
    const service = await agencySetupService(firestore);
    const before = firestore.snapshot();
    await assert.rejects(() => service.resolveActor(agencySetupActor.providerUid));
    await assert.rejects(() => writeAgencyPerformance(agencySetupActor, {
      action: "TARGETS", expectedVersion: 0, effectiveMonth: "2026-11", allstateItems: 400, vcItems: 30,
    }, firestore as unknown as Firestore, new Date("2026-10-23T12:00:00Z")));
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(firestore.attemptedMutations, 0);
  }
});

test("ordinary People save preserves an existing Admin template version", async () => {
  const firestore = agencySetupStore();
  seedLegacyAdmin(firestore);
  const service = await agencySetupService(firestore);
  const saved = await service.save(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: "legacy-admin@example.com",
    displayName: "Legacy Admin Edited", role: "ADMIN", setupVersion: 3,
    userId: "legacy-admin", requestId: randomUUID(), repParticipation: false,
  });
  assert.equal(saved.templateVersion, 1);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.roleAssignments, "legacy-admin").data()?.templateVersion, 1);
  const audit = firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents);
  assert.equal(audit.find((entry) => entry.eventType === "ADMIN_TEMPLATE_UPGRADED"), undefined);
  assert.equal(audit.find((entry) => entry.eventType === "USER_SETUP_UPDATED")?.resultingTemplateVersion, 1);
});

async function assertSaveIntegrityConflict(
  mutate: (firestore: FakeFirestore) => void,
) {
  const firestore = agencySetupStore();
  mutate(firestore);
  const before = firestore.snapshot();
  const service = await agencySetupService(firestore);
  await assert.rejects(
    () => service.save(agencySetupActor, saveRepInput),
    (error: unknown) => (error as { reason?: unknown })?.reason === "REP_SETUP_CONFLICT",
  );
  assert.equal(firestore.attemptedMutations, 0);
  assert.equal(firestore.committedMutations, 0);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 0);
}

async function assertSaveFailureWithoutWrites(
  firestore: FakeFirestore,
  reason: string,
) {
  const before = firestore.snapshot();
  const attemptedBefore = firestore.attemptedMutations;
  const committedBefore = firestore.committedMutations;
  const auditCountBefore = firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length;
  const service = await agencySetupService(firestore);
  await assert.rejects(
    () => service.save(agencySetupActor, saveRepInput),
    (error: unknown) => (error as { reason?: unknown })?.reason === reason,
  );
  assert.equal(firestore.attemptedMutations, attemptedBefore);
  assert.equal(firestore.committedMutations, committedBefore);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(
    firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length,
    auditCountBefore,
  );
}

function preparePointerlessRepDraft(firestore: FakeFirestore) {
  const target = firestore.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data()!;
  delete target.activationAuthorization;
  delete target.mappingId;
  delete target.repId;
  firestore.put(AGENCY_SETUP_COLLECTIONS.users, "user-one", {
    ...target,
    draft: true,
  });
  firestore.remove(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one");
  firestore.remove(AGENCY_SETUP_COLLECTIONS.reps, "rep-one");
}

function prepareLegacyProviderBoundRep(firestore: FakeFirestore) {
  const target = firestore.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data()!;
  delete target.activationAuthorization;
  firestore.put(AGENCY_SETUP_COLLECTIONS.users, "user-one", {
    ...target,
    emailVerified: true,
    providerUid: "legacy-provider-uid",
    verifiedEmail: "person@example.com",
  });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, "rep-one", { lifecycleStatus: "ACTIVE" });
}

function prepareLinkedPendingRep(firestore: FakeFirestore) {
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", {
    emailVerified: true,
    providerUid: "linked-provider-uid",
    verifiedEmail: "person@example.com",
  });
  firestore.put(
    AGENCY_SETUP_COLLECTIONS.providerBindings,
    providerBindingDocumentId("linked-provider-uid"),
    {
      agencyId: "agency-one",
      canonicalEmail: "person@example.com",
      providerUid: "linked-provider-uid",
      userId: "user-one",
    },
  );
}

const baseUser: AgencySetupUserRecord = {
  id: "user-one",
  accessSetting: "READY_FOR_FIRST_SIGN_IN",
  agencyId: "agency-one",
  approvedEmail: "person@example.com",
  displayName: "Person One",
  draft: false,
  operationalStatus: "OPERATIONAL",
  role: "REP",
  setupVersion: 4,
  status: "ACTIVE",
  mappingId: "mapping-one",
  repId: "rep-one",
};

const pendingRep: AgencySetupRepProfileRecord = {
  id: "rep-one",
  agencyId: "agency-one",
  displayName: "Person One",
  hireDate: "2026-07-01",
  lifecycleStatus: "PENDING",
  operationalStatus: "OPERATIONAL",
};

test("canonical Google email matching trims and lowercases only", () => {
  assert.equal(canonicalizeApprovedEmail("  Person+ZPE@Gmail.COM "), "person+zpe@gmail.com");
  assert.notEqual(
    reservationDocumentId("person+zpe@gmail.com"),
    reservationDocumentId("person@gmail.com"),
  );
});

test("setup state applies Inactive, issue, Draft, Active, Awaiting precedence", () => {
  assert.equal(deriveAgencySetupState({
    accessSetting: "INACTIVE",
    draft: true,
    providerUid: "uid",
    setupIssue: "GOOGLE_ACCOUNT_CONFLICT",
    status: "INACTIVE",
  }), "INACTIVE");
  assert.equal(deriveAgencySetupState({
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    draft: true,
    providerUid: "uid",
    setupIssue: "GOOGLE_ACCOUNT_CONFLICT",
    status: "ACTIVE",
  }), "SETUP_ISSUE");
  assert.equal(deriveAgencySetupState({
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    draft: true,
    status: "ACTIVE",
  }), "DRAFT");
  assert.equal(deriveAgencySetupState({
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    draft: false,
    providerUid: "uid",
    status: "ACTIVE",
  }), "ACTIVE");
  assert.equal(deriveAgencySetupState({
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    draft: false,
    status: "ACTIVE",
  }), "AWAITING_FIRST_SIGN_IN");
});

test("REP materialization requires profile, mapping, and active lifecycle for Active", () => {
  assert.equal(toAgencySetupUserDto({ ...baseUser, mappingId: undefined }, undefined).state, "DRAFT");
  assert.equal(toAgencySetupUserDto({ ...baseUser, providerUid: "uid" }, pendingRep).state, "SETUP_ISSUE");
  assert.equal(toAgencySetupUserDto(baseUser, pendingRep).state, "AWAITING_FIRST_SIGN_IN");
  assert.equal(toAgencySetupUserDto(
    { ...baseUser, providerUid: "uid" },
    { ...pendingRep, lifecycleStatus: "ACTIVE" },
  ).state, "ACTIVE");
});

test("legacy impossible hire dates block Rep readiness while preserving optional role admission", () => {
  for (const hireDate of ["2026-99-99", "2026-02-30"]) {
    const rep = { ...pendingRep, hireDate, lifecycleStatus: "ACTIVE" as const };
    const user = { ...baseUser, providerUid: "uid" };
    const dto = toAgencySetupUserDto(user, rep);
    assert.equal(dto.state, "DRAFT");
    assert.ok(dto.validationIssues.includes("A valid hire date is required for REP."));
    assert.equal(summarizeAgencySetupUsers([dto]).missingRepSetup, 1);
    for (const role of ["ADMIN", "MANAGER"] as const) {
      const optional = toAgencySetupUserDto({ ...user, role, repParticipation: true }, rep);
      assert.equal(optional.state, "ACTIVE");
      assert.ok(optional.repSetupIssue);
    }
  }
});

test("provider DTO keeps linked truth for mismatch and conflict presentation", () => {
  const activeRep = { ...pendingRep, lifecycleStatus: "ACTIVE" as const };
  const mismatch = toAgencySetupUserDto({
    ...baseUser,
    providerUid: "provider-uid",
    setupIssue: "GOOGLE_EMAIL_MISMATCH",
  }, activeRep);
  const conflict = toAgencySetupUserDto({
    ...baseUser,
    providerUid: "provider-uid",
    setupIssue: "GOOGLE_ACCOUNT_CONFLICT",
  }, activeRep);
  assert.deepEqual(
    [mismatch.provider.linked, mismatch.provider.status],
    [true, "EMAIL_MISMATCH"],
  );
  assert.deepEqual(
    [conflict.provider.linked, conflict.provider.status],
    [true, "DUPLICATE_CONFLICT"],
  );
});

test("legacy email owner detection permits only the current saved user", () => {
  assert.equal(hasConflictingLegacyEmailOwner([], undefined), false);
  assert.equal(hasConflictingLegacyEmailOwner(["user-one"], "user-one"), false);
  assert.equal(hasConflictingLegacyEmailOwner(["user-one", "user-two"], "user-one"), true);
  assert.equal(hasConflictingLegacyEmailOwner(["legacy-user"]), true);
});

test("locked templates carry server-owned compatible scopes", () => {
  assert.equal(LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes.MANAGE_USERS, "SYSTEM");
  assert.equal(LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes.MANAGE_REP_STATUS, "ALL_REPS");
  assert.equal(LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes.VIEW_REP_ACTIVITY, "ALL_REPS");
  assert.equal(LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes.AMEND_ACTIVITY, "ALL_REPS");
  assert.equal(LOCKED_ROLE_TEMPLATES.REP.permissionScopes.VIEW_OWN_ACTIVITY, "OWN_REP");
  assert.equal(roleHasPermissions("ADMIN", ["MANAGE_USERS", "MANAGE_REP_STATUS"]), true);
  assert.equal(roleHasPermissions("ADMIN", ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"], 1), true);
  assert.equal(roleHasPermissions("ADMIN", ["VIEW_REP_ACTIVITY", "AMEND_ACTIVITY"], 2), true);
  assert.equal(roleHasPermissions("ADMIN", ["VIEW_REP_ACTIVITY"], 3), false);
  assert.equal(roleHasPermissions("REP", ["AMEND_ACTIVITY"], 2), false);
  assert.equal(roleHasPermissions("REP", ["VIEW_AGENCY_SETUP"]), false);
});

test("last-Admin eligibility rejects stale setup, assignment, and provider binding records", () => {
  const admin: AgencySetupUserRecord = {
    ...baseUser,
    emailVerified: true,
    providerUid: "admin-provider-uid",
    role: "ADMIN",
    verifiedEmail: "person@example.com",
  };
  const assignment = {
    agencyId: admin.agencyId,
    roleId: "ADMIN",
    status: "ACTIVE",
    templateVersion: 1,
    userId: admin.id,
  };
  const binding = {
    agencyId: admin.agencyId,
    canonicalEmail: admin.approvedEmail,
    providerUid: admin.providerUid,
    userId: admin.id,
  };

  assert.equal(isEffectiveLinkedAdmin(admin, assignment, binding), true);
  assert.equal(isEffectiveLinkedAdmin({ ...admin, draft: true }, assignment, binding), false);
  assert.equal(isEffectiveLinkedAdmin({ ...admin, status: "INACTIVE" }, assignment, binding), false);
  assert.equal(isEffectiveLinkedAdmin(admin, { ...assignment, status: "INACTIVE" }, binding), false);
  assert.equal(isEffectiveLinkedAdmin(admin, assignment, { ...binding, userId: "other-user" }), false);
});

test("REP validation uses controlled required-field wording", () => {
  const errors = validateSaveInput({
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    approvedGoogleEmail: "person@example.com",
    displayName: "Person",
    repProfile: { displayName: "", hireDate: "" },
    role: "REP",
    requestId: "9c86aecc-35b0-4918-bfe7-108358f357f5",
    setupVersion: 1,
    userId: "user-one",
  });
  assert.equal(errors["repProfile.displayName"], "Rep display name is required for REP.");
  assert.equal(errors["repProfile.hireDate"], "Hire date is required for REP.");
});

test("role assignment setup issue uses controlled locked-template wording", () => {
  const user = toAgencySetupUserDto({
    ...baseUser,
    role: "ADMIN",
    setupIssue: "ROLE_ASSIGNMENT_CONFLICT",
  });
  assert.deepEqual(user.validationIssues, ["Role and locked-template context are required."]);
});

test("pending REP activation authorization is exact, versioned, and single-use", () => {
  const exact = {
    authorizationId: activationAuthorizationId("user-one", 4),
    agencyId: "agency-one",
    approvedEmail: "person@example.com",
    mappingId: "mapping-one",
    repId: "rep-one",
    role: "REP" as const,
    setupVersion: 4,
    userId: "user-one",
  };
  assert.equal(activationAuthorizationMatches(exact, exact), true);
  assert.equal(activationAuthorizationMatches({ ...exact, setupVersion: 3 }, exact), false);
  assert.equal(activationAuthorizationMatches({ ...exact, consumedAt: {} }, exact), false);
});

test("summary keeps setup issue and missing REP setup counts separate", () => {
  const users = [
    toAgencySetupUserDto({ ...baseUser, providerUid: "uid", setupIssue: "GOOGLE_ACCOUNT_CONFLICT" }, { ...pendingRep, lifecycleStatus: "ACTIVE" }),
    toAgencySetupUserDto({ ...baseUser, id: "user-two", mappingId: undefined, repId: undefined }, undefined),
  ];
  assert.deepEqual(summarizeAgencySetupUsers(users), {
    activeRepProfiles: 1,
    activeUsers: 0,
    awaitingFirstSignIn: 0,
    inactiveUsers: 0,
    missingRepSetup: 1,
    setupIssues: 1,
  });
});

function identityStore(user: OperationalUser): OperationalIdentityStore {
  return {
    async findUsersByProviderUid(uid) {
      return user.providerUid === uid ? [user] : [];
    },
    async findMappingsByUserId() {
      return [{ id: "mapping-one", userId: user.id, repId: "rep-one", agencyId: user.agencyId, status: "ACTIVE", active: true, primary: true }];
    },
    async findRepById() {
      return { id: "rep-one", displayName: "Rep", agencyId: user.agencyId, lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" };
    },
  };
}

test("base identity admits active ADMIN while Activity remains own-REP only", async () => {
  const admin: OperationalUser = {
    id: "admin-one", providerUid: "admin-uid", displayName: "Admin", agencyId: "agency-one",
    status: "ACTIVE", operationalStatus: "OPERATIONAL", role: "ADMIN",
  };
  const base = await resolveBaseOperationalIdentity({ providerUid: "admin-uid", store: identityStore(admin) });
  assert.equal(base.ok && base.context.role, "ADMIN");
  const activity = await resolveOperationalIdentity({ providerUid: "admin-uid", requiredCapabilities: REP_CAPABILITIES, store: identityStore(admin) });
  assert.equal(activity.ok ? "OK" : activity.reason, "MISSING_REP_ROLE");
  const inactive = await resolveBaseOperationalIdentity({ providerUid: "admin-uid", store: identityStore({ ...admin, status: "INACTIVE" }) });
  assert.equal(inactive.ok ? "OK" : inactive.reason, "INACTIVE_USER");
});

test("recent Firebase token exposes only verified Google linking facts", async () => {
  const now = 2_000_000_000;
  const decoded = {
    aud: "project", auth_time: now, exp: now + 3600,
    email: "Prepared@Example.com", email_verified: true,
    firebase: { identities: { email: ["Prepared@Example.com"] }, sign_in_provider: "google.com" },
    iat: now, iss: "issuer", sub: "provider-uid", uid: "provider-uid",
  } as DecodedIdToken;
  const auth = {
    verifyIdToken: async () => decoded,
    createSessionCookie: async () => "cookie",
    verifySessionCookie: async () => decoded,
  } as FirebaseSessionAuth;
  const session = await createServerSession("token", auth, now);
  assert.deepEqual(session, {
    authTimeSeconds: now,
    emailVerified: true,
    providerUid: "provider-uid",
    sessionCookie: "cookie",
    signInProvider: "google.com",
    verifiedEmail: "Prepared@Example.com",
  });
});

test("cross-agency REP data is redacted and presented as a controlled setup issue", async () => {
  const firestore = agencySetupStore();
  firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, "rep-one", {
    agencyId: "agency-two",
    displayName: "Foreign Agency Secret",
    hireDate: "2040-12-31",
  });

  const result = await (await agencySetupService(firestore)).list(agencySetupActor);
  const user = result.users.find((candidate) => candidate.id === "user-one");
  assert.ok(user);
  assert.equal(user.state, "SETUP_ISSUE");
  assert.equal(user.repProfile, undefined);
  assert.deepEqual(user.validationIssues, ["Rep setup needs attention before access can become active."]);
  const serialized = JSON.stringify(user);
  assert.equal(serialized.includes("rep-one"), false);
  assert.equal(serialized.includes("Foreign Agency Secret"), false);
  assert.equal(serialized.includes("2040-12-31"), false);
});

test("cross-agency REP pointer blocks Save before writes or success audits", async () => {
  await assertSaveIntegrityConflict((firestore) => {
    firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, "rep-one", { agencyId: "agency-two" });
  });
});

test("cross-agency mapping pointer blocks Save before writes or success audits", async () => {
  await assertSaveIntegrityConflict((firestore) => {
    firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", { agencyId: "agency-two" });
  });
});

test("mapping with a different user blocks Save before writes", async () => {
  await assertSaveIntegrityConflict((firestore) => {
    firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", { userId: "user-two" });
  });
});

test("mapping with a different REP blocks Save before writes", async () => {
  await assertSaveIntegrityConflict((firestore) => {
    firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", { repId: "rep-two" });
  });
});

test("malformed REP operational status blocks Save before writes", async () => {
  await assertSaveIntegrityConflict((firestore) => {
    firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, "rep-one", {
      operationalStatus: "UNKNOWN",
    });
  });
});

test("malformed user status blocks Save before writes", async () => {
  const firestore = agencySetupStore();
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", { status: "UNKNOWN" });
  await assertSaveFailureWithoutWrites(firestore, "SETUP_INTEGRITY_CONFLICT");
});

test("a corrupt Admin provider binding cannot authorize Agency Setup", async () => {
  const firestore = agencySetupStore();
  firestore.patch(
    AGENCY_SETUP_COLLECTIONS.providerBindings,
    providerBindingDocumentId("admin-provider-uid"),
    { agencyId: "agency-two" },
  );
  const service = await agencySetupService(firestore);
  await assert.rejects(
    () => service.list(agencySetupActor),
    (error: unknown) => (error as { reason?: unknown })?.reason === "FORBIDDEN",
  );
  await assertSaveFailureWithoutWrites(firestore, "FORBIDDEN");
});

test("a corrupt Admin email reservation cannot authorize Agency Setup", async () => {
  const firestore = agencySetupStore();
  firestore.patch(
    AGENCY_SETUP_COLLECTIONS.emailReservations,
    reservationDocumentId("admin@example.com"),
    { agencyId: "agency-two" },
  );
  const service = await agencySetupService(firestore);
  await assert.rejects(
    () => service.list(agencySetupActor),
    (error: unknown) => (error as { reason?: unknown })?.reason === "FORBIDDEN",
  );
  await assertSaveFailureWithoutWrites(firestore, "FORBIDDEN");
});

test("preserved inactive REP pointers remain ownership-validated on later non-REP Save", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  await service.save(agencySetupActor, {
    ...saveRepInput,
    repProfile: undefined,
    role: "MANAGER",
  });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", {
    agencyId: "agency-two",
  });
  const before = firestore.snapshot();
  const attemptedBefore = firestore.attemptedMutations;
  const committedBefore = firestore.committedMutations;
  const auditCountBefore = firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length;
  await assert.rejects(
    () => service.save(agencySetupActor, {
      ...saveRepInput,
      repProfile: undefined,
      role: "MANAGER",
      setupVersion: 5,
    }),
    (error: unknown) => (error as { reason?: unknown })?.reason === "REP_SETUP_CONFLICT",
  );
  assert.equal(firestore.attemptedMutations, attemptedBefore);
  assert.equal(firestore.committedMutations, committedBefore);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(
    firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length,
    auditCountBefore,
  );
});

test("zero active-primary mappings blocks REP Save and first-sign-in activation", async () => {
  await assertSaveIntegrityConflict((firestore) => {
    firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", {
      active: false,
      status: "INACTIVE",
    });
  });

  const firestore = agencySetupStore();
  firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", {
    active: false,
    status: "INACTIVE",
  });
  const before = firestore.snapshot();
  const result = await (await agencySetupService(firestore)).bindFirstSignIn({
    emailVerified: true,
    providerUid: "new-provider-uid",
    signInProvider: "google.com",
    verifiedEmail: "person@example.com",
  });
  assert.equal(result, "NOT_READY");
  assert.equal(firestore.attemptedMutations, 0);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 0);
});

test("TEST prepared user cannot bind or activate on first sign in", async () => {
  const firestore = agencySetupStore();
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", {
    operationalStatus: "TEST",
  });
  const before = firestore.snapshot();
  const result = await (await agencySetupService(firestore)).bindFirstSignIn({
    emailVerified: true,
    providerUid: "new-provider-uid",
    signInProvider: "google.com",
    verifiedEmail: "person@example.com",
  });
  assert.equal(result, "NOT_READY");
  assert.equal(firestore.attemptedMutations, 0);
  assert.equal(firestore.committedMutations, 0);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(
    firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length,
    0,
  );
});

test("multiple active-primary mappings block Save and first sign-in", async () => {
  const addAmbiguousMapping = (firestore: FakeFirestore) => {
    firestore.put(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-two", {
      active: true,
      agencyId: "agency-one",
      primary: true,
      repId: "rep-one",
      status: "ACTIVE",
      userId: "user-one",
    });
  };
  await assertSaveIntegrityConflict(addAmbiguousMapping);

  const firestore = agencySetupStore();
  addAmbiguousMapping(firestore);
  const before = firestore.snapshot();
  const result = await (await agencySetupService(firestore)).bindFirstSignIn({
    emailVerified: true,
    providerUid: "new-provider-uid",
    signInProvider: "google.com",
    verifiedEmail: "person@example.com",
  });
  assert.equal(result, "NOT_READY");
  assert.equal(firestore.attemptedMutations, 0);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 0);
});

test("one exact same-agency active-primary mapping permits Save and first sign in", async () => {
  const saveFirestore = agencySetupStore();
  const saved = await (await agencySetupService(saveFirestore)).save(agencySetupActor, saveRepInput);
  assert.equal(saved.state, "AWAITING_FIRST_SIGN_IN");
  assert.equal(
    saveFirestore.documents(AGENCY_SETUP_COLLECTIONS.mappings).filter((mapping) =>
      mapping.userId === "user-one" && mapping.active === true && mapping.primary === true && mapping.status === "ACTIVE",
    ).length,
    1,
  );
  assert.ok(saveFirestore.committedMutations > 0);

  const linkFirestore = agencySetupStore();
  const linked = await (await agencySetupService(linkFirestore)).bindFirstSignIn({
    emailVerified: true,
    providerUid: "new-provider-uid",
    signInProvider: "google.com",
    verifiedEmail: "person@example.com",
  });
  assert.equal(linked, "LINKED");
  assert.equal(
    linkFirestore.read(AGENCY_SETUP_COLLECTIONS.reps, "rep-one").data()?.lifecycleStatus,
    "ACTIVE",
  );
  assert.equal(
    linkFirestore.read(
      AGENCY_SETUP_COLLECTIONS.providerBindings,
      providerBindingDocumentId("new-provider-uid"),
    ).data()?.userId,
    "user-one",
  );
});

test("linked REP Save rejects a cross-agency provider binding before writes", async () => {
  const firestore = agencySetupStore();
  prepareLinkedPendingRep(firestore);
  firestore.patch(
    AGENCY_SETUP_COLLECTIONS.providerBindings,
    providerBindingDocumentId("linked-provider-uid"),
    { agencyId: "agency-two" },
  );
  await assertSaveFailureWithoutWrites(firestore, "SETUP_INTEGRITY_CONFLICT");
});

test("Save rejects a cross-agency email reservation before writes", async () => {
  const firestore = agencySetupStore();
  prepareLinkedPendingRep(firestore);
  firestore.patch(
    AGENCY_SETUP_COLLECTIONS.emailReservations,
    reservationDocumentId("person@example.com"),
    { agencyId: "agency-two" },
  );
  await assertSaveFailureWithoutWrites(firestore, "SETUP_INTEGRITY_CONFLICT");
});

test("linked REP Save rejects ambiguous global provider ownership before writes", async () => {
  const firestore = agencySetupStore();
  prepareLinkedPendingRep(firestore);
  firestore.put(AGENCY_SETUP_COLLECTIONS.users, "user-two", {
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    agencyId: "agency-two",
    approvedEmail: "other@example.com",
    displayName: "Other User",
    draft: false,
    operationalStatus: "OPERATIONAL",
    providerUid: "linked-provider-uid",
    role: "VIEWER",
    setupVersion: 1,
    status: "ACTIVE",
  });
  await assertSaveFailureWithoutWrites(firestore, "SETUP_INTEGRITY_CONFLICT");
});

test("one exact linked identity and mapping activates an eligible pending REP", async () => {
  const firestore = agencySetupStore();
  prepareLinkedPendingRep(firestore);
  const saved = await (await agencySetupService(firestore)).save(agencySetupActor, saveRepInput);
  assert.equal(saved.state, "ACTIVE");
  assert.equal(
    firestore.read(AGENCY_SETUP_COLLECTIONS.reps, "rep-one").data()?.lifecycleStatus,
    "ACTIVE",
  );
  assert.ok(firestore.committedMutations > 0);
  const journal = firestore.documents("zpeAgencies/agency-one/competitionInputJournal");
  assert.equal(journal.length, 1);
  assert.equal(journal[0].kind, "LIFECYCLE");
  assert.equal(journal[0].repId, "rep-one");
  assert.equal((journal[0].value as FakeDocument).eligible, true);
});

test("valid PR240 provider-binding backfill preserves one exact REP mapping", async () => {
  const firestore = agencySetupStore();
  prepareLegacyProviderBoundRep(firestore);
  const result = await (await agencySetupService(firestore)).bindFirstSignIn({
    emailVerified: true,
    providerUid: "legacy-provider-uid",
    signInProvider: "google.com",
    verifiedEmail: "person@example.com",
  });
  assert.equal(result, "ALREADY_BOUND");
  assert.equal(
    firestore.read(
      AGENCY_SETUP_COLLECTIONS.providerBindings,
      providerBindingDocumentId("legacy-provider-uid"),
    ).data()?.userId,
    "user-one",
  );
  assert.ok(firestore.committedMutations > 0);
});

test("bound account requires its current approved email and complete allowed-user setup without writes", async () => {
  for (const change of [
    { approvedEmail: "other@example.com" },
    { approvedEmail: undefined },
    { accessSetting: undefined },
    { draft: undefined },
    { operationalStatus: "TEST" },
  ]) {
    const firestore = agencySetupStore();
    prepareLinkedPendingRep(firestore);
    firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", change);
    const before = firestore.snapshot();
    const result = await (await agencySetupService(firestore)).bindFirstSignIn({
      emailVerified: true,
      providerUid: "linked-provider-uid",
      signInProvider: "google.com",
      verifiedEmail: "person@example.com",
    });
    assert.ok(["NO_PREPARED_MATCH", "NOT_READY"].includes(result));
    assert.equal(firestore.attemptedMutations, 0);
    assert.deepEqual(firestore.snapshot(), before);
  }
});

test("legacy binding backfill does not enroll an unapproved email or repair missing admission metadata", async () => {
  for (const change of [
    { approvedEmail: "other@example.com" },
    { approvedEmail: undefined },
    { accessSetting: undefined },
    { draft: undefined },
  ]) {
    const firestore = agencySetupStore();
    prepareLegacyProviderBoundRep(firestore);
    firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", change);
    const before = firestore.snapshot();
    const result = await (await agencySetupService(firestore)).bindFirstSignIn({
      emailVerified: true,
      providerUid: "legacy-provider-uid",
      signInProvider: "google.com",
      verifiedEmail: "person@example.com",
    });
    assert.ok(["NO_PREPARED_MATCH", "NOT_READY"].includes(result));
    assert.equal(firestore.attemptedMutations, 0);
    assert.deepEqual(firestore.snapshot(), before);
  }
});

test("ambiguous PR240 provider-binding backfill fails before writes", async () => {
  const firestore = agencySetupStore();
  prepareLegacyProviderBoundRep(firestore);
  firestore.put(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-two", {
    active: true,
    agencyId: "agency-one",
    primary: true,
    repId: "rep-one",
    status: "ACTIVE",
    userId: "user-one",
  });
  const before = firestore.snapshot();
  const result = await (await agencySetupService(firestore)).bindFirstSignIn({
    emailVerified: true,
    providerUid: "legacy-provider-uid",
    signInProvider: "google.com",
    verifiedEmail: "person@example.com",
  });
  assert.equal(result, "NOT_READY");
  assert.equal(firestore.attemptedMutations, 0);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 0);
});

test("PR240 provider-binding backfill refuses non-REP records without writes", async () => {
  const firestore = agencySetupStore();
  prepareLegacyProviderBoundRep(firestore);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", { role: "MANAGER" });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "user-one", { roleId: "MANAGER" });
  const before = firestore.snapshot();
  const result = await (await agencySetupService(firestore)).bindFirstSignIn({
    emailVerified: true,
    providerUid: "legacy-provider-uid",
    signInProvider: "google.com",
    verifiedEmail: "person@example.com",
  });
  assert.equal(result, "NOT_READY");
  assert.equal(firestore.attemptedMutations, 0);
  assert.equal(firestore.committedMutations, 0);
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(
    firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length,
    0,
  );
});

test("PR240 provider-binding backfill rejects ineligible REP states without writes", async () => {
  const cases = [
    { expected: "NOT_READY", patch: { operationalStatus: "TEST" } },
    { expected: "INACTIVE", patch: { accessSetting: "INACTIVE" } },
    { expected: "NOT_READY", patch: { setupIssue: "GOOGLE_ACCOUNT_CONFLICT" } },
  ];
  for (const testCase of cases) {
    const firestore = agencySetupStore();
    prepareLegacyProviderBoundRep(firestore);
    firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", testCase.patch);
    const before = firestore.snapshot();
    const result = await (await agencySetupService(firestore)).bindFirstSignIn({
      emailVerified: true,
      providerUid: "legacy-provider-uid",
      signInProvider: "google.com",
      verifiedEmail: "person@example.com",
    });
    assert.equal(result, testCase.expected);
    assert.equal(firestore.attemptedMutations, 0);
    assert.equal(firestore.committedMutations, 0);
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(
      firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length,
      0,
    );
  }
});

test("one complete REP creation atomically writes identity, mapping, authorization and audit", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const approvedEmail = "new-rep@example.com";
  const requestId = "c69376a2-471e-46cf-a0a1-21829b3cd103";
  const created = await service.create(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    approvedGoogleEmail: approvedEmail,
    displayName: "New Rep",
    repProfile: { displayName: "New Rep", hireDate: "2026-07-15" },
    role: "REP",
    requestId,
  });
  assert.equal(created.state, "AWAITING_FIRST_SIGN_IN");
  assert.equal(created.repProfile?.lifecycleStatus, "PENDING");

  const createdUser = firestore.read(AGENCY_SETUP_COLLECTIONS.users, created.id).data()!;
  assert.equal(createdUser.role, "REP");
  assert.equal(createdUser.draft, false);
  assert.equal(createdUser.setupVersion, 1);
  assert.equal(createdUser.createRequestMarkerId, createRequestDocumentId("agency-one", requestId));
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, agencySetupActor.userId).data()?.hasAdministrativeHistory, true);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.createRequests).length, 1);
  const expectedMappingId = mappingDocumentId(created.id);
  assert.equal(createdUser.mappingId, expectedMappingId);
  assert.equal(typeof createdUser.repId, "string");
  assert.deepEqual(createdUser.activationAuthorization, {
    authorizationId: activationAuthorizationId(created.id, 1),
    agencyId: "agency-one",
    approvedEmail,
    mappingId: expectedMappingId,
    repId: createdUser.repId,
    role: "REP",
    setupVersion: 1,
    userId: created.id,
  });

  const mappings = firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings).filter(
    (mapping) => mapping.userId === created.id,
  );
  assert.equal(mappings.length, 1);
  assert.equal(mappings[0].id, expectedMappingId);
  assert.equal(mappings[0].agencyId, "agency-one");
  assert.equal(mappings[0].repId, createdUser.repId);
  assert.equal(mappings[0].active, true);
  assert.equal(mappings[0].primary, true);
  assert.equal(mappings[0].status, "ACTIVE");

  const rep = firestore.read(
    AGENCY_SETUP_COLLECTIONS.reps,
    createdUser.repId as string,
  ).data()!;
  assert.equal(rep.agencyId, "agency-one");
  assert.equal(rep.lifecycleStatus, "PENDING");
  assert.equal(rep.operationalStatus, "OPERATIONAL");
  assert.equal(rep.displayName, "New Rep");
  assert.equal(rep.hireDate, "2026-07-15");
  assert.equal(
    firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).filter((event) =>
      event.eventType === "ONBOARDING_ACTIVATION_AUTHORIZATION_ISSUED" &&
      event.outcome === "SUCCESS" &&
      event.targetUserId === created.id &&
      event.setupVersion === 1,
    ).length,
    1,
  );
});

test("create requires every conditional field and rolls back duplicate or failed writes", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const base = {
    accessSetting: "READY_FOR_FIRST_SIGN_IN" as const,
    approvedGoogleEmail: "new-complete@example.com",
    displayName: "New Complete",
    role: "REP" as const,
    requestId: "57ff4569-0645-4f25-a0b3-855d874759b2",
  };
  const before = firestore.snapshot();
  await assert.rejects(
    () => service.create(agencySetupActor, base),
    (error: unknown) => (error as { reason?: string; fieldErrors?: Record<string, string> }).reason === "VALIDATION_FAILED" &&
      Boolean((error as { fieldErrors?: Record<string, string> }).fieldErrors?.["repProfile.hireDate"]),
  );
  assert.deepEqual(firestore.snapshot(), before);
  await assert.rejects(
    () => service.create(agencySetupActor, {
      ...base, approvedGoogleEmail: "person@example.com",
      repProfile: { displayName: "New Complete", hireDate: "2026-07-15" },
    }),
    (error: unknown) => (error as { reason?: string }).reason === "EMAIL_ALREADY_ASSIGNED",
  );
  assert.deepEqual(firestore.snapshot(), before);
  const originalNextId = firestore.nextId.bind(firestore);
  firestore.nextId = (collection) => {
    if (collection === AGENCY_SETUP_COLLECTIONS.auditEvents) throw new Error("AUDIT_WRITE_FAILED");
    return originalNextId(collection);
  };
  await assert.rejects(() => service.create(agencySetupActor, {
    ...base, repProfile: { displayName: "New Complete", hireDate: "2026-07-15" },
  }), /AUDIT_WRITE_FAILED/);
  assert.deepEqual(firestore.snapshot(), before);
});

test("create request ID makes an uncertain response retry safe without duplicate records", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const input = {
    accessSetting: "READY_FOR_FIRST_SIGN_IN" as const,
    approvedGoogleEmail: "retry@example.com",
    displayName: "Retry User",
    role: "ADMIN" as const,
    requestId: "d6d93fd7-33dc-45a9-a5e3-72d78577c4d8",
  };
  const [first, retry] = await Promise.all([service.create(agencySetupActor, input), service.create(agencySetupActor, input)]);
  assert.equal(first.id, retry.id);
  assert.equal(retry.state, "AWAITING_FIRST_SIGN_IN");
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.users).filter((user) => user.approvedEmail === input.approvedGoogleEmail).length, 1);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.createRequests).length, 1);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).filter((event) => event.targetUserId === first.id).length, 1);
  const before = firestore.snapshot();
  await assert.rejects(
    () => service.create(agencySetupActor, { ...input, displayName: "Changed Request" }),
    (error: unknown) => (error as { reason?: string }).reason === "CREATE_REQUEST_CONFLICT",
  );
  assert.deepEqual(firestore.snapshot(), before);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.createRequests,
    createRequestDocumentId("agency-one", input.requestId), { removedAt: 1 });
  const afterRemovalMarker = firestore.snapshot();
  await assert.rejects(
    () => service.create(agencySetupActor, input),
    (error: unknown) => (error as { reason?: string }).reason === "CREATE_ALREADY_REMOVED",
  );
  assert.deepEqual(firestore.snapshot(), afterRemovalMarker);
  firestore.remove(AGENCY_SETUP_COLLECTIONS.users, first.id);
  await assert.rejects(
    () => service.create(agencySetupActor, input),
    (error: unknown) => (error as { reason?: string }).reason === "CREATE_ALREADY_REMOVED",
  );
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, first.id).exists, false);
});

test("different create request IDs cannot claim the same email and inactive Rep stays unlinked", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const first = {
    accessSetting: "INACTIVE" as const,
    approvedGoogleEmail: "inactive-rep@example.com",
    displayName: "Inactive Rep",
    role: "REP" as const,
    repProfile: { displayName: "Inactive Rep", hireDate: "2026-07-15" },
    requestId: "6e95cd02-7f63-4360-977b-f32a9c384928",
  };
  const created = await service.create(agencySetupActor, first);
  assert.equal(created.state, "INACTIVE");
  assert.equal(created.repProfile?.lifecycleStatus, "PENDING");
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, created.id).data()?.activationAuthorization, undefined);
  assert.equal(await service.bindFirstSignIn({
    providerUid: "inactive-provider", emailVerified: true,
    signInProvider: "google.com", verifiedEmail: first.approvedGoogleEmail,
  }), "INACTIVE");
  const before = firestore.snapshot();
  await assert.rejects(
    () => service.create(agencySetupActor, { ...first, requestId: "2abbec3e-70ca-4dc4-8f7d-6f8cc1698efc" }),
    (error: unknown) => (error as { reason?: string }).reason === "EMAIL_ALREADY_ASSIGNED",
  );
  assert.deepEqual(firestore.snapshot(), before);
});

test("create never reuses generated live or deleted user and Rep IDs", async () => {
  for (const collision of ["liveUser", "deletedUser", "deletedRep"] as const) {
    const firestore = agencySetupStore();
    const originalNextId = firestore.nextId.bind(firestore);
    const generatedUserId = collision === "liveUser" ? "user-one" : "candidate-user";
    const generatedRepId = "candidate-rep";
    firestore.nextId = (collection) => collection === AGENCY_SETUP_COLLECTIONS.users ? generatedUserId
      : collection === AGENCY_SETUP_COLLECTIONS.reps ? generatedRepId : originalNextId(collection);
    if (collision === "deletedUser") firestore.put(DELETED_USER_IDS, generatedUserId, { deletedAt: 1 });
    if (collision === "deletedRep") firestore.put(DELETED_REP_IDS, generatedRepId, { deletedAt: 1 });
    const before = firestore.snapshot();
    const service = await agencySetupService(firestore);
    await assert.rejects(() => service.create(agencySetupActor, {
      accessSetting: "READY_FOR_FIRST_SIGN_IN",
      approvedGoogleEmail: "new-id@example.com",
      displayName: "New ID",
      repProfile: { displayName: "New ID", hireDate: "2026-07-15" },
      role: "REP",
      requestId: "ba8a6b5c-5972-4129-9fc0-91c9350d91d9",
    }), (error: unknown) => (error as { reason?: string }).reason === "SETUP_INTEGRITY_CONFLICT");
    assert.deepEqual(firestore.snapshot(), before);
  }
});

test("first sign-in transaction requires fresh authentication after provider or email deletion", async () => {
  for (const cutoffKind of ["provider", "email"] as const) {
    const firestore = agencySetupStore();
    const collection = cutoffKind === "provider" ? DELETED_PROVIDER_CUTOFFS : DELETED_EMAIL_CUTOFFS;
    const documentId = cutoffKind === "provider"
      ? deletedProviderCutoffDocumentId("fresh-provider")
      : deletedEmailCutoffDocumentId("person@example.com");
    firestore.put(collection, documentId, { cutoffEpochSeconds: 2_000_000_000 });
    const service = await agencySetupService(firestore);
    const identity = {
      emailVerified: true, providerUid: "fresh-provider", signInProvider: "google.com",
      verifiedEmail: "person@example.com",
    };
    const before = firestore.snapshot();
    assert.equal(await service.bindFirstSignIn(identity), "SESSION_TOO_OLD");
    assert.equal(await service.bindFirstSignIn({ ...identity, authTimeSeconds: 2_000_000_000 }), "SESSION_TOO_OLD");
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(await service.bindFirstSignIn({ ...identity, authTimeSeconds: 2_000_000_001 }), "LINKED");
    assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data()?.providerUid, "fresh-provider");
  }
});

test("a malformed deletion cutoff fails first sign-in before writing", async () => {
  const firestore = agencySetupStore();
  firestore.put(DELETED_EMAIL_CUTOFFS, deletedEmailCutoffDocumentId("person@example.com"), {
    cutoffEpochSeconds: "invalid",
  });
  const service = await agencySetupService(firestore);
  const before = firestore.snapshot();
  await assert.rejects(
    () => service.bindFirstSignIn({
      authTimeSeconds: 2_000_000_001, emailVerified: true, providerUid: "fresh-provider",
      signInProvider: "google.com", verifiedEmail: "person@example.com",
    }),
    (error: unknown) => (error as { reason?: string }).reason === "FIRST_SIGN_IN_CONFLICT",
  );
  assert.deepEqual(firestore.snapshot(), before);
});

test("access-only deactivation succeeds with incomplete Rep setup without touching Rep identity", async () => {
  for (const corruptMapping of [false, true]) {
    const firestore = agencySetupStore();
    if (corruptMapping) {
      firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", { agencyId: "foreign-agency" });
    } else {
      preparePointerlessRepDraft(firestore);
    }
    const repsBefore = firestore.documents(AGENCY_SETUP_COLLECTIONS.reps);
    const mappingsBefore = firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings);
    const service = await agencySetupService(firestore);
    const saved = await service.save(agencySetupActor, {
      accessSetting: "INACTIVE", approvedGoogleEmail: "person@example.com",
      displayName: "Person One", role: "REP", setupVersion: 4, userId: "user-one",
    });
    assert.equal(saved.state, "INACTIVE");
    assert.equal(saved.setupVersion, 5);
    assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, agencySetupActor.userId).data()?.hasAdministrativeHistory, true);
    assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data()?.activationAuthorization, undefined);
    assert.deepEqual(firestore.documents(AGENCY_SETUP_COLLECTIONS.reps), repsBefore);
    assert.deepEqual(firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings), mappingsBefore);
    assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).filter((event) =>
      event.eventType === "USER_DEACTIVATED" && event.targetUserId === "user-one",
    ).length, 1);
  }
});

test("access-only deactivation returns a preserved valid Rep profile to the editor", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const repBefore = firestore.read(AGENCY_SETUP_COLLECTIONS.reps, "rep-one").data();
  const saved = await service.save(agencySetupActor, {
    accessSetting: "INACTIVE", approvedGoogleEmail: "person@example.com",
    displayName: "Person One", role: "REP", setupVersion: 4, userId: "user-one",
  });
  assert.equal(saved.state, "INACTIVE");
  assert.equal(saved.repProfile?.id, "rep-one");
  assert.equal(saved.repProfile?.hireDate, "2026-07-01");
  assert.deepEqual(firestore.read(AGENCY_SETUP_COLLECTIONS.reps, "rep-one").data(), repBefore);
  const journal = firestore.documents("zpeAgencies/agency-one/competitionInputJournal");
  assert.equal(journal.length, 1);
  assert.equal(journal[0].repId, "rep-one");
  assert.equal(journal[0].actorUserId, agencySetupActor.userId);
  assert.equal((journal[0].value as FakeDocument).eligible, false);
});

test("first sign-in journals one distinct activation version and repeat login adds no contribution", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const identity = { emailVerified: true, providerUid: "first-journal-provider", signInProvider: "google.com",
    verifiedEmail: "person@example.com" };
  assert.equal(await service.bindFirstSignIn(identity), "LINKED");
  const path = "zpeAgencies/agency-one/competitionInputJournal";
  const journal = firestore.documents(path);
  assert.equal(journal.length, 1);
  assert.equal(journal[0].sourceVersion, "4:PROVIDER_LINKED");
  assert.equal(journal[0].actorUserId, "user-one");
  assert.equal((journal[0].value as FakeDocument).eligible, true);
  assert.equal(await service.bindFirstSignIn(identity), "ALREADY_BOUND");
  assert.equal(firestore.documents(path).length, 1);
});

test("access-only exception rejects mixed edits, stale versions and reactivation without Rep profile", async () => {
  const firestore = agencySetupStore();
  preparePointerlessRepDraft(firestore);
  const service = await agencySetupService(firestore);
  const base = {
    accessSetting: "INACTIVE" as const, approvedGoogleEmail: "person@example.com",
    displayName: "Person One", role: "REP" as const, setupVersion: 4, userId: "user-one",
  };
  const before = firestore.snapshot();
  await assert.rejects(
    () => service.save(agencySetupActor, { ...base, displayName: "Silent Edit" }),
    (error: unknown) => (error as { reason?: string }).reason === "VALIDATION_FAILED",
  );
  await assert.rejects(
    () => service.save(agencySetupActor, { ...base, setupVersion: 3 }),
    (error: unknown) => (error as { reason?: string }).reason === "VERSION_CONFLICT",
  );
  assert.deepEqual(firestore.snapshot(), before);
  await service.save(agencySetupActor, base);
  const afterDeactivation = firestore.snapshot();
  await assert.rejects(
    () => service.save(agencySetupActor, { ...base, accessSetting: "READY_FOR_FIRST_SIGN_IN", setupVersion: 5 }),
    (error: unknown) => (error as { reason?: string }).reason === "VALIDATION_FAILED",
  );
  assert.deepEqual(firestore.snapshot(), afterDeactivation);
});

test("access-only deactivation retains last linked Admin and same-agency protections", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const before = firestore.snapshot();
  await assert.rejects(
    () => service.save(agencySetupActor, {
      accessSetting: "INACTIVE", approvedGoogleEmail: "admin@example.com",
      displayName: "Admin One", role: "ADMIN", repParticipation: false,
      setupVersion: 1, userId: "admin-one",
    }),
    (error: unknown) => (error as { reason?: string }).reason === "LAST_ACTIVE_ADMIN",
  );
  assert.deepEqual(firestore.snapshot(), before);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", { agencyId: "foreign-agency" });
  const foreignBefore = firestore.snapshot();
  await assert.rejects(
    () => service.save(agencySetupActor, {
      accessSetting: "INACTIVE", approvedGoogleEmail: "person@example.com",
      displayName: "Person One", role: "REP", setupVersion: 4, userId: "user-one",
    }),
    (error: unknown) => (error as { reason?: string }).reason === "NOT_FOUND",
  );
  assert.deepEqual(firestore.snapshot(), foreignBefore);
});

test("same Save request replays its confirmed result without another version or audit", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const input = { ...saveRepInput, requestId: "9fe20849-a701-46df-9a2f-08a11a7cbb3c" };
  const saved = await service.save(agencySetupActor, input);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, agencySetupActor.userId).data()?.hasAdministrativeHistory, true);
  const afterSave = firestore.snapshot();
  const retry = await service.save(agencySetupActor, input);
  assert.equal(retry.id, saved.id);
  assert.equal(retry.setupVersion, saved.setupVersion);
  assert.deepEqual(firestore.snapshot(), afterSave);
  const receipt = firestore.documents(AGENCY_SETUP_COLLECTIONS.saveRequests);
  assert.equal(receipt.length, 1);
  assert.equal(receipt[0].userId, "user-one");
  assert.equal("approvedEmail" in receipt[0], false);
  await assert.rejects(
    () => service.save(agencySetupActor, { ...input, displayName: "Changed Intent" }),
    (error: unknown) => (error as { reason?: string }).reason === "SAVE_REQUEST_CONFLICT",
  );
  assert.deepEqual(firestore.snapshot(), afterSave);
  firestore.remove(AGENCY_SETUP_COLLECTIONS.users, "user-one");
  await assert.rejects(
    () => service.save(agencySetupActor, input),
    (error: unknown) => (error as { reason?: string }).reason === "SAVE_ALREADY_REMOVED",
  );
});

test("an earlier Save receipt cannot confirm a later user's edit as its own result", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const firstInput = { ...saveRepInput, requestId: "a709542f-7f5c-4443-9ad9-cd56e84643be" };
  const first = await service.save(agencySetupActor, firstInput);
  assert.equal(first.setupVersion, 5);
  const later = await service.save(agencySetupActor, {
    ...saveRepInput,
    displayName: "Person Updated Later",
    requestId: "a114b0e7-dd6e-4edb-beb7-d7bfb95bfc9a",
    setupVersion: first.setupVersion,
  });
  assert.equal(later.setupVersion, 6);
  const afterLaterSave = firestore.snapshot();
  await assert.rejects(
    () => service.save(agencySetupActor, firstInput),
    (error: unknown) => (error as { reason?: string }).reason === "VERSION_CONFLICT",
  );
  assert.deepEqual(firestore.snapshot(), afterLaterSave);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "user-one").data()?.displayName, "Person Updated Later");
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.saveRequests).length, 2);
});

test("deactivation Save replay tolerates unchanged damaged Rep association", async () => {
  const firestore = agencySetupStore();
  firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, "mapping-one", { agencyId: "foreign-agency" });
  const service = await agencySetupService(firestore);
  const input = {
    accessSetting: "INACTIVE" as const, approvedGoogleEmail: "person@example.com",
    displayName: "Person One", role: "REP" as const, setupVersion: 4,
    userId: "user-one", requestId: "36c6b284-fd09-48b4-a888-7d542c8b9911",
  };
  const saved = await service.save(agencySetupActor, input);
  const afterSave = firestore.snapshot();
  const retry = await service.save(agencySetupActor, input);
  assert.equal(saved.state, "INACTIVE");
  assert.equal(retry.setupVersion, saved.setupVersion);
  assert.deepEqual(firestore.snapshot(), afterSave);
});

test("mutation transaction rechecks deleted-provider cutoff after admission", async () => {
  const firestore = agencySetupStore();
  firestore.put(DELETED_PROVIDER_CUTOFFS, deletedProviderCutoffDocumentId(agencySetupActor.providerUid), {
    cutoffEpochSeconds: 2_000_000_000,
  });
  const service = await agencySetupService(firestore);
  const before = firestore.snapshot();
  await assert.rejects(
    () => service.save(agencySetupActor, saveRepInput),
    (error: unknown) => (error as { reason?: string }).reason === "SESSION_PREDATES_ACCOUNT_RECREATION",
  );
  await assert.rejects(
    () => service.create(agencySetupActor, {
      accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: "new-after-cutoff@example.com",
      displayName: "New User", role: "VIEWER", requestId: "45d936a6-6ead-40aa-9dc5-4608252631dc",
    }),
    (error: unknown) => (error as { reason?: string }).reason === "SESSION_PREDATES_ACCOUNT_RECREATION",
  );
  assert.deepEqual(firestore.snapshot(), before);
  const freshActor = { ...agencySetupActor, authTimeSeconds: 2_000_000_001 };
  const saved = await service.save(freshActor, saveRepInput);
  assert.equal(saved.setupVersion, 5);
});

test("mutation transaction rechecks deleted approved-email cutoff after admission", async () => {
  const firestore = agencySetupStore();
  const cutoffId = deletedEmailCutoffDocumentId("admin@example.com");
  firestore.put(DELETED_EMAIL_CUTOFFS, cutoffId, { cutoffEpochSeconds: 2_000_000_000 });
  const service = await agencySetupService(firestore);
  const before = firestore.snapshot();
  for (const authTimeSeconds of [undefined, 2_000_000_000]) {
    await assert.rejects(
      () => service.save({ ...agencySetupActor, authTimeSeconds }, saveRepInput),
      (error: unknown) => (error as { reason?: string }).reason === "SESSION_PREDATES_ACCOUNT_RECREATION",
    );
  }
  assert.deepEqual(firestore.snapshot(), before);
  const saved = await service.save({ ...agencySetupActor, authTimeSeconds: 2_000_000_001 }, saveRepInput);
  assert.equal(saved.setupVersion, 5);
  firestore.patch(DELETED_EMAIL_CUTOFFS, cutoffId, { cutoffEpochSeconds: "invalid" });
  const afterMalformedCutoff = firestore.snapshot();
  await assert.rejects(
    () => service.create({ ...agencySetupActor, authTimeSeconds: 2_000_000_001 }, {
      accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: "new-after-email-cutoff@example.com",
      displayName: "New User", role: "VIEWER", requestId: "d4b9c7f0-4990-443e-888f-1f04c56b64b3",
    }),
    (error: unknown) => (error as { reason?: string }).reason === "SESSION_PREDATES_ACCOUNT_RECREATION",
  );
  assert.deepEqual(firestore.snapshot(), afterMalformedCutoff);
});

test("new complete Rep with generated opaque IDs survives first sign-in and personal admission", async () => {
  const firestore = agencySetupStore();
  const originalNextId = firestore.nextId.bind(firestore);
  const userId = "U4r8Jq2Hs6Wt9Fn3Ld5A";
  const repId = "Q7m3Xb9Kp2Nc5Vz8Ra1D";
  firestore.nextId = (collection) => collection === AGENCY_SETUP_COLLECTIONS.users ? userId
    : collection === AGENCY_SETUP_COLLECTIONS.reps ? repId : originalNextId(collection);
  const service = await agencySetupService(firestore);
  const email = "opaque-prepared@example.invalid";
  const created = await service.create(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: email,
    displayName: "Opaque Prepared Rep", role: "REP",
    repProfile: { displayName: "Opaque Prepared Rep", hireDate: "2026-07-15" },
    requestId: "834a4df1-e0f6-4a9c-a070-3c5aad586c9f",
  });
  assert.equal(created.id, userId);
  assert.equal(created.state, "AWAITING_FIRST_SIGN_IN");
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, userId).data()?.repId, repId);
  const facts = { emailVerified: true, providerUid: "synthetic-new-provider", signInProvider: "google.com", verifiedEmail: email };
  assert.equal(await service.bindFirstSignIn(facts), "LINKED");
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.reps, repId).data()?.lifecycleStatus, "ACTIVE");
  const store: OperationalIdentityStore = {
    async findUsersByProviderUid(uid) { return firestore.query(AGENCY_SETUP_COLLECTIONS.users, [{ field: "providerUid", operator: "==", value: uid }]).docs.map((doc) => ({ ...doc.data(), id: doc.id }) as OperationalUser); },
    async findMappingsByUserId(id) { return firestore.query(AGENCY_SETUP_COLLECTIONS.mappings, [{ field: "userId", operator: "==", value: id }]).docs.map((doc) => ({ ...doc.data(), id: doc.id }) as OperationalUserRepMapping); },
    async findRepById(id) { const doc = firestore.read(AGENCY_SETUP_COLLECTIONS.reps, id); return doc.exists ? { ...doc.data(), id: doc.id } as OperationalRep : undefined; },
  };
  const { verifyAdmittedServerSession } = await import("../src/server/auth/admitted-session");
  const { readAppWorkspaceSession } = await import("../src/server/auth/app-workspace");
  const auth = {
    async verifySessionCookie(_cookie: string, revoked?: boolean) {
      assert.equal(revoked, true);
      return { uid: facts.providerUid, auth_time: 2_000_000_000, email, email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
    },
  } as FirebaseSessionAuth;
  const workspace = await readAppWorkspaceSession("synthetic-cookie", {
    verifySession: (cookie) => verifyAdmittedServerSession(cookie, {
      auth, store,
      readDeletedProviderCutoff: async () => undefined,
      readDeletedEmailCutoff: async () => undefined,
    }),
    identityStore: () => store, setupService: () => service,
  });
  assert.equal(workspace.ok, true);
  if (!workspace.ok) throw new Error("Prepared fixture workspace did not resolve");
  const personal = resolveAuthenticatedPersonalRepContext({ kind: "authenticated", context: workspace.context });
  assert.equal(personal.kind, "resolved");
  if (personal.kind !== "resolved") throw new Error("Prepared fixture personal context did not resolve");
  assert.equal(personal.context.rep.id, repId);
  assert.equal(personal.context.userId, userId);
  assert.equal(personal.context.agencyId, agencySetupActor.agencyId);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, userId).data()?.repId, repId);
});

test("pointerless non-draft REP remains blocked without writes or success audit", async () => {
  const firestore = agencySetupStore();
  preparePointerlessRepDraft(firestore);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", { draft: false });
  await assertSaveFailureWithoutWrites(firestore, "REP_SETUP_CONFLICT");
});

test("pointerless non-REP draft cannot create an initial REP mapping", async () => {
  const firestore = agencySetupStore();
  preparePointerlessRepDraft(firestore);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", { role: "MANAGER" });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "user-one", { roleId: "MANAGER" });
  await assertSaveFailureWithoutWrites(firestore, "REP_SETUP_CONFLICT");
});

test("partial REP pointer states remain blocked without writes or success audit", async () => {
  for (const pointerPatch of [
    { repId: "orphaned-rep" },
    { mappingId: mappingDocumentId("user-one") },
  ]) {
    const firestore = agencySetupStore();
    preparePointerlessRepDraft(firestore);
    firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "user-one", pointerPatch);
    await assertSaveFailureWithoutWrites(firestore, "REP_SETUP_CONFLICT");
  }
});

test("pointerless draft REP with any existing mapping remains blocked", async () => {
  const firestore = agencySetupStore();
  preparePointerlessRepDraft(firestore);
  firestore.put(AGENCY_SETUP_COLLECTIONS.mappings, "orphaned-mapping", {
    active: false,
    agencyId: "agency-one",
    primary: false,
    repId: "historical-rep",
    status: "INACTIVE",
    userId: "user-one",
  });
  await assertSaveFailureWithoutWrites(firestore, "REP_SETUP_CONFLICT");
});

test("pointerless draft REP rejects an unexpected deterministic mapping document", async () => {
  const firestore = agencySetupStore();
  preparePointerlessRepDraft(firestore);
  firestore.put(AGENCY_SETUP_COLLECTIONS.mappings, mappingDocumentId("user-one"), {
    active: false,
    agencyId: "agency-one",
    primary: true,
    repId: "unexpected-rep",
    status: "INACTIVE",
    userId: "user-one",
  });
  await assertSaveFailureWithoutWrites(firestore, "REP_SETUP_CONFLICT");
});

test("serialized unit transactions cannot commit duplicate initial primary mappings", async () => {
  const firestore = agencySetupStore();
  preparePointerlessRepDraft(firestore);

  const service = await agencySetupService(firestore);
  const results = await Promise.allSettled([
    service.save(agencySetupActor, saveRepInput),
    service.save(agencySetupActor, saveRepInput),
  ]);
  assert.equal(results.filter((result) => result.status === "fulfilled").length, 1);
  const rejected = results.find((result): result is PromiseRejectedResult => result.status === "rejected");
  assert.equal((rejected?.reason as { reason?: unknown })?.reason, "VERSION_CONFLICT");

  const activeMappings = firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings).filter((mapping) =>
    mapping.userId === "user-one" && mapping.active === true && mapping.primary === true && mapping.status === "ACTIVE",
  );
  assert.equal(activeMappings.length, 1);
  assert.equal(activeMappings[0].id, mappingDocumentId("user-one"));
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.reps).length, 1);
  assert.equal(firestore.transactionMutationAttempts.at(-1), 0);
});

const saveAdminRepInput: Omit<AgencySetupSaveInput, "requestId"> = {
  accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: "admin@example.com",
  displayName: "Admin One", role: "ADMIN", repParticipation: true,
  repProfile: { displayName: "Admin Personal Rep", hireDate: "2026-07-01" },
  setupVersion: 1, userId: "admin-one",
};

function productionIdentityStore(firestore: FakeFirestore): OperationalIdentityStore {
  const { createFirestoreOperationalIdentityStore } = testRequire("../src/server/auth/firestore-identity-store") as typeof import("../src/server/auth/firestore-identity-store");
  return createFirestoreOperationalIdentityStore(firestore as unknown as Firestore);
}

test("sole Admin explicitly enables own Rep without changing access role or identity", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const saved = await service.save(agencySetupActor, saveAdminRepInput);
  assert.equal(saved.role, "ADMIN");
  assert.equal(saved.state, "ACTIVE");
  assert.equal(saved.repParticipation, true);
  assert.equal(saved.repProfile?.lifecycleStatus, "ACTIVE");
  assert.deepEqual(await service.resolveActor("admin-provider-uid"), agencySetupActor);
  const own = await resolveOperationalIdentity({ providerUid: "admin-provider-uid", requiredCapabilities: REP_CAPABILITIES, store: productionIdentityStore(firestore) });
  assert.ok(own.ok);
  assert.equal(own.context.role, "ADMIN");
  assert.equal(own.context.scope, "OWN_REP");
  assert.equal(own.context.user.id, "admin-one");
  assert.equal(own.context.rep.id, saved.repProfile?.id);
  assert.equal(own.context.capabilities.includes("VIEW_PRIVATE_PLANNING"), true);
  assert.equal(LOCKED_ROLE_TEMPLATES.ADMIN.permissionScopes.VIEW_OWN_ACTIVITY, "OWN_REP");
  const audit = firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).find((entry) => entry.eventType === "USER_SETUP_UPDATED");
  assert.equal(audit?.priorRepParticipation, false);
  assert.equal(audit?.resultingRepParticipation, true);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()?.providerUid, "admin-provider-uid");
});

test("incomplete Admin enablement and audit failure preserve the confirmed sole Admin atomically", async () => {
  for (const failure of ["incomplete", "audit"] as const) {
    const firestore = agencySetupStore();
    const service = await agencySetupService(firestore);
    const before = firestore.snapshot();
    const original = firestore.collection.bind(firestore);
    if (failure === "audit") firestore.collection = (name: string) => {
      if (name === AGENCY_SETUP_COLLECTIONS.auditEvents) throw new Error("SYNTHETIC_AUDIT_FAILURE");
      return original(name);
    };
    await assert.rejects(() => service.save(agencySetupActor, { ...saveAdminRepInput,
      ...(failure === "incomplete" ? { repProfile: { displayName: "", hireDate: "" } } : {}) }));
    firestore.collection = original;
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(firestore.committedMutations, 0);
    assert.deepEqual(await service.resolveActor("admin-provider-uid"), agencySetupActor);
  }
});

test("Admin disable and re-enable preserve Rep ID, mapping lineage, lifecycle and history", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const enabled = await service.save(agencySetupActor, saveAdminRepInput);
  const repId = enabled.repProfile!.id;
  const mappingId = firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()?.mappingId as string;
  const repBefore = firestore.read(AGENCY_SETUP_COLLECTIONS.reps, repId).data();
  const disabled = await service.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: enabled.setupVersion, repParticipation: false, repProfile: undefined });
  assert.equal(disabled.role, "ADMIN");
  assert.equal(disabled.state, "ACTIVE");
  assert.equal(disabled.repProfile?.id, repId);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.mappings, mappingId).data()?.active, false);
  assert.deepEqual(firestore.read(AGENCY_SETUP_COLLECTIONS.reps, repId).data(), repBefore);
  assert.equal((await resolveOperationalIdentity({ providerUid: "admin-provider-uid", requiredCapabilities: REP_CAPABILITIES, store: productionIdentityStore(firestore) })).ok, false);
  assert.deepEqual(await service.resolveActor("admin-provider-uid"), agencySetupActor);
  const restored = await service.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: disabled.setupVersion });
  assert.equal(restored.repProfile?.id, repId);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()?.mappingId, mappingId);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.reps).length, 2);
});

test("Admin can revoke optional participation after mapping loss without repairing associations", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const enabled = await service.save(agencySetupActor, saveAdminRepInput);
  const user = firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()!;
  firestore.remove(AGENCY_SETUP_COLLECTIONS.mappings, user.mappingId as string);
  const reps = firestore.documents(AGENCY_SETUP_COLLECTIONS.reps);
  const mappings = firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings);
  const disabled = await service.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: enabled.setupVersion, repParticipation: false, repProfile: undefined });
  assert.equal(disabled.state, "ACTIVE");
  assert.equal(disabled.repParticipation, false);
  assert.deepEqual(firestore.documents(AGENCY_SETUP_COLLECTIONS.reps), reps);
  assert.deepEqual(firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings), mappings);
  assert.deepEqual(await service.resolveActor("admin-provider-uid"), agencySetupActor);
  const before = firestore.snapshot();
  await assert.rejects(() => service.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: disabled.setupVersion }));
  assert.deepEqual(firestore.snapshot(), before);
});

test("unresolved revocation fences later enablement even after all old pointers are lost", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const enabled = await service.save(agencySetupActor, saveAdminRepInput);
  const user = firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()!;
  firestore.remove(AGENCY_SETUP_COLLECTIONS.mappings, user.mappingId as string);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "admin-one", { repId: undefined, mappingId: undefined });
  const reps = firestore.documents(AGENCY_SETUP_COLLECTIONS.reps);
  const mappings = firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings);
  const disabled = await service.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: enabled.setupVersion, repParticipation: false, repProfile: undefined });
  assert.equal(disabled.state, "ACTIVE");
  assert.equal(disabled.repParticipation, false);
  assert.match(disabled.repSetupIssue!, /identity review/);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()?.repParticipationRecoveryRequired, true);
  assert.deepEqual(await service.resolveActor("admin-provider-uid"), agencySetupActor);
  const refreshed = await agencySetupService(firestore);
  const ordinary = await refreshed.save(agencySetupActor, { ...saveAdminRepInput, displayName: "Renamed Admin", setupVersion: disabled.setupVersion, repParticipation: false, repProfile: undefined });
  assert.equal(ordinary.state, "ACTIVE");
  assert.match(ordinary.repSetupIssue!, /identity review/);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()?.repParticipationRecoveryRequired, true);
  const before = firestore.snapshot();
  await assert.rejects(() => refreshed.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: ordinary.setupVersion }), (error: unknown) => (error as { reason: string }).reason === "REP_SETUP_CONFLICT");
  assert.deepEqual(firestore.snapshot(), before);
  assert.deepEqual(firestore.documents(AGENCY_SETUP_COLLECTIONS.reps), reps);
  assert.deepEqual(firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings), mappings);
  // A partial out-of-band flag change cannot bypass the authoritative recovery fence.
  firestore.patch(AGENCY_SETUP_COLLECTIONS.users, "admin-one", { repParticipation: true, repId: user.repId, mappingId: user.mappingId });
  const identity = await resolveOperationalIdentity({ providerUid: "admin-provider-uid", requiredCapabilities: ["VIEW_OWN_ACTIVITY"], store: productionIdentityStore(firestore) });
  assert.equal(identity.ok, false);
  assert.deepEqual(await refreshed.resolveActor("admin-provider-uid"), agencySetupActor);
});

test("optional Admin Rep failures deny personal context while preserving admission and Agency Setup", async () => {
  const { resolveAppAdmission } = testRequire("../src/server/auth/app-admission") as typeof import("../src/server/auth/app-admission");
  const { resolveAppWorkspace } = testRequire("../src/server/auth/app-workspace") as typeof import("../src/server/auth/app-workspace");
  for (const issue of ["INACTIVE", "ARCHIVED", "TEST", "MISSING_MAPPING", "FOREIGN_MAPPING", "DUPLICATE_OWNER", "INCOMPLETE_PROFILE", "MALFORMED_HIRE_DATE"] as const) {
    const firestore = agencySetupStore();
    const service = await agencySetupService(firestore);
    const saved = await service.save(agencySetupActor, saveAdminRepInput);
    const user = firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data()!;
    const repId = saved.repProfile!.id;
    if (["INACTIVE", "ARCHIVED", "TEST"].includes(issue)) firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, repId, { lifecycleStatus: issue });
    if (issue === "MISSING_MAPPING") firestore.remove(AGENCY_SETUP_COLLECTIONS.mappings, user.mappingId as string);
    if (issue === "FOREIGN_MAPPING") firestore.patch(AGENCY_SETUP_COLLECTIONS.mappings, user.mappingId as string, { agencyId: "foreign-agency" });
    if (issue === "DUPLICATE_OWNER") firestore.put(AGENCY_SETUP_COLLECTIONS.mappings, "foreign-owner", { active: true, primary: true, status: "ACTIVE", agencyId: "agency-one", userId: "someone-else", repId });
    if (issue === "INCOMPLETE_PROFILE") firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, repId, { hireDate: "" });
    if (issue === "MALFORMED_HIRE_DATE") firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, repId, { hireDate: "2026-99-99" });
    const store = productionIdentityStore(firestore);
    const admission = await resolveAppAdmission({ identity: { providerUid: "admin-provider-uid", emailVerified: true, signInProvider: "google.com", verifiedEmail: "admin@example.com" }, store });
    assert.ok(admission.ok, issue);
    const workspace = await resolveAppWorkspace(admission, { identityStore: () => store, setupService: () => service });
    assert.equal(workspace.role, "ADMIN");
    assert.equal(workspace.scope, "AGENCY");
    assert.equal(workspace.role === "ADMIN" && workspace.personalRep, undefined, issue);
    const list = await service.list(agencySetupActor);
    const row = list.users.find((candidate) => candidate.id === "admin-one")!;
    assert.equal(row.state, "ACTIVE", issue);
    assert.ok(row.repSetupIssue, issue);
    assert.equal((await resolveOperationalIdentity({ providerUid: "admin-provider-uid", requiredCapabilities: REP_CAPABILITIES, store })).ok, false, issue);
  }
});

test("Admin personal session DTO stays separately scoped and resets repositories on participation changes", async () => {
  const { resolveAppWorkspace } = testRequire("../src/server/auth/app-workspace") as typeof import("../src/server/auth/app-workspace");
  const { isAuthenticatedPayload } = testRequire("../src/auth/session-payload") as typeof import("../src/auth/session-payload");
  const { getActivityRepositorySessionKey } = testRequire("../src/august-mvp-shell/activity/activity-request-lifetime") as typeof import("../src/august-mvp-shell/activity/activity-request-lifetime");
  const { getAdministrativeWorkspaceKey } = testRequire("../src/auth/workspace-scope") as typeof import("../src/auth/workspace-scope");
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  await service.save(agencySetupActor, saveAdminRepInput);
  const store = productionIdentityStore(firestore);
  const user = (await store.findUsersByProviderUid("admin-provider-uid"))[0];
  const context = await resolveAppWorkspace({ ok: true, user, email: "admin@example.com", providerUid: "admin-provider-uid" }, { identityStore: () => store, setupService: () => service });
  assert.equal(context.role, "ADMIN");
  assert.ok(context.role === "ADMIN" && context.personalRep);
  assert.equal(context.capabilities.includes("VIEW_ADMIN_TOOLS"), true);
  assert.equal(context.capabilities.includes("VIEW_REP_ACTIVITY"), true);
  assert.equal(context.capabilities.includes("AMEND_ACTIVITY"), true);
  assert.equal(context.capabilities.includes("MANAGE_PERFORMANCE_POSITIONS"), true);
  assert.equal(context.capabilities.includes("SUBMIT_AGENCY_ALLSTATE_REPORT"), true);
  assert.equal(context.capabilities.includes("VIEW_OWN_ACTIVITY"), false);
  assert.equal(context.personalRep.capabilities.includes("MANAGE_USERS"), false);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { templateVersion: 1 });
  const legacyContext = await resolveAppWorkspace({ ok: true, user, email: "admin@example.com",
    providerUid: "admin-provider-uid" }, { identityStore: () => store, setupService: () => service });
  assert.equal(legacyContext.role, "ADMIN");
  assert.equal(legacyContext.capabilities.includes("VIEW_ADMIN_TOOLS"), true);
  assert.equal(legacyContext.capabilities.includes("VIEW_REP_OFFICIAL_GOALS"), true);
  assert.equal(legacyContext.capabilities.includes("VIEW_AGENCY_GOALS"), true);
  assert.equal(legacyContext.capabilities.includes("VIEW_AGENCY_ITEM_TOTAL"), true);
  assert.equal(legacyContext.capabilities.includes("VIEW_REP_ACTIVITY"), true);
  assert.equal(legacyContext.capabilities.includes("AMEND_ACTIVITY"), true);
  assert.equal(legacyContext.capabilities.includes("MANAGE_PERFORMANCE_POSITIONS"), true);
  assert.equal(legacyContext.capabilities.includes("SUBMIT_AGENCY_ALLSTATE_REPORT"), true);
  assert.equal(legacyContext.capabilities.includes("SUBMIT_AGENCY_VC_REPORT"), true);
  assert.equal(legacyContext.capabilities.includes("MANAGE_AGENCY_GOALS"), true);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { status: "INACTIVE" });
  await assert.rejects(() => resolveAppWorkspace({ ok: true, user, email: "admin@example.com",
    providerUid: "admin-provider-uid" }, { identityStore: () => store, setupService: () => service }));
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { status: "ACTIVE", agencyId: "other-agency" });
  await assert.rejects(() => resolveAppWorkspace({ ok: true, user, email: "admin@example.com",
    providerUid: "admin-provider-uid" }, { identityStore: () => store, setupService: () => service }));
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { agencyId: "agency-one" });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { templateVersion: LOCKED_ROLE_TEMPLATE_VERSION });
  assert.equal(isAuthenticatedPayload({ ok: true, context }), true);
  assert.equal(isAuthenticatedPayload({ ok: true, context: { ...context, personalRep: { ...context.personalRep, scope: "AGENCY" } } }), false);
  const active = { kind: "authenticated" as const, context };
  assert.equal(resolveAuthenticatedPersonalRepContext(active).kind, "resolved");
  const disabled = { kind: "authenticated" as const, context: { ...context, repParticipation: false, personalRep: undefined } };
  assert.equal(resolveAuthenticatedPersonalRepContext(disabled).kind, "protected");
  assert.notEqual(getActivityRepositorySessionKey(active), getActivityRepositorySessionKey(disabled));
  assert.equal(getAdministrativeWorkspaceKey(active.context), getAdministrativeWorkspaceKey(disabled.context), "Same Admin keeps dirty Setup state when optional personal context changes");
  assert.notEqual(getAdministrativeWorkspaceKey(active.context), getAdministrativeWorkspaceKey({ ...disabled.context, user: { ...disabled.context.user, id: "another-admin" } }), "A true account change resets Setup");
});

test("prepared participating Admin first sign-in uses role-bound activation and no second Admin action", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const created = await service.create(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", displayName: "Future Admin",
    approvedGoogleEmail: "future-admin@example.com", role: "ADMIN",
    repParticipation: true, repProfile: saveAdminRepInput.repProfile,
    requestId: "358783f8-1396-4a15-859c-6dad624e9072",
  });
  assert.equal(created.repParticipation, true);
  assert.equal(created.state, "AWAITING_FIRST_SIGN_IN");
  const authorization = firestore.read(AGENCY_SETUP_COLLECTIONS.users, created.id).data()?.activationAuthorization as Record<string, unknown>;
  assert.equal(authorization.role, "ADMIN");
  assert.equal(authorization.repParticipation, true);
  assert.equal(await service.bindFirstSignIn({ providerUid: "future-admin-provider", emailVerified: true, signInProvider: "google.com", verifiedEmail: "future-admin@example.com" }), "LINKED");
  const own = await resolveOperationalIdentity({ providerUid: "future-admin-provider", requiredCapabilities: REP_CAPABILITIES, store: productionIdentityStore(firestore) });
  assert.ok(own.ok);
  assert.equal(own.context.role, "ADMIN");
  assert.equal(own.context.rep.id, created.repProfile?.id);
});

test("participating Manager receives only own Rep identity after exact first sign-in", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const created = await service.create(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: "manager@example.com",
    displayName: "Manager", role: "MANAGER", repParticipation: true,
    hireDate: "2026-07-01", pronouns: "THEY_THEM",
    repProfile: { displayName: "Manager Rep", hireDate: "2026-07-01" },
    requestId: "4839051b-50ba-4ae7-98c1-6cdb4422b456",
  });
  assert.equal(created.role, "MANAGER");
  assert.equal(created.hireDate, "2026-07-01");
  assert.equal(created.pronouns, "THEY_THEM");
  assert.equal(created.repParticipation, true);
  assert.equal(await service.bindFirstSignIn({ providerUid: "manager-provider", emailVerified: true,
    signInProvider: "google.com", verifiedEmail: "manager@example.com" }), "LINKED");
  const own = await resolveOperationalIdentity({ providerUid: "manager-provider", requiredCapabilities: REP_CAPABILITIES,
    store: productionIdentityStore(firestore) });
  assert.ok(own.ok);
  assert.equal(own.context.role, "MANAGER");
  assert.equal(own.context.rep.id, created.repProfile?.id);
  assert.deepEqual(own.context.capabilities, REP_CAPABILITIES);
  assert.equal(roleHasPermissions("MANAGER", ["MANAGE_USERS"]), false);
  assert.equal(roleHasPermissions("MANAGER", ["VIEW_REP_ACTIVITY"]), false);
});

test("person hire dates validate calendar days and non-Rep date changes leave historic Rep data intact", async () => {
  assert.equal(isIsoCalendarDate("2026-02-30"), false);
  assert.equal(isIsoCalendarDate("2024-02-29"), true);
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const created = await service.create(agencySetupActor, {
    accessSetting: "INACTIVE", approvedGoogleEmail: "viewer@example.com",
    displayName: "Viewer", role: "VIEWER", hireDate: "2026-01-15", pronouns: "HE_HIM",
    requestId: "4839051b-50ba-4ae7-98c1-6cdb4422b457",
  });
  assert.equal(created.hireDate, "2026-01-15");
  const saved = await service.save(agencySetupActor, {
    userId: created.id, setupVersion: created.setupVersion, requestId: "4839051b-50ba-4ae7-98c1-6cdb4422b458",
    displayName: "Viewer", approvedGoogleEmail: "viewer@example.com", role: "VIEWER", accessSetting: "INACTIVE",
    hireDate: "", pronouns: null,
  });
  assert.equal(saved.hireDate, undefined);
  assert.equal(saved.pronouns, undefined);
});

test("Admin saved role/participation cannot reuse a stale or REP-only activation authorization", async () => {
  for (const tamper of [{ role: "REP" }, { repParticipation: false }, { setupVersion: 0 }]) {
    const firestore = agencySetupStore();
    const service = await agencySetupService(firestore);
    const created = await service.create(agencySetupActor, {
      accessSetting: "READY_FOR_FIRST_SIGN_IN", displayName: "Future Admin",
      approvedGoogleEmail: "future-admin@example.com", role: "ADMIN",
      repParticipation: true, repProfile: saveAdminRepInput.repProfile,
      requestId: "6098cf7f-a64a-4997-a7e4-94db82d91d88",
    });
    const authorization = firestore.read(AGENCY_SETUP_COLLECTIONS.users, created.id).data()?.activationAuthorization as Record<string, unknown>;
    firestore.patch(AGENCY_SETUP_COLLECTIONS.users, created.id, { activationAuthorization: { ...authorization, ...tamper } });
    const before = firestore.snapshot();
    assert.equal(await service.bindFirstSignIn({ providerUid: "future-admin-provider", emailVerified: true, signInProvider: "google.com", verifiedEmail: "future-admin@example.com" }), "NOT_READY");
    assert.deepEqual(firestore.snapshot(), before);
  }
});

test("prepared Admin with incomplete personal profile cannot partially bind or activate on sign-in", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const created = await service.create(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", displayName: "Future Admin",
    approvedGoogleEmail: "future-admin@example.com", role: "ADMIN",
    repParticipation: true, repProfile: saveAdminRepInput.repProfile,
    requestId: "fba62817-fc84-4eb7-afd3-9ee9fd8119e9",
  });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, created.repProfile!.id, { hireDate: "" });
  const before = firestore.snapshot();
  assert.equal(await service.bindFirstSignIn({ providerUid: "future-admin-provider", emailVerified: true, signInProvider: "google.com", verifiedEmail: "future-admin@example.com" }), "NOT_READY");
  assert.deepEqual(firestore.snapshot(), before);
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.reps, created.repProfile!.id).data()?.lifecycleStatus, "PENDING");
});

test("first sign-in cannot activate a legacy impossible Rep hire date", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const created = await service.create(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", displayName: "Future Manager",
    approvedGoogleEmail: "future-manager@example.com", role: "MANAGER",
    repParticipation: true, repProfile: saveAdminRepInput.repProfile,
    requestId: "fba62817-fc84-4eb7-afd3-9ee9fd8119e8",
  });
  firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, created.repProfile!.id, { hireDate: "2026-99-99" });
  const before = firestore.snapshot();
  assert.equal(await service.bindFirstSignIn({ providerUid: "future-manager-provider", emailVerified: true,
    signInProvider: "google.com", verifiedEmail: "future-manager@example.com" }), "NOT_READY");
  assert.deepEqual(firestore.snapshot(), before);
});

test("Admin own participation does not weaken last-Admin, stale-save, test or email restrictions", async () => {
  for (const change of [{ role: "REP" as const }, { accessSetting: "INACTIVE" as const }, { setupVersion: 0 }, { approvedGoogleEmail: "other@example.com" }]) {
    const firestore = agencySetupStore();
    const service = await agencySetupService(firestore);
    const enabled = await service.save(agencySetupActor, saveAdminRepInput);
    const before = firestore.snapshot();
    await assert.rejects(() => service.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: enabled.setupVersion, ...change }));
    assert.deepEqual(firestore.snapshot(), before);
  }
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const enabled = await service.save(agencySetupActor, saveAdminRepInput);
  firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, enabled.repProfile!.id, { lifecycleStatus: "TEST" });
  const before = firestore.snapshot();
  await assert.rejects(() => service.save(agencySetupActor, { ...saveAdminRepInput, setupVersion: enabled.setupVersion }));
  assert.deepEqual(firestore.snapshot(), before);
});

test("explicit REP to participating Admin and back preserves the same production identity", async () => {
  const firestore = agencySetupStore();
  prepareLinkedPendingRep(firestore);
  const service = await agencySetupService(firestore);
  const admin = await service.save(agencySetupActor, { ...saveRepInput, role: "ADMIN", repParticipation: true });
  assert.equal(admin.role, "ADMIN");
  assert.equal(admin.repProfile?.id, "rep-one");
  assert.equal(admin.state, "ACTIVE");
  const rep = await service.save(agencySetupActor, { ...saveRepInput, setupVersion: admin.setupVersion });
  assert.equal(rep.role, "REP");
  assert.equal(rep.repProfile?.id, "rep-one");
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.reps).length, 1);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings).length, 1);
});

test("simultaneous Admin enables cannot create duplicate Rep identities or mappings", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const results = await Promise.allSettled([service.save(agencySetupActor, saveAdminRepInput), service.save(agencySetupActor, saveAdminRepInput)]);
  assert.equal(results.filter((item) => item.status === "fulfilled").length, 1);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.reps).length, 2);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings).filter((mapping) => mapping.userId === "admin-one").length, 1);
});

test("Setup client roundtrip saves an Admin participation/profile without sending authority identifiers", async (t) => {
  const { saveAgencyUser } = await import("../src/agency-setup/api-client");
  const { toEditableUser } = await import("../src/agency-setup/types");
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const current = (await service.list(agencySetupActor)).users.find((user) => user.id === "admin-one")!;
  const editor = { ...toEditableUser(current), repParticipation: true, repDisplayName: "Admin Personal Rep", hireDate: "2026-07-01" };
  t.mock.method(globalThis, "fetch", async (url: string | URL | Request, options?: RequestInit) => {
    assert.equal(url, "/api/agency-setup");
    assert.equal(options?.method, "PATCH");
    const body = JSON.parse(String(options?.body));
    assert.equal(body.role, "ADMIN");
    assert.equal(body.repParticipation, true);
    assert.deepEqual(body.repProfile, { displayName: editor.repDisplayName, hireDate: editor.hireDate });
    for (const name of ["repId", "mappingId", "agencyId", "capabilities", "personalRep"]) assert.equal(name in body, false);
    return Response.json({ ok: true, user: await service.save(agencySetupActor, body) });
  });
  const confirmed = await saveAgencyUser(editor);
  assert.equal(confirmed.role, "ADMIN");
  assert.equal(confirmed.repParticipation, true);
  assert.equal(confirmed.state, "ACTIVE");
  assert.deepEqual(toEditableUser(confirmed), { ...editor, setupVersion: confirmed.setupVersion });
});

test("Setup PATCH rejects malformed participation and asserted scope before accessing authentication", async () => {
  const { PATCH } = testRequire("../src/app/api/agency-setup/route") as typeof import("../src/app/api/agency-setup/route");
  const { NextRequest } = testRequire("next/server") as typeof import("next/server");
  const { ZPE_CLOUD_RUN_ORIGIN } = testRequire("../src/server/security/mutation-origin") as typeof import("../src/server/security/mutation-origin");
  for (const patch of [{ repParticipation: "true" }, { role: "VIEWER", repParticipation: true }, { repId: "another-rep" }, { agencyId: "another-agency" }, { role: ["ADMIN", "REP"] }]) {
    const response = await PATCH(new NextRequest("https://fixture.invalid/api/agency-setup", { method: "PATCH", headers: { origin: ZPE_CLOUD_RUN_ORIGIN, "content-type": "application/json" }, body: JSON.stringify({ ...saveAdminRepInput, ...patch }) }));
    assert.equal(response.status, 400);
  }
});

test("Setup PATCH upgrade requires exact confirmation and excludes asserted authority", async () => {
  const { PATCH } = testRequire("../src/app/api/agency-setup/route") as typeof import("../src/app/api/agency-setup/route");
  const { NextRequest } = testRequire("next/server") as typeof import("next/server");
  const { ZPE_CLOUD_RUN_ORIGIN } = testRequire("../src/server/security/mutation-origin") as typeof import("../src/server/security/mutation-origin");
  const valid = { operation: "UPGRADE_ADMIN_TEMPLATE", userId: "legacy-admin",
    setupVersion: 3, templateVersion: 1, requestId: randomUUID(),
    confirmation: ADMIN_TEMPLATE_UPGRADE_CONFIRMATION };
  for (const patch of [{ confirmation: "yes" }, { agencyId: "agency-two" },
    { grantedPermissions: ["ASSIGN_ROLE_TO_USER"] }, { templateVersion: 3 },
    { setupVersion: "3" }, { userId: "agency-two/legacy-admin" }]) {
    const response = await PATCH(new NextRequest("https://fixture.invalid/api/agency-setup", {
      method: "PATCH", headers: { origin: ZPE_CLOUD_RUN_ORIGIN, "content-type": "application/json" },
      body: JSON.stringify({ ...valid, ...patch }),
    }));
    assert.equal(response.status, 400);
    assert.equal((await response.json()).reason, "INVALID_TEMPLATE_UPGRADE_REQUEST");
  }
});

test("B091 PATCH rejects invalid composite intent and asserted Rep identity before authentication", async () => {
  const { PATCH } = testRequire("../src/app/api/agency-setup/route") as typeof import("../src/app/api/agency-setup/route");
  const { NextRequest } = testRequire("next/server") as typeof import("next/server");
  const { ZPE_CLOUD_RUN_ORIGIN } = testRequire("../src/server/security/mutation-origin") as typeof import("../src/server/security/mutation-origin");
  for (const patch of [{ saveMode: "UNKNOWN" }, { saveMode: undefined },
    { personGoals: { ...popupInput().personGoals, repId: "other-rep" } },
    { personGoals: { ...popupInput().personGoals, monthly: { effectiveMonth: "2026-11", monthlyItems: -1 } } },
    { personGoals: { ...popupInput().personGoals, position: { positionId: "bad/path" } } },
    { personGoals: { ...popupInput().personGoals, expectedAssignmentVersion: "0" } },
    { personGoals: { ...popupInput().personGoals, position: undefined, monthly: undefined } }]) {
    const response = await PATCH(new NextRequest("https://fixture.invalid/api/agency-setup", { method: "PATCH",
      headers: { origin: ZPE_CLOUD_RUN_ORIGIN, "content-type": "application/json" }, body: JSON.stringify({ ...popupInput(), ...patch }) }));
    assert.equal(response.status, 400);
    assert.equal((await response.json()).reason, "INVALID_SAVE_REQUEST");
  }
});

test("Agency performance writes are audited atomically, versioned, and limited to admitted Admins", async () => {
  const { readAgencyReportingPerformance, writeAgencyPerformance } = await import("../src/server/agency-setup/performance-service");
  const firestore = agencySetupStore();
  const db = firestore as unknown as Firestore;
  const now = new Date("2026-10-23T12:00:00Z");
  const target = { action: "TARGETS" as const, expectedVersion: 0,
    effectiveMonth: "2026-11", allstateItems: 400, vcItems: 30 };
  await assert.rejects(() => writeAgencyPerformance({
    agencyId: "agency-one", userId: "user-one", providerUid: "rep-provider-uid",
  }, target, db, now));
  assert.equal(firestore.documents("zpeAgencies/agency-one/performanceTargets").length, 0);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 0);

  await writeAgencyPerformance(agencySetupActor, target, db, now);
  assert.equal(firestore.documents("zpeAgencies/agency-one/performanceTargets")[0].version, 1);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 1);
  const beforeConflict = firestore.snapshot();
  await assert.rejects(() => writeAgencyPerformance(agencySetupActor, target, db, now),
    (error: unknown) => (error as { reason?: string }).reason === "CONFLICT");
  assert.deepEqual(firestore.snapshot(), beforeConflict);

  await writeAgencyPerformance(agencySetupActor, {
    action: "ASSIGN_POSITION", repId: "rep-one", positionId: "executive-service-manager",
    expectedVersion: 0, effectiveMonth: "2026-11",
  }, db, now);
  await writeAgencyPerformance(agencySetupActor, {
    action: "REP_GOAL", repId: "rep-one", expectedVersion: 0, effectiveMonth: "2026-11",
    monthlyItems: 52, daily: null,
  }, db, now);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 3);

  const submitted = await writeAgencyPerformance(agencySetupActor, {
    action: "REPORT", stream: "ALLSTATE", items: 90, expectedVersion: 0,
  }, db, now);
  assert.equal("coverageDate" in submitted && submitted.coverageDate, "2026-10-22");
  assert.equal(submitted.version, 1);
  await assert.rejects(() => writeAgencyPerformance(agencySetupActor, {
    action: "REPORT", stream: "ALLSTATE", items: 91, expectedVersion: 1,
  }, db, now), (error: unknown) => (error as { reason?: string }).reason === "CORRECTION_REQUIRED");
  const corrected = await writeAgencyPerformance(agencySetupActor, {
    action: "REPORT", stream: "ALLSTATE", items: 91, expectedVersion: 1, reason: "Corrected typo",
  }, db, now);
  assert.equal("correctionCount" in corrected && corrected.correctionCount, 1);
  const audit = firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents);
  assert.equal(audit.length, 5);
  assert.equal(audit.at(-1)?.reason, "Corrected typo");
  assert.equal(audit.at(-1)?.period, "2026-10");
  const reporting = await readAgencyReportingPerformance({ agencyId: "agency-one" }, db, now);
  assert.deepEqual(Object.keys(reporting).sort(), ["actuals", "reports"]);
  assert.equal(reporting.reports.length, 1);
  assert.equal(reporting.reports[0].items, 91);
  const otherAgency = await readAgencyReportingPerformance({ agencyId: "other-agency" }, db, now);
  assert.equal(otherAgency.reports.length, 0);
  assert.equal(otherAgency.actuals.allstate.items, 0);
});

test("legacy Admin manages reports and targets with the existing audit and version rules", async () => {
  const { writeAgencyPerformance } = await import("../src/server/agency-setup/performance-service");
  const firestore = agencySetupStore();
  const db = firestore as unknown as Firestore;
  firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { templateVersion: 1 });
  const now = new Date("2026-10-23T12:00:00Z");
  const allstate = await writeAgencyPerformance(agencySetupActor, {
    action: "REPORT", stream: "ALLSTATE", items: 90, expectedVersion: 0,
  }, db, now);
  const vc = await writeAgencyPerformance(agencySetupActor, {
    action: "REPORT", stream: "VC", items: 18, coverageDate: "2026-10-20", expectedVersion: 0,
  }, db, now);
  assert.equal("coverageDate" in allstate && allstate.coverageDate, "2026-10-22");
  assert.equal("coverageDate" in vc && vc.coverageDate, "2026-10-20");
  await writeAgencyPerformance(agencySetupActor, {
    action: "TARGETS", expectedVersion: 0, effectiveMonth: "2026-11", allstateItems: 400, vcItems: 30,
  }, db, now);
  const beforeDenied = firestore.snapshot();
  await assert.rejects(() => writeAgencyPerformance({
    agencyId: "agency-one", userId: "user-one", providerUid: "rep-provider-uid",
  }, { action: "REPORT", stream: "VC", items: 19, coverageDate: "2026-10-20", expectedVersion: 1,
    reason: "Corrected count" }, db, now));
  await assert.rejects(() => writeAgencyPerformance({ ...agencySetupActor, agencyId: "other-agency" }, {
    action: "REPORT", stream: "VC", items: 19, coverageDate: "2026-10-20", expectedVersion: 1,
    reason: "Corrected count" }, db, now));
  assert.deepEqual(firestore.snapshot(), beforeDenied);
  await assert.rejects(() => writeAgencyPerformance(agencySetupActor, {
    action: "REPORT", stream: "ALLSTATE", items: 91, expectedVersion: 1,
  }, db, now), (error: unknown) => (error as { reason?: string }).reason === "CORRECTION_REQUIRED");
  const corrected = await writeAgencyPerformance(agencySetupActor, {
    action: "REPORT", stream: "ALLSTATE", items: 91, expectedVersion: 1, reason: "Corrected count",
  }, db, now);
  assert.equal("correctionCount" in corrected && corrected.correctionCount, 1);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).length, 4);
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).at(-1)?.reason, "Corrected count");
  assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.roleAssignments)[0].templateVersion, 1);
});


test("compatible sole Admin manages positions, assignments, goals and named holidays without assignment migration", async () => {
  const { writeAgencyPerformance } = await import("../src/server/agency-setup/performance-service");
  for (const templateVersion of [1, 2]) {
    const firestore = agencySetupStore();
    firestore.patch(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one", { templateVersion });
    firestore.patch(AGENCY_SETUP_COLLECTIONS.reps, "rep-one", { lifecycleStatus: "ACTIVE" });
    const assignmentBefore = firestore.read(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one").data();
    const userBefore = firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data();
    const db = firestore as unknown as Firestore;
    const now = new Date("2026-10-23T12:00:00Z");
    const daily = { calls: 120, policyQuotes: 5, soldPolicies: 2, talkMinutes: 180 };
    await writeAgencyPerformance(agencySetupActor, { action: "POSITION_UPDATE",
      positionId: "executive-service-manager", expectedVersion: 0, name: "Executive Service Manager",
      effectiveMonth: "2026-11", monthlyItems: 45, daily }, db, now);
    await writeAgencyPerformance(agencySetupActor, { action: "ASSIGN_POSITION", repId: "rep-one",
      positionId: "executive-service-manager", expectedVersion: 0, effectiveMonth: "2026-11" }, db, now);
    await writeAgencyPerformance(agencySetupActor, { action: "REP_GOAL", repId: "rep-one",
      expectedVersion: 0, effectiveMonth: "2026-11", monthlyItems: 50, daily }, db, now);
    await writeAgencyPerformance(agencySetupActor, { action: "HOLIDAY_SAVE", date: "2026-12-25",
      name: "Christmas", expectedVersion: 0 }, db, now);
    assert.deepEqual(firestore.read(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one").data(), assignmentBefore);
    assert.deepEqual(firestore.read(AGENCY_SETUP_COLLECTIONS.users, "admin-one").data(), userBefore);
    assert.equal(firestore.documents(AGENCY_SETUP_COLLECTIONS.templateUpgradeRequests).length, 0);
    const audit = firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents);
    assert.equal(audit.length, 4);
    assert.ok(audit.every((entry) => entry.eventType === "AGENCY_PERFORMANCE_CHANGE"));
    const beforeStale = firestore.snapshot();
    await assert.rejects(() => writeAgencyPerformance(agencySetupActor, { action: "REP_GOAL",
      repId: "rep-one", expectedVersion: 0, effectiveMonth: "2026-11", monthlyItems: 60, daily }, db, now));
    assert.deepEqual(firestore.snapshot(), beforeStale);
    firestore.put(AGENCY_SETUP_COLLECTIONS.reps, "other-agency-rep", {
      agencyId: "agency-two", operationalStatus: "OPERATIONAL", lifecycleStatus: "ACTIVE" });
    const beforeCrossAgency = firestore.snapshot();
    await assert.rejects(() => writeAgencyPerformance(agencySetupActor, { action: "REP_GOAL",
      repId: "other-agency-rep", expectedVersion: 0, effectiveMonth: "2026-11", monthlyItems: 60, daily }, db, now));
    assert.deepEqual(firestore.snapshot(), beforeCrossAgency);
  }
});

test("launch month retires agency targets and reports at the server write boundary", async () => {
  const { writeAgencyPerformance } = await import("../src/server/agency-setup/performance-service");
  const previous = process.env.ZPE_GOALS_V2_LAUNCH_MONTH;
  process.env.ZPE_GOALS_V2_LAUNCH_MONTH = "2026-11";
  try {
    const firestore = agencySetupStore();
    const db = firestore as unknown as Firestore;
    const before = firestore.snapshot();
    const now = new Date("2026-11-05T12:00:00Z");
    await assert.rejects(() => writeAgencyPerformance(agencySetupActor, {
      action: "TARGETS", expectedVersion: 0, effectiveMonth: "2026-11", allstateItems: 400, vcItems: 30,
    }, db, now), (error: unknown) => (error as { reason?: string }).reason === "FORBIDDEN");
    await assert.rejects(() => writeAgencyPerformance(agencySetupActor, {
      action: "REPORT", stream: "ALLSTATE", items: 90, expectedVersion: 0,
    }, db, now), (error: unknown) => (error as { reason?: string }).reason === "FORBIDDEN");
    assert.deepEqual(firestore.snapshot(), before);
    assert.equal(firestore.attemptedMutations, 0);
  } finally {
    if (previous === undefined) delete process.env.ZPE_GOALS_V2_LAUNCH_MONTH;
    else process.env.ZPE_GOALS_V2_LAUNCH_MONTH = previous;
  }
});
