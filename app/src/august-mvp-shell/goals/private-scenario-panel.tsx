"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getAgencyCalendarDate } from "../activity/agency-calendar";
import { useAgencyDateClock } from "../stats/agency-date-clock";
import { SCENARIO_METRICS, SCENARIO_WINDOWS, type ScenarioAssumption, type ScenarioWindow,
  scenarioWindow, type calculatePrivateScenario } from "./private-scenario";

type ScenarioResult = ReturnType<typeof calculatePrivateScenario> | { kind: "ready"; window: { start: string; end: string }; coverage: string };
type ScenarioRead = { version: number; today: string; savedAssumption: ScenarioAssumption | null;
  selectedWindow: ScenarioWindow; window: { start: string; end: string; monthCount: number };
  enteredDates: number; result: ScenarioResult };
type ScenarioDraft = Omit<ScenarioAssumption, "amount"> & { amount: number | "" | undefined };
const initial = (): ScenarioDraft => ({
  metric: "soldAllstateItems", amount: undefined,
  cadence: "MONTHLY_TOTAL", windowMonths: 1,
});
const format = (value: number, currency = false) => new Intl.NumberFormat("en-US", {
  maximumFractionDigits: currency ? 2 : 1, minimumFractionDigits: currency ? 2 : 0,
  style: currency ? "currency" : "decimal", ...(currency ? { currency: "USD" } : {}),
}).format(value);

export function PrivateScenarioPanel({ scopeKey, officialMonthlyItems }: {
  scopeKey: string; officialMonthlyItems: number | null | undefined;
}) {
  return <PrivateScenarioContent key={scopeKey} officialMonthlyItems={officialMonthlyItems} />;
}

