"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  B035_BASELINE_WINDOWS,
  B035_BLOCKED_SCOPE,
  B035_FOUNDATION_BOUNDARIES,
  B035_GOAL_METRICS,
  B035_LIFECYCLE_STATUS_VALUES,
  B035_PRODUCTION_CLASSIFICATIONS,
  B035_RECORD_CLASSES,
  B035_SOURCE_REFERENCES,
} from "./boundary";
import {
  emptyB035FoundationState,
  upsertOfficialGoalRecord,
  upsertPrivatePlanningTargetRecord,
  upsertRepFoundationRecord,
} from "./records";
import { getB035StorageNamespace, readB035FoundationState, writeB035FoundationState } from "./storage";
import type {
  B035BaselineWindow,
  B035GoalAuthorityContext,
  B035GoalMetric,
  B035LifecycleStatus,
  B035PersistedFoundationState,
  B035ProductionClassification,
} from "./types";

const defaultPeriodKey = "2026-06";

export function PersistedRepGoalFoundationClient() {
  const [state, setState] = useState<B035PersistedFoundationState>(
    emptyB035FoundationState,
  );
  const [message, setMessage] = useState("Local browser persistence has not loaded yet.");

  const [repIdentityReference, setRepIdentityReference] = useState("rep-foundation-001");
  const [displayName, setDisplayName] = useState("Example Rep");
  const [lifecycleStatus, setLifecycleStatus] =
    useState<B035LifecycleStatus>("PENDING");
  const [productionClassification, setProductionClassification] =
    useState<B035ProductionClassification>("PRODUCTION");
  const [repNotes, setRepNotes] = useState("Foundation record only; not identity mapping.");

  const [goalRepReference, setGoalRepReference] = useState("rep-foundation-001");
  const [goalPeriodKey, setGoalPeriodKey] = useState(defaultPeriodKey);
  const [goalMetric, setGoalMetric] = useState<B035GoalMetric>("SOLD_ALLSTATE_ITEMS");
  const [goalTargetValue, setGoalTargetValue] = useState("25");
  const [goalAuthorityContext, setGoalAuthorityContext] =
    useState<B035GoalAuthorityContext>("MANAGER_CONTROLLED_EXPECTATION");
  const [unresolvedGoal, setUnresolvedGoal] = useState(false);
  const [zeroValueGoal, setZeroValueGoal] = useState(false);
  const [goalNotes, setGoalNotes] = useState("Manager/admin-controlled expectation.");

  const [planningRepReference, setPlanningRepReference] =
    useState("rep-foundation-001");
  const [planningPeriodKey, setPlanningPeriodKey] = useState(defaultPeriodKey);
  const [planningMetric, setPlanningMetric] =
    useState<B035GoalMetric>("SOLD_ALLSTATE_ITEMS");
  const [planningTargetValue, setPlanningTargetValue] = useState("30");
  const [baselineWindow, setBaselineWindow] =
    useState<B035BaselineWindow>("LAST_30_DAYS");
  const [planningNotes, setPlanningNotes] = useState("Private, non-official planning value.");

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const loadedState = readB035FoundationState();
      setState(loadedState);
      setMessage("Loaded local browser persistence for this device and browser only.");
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const totals = useMemo(
    () => [
      { label: "Rep records", value: state.reps.length },
      { label: "Official goals", value: state.officialGoals.length },
      { label: "Private targets", value: state.planningTargets.length },
    ],
    [state],
  );

  function persist(nextState: B035PersistedFoundationState, nextMessage: string) {
    setState(writeB035FoundationState(nextState));
    setMessage(nextMessage);
  }

  function submitRep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const nextState = upsertRepFoundationRecord(state, {
        repIdentityReference,
        displayName,
        lifecycleStatus,
        productionClassification,
        notes: repNotes,
      });
      persist(nextState, "Saved rep foundation record locally. No production persistence was claimed.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save rep record.");
    }
  }

  function submitOfficialGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const nextState = upsertOfficialGoalRecord(state, {
        repIdentityReference: goalRepReference,
        periodKey: goalPeriodKey,
        metric: goalMetric,
        targetValue: Number(goalTargetValue),
        authorityContext: goalAuthorityContext,
        unresolvedGoal,
        zeroValueGoal,
        notes: goalNotes,
      });
      persist(
        nextState,
        "Saved official goal representation locally. This does not implement role enforcement.",
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save official goal.");
    }
  }

  function submitPlanningTarget(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const nextState = upsertPrivatePlanningTargetRecord(state, {
        repIdentityReference: planningRepReference,
        periodKey: planningPeriodKey,
        metric: planningMetric,
        targetValue: Number(planningTargetValue),
        baselineWindow,
        notes: planningNotes,
      });
      persist(
        nextState,
        "Saved private planning target locally. Official goals and operational truth were not mutated.",
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save planning target.");
    }
  }

  return (
    <main className="b035-shell">
      <section className="b035-hero" aria-labelledby="b035-title">
        <p className="shell__eyebrow">B035 persisted foundation</p>
        <h1 id="b035-title">First persisted rep and goal foundation</h1>
        <p>
          Local browser persistence for rep foundation records, lifecycle context,
          official goal records, and private planning target records. This surface
          is non-production and create/read/update only.
        </p>
        <div className="b035-hero__actions">
          <Link className="shell__link" href="/">
            Back to root
          </Link>
        </div>
      </section>

      <section className="b035-section" aria-label="B035 local state summary">
        <div className="b035-summary-grid">
          {totals.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </article>
          ))}
        </div>
        <p className="b035-message">{message}</p>
        <p className="b035-storage">Storage namespace: {getB035StorageNamespace()}</p>
      </section>

      <section className="b035-section" aria-labelledby="b035-boundaries">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Containment</p>
          <h2 id="b035-boundaries">Visible implementation boundaries</h2>
        </div>
        <div className="b035-boundary-grid">
          {B035_FOUNDATION_BOUNDARIES.map((boundary) => (
            <article key={boundary}>{boundary}</article>
          ))}
        </div>
      </section>

      <section className="b035-section b035-form-grid" aria-label="B035 create and update forms">
        <form onSubmit={submitRep} className="b035-form">
          <h2>Rep record</h2>
          <label>
            Rep identity reference
            <input value={repIdentityReference} onChange={(event) => setRepIdentityReference(event.target.value)} />
          </label>
          <label>
            Display name
            <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
          </label>
          <label>
            Lifecycle status
            <select value={lifecycleStatus} onChange={(event) => setLifecycleStatus(event.target.value as B035LifecycleStatus)}>
              {B035_LIFECYCLE_STATUS_VALUES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>
          <label>
            Production classification
            <select value={productionClassification} onChange={(event) => setProductionClassification(event.target.value as B035ProductionClassification)}>
              {B035_PRODUCTION_CLASSIFICATIONS.map((classification) => (
                <option key={classification} value={classification}>{classification}</option>
              ))}
            </select>
          </label>
          <label>
            Boundary note
            <textarea value={repNotes} onChange={(event) => setRepNotes(event.target.value)} />
          </label>
          <button type="submit">Create or update rep record</button>
        </form>

        <form onSubmit={submitOfficialGoal} className="b035-form">
          <h2>Official goal</h2>
          <label>
            Rep identity reference
            <input value={goalRepReference} onChange={(event) => setGoalRepReference(event.target.value)} />
          </label>
          <label>
            Period key
            <input value={goalPeriodKey} onChange={(event) => setGoalPeriodKey(event.target.value)} />
          </label>
          <label>
            Metric
            <select value={goalMetric} onChange={(event) => setGoalMetric(event.target.value as B035GoalMetric)}>
              {B035_GOAL_METRICS.map((metric) => (
                <option key={metric} value={metric}>{metric}</option>
              ))}
            </select>
          </label>
          <label>
            Target value
            <input type="number" min="0" value={goalTargetValue} onChange={(event) => setGoalTargetValue(event.target.value)} />
          </label>
          <label>
            Authority context
            <select value={goalAuthorityContext} onChange={(event) => setGoalAuthorityContext(event.target.value as B035GoalAuthorityContext)}>
              <option value="MANAGER_CONTROLLED_EXPECTATION">MANAGER_CONTROLLED_EXPECTATION</option>
              <option value="ADMIN_CONTROLLED_EXPECTATION">ADMIN_CONTROLLED_EXPECTATION</option>
            </select>
          </label>
          <label className="b035-checkbox">
            <input type="checkbox" checked={unresolvedGoal} onChange={(event) => setUnresolvedGoal(event.target.checked)} />
            Unresolved goal
          </label>
          <label className="b035-checkbox">
            <input type="checkbox" checked={zeroValueGoal} onChange={(event) => setZeroValueGoal(event.target.checked)} />
            Intentionally zero-valued goal
          </label>
          <label>
            Boundary note
            <textarea value={goalNotes} onChange={(event) => setGoalNotes(event.target.value)} />
          </label>
          <button type="submit">Create or update official goal</button>
        </form>

        <form onSubmit={submitPlanningTarget} className="b035-form">
          <h2>Private planning target</h2>
          <label>
            Rep identity reference
            <input value={planningRepReference} onChange={(event) => setPlanningRepReference(event.target.value)} />
          </label>
          <label>
            Period key
            <input value={planningPeriodKey} onChange={(event) => setPlanningPeriodKey(event.target.value)} />
          </label>
          <label>
            Metric
            <select value={planningMetric} onChange={(event) => setPlanningMetric(event.target.value as B035GoalMetric)}>
              {B035_GOAL_METRICS.map((metric) => (
                <option key={metric} value={metric}>{metric}</option>
              ))}
            </select>
          </label>
          <label>
            Target value
            <input type="number" min="0" value={planningTargetValue} onChange={(event) => setPlanningTargetValue(event.target.value)} />
          </label>
          <label>
            Baseline window
            <select value={baselineWindow} onChange={(event) => setBaselineWindow(event.target.value as B035BaselineWindow)}>
              {B035_BASELINE_WINDOWS.map((windowValue) => (
                <option key={windowValue} value={windowValue}>{windowValue}</option>
              ))}
            </select>
          </label>
          <label>
            Boundary note
            <textarea value={planningNotes} onChange={(event) => setPlanningNotes(event.target.value)} />
          </label>
          <button type="submit">Create or update private target</button>
        </form>
      </section>

      <section className="b035-section" aria-labelledby="b035-records">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Read model</p>
          <h2 id="b035-records">Local records</h2>
        </div>
        <div className="b035-record-grid">
          <RecordColumn title="Rep records" records={state.reps} empty="No local rep records yet." />
          <RecordColumn title="Official goals" records={state.officialGoals} empty="No local official goals yet." />
          <RecordColumn title="Private planning targets" records={state.planningTargets} empty="No local planning targets yet." />
        </div>
      </section>

      <section className="b035-section" aria-labelledby="b035-sources">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Source routed</p>
          <h2 id="b035-sources">Artifact classes and blocked scope</h2>
        </div>
        <div className="b035-two-column">
          <article>
            <h3>Allowed artifact classes</h3>
            <ul>
              {B035_RECORD_CLASSES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Blocked files and classes</h3>
            <ul>
              {B035_BLOCKED_SCOPE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
        <div className="b035-source-list">
          {B035_SOURCE_REFERENCES.map((source) => (
            <code key={source}>{source}</code>
          ))}
        </div>
      </section>
    </main>
  );
}

function RecordColumn<T extends { id: string }>(props: {
  title: string;
  records: readonly T[];
  empty: string;
}) {
  return (
    <article className="b035-record-column">
      <h3>{props.title}</h3>
      {props.records.length === 0 ? (
        <p>{props.empty}</p>
      ) : (
        <div className="b035-record-stack">
          {props.records.map((record) => (
            <pre key={record.id}>{JSON.stringify(record, null, 2)}</pre>
          ))}
        </div>
      )}
    </article>
  );
}
