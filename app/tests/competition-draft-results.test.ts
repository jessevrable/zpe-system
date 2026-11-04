import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { CompetitionDefinition } from "../src/competition/domain";
import type { CompetitionActor } from "../src/server/competition/service";
import { providerBindingDocumentId, reservationDocumentId } from "../src/server/agency-setup/domain";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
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

const contestPath=(id="draft")=>`${agencyPath}/competitions/${id}`;
const guardPath=(id="draft")=>`${agencyPath}/deletedCompetitionDrafts/${id}`;
const reasonIs=(reason:string)=>(error:unknown)=>Boolean(error&&typeof error==="object"&&"reason" in error&&error.reason===reason);
const save=(commandId="save",expectedVersion:number|null=null,id="draft")=>({action:"SAVE_DRAFT" as const,contestId:id,commandId,expectedVersion,definition:definition()});
const remove=(commandId="delete",expectedVersion=1,id="draft")=>({action:"DELETE_DRAFT" as const,contestId:id,commandId,expectedVersion});
function nonparticipant(db:CompetitionFirestore):CompetitionActor {
  const actor={...repActor,userId:"nonparticipant-user",providerUid:"nonparticipant-provider",approvedEmail:"nonparticipant@example.com"};
  const rep="nonparticipant-rep",mapping="nonparticipant-mapping";
  db.put(`zpeOperationalUsers/${actor.userId}`,{...db.getDocument(`zpeOperationalUsers/${userId}`)!,providerUid:actor.providerUid,approvedEmail:actor.approvedEmail,verifiedEmail:actor.approvedEmail,repId:rep,mappingId:mapping});
  db.put(`zpeAgencySetupRoleAssignments/${actor.userId}`,{userId:actor.userId,agencyId,roleId:"REP",status:"ACTIVE",templateVersion:2});
  db.put(`zpeAgencySetupProviderBindings/${providerBindingDocumentId(actor.providerUid)}`,{userId:actor.userId,agencyId,providerUid:actor.providerUid,canonicalEmail:actor.approvedEmail});
  db.put(`zpeAgencySetupEmailReservations/${reservationDocumentId(actor.approvedEmail)}`,{userId:actor.userId,agencyId,canonicalEmail:actor.approvedEmail,status:"RESERVED"});
  db.put(`zpeOperationalReps/${rep}`,{...db.getDocument(`zpeOperationalReps/${repId}`)!});
  db.put(`zpeOperationalUserRepMappings/${mapping}`,{agencyId,userId:actor.userId,repId:rep,status:"ACTIVE",active:true,primary:true});
  return actor;
}

test("Delete removes only never-activated settings and preserves minimal guard, receipts, audit and identity history",async()=>{
  const db=fixture(),actual=await service;
  const first=await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  assert.deepEqual(first.current,{state:"AVAILABLE",version:1});
  db.put(`${agencyPath}/competitionTemplates/independent`,{state:"AVAILABLE",sourceContestId:"draft",settings:{points:"7"}});
  db.put(`${agencyPath}/competitionInputJournal/native`,{kind:"ACTIVITY",entityKey:repId+":2026-10-26",value:{calls:100}});
  const retainedTemplate=db.getDocument(`${agencyPath}/competitionTemplates/independent`),native=db.getDocument(`${agencyPath}/competitionInputJournal/native`);
  const deleted=await actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate());
  assert.deepEqual(deleted,{ok:true,contestId:"draft",version:2,replayed:false,current:{state:"DELETED",version:2}});
  assert.equal(db.getDocument(contestPath()),undefined);
  const guard=db.getDocument(guardPath())!;
  assert.deepEqual(Object.keys(guard).sort(),["schemaVersion","id","agencyId","state","version","actorUserId","commandId","fingerprint","acceptedAt"].sort());
  assert.equal(guard.state,"DELETED");assert.equal(guard.version,2);assert.equal(guard.actorUserId,admin.userId);
  assert.equal(db.documents(`${agencyPath}/competitionRequests`).length,2);assert.equal(db.documents(`${agencyPath}/competitionAudit`).length,2);
  assert.equal(db.getDocument(`zpeOperationalUsers/${admin.userId}`)!.hasCompetitionHistory,true);
  assert.equal(db.getDocument(`zpeOperationalUsers/${admin.userId}`)!.hasAdministrativeHistory,true);
  assert.deepEqual(db.getDocument(`${agencyPath}/competitionTemplates/independent`),retainedTemplate);
  assert.deepEqual(db.getDocument(`${agencyPath}/competitionInputJournal/native`),native);
  assert.deepEqual((await actual.readCompetitions(admin,undefined,undefined,db.firestore,db.time.toDate())).contests,[]);
  assert.deepEqual((await actual.readCompetitionResults(admin,db.firestore,db.time.toDate())).results,[]);
});

