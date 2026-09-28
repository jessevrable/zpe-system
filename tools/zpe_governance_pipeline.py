#!/usr/bin/env python3
"""Run the ZPE repository governance pipeline in the correct order.

Generated outputs are validation evidence only. This tool does not approve
source changes, authorize merge, rewrite source documents, auto-fix findings, or
replace human review.
"""

from __future__ import annotations

import argparse
import copy
import json
import shlex
import subprocess
import sys
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Sequence

sys.path.insert(0, str(Path(__file__).resolve().parent))

from zpe_changed_file_targets import changed_files_from_git, select_targets  # noqa: E402
from zpe_b079_warning_acceptance import (  # noqa: E402
    accepted_warning_records as b079_accepted_warning_records,
    evaluate_b079_acceptance,
)
from zpe_b081_warning_acceptance import (  # noqa: E402
    accepted_warning_records as b081_accepted_warning_records,
    evaluate_b081_acceptance,
)

BASE_DIR = Path("80-generated-inventory")

ACCEPTED_HISTORY_WATCH_RISK_NOTES = {
    "Inventory grew by more than ten source entries across the history window.",
    "Route impact surface grew by more than fifteen entries across the history window.",
}

PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET = "20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md"
PLACEHOLDER_TARGETING_ACCEPTANCE_SUMMARY = "Harden placeholder scaffold governance target selection"
PLACEHOLDER_TARGETING_ACCEPTANCE_FILES = {
    "20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md",
    "tools/zpe_changed_file_targets.py",
    "tools/zpe_reporting_fixture_check.py",
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_pr_governance_summary.py",
}
PLACEHOLDER_TARGETING_ACCEPTANCE_RULE = "PLACEHOLDER_TARGETING_WARNING_ACCEPTANCE_IS_EXACT_SCOPE_ONLY"

PR_101_PLACEHOLDER_SCAFFOLD_FILES = [
    "app/.gitkeep",
    "app/README.md",
    "app/docs/README.md",
    "app/tests/README.md",
]
PLACEHOLDER_SCAFFOLD_TARGET = "20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md"
PLACEHOLDER_SCAFFOLD_REASON = "PLACEHOLDER_SCAFFOLD_AUTHORIZED_BY_B011"
PLACEHOLDER_SCAFFOLD_ACCEPTANCE_LOCAL_SUMMARY = "Validate first product placeholder scaffold boundary before scaffold execution"
PLACEHOLDER_SCAFFOLD_ACCEPTANCE_CI_SUMMARY = "PR governance validation for Add first product placeholder scaffold"
PLACEHOLDER_SCAFFOLD_ACCEPTANCE_RULE = "PLACEHOLDER_SCAFFOLD_WARNING_ACCEPTANCE_IS_EXACT_SCOPE_ONLY"
B011_APP_README_HYGIENE_ACCEPTANCE_SUMMARY = "PR governance validation for Align app README with current src boundary"
B011_APP_README_HYGIENE_ACCEPTANCE_RULE = "B011_APP_README_HYGIENE_SCAFFOLD_BOUNDARY_WATCH_REVIEW_EVIDENCE"
B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_TARGET = "20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md"
B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_SUMMARY = "Add B011 app README hygiene governance acceptance"
B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_RULE = "B011_APP_README_HYGIENE_TOOLING_SUPPORT_WARNING_ACCEPTANCE_IS_EXACT_SCOPE_ONLY"
B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_FILES = {
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_reporting_fixture_check.py",
    B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_TARGET,
}

B028_ACCEPTANCE_TARGET = "README.md"
B028_ACCEPTANCE_SOURCE_PATH = "20-build-readiness/ZPE-BUILD-028_B027_APP_ARTIFACT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md"
B028_ACCEPTANCE_SUMMARY = "PR governance validation for [codex] Add B027 static read model representation"
B028_ACCEPTANCE_RULE = "ZPE-BUILD-028"
B028_ACCEPTANCE_CHANGED_FILES = ["app/src/roster-rep-status/boundary.ts"]
B028_ACCEPTANCE_WARNING_STATUSES = {
    "governance_snapshot": "CAUTION",
    "governance_trends": "WATCH",
    "governance_history_report": "WATCH",
    "ai_packet": "CAUTION",
}
B028_ACCEPTANCE_EFFECT = (
    "Accepted as source-only review evidence under ZPE-BUILD-028; not approval "
    "to merge, mark ready, expand scope, suppress warnings, or bypass governance."
)

PIPELINE_HARDENING_ACCEPTANCE_TARGET = "20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md"
PIPELINE_HARDENING_ACCEPTANCE_SUMMARY = "PR governance validation for Accept narrow placeholder scaffold warning surface"
PIPELINE_HARDENING_ACCEPTANCE_RULE = "PLACEHOLDER_SCAFFOLD_WARNING_ACCEPTANCE_PIPELINE_HARDENING_IS_EXACT_SCOPE_ONLY"
PIPELINE_HARDENING_ACCEPTANCE_FILES = {
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_reporting_fixture_check.py",
    PIPELINE_HARDENING_ACCEPTANCE_TARGET,
}

SOURCE_EXPANSION_CHANGE_TYPES = {
    "SOURCE_DOCUMENT_CREATION",
    "SOURCE_DOCUMENT_MODIFICATION",
    "SOURCE_EXPANSION",
    "RAPID_ARCHITECTURE_SOURCE_EXPANSION",
}

PR_REVIEW_CHANGE_TYPES = {
    "PR_GOVERNANCE_VALIDATION",
    "MANUAL_COMMAND_RUNNER_GOVERNANCE_VALIDATION",
}

ARTIFACTS = {
    "inventory": BASE_DIR / "zpe_source_inventory.json",
    "source_expansion_preflight": BASE_DIR / "zpe_source_expansion_preflight_report.json",
    "authority_boundary": BASE_DIR / "zpe_authority_boundary_report.json",
    "overlap": BASE_DIR / "zpe_overlap_report.json",
    "vocab": BASE_DIR / "zpe_vocab_report.json",
    "review_lifecycle": BASE_DIR / "zpe_review_lifecycle_report.json",
    "route_impact": BASE_DIR / "zpe_route_impact_report.json",
    "route_verification": BASE_DIR / "zpe_route_verification_report.json",
    "retrieval_neighborhood": BASE_DIR / "latest_retrieval_neighborhood.json",
    "retrieval_determinism": BASE_DIR / "zpe_retrieval_determinism_report.json",
    "governance_snapshot": BASE_DIR / "latest_governance_snapshot.json",
    "governance_trends": BASE_DIR / "latest_governance_trends.json",
    "governance_history_report_json": BASE_DIR / "latest_governance_history_report.json",
    "governance_history_report_md": BASE_DIR / "latest_governance_history_report.md",
    "mutation_plan": BASE_DIR / "latest_mutation_plan.json",
    "stale_route": BASE_DIR / "zpe_stale_route_report.json",
    "source_complexity": BASE_DIR / "zpe_source_complexity_report.json",
    "complexity_action_packet": BASE_DIR / "latest_complexity_action_packet.md",
    "ai_packet": BASE_DIR / "latest_ai_packet.md",
    "governance_dashboard": BASE_DIR / "latest_governance_dashboard.md",
    "governance_pipeline_result": BASE_DIR / "latest_governance_pipeline_result.json",
    "changed_file_targets": BASE_DIR / "latest_changed_file_targets.json",
    "pr_run_context": BASE_DIR / "latest_pr_run_context.json",
}


@dataclass(frozen=True)
class PipelineStep:
    name: str
    command: Sequence[str]
    artifact_keys: Sequence[str]
    required: bool = True


@dataclass(frozen=True)
class StepResult:
    name: str
    command: Sequence[str]
    returncode: int
    stdout: str
    stderr: str
    skipped: bool = False


