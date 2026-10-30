import { requirePageAdmission } from "../../server/auth/page-admission";
import { CompetitionPage } from "../../competition/competition-client";

export const dynamic = "force-dynamic";
export default async function CompetitionResultsPage() {
  await requirePageAdmission("/competition-results");
  return <CompetitionPage mode="results" />;
}
