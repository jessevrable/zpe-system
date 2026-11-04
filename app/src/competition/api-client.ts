import type { CompetitionActivationBlocker, CompetitionBoard, CompetitionCommand, CompetitionMutationResult, CompetitionReadResult, CompetitionResultsSnapshot, CompetitionScoringPreview, CompetitionScoringPreviewRequest, CompetitionSnapshot } from "./api";
import { isCalendarDateKey } from "../august-mvp-shell/activity/agency-calendar";

export const COMPETITION_CHANGED = "zpe:competition-changed";
export class CompetitionApiError extends Error {
  constructor(readonly reason: string, message: string, readonly issues: string[] = [],
    readonly outcome: "KNOWN_REJECTION" | "UNKNOWN" = "KNOWN_REJECTION", readonly blockingCompetition?: CompetitionActivationBlocker) { super(message); }
}

function activationBlocker(value: unknown): CompetitionActivationBlocker | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const item = value as Record<string, unknown>;
  if (typeof item.id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(item.id) ||
    typeof item.name !== "string" || !item.name.trim() || item.name.length > 1000 ||
    typeof item.startDate !== "string" || !isCalendarDateKey(item.startDate) ||
    typeof item.endDate !== "string" || !isCalendarDateKey(item.endDate) || item.endDate < item.startDate) return undefined;
  return { id: item.id, name: item.name, startDate: item.startDate, endDate: item.endDate };
}

async function body(response: Response, mutation = false, replay = false) {
  const value = await response.json().catch(() => null);
  if (!value || typeof value.ok !== "boolean")
    throw new CompetitionApiError("UNAVAILABLE", mutation ? "Save outcome is unknown. Check the original request before continuing." : "Competition data is unavailable.", [], mutation ? "UNKNOWN" : "KNOWN_REJECTION");
  if (!response.ok || !value.ok) throw new CompetitionApiError(value.reason ?? "UNAVAILABLE",
    typeof value.message === "string" ? value.message : "Competition data is unavailable.",
    Array.isArray(value.issues) ? value.issues.filter((item: unknown) => typeof item === "string") : [],
    mutation && (value.reason === "UNAVAILABLE" || replay && value.receiptOutcome !== "NOT_ACCEPTED") ? "UNKNOWN" : "KNOWN_REJECTION",
    value.reason === "OVERLAP" ? activationBlocker(value.blockingCompetition) : undefined);
  return value;
}

export async function loadCompetition(contestId?: string, repId?: string, signal?: AbortSignal): Promise<CompetitionSnapshot> {
  const query = new URLSearchParams();
  if (contestId) query.set("contestId", contestId);
  if (repId) query.set("repId", repId);
  const response = await fetch(`/api/competitions${query.size ? `?${query}` : ""}`, { cache: "no-store", credentials: "same-origin", signal });
  const result = await body(response) as Extract<CompetitionReadResult, { ok: true }>;
  if (!result.snapshot || !Array.isArray(result.snapshot.contests) || !Array.isArray(result.snapshot.eligibleReps))
    throw new CompetitionApiError("UNAVAILABLE", "Competition data is unavailable.");
  return result.snapshot;
}

export async function loadCompetitionResults(signal?: AbortSignal): Promise<CompetitionResultsSnapshot> {
  const response = await fetch("/api/competitions/results", { cache: "no-store", credentials: "same-origin", signal });
  const result = await body(response) as { snapshot?: CompetitionResultsSnapshot };
  const snapshot = result.snapshot;
  if (!snapshot || typeof snapshot.agencyId !== "string" || typeof snapshot.userId !== "string" ||
    (snapshot.ownRepId !== null && typeof snapshot.ownRepId !== "string") || typeof snapshot.isAdmin !== "boolean" ||
    !isCalendarDateKey(snapshot.today) || !Array.isArray(snapshot.results) ||
    snapshot.results.some(item => !item || item.state !== "FINALIZED" || item.hasResult !== true ||
      typeof item.id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(item.id) || typeof item.name !== "string" || !item.name.trim() ||
      !isCalendarDateKey(item.startDate) || !isCalendarDateKey(item.endDate) || item.startDate > item.endDate ||
      !Number.isSafeInteger(item.version) || item.version < 1 || !Number.isSafeInteger(item.definitionVersion) || item.definitionVersion < 1) ||
    new Set(snapshot.results.map(item => item.id)).size !== snapshot.results.length)
    throw new CompetitionApiError("UNAVAILABLE", "Competition Results are unavailable.");
  return snapshot;
}

