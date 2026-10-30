import assert from "node:assert/strict";
import test from "node:test";
import { countDraftKey, listCountDrafts, parseCountDraft, parseCountInputs, purgeCountDraftsForActor, purgeCountDraftsForScope,
  reconcileCountAcknowledgement, removeMatchingCountDraft, writeCountDraft,
  type CountDraft, type CountStorage } from "../src/competition/activity-count-recovery";
import { validateCompetitionActivitySnapshot } from "../src/competition/activity-client";

function storage(): CountStorage {
  const data = new Map<string, string>();
  return { get length() { return data.size; }, key(index) { return [...data.keys()][index] ?? null; },
    getItem(key) { return data.get(key) ?? null; }, setItem(key, value) { data.set(key, value); }, removeItem(key) { data.delete(key); } };
}
function record(overrides: Partial<CountDraft> = {}): CountDraft {
  return { scope: { agencyId: "agency-synthetic", userId: "actor-synthetic", repId: "rep-one", monthKey: "2026-10",
    contestId: "contest-one", definitionVersion: 1, dateKey: "2026-10-29", operationOrigin: "OWN_REP" },
    counts: { contacts: "2", appointments: "0" }, expectedVersion: null, commandId: "original-command",
    phase: "pending", updatedAt: Date.now(), ...overrides };
}

test("confirmed read revocation clears only the rejected actor/Rep/month recovery scope", () => {
  const store = storage(), current = record();
  const otherMonth = record({ scope: { ...current.scope, monthKey: "2026-09", dateKey: "2026-09-29" } });
  const otherRep = record({ scope: { ...current.scope, repId: "rep-two" } });
  const otherActor = record({ scope: { ...current.scope, userId: "other-actor" } });
  for (const item of [current, otherMonth, otherRep, otherActor]) writeCountDraft(store, item);
  purgeCountDraftsForScope(store, { agencyId: current.scope.agencyId, userId: current.scope.userId,
    repId: current.scope.repId, monthKey: current.scope.monthKey });
  assert.equal(store.getItem(countDraftKey(current.scope)), null);
  for (const item of [otherMonth, otherRep, otherActor]) assert.notEqual(store.getItem(countDraftKey(item.scope)), null);
});

