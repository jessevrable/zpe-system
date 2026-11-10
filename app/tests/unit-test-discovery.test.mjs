import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { discoverTests, integrationTests, testPlan } from "../scripts/run-unit-tests.mjs";

test("all discovered tests are assigned once and integration exclusions are explicit", () => {
  const discovered = discoverTests();
  const plan = testPlan();
  assert.deepEqual(Object.values(plan).flat().sort(), discovered);
  assert.deepEqual(plan.excluded.sort(), Object.keys(integrationTests).sort());
  assert.equal(plan.excluded.length, 9, "Review changes to integration exclusions explicitly");
  assert.ok(plan.server.includes("scripts/agency-setup-bootstrap-core.test.ts"));
  assert.ok(plan.server.includes("tests/admin-activity-route.test.ts"));
  assert.ok(plan.client.includes("tests/personal-progress.test.ts"));
  assert.ok(plan.client.includes("tests/rep-projection-calendar.test.ts"));
  assert.ok(plan.client.includes("tests/activity-ooo-dialog.test.tsx"));
  assert.ok(plan.plain.includes("tests/cloud-run-packaging.test.mjs"));
  assert.ok(!Object.values(plan).flat().includes("tests/activity-truth-smoke.mjs"));
});

test("new unit files are discovered automatically, with separate React conditions", () => {
  const root = mkdtempSync(join(tmpdir(), "zpe-unit-discovery-"));
  try {
    mkdirSync(join(root, "nested"));
    mkdirSync(join(root, "node_modules"));
    writeFileSync(join(root, "nested/new.test.ts"), "");
    writeFileSync(join(root, "new.test.tsx"), "");
    writeFileSync(join(root, "render.test.ts"), 'import { renderToString } from "react-dom/server";');
    writeFileSync(join(root, "packaging.test.mjs"), "");
    writeFileSync(join(root, "node_modules/ignored.test.ts"), "");
    assert.deepEqual(testPlan(root), {
      server: ["nested/new.test.ts"],
      client: ["new.test.tsx", "render.test.ts"],
      plain: ["packaging.test.mjs"], excluded: [],
    });
    writeFileSync(join(root, "new-browser.test.mjs"), "");
    assert.throws(() => testPlan(root), /Unclassified integration test/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
