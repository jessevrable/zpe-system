#!/usr/bin/env python3
"""Validate generated governance reporting against committed fixture expectations."""

from __future__ import annotations

import argparse
import json
import os
import shutil
import sys
import tempfile
from pathlib import Path
from types import SimpleNamespace
from typing import Dict, Iterable, List, Tuple

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_FIXTURE_DIR = REPO_ROOT / "tests" / "fixtures" / "reporting" / "pr_auto_review_context"
DEFAULTS_FILENAME = "fixture_generated_defaults.json"
EXPECTATIONS_FILENAME = "expected_strings.json"

if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from tools import zpe_changed_file_targets  # noqa: E402
from tools import zpe_governance_dashboard  # noqa: E402
from tools import zpe_governance_pipeline  # noqa: E402
from tools import zpe_pr_governance_summary  # noqa: E402

PLACEHOLDER_SCAFFOLD_TARGET = "20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md"
PLACEHOLDER_SCAFFOLD_REASON = "PLACEHOLDER_SCAFFOLD_AUTHORIZED_BY_B011"
PLACEHOLDER_SCAFFOLD_LOCAL_SUMMARY = "Validate first product placeholder scaffold boundary before scaffold execution"
PLACEHOLDER_SCAFFOLD_CI_SUMMARY = "PR governance validation for Add first product placeholder scaffold"
PLACEHOLDER_SCAFFOLD_RULE = "PLACEHOLDER_SCAFFOLD_WARNING_ACCEPTANCE_IS_EXACT_SCOPE_ONLY"
B011_APP_README_HYGIENE_SUMMARY = "PR governance validation for Align app README with current src boundary"
B011_APP_README_HYGIENE_RULE = "B011_APP_README_HYGIENE_SCAFFOLD_BOUNDARY_WATCH_REVIEW_EVIDENCE"
B011_APP_README_HYGIENE_TOOLING_TARGET = "20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md"
B011_APP_README_HYGIENE_TOOLING_SUMMARY = "Add B011 app README hygiene governance acceptance"
B011_APP_README_HYGIENE_TOOLING_RULE = "B011_APP_README_HYGIENE_TOOLING_SUPPORT_WARNING_ACCEPTANCE_IS_EXACT_SCOPE_ONLY"
B028_ACCEPTANCE_TARGET = "README.md"
B028_ACCEPTANCE_SUMMARY = "PR governance validation for [codex] Add B027 static read model representation"
B028_ACCEPTANCE_RULE = "ZPE-BUILD-028"
B028_ACCEPTANCE_FILE = "app/src/roster-rep-status/boundary.ts"
PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET = "20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md"
PLACEHOLDER_TARGETING_ACCEPTANCE_SUMMARY = "Harden placeholder scaffold governance target selection"
PLACEHOLDER_TARGETING_CI_SUMMARY = "PR governance validation for Harden placeholder scaffold governance target selection"
PIPELINE_HARDENING_TARGET = "20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md"
PIPELINE_HARDENING_SUMMARY = "PR governance validation for Accept narrow placeholder scaffold warning surface"
PIPELINE_HARDENING_RULE = "PLACEHOLDER_SCAFFOLD_WARNING_ACCEPTANCE_PIPELINE_HARDENING_IS_EXACT_SCOPE_ONLY"
PLACEHOLDER_SCAFFOLD_FILES = [
    "app/.gitkeep",
    "app/README.md",
    "app/docs/README.md",
    "app/tests/README.md",
]
PLACEHOLDER_TARGETING_ACCEPTANCE_FILES = [
    "20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md",
    "tools/zpe_changed_file_targets.py",
    "tools/zpe_reporting_fixture_check.py",
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_pr_governance_summary.py",
]
PIPELINE_HARDENING_FILES = [
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_reporting_fixture_check.py",
    PIPELINE_HARDENING_TARGET,
]
B011_APP_README_HYGIENE_TOOLING_FILES = [
    "tools/zpe_governance_pipeline.py",
    "tools/zpe_reporting_fixture_check.py",
    B011_APP_README_HYGIENE_TOOLING_TARGET,
]


