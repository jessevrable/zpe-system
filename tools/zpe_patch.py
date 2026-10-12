#!/usr/bin/env python3
"""ZPE section-aware Markdown source patch tool.

MVP scope:
- Reads a YAML patch file.
- Locates one target Markdown file.
- Locates exactly one SECTION_ID.
- Locates exact anchors inside the target section.
- Prints a unified diff before writing.
- Defaults to dry-run; requires --write, --approved-for-write, and a
  nonempty --approval-record to modify files.

YAML dependency note:
- Full YAML support uses PyYAML when installed.
- Without PyYAML, the patch file must be JSON-compatible YAML.
"""

from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Dict, Iterable, List, Tuple


SECTION_RE = re.compile(r"^SECTION_ID:\s*(\S+)\s*$", re.MULTILINE)
METADATA_LINE_RE_TEMPLATE = r"^(?P<key>{key}:\s*)(?P<value>.*)$"


class PatchError(RuntimeError):
    """Raised when a patch is unsafe or invalid."""


@dataclass(frozen=True)
class SectionSpan:
    section_id: str
    start: int
    end: int


def load_patch_file(path: Path) -> Dict[str, Any]:
    text = path.read_text(encoding="utf-8-sig")
    try:
        import yaml  # type: ignore
    except ModuleNotFoundError:
        try:
            return json.loads(text)
        except json.JSONDecodeError as exc:
            raise PatchError(
                "Patch file requires PyYAML for full YAML parsing, or must be JSON-compatible YAML. "
                "Install PyYAML or rewrite the patch as JSON-compatible YAML."
            ) from exc

    data = yaml.safe_load(text)
    if not isinstance(data, dict):
        raise PatchError("Patch file must parse to a mapping/object.")
    return data


def require_string(mapping: Dict[str, Any], key: str, context: str) -> str:
    value = mapping.get(key)
    if not isinstance(value, str) or not value:
        raise PatchError(f"{context} requires non-empty string field: {key}")
    return value


def require_operations(data: Dict[str, Any]) -> List[Dict[str, Any]]:
    operations = data.get("operations")
    if not isinstance(operations, list) or not operations:
        raise PatchError("Patch file requires a non-empty operations list.")
    for index, operation in enumerate(operations, start=1):
        if not isinstance(operation, dict):
            raise PatchError(f"Operation {index} must be a mapping/object.")
    return operations


def find_sections(text: str) -> List[SectionSpan]:
    matches = list(SECTION_RE.finditer(text))
    spans: List[SectionSpan] = []
    for index, match in enumerate(matches):
        section_id = match.group(1)
        start = match.start()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        spans.append(SectionSpan(section_id=section_id, start=start, end=end))
    return spans


def get_unique_section(text: str, section_id: str) -> Tuple[SectionSpan, str]:
    matching = [span for span in find_sections(text) if span.section_id == section_id]
    if not matching:
        raise PatchError(f"SECTION_ID not found: {section_id}")
    if len(matching) > 1:
        raise PatchError(f"SECTION_ID duplicated: {section_id}")
    span = matching[0]
    return span, text[span.start : span.end]


def count_occurrences(haystack: str, needle: str) -> int:
    if not needle:
        return 0
    return haystack.count(needle)


def require_unique_anchor(section_text: str, anchor: str, label: str = "anchor") -> int:
    count = count_occurrences(section_text, anchor)
    if count == 0:
        raise PatchError(f"{label} missing within target section: {anchor!r}")
    if count > 1:
        raise PatchError(f"{label} duplicated within target section: {anchor!r}")
    return section_text.index(anchor)


def normalize_content(content: str) -> str:
    if not isinstance(content, str):
        raise PatchError("operation content must be a string")
    return content if content.endswith("\n") else content + "\n"


def splice_section(original_text: str, span: SectionSpan, new_section_text: str) -> str:
    return original_text[: span.start] + new_section_text + original_text[span.end :]


