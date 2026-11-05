import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import { after, before, beforeEach, test } from "node:test";
import { Firestore, Timestamp, type Transaction } from "firebase-admin/firestore";
import { createInitialActivityFormValues, validateActivityEntryForm } from "../src/august-mvp-shell/activity/validation";
import {
  AGENCY_SETUP_COLLECTIONS,
  LOCKED_ROLE_TEMPLATE_VERSION,
  mappingDocumentId,
  providerBindingDocumentId,
  reservationDocumentId,
} from "../src/server/agency-setup/domain";
import type { AgencySetupActor } from "../src/server/agency-setup/firestore-service";

// A missing or nonlocal emulator address must fail the test, never fall through
// to Application Default Credentials or a production Firestore endpoint.
const host = process.env.FIRESTORE_EMULATOR_HOST;
const projectId = "demo-zpe-agency-setup";
if (!host || !/^127\.0\.0\.1:\d{2,5}$/.test(host) ||
  Number(host.split(":")[1]) > 65_535 ||
  (process.env.GCLOUD_PROJECT && process.env.GCLOUD_PROJECT !== projectId)) {
  throw new Error("This test requires a loopback Firestore emulator and the demo project only.");
}
process.env.GCLOUD_PROJECT = projectId;
process.env.GOOGLE_CLOUD_PROJECT = projectId;
delete process.env.GOOGLE_APPLICATION_CREDENTIALS;
process.env.ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256 = "a".repeat(64);
process.env.ZPE_AGENCY_SETUP_DELETION_PROJECT_ID = projectId;
process.env.ZPE_AGENCY_SETUP_DELETION_DATABASE_ID = "(default)";

const firestore = new Firestore({ projectId, host, ssl: false });
const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const deletionModule = import("../src/server/agency-setup/deletion-service");
const setupModule = import("../src/server/agency-setup/firestore-service");
const performanceModule = import("../src/server/agency-setup/performance-service");
const activityModule = import("../src/server/activity/activity-truth-write");

const actor: AgencySetupActor = {
  agencyId: "agency-one", userId: "admin-one", providerUid: "admin-provider",
  authTimeSeconds: 2_000_000_000,
};
const cookie = "synthetic-emulator-session-cookie";
const fixedNow = () => 2_000_000_000_000;
const at = (collection: string, id: string) => `${collection}/${id}`;
const targetEmail = "person@example.com";
const repId = "rep-one";
const mappingId = mappingDocumentId("user-one");
const targetPath = at(AGENCY_SETUP_COLLECTIONS.users, "user-one");
const coveragePath = "zpeAgencySetupDeletionProofCoverage/current";
const syntheticCoverage = {
  status: "VERIFIED", schemaVersion: 1, writerGeneration: "B084_TARGET_SCOPED_V1",
  projectId, databaseId: "(default)", rootManifestDigest: "b".repeat(64),
  descendantManifestDigest: "c".repeat(64), indexManifestDigest: "d".repeat(64),
  queryManifestVersion: 1, reportDigest: "a".repeat(64),
};
before(async () => {
  Object.assign(syntheticCoverage, (await deletionModule).AGENCY_SETUP_DELETION_PROOF_MANIFEST);
});
const rowPath = `zpeFirstActivityTruthSliceReps/${repId}/activityRows/2026-10-13`;
type RecordData = Record<string, unknown>;
type SeedRecord = readonly [string, RecordData];

async function clearSyntheticProject() {
  const response = await fetch(
    `http://${host}/emulator/v1/projects/${projectId}/databases/(default)/documents`,
    { method: "DELETE" },
  );
  assert.equal(response.ok, true, `Local emulator reset failed: ${response.status}`);
}

beforeEach(clearSyntheticProject);
after(async () => firestore.terminate());

async function put(records: readonly SeedRecord[]) {
  for (let index = 0; index < records.length; index += 400) {
    const batch = firestore.batch();
    for (const [path, data] of records.slice(index, index + 400)) {
      batch.set(firestore.doc(path), data);
    }
    await batch.commit();
  }
}

