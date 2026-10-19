import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import { after, beforeEach, test } from "node:test";
import { Firestore, type Transaction } from "firebase-admin/firestore";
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

const firestore = new Firestore({ projectId, host, ssl: false });
const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const deletionModule = import("../src/server/agency-setup/deletion-service");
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

async function seed() {
  await put([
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
      mappingId, repId, providerUid: "person-provider", verifiedEmail: targetEmail,
      emailVerified: true,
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
    [at(AGENCY_SETUP_COLLECTIONS.providerBindings, providerBindingDocumentId("person-provider")), {
      agencyId: "agency-one", userId: "user-one", canonicalEmail: targetEmail,
      providerUid: "person-provider",
    }],
    [at(AGENCY_SETUP_COLLECTIONS.mappings, mappingId), {
      agencyId: "agency-one", userId: "user-one", repId,
      active: true, primary: true, status: "ACTIVE",
    }],
    [at(AGENCY_SETUP_COLLECTIONS.reps, repId), {
      agencyId: "agency-one", displayName: "Person One", hireDate: "2026-07-01",
      lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL",
    }],
  ]);
}

async function deletion(store: Firestore = firestore) {
  return new (await deletionModule).FirestoreAgencySetupDeletionService(store, fixedNow);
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

test("real SDK paginates foreign proof records and preserves them on deletion", { timeout: 120_000 }, async () => {
  await seed();
  const foreign: SeedRecord[] = [];
  for (let index = 0; index < 220; index++) {
    const id = String(index).padStart(4, "0");
    const row = `zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/${id}`;
    foreign.push(
      [at("zpeAgencySetupDeletedEmailCutoffs", `foreign-${id}`), { cutoffEpochSeconds: 1 }],
      [at(AGENCY_SETUP_COLLECTIONS.auditEvents, `foreign-${id}`), {
        agencyId: "foreign-agency", actorUserId: "foreign-admin",
        targetUserId: "foreign-user", eventType: "USER_SETUP_UPDATED", outcome: "SUCCESS",
      }],
      [row, { rowJson: JSON.stringify({
        actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "foreign-rep" },
      }) }],
      [`${row}/activityTrace/trace`, { traceJson: JSON.stringify({
        actor: { userId: "foreign-user" }, ownerRep: { repId: "foreign-rep" },
      }) }],
    );
  }
  await put(foreign);
  const service = await deletion();
  const preview = await service.preview(actor, "user-one", cookie);
  assert.equal(preview.eligible, true, JSON.stringify(preview.blockingReasons));
  assert.equal((await service.delete(actor, deleteInput(preview), cookie)).replayed, false);
  assert.equal((await firestore.doc(targetPath).get()).exists, false);
  assert.equal((await firestore.doc(foreign.at(-2)![0]).get()).exists, true);
});

test("real SDK sees a target Activity reference beyond page 200", { timeout: 90_000 }, async () => {
  await seed();
  const foreign: SeedRecord[] = [];
  for (let index = 0; index < 220; index++) {
    foreign.push([
      `zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/${String(index).padStart(4, "0")}`,
      { rowJson: JSON.stringify({
        actingUser: { userId: "foreign-user" }, activityOwnerRep: { repId: "foreign-rep" },
      }) },
    ]);
  }
  foreign.push(["zpeFirstActivityTruthSliceReps/foreign-rep/activityRows/zz-target", {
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

test("real SDK discovers a missing parent with an unknown descendant", async () => {
  await seed();
  await firestore.doc(`${AGENCY_SETUP_COLLECTIONS.mappings}/missing-parent/legacyHistory/row`)
    .set({ userId: "user-one" });
  await assert.rejects(() => (async () => (await deletion()).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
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

test("the complete hierarchy proof fails closed beyond 5,000 references", { timeout: 120_000 }, async () => {
  await seed();
  const foreign: SeedRecord[] = [];
  for (let index = 0; index <= 5_000; index++) {
    foreign.push([at("zpeAgencySetupDeletedEmailCutoffs", `foreign-${index}`), {
      cutoffEpochSeconds: 1,
    }]);
  }
  await put(foreign);
  await assert.rejects(() => (async () => (await deletion()).preview(actor, "user-one", cookie))(),
    (error: unknown) => (error as { reason?: string }).reason === "PROOF_UNAVAILABLE");
  assert.equal((await firestore.doc(targetPath).get()).exists, true);
});
