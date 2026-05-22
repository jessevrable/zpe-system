#!/usr/bin/env python3
"""Clean migrated old app paths from active RELATED_DOCS blocks.

This tool performs a narrow governed cleanup:
- only edits Markdown source documents outside generated/archive folders
- only changes legacy source path references inside RELATED_DOCS blocks
- preserves SUPERSEDES, OLD_PATH, HISTORICAL_OLD_PATH, MIGRATED_FROM_PATH, and other trace blocks
- replaces old paths with current retrieval-first paths when mapped
- drops replacement lines when the replacement would be a self-reference
- deduplicates RELATED_DOCS entries while preserving order

It is source-cleanup tooling, not runtime/app implementation.
"""

from __future__ import annotations

import argparse
import difflib
from pathlib import Path
from typing import Iterable, List, Tuple

SKIP_DIRS = {
    ".git",
    ".github",
    "__pycache__",
    "80-generated-inventory",
    "90-archive",
    "node_modules",
}

OLD_TO_CURRENT_PATH = {
    "system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md": "03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md",
    "system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md": "03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md",
    "app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md": "10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md",
    "app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md": "10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md",
    "app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md": "10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md",
    "app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md": "10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md",
    "app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md": "10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md",
    "app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md": "10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md",
    "app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md": "10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md",
    "app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md": "10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md",
    "app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md": "10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md",
    "app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md": "10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md",
    "app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md": "10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md",
    "app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md": "10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md",
    "app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md": "10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md",
    "app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md": "10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md",
    "app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md": "10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md",
    "app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md": "10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md",
}


def iter_markdown(repo_root: Path) -> Iterable[Path]:
    for path in sorted(repo_root.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def is_block_header(line: str) -> bool:
    stripped = line.strip()
    return stripped.endswith(":") and stripped[:-1].replace("_", "").replace("0", "").isalnum() and stripped.upper() == stripped


def clean_related_docs(lines: List[str], relative_path: str) -> Tuple[List[str], int]:
    output: List[str] = []
    index = 0
    change_count = 0

    while index < len(lines):
        line = lines[index]
        output.append(line)

        if line.strip() != "RELATED_DOCS:":
            index += 1
            continue

        index += 1
        seen = set()
        block_lines: List[str] = []

        while index < len(lines):
            candidate = lines[index]
            stripped = candidate.strip()

            if stripped and not stripped.startswith("- "):
                break

            if not stripped:
                block_lines.append(candidate)
                index += 1
                continue

            value = stripped[2:].strip()
            replacement = OLD_TO_CURRENT_PATH.get(value, value)

            if replacement != value:
                change_count += 1

            if replacement == relative_path:
                change_count += 1
                index += 1
                continue

            normalized_line = f"- {replacement}"
            if normalized_line in seen:
                change_count += 1
                index += 1
                continue

            seen.add(normalized_line)
            block_lines.append(normalized_line)
            index += 1

        output.extend(block_lines)
        continue

    return output, change_count


def clean_file(path: Path, repo_root: Path, dry_run: bool) -> Tuple[bool, int, str]:
    relative = str(path.relative_to(repo_root)).replace("\\", "/")
    original_text = path.read_text(encoding="utf-8-sig")
    original_lines = original_text.splitlines()
    cleaned_lines, change_count = clean_related_docs(original_lines, relative)
    cleaned_text = "\n".join(cleaned_lines) + ("\n" if original_text.endswith("\n") else "")

    if cleaned_text == original_text:
        return False, 0, ""

    diff = "\n".join(difflib.unified_diff(
        original_text.splitlines(),
        cleaned_text.splitlines(),
        fromfile=relative,
        tofile=relative,
        lineterm="",
    ))

    if not dry_run:
        path.write_text(cleaned_text, encoding="utf-8")

    return True, change_count, diff


def main() -> int:
    parser = argparse.ArgumentParser(description="Clean mapped legacy paths from active RELATED_DOCS blocks.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--apply", action="store_true", help="Write changes. Without this flag, only prints a dry-run report.")
    parser.add_argument("--show-diff", action="store_true", help="Print unified diffs for changed files.")
    args = parser.parse_args()

    repo_root = Path(args.repo_root).resolve()
    dry_run = not args.apply

    changed_files = 0
    replacement_count = 0

    for path in iter_markdown(repo_root):
        changed, count, diff = clean_file(path, repo_root, dry_run=dry_run)
        if not changed:
            continue
        changed_files += 1
        replacement_count += count
        relative = str(path.relative_to(repo_root)).replace("\\", "/")
        print(f"{'WOULD CLEAN' if dry_run else 'CLEANED'} {relative}: {count} related-doc edits")
        if args.show_diff and diff:
            print(diff)

    print(f"Changed files: {changed_files}")
    print(f"Related-doc edits: {replacement_count}")
    print("Mode: dry-run" if dry_run else "Mode: apply")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
