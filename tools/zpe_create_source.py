#!/usr/bin/env python3
"""Create a new ZPE Markdown source file from an ordered manifest."""

from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
from pathlib import Path
from typing import Any, Dict, Iterable, List

REQUIRED_METADATA = ["DOC_ID", "DOC_TITLE", "DOC_TYPE", "STATUS"]
SECTION_RE = re.compile(r"^SECTION_ID:\s*(\S+)\s*$", re.MULTILINE)


class ZpeCreateError(RuntimeError):
    pass


def load_manifest(path: Path) -> Dict[str, Any]:
    text = path.read_text(encoding="utf-8-sig")
    try:
        import yaml  # type: ignore
        data = yaml.safe_load(text)
    except ModuleNotFoundError:
        data = json.loads(text)
    if not isinstance(data, dict):
        raise ZpeCreateError("Manifest must be a mapping/object.")
    return data


def require_str(data: Dict[str, Any], key: str) -> str:
    value = data.get(key)
    if not isinstance(value, str) or not value.strip():
        raise ZpeCreateError(f"Missing required string: {key}")
    return value


def normalize(text: str) -> str:
    return text if text.endswith("\n") else text + "\n"


def assemble(data: Dict[str, Any]) -> str:
    if isinstance(data.get("document"), str):
        return normalize(data["document"])
    chunks = data.get("chunks")
    if not isinstance(chunks, list) or not chunks:
        raise ZpeCreateError("Manifest requires document or non-empty chunks.")
    parts: List[str] = []
    for i, chunk in enumerate(chunks, 1):
        if not isinstance(chunk, dict) or not isinstance(chunk.get("content"), str):
            raise ZpeCreateError(f"Chunk {i} requires content string.")
        parts.append(normalize(chunk["content"]))
    return normalize("".join(parts))


def validate(text: str) -> List[str]:
    errors: List[str] = []
    for key in REQUIRED_METADATA:
        matches = re.findall(rf"^{re.escape(key)}:\s*.+$", text, re.MULTILINE)
        if not matches:
            errors.append(f"missing metadata: {key}")
        if len(matches) > 1:
            errors.append(f"duplicate metadata: {key}")
    section_ids = SECTION_RE.findall(text)
    if not section_ids:
        errors.append("missing SECTION_ID")
    for section_id in sorted({x for x in section_ids if section_ids.count(x) > 1}):
        errors.append(f"duplicate SECTION_ID: {section_id}")
    return errors


def resolve_path(repo_root: Path, target_file: str) -> Path:
    root = repo_root.resolve()
    target = (repo_root / target_file).resolve()
    if root not in target.parents:
        raise ZpeCreateError("target_file resolves outside repo root.")
    return target


def run(manifest_path: Path, repo_root: Path, write: bool, overwrite: bool) -> int:
    data = load_manifest(manifest_path)
    target_file = require_str(data, "target_file")
    target_path = resolve_path(repo_root, target_file)
    if target_path.exists() and not overwrite:
        raise ZpeCreateError(f"Target already exists: {target_file}")
    new_text = assemble(data)
    errors = validate(new_text)
    if errors:
        raise ZpeCreateError("Validation failed:\n" + "\n".join(f"- {e}" for e in errors))
    old_lines: List[str] = []
    fromfile = "new file"
    if target_path.exists():
        old_lines = target_path.read_text(encoding="utf-8-sig").splitlines(True)
        fromfile = f"a/{target_file}"
    diff = "".join(difflib.unified_diff(old_lines, new_text.splitlines(True), fromfile=fromfile, tofile=f"b/{target_file}"))
    print(diff or "No changes produced.")
    if write:
        target_path.parent.mkdir(parents=True, exist_ok=True)
        target_path.write_text(new_text, encoding="utf-8")
        read_back_errors = validate(target_path.read_text(encoding="utf-8-sig"))
        if read_back_errors:
            raise ZpeCreateError("Read-back validation failed:\n" + "\n".join(f"- {e}" for e in read_back_errors))
        print(f"Wrote and validated: {target_file}")
    else:
        print("Dry run only. Re-run with --write to create the file.")
    return 0


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("manifest")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args(list(argv))
    try:
        return run(Path(args.manifest), Path(args.repo_root), args.write, args.overwrite)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
