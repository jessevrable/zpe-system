import { createHash } from "node:crypto";
import type { CompetitionDefinition } from "../../competition/domain";
import { validateCompetitionScoringRevision } from "../../competition/validation";
import { compareTime, competitionPhaseEnd, competitionWindowStart, CompetitionError, object, preciseTime, validId, validIdentityId, validVersion,
  type CompetitionActivation, type PreciseTime } from "./control";

export type ControlAction = "SAVE_SCORING" | "DEACTIVATE";
export type CompetitionControlFact = { id: string; action: ControlAction; contestId: string; version: number;
  expectedVersion: number; definitionVersion: number; actorUserId: string; startDate: string; endDate: string;
  definition?: CompetitionDefinition; acceptedAt: PreciseTime };
export type CompetitionControlResolution = { definition: CompetitionDefinition; scoringVersion: number; deactivated: boolean;
  cancellation: CompetitionControlFact | null };
export type ControlSnapshot = { id: string; createTime?: unknown; updateTime?: unknown; data(): Record<string, unknown> };

/** Output-only immutable provider metadata, never serverProcessedAt/REQUEST_TIME, decides applicability. */
export function parseCompetitionControlFact(snapshot: ControlSnapshot, agencyId: string): CompetitionControlFact {
  const data = snapshot.data(), value = data.value;
  if (data.schemaVersion !== 1 || data.agencyId !== agencyId ||
      (data.kind !== "SCORING_RULES" && data.kind !== "CANCELLATION") || !object(value) ||
      !validId(value.contestId) || !validVersion(value.version) || !validVersion(value.expectedVersion) ||
      value.version !== value.expectedVersion + 1 || !validVersion(value.definitionVersion) ||
      !validIdentityId(data.actorUserId) || data.sourceVersion !== value.version || data.entityKey !== value.contestId ||
      typeof value.startDate !== "string" || typeof value.endDate !== "string" ||
      (data.kind === "SCORING_RULES" ? !object(value.definition) : value.definition !== undefined)) throw new CompetitionError("DATA_INVALID");
  const acceptedAt = preciseTime(snapshot.createTime);
  if (compareTime(acceptedAt, preciseTime(snapshot.updateTime)) !== 0) throw new CompetitionError("DATA_INVALID");
  // These calls also validate the persisted calendar bounds.
  competitionWindowStart(value.startDate); competitionPhaseEnd(value.endDate);
  return { id: snapshot.id, action: data.kind === "SCORING_RULES" ? "SAVE_SCORING" : "DEACTIVATE",
    contestId: value.contestId, version: value.version, expectedVersion: value.expectedVersion,
    definitionVersion: value.definitionVersion, actorUserId: data.actorUserId, startDate: value.startDate,
    endDate: value.endDate, ...(data.kind === "SCORING_RULES" ? { definition: value.definition as CompetitionDefinition } : {}), acceptedAt };
}
export function controlFactInPhase(fact: CompetitionControlFact): boolean {
  const end = preciseTimeFromDate(competitionPhaseEnd(fact.endDate));
  return compareTime(fact.acceptedAt, end) < 0 && (fact.action === "DEACTIVATE" ||
    compareTime(fact.acceptedAt, preciseTimeFromDate(competitionWindowStart(fact.startDate))) >= 0);
}
export function preciseTimeFromDate(value: Date): PreciseTime {
  return { seconds: Math.floor(value.getTime() / 1000), nanoseconds: (value.getTime() % 1000) * 1_000_000 };
}
/** The persisted activation definition remains original. Only eligible immutable rule facts supersede its scoring controls. */
export function resolveCompetitionControls(input: { id: string; agencyId: string; version: number; definitionVersion: number;
  definition: CompetitionDefinition; activation: CompetitionActivation | null; result?: unknown }, snapshots: readonly ControlSnapshot[], boundary: PreciseTime): CompetitionControlResolution {
  const result: CompetitionControlResolution = { definition: input.definition, scoringVersion: input.definitionVersion,
    deactivated: false, cancellation: null };
  if (!input.activation) return result;
  const facts = snapshots.filter((snapshot) => {
    const data = snapshot.data(); return (data.kind === "SCORING_RULES" || data.kind === "CANCELLATION") && object(data.value) && data.value.contestId === input.id;
  }).map((snapshot) => parseCompetitionControlFact(snapshot, input.agencyId))
    .sort((a, b) => a.version - b.version);
  let expectedVersion = input.definitionVersion + 1;
  const lastReservedVersion = input.version - (input.result ? 1 : 0);
  if (lastReservedVersion < expectedVersion || facts.length !== lastReservedVersion - expectedVersion) throw new CompetitionError("DATA_INVALID");
  let prior: CompetitionControlFact | undefined;
  for (const fact of facts) {
    if (fact.expectedVersion !== expectedVersion || fact.version !== expectedVersion + 1) throw new CompetitionError("DATA_INVALID");
    expectedVersion = fact.version;
    if (fact.version > input.version || fact.definitionVersion !== input.definitionVersion || fact.startDate !== input.definition.startDate ||
        fact.endDate !== input.definition.endDate || compareTime(fact.acceptedAt, input.activation.baselineReadTime) <= 0 ||
        (prior && (fact.version === prior.version || compareTime(fact.acceptedAt, prior.acceptedAt) < 0))) throw new CompetitionError("DATA_INVALID");
    prior = fact;
    if (fact.action === "SAVE_SCORING" && (!fact.definition || validateCompetitionScoringRevision(input.definition, fact.definition).length)) throw new CompetitionError("DATA_INVALID");
    // A request read before midnight may commit after it. Retain its trace, but never apply it to rules, cancellation or Results.
    if (compareTime(fact.acceptedAt, boundary) >= 0 || !controlFactInPhase(fact)) continue;
    if (result.deactivated) throw new CompetitionError("DATA_INVALID");
    if (fact.action === "DEACTIVATE") { result.deactivated = true; result.cancellation = fact; }
    else { result.definition = fact.definition!; result.scoringVersion = fact.version; }
  }
  if (input.result && result.deactivated) throw new CompetitionError("DATA_INVALID");
  return result;
}

/** Result-definition provenance only. Existing command/receipt fingerprints retain their original hashing semantics. */
export function competitionDefinitionHash(definition: CompetitionDefinition): string {
  const canonical = (value: unknown): unknown => Array.isArray(value) ? value.map(canonical) :
    value && typeof value === "object" ? Object.fromEntries(Object.keys(value).sort().map((key) =>
      [key, canonical((value as Record<string, unknown>)[key])])) : value;
  return createHash("sha256").update(JSON.stringify(canonical(definition))).digest("hex");
}
