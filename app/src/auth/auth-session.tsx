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
import { removeAllPendingActivity, removeOtherRepPendingActivity,
  removeOtherUserPendingActivity, removeRepPendingActivity,
  removeUserPendingActivity } from "../august-mvp-shell/activity/activity-pending-recovery";
import { AccountMenu } from "./account-menu";
import { performConfirmedSignOut } from "./confirmed-sign-out";
import { clearAdminPending, purgeAdminPendingForActor, purgeAdminPendingOnConfirmedForbidden,
  removeOtherActorAdminPending } from "../august-mvp-shell/activity/admin-activity-recovery";
import { requestActivityDeparture } from "./activity-leave-request";
import { requestPerformanceDeparture } from "./performance-leave-request";
import { getFirebaseClientAuth } from "./firebase-client";
import { readSessionRefreshResult } from "./session-refresh-result";
import { resolveAuthenticatedPersonalRepContext } from "./personal-rep-context";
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
      repParticipation?: boolean;
      personalRep?: {
        capabilities: readonly string[];
        rep: { id: string; displayName: string };
        scope: "OWN_REP";
      };
    }
  | {
      capabilities: readonly string[];
      user: AuthenticatedUserContext;
      role: "MANAGER";
      scope: "PERSONAL";
      repParticipation: true;
      personalRep: {
        capabilities: readonly string[];
        rep: { id: string; displayName: string };
        scope: "OWN_REP";
      };
    };

export type AuthSessionState =
  | { kind: "loading" }
  | { kind: "anonymous" }
  | { failure: AuthSignInFailure; kind: "sign-in-failed" }
  | { kind: "authenticated"; context: AuthenticatedOperationalContext }
  | { kind: "protected"; reason?: string };

type AuthSessionContextValue = {
  busy: boolean;
  verificationUnavailable: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshSession: (options?: { background?: boolean }) => Promise<void>;
  state: AuthSessionState;
};

const AuthSessionContext = createContext<AuthSessionContextValue | undefined>(undefined);

