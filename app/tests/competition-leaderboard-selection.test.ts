import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { CompetitionDefinition } from "../src/competition/domain";
import type { CompetitionActor } from "../src/server/competition/service";
import { providerBindingDocumentId, reservationDocumentId } from "../src/server/agency-setup/domain";
import { competitionWeekWindow, previousCompetitionWeek } from "../src/competition/periods";
import { CompetitionFirestore, type SyntheticDocument } from "./helpers/competition-firestore";
const requireForTest = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? compiledModules + delimiter + process.env.NODE_PATH : compiledModules;
(requireForTest("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const service = import("../src/server/competition/service");
const agencyId = "competition-fixture-agency", repId = "competition-fixture-rep", userId = "competition-fixture-user";
const agencyPath = `zpeAgencies/${agencyId}`;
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

test("civil competition weeks keep Monday-Sunday across DST and month/year boundaries", () => {
  for (const [today,startDate,endDate] of [
    ["2026-11-01","2026-10-26","2026-11-01"], ["2026-11-02","2026-11-02","2026-11-08"],
    ["2027-01-01","2026-12-28","2027-01-03"], ["2026-03-08","2026-03-02","2026-03-08"],
  ]) assert.deepEqual(competitionWeekWindow(today), {startDate,endDate});
  assert.deepEqual(previousCompetitionWeek("2026-11-03"),{startDate:"2026-10-26",endDate:"2026-11-01"});
  assert.deepEqual(previousCompetitionWeek("2027-01-04"),{startDate:"2026-12-28",endDate:"2027-01-03"});
  assert.throws(()=>competitionWeekWindow("2026-02-30"));
});
test("Current never substitutes an upcoming, awaiting, draft or finalized competition",async()=>{
  const db=fixture(),actual=await service;
  const ended=await saveAndActivate(db,definition({endDate:"2026-10-26"}),"ended");
  db.setTime("2026-10-27T18:00:00Z");
  assert.equal((await actual.readCompetitionLeaderboard(admin,"current",undefined,db.firestore,db.time.toDate())).current,null);
  assert.equal((await actual.readCompetitions(admin,undefined,undefined,db.firestore,db.time.toDate())).selected!.summary.state,"AWAITING_FINALIZATION");
  await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:ended.id,commandId:"ended-final",expectedVersion:ended.version},db.firestore,db.time.toDate());
  await saveAndActivate(db,definition({startDate:"2026-11-02",endDate:"2026-11-08"}),"upcoming");
  await actual.mutateCompetition(admin,{action:"SAVE_DRAFT",contestId:"draft",commandId:"draft",expectedVersion:null,definition:definition()},db.firestore,db.time.toDate());
  const current=await actual.readCompetitionLeaderboard(admin,"current",undefined,db.firestore,db.time.toDate());
  assert.equal(current.current,null);assert.deepEqual(current.results,[]);assert.deepEqual(current.pending,[]);
  assert.equal(current.window,null);
});
test("Last week preserves every whole result and separates real pending results from drafts and cancellations",async()=>{
  const db=fixture(),actual=await service;
  db.setTime("2026-10-20T18:00:00Z");
  const cross=await saveAndActivate(db,definition({startDate:"2026-10-20",endDate:"2026-10-26"}),"cross-week");
  db.setTime("2026-10-27T18:00:00Z");
  await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:cross.id,commandId:"cross-final",expectedVersion:cross.version},db.firestore,db.time.toDate());
  const second=await saveAndActivate(db,definition({startDate:"2026-10-27",endDate:"2026-10-28"}),"second");
  db.setTime("2026-10-29T18:00:00Z");
  await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:second.id,commandId:"second-final",expectedVersion:second.version},db.firestore,db.time.toDate());
  await saveAndActivate(db,definition({startDate:"2026-10-29",endDate:"2026-10-30"}),"pending");
  db.setTime("2026-10-31T18:00:00Z");
  const cancelled=await saveAndActivate(db,definition({startDate:"2026-10-31",endDate:"2026-11-01"}),"cancelled");
  await actual.mutateCompetition(admin,{action:"DEACTIVATE",contestId:cancelled.id,commandId:"cancelled-deactivate",expectedVersion:cancelled.version},db.firestore,db.time.toDate());
  await actual.mutateCompetition(admin,{action:"SAVE_DRAFT",contestId:"never-activated",commandId:"never-draft",expectedVersion:null,definition:definition({startDate:"2026-11-01",endDate:"2026-11-01"})},db.firestore,db.time.toDate());
  db.setTime("2026-11-02T18:00:00Z");await saveAndActivate(db,definition({startDate:"2026-11-02",endDate:"2026-11-08"}),"current");
  db.setTime("2026-11-03T18:00:00Z");
  const before=db.committedWriteCount,result=await actual.readCompetitionLeaderboard(admin,"last-week",undefined,db.firestore,db.time.toDate());
  assert.deepEqual(result.window,{startDate:"2026-10-26",endDate:"2026-11-01"});
  assert.deepEqual(result.results.map(detail=>detail.summary.id),["cross-week","second"]);
  assert.equal(result.results[0].summary.startDate,"2026-10-20");
  assert.ok(result.results.every(detail=>detail.result&&detail.summary.state==="FINALIZED"&&detail.board.rows[0].total.numerator==="0"));
  assert.deepEqual(result.pending.map(summary=>summary.id),["pending"]);assert.equal(result.pending[0].canFinalize,true);
  assert.equal(db.committedWriteCount,before);
  const current=await actual.readCompetitionLeaderboard(admin,"current",undefined,db.firestore,db.time.toDate());
  assert.equal(current.current!.summary.id,"current");assert.equal(current.current!.summary.canFinalize,false);
  db.failedReadPrefixes.add(`${agencyPath}/competitions/cross-week/resultChunks`);
  await assert.rejects(actual.readCompetitionLeaderboard(admin,"last-week",undefined,db.firestore,db.time.toDate()));
});
test("last-week has no older result fallback and honors the provider snapshot agency day",async()=>{
  const db=fixture(),actual=await service,contest=await saveAndActivate(db,definition({endDate:"2026-10-26"}));
  db.setTime("2026-10-27T18:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"final",expectedVersion:contest.version},db.firestore,db.time.toDate());
  db.setTime("2026-11-10T01:00:00Z");
  const result=await actual.readCompetitionLeaderboard(admin,"last-week",undefined,db.firestore,new Date("2026-10-26T12:00:00Z"));
  assert.equal(result.today,"2026-11-09");assert.deepEqual(result.window,{startDate:"2026-11-02",endDate:"2026-11-08"});assert.deepEqual(result.results,[]);assert.deepEqual(result.pending,[]);
});
test("Last week includes both end-date boundaries and excludes adjacent finalized dates",async()=>{
  const actual=await service;
  for(const [end,expected] of [["2026-10-25",false],["2026-10-26",true],["2026-11-01",true],["2026-11-02",false]] as const){
    const db=fixture();db.setTime(end+"T14:00:00Z");
    const contest=await saveAndActivate(db,definition({startDate:end,endDate:end}));
    const next=new Date(Date.parse(end+"T18:01:00Z")+86_400_000);db.setTime(next);
    await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"boundary-final",expectedVersion:contest.version},db.firestore,db.time.toDate());
    db.setTime("2026-11-03T20:00:00Z");
    assert.equal((await actual.readCompetitionLeaderboard(admin,"last-week",undefined,db.firestore,db.time.toDate())).results.length,expected?1:0,end);
  }
});

