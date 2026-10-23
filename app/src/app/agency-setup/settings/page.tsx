import { redirect } from "next/navigation";
import { PerformanceSetupClient } from "../../../agency-setup/performance-setup-client";
import { requirePageAdmission } from "../../../server/auth/page-admission";

export const dynamic = "force-dynamic";
export default async function AgencySettingsPage() {
  const admission = await requirePageAdmission("/agency-setup/settings");
  if (admission.user.role !== "ADMIN") redirect("/");
  return <PerformanceSetupClient mode="settings" />;
}
