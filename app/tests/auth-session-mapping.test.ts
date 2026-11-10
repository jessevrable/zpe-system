import assert from "node:assert/strict";
import test from "node:test";
import type { DecodedIdToken } from "firebase-admin/auth";
import {
  createServerSession,
  getSessionFailureHttpStatus,
  getSessionCookieOptions,
  SessionVerificationError,
  verifyServerSessionCookie,
  verifyServerSessionIdentity,
  type FirebaseSessionAuth,
} from "../src/server/auth/session";
import {
  REP_CAPABILITIES,
  resolveOperationalIdentity,
  type OperationalIdentityStore,
  type OperationalRep,
  type OperationalUser,
  type OperationalUserRepMapping,
  type RepCapability,
} from "../src/server/auth/operational-identity";
import {
  createInitialActivityFormValues,
  validateActivityEntryForm,
} from "../src/august-mvp-shell/activity/validation";
import type { AuthSessionState } from "../src/auth/auth-session";
import { resolveAuthenticatedPersonalRepContext } from "../src/auth/personal-rep-context";

const nowSeconds = 2_000_000_000;

function decoded(uid = "firebase-provider-uid"): DecodedIdToken {
  return {
    aud: "project",
    auth_time: nowSeconds,
    exp: nowSeconds + 3600,
    firebase: {
      identities: {},
      sign_in_provider: "google.com",
    },
    iat: nowSeconds,
    iss: "issuer",
    sub: uid,
    uid,
  };
}

function sessionAuth(overrides: Partial<FirebaseSessionAuth> = {}): FirebaseSessionAuth {
  return {
    createSessionCookie: async () => "server-session-cookie",
    verifyIdToken: async () => decoded(),
    verifySessionCookie: async () => decoded(),
    ...overrides,
  } as FirebaseSessionAuth;
}

test("creates a recent Google-authenticated Firebase Admin session cookie", async () => {
  let revocationChecked = false;
  let expiresIn = 0;
  const auth = sessionAuth({
    verifyIdToken: async (_token, checkRevoked) => {
      revocationChecked = checkRevoked === true;
      return decoded();
    },
    createSessionCookie: async (_token, options) => {
      expiresIn = options.expiresIn;
      return "server-session-cookie";
    },
  });

  const result = await createServerSession("firebase-id-token", auth, nowSeconds);

  assert.equal(result.providerUid, "firebase-provider-uid");
  assert.equal(result.authTimeSeconds, nowSeconds);
  assert.equal(result.sessionCookie, "server-session-cookie");
  assert.equal(revocationChecked, true);
  assert.ok(expiresIn > 0);
  assert.deepEqual(getSessionCookieOptions(true), {
    httpOnly: true,
    maxAge: 432000,
    path: "/",
    sameSite: "lax",
    secure: true,
  });
});

test("validates the server session with revocation checking", async () => {
  let revocationChecked = false;
  const auth = sessionAuth({
    verifySessionCookie: async (_cookie, checkRevoked) => {
      revocationChecked = checkRevoked === true;
      return decoded("stable-provider-uid");
    },
  });

  assert.deepEqual(await verifyServerSessionCookie("cookie", auth), {
    providerUid: "stable-provider-uid",
  });
  assert.equal((await verifyServerSessionIdentity("cookie", auth)).authTimeSeconds, nowSeconds);
  assert.equal(revocationChecked, true);
});

test("blocks missing, invalid, expired, and stale sign-in session material", async () => {
  await assert.rejects(
    () => verifyServerSessionCookie(undefined, sessionAuth()),
    (error) =>
      error instanceof SessionVerificationError && error.reason === "MISSING_SESSION",
  );
  await assert.rejects(
    () =>
      verifyServerSessionCookie(
        "invalid",
        sessionAuth({
          verifySessionCookie: async () => {
            throw { code: "auth/session-cookie-expired" };
          },
        }),
      ),
    (error) =>
      error instanceof SessionVerificationError &&
      error.reason === "INVALID_OR_EXPIRED_SESSION",
  );
  await assert.rejects(
    () =>
      createServerSession(
        "old-token",
        sessionAuth({
          verifyIdToken: async () => ({
            ...decoded(),
            auth_time: nowSeconds - 301,
          }),
        }),
        nowSeconds,
      ),
    (error) =>
      error instanceof SessionVerificationError &&
      error.reason === "RECENT_SIGN_IN_REQUIRED",
  );
});

test("maps missing, invalid, expired, and revoked sessions to HTTP 401", async () => {
  assert.equal(getSessionFailureHttpStatus("MISSING_SESSION"), 401);
  assert.equal(getSessionFailureHttpStatus("INVALID_OR_EXPIRED_SESSION"), 401);
  assert.equal(getSessionFailureHttpStatus("RECENT_SIGN_IN_REQUIRED"), 401);
  assert.equal(getSessionFailureHttpStatus("AUTH_PROVIDER_UNAVAILABLE"), 503);

  for (const code of [
    "auth/invalid-session-cookie",
    "auth/session-cookie-expired",
    "auth/session-cookie-revoked",
  ]) {
    await assert.rejects(
      () =>
        verifyServerSessionCookie(
          "untrusted-cookie",
          sessionAuth({
            verifySessionCookie: async () => {
              throw { code };
            },
          }),
        ),
      (error) =>
        error instanceof SessionVerificationError &&
        error.reason === "INVALID_OR_EXPIRED_SESSION" &&
        getSessionFailureHttpStatus(error.reason) === 401,
    );
  }
});