function addReaderRep(db: CompetitionFirestore, suffix: string) {
  const id = `competition-${suffix}-rep`, readerUserId = `competition-${suffix}-user`;
  const mappingId = `competition-${suffix}-mapping`;
  const actor: CompetitionActor = { role: "REP", userId: readerUserId, agencyId,
    providerUid: `competition-${suffix}-provider`, approvedEmail: `competition-${suffix}@example.com`,
    authTimeSeconds: repActor.authTimeSeconds };
  db.put(`zpeOperationalUsers/${readerUserId}`, { agencyId, providerUid: actor.providerUid,
    approvedEmail: actor.approvedEmail, verifiedEmail: actor.approvedEmail, displayName: `Fixture ${suffix}`,
    role: "REP", status: "ACTIVE", operationalStatus: "OPERATIONAL", draft: false,
    accessSetting: "READY_FOR_FIRST_SIGN_IN", setupVersion: 1, emailVerified: true,
    repParticipation: false, repId: id, mappingId });
  db.put(`zpeAgencySetupRoleAssignments/${readerUserId}`, { userId: readerUserId, agencyId,
    roleId: "REP", status: "ACTIVE", templateVersion: 2 });
  db.put(`zpeAgencySetupProviderBindings/${providerBindingDocumentId(actor.providerUid)}`, {
    userId: readerUserId, agencyId, providerUid: actor.providerUid, canonicalEmail: actor.approvedEmail });
  db.put(`zpeAgencySetupEmailReservations/${reservationDocumentId(actor.approvedEmail)}`, {
    userId: readerUserId, agencyId, canonicalEmail: actor.approvedEmail, status: "RESERVED" });
  db.put(`zpeOperationalReps/${id}`, { agencyId, displayName: `Fixture ${suffix}`, hireDate: "2026-01-01",
    lifecycleStatus: "ACTIVE", operationalStatus: "OPERATIONAL" });
  db.put(`zpeOperationalUserRepMappings/${mappingId}`, { agencyId, userId: readerUserId,
    repId: id, status: "ACTIVE", active: true, primary: true });
  db.put(`${agencyPath}/performanceAssignments/${id}`, { agencyId, repId: id, version: 1,
    history: [{ effectiveMonth: "2026-01", value: "executive-service-manager" }] });
  return { actor, repId: id };
}

