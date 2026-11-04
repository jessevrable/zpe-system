import assert from "node:assert/strict";
import { test } from "node:test";
import type { CompetitionCommand, CompetitionResultsSnapshot, CompetitionSummary } from "../src/competition/api";
import { CompetitionApiError, loadCompetitionResults, mutateCompetition } from "../src/competition/api-client";

async function withFetch(value: typeof fetch, run: () => Promise<void>) {
  const original = globalThis.fetch;
  globalThis.fetch = value;
  try { await run(); } finally { globalThis.fetch = original; }
}
function json(value: unknown, status = 200) {
  return new Response(JSON.stringify(value), { status, headers: { "content-type": "application/json" } });
}
const deletion: CompetitionCommand = { action: "DELETE_DRAFT", contestId: "saved-draft", commandId: "original-delete", expectedVersion: 4 };
function unknown(error: unknown) {
  assert.ok(error instanceof CompetitionApiError);
  assert.equal(error.reason, "UNAVAILABLE");
  assert.equal(error.outcome, "UNKNOWN");
  return true;
}
function unavailable(error: unknown) {
  assert.ok(error instanceof CompetitionApiError);
  assert.equal(error.reason, "UNAVAILABLE");
  assert.equal(error.outcome, "KNOWN_REJECTION");
  return true;
}
function result(id: string, patch: Partial<CompetitionSummary> = {}): CompetitionSummary {
  return { id, name: `Competition ${id}`, startDate: "2026-10-26", endDate: "2026-11-01", state: "FINALIZED",
    version: 4, definitionVersion: 1, cutoffAt: "2026-11-02T18:00:00Z", hasResult: true, ...patch };
}
function results(patch: Partial<CompetitionResultsSnapshot> = {}): CompetitionResultsSnapshot {
  return { agencyId: "agency-one", userId: "admin-one", ownRepId: "rep-one", isAdmin: true,
    today: "2026-11-04", results: [result("completed-one"), result("completed-two")], ...patch };
}

test("Delete Draft requires explicit valid terminal state independently of the original accepted version", async () => {
  for (const [receiptVersion, currentVersion] of [[4, 2], [5, 5], [5, 7]]) {
    const acknowledgement = { ok: true, contestId: "saved-draft", version: receiptVersion, replayed: currentVersion !== receiptVersion,
      current: { state: "DELETED", version: currentVersion } };
    await withFetch(async () => json(acknowledgement), async () => {
      const accepted = await mutateCompetition(deletion, acknowledgement.replayed);
      assert.deepEqual(accepted, acknowledgement);
      assert.equal(accepted.version, receiptVersion, "The original receipt is preserved even if unsupported old code wrote past the retained terminal guard");
      assert.equal(accepted.current?.version, currentVersion);
    });
  }
});

test("Delete Draft incomplete, nonterminal or malformed successful acknowledgements stay unknown", async () => {
  const base = { ok: true, contestId: "saved-draft", version: 5, replayed: true };
  const variants: unknown[] = [base,
    ...[null, {}, [], { state: "AVAILABLE", version: 5 }, { state: "DRAFT", version: 5 },
      { state: "DELETED", version: 1 }, { state: "DELETED", version: 0 },
      { state: "DELETED", version: 5.5 }, { state: "DELETED", version: "5" },
      { state: "DELETED", version: Number.MAX_SAFE_INTEGER + 1 }].map((current) => ({ ...base, current })),
    { ...base, contestId: "another-draft", current: { state: "DELETED", version: 5 } },
    { ...base, version: 0, current: { state: "DELETED", version: 5 } },
  ];
  for (const acknowledgement of variants) await withFetch(async () => json(acknowledgement), async () => {
    await assert.rejects(mutateCompetition(deletion, true), unknown);
  });
});

test("Delete Draft retries submit the same identity, expected version and command payload", async () => {
  const received: { url: string; init?: RequestInit }[] = [];
  const before = structuredClone(deletion);
  await withFetch(async (input, init) => {
    received.push({ url: String(input), init });
    return json({ ok: true, contestId: "saved-draft", version: 5, replayed: true, current: { state: "DELETED", version: 5 } });
  }, async () => { await mutateCompetition(deletion, true); await mutateCompetition(deletion, true); });
  assert.equal(received.length, 2);
  for (const request of received) {
    assert.equal(request.url, "/api/competitions");
    assert.equal(request.init?.method, "POST");
    assert.equal(request.init?.cache, "no-store");
    assert.equal(request.init?.credentials, "same-origin");
    assert.deepEqual(JSON.parse(String(request.init?.body)), before);
  }
  assert.deepEqual(deletion, before);
});

