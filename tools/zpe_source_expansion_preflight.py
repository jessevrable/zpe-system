#!/usr/bin/env python3
"""Run source-expansion preflight checks for ZPE source governance.

This is repository governance verification only. It inspects source metadata,
folder/DOC_ID routing, and required routing-obligation surfaces before source
expansion work is treated as complete. It does not create doctrine, rewrite
source, update indexes, auto-fix findings, approve source work, or authorize
merge.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Tuple

from zpe_source_sections import has_final_or_acceptance

DEFAULT_INVENTORY = Path("80-generated-inventory/zpe_source_inventory.json")
DEFAULT_OUTPUT = Path("80-generated-inventory/zpe_source_expansion_preflight_report.json")

REQUIRED_METADATA = [
    "DOC_ID",
    "DOC_TITLE",
    "DOC_TYPE",
    "STATUS",
    "VERSION",
    "LAST_UPDATED",
    "PRIMARY_SCOPE",
    "OWNS",
    "DOES_NOT_OWN",
    "DEPENDS_ON",
    "RELATED_DOCS",
]

SOURCE_FOLDER_RULES: Sequence[Tuple[str, Sequence[str]]] = [
    ("00-source-control/", ("ZPE",)),
    ("01-registries/", ("ZPE-REGISTRY",)),
    ("02-vocabulary/", ("ZPE-VOCAB",)),
    ("03-system-graph/", ("ZPE-GRAPH",)),
    ("20-build-readiness/", ("ZPE-BUILD",)),
]

SOURCE_CREATION_HINTS = {
    "create",
    "creation",
    "new",
    "add",
    "source creation",
    "source document creation",
    "source expansion",
    "source-expansion",
    "expansion",
    "skeleton",
}


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        raise RuntimeError(f"required artifact missing: {path}")
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise RuntimeError(f"artifact is not a JSON object: {path}")
    return data


def normalize_path(value: str) -> str:
    return value.strip().replace("\\", "/")


def inventory_entries(inventory: Dict[str, object]) -> List[Dict[str, object]]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        raise RuntimeError("inventory entries missing or invalid")
    return [entry for entry in entries if isinstance(entry, dict)]


def find_target(entries: Sequence[Dict[str, object]], target: str) -> Optional[Dict[str, object]]:
    normalized_target = normalize_path(target)
    for entry in entries:
        if str(entry.get("path") or "") == normalized_target:
            return entry
        if str(entry.get("DOC_ID") or "") == target:
            return entry
    return None


def list_value_missing(entry: Dict[str, object], key: str) -> bool:
    value = entry.get(key)
    if isinstance(value, list):
        return not any(str(item).strip() for item in value)
    return not str(value or "").strip()


def add_finding(findings: List[Dict[str, object]], severity: str, finding_type: str, reason: str, **details: object) -> None:
    finding: Dict[str, object] = {
        "severity": severity,
        "type": finding_type,
        "reason": reason,
    }
    finding.update(details)
    findings.append(finding)


def infer_folder_rule(path: str) -> Optional[Tuple[str, Sequence[str]]]:
    for prefix, doc_prefixes in SOURCE_FOLDER_RULES:
        if path.startswith(prefix):
            return prefix, doc_prefixes
    return None


def creation_intent(change_type: str, change_summary: str) -> bool:
    haystack = f"{change_type} {change_summary}".lower().replace("_", " ")
    return any(hint in haystack for hint in SOURCE_CREATION_HINTS)


def classify_target(target: str, entry: Optional[Dict[str, object]], change_type: str, change_summary: str) -> str:
    if entry:
        return "EXISTING_SOURCE_DOCUMENT"
    if normalize_path(target).endswith(".md") and creation_intent(change_type, change_summary):
        return "POTENTIAL_NEW_SOURCE_PATH"
    if normalize_path(target).endswith(".md"):
        return "UNRESOLVED_MARKDOWN_TARGET"
    return "NON_SOURCE_OR_UNRESOLVED_TARGET"


def verify_existing_source(entry: Dict[str, object], findings: List[Dict[str, object]]) -> None:
    path = str(entry.get("path") or "")
    doc_id = str(entry.get("DOC_ID") or "")

    for key in REQUIRED_METADATA:
        if list_value_missing(entry, key):
            add_finding(
                findings,
                "HIGH",
                "REQUIRED_METADATA_MISSING",
                "Source document inventory entry is missing required metadata for source expansion preflight.",
                key=key,
                path=path,
                doc_id=doc_id,
            )

    folder_rule = infer_folder_rule(path)
    if folder_rule:
        folder_prefix, doc_prefixes = folder_rule
        if doc_id and not any(doc_id.startswith(prefix) for prefix in doc_prefixes):
            add_finding(
                findings,
                "HIGH",
                "DOC_ID_FOLDER_FAMILY_MISMATCH",
                "DOC_ID family does not match the expected source family for the target folder.",
                path=path,
                doc_id=doc_id,
                expected_doc_id_prefixes=list(doc_prefixes),
                folder_prefix=folder_prefix,
            )
    elif path.startswith("10-domains/"):
        add_finding(
            findings,
            "REVIEW",
            "DOMAIN_FOLDER_REQUIRES_DOMAIN_INDEX_CHECK",
            "Domain source placement requires domain-index and authority-lane review.",
            path=path,
            doc_id=doc_id,
        )
    elif path.startswith("80-generated-inventory/"):
        add_finding(
            findings,
            "HIGH",
            "GENERATED_ARTIFACT_CANNOT_BE_SOURCE_EXPANSION_TARGET",
            "Generated inventory artifacts cannot become source expansion authority.",
            path=path,
            doc_id=doc_id,
        )

    section_ids = entry.get("SECTION_ID", [])
    if not isinstance(section_ids, list) or not section_ids:
        add_finding(
            findings,
            "HIGH",
            "NO_SECTION_IDS",
            "Source document has no SECTION_ID entries in inventory.",
            path=path,
            doc_id=doc_id,
        )
        return

    if not has_final_or_acceptance(entry):
        add_finding(
            findings,
            "REVIEW",
            "NO_FINAL_RULE_OR_ACCEPTANCE_SECTION",
            "Source document lacks a FINAL_RULE, ACCEPTANCE_CHECK, or structurally supported scoped acceptance section in inventory.",
            path=path,
            doc_id=doc_id,
        )


def source_obligations(classification: str, path: str) -> List[str]:
    common = [
        "Confirm work type and source-change classification before editing.",
        "Confirm affected indexes, routes, and maps before treating source work as complete.",
        "Read the created or modified source back from the repository before completion.",
        "Treat generated artifacts as validation evidence only, not approval.",
    ]
    if classification == "POTENTIAL_NEW_SOURCE_PATH":
        return [
            "Confirm target source family, folder, DOC_ID family, document type, and status before full creation.",
            "Produce a skeleton checkpoint first when the source is material.",
            "Update repository source index, domain/source-family index when applicable, work-type routes when required, behavior routes when behavior is affected, authority routes when authority is affected, and dependency maps when relationships change.",
            *common,
        ]
    if path.startswith("10-domains/"):
        return [
            "Confirm domain source index obligations.",
            "Confirm authority-lane routing obligations.",
            *common,
        ]
    return common


def build_report(
    inventory: Dict[str, object],
    target: str,
    change_type: str,
    change_summary: str,
) -> Dict[str, object]:
    entries = inventory_entries(inventory)
    target_entry = find_target(entries, target)
    normalized_target = normalize_path(target)
    classification = classify_target(normalized_target, target_entry, change_type, change_summary)
    findings: List[Dict[str, object]] = []

    if classification == "EXISTING_SOURCE_DOCUMENT" and target_entry:
        verify_existing_source(target_entry, findings)
    elif classification == "POTENTIAL_NEW_SOURCE_PATH":
        add_finding(
            findings,
            "REVIEW",
            "POTENTIAL_NEW_SOURCE_REQUIRES_ROUTE_REVIEW",
            "Target appears to be a new source path; preflight cannot verify it from inventory until the file exists and inventory is regenerated.",
            path=normalized_target,
        )
    elif classification == "UNRESOLVED_MARKDOWN_TARGET":
        add_finding(
            findings,
            "REVIEW",
            "MARKDOWN_TARGET_NOT_IN_INVENTORY",
            "Markdown target is not present in source inventory. Confirm whether this is a generated artifact, archived file, or not-yet-inventoried source.",
            path=normalized_target,
        )

    severity_counts: Dict[str, int] = {}
    for finding in findings:
        severity = str(finding.get("severity", "REVIEW"))
        severity_counts[severity] = severity_counts.get(severity, 0) + 1

    if severity_counts.get("HIGH", 0):
        status = "BLOCKED"
    elif findings:
        status = "REVIEW"
    elif classification == "NON_SOURCE_OR_UNRESOLVED_TARGET":
        status = "NOT_APPLICABLE"
    else:
        status = "READY"

    target_payload: Dict[str, object] = {
        "input": target,
        "path": normalized_target,
        "classification": classification,
    }
    if target_entry:
        target_payload.update({
            "DOC_ID": target_entry.get("DOC_ID"),
            "inventory_path": target_entry.get("path"),
            "STATUS": target_entry.get("STATUS"),
            "DOC_TYPE": target_entry.get("DOC_TYPE"),
        })

    return {
        "report_id": "ZPE_SOURCE_EXPANSION_PREFLIGHT_REPORT",
        "authority_limit": "GENERATED_PREFLIGHT_EVIDENCE_NOT_DOCTRINE",
        "status": status,
        "target": target_payload,
        "change_type": change_type,
        "change_summary": change_summary,
        "inventory_entry_count": len(entries),
        "finding_count": len(findings),
        "severity_counts": severity_counts,
        "findings": findings,
        "obligations": source_obligations(classification, normalized_target),
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run ZPE source-expansion preflight checks against source inventory.")
    parser.add_argument("--target", required=True, help="Target DOC_ID or repository path to preflight.")
    parser.add_argument("--change-type", default="", help="Change classification used to infer source creation intent.")
    parser.add_argument("--change-summary", default="", help="Change summary used to infer source creation intent.")
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        inventory = load_json(Path(args.inventory))
        report = build_report(inventory, args.target, args.change_type, args.change_summary)
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(text)
        else:
            output = Path(args.output)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote source expansion preflight report: {output}")
            print(f"Source expansion preflight status: {report['status']}")
        return 0 if report["status"] in {"READY", "REVIEW", "NOT_APPLICABLE"} else 2
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
