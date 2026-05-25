#!/usr/bin/env python3
"""Run the ZPE repository governance pipeline in the correct order."""

from __future__ import annotations

import argparse
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable, List, Sequence

BASE_DIR = Path("80-generated-inventory")

@dataclass(frozen=True)
class PipelineStep:
    name: str
    command: Sequence[str]


def run_step(step: PipelineStep, repo_root: Path) -> int:
    print(f"\n==> {step.name}")
    print("$ " + " ".join(step.command))
    completed = subprocess.run(list(step.command), cwd=repo_root, check=False)
    return completed.returncode


def build_steps(args: argparse.Namespace) -> List[PipelineStep]:
    python = args.python
    steps: List[PipelineStep] = [
        PipelineStep("inventory", [python, "tools/zpe_inventory.py"]),
        PipelineStep("overlap_check", [python, "tools/zpe_overlap_check.py"]),
        PipelineStep("source_complexity_review", [python, "tools/zpe_source_complexity_review.py"]),
        PipelineStep("complexity_action_packet", [python, "tools/zpe_complexity_action_packet.py"]),
        PipelineStep("vocab_check", [python, "tools/zpe_vocab_check.py"]),
        PipelineStep("stale_route_scan", [python, "tools/zpe_stale_route_scan.py"]),
        PipelineStep("route_impact", [python, "tools/zpe_route_impact.py", args.target]),
        PipelineStep("retrieval_neighborhood", [python, "tools/zpe_neighborhood.py", args.target]),
        PipelineStep("governance_snapshot", [python, "tools/zpe_governance_snapshot.py", "--history"] if args.history else [python, "tools/zpe_governance_snapshot.py"]),
        PipelineStep("governance_trends", [python, "tools/zpe_governance_trends.py"]),
        PipelineStep("governance_history_report", [python, "tools/zpe_governance_history_report.py"]),
        PipelineStep("mutation_plan", [python, "tools/zpe_mutation_plan.py", "--target", args.target, "--change-summary", args.change_summary, "--change-type", args.change_type]),
    ]

    if not args.skip_ai_packet:
        steps.append(PipelineStep("ai_packet", [python, "tools/zpe_ai_packet.py"]))

    steps.append(PipelineStep("governance_dashboard", [python, "tools/zpe_governance_dashboard.py", "--target", args.target, "--change-summary", args.change_summary, "--change-type", args.change_type]))

    return steps


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run the ZPE governance pipeline.")
    parser.add_argument("--target", required=True)
    parser.add_argument("--change-summary", required=True)
    parser.add_argument("--change-type", required=True)
    parser.add_argument("--history", action="store_true")
    parser.add_argument("--skip-ai-packet", action="store_true")
    parser.add_argument("--report-first", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--fail-on-warning", action="store_true")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--python", default=sys.executable)
    args = parser.parse_args(list(argv))

    repo_root = Path(args.repo_root).resolve()
    steps = build_steps(args)

    if args.report_first or args.dry_run:
        print("ZPE GOVERNANCE PIPELINE PLAN")
        for step in steps:
            print(f"- {step.name}")
        return 0

    for step in steps:
        code = run_step(step, repo_root)
        if code != 0:
            print(f"FAILED: {step.name}", file=sys.stderr)
            return code

    print("\nZPE GOVERNANCE PIPELINE SUMMARY")
    print("- Aggregate status: COMPLETE")
    print("- Governance history observability enabled")
    print(f"- History report: {BASE_DIR / 'latest_governance_history_report.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