def load_json(path: Path) -> Dict[str, object]:
    with path.open("r", encoding="utf-8") as handle:
        data = json.load(handle)
    if not isinstance(data, dict):
        raise ValueError(f"Expected JSON object at {path}")
    return data


def load_required_json(fixture_dir: Path, filename: str) -> Dict[str, object]:
    path = fixture_dir / filename
    if not path.exists():
        raise FileNotFoundError(f"Missing required reporting fixture file: {path}")
    return load_json(path)


def write_default_artifacts(generated_dir: Path, defaults: Dict[str, object]) -> None:
    for filename, payload in defaults.items():
        path = generated_dir / str(filename)
        if path.exists():
            continue
        path.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def render_fixture(fixture_dir: Path) -> Tuple[str, str, Dict[str, object]]:
    generated_source = fixture_dir / "80-generated-inventory"
    if not generated_source.exists():
        raise FileNotFoundError(f"Missing fixture generated inventory: {generated_source}")
    defaults = load_required_json(fixture_dir, DEFAULTS_FILENAME)
    expectations = load_required_json(fixture_dir, EXPECTATIONS_FILENAME)
    with tempfile.TemporaryDirectory(prefix="zpe-reporting-fixture-") as temp_dir:
        temp_root = Path(temp_dir)
        generated_dir = temp_root / "80-generated-inventory"
        shutil.copytree(generated_source, generated_dir)
        write_default_artifacts(generated_dir, defaults)
        previous_cwd = Path.cwd()
        os.chdir(temp_root)
        try:
            summary_args = SimpleNamespace(
                target=PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET,
                output="",
                print_output=False,
                post_comment=False,
                repo="",
                pr_number=None,
                token="",
            )
            pr_summary = zpe_pr_governance_summary.build_summary(summary_args)
            dashboard_args = SimpleNamespace(
                target=PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET,
                change_summary="Fixture regression check for B005/B006 reporting expectations.",
                change_type="PR_GOVERNANCE_VALIDATION",
                output="",
                print_output=False,
            )
            dashboard = zpe_governance_dashboard.build_dashboard(dashboard_args)
        finally:
            os.chdir(previous_cwd)
    return pr_summary, dashboard, expectations


def require_strings(label: str, rendered_text: str, expected_strings: Iterable[object]) -> List[str]:
    errors: List[str] = []
    for expected in expected_strings:
        expected_text = str(expected)
        if expected_text not in rendered_text:
            errors.append(f"{label} missing expected string: {expected_text}")
    return errors


def forbid_strings(label: str, rendered_text: str, forbidden_strings: Iterable[object]) -> List[str]:
    errors: List[str] = []
    for forbidden in forbidden_strings:
        forbidden_text = str(forbidden)
        if forbidden_text in rendered_text:
            errors.append(f"{label} contains forbidden string: {forbidden_text}")
    return errors


def validate_changed_file_targeting(repo_root: Path) -> List[str]:
    errors: List[str] = []
    placeholder_report = zpe_changed_file_targets.select_targets(repo_root, PLACEHOLDER_SCAFFOLD_FILES)
    if placeholder_report.get("primary_target") != PLACEHOLDER_SCAFFOLD_TARGET:
        errors.append("Changed-file targeting did not route the approved placeholder scaffold file set to ZPE-BUILD-011.")
    if placeholder_report.get("target_selection_reason") != PLACEHOLDER_SCAFFOLD_REASON:
        errors.append("Changed-file targeting did not report PLACEHOLDER_SCAFFOLD_AUTHORIZED_BY_B011 for the approved placeholder scaffold file set.")
    if placeholder_report.get("active_source_document_count") != 0:
        errors.append("Approved placeholder scaffold routing should not depend on changed active source documents.")
    negative_cases = {
        "app src README": ["app/src/README.md"],
        "app runtime source": ["app/src/index.ts"],
        "package manifest": ["package.json"],
        "placeholder plus package manifest": [*PLACEHOLDER_SCAFFOLD_FILES, "package.json"],
    }
    for label, changed_files in negative_cases.items():
        report = zpe_changed_file_targets.select_targets(repo_root, changed_files)
        if report.get("target_selection_reason") == PLACEHOLDER_SCAFFOLD_REASON:
            errors.append(f"Changed-file targeting over-applied placeholder scaffold routing for {label}.")
        if report.get("primary_target") == PLACEHOLDER_SCAFFOLD_TARGET:
            errors.append(f"Changed-file targeting routed unauthorized {label} changes to ZPE-BUILD-011.")
    return errors