test("accepted original Save and Delete replays reconcile current terminal state without rewriting receipts",async()=>{
  const db=fixture(),actual=await service;
  await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  await actual.mutateCompetition(admin,save("update",1),db.firestore,db.time.toDate());
  assert.deepEqual((await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate())).current,{state:"AVAILABLE",version:2});
  await actual.mutateCompetition(admin,remove("delete",2),db.firestore,db.time.toDate());
  const before=db.entries();
  assert.deepEqual(await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate()),{ok:true,contestId:"draft",version:1,replayed:true,current:{state:"DELETED",version:3}});
  assert.deepEqual(await actual.mutateCompetition(admin,remove("delete",2),db.firestore,db.time.toDate()),{ok:true,contestId:"draft",version:3,replayed:true,current:{state:"DELETED",version:3}});
  assert.deepEqual(db.entries(),before);
});

test("a copied template and its accepted original receipt stay independent after source draft deletion",async()=>{
  const db=fixture(),actual=await service,templates=await import("../src/server/competition/template-service");
  await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  const command={action:"SAVE_RULES_AS_TEMPLATE",commandId:"copy-source",name:"Copied rules",contestId:"draft",expectedContestVersion:1};
  const copied=await templates.mutateCompetitionTemplate(admin,command,db.firestore);assert.ok(copied.ok);
  await actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate());
  const before=db.entries(),replay=await templates.mutateCompetitionTemplate(admin,command,db.firestore);
  assert.ok(replay.ok);assert.equal(replay.templateId,copied.templateId);assert.equal(replay.replayed,true);
  assert.deepEqual(db.entries(),before);
  assert.equal((await templates.readCompetitionTemplate(admin,copied.templateId,1,db.firestore)).template.settings.metrics[0].points,"1");
  const freshCopy=await templates.mutateCompetitionTemplate(admin,{...command,commandId:"fresh-source-copy"},db.firestore);
  assert.equal(freshCopy.ok,false);if(!freshCopy.ok)assert.equal(freshCopy.reason,"NOT_FOUND");
});

test("legacy accepted Save without current metadata and server-generated identity replay resolve the original identity",async()=>{
  const db=fixture(),actual=await service,command={action:"SAVE_DRAFT" as const,commandId:"generated",expectedVersion:null,definition:definition()};
  const original=await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate());
  const savedReceipt=db.documents(`${agencyPath}/competitionRequests`)[0];
  const originalResult={...(savedReceipt.value.result as Record<string,unknown>)};delete originalResult.current;
  db.put(savedReceipt.path,{...savedReceipt.value,result:originalResult});
  await actual.mutateCompetition(admin,remove("delete",1,original.contestId),db.firestore,db.time.toDate());
  const replay=await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate());
  assert.equal(replay.contestId,original.contestId);assert.equal(replay.version,1);assert.deepEqual(replay.current,{state:"DELETED",version:2});
  assert.equal(db.documents(`${agencyPath}/competitions`).length,0);
});

