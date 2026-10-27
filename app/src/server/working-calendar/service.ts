import "server-only";
import { createHash } from "node:crypto";
import { FieldPath, type Firestore } from "firebase-admin/firestore";
import { getAgencyCalendarDate } from "../../august-mvp-shell/activity/agency-calendar";
import { AGENCY_SETUP_COLLECTIONS } from "../agency-setup/domain";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import { isWorkingCalendarMonthKey, isWorkingCalendarNonWorkingDate,
  type WorkingCalendarSnapshot, type WorkingCalendarWriteResult } from "../../working-calendar/types";
import { assertWorkingCalendarAuthority, type WorkingCalendarActor } from "./authority";
import { parseCalendarHoliday, parseStoredCalendarSelection, parseWorkingCalendarCommand, WorkingCalendarError } from "./domain";

export const WORKING_CALENDAR_COLLECTIONS = {
  calendars: "repWorkingCalendars", dates: "workingDates", requests: "workingCalendarRequests", trace: "calendarTrace",
} as const;
const refs = (db: Firestore, agencyId: string, repId: string) => {
  const agency = db.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(agencyId);
  return { agency, dates: agency.collection(WORKING_CALENDAR_COLLECTIONS.calendars).doc(repId)
    .collection(WORKING_CALENDAR_COLLECTIONS.dates), holidays: agency.collection("performanceHolidays") };
};

export async function readWorkingCalendar(actor: WorkingCalendarActor, monthKey: string,
  targetRepId?: string, db = getFirebaseAdminFirestore(), now = new Date()): Promise<WorkingCalendarSnapshot> {
  if (!isWorkingCalendarMonthKey(monthKey)) throw new WorkingCalendarError("INVALID");
  return db.runTransaction(async (tx) => {
    const repId = await assertWorkingCalendarAuthority(tx, db, actor, targetRepId, false, undefined, now);
    const c = refs(db, actor.agencyId, repId);
    const [dates, holidays] = await Promise.all([
      tx.get(c.dates.where(FieldPath.documentId(), ">=", monthKey + "-01").where(FieldPath.documentId(), "<=", monthKey + "-31")),
      tx.get(c.holidays.where(FieldPath.documentId(), ">=", monthKey + "-01").where(FieldPath.documentId(), "<=", monthKey + "-31")),
    ]);
    return { userId: actor.userId, agencyId: actor.agencyId, repId, monthKey, today: getAgencyCalendarDate(now),
      selections: dates.docs.map((doc) => {
        const selection = parseStoredCalendarSelection(doc.id, doc.data(), actor.agencyId, repId);
        if (selection.dateKey > getAgencyCalendarDate(now)) throw new WorkingCalendarError("DATA_INVALID");
        return selection;
      })
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey)),
      holidays: holidays.docs.flatMap((doc) => {
        const holiday = parseCalendarHoliday(doc.id, doc.data(), actor.agencyId);
        return holiday ? [holiday] : [];
      }).sort((a, b) => a.dateKey.localeCompare(b.dateKey)) };
  });
}

export async function writeWorkingCalendar(actor: WorkingCalendarActor, input: unknown,
  db = getFirebaseAdminFirestore(), now = new Date()): Promise<Extract<WorkingCalendarWriteResult, { ok: true }>> {
  const command = parseWorkingCalendarCommand(input);
  const timestamp = now.toISOString();
  return db.runTransaction(async (tx) => {
    const repId = await assertWorkingCalendarAuthority(tx, db, actor, command.repId, true, command.dateKey, now);
    const c = refs(db, actor.agencyId, repId);
    const dateRef = c.dates.doc(command.dateKey);
    const receiptId = createHash("sha256").update(actor.userId + "\n" + command.commandId).digest("hex");
    const receiptRef = c.agency.collection(WORKING_CALENDAR_COLLECTIONS.requests).doc(receiptId);
    const [date, holidayDoc, receipt] = await Promise.all([
      tx.get(dateRef), tx.get(c.holidays.doc(command.dateKey)), tx.get(receiptRef),
    ]);
    const prior = date.exists ? parseStoredCalendarSelection(date.id, date.data(), actor.agencyId, repId) : null;
    const fingerprint = createHash("sha256").update(JSON.stringify({ actorUserId: actor.userId,
      agencyId: actor.agencyId, repId, action: command.action, dateKey: command.dateKey,
      expectedVersion: command.expectedVersion })).digest("hex");
    if (receipt.exists) {
      const data = receipt.data()!;
      if (data.actorUserId !== actor.userId || data.agencyId !== actor.agencyId || data.repId !== repId ||
        data.commandId !== command.commandId || data.fingerprint !== fingerprint)
        throw new WorkingCalendarError("CONFLICT");
      const result = data.result as Extract<WorkingCalendarWriteResult, { ok: true }> | undefined;
      if (!result || result.ok !== true || typeof result.changed !== "boolean" || result.replayed !== false ||
        result.selection === undefined || (result.selection === null &&
          (command.action !== "REMOVE" || result.changed || command.expectedVersion !== null)) ||
        (result.selection !== null && (typeof result.selection !== "object" ||
          result.selection.dateKey !== command.dateKey || result.selection.selected !== (command.action === "SET") ||
          !Number.isSafeInteger(result.selection.version) || result.selection.version < 1 ||
          result.selection.version !== (result.changed ? (command.expectedVersion ?? 0) + 1 : command.expectedVersion))) ||
        (result.changed && command.action === "REMOVE" && command.expectedVersion === null))
        throw new WorkingCalendarError("DATA_INVALID");
      return { ok: true, selection: result.selection === null ? null : { dateKey: result.selection.dateKey,
        selected: result.selection.selected, version: result.selection.version }, changed: false, replayed: true };
    }
    if ((prior?.version ?? null) !== command.expectedVersion) throw new WorkingCalendarError("CONFLICT");
    const holiday = holidayDoc.exists ? parseCalendarHoliday(holidayDoc.id, holidayDoc.data(), actor.agencyId) : null;
    const selected = command.action === "SET";
    if (selected && !prior?.selected && !isWorkingCalendarNonWorkingDate(command.dateKey, holiday ? [holiday] : []))
      throw new WorkingCalendarError("INVALID");
    const changed = selected !== (prior?.selected ?? false);
    const selection = changed ? { dateKey: command.dateKey, selected, version: (prior?.version ?? 0) + 1 } : prior;
    const result = { ok: true as const, selection, changed, replayed: false };
    if (changed) {
      const after = { ...selection, agencyId: actor.agencyId, repId, updatedAt: timestamp, updatedByUserId: actor.userId };
      tx.set(dateRef, after);
      tx.create(dateRef.collection(WORKING_CALENDAR_COLLECTIONS.trace).doc(String(selection!.version)), {
        eventType: selected ? "CALENDAR_SET" : "CALENDAR_REMOVE", agencyId: actor.agencyId,
        repId, dateKey: command.dateKey, actorUserId: actor.userId, actorRole: actor.role,
        commandId: command.commandId, occurredAt: timestamp, before: date.exists ? date.data() : null, after,
      });
    }
    tx.create(receiptRef, { actorUserId: actor.userId, agencyId: actor.agencyId, repId,
      commandId: command.commandId, fingerprint, result, occurredAt: timestamp });
    return result;
  });
}
