"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { CompetitionDetail } from "./api";
import { formatExactPoints } from "./format";
import { sumExactPoints } from "./scoring";
import { formatStatsDate, formatStatsSavedAt } from "../august-mvp-shell/stats/date-display";

export function CompetitionPointsDrawer({ name, detail, loading, error, children, onClose, onRetry }: {
  name: string; detail: CompetitionDetail | null; loading: boolean; error: string | null; children?: ReactNode;
  onClose: () => void; onRetry: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null), close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const origin = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const node = dialog.current;
    if (!node) return;
    node.showModal(); close.current?.focus();
    return () => { if (node.open) node.close(); if (origin?.isConnected) origin.focus({ preventScroll: true }); };
  }, []);
  const score = detail?.breakdown;
  const rules = detail?.definition.metrics.filter((rule) => rule.enabled) ?? [];
  return <dialog className="competition__points-drawer" ref={dialog} aria-label={`Points for ${name}`}
    onKeyDown={(event) => {
      if (event.key !== "Tab") return;
      const elements = [...event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]:not([tabindex="-1"])')]
        .filter((node) => node.getClientRects().length > 0 && node.tabIndex >= 0);
      const first = elements[0], last = elements.at(-1);
      if (!first) { event.preventDefault(); return; }
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }}
    onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
    } }}>
    <div className="competition__drawer-header"><div><p className="competition__eyebrow">Points breakdown</p><h2>{name}</h2></div>
      <button ref={close} type="button" className="competition__button" onClick={onClose}>Close points</button></div>
    {loading ? <p role="status">Loading points…</p> : error ? <div role="alert" className="competition__notice competition__notice--error"><p>{error}</p><button className="competition__button" onClick={onRetry}>Try again</button></div> : !detail || !score ? <p role="status">Daily points detail is unavailable for this Rep.</p> : <>
      <p className="competition__hint">{detail.summary.name} · {detail.summary.state === "FINALIZED" ? "Final results" : "Live points"} · Updated {formatStatsSavedAt(detail.result?.finalizedAt ?? detail.board.asOf)}</p>
      <p className="competition__hint">{formatStatsDate(detail.summary.startDate)} to {formatStatsDate(detail.summary.endDate)}</p>
      <div className="competition__drawer-total"><span>Total points</span><strong>{formatExactPoints(score.total).text}</strong>
        <small>Exact: {formatExactPoints(score.total).exact}</small></div>
      <div className="competition__scroll"><table><caption className="sr-only">Points by metric</caption><thead><tr><th>Metric</th><th>Quantity</th><th>Points</th></tr></thead><tbody>
        {rules.map((rule) => { const contributions = score.days.flatMap((day) => day.contributions.filter((item) => item.metricRuleId === rule.id));
          const points = formatExactPoints(sumExactPoints(contributions.map((item) => item.contribution)));
          return <tr key={rule.id}><th scope="row">{rule.name}</th><td>{score.metricTotals[rule.id] ?? 0}</td><td>{points.text}<small className="competition__exact-value">Exact: {points.exact}</small></td></tr>; })}
        {detail.definition.pyramidBonusEnabled ? <tr><th scope="row">Daily Pyramid bonus</th><td>—</td><td>{formatExactPoints(sumExactPoints(score.days.map((day) => day.bonus))).text}</td></tr> : null}
      </tbody></table></div>
      {children}
    </>}
  </dialog>;
}
