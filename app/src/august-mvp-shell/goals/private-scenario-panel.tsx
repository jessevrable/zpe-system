"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SCENARIO_METRICS, SCENARIO_WINDOWS, type ScenarioAssumption, type ScenarioWindow,
  type calculatePrivateScenario } from "./private-scenario";

type ScenarioResult = ReturnType<typeof calculatePrivateScenario> | { kind: "ready"; window: { start: string; end: string }; coverage: string };
type ScenarioRead = { version: number; savedAssumption: ScenarioAssumption | null;
  selectedWindow: ScenarioWindow; window: { start: string; end: string; monthCount: number };
  enteredDates: number; result: ScenarioResult };
type ScenarioDraft = Omit<ScenarioAssumption, "amount"> & { amount: number | "" };
const initial = (officialMonthlyItems: number | null | undefined): ScenarioDraft => ({
  metric: "soldAllstateItems", amount: officialMonthlyItems ?? "",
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
  const baselineAtMount = useRef(officialMonthlyItems);
  const windowRequest = useRef(0);
  const [read, setRead] = useState<ScenarioRead | null>(null);
  const [draft, setDraft] = useState<ScenarioDraft>(() => initial(officialMonthlyItems));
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
      setRead(data); setDraft(data.savedAssumption ?? initial(baselineAtMount.current)); setStatus("ready");
    }).catch(() => { if (!controller.signal.aborted && request === windowRequest.current) setStatus("unavailable"); });
    return () => { controller.abort(); windowRequest.current++; };
  }, [load]);
  async function chooseWindow(value: ScenarioWindow) {
    const request = ++windowRequest.current;
    setDraft((current) => ({ ...current, windowMonths: value }));
    setStatus("loading"); setMessage("");
    try {
      const next = await load(value);
      if (request === windowRequest.current) { setRead(next); setStatus("ready"); }
    } catch { if (request === windowRequest.current) setStatus("unavailable"); }
  }
  async function mutate(action: "SAVE" | "RESET") {
    if (!read || status !== "ready") return;
    setStatus("saving"); setMessage("");
    try {
      const response = await fetch("/api/private-goals", { method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action, expectedVersion: read.version, ...(action === "SAVE" ? { assumption: draft } : {}) }) });
      const body = await response.json();
      if (!response.ok || body.ok !== true) throw new Error(body.reason ?? "DATA_UNAVAILABLE");
      const latest = await load(action === "SAVE" ? draft.windowMonths : 1);
      setRead(latest); if (action === "RESET") setDraft(initial(officialMonthlyItems));
      setStatus("ready"); setMessage(action === "SAVE" ? "Private assumption saved." : "Private assumption reset.");
    } catch (error) {
      setStatus("ready"); setMessage(error instanceof Error && error.message === "CONFLICT"
        ? "Your saved assumption changed. Refresh and review before saving again."
        : "The private change could not be confirmed. Your entries remain for review.");
    }
  }
  const eligible = read && read.enteredDates >= 10 && status === "ready";
  const savedMatchesDraft = Boolean(read?.savedAssumption &&
    JSON.stringify(read.savedAssumption) === JSON.stringify(draft) && read.selectedWindow === draft.windowMonths);
  return <section className="august-section goals-panel" aria-labelledby="private-scenario-heading">
    <div className="section-heading"><h2 id="private-scenario-heading">Private what-if scenario</h2>
      <p className="section-heading__summary">Your own Rep only. This assumption does not change official goals or shared results.</p></div>
    <div className="private-planning-control">
      <label className="activity-form-field">Previous complete months
        <select value={draft.windowMonths} disabled={status === "saving"} onChange={(event) =>
          void chooseWindow(Number(event.target.value) as ScenarioWindow)}>
          {SCENARIO_WINDOWS.map((window) => <option key={window} value={window}>{window} month{window === 1 ? "" : "s"}</option>)}
        </select>
      </label>
      {read ? <p>Selected history: {read.window.start} through {read.window.end}. Entered dates: {read.enteredDates} of 10 required.</p> : null}
      {status === "loading" ? <p role="status">Reading your Activity and working calendar.</p> : null}
      {status === "unavailable" ? <p role="alert">Your private scenario is unavailable. No assumptions were changed.</p> : null}
      {read?.result.kind === "locked" ? <p role="status">Add positive Activity on at least ten distinct dates in this exact history window to unlock planning.</p> : null}
      {read?.result.kind === "protected" ? <p role="alert">Scenario protected: {read.result.reason}.</p> : null}
      {read && "coverage" in read.result && typeof read.result.coverage === "object" ?
        <p>History capacity: {format(read.result.coverage.historyFullWorkdays)} full workdays across {read.result.coverage.historyEligibleDates} eligible dates.
          Future capacity from the beginning of today: {format(read.result.coverage.futureFullWorkdays)} full workdays across {read.result.coverage.futureEligibleDates} eligible dates.</p> : null}
      {read && !read.savedAssumption ? <p>{officialMonthlyItems == null
        ? "Official goal baseline unavailable. Enter a private amount to plan."
        : `Official goal baseline: ${format(officialMonthlyItems)} SAI. Enter a private amount to plan.`}</p> : null}
      <fieldset disabled={!eligible}>
        <label className="activity-form-field">One tracked metric
          <select value={draft.metric} onChange={(event) => setDraft({ ...draft, metric: event.target.value as ScenarioAssumption["metric"] })}>
            {SCENARIO_METRICS.map((metric) => <option key={metric.field} value={metric.field}>{metric.label}</option>)}
          </select>
        </label>
        <label className="activity-form-field">Amount
          <input type="number" min="0" max="1000000" step="any" value={draft.amount}
            onChange={(event) => setDraft({ ...draft, amount: event.target.value === "" ? "" : Number(event.target.value) })} />
        </label>
        <label className="activity-form-field">Cadence
          <select value={draft.cadence} onChange={(event) => setDraft({ ...draft, cadence: event.target.value as ScenarioAssumption["cadence"] })}>
            <option value="MONTHLY_TOTAL">Monthly total</option><option value="PER_FULL_WORKDAY">Per full workday</option>
          </select>
        </label>
        <button disabled={draft.amount === "" || !Number.isFinite(draft.amount)} type="button"
          onClick={() => void mutate("SAVE")}>Save private assumption</button>
        <button disabled={!read?.savedAssumption} type="button" onClick={() => void mutate("RESET")}>Reset</button>
      </fieldset>
      {message ? <p role="status">{message}</p> : null}
      {eligible && read?.savedAssumption && !savedMatchesDraft ?
        <p role="status">Save this private assumption to recalculate its outputs.</p> : null}
    </div>
    {savedMatchesDraft && read?.result.kind === "computed" ? <div className="august-card">
      <h3>What it takes</h3>
      <p>Actuals through yesterday: {format(read.result.startingActualThroughYesterday)}. Planned work from the beginning of today: {format(read.result.plannedFromBeginningOfToday)}.</p>
      <ul>{read.result.outputs.map((output) => {
        const metric = SCENARIO_METRICS.find((item) => item.field === output.metric)!;
        return <li key={output.metric}>{metric.label}: {output.kind === "computed"
          ? `${format(output.monthEnd, metric.kind === "currency")} projected month end (through yesterday ${format(output.actualThroughYesterday, metric.kind === "currency")})`
          : `Unavailable (${output.reason}; historical detail coverage ${output.historyDetailCoverage})`}</li>;
      })}</ul>
      <p>Historical pairs are descriptive. Each output uses a direct pooled pair from the selected window.</p>
    </div> : null}
  </section>;
}
