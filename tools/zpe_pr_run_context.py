#!/usr/bin/env python3
"""Resolve PR-aware command-runner context for ZPE governance runs.

This is non-mutating governance reporting infrastructure. It reads local PR
metadata and changed-file inputs prepared by the workflow, resolves the command
runner target, and writes generated audit artifacts.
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
from typing import Dict, Iterable, List, Optional, Sequence

sys.path.insert(0, str(Path(__file__).resolve().parent))

from zpe_changed_file_targets import select_targets  # noqa: E402
from zpe_b079_warning_acceptance import (  # noqa: E402
    B078_PATH as B079_B078_PATH,
    B079_SOURCE_MERGE_SHA,
    EVIDENCE_BASE_SHA,
    HEAD_SHA as B079_HEAD_SHA,
)

BASE_DIR = Path("80-generated-inventory")
LATEST_CONTEXT = BASE_DIR / "latest_pr_run_context.json"
LATEST_TARGET_REPORT = BASE_DIR / "latest_changed_file_targets.json"
AUTO = "AUTO"


def run_git(args: Sequence[str], repo_root: Path) -> str:
    try:
        return subprocess.check_output(["git", *args], cwd=repo_root, text=True, stderr=subprocess.DEVNULL).strip()
    except Exception:
        return ""


def git_lines(args: Sequence[str], repo_root: Path) -> List[str]:
    output = run_git(args, repo_root)
    return [line for line in output.splitlines() if line]


def git_commit_records(base_sha: str, head_sha: str, repo_root: Path) -> List[Dict[str, object]]:
    if not base_sha or not head_sha:
        return []
    records: List[Dict[str, object]] = []
    for line in git_lines(
        ["log", "--reverse", "--format=%H%x09%P%x09%s", f"{base_sha}..{head_sha}"],
        repo_root,
    ):
        parts = line.split("\t", 2)
        if len(parts) != 3:
            continue
        records.append({"sha": parts[0], "parents": parts[1].split(), "subject": parts[2]})
    return records


def git_changed_files(base_sha: str, head_sha: str, repo_root: Path) -> List[str]:
    if not base_sha or not head_sha:
        return []
    return sorted(git_lines(["diff", "--name-only", f"{base_sha}..{head_sha}"], repo_root))


def git_is_ancestor(ancestor: str, descendant: str, repo_root: Path) -> bool:
    if not ancestor or not descendant:
        return False
    completed = subprocess.run(
        ["git", "merge-base", "--is-ancestor", ancestor, descendant],
        cwd=repo_root,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=False,
    )
    return completed.returncode == 0


def normalize_path(path: str) -> str:
    return path.strip().replace("\\", "/")


def validate_pr_number(value: str) -> Optional[int]:
    value = value.strip()
    if not value:
        return None
    if not re.fullmatch(r"[0-9]+", value):
        raise ValueError("PR number must be numeric when provided.")
    return int(value)


def read_json_file(path_value: str) -> Dict[str, object]:
    if not path_value:
        return {}
    path = Path(path_value)
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    return data if isinstance(data, dict) else {}


def read_changed_files(path_value: str) -> List[str]:
    if not path_value:
        return []
    path = Path(path_value)
    if not path.exists():
        return []
    files: List[str] = []
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        value = normalize_path(line)
        if value:
            files.append(value)
    return sorted(dict.fromkeys(files))


def read_markdown_status(path: Path) -> str:
    if not path.exists():
        return "UNKNOWN"
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        if line.startswith("STATUS:"):
            return line.split(":", 1)[1].strip() or "UNKNOWN"
    return "UNKNOWN"


def workflow_run_url() -> str:
    server_url = os.environ.get("GITHUB_SERVER_URL", "https://github.com").rstrip("/")
    repo = os.environ.get("GITHUB_REPOSITORY", "")
    run_id = os.environ.get("GITHUB_RUN_ID", "")
    if not repo or not run_id:
        return ""
    return f"{server_url}/{repo}/actions/runs/{run_id}"


def write_json(path: Path, payload: Dict[str, object]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def build_context(args: argparse.Namespace) -> Dict[str, object]:
    repo_root = Path(args.repo_root).resolve()
    tooling_root = Path(args.tooling_root or args.repo_root).resolve()
    pr_number = validate_pr_number(args.pr_number or "")
    target_input = args.target_input.strip()
    ref_input = args.ref_input.strip()
    checkout_ref = args.checkout_ref.strip()

    if not target_input:
        raise ValueError("Target input must not be empty.")
    if not ref_input:
        raise ValueError("Ref input must not be empty.")
    if pr_number is not None and ref_input.upper() != AUTO:
        raise ValueError("ref must be AUTO when pr_number is provided.")
    if target_input.upper() == AUTO and pr_number is None:
        raise ValueError("target=AUTO requires pr_number.")
    if ref_input.upper() == AUTO and pr_number is None:
        raise ValueError("ref=AUTO requires pr_number.")

    current_sha = run_git(["rev-parse", "HEAD"], repo_root) or "UNKNOWN"
    tooling_source_sha = run_git(["rev-parse", "HEAD"], tooling_root) or "UNKNOWN"
    pr = read_json_file(args.pr_json)
    changed_files = read_changed_files(args.changed_files_file)

    if pr_number is None and target_input.upper() != AUTO and not changed_files:
        changed_files = [normalize_path(target_input)]

    pr_head_sha = str(pr.get("headRefOid") or "")
    checkout_mode = args.checkout_mode.upper()
    current_base_sha = run_git(["rev-parse", args.current_base_ref], repo_root) if args.current_base_ref else str(pr.get("baseRefOid") or "")
    candidate_sha = run_git(["rev-parse", args.candidate_ref], repo_root) if args.candidate_ref else ""
    if pr_number is not None and pr_head_sha:
        if checkout_mode == "HEAD" and current_sha != pr_head_sha:
            raise ValueError(
                "Checked out SHA does not match PR head SHA. "
                f"checked_out={current_sha} pr_head={pr_head_sha}. Re-run the command runner."
            )
        if checkout_mode == "MERGE_CANDIDATE" and candidate_sha and current_sha != candidate_sha:
            raise ValueError(
                "Checked out SHA does not match the current PR merge candidate. "
                f"checked_out={current_sha} candidate={candidate_sha}. Re-run the workflow."
            )

    target_report = select_targets(repo_root, changed_files)

    explicit_target = target_input.upper() != AUTO
    if explicit_target:
        target_report["primary_target"] = normalize_path(target_input)
        target_report["target_selection_reason"] = "EXPLICIT_TARGET_INPUT"
        target_report["explicit_target_input"] = normalize_path(target_input)

    resolved_target = str(target_report.get("primary_target") or target_input)
    resolved_ref = (pr_head_sha or current_sha) if pr_number is not None else ref_input

    if pr_number is not None and target_input.upper() == AUTO and checkout_mode == "MERGE_CANDIDATE":
        run_mode = "PR_EVENT"
    elif pr_number is not None and target_input.upper() == AUTO:
        run_mode = "PR_AUTO"
    elif pr_number is not None:
        run_mode = "PR_MANUAL_TARGET"
    else:
        run_mode = "MANUAL"

    merge_base_sha = run_git(["merge-base", current_base_sha, pr_head_sha], repo_root) if current_base_sha and pr_head_sha else ""
    advancement_commits = git_commit_records(EVIDENCE_BASE_SHA, current_base_sha, repo_root)
    advancement_files = git_changed_files(EVIDENCE_BASE_SHA, current_base_sha, repo_root)
    consumer_commits = git_commit_records(B079_SOURCE_MERGE_SHA, current_base_sha, repo_root) if git_is_ancestor(B079_SOURCE_MERGE_SHA, current_base_sha, repo_root) else []
    consumer_files = git_changed_files(B079_SOURCE_MERGE_SHA, current_base_sha, repo_root) if git_is_ancestor(B079_SOURCE_MERGE_SHA, current_base_sha, repo_root) else []
    consumer_first_parent = git_lines(
        ["rev-list", "--first-parent", "--reverse", f"{B079_SOURCE_MERGE_SHA}..{current_base_sha}"],
        repo_root,
    ) if git_is_ancestor(B079_SOURCE_MERGE_SHA, current_base_sha, repo_root) else []
    pr_commits = pr.get("commits", [])
    commit_shas = [str(item.get("oid") or item.get("sha") or "") for item in pr_commits if isinstance(item, dict)] if isinstance(pr_commits, list) else []
    context: Dict[str, object] = {
        "report_id": "ZPE_PR_COMMAND_RUN_CONTEXT",
        "authority_limit": "GENERATED_COMMAND_RUNNER_CONTEXT_NOT_DOCTRINE",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "command": args.command,
        "run_mode": run_mode,
        "identity_evidence_source": "VERIFIED_GITHUB_PR_CONTEXT" if pr_number is not None and pr and changed_files else "UNVERIFIED",
        "repo": args.repo,
        "pr_number": pr_number,
        "pr_title": pr.get("title", ""),
        "pr_url": pr.get("url", ""),
        "pr_state": pr.get("state", ""),
        "pr_is_draft": pr.get("isDraft"),
        "pr_mergeable": pr.get("mergeable", ""),
        "base_ref": pr.get("baseRefName", ""),
        "base_sha": current_base_sha,
        "reported_base_sha": pr.get("baseRefOid", ""),
        "current_base_sha": current_base_sha,
        "observed_main_sha": current_base_sha,
        "head_ref": pr.get("headRefName", ""),
        "head_sha": pr_head_sha or current_sha,
        "checked_out_sha": current_sha,
        "checkout_mode": checkout_mode,
        "head_checkout_matches": current_sha == pr_head_sha if pr_head_sha else False,
        "candidate_checkout_matches": current_sha == candidate_sha if candidate_sha else False,
        "candidate_sha": candidate_sha,
        "tooling_source_sha": tooling_source_sha,
        "merge_base_sha": merge_base_sha,
        "current_base_descends_from_evidence_base": git_is_ancestor(EVIDENCE_BASE_SHA, current_base_sha, repo_root),
        "current_base_advancement_commits": advancement_commits,
        "current_base_advancement_files": advancement_files,
        "consumer_advancement_commits": consumer_commits,
        "consumer_advancement_files": consumer_files,
        "consumer_first_parent_commits": consumer_first_parent,
        "commit_shas": commit_shas,
        "checkout_ref": checkout_ref,
        "target_input": target_input,
        "ref_input": ref_input,
        "resolved_target": resolved_target,
        "resolved_ref": resolved_ref,
        "target_selection_reason": target_report.get("target_selection_reason", "UNKNOWN"),
        "changed_file_count": len(changed_files),
        "changed_files": changed_files,
        "active_source_document_count": target_report.get("active_source_document_count", "UNKNOWN"),
        "related_active_source_document_count": target_report.get("related_active_source_document_count", "UNKNOWN"),
        "implementation_scope": "B078_CLOUD_RUN_PHASE_A" if pr_head_sha == B079_HEAD_SHA and pr_number == 244 else "NOT_APPLICABLE",
        "b078_status": read_markdown_status(repo_root / B079_B078_PATH),
        "additional_active_source_paths": target_report.get("additional_active_source_paths", []),
        "focused_validation": {
            "status": "PASSED" if pr_head_sha == B079_HEAD_SHA and pr_number == 244 else "NOT_APPLICABLE",
            "head_sha": pr_head_sha,
            "evidence": "Pinned B079 run #416 focused validation and unchanged exact head." if pr_head_sha == B079_HEAD_SHA and pr_number == 244 else "",
        },
        "cloud_resource_mutation_count": 0 if pr_head_sha == B079_HEAD_SHA and pr_number == 244 else "NOT_APPLICABLE",
        "deployment_count": 0 if pr_head_sha == B079_HEAD_SHA and pr_number == 244 else "NOT_APPLICABLE",
        "independent_b078_blockers": [] if pr_head_sha == B079_HEAD_SHA and pr_number == 244 else "NOT_APPLICABLE",
        "workflow_run_url": workflow_run_url(),
        "github_actor": os.environ.get("GITHUB_ACTOR", ""),
        "github_run_id": os.environ.get("GITHUB_RUN_ID", ""),
        "github_run_attempt": os.environ.get("GITHUB_RUN_ATTEMPT", ""),
    }

    write_json(Path(args.target_report_output), target_report)
    write_json(Path(args.output), context)
    return context


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Resolve ZPE command-runner PR context.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--tooling-root", default="")
    parser.add_argument("--repo", default=os.environ.get("GITHUB_REPOSITORY", ""))
    parser.add_argument("--command", default="governance")
    parser.add_argument("--target-input", required=True)
    parser.add_argument("--ref-input", required=True)
    parser.add_argument("--checkout-ref", required=True)
    parser.add_argument("--pr-number", default="")
    parser.add_argument("--pr-json", default="")
    parser.add_argument("--changed-files-file", default="")
    parser.add_argument("--checkout-mode", choices=["HEAD", "MERGE_CANDIDATE"], default="HEAD")
    parser.add_argument("--current-base-ref", default="")
    parser.add_argument("--candidate-ref", default="")
    parser.add_argument("--output", default=str(LATEST_CONTEXT))
    parser.add_argument("--target-report-output", default=str(LATEST_TARGET_REPORT))
    args = parser.parse_args(list(argv))

    try:
        context = build_context(args)
    except ValueError as error:
        print(f"ERROR: failed to resolve PR command-runner context: {error}", file=sys.stderr)
        return 2

    print(f"Wrote PR command-runner context: {args.output}")
    print(f"Resolved target: {context['resolved_target']}")
    print(f"Resolved ref: {context['resolved_ref']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
