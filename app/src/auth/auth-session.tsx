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
  inMemoryPersistence,
  setPersistence,
  signInWithPopup,
  signOut as firebaseSignOut,
} from "firebase/auth";
import Link from "next/link";
import { getFirebaseClientAuth } from "./firebase-client";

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
    const auth = getFirebaseClientAuth();

    if (!auth) {
      setState({ kind: "protected" });
      return;
    }

    setBusy(true);

    try {
      await setPersistence(auth, inMemoryPersistence);
      const credential = await signInWithPopup(auth, new GoogleAuthProvider());
      const idToken = await credential.user.getIdToken(true);
      const response = await fetch("/api/auth/session", {
        body: JSON.stringify({ idToken }),
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("SESSION_CREATION_FAILED");
      }

      window.location.reload();
    } catch {
      setBusy(false);
      setState({ kind: "protected" });
    }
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

  if (state.kind === "anonymous") {
    return (
      <button className="auth-button" disabled={busy} onClick={signInWithGoogle} type="button">
        Sign in with Google
      </button>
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
            : `${surfaceName} access unavailable`}
        </h2>
        <p className="section-heading__summary">
          {state.kind === "anonymous"
            ? `Use your authorized Google account to open your own ${surfaceName} workspace.`
            : `Your session or operational rep context could not be verified. No ${surfaceName} data was returned.`}
        </p>
      </div>
      {state.kind === "anonymous" ? (
        <button className="august-button august-button--primary" disabled={busy} onClick={signInWithGoogle} type="button">
          Sign in with Google
        </button>
      ) : state.kind === "protected" ? (
        <button className="august-button" disabled={busy} onClick={signOut} type="button">
          Clear session
        </button>
      ) : null}
    </section>
  );
}
