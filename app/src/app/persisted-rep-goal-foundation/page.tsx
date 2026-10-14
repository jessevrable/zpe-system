import { requirePageAdmission } from "../../server/auth/page-admission";
import { PersistedRepGoalFoundationClient } from "../../persisted-rep-goal-foundation";

export default async function PersistedRepGoalFoundationPage() {
  await requirePageAdmission("/persisted-rep-goal-foundation");
  return <PersistedRepGoalFoundationClient />;
}
