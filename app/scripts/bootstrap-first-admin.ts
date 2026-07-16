#!/usr/bin/env node

import { hostname, userInfo } from "node:os";
import {
  applicationDefault,
  getApps,
  initializeApp,
  type App,
} from "firebase-admin/app";
import { getAuth, type DecodedIdToken } from "firebase-admin/auth";
import { getFirestore, Timestamp, type Firestore } from "firebase-admin/firestore";
import {
  AGENCY_SETUP_COLLECTIONS,
  GLOBAL_BOOTSTRAP_MARKER_ID,
  LOCKED_ROLE_TEMPLATES,
  LOCKED_ROLE_TEMPLATE_VERSION,
  providerBindingDocumentId,
  reservationDocumentId,
} from "../src/server/agency-setup/domain";
import {
  BootstrapValidationError,
  normalizeTokenFromStdin,
  parseBootstrapArguments,
  verifyBootstrapClaims,
  type BootstrapArguments,
  type VerifiedBootstrapPrincipal,
} from "./agency-setup-bootstrap-core";

const FIREBASE_APP_NAME = "zpe-first-admin-bootstrap";
const MAX_STDIN_BYTES = 64 * 1024;
const SETUP_VERSION = 1;

const USAGE = `Usage:
  npm run bootstrap:first-admin -- --agency-id <id> --display-name <name> --email <approved-google-email>

Supply the short-lived Firebase ID token through redirected standard input only.
The command does not accept a token argument or token environment variable.`;

type BootstrapTransactionFailureCode =
  | "BOOTSTRAP_DISABLED"
  | "TARGET_AGENCY_INVALID"
  | "APPROVED_EMAIL_ALREADY_ASSIGNED"
  | "PROVIDER_UID_ALREADY_BOUND";

class BootstrapTransactionError extends Error {
  constructor(readonly code: BootstrapTransactionFailureCode) {
    super(code);
    this.name = "BootstrapTransactionError";
  }
}

function getBootstrapAdminApp(): App {
  const existing = getApps().find((app) => app.name === FIREBASE_APP_NAME);
  return (
    existing ??
    initializeApp({ credential: applicationDefault() }, FIREBASE_APP_NAME)
  );
}

async function readIdTokenFromStdin(): Promise<string> {
  if (process.stdin.isTTY === true) {
    return normalizeTokenFromStdin("", true);
  }

  process.stdin.setEncoding("utf8");
  let input = "";
  for await (const chunk of process.stdin) {
    input += chunk;
    if (Buffer.byteLength(input, "utf8") > MAX_STDIN_BYTES) {
      throw new BootstrapValidationError("TOKEN_INVALID");
    }
  }

  return normalizeTokenFromStdin(input, false);
}

function getOperatorExecutionIdentity(): string {
  const username = userInfo().username.trim() || "UNKNOWN_USER";
  const machine = hostname().trim() || "UNKNOWN_HOST";
  return `${username}@${machine}`;
}

async function verifyCandidatePrincipal(
  app: App,
  idToken: string,
  approvedEmail: string,
): Promise<VerifiedBootstrapPrincipal> {
  let decoded: DecodedIdToken;
  try {
    decoded = await getAuth(app).verifyIdToken(idToken, true);
  } catch {
    throw new BootstrapValidationError("TOKEN_INVALID");
  }

  return verifyBootstrapClaims(decoded, approvedEmail);
}

