import "server-only";
import { appendCompetitionJournal } from "../competition/journal";
import { createHash } from "node:crypto";
import { FieldPath, type DocumentData, type DocumentReference, type Firestore } from "firebase-admin/firestore";
import { getAgencyCalendarDate } from "../../august-mvp-shell/activity/agency-calendar";
import { AGENCY_SETUP_COLLECTIONS } from "../agency-setup/domain";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import { isWorkingCalendarMonthKey, isWorkingCalendarNonWorkingDate,
  type WorkingCalendarAvailability, type WorkingCalendarBatchWriteResult,
  type WorkingCalendarSnapshot, type WorkingCalendarWriteResult } from "../../working-calendar/types";
import { assertWorkingCalendarAuthority, type WorkingCalendarActor } from "./authority";
import { nextCalendarVersion, parseCalendarHoliday, parseStoredCalendarAvailability, parseStoredCalendarSelection,
  parseWorkingCalendarBatchCommand, parseWorkingCalendarCommand, WORKING_AVAILABILITY_POLICY,
  WORKING_CALENDAR_COLLECTIONS, WorkingCalendarError } from "./domain";

export { WORKING_CALENDAR_COLLECTIONS } from "./domain";
const refs = (db: Firestore, agencyId: string, repId: string) => {
  const agency = db.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(agencyId);
  const calendar = agency.collection(WORKING_CALENDAR_COLLECTIONS.calendars).doc(repId);
  return { agency, dates: calendar.collection(WORKING_CALENDAR_COLLECTIONS.dates),
    availability: calendar.collection(WORKING_CALENDAR_COLLECTIONS.availability), holidays: agency.collection("performanceHolidays") };
};

export async function readWorkingCalendar(actor: WorkingCalendarActor, monthKey: string,
  targetRepId?: string, db = getFirebaseAdminFirestore(), now = new Date()): Promise<WorkingCalendarSnapshot> {
  if (!isWorkingCalendarMonthKey(monthKey)) throw new WorkingCalendarError("INVALID");
  return db.runTransaction(async (tx) => {
    const repId = await assertWorkingCalendarAuthority(tx, db, actor, targetRepId, false, undefined, now);
    const c = refs(db, actor.agencyId, repId);
    const [dates, holidays, availability] = await Promise.all([
      tx.get(c.dates.where(FieldPath.documentId(), ">=", monthKey + "-01").where(FieldPath.documentId(), "<=", monthKey + "-31")),
      tx.get(c.holidays.where(FieldPath.documentId(), ">=", monthKey + "-01").where(FieldPath.documentId(), "<=", monthKey + "-31")),
      tx.get(c.availability.where(FieldPath.documentId(), ">=", monthKey + "-01").where(FieldPath.documentId(), "<=", monthKey + "-31")),
    ]);
    return { userId: actor.userId, agencyId: actor.agencyId, repId, monthKey, today: getAgencyCalendarDate(now),
      selections: dates.docs.map((doc) => {
        return parseStoredCalendarSelection(doc.id, doc.data(), actor.agencyId, repId);
      })
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey)),
      holidays: holidays.docs.flatMap((doc) => {
        const holiday = parseCalendarHoliday(doc.id, doc.data(), actor.agencyId);
        return holiday ? [holiday] : [];
      }).sort((a, b) => a.dateKey.localeCompare(b.dateKey)),
      availability: availability.docs.map((doc) => parseStoredCalendarAvailability(doc.id, doc.data(), actor.agencyId, repId))
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey)) };
  });
}

export async function writeWorkingCalendar(actor: WorkingCalendarActor, input: unknown,
  db = getFirebaseAdminFirestore(), now = new Date()): Promise<Extract<WorkingCalendarWriteResult, { ok: true }>> {
  const command = parseWorkingCalendarCommand(input);
  const timestamp = now.toISOString();
  return db.runTransaction(async (tx) => {
    const repId = await assertWorkingCalendarAuthority(tx, db, actor, command.repId, true, command.dateKey, now, command.monthKey);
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
      expectedVersion: command.expectedVersion, ...(command.monthKey ? { monthKey: command.monthKey } : {}) })).digest("hex");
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
    const selection = changed ? { dateKey: command.dateKey, selected, version: nextCalendarVersion(prior?.version) } : prior;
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

