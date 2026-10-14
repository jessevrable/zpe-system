"use client";

import type { AuthSessionState } from "./auth-session";

export function LoginScreen({ state, busy, initialReason, onSignIn, onSignOut, onRetry }: {
  state: AuthSessionState; busy: boolean; initialReason?: string;
  onSignIn: () => void | Promise<void>; onSignOut: () => void | Promise<void>; onRetry: () => void | Promise<void>;
}) {
  const reason = state.kind === "protected" ? state.reason : initialReason;
  const loading = state.kind === "loading" || state.kind === "authenticated";
  const unavailable = reason === "AUTH_PROVIDER_UNAVAILABLE" || reason === "SIGN_OUT_UNCONFIRMED";
  const denied = !unavailable && reason !== "ROLE_SURFACE_UNAVAILABLE" &&
    (state.kind === "protected" || ["ACCOUNT_NOT_ALLOWED", "APPROVED_EMAIL_MISMATCH", "USER_SETUP_NOT_READY", "INACTIVE_USER", "NO_PREPARED_USER_MATCH", "AGENCY_SETUP_NOT_READY"].includes(reason ?? ""));
  const title = loading ? "Checking access…" : reason === "ROLE_SURFACE_UNAVAILABLE" ? "Workspace not available yet" : unavailable ? "Access check unavailable" : denied ? "This account cannot access ZPE" : "Sign in to ZPE";
  const summary = loading ? "Checking your secure ZPE session."
    : reason === "ROLE_SURFACE_UNAVAILABLE" ? "Your account's role does not have an available workspace yet. Contact your agency administrator."
      : reason === "SIGN_OUT_UNCONFIRMED" ? "Sign-out could not be confirmed. Check your session again or retry signing out."
        : unavailable ? "We could not check access right now. Please try again."
          : denied ? "Use the Google account approved in Agency Setup. Unlisted or disabled accounts cannot enter the platform."
            : reason === "INVALID_OR_EXPIRED_SESSION" ? "Your session has ended. Sign in again with your approved Google account."
              : "Use the Google account approved by your agency administrator.";
  return (
    <main className="login-page">
      <section aria-labelledby="login-title" className="login-card">
        <div aria-hidden="true" className="login-mark">Z</div>
        <p className="login-brand">Zimmerman Performance Engine</p>
        <div aria-live="polite" aria-atomic="true"><h1 id="login-title">{title}</h1><p className="login-summary">{summary}</p></div>
        {state.kind === "sign-in-failed" ? <p className="login-error" role="alert">Google sign-in did not complete ({state.failure.stage}/{state.failure.code}). Please try again.</p> : null}
        {loading ? <p className="login-status" role="status">Please wait…</p> : (
          <div className="login-actions">
            {unavailable ? <button className="august-button august-button--primary" disabled={busy} onClick={() => void onRetry()} type="button">Check access again</button> :
              <button className="august-button august-button--primary" disabled={busy} onClick={() => void onSignIn()} type="button">{busy ? "Signing in…" : "Sign in with Google"}</button>}
            {state.kind === "protected" ? <button className="august-button" disabled={busy} onClick={() => void onSignOut()} type="button">{reason === "SIGN_OUT_UNCONFIRMED" ? "Retry sign-out" : "Use another account"}</button> : null}
          </div>
        )}
        <p className="login-footnote">Access is managed in Agency Setup. Your Google sign-in alone does not grant ZPE access.</p>
      </section>
    </main>
  );
}
