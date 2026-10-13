#!/usr/bin/env python3
"""Apply one manifest containing multiple bounded Markdown replacements."""

from __future__ import annotations

import argparse
import difflib
import json
import os
import re
import sys
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterable

SECTION_RE = re.compile(r"^SECTION_ID:\s*(\S+)\s*$", re.MULTILINE)
VALID_TYPES = {"metadata_header", "section"}
DEFAULT_AUDIT_LOG = Path("80-generated-inventory/patch_request_audit_log.jsonl")


@dataclass(frozen=True)
class Operation:
    index: int
    op_type: str
    section_id: str | None
    replacement_file: Path
    replacement: str
    start: int
    end: int


def repo_path(value: str, field: str) -> Path:
    path = Path(value)
    if path.is_absolute() or ".." in path.parts:
        raise ValueError(f"{field} must be repo-relative and must not contain '..'")
    return path


def require_str(obj: dict, key: str) -> str:
    value = obj.get(key)
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"missing required string: {key}")
    return value.strip()


def execution_metadata() -> dict[str, str]:
    return {
        "git_sha": os.environ.get("GITHUB_SHA") or "UNKNOWN",
        "git_branch": os.environ.get("GITHUB_HEAD_REF") or os.environ.get("GITHUB_REF_NAME") or "UNKNOWN",
    }


def metadata_span(text: str) -> tuple[int, int]:
    pos = 0
    for line in text.splitlines(keepends=True):
        pos += len(line)
        if line.strip() == "---":
            return 0, pos
    raise ValueError("metadata delimiter not found")


def section_span(text: str, section_id: str) -> tuple[int, int]:
    matches = [m for m in SECTION_RE.finditer(text) if m.group(1) == section_id]
    if not matches:
        raise ValueError(f"section not found: {section_id}")
    if len(matches) > 1:
        raise ValueError(f"duplicate section found: {section_id}")

    start = matches[0].start()
    search_from = matches[0].end()

    boundary = re.search(
        r"\n---\s*\n\s*SECTION_ID:",
        text[search_from:],
    )

    if boundary:
        end = search_from + boundary.start()
    else:
        end = len(text)

    return start, end


def section_spans(text: str) -> dict[str, tuple[int, int]]:
    spans: dict[str, tuple[int, int]] = {}
    for section_id in SECTION_RE.findall(text):
        if section_id in spans:
            raise ValueError(f"duplicate section found: {section_id}")
        spans[section_id] = section_span(text, section_id)
    return spans


def normalize(text: str) -> str:
    return text.strip("\n") + "\n"


def validate_metadata(text: str) -> str:
    text = normalize(text)
    if "SECTION_ID:" in text:
        raise ValueError("metadata replacement must not contain SECTION_ID")
    if sum(1 for line in text.splitlines() if line.strip() == "---") != 1:
        raise ValueError("metadata replacement must contain exactly one --- delimiter")
    return text


def validate_section(text: str, section_id: str) -> str:
    text = normalize(text)
    first = next((line.strip() for line in text.splitlines() if line.strip()), "")
    expected = f"SECTION_ID: {section_id}"
    if first != expected:
        raise ValueError(f"replacement for {section_id} must start with {expected!r}")

    section_ids = SECTION_RE.findall(text)
    if section_ids != [section_id]:
        raise ValueError(f"replacement for {section_id} must contain exactly one matching SECTION_ID declaration")
    return text


def parse_ops(manifest: dict, repo_root: Path, original: str) -> list[Operation]:
    raw_ops = manifest.get("operations")
    if not isinstance(raw_ops, list) or not raw_ops:
        raise ValueError("manifest requires non-empty operations array")

    ops: list[Operation] = []
    seen_sections: set[str] = set()
    seen_metadata = False

    for index, raw in enumerate(raw_ops, start=1):
        if not isinstance(raw, dict):
            raise ValueError(f"operation {index} must be an object")

        op_type = require_str(raw, "operation_type")
        if op_type not in VALID_TYPES:
            raise ValueError(f"operation {index} has invalid operation_type")

        replacement_file = repo_path(require_str(raw, "replacement_file"), "replacement_file")
        replacement_path = repo_root / replacement_file
        if not replacement_path.exists():
            raise ValueError(f"replacement_file does not exist: {replacement_file}")

        replacement_source = replacement_path.read_text(encoding="utf-8-sig")

        if op_type == "metadata_header":
            if seen_metadata:
                raise ValueError("only one metadata_header operation allowed")
            seen_metadata = True
            start, end = metadata_span(original)
            replacement = validate_metadata(replacement_source)
            section_id = None
        else:
            section_id = require_str(raw, "section_id")
            if section_id in seen_sections:
                raise ValueError(f"duplicate operation for section: {section_id}")
            seen_sections.add(section_id)
            start, end = section_span(original, section_id)
            replacement = validate_section(replacement_source, section_id)

        ops.append(
            Operation(
                index=index,
                op_type=op_type,
                section_id=section_id,
                replacement_file=replacement_file,
                replacement=replacement,
                start=start,
                end=end,
            )
        )

    prior: Operation | None = None
    for op in sorted(ops, key=lambda item: item.start):
        if prior and op.start < prior.end:
            raise ValueError(f"operation spans overlap: {prior.index} and {op.index}")
        prior = op

    return ops


