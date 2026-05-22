#!/usr/bin/env python3
"""Generate a simple machine-readable inventory of ZPE Markdown source files."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List

METADATA_KEYS = [
    "DOC_ID",
    "DOC_TITLE",
    "DOC_TYPE",
    "STATUS",
    "VERSION",
    "LAST_UPDATED",
]
LIST_KEYS = ["PRIMARY_SCOPE", "OWNS", "DOES_NOT_OWN", "DEPENDS_ON", "RELATED_DOCS"]
SECTION_RE = re.compile(r"^SECTION_ID:\s*(\S+)\s*$", re.MULTILINE)
RULE_RE = re.compile(r"^RULE_ID:\s*(\S+)\s*$", re.MULTILINE)

SKIP_DIRS = {".git", ".github", "node_modules", "__pycache__"}


def parse_list_block(lines: List[str], start_index: int) -> List[str]:
    values: List[str] = []
    for line in lines[start_index + 1 :]:
        if line.startswith("- "):
            values.append(line[2:].strip())
            continue
        if line.strip() == "":
            continue
        break
    return values


def parse_source(path: Path, repo_root: Path) -> Dict[str, object]:
    text = path.read_text(encoding="utf-8-sig")
    lines = text.splitlines()
    item: Dict[str, object] = {"path": str(path.relative_to(repo_root)).replace("\\", "/")}

    for key in METADATA_KEYS:
        matches = re.findall(rf"^{re.escape(key)}:\s*(.+)$", text, re.MULTILINE)
        item[key] = matches[0].strip() if matches else None

    for key in LIST_KEYS:
        key_index = next((i for i, line in enumerate(lines) if line.strip() == f"{key}:"), None)
        item[key] = parse_list_block(lines, key_index) if key_index is not None else []

    item["SECTION_ID"] = SECTION_RE.findall(text)
    item["RULE_ID"] = RULE_RE.findall(text)
    return item


def iter_markdown_files(repo_root: Path) -> Iterable[Path]:
    for path in sorted(repo_root.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def build_inventory(repo_root: Path) -> List[Dict[str, object]]:
    inventory: List[Dict[str, object]] = []
    for path in iter_markdown_files(repo_root):
        try:
            item = parse_source(path, repo_root)
        except UnicodeDecodeError:
            continue
        if item.get("DOC_ID"):
            inventory.append(item)
    return inventory


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate ZPE source inventory JSON.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--output", default="80-generated-inventory/zpe_source_inventory.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    repo_root = Path(args.repo_root)
    inventory = build_inventory(repo_root)
    payload = {
        "inventory_id": "ZPE_SOURCE_INVENTORY",
        "authority_limit": "NAVIGATION_ONLY_NOT_DOCTRINE",
        "entry_count": len(inventory),
        "entries": inventory,
    }
    output_text = json.dumps(payload, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(output_text)
    else:
        output_path = repo_root / args.output
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(output_text, encoding="utf-8")
        print(f"Wrote inventory: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
