#!/usr/bin/env python3
"""ZPE Source Ops command router.

This helper tells operators which ZPE tooling commands to run for common source-maintenance workflows.
It does not mutate source files.
"""

from __future__ import annotations

import argparse
import sys
from typing import Dict, Iterable, List

WORKFLOWS: Dict[str, List[str]] = {
    "new-doc": [
        "Create a source manifest in patches/ using ordered chunks.",
        "python tools/zpe_create_source.py patches/<manifest>.yaml --dry-run",
        "Review the new-file diff.",
        "python tools/zpe_create_source.py patches/<manifest>.yaml --write",
        "python tools/zpe_validate_source.py <new-doc-path>",
        "python tools/zpe_inventory.py",
        "python tools/zpe_overlap_check.py",
        "python tools/zpe_route_impact.py <NEW_DOC_ID>",
        "python tools/zpe_doc_graph.py",
        "python tools/zpe_vocab_check.py",
        "Review generated reports before commit.",
    ],
    "patch-existing-doc": [
        "Create a patch file in patches/ targeting exact SECTION_ID and exact anchor.",
        "python tools/zpe_patch.py patches/<patch>.yaml --dry-run",
        "Review the unified diff.",
        "python tools/zpe_patch.py patches/<patch>.yaml --write",
        "python tools/zpe_validate_source.py <target-doc-path>",
        "python tools/zpe_inventory.py",
        "python tools/zpe_overlap_check.py",
        "python tools/zpe_route_impact.py <TARGET_DOC_ID>",
        "Review generated reports before commit.",
    ],
    "after-source-change": [
        "python tools/zpe_inventory.py",
        "python tools/zpe_overlap_check.py",
        "python tools/zpe_doc_graph.py",
        "python tools/zpe_vocab_check.py",
        "Run route impact for each changed source DOC_ID.",
        "Review 80-generated-inventory outputs.",
    ],
    "before-commit": [
        "git status",
        "git diff --check",
        "python tools/zpe_inventory.py",
        "python tools/zpe_overlap_check.py",
        "python tools/zpe_doc_graph.py",
        "python tools/zpe_vocab_check.py",
        "git diff",
        "Commit only after reviewing source and generated report changes.",
    ],
    "audit-repo": [
        "python tools/zpe_inventory.py",
        "python tools/zpe_overlap_check.py",
        "python tools/zpe_doc_graph.py",
        "python tools/zpe_vocab_check.py",
        "Review generated inventory, overlap report, graph, and vocab report.",
    ],
    "phone-workflow": [
        "Use GitHub Actions rather than Cloud Shell for routine checks.",
        "Open GitHub app or browser > repo > Actions.",
        "Run 'ZPE Source Ops' workflow.",
        "Choose operation: full-audit, validate, inventory, overlap, route-impact, graph, vocab, patch-dry-run.",
        "Download/review artifacts when available.",
        "Use Working Copy for visual diff review when editing from phone.",
    ],
    "new-domain-doc": [
        "Read applicable domain source index first.",
        "Confirm DOC_ID family and next number in the domain index.",
        "Create manifest in patches/ using ordered chunks.",
        "python tools/zpe_create_source.py patches/<manifest>.yaml --dry-run",
        "Apply only after reviewing new-file diff.",
        "Update repository index and domain index when routing changes.",
        "Run workflow: after-source-change.",
    ],
}


def print_workflow(name: str) -> int:
    steps = WORKFLOWS.get(name)
    if steps is None:
        print(f"Unknown workflow: {name}", file=sys.stderr)
        print("Available workflows:")
        for workflow_name in sorted(WORKFLOWS):
            print(f"- {workflow_name}")
        return 2
    print(f"ZPE Source Ops workflow: {name}")
    print("")
    for index, step in enumerate(steps, start=1):
        print(f"{index}. {step}")
    return 0


def list_workflows() -> int:
    print("Available ZPE Source Ops workflows:")
    for workflow_name in sorted(WORKFLOWS):
        print(f"- {workflow_name}")
    return 0


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Show recommended ZPE Source Ops commands.")
    subparsers = parser.add_subparsers(dest="command")

    subparsers.add_parser("list", help="List available workflows.")
    workflow_parser = subparsers.add_parser("workflow", help="Show workflow commands.")
    workflow_parser.add_argument("name", help="Workflow name.")

    args = parser.parse_args(list(argv))

    if args.command == "list" or args.command is None:
        return list_workflows()
    if args.command == "workflow":
        return print_workflow(args.name)
    parser.print_help()
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