test("fresh and stale Save or Activate cannot resurrect a deleted identity; a new identity is allowed",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  await actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate());
  for(const command of [save("new-null"),save("stale",1),save("terminal",2),{action:"ACTIVATE" as const,contestId:"draft",commandId:"activate",expectedVersion:1}])
    await assert.rejects(actual.mutateCompetition(admin,command,db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  assert.equal(db.getDocument(contestPath()),undefined);
  assert.equal((await actual.mutateCompetition(admin,save("new-id",null,"another"),db.firestore,db.time.toDate())).version,1);
});

test("stale Delete conflicts and its exact replay remains a known nonacceptance",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  await actual.mutateCompetition(admin,save("update",1),db.firestore,db.time.toDate());
  for(let n=0;n<2;n++)await assert.rejects(actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),error=>reasonIs("CONFLICT")(error)&&
    Boolean(error&&typeof error==="object"&&"receiptOutcome" in error&&error.receiptOutcome==="NOT_ACCEPTED"));
  assert.equal(db.getDocument(contestPath())!.version,2);assert.equal(db.getDocument(guardPath()),undefined);
});

test("activated, cancelled and finalized competitions are never eligible for draft deletion",async()=>{
  const actual=await service;
  for(const phase of ["active","cancelled","finalized"]){
    const db=fixture(),contest=await saveAndActivate(db,definition({endDate:"2026-10-26"}),"draft");let version=contest.version;
    if(phase==="cancelled")version=versionOf(await actual.mutateCompetition(admin,{action:"DEACTIVATE",contestId:"draft",commandId:"cancel",expectedVersion:version},db.firestore,db.time.toDate()));
    if(phase==="finalized"){db.setTime("2026-10-27T18:00:00Z");version=versionOf(await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:"draft",commandId:"final",expectedVersion:version},db.firestore,db.time.toDate()));}
    await assert.rejects(actual.mutateCompetition(admin,remove("delete",version),db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
    assert.ok(db.getDocument(contestPath()));assert.equal(db.getDocument(guardPath()),undefined);
  }
});

test("orphan baselines, custom rows, result chunks, contest journal/control receipts block deletion",async()=>{
  const actual=await service;
  for(const dependency of ["baselines","counts","resultChunks","journal","unknownLinkedJournal","unknownLinkedKey","controlReceipt"]){
    const db=fixture();await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
    if(["baselines","counts","resultChunks"].includes(dependency))db.put(`${contestPath()}/${dependency}/orphan`,{orphan:true});
    else if(dependency==="journal")db.put(`${agencyPath}/competitionInputJournal/orphan`,{kind:"CUSTOM_COUNT",value:{contestId:"draft"}});
    else if(dependency==="unknownLinkedJournal")db.put(`${agencyPath}/competitionInputJournal/orphan`,{kind:"UNEXPECTED_SCORE_INPUT",value:{contestId:"draft"}});
    else if(dependency==="unknownLinkedKey")db.put(`${agencyPath}/competitionInputJournal/orphan`,{kind:"UNEXPECTED_SCORE_INPUT",entityKey:"draft",value:{}});
    else db.put(`${agencyPath}/competitionRequests/orphan`,{result:{controlAcceptance:true,contestId:"draft"}});
    await assert.rejects(actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
    assert.ok(db.getDocument(contestPath()));assert.equal(db.getDocument(guardPath()),undefined);
  }
});

test("independent native rep/date facts do not become a delete dependency when contest and Rep IDs coincide",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save("same-id",null,repId),db.firestore,db.time.toDate());
  db.put(`${agencyPath}/competitionInputJournal/native-collision`,{kind:"ACTIVITY",entityKey:repId+":2026-10-26",value:{calls:0}});
  const deleted=await actual.mutateCompetition(admin,remove("delete",1,repId),db.firestore,db.time.toDate());
  assert.equal(deleted.current!.state,"DELETED");assert.ok(db.getDocument(`${agencyPath}/competitionInputJournal/native-collision`));
});

test("metadata indicating activation is protected even if the activation payload was lost",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  db.put(contestPath(),{...db.getDocument(contestPath())!,activatedAt:Timestamp.now()});
  await assert.rejects(actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
});