def apply_ops(original: str, ops: list[Operation]) -> str:
    patched = original
    for op in sorted(ops, key=lambda item: item.start, reverse=True):
        patched = patched[: op.start] + op.replacement + patched[op.end :]
    return patched


def verify(patched: str, ops: list[Operation]) -> list[str]:
    failures: list[str] = []

    for op in ops:
        try:
            if op.op_type == "metadata_header":
                start, end = metadata_span(patched)
            else:
                assert op.section_id is not None
                start, end = section_span(patched, op.section_id)

            if patched[start:end].strip() != op.replacement.strip():
                failures.append(f"operation {op.index} replacement mismatch")
        except Exception as error:
            failures.append(f"operation {op.index} verification error: {error}")

    return failures


def untouched_sections_preserved(original: str, patched: str, ops: list[Operation]) -> list[str]:
    touched = {op.section_id for op in ops if op.section_id}
    failures: list[str] = []

    try:
        original_spans = section_spans(original)
        patched_spans = section_spans(patched)
    except Exception as error:
        return [f"section preservation check failed: {error}"]

    for section_id, span in original_spans.items():
        if section_id in touched:
            continue
        if section_id not in patched_spans:
            failures.append(f"untouched SECTION_ID missing after patch: {section_id}")
            continue

        original_section = original[span[0] : span[1]].strip()
        patched_span = patched_spans[section_id]
        patched_section = patched[patched_span[0] : patched_span[1]].strip()
        if original_section != patched_section:
            failures.append(f"untouched section content changed after patch: {section_id}")

    return failures


def diff(original: str, patched: str, target: Path) -> str:
    return "".join(
        difflib.unified_diff(
            original.splitlines(True),
            patched.splitlines(True),
            fromfile=f"a/{target}",
            tofile=f"b/{target}",
        )
    )


def write_report(report_path: Path, report: dict) -> None:
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def append_audit_log(audit_log_path: Path, entry: dict) -> None:
    audit_log_path.parent.mkdir(parents=True, exist_ok=True)
    with audit_log_path.open("a", encoding="utf-8") as handle:
        handle.write(json.dumps(entry, sort_keys=True) + "\n")


