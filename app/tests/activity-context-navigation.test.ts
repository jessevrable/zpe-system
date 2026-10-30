import assert from "node:assert/strict";
import test from "node:test";
import { activityContextHref, parseActivityContext } from "../src/august-mvp-shell/activity/activity-context-navigation";

test("Activity context href preserves explicit Rep/month/date and round-trips opaque ids", () => {
  const context = { repId: "rep:one+two", month: "2026-10", date: "2026-10-04" };
  const href = activityContextHref(context)!;
  assert.equal(href, "/activity?repId=rep%3Aone%2Btwo&month=2026-10&date=2026-10-04");
  const intent = parseActivityContext(href.split("?")[1]);
  assert.equal(intent.kind, "requested");
  if (intent.kind === "requested") assert.deepEqual(intent.context, context);
  assert.equal(activityContextHref({ repId: "rep-one", month: "2026-01" }), "/activity?repId=rep-one&month=2026-01");
});

test("normal Activity entry and Today requests do not invent explicit context", () => {
  assert.deepEqual(parseActivityContext(""), { kind: "none" });
  assert.deepEqual(parseActivityContext("focus=today"), { kind: "none" });
});

test("duplicate, missing and mismatched Activity context never silently falls back", () => {
  for (const query of ["repId=rep-one", "month=2026-10", "date=2026-10-03", "repId=&month=2026-10",
    "repId=rep-one&repId=rep-two&month=2026-10", "repId=rep-one&month=2026-10&month=2026-10",
    "repId=rep-one&month=2026-10&date=2026-10-03&date=2026-10-03", "repId=rep-one&month=2026-10&date=2026-11-03",
    "repId=rep-one&month=2026-13", "repId=rep-one&month=2026-02&date=2026-02-29", "repId=rep-one&month=2026-10&date="]) {
    assert.equal(parseActivityContext(query).kind, "invalid", query);
  }
});

test("calendar syntax respects leap, month and year boundaries without timezone conversion", () => {
  for (const date of ["2024-02-29", "2026-12-31", "2027-01-01"]) {
    assert.ok(activityContextHref({ repId: "rep-one", month: date.slice(0, 7), date }));
  }
  for (const date of ["2026-02-29", "2026-04-31", "2026-01-00", "2026-01-32", "2026-10-04T00:00:00Z"]) {
    assert.equal(activityContextHref({ repId: "rep-one", month: date.slice(0, 7), date }), null);
  }
  assert.equal(activityContextHref({ repId: "../other", month: "2026-10" }), null);
});
