"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useAuthSession } from "./auth-session";
import { LoginScreen } from "./login-screen";
import { defaultAppPath, loginPath, safeReturnPath } from "./return-path";
import { ActivityRepositoryProvider } from "../august-mvp-shell/activity/activity-repository";
import { ActivityDogfoodProvider } from "../august-mvp-shell/activity/activity-session-state";
import { PrivatePlanningSessionProvider } from "../august-mvp-shell/goals";
import { getActivityRepositorySessionKey } from "../august-mvp-shell/activity/activity-request-lifetime";
import { getAdministrativeWorkspaceKey } from "./workspace-scope";
import { resolveAuthenticatedPersonalRepContext } from "./personal-rep-context";

const personalPaths = new Set(["/", "/activity", "/goals", "/rep-stats"]);

export function AppAccessBoundary({ children }: { children: ReactNode }) {
  const { state, busy, verificationUnavailable, signInWithGoogle, signOut, refreshSession } = useAuthSession();
  const pathname = usePathname();
  const needsAgencySetup = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    personalPaths.has(pathname) && resolveAuthenticatedPersonalRepContext(state).kind !== "resolved";
  const needsRepHome = state.kind === "authenticated" && state.context.role === "REP" && pathname === "/operating-overview";
  useEffect(() => {
    if (needsRepHome) {
      window.location.replace("/");
      return;
    }
    if (needsAgencySetup) {
      window.location.replace("/agency-setup");
      return;
    }
    if (pathname !== "/login" && state.kind !== "loading" && state.kind !== "authenticated" &&
      !(state.kind === "protected" && state.reason === "SIGN_OUT_UNCONFIRMED")) {
      window.location.replace(loginPath(window.location.pathname + window.location.search, state.kind === "protected" ? state.reason : undefined));
    }
  }, [needsAgencySetup, needsRepHome, pathname, state]);
  if (pathname === "/login") return children;
  if (state.kind === "authenticated" && needsRepHome) return (
    <main className="auth-protected"><p>Opening your Home workspace.</p></main>
  );
  if (state.kind === "authenticated" && needsAgencySetup) return (
    <main className="auth-protected"><p>Opening Agency Setup for this administrator account.</p></main>
  );
  if (state.kind === "authenticated") {
    const workspace = pathname === "/agency-setup" ? (
      <Fragment key={getAdministrativeWorkspaceKey(state.context)}>{children}</Fragment>
    ) : (
      <ActivityDogfoodProvider>
        <ActivityRepositoryProvider>{children}</ActivityRepositoryProvider>
      </ActivityDogfoodProvider>
    );
    return (
      <PrivatePlanningSessionProvider key={getActivityRepositorySessionKey(state)}>
        <div hidden={verificationUnavailable} inert={verificationUnavailable} aria-hidden={verificationUnavailable ? true : undefined}>
          {workspace}
        </div>
        {verificationUnavailable ? (
          <main className="auth-protected" role="alert">
            <h1>Session check unavailable</h1>
            <p>Your open workspace remains in this tab. Editing is paused until your access can be verified again.</p>
            <button className="august-button august-button--primary" onClick={() => void refreshSession({ background: true })} type="button">Retry session check</button>
          </main>
        ) : null}
      </PrivatePlanningSessionProvider>
    );
  }
  return <LoginScreen state={state} busy={busy} onSignIn={signInWithGoogle} onSignOut={signOut} onRetry={refreshSession} />;
}

export function LoginClient({ returnTo, initialReason }: { returnTo?: string; initialReason?: string }) {
  const { state, busy, signInWithGoogle, signOut, refreshSession } = useAuthSession();
  const [checked, setChecked] = useState(false);
  useEffect(() => { void refreshSession().finally(() => setChecked(true)); }, [refreshSession]);
  useEffect(() => {
    if (checked && state.kind === "authenticated") {
      const fallback = defaultAppPath(state.context.role);
      if (fallback) window.location.replace(safeReturnPath(returnTo, fallback));
    }
  }, [state, returnTo, checked]);
  return <LoginScreen state={checked ? state : { kind: "loading" }} busy={busy} initialReason={initialReason} onSignIn={signInWithGoogle} onSignOut={signOut} onRetry={refreshSession} />;
}
