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
}

OUTPUT = BASE_DIR / "latest_ai_packet.md"


class PacketError(RuntimeError):
    pass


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


def summarize_overlap(report: Dict[str, object]) -> Dict[str, object]:
    collisions = report.get("collisions", {})
    if not isinstance(collisions, dict):
        return {"collision_count": 0, "top_collisions": []}

    ranked = sorted(
        collisions.items(),
        key=lambda item: len(item[1]) if isinstance(item[1], list) else 0,
        reverse=True,
    )

    return {
        "collision_count": len(collisions),
        "top_collisions": ranked[:10],
    }


def summarize_vocab(report: Dict[str, object]) -> Dict[str, object]:
    files = report.get("files", [])
    if not isinstance(files, list):
        return {"finding_count": 0, "top_findings": []}

    findings = []
    for item in files:
        if isinstance(item, dict):
            findings.extend(item.get("findings", []))

    return {
        "finding_count": len(findings),
        "top_findings": findings[:10],
    }


def summarize_route_impact(report: Dict[str, object]) -> Dict[str, object]:
    likely = report.get("likely_affected", [])
    if not isinstance(likely, list):
        return {"affected_count": 0, "top_affected": []}

    return {
        "affected_count": len(likely),
        "top_affected": likely[:10],
    }


def determine_status(overlap_count: int, vocab_count: int) -> Tuple[str, str]:
    if overlap_count >= 10:
        return ("BLOCKED", "High overlap collision count detected.")
    if overlap_count >= 3 or vocab_count >= 10:
        return ("CAUTION", "Moderate governance drift indicators detected.")
    return ("SAFE", "No major governance instability indicators detected.")


def build_packet() -> str:
    inventory = load_json(FILES["inventory"])
    overlap = load_json(FILES["overlap"])
    route_impact = load_json(FILES["route_impact"])
    vocab = load_json(FILES["vocab"])

    inventory_summary = summarize_inventory(inventory)
    overlap_summary = summarize_overlap(overlap)
    vocab_summary = summarize_vocab(vocab)
    route_summary = summarize_route_impact(route_impact)

    overlap_count = int(overlap_summary.get("collision_count", 0))
    vocab_count = int(vocab_summary.get("finding_count", 0))

    status, reason = determine_status(overlap_count, vocab_count)

    lines: List[str] = []

    lines.append("# ZPE SOURCE OPS AI PACKET")
    lines.append("")
    lines.append("STATUS: " + status)
    lines.append("REASON: " + reason)
    lines.append("AUTHORITY_LIMIT: REVIEW_PACKET_NOT_DOCTRINE")
    lines.append("")

    lines.append("## EXECUTIVE STATUS")
    lines.append(f"- Inventory entries: {inventory_summary.get('entry_count', 0)}")
    lines.append(f"- Overlap collisions: {overlap_count}")
    lines.append(f"- Vocabulary findings: {vocab_count}")
    lines.append(f"- Route impact entries: {route_summary.get('affected_count', 0)}")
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

    lines.append("## CHANGE RISK MAP")
    for collision_key, owners in overlap_summary.get("top_collisions", []):
        owner_docs = []
        if isinstance(owners, list):
            owner_docs = sorted({str(owner.get('DOC_ID')) for owner in owners if isinstance(owner, dict)})
        lines.append(f"- {collision_key}: {', '.join(owner_docs)}")
    lines.append("")

    lines.append("## ROUTE IMPACT SNAPSHOT")
    for item in route_summary.get("top_affected", []):
        if isinstance(item, dict):
            lines.append(
                f"- {item.get('DOC_ID')} | score={item.get('score')} | routing_surface={item.get('routing_surface')}"
            )
    lines.append("")

    lines.append("## VOCABULARY FINDINGS")
    for finding in vocab_summary.get("top_findings", []):
        if isinstance(finding, dict):
            lines.append(f"- {finding}")
    lines.append("")

    lines.append("## DRILLDOWN POINTERS")
    for name, path in FILES.items():
        lines.append(f"- {name}: {path}")
    lines.append("")

    lines.append("## NEXT RECOMMENDED ACTIONS")
    if overlap_count >= 3:
        lines.append("- Review overlap collisions before major new source additions.")
    if vocab_count >= 1:
        lines.append("- Review vocabulary drift findings.")
    if overlap_count == 0 and vocab_count == 0:
        lines.append("- Repo governance state appears stable for continued source definition.")
    lines.append("- Run route impact after introducing new ownership boundaries.")
    lines.append("- Rebuild inventory after meaningful source topology changes.")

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