async function seed(linked = true) {
  await put([
    [coveragePath, syntheticCoverage],
    [at(AGENCY_SETUP_COLLECTIONS.users, "admin-one"), {
      agencyId: "agency-one", approvedEmail: "admin@example.com", displayName: "Admin One",
      accessSetting: "READY_FOR_FIRST_SIGN_IN", status: "ACTIVE", draft: false,
      operationalStatus: "OPERATIONAL", role: "ADMIN", setupVersion: 1,
      providerUid: "admin-provider", verifiedEmail: "admin@example.com", emailVerified: true,
    }],
    [targetPath, {
      agencyId: "agency-one", approvedEmail: targetEmail, displayName: "Person One",
      accessSetting: "READY_FOR_FIRST_SIGN_IN", status: "ACTIVE", draft: false,
      operationalStatus: "OPERATIONAL", role: "REP", setupVersion: 4,
      mappingId, repId,
      ...(linked ? { providerUid: "person-provider", verifiedEmail: targetEmail,
        emailVerified: true } : {}),
    }],
    [at(AGENCY_SETUP_COLLECTIONS.roleAssignments, "admin-one"), {
      agencyId: "agency-one", userId: "admin-one", roleId: "ADMIN",
      status: "ACTIVE", templateVersion: LOCKED_ROLE_TEMPLATE_VERSION,
    }],
    [at(AGENCY_SETUP_COLLECTIONS.roleAssignments, "user-one"), {
      agencyId: "agency-one", userId: "user-one", roleId: "REP",
      status: "ACTIVE", templateVersion: LOCKED_ROLE_TEMPLATE_VERSION,
    }],
    [at(AGENCY_SETUP_COLLECTIONS.emailReservations, reservationDocumentId("admin@example.com")), {
      agencyId: "agency-one", userId: "admin-one", canonicalEmail: "admin@example.com",
      status: "RESERVED",
    }],
    [at(AGENCY_SETUP_COLLECTIONS.emailReservations, reservationDocumentId(targetEmail)), {
      agencyId: "agency-one", userId: "user-one", canonicalEmail: targetEmail,
      status: "RESERVED",
    }],
    [at(AGENCY_SETUP_COLLECTIONS.providerBindings, providerBindingDocumentId("admin-provider")), {
      agencyId: "agency-one", userId: "admin-one", canonicalEmail: "admin@example.com",
      providerUid: "admin-provider",
    }],
    ...(linked ? [[at(AGENCY_SETUP_COLLECTIONS.providerBindings, providerBindingDocumentId("person-provider")), {
      agencyId: "agency-one", userId: "user-one", canonicalEmail: targetEmail,
      providerUid: "person-provider",
    }] as SeedRecord] : []),
    [at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId), {
      agencyId: "agency-one", userId: "user-one", repId,
      active: true, primary: true, status: "ACTIVE",
    }],
    [at(AGENCY_SETUP_COLLECTIONS.reps, repId), {
      agencyId: "agency-one", displayName: "Person One", hireDate: "2026-07-01",
      lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL",
    }],
    [at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-setup"), {
      actorUserId: "admin-one", actorType: "ADMIN", agencyId: "agency-one",
      eventId: "target-setup", occurredAt: Timestamp.fromMillis(1_700_000_000_000),
      targetUserId: "user-one", targetRepId: repId,
      eventType: "USER_SETUP_CREATED", outcome: "SUCCESS", setupVersion: 1,
      resultingApprovedEmail: targetEmail,
    }],
    ...([2, 3, 4].map((setupVersion) => [at(AGENCY_SETUP_COLLECTIONS.auditEvents,
      `target-update-${setupVersion}`), {
      actorUserId: "admin-one", actorType: "ADMIN", agencyId: "agency-one",
      eventId: `target-update-${setupVersion}`,
      occurredAt: Timestamp.fromMillis(1_700_000_000_000 + setupVersion),
      targetUserId: "user-one", targetRepId: repId,
      eventType: "USER_SETUP_UPDATED", outcome: "SUCCESS", setupVersion,
      resultingApprovedEmail: targetEmail,
    }] as SeedRecord)),
  ]);
}

