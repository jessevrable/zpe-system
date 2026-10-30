import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import type { CompetitionResultPayload } from "../src/server/competition/result-storage";

const resultRequire = createRequire(import.meta.url);
const compiled = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? compiled + delimiter + process.env.NODE_PATH : compiled;
(resultRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const storage = import("../src/server/competition/result-storage");
const hash = (value: string) => createHash("sha256").update(value, "utf8").digest("hex");
const third = { numerator: "1", denominator: "3" };
function payload(displayName = "Jordan"): CompetitionResultPayload {
  const row = { repId: "rep-a", displayName, rank: 1, total: { ...third }, metricTotals: { calls: 1 } };
  return { scores: { status: "COMPUTABLE", standings: [row], privateScores: [{ ...row, days: [{
    dateKey: "2026-10-30", bonusEligible: true, goalsHit: 0, bonus: { numerator: "0", denominator: "1" },
    total: { ...third }, contributions: [{ metricRuleId: "calls", name: "Calls", quantity: 1,
      mode: "DAILY_GOAL_PROGRESS", points: "1", multiplier: "1", factor: "1", goal: 3, contribution: { ...third } }],
  }] }] }, excludedParticipantRepIds: ["rep-ineligible"] };
}

test("complete exact scores round-trip without float coercion or losing private reconstruction", async () => {
  const { serializeCompetitionResult, parseCompetitionResult } = await storage;
  const original = payload();
  const saved = serializeCompetitionResult(original);
  assert.equal(saved.manifest.schemaVersion, 1);
  assert.equal(saved.manifest.chunkCount, saved.chunks.length);
  assert.equal(saved.manifest.byteLength, Buffer.byteLength(JSON.stringify(original), "utf8"));
  assert.deepEqual(parseCompetitionResult(saved.manifest, saved.chunks), original);
  assert.deepEqual(parseCompetitionResult(saved.manifest, saved.chunks).scores.standings[0].total, third);
});

test("Unicode chunks stay below the document budget and preserve complete codepoints in any query order", async () => {
  const { serializeCompetitionResult, parseCompetitionResult, COMPETITION_RESULT_CHUNK_BYTES } = await storage;
  const original = payload("😀é中Z".repeat(100_000));
  const saved = serializeCompetitionResult(original);
  assert.ok(saved.chunks.length > 2);
  for (const chunk of saved.chunks) {
    assert.ok(Buffer.byteLength(chunk.json, "utf8") <= COMPETITION_RESULT_CHUNK_BYTES);
    assert.equal(hash(chunk.json), chunk.digest);
    for (const point of chunk.json) assert.ok(point.length === 2 || point.charCodeAt(0) < 0xd800 || point.charCodeAt(0) > 0xdfff);
  }
  assert.deepEqual(parseCompetitionResult(saved.manifest, [...saved.chunks].reverse()), original);
});

test("missing, repeated, foreign-sized or corrupted chunks cannot publish a partial result", async () => {
  const { serializeCompetitionResult, parseCompetitionResult, COMPETITION_RESULT_CHUNK_BYTES } = await storage;
  const saved = serializeCompetitionResult(payload());
  const invalid = (manifest: unknown, chunks: unknown[]) => assert.throws(() => parseCompetitionResult(manifest, chunks),
    (error: unknown) => (error as { reason?: string }).reason === "DATA_INVALID");
  invalid(saved.manifest, []);
  invalid(saved.manifest, [...saved.chunks, saved.chunks[0]]);
  invalid(saved.manifest, [{ ...saved.chunks[0], index: 1 }]);
  invalid(saved.manifest, [{ ...saved.chunks[0], json: saved.chunks[0].json + " " }]);
  invalid({ ...saved.manifest, digest: "0".repeat(64) }, saved.chunks);
  invalid({ ...saved.manifest, byteLength: saved.manifest.byteLength + 1 }, saved.chunks);
  invalid({ ...saved.manifest, schemaVersion: 2 }, saved.chunks);
  invalid({ ...saved.manifest, chunkCount: 491 }, Array(491).fill(saved.chunks[0]));
  const large = "x".repeat(COMPETITION_RESULT_CHUNK_BYTES + 1);
  invalid({ ...saved.manifest, byteLength: large.length, digest: hash(large) }, [{ index: 0, json: large, digest: hash(large) }]);
});

test("recomputed hashes do not make malformed JSON or incomplete score shapes valid", async () => {
  const { parseCompetitionResult } = await storage;
  const parse = (json: string) => parseCompetitionResult({ schemaVersion: 1, chunkCount: 1,
    byteLength: Buffer.byteLength(json, "utf8"), digest: hash(json) }, [{ index: 0, json, digest: hash(json) }]);
  assert.throws(() => parse("{"), /DATA_INVALID/);
  assert.throws(() => parse(JSON.stringify({ scores: { status: "NOT_COMPUTABLE", standings: [], privateScores: [] },
    excludedParticipantRepIds: [] })), /DATA_INVALID/);
  const badDenominator = payload(); badDenominator.scores.privateScores[0].days[0].total.denominator = "0";
  assert.throws(() => parse(JSON.stringify(badDenominator)), /DATA_INVALID/);
  const missingPrivate = payload(); missingPrivate.scores.privateScores = [];
  assert.throws(() => parse(JSON.stringify(missingPrivate)), /DATA_INVALID/);
  const duplicate = payload(); duplicate.scores.standings.push(duplicate.scores.standings[0]);
  duplicate.scores.privateScores.push(duplicate.scores.privateScores[0]);
  assert.throws(() => parse(JSON.stringify(duplicate)), /DATA_INVALID/);
});

test("actual atomic byte budget rejects oversize results before returning chunks", async () => {
  const { serializeCompetitionResult, MAX_COMPETITION_RESULT_BYTES } = await storage;
  assert.equal(MAX_COMPETITION_RESULT_BYTES, 8 * 1024 * 1024);
  assert.throws(() => serializeCompetitionResult(payload("x".repeat(MAX_COMPETITION_RESULT_BYTES / 2))),
    (error: unknown) => (error as { reason?: string; issues?: string[] }).reason === "DATA_INVALID" &&
      (error as { issues: string[] }).issues.some(message => message.includes("8MiB")));
});

test("empty eligible-result populations remain honest and deterministic", async () => {
  const { serializeCompetitionResult, parseCompetitionResult } = await storage;
  const empty: CompetitionResultPayload = { scores: { status: "COMPUTABLE", standings: [], privateScores: [] },
    excludedParticipantRepIds: ["rep-no-longer-eligible"] };
  const one = serializeCompetitionResult(empty), two = serializeCompetitionResult(empty);
  assert.deepEqual(one, two);
  assert.deepEqual(parseCompetitionResult(one.manifest, one.chunks), empty);
});