test("confirmed write revocation clears only its captured contest/date command without reading record bodies", () => {
  const store = storage(), current = record();
  const otherDate = record({ scope: { ...current.scope, dateKey: "2026-10-28" } });
  const otherContest = record({ scope: { ...current.scope, contestId: "contest-two" } });
  for (const item of [current, otherDate, otherContest]) writeCountDraft(store, item);
  purgeCountDraftsForScope({ ...store, get length() { return store.length; },
    getItem() { throw new Error("Record body access unavailable"); } }, current.scope);
  assert.equal(store.getItem(countDraftKey(current.scope)), null);
  for (const item of [otherDate, otherContest]) assert.notEqual(store.getItem(countDraftKey(item.scope)), null);
});
test("custom quantities accept explicit zero/blank as zero and reject fractional, negative or unsafe values", () => {
  assert.deepEqual(parseCountInputs({ contacts: "0", appointments: "", callbacks: "12" }), { contacts: 0, appointments: 0, callbacks: 12 });
  for (const value of ["-1", "1.5", "1e3", "NaN", "9007199254740992"]) assert.equal(parseCountInputs({ contacts: value }), undefined);
});
test("durable recovery fences actor, agency, Rep, month, contest, definition and operation origin", () => {
  const store = storage(); const first = record(); writeCountDraft(store, first);
  const other = record({ scope: { ...first.scope, repId: "rep-two", operationOrigin: "ADMIN" } }); writeCountDraft(store, other);
  assert.equal(listCountDrafts(store, first.scope).length, 1);
  for (const [field, value] of [["agencyId", "foreign"], ["userId", "other"], ["repId", "other"], ["monthKey", "2026-09"]])
    assert.deepEqual(listCountDrafts(store, { ...first.scope, [field]: value }), []);
  assert.notEqual(countDraftKey(first.scope), countDraftKey({ ...first.scope, definitionVersion: 2 }));
  assert.notEqual(countDraftKey(first.scope), countDraftKey({ ...first.scope, contestId: "new-contest" }));
  assert.notEqual(countDraftKey(first.scope), countDraftKey({ ...first.scope, operationOrigin: "ADMIN" }));
});
test("interrupted saving reloads as uncertain while preserving exact original request and command", () => {
  const captured = record({ phase: "saving", requestCounts: { contacts: 2, appointments: 0 } });
  const recovered = parseCountDraft(JSON.parse(JSON.stringify(captured)))!;
  assert.equal(recovered.phase, "uncertain"); assert.equal(recovered.commandId, captured.commandId);
  assert.deepEqual(recovered.requestCounts, captured.requestCounts); assert.equal(recovered.expectedVersion, null);
});
test("acknowledging an older save does not clear newer in-flight edits", () => {
  const newer = record({ counts: { contacts: "5", appointments: "0" }, requestCounts: { contacts: 2, appointments: 0 }, phase: "saving" });
  const result = reconcileCountAcknowledgement(newer, "original-command", { contacts: 2, appointments: 0 }, 7, "next-command")!;
  assert.deepEqual(result.counts, newer.counts); assert.equal(result.expectedVersion, 7);
  assert.equal(result.phase, "pending"); assert.equal(result.commandId, "next-command"); assert.equal(result.requestCounts, undefined);
  assert.equal(reconcileCountAcknowledgement(newer, "a-stale-command", { contacts: 2, appointments: 0 }, 7, "ignored"), newer);
  assert.equal(reconcileCountAcknowledgement(record(), "original-command", { contacts: 2, appointments: 0 }, 1, "ignored"), undefined);
});
test("an older acknowledgement or discard cannot remove another tab's newer durable draft", () => {
  const store = storage(); const earlier = record({ updatedAt: Date.now() - 100 }); writeCountDraft(store, earlier);
  const newer = record({ counts: { contacts: "9", appointments: "0" }, updatedAt: earlier.updatedAt + 1 }); writeCountDraft(store, newer);
  assert.equal(removeMatchingCountDraft(store, earlier), false); assert.equal(store.length, 1);
  assert.equal(removeMatchingCountDraft(store, newer), true); assert.equal(store.length, 0);
});
test("account cleanup removes only the old actor's custom drafts", () => {
  const store = storage(); const first = record(); const other = record({ scope: { ...first.scope, userId: "other-actor" } });
  writeCountDraft(store, first); writeCountDraft(store, other); purgeCountDraftsForActor(store, first.scope.agencyId, first.scope.userId);
  assert.equal(store.length, 1); assert.equal(listCountDrafts(store, other.scope).length, 1);
});
test("successful Activity snapshot requires complete scoped definitions and rejects foreign/stale/partial rows", () => {
  const scope = record().scope;
  const snapshot = { agencyId: scope.agencyId, userId: scope.userId, repId: scope.repId, monthKey: scope.monthKey,
    today: "2026-10-30", firstEditableDay: "2026-10-28", isAdmin: false,
    contests: [{ id: scope.contestId, name: "Synthetic contest", startDate: "2026-10-01", endDate: "2026-10-31", definitionVersion: 1,
      showInTable: true, fields: [{ id: "contacts", name: "Contacts", definition: "Connected conversations" }] }],
    rows: [{ contestId: scope.contestId, definitionVersion: 1, dateKey: scope.dateKey, counts: { contacts: 0 }, version: 1 }] };
  assert.equal(validateCompetitionActivitySnapshot(snapshot, scope), true);
  assert.equal(validateCompetitionActivitySnapshot({ ...snapshot, agencyId: "foreign" }, scope), false);
  assert.equal(validateCompetitionActivitySnapshot({ ...snapshot, rows: [{ ...snapshot.rows[0], definitionVersion: 2 }] }, scope), false);
  assert.equal(validateCompetitionActivitySnapshot({ ...snapshot, rows: [{ ...snapshot.rows[0], counts: { unknown: 1 } }] }, scope), false);
  assert.equal(validateCompetitionActivitySnapshot({ ...snapshot, rows: [{ ...snapshot.rows[0], counts: {} }] }, scope), false);
  assert.equal(validateCompetitionActivitySnapshot({ ...snapshot, rows: [snapshot.rows[0], snapshot.rows[0]] }, scope), false);
  assert.equal(validateCompetitionActivitySnapshot({ ...snapshot, rows: undefined }, scope), false);
  assert.equal(validateCompetitionActivitySnapshot({ ...snapshot, contests: [], rows: [] }, scope), true);
});
