#!/usr/bin/env python3
"""Create a governance history observability report from snapshot history.

This generated report is observability only. It tracks repeated governance
signals over time so reviewers can detect regression pressure, source growth,
and recurring review surfaces without treating history as doctrine.
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence

HISTORY_DIR = Path("80-generated-inventory/history")
LATEST_JSON = Path("80-generated-inventory/latest_governance_history_report.json")
LATEST_MD = Path("80-generated-inventory/latest_governance_history_report.md")

NUMERIC_FIELDS = [
    "inventory_entries",
    "total_overlap_collisions",
    "actionable_overlap_collisions",
    "vocab_findings",
    "actionable_vocab_findings",
    "route_impact_entries",
    "maturity_entries",
]


def load_snapshots(history_dir: Path) -> List[Dict[str, object]]:
    snapshots: List[Dict[str, object]] = []
    if not history_dir.exists():
        return snapshots
    for path in sorted(history_dir.glob("governance_snapshot_*.json")):
        try:
            data = json.loads(path.read_text(encoding="utf-8-sig"))
        except Exception:
            continue
        if isinstance(data, dict):
            data["snapshot_path"] = str(path)
            snapshots.append(data)
    return snapshots


def as_int(value: object) -> int:
    try:
        return int(value or 0)
    except Exception:
        return 0


def series(snapshots: Sequence[Dict[str, object]], field: str) -> List[int]:
    return [as_int(snapshot.get(field, 0)) for snapshot in snapshots]


def net_delta(values: Sequence[int]) -> Optional[int]:
    if len(values) < 2:
        return None
    return values[-1] - values[0]


def peak(values: Sequence[int]) -> Optional[int]:
    if not values:
        return None
    return max(values)


def count_statuses(snapshots: Sequence[Dict[str, object]]) -> Dict[str, int]:
    counts: Dict[str, int] = {}
    for snapshot in snapshots:
        status = str(snapshot.get("status", "UNKNOWN") or "UNKNOWN")
        counts[status] = counts.get(status, 0) + 1
    return counts


def consecutive_latest_status_count(snapshots: Sequence[Dict[str, object]]) -> int:
    if not snapshots:
        return 0
    latest_status = str(snapshots[-1].get("status", "UNKNOWN") or "UNKNOWN")
    count = 0
    for snapshot in reversed(snapshots):
        if str(snapshot.get("status", "UNKNOWN") or "UNKNOWN") == latest_status:
            count += 1
        else:
            break
    return count


def field_summary(snapshots: Sequence[Dict[str, object]], field: str) -> Dict[str, object]:
    values = series(snapshots, field)
    if not values:
        return {"latest": None, "peak": None, "net_delta": None}
    return {
        "latest": values[-1],
        "peak": peak(values),
        "net_delta": net_delta(values),
        "series": values,
    }


def build_report(snapshots: List[Dict[str, object]], window: int) -> Dict[str, object]:
    considered = snapshots[-window:] if window > 0 else snapshots
    status_counts = count_statuses(considered)
    numeric = {field: field_summary(considered, field) for field in NUMERIC_FIELDS}

    risk_notes: List[str] = []
    if not considered:
        report_status = "NO_HISTORY"
        risk_notes.append("No governance history snapshots found.")
    else:
        report_status = "STABLE"

        latest = considered[-1]
        if str(latest.get("status", "UNKNOWN")) == "BLOCKED":
            report_status = "REGRESSION"
            risk_notes.append("Latest governance snapshot is BLOCKED.")
        elif str(latest.get("status", "UNKNOWN")) not in {"SAFE", "UNKNOWN"}:
            report_status = "WATCH"
            risk_notes.append("Latest governance snapshot is not SAFE.")

        actionable_overlap_delta = numeric["actionable_overlap_collisions"].get("net_delta")
        actionable_vocab_delta = numeric["actionable_vocab_findings"].get("net_delta")
        inventory_delta = numeric["inventory_entries"].get("net_delta")
        route_delta = numeric["route_impact_entries"].get("net_delta")

        if isinstance(actionable_overlap_delta, int) and actionable_overlap_delta > 0:
            report_status = "WATCH" if report_status == "STABLE" else report_status
            risk_notes.append("Actionable overlap collisions increased across the history window.")
        if isinstance(actionable_vocab_delta, int) and actionable_vocab_delta > 0:
            report_status = "WATCH" if report_status == "STABLE" else report_status
            risk_notes.append("Actionable vocabulary findings increased across the history window.")
        if isinstance(inventory_delta, int) and inventory_delta > 10:
            report_status = "WATCH" if report_status == "STABLE" else report_status
            risk_notes.append("Inventory grew by more than ten source entries across the history window.")
        if isinstance(route_delta, int) and route_delta > 15:
            report_status = "WATCH" if report_status == "STABLE" else report_status
            risk_notes.append("Route impact surface grew by more than fifteen entries across the history window.")

    return {
        "report_id": "ZPE_GOVERNANCE_HISTORY_REPORT",
        "authority_limit": "GENERATED_OBSERVABILITY_NOT_DOCTRINE",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "history_dir": str(HISTORY_DIR),
        "window": window,
        "snapshot_count_total": len(snapshots),
        "snapshot_count_considered": len(considered),
        "status": report_status,
        "status_counts": status_counts,
        "latest_snapshot": None if not considered else {
            "generated_at_utc": considered[-1].get("generated_at_utc"),
            "git_sha": considered[-1].get("git_sha"),
            "status": considered[-1].get("status"),
            "snapshot_path": considered[-1].get("snapshot_path"),
        },
        "earliest_snapshot_considered": None if not considered else {
            "generated_at_utc": considered[0].get("generated_at_utc"),
            "git_sha": considered[0].get("git_sha"),
            "status": considered[0].get("status"),
            "snapshot_path": considered[0].get("snapshot_path"),
        },
        "consecutive_latest_status_count": consecutive_latest_status_count(considered),
        "numeric_field_summary": numeric,
        "risk_notes": risk_notes,
    }


def markdown_table_row(field: str, summary: Dict[str, object]) -> str:
    return f"| {field} | {summary.get('latest')} | {summary.get('peak')} | {summary.get('net_delta')} |"


def build_markdown(report: Dict[str, object]) -> str:
    lines: List[str] = []
    lines.append("# ZPE Governance History Report")
    lines.append("")
    lines.append("STATUS: GENERATED_OBSERVABILITY_NOT_DOCTRINE")
    lines.append(f"GENERATED_AT_UTC: {report.get('generated_at_utc')}")
    lines.append("")
    lines.append("## Authority Boundary")
    lines.append("")
    lines.append("This report is generated governance observability. It does not define doctrine, approve source changes, rewrite source, auto-fix findings, or merge branches.")
    lines.append("")
    lines.append("## History Window")
    lines.append("")
    lines.append(f"- Status: {report.get('status')}")
    lines.append(f"- Total snapshots: {report.get('snapshot_count_total')}")
    lines.append(f"- Snapshots considered: {report.get('snapshot_count_considered')}")
    lines.append(f"- Window: {report.get('window')}")
    lines.append(f"- Consecutive latest status count: {report.get('consecutive_latest_status_count')}")
    lines.append("")
    lines.append("## Status Counts")
    lines.append("")
    status_counts = report.get("status_counts", {})
    if isinstance(status_counts, dict) and status_counts:
        for status, count in sorted(status_counts.items()):
            lines.append(f"- {status}: {count}")
    else:
        lines.append("- None")
    lines.append("")
    lines.append("## Numeric Pressure Summary")
    lines.append("")
    lines.append("| Field | Latest | Peak | Net Delta |")
    lines.append("|---|---:|---:|---:|")
    numeric = report.get("numeric_field_summary", {})
    if isinstance(numeric, dict):
        for field in NUMERIC_FIELDS:
            summary = numeric.get(field, {})
            if isinstance(summary, dict):
                lines.append(markdown_table_row(field, summary))
    lines.append("")
    lines.append("## Risk Notes")
    lines.append("")
    risk_notes = report.get("risk_notes", [])
    if isinstance(risk_notes, list) and risk_notes:
        for note in risk_notes:
            lines.append(f"- {note}")
    else:
        lines.append("- None")
    lines.append("")
    lines.append("## Final Boundary")
    lines.append("")
    lines.append("Governance history helps reviewers observe pressure over time, but repository doctrine and human review remain the authority for source promotion.")
    lines.append("")
    return "\n".join(lines)


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    global HISTORY_DIR

    parser = argparse.ArgumentParser(description="Create a ZPE governance history observability report.")
    parser.add_argument("--history-dir", default=str(HISTORY_DIR))
    parser.add_argument("--window", type=int, default=10, help="Number of recent snapshots to include. Use 0 for all.")
    parser.add_argument("--json-output", default=str(LATEST_JSON))
    parser.add_argument("--md-output", default=str(LATEST_MD))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    HISTORY_DIR = Path(args.history_dir)
    report = build_report(load_snapshots(HISTORY_DIR), args.window)
    json_text = json.dumps(report, indent=2, sort_keys=True) + "\n"
    md_text = build_markdown(report) + "\n"

    if args.print_output:
        print(md_text)
        return 0

    json_output = Path(args.json_output)
    md_output = Path(args.md_output)
    json_output.parent.mkdir(parents=True, exist_ok=True)
    md_output.parent.mkdir(parents=True, exist_ok=True)
    json_output.write_text(json_text, encoding="utf-8")
    md_output.write_text(md_text, encoding="utf-8")
    print(f"Wrote governance history report JSON: {json_output}")
    print(f"Wrote governance history report Markdown: {md_output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
