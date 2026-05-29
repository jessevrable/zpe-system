#!/usr/bin/env python3
"""Generate a human-readable ZPE governance dashboard artifact.

This is repository governance reporting only. It reads generated governance
artifacts and writes a review dashboard so operators and future AI sessions can
inspect governance state without treating generated output as doctrine.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Sequence

BASE_DIR = Path("80-generated-inventory")
LATEST_DASHBOARD = BASE_DIR / "latest_governance_dashboard.md"

ARTIFACTS = {
    "inventory": BASE_DIR / "zpe_source_inventory.json",
    "overlap": BASE_DIR / "zpe_overlap_report.json",
    "vocab": BASE_DIR / "zpe_vocab_report.json",
    "changed_file_targets": BASE_DIR / "latest_changed_file_targets.json",
    "stale_route": BASE_DIR / "zpe_stale_route_report.json",
    "route_verification": BASE_DIR / "zpe_route_verification_report.json",
    "source_complexity": BASE_DIR / "zpe_source_complexity_report.json",
    "source_expansion_preflight": BASE_DIR / "zpe_source_expansion_preflight_report.json",
    "complexity_action_packet": BASE_DIR / "latest_complexity_action_packet.md",
    "route_impact": BASE_DIR / "zpe_route_impact_report.json",
    "retrieval_neighborhood": BASE_DIR / "latest_retrieval_neighborhood.json",
    "governance_snapshot": BASE_DIR / "latest_governance_snapshot.json",
    "governance_trends": BASE_DIR / "latest_governance_trends.json",
    "mutation_plan": BASE_DIR / "latest_mutation_plan.json",
    "ai_packet": BASE_DIR / "latest_ai_packet.md",
    "governance_dashboard": LATEST_DASHBOARD,
}


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def read_status_from_markdown(path: Path) -> str:
    if not path.exists():
        return "MISSING"
    try:
        for line in path.read_text(encoding="utf-8-sig").splitlines():
            if line.startswith("STATUS:"):
                return line.split(":", 1)[1].strip() or "UNKNOWN"
    except Exception:
        return "UNREADABLE"
    return "UNKNOWN"


def git_sha() -> str:
    try:
        return subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    except Exception:
        return "UNKNOWN"


def artifact_rows() -> List[Dict[str, object]]:
    rows: List[Dict[str, object]] = []
    for name, path in ARTIFACTS.items():
        rows.append({"name": name, "path": str(path), "exists": path.exists()})
    return rows


def value(data: Dict[str, object], key: str, default: object = "UNKNOWN") -> object:
    return data.get(key, default)


def status_line(label: str, status: object) -> str:
    return f"- {label}: {status}"


def bullet_lines(items: Sequence[object]) -> List[str]:
    if not items:
        return ["- None"]
    return [f"- {item}" for item in items]


def mutation_blast_radius_level(mutation_plan: Dict[str, object]) -> str:
    blast_radius = mutation_plan.get("mutation_blast_radius")
    if isinstance(blast_radius, dict):
        return str(blast_radius.get("level") or "UNKNOWN")
    return str(value(mutation_plan, "blast_radius"))


def format_mutation_blast_radius(mutation_plan: Dict[str, object]) -> str:
    blast_radius = mutation_plan.get("mutation_blast_radius")
    if isinstance(blast_radius, dict):
        level = str(blast_radius.get("level") or "UNKNOWN")
        affected = blast_radius.get("affected_doc_count", "UNKNOWN")
        routing = blast_radius.get("routing_surface_count", "UNKNOWN")
        review = blast_radius.get("review_surface_count", "UNKNOWN")
        blocking = blast_radius.get("blocking_surface_count", "UNKNOWN")
        return f"{level} (affected docs: {affected}; routing surfaces: {routing}; review surfaces: {review}; blocking surfaces: {blocking})"
    return str(value(mutation_plan, "blast_radius", value(mutation_plan, "blast_radius_count")))


def build_target_selection_lines(targets: Dict[str, object]) -> List[str]:
    lines: List[str] = []
    lines.append("## Target Selection")
    lines.append("")
    lines.append(status_line("Primary target", value(targets, "primary_target")))
    lines.append(status_line("Selection reason", value(targets, "target_selection_reason")))
    lines.append(status_line("Changed files", value(targets, "changed_file_count")))
    lines.append(status_line("Changed active source docs", value(targets, "active_source_document_count")))
    lines.append(status_line("Related active source docs", value(targets, "related_active_source_document_count")))

    additional_targets = targets.get("additional_active_source_paths", [])
    if isinstance(additional_targets, list) and additional_targets:
        lines.append("- Additional active source targets:")
        for path in additional_targets:
            lines.append(f"  - {path}")

    mapped_relationships = targets.get("mapped_tool_relationships", [])
    if isinstance(mapped_relationships, list) and mapped_relationships:
        lines.append("- Mapped related-source relationships:")
        for relationship in mapped_relationships:
            if not isinstance(relationship, dict):
                continue
            changed_file = relationship.get("changed_file", "UNKNOWN")
            source_path = relationship.get("source_path", "UNKNOWN")
            source_doc_id = relationship.get("source_doc_id", "UNKNOWN")
            lines.append(f"  - {changed_file} maps to {source_doc_id} (`{source_path}`)")

    lines.append("")
    return lines


def build_dashboard(args: argparse.Namespace) -> str:
    snapshot = load_json(ARTIFACTS["governance_snapshot"])
    trends = load_json(ARTIFACTS["governance_trends"])
    targets = load_json(ARTIFACTS["changed_file_targets"])
    stale_route = load_json(ARTIFACTS["stale_route"])
    route_verification = load_json(ARTIFACTS["route_verification"])
    source_complexity = load_json(ARTIFACTS["source_complexity"])
    source_expansion_preflight = load_json(ARTIFACTS["source_expansion_preflight"])
    mutation_plan = load_json(ARTIFACTS["mutation_plan"])
    route_impact = load_json(ARTIFACTS["route_impact"])
    neighborhood = load_json(ARTIFACTS["retrieval_neighborhood"])

    aggregate_status = value(snapshot, "status")
    trend_status = value(trends, "status")
    ai_packet_status = read_status_from_markdown(ARTIFACTS["ai_packet"])
    preflight_status = value(source_expansion_preflight, "status")
    preflight_count = value(source_expansion_preflight, "finding_count")
    route_verification_status = value(route_verification, "status")
    route_verification_count = value(route_verification, "finding_count")

    risk_notes: List[object] = []
    trend_risks = trends.get("risk_notes", [])
    if isinstance(trend_risks, list):
        risk_notes.extend(trend_risks)

    stale_review_count = stale_route.get("review_finding_count")
    if isinstance(stale_review_count, int) and stale_review_count > 0:
        risk_notes.append(f"Stale route scan has {stale_review_count} review finding(s).")

    if route_verification_status == "BLOCKED":
        risk_notes.append(f"Route verification is BLOCKED with {route_verification_count} finding(s).")
    elif route_verification_status == "REVIEW":
        risk_notes.append(f"Route verification needs review with {route_verification_count} finding(s).")

    complexity_actionable = source_complexity.get("actionable_review_surface_count")
    if isinstance(complexity_actionable, int) and complexity_actionable > 0:
        risk_notes.append(f"Source complexity review has {complexity_actionable} actionable review surface(s).")

    if preflight_status == "BLOCKED":
        risk_notes.append(f"Source expansion preflight is BLOCKED with {preflight_count} finding(s).")
    elif preflight_status == "REVIEW":
        risk_notes.append(f"Source expansion preflight needs review with {preflight_count} finding(s).")

    blast_radius_level = mutation_blast_radius_level(mutation_plan)
    if blast_radius_level == "BLOCKED":
        risk_notes.append("Mutation blast radius is BLOCKED; review blocking mutation-planning surfaces before merge.")
    elif blast_radius_level == "HIGH":
        risk_notes.append("Mutation blast radius is HIGH; review affected documents and routing surfaces before merge.")
    elif blast_radius_level == "MEDIUM":
        risk_notes.append("Mutation blast radius is MEDIUM; review mutation-plan context before merge.")

    if aggregate_status == "SAFE" and trend_status in {"STABLE", "NO_HISTORY", "UNKNOWN"} and preflight_status not in {"BLOCKED", "REVIEW"} and route_verification_status not in {"BLOCKED", "REVIEW"} and not risk_notes:
        next_action = "Review generated artifacts, then proceed with human PR review or merge decision."
    elif aggregate_status == "BLOCKED" or ai_packet_status == "BLOCKED" or preflight_status == "BLOCKED" or route_verification_status == "BLOCKED" or blast_radius_level == "BLOCKED":
        next_action = "Stop and resolve blocking governance findings before merge."
    else:
        next_action = "Review warning surfaces and generated artifacts before merge."

    lines: List[str] = []
    lines.append("# ZPE Governance Dashboard")
    lines.append("")
    lines.append("STATUS: GENERATED_REVIEW_ARTIFACT_NOT_DOCTRINE")
    lines.append(f"GENERATED_AT_UTC: {datetime.now(timezone.utc).isoformat()}")
    lines.append(f"GIT_SHA: {git_sha()}")
    lines.append("")
    lines.append("## Authority Boundary")
    lines.append("")
    lines.append("This dashboard is generated governance observability. It does not rewrite source, approve source changes, auto-fix findings, auto-merge pull requests, or modify repository truth.")
    lines.append("")
    lines.append("## Target Context")
    lines.append("")
    lines.append(f"- Target: {args.target}")
    lines.append(f"- Change type: {args.change_type}")
    lines.append(f"- Change summary: {args.change_summary}")
    lines.append("")
    lines.extend(build_target_selection_lines(targets))
    lines.append("## Governance Status")
    lines.append("")
    lines.extend([
        status_line("Snapshot status", aggregate_status),
        status_line("Trend status", trend_status),
        status_line("AI packet status", ai_packet_status),
        status_line("Source expansion preflight status", preflight_status),
        status_line("Route verification status", route_verification_status),
        status_line("Inventory entries", value(snapshot, "inventory_entries")),
        status_line("Actionable overlap collisions", value(snapshot, "actionable_overlap_collisions")),
        status_line("Actionable vocabulary findings", value(snapshot, "actionable_vocab_findings")),
    ])
    lines.append("")
    lines.append("## Review Counts")
    lines.append("")
    lines.extend([
        status_line("Stale route old path references", value(stale_route, "old_path_reference_count")),
        status_line("Stale route review findings", value(stale_route, "review_finding_count")),
        status_line("Route verification findings", route_verification_count),
        status_line("Route verification severity counts", value(route_verification, "severity_counts")),
        status_line("Source complexity raw review surfaces", value(source_complexity, "raw_review_surface_count")),
        status_line("Source complexity actionable review surfaces", value(source_complexity, "actionable_review_surface_count")),
        status_line("Source complexity watch surfaces", value(source_complexity, "watch_surface_count")),
        status_line("Source complexity approved surfaces", value(source_complexity, "approved_complexity_surface_count")),
        status_line("Source expansion preflight findings", preflight_count),
        status_line("Source expansion preflight severity counts", value(source_expansion_preflight, "severity_counts")),
        status_line("Route impact entries", value(snapshot, "route_impact_entries", value(route_impact, "affected_count"))),
        status_line("Retrieval neighborhood entries", value(neighborhood, "entry_count", value(neighborhood, "neighbor_count"))),
        status_line("Mutation plan blast radius", format_mutation_blast_radius(mutation_plan)),
    ])
    lines.append("")
    lines.append("## Risk Notes")
    lines.append("")
    lines.extend(bullet_lines(risk_notes))
    lines.append("")
    lines.append("## Generated Artifact List")
    lines.append("")
    lines.append("| Artifact | Path | State |")
    lines.append("|---|---|---|")
    for row in artifact_rows():
        state = "OK" if row["exists"] else "MISSING"
        lines.append(f"| {row['name']} | `{row['path']}` | {state} |")
    lines.append("")
    lines.append("## Recommended Next Action")
    lines.append("")
    lines.append(f"- {next_action}")
    lines.append("")
    lines.append("## Final Boundary")
    lines.append("")
    lines.append("Human review and repository doctrine remain the authority for source promotion decisions.")
    lines.append("")
    return "\n".join(lines)


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate a human-readable ZPE governance dashboard artifact.")
    parser.add_argument("--target", required=True, help="Target DOC_ID or repository path used for governance validation.")
    parser.add_argument("--change-summary", required=True, help="Human-readable summary of the intended repository governance/source change.")
    parser.add_argument("--change-type", required=True, help="Primary change classification for governance reporting.")
    parser.add_argument("--output", default=str(LATEST_DASHBOARD), help="Dashboard markdown output path.")
    parser.add_argument("--print", action="store_true", dest="print_output", help="Print dashboard instead of writing it.")
    args = parser.parse_args(list(argv))

    dashboard = build_dashboard(args)
    if args.print_output:
        print(dashboard)
        return 0

    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(dashboard + "\n", encoding="utf-8")
    print(f"Wrote governance dashboard: {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
