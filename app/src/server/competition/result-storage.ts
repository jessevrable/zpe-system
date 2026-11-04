import "server-only";
import { createHash } from "node:crypto";
import type { CompetitionScoreResult, ExactPoints } from "../../competition/domain";
import { isCalendarDateKey } from "../../august-mvp-shell/activity/agency-calendar";
import { CompetitionError, object } from "./control";

/** Leave room beneath Firestore's 10MiB atomic request limit for the parent,
 * receipt and audit writes. These are storage limits, never scoring caps. */
export const MAX_COMPETITION_RESULT_BYTES = 8 * 1024 * 1024;
export const COMPETITION_RESULT_CHUNK_BYTES = 450 * 1024;
export const MAX_COMPETITION_RESULT_CHUNKS = 490;

export type CompetitionResultPayload = {
  scores: Extract<CompetitionScoreResult, { status: "COMPUTABLE" }>;
  excludedParticipantRepIds: string[];
};
export type CompetitionResultManifest = {
  schemaVersion: 1;
  chunkCount: number;
  byteLength: number;
  digest: string;
};
export type CompetitionResultChunk = { index: number; json: string; digest: string };

const digest = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
const digestIsValid = (value: unknown): value is string => typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
const nonnegativeInteger = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
const nonemptyString = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;
export function validCompetitionResultManifest(value: unknown): value is CompetitionResultManifest {
  return object(value) && value.schemaVersion === 1 && nonnegativeInteger(value.chunkCount) && value.chunkCount >= 1 &&
    value.chunkCount <= MAX_COMPETITION_RESULT_CHUNKS && nonnegativeInteger(value.byteLength) && value.byteLength >= 1 &&
    value.byteLength <= MAX_COMPETITION_RESULT_BYTES && digestIsValid(value.digest);
}
function invalid(message: string): never { throw new CompetitionError("DATA_INVALID", [message]); }
function exact(value: unknown): value is ExactPoints {
  return object(value) && typeof value.numerator === "string" && /^(?:0|[1-9]\d*)$/.test(value.numerator) &&
    typeof value.denominator === "string" && /^[1-9]\d*$/.test(value.denominator);
}
function standing(value: unknown): value is Record<string, unknown> {
  return object(value) && nonemptyString(value.repId) && nonemptyString(value.displayName) &&
    nonnegativeInteger(value.rank) && value.rank > 0 && exact(value.total) && object(value.metricTotals) &&
    Object.values(value.metricTotals).every(nonnegativeInteger);
}
function validPayload(value: unknown): value is CompetitionResultPayload {
  if (!object(value) || !object(value.scores) || value.scores.status !== "COMPUTABLE" ||
    !Array.isArray(value.scores.standings) || !Array.isArray(value.scores.privateScores) ||
    !Array.isArray(value.excludedParticipantRepIds) || !value.excludedParticipantRepIds.every(nonemptyString) ||
    new Set(value.excludedParticipantRepIds).size !== value.excludedParticipantRepIds.length) return false;
  const shared = value.scores.standings;
  const privateScores = value.scores.privateScores;
  if (shared.length !== privateScores.length || !shared.every(standing) || !privateScores.every(standing) ||
    new Set(shared.map(row => row.repId)).size !== shared.length ||
    new Set(privateScores.map(row => row.repId)).size !== privateScores.length) return false;
  return privateScores.every(row => {
    const match = shared.find(sharedRow => sharedRow.repId === row.repId);
    if (!match || row.displayName !== match.displayName || row.rank !== match.rank ||
      !exact(row.total) || !exact(match.total) || row.total.numerator !== match.total.numerator ||
      row.total.denominator !== match.total.denominator || !Array.isArray(row.days)) return false;
    const dates = new Set<string>();
    return row.days.every(day => {
      if (!object(day) || typeof day.dateKey !== "string" || !isCalendarDateKey(day.dateKey) || dates.has(day.dateKey) ||
        typeof day.bonusEligible !== "boolean" || !nonnegativeInteger(day.goalsHit) || day.goalsHit > 4 ||
        !exact(day.bonus) || !exact(day.total) || !Array.isArray(day.contributions)) return false;
      dates.add(day.dateKey);
      const metricIds = new Set<string>();
      return day.contributions.every(contribution => {
        if (!object(contribution) || !nonemptyString(contribution.metricRuleId) || metricIds.has(contribution.metricRuleId) ||
          !nonemptyString(contribution.name) || !nonnegativeInteger(contribution.quantity) ||
          (contribution.mode !== "UNIT" && contribution.mode !== "DAILY_GOAL_PROGRESS") ||
          ![contribution.points, contribution.multiplier, contribution.factor].every(v =>
            typeof v === "string" && /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)) ||
          (contribution.goal !== null && (!nonnegativeInteger(contribution.goal) || contribution.goal === 0)) ||
          !exact(contribution.contribution)) return false;
        metricIds.add(contribution.metricRuleId);
        return true;
      });
    });
  }) && value.excludedParticipantRepIds.every(id => !shared.some(row => row.repId === id));
}