def command_text(command: Sequence[str]) -> str:
    return shlex.join([str(part) for part in command])


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def artifact_summary(repo_root: Path) -> List[Dict[str, object]]:
    return [
        {"name": name, "path": str(path), "exists": (repo_root / path).exists()}
        for name, path in ARTIFACTS.items()
    ]


def mutation_plan_blocking_surface_count(repo_root: Path) -> object:
    mutation_plan = load_json(repo_root / ARTIFACTS["mutation_plan"])
    blast_radius = mutation_plan.get("mutation_blast_radius")
    if isinstance(blast_radius, dict):
        return blast_radius.get("blocking_surface_count", "UNKNOWN")
    return mutation_plan.get("blocking_surface_count", "UNKNOWN")


def load_or_infer_changed_file_targets(repo_root: Path) -> Dict[str, object]:
    changed_file_targets = load_json(repo_root / ARTIFACTS["changed_file_targets"])
    changed_files = changed_file_targets.get("changed_files", [])
    if isinstance(changed_files, list) and changed_files:
        return changed_file_targets

    inferred_changed_files = changed_files_from_git(repo_root, "origin/main", "HEAD")
    if not inferred_changed_files:
        return changed_file_targets

    inferred_report = select_targets(repo_root, inferred_changed_files)
    inferred_report["inferred_for_pipeline_status_only"] = True
    inferred_report["inferred_base_ref"] = "origin/main"
    inferred_report["inferred_head_ref"] = "HEAD"
    return inferred_report


def placeholder_targeting_regression_status(repo_root: Path) -> Dict[str, object]:
    positive_report = select_targets(repo_root, PR_101_PLACEHOLDER_SCAFFOLD_FILES)
    positive_passed = (
        positive_report.get("primary_target") == PLACEHOLDER_SCAFFOLD_TARGET
        and positive_report.get("target_selection_reason") == PLACEHOLDER_SCAFFOLD_REASON
    )
    negative_cases = {
        "app/src/README.md": ["app/src/README.md"],
        "app/src/index.ts": ["app/src/index.ts"],
        "package.json": ["package.json"],
        "placeholder files plus package.json": [*PR_101_PLACEHOLDER_SCAFFOLD_FILES, "package.json"],
    }
    negative_results: List[Dict[str, object]] = []
    negative_passed = True
    for label, changed_files in negative_cases.items():
        report = select_targets(repo_root, changed_files)
        shortcut_applied = (
            report.get("primary_target") == PLACEHOLDER_SCAFFOLD_TARGET
            or report.get("target_selection_reason") == PLACEHOLDER_SCAFFOLD_REASON
        )
        negative_passed = negative_passed and not shortcut_applied
        negative_results.append(
            {
                "case": label,
                "passed": not shortcut_applied,
                "primary_target": report.get("primary_target", "UNKNOWN"),
                "target_selection_reason": report.get("target_selection_reason", "UNKNOWN"),
            }
        )
    return {
        "status": "PASSED" if positive_passed and negative_passed else "FAILED",
        "positive_case": {
            "changed_files": PR_101_PLACEHOLDER_SCAFFOLD_FILES,
            "passed": positive_passed,
            "primary_target": positive_report.get("primary_target", "UNKNOWN"),
            "target_selection_reason": positive_report.get("target_selection_reason", "UNKNOWN"),
        },
        "negative_cases": negative_results,
    }


def b011_app_readme_hygiene_regression_status(repo_root: Path) -> Dict[str, object]:
    def status_for(changed_files: List[str]) -> Dict[str, object]:
        report = select_targets(repo_root, changed_files)
        return {
            "snapshot_status": "SAFE",
            "trend_status": "STABLE",
            "history_report_status": "WATCH",
            "ai_packet_status": "SAFE",
            "authority_boundary_status": "READY",
            "authority_boundary_finding_count": 0,
            "route_verification_status": "VERIFIED",
            "route_verification_finding_count": 0,
            "source_expansion_preflight_status": "READY",
            "source_expansion_preflight_finding_count": 0,
            "mutation_plan_blocking_surface_count": 0,
            "source_complexity_actionable_review_surface_count": 0,
            "actionable_overlap_collisions": 0,
            "actionable_vocab_findings": 0,
            "stale_route_review_finding_count": 0,
            "changed_file_primary_target": report.get("primary_target", "UNKNOWN"),
            "changed_file_target_selection_reason": report.get("target_selection_reason", "UNKNOWN"),
            "changed_file_active_source_document_count": report.get("active_source_document_count", "UNKNOWN"),
            "changed_files": changed_files,
        }

    args = argparse.Namespace(
        target=PLACEHOLDER_SCAFFOLD_TARGET,
        change_summary=B011_APP_README_HYGIENE_ACCEPTANCE_SUMMARY,
        change_type="PR_GOVERNANCE_VALIDATION",
    )
    positive_status = status_for(["app/README.md"])
    positive_warnings = accepted_warning_surfaces(positive_status, args)
    positive_passed = (
        len(positive_warnings) == 1
        and positive_warnings[0].get("acceptance_rule") == B011_APP_README_HYGIENE_ACCEPTANCE_RULE
    )
    negative_cases = {
        "extra app docs README": ["app/README.md", "app/docs/README.md"],
        "app src README": ["app/src/README.md"],
        "app README plus app src source": ["app/README.md", "app/src/index.ts"],
        "app README plus package.json": ["app/README.md", "package.json"],
    }
    negative_results: List[Dict[str, object]] = []
    negative_passed = True
    for label, changed_files in negative_cases.items():
        status = status_for(changed_files)
        accepted = accepted_warning_surfaces(status, args)
        negative_passed = negative_passed and not accepted
        negative_results.append(
            {
                "case": label,
                "passed": not accepted,
                "primary_target": status.get("changed_file_primary_target", "UNKNOWN"),
                "target_selection_reason": status.get("changed_file_target_selection_reason", "UNKNOWN"),
            }
        )
    return {
        "status": "PASSED" if positive_passed and negative_passed else "FAILED",
        "positive_case": {
            "changed_files": ["app/README.md"],
            "passed": positive_passed,
            "primary_target": positive_status.get("changed_file_primary_target", "UNKNOWN"),
            "target_selection_reason": positive_status.get("changed_file_target_selection_reason", "UNKNOWN"),
        },
        "negative_cases": negative_results,
    }


def read_packet_status(path: Path) -> str:
    if not path.exists():
        return "UNKNOWN"
    try:
        for line in path.read_text(encoding="utf-8-sig").splitlines():
            if line.startswith("STATUS:"):
                return line.split(":", 1)[1].strip() or "UNKNOWN"
    except Exception:
        return "UNKNOWN"
    return "UNKNOWN"


