#!/usr/bin/env python3
"""Validate generated governance reporting against committed fixture expectations.

This script is non-mutating regression coverage for governance reporting output.
It renders the PR governance summary and dashboard from fixture artifacts and
asserts that B005/B006 review-context surfaces remain visible.
"""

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

FIXTURE_ONLY_DEFAULT_ARTIFACTS = {
    "latest_governance_trends.json": {
        "risk_notes": [],
        "status": "STABLE",
    },
    "latest_mutation_plan.json": {
        "mutation_blast_radius": {
            "affected_doc_count": 4,
            "blocking_surface_count": 0,
            "level": "HIGH",
            "review_surface_count": 2,
            "routing_surface_count": 1,
        },
        "status": "REVIEW",
    },
}

DEFAULT_EXPECTATIONS = {
    "dashboard_contains": [
        "STATUS: GENERATED_REVIEW_ARTIFACT_NOT_DOCTRINE",
        "Route verification severity counts",
        "Source expansion preflight severity counts",
        "HIGH (affected docs: 4; routing surfaces: 1; review surfaces: 2; blocking surfaces: 0)",
        "Review warning surfaces and generated artifacts before merge.",
    ],
    "forbidden_any": [
        "Stop and resolve blocking governance findings before merge.",
    ],
    "pr_summary_contains": [
        "<!-- ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT -->",
        "Mode: `PR_AUTO`",
        "Command-runner result: `GOVERNANCE_COMPLETED`",
        "Checked-out SHA: `aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`",
        "Head SHA: `aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`",
        "Route verification severities",
        "Source expansion preflight severities",
        "HIGH (affected docs: 4; routing surfaces: 1; review surfaces: 2; blocking surfaces: 0)",
        "Review generated severity counts when present as review context only.",
        "Review mutation blast radius when present as review context only.",
        "Review warning surfaces and uploaded governance artifacts before merge.",
    ],
}

if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from tools import zpe_governance_dashboard  # noqa: E402
from tools import zpe_pr_governance_summary  # noqa: E402


def load_json(path: Path) -> Dict[str, object]:
    with path.open("r", encoding="utf-8") as handle:
        data = json.load(handle)
    if not isinstance(data, dict):
        raise ValueError(f"Expected JSON object at {path}")
    return data


def load_expectations(fixture_dir: Path) -> Dict[str, object]:
    expectations_path = fixture_dir / "expected_strings.json"
    if expectations_path.exists():
        return load_json(expectations_path)
    return DEFAULT_EXPECTATIONS


def write_default_artifacts(generated_dir: Path) -> None:
    for filename, payload in FIXTURE_ONLY_DEFAULT_ARTIFACTS.items():
        path = generated_dir / filename
        if not path.exists():
            path.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def render_fixture(fixture_dir: Path) -> Tuple[str, str, Dict[str, object]]:
    generated_source = fixture_dir / "80-generated-inventory"

    if not generated_source.exists():
        raise FileNotFoundError(f"Missing fixture generated inventory: {generated_source}")

    expectations = load_expectations(fixture_dir)

    with tempfile.TemporaryDirectory(prefix="zpe-reporting-fixture-") as temp_dir:
        temp_root = Path(temp_dir)
        generated_dir = temp_root / "80-generated-inventory"
        shutil.copytree(generated_source, generated_dir)
        write_default_artifacts(generated_dir)

        previous_cwd = Path.cwd()
        os.chdir(temp_root)
        try:
            summary_args = SimpleNamespace(
                target="20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md",
                output="",
                print_output=False,
                post_comment=False,
                repo="",
                pr_number=None,
                token="",
            )
            pr_summary = zpe_pr_governance_summary.build_summary(summary_args)

            dashboard_args = SimpleNamespace(
                target="20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md",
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


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Validate governance reporting fixture output.")
    parser.add_argument(
        "--fixture-dir",
        default=str(DEFAULT_FIXTURE_DIR),
        help="Fixture directory containing generated inventory artifacts.",
    )
    args = parser.parse_args(list(argv))

    fixture_dir = Path(args.fixture_dir)
    pr_summary, dashboard, expectations = render_fixture(fixture_dir)

    errors: List[str] = []
    errors.extend(require_strings("PR summary", pr_summary, expectations.get("pr_summary_contains", [])))
    errors.extend(require_strings("Governance dashboard", dashboard, expectations.get("dashboard_contains", [])))
    errors.extend(forbid_strings("PR summary", pr_summary, expectations.get("forbidden_any", [])))
    errors.extend(forbid_strings("Governance dashboard", dashboard, expectations.get("forbidden_any", [])))

    if errors:
        print("ZPE reporting fixture check FAILED:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print("ZPE reporting fixture check passed.")
    print(f"- PR summary expected strings: {len(expectations.get('pr_summary_contains', []))}")
    print(f"- Dashboard expected strings: {len(expectations.get('dashboard_contains', []))}")
    print(f"- Forbidden strings checked: {len(expectations.get('forbidden_any', []))}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
