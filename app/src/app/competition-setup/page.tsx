import { requirePageAdmission } from "../../server/auth/page-admission";
import { CompetitionPage } from "../../competition/competition-client";

export const dynamic = "force-dynamic";
export default async function CompetitionSetupPage() {
  await requirePageAdmission("/competition-setup");
  return <CompetitionPage mode="setup" />;
}
