import { requirePageAdmission } from "../../server/auth/page-admission";
import { AugustMvpSurfacePage } from "../../august-mvp-shell";
import { redirect } from "next/navigation";

export default async function OperatingOverviewPage() {
  const admission = await requirePageAdmission("/operating-overview");
  if (admission.user.role === "REP") redirect("/");
  return <AugustMvpSurfacePage surfaceId="operatingOverview" />;
}
