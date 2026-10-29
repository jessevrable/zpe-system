"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { ActivityRowValues } from "../activity/types";
import { getPersonalValueLabel } from "./activity-read-state";
import { getDateKey } from "./periods";
import { formatStatsDate, formatStatsDateText, formatStatsMonth, formatStatsRangeLabel, formatStatsSavedAt } from "./date-display";
import type {
  ReportAnalysisField, ReportComparison, ReportFormat, ReportOutcome,
  ReportProductionField, ReportStat, ReportStats,
} from "./report-stats-types";
import type { RepStatsValue } from "./types";

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const rate = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const capacity = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 });
export function formatReportNumber(value: number, format: ReportFormat): string {
  return format === "currency" ? money.format(value) : format === "whole" ? whole.format(value)
    : rate.format(value) + (format === "percent" ? "%" : "");
}
export function formatReportValue(value: RepStatsValue<number>, format: ReportFormat): string {
  return value.kind === "computed" ? formatReportNumber(value.value, format) : getPersonalValueLabel(value);
}
function WeeklyRangeLabel({ label }: { label: string }) {
  const [start, end] = formatStatsRangeLabel(label).split(" to ");
  return <><span style={{ whiteSpace: "nowrap" }}>{start}</span>{end && <> to <span style={{ whiteSpace: "nowrap" }}>{end}</span></>}</>;
}
export type ReportParameters = {
  field: ReportAnalysisField; threshold: string; outcome: ReportOutcome; nextWeekday: boolean;
  concentrationField: ReportProductionField; concentrationStart: string; concentrationEnd: string;
};
export const defaultReportParameters: ReportParameters = {
  field: "calls", threshold: "", outcome: "quotesPer100Calls", nextWeekday: false,
  concentrationField: "soldAllstateItems", concentrationStart: "", concentrationEnd: "",
};
export type ReportBenchmark = {
  goal: RepStatsValue<number>; actual: RepStatsValue<number>; attainment: RepStatsValue<number>;
  remaining: RepStatsValue<number>; projection?: RepStatsValue<number>;
};

function CalculationTip({ label, children }: { label: string; children: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ left: 16, top: 16 });
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && button.current?.parentElement?.contains(event.target)) return;
      setOpen(false);
    };
    window.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", dismiss);
    return () => { window.removeEventListener("scroll", dismiss, true); window.removeEventListener("resize", dismiss); };
  }, [open]);
  const show = () => {
    const rect = button.current?.getBoundingClientRect();
    if (rect) setPosition({ left: Math.max(12, Math.min(rect.left, window.innerWidth - Math.min(352, window.innerWidth - 24) - 12)),
      top: Math.max(12, Math.min(rect.bottom + 8, window.innerHeight - Math.min(280, window.innerHeight / 2) - 12)) });
    setOpen(true);
  };
  return <span className="report-info" onMouseEnter={show}
    onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setOpen(false); }}>
    <button ref={button} type="button" aria-label={label + " calculation"} aria-describedby={open ? id : undefined}
      onFocus={show} onBlur={() => setOpen(false)} onClick={show}
      onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>i</button>
    {open ? <span id={id} role="tooltip" style={position}>{typeof children === "string" ? formatStatsDateText(children) : children}</span> : null}
  </span>;
}

function ReportStatRow({ stat, window }: { stat: ReportStat; window: string }) {
  return <div className="report-stat-row" data-report-stat={stat.id}>
    <dt>{stat.label}<CalculationTip label={stat.label}>{formatStatsDateText(stat.formula + ". " + stat.inputs + ". " + window + ". " + stat.value.detail)}</CalculationTip></dt>
    <dd>{formatReportValue(stat.value, stat.format)}</dd>
  </div>;
}

