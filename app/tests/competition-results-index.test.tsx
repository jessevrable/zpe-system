import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { CompetitionSummary } from "../src/competition/api";
import { CompetitionResultsIndex } from "../src/competition/competition-results-index";

function result(id: string, patch: Partial<CompetitionSummary> = {}): CompetitionSummary {
  return { id, name: `Competition ${id}`, startDate: "2026-10-26", endDate: "2026-11-01", state: "FINALIZED",
    version: 4, definitionVersion: 1, cutoffAt: "2026-11-02T18:00:00Z", hasResult: true, ...patch };
}
function render(props: Partial<React.ComponentProps<typeof CompetitionResultsIndex>> = {}) {
  return renderToStaticMarkup(<CompetitionResultsIndex results={[]} loading={false} error={null}
    onSelect={() => {}} onRefresh={() => {}} {...props} />);
}

test("Results shows every finalized summary with full readable dates, newest end date first and deterministic ID ties", () => {
  const rows = [result("tie-z"), result("old", { startDate: "2025-12-29", endDate: "2026-01-04" }),
    result("new", { startDate: "2026-11-02", endDate: "2026-11-08" }), result("tie-a")];
  const before = JSON.stringify(rows);
  const html = render({ results: rows });
  assert.match(html, /<h2>Results<\/h2>/);
  assert.match(html, /Dec 29, 2025<\/time> to <time dateTime="2026-01-04">Jan 4, 2026/);
  assert.match(html, /Oct 26, 2026<\/time> to <time dateTime="2026-11-01">Nov 1, 2026/);
  const positions = ["new", "tie-a", "tie-z", "old"].map((id) => html.indexOf(`<strong>Competition ${id}</strong>`));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.equal(JSON.stringify(rows), before, "Rendering must not reorder the controlled input");
  assert.equal((html.match(/>View results<\/button>/g) ?? []).length, rows.length);
  assert.doesNotMatch(html, /<select|Edit|Activate|Finalize results|Delete|Prize|Total points/);
});

test("draft, upcoming, active, awaiting and deactivated records never masquerade as saved Results", () => {
  const states: CompetitionSummary["state"][] = ["DRAFT", "UPCOMING", "ACTIVE", "AWAITING_FINALIZATION", "DEACTIVATED"];
  const rows = states.map((state) => result(state, { state }));
  rows.push(result("missing-result", { hasResult: false }));
  const html = render({ results: rows });
  assert.match(html, /No finalized results yet/);
  for (const row of rows) assert.ok(!html.includes(row.name));
  assert.doesNotMatch(html, /View results for|winner|points/i);
});

test("empty, not loaded, loading and failed initial read remain distinct without fabricated standings", () => {
  assert.match(render(), /No finalized results yet/);
  assert.match(render({ results: null }), /Results have not been loaded/);
  const loading = render({ results: null, loading: true });
  assert.match(loading, /aria-busy="true"/);
  assert.match(loading, /Loading results/);
  assert.match(loading, /disabled=""[^>]*aria-label="Refresh results"/);
  assert.doesNotMatch(loading, /No finalized|not been loaded|points/);
  const failed = render({ results: null, error: "Try again." });
  assert.match(failed, /role="alert"/);
  assert.match(failed, /Results could not be loaded. Try again/);
  assert.doesNotMatch(failed, /No finalized|stale|View results for|points/);
});

test("failed refresh retains the saved list and selected context with an explicit stale notice", () => {
  const html = render({ results: [result("saved")], error: "Connection unavailable.", selectedId: "saved" });
  assert.match(html, /Previously loaded results may be stale. Connection unavailable/);
  assert.match(html, /Competition saved/);
  assert.match(html, /competition__badge">Selected/);
  assert.match(html, /aria-current="true" aria-label="View results for Competition saved"/);
  assert.doesNotMatch(html, /No finalized results yet|disabled=""/);
  const emptyRefreshFailure = render({ results: [], error: "Try again." });
  assert.match(emptyRefreshFailure, /Previously loaded results may be stale/);
  assert.doesNotMatch(emptyRefreshFailure, /No finalized results yet/);
});

test("refresh keeps existing rows but disables refresh and result navigation until the read settles", () => {
  const html = render({ results: [result("saved"), result("other")], loading: true });
  assert.match(html, /Refreshing results/);
  assert.match(html, /Competition saved/);
  assert.equal((html.match(/disabled=""/g) ?? []).length, 3);
  assert.doesNotMatch(html, /No finalized results yet|aria-current=/);
});

function buttons(node: React.ReactNode): React.ReactElement<React.ButtonHTMLAttributes<HTMLButtonElement>>[] {
  if (!React.isValidElement<{ children?: React.ReactNode }>(node)) return [];
  const nested = React.Children.toArray(node.props.children).flatMap(buttons);
  return node.type === "button" ? [node as React.ReactElement<React.ButtonHTMLAttributes<HTMLButtonElement>>, ...nested] : nested;
}

test("native read-only actions send the selected stable ID and refresh only through the controlled callbacks", () => {
  const selections: string[] = [];
  let refreshes = 0;
  const controls = buttons(CompetitionResultsIndex({ results: [result("stable-id")], loading: false, error: null,
    onSelect: (id) => selections.push(id), onRefresh: () => refreshes++ }));
  assert.equal(controls.length, 2);
  assert.ok(controls.every((control) => control.props.type === "button" && !control.props.disabled));
  controls.find((control) => control.props["aria-label"] === "View results for Competition stable-id")!.props.onClick!({} as React.MouseEvent<HTMLButtonElement>);
  controls.find((control) => control.props["aria-label"] === "Refresh results")!.props.onClick!({} as React.MouseEvent<HTMLButtonElement>);
  assert.deepEqual(selections, ["stable-id"]);
  assert.equal(refreshes, 1);
});

test("history is not silently truncated and does not compute score or private detail to list records", () => {
  const rows = Array.from({ length: 80 }, (_, index) => result(`history-${index}`));
  const html = render({ results: rows });
  assert.equal((html.match(/>View results<\/button>/g) ?? []).length, rows.length);
  assert.match(html, /Competition history-79/);
  assert.doesNotMatch(html, /Daily points|Captured goal|Total points|View more|Load more/);
});
