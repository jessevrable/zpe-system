"use client";

import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { AdminHome } from "../home-admin/admin-home";
import { HomeActivityRepositoryStatus } from "./activity/home-activity-status";

export function HomeAgencySection() {
  const { state } = useAuthSession();
  if (state.kind === "authenticated" && state.context.role === "ADMIN") return <AdminHome />;
  const personal = resolveAuthenticatedPersonalRepContext(state);
  return personal.kind === "resolved" ? <HomeActivityRepositoryStatus /> : null;
}