/** All chunks and the manifest must be created in the same finalization
 * transaction; this helper performs no Firestore writes and permits no partial
 * result. Unicode iteration keeps each surrogate pair/codepoint intact. */
export function serializeCompetitionResult(payload: CompetitionResultPayload): {
  manifest: CompetitionResultManifest;
  chunks: CompetitionResultChunk[];
} {
  if (!validPayload(payload)) invalid("The complete final score payload is invalid.");
  let json: string;
  try { json = JSON.stringify(payload); } catch { return invalid("The final score payload cannot be serialized."); }
  const byteLength = Buffer.byteLength(json, "utf8");
  if (byteLength > MAX_COMPETITION_RESULT_BYTES)
    invalid("The complete result exceeds the supported 8MiB atomic storage budget. No official result was saved.");
  const pieces: string[] = [];
  let pending: string[] = [], pendingBytes = 0;
  for (const codePoint of json) {
    const bytes = Buffer.byteLength(codePoint, "utf8");
    if (pendingBytes + bytes > COMPETITION_RESULT_CHUNK_BYTES) {
      pieces.push(pending.join("")); pending = []; pendingBytes = 0;
    }
    pending.push(codePoint); pendingBytes += bytes;
  }
  if (pending.length) pieces.push(pending.join(""));
  if (!pieces.length || pieces.length > MAX_COMPETITION_RESULT_CHUNKS)
    invalid("The complete result exceeds the supported atomic write budget. No official result was saved.");
  return {
    manifest: { schemaVersion: 1, chunkCount: pieces.length, byteLength, digest: digest(json) },
    chunks: pieces.map((part, index) => ({ index, json: part, digest: digest(part) })),
  };
}

/** Firestore query order is not trusted: verify the complete unique index set,
 * every UTF8 chunk/hash, whole byte count/hash, JSON and required score shapes. */
export function parseCompetitionResult(manifestValue: unknown, chunkValues: readonly unknown[]): CompetitionResultPayload {
  if (!validCompetitionResultManifest(manifestValue) ||
    !Array.isArray(chunkValues) || chunkValues.length !== manifestValue.chunkCount)
    invalid("The preserved result manifest or chunk count is invalid.");
  const manifest = manifestValue as CompetitionResultManifest;
  const chunks = chunkValues.map(value => {
    if (!object(value) || !nonnegativeInteger(value.index) || value.index >= manifest.chunkCount ||
      typeof value.json !== "string" || !value.json.length ||
      Buffer.byteLength(value.json, "utf8") > COMPETITION_RESULT_CHUNK_BYTES ||
      !digestIsValid(value.digest) || digest(value.json) !== value.digest)
      return invalid("A preserved result chunk is missing or invalid.");
    return value as CompetitionResultChunk;
  }).sort((a, b) => a.index - b.index);
  if (chunks.some((chunk, index) => chunk.index !== index)) invalid("The preserved result chunk sequence is incomplete.");
  const json = chunks.map(chunk => chunk.json).join("");
  if (Buffer.byteLength(json, "utf8") !== manifest.byteLength || digest(json) !== manifest.digest)
    invalid("The preserved result checksum does not match its complete payload.");
  let payload: unknown;
  try { payload = JSON.parse(json); } catch { return invalid("The preserved result JSON is unreadable."); }
  if (!validPayload(payload)) invalid("The preserved result does not contain a complete valid score.");
  return payload;
}
