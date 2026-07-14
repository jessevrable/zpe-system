import "server-only";

import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
  type App,
  type ServiceAccount,
} from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

type ServiceAccountEnvironment = {
  client_email?: string;
  private_key?: string;
  project_id?: string;
};

function readServiceAccountEnvironment(): ServiceAccountEnvironment | undefined {
  const encoded = process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_SERVICE_ACCOUNT_JSON;

  if (!encoded) {
    return undefined;
  }

  try {
    return JSON.parse(encoded) as ServiceAccountEnvironment;
  } catch {
    throw new Error("FIREBASE_ADMIN_CONFIG_INVALID");
  }
}

function getFirebaseProjectId(serviceAccount?: ServiceAccountEnvironment): string {
  const activityProjectId =
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_PROJECT_ID?.trim() ||
    serviceAccount?.project_id?.trim();
  const clientProjectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();

  if (activityProjectId && clientProjectId && activityProjectId !== clientProjectId) {
    throw new Error("FIREBASE_PROJECT_MISMATCH");
  }

  const projectId = activityProjectId || clientProjectId;

  if (!projectId) {
    throw new Error("FIREBASE_ADMIN_CONFIG_UNAVAILABLE");
  }

  return projectId;
}

function getFirebaseAdminApp(): App {
  const existing = getApps()[0];

  if (existing) {
    return existing;
  }

  const serviceAccount = readServiceAccountEnvironment();
  const projectId = getFirebaseProjectId(serviceAccount);
  const clientEmail =
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_CLIENT_EMAIL?.trim() ||
    serviceAccount?.client_email?.trim();
  const privateKey = (
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_PRIVATE_KEY ||
    serviceAccount?.private_key ||
    ""
  ).replace(/\\n/g, "\n");
  const credential =
    clientEmail && privateKey
      ? cert({ clientEmail, privateKey, projectId } satisfies ServiceAccount)
      : applicationDefault();

  return initializeApp({ credential, projectId });
}

export function getFirebaseAdminAuth() {
  return getAuth(getFirebaseAdminApp());
}

export function getFirebaseAdminFirestore() {
  const app = getFirebaseAdminApp();
  const databaseId =
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_DATABASE_ID?.trim() || "(default)";

  return databaseId === "(default)"
    ? getFirestore(app)
    : getFirestore(app, databaseId);
}
