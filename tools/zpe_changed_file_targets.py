#!/usr/bin/env python3
"""Select governance targets from changed repository files.

This is non-mutating governance reporting infrastructure. It inspects changed
files and current source metadata to prefer changed ACTIVE source documents as
route-impact, retrieval-neighborhood, mutation-plan, and reporting targets.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Sequence

BASE_DIR = Path("80-generated-inventory")
LATEST = BASE_DIR / "latest_changed_file_targets.json"
FALLBACK_TARGET = "README.md"
ACTIVE_STATUSES = {"ACTIVE", "CURRENT_ACTIVE", "CURRENT_ACTIVE_HELPER", "ASSIGNED_ACTIVE_CURRENT", "ASSIGNED_ACTIVE_INDEX", "ASSIGNED_ACTIVE_HELPER"}
INACTIVE_STATUSES = {"HISTORICAL", "SUPERSEDED", "REJECTED", "FUTURE", "RETIRED"}
SKIP_DIRS = {".git", "node_modules", "__pycache__"}

METADATA_RE = re.compile(r"^(DOC_ID|DOC_TITLE|DOC_TYPE|STATUS):\s*(.+)$", re.MULTILINE)


def run_git(args: Sequence[str], repo_root: Path) -> str:
    try:
        return subprocess.check_output(["git", *args], cwd=repo_root, text=True, stderr=subprocess.DEVNULL).strip()
    except Exception:
        return ""


def git_sha(repo_root: Path) -> str:
    return run_git(["rev-parse", "HEAD"], repo_root) or "UNKNOWN"


def normalize_path(path: str) -> str:
    return path.strip().replace("\\", "/")


def parse_source_metadata(path: Path, repo_root: Path) -> Dict[str, object]:
    try:
        text = path.read_text(encoding="utf-8-sig")
    except Exception:
        return {}
    metadata: Dict[str, object] = {"path": str(path.relative_to(repo_root)).replace("\\", "/")}
    for key, value in METADATA_RE.findall(text):
        metadata[key] = value.strip()
    return metadata if metadata.get("DOC_ID") else {}


def iter_markdown_files(repo_root: Path) -> Iterable[Path]:
    for path in sorted(repo_root.rglob("*.md")):
        relative_parts = path.relative_to(repo_root).parts
        if any(part in SKIP_DIRS for part in relative_parts):
            continue
        yield path


def source_metadata_by_path(repo_root: Path) -> Dict[str, Dict[str, object]]:
    sources: Dict[str, Dict[str, object]] = {}
    for path in iter_markdown_files(repo_root):
        metadata = parse_source_metadata(path, repo_root)
        if not metadata:
            continue
        sources[str(metadata["path"])] = metadata
    return sources


def is_active_source(metadata: Dict[str, object]) -> bool:
    status = str(metadata.get("STATUS") or "").strip().upper()
    if status in INACTIVE_STATUSES:
        return False
    if status in ACTIVE_STATUSES:
        return True
    return status == "ACTIVE"


def changed_files_from_explicit(values: Sequence[str]) -> List[str]:
    files: List[str] = []
    for value in values:
        for part in value.splitlines():
            part = normalize_path(part)
            if part:
                files.append(part)
    return sorted(dict.fromkeys(files))


def changed_files_from_git(repo_root: Path, base_ref: str, head_ref: str) -> List[str]:
    if not base_ref or not head_ref:
        return []
    output = run_git(["diff", "--name-only", f"{base_ref}...{head_ref}"], repo_root)
    return changed_files_from_explicit(output.splitlines())


def changed_files_from_event(repo_root: Path) -> List[str]:
    event_path = os.environ.get("GITHUB_EVENT_PATH")
    if not event_path:
        return []
    try:
        event = json.loads(Path(event_path).read_text(encoding="utf-8"))
    except Exception:
        return []

    base_sha = event.get("pull_request", {}).get("base", {}).get("sha") if isinstance(event.get("pull_request"), dict) else None
    head_sha = event.get("pull_request", {}).get("head", {}).get("sha") if isinstance(event.get("pull_request"), dict) else None
    if isinstance(base_sha, str) and isinstance(head_sha, str):
        files = changed_files_from_git(repo_root, base_sha, head_sha)
        if files:
            return files
    return []


def select_targets(repo_root: Path, changed_files: List[str]) -> Dict[str, object]:
    sources = source_metadata_by_path(repo_root)
    active_source_paths = [path for path in changed_files if path in sources and is_active_source(sources[path])]
    inactive_source_paths = [path for path in changed_files if path in sources and not is_active_source(sources[path])]
    markdown_non_source_paths = [path for path in changed_files if path.endswith(".md") and path not in sources]

    primary_target = active_source_paths[0] if active_source_paths else FALLBACK_TARGET
    target_selection_reason = "CHANGED_ACTIVE_SOURCE_DOCUMENT" if active_source_paths else "NO_CHANGED_ACTIVE_SOURCE_DOCUMENT_FALLBACK"

    return {
        "report_id": "ZPE_CHANGED_FILE_TARGET_SELECTION",
        "authority_limit": "GENERATED_TARGET_SELECTION_NOT_DOCTRINE",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "git_sha": git_sha(repo_root),
        "fallback_target": FALLBACK_TARGET,
        "primary_target": primary_target,
        "target_selection_reason": target_selection_reason,
        "changed_file_count": len(changed_files),
        "changed_files": changed_files,
        "active_source_document_count": len(active_source_paths),
        "active_source_paths": active_source_paths,
        "additional_active_source_paths": active_source_paths[1:],
        "inactive_source_paths": inactive_source_paths,
        "markdown_non_source_paths": markdown_non_source_paths,
    }


def build_report(args: argparse.Namespace) -> Dict[str, object]:
    repo_root = Path(args.repo_root).resolve()
    changed_files = changed_files_from_explicit(args.changed_file or [])

    if not changed_files and args.base_ref and args.head_ref:
        changed_files = changed_files_from_git(repo_root, args.base_ref, args.head_ref)
    if not changed_files:
        changed_files = changed_files_from_event(repo_root)

    return select_targets(repo_root, changed_files)


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Select ZPE governance targets from changed files.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--base-ref", default=os.environ.get("GITHUB_BASE_REF", ""))
    parser.add_argument("--head-ref", default="HEAD")
    parser.add_argument("--changed-file", action="append", default=[], help="Explicit changed file path. May be repeated.")
    parser.add_argument("--output", default=str(LATEST))
    parser.add_argument("--print", action="store_true", dest="print_output")
    parser.add_argument("--print-primary", action="store_true", help="Print only the selected primary target.")
    args = parser.parse_args(list(argv))

    report = build_report(args)
    text = json.dumps(report, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(text)
        return 0

    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(text, encoding="utf-8")

    if args.print_primary:
        print(report["primary_target"])
        return 0

    print(f"Wrote changed-file target selection: {output}")
    print(f"Primary target: {report['primary_target']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