function Benchmark({ value, monthKey }: { value: ReportBenchmark; monthKey: string }) {
  const fields: [string, RepStatsValue<number>, ReportFormat][] = [
    ["Official goal", value.goal, "whole"], ["Current SAI", value.actual, "whole"],
    ["Attainment", value.attainment, "percent"], ["Remaining", value.remaining, "whole"],
  ];
  if (value.projection) fields.push(["Projected finish", value.projection, "rate"]);
  return <div className="report-goal">
    <div className="report-subheading"><h3 id="rep-stats-goal-title">Monthly SAI</h3><span>{formatStatsMonth(monthKey)}</span>
      <CalculationTip label="Monthly SAI benchmark">{"The selected month's dated official SAI goal. Attainment = 100 × SAI / positive goal. Remaining = max(goal − SAI, 0). " +
        (value.projection ? "Current-month projected finish = saved SAI / elapsed scheduled capacity × planned monthly capacity. " + value.projection.detail
          : "Completed months show final actuals and their historical goal; no forecast is assigned retrospectively.")}</CalculationTip></div>
    <dl className="report-goal-values" data-monthly-benchmark>{fields.map(([label, result, format]) => <div key={label}>
      <dt>{label}</dt><dd>{formatReportValue(result, format)}</dd>
    </div>)}</dl>
  </div>;
}

function DailyPerformance({ report }: { report: ReportStats }) {
  const [field, setField] = useState<keyof ActivityRowValues>("calls");
  const metric = report.primary.find((item) => item.field === field) ?? report.primary[0];
  const max = Math.max(1, ...report.daily.map((day) => day.values[field]));
  const showDaily = report.totals.kind === "computed";
  return <section className="report-section report-section--full" aria-labelledby="report-daily-title" data-report-section="daily">
    <div className="report-section-heading"><h2 id="report-daily-title">Daily performance</h2>
      <label className="report-inline-control">Metric<select aria-label="Daily chart metric" value={field}
        onChange={(event) => setField(event.target.value as keyof ActivityRowValues)}>
        {report.primary.map((item) => <option key={item.field} value={item.field}>{item.label}</option>)}
      </select></label></div>
    {showDaily ? <div className="report-chart" data-report-chart role="img" aria-label={metric.label + " by date; unentered inputs count as zero"}>
      <div className="report-chart-scale"><span>{formatReportNumber(max, metric.format)}</span><span>0</span></div>
      <div className="report-chart-bars">{report.daily.map((day, index) => <div className="report-chart-day" key={day.date}>
        <div className="report-chart-track"><span className={day.entered ? "report-chart-bar" : "report-chart-bar report-chart-bar--unentered"}
          style={{ height: `${day.values[field] / max * 100}%` }}
          title={`${formatStatsDate(day.date)}: ${formatReportNumber(day.values[field], metric.format)}; ${day.entered ? "entered date" : "unentered, statistical zero"}${day.weight === undefined ? "" : "; capacity " + capacity.format(day.weight)}`} /></div>
        <span className="report-chart-date">{index === 0 || index === report.daily.length - 1 || Number(day.date.slice(-2)) % 7 === 0 ? Number(day.date.slice(-2)) : ""}</span>
      </div>)}</div>
    </div> : <p role="status" className="report-status">{report.totals.detail}</p>}
    <div className="report-table-wrap"><table className="report-table report-distribution-table">
      <caption>Average and entered-day distribution</caption><thead><tr><th scope="col">Metric</th><th scope="col">Per scheduled day</th><th scope="col">Median entered day</th><th scope="col">Best entered day</th><th scope="col">Date</th></tr></thead>
      <tbody>{report.primary.map((item) => <tr key={item.field}>
        <th scope="row">{item.label}</th><td>{formatReportValue(item.average, item.format === "currency" ? "currency" : "rate")}</td>
        <td>{formatReportValue(item.median, item.format === "currency" ? "currency" : "rate")}</td>
        <td>{formatReportValue(item.best.value, item.format)}</td>
        <td>{item.best.dates.length ? <span title={item.best.dates.map(formatStatsDate).join("; ")}>{formatStatsDate(item.best.dates[0])}{item.best.dates.length > 1 ? ` +${item.best.dates.length - 1} tied` : ""}</span> : "—"}</td>
      </tr>)}</tbody>
    </table></div>
    <div className="report-table-wrap"><table className="report-table report-weekly-table">
      <caption>Weekly breakdown · totals and scheduled-day averages<CalculationTip label="Weekly breakdown">Monday–Sunday intervals clipped to this report. Each daily average divides that week&apos;s total by its own elapsed weighted capacity; the final column shows that capacity in 8-hour day equivalents.</CalculationTip></caption><thead><tr><th scope="col">Week</th>
        {report.primary.map((item) => <th scope="col" key={item.field}>{item.label}</th>)}<th scope="col">Day equivalents</th>
      </tr></thead><tbody>{report.weekly.map((week) => <tr key={week.period.key}>
        <th scope="row"><WeeklyRangeLabel label={week.period.rangeLabel} /></th>{report.primary.map((item) => {
          const average = week.averages.find((value) => value.field === item.field)?.value;
          return <td key={item.field} data-weekly-metric={item.field}>
            <strong>{week.totals.kind === "computed" ? formatReportNumber(week.totals.value[item.field], item.format) : getPersonalValueLabel(week.totals)}</strong>
            <span className="report-week-average">{average ? formatReportValue(average, item.format === "currency" ? "currency" : "rate") : "Unavailable"} / day</span>
          </td>;
        })}<td>{week.capacity.kind === "computed" ? capacity.format(week.capacity.value.elapsedWorkdays) : getPersonalValueLabel(week.capacity)}</td>
      </tr>)}</tbody></table></div>
    <details className="report-details"><summary>Daily values and reporting dates</summary>
      <div className="report-table-wrap"><table className="report-table report-daily-table"><thead><tr><th scope="col">Date</th><th scope="col">Reporting</th>
        {report.primary.map((item) => <th scope="col" key={item.field}>{item.label}</th>)}<th scope="col">Day equivalents</th>
      </tr></thead><tbody>{showDaily ? report.daily.map((day) => <tr key={day.date}>
        <th scope="row">{formatStatsDate(day.date)}</th><td>{day.entered ? "Entered" : "Unentered"}</td>{report.primary.map((item) => <td key={item.field}>{formatReportNumber(day.values[item.field], item.format)}</td>)}
        <td>{day.weight === undefined ? "Unavailable" : capacity.format(day.weight)}</td>
      </tr>) : <tr><td colSpan={report.primary.length + 3}>{report.totals.detail}</td></tr>}</tbody></table></div>
    </details>
  </section>;
}

