import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { Firestore, Transaction } from "firebase-admin/firestore";
import type { CompetitionDefinition } from "../src/competition/domain";
import type { TemplateCommand, TemplateMutationResult } from "../src/competition/template-api";
import type { CompetitionTemplateSettings } from "../src/competition/template-domain";
import type { CompetitionActor } from "../src/server/competition/service";
import { providerBindingDocumentId, reservationDocumentId } from "../src/server/agency-setup/domain";
import { CompetitionFirestore, type SyntheticDocument } from "./helpers/competition-firestore";

const requireForTest = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? compiledModules + delimiter + process.env.NODE_PATH : compiledModules;
(requireForTest("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const templates = import("../src/server/competition/template-service");
const competitions = import("../src/server/competition/service");

const agencyId = "template-fixture-agency", repId = "template-fixture-rep", userId = "template-fixture-user";
const agencyPath = `zpeAgencies/${agencyId}`;
const templatePath = (id: string) => `${agencyPath}/competitionTemplates/${id}`;
const admin: CompetitionActor = { role: "ADMIN", userId: "template-fixture-admin", agencyId,
  providerUid: "template-fixture-admin-provider", approvedEmail: "template-admin@example.com", authTimeSeconds: 1_700_000_000 };
const repActor: CompetitionActor = { role: "REP", userId, agencyId,
  providerUid: "template-fixture-rep-provider", approvedEmail: "template-rep@example.com", authTimeSeconds: 1_700_000_000 };

function fixture() {
  const seed: Record<string, SyntheticDocument> = { [agencyPath]: { name: "Synthetic template fixture" } };
  for (const actor of [admin, repActor]) {
    const isRep = actor.role === "REP";
    seed[`zpeOperationalUsers/${actor.userId}`] = { agencyId, providerUid: actor.providerUid,
      approvedEmail: actor.approvedEmail, verifiedEmail: actor.approvedEmail, displayName: isRep ? "Fixture Rep" : "Fixture Admin",
      role: actor.role, status: "ACTIVE", operationalStatus: "OPERATIONAL", draft: false, accessSetting: "READY_FOR_FIRST_SIGN_IN",
      setupVersion: 1, emailVerified: true, repParticipation: false,
      ...(isRep ? { repId, mappingId: "template-fixture-mapping" } : {}) };
    seed[`zpeAgencySetupRoleAssignments/${actor.userId}`] = { userId: actor.userId, agencyId,
      roleId: actor.role, status: "ACTIVE", templateVersion: isRep ? 2 : 1 };
    seed[`zpeAgencySetupProviderBindings/${providerBindingDocumentId(actor.providerUid)}`] = {
      userId: actor.userId, agencyId, providerUid: actor.providerUid, canonicalEmail: actor.approvedEmail };
    seed[`zpeAgencySetupEmailReservations/${reservationDocumentId(actor.approvedEmail)}`] = {
      userId: actor.userId, agencyId, canonicalEmail: actor.approvedEmail, status: "RESERVED" };
  }
  seed[`zpeOperationalReps/${repId}`] = { agencyId, displayName: "Fixture Rep", hireDate: "2026-01-01",
    lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" };
  seed["zpeOperationalUserRepMappings/template-fixture-mapping"] = { agencyId, userId, repId, status: "ACTIVE", active: true, primary: true };
  seed[`${agencyPath}/performanceAssignments/${repId}`] = { agencyId, repId, version: 1,
    history: [{ effectiveMonth: "2026-01", value: "executive-service-manager" }] };
  return new CompetitionFirestore(seed);
}

function settings(points = "0.25"): CompetitionTemplateSettings {
  return { metrics: [
    { id: "calls", kind: "STANDARD", metricId: "CALLS", name: "Calls", definition: "", mode: "UNIT",
      points, multiplier: "1", factor: "1", enabled: true, showOnBoard: true },
    { id: "appointments", kind: "CUSTOM", name: "Appointments", definition: "Appointments set", mode: "UNIT",
      points: "8.5", multiplier: "2", factor: "0.5", enabled: false, showOnBoard: false },
  ], pyramidBonusEnabled: false };
}

type SaveTemplate = Extract<TemplateCommand, { action: "SAVE_TEMPLATE" }>;
function save(commandId: string, overrides: Partial<SaveTemplate> = {}): SaveTemplate {
  return { action: "SAVE_TEMPLATE", commandId, expectedVersion: null, name: "Weekly activity", settings: settings(), ...overrides };
}
function accepted(result: TemplateMutationResult) {
  assert.ok(result.ok, JSON.stringify(result));
  return result;
}
function rejected(result: TemplateMutationResult, reason: string) {
  assert.equal(result.ok, false, JSON.stringify(result));
  if (result.ok) throw new Error("Expected a rejected template command");
  assert.equal(result.reason, reason);
  assert.equal(result.receiptOutcome, "NOT_ACCEPTED");
  return result;
}
const reasonIs = (reason: string) => (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error && error.reason === reason);
function definition(config = settings()): CompetitionDefinition {
  return { name: "Source competition", startDate: "2026-10-26", endDate: "2026-10-30", participantRepIds: [repId],
    metrics: structuredClone(config.metrics), pyramidBonusEnabled: config.pyramidBonusEnabled };
}
async function savedContest(db: CompetitionFirestore, id = "source-contest", config = definition()) {
  const result = await (await competitions).mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: id,
    commandId: `${id}-save`, expectedVersion: null, definition: config }, db.firestore, db.time.toDate());
  assert.ok(result.ok);
  return { id, version: result.version, definition: config };
}
function addRep(db: CompetitionFirestore, id: string, displayName: string, options: { agency?: string; lifecycle?: string } = {}) {
  const agency = options.agency ?? agencyId, targetUser = `${id}-user`, provider = `${id}-provider`, email = `${id}@example.com`, mapping = `${id}-mapping`;
  db.put(`zpeOperationalUsers/${targetUser}`, { agencyId: agency, providerUid: provider, approvedEmail: email, verifiedEmail: email,
    displayName, role: "REP", status: "ACTIVE", operationalStatus: "OPERATIONAL", draft: false,
    accessSetting: "READY_FOR_FIRST_SIGN_IN", setupVersion: 1, emailVerified: true, repParticipation: false, repId: id, mappingId: mapping });
  db.put(`zpeOperationalReps/${id}`, { agencyId: agency, displayName, hireDate: "2026-01-01",
    lifecycleStatus: options.lifecycle ?? "ACTIVE", operationalStatus: "OPERATIONAL" });
  db.put(`zpeOperationalUserRepMappings/${mapping}`, { agencyId: agency, userId: targetUser, repId: id, status: "ACTIVE", active: true, primary: true });
  db.put(`zpeAgencySetupRoleAssignments/${targetUser}`, { agencyId: agency, userId: targetUser, roleId: "REP", status: "ACTIVE", templateVersion: 1 });
  return id;
}

test("non-Rep Admin creates and updates complete settings, then deletes to a minimal tombstone", async () => {
  const db = fixture(), actual = await templates;
  const created = accepted(await actual.mutateCompetitionTemplate(admin, save("create", { name: "  Weekly activity  " }), db.firestore));
  assert.equal(created.version, 1);
  assert.deepEqual(created.current, { state: "AVAILABLE", version: 1 });
  assert.equal(db.getDocument(templatePath(created.templateId))!.name, "Weekly activity");
  const next = settings("1.125");
  const updated = accepted(await actual.mutateCompetitionTemplate(admin, save("update", { templateId: created.templateId,
    expectedVersion: 1, settings: next }), db.firestore));
  assert.equal(updated.version, 2);
  assert.deepEqual((await actual.readCompetitionTemplate(admin, created.templateId, 2, db.firestore)).template.settings, next);
  const deleted = accepted(await actual.mutateCompetitionTemplate(admin, { action: "DELETE_TEMPLATE", commandId: "delete",
    templateId: created.templateId, expectedVersion: 2 }, db.firestore));
  assert.deepEqual(deleted.current, { state: "DELETED", version: 3 });
  const tombstone = db.getDocument(templatePath(created.templateId))!;
  assert.deepEqual(Object.keys(tombstone).sort(), ["acceptedAt", "agencyId", "id", "schemaVersion", "state", "updatedByUserId", "version"]);
  assert.equal(tombstone.settings, undefined);
  assert.equal(tombstone.name, undefined);
  assert.deepEqual((await actual.readCompetitionTemplates(admin, db.firestore)).templates, []);
  await assert.rejects(actual.readCompetitionTemplate(admin, created.templateId, 3, db.firestore), reasonIs("CONFLICT"));
});

test("accepted old create/update/Delete replays reconcile Deleted without retaining configuration or resurrecting", async () => {
  const db = fixture(), actual = await templates, create = save("original-create");
  const first = accepted(await actual.mutateCompetitionTemplate(admin, create, db.firestore));
  const update = save("original-update", { templateId: first.templateId, expectedVersion: 1, settings: settings("4") });
  accepted(await actual.mutateCompetitionTemplate(admin, update, db.firestore));
  const remove: TemplateCommand = { action: "DELETE_TEMPLATE", templateId: first.templateId, expectedVersion: 2, commandId: "original-delete" };
  accepted(await actual.mutateCompetitionTemplate(admin, remove, db.firestore));
  const before = db.entries();
  for (const [command, originalVersion] of [[create, 1], [update, 2], [remove, 3]] as const) {
    const replay = accepted(await actual.mutateCompetitionTemplate(admin, command, db.firestore));
    assert.equal(replay.replayed, true);
    assert.equal(replay.templateId, first.templateId);
    assert.equal(replay.version, originalVersion);
    assert.deepEqual(replay.current, { state: "DELETED", version: 3 });
  }
  assert.deepEqual(db.entries(), before);
  for (const collection of ["competitionTemplateRequests", "competitionTemplateAudit"])
    for (const record of db.documents(`${agencyPath}/${collection}`)) {
      assert.equal(record.value.settings, undefined);
      assert.equal(record.value.name, undefined);
      const result = record.value.result as Record<string, unknown>;
      assert.equal(result.settings, undefined);
      assert.equal(result.name, undefined);
    }
});

test("concurrent identical creates have one identity and receipt; changed payload under that command conflicts", async () => {
  const db = fixture(), actual = await templates, command = save("same-create");
  const results = await Promise.all([actual.mutateCompetitionTemplate(admin, command, db.firestore), actual.mutateCompetitionTemplate(admin, command, db.firestore)]);
  const first = accepted(results[0]), second = accepted(results[1]);
  assert.equal(first.templateId, second.templateId);
  assert.equal(results.filter(result => result.ok && !result.replayed).length, 1);
  assert.equal(db.documents(`${agencyPath}/competitionTemplates`).length, 1);
  assert.equal(db.documents(`${agencyPath}/competitionTemplateRequests`).length, 1);
  assert.equal(db.documents(`${agencyPath}/competitionTemplateAudit`).length, 1);
  const before = db.entries();
  await assert.rejects(actual.mutateCompetitionTemplate(admin, { ...command, name: "Different payload" }, db.firestore), reasonIs("CONFLICT"));
  assert.deepEqual(db.entries(), before);
});

test("stale update/Delete retain original known rejection and cannot overwrite or reuse a deleted identity", async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  accepted(await actual.mutateCompetitionTemplate(admin, save("update", { templateId: first.templateId, expectedVersion: 1, settings: settings("2") }), db.firestore));
  const staleSave = save("stale-save", { templateId: first.templateId, expectedVersion: 1, settings: settings("99") });
  const staleDelete: TemplateCommand = { action: "DELETE_TEMPLATE", commandId: "stale-delete", templateId: first.templateId, expectedVersion: 1 };
  rejected(await actual.mutateCompetitionTemplate(admin, staleSave, db.firestore), "CONFLICT");
  rejected(await actual.mutateCompetitionTemplate(admin, staleDelete, db.firestore), "CONFLICT");
  assert.equal((db.getDocument(templatePath(first.templateId))!.settings as CompetitionTemplateSettings).metrics[0].points, "2");
  const beforeReplay = db.entries();
  rejected(await actual.mutateCompetitionTemplate(admin, staleSave, db.firestore), "CONFLICT");
  rejected(await actual.mutateCompetitionTemplate(admin, staleDelete, db.firestore), "CONFLICT");
  assert.deepEqual(db.entries(), beforeReplay);
  accepted(await actual.mutateCompetitionTemplate(admin, { action: "DELETE_TEMPLATE", commandId: "delete", templateId: first.templateId, expectedVersion: 2 }, db.firestore));
  rejected(await actual.mutateCompetitionTemplate(admin, save("reuse-deleted", { templateId: first.templateId, expectedVersion: 3 }), db.firestore), "CONFLICT");
  const replacement = accepted(await actual.mutateCompetitionTemplate(admin, save("same-name-new-template"), db.firestore));
  assert.notEqual(replacement.templateId, first.templateId);
  assert.equal(replacement.version, 1);
  assert.equal(db.getDocument(templatePath(first.templateId))!.state, "DELETED");
});

