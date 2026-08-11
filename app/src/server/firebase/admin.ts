import "server-only";

import {
  applicationDefault,
  getApps,
  initializeApp,
  type App,
} from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const firebaseAdminCredential = applicationDefault();

export function getFirebaseAdminProjectId(): string {
  const activityProjectId =
    process.env.ZPE_ACTIVITY_TRUTH_FIRESTORE_PROJECT_ID?.trim();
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

  return initializeApp({
    credential: firebaseAdminCredential,
    projectId: getFirebaseAdminProjectId(),
  });
}

export async function getFirebaseAdminAccessToken(): Promise<string> {
  const token = await firebaseAdminCredential.getAccessToken();

  if (!token.access_token?.trim()) {
    throw new Error("FIREBASE_ADMIN_CREDENTIAL_UNAVAILABLE");
  }

  return token.access_token;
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
