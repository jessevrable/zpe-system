#!/usr/bin/env python3
"""Run the B052 PR source-read verifier as review-flow evidence.

This Phase 3 wrapper is intentionally thin. It accepts local PR body input,
invokes ``zpe_pr_source_read_evidence_verifier.py`` for the core validation,
and renders machine-readable JSON plus a human-readable reviewer summary.

It does not fetch or mutate PR bodies, auto-fix evidence, approve source
changes, approve merge, auto-merge, or resume product-build work.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Mapping, Optional, Sequence, Tuple

SCHEMA_VERSION = "1.0"
APPROVAL_BOUNDARY = (
    "This check verifies source-read evidence consistency only. It does not "
    "approve source changes, implementation, merge, auto-approval, auto-merge, "
    "or product-build resumption. Human review remains required."
)
LIMITATIONS = [
    "The integration checks PR-body evidence consistency only.",
    "It does not prove the author actually read the listed sources.",
    "It does not fetch GitHub PR bodies or rewrite PR body text.",
    "It does not approve source changes, implementation, merge, auto-approval, auto-merge, or product-build resumption.",
]
STATUS_EXIT_CODES = {
    "PASS": 0,
    "FAIL": 1,
    "REVIEW": 2,
    "UNAVAILABLE": 3,
}


def find_repo_root(start: Path) -> Path:
    current = start.resolve()
    for candidate in (current, *current.parents):
        if (candidate / ".git").exists():
            return candidate
    raise RuntimeError(f"could not find repository root from {start}")


def normalize_counts(raw_counts: object) -> Dict[str, int]:
    counts = raw_counts if isinstance(raw_counts, Mapping) else {}
    normalized: Dict[str, int] = {}
    for key in (
        "findings",
        "fail",
        "review",
        "verified_sources",
        "unverified_or_known_bad_paths",
        "source_to_section_references",
        "floating_doc_id_issue_count",
    ):
        value = counts.get(key, 0)
        normalized[key] = value if isinstance(value, int) else 0
    return normalized


def floating_doc_id_issue_count(source_to_section_references: object) -> int:
    if not isinstance(source_to_section_references, list):
        return 0
    return sum(
        1
        for item in source_to_section_references
        if isinstance(item, Mapping) and item.get("classification") != "VERIFIED"
    )


def reviewer_action_summary(status: str, counts: Mapping[str, int]) -> Dict[str, object]:
    if status == "PASS":
        return {
            "source_read_evidence_status": "PASS",
            "verified_sources": counts.get("verified_sources", 0),
            "unverified_source_paths": counts.get("unverified_or_known_bad_paths", 0),
            "floating_doc_id_references": counts.get("floating_doc_id_issue_count", 0),
            "safe_to_continue_review": "Yes, subject to normal human review.",
            "next_recommended_reviewer_action": "Continue normal human PR review.",
        }
    if status == "FAIL":
        return {
            "source_read_evidence_status": "FAIL",
            "blocker": "missing or mismatched source-read evidence",
            "safe_to_evaluate_pr_as_repo_grounded": "No",
            "required_correction": "Fix PR body source-read evidence before merge review.",
            "next_recommended_reviewer_action": "Stop merge review until source-read evidence is corrected and rerun.",
        }
    if status == "REVIEW":
        return {
            "source_read_evidence_status": "REVIEW",
            "review_item": "known-bad/unverified evidence is present or evidence is ambiguous",
            "safe_to_continue_review": "Human judgment required.",
            "next_recommended_reviewer_action": "Review ambiguous or unverified evidence before deciding whether to continue.",
        }
    return {
        "source_read_evidence_status": "UNAVAILABLE",
        "blocker": "verifier could not run or PR body input could not be used",
        "safe_to_treat_pr_as_source_read_verified": "No",
        "required_correction": "Rerun with available PR body input and verifier execution.",
        "next_recommended_reviewer_action": "Do not treat source-read evidence as verified until the check runs.",
    }


def unavailable_report(
    reason: str,
    input_summary: Mapping[str, object],
    repo_root: str,
    verifier_path: Path,
    verifier_command: Sequence[str],
    verifier_exit_code: Optional[int] = None,
    stdout: str = "",
    stderr: str = "",
) -> Dict[str, object]:
    counts = normalize_counts({})
    counts["findings"] = 1
    counts["fail"] = 1
    return {
        "schema_version": SCHEMA_VERSION,
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "integration_status": "UNAVAILABLE",
        "verifier_status": "UNAVAILABLE",
        "source_read_status": "UNAVAILABLE",
        "input": dict(input_summary),
        "repo_root": repo_root,
        "verifier_path": str(verifier_path),
        "verifier_command": list(verifier_command),
        "verifier_exit_code": verifier_exit_code,
        "verifier_stdout": stdout,
        "verifier_stderr": stderr,
        "verifier_result": {},
        "reviewer_action_summary": reviewer_action_summary("UNAVAILABLE", counts),
        "counts": counts,
        "findings": [
            {
                "severity": "FAIL",
                "finding_id": "SOURCE_READ_EVIDENCE_CHECK_UNAVAILABLE",
                "message": reason,
                "line_number": None,
                "path": None,
                "doc_id": None,
                "suggested_fix": "Provide a readable PR body input and rerun the integrated source-read evidence check.",
            }
        ],
        "verified_sources": [],
        "unverified_or_known_bad_paths": [],
        "source_to_section_references": [],
        "limitations": LIMITATIONS,
        "approval_boundary": APPROVAL_BOUNDARY,
    }


def input_from_args(args: argparse.Namespace) -> Tuple[Path, Dict[str, object], Optional[tempfile.TemporaryDirectory[str]]]:
    sources = [bool(args.pr_body), bool(args.pr_body_text), bool(args.stdin)]
    if sum(sources) != 1:
        raise ValueError("provide exactly one of --pr-body, --pr-body-text, or --stdin")

    if args.pr_body:
        path = Path(args.pr_body)
        if not path.exists():
            raise FileNotFoundError(f"PR body file not found: {path}")
        return path, {"mode": "file", "path": str(path)}, None

    temp_dir = tempfile.TemporaryDirectory(prefix="zpe-source-read-pr-body-")
    temp_path = Path(temp_dir.name) / "pr_body.md"
    if args.pr_body_text:
        text = args.pr_body_text
        mode = "text"
    else:
        text = sys.stdin.read()
        mode = "stdin"
    if not text.strip():
        temp_dir.cleanup()
        raise ValueError("PR body input is empty")
    temp_path.write_text(text, encoding="utf-8")
    return temp_path, {"mode": mode, "path": str(temp_path), "temporary": True}, temp_dir


def run_verifier(
    python: str,
    verifier_path: Path,
    pr_body: Path,
    repo_root: Path,
    strict: bool,
) -> Tuple[Optional[Dict[str, object]], List[str], int, str, str]:
    command = [
        python,
        str(verifier_path),
        "--pr-body",
        str(pr_body),
        "--repo-root",
        str(repo_root),
        "--json",
    ]
    if strict:
        command.append("--strict")
    completed = subprocess.run(command, cwd=repo_root, capture_output=True, text=True)
    if completed.stdout.strip():
        try:
            data = json.loads(completed.stdout)
            if isinstance(data, dict):
                return data, command, completed.returncode, completed.stdout, completed.stderr
        except json.JSONDecodeError:
            pass
    return None, command, completed.returncode, completed.stdout, completed.stderr


def build_report(args: argparse.Namespace) -> Dict[str, object]:
    repo_root = find_repo_root(Path(args.repo_root) if args.repo_root else Path.cwd())
    verifier_path = repo_root / "tools" / "zpe_pr_source_read_evidence_verifier.py"
    if not verifier_path.exists():
        return unavailable_report(
            "B052 verifier could not be found.",
            {"mode": "unresolved"},
            str(repo_root),
            verifier_path,
            [],
        )

    temp_dir: Optional[tempfile.TemporaryDirectory[str]] = None
    try:
        pr_body, input_summary, temp_dir = input_from_args(args)
    except Exception as exc:
        return unavailable_report(
            str(exc),
            {"mode": "unavailable"},
            str(repo_root),
            verifier_path,
            [],
        )

    try:
        verifier_result, command, exit_code, stdout, stderr = run_verifier(
            args.python,
            verifier_path,
            pr_body,
            repo_root,
            args.strict,
        )
        if verifier_result is None:
            return unavailable_report(
                "B052 verifier did not emit parseable JSON.",
                input_summary,
                str(repo_root),
                verifier_path,
                command,
                exit_code,
                stdout,
                stderr,
            )

        verifier_status = str(verifier_result.get("status") or "UNAVAILABLE")
        if verifier_status not in {"PASS", "REVIEW", "FAIL"}:
            return unavailable_report(
                f"B052 verifier emitted unsupported status: {verifier_status}",
                input_summary,
                str(repo_root),
                verifier_path,
                command,
                exit_code,
                stdout,
                stderr,
            )

        counts = normalize_counts(verifier_result.get("counts"))
        counts["floating_doc_id_issue_count"] = floating_doc_id_issue_count(
            verifier_result.get("source_to_section_references", [])
        )
        report = {
            "schema_version": SCHEMA_VERSION,
            "generated_at_utc": datetime.now(timezone.utc).isoformat(),
            "integration_status": verifier_status,
            "verifier_status": verifier_status,
            "source_read_status": verifier_status,
            "input": input_summary,
            "repo_root": str(repo_root),
            "verifier_path": str(verifier_path),
            "verifier_command": command,
            "verifier_exit_code": exit_code,
            "verifier_result": verifier_result,
            "reviewer_action_summary": reviewer_action_summary(verifier_status, counts),
            "counts": counts,
            "findings": verifier_result.get("findings", []),
            "verified_sources": verifier_result.get("verified_sources", []),
            "unverified_or_known_bad_paths": verifier_result.get("unverified_or_known_bad_paths", []),
            "source_to_section_references": verifier_result.get("source_to_section_references", []),
            "limitations": LIMITATIONS,
            "approval_boundary": APPROVAL_BOUNDARY,
        }
        return report
    finally:
        if temp_dir is not None:
            temp_dir.cleanup()


def render_markdown(report: Mapping[str, object]) -> str:
    counts = report.get("counts", {})
    if not isinstance(counts, Mapping):
        counts = {}
    findings = report.get("findings", [])
    finding_count = counts.get("findings", 0)
    action = report.get("reviewer_action_summary", {})
    if not isinstance(action, Mapping):
        action = {}

    lines = [
        "## Source-Read Evidence Check",
        "",
        f"- Source-read evidence status: **{report.get('source_read_status', 'UNAVAILABLE')}**",
        f"- Verifier status: **{report.get('verifier_status', 'UNAVAILABLE')}**",
        f"- Integration status: **{report.get('integration_status', 'UNAVAILABLE')}**",
        f"- Verified sources: `{counts.get('verified_sources', 0)}`",
        f"- Finding count: `{finding_count}`",
        f"- FAIL count: `{counts.get('fail', 0)}`",
        f"- REVIEW count: `{counts.get('review', 0)}`",
        f"- Unverified/known-bad path count: `{counts.get('unverified_or_known_bad_paths', 0)}`",
        f"- Source-to-section reference count: `{counts.get('source_to_section_references', 0)}`",
        f"- Floating DOC_ID/source-to-section issue count: `{counts.get('floating_doc_id_issue_count', 0)}`",
        "",
        "### Reviewer Action Summary",
        "",
    ]
    for key, value in action.items():
        label = str(key).replace("_", " ").title()
        lines.append(f"- {label}: {value}")

    lines.extend(["", "### Findings", ""])
    if isinstance(findings, list) and findings:
        for finding in findings:
            if not isinstance(finding, Mapping):
                continue
            details: List[str] = []
            if finding.get("line_number") is not None:
                details.append(f"line {finding.get('line_number')}")
            if finding.get("path"):
                details.append(str(finding.get("path")))
            if finding.get("doc_id"):
                details.append(str(finding.get("doc_id")))
            suffix = f" ({', '.join(details)})" if details else ""
            lines.append(f"- {finding.get('severity')} {finding.get('finding_id')}: {finding.get('message')}{suffix}")
    else:
        lines.append("- None")

    lines.extend(["", "### Limitations", ""])
    limitations = report.get("limitations", [])
    if isinstance(limitations, list):
        for item in limitations:
            lines.append(f"- {item}")
    else:
        lines.append(f"- {limitations}")

    lines.extend(["", "### Approval Boundary", "", str(report.get("approval_boundary", APPROVAL_BOUNDARY)), ""])
    return "\n".join(lines)


def write_output(path_value: str, text: str) -> None:
    path = Path(path_value)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run integrated source-read evidence review reporting.")
    parser.add_argument("--pr-body", help="Local PR body markdown/text file to check.")
    parser.add_argument("--pr-body-text", help="PR body text to check.")
    parser.add_argument("--stdin", action="store_true", help="Read PR body text from stdin.")
    parser.add_argument("--repo-root", default="", help="Repository root. Defaults to current working tree.")
    parser.add_argument("--python", default=sys.executable, help="Python executable used to invoke the B052 verifier.")
    parser.add_argument("--strict", action="store_true", help="Pass strict mode through to the B052 verifier.")
    parser.add_argument("--json", action="store_true", help="Print machine-readable JSON report.")
    parser.add_argument("--markdown", action="store_true", help="Print human-readable Markdown summary. Default when --json is not set.")
    parser.add_argument("--json-output", help="Optional path for the machine-readable JSON report.")
    parser.add_argument("--markdown-output", help="Optional path for the human-readable Markdown summary.")
    args = parser.parse_args(list(argv))

    report = build_report(args)
    json_text = json.dumps(report, indent=2, sort_keys=True) + "\n"
    markdown_text = render_markdown(report) + "\n"

    if args.json_output:
        write_output(args.json_output, json_text)
        print(f"Wrote source-read evidence JSON report: {args.json_output}")
    if args.markdown_output:
        write_output(args.markdown_output, markdown_text)
        print(f"Wrote source-read evidence Markdown summary: {args.markdown_output}")

    if args.json:
        print(json_text, end="")
    elif args.markdown or not (args.json_output or args.markdown_output):
        print(markdown_text, end="")

    status = str(report.get("integration_status") or "UNAVAILABLE")
    return STATUS_EXIT_CODES.get(status, STATUS_EXIT_CODES["UNAVAILABLE"])


if __name__ == "__main__":
    raise SystemExit(main())
