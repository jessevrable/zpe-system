import assert from "node:assert/strict";
import test, { mock } from "node:test";
import {
  createActivityRequestLifetime, getActivityRepositorySessionKey,
  clearConfirmedActivityDrafts, createActivitySaveGate, getActivityBatchSaveMessage, getActivityDirtyFields, upsertActivityRow,
} from "../src/august-mvp-shell/activity/activity-request-lifetime";
import {
  writeProductionActivityTruthRow, readProductionActivityTruthRows,
} from "../src/august-mvp-shell/activity/production-activity-truth-client";
import { createInitialActivityFormValues } from "../src/august-mvp-shell/activity/validation";
import { getActivityWriteFailureDisplay, getActivityStorageStatusDisplay } from "../src/august-mvp-shell/activity/activity-display";
import type { AuthSessionState } from "../src/auth/auth-session";
import type { ActivityOfficialRow, ActivityEntryFormValues } from "../src/august-mvp-shell/activity/types";

const request = { actionType: "CREATE" as const, formValues: createInitialActivityFormValues("2026-10-13") };

test("zero-only input is not an entered draft, but clearing a saved positive value is", () => {
  const empty = request.formValues;
  assert.deepEqual(getActivityDirtyFields({ ...empty, calls: "0", soldAllstatePremium: "0.00" }, empty), []);
  assert.deepEqual(getActivityDirtyFields({ ...empty, calls: "0.0" }, empty), ["calls"]);
  assert.deepEqual(getActivityDirtyFields({ ...empty, calls: "" }, { ...empty, calls: "12" }), ["calls"]);
  assert.deepEqual(getActivityDirtyFields({ ...empty, calls: "0", householdDetail: "Follow up" }, empty), ["householdDetail"]);
});

test("premium dirty comparison preserves real cents and ignores equivalent formatting", () => {
  const empty = request.formValues;
  assert.deepEqual(getActivityDirtyFields({ ...empty, soldAllstatePremium: "0.4" }, empty), ["soldAllstatePremium"]);
  assert.deepEqual(getActivityDirtyFields({ ...empty, soldAllstatePremium: "1.4" },
    { ...empty, soldAllstatePremium: "1" }), ["soldAllstatePremium"]);
  assert.deepEqual(getActivityDirtyFields({ ...empty, soldAllstatePremium: "1.4000" },
    { ...empty, soldAllstatePremium: "1.4" }), []);
  assert.deepEqual(getActivityDirtyFields({ ...empty, soldAllstatePremium: "1.6" },
    { ...empty, soldAllstatePremium: "1" }), ["soldAllstatePremium"]);
  assert.deepEqual(getActivityDirtyFields({ ...empty, soldAllstatePremium: "1.x" }, empty),
    ["soldAllstatePremium"]);
  const newer = { ...empty, soldAllstatePremium: "1.4" };
  assert.deepEqual(clearConfirmedActivityDrafts({ [empty.date]: newer },
    { [empty.date]: { ...empty, soldAllstatePremium: "1" } }), { [empty.date]: newer });
});

test("pending save is serialized and permits the next save only after completion", () => {
  const gate = createActivitySaveGate();
  assert.equal(gate.tryBegin(), true);
  assert.equal(gate.tryBegin(), false);
  gate.end();
  assert.equal(gate.tryBegin(), true);
});

test("delayed completion clears only the submitted draft and retains newer edits", async () => {
  const submitted = { ...request.formValues, calls: "12" };
  let drafts: Record<string, ActivityEntryFormValues> = {
    "2026-10-13": submitted, "2026-10-12": { ...submitted, date: "2026-10-12" },
  };
  let finish!: () => void;
  const pending = new Promise<void>((resolve) => { finish = resolve; }).then(() => {
    drafts = clearConfirmedActivityDrafts(drafts, { "2026-10-13": submitted });
  });
  drafts = { ...drafts, "2026-10-13": { ...submitted, calls: "18" } };
  finish();
  await pending;
  assert.equal(drafts["2026-10-13"].calls, "18");
  assert.equal(drafts["2026-10-12"].calls, "12");
  const unchanged = clearConfirmedActivityDrafts({ "2026-10-13": submitted }, { "2026-10-13": submitted });
  assert.deepEqual(unchanged, {});
});

test("delayed older write or initial read cannot replace a newer accepted row", () => {
  const original = { id: "row-fixture", date: "2026-10-13", activityOwnerRep: { repId: "rep-jordan" },
    editCount: 0, updatedAt: "2026-10-13T12:00:00Z", values: { calls: 12 } } as unknown as ActivityOfficialRow;
  const newer = { ...original, editCount: 1, updatedAt: "2026-10-13T12:01:00Z", values: { ...original.values, calls: 18 } };
  assert.equal(upsertActivityRow([newer], original)[0].values.calls, 18);
  assert.equal(upsertActivityRow([original], newer)[0].values.calls, 18);
  const oldTimestamp = { ...newer, updatedAt: "2026-10-13T12:00:30Z" };
  assert.equal(upsertActivityRow([newer], oldTimestamp)[0].updatedAt, newer.updatedAt);
});