test("Delete validates authority, agency, command shape and fails atomically on unreadable dependencies",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  const before=db.entries();
  for(const actor of [repActor,{...admin,agencyId:"foreign-agency"},{...admin,approvedEmail:"wrong@example.com"}])
    await assert.rejects(actual.mutateCompetition(actor,remove(),db.firestore,db.time.toDate()));
  for(const command of [{...remove(),expectedVersion:null},{...remove(),contestId:"bad/path"},{...remove(),definition:definition()}])
    await assert.rejects(actual.mutateCompetition(admin,command,db.firestore,db.time.toDate()),reasonIs("INVALID"));
  db.failedReadPrefixes.add(`${contestPath()}/counts`);
  await assert.rejects(actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),/SYNTHETIC_READ_FAILURE/);
  assert.deepEqual(db.entries(),before);
});

test("Delete and Save or Activate races permit exactly one CAS winner",async()=>{
  const actual=await service;
  for(const competitor of ["save","activate"]){
    const db=fixture({trackQueryPhantoms:false});await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
    const results=await Promise.allSettled([
      actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),
      actual.mutateCompetition(admin,competitor==="save"?save("racing-save",1):{action:"ACTIVATE",contestId:"draft",commandId:"racing-activate",expectedVersion:1},db.firestore,db.time.toDate())]);
    assert.equal(results.filter(row=>row.status==="fulfilled").length,1);
    const rejected=results.find(row=>row.status==="rejected");assert.ok(rejected&&reasonIs("CONFLICT")(rejected.reason));
    assert.equal(Boolean(db.getDocument(contestPath())),!Boolean(db.getDocument(guardPath())));
  }
});

test("Delete serializes against a newly linked history fact through the existing epoch",async()=>{
  const db=fixture({trackQueryPhantoms:false}),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  db.onBeforeCommitOnce(tx=>tx.writes.some(write=>write.reference.path===guardPath()),async()=>{
    await db.firestore.runTransaction(async tx=>{
      tx.create(db.firestore.doc(`${agencyPath}/competitionInputJournal/new-linked`),{kind:"CUSTOM_COUNT",value:{contestId:"draft"}});
      tx.set(db.firestore.doc(`${agencyPath}/competitionState/epoch`),{version:FieldValue.increment(1)},{merge:true});
    });
  });
  await assert.rejects(actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  assert.ok(db.getDocument(contestPath()));assert.equal(db.getDocument(guardPath()),undefined);
});

test("atomic Delete failure preserves settings and cannot leave a terminal guard or accepted receipt",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  const before=db.entries();db.failCommitPrefix=guardPath();
  await assert.rejects(actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),/SYNTHETIC_ATOMIC_COMMIT_FAILURE/);
  assert.deepEqual(db.entries(),before);
  db.failCommitPrefix=null;
  assert.equal((await actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate())).current!.state,"DELETED");
});

test("identical concurrent Delete retries keep one terminal transition and current authority still gates replay",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  const results=await Promise.all([actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()),actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate())]);
  assert.equal(results.filter(row=>!row.replayed).length,1);assert.ok(results.every(row=>row.current?.state==="DELETED"&&row.version===2));
  assert.equal(db.documents(`${agencyPath}/competitionRequests`).length,2);
  const rolePath=`zpeAgencySetupRoleAssignments/${admin.userId}`;
  db.put(rolePath,{...db.getDocument(rolePath)!,status:"INACTIVE"});const before=db.entries();
  await assert.rejects(actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate()));
  assert.deepEqual(db.entries(),before);
});

