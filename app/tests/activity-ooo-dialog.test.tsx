import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  AvailabilityChoiceFields,
  availabilityChoiceHours,
  type AvailabilityChoice,
} from "../src/working-calendar/activity-calendar-planning-dialog";

function choices({ option = "ooo", hours = "", canRestore = false, locked = false }: {
  option?: AvailabilityChoice; hours?: string; canRestore?: boolean; locked?: boolean;
} = {}) {
  return renderToStaticMarkup(createElement(AvailabilityChoiceFields, {
    option, hours, canRestore, locked, onOption: () => {}, onHours: () => {},
  }));
}

test("partial-day draft requires explicit valid working hours rather than silently becoming OOO", () => {
  for (const blank of ["", " ", "\t"]) assert.equal(availabilityChoiceHours("custom", blank, false), null);
  for (const hours of ["0", "2", "4", "8", "0.25", "2.25", "7.99"]) {
    assert.equal(availabilityChoiceHours("custom", hours, false), Number(hours));
  }
  for (const invalid of ["-1", "8.01", "2.001", "1e1", "Infinity", "NaN", "two"]) {
    assert.equal(availabilityChoiceHours("custom", invalid, false), null, invalid);
  }
  assert.equal(availabilityChoiceHours("custom", "2", false)! / 8, 0.25);
});

test("absence shortcuts and contextual restoration use the approved eight-hour baseline", () => {
  assert.equal(availabilityChoiceHours("ooo", "", false), 0);
  assert.equal(availabilityChoiceHours("half", "", false), 4);
  assert.equal(availabilityChoiceHours("full", "", false), null, "new absence choices cannot manufacture restoration");
  assert.equal(availabilityChoiceHours("full", "", true), 8);
});

test("actual choice fields expose three clear primary options and no competing full-day radio", () => {
  const html = choices();
  assert.equal((html.match(/type="radio"/g) ?? []).length, 3);
  for (const label of ["Out all day", "Half day", "Partial day"]) assert.ok(html.includes(label));
  assert.match(html, /checked=""[^>]*value="ooo"|value="ooo"[^>]*checked=""/);
  assert.doesNotMatch(html, /value="full"|Restore full day|type="number"/);
});

test("partial-day control starts blank, preserves entered two-hour draft and exposes invalid precision", () => {
  const blank = choices({ option: "custom" });
  assert.match(blank, /type="number"[^>]*value=""/);
  assert.doesNotMatch(blank, /value="2"|role="alert"/);
  assert.match(blank, /min="0" max="8" step="0.01"/);
  assert.match(blank, /aria-describedby="activity-planning-hours-help"/);
  assert.match(choices({ option: "custom", hours: "2" }), /type="number"[^>]*value="2"/);
  assert.match(choices({ option: "custom", hours: "2.001" }), /role="alert"/);
});

test("full-day restoration is separate and exposes its reviewed selected state", () => {
  const editable = choices({ canRestore: true });
  assert.match(editable, /aria-pressed="false"[^>]*>Restore full day/);
  const restored = choices({ option: "full", canRestore: true });
  assert.match(restored, /aria-pressed="true"[^>]*>Restore full day/);
  assert.equal((restored.match(/type="radio"/g) ?? []).length, 3);
  assert.doesNotMatch(restored, /checked=""/);
});

test("pending or uncertain request locks every actual availability choice including restoration", () => {
  const html = choices({ option: "custom", hours: "2", canRestore: true, locked: true });
  assert.match(html, /^<fieldset[^>]*disabled=""/);
  assert.match(html, /Restore full day/);
  assert.match(html, /type="number"[^>]*value="2"/);
});
