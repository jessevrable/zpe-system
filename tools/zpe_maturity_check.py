#!/usr/bin/env python3
"""Estimate source maturity/risk state from topology and governance indicators."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List

DEFAULT_INVENTORY = "80-generated-inventory/zpe_source_inventory.json"
DEFAULT_OVERLAP = "80-generated-inventory/zpe_overlap_report.json"


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    return json.loads(path.read_text(encoding="utf-8-sig"))


def classify(entry: Dict[str, object], overlap_count: int) -> str:
    depends_on = entry.get("DEPENDS_ON", [])
    owns = entry.get("OWNS", [])

    dep_count = len(depends_on) if isinstance(depends_on, list) else 0
    own_count = len(owns) if isinstance(owns, list) else 0

    if overlap_count >= 5:
        return "FRAGMENTED"
    if dep_count >= 10 or own_count >= 10:
        return "FOUNDATIONAL"
    if dep_count >= 5 or own_count >= 5:
        return "EVOLVING"
    if dep_count <= 1 and own_count <= 1:
        return "STABLE"
    return "ACTIVE"


def build_report(inventory: Dict[str, object], overlap: Dict[str, object]) -> Dict[str, object]:
    entries = inventory.get("entries", [])
    collisions = overlap.get("collisions", {})

    overlap_map: Dict[str, int] = {}
    if isinstance(collisions, dict):
        for owners in collisions.values():
            if isinstance(owners, list):
                for owner in owners:
                    if isinstance(owner, dict):
                        doc_id = str(owner.get("DOC_ID") or "UNKNOWN")
                        overlap_map[doc_id] = overlap_map.get(doc_id, 0) + 1

    results: List[Dict[str, object]] = []

    if isinstance(entries, list):
        for entry in entries:
            if not isinstance(entry, dict):
                continue
            doc_id = str(entry.get("DOC_ID") or "UNKNOWN")
            maturity = classify(entry, overlap_map.get(doc_id, 0))
            results.append({
                "DOC_ID": doc_id,
                "path": entry.get("path"),
                "SOURCE_MATURITY": maturity,
                "overlap_signals": overlap_map.get(doc_id, 0),
            })

    return {
        "report_id": "ZPE_SOURCE_MATURITY_REPORT",
        "entry_count": len(results),
        "entries": results,
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate source maturity report.")
    parser.add_argument("--inventory", default=DEFAULT_INVENTORY)
    parser.add_argument("--overlap", default=DEFAULT_OVERLAP)
    parser.add_argument("--output", default="80-generated-inventory/zpe_source_maturity.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    report = build_report(load_json(Path(args.inventory)), load_json(Path(args.overlap)))
    output = json.dumps(report, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(output)
    else:
        output_path = Path(args.output)
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(output, encoding="utf-8")
        print(f"Wrote source maturity report: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
