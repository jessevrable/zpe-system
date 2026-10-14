import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { defaultAppPath, loginPath } from "../../auth/return-path";
import { verifyAdmittedServerSession } from "./admitted-session";
import { AppAdmissionError } from "./app-admission";
import { SessionVerificationError, ZPE_SESSION_COOKIE_NAME } from "./session";

export const readPageAdmission = cache(async () => {
  const cookie = (await cookies()).get(ZPE_SESSION_COOKIE_NAME)?.value;
  try {
    return { ok: true as const, admission: await verifyAdmittedServerSession(cookie) };
  } catch (error) {
    return { ok: false as const, reason: error instanceof AppAdmissionError || error instanceof SessionVerificationError ? error.reason : "AUTH_PROVIDER_UNAVAILABLE" };
  }
});

export async function requirePageAdmission(path: string) {
  const result = await readPageAdmission();
  if (!result.ok) redirect(loginPath(path, result.reason));
  if (!defaultAppPath(result.admission.user.role)) redirect(loginPath(path, "ROLE_SURFACE_UNAVAILABLE"));
  return result.admission;
}
