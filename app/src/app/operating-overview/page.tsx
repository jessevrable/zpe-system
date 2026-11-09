import { requirePageAdmission } from "../../server/auth/page-admission";
import { redirect } from "next/navigation";

export default async function OperatingOverviewPage() {
  await requirePageAdmission("/operating-overview");
  redirect("/");
}