def governance_status(repo_root: Path) -> Dict[str, object]:
    snapshot = load_json(repo_root / ARTIFACTS["governance_snapshot"])
    trends = load_json(repo_root / ARTIFACTS["governance_trends"])
    history_report = load_json(repo_root / ARTIFACTS["governance_history_report_json"])
    stale_route = load_json(repo_root / ARTIFACTS["stale_route"])
    route_verification = load_json(repo_root / ARTIFACTS["route_verification"])
    source_complexity = load_json(repo_root / ARTIFACTS["source_complexity"])
    source_expansion_preflight = load_json(repo_root / ARTIFACTS["source_expansion_preflight"])
    authority_boundary = load_json(repo_root / ARTIFACTS["authority_boundary"])
    review_lifecycle = load_json(repo_root / ARTIFACTS["review_lifecycle"])
    retrieval_determinism = load_json(repo_root / ARTIFACTS["retrieval_determinism"])
    changed_file_targets = load_or_infer_changed_file_targets(repo_root)
    pr_run_context = load_json(repo_root / ARTIFACTS["pr_run_context"])
    packet_status = read_packet_status(repo_root / ARTIFACTS["ai_packet"])
    mutation_blocking_surface_count = mutation_plan_blocking_surface_count(repo_root)
    return {
        "snapshot_status": snapshot.get("status", "UNKNOWN"),
        "trend_status": trends.get("status", "UNKNOWN"),
        "history_report_status": history_report.get("status", "UNKNOWN"),
        "ai_packet_status": packet_status,
        "inventory_entries": snapshot.get("inventory_entries", "UNKNOWN"),
        "total_overlap_collisions": snapshot.get("total_overlap_collisions", "UNKNOWN"),
        "actionable_overlap_collisions": snapshot.get("actionable_overlap_collisions", "UNKNOWN"),
        "actionable_vocab_findings": snapshot.get("actionable_vocab_findings", "UNKNOWN"),
        "source_expansion_preflight_status": source_expansion_preflight.get("status", "UNKNOWN"),
        "source_expansion_preflight_finding_count": source_expansion_preflight.get("finding_count", "UNKNOWN"),
        "source_expansion_preflight_severity_counts": source_expansion_preflight.get("severity_counts", {}),
        "source_expansion_preflight_findings": source_expansion_preflight.get("findings", []),
        "authority_boundary_status": authority_boundary.get("status", "UNKNOWN"),
        "authority_boundary_finding_count": authority_boundary.get("finding_count", "UNKNOWN"),
        "authority_boundary_severity_counts": authority_boundary.get("severity_counts", {}),
        "authority_boundary_scanned_surface_count": authority_boundary.get("scanned_surface_count", "UNKNOWN"),
        "review_lifecycle_status": review_lifecycle.get("status", "UNKNOWN"),
        "review_lifecycle_finding_count": review_lifecycle.get("finding_count", "UNKNOWN"),
        "review_lifecycle_severity_counts": review_lifecycle.get("severity_counts", {}),
        "review_lifecycle_rule_group_counts": review_lifecycle.get("rule_group_counts", {}),
        "retrieval_determinism_status": retrieval_determinism.get("status", "UNKNOWN"),
        "retrieval_determinism_finding_count": retrieval_determinism.get("finding_count", "UNKNOWN"),
        "retrieval_determinism_severity_counts": retrieval_determinism.get("severity_counts", {}),
        "retrieval_determinism_recommended_retrieval_count": retrieval_determinism.get("recommended_retrieval_count", "UNKNOWN"),
        "stale_route_old_path_reference_count": stale_route.get("old_path_reference_count", "UNKNOWN"),
        "stale_route_review_finding_count": stale_route.get("review_finding_count", "UNKNOWN"),
        "stale_route_severity_counts": stale_route.get("severity_counts", {}),
        "stale_route_classification_counts": stale_route.get("classification_counts", {}),
        "route_verification_status": route_verification.get("status", "UNKNOWN"),
        "route_verification_finding_count": route_verification.get("finding_count", "UNKNOWN"),
        "route_verification_severity_counts": route_verification.get("severity_counts", {}),
        "source_complexity_raw_review_surface_count": source_complexity.get("raw_review_surface_count", "UNKNOWN"),
        "source_complexity_actionable_review_surface_count": source_complexity.get("actionable_review_surface_count", "UNKNOWN"),
        "source_complexity_watch_surface_count": source_complexity.get("watch_surface_count", "UNKNOWN"),
        "source_complexity_approved_surface_count": source_complexity.get("approved_complexity_surface_count", "UNKNOWN"),
        "source_complexity_raw_severity_counts": source_complexity.get("raw_severity_counts", {}),
        "source_complexity_effective_severity_counts": source_complexity.get("effective_severity_counts", {}),
        "source_complexity_policy_status_counts": source_complexity.get("policy_status_counts", {}),
        "history_snapshot_count_total": history_report.get("snapshot_count_total", "UNKNOWN"),
        "history_snapshot_count_considered": history_report.get("snapshot_count_considered", "UNKNOWN"),
        "history_status_counts": history_report.get("status_counts", {}),
        "history_risk_notes": history_report.get("risk_notes", []),
        "changed_file_target_selection_reason": changed_file_targets.get("target_selection_reason", "UNKNOWN"),
        "changed_file_active_source_document_count": changed_file_targets.get("active_source_document_count", "UNKNOWN"),
        "changed_file_related_active_source_document_count": changed_file_targets.get("related_active_source_document_count", "UNKNOWN"),
        "changed_file_active_source_paths": changed_file_targets.get("active_source_paths", []),
        "changed_files": changed_file_targets.get("changed_files", []),
        "changed_file_primary_target": changed_file_targets.get("primary_target", "UNKNOWN"),
        "pr_context_repo": pr_run_context.get("repo", ""),
        "pr_context_pr_number": pr_run_context.get("pr_number", ""),
        "pr_context_pr_title": pr_run_context.get("pr_title", ""),
        "pr_context_base_ref": pr_run_context.get("base_ref", ""),
        "pr_context_base_sha": pr_run_context.get("base_sha", ""),
        "pr_context_head_ref": pr_run_context.get("head_ref", ""),
        "pr_context_head_sha": pr_run_context.get("head_sha", ""),
        "mutation_plan_blocking_surface_count": mutation_blocking_surface_count,
        "placeholder_targeting_regression": placeholder_targeting_regression_status(repo_root),
        "b011_app_readme_hygiene_regression": b011_app_readme_hygiene_regression_status(repo_root),
    }


def build_steps(args: argparse.Namespace) -> List[PipelineStep]:
    python = args.python
    tool_root = Path(getattr(args, "tooling_root", "") or args.repo_root).resolve()
    def tool(name: str) -> str:
        return str(tool_root / "tools" / name)
    snapshot_command: List[str] = [python, tool("zpe_governance_snapshot.py")]
    if args.history:
        snapshot_command.append("--history")
    source_expansion_preflight_command = [python, tool("zpe_source_expansion_preflight.py"), "--target", args.target, "--change-summary", args.change_summary, "--change-type", args.change_type]
    authority_boundary_command = [python, tool("zpe_authority_boundary_scanner.py"), "--target", args.target]
    retrieval_determinism_command = [python, tool("zpe_retrieval_determinism_validator.py"), "--target", args.target]
    mutation_command = [python, tool("zpe_mutation_plan.py"), "--target", args.target, "--change-summary", args.change_summary, "--change-type", args.change_type]
    dashboard_command = [python, tool("zpe_governance_dashboard.py"), "--target", args.target, "--change-summary", args.change_summary, "--change-type", args.change_type]
    steps = [
        PipelineStep("inventory", [python, tool("zpe_inventory.py")], ["inventory"]),
        PipelineStep("source_expansion_preflight", source_expansion_preflight_command, ["source_expansion_preflight"]),
        PipelineStep("authority_boundary_scan", authority_boundary_command, ["authority_boundary"]),
        PipelineStep("overlap_check", [python, tool("zpe_overlap_check.py")], ["overlap"]),
        PipelineStep("source_complexity_review", [python, tool("zpe_source_complexity_review.py")], ["source_complexity"]),
        PipelineStep("complexity_action_packet", [python, tool("zpe_complexity_action_packet.py")], ["complexity_action_packet"]),
        PipelineStep("vocab_check", [python, tool("zpe_vocab_check.py")], ["vocab"]),
        PipelineStep("review_lifecycle_scan", [python, tool("zpe_review_lifecycle_scanner.py")], ["review_lifecycle"]),
        PipelineStep("stale_route_scan", [python, tool("zpe_stale_route_scan.py")], ["stale_route"]),
        PipelineStep("route_impact", [python, tool("zpe_route_impact.py"), args.target], ["route_impact"]),
        PipelineStep("route_verification", [python, tool("zpe_route_verification.py")], ["route_verification"]),
        PipelineStep("retrieval_neighborhood", [python, tool("zpe_neighborhood.py"), args.target], ["retrieval_neighborhood"]),
        PipelineStep("retrieval_determinism", retrieval_determinism_command, ["retrieval_determinism"]),
        PipelineStep("governance_snapshot", snapshot_command, ["governance_snapshot"]),
        PipelineStep("governance_trends", [python, tool("zpe_governance_trends.py")], ["governance_trends"]),
        PipelineStep("governance_history_report", [python, tool("zpe_governance_history_report.py")], ["governance_history_report_json", "governance_history_report_md"]),
        PipelineStep("mutation_plan", mutation_command, ["mutation_plan"]),
    ]
    if args.skip_ai_packet:
        steps.append(PipelineStep("ai_packet", [], ["ai_packet"], required=False))
    else:
        steps.append(PipelineStep("ai_packet", [python, tool("zpe_ai_packet.py")], ["ai_packet"]))
    steps.append(PipelineStep("governance_dashboard", dashboard_command, ["governance_dashboard"]))
    return steps


