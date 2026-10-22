"use client";

import { useState } from "react";
import { ProtectedActivityAccess, useAuthSession } from "../../auth";
import { requestActivityDeparture } from "../../auth/activity-leave-request";
import { resolveAuthenticatedPersonalRepContext } from "../../auth/personal-rep-context";
import { ActivityEntryClient } from "./activity-entry-client";
import { AdminActivityClient } from "./admin-activity-client";

export function ActivityAccessPanel() {
  const { state } = useAuthSession();
  const [mode, setMode] = useState<"own" | "agency">("own");
  const hasPersonal = resolveAuthenticatedPersonalRepContext(state).kind === "resolved";
  const hasAdminRead = state.kind === "authenticated" && state.context.role === "ADMIN" &&
    state.context.capabilities.includes("VIEW_REP_ACTIVITY");
  if (!hasAdminRead) return <ProtectedActivityAccess><ActivityEntryClient /></ProtectedActivityAccess>;
  const selected = hasPersonal ? mode : "agency";
  return <>
    {hasPersonal ? <div className="activity-controls" role="group" aria-label="Activity context">
      <button type="button" aria-pressed={selected === "own"} onClick={() => {
        if (selected !== "own" && requestActivityDeparture(() => setMode("own"))) setMode("own");
      }}>My Activity</button>
      <button type="button" aria-pressed={selected === "agency"} onClick={() => {
        if (selected !== "agency" && requestActivityDeparture(() => setMode("agency"))) setMode("agency");
      }}>Agency Rep Activity</button>
    </div> : null}
    {selected === "own" ? <ProtectedActivityAccess><ActivityEntryClient /></ProtectedActivityAccess> :
      <AdminActivityClient key={state.kind === "authenticated" ?
        `${state.context.user.agencyId}:${state.context.user.id}` : "protected"} />}
  </>;
}
