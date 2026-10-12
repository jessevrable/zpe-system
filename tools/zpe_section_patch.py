#!/usr/bin/env python3
"""Apply section-bounded patches to ZPE Markdown source documents.

This tool exists to avoid full-document replacement drift. It replaces exactly
one SECTION_ID block inside one Markdown source document while preserving all
content before and after the section byte-for-byte, except for the requested
section body.

Safety rules:
- Refuses missing target files.
- Refuses missing SECTION_ID.
- Refuses duplicate SECTION_ID matches.
- Refuses replacement text that does not start with the same SECTION_ID line.
- Defaults to dry-run diff preview.
- Writes only with --write, --approved-for-write, and a nonempty --approval-record.
"""

from __future__ import annotations

import argparse
import difflib
import re
import sys
from pathlib import Path
from typing import Iterable, List, Tuple

SECTION_RE = re.compile(r"^SECTION_ID:\s*(\S+)\s*$", re.MULTILINE)


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8-sig")


def find_section_span(text: str, section_id: str) -> Tuple[int, int]:
    matches = [match for match in SECTION_RE.finditer(text) if match.group(1) == section_id]
    if not matches:
        raise ValueError(f"SECTION_ID not found: {section_id}")
    if len(matches) > 1:
        raise ValueError(f"Duplicate SECTION_ID found: {section_id}")

    start = matches[0].start()
    next_match = SECTION_RE.search(text, matches[0].end())
    end = next_match.start() if next_match else len(text)

    while start > 0 and text[start - 1] != "\n":
        start -= 1

    return start, end


def validate_replacement(replacement: str, section_id: str) -> str:
    normalized = replacement.strip("\n") + "\n"
    first_nonblank = next((line.strip() for line in normalized.splitlines() if line.strip()), "")
    expected = f"SECTION_ID: {section_id}"
    if first_nonblank != expected:
        raise ValueError(
            "Replacement must start with the same SECTION_ID line. "
            f"Expected first nonblank line: {expected!r}; got: {first_nonblank!r}"
        )
    return normalized


def build_patched_text(original: str, section_id: str, replacement: str) -> str:
    start, end = find_section_span(original, section_id)
    safe_replacement = validate_replacement(replacement, section_id)

    prefix = original[:start]
    suffix = original[end:]

    if prefix and not prefix.endswith("\n"):
        prefix += "\n"
    if suffix and not safe_replacement.endswith("\n"):
        safe_replacement += "\n"

    return prefix + safe_replacement + suffix


def unified_diff(original: str, patched: str, path: Path) -> str:
    return "".join(
        difflib.unified_diff(
            original.splitlines(keepends=True),
            patched.splitlines(keepends=True),
            fromfile=f"a/{path}",
            tofile=f"b/{path}",
        )
    )


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Safely replace exactly one SECTION_ID block in a Markdown source document.")
    parser.add_argument("--file", required=True, help="Markdown file to patch.")
    parser.add_argument("--section-id", required=True, help="SECTION_ID to replace.")
    parser.add_argument("--replacement-file", required=True, help="File containing the full replacement section block.")
    parser.add_argument("--write", action="store_true", help="Write the patch. Without this flag, only prints a diff preview.")
    parser.add_argument("--approved-for-write", action="store_true", help="Explicit write opt-in; this flag does not verify owner approval.")
    parser.add_argument("--approval-record", default="", help="Owner task or approval reference; scope and provenance must be checked independently.")
    parser.add_argument("--allow-empty-diff", action="store_true", help="Exit 0 when replacement produces no diff.")
    args = parser.parse_args(list(argv))

    args.approval_record = args.approval_record.strip()
    if args.write and (not args.approved_for_write or not args.approval_record):
        print("ERROR: --write requires --approved-for-write and a nonempty --approval-record", file=sys.stderr)
        return 2

    target_path = Path(args.file)
    replacement_path = Path(args.replacement_file)

    if not target_path.exists():
        print(f"ERROR: target file does not exist: {target_path}", file=sys.stderr)
        return 2
    if not replacement_path.exists():
        print(f"ERROR: replacement file does not exist: {replacement_path}", file=sys.stderr)
        return 2

    try:
        original = read_text(target_path)
        replacement = read_text(replacement_path)
        patched = build_patched_text(original, args.section_id, replacement)
    except Exception as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 2

    diff = unified_diff(original, patched, target_path)

    if not diff:
        print("No changes produced by section patch.")
        return 0 if args.allow_empty_diff else 1

    print(diff)

    if not args.write:
        print("DRY RUN ONLY: pass --write --approved-for-write --approval-record <reference> to apply.")
        return 0

    target_path.write_text(patched, encoding="utf-8")
    if read_text(target_path) != patched:
        print("ERROR: post-write verification failed", file=sys.stderr)
        return 2
    print(f"Approval reference (not verified by tool): {args.approval_record}")
    print(f"Wrote section-bounded patch: {target_path} :: {args.section_id}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