def run_step(step: PipelineStep, repo_root: Path) -> StepResult:
    print(f"\n==> {step.name}")
    if not step.command:
        print("$ <skipped>")
        print("Skipped by operator option.")
        return StepResult(step.name, step.command, 0, "Skipped by operator option.", "", skipped=True)
    print(f"$ {command_text(step.command)}")
    completed = subprocess.run(list(step.command), cwd=repo_root, text=True, capture_output=True, check=False)
    if completed.stdout.strip():
        print(completed.stdout.rstrip())
    if completed.stderr.strip():
        print(completed.stderr.rstrip(), file=sys.stderr)
    return StepResult(step.name, step.command, completed.returncode, completed.stdout, completed.stderr)


def as_int(value: object) -> int:
    try:
        return int(value or 0)
    except Exception:
        return 0


def accepted_domain_preflight_review(status: Dict[str, object]) -> bool:
    if str(status.get("source_expansion_preflight_status", "UNKNOWN")) != "REVIEW":
        return False
    if as_int(status.get("source_expansion_preflight_finding_count", 0)) != 1:
        return False
    findings = status.get("source_expansion_preflight_findings", [])
    if not isinstance(findings, list) or len(findings) != 1:
        return False
    finding = findings[0]
    if not isinstance(finding, dict):
        return False
    return (
        str(finding.get("severity", "")) == "REVIEW"
        and str(finding.get("type", "")) == "DOMAIN_FOLDER_REQUIRES_DOMAIN_INDEX_CHECK"
        and str(finding.get("reason", "")) == "Domain source placement requires domain-index and authority-lane review."
    )


def source_expansion_preflight_is_clean_or_accepted(status: Dict[str, object]) -> bool:
    if str(status.get("source_expansion_preflight_status", "UNKNOWN")) == "READY":
        return as_int(status.get("source_expansion_preflight_finding_count", 0)) == 0
    return accepted_domain_preflight_review(status)


def normalized_changed_files(status: Dict[str, object]) -> List[str]:
    changed_files = status.get("changed_files", [])
    if not isinstance(changed_files, list):
        return []
    return sorted({str(path).replace("\\", "/") for path in changed_files})


def changed_files_exclude_generated_artifacts(status: Dict[str, object]) -> bool:
    return not any(path.startswith("80-generated-inventory/") for path in normalized_changed_files(status))


def changed_files_are_placeholder_targeting_acceptance_scope(status: Dict[str, object]) -> bool:
    changed_files = normalized_changed_files(status)
    if not changed_files:
        return False
    changed_set = set(changed_files)
    if not changed_set.issubset(PLACEHOLDER_TARGETING_ACCEPTANCE_FILES):
        return False
    return {
        "tools/zpe_changed_file_targets.py",
        "tools/zpe_reporting_fixture_check.py",
        "tools/zpe_governance_pipeline.py",
        "tools/zpe_pr_governance_summary.py",
    }.issubset(changed_set)


def placeholder_targeting_regressions_pass(status: Dict[str, object]) -> bool:
    regression = status.get("placeholder_targeting_regression", {})
    return isinstance(regression, dict) and regression.get("status") == "PASSED"


def b011_app_readme_hygiene_regressions_pass(status: Dict[str, object]) -> bool:
    regression = status.get("b011_app_readme_hygiene_regression", {})
    return isinstance(regression, dict) and regression.get("status") == "PASSED"


def changed_files_are_placeholder_scaffold_acceptance_scope(status: Dict[str, object]) -> bool:
    changed_files = normalized_changed_files(status)
    return bool(changed_files) and set(changed_files).issubset(set(PR_101_PLACEHOLDER_SCAFFOLD_FILES))


def changed_files_are_b011_app_readme_hygiene_scope(status: Dict[str, object]) -> bool:
    return normalized_changed_files(status) == ["app/README.md"]


def changed_files_are_b011_app_readme_hygiene_tooling_scope(status: Dict[str, object]) -> bool:
    changed_files = normalized_changed_files(status)
    if not changed_files:
        return False
    changed_set = set(changed_files)
    required = {"tools/zpe_governance_pipeline.py", "tools/zpe_reporting_fixture_check.py"}
    return required.issubset(changed_set) and changed_set.issubset(B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_FILES)


def changed_files_are_b028_acceptance_scope(status: Dict[str, object]) -> bool:
    return normalized_changed_files(status) == B028_ACCEPTANCE_CHANGED_FILES


def b028_source_present() -> bool:
    return Path(B028_ACCEPTANCE_SOURCE_PATH).exists()


def b028_pr_metadata_or_summary_matches(status: Dict[str, object], args: argparse.Namespace) -> bool:
    pr_number = as_int(status.get("pr_context_pr_number", 0))
    if pr_number:
        return (
            pr_number == 131
            and str(status.get("pr_context_repo", "")) == "jessevrable/zpe-system"
            and str(status.get("pr_context_pr_title", "")) == "[codex] Add B027 static read model representation"
            and str(status.get("pr_context_base_ref", "")) == "main"
            and str(status.get("pr_context_head_ref", "")) == "codex/b027-static-ts-read-model-representation"
            and str(status.get("pr_context_head_sha", "")) == "2cff6c5db86c5be0915e22196aa6c576a07e0342"
        )

    change_summary = str(getattr(args, "change_summary", "") or "")
    change_type = str(getattr(args, "change_type", "") or "").upper()
    return change_summary == B028_ACCEPTANCE_SUMMARY and change_type == "PR_GOVERNANCE_VALIDATION"


def changed_files_are_pipeline_hardening_acceptance_scope(status: Dict[str, object]) -> bool:
    changed_files = normalized_changed_files(status)
    if not changed_files:
        return False
    changed_set = set(changed_files)
    required = {"tools/zpe_governance_pipeline.py", "tools/zpe_reporting_fixture_check.py"}
    return required.issubset(changed_set) and changed_set.issubset(PIPELINE_HARDENING_ACCEPTANCE_FILES)


def is_rapid_source_expansion_context(status: Dict[str, object], args: argparse.Namespace) -> bool:
    change_type = str(getattr(args, "change_type", "") or "").upper()
    if change_type in SOURCE_EXPANSION_CHANGE_TYPES:
        return True
    if change_type not in PR_REVIEW_CHANGE_TYPES:
        return False
    active_count = as_int(status.get("changed_file_active_source_document_count", 0))
    if active_count <= 0:
        return False
    target = str(getattr(args, "target", "") or "").replace("\\", "/")
    primary_target = str(status.get("changed_file_primary_target", "") or "").replace("\\", "/")
    active_paths = status.get("changed_file_active_source_paths", [])
    if not isinstance(active_paths, list):
        active_paths = []
    normalized_active_paths = {str(path).replace("\\", "/") for path in active_paths}
    return target.startswith("10-domains/") or primary_target.startswith("10-domains/") or target in normalized_active_paths


