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
    B079_SOURCE_FILES,
    B079_SOURCE_HEAD_SHA,
    B079_SOURCE_MERGE_SHA,
    B080_SOURCE_FILES,
    B080_SOURCE_HEAD_SHA,
    B080_SOURCE_MERGE_SHA,
    CASE_ID as B079_CASE_ID,
    CONSUMER_BASE_BRANCH,
    CONSUMER_EXPECTED_MERGED_BY,
    CONSUMER_FILES,
    CONSUMER_HEAD_BRANCH,
    CONSUMER_PR_NUMBER,
    CONSUMER_PR_TITLE,
    CONSUMER_WORKFLOW_PATH,
    EVIDENCE_BASE_SHA,
    HISTORICAL_RUN as B079_HISTORICAL_RUN,
    HEAD_SHA as B079_HEAD_SHA,
    ORIGINAL_CONSUMER_HEAD_SHA,
    ORIGINAL_CONSUMER_MERGE_SHA,
    OWNER_ATTESTATION_MARKER,
    REPAIR_FILES,
)
from zpe_b081_warning_acceptance import (  # noqa: E402
    CONSUMER_FILES as B081_CONSUMER_FILES,
    PR_FILES as B081_PR_FILES,
    PR_HEAD_SHA as B081_PR_HEAD_SHA,
    SOURCE_FILES as B081_SOURCE_FILES,
    SOURCE_MERGE_SHA as B081_SOURCE_MERGE_SHA,
    SOURCE_PATH as B081_SOURCE_PATH,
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


def b081_merge_tree_matches(base_sha: str, head_sha: str, candidate_sha: str, repo_root: Path) -> bool:
    if not all((base_sha, head_sha, candidate_sha)):
        return False
    result = subprocess.run(["git", "merge-tree", "--write-tree", base_sha, head_sha],
                            cwd=repo_root, text=True, capture_output=True, check=False)
    tree = result.stdout.splitlines()[0] if result.stdout else ""
    return result.returncode == 0 and tree == run_git(["rev-parse", f"{candidate_sha}^{{tree}}"], repo_root)


def b081_provenance(repo_root: Path, source_root: Path, current_base: str, evidence: Dict[str, object]) -> Dict[str, object]:
    source = evidence.get("source_pr", {})
    source = source if isinstance(source, dict) else {}
    source_merge = object_oid(source.get("mergeCommit"))
    source_files = sorted(str(item.get("path", "")) for item in source.get("files", []) if isinstance(item, dict))
    source_parents = git_lines(["show", "-s", "--format=%P", source_merge], repo_root)
    source_payload = {
        "pr_number": source.get("number"), "title": source.get("title"), "state": source.get("state"),
        "head_sha": source.get("headRefOid"), "merge_sha": source_merge,
        "merged_at": source.get("mergedAt"),
        "merged_by": (source.get("mergedBy") or {}).get("login") if isinstance(source.get("mergedBy"), dict) else "",
        "auto_merge_enabled": source.get("autoMergeRequest") is not None,
        "parents": source_parents[0].split() if source_parents else [],
        "pr_files": source_files,
        "effective_files": git_changed_files(B081_SOURCE_MERGE_SHA + "^1", source_merge, repo_root),
        "active_source": read_markdown_status(source_root / B081_SOURCE_PATH) == "ACTIVE",
    }
    candidates = evidence.get("consumer_candidates", [])
    candidates = candidates if isinstance(candidates, list) else []
    consumer = evidence.get("consumer_pr", {})
    consumer = consumer if isinstance(consumer, dict) else {}
    merge_sha = object_oid(consumer.get("mergeCommit"))
    head_sha = str(consumer.get("headRefOid") or "")
    parents = git_lines(["show", "-s", "--format=%P", merge_sha], repo_root)
    parent_shas = parents[0].split() if parents else []
    pr_files = sorted(str(item.get("path", "")) for item in consumer.get("files", []) if isinstance(item, dict))
    effective_files = git_changed_files(B081_SOURCE_MERGE_SHA, merge_sha, repo_root)
    blobs_equal = bool(merge_sha and head_sha and parent_shas == [B081_SOURCE_MERGE_SHA, head_sha]
                       and effective_files == pr_files == B081_CONSUMER_FILES)
    if blobs_equal:
        blobs_equal = all(run_git(["rev-parse", f"{merge_sha}:{path}"], repo_root) ==
                          run_git(["rev-parse", f"{head_sha}:{path}"], repo_root)
                          for path in B081_CONSUMER_FILES)
    consumer_payload = {
        "repo": evidence.get("repository", ""), "candidate_count": len(candidates),
        "pr_number": consumer.get("number"), "title": consumer.get("title"),
        "base_ref": consumer.get("baseRefName"), "head_ref": consumer.get("headRefName"),
        "head_sha": head_sha, "state": consumer.get("state"),
        "merged_at": consumer.get("mergedAt"),
        "merged_by": (consumer.get("mergedBy") or {}).get("login") if isinstance(consumer.get("mergedBy"), dict) else "",
        "auto_merge_enabled": consumer.get("autoMergeRequest") is not None,
        "merge_sha": merge_sha, "parents": parent_shas,
        "pr_files": pr_files, "effective_files": effective_files,
        "effective_blobs_match": blobs_equal,
        "hosted_workflow_proof": evidence.get("hosted_workflow_proof") is True,
        "manual_merge_timeline_verified": evidence.get("manual_merge_timeline_verified") is True,
        "reviews": evidence.get("consumer_reviews", []),
    }
    advancements = git_lines(["rev-list", "--first-parent", "--reverse",
                              f"{B081_SOURCE_MERGE_SHA}^1..{current_base}"], repo_root) if git_is_ancestor(B081_SOURCE_MERGE_SHA, current_base, repo_root) else []
    return {"source": source_payload, "consumer": consumer_payload, "advancements": advancements}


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
    value = read_json_value(path_value)
    return value if isinstance(value, dict) else {}


def read_json_value(path_value: str) -> object:
    if not path_value:
        return None
    path = Path(path_value)
    if not path.exists():
        return None
    return json.loads(path.read_text(encoding="utf-8-sig"))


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


def parse_timestamp(value: object) -> Optional[datetime]:
    text = str(value or "").strip()
    if not text:
        return None
    try:
        parsed = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def flatten_comment_pages(value: object) -> List[Dict[str, object]]:
    comments: List[Dict[str, object]] = []
    if not isinstance(value, list):
        return comments
    for item in value:
        if isinstance(item, dict):
            comments.append(item)
        elif isinstance(item, list):
            comments.extend(entry for entry in item if isinstance(entry, dict))
    return comments


def parse_owner_attestation(
    comments_value: object,
    current_base_sha: str,
    repair_merge_sha: str,
    repair_merged_at: str,
) -> Dict[str, object]:
    matching = [
        comment
        for comment in flatten_comment_pages(comments_value)
        if OWNER_ATTESTATION_MARKER in str(comment.get("body", ""))
    ]
    if not matching:
        return {
            "status": "MISSING",
            "marker": OWNER_ATTESTATION_MARKER,
            "failures": ["No top-level PR #244 comment contains the exact owner-attestation marker."],
        }
    matching.sort(key=lambda item: (str(item.get("created_at", "")), int(item.get("id") or 0)))
    latest = matching[-1]
    body = str(latest.get("body", "")).strip()
    lines = [line.strip() for line in body.splitlines() if line.strip()]
    expected_keys = [
        "case_id",
        "repository",
        "pr_number",
        "pr_head_sha",
        "consumer_merge_sha",
        "no_cloud_resource_mutation",
        "no_deployment",
        "no_phase_b",
        "no_new_independent_b078_blocker",
    ]
    fields: Dict[str, str] = {}
    failures: List[str] = []
    if not lines or lines[0] != OWNER_ATTESTATION_MARKER or len(lines) != len(expected_keys) + 1:
        failures.append("Latest marked owner attestation is not the exact marker-plus-key-value structure.")
    else:
        for line in lines[1:]:
            if "=" not in line:
                failures.append("Latest marked owner attestation contains a malformed key-value line.")
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip()
            if key in fields:
                failures.append(f"Latest marked owner attestation duplicates {key}.")
            fields[key] = value
        if list(fields) != expected_keys:
            failures.append("Latest marked owner attestation keys are missing, extra, or out of order.")
    user = latest.get("user", {})
    author = str(user.get("login", "")) if isinstance(user, dict) else ""
    created_at = str(latest.get("created_at", ""))
    created_time = parse_timestamp(created_at)
    merge_time = parse_timestamp(repair_merged_at)
    created_after_merge = bool(created_time and merge_time and created_time > merge_time)
    exact_strings = {
        "case_id": B079_CASE_ID,
        "repository": "jessevrable/zpe-system",
        "pr_number": "244",
        "pr_head_sha": B079_HEAD_SHA,
        "consumer_merge_sha": current_base_sha,
        "no_cloud_resource_mutation": "true",
        "no_deployment": "true",
        "no_phase_b": "true",
        "no_new_independent_b078_blocker": "true",
    }
    if author != "jessevrable":
        failures.append("Latest marked owner attestation author is not jessevrable.")
    if not repair_merge_sha or repair_merge_sha != current_base_sha:
        failures.append("Final activation-repair merge provenance is unavailable or does not equal current main.")
    for key, expected in exact_strings.items():
        if fields.get(key) != expected:
            failures.append(f"Latest marked owner attestation mismatch: {key}.")
    if not created_after_merge:
        failures.append("Latest marked owner attestation was not created after the final activation-repair merge.")
    try:
        pr_number = int(fields.get("pr_number", ""))
    except ValueError:
        pr_number = 0
    return {
        "status": "VERIFIED" if not failures else "INVALID",
        "marker": OWNER_ATTESTATION_MARKER,
        "comment_id": latest.get("id", ""),
        "comment_url": latest.get("html_url") or latest.get("url") or "",
        "created_at": created_at,
        "author": author,
        "case_id": fields.get("case_id", ""),
        "repository": fields.get("repository", ""),
        "pr_number": pr_number,
        "pr_head_sha": fields.get("pr_head_sha", ""),
        "consumer_merge_sha": fields.get("consumer_merge_sha", ""),
        "no_cloud_resource_mutation": fields.get("no_cloud_resource_mutation") == "true",
        "no_deployment": fields.get("no_deployment") == "true",
        "no_phase_b": fields.get("no_phase_b") == "true",
        "no_new_independent_b078_blocker": fields.get("no_new_independent_b078_blocker") == "true",
        "created_after_consumer_merge": created_after_merge,
        "created_after_repair_merge": created_after_merge,
        "failures": failures,
    }


def object_oid(value: object) -> str:
    if isinstance(value, dict):
        return str(value.get("oid") or value.get("sha") or "")
    return str(value or "")


def consumer_validation_evidence(runs_value: object, jobs_value: object, final_head_sha: str) -> Dict[str, object]:
    runs = runs_value.get("workflow_runs", []) if isinstance(runs_value, dict) else []
    matches = [
        run
        for run in runs
        if isinstance(run, dict)
        and str(run.get("head_sha", "")) == final_head_sha
        and str(run.get("head_branch", "")) == CONSUMER_HEAD_BRANCH
        and str(run.get("event", "")) == "workflow_dispatch"
        and str(run.get("path", "")) == CONSUMER_WORKFLOW_PATH
    ] if isinstance(runs, list) else []
    matches.sort(key=lambda item: (str(item.get("created_at", "")), int(item.get("id") or 0)))
    run = matches[-1] if matches else {}
    jobs = jobs_value.get("jobs", []) if isinstance(jobs_value, dict) else []
    job = next((item for item in jobs if isinstance(item, dict) and item.get("name") == "Run approved ZPE command"), {}) if isinstance(jobs, list) else {}
    steps = job.get("steps", []) if isinstance(job, dict) else []
    step_results = {
        str(step.get("name", "")): str(step.get("conclusion", ""))
        for step in steps
        if isinstance(step, dict)
    } if isinstance(steps, list) else {}
    payload = {
        "workflow_run_id": int(run.get("id") or 0) if isinstance(run, dict) else 0,
        "workflow_name": str(run.get("name", "")) if isinstance(run, dict) else "",
        "workflow_event": str(run.get("event", "")) if isinstance(run, dict) else "",
        "workflow_path": str(run.get("path", "")) if isinstance(run, dict) else "",
        "workflow_ref": f"{run.get('path', '')}@refs/heads/{run.get('head_branch', '')}" if isinstance(run, dict) and run else "",
        "workflow_head_branch": str(run.get("head_branch", "")) if isinstance(run, dict) else "",
        "workflow_head_sha": str(run.get("head_sha", "")) if isinstance(run, dict) else "",
        "workflow_status": str(run.get("status", "")) if isinstance(run, dict) else "",
        "workflow_conclusion": str(run.get("conclusion", "")) if isinstance(run, dict) else "",
        "workflow_url": str(run.get("html_url", "")) if isinstance(run, dict) else "",
        "job_id": int(job.get("id") or 0) if isinstance(job, dict) else 0,
        "job_conclusion": str(job.get("conclusion", "")) if isinstance(job, dict) else "",
        "checkout_step_result": step_results.get("Checkout selected repository state", ""),
        "fetch_step_result": step_results.get("Fetch authenticated PR and consumer evidence", ""),
        "worktree_step_result": step_results.get("Prepare current-main tooling and current merge candidate", ""),
        "context_step_result": step_results.get("Resolve command run context", ""),
        "pipeline_step_result": step_results.get("Run governance pipeline", ""),
        "evidence_collection_step_result": step_results.get("Collect current-main merge-candidate evidence", ""),
        "summary_step_result": step_results.get("Generate governance summary", ""),
        "summary_post_step_result": step_results.get("Post governance summary to PR", ""),
        "artifact_upload_step_result": step_results.get("Upload governance artifacts", ""),
    }
    required = {
        "workflow_name": "ZPE Command Runner",
        "workflow_event": "workflow_dispatch",
        "workflow_path": CONSUMER_WORKFLOW_PATH,
        "workflow_head_branch": CONSUMER_HEAD_BRANCH,
        "workflow_head_sha": final_head_sha,
        "workflow_status": "completed",
        "checkout_step_result": "success",
        "fetch_step_result": "success",
        "worktree_step_result": "success",
        "context_step_result": "success",
        "evidence_collection_step_result": "success",
        "summary_step_result": "success",
        "summary_post_step_result": "success",
        "artifact_upload_step_result": "success",
    }
    failures = [f"Consumer validation evidence mismatch: {key}." for key, expected in required.items() if payload.get(key) != expected]
    if payload["workflow_run_id"] <= 0 or payload["job_id"] <= 0:
        failures.append("Consumer validation workflow run or job ID is missing.")
    if payload["pipeline_step_result"] not in {"success", "failure"}:
        failures.append("Consumer validation pipeline step did not execute.")
    payload["status"] = "VERIFIED" if not failures else "INVALID"
    payload["failures"] = failures
    return payload


def build_lineage_step(
    repo: str,
    current_base_sha: str,
    pr: Dict[str, object],
    repo_root: Path,
    *,
    label: str,
    expected_pr_number: int | None,
    expected_title: str | None,
    expected_head_ref: str | None,
    expected_head_sha: str | None,
    expected_merge_sha: str,
    expected_base_sha: str,
    expected_files: Sequence[str],
    expected_commit_shas: Sequence[str] | None = None,
    final_step: bool = False,
) -> Dict[str, object]:
    if not pr:
        return {"status": "MISSING", "label": label, "failures": [f"GitHub metadata is missing for {label}."]}
    final_head_sha = str(pr.get("headRefOid") or "")
    merge_commit_sha = object_oid(pr.get("mergeCommit"))
    merged_by_value = pr.get("mergedBy", {})
    merged_by = str(merged_by_value.get("login", "")) if isinstance(merged_by_value, dict) else ""
    files_value = pr.get("files", [])
    changed_files = sorted(
        str(item.get("path") or item.get("filename") or "").replace("\\", "/")
        for item in files_value
        if isinstance(item, dict) and (item.get("path") or item.get("filename"))
    ) if isinstance(files_value, list) else []
    commits_value = pr.get("commits", [])
    commit_shas = [object_oid(item) for item in commits_value if object_oid(item)] if isinstance(commits_value, list) else []
    merge_parents_value = git_lines(["show", "-s", "--format=%P", merge_commit_sha], repo_root)
    merge_parent_shas = merge_parents_value[0].split() if merge_parents_value else []
    effective_changed_files = git_changed_files(expected_base_sha, merge_commit_sha, repo_root)
    reviewed_head_represented = len(merge_parent_shas) == 2 and merge_parent_shas[1] == final_head_sha
    payload: Dict[str, object] = {
        "label": label,
        "repo": repo,
        "pr_number": pr.get("number"),
        "pr_title": pr.get("title", ""),
        "pr_state": pr.get("state", ""),
        "pr_is_draft": pr.get("isDraft"),
        "base_ref": pr.get("baseRefName", ""),
        "head_ref": pr.get("headRefName", ""),
        "final_head_sha": final_head_sha,
        "merge_commit_sha": merge_commit_sha,
        "merged_at": pr.get("mergedAt", ""),
        "merged_by": merged_by,
        "changed_files": changed_files,
        "commit_shas": commit_shas,
        "merge_parent_shas": merge_parent_shas,
        "expected_parent_shas": [expected_base_sha, final_head_sha],
        "effective_changed_files": effective_changed_files,
        "current_main_contains_merge": git_is_ancestor(merge_commit_sha, current_base_sha, repo_root),
        "current_main_equals_merge_commit": current_base_sha == merge_commit_sha and bool(merge_commit_sha),
        "no_later_main_advancement": current_base_sha == merge_commit_sha and bool(merge_commit_sha),
        "final_head_is_last_pr_commit": bool(commit_shas) and commit_shas[-1] == final_head_sha,
        "reviewed_head_represented": reviewed_head_represented,
        "effective_diff_matches_pr": effective_changed_files == changed_files == sorted(expected_files),
    }
    required: Dict[str, object] = {
        "repo": "jessevrable/zpe-system",
        "pr_state": "MERGED",
        "base_ref": "main",
        "merged_by": "jessevrable",
        "merge_commit_sha": expected_merge_sha,
        "merge_parent_shas": [expected_base_sha, final_head_sha],
        "current_main_contains_merge": True,
        "final_head_is_last_pr_commit": True,
        "reviewed_head_represented": True,
        "effective_diff_matches_pr": True,
    }
    if expected_pr_number is not None:
        required["pr_number"] = expected_pr_number
    if expected_title is not None:
        required["pr_title"] = expected_title
    if expected_head_ref is not None:
        required["head_ref"] = expected_head_ref
    if expected_head_sha is not None:
        required["final_head_sha"] = expected_head_sha
    if final_step:
        required["current_main_equals_merge_commit"] = True
        required["no_later_main_advancement"] = True
    failures = [f"{label} provenance mismatch: {key}." for key, expected in required.items() if payload.get(key) != expected]
    if not payload["merged_at"] or len(final_head_sha) != 40 or len(merge_commit_sha) != 40:
        failures.append(f"{label} merge timestamp, final head, or merge commit is missing.")
    if changed_files != sorted(expected_files) or effective_changed_files != sorted(expected_files):
        failures.append(f"{label} GitHub or effective changed-file set is not exact.")
    if expected_commit_shas is not None and commit_shas != list(expected_commit_shas):
        failures.append(f"{label} GitHub commit set is not exact.")
    if final_step and (int(pr.get("number") or 0) <= 0 or not str(pr.get("title", "")) or not str(pr.get("headRefName", ""))):
        failures.append("Final activation-repair PR identity is incomplete.")
    payload["status"] = "VERIFIED" if not failures else "INVALID"
    payload["failures"] = failures
    return payload


def build_activation_repair_provenance(
    repo: str,
    current_base_sha: str,
    lineage_prs: Dict[str, object],
    runs_value: object,
    jobs_value: object,
    repo_root: Path,
) -> Dict[str, object]:
    if not lineage_prs:
        return {"status": "MISSING", "failures": ["GitHub metadata for the B080 activation-repair lineage is missing."]}
    final_repair_value = lineage_prs.get("final_repair", {})
    final_repair = final_repair_value if isinstance(final_repair_value, dict) else {}
    steps = {
        "b079_source": build_lineage_step(
            repo,
            current_base_sha,
            lineage_prs.get("b079_source", {}) if isinstance(lineage_prs.get("b079_source", {}), dict) else {},
            repo_root,
            label="B079 source PR #245",
            expected_pr_number=245,
            expected_title="[codex] Add B079 exact PR #244 warning-evidence route",
            expected_head_ref="codex/b079-pr244-warning-evidence-route",
            expected_head_sha=B079_SOURCE_HEAD_SHA,
            expected_merge_sha=B079_SOURCE_MERGE_SHA,
            expected_base_sha=EVIDENCE_BASE_SHA,
            expected_files=B079_SOURCE_FILES,
            expected_commit_shas=["b5042c1c6530885e395fc9193de09121a14fbc81", B079_SOURCE_HEAD_SHA],
        ),
        "original_consumer": build_lineage_step(
            repo,
            current_base_sha,
            lineage_prs.get("original_consumer", {}) if isinstance(lineage_prs.get("original_consumer", {}), dict) else {},
            repo_root,
            label="Original B079 consumer PR #246",
            expected_pr_number=CONSUMER_PR_NUMBER,
            expected_title=CONSUMER_PR_TITLE,
            expected_head_ref=CONSUMER_HEAD_BRANCH,
            expected_head_sha=ORIGINAL_CONSUMER_HEAD_SHA,
            expected_merge_sha=ORIGINAL_CONSUMER_MERGE_SHA,
            expected_base_sha=B079_SOURCE_MERGE_SHA,
            expected_files=CONSUMER_FILES,
            expected_commit_shas=["664f6eeaea8576a50e79701131ed452388b14681", ORIGINAL_CONSUMER_HEAD_SHA],
        ),
        "b080_source": build_lineage_step(
            repo,
            current_base_sha,
            lineage_prs.get("b080_source", {}) if isinstance(lineage_prs.get("b080_source", {}), dict) else {},
            repo_root,
            label="B080 source PR #247",
            expected_pr_number=247,
            expected_title="[codex] Add B080 activation-repair authorization",
            expected_head_ref="codex/b080-b079-activation-repair-authorization",
            expected_head_sha=B080_SOURCE_HEAD_SHA,
            expected_merge_sha=B080_SOURCE_MERGE_SHA,
            expected_base_sha=ORIGINAL_CONSUMER_MERGE_SHA,
            expected_files=B080_SOURCE_FILES,
            expected_commit_shas=[B080_SOURCE_HEAD_SHA],
        ),
        "final_repair": build_lineage_step(
            repo,
            current_base_sha,
            final_repair,
            repo_root,
            label="Final B080 activation-repair consumer",
            expected_pr_number=None,
            expected_title=None,
            expected_head_ref=None,
            expected_head_sha=None,
            expected_merge_sha=current_base_sha,
            expected_base_sha=B080_SOURCE_MERGE_SHA,
            expected_files=REPAIR_FILES,
            final_step=True,
        ),
    }
    original = steps["original_consumer"]
    original_validation = consumer_validation_evidence(runs_value, jobs_value, str(original.get("final_head_sha", "")))
    original["validation_evidence"] = original_validation
    candidates_value = lineage_prs.get("repair_candidates", [])
    candidates = candidates_value if isinstance(candidates_value, list) else []
    matching_candidates = [
        item
        for item in candidates
        if isinstance(item, dict)
        and str(item.get("state", "")) == "closed"
        and isinstance(item.get("base"), dict)
        and str(item.get("base", {}).get("ref", "")) == "main"
        and str(item.get("merge_commit_sha", "")) == current_base_sha
    ]
    failures: List[str] = []
    for step in steps.values():
        if step.get("status") != "VERIFIED":
            failures.extend(str(value) for value in step.get("failures", []) if str(value))
    if original_validation.get("status") != "VERIFIED":
        failures.append("Original PR #246 real branch PR_AUTO validation evidence is missing or invalid.")
    if len(matching_candidates) != 1:
        failures.append("Current main does not map to exactly one merged final activation-repair PR.")
    elif int(matching_candidates[0].get("number") or 0) != int(final_repair.get("number") or 0):
        failures.append("Final activation-repair PR metadata does not match the current-main associated PR.")
    repair = steps["final_repair"]
    payload: Dict[str, object] = {
        "status": "VERIFIED" if not failures else "INVALID",
        "repo": repo,
        "steps": steps,
        "repair_candidate_count": len(matching_candidates),
        "pr_number": repair.get("pr_number"),
        "pr_title": repair.get("pr_title", ""),
        "pr_state": repair.get("pr_state", ""),
        "base_ref": repair.get("base_ref", ""),
        "head_ref": repair.get("head_ref", ""),
        "final_head_sha": repair.get("final_head_sha", ""),
        "merge_commit_sha": repair.get("merge_commit_sha", ""),
        "merged_at": repair.get("merged_at", ""),
        "merged_by": repair.get("merged_by", ""),
        "changed_files": repair.get("changed_files", []),
        "effective_changed_files": repair.get("effective_changed_files", []),
        "current_main_equals_merge_commit": repair.get("current_main_equals_merge_commit"),
        "no_later_main_advancement": repair.get("no_later_main_advancement"),
        "final_head_is_last_pr_commit": repair.get("final_head_is_last_pr_commit"),
        "reviewed_head_represented": repair.get("reviewed_head_represented"),
        "effective_diff_matches_pr": repair.get("effective_diff_matches_pr"),
        "validation_evidence": original_validation,
        "failures": failures,
    }
    return payload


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
    b081_evidence = read_json_file(args.b081_evidence_json)
    lineage_prs = read_json_file(args.lineage_prs_json)
    owner_comments = read_json_value(args.owner_comments_json)
    consumer_workflow_runs = read_json_value(args.consumer_workflow_runs_json)
    consumer_workflow_jobs = read_json_value(args.consumer_workflow_jobs_json)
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
    current_base_first_parent = git_lines(
        ["rev-list", "--first-parent", "--reverse", f"{EVIDENCE_BASE_SHA}..{current_base_sha}"],
        repo_root,
    ) if git_is_ancestor(EVIDENCE_BASE_SHA, current_base_sha, repo_root) else []
    pr_commits = pr.get("commits", [])
    commit_shas = [str(item.get("oid") or item.get("sha") or "") for item in pr_commits if isinstance(item, dict)] if isinstance(pr_commits, list) else []
    commit_subjects = [str(item.get("messageHeadline") or "") for item in pr_commits if isinstance(item, dict)] if isinstance(pr_commits, list) else []
    b081_case = pr_number == 249
    triple_dot_files = sorted(git_lines(["diff", "--name-only", f"{current_base_sha}...{pr_head_sha}"], repo_root)) if current_base_sha and pr_head_sha else []
    candidate_parents = git_lines(["show", "-s", "--format=%P", candidate_sha], repo_root) if candidate_sha else []
    candidate_parent_shas = candidate_parents[0].split() if candidate_parents else []
    candidate_effective_files = git_changed_files(current_base_sha, candidate_sha, repo_root)
    b081_lineage = b081_provenance(repo_root, tooling_root, current_base_sha, b081_evidence) if b081_case else {}
    is_b079_case = pr_number == 244 and pr_head_sha == B079_HEAD_SHA
    consumer_provenance = (
        build_activation_repair_provenance(
            args.repo,
            current_base_sha,
            lineage_prs,
            consumer_workflow_runs,
            consumer_workflow_jobs,
            repo_root,
        )
        if is_b079_case
        else {"status": "NOT_APPLICABLE"}
    )
    owner_attestation = (
        parse_owner_attestation(
            owner_comments,
            current_base_sha,
            str(consumer_provenance.get("merge_commit_sha", "")),
            str(consumer_provenance.get("merged_at", "")),
        )
        if is_b079_case
        else {"status": "NOT_APPLICABLE", "marker": OWNER_ATTESTATION_MARKER}
    )
    live_owner_evidence_verified = (
        consumer_provenance.get("status") == "VERIFIED"
        and owner_attestation.get("status") == "VERIFIED"
    )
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
        "pr_merged": bool(pr.get("mergedAt")) or pr.get("state") == "MERGED",
        "pr_auto_merge_enabled": pr.get("autoMergeRequest") is not None,
        "pr_mergeable": pr.get("mergeable", ""),
        "base_ref": pr.get("baseRefName", ""),
        "base_sha": current_base_sha,
        "reported_base_sha": pr.get("baseRefOid", ""),
        "current_base_sha": current_base_sha,
        "observed_main_sha": b081_evidence.get("observed_main_sha", "") if b081_case else current_base_sha,
        "head_ref": pr.get("headRefName", ""),
        "head_sha": pr_head_sha or current_sha,
        "checked_out_sha": current_sha,
        "checkout_mode": checkout_mode,
        "head_checkout_matches": current_sha == pr_head_sha if pr_head_sha else False,
        "candidate_checkout_matches": current_sha == candidate_sha if candidate_sha else False,
        "candidate_sha": candidate_sha,
        "candidate_parent_shas": candidate_parent_shas,
        "candidate_effective_files": candidate_effective_files,
        "candidate_tree_verified": b081_merge_tree_matches(current_base_sha, pr_head_sha, candidate_sha, repo_root) if b081_case else False,
        "authenticated_fetch": bool(args.authenticated_fetch),
        "tooling_source_sha": tooling_source_sha,
        "merge_base_sha": merge_base_sha,
        "current_base_descends_from_evidence_base": git_is_ancestor(EVIDENCE_BASE_SHA, current_base_sha, repo_root),
        "current_base_advancement_commits": advancement_commits,
        "current_base_advancement_files": advancement_files,
        "consumer_advancement_commits": consumer_commits,
        "consumer_advancement_files": consumer_files,
        "consumer_first_parent_commits": consumer_first_parent,
        "current_base_first_parent_commits": current_base_first_parent,
        "commit_shas": commit_shas,
        "commit_subjects": commit_subjects,
        "triple_dot_changed_files": triple_dot_files,
        "github_changed_files": changed_files,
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
        "b081_status": read_markdown_status(tooling_root / B081_SOURCE_PATH),
        "b081_pr_source_only": b081_case and commit_shas == [B081_PR_HEAD_SHA] and triple_dot_files == B081_PR_FILES,
        "b081_historical_evidence": b081_evidence.get("historical", {}) if b081_case else {},
        "b081_source_provenance": b081_lineage.get("source", {}),
        "b081_consumer_provenance": b081_lineage.get("consumer", {}),
        "b081_first_parent_advancements": b081_lineage.get("advancements", []),
        "additional_active_source_paths": target_report.get("additional_active_source_paths", []),
        "focused_validation": {
            "status": "PASSED" if is_b079_case else "NOT_APPLICABLE",
            "evidence_classification": "IMMUTABLE_HISTORICAL_PROVENANCE" if is_b079_case else "NOT_APPLICABLE",
            "head_sha": pr_head_sha,
            "run_number": B079_HISTORICAL_RUN["run_number"] if is_b079_case else "NOT_APPLICABLE",
            "workflow_run_id": B079_HISTORICAL_RUN["workflow_run_id"] if is_b079_case else "NOT_APPLICABLE",
            "job_id": B079_HISTORICAL_RUN["job_id"] if is_b079_case else "NOT_APPLICABLE",
            "evidence": "Immutable B079 run #416 focused-validation provenance; not a current live fact." if is_b079_case else "",
        },
        "consumer_provenance": consumer_provenance,
        "owner_attestation": owner_attestation,
        "cloud_resource_mutation_count": 0 if live_owner_evidence_verified else ("UNKNOWN" if is_b079_case else "NOT_APPLICABLE"),
        "deployment_count": 0 if live_owner_evidence_verified else ("UNKNOWN" if is_b079_case else "NOT_APPLICABLE"),
        "phase_b_started": False if live_owner_evidence_verified else ("UNKNOWN" if is_b079_case else "NOT_APPLICABLE"),
        "independent_b078_blockers": [] if live_owner_evidence_verified else ("UNKNOWN" if is_b079_case else "NOT_APPLICABLE"),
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
    parser.add_argument("--b081-evidence-json", default="")
    parser.add_argument("--authenticated-fetch", action="store_true")
    parser.add_argument("--lineage-prs-json", default="")
    parser.add_argument("--owner-comments-json", default="")
    parser.add_argument("--consumer-workflow-runs-json", default="")
    parser.add_argument("--consumer-workflow-jobs-json", default="")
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
