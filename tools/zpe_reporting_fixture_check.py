#!/usr/bin/env python3
"""Validate generated governance reporting against committed fixture expectations."""

from __future__ import annotations

import argparse
import copy
import json
import os
import shutil
import sys
import tempfile
from pathlib import Path
from types import SimpleNamespace
from typing import Dict, Iterable, List, Tuple
from unittest.mock import patch

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_FIXTURE_DIR = REPO_ROOT / "tests" / "fixtures" / "reporting" / "pr_auto_review_context"
DEFAULTS_FILENAME = "fixture_generated_defaults.json"
EXPECTATIONS_FILENAME = "expected_strings.json"

if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from tools import zpe_changed_file_targets  # noqa: E402
from tools import zpe_b079_warning_acceptance  # noqa: E402
from tools import zpe_b081_warning_acceptance  # noqa: E402
from tools import zpe_governance_dashboard  # noqa: E402
from tools import zpe_governance_pipeline  # noqa: E402
from tools import zpe_pr_governance_summary  # noqa: E402
from tools import zpe_pr_run_context  # noqa: E402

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


def validate_pruned_markdown_discovery() -> List[str]:
    errors: List[str] = []
    with tempfile.TemporaryDirectory(prefix="zpe-target-discovery-") as temp_dir:
        root = Path(temp_dir) / "repo"
        source_dir = root / "20-build-readiness"
        source_dir.mkdir(parents=True)
        source_path = source_dir / "ZPE-TEST-001.md"
        source_path.write_text(
            "DOC_ID: ZPE-TEST-001\nDOC_TITLE: Test source\nDOC_TYPE: CONTRACT\nSTATUS: ACTIVE\n"
            "RELATED_DOCS:\n- tools/example.py\n",
            encoding="utf-8",
        )
        (root / "README.md").write_text("Fixture root\n", encoding="utf-8")
        for skipped_name in zpe_changed_file_targets.SKIP_DIRS:
            skipped = root / skipped_name
            skipped.mkdir()
            (skipped / "ignored.md").write_text("DOC_ID: IGNORED\nSTATUS: ACTIVE\n", encoding="utf-8")
        nested_skip = source_dir / "node_modules"
        nested_skip.mkdir()
        (nested_skip / "ignored.md").write_text("DOC_ID: IGNORED\nSTATUS: ACTIVE\n", encoding="utf-8")

        # A guard on scandir proves ignored directories are never entered.
        original_scandir = os.scandir

        def guarded_scandir(path: object):
            try:
                parts = Path(path).relative_to(root).parts
            except ValueError:
                parts = ()
            if any(part in zpe_changed_file_targets.SKIP_DIRS for part in parts):
                raise AssertionError(f"Entered an ignored target-discovery directory: {path}")
            return original_scandir(path)

        try:
            with patch.object(os, "scandir", side_effect=guarded_scandir):
                found = [path.relative_to(root).as_posix() for path in zpe_changed_file_targets.iter_markdown_files(root)]
                report = zpe_changed_file_targets.select_targets(root, ["tools/example.py"])
        except AssertionError as exc:
            errors.append(str(exc))
            return errors

        if found != ["20-build-readiness/ZPE-TEST-001.md", "README.md"]:
            errors.append(f"Pruned target discovery changed source ordering or included ignored files: {found}")
        if report.get("primary_target") != "20-build-readiness/ZPE-TEST-001.md":
            errors.append("Pruned target discovery failed to map a changed tool to its ACTIVE source.")
        if report.get("target_selection_reason") != "CHANGED_FILE_RELATED_ACTIVE_SOURCE_DOCUMENT":
            errors.append("Pruned target discovery changed RELATED_DOCS target-selection reason.")

        outside = Path(temp_dir) / "outside"
        outside.mkdir()
        (outside / "outside.md").write_text("DOC_ID: OUTSIDE\nSTATUS: ACTIVE\n", encoding="utf-8")
        directory_link = root / "linked-source"
        try:
            os.symlink(outside, directory_link, target_is_directory=True)
        except OSError:
            # Windows hosts may not permit creating symlinks for an unprivileged test process.
            pass
        else:
            linked_found = list(zpe_changed_file_targets.iter_markdown_files(root))
            if any(path.parts[-2:] == ("linked-source", "outside.md") for path in linked_found):
                errors.append("Pruned target discovery followed a directory symlink outside the source tree.")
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


def b079_status() -> Dict[str, object]:
    status = acceptance_status(
        zpe_b079_warning_acceptance.PR_FILES,
        zpe_b079_warning_acceptance.B078_PATH,
        "CHANGED_FILE_RELATED_ACTIVE_SOURCE_DOCUMENT",
    )
    status.update(
        {
            "snapshot_status": "CAUTION",
            "trend_status": "WATCH",
            "history_report_status": "WATCH",
            "ai_packet_status": "CAUTION",
            "source_complexity_actionable_review_surface_count": 38,
            "actionable_overlap_collisions": 100,
            "changed_file_active_source_document_count": 0,
            "changed_file_related_active_source_document_count": 1,
        }
    )
    return status


def b080_lineage_step(
    number: int,
    title: str,
    head_ref: str,
    head_sha: str,
    merge_sha: str,
    parent_sha: str,
    files: List[str],
    merged_at: str,
    *,
    current_main: bool = False,
) -> Dict[str, object]:
    return {
        "status": "VERIFIED",
        "repo": "jessevrable/zpe-system",
        "pr_number": number,
        "pr_title": title,
        "pr_state": "MERGED",
        "pr_is_draft": False,
        "base_ref": "main",
        "head_ref": head_ref,
        "final_head_sha": head_sha,
        "merge_commit_sha": merge_sha,
        "merged_at": merged_at,
        "merged_by": "jessevrable",
        "changed_files": list(files),
        "effective_changed_files": list(files),
        "merge_parent_shas": [parent_sha, head_sha],
        "current_main_contains_merge": True,
        "current_main_equals_merge_commit": current_main,
        "no_later_main_advancement": current_main,
        "final_head_is_last_pr_commit": True,
        "reviewed_head_represented": True,
        "effective_diff_matches_pr": True,
    }