test("Delete Draft unknown transport and replay rejection require checking the original receipt", async () => {
  await withFetch(async () => { throw new Error("Connection lost after submission"); }, async () => {
    await assert.rejects(mutateCompetition(deletion), unknown);
  });
  await withFetch(async () => new Response("not json"), async () => {
    await assert.rejects(mutateCompetition(deletion, true), unknown);
  });
  for (const receiptOutcome of [undefined, "NOT_ACCEPTED"]) {
    await withFetch(async () => json({ ok: false, reason: "CONFLICT", message: "Saved version changed.", receiptOutcome }, 409), async () => {
      await assert.rejects(mutateCompetition(deletion, true), (error) => {
        assert.ok(error instanceof CompetitionApiError);
        assert.equal(error.reason, "CONFLICT");
        assert.equal(error.outcome, receiptOutcome ? "KNOWN_REJECTION" : "UNKNOWN");
        return true;
      });
    });
  }
});

test("original Save replay keeps its accepted version even when a lower-version terminal guard quarantines the ID", async () => {
  const command: CompetitionCommand = { action: "SAVE_DRAFT", contestId: "saved-draft", commandId: "original-save", expectedVersion: 1,
    definition: { name: "Original saved draft", startDate: "2026-11-02", endDate: "2026-11-08", participantRepIds: ["rep-one"], pyramidBonusEnabled: false, metrics: [] } };
  const before = structuredClone(command);
  const acknowledgement = { ok: true, contestId: "saved-draft", version: 4, replayed: true, current: { state: "DELETED", version: 2 } };
  await withFetch(async (_input, init) => {
    assert.deepEqual(JSON.parse(String(init?.body)), before);
    return json(acknowledgement);
  }, async () => {
    const accepted = await mutateCompetition(command, true);
    assert.deepEqual(accepted, acknowledgement);
    assert.equal(accepted.version, 4);
    assert.equal(accepted.current?.state, "DELETED");
    assert.equal(accepted.current?.version, 2);
  });
  assert.deepEqual(command, before);
});

test("malformed current-state metadata cannot turn an older accepted command into a safe completion", async () => {
  const command: CompetitionCommand = { action: "ACTIVATE", contestId: "saved-draft", commandId: "old-activation", expectedVersion: 2 };
  for (const current of [null, { state: "UNKNOWN", version: 4 }, { state: "AVAILABLE", version: 2 },
    { state: "DELETED", version: 0 }, { state: "DELETED", version: 1 },
    { state: "DELETED", version: 3.5 }, { state: "AVAILABLE", version: "4" }]) {
    await withFetch(async () => json({ ok: true, contestId: "saved-draft", version: 3, replayed: true, current }), async () => {
      await assert.rejects(mutateCompetition(command, true), unknown);
    });
  }
});

test("AVAILABLE current state must be at least the original accepted receipt version", async () => {
  const command: CompetitionCommand = { action: "ACTIVATE", contestId: "saved-draft", commandId: "old-activation", expectedVersion: 2 };
  for (const currentVersion of [3, 6]) {
    const acknowledgement = { ok: true, contestId: "saved-draft", version: 3, replayed: true,
      current: { state: "AVAILABLE", version: currentVersion } };
    await withFetch(async () => json(acknowledgement), async () => {
      assert.deepEqual(await mutateCompetition(command, true), acknowledgement);
    });
  }
  await withFetch(async () => json({ ok: true, contestId: "saved-draft", version: 3, replayed: true,
    current: { state: "AVAILABLE", version: 2 } }), async () => {
    await assert.rejects(mutateCompetition(command, true), unknown);
  });
});

test("Results loads only the shared header index with no-store, same-origin and the supplied abort signal", async () => {
  const snapshot = results(), controller = new AbortController();
  let count = 0;
  await withFetch(async (input, init) => {
    count++;
    assert.equal(String(input), "/api/competitions/results");
    assert.equal(init?.cache, "no-store");
    assert.equal(init?.credentials, "same-origin");
    assert.equal(init?.signal, controller.signal);
    assert.equal(init?.body, undefined);
    assert.equal(init?.method, undefined, "Index loading must not issue a mutation");
    return json({ ok: true, snapshot });
  }, async () => {
    const loaded: CompetitionResultsSnapshot = await loadCompetitionResults(controller.signal);
    assert.deepEqual(loaded, snapshot);
    for (const header of loaded.results) {
      assert.equal("board" in header, false);
      assert.equal("breakdown" in header, false);
      assert.equal("participants" in header, false);
      assert.equal("goals" in header, false);
    }
  });
  assert.equal(count, 1, "No per-result private detail read is needed for the index");
});

