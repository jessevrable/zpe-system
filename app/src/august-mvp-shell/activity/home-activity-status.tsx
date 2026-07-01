"use client";

import Link from "next/link";
import { currentRep } from "../mvp-setup";
import { useActivityDogfoodState } from "./activity-session-state";
import { getTodayDateValue } from "./validation";

export function HomeActivityDogfoodStatus() {
  const todayDate = getTodayDateValue();
  const { rows } = useActivityDogfoodState();
  const currentRepId = currentRep?.id;
  const todayRow = currentRepId
    ? rows.find((row) => row.affectedRepId === currentRepId && row.date === todayDate)
    : undefined;

  return (
    <section className="august-section activity-home-status" aria-labelledby="home-activity-status-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Dogfood Activity state</p>
        <h2 id="home-activity-status-title">Today&apos;s Local Entry</h2>
        <p className="section-heading__summary">
          Home can acknowledge session-only Activity entry without computing Stats,
          focus, pace, pyramid, streak, Leaderboard, or competition output.
        </p>
      </div>
      <div className="activity-home-status__panel">
        {todayRow ? (
          <>
            <span className="activity-status-pill activity-status-pill--safe">
              Today captured locally
            </span>
            <p>
              {currentRep?.displayName}&apos;s Activity row for today is staged in
              dogfood session memory only. Official Home computations are protected
              and not connected yet.
            </p>
          </>
        ) : (
          <>
            <span className="activity-status-pill activity-status-pill--warning">
              No local row today
            </span>
            <p>
              No dogfood Activity row has been staged for today in this browser session.
              Missing local state does not become zero activity.
            </p>
          </>
        )}
        <Link className="august-button august-button--secondary" href="/activity">
          Open Activity
        </Link>
      </div>
    </section>
  );
}
