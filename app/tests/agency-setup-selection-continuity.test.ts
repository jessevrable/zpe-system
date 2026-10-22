import assert from "node:assert/strict";
import test from "node:test";
import { resolveSelectedAgencyUserId, wasRememberedAgencyUserRemoved } from "../src/agency-setup/selection-continuity";

test("Agency Setup restores only a person present in the latest authorized list", () => {
  const people = [{ id: "first" }, { id: "selected" }];
  assert.equal(resolveSelectedAgencyUserId(people, null, "selected"), "selected");
  assert.equal(resolveSelectedAgencyUserId(people, "first", "selected"), "first");
  assert.equal(resolveSelectedAgencyUserId(people, null, "removed"), "first");
  assert.equal(resolveSelectedAgencyUserId([], null, "selected"), null);
  assert.equal(wasRememberedAgencyUserRemoved(people, null, "removed"), true);
  assert.equal(wasRememberedAgencyUserRemoved(people, null, "selected"), false);
  assert.equal(wasRememberedAgencyUserRemoved(people, "first", "removed"), false);
});
