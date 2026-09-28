#!/usr/bin/env python3
"""Fail-closed, source-only B081 warning evidence for the unchanged PR #249."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterable, Mapping

BASE_DIR = Path("80-generated-inventory")
CONTEXT_PATH = BASE_DIR / "latest_pr_run_context.json"
TARGET_PATH = BASE_DIR / "latest_changed_file_targets.json"
COMPARISON_PATH = BASE_DIR / "latest_b081_base_candidate_comparison.json"
VALIDATION_PATH = BASE_DIR / "latest_b081_validation.json"
SOURCE_PATH = "20-build-readiness/ZPE-BUILD-081_B078_BUILD_IDENTITY_SOURCE_AMENDMENT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md"
TARGET_SOURCE = "01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md"

CASE_ID = "PR_249_B078_SOURCE_AMENDMENT_WARNING_GATED_REVIEW_EVIDENCE"
RULE = "ZPE-BUILD-081"
EFFECT = "REVIEW_EVIDENCE_ONLY"
REPOSITORY = "jessevrable/zpe-system"
PR_NUMBER = 249
PR_TITLE = "[codex] Amend B078 build identity and source transport boundaries"
PR_HEAD_BRANCH = "codex/b078-build-identity-source-amendment"
PR_HEAD_SHA = "34928b83fecf06808d26163429388dbd9febfc87"
HISTORICAL_BASE_SHA = "f032723da69699a1e468c324b19a2e85df55e7af"
SOURCE_HEAD_SHA = "5f653150a6bb84d75daa2d7407a62542a2047ad0"
SOURCE_MERGE_SHA = "26366014d3f18d5884eb68e460cbe1158abf20b4"
CONSUMER_TITLE = "[codex] Add exact B081 PR #249 governance consumer"
CONSUMER_BRANCH = "codex/b081-pr249-exact-governance-consumer"
CONSUMER_MERGER = "jessevrable"
PR_FILES = sorted([
    "20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
    "20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md",
    "20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md",
    "01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md",
    "01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md",
    "03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md",
])
SOURCE_FILES = sorted([
    SOURCE_PATH,
    "20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md",
    "20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md",
    "01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md",
    "03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md",
])
CONSUMER_FILES = sorted([
    "tools/zpe_b081_warning_acceptance.py",
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_pr_governance_summary.py",
    "tools/zpe_pr_run_context.py",
    "tools/zpe_reporting_fixture_check.py",
    ".github/workflows/governance-pipeline.yml",
    ".github/workflows/zpe-command-runner.yml",
])
WARNINGS = {
    "governance_snapshot": "CAUTION",
    "governance_trends": "WATCH",
    "governance_history_report": "WATCH",
    "ai_packet": "CAUTION",
}
HISTORICAL_RUN = {
    "run_number": 429,
    "run_id": 36169374328,
    "job_id": 108184886796,
    "candidate_sha": "594f4bb40f3e8b4e30b89e8c1eac6da798986b65",
}
COMPARISON_OPTIONS = {
    "target": TARGET_SOURCE,
    "change_summary": "B081 exact PR #249 current-main versus merge-candidate comparison",
    "change_type": "PR_GOVERNANCE_VALIDATION",
    "history": True,
    "fail_on_warning": True,
}
TOOLING_FILES = [
    "tools/zpe_b081_warning_acceptance.py",
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_changed_file_targets.py",
    "tools/zpe_governance_snapshot.py",
    "tools/zpe_overlap_check.py",
    "tools/zpe_source_complexity_review.py",
    "tools/zpe_retrieval_determinism_validator.py",
    "tools/zpe_route_verification.py",
    "tools/zpe_source_expansion_preflight.py",
    "tools/zpe_mutation_plan.py",
    "tools/zpe_vocab_check.py",
    "tools/zpe_stale_route_scan.py",
]


def load_json(path: Path) -> dict[str, object]:
    try:
        value = json.loads(path.read_text(encoding="utf-8-sig"))
    except (OSError, ValueError):
        return {}
    return value if isinstance(value, dict) else {}


def write_json(path: Path, value: Mapping[str, object]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def paths(value: object) -> list[str]:
    return sorted(str(item).replace("\\", "/") for item in value) if isinstance(value, list) else []


def sha(value: object) -> bool:
    return isinstance(value, str) and len(value) == 40 and all(c in "0123456789abcdef" for c in value)


def digest_files(root: Path, files: Iterable[Path]) -> str:
    digest = hashlib.sha256()
    for relative in sorted(files):
        path = root / relative
        digest.update(str(relative).replace("\\", "/").encode())
        digest.update(b"\0")
        if not path.is_file():
            return ""
        digest.update(path.read_bytes())
        digest.update(b"\0")
    return digest.hexdigest()


def history_digest(root: Path) -> str:
    folder = root / BASE_DIR / "history"
    return digest_files(root, (path.relative_to(root) for path in folder.glob("*.json"))) if folder.is_dir() else ""


def _failure(failures: list[dict[str, str]], code: str, field: str, detail: str) -> None:
    failures.append({"code": code, "field": field, "detail": detail})


def _expect(failures: list[dict[str, str]], code: str, field: str, actual: object, expected: object) -> None:
    if actual != expected:
        _failure(failures, code, field, f"expected {expected!r}; observed {actual!r}")


def verify_historical_run(value: Mapping[str, object], failures: list[dict[str, str]]) -> None:
    run = value.get("run", {})
    job = value.get("job", {})
    pipeline = value.get("pipeline", {})
    context = value.get("context", {})
    if not all(isinstance(item, dict) and item for item in (run, job, pipeline, context)):
        _failure(failures, "WORKFLOW_EVIDENCE_MISSING", "historical_run", "run #429 metadata and uploaded evidence are required")
        return
    checks = [
        (run, "id", HISTORICAL_RUN["run_id"]),
        (run, "run_number", HISTORICAL_RUN["run_number"]),
        (run, "event", "pull_request"),
        (run, "head_sha", PR_HEAD_SHA),
        (run, "path", ".github/workflows/governance-pipeline.yml"),
        (run, "conclusion", "failure"),
        (job, "id", HISTORICAL_RUN["job_id"]),
        (job, "conclusion", "failure"),
        (pipeline, "aggregate_governance_status", "BLOCKED"),
        (pipeline, "exit_reason", "warning_gating_blocked"),
        (pipeline, "fail_on_warning_enabled", True),
        (pipeline, "blocking_surfaces", []),
        (pipeline, "mutation_plan_blocking_surface_count", 0),
        (pipeline, "accepted_warning_surfaces", []),
        (context, "pr_number", PR_NUMBER),
        (context, "head_sha", PR_HEAD_SHA),
        (context, "current_base_sha", HISTORICAL_BASE_SHA),
        (context, "candidate_sha", HISTORICAL_RUN["candidate_sha"]),
        (context, "merge_base_sha", HISTORICAL_BASE_SHA),
    ]
    for item, field, expected in checks:
        _expect(failures, "HISTORICAL_EVIDENCE_MISMATCH", f"historical.{field}", item.get(field), expected)
    warning_list = pipeline.get("warning_gated_surfaces", [])
    warning_tuple = {
        str(item.get("surface", "")): str(item.get("status", ""))
        for item in warning_list if isinstance(item, dict)
    } if isinstance(warning_list, list) else {}
    _expect(failures, "HISTORICAL_EVIDENCE_MISMATCH", "historical.warning_tuple", warning_tuple, WARNINGS)


def match_pr_249(context: Mapping[str, object], failures: list[dict[str, str]]) -> None:
    exact = {
        "repo": REPOSITORY,
        "pr_number": PR_NUMBER,
        "pr_title": PR_TITLE,
        "base_ref": "main",
        "head_ref": PR_HEAD_BRANCH,
        "head_sha": PR_HEAD_SHA,
        "pr_state": "OPEN",
        "pr_is_draft": False,
        "pr_mergeable": "MERGEABLE",
        "pr_merged": False,
        "pr_auto_merge_enabled": False,
        "merge_base_sha": HISTORICAL_BASE_SHA,
        "identity_evidence_source": "VERIFIED_GITHUB_PR_CONTEXT",
        "resolved_target": TARGET_SOURCE,
        "target_selection_reason": "CHANGED_ACTIVE_SOURCE_DOCUMENT",
        "active_source_document_count": 6,
        "changed_file_count": 6,
        "b078_status": "ACTIVE",
        "b081_status": "ACTIVE",
        "b081_pr_source_only": True,
    }
    for field, expected in exact.items():
        _expect(failures, "PR_IDENTITY_MISMATCH", field, context.get(field), expected)
    _expect(failures, "PR_IDENTITY_MISMATCH", "commit_shas", context.get("commit_shas"), [PR_HEAD_SHA])
    _expect(failures, "PR_IDENTITY_MISMATCH", "commit_subjects", context.get("commit_subjects"), [PR_TITLE])
    _expect(failures, "PR_IDENTITY_MISMATCH", "changed_files", paths(context.get("changed_files")), PR_FILES)
    _expect(failures, "PR_IDENTITY_MISMATCH", "triple_dot_changed_files", paths(context.get("triple_dot_changed_files")), PR_FILES)
    _expect(failures, "PR_IDENTITY_MISMATCH", "github_changed_files", paths(context.get("github_changed_files")), PR_FILES)
    if context.get("run_mode") not in {"PR_EVENT", "PR_AUTO"}:
        _failure(failures, "PR_IDENTITY_MISMATCH", "run_mode", "verified PR_EVENT or PR_AUTO is required")
    if context.get("current_base_sha") != context.get("observed_main_sha") or not sha(context.get("current_base_sha")):
        _failure(failures, "SOURCE_ADVANCEMENT_MISMATCH", "current_base_sha", "base must equal the observed main SHA")
    if context.get("tooling_source_sha") != context.get("current_base_sha"):
        _failure(failures, "TOOLING_SOURCE_MISMATCH", "tooling_source_sha", "B081 tooling must come from current main")
    if context.get("run_mode") == "PR_EVENT":
        _expect(failures, "CANDIDATE_RELATION_MISMATCH", "candidate_checkout_matches", context.get("candidate_checkout_matches"), True)
    else:
        _expect(failures, "PR_IDENTITY_MISMATCH", "head_checkout_matches", context.get("head_checkout_matches"), True)
        _expect(failures, "WORKFLOW_EVIDENCE_MISSING", "authenticated_fetch", context.get("authenticated_fetch"), True)
    _expect(failures, "CANDIDATE_RELATION_MISMATCH", "candidate_parent_shas",
            context.get("candidate_parent_shas"), [context.get("current_base_sha"), PR_HEAD_SHA])
    _expect(failures, "CANDIDATE_RELATION_MISMATCH", "candidate_effective_files",
            paths(context.get("candidate_effective_files")), PR_FILES)
    _expect(failures, "CANDIDATE_RELATION_MISMATCH", "candidate_tree_verified",
            context.get("candidate_tree_verified"), True)
    run_id = str(context.get("github_run_id", ""))
    run_url = f"https://github.com/{REPOSITORY}/actions/runs/{run_id}"
    if (not sha(context.get("candidate_sha")) or not run_id.isdigit() or
            not str(context.get("github_run_attempt", "")).isdigit() or
            not context.get("github_actor") or context.get("workflow_run_url") != run_url):
        _failure(failures, "WORKFLOW_EVIDENCE_MISSING", "candidate/workflow", "candidate SHA and exact hosted workflow identity are required")


def verify_b081_source_merge(context: Mapping[str, object], failures: list[dict[str, str]]) -> None:
    source = context.get("b081_source_provenance", {})
    if not isinstance(source, dict) or not source:
        _failure(failures, "SOURCE_ADVANCEMENT_MISMATCH", "b081_source_provenance", "source merge evidence is missing")
        return
    exact = {
        "pr_number": 250,
        "title": "[codex] Add exact PR #249 warning-evidence route",
        "state": "MERGED",
        "head_sha": SOURCE_HEAD_SHA,
        "merge_sha": SOURCE_MERGE_SHA,
        "merged_by": CONSUMER_MERGER,
        "auto_merge_enabled": False,
        "parents": [HISTORICAL_BASE_SHA, SOURCE_HEAD_SHA],
        "effective_files": SOURCE_FILES,
        "pr_files": SOURCE_FILES,
        "active_source": True,
    }
    for field, expected in exact.items():
        _expect(failures, "SOURCE_ADVANCEMENT_MISMATCH", f"b081_source.{field}", source.get(field), expected)
    if not source.get("merged_at"):
        _failure(failures, "SOURCE_ADVANCEMENT_MISMATCH", "b081_source.merged_at", "merge timestamp is missing")


def discover_and_verify_consumer_merge(context: Mapping[str, object], failures: list[dict[str, str]]) -> str:
    current = context.get("current_base_sha")
    if current == SOURCE_MERGE_SHA:
        return "PENDING"
    consumer = context.get("b081_consumer_provenance", {})
    if not isinstance(consumer, dict) or not consumer:
        _failure(failures, "CONSUMER_PROVENANCE_MISMATCH", "consumer", "associated consumer PR evidence is missing")
        return "REJECTED"
    exact = {
        "repo": REPOSITORY,
        "candidate_count": 1,
        "title": CONSUMER_TITLE,
        "base_ref": "main",
        "head_ref": CONSUMER_BRANCH,
        "state": "MERGED",
        "merged_by": CONSUMER_MERGER,
        "auto_merge_enabled": False,
        "merge_sha": current,
        "parents": [SOURCE_MERGE_SHA, consumer.get("head_sha")],
        "pr_files": CONSUMER_FILES,
        "effective_files": CONSUMER_FILES,
        "effective_blobs_match": True,
        "hosted_workflow_proof": True,
        "manual_merge_timeline_verified": True,
    }
    for field, expected in exact.items():
        _expect(failures, "CONSUMER_PROVENANCE_MISMATCH", f"consumer.{field}", consumer.get(field), expected)
    if not isinstance(consumer.get("pr_number"), int) or consumer["pr_number"] <= 250:
        _failure(failures, "CONSUMER_PROVENANCE_MISMATCH", "consumer.pr_number", "unique later consumer PR number is required")
    if not sha(consumer.get("head_sha")) or not sha(consumer.get("merge_sha")) or not consumer.get("merged_at"):
        _failure(failures, "CONSUMER_PROVENANCE_MISMATCH", "consumer.merge_identity", "head, merge SHA, and timestamp are required")
    _expect(failures, "SOURCE_ADVANCEMENT_MISMATCH", "first_parent_advancements",
            context.get("b081_first_parent_advancements"), [SOURCE_MERGE_SHA, current])
    _expect(failures, "SOURCE_ADVANCEMENT_MISMATCH", "main_equals_consumer_merge",
            context.get("observed_main_sha"), current)
    return "REJECTED" if failures else "MERGED"


def _warning_tuple(status: Mapping[str, object]) -> dict[str, str]:
    return {
        "governance_snapshot": str(status.get("snapshot_status", "UNKNOWN")),
        "governance_trends": str(status.get("trend_status", "UNKNOWN")),
        "governance_history_report": str(status.get("history_report_status", "UNKNOWN")),
        "ai_packet": str(status.get("ai_packet_status", "UNKNOWN")),
    }


def _raw_metrics(root: Path) -> dict[str, object]:
    base = root / BASE_DIR
    pipeline = load_json(base / "latest_governance_pipeline_result.json")
    snapshot = load_json(base / "latest_governance_snapshot.json")
    inventory = load_json(base / "zpe_source_inventory.json")
    overlap = load_json(base / "zpe_overlap_report.json")
    complexity = load_json(base / "zpe_source_complexity_report.json")
    retrieval = load_json(base / "zpe_retrieval_determinism_report.json")
    route = load_json(base / "zpe_route_verification_report.json")
    preflight = load_json(base / "zpe_source_expansion_preflight_report.json")
    vocab = load_json(base / "zpe_vocab_report.json")
    stale = load_json(base / "zpe_stale_route_report.json")
    authority = load_json(base / "zpe_authority_boundary_report.json")
    mutation = load_json(base / "latest_mutation_plan.json")
    blast = mutation.get("mutation_blast_radius", {})
    warnings = pipeline.get("raw_warning_surfaces", pipeline.get("warning_gated_surfaces", []))
    warning_tuple = {
        str(item.get("surface", "")): str(item.get("status", ""))
        for item in warnings if isinstance(item, dict)
    } if isinstance(warnings, list) else {}
    overlap_findings = overlap.get("actionable_collisions", {})
    complexity_findings = complexity.get("actionable_review_surfaces", [])
    inventory_entries = inventory.get("entries", [])
    inventory_identity = sorted((item.get("DOC_ID"), item.get("path"), item.get("STATUS"))
                                for item in inventory_entries if isinstance(item, dict)) if isinstance(inventory_entries, list) else None
    affected_docs = mutation.get("likely_affected_docs", [])
    blast_docs = sorted(json.dumps({"DOC_ID": item.get("DOC_ID"), "path": item.get("path"),
                                    "reasons": sorted(item.get("reasons", [])),
                                    "risk_flags": sorted(item.get("risk_flags", []))}, sort_keys=True)
                        for item in affected_docs if isinstance(item, dict)) if isinstance(affected_docs, list) else None
    risk_surfaces = mutation.get("governance_risk_surfaces", [])
    blast_risks = sorted(json.dumps({"type": item.get("type"), "status": item.get("status"),
                                     "risk_level": item.get("risk_level")}, sort_keys=True)
                         for item in risk_surfaces if isinstance(item, dict)) if isinstance(risk_surfaces, list) else None
    def stable_findings(items: object) -> object:
        if isinstance(items, dict):
            return {key: {"severity": value.get("severity"), "owners": sorted(
                owner.get("DOC_ID", "") for owner in value.get("owners", []) if isinstance(owner, dict))}
                for key, value in sorted(items.items()) if isinstance(value, dict)}
        if isinstance(items, list):
            return sorted(json.dumps({
                "type": item.get("type"), "DOC_ID": item.get("DOC_ID"),
                "path": item.get("path"), "severity": item.get("severity", item.get("effective_severity")),
                "policy_status": item.get("policy_status"),
            }, sort_keys=True) for item in items if isinstance(item, dict))
        return None
    return {
        "warning_tuple": warning_tuple,
        "aggregate": pipeline.get("aggregate_governance_status"),
        "exit_reason": pipeline.get("exit_reason"),
        "fail_on_warning": pipeline.get("fail_on_warning_enabled"),
        "blockers": pipeline.get("blocking_surfaces"),
        "stage_failures": pipeline.get("stage_failures"),
        "accepted": pipeline.get("accepted_warning_surfaces"),
        "mutation_blockers": pipeline.get("mutation_plan_blocking_surface_count"),
        "inventory_entries": snapshot.get("inventory_entries"),
        "inventory_identity": inventory_identity,
        "overlap": stable_findings(overlap_findings),
        "complexity": stable_findings(complexity_findings),
        "complexity_actionable_count": complexity.get("actionable_review_surface_count"),
        "retrieval_status": retrieval.get("status"),
        "retrieval": stable_findings(retrieval.get("findings")),
        "route_status": route.get("status"),
        "route_findings": route.get("finding_count"),
        "preflight_status": preflight.get("status"),
        "preflight_findings": preflight.get("finding_count"),
        "vocabulary_actionable": vocab.get("actionable_finding_count"),
        "stale_route_findings": stale.get("review_finding_count"),
        "authority_status": authority.get("status"),
        "authority": stable_findings(authority.get("findings")),
        "blast_level": blast.get("level") if isinstance(blast, dict) else None,
        "blast_blockers": blast.get("blocking_surface_count") if isinstance(blast, dict) else None,
        "blast_docs": blast_docs,
        "blast_risks": blast_risks,
    }


def _run_raw(tool_root: Path, subject_root: Path) -> dict[str, object]:
    command = [
        sys.executable, str(tool_root / "tools/zpe_governance_pipeline.py"),
        "--repo-root", str(subject_root),
        "--target", TARGET_SOURCE,
        "--change-summary", str(COMPARISON_OPTIONS["change_summary"]),
        "--change-type", str(COMPARISON_OPTIONS["change_type"]),
        "--history", "--fail-on-warning", "--disable-b079-acceptance", "--disable-b081-acceptance",
        "--tooling-root", str(tool_root),
    ]
    run = subprocess.run(command, cwd=tool_root, text=True, capture_output=True, check=False)
    return {
        "command": command,
        "returncode": run.returncode,
        "metrics": _raw_metrics(subject_root),
        "stdout_tail": run.stdout[-2000:],
        "stderr_tail": run.stderr[-2000:],
    }


def _validate_pair(tool_root: Path, base_root: Path, candidate_root: Path,
                   base_run: Mapping[str, object], candidate_run: Mapping[str, object]) -> dict[str, object]:
    source_results: dict[str, list[dict[str, object]]] = {}
    for side, root in (("base", base_root), ("candidate", candidate_root)):
        source_results[side] = []
        for relative in PR_FILES:
            command = [sys.executable, str(tool_root / "tools/zpe_validate_source.py"), relative]
            result = subprocess.run(command, cwd=root, text=True, capture_output=True, check=False)
            source_results[side].append({"path": relative, "command": command,
                                         "returncode": result.returncode,
                                         "stderr_tail": result.stderr[-500:]})
    app_paths = ["app", "package.json", "package-lock.json", "pnpm-lock.yaml", "firebase.json", "firestore.rules"]
    app_diff_command = ["git", "diff", "--quiet", "HEAD", str(candidate_run.get("candidate_sha") or "HEAD"), "--", *app_paths]
    # Worktree HEADs are the actual base and candidate; an empty application diff is the applicable source-only validation.
    base_sha = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=base_root, text=True).strip()
    candidate_sha = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=candidate_root, text=True).strip()
    app_diff_command[3:5] = [base_sha, candidate_sha]
    app_diff = subprocess.run(app_diff_command, cwd=base_root, capture_output=True, check=False)
    base_metrics = base_run.get("metrics", {})
    candidate_metrics = candidate_run.get("metrics", {})
    repository_passed = all(isinstance(metrics, dict) and
                            metrics.get("route_status") == "VERIFIED" and metrics.get("route_findings") == 0 and
                            metrics.get("preflight_status") == "READY" and metrics.get("preflight_findings") == 0 and
                            metrics.get("blockers") == [] and metrics.get("mutation_blockers") == 0
                            for metrics in (base_metrics, candidate_metrics))
    return {
        "source_base": "PASSED" if all(item["returncode"] == 0 for item in source_results["base"]) else "FAILED",
        "source_candidate": "PASSED" if all(item["returncode"] == 0 for item in source_results["candidate"]) else "FAILED",
        "repository": "PASSED" if repository_passed else "FAILED",
        "application": "PASSED" if app_diff.returncode == 0 else "FAILED",
        "app_tree_equal": "PASSED" if app_diff.returncode == 0 else "FAILED",
        "source_results": source_results,
        "application_diff_command": app_diff_command,
        "application_diff_returncode": app_diff.returncode,
        "application_validation_classification": "UNCHANGED_APPLICATION_AND_PACKAGE_TREE",
    }


def build_comparison(tool_root: Path, base_root: Path, candidate_root: Path, context_root: Path) -> dict[str, object]:
    context = load_json(context_root / CONTEXT_PATH)
    base_history = history_digest(base_root)
    candidate_history = history_digest(candidate_root)
    tooling_files = sorted(set(Path(item) for item in TOOLING_FILES) |
                           {path.relative_to(tool_root) for path in (tool_root / "tools").glob("*.py")} |
                           {Path(".github/workflows/governance-pipeline.yml"),
                            Path(".github/workflows/zpe-command-runner.yml")})
    tooling = digest_files(tool_root, tooling_files)
    source_files = [Path(SOURCE_PATH),
        Path("20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md"),
        Path("20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md")]
    source_base = digest_files(base_root, source_files)
    source_candidate = digest_files(candidate_root, source_files)
    for root in (base_root, candidate_root):
        for relative in (CONTEXT_PATH, TARGET_PATH):
            original = context_root / relative
            if original.is_file() and original.resolve() != (root / relative).resolve():
                (root / relative).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(original, root / relative)
    base_run = _run_raw(tool_root, base_root)
    candidate_run = _run_raw(tool_root, candidate_root)
    validations = _validate_pair(tool_root, base_root, candidate_root, base_run, candidate_run)
    write_json(context_root / VALIDATION_PATH, validations)
    base_metrics = base_run["metrics"]
    candidate_metrics = candidate_run["metrics"]
    compared = [
        "warning_tuple", "stage_failures", "blockers", "mutation_blockers", "inventory_entries", "inventory_identity", "overlap",
        "complexity", "complexity_actionable_count", "retrieval_status", "retrieval",
        "route_status", "route_findings", "preflight_status", "preflight_findings",
        "vocabulary_actionable", "stale_route_findings", "authority_status", "authority",
        "blast_level", "blast_blockers", "blast_docs", "blast_risks",
    ]
    differences = [key for key in compared if base_metrics.get(key) != candidate_metrics.get(key)]
    artifact_names = [
        "latest_governance_pipeline_result.json", "latest_governance_snapshot.json",
        "zpe_overlap_report.json", "zpe_source_complexity_report.json",
        "zpe_retrieval_determinism_report.json", "zpe_route_verification_report.json",
        "zpe_source_expansion_preflight_report.json", "zpe_vocab_report.json",
        "zpe_stale_route_report.json", "zpe_authority_boundary_report.json",
        "latest_mutation_plan.json",
        "zpe_source_inventory.json",
    ]
    payload = {
        "report_id": "ZPE_B081_CURRENT_MAIN_CANDIDATE_COMPARISON",
        "case_id": CASE_ID, "acceptance_rule": RULE,
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "current_base_sha": context.get("current_base_sha"),
        "head_sha": context.get("head_sha"),
        "candidate_sha": context.get("candidate_sha"),
        "merge_base_sha": context.get("merge_base_sha"),
        "tooling_source_sha": context.get("tooling_source_sha"),
        "tooling_digest": tooling,
        "tooling_files": [str(path).replace("\\", "/") for path in tooling_files],
        "base_history_digest": base_history, "candidate_history_digest": candidate_history,
        "base_source_digest": source_base, "candidate_source_digest": source_candidate,
        "options": COMPARISON_OPTIONS,
        "base_run": base_run, "candidate_run": candidate_run,
        "normalized_fields": compared, "normalized_differences": differences,
        "metrics_equivalent": not differences,
        "validations": validations,
        "artifact_hashes": {
            side: {name: hashlib.sha256((root / BASE_DIR / name).read_bytes()).hexdigest()
                   for name in artifact_names if (root / BASE_DIR / name).is_file()}
            for side, root in (("base", base_root), ("candidate", candidate_root))
        },
    }
    write_json(context_root / COMPARISON_PATH, payload)
    return payload


def compare_live_evidence(context: Mapping[str, object], comparison: Mapping[str, object],
                          failures: list[dict[str, str]]) -> None:
    exact = {
        "case_id": CASE_ID, "acceptance_rule": RULE,
        "current_base_sha": context.get("current_base_sha"),
        "head_sha": PR_HEAD_SHA, "candidate_sha": context.get("candidate_sha"),
        "merge_base_sha": HISTORICAL_BASE_SHA,
        "tooling_source_sha": context.get("current_base_sha"),
        "options": COMPARISON_OPTIONS, "metrics_equivalent": True,
        "normalized_differences": [],
    }
    for field, expected in exact.items():
        _expect(failures, "LIVE_EVIDENCE_REGRESSION", f"comparison.{field}", comparison.get(field), expected)
    for field in ("tooling_digest", "base_history_digest", "base_source_digest"):
        if not comparison.get(field):
            _failure(failures, "TOOLING_SOURCE_MISMATCH", f"comparison.{field}", "digest is missing")
    _expect(failures, "LIVE_EVIDENCE_REGRESSION", "history_digest",
            comparison.get("base_history_digest"), comparison.get("candidate_history_digest"))
    _expect(failures, "LIVE_EVIDENCE_REGRESSION", "governance_source_digest",
            comparison.get("base_source_digest"), comparison.get("candidate_source_digest"))
    validation = comparison.get("validations", {})
    if not isinstance(validation, dict) or any(validation.get(key) != "PASSED" for key in (
        "source_base", "source_candidate", "repository", "application", "app_tree_equal")):
        _failure(failures, "VALIDATION_MISSING_OR_FAILED", "validations",
                 "fresh source, repository, application, and equal app-tree evidence is required")
    for side in ("base_run", "candidate_run"):
        run = comparison.get(side, {})
        if not isinstance(run, dict) or run.get("returncode") != 2:
            _failure(failures, "LIVE_EVIDENCE_REGRESSION", f"{side}.returncode", "raw governance must exit 2")
            continue
        metrics = run.get("metrics", {})
        if not isinstance(metrics, dict):
            _failure(failures, "LIVE_EVIDENCE_REGRESSION", f"{side}.metrics", "raw metrics are missing")
            continue
        _expect(failures, "WARNING_TUPLE_MISMATCH", f"{side}.warning_tuple", metrics.get("warning_tuple"), WARNINGS)
        for field, expected in {
            "aggregate": "BLOCKED", "exit_reason": "warning_gating_blocked",
            "fail_on_warning": True, "blockers": [], "stage_failures": [], "accepted": [],
            "mutation_blockers": 0, "route_status": "VERIFIED", "route_findings": 0,
            "preflight_status": "READY", "preflight_findings": 0,
            "vocabulary_actionable": 0, "stale_route_findings": 0,
            "blast_blockers": 0,
        }.items():
            code = "NON_WARNING_BLOCKER" if field == "blockers" else (
                "MUTATION_BLOCKER" if field in {"mutation_blockers", "blast_blockers"} else "LIVE_EVIDENCE_REGRESSION")
            _expect(failures, code, f"{side}.{field}", metrics.get(field), expected)
        if metrics.get("authority_status") not in {"READY", "VERIFIED"} or metrics.get("authority") != []:
            _failure(failures, "NON_WARNING_BLOCKER", f"{side}.authority", "authority findings or warnings do not qualify")
    if comparison.get("metrics_equivalent") is not True:
        _failure(failures, "LIVE_EVIDENCE_REGRESSION", "normalized_differences",
                 repr(comparison.get("normalized_differences")))


def evaluate_b081_acceptance(status: Mapping[str, object], args: object, repo_root: Path,
                             context: Mapping[str, object] | None = None,
                             comparison: Mapping[str, object] | None = None) -> dict[str, object]:
    ctx = dict(context) if context is not None else load_json(repo_root / CONTEXT_PATH)
    comp = dict(comparison) if comparison is not None else load_json(repo_root / COMPARISON_PATH)
    if ctx.get("pr_number") != PR_NUMBER:
        return {"status": "NOT_APPLICABLE", "reason_code": "PR_NOT_APPLICABLE",
                "applicable": False, "applied": False, "case_id": CASE_ID,
                "acceptance_rule": RULE, "failures": [], "human_review_required": True}
    failures: list[dict[str, str]] = []
    match_pr_249(ctx, failures)
    _expect(failures, "PR_IDENTITY_MISMATCH", "pipeline.target", getattr(args, "target", None), TARGET_SOURCE)
    _expect(failures, "PR_IDENTITY_MISMATCH", "pipeline.change_type", getattr(args, "change_type", None),
            "PR_GOVERNANCE_VALIDATION" if ctx.get("run_mode") == "PR_EVENT" else "MANUAL_COMMAND_RUNNER_GOVERNANCE_VALIDATION")
    _expect(failures, "PR_IDENTITY_MISMATCH", "pipeline.fail_on_warning", bool(getattr(args, "fail_on_warning", False)), True)
    verify_b081_source_merge(ctx, failures)
    historical = ctx.get("b081_historical_evidence", {})
    verify_historical_run(historical if isinstance(historical, dict) else {}, failures)
    for field, expected in {
        "snapshot_status": "CAUTION", "trend_status": "WATCH",
        "history_report_status": "WATCH", "ai_packet_status": "CAUTION",
        "route_verification_status": "VERIFIED", "route_verification_finding_count": 0,
        "source_expansion_preflight_status": "READY", "source_expansion_preflight_finding_count": 0,
        "mutation_plan_blocking_surface_count": 0, "actionable_vocab_findings": 0,
        "stale_route_review_finding_count": 0,
    }.items():
        _expect(failures, "WARNING_TUPLE_MISMATCH" if field.endswith("_status") and field in {
            "snapshot_status", "trend_status", "history_report_status", "ai_packet_status"} else
            "LIVE_EVIDENCE_REGRESSION", f"candidate.{field}", status.get(field), expected)
    _expect(failures, "PR_IDENTITY_MISMATCH", "candidate.changed_files", paths(status.get("changed_files")), PR_FILES)
    _expect(failures, "NON_WARNING_BLOCKER", "preexisting_accepted_warning_surfaces",
            status.get("preexisting_accepted_warning_surfaces"), [])
    if getattr(args, "b081_stage_failures", []):
        _failure(failures, "NON_WARNING_BLOCKER", "stage_failures",
                 repr(getattr(args, "b081_stage_failures")))
    if str(status.get("authority_boundary_status")) not in {"READY", "VERIFIED"} or status.get("authority_boundary_finding_count") != 0:
        _failure(failures, "NON_WARNING_BLOCKER", "candidate.authority", "authority findings or warning are present")
    if ctx.get("current_base_sha") == SOURCE_MERGE_SHA:
        stage = "PENDING"  # Before the reviewed consumer merge, no evidence may activate B081.
    elif failures:
        stage = "REJECTED"
    else:
        stage = discover_and_verify_consumer_merge(ctx, failures)
    if stage == "MERGED" and not failures:
        if not comp:
            _failure(failures, "LIVE_EVIDENCE_REGRESSION", "comparison", "fresh comparison is missing")
        else:
            compare_live_evidence(ctx, comp, failures)
        stage = "REJECTED" if failures else "APPLIED"
    if stage == "PENDING":
        reason = "CONSUMER_MERGE_PENDING"
    elif stage == "APPLIED":
        reason = "B081_ACCEPTED"
    else:
        reason = failures[0]["code"] if failures else "CONSUMER_PROVENANCE_MISMATCH"
    return {
        "status": stage, "reason_code": reason, "applicable": True, "applied": stage == "APPLIED",
        "case_id": CASE_ID, "acceptance_rule": RULE, "acceptance_effect": EFFECT,
        "authority_limit": "REVIEW_EVIDENCE_ONLY_NOT_PR_OR_MERGE_OR_IMPLEMENTATION_OR_CLOUD_APPROVAL",
        "failures": failures, "raw_warning_tuple": _warning_tuple(status),
        "historical_evidence": {"run": HISTORICAL_RUN, "base_sha": HISTORICAL_BASE_SHA,
                                "head_sha": PR_HEAD_SHA, "warning_tuple": WARNINGS},
        "live_evidence": {
            "current_base_sha": ctx.get("current_base_sha"), "head_sha": ctx.get("head_sha"),
            "candidate_sha": ctx.get("candidate_sha"), "merge_base_sha": ctx.get("merge_base_sha"),
            "source_merge": ctx.get("b081_source_provenance", {}),
            "consumer_merge": ctx.get("b081_consumer_provenance", {}),
            "comparison": {"equivalent": comp.get("metrics_equivalent"),
                           "differences": comp.get("normalized_differences", []),
                           "validations": comp.get("validations", {})},
            "triple_dot_files": ctx.get("triple_dot_changed_files", []),
        },
        "human_review_required": True,
    }


def accepted_warning_records(decision: Mapping[str, object]) -> list[dict[str, object]]:
    if decision.get("status") != "APPLIED":
        return []
    live = decision.get("live_evidence", {})
    return [{
        "surface": surface, "status": raw, "raw_status": raw,
        "source_document": RULE, "repository": REPOSITORY, "pr_number": PR_NUMBER,
        "acceptance_rule": RULE, "acceptance_case": CASE_ID, "acceptance_effect": EFFECT,
        "historical_run_id": HISTORICAL_RUN["run_id"], "historical_job_id": HISTORICAL_RUN["job_id"],
        "b081_source_merge_sha": SOURCE_MERGE_SHA,
        "consumer_merge_sha": live.get("consumer_merge", {}).get("merge_sha") if isinstance(live, dict) else "",
        "current_base_sha": live.get("current_base_sha") if isinstance(live, dict) else "",
        "head_sha": PR_HEAD_SHA,
        "candidate_sha": live.get("candidate_sha") if isinstance(live, dict) else "",
        "merge_base_sha": HISTORICAL_BASE_SHA,
        "live_equivalent": True,
        "reason": "Visible B081 review evidence only; human PR review remains required.",
        "approval_limit": "NOT_PR_NOT_MERGE_NOT_IMPLEMENTATION_NOT_IAM_NOT_BUILD_NOT_DEPLOYMENT_NOT_CLOUD_APPROVAL",
    } for surface, raw in WARNINGS.items()]


def _gh_json(*args: str) -> object:
    result = subprocess.run(["gh", *args], text=True, capture_output=True, check=False)
    if result.returncode:
        raise RuntimeError(f"read-only GitHub evidence command failed: gh {' '.join(args)}: {result.stderr[-500:]}")
    return json.loads(result.stdout)


def build_candidate(repo_root: Path, current_main: str, head_sha: str, output_ref: str) -> str:
    if head_sha != PR_HEAD_SHA or not sha(current_main) or not output_ref.startswith("refs/b081/"):
        raise RuntimeError("B081 candidate identity or local output ref is invalid")
    def git(*arguments: str, input_text: str | None = None) -> str:
        result = subprocess.run(["git", *arguments], cwd=repo_root, input=input_text,
                                text=True, capture_output=True, check=False)
        if result.returncode:
            raise RuntimeError(f"B081 candidate git command failed: {arguments}: {result.stderr[-500:]}")
        return result.stdout.strip()
    if git("merge-base", current_main, head_sha) != HISTORICAL_BASE_SHA:
        raise RuntimeError("B081 current-main/head merge base drifted")
    if sorted(git("diff", "--name-only", f"{current_main}...{head_sha}").splitlines()) != PR_FILES:
        raise RuntimeError("B081 triple-dot changed-file set drifted")
    tree = git("merge-tree", "--write-tree", current_main, head_sha).splitlines()[0]
    if not sha(tree):
        raise RuntimeError("B081 fresh merge tree is unavailable")
    env = os.environ.copy()
    env.update({"GIT_AUTHOR_NAME": "ZPE governance candidate", "GIT_AUTHOR_EMAIL": "governance@example.invalid",
                "GIT_COMMITTER_NAME": "ZPE governance candidate", "GIT_COMMITTER_EMAIL": "governance@example.invalid"})
    result = subprocess.run(["git", "commit-tree", tree, "-p", current_main, "-p", head_sha],
                            cwd=repo_root, input="B081 fresh local PR #249 merge candidate\n",
                            text=True, capture_output=True, env=env, check=False)
    candidate = result.stdout.strip()
    if result.returncode or not sha(candidate):
        raise RuntimeError(f"B081 fresh merge candidate commit failed: {result.stderr[-500:]}")
    git("update-ref", output_ref, candidate)
    if git("show", "-s", "--format=%P", candidate).split() != [current_main, head_sha]:
        raise RuntimeError("B081 fresh candidate parentage is invalid")
    if sorted(git("diff", "--name-only", f"{current_main}..{candidate}").splitlines()) != PR_FILES:
        raise RuntimeError("B081 fresh candidate effective changed-file set is invalid")
    return candidate


def _gh_artifact(repo: str, run_id: int, folder: Path, name: str = "zpe-governance-artifacts") -> dict[str, object]:
    result = subprocess.run(["gh", "run", "download", str(run_id), "--repo", repo,
                             "--name", name, "--dir", str(folder)],
                            text=True, capture_output=True, check=False)
    if result.returncode:
        raise RuntimeError(f"run {run_id} uploaded governance artifact missing: {result.stderr[-500:]}")
    pipeline = load_json(folder / "latest_governance_pipeline_result.json")
    context = load_json(folder / "latest_pr_run_context.json")
    if not pipeline or not context:
        raise RuntimeError(f"run {run_id} uploaded pipeline/context evidence missing")
    return {"pipeline": pipeline, "context": context}


def _hosted_run_proof(repo: str, run: Mapping[str, object], number: int, head: str,
                      event: str, folder: Path) -> dict[str, object]:
    run_id = run.get("id")
    jobs = _gh_json("api", f"repos/{repo}/actions/runs/{run_id}/jobs?per_page=100")
    artifacts = _gh_json("api", f"repos/{repo}/actions/runs/{run_id}/artifacts?per_page=100")
    job_list = jobs.get("jobs", []) if isinstance(jobs, dict) else []
    steps = [step for job in job_list for step in job.get("steps", []) if isinstance(step, dict)]
    step_results = {step.get("name"): step.get("conclusion") for step in steps}
    artifact_list = artifacts.get("artifacts", []) if isinstance(artifacts, dict) else []
    pull_numbers = [item.get("number") for item in run.get("pull_requests", []) if isinstance(item, dict)]
    metadata_ok = (run.get("event") == event and run.get("path") == (
        ".github/workflows/governance-pipeline.yml" if event == "pull_request" else
        ".github/workflows/zpe-command-runner.yml") and
        run.get("head_branch") == CONSUMER_BRANCH and
        (run.get("head_sha") == head or number in pull_numbers) and
        run.get("status") == "completed" and run.get("conclusion") in {"success", "failure"})
    required = (["Capture verified current PR context"] if event == "pull_request" else
                ["Fetch authenticated PR and consumer evidence", "Resolve command run context"])
    if event == "pull_request":
        required += ["Generate PR governance summary", "Post PR governance summary comment", "Upload governance artifacts"]
        artifact_name = "zpe-governance-artifacts"
    else:
        required += ["Generate governance summary", "Post governance summary to PR", "Upload governance artifacts"]
        artifact_name = "zpe-command-runner-governance-artifacts"
    steps_ok = all(step_results.get(name) == "success" for name in required) and (
        step_results.get("Run governance pipeline") in {"success", "failure"})
    artifacts_ok = any(item.get("name") == artifact_name and not item.get("expired")
                       for item in artifact_list if isinstance(item, dict))
    uploaded = _gh_artifact(repo, int(run_id), folder, artifact_name) if metadata_ok and steps_ok and artifacts_ok else {}
    pipeline = uploaded.get("pipeline", {})
    context = uploaded.get("context", {})
    evidence_ok = (pipeline.get("b081_warning_acceptance", {}).get("status") in {"PENDING", "NOT_APPLICABLE"}
                   and not pipeline.get("accepted_warning_surfaces")
                   and context.get("pr_number") == number
                   and context.get("head_sha") == head)
    if event == "workflow_dispatch":
        evidence_ok = evidence_ok and context.get("head_checkout_matches") is True
    return {"run_id": run_id, "event": event, "metadata_ok": metadata_ok,
            "steps_ok": steps_ok, "artifacts_ok": artifacts_ok, "evidence_ok": evidence_ok,
            "step_results": step_results,
            "verified": bool(metadata_ok and steps_ok and artifacts_ok and evidence_ok)}


def capture_evidence(repo: str, current_main: str) -> dict[str, object]:
    main_ref = _gh_json("api", f"repos/{repo}/git/ref/heads/main")
    observed_main = (main_ref.get("object") or {}).get("sha", "") if isinstance(main_ref, dict) else ""
    run = _gh_json("api", f"repos/{repo}/actions/runs/{HISTORICAL_RUN['run_id']}")
    job = _gh_json("api", f"repos/{repo}/actions/jobs/{HISTORICAL_RUN['job_id']}")
    source = _gh_json("pr", "view", "250", "--repo", repo, "--json",
                      "number,title,state,headRefOid,baseRefName,headRefName,mergeCommit,mergedAt,mergedBy,files,commits,autoMergeRequest")
    candidates = _gh_json("api", f"repos/{repo}/commits/{current_main}/pulls")
    candidates = [item for item in candidates if isinstance(item, dict) and item.get("number") != 250]
    with tempfile.TemporaryDirectory(prefix="zpe-b081-evidence-") as temp:
        root = Path(temp)
        historical_artifact = _gh_artifact(repo, HISTORICAL_RUN["run_id"], root / "historical")
        consumer = {}
        reviews: object = []
        proof: list[dict[str, object]] = []
        if len(candidates) == 1:
            number = int(candidates[0]["number"])
            consumer = _gh_json("pr", "view", str(number), "--repo", repo, "--json",
                                "number,title,state,headRefOid,baseRefName,headRefName,mergeCommit,mergedAt,mergedBy,files,commits,autoMergeRequest")
            reviews = _gh_json("api", f"repos/{repo}/pulls/{number}/reviews?per_page=100")
            timeline_pages = _gh_json("api", "--paginate", "--slurp", "-H",
                                      "Accept: application/vnd.github+json",
                                      f"repos/{repo}/issues/{number}/timeline?per_page=100")
            timeline = [item for page in timeline_pages for item in page if isinstance(item, dict)] if isinstance(timeline_pages, list) else []
            manual_merge_timeline_verified = (any(item.get("event") == "merged" and
                                                  (item.get("actor") or {}).get("login") == CONSUMER_MERGER
                                                  for item in timeline) and
                                              not any(item.get("event") == "auto_merge_enabled" for item in timeline))
            runs = _gh_json("api", "-X", "GET", f"repos/{repo}/actions/runs?branch={CONSUMER_BRANCH}&per_page=100")
            run_list = runs.get("workflow_runs", []) if isinstance(runs, dict) else []
            head = str(consumer.get("headRefOid") or "")
            for event in ("pull_request", "workflow_dispatch"):
                matching = [item for item in run_list if isinstance(item, dict) and
                            item.get("event") == event and item.get("head_branch") == CONSUMER_BRANCH and
                            (item.get("head_sha") == head or number in [p.get("number") for p in item.get("pull_requests", []) if isinstance(p, dict)])]
                if matching:
                    chosen = sorted(matching, key=lambda item: (item.get("created_at", ""), item.get("id", 0)))[-1]
                    proof.append(_hosted_run_proof(repo, chosen, number, head, event, root / event))
        return {
            "repository": repo, "current_main": current_main, "observed_main_sha": observed_main,
            "historical": {"run": run, "job": job, **historical_artifact},
            "source_pr": source, "consumer_candidates": candidates, "consumer_pr": consumer,
            "consumer_reviews": reviews, "hosted_runs": proof,
            "manual_merge_timeline_verified": manual_merge_timeline_verified if len(candidates) == 1 else False,
            "hosted_workflow_proof": len(proof) == 2 and all(item.get("verified") for item in proof),
            "owner_attestation_classification": "NO_OWNER_ATTESTATION_REQUIRED_FOR_SOURCE_ONLY_CASE",
        }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate exact B081 live comparison evidence.")
    parser.add_argument("command", choices=["compare", "capture", "candidate"])
    parser.add_argument("--tool-root")
    parser.add_argument("--base-root")
    parser.add_argument("--candidate-root")
    parser.add_argument("--context-root")
    parser.add_argument("--repo", default=os.environ.get("GITHUB_REPOSITORY", ""))
    parser.add_argument("--current-main")
    parser.add_argument("--head-sha")
    parser.add_argument("--output-ref")
    parser.add_argument("--repo-root")
    parser.add_argument("--output")
    args = parser.parse_args(list(argv))
    if args.command == "capture":
        if not args.repo or not args.current_main or not args.output:
            parser.error("capture requires --repo, --current-main, and --output")
        write_json(Path(args.output), capture_evidence(args.repo, args.current_main))
        print(f"B081 read-only GitHub evidence captured: {args.output}")
        return 0
    if args.command == "candidate":
        if not all((args.current_main, args.head_sha, args.output_ref, args.repo_root)):
            parser.error("candidate requires --current-main, --head-sha, --output-ref, and --repo-root")
        candidate = build_candidate(Path(args.repo_root).resolve(), args.current_main,
                                    args.head_sha, args.output_ref)
        print(f"B081 fresh local candidate: {candidate}")
        return 0
    if not all((args.tool_root, args.base_root, args.candidate_root, args.context_root)):
        parser.error("compare requires --tool-root, --base-root, --candidate-root, and --context-root")
    result = build_comparison(*(Path(value).resolve() for value in (
        args.tool_root, args.base_root, args.candidate_root, args.context_root)))
    print(f"B081 comparison: {result['metrics_equivalent']}; differences={result['normalized_differences']}")
    return 0  # Completed comparison is evidence; the pipeline applies the fail-closed decision.


if __name__ == "__main__":
    raise SystemExit(main())