test("an authorized empty Results list is a successful read rather than an unavailable response", async () => {
  const snapshot = results({ ownRepId: null, isAdmin: false, results: [] });
  await withFetch(async () => json({ ok: true, snapshot }), async () => {
    assert.deepEqual(await loadCompetitionResults(), snapshot);
  });
});

test("Results failures and malformed envelopes never masquerade as an empty successful list", async () => {
  for (const envelope of [null, {}, { ok: true }, { ok: true, snapshot: null }, { ok: true, snapshot: {} }]) {
    await withFetch(async () => json(envelope), async () => {
      await assert.rejects(loadCompetitionResults(), unavailable);
    });
  }
  await withFetch(async () => new Response("not json"), async () => { await assert.rejects(loadCompetitionResults(), unavailable); });
  await withFetch(async () => json({ ok: false, reason: "FORBIDDEN", message: "Same-agency access required." }, 403), async () => {
    await assert.rejects(loadCompetitionResults(), (error) => error instanceof CompetitionApiError && error.reason === "FORBIDDEN" && error.outcome === "KNOWN_REJECTION");
  });
});

test("Results rejects malformed actor and period context rather than returning unscoped headers", async () => {
  const snapshot = results();
  const variants = [{ ...snapshot, agencyId: null }, { ...snapshot, agencyId: 1 },
    { ...snapshot, userId: undefined }, { ...snapshot, userId: 1 }, { ...snapshot, ownRepId: undefined },
    { ...snapshot, ownRepId: 1 }, { ...snapshot, isAdmin: "true" }, { ...snapshot, today: "2026-02-30" },
    { ...snapshot, today: "2026-11" }, { ...snapshot, results: null }];
  for (const value of variants) await withFetch(async () => json({ ok: true, snapshot: value }), async () => {
    await assert.rejects(loadCompetitionResults(), unavailable);
  });
});

test("Results rejects pending or missing-result records and malformed or duplicate result headers", async () => {
  const header = result("saved");
  const variants: unknown[][] = [
    ...["DRAFT", "UPCOMING", "ACTIVE", "AWAITING_FINALIZATION", "DEACTIVATED"].map((state) => [{ ...header, state }]),
    [{ ...header, hasResult: false }], [{ ...header, hasResult: undefined }], [null],
    [{ ...header, id: "https://other.example/result" }], [{ ...header, id: "" }], [{ ...header, name: " " }],
    [{ ...header, startDate: "2026-02-30" }], [{ ...header, endDate: "2026-10-25" }],
    [{ ...header, version: 0 }], [{ ...header, version: 1.5 }], [{ ...header, definitionVersion: "1" }],
    [{ ...header, definitionVersion: 0 }], [header, { ...header, name: "Duplicate identity" }],
  ];
  for (const headers of variants) await withFetch(async () => json({ ok: true, snapshot: { ...results(), results: headers } }), async () => {
    await assert.rejects(loadCompetitionResults(), unavailable);
  });
});

test("Results preserves response actor metadata for the workspace identity fence and does not cache another read", async () => {
  const snapshots = [results(), results({ agencyId: "agency-two", userId: "admin-two", ownRepId: null, results: [] })];
  let reads = 0;
  await withFetch(async () => json({ ok: true, snapshot: snapshots[reads++] }), async () => {
    assert.deepEqual(await loadCompetitionResults(), snapshots[0]);
    assert.deepEqual(await loadCompetitionResults(), snapshots[1]);
  });
  assert.equal(reads, 2);
});

test("Results propagates transport and abort failures without manufacturing an empty list", async () => {
  const failure = new Error("Offline"), controller = new AbortController();
  await withFetch(async () => { throw failure; }, async () => { await assert.rejects(loadCompetitionResults(), (error) => error === failure); });
  controller.abort();
  const aborted = new DOMException("The read was cancelled.", "AbortError");
  await withFetch(async (_input, init) => {
    assert.equal(init?.signal, controller.signal);
    assert.equal(init?.signal?.aborted, true);
    throw aborted;
  }, async () => { await assert.rejects(loadCompetitionResults(controller.signal), (error) => error === aborted); });
});