def apply_insert_after(section_text: str, operation: Dict[str, Any]) -> str:
    anchor = require_string(operation, "anchor", "insert_after_anchor")
    content = normalize_content(require_string(operation, "content", "insert_after_anchor"))
    index = require_unique_anchor(section_text, anchor)
    insertion_point = index + len(anchor)
    prefix = "" if section_text[:insertion_point].endswith("\n") else "\n"
    suffix = "" if content.endswith("\n") else "\n"
    return section_text[:insertion_point] + prefix + content + suffix + section_text[insertion_point:]


def apply_insert_before(section_text: str, operation: Dict[str, Any]) -> str:
    anchor = require_string(operation, "anchor", "insert_before_anchor")
    content = normalize_content(require_string(operation, "content", "insert_before_anchor"))
    index = require_unique_anchor(section_text, anchor)
    suffix = "" if content.endswith("\n") else "\n"
    return section_text[:index] + content + suffix + section_text[index:]


def apply_replace_between(section_text: str, operation: Dict[str, Any]) -> str:
    start_anchor = require_string(operation, "start_anchor", "replace_between")
    end_anchor = require_string(operation, "end_anchor", "replace_between")
    content = normalize_content(require_string(operation, "content", "replace_between"))

    start_index = require_unique_anchor(section_text, start_anchor, "start_anchor")
    end_index = require_unique_anchor(section_text, end_anchor, "end_anchor")
    replace_start = start_index + len(start_anchor)
    replace_end = end_index

    if replace_start > replace_end:
        raise PatchError("replace_between boundaries are reversed or overlapping.")
    if start_anchor == end_anchor:
        raise PatchError("replace_between requires distinct start_anchor and end_anchor.")

    prefix = "" if section_text[:replace_start].endswith("\n") else "\n"
    suffix = "" if content.endswith("\n") else "\n"
    return section_text[:replace_start] + prefix + content + suffix + section_text[replace_end:]


def apply_append_to_list_after_heading(section_text: str, operation: Dict[str, Any]) -> str:
    heading = require_string(operation, "heading", "append_to_list_after_heading")
    raw_items = operation.get("items")
    if not isinstance(raw_items, list) or not raw_items:
        raise PatchError("append_to_list_after_heading requires a non-empty items list.")
    items = []
    for item in raw_items:
        if not isinstance(item, str) or not item:
            raise PatchError("append_to_list_after_heading items must be non-empty strings.")
        items.append(item)

    heading_index = require_unique_anchor(section_text, heading, "heading")
    line_end = section_text.find("\n", heading_index)
    if line_end == -1:
        line_end = len(section_text)
    scan_start = line_end + 1 if line_end < len(section_text) else line_end

    lines = section_text[scan_start:].splitlines(keepends=True)
    offset = scan_start
    insertion_point = scan_start
    saw_list_item = False

    for line in lines:
        stripped = line.strip()
        if stripped.startswith("- "):
            saw_list_item = True
            insertion_point = offset + len(line)
        elif stripped == "":
            if not saw_list_item:
                insertion_point = offset + len(line)
            else:
                break
        else:
            break
        offset += len(line)

    insertion = "".join(f"- {item}\n" for item in items)
    return section_text[:insertion_point] + insertion + section_text[insertion_point:]


def apply_metadata_bump(text: str, data: Dict[str, Any]) -> str:
    bump = data.get("metadata_bump")
    if bump is None:
        return text
    if not isinstance(bump, dict):
        raise PatchError("metadata_bump must be a mapping/object when provided.")

    updates: Dict[str, str] = {}
    if "version" in bump:
        if not isinstance(bump["version"], str):
            raise PatchError("metadata_bump.version must be a string.")
        updates["VERSION"] = bump["version"]
    if "last_updated" in bump:
        if not isinstance(bump["last_updated"], str):
            raise PatchError("metadata_bump.last_updated must be a string.")
        updates["LAST_UPDATED"] = bump["last_updated"]

    updated_text = text
    for key, value in updates.items():
        pattern = re.compile(METADATA_LINE_RE_TEMPLATE.format(key=re.escape(key)), re.MULTILINE)
        matches = list(pattern.finditer(updated_text))
        if not matches:
            raise PatchError(f"metadata_bump requested but metadata field missing: {key}")
        if len(matches) > 1:
            raise PatchError(f"metadata_bump requested but metadata field duplicated: {key}")
        updated_text = pattern.sub(lambda m, k=key, v=value: f"{m.group('key')}{v}", updated_text, count=1)
    return updated_text


