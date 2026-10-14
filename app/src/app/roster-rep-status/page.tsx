import { requirePageAdmission } from "../../server/auth/page-admission";
import { RosterRepStatusPrototypeSurface } from "../../roster-rep-status";

export default async function RosterRepStatusPage() {
  await requirePageAdmission("/roster-rep-status");
  return <RosterRepStatusPrototypeSurface />;
}
