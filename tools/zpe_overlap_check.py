#!/usr/bin/env python3
"""Detect likely ownership overlap across ZPE source documents."""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import DefaultDict, Dict, Iterable, List


LIST_KEYS = ["OWNS", "PRIMARY_SCOPE", "RULE_ID"]


def load_inventory(path: Path) -> Dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8-sig"))


def normalize(values: List[str]) -> List[str]:
    return [v.strip() for v in values if isinstance(v, str) and v.strip()]


def build_overlap_report(entries: List[Dict[str, object]]) -> Dict[str, object]:
    overlaps: DefaultDict[str, List[Dict[str, str]]] = defaultdict(list)

    for entry in entries:
        doc_id = str(entry.get("DOC_ID") or "UNKNOWN")
        path = str(entry.get("path") or "UNKNOWN")

        for key in LIST_KEYS:
            for value in normalize(entry.get(key, [])):
                overlaps[f"{key}:{value}"].append({"DOC_ID": doc_id, "path": path})

    collisions = {}
    for token, owners in overlaps.items():
        unique_docs = sorted({owner["DOC_ID"] for owner in owners})
        if len(unique_docs) > 1:
            collisions[token] = owners

    return {
        "report_id": "ZPE_OVERLAP_REPORT",
        "collision_count": len(collisions),
        "collisions": collisions,
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Check ZPE inventory for likely overlap.")
    parser.add_argument("inventory", nargs="?", default="80-generated-inventory/zpe_source_inventory.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    inventory = load_inventory(Path(args.inventory))
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        print("ERROR: inventory entries missing or invalid", file=sys.stderr)
        return 2

    report = build_overlap_report(entries)
    output = json.dumps(report, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(output)
    else:
        output_path = Path("80-generated-inventory/zpe_overlap_report.json")
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(output, encoding="utf-8")
        print(f"Wrote overlap report: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
