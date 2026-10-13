"use client";

import { getApp, getApps, initializeApp } from "firebase/app";
import {
  browserPopupRedirectResolver,
  initializeAuth,
  inMemoryPersistence,
  type Auth,
} from "firebase/auth";

const firebaseClientAuthSlot = "__zpeFirebaseClientAuth__";

type FirebaseClientGlobal = typeof globalThis & {
  [firebaseClientAuthSlot]?: Auth;
};

export function getOrInitializeAuthSingleton<T>(
  current: () => T | undefined,
  initialize: () => T,
  store: (value: T) => void,
): T {
  const existing = current();

  if (existing) {
    return existing;
  }

  const value = initialize();
  store(value);
  return value;
}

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
  const clientGlobal = globalThis as FirebaseClientGlobal;

  return getOrInitializeAuthSingleton(
    () => clientGlobal[firebaseClientAuthSlot],
    () =>
      initializeAuth(app, {
        persistence: inMemoryPersistence,
        popupRedirectResolver: browserPopupRedirectResolver,
      }),
    (auth) => {
      clientGlobal[firebaseClientAuthSlot] = auth;
    },
  );
}
