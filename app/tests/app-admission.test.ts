import assert from "node:assert/strict";
import test from "node:test";
import { resolveAppAdmission } from "../src/server/auth/app-admission";
import type { OperationalIdentityStore, OperationalUser } from "../src/server/auth/operational-identity";

const identity = { providerUid: "synthetic-uid", verifiedEmail: "Owner@Example.com", emailVerified: true, signInProvider: "google.com" };
const user: OperationalUser = { id: "synthetic-user", providerUid: "synthetic-uid", displayName: "Agency Setup Name", approvedEmail: "owner@example.com", agencyId: "synthetic-agency", role: "ADMIN", status: "ACTIVE", operationalStatus: "OPERATIONAL", accessSetting: "READY_FOR_FIRST_SIGN_IN", draft: false };
function store(users: readonly OperationalUser[]): OperationalIdentityStore {
  return {
    async findUsersByProviderUid(uid) { return users.filter((item) => item.providerUid === uid); },
    async findMappingsByUserId() { throw new Error("Admission must not require a Rep mapping"); },
    async findRepById() { throw new Error("Admission must not require a Rep record"); },
  };
}
async function reason(users: readonly OperationalUser[], facts = identity) {
  const result = await resolveAppAdmission({ identity: facts, store: store(users) });
  return result.ok ? "ADMITTED" : result.reason;
}
test("listed active Admin admitted without a Rep, using stored name and canonical approved email", async () => {
  const result = await resolveAppAdmission({ identity, store: store([user]) });
  assert.equal(result.ok, true);
  if (result.ok) { assert.equal(result.email, "owner@example.com"); assert.equal(result.user.displayName, "Agency Setup Name"); assert.equal(result.user.role, "ADMIN"); }
});
test("unknown signed-in Google identity is not enrolled", async () => { assert.equal(await reason([]), "UNKNOWN_PROVIDER_UID"); });
test("listed email cannot authorize a different UID", async () => { assert.equal(await reason([{ ...user, providerUid: "different-uid" }]), "UNKNOWN_PROVIDER_UID"); });
test("matching UID does not grandfather a mismatched email", async () => { assert.equal(await reason([{ ...user, approvedEmail: "other@example.com" }]), "APPROVED_EMAIL_MISMATCH"); });
test("same email domain grants no authority", async () => { assert.equal(await reason([], { ...identity, verifiedEmail: "anyone@example.com" }), "UNKNOWN_PROVIDER_UID"); });
test("legacy UID with missing approved email is denied without a migration", async () => { assert.equal(await reason([{ ...user, approvedEmail: undefined }]), "ACCOUNT_NOT_ALLOWED"); });
test("disabled and TEST users denied", async () => { assert.equal(await reason([{ ...user, status: "INACTIVE" }]), "INACTIVE_USER"); assert.equal(await reason([{ ...user, operationalStatus: "TEST" }]), "TEST_USER"); });
test("inactive, draft and issue access denied", async () => { for (const change of [{ accessSetting: "INACTIVE" as const }, { draft: true }, { setupIssue: "conflict" }]) assert.equal(await reason([{ ...user, ...change }]), "USER_SETUP_NOT_READY"); });
test("ambiguous records denied", async () => { assert.equal(await reason([user, { ...user, id: "second" }]), "AMBIGUOUS_INTERNAL_USER"); });
test("unverified and non-Google facts denied", async () => { assert.equal(await reason([user], { ...identity, emailVerified: false }), "ACCOUNT_NOT_ALLOWED"); assert.equal(await reason([user], { ...identity, signInProvider: "password" }), "ACCOUNT_NOT_ALLOWED"); });
test("missing or malformed email denied", async () => { for (const email of ["", "not-email", "owner@example.com,other@example.com"]) assert.equal(await reason([user], { ...identity, verifiedEmail: email }), "ACCOUNT_NOT_ALLOWED"); });
test("membership does not change Manager or REP to Admin", async () => { for (const role of ["MANAGER", "REP"] as const) { const result = await resolveAppAdmission({ identity, store: store([{ ...user, role }]) }); assert.equal(result.ok && result.user.role, role); } });
