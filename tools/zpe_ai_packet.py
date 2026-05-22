#!/usr/bin/env python3
"""Generate condensed AI-facing Source Ops packet from generated artifacts."""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter
from pathlib import Path
from typing import Dict, Iterable, List, Tuple

BASE_DIR = Path("80-generated-inventory")

FILES = {
    "inventory": BASE_DIR / "zpe_source_inventory.json",
    "overlap": BASE_DIR / "zpe_overlap_report.json",
    "route_impact": BASE_DIR / "zpe_route_impact_report.json",
    "vocab": BASE_DIR / "zpe_vocab_report.json",
    "trends": BASE_DIR / "latest_governance_trends.json",
    "snapshot": BASE_DIR / "latest_governance_snapshot.json",
}

OUTPUT = BASE_DIR / "latest_ai_packet.md"


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    return json.loads(path.read_text(encoding="utf-8-sig"))


def summarize_inventory(inventory: Dict[str, object]) -> Dict[str, object]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        return {}

    doc_types = Counter()
    dependency_counts: List[Tuple[str, int]] = []
    ownership_counts: List[Tuple[str, int]] = []

    for entry in entries:
        if not isinstance(entry, dict):
            continue
        doc_id = str(entry.get("DOC_ID") or "UNKNOWN")
        doc_type = str(entry.get("DOC_TYPE") or "UNKNOWN")
        doc_types[doc_type] += 1
        depends_on = entry.get("DEPENDS_ON", [])
        owns = entry.get("OWNS", [])
        if isinstance(depends_on, list):
            dependency_counts.append((doc_id, len(depends_on)))
        if isinstance(owns, list):
            ownership_counts.append((doc_id, len(owns)))

    dependency_counts.sort(key=lambda x: x[1], reverse=True)
    ownership_counts.sort(key=lambda x: x[1], reverse=True)
    return {
        "entry_count": len(entries),
        "doc_types": dict(doc_types),
        "top_dependency_docs": dependency_counts[:10],
        "top_ownership_docs": ownership_counts[:10],
    }


def _owner_docs(value: object) -> List[str]:
    if isinstance(value, dict):
        owners = value.get("owners", [])
    else:
        owners = value
    if not isinstance(owners, list):
        return []
    return sorted({str(owner.get("DOC_ID")) for owner in owners if isinstance(owner, dict)})


def summarize_overlap(report: Dict[str, object]) -> Dict[str, object]:
    collisions = report.get("collisions", {})
    actionable = report.get("actionable_collisions", {})
    severity_counts = report.get("severity_counts", {})

    if not isinstance(collisions, dict):
        collisions = {}
    if not isinstance(actionable, dict):
        actionable = collisions
    if not isinstance(severity_counts, dict):
        severity_counts = {}

    def rank(item: Tuple[str, object]) -> int:
        return len(_owner_docs(item[1]))

    ranked_actionable = sorted(actionable.items(), key=rank, reverse=True)

    return {
        "collision_count": int(report.get("collision_count", len(collisions)) or 0),
        "actionable_collision_count": int(report.get("actionable_collision_count", len(actionable)) or 0),
        "severity_counts": severity_counts,
        "top_collisions": ranked_actionable[:10],
    }


def summarize_vocab(report: Dict[str, object]) -> Dict[str, object]:
    files = report.get("files", [])
    severity_counts = report.get("severity_counts", {})
    actionable_count = int(report.get("actionable_finding_count", 0) or 0)

    if not isinstance(files, list):
        return {
            "finding_count": 0,
            "actionable_finding_count": 0,
            "severity_counts": {},
            "top_findings": [],
        }
    if not isinstance(severity_counts, dict):
        severity_counts = {}

    findings = []
    actionable_findings = []
    for item in files:
        if isinstance(item, dict):
            file_path = item.get("path")
            for finding in item.get("findings", []):
                if isinstance(finding, dict):
                    enriched = dict(finding)
                    enriched["path"] = file_path
                    findings.append(enriched)
                    if enriched.get("severity") not in {"APPROVED", "IGNORE"}:
                        actionable_findings.append(enriched)

    if actionable_count == 0 and actionable_findings:
        actionable_count = len(actionable_findings)

    return {
        "finding_count": int(report.get("finding_count", len(findings)) or 0),
        "actionable_finding_count": actionable_count,
        "severity_counts": severity_counts,
        "top_findings": actionable_findings[:10] if actionable_findings else findings[:10],
    }


