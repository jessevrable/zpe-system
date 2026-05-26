#!/usr/bin/env python3
"""Analyze governance snapshot history for trend signals."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Optional

HISTORY_DIR = Path("80-generated-inventory/history")
LATEST = Path("80-generated-inventory/latest_governance_trends.json")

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


def delta(current: Dict[str, object], previous: Optional[Dict[str, object]], field: str) -> Optional[int]:
    if previous is None:
        return None
    try:
        return int(current.get(field, 0) or 0) - int(previous.get(field, 0) or 0)
    except Exception:
        return None


def positive_delta(deltas: Dict[str, Optional[int]], field: str) -> bool:
    value = deltas.get(field)
    return isinstance(value, int) and value > 0


def build_report(snapshots: List[Dict[str, object]]) -> Dict[str, object]:
    if not snapshots:
        return {
            "report_id": "ZPE_GOVERNANCE_TRENDS",
            "snapshot_count": 0,
            "status": "NO_HISTORY",
            "summary": "No governance history snapshots found.",
        }

    current = snapshots[-1]
    previous = snapshots[-2] if len(snapshots) >= 2 else None
    deltas = {field: delta(current, previous, field) for field in NUMERIC_FIELDS}

    risk_notes: List[str] = []
    observability_notes: List[str] = []

    current_status = str(current.get("status", "UNKNOWN") or "UNKNOWN")
    actionable_overlap_increased = positive_delta(deltas, "actionable_overlap_collisions")
    actionable_vocab_increased = positive_delta(deltas, "actionable_vocab_findings")

    if current_status == "BLOCKED":
        risk_notes.append("Current governance snapshot is BLOCKED.")
    elif current_status not in {"SAFE", "UNKNOWN"}:
        risk_notes.append("Current governance snapshot is not SAFE.")

    if actionable_overlap_increased:
        risk_notes.append("Actionable overlap collisions increased since previous snapshot.")
    if actionable_vocab_increased:
        risk_notes.append("Actionable vocabulary findings increased since previous snapshot.")

    if positive_delta(deltas, "inventory_entries"):
        observability_notes.append("Inventory entries increased since previous snapshot.")
    if positive_delta(deltas, "route_impact_entries"):
        observability_notes.append("Route impact entries increased since previous snapshot.")

    if positive_delta(deltas, "inventory_entries") and int(deltas["inventory_entries"] or 0) > 5:
        if actionable_overlap_increased or actionable_vocab_increased or current_status not in {"SAFE", "UNKNOWN"}:
            risk_notes.append("Inventory grew by more than five source entries while actionable or unsafe governance indicators are present.")
        else:
            observability_notes.append("Inventory grew by more than five source entries, but current governance remains SAFE and actionable overlap/vocabulary findings did not increase.")

    if positive_delta(deltas, "route_impact_entries") and int(deltas["route_impact_entries"] or 0) > 10:
        if actionable_overlap_increased or actionable_vocab_increased or current_status not in {"SAFE", "UNKNOWN"}:
            risk_notes.append("Route impact surface expanded materially while actionable or unsafe governance indicators are present.")
        else:
            observability_notes.append("Route impact surface expanded materially, but current governance remains SAFE and actionable overlap/vocabulary findings did not increase.")

    trend_status = "STABLE" if not risk_notes else "WATCH"

    return {
        "report_id": "ZPE_GOVERNANCE_TRENDS",
        "authority_limit": "GENERATED_OBSERVABILITY_NOT_DOCTRINE",
        "snapshot_count": len(snapshots),
        "status": trend_status,
        "current_snapshot": {
            "generated_at_utc": current.get("generated_at_utc"),
            "git_sha": current.get("git_sha"),
            "status": current.get("status"),
        },
        "previous_snapshot": None if previous is None else {
            "generated_at_utc": previous.get("generated_at_utc"),
            "git_sha": previous.get("git_sha"),
            "status": previous.get("status"),
        },
        "deltas": deltas,
        "risk_notes": risk_notes,
        "observability_notes": observability_notes,
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Analyze governance snapshot trends.")
    parser.add_argument("--history-dir", default=str(HISTORY_DIR))
    parser.add_argument("--output", default=str(LATEST))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    report = build_report(load_snapshots(Path(args.history_dir)))
    text = json.dumps(report, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(text)
    else:
        output = Path(args.output)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(text, encoding="utf-8")
        print(f"Wrote governance trends: {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
