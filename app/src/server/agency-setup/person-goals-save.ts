import "server-only";
import { Timestamp, type DocumentData, type Firestore, type Transaction } from "firebase-admin/firestore";
import { AGENCY_SETUP_COLLECTIONS, type AgencySetupPermission, type PersonGoalsSaveInput } from "./domain";
import type { AgencySetupActor } from "./firestore-service";
import { DELETED_REP_IDS } from "./deletion-guard";
import { goalsLaunchMonth } from "./goals-release";
import {
  DEFAULT_POSITIONS, agencyMonth, editableMonth, isMonthKey, nonNegativeItems,
  performancePositionsVersion, selectDated, upsertDated, validDaily,
  type PerformancePosition, type RepGoalValue, type VersionedHistory,
} from "./performance-domain";

export type PersonGoalsSaveState = {
  repId: string;
  agencyMonth: string;
  positions: PerformancePosition[];
  assignment: VersionedHistory<string | null> | null;
  individual: VersionedHistory<RepGoalValue> | null;
};
export class PersonGoalsSaveError extends Error {
  constructor(readonly reason: "GOALS_INVALID" | "GOALS_CHANGED" | "GOALS_MONTH_CHANGED" | "GOALS_REP_INELIGIBLE") { super(reason); }
}
const invalid = () => new PersonGoalsSaveError("GOALS_INVALID");
const version = (value: unknown): value is number => Number.isSafeInteger(value) && typeof value === "number" && value >= 0;
const id = (value: unknown): value is string => typeof value === "string" && /^[a-zA-Z0-9_-]{1,100}$/.test(value);

export function validPersonGoalsInput(value: unknown): value is PersonGoalsSaveInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const input = value as Record<string, unknown>;
  if (Object.keys(input).some((key) => !["agencyMonth", "expectedAssignmentVersion", "expectedGoalVersion", "expectedPositionsVersion", "position", "monthly"].includes(key)) ||
    typeof input.agencyMonth !== "string" || !isMonthKey(input.agencyMonth) || !version(input.expectedAssignmentVersion) ||
    !version(input.expectedGoalVersion) || typeof input.expectedPositionsVersion !== "string" || input.expectedPositionsVersion.length > 30000) return false;
  if (input.position !== undefined) {
    const p = input.position as Record<string, unknown>;
    if (!p || typeof p !== "object" || Array.isArray(p) || Object.keys(p).some((key) => key !== "positionId") ||
      (p.positionId !== null && !id(p.positionId))) return false;
  }
  if (input.monthly !== undefined) {
    const m = input.monthly as Record<string, unknown>;
    if (!m || typeof m !== "object" || Array.isArray(m) || Object.keys(m).some((key) => !["effectiveMonth", "monthlyItems"].includes(key)) ||
      typeof m.effectiveMonth !== "string" || !isMonthKey(m.effectiveMonth) || (m.monthlyItems !== null && !nonNegativeItems(m.monthlyItems))) return false;
  }
  return input.position !== undefined || input.monthly !== undefined;
}

function history<T>(data: DocumentData | undefined, agencyId: string, valid: (value: unknown) => boolean): VersionedHistory<T> | null {
  if (!data) return null;
  if (data.agencyId !== agencyId || !version(data.version) || !Array.isArray(data.history)) throw invalid();
  const months = new Set<string>();
  for (const entry of data.history) {
    if (!entry || !isMonthKey(entry.effectiveMonth) || months.has(entry.effectiveMonth) || !valid(entry.value)) throw invalid();
    months.add(entry.effectiveMonth);
  }
  return { version: data.version, history: data.history };
}

export async function readPersonGoalsSaveState(tx: Transaction, db: Firestore, actor: AgencySetupActor, repId: string, now: Date): Promise<PersonGoalsSaveState> {
  if (!id(repId)) throw invalid();
  const root = db.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(actor.agencyId);
  const [positionsSnapshot, assignment, individual, tombstone] = await Promise.all([
    tx.get(root.collection("performancePositions")), tx.get(root.collection("performanceAssignments").doc(repId)),
    tx.get(root.collection("performanceRepGoals").doc(repId)), tx.get(db.collection(DELETED_REP_IDS).doc(repId)),
  ]);
  if (tombstone.exists) throw new PersonGoalsSaveError("GOALS_REP_INELIGIBLE");
  if ([assignment, individual].some((snapshot) => snapshot.exists && snapshot.data()?.repId !== repId)) throw invalid();
  const positions = positionsSnapshot.docs.map((snapshot): PerformancePosition => {
    const data = snapshot.data();
    if (!id(snapshot.id) || typeof data.name !== "string" || data.name.trim().length < 2 || data.name.length > 100) throw invalid();
    const saved = history<{ monthlyItems: number; daily: import("./performance-domain").DailyThresholds }>(data, actor.agencyId,
      (value) => !!value && typeof value === "object" && nonNegativeItems((value as { monthlyItems: unknown }).monthlyItems) && validDaily((value as { daily: unknown }).daily));
    if (!saved || !saved.history.length) throw invalid();
    return { id: snapshot.id, name: data.name, ...saved };
  });
  // Explicit missing reads also fence concurrent replacement of built-in defaults.
  await Promise.all(DEFAULT_POSITIONS.map((position) => tx.get(root.collection("performancePositions").doc(position.id))));
  return {
    repId, agencyMonth: agencyMonth(now),
    positions: [...DEFAULT_POSITIONS.filter((position) => !positions.some((saved) => saved.id === position.id)), ...positions],
    assignment: history<string | null>(assignment.data(), actor.agencyId, (value) => value === null || id(value)),
    individual: history<RepGoalValue>(individual.data(), actor.agencyId, (value) => !!value && typeof value === "object" &&
      ((value as RepGoalValue).monthlyItems === null || nonNegativeItems((value as RepGoalValue).monthlyItems)) &&
      ((value as RepGoalValue).daily === null || validDaily((value as RepGoalValue).daily))),
  };
}

