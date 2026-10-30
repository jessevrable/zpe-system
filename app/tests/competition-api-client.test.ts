import assert from "node:assert/strict";
import { test } from "node:test";
import { CompetitionApiError, loadCompetition, mutateCompetition, previewCompetitionScoring } from "../src/competition/api-client";
import type { CompetitionCommand, CompetitionScoringPreview, CompetitionScoringPreviewRequest } from "../src/competition/api";

const command: CompetitionCommand = { action: "ACTIVATE", contestId: "contest", commandId: "original-command", expectedVersion: 3 };
async function withFetch(value: typeof fetch, run: () => Promise<void>) {
  const original = globalThis.fetch; globalThis.fetch = value;
  try { await run(); } finally { globalThis.fetch = original; }
}
const failure = (reason: string, receiptOutcome?: string) => new Response(JSON.stringify({ ok: false, reason, message: "Request could not be accepted.", ...(receiptOutcome ? { receiptOutcome } : {}) }), { status: 409 });

test("competition commands retain unknown outcomes for lost or malformed acknowledgements", async () => {
  await withFetch(async () => { throw new Error("Network unavailable"); }, async () => {
    await assert.rejects(mutateCompetition(command), (error) => error instanceof CompetitionApiError && error.outcome === "UNKNOWN");
  });
  await withFetch(async () => new Response("not json", { status: 200 }), async () => {
    await assert.rejects(mutateCompetition(command), (error) => error instanceof CompetitionApiError && error.outcome === "UNKNOWN");
  });
});
test("original competition replay requires authoritative nonacceptance before clearing an uncertain command", async () => {
  for (const reason of ["FORBIDDEN", "CONFLICT", "INVALID"]) await withFetch(async () => failure(reason), async () => {
    await assert.rejects(mutateCompetition(command, true), (error) => error instanceof CompetitionApiError && error.outcome === "UNKNOWN");
  });
  await withFetch(async () => failure("CONFLICT", "NOT_ACCEPTED"), async () => {
    await assert.rejects(mutateCompetition(command, true), (error) => error instanceof CompetitionApiError && error.outcome === "KNOWN_REJECTION");
  });
});
test("known initial rejection retains its useful validation details", async () => {
  await withFetch(async () => new Response(JSON.stringify({ ok: false, reason: "GOALS_REQUIRED", message: "Positive goals required.", issues: ["Sam: Calls"] }), { status: 400 }), async () => {
    await assert.rejects(mutateCompetition(command), (error) => error instanceof CompetitionApiError && error.outcome === "KNOWN_REJECTION" && error.issues[0] === "Sam: Calls");
  });
});
test("replay sends the original exact command without generating another identity", async () => {
  const received: unknown[] = [];
  await withFetch(async (_input, init) => { received.push(JSON.parse(String(init?.body))); return new Response(JSON.stringify({ ok: true, contestId: "contest", version: 4, replayed: true })); }, async () => {
    await mutateCompetition(command, true); await mutateCompetition(command, true);
  });
  assert.deepEqual(received, [command, command]);
});
test("malformed competition reads cannot masquerade as an empty board", async () => {
  await withFetch(async () => new Response(JSON.stringify({ ok: true, snapshot: null })), async () => {
    await assert.rejects(loadCompetition(), (error) => error instanceof CompetitionApiError && error.reason === "UNAVAILABLE");
  });
});

test("overlap rejection retains its authoritative blocker and original nonacceptance", async () => {
  const blockingCompetition = { id: "existing-contest", name: "Existing contest", startDate: "2026-10-26", endDate: "2026-10-30" };
  const received: unknown[] = [];
  await withFetch(async (_input, init) => {
    received.push(JSON.parse(String(init?.body)));
    return new Response(JSON.stringify({ ok: false, reason: "OVERLAP", message: "These dates overlap an activated competition.",
      receiptOutcome: "NOT_ACCEPTED", blockingCompetition }), { status: 400 });
  }, async () => {
    for (const replay of [false, true]) await assert.rejects(mutateCompetition(command, replay), (error) => {
      assert.ok(error instanceof CompetitionApiError);
      assert.equal(error.outcome, "KNOWN_REJECTION");
      assert.equal(error.message, "These dates overlap an activated competition.");
      assert.deepEqual(error.blockingCompetition, blockingCompetition);
      return true;
    });
  });
  assert.deepEqual(received, [command, command]);
});