async function deletion(store: Firestore = firestore) {
  return new (await deletionModule).FirestoreAgencySetupDeletionService(store, fixedNow);
}

async function setup(store: Firestore = firestore) {
  return (await setupModule).createFirestoreAgencySetupService(store);
}

const goalClock = () => new Date("2026-11-15T18:00:00Z");
function popupSaveInput() {
  return { accessSetting: "READY_FOR_FIRST_SIGN_IN" as const, approvedGoogleEmail: targetEmail,
    displayName: "Person One", repProfile: { displayName: "Person One", hireDate: "2026-07-01" },
    role: "REP" as const, requestId: "11111111-1111-4111-8111-111111111111", setupVersion: 4, userId: "user-one",
    saveMode: "PERSON_DIALOG" as const, personGoals: { agencyMonth: "2026-11", expectedAssignmentVersion: 0, expectedGoalVersion: 0,
      expectedPositionsVersion: "executive-account-manager:0|executive-service-manager:0",
      position: { positionId: "executive-account-manager" }, monthly: { effectiveMonth: "2026-11", monthlyItems: 60 } } };
}
async function writePopupGoals(store: Firestore = firestore) {
  return (await setupModule).createFirestoreAgencySetupService(store, goalClock).save(actor, popupSaveInput());
}
test("B091 real Goals-only commit preserves setup and blocks a prior deletion preview", async () => {
  await seed();
  const service = await deletion();
  const preview = await service.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  const before = (await firestore.doc(targetPath).get()).data();
  const saved = await writePopupGoals();
  assert.equal(saved.setupVersion, 4);
  assert.deepEqual((await firestore.doc(targetPath).get()).data(), before);
  assert.equal(saved.personGoals?.assignment?.history[0].effectiveMonth, "2026-11");
  assert.equal(saved.personGoals?.individual?.history[0].value.monthlyItems, 60);
  assert.deepEqual(await writePopupGoals(), { ...saved, saveSuperseded: false });
  const after = await service.preview(actor, "user-one", cookie);
  assert.equal(after.eligible, false);
  assert.ok(after.blockingReasons.includes("OPERATIONAL_HISTORY"));
  await assert.rejects(() => service.delete(actor, deleteInput(preview), cookie), /DELETE_BLOCKED/);
});
for (const writer of ["popup", "standalone"] as const) {
  test(`B091 real deletion racing ${writer} goal writer cannot leave tombstoned history`, { timeout: 120_000 }, async () => {
    await seed();
    const preview = await (await deletion()).preview(actor, "user-one", cookie);
    assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
    const observed = observeTransactionCall();
    const held = await holdDeleteAfterProof(preview);
    let writing: Promise<unknown> | undefined;
    const write = (store: Firestore) => writer === "popup" ? writePopupGoals(store) : performanceModule.then((module) =>
      module.writeAgencyPerformance(actor, { action: "REP_GOAL", repId, effectiveMonth: "2026-11", monthlyItems: 60, daily: null, expectedVersion: 0 }, store, goalClock()));
    try {
      await waitForGate(held.atCommit, held.result, "Deletion");
      writing = write(observed.store);
      await waitForGate(observed.started, writing, "Goal writer transaction");
    } finally { held.releaseDelete(); }
    assert.ok(writing);
    const [deleted, saved] = await within(Promise.allSettled([held.result, writing]), "Deletion and goal writer completion", 60_000);
    assert.equal(deleted.status === "fulfilled" && saved.status === "fulfilled", false);
    const tombstone = await firestore.collection("zpeAgencySetupDeletedRepIds").doc(repId).get();
    const goal = await firestore.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(actor.agencyId).collection("performanceRepGoals").doc(repId).get();
    assert.equal(tombstone.exists && goal.exists, false);
    if (deleted.status === "fulfilled") {
      await assert.rejects(() => write(firestore));
      assert.equal(goal.exists, false);
    }
  });
}