test("concurrent update and Delete permit one expected-version winner", async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  const results = await Promise.all([
    actual.mutateCompetitionTemplate(admin, save("racing-update", { templateId: first.templateId, expectedVersion: 1, settings: settings("7") }), db.firestore),
    actual.mutateCompetitionTemplate(admin, { action: "DELETE_TEMPLATE", commandId: "racing-delete", templateId: first.templateId, expectedVersion: 1 }, db.firestore),
  ]);
  assert.equal(results.filter(result => result.ok).length, 1);
  assert.equal(results.filter(result => !result.ok && result.reason === "CONFLICT").length, 1);
  assert.equal(db.getDocument(templatePath(first.templateId))!.version, 2);
});

test("template list is metadata only and failed reads never masquerade as an empty list", async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  const list = await actual.readCompetitionTemplates(admin, db.firestore);
  assert.deepEqual(list, { agencyId, userId: admin.userId, templates: [{ id: first.templateId, name: "Weekly activity", version: 1 }] });
  db.failedReadPrefixes.add(`${agencyPath}/competitionTemplates`);
  await assert.rejects(actual.readCompetitionTemplates(admin, db.firestore), /SYNTHETIC_READ_FAILURE/);
  await assert.rejects(actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore), /SYNTHETIC_READ_FAILURE/);
});

