import { requirePageAdmission } from "../../server/auth/page-admission";
import { cookies } from "next/headers";
import { AgencySetupClient } from "../../agency-setup";
import styles from "../../agency-setup/agency-setup.module.css";
import { AuthControls } from "../../auth";
import {
  AgencySetupError,
  createFirestoreAgencySetupService,
} from "../../server/agency-setup/firestore-service";
import {
  SessionVerificationError,
  verifyServerSessionCookie,
  ZPE_SESSION_COOKIE_NAME,
} from "../../server/auth/session";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function ProtectedState({ unavailable = false }: { unavailable?: boolean }) {
  return (
    <main className={styles.root}>
      <section className={styles.messagePanel}>
        <p className={styles.eyebrow}>Agency Setup</p>
        <h1>{unavailable ? "Setup unavailable" : "Admin access required"}</h1>
        <p>
          {unavailable
            ? "Agency Setup is temporarily unavailable. Try again."
            : "Sign in with an active Admin account to open Agency Setup."}
        </p>
        {unavailable ? null : <AuthControls />}
      </section>
    </main>
  );
}

export default async function AgencySetupPage() {
  await requirePageAdmission("/agency-setup");
  const visualQaBypass =
    process.env.NODE_ENV !== "production" &&
    process.env.ZPE_AGENCY_SETUP_VISUAL_QA === "enabled";

  if (visualQaBypass) return <AgencySetupClient />;

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ZPE_SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return <ProtectedState />;

  let access: "AUTHORIZED" | "FORBIDDEN" | "UNAVAILABLE" = "UNAVAILABLE";
  try {
    const session = await verifyServerSessionCookie(sessionCookie);
    const service = createFirestoreAgencySetupService();
    await service.resolveActor(session.providerUid);
    access = "AUTHORIZED";
  } catch (error) {
    if (error instanceof SessionVerificationError) {
      access = error.reason === "AUTH_PROVIDER_UNAVAILABLE" ? "UNAVAILABLE" : "FORBIDDEN";
    } else if (error instanceof AgencySetupError && error.reason === "FORBIDDEN") {
      access = "FORBIDDEN";
    }
  }

  if (access === "AUTHORIZED") return <AgencySetupClient />;
  return <ProtectedState unavailable={access === "UNAVAILABLE"} />;
}
