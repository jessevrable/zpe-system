#!/usr/bin/env python3
"""Apply a governed ZPE section patch request manifest.

Patch request manifests let AI sessions propose surgical SECTION_ID replacements
without rewriting full documents. The manifest points to a target Markdown file,
a SECTION_ID, and a replacement section file. This runner validates the request
and delegates the actual bounded replacement to tools/zpe_section_patch.py.

This tool is intentionally narrow:
- Markdown SECTION_ID patches only.
- One target file per manifest.
- One section per manifest.
- Replacement content must live in a separate file.
- Full-document rewrites are not supported.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path
from typing import Dict, Iterable

ALLOWED_TARGET_SUFFIX = ".md"


def load_manifest(path: Path) -> Dict[str, object]:
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise ValueError("Patch request manifest must be a JSON object.")
    return data


def require_string(manifest: Dict[str, object], key: str) -> str:
    value = manifest.get(key)
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Manifest field must be a non-empty string: {key}")
    return value.strip()


def validate_repo_relative(path_text: str, field: str) -> Path:
    path = Path(path_text)
    if path.is_absolute():
        raise ValueError(f"Manifest field must be repo-relative: {field}")
    if ".." in path.parts:
        raise ValueError(f"Manifest field must not contain '..': {field}")
    return path


def run_section_patch(
    repo_root: Path,
    target_file: Path,
    section_id: str,
    replacement_file: Path,
    write: bool,
    approved_for_write: bool = False,
    approval_record: str = "",
) -> int:
    if write and (not approved_for_write or not approval_record.strip()):
        raise ValueError("write requires an asserted approval and nonempty approval record")
    command = [
        sys.executable,
        "tools/zpe_section_patch.py",
        "--file",
        str(target_file),
        "--section-id",
        section_id,
        "--replacement-file",
        str(replacement_file),
    ]
    if write:
        command.extend(["--write", "--approved-for-write", "--approval-record", approval_record])

    completed = subprocess.run(command, cwd=repo_root, check=False)
    return completed.returncode


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Apply a governed ZPE section patch request manifest.")
    parser.add_argument("--manifest", required=True, help="Repo-relative patch request manifest JSON path.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--write", action="store_true", help="Apply the patch. Without this flag, only dry-run diff preview is produced.")
    parser.add_argument("--approved-for-write", action="store_true", help="Explicit write opt-in; this flag does not verify owner approval.")
    parser.add_argument("--approval-record", default="", help="Owner task or approval reference; scope and provenance must be checked independently.")
    args = parser.parse_args(list(argv))

    args.approval_record = args.approval_record.strip()
    if args.write and (not args.approved_for_write or not args.approval_record):
        print("ERROR: --write requires --approved-for-write and a nonempty --approval-record", file=sys.stderr)
        return 2

    repo_root = Path(args.repo_root).resolve()
    manifest_path = repo_root / validate_repo_relative(args.manifest, "manifest")

    if not manifest_path.exists():
        print(f"ERROR: manifest does not exist: {manifest_path}", file=sys.stderr)
        return 2

    try:
        manifest = load_manifest(manifest_path)
        target_file = validate_repo_relative(require_string(manifest, "target_file"), "target_file")
        section_id = require_string(manifest, "section_id")
        replacement_file = validate_repo_relative(require_string(manifest, "replacement_file"), "replacement_file")
    except Exception as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 2

    if target_file.suffix != ALLOWED_TARGET_SUFFIX:
        print(f"ERROR: target_file must be a Markdown file: {target_file}", file=sys.stderr)
        return 2

    absolute_target = repo_root / target_file
    absolute_replacement = repo_root / replacement_file

    if not absolute_target.exists():
        print(f"ERROR: target_file does not exist: {target_file}", file=sys.stderr)
        return 2
    if not absolute_replacement.exists():
        print(f"ERROR: replacement_file does not exist: {replacement_file}", file=sys.stderr)
        return 2

    print("ZPE SECTION PATCH REQUEST")
    print("=========================")
    print(f"Manifest: {args.manifest}")
    print(f"Target file: {target_file}")
    print(f"Section ID: {section_id}")
    print(f"Replacement file: {replacement_file}")
    print(f"Mode: {'WRITE' if args.write else 'DRY_RUN'}")
    if args.write:
        print(f"Approval reference (not verified by tool): {args.approval_record}")
    print("")

    return run_section_patch(
        repo_root, target_file, section_id, replacement_file, args.write,
        args.approved_for_write, args.approval_record,
    )


if __name__ == "__main__":
    raise SystemExit(main())