def is_non_blocking_history_watch(status: Dict[str, object], args: argparse.Namespace) -> bool:
    if str(status.get("history_report_status", "UNKNOWN")) != "WATCH":
        return False
    if not is_rapid_source_expansion_context(status, args):
        return False
    risk_notes = status.get("history_risk_notes", [])
    if not isinstance(risk_notes, list):
        return False
    normalized_risk_notes = {str(note) for note in risk_notes}
    if not normalized_risk_notes or not normalized_risk_notes.issubset(ACCEPTED_HISTORY_WATCH_RISK_NOTES):
        return False
    return common_clean_acceptance_surfaces(status) and str(status.get("authority_boundary_status", "UNKNOWN")) == "READY" and as_int(status.get("authority_boundary_finding_count", 0)) == 0


def common_clean_acceptance_surfaces(status: Dict[str, object]) -> bool:
    return (
        str(status.get("snapshot_status", "UNKNOWN")) == "SAFE"
        and str(status.get("trend_status", "UNKNOWN")) == "STABLE"
        and str(status.get("history_report_status", "UNKNOWN")) == "WATCH"
        and str(status.get("ai_packet_status", "UNKNOWN")) == "SAFE"
        and str(status.get("route_verification_status", "UNKNOWN")) == "VERIFIED"
        and as_int(status.get("route_verification_finding_count", 0)) == 0
        and str(status.get("source_expansion_preflight_status", "UNKNOWN")) == "READY"
        and as_int(status.get("source_expansion_preflight_finding_count", 0)) == 0
        and as_int(status.get("mutation_plan_blocking_surface_count", 0)) == 0
        and as_int(status.get("source_complexity_actionable_review_surface_count", 0)) == 0
        and as_int(status.get("actionable_overlap_collisions", 0)) == 0
        and as_int(status.get("actionable_vocab_findings", 0)) == 0
        and as_int(status.get("stale_route_review_finding_count", 0)) == 0
        and changed_files_exclude_generated_artifacts(status)
    )


def is_placeholder_targeting_warning_acceptance(status: Dict[str, object], args: argparse.Namespace) -> bool:
    target = str(getattr(args, "target", "") or "").replace("\\", "/")
    change_summary = str(getattr(args, "change_summary", "") or "")
    change_type = str(getattr(args, "change_type", "") or "").upper()
    changed_files = normalized_changed_files(status)
    if any(path.startswith("app/") for path in changed_files):
        return False
    return (
        target == PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET
        and change_summary == PLACEHOLDER_TARGETING_ACCEPTANCE_SUMMARY
        and change_type == "SOURCE_MODIFICATION"
        and str(status.get("changed_file_primary_target", "")).replace("\\", "/") == PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET
        and changed_files_are_placeholder_targeting_acceptance_scope(status)
        and str(status.get("authority_boundary_status", "UNKNOWN")) == "REVIEW"
        and common_clean_acceptance_surfaces(status)
        and placeholder_targeting_regressions_pass(status)
    )


def placeholder_scaffold_change_tuple_matches(args: argparse.Namespace) -> bool:
    target = str(getattr(args, "target", "") or "").replace("\\", "/")
    change_summary = str(getattr(args, "change_summary", "") or "")
    change_type = str(getattr(args, "change_type", "") or "").upper()
    return target == PLACEHOLDER_SCAFFOLD_TARGET and (
        (change_summary == PLACEHOLDER_SCAFFOLD_ACCEPTANCE_CI_SUMMARY and change_type == "PR_GOVERNANCE_VALIDATION")
        or (change_summary == PLACEHOLDER_SCAFFOLD_ACCEPTANCE_LOCAL_SUMMARY and change_type == "SOURCE_MODIFICATION")
    )


def is_placeholder_scaffold_warning_acceptance(status: Dict[str, object], args: argparse.Namespace) -> bool:
    return (
        placeholder_scaffold_change_tuple_matches(args)
        and str(status.get("changed_file_primary_target", "")).replace("\\", "/") == PLACEHOLDER_SCAFFOLD_TARGET
        and str(status.get("changed_file_target_selection_reason", "")) == PLACEHOLDER_SCAFFOLD_REASON
        and changed_files_are_placeholder_scaffold_acceptance_scope(status)
        and common_clean_acceptance_surfaces(status)
    )


def is_b011_app_readme_hygiene_warning_acceptance(status: Dict[str, object], args: argparse.Namespace) -> bool:
    target = str(getattr(args, "target", "") or "").replace("\\", "/")
    change_summary = str(getattr(args, "change_summary", "") or "")
    change_type = str(getattr(args, "change_type", "") or "").upper()
    return (
        target == PLACEHOLDER_SCAFFOLD_TARGET
        and change_summary == B011_APP_README_HYGIENE_ACCEPTANCE_SUMMARY
        and change_type == "PR_GOVERNANCE_VALIDATION"
        and str(status.get("changed_file_primary_target", "")).replace("\\", "/") == PLACEHOLDER_SCAFFOLD_TARGET
        and str(status.get("changed_file_target_selection_reason", "")) == PLACEHOLDER_SCAFFOLD_REASON
        and as_int(status.get("changed_file_active_source_document_count", 0)) == 0
        and str(status.get("authority_boundary_status", "UNKNOWN")) == "READY"
        and as_int(status.get("authority_boundary_finding_count", 0)) == 0
        and changed_files_are_b011_app_readme_hygiene_scope(status)
        and common_clean_acceptance_surfaces(status)
    )


def is_b011_app_readme_hygiene_tooling_warning_acceptance(status: Dict[str, object], args: argparse.Namespace) -> bool:
    target = str(getattr(args, "target", "") or "").replace("\\", "/")
    change_summary = str(getattr(args, "change_summary", "") or "")
    change_type = str(getattr(args, "change_type", "") or "").upper()
    changed_files = normalized_changed_files(status)
    if any(path.startswith("app/") for path in changed_files):
        return False
    return (
        target == B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_TARGET
        and change_summary == B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_SUMMARY
        and change_type == "SOURCE_MODIFICATION"
        and str(status.get("changed_file_primary_target", "")).replace("\\", "/") == B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_TARGET
        and changed_files_are_b011_app_readme_hygiene_tooling_scope(status)
        and common_clean_acceptance_surfaces(status)
        and b011_app_readme_hygiene_regressions_pass(status)
    )


def is_pipeline_hardening_warning_acceptance(status: Dict[str, object], args: argparse.Namespace) -> bool:
    target = str(getattr(args, "target", "") or "").replace("\\", "/")
    change_summary = str(getattr(args, "change_summary", "") or "")
    change_type = str(getattr(args, "change_type", "") or "").upper()
    changed_files = normalized_changed_files(status)
    if any(path.startswith("app/") for path in changed_files):
        return False
    return (
        target == PIPELINE_HARDENING_ACCEPTANCE_TARGET
        and change_summary == PIPELINE_HARDENING_ACCEPTANCE_SUMMARY
        and change_type == "PR_GOVERNANCE_VALIDATION"
        and str(status.get("changed_file_primary_target", "")).replace("\\", "/") == PIPELINE_HARDENING_ACCEPTANCE_TARGET
        and changed_files_are_pipeline_hardening_acceptance_scope(status)
        and common_clean_acceptance_surfaces(status)
        and placeholder_targeting_regressions_pass(status)
    )


