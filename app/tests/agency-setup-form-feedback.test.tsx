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
  createLatestRequestGate,
  equalDraft,
  equalNewUser,
  firstInvalidId,
  focusField,
  isAccessOnlyDeactivation,
  isSaveShortcut,
  mergeConfirmedDraft,
  reconcileDeletedSelection,
  retainSelectedUser,
  requiresEditorGuard,
  requiresLeaveGuard,
  validateEditor,
  validateNewUser,
} from "../src/agency-setup/form-feedback";
import { AgencySetupApiError, createAgencyUser, deleteAgencyUser, loadDeletionPreview, saveAgencyUser } from "../src/agency-setup/api-client";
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
  const empty = { displayName: "", approvedGoogleEmail: "", role: "" as const,
    accessSetting: "READY_FOR_FIRST_SIGN_IN" as const, repParticipation: false,
    repDisplayName: "", hireDate: "" };
  const errors = validateNewUser(empty);
  assert.deepEqual(Object.keys(errors), ["displayName", "approvedGoogleEmail", "role"]);
  assert.equal(firstInvalidId(errors, ADD_FIELDS), "add-name");
  assert.equal(validateNewUser({ ...empty, displayName: "Alex", approvedGoogleEmail: "bad-email", role: "ADMIN" }).approvedGoogleEmail, "Enter a valid Google email address.");
  assert.equal(equalNewUser(empty, { ...empty, displayName: "Alex" }), false);
});

