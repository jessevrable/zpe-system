#!/usr/bin/env python3
"""Verify source creation protocol routing evidence.

This standalone checker inspects changed-file target selection and source
inventory evidence for source creation/modification protocol risks. It is
reporting infrastructure only: it does not create source documents, update
indexes, alter routes, complete source promotion, or replace human review.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Mapping, Sequence, Set

from zpe_source_sections import has_final_or_acceptance

BASE_DIR = Path("80-generated-inventory")
DEFAULT_CHANGED_TARGETS = BASE_DIR / "latest_changed_file_targets.json"
DEFAULT_INVENTORY = BASE_DIR / "zpe_source_inventory.json"
DEFAULT_OUTPUT = BASE_DIR / "zpe_source_creation_protocol_report.json"

REPOSITORY_SOURCE_INDEX = "01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md"
WORK_TYPE_ROUTE_INDEX = "01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md"
BEHAVIOR_ROUTE_INDEX = "01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md"
AUTHORITY_ROUTE_INDEX = "01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md"
SOURCE_CREATION_PROTOCOL_INDEX = "01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md"
DEPENDENCY_MAP_PREFIXES = ("03-system-graph/",)
DOMAIN_PREFIX = "10-domains/"
ARCHIVE_PREFIX = "90-archive/"
GENERATED_PREFIX = "80-generated-inventory/"
SOURCE_PREFIXES = (
    "00-source-control/",
    "01-registries/",
    "02-vocabulary/",
    "03-system-graph/",
    "10-domains/",
    "20-build-readiness/",
)
SOURCE_STATUS_VALUES = {
    "ACTIVE",
    "CURRENT_ACTIVE",
    "CURRENT_ACTIVE_HELPER",
    "ASSIGNED_ACTIVE_CURRENT",
    "ASSIGNED_ACTIVE_INDEX",
    "ASSIGNED_ACTIVE_HELPER",
}
REQUIRED_METADATA = (
    "DOC_ID",
    "DOC_TITLE",
    "DOC_TYPE",
    "STATUS",
    "PRIMARY_SCOPE",
    "OWNS",
    "DOES_NOT_OWN",
    "DEPENDS_ON",
    "RELATED_DOCS",
)


def normalize_path(value: object) -> str:
    return str(value or "").strip().replace("\\", "/")


def as_list(value: object) -> List[str]:
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]
    if isinstance(value, str) and value.strip():
        return [value.strip()]
    return []


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        raise RuntimeError(f"required artifact missing: {path}")
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise RuntimeError(f"artifact is not a JSON object: {path}")
    return data


def inventory_entries(inventory: Mapping[str, object]) -> List[Dict[str, object]]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        raise RuntimeError("inventory entries missing or invalid")
    return [entry for entry in entries if isinstance(entry, dict)]


def inventory_by_path(inventory: Mapping[str, object]) -> Dict[str, Dict[str, object]]:
    result: Dict[str, Dict[str, object]] = {}
    for entry in inventory_entries(inventory):
        path = normalize_path(entry.get("path"))
        if path:
            result[path] = entry
    return result


def add_finding(findings: List[Dict[str, object]], severity: str, finding_type: str, reason: str, **details: object) -> None:
    findings.append({"severity": severity, "type": finding_type, "reason": reason, **details})


def changed_files(report: Mapping[str, object]) -> List[str]:
    return sorted(dict.fromkeys(normalize_path(path) for path in as_list(report.get("changed_files"))))


def active_source_paths(report: Mapping[str, object]) -> List[str]:
    return sorted(dict.fromkeys(normalize_path(path) for path in as_list(report.get("active_source_paths"))))


def related_active_source_paths(report: Mapping[str, object]) -> List[str]:
    return sorted(dict.fromkeys(normalize_path(path) for path in as_list(report.get("related_active_source_paths"))))


def markdown_non_source_paths(report: Mapping[str, object]) -> List[str]:
    return sorted(dict.fromkeys(normalize_path(path) for path in as_list(report.get("markdown_non_source_paths"))))


def source_like_path(path: str) -> bool:
    return path.endswith(".md") and path.startswith(SOURCE_PREFIXES)


def is_generated_or_archive(path: str) -> bool:
    return path.startswith(GENERATED_PREFIX) or path.startswith(ARCHIVE_PREFIX)


def source_status(entry: Mapping[str, object]) -> str:
    return str(entry.get("STATUS") or "").strip().upper()


def is_active_source(entry: Mapping[str, object]) -> bool:
    status = source_status(entry)
    return status in SOURCE_STATUS_VALUES or status == "ACTIVE"


def missing_required_metadata(entry: Mapping[str, object]) -> List[str]:
    missing: List[str] = []
    for key in REQUIRED_METADATA:
        value = entry.get(key)
        if isinstance(value, list):
            if not any(str(item).strip() for item in value):
                missing.append(key)
        elif not str(value or "").strip():
            missing.append(key)
    return missing


def section_ids(entry: Mapping[str, object]) -> Set[str]:
    return set(as_list(entry.get("SECTION_ID")))


def changed_any(changed: Set[str], paths: Sequence[str]) -> bool:
    return any(path in changed for path in paths)


def domain_index_expected(path: str) -> bool:
    return path.startswith(DOMAIN_PREFIX)


def behavior_route_expected(entry: Mapping[str, object]) -> bool:
    scope = " ".join(as_list(entry.get("PRIMARY_SCOPE")) + as_list(entry.get("OWNS"))).upper()
    return any(token in scope for token in ("BEHAVIOR", "WORKFLOW", "PROCESS", "USER", "ACCESS", "PERMISSION"))


def authority_route_expected(entry: Mapping[str, object]) -> bool:
    scope = " ".join(as_list(entry.get("PRIMARY_SCOPE")) + as_list(entry.get("OWNS")) + as_list(entry.get("DOES_NOT_OWN"))).upper()
    return any(token in scope for token in ("AUTHORITY", "BOUNDARY", "OWNERSHIP", "GOVERNANCE", "CONTRACT", "DOCTRINE"))


def dependency_map_expected(entry: Mapping[str, object]) -> bool:
    deps = as_list(entry.get("DEPENDS_ON"))
    related = as_list(entry.get("RELATED_DOCS"))
    return len(deps) > 5 or len(related) > 5


def validate_non_source_markdown(paths: Sequence[str], findings: List[Dict[str, object]]) -> None:
    for path in paths:
        if not path.endswith(".md"):
            continue
        if is_generated_or_archive(path):
            add_finding(
                findings,
                "REVIEW",
                "NON_CURRENT_MARKDOWN_CHANGED",
                "Changed markdown path is generated or archived material rather than current source.",
                path=path,
            )
        elif source_like_path(path):
            add_finding(
                findings,
                "HIGH",
                "SOURCE_LIKE_MARKDOWN_NOT_IN_INVENTORY",
                "Changed markdown path is in a source-controlled folder but is not present as a source inventory entry.",
                path=path,
            )
        else:
            add_finding(
                findings,
                "REVIEW",
                "MARKDOWN_NOT_CLASSIFIED_AS_SOURCE",
                "Changed markdown path is not classified as current source in the changed-file target report.",
                path=path,
            )


def validate_source_entry(path: str, entry: Mapping[str, object], changed: Set[str], findings: List[Dict[str, object]]) -> None:
    missing = missing_required_metadata(entry)
    if missing:
        add_finding(
            findings,
            "HIGH",
            "CHANGED_SOURCE_METADATA_INCOMPLETE",
            "Changed source inventory entry is missing required metadata for source creation protocol verification.",
            path=path,
            missing_metadata=missing,
        )

    if not is_active_source(entry):
        add_finding(
            findings,
            "REVIEW",
            "CHANGED_SOURCE_NOT_ACTIVE",
            "Changed source is not classified as active/current; confirm whether routing should include or exclude it.",
            path=path,
            status=source_status(entry),
        )

    ids = section_ids(entry)
    if not ids:
        add_finding(
            findings,
            "HIGH",
            "CHANGED_SOURCE_HAS_NO_SECTION_IDS",
            "Changed source has no SECTION_ID evidence in inventory.",
            path=path,
        )
    elif not has_final_or_acceptance(entry):
        add_finding(
            findings,
            "REVIEW",
            "CHANGED_SOURCE_LACKS_FINAL_OR_ACCEPTANCE_SECTION",
            "Changed source lacks FINAL_RULE, ACCEPTANCE_CHECK, or structurally supported scoped acceptance inventory evidence.",
            path=path,
        )

    if path not in changed:
        return

    if REPOSITORY_SOURCE_INDEX not in changed and path != REPOSITORY_SOURCE_INDEX:
        add_finding(
            findings,
            "REVIEW",
            "REPOSITORY_SOURCE_INDEX_NOT_CHANGED",
            "A current source document changed without a repository source index change; confirm index update is unnecessary or explicitly deferred.",
            path=path,
            expected_surface=REPOSITORY_SOURCE_INDEX,
        )

    if domain_index_expected(path) and not any(item.startswith(DOMAIN_PREFIX) and item.endswith("INDEX.md") for item in changed):
        add_finding(
            findings,
            "REVIEW",
            "DOMAIN_INDEX_NOT_CHANGED",
            "A domain source changed without an obvious domain index update; confirm domain routing remains correct.",
            path=path,
        )

    if behavior_route_expected(entry) and BEHAVIOR_ROUTE_INDEX not in changed:
        add_finding(
            findings,
            "REVIEW",
            "BEHAVIOR_ROUTE_NOT_CHANGED",
            "Changed source appears behavior-affecting; confirm behavior-topic routing remains correct or update/defer explicitly.",
            path=path,
            expected_surface=BEHAVIOR_ROUTE_INDEX,
        )

    if authority_route_expected(entry) and AUTHORITY_ROUTE_INDEX not in changed:
        add_finding(
            findings,
            "REVIEW",
            "AUTHORITY_ROUTE_NOT_CHANGED",
            "Changed source appears authority-affecting; confirm authority-lane routing remains correct or update/defer explicitly.",
            path=path,
            expected_surface=AUTHORITY_ROUTE_INDEX,
        )

    if dependency_map_expected(entry) and not any(item.startswith(DEPENDENCY_MAP_PREFIXES) for item in changed if item != path):
        add_finding(
            findings,
            "REVIEW",
            "DEPENDENCY_MAP_NOT_CHANGED",
            "Changed source has broad dependencies or related docs; confirm dependency-map update is unnecessary or explicitly deferred.",
            path=path,
        )


def build_report(changed_target_report: Mapping[str, object], inventory: Mapping[str, object]) -> Dict[str, object]:
    changed = set(changed_files(changed_target_report))
    active_paths = active_source_paths(changed_target_report)
    related_paths = related_active_source_paths(changed_target_report)
    markdown_non_sources = markdown_non_source_paths(changed_target_report)
    sources = inventory_by_path(inventory)
    findings: List[Dict[str, object]] = []

    validate_non_source_markdown(markdown_non_sources, findings)

    for path in sorted(dict.fromkeys([*active_paths, *related_paths])):
        entry = sources.get(path)
        if not entry:
            add_finding(
                findings,
                "HIGH",
                "SELECTED_SOURCE_MISSING_FROM_INVENTORY",
                "Changed-file target selection references a source path that is not present in source inventory.",
                path=path,
            )
            continue
        validate_source_entry(path, entry, changed, findings)

    if active_paths and SOURCE_CREATION_PROTOCOL_INDEX not in changed:
        add_finding(
            findings,
            "REVIEW",
            "SOURCE_CREATION_PROTOCOL_NOT_CHANGED",
            "Source files changed without changing the source creation protocol index; confirm the protocol itself does not need updates.",
            expected_surface=SOURCE_CREATION_PROTOCOL_INDEX,
        )

    severity_counts: Dict[str, int] = {}
    for finding in findings:
        severity = str(finding.get("severity", "REVIEW"))
        severity_counts[severity] = severity_counts.get(severity, 0) + 1

    if severity_counts.get("HIGH", 0):
        status = "BLOCKED"
    elif findings:
        status = "REVIEW"
    elif not changed:
        status = "NOT_APPLICABLE"
    else:
        status = "READY"

    return {
        "report_id": "ZPE_SOURCE_CREATION_PROTOCOL_REPORT",
        "authority_limit": "SOURCE_CREATION_EVIDENCE_NOT_DOCTRINE",
        "status": status,
        "changed_file_count": len(changed),
        "changed_files": sorted(changed),
        "active_source_document_count": len(active_paths),
        "active_source_paths": active_paths,
        "related_active_source_document_count": len(related_paths),
        "related_active_source_paths": related_paths,
        "markdown_non_source_paths": markdown_non_sources,
        "finding_count": len(findings),
        "severity_counts": severity_counts,
        "findings": findings,
        "verifier_boundary": {
            "does_not_create_source": True,
            "does_not_update_indexes": True,
            "does_not_update_routes": True,
            "does_not_complete_source_promotion": True,
        },
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Verify source creation protocol routing evidence.")
    parser.add_argument("--changed-targets", default=str(DEFAULT_CHANGED_TARGETS))
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        report = build_report(load_json(Path(args.changed_targets)), load_json(Path(args.inventory)))
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(text)
        else:
            output = Path(args.output)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote source creation protocol report: {output}")
            print(f"Source creation protocol status: {report['status']}")
        return 0 if report["status"] in {"READY", "REVIEW", "NOT_APPLICABLE"} else 2
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
