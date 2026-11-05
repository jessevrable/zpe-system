"use client";

import { useCallback, useEffect, useState } from "react";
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
  const [selection, setSelection] = useState<{ personalKey: string | null; facet: "official" | "personal" }>({ personalKey, facet: "official" });
  if (selection.personalKey !== personalKey) setSelection({ personalKey, facet: "official" });
  const chooseFacet = useCallback((next: "official" | "personal") => {
    if (!requestPerformanceDeparture()) return;
    if (next === "personal") void refreshOwnGoal();
    setSelection({ personalKey, facet: next });
  }, [personalKey, refreshOwnGoal]);
  if (state.kind !== "authenticated") return <p role="status">Sign in to view Goals.</p>;
  if (state.context.role !== "ADMIN") return state.context.role === "REP" || state.context.role === "MANAGER" ?
    <ProtectedPersonalAccess surfaceName="Goals"><GoalsPanel /></ProtectedPersonalAccess> :
    <p role="status">Your personal Goals context is unavailable.</p>;
  const showPersonal = selection.personalKey === personalKey && selection.facet === "personal" && personal.kind === "resolved";
  return <>
    {personal.kind === "resolved" ? <div className={styles.actions} aria-label="Goals view">
      <button aria-pressed={!showPersonal} className={styles.button} onClick={() => chooseFacet("official")} type="button">Official goals</button>
      <button aria-pressed={showPersonal} className={`${styles.button} ${styles.secondary}`} onClick={() => chooseFacet("personal")} type="button">My goals</button>
    </div> : null}
    <div hidden={showPersonal} inert={showPersonal}><AdminOfficialGoalsPanel /></div>
    {showPersonal ? <ActivityDogfoodProvider><ActivityRepositoryProvider><ProtectedPersonalAccess surfaceName="Goals"><GoalsPanel /></ProtectedPersonalAccess></ActivityRepositoryProvider></ActivityDogfoodProvider> : null}
  </>;
}
