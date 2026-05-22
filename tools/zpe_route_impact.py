#!/usr/bin/env python3
"""Estimate routing impact for a ZPE source document from generated inventory."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Set

DEFAULT_INVENTORY = "80-generated-inventory/zpe_source_inventory.json"
ROUTING_DOC_TYPES = {"REGISTRY", "SYSTEM_GRAPH"}
ROUTING_PATH_HINTS = ("01-registries/", "03-system-graph/", "20-build-readiness/")


def load_inventory(path: Path) -> Dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8-sig"))


def as_list(value: object) -> List[str]:
    if isinstance(value, list):
        return [str(item) for item in value if str(item).strip()]
    return []


def find_target(entries: List[Dict[str, object]], target: str) -> Dict[str, object]:
    matches = [entry for entry in entries if entry.get("DOC_ID") == target or entry.get("path") == target]
    if not matches:
        raise RuntimeError(f"target not found in inventory: {target}")
    if len(matches) > 1:
        raise RuntimeError(f"target is ambiguous in inventory: {target}")
    return matches[0]


def token_set(entry: Dict[str, object]) -> Set[str]:
    tokens: Set[str] = set()
    for key in ["DOC_ID", "path", "DOC_TYPE", "STATUS"]:
        value = entry.get(key)
        if value:
            tokens.add(str(value))
    for key in ["PRIMARY_SCOPE", "OWNS", "DOES_NOT_OWN", "DEPENDS_ON", "RELATED_DOCS", "SECTION_ID", "RULE_ID"]:
        tokens.update(as_list(entry.get(key)))
    return tokens


def is_routing_surface(entry: Dict[str, object]) -> bool:
    doc_type = str(entry.get("DOC_TYPE") or "")
    path = str(entry.get("path") or "")
    return doc_type in ROUTING_DOC_TYPES or path.startswith(ROUTING_PATH_HINTS)


def impact_report(entries: List[Dict[str, object]], target: Dict[str, object]) -> Dict[str, object]:
    target_tokens = token_set(target)
    target_doc_id = str(target.get("DOC_ID") or "UNKNOWN")
    target_path = str(target.get("path") or "UNKNOWN")
    likely_affected: List[Dict[str, object]] = []

    for entry in entries:
        if entry is target:
            continue
        entry_tokens = token_set(entry)
        shared = sorted(target_tokens.intersection(entry_tokens))
        explicit_refs = []
        for key in ["DEPENDS_ON", "RELATED_DOCS"]:
            values = as_list(entry.get(key))
            if target_doc_id in values or target_path in values:
                explicit_refs.append(key)
        if shared or explicit_refs or is_routing_surface(entry):
            score = len(shared) + (10 * len(explicit_refs)) + (3 if is_routing_surface(entry) else 0)
            if score > 0:
                likely_affected.append({
                    "DOC_ID": entry.get("DOC_ID"),
                    "path": entry.get("path"),
                    "score": score,
                    "routing_surface": is_routing_surface(entry),
                    "explicit_reference_fields": explicit_refs,
                    "shared_tokens": shared[:25],
                })

    likely_affected.sort(key=lambda item: int(item["score"]), reverse=True)
    return {
        "report_id": "ZPE_ROUTE_IMPACT_REPORT",
        "target": {"DOC_ID": target_doc_id, "path": target_path},
        "affected_count": len(likely_affected),
        "likely_affected": likely_affected,
        "authority_limit": "REVIEW_AID_NOT_DOCTRINE",
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Estimate route impact for a ZPE source document.")
    parser.add_argument("target", help="Target DOC_ID or path from inventory.")
    parser.add_argument("--inventory", default=DEFAULT_INVENTORY)
    parser.add_argument("--output", default="80-generated-inventory/zpe_route_impact_report.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        inventory = load_inventory(Path(args.inventory))
        entries = inventory.get("entries", [])
        if not isinstance(entries, list):
            raise RuntimeError("inventory entries missing or invalid")
        target = find_target(entries, args.target)
        report = impact_report(entries, target)
        output = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(output)
        else:
            output_path = Path(args.output)
            output_path.parent.mkdir(parents=True, exist_ok=True)
            output_path.write_text(output, encoding="utf-8")
            print(f"Wrote route impact report: {output_path}")
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
