#!/usr/bin/env python3
"""Validate deterministic retrieval surfaces for one ZPE source target.

This tool compares source inventory, route-impact output, and retrieval-neighborhood
output for a target. It verifies that generated retrieval context is internally
consistent, sorted deterministically, and grounded in inventory paths.

It is governance evidence only. It does not define doctrine, rewrite source,
auto-fix findings, approve source changes, authorize merge, or mutate repository
truth.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set, Tuple

BASE_DIR = Path("80-generated-inventory")
DEFAULT_INVENTORY = BASE_DIR / "zpe_source_inventory.json"
DEFAULT_ROUTE = BASE_DIR / "zpe_route_impact_report.json"
DEFAULT_NEIGHBORHOOD = BASE_DIR / "latest_retrieval_neighborhood.json"
DEFAULT_OUTPUT = BASE_DIR / "zpe_retrieval_determinism_report.json"


ALLOWED_STATUS_VALUES = {"READY", "REVIEW", "BLOCKED"}


def load_json(path: Path, required: bool = True) -> Dict[str, object]:
    if not path.exists():
        if required:
            raise RuntimeError(f"required artifact missing: {path}")
        return {}
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise RuntimeError(f"artifact is not a JSON object: {path}")
    return data


def as_list(value: object) -> List[object]:
    return value if isinstance(value, list) else []


def as_str_list(value: object) -> List[str]:
    return [str(item) for item in as_list(value) if str(item).strip()]


def normalize_path(value: object) -> str:
    return str(value or "").strip().replace("\\", "/")


def add_finding(findings: List[Dict[str, object]], severity: str, finding_type: str, reason: str, **details: object) -> None:
    findings.append({"severity": severity, "type": finding_type, "reason": reason, **details})


def inventory_entries(inventory: Dict[str, object]) -> List[Dict[str, object]]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        raise RuntimeError("inventory entries missing or invalid")
    return [entry for entry in entries if isinstance(entry, dict)]


def find_target(entries: Sequence[Dict[str, object]], target: str) -> Optional[Dict[str, object]]:
    normalized_target = normalize_path(target)
    matches = [
        entry
        for entry in entries
        if str(entry.get("DOC_ID") or "") == target or normalize_path(entry.get("path")) == normalized_target
    ]
    if not matches:
        return None
    if len(matches) > 1:
        raise RuntimeError(f"target ambiguous in inventory: {target}")
    return matches[0]


def entry_maps(entries: Sequence[Dict[str, object]]) -> Tuple[Dict[str, Dict[str, object]], Dict[str, Dict[str, object]]]:
    by_doc: Dict[str, Dict[str, object]] = {}
    by_path: Dict[str, Dict[str, object]] = {}
    for entry in entries:
        doc_id = str(entry.get("DOC_ID") or "")
        path = normalize_path(entry.get("path"))
        if doc_id:
            by_doc[doc_id] = entry
        if path:
            by_path[path] = entry
    return by_doc, by_path


def sorted_doc_items(items: Sequence[object]) -> List[str]:
    doc_ids = [str(item.get("DOC_ID") or "") for item in items if isinstance(item, dict) and item.get("DOC_ID")]
    return doc_ids


def assert_sorted_by_doc_id(items: Sequence[object], findings: List[Dict[str, object]], path: str, field: str) -> None:
    actual = sorted_doc_items(items)
    expected = sorted(actual)
    if actual != expected:
        add_finding(
            findings,
            "REVIEW",
            "NON_DETERMINISTIC_DOC_ID_ORDER",
            "A retrieval collection is not sorted by DOC_ID, which can create unstable AI context ordering.",
            artifact=path,
            field=field,
            actual=actual,
            expected=expected,
        )


def assert_sorted_desc_score(items: Sequence[object], findings: List[Dict[str, object]], path: str, field: str) -> None:
    scores: List[int] = []
    for item in items:
        if isinstance(item, dict) and "score" in item:
            try:
                scores.append(int(item.get("score", 0)))
            except Exception:
                add_finding(
                    findings,
                    "REVIEW",
                    "NON_NUMERIC_RETRIEVAL_SCORE",
                    "A retrieval collection score could not be parsed as an integer.",
                    artifact=path,
                    field=field,
                    item=item,
                )
    if scores != sorted(scores, reverse=True):
        add_finding(
            findings,
            "REVIEW",
            "NON_DETERMINISTIC_SCORE_ORDER",
            "A scored retrieval collection is not sorted by descending score.",
            artifact=path,
            field=field,
            actual=scores,
            expected=sorted(scores, reverse=True),
        )


def validate_doc_paths(
    items: Sequence[object],
    by_doc: Dict[str, Dict[str, object]],
    findings: List[Dict[str, object]],
    artifact: str,
    field: str,
) -> None:
    for item in items:
        if not isinstance(item, dict):
            continue
        doc_id = str(item.get("DOC_ID") or "")
        if not doc_id or doc_id == "None":
            continue
        expected = by_doc.get(doc_id)
        if not expected:
            add_finding(
                findings,
                "REVIEW",
                "RETRIEVAL_DOC_NOT_IN_INVENTORY",
                "A generated retrieval item references a DOC_ID that is not present in the source inventory.",
                artifact=artifact,
                field=field,
                DOC_ID=doc_id,
            )
            continue
        expected_path = normalize_path(expected.get("path"))
        actual_path = normalize_path(item.get("path"))
        if actual_path and actual_path != expected_path:
            add_finding(
                findings,
                "REVIEW",
                "RETRIEVAL_PATH_MISMATCH",
                "A generated retrieval item path does not match the inventory path for its DOC_ID.",
                artifact=artifact,
                field=field,
                DOC_ID=doc_id,
                actual_path=actual_path,
                expected_path=expected_path,
            )


def route_doc_ids(route: Dict[str, object]) -> Set[str]:
    docs: Set[str] = set()
    for item in as_list(route.get("likely_affected")):
        if isinstance(item, dict) and item.get("DOC_ID"):
            docs.add(str(item.get("DOC_ID")))
    return docs


def neighborhood_doc_ids(neighborhood: Dict[str, object]) -> Set[str]:
    fields = [
        "direct_dependencies",
        "reverse_dependencies",
        "shared_token_neighbors",
        "route_impact_neighbors",
        "recommended_retrieval_set",
    ]
    docs: Set[str] = set()
    for field in fields:
        for item in as_list(neighborhood.get(field)):
            if isinstance(item, dict) and item.get("DOC_ID"):
                docs.add(str(item.get("DOC_ID")))
    return docs


def validate_target_alignment(
    target: str,
    target_entry: Dict[str, object],
    route: Dict[str, object],
    neighborhood: Dict[str, object],
    findings: List[Dict[str, object]],
) -> None:
    expected_doc_id = str(target_entry.get("DOC_ID") or "")
    expected_path = normalize_path(target_entry.get("path"))

    for artifact_name, artifact in [("route", route), ("neighborhood", neighborhood)]:
        target_payload = artifact.get("target", {})
        if not isinstance(target_payload, dict):
            add_finding(
                findings,
                "REVIEW",
                "MISSING_TARGET_PAYLOAD",
                "A retrieval-related artifact is missing a target object.",
                artifact=artifact_name,
            )
            continue
        actual_doc_id = str(target_payload.get("DOC_ID") or "")
        actual_path = normalize_path(target_payload.get("path"))
        if actual_doc_id and actual_doc_id != expected_doc_id:
            add_finding(
                findings,
                "BLOCKER",
                "TARGET_DOC_ID_MISMATCH",
                "A retrieval-related artifact target DOC_ID does not match the requested inventory target.",
                artifact=artifact_name,
                target=target,
                actual_doc_id=actual_doc_id,
                expected_doc_id=expected_doc_id,
            )
        if actual_path and actual_path != expected_path:
            add_finding(
                findings,
                "BLOCKER",
                "TARGET_PATH_MISMATCH",
                "A retrieval-related artifact target path does not match the requested inventory target.",
                artifact=artifact_name,
                target=target,
                actual_path=actual_path,
                expected_path=expected_path,
            )


def validate_report(target: str, inventory: Dict[str, object], route: Dict[str, object], neighborhood: Dict[str, object]) -> Dict[str, object]:
    findings: List[Dict[str, object]] = []
    entries = inventory_entries(inventory)
    by_doc, _by_path = entry_maps(entries)
    target_entry = find_target(entries, target)
    if not target_entry:
        add_finding(
            findings,
            "BLOCKER",
            "TARGET_NOT_IN_INVENTORY",
            "Requested retrieval target is not present in the source inventory.",
            target=target,
        )
        target_payload: Dict[str, object] = {"input": target}
    else:
        target_payload = {
            "input": target,
            "DOC_ID": target_entry.get("DOC_ID"),
            "path": target_entry.get("path"),
        }
        validate_target_alignment(target, target_entry, route, neighborhood, findings)

    retrieval_collections = {
        "direct_dependencies": as_list(neighborhood.get("direct_dependencies")),
        "reverse_dependencies": as_list(neighborhood.get("reverse_dependencies")),
        "shared_token_neighbors": as_list(neighborhood.get("shared_token_neighbors")),
        "route_impact_neighbors": as_list(neighborhood.get("route_impact_neighbors")),
        "recommended_retrieval_set": as_list(neighborhood.get("recommended_retrieval_set")),
    }

    for field, items in retrieval_collections.items():
        validate_doc_paths(items, by_doc, findings, "latest_retrieval_neighborhood.json", field)

    assert_sorted_desc_score(retrieval_collections["shared_token_neighbors"], findings, "latest_retrieval_neighborhood.json", "shared_token_neighbors")
    assert_sorted_by_doc_id(retrieval_collections["recommended_retrieval_set"], findings, "latest_retrieval_neighborhood.json", "recommended_retrieval_set")

    route_items = as_list(route.get("likely_affected"))
    validate_doc_paths(route_items, by_doc, findings, "zpe_route_impact_report.json", "likely_affected")
    assert_sorted_desc_score(route_items, findings, "zpe_route_impact_report.json", "likely_affected")

    route_neighbor_docs = {str(item.get("DOC_ID")) for item in retrieval_collections["route_impact_neighbors"] if isinstance(item, dict) and item.get("DOC_ID")}
    route_docs = route_doc_ids(route)
    if route_neighbor_docs and not route_neighbor_docs.issubset(route_docs):
        add_finding(
            findings,
            "REVIEW",
            "ROUTE_NEIGHBOR_NOT_IN_ROUTE_IMPACT",
            "Retrieval neighborhood includes route-impact neighbors not present in route-impact output.",
            extra_docs=sorted(route_neighbor_docs - route_docs),
        )

    recommended_docs = {str(item.get("DOC_ID")) for item in retrieval_collections["recommended_retrieval_set"] if isinstance(item, dict) and item.get("DOC_ID")}
    neighborhood_docs = neighborhood_doc_ids(neighborhood)
    missing_from_recommended = sorted((neighborhood_docs - recommended_docs) - {str(target_payload.get("DOC_ID") or "")})
    if missing_from_recommended:
        add_finding(
            findings,
            "REVIEW",
            "NEIGHBOR_NOT_IN_RECOMMENDED_SET",
            "A generated neighbor appears outside the recommended retrieval set. This may be intentional due to caps, but should be reviewable.",
            docs=missing_from_recommended,
        )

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
        "report_id": "ZPE_RETRIEVAL_DETERMINISM_REPORT",
        "authority_limit": "RETRIEVAL_VALIDATION_EVIDENCE_NOT_DOCTRINE",
        "status": status,
        "target": target_payload,
        "inventory_entry_count": len(entries),
        "route_impact_doc_count": len(route_doc_ids(route)),
        "neighborhood_doc_count": len(neighborhood_doc_ids(neighborhood)),
        "recommended_retrieval_count": len(recommended_docs),
        "finding_count": len(findings),
        "severity_counts": severity_counts,
        "findings": findings,
        "validator_boundary": {
            "does_not_define_doctrine": True,
            "does_not_approve_source_changes": True,
            "does_not_authorize_merge": True,
            "does_not_mutate_repository_truth": True,
            "does_not_generate_source_skeletons": True,
        },
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Validate ZPE retrieval determinism for one target using generated artifacts.")
    parser.add_argument("--target", required=True, help="Target DOC_ID or repository path.")
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--route", default=str(DEFAULT_ROUTE))
    parser.add_argument("--neighborhood", default=str(DEFAULT_NEIGHBORHOOD))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        report = validate_report(
            args.target,
            load_json(Path(args.inventory)),
            load_json(Path(args.route)),
            load_json(Path(args.neighborhood)),
        )
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(text)
        else:
            output = Path(args.output)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote retrieval determinism report: {output}")
            print(f"Retrieval determinism status: {report['status']}")
        return 0 if str(report.get("status")) in ALLOWED_STATUS_VALUES - {"BLOCKED"} else 2
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