test("fresh copies use current eligible same-agency Reps and the authoritative Chicago week", async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  const laterRep = addRep(db, "later-rep", "Another eligible Rep");
  addRep(db, "inactive-rep", "Inactive Rep", { lifecycle: "INACTIVE" });
  addRep(db, "foreign-rep", "Foreign Rep", { agency: "another-agency" });
  const cases = [
    ["2026-11-02T05:30:00Z", "2026-11-01", "2026-10-26", "2026-11-01"],
    ["2026-11-02T06:30:00Z", "2026-11-02", "2026-11-02", "2026-11-08"],
    ["2027-01-01T18:00:00Z", "2027-01-01", "2026-12-28", "2027-01-03"],
  ];
  for (const [time, today, startDate, endDate] of cases) {
    db.setTime(time);
    const copy = await actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore);
    assert.equal(copy.today, today);
    assert.deepEqual(copy.currentWeek, { startDate, endDate });
    assert.deepEqual(copy.eligibleReps.map(rep => rep.id).sort(), [laterRep, repId].sort());
    assert.deepEqual(copy.template.settings, settings());
    assert.deepEqual(Object.keys(copy.template.settings).sort(), ["metrics", "pyramidBonusEnabled"]);
  }
  const rep = db.getDocument(`zpeOperationalReps/${laterRep}`)!;
  db.put(`zpeOperationalReps/${laterRep}`, { ...rep, lifecycleStatus: "INACTIVE" });
  assert.deepEqual((await actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore)).eligibleReps.map(rep => rep.id), [repId]);
});

