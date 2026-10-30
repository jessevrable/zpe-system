import type { DailyActivityGoal, RepGoal } from "../august-mvp-shell/mvp-setup/types";
import type { RepStatsValue } from "../august-mvp-shell/stats/types";
import type { DailyThresholds } from "../server/agency-setup/performance-domain";

export type OwnOfficialGoalScope = {
  userId: string;
  agencyId: string;
  repId: string;
  date: string;
  month: string;
};
export type OwnOfficialGoal = {
  positionId: string | null;
  positionName: string | null;
  monthlyItems: number | null;
  daily: DailyThresholds | null;
  monthlySource: string;
};
export type OwnOfficialGoalResponse = {
  ok: true;
  scope: OwnOfficialGoalScope;
  ownGoal: OwnOfficialGoal;
};
export type OwnOfficialGoalReadState =
  | { kind: "protected" }
  | { kind: "loading"; key: string }
  | { kind: "unavailable"; key: string }
  | { kind: "available"; key: string; scope: OwnOfficialGoalScope; ownGoal: OwnOfficialGoal };

export const OWN_OFFICIAL_GOALS_CHANGED = "zpe:official-goals-changed";

/** A report month changes only read context; the server still derives OWN_REP. */
export function selectOwnOfficialGoalMonth(scope: OwnOfficialGoalScope, month: unknown): OwnOfficialGoalScope | undefined {
  return typeof month === "string" && /^\d{4}-(?:0[1-9]|1[0-2])$/.test(month)
    && month <= scope.date.slice(0, 7) ? { ...scope, month } : undefined;
}

export function ownOfficialGoalScopeKey(scope: OwnOfficialGoalScope): string {
  return JSON.stringify([scope.userId, scope.agencyId, scope.repId, scope.date, scope.month]);
}

export function ownOfficialGoalReadKey(scope: OwnOfficialGoalScope, accessKey: string, pathname: string | null): string {
  return JSON.stringify([ownOfficialGoalScopeKey(scope), accessKey, pathname]);
}

export function currentOwnOfficialGoalReadState(snapshot: OwnOfficialGoalReadState, key: string | null): OwnOfficialGoalReadState {
  return !key ? { kind: "protected" } : snapshot.kind !== "protected" && snapshot.key === key
    ? snapshot : { kind: "loading", key };
}

function validNullableText(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}
function validTarget(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000;
}
export function isResolvedOfficialGoal(value: unknown): value is OwnOfficialGoal {
  if (!value || typeof value !== "object") return false;
  const goal = value as Partial<OwnOfficialGoal>;
  return validNullableText(goal.positionId) && validNullableText(goal.positionName) &&
    (goal.monthlyItems === null || validTarget(goal.monthlyItems)) &&
    typeof goal.monthlySource === "string" &&
    (goal.daily === null || Boolean(goal.daily && validTarget(goal.daily.calls) &&
      validTarget(goal.daily.policyQuotes) && validTarget(goal.daily.soldPolicies) && validTarget(goal.daily.talkMinutes)));
}

/** The response can establish only the exact own identity, agency day and report month requested. */
export function matchesOwnOfficialGoalResponse(value: unknown, scope: OwnOfficialGoalScope): value is OwnOfficialGoalResponse {
  if (!value || typeof value !== "object") return false;
  const response = value as Partial<OwnOfficialGoalResponse>;
  return response.ok === true && Boolean(response.scope &&
    ownOfficialGoalScopeKey(response.scope) === ownOfficialGoalScopeKey(scope)) && isResolvedOfficialGoal(response.ownGoal);
}

/** Maps resolved values only; no goal resolution, fallback, calendar or arithmetic lives here. */
export function adaptOwnOfficialGoal(state: OwnOfficialGoalReadState): {
  officialGoal: OwnOfficialGoal | undefined;
  goal: RepGoal | undefined;
  dailyGoals: readonly DailyActivityGoal[];
} {
  if (state.kind !== "available") return { officialGoal: undefined, goal: undefined, dailyGoals: [] };
  return adaptResolvedOfficialGoal(state.scope, state.ownGoal);
}

