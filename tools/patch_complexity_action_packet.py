from pathlib import Path

tool_path = Path("tools/zpe_complexity_action_packet.py")
pipeline_path = Path("tools/zpe_governance_pipeline.py")

tool_path.write_text(r'''#!/usr/bin/env python3
"""Generate concise Markdown action packet for policy-aware source complexity.

This tool renders only actionable and watch complexity surfaces from
zpe_source_complexity_report.json so source operators can review complexity
pressure without digging through the full JSON report.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Dict, Iterable, List

DEFAULT_REPORT = Path("80-generated-inventory/zpe_source_complexity_report.json")
DEFAULT_OUTPUT = Path("80-generated-inventory/latest_complexity_action_packet.md")


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def as_list(value: object) -> List[object]:
    return value if isinstance(value, list) else []


def metric_line(metrics: Dict[str, object]) -> str:
    ordered = [
        "dependency_count",
        "ownership_count",
        "primary_scope_count",
        "related_doc_count",
        "rule_count",
        "section_count",
        "does_not_own_count",
    ]
    parts = []
    for key in ordered:
        value = metrics.get(key, 0)
        parts.append(f"{key}={value}")
    return ", ".join(parts)


def review_posture(item: Dict[str, object]) -> str:
    if bool(item.get("actionable")):
        return (
            "Review whether the document needs approved-breadth policy, tighter indexing, "
            "clearer routing boundaries, or future decomposition. Do not modify source "
            "boundaries without reading owning doctrine first."
        )
    if item.get("effective_severity") == "WATCH":
        return (
            "Monitor as non-blocking complexity pressure. Revisit if dependency, ownership, "
            "or related-doc surface expands in future snapshots."
        )
    return "No action required."


def render_surface(item: Dict[str, object], index: int) -> List[str]:
    metrics = item.get("metrics", {})
    if not isinstance(metrics, dict):
        metrics = {}

    notes = item.get("review_notes", [])
    if not isinstance(notes, list):
        notes = []

    lines: List[str] = []
    lines.append(f"### {index}. {item.get('DOC_ID', 'UNKNOWN')} — {item.get('DOC_TITLE', 'Untitled')}")
    lines.append("")
    lines.append(f"- Path: `{item.get('path', 'UNKNOWN')}`")
    lines.append(f"- DOC_TYPE: `{item.get('DOC_TYPE', 'UNKNOWN')}`")
    lines.append(f"- Complexity score: `{item.get('complexity_score', 'UNKNOWN')}`")
    lines.append(f"- Raw severity: `{item.get('raw_severity', 'UNKNOWN')}`")
    lines.append(f"- Effective severity: `{item.get('effective_severity', 'UNKNOWN')}`")
    lines.append(f"- Policy status: `{item.get('policy_status', 'UNKNOWN')}`")
    lines.append(f"- Actionable: `{item.get('actionable', False)}`")
    lines.append(f"- Metrics: {metric_line(metrics)}")
    lines.append(f"- Review notes: {', '.join(str(note) for note in notes) if notes else 'NONE'}")
    lines.append(f"- Adjudication reason: {item.get('adjudication_reason', 'No reason supplied.')}")
    lines.append(f"- Recommended posture: {review_posture(item)}")
    lines.append("")
    return lines


def build_packet(report_path: Path) -> str:
    report = load_json(report_path)

    actionable = [
        item for item in as_list(report.get("actionable_review_surfaces", []))
        if isinstance(item, dict)
    ]
    watch = [
        item for item in as_list(report.get("watch_surfaces", []))
        if isinstance(item, dict)
    ]

    actionable.sort(
        key=lambda item: (int(item.get("complexity_score", 0)), str(item.get("DOC_ID", ""))),
        reverse=True,
    )
    watch.sort(
        key=lambda item: (int(item.get("complexity_score", 0)), str(item.get("DOC_ID", ""))),
        reverse=True,
    )

    lines: List[str] = []
    lines.append("# ZPE Complexity Action Packet")
    lines.append("")
    lines.append("AUTHORITY_LIMIT: GOVERNANCE_OBSERVABILITY_NOT_DOCTRINE")
    lines.append(f"SOURCE_REPORT: {report_path}")
    lines.append("")
    lines.append("## Executive Summary")
    lines.append(f"- Entry count: {report.get('entry_count', 'UNKNOWN')}")
    lines.append(f"- Raw review surfaces: {report.get('raw_review_surface_count', 'UNKNOWN')}")
    lines.append(f"- Actionable review surfaces: {report.get('actionable_review_surface_count', len(actionable))}")
    lines.append(f"- Watch surfaces: {report.get('watch_surface_count', len(watch))}")
    lines.append(f"- Approved complexity surfaces: {report.get('approved_complexity_surface_count', 'UNKNOWN')}")
    lines.append(f"- Effective severity counts: {report.get('effective_severity_counts', {})}")
    lines.append(f"- Policy status counts: {report.get('policy_status_counts', {})}")
    lines.append("")
    lines.append("## Interpretation")
    lines.append("- This packet does not define doctrine.")
    lines.append("- Actionable complexity means source-operator review is useful, not that the source is wrong.")
    lines.append("- Approved complexity means breadth appears expected for the document's role.")
    lines.append("- Watch complexity means non-blocking pressure worth tracking over time.")
    lines.append("")

    lines.append("## Actionable Review Surfaces")
    if actionable:
        for index, item in enumerate(actionable, start=1):
            lines.extend(render_surface(item, index))
    else:
        lines.append("- No actionable complexity review surfaces.")
        lines.append("")

    lines.append("## Watch Surfaces")
    if watch:
        for index, item in enumerate(watch, start=1):
            lines.extend(render_surface(item, index))
    else:
        lines.append("- No watch complexity surfaces.")
        lines.append("")

    lines.append("## Next Recommended Actions")
    if actionable:
        lines.append("- Review actionable surfaces before major source-boundary changes involving those DOC_IDs.")
        lines.append("- Use route impact and retrieval neighborhood tools before modifying any listed document.")
        lines.append("- Prefer policy adjudication or indexing improvements before source decomposition.")
    else:
        lines.append("- No immediate complexity action required.")
    if watch:
        lines.append("- Track watch surfaces through future governance trend runs.")
    lines.append("- Regenerate this packet after each source complexity review update.")
    lines.append("")

    return "\n".join(lines)


def main(argv: Iterable[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Generate ZPE complexity action packet.")
    parser.add_argument("--report", default=str(DEFAULT_REPORT))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv) if argv is not None else None)

    packet = build_packet(Path(args.report))

    if args.print_output:
        print(packet)
    else:
        output = Path(args.output)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(packet, encoding="utf-8")
        print(f"Wrote complexity action packet: {output}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
''', encoding="utf-8")

