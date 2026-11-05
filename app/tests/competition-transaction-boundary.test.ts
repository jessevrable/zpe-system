import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import { FieldValue, Timestamp, type Transaction } from "firebase-admin/firestore";
import type { CompetitionDefinition } from "../src/competition/domain";
import type { CompetitionActor } from "../src/server/competition/service";
import type { ActivityOfficialRow } from "../src/august-mvp-shell/activity/types";
import type { RepId, UserId } from "../src/august-mvp-shell/mvp-setup/types";
import { createInitialActivityFormValues, validateActivityEntryForm } from "../src/august-mvp-shell/activity/validation";
import { providerBindingDocumentId, reservationDocumentId } from "../src/server/agency-setup/domain";
import { exactPointsText } from "../src/competition/format";
import { CompetitionFirestore, type SyntheticDocument } from "./helpers/competition-firestore";

const requireForTest = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? compiledModules + delimiter + process.env.NODE_PATH : compiledModules;
(requireForTest("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const service = import("../src/server/competition/service");
const journal = import("../src/server/competition/journal");
const writer = import("../src/server/activity/activity-truth-write");
const calendar = import("../src/server/working-calendar/service");
const performance = import("../src/server/agency-setup/performance-service");
const setup = import("../src/server/agency-setup/firestore-service");
const goalsDomain = import("../src/server/agency-setup/performance-domain");

const agencyId = "competition-fixture-agency", repId = "competition-fixture-rep", userId = "competition-fixture-user";
const agencyPath = `zpeAgencies/${agencyId}`;
const rowPath = `zpeFirstActivityTruthSliceReps/${repId}/activityRows/2026-10-26`;
const admin: CompetitionActor = { role: "ADMIN", userId: "competition-fixture-admin", agencyId,
  providerUid: "competition-fixture-admin-provider", approvedEmail: "competition-admin@example.com", authTimeSeconds: 1_700_000_000 };
const repActor: CompetitionActor = { role: "REP", userId, agencyId,
  providerUid: "competition-fixture-rep-provider", approvedEmail: "competition-rep@example.com", authTimeSeconds: 1_700_000_000 };

function fixture(options: { trackQueryPhantoms?: boolean } = {}) {
  const seed: Record<string, SyntheticDocument> = { [agencyPath]: { name: "Synthetic competition fixture" } };
  for (const actor of [admin, repActor]) {
    const isRep = actor.role === "REP";
    seed[`zpeOperationalUsers/${actor.userId}`] = { agencyId, providerUid: actor.providerUid,
      approvedEmail: actor.approvedEmail, verifiedEmail: actor.approvedEmail, displayName: isRep ? "Fixture Rep" : "Fixture Admin",
      role: actor.role, status: "ACTIVE", operationalStatus: "OPERATIONAL", draft: false, accessSetting: "READY_FOR_FIRST_SIGN_IN",
      setupVersion: 1, emailVerified: true, repParticipation: false,
      ...(isRep ? { repId, mappingId: "competition-fixture-mapping" } : {}) };
    seed[`zpeAgencySetupRoleAssignments/${actor.userId}`] = { userId: actor.userId, agencyId,
      roleId: actor.role, status: "ACTIVE", templateVersion: isRep ? 2 : 1 };
    seed[`zpeAgencySetupProviderBindings/${providerBindingDocumentId(actor.providerUid)}`] = {
      userId: actor.userId, agencyId, providerUid: actor.providerUid, canonicalEmail: actor.approvedEmail };
    seed[`zpeAgencySetupEmailReservations/${reservationDocumentId(actor.approvedEmail)}`] = {
      userId: actor.userId, agencyId, canonicalEmail: actor.approvedEmail, status: "RESERVED" };
  }
  seed[`zpeOperationalReps/${repId}`] = { agencyId, displayName: "Fixture Rep", hireDate: "2026-01-01",
    lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" };
  seed["zpeOperationalUserRepMappings/competition-fixture-mapping"] = { agencyId, userId, repId, status: "ACTIVE", active: true, primary: true };
  seed[`${agencyPath}/performanceAssignments/${repId}`] = { agencyId, repId, version: 1,
    history: [{ effectiveMonth: "2026-01", value: "executive-service-manager" }] };
  return new CompetitionFirestore(seed, options);
}
function definition(overrides: Partial<CompetitionDefinition> = {}): CompetitionDefinition {
  return { name: "Synthetic workflow", startDate: "2026-10-26", endDate: "2026-10-30", participantRepIds: [repId],
    metrics: [{ id: "calls", kind: "STANDARD", metricId: "CALLS", name: "Calls", definition: "", mode: "UNIT",
      points: "1", multiplier: "1", factor: "1", enabled: true, showOnBoard: true }], pyramidBonusEnabled: false, ...overrides };
}
const customRule = { id: "appointments", kind: "CUSTOM" as const, name: "Appointments", definition: "Appointments set",
  mode: "UNIT" as const, points: "10", multiplier: "1", factor: "1", enabled: true, showOnBoard: true };

test("B091 popup goals feed future competition capture while accepted snapshots and dated history stay fixed", async () => {
  const db = fixture();
  db.put(`${agencyPath}/performanceAssignments/${repId}`, { agencyId, repId, version: 1, history: [
    { effectiveMonth: "2026-01", value: "executive-service-manager" }, { effectiveMonth: "2026-12", value: "executive-service-manager" },
  ] });
  const prior = await saveAndActivate(db, definition(), "prior-goals");
  const priorActivation = structuredClone(db.getDocument(`${agencyPath}/competitions/${prior.id}`)!.activation);
  const saved = await (await setup).createFirestoreAgencySetupService(db.firestore, () => db.time.toDate()).save(admin, {
    accessSetting: "READY_FOR_FIRST_SIGN_IN", approvedGoogleEmail: repActor.approvedEmail, displayName: "Fixture Rep",
    repProfile: { displayName: "Fixture Rep", hireDate: "2026-01-01" }, role: "REP", setupVersion: 1, userId,
    requestId: "22222222-2222-4222-8222-222222222222", saveMode: "PERSON_DIALOG", personGoals: {
      agencyMonth: "2026-10", expectedAssignmentVersion: 1, expectedGoalVersion: 0,
      expectedPositionsVersion: "executive-account-manager:0|executive-service-manager:0",
      position: { positionId: "executive-account-manager" }, monthly: { effectiveMonth: "2026-10", monthlyItems: 60 },
    },
  });
  assert.equal(saved.setupVersion, 1);
  assert.deepEqual(db.getDocument(`${agencyPath}/competitions/${prior.id}`)!.activation, priorActivation);
  const next = await saveAndActivate(db, definition({ startDate: "2026-11-02", endDate: "2026-11-06" }), "future-goals");
  const capture = db.getDocument(`${agencyPath}/competitions/${next.id}`)!.activation as { goals: Array<{ targets: { CALLS: number } }> };
  assert.equal(capture.goals[0].targets.CALLS, 250);
  const { resolveRepGoals } = await goalsDomain;
  const state = saved.personGoals!;
  const resolved = ["2026-09", "2026-10", "2026-11", "2026-12"].map((month) => resolveRepGoals(month, state.positions, state.assignment ?? undefined, state.individual ?? undefined));
  assert.deepEqual(resolved.map((goal) => goal.daily?.calls), [100, 250, 250, 100]);
  assert.deepEqual(resolved.map((goal) => goal.monthlyItems), [40, 60, 60, 60]);
});

test("incomplete persisted custom batches are invalid reads rather than confirmed missing-field zeroes", async () => {
  const actual = await service;
  for (const target of ["row", "journal"] as const) for (const partial of [{}, { appointments: 2 }]) {
    const db = fixture();
    const contest = await saveAndActivate(db, definition({ metrics: [customRule,
      { ...customRule, id: "contacts", name: "Contacts", definition: "Contacts reached" }] }));
    await actual.mutateCompetitionCounts(admin, { action: "SAVE_COUNTS", contestId: contest.id,
      definitionVersion: contest.definitionVersion, commandId: "complete-original-batch", repId,
      dateKey: "2026-10-26", counts: { appointments: 2, contacts: 1 }, expectedVersion: null }, db.firestore, db.time.toDate());
    if (target === "row") {
      const saved = db.documents(`${agencyPath}/competitions/${contest.id}/counts`)[0];
      assert.ok(saved);
      db.put(saved.path, { ...saved.value, counts: partial });
      await assert.rejects(actual.readCompetitionActivity(admin, "2026-10", repId, db.firestore, db.time.toDate()),
        (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error && error.reason === "DATA_INVALID"));
    } else {
      const event = db.documents(`${agencyPath}/competitionInputJournal`).find(row => row.value.kind === "CUSTOM_COUNT");
      assert.ok(event);
      const metadata = await db.doc(event.path).get();
      db.put(event.path, { ...event.value, value: { ...(event.value.value as SyntheticDocument), counts: partial } });
      // Corrupt only the payload, independently of immutable-metadata rejection.
      db.setDocumentMetadata(event.path, { createTime: metadata.createTime, updateTime: metadata.updateTime });
      await assert.rejects(actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate()),
        (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error && error.reason === "DATA_INVALID"));
    }
  }
});
function versionOf(result: { version?: number }): number {
  assert.ok(typeof result.version === "number" && Number.isSafeInteger(result.version));
  return result.version;
}
async function saveAndActivate(db: CompetitionFirestore, config = definition(), id = "fixture-contest") {
  const actual = await service;
  const saved = await actual.mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: id,
    commandId: id + "-draft", expectedVersion: null, definition: config }, db.firestore, db.time.toDate());
  const activated = await actual.mutateCompetition(admin, { action: "ACTIVATE", contestId: id,
    commandId: id + "-activate", expectedVersion: versionOf(saved) }, db.firestore, db.time.toDate());
  return { id, version: versionOf(activated), definitionVersion: versionOf(saved) };
}
type NativeTarget = { repId: string; userId: string; providerUid: string; approvedEmail: string; mappingId: string; displayName: string };
const nativeTarget: NativeTarget = { repId, userId, providerUid: repActor.providerUid, approvedEmail: repActor.approvedEmail,
  mappingId: "competition-fixture-mapping", displayName: "Fixture Rep" };
