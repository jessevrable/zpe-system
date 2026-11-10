#!/usr/bin/env python3
"""Detect likely ownership overlap across ZPE source documents."""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import DefaultDict, Dict, Iterable, List, Optional, Tuple

from zpe_governance_policy import overlap_severity

LIST_KEYS = ["OWNS", "PRIMARY_SCOPE", "RULE_ID"]
DEFAULT_OVERRIDES = Path("tools/zpe_overlap_policy_overrides.json")
KNOWN_STATUSES = {"ACTIVE", "DRAFT", "IMPLEMENTED", "INTEGRATED", "SUPERSEDED", "REJECTED", "HISTORICAL"}
HISTORICAL_STATUSES = {"SUPERSEDED", "REJECTED", "HISTORICAL"}
APPROVAL_STATUSES = {
    "APPROVED_SHARED_BOUNDARY", "APPROVED_SHARED_RULE_ID_REVIEW",
    "APPROVED_FOUNDATION_OVERLAP", "APPROVED_SEMANTIC_FOUNDATION_OVERLAP",
    "APPROVED_SPLIT_GOALS_BOUNDARY", "APPROVED_ROUTING_LAYER_OVERLAP",
    "APPROVED_MIGRATION_TRACE_OVERLAP",
}


def status_context(status: str) -> str:
    """Context only: lifecycle labels never exempt a collision or change severity."""
    if status == "ACTIVE":
        return "ACTIVE"
    if status in HISTORICAL_STATUSES:
        return "HISTORICAL"
    if status == "DRAFT":
        return "DRAFT"
    if status in KNOWN_STATUSES:
        return "OTHER_LIFECYCLE"
    return "UNKNOWN"


def owner_identity(owners: object) -> Optional[List[Tuple[str, str, str]]]:
    """Validate exact, repository-relative owner identities without coercion."""
    if not isinstance(owners, list) or len(owners) < 2:
        return None
    identities = []
    for owner in owners:
        if not isinstance(owner, dict):
            return None
        fields = tuple(owner.get(key) for key in ("DOC_ID", "path", "STATUS"))
        if any(not isinstance(value, str) or not value or value != value.strip() for value in fields):
            return None
        doc_id, path, status = fields
        if doc_id == "UNKNOWN" or status not in KNOWN_STATUSES:
            return None
        if (
            path == "UNKNOWN" or "\\" in path or ":" in path or path.startswith("/")
            or any(part in {"", ".", ".."} for part in path.split("/"))
        ):
            return None
        identities.append((doc_id, path, status))
    if len(set(identities)) != len(identities) or len({item[0] for item in identities}) != len(identities):
        return None
    return sorted(identities)


def approval_binding_issue(decision: object, owners: object) -> Optional[str]:
    """Receipt validation is consistency evidence, not authentication of approval."""
    if not isinstance(decision, dict):
        return "MALFORMED_RECEIPT"
    if (
        not isinstance(decision.get("status"), str)
        or decision["status"] not in APPROVAL_STATUSES
        or not isinstance(decision.get("reason"), str)
        or not decision["reason"].strip()
    ):
        return "MALFORMED_RECEIPT"
    binding = decision.get("binding")
    if binding is None:
        return "MISSING_OWNER_BINDING"
    if not isinstance(binding, dict) or type(binding.get("schema_version")) is not int or binding["schema_version"] != 1:
        return "MALFORMED_OWNER_BINDING"
    expected = owner_identity(binding.get("owners"))
    if expected is None:
        return "MALFORMED_OWNER_BINDING"
    actual = owner_identity(owners)
    if actual is None:
        return "INVALID_CURRENT_OWNERS"
    if actual != expected:
        return "OWNER_BINDING_MISMATCH"
    return None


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


def adjudicate(token: str, base_severity: str, overrides: Dict[str, object], owners: object = None) -> Dict[str, object]:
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
        issue = approval_binding_issue(decision, owners)
        # REVIEW receipts cannot downgrade a high-risk token, even with a match.
        if base_severity == "HIGH":
            issue = "HIGH_SEVERITY_NOT_APPROVABLE"
        if issue:
            return {
                "severity": "HIGH" if base_severity == "HIGH" else "REVIEW",
                "adjudication": "REVIEW_REQUIRED",
                "adjudication_detail": decision,
                "adjudication_issue": issue,
            }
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
        status = str(entry.get("STATUS") or "UNKNOWN")

        for key in LIST_KEYS:
            for value in sorted(set(normalize(entry.get(key, [])))):
                overlaps[f"{key}:{value}"].append({
                    "DOC_ID": doc_id, "path": path, "STATUS": status,
                    "status_context": status_context(status),
                })

    collisions: Dict[str, Dict[str, object]] = {}
    severity_counts: DefaultDict[str, int] = defaultdict(int)
    adjudication_counts: DefaultDict[str, int] = defaultdict(int)
    base_severity_counts: DefaultDict[str, int] = defaultdict(int)
    context_counts: DefaultDict[str, int] = defaultdict(int)

    for token, owners in overlaps.items():
        unique_docs = sorted({owner["DOC_ID"] for owner in owners})
        if len(unique_docs) > 1:
            base_severity = overlap_severity(token)
            decision = adjudicate(token, base_severity, overrides, owners)
            contexts = sorted({owner["status_context"] for owner in owners})
            context = contexts[0] if len(contexts) == 1 else "MIXED"
            base_severity_counts[base_severity] += 1
            context_counts[context] += 1
            severity = str(decision["severity"])
            adjudication = str(decision["adjudication"])
            severity_counts[severity] += 1
            adjudication_counts[adjudication] += 1
            collisions[token] = {
                "severity": severity,
                "base_severity": base_severity,
                "adjudication": adjudication,
                "adjudication_detail": decision.get("adjudication_detail"),
                "adjudication_issue": decision.get("adjudication_issue"),
                "status_context": context,
                "owner_contexts": contexts,
                "active_owner_count": len({owner["DOC_ID"] for owner in owners if owner["STATUS"] == "ACTIVE"}),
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
        "base_severity_counts": dict(base_severity_counts),
        "status_context_counts": dict(context_counts),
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