test("nonparticipant Rep and non-Rep Admin read every preserved result with shared standings but no other-Rep daily data", async () => {
  const db = fixture(), actual = await service;
  const entrant = addReaderRep(db, "entrant"), reader = addReaderRep(db, "reader");
  const rule = { id: "appointments", kind: "CUSTOM" as const, name: "Appointments", definition: "Appointments set",
    mode: "UNIT" as const, points: "10", multiplier: "1", factor: "1", enabled: true, showOnBoard: true };
  const first = await saveAndActivate(db, definition({ endDate: "2026-10-26", participantRepIds: [repId, entrant.repId], metrics: [rule] }), "old-final");
  for (const [target, quantity] of [[repId, 2], [entrant.repId, 3]] as const) {
    await actual.mutateCompetitionCounts(admin, { action: "SAVE_COUNTS", contestId: first.id,
      definitionVersion: first.definitionVersion, commandId: `counts-${target}`, repId: target,
      dateKey: "2026-10-26", counts: { appointments: quantity }, expectedVersion: null }, db.firestore, db.time.toDate());
  }
  db.setTime("2026-10-27T18:00:00Z");
  await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: first.id,
    commandId: "old-finalize", expectedVersion: first.version }, db.firestore, db.time.toDate());
  const second = await saveAndActivate(db, definition({ startDate: "2026-10-28", endDate: "2026-10-28" }), "new-final");
  db.setTime("2026-10-29T18:00:00Z");
  await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: second.id,
    commandId: "new-finalize", expectedVersion: second.version }, db.firestore, db.time.toDate());
  db.setTime("2026-11-03T18:00:00Z");
  // A later inactive entrant remains part of the already preserved historical board.
  const entrantPath = `zpeOperationalReps/${entrant.repId}`;
  db.put(entrantPath, { ...db.getDocument(entrantPath)!, lifecycleStatus: "INACTIVE", operationalStatus: "NON_OPERATIONAL" });
  const writeCount = db.committedWriteCount;
  const documentsBefore = db.entries();
  for (const actor of [reader.actor, admin]) {
    const snapshot = await actual.readCompetitions(actor, first.id, undefined, db.firestore, db.time.toDate());
    assert.deepEqual(snapshot.contests.filter(contest => contest.state === "FINALIZED").map(contest => contest.id), [second.id, first.id]);
    assert.equal(snapshot.ownRepId, actor.role === "ADMIN" ? null : reader.repId);
    assert.equal(snapshot.selected!.summary.state, "FINALIZED");
    assert.deepEqual(snapshot.selected!.board.rows.map(row => ({ id: row.repId, rank: row.rank, total: row.total, quantity: row.metricTotals.appointments })), [
      { id: entrant.repId, rank: 1, total: { numerator: "30", denominator: "1" }, quantity: 3 },
      { id: repId, rank: 2, total: { numerator: "20", denominator: "1" }, quantity: 2 },
    ]);
    assert.equal(snapshot.selected!.breakdown, null);
    assert.deepEqual(snapshot.selected!.goals, []);
    assert.ok(snapshot.selected!.result);
    assert.ok(snapshot.selected!.board.rows.every(row => !("days" in row)));
  }
  const own = await actual.readCompetitions(repActor, first.id, undefined, db.firestore, db.time.toDate());
  assert.equal(own.selected!.breakdown!.repId, repId);
  assert.equal(own.selected!.breakdown!.days[0].dateKey, "2026-10-26");
  const adminDetail = await actual.readCompetitions(admin, first.id, repId, db.firestore, db.time.toDate());
  assert.equal(adminDetail.selected!.breakdown!.repId, repId);
  await assert.rejects(actual.readCompetitions(reader.actor, first.id, repId, db.firestore, db.time.toDate()),
    (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error && error.reason === "FORBIDDEN"));
  assert.equal(db.committedWriteCount, writeCount);
  assert.deepEqual(db.entries(), documentsBefore, "Result reads must not mutate records or rewrite preserved standings.");
});

test("existing result readers still deny disabled, invalid-assignment and cross-agency identities", async () => {
  const actual = await service;
  for (const invalid of ["disabled", "assignment", "agency"] as const) {
    const db = fixture(), reader = addReaderRep(db, "reader");
    const contest = await saveAndActivate(db, definition({ endDate: "2026-10-26" }));
    db.setTime("2026-10-27T18:00:00Z");
    await actual.mutateCompetition(admin, { action: "FINALIZE", contestId: contest.id,
      commandId: "guard-finalize", expectedVersion: contest.version }, db.firestore, db.time.toDate());
    if (invalid === "disabled") {
      const path = `zpeOperationalUsers/${reader.actor.userId}`;
      db.put(path, { ...db.getDocument(path)!, status: "INACTIVE" });
    } else if (invalid === "assignment") {
      const path = `zpeAgencySetupRoleAssignments/${reader.actor.userId}`;
      db.put(path, { ...db.getDocument(path)!, templateVersion: 999 });
    }
    const actor = invalid === "agency" ? { ...reader.actor, agencyId: "foreign-agency" } : reader.actor;
    const before = db.committedWriteCount;
    await assert.rejects(actual.readCompetitions(actor, contest.id, undefined, db.firestore, db.time.toDate()),
      (error: unknown) => Boolean(error && typeof error === "object" && "reason" in error && error.reason === "FORBIDDEN"), invalid);
    assert.equal(db.committedWriteCount, before);
  }
});
