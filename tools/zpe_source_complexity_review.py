#!/usr/bin/env python3
"""Generate policy-aware source complexity review surfaces.

This tool is governance observability only. It does not define doctrine and does
not fail source governance by itself. It keeps raw source-complexity scoring
visible, then adjudicates whether complexity appears expected for the source
role or should remain actionable for source-operator review.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Dict, Iterable, List, Tuple

DEFAULT_INVENTORY = Path("80-generated-inventory/zpe_source_inventory.json")
DEFAULT_OUTPUT = Path("80-generated-inventory/zpe_source_complexity_report.json")

FOUNDATIONAL_DOC_IDS = {
    "ZPE-000",
    "ZPE-001",
    "ZPE-002",
    "ZPE-003",
    "ZPE-004",
    "ZPE-005",
    "ZPE-GIT-001",
    "ZPE-PATCH-001",
    "ZPE-SPEC-1",
}

KNOWN_CENTRAL_HUBS = {
    "ZPE-GRAPH-002",
    "ZPE-GOALS-001",
    "ZPE-VOCAB-2",
}

EXPECTED_IDENTITY_BOUNDARY_DOCS = {
    "ZPE-IDENTITY-001",
}

EXPECTED_ACTIVITY_METRIC_BOUNDARY_DOCS = {
    "ZPE-ACTIVITY-002",
}

EXPECTED_APP_BOUNDARY_DOCS = {
    "ZPE-APP-001",
    "ZPE-APP-002",
}

EXPECTED_ACTIVITY_WORKFLOW_STATE_DOCS = {
    "ZPE-ACTIVITY-001",
    "ZPE-ACTIVITY-003",
    "ZPE-ACTIVITY-004",
    "ZPE-ACTIVITY-005",
}

EXPECTED_PROJECTION_SANDBOX_BOUNDARY_DOCS = {
    "ZPE-GOALS-002",
}
EXPECTED_OPERATOR_GUIDE_DOCS = {
    "ZPE-BUILD-005",
    "ZPE-BUILD-006",
}

CENTRAL_CONTRACT_FAMILIES = (
    "ZPE-AUTH-",
    "ZPE-TRUTH-",
    "ZPE-SYNC-",
    "ZPE-COMP-",
    "ZPE-EXCEPTION-",
    "ZPE-OUTPUT-",
)

INDEX_STATUS_BY_DOC_TYPE = {
    "REGISTRY",
}


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def count_list(entry: Dict[str, object], key: str) -> int:
    value = entry.get(key, [])
    return len(value) if isinstance(value, list) else 0


def is_domain_index(entry: Dict[str, object]) -> bool:
    path = str(entry.get("path") or "")
    doc_id = str(entry.get("DOC_ID") or "")
    return (
        path.endswith("_SOURCE_INDEX.md")
        or "SOURCE_INDEX" in path
        or doc_id.endswith("-000")
    )


def is_routing_surface(entry: Dict[str, object]) -> bool:
    doc_type = str(entry.get("DOC_TYPE") or "")
    return doc_type in INDEX_STATUS_BY_DOC_TYPE or is_domain_index(entry)


def raw_severity_for(score: int, routing_surface: bool) -> str:
    if score >= 90:
        return "HIGH_REVIEW"
    if score >= 65:
        return "ELEVATED_REVIEW"
    if routing_surface and score >= 50:
        return "ROUTING_REVIEW"
    if score >= 45:
        return "WATCH"
    return "OBSERVE"


def review_notes(entry: Dict[str, object], metrics: Dict[str, int], routing_surface: bool) -> List[str]:
    notes: List[str] = []

    if metrics["dependency_count"] >= 20:
        notes.append("HIGH_DEPENDENCY_HUB")
    elif metrics["dependency_count"] >= 15:
        notes.append("ELEVATED_DEPENDENCY_SURFACE")

    if metrics["ownership_count"] >= 20:
        notes.append("BROAD_OWNERSHIP_SCOPE")
    elif metrics["ownership_count"] >= 15:
        notes.append("ELEVATED_OWNERSHIP_SCOPE")

    if metrics["related_doc_count"] >= 20:
        notes.append("BROAD_RELATED_DOC_SURFACE")

    if metrics["rule_count"] >= 25:
        notes.append("DENSE_RULE_SURFACE")

    if metrics["section_count"] >= 25:
        notes.append("DENSE_SECTION_SURFACE")

    if routing_surface and metrics["related_doc_count"] >= 12:
        notes.append("ROUTING_SURFACE_WITH_BROAD_RELATIONSHIPS")

    if not notes:
        notes.append("NO_COMPLEXITY_PRESSURE_NOTE")

    return notes


def has_prefix(doc_id: str, prefixes: Tuple[str, ...]) -> bool:
    return any(doc_id.startswith(prefix) for prefix in prefixes)


def adjudicate(
    entry: Dict[str, object],
    metrics: Dict[str, int],
    score: int,
    raw_severity: str,
    routing_surface: bool,
) -> Dict[str, object]:
    doc_id = str(entry.get("DOC_ID") or "UNKNOWN")
    doc_type = str(entry.get("DOC_TYPE") or "UNKNOWN")

    if raw_severity in {"OBSERVE", "WATCH"}:
        return {
            "policy_status": raw_severity,
            "effective_severity": raw_severity,
            "actionable": False,
            "adjudication_reason": "Raw complexity is below elevated review threshold.",
        }

    if doc_id in KNOWN_CENTRAL_HUBS:
        return {
            "policy_status": "APPROVED_CENTRAL_HUB",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Document is an expected high-centrality governance hub; retain visibility without treating as actionable instability.",
        }

    if doc_id in EXPECTED_IDENTITY_BOUNDARY_DOCS:
        return {
            "policy_status": "EXPECTED_IDENTITY_BOUNDARY_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Identity mapping source intentionally owns actor context, user-to-rep mapping, activity ownership context, audit attribution, and authorization handoff boundaries while explicitly excluding authorization grants, implementation schema, workflow topology, and runtime execution.",
        }

    if doc_id in EXPECTED_ACTIVITY_METRIC_BOUNDARY_DOCS:
        return {
            "policy_status": "EXPECTED_ACTIVITY_METRIC_BOUNDARY_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Activity metric boundary source intentionally owns metric category, identity, value, usage, input, derivation, display, validation, compensation-adjacent, and scoring-adjacent boundaries while explicitly excluding metric business meanings, formulas, schema, compensation rules, scoring rules, UI, exports, and implementation.",
        }

    if doc_id in EXPECTED_APP_BOUNDARY_DOCS:
        return {
            "policy_status": "EXPECTED_APP_BOUNDARY_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Application boundary and runtime boundary contracts intentionally coordinate application source discovery, runtime authority, official state, optimistic state, visibility, refresh, workflow handoff, and implementation-approval exclusions while explicitly excluding schema, UI, backend, deployment, and implementation execution.",
        }

    if doc_id in EXPECTED_ACTIVITY_WORKFLOW_STATE_DOCS:
        return {
            "policy_status": "EXPECTED_ACTIVITY_WORKFLOW_STATE_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Activity workflow, state, correction, and audit boundary contracts intentionally coordinate official activity state, optimistic display, shared visibility, correction lineage, reconciliation, traceability, and implementation-exclusion boundaries while preserving separate metric, formula, schema, scoring, compensation, and implementation authority.",
        }

    if doc_id in EXPECTED_PROJECTION_SANDBOX_BOUNDARY_DOCS:
        return {
            "policy_status": "EXPECTED_PROJECTION_SANDBOX_BOUNDARY_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Planning target and projection sandbox boundary source intentionally owns projection-only planning behavior, historical baseline boundaries, user-adjustable assumption limits, private visibility, saved configuration, reset, non-mutation, and consumption boundaries while explicitly excluding formulas, computation pipelines, compensation, scoring, schema, UI, and implementation execution.",
        }
    
    if doc_id in EXPECTED_OPERATOR_GUIDE_DOCS:
        return {
            "policy_status": "EXPECTED_OPERATOR_GUIDE_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Operational PR automation and operator workflow guides intentionally coordinate command paths, workflow-entry patterns, evidence review procedures, mobile-operation guidance, operator safety boundaries, and non-mutation governance behavior while explicitly preserving human review and merge authority boundaries.",
        }
        
    if doc_id in FOUNDATIONAL_DOC_IDS:
        return {
            "policy_status": "EXPECTED_FOUNDATIONAL_DOCTRINE_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Foundational source-control, repository-operation, mutation-safety, or grammar documents are expected to have broad scope and dense rule surfaces.",
        }

    if is_domain_index(entry):
        return {
            "policy_status": "EXPECTED_DOMAIN_INDEX_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Domain/source indexes are expected to route across multiple related documents.",
        }

    if doc_type == "REGISTRY":
        return {
            "policy_status": "EXPECTED_REGISTRY_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Registry documents are expected to contain broad routing and discovery surfaces.",
        }

    if has_prefix(doc_id, CENTRAL_CONTRACT_FAMILIES) and score < 160:
        return {
            "policy_status": "EXPECTED_AUTHORITY_LANE_BREADTH",
            "effective_severity": "APPROVED",
            "actionable": False,
            "adjudication_reason": "Authority, truth, sync, computation, output, and exception contracts intentionally connect multiple operational boundaries.",
        }

    if metrics["dependency_count"] >= 25 and metrics["ownership_count"] >= 20:
        return {
            "policy_status": "UNEXPECTED_COMPLEXITY_PRESSURE",
            "effective_severity": "REVIEW",
            "actionable": True,
            "adjudication_reason": "Document combines very high dependency and ownership breadth outside an approved centrality category.",
        }

    if raw_severity == "HIGH_REVIEW":
        return {
            "policy_status": "REVIEW_COMPLEXITY_PRESSURE",
            "effective_severity": "REVIEW",
            "actionable": True,
            "adjudication_reason": "Raw complexity remains high and is not covered by an expected-breadth policy.",
        }

    return {
        "policy_status": "WATCH_COMPLEXITY_PRESSURE",
        "effective_severity": "WATCH",
        "actionable": False,
        "adjudication_reason": "Elevated complexity is not approved as expected breadth, but does not currently require action.",
    }


def build_entry(entry: Dict[str, object]) -> Dict[str, object]:
    doc_id = str(entry.get("DOC_ID") or "UNKNOWN")
    declared_status = entry.get("STATUS")
    source_status = (
        declared_status.strip().upper()
        if isinstance(declared_status, str) and declared_status.strip()
        else "UNKNOWN"
    )
    routing_surface = is_routing_surface(entry)

    metrics = {
        "dependency_count": count_list(entry, "DEPENDS_ON"),
        "ownership_count": count_list(entry, "OWNS"),
        "primary_scope_count": count_list(entry, "PRIMARY_SCOPE"),
        "related_doc_count": count_list(entry, "RELATED_DOCS"),
        "does_not_own_count": count_list(entry, "DOES_NOT_OWN"),
        "rule_count": count_list(entry, "RULE_ID"),
        "section_count": count_list(entry, "SECTION_ID"),
    }

    score = (
        metrics["dependency_count"] * 3
        + metrics["ownership_count"] * 2
        + metrics["primary_scope_count"] * 2
        + metrics["related_doc_count"]
        + metrics["rule_count"]
        + metrics["section_count"]
    )

    raw_severity = raw_severity_for(score, routing_surface)
    adjudication = adjudicate(entry, metrics, score, raw_severity, routing_surface)

    return {
        "DOC_ID": doc_id,
        "DOC_TITLE": entry.get("DOC_TITLE"),
        "DOC_TYPE": entry.get("DOC_TYPE"),
        "STATUS": source_status,
        "path": entry.get("path"),
        "routing_surface": routing_surface,
        "complexity_score": score,
        "raw_severity": raw_severity,
        "policy_status": adjudication["policy_status"],
        "effective_severity": adjudication["effective_severity"],
        "actionable": adjudication["actionable"],
        "adjudication_reason": adjudication["adjudication_reason"],
        "metrics": metrics,
        "review_notes": review_notes(entry, metrics, routing_surface),
    }


def count_by(entries: List[Dict[str, object]], key: str) -> Dict[str, int]:
    counts: Dict[str, int] = {}
    for item in entries:
        value = str(item.get(key) or "UNKNOWN")
        counts[value] = counts.get(value, 0) + 1
    return counts


def build_report(inventory_path: Path) -> Dict[str, object]:
    inventory = load_json(inventory_path)
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        entries = []

    complexity_entries = [
        build_entry(entry)
        for entry in entries
        if isinstance(entry, dict)
    ]

    complexity_entries.sort(
        key=lambda item: (
            int(item.get("complexity_score", 0)),
            str(item.get("DOC_ID", "")),
        ),
        reverse=True,
    )

    actionable_entries = [
        item for item in complexity_entries
        if bool(item.get("actionable"))
    ]

    watch_entries = [
        item for item in complexity_entries
        if item.get("effective_severity") == "WATCH"
    ]

    approved_entries = [
        item for item in complexity_entries
        if item.get("effective_severity") == "APPROVED"
    ]

    return {
        "report_id": "ZPE_SOURCE_COMPLEXITY_REVIEW",
        "authority_limit": "GOVERNANCE_OBSERVABILITY_NOT_DOCTRINE",
        "source_inventory": str(inventory_path),
        "entry_count": len(complexity_entries),
        "raw_review_surface_count": len([
            item for item in complexity_entries
            if item.get("raw_severity") in {"HIGH_REVIEW", "ELEVATED_REVIEW", "ROUTING_REVIEW"}
        ]),
        "actionable_review_surface_count": len(actionable_entries),
        "watch_surface_count": len(watch_entries),
        "approved_complexity_surface_count": len(approved_entries),
        "raw_severity_counts": count_by(complexity_entries, "raw_severity"),
        "effective_severity_counts": count_by(complexity_entries, "effective_severity"),
        "policy_status_counts": count_by(complexity_entries, "policy_status"),
        "source_status_counts": count_by(complexity_entries, "STATUS"),
        "actionable_source_status_counts": count_by(actionable_entries, "STATUS"),
        "top_complexity_surfaces": complexity_entries[:15],
        "actionable_review_surfaces": actionable_entries,
        "watch_surfaces": watch_entries,
        "approved_complexity_surfaces": approved_entries,
        "all_entries": complexity_entries,
        "interpretation_rules": [
            "Complexity review is observability only.",
            "Raw complexity findings do not block governance by themselves.",
            "Policy status distinguishes expected source centrality from unexpected complexity pressure.",
            "Actionable review surfaces identify complexity pressure not covered by approved centrality or expected-breadth policy.",
            "Use owning source doctrine before changing source boundaries.",
            "Source STATUS distinguishes active, historical, draft, and other context; it is not approval or an authority grant.",
            "Lifecycle context does not remove rows or change raw scores, policy classifications, or actionable counts.",
            "Historical and draft sources are not current controlling authority merely because they appear in this report; unknown status requires source review.",
        ],
    }


def main(argv: Iterable[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Generate policy-aware ZPE source complexity review report.")
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv) if argv is not None else None)

    report = build_report(Path(args.inventory))
    text = json.dumps(report, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(text)
    else:
        output = Path(args.output)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(text, encoding="utf-8")
        print(f"Wrote source complexity report: {output}")
        print(f"Entries reviewed: {report['entry_count']}")
        print(f"Raw review surfaces: {report['raw_review_surface_count']}")
        print(f"Actionable review surfaces: {report['actionable_review_surface_count']}")
        print(f"Watch surfaces: {report['watch_surface_count']}")
        print(f"Approved complexity surfaces: {report['approved_complexity_surface_count']}")
        print(f"Policy status counts: {report['policy_status_counts']}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
