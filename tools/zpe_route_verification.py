#!/usr/bin/env python3
"""Verify generated ZPE route-impact artifacts against source inventory.

This is repository governance verification only. It validates generated route
impact output for internal consistency and inventory resolvability. It does not
rewrite source, approve route changes, mutate generated artifacts outside its own
report, or define doctrine.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Set

DEFAULT_INVENTORY = Path("80-generated-inventory/zpe_source_inventory.json")
DEFAULT_ROUTE = Path("80-generated-inventory/zpe_route_impact_report.json")
DEFAULT_OUTPUT = Path("80-generated-inventory/zpe_route_verification_report.json")


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        raise RuntimeError(f"required artifact missing: {path}")
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise RuntimeError(f"artifact is not a JSON object: {path}")
    return data


def inventory_indexes(inventory: Dict[str, object]) -> Dict[str, Set[str]]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        raise RuntimeError("inventory entries missing or invalid")

    doc_ids: Set[str] = set()
    paths: Set[str] = set()
    for entry in entries:
        if not isinstance(entry, dict):
            continue
        doc_id = entry.get("DOC_ID")
        path = entry.get("path")
        if doc_id:
            doc_ids.add(str(doc_id))
        if path:
            paths.add(str(path))
    return {"doc_ids": doc_ids, "paths": paths}


def verify_route(route: Dict[str, object], indexes: Dict[str, Set[str]]) -> Dict[str, object]:
    findings: List[Dict[str, object]] = []
    doc_ids = indexes["doc_ids"]
    paths = indexes["paths"]

    target = route.get("target", {})
    if not isinstance(target, dict):
        findings.append({
            "severity": "HIGH",
            "type": "INVALID_TARGET_OBJECT",
            "reason": "Route impact report target is missing or invalid.",
        })
        target = {}

    target_doc_id = str(target.get("DOC_ID") or "")
    target_path = str(target.get("path") or "")

    if not target_doc_id or target_doc_id not in doc_ids:
        findings.append({
            "severity": "HIGH",
            "type": "TARGET_DOC_ID_NOT_IN_INVENTORY",
            "doc_id": target_doc_id,
            "reason": "Route impact target DOC_ID is not resolvable in source inventory.",
        })
    if not target_path or target_path not in paths:
        findings.append({
            "severity": "HIGH",
            "type": "TARGET_PATH_NOT_IN_INVENTORY",
            "path": target_path,
            "reason": "Route impact target path is not resolvable in source inventory.",
        })

    likely = route.get("likely_affected", [])
    if not isinstance(likely, list):
        findings.append({
            "severity": "HIGH",
            "type": "INVALID_LIKELY_AFFECTED_LIST",
            "reason": "Route impact report likely_affected value must be a list.",
        })
        likely = []

    for index, item in enumerate(likely):
        if not isinstance(item, dict):
            findings.append({
                "severity": "REVIEW",
                "type": "INVALID_AFFECTED_ENTRY",
                "index": index,
                "reason": "Affected route entry is not an object.",
            })
            continue

        doc_id = str(item.get("DOC_ID") or "")
        path = str(item.get("path") or "")
        if doc_id and doc_id not in doc_ids:
            findings.append({
                "severity": "REVIEW",
                "type": "AFFECTED_DOC_ID_NOT_IN_INVENTORY",
                "index": index,
                "doc_id": doc_id,
                "reason": "Affected route DOC_ID is not resolvable in source inventory.",
            })
        if path and path not in paths:
            findings.append({
                "severity": "REVIEW",
                "type": "AFFECTED_PATH_NOT_IN_INVENTORY",
                "index": index,
                "path": path,
                "reason": "Affected route path is not resolvable in source inventory.",
            })
        if not doc_id and not path:
            findings.append({
                "severity": "REVIEW",
                "type": "AFFECTED_ENTRY_HAS_NO_ROUTE_IDENTITY",
                "index": index,
                "reason": "Affected route entry has neither DOC_ID nor path.",
            })

    severity_counts: Dict[str, int] = {}
    for finding in findings:
        severity = str(finding.get("severity", "REVIEW"))
        severity_counts[severity] = severity_counts.get(severity, 0) + 1

    status = "BLOCKED" if severity_counts.get("HIGH", 0) else "REVIEW" if findings else "VERIFIED"

    return {
        "report_id": "ZPE_ROUTE_VERIFICATION_REPORT",
        "authority_limit": "GENERATED_ROUTE_VERIFICATION_NOT_DOCTRINE",
        "status": status,
        "target": {"DOC_ID": target_doc_id, "path": target_path},
        "affected_entry_count": len(likely),
        "finding_count": len(findings),
        "severity_counts": severity_counts,
        "findings": findings,
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Verify generated ZPE route-impact artifact against inventory.")
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--route", default=str(DEFAULT_ROUTE))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        inventory = load_json(Path(args.inventory))
        route = load_json(Path(args.route))
        report = verify_route(route, inventory_indexes(inventory))
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(text)
        else:
            output = Path(args.output)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote route verification report: {output}")
            print(f"Route verification status: {report['status']}")
        return 0 if report["status"] in {"VERIFIED", "REVIEW"} else 2
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
