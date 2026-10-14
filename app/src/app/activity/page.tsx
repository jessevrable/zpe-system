import { requirePageAdmission } from "../../server/auth/page-admission";
import { AugustMvpSurfacePage } from "../../august-mvp-shell";

export default async function ActivityPage() {
  await requirePageAdmission("/activity");
  return <AugustMvpSurfacePage surfaceId="activity" />;
}
