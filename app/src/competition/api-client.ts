import type { CompetitionActivationBlocker, CompetitionCommand, CompetitionMutationResult, CompetitionReadResult, CompetitionSnapshot } from "./api";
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
  if (typeof result.contestId !== "string" || !Number.isInteger(result.version))
    throw new CompetitionApiError("UNAVAILABLE", "Save outcome is unknown. Check the original request before continuing.", [], "UNKNOWN");
  if (typeof window !== "undefined") window.dispatchEvent(new Event(COMPETITION_CHANGED));
  return result;
}