def build_report(
    request_id: str,
    manifest_path: Path,
    target: Path,
    ops: list[Operation],
    write_applied: bool | None,
    write_approved: bool,
    approval_record: str,
    verification_failures: list[str],
    write_attempted: bool = False,
) -> dict:
    validation_status = "FAILED" if verification_failures else "PASSED"
    lifecycle_state = "DRY_RUN_FAILED" if verification_failures else "DRY_RUN_VALIDATED"
    if write_attempted and write_applied is None:
        lifecycle_state = "WRITE_RESULT_UNKNOWN"
    elif write_attempted and write_applied is False:
        lifecycle_state = "WRITE_PENDING"
    elif write_applied is True and not verification_failures:
        lifecycle_state = "POST_WRITE_VERIFIED"
    elif write_applied is True and verification_failures:
        lifecycle_state = "POST_WRITE_VERIFICATION_FAILED"

    exec_meta = execution_metadata()

    return {
        "report_id": "ZPE_MULTI_OPERATION_PATCH_REQUEST_REPORT",
        "request_id": request_id,
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "git_sha": exec_meta["git_sha"],
        "git_branch": exec_meta["git_branch"],
        "manifest_file": str(manifest_path),
        "status": "FAILED" if verification_failures else "PENDING" if lifecycle_state == "WRITE_PENDING" else "SUCCESS",
        "lifecycle_state": lifecycle_state,
        "validation_status": validation_status,
        "approval_status": "APPROVAL_REFERENCE_ASSERTED" if write_approved else "NOT_APPROVED_FOR_WRITE",
        "approval_record": approval_record or "NONE",
        "approval_provenance_verified_by_tool": False,
        "promotion_status": "NOT_PROMOTED_BY_TOOL",
        "target_file": str(target),
        "operation_count": len(ops),
        "write_applied": write_applied,
        "write_attempted": write_attempted,
        "verification_failures": verification_failures,
        "operations": [
            {
                "index": op.index,
                "operation_type": op.op_type,
                "section_id": op.section_id,
                "replacement_file": str(op.replacement_file),
            }
            for op in ops
        ],
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Apply a strict multi-operation ZPE patch request manifest.")
    parser.add_argument("--manifest", required=True)
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--approved-for-write", action="store_true", help="Explicit write opt-in; this flag does not verify owner approval.")
    parser.add_argument("--approval-record", default="", help="Nonempty owner task or approval reference recorded in report and audit log; scope and provenance must be checked independently.")
    parser.add_argument("--report", default="80-generated-inventory/latest_patch_request_report.json")
    parser.add_argument("--audit-log", default=str(DEFAULT_AUDIT_LOG))
    args = parser.parse_args(list(argv))

    repo_root = Path(args.repo_root).resolve()
    manifest_path = repo_path(args.manifest, "manifest")
    absolute_manifest = repo_root / manifest_path

    if args.write and not args.approved_for_write:
        print("ERROR: --write requires explicit --approved-for-write", file=sys.stderr)
        return 2
    args.approval_record = args.approval_record.strip()
    if args.write and not args.approval_record:
        print("ERROR: --write requires a nonempty --approval-record", file=sys.stderr)
        return 2

    if not absolute_manifest.exists():
        print(f"ERROR: manifest does not exist: {manifest_path}", file=sys.stderr)
        return 2

    manifest = json.loads(absolute_manifest.read_text(encoding="utf-8-sig"))
    request_id = require_str(manifest, "request_id")
    target = repo_path(require_str(manifest, "target_file"), "target_file")

    if target.suffix != ".md":
        print("ERROR: target_file must be markdown", file=sys.stderr)
        return 2

    target_path = repo_root / target
    if not target_path.exists():
        print(f"ERROR: target_file does not exist: {target}", file=sys.stderr)
        return 2

    try:
        original = target_path.read_text(encoding="utf-8-sig")
        ops = parse_ops(manifest, repo_root, original)
        patched = apply_ops(original, ops)
        failures = verify(patched, ops)
        failures.extend(untouched_sections_preserved(original, patched, ops))
    except Exception as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 2

    patch_diff = diff(original, patched, target)
    if not patch_diff:
        print("No changes produced.")
        return 1

    print(patch_diff)

    report_path = repo_root / args.report
    audit_log_path = repo_root / repo_path(args.audit_log, "audit-log")
    write_approved = bool(args.approved_for_write and args.approval_record)
    report = build_report(
        request_id,
        manifest_path,
        target,
        ops,
        False,
        write_approved,
        args.approval_record,
        failures,
    )
    write_report(report_path, report)
    append_audit_log(audit_log_path, report)

    if failures:
        print("ERROR: verification failed", file=sys.stderr)
        for failure in failures:
            print(f"- {failure}", file=sys.stderr)
        return 2

    if not args.write:
        print("DRY RUN ONLY: pass --write --approved-for-write --approval-record <reference> to apply.")
        print(f"Wrote patch request report: {report_path}")
        print(f"Appended patch audit log: {audit_log_path}")
        return 0

    pending = build_report(request_id, manifest_path, target, ops, False, write_approved,
                           args.approval_record, [], write_attempted=True)
    write_report(report_path, pending)
    append_audit_log(audit_log_path, pending)
    try:
        target_path.write_text(patched, encoding="utf-8")
        written = target_path.read_text(encoding="utf-8-sig")
    except OSError as error:
        uncertain = build_report(request_id, manifest_path, target, ops, None, write_approved,
                                 args.approval_record, [f"write/readback failed: {error}"],
                                 write_attempted=True)
        write_report(report_path, uncertain)
        append_audit_log(audit_log_path, uncertain)
        print(f"ERROR: write/readback failed: {error}", file=sys.stderr)
        return 2
    written_failures = verify(written, ops)
    written_failures.extend(untouched_sections_preserved(original, written, ops))
    if written != patched:
        written_failures.append("exact post-write readback mismatch")

    if written_failures:
        report = build_report(
            request_id,
            manifest_path,
            target,
            ops,
            True,
            write_approved,
            args.approval_record,
            written_failures,
            write_attempted=True,
        )
        write_report(report_path, report)
        append_audit_log(audit_log_path, report)
        print("ERROR: post-write verification failed", file=sys.stderr)
        for failure in written_failures:
            print(f"- {failure}", file=sys.stderr)
        return 2

    report = build_report(
        request_id,
        manifest_path,
        target,
        ops,
        True,
        write_approved,
        args.approval_record,
        [],
        write_attempted=True,
    )
    write_report(report_path, report)
    append_audit_log(audit_log_path, report)

    print(f"Wrote multi-operation patch: {target}")
    print(f"Wrote patch request report: {report_path}")
    print(f"Appended patch audit log: {audit_log_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