pipeline = pipeline_path.read_text(encoding="utf-8")

if '"complexity_action_packet": BASE_DIR / "latest_complexity_action_packet.md",' not in pipeline:
    pipeline = pipeline.replace(
        '    "source_complexity": BASE_DIR / "zpe_source_complexity_report.json",\n',
        '    "source_complexity": BASE_DIR / "zpe_source_complexity_report.json",\n'
        '    "complexity_action_packet": BASE_DIR / "latest_complexity_action_packet.md",\n',
    )

if '"complexity_action_packet",' not in pipeline:
    pipeline = pipeline.replace(
        '        PipelineStep(\n'
        '            "source_complexity_review",\n'
        '            [python, "tools/zpe_source_complexity_review.py"],\n'
        '            ["source_complexity"],\n'
        '        ),\n',
        '        PipelineStep(\n'
        '            "source_complexity_review",\n'
        '            [python, "tools/zpe_source_complexity_review.py"],\n'
        '            ["source_complexity"],\n'
        '        ),\n'
        '        PipelineStep(\n'
        '            "complexity_action_packet",\n'
        '            [python, "tools/zpe_complexity_action_packet.py"],\n'
        '            ["complexity_action_packet"],\n'
        '        ),\n',
    )

pipeline_path.write_text(pipeline, encoding="utf-8")

print("Created complexity action packet tool and patched governance pipeline.")

