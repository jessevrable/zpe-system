import "server-only";
import { readDeletedEmailCutoff, readDeletedProviderCutoff } from "../agency-setup/deletion-guard";
import { AppAdmissionError, resolveAppAdmission } from "./app-admission";
import { createFirestoreOperationalIdentityStore } from "./firestore-identity-store";
import type { OperationalIdentityStore } from "./operational-identity";
import { verifyServerSessionIdentity, type FirebaseSessionAuth, type VerifiedFirstSignInIdentity } from "./session";

type ProviderCutoffReader = (providerUid: string) => Promise<number | undefined>;
type EmailCutoffReader = (canonicalEmail: string) => Promise<number | undefined>;

function assertFreshAuthentication(authTimeSeconds: number | undefined, cutoff: number | undefined) {
  if (cutoff !== undefined &&
    (!Number.isInteger(authTimeSeconds) || authTimeSeconds! <= cutoff)) {
    throw new AppAdmissionError("SESSION_PREDATES_ACCOUNT_RECREATION");
  }
}

export async function requireAllowedAppIdentity(
  identity: VerifiedFirstSignInIdentity,
  store?: OperationalIdentityStore,
  readProviderCutoff: ProviderCutoffReader = readDeletedProviderCutoff,
  readEmailCutoff: EmailCutoffReader = readDeletedEmailCutoff,
) {
  assertFreshAuthentication(identity.authTimeSeconds, await readProviderCutoff(identity.providerUid));
  const result = await resolveAppAdmission({ identity, store: store ?? createFirestoreOperationalIdentityStore() });
  if (!result.ok) throw new AppAdmissionError(result.reason);
  assertFreshAuthentication(identity.authTimeSeconds, await readEmailCutoff(result.email));
  return result;
}

export async function verifyAdmittedServerSession(
  cookie: string | undefined,
  dependencies?: { auth?: FirebaseSessionAuth; store?: OperationalIdentityStore; readDeletedProviderCutoff?: ProviderCutoffReader; readDeletedEmailCutoff?: EmailCutoffReader },
) {
  // Missing cookies fail before initializing any provider/store.
  const identity = await verifyServerSessionIdentity(cookie, dependencies?.auth);
  const admission = await requireAllowedAppIdentity(
    identity, dependencies?.store, dependencies?.readDeletedProviderCutoff, dependencies?.readDeletedEmailCutoff,
  );
  return {
    ...admission,
    ...(identity.authTimeSeconds === undefined ? {} : { authTimeSeconds: identity.authTimeSeconds }),
  };
}
