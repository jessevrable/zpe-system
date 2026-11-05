import "server-only";
import { appendCompetitionJournal } from "../competition/journal";
import { randomUUID } from "node:crypto";
import { FieldPath, Timestamp, type DocumentData, type Firestore, type Transaction } from "firebase-admin/firestore";
import { getAgencyCalendarDate, isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import { goalsLaunchMonth } from "./goals-release";
import { AGENCY_SETUP_COLLECTIONS } from "./domain";
import { assertActorInTransaction, type AgencySetupActor } from "./firestore-service";
import {
  DEFAULT_POSITIONS, agencyMonth, editableMonth, isMonthKey, nonNegativeItems,
  previousDay, reconcileAgencyActuals, resolveRepGoals, selectDated, upsertDated, validDaily,
  type AgencyReport, type AgencyTargetValue, type DailyThresholds, type PerformancePosition,
  type QualifyingActivity, type RepGoalValue, type ReportStream, type VersionedHistory,
} from "./performance-domain";

type Scope = { agencyId: string };
type HistoryDoc<T> = VersionedHistory<T> & { agencyId: string };
type Holiday = { date: string; name: string; active: boolean; version: number };
type Collections = ReturnType<typeof collections>;
export class PerformanceError extends Error {
  constructor(readonly reason: "INVALID" | "CONFLICT" | "NOT_FOUND" | "CORRECTION_REQUIRED" | "FORBIDDEN" | "DATA_INVALID") {
    super(reason);
  }
}
function collections(db: Firestore, agencyId: string) {
  const root = db.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(agencyId);
  return {
    positions: root.collection("performancePositions"),
    assignments: root.collection("performanceAssignments"),
    repGoals: root.collection("performanceRepGoals"),
    targets: root.collection("performanceTargets"),
    holidays: root.collection("performanceHolidays"),
    reports: root.collection("performanceReports"),
  };
}
function validId(id: unknown): id is string {
  return typeof id === "string" && /^[a-zA-Z0-9_-]{1,100}$/.test(id);
}
function validName(name: unknown): name is string {
  return typeof name === "string" && name.trim().length >= 2 && name.trim().length <= 100;
}
function validVersion(value: unknown): value is number {
  return Number.isSafeInteger(value) && typeof value === "number" && value >= 0;
}
function requireVersion(actual: number, expected: unknown) {
  if (!validVersion(expected)) throw new PerformanceError("INVALID");
  if (actual !== expected) throw new PerformanceError("CONFLICT");
}
function requireEditableMonth(month: unknown, current: string) {
  if (typeof month !== "string" || !isMonthKey(month) || !editableMonth(month, current)) throw new PerformanceError("INVALID");
  return month;
}
function audit(tx: Transaction, db: Firestore, actor: AgencySetupActor, entityType: string,
  entityId: string, period: string | null, before: unknown, after: unknown, reason?: string) {
  const ref = db.collection(AGENCY_SETUP_COLLECTIONS.auditEvents).doc();
  tx.create(ref, {
    agencyId: actor.agencyId, actorUserId: actor.userId, actorType: "ADMIN",
    eventId: ref.id, eventType: "AGENCY_PERFORMANCE_CHANGE", entityType, entityId,
    period, reason: reason ?? null, before: before ?? null, after: after ?? null,
    occurredAt: Timestamp.now(), outcome: "SUCCESS",
  });
}
async function authorizedTransaction<T>(db: Firestore, actor: AgencySetupActor,
  permissions: Parameters<typeof assertActorInTransaction>[3], operation: (tx: Transaction, c: Collections) => Promise<T>) {
  return db.runTransaction(async (tx) => {
    await assertActorInTransaction(tx, db, actor, ["VIEW_AGENCY_SETUP", ...permissions]);
    return operation(tx, collections(db, actor.agencyId));
  });
}
function positionFromData(id: string, data: DocumentData): PerformancePosition {
  if (!validName(data.name) || !validVersion(data.version) || !Array.isArray(data.history)) throw new PerformanceError("DATA_INVALID");
  return { id, name: data.name, version: data.version, history: data.history };
}
function reportFromData(id: string, data: DocumentData, agencyId: string): AgencyReport {
  const stream = data.stream;
  const submissionDay = data.submissionDay;
  const coverageDate = data.coverageDate;
  const periodMonth = data.periodMonth;
  if ((stream !== "ALLSTATE" && stream !== "VC") || !isCalendarDateKey(submissionDay) ||
    !isCalendarDateKey(coverageDate) || !isMonthKey(periodMonth) ||
    periodMonth !== coverageDate.slice(0, 7) || periodMonth !== submissionDay.slice(0, 7) ||
    coverageDate > submissionDay || (stream === "ALLSTATE" && coverageDate !== previousDay(submissionDay)) ||
    id !== `${stream}_${submissionDay}` || data.agencyId !== agencyId ||
    !nonNegativeItems(data.items) || !validVersion(data.version) ||
    !validVersion(data.correctionCount)) throw new PerformanceError("DATA_INVALID");
  return { stream, submissionDay, coverageDate, periodMonth,
    items: data.items, version: data.version, correctionCount: data.correctionCount };
}
async function readPositions(c: Collections): Promise<PerformancePosition[]> {
  const saved = (await c.positions.get()).docs.map((doc) => positionFromData(doc.id, doc.data()));
  return [...DEFAULT_POSITIONS.filter((position) => !saved.some((item) => item.id === position.id)), ...saved]
    .sort((a, b) => a.name.localeCompare(b.name));
}
async function readHistory<T>(collection: Collections["assignments"], id: string): Promise<HistoryDoc<T> | undefined> {
  const doc = await collection.doc(id).get();
  if (!doc.exists) return undefined;
  const data = doc.data()!;
  if (!validVersion(data.version) || !Array.isArray(data.history)) throw new PerformanceError("DATA_INVALID");
  return data as HistoryDoc<T>;
}
async function readAgencyActivity(db: Firestore, agencyId: string, month: string, today: string): Promise<QualifyingActivity[]> {
  const reps = await db.collection(AGENCY_SETUP_COLLECTIONS.reps).where("agencyId", "==", agencyId).get();
  const operational = reps.docs.filter((rep) => rep.data().operationalStatus === "OPERATIONAL");
  const groups = await Promise.all(operational.map(async (rep) => {
    const rows = await db.collection("zpeFirstActivityTruthSliceReps").doc(rep.id).collection("activityRows")
      .where(FieldPath.documentId(), ">=", month + "-01")
      .where(FieldPath.documentId(), "<=", today).get();
    return rows.docs.map((doc) => {
      const json = doc.data().rowJson;
      if (typeof json !== "string") throw new PerformanceError("DATA_INVALID");
      let row: Record<string, unknown>;
      try { row = JSON.parse(json); } catch { throw new PerformanceError("DATA_INVALID"); }
      const owner = row.activityOwnerRep as { repId?: unknown } | undefined;
      const values = row.values as { soldAllstateItems?: unknown } | undefined;
      if (row.date !== doc.id || owner?.repId !== rep.id ||
        row.storageMode !== "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE" ||
        row.officialActivityState !== true || row.officialProductionPersistence !== true ||
        !["PRODUCTION_OFFICIAL_ACCEPTED", "PRODUCTION_OFFICIAL_UPDATED"].includes(String(row.status)) ||
        !nonNegativeItems(values?.soldAllstateItems)) throw new PerformanceError("DATA_INVALID");
      return { key: rep.id + ":" + doc.id, date: doc.id, soldAllstateItems: values.soldAllstateItems };
    });
  }));
  return groups.flat();
}
export async function readAgencyActuals(scope: Scope, db = getFirebaseAdminFirestore(), now = new Date()) {
  const month = agencyMonth(now);
  const today = getAgencyCalendarDate(now);
  const c = collections(db, scope.agencyId);
  const [reportSnapshot, activity, target] = await Promise.all([
    c.reports.where("periodMonth", "==", month).get(),
    readAgencyActivity(db, scope.agencyId, month, today),
    readHistory<AgencyTargetValue>(c.targets, "baseline"),
  ]);
  const reports = reportSnapshot.docs.map((doc) => reportFromData(doc.id, doc.data(), scope.agencyId));
  return {
    month, today,
    targets: target ? selectDated(target.history, month) ?? { allstateItems: null, vcItems: null }
      : { allstateItems: null, vcItems: null },
    ...reconcileAgencyActuals(month, reports, activity, today),
  };
}
export async function readPersonalOfficialGoal(scope: Scope & { repId: string; month?: string },
  db = getFirebaseAdminFirestore(), now = new Date()) {
  const month = scope.month ?? agencyMonth(now);
  if (!validId(scope.repId) || !isMonthKey(month) || month > agencyMonth(now)) throw new PerformanceError("INVALID");
  const c = collections(db, scope.agencyId);
  const [rep, positions, assignment, individual] = await Promise.all([
    db.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(scope.repId).get(),
    readPositions(c), readHistory<string | null>(c.assignments, scope.repId),
    readHistory<RepGoalValue>(c.repGoals, scope.repId),
  ]);
  if (!rep.exists || rep.data()?.agencyId !== scope.agencyId ||
    rep.data()?.operationalStatus !== "OPERATIONAL") throw new PerformanceError("NOT_FOUND");
  return resolveRepGoals(month, positions, assignment, individual, goalsLaunchMonth());
}
export async function readAgencyReport(scope: Scope, stream: ReportStream, submissionDay: string,
  db = getFirebaseAdminFirestore()) {
  if (!["ALLSTATE", "VC"].includes(stream) || !isCalendarDateKey(submissionDay) ||
    submissionDay > getAgencyCalendarDate(new Date())) throw new PerformanceError("INVALID");
  const snapshot = await collections(db, scope.agencyId).reports.doc(`${stream}_${submissionDay}`).get();
  if (!snapshot.exists) throw new PerformanceError("NOT_FOUND");
  return reportFromData(snapshot.id, snapshot.data()!, scope.agencyId);
}
export async function readAgencyReportingPerformance(scope: Scope, db = getFirebaseAdminFirestore(),
  now = new Date()) {
  const c = collections(db, scope.agencyId);
  const [reportDocs, actuals] = await Promise.all([
    c.reports.where("periodMonth", "==", agencyMonth(now)).get(), readAgencyActuals(scope, db, now),
  ]);
  return {
    reports: reportDocs.docs.map((doc) => reportFromData(doc.id, doc.data(), scope.agencyId))
      .sort((a, b) => b.coverageDate.localeCompare(a.coverageDate)),
    actuals,
  };
}
export async function readAgencySetupPerformance(scope: Scope, db = getFirebaseAdminFirestore()) {
  const c = collections(db, scope.agencyId);
  const month = agencyMonth();
  const [positions, assignmentDocs, goalDocs, target, holidays, reportDocs, actuals] = await Promise.all([
    readPositions(c), c.assignments.get(), c.repGoals.get(), readHistory<AgencyTargetValue>(c.targets, "baseline"),
    c.holidays.get(), c.reports.where("periodMonth", "==", month).get(), readAgencyActuals(scope, db),
  ]);
  const assignments = Object.fromEntries(assignmentDocs.docs.map((doc) => [doc.id, doc.data()]));
  const repGoals = Object.fromEntries(goalDocs.docs.map((doc) => [doc.id, doc.data()]));
  return {
    positions, assignments, repGoals, launchMonth: goalsLaunchMonth(),
    targets: target ?? { agencyId: scope.agencyId, version: 0, history: [] },
    holidays: holidays.docs.map((doc) => doc.data() as Holiday).filter((holiday) => holiday.active),
    reports: reportDocs.docs.map((doc) => reportFromData(doc.id, doc.data(), scope.agencyId))
      .sort((a, b) => b.coverageDate.localeCompare(a.coverageDate)),
    actuals,
  };
}
export type PerformanceCommand =
  | { action: "POSITION_CREATE"; name: string; effectiveMonth: string; monthlyItems: number; daily: DailyThresholds }
  | { action: "POSITION_UPDATE"; positionId: string; expectedVersion: number; name: string; effectiveMonth: string; monthlyItems: number; daily: DailyThresholds }
  | { action: "ASSIGN_POSITION"; repId: string; positionId: string | null; expectedVersion: number; effectiveMonth: string }
  | { action: "REP_GOAL"; repId: string; expectedVersion: number; effectiveMonth: string; monthlyItems: number | null; daily: DailyThresholds | null }
  | { action: "TARGETS"; expectedVersion: number; effectiveMonth: string; allstateItems: number | null; vcItems: number | null }
  | { action: "HOLIDAY_SAVE"; date: string; name: string; expectedVersion: number }
  | { action: "HOLIDAY_REMOVE"; date: string; expectedVersion: number }
  | { action: "REPORT"; stream: ReportStream; items: number; coverageDate?: string; submissionDay?: string; expectedVersion: number; reason?: string };

function commandPermissions(command: PerformanceCommand) {
  switch (command.action) {
    case "POSITION_CREATE": case "POSITION_UPDATE": return ["MANAGE_PERFORMANCE_POSITIONS"] as const;
    case "ASSIGN_POSITION": return ["VIEW_REP_PROFILE", "ASSIGN_PERFORMANCE_POSITION_TO_REP"] as const;
    case "REP_GOAL": return ["VIEW_REP_OFFICIAL_GOALS", "EDIT_OFFICIAL_REP_GOALS"] as const;
    case "TARGETS": return ["VIEW_AGENCY_GOALS", "MANAGE_AGENCY_GOALS"] as const;
    case "HOLIDAY_SAVE": case "HOLIDAY_REMOVE": return ["MANAGE_AGENCY_HOLIDAY_LIST"] as const;
    case "REPORT": return ["VIEW_AGENCY_ITEM_TOTAL", command.stream === "ALLSTATE"
      ? "SUBMIT_AGENCY_ALLSTATE_REPORT" : "SUBMIT_AGENCY_VC_REPORT"] as const;
  }
}
export async function writeAgencyPerformance(actor: AgencySetupActor, command: PerformanceCommand,
  db = getFirebaseAdminFirestore(), now = new Date()) {
  const today = getAgencyCalendarDate(now);
  const launchMonth = goalsLaunchMonth();
  if (launchMonth && today.slice(0, 7) >= launchMonth &&
    (command.action === "TARGETS" || command.action === "REPORT")) throw new PerformanceError("FORBIDDEN");
  return authorizedTransaction(db, actor, commandPermissions(command), async (tx, c) => {
    if (command.action === "POSITION_CREATE" || command.action === "POSITION_UPDATE") {
      const month = requireEditableMonth(command.effectiveMonth, today.slice(0, 7));
      if (!validName(command.name) || !nonNegativeItems(command.monthlyItems) || !validDaily(command.daily))
        throw new PerformanceError("INVALID");
      const id = command.action === "POSITION_CREATE" ? randomUUID() : command.positionId;
      if (!validId(id)) throw new PerformanceError("INVALID");
      const ref = c.positions.doc(id);
      const snapshot = await tx.get(ref);
      const fallback = DEFAULT_POSITIONS.find((position) => position.id === id);
      const before = snapshot.exists ? positionFromData(id, snapshot.data()!) : fallback;
      if (command.action === "POSITION_CREATE" && before) throw new PerformanceError("CONFLICT");
      if (command.action === "POSITION_UPDATE" && !before) throw new PerformanceError("NOT_FOUND");
      if (command.action === "POSITION_UPDATE") requireVersion(before!.version, command.expectedVersion);
      const after: PerformancePosition = { id, name: command.name.trim(), version: (before?.version ?? 0) + 1,
        history: upsertDated(before?.history ?? [], month,
          { monthlyItems: command.monthlyItems, daily: command.daily }) };
      tx.set(ref, { ...after, agencyId: actor.agencyId });
      audit(tx, db, actor, "POSITION", id, month, before ?? null, after);
      return after;
    }
    if (command.action === "ASSIGN_POSITION" || command.action === "REP_GOAL") {
      const month = requireEditableMonth(command.effectiveMonth, today.slice(0, 7));
      if (!validId(command.repId)) throw new PerformanceError("INVALID");
      const rep = await tx.get(db.collection(AGENCY_SETUP_COLLECTIONS.reps).doc(command.repId));
      if (!rep.exists || rep.data()?.agencyId !== actor.agencyId || rep.data()?.operationalStatus !== "OPERATIONAL")
        throw new PerformanceError("NOT_FOUND");
      const ref = (command.action === "ASSIGN_POSITION" ? c.assignments : c.repGoals).doc(command.repId);
      const snapshot = await tx.get(ref);
      const prior = snapshot.exists ? snapshot.data() as HistoryDoc<string | null | RepGoalValue> : undefined;
      requireVersion(prior?.version ?? 0, command.expectedVersion);
      let value: string | null | RepGoalValue;
      if (command.action === "ASSIGN_POSITION") {
        if (command.positionId !== null && !validId(command.positionId)) throw new PerformanceError("INVALID");
        if (command.positionId !== null) {
          const position = await tx.get(c.positions.doc(command.positionId));
          if (!position.exists && !DEFAULT_POSITIONS.some((item) => item.id === command.positionId))
            throw new PerformanceError("NOT_FOUND");
        }
        value = command.positionId;
      } else {
        if ((command.monthlyItems !== null && !nonNegativeItems(command.monthlyItems)) ||
          (command.daily !== null && !validDaily(command.daily))) throw new PerformanceError("INVALID");
        if (launchMonth && month >= launchMonth && command.daily !== null) throw new PerformanceError("FORBIDDEN");
        value = { monthlyItems: command.monthlyItems, daily: command.daily };
      }
      const after = { agencyId: actor.agencyId, repId: command.repId, version: (prior?.version ?? 0) + 1,
        history: upsertDated(prior?.history ?? [], month, value) };
      tx.set(ref, after);
      audit(tx, db, actor, command.action, command.repId, month, prior ?? null, after);
      return after;
    }
    if (command.action === "TARGETS") {
      const month = requireEditableMonth(command.effectiveMonth, today.slice(0, 7));
      if ((command.allstateItems !== null && !nonNegativeItems(command.allstateItems)) ||
        (command.vcItems !== null && !nonNegativeItems(command.vcItems))) throw new PerformanceError("INVALID");
      const ref = c.targets.doc("baseline");
      const snapshot = await tx.get(ref);
      const prior = snapshot.exists ? snapshot.data() as HistoryDoc<AgencyTargetValue> : undefined;
      requireVersion(prior?.version ?? 0, command.expectedVersion);
      const after = { agencyId: actor.agencyId, version: (prior?.version ?? 0) + 1,
        history: upsertDated(prior?.history ?? [], month,
          { allstateItems: command.allstateItems, vcItems: command.vcItems }) };
      tx.set(ref, after);
      audit(tx, db, actor, "AGENCY_TARGETS", actor.agencyId, month, prior ?? null, after);
      return after;
    }
    if (command.action === "HOLIDAY_SAVE" || command.action === "HOLIDAY_REMOVE") {
      if (!isCalendarDateKey(command.date) || (command.action === "HOLIDAY_SAVE" && !validName(command.name)))
        throw new PerformanceError("INVALID");
      const ref = c.holidays.doc(command.date);
      const snapshot = await tx.get(ref);
      const prior = snapshot.exists ? snapshot.data() as Holiday : undefined;
      requireVersion(prior?.version ?? 0, command.expectedVersion);
      if (command.action === "HOLIDAY_REMOVE" && !prior?.active) throw new PerformanceError("NOT_FOUND");
      const after: Holiday = { date: command.date,
        name: command.action === "HOLIDAY_SAVE" ? command.name.trim() : prior!.name,
        active: command.action === "HOLIDAY_SAVE", version: (prior?.version ?? 0) + 1 };
      tx.set(ref, { ...after, agencyId: actor.agencyId });
      audit(tx, db, actor, "HOLIDAY", command.date, command.date.slice(0, 4), prior ?? null, after);
      appendCompetitionJournal(tx, db, { kind: "HOLIDAY", agencyId: actor.agencyId, dateKey: command.date,
        entityKey: ref.path, value: { ...after, agencyId: actor.agencyId }, actorUserId: actor.userId,
        sourceVersion: after.version });
      return after;
    }
    const stream = command.stream;
    if (!["ALLSTATE", "VC"].includes(stream) || !nonNegativeItems(command.items) ||
      !validVersion(command.expectedVersion)) throw new PerformanceError("INVALID");
    const submissionDay = command.submissionDay ?? today;
    if (!isCalendarDateKey(submissionDay) || submissionDay > today) throw new PerformanceError("INVALID");
    const ref = c.reports.doc(stream + "_" + submissionDay);
    const snapshot = await tx.get(ref);
    const prior = snapshot.exists ? snapshot.data() as AgencyReport : undefined;
    requireVersion(prior?.version ?? 0, command.expectedVersion);
    if (prior && (!command.reason || command.reason.trim().length < 3 || command.reason.length > 500))
      throw new PerformanceError("CORRECTION_REQUIRED");
    if (!prior && submissionDay !== today) throw new PerformanceError("CORRECTION_REQUIRED");
    const coverageDate = stream === "ALLSTATE" ? previousDay(submissionDay) : command.coverageDate;
    if (!coverageDate || !isCalendarDateKey(coverageDate) || coverageDate > today ||
      (stream === "VC" && coverageDate > submissionDay) ||
      (prior && prior.stream !== stream)) throw new PerformanceError("INVALID");
    const periodMonth = coverageDate.slice(0, 7);
    if (periodMonth !== agencyMonth(new Date(submissionDay + "T12:00:00Z")))
      throw new PerformanceError("INVALID");
    const after: AgencyReport = {
      stream, submissionDay, coverageDate, periodMonth, items: command.items,
      version: (prior?.version ?? 0) + 1, correctionCount: (prior?.correctionCount ?? 0) + (prior ? 1 : 0),
    };
    tx.set(ref, { ...after, agencyId: actor.agencyId, updatedAt: Timestamp.now() });
    audit(tx, db, actor, stream + "_REPORT", stream + "_" + submissionDay, periodMonth,
      prior ?? null, after, prior ? command.reason?.trim() : undefined);
    return after;
  });
}
