import { requirePageAdmission } from "../../server/auth/page-admission";
import { AugustMvpSurfacePage } from "../../august-mvp-shell";

export default async function RepStatsPage() {
  await requirePageAdmission("/rep-stats");
  return <AugustMvpSurfacePage surfaceId="repStats" />;
}
