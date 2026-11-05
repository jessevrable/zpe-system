import "server-only";
import { FieldPath, Timestamp, type Firestore } from "firebase-admin/firestore";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import { parseStoredRow } from "../activity/activity-truth-write";
import { assertReadableAdminRow } from "../activity/selected-activity-read";
import { readWorkingCalendar } from "../working-calendar/service";
import { assertWorkingCalendarAuthority, type WorkingCalendarActor } from "../working-calendar/authority";
import { AGENCY_SETUP_COLLECTIONS } from "./domain";
import { calculatePrivateScenario, scenarioWindow, validScenarioAssumption,
  type ScenarioAssumption, type ScenarioWindow } from "../../august-mvp-shell/goals/private-scenario";
import type { ActivityOfficialRow } from "../../august-mvp-shell/activity/types";

export class PrivateScenarioError extends Error {
  constructor(readonly reason: "INVALID" | "FORBIDDEN" | "CONFLICT" | "LOCKED" | "DATA_UNAVAILABLE") { super(reason); }
}
export type PrivateScenarioScope = WorkingCalendarActor & { repId: string; today: string };

function reference(db: Firestore, scope: PrivateScenarioScope) {
  return db.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(scope.agencyId)
    .collection("privateGoalScenarios").doc(scope.userId);
}
function monthsBetween(start: string, end: string) {
  const result: string[] = [];
  let cursor = new Date(start.slice(0, 7) + "-01T00:00:00Z");
  const final = end.slice(0, 7);
  while (cursor.toISOString().slice(0, 7) <= final) {
    result.push(cursor.toISOString().slice(0, 7));
    cursor = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 1));
  }
  return result;
}
function parseRows(documents: readonly { id: string; data(): FirebaseFirestore.DocumentData }[], repId: string): ActivityOfficialRow[] {
  return documents.map((doc) => {
    const value = doc.data().rowJson;
    if (typeof value !== "string") throw new PrivateScenarioError("DATA_UNAVAILABLE");
    const row = parseStoredRow({ fields: { rowJson: { stringValue: value } } });
    assertReadableAdminRow(row, doc.id, repId);
    return row;
  });
}
function enteredDates(rows: readonly ActivityOfficialRow[], start: string, end: string) {
  return new Set(rows.filter((row) => row.date >= start && row.date <= end &&
    Object.values(row.values).some((value) => typeof value === "number" && value > 0)).map((row) => row.date)).size;
}
export async function readPrivateScenario(scope: PrivateScenarioScope, selectedWindow?: ScenarioWindow,
  db = getFirebaseAdminFirestore()) {
  const { data, saved, windowMonths, window, rows } = await db.runTransaction(async (tx) => {
    const repId = await assertWorkingCalendarAuthority(tx, db, scope, undefined, false, undefined, new Date());
    if (repId !== scope.repId) throw new PrivateScenarioError("FORBIDDEN");
    const stored = await tx.get(reference(db, scope));
    const data = stored.data();
    if (stored.exists && (data?.agencyId !== scope.agencyId || data.userId !== scope.userId ||
      data.repId !== scope.repId || !Number.isSafeInteger(data.version) || data.version < 1 ||
      (data.assumption !== null && !validScenarioAssumption(data.assumption)))) throw new PrivateScenarioError("DATA_UNAVAILABLE");
    const saved = data?.assumption as ScenarioAssumption | null | undefined;
    const windowMonths = selectedWindow ?? saved?.windowMonths ?? 1;
    if (![1, 3, 12].includes(windowMonths)) throw new PrivateScenarioError("INVALID");
    const window = scenarioWindow(scope.today.slice(0, 7), windowMonths);
    const snapshot = await tx.get(db.collection("zpeFirstActivityTruthSliceReps").doc(repId).collection("activityRows")
      .where(FieldPath.documentId(), ">=", window.start).where(FieldPath.documentId(), "<=", scope.today));
    return { data, saved, windowMonths, window, rows: parseRows(snapshot.docs, repId) };
  });
  const calendars = await Promise.all(monthsBetween(window.start, scope.today).map((month) =>
    readWorkingCalendar(scope, month, undefined, db)));
  const count = enteredDates(rows, window.start, window.end);
  const previewAssumption = saved ? { ...saved, windowMonths } :
    { metric: "soldAllstateItems" as const, amount: 0, cadence: "MONTHLY_TOTAL" as const, windowMonths };
  const result = calculatePrivateScenario({ assumption: previewAssumption, today: scope.today,
    repId: scope.repId, rows, calendars });
  return { version: data?.version ?? 0, today: scope.today, savedAssumption: saved ?? null, selectedWindow: windowMonths,
    window, enteredDates: count, result: saved && count >= 10 ? result :
      count >= 10 ? { kind: "ready" as const, window,
        coverage: "coverage" in result ? result.coverage : null } : result };
}

export async function savePrivateScenario(scope: PrivateScenarioScope, assumption: ScenarioAssumption | null,
  expectedVersion: number, db = getFirebaseAdminFirestore()) {
  if (assumption !== null && !validScenarioAssumption(assumption) ||
    !Number.isSafeInteger(expectedVersion) || expectedVersion < 0) throw new PrivateScenarioError("INVALID");
  return db.runTransaction(async (tx) => {
    const repId = await assertWorkingCalendarAuthority(tx, db, scope, undefined, false, undefined, new Date());
    if (repId !== scope.repId) throw new PrivateScenarioError("FORBIDDEN");
    const ref = reference(db, scope);
    const stored = await tx.get(ref);
    const data = stored.data();
    if (stored.exists && (data?.agencyId !== scope.agencyId || data.userId !== scope.userId || data.repId !== repId ||
      !Number.isSafeInteger(data.version) || data.version < 1 ||
      (data.assumption !== null && !validScenarioAssumption(data.assumption)))) throw new PrivateScenarioError("DATA_UNAVAILABLE");
    if ((data?.version ?? 0) !== expectedVersion) throw new PrivateScenarioError("CONFLICT");
    const selectedWindow = assumption?.windowMonths ?? data?.assumption?.windowMonths ?? 1;
    const window = scenarioWindow(scope.today.slice(0, 7), selectedWindow);
    const rows = await tx.get(db.collection("zpeFirstActivityTruthSliceReps").doc(repId).collection("activityRows")
      .where(FieldPath.documentId(), ">=", window.start).where(FieldPath.documentId(), "<=", window.end));
    if (enteredDates(parseRows(rows.docs, repId), window.start, window.end) < 10) throw new PrivateScenarioError("LOCKED");
    const version = expectedVersion + 1;
    tx.set(ref, { agencyId: scope.agencyId, userId: scope.userId, repId, version,
      assumption, updatedAt: Timestamp.now() });
    return { version, savedAssumption: assumption };
  });
}