test("a changed template version cannot silently substitute for the requested fresh copy", async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  accepted(await actual.mutateCompetitionTemplate(admin, save("update", { templateId: first.templateId, expectedVersion: 1, settings: settings("9") }), db.firestore));
  await assert.rejects(actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore), reasonIs("CONFLICT"));
  assert.equal((await actual.readCompetitionTemplate(admin, first.templateId, 2, db.firestore)).template.settings.metrics[0].points, "9");
  await assert.rejects(actual.readCompetitionTemplate(admin, "missing-template", 1, db.firestore), reasonIs("NOT_FOUND"));
});

for (const action of ["update", "delete"] as const) test(`a concurrent ${action} prevents a stale complete copy`, async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  let injected = false;
  // The shared fixture's commit hook covers writes only. Keep this read-only
  // adapter local so its ordinary snapshot/version check can exercise the race.
  const racingRead = {
    collection: db.collection.bind(db), doc: db.doc.bind(db),
    runTransaction: <T>(callback: (tx: Transaction) => Promise<T>) => db.firestore.runTransaction(async tx => {
      const copy = await callback(tx);
      if (!injected) {
        injected = true;
        const command = action === "update" ? save("racing-update", { templateId: first.templateId, expectedVersion: 1, settings: settings("6") }) :
          { action: "DELETE_TEMPLATE" as const, commandId: "racing-delete", templateId: first.templateId, expectedVersion: 1 };
        accepted(await actual.mutateCompetitionTemplate(admin, command, db.firestore));
      }
      return copy;
    }),
  } as unknown as Firestore;
  await assert.rejects(actual.readCompetitionTemplate(admin, first.templateId, 1, racingRead), reasonIs("CONFLICT"));
  assert.equal(injected, true);
  assert.ok(db.attempts.some(attempt => attempt.conflicted && attempt.conflictReadPaths.includes(templatePath(first.templateId))));
});