test("malformed overlap link context is ignored without losing the known rejection", async () => {
  const valid = { id: "existing", name: "Existing contest", startDate: "2026-10-26", endDate: "2026-10-30" };
  for (const blockingCompetition of [null, { ...valid, id: "https://other.example/contest" },
    { ...valid, name: " " }, { ...valid, startDate: "2026-02-30" }, { ...valid, endDate: "2026-10-25" }]) {
    await withFetch(async () => new Response(JSON.stringify({ ok: false, reason: "OVERLAP", message: "Overlapping dates.",
      receiptOutcome: "NOT_ACCEPTED", blockingCompetition }), { status: 400 }), async () => {
      await assert.rejects(mutateCompetition(command), (error) => error instanceof CompetitionApiError &&
        error.reason === "OVERLAP" && error.outcome === "KNOWN_REJECTION" && error.blockingCompetition === undefined);
    });
  }
});

function scoringPreviewFixture(): { request: CompetitionScoringPreviewRequest; preview: CompetitionScoringPreview } {
  const definition = { name: "October sprint", startDate: "2026-10-26", endDate: "2026-11-01", participantRepIds: ["one", "two"],
    pyramidBonusEnabled: false, metrics: [{ id: "CALLS", kind: "STANDARD" as const, metricId: "CALLS" as const, name: "Calls", definition: "",
      mode: "UNIT" as const, points: "2", multiplier: "1", factor: "1", enabled: true, showOnBoard: true }] };
  const rows = [{ repId: "one", displayName: "Rep One", rank: 1, total: { numerator: "100", denominator: "1" }, metricTotals: { CALLS: 100 } },
    { repId: "two", displayName: "Rep Two", rank: 2, total: { numerator: "50", denominator: "1" }, metricTotals: { CALLS: 50 } }];
  const board = { status: "COMPUTABLE" as const, rows, issues: [], asOf: "2026-10-30T18:00:00.000Z", hasAcceptedInputs: true };
  return { request: { action: "PREVIEW_SCORING", contestId: "contest", expectedVersion: 3, definition }, preview: {
    contestId: "contest", version: 3, previewToken: "a".repeat(64), definition, startDate: definition.startDate, endDate: definition.endDate,
    participants: rows.map(({ repId, displayName }) => ({ repId, displayName })), excludedParticipantRepIds: [], currentBoard: board,
    proposedBoard: { ...board, rows: rows.map((row) => ({ ...row, total: { numerator: String(Number(row.total.numerator) * 2), denominator: "1" } })) },
  } };
}

test("scoring previews are read-only and bound to the complete requested context", async () => {
  const { request, preview } = scoringPreviewFixture(), received: unknown[] = [];
  await withFetch(async (_input, init) => { received.push(JSON.parse(String(init?.body))); return new Response(JSON.stringify({ ok: true, preview })); }, async () => {
    assert.deepEqual(await previewCompetitionScoring(request), preview);
  });
  assert.deepEqual(received, [request]);
  assert.equal((received[0] as Record<string, unknown>).commandId, undefined);
});

