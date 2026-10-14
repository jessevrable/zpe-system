import { requirePageAdmission } from "../../server/auth/page-admission";
import { RepPerformanceSnapshotPrototypeSurface } from "../../rep-performance-snapshot";

export default async function RepPerformanceSnapshotPage() {
  await requirePageAdmission("/rep-performance-snapshot");
  return <RepPerformanceSnapshotPrototypeSurface />;
}