def acceptance_status(changed_files: List[str], target: str, reason: str = "") -> Dict[str, object]:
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
        "review_lifecycle_status": "READY",
        "retrieval_determinism_status": "READY",
        "changed_file_primary_target": target,
        "changed_file_target_selection_reason": reason,
        "changed_files": changed_files,
        "changed_file_related_active_source_document_count": 0,
        "placeholder_targeting_regression": {"status": "PASSED"},
        "b011_app_readme_hygiene_regression": {"status": "PASSED"},
    }


def targeting_acceptance_status(changed_files: List[str]) -> Dict[str, object]:
    status = acceptance_status(changed_files, PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET)
    status["authority_boundary_status"] = "REVIEW"
    return status


def assert_no_acceptance(label: str, status: Dict[str, object], args: SimpleNamespace, errors: List[str]) -> None:
    if zpe_governance_pipeline.accepted_warning_surfaces(status, args):
        errors.append(f"Warning acceptance over-applied for {label}.")


def assert_history_watch_accepted(label: str, status: Dict[str, object], args: SimpleNamespace, rule: str, errors: List[str]) -> None:
    accepted_warnings = zpe_governance_pipeline.accepted_warning_surfaces(status, args)
    remaining_warnings = zpe_governance_pipeline.warning_surfaces(status, [], args)
    if len(accepted_warnings) != 1 or accepted_warnings[0].get("acceptance_rule") != rule:
        errors.append(f"{label} should disclose governance_history_report=WATCH under {rule}.")
    if remaining_warnings:
        errors.append(f"{label} should leave no warning-gated surfaces when all criteria pass.")


def assert_b028_warning_acceptance(label: str, status: Dict[str, object], args: SimpleNamespace, errors: List[str]) -> None:
    accepted_warnings = zpe_governance_pipeline.accepted_warning_surfaces(status, args)
    remaining_warnings = zpe_governance_pipeline.warning_surfaces(status, [], args)
    accepted_labels = {f"{item.get('surface')}={item.get('status')}" for item in accepted_warnings}
    expected_labels = {
        "governance_snapshot=CAUTION",
        "governance_trends=WATCH",
        "governance_history_report=WATCH",
        "ai_packet=CAUTION",
    }
    if len(accepted_warnings) != 4 or accepted_labels != expected_labels:
        errors.append(f"{label} should disclose exactly the four B028 accepted warning surfaces.")
    if any(item.get("acceptance_rule") != B028_ACCEPTANCE_RULE for item in accepted_warnings):
        errors.append(f"{label} should identify ZPE-BUILD-028 as the acceptance route.")
    if any(item.get("acceptance_effect") != "REVIEW_EVIDENCE_ONLY" for item in accepted_warnings):
        errors.append(f"{label} should report B028 acceptance as review evidence only.")
    if remaining_warnings:
        errors.append(f"{label} should leave no warning-gated surfaces when all B028 criteria pass.")


def validate_placeholder_targeting_warning_acceptance() -> List[str]:
    errors: List[str] = []
    args = SimpleNamespace(
        target=PLACEHOLDER_TARGETING_ACCEPTANCE_TARGET,
        change_summary=PLACEHOLDER_TARGETING_ACCEPTANCE_SUMMARY,
        change_type="SOURCE_MODIFICATION",
    )
    accepted_status = targeting_acceptance_status(PLACEHOLDER_TARGETING_ACCEPTANCE_FILES)
    accepted_warnings = zpe_governance_pipeline.accepted_warning_surfaces(accepted_status, args)
    remaining_warnings = zpe_governance_pipeline.warning_surfaces(accepted_status, [], args)
    if len(accepted_warnings) != 2:
        errors.append("Placeholder targeting acceptance should disclose exactly two accepted warning surfaces.")
    if remaining_warnings:
        errors.append("Placeholder targeting acceptance should leave no warning-gated surfaces when all criteria pass.")
    dirty_app_status = targeting_acceptance_status([*PLACEHOLDER_TARGETING_ACCEPTANCE_FILES, "app/README.md"])
    if zpe_governance_pipeline.accepted_warning_surfaces(dirty_app_status, args):
        errors.append("Placeholder targeting acceptance must not apply when app files are changed.")
    return errors


