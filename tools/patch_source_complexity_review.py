from pathlib import Path

tool_path = Path("tools/zpe_source_complexity_review.py")
pipeline_path = Path("tools/zpe_governance_pipeline.py")

tool_path.write_text(r'''#!/usr/bin/env python3
"""Generate source complexity review surfaces from the ZPE source inventory.

This tool is governance observability only. It does not define doctrine and does
not fail source governance by itself. It highlights documents with high
dependency, ownership, routing, or structural pressure so source operators can
review whether breadth is intentional, should be indexed better, or may need
future decomposition.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Dict, Iterable, List

DEFAULT_INVENTORY = Path("80-generated-inventory/zpe_source_inventory.json")
DEFAULT_OUTPUT = Path("80-generated-inventory/zpe_source_complexity_report.json")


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


def is_routing_surface(entry: Dict[str, object]) -> bool:
    doc_type = str(entry.get("DOC_TYPE") or "")
    path = str(entry.get("path") or "")
    doc_id = str(entry.get("DOC_ID") or "")

    if doc_type == "REGISTRY":
        return True
    if path.endswith("_SOURCE_INDEX.md"):
        return True
    if "SOURCE_INDEX" in path:
        return True
    if doc_id.endswith("-000"):
        return True
    return False


def severity_for(score: int, routing_surface: bool) -> str:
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


def build_entry(entry: Dict[str, object]) -> Dict[str, object]:
    doc_id = str(entry.get("DOC_ID") or "UNKNOWN")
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

    return {
        "DOC_ID": doc_id,
        "DOC_TITLE": entry.get("DOC_TITLE"),
        "DOC_TYPE": entry.get("DOC_TYPE"),
        "path": entry.get("path"),
        "routing_surface": routing_surface,
        "complexity_score": score,
        "severity": severity_for(score, routing_surface),
        "metrics": metrics,
        "review_notes": review_notes(entry, metrics, routing_surface),
    }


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

    severity_counts: Dict[str, int] = {}
    for item in complexity_entries:
        severity = str(item.get("severity") or "UNKNOWN")
        severity_counts[severity] = severity_counts.get(severity, 0) + 1

    high_review = [
        item for item in complexity_entries
        if item.get("severity") in {"HIGH_REVIEW", "ELEVATED_REVIEW"}
    ]

    routing_review = [
        item for item in complexity_entries
        if item.get("severity") == "ROUTING_REVIEW"
    ]

    return {
        "report_id": "ZPE_SOURCE_COMPLEXITY_REVIEW",
        "authority_limit": "GOVERNANCE_OBSERVABILITY_NOT_DOCTRINE",
        "source_inventory": str(inventory_path),
        "entry_count": len(complexity_entries),
        "review_surface_count": len(high_review) + len(routing_review),
        "severity_counts": severity_counts,
        "top_complexity_surfaces": complexity_entries[:15],
        "high_review_surfaces": high_review,
        "routing_review_surfaces": routing_review,
        "all_entries": complexity_entries,
        "interpretation_rules": [
            "Complexity review is observability only.",
            "Complexity findings do not block governance by themselves.",
            "A high score may indicate intentional source centrality, indexing pressure, or possible future decomposition need.",
            "Use owning source doctrine before changing source boundaries.",
        ],
    }


def main(argv: Iterable[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Generate ZPE source complexity review report.")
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
        print(f"Review surfaces: {report['review_surface_count']}")
        print(f"Severity counts: {report['severity_counts']}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
''', encoding="utf-8")

pipeline = pipeline_path.read_text(encoding="utf-8")

if '"source_complexity": BASE_DIR / "zpe_source_complexity_report.json",' not in pipeline:
    pipeline = pipeline.replace(
        '    "stale_route": BASE_DIR / "zpe_stale_route_report.json",\n',
        '    "stale_route": BASE_DIR / "zpe_stale_route_report.json",\n'
        '    "source_complexity": BASE_DIR / "zpe_source_complexity_report.json",\n',
    )

if '"source_complexity_review",' not in pipeline:
    pipeline = pipeline.replace(
        '        PipelineStep(\n'
        '            "overlap_check",\n'
        '            [python, "tools/zpe_overlap_check.py"],\n'
        '            ["overlap"],\n'
        '        ),\n',
        '        PipelineStep(\n'
        '            "overlap_check",\n'
        '            [python, "tools/zpe_overlap_check.py"],\n'
        '            ["overlap"],\n'
        '        ),\n'
        '        PipelineStep(\n'
        '            "source_complexity_review",\n'
        '            [python, "tools/zpe_source_complexity_review.py"],\n'
        '            ["source_complexity"],\n'
        '        ),\n',
    )

if 'source_complexity = load_json(repo_root / ARTIFACTS["source_complexity"])' not in pipeline:
    pipeline = pipeline.replace(
        '    stale_route = load_json(repo_root / ARTIFACTS["stale_route"])\n',
        '    stale_route = load_json(repo_root / ARTIFACTS["stale_route"])\n'
        '    source_complexity = load_json(repo_root / ARTIFACTS["source_complexity"])\n',
    )

if '"source_complexity_review_surface_count": source_complexity.get("review_surface_count", "UNKNOWN"),' not in pipeline:
    pipeline = pipeline.replace(
        '        "stale_route_classification_counts": stale_route.get("classification_counts", {}),\n',
        '        "stale_route_classification_counts": stale_route.get("classification_counts", {}),\n'
        '        "source_complexity_review_surface_count": source_complexity.get("review_surface_count", "UNKNOWN"),\n'
        '        "source_complexity_severity_counts": source_complexity.get("severity_counts", {}),\n',
    )

if 'print("Source complexity review:")' not in pipeline:
    pipeline = pipeline.replace(
        '    print("Stale route scan:")\n'
        '    print(f"- Old path references: {status[\'stale_route_old_path_reference_count\']}")\n'
        '    print(f"- Review findings: {status[\'stale_route_review_finding_count\']}")\n'
        '    print(f"- Severity counts: {status[\'stale_route_severity_counts\']}")\n'
        '    print(f"- Classification counts: {status[\'stale_route_classification_counts\']}")\n'
        '    print("")\n',
        '    print("Stale route scan:")\n'
        '    print(f"- Old path references: {status[\'stale_route_old_path_reference_count\']}")\n'
        '    print(f"- Review findings: {status[\'stale_route_review_finding_count\']}")\n'
        '    print(f"- Severity counts: {status[\'stale_route_severity_counts\']}")\n'
        '    print(f"- Classification counts: {status[\'stale_route_classification_counts\']}")\n'
        '    print("")\n'
        '    print("Source complexity review:")\n'
        '    print(f"- Review surfaces: {status[\'source_complexity_review_surface_count\']}")\n'
        '    print(f"- Severity counts: {status[\'source_complexity_severity_counts\']}")\n'
        '    print("")\n',
    )

pipeline_path.write_text(pipeline, encoding="utf-8")

print("Created tools/zpe_source_complexity_review.py and patched governance pipeline.")