def is_b028_app_artifact_warning_acceptance(status: Dict[str, object], args: argparse.Namespace) -> bool:
    target = str(getattr(args, "target", "") or "").replace("\\", "/")
    return (
        b028_source_present()
        and b028_pr_metadata_or_summary_matches(status, args)
        and target == B028_ACCEPTANCE_TARGET
        and str(status.get("changed_file_primary_target", "")).replace("\\", "/") == B028_ACCEPTANCE_TARGET
        and str(status.get("changed_file_target_selection_reason", "")) == "NO_CHANGED_ACTIVE_SOURCE_DOCUMENT_FALLBACK"
        and as_int(status.get("changed_file_active_source_document_count", 0)) == 0
        and as_int(status.get("changed_file_related_active_source_document_count", 0)) == 0
        and changed_files_are_b028_acceptance_scope(status)
        and str(status.get("snapshot_status", "UNKNOWN")) == B028_ACCEPTANCE_WARNING_STATUSES["governance_snapshot"]
        and str(status.get("trend_status", "UNKNOWN")) == B028_ACCEPTANCE_WARNING_STATUSES["governance_trends"]
        and str(status.get("history_report_status", "UNKNOWN")) == B028_ACCEPTANCE_WARNING_STATUSES["governance_history_report"]
        and str(status.get("ai_packet_status", "UNKNOWN")) == B028_ACCEPTANCE_WARNING_STATUSES["ai_packet"]
        and str(status.get("route_verification_status", "UNKNOWN")) == "VERIFIED"
        and as_int(status.get("route_verification_finding_count", 0)) == 0
        and str(status.get("source_expansion_preflight_status", "UNKNOWN")) == "READY"
        and as_int(status.get("source_expansion_preflight_finding_count", 0)) == 0
        and as_int(status.get("source_complexity_actionable_review_surface_count", 0)) == 0
        and as_int(status.get("stale_route_review_finding_count", 0)) == 0
        and as_int(status.get("mutation_plan_blocking_surface_count", 0)) == 0
        and str(status.get("authority_boundary_status", "UNKNOWN")) in {"READY", "UNKNOWN"}
        and str(status.get("review_lifecycle_status", "UNKNOWN")) in {"READY", "REVIEW", "UNKNOWN"}
        and str(status.get("retrieval_determinism_status", "UNKNOWN")) in {"READY", "REVIEW", "UNKNOWN"}
    )


def accepted_warning_surfaces(
    status: Dict[str, object],
    args: argparse.Namespace,
    repo_root: Path | None = None,
) -> List[Dict[str, str]]:
    surfaces: List[Dict[str, str]] = []
    if is_placeholder_targeting_warning_acceptance(status, args):
        surfaces.extend(
            [
                {
                    "surface": "governance_history_report",
                    "status": str(status.get("history_report_status", "UNKNOWN")),
                    "reason": "Accepted as review evidence under B005 narrow placeholder-targeting governance hardening acceptance.",
                    "acceptance_rule": PLACEHOLDER_TARGETING_ACCEPTANCE_RULE,
                },
                {
                    "surface": "authority_boundary",
                    "status": str(status.get("authority_boundary_status", "UNKNOWN")),
                    "reason": "Accepted as review evidence under B005 narrow placeholder-targeting governance hardening acceptance.",
                    "acceptance_rule": PLACEHOLDER_TARGETING_ACCEPTANCE_RULE,
                },
            ]
        )
    if is_placeholder_scaffold_warning_acceptance(status, args):
        surfaces.append(
            {
                "surface": "governance_history_report",
                "status": str(status.get("history_report_status", "UNKNOWN")),
                "reason": "Accepted as disclosed review evidence under B011 exact placeholder scaffold warning acceptance.",
                "acceptance_rule": PLACEHOLDER_SCAFFOLD_ACCEPTANCE_RULE,
            }
        )
    if is_b011_app_readme_hygiene_warning_acceptance(status, args):
        surfaces.append(
            {
                "surface": "governance_history_report",
                "status": str(status.get("history_report_status", "UNKNOWN")),
                "reason": "Accepted as disclosed review evidence under B011 exact app README hygiene acceptance.",
                "acceptance_rule": B011_APP_README_HYGIENE_ACCEPTANCE_RULE,
            }
        )
    if is_b011_app_readme_hygiene_tooling_warning_acceptance(status, args):
        surfaces.append(
            {
                "surface": "governance_history_report",
                "status": str(status.get("history_report_status", "UNKNOWN")),
                "reason": "Accepted as disclosed review evidence under B004 exact B011 app README hygiene tooling-support acceptance.",
                "acceptance_rule": B011_APP_README_HYGIENE_TOOLING_ACCEPTANCE_RULE,
            }
        )
    if is_pipeline_hardening_warning_acceptance(status, args):
        surfaces.append(
            {
                "surface": "governance_history_report",
                "status": str(status.get("history_report_status", "UNKNOWN")),
                "reason": "Accepted as disclosed review evidence under B004 exact PR #103 governance-pipeline hardening acceptance.",
                "acceptance_rule": PIPELINE_HARDENING_ACCEPTANCE_RULE,
            }
        )
    if is_b028_app_artifact_warning_acceptance(status, args):
        for surface, expected_status in B028_ACCEPTANCE_WARNING_STATUSES.items():
            surfaces.append(
                {
                    "surface": surface,
                    "status": expected_status,
                    "reason": B028_ACCEPTANCE_EFFECT,
                    "acceptance_rule": B028_ACCEPTANCE_RULE,
                    "acceptance_effect": "REVIEW_EVIDENCE_ONLY",
                    "approval_limit": "NOT_MERGE_APPROVAL_NOT_PR_READINESS_NOT_SCOPE_EXPANSION_NOT_WARNING_SUPPRESSION",
                }
            )
    if not bool(getattr(args, "disable_b079_acceptance", False)):
        b079_status = dict(status)
        b079_status["preexisting_accepted_warning_surfaces"] = list(surfaces)
        decision = evaluate_b079_acceptance(b079_status, args, (repo_root or Path.cwd()).resolve())
        surfaces.extend(b079_accepted_warning_records(decision))
    if not bool(getattr(args, "disable_b081_acceptance", False)):
        b081_status = dict(status)
        b081_status["preexisting_accepted_warning_surfaces"] = list(surfaces)
        decision = evaluate_b081_acceptance(b081_status, args, (repo_root or Path.cwd()).resolve())
        surfaces.extend(b081_accepted_warning_records(decision))
    return surfaces


