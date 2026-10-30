import type { ActivityOfficialRow } from "../august-mvp-shell/activity/types";
import type { OwnOfficialGoal } from "../official-goals/own-goal-state";
import type { WorkingCalendarSnapshot } from "../working-calendar/types";

export type AdminStatsActorScope = { userId: string; agencyId: string; date: string };
export type AdminStatsScope = AdminStatsActorScope & { repId: string; month: string };
export type AdminStatsTarget = { id: string; displayName: string };
export type AdminStatsInput<T> = { kind: "available"; value: T } | { kind: "unavailable" };
export type AdminStatsRosterResponse = { ok: true; scope: AdminStatsActorScope; targets: AdminStatsTarget[] };
export type AdminStatsResponse = {
  ok: true; scope: AdminStatsScope; target: AdminStatsTarget;
  activity: AdminStatsInput<ActivityOfficialRow[]>;
  officialGoal: AdminStatsInput<OwnOfficialGoal>;
  calendar: AdminStatsInput<WorkingCalendarSnapshot>;
  priorCalendar: AdminStatsInput<WorkingCalendarSnapshot>;
  priorMonth: string;
};