def summarize_route_impact(report: Dict[str, object]) -> Dict[str, object]:
    likely = report.get("likely_affected", [])
    if not isinstance(likely, list):
        return {"affected_count": 0, "top_affected": []}
    return {"affected_count": len(likely), "top_affected": likely[:10]}


def summarize_trends(report: Dict[str, object]) -> Dict[str, object]:
    return {
        "status": report.get("status", "NO_HISTORY"),
        "snapshot_count": report.get("snapshot_count", 0),
        "risk_notes": report.get("risk_notes", []),
        "deltas": report.get("deltas", {}),
        "current_snapshot": report.get("current_snapshot", {}),
        "previous_snapshot": report.get("previous_snapshot", {}),
    }


def determine_status(overlap_summary: Dict[str, object], vocab_summary: Dict[str, object], trend_summary: Dict[str, object]) -> Tuple[str, str]:
    overlap_severity = overlap_summary.get("severity_counts", {})
    vocab_severity = vocab_summary.get("severity_counts", {})

    overlap_high = int(overlap_severity.get("HIGH", 0)) if isinstance(overlap_severity, dict) else 0
    overlap_review = int(overlap_severity.get("REVIEW", 0)) if isinstance(overlap_severity, dict) else 0
    vocab_high = int(vocab_severity.get("HIGH", 0)) if isinstance(vocab_severity, dict) else 0
    vocab_review = int(vocab_severity.get("REVIEW", 0)) if isinstance(vocab_severity, dict) else 0

    actionable_overlap = int(overlap_summary.get("actionable_collision_count", 0))
    actionable_vocab = int(vocab_summary.get("actionable_finding_count", 0))
    trend_status = str(trend_summary.get("status", "NO_HISTORY"))

    if overlap_high >= 1 or vocab_high >= 1:
        return ("BLOCKED", "High-risk governance finding detected.")
    if trend_status == "WATCH":
        return ("CAUTION", "Governance trend report indicates watch state.")
    if overlap_review >= 3 or actionable_overlap >= 5 or vocab_review >= 3 or actionable_vocab >= 5:
        return ("CAUTION", "Actionable governance review indicators detected.")
    if overlap_review >= 1 or actionable_overlap >= 1 or vocab_review >= 1 or actionable_vocab >= 1:
        return ("CAUTION", "Low-volume governance review indicators detected.")
    return ("SAFE", "No actionable governance instability indicators detected.")