async function writeStandard(db: CompetitionFirestore, calls: number, timestamp = db.time.toDate().toISOString(),
  dateKey = "2026-10-26", target: NativeTarget = nativeTarget) {
  const path = `zpeFirstActivityTruthSliceReps/${target.repId}/activityRows/${dateKey}`;
  const form = { ...createInitialActivityFormValues(dateKey), date: dateKey,
    calls: String(calls), talkTimeMinutes: "180", policyQuotes: "5", soldPolicies: "2" };
  const validated = validateActivityEntryForm(form, db.time.toDate()); assert.ok(validated.parsed, JSON.stringify(validated.issues));
  const priorData = db.getDocument(path), prior = typeof priorData?.rowJson === "string" ? JSON.parse(priorData.rowJson) as ActivityOfficialRow : undefined;
  return (await writer).persistActivityTruthWrite({ store: db.firestore, rowPath: path,
    tracePath: (id) => path + "/activityTrace/" + id,
    actor: { id: target.userId as UserId, displayName: target.displayName }, ownerRep: { id: target.repId as RepId, displayName: target.displayName },
    identity: { kind: "PRODUCTION", agencyId, userId: target.userId, repId: target.repId, providerUid: target.providerUid,
      approvedEmail: target.approvedEmail, mappingId: target.mappingId, role: "REP", authTimeSeconds: repActor.authTimeSeconds },
    parsed: validated.parsed, actionType: prior ? "UPDATE" : "CREATE", expectedRevision: prior && { updatedAt: prior.updatedAt, editCount: prior.editCount }, timestamp });
}
async function writeCounts(db: CompetitionFirestore, contestId: string, definitionVersion: number, quantity: number,
  expectedVersion: number | null, commandId: string, now = db.time.toDate()) {
  return (await service).mutateCompetitionCounts(admin, { action: "SAVE_COUNTS", contestId, definitionVersion,
    commandId, repId, dateKey: "2026-10-26", counts: { appointments: quantity }, expectedVersion }, db.firestore, now);
}

test("actual activation retries its epoch when a new authoritative row commits during empty baseline capture", async () => {
  // Build a valid native row using the real writer; the injected writer below isolates
  // the journal/epoch boundary without also touching already-read user/Rep documents.
  const producer = fixture(); await writeStandard(producer, 100);
  const native = producer.getDocument(rowPath)!;
  const db = fixture({ trackQueryPhantoms: false });
  const actual = await service;
  await actual.mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: "race", commandId: "race-draft",
    expectedVersion: null, definition: definition() }, db.firestore, db.time.toDate());
  const epochPath = (await journal).competitionEpochPath(agencyId);
  db.onBeforeCommitOnce((tx) => tx.writes.some((write) => write.reference.path === `${agencyPath}/competitions/race/baselines/${repId}`), async () => {
    await db.runTransaction(async (tx) => {
      tx.set(db.doc(rowPath), native);
      (await journal).appendCompetitionJournal(tx as unknown as Transaction, db.firestore, { kind: "ACTIVITY", agencyId, repId,
        dateKey: "2026-10-26", entityKey: rowPath, value: JSON.parse(native.rowJson as string) as SyntheticDocument,
        actorUserId: userId, sourceVersion: 0 });
    });
  });
  await actual.mutateCompetition(admin, { action: "ACTIVATE", contestId: "race", commandId: "race-activate", expectedVersion: 1 }, db.firestore, db.time.toDate());
  const retried = db.attempts.find((attempt) => attempt.conflicted && attempt.writePaths.includes(`${agencyPath}/competitions/race`));
  assert.ok(retried); assert.deepEqual(retried.conflictReadPaths, [epochPath]);
  assert.ok(db.attempts.some((attempt) => attempt.transactionId === retried.transactionId && attempt.attempt === 2 && !attempt.conflicted));
  const snapshot = await actual.readCompetitions(admin, "race", undefined, db.firestore, db.time.toDate());
  assert.equal(snapshot.selected?.board.status, "COMPUTABLE");
  assert.equal(exactPointsText(snapshot.selected!.board.rows[0].total), "100", "Baseline plus journal must not count the new row twice.");
});

test("actual delayed finalization preserves pre-cutoff native/custom/availability/holiday/lifecycle facts", async () => {
  const db = fixture(), actual = await service;
  const config = definition({ pyramidBonusEnabled: true }); config.metrics.push(customRule);
  const contest = await saveAndActivate(db, config);
  db.setTime("2026-10-30T15:00:00Z");
  await writeStandard(db, 100);
  await writeCounts(db, contest.id, contest.definitionVersion, 2, null, "count-before");
  const before = await actual.readCompetitions(admin, contest.id, repId, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(before.selected!.board.rows[0].total), "420");
  assert.equal(exactPointsText(before.selected!.breakdown!.days.find((day) => day.dateKey === "2026-10-26")!.bonus), "300");

  // The live Activity facts remain correctable after lock. They must not erase the
  // earlier effective value when finalization is delayed until the next month.
  db.setTime("2026-10-31T17:00:01Z");
  await writeStandard(db, 900);
  await writeCounts(db, contest.id, contest.definitionVersion, 9, 1, "count-after");
  await (await calendar).writeWorkingCalendarBatch(admin, { action: "SET_AVAILABILITY", commandId: "ooo-after",
    monthKey: "2026-10", repId, entries: [{ dateKey: "2026-10-26", workingHours: 0, expectedVersion: null }] }, db.firestore, db.time.toDate());
  await (await performance).writeAgencyPerformance(admin, { action: "HOLIDAY_SAVE", date: "2026-10-26",
    name: "Post-cutoff holiday correction", expectedVersion: 0 }, db.firestore, db.time.toDate());
  await (await setup).createFirestoreAgencySetupService(db.firestore).save(admin, { requestId: "00000000-0000-4000-8000-000000000001",
    userId, setupVersion: 1, accessSetting: "INACTIVE", approvedGoogleEmail: repActor.approvedEmail,
    displayName: "Fixture Rep", role: "REP" });
  assert.equal((JSON.parse(db.getDocument(rowPath)!.rowJson as string) as ActivityOfficialRow).values.calls, 900);
  assert.equal((db.getDocument(`${agencyPath}/competitions/${contest.id}/counts/${repId}_2026-10-26`)!.counts as { appointments: number }).appointments, 9);

  db.setTime("2026-11-02T18:00:00Z");
  const finalize = { action: "FINALIZE" as const, contestId: contest.id, commandId: "finalize-delayed", expectedVersion: contest.version };
  const result = await actual.mutateCompetition(admin, finalize, db.firestore, db.time.toDate());
  const snapshot = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(snapshot.selected!.summary.state, "FINALIZED");
  assert.equal(exactPointsText(snapshot.selected!.result!.board.rows[0].total), "420");
  assert.equal(snapshot.selected!.result!.board.rows[0].repId, repId);
  const frozen = db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.result;
  const chunks = db.documents(`${agencyPath}/competitions/${contest.id}/resultChunks`);
  assert.equal((await actual.mutateCompetition(admin, finalize, db.firestore, db.time.toDate())).replayed, true);
  assert.equal((await actual.mutateCompetition(admin, { ...finalize, commandId: "finalize-again", expectedVersion: versionOf(result) }, db.firestore, db.time.toDate())).replayed, true);
  assert.deepEqual(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.result, frozen);
  assert.deepEqual(db.documents(`${agencyPath}/competitions/${contest.id}/resultChunks`), chunks);
});

test("identical pre-cutoff REQUEST_TIME values cannot admit commits at or after the cutoff", async () => {
  const actual = await service;
  const cutoff = Timestamp.fromDate(new Date("2026-10-31T17:00:00Z"));
  for (const boundary of ["BEFORE", "AT", "AFTER"] as const) {
    const db = fixture(), contest = await saveAndActivate(db, definition({ metrics: [customRule] }));
    db.setTime("2026-10-31T16:59:59.998Z");
    await writeCounts(db, contest.id, contest.definitionVersion, 2, null, "accepted-before-boundary");
    db.setTime(new Timestamp(cutoff.seconds - 1, 999999998));
    if (boundary !== "BEFORE") db.onBeforeCommitOnce((tx) => tx.writes.some((write) =>
      write.reference.path.endsWith(`/counts/${repId}_2026-10-26`)), () =>
      db.setTime(boundary === "AT" ? new Timestamp(cutoff.seconds - 1, 999999999) : cutoff));
    await writeCounts(db, contest.id, contest.definitionVersion, 9, 1, "near-cutoff-request",
      new Date("2026-10-31T16:59:59.999Z"));
    const event = db.documents(`${agencyPath}/competitionInputJournal`).find(({ value }) =>
      value.kind === "CUSTOM_COUNT" && (value.value as { version: number }).version === 2)!;
    const processedAt = event.value.serverProcessedAt as Timestamp;
    assert.equal(processedAt.seconds, cutoff.seconds - 1); assert.equal(processedAt.nanoseconds, 999000000);
    assert.equal(event.value.acceptedAt, undefined, "The diagnostic field must not masquerade as acceptance.");
    const metadata = await db.doc(event.path).get(); assert.ok(metadata.createTime && metadata.updateTime);
    assert.ok(metadata.createTime.isEqual(metadata.updateTime));
    assert.deepEqual([metadata.createTime.seconds, metadata.createTime.nanoseconds], boundary === "BEFORE" ?
      [cutoff.seconds - 1, 999999999] : [cutoff.seconds, boundary === "AT" ? 0 : 1]);
    db.setTime("2026-11-02T18:00:00Z");
    await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id, commandId: "finalize-boundary",
      expectedVersion: contest.version }, db.firestore, db.time.toDate());
    const snapshot = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
    assert.equal(exactPointsText(snapshot.selected!.result!.board.rows[0].total), boundary === "BEFORE" ? "90" : "20");
  }
});

