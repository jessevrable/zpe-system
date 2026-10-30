import assert from "node:assert/strict";
import { test } from "node:test";
import { formatConfiguredCompetitionDecimal } from "../src/competition/configured-value-display";
import { exactFromDecimal } from "../src/competition/scoring";

test("configured decimal labels normalize padding without rounding their exact value", () => {
  const cases = [
    ["01", "1"], ["001.2500", "1.25"], [".500", "0.5"], ["000", "0"], ["000.000", "0"],
    ["10.", "10"], ["000000000000000000000000000000000000000000012345678901234567890.0000000000000000000100", "12345678901234567890.00000000000000000001"],
  ];
  for (const [raw, expected] of cases) {
    assert.equal(formatConfiguredCompetitionDecimal(raw), expected);
    assert.deepEqual(exactFromDecimal(raw), exactFromDecimal(expected));
  }
});

test("display formatting preserves raw draft and original-command fingerprints", () => {
  const definition = { points: "01", multiplier: "01.00", factor: ".500" };
  const pending = { action: "SAVE_DRAFT", commandId: "original-command", definition };
  const original = JSON.stringify(pending);
  assert.deepEqual(Object.values(definition).map(formatConfiguredCompetitionDecimal), ["1", "1", "0.5"]);
  assert.equal(JSON.stringify(pending), original);
});

test("invalid and in-progress decimal text is not silently replaced with a numeric value", () => {
  for (const value of ["", ".", "-1", "1e3", "not a number"])
    assert.equal(formatConfiguredCompetitionDecimal(value), value);
});