test("uncertain day followed by rejection asks for in-page reconciliation without losing drafts", () => {
  const message = getActivityBatchSaveMessage(0, 1, 1);
  assert.match(message, /could not be confirmed/);
  assert.match(message, /Retry loading saved entries to reconcile/);
  assert.match(message, /remaining entries are still in this session/);
  assert.equal(message.includes("Not saved"), false);
  assert.match(getActivityBatchSaveMessage(1, 1, 1), /could not be confirmed/);
  assert.equal(getActivityBatchSaveMessage(0, 1, 0), "Not saved.");
});
function repSession(rep: string, user = "user-" + rep): AuthSessionState {
  return { kind: "authenticated", context: {
    role: "REP", scope: "OWN_REP", capabilities: [],
    rep: { id: "rep-" + rep, displayName: rep },
    user: { id: user, agencyId: "agency-fixture", displayName: user, email: "fixture@example.com" },
  } };
}

test("account switch, sign-out and sign-in failure select distinct repository lifetimes", () => {
  const jordan = repSession("jordan");
  const key = getActivityRepositorySessionKey(jordan);
  for (const state of [
    repSession("taylor"), repSession("jordan", "user-other"),
    { kind: "loading" }, { kind: "anonymous" }, { kind: "protected" },
    { kind: "sign-in-failed", failure: { stage: "POPUP", code: "UNKNOWN" } },
  ] satisfies AuthSessionState[]) {
    assert.notEqual(getActivityRepositorySessionKey(state), key);
  }
  assert.equal(getActivityRepositorySessionKey(repSession("jordan")), key);
});

test("an interrupted previous-account read/write cannot populate the new account state", async () => {
  const prior = createActivityRequestLifetime();
  const priorGeneration = prior.capture();
  let release!: (value: string) => void;
  const pending = new Promise<string>((resolve) => { release = resolve; });
  const displayed: string[] = [];
  const completion = pending.then((value) => {
    if (prior.isCurrent(priorGeneration)) displayed.push(value);
  });
  prior.end();
  const next = createActivityRequestLifetime();
  const nextGeneration = next.capture();
  if (next.isCurrent(nextGeneration)) displayed.push("taylor-current");
  release("jordan-stale");
  await completion;
  assert.deepEqual(displayed, ["taylor-current"]);
  assert.equal(prior.isCurrent(prior.capture()), false);
});

test("effect restart rejects old completions even after the same scope is renewed", () => {
  const lifetime = createActivityRequestLifetime();
  const old = lifetime.capture();
  lifetime.end();
  lifetime.renew();
  assert.equal(lifetime.isCurrent(old), false);
  assert.equal(lifetime.isCurrent(lifetime.capture()), true);
});

for (const failure of ["interrupted", "lost-response", "unreadable-response"] as const) {
  test(`${failure} keeps the save outcome uncertain and asks for in-page reconciliation`, async () => {
    const network = mock.method(globalThis, "fetch", async () => {
      if (failure !== "unreadable-response") throw new Error("synthetic private transport detail");
      return new Response("<html>synthetic</html>", { status: 502 });
    });
    try {
      const result = await writeProductionActivityTruthRow(request);
      assert.equal(result.ok, false);
      if (result.ok) throw new Error("Unexpected success");
      assert.equal(result.protectedReason, "WRITE_OUTCOME_UNCONFIRMED");
      assert.equal(result.trace, undefined);
      assert.match(getActivityWriteFailureDisplay(result), /Retry loading saved entries/);
      assert.doesNotMatch(getActivityWriteFailureDisplay(result), /reload/i);
      assert.equal(JSON.stringify(result).includes("private transport"), false);
      const display = getActivityStorageStatusDisplay({
        kind: "protected", reason: result.protectedReason, detail: result.message,
      });
      assert.equal(display.stateLabel, "Save unconfirmed");
      assert.equal(display.detail.includes("Not saved"), false);
      assert.match(display.detail, /Retry loading saved entries/);
    } finally { network.mock.restore(); }
  });
}

test("malformed successful response remains unconfirmed", async () => {
  const network = mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));
  try {
    const result = await writeProductionActivityTruthRow(request);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.protectedReason, "WRITE_OUTCOME_UNCONFIRMED");
  } finally { network.mock.restore(); }
});

test("authenticated rejection remains distinct from an uncertain transport result", async () => {
  const network = mock.method(globalThis, "fetch", async () => Response.json({
    ok: false, protectedReason: "INVALID_SESSION", issues: [], message: "Session expired.",
  }, { status: 401 }));
  try {
    const result = await writeProductionActivityTruthRow(request);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.protectedReason, "INVALID_SESSION");
      assert.equal(getActivityWriteFailureDisplay(result), "Session expired.");
    }
    const calls = network.mock.calls;
    assert.equal(calls.length, 1);
    const init = calls[0].arguments[1] as RequestInit;
    assert.equal(init.credentials, "same-origin");
    const body = JSON.parse(String(init.body));
    assert.deepEqual(Object.keys(body).sort(), ["actionType", "formValues"]);
  } finally { network.mock.restore(); }
});

test("failed reload stays protected rather than accepting zero or synthetic data", async () => {
  const network = mock.method(globalThis, "fetch", async () => { throw new Error("synthetic unavailable"); });
  try {
    assert.deepEqual(await readProductionActivityTruthRows(), {
      ok: false, protectedReason: "READ_FAILURE",
      detail: "Production Activity truth read failed before Firestore returned a protected result.",
    });
  } finally { network.mock.restore(); }
});
