#!/usr/bin/env python3
"""Generate a non-mutating ZPE merge-readiness packet for PR review.

This tool consolidates existing governance evidence into a merge-readiness
artifact. It must not approve, merge, auto-fix, rewrite source, or mutate
repository truth. A READY result means required evidence is present for human
merge review; it is not autonomous approval.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Tuple

from zpe_mission_eligibility import assess_review_record

BASE_DIR = Path("80-generated-inventory")
LATEST_PACKET = BASE_DIR / "latest_merge_readiness_packet.md"
LATEST_PACKET_JSON = BASE_DIR / "latest_merge_readiness_packet.json"
PR_REVIEW_PACKET_JSON = BASE_DIR / "latest_pr_review_packet.json"
MISSION_ELIGIBILITY_JSON = BASE_DIR / "latest_mission_eligibility.json"

NORMAL_GOVERNANCE_MARKER = "<!-- ZPE_GOVERNANCE_SUMMARY_COMMENT -->"
COMMAND_RUNNER_MARKER = "<!-- ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT -->"
INPUT_FAILURE_MARKER = "<!-- ZPE_COMMAND_RUNNER_INPUT_FAILURE_COMMENT -->"

STATUS_RE = re.compile(r"^-\s*(Snapshot|Trends|AI packet):\s*\*\*([^*]+)\*\*", re.MULTILINE)
FIELD_RE = re.compile(r"^-\s*([^:]+):\s*`?([^`\n]+)`?", re.MULTILINE)


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def github_request(method: str, url: str, token: str) -> object:
    request = urllib.request.Request(url, method=method)
    request.add_header("Accept", "application/vnd.github+json")
    request.add_header("X-GitHub-Api-Version", "2022-11-28")
    if token:
        request.add_header("Authorization", f"Bearer {token}")
    with urllib.request.urlopen(request, timeout=30) as response:
        body = response.read().decode("utf-8")
        return json.loads(body) if body else {}


def fetch_github_json(url: str, token: str, errors: List[str]) -> object:
    try:
        return github_request("GET", url, token)
    except urllib.error.HTTPError as error:
        errors.append(f"GitHub request failed: HTTP {error.code} {url}")
    except Exception as error:  # pragma: no cover - network/runtime dependent.
        errors.append(f"GitHub request failed: {error} {url}")
    return {}


def paged_github_list(url: str, token: str, errors: List[str], max_pages: int = 10) -> List[Dict[str, object]]:
    rows: List[Dict[str, object]] = []
    separator = "&" if "?" in url else "?"
    for page in range(1, max_pages + 1):
        payload = fetch_github_json(f"{url}{separator}per_page=100&page={page}", token, errors)
        if not isinstance(payload, list):
            break
        rows.extend(item for item in payload if isinstance(item, dict))
        if len(payload) < 100:
            break
    return rows


def github_base_url(repo: str) -> str:
    return f"https://api.github.com/repos/{repo}"


def fetch_pr_metadata(repo: str, pr_number: Optional[int], token: str, errors: List[str]) -> Dict[str, object]:
    if not repo or pr_number is None or not token:
        return {}
    payload = fetch_github_json(f"{github_base_url(repo)}/pulls/{pr_number}", token, errors)
    return payload if isinstance(payload, dict) else {}


def fetch_pr_files(repo: str, pr_number: Optional[int], token: str, errors: List[str]) -> List[str]:
    if not repo or pr_number is None or not token:
        return []
    rows = paged_github_list(f"{github_base_url(repo)}/pulls/{pr_number}/files", token, errors)
    files = [str(row.get("filename")) for row in rows if row.get("filename")]
    return sorted(dict.fromkeys(files))


def fetch_pr_comments(repo: str, pr_number: Optional[int], token: str, errors: List[str]) -> List[Dict[str, object]]:
    if not repo or pr_number is None or not token:
        return []
    return paged_github_list(f"{github_base_url(repo)}/issues/{pr_number}/comments", token, errors)


def marker_comment(comments: Sequence[Dict[str, object]], marker: str) -> Dict[str, object]:
    matches = [comment for comment in comments if isinstance(comment.get("body"), str) and marker in str(comment.get("body"))]
    return matches[-1] if matches else {}


def parse_summary_statuses(text: str) -> Dict[str, str]:
    statuses: Dict[str, str] = {}
    for label, value in STATUS_RE.findall(text):
        statuses[label.lower().replace(" ", "_")] = value.strip()
    return statuses


def parse_backtick_fields(text: str) -> Dict[str, str]:
    fields: Dict[str, str] = {}
    for label, value in FIELD_RE.findall(text):
        key = label.strip().lower().replace(" ", "_").replace("-", "_")
        fields[key] = value.strip().strip("`")
    return fields


def pr_head_sha(pr: Dict[str, object]) -> str:
    head = pr.get("head")
    if isinstance(head, dict):
        return str(head.get("sha") or "")
    return ""


def pr_ref(pr: Dict[str, object], side: str) -> str:
    value = pr.get(side)
    if isinstance(value, dict):
        return str(value.get("ref") or "")
    return ""


def build_evidence(args: argparse.Namespace) -> Dict[str, object]:
    errors: List[str] = []
    repo = args.repo
    pr_number = args.pr_number
    token = args.token

    pr = fetch_pr_metadata(repo, pr_number, token, errors)
    changed_files = fetch_pr_files(repo, pr_number, token, errors)
    comments = fetch_pr_comments(repo, pr_number, token, errors)

    normal_comment = marker_comment(comments, NORMAL_GOVERNANCE_MARKER)
    command_comment = marker_comment(comments, COMMAND_RUNNER_MARKER)
    input_failure_comment = marker_comment(comments, INPUT_FAILURE_MARKER)

    normal_body = str(normal_comment.get("body") or "")
    command_body = str(command_comment.get("body") or "")
    status_source_text = command_body or normal_body
    statuses = parse_summary_statuses(status_source_text)
    fields = parse_backtick_fields(command_body)

    pr_review_packet = load_json(PR_REVIEW_PACKET_JSON)
    pr_review_state = str(pr_review_packet.get("review_state") or "UNKNOWN")
    technical = load_json(MISSION_ELIGIBILITY_JSON) or pr_review_packet.get("mission_eligibility", {})
    if not isinstance(technical, dict):
        technical = {}
    independent = pr_review_packet.get("independent_review", {})
    if not isinstance(independent, dict):
        independent = {}

    head_sha = pr_head_sha(pr) or str(pr_review_packet.get("pr", {}).get("head_sha") if isinstance(pr_review_packet.get("pr"), dict) else "")
    checked_out_sha = fields.get("checked_out_sha", "")
    command_head_sha = fields.get("head_sha", "")
    run_mode = fields.get("mode", "")
    command_result = fields.get("command_runner_result", "")

    packet_artifacts = {
        "pr_review_packet_md": (BASE_DIR / "latest_pr_review_packet.md").exists(),
        "pr_review_packet_json": PR_REVIEW_PACKET_JSON.exists(),
    }

    evidence = {
        "report_id": "ZPE_MERGE_READINESS_PACKET",
        "authority_limit": "GENERATED_MERGE_READINESS_PACKET_NOT_APPROVAL",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "repo": repo,
        "pr_number": pr_number,
        "pr": {
            "found": bool(pr),
            "number": pr.get("number") or pr_number,
            "title": pr.get("title", "UNKNOWN") if pr else "UNKNOWN",
            "state": pr.get("state", "UNKNOWN") if pr else "UNKNOWN",
            "draft": pr.get("draft", "UNKNOWN") if pr else "UNKNOWN",
            "merged": pr.get("merged", "UNKNOWN") if pr else "UNKNOWN",
            "mergeable": pr.get("mergeable", "UNKNOWN") if pr else "UNKNOWN",
            "base_ref": pr_ref(pr, "base") if pr else "UNKNOWN",
            "head_ref": pr_ref(pr, "head") if pr else "UNKNOWN",
            "head_sha": head_sha or "UNKNOWN",
            "html_url": pr.get("html_url", "") if pr else "",
        },
        "changed_files": changed_files,
        "required_evidence": {
            "normal_governance_summary_present": bool(normal_comment),
            "command_runner_summary_present": bool(command_comment),
            "input_failure_comment_present": bool(input_failure_comment),
            "pr_review_packet_json_present": packet_artifacts["pr_review_packet_json"],
            "pr_review_packet_md_present": packet_artifacts["pr_review_packet_md"],
        },
        "governance_status": {
            "snapshot": statuses.get("snapshot", "UNKNOWN"),
            "trends": statuses.get("trends", "UNKNOWN"),
            "ai_packet": statuses.get("ai_packet", "UNKNOWN"),
        },
        "command_runner": {
            "mode": run_mode or "UNKNOWN",
            "result": command_result or "UNKNOWN",
            "checked_out_sha": checked_out_sha or "UNKNOWN",
            "head_sha_from_comment": command_head_sha or "UNKNOWN",
            "head_sha_from_pr": head_sha or "UNKNOWN",
            "sha_match": checked_out_sha == head_sha if checked_out_sha and head_sha else "UNKNOWN",
        },
        "pr_review_packet": {
            "review_state": pr_review_state,
            "recommended_next_action": pr_review_packet.get("recommended_next_action", "UNKNOWN"),
        },
        "mission_eligibility": technical,
        "independent_review": independent,
        "retrieval_errors": errors,
    }
    return evidence


def determine_merge_readiness(evidence: Dict[str, object]) -> Tuple[str, str, List[str]]:
    blockers: List[str] = []
    review_items: List[str] = []

    pr = evidence.get("pr", {}) if isinstance(evidence.get("pr"), dict) else {}
    required = evidence.get("required_evidence", {}) if isinstance(evidence.get("required_evidence"), dict) else {}
    governance = evidence.get("governance_status", {}) if isinstance(evidence.get("governance_status"), dict) else {}
    runner = evidence.get("command_runner", {}) if isinstance(evidence.get("command_runner"), dict) else {}
    review_packet = evidence.get("pr_review_packet", {}) if isinstance(evidence.get("pr_review_packet"), dict) else {}
    technical = evidence.get("mission_eligibility", {}) if isinstance(evidence.get("mission_eligibility"), dict) else {}
    independent = evidence.get("independent_review", {}) if isinstance(evidence.get("independent_review"), dict) else {}
    exact_technical = technical.get("technical_status") == "TECHNICALLY_ELIGIBLE" and technical.get("head_sha") == pr.get("head_sha")

    if technical.get("technical_status") == "INELIGIBLE":
        blockers.append("Pinned mission comparison is technically ineligible.")
    elif technical and not exact_technical:
        blockers.append("Pinned mission comparison does not match the exact PR head.")
    elif not technical:
        review_items.append("Pinned mission comparison receipt is missing.")

    if not pr.get("found"):
        blockers.append("PR metadata is unavailable.")
    if pr.get("state") != "open":
        blockers.append(f"PR state is {pr.get('state')}; only open PRs can be merge-ready.")
    if pr.get("draft") is True:
        blockers.append("PR is draft.")
    if pr.get("merged") is True:
        blockers.append("PR is already merged.")

    if required.get("input_failure_comment_present"):
        blockers.append("Command-runner input-failure comment is present.")
    if not required.get("normal_governance_summary_present"):
        review_items.append("Normal governance summary comment is missing.")
    if not required.get("command_runner_summary_present"):
        blockers.append("Command-runner PR_AUTO governance summary is missing.")
    if not required.get("pr_review_packet_json_present") or not required.get("pr_review_packet_md_present"):
        review_items.append("PR review packet artifact files are not present in this run context.")

    if runner.get("mode") != "PR_AUTO":
        blockers.append(f"Command-runner mode is {runner.get('mode')}; expected PR_AUTO.")
    warning_only_raw_failure = exact_technical and technical.get("raw_governance", {}).get("head", {}).get("exit_reason") == "warning_gating_blocked"
    if runner.get("result") not in {"GOVERNANCE_COMPLETED"} and not (warning_only_raw_failure and runner.get("result") == "GOVERNANCE_FAILED"):
        blockers.append(f"Command-runner result is {runner.get('result')}; expected GOVERNANCE_COMPLETED.")
    if runner.get("sha_match") is not True:
        blockers.append("Command-runner checked-out SHA does not match PR head SHA, or match is unknown.")

    snapshot = str(governance.get("snapshot") or "UNKNOWN")
    trends = str(governance.get("trends") or "UNKNOWN")
    ai_packet = str(governance.get("ai_packet") or "UNKNOWN")
    if snapshot != "SAFE" and not exact_technical:
        blockers.append(f"Snapshot status is {snapshot}; expected SAFE.")
    if trends not in {"STABLE", "NO_HISTORY"}:
        review_items.append(f"Trend status is {trends}; expected STABLE or NO_HISTORY.")
    if ai_packet != "SAFE" and not exact_technical:
        blockers.append(f"AI packet status is {ai_packet}; expected SAFE.")

    overlap = technical.get("comparisons", {}).get("overlap", {}) if isinstance(technical.get("comparisons"), dict) else {}
    record = independent.get("record", {}) if isinstance(independent.get("record"), dict) else {}
    review_status, review_notes = assess_review_record(record, str(pr.get("head_sha") or ""),
                                                       overlap_review_needed=bool(overlap.get("added") or overlap.get("changed")))
    independent["assessment"] = review_status
    if review_status == "BLOCKED":
        blockers.extend(review_notes)
    elif review_status != "ASSERTED_COMPLETE_UNAUTHENTICATED":
        review_items.extend(review_notes)
    else:
        review_items.append("Verify independent reviewer provenance and cited source grounding; CI does not authenticate this record.")

    pr_review_state = str(review_packet.get("review_state") or "UNKNOWN")
    if pr_review_state not in {"SAFE", "REVIEW_REQUIRED"}:
        review_items.append(f"PR review packet state is {pr_review_state}; expected SAFE or REVIEW_REQUIRED for human review.")

    errors = evidence.get("retrieval_errors", [])
    if isinstance(errors, list) and errors:
        review_items.extend([f"Retrieval warning: {error}" for error in errors])

    if blockers:
        return "BLOCKED", "Do not merge. Resolve blocking evidence first.", blockers + review_items
    if review_items:
        return "REVIEW_REQUIRED", "Review evidence gaps/warnings before any human merge decision.", review_items
    return "READY", "All required governance evidence is present for human merge review. This is not automation approval.", []


def fmt(value: object) -> str:
    text = str(value if value is not None else "").strip()
    return text or "UNKNOWN"


def build_markdown(evidence: Dict[str, object], readiness: str, next_action: str, notes: Sequence[str]) -> str:
    pr = evidence.get("pr", {}) if isinstance(evidence.get("pr"), dict) else {}
    required = evidence.get("required_evidence", {}) if isinstance(evidence.get("required_evidence"), dict) else {}
    governance = evidence.get("governance_status", {}) if isinstance(evidence.get("governance_status"), dict) else {}
    runner = evidence.get("command_runner", {}) if isinstance(evidence.get("command_runner"), dict) else {}
    review_packet = evidence.get("pr_review_packet", {}) if isinstance(evidence.get("pr_review_packet"), dict) else {}
    technical = evidence.get("mission_eligibility", {}) if isinstance(evidence.get("mission_eligibility"), dict) else {}
    independent = evidence.get("independent_review", {}) if isinstance(evidence.get("independent_review"), dict) else {}
    changed_files = evidence.get("changed_files", []) if isinstance(evidence.get("changed_files"), list) else []

    lines: List[str] = []
    lines.append("# ZPE Merge Readiness Packet")
    lines.append("")
    lines.append("This is generated governance evidence. It does not approve, rewrite, auto-fix, mutate source, approve merge, or merge branches.")
    lines.append("")
    lines.append(f"Generated: `{fmt(evidence.get('generated_at_utc'))}`")
    lines.append(f"Merge readiness: **{readiness}**")
    lines.append("")
    lines.append("## PR")
    lines.append("")
    lines.append(f"- Repository: `{fmt(evidence.get('repo'))}`")
    lines.append(f"- PR: `#{fmt(pr.get('number'))}`")
    lines.append(f"- Title: `{fmt(pr.get('title'))}`")
    lines.append(f"- State: `{fmt(pr.get('state'))}`")
    lines.append(f"- Draft: `{fmt(pr.get('draft'))}`")
    lines.append(f"- Merged: `{fmt(pr.get('merged'))}`")
    lines.append(f"- Mergeable: `{fmt(pr.get('mergeable'))}`")
    lines.append(f"- Base: `{fmt(pr.get('base_ref'))}`")
    lines.append(f"- Head: `{fmt(pr.get('head_ref'))}`")
    lines.append(f"- Head SHA: `{fmt(pr.get('head_sha'))}`")
    lines.append("")
    lines.append("## Required Evidence")
    lines.append("")
    for key, value in required.items():
        lines.append(f"- {key}: `{value}`")
    lines.append("")
    lines.append("## Governance Status")
    lines.append("")
    lines.append(f"- Snapshot: `{fmt(governance.get('snapshot'))}`")
    lines.append(f"- Trends: `{fmt(governance.get('trends'))}`")
    lines.append(f"- AI packet: `{fmt(governance.get('ai_packet'))}`")
    lines.append(f"- Technical eligibility: `{fmt(technical.get('technical_status'))}`")
    lines.append(f"- Raw warning result remains in governance artifacts; completion state: `{fmt(technical.get('completion_status'))}`")
    lines.append(f"- Independent review assertion: `{fmt(independent.get('assessment'))}` (unauthenticated by CI)")
    lines.append("")
    lines.append("## Command Runner Evidence")
    lines.append("")
    lines.append(f"- Mode: `{fmt(runner.get('mode'))}`")
    lines.append(f"- Result: `{fmt(runner.get('result'))}`")
    lines.append(f"- Checked-out SHA: `{fmt(runner.get('checked_out_sha'))}`")
    lines.append(f"- PR head SHA: `{fmt(runner.get('head_sha_from_pr'))}`")
    lines.append(f"- SHA match: `{fmt(runner.get('sha_match'))}`")
    lines.append("")
    lines.append("## PR Review Packet")
    lines.append("")
    lines.append(f"- Review state: `{fmt(review_packet.get('review_state'))}`")
    lines.append(f"- Recommended next action: `{fmt(review_packet.get('recommended_next_action'))}`")
    lines.append("")
    lines.append("## Changed Files")
    lines.append("")
    lines.extend([f"- `{path}`" for path in changed_files] or ["- None"])
    lines.append("")
    lines.append("## Readiness Notes")
    lines.append("")
    lines.extend([f"- {note}" for note in notes] or ["- None"])
    lines.append("")
    lines.append("## Recommended Next Action")
    lines.append("")
    lines.append(f"- {next_action}")
    lines.append("")
    lines.append("## Safety Boundary")
    lines.append("")
    lines.append("- Source mutation attempted: `false`")
    lines.append("- Auto-fix attempted: `false`")
    lines.append("- Approval attempted: `false`")
    lines.append("- Merge attempted: `false`")
    lines.append("- Human merge decision still required: `true`")
    lines.append("")
    return "\n".join(lines)


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate a non-mutating ZPE merge-readiness packet.")
    parser.add_argument("--repo", default=os.environ.get("GITHUB_REPOSITORY", ""), help="Repository in owner/name form.")
    parser.add_argument("--pr-number", type=int, default=None, help="Pull request number to evaluate.")
    parser.add_argument("--token", default=os.environ.get("GITHUB_TOKEN", ""), help="GitHub token for PR metadata and comments.")
    parser.add_argument("--output", default=str(LATEST_PACKET), help="Markdown packet output path.")
    parser.add_argument("--json-output", default=str(LATEST_PACKET_JSON), help="JSON packet output path.")
    parser.add_argument("--print", action="store_true", dest="print_output", help="Print markdown packet after writing it.")
    args = parser.parse_args(list(argv))

    if args.pr_number is None:
        print("ERROR: --pr-number is required for merge-readiness packet generation.", file=sys.stderr)
        return 2
    if not args.repo:
        print("ERROR: --repo is required, or GITHUB_REPOSITORY must be set.", file=sys.stderr)
        return 2

    evidence = build_evidence(args)
    readiness, next_action, notes = determine_merge_readiness(evidence)
    payload = {
        **evidence,
        "merge_readiness": readiness,
        "recommended_next_action": next_action,
        "readiness_notes": list(notes),
    }
    markdown = build_markdown(evidence, readiness, next_action, notes)

    output = Path(args.output)
    json_output = Path(args.json_output)
    output.parent.mkdir(parents=True, exist_ok=True)
    json_output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(markdown + "\n", encoding="utf-8")
    json_output.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")

    print(f"Wrote merge-readiness packet: {output}")
    print(f"Wrote merge-readiness packet JSON: {json_output}")
    print(f"Merge readiness: {readiness}")
    print(f"Recommended next action: {next_action}")
    if args.print_output:
        print()
        print(markdown)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