const baseUser: OperationalUser & { providerUid: string } = {
  id: "user-internal",
  providerUid: "firebase-provider-uid",
  displayName: "Current User",
  agencyId: "agency-one",
  status: "ACTIVE",
  operationalStatus: "OPERATIONAL",
  role: "REP",
};
const baseMapping: OperationalUserRepMapping = {
  id: "mapping-primary",
  userId: baseUser.id,
  repId: "rep-one",
  agencyId: baseUser.agencyId,
  status: "ACTIVE",
  active: true,
  primary: true,
};
const baseRep: OperationalRep = {
  id: "rep-one",
  displayName: "Current Rep",
  agencyId: baseUser.agencyId,
  lifecycleStatus: "ACTIVE",
  operationalStatus: "OPERATIONAL",
  hireDate: "2026-01-01",
};

function identityStore({
  mappings = [baseMapping],
  reps = [baseRep],
  users = [baseUser],
}: {
  mappings?: OperationalUserRepMapping[];
  reps?: OperationalRep[];
  users?: OperationalUser[];
} = {}): OperationalIdentityStore {
  return {
    async findUsersByProviderUid(providerUid) {
      return users.filter((user) => user.providerUid === providerUid);
    },
    async findMappingsByUserId(userId) {
      return mappings.filter((mapping) => mapping.userId === userId);
    },
    async findRepById(repId) {
      return reps.find((rep) => rep.id === repId);
    },
  };
}

async function reasonFor(
  store: OperationalIdentityStore,
  requiredCapabilities: readonly RepCapability[] = ["VIEW_OWN_ACTIVITY"],
) {
  const result = await resolveOperationalIdentity({
    providerUid: "firebase-provider-uid",
    requiredCapabilities,
    store,
  });

  return result.ok ? "OK" : result.reason;
}

test("resolves one active operational REP to only their own rep scope", async () => {
  const result = await resolveOperationalIdentity({
    providerUid: "firebase-provider-uid",
    requiredCapabilities: REP_CAPABILITIES,
    store: identityStore(),
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.context.rep.id, "rep-one");
    assert.equal(result.context.scope, "OWN_REP");
    assert.deepEqual(result.context.capabilities, REP_CAPABILITIES);
  }
});

test("fails closed for user identity states", async () => {
  assert.equal(await reasonFor(identityStore({ users: [] })), "UNKNOWN_PROVIDER_UID");
  assert.equal(
    await reasonFor(identityStore({ users: [baseUser, { ...baseUser, id: "user-two" }] })),
    "AMBIGUOUS_INTERNAL_USER",
  );
  assert.equal(
    await reasonFor(identityStore({ users: [{ ...baseUser, status: "INACTIVE" }] })),
    "INACTIVE_USER",
  );
  assert.equal(
    await reasonFor(
      identityStore({ users: [{ ...baseUser, operationalStatus: "TEST" }] }),
    ),
    "TEST_USER",
  );
  assert.equal(
    await reasonFor(identityStore({ users: [{ ...baseUser, role: "MANAGER" }] })),
    "MISSING_REP_ROLE",
  );
});

test("email metadata is optional and never gates provider UID authorization", async () => {
  assert.equal(await reasonFor(identityStore()), "OK");
  assert.equal(
    await reasonFor(
      identityStore({
        users: [
          {
            ...baseUser,
            verifiedEmail: "optional-display-metadata",
            emailVerified: false,
          },
        ],
      }),
    ),
    "OK",
  );
});

test("fails closed for mapping states", async () => {
  assert.equal(
    await reasonFor(identityStore({ mappings: [] })),
    "NO_ACTIVE_PRIMARY_MAPPING",
  );
  assert.equal(
    await reasonFor(
      identityStore({ mappings: [{ ...baseMapping, active: false, status: "INACTIVE" }] }),
    ),
    "INACTIVE_MAPPING",
  );
  assert.equal(
    await reasonFor(
      identityStore({ mappings: [{ ...baseMapping, primary: false }] }),
    ),
    "NO_ACTIVE_PRIMARY_MAPPING",
  );
  assert.equal(
    await reasonFor(
      identityStore({
        mappings: [baseMapping, { ...baseMapping, id: "mapping-two" }],
      }),
    ),
    "MULTIPLE_ACTIVE_PRIMARY_MAPPINGS",
  );
  assert.equal(
    await reasonFor(
      identityStore({ mappings: [{ ...baseMapping, agencyId: "agency-two" }] }),
    ),
    "AGENCY_MISMATCH",
  );
});