test("the synthetic store separates millisecond processing transforms from immutable commit metadata", async () => {
  const seconds = Timestamp.fromDate(new Date("2026-10-26T14:00:00Z")).seconds;
  const db = new CompetitionFirestore({}, { time: new Timestamp(seconds, 123456789) });
  db.onBeforeCommitOnce(() => true, () => db.setTime(new Timestamp(seconds, 987654321)));
  await db.runTransaction(async (tx) => {
    tx.create(db.doc("synthetic/a"), { processedAt: FieldValue.serverTimestamp() });
    tx.create(db.doc("synthetic/b"), { processedAt: FieldValue.serverTimestamp() });
  });
  const first = await db.doc("synthetic/a").get(), second = await db.doc("synthetic/b").get();
  const processed = new Timestamp(seconds, 123000000), committed = new Timestamp(seconds, 987654322);
  assert.ok((first.data()!.processedAt as Timestamp).isEqual(processed));
  assert.ok((second.data()!.processedAt as Timestamp).isEqual(processed));
  assert.ok(first.createTime?.isEqual(committed) && first.updateTime?.isEqual(committed));
  assert.ok(second.createTime?.isEqual(committed) && second.updateTime?.isEqual(committed));
  await db.runTransaction(async (tx) => { tx.set(db.doc("synthetic/a"), { corrected: true }, { merge: true }); });
  const changed = await db.doc("synthetic/a").get();
  assert.ok(changed.createTime?.isEqual(committed));
  assert.ok(changed.updateTime?.isEqual(new Timestamp(seconds, 987654323)));
  await db.runTransaction(async (tx) => { tx.set(db.doc("synthetic/a"), { corrected: true }, { merge: true }); });
  const noOp = await db.doc("synthetic/a").get();
  assert.ok(noOp.updateTime?.isEqual(changed.updateTime!), "A true no-op preserves the last document update time.");
});

test("same-millisecond journal updates after activation are neither dropped nor counted twice", async () => {
  const actual = await service;
  for (const initialCalls of [null, 100]) {
    const db = fixture(), seconds = db.time.seconds;
    db.setTime(new Timestamp(seconds, 123400000));
    if (initialCalls !== null) await writeStandard(db, initialCalls);
    const contest = await saveAndActivate(db);
    const baseline = (db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.activation as {
      baselineReadTime: { seconds: number; nanoseconds: number } }).baselineReadTime;
    await writeStandard(db, 200);
    const events = db.documents(`${agencyPath}/competitionInputJournal`).filter(({ value }) => value.kind === "ACTIVITY");
    const latest = events.find(({ value }) => (value.value as { values: { calls: number } }).values.calls === 200)!;
    const processedAt = latest.value.serverProcessedAt as Timestamp, metadata = await db.doc(latest.path).get();
    assert.equal(processedAt.nanoseconds, 123000000);
    assert.ok(metadata.createTime && metadata.createTime.seconds === baseline.seconds && metadata.createTime.nanoseconds > baseline.nanoseconds);
    assert.ok(processedAt.nanoseconds < baseline.nanoseconds, "REQUEST_TIME filtering would incorrectly lose this fact.");
    const response = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
    assert.equal(exactPointsText(response.selected!.board.rows[0].total), "200");
  }
});

test("equal millisecond processing times retain exact commit order through delayed finalization", async () => {
  const db = fixture(), actual = await service;
  const contest = await saveAndActivate(db, definition({ metrics: [customRule] }));
  db.setTime(new Timestamp(db.time.seconds, 432100000));
  await writeCounts(db, contest.id, contest.definitionVersion, 2, null, "same-ms-first");
  await writeCounts(db, contest.id, contest.definitionVersion, 7, 1, "same-ms-second");
  const events = db.documents(`${agencyPath}/competitionInputJournal`).filter(({ value }) => value.kind === "CUSTOM_COUNT");
  assert.equal(events.length, 2);
  const sorted = await Promise.all(events.map(async (event) => ({ event, metadata: await db.doc(event.path).get() })));
  sorted.sort((a, b) => a.metadata.createTime!.nanoseconds - b.metadata.createTime!.nanoseconds);
  assert.ok((sorted[0].event.value.serverProcessedAt as Timestamp).isEqual(sorted[1].event.value.serverProcessedAt as Timestamp));
  assert.ok(sorted[0].metadata.createTime!.nanoseconds < sorted[1].metadata.createTime!.nanoseconds);
  assert.deepEqual(sorted.map(({ event }) => (event.value.value as { counts: { appointments: number } }).counts.appointments), [2, 7]);
  db.setTime("2026-11-02T18:00:00Z");
  await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id, commandId: "same-ms-finalize",
    expectedVersion: contest.version }, db.firestore, db.time.toDate());
  const response = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(response.selected!.result!.board.rows[0].total), "70");
});

test("missing or changed relevant immutable journal metadata fails reads and finalization closed", async () => {
  const actual = await service;
  for (const corruption of ["MISSING_CREATE", "MISSING_UPDATE", "CHANGED_UPDATE"] as const) {
    const db = fixture(), contest = await saveAndActivate(db, definition({ metrics: [customRule] }));
    await writeCounts(db, contest.id, contest.definitionVersion, 2, null, "metadata-original");
    const event = db.documents(`${agencyPath}/competitionInputJournal`).find(({ value }) => value.kind === "CUSTOM_COUNT")!;
    const metadata = await db.doc(event.path).get(); assert.ok(metadata.createTime && metadata.updateTime);
    if (corruption === "CHANGED_UPDATE") {
      // Modify valid history; true no-op writes can preserve server updateTime.
      const value = event.value.value as SyntheticDocument;
      db.put(event.path, { ...event.value, value: { ...value, counts: { appointments: 9 } } });
    } else db.setDocumentMetadata(event.path, { createTime: corruption === "MISSING_CREATE" ? undefined : metadata.createTime,
      updateTime: corruption === "MISSING_UPDATE" ? undefined : metadata.updateTime });
    const invalid = (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error && error.reason === "DATA_INVALID");
    await assert.rejects(actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate()), invalid);
    db.setTime("2026-11-02T18:00:00Z");
    await assert.rejects(actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id,
      commandId: "metadata-finalize", expectedVersion: contest.version }, db.firestore, db.time.toDate()), invalid);
    assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.result, null);
    assert.deepEqual(db.documents(`${agencyPath}/competitions/${contest.id}/resultChunks`), []);
  }
});

test("forged payload clocks cannot exclude an accepted fact or admit a post-cutoff correction", async () => {
  const db = fixture(), actual = await service;
  const contest = await saveAndActivate(db, definition({ metrics: [customRule] }));
  db.setTime("2026-10-30T15:00:00Z");
  await writeCounts(db, contest.id, contest.definitionVersion, 2, null, "real-pre-cutoff");
  const before = db.documents(`${agencyPath}/competitionInputJournal`).find(({ value }) => value.kind === "CUSTOM_COUNT")!;
  const beforeMetadata = await db.doc(before.path).get();
  // Inject untrusted field clocks while preserving server-owned metadata to
  // isolate the inclusion authority from immutable-history corruption checks.
  const forgedFuture = Timestamp.fromDate(new Date("2026-11-10T18:00:00Z"));
  db.put(before.path, { ...before.value, acceptedAt: forgedFuture, serverProcessedAt: forgedFuture });
  db.setDocumentMetadata(before.path, { createTime: beforeMetadata.createTime, updateTime: beforeMetadata.updateTime });
  const live = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(live.selected!.board.rows[0].total), "20");
  db.setTime("2026-10-31T17:00:01Z");
  await writeCounts(db, contest.id, contest.definitionVersion, 9, 1, "real-post-cutoff");
  const after = db.documents(`${agencyPath}/competitionInputJournal`).find(({ value }) =>
    value.kind === "CUSTOM_COUNT" && (value.value as { version: number }).version === 2)!;
  const afterMetadata = await db.doc(after.path).get(), forgedPast = Timestamp.fromDate(new Date("2026-10-30T16:00:00Z"));
  db.put(after.path, { ...after.value, acceptedAt: forgedPast, serverProcessedAt: forgedPast });
  db.setDocumentMetadata(after.path, { createTime: afterMetadata.createTime, updateTime: afterMetadata.updateTime });
  db.setTime("2026-11-02T18:00:00Z");
  await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id, commandId: "forged-clock-finalize",
    expectedVersion: contest.version }, db.firestore, db.time.toDate());
  const final = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(final.selected!.result!.board.rows[0].total), "20");
});

test("immutable journal events at or before activation are filtered before unrelated payload parsing", async () => {
  const db = fixture(), actual = await service;
  const old = `${agencyPath}/competitionInputJournal/unrelated-old-event`;
  db.put(old, { agencyId, kind: "UNRELATED_OLD_PAYLOAD", schemaVersion: 0 });
  const contest = await saveAndActivate(db, definition({ metrics: [customRule] }));
  await writeCounts(db, contest.id, contest.definitionVersion, 2, null, "after-old-event");
  const response = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(response.selected!.board.rows[0].total), "20");
  db.setTime("2026-11-02T18:00:00Z");
  await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id, commandId: "old-event-finalize",
    expectedVersion: contest.version }, db.firestore, db.time.toDate());
  const final = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(final.selected!.result!.board.rows[0].total), "20");
});

test("lifecycle processing before Chicago midnight uses its commit date for pre-start exclusion", async () => {
  const actual = await service;
  const midnight = Timestamp.fromDate(new Date("2026-10-27T05:00:00Z"));
  for (const commitAfterMidnight of [false, true]) {
    const db = fixture(), contest = await saveAndActivate(db, definition({ startDate: "2026-10-27" }));
    db.setTime(new Timestamp(midnight.seconds - 1, 999999998));
    if (commitAfterMidnight) db.onBeforeCommitOnce((tx) => tx.writes.some((write) =>
      write.reference.path === `zpeOperationalUsers/${userId}`), () => db.setTime(midnight));
    await (await setup).createFirestoreAgencySetupService(db.firestore).save(admin, {
      requestId: "00000000-0000-4000-8000-000000000003", userId, setupVersion: 1, accessSetting: "INACTIVE",
      approvedGoogleEmail: repActor.approvedEmail, displayName: "Fixture Rep", role: "REP" });
    const event = db.documents(`${agencyPath}/competitionInputJournal`).find(({ value }) => value.kind === "LIFECYCLE")!;
    const processed = event.value.serverProcessedAt as Timestamp;
    assert.equal(processed.seconds, midnight.seconds - 1); assert.equal(processed.nanoseconds, 999000000);
    const metadata = await db.doc(event.path).get(); assert.ok(metadata.createTime);
    assert.equal(metadata.createTime.seconds, commitAfterMidnight ? midnight.seconds : midnight.seconds - 1);
    db.setTime("2026-10-27T05:00:01Z");
    const response = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
    assert.deepEqual(response.selected!.excludedParticipantRepIds, commitAfterMidnight ? [] : [repId]);
    assert.equal(response.selected!.board.rows.length, commitAfterMidnight ? 1 : 0);
  }
});

