"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ProtectedPersonalAccess, resolveAuthenticatedPersonalRepContext, useAuthSession } from "../../auth";
import { requestPerformanceDeparture } from "../../auth/performance-leave-request";
import { loadAgencySetup } from "../../agency-setup/api-client";
import type { AgencySetupUser } from "../../agency-setup/types";
import { PersonGoalsPanel } from "../../agency-setup/person-goals-panel";
import { useOwnOfficialGoal } from "../../official-goals";
import { ActivityDogfoodProvider } from "../activity/activity-session-state";
import { ActivityRepositoryProvider } from "../activity/activity-repository";
import { GoalsPanel } from "./goals-panel";
import styles from "../../agency-setup/performance.module.css";

const GOALS_VIEW_CHANGED = "zpe:goals-view-changed";
function subscribeView(listener: () => void) {
  const onHistory = () => {
    // B087 permits browser-required traversal; mounted and tab-memory drafts survive return.
    listener();
    window.requestAnimationFrame(() => {
      document.getElementById(`goals-tab-${readView() ? "personal" : "official"}`)?.focus({ preventScroll: true });
    });
  };
  window.addEventListener("popstate", onHistory);
  window.addEventListener(GOALS_VIEW_CHANGED, listener);
  return () => {
    window.removeEventListener("popstate", onHistory);
    window.removeEventListener(GOALS_VIEW_CHANGED, listener);
  };
}
const readView = () => new URLSearchParams(window.location.search).get("goalsView") === "personal";
const initialView = () => false;

export function officialGoalRepChoices(users: readonly AgencySetupUser[]) {
  const counts = new Map<string, number>();
  for (const user of users) if (user.repProfile?.id) counts.set(user.repProfile.id, (counts.get(user.repProfile.id) ?? 0) + 1);
  return users.filter((user) => {
    const rep = user.repProfile;
    return (user.role === "REP" || (user.role === "ADMIN" || user.role === "MANAGER") && user.repParticipation === true) &&
      rep?.id && counts.get(rep.id) === 1 && !user.repSetupIssue && ["ACTIVE", "PENDING"].includes(rep.lifecycleStatus ?? "");
  }).map((user) => ({ id: user.repProfile!.id!, displayName: user.repProfile!.displayName || user.displayName }));
}

function AdminOfficialGoalsPanel() {
  const { state } = useAuthSession();
  const actorKey = state.kind === "authenticated" && state.context.role === "ADMIN" ? `${state.context.user.agencyId}:${state.context.user.id}` : "";
  const [roster, setRoster] = useState<{ actorKey: string; users: AgencySetupUser[] } | null>(null);
  const [repId, setRepId] = useState("");
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  useEffect(() => {
    if (!actorKey) return;
    const controller = new AbortController();
    void loadAgencySetup(controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setRoster({ actorKey, users: result.users }); setError("");
    }).catch((failure) => {
      if (!controller.signal.aborted) { setRoster(null); setError(failure instanceof Error ? failure.message : "Rep list unavailable."); }
    });
    return () => controller.abort();
  }, [actorKey, reload]);
  const choices = roster?.actorKey === actorKey ? officialGoalRepChoices(roster.users) : null;
  const selected = choices?.find((rep) => rep.id === repId);
  return <section className="august-section" aria-label="Official goal management">
    <div className="section-heading"><h2>Official goals</h2></div>
    {error ? <p className={styles.error} role="alert">{error} <button onClick={() => setReload((value) => value + 1)} type="button">Try again</button></p> : null}
    {choices === null && !error ? <p role="status">Loading Reps.</p> : choices?.length ? <>
      <label className={styles.field}>Rep<select onChange={(event) => { if (requestPerformanceDeparture()) setRepId(event.target.value); }} value={selected?.id ?? ""}>
        <option value="">Choose a Rep</option>{choices.map((rep) => <option key={rep.id} value={rep.id}>{rep.displayName}</option>)}
      </select></label>
      {selected ? <div className={styles.stack}><h2>{selected.displayName}</h2><PersonGoalsPanel key={selected.id} repId={selected.id} /></div> : <p>Choose a Rep to review their position and official goals.</p>}
    </> : !error ? <p>No eligible Reps. Complete Rep setup in People.</p> : null}
  </section>;
}