test("current consumers quarantine incompatible old-writer resurrection without blocking unrelated contests",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  const oldSettings=db.getDocument(contestPath())!;await actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate());
  db.put(contestPath(),oldSettings);
  await actual.mutateCompetition(admin,save("unrelated",null,"unrelated"),db.firestore,db.time.toDate());
  assert.deepEqual((await actual.readCompetitions(admin,undefined,undefined,db.firestore,db.time.toDate())).contests.map(row=>row.id),["unrelated"]);
  assert.deepEqual((await actual.readCompetitionResults(admin,db.firestore,db.time.toDate())).results,[]);
  assert.deepEqual((await actual.readCompetitionActivity(repActor,"2026-10",undefined,db.firestore,db.time.toDate())).contests,[]);
  assert.deepEqual((await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate())).current,{state:"DELETED",version:2});
  await assert.rejects(actual.mutateCompetition(admin,save("fresh-old-id"),db.firestore,db.time.toDate()),reasonIs("CONFLICT"));
  for(const read of [()=>actual.readCompetitions(admin,"draft",undefined,db.firestore,db.time.toDate()),
    ()=>actual.previewCompetitionScoring(admin,{action:"PREVIEW_SCORING",contestId:"draft",expectedVersion:1,definition:definition()},db.firestore,db.time.toDate()),
    ()=>actual.mutateCompetitionCounts(repActor,{action:"SAVE_COUNTS",contestId:"draft",commandId:"orphan-count",definitionVersion:1,dateKey:"2026-10-26",expectedVersion:null,counts:{appointments:1}},db.firestore,db.time.toDate()),
    ()=>db.firestore.runTransaction(tx=>actual.readAcceptedCompetitionRules(tx,db.firestore,admin,"draft",1))])await assert.rejects(read(),reasonIs("NOT_FOUND"));
  assert.ok(db.getDocument(contestPath()),"quarantine must not delete conflicting history");
});

test("forward reconciliation retains an old-writer accepted outcome newer than the terminal guard without reviving its identity",async()=>{
  const db=fixture(),actual=await service;await actual.mutateCompetition(admin,save(),db.firestore,db.time.toDate());
  const oldSettings=db.getDocument(contestPath())!;await actual.mutateCompetition(admin,remove(),db.firestore,db.time.toDate());
  const command=save("accepted-by-old-writer",2),digest=(value:unknown)=>createHash("sha256").update(JSON.stringify(value)).digest("hex");
  db.put(contestPath(),{...oldSettings,version:3,definitionVersion:3});
  db.put(`${agencyPath}/competitionRequests/${digest([admin.userId,command.commandId])}`,{agencyId,actorUserId:admin.userId,commandId:command.commandId,fingerprint:digest(command),result:{ok:true,contestId:"draft",version:3,replayed:false},acceptedAt:db.time});
  const before=db.entries(),result=await actual.mutateCompetition(admin,command,db.firestore,db.time.toDate());
  assert.deepEqual(result,{ok:true,contestId:"draft",version:3,replayed:true,current:{state:"DELETED",version:2}});
  assert.deepEqual(db.entries(),before);
});

test("Results index includes all complete preserved zero Results without loading live scoring or payload chunks",async()=>{
  const db=fixture(),actual=await service;
  for(const [id,date] of [["old","2026-10-20"],["a-latest","2026-10-26"]]){
    db.setTime(date+"T14:00:00Z");const contest=await saveAndActivate(db,definition({startDate:date,endDate:date}),id);
    db.setTime(new Date(Date.parse(date+"T18:00:00Z")+86400000));await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:id,commandId:id+"-final",expectedVersion:contest.version},db.firestore,db.time.toDate());
  }
  // Independently preserved historical headers may share an end date. Discovery
  // is deterministic without changing the current one-active policy.
  db.put(contestPath("b-latest"),{...db.getDocument(contestPath("a-latest"))!,id:"b-latest"});
  for(const chunk of db.documents(`${contestPath("a-latest")}/resultChunks`))db.put(`${contestPath("b-latest")}/resultChunks/${chunk.path.split("/").at(-1)}`,{...chunk.value,contestId:"b-latest"});
  db.setTime("2026-10-28T18:00:00Z");await saveAndActivate(db,definition({startDate:"2026-10-28",endDate:"2026-10-30"}),"live");
  await actual.mutateCompetition(admin,save("draft"),db.firestore,db.time.toDate());
  const before=db.entries();
  db.failedReadPrefixes.add(`${agencyPath}/competitionInputJournal`);db.failedReadPrefixes.add(`${agencyPath}/competitionState`);
  for(const id of ["old","a-latest","b-latest","live"]){db.failedReadPrefixes.add(`${contestPath(id)}/baselines`);db.failedReadPrefixes.add(`${contestPath(id)}/resultChunks`);}
  const results=await actual.readCompetitionResults(admin,db.firestore,db.time.toDate());
  assert.deepEqual(results.results.map(row=>row.id),["a-latest","b-latest","old"]);
  assert.ok(results.results.every(row=>row.state==="FINALIZED"&&row.hasResult&&!Object.hasOwn(row,"board")&&!Object.hasOwn(row,"definition")));
  assert.equal(results.isAdmin,true);assert.equal(results.ownRepId,null);assert.deepEqual(db.entries(),before);
});