function completePreviewBoard(value: unknown, participants: readonly { repId: string; displayName: string }[]): value is CompetitionBoard {
  if (!value || typeof value !== "object") return false;
  const board = value as CompetitionBoard;
  if (board.status !== "COMPUTABLE" || !Array.isArray(board.rows) || !Array.isArray(board.issues) || board.issues.length ||
    typeof board.asOf !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(board.asOf) ||
    !isCalendarDateKey(board.asOf.slice(0, 10)) || !Number.isFinite(Date.parse(board.asOf)) || typeof board.hasAcceptedInputs !== "boolean" || board.rows.length !== participants.length) return false;
  const ids = new Set<string>();
  return board.rows.every((row) => {
    if (!row || typeof row.repId !== "string" || ids.has(row.repId) || !participants.some((item) => item.repId === row.repId) ||
      typeof row.displayName !== "string" || !Number.isSafeInteger(row.rank) || row.rank < 1 ||
      !row.total || typeof row.total.numerator !== "string" || typeof row.total.denominator !== "string" ||
      !/^\d+$/.test(row.total.numerator) || !/^\d+$/.test(row.total.denominator) || BigInt(row.total.denominator) <= BigInt(0) ||
      !row.metricTotals || typeof row.metricTotals !== "object" || Array.isArray(row.metricTotals) ||
      Object.values(row.metricTotals).some((quantity) => !Number.isSafeInteger(quantity) || quantity < 0)) return false;
    ids.add(row.repId); return true;
  });
}

/** Read-only preview: failure retains the draft and never creates a pending mutation receipt. */
export async function previewCompetitionScoring(request: CompetitionScoringPreviewRequest, signal?: AbortSignal): Promise<CompetitionScoringPreview> {
  let response: Response;
  try {
    response = await fetch("/api/competitions", { method: "POST", credentials: "same-origin", cache: "no-store", signal,
      headers: { "content-type": "application/json" }, body: JSON.stringify(request) });
  } catch {
    throw new CompetitionApiError("UNAVAILABLE", "Preview is unavailable. Your scoring changes are retained.");
  }
  const result = await body(response) as { preview?: CompetitionScoringPreview };
  const preview = result.preview;
  const definitionKey = (value: CompetitionScoringPreviewRequest["definition"]) => JSON.stringify([
    value.name, value.startDate, value.endDate, [...value.participantRepIds].sort(), value.pyramidBonusEnabled,
    [...value.metrics].sort((a, b) => a.id.localeCompare(b.id)).map((rule) => [rule.id, rule.kind, rule.metricId, rule.name,
      rule.definition, rule.enabled, rule.mode, rule.points, rule.multiplier, rule.factor, rule.showOnBoard]),
  ]);
  let valid = false;
  try {
    valid = Boolean(preview && preview.contestId === request.contestId && preview.version === request.expectedVersion &&
      typeof preview.previewToken === "string" && /^[a-f0-9]{64}$/.test(preview.previewToken) &&
      preview.startDate === request.definition.startDate && preview.endDate === request.definition.endDate &&
      definitionKey(preview.definition) === definitionKey(request.definition) && Array.isArray(preview.participants) &&
      new Set(preview.participants.map((item) => item.repId)).size === preview.participants.length &&
      preview.participants.length === request.definition.participantRepIds.length &&
      preview.participants.every((item) => request.definition.participantRepIds.includes(item.repId)) &&
      preview.participants.every((item) => item && typeof item.repId === "string" && typeof item.displayName === "string" && item.displayName.trim()) &&
      Array.isArray(preview.excludedParticipantRepIds) && new Set(preview.excludedParticipantRepIds).size === preview.excludedParticipantRepIds.length &&
      preview.excludedParticipantRepIds.every((id) => typeof id === "string" && request.definition.participantRepIds.includes(id)) &&
      completePreviewBoard(preview.currentBoard, preview.participants.filter((item) => !preview.excludedParticipantRepIds.includes(item.repId))) &&
      completePreviewBoard(preview.proposedBoard, preview.participants.filter((item) => !preview.excludedParticipantRepIds.includes(item.repId))));
  } catch { valid = false; }
  if (!valid || !preview) throw new CompetitionApiError("UNAVAILABLE", "A complete current preview is unavailable. Your scoring changes are retained.");
  return preview;
}

/** The caller retains this exact command through an unknown acknowledgement and replays its receipt. */
export async function mutateCompetition(command: CompetitionCommand, replay = false) {
  let response: Response;
  try {
    response = await fetch("/api/competitions", { method: "POST", credentials: "same-origin", cache: "no-store",
      headers: { "content-type": "application/json" }, body: JSON.stringify(command) });
  } catch {
    throw new CompetitionApiError("UNAVAILABLE", "Save outcome is unknown. Check the original request before continuing.", [], "UNKNOWN");
  }
  const result = await body(response, true, replay) as Extract<CompetitionMutationResult, { ok: true }>;
  if (typeof result.contestId !== "string" || !Number.isSafeInteger(result.version) || result.version < 1 ||
    "contestId" in command && command.contestId !== undefined && result.contestId !== command.contestId ||
    result.current !== undefined && (!result.current || !["AVAILABLE", "DELETED"].includes(result.current.state) ||
      !Number.isSafeInteger(result.current.version) || result.current.version < (result.current.state === "DELETED" ? 2 : result.version)) ||
    command.action === "DELETE_DRAFT" && result.current?.state !== "DELETED")
    throw new CompetitionApiError("UNAVAILABLE", "Save outcome is unknown. Check the original request before continuing.", [], "UNKNOWN");
  if (typeof window !== "undefined") window.dispatchEvent(new Event(COMPETITION_CHANGED));
  return result;
}