def build_packet() -> str:
    inventory = load_json(FILES["inventory"])
    overlap = load_json(FILES["overlap"])
    route_impact = load_json(FILES["route_impact"])
    vocab = load_json(FILES["vocab"])
    trends = load_json(FILES["trends"])

    inventory_summary = summarize_inventory(inventory)
    overlap_summary = summarize_overlap(overlap)
    vocab_summary = summarize_vocab(vocab)
    route_summary = summarize_route_impact(route_impact)
    trend_summary = summarize_trends(trends)

    total_overlap_count = int(overlap_summary.get("collision_count", 0))
    actionable_overlap_count = int(overlap_summary.get("actionable_collision_count", 0))
    vocab_count = int(vocab_summary.get("finding_count", 0))
    actionable_vocab_count = int(vocab_summary.get("actionable_finding_count", 0))
    status, reason = determine_status(overlap_summary, vocab_summary, trend_summary)

    lines: List[str] = []
    lines.append("# ZPE SOURCE OPS AI PACKET")
    lines.append("")
    lines.append("STATUS: " + status)
    lines.append("REASON: " + reason)
    lines.append("AUTHORITY_LIMIT: REVIEW_PACKET_NOT_DOCTRINE")
    lines.append("")

    lines.append("## EXECUTIVE STATUS")
    lines.append(f"- Inventory entries: {inventory_summary.get('entry_count', 0)}")
    lines.append(f"- Total overlap collisions: {total_overlap_count}")
    lines.append(f"- Actionable overlap collisions: {actionable_overlap_count}")
    lines.append(f"- Overlap severity counts: {overlap_summary.get('severity_counts', {})}")
    lines.append(f"- Vocabulary findings: {vocab_count}")
    lines.append(f"- Actionable vocabulary findings: {actionable_vocab_count}")
    lines.append(f"- Vocabulary severity counts: {vocab_summary.get('severity_counts', {})}")
    lines.append(f"- Route impact entries: {route_summary.get('affected_count', 0)}")
    lines.append(f"- Governance trend status: {trend_summary.get('status')}")
    lines.append(f"- Governance snapshot count: {trend_summary.get('snapshot_count')}")
    lines.append("")

    lines.append("## SOURCE COMPLEXITY SNAPSHOT")
    for doc_type, count in sorted(inventory_summary.get("doc_types", {}).items()):
        lines.append(f"- DOC_TYPE {doc_type}: {count}")
    lines.append("")

    lines.append("### Top Dependency Hubs")
    for doc_id, count in inventory_summary.get("top_dependency_docs", []):
        lines.append(f"- {doc_id}: {count} dependencies")
    lines.append("")

    lines.append("### Broadest Ownership Scopes")
    for doc_id, count in inventory_summary.get("top_ownership_docs", []):
        lines.append(f"- {doc_id}: {count} ownership tokens")
    lines.append("")

    lines.append("## GOVERNANCE TREND SNAPSHOT")
    lines.append(f"- Trend status: {trend_summary.get('status')}")
    lines.append(f"- Snapshot count: {trend_summary.get('snapshot_count')}")
    lines.append(f"- Deltas: {trend_summary.get('deltas')}")
    risk_notes = trend_summary.get("risk_notes", [])
    if isinstance(risk_notes, list) and risk_notes:
        for note in risk_notes[:10]:
            lines.append(f"- Risk note: {note}")
    else:
        lines.append("- No trend risk notes reported.")
    lines.append("")

    lines.append("## CHANGE RISK MAP")
    if actionable_overlap_count == 0:
        lines.append("- No actionable overlap collisions reported by policy-aware checker.")
    for collision_key, value in overlap_summary.get("top_collisions", []):
        severity = value.get("severity") if isinstance(value, dict) else "UNKNOWN"
        lines.append(f"- {severity} | {collision_key}: {', '.join(_owner_docs(value))}")
    lines.append("")

    lines.append("## ROUTE IMPACT SNAPSHOT")
    for item in route_summary.get("top_affected", []):
        if isinstance(item, dict):
            lines.append(f"- {item.get('DOC_ID')} | score={item.get('score')} | routing_surface={item.get('routing_surface')}")
    lines.append("")

    lines.append("## VOCABULARY FINDINGS")
    if actionable_vocab_count == 0:
        lines.append("- No actionable vocabulary findings reported by policy-aware checker.")
    for finding in vocab_summary.get("top_findings", []):
        if isinstance(finding, dict):
            lines.append(f"- {finding}")
    lines.append("")

    lines.append("## DRILLDOWN POINTERS")
    for name, path in FILES.items():
        lines.append(f"- {name}: {path}")
    lines.append("")

    lines.append("## NEXT RECOMMENDED ACTIONS")
    if trend_summary.get("status") == "WATCH":
        lines.append("- Review governance trend risk notes before expanding source surface.")
    if actionable_overlap_count >= 1:
        lines.append("- Review actionable overlap collisions before major new source additions.")
    if actionable_vocab_count >= 1:
        lines.append("- Review actionable vocabulary drift findings.")
    if actionable_overlap_count == 0 and actionable_vocab_count == 0 and trend_summary.get("status") != "WATCH":
        lines.append("- Repo governance state appears stable for continued source definition.")
    lines.append("- Run route impact after introducing new ownership boundaries.")
    lines.append("- Rebuild inventory after meaningful source topology changes.")
    lines.append("- Regenerate governance snapshot and trends after each meaningful source batch.")
    return "\n".join(lines) + "\n"


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate AI-facing ZPE packet.")
    parser.add_argument("--output", default=str(OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        packet = build_packet()
        if args.print_output:
            print(packet)
        else:
            output_path = Path(args.output)
            output_path.parent.mkdir(parents=True, exist_ok=True)
            output_path.write_text(packet, encoding="utf-8")
            print(f"Wrote AI packet: {output_path}")
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
