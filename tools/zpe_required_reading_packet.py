#!/usr/bin/env python3
"""Generate a topology-aware required reading packet.

This tool improves governance alignment and reduces AI/session drift by
assembling the most important nearby governing sources for a target document.

This is observability and guidance only:
- no source mutation
- no auto-fix
- no merge authority
- no doctrine rewriting
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Set

BASE_DIR = Path("80-generated-inventory")
OUTPUT_JSON = BASE_DIR / "latest_required_reading_packet.json"
OUTPUT_MD = BASE_DIR / "latest_required_reading_packet.md"

CORE_ALWAYS_READ = [
    "README.md",
    "00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md",
]

REFERENCE_RE = re.compile(r"ZPE-[A-Z0-9\-]+")


def normalize(path: str) -> str:
    return path.replace("\\", "/").strip()


def discover_markdown(repo_root: Path) -> Dict[str, Path]:
    docs: Dict[str, Path] = {}
    for path in repo_root.rglob("*.md"):
        relative = normalize(str(path.relative_to(repo_root)))
        docs[relative] = path
    return docs


def build_doc_index(repo_root: Path) -> Dict[str, str]:
    index: Dict[str, str] = {}
    for relative, path in discover_markdown(repo_root).items():
        try:
            text = path.read_text(encoding="utf-8-sig")
        except Exception:
            continue

        doc_id = None
        for line in text.splitlines()[:40]:
            if line.startswith("DOC_ID:"):
                doc_id = line.split(":", 1)[1].strip()
                break

        if doc_id:
            index[doc_id] = relative

    return index


def safe_read(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8-sig")
    except Exception:
        return ""


def referenced_doc_ids(text: str) -> Set[str]:
    return set(REFERENCE_RE.findall(text))


def build_packet(repo_root: Path, target: str) -> Dict[str, object]:
    docs = discover_markdown(repo_root)
    doc_index = build_doc_index(repo_root)

    target = normalize(target)
    target_path = docs.get(target)

    if not target_path:
        raise FileNotFoundError(f"Target not found: {target}")

    target_text = safe_read(target_path)
    references = sorted(referenced_doc_ids(target_text))

    required: List[Dict[str, str]] = []
    seen: Set[str] = set()

    def add(path: str, reason: str) -> None:
        path = normalize(path)
        if path in seen:
            return
        if path not in docs:
            return
        seen.add(path)
        required.append({
            "path": path,
            "reason": reason,
        })

    for core in CORE_ALWAYS_READ:
        add(core, "CORE_GOVERNANCE_FOUNDATION")

    add(target, "PRIMARY_TARGET")

    for doc_id in references:
        if doc_id in doc_index:
            add(doc_index[doc_id], f"REFERENCED_BY_TARGET:{doc_id}")

    same_directory = sorted(
        path for path in docs
        if path != target and Path(path).parent == Path(target).parent
    )

    for path in same_directory[:8]:
        add(path, "SAME_DIRECTORY_CONTEXT")

    governance_artifacts = [
        "80-generated-inventory/latest_governance_dashboard.md",
        "80-generated-inventory/latest_pr_governance_summary.md",
        "80-generated-inventory/latest_governance_history_report.md",
    ]

    for artifact in governance_artifacts:
        if normalize(artifact) in docs:
            add(artifact, "LATEST_GOVERNANCE_CONTEXT")

    return {
        "report_id": "ZPE_REQUIRED_READING_PACKET",
        "authority_limit": "GUIDANCE_ONLY_NOT_DOCTRINE",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "target": target,
        "required_reading_count": len(required),
        "referenced_doc_ids": references,
        "required_reading": required,
    }


def markdown(packet: Dict[str, object]) -> str:
    lines: List[str] = []

    lines.append("# ZPE Required Reading Packet")
    lines.append("")
    lines.append("STATUS: GENERATED_ALIGNMENT_GUIDANCE")
    lines.append(f"GENERATED_AT_UTC: {packet.get('generated_at_utc')}")
    lines.append("")
    lines.append("## Authority Boundary")
    lines.append("")
    lines.append("This packet is generated governance guidance. It does not redefine doctrine or replace human review.")
    lines.append("")
    lines.append("## Target")
    lines.append("")
    lines.append(f"- {packet.get('target')}")
    lines.append("")
    lines.append("## Required Reading")
    lines.append("")

    required = packet.get("required_reading", [])
    if isinstance(required, list):
        for item in required:
            if isinstance(item, dict):
                lines.append(f"- `{item.get('path')}`")
                lines.append(f"  - Reason: `{item.get('reason')}`")

    lines.append("")
    lines.append("## Final Boundary")
    lines.append("")
    lines.append("Human review and repository doctrine remain authoritative over implementation and source promotion decisions.")
    lines.append("")

    return "\n".join(lines)


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate topology-aware required reading packets.")
    parser.add_argument("--target", required=True)
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--json-output", default=str(OUTPUT_JSON))
    parser.add_argument("--md-output", default=str(OUTPUT_MD))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    repo_root = Path(args.repo_root).resolve()
    packet = build_packet(repo_root, args.target)

    json_text = json.dumps(packet, indent=2, sort_keys=True) + "\n"
    md_text = markdown(packet) + "\n"

    if args.print_output:
        print(md_text)
        return 0

    json_output = Path(args.json_output)
    md_output = Path(args.md_output)

    json_output.parent.mkdir(parents=True, exist_ok=True)
    md_output.parent.mkdir(parents=True, exist_ok=True)

    json_output.write_text(json_text, encoding="utf-8")
    md_output.write_text(md_text, encoding="utf-8")

    print(f"Wrote required reading packet JSON: {json_output}")
    print(f"Wrote required reading packet Markdown: {md_output}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