test("fails closed for rep and capability states", async () => {
  assert.equal(await reasonFor(identityStore({ reps: [] })), "MISSING_REP");
  assert.equal(await reasonFor(identityStore({ reps: [{ ...baseRep, hireDate: undefined }] })), "MISSING_REP");
  assert.equal(await reasonFor(identityStore({ reps: [{ ...baseRep, hireDate: "2026-99-99" }] })), "MISSING_REP");
  assert.equal(
    await reasonFor(
      identityStore({ reps: [{ ...baseRep, lifecycleStatus: "INACTIVE" }] }),
    ),
    "INACTIVE_REP",
  );
  assert.equal(
    await reasonFor(
      identityStore({ reps: [{ ...baseRep, operationalStatus: "TEST" }] }),
    ),
    "TEST_REP",
  );
  assert.equal(
    await reasonFor(
      identityStore({ reps: [{ ...baseRep, agencyId: "agency-two" }] }),
    ),
    "AGENCY_MISMATCH",
  );
  assert.equal(
    await reasonFor(identityStore(), ["NOT_A_CAPABILITY" as RepCapability]),
    "MISSING_REQUIRED_CAPABILITY",
  );
});

test("mapping changes take effect on the next resolution request", async () => {
  const mappings = [{ ...baseMapping }];
  const repTwo: OperationalRep = { ...baseRep, id: "rep-two", displayName: "Next Rep" };
  const store = identityStore({ mappings, reps: [baseRep, repTwo] });
  const first = await resolveOperationalIdentity({
    providerUid: baseUser.providerUid,
    requiredCapabilities: ["VIEW_OWN_ACTIVITY"],
    store,
  });

  mappings[0] = { ...baseMapping, repId: "rep-two" };

  const second = await resolveOperationalIdentity({
    providerUid: baseUser.providerUid,
    requiredCapabilities: ["VIEW_OWN_ACTIVITY"],
    store,
  });

  assert.equal(first.ok && first.context.rep.id, "rep-one");
  assert.equal(second.ok && second.context.rep.id, "rep-two");
});

function personalRepSession(repId: string, displayName: string): AuthSessionState {
  return {
    kind: "authenticated",
    context: {
      capabilities: REP_CAPABILITIES,
      rep: { id: repId, displayName },
      role: "REP",
      scope: "OWN_REP",
      user: {
        agencyId: "agency-one",
        displayName,
        email: "fixture@example.com",
        id: `user-for-${repId}`,
      },
    },
  };
}

test("personal surfaces resolve two non-Ava REP sessions without a synthetic fallback", () => {
  const jordan = resolveAuthenticatedPersonalRepContext(
    personalRepSession("rep-jordan", "Jordan Reed"),
  );
  const taylor = resolveAuthenticatedPersonalRepContext(
    personalRepSession("rep-taylor", "Taylor Morgan"),
  );

  assert.equal(jordan.kind, "resolved");
  assert.equal(taylor.kind, "resolved");

  if (jordan.kind === "resolved" && taylor.kind === "resolved") {
    assert.equal(jordan.context.rep.id, "rep-jordan");
    assert.equal(jordan.context.rep.displayName, "Jordan Reed");
    assert.equal(taylor.context.rep.id, "rep-taylor");
    assert.equal(taylor.context.rep.displayName, "Taylor Morgan");
    assert.notEqual(jordan.context.rep.id, taylor.context.rep.id);
    assert.equal(JSON.stringify(taylor).includes("Jordan"), false);
    assert.equal(JSON.stringify(taylor).includes("rep-ava"), false);
  }
});

test("personal surfaces fail closed for missing, invalid, and non-REP session context", () => {
  for (const state of [
    { kind: "loading" } as const,
    { kind: "anonymous" } as const,
    {
      failure: { code: "WEB_STORAGE_UNSUPPORTED", stage: "POPUP" },
      kind: "sign-in-failed",
    } as const,
    { kind: "protected" } as const,
    {
      kind: "authenticated",
      context: {
        capabilities: [],
        role: "ADMIN",
        scope: "AGENCY",
        user: {
          agencyId: "agency-one",
          displayName: "Admin User",
          email: "admin-fixture@example.com",
          id: "user-admin",
        },
      },
    } as const,
    personalRepSession("", "Missing Rep"),
    personalRepSession("rep-valid", ""),
  ] satisfies readonly AuthSessionState[]) {
    assert.equal(resolveAuthenticatedPersonalRepContext(state).kind, "protected");
  }
});

test("Activity create and update values retain the current plus prior-two-month window", () => {
  // Use the agency calendar date, not host-local midnight (the prior day in Central on UTC hosts).
  const today = "2026-07-13";
  const current = createInitialActivityFormValues("2026-07-13");
  const priorTwo = createInitialActivityFormValues("2026-05-01");
  const tooOld = createInitialActivityFormValues("2026-04-30");
  const future = createInitialActivityFormValues("2026-08-01");

  assert.equal(validateActivityEntryForm(current, today).valid, true);
  assert.equal(validateActivityEntryForm(priorTwo, today).valid, true);
  assert.equal(validateActivityEntryForm(tooOld, today).valid, false);
  assert.equal(validateActivityEntryForm(future, today).valid, false);
});
