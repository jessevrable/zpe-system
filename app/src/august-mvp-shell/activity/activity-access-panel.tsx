"use client";

import { ProtectedActivityAccess, useAuthSession } from "../../auth";
import { ActivityEntryClient } from "./activity-entry-client";
import { AdminActivityClient } from "./admin-activity-client";

export function ActivityAccessPanel() {
  const { state } = useAuthSession();
  const hasAdminRead = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("VIEW_REP_ACTIVITY");
  if (!hasAdminRead) return <ProtectedActivityAccess><ActivityEntryClient /></ProtectedActivityAccess>;
  return <AdminActivityClient key={state.kind === "authenticated" ?
    `${state.context.user.agencyId}:${state.context.user.id}` : "protected"} />;
}