export function GoalsAccessPanel() {
  const { state } = useAuthSession();
  const personal = resolveAuthenticatedPersonalRepContext(state);
  const { refresh: refreshOwnGoal } = useOwnOfficialGoal();
  const personalKey = state.kind === "authenticated" && personal.kind === "resolved"
    ? `${state.context.user.agencyId}:${state.context.user.id}:${personal.context.rep.id}` : null;
  const personalSelected = useSyncExternalStore(subscribeView, readView, initialView);
  const showPersonal = personalSelected && personal.kind === "resolved";
  const [visitedPersonalKey, setVisitedPersonalKey] = useState<string | null>(null);
  if (showPersonal && visitedPersonalKey !== personalKey) setVisitedPersonalKey(personalKey);
  const chooseFacet = useCallback((next: "official" | "personal") => {
    if ((next === "personal") === readView()) return;
    if (!requestPerformanceDeparture()) return;
    const url = new URL(window.location.href);
    if (next === "personal") url.searchParams.set("goalsView", "personal");
    else url.searchParams.delete("goalsView");
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(GOALS_VIEW_CHANGED));
  }, []);
  useEffect(() => {
    if (showPersonal) void refreshOwnGoal();
  }, [showPersonal, personalKey, refreshOwnGoal]);
  function tabKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? "official" : event.key === "End" ? "personal" : showPersonal ? "official" : "personal";
    chooseFacet(next);
    // A cancelled departure leaves focus and selection on the current tab.
    if (readView() === (next === "personal")) document.getElementById(`goals-tab-${next}`)?.focus({ preventScroll: true });
  }
  if (state.kind !== "authenticated") return <p role="status">Sign in to view Goals.</p>;
  if (state.context.role !== "ADMIN") return state.context.role === "REP" || state.context.role === "MANAGER" ?
    <ProtectedPersonalAccess surfaceName="Goals"><GoalsPanel /></ProtectedPersonalAccess> :
    <p role="status">Your personal Goals context is unavailable.</p>;
  return <>
    {personal.kind === "resolved" ? <div className={styles.viewTabs} role="tablist" aria-label="Goals view">
      <button id="goals-tab-official" role="tab" aria-controls="goals-view-official" aria-selected={!showPersonal} tabIndex={showPersonal ? -1 : 0} onKeyDown={tabKey} onClick={() => chooseFacet("official")} type="button">Official goals</button>
      <button id="goals-tab-personal" role="tab" aria-controls="goals-view-personal" aria-selected={showPersonal} tabIndex={showPersonal ? 0 : -1} onKeyDown={tabKey} onClick={() => chooseFacet("personal")} type="button">My goals</button>
    </div> : null}
    <div id="goals-view-official" role={personal.kind === "resolved" ? "tabpanel" : undefined} aria-labelledby={personal.kind === "resolved" ? "goals-tab-official" : undefined} hidden={showPersonal} inert={showPersonal}><AdminOfficialGoalsPanel /></div>
    {personal.kind === "resolved" && (showPersonal || visitedPersonalKey === personalKey) ? <div id="goals-view-personal" role="tabpanel" aria-labelledby="goals-tab-personal" hidden={!showPersonal} inert={!showPersonal}>
      <ActivityDogfoodProvider key={personalKey}><ActivityRepositoryProvider><ProtectedPersonalAccess surfaceName="Goals"><GoalsPanel /></ProtectedPersonalAccess></ActivityRepositoryProvider></ActivityDogfoodProvider>
    </div> : null}
  </>;
}