export async function preparePersonGoalsSave(tx: Transaction, db: Firestore, actor: AgencySetupActor,
  input: PersonGoalsSaveInput, projected: { repId: string; eligible: boolean }, now: Date,
  authorize: (permissions: readonly AgencySetupPermission[]) => Promise<unknown>) {
  if (!validPersonGoalsInput(input)) throw invalid();
  if (!projected.eligible) throw new PersonGoalsSaveError("GOALS_REP_INELIGIBLE");
  const before = await readPersonGoalsSaveState(tx, db, actor, projected.repId, now);
  if (input.agencyMonth !== before.agencyMonth || (input.monthly && !editableMonth(input.monthly.effectiveMonth, before.agencyMonth)))
    throw new PersonGoalsSaveError("GOALS_MONTH_CHANGED");
  if (input.expectedAssignmentVersion !== (before.assignment?.version ?? 0) || input.expectedGoalVersion !== (before.individual?.version ?? 0) ||
    input.expectedPositionsVersion !== performancePositionsVersion(before.positions)) throw new PersonGoalsSaveError("GOALS_CHANGED");
  const positionChanged = input.position !== undefined && input.position.positionId !== (selectDated(before.assignment?.history ?? [], before.agencyMonth) ?? null);
  if (input.position?.positionId && !before.positions.some((position) => position.id === input.position!.positionId)) throw invalid();
  const exactMonthly = input.monthly && before.individual?.history.find((entry) => entry.effectiveMonth === input.monthly!.effectiveMonth);
  const monthlyChanged = input.monthly !== undefined && (exactMonthly ? input.monthly.monthlyItems !== exactMonthly.value.monthlyItems :
    input.monthly.monthlyItems !== null || selectDated(before.individual?.history ?? [], input.monthly.effectiveMonth)?.monthlyItems != null);
  if (positionChanged) await authorize(["VIEW_REP_PROFILE", "ASSIGN_PERFORMANCE_POSITION_TO_REP"]);
  if (monthlyChanged) await authorize(["VIEW_REP_OFFICIAL_GOALS", "EDIT_OFFICIAL_REP_GOALS"]);
  const state = { ...before };
  if (positionChanged) state.assignment = { version: (before.assignment?.version ?? 0) + 1,
    history: upsertDated(before.assignment?.history ?? [], before.agencyMonth, input.position!.positionId) };
  if (monthlyChanged) {
    const month = input.monthly!.effectiveMonth;
    const cutoff = goalsLaunchMonth();
    // Preserve an existing entry's daily value; never create a new post-cutoff daily override.
    const daily = (cutoff && month >= cutoff ? before.individual?.history.find((entry) => entry.effectiveMonth === month)?.value :
      selectDated(before.individual?.history ?? [], month))?.daily ?? null;
    state.individual = { version: (before.individual?.version ?? 0) + 1,
      history: upsertDated(before.individual?.history ?? [], month, { monthlyItems: input.monthly!.monthlyItems, daily }) };
  }
  return {
    state, changed: positionChanged || monthlyChanged, positionChanged, monthlyChanged,
    write() {
      const root = db.collection(AGENCY_SETUP_COLLECTIONS.agencies).doc(actor.agencyId);
      for (const [changed, collection, eventType, period, prior, after] of [
        [positionChanged, "performanceAssignments", "ASSIGN_POSITION", before.agencyMonth, before.assignment, state.assignment],
        [monthlyChanged, "performanceRepGoals", "REP_GOAL", input.monthly?.effectiveMonth, before.individual, state.individual],
      ] as const) {
        if (!changed) continue;
        tx.set(root.collection(collection).doc(projected.repId), { agencyId: actor.agencyId, repId: projected.repId, ...after });
        const ref = db.collection(AGENCY_SETUP_COLLECTIONS.auditEvents).doc();
        tx.create(ref, { eventId: ref.id, eventType: "AGENCY_PERFORMANCE_CHANGE", agencyId: actor.agencyId,
          actorUserId: actor.userId, actorType: "ADMIN", entityType: eventType, entityId: projected.repId,
          targetRepId: projected.repId, period, reason: null, before: prior, after, occurredAt: Timestamp.now(), outcome: "SUCCESS" });
      }
    },
  };
}