def validate_placeholder_scaffold_warning_acceptance() -> List[str]:
    errors: List[str] = []
    ci_args = SimpleNamespace(
        target=PLACEHOLDER_SCAFFOLD_TARGET,
        change_summary=PLACEHOLDER_SCAFFOLD_CI_SUMMARY,
        change_type="PR_GOVERNANCE_VALIDATION",
    )
    local_args = SimpleNamespace(
        target=PLACEHOLDER_SCAFFOLD_TARGET,
        change_summary=PLACEHOLDER_SCAFFOLD_LOCAL_SUMMARY,
        change_type="SOURCE_MODIFICATION",
    )
    accepted_status = acceptance_status(PLACEHOLDER_SCAFFOLD_FILES, PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON)
    for label, args in {"CI tuple": ci_args, "local tuple": local_args}.items():
        assert_history_watch_accepted(f"Placeholder scaffold acceptance {label}", accepted_status, args, PLACEHOLDER_SCAFFOLD_RULE, errors)

    negative_status_cases = {
        "app/src README": acceptance_status(["app/src/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "app/src source": acceptance_status(["app/src/index.ts"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "package manifest": acceptance_status(["package.json"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "placeholder plus package": acceptance_status([*PLACEHOLDER_SCAFFOLD_FILES, "package.json"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "generated artifact": acceptance_status([*PLACEHOLDER_SCAFFOLD_FILES, "80-generated-inventory/latest_governance_pipeline_result.json"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "mutation blocker": acceptance_status(PLACEHOLDER_SCAFFOLD_FILES, PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "wrong target": acceptance_status(PLACEHOLDER_SCAFFOLD_FILES, "README.md", PLACEHOLDER_SCAFFOLD_REASON),
        "wrong reason": acceptance_status(PLACEHOLDER_SCAFFOLD_FILES, PLACEHOLDER_SCAFFOLD_TARGET, "NO_CHANGED_ACTIVE_SOURCE_DOCUMENT_FALLBACK"),
    }
    negative_status_cases["mutation blocker"]["mutation_plan_blocking_surface_count"] = 1
    for label, status in negative_status_cases.items():
        assert_no_acceptance(label, status, ci_args, errors)
    wrong_args = SimpleNamespace(target=PLACEHOLDER_SCAFFOLD_TARGET, change_summary="Broader scaffold change", change_type="PR_GOVERNANCE_VALIDATION")
    assert_no_acceptance("wrong tuple", accepted_status, wrong_args, errors)
    return errors


def validate_b011_app_readme_hygiene_warning_acceptance() -> List[str]:
    errors: List[str] = []
    args = SimpleNamespace(
        target=PLACEHOLDER_SCAFFOLD_TARGET,
        change_summary=B011_APP_README_HYGIENE_SUMMARY,
        change_type="PR_GOVERNANCE_VALIDATION",
    )
    accepted_status = acceptance_status(["app/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON)
    assert_history_watch_accepted("B011 app README hygiene acceptance", accepted_status, args, B011_APP_README_HYGIENE_RULE, errors)

    negative_status_cases = {
        "extra app docs file": acceptance_status(["app/README.md", "app/docs/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "extra root file": acceptance_status(["app/README.md", "README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "app/src path": acceptance_status(["app/src/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "app/src expansion": acceptance_status(["app/README.md", "app/src/index.ts"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "generated artifact": acceptance_status(["app/README.md", "80-generated-inventory/latest_governance_pipeline_result.json"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "package manifest": acceptance_status(["app/README.md", "package.json"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "other warning-gated surface": acceptance_status(["app/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "mutation blocker": acceptance_status(["app/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "changed active source doc": acceptance_status(["app/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, PLACEHOLDER_SCAFFOLD_REASON),
        "wrong target": acceptance_status(["app/README.md"], "README.md", PLACEHOLDER_SCAFFOLD_REASON),
        "wrong reason": acceptance_status(["app/README.md"], PLACEHOLDER_SCAFFOLD_TARGET, "NO_CHANGED_ACTIVE_SOURCE_DOCUMENT_FALLBACK"),
    }
    negative_status_cases["other warning-gated surface"]["ai_packet_status"] = "REVIEW"
    negative_status_cases["mutation blocker"]["mutation_plan_blocking_surface_count"] = 1
    negative_status_cases["changed active source doc"]["changed_file_active_source_document_count"] = 1
    for label, status in negative_status_cases.items():
        assert_no_acceptance(label, status, args, errors)

    wrong_summary_args = SimpleNamespace(target=PLACEHOLDER_SCAFFOLD_TARGET, change_summary="PR governance validation for Broader app README change", change_type="PR_GOVERNANCE_VALIDATION")
    assert_no_acceptance("wrong summary", accepted_status, wrong_summary_args, errors)
    wrong_type_args = SimpleNamespace(target=PLACEHOLDER_SCAFFOLD_TARGET, change_summary=B011_APP_README_HYGIENE_SUMMARY, change_type="SOURCE_MODIFICATION")
    assert_no_acceptance("wrong change type", accepted_status, wrong_type_args, errors)
    return errors


def validate_b011_app_readme_hygiene_tooling_warning_acceptance() -> List[str]:
    errors: List[str] = []
    args = SimpleNamespace(
        target=B011_APP_README_HYGIENE_TOOLING_TARGET,
        change_summary=B011_APP_README_HYGIENE_TOOLING_SUMMARY,
        change_type="SOURCE_MODIFICATION",
    )
    accepted_status = acceptance_status(B011_APP_README_HYGIENE_TOOLING_FILES, B011_APP_README_HYGIENE_TOOLING_TARGET)
    assert_history_watch_accepted("B011 app README hygiene tooling acceptance", accepted_status, args, B011_APP_README_HYGIENE_TOOLING_RULE, errors)

    negative_status_cases = {
        "app file changed": acceptance_status([*B011_APP_README_HYGIENE_TOOLING_FILES, "app/README.md"], B011_APP_README_HYGIENE_TOOLING_TARGET),
        "generated governance artifact changed": acceptance_status([*B011_APP_README_HYGIENE_TOOLING_FILES, "80-generated-inventory/latest_governance_pipeline_result.json"], B011_APP_README_HYGIENE_TOOLING_TARGET),
        "package.json changed": acceptance_status([*B011_APP_README_HYGIENE_TOOLING_FILES, "package.json"], B011_APP_README_HYGIENE_TOOLING_TARGET),
        "missing fixture coverage file": acceptance_status(["tools/zpe_governance_pipeline.py", B011_APP_README_HYGIENE_TOOLING_TARGET], B011_APP_README_HYGIENE_TOOLING_TARGET),
        "mutation blockers nonzero": acceptance_status(B011_APP_README_HYGIENE_TOOLING_FILES, B011_APP_README_HYGIENE_TOOLING_TARGET),
        "wrong target": acceptance_status(B011_APP_README_HYGIENE_TOOLING_FILES, "README.md"),
        "route verification not VERIFIED": acceptance_status(B011_APP_README_HYGIENE_TOOLING_FILES, B011_APP_README_HYGIENE_TOOLING_TARGET),
        "source expansion preflight not READY": acceptance_status(B011_APP_README_HYGIENE_TOOLING_FILES, B011_APP_README_HYGIENE_TOOLING_TARGET),
        "source complexity actionable surfaces nonzero": acceptance_status(B011_APP_README_HYGIENE_TOOLING_FILES, B011_APP_README_HYGIENE_TOOLING_TARGET),
        "B011 app README hygiene regression failing": acceptance_status(B011_APP_README_HYGIENE_TOOLING_FILES, B011_APP_README_HYGIENE_TOOLING_TARGET),
    }
    negative_status_cases["mutation blockers nonzero"]["mutation_plan_blocking_surface_count"] = 1
    negative_status_cases["route verification not VERIFIED"]["route_verification_status"] = "REVIEW"
    negative_status_cases["source expansion preflight not READY"]["source_expansion_preflight_status"] = "REVIEW"
    negative_status_cases["source complexity actionable surfaces nonzero"]["source_complexity_actionable_review_surface_count"] = 1
    negative_status_cases["B011 app README hygiene regression failing"]["b011_app_readme_hygiene_regression"] = {"status": "FAILED"}
    for label, status in negative_status_cases.items():
        assert_no_acceptance(label, status, args, errors)

    wrong_summary_args = SimpleNamespace(target=B011_APP_README_HYGIENE_TOOLING_TARGET, change_summary="Add broader B011 governance acceptance", change_type="SOURCE_MODIFICATION")
    assert_no_acceptance("wrong summary", accepted_status, wrong_summary_args, errors)
    wrong_type_args = SimpleNamespace(target=B011_APP_README_HYGIENE_TOOLING_TARGET, change_summary=B011_APP_README_HYGIENE_TOOLING_SUMMARY, change_type="PR_GOVERNANCE_VALIDATION")
    assert_no_acceptance("wrong change type", accepted_status, wrong_type_args, errors)
    return errors


def validate_pipeline_hardening_warning_acceptance() -> List[str]:
    errors: List[str] = []
    args = SimpleNamespace(
        target=PIPELINE_HARDENING_TARGET,
        change_summary=PIPELINE_HARDENING_SUMMARY,
        change_type="PR_GOVERNANCE_VALIDATION",
    )
    accepted_status = acceptance_status(PIPELINE_HARDENING_FILES, PIPELINE_HARDENING_TARGET)
    assert_history_watch_accepted("Pipeline hardening acceptance", accepted_status, args, PIPELINE_HARDENING_RULE, errors)

    negative_status_cases = {
        "app file changed": acceptance_status([*PIPELINE_HARDENING_FILES, "app/README.md"], PIPELINE_HARDENING_TARGET),
        "generated governance artifact changed": acceptance_status([*PIPELINE_HARDENING_FILES, "80-generated-inventory/latest_governance_pipeline_result.json"], PIPELINE_HARDENING_TARGET),
        "package.json changed": acceptance_status([*PIPELINE_HARDENING_FILES, "package.json"], PIPELINE_HARDENING_TARGET),
        "mutation blockers nonzero": acceptance_status(PIPELINE_HARDENING_FILES, PIPELINE_HARDENING_TARGET),
        "wrong target": acceptance_status(PIPELINE_HARDENING_FILES, "README.md"),
        "route verification not VERIFIED": acceptance_status(PIPELINE_HARDENING_FILES, PIPELINE_HARDENING_TARGET),
        "source expansion preflight not READY": acceptance_status(PIPELINE_HARDENING_FILES, PIPELINE_HARDENING_TARGET),
        "source complexity actionable surfaces nonzero": acceptance_status(PIPELINE_HARDENING_FILES, PIPELINE_HARDENING_TARGET),
        "B011 placeholder scaffold regression failing": acceptance_status(PIPELINE_HARDENING_FILES, PIPELINE_HARDENING_TARGET),
    }
    negative_status_cases["mutation blockers nonzero"]["mutation_plan_blocking_surface_count"] = 1
    negative_status_cases["route verification not VERIFIED"]["route_verification_status"] = "REVIEW"
    negative_status_cases["source expansion preflight not READY"]["source_expansion_preflight_status"] = "REVIEW"
    negative_status_cases["source complexity actionable surfaces nonzero"]["source_complexity_actionable_review_surface_count"] = 1
    negative_status_cases["B011 placeholder scaffold regression failing"]["placeholder_targeting_regression"] = {"status": "FAILED"}
    for label, status in negative_status_cases.items():
        assert_no_acceptance(label, status, args, errors)

    wrong_summary_args = SimpleNamespace(target=PIPELINE_HARDENING_TARGET, change_summary="PR governance validation for Broader pipeline change", change_type="PR_GOVERNANCE_VALIDATION")
    assert_no_acceptance("wrong title/change summary", accepted_status, wrong_summary_args, errors)
    wrong_type_args = SimpleNamespace(target=PIPELINE_HARDENING_TARGET, change_summary=PIPELINE_HARDENING_SUMMARY, change_type="SOURCE_MODIFICATION")
    assert_no_acceptance("wrong change type", accepted_status, wrong_type_args, errors)
    return errors


def b028_acceptance_status(include_pr_context: bool = True) -> Dict[str, object]:
    status = acceptance_status([B028_ACCEPTANCE_FILE], B028_ACCEPTANCE_TARGET, "NO_CHANGED_ACTIVE_SOURCE_DOCUMENT_FALLBACK")
    status["snapshot_status"] = "CAUTION"
    status["trend_status"] = "WATCH"
    status["ai_packet_status"] = "CAUTION"
    if not include_pr_context:
        return status
    status["pr_context_repo"] = "jessevrable/zpe-system"
    status["pr_context_pr_number"] = 131
    status["pr_context_pr_title"] = "[codex] Add B027 static read model representation"
    status["pr_context_base_ref"] = "main"
    status["pr_context_head_ref"] = "codex/b027-static-ts-read-model-representation"
    status["pr_context_head_sha"] = "2cff6c5db86c5be0915e22196aa6c576a07e0342"
    return status


def validate_b028_app_artifact_warning_acceptance() -> List[str]:
    errors: List[str] = []
    ci_args = SimpleNamespace(
        target=B028_ACCEPTANCE_TARGET,
        change_summary=B028_ACCEPTANCE_SUMMARY,
        change_type="PR_GOVERNANCE_VALIDATION",
    )
    pr_auto_args = SimpleNamespace(
        target=B028_ACCEPTANCE_TARGET,
        change_summary="Manual command-runner governance validation",
        change_type="MANUAL_COMMAND_RUNNER_GOVERNANCE_VALIDATION",
    )
    fallback_status = b028_acceptance_status(include_pr_context=False)
    accepted_status = b028_acceptance_status()
    assert_b028_warning_acceptance("B028 PR #131 normal PR governance acceptance", fallback_status, ci_args, errors)
    assert_b028_warning_acceptance("B028 PR #131 PR_AUTO governance acceptance", accepted_status, pr_auto_args, errors)

    negative_status_cases = {
        "extra changed file": b028_acceptance_status(),
        "package manifest": b028_acceptance_status(),
        "active source document changed": b028_acceptance_status(),
        "related active source document": b028_acceptance_status(),
        "wrong target": b028_acceptance_status(),
        "wrong reason": b028_acceptance_status(),
        "route verification finding": b028_acceptance_status(),
        "source expansion not ready": b028_acceptance_status(),
        "source expansion finding": b028_acceptance_status(),
        "source complexity actionable surface": b028_acceptance_status(),
        "stale route finding": b028_acceptance_status(),
        "mutation blocker": b028_acceptance_status(),
        "extra warning surface": b028_acceptance_status(),
        "blocking snapshot": b028_acceptance_status(),
        "wrong PR number": b028_acceptance_status(),
        "wrong head sha": b028_acceptance_status(),
    }
    negative_status_cases["extra changed file"]["changed_files"] = [B028_ACCEPTANCE_FILE, "README.md"]
    negative_status_cases["package manifest"]["changed_files"] = [B028_ACCEPTANCE_FILE, "package.json"]
    negative_status_cases["active source document changed"]["changed_file_active_source_document_count"] = 1
    negative_status_cases["related active source document"]["changed_file_related_active_source_document_count"] = 1
    negative_status_cases["wrong target"]["changed_file_primary_target"] = "20-build-readiness/ZPE-BUILD-028_B027_APP_ARTIFACT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md"
    negative_status_cases["wrong reason"]["changed_file_target_selection_reason"] = "CHANGED_FILE_RELATED_ACTIVE_SOURCE_DOCUMENT"
    negative_status_cases["route verification finding"]["route_verification_finding_count"] = 1
    negative_status_cases["source expansion not ready"]["source_expansion_preflight_status"] = "REVIEW"
    negative_status_cases["source expansion finding"]["source_expansion_preflight_finding_count"] = 1
    negative_status_cases["source complexity actionable surface"]["source_complexity_actionable_review_surface_count"] = 1
    negative_status_cases["stale route finding"]["stale_route_review_finding_count"] = 1
    negative_status_cases["mutation blocker"]["mutation_plan_blocking_surface_count"] = 1
    negative_status_cases["extra warning surface"]["authority_boundary_status"] = "REVIEW"
    negative_status_cases["blocking snapshot"]["snapshot_status"] = "BLOCKED"
    negative_status_cases["wrong PR number"]["pr_context_pr_number"] = 130
    negative_status_cases["wrong head sha"]["pr_context_head_sha"] = "0000000000000000000000000000000000000000"
    for label, status in negative_status_cases.items():
        assert_no_acceptance(label, status, pr_auto_args, errors)

    wrong_summary_args = SimpleNamespace(target=B028_ACCEPTANCE_TARGET, change_summary="PR governance validation for Broader B027 change", change_type="PR_GOVERNANCE_VALIDATION")
    assert_no_acceptance("wrong summary fallback", fallback_status, wrong_summary_args, errors)
    wrong_type_args = SimpleNamespace(target=B028_ACCEPTANCE_TARGET, change_summary=B028_ACCEPTANCE_SUMMARY, change_type="SOURCE_MODIFICATION")
    assert_no_acceptance("wrong change type fallback", fallback_status, wrong_type_args, errors)
    return errors


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Validate governance reporting fixture output.")
    parser.add_argument(
        "--fixture-dir",
        default=str(DEFAULT_FIXTURE_DIR),
        help="Fixture directory containing generated inventory artifacts and expected strings.",
    )
    args = parser.parse_args(list(argv))
    fixture_dir = Path(args.fixture_dir)
    pr_summary, dashboard, expectations = render_fixture(fixture_dir)
    errors: List[str] = []
    errors.extend(require_strings("PR summary", pr_summary, expectations.get("pr_summary_contains", [])))
    errors.extend(require_strings("Governance dashboard", dashboard, expectations.get("dashboard_contains", [])))
    errors.extend(forbid_strings("PR summary", pr_summary, expectations.get("forbidden_any", [])))
    errors.extend(forbid_strings("Governance dashboard", dashboard, expectations.get("forbidden_any", [])))
    errors.extend(validate_changed_file_targeting(REPO_ROOT))
    errors.extend(validate_placeholder_targeting_warning_acceptance())
    errors.extend(validate_placeholder_scaffold_warning_acceptance())
    errors.extend(validate_b011_app_readme_hygiene_warning_acceptance())
    errors.extend(validate_b011_app_readme_hygiene_tooling_warning_acceptance())
    errors.extend(validate_pipeline_hardening_warning_acceptance())
    errors.extend(validate_b028_app_artifact_warning_acceptance())
    if errors:
        print("ZPE reporting fixture check FAILED:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1
    print("ZPE reporting fixture check passed.")
    print(f"- PR summary expected strings: {len(expectations.get('pr_summary_contains', []))}")
    print(f"- Dashboard expected strings: {len(expectations.get('dashboard_contains', []))}")
    print(f"- Forbidden strings checked: {len(expectations.get('forbidden_any', []))}")
    print("- Changed-file targeting fixture checks: 5")
    print("- Placeholder targeting warning acceptance checks: 3")
    print("- Placeholder scaffold warning acceptance checks: 11")
    print("- B011 app README hygiene warning acceptance checks: 14")
    print("- B011 app README hygiene tooling acceptance checks: 13")
    print("- Pipeline hardening warning acceptance checks: 12")
    print("- B028 app artifact warning acceptance checks: 22")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
