import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ADD_FIELDS,
  EDITOR_FIELDS,
  attemptSave,
  changedFieldCount,
  equalDraft,
  firstInvalidId,
  focusField,
  validateEditor,
  validateNewUser,
} from "../src/agency-setup/form-feedback";
import { ValidationSummary } from "../src/agency-setup/validation-summary";
import type { AgencySetupUser, EditableUser } from "../src/agency-setup/types";

const adminDraft: EditableUser = {
  id: "user-synthetic-admin",
  setupVersion: 1,
  displayName: "Sample Admin",
  approvedGoogleEmail: "admin@example.com",
  role: "ADMIN",
  repParticipation: false,
  accessSetting: "READY_FOR_FIRST_SIGN_IN",
  repDisplayName: "",
  hireDate: "",
};

const savedAdmin: AgencySetupUser = {
  id: adminDraft.id,
  setupVersion: 2,
  displayName: adminDraft.displayName,
  approvedGoogleEmail: adminDraft.approvedGoogleEmail,
  role: "ADMIN",
  repParticipation: true,
  accessSetting: adminDraft.accessSetting,
  state: "ACTIVE",
  provider: { linked: true, status: "LINKED" },
  repProfile: { displayName: "Sample Admin", hireDate: "2026-01-01", lifecycleStatus: "ACTIVE" },
  validationIssues: [],
};

test("Add User identifies every missing basic field before create", () => {
  const errors = validateNewUser({ displayName: "", approvedGoogleEmail: "", role: "", accessSetting: "READY_FOR_FIRST_SIGN_IN" });
  assert.deepEqual(Object.keys(errors), ["displayName", "approvedGoogleEmail", "role"]);
  assert.equal(firstInvalidId(errors, ADD_FIELDS), "add-name");
  assert.equal(validateNewUser({ displayName: "Alex", approvedGoogleEmail: "bad-email", role: "ADMIN", accessSetting: "READY_FOR_FIRST_SIGN_IN" }).approvedGoogleEmail, "Enter a valid Google email address.");
});

test("Rep fields become required only for participating Admin or Rep", () => {
  assert.deepEqual(validateEditor(adminDraft), {});
  const participating = validateEditor({ ...adminDraft, repParticipation: true });
  assert.ok(participating["repProfile.displayName"]);
  assert.ok(participating["repProfile.hireDate"]);
  assert.equal(firstInvalidId(participating, EDITOR_FIELDS), "setup-rep-name");
  assert.ok(validateEditor({ ...adminDraft, role: "REP", repParticipation: false })["repProfile.hireDate"]);
  assert.deepEqual(validateEditor({ ...adminDraft, role: "MANAGER", repParticipation: false }), {});
});

test("validation summary has visible, linked field messages and an alert role", () => {
  const html = renderToStaticMarkup(createElement(ValidationSummary, {
    className: "summary", errors: { "repProfile.displayName": "Rep display name is required." },
    fields: EDITOR_FIELDS, title: "Check the fields below",
  }));
  assert.match(html, /role="alert"/);
  assert.match(html, /href="#setup-rep-name"/);
  assert.match(html, /Rep display name is required/);
  assert.equal(renderToStaticMarkup(createElement(ValidationSummary, { className: "summary", errors: {}, fields: EDITOR_FIELDS, title: "Check" })), "");
});

test("keyboard focus moves to the first invalid field and scrolls it into view", () => {
  const actions: string[] = [];
  const id = firstInvalidId({ "repProfile.hireDate": "Required", displayName: "Required" }, EDITOR_FIELDS);
  assert.equal(id, "setup-name");
  assert.equal(focusField(id, (targetId) => {
    assert.equal(targetId, "setup-name");
    return { focus: () => actions.push("focus"), scrollIntoView: () => actions.push("scroll") };
  }), true);
  assert.deepEqual(actions, ["focus", "scroll"]);
});

test("valid Save makes one request and returns the confirmed user", async () => {
  const draft = { ...adminDraft, repParticipation: true, repDisplayName: "Sample Admin", hireDate: "2026-01-01" };
  assert.deepEqual(validateEditor(draft), {});
  let calls = 0;
  const result = await attemptSave(draft, async (input) => {
    calls += 1;
    assert.equal(input.role, "ADMIN");
    assert.equal(input.repParticipation, true);
    return savedAdmin;
  });
  assert.equal(calls, 1);
  assert.equal(result.kind, "saved");
  if (result.kind === "saved") assert.equal(result.user.state, "ACTIVE");
});

test("failed Save preserves the draft for one retry", async () => {
  const draft = { ...adminDraft, repParticipation: true, repDisplayName: "Sample Admin", hireDate: "2026-01-01" };
  let calls = 0;
  const save = async (input: EditableUser) => {
    assert.equal(input, draft);
    calls += 1;
    if (calls === 1) throw new Error("Temporary failure");
    return savedAdmin;
  };
  const first = await attemptSave(draft, save);
  assert.equal(first.kind, "failed");
  assert.equal(draft.repDisplayName, "Sample Admin");
  const second = await attemptSave(draft, save);
  assert.equal(second.kind, "saved");
  assert.equal(calls, 2);
});

test("participation edits stay unsaved until confirmed or discarded", () => {
  const changed = { ...adminDraft, repParticipation: true };
  assert.equal(equalDraft(adminDraft, changed), false);
  assert.equal(changedFieldCount(adminDraft, changed), 1);
  assert.equal(equalDraft(adminDraft, { ...adminDraft }), true);
});

test("mobile layout stacks form fields, role choices and Save controls", () => {
  const css = readFileSync(new URL("../src/agency-setup/agency-setup.module.css", import.meta.url), "utf8");
  const mobile = css.split("@media (max-width: 640px)")[1]?.split("@media (prefers-reduced-motion")[0] ?? "";
  assert.match(mobile, /\.formGridTwo,[\s\S]*?\.roleGrid,[\s\S]*?grid-template-columns:\s*1fr/);
  assert.match(mobile, /\.saveBar\s*\{[^}]*flex-direction:\s*column/);
  assert.match(mobile, /\.saveBarActions > button\s*\{[^}]*flex:\s*1/);
});