def b079_context(stage: str, run_mode: str = "PR_AUTO") -> Dict[str, object]:
    current_base = zpe_b079_warning_acceptance.EVIDENCE_BASE_SHA
    commits: List[Dict[str, object]] = []
    files: List[str] = []
    consumer_files: List[str] = []
    first_parent: List[str] = []
    current_base_first_parent: List[str] = []
    consumer_provenance: Dict[str, object] = {"status": "MISSING"}
    owner_attestation: Dict[str, object] = {
        "status": "MISSING",
        "marker": zpe_b079_warning_acceptance.OWNER_ATTESTATION_MARKER,
    }
    if stage in {"POST_B079", "POST_REPAIR"}:
        current_base = zpe_b079_warning_acceptance.B079_SOURCE_MERGE_SHA
        commits = [{"sha": sha, "parents": [], "subject": "fixture"} for sha in zpe_b079_warning_acceptance.B079_SOURCE_COMMITS]
        files = list(zpe_b079_warning_acceptance.B079_SOURCE_FILES)
    if stage == "POST_REPAIR":
        current_base = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
        repair_head = "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
        commits.extend(
            {"sha": sha, "parents": [], "subject": "fixture merge"}
            for sha in [
                zpe_b079_warning_acceptance.ORIGINAL_CONSUMER_MERGE_SHA,
                zpe_b079_warning_acceptance.B080_SOURCE_MERGE_SHA,
                current_base,
            ]
        )
        consumer_files = sorted(
            set(zpe_b079_warning_acceptance.CONSUMER_FILES)
            | set(zpe_b079_warning_acceptance.B080_SOURCE_FILES)
            | set(zpe_b079_warning_acceptance.REPAIR_FILES)
        )
        files = sorted(set(files) | set(consumer_files))
        first_parent = [
            zpe_b079_warning_acceptance.ORIGINAL_CONSUMER_MERGE_SHA,
            zpe_b079_warning_acceptance.B080_SOURCE_MERGE_SHA,
            current_base,
        ]
        current_base_first_parent = [
            zpe_b079_warning_acceptance.B079_SOURCE_MERGE_SHA,
            *first_parent,
        ]
        validation_evidence = {
            "status": "VERIFIED",
            "workflow_run_id": 424242,
            "workflow_name": "ZPE Command Runner",
            "workflow_event": "workflow_dispatch",
            "workflow_path": zpe_b079_warning_acceptance.CONSUMER_WORKFLOW_PATH,
            "workflow_head_branch": zpe_b079_warning_acceptance.CONSUMER_HEAD_BRANCH,
            "workflow_head_sha": zpe_b079_warning_acceptance.ORIGINAL_CONSUMER_HEAD_SHA,
            "checkout_step_result": "success",
            "fetch_step_result": "success",
            "worktree_step_result": "success",
            "context_step_result": "success",
            "pipeline_step_result": "failure",
            "evidence_collection_step_result": "success",
            "summary_step_result": "success",
            "summary_post_step_result": "success",
            "artifact_upload_step_result": "success",
        }
        b079_source = b080_lineage_step(
            245,
            "[codex] Add B079 exact PR #244 warning-evidence route",
            "codex/b079-pr244-warning-evidence-route",
            zpe_b079_warning_acceptance.B079_SOURCE_HEAD_SHA,
            zpe_b079_warning_acceptance.B079_SOURCE_MERGE_SHA,
            zpe_b079_warning_acceptance.EVIDENCE_BASE_SHA,
            zpe_b079_warning_acceptance.B079_SOURCE_FILES,
            "2026-08-04T14:39:45Z",
        )
        original_consumer = b080_lineage_step(
            zpe_b079_warning_acceptance.CONSUMER_PR_NUMBER,
            zpe_b079_warning_acceptance.CONSUMER_PR_TITLE,
            zpe_b079_warning_acceptance.CONSUMER_HEAD_BRANCH,
            zpe_b079_warning_acceptance.ORIGINAL_CONSUMER_HEAD_SHA,
            zpe_b079_warning_acceptance.ORIGINAL_CONSUMER_MERGE_SHA,
            zpe_b079_warning_acceptance.B079_SOURCE_MERGE_SHA,
            zpe_b079_warning_acceptance.CONSUMER_FILES,
            "2026-08-05T14:36:31Z",
        )
        original_consumer["validation_evidence"] = validation_evidence
        b080_source = b080_lineage_step(
            247,
            "[codex] Add B080 activation-repair authorization",
            "codex/b080-b079-activation-repair-authorization",
            zpe_b079_warning_acceptance.B080_SOURCE_HEAD_SHA,
            zpe_b079_warning_acceptance.B080_SOURCE_MERGE_SHA,
            zpe_b079_warning_acceptance.ORIGINAL_CONSUMER_MERGE_SHA,
            zpe_b079_warning_acceptance.B080_SOURCE_FILES,
            "2026-08-06T16:15:12Z",
        )
        final_repair = b080_lineage_step(
            248,
            "[codex] Repair exact B080 activation consumer",
            "codex/b080-exact-activation-repair-consumer",
            repair_head,
            current_base,
            zpe_b079_warning_acceptance.B080_SOURCE_MERGE_SHA,
            zpe_b079_warning_acceptance.REPAIR_FILES,
            "2026-08-07T00:00:00Z",
            current_main=True,
        )
        consumer_provenance = {
            "status": "VERIFIED",
            "repo": "jessevrable/zpe-system",
            "steps": {
                "b079_source": b079_source,
                "original_consumer": original_consumer,
                "b080_source": b080_source,
                "final_repair": final_repair,
            },
            "repair_candidate_count": 1,
            "pr_number": final_repair["pr_number"],
            "pr_title": final_repair["pr_title"],
            "pr_state": "MERGED",
            "pr_is_draft": False,
            "base_ref": "main",
            "head_ref": final_repair["head_ref"],
            "final_head_sha": repair_head,
            "merge_commit_sha": current_base,
            "merged_at": final_repair["merged_at"],
            "merged_by": zpe_b079_warning_acceptance.CONSUMER_EXPECTED_MERGED_BY,
            "changed_files": list(zpe_b079_warning_acceptance.REPAIR_FILES),
            "effective_changed_files": list(zpe_b079_warning_acceptance.REPAIR_FILES),
            "current_main_equals_merge_commit": True,
            "no_later_main_advancement": True,
            "final_head_is_last_pr_commit": True,
            "reviewed_head_represented": True,
            "effective_diff_matches_pr": True,
            "validation_evidence": validation_evidence,
        }
        owner_attestation = {
            "status": "VERIFIED",
            "marker": zpe_b079_warning_acceptance.OWNER_ATTESTATION_MARKER,
            "comment_id": 12345,
            "comment_url": "https://github.com/jessevrable/zpe-system/pull/244#issuecomment-12345",
            "created_at": "2026-08-07T00:01:00Z",
            "author": "jessevrable",
            "case_id": zpe_b079_warning_acceptance.CASE_ID,
            "repository": "jessevrable/zpe-system",
            "pr_number": 244,
            "pr_head_sha": zpe_b079_warning_acceptance.HEAD_SHA,
            "consumer_merge_sha": current_base,
            "no_cloud_resource_mutation": True,
            "no_deployment": True,
            "no_phase_b": True,
            "no_new_independent_b078_blocker": True,
            "created_after_consumer_merge": True,
            "created_after_repair_merge": True,
        }
    candidate_sha = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
    return {
        "repo": "jessevrable/zpe-system",
        "pr_number": 244,
        "pr_title": "[codex] Implement B078 Cloud Run Phase A",
        "pr_state": "OPEN",
        "pr_is_draft": True,
        "pr_mergeable": "MERGEABLE",
        "base_ref": "main",
        "current_base_sha": current_base,
        "observed_main_sha": current_base,
        "head_ref": "codex/current-main-cloud-run-continuous-hosting",
        "head_sha": zpe_b079_warning_acceptance.HEAD_SHA,
        "merge_base_sha": zpe_b079_warning_acceptance.EVIDENCE_BASE_SHA,
        "candidate_sha": candidate_sha,
        "identity_evidence_source": "VERIFIED_GITHUB_PR_CONTEXT",
        "implementation_scope": "B078_CLOUD_RUN_PHASE_A",
        "b078_status": "ACTIVE",
        "resolved_target": zpe_b079_warning_acceptance.B078_PATH,
        "target_selection_reason": "CHANGED_FILE_RELATED_ACTIVE_SOURCE_DOCUMENT",
        "changed_file_count": 13,
        "active_source_document_count": 0,
            "related_active_source_document_count": 1,
            "preexisting_accepted_warning_surfaces": [],
        "changed_files": list(zpe_b079_warning_acceptance.PR_FILES),
        "commit_shas": list(zpe_b079_warning_acceptance.PR_COMMITS),
        "run_mode": run_mode,
        "head_checkout_matches": run_mode == "PR_AUTO",
        "candidate_checkout_matches": run_mode == "PR_EVENT",
        "tooling_source_sha": current_base if run_mode == "PR_AUTO" else candidate_sha,
        "focused_validation": {
            "status": "PASSED",
            "evidence_classification": "IMMUTABLE_HISTORICAL_PROVENANCE",
            "head_sha": zpe_b079_warning_acceptance.HEAD_SHA,
            "run_number": zpe_b079_warning_acceptance.HISTORICAL_RUN["run_number"],
            "workflow_run_id": zpe_b079_warning_acceptance.HISTORICAL_RUN["workflow_run_id"],
            "job_id": zpe_b079_warning_acceptance.HISTORICAL_RUN["job_id"],
        },
        "consumer_provenance": consumer_provenance,
        "owner_attestation": owner_attestation,
        "cloud_resource_mutation_count": 0 if stage == "POST_REPAIR" else "UNKNOWN",
        "deployment_count": 0 if stage == "POST_REPAIR" else "UNKNOWN",
        "phase_b_started": False if stage == "POST_REPAIR" else "UNKNOWN",
        "independent_b078_blockers": [] if stage == "POST_REPAIR" else "UNKNOWN",
        "current_base_descends_from_evidence_base": True,
        "current_base_advancement_commits": commits,
        "current_base_advancement_files": files,
        "consumer_advancement_files": consumer_files,
        "consumer_first_parent_commits": first_parent,
        "current_base_first_parent_commits": current_base_first_parent,
    }