test("actual failed journal reads cannot become zero standings or an official empty result", async () => {
  const db = fixture(), actual = await service;
  const contest = await saveAndActivate(db);
  db.failedReadPrefixes.add(`${agencyPath}/competitionInputJournal`);
  await assert.rejects(actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate()), /SYNTHETIC_READ_FAILURE/);
  db.setTime("2026-11-02T18:00:00Z");
  await assert.rejects(actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id,
    commandId: "failed-finalization", expectedVersion: contest.version }, db.firestore, db.time.toDate()), /SYNTHETIC_READ_FAILURE/);
  assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.result, null);
});

test("actual draft, request receipt and audit writes roll back as one failed commit", async () => {
  const db = fixture(); db.failCommitPrefix = `${agencyPath}/competitionAudit`;
  await assert.rejects((await service).mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: "rollback",
    commandId: "rollback-save", expectedVersion: null, definition: definition() }, db.firestore, db.time.toDate()), /SYNTHETIC_ATOMIC_COMMIT_FAILURE/);
  for (const collection of ["competitions", "competitionRequests", "competitionAudit"])
    assert.deepEqual(db.documents(`${agencyPath}/${collection}`), []);
});

test("actual concurrent overlapping activations publish one contest, never two", async () => {
  const db = fixture(), actual = await service;
  for (const id of ["overlap-a", "overlap-b"]) await actual.mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: id,
    commandId: id + "-save", expectedVersion: null, definition: definition() }, db.firestore, db.time.toDate());
  const outcomes = await Promise.allSettled(["overlap-a", "overlap-b"].map((id) => actual.mutateCompetition(admin,
    { action: "ACTIVATE", contestId: id, commandId: id + "-activate", expectedVersion: 1 }, db.firestore, db.time.toDate())));
  assert.equal(outcomes.filter((outcome) => outcome.status === "fulfilled").length, 1);
  assert.equal(outcomes.filter((outcome) => outcome.status === "rejected" && outcome.reason.reason === "OVERLAP").length, 1);
  assert.equal(db.documents(`${agencyPath}/competitions`).filter(({ value }) => value.activation !== null).length, 1);
});

test("overlap receipts expose the actual same-agency blocker through the normal HTTP failure path", async () => {
  const db = fixture(), actual = await service;
  const blocker = await saveAndActivate(db, definition({ name: "Already running" }), "named-blocker");
  await actual.mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: "blocked-draft", commandId: "blocked-save",
    expectedVersion: null, definition: definition({ name: "Pending draft" }) }, db.firestore, db.time.toDate());
  const command = { action: "ACTIVATE", contestId: "blocked-draft", commandId: "blocked-original", expectedVersion: 1 };
  const expected = { id: blocker.id, name: "Already running", startDate: "2026-10-26", endDate: "2026-10-30" };
  const { competitionFailure } = await import("../src/server/competition/endpoint");
  for (let attempt = 0; attempt < 2; attempt++) {
    try { await actual.mutateCompetition(admin, command, db.firestore, db.time.toDate()); assert.fail("Overlap must reject."); }
    catch (error) {
      assert.equal((error as { reason: string }).reason, "OVERLAP");
      const response = competitionFailure(error);
      assert.equal(response.status, 400);
      const body = await response.json();
      assert.equal(body.message, "These dates overlap an activated competition.");
      assert.equal(body.receiptOutcome, "NOT_ACCEPTED");
      assert.deepEqual(body.blockingCompetition, expected);
    }
  }
  assert.equal(db.getDocument(`${agencyPath}/competitions/blocked-draft`)?.activation, null);
  const denied = db.documents(`${agencyPath}/competitionRequests`).filter(({ value }) =>
    (value.result as { reason?: string })?.reason === "OVERLAP");
  assert.equal(denied.length, 1, "Replay must retain the original rejection receipt.");
  await assert.rejects(actual.mutateCompetition(repActor, { ...command, commandId: "rep-cannot-probe" }, db.firestore, db.time.toDate()),
    (error) => (error as { reason: string; blockingCompetition?: unknown }).reason === "FORBIDDEN" &&
      !(error as { blockingCompetition?: unknown }).blockingCompetition);
  await assert.rejects(actual.mutateCompetition({ ...admin, agencyId: "another-agency" },
    { ...command, commandId: "cross-agency-cannot-probe" }, db.firestore, db.time.toDate()),
    (error) => (error as { reason: string }).reason === "FORBIDDEN" &&
      !(error as { blockingCompetition?: unknown }).blockingCompetition);
});

for (const category of ["availability", "holiday"] as const) test(`pre-cutoff ${category} suppresses the bonus and post-cutoff restoration cannot add it`, async () => {
  const db = fixture(), actual = await service;
  const contest = await saveAndActivate(db, definition({ pyramidBonusEnabled: true }), category + "-contest");
  db.setTime("2026-10-30T15:00:00Z"); await writeStandard(db, 100);
  if (category === "availability") await (await calendar).writeWorkingCalendarBatch(admin,
    { action: "SET_AVAILABILITY", commandId: "before-ooo", monthKey: "2026-10", repId,
      entries: [{ dateKey: "2026-10-26", workingHours: 0, expectedVersion: null }] }, db.firestore, db.time.toDate());
  else await (await performance).writeAgencyPerformance(admin,
    { action: "HOLIDAY_SAVE", date: "2026-10-26", name: "Pre-cutoff holiday", expectedVersion: 0 }, db.firestore, db.time.toDate());
  const before = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(before.selected!.board.rows[0].total), "100", "Saved worked actuals remain direct points while the bonus is ineligible.");
  db.setTime("2026-10-31T17:00:01Z");
  if (category === "availability") await (await calendar).writeWorkingCalendarBatch(admin,
    { action: "SET_AVAILABILITY", commandId: "restore-after", monthKey: "2026-10", repId,
      entries: [{ dateKey: "2026-10-26", workingHours: 8, expectedVersion: 1 }] }, db.firestore, db.time.toDate());
  else await (await performance).writeAgencyPerformance(admin,
    { action: "HOLIDAY_REMOVE", date: "2026-10-26", expectedVersion: 1 }, db.firestore, db.time.toDate());
  db.setTime("2026-11-02T18:00:00Z");
  await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id, commandId: category + "-finalize",
    expectedVersion: contest.version }, db.firestore, db.time.toDate());
  const finalized = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(finalized.selected!.result!.board.rows[0].total), "100");
});

test("actual pre-cutoff inactivation retains current earned placement but excludes an already activated future contest", async () => {
  const db = fixture(), actual = await service;
  const current = await saveAndActivate(db, definition({ pyramidBonusEnabled: true }), "retained-current");
  const future = await saveAndActivate(db, definition({ startDate: "2026-11-02", endDate: "2026-11-06",
    pyramidBonusEnabled: true }), "excluded-upcoming");
  await writeStandard(db, 100);
  db.setTime("2026-10-28T18:00:00Z");
  await (await setup).createFirestoreAgencySetupService(db.firestore).save(admin, { requestId: "00000000-0000-4000-8000-000000000002",
    userId, setupVersion: 1, accessSetting: "INACTIVE", approvedGoogleEmail: repActor.approvedEmail,
    displayName: "Fixture Rep", role: "REP" });
  const active = await actual.readCompetitions(admin, current.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(active.selected!.board.rows[0].total), "400");
  assert.equal(active.selected!.board.rows[0].repId, repId);
  const upcoming = await actual.readCompetitions(admin, future.id, undefined, db.firestore, db.time.toDate());
  assert.equal(upcoming.selected!.summary.state, "UPCOMING");
  assert.deepEqual(upcoming.selected!.board.rows, []);
  assert.deepEqual(upcoming.selected!.excludedParticipantRepIds, [repId]);
  assert.deepEqual(upcoming.selected!.participants.map((rep) => rep.repId), [repId], "Original roster history must remain preserved.");
  db.setTime("2026-11-02T18:00:00Z");
  await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: current.id,
    commandId: "retained-finalize", expectedVersion: current.version }, db.firestore, db.time.toDate());
  const result = await actual.readCompetitions(admin, current.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(result.selected!.result!.board.rows[0].total), "400");
  await assert.rejects(actual.readCompetitions(repActor, current.id, undefined, db.firestore, db.time.toDate()));
});

test("an original accepted count receipt replays after OOO without adding a second contribution", async () => {
  const db = fixture(), actual = await service;
  const contest = await saveAndActivate(db, definition({ metrics: [customRule] }));
  const commandId = "original-lost-acknowledgement";
  await writeCounts(db, contest.id, contest.definitionVersion, 2, null, commandId);
  await (await calendar).writeWorkingCalendarBatch(admin, { action: "SET_AVAILABILITY", commandId: "after-accepted-count",
    monthKey: "2026-10", repId, entries: [{ dateKey: "2026-10-26", workingHours: 0, expectedVersion: null }] }, db.firestore, db.time.toDate());
  const journalBefore = db.documents(`${agencyPath}/competitionInputJournal`), mutationsBefore = db.committedWriteCount;
  assert.equal((await writeCounts(db, contest.id, contest.definitionVersion, 2, null, commandId)).replayed, true);
  assert.equal(db.committedWriteCount, mutationsBefore);
  assert.deepEqual(db.documents(`${agencyPath}/competitionInputJournal`), journalBefore);
  await assert.rejects(writeCounts(db, contest.id, contest.definitionVersion, 3, null, commandId), (error: unknown) =>
    Boolean(error && typeof error === "object" && "reason" in error && error.reason === "CONFLICT"));
  const snapshot = await actual.readCompetitions(admin, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(snapshot.selected!.board.rows[0].total), "20");
});

