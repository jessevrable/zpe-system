"use client";

import { useEffect, useState } from "react";
import { resolveAuthenticatedPersonalRepContext, useAuthSession } from "../auth";
import { requestActivityDeparture } from "../auth/activity-leave-request";
import { AdminHome } from "../home-admin/admin-home";
import styles from "../home-admin/admin-home.module.css";
import { HomeActivityRepositoryStatus } from "./activity/home-activity-status";
import { homeDefaultViewEvent } from "./home-view-navigation";

export function HomeAgencySection() {
  const { state } = useAuthSession();
  const [overviewViewKey, setOverviewViewKey] = useState<string | null>(null);
  useEffect(() => {
    const showDefault = () => setOverviewViewKey(null);
    window.addEventListener(homeDefaultViewEvent, showDefault);
    return () => window.removeEventListener(homeDefaultViewEvent, showDefault);
  }, []);
  const personal = resolveAuthenticatedPersonalRepContext(state);
  if (state.kind === "authenticated" && state.context.role === "ADMIN") {
    const ownKey = personal.kind === "resolved" ?
      JSON.stringify([personal.context.userId, personal.context.agencyId, personal.context.rep.id]) : null;
    if (ownKey && overviewViewKey !== ownKey) return <>
      <nav className={styles.viewReturn} aria-label="Home view">
        <button className="august-button august-button--secondary" onClick={() => {
          if (requestActivityDeparture(() => setOverviewViewKey(ownKey))) setOverviewViewKey(ownKey);
        }} type="button">
          Team overview
        </button>
      </nav>
      <HomeActivityRepositoryStatus />
    </>;
    return <AdminHome onOpenPersonalHome={ownKey ? () => setOverviewViewKey(null) : undefined} />;
  }
  return personal.kind === "resolved" ? <HomeActivityRepositoryStatus /> : null;
}
