import assert from "node:assert/strict";
import { test } from "node:test";
import { competitionSetupHref } from "../src/competition/context-link";

test("returned contest identities link only to the fixed relative Setup route", () => {
  assert.equal(competitionSetupHref("4b05ac17-b299-42ef-a961-bc53b3241e21"), "/competition-setup?contestId=4b05ac17-b299-42ef-a961-bc53b3241e21");
  for (const id of ["", "../other", "https://example.com", "//example.com", "javascript:alert(1)", "active&repId=other", "x".repeat(129)])
    assert.equal(competitionSetupHref(id), null);
});