test("actual activation freezes cross-month position defaults, an individual override and its reset", async () => {
  const db = fixture(), actual = await service;
  db.setTime("2026-10-30T15:00:00Z");
  const daily = (calls: number) => ({ calls, talkMinutes: 180, policyQuotes: 5, soldPolicies: 2 });
  db.put(`${agencyPath}/performancePositions/frozen-role`, { id: "frozen-role", agencyId, name: "Frozen role", version: 2,
    history: [{ effectiveMonth: "2026-10", value: { monthlyItems: 40, daily: daily(100) } },
      { effectiveMonth: "2026-11", value: { monthlyItems: 40, daily: daily(200) } }] });
  db.put(`${agencyPath}/performanceAssignments/${repId}`, { agencyId, repId, version: 1,
    history: [{ effectiveMonth: "2026-10", value: "frozen-role" }] });
  db.put(`${agencyPath}/performanceRepGoals/${repId}`, { agencyId, repId, version: 2,
    history: [{ effectiveMonth: "2026-10", value: { monthlyItems: null, daily: daily(50) } },
      { effectiveMonth: "2026-11", value: { monthlyItems: null, daily: null } }] });
  const config = definition({ startDate: "2026-10-30", endDate: "2026-11-02" });
  config.metrics[0] = { ...config.metrics[0], mode: "DAILY_GOAL_PROGRESS", points: "50" };
  const contest = await saveAndActivate(db, config, "frozen-month-goals");
  const activated = await actual.readCompetitions(admin, contest.id, repId, db.firestore, db.time.toDate());
  assert.deepEqual(activated.selected!.goals.map((goal) => [goal.monthKey, goal.targets.CALLS]), [["2026-10", 50], ["2026-11", 200]]);
  assert.deepEqual(activated.selected!.goals.map((goal) => JSON.parse(goal.provenance).source), ["INDIVIDUAL", "POSITION"]);
  const originalGoals = activated.selected!.goals;
  await writeStandard(db, 50, db.time.toDate().toISOString(), "2026-10-30");
  await (await performance).writeAgencyPerformance(admin, { action: "POSITION_UPDATE", positionId: "frozen-role",
    expectedVersion: 2, name: "Edited role", effectiveMonth: "2026-10", monthlyItems: 40, daily: daily(400) }, db.firestore, db.time.toDate());
  await (await performance).writeAgencyPerformance(admin, { action: "REP_GOAL", repId, expectedVersion: 2,
    effectiveMonth: "2026-10", monthlyItems: null, daily: daily(10) }, db.firestore, db.time.toDate());
  const afterOctober = await actual.readCompetitions(admin, contest.id, repId, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(afterOctober.selected!.board.rows[0].total), "50");
  db.setTime("2026-11-02T16:00:00Z");
  await writeStandard(db, 200, db.time.toDate().toISOString(), "2026-11-02");
  await (await performance).writeAgencyPerformance(admin, { action: "POSITION_UPDATE", positionId: "frozen-role",
    expectedVersion: 3, name: "Edited again", effectiveMonth: "2026-11", monthlyItems: 40, daily: daily(800) }, db.firestore, db.time.toDate());
  await (await performance).writeAgencyPerformance(admin, { action: "REP_GOAL", repId, expectedVersion: 3,
    effectiveMonth: "2026-11", monthlyItems: null, daily: daily(25) }, db.firestore, db.time.toDate());
  const afterNovember = await actual.readCompetitions(admin, contest.id, repId, db.firestore, db.time.toDate());
  assert.equal(exactPointsText(afterNovember.selected!.board.rows[0].total), "100");
  assert.deepEqual(afterNovember.selected!.goals, originalGoals);
  assert.deepEqual(afterNovember.selected!.breakdown!.days.filter((day) => day.contributions[0].quantity > 0)
    .map((day) => [day.dateKey, day.contributions[0].goal, exactPointsText(day.total)]), [["2026-10-30", 50, "50"], ["2026-11-02", 200, "50"]]);
});

test("zero or malformed required official goals block actual activation and retain the saved draft", async () => {
  const actual = await service;
  for (const kind of ["ZERO", "MALFORMED"] as const) {
    const db = fixture();
    db.put(`${agencyPath}/performanceRepGoals/${repId}`, { agencyId, repId, version: 1,
      history: [{ effectiveMonth: "2026-10", value: { monthlyItems: null,
        daily: { calls: kind === "ZERO" ? 0 : "100", talkMinutes: 180, policyQuotes: 5, soldPolicies: 2 } } }] });
    const id = "invalid-goal-" + kind;
    const config = definition({ pyramidBonusEnabled: true });
    const saved = await actual.mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: id, commandId: id + "-draft",
      expectedVersion: null, definition: config }, db.firestore, db.time.toDate());
    await assert.rejects(actual.mutateCompetition(admin, { action: "ACTIVATE", contestId: id, commandId: id + "-activate",
      expectedVersion: versionOf(saved) }, db.firestore, db.time.toDate()), (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error &&
        error.reason === (kind === "ZERO" ? "GOALS_REQUIRED" : "DATA_INVALID")));
    const draft = db.getDocument(`${agencyPath}/competitions/${id}`)!;
    assert.equal(draft.activation, null); assert.equal(draft.version, 1); assert.deepEqual(draft.definition, config);
    assert.deepEqual(db.documents(`${agencyPath}/competitions/${id}/baselines`), []);
    if (kind === "ZERO") {
      await (await performance).writeAgencyPerformance(admin, { action: "REP_GOAL", repId, expectedVersion: 1,
        effectiveMonth: "2026-10", monthlyItems: null,
        daily: { calls: 100, talkMinutes: 180, policyQuotes: 5, soldPolicies: 2 } }, db.firestore, db.time.toDate());
      await actual.mutateCompetition(admin, { action: "ACTIVATE", contestId: id, commandId: id + "-corrected",
        expectedVersion: 1 }, db.firestore, db.time.toDate());
      assert.notEqual(db.getDocument(`${agencyPath}/competitions/${id}`)!.activation, null);
    }
  }
});

test("stored position identity cannot bypass an intentional zero goal through built-in fallback", async () => {
  const actual = await service;
  for (const corruptId of [false, true]) {
    const db = fixture(), positionId = "executive-service-manager";
    db.put(`${agencyPath}/performancePositions/${positionId}`, { id: corruptId ? "other-position" : positionId,
      agencyId, name: "Saved zero-goal role", version: 1,
      history: [{ effectiveMonth: "2026-10", value: { monthlyItems: 40,
        daily: { calls: 0, talkMinutes: 180, policyQuotes: 5, soldPolicies: 2 } } }] });
    const id = corruptId ? "corrupt-position-identity" : "canonical-position-zero";
    const config = definition({ pyramidBonusEnabled: true });
    await actual.mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: id, commandId: id + "-draft",
      expectedVersion: null, definition: config }, db.firestore, db.time.toDate());
    await assert.rejects(actual.mutateCompetition(admin, { action: "ACTIVATE", contestId: id, commandId: id + "-activate",
      expectedVersion: 1 }, db.firestore, db.time.toDate()), (error: unknown) => Boolean(error && typeof error === "object" &&
        "reason" in error && error.reason === (corruptId ? "DATA_INVALID" : "GOALS_REQUIRED")));
    const draft = db.getDocument(`${agencyPath}/competitions/${id}`)!;
    assert.equal(draft.version, 1); assert.equal(draft.activation, null); assert.deepEqual(draft.definition, config);
    assert.deepEqual(db.documents(`${agencyPath}/competitions/${id}/baselines`), []);
  }
});

