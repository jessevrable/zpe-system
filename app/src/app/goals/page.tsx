import { requirePageAdmission } from "../../server/auth/page-admission";
import { AugustMvpSurfacePage } from "../../august-mvp-shell";

export default async function GoalsPage() {
  await requirePageAdmission("/goals");
  return <AugustMvpSurfacePage surfaceId="goals" />;
}
