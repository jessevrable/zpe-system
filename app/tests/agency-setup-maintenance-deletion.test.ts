import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { delimiter, resolve } from "node:path";
import test, { before } from "node:test";
import { fileURLToPath } from "node:url";
import type { Auth } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";
import {
  DeletionCommandError,
  normalizeDeletionToken,
  parseDeletionCommandArguments,
} from "../scripts/agency-setup-deletion-command-core";
import type { MaintenanceDeletionPins } from "../src/server/agency-setup/maintenance-deletion-service";

const testRequire = createRequire(import.meta.url);
const compiledModules = resolve(process.cwd(), "node_modules/next/dist/compiled");
process.env.NODE_PATH = process.env.NODE_PATH
  ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
(testRequire("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
let maintenance: typeof import("../src/server/agency-setup/maintenance-deletion-service");
let routes: typeof import("../src/app/api/agency-setup/deletion/route");
before(async () => {
  [maintenance, routes] = await Promise.all([
    import("../src/server/agency-setup/maintenance-deletion-service"),
    import("../src/app/api/agency-setup/deletion/route"),
  ]);
});

const scope = {
  projectId: "demo-zpe", databaseId: "(default)", agencyId: "agency-one", userId: "target-one",
};
const pins: MaintenanceDeletionPins = {
  ownerProviderUid: "pinned-provider", ownerUserId: "pinned-user",
  ownerApprovedEmail: "owner@example.test", agencyId: scope.agencyId,
  projectId: scope.projectId, databaseId: scope.databaseId,
};
const nowSeconds = 1_800_000_000;
const token = {
  uid: pins.ownerProviderUid, auth_time: nowSeconds,
  email: pins.ownerApprovedEmail, email_verified: true,
  firebase: { sign_in_provider: "google.com", identities: { "google.com": ["google-identity"] } },
};
const actor = { agencyId: pins.agencyId, userId: pins.ownerUserId, providerUid: pins.ownerProviderUid };

function code(expected: string) {
  return (error: unknown) => error instanceof maintenance.MaintenanceDeletionError && error.code === expected;
}

test("maintenance command requires exact scope and a prior preview confirmation", () => {
  const base = ["--mode", "preview", "--project-id", scope.projectId,
    "--database-id", scope.databaseId, "--agency-id", scope.agencyId,
    "--user-id", scope.userId];
  assert.deepEqual(parseDeletionCommandArguments(base), { mode: "preview", ...scope });
  assert.throws(() => parseDeletionCommandArguments([...base, "--user-id", "other"]), DeletionCommandError);
  assert.throws(() => parseDeletionCommandArguments([...base, "--unexpected", "value"]), DeletionCommandError);
  assert.throws(() => parseDeletionCommandArguments([...base.slice(0, -1), "other/target"]), DeletionCommandError);
  const execute = [...base]; execute[1] = "execute";
  execute.push("--setup-version", "2", "--preview-ref", "valid_ref",
    "--confirm-project-id", scope.projectId, "--confirm-database-id", scope.databaseId,
    "--confirm-agency-id", scope.agencyId, "--confirm-user-id", scope.userId,
    "--confirmation", "DELETE");
  assert.equal(parseDeletionCommandArguments(execute).mode, "execute");
  const wrongConfirmation = [...execute];
  wrongConfirmation[wrongConfirmation.indexOf("--confirm-user-id") + 1] = "different";
  assert.throws(() => parseDeletionCommandArguments(wrongConfirmation),
    DeletionCommandError);
  for (const key of ["--confirm-project-id", "--confirm-database-id", "--confirm-agency-id"]) {
    const wrongScope = [...execute];
    wrongScope[wrongScope.indexOf(key) + 1] = "different";
    assert.throws(() => parseDeletionCommandArguments(wrongScope), DeletionCommandError);
  }
  assert.throws(() => parseDeletionCommandArguments([...execute.slice(0, -1), "delete"]), DeletionCommandError);
  assert.throws(() => normalizeDeletionToken("value", true), DeletionCommandError);
  assert.throws(() => normalizeDeletionToken("two words", false), DeletionCommandError);
});

test("owner and environment pins default closed and cannot be supplied by command scope", () => {
  assert.throws(() => maintenance.assertMaintenanceDeletionScope(scope), code("MAINTENANCE_NOT_CONFIGURED"));
  assert.doesNotThrow(() => maintenance.assertMaintenanceDeletionScope(scope, pins));
  assert.throws(() => maintenance.assertMaintenanceDeletionScope({ ...scope, agencyId: "other-agency" }, pins),
    code("SCOPE_MISMATCH"));
  assert.throws(() => maintenance.assertMaintenanceDeletionScope(scope, { ...pins, ownerProviderUid: "" }),
    code("MAINTENANCE_NOT_CONFIGURED"));
});

test("verified owner claims and current actor must match all configured pins", () => {
  assert.deepEqual(maintenance.assertMaintenanceDeletionPrincipal(token, actor,
    pins.ownerApprovedEmail, pins, nowSeconds),
    { ...actor, authTimeSeconds: nowSeconds });
  assert.throws(() => maintenance.assertMaintenanceDeletionPrincipal(token, actor, pins.ownerApprovedEmail),
    code("MAINTENANCE_NOT_CONFIGURED"));
  assert.throws(() => maintenance.assertMaintenanceDeletionPrincipal({ ...token, uid: "other" }, actor,
    pins.ownerApprovedEmail, pins, nowSeconds),
    code("OWNER_IDENTITY_MISMATCH"));
  assert.throws(() => maintenance.assertMaintenanceDeletionPrincipal(token, { ...actor, userId: "other" },
    pins.ownerApprovedEmail, pins, nowSeconds),
    code("OWNER_IDENTITY_MISMATCH"));
  assert.throws(() => maintenance.assertMaintenanceDeletionPrincipal({ ...token, email_verified: false }, actor,
    pins.ownerApprovedEmail, pins, nowSeconds),
    code("OWNER_IDENTITY_MISMATCH"));
  assert.throws(() => maintenance.assertMaintenanceDeletionPrincipal(token, actor,
    "different@example.test", pins, nowSeconds), code("OWNER_IDENTITY_MISMATCH"));
  assert.throws(() => maintenance.assertMaintenanceDeletionPrincipal({ ...token, auth_time: nowSeconds - 301 },
    actor, pins.ownerApprovedEmail, pins, nowSeconds),
    code("TOKEN_NOT_RECENT"));
  assert.throws(() => maintenance.assertMaintenanceDeletionPrincipal({ ...token, firebase: {
    ...token.firebase, sign_in_provider: "password",
  } }, actor, pins.ownerApprovedEmail, pins, nowSeconds), code("GOOGLE_PROVIDER_REQUIRED"));
});

test("actual Firestore client identity must equal exact command scope", () => {
  const store = { databaseId: scope.databaseId, toJSON: () => ({ projectId: scope.projectId }) } as unknown as Firestore;
  assert.doesNotThrow(() => maintenance.assertMaintenanceFirestoreIdentity(store, scope));
  assert.throws(() => maintenance.assertMaintenanceFirestoreIdentity(store, { ...scope, projectId: "other-project" }),
    code("FIRESTORE_IDENTITY_MISMATCH"));
  assert.throws(() => maintenance.assertMaintenanceFirestoreIdentity({ ...store, databaseId: "other-database" } as unknown as Firestore, scope),
    code("FIRESTORE_IDENTITY_MISMATCH"));
});

test("production maintenance entrypoint denies before Firebase or token verification", async () => {
  let verified = false;
  const auth = { verifyIdToken: async () => { verified = true; throw new Error("should not run"); } } as unknown as Pick<Auth, "verifyIdToken">;
  const firestore = { databaseId: scope.databaseId, toJSON: () => ({ projectId: scope.projectId }) } as unknown as Firestore;
  await assert.rejects(maintenance.MaintenanceDeletionService.openProduction({
    auth, firestore, idToken: "token", scope,
  }), code("MAINTENANCE_NOT_CONFIGURED"));
  assert.equal(verified, false);
});

test("standalone maintenance command loads and denies before credentials or token input", () => {
  const childEnv = { ...process.env };
  delete childEnv.NODE_PATH;
  const command = fileURLToPath(new URL("../scripts/delete-agency-setup-user.ts", import.meta.url));
  const result = spawnSync(process.execPath, ["--conditions=react-server", "--import", "tsx", command,
    "--mode", "preview", "--project-id", scope.projectId, "--database-id", scope.databaseId,
    "--agency-id", scope.agencyId, "--user-id", scope.userId], {
    cwd: process.cwd(), env: childEnv, encoding: "utf8", input: "", timeout: 15_000,
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /^MAINTENANCE_NOT_CONFIGURED\r?\n/);
  assert.doesNotMatch(result.stderr, /Cannot find module|credential/i);
});

test("synthetic facade verifies revoked token, current actor/email, and exact delegated target", async () => {
  const previousNodeEnv = process.env.NODE_ENV;
  Reflect.set(process.env, "NODE_ENV", "test");
  try {
    const calls: string[] = [];
    const freshToken = { ...token, auth_time: Math.floor(Date.now() / 1000) };
    const firestore = { databaseId: scope.databaseId, toJSON: () => ({ projectId: scope.projectId }) } as unknown as Firestore;
    const auth = { verifyIdToken: async (value: string, checkRevoked: boolean) => {
      calls.push(`verify:${value}:${checkRevoked}`);
      return freshToken;
    } } as unknown as Pick<Auth, "verifyIdToken">;
    const dependencies = {
      auth, firestore, idToken: "synthetic-token", scope, pins,
      resolveActor: async (providerUid: string) => {
        calls.push(`actor:${providerUid}`);
        return actor;
      },
      readApprovedEmail: async (userId: string) => {
        calls.push(`email:${userId}`);
        return pins.ownerApprovedEmail;
      },
      core: {
        preview: async (_actor: unknown, userId: string, sealedWith: string) => {
          calls.push(`preview:${userId}:${sealedWith}`);
          return { userId, displayName: "Synthetic", setupVersion: 2, eligible: true,
            blockingReasons: [], effects: [], previewRef: "valid_ref" };
        },
        delete: async (_actor: unknown, input: { userId: string }, sealedWith: string) => {
          calls.push(`delete:${input.userId}:${sealedWith}`);
          return { deletedUserId: input.userId, replayed: false };
        },
      },
    };
    const facade = await maintenance.MaintenanceDeletionService.openSyntheticForTests(dependencies);
    assert.deepEqual(await facade.preview(), {
      userId: scope.userId, displayName: "Synthetic", setupVersion: 2, eligible: true,
      blockingReasons: [], effects: [], previewRef: "valid_ref",
    });
    const execute = {
      mode: "execute" as const, ...scope, setupVersion: 2, previewRef: "valid_ref",
      confirmProjectId: scope.projectId, confirmDatabaseId: scope.databaseId,
      confirmAgencyId: scope.agencyId, confirmUserId: scope.userId,
      confirmation: "DELETE" as const,
    };
    assert.deepEqual(await facade.delete(execute), { deletedUserId: scope.userId, replayed: false });
    assert.deepEqual(calls, [
      "verify:synthetic-token:true", `actor:${pins.ownerProviderUid}`, `email:${pins.ownerUserId}`,
      `preview:${scope.userId}:synthetic-token`, `delete:${scope.userId}:synthetic-token`,
    ]);
    assert.throws(() => facade.delete({ ...execute, confirmProjectId: "other-project" }),
      code("SCOPE_MISMATCH"));
    const revokedAuth = { verifyIdToken: async () => { throw new Error("revoked"); } } as unknown as Pick<Auth, "verifyIdToken">;
    await assert.rejects(maintenance.MaintenanceDeletionService.openSyntheticForTests({
      ...dependencies, auth: revokedAuth,
      resolveActor: async () => { throw new Error("actor must not be read"); },
    }), code("TOKEN_INVALID"));
    await assert.rejects(maintenance.MaintenanceDeletionService.openSyntheticForTests({
      ...dependencies, resolveActor: async () => ({ ...actor, userId: "ordinary-admin" }),
    }), code("OWNER_IDENTITY_MISMATCH"));
    await assert.rejects(maintenance.MaintenanceDeletionService.openSyntheticForTests({
      ...dependencies, readApprovedEmail: async () => "changed@example.test",
    }), code("OWNER_IDENTITY_MISMATCH"));
  } finally {
    if (previousNodeEnv === undefined) Reflect.deleteProperty(process.env, "NODE_ENV");
    else Reflect.set(process.env, "NODE_ENV", previousNodeEnv);
  }
});

test("legacy app deletion endpoint denies GET and DELETE before any request processing", async () => {
  for (const response of [routes.GET(), routes.DELETE()]) {
    assert.equal(response.status, 403);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), { ok: false, reason: "DELETION_COMMAND_ONLY" });
  }
});
