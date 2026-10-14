import { requirePageAdmission } from "../../server/auth/page-admission";
import { AugustMvpSurfacePage } from "../../august-mvp-shell";

export default async function LeaderboardPage() {
  await requirePageAdmission("/leaderboard");
  return <AugustMvpSurfacePage surfaceId="leaderboard" />;
}
