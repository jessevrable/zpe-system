import assert from "node:assert/strict";
import { test } from "node:test";
import { CompetitionApiError, loadCompetition, mutateCompetition } from "../src/competition/api-client";
import type { CompetitionCommand } from "../src/competition/api";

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