test("complete create requires Rep fields for REP and participating Admin even when inactive", () => {
  const base = { displayName: "Alex", approvedGoogleEmail: "alex@example.com",
    accessSetting: "INACTIVE" as const, repParticipation: false, repDisplayName: "", hireDate: "" };
  assert.deepEqual(validateNewUser({ ...base, role: "MANAGER" }), {});
  assert.deepEqual(validateNewUser({ ...base, role: "ADMIN" }), {});
  const repErrors = validateNewUser({ ...base, role: "REP" });
  assert.ok(repErrors["repProfile.displayName"]);
  assert.ok(repErrors["repProfile.hireDate"]);
  assert.equal(firstInvalidId(repErrors, ADD_FIELDS), "add-rep-name");
  assert.deepEqual(validateNewUser({ ...base, role: "ADMIN", repParticipation: true,
    repDisplayName: "Alex", hireDate: "2026-10-01" }), {});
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

test("Save keyboard shortcut accepts Ctrl or Command and ignores modified keys", () => {
  const key = { key: "s", ctrlKey: true, metaKey: false, altKey: false, shiftKey: false };
  assert.equal(isSaveShortcut(key), true);
  assert.equal(isSaveShortcut({ ...key, ctrlKey: false, metaKey: true }), true);
  assert.equal(isSaveShortcut({ ...key, altKey: true }), false);
  assert.equal(isSaveShortcut({ ...key, shiftKey: true }), false);
  assert.equal(isSaveShortcut({ ...key, key: "x" }), false);
});

test("a selected user remains in a filtered list exactly once", () => {
  const selected = { id: "selected" };
  const other = { id: "other" };
  assert.deepEqual(retainSelectedUser([other], selected), [selected, other]);
  assert.deepEqual(retainSelectedUser([selected, other], selected), [selected, other]);
  assert.deepEqual(retainSelectedUser([], null), []);
});

test("late deletion preview responses cannot replace a newer target or a closed panel", async () => {
  const gate = createLatestRequestGate();
  const displayed: string[] = [];
  const first = gate.begin();
  const second = gate.begin();
  await Promise.resolve();
  if (gate.accepts(second)) displayed.push("user-B");
  if (gate.accepts(first)) displayed.push("user-A");
  assert.deepEqual(displayed, ["user-B"]);
  gate.invalidate();
  assert.equal(gate.accepts(second), false);
});

test("deletion retry retains a different selected user's unsaved draft", () => {
  const selected = { id: "user-B" };
  const draft = { id: "user-B", displayName: "Unsaved name" };
  const result = reconcileDeletedSelection([{ id: "user-A" }, selected], "user-A", "user-B", draft);
  assert.deepEqual(result.remaining, [selected]);
  assert.equal(result.nextUser, selected);
  assert.equal(result.retainDraft, true);
  assert.equal(reconcileDeletedSelection([{ id: "user-A" }, selected], "user-A", "user-A", { id: "user-A" }).retainDraft, false);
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

test("an unconfirmed Save keeps its affordance and leave guard after fields return to baseline", () => {
  const submitted = { ...adminDraft, displayName: "New name" };
  assert.equal(requiresEditorGuard(submitted, adminDraft, false, false), true);
  const reverted = { ...adminDraft };
  assert.equal(equalDraft(reverted, adminDraft), true);
  const editorNeedsGuard = requiresEditorGuard(reverted, adminDraft, true, false);
  assert.equal(editorNeedsGuard, true); // The same predicate controls the Save bar and navigation prompt.
  assert.equal(requiresLeaveGuard({ editorNeedsGuard, saving: false, addDirty: false, adding: false,
    addUncertain: false, deleteUncertain: false, deleting: false }), true);
  assert.equal(requiresEditorGuard(reverted, adminDraft, false, false, true), true);
  assert.equal(requiresEditorGuard(reverted, adminDraft, false, false), false);
});

test("pending Add and Delete outcomes continue to guard leaving with no dirty editor", () => {
  const clear = { editorNeedsGuard: false, saving: false, addDirty: false, adding: false,
    addUncertain: false, deleteUncertain: false, deleting: false };
  assert.equal(requiresLeaveGuard(clear), false);
  assert.equal(requiresLeaveGuard({ ...clear, addDirty: true }), true);
  assert.equal(requiresLeaveGuard({ ...clear, addUncertain: true }), true);
  assert.equal(requiresLeaveGuard({ ...clear, deleteUncertain: true }), true);
});

test("access-only deactivation bypasses damaged Rep fields but mixed edits still fail", () => {
  const damaged = { ...adminDraft, role: "REP" as const, repDisplayName: "", hireDate: "" };
  const deactivated = { ...damaged, accessSetting: "INACTIVE" as const };
  assert.equal(isAccessOnlyDeactivation(deactivated, damaged), true);
  assert.deepEqual(validateEditor(deactivated, damaged), {});
  assert.ok(validateEditor({ ...deactivated, displayName: "Changed" }, damaged)["repProfile.displayName"]);
});

test("confirmed save keeps edits typed during the request and updates the baseline version", () => {
  const submitted = { ...adminDraft, displayName: "Submitted" };
  const current = { ...submitted, approvedGoogleEmail: "new@example.com" };
  const confirmed = { ...savedAdmin, setupVersion: 3, displayName: "Submitted",
    approvedGoogleEmail: adminDraft.approvedGoogleEmail, repParticipation: false, repProfile: null };
  const merged = mergeConfirmedDraft(submitted, current, confirmed);
  assert.equal(merged.setupVersion, 3);
  assert.equal(merged.displayName, "Submitted");
  assert.equal(merged.approvedGoogleEmail, "new@example.com");
  assert.equal(equalDraft(merged, { ...merged, approvedGoogleEmail: confirmed.approvedGoogleEmail }), false);
});

test("create POST sends complete conditional profile and stable request ID", async () => {
  const original = globalThis.fetch;
  const requests: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    requests.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
    return new Response(JSON.stringify({ user: savedAdmin }), {
      status: 200, headers: { "content-type": "application/json" },
    });
  };
  try {
    const input = { displayName: "Sample Admin", approvedGoogleEmail: "admin@example.com",
      role: "ADMIN" as const, accessSetting: "READY_FOR_FIRST_SIGN_IN" as const,
      repParticipation: true, repDisplayName: "Sample Rep", hireDate: "2026-01-01",
      requestId: "attempt-123" };
    await createAgencyUser(input);
    await createAgencyUser(input);
    assert.equal(requests.length, 2);
    assert.deepEqual(requests[0], requests[1]);
    assert.deepEqual(requests[0]?.repProfile, { displayName: "Sample Rep", hireDate: "2026-01-01" });
    assert.equal(requests[0]?.requestId, "attempt-123");
    assert.equal(requests[0]?.repParticipation, true);
    await createAgencyUser({ ...input, role: "REP", repParticipation: false });
    assert.equal("repParticipation" in requests[2], false);
  } finally {
    globalThis.fetch = original;
  }
});

test("access-only deactivation PATCH omits damaged Rep profile", async () => {
  const original = globalThis.fetch;
  const requests: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    requests.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
    return new Response(JSON.stringify({ user: savedAdmin }), {
      status: 200, headers: { "content-type": "application/json" },
    });
  };
  try {
    const damaged = { ...adminDraft, role: "REP" as const };
    await saveAgencyUser({ ...damaged, accessSetting: "INACTIVE" }, damaged, "save-attempt-123");
    await saveAgencyUser({ ...damaged, accessSetting: "INACTIVE" }, damaged, "save-attempt-123");
    assert.equal("repProfile" in requests[0], false);
    assert.equal(requests[0]?.requestId, "save-attempt-123");
    assert.deepEqual(requests[0], requests[1]);
  } finally {
    globalThis.fetch = original;
  }
});

test("deletion preview and exact confirmed request use the dedicated endpoint", async () => {
  const original = globalThis.fetch;
  const calls: { url: string; method: string; body?: Record<string, unknown> }[] = [];
  globalThis.fetch = async (input, init) => {
    calls.push({ url: String(input), method: init?.method ?? "GET",
      body: init?.body ? JSON.parse(String(init.body)) as Record<string, unknown> : undefined });
    return new Response(JSON.stringify(calls.length === 1 ? { ok: true, preview: {
      userId: "user-1", displayName: "Sample", setupVersion: 3, eligible: true,
      blockingReasons: [], effects: ["Remove setup"], previewRef: "ref-123",
    } } : { ok: true, deletedUserId: "user-1", replayed: false }),
    { status: 200, headers: { "content-type": "application/json" } });
  };
  try {
    const preview = await loadDeletionPreview("user-1");
    assert.equal(preview.previewRef, "ref-123");
    const request = { userId: preview.userId, setupVersion: preview.setupVersion,
      previewRef: preview.previewRef!, confirmUserId: preview.userId, confirmation: "DELETE" as const };
    assert.deepEqual(await deleteAgencyUser(request), { deletedUserId: "user-1", replayed: false });
    assert.equal(calls[0]?.url, "/api/agency-setup/deletion?userId=user-1");
    assert.equal(calls[1]?.url, "/api/agency-setup/deletion");
    assert.equal(calls[1]?.method, "DELETE");
    assert.deepEqual(calls[1]?.body, request);
  } finally { globalThis.fetch = original; }
});

test("deletion conflict preserves blocker reasons for inline explanation", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ ok: false, reason: "DELETE_BLOCKED",
    blockingReasons: ["OPERATIONAL_HISTORY"] }),
  { status: 409, headers: { "content-type": "application/json" } });
  try {
    await assert.rejects(loadDeletionPreview("user-1"), (error: unknown) =>
      error instanceof AgencySetupApiError && error.reason === "DELETE_BLOCKED" &&
      error.blockingReasons?.[0] === "OPERATIONAL_HISTORY");
  } finally { globalThis.fetch = original; }
});

