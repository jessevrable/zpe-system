#!/usr/bin/env python3
"""Create a compact governance snapshot from current ZPE Source Ops artifacts."""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable

BASE_DIR = Path("80-generated-inventory")
HISTORY_DIR = BASE_DIR / "history"
LATEST = BASE_DIR / "latest_governance_snapshot.json"

FILES = {
    "inventory": BASE_DIR / "zpe_source_inventory.json",
    "overlap": BASE_DIR / "zpe_overlap_report.json",
    "vocab": BASE_DIR / "zpe_vocab_report.json",
    "route_impact": BASE_DIR / "zpe_route_impact_report.json",
    "maturity": BASE_DIR / "zpe_source_maturity.json",
}


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    return json.loads(path.read_text(encoding="utf-8-sig"))


def git_sha() -> str:
    try:
        return subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    except Exception:
        return "UNKNOWN"


def status_from_counts(actionable_overlap: int, actionable_vocab: int, high_overlap: int, high_vocab: int) -> str:
    if high_overlap or high_vocab:
        return "BLOCKED"
    if actionable_overlap or actionable_vocab:
        return "CAUTION"
    return "SAFE"


def build_snapshot() -> Dict[str, object]:
    inventory = load_json(FILES["inventory"])
    overlap = load_json(FILES["overlap"])
    vocab = load_json(FILES["vocab"])
    route = load_json(FILES["route_impact"])
    maturity = load_json(FILES["maturity"])

    overlap_severity = overlap.get("severity_counts", {}) if isinstance(overlap.get("severity_counts", {}), dict) else {}
    vocab_severity = vocab.get("severity_counts", {}) if isinstance(vocab.get("severity_counts", {}), dict) else {}

    actionable_overlap = int(overlap.get("actionable_collision_count", 0) or 0)
    actionable_vocab = int(vocab.get("actionable_finding_count", 0) or 0)
    high_overlap = int(overlap_severity.get("HIGH", 0) or 0)
    high_vocab = int(vocab_severity.get("HIGH", 0) or 0)

    return {
        "snapshot_id": "ZPE_GOVERNANCE_SNAPSHOT",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "git_sha": git_sha(),
        "status": status_from_counts(actionable_overlap, actionable_vocab, high_overlap, high_vocab),
        "inventory_entries": inventory.get("entry_count", 0),
        "total_overlap_collisions": overlap.get("collision_count", 0),
        "actionable_overlap_collisions": actionable_overlap,
        "overlap_severity_counts": overlap_severity,
        "vocab_findings": vocab.get("finding_count", 0),
        "actionable_vocab_findings": actionable_vocab,
        "vocab_severity_counts": vocab_severity,
        "route_impact_entries": route.get("affected_count", 0),
        "maturity_entries": maturity.get("entry_count", 0),
        "authority_limit": "GENERATED_OBSERVABILITY_NOT_DOCTRINE",
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Create governance snapshot from generated artifacts.")
    parser.add_argument("--history", action="store_true", help="Also write timestamped history snapshot.")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    snapshot = build_snapshot()
    text = json.dumps(snapshot, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(text)
    else:
        BASE_DIR.mkdir(parents=True, exist_ok=True)
        LATEST.write_text(text, encoding="utf-8")
        print(f"Wrote latest governance snapshot: {LATEST}")
        if args.history:
            HISTORY_DIR.mkdir(parents=True, exist_ok=True)
            stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
            history_path = HISTORY_DIR / f"governance_snapshot_{stamp}.json"
            history_path.write_text(text, encoding="utf-8")
            print(f"Wrote history governance snapshot: {history_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