def b079_live_metrics() -> Dict[str, object]:
    return {
        "warning_tuple": dict(zpe_b079_warning_acceptance.EXPECTED_WARNINGS),
        "inventory_entries": 148,
        "total_overlap_collisions": 118,
        "actionable_overlap_collisions": 100,
        "source_complexity_actionable_review_surface_count": 38,
        "retrieval_determinism_status": "REVIEW",
        "retrieval_determinism_finding_count": 6,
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


def b079_comparison(context: Dict[str, object]) -> Dict[str, object]:
    metrics = b079_live_metrics()
    return {
        "case_id": zpe_b079_warning_acceptance.CASE_ID,
        "acceptance_rule": zpe_b079_warning_acceptance.ACCEPTANCE_RULE,
        "current_base_sha": context["current_base_sha"],
        "candidate_sha": context["candidate_sha"],
        "head_sha": zpe_b079_warning_acceptance.HEAD_SHA,
        "merge_base_sha": zpe_b079_warning_acceptance.EVIDENCE_BASE_SHA,
        "metrics_equal": True,
        "warning_tuple_equal": True,
        "options": dict(zpe_b079_warning_acceptance.COMPARISON_OPTIONS),
        "tooling_digest": "fixture-tooling-digest",
        "base_tooling_digest": "fixture-tooling-digest",
        "candidate_tooling_digest": "fixture-tooling-digest",
        "base_history_digest": "fixture-history-digest",
        "candidate_history_digest": "fixture-history-digest",
        "base_run": {"expected_warning_gate": True},
        "candidate_run": {"expected_warning_gate": True},
        "base_metrics": dict(metrics),
        "candidate_metrics": dict(metrics),
    }


def validate_b079_exact_warning_acceptance() -> List[str]:
    errors: List[str] = []
    args = SimpleNamespace(
        target=zpe_b079_warning_acceptance.B078_PATH,
        change_summary="Manual command-runner governance validation",
        change_type="MANUAL_COMMAND_RUNNER_GOVERNANCE_VALIDATION",
    )
    for stage in ["HISTORICAL_BASE", "POST_B079"]:
        context = b079_context(stage)
        comparison = b079_comparison(context)
        decision = zpe_b079_warning_acceptance.evaluate_b079_acceptance(
            b079_status(), args, REPO_ROOT, context=context, comparison=comparison
        )
        if decision.get("applied") is True:
            errors.append(f"B079 pre-repair fixture did not fail closed for {stage}: {decision.get('failures', [])}")
        historical = decision.get("historical_evidence", {})
        if not isinstance(historical, dict) or historical.get("base_sha") != zpe_b079_warning_acceptance.EVIDENCE_BASE_SHA:
            errors.append(f"B079 historical provenance was not preserved for {stage}.")

    for run_mode in ["PR_AUTO", "PR_EVENT"]:
        context = b079_context("POST_REPAIR", run_mode)
        comparison = b079_comparison(context)
        decision = zpe_b079_warning_acceptance.evaluate_b079_acceptance(
            b079_status(), args, REPO_ROOT, context=context, comparison=comparison
        )
        records = zpe_b079_warning_acceptance.accepted_warning_records(decision)
        if decision.get("applied") is not True or len(records) != 4:
            errors.append(f"B079 post-repair fixture did not apply for {run_mode}: {decision.get('failures', [])}")
        if any(record.get("acceptance_effect") != "REVIEW_EVIDENCE_ONLY" for record in records):
            errors.append(f"B079 positive fixture did not preserve REVIEW_EVIDENCE_ONLY for {run_mode}.")

    base_context = b079_context("POST_REPAIR")
    base_comparison = b079_comparison(base_context)
    negatives: List[Tuple[str, Dict[str, object], Dict[str, object], Dict[str, object]]] = []

    def negative(label: str) -> Tuple[Dict[str, object], Dict[str, object], Dict[str, object]]:
        status = b079_status()
        context = json.loads(json.dumps(base_context))
        comparison = json.loads(json.dumps(base_comparison))
        negatives.append((label, status, context, comparison))
        return status, context, comparison

    negative("wrong head")[1]["head_sha"] = "0" * 40
    negative("wrong repository")[1]["repo"] = "someone/else"
    negative("wrong title")[1]["pr_title"] = "Changed title"
    negative("closed PR")[1]["pr_state"] = "CLOSED"
    negative("wrong base ref")[1]["base_ref"] = "release"
    negative("wrong head branch")[1]["head_ref"] = "codex/other"
    negative("extra head commit")[1]["commit_shas"].append("1" * 40)
    negative("changed commit set")[1]["commit_shas"][0] = "2" * 40
    negative("changed files")[1]["changed_files"].append("app/extra.ts")
    negative("changed merge base")[1]["merge_base_sha"] = "0" * 40
    negative("current base not observed main")[1]["observed_main_sha"] = "3" * 40
    negative("current main not descended")[1]["current_base_descends_from_evidence_base"] = False
    negative("unrelated base advancement")[1]["current_base_advancement_files"].append("README.md")
    negative("unauthorized consumer file")[1]["consumer_advancement_files"].append("package.json")
    missing_merge = negative("missing B079 merge")[1]
    missing_merge["current_base_sha"] = "4" * 40
    missing_merge["observed_main_sha"] = "4" * 40
    missing_merge["tooling_source_sha"] = "4" * 40
    missing_merge["current_base_advancement_commits"] = []
    missing_merge["current_base_advancement_files"] = []
    missing_merge["consumer_advancement_files"] = []
    missing_merge["consumer_first_parent_commits"] = []
    negative("second consumer advancement")[1]["current_base_first_parent_commits"].append("5" * 40)
    negative("different consumer PR")[1]["consumer_provenance"]["steps"]["original_consumer"]["pr_number"] = 245
    open_consumer = negative("open draft consumer")[1]["consumer_provenance"]["steps"]["original_consumer"]
    open_consumer["pr_state"] = "OPEN"
    open_consumer["pr_is_draft"] = True
    negative("wrong consumer title")[1]["consumer_provenance"]["steps"]["original_consumer"]["pr_title"] = "Different consumer"
    negative("wrong consumer branch")[1]["consumer_provenance"]["steps"]["original_consumer"]["head_ref"] = "codex/other"
    negative("wrong merged consumer head")[1]["consumer_provenance"]["steps"]["original_consumer"]["final_head_sha"] = "6" * 40
    negative("wrong consumer merge commit")[1]["consumer_provenance"]["steps"]["original_consumer"]["merge_commit_sha"] = "7" * 40
    negative("wrong consumer merger")[1]["consumer_provenance"]["steps"]["original_consumer"]["merged_by"] = "github-actions[bot]"
    negative("same consumer filenames different contents")[1]["consumer_provenance"]["steps"]["original_consumer"]["effective_diff_matches_pr"] = False
    negative("extra consumer commit")[1]["consumer_provenance"]["steps"]["original_consumer"]["final_head_is_last_pr_commit"] = False
    later_main = negative("later main advancement")[1]["consumer_provenance"]
    later_main["current_main_equals_merge_commit"] = False
    later_main["no_later_main_advancement"] = False
    negative("missing GitHub consumer metadata")[1]["consumer_provenance"] = {}
    negative("missing consumer validation evidence")[1]["consumer_provenance"]["steps"]["original_consumer"]["validation_evidence"] = {}
    negative("stale consumer branch proof")[1]["consumer_provenance"]["steps"]["original_consumer"]["validation_evidence"]["workflow_head_sha"] = "8" * 40
    missing_repair = negative("missing repair SHA")[1]["consumer_provenance"]
    missing_repair["merge_commit_sha"] = ""
    missing_repair["steps"]["final_repair"]["merge_commit_sha"] = ""
    wrong_repair = negative("wrong repair SHA")[1]["consumer_provenance"]
    wrong_repair["merge_commit_sha"] = "7" * 40
    wrong_repair["steps"]["final_repair"]["merge_commit_sha"] = "7" * 40
    negative("missing owner attestation")[1]["owner_attestation"] = {}
    negative("malformed owner attestation")[1]["owner_attestation"]["status"] = "INVALID"
    negative("wrong owner attestation author")[1]["owner_attestation"]["author"] = "someone-else"
    negative("wrong attested PR head")[1]["owner_attestation"]["pr_head_sha"] = "9" * 40
    negative("wrong attested current main")[1]["owner_attestation"]["consumer_merge_sha"] = "f" * 40
    negative("stale owner attestation")[1]["owner_attestation"]["created_after_consumer_merge"] = False
    negative("pre-repair owner attestation")[1]["owner_attestation"]["created_after_repair_merge"] = False
    negative("owner reports cloud mutation")[1]["owner_attestation"]["no_cloud_resource_mutation"] = False
    negative("owner reports deployment")[1]["owner_attestation"]["no_deployment"] = False
    negative("owner reports Phase B")[1]["owner_attestation"]["no_phase_b"] = False
    negative("owner reports independent blocker")[1]["owner_attestation"]["no_new_independent_b078_blocker"] = False
    negative("B078 inactive")[1]["b078_status"] = "SUPERSEDED"
    negative("scope drift")[1]["implementation_scope"] = "B078_CLOUD_RUN_PHASE_B"
    negative("changed warning tuple")[2]["candidate_metrics"]["warning_tuple"]["ai_packet"] = "SAFE"
    negative("additional warning surface")[2]["candidate_metrics"]["warning_tuple"]["authority_boundary"] = "REVIEW"
    negative("warning disappeared")[2]["candidate_metrics"]["warning_tuple"].pop("governance_trends")
    negative("live metric regression")[2]["candidate_metrics"]["inventory_entries"] = 149
    negative("total overlap regression")[2]["candidate_metrics"]["total_overlap_collisions"] = 119
    negative("actionable overlap regression")[2]["candidate_metrics"]["actionable_overlap_collisions"] = 101
    negative("complexity regression")[2]["candidate_metrics"]["source_complexity_actionable_review_surface_count"] = 39
    negative("retrieval status regression")[2]["candidate_metrics"]["retrieval_determinism_status"] = "BLOCKED"
    negative("retrieval count regression")[2]["candidate_metrics"]["retrieval_determinism_finding_count"] = 7
    negative("route finding")[2]["candidate_metrics"]["route_verification_finding_count"] = 1
    negative("preflight finding")[2]["candidate_metrics"]["source_expansion_preflight_finding_count"] = 1
    negative("vocabulary finding")[2]["candidate_metrics"]["actionable_vocab_findings"] = 1
    negative("stale route finding")[2]["candidate_metrics"]["stale_route_review_finding_count"] = 1
    negative("mutation blocker")[2]["candidate_metrics"]["mutation_plan_blocking_surface_count"] = 1
    negative("non-warning blocker")[2]["candidate_metrics"]["blocking_surfaces"] = [{"surface": "route"}]
    negative("prior acceptance")[0]["preexisting_accepted_warning_surfaces"] = [{"surface": "governance_snapshot"}]
    negative("B078 authority drift")[1]["resolved_target"] = "README.md"
    negative("validation failure")[1]["focused_validation"]["status"] = "FAILED"
    negative("cloud mutation")[1]["cloud_resource_mutation_count"] = 1
    negative("deployment")[1]["deployment_count"] = 1
    negative("phase B started")[1]["phase_b_started"] = True
    negative("independent blocker")[1]["independent_b078_blockers"] = ["PACKAGING_BLOCKER"]
    negative("missing comparison")[2].clear()
    negative("wrong PR number")[1]["pr_number"] = 243
    negative("not draft")[1]["pr_is_draft"] = False
    negative("not mergeable")[1]["pr_mergeable"] = "CONFLICTING"
    negative("wrong target count")[1]["related_active_source_document_count"] = 2
    negative("unverified identity")[1]["identity_evidence_source"] = "UNVERIFIED"
    negative("manual run mode")[1]["run_mode"] = "MANUAL"
    negative("PR_AUTO old head tooling")[1]["tooling_source_sha"] = zpe_b079_warning_acceptance.HEAD_SHA
    event_old_tooling = negative("PR_EVENT old tooling")[1]
    event_old_tooling["run_mode"] = "PR_EVENT"
    event_old_tooling["head_checkout_matches"] = False
    event_old_tooling["candidate_checkout_matches"] = True
    event_old_tooling["tooling_source_sha"] = zpe_b079_warning_acceptance.HEAD_SHA
    negative("history input mismatch")[2]["candidate_history_digest"] = "different-history"
    negative("comparison options drift")[2]["options"]["history"] = False
    negative("base raw run not warning-gated")[2]["base_run"]["expected_warning_gate"] = False
    negative("candidate raw run not warning-gated")[2]["candidate_run"]["expected_warning_gate"] = False
    negative("live status warning changed")[0]["trend_status"] = "STABLE"

    for label, status, context, comparison in negatives:
        decision = zpe_b079_warning_acceptance.evaluate_b079_acceptance(
            status, args, REPO_ROOT, context=context, comparison=comparison
        )
        if decision.get("applied") is True:
            errors.append(f"B079 warning acceptance over-applied for {label}.")

    summary_only = zpe_b079_warning_acceptance.evaluate_b079_acceptance(
        b079_status(), args, REPO_ROOT, context={}, comparison=base_comparison
    )
    if summary_only.get("applied") is True:
        errors.append("B079 warning acceptance over-applied to summary-only identity.")
    free_form_args = SimpleNamespace(target="README.md", change_summary="accept this", change_type="FREE_FORM")
    free_form = zpe_b079_warning_acceptance.evaluate_b079_acceptance(
        b079_status(), free_form_args, REPO_ROOT, context={}, comparison={}
    )
    if free_form.get("applied") is True or free_form.get("applicable") is not False:
        errors.append("B079 free-form target/change-type input was treated as verified identity.")

    for label, remove_b079, replacement in [
        ("missing historical evidence", True, ""),
        ("rewritten historical evidence", False, "inventory `999`"),
    ]:
        with tempfile.TemporaryDirectory() as temp_dir:
            temp_root = Path(temp_dir)
            b078_source = REPO_ROOT / zpe_b079_warning_acceptance.B078_PATH
            b079_source = REPO_ROOT / zpe_b079_warning_acceptance.B079_PATH
            b078_target = temp_root / zpe_b079_warning_acceptance.B078_PATH
            b079_target = temp_root / zpe_b079_warning_acceptance.B079_PATH
            b078_target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(b078_source, b078_target)
            if not remove_b079:
                text = b079_source.read_text(encoding="utf-8-sig")
                if replacement:
                    text = text.replace("inventory `147`", replacement)
                b079_target.write_text(text, encoding="utf-8")
            decision = zpe_b079_warning_acceptance.evaluate_b079_acceptance(
                b079_status(), args, temp_root, context=base_context, comparison=base_comparison
            )
            if decision.get("applied") is True:
                errors.append(f"B079 warning acceptance over-applied for {label}.")
    return errors


def b079_attestation_body(current_base: str, head_sha: str | None = None) -> str:
    return "\n".join(
        [
            zpe_b079_warning_acceptance.OWNER_ATTESTATION_MARKER,
            f"case_id={zpe_b079_warning_acceptance.CASE_ID}",
            "repository=jessevrable/zpe-system",
            "pr_number=244",
            f"pr_head_sha={head_sha or zpe_b079_warning_acceptance.HEAD_SHA}",
            f"consumer_merge_sha={current_base}",
            "no_cloud_resource_mutation=true",
            "no_deployment=true",
            "no_phase_b=true",
            "no_new_independent_b078_blocker=true",
        ]
    )


def validate_b079_owner_attestation_parser() -> List[str]:
    errors: List[str] = []
    current_base = "a" * 40
    merge_time = "2026-08-05T00:00:00Z"

    def comment(body: str, author: str = "jessevrable", created_at: str = "2026-08-05T00:01:00Z", comment_id: int = 1) -> Dict[str, object]:
        return {
            "id": comment_id,
            "html_url": f"https://github.com/jessevrable/zpe-system/pull/244#issuecomment-{comment_id}",
            "created_at": created_at,
            "user": {"login": author},
            "body": body,
        }

    valid = comment(b079_attestation_body(current_base))
    cases: List[Tuple[str, object, str]] = [
        ("valid", [valid], "VERIFIED"),
        ("missing", [], "MISSING"),
        ("free-form prose", [comment("No cloud changes happened.")], "MISSING"),
        ("malformed", [comment(zpe_b079_warning_acceptance.OWNER_ATTESTATION_MARKER + "\ncase_id=broken")], "INVALID"),
        ("wrong author", [comment(b079_attestation_body(current_base), author="someone-else")], "INVALID"),
        ("wrong head", [comment(b079_attestation_body(current_base, "0" * 40))], "INVALID"),
        ("wrong main", [comment(b079_attestation_body("1" * 40))], "INVALID"),
        ("stale", [comment(b079_attestation_body(current_base), created_at="2026-08-04T23:59:59Z")], "INVALID"),
        (
            "latest marked comment controls",
            [valid, comment(zpe_b079_warning_acceptance.OWNER_ATTESTATION_MARKER + "\ncase_id=broken", comment_id=2, created_at="2026-08-05T00:02:00Z")],
            "INVALID",
        ),
    ]
    for label, comments, expected_status in cases:
        result = zpe_pr_run_context.parse_owner_attestation(comments, current_base, current_base, merge_time)
        if result.get("status") != expected_status:
            errors.append(f"B079 owner-attestation parser case {label} returned {result.get('status')} instead of {expected_status}.")
    return errors


def validate_authenticated_fetch_guard() -> List[str]:
    errors: List[str] = []
    runner = (REPO_ROOT / ".github" / "workflows" / "zpe-command-runner.yml").read_text(encoding="utf-8")
    normal = (REPO_ROOT / ".github" / "workflows" / "governance-pipeline.yml").read_text(encoding="utf-8")
    wrapper = (REPO_ROOT / ".github" / "workflows" / "run-pr-auto-governance.yml").read_text(encoding="utf-8")
    for label, workflow in [("command runner", runner), ("normal governance", normal)]:
        if "persist-credentials: true" not in workflow or "persist-credentials: false" in workflow:
            errors.append(f"{label} does not retain the read-only checkout credential through its private fetch.")
        fetch_index = workflow.find("git fetch --no-tags origin")
        cleanup_index = workflow.find("git config --local --unset-all http.https://github.com/.extraheader")
        if fetch_index < 0 or cleanup_index < fetch_index:
            errors.append(f"{label} does not remove the persisted Git credential after its authenticated fetch.")
        for required_ref in ["+refs/heads/main:refs/remotes/origin/main", "+refs/pull/${PR_NUMBER}/head:refs/remotes/pull/${PR_NUMBER}/head", "+refs/pull/${PR_NUMBER}/merge:refs/remotes/pull/${PR_NUMBER}/merge"]:
            if required_ref not in workflow:
                errors.append(f"{label} authenticated fetch is missing {required_ref}.")
        if "contents: read" not in workflow or "contents: write" in workflow:
            errors.append(f"{label} repository contents permission is not read-only.")
        if "actions: read" not in workflow or "actions: write" in workflow:
            errors.append(f"{label} Actions evidence permission is not least privilege.")
        if "x-access-token" in workflow or "github.token }}@" in workflow or "GH_TOKEN}@" in workflow:
            errors.append(f"{label} embeds a token in a Git URL.")
        if "token.txt" in workflow or "github-token" in workflow.lower():
            errors.append(f"{label} appears to write a token-named artifact.")
    if "inputs:\n      pr_number:" not in wrapper or "command:" in wrapper.split("permissions:", 1)[0]:
        errors.append("Fixed one-input PR_AUTO wrapper input contract expanded.")
    if "EXACT_CONSUMER_BRANCH_INTEGRATION_PROOF" not in runner or '"$PR_NUMBER" == "246"' not in runner:
        errors.append("Exact PR #246 branch-integration proof lane is missing or not case-bound.")
    permission_failures: List[str] = []
    zpe_b079_warning_acceptance.workflow_permissions_match(REPO_ROOT, permission_failures)
    if permission_failures:
        errors.extend(permission_failures)
    for label, needle, replacement in [
        ("permission expansion", "  contents: read", "  contents: write"),
        ("missing actions evidence permission", "  actions: read\n", ""),
    ]:
        with tempfile.TemporaryDirectory() as temp_dir:
            temp_root = Path(temp_dir)
            for relative in [
                ".github/workflows/governance-pipeline.yml",
                ".github/workflows/zpe-command-runner.yml",
            ]:
                source = REPO_ROOT / relative
                target = temp_root / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                text = source.read_text(encoding="utf-8")
                if relative.endswith("governance-pipeline.yml"):
                    text = text.replace(needle, replacement, 1)
                target.write_text(text, encoding="utf-8")
            failures: List[str] = []
            zpe_b079_warning_acceptance.workflow_permissions_match(temp_root, failures)
            if not failures:
                errors.append(f"B080 workflow permission fixture did not fail closed for {label}.")
    return errors


def b081_fixture(stage: str, run_mode: str) -> tuple[Dict[str, object], Dict[str, object], Dict[str, object], SimpleNamespace]:
    b = zpe_b081_warning_acceptance
    current = b.SOURCE_MERGE_SHA if stage == "PRE" else "c" * 40
    head = "e" * 40
    warning_list = [{"surface": surface, "status": raw} for surface, raw in b.WARNINGS.items()]
    historical = {
        "run": {"id": b.HISTORICAL_RUN["run_id"], "run_number": 429, "event": "pull_request",
                "head_sha": b.PR_HEAD_SHA, "path": ".github/workflows/governance-pipeline.yml", "conclusion": "failure"},
        "job": {"id": b.HISTORICAL_RUN["job_id"], "conclusion": "failure"},
        "pipeline": {"aggregate_governance_status": "BLOCKED", "exit_reason": "warning_gating_blocked",
                     "fail_on_warning_enabled": True, "blocking_surfaces": [],
                     "mutation_plan_blocking_surface_count": 0, "accepted_warning_surfaces": [],
                     "warning_gated_surfaces": warning_list},
        "context": {"pr_number": 249, "head_sha": b.PR_HEAD_SHA,
                    "current_base_sha": b.HISTORICAL_BASE_SHA,
                    "candidate_sha": b.HISTORICAL_RUN["candidate_sha"],
                    "merge_base_sha": b.HISTORICAL_BASE_SHA},
    }
    source = {"pr_number": 250, "title": "[codex] Add exact PR #249 warning-evidence route",
              "state": "MERGED", "head_sha": b.SOURCE_HEAD_SHA,
              "merge_sha": b.SOURCE_MERGE_SHA, "merged_by": "jessevrable",
              "auto_merge_enabled": False, "parents": [b.HISTORICAL_BASE_SHA, b.SOURCE_HEAD_SHA],
              "effective_files": b.SOURCE_FILES, "pr_files": b.SOURCE_FILES,
              "active_source": True, "merged_at": "2026-09-25T19:56:43Z"}
    consumer = {"repo": b.REPOSITORY, "candidate_count": 1, "pr_number": 251,
                "title": b.CONSUMER_TITLE, "base_ref": "main", "head_ref": b.CONSUMER_BRANCH,
                "head_sha": head, "state": "MERGED", "merged_by": "jessevrable",
                "auto_merge_enabled": False, "merge_sha": current,
                "parents": [b.SOURCE_MERGE_SHA, head], "pr_files": b.CONSUMER_FILES,
                "effective_files": b.CONSUMER_FILES, "effective_blobs_match": True,
                "hosted_workflow_proof": True, "manual_merge_timeline_verified": True,
                "merged_at": "2026-09-28T20:00:00Z", "reviews": []}
    context: Dict[str, object] = {
        "repo": b.REPOSITORY, "pr_number": 249, "pr_title": b.PR_TITLE,
        "base_ref": "main", "head_ref": b.PR_HEAD_BRANCH, "head_sha": b.PR_HEAD_SHA,
        "pr_state": "OPEN", "pr_is_draft": False, "pr_mergeable": "MERGEABLE",
        "pr_merged": False, "pr_auto_merge_enabled": False,
        "merge_base_sha": b.HISTORICAL_BASE_SHA,
        "identity_evidence_source": "VERIFIED_GITHUB_PR_CONTEXT",
        "resolved_target": b.TARGET_SOURCE, "target_selection_reason": "CHANGED_ACTIVE_SOURCE_DOCUMENT",
        "active_source_document_count": 6, "changed_file_count": 6,
        "b078_status": "ACTIVE", "b081_status": "ACTIVE", "b081_pr_source_only": True,
        "commit_shas": [b.PR_HEAD_SHA], "commit_subjects": [b.PR_TITLE],
        "changed_files": b.PR_FILES, "triple_dot_changed_files": b.PR_FILES,
        "github_changed_files": b.PR_FILES, "run_mode": run_mode,
        "current_base_sha": current, "observed_main_sha": current,
        "tooling_source_sha": current, "candidate_checkout_matches": True,
        "head_checkout_matches": True, "authenticated_fetch": True,
        "candidate_parent_shas": [current, b.PR_HEAD_SHA],
        "candidate_effective_files": b.PR_FILES, "candidate_tree_verified": True,
        "candidate_sha": "d" * 40, "workflow_run_url": "https://github.com/jessevrable/zpe-system/actions/runs/123",
        "github_run_id": "123", "github_run_attempt": "1", "github_actor": "jessevrable",
        "b081_source_provenance": source,
        "b081_consumer_provenance": {} if stage == "PRE" else consumer,
        "b081_first_parent_advancements": [b.SOURCE_MERGE_SHA] if stage == "PRE" else [b.SOURCE_MERGE_SHA, current],
        "b081_historical_evidence": historical,
    }
    status: Dict[str, object] = {
        "snapshot_status": "CAUTION", "trend_status": "WATCH", "history_report_status": "WATCH",
        "ai_packet_status": "CAUTION", "route_verification_status": "VERIFIED",
        "route_verification_finding_count": 0, "source_expansion_preflight_status": "READY",
        "source_expansion_preflight_finding_count": 0, "mutation_plan_blocking_surface_count": 0,
        "actionable_vocab_findings": 0, "stale_route_review_finding_count": 0,
        "authority_boundary_status": "READY", "authority_boundary_finding_count": 0,
        "changed_files": b.PR_FILES, "preexisting_accepted_warning_surfaces": [],
        "changed_file_primary_target": b.TARGET_SOURCE,
        "changed_file_target_selection_reason": "CHANGED_ACTIVE_SOURCE_DOCUMENT",
        "changed_file_active_source_document_count": 6,
        "review_lifecycle_status": "READY", "retrieval_determinism_status": "READY",
    }
    raw = {"warning_tuple": b.WARNINGS, "aggregate": "BLOCKED", "exit_reason": "warning_gating_blocked",
           "fail_on_warning": True, "blockers": [], "stage_failures": [], "accepted": [], "mutation_blockers": 0,
           "route_status": "VERIFIED", "route_findings": 0, "preflight_status": "READY",
           "preflight_findings": 0, "vocabulary_actionable": 0, "stale_route_findings": 0,
           "blast_blockers": 0, "authority_status": "READY", "authority": []}
    comparison: Dict[str, object] = {
        "case_id": b.CASE_ID, "acceptance_rule": b.RULE,
        "current_base_sha": current, "head_sha": b.PR_HEAD_SHA,
        "candidate_sha": context["candidate_sha"], "merge_base_sha": b.HISTORICAL_BASE_SHA,
        "tooling_source_sha": current, "options": copy.deepcopy(b.COMPARISON_OPTIONS),
        "metrics_equivalent": True, "normalized_differences": [],
        "tooling_digest": "t", "base_history_digest": "h", "candidate_history_digest": "h",
        "base_source_digest": "s", "candidate_source_digest": "s",
        "validations": {key: "PASSED" for key in (
            "source_base", "source_candidate", "repository", "application", "app_tree_equal")},
        "base_run": {"returncode": 2, "metrics": copy.deepcopy(raw)},
        "candidate_run": {"returncode": 2, "metrics": copy.deepcopy(raw)},
    }
    args = SimpleNamespace(target=b.TARGET_SOURCE, change_summary="B081 exact case fixture",
                           change_type="PR_GOVERNANCE_VALIDATION" if run_mode == "PR_EVENT" else "MANUAL_COMMAND_RUNNER_GOVERNANCE_VALIDATION", fail_on_warning=True,
                           disable_b079_acceptance=False, disable_b081_acceptance=False,
                           b081_stage_failures=[])
    return status, context, comparison, args


def validate_b081_exact_warning_acceptance() -> List[str]:
    b = zpe_b081_warning_acceptance
    errors: List[str] = []
    post_records: List[List[Dict[str, object]]] = []
    for stage, expected in (("PRE", "PENDING"), ("POST", "APPLIED")):
        for mode in ("PR_EVENT", "PR_AUTO"):
            status, context, comparison, args = b081_fixture(stage, mode)
            decision = b.evaluate_b081_acceptance(status, args, REPO_ROOT, context=context, comparison=comparison)
            records = b.accepted_warning_records(decision)
            if stage == "POST":
                post_records.append(records)
            if decision.get("status") != expected or len(records) != (0 if stage == "PRE" else 4):
                errors.append(f"B081 {stage} {mode} fixture failed: {decision.get('failures', [])}")
            if stage == "POST" and any(item.get("acceptance_effect") != "REVIEW_EVIDENCE_ONLY" for item in records):
                errors.append(f"B081 {mode} accepted record lost review-only effect.")
            with tempfile.TemporaryDirectory(prefix="zpe-b081-fixture-") as temp:
                root = Path(temp)
                b.write_json(root / b.CONTEXT_PATH, context)
                b.write_json(root / b.COMPARISON_PATH, comparison)
                accepted = zpe_governance_pipeline.accepted_warning_surfaces(status, args, root)
                remaining = zpe_governance_pipeline.warning_surfaces(status, [], args, root)
                b081_accepted = [item for item in accepted if item.get("acceptance_rule") == b.RULE]
                if len(b081_accepted) != (0 if stage == "PRE" else 4) or len(remaining) != (4 if stage == "PRE" else 0):
                    errors.append(f"B081 {stage} {mode} pipeline warning-gate integration failed: {accepted} {remaining}")
    if len(post_records) != 2 or post_records[0] != post_records[1]:
        errors.append("B081 PR_EVENT and PR_AUTO accepted records differ.")
    negative_paths = [
        ("wrong repository", "context.repo", "elsewhere/repo"),
        ("wrong PR", "context.pr_number", 250),
        ("wrong title", "context.pr_title", "wrong"),
        ("wrong base", "context.base_ref", "develop"),
        ("wrong head branch", "context.head_ref", "other"),
        ("wrong head SHA", "context.head_sha", "a" * 40),
        ("wrong commit subject", "context.commit_subjects", ["wrong"]),
        ("second commit", "context.commit_shas", [b.PR_HEAD_SHA, "a" * 40]),
        ("closed PR", "context.pr_state", "CLOSED"),
        ("merged PR", "context.pr_merged", True),
        ("draft PR", "context.pr_is_draft", True),
        ("auto-merge enabled", "context.pr_auto_merge_enabled", True),
        ("wrong six-file set", "context.triple_dot_changed_files", b.PR_FILES[:-1]),
        ("added app", "context.github_changed_files", b.PR_FILES + ["app/src/bad.ts"]),
        ("added tooling", "context.changed_files", b.PR_FILES + ["tools/bad.py"]),
        ("expanded B078 authority", "context.b081_pr_source_only", False),
        ("source merge absent", "context.b081_source_provenance", {}),
        ("wrong B081 merge", "context.b081_source_provenance.merge_sha", "a" * 40),
        ("wrong B081 files", "context.b081_source_provenance.pr_files", []),
        ("consumer unmerged", "context.b081_consumer_provenance.state", "OPEN"),
        ("wrong consumer PR", "context.b081_consumer_provenance.pr_number", 249),
        ("wrong consumer title", "context.b081_consumer_provenance.title", "wrong"),
        ("wrong consumer branch", "context.b081_consumer_provenance.head_ref", "wrong"),
        ("wrong consumer head", "context.b081_consumer_provenance.head_sha", "a" * 40),
        ("wrong consumer merger", "context.b081_consumer_provenance.merged_by", "bot"),
        ("missing merge timestamp", "context.b081_consumer_provenance.merged_at", ""),
        ("auto-merge used", "context.b081_consumer_provenance.auto_merge_enabled", True),
        ("wrong consumer files", "context.b081_consumer_provenance.pr_files", []),
        ("different blobs", "context.b081_consumer_provenance.effective_blobs_match", False),
        ("extra consumer commit", "context.b081_first_parent_advancements", [b.SOURCE_MERGE_SHA, "a" * 40, "c" * 40]),
        ("later main commit", "context.observed_main_sha", "a" * 40),
        ("first parent mismatch", "context.b081_consumer_provenance.parents", ["a" * 40, "e" * 40]),
        ("merge-base drift", "context.merge_base_sha", "a" * 40),
        ("ambiguous consumer", "context.b081_consumer_provenance.candidate_count", 2),
        ("missing hosted proof", "context.b081_consumer_provenance.hosted_workflow_proof", False),
        ("missing manual merge event", "context.b081_consumer_provenance.manual_merge_timeline_verified", False),
        ("warning drift", "status.snapshot_status", "SAFE"),
        ("fifth warning", "comparison.candidate_run.metrics.warning_tuple.extra", "WATCH"),
        ("another accepted route", "status.preexisting_accepted_warning_surfaces", [{"surface": "ai_packet"}]),
        ("non-warning blocker", "comparison.base_run.metrics.blockers", [{"surface": "authority"}]),
        ("hidden stage failure", "args.b081_stage_failures", ["route_verification"]),
        ("raw comparison stage failure", "comparison.candidate_run.metrics.stage_failures", ["route_verification"]),
        ("mutation blocker", "status.mutation_plan_blocking_surface_count", 1),
        ("route finding", "status.route_verification_finding_count", 1),
        ("preflight finding", "status.source_expansion_preflight_finding_count", 1),
        ("stale route finding", "status.stale_route_review_finding_count", 1),
        ("vocabulary finding", "status.actionable_vocab_findings", 1),
        ("authority regression", "status.authority_boundary_status", "REVIEW"),
        ("overlap regression", "comparison.metrics_equivalent", False),
        ("complexity regression", "comparison.normalized_differences", ["complexity"]),
        ("retrieval regression", "comparison.base_run.metrics.route_status", "REVIEW"),
        ("blast-radius regression", "comparison.candidate_run.metrics.blast_blockers", 1),
        ("source validation missing", "comparison.validations.source_base", "MISSING"),
        ("repository validation failed", "comparison.validations.repository", "FAILED"),
        ("application validation failed", "comparison.validations.application", "FAILED"),
        ("historical run changed", "context.b081_historical_evidence.run.id", 1),
        ("tooling mismatch", "context.tooling_source_sha", "a" * 40),
        ("history mismatch", "comparison.candidate_history_digest", "other"),
        ("threshold mismatch", "comparison.options.fail_on_warning", False),
        ("unauthenticated PR_AUTO", "context.authenticated_fetch", False),
        ("head checkout false", "context.head_checkout_matches", False),
        ("stale synthetic candidate", "context.candidate_tree_verified", False),
        ("candidate parent mismatch", "context.candidate_parent_shas", ["a" * 40, b.PR_HEAD_SHA]),
        ("missing workflow URL", "context.workflow_run_url", ""),
        ("wrong workflow run ID", "context.github_run_id", "999"),
        ("fail-on-warning disabled", "args.fail_on_warning", False),
    ]
    for label, path, value in negative_paths:
        status, context, comparison, args = b081_fixture("POST", "PR_AUTO")
        obj: object = {"status": status, "context": context, "comparison": comparison, "args": args}
        bits = path.split(".")
        for bit in bits[:-1]:
            obj = obj[bit] if isinstance(obj, dict) else getattr(obj, bit)
        if isinstance(obj, dict):
            obj[bits[-1]] = value
        else:
            setattr(obj, bits[-1], value)
        decision = b.evaluate_b081_acceptance(status, args, REPO_ROOT, context=context, comparison=comparison)
        if decision.get("status") == "APPLIED" or b.accepted_warning_records(decision):
            errors.append(f"B081 negative fixture accepted {label}.")
    other_status, other_context, other_comparison, other_args = b081_fixture("POST", "PR_EVENT")
    other_context["pr_number"] = 244
    if b.evaluate_b081_acceptance(other_status, other_args, REPO_ROOT,
                                  context=other_context, comparison=other_comparison).get("status") != "NOT_APPLICABLE":
        errors.append("B081 accepted another PR.")
    workflow_event = (REPO_ROOT / ".github/workflows/governance-pipeline.yml").read_text(encoding="utf-8")
    workflow_auto = (REPO_ROOT / ".github/workflows/zpe-command-runner.yml").read_text(encoding="utf-8")
    for label, text, needles in [
        ("PR_EVENT", workflow_event, ["B081_MAIN_ROOT", "refs/pull/${PR_NUMBER}/merge", "git config --local --unset-all", "zpe_b081_warning_acceptance.py\" candidate", "git checkout --detach refs/b081/current-candidate", "zpe_b081_warning_acceptance.py\" compare", "--tooling-root", "git worktree add --detach", "Upload governance artifacts", "Post PR governance summary comment"]),
        ("PR_AUTO", workflow_auto, ["zpe_b081_warning_acceptance.py\" candidate", "zpe_b081_warning_acceptance.py\" capture", "--authenticated-fetch", "--checkout-mode HEAD", "zpe_b081_warning_acceptance.py\" compare", "COMPARISON_CANDIDATE_ROOT", "git config --local --unset-all", "Upload governance artifacts", "Preserve governance failure status"]),
    ]:
        for needle in needles:
            if needle not in text:
                errors.append(f"B081 {label} workflow guard missing: {needle}")
    pipeline_text = (REPO_ROOT / "tools/zpe_governance_pipeline.py").read_text(encoding="utf-8")
    summary_text = (REPO_ROOT / "tools/zpe_pr_governance_summary.py").read_text(encoding="utf-8")
    for needle in ("raw_warning_surfaces", "b081_warning_acceptance", "b081_accepted_warning_records"):
        if needle not in pipeline_text:
            errors.append(f"B081 pipeline handoff/retention guard missing: {needle}")
    for needle in ("B081 Exact PR #249 Review Evidence", "Raw warning surfaces", "Remaining warning gate"):
        if needle not in summary_text:
            errors.append(f"B081 summary guard missing: {needle}")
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
    errors.extend(validate_pruned_markdown_discovery())
    errors.extend(validate_placeholder_targeting_warning_acceptance())
    errors.extend(validate_placeholder_scaffold_warning_acceptance())
    errors.extend(validate_b011_app_readme_hygiene_warning_acceptance())
    errors.extend(validate_b011_app_readme_hygiene_tooling_warning_acceptance())
    errors.extend(validate_pipeline_hardening_warning_acceptance())
    errors.extend(validate_b028_app_artifact_warning_acceptance())
    errors.extend(validate_b079_exact_warning_acceptance())
    errors.extend(validate_b081_exact_warning_acceptance())
    errors.extend(validate_b079_owner_attestation_parser())
    errors.extend(validate_authenticated_fetch_guard())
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
    print("- B079 exact PR #244 provenance/attestation acceptance matrix: passed")
    print("- B081 exact PR #249 pre/post merge acceptance and regression matrix: passed")
    print("- B079 owner-attestation parser cases: 9")
    print("- Authenticated-fetch workflow guard: passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
