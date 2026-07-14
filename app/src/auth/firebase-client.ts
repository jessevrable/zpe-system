"use client";

import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

function getFirebaseClientConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

  if (!apiKey || !authDomain || !projectId || !appId) {
    return undefined;
  }

  return { apiKey, appId, authDomain, projectId };
}

export function getFirebaseClientAuth() {
  const config = getFirebaseClientConfig();

  if (!config) {
    return undefined;
  }

  const app = getApps().length > 0 ? getApp() : initializeApp(config);

  return getAuth(app);
}
