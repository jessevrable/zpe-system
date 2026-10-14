import { redirect } from "next/navigation";
import { LoginClient } from "../../auth/app-access-boundary";
import { defaultAppPath, safeReturnPath } from "../../auth/return-path";
import { readPageAdmission } from "../../server/auth/page-admission";

export const dynamic = "force-dynamic";
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ returnTo?: string; reason?: string }> }) {
  const query = await searchParams;
  const result = await readPageAdmission();
  if (result.ok) {
    const fallback = defaultAppPath(result.admission.user.role);
    if (fallback) redirect(safeReturnPath(query.returnTo, fallback));
  }
  return <LoginClient returnTo={query.returnTo} initialReason={result.ok ? "ROLE_SURFACE_UNAVAILABLE" : query.reason ?? result.reason} />;
}