/** Pure value adapter; authority and identity remain with each distinct reader. */
export function adaptResolvedOfficialGoal(scope: { repId: string; month: string }, ownGoal: OwnOfficialGoal): {
  officialGoal: OwnOfficialGoal; goal: RepGoal | undefined; dailyGoals: readonly DailyActivityGoal[];
} {
  const goal: RepGoal | undefined = ownGoal.monthlyItems === null ? undefined : {
    id: `rep-goal-${scope.repId}-${scope.month}`, repId: scope.repId, periodKey: scope.month,
    metric: "SOLD_ALLSTATE_ITEMS", targetValue: ownGoal.monthlyItems, unit: "items",
    official: true, repEditable: false, mutationConnected: true, boundary: "AGENCY_SETUP_OFFICIAL_GOAL",
  };
  const daily = ownGoal.daily;
  const definitions = daily ? [
    { id: "daily-goal-calls", metric: "CALLS", targetValue: daily.calls, unit: "count" },
    { id: "daily-goal-quotes", metric: "POLICY_QUOTES", targetValue: daily.policyQuotes, unit: "count" },
    { id: "daily-goal-policies", metric: "SOLD_POLICIES", targetValue: daily.soldPolicies, unit: "count" },
    { id: "daily-goal-talk", metric: "TALK_TIME_MINUTES", targetValue: daily.talkMinutes, unit: "minutes" },
  ] as const : [];
  return { officialGoal: ownGoal, goal, dailyGoals: definitions.map((entry) => ({
    ...entry, official: true, period: "DAILY", mutationConnected: true, boundary: "AGENCY_SETUP_PYRAMID",
  })) };
}

/** Keep an unavailable read from masquerading as a missing configured goal. */
export function guardOwnOfficialGoalResult<T>(state: OwnOfficialGoalReadState, result: RepStatsValue<T>): RepStatsValue<T> {
  if (state.kind === "available") return result;
  return {
    kind: "protected", reason: state.kind === "loading" ? "NOT_YET_LOADED" : "PROTECTED_UNAVAILABLE",
    label: state.kind === "loading" ? "Loading" : "Unavailable",
    detail: state.kind === "loading" ? "Loading official goals." : "Official goals unavailable.",
    appLocalOnly: false, productionActivityTruthSlice: false, officialSharedTruth: false,
  };
}

/** A generation fence also rejects late responses from loaders that ignore abort. */
export function createOwnOfficialGoalReader() {
  let generation = 0;
  let controller: AbortController | undefined;
  function cancel() { generation += 1; controller?.abort(); }
  return {
    cancel,
    async read(scope: OwnOfficialGoalScope, key: string,
      load: (signal: AbortSignal) => Promise<unknown>, publish: (state: OwnOfficialGoalReadState) => void) {
      cancel();
      const current = generation;
      const request = new AbortController();
      controller = request;
      publish({ kind: "loading", key });
      try {
        const response = await load(request.signal);
        if (request.signal.aborted || current !== generation) return;
        publish(matchesOwnOfficialGoalResponse(response, scope)
          ? { kind: "available", key, scope: response.scope, ownGoal: response.ownGoal }
          : { kind: "unavailable", key });
      } catch {
        if (!request.signal.aborted && current === generation) publish({ kind: "unavailable", key });
      }
    },
  };
}

/** Revalidate on returning to the visible workspace, without polling or hidden reads. */
export function observeOwnOfficialGoalRevalidation({ windowTarget, documentTarget, isVisible, refresh, invalidate }: {
  windowTarget: Pick<EventTarget, "addEventListener" | "removeEventListener">;
  documentTarget: Pick<EventTarget, "addEventListener" | "removeEventListener">;
  isVisible: () => boolean;
  refresh: () => Promise<void>;
  invalidate: () => void;
}): () => void {
  let active = true;
  let generation = 0;
  let scheduled = false;
  function onReturn() {
    if (!active) return;
    if (!isVisible()) {
      generation += 1; scheduled = false; invalidate();
      return;
    }
    // Focus and visibility commonly arrive together; one read is sufficient.
    if (scheduled) return;
    scheduled = true;
    const current = generation;
    void Promise.resolve().then(() => {
      if (!active || current !== generation) return;
      scheduled = false;
      if (isVisible()) return refresh();
      invalidate();
    });
  }
  windowTarget.addEventListener("focus", onReturn);
  documentTarget.addEventListener("visibilitychange", onReturn);
  return () => {
    active = false; generation += 1;
    windowTarget.removeEventListener("focus", onReturn);
    documentTarget.removeEventListener("visibilitychange", onReturn);
  };
}
