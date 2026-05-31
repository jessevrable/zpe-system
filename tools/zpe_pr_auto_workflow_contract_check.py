#!/usr/bin/env python3
"""Validate the one-input PR_AUTO workflow against the B005 safety contract.

This script is non-mutating static regression coverage. It verifies that
`.github/workflows/run-pr-auto-governance.yml` remains a narrow wrapper around
the approved PR_AUTO command-runner input pattern.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from typing import Iterable, List

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "run-pr-auto-governance.yml"

REQUIRED_STRINGS = [
    "name: Run PR_AUTO Governance",
    "workflow_dispatch:",
    "pr_number:",
    "required: true",
    "type: string",
    "PR_NUMBER: ${{ inputs.pr_number }}",
    "if [[ -z \"$PR_NUMBER\" ]]; then",
    "if [[ \"$PR_NUMBER\" == *$'\\n'* || \"$PR_NUMBER\" == *$'\\r'* ]]; then",
    "if [[ ! \"$PR_NUMBER\" =~ ^[0-9]+$ ]]; then",
    "gh workflow run zpe-command-runner.yml",
    "--ref main",
    "-f command=governance",
    "-f target=AUTO",
    "-f ref=AUTO",
    "-f pr_number=\"$PR_NUMBER\"",
]

FORBIDDEN_INPUT_BLOCKS = [
    "      command:",
    "      target:",
    "      ref:",
    "      shell:",
]

FORBIDDEN_STRINGS = [
    "merge_pull_request",
    "gh pr merge",
    "gh pr review --approve",
    "gh api repos/",
    "contents: write",
    "pull-requests: write",
    "issues: write",
]


def extract_workflow_inputs_block(text: str) -> str:
    match = re.search(r"(?ms)^\s{4}inputs:\n(?P<body>.*?)(?:^\S|\Z)", text)
    if not match:
        return ""
    return match.group("body")


def validate_workflow(text: str, path: Path) -> List[str]:
    errors: List[str] = []

    for required in REQUIRED_STRINGS:
        if required not in text:
            errors.append(f"{path}: missing required workflow contract string: {required}")

    inputs_block = extract_workflow_inputs_block(text)
    if not inputs_block:
        errors.append(f"{path}: missing workflow_dispatch inputs block")
    else:
        for forbidden in FORBIDDEN_INPUT_BLOCKS:
            if forbidden in inputs_block:
                errors.append(f"{path}: forbidden workflow input exposed: {forbidden.strip()}")

    for forbidden in FORBIDDEN_STRINGS:
        if forbidden in text:
            errors.append(f"{path}: forbidden mutating or approval surface found: {forbidden}")

    dispatch_count = text.count("gh workflow run zpe-command-runner.yml")
    if dispatch_count != 1:
        errors.append(
            f"{path}: expected exactly one command-runner dispatch, found {dispatch_count}"
        )

    return errors


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(
        description="Validate the one-input PR_AUTO workflow contract."
    )
    parser.add_argument(
        "--workflow",
        default=str(DEFAULT_WORKFLOW_PATH),
        help="Path to run-pr-auto-governance.yml",
    )
    args = parser.parse_args(list(argv))

    workflow_path = Path(args.workflow)
    if not workflow_path.exists():
        print(f"Missing PR_AUTO workflow file: {workflow_path}", file=sys.stderr)
        return 1

    text = workflow_path.read_text(encoding="utf-8")
    errors = validate_workflow(text, workflow_path)
    if errors:
        print("ZPE PR_AUTO workflow contract check FAILED:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print("ZPE PR_AUTO workflow contract check passed.")
    print(f"- Workflow: {workflow_path}")
    print("- Fixed dispatch: command=governance target=AUTO ref=AUTO pr_number=$PR_NUMBER")
    print("- Exposed workflow input: pr_number only")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
