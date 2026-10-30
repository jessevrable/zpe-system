"use client";

import { ProtectedActivityAccess, useAuthSession } from "../../auth";
import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ActivityEntryClient } from "./activity-entry-client";
import { AdminActivityClient } from "./admin-activity-client";
import { ActivityContextIntentContext } from "./activity-context-provider";
import { parseActivityContext } from "./activity-context-navigation";

function ActivityAccessContent() {
  const search = useSearchParams()?.toString() ?? "";
  const intent = useMemo(() => parseActivityContext(search), [search]);
  const { state } = useAuthSession();
  const hasAdminRead = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("VIEW_REP_ACTIVITY");
  return <ActivityContextIntentContext.Provider value={intent}>{!hasAdminRead ?
    <ProtectedActivityAccess><ActivityEntryClient /></ProtectedActivityAccess> :
    <AdminActivityClient key={state.kind === "authenticated" ?
      `${state.context.user.agencyId}:${state.context.user.id}` : "protected"} />}
  </ActivityContextIntentContext.Provider>;
}

export function ActivityAccessPanel() {
  return <Suspense fallback={<p role="status">Loading Activity.</p>}><ActivityAccessContent /></Suspense>;
}
