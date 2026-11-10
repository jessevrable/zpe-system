#!/usr/bin/env python3
"""Baseline source checks, with opt-in metadata/amendment-target validation.

Strict mode checks the 18 SPEC-1 metadata fields in the header and explicit
DOC_ID.SECTION_ID / DOC_ID.RULE_ID AMENDS and CHANGE_TARGET declarations.
It is not a semantic authority review or a complete source-grammar validator.
Legacy callers retain the baseline checks; strict mode is intended for selected
changed sources, not an implicit global gate over inherited schema debt.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from typing import Iterable, List

from zpe_inventory import build_inventory
from zpe_source_discovery import find_source


REQUIRED_METADATA = [
    "DOC_ID",
    "DOC_TITLE",
    "DOC_TYPE",
    "STATUS",
]

SECTION_RE = re.compile(r"^SECTION_ID:\s*(\S+)\s*$", re.MULTILINE)
STRICT_METADATA = REQUIRED_METADATA + [
    "VERSION", "CREATED_DATE", "LAST_UPDATED", "LAST_APPROVED", "OWNER",
    "PRIMARY_SCOPE", "OWNS", "DOES_NOT_OWN", "DEPENDS_ON", "RELATED_DOCS",
    "SUPERSEDES", "SUPERSEDED_BY", "ACTIVE_AMENDMENTS", "TAGS",
]
LIST_METADATA = set(STRICT_METADATA[9:])
QUALIFIED_TARGET_RE = re.compile(r"(ZPE-[A-Z0-9-]+)\.([A-Z0-9_]+)")


def amendment_source_text(text: str) -> str:
    """Exclude comments and fenced examples from amendment evidence.

    Use the same fence markers/closing rules as zpe_source_sections. Mask
    comments rather than joining adjacent text into synthetic declarations.
    Separators prevent a list from borrowing bullets across a fenced example.
    """
    text = re.sub(
        r"<!--.*?(?:-->|\Z)",
        lambda match: "".join("\n" if char == "\n" else " " for char in match.group()),
        text, flags=re.DOTALL,
    )
    lines: List[str] = []
    fence = None
    for line in text.splitlines():
        marker = re.match(r"^ {0,3}(`{3,}|~{3,})", line)
        if fence is not None:
            if re.fullmatch(r" {0,3}" + re.escape(fence[0]) + "{" + str(len(fence)) + r",}[ \t]*", line):
                fence = None
            lines.append("---")
        elif marker:
            fence = marker.group(1)
            lines.append("---")
        else:
            lines.append(line)
    return "\n".join(lines)


def declaration_values(text: str, key: str) -> List[str]:
    """Read inline or bullet values without consuming the next declaration."""
    values: List[str] = []
    lines = text.splitlines()
    for index, line in enumerate(lines):
        if not line.startswith(f"{key}:"):
            continue
        value = line.split(":", 1)[1].strip()
        if value:
            values.append(value)
            continue
        for following in lines[index + 1:]:
            if not following.strip():
                continue
            if not following.startswith("- "):
                break
            values.append(following[2:].strip())
    return values


def validate_metadata(text: str) -> List[str]:
    """Metadata is header-only; repeated body fields are not metadata."""
    text = amendment_source_text(text)
    header = re.split(r"^SECTION_ID:", text, maxsplit=1, flags=re.MULTILINE)[0]
    errors: List[str] = []
    for key in STRICT_METADATA:
        matches = re.findall(rf"^{key}:[ \t]*(.*)$", header, re.MULTILINE)
        if not matches:
            errors.append(f"missing required metadata: {key}")
        elif len(matches) > 1:
            errors.append(f"duplicate metadata field: {key}")
        elif key in LIST_METADATA:
            values = declaration_values(header, key)
            if not values or not all(values):
                errors.append(f"empty required metadata: {key}")
        elif not matches[0].strip():
            errors.append(f"empty required metadata: {key}")
    return errors


def validate_qualified_targets(text: str, repo_root: Path) -> List[str]:
    """Resolve exact qualified targets, never a bare token elsewhere in a doc.

    Whole-document targets, named scopes and explicitly FUTURE references are
    outside this bounded check. Duplicate eligible DOC_IDs fail resolution.
    """
    errors: List[str] = []
    entries = None
    text = amendment_source_text(text)
    for key in ("AMENDS", "CHANGE_TARGET"):
        for value in declaration_values(text, key):
            if not re.match(r"^ZPE-[A-Z0-9-]+\.", value):
                continue
            match = QUALIFIED_TARGET_RE.fullmatch(value)
            if match is None:
                errors.append(f"unsupported qualified {key} target: {value}")
                continue
            doc_id, identifier = match.groups()
            if entries is None:
                entries = build_inventory(repo_root)
            try:
                entry = find_source(entries, doc_id)
            except RuntimeError as exc:
                errors.append(f"invalid {key} target {value}: {exc}")
                continue
            owner_text = amendment_source_text(
                (repo_root / str(entry["path"])).read_text(encoding="utf-8-sig")
            )
            identifiers = re.findall(
                r"^(?:SECTION_ID|RULE_ID):[ \t]*(\S+)[ \t]*$", owner_text, re.MULTILINE
            )
            count = identifiers.count(identifier)
            if count != 1:
                reason = "missing" if count == 0 else "ambiguous"
                errors.append(f"{reason} qualified {key} target: {value}")
    return errors


class ValidationError(RuntimeError):
    pass


def validate_file(path: Path, *, strict: bool = False, repo_root: Path | None = None) -> List[str]:
    text = path.read_text(encoding="utf-8-sig")
    errors: List[str] = []

    for key in ([] if strict else REQUIRED_METADATA):
        pattern = re.compile(rf"^{re.escape(key)}:\s*.+$", re.MULTILINE)
        matches = pattern.findall(text)
        if not matches:
            errors.append(f"missing required metadata: {key}")
        elif len(matches) > 1:
            errors.append(f"duplicate metadata field: {key}")

    section_ids = SECTION_RE.findall(amendment_source_text(text) if strict else text)
    duplicates = sorted({sid for sid in section_ids if section_ids.count(sid) > 1})
    for duplicate in duplicates:
        errors.append(f"duplicate SECTION_ID: {duplicate}")

    if strict:
        if repo_root is None:
            raise ValidationError("strict validation requires an explicit repository root")
        errors.extend(validate_metadata(text))
        errors.extend(validate_qualified_targets(text, repo_root))

    return errors


def parse_args(argv: Iterable[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Validate ZPE Markdown source files.")
    parser.add_argument("target", help="Markdown file to validate.")
    parser.add_argument("--strict", action="store_true", help="Also check all SPEC-1 header fields and exact qualified amendment targets; not full grammar or authority review.")
    parser.add_argument("--repo-root", help="Repository root for strict reference resolution (required with --strict).")
    args = parser.parse_args(list(argv))
    if args.strict and not args.repo_root:
        parser.error("--strict requires --repo-root")
    return args


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    args = parse_args(argv)
    target = Path(args.target)

    if not target.exists():
        print(f"ERROR: file not found: {target}", file=sys.stderr)
        return 2

    repo_root = Path(args.repo_root) if args.repo_root else None
    if repo_root is not None and not repo_root.is_dir():
        print(f"ERROR: repository root is not a directory: {repo_root}", file=sys.stderr)
        return 2
    errors = validate_file(target, strict=args.strict, repo_root=repo_root)
    if errors:
        print(f"Validation failed for {target}:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Validation passed: {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
