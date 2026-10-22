import { removeAllPendingActivity } from "../august-mvp-shell/activity/activity-pending-recovery";
import { clearAdminPending } from "../august-mvp-shell/activity/admin-activity-recovery";

/** Cleanup follows a confirmed server-cookie deletion, including a retry. */
export async function performConfirmedSignOut({
  request,
  providerCleanup,
  storage,
}: {
  request: () => Promise<Pick<Response, "ok" | "json">>;
  providerCleanup: () => Promise<void>;
  storage: Pick<Storage, "length" | "key" | "removeItem">;
}): Promise<void> {
  const response = await request();
  const result = (await response.json()) as { ok?: unknown; authenticated?: unknown };
  if (!response.ok || result.ok !== true || result.authenticated !== false) {
    throw new Error("SIGN_OUT_UNCONFIRMED");
  }
  try { await providerCleanup(); }
  catch { /* Provider cleanup cannot undo confirmed server sign-out. */ }
  try { removeAllPendingActivity(storage); }
  catch { /* Device storage cannot undo confirmed server sign-out. */ }
  try { clearAdminPending(storage); }
  catch { /* Device storage cannot undo confirmed server sign-out. */ }
}
