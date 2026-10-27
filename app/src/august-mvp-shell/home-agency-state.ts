import type { AuthSessionState } from "../auth/auth-session";
import type { AgencyActuals } from "../agency-setup/performance-api";
import { isCalendarDateKey } from "./activity/agency-calendar";

export type HomeAgencyScope = { userId: string; agencyId: string; date: string; month: string };
export type HomeAgencyActuals = Pick<AgencyActuals, "month" | "today" | "allstate" | "vc">;
export type HomeAgencySummary = HomeAgencyActuals & { ok: true; scope: HomeAgencyScope };
export type HomeAgencyReadState =
  | { kind: "protected" }
  | { kind: "loading"; key: string }
  | { kind: "unavailable"; key: string }
  | { kind: "available"; key: string; actuals: HomeAgencyActuals };

/** A client scope fences display only; the server still resolves every read. */
export function homeAgencyScope(session: AuthSessionState, date: string, verificationUnavailable = false): HomeAgencyScope | undefined {
  if (verificationUnavailable || session.kind !== "authenticated" || !isCalendarDateKey(date)) return undefined;
  const { context } = session;
  const required = context.role === "ADMIN" ? ["VIEW_AGENCY_GOALS", "VIEW_AGENCY_ITEM_TOTAL"]
    : context.role === "REP" ? ["VIEW_HOME_REP_MODE", "VIEW_OWN_GOALS"] : undefined;
  if (!required || !required.every((permission) => context.capabilities.includes(permission)) ||
    !context.user.id || !context.user.agencyId) return undefined;
  return { userId: context.user.id, agencyId: context.user.agencyId, date, month: date.slice(0, 7) };
}

export function homeAgencyReadKey(scope: HomeAgencyScope, accessKey: string, pathname: string | null): string {
  return JSON.stringify([scope.userId, scope.agencyId, scope.date, scope.month, accessKey, pathname]);
}

export function currentHomeAgencyReadState(snapshot: HomeAgencyReadState, key: string | null): HomeAgencyReadState {
  return !key ? { kind: "protected" } : snapshot.kind !== "protected" && snapshot.key === key
    ? snapshot : { kind: "loading", key };
}

function validItems(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}
function validCoverage(value: unknown, scope: HomeAgencyScope): boolean {
  return value === null || typeof value === "string" && isCalendarDateKey(value) &&
    value.startsWith(scope.month + "-") && value <= scope.date;
}

export function matchesHomeAgencySummary(value: unknown, scope: HomeAgencyScope): value is HomeAgencySummary {
  if (!value || typeof value !== "object") return false;
  const response = value as Partial<HomeAgencySummary>;
  const actuals = response as Partial<HomeAgencyActuals>;
  return response.ok === true && response.scope?.userId === scope.userId &&
    response.scope.agencyId === scope.agencyId && response.scope.date === scope.date && response.scope.month === scope.month &&
    actuals.month === scope.month && actuals.today === scope.date && Boolean(
      actuals.allstate && validItems(actuals.allstate.items) && validItems(actuals.allstate.additions) &&
      (actuals.allstate.baselineItems === null || validItems(actuals.allstate.baselineItems)) &&
      validCoverage(actuals.allstate.coverageDate, scope) && typeof actuals.allstate.officialReport === "boolean" &&
      actuals.vc && validItems(actuals.vc.items) && validCoverage(actuals.vc.coverageDate, scope) &&
      typeof actuals.vc.officialReport === "boolean" && typeof actuals.vc.mayLagAllstate === "boolean");
}

/** Late requests cannot publish across route, access, account or agency-day changes. */
export function createHomeAgencyReader() {
  let generation = 0;
  let controller: AbortController | undefined;
  function cancel() { generation += 1; controller?.abort(); }
  return {
    cancel,
    async read(scope: HomeAgencyScope, key: string, load: (signal: AbortSignal) => Promise<unknown>,
      publish: (state: HomeAgencyReadState) => void) {
      cancel();
      const current = generation;
      controller = new AbortController();
      const request = controller;
      publish({ kind: "loading", key });
      try {
        const response = await load(request.signal);
        if (request.signal.aborted || current !== generation) return;
        publish(matchesHomeAgencySummary(response, scope) ? {
          kind: "available", key, actuals: {
            month: response.month, today: response.today, allstate: response.allstate, vc: response.vc,
          },
        } : { kind: "unavailable", key });
      } catch {
        if (!request.signal.aborted && current === generation) publish({ kind: "unavailable", key });
      }
    },
  };
}