const outcomeOptions: readonly [ReportOutcome, string][] = [["quotesPer100Calls", "Quotes / 100 calls"], ["quotesPerDate", "Quotes / sampled date"],
  ["policiesPerDate", "Policies / sampled date"], ["productionIncidence", "Dates with sold policies (%)"], ["saiPerDate", "SAI / sampled date"], ["premiumPerDate", "Premium / sampled date"]];
const productionOptions: readonly [ReportProductionField, string][] = [["soldAllstateItems", "SAI"], ["soldNonAllstateItems", "Non-SAI"],
  ["items", "Total items"], ["soldPolicies", "Sold policies"], ["premium", "Total premium"], ["soldAllstatePremium", "Allstate premium"],
  ["soldNonAllstatePremium", "Non-Allstate premium"], ["totalHouseholdsSold", "Households"], ["bundledHouseholds", "Bundled households"]];
function Patterns({ report, comparison, parameters, onParametersChange }: {
  report: ReportStats; comparison: ReportComparison; parameters: ReportParameters; onParametersChange: (value: ReportParameters) => void;
}) {
  const change = <K extends keyof ReportParameters>(key: K, value: ReportParameters[K]) => onParametersChange({ ...parameters, [key]: value });
  const start = getDateKey(report.period.startsAt), end = getDateKey(report.period.endsAt);
  const halves = report.halves;
  return <section className="report-section report-section--full" aria-labelledby="report-pattern-title" data-report-section="patterns">
    <div className="report-section-heading"><h2 id="report-pattern-title">Comparisons &amp; patterns</h2><span className="report-muted">Recorded relationships</span></div>
    <div className="report-comparison-windows"><strong>{formatStatsRangeLabel(comparison.current.period.rangeLabel)}</strong><span>compared with</span><strong>{formatStatsRangeLabel(comparison.prior.period.rangeLabel)}</strong>
      <CalculationTip label="Period comparison">{"Current unfinished months compare with the prior month through the matching day-of-month, capped at that month's end. Completed months compare full months. Percent change = 100 × (current − prior) / positive prior. " +
        comparison.current.coverage.label + "; prior: " + comparison.prior.coverage.label + ". Current capacity: " + (comparison.current.capacity.kind === "computed" ? capacity.format(comparison.current.capacity.value.elapsedWorkdays) : comparison.current.capacity.label) + "; prior capacity: " + (comparison.prior.capacity.kind === "computed" ? capacity.format(comparison.prior.capacity.value.elapsedWorkdays) : comparison.prior.capacity.label)}</CalculationTip>
    </div>
    <div className="report-table-wrap"><table className="report-table report-comparison-table"><thead><tr><th scope="col">Metric</th><th scope="col">This total</th><th scope="col">Prior total</th><th scope="col">This / day</th><th scope="col">Prior / day</th><th scope="col">Change</th><th scope="col">% change</th></tr></thead>
      <tbody>{comparison.metrics.map((item) => {
        const currentAverage = comparison.current.averages.find((value) => value.field === item.field)?.value;
        const priorAverage = comparison.prior.averages.find((value) => value.field === item.field)?.value;
        const averageFormat = item.format === "currency" ? "currency" : "rate";
        return <tr key={item.field}><th scope="row">{item.label}</th><td>{formatReportValue(item.current, item.format)}</td><td>{formatReportValue(item.prior, item.format)}</td>
          <td>{currentAverage ? formatReportValue(currentAverage, averageFormat) : "Unavailable"}</td><td>{priorAverage ? formatReportValue(priorAverage, averageFormat) : "Unavailable"}</td>
          <td>{formatReportValue(item.delta, item.format)}</td><td>{formatReportValue(item.percentChange, "percent")}</td></tr>;
      })}</tbody>
    </table></div>
    <div className="report-table-wrap"><table className="report-table"><caption>First half / second half</caption>
      <thead><tr><th scope="col">Metric</th>{halves.map((half) => <th scope="col" colSpan={2} key={half.period.key}>{formatStatsRangeLabel(half.period.rangeLabel)}</th>)}</tr>
        <tr><th scope="col">Totals and weighted daily averages</th>{halves.map((half) => <ColumnPair key={half.period.key} />)}</tr></thead>
      <tbody>{report.primary.map((item) => <tr key={item.field}><th scope="row">{item.label}</th>{halves.map((half) => {
        const avg = half.averages.find((value) => value.field === item.field)?.value;
        return <ValuePair key={half.period.key} total={half.totals.kind === "computed" ? formatReportNumber(half.totals.value[item.field], item.format) : getPersonalValueLabel(half.totals)}
          average={avg ? formatReportValue(avg, item.format === "currency" ? "currency" : "rate") : "Unavailable"} />;
      })}</tr>)}</tbody>
    </table></div>
    <div className="report-analysis-grid">
      <div className="report-analysis-panel"><h3>High / low activity</h3>
        <div className="report-analysis-controls">
          <label>Activity metric<select aria-label="Comparison metric" value={parameters.field} onChange={(event) => change("field", event.target.value as ReportAnalysisField)}>
            <option value="calls">Calls</option><option value="talkTimeMinutes">Talk minutes</option><option value="policyQuotes">Quotes</option></select></label>
          <label>Threshold<input type="number" min="0" step="any" aria-label="Threshold" placeholder="Choose a value" value={parameters.threshold} onChange={(event) => change("threshold", event.target.value)} /></label>
          <label className="report-control-wide">Outcome<select aria-label="Comparison outcome" value={parameters.outcome} onChange={(event) => change("outcome", event.target.value as ReportOutcome)}>
            {outcomeOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label className="report-checkbox"><input type="checkbox" checked={parameters.nextWeekday} onChange={(event) => change("nextWeekday", event.target.checked)} />Next weekday outcome</label>
        </div>
        {report.analysis?.kind === "computed" ? <div className="report-analysis-results">
          <dl>{[report.analysis.high, report.analysis.low].map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{formatReportValue(group.outcome.value, group.outcome.format)}</dd>
            <span>{group.dateCount} sampled dates · {group.enteredCount} entered</span>
            <CalculationTip label={group.label + " sample"}>{group.outcome.formula + ". " + group.outcome.inputs + ". Sample dates: " + group.dates.map(formatStatsDate).join("; ") + ". Outcome dates entered: " + group.outcomeEnteredCount + ". " + report.analysis!.detail}</CalculationTip>
          </div>)}</dl>
          <small>{report.analysis.sampleCount} {parameters.nextWeekday ? "included pairs" : "sampled dates"}{parameters.nextWeekday ? ` · ${report.analysis.excludedPairs} outside-period pairs excluded` : ""}</small>
        </div> : <p className="report-control-note">{report.analysis?.kind === "protected" ? report.analysis.detail : "Choose a threshold to compare activity groups."}</p>}
        <p className="report-footnote">Analysis control, not a goal. Associations do not establish cause.</p>
      </div>
      <div className="report-analysis-panel"><h3>Selected production window</h3>
        <div className="report-analysis-controls">
          <label className="report-control-wide">Production metric<select aria-label="Production metric" value={parameters.concentrationField} onChange={(event) => change("concentrationField", event.target.value as ReportProductionField)}>
            {productionOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label>From<input type="date" min={start} max={end} aria-label="Interval start" value={parameters.concentrationStart} onChange={(event) => change("concentrationStart", event.target.value)} /></label>
          <label>Through<input type="date" min={start} max={end} aria-label="Interval end" value={parameters.concentrationEnd} onChange={(event) => change("concentrationEnd", event.target.value)} /></label>
        </div>
        {report.concentration ? <dl className="report-concentration-result"><ReportStatRow stat={report.concentration} window={report.period.rangeLabel} /></dl>
          : <p className="report-control-note">Choose an interval to see its share of this period.</p>}
        <p className="report-footnote">Manually selected dates; no automatic “best window.”</p>
      </div>
    </div>
  </section>;
}
function ColumnPair() { return <><th scope="col">Total</th><th scope="col">/ scheduled day</th></>; }
function ValuePair({ total, average }: { total: string; average: string }) { return <><td>{total}</td><td>{average}</td></>; }

export function ReportStatsView({ report, comparison, benchmark, monthKey, parameters = defaultReportParameters,
  onParametersChange = () => {}, goalNotice, onRetryCalendar }: {
  report: ReportStats; comparison: ReportComparison; benchmark: ReportBenchmark; monthKey: string;
  parameters?: ReportParameters; onParametersChange?: (value: ReportParameters) => void;
  goalNotice?: ReactNode; onRetryCalendar?: () => void;
}) {
  const stats = report.sections.flatMap((section) => section.stats);
  return <div className="report-stats-content">
    <section className="report-section report-section--full report-primary" aria-labelledby="report-primary-title" data-report-section="primary">
      <div className="report-section-heading"><h2 id="report-primary-title">Activity &amp; production</h2><span className="report-coverage">{report.coverage.label}
        <CalculationTip label="Reporting coverage">{report.coverage.detail + " " + (report.capacity.kind === "computed" ? capacity.format(report.capacity.value.elapsedWorkdays) + " elapsed 8-hour day equivalents. " : report.capacity.detail) + "Unentered inputs count as zero after a successful read; reporting coverage is not attendance."}</CalculationTip></span></div>
      {report.totals.kind === "protected" ? <p className="report-status" role="status">{report.totals.detail}</p> : null}
      <div className="report-primary-grid">{report.primary.map((item) => <article className="report-primary-card" data-report-primary={item.field} key={item.field}>
        <h3>{item.label}<CalculationTip label={item.label + " daily average"}>{"Period total / all elapsed weighted scheduled days. Working hours / 8; blank Activity does not remove capacity. " + formatStatsRangeLabel(report.period.rangeLabel) + ". " + formatStatsDateText(item.average.detail)}</CalculationTip></h3>
        <strong>{formatReportValue(item.average, item.format === "currency" ? "currency" : "rate")}</strong><span className="report-primary-unit">/ scheduled day</span>
        <div className="report-primary-total"><b>{formatReportValue(item.total, item.format)}</b><span>total</span></div>
      </article>)}</div>
      {report.capacity.kind === "protected" ? <p className="report-status" role="status">Calendar capacity {report.capacity.label.toLowerCase()}.{onRetryCalendar ? <button type="button" onClick={onRetryCalendar}>Retry calendar</button> : null}</p> : null}
      <Benchmark value={benchmark} monthKey={monthKey} />{goalNotice}
    </section>
    <div className="report-ratio-sections">{report.sections.map((section) => <section className="report-section" key={section.id} aria-labelledby={`report-${section.id}-title`} data-report-section={section.id}>
      <div className="report-section-heading"><h2 id={`report-${section.id}-title`}>{section.label}</h2></div>
      <dl className="report-stat-list">{section.stats.map((stat) => <ReportStatRow key={stat.id} stat={stat} window={report.period.rangeLabel} />)}</dl>
    </section>)}</div>
    <DailyPerformance report={report} />
    <Patterns report={report} comparison={comparison} parameters={parameters} onParametersChange={onParametersChange} />
    <section className="report-section report-section--full" aria-labelledby="report-evidence-title" data-report-section="evidence">
      <div className="report-section-heading"><h2 id="report-evidence-title">Calculations &amp; source evidence</h2></div>
      <dl className="report-evidence-summary"><div><dt>Window</dt><dd>{formatStatsRangeLabel(report.period.rangeLabel)}</dd></div><div><dt>Elapsed capacity</dt><dd>{report.capacity.kind === "computed" ? capacity.format(report.capacity.value.elapsedWorkdays) + " day equivalents" : report.capacity.label}</dd></div>
        <div><dt>Activity read</dt><dd>{report.totals.kind === "computed" ? report.totals.productionActivityTruthSlice ? "Saved Activity" : "Local preview" : getPersonalValueLabel(report.totals)}</dd></div></dl>
      <details className="report-details"><summary>Formulas and pooled inputs</summary>
        <p className="report-footnote">Unentered Activity contributes zero. Ratios use pooled totals; zero denominators are unavailable. Reporting coverage and calendar capacity are separate.</p>
        <dl className="report-methods">
          <div><dt>Totals and daily averages</dt><dd>Sum accepted values in the displayed window. Average = total / elapsed capacity S. Each eligible date contributes working hours / 8, including unentered dates. S = {report.capacity.kind === "computed" ? capacity.format(report.capacity.value.elapsedWorkdays) : report.capacity.label}.</dd></div>
          <div><dt>Median and best entered day</dt><dd>Use the {report.coverage.enteredDates ?? "unavailable number of"} positive-Activity dates, with a blank metric on those dates counted as zero. Sort for the median; use the middle value or mean of the two middle values. Best = the named metric&apos;s maximum; all tied dates appear below.</dd></div>
          <div><dt>Weekly and half-month windows</dt><dd>Monday–Sunday weeks are clipped to this report. Halves are dates 1–15 and 16–month-end, through arrived dates only. Every average uses that interval&apos;s own weighted capacity.</dd></div>
          <div><dt>Prior-period change</dt><dd>Change = this total − prior total. Percent change = 100 × change / positive prior total. Current MTD compares matching prior MTD; completed months compare full months. Unequal capacities remain visible through each period&apos;s daily average.</dd></div>
          <div><dt>Exploratory date population</dt><dd>{report.analysis?.detail ?? "Arrived positive-capacity dates plus positive accepted Activity outside that schedule. Missing inputs within this population are zero. Unused weekends, holidays, full OOO and future dates do not become low samples."} High ≥ the selected threshold; low &lt; it. Group ratios pool sums; outcomes per sampled date divide by group date count, not weighted workdays.</dd></div>
          <div><dt>Next weekday and selected interval</dt><dd>Next-weekday pairing is literal Monday–Friday, including Friday to Monday; an outcome outside the arrived report window is excluded. Selected-window share = 100 × the selected metric within chosen dates / its positive whole-period total.</dd></div>
        </dl>
        <div className="report-table-wrap"><table className="report-table report-evidence-table"><thead><tr><th scope="col">Metric</th><th scope="col">Formula</th><th scope="col">Inputs / protection</th></tr></thead>
          <tbody>{stats.map((stat) => <tr key={stat.id}><th scope="row">{stat.label}</th><td>{stat.formula}</td><td>{formatStatsDateText(stat.inputs)}. {formatStatsDateText(stat.value.detail)}</td></tr>)}</tbody>
        </table></div>
      </details>
      <details className="report-details"><summary>Entered-day samples and source dates</summary>
        <p className="report-footnote">Median and best-day samples use dates with positive accepted Activity. A blank metric on an entered date is zero; zero-only or absent rows do not become entered dates.</p>
        <dl className="report-best-dates">{report.primary.map((item) => <div key={item.field}><dt>{item.label} · best date{item.best.dates.length === 1 ? "" : "s"}</dt><dd>{item.best.dates.length ? item.best.dates.map(formatStatsDate).join("; ") : "No entered sample"}</dd></div>)}</dl>
        <ul className="report-source-dates">{report.rows.map((row) => <li key={row.id}><time dateTime={row.date}>{formatStatsDate(row.date)}</time><span>Saved {formatStatsSavedAt(row.updatedAt)}</span></li>)}</ul>
      </details>
    </section>
  </div>;
}
