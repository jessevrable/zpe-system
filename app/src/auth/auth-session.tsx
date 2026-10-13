"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
} from "firebase/auth";
import Link from "next/link";
import { getFirebaseClientAuth } from "./firebase-client";
import {
  runGooglePopupSignIn,
  type AuthSignInFailure,
} from "./google-sign-in";

type AuthenticatedUserContext = {
  id: string;
  displayName: string;
  agencyId: string;
};

export type AuthenticatedOperationalContext =
  | {
      capabilities: readonly string[];
      user: AuthenticatedUserContext;
      rep: { id: string; displayName: string };
      role: "REP";
      scope: "OWN_REP";
    }
  | {
      capabilities: readonly string[];
      user: AuthenticatedUserContext;
      role: "ADMIN";
      scope: "AGENCY";
    };

export type AuthSessionState =
  | { kind: "loading" }
  | { kind: "anonymous" }
  | { failure: AuthSignInFailure; kind: "sign-in-failed" }
  | { kind: "authenticated"; context: AuthenticatedOperationalContext }
  | { kind: "protected" };

type AuthSessionContextValue = {
  busy: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  state: AuthSessionState;
};

const AuthSessionContext = createContext<AuthSessionContextValue | undefined>(undefined);

function isAuthenticatedPayload(
  value: unknown,
): value is { ok: true; context: AuthenticatedOperationalContext } {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as {
    ok?: unknown;
    context?: {
      user?: { id?: unknown; displayName?: unknown; agencyId?: unknown };
      rep?: { id?: unknown; displayName?: unknown };
      capabilities?: unknown;
      role?: unknown;
      scope?: unknown;
    };
  };
  const context = candidate.context;

  const hasBaseContext =
    candidate.ok === true &&
    typeof context?.user?.id === "string" &&
    typeof context.user.displayName === "string" &&
    typeof context.user.agencyId === "string" &&
    Array.isArray(context.capabilities) &&
    context.capabilities.every((capability) => typeof capability === "string");

  if (!hasBaseContext || !context) {
    return false;
  }

  if (context.role === "ADMIN") {
    return context.scope === "AGENCY";
  }

  return (
    context.role === "REP" &&
    context.scope === "OWN_REP" &&
    typeof context.rep?.id === "string" &&
    typeof context.rep.displayName === "string"
  );
}

export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthSessionState>({ kind: "loading" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // Initialize the browser popup resolver before a user tap. The global slot in
    // firebase-client keeps the same explicit Auth instance across Fast Refresh.
    try {
      getFirebaseClientAuth();
    } catch {
      // A tap retries initialization and surfaces only an allowlisted diagnostic.
    }

    async function loadSession() {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store",
          credentials: "same-origin",
        });
        const payload = (await response.json()) as unknown;

        if (cancelled) {
          return;
        }

        if (isAuthenticatedPayload(payload)) {
          setState({ kind: "authenticated", context: payload.context });
        } else if (response.status === 401) {
          setState({ kind: "anonymous" });
        } else {
          setState({ kind: "protected" });
        }
      } catch {
        if (!cancelled) {
          setState({ kind: "protected" });
        }
      }
    }

    void loadSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    let auth;

    try {
      auth = getFirebaseClientAuth();
    } catch {
      setState({
        failure: { code: "CLIENT_INITIALIZATION_FAILED", stage: "INITIALIZE" },
        kind: "sign-in-failed",
      });
      return;
    }

    if (!auth) {
      setState({
        failure: { code: "CLIENT_CONFIG_UNAVAILABLE", stage: "INITIALIZE" },
        kind: "sign-in-failed",
      });
      return;
    }

    setBusy(true);

    const result = await runGooglePopupSignIn({
      createSession: async (idToken) => {
        const response = await fetch("/api/auth/session", {
          body: JSON.stringify({ idToken }),
          credentials: "same-origin",
          headers: { "content-type": "application/json" },
          method: "POST",
        });

        let authenticated = false;

        try {
          const payload = (await response.json()) as unknown;
          authenticated =
            !!payload &&
            typeof payload === "object" &&
            (payload as { authenticated?: unknown }).authenticated === true;
        } catch {
          // Invalid or absent response bodies cannot establish an authenticated denial.
        }

        return { authenticated, ok: response.ok, status: response.status };
      },
      getIdToken: (credential) => credential.user.getIdToken(true),
      openPopup: () => signInWithPopup(auth, new GoogleAuthProvider()),
    });

    if (result.kind === "success") {
      window.location.reload();
      return;
    }

    setBusy(false);

    if (result.kind === "operational-denied") {
      setState({ kind: "protected" });
      return;
    }

    setState({ failure: result.failure, kind: "sign-in-failed" });
  }, []);

  const signOut = useCallback(async () => {
    setBusy(true);

    try {
      await fetch("/api/auth/session", {
        credentials: "same-origin",
        method: "DELETE",
      });
      const auth = getFirebaseClientAuth();

      if (auth) {
        await firebaseSignOut(auth);
      }
    } finally {
      window.location.reload();
    }
  }, []);

  const value = useMemo(
    () => ({ busy, signInWithGoogle, signOut, state }),
    [busy, signInWithGoogle, signOut, state],
  );

  return <AuthSessionContext.Provider value={value}>{children}</AuthSessionContext.Provider>;
}

