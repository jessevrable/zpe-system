import "server-only";
import { AppAdmissionError, resolveAppAdmission } from "./app-admission";
import { createFirestoreOperationalIdentityStore } from "./firestore-identity-store";
import type { OperationalIdentityStore } from "./operational-identity";
import { verifyServerSessionIdentity, type FirebaseSessionAuth, type VerifiedFirstSignInIdentity } from "./session";

export async function requireAllowedAppIdentity(
  identity: VerifiedFirstSignInIdentity,
  store?: OperationalIdentityStore,
) {
  const result = await resolveAppAdmission({ identity, store: store ?? createFirestoreOperationalIdentityStore() });
  if (!result.ok) throw new AppAdmissionError(result.reason);
  return result;
}

export async function verifyAdmittedServerSession(
  cookie: string | undefined,
  dependencies?: { auth?: FirebaseSessionAuth; store?: OperationalIdentityStore },
) {
  // Missing cookies fail before initializing any provider/store.
  const identity = await verifyServerSessionIdentity(cookie, dependencies?.auth);
  return requireAllowedAppIdentity(identity, dependencies?.store);
}