/** One request/transaction confirms the entire monthly intent, never a loop of single-date writes. */
export async function writeWorkingCalendarBatch(actor: WorkingCalendarActor, input: unknown,
  db = getFirebaseAdminFirestore(), now = new Date()): Promise<Extract<WorkingCalendarBatchWriteResult, { ok: true }>> {
  const command = parseWorkingCalendarBatchCommand(input);
  const timestamp = now.toISOString();
  return db.runTransaction(async (tx) => {
    // Entries are unique, sorted and in one valid month. The earliest date enforces the own past cutoff
    // for the whole batch; selected-month validation fences every entry without repeating identity reads.
    const repId = await assertWorkingCalendarAuthority(tx, db, actor, command.repId, true,
      command.entries[0].dateKey, now, command.monthKey);
    const c = refs(db, actor.agencyId, repId);
    const receiptId = createHash("sha256").update(actor.userId + "\n" + command.commandId).digest("hex");
    const receiptRef = c.agency.collection(WORKING_CALENDAR_COLLECTIONS.requests).doc(receiptId);
    const fingerprint = createHash("sha256").update(JSON.stringify({ actorUserId: actor.userId,
      agencyId: actor.agencyId, repId, action: command.action, monthKey: command.monthKey,
      entries: command.entries })).digest("hex");
    const [receipt, dates] = await Promise.all([
      tx.get(receiptRef),
      Promise.all(command.entries.map(async (entry) => {
        const [selection, availability, holiday] = await Promise.all([
          tx.get(c.dates.doc(entry.dateKey)), tx.get(c.availability.doc(entry.dateKey)),
          tx.get(c.holidays.doc(entry.dateKey)),
        ]);
        return { selection, availability, holiday };
      })),
    ]);
    if (receipt.exists) {
      const data = receipt.data()!;
      if (data.actorUserId !== actor.userId || data.agencyId !== actor.agencyId || data.repId !== repId ||
        data.commandId !== command.commandId || data.fingerprint !== fingerprint) throw new WorkingCalendarError("CONFLICT");
      const result = data.result as Extract<WorkingCalendarBatchWriteResult, { ok: true }> | undefined;
      if (!result || result.ok !== true || result.action !== command.action || result.monthKey !== command.monthKey ||
        result.replayed !== false || typeof result.changed !== "boolean" ||
        !Array.isArray(result.selections) || !Array.isArray(result.availability)) throw new WorkingCalendarError("DATA_INVALID");
      const values = command.action === "SET_WORKING_DATES" ? result.selections : result.availability;
      const other = command.action === "SET_WORKING_DATES" ? result.availability : result.selections;
      let changed = false;
      if (other.length || values.length !== command.entries.length || values.some((value, index) => {
        const entry = command.entries[index];
        if (!value || typeof value !== "object" || Array.isArray(value) || value.dateKey !== entry.dateKey ||
          !Number.isSafeInteger(value.version) || value.version < 1 ||
          (value.version !== entry.expectedVersion && value.version !== (entry.expectedVersion ?? 0) + 1)) return true;
        if (value.version !== entry.expectedVersion) changed = true;
        return command.action === "SET_WORKING_DATES"
          ? !("selected" in value) || value.selected !== true
          : !("workingHours" in value) || !("workingHours" in entry) || value.workingHours !== entry.workingHours || value.standardHours !== 8;
      }) || changed !== result.changed) throw new WorkingCalendarError("DATA_INVALID");
      return { ok: true, action: command.action, monthKey: command.monthKey,
        selections: result.selections.map(({ dateKey, selected, version }) => ({ dateKey, selected, version })),
        availability: result.availability.map(({ dateKey, workingHours, standardHours, version }) =>
          ({ dateKey, workingHours, standardHours, version })), changed: false, replayed: true };
    }

    const transitions: { ref: DocumentReference; before: DocumentData | null; after: DocumentData;
      eventType: string; traceCollection: string }[] = [];
    const selections: WorkingCalendarSnapshot["selections"] = [];
    const availability: WorkingCalendarAvailability[] = [];
    for (const [index, entry] of command.entries.entries()) {
      const docs = dates[index];
      const priorSelection = docs.selection.exists
        ? parseStoredCalendarSelection(docs.selection.id, docs.selection.data(), actor.agencyId, repId) : null;
      const holiday = docs.holiday.exists ? parseCalendarHoliday(docs.holiday.id, docs.holiday.data(), actor.agencyId) : null;
      if (command.action === "SET_WORKING_DATES") {
        if ((priorSelection?.version ?? null) !== entry.expectedVersion) throw new WorkingCalendarError("CONFLICT");
        if (!priorSelection?.selected && !isWorkingCalendarNonWorkingDate(entry.dateKey, holiday ? [holiday] : []))
          throw new WorkingCalendarError("INVALID");
        const selection = priorSelection?.selected ? priorSelection :
          { dateKey: entry.dateKey, selected: true, version: nextCalendarVersion(priorSelection?.version) };
        selections.push(selection);
        if (!priorSelection?.selected) transitions.push({ ref: c.dates.doc(entry.dateKey),
          before: docs.selection.exists ? docs.selection.data()! : null,
          after: { ...selection, agencyId: actor.agencyId, repId, updatedAt: timestamp, updatedByUserId: actor.userId },
          eventType: "CALENDAR_SET", traceCollection: WORKING_CALENDAR_COLLECTIONS.trace });
      } else {
        const prior = docs.availability.exists
          ? parseStoredCalendarAvailability(docs.availability.id, docs.availability.data(), actor.agencyId, repId) : null;
        if ((prior?.version ?? null) !== entry.expectedVersion) throw new WorkingCalendarError("CONFLICT");
        // A declaration never silently activates a holiday/weekend. Existing declarations survive removal.
        if (isWorkingCalendarNonWorkingDate(entry.dateKey, holiday ? [holiday] : []) && !priorSelection?.selected)
          throw new WorkingCalendarError("INVALID");
        const workingHours = command.entries[index].workingHours;
        const value: WorkingCalendarAvailability = prior?.workingHours === workingHours ? prior :
          { dateKey: entry.dateKey, workingHours, standardHours: 8, version: nextCalendarVersion(prior?.version) };
        availability.push(value);
        if (prior?.workingHours !== workingHours) transitions.push({ ref: c.availability.doc(entry.dateKey),
          before: docs.availability.exists ? docs.availability.data()! : null,
          after: { ...value, normalizationPolicy: WORKING_AVAILABILITY_POLICY, agencyId: actor.agencyId,
            repId, updatedAt: timestamp, updatedByUserId: actor.userId },
          eventType: "AVAILABILITY_SET", traceCollection: WORKING_CALENDAR_COLLECTIONS.availabilityTrace });
      }
    }
    const result = { ok: true as const, action: command.action, monthKey: command.monthKey,
      selections, availability, changed: transitions.length > 0, replayed: false };
    // No writes occur until every date, eligibility, expected version and value has passed.
    for (const transition of transitions) {
      tx.set(transition.ref, transition.after);
      if (transition.eventType === "AVAILABILITY_SET") appendCompetitionJournal(tx, db, {
        kind: "AVAILABILITY", agencyId: actor.agencyId, repId, dateKey: transition.ref.id,
        entityKey: transition.ref.path, value: transition.after, actorUserId: actor.userId,
        sourceVersion: transition.after.version,
      });
      tx.create(transition.ref.collection(transition.traceCollection).doc(String(transition.after.version)), {
        eventType: transition.eventType, agencyId: actor.agencyId, repId, dateKey: transition.ref.id,
        actorUserId: actor.userId, actorRole: actor.role, commandId: command.commandId,
        monthKey: command.monthKey, occurredAt: timestamp, before: transition.before, after: transition.after,
      });
    }
    tx.create(receiptRef, { actorUserId: actor.userId, agencyId: actor.agencyId, repId,
      commandId: command.commandId, fingerprint, result, occurredAt: timestamp });
    return result;
  });
}
