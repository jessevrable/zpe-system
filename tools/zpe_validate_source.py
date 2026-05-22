#!/usr/bin/env python3
"""Minimal ZPE source validator MVP."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from typing import Iterable, List


REQUIRED_METADATA = [
    "DOC_ID",
    "DOC_TITLE",
    "DOC_TYPE",
    "STATUS",
]

SECTION_RE = re.compile(r"^SECTION_ID:\s*(\S+)\s*$", re.MULTILINE)


class ValidationError(RuntimeError):
    pass


def validate_file(path: Path) -> List[str]:
    text = path.read_text(encoding="utf-8-sig")
    errors: List[str] = []

    for key in REQUIRED_METADATA:
        pattern = re.compile(rf"^{re.escape(key)}:\s*.+$", re.MULTILINE)
        matches = pattern.findall(text)
        if not matches:
            errors.append(f"missing required metadata: {key}")
        elif len(matches) > 1:
            errors.append(f"duplicate metadata field: {key}")

    section_ids = SECTION_RE.findall(text)
    duplicates = sorted({sid for sid in section_ids if section_ids.count(sid) > 1})
    for duplicate in duplicates:
        errors.append(f"duplicate SECTION_ID: {duplicate}")

    return errors


def parse_args(argv: Iterable[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Validate ZPE Markdown source files.")
    parser.add_argument("target", help="Markdown file to validate.")
    return parser.parse_args(list(argv))


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    args = parse_args(argv)
    target = Path(args.target)

    if not target.exists():
        print(f"ERROR: file not found: {target}", file=sys.stderr)
        return 2

    errors = validate_file(target)
    if errors:
        print(f"Validation failed for {target}:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Validation passed: {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
