import assert from "node:assert/strict";
import test from "node:test";
import { getOrInitializeAuthSingleton } from "../src/auth/firebase-client";
import {
  runGooglePopupSignIn,
  sanitizeFirebaseAuthFailure,
  type AuthSignInFailureCode,
} from "../src/auth/google-sign-in";

test("initializes browser Auth once and reuses the cached instance across refresh-style calls", () => {
  const host: { auth?: { id: string } } = {};
  let initializationCount = 0;

  function resolveAuth() {
    return getOrInitializeAuthSingleton(
      () => host.auth,
      () => {
        initializationCount += 1;
        return { id: "explicit-browser-auth" };
      },
      (auth) => {
        host.auth = auth;
      },
    );
  }

  const first = resolveAuth();
  const afterRefresh = resolveAuth();

  assert.equal(first, afterRefresh);
  assert.equal(initializationCount, 1);
});

test("invokes the popup directly before yielding the user-tap call stack", async () => {
  let popupInvoked = false;
  let resolvePopup: ((credential: { id: string }) => void) | undefined;
  const popup = new Promise<{ id: string }>((resolve) => {
    resolvePopup = resolve;
  });

  const resultPromise = runGooglePopupSignIn({
    createSession: async () => ({ authenticated: true, ok: true, status: 200 }),
    getIdToken: async () => "test-id-token",
    openPopup: () => {
      popupInvoked = true;
      return popup;
    },
  });

  assert.equal(popupInvoked, true);
  resolvePopup?.({ id: "credential" });
  assert.deepEqual(await resultPromise, { kind: "success" });
});

test("maps only allowlisted Firebase popup codes and sanitizes unknown errors", () => {
  const expected = new Map<string, AuthSignInFailureCode>([
    ["auth/cancelled-popup-request", "POPUP_CANCELLED"],
    ["auth/network-request-failed", "NETWORK_REQUEST_FAILED"],
    ["auth/operation-not-supported-in-this-environment", "WEB_STORAGE_UNSUPPORTED"],
    ["auth/popup-blocked", "POPUP_BLOCKED"],
    ["auth/popup-closed-by-user", "POPUP_CLOSED"],
    ["auth/unauthorized-domain", "UNAUTHORIZED_DOMAIN"],
    ["auth/web-storage-unsupported", "WEB_STORAGE_UNSUPPORTED"],
  ]);

  for (const [code, safeCode] of expected) {
    assert.deepEqual(sanitizeFirebaseAuthFailure({ code }, "POPUP"), {
      code: safeCode,
      stage: "POPUP",
    });
  }

  const sensitiveError = {
    code: "auth/not-allowlisted",
    message: "sensitive provider detail that must not be copied",
  };
  assert.deepEqual(sanitizeFirebaseAuthFailure(sensitiveError, "POPUP"), {
    code: "UNKNOWN",
    stage: "POPUP",
  });
  assert.equal(
    JSON.stringify(sanitizeFirebaseAuthFailure(sensitiveError, "POPUP")).includes(
      "sensitive provider detail",
    ),
    false,
  );
  assert.deepEqual(
    sanitizeFirebaseAuthFailure(
      Object.defineProperty({}, "code", {
        get() {
          throw new Error("untrusted getter");
        },
      }),
      "POPUP",
    ),
    { code: "UNKNOWN", stage: "POPUP" },
  );
});

test("does not request a token or post a server session after popup failure", async () => {
  let tokenRequests = 0;
  let sessionPosts = 0;

  const result = await runGooglePopupSignIn({
    createSession: async () => {
      sessionPosts += 1;
      return { authenticated: true, ok: true, status: 200 };
    },
    getIdToken: async () => {
      tokenRequests += 1;
      return "must-not-be-created";
    },
    openPopup: async () => {
      throw { code: "auth/web-storage-unsupported" };
    },
  });

  assert.deepEqual(result, {
    failure: { code: "WEB_STORAGE_UNSUPPORTED", stage: "POPUP" },
    kind: "client-failure",
  });
  assert.equal(tokenRequests, 0);
  assert.equal(sessionPosts, 0);
});

test("exchanges only the successful popup credential token with the server session route", async () => {
  const calls: string[] = [];

  const result = await runGooglePopupSignIn({
    createSession: async (idToken) => {
      calls.push(`session:${idToken}`);
      return { authenticated: true, ok: true, status: 200 };
    },
    getIdToken: async (credential: { userId: string }) => {
      calls.push(`token:${credential.userId}`);
      return "fresh-test-token";
    },
    openPopup: async () => {
      calls.push("popup");
      return { userId: "user-one" };
    },
  });

  assert.deepEqual(result, { kind: "success" });
  assert.deepEqual(calls, ["popup", "token:user-one", "session:fresh-test-token"]);
});

test("keeps operational denial separate from sanitized client failures", async () => {
  const denied = await runGooglePopupSignIn({
    createSession: async () => ({ authenticated: true, ok: false, status: 403 }),
    getIdToken: async () => "test-token",
    openPopup: async () => ({ id: "credential" }),
  });
  const rejected = await runGooglePopupSignIn({
    createSession: async () => ({ authenticated: false, ok: false, status: 401 }),
    getIdToken: async () => "test-token",
    openPopup: async () => ({ id: "credential" }),
  });
  const unavailable = await runGooglePopupSignIn({
    createSession: async () => {
      throw new Error("network response with private detail");
    },
    getIdToken: async () => "test-token",
    openPopup: async () => ({ id: "credential" }),
  });

  assert.deepEqual(denied, { kind: "operational-denied" });
  assert.deepEqual(rejected, {
    failure: { code: "SESSION_REJECTED", stage: "SESSION" },
    kind: "client-failure",
  });
  assert.deepEqual(unavailable, {
    failure: { code: "SESSION_UNAVAILABLE", stage: "SESSION" },
    kind: "client-failure",
  });
});

test("treats an unauthenticated 403 as a rejected session, not operational denial", async () => {
  const result = await runGooglePopupSignIn({
    createSession: async () => ({ authenticated: false, ok: false, status: 403 }),
    getIdToken: async () => "test-token",
    openPopup: async () => ({ id: "credential" }),
  });

  assert.deepEqual(result, {
    failure: { code: "SESSION_REJECTED", stage: "SESSION" },
    kind: "client-failure",
  });
});

test("verified first-sign-in conflict is an operational denial, while unverifiable conflict remains failure", async () => {
  for (const authenticated of [true, false]) {
    const result = await runGooglePopupSignIn({
      createSession: async () => ({ authenticated, ok: false, status: 409, reason: "FIRST_SIGN_IN_NOT_ALLOWED" }),
      getIdToken: async () => "synthetic-token", openPopup: async () => ({}),
    });
    assert.equal(result.kind, authenticated ? "operational-denied" : "client-failure");
    if (result.kind === "operational-denied") assert.equal(result.reason, "FIRST_SIGN_IN_NOT_ALLOWED");
  }
});

test("untrusted denial details cannot enter a Login reason", async () => {
  const result = await runGooglePopupSignIn({
    createSession: async () => ({ authenticated: true, ok: false, status: 409, reason: "private raw detail" }),
    getIdToken: async () => "synthetic-token", openPopup: async () => ({}),
  });
  assert.deepEqual(result, { kind: "operational-denied", reason: "ACCOUNT_NOT_ALLOWED" });
});