def apply_operation(text: str, operation: Dict[str, Any], op_index: int) -> str:
    action = require_string(operation, "action", f"operation {op_index}")
    section_id = require_string(operation, "section_id", f"operation {op_index}")
    span, section_text = get_unique_section(text, section_id)

    if action == "insert_after_anchor":
        new_section = apply_insert_after(section_text, operation)
    elif action == "insert_before_anchor":
        new_section = apply_insert_before(section_text, operation)
    elif action == "replace_between":
        new_section = apply_replace_between(section_text, operation)
    elif action == "append_to_list_after_heading":
        new_section = apply_append_to_list_after_heading(section_text, operation)
    else:
        raise PatchError(f"Unsupported action: {action}")

    return splice_section(text, span, new_section)


def make_diff(original: str, updated: str, target_file: str) -> str:
    return "".join(
        difflib.unified_diff(
            original.splitlines(keepends=True),
            updated.splitlines(keepends=True),
            fromfile=f"a/{target_file}",
            tofile=f"b/{target_file}",
        )
    )


def apply_patch(repo_root: Path, patch_path: Path) -> Tuple[Path, str, str, str]:
    data = load_patch_file(patch_path)
    target_file = require_string(data, "target_file", "patch file")
    target_path = (repo_root / target_file).resolve()
    repo_root_resolved = repo_root.resolve()

    if repo_root_resolved not in target_path.parents and target_path != repo_root_resolved:
        raise PatchError("target_file resolves outside repository root.")
    if not target_path.exists():
        raise PatchError(f"target file missing: {target_file}")
    if not target_path.is_file():
        raise PatchError(f"target path is not a file: {target_file}")

    original = target_path.read_text(encoding="utf-8-sig")
    updated = original
    for index, operation in enumerate(require_operations(data), start=1):
        updated = apply_operation(updated, operation, index)
    updated = apply_metadata_bump(updated, data)
    diff = make_diff(original, updated, target_file)
    return target_path, original, updated, diff


def parse_args(argv: Iterable[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Apply safe section-aware ZPE Markdown patches.")
    parser.add_argument("patch_file", help="Path to YAML patch file.")
    parser.add_argument("--repo-root", default=".", help="Repository root. Defaults to current directory.")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="Preview diff only. This is the default.")
    mode.add_argument("--write", action="store_true", help="Write patch after printing diff.")
    parser.add_argument("--approved-for-write", action="store_true", help="Explicit write opt-in; this flag does not verify owner approval.")
    parser.add_argument("--approval-record", default="", help="Owner task or approval reference; scope and provenance must be checked independently.")
    return parser.parse_args(list(argv))


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    args = parse_args(argv)
    args.approval_record = args.approval_record.strip()
    if args.write and (not args.approved_for_write or not args.approval_record):
        print("ERROR: --write requires --approved-for-write and a nonempty --approval-record", file=sys.stderr)
        return 2
    repo_root = Path(args.repo_root)
    patch_path = Path(args.patch_file)

    try:
        target_path, original, updated, diff = apply_patch(repo_root, patch_path)
    except PatchError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if not diff:
        print("No changes produced by patch.")
        return 0

    print(diff)

    if args.write:
        target_path.write_text(updated, encoding="utf-8")
        if target_path.read_text(encoding="utf-8-sig") != updated:
            print("ERROR: post-write verification failed", file=sys.stderr)
            return 2
        print(f"Approval reference (not verified by tool): {args.approval_record}")
        print(f"Wrote patch to {target_path}")
    else:
        print("Dry run only. Re-run with --write --approved-for-write --approval-record <reference> to modify files.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
