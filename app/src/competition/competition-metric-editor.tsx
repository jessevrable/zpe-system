"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  COMPETITION_DAILY_GOAL_METRICS, COMPETITION_METRIC_LABELS, COMPETITION_STANDARD_METRICS,
  type CompetitionIssue, type CompetitionMetricRule,
} from "./domain";
import { formatConfiguredCompetitionDecimal } from "./configured-value-display";
import { formatExactPoints } from "./format";
import { exactFromDecimal, multiplyExactPoints } from "./scoring";
import { isNonnegativeDecimal } from "./validation";

export type CompetitionAwardBasis = "OFF" | CompetitionMetricRule["mode"];
export type CompetitionMetricEditorProps = {
  metrics: CompetitionMetricRule[];
  pyramidBonusEnabled: boolean;
  onChange: (metrics: CompetitionMetricRule[], pyramidBonusEnabled: boolean) => void;
  disabled?: boolean;
  active?: boolean;
  issues?: CompetitionIssue[];
};
const NO_ISSUES: CompetitionIssue[] = [];

/** Off retains the prior mode, rate, factors and presentation choice. */
export function withCompetitionAwardBasis(rule: CompetitionMetricRule, basis: CompetitionAwardBasis): CompetitionMetricRule {
  return basis === "OFF" ? { ...rule, enabled: false } : { ...rule, enabled: true, mode: basis };
}

export function competitionMetricHasAdjustment(rule: CompetitionMetricRule): boolean {
  return formatConfiguredCompetitionDecimal(rule.multiplier) !== "1" || formatConfiguredCompetitionDecimal(rule.factor) !== "1";
}

/** The effective configured reward uses the same exact arithmetic as scoring. */
export function competitionMetricReward(rule: CompetitionMetricRule): { text: string; exact: string } | null {
  if (![rule.points, rule.multiplier, rule.factor].every(isNonnegativeDecimal)) return null;
  const reward = multiplyExactPoints(multiplyExactPoints(exactFromDecimal(rule.points), exactFromDecimal(rule.multiplier)), exactFromDecimal(rule.factor));
  const formatted = formatExactPoints(reward);
  return { text: formatted.text, exact: formatted.exact };
}

export function visibleCompetitionMetrics(metrics: CompetitionMetricRule[], retainedIds: readonly string[], issues: CompetitionIssue[] = NO_ISSUES): CompetitionMetricRule[] {
  return metrics.filter((rule, index) => rule.enabled || rule.showOnBoard || retainedIds.includes(rule.id) ||
    issues.some((issue) => issue.path === `metrics.${index}` || issue.path.startsWith(`metrics.${index}.`)));
}