def warning_surfaces(
    status: Dict[str, object],
    results: Sequence[StepResult],
    args: argparse.Namespace,
    repo_root: Path | None = None,
) -> List[Dict[str, str]]:
    surfaces: List[Dict[str, str]] = []
    accepted_surface_keys = {
        str(surface.get("surface", ""))
        for surface in accepted_warning_surfaces(status, args, repo_root)
    }
    for result in results:
        if result.skipped:
            surfaces.append({"surface": result.name, "status": "SKIPPED", "reason": "Pipeline stage was skipped."})
    snapshot_status = str(status.get("snapshot_status", "UNKNOWN"))
    trend_status = str(status.get("trend_status", "UNKNOWN"))
    history_report_status = str(status.get("history_report_status", "UNKNOWN"))
    ai_packet_status = str(status.get("ai_packet_status", "UNKNOWN"))
    route_verification_status = str(status.get("route_verification_status", "UNKNOWN"))
    source_expansion_preflight_status = str(status.get("source_expansion_preflight_status", "UNKNOWN"))
    authority_boundary_status = str(status.get("authority_boundary_status", "UNKNOWN"))
    review_lifecycle_status = str(status.get("review_lifecycle_status", "UNKNOWN"))
    retrieval_determinism_status = str(status.get("retrieval_determinism_status", "UNKNOWN"))
    if snapshot_status not in {"SAFE", "UNKNOWN"} and "governance_snapshot" not in accepted_surface_keys:
        surfaces.append({"surface": "governance_snapshot", "status": snapshot_status, "reason": "Snapshot status is not SAFE or UNKNOWN."})
    if trend_status not in {"STABLE", "NO_HISTORY", "UNKNOWN"} and "governance_trends" not in accepted_surface_keys:
        surfaces.append({"surface": "governance_trends", "status": trend_status, "reason": "Trend status is not STABLE, NO_HISTORY, or UNKNOWN."})
    if history_report_status not in {"STABLE", "NO_HISTORY", "UNKNOWN"}:
        if "governance_history_report" not in accepted_surface_keys and not is_non_blocking_history_watch(status, args):
            surfaces.append({"surface": "governance_history_report", "status": history_report_status, "reason": "History report status is not stable enough for warning-gated governance."})
    if ai_packet_status not in {"SAFE", "UNKNOWN"} and "ai_packet" not in accepted_surface_keys:
        surfaces.append({"surface": "ai_packet", "status": ai_packet_status, "reason": "AI packet status is not SAFE or UNKNOWN."})
    if route_verification_status not in {"VERIFIED", "UNKNOWN"}:
        surfaces.append({"surface": "route_verification", "status": route_verification_status, "reason": "Route verification status is not VERIFIED or UNKNOWN."})
    if source_expansion_preflight_status not in {"READY", "NOT_APPLICABLE", "UNKNOWN"} and not accepted_domain_preflight_review(status):
        surfaces.append({"surface": "source_expansion_preflight", "status": source_expansion_preflight_status, "reason": "Source expansion preflight status is not READY, NOT_APPLICABLE, or UNKNOWN."})
    if authority_boundary_status not in {"READY", "UNKNOWN"} and "authority_boundary" not in accepted_surface_keys:
        surfaces.append({"surface": "authority_boundary", "status": authority_boundary_status, "reason": "Authority boundary status is not READY or UNKNOWN."})
    if review_lifecycle_status not in {"READY", "REVIEW", "UNKNOWN"}:
        surfaces.append({"surface": "review_lifecycle", "status": review_lifecycle_status, "reason": "Review lifecycle status is not READY, REVIEW, or UNKNOWN."})
    if retrieval_determinism_status not in {"READY", "REVIEW", "UNKNOWN"}:
        surfaces.append({"surface": "retrieval_determinism", "status": retrieval_determinism_status, "reason": "Retrieval determinism status is not READY, REVIEW, or UNKNOWN."})
    return surfaces


def blocking_surfaces(status: Dict[str, object], results: Sequence[StepResult]) -> List[Dict[str, str]]:
    surfaces: List[Dict[str, str]] = []
    for result in results:
        if result.returncode != 0:
            surfaces.append({"surface": result.name, "status": f"EXIT_{result.returncode}", "reason": "Pipeline stage returned a non-zero exit code."})
    blocking_statuses = {
        "governance_snapshot": (str(status.get("snapshot_status", "UNKNOWN")), {"BLOCKED"}),
        "ai_packet": (str(status.get("ai_packet_status", "UNKNOWN")), {"BLOCKED"}),
        "governance_history_report": (str(status.get("history_report_status", "UNKNOWN")), {"REGRESSION"}),
        "route_verification": (str(status.get("route_verification_status", "UNKNOWN")), {"BLOCKED"}),
        "source_expansion_preflight": (str(status.get("source_expansion_preflight_status", "UNKNOWN")), {"BLOCKED"}),
        "authority_boundary": (str(status.get("authority_boundary_status", "UNKNOWN")), {"BLOCKED"}),
        "review_lifecycle": (str(status.get("review_lifecycle_status", "UNKNOWN")), {"BLOCKED"}),
        "retrieval_determinism": (str(status.get("retrieval_determinism_status", "UNKNOWN")), {"BLOCKED"}),
    }
    for surface, (surface_status, blocked_values) in blocking_statuses.items():
        if surface_status in blocked_values:
            surfaces.append({"surface": surface, "status": surface_status, "reason": "Governance surface reported a blocking status."})
    return surfaces


def aggregate_pipeline_status(results: Sequence[StepResult], repo_root: Path, args: argparse.Namespace) -> str:
    status = governance_status(repo_root)
    blockers = blocking_surfaces(status, results)
    if blockers:
        return "BLOCKED"
    warnings = warning_surfaces(status, results, args, repo_root)
    if warnings and args.fail_on_warning:
        return "BLOCKED"
    return "WARNING" if warnings else "SAFE"


def exit_reason_for_status(aggregate_status: str, fail_on_warning: bool, warnings: Sequence[Dict[str, str]], blockers: Sequence[Dict[str, str]]) -> str:
    if blockers:
        return "blocking_governance_condition"
    if aggregate_status == "BLOCKED" and fail_on_warning and warnings:
        return "warning_gating_blocked"
    if aggregate_status == "WARNING":
        return "warnings_present"
    return "safe"


def accepted_warning_rule_id(accepted_warnings: Sequence[Dict[str, str]]) -> str:
    rule_ids = sorted({str(surface.get("acceptance_rule", "")) for surface in accepted_warnings if surface.get("acceptance_rule")})
    return ",".join(rule_ids)


def write_pipeline_result(repo_root: Path, args: argparse.Namespace, results: Sequence[StepResult], aggregate_status: str, exit_code: int, exit_reason: str) -> None:
    status = governance_status(repo_root)
    args.b081_stage_failures = [result.name for result in results if result.returncode != 0 and not result.skipped]
    warnings = warning_surfaces(status, results, args, repo_root)
    accepted_warnings = accepted_warning_surfaces(status, args, repo_root)
    raw_args = copy.copy(args)
    raw_args.disable_b079_acceptance = True
    raw_args.disable_b081_acceptance = True
    raw_warnings = warning_surfaces(status, results, raw_args, repo_root)
    blockers = blocking_surfaces(status, results)
    b079_status = dict(status)
    b079_status["preexisting_accepted_warning_surfaces"] = [
        surface for surface in accepted_warnings if surface.get("acceptance_rule") != "ZPE-BUILD-079"
    ]
    b079_decision = evaluate_b079_acceptance(b079_status, args, repo_root)
    b081_status = dict(status)
    b081_status["preexisting_accepted_warning_surfaces"] = [
        surface for surface in accepted_warnings if surface.get("acceptance_rule") != "ZPE-BUILD-081"
    ]
    b081_decision = evaluate_b081_acceptance(b081_status, args, repo_root) if not bool(getattr(args, "disable_b081_acceptance", False)) else {
        "status": "NOT_APPLICABLE", "reason_code": "PR_NOT_APPLICABLE", "applied": False,
        "failures": [], "case_id": "PR_249_B078_SOURCE_AMENDMENT_WARNING_GATED_REVIEW_EVIDENCE",
    }
    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "target": args.target,
        "change_summary": args.change_summary,
        "change_type": args.change_type,
        "aggregate_governance_status": aggregate_status,
        "fail_on_warning_enabled": bool(args.fail_on_warning),
        "warning_gating_caused_failure": aggregate_status == "BLOCKED" and bool(args.fail_on_warning) and bool(warnings) and not bool(blockers),
        "warning_gated_surfaces": warnings,
        "raw_warning_surfaces": raw_warnings,
        "accepted_warning_surfaces": accepted_warnings,
        "accepted_warning_acceptance": {
            "applied": bool(accepted_warnings),
            "rule_id": accepted_warning_rule_id(accepted_warnings),
            "authority_limit": "ACCEPTED_WARNINGS_ARE_REVIEW_EVIDENCE_NOT_APPROVAL",
        },
        "b079_warning_acceptance": b079_decision,
        "b081_warning_acceptance": b081_decision,
        "stage_failures": args.b081_stage_failures,
        "blocking_surfaces": blockers,
        "mutation_plan_blocking_surface_count": mutation_plan_blocking_surface_count(repo_root),
        "placeholder_targeting_regression": status.get("placeholder_targeting_regression", {}),
        "b011_app_readme_hygiene_regression": status.get("b011_app_readme_hygiene_regression", {}),
        "exit_reason": exit_reason,
        "exit_code": exit_code,
    }
    path = repo_root / ARTIFACTS["governance_pipeline_result"]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def print_plan_report(steps: Sequence[PipelineStep], repo_root: Path, args: argparse.Namespace) -> None:
    print("\nZPE GOVERNANCE PIPELINE PLAN")
    print("============================")
    print(f"Repo root: {repo_root}")
    print(f"Target: {args.target}")
    print(f"Change type: {args.change_type}")
    print(f"Change summary: {args.change_summary}")
    print(f"History snapshot: {'yes' if args.history else 'no'}")
    print(f"Skip AI packet: {'yes' if args.skip_ai_packet else 'no'}")
    print(f"Fail on warning: {'yes' if args.fail_on_warning else 'no'}")
    print("")
    print("Planned steps:")
    for index, step in enumerate(steps, start=1):
        print(f"{index}. {step.name}")
        print(f"   command: {command_text(step.command) if step.command else '<skipped>'}")
        if step.artifact_keys:
            artifacts = ", ".join(str(ARTIFACTS[key]) for key in step.artifact_keys if key in ARTIFACTS)
            print(f"   artifact: {artifacts or 'none'}")