test("actual Rep board reads keep daily goals private and reject another Rep or agency context", async () => {
  const db = fixture(), actual = await service;
  // Valid legacy Rep identities may resolve through mappings without optional pointers.
  const pointerless = db.getDocument(`zpeOperationalUsers/${userId}`)!;
  delete pointerless.repId; delete pointerless.mappingId; db.put(`zpeOperationalUsers/${userId}`, pointerless);
  const second: NativeTarget = { repId: "Opaque.History-Rep", userId: "second-fixture-user", providerUid: "second-fixture-provider",
    approvedEmail: "competition-second@example.com", mappingId: "second-fixture-mapping", displayName: "Second Fixture Rep" };
  db.put(`zpeOperationalUsers/${second.userId}`, { ...pointerless, displayName: second.displayName,
    approvedEmail: second.approvedEmail, verifiedEmail: second.approvedEmail, providerUid: second.providerUid });
  db.put(`zpeOperationalReps/${second.repId}`, { agencyId, displayName: second.displayName, hireDate: "2026-01-01",
    lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" });
  db.put(`zpeOperationalUserRepMappings/${second.mappingId}`, { agencyId, userId: second.userId, repId: second.repId,
    active: true, primary: true, status: "ACTIVE" });
  db.put(`zpeAgencySetupRoleAssignments/${second.userId}`, { userId: second.userId, agencyId,
    roleId: "REP", templateVersion: 1, status: "ACTIVE" });
  db.put(`zpeAgencySetupProviderBindings/${providerBindingDocumentId(second.providerUid)}`, { userId: second.userId,
    agencyId, providerUid: second.providerUid, canonicalEmail: second.approvedEmail });
  db.put(`zpeAgencySetupEmailReservations/${reservationDocumentId(second.approvedEmail)}`, { userId: second.userId,
    agencyId, canonicalEmail: second.approvedEmail, status: "RESERVED" });
  db.put(`${agencyPath}/performanceAssignments/${second.repId}`, { agencyId, repId: second.repId, version: 1,
    history: [{ effectiveMonth: "2026-01", value: "executive-account-manager" }] });
  const contest = await saveAndActivate(db, definition({ participantRepIds: [repId, second.repId] }), "private-details");
  await writeStandard(db, 100); await writeStandard(db, 250, db.time.toDate().toISOString(), "2026-10-26", second);
  const response = await actual.readCompetitions(repActor, contest.id, undefined, db.firestore, db.time.toDate());
  assert.equal(response.selected!.board.rows.length, 2);
  assert.equal(response.selected!.breakdown!.repId, repId);
  assert.ok(response.selected!.goals.length > 0 && response.selected!.goals.every((goal) => goal.repId === repId));
  assert.ok(response.selected!.board.rows.every((row) => !("days" in row) && !("goals" in row)));
  await assert.rejects(actual.readCompetitions(repActor, contest.id, second.repId, db.firestore, db.time.toDate()),
    (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error && error.reason === "FORBIDDEN"));
  const foreignActor = { ...admin, agencyId: "foreign-fixture-agency" };
  await assert.rejects(actual.readCompetitions(foreignActor, contest.id, undefined, db.firestore, db.time.toDate()));
  await assert.rejects(actual.mutateCompetition(foreignActor, { action: "SAVE_DRAFT", contestId: "foreign-write", commandId: "foreign-write-attempt",
    expectedVersion: null, definition: definition() }, db.firestore, db.time.toDate()));
  assert.deepEqual(db.documents("zpeAgencies/foreign-fixture-agency/competitions"), []);
});

async function scoringChange(db:CompetitionFirestore,id:string,config:CompetitionDefinition,commandId:string){
  const actual=await service,snapshot=await actual.readCompetitions(admin,id,undefined,db.firestore,db.time.toDate());
  const preview=await actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:id,expectedVersion:snapshot.selected!.summary.version,definition:config},db.firestore,db.time.toDate());
  const command={action:"SAVE_SCORING" as const,contestId:id,commandId,expectedVersion:preview.version,definition:config,previewToken:preview.previewToken};
  return {preview,command,result:await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate())};
}
const reasonIs=(reason:string)=>(e:unknown)=>Boolean(e&&typeof e==="object"&&"reason" in e&&e.reason===reason);
const withRate=(config:CompetitionDefinition,points:string)=>({...config,metrics:config.metrics.map(m=>m.id==="calls"?{...m,points}:m)});

test("active rules rescore all prior dates, preserve facts/custom context and allow all-off restoration",async()=>{
  const db=fixture(),actual=await service,config=definition({metrics:[...definition().metrics,customRule]}),contest=await saveAndActivate(db,config);
  db.setTime("2026-10-27T14:00:00Z");await writeStandard(db,100,undefined,"2026-10-26");await writeStandard(db,50,undefined,"2026-10-27");
  await writeCounts(db,contest.id,contest.definitionVersion,3,null,"prior-custom");
  const native=db.getDocument(rowPath),custom=db.documents(`${agencyPath}/competitions/${contest.id}/counts`)[0].value;
  const revised={...withRate(config,"2"),metrics:withRate(config,"2").metrics.map(m=>m.kind==="CUSTOM"?{...m,enabled:false}:m)};
  const changed=await scoringChange(db,contest.id,revised,"rescore-period");
  assert.equal(exactPointsText(changed.preview.currentBoard.rows[0].total),"180");assert.equal(exactPointsText(changed.preview.proposedBoard.rows[0].total),"300");
  const saved=await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate());assert.equal(exactPointsText(saved.selected!.board.rows[0].total),"300");
  assert.equal(saved.selected!.summary.definitionVersion,contest.definitionVersion);assert.equal(saved.selected!.summary.scoringVersion,3);
  assert.deepEqual(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.definition,config);assert.deepEqual(db.getDocument(rowPath),native);assert.deepEqual(db.documents(`${agencyPath}/competitions/${contest.id}/counts`)[0].value,custom);
  const replay=await writeCounts(db,contest.id,contest.definitionVersion,3,null,"prior-custom");assert.equal(replay.ok&&replay.replayed,true);
  await scoringChange(db,contest.id,{...revised,metrics:revised.metrics.map(m=>({...m,enabled:false}))},"all-off");
  assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"0");
  await scoringChange(db,contest.id,config,"restore-rules");assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"180");
});

test("read-only scoring preview becomes stale when accepted input changes",async()=>{
  const db=fixture({trackQueryPhantoms:false}),actual=await service,config=definition(),contest=await saveAndActivate(db,config);await writeStandard(db,10);
  const revised=withRate(config,"2"),writes=db.committedWriteCount,preview=await actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:revised},db.firestore,db.time.toDate());
  assert.equal(db.committedWriteCount,writes);await writeStandard(db,20);
  await assert.rejects(actual.mutateCompetition(admin,{action:"SAVE_SCORING",contestId:contest.id,commandId:"stale-preview",expectedVersion:contest.version,definition:revised,previewToken:preview.previewToken},db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.version,contest.version);
  await scoringChange(db,contest.id,revised,"fresh-preview");assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"40");
});

test("rule edits reject identity changes and cannot resolve new goals over a null captured target",async()=>{
  const db=fixture(),actual=await service,assignment=db.getDocument(`${agencyPath}/performanceAssignments/${repId}`)!;
  db.put(`${agencyPath}/performanceAssignments/${repId}`,{...assignment,history:[]});const config=definition({metrics:[...definition().metrics,customRule]}),contest=await saveAndActivate(db,config);
  for(const candidate of [{...config,name:"Renamed"},{...config,endDate:"2026-10-31"},{...config,participantRepIds:["other"]},{...config,metrics:config.metrics.map(m=>m.kind==="CUSTOM"?{...m,definition:"Changed meaning"}:m)}])
    await assert.rejects(actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:candidate},db.firestore,db.time.toDate()),reasonIs("INVALID"));
  db.put(`${agencyPath}/performanceAssignments/${repId}`,assignment);
  await assert.rejects(actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:{...config,metrics:config.metrics.map(m=>m.id==="calls"?{...m,mode:"DAILY_GOAL_PROGRESS"}:m)}},db.firestore,db.time.toDate()),reasonIs("GOALS_REQUIRED"));
  const activation=db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.activation as {goals:{targets:{CALLS:null}}[]};assert.equal(activation.goals[0].targets.CALLS,null);
});

test("Deactivate creates no Results and frees overlap while preserving facts, receipts and existing custom corrections",async()=>{
  const db=fixture(),actual=await service,config=definition({metrics:[customRule,{...customRule,id:"contacts",name:"Contacts",definition:"Contacts reached",enabled:false}]}),contest=await saveAndActivate(db,config);
  await writeStandard(db,25);await writeCounts(db,contest.id,contest.definitionVersion,2,null,"accepted-before-cancel");const native=db.getDocument(rowPath);
  await actual.mutateCompetition(admin,{action:"DEACTIVATE",contestId:contest.id,commandId:"cancel",expectedVersion:contest.version},db.firestore,db.time.toDate());
  const direct=await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate());assert.equal(direct.selected!.summary.state,"DEACTIVATED");assert.equal(direct.selected!.result,null);assert.deepEqual(direct.selected!.board.rows,[]);assert.equal(direct.selected!.board.status,"NOT_COMPUTABLE");assert.equal(direct.contests.some(c=>c.id===contest.id),false);
  assert.deepEqual(db.getDocument(rowPath),native);assert.deepEqual(db.documents(`${agencyPath}/competitions/${contest.id}/resultChunks`),[]);
  const activity=await actual.readCompetitionActivity(admin,"2026-10",repId,db.firestore,db.time.toDate());assert.equal(activity.contests[0].showInTable,false);assert.deepEqual(activity.rows[0].counts,{appointments:2,contacts:0});
  assert.equal((await writeCounts(db,contest.id,contest.definitionVersion,2,null,"accepted-before-cancel")).ok,true);
  const correction={action:"SAVE_COUNTS",contestId:contest.id,definitionVersion:contest.definitionVersion,repId,dateKey:"2026-10-26",expectedVersion:1,counts:{appointments:5,contacts:0}};
  await actual.mutateCompetitionCounts(admin,{...correction,commandId:"existing-history-correction"},db.firestore,db.time.toDate());assert.deepEqual(db.documents(`${agencyPath}/competitions/${contest.id}/counts`)[0].value.counts,{appointments:5});
  await assert.rejects(actual.mutateCompetitionCounts(admin,{...correction,commandId:"new-cancelled-field",expectedVersion:2,counts:{appointments:5,contacts:1}},db.firestore,db.time.toDate()),reasonIs("INVALID"));
  db.setTime("2026-10-27T14:00:00Z");await assert.rejects(actual.mutateCompetitionCounts(admin,{...correction,commandId:"new-cancelled-day",dateKey:"2026-10-27",expectedVersion:null},db.firestore,db.time.toDate()),reasonIs("INVALID"));
  const replacement=await saveAndActivate(db,config,"replacement");assert.equal(exactPointsText((await actual.readCompetitions(admin,replacement.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"0");
  db.setTime("2026-10-31T17:00:00Z");await assert.rejects(actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"no-cancelled-results",expectedVersion:3},db.firestore,db.time.toDate()),reasonIs("CONFLICT"));assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.result,null);
});

test("postcommit read failure remains UNKNOWN and original control replay creates no duplicate",async()=>{
  const db=fixture(),actual=await service,config=definition(),contest=await saveAndActivate(db,config);await writeStandard(db,10);const revised=withRate(config,"2");
  const preview=await actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:revised},db.firestore,db.time.toDate());
  const command={action:"SAVE_SCORING",contestId:contest.id,commandId:"lost-control-ack",expectedVersion:contest.version,definition:revised,previewToken:preview.previewToken};
  db.onBeforeCommitOnce(tx=>tx.writes.some(w=>w.value?.kind==="SCORING_RULES"),()=>{db.failedReadPrefixes.add(`${agencyPath}/competitionInputJournal`);});
  await assert.rejects(actual.mutateCompetition(admin,command,db.firestore,db.time.toDate()),reasonIs("UNAVAILABLE"));db.failedReadPrefixes.clear();
  const replay=await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate());assert.equal(replay.ok&&replay.replayed,true);assert.equal(db.documents(`${agencyPath}/competitionInputJournal`).filter(r=>r.value.kind==="SCORING_RULES").length,1);
  assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"20");
});