function deleteInput(preview: { setupVersion: number; previewRef?: string }) {
  assert.ok(preview.previewRef);
  return {
    userId: "user-one", setupVersion: preview.setupVersion, previewRef: preview.previewRef,
    confirmUserId: "user-one", confirmation: "DELETE" as const,
  };
}

async function writeActivity(store: Pick<Firestore, "doc" | "runTransaction"> = firestore) {
  const validation = validateActivityEntryForm({
    ...createInitialActivityFormValues("2026-10-13"), calls: "12", talkTimeMinutes: "15",
  }, new Date("2026-10-13T17:00:00Z"));
  assert.equal(validation.valid, true);
  if (!validation.valid) throw new Error("Synthetic Activity is invalid");
  return (await activityModule).persistActivityTruthWrite({
    store, rowPath,
    tracePath: (traceId) => `${rowPath}/activityTrace/${traceId}`,
    actor: { id: "user-one", displayName: "Person One" },
    ownerRep: { id: repId, displayName: "Person One" },
    identity: {
      kind: "PRODUCTION", agencyId: "agency-one", approvedEmail: targetEmail,
      authTimeSeconds: 2_000_000_000, mappingId, providerUid: "person-provider",
      repId, role: "REP", userId: "user-one",
    },
    parsed: validation.parsed, actionType: "CREATE", timestamp: "2026-10-13T17:00:00Z",
  });
}

