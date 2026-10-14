import { requirePageAdmission } from "../../server/auth/page-admission";
import { AugustMvpSurfacePage } from "../../august-mvp-shell";

export default async function OperatingOverviewPage() {
  await requirePageAdmission("/operating-overview");
  return <AugustMvpSurfacePage surfaceId="operatingOverview" />;
}