export function CompetitionMetricEditor({ metrics, pyramidBonusEnabled, onChange, disabled = false, active = false, issues = NO_ISSUES }: CompetitionMetricEditorProps) {
  const prefix = useId(), region = useRef<HTMLFieldSetElement>(null);
  const pendingFocus = useRef<{ id: string; field: "mode" | "name" } | null>(null);
  const [retainedIds, setRetainedIds] = useState(() => metrics.filter((rule) => rule.enabled || rule.showOnBoard).map((rule) => rule.id));
  const [advanced, setAdvanced] = useState(false);
  const visible = visibleCompetitionMetrics(metrics, retainedIds, issues);
  const advancedInvalid = issues.some((issue) => /^metrics\.\d+\.(multiplier|factor)$/.test(issue.path));
  const issueKey = issues.map((issue) => `${issue.path}:${issue.message}`).join("\n");
  useEffect(() => {
    const request = pendingFocus.current;
    if (!request || disabled) return;
    const row = [...(region.current?.querySelectorAll<HTMLElement>("[data-metric-id]") ?? [])].find((node) => node.dataset.metricId === request.id);
    const target = row?.querySelector<HTMLElement>(`[data-metric-path$=".${request.field}"]`);
    if (target) { pendingFocus.current = null; target.focus(); }
  }, [disabled, metrics, retainedIds]);
  useEffect(() => {
    if (!issueKey || disabled) return;
    // Validation may update on each keystroke. Reveal errors without pulling the
    // remaining decimal/name keystrokes into a different field.
    if (region.current?.contains(document.activeElement)) return;
    const path = issueKey.split("\n").map((issue) => issue.slice(0, issue.indexOf(":"))).find((value) => value === "metrics" || value === "pyramidBonusEnabled" || /^metrics\.\d+(\.|$)/.test(value));
    if (!path) return;
    const candidates = [...(region.current?.querySelectorAll<HTMLElement>("[data-metric-path]") ?? [])];
    const target = candidates.find((node) => node.dataset.metricPath === path) ??
      candidates.find((node) => node.dataset.metricPath === path.replace(/\.(id|kind|metricId|enabled)$/, ".mode")) ??
      candidates.find((node) => node.dataset.metricPath?.startsWith(path + "."));
    target?.focus();
  }, [disabled, issueKey]);

  function retain(id: string) { setRetainedIds((current) => current.includes(id) ? current : [...current, id]); }
  function update(id: string, change: Partial<CompetitionMetricRule>) {
    retain(id); onChange(metrics.map((rule) => rule.id === id ? { ...rule, ...change } : rule), pyramidBonusEnabled);
  }
  function reveal(rule: CompetitionMetricRule) {
    pendingFocus.current = { id: rule.id, field: "mode" };
    retain(rule.id);
    onChange(metrics.some((item) => item.id === rule.id) ? metrics.map((item) => item.id === rule.id ? { ...item, enabled: true } : item) : [...metrics, rule], pyramidBonusEnabled);
  }
  function errors(path: string, extras: string[] = []) { return issues.filter((issue) => [path, ...extras].includes(issue.path)).map((issue) => issue.message); }
  function errorProps(path: string, extras: string[] = []) {
    return errors(path, extras).length ? { "aria-invalid": true as const, "aria-describedby": `${prefix}-${path}-error` } : {};
  }
  function errorText(path: string, extras: string[] = []) {
    const messages = errors(path, extras);
    return messages.length ? <small id={`${prefix}-${path}-error`} className="competition__metric-error" role="alert">{messages.join(" ")}</small> : null;
  }
  function decimalInput(rule: CompetitionMetricRule, index: number, key: "points" | "multiplier" | "factor") {
    const path = `metrics.${index}.${key}`;
    return <><input aria-label={`${rule.name || "Custom count"} ${key}`} inputMode="decimal" value={rule[key]} data-metric-path={path}
      {...errorProps(path)} onChange={(event) => update(rule.id, { [key]: event.target.value })} />{errorText(path)}</>;
  }

  return <fieldset ref={region} disabled={disabled} className="competition__metric-editor">
    <legend>Scoring</legend>
    <details className="competition__metric-chooser"><summary data-metric-path="metrics">Choose metrics</summary>
      <div className="competition__metric-choices">{COMPETITION_STANDARD_METRICS.map((metricId) => {
        const existing = metrics.find((rule) => rule.kind === "STANDARD" && rule.metricId === metricId);
        const shown = existing && visible.some((rule) => rule.id === existing.id);
        const unavailable = active && !existing;
        return <button type="button" className="competition__button" key={metricId} disabled={Boolean(shown) || unavailable} onClick={() => {
          const id = metrics.some((rule) => rule.id === metricId) ? `standard_${crypto.randomUUID().replaceAll("-", "")}` : metricId;
          reveal(existing ?? { id, kind: "STANDARD", metricId, name: COMPETITION_METRIC_LABELS[metricId], definition: "", mode: "UNIT", enabled: true, showOnBoard: false, points: "0", multiplier: "1", factor: "1" });
        }}>{shown ? `${COMPETITION_METRIC_LABELS[metricId]} added` : `Add ${COMPETITION_METRIC_LABELS[metricId]}`}</button>;
      })}{metrics.filter((rule) => rule.kind === "CUSTOM" && !visible.some((item) => item.id === rule.id)).map((rule) =>
        <button type="button" className="competition__button" key={rule.id} onClick={() => reveal(rule)}>Add {rule.name || "custom count"}</button>)}</div>
    </details>
    {errorText("metrics")}
    {!visible.length ? <p className="competition__hint">Choose a metric to configure its points.</p> : <div className="competition__scroll"><table className="competition__metric-table competition__metric-table--simple">
      <caption className="sr-only">Competition scoring metrics</caption><thead><tr><th scope="col">Metric</th><th scope="col">Award basis</th><th scope="col">Points</th><th scope="col">Show quantity</th></tr></thead>
      <tbody>{visible.map((rule) => {
        const index = metrics.indexOf(rule), base = `metrics.${index}`, name = rule.name || "Custom count";
        const basisErrors = [base, `${base}.enabled`, `${base}.id`, `${base}.kind`, `${base}.metricId`];
        const supportsGoal = rule.kind === "STANDARD" && COMPETITION_DAILY_GOAL_METRICS.includes(rule.metricId as typeof COMPETITION_DAILY_GOAL_METRICS[number]);
        const reward = competitionMetricReward(rule);
        return <tr key={rule.id} data-metric-id={rule.id}>
          <th scope="row"><div className="competition__metric-label">{rule.kind === "CUSTOM" && !active ? <>
            <label>Count name<input aria-label={`${name} name`} maxLength={80} value={rule.name} data-metric-path={`${base}.name`} {...errorProps(`${base}.name`)} onChange={(event) => update(rule.id, { name: event.target.value })} />{errorText(`${base}.name`)}</label>
            <label>What counts?<textarea aria-label={`${name} definition`} maxLength={400} value={rule.definition} data-metric-path={`${base}.definition`} {...errorProps(`${base}.definition`)} onChange={(event) => update(rule.id, { definition: event.target.value })} />{errorText(`${base}.definition`)}</label>
            <button type="button" className="competition__button" aria-label={`Remove ${name} custom count`} onClick={() => onChange(metrics.filter((item) => item.id !== rule.id), pyramidBonusEnabled)}>Remove custom count</button>
          </> : <><strong>{name}</strong>{rule.kind === "CUSTOM" ? <p className="competition__hint">{rule.definition}</p> : null}</>}
            {competitionMetricHasAdjustment(rule) ? <span className="competition__metric-adjustment" title="Multiplier and factor">Adjusted: × {formatConfiguredCompetitionDecimal(rule.multiplier)} × {formatConfiguredCompetitionDecimal(rule.factor)}</span> : null}
          </div></th>
          <td><select aria-label={`${name} award basis`} value={rule.enabled ? rule.mode : "OFF"} data-metric-path={`${base}.mode`} {...errorProps(`${base}.mode`, basisErrors)} onChange={(event) => {
            retain(rule.id); onChange(metrics.map((item) => item.id === rule.id ? withCompetitionAwardBasis(item, event.target.value as CompetitionAwardBasis) : item), pyramidBonusEnabled);
          }}><option value="OFF">Not scored</option><option value="UNIT">Points per unit</option>{supportsGoal ? <option value="DAILY_GOAL_PROGRESS">Points at daily goal</option> : null}</select>{errorText(`${base}.mode`, basisErrors)}</td>
          <td>{decimalInput(rule, index, "points")}<small className="competition__metric-effective" title={reward ? `Exact effective reward: ${reward.exact}` : undefined}>
            {!rule.enabled ? "Not scored · rate retained" : reward ? `Effective: ${reward.text} points ${rule.mode === "UNIT" ? "per unit" : "at daily goal"}` : "Enter valid points and factors."}
          </small></td>
          <td><input aria-label={`Show ${name} quantity`} type="checkbox" checked={rule.showOnBoard} data-metric-path={`${base}.showOnBoard`} {...errorProps(`${base}.showOnBoard`)} onChange={(event) => update(rule.id, { showOnBoard: event.target.checked })} />{errorText(`${base}.showOnBoard`)}</td>
        </tr>;
      })}</tbody></table></div>}
    <details className="competition__metric-advanced" open={advanced || advancedInvalid} onToggle={(event) => setAdvanced(event.currentTarget.open)}><summary>Advanced adjustments</summary>
      {visible.length ? <div className="competition__scroll"><table><caption className="sr-only">Scoring multipliers and factors</caption><thead><tr><th scope="col">Metric</th><th scope="col">Multiplier</th><th scope="col">Factor</th></tr></thead>
        <tbody>{visible.map((rule) => <tr key={rule.id}><th scope="row">{rule.name || "Custom count"}</th><td>{decimalInput(rule, metrics.indexOf(rule), "multiplier")}</td><td>{decimalInput(rule, metrics.indexOf(rule), "factor")}</td></tr>)}</tbody></table></div> : <p className="competition__hint">Choose a metric first.</p>}
    </details>
    <div className="competition__actions competition__section">{!active ? <button type="button" className="competition__button" onClick={() => {
      const rule: CompetitionMetricRule = { id: `custom_${crypto.randomUUID().replaceAll("-", "")}`, kind: "CUSTOM", name: "", definition: "", mode: "UNIT", points: "0", multiplier: "1", factor: "1", enabled: true, showOnBoard: true };
      pendingFocus.current = { id: rule.id, field: "name" };
      retain(rule.id); onChange([...metrics, rule], pyramidBonusEnabled);
    }}>Add custom count</button> : null}
      <label className="competition__check"><input type="checkbox" checked={pyramidBonusEnabled} data-metric-path="pyramidBonusEnabled" {...errorProps("pyramidBonusEnabled")} onChange={(event) => onChange(metrics, event.target.checked)} />Daily Pyramid bonus</label>{errorText("pyramidBonusEnabled")}
    </div>
  </fieldset>;
}
