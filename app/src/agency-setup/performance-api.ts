import type {
  AgencyReport, AgencyTargetValue, PerformancePosition, RepGoalValue, VersionedHistory,
} from "../server/agency-setup/performance-domain";
import type { PerformanceCommand } from "../server/agency-setup/performance-service";
import { OWN_OFFICIAL_GOALS_CHANGED, type OwnOfficialGoal } from "../official-goals/own-goal-state";
import type { HomeAgencySummary } from "../august-mvp-shell/home-agency-state";

export const AGENCY_PERFORMANCE_CHANGED = "zpe:agency-performance-changed";

export type AgencyActuals = {
  month: string;
  today: string;
  targets: AgencyTargetValue;
  allstate: { items: number; baselineItems: number | null; coverageDate: string | null; additions: number; officialReport: boolean };
  vc: { items: number; coverageDate: string | null; officialReport: boolean; mayLagAllstate: boolean };
  ownGoal?: OwnOfficialGoal | null;
};
export type SetupPerformance = {
  launchMonth?: string | null;
  editorAccess: { positions: boolean; targets: boolean; holidays: boolean; reports: boolean };
  positions: PerformancePosition[];
  assignments: Record<string, VersionedHistory<string | null>>;
  repGoals: Record<string, VersionedHistory<RepGoalValue>>;
  targets: VersionedHistory<AgencyTargetValue>;
  holidays: { date: string; name: string; active: boolean; version: number }[];
  reports: AgencyReport[];
  actuals: AgencyActuals;
};
export type ReportingPerformance = Pick<SetupPerformance, "reports" | "actuals" | "editorAccess">;
export class PerformanceApiError extends Error {
  constructor(readonly status: number, readonly reason: string) { super(reason); }
}
async function parseResponse<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) throw new PerformanceApiError(response.status, body?.reason ?? "UNAVAILABLE");
  return body as T;
}
export function loadPerformance(view: "setup", signal?: AbortSignal): Promise<{ ok: true } & SetupPerformance>;
export function loadPerformance(view: "reporting", signal?: AbortSignal): Promise<{ ok: true } & ReportingPerformance>;
export function loadPerformance(view: "summary", signal?: AbortSignal): Promise<HomeAgencySummary>;
export async function loadPerformance(view: "setup" | "reporting" | "summary", signal?: AbortSignal) {
  const response = await fetch(`/api/agency-performance?view=${view}`, {
    cache: "no-store", credentials: "same-origin", signal,
  });
  if (view === "setup") return parseResponse<{ ok: true } & SetupPerformance>(response);
  if (view === "reporting") return parseResponse<{ ok: true } & ReportingPerformance>(response);
  return parseResponse<HomeAgencySummary>(response);
}
export async function savePerformance(command: PerformanceCommand) {
  const result = await parseResponse<{ ok: true; result: unknown }>(await fetch("/api/agency-performance", {
    method: "POST", credentials: "same-origin", cache: "no-store",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(command),
  }));
  if (typeof window !== "undefined" && ["REP_GOAL", "ASSIGN_POSITION", "POSITION_CREATE", "POSITION_UPDATE"].includes(command.action)) {
    window.dispatchEvent(new Event(OWN_OFFICIAL_GOALS_CHANGED));
  }
  if (typeof window !== "undefined") window.dispatchEvent(new Event(AGENCY_PERFORMANCE_CHANGED));
  return result;
}
export async function loadAgencyReport(stream: "ALLSTATE" | "VC", submissionDay: string) {
  const params = new URLSearchParams({ view: "report", stream, submissionDay });
  const response = await fetch(`/api/agency-performance?${params}`, { cache: "no-store", credentials: "same-origin" });
  const result = await parseResponse<{ ok: true; report: AgencyReport }>(response);
  return result.report;
}