test("a fully copied draft activates and scores only fresh custom counts after its template is deleted", async () => {
  const db = fixture(), actual = await templates, competition = await competitions;
  const sourceSettings = settings();
  sourceSettings.metrics[1] = { ...sourceSettings.metrics[1], enabled: true, showOnBoard: true };
  const source = await savedContest(db, "source-with-counts", definition(sourceSettings));
  const sourceActivation = await competition.mutateCompetition(admin, { action: "ACTIVATE", contestId: source.id,
    commandId: "activate-source", expectedVersion: source.version }, db.firestore, db.time.toDate());
  assert.ok(sourceActivation.ok);
  const sourceCount = await competition.mutateCompetitionCounts(admin, { action: "SAVE_COUNTS", contestId: source.id,
    definitionVersion: source.version, commandId: "old-source-count", repId, dateKey: "2026-10-26",
    counts: { appointments: 99 }, expectedVersion: null }, db.firestore, db.time.toDate());
  assert.ok(sourceCount.ok);
  const first = accepted(await actual.mutateCompetitionTemplate(admin, { action: "SAVE_RULES_AS_TEMPLATE", name: "Source rules",
    commandId: "copy-source-rules", contestId: source.id, expectedContestVersion: sourceActivation.version }, db.firestore));
  const copy = await actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore);
  const copiedDefinition = definition(copy.template.settings);
  copiedDefinition.metrics = copiedDefinition.metrics.map(rule => rule.kind === "CUSTOM" ? { ...rule, id: "fresh-copied-appointments" } : rule);
  accepted(await actual.mutateCompetitionTemplate(admin, { action: "DELETE_TEMPLATE", commandId: "delete", templateId: first.templateId, expectedVersion: 1 }, db.firestore));
  db.failedReadPrefixes.add(`${agencyPath}/competitionTemplates`);
  await competition.mutateCompetition(admin, { action: "DEACTIVATE", contestId: source.id, commandId: "deactivate-source",
    expectedVersion: sourceActivation.version }, db.firestore, db.time.toDate());
  const result = await savedContest(db, "independent-copy", copiedDefinition);
  assert.equal(result.version, 1);
  assert.deepEqual(db.getDocument(`${agencyPath}/competitions/${result.id}`)!.definition, copiedDefinition);
  const activation = await competition.mutateCompetition(admin, { action: "ACTIVATE", contestId: result.id,
    commandId: "activate-independent-copy", expectedVersion: result.version }, db.firestore, db.time.toDate());
  assert.ok(activation.ok);
  // A later accepted correction in the old contest must not leak through the shared input journal.
  await competition.mutateCompetitionCounts(admin, { action: "SAVE_COUNTS", contestId: source.id,
    definitionVersion: source.version, commandId: "old-source-correction", repId, dateKey: "2026-10-26",
    counts: { appointments: 100 }, expectedVersion: sourceCount.row.version }, db.firestore, db.time.toDate());
  const empty = await competition.readCompetitionLeaderboard(admin, "current", repId, db.firestore, db.time.toDate());
  assert.equal(empty.current!.summary.id, result.id);
  assert.deepEqual(empty.current!.board.rows[0].total, { numerator: "0", denominator: "1" });
  await assert.rejects(competition.mutateCompetitionCounts(admin, { action: "SAVE_COUNTS", contestId: result.id,
    definitionVersion: result.version, commandId: "reject-old-field-id", repId, dateKey: "2026-10-26",
    counts: { appointments: 7 }, expectedVersion: null }, db.firestore, db.time.toDate()), reasonIs("INVALID"));
  const savedCount = await competition.mutateCompetitionCounts(admin, { action: "SAVE_COUNTS", contestId: result.id,
    definitionVersion: result.version, commandId: "new-copy-count", repId, dateKey: "2026-10-26",
    counts: { "fresh-copied-appointments": 3 }, expectedVersion: null }, db.firestore, db.time.toDate());
  assert.ok(savedCount.ok);
  const activity = await competition.readCompetitionActivity(admin, "2026-10", repId, db.firestore, db.time.toDate());
  assert.deepEqual(activity.rows.find(row => row.contestId === result.id)!.counts, { "fresh-copied-appointments": 3 });
  assert.deepEqual(activity.rows.find(row => row.contestId === source.id)!.counts, { appointments: 100 });
  assert.deepEqual(activity.contests.find(contest => contest.id === result.id)!.fields.map(field => field.id), ["fresh-copied-appointments"]);
  const scored = await competition.readCompetitionLeaderboard(admin, "current", repId, db.firestore, db.time.toDate());
  assert.equal(scored.current!.summary.id, result.id);
  assert.equal(scored.current!.board.hasAcceptedInputs, true);
  assert.deepEqual(scored.current!.board.rows[0].total, { numerator: "51", denominator: "2" });
  assert.equal(scored.current!.board.rows[0].metricTotals["fresh-copied-appointments"], 3);
  assert.equal(scored.current!.board.rows[0].metricTotals.appointments, undefined);
  assert.equal(scored.current!.breakdown!.days[0].contributions.find(item => item.metricRuleId === "fresh-copied-appointments")!.quantity, 3);
  assert.deepEqual(copy.template.settings, sourceSettings);
  assert.equal(db.getDocument(templatePath(first.templateId))!.state, "DELETED");
  assert.equal(db.failedReadPrefixes.has(`${agencyPath}/competitionTemplates`), true);
});