export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthSessionState>({ kind: "loading" });
  const [verificationUnavailable, setVerificationUnavailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const sessionGeneration = useRef(0);
  const stateRef = useRef(state);
  const commitState = useCallback((next: AuthSessionState, confirmedForbidden = false) => {
    const prior = stateRef.current;
    if (confirmedForbidden) {
      try { purgeAdminPendingOnConfirmedForbidden(window.localStorage,
        prior.kind === "authenticated" && prior.context.role === "ADMIN" ? {
          agencyId: prior.context.user.agencyId, userId: prior.context.user.id,
        } : undefined); } catch { /* Selected reads still verify current authority. */ }
    } else if (prior.kind === "authenticated" && prior.context.role === "ADMIN" &&
      next.kind === "protected" && next.reason !== "AUTH_PROVIDER_UNAVAILABLE" &&
      next.reason !== "SIGN_OUT_UNCONFIRMED") {
      try { purgeAdminPendingForActor(window.localStorage, {
        agencyId: prior.context.user.agencyId, userId: prior.context.user.id,
      }); } catch { /* A storage failure cannot authorize restoration; each selected read still verifies access. */ }
    }
    if (next.kind === "authenticated") {
      try {
        removeOtherUserPendingActivity(window.localStorage, next.context.user.agencyId, next.context.user.id);
        const personal = resolveAuthenticatedPersonalRepContext(next);
        if (personal.kind === "resolved") {
          removeOtherRepPendingActivity(window.localStorage, next.context.user.agencyId,
            next.context.user.id, personal.context.rep.id);
        } else {
          removeUserPendingActivity(window.localStorage, next.context.user.agencyId, next.context.user.id);
        }
        if (prior.kind === "authenticated" && prior.context.user.id === next.context.user.id &&
            prior.context.user.agencyId === next.context.user.agencyId) {
          const oldPersonal = resolveAuthenticatedPersonalRepContext(prior);
          if (oldPersonal.kind === "resolved" &&
              (personal.kind !== "resolved" || oldPersonal.context.rep.id !== personal.context.rep.id)) {
            removeRepPendingActivity(window.localStorage, next.context.user.agencyId,
              next.context.user.id, oldPersonal.context.rep.id);
          }
        }
      } catch { /* Device recovery cannot establish or revoke the server session. */ }
      if (next.context.role !== "ADMIN" || !next.context.capabilities.includes("AMEND_ACTIVITY")) {
        try { clearAdminPending(window.localStorage); } catch { /* Scope checks still guard restoration. */ }
      } else {
        try { removeOtherActorAdminPending(window.localStorage, {
          agencyId: next.context.user.agencyId, userId: next.context.user.id,
        }); } catch { /* Scope checks still guard restoration. */ }
      }
    }
    stateRef.current = next;
    setState(next);
  }, []);

  const refreshSession = useCallback(async (options?: { background?: boolean }) => {
    const generation = ++sessionGeneration.current;
    // A same-session background check must not discard unsaved workspace state.
    // Protected/changed results below still replace the confirmed context.
    if (!options?.background) {
      setVerificationUnavailable(false);
      commitState({ kind: "loading" });
    }
    try {
      const response = await fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin" });
      const result = await readSessionRefreshResult(response, Boolean(options?.background && stateRef.current.kind === "authenticated"));
      if (generation !== sessionGeneration.current) return;
      if (response.status === 403) {
        try { removeAllPendingActivity(window.localStorage); } catch { /* best effort */ }
      }
      if (result.kind === "retry") setVerificationUnavailable(true);
      else {
        setVerificationUnavailable(false);
        commitState(result.state, result.confirmedForbidden);
      }
    } catch {
      if (generation !== sessionGeneration.current) return;
      if (options?.background && stateRef.current.kind === "authenticated") setVerificationUnavailable(true);
      else {
        setVerificationUnavailable(false);
        commitState({ kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" });
      }
    }
  }, [commitState]);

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
        const result = await readSessionRefreshResult(response, false);
        if (cancelled || generation !== sessionGeneration.current) return;
        if (response.status === 403) {
          try { removeAllPendingActivity(window.localStorage); } catch { /* best effort */ }
        }
        if (result.kind === "state") commitState(result.state, result.confirmedForbidden);
      } catch {
        if (!cancelled && generation === sessionGeneration.current) {
          commitState({ kind: "protected", reason: "AUTH_PROVIDER_UNAVAILABLE" });
        }
      }
    }

    void loadSession();

    return () => {
      cancelled = true;
    };
  }, [commitState]);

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
      commitState({
        failure: { code: "CLIENT_INITIALIZATION_FAILED", stage: "INITIALIZE" },
        kind: "sign-in-failed",
      });
      return;
    }

    if (!auth) {
      commitState({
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
      window.dispatchEvent(new Event("zpe:performance-drafts-clear"));
      window.location.reload();
      return;
    }

    setBusy(false);

    if (result.kind === "operational-denied") {
      await firebaseSignOut(auth).catch(() => undefined);
      try { removeAllPendingActivity(window.localStorage); } catch { /* best effort */ }
      try { clearAdminPending(window.localStorage); } catch { /* best effort */ }
      commitState({ kind: "protected", reason: result.reason ?? "ACCOUNT_NOT_ALLOWED" });
      return;
    }

    commitState({ failure: result.failure, kind: "sign-in-failed" });
  }, [commitState]);

  const signOut = useCallback(async () => {
    ++sessionGeneration.current;
    setBusy(true);

    try {
      await performConfirmedSignOut({
        request: () => fetch("/api/auth/session", { credentials: "same-origin", method: "DELETE" }),
        providerCleanup: async () => {
          const auth = getFirebaseClientAuth();
          if (auth) await firebaseSignOut(auth);
        },
        storage: window.localStorage,
      });
      window.dispatchEvent(new Event("zpe:performance-drafts-clear"));
      commitState({ kind: "anonymous" });
      window.location.replace("/login");
    } catch {
      setBusy(false);
      commitState({ kind: "protected", reason: "SIGN_OUT_UNCONFIRMED" });
    }
  }, [commitState]);

  const value = useMemo(
    () => ({ busy, verificationUnavailable, signInWithGoogle, signOut, refreshSession, state }),
    [busy, verificationUnavailable, signInWithGoogle, signOut, refreshSession, state],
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
    if (requestPerformanceDeparture() && requestActivityDeparture(() => void signOut())) void signOut();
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

  if (resolveAuthenticatedPersonalRepContext(state).kind === "resolved") {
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
      ) : state.kind === "authenticated" && state.context.role === "ADMIN" ? (
        <Link className="august-button" href="/agency-setup">Review your Rep participation in Agency Setup</Link>
      ) : state.kind === "protected" ? (
        <button className="august-button" disabled={busy} onClick={signOut} type="button">
          Clear session
        </button>
      ) : null}
    </section>
  );
}
