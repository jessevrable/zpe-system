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
  const [personalViewKey, setPersonalViewKey] = useState<string | null>(null);
  useEffect(() => {
    const showOverview = () => setPersonalViewKey(null);
    window.addEventListener(homeDefaultViewEvent, showOverview);
    return () => window.removeEventListener(homeDefaultViewEvent, showOverview);
  }, []);
  const personal = resolveAuthenticatedPersonalRepContext(state);
  if (state.kind === "authenticated" && state.context.role === "ADMIN") {
    const ownKey = personal.kind === "resolved" ?
      JSON.stringify([personal.context.userId, personal.context.agencyId, personal.context.rep.id]) : null;
    if (ownKey && personalViewKey === ownKey) return <>
      <nav className={styles.viewReturn} aria-label="Home view">
        <button className="august-button august-button--secondary" onClick={() => {
          if (requestActivityDeparture(() => setPersonalViewKey(null))) setPersonalViewKey(null);
        }} type="button">
          Team overview
        </button>
      </nav>
      <HomeActivityRepositoryStatus />
    </>;
    return <AdminHome onOpenPersonalHome={ownKey ? () => setPersonalViewKey(ownKey) : undefined} />;
  }
  return personal.kind === "resolved" ? <HomeActivityRepositoryStatus /> : null;
}