test("Rep and forged cross-agency actors cannot read, copy, mutate or replay template receipts", async () => {
  const db = fixture(), actual = await templates, command = save("accepted-create");
  const first = accepted(await actual.mutateCompetitionTemplate(admin, command, db.firestore));
  for (const actor of [repActor, { ...admin, agencyId: "foreign-agency" }]) {
    const before = db.entries();
    await assert.rejects(actual.readCompetitionTemplates(actor, db.firestore), reasonIs("FORBIDDEN"));
    await assert.rejects(actual.readCompetitionTemplate(actor, first.templateId, 1, db.firestore), reasonIs("FORBIDDEN"));
    await assert.rejects(actual.mutateCompetitionTemplate(actor, save("denied-new"), db.firestore), reasonIs("FORBIDDEN"));
    await assert.rejects(actual.mutateCompetitionTemplate(actor, command, db.firestore), reasonIs("FORBIDDEN"));
    assert.deepEqual(db.entries(), before);
  }
});

test("current assignment authority is checked before replaying an accepted receipt", async () => {
  const db = fixture(), actual = await templates, command = save("accepted-create");
  const first = accepted(await actual.mutateCompetitionTemplate(admin, command, db.firestore));
  const path = `zpeAgencySetupRoleAssignments/${admin.userId}`, assignment = db.getDocument(path)!;
  db.put(path, { ...assignment, status: "INACTIVE" });
  const before = db.entries();
  await assert.rejects(actual.mutateCompetitionTemplate(admin, command, db.firestore), reasonIs("FORBIDDEN"));
  await assert.rejects(actual.readCompetitionTemplates(admin, db.firestore), reasonIs("FORBIDDEN"));
  await assert.rejects(actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore), reasonIs("FORBIDDEN"));
  assert.deepEqual(db.entries(), before);
});

test("create failure atomically rolls back settings, receipt, audit and the administrative history marker", async () => {
  const db = fixture(), actual = await templates, before = db.entries();
  db.failCommitPrefix = `${agencyPath}/competitionTemplateAudit`;
  await assert.rejects(actual.mutateCompetitionTemplate(admin, save("failed-create"), db.firestore), /SYNTHETIC_ATOMIC_COMMIT_FAILURE/);
  assert.deepEqual(db.entries(), before);
});

test("Delete failure leaves the available template and all recovery records unchanged", async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  const before = db.entries();
  db.failCommitPrefix = `${agencyPath}/competitionTemplateAudit`;
  await assert.rejects(actual.mutateCompetitionTemplate(admin, { action: "DELETE_TEMPLATE", commandId: "failed-delete",
    templateId: first.templateId, expectedVersion: 1 }, db.firestore), /SYNTHETIC_ATOMIC_COMMIT_FAILURE/);
  assert.deepEqual(db.entries(), before);
  db.failCommitPrefix = null;
  assert.equal((await actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore)).template.version, 1);
});

