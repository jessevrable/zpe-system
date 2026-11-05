import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";

const testRequire = createRequire(import.meta.url);
const compiled = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH ? `${compiled}${delimiter}${process.env.NODE_PATH}` : compiled;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
const { NextRequest } = testRequire("next/server") as typeof import("next/server");
const { GET, POST } = testRequire("../src/app/api/private-goals/route") as typeof import("../src/app/api/private-goals/route");

test("private scenario cannot read or save without current own-Rep admission", async () => {
  const read = await GET(new NextRequest("https://zpe.example/api/private-goals?window=12"));
  assert.equal(read.status, 403);
  const write = await POST(new NextRequest("https://zpe.example/api/private-goals", {
    method: "POST", headers: { origin: "https://zpe.example", "content-type": "application/json" },
    body: JSON.stringify({ action: "SAVE", expectedVersion: 0, assumption: {
      metric: "soldAllstateItems", amount: 40, cadence: "MONTHLY_TOTAL", windowMonths: 1,
    } }),
  }));
  assert.equal(write.status, 403);
});

test("private scenario rejects malformed window and foreign-origin mutation before storage", async () => {
  const invalid = await GET(new NextRequest("https://zpe.example/api/private-goals?window=2"));
  assert.equal(invalid.status, 400);
  const foreign = await POST(new NextRequest("https://zpe.example/api/private-goals", {
    method: "POST", headers: { origin: "https://foreign.example", "content-type": "application/json" },
    body: JSON.stringify({ action: "RESET", expectedVersion: 0 }),
  }));
  assert.equal(foreign.status, 403);
});
