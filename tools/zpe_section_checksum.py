#!/usr/bin/env python3
"""Generate deterministic SECTION_ID checksums for drift detection."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List

SECTION_RE = re.compile(r"(^SECTION_ID:\s*(\S+)\s*$)", re.MULTILINE)
SKIP_DIRS = {".git", "node_modules", "__pycache__", "80-generated-inventory"}


def iter_markdown(repo_root: Path):
    for path in sorted(repo_root.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def normalize(text: str) -> str:
    return "\n".join(line.rstrip() for line in text.splitlines()).strip() + "\n"


def section_checksums(text: str) -> List[Dict[str, str]]:
    matches = list(SECTION_RE.finditer(text))
    results = []
    for index, match in enumerate(matches):
        section_id = match.group(2)
        start = match.start()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        section_text = normalize(text[start:end])
        digest = hashlib.sha256(section_text.encode("utf-8")).hexdigest()
        results.append({
            "SECTION_ID": section_id,
            "SECTION_SHA256": digest,
        })
    return results


def build_report(repo_root: Path) -> Dict[str, object]:
    entries = []
    for path in iter_markdown(repo_root):
        text = path.read_text(encoding="utf-8-sig")
        sections = section_checksums(text)
        if sections:
            entries.append({
                "path": str(path.relative_to(repo_root)).replace("\\", "/"),
                "sections": sections,
            })
    return {
        "report_id": "ZPE_SECTION_CHECKSUM_REPORT",
        "entry_count": len(entries),
        "entries": entries,
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate SECTION_ID checksums.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--output", default="80-generated-inventory/zpe_section_checksums.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    report = build_report(Path(args.repo_root))
    output = json.dumps(report, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(output)
    else:
        output_path = Path(args.output)
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(output, encoding="utf-8")
        print(f"Wrote section checksum report: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