test("template-only work never writes scoring facts, epochs, competitions or operational competition-history markers", async () => {
  const db = fixture(), actual = await templates;
  const first = accepted(await actual.mutateCompetitionTemplate(admin, save("create"), db.firestore));
  await actual.readCompetitionTemplate(admin, first.templateId, 1, db.firestore);
  accepted(await actual.mutateCompetitionTemplate(admin, save("update", { templateId: first.templateId, expectedVersion: 1, settings: settings("2") }), db.firestore));
  accepted(await actual.mutateCompetitionTemplate(admin, { action: "DELETE_TEMPLATE", commandId: "delete", templateId: first.templateId, expectedVersion: 2 }, db.firestore));
  const allowed = [`${agencyPath}/competitionTemplates/`, `${agencyPath}/competitionTemplateRequests/`, `${agencyPath}/competitionTemplateAudit/`];
  for (const attempt of db.attempts) for (const path of attempt.writePaths)
    assert.ok(path === `zpeOperationalUsers/${admin.userId}` || allowed.some(prefix => path.startsWith(prefix)), `Unexpected template write: ${path}`);
  for (const collection of ["competitionInputJournal", "competitionState", "competitions", "competitionRequests", "competitionAudit"])
    assert.deepEqual(db.documents(`${agencyPath}/${collection}`), []);
  assert.equal(db.getDocument(`zpeOperationalUsers/${admin.userId}`)!.hasAdministrativeHistory, true);
  assert.equal(db.getDocument(`zpeOperationalUsers/${admin.userId}`)!.hasCompetitionHistory, undefined);
  assert.equal(db.getDocument(`zpeOperationalReps/${repId}`)!.hasCompetitionHistory, undefined);
});

test("Save rules as template resolves saved draft settings and its accepted replay no longer depends on the source", async () => {
  const db = fixture(), actual = await templates, source = await savedContest(db);
  const command: TemplateCommand = { action: "SAVE_RULES_AS_TEMPLATE", commandId: "copy-draft", name: "Draft rules", contestId: source.id, expectedContestVersion: 1 };
  const copied = accepted(await actual.mutateCompetitionTemplate(admin, command, db.firestore));
  assert.deepEqual((await actual.readCompetitionTemplate(admin, copied.templateId, 1, db.firestore)).template.settings, settings());
  const changed = definition(settings("5"));
  await (await competitions).mutateCompetition(admin, { action: "SAVE_DRAFT", contestId: source.id, commandId: "change-source", expectedVersion: 1, definition: changed }, db.firestore, db.time.toDate());
  rejected(await actual.mutateCompetitionTemplate(admin, { ...command, commandId: "stale-source-copy" }, db.firestore), "CONFLICT");
  db.failedReadPrefixes.add(`${agencyPath}/competitions/${source.id}`);
  const replay = accepted(await actual.mutateCompetitionTemplate(admin, command, db.firestore));
  assert.equal(replay.templateId, copied.templateId);
  assert.equal(replay.replayed, true);
  assert.equal((await actual.readCompetitionTemplate(admin, copied.templateId, 1, db.firestore)).template.settings.metrics[0].points, "0.25");
});

test("Save rules as template copies the accepted Active scoring revision instead of original activation settings", async () => {
  const db = fixture(), actual = await templates, competition = await competitions, source = await savedContest(db);
  const activated = await competition.mutateCompetition(admin, { action: "ACTIVATE", contestId: source.id,
    commandId: "activate", expectedVersion: 1 }, db.firestore, db.time.toDate());
  assert.ok(activated.ok);
  const revised = definition(settings("3.75"));
  const preview = await competition.previewCompetitionScoring(admin, { action: "PREVIEW_SCORING", contestId: source.id,
    expectedVersion: activated.version, definition: revised }, db.firestore, db.time.toDate());
  const revision = await competition.mutateCompetition(admin, { action: "SAVE_SCORING", contestId: source.id,
    commandId: "accepted-rule-change", expectedVersion: activated.version, definition: revised, previewToken: preview.previewToken }, db.firestore, db.time.toDate());
  assert.ok(revision.ok);
  const command: TemplateCommand = { action: "SAVE_RULES_AS_TEMPLATE", commandId: "copy-active", name: "Active rules",
    contestId: source.id, expectedContestVersion: revision.version };
  const copied = accepted(await actual.mutateCompetitionTemplate(admin, command, db.firestore));
  assert.deepEqual((await actual.readCompetitionTemplate(admin, copied.templateId, 1, db.firestore)).template.settings, settings("3.75"));
  assert.equal(((db.getDocument(`${agencyPath}/competitions/${source.id}`)!.definition as CompetitionDefinition).metrics[0].points), "0.25");
  assert.equal(db.documents(`${agencyPath}/competitionInputJournal`).filter(record => record.value.kind === "SCORING_RULES").length, 1);
});