test("complete previews retain enrolled identities while explicitly excluding a before-start participant", async () => {
  const { request, preview } = scoringPreviewFixture();
  preview.excludedParticipantRepIds = ["two"];
  preview.currentBoard = { ...preview.currentBoard, rows: preview.currentBoard.rows.filter((row) => row.repId === "one") };
  preview.proposedBoard = { ...preview.proposedBoard, rows: preview.proposedBoard.rows.filter((row) => row.repId === "one") };
  await withFetch(async () => new Response(JSON.stringify({ ok: true, preview })), async () => {
    assert.deepEqual((await previewCompetitionScoring(request)).participants.map((row) => row.repId), ["one", "two"]);
  });
});

test("malformed, partial or cross-context previews cannot enable a scoring confirmation", async () => {
  const { request, preview } = scoringPreviewFixture();
  const row = preview.currentBoard.rows[0];
  const variants: unknown[] = [null, { ...preview, contestId: "other" }, { ...preview, version: 4 }, { ...preview, previewToken: "" },
    ...["a".repeat(63), "a".repeat(65), "A".repeat(64), "g".repeat(64), 42].map((previewToken) => ({ ...preview, previewToken })),
    { ...preview, startDate: "2026-10-27" }, { ...preview, definition: { ...preview.definition, name: "Another contest" } },
    { ...preview, participants: preview.participants.slice(0, 1), currentBoard: { ...preview.currentBoard, rows: [row] }, proposedBoard: { ...preview.proposedBoard, rows: [row] } },
    { ...preview, participants: [...preview.participants, { repId: "foreign", displayName: "Other" }] },
    { ...preview, excludedParticipantRepIds: ["foreign"] }, { ...preview, excludedParticipantRepIds: ["two", "two"] },
    { ...preview, proposedBoard: { ...preview.proposedBoard, rows: [] } },
    { ...preview, currentBoard: { ...preview.currentBoard, status: "NOT_COMPUTABLE" } },
    { ...preview, currentBoard: { ...preview.currentBoard, asOf: "not a timestamp" } },
    { ...preview, currentBoard: { ...preview.currentBoard, asOf: "1" } },
    { ...preview, currentBoard: { ...preview.currentBoard, rows: [{ ...row, total: { numerator: 100, denominator: "1" } }, preview.currentBoard.rows[1]] } },
    { ...preview, currentBoard: { ...preview.currentBoard, rows: [{ ...row, total: { numerator: "100", denominator: "0" } }, preview.currentBoard.rows[1]] } },
  ];
  for (const value of variants) await withFetch(async () => new Response(JSON.stringify({ ok: true, preview: value })), async () => {
    await assert.rejects(previewCompetitionScoring(request), (error) => error instanceof CompetitionApiError && error.reason === "UNAVAILABLE" && error.outcome === "KNOWN_REJECTION");
  });
});

test("failed preview transport creates no uncertain save and leaves the requested definition untouched", async () => {
  const { request } = scoringPreviewFixture(), before = structuredClone(request);
  await withFetch(async () => { throw new Error("Offline"); }, async () => {
    await assert.rejects(previewCompetitionScoring(request), (error) => error instanceof CompetitionApiError && error.outcome === "KNOWN_REJECTION");
  });
  assert.deepEqual(request, before);
});

test("all-off active scoring has a complete zero preview without changing activation validation", async () => {
  const { request, preview } = scoringPreviewFixture();
  request.definition.metrics[0].enabled = false;
  preview.proposedBoard = { ...preview.proposedBoard, rows: preview.proposedBoard.rows.map((row) => ({ ...row, rank: 1, total: { numerator: "0", denominator: "1" } })) };
  await withFetch(async () => new Response(JSON.stringify({ ok: true, preview })), async () => {
    assert.equal((await previewCompetitionScoring(request)).proposedBoard.rows[0].total.numerator, "0");
  });
});

test("a mismatched successful mutation acknowledgement remains uncertain", async () => {
  await withFetch(async () => new Response(JSON.stringify({ ok: true, contestId: "another", version: 4, replayed: false })), async () => {
    await assert.rejects(mutateCompetition(command), (error) => error instanceof CompetitionApiError && error.outcome === "UNKNOWN");
  });
});
