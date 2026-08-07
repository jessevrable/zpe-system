#!/usr/bin/env python3
"""Evaluate the exact ZPE-BUILD-079 PR #244 warning-evidence route.

The evaluator is deliberately case-specific. It preserves the historical
snapshot as provenance, compares a current-main base with the current PR merge
candidate, and returns review evidence only. It never mutates source, approves
or merges a pull request, deploys code, or changes cloud resources.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Mapping, Sequence

BASE_DIR = Path("80-generated-inventory")
CONTEXT_PATH = BASE_DIR / "latest_pr_run_context.json"
TARGET_REPORT_PATH = BASE_DIR / "latest_changed_file_targets.json"
COMPARISON_PATH = BASE_DIR / "latest_b079_base_candidate_comparison.json"

CASE_ID = "B078_PR_244_CLOUD_RUN_PHASE_A_WARNING_GATED_REVIEW_EVIDENCE"
ACCEPTANCE_RULE = "ZPE-BUILD-079"
ACCEPTANCE_EFFECT = "REVIEW_EVIDENCE_ONLY"
EVIDENCE_BASE_SHA = "552be9b6231b0cdd52a25cfcd51b83c60ed703a1"
HEAD_SHA = "1be32c6924d93df4ca59eba477052507acd3b8c7"
B079_SOURCE_HEAD_SHA = "311929ae166a368d078a25ab748fce7a4ef4d5da"
B079_SOURCE_MERGE_SHA = "2c8fa3d59ef88b5f6c8dc43074053b96862431d5"
ORIGINAL_CONSUMER_HEAD_SHA = "d0c1503becf26aec7a34924c48086ddcc1194951"
ORIGINAL_CONSUMER_MERGE_SHA = "b47c6c9e518cbb01d71e2116edea3a64cab9e8ef"
B080_SOURCE_HEAD_SHA = "c80fa7745e4bf514b9c9695ca9e6e0dfecbd5e74"
B080_SOURCE_MERGE_SHA = "72925fdb657329cf48e3eff2e8c8f819adb1b0f0"
B079_SOURCE_COMMITS = [
    "b5042c1c6530885e395fc9193de09121a14fbc81",
    B079_SOURCE_HEAD_SHA,
    B079_SOURCE_MERGE_SHA,
]
PR_COMMITS = [
    "9515152f768317b5a11a9973feb4d92279723b3e",
    "2921136cc9dfefa592ec26cdcbc6b14531779876",
    HEAD_SHA,
]
PR_FILES = [
    ".gitignore",
    "app/.dockerignore",
    "app/Dockerfile",
    "app/README.md",
    "app/cloudbuild.yaml",
    "app/docs/cloud-run-operations.md",
    "app/next.config.mjs",
    "app/package.json",
    "app/pnpm-workspace.yaml",
    "app/src/app/api/august-mvp/activity-truth/route.ts",
    "app/src/server/firebase/admin.ts",
    "app/tests/README.md",
    "app/tests/cloud-run-packaging.test.mjs",
]
B079_SOURCE_FILES = [
    "01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md",
    "03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md",
    "20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md",
    "20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md",
    "20-build-readiness/ZPE-BUILD-079_B078_CLOUD_RUN_PHASE_A_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md",
]
CONSUMER_FILES = [
    ".github/workflows/governance-pipeline.yml",
    ".github/workflows/zpe-command-runner.yml",
    "tools/zpe_b079_warning_acceptance.py",
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_pr_governance_summary.py",
    "tools/zpe_pr_run_context.py",
    "tools/zpe_reporting_fixture_check.py",
]
REPAIR_FILES = [
    ".github/workflows/governance-pipeline.yml",
    ".github/workflows/zpe-command-runner.yml",
    "tools/zpe_b079_warning_acceptance.py",
    "tools/zpe_pr_governance_summary.py",
    "tools/zpe_pr_run_context.py",
    "tools/zpe_reporting_fixture_check.py",
]
B080_SOURCE_FILES = [
    "01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md",
    "03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md",
    "20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md",
    "20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md",
    "20-build-readiness/ZPE-BUILD-080_B079_ACTIVATION_REPAIR_AUTHORIZATION_AMENDMENT.md",
]
CONSUMER_PR_NUMBER = 246
CONSUMER_PR_TITLE = "[codex] Add exact B079 PR #244 governance consumer"
CONSUMER_HEAD_BRANCH = "codex/b079-pr244-exact-governance-consumer"
CONSUMER_BASE_BRANCH = "main"
CONSUMER_EXPECTED_MERGED_BY = "jessevrable"
CONSUMER_WORKFLOW_PATH = ".github/workflows/zpe-command-runner.yml"
OWNER_ATTESTATION_MARKER = "<!-- ZPE_B079_OWNER_ATTESTATION -->"
B078_PATH = "20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md"
B079_PATH = "20-build-readiness/ZPE-BUILD-079_B078_CLOUD_RUN_PHASE_A_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md"
B080_PATH = "20-build-readiness/ZPE-BUILD-080_B079_ACTIVATION_REPAIR_AUTHORIZATION_AMENDMENT.md"
EXPECTED_WORKFLOW_PERMISSIONS = {
    "actions": "read",
    "contents": "read",
    "issues": "write",
    "pull-requests": "write",
}
EXPECTED_WARNINGS = {
    "governance_snapshot": "CAUTION",
    "governance_trends": "WATCH",
    "governance_history_report": "WATCH",
    "ai_packet": "CAUTION",
}
HISTORICAL_METRICS = {
    "inventory_entries": 147,
    "total_overlap_collisions": 117,
    "actionable_overlap_collisions": 99,
    "source_complexity_actionable_review_surface_count": 37,
    "retrieval_determinism_finding_count": 6,
}
HISTORICAL_RUN = {
    "run_number": 416,
    "workflow_run_id": 30837513098,
    "job_id": 91766205431,
}
COMPARISON_OPTIONS = {
    "change_summary": "B079 exact PR #244 current-base versus current-candidate comparison",
    "change_type": "PR_GOVERNANCE_VALIDATION",
    "fail_on_warning": True,
    "history": True,
    "target": B078_PATH,
}


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    try:
        value = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return {}
    return value if isinstance(value, dict) else {}


def write_json(path: Path, value: Mapping[str, object]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def normalize_path(value: object) -> str:
    return str(value or "").replace("\\", "/")


def normalized_list(value: object) -> List[str]:
    if not isinstance(value, list):
        return []
    return sorted({normalize_path(item) for item in value if str(item or "")})


def as_int(value: object, default: int = -1) -> int:
    try:
        return int(value)
    except Exception:
        return default


def read_markdown_status(path: Path) -> str:
    if not path.exists():
        return "UNKNOWN"
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        if line.startswith("STATUS:"):
            return line.split(":", 1)[1].strip() or "UNKNOWN"
    return "UNKNOWN"


def artifact_metrics(repo_root: Path) -> Dict[str, object]:
    base = repo_root / BASE_DIR
    snapshot = load_json(base / "latest_governance_snapshot.json")
    trends = load_json(base / "latest_governance_trends.json")
    history = load_json(base / "latest_governance_history_report.json")
    retrieval = load_json(base / "zpe_retrieval_determinism_report.json")
    route = load_json(base / "zpe_route_verification_report.json")
    preflight = load_json(base / "zpe_source_expansion_preflight_report.json")
    complexity = load_json(base / "zpe_source_complexity_report.json")
    mutation = load_json(base / "latest_mutation_plan.json")
    stale = load_json(base / "zpe_stale_route_report.json")
    pipeline = load_json(base / "latest_governance_pipeline_result.json")
    blast = mutation.get("mutation_blast_radius", {})
    if not isinstance(blast, dict):
        blast = {}
    warnings = pipeline.get("warning_gated_surfaces", [])
    warning_tuple: Dict[str, str] = {}
    if isinstance(warnings, list):
        for item in warnings:
            if isinstance(item, dict):
                warning_tuple[str(item.get("surface", ""))] = str(item.get("status", ""))
    return {
        "warning_tuple": warning_tuple,
        "inventory_entries": snapshot.get("inventory_entries", "UNKNOWN"),
        "total_overlap_collisions": snapshot.get("total_overlap_collisions", "UNKNOWN"),
        "actionable_overlap_collisions": snapshot.get("actionable_overlap_collisions", "UNKNOWN"),
        "source_complexity_actionable_review_surface_count": complexity.get("actionable_review_surface_count", "UNKNOWN"),
        "retrieval_determinism_status": retrieval.get("status", "UNKNOWN"),
        "retrieval_determinism_finding_count": retrieval.get("finding_count", "UNKNOWN"),
        "route_verification_status": route.get("status", "UNKNOWN"),
        "route_verification_finding_count": route.get("finding_count", "UNKNOWN"),
        "source_expansion_preflight_status": preflight.get("status", "UNKNOWN"),
        "source_expansion_preflight_finding_count": preflight.get("finding_count", "UNKNOWN"),
        "mutation_plan_blocking_surface_count": blast.get("blocking_surface_count", mutation.get("blocking_surface_count", "UNKNOWN")),
        "actionable_vocab_findings": snapshot.get("actionable_vocab_findings", "UNKNOWN"),
        "stale_route_review_finding_count": stale.get("review_finding_count", "UNKNOWN"),
        "aggregate_governance_status": pipeline.get("aggregate_governance_status", "UNKNOWN"),
        "fail_on_warning_enabled": pipeline.get("fail_on_warning_enabled", "UNKNOWN"),
        "warning_gating_caused_failure": pipeline.get("warning_gating_caused_failure", "UNKNOWN"),
        "exit_reason": pipeline.get("exit_reason", "UNKNOWN"),
        "blocking_surfaces": pipeline.get("blocking_surfaces", []),
        "accepted_warning_surfaces": pipeline.get("accepted_warning_surfaces", []),
        "snapshot_status": snapshot.get("status", "UNKNOWN"),
        "trend_status": trends.get("status", "UNKNOWN"),
        "history_report_status": history.get("status", "UNKNOWN"),
        "ai_packet_status": read_markdown_status(base / "latest_ai_packet.md"),
    }


def history_digest(repo_root: Path) -> str:
    digest = hashlib.sha256()
    history_root = repo_root / BASE_DIR / "history"
    paths = sorted(history_root.glob("*.json")) if history_root.exists() else []
    for path in paths:
        digest.update(path.name.encode("utf-8"))
        digest.update(b"\0")
        digest.update(path.read_bytes())
        digest.update(b"\0")
    return digest.hexdigest()


def tooling_digest(tool_root: Path) -> str:
    digest = hashlib.sha256()
    for relative in [
        "tools/zpe_b079_warning_acceptance.py",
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
    ]:
        path = tool_root / relative
        digest.update(relative.encode("utf-8"))
        digest.update(b"\0")
        if path.exists():
            digest.update(path.read_bytes())
        digest.update(b"\0")
    return digest.hexdigest()


def copy_context(source_root: Path, destination_root: Path) -> None:
    destination = destination_root / BASE_DIR
    destination.mkdir(parents=True, exist_ok=True)
    for relative in [CONTEXT_PATH, TARGET_REPORT_PATH]:
        source = source_root / relative
        if source.exists():
            shutil.copy2(source, destination_root / relative)


def run_raw_pipeline(tool_root: Path, subject_root: Path) -> Dict[str, object]:
    command = [
        sys.executable,
        str(tool_root / "tools" / "zpe_governance_pipeline.py"),
        "--repo-root",
        str(subject_root),
        "--target",
        B078_PATH,
        "--change-summary",
        str(COMPARISON_OPTIONS["change_summary"]),
        "--change-type",
        str(COMPARISON_OPTIONS["change_type"]),
        "--history",
        "--fail-on-warning",
        "--disable-b079-acceptance",
    ]
    completed = subprocess.run(command, cwd=tool_root, text=True, capture_output=True, check=False)
    metrics = artifact_metrics(subject_root)
    expected_warning_gate = (
        completed.returncode == 2
        and metrics.get("aggregate_governance_status") == "BLOCKED"
        and metrics.get("warning_gating_caused_failure") is True
        and metrics.get("exit_reason") == "warning_gating_blocked"
        and metrics.get("blocking_surfaces") == []
    )
    return {
        "command": command,
        "returncode": completed.returncode,
        "expected_warning_gate": expected_warning_gate,
        "metrics": metrics,
        "stderr_tail": completed.stderr[-2000:],
        "stdout_tail": completed.stdout[-2000:],
    }


def comparison_metrics_equal(base: Mapping[str, object], candidate: Mapping[str, object]) -> bool:
    keys = [
        "warning_tuple",
        "inventory_entries",
        "total_overlap_collisions",
        "actionable_overlap_collisions",
        "source_complexity_actionable_review_surface_count",
        "retrieval_determinism_status",
        "retrieval_determinism_finding_count",
        "route_verification_status",
        "route_verification_finding_count",
        "source_expansion_preflight_status",
        "source_expansion_preflight_finding_count",
        "mutation_plan_blocking_surface_count",
        "actionable_vocab_findings",
        "stale_route_review_finding_count",
    ]
    return all(base.get(key) == candidate.get(key) for key in keys)


def build_comparison(tool_root: Path, base_root: Path, candidate_root: Path, context_root: Path) -> Dict[str, object]:
    context = load_json(context_root / CONTEXT_PATH)
    base_history_digest = history_digest(base_root)
    candidate_history_digest = history_digest(candidate_root)
    current_tooling_digest = tooling_digest(tool_root)
    copy_context(context_root, base_root)
    copy_context(context_root, candidate_root)
    base_run = run_raw_pipeline(tool_root, base_root)
    candidate_run = run_raw_pipeline(tool_root, candidate_root)
    base_metrics = base_run["metrics"] if isinstance(base_run.get("metrics"), dict) else {}
    candidate_metrics = candidate_run["metrics"] if isinstance(candidate_run.get("metrics"), dict) else {}
    payload: Dict[str, object] = {
        "report_id": "ZPE_B079_CURRENT_BASE_CANDIDATE_COMPARISON",
        "authority_limit": "GENERATED_REVIEW_EVIDENCE_NOT_APPROVAL",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "case_id": CASE_ID,
        "acceptance_rule": ACCEPTANCE_RULE,
        "current_base_sha": context.get("current_base_sha", ""),
        "candidate_sha": context.get("candidate_sha", ""),
        "head_sha": context.get("head_sha", ""),
        "merge_base_sha": context.get("merge_base_sha", ""),
        "tooling_digest": current_tooling_digest,
        "base_tooling_digest": current_tooling_digest,
        "candidate_tooling_digest": current_tooling_digest,
        "base_history_digest": base_history_digest,
        "candidate_history_digest": candidate_history_digest,
        "options": COMPARISON_OPTIONS,
        "base_run": base_run,
        "candidate_run": candidate_run,
        "metrics_equal": comparison_metrics_equal(base_metrics, candidate_metrics),
        "warning_tuple_equal": base_metrics.get("warning_tuple") == candidate_metrics.get("warning_tuple"),
        "base_warning_tuple": base_metrics.get("warning_tuple", {}),
        "candidate_warning_tuple": candidate_metrics.get("warning_tuple", {}),
        "base_metrics": base_metrics,
        "candidate_metrics": candidate_metrics,
    }
    write_json(context_root / COMPARISON_PATH, payload)
    return payload


def workflow_permissions(path: Path) -> Dict[str, str]:
    if not path.exists():
        return {}
    permissions: Dict[str, str] = {}
    in_permissions = False
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        if line == "permissions:":
            in_permissions = True
            continue
        if not in_permissions:
            continue
        if line and not line.startswith(" "):
            break
        stripped = line.strip()
        if not stripped or ":" not in stripped:
            continue
        key, value = stripped.split(":", 1)
        permissions[key.strip()] = value.strip()
    return permissions


def workflow_permissions_match(repo_root: Path, failures: List[str]) -> None:
    for relative in [
        ".github/workflows/governance-pipeline.yml",
        ".github/workflows/zpe-command-runner.yml",
    ]:
        actual = workflow_permissions(repo_root / relative)
        if actual != EXPECTED_WORKFLOW_PERMISSIONS:
            failures.append(f"B080 least-privilege workflow permissions mismatch: {relative}.")


def source_contracts_match(repo_root: Path, failures: List[str]) -> None:
    b078 = repo_root / B078_PATH
    b079 = repo_root / B079_PATH
    if not b078.exists() or "STATUS: ACTIVE" not in b078.read_text(encoding="utf-8-sig"):
        failures.append("B078 is missing or not ACTIVE.")
    if not b079.exists():
        failures.append("B079 source is missing.")
        return
    text = b079.read_text(encoding="utf-8-sig")
    required = [
        "STATUS: ACTIVE",
        "VERSION: 0.2",
        CASE_ID,
        EVIDENCE_BASE_SHA,
        HEAD_SHA,
        "30837513098",
        "91766205431",
        "inventory `147`",
        "overlaps `117`/`99`",
        "complexity `37`",
        "retrieval `REVIEW`/`6`",
    ]
    if any(value not in text for value in required):
        failures.append("B079 immutable source evidence is missing or drifted.")
    b080 = repo_root / B080_PATH
    if not b080.exists():
        failures.append("B080 activation-repair authorization is missing.")
    else:
        b080_text = b080.read_text(encoding="utf-8-sig")
        b080_required = [
            "STATUS: ACTIVE",
            "VERSION: 0.1",
            ORIGINAL_CONSUMER_MERGE_SHA,
            "Add only `actions: read`",
            "consumer_merge_sha=<EXACT_FINAL_ACTIVATION_REPAIR_MERGE_SHA>",
        ]
        if any(value not in b080_text for value in b080_required):
            failures.append("B080 activation-repair source evidence is missing or drifted.")
    workflow_permissions_match(repo_root, failures)


def advancement_matches(context: Mapping[str, object], failures: List[str]) -> None:
    current_base = str(context.get("current_base_sha", ""))
    if context.get("current_base_descends_from_evidence_base") is not True:
        failures.append("Current main does not descend from the evidence base.")
    effective_files = normalized_list(context.get("current_base_advancement_files", []))
    provenance = context.get("consumer_provenance", {})
    repair_merge = str(provenance.get("merge_commit_sha", "")) if isinstance(provenance, dict) else ""
    first_parent = context.get("current_base_first_parent_commits", [])
    expected_first_parent = [
        B079_SOURCE_MERGE_SHA,
        ORIGINAL_CONSUMER_MERGE_SHA,
        B080_SOURCE_MERGE_SHA,
        repair_merge,
    ]
    if not repair_merge or current_base != repair_merge:
        failures.append("Current main is not the exact final activation-repair merge.")
    if not isinstance(first_parent, list) or first_parent != expected_first_parent:
        failures.append("Current main does not have the exact B080 four-merge first-parent progression.")
    post_b079_expected = sorted(set(CONSUMER_FILES) | set(B080_SOURCE_FILES) | set(REPAIR_FILES))
    if normalized_list(context.get("consumer_advancement_files", [])) != post_b079_expected:
        failures.append("Post-B079 advancement files are not the exact consumer, B080, and repair set.")
    expected_effective = sorted(set(B079_SOURCE_FILES) | set(CONSUMER_FILES) | set(B080_SOURCE_FILES) | set(REPAIR_FILES))
    if effective_files != expected_effective:
        failures.append("Authorized current-main effective file span contains unrelated changes.")


def consumer_provenance_matches(context: Mapping[str, object], failures: List[str]) -> None:
    provenance = context.get("consumer_provenance", {})
    if not isinstance(provenance, dict) or not provenance:
        failures.append("Verified B080 activation-repair lineage provenance is missing.")
        return
    top_level_exact = {
        "status": "VERIFIED",
        "repo": "jessevrable/zpe-system",
        "pr_state": "MERGED",
        "base_ref": CONSUMER_BASE_BRANCH,
        "merged_by": CONSUMER_EXPECTED_MERGED_BY,
        "current_main_equals_merge_commit": True,
        "no_later_main_advancement": True,
        "final_head_is_last_pr_commit": True,
        "reviewed_head_represented": True,
        "effective_diff_matches_pr": True,
        "repair_candidate_count": 1,
    }
    for key, expected in top_level_exact.items():
        if provenance.get(key) != expected:
            failures.append(f"Activation-repair lineage provenance mismatch: {key}.")
    steps = provenance.get("steps", {})
    if not isinstance(steps, dict):
        failures.append("Activation-repair lineage steps are missing.")
        return
    expected_steps = {
        "b079_source": (245, "[codex] Add B079 exact PR #244 warning-evidence route", "codex/b079-pr244-warning-evidence-route", B079_SOURCE_HEAD_SHA, B079_SOURCE_MERGE_SHA, B079_SOURCE_FILES),
        "original_consumer": (CONSUMER_PR_NUMBER, CONSUMER_PR_TITLE, CONSUMER_HEAD_BRANCH, ORIGINAL_CONSUMER_HEAD_SHA, ORIGINAL_CONSUMER_MERGE_SHA, CONSUMER_FILES),
        "b080_source": (247, "[codex] Add B080 activation-repair authorization", "codex/b080-b079-activation-repair-authorization", B080_SOURCE_HEAD_SHA, B080_SOURCE_MERGE_SHA, B080_SOURCE_FILES),
    }
    for label, (number, title, branch, head, merge, files) in expected_steps.items():
        step = steps.get(label, {})
        exact = {
            "status": "VERIFIED",
            "repo": "jessevrable/zpe-system",
            "pr_number": number,
            "pr_title": title,
            "pr_state": "MERGED",
            "base_ref": "main",
            "head_ref": branch,
            "final_head_sha": head,
            "merge_commit_sha": merge,
            "merged_by": "jessevrable",
            "final_head_is_last_pr_commit": True,
            "reviewed_head_represented": True,
            "effective_diff_matches_pr": True,
        }
        if not isinstance(step, dict):
            failures.append(f"Activation-repair lineage step is missing: {label}.")
            continue
        for key, expected in exact.items():
            if step.get(key) != expected:
                failures.append(f"Activation-repair lineage mismatch for {label}: {key}.")
        if normalized_list(step.get("changed_files", [])) != sorted(files):
            failures.append(f"Activation-repair lineage GitHub files mismatch for {label}.")
        if normalized_list(step.get("effective_changed_files", [])) != sorted(files):
            failures.append(f"Activation-repair lineage effective files mismatch for {label}.")
    repair = steps.get("final_repair", {})
    repair_exact = {
        "status": "VERIFIED",
        "repo": "jessevrable/zpe-system",
        "pr_state": "MERGED",
        "base_ref": "main",
        "merged_by": "jessevrable",
        "merge_commit_sha": context.get("current_base_sha"),
        "current_main_equals_merge_commit": True,
        "no_later_main_advancement": True,
        "final_head_is_last_pr_commit": True,
        "reviewed_head_represented": True,
        "effective_diff_matches_pr": True,
    }
    if not isinstance(repair, dict):
        failures.append("Final activation-repair PR provenance is missing.")
    else:
        for key, expected in repair_exact.items():
            if repair.get(key) != expected:
                failures.append(f"Final activation-repair provenance mismatch: {key}.")
        if as_int(repair.get("pr_number"), 0) <= 0 or not str(repair.get("pr_title", "")) or not str(repair.get("head_ref", "")):
            failures.append("Final activation-repair PR identity is missing.")
        if len(str(repair.get("final_head_sha", ""))) != 40 or not str(repair.get("merged_at", "")):
            failures.append("Final activation-repair head or merge timestamp is missing.")
        if normalized_list(repair.get("changed_files", [])) != sorted(REPAIR_FILES):
            failures.append("Final activation-repair GitHub changed files are not the exact repair set.")
        if normalized_list(repair.get("effective_changed_files", [])) != sorted(REPAIR_FILES):
            failures.append("Final activation-repair effective diff is not the exact repair set.")
    validation = steps.get("original_consumer", {}).get("validation_evidence", {}) if isinstance(steps.get("original_consumer", {}), dict) else {}
    if not isinstance(validation, dict) or validation.get("status") != "VERIFIED":
        failures.append("Real branch PR_AUTO validation evidence for the final PR #246 head is missing or invalid.")
    else:
        validation_exact = {
            "workflow_name": "ZPE Command Runner",
            "workflow_event": "workflow_dispatch",
            "workflow_path": CONSUMER_WORKFLOW_PATH,
            "workflow_head_branch": CONSUMER_HEAD_BRANCH,
            "workflow_head_sha": ORIGINAL_CONSUMER_HEAD_SHA,
            "checkout_step_result": "success",
            "fetch_step_result": "success",
            "worktree_step_result": "success",
            "context_step_result": "success",
            "evidence_collection_step_result": "success",
            "summary_step_result": "success",
            "summary_post_step_result": "success",
            "artifact_upload_step_result": "success",
        }
        for key, expected in validation_exact.items():
            if validation.get(key) != expected:
                failures.append(f"Real branch PR_AUTO validation evidence mismatch: {key}.")
        if as_int(validation.get("workflow_run_id"), 0) <= 0:
            failures.append("Real branch PR_AUTO validation run ID is missing.")
        if validation.get("pipeline_step_result") not in {"success", "failure"}:
            failures.append("Real branch PR_AUTO pipeline step did not execute to a recorded conclusion.")


def owner_attestation_matches(context: Mapping[str, object], failures: List[str]) -> None:
    attestation = context.get("owner_attestation", {})
    if not isinstance(attestation, dict) or not attestation:
        failures.append("Current PR #244 owner attestation is missing.")
        return
    exact = {
        "status": "VERIFIED",
        "marker": OWNER_ATTESTATION_MARKER,
        "author": "jessevrable",
        "case_id": CASE_ID,
        "repository": "jessevrable/zpe-system",
        "pr_number": 244,
        "pr_head_sha": HEAD_SHA,
        "consumer_merge_sha": context.get("current_base_sha"),
        "no_cloud_resource_mutation": True,
        "no_deployment": True,
        "no_phase_b": True,
        "no_new_independent_b078_blocker": True,
        "created_after_consumer_merge": True,
        "created_after_repair_merge": True,
    }
    for key, expected in exact.items():
        if attestation.get(key) != expected:
            failures.append(f"Current PR #244 owner attestation mismatch: {key}.")
    if not str(attestation.get("created_at", "")):
        failures.append("Current PR #244 owner attestation timestamp is missing.")
    if not str(attestation.get("comment_url", "")):
        failures.append("Current PR #244 owner attestation comment URL is missing.")


def context_matches(context: Mapping[str, object], failures: List[str]) -> None:
    exact_values = {
        "repo": "jessevrable/zpe-system",
        "pr_number": 244,
        "pr_title": "[codex] Implement B078 Cloud Run Phase A",
        "pr_state": "OPEN",
        "pr_is_draft": True,
        "pr_mergeable": "MERGEABLE",
        "base_ref": "main",
        "head_ref": "codex/current-main-cloud-run-continuous-hosting",
        "head_sha": HEAD_SHA,
        "merge_base_sha": EVIDENCE_BASE_SHA,
        "resolved_target": B078_PATH,
        "target_selection_reason": "CHANGED_FILE_RELATED_ACTIVE_SOURCE_DOCUMENT",
        "changed_file_count": 13,
        "active_source_document_count": 0,
        "related_active_source_document_count": 1,
        "identity_evidence_source": "VERIFIED_GITHUB_PR_CONTEXT",
        "implementation_scope": "B078_CLOUD_RUN_PHASE_A",
        "b078_status": "ACTIVE",
    }
    for key, expected in exact_values.items():
        if context.get(key) != expected:
            failures.append(f"PR context mismatch: {key}.")
    if context.get("current_base_sha") != context.get("observed_main_sha"):
        failures.append("Current base is not the observed current main tip.")
    if normalized_list(context.get("changed_files", [])) != sorted(PR_FILES):
        failures.append("Merge-base-aware PR changed-file set is not the exact 13 files.")
    if [str(value) for value in context.get("commit_shas", [])] != PR_COMMITS:
        failures.append("PR commit set is not the exact three commits.")
    run_mode = str(context.get("run_mode", ""))
    if run_mode not in {"PR_AUTO", "PR_EVENT"}:
        failures.append("B079 requires verified PR_EVENT or PR_AUTO identity evidence.")
    if run_mode == "PR_AUTO" and context.get("head_checkout_matches") is not True:
        failures.append("PR_AUTO head checkout does not match the exact PR head.")
    if run_mode == "PR_AUTO" and context.get("tooling_source_sha") != context.get("current_base_sha"):
        failures.append("PR_AUTO did not execute consumer tooling from current main.")
    if run_mode == "PR_EVENT" and context.get("candidate_checkout_matches") is not True:
        failures.append("Normal PR checkout does not match the current merge candidate.")
    if run_mode == "PR_EVENT" and context.get("tooling_source_sha") != context.get("candidate_sha"):
        failures.append("Normal PR workflow did not execute tooling from the current merge candidate.")
    validation = context.get("focused_validation", {})
    expected_historical_validation = {
        "status": "PASSED",
        "evidence_classification": "IMMUTABLE_HISTORICAL_PROVENANCE",
        "head_sha": HEAD_SHA,
        "run_number": HISTORICAL_RUN["run_number"],
        "workflow_run_id": HISTORICAL_RUN["workflow_run_id"],
        "job_id": HISTORICAL_RUN["job_id"],
    }
    if not isinstance(validation, dict) or any(validation.get(key) != value for key, value in expected_historical_validation.items()):
        failures.append("Immutable historical focused B078 validation provenance is missing or drifted.")
    if context.get("cloud_resource_mutation_count") != 0 or context.get("deployment_count") != 0:
        failures.append("Cloud mutation or deployment evidence is nonzero or unknown.")
    if context.get("phase_b_started") is not False:
        failures.append("Phase B state is true or unknown.")
    blockers = context.get("independent_b078_blockers", [])
    if blockers != []:
        failures.append("Independent B078 blocker evidence is nonempty or unknown.")
    consumer_provenance_matches(context, failures)
    owner_attestation_matches(context, failures)
    advancement_matches(context, failures)


def status_matches(status: Mapping[str, object], failures: List[str]) -> None:
    expected = {
        "snapshot_status": "CAUTION",
        "trend_status": "WATCH",
        "history_report_status": "WATCH",
        "ai_packet_status": "CAUTION",
        "route_verification_status": "VERIFIED",
        "route_verification_finding_count": 0,
        "source_expansion_preflight_status": "READY",
        "source_expansion_preflight_finding_count": 0,
        "mutation_plan_blocking_surface_count": 0,
        "actionable_vocab_findings": 0,
        "stale_route_review_finding_count": 0,
        "changed_file_primary_target": B078_PATH,
        "changed_file_target_selection_reason": "CHANGED_FILE_RELATED_ACTIVE_SOURCE_DOCUMENT",
        "changed_file_active_source_document_count": 0,
        "changed_file_related_active_source_document_count": 1,
    }
    for key, value in expected.items():
        if status.get(key) != value:
            failures.append(f"Live candidate governance mismatch: {key}.")
    if normalized_list(status.get("changed_files", [])) != sorted(PR_FILES):
        failures.append("Live candidate governance changed-file set drifted.")
    if status.get("preexisting_accepted_warning_surfaces", []) != []:
        failures.append("A warning surface was already accepted through another route.")


def comparison_matches(context: Mapping[str, object], comparison: Mapping[str, object], failures: List[str]) -> None:
    exact = {
        "case_id": CASE_ID,
        "acceptance_rule": ACCEPTANCE_RULE,
        "current_base_sha": context.get("current_base_sha"),
        "candidate_sha": context.get("candidate_sha"),
        "head_sha": HEAD_SHA,
        "merge_base_sha": EVIDENCE_BASE_SHA,
        "metrics_equal": True,
        "warning_tuple_equal": True,
    }
    for key, value in exact.items():
        if comparison.get(key) != value:
            failures.append(f"Base/candidate comparison mismatch: {key}.")
    if comparison.get("options") != COMPARISON_OPTIONS:
        failures.append("Base/candidate comparison options drifted.")
    if not comparison.get("tooling_digest") or comparison.get("base_tooling_digest") != comparison.get("candidate_tooling_digest"):
        failures.append("Base and candidate did not use the same current tooling.")
    if comparison.get("base_history_digest") != comparison.get("candidate_history_digest"):
        failures.append("Base and candidate did not use the same history inputs.")
    for side in ["base_run", "candidate_run"]:
        run = comparison.get(side, {})
        if not isinstance(run, dict) or run.get("expected_warning_gate") is not True:
            failures.append(f"{side} did not fail only through the expected warning gate.")
    for side in ["base_metrics", "candidate_metrics"]:
        metrics = comparison.get(side, {})
        if not isinstance(metrics, dict):
            failures.append(f"{side} is missing.")
            continue
        if metrics.get("warning_tuple") != EXPECTED_WARNINGS:
            failures.append(f"{side} warning tuple is not exact.")
        clean = {
            "route_verification_status": "VERIFIED",
            "route_verification_finding_count": 0,
            "source_expansion_preflight_status": "READY",
            "source_expansion_preflight_finding_count": 0,
            "mutation_plan_blocking_surface_count": 0,
            "actionable_vocab_findings": 0,
            "stale_route_review_finding_count": 0,
            "aggregate_governance_status": "BLOCKED",
            "fail_on_warning_enabled": True,
            "warning_gating_caused_failure": True,
            "exit_reason": "warning_gating_blocked",
            "blocking_surfaces": [],
            "accepted_warning_surfaces": [],
        }
        for key, value in clean.items():
            if metrics.get(key) != value:
                failures.append(f"{side} contains a blocker or required clean-surface mismatch: {key}.")
    base_metrics = comparison.get("base_metrics", {})
    candidate_metrics = comparison.get("candidate_metrics", {})
    if not isinstance(base_metrics, dict) or not isinstance(candidate_metrics, dict) or not comparison_metrics_equal(base_metrics, candidate_metrics):
        failures.append("Current candidate governance metrics differ from current base.")


def evaluate_b079_acceptance(
    status: Mapping[str, object],
    args: object,
    repo_root: Path,
    context: Mapping[str, object] | None = None,
    comparison: Mapping[str, object] | None = None,
) -> Dict[str, object]:
    context_value = dict(context) if context is not None else load_json(repo_root / CONTEXT_PATH)
    comparison_value = dict(comparison) if comparison is not None else load_json(repo_root / COMPARISON_PATH)
    applicable = (
        as_int(context_value.get("pr_number"), 0) == 244
        or str(context_value.get("head_sha", "")) == HEAD_SHA
        or str(getattr(args, "target", "")) == B078_PATH and bool(comparison_value)
    )
    failures: List[str] = []
    if not applicable:
        return {
            "applicable": False,
            "applied": False,
            "case_id": CASE_ID,
            "acceptance_rule": ACCEPTANCE_RULE,
            "failures": [],
        }
    source_contracts_match(repo_root, failures)
    if not context_value:
        failures.append("Verified PR run context is missing.")
    else:
        context_matches(context_value, failures)
    status_matches(status, failures)
    if not comparison_value:
        failures.append("Current-base/current-candidate comparison evidence is missing.")
    else:
        comparison_matches(context_value, comparison_value, failures)
    return {
        "applicable": True,
        "applied": not failures,
        "case_id": CASE_ID,
        "acceptance_rule": ACCEPTANCE_RULE,
        "acceptance_effect": ACCEPTANCE_EFFECT,
        "authority_limit": "REVIEW_EVIDENCE_ONLY_NOT_APPROVAL",
        "failures": failures,
        "historical_evidence": {
            "base_sha": EVIDENCE_BASE_SHA,
            "head_sha": HEAD_SHA,
            "run": HISTORICAL_RUN,
            "metrics": HISTORICAL_METRICS,
            "warning_tuple": EXPECTED_WARNINGS,
        },
        "live_evidence": {
            "current_base_sha": context_value.get("current_base_sha", ""),
            "candidate_sha": context_value.get("candidate_sha", ""),
            "merge_base_sha": context_value.get("merge_base_sha", ""),
            "head_sha": context_value.get("head_sha", ""),
            "advancement_commits": context_value.get("current_base_advancement_commits", []),
            "advancement_files": context_value.get("current_base_advancement_files", []),
            "consumer_advancement_files": context_value.get("consumer_advancement_files", []),
            "first_parent_merges": context_value.get("current_base_first_parent_commits", []),
            "base_metrics": comparison_value.get("base_metrics", {}),
            "candidate_metrics": comparison_value.get("candidate_metrics", {}),
            "tooling_digest": comparison_value.get("tooling_digest", ""),
            "history_digest": comparison_value.get("base_history_digest", ""),
            "consumer_provenance": context_value.get("consumer_provenance", {}),
            "owner_attestation": context_value.get("owner_attestation", {}),
            "focused_validation": context_value.get("focused_validation", {}),
        },
        "non_mutation_evidence": {
            "cloud_resource_mutation_count": context_value.get("cloud_resource_mutation_count", "UNKNOWN"),
            "deployment_count": context_value.get("deployment_count", "UNKNOWN"),
            "phase_b_started": context_value.get("phase_b_started", "UNKNOWN"),
            "independent_b078_blockers": context_value.get("independent_b078_blockers", "UNKNOWN"),
            "evidence_source": "LATEST_VERIFIED_PR_244_OWNER_ATTESTATION",
            "generated_artifact_committed": False,
        },
        "human_review_required": True,
    }


def accepted_warning_records(decision: Mapping[str, object]) -> List[Dict[str, str]]:
    if decision.get("applied") is not True:
        return []
    reason = (
        "Accepted as visible review evidence only under ZPE-BUILD-079 for the exact unchanged "
        "B078 PR #244 Phase A case; not approval, warning suppression, merge authority, deployment authority, or Phase B authority."
    )
    return [
        {
            "surface": surface,
            "status": status,
            "reason": reason,
            "acceptance_rule": ACCEPTANCE_RULE,
            "acceptance_case": CASE_ID,
            "acceptance_effect": ACCEPTANCE_EFFECT,
            "approval_limit": "NOT_SOURCE_NOT_IMPLEMENTATION_NOT_PR_READINESS_NOT_MERGE_NOT_DEPLOYMENT_NOT_PHASE_B_APPROVAL",
        }
        for surface, status in EXPECTED_WARNINGS.items()
    ]


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate exact B079 current-base/current-candidate comparison evidence.")
    subparsers = parser.add_subparsers(dest="command", required=True)
    compare = subparsers.add_parser("compare")
    compare.add_argument("--tool-root", required=True)
    compare.add_argument("--base-root", required=True)
    compare.add_argument("--candidate-root", required=True)
    compare.add_argument("--context-root", required=True)
    args = parser.parse_args(list(argv))
    if args.command == "compare":
        payload = build_comparison(
            Path(args.tool_root).resolve(),
            Path(args.base_root).resolve(),
            Path(args.candidate_root).resolve(),
            Path(args.context_root).resolve(),
        )
        print(f"Wrote B079 base/candidate comparison: {Path(args.context_root).resolve() / COMPARISON_PATH}")
        print(f"- Warning tuple equal: {payload['warning_tuple_equal']}")
        print(f"- Governance metrics equal: {payload['metrics_equal']}")
        return 0 if payload["warning_tuple_equal"] and payload["metrics_equal"] else 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