test("missing latest or intermediate reserved control history protects scoring and finalization",async()=>{
  for(const intermediate of [false,true]){
    const db=fixture(),actual=await service,config=definition(),contest=await saveAndActivate(db,config);await writeStandard(db,10);await scoringChange(db,contest.id,withRate(config,"2"),"first");if(intermediate)await scoringChange(db,contest.id,withRate(config,"3"),"second");
    const fact=db.documents(`${agencyPath}/competitionInputJournal`).find(r=>r.value.kind==="SCORING_RULES"&&(r.value.value as {version:number}).version===3)!;await db.runTransaction(async tx=>{tx.delete(db.doc(fact.path));});
    await assert.rejects(actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate()),reasonIs("DATA_INVALID"));db.setTime("2026-10-31T17:00:00Z");
    await assert.rejects(actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"missing-rule-finalize",expectedVersion:intermediate?4:3},db.firestore,db.time.toDate()),reasonIs("DATA_INVALID"));assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.result,null);
  }
});

test("provider commit midnight determines rule acceptance and delayed Results retain valid late traces",async()=>{
  const midnight=Timestamp.fromDate(new Date("2026-10-31T05:00:00Z"));
  for(const boundary of ["BEFORE","AT","AFTER","AFTER_NOON"] as const){
    const db=fixture(),actual=await service,config=definition(),contest=await saveAndActivate(db,config);await writeStandard(db,10);db.setTime(new Timestamp(midnight.seconds-1,999999998));const revised=withRate(config,"2");
    const preview=await actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:revised},db.firestore,db.time.toDate());const command={action:"SAVE_SCORING",contestId:contest.id,commandId:"midnight-rule",expectedVersion:contest.version,definition:revised,previewToken:preview.previewToken};
    if(boundary!=="BEFORE")db.onBeforeCommitOnce(tx=>tx.writes.some(w=>w.value?.kind==="SCORING_RULES"),()=>db.setTime(boundary==="AT"?new Timestamp(midnight.seconds-1,999999999):boundary==="AFTER"?midnight:Timestamp.fromDate(new Date("2026-10-31T17:00:00Z"))));
    if(boundary==="BEFORE")assert.equal((await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate())).ok,true);else await assert.rejects(actual.mutateCompetition(admin,command,db.firestore,db.time.toDate()),reasonIs("INVALID"));
    const fact=db.documents(`${agencyPath}/competitionInputJournal`).find(r=>r.value.kind==="SCORING_RULES")!;assert.equal((fact.value.serverProcessedAt as Timestamp).seconds,midnight.seconds-1);
    db.setTime("2026-11-01T18:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"delayed-rule-results",expectedVersion:3},db.firestore,db.time.toDate());
    const result=await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate());assert.equal(exactPointsText(result.selected!.board.rows[0].total),boundary==="BEFORE"?"20":"10");assert.equal(result.selected!.definition.metrics[0].points,boundary==="BEFORE"?"2":"1");
    if(boundary!=="BEFORE")await assert.rejects(actual.mutateCompetition(admin,command,db.firestore,db.time.toDate()),reasonIs("INVALID"));
    await assert.rejects(actual.mutateCompetition(admin,{action:"DEACTIVATE",contestId:contest.id,commandId:"no-finalized-cancel",expectedVersion:4},db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  }
});

test("late cancellation cannot cancel completed period and read state uses provider snapshot date",async()=>{
  const db=fixture(),actual=await service,contest=await saveAndActivate(db);await writeStandard(db,10);const midnight=Timestamp.fromDate(new Date("2026-10-31T05:00:00Z"));db.setTime(new Timestamp(midnight.seconds-1,999999998));
  db.onBeforeCommitOnce(tx=>tx.writes.some(w=>w.value?.kind==="CANCELLATION"),()=>db.setTime(midnight));const command={action:"DEACTIVATE",contestId:contest.id,commandId:"late-cancel",expectedVersion:contest.version};
  await assert.rejects(actual.mutateCompetition(admin,command,db.firestore,db.time.toDate()),reasonIs("INVALID"));
  assert.equal((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,new Date("2026-10-30T23:00:00Z"))).selected!.summary.state,"AWAITING_FINALIZATION");
  db.setTime("2026-10-31T17:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"not-cancelled-results",expectedVersion:3},db.firestore,db.time.toDate());assert.ok((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.result);
  await assert.rejects(actual.mutateCompetition(admin,command,db.firestore,db.time.toDate()),reasonIs("INVALID"));
});

test("new management commands retain Rep and cross-agency denial",async()=>{
  const db=fixture(),actual=await service,config=definition(),contest=await saveAndActivate(db,config);
  for(const actor of [repActor,{...admin,agencyId:"foreign-management-agency"}]){
    await assert.rejects(actual.previewCompetitionScoring(actor,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:config},db.firestore,db.time.toDate()));
    await assert.rejects(actual.mutateCompetition(actor,{action:"DEACTIVATE",contestId:contest.id,commandId:"unauthorized-cancel",expectedVersion:contest.version},db.firestore,db.time.toDate()));
  }
  assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.version,contest.version);
});


test("a native fact committed during scoring save invalidates the required preview through the shared epoch",async()=>{
  const db=fixture({trackQueryPhantoms:false}),actual=await service,config=definition(),contest=await saveAndActivate(db,config);await writeStandard(db,10);const revised=withRate(config,"2");
  const preview=await actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:revised},db.firestore,db.time.toDate());
  db.onBeforeCommitOnce(tx=>tx.writes.some(w=>w.value?.kind==="SCORING_RULES"),async()=>{await writeStandard(db,20);});
  await assert.rejects(actual.mutateCompetition(admin,{action:"SAVE_SCORING",contestId:contest.id,commandId:"racing-native-input",expectedVersion:contest.version,definition:revised,previewToken:preview.previewToken},db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.version,2);assert.equal(db.documents(`${agencyPath}/competitionInputJournal`).filter(r=>r.value.kind==="SCORING_RULES").length,0);
  assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"20");
});

test("concurrent scoring revisions cannot overwrite each other and an original cancellation replays exactly once",async()=>{
  const db=fixture(),actual=await service,config=definition(),contest=await saveAndActivate(db,config),revised=withRate(config,"2");
  const preview=await actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:revised},db.firestore,db.time.toDate());
  const results=await Promise.allSettled(["concurrent-a","concurrent-b"].map(commandId=>actual.mutateCompetition(admin,{action:"SAVE_SCORING",contestId:contest.id,commandId,expectedVersion:contest.version,definition:revised,previewToken:preview.previewToken},db.firestore,db.time.toDate())));
  assert.equal(results.filter(r=>r.status==="fulfilled").length,1);assert.equal(db.documents(`${agencyPath}/competitionInputJournal`).filter(r=>r.value.kind==="SCORING_RULES").length,1);
  const command={action:"DEACTIVATE",contestId:contest.id,commandId:"same-cancel-command",expectedVersion:3};await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate());
  const replay=await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate());assert.equal(replay.ok&&replay.replayed,true);assert.equal(db.documents(`${agencyPath}/competitionInputJournal`).filter(r=>r.value.kind==="CANCELLATION").length,1);
});

