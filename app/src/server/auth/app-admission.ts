import {
  resolveBaseOperationalIdentity,
  type OperationalIdentityFailureReason,
  type OperationalIdentityStore,
  type OperationalUser,
} from "./operational-identity";
import type { VerifiedFirstSignInIdentity } from "./session";

export type AppAdmissionFailureReason =
  | OperationalIdentityFailureReason
  | "ACCOUNT_NOT_ALLOWED"
  | "APPROVED_EMAIL_MISMATCH"
  | "SESSION_PREDATES_ACCOUNT_RECREATION"
  | "USER_SETUP_NOT_READY";

export type AppAdmissionResult =
  | { ok: true; user: OperationalUser; email: string; providerUid: string }
  | { ok: false; reason: AppAdmissionFailureReason };

export class AppAdmissionError extends Error {
  constructor(readonly reason: AppAdmissionFailureReason) {
    super(reason);
  }
}

function canonicalEmail(value: string | undefined): string | undefined {
  const email = value?.trim().toLowerCase();
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
}

/** Admission is additional to, and never substitutes for, page/action authority. */
export async function resolveAppAdmission({
  identity,
  store,
}: {
  identity: VerifiedFirstSignInIdentity;
  store: OperationalIdentityStore;
}): Promise<AppAdmissionResult> {
  const email = canonicalEmail(identity.verifiedEmail);
  if (!identity.providerUid.trim() || !identity.emailVerified || identity.signInProvider !== "google.com" || !email) {
    return { ok: false, reason: "ACCOUNT_NOT_ALLOWED" };
  }
  const base = await resolveBaseOperationalIdentity({ providerUid: identity.providerUid, store });
  if (!base.ok) return base;
  const user = base.context.user;
  if (user.providerUid !== identity.providerUid || !canonicalEmail(user.approvedEmail)) {
    return { ok: false, reason: "ACCOUNT_NOT_ALLOWED" };
  }
  if (canonicalEmail(user.approvedEmail) !== email) {
    return { ok: false, reason: "APPROVED_EMAIL_MISMATCH" };
  }
  if (user.accessSetting !== "READY_FOR_FIRST_SIGN_IN" || user.draft !== false || user.setupIssue || !user.displayName.trim()) {
    return { ok: false, reason: "USER_SETUP_NOT_READY" };
  }
  return { ok: true, user, email: canonicalEmail(user.approvedEmail)!, providerUid: identity.providerUid };
}
