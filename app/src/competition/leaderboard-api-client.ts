import { CompetitionApiError } from "./api-client";
import type { CompetitionLeaderboardSnapshot, CompetitionLeaderboardView } from "./leaderboard-api";
import type { CompetitionDetail, CompetitionSummary } from "./api";
import { previousCompetitionWeek } from "./periods";
import { validateCompetitionDefinition } from "./validation";
import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";

const object = (value: unknown): value is Record<string, unknown> => Boolean(value && typeof value === "object" && !Array.isArray(value));
const identity = (value: unknown): value is string => typeof value === "string" && Boolean(value) && value.trim() === value && !value.includes("/");
const timestamp = (value: unknown): value is string => typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) && isCalendarDateKey(value.slice(0, 10)) && Number.isFinite(Date.parse(value));
const nonnegative = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
const positive = (value: unknown): value is number => nonnegative(value) && value > 0;
function summary(value: unknown, state: "ACTIVE" | "FINALIZED" | "AWAITING_FINALIZATION"): value is CompetitionSummary {
  return object(value) && typeof value.id === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value.id) &&
    typeof value.name === "string" && Boolean(value.name.trim()) && value.state === state && value.hasResult === (state === "FINALIZED") &&
    typeof value.startDate === "string" && isCalendarDateKey(value.startDate) && typeof value.endDate === "string" &&
    isCalendarDateKey(value.endDate) && value.startDate <= value.endDate && positive(value.version) &&
    positive(value.definitionVersion) && value.definitionVersion <= value.version &&
    (value.scoringVersion === undefined || positive(value.scoringVersion) && value.scoringVersion <= value.version) &&
    timestamp(value.cutoffAt) && Date.parse(value.cutoffAt) > Date.parse(value.endDate + "T23:59:59Z") &&
    (value.canFinalize === undefined || typeof value.canFinalize === "boolean" && (state === "AWAITING_FINALIZATION" || value.canFinalize === false));
}
function eligibleReps(value: unknown): boolean {
  return Array.isArray(value) && value.every(rep => object(rep) && identity(rep.id) && typeof rep.displayName === "string" && Boolean(rep.displayName.trim())) &&
    new Set(value.map(rep => rep.id)).size === value.length;
}
function exact(value: unknown) {
  return object(value) && typeof value.numerator === "string" && /^\d+$/.test(value.numerator) && typeof value.denominator === "string" && /^\d+$/.test(value.denominator) && BigInt(value.denominator) > BigInt(0);
}
function row(value: unknown) {
  return object(value) && identity(value.repId) && typeof value.displayName === "string" && Boolean(value.displayName.trim()) &&
    nonnegative(value.rank) && value.rank > 0 && exact(value.total) && object(value.metricTotals) &&
    Object.entries(value.metricTotals).every(([id, quantity]) => /^[A-Za-z0-9_-]{1,128}$/.test(id) && nonnegative(quantity));
}
function board(value: unknown) {
  return object(value) && (value.status === "COMPUTABLE" || value.status === "NOT_COMPUTABLE") && timestamp(value.asOf) &&
    typeof value.hasAcceptedInputs === "boolean" && Array.isArray(value.issues) && value.issues.every(issue => typeof issue === "string") &&
    Array.isArray(value.rows) && value.rows.every(row) && new Set(value.rows.map(item => item.repId)).size === value.rows.length &&
    (value.status === "COMPUTABLE" || value.rows.length === 0);
}
function privateScore(value: unknown) {
  return object(value) && row(value) && Array.isArray(value.days) && value.days.every(day => object(day) &&
    typeof day.dateKey === "string" && isCalendarDateKey(day.dateKey) && nonnegative(day.goalsHit) && day.goalsHit <= 4 && typeof day.bonusEligible === "boolean" && exact(day.total) && exact(day.bonus) &&
    Array.isArray(day.contributions) && day.contributions.every(contribution => object(contribution) && identity(contribution.metricRuleId) &&
      typeof contribution.name === "string" && nonnegative(contribution.quantity) && (contribution.mode === "UNIT" || contribution.mode === "DAILY_GOAL_PROGRESS") &&
      [contribution.points, contribution.multiplier, contribution.factor].every(rate => typeof rate === "string" && /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(rate)) &&
      (contribution.goal === null || nonnegative(contribution.goal) && contribution.goal > 0) && exact(contribution.contribution)));
}
function detail(value: unknown, state: "ACTIVE" | "FINALIZED"): value is CompetitionDetail {
  if (!object(value) || !summary(value.summary, state) ||
    !object(value.definition) || validateCompetitionDefinition(value.definition as CompetitionDetail["definition"], { allowNoEnabledScoring: true }).length ||
    !board(value.board) || typeof value.summary.startDate !== "string" || !isCalendarDateKey(value.summary.startDate) ||
    typeof value.summary.endDate !== "string" || !isCalendarDateKey(value.summary.endDate) || value.summary.endDate < value.summary.startDate ||
    value.definition.startDate !== value.summary.startDate || value.definition.endDate !== value.summary.endDate || value.definition.name !== value.summary.name ||
    !(value.breakdown === null || privateScore(value.breakdown)) || !Array.isArray(value.goals) || !value.goals.every(goal => object(goal) && identity(goal.repId) && typeof goal.monthKey === "string" && /^\d{4}-(?:0[1-9]|1[0-2])$/.test(goal.monthKey) && typeof goal.provenance === "string" && object(goal.targets) && Object.values(goal.targets).every(target => target === null || nonnegative(target))) ||
    !Array.isArray(value.participants) || !value.participants.every(participant => object(participant) && identity(participant.repId) && typeof participant.displayName === "string" && participant.displayName.trim()) ||
    !Array.isArray(value.excludedParticipantRepIds) || !value.excludedParticipantRepIds.every(identity)) return false;
  return state === "FINALIZED" ? object(value.result) && board(value.result.board) && object(value.board) && value.board.status === "COMPUTABLE" && object(value.result.board) && value.result.board.status === "COMPUTABLE" && timestamp(value.result.finalizedAt) &&
    value.result.cutoffAt === value.summary.cutoffAt && value.summary.hasResult === true : value.result === null && value.summary.hasResult === false;
}
export async function loadCompetitionLeaderboard(view: CompetitionLeaderboardView, repId?: string, signal?: AbortSignal): Promise<CompetitionLeaderboardSnapshot> {
  const q = new URLSearchParams({ view }); if (repId) q.set("repId", repId);
  const response = await fetch(`/api/competitions/leaderboard?${q}`, { cache: "no-store", credentials: "same-origin", signal });
  const body: unknown = await response.json().catch(() => null);
  if (!object(body) || typeof body.ok !== "boolean") throw new CompetitionApiError("UNAVAILABLE", "Leaderboard data is unavailable.");
  if (!response.ok || !body.ok) throw new CompetitionApiError(typeof body.reason === "string" ? body.reason : "UNAVAILABLE", typeof body.message === "string" ? body.message : "Leaderboard data is unavailable.");
  const snapshot = body.snapshot;
  let valid = false;
  if (object(snapshot) && snapshot.view === view && identity(snapshot.agencyId) && identity(snapshot.userId) &&
    typeof snapshot.isAdmin === "boolean" && (snapshot.ownRepId === null || identity(snapshot.ownRepId)) &&
    typeof snapshot.today === "string" && isCalendarDateKey(snapshot.today) && eligibleReps(snapshot.eligibleReps) && Array.isArray(snapshot.results) && Array.isArray(snapshot.pending)) {
    if (view === "current") valid = snapshot.window === null && snapshot.results.length === 0 && snapshot.pending.length === 0 && (snapshot.current === null || detail(snapshot.current, "ACTIVE") && snapshot.current.summary.startDate <= snapshot.today && snapshot.current.summary.endDate >= snapshot.today);
    else {
      const week = previousCompetitionWeek(snapshot.today);
      const results = snapshot.results, pending = snapshot.pending;
      valid = snapshot.current === null && object(snapshot.window) && snapshot.window.startDate === week.startDate && snapshot.window.endDate === week.endDate &&
        results.every(result => detail(result, "FINALIZED") && result.summary.endDate >= week.startDate && result.summary.endDate <= week.endDate) &&
        new Set(results.map(result => result.summary.id)).size === results.length &&
        pending.every(item => summary(item, "AWAITING_FINALIZATION") && item.endDate >= week.startDate && item.endDate <= week.endDate) &&
        new Set(pending.map(item => item.id)).size === pending.length &&
        !pending.some(item => results.some(result => result.summary.id === item.id));
    }
  }
  if (!valid) throw new CompetitionApiError("UNAVAILABLE", "A complete current leaderboard is unavailable.");
  return snapshot as CompetitionLeaderboardSnapshot;
}
