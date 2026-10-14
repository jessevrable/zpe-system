"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
} from "firebase/auth";
import Link from "next/link";
import { AccountMenu } from "./account-menu";
import { getFirebaseClientAuth } from "./firebase-client";
import {
  runGooglePopupSignIn,
  safeSessionDenialReason,
  type AuthSignInFailure,
} from "./google-sign-in";

type AuthenticatedUserContext = {
  id: string;
  displayName: string;
  email: string;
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
  | { kind: "protected"; reason?: string };

type AuthSessionContextValue = {
  busy: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshSession: (options?: { background?: boolean }) => Promise<void>;
  state: AuthSessionState;
};

const AuthSessionContext = createContext<AuthSessionContextValue | undefined>(undefined);

function readProtectedReason(value: unknown): string {
  if (value && typeof value === "object" && "reason" in value && typeof value.reason === "string") return value.reason;
  return "AUTH_PROVIDER_UNAVAILABLE";
}

function isAuthenticatedPayload(
  value: unknown,
): value is { ok: true; context: AuthenticatedOperationalContext } {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as {
    ok?: unknown;
    context?: {
      user?: { id?: unknown; displayName?: unknown; agencyId?: unknown; email?: unknown };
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
    typeof context.user.email === "string" && context.user.email.trim().length > 0 &&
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
  const sessionGeneration = useRef(0);

  const refreshSession = useCallback(async (options?: { background?: boolean }) => {
    const generation = ++sessionGeneration.current;
    // A same-session background check must not discard unsaved workspace state.
    // Protected/changed results below still replace the confirmed context.
    if (!options?.background) setState({ kind: "loading" });
    try {
      const response = await fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin" });
      const payload = (await response.json()) as unknown;
      if (generation !== sessionGeneration.current) return;
      if (isAuthenticatedPayload(payload)) setState({ kind: "authenticated", context: payload.context });
      else if (response.status === 401) setState({ kind: "anonymous" });
      else setState({ kind: "protected", reason: readProtectedReason(payload) });
    } catch { if (generation === sessionGeneration.current) setState({ kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" }); }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const generation = sessionGeneration.current;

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

        if (cancelled || generation !== sessionGeneration.current) {
          return;
        }

        if (isAuthenticatedPayload(payload)) {
          setState({ kind: "authenticated", context: payload.context });
        } else if (response.status === 401) {
          setState({ kind: "anonymous" });
        } else {
          setState({ kind: "protected", reason: readProtectedReason(payload) });
        }
      } catch {
        if (!cancelled && generation === sessionGeneration.current) {
          setState({ kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" });
        }
      }
    }

    void loadSession();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    function checkOnReturn() {
      if (state.kind === "protected" && state.reason === "SIGN_OUT_UNCONFIRMED") return;
      if (!busy && document.visibilityState === "visible") void refreshSession({ background: true });
    }
    window.addEventListener("focus", checkOnReturn);
    document.addEventListener("visibilitychange", checkOnReturn);
    return () => { window.removeEventListener("focus", checkOnReturn); document.removeEventListener("visibilitychange", checkOnReturn); };
  }, [busy, refreshSession, state]);

  const signInWithGoogle = useCallback(async () => {
    const generation = ++sessionGeneration.current;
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
        let reason: string | undefined;

        try {
          const payload = (await response.json()) as unknown;
          authenticated =
            !!payload &&
            typeof payload === "object" &&
            (payload as { authenticated?: unknown }).authenticated === true;
          if (payload && typeof payload === "object") {
            reason = safeSessionDenialReason((payload as { reason?: unknown }).reason);
          }
        } catch {
          // Invalid or absent response bodies cannot establish an authenticated denial.
        }

        return { authenticated, ok: response.ok, status: response.status, ...(reason ? { reason } : {}) };
      },
      getIdToken: (credential) => credential.user.getIdToken(true),
      openPopup: () => {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        return signInWithPopup(auth, provider);
      },
    });

    if (generation !== sessionGeneration.current) return;

    if (result.kind === "success") {
      window.location.reload();
      return;
    }

    setBusy(false);

    if (result.kind === "operational-denied") {
      await firebaseSignOut(auth).catch(() => undefined);
      setState({ kind: "protected", reason: result.reason ?? "ACCOUNT_NOT_ALLOWED" });
      return;
    }

    setState({ failure: result.failure, kind: "sign-in-failed" });
  }, []);

  const signOut = useCallback(async () => {
    ++sessionGeneration.current;
    setBusy(true);

    try {
      const response = await fetch("/api/auth/session", {
        credentials: "same-origin",
        method: "DELETE",
      });
      const result = (await response.json()) as { ok?: unknown; authenticated?: unknown };
      if (!response.ok || result.ok !== true || result.authenticated !== false) throw new Error("SIGN_OUT_UNCONFIRMED");
      try {
        const auth = getFirebaseClientAuth();
        // The server cookie is confirmed cleared even if provider-local cleanup fails.
        if (auth) await firebaseSignOut(auth);
      } catch {
        // Provider initialization/cleanup cannot undo confirmed server sign-out.
      }
      setState({ kind: "anonymous" });
      window.location.replace("/login");
    } catch {
      setBusy(false);
      setState({ kind: "protected", reason: "SIGN_OUT_UNCONFIRMED" });
    }
  }, []);

  const value = useMemo(
    () => ({ busy, signInWithGoogle, signOut, refreshSession, state }),
    [busy, signInWithGoogle, signOut, refreshSession, state],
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

  if (state.kind !== "authenticated") return null;
  return <AccountMenu name={state.context.user.displayName} email={state.context.user.email} busy={busy} onSignOut={requestSignOut} />;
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