test("an unconfirmed delete can retry the identical preview request", async () => {
  const original = globalThis.fetch;
  const bodies: string[] = [];
  globalThis.fetch = async (_input, init) => {
    bodies.push(String(init?.body));
    if (bodies.length === 1) throw new TypeError("Response lost");
    return new Response(JSON.stringify({ ok: true, deletedUserId: "user-1", replayed: true }),
      { status: 200, headers: { "content-type": "application/json" } });
  };
  try {
    const request = { userId: "user-1", setupVersion: 3, previewRef: "ref-123",
      confirmUserId: "user-1", confirmation: "DELETE" as const };
    await assert.rejects(deleteAgencyUser(request));
    assert.deepEqual(await deleteAgencyUser(request), { deletedUserId: "user-1", replayed: true });
    assert.deepEqual(bodies, [JSON.stringify(request), JSON.stringify(request)]);
  } finally { globalThis.fetch = original; }
});

test("mobile layout stacks form fields, role choices and Save controls", () => {
  const css = readFileSync(new URL("../src/agency-setup/agency-setup.module.css", import.meta.url), "utf8");
  const mobile = css.split("@media (max-width: 640px)")[1]?.split("@media (prefers-reduced-motion")[0] ?? "";
  assert.match(mobile, /\.formGridTwo,[\s\S]*?\.roleGrid,[\s\S]*?grid-template-columns:\s*1fr/);
  assert.match(mobile, /\.snapshot\s*\{[^}]*grid-template-columns:\s*1fr/);
  assert.match(mobile, /\.saveBar\s*\{[^}]*flex-direction:\s*column/);
  assert.match(mobile, /\.saveBarActions > button\s*\{[^}]*flex:\s*1/);
  assert.match(css, /\.roleCard:has\(input:focus-visible\)\s*\{[^}]*outline:\s*3px/);
});