function PrivateScenarioContent({ officialMonthlyItems }: { officialMonthlyItems: number | null | undefined }) {
  const agencyDay = getAgencyCalendarDate(useAgencyDateClock());
  const agencyMonth = agencyDay.slice(0, 7);
  const previousAgencyDay = useRef(agencyDay);
  const windowRequest = useRef(0);
  const [read, setRead] = useState<ScenarioRead | null>(null);
  const [draft, setDraft] = useState<ScenarioDraft>(initial);
  const [status, setStatus] = useState<"loading" | "ready" | "saving" | "unavailable">("loading");
  const [message, setMessage] = useState("");
  const load = useCallback(async (windowMonths?: ScenarioWindow, signal?: AbortSignal) => {
    const url = windowMonths ? `/api/private-goals?window=${windowMonths}` : "/api/private-goals";
    const response = await fetch(url, { credentials: "same-origin", cache: "no-store", signal });
    const body = await response.json();
    if (!response.ok || body.ok !== true) throw new Error(body.reason ?? "DATA_UNAVAILABLE");
    return body as ScenarioRead;
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    const request = ++windowRequest.current;
    void load(undefined, controller.signal).then((data) => {
      if (controller.signal.aborted || request !== windowRequest.current) return;
      setRead(data); setDraft(data.savedAssumption ?? initial()); setStatus("ready");
    }).catch(() => { if (!controller.signal.aborted && request === windowRequest.current) setStatus("unavailable"); });
    return () => { controller.abort(); windowRequest.current = request + 1; };
  }, [load]);
  const chooseWindow = useCallback(async (value: ScenarioWindow) => {
    const request = ++windowRequest.current;
    setDraft((current) => ({ ...current, windowMonths: value }));
    setRead(null);
    setStatus("loading"); setMessage("");
    try {
      const next = await load(value);
      if (request === windowRequest.current) { setRead(next); setStatus("ready"); }
    } catch { if (request === windowRequest.current) setStatus("unavailable"); }
  }, [load, setDraft, setRead, setStatus, setMessage]);
  useEffect(() => {
    if (previousAgencyDay.current === agencyDay) return;
    previousAgencyDay.current = agencyDay;
    void chooseWindow(draft.windowMonths);
  }, [agencyDay, chooseWindow, draft.windowMonths]);
  async function mutate(action: "SAVE" | "RESET") {
    if (!read || read.today !== agencyDay || status !== "ready") return;
    setStatus("saving"); setMessage("");
    try {
      const response = await fetch("/api/private-goals", { method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action, expectedVersion: read.version, ...(action === "SAVE" ? { assumption: effectiveDraft } : {}) }) });
      const body = await response.json();
      if (!response.ok || body.ok !== true) throw new Error(body.reason ?? "DATA_UNAVAILABLE");
      setRead(null);
      setStatus("loading");
      if (action === "RESET") setDraft(initial());
      try {
        const latest = await load(action === "SAVE" ? draft.windowMonths : 1);
        setRead(latest);
        setStatus("ready");
        setMessage(action === "SAVE" ? "Private assumption saved." : "Private assumption reset.");
      } catch {
        setStatus("unavailable");
        setMessage(action === "SAVE"
          ? "Private assumption saved. Latest calculation unavailable; retry the window read."
          : "Private assumption reset. Latest calculation unavailable; retry the window read.");
      }
    } catch (error) {
      setRead(null); setStatus("unavailable"); setMessage(error instanceof Error && error.message === "CONFLICT"
        ? "Your saved assumption changed. Refresh and review before saving again."
        : "The private change could not be confirmed. Your entries remain for review.");
    }
  }
  const exactWindow = scenarioWindow(agencyMonth, draft.windowMonths);
  const currentRead = read?.today === agencyDay ? read : null;
  const effectiveDraft = { ...draft, amount: draft.amount === undefined
    ? currentRead?.savedAssumption?.amount ?? officialMonthlyItems ?? "" : draft.amount };
  const readMatchesWindow = currentRead?.window.start === exactWindow.start && currentRead.window.end === exactWindow.end &&
    currentRead.selectedWindow === draft.windowMonths;
  const eligible = readMatchesWindow && currentRead.enteredDates >= 10 && status === "ready";
  const savedMatchesDraft = Boolean(currentRead?.savedAssumption &&
    JSON.stringify(currentRead.savedAssumption) === JSON.stringify(effectiveDraft) && readMatchesWindow);
  const selectedMetric = SCENARIO_METRICS.find((metric) => metric.field === draft.metric);
  const selectedCurrency = selectedMetric?.kind === "currency";
  const computed = savedMatchesDraft && currentRead?.result.kind === "computed" ? currentRead.result : null;
  return <section className="august-section goals-panel" aria-labelledby="private-scenario-heading">
    <div className="section-heading"><h2 id="private-scenario-heading">Private what-if scenario</h2>
      <p className="section-heading__summary">Only you can see this plan.</p></div>
    <div className="private-planning-control">
      <div className="scenario-history">
      <label className="activity-form-field">History
        <select value={draft.windowMonths} disabled={status === "saving"} onChange={(event) =>
          void chooseWindow(Number(event.target.value) as ScenarioWindow)}>
          {SCENARIO_WINDOWS.map((window) => <option key={window} value={window}>{window} month{window === 1 ? "" : "s"}</option>)}
        </select>
      </label>
      <div className="scenario-coverage"><strong>{readMatchesWindow ? `${currentRead.enteredDates} entered dates` : status === "loading" ? "Loading history" : "History unavailable"}</strong>
        <span>{exactWindow.start} – {exactWindow.end}</span></div>
      </div>
      {status === "loading" ? <p role="status">Reading your Activity and working calendar.</p> : null}
      {status === "unavailable" || status === "ready" && !readMatchesWindow ?
        <p className="scenario-status" role="alert">This history window is unavailable. {" "}
          <button className="august-button august-button--secondary" onClick={() => void chooseWindow(draft.windowMonths)} type="button">Retry window read</button></p> : null}
      {currentRead?.result.kind === "locked" ? <p className="scenario-status" role="status">Planning needs 10 entered dates. Choose a longer history window or add Activity.</p> : null}
      {currentRead?.result.kind === "protected" ? <p role="alert">Scenario protected: {currentRead.result.reason}.</p> : null}
      {currentRead?.result.kind === "protected" && "goalGap" in currentRead.result &&
        typeof currentRead.result.goalGap === "number" && typeof currentRead.result.startingActualThroughYesterday === "number" ?
        <p>{selectedMetric?.label} actuals through yesterday: {format(currentRead.result.startingActualThroughYesterday, selectedCurrency)}. Goal gap: {format(currentRead.result.goalGap, selectedCurrency)}.
          No eligible capacity remains from the beginning of today.</p> : null}
      <fieldset className="scenario-fields" disabled={!eligible}>
        <label className="activity-form-field">Metric
          <select value={draft.metric} onChange={(event) => setDraft({ ...draft, metric: event.target.value as ScenarioAssumption["metric"] })}>
            {SCENARIO_METRICS.map((metric) => <option key={metric.field} value={metric.field}>{metric.label}</option>)}
          </select>
        </label>
        <label className="activity-form-field">Amount
          <input type="number" min="0" step="any" value={effectiveDraft.amount}
            onChange={(event) => setDraft({ ...draft, amount: event.target.value === "" ? "" : Number(event.target.value) })} />
        </label>
        <label className="activity-form-field">Cadence
          <select value={draft.cadence} onChange={(event) => setDraft({ ...draft, cadence: event.target.value as ScenarioAssumption["cadence"] })}>
            <option value="MONTHLY_TOTAL">Monthly total</option><option value="PER_FULL_WORKDAY">Per full workday</option>
          </select>
        </label>
        <div className="scenario-actions">
        <button className="august-button august-button--primary" disabled={effectiveDraft.amount === "" || !Number.isFinite(effectiveDraft.amount)} type="button"
          onClick={() => void mutate("SAVE")}>Save private assumption</button>
        <button className="scenario-reset" disabled={!currentRead?.savedAssumption} type="button" onClick={() => void mutate("RESET")}>Reset</button>
        </div>
      </fieldset>
      <details className="scenario-details"><summary>Calculation details</summary>
        <p>Selected history: {exactWindow.start} through {exactWindow.end} ({exactWindow.monthCount} complete month{exactWindow.monthCount === 1 ? "" : "s"}).
          {readMatchesWindow ? ` Entered dates: ${currentRead.enteredDates} of 10 required.` : " Coverage unavailable until this exact window loads."}</p>
        {currentRead && "coverage" in currentRead.result && currentRead.result.coverage && typeof currentRead.result.coverage === "object" ?
          <p>History capacity: {format(currentRead.result.coverage.historyFullWorkdays)} full workdays across {currentRead.result.coverage.historyEligibleDates} eligible dates.
            Future capacity from the beginning of today: {format(currentRead.result.coverage.futureFullWorkdays)} full workdays across {currentRead.result.coverage.futureEligibleDates} eligible dates.</p> : null}
        <p>Private amounts do not change official goals or shared results. {officialMonthlyItems == null ? "No official monthly baseline is set." : `Official monthly baseline: ${format(officialMonthlyItems)} SAI.`}</p>
      </details>
      {message ? <p role="status">{message}</p> : null}
      {eligible && currentRead?.savedAssumption && !savedMatchesDraft ?
        <p role="status">Save this private assumption to recalculate its outputs.</p> : null}
    </div>
    {computed ? <div className="august-card">
      <h3>What it takes</h3>
      <p>{selectedMetric?.label} actuals through yesterday: {format(computed.startingActualThroughYesterday, selectedCurrency)}. Planned work from the beginning of today: {format(computed.plannedFromBeginningOfToday, selectedCurrency)}.</p>
      <ul>{computed.outputs.map((output) => {
        const metric = SCENARIO_METRICS.find((item) => item.field === output.metric)!;
        return <li key={output.metric}>{metric.label}: {output.kind === "computed"
          ? `${format(output.monthEnd, metric.kind === "currency")} projected month end (through yesterday ${format(output.actualThroughYesterday, metric.kind === "currency")}; historical detail coverage ${output.historyDetailCoverage} of ${computed.historyRows})`
          : `Unavailable (${output.reason}; historical detail coverage ${output.historyDetailCoverage} of ${computed.historyRows})`}</li>;
      })}</ul>
      <p>Historical pairs are descriptive. Each output uses a direct pooled pair from the selected window.</p>
    </div> : null}
  </section>;
}