async function createFirstAdmin(
  firestore: Firestore,
  input: BootstrapArguments,
  principal: VerifiedBootstrapPrincipal,
  operatorExecutionIdentity: string,
): Promise<void> {
  const adminRole = LOCKED_ROLE_TEMPLATES.ADMIN;
  const agencyRef = firestore
    .collection(AGENCY_SETUP_COLLECTIONS.agencies)
    .doc(input.agencyId);
  const userRef = firestore.collection(AGENCY_SETUP_COLLECTIONS.users).doc();
  const assignmentRef = firestore
    .collection(AGENCY_SETUP_COLLECTIONS.roleAssignments)
    .doc(userRef.id);
  const reservationRef = firestore
    .collection(AGENCY_SETUP_COLLECTIONS.emailReservations)
    .doc(reservationDocumentId(input.approvedEmail));
  const bindingRef = firestore
    .collection(AGENCY_SETUP_COLLECTIONS.providerBindings)
    .doc(providerBindingDocumentId(principal.providerUid));
  const markerRef = firestore
    .collection(AGENCY_SETUP_COLLECTIONS.bootstrapMarkers)
    .doc(GLOBAL_BOOTSTRAP_MARKER_ID);
  const auditRef = firestore.collection(AGENCY_SETUP_COLLECTIONS.auditEvents).doc();

  await firestore.runTransaction(async (transaction) => {
    const marker = await transaction.get(markerRef);
    const adminAssignments = await transaction.get(
      firestore
        .collection(AGENCY_SETUP_COLLECTIONS.roleAssignments)
        .where("roleId", "==", adminRole.id)
        .limit(1),
    );
    const legacyAdminUsers = await transaction.get(
      firestore
        .collection(AGENCY_SETUP_COLLECTIONS.users)
        .where("role", "==", adminRole.id)
        .limit(1),
    );
    const agency = await transaction.get(agencyRef);
    const reservation = await transaction.get(reservationRef);
    const binding = await transaction.get(bindingRef);
    const usersWithProviderUid = await transaction.get(
      firestore
        .collection(AGENCY_SETUP_COLLECTIONS.users)
        .where("providerUid", "==", principal.providerUid)
        .limit(1),
    );
    const usersWithApprovedEmail = await transaction.get(
      firestore
        .collection(AGENCY_SETUP_COLLECTIONS.users)
        .where("approvedEmail", "==", input.approvedEmail)
        .limit(1),
    );
    const legacyUsersWithVerifiedEmail = await transaction.get(
      firestore
        .collection(AGENCY_SETUP_COLLECTIONS.users)
        .where("verifiedEmail", "==", input.approvedEmail)
        .limit(1),
    );

    if (marker.exists || !adminAssignments.empty || !legacyAdminUsers.empty) {
      throw new BootstrapTransactionError("BOOTSTRAP_DISABLED");
    }
    if (
      agency.exists &&
      (agency.data()?.agencyId !== input.agencyId ||
        agency.data()?.status !== "ACTIVE")
    ) {
      throw new BootstrapTransactionError("TARGET_AGENCY_INVALID");
    }
    if (
      reservation.exists ||
      !usersWithApprovedEmail.empty ||
      !legacyUsersWithVerifiedEmail.empty
    ) {
      throw new BootstrapTransactionError("APPROVED_EMAIL_ALREADY_ASSIGNED");
    }
    if (binding.exists || !usersWithProviderUid.empty) {
      throw new BootstrapTransactionError("PROVIDER_UID_ALREADY_BOUND");
    }

    const occurredAt = Timestamp.now();
    if (!agency.exists) {
      transaction.create(agencyRef, {
        agencyId: input.agencyId,
        createdAt: occurredAt,
        status: "ACTIVE",
        updatedAt: occurredAt,
      });
    }
    transaction.create(userRef, {
      accessSetting: "READY_FOR_FIRST_SIGN_IN",
      agencyId: input.agencyId,
      approvedEmail: input.approvedEmail,
      createdAt: occurredAt,
      displayName: input.displayName,
      draft: false,
      emailVerified: true,
      operationalStatus: "OPERATIONAL",
      providerUid: principal.providerUid,
      role: adminRole.id,
      setupVersion: SETUP_VERSION,
      status: "ACTIVE",
      updatedAt: occurredAt,
      verifiedEmail: principal.verifiedEmail,
    });
    transaction.create(assignmentRef, {
      agencyId: input.agencyId,
      createdAt: occurredAt,
      roleId: adminRole.id,
      status: "ACTIVE",
      templateVersion: LOCKED_ROLE_TEMPLATE_VERSION,
      updatedAt: occurredAt,
      userId: userRef.id,
    });
    transaction.create(reservationRef, {
      agencyId: input.agencyId,
      canonicalEmail: input.approvedEmail,
      createdAt: occurredAt,
      status: "RESERVED",
      updatedAt: occurredAt,
      userId: userRef.id,
    });
    transaction.create(bindingRef, {
      agencyId: input.agencyId,
      canonicalEmail: input.approvedEmail,
      createdAt: occurredAt,
      providerUid: principal.providerUid,
      userId: userRef.id,
    });
    transaction.create(markerRef, {
      agencyId: input.agencyId,
      createdAt: occurredAt,
      providerUid: principal.providerUid,
      userId: userRef.id,
    });
    transaction.create(auditRef, {
      actorType: "SYSTEM",
      actorUserId: "SYSTEM",
      agencyId: input.agencyId,
      authenticatedPrincipalUid: principal.providerUid,
      bootstrapMarker: { id: GLOBAL_BOOTSTRAP_MARKER_ID, state: "CREATED" },
      eventId: auditRef.id,
      eventType: "INITIAL_ADMIN_BOOTSTRAPPED",
      occurredAt,
      operatorExecutionIdentity,
      outcome: "SUCCESS",
      providerUid: principal.providerUid,
      resulting: {
        accessSetting: "READY_FOR_FIRST_SIGN_IN",
        approvedEmail: input.approvedEmail,
        providerLink: "LINKED",
        role: adminRole.id,
        state: "ACTIVE",
      },
      setupVersion: SETUP_VERSION,
      systemActor: "FIRST_ADMIN_BOOTSTRAP_COMMAND",
      targetUserId: userRef.id,
    });
  });
}

function safeFailureCode(error: unknown): string {
  if (
    error instanceof BootstrapValidationError ||
    error instanceof BootstrapTransactionError
  ) {
    return error.code;
  }
  return "BOOTSTRAP_OPERATION_FAILED";
}

async function main(): Promise<void> {
  if (process.argv.length === 3 && process.argv[2] === "--help") {
    process.stdout.write(`${USAGE}\n`);
    return;
  }

  try {
    const input = parseBootstrapArguments(process.argv.slice(2));
    let idToken = await readIdTokenFromStdin();
    const app = getBootstrapAdminApp();
    const principal = await verifyCandidatePrincipal(app, idToken, input.approvedEmail);
    idToken = "";
    await createFirstAdmin(
      getFirestore(app),
      input,
      principal,
      getOperatorExecutionIdentity(),
    );
    process.stdout.write(
      `Initial ADMIN bootstrap completed for agency ${input.agencyId}.\n`,
    );
  } catch (error) {
    process.stderr.write(
      `Initial ADMIN bootstrap failed (${safeFailureCode(error)}). No access was granted.\n`,
    );
    process.exitCode = 1;
  }
}

void main();
