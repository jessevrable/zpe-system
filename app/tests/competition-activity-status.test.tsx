import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CompetitionCountStatus } from "../src/competition/activity-client";

type Model = React.ComponentProps<typeof CompetitionCountStatus>["model"];
function model(patch: Partial<Model> = {}): Model {
  return {
    status: "ready", message: "Device recovery is unavailable. Keep this tab open.", hasPending: true, lastSaved: "",
    drafts: { one: { scope: { agencyId: "agency-a", userId: "user-a", repId: "rep-a", monthKey: "2026-10",
      contestId: "contest-a", definitionVersion: 1, dateKey: "2026-10-30", operationOrigin: "OWN_REP" },
    counts: { contacts: "6" }, requestCounts: { contacts: 6 }, expectedVersion: null, commandId: "original-request",
    phase: "uncertain", updatedAt: 1, message: "Save unconfirmed. Confirm the original save." } },
    refresh: async () => {}, retry: async () => {}, resolve: () => {}, discard: () => {},
    ...patch,
  } as Model;
}
test("storage warnings retain the original unknown-outcome recovery action", () => {
  const html = renderToStaticMarkup(<CompetitionCountStatus model={model()} />);
  assert.match(html, /Device recovery is unavailable/);
  assert.match(html, /Save unconfirmed/);
  assert.match(html, /Confirm original save/);
  assert.doesNotMatch(html, /Discard count changes/, "An unknown outcome cannot be discarded as a confirmed rejection.");
});
test("failed reads retain the protected message without rendering stale private recovery rows", () => {
  const html = renderToStaticMarkup(<CompetitionCountStatus model={model({ status: "unavailable", message: "Competition access unavailable." })} />);
  assert.match(html, /Competition access unavailable/);
  assert.match(html, /Refresh competition fields/);
  assert.doesNotMatch(html, /Confirm original save|original-request|2026-10-30/);
});
test("a confirmed save remains visible alongside a device warning after recovery completes", () => {
  const html = renderToStaticMarkup(<CompetitionCountStatus model={model({ hasPending: false, drafts: {}, lastSaved: "Competition counts saved." })} />);
  assert.match(html, /Device recovery is unavailable/);
  assert.match(html, /Competition counts saved/);
});

test("same-scope refresh announces progress without inserting a new visible status row", () => {
  const html = renderToStaticMarkup(<CompetitionCountStatus model={model({ status: "loading",
    snapshot: { contests: [], rows: [] } as unknown as Model["snapshot"], message: "", hasPending: false, drafts: {} })} />);
  assert.match(html, /competition-count-refresh-status/);
  assert.match(html, /Refreshing competition fields/);
  assert.doesNotMatch(html, /activity-calendar-state|Checking competition fields/);
});

test("refresh keeps unknown-save recovery and warnings visible while actions remain paused", () => {
  const html = renderToStaticMarkup(<CompetitionCountStatus model={model({ status: "loading",
    snapshot: { contests: [], rows: [] } as unknown as Model["snapshot"] })} />);
  assert.match(html, /Device recovery is unavailable/);
  assert.match(html, /Save unconfirmed/);
  assert.match(html, /<button[^>]*disabled=""[^>]*>Confirm original save/);
  assert.doesNotMatch(html, /Discard count changes/);
});

test("initial or changed-context loading keeps its visible verification status", () => {
  const html = renderToStaticMarkup(<CompetitionCountStatus model={model({ status: "loading", snapshot: undefined, message: "" })} />);
  assert.match(html, /activity-calendar-state/);
  assert.match(html, /Checking competition fields/);
  assert.doesNotMatch(html, /competition-count-refresh-status|Confirm original save/);
});
