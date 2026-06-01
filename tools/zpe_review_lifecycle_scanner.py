#!/usr/bin/env python3
"""Scan governance review entries for lifecycle drift.

This standalone checker reviews JSON override entries that influence generated
governance interpretation. It reports missing metadata and stale path references.
The output is evidence only and does not change source files.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Mapping, Sequence, Set

BASE_DIR = Path("80-generated-inventory")
DEFAULT_INVENTORY = BASE_DIR / "zpe_source_inventory.json"
DEFAULT_REVIEW_FILE = Path("tools/zpe_vocab_policy_overrides.json")
DEFAULT_OUTPUT = BASE_DIR / "zpe_review_lifecycle_report.json"

RULE_GROUPS = (
    "approved_aliases",
    "deprecated_aliases",
    "forbidden" + "_terms",
)

ENTRY_REQUIRED = ("severity", "reason")
ALIAS_RECOMMENDED = ("preferred", "status")
LIFECYCLE_FIELDS = ("reviewed_by", "reviewed_at", "review_cycle", "last_reviewed", "review_status")
AUTHORITY_FIELDS = ("authority_reference", "authority_references", "source_authority", "governing_doc")
SCOPE_FIELDS = ("scope", "governance_scope", "allowed_paths")
KNOWN_SEVERITIES = {"APPROVED", "IGNORE", "REVIEW", "HIGH", "BLOCKER"}


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        raise RuntimeError(f"required artifact missing: {path}")
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise RuntimeError(f"artifact is not a JSON object: {path}")
    return data


def normalize_path(value: object) -> str:
    return str(value or "").strip().replace("\\", "/")


def as_mapping(value: object) -> Mapping[str, object]:
    return value if isinstance(value, dict) else {}


def add_finding(findings: List[Dict[str, object]], severity: str, finding_type: str, reason: str, **details: object) -> None:
    findings.append({"severity": severity, "type": finding_type, "reason": reason, **details})


def inventory_paths(inventory: Dict[str, object]) -> Set[str]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        raise RuntimeError("inventory entries missing or invalid")
    paths: Set[str] = set()
    for entry in entries:
        if isinstance(entry, dict):
            path = normalize_path(entry.get("path"))
            if path:
                paths.add(path)
    return paths


def has_any(rule: Mapping[str, object], fields: Sequence[str]) -> bool:
    return any(str(rule.get(field) or "").strip() for field in fields)


def check_allowed_paths(group: str, term: str, rule: Mapping[str, object], known_paths: Set[str], findings: List[Dict[str, object]]) -> None:
    value = rule.get("allowed_paths")
    if value is None:
        return
    if not isinstance(value, list):
        add_finding(findings, "BLOCKER", "ALLOWED_PATHS_NOT_LIST", "allowed_paths must be a list when present.", group=group, term=term)
        return
    for item in value:
        path = normalize_path(item)
        if not path:
            add_finding(findings, "REVIEW", "ALLOWED_PATH_EMPTY", "allowed_paths contains an empty entry.", group=group, term=term)
        elif path not in known_paths:
            add_finding(findings, "BLOCKER", "ALLOWED_PATH_MISSING_FROM_INVENTORY", "allowed_paths references a source path not present in inventory.", group=group, term=term, path=path)


def check_entry(group: str, term: str, value: object, known_paths: Set[str], findings: List[Dict[str, object]]) -> None:
    if not isinstance(value, dict):
        add_finding(findings, "BLOCKER", "ENTRY_NOT_OBJECT", "Review entry must be a JSON object.", group=group, term=term)
        return

    for field in ENTRY_REQUIRED:
        if not str(value.get(field) or "").strip():
            add_finding(findings, "REVIEW", "ENTRY_FIELD_MISSING", "Review entry is missing a required support field.", group=group, term=term, field=field)

    if group in {"approved_aliases", "deprecated_aliases"}:
        for field in ALIAS_RECOMMENDED:
            if not str(value.get(field) or "").strip():
                add_finding(findings, "REVIEW", "ALIAS_FIELD_MISSING", "Alias entry is missing recommended metadata.", group=group, term=term, field=field)

    severity = str(value.get("severity") or "").strip()
    if severity and severity not in KNOWN_SEVERITIES:
        add_finding(findings, "REVIEW", "UNKNOWN_SEVERITY", "Review entry uses a severity outside the known set.", group=group, term=term, severity=severity)

    if not has_any(value, LIFECYCLE_FIELDS):
        add_finding(findings, "REVIEW", "LIFECYCLE_METADATA_MISSING", "Review entry lacks lifecycle metadata.", group=group, term=term, expected_any_of=list(LIFECYCLE_FIELDS))
    if not has_any(value, AUTHORITY_FIELDS):
        add_finding(findings, "REVIEW", "AUTHORITY_REFERENCE_MISSING", "Review entry lacks an authority reference.", group=group, term=term, expected_any_of=list(AUTHORITY_FIELDS))
    if not has_any(value, SCOPE_FIELDS):
        add_finding(findings, "REVIEW", "SCOPE_METADATA_MISSING", "Review entry lacks scope metadata.", group=group, term=term, expected_any_of=list(SCOPE_FIELDS))

    check_allowed_paths(group, term, value, known_paths, findings)


def build_report(review_path: Path, inventory_path: Path) -> Dict[str, object]:
    review_data = load_json(review_path)
    known_paths = inventory_paths(load_json(inventory_path))
    findings: List[Dict[str, object]] = []

    for top_field in ("authority_limit", "authority_chain", "governance_position"):
        if top_field not in review_data:
            add_finding(findings, "REVIEW", "TOP_LEVEL_FIELD_MISSING", "Review file is missing a top-level governance field.", field=top_field)

    group_counts: Dict[str, int] = {}
    for group in RULE_GROUPS:
        entries = review_data.get(group, {})
        if not isinstance(entries, dict):
            add_finding(findings, "BLOCKER", "RULE_GROUP_NOT_OBJECT", "Rule group must be a JSON object.", group=group)
            group_counts[group] = 0
            continue
        group_counts[group] = len(entries)
        for term, value in sorted(entries.items(), key=lambda item: str(item[0])):
            check_entry(group, str(term), value, known_paths, findings)

    severity_counts: Dict[str, int] = {}
    for finding in findings:
        severity = str(finding.get("severity", "REVIEW"))
        severity_counts[severity] = severity_counts.get(severity, 0) + 1

    if severity_counts.get("BLOCKER", 0):
        status = "BLOCKED"
    elif findings:
        status = "REVIEW"
    else:
        status = "READY"

    return {
        "report_id": "ZPE_REVIEW_LIFECYCLE_REPORT",
        "authority_limit": "REVIEW_EVIDENCE_NOT_DOCTRINE",
        "status": status,
        "review_file": normalize_path(review_path),
        "inventory_file": normalize_path(inventory_path),
        "known_source_path_count": len(known_paths),
        "rule_group_counts": group_counts,
        "finding_count": len(findings),
        "severity_counts": severity_counts,
        "findings": findings,
        "scanner_boundary": {
            "does_not_define_doctrine": True,
            "does_not_change_source": True,
            "does_not_auto_fix": True,
        },
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Scan governance review entries for lifecycle drift.")
    parser.add_argument("--review-file", default=str(DEFAULT_REVIEW_FILE))
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        report = build_report(Path(args.review_file), Path(args.inventory))
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(text)
        else:
            output = Path(args.output)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote review lifecycle report: {output}")
            print(f"Review lifecycle status: {report['status']}")
        return 0 if report["status"] in {"READY", "REVIEW"} else 2
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
