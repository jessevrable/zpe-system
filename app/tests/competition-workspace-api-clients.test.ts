import assert from "node:assert/strict";
import test from "node:test";
import { CompetitionApiError } from "../src/competition/api-client";
import { loadCompetitionTemplate, loadCompetitionTemplates, mutateCompetitionTemplate } from "../src/competition/template-api-client";
import { loadCompetitionLeaderboard } from "../src/competition/leaderboard-api-client";
import type { TemplateCommand } from "../src/competition/template-api";

async function withFetch(value: typeof fetch, run: () => Promise<void>) {
  const original = globalThis.fetch; globalThis.fetch = value;
  try { await run(); } finally { globalThis.fetch = original; }
}
const reply = (snapshot: unknown) => new Response(JSON.stringify({ ok: true, snapshot }));
const settings = { pyramidBonusEnabled: false, metrics: [{ id: "calls", kind: "STANDARD" as const, metricId: "CALLS" as const,
  name: "Calls", definition: "", mode: "UNIT" as const, points: "0.25", multiplier: "1", factor: "1", enabled: false, showOnBoard: false }] };
const command: TemplateCommand = { action: "SAVE_TEMPLATE", templateId: "template", commandId: "original", expectedVersion: null, name: "Starter", settings };
test("template list and complete versioned copy use explicit endpoints and preserve all-off settings", async () => {
  const calls: string[] = [];
  await withFetch(async input => {
    calls.push(String(input));
    return calls.length === 1 ? reply({ agencyId: "agency", userId: "admin", templates: [{ id: "template", version: 1, name: "Starter" }] }) :
      reply({ agencyId: "agency", userId: "admin", today: "2026-11-03", currentWeek: { startDate: "2026-11-02", endDate: "2026-11-08" }, eligibleReps: [{ id: "rep", displayName: "Rep" }], template: { id: "template", version: 1, name: "Starter", settings } });
  }, async () => {
    assert.equal((await loadCompetitionTemplates()).templates[0].id, "template");
    assert.deepEqual((await loadCompetitionTemplate("template", 1)).template.settings, settings);
  });
  assert.deepEqual(calls, ["/api/competition-templates", "/api/competition-templates?templateId=template&expectedVersion=1"]);
});
test("partial, stale or wrong-week template reads cannot become fresh copies", async () => {
  const complete = { agencyId: "agency", userId: "admin", today: "2026-11-03", currentWeek: { startDate: "2026-11-02", endDate: "2026-11-08" }, eligibleReps: [], template: { id: "template", version: 1, name: "Starter", settings } };
  for (const snapshot of [null, { ...complete, template: { ...complete.template, version: 2 } }, { ...complete, currentWeek: { startDate: "2026-10-26", endDate: "2026-11-01" } }, { ...complete, eligibleReps: null }, { ...complete, template: { ...complete.template, settings: {} } }])
    await withFetch(async () => reply(snapshot), async () => { await assert.rejects(loadCompetitionTemplate("template", 1)); });
  await withFetch(async () => reply({ agencyId: "agency", userId: "admin", templates: null }), async () => { await assert.rejects(loadCompetitionTemplates()); });
});
test("old accepted template save replay returns current Deleted without settings or a new command", async () => {
  const received: unknown[] = [];
  await withFetch(async (_input, init) => {
    received.push(JSON.parse(String(init?.body)));
    return new Response(JSON.stringify({ ok: true, templateId: "template", version: 1, replayed: true, current: { state: "DELETED", version: 3 } }));
  }, async () => {
    const result = await mutateCompetitionTemplate(command, true);
    assert.deepEqual(result.current, { state: "DELETED", version: 3 }); assert.equal(result.version, 1);
  });
  assert.deepEqual(received, [command]);
});
test("template lost and malformed acknowledgements remain unknown until original nonacceptance", async () => {
  const unknown = (error: unknown) => error instanceof CompetitionApiError && error.outcome === "UNKNOWN";
  for (const response of [async () => { throw new Error("lost"); }, async () => new Response("malformed"),
    async () => new Response(JSON.stringify({ ok: true, templateId: "template", version: 1, replayed: true })),
    async () => new Response(JSON.stringify({ ok: false, reason: "FORBIDDEN", message: "Unavailable" }), { status: 403 })])
    await withFetch(response, async () => { await assert.rejects(mutateCompetitionTemplate(command, true), unknown); });
  await withFetch(async () => new Response(JSON.stringify({ ok: false, reason: "CONFLICT", message: "Changed", receiptOutcome: "NOT_ACCEPTED" }), { status: 409 }), async () => {
    await assert.rejects(mutateCompetitionTemplate(command, true), error => error instanceof CompetitionApiError && error.outcome === "KNOWN_REJECTION");
  });
  await withFetch(async () => new Response(JSON.stringify({ ok: true, templateId: "template", version: 2, replayed: false, current: { state: "AVAILABLE", version: 2 } })), async () => {
    await assert.rejects(mutateCompetitionTemplate({ action: "DELETE_TEMPLATE", templateId: "template", commandId: "delete", expectedVersion: 1 }), unknown);
  });
  await withFetch(async () => new Response(JSON.stringify({ ok: true, templateId: "template", version: 3, replayed: false, current: { state: "AVAILABLE", version: 3 } })), async () => {
    await assert.rejects(mutateCompetitionTemplate(command), unknown);
  });
});
test("complete Leaderboard rows and preserved boards are required before publishing scores", async () => {
  const definition = { name: "Saved", startDate: "2026-10-26", endDate: "2026-11-01", participantRepIds: ["rep"], ...settings };
  const score = { repId: "rep", displayName: "Rep", rank: 1, total: { numerator: "0", denominator: "1" }, metricTotals: {} };
  const board = { status: "COMPUTABLE", rows: [score], issues: [], asOf: "2026-11-02T18:00:00Z", hasAcceptedInputs: false };
  const detail = { summary: { id: "saved", name: "Saved", state: "FINALIZED", startDate: definition.startDate, endDate: definition.endDate, version: 3, definitionVersion: 1, cutoffAt: "2026-11-02T18:00:00Z", hasResult: true }, definition,
    board, result: { board, cutoffAt: "2026-11-02T18:00:00Z", finalizedAt: "2026-11-02T18:01:00Z" }, breakdown: null, goals: [], participants: [{ repId: "rep", displayName: "Rep" }], excludedParticipantRepIds: [] };
  const snapshot = { agencyId: "agency", userId: "admin", ownRepId: null, isAdmin: true, today: "2026-11-03", view: "last-week", eligibleReps: [], current: null,
    window: { startDate: "2026-10-26", endDate: "2026-11-01" }, results: [detail], pending: [] };
  await withFetch(async () => reply(snapshot), async () => { assert.equal((await loadCompetitionLeaderboard("last-week")).results.length, 1); });
  for (const result of [{ ...detail, board: { ...board, rows: [{}] } }, { ...detail, result: { ...detail.result, board: {} } },
    { ...detail, board: { ...board, rows: [{ ...score, total: { numerator: "0", denominator: "0" } }] } },
    { ...detail, definition: { ...definition, startDate: "2026-10-01" } }])
    await withFetch(async () => reply({ ...snapshot, results: [result] }), async () => { await assert.rejects(loadCompetitionLeaderboard("last-week")); });
});
test("explicit current and Last week clients reject fallback and incomplete result shapes", async () => {
  const context = { agencyId: "agency", userId: "admin", ownRepId: null, isAdmin: true, today: "2026-11-03", eligibleReps: [] };
  const calls: string[] = [];
  await withFetch(async input => { calls.push(String(input)); return reply({ ...context, view: "current", window: null, current: null, results: [], pending: [] }); }, async () => {
    assert.equal((await loadCompetitionLeaderboard("current", "rep")).current, null);
  });
  assert.equal(calls[0], "/api/competitions/leaderboard?view=current&repId=rep");
  const last = { ...context, view: "last-week", window: { startDate: "2026-10-26", endDate: "2026-11-01" }, current: null, results: [], pending: [{ id: "awaiting", name: "Awaiting results", state: "AWAITING_FINALIZATION", hasResult: false, startDate: "2026-10-26", endDate: "2026-11-01", version: 2, definitionVersion: 1, cutoffAt: "2026-11-02T18:00:00Z", canFinalize: true }] };
  await withFetch(async () => reply(last), async () => { assert.equal((await loadCompetitionLeaderboard("last-week")).pending.length, 1); });
  for (const snapshot of [{ ...last, window: { startDate: "2026-10-19", endDate: "2026-10-25" } }, { ...last, results: [{ summary: { state: "FINALIZED" } }] }, { ...last, pending: [{ ...last.pending[0], state: "DRAFT" }] }, { ...last, current: {} }])
    await withFetch(async () => reply(snapshot), async () => { await assert.rejects(loadCompetitionLeaderboard("last-week")); });
});
test("pending result metadata and eligible Rep choices must be complete and unique", async () => {
  const pending = { id: "awaiting", name: "Awaiting results", state: "AWAITING_FINALIZATION", hasResult: false, startDate: "2026-10-26", endDate: "2026-11-01",
    version: 2, definitionVersion: 1, scoringVersion: 1, cutoffAt: "2026-11-02T18:00:00Z", canFinalize: true };
  const rep = { id: "rep", displayName: "Rep" };
  const snapshot = { agencyId: "agency", userId: "admin", ownRepId: null, isAdmin: true, today: "2026-11-03", view: "last-week", eligibleReps: [rep],
    window: { startDate: "2026-10-26", endDate: "2026-11-01" }, current: null, results: [], pending: [pending] };
  await withFetch(async () => reply(snapshot), async () => { assert.equal((await loadCompetitionLeaderboard("last-week")).pending[0].name, pending.name); });
  const missing = (field: string) => Object.fromEntries(Object.entries(pending).filter(([key]) => key !== field));
  for (const item of [null, missing("name"), missing("startDate"), missing("cutoffAt"), missing("version"), missing("definitionVersion"),
    { ...pending, id: "bad/id" }, { ...pending, name: " " }, { ...pending, startDate: "2026-11-02" }, { ...pending, endDate: "2026-02-30" },
    { ...pending, version: 0 }, { ...pending, definitionVersion: 3 }, { ...pending, scoringVersion: 3 }, { ...pending, cutoffAt: "unavailable" },
    { ...pending, cutoffAt: "2026-10-31T18:00:00Z" }, { ...pending, canFinalize: "yes" }])
    await withFetch(async () => reply({ ...snapshot, pending: [item] }), async () => {
      await assert.rejects(loadCompetitionLeaderboard("last-week"), error => error instanceof CompetitionApiError && error.reason === "UNAVAILABLE");
    });
  for (const eligibleReps of [[null], [{}], [{ ...rep, id: "" }], [{ ...rep, id: "other/rep" }], [{ ...rep, displayName: " " }], [rep, rep]])
    await withFetch(async () => reply({ ...snapshot, eligibleReps }), async () => { await assert.rejects(loadCompetitionLeaderboard("last-week")); });
  await withFetch(async () => reply({ ...snapshot, pending: [pending, pending] }), async () => { await assert.rejects(loadCompetitionLeaderboard("last-week")); });
});