test("Results index excludes cancelled and pending contests, and read failures cannot become empty Results",async()=>{
  const db=fixture(),actual=await service;
  const active=await saveAndActivate(db,definition({endDate:"2026-10-26"}),"cancelled");
  await actual.mutateCompetition(admin,{action:"DEACTIVATE",contestId:"cancelled",commandId:"cancel",expectedVersion:active.version},db.firestore,db.time.toDate());
  db.setTime("2026-10-27T14:00:00Z");await saveAndActivate(db,definition({startDate:"2026-10-27",endDate:"2026-10-27"}),"pending");
  db.setTime("2026-10-28T18:00:00Z");assert.deepEqual((await actual.readCompetitionResults(admin,db.firestore,db.time.toDate())).results,[]);
  db.failedReadPrefixes.add(`${agencyPath}/competitions`);
  await assert.rejects(actual.readCompetitionResults(admin,db.firestore,db.time.toDate()),/SYNTHETIC_READ_FAILURE/);
});

test("same-agency nonparticipant Rep and non-Rep Admin can discover every Result; private breakdown remains own-only",async()=>{
  const db=fixture(),actual=await service,contest=await saveAndActivate(db,definition({endDate:"2026-10-26"}));
  db.setTime("2026-10-27T18:00:00Z");await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"final",expectedVersion:contest.version},db.firestore,db.time.toDate());
  const reader=nonparticipant(db);
  for(const actor of [admin,reader])assert.equal((await actual.readCompetitionResults(actor,db.firestore,db.time.toDate())).results[0].id,contest.id);
  const detail=(await actual.readCompetitions(reader,contest.id,undefined,db.firestore,db.time.toDate())).selected!;
  assert.equal(detail.summary.state,"FINALIZED");assert.equal(detail.board.rows.length,1);assert.equal(detail.breakdown,null);assert.deepEqual(detail.goals,[]);
  // Header discovery needs no entry entitlement or private result payload.
  assert.equal((await actual.readCompetitionResults(repActor,db.firestore,db.time.toDate())).ownRepId,repId);
  await assert.rejects(actual.readCompetitionResults({...repActor,agencyId:"foreign"},db.firestore,db.time.toDate()));
  await assert.rejects(actual.readCompetitionResults({...admin,role:"UNKNOWN" as "ADMIN"},db.firestore,db.time.toDate()),reasonIs("FORBIDDEN"));
});

test("malformed finalized headers fail visibly instead of masquerading as successful empty Results",async()=>{
  const actual=await service;
  for(const field of ["manifest","finalizedAt","cutoffAt","hasAcceptedInputs"]){
    const db=fixture(),contest=await saveAndActivate(db,definition({endDate:"2026-10-26"}));db.setTime("2026-10-27T18:00:00Z");
    await actual.mutateCompetition(admin,{action:"FINALIZE",contestId:contest.id,commandId:"final",expectedVersion:contest.version},db.firestore,db.time.toDate());
    const stored=db.getDocument(contestPath(contest.id))!,result=stored.result as Record<string,unknown>;
    db.put(contestPath(contest.id),{...stored,result:{...result,[field]:null}});
    await assert.rejects(actual.readCompetitionResults(admin,db.firestore,db.time.toDate()),reasonIs("DATA_INVALID"));
  }
});


