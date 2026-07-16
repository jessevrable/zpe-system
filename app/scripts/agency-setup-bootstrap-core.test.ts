import assert from "node:assert/strict";
import test from "node:test";
import {
  BOOTSTRAP_MAX_TOKEN_AGE_SECONDS,
  BootstrapValidationError,
  normalizeTokenFromStdin,
  parseBootstrapArguments,
  verifyBootstrapClaims,
  type BootstrapDecodedToken,
  type BootstrapFailureCode,
} from "./agency-setup-bootstrap-core";

const NOW_SECONDS = 2_000_000_000;

function googleToken(
  overrides: Partial<BootstrapDecodedToken> = {},
): BootstrapDecodedToken {
  return {
    auth_time: NOW_SECONDS,
    email: "admin@example.com",
    email_verified: true,
    firebase: {
      identities: { "google.com": ["admin@example.com"] },
      sign_in_provider: "google.com",
    },
    uid: "stable-google-provider-uid",
    ...overrides,
  };
}

function assertFailure(
  actionOrArguments: (() => unknown) | string[],
  expectedCode: BootstrapFailureCode,
): void {
  const action = Array.isArray(actionOrArguments)
    ? () => parseBootstrapArguments(actionOrArguments)
    : actionOrArguments;
  assert.throws(
    action,
    (error) =>
      error instanceof BootstrapValidationError && error.code === expectedCode,
  );
}

test("parses only the three explicit bootstrap arguments and canonicalizes email", () => {
  assert.deepEqual(
    parseBootstrapArguments([
      "--email",
      " Admin@Example.COM ",
      "--agency-id",
      "agency-one",
      "--display-name",
      " First Admin ",
    ]),
    {
      agencyId: "agency-one",
      approvedEmail: "admin@example.com",
      displayName: "First Admin",
    },
  );
});

test("rejects missing, duplicate, unknown, positional, and token arguments", () => {
  assertFailure([], "INVALID_AGENCY_ID");
  assertFailure(
    ["--agency-id", "agency-one", "--display-name", "Admin"],
    "INVALID_APPROVED_EMAIL",
  );
  assertFailure(
    [
      "--agency-id",
      "agency-one",
      "--agency-id",
      "agency-two",
      "--display-name",
      "Admin",
      "--email",
      "admin@example.com",
    ],
    "INVALID_ARGUMENTS",
  );
  assertFailure(
    [
      "--agency-id",
      "agency-one",
      "--display-name",
      "Admin",
      "--token",
      "secret",
      "--email",
      "admin@example.com",
    ],
    "INVALID_ARGUMENTS",
  );
  assertFailure(
    ["agency-one", "Admin", "admin@example.com"],
    "INVALID_ARGUMENTS",
  );
});

test("validates agency, candidate display name, and approved Google email structure", () => {
  assertFailure(
    [
      "--agency-id",
      "../agency",
      "--display-name",
      "Admin",
      "--email",
      "admin@example.com",
    ],
    "INVALID_AGENCY_ID",
  );
  assertFailure(
    [
      "--agency-id",
      "agency-one",
      "--display-name",
      "  ",
      "--email",
      "admin@example.com",
    ],
    "INVALID_DISPLAY_NAME",
  );
  assertFailure(
    [
      "--agency-id",
      "agency-one",
      "--display-name",
      "Admin",
      "--email",
      "not-an-email",
    ],
    "INVALID_APPROVED_EMAIL",
  );
});

test("accepts a token only from redirected standard input", () => {
  assert.equal(normalizeTokenFromStdin("header.payload.signature\n", false), "header.payload.signature");
  assertFailure(
    () => normalizeTokenFromStdin("header.payload.signature", true),
    "TOKEN_STDIN_REQUIRED",
  );
  assertFailure(() => normalizeTokenFromStdin("", false), "TOKEN_MISSING");
  assertFailure(
    () => normalizeTokenFromStdin("token with whitespace", false),
    "TOKEN_MISSING",
  );
});

test("accepts a recent verified Google principal with an exact canonical email", () => {
  assert.deepEqual(
    verifyBootstrapClaims(googleToken(), " Admin@Example.COM ", NOW_SECONDS),
    {
      authTime: NOW_SECONDS,
      providerUid: "stable-google-provider-uid",
      verifiedEmail: "admin@example.com",
    },
  );
  assert.doesNotThrow(() =>
    verifyBootstrapClaims(
      googleToken({ auth_time: NOW_SECONDS - BOOTSTRAP_MAX_TOKEN_AGE_SECONDS }),
      "admin@example.com",
      NOW_SECONDS,
    ),
  );
});

test("rejects stale, future, or UID-less Firebase principals", () => {
  assertFailure(
    () =>
      verifyBootstrapClaims(
        googleToken({
          auth_time: NOW_SECONDS - BOOTSTRAP_MAX_TOKEN_AGE_SECONDS - 1,
        }),
        "admin@example.com",
        NOW_SECONDS,
      ),
    "TOKEN_NOT_RECENT",
  );
  assertFailure(
    () =>
      verifyBootstrapClaims(
        googleToken({ auth_time: NOW_SECONDS + 61 }),
        "admin@example.com",
        NOW_SECONDS,
      ),
    "TOKEN_NOT_RECENT",
  );
  assertFailure(
    () =>
      verifyBootstrapClaims(
        googleToken({ uid: "" }),
        "admin@example.com",
        NOW_SECONDS,
      ),
    "TOKEN_INVALID",
  );
});

test("rejects non-Google, unverified, and mismatched identities", () => {
  assertFailure(
    () =>
      verifyBootstrapClaims(
        googleToken({
          firebase: {
            identities: { password: ["admin@example.com"] },
            sign_in_provider: "password",
          },
        }),
        "admin@example.com",
        NOW_SECONDS,
      ),
    "GOOGLE_PROVIDER_REQUIRED",
  );
  assertFailure(
    () =>
      verifyBootstrapClaims(
        googleToken({
          firebase: {
            identities: {},
            sign_in_provider: "google.com",
          },
        }),
        "admin@example.com",
        NOW_SECONDS,
      ),
    "GOOGLE_PROVIDER_REQUIRED",
  );
  assertFailure(
    () =>
      verifyBootstrapClaims(
        googleToken({ email_verified: false }),
        "admin@example.com",
        NOW_SECONDS,
      ),
    "VERIFIED_EMAIL_REQUIRED",
  );
  assertFailure(
    () =>
      verifyBootstrapClaims(
        googleToken({ email: "different@example.com" }),
        "admin@example.com",
        NOW_SECONDS,
      ),
    "EMAIL_MISMATCH",
  );
});
