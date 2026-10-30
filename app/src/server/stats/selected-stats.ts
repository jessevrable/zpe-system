import "server-only";
import type { Firestore } from "firebase-admin/firestore";
import { getFirebaseAdminFirestore } from "../firebase/admin";
import { assertActorInTransaction } from "../agency-setup/firestore-service";
import { readPersonalOfficialGoal } from "../agency-setup/performance-service";
import { readWorkingCalendar } from "../working-calendar/service";
import type { WorkingCalendarActor } from "../working-calendar/authority";
import { assertSelectedActivityTarget, readSelectedActivityRows, readSelectedActivityTargets } from "../activity/selected-activity-read";
import { getAgencyCalendarDate } from "../../august-mvp-shell/activity/agency-calendar";
import { priorReportPeriod, reportMonthPeriod } from "../../august-mvp-shell/stats/report-stats";
import type { AdminStatsInput, AdminStatsResponse, AdminStatsRosterResponse } from "../../admin-stats/types";

// Existing catalog names; no mutation or personal-Rep participation is required.
export const SELECTED_STATS_PERMISSIONS = ["VIEW_REP_STATS", "VIEW_REP_DATA", "VIEW_REP_ACTIVITY", "VIEW_REP_OFFICIAL_GOALS"] as const;
export type AdminStatsActor = WorkingCalendarActor & { role: "ADMIN" };

export async function readAdminStatsRoster(actor: AdminStatsActor, db = getFirebaseAdminFirestore(), now = new Date()): Promise<AdminStatsRosterResponse> {
  await db.runTransaction((tx) => assertActorInTransaction(tx, db, actor, SELECTED_STATS_PERMISSIONS));
  const targets = await readSelectedActivityTargets(db, actor);
  await db.runTransaction((tx) => assertActorInTransaction(tx, db, actor, SELECTED_STATS_PERMISSIONS));
  return { ok: true, scope: { userId: actor.userId, agencyId: actor.agencyId, date: getAgencyCalendarDate(now) }, targets };
}

/** Reuse existing source readers; an optional unavailable input cannot erase confirmed Activity totals. */
export async function readSelectedAdminStats(actor: AdminStatsActor, repId: string, month: string,
  db: Firestore = getFirebaseAdminFirestore(), now = new Date()): Promise<AdminStatsResponse> {
  const today = getAgencyCalendarDate(now);
  if (month > today.slice(0, 7)) throw new Error("INVALID_STATS_MONTH");
  const period = reportMonthPeriod(month, now), priorMonth = (priorReportPeriod(period, now) ?? period).key;
  await db.runTransaction((tx) => assertSelectedActivityTarget(tx, db, actor, repId, SELECTED_STATS_PERMISSIONS));
  async function input<T>(read: () => Promise<T>): Promise<AdminStatsInput<T>> {
    try { return { kind: "available", value: await read() }; } catch { return { kind: "unavailable" }; }
  }
  const [activity, officialGoal, calendar, priorCalendar] = await Promise.all([
    input(async () => (await readSelectedActivityRows(db, actor, repId, SELECTED_STATS_PERMISSIONS)).rows),
    input(() => readPersonalOfficialGoal({ agencyId: actor.agencyId, repId, month }, db, now)),
    input(() => readWorkingCalendar(actor, month, repId, db, now)),
    input(() => readWorkingCalendar(actor, priorMonth, repId, db, now)),
  ]);
  // Close the current identity, all dependency scopes and target checks again after asynchronous input reads.
  // Revocation/agency change is a denied report, never a partial success or a statistical zero.
  const target = await db.runTransaction((tx) => assertSelectedActivityTarget(tx, db, actor, repId, SELECTED_STATS_PERMISSIONS));
  return { ok: true, scope: { userId: actor.userId, agencyId: actor.agencyId, repId, month, date: today }, target,
    activity, officialGoal, calendar, priorCalendar, priorMonth };
}