test("Save rules as template copies preserved finalized rules without copying a result or mutating source history", async () => {
  const db = fixture(), actual = await templates, competition = await competitions, source = await savedContest(db, "finalized-source", definition(settings("6")));
  const activated = await competition.mutateCompetition(admin, { action: "ACTIVATE", contestId: source.id,
    commandId: "activate-finalized-source", expectedVersion: 1 }, db.firestore, db.time.toDate());
  assert.ok(activated.ok);
  db.setTime("2026-10-31T17:00:00Z");
  const finalized = await competition.mutateCompetition(admin, { action: "FINALIZE", contestId: source.id,
    commandId: "finalize-source", expectedVersion: activated.version }, db.firestore, db.time.toDate());
  assert.ok(finalized.ok);
  const sourceBefore = db.getDocument(`${agencyPath}/competitions/${source.id}`);
  const chunksBefore = db.documents(`${agencyPath}/competitions/${source.id}/resultChunks`);
  const copied = accepted(await actual.mutateCompetitionTemplate(admin, { action: "SAVE_RULES_AS_TEMPLATE", commandId: "copy-finalized",
    name: "Final rules", contestId: source.id, expectedContestVersion: finalized.version }, db.firestore));
  const template = db.getDocument(templatePath(copied.templateId))!;
  assert.deepEqual(template.settings, settings("6"));
  for (const field of ["definition", "result", "activation", "participantRepIds", "goals", "scores", "ranks", "baselines", "contestId"])
    assert.equal(template[field], undefined, `Template retained ${field}`);
  assert.deepEqual(db.getDocument(`${agencyPath}/competitions/${source.id}`), sourceBefore);
  assert.deepEqual(db.documents(`${agencyPath}/competitions/${source.id}/resultChunks`), chunksBefore);
});

test("failed source reads and unsupported settings cannot save partial templates or contaminate the input journal", async () => {
  const db = fixture(), actual = await templates, source = await savedContest(db);
  db.failedReadPrefixes.add(`${agencyPath}/competitions/${source.id}`);
  const before = db.entries();
  await assert.rejects(actual.mutateCompetitionTemplate(admin, { action: "SAVE_RULES_AS_TEMPLATE", commandId: "unavailable-source",
    name: "Unavailable source", contestId: source.id, expectedContestVersion: 1 }, db.firestore), /SYNTHETIC_READ_FAILURE/);
  assert.deepEqual(db.entries(), before);
  db.failedReadPrefixes.clear();
  const invalid = save("unsupported-metric");
  await assert.rejects(actual.mutateCompetitionTemplate(admin, { ...invalid, settings: {
    ...invalid.settings, metrics: [{ ...invalid.settings.metrics[0], metricId: "SOLD_ALLSTATE_PREMIUM" }],
  } }, db.firestore), reasonIs("INVALID"));
  await assert.rejects(actual.mutateCompetitionTemplate(admin, { action: "SAVE_RULES_AS_TEMPLATE", commandId: "forged-rules",
    name: "Forged", contestId: source.id, expectedContestVersion: 1, settings: settings("999") }, db.firestore), reasonIs("INVALID"));
  assert.deepEqual(db.entries(), before);
  assert.deepEqual(db.documents(`${agencyPath}/competitionTemplates`), []);
});
test("copied source settings and template name are budgeted together before any preset write", async () => {
  const db = fixture(), actual = await templates;
  const config = settings(); config.metrics[1].definition = "d".repeat(30_000);
  const source = await savedContest(db, "large-source", definition(config));
  const result = await actual.mutateCompetitionTemplate(admin, { action: "SAVE_RULES_AS_TEMPLATE", commandId: "large-copy",
    name: "n".repeat(790 * 1024), contestId: source.id, expectedContestVersion: source.version }, db.firestore);
  rejected(result, "INVALID");
  assert.deepEqual(db.documents(`${agencyPath}/competitionTemplates`), []);
  assert.equal(db.documents(`${agencyPath}/competitionTemplateRequests`).length, 1);
});
