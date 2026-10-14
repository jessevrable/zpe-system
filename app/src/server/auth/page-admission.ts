import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { defaultAppPath, loginPath } from "../../auth/return-path";
import { ZPE_SESSION_COOKIE_NAME } from "./session";
import { readAppWorkspaceSession } from "./app-workspace";

export const readPageAdmission = cache(async () => {
  const cookie = (await cookies()).get(ZPE_SESSION_COOKIE_NAME)?.value;
  return readAppWorkspaceSession(cookie);
});

export async function requirePageAdmission(path: string) {
  const result = await readPageAdmission();
  if (!result.ok) redirect(loginPath(path, result.reason));
  if (!defaultAppPath(result.admission.user.role)) redirect(loginPath(path, "ROLE_SURFACE_UNAVAILABLE"));
  return result.admission;
}
