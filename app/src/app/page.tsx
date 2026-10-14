import { requirePageAdmission } from "../server/auth/page-admission";
import { AugustMvpSurfacePage } from "../august-mvp-shell";

export default async function Home() {
  await requirePageAdmission("/");
  return <AugustMvpSurfacePage surfaceId="home" />;
}
