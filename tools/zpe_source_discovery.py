"""Shared Markdown discovery and unambiguous DOC_ID lookup for review tooling.

Discovery is not authority. Preserve archived sources as evidence; use metadata
to resolve duplicate IDs, and refuse to guess between equally eligible records.
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import Dict, Iterable, List

# These are tooling/fixture trees, not source locations. Prune before descent so
# installed dependencies and generated build output cannot dominate a repo scan.
SKIP_DIRS = {
    ".git", ".github", ".next", ".pnpm-store", ".pytest_cache", ".venv",
    "node_modules", "__pycache__", "tests", "fixtures", "80-generated-inventory",
}
ACTIVE_STATUSES = {
    "ACTIVE", "CURRENT_ACTIVE", "CURRENT_ACTIVE_HELPER", "ASSIGNED_ACTIVE_CURRENT",
    "ASSIGNED_ACTIVE_INDEX", "ASSIGNED_ACTIVE_HELPER",
}


def iter_markdown_files(repo_root: Path, *, include_archive: bool = True) -> Iterable[Path]:
    """Yield stable repo-relative paths without entering fixtures or links."""
    skipped = SKIP_DIRS | (set() if include_archive else {"90-archive"})
    paths: List[Path] = []
    for current_root, directories, filenames in os.walk(repo_root, topdown=True, followlinks=False):
        directories[:] = sorted(
            name for name in directories
            if name not in skipped and not (Path(current_root) / name).is_symlink()
        )
        paths.extend(
            Path(current_root) / name for name in filenames
            if name.endswith(".md") and not (Path(current_root) / name).is_symlink()
        )
    yield from sorted(paths, key=lambda path: path.relative_to(repo_root).as_posix())


def is_active_source(entry: Dict[str, object]) -> bool:
    return str(entry.get("STATUS") or "").strip().upper() in ACTIVE_STATUSES


def index_by_doc_id(entries: Iterable[Dict[str, object]]) -> Dict[str, Dict[str, object]]:
    """Prefer a unique ACTIVE record, never filesystem order or version recency.

    A single non-active record remains available for historical/draft context.
    Multiple active records, or multiple records with no active candidate, stop
    index-based packets for review instead of silent last-entry-wins routing.
    Direct path inspection through find_source remains possible independently.
    """
    grouped: Dict[str, List[Dict[str, object]]] = {}
    for entry in entries:
        doc_id = str(entry.get("DOC_ID") or "")
        if doc_id:
            grouped.setdefault(doc_id, []).append(entry)
    index: Dict[str, Dict[str, object]] = {}
    for doc_id, candidates in grouped.items():
        preferred = [entry for entry in candidates if is_active_source(entry)] or candidates
        if len(preferred) != 1:
            paths = sorted(str(entry.get("path") or "UNKNOWN") for entry in preferred)
            raise RuntimeError(f"ambiguous DOC_ID {doc_id}; source index requires review: {', '.join(paths)}")
        index[doc_id] = preferred[0]
    return index


def find_source(entries: Iterable[Dict[str, object]], target: str) -> Dict[str, object]:
    entries = list(entries)
    normalized = target.replace("\\", "/")
    paths = [entry for entry in entries if entry.get("path") == normalized]
    if len(paths) == 1:
        return paths[0]
    matches = [entry for entry in entries if entry.get("DOC_ID") == target]
    if not matches:
        raise RuntimeError(f"target not found in inventory: {target}")
    return index_by_doc_id(matches)[target]