test("a finalized result winning the epoch race prevents an earlier-read cancellation from being published",async()=>{
  const db=fixture(),actual=await service,contest=await saveAndActivate(db);await writeStandard(db,10);const midnight=Timestamp.fromDate(new Date("2026-10-31T05:00:00Z"));db.setTime(new Timestamp(midnight.seconds-1,999999998));
  db.onBeforeCommitOnce(tx=>tx.writes.some(w=>w.value?.kind==="CANCELLATION"),async()=>{db.setTime("2026-10-31T17:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"winning-finalization",expectedVersion:contest.version},db.firestore,db.time.toDate());});
  await assert.rejects(actual.mutateCompetition(admin,{action:"DEACTIVATE",contestId:contest.id,commandId:"losing-cancellation",expectedVersion:contest.version},db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  const detail=(await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!;assert.equal(detail.summary.state,"FINALIZED");assert.equal(exactPointsText(detail.board.rows[0].total),"10");assert.equal(db.documents(`${agencyPath}/competitionInputJournal`).filter(r=>r.value.kind==="CANCELLATION").length,0);
});

test("upcoming cancellation works without scoring and scoring revisions remain Active-only",async()=>{
  const db=fixture(),actual=await service,config=definition({startDate:"2026-10-27"}),contest=await saveAndActivate(db,config);
  await assert.rejects(actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:withRate(config,"2")},db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  await actual.mutateCompetition(admin,{action:"DEACTIVATE",contestId:contest.id,commandId:"upcoming-cancel",expectedVersion:contest.version},db.firestore,db.time.toDate());
  assert.equal((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.summary.state,"DEACTIVATED");assert.deepEqual(db.documents(`${agencyPath}/competitions/${contest.id}/resultChunks`),[]);
});

test("failed control persistence rolls back its version, history, audit and receipt together",async()=>{
  const db=fixture(),actual=await service,config=definition(),contest=await saveAndActivate(db,config),revised=withRate(config,"2"),preview=await actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:contest.id,expectedVersion:contest.version,definition:revised},db.firestore,db.time.toDate());
  const audits=db.documents(`${agencyPath}/competitionAudit`).length,receipts=db.documents(`${agencyPath}/competitionRequests`).length;db.failCommitPrefix=`${agencyPath}/competitionInputJournal`;
  await assert.rejects(actual.mutateCompetition(admin,{action:"SAVE_SCORING",contestId:contest.id,commandId:"atomic-control-failure",expectedVersion:contest.version,definition:revised,previewToken:preview.previewToken},db.firestore,db.time.toDate()));
  db.failCommitPrefix=null;assert.equal(db.getDocument(`${agencyPath}/competitions/${contest.id}`)!.version,contest.version);assert.equal(db.documents(`${agencyPath}/competitionAudit`).length,audits);assert.equal(db.documents(`${agencyPath}/competitionRequests`).length,receipts);assert.equal(db.documents(`${agencyPath}/competitionInputJournal`).filter(r=>r.value.kind==="SCORING_RULES").length,0);
});


test("enabling an existing initially inactive custom score preserves old field context and accepts its new quantities",async()=>{
  const db=fixture(),actual=await service,config=definition({metrics:[customRule,{...customRule,id:"contacts",name:"Contacts",definition:"Contacts reached",points:"3",enabled:false}]}),contest=await saveAndActivate(db,config);
  await writeCounts(db,contest.id,contest.definitionVersion,2,null,"original-field-context");const original=db.documents(`${agencyPath}/competitions/${contest.id}/counts`)[0].value;
  const enabled={...config,metrics:config.metrics.map(m=>m.id==="contacts"?{...m,enabled:true}:m)};await scoringChange(db,contest.id,enabled,"enable-existing-field-score");
  assert.deepEqual(db.documents(`${agencyPath}/competitions/${contest.id}/counts`)[0].value,original);
  const replay=await writeCounts(db,contest.id,contest.definitionVersion,2,null,"original-field-context");assert.ok(replay.ok);if(!replay.ok)throw new Error("Expected accepted replay");assert.deepEqual(replay.row.counts,{appointments:2,contacts:0});
  await actual.mutateCompetitionCounts(admin,{action:"SAVE_COUNTS",contestId:contest.id,definitionVersion:contest.definitionVersion,commandId:"quantity-for-existing-field",repId,dateKey:"2026-10-26",counts:{appointments:2,contacts:5},expectedVersion:1},db.firestore,db.time.toDate());
  assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"35");
  await scoringChange(db,contest.id,{...enabled,metrics:enabled.metrics.map(m=>m.id==="appointments"?{...m,enabled:false}:m)},"disable-score-retain-fact");
  assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"15");
  const snapshot=await actual.readCompetitionActivity(admin,"2026-10",repId,db.firestore,db.time.toDate());assert.equal(snapshot.contests[0].definitionVersion,contest.definitionVersion);assert.deepEqual(snapshot.rows[0].counts,{appointments:2,contacts:5});
});


test("an inconsistent cancelled-plus-finalized stored context is unavailable, never a cancelled winner",async()=>{
  const db=fixture(),actual=await service,contest=await saveAndActivate(db);await writeStandard(db,10);db.setTime("2026-10-31T17:00:00Z");
  await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"valid-terminal-result",expectedVersion:2},db.firestore,db.time.toDate());
  const path=`${agencyPath}/competitions/${contest.id}`,original=db.getDocument(path)!;
  db.put(path,{...original,version:4});
  const eventPath=`${agencyPath}/competitionInputJournal/corrupt-terminal-cancel`;
  db.put(eventPath,{schemaVersion:1,agencyId,kind:"CANCELLATION",entityKey:contest.id,sourceVersion:3,actorUserId:admin.userId,
    value:{contestId:contest.id,startDate:"2026-10-26",endDate:"2026-10-30",version:3,expectedVersion:2,definitionVersion:contest.definitionVersion}});
  const accepted=Timestamp.fromDate(new Date("2026-10-26T15:00:00Z"));db.setDocumentMetadata(eventPath,{createTime:accepted,updateTime:accepted});
  await assert.rejects(actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate()),reasonIs("DATA_INVALID"));
});


test("finalized metadata stays bounded for a valid near-budget long-label definition",async()=>{
  const db=fixture(),actual=await service;
  const config=definition({startDate:"2026-10-26",endDate:"2026-10-26",metrics:definition().metrics.map(m=>({...m,name:"x".repeat(600*1024)}))});
  const contest=await saveAndActivate(db,config,"near-document-budget");await writeStandard(db,10);
  const path=`${agencyPath}/competitions/${contest.id}`;
  assert.ok(Buffer.byteLength(JSON.stringify(db.getDocument(path)),"utf8")<800*1024);
  db.setTime("2026-10-27T17:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"bounded-result-metadata",expectedVersion:contest.version},db.firestore,db.time.toDate());
  const stored=db.getDocument(path)!,result=stored.result as SyntheticDocument;
  assert.equal(Object.hasOwn(result,"definition"),false);
  assert.equal(result.scoringVersion,contest.definitionVersion);
  assert.match(String(result.definitionHash),/^[a-f0-9]{64}$/);
  assert.ok(Buffer.byteLength(JSON.stringify(stored),"utf8")<800*1024,"hash-backed finalized contest remains under the existing document budget");
  assert.ok(Buffer.byteLength(JSON.stringify({...stored,result:{...result,definition:config}}),"utf8")>1024*1024,"a duplicate full rule snapshot would genuinely exceed Firestore's document limit");
  const read=await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate());
  assert.equal(read.selected!.definition.metrics[0].name.length,600*1024);assert.equal(exactPointsText(read.selected!.board.rows[0].total),"10");
});

test("result definition hash is map-order independent and still binds immutable rule order and exact configuration",async()=>{
  const {competitionDefinitionHash}=await import("../src/server/competition/control-history");
  const reorder=(value:unknown):unknown=>Array.isArray(value)?value.map(reorder):value&&typeof value==="object"?Object.fromEntries(Object.entries(value).reverse().map(([key,item])=>[key,reorder(item)])):value;
  const config=definition({metrics:[...definition().metrics,customRule]});
  assert.equal(competitionDefinitionHash(config),competitionDefinitionHash(reorder(config) as CompetitionDefinition));
  assert.notEqual(competitionDefinitionHash(config),competitionDefinitionHash({...config,metrics:[...config.metrics].reverse()}));
  assert.notEqual(competitionDefinitionHash(config),competitionDefinitionHash(withRate(config,"01")),"explicit stored configuration strings remain part of provenance");
  const db=fixture(),actual=await service,contest=await saveAndActivate(db,config);await writeStandard(db,10);
  const revised=withRate(config,"2"),change=await scoringChange(db,contest.id,revised,"canonical-provenance-change");
  const {createHash}=await import("node:crypto");
  const rawFingerprint=createHash("sha256").update(JSON.stringify(change.command)).digest("hex");
  const originalReceipt=db.documents(`${agencyPath}/competitionRequests`).find(r=>r.value.commandId===change.command.commandId)!;
  assert.equal(originalReceipt.value.fingerprint,rawFingerprint,"existing request fingerprints retain raw JSON hashing semantics");
  db.setTime("2026-10-31T17:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"canonical-finalize",expectedVersion:3},db.firestore,db.time.toDate());
  const path=`${agencyPath}/competitions/${contest.id}`,stored=db.getDocument(path)!;
  const result=stored.result as SyntheticDocument;assert.equal(result.scoringVersion,3);assert.equal(result.definitionHash,competitionDefinitionHash(revised));
  const fact=db.documents(`${agencyPath}/competitionInputJournal`).find(r=>r.value.kind==="SCORING_RULES")!,metadata=await db.doc(fact.path).get();
  // Model the provider returning semantically identical map fields in a different insertion order; acceptance metadata is unchanged.
  await db.runTransaction(async tx=>{tx.set(db.doc(path),{...stored,definition:reorder(stored.definition)});tx.set(db.doc(fact.path),{...fact.value,value:{...fact.value.value as SyntheticDocument,definition:reorder(revised)}});});
  db.setDocumentMetadata(fact.path,{createTime:metadata.createTime,updateTime:metadata.updateTime});
  const read=await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate());assert.equal(exactPointsText(read.selected!.board.rows[0].total),"20");assert.deepEqual(read.selected!.definition,reorder(revised));
  const replay=await actual.mutateCompetition(admin,change.command,db.firestore,db.time.toDate());assert.equal(replay.ok&&replay.replayed,true);
});

test("finalized provenance rejects hash/version mismatches or partial pairs and accepts the original legacy result shape",async()=>{
  const db=fixture(),actual=await service,config=definition(),contest=await saveAndActivate(db,config);await writeStandard(db,10);await scoringChange(db,contest.id,withRate(config,"2"),"provenance-rule");
  db.setTime("2026-10-31T17:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"provenance-result",expectedVersion:3},db.firestore,db.time.toDate());
  const path=`${agencyPath}/competitions/${contest.id}`,original=db.getDocument(path)!;
  for(const corruption of ["hash","version","hash-format","missing-hash","missing-version","missing-both"]){
    const result={...original.result as SyntheticDocument};
    if(corruption==="hash")result.definitionHash="0".repeat(64);
    if(corruption==="version")result.scoringVersion=2;
    if(corruption==="hash-format")result.definitionHash="not-a-digest";
    if(corruption==="missing-hash"||corruption==="missing-both")delete result.definitionHash;
    if(corruption==="missing-version"||corruption==="missing-both")delete result.scoringVersion;
    db.put(path,{...original,result});
    await assert.rejects(actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate()),reasonIs("DATA_INVALID"));
  }
  db.put(path,original);assert.equal(exactPointsText((await actual.readCompetitions(admin,contest.id,undefined,db.firestore,db.time.toDate())).selected!.board.rows[0].total),"20");
  const legacy=fixture(),old=await saveAndActivate(legacy);await writeStandard(legacy,10);legacy.setTime("2026-10-31T17:00:00Z");
  await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:old.id,commandId:"legacy-result-fixture",expectedVersion:old.version},legacy.firestore,legacy.time.toDate());
  const oldPath=`${agencyPath}/competitions/${old.id}`,oldStored=legacy.getDocument(oldPath)!,oldResult={...oldStored.result as SyntheticDocument};delete oldResult.definitionHash;delete oldResult.scoringVersion;
  legacy.put(oldPath,{...oldStored,result:oldResult});
  const oldRead=await actual.readCompetitions(admin,old.id,undefined,legacy.firestore,legacy.time.toDate());assert.equal(oldRead.selected!.summary.state,"FINALIZED");assert.equal(exactPointsText(oldRead.selected!.board.rows[0].total),"10");assert.deepEqual(oldRead.selected!.definition,definition());
});
