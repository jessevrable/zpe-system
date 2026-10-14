import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { DecodedIdToken } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";
import { FieldValue } from "firebase-admin/firestore";
import {
  AGENCY_SETUP_COLLECTIONS,
  LOCKED_ROLE_TEMPLATES,
  LOCKED_ROLE_TEMPLATE_VERSION,
  activationAuthorizationId,
  activationAuthorizationMatches,
  canonicalizeApprovedEmail,
  deriveAgencySetupState,
  hasConflictingLegacyEmailOwner,
  isEffectiveLinkedAdmin,
  mappingDocumentId,
  providerBindingDocumentId,
  reservationDocumentId,
  roleHasPermissions,
  summarizeAgencySetupUsers,
  toAgencySetupUserDto,
  validateSaveInput,
  type AgencySetupRepProfileRecord,
  type AgencySetupUserRecord,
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
type FakeFilter = { field: string; value: unknown };
type FakeWrite =
  | { kind: "set"; reference: FakeDocumentReference; data: FakeDocument; merge: boolean }
  | { kind: "update"; reference: FakeDocumentReference; data: FakeDocument }
  | { kind: "delete"; reference: FakeDocumentReference };

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}`
  : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();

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

  where(field: string, operator: string, value: unknown) {
    assert.equal(operator, "==");
    return new FakeQuery(this.firestore, this.collectionName, [...this.filters, { field, value }], this.maximum);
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

  get() {
    return Promise.resolve(this.firestore.read(this.collectionName, this.id));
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
    this.writeStarted = true;
    this.firestore.attemptedMutations += 1;
    this.writes.push({ kind: "set", reference, data: { ...data }, merge: options?.merge === true });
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
      .filter(([, document]) => filters.every(({ field, value }) => document[field] === value))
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

async function agencySetupService(firestore: FakeFirestore) {
  const { createFirestoreAgencySetupService } = await import(
    "../src/server/agency-setup/firestore-service"
  );
  return createFirestoreAgencySetupService(firestore as unknown as Firestore);
}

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
  assert.equal(LOCKED_ROLE_TEMPLATES.REP.permissionScopes.VIEW_OWN_ACTIVITY, "OWN_REP");
  assert.equal(roleHasPermissions("ADMIN", ["MANAGE_USERS", "MANAGE_REP_STATUS"]), true);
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

test("newly created pointerless REP draft can complete Rep Profile and Save", async () => {
  const firestore = agencySetupStore();
  const service = await agencySetupService(firestore);
  const approvedEmail = "new-rep@example.com";
  const created = await service.create(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    approvedGoogleEmail: approvedEmail,
    displayName: "New REP Draft",
    role: "REP",
  });
  assert.equal(created.state, "DRAFT");

  const createdUser = firestore.read(AGENCY_SETUP_COLLECTIONS.users, created.id).data()!;
  assert.equal(createdUser.role, "REP");
  assert.equal(createdUser.draft, true);
  assert.equal(createdUser.repId, undefined);
  assert.equal(createdUser.mappingId, undefined);

  const saved = await service.save(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN",
    approvedGoogleEmail: approvedEmail,
    displayName: "New REP Draft",
    repProfile: { displayName: "New REP Draft", hireDate: "2026-07-15" },
    role: "REP",
    setupVersion: created.setupVersion,
    userId: created.id,
  });
  assert.equal(saved.state, "AWAITING_FIRST_SIGN_IN");
  assert.equal(saved.repProfile?.lifecycleStatus, "PENDING");

  const savedUser = firestore.read(AGENCY_SETUP_COLLECTIONS.users, created.id).data()!;
  const expectedVersion = created.setupVersion + 1;
  const expectedMappingId = mappingDocumentId(created.id);
  assert.equal(savedUser.draft, false);
  assert.equal(savedUser.setupVersion, expectedVersion);
  assert.equal(savedUser.mappingId, expectedMappingId);
  assert.equal(typeof savedUser.repId, "string");
  assert.deepEqual(savedUser.activationAuthorization, {
    authorizationId: activationAuthorizationId(created.id, expectedVersion),
    agencyId: "agency-one",
    approvedEmail,
    mappingId: expectedMappingId,
    repId: savedUser.repId,
    role: "REP",
    setupVersion: expectedVersion,
    userId: created.id,
  });

  const mappings = firestore.documents(AGENCY_SETUP_COLLECTIONS.mappings).filter(
    (mapping) => mapping.userId === created.id,
  );
  assert.equal(mappings.length, 1);
  assert.equal(mappings[0].id, expectedMappingId);
  assert.equal(mappings[0].agencyId, "agency-one");
  assert.equal(mappings[0].repId, savedUser.repId);
  assert.equal(mappings[0].active, true);
  assert.equal(mappings[0].primary, true);
  assert.equal(mappings[0].status, "ACTIVE");

  const rep = firestore.read(
    AGENCY_SETUP_COLLECTIONS.reps,
    savedUser.repId as string,
  ).data()!;
  assert.equal(rep.agencyId, "agency-one");
  assert.equal(rep.lifecycleStatus, "PENDING");
  assert.equal(rep.operationalStatus, "OPERATIONAL");
  assert.equal(rep.displayName, "New REP Draft");
  assert.equal(rep.hireDate, "2026-07-15");
  assert.equal(
    firestore.documents(AGENCY_SETUP_COLLECTIONS.auditEvents).filter((event) =>
      event.eventType === "ONBOARDING_ACTIVATION_AUTHORIZATION_ISSUED" &&
      event.outcome === "SUCCESS" &&
      event.targetUserId === created.id &&
      event.setupVersion === expectedVersion,
    ).length,
    1,
  );
});

test("new prepared Rep with generated opaque IDs survives Save, first sign-in and personal admission", async () => {
  const firestore = agencySetupStore();
  const originalNextId = firestore.nextId.bind(firestore);
  const userId = "U4r8Jq2Hs6Wt9Fn3Ld5A";
  const repId = "Q7m3Xb9Kp2Nc5Vz8Ra1D";
  firestore.nextId = (collection) => collection === AGENCY_SETUP_COLLECTIONS.users ? userId
    : collection === AGENCY_SETUP_COLLECTIONS.reps ? repId : originalNextId(collection);
  const service = await agencySetupService(firestore);
  const email = "opaque-prepared@example.invalid";
  const created = await service.create(agencySetupActor, { accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: email, displayName: "Opaque Prepared Rep", role: "REP" });
  assert.equal(created.id, userId);
  const saved = await service.save(agencySetupActor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: email, displayName: "Opaque Prepared Rep",
    role: "REP", setupVersion: created.setupVersion, userId,
    repProfile: { displayName: "Opaque Prepared Rep", hireDate: "2026-07-15" },
  });
  assert.equal(saved.state, "AWAITING_FIRST_SIGN_IN");
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.users, userId).data()?.repId, repId);
  const facts = { emailVerified: true, providerUid: "synthetic-new-provider", signInProvider: "google.com", verifiedEmail: email };
  assert.equal(await service.bindFirstSignIn(facts), "LINKED");
  assert.equal(firestore.read(AGENCY_SETUP_COLLECTIONS.reps, repId).data()?.lifecycleStatus, "ACTIVE");
  const store: OperationalIdentityStore = {
    async findUsersByProviderUid(uid) { return firestore.query(AGENCY_SETUP_COLLECTIONS.users, [{ field: "providerUid", value: uid }]).docs.map((doc) => ({ ...doc.data(), id: doc.id }) as OperationalUser); },
    async findMappingsByUserId(id) { return firestore.query(AGENCY_SETUP_COLLECTIONS.mappings, [{ field: "userId", value: id }]).docs.map((doc) => ({ ...doc.data(), id: doc.id }) as OperationalUserRepMapping); },
    async findRepById(id) { const doc = firestore.read(AGENCY_SETUP_COLLECTIONS.reps, id); return doc.exists ? { ...doc.data(), id: doc.id } as OperationalRep : undefined; },
  };
  const { verifyAdmittedServerSession } = await import("../src/server/auth/admitted-session");
  const { readAppWorkspaceSession } = await import("../src/server/auth/app-workspace");
  const auth = {
    async verifySessionCookie(_cookie: string, revoked?: boolean) {
      assert.equal(revoked, true);
      return { uid: facts.providerUid, email, email_verified: true, firebase: { sign_in_provider: "google.com", identities: {} } } as DecodedIdToken;
    },
  } as FirebaseSessionAuth;
  const workspace = await readAppWorkspaceSession("synthetic-cookie", {
    verifySession: (cookie) => verifyAdmittedServerSession(cookie, { auth, store }),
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
