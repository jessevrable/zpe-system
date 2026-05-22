#!/usr/bin/env python3
"""Detect likely ownership overlap across ZPE source documents."""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import DefaultDict, Dict, Iterable, List

from zpe_governance_policy import overlap_severity

LIST_KEYS = ["OWNS", "PRIMARY_SCOPE", "RULE_ID"]
DEFAULT_OVERRIDES = Path("tools/zpe_overlap_policy_overrides.json")


def load_inventory(path: Path) -> Dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8-sig"))


def load_overrides(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {"approved_review_overlaps": {}, "requires_refactor_overlaps": {}}
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        return {"approved_review_overlaps": {}, "requires_refactor_overlaps": {}}
    return data


def normalize(values: object) -> List[str]:
    if not isinstance(values, list):
        return []
    return [v.strip() for v in values if isinstance(v, str) and v.strip()]


def adjudicate(token: str, base_severity: str, overrides: Dict[str, object]) -> Dict[str, object]:
    approved = overrides.get("approved_review_overlaps", {})
    refactor = overrides.get("requires_refactor_overlaps", {})

    if isinstance(refactor, dict) and token in refactor:
        decision = refactor[token]
        return {
            "severity": "HIGH",
            "adjudication": "REQUIRES_REFACTOR",
            "adjudication_detail": decision,
        }

    if isinstance(approved, dict) and token in approved:
        decision = approved[token]
        return {
            "severity": "APPROVED",
            "adjudication": "APPROVED_OVERLAP",
            "adjudication_detail": decision,
        }

    return {
        "severity": base_severity,
        "adjudication": "UNADJUDICATED",
        "adjudication_detail": None,
    }


def build_overlap_report(entries: List[Dict[str, object]], overrides: Dict[str, object]) -> Dict[str, object]:
    overlaps: DefaultDict[str, List[Dict[str, str]]] = defaultdict(list)

    for entry in entries:
        doc_id = str(entry.get("DOC_ID") or "UNKNOWN")
        path = str(entry.get("path") or "UNKNOWN")

        for key in LIST_KEYS:
            for value in normalize(entry.get(key, [])):
                overlaps[f"{key}:{value}"].append({"DOC_ID": doc_id, "path": path})

    collisions: Dict[str, Dict[str, object]] = {}
    severity_counts: DefaultDict[str, int] = defaultdict(int)
    adjudication_counts: DefaultDict[str, int] = defaultdict(int)

    for token, owners in overlaps.items():
        unique_docs = sorted({owner["DOC_ID"] for owner in owners})
        if len(unique_docs) > 1:
            base_severity = overlap_severity(token)
            decision = adjudicate(token, base_severity, overrides)
            severity = str(decision["severity"])
            adjudication = str(decision["adjudication"])
            severity_counts[severity] += 1
            adjudication_counts[adjudication] += 1
            collisions[token] = {
                "severity": severity,
                "base_severity": base_severity,
                "adjudication": adjudication,
                "adjudication_detail": decision.get("adjudication_detail"),
                "owners": owners,
            }

    actionable = {
        token: value
        for token, value in collisions.items()
        if value.get("severity") not in {"IGNORE", "APPROVED"}
    }

    return {
        "report_id": "ZPE_OVERLAP_REPORT",
        "authority_limit": "POLICY_AND_ADJUDICATION_AWARE_REVIEW_AID_NOT_DOCTRINE",
        "collision_count": len(collisions),
        "actionable_collision_count": len(actionable),
        "severity_counts": dict(severity_counts),
        "adjudication_counts": dict(adjudication_counts),
        "collisions": collisions,
        "actionable_collisions": actionable,
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Check ZPE inventory for likely overlap.")
    parser.add_argument("inventory", nargs="?", default="80-generated-inventory/zpe_source_inventory.json")
    parser.add_argument("--overrides", default=str(DEFAULT_OVERRIDES))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    inventory = load_inventory(Path(args.inventory))
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        print("ERROR: inventory entries missing or invalid", file=sys.stderr)
        return 2

    report = build_overlap_report(entries, load_overrides(Path(args.overrides)))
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
