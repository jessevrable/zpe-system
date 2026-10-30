import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test from "node:test";
import { FieldValue, type Firestore, type Transaction } from "firebase-admin/firestore";

const journalRequire = createRequire(import.meta.url);
const compiled = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? compiled + delimiter + process.env.NODE_PATH : compiled;
(journalRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const journal = import("../src/server/competition/journal");

test("score-affecting facts use immutable creates, diagnostic request transforms and one transaction epoch fence", async () => {
  const { appendCompetitionJournal, competitionEpochPath } = await journal;
  for (const kind of ["ACTIVITY", "CUSTOM_COUNT", "AVAILABILITY", "HOLIDAY", "LIFECYCLE"] as const) {
    const writes: { kind: "create" | "set"; path: string; data: Record<string, unknown>; options?: unknown }[] = [];
    const tx = {
      create(ref: { path: string }, data: Record<string, unknown>) { writes.push({ kind: "create", path: ref.path, data }); },
      set(ref: { path: string }, data: Record<string, unknown>, options?: unknown) { writes.push({ kind: "set", path: ref.path, data, options }); },
    } as unknown as Transaction;
    const db = { doc: (path: string) => ({ path }) } as unknown as Pick<Firestore, "doc">;
    const value = { values: { calls: 2, soldAllstatePremium: 12.34 }, version: 4 };
    appendCompetitionJournal(tx, db, { kind, agencyId: "agency-a", repId: "rep-a", dateKey: "2026-10-30",
      entityKey: "row-a", value, sourceVersion: 4, actorUserId: "user-admin" });
    assert.equal(writes.length, 2);
    assert.equal(writes[0].kind, "create"); assert.equal(writes[1].kind, "set");
    assert.match(writes[0].path, /^zpeAgencies\/agency-a\/competitionInputJournal\/[a-f\d-]{36}$/);
    assert.deepEqual(writes[0].data.value, value);
    assert.notEqual(writes[0].data.value, value, "retained fact is not mutable caller identity");
    assert.ok((writes[0].data.serverProcessedAt as FieldValue).isEqual(FieldValue.serverTimestamp()));
    assert.equal(writes[0].data.acceptedAt, undefined, "Acceptance comes from immutable server metadata, never this field.");
    assert.equal(writes[0].data.actorUserId, "user-admin");
    assert.equal(writes[0].data.repId, "rep-a");
    assert.equal(writes[0].data.sourceVersion, 4);
    assert.equal(writes[1].path, competitionEpochPath("agency-a"));
    assert.ok((writes[1].data.version as FieldValue).isEqual(FieldValue.increment(1)));
    assert.deepEqual(writes[1].options, { merge: true });
    value.values.calls = 999;
    assert.equal(((writes[0].data.value as typeof value).values.calls), 2);
  }
});

test("journal tombstones retain null and keep processing diagnostics separate from acceptance", async () => {
  const { appendCompetitionJournal } = await journal;
  const writes: Record<string, unknown>[] = [];
  const tx = { create(_ref: unknown, data: Record<string, unknown>) { writes.push(data); },
    set(_ref: unknown, data: Record<string, unknown>) { writes.push(data); } } as unknown as Transaction;
  const db = { doc: (path: string) => ({ path }) } as unknown as Pick<Firestore, "doc">;
  appendCompetitionJournal(tx, db, { kind: "HOLIDAY", agencyId: "agency-a", dateKey: "2026-12-25",
    entityKey: "holiday", value: null, actorUserId: "admin-a", sourceVersion: 2 });
  assert.equal(writes[0].value, null);
  assert.equal(writes[0].requestTime, undefined);
  assert.equal(writes[0].acceptedAt, undefined);
  assert.ok((writes[0].serverProcessedAt as FieldValue).isEqual(FieldValue.serverTimestamp()));
});

test("retained competition history blocks physical deletion and corrupt markers fail closed", async () => {
  const { competitionHistoryDeletionBlocker } = await journal;
  assert.equal(competitionHistoryDeletionBlocker(true), "OPERATIONAL_HISTORY");
  assert.equal(competitionHistoryDeletionBlocker(false), null);
  assert.equal(competitionHistoryDeletionBlocker(undefined), null);
  for (const malformed of [null, "true", 1, {}, []])
    assert.equal(competitionHistoryDeletionBlocker(malformed), "SETUP_DEPENDENCY_CONFLICT");
});