export function useAuthSession(): AuthSessionContextValue {
  const context = useContext(AuthSessionContext);

  if (!context) {
    throw new Error("useAuthSession must be used inside AuthSessionProvider.");
  }

  return context;
}

export function AuthControls({
  onSignOutRequest,
}: {
  onSignOutRequest?: (performSignOut: () => Promise<void>) => void;
} = {}) {
  const { busy, signInWithGoogle, signOut, state } = useAuthSession();

  function requestSignOut() {
    if (onSignOutRequest) {
      onSignOutRequest(signOut);
      return;
    }
    void signOut();
  }

  if (state.kind === "loading") {
    return <span className="auth-status">Checking sign-in…</span>;
  }

  if (state.kind === "anonymous" || state.kind === "sign-in-failed") {
    return (
      <div className="auth-controls">
        {state.kind === "sign-in-failed" ? (
          <span className="auth-status">
            Google sign-in did not complete ({state.failure.stage}/{state.failure.code}).
          </span>
        ) : null}
        <button className="auth-button" disabled={busy} onClick={signInWithGoogle} type="button">
          {state.kind === "sign-in-failed" ? "Try Google sign-in again" : "Sign in with Google"}
        </button>
      </div>
    );
  }

  return (
    <div className="auth-controls">
      <span className="auth-status">
        {state.kind === "authenticated"
          ? `${state.context.user.displayName} · ${
              state.context.role === "REP" ? state.context.rep.displayName : "Agency admin"
            }`
          : "Signed in · Access protected"}
      </span>
      <button className="auth-button" disabled={busy} onClick={requestSignOut} type="button">
        Sign out
      </button>
    </div>
  );
}

export function AgencySetupNavigationLink({ active = false }: { active?: boolean }) {
  const { state } = useAuthSession();

  if (state.kind !== "authenticated" || state.context.role !== "ADMIN") {
    return null;
  }

  return (
    <Link
      aria-current={active ? "page" : undefined}
      className="august-nav__link"
      data-nav-item="agencySetup"
      href="/agency-setup"
    >
      Agency Setup
    </Link>
  );
}

export function ProtectedActivityAccess({ children }: { children: ReactNode }) {
  return (
    <ProtectedPersonalAccess surfaceName="Activity">
      {children}
    </ProtectedPersonalAccess>
  );
}

export function ProtectedPersonalAccess({
  children,
  surfaceName,
}: {
  children: ReactNode;
  surfaceName: "Activity" | "Goals" | "Home" | "Rep Stats";
}) {
  const { busy, signInWithGoogle, signOut, state } = useAuthSession();
  const titleId = `${surfaceName.toLowerCase().replaceAll(" ", "-")}-access-title`;

  if (state.kind === "authenticated" && state.context.role === "REP") {
    return children;
  }

  return (
    <section className="august-section auth-protected" aria-labelledby={titleId}>
      <div className="section-heading">
        <p className="section-heading__eyebrow">Protected {surfaceName}</p>
        <h2 id={titleId}>
          {state.kind === "anonymous"
            ? "Sign in to continue"
            : state.kind === "sign-in-failed"
              ? "Google sign-in did not complete"
              : `${surfaceName} access unavailable`}
        </h2>
        <p className="section-heading__summary">
          {state.kind === "anonymous"
            ? `Use your authorized Google account to open your own ${surfaceName} workspace.`
            : state.kind === "sign-in-failed"
              ? `Diagnostic ${state.failure.stage}/${state.failure.code}. No ZPE session was created.`
              : `Your session or operational rep context could not be verified. No ${surfaceName} data was returned.`}
        </p>
      </div>
      {state.kind === "anonymous" || state.kind === "sign-in-failed" ? (
        <button className="august-button august-button--primary" disabled={busy} onClick={signInWithGoogle} type="button">
          {state.kind === "sign-in-failed" ? "Try Google sign-in again" : "Sign in with Google"}
        </button>
      ) : state.kind === "protected" ? (
        <button className="august-button" disabled={busy} onClick={signOut} type="button">
          Clear session
        </button>
      ) : null}
    </section>
  );
}