def print_final_summary(results: Sequence[StepResult], repo_root: Path, aggregate_status: str, args: argparse.Namespace) -> None:
    status = governance_status(repo_root)
    accepted_warnings = accepted_warning_surfaces(status, args, repo_root)
    print("\nZPE GOVERNANCE PIPELINE SUMMARY")
    print("================================")
    print(f"Repo root: {repo_root}")
    print(f"Steps completed: {len(results)}")
    print(f"Aggregate status: {aggregate_status}")
    print("")
    print("Governance status:")
    for label, key in [
        ("Snapshot", "snapshot_status"),
        ("Trends", "trend_status"),
        ("History report", "history_report_status"),
        ("AI packet", "ai_packet_status"),
        ("Inventory entries", "inventory_entries"),
        ("Actionable overlap collisions", "actionable_overlap_collisions"),
        ("Actionable vocabulary findings", "actionable_vocab_findings"),
    ]:
        print(f"- {label}: {status[key]}")
    print("")
    print("Route verification:")
    print(f"- Verification status: {status['route_verification_status']}")
    print(f"- Finding count: {status['route_verification_finding_count']}")
    print("")
    print("Source expansion preflight:")
    print(f"- Preflight status: {status['source_expansion_preflight_status']}")
    print(f"- Finding count: {status['source_expansion_preflight_finding_count']}")
    print("")
    print("Source complexity review:")
    print(f"- Actionable review surfaces: {status['source_complexity_actionable_review_surface_count']}")
    print("")
    print("Accepted warning evidence:")
    if accepted_warnings:
        for surface in accepted_warnings:
            print(f"- {surface['surface']}: {surface['status']} ({surface['acceptance_rule']})")
    else:
        print("- None")
    print("")
    print("Generated artifacts:")
    for artifact in artifact_summary(repo_root):
        marker = "OK" if artifact["exists"] else "MISSING"
        print(f"- {marker}: {artifact['path']}")
    print("")
    if aggregate_status == "SAFE":
        print("Recommended next action:")
        if accepted_warnings:
            print("- Review accepted warning evidence and generated artifacts, then proceed with human PR review or merge decision.")
        else:
            print("- Review generated artifacts, then proceed with PR review or merge decision.")
    elif aggregate_status == "WARNING":
        print("- Review warning/skipped stages and generated governance artifacts before merge.")
    else:
        print("- Stop and resolve failed or blocking governance conditions before merge.")


def print_failure_summary(result: StepResult) -> None:
    print("\nZPE GOVERNANCE PIPELINE FAILED", file=sys.stderr)
    print("==============================", file=sys.stderr)
    print(f"Failed step: {result.name}", file=sys.stderr)
    print(f"Exit code: {result.returncode}", file=sys.stderr)
    print(f"Command: {command_text(result.command)}", file=sys.stderr)
    print("Pipeline stopped before running downstream governance steps.", file=sys.stderr)


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run the ZPE repository governance pipeline and stop on the first failed command.")
    parser.add_argument("--target", required=True, help="Target DOC_ID or repository path for route impact, neighborhood, and mutation planning.")
    parser.add_argument("--change-summary", required=True, help="Human-readable summary of the intended repository governance/source change.")
    parser.add_argument("--change-type", required=True, help="Primary change classification for mutation planning.")
    parser.add_argument("--history", action="store_true", help="Write a timestamped governance snapshot history entry.")
    parser.add_argument("--fail-on-warning", action="store_true", help="Return failure when the aggregate pipeline status is WARNING.")
    parser.add_argument("--skip-ai-packet", action="store_true", help="Skip AI packet generation and downgrade aggregate status to WARNING.")
    parser.add_argument("--dry-run", action="store_true", help="Print the ordered pipeline plan without running commands.")
    parser.add_argument("--report-first", action="store_true", help="Alias for --dry-run; prints the ordered pipeline plan without running commands.")
    parser.add_argument(
        "--disable-b079-acceptance",
        action="store_true",
        help="Generate raw warning-gated evidence for B079 base/candidate comparison without applying acceptance.",
    )
    parser.add_argument("--disable-b081-acceptance", action="store_true",
                        help="Generate raw B081 comparison evidence without applying acceptance.")
    parser.add_argument("--repo-root", default=".", help="Repository root. Defaults to current directory.")
    parser.add_argument("--tooling-root", default="", help="Optional verified current-main tooling root for isolated evidence runs.")
    parser.add_argument("--python", default=sys.executable, help="Python executable used to run governance tools.")
    args = parser.parse_args(list(argv))
    repo_root = Path(args.repo_root).resolve()
    if not (repo_root / "README.md").exists():
        print(f"ERROR: repo root does not contain README.md: {repo_root}", file=sys.stderr)
        return 2
    if not (repo_root / "tools").exists():
        print(f"ERROR: repo root does not contain tools/: {repo_root}", file=sys.stderr)
        return 2
    steps = build_steps(args)
    if args.dry_run or args.report_first:
        print_plan_report(steps, repo_root, args)
        return 0
    results: List[StepResult] = []
    for step in steps:
        result = run_step(step, repo_root)
        results.append(result)
        if result.returncode != 0 and step.required:
            print_failure_summary(result)
            status = governance_status(repo_root)
            blockers = blocking_surfaces(status, results)
            warnings = warning_surfaces(status, results, args, repo_root)
            exit_code = result.returncode or 1
            write_pipeline_result(repo_root, args, results, "BLOCKED", exit_code, exit_reason_for_status("BLOCKED", args.fail_on_warning, warnings, blockers))
            return result.returncode or 1
    aggregate_status = aggregate_pipeline_status(results, repo_root, args)
    status = governance_status(repo_root)
    warnings = warning_surfaces(status, results, args, repo_root)
    blockers = blocking_surfaces(status, results)
    exit_code = 0 if aggregate_status in {"SAFE", "WARNING"} else 2
    write_pipeline_result(repo_root, args, results, aggregate_status, exit_code, exit_reason_for_status(aggregate_status, args.fail_on_warning, warnings, blockers))
    print_final_summary(results, repo_root, aggregate_status, args)
    return exit_code


if __name__ == "__main__":
    raise SystemExit(main())
