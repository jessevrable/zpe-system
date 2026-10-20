#!/usr/bin/env node

import { createRequire } from "node:module";
import { delimiter } from "node:path";
import { fileURLToPath } from "node:url";
import { applicationDefault, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import {
  DeletionCommandError,
  normalizeDeletionToken,
  parseDeletionCommandArguments,
} from "./agency-setup-deletion-command-core";

const APP_NAME = "zpe-agency-setup-maintenance-deletion";
const MAX_STDIN_BYTES = 64 * 1024;

const USAGE = `Usage:
  npm run maintenance:delete-agency-user -- --mode preview --project-id <id> --database-id <id> --agency-id <id> --user-id <id>
  npm run maintenance:delete-agency-user -- --mode execute --project-id <id> --database-id <id> --agency-id <id> --user-id <id> --setup-version <n> --preview-ref <ref> --confirm-project-id <same-project-id> --confirm-database-id <same-database-id> --confirm-agency-id <same-agency-id> --confirm-user-id <same-user-id> --confirmation DELETE

Supply a fresh Firebase ID token through redirected standard input only. The
owner and environment pins are currently unset, so both modes deny by default.`;

async function readIdTokenFromStdin(): Promise<string> {
  if (process.stdin.isTTY === true) return normalizeDeletionToken("", true);
  process.stdin.setEncoding("utf8");
  let input = "";
  for await (const chunk of process.stdin) {
    input += chunk;
    if (Buffer.byteLength(input, "utf8") > MAX_STDIN_BYTES) {
      throw new DeletionCommandError("TOKEN_INVALID");
    }
  }
  return normalizeDeletionToken(input, false);
}

async function main(): Promise<void> {
  let failureCode = (error: unknown): string => error instanceof DeletionCommandError
    ? error.code : "MAINTENANCE_UNAVAILABLE";
  try {
    // Next supplies server-only to server modules. Resolve that marker before
    // loading those modules in this standalone Node command.
    const compiledModules = fileURLToPath(new URL("../node_modules/next/dist/compiled/", import.meta.url));
    process.env.NODE_PATH = process.env.NODE_PATH
      ? `${compiledModules}${delimiter}${process.env.NODE_PATH}` : compiledModules;
    (createRequire(import.meta.url)("node:module") as { Module: { _initPaths(): void } }).Module._initPaths();
    const [{ assertMaintenanceDeletionScope, MaintenanceDeletionError, MaintenanceDeletionService },
      { AgencySetupDeletionError }, { AgencySetupError }] = await Promise.all([
      import("../src/server/agency-setup/maintenance-deletion-service"),
      import("../src/server/agency-setup/deletion-service"),
      import("../src/server/agency-setup/firestore-service"),
    ]);
    failureCode = (error: unknown): string => {
      if (error instanceof DeletionCommandError || error instanceof MaintenanceDeletionError) return error.code;
      if (error instanceof AgencySetupDeletionError) return error.reason;
      if (error instanceof AgencySetupError && error.reason === "FORBIDDEN") return "OWNER_IDENTITY_MISMATCH";
      return "MAINTENANCE_UNAVAILABLE";
    };
    const args = parseDeletionCommandArguments(process.argv.slice(2));
    // Check immutable owner-controlled pins before reading a token or opening ADC.
    assertMaintenanceDeletionScope(args);
    const idToken = await readIdTokenFromStdin();
    const existing = getApps().find((app) => app.name === APP_NAME);
    const app = existing ?? initializeApp({
      credential: applicationDefault(),
      projectId: args.projectId,
    }, APP_NAME);
    if (app.options.projectId !== args.projectId) {
      throw new MaintenanceDeletionError("FIRESTORE_IDENTITY_MISMATCH");
    }
    const firestore = args.databaseId === "(default)"
      ? getFirestore(app) : getFirestore(app, args.databaseId);
    const maintenance = await MaintenanceDeletionService.openProduction({
      auth: getAuth(app), firestore, idToken, scope: args,
    });
    if (args.mode === "preview") {
      const preview = await maintenance.preview();
      process.stdout.write(`${JSON.stringify({
        mode: "preview", projectId: args.projectId, databaseId: args.databaseId,
        agencyId: args.agencyId, ...preview,
      })}\n`);
      if (!preview.eligible) process.exitCode = 2;
      return;
    }
    const result = await maintenance.delete(args);
    process.stdout.write(`${JSON.stringify({
      mode: "execute", projectId: args.projectId, databaseId: args.databaseId,
      agencyId: args.agencyId, ...result,
    })}\n`);
  } catch (error) {
    process.stderr.write(`${failureCode(error)}\n${USAGE}\n`);
    process.exitCode = 1;
  }
}

void main();
