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

export function AppAccessBoundary({ children }: { children: ReactNode }) {
  const { state, busy, signInWithGoogle, signOut, refreshSession } = useAuthSession();
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== "/login" && state.kind !== "loading" && state.kind !== "authenticated" &&
      !(state.kind === "protected" && state.reason === "SIGN_OUT_UNCONFIRMED")) {
      window.location.replace(loginPath(window.location.pathname + window.location.search, state.kind === "protected" ? state.reason : undefined));
    }
  }, [pathname, state]);
  if (pathname === "/login") return children;
  if (state.kind === "authenticated" && pathname === "/agency-setup") {
    return <Fragment key={getAdministrativeWorkspaceKey(state.context)}>{children}</Fragment>;
  }
  if (state.kind === "authenticated") return (
    <PrivatePlanningSessionProvider key={getActivityRepositorySessionKey(state)}>
      <ActivityDogfoodProvider>
        <ActivityRepositoryProvider>{children}</ActivityRepositoryProvider>
      </ActivityDogfoodProvider>
    </PrivatePlanningSessionProvider>
  );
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
