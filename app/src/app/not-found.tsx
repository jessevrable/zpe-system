import { readPageAdmission } from "../server/auth/page-admission";
import { LoginClient } from "../auth/app-access-boundary";
import { defaultAppPath } from "../auth/return-path";
import Link from "next/link";

export default async function NotFound() {
  // Next also serializes the root fallback for ordinary pages. It must not
  // throw a redirect that interferes with the dedicated Login page.
  const result = await readPageAdmission();
  if (!result.ok || !defaultAppPath(result.admission.user.role)) {
    return <LoginClient returnTo="/" initialReason={result.ok ? "ROLE_SURFACE_UNAVAILABLE" : result.reason} />;
  }
  return <main className="login-page"><section className="login-card"><h1>Page not found</h1><p>This page is not available.</p><Link href="/">Return to Home</Link></section></main>;
}