async function holdDeleteAfterProof(preview: { setupVersion: number; previewRef?: string }) {
  let reachedCommit!: () => void;
  let releaseDelete!: () => void;
  const atCommit = new Promise<void>((resolve) => { reachedCommit = resolve; });
  const release = new Promise<void>((resolve) => { releaseDelete = resolve; });
  let gateFirstAttempt = true;
  const gated = new Proxy(firestore, {
    get(target, property) {
      if (property === "runTransaction") {
        return <T>(callback: (transaction: Transaction) => Promise<T>) => target.runTransaction(async (transaction) => {
          const result = await callback(transaction);
          if (gateFirstAttempt) {
            gateFirstAttempt = false;
            reachedCommit();
            await release;
          }
          return result;
        });
      }
      const value: unknown = Reflect.get(target, property, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  }) as Firestore;
  const result = (await deletion(gated)).delete(actor, deleteInput(preview), cookie);
  return { atCommit, releaseDelete, result };
}

function observeTransactionCall() {
  let markStarted!: () => void;
  const started = new Promise<void>((resolve) => { markStarted = resolve; });
  const store = new Proxy(firestore, {
    get(target, property) {
      if (property === "runTransaction") {
        return <T>(callback: (transaction: Transaction) => Promise<T>) => target.runTransaction(async (transaction) => {
          markStarted();
          return callback(transaction);
        });
      }
      const value: unknown = Reflect.get(target, property, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  }) as Firestore;
  return { started, store };
}

async function within<T>(pending: Promise<T>, label: string, milliseconds = 20_000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([pending, new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error(`${label} timed out`)), milliseconds);
    })]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function waitForGate(gate: Promise<void>, operation: Promise<unknown>, label: string) {
  return within(Promise.race([gate, operation.then(
    () => { throw new Error(`${label} settled before the gate opened`); },
    (error: unknown) => { throw error; },
  )]), `${label} gate`);
}

test("real SDK deletes an unused user despite more than 5,000 unrelated records", { timeout: 240_000 }, async () => {
  await seed();
  const foreign: SeedRecord[] = [];
  for (let index = 0; index < 1_050; index++) {
    const id = String(index).padStart(4, "0");
    const foreignRep = `foreign-rep-${index % 4}`;
    const row = `zpeFirstActivityTruthSliceReps/${foreignRep}/activityRows/${id}`;
    foreign.push(
      [at("zpeAgencySetupDeletedEmailCutoffs", `foreign-${id}`), { cutoffEpochSeconds: 1 }],
      [at(AGENCY_SETUP_COLLECTIONS.users, `foreign-${id}`), {
        agencyId: `foreign-agency-${index % 4}`, approvedEmail: `foreign-${id}@example.com`,
      }],
      [at(AGENCY_SETUP_COLLECTIONS.auditEvents, `foreign-${id}`), {
        agencyId: `foreign-agency-${index % 4}`, actorUserId: "foreign-admin",
        targetUserId: `foreign-${id}`, eventType: "USER_SETUP_UPDATED", outcome: "SUCCESS",
      }],
      [at(AGENCY_SETUP_COLLECTIONS.mappings, `foreign-${id}`), {
        agencyId: `foreign-agency-${index % 4}`, userId: `foreign-${id}`,
        repId: foreignRep, active: true, primary: true, status: "ACTIVE",
      }],
      [row, { actingUserId: `foreign-${id}`, activityOwnerRepId: foreignRep, rowJson: JSON.stringify({
        actingUser: { userId: `foreign-${id}` }, activityOwnerRep: { repId: foreignRep },
      }) }],
      [`${row}/activityTrace/trace`, { traceJson: JSON.stringify({
        actor: { userId: `foreign-${id}` }, ownerRep: { repId: foreignRep },
      }) }],
    );
  }
  assert.equal(foreign.length, 6_300);
  await put(foreign);
  const service = await deletion();
  const preview = await service.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  assert.equal((await service.delete(actor, deleteInput(preview), cookie)).replayed, false);
  assert.equal((await firestore.doc(targetPath).get()).exists, false);
  assert.equal((await firestore.doc(foreign.at(-2)![0]).get()).exists, true);
});

test("real SDK sees a target Activity reference after 220 unrelated rows", { timeout: 90_000 }, async () => {
  await seed();
  const foreign: SeedRecord[] = [];
  for (let index = 0; index < 220; index++) {
    foreign.push([
      `zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/${String(index).padStart(4, "0")}`,
      { actingUserId: "foreign-user", activityOwnerRepId: "foreign-rep", rowJson: JSON.stringify({
        actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "foreign-rep" },
      }) },
    ]);
  }
  foreign.push(["zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/zz-target", {
    actingUserId: "user-one", activityOwnerRepId: "foreign-rep",
    rowJson: JSON.stringify({
      actingUser: { userId: "user-one" }, activityOwnerRep: { repId: "foreign-rep" },
    }),
  }]);
  await put(foreign);
  const preview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
});

test("real SDK denies uncertified legacy data beneath a missing parent", async () => {
  await seed();
  await firestore.doc(coveragePath).delete();
  await firestore.doc(`${AGENCY_SETUP_COLLECTIONS.mappings}/missing-parent/legacyHistory/row`)
    .set({ userId: "user-one" });
  await assert.rejects(() => (async () => (await deletion()).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
});

test("real SDK discovers a target Rep row with a missing parent and a trace", async () => {
  await seed();
  await firestore.doc("zpeFirstActivityTruthSliceReps/rep-one/activityRows/missing-parent/activityTrace/trace")
    .set({ traceJson: JSON.stringify({ actor: { userId: "other-user" }, ownerRep: { repId } }) });
  const preview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("OPERATIONAL_HISTORY"));
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
});

test("malformed target audit and Activity data fail closed without mutation", async () => {
  await seed();
  await firestore.doc(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-setup"))
    .update({ outcome: "UNKNOWN" });
  const auditPreview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(auditPreview.eligible, false);
  assert.ok(auditPreview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
  await firestore.doc(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-setup"))
    .update({ outcome: "SUCCESS" });
  await firestore.doc(rowPath).set({
    actingUserId: "user-one", activityOwnerRepId: repId, rowJson: "{not-json",
  });
  const activityPreview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(activityPreview.eligible, false);
  assert.ok(activityPreview.blockingReasons.includes("OPERATIONAL_HISTORY"));
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
});

test("a missing prelaunch update audit version blocks real SDK deletion", async () => {
  await seed();
  await firestore.doc(at(AGENCY_SETUP_COLLECTIONS.auditEvents, "target-update-3")).delete();
  const preview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, false);
  assert.ok(preview.blockingReasons.includes("SETUP_DEPENDENCY_CONFLICT"));
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
});

test("a real Activity transaction after preview blocks final deletion", async () => {
  await seed();
  const service = await deletion();
  const preview = await service.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  await writeActivity();
  assert.equal((await firestore.doc(targetPath).get()).data()?.hasOperationalActivity, true);
  await assert.rejects(() => service.delete(actor, deleteInput(preview), cookie),
    (error: unknown) => (error as { reason?: string }).reason === "DELETE_BLOCKED");
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
  assert.equal((await firestore.doc(rowPath).get()).exists, true);
  assert.equal((await firestore.doc("zpeAgencySetupDeletedUserIds/user-one").get()).exists, false);
});

test("a real Save after preview makes the deletion preview stale", async () => {
  await seed();
  const service = await deletion();
  const preview = await service.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  const saved = await (await setup()).save(actor, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: targetEmail,
    displayName: "Person One Updated", repProfile: { displayName: "Person One", hireDate: "2026-07-01" },
    role: "REP", requestId: "11111111-1111-4111-8111-111111111111",
    setupVersion: preview.setupVersion, userId: "user-one",
  });
  assert.equal(saved.setupVersion, preview.setupVersion + 1);
  await assert.rejects(() => service.delete(actor, deleteInput(preview), cookie),
    (error: unknown) => (error as { reason?: string }).reason === "PREVIEW_STALE");
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
  assert.equal((await firestore.doc("zpeAgencySetupDeletedUserIds/user-one").get()).exists, false);
});

test("a real first sign-in after preview invalidates deletion and a deleted identity cannot relink", async () => {
  await seed(false);
  const service = await deletion();
  const preview = await service.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  const identity = {
    authTimeSeconds: 2_000_000_000, emailVerified: true,
    providerUid: "person-provider", signInProvider: "google.com", verifiedEmail: targetEmail,
  };
  assert.equal(await (await setup()).bindFirstSignIn(identity), "LINKED");
  await assert.rejects(() => service.delete(actor, deleteInput(preview), cookie),
    (error: unknown) => (error as { reason?: string }).reason === "PREVIEW_STALE");
  const refreshed = await service.preview(actor, "user-one", cookie);
  assert.equal(refreshed.eligible, true, JSON.stringify(refreshed.blockingReasons));
  assert.equal((await service.delete(actor, deleteInput(refreshed), cookie)).replayed, false);
  assert.equal(await (await setup()).bindFirstSignIn(identity), "SESSION_TOO_OLD");
  assert.equal((await firestore.doc(targetPath).get()).exists, false);
});

test("overlapping real Save and deletion have a serializable outcome", { timeout: 120_000 }, async () => {
  await seed();
  const preview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  const observed = observeTransactionCall();
  const saveService = await setup(observed.store);
  const held = await holdDeleteAfterProof(preview);
  let savePromise: ReturnType<typeof saveService.save> | undefined;
  try {
    await waitForGate(held.atCommit, held.result, "Deletion");
    savePromise = saveService.save(actor, {
      accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: targetEmail,
      displayName: "Person One Concurrent Save",
      repProfile: { displayName: "Person One", hireDate: "2026-07-01" },
      role: "REP", requestId: "22222222-2222-4222-8222-222222222222",
      setupVersion: preview.setupVersion, userId: "user-one",
    });
    await waitForGate(observed.started, savePromise, "Save transaction");
  } finally {
    held.releaseDelete();
  }
  assert.ok(savePromise);
  const [deleteResult, saveResult] = await within(Promise.allSettled([held.result, savePromise]),
    "Deletion and Save completion", 60_000);
  assert.equal(deleteResult.status === "fulfilled" && saveResult.status === "fulfilled", false,
    "Deletion and Save cannot both commit");
  const user = await firestore.doc(targetPath).get();
  const tombstone = await firestore.doc("zpeAgencySetupDeletedUserIds/user-one").get();
  assert.equal(user.exists && tombstone.exists, false, "A live user cannot have a deletion tombstone");
  if (deleteResult.status === "fulfilled") {
    assert.equal(user.exists, false);
    assert.equal(tombstone.exists, true);
  } else if (saveResult.status === "fulfilled") {
    assert.equal(saveResult.value.setupVersion, preview.setupVersion + 1);
    assert.equal(user.exists, true);
    assert.equal(user.data()?.setupVersion, preview.setupVersion + 1);
    assert.equal(tombstone.exists, false);
  } else {
    assert.equal(user.exists, true);
    assert.equal(user.data()?.setupVersion, preview.setupVersion);
    assert.equal(tombstone.exists, false);
  }
});

test("overlapping real first sign-in and deletion have a serializable outcome", { timeout: 120_000 }, async () => {
  await seed(false);
  const preview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  const observed = observeTransactionCall();
  const signInService = await setup(observed.store);
  const held = await holdDeleteAfterProof(preview);
  let signInPromise: ReturnType<typeof signInService.bindFirstSignIn> | undefined;
  try {
    await waitForGate(held.atCommit, held.result, "Deletion");
    signInPromise = signInService.bindFirstSignIn({
      authTimeSeconds: 2_000_000_000, emailVerified: true,
      providerUid: "person-provider", signInProvider: "google.com", verifiedEmail: targetEmail,
    });
    await waitForGate(observed.started, signInPromise, "First sign-in transaction");
  } finally {
    held.releaseDelete();
  }
  assert.ok(signInPromise);
  const [deleteResult, signInResult] = await within(Promise.allSettled([held.result, signInPromise]),
    "Deletion and first sign-in completion", 60_000);
  const linked = signInResult.status === "fulfilled" && signInResult.value === "LINKED";
  assert.equal(deleteResult.status === "fulfilled" && linked, false,
    "Deletion and first sign-in cannot both commit");
  const user = await firestore.doc(targetPath).get();
  const tombstone = await firestore.doc("zpeAgencySetupDeletedUserIds/user-one").get();
  const binding = await firestore.collection(AGENCY_SETUP_COLLECTIONS.providerBindings)
    .doc(providerBindingDocumentId("person-provider")).get();
  assert.equal(binding.exists && tombstone.exists, false, "A provider binding cannot outlive deletion");
  if (deleteResult.status === "fulfilled") {
    assert.equal(user.exists, false);
    assert.equal(tombstone.exists, true);
    assert.equal(binding.exists, false);
  } else if (linked) {
    assert.equal(user.data()?.providerUid, "person-provider");
    assert.equal(tombstone.exists, false);
    assert.equal(binding.exists, true);
  } else {
    assert.equal(user.exists, true);
    assert.equal(user.data()?.providerUid, undefined);
    assert.equal(tombstone.exists, false);
    assert.equal(binding.exists, false);
  }
});

test("a stale real Activity transaction after deletion cannot create history", async () => {
  await seed();
  const service = await deletion();
  const preview = await service.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  await service.delete(actor, deleteInput(preview), cookie);
  await assert.rejects(() => writeActivity(),
    (error: unknown) => (error as { protectedReason?: string }).protectedReason === "UNAUTHORIZED_ACTOR");
  assert.equal((await firestore.doc(targetPath).get()).exists, false);
  assert.equal((await firestore.doc(rowPath).get()).exists, false);
  assert.equal((await firestore.doc(rowPath).collection("activityTrace").listDocuments()).length, 0);
  assert.equal((await firestore.doc("zpeAgencySetupDeletedUserIds/user-one").get()).exists, true);
});

test("overlapping real transactions cannot both delete and write Activity", { timeout: 120_000 }, async () => {
  await seed();
  const preview = await (await deletion()).preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  let reachedCommit!: () => void;
  let releaseDelete!: () => void;
  let activityStarted!: () => void;
  const atCommit = new Promise<void>((resolve) => { reachedCommit = resolve; });
  const release = new Promise<void>((resolve) => { releaseDelete = resolve; });
  const started = new Promise<void>((resolve) => { activityStarted = resolve; });
  let gateFirstAttempt = true;
  const gated = new Proxy(firestore, {
    get(target, property) {
      if (property === "runTransaction") {
        return <T>(callback: (transaction: Transaction) => Promise<T>) => target.runTransaction(async (transaction) => {
          const result = await callback(transaction);
          if (gateFirstAttempt) {
            gateFirstAttempt = false;
            reachedCommit();
            await release;
          }
          return result;
        });
      }
      const value: unknown = Reflect.get(target, property, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  }) as Firestore;
  const activityStore = {
    doc: (path: string) => firestore.doc(path),
    runTransaction: <T>(callback: (transaction: Transaction) => Promise<T>) =>
      firestore.runTransaction(async (transaction) => {
        activityStarted();
        return callback(transaction);
      }),
  } as Pick<Firestore, "doc" | "runTransaction">;
  const deletionPromise = (await deletion(gated)).delete(actor, deleteInput(preview), cookie);
  try {
    await Promise.race([
      atCommit,
      deletionPromise.then(() => { throw new Error("Deletion committed before gate"); }, (error) => { throw error; }),
    ]);
    const activityPromise = writeActivity(activityStore);
    await Promise.race([
      started,
      activityPromise.then(() => { throw new Error("Activity committed before deletion gate opened"); },
        (error) => { throw error; }),
    ]);
    releaseDelete();
    const [deleteResult, activityResult] = await Promise.allSettled([deletionPromise, activityPromise]);
    assert.equal(deleteResult.status === "fulfilled" && activityResult.status === "fulfilled", false,
      "Deletion and Activity cannot both commit");
    const userExists = (await firestore.doc(targetPath).get()).exists;
    const rowExists = (await firestore.doc(rowPath).get()).exists;
    const tombstoneExists = (await firestore.doc("zpeAgencySetupDeletedUserIds/user-one").get()).exists;
    assert.equal(rowExists && tombstoneExists, false, "Both effects cannot be present");
    if (deleteResult.status === "fulfilled") {
      assert.equal(userExists, false);
      assert.equal(rowExists, false);
      assert.equal(tombstoneExists, true);
    } else if (activityResult.status === "fulfilled") {
      assert.equal(userExists, true);
      assert.equal(rowExists, true);
      assert.equal(tombstoneExists, false);
    } else {
      // Contention may abort both transactions without committing either.
      assert.equal(userExists, true);
      assert.equal(rowExists, false);
      assert.equal(tombstoneExists, false);
    }
  } finally {
    releaseDelete();
  }
});

test("target-owned proof fails closed beyond its bounded query budget", { timeout: 120_000 }, async () => {
  await seed();
  const targetReceipts: SeedRecord[] = [];
  for (let index = 0; index <= 300; index++) {
    targetReceipts.push([at(AGENCY_SETUP_COLLECTIONS.saveRequests, `target-${index}`), {
      actorUserId: "admin-one", agencyId: "agency-one", userId: "user-one",
      baseVersion: 3, resultVersion: 4, fingerprint: "redacted-hash",
    }]);
  }
  await put(targetReceipts);
  await assert.rejects(() => (async () => (await deletion()).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
});
