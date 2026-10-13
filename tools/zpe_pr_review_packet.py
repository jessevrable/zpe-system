#!/usr/bin/env python3
"""Generate a non-mutating PR review packet for ZPE governance review.

This tool summarizes pull request state, changed-file targeting, governance
summary evidence, command-runner evidence, and exact next action. It reads GitHub
metadata when a token is available and local generated artifacts when present.
It must not approve, merge, auto-fix, rewrite source, or mutate repository truth.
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

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from zpe_changed_file_targets import select_targets  # type: ignore
except Exception:  # pragma: no cover - keeps packet generation usable in partial checkouts.
    select_targets = None  # type: ignore

from zpe_mission_eligibility import assess_review_record

BASE_DIR = Path("80-generated-inventory")
LATEST_PACKET = BASE_DIR / "latest_pr_review_packet.md"
LATEST_PACKET_JSON = BASE_DIR / "latest_pr_review_packet.json"

NORMAL_GOVERNANCE_MARKER = "<!-- ZPE_GOVERNANCE_SUMMARY_COMMENT -->"
COMMAND_RUNNER_MARKER = "<!-- ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT -->"
INPUT_FAILURE_MARKER = "<!-- ZPE_COMMAND_RUNNER_INPUT_FAILURE_COMMENT -->"
COMMAND_RUNNER_WORKFLOW_NAME = "ZPE Command Runner"

LOCAL_ARTIFACTS = {
    "command_runner_result": BASE_DIR / "latest_command_runner_result.json",
    "pr_run_context": BASE_DIR / "latest_pr_run_context.json",
    "changed_file_targets": BASE_DIR / "latest_changed_file_targets.json",
    "governance_snapshot": BASE_DIR / "latest_governance_snapshot.json",
    "governance_trends": BASE_DIR / "latest_governance_trends.json",
    "ai_packet": BASE_DIR / "latest_ai_packet.md",
    "governance_dashboard": BASE_DIR / "latest_governance_dashboard.md",
    "pr_governance_summary": BASE_DIR / "latest_pr_governance_summary.md",
    "mission_eligibility": BASE_DIR / "latest_mission_eligibility.json",
    "independent_review_record": BASE_DIR / "latest_independent_review_record.json",
}

INDEPENDENT_REVIEW_MARKER = "<!-- ZPE_INDEPENDENT_REVIEW_RECORD -->"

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


def read_text(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8-sig") if path.exists() else ""
    except Exception:
        return ""


def read_packet_status(path: Path) -> str:
    text = read_text(path)
    if not text:
        return "UNKNOWN"
    for line in text.splitlines():
        if line.startswith("STATUS:"):
            return line.split(":", 1)[1].strip() or "UNKNOWN"
    return "UNKNOWN"


def format_optional(value: object) -> str:
    text = str(value or "").strip()
    return text if text else "UNKNOWN"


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
        page_url = f"{url}{separator}per_page=100&page={page}"
        payload = fetch_github_json(page_url, token, errors)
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
    files: List[str] = []
    for row in rows:
        filename = row.get("filename")
        if isinstance(filename, str) and filename:
            files.append(filename)
    return sorted(dict.fromkeys(files))


def fetch_pr_comments(repo: str, pr_number: Optional[int], token: str, errors: List[str]) -> List[Dict[str, object]]:
    if not repo or pr_number is None or not token:
        return []
    return paged_github_list(f"{github_base_url(repo)}/issues/{pr_number}/comments", token, errors)


def fetch_head_workflow_runs(repo: str, head_sha: str, token: str, errors: List[str]) -> List[Dict[str, object]]:
    if not repo or not head_sha or not token:
        return []
    query = urllib.parse.urlencode({"head_sha": head_sha, "per_page": "100"})
    payload = fetch_github_json(f"{github_base_url(repo)}/actions/runs?{query}", token, errors)
    if not isinstance(payload, dict):
        return []
    runs = payload.get("workflow_runs", [])
    return [run for run in runs if isinstance(run, dict)] if isinstance(runs, list) else []


def marker_comment(comments: Sequence[Dict[str, object]], marker: str) -> Dict[str, object]:
    matches: List[Dict[str, object]] = []
    for comment in comments:
        body = comment.get("body")
        if isinstance(body, str) and marker in body:
            matches.append(comment)
    if not matches:
        return {}
    return matches[-1]


def review_record_from_comment(comment: Dict[str, object]) -> Dict[str, object]:
    body = str(comment.get("body") or "")
    match = re.search(r"```json\s*(\{.*?\})\s*```", body, re.DOTALL)
    if not match:
        return {}
    try:
        data = json.loads(match.group(1))
    except ValueError:
        return {}
    return data if isinstance(data, dict) else {}


def parse_summary_statuses(text: str) -> Dict[str, str]:
    statuses: Dict[str, str] = {}
    for label, value in STATUS_RE.findall(text):
        key = label.lower().replace(" ", "_")
        statuses[key] = value.strip()
    return statuses


def parse_backtick_fields(text: str) -> Dict[str, str]:
    fields: Dict[str, str] = {}
    for label, value in FIELD_RE.findall(text):
        key = label.strip().lower().replace(" ", "_").replace("-", "_")
        fields[key] = value.strip().strip("`")
    return fields


def local_changed_file_targets(repo_root: Path, changed_files: List[str]) -> Dict[str, object]:
    if changed_files and select_targets is not None:
        try:
            return select_targets(repo_root, changed_files)  # type: ignore[misc]
        except Exception:
            pass
    existing = load_json(LOCAL_ARTIFACTS["changed_file_targets"])
    if existing:
        return existing
    return {
        "report_id": "ZPE_PR_REVIEW_PACKET_TARGET_SELECTION_FALLBACK",
        "authority_limit": "GENERATED_REVIEW_PACKET_NOT_DOCTRINE",
        "changed_file_count": len(changed_files),
        "changed_files": changed_files,
        "active_source_document_count": "UNKNOWN",
        "active_source_paths": [],
        "additional_active_source_paths": [],
        "primary_target": "UNKNOWN",
        "target_selection_reason": "NO_LOCAL_SOURCE_METADATA_AVAILABLE",
    }


def command_runner_runs_summary(runs: Sequence[Dict[str, object]]) -> Dict[str, object]:
    matching = [run for run in runs if run.get("name") == COMMAND_RUNNER_WORKFLOW_NAME]
    latest = matching[0] if matching else {}
    return {
        "count": len(matching),
        "latest_status": latest.get("status", "UNKNOWN") if latest else "UNKNOWN",
        "latest_conclusion": latest.get("conclusion", "UNKNOWN") if latest else "UNKNOWN",
        "latest_url": latest.get("html_url", "") if latest else "",
    }


def build_evidence(args: argparse.Namespace) -> Dict[str, object]:
    errors: List[str] = []
    repo = args.repo
    pr_number = args.pr_number
    token = args.token
    repo_root = Path(args.repo_root).resolve()

    pr = fetch_pr_metadata(repo, pr_number, token, errors)
    changed_files = fetch_pr_files(repo, pr_number, token, errors)
    comments = fetch_pr_comments(repo, pr_number, token, errors)

    normal_comment = marker_comment(comments, NORMAL_GOVERNANCE_MARKER)
    command_comment = marker_comment(comments, COMMAND_RUNNER_MARKER)
    input_failure_comment = marker_comment(comments, INPUT_FAILURE_MARKER)
    independent_comment = marker_comment(comments, INDEPENDENT_REVIEW_MARKER)

    normal_body = str(normal_comment.get("body") or "") or read_text(LOCAL_ARTIFACTS["pr_governance_summary"])
    command_body = str(command_comment.get("body") or "")
    input_failure_body = str(input_failure_comment.get("body") or "")

    command_runner_result = load_json(LOCAL_ARTIFACTS["command_runner_result"])
    run_context = load_json(LOCAL_ARTIFACTS["pr_run_context"])
    snapshot = load_json(LOCAL_ARTIFACTS["governance_snapshot"])
    trends = load_json(LOCAL_ARTIFACTS["governance_trends"])
    technical = load_json(LOCAL_ARTIFACTS["mission_eligibility"])
    review_record = load_json(LOCAL_ARTIFACTS["independent_review_record"]) or review_record_from_comment(independent_comment)

    status_source_text = command_body or normal_body
    parsed_statuses = parse_summary_statuses(status_source_text)
    parsed_fields = parse_backtick_fields(status_source_text)

    head_sha = ""
    if pr:
        head = pr.get("head")
        if isinstance(head, dict):
            head_sha = str(head.get("sha") or "")
    head_sha = head_sha or str(run_context.get("head_sha") or command_runner_result.get("head_sha") or parsed_fields.get("head_sha", ""))

    workflow_runs = fetch_head_workflow_runs(repo, head_sha, token, errors) if head_sha else []
    run_summary = command_runner_runs_summary(workflow_runs)

    if not changed_files:
        existing_targets = load_json(LOCAL_ARTIFACTS["changed_file_targets"])
        existing_changed = existing_targets.get("changed_files", [])
        if isinstance(existing_changed, list):
            changed_files = [str(path) for path in existing_changed]

    targets = local_changed_file_targets(repo_root, changed_files)

    checked_out_sha = str(
        run_context.get("checked_out_sha")
        or command_runner_result.get("checked_out_sha")
        or parsed_fields.get("checked_out_sha", "")
    )
    resolved_target = str(
        run_context.get("resolved_target")
        or command_runner_result.get("resolved_target")
        or parsed_fields.get("resolved_target", "")
        or targets.get("primary_target", "")
    )
    run_mode = str(run_context.get("run_mode") or command_runner_result.get("run_mode") or parsed_fields.get("mode", ""))

    evidence = {
        "report_id": "ZPE_PR_REVIEW_PACKET",
        "authority_limit": "GENERATED_REVIEW_PACKET_NOT_DOCTRINE",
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
            "base_ref": (pr.get("base") or {}).get("ref", "UNKNOWN") if isinstance(pr.get("base"), dict) else "UNKNOWN",
            "head_ref": (pr.get("head") or {}).get("ref", "UNKNOWN") if isinstance(pr.get("head"), dict) else "UNKNOWN",
            "head_sha": head_sha or "UNKNOWN",
            "html_url": pr.get("html_url", "") if pr else "",
        },
        "changed_files": changed_files,
        "target_selection": targets,
        "comments": {
            "normal_governance_summary_present": bool(normal_comment or (NORMAL_GOVERNANCE_MARKER in normal_body)),
            "command_runner_summary_present": bool(command_comment or (COMMAND_RUNNER_MARKER in command_body)),
            "input_failure_comment_present": bool(input_failure_comment or (INPUT_FAILURE_MARKER in input_failure_body)),
        },
        "governance_status": {
            "snapshot": snapshot.get("status") or parsed_statuses.get("snapshot", "UNKNOWN"),
            "trends": trends.get("status") or parsed_statuses.get("trends", "UNKNOWN"),
            "ai_packet": parsed_statuses.get("ai_packet") or read_packet_status(LOCAL_ARTIFACTS["ai_packet"]),
        },
        "mission_eligibility": technical,
        "independent_review": {
            "record": review_record,
            "source": "local_artifact_or_pr_comment_unverified_claim",
            "authenticated_by_ci": False,
        },
        "command_runner": {
            "run_mode": run_mode or "UNKNOWN",
            "result_status": command_runner_result.get("status", "UNKNOWN"),
            "checked_out_sha": checked_out_sha or "UNKNOWN",
            "head_sha": head_sha or "UNKNOWN",
            "sha_match": checked_out_sha == head_sha if checked_out_sha and head_sha else "UNKNOWN",
            "resolved_target": resolved_target or "UNKNOWN",
            "workflow_runs": run_summary,
        },
        "artifact_presence": {name: path.exists() for name, path in LOCAL_ARTIFACTS.items()},
        "retrieval_errors": errors,
    }
    return evidence


def determine_review_state(evidence: Dict[str, object]) -> Tuple[str, str, List[str]]:
    blockers: List[str] = []
    review_items: List[str] = []
    unknowns: List[str] = []

    pr = evidence.get("pr", {}) if isinstance(evidence.get("pr"), dict) else {}
    comments = evidence.get("comments", {}) if isinstance(evidence.get("comments"), dict) else {}
    governance = evidence.get("governance_status", {}) if isinstance(evidence.get("governance_status"), dict) else {}
    runner = evidence.get("command_runner", {}) if isinstance(evidence.get("command_runner"), dict) else {}
    technical = evidence.get("mission_eligibility", {}) if isinstance(evidence.get("mission_eligibility"), dict) else {}
    review = evidence.get("independent_review", {}) if isinstance(evidence.get("independent_review"), dict) else {}
    exact_technical = technical.get("technical_status") == "TECHNICALLY_ELIGIBLE" and technical.get("head_sha") == pr.get("head_sha")

    if technical.get("technical_status") == "INELIGIBLE":
        blockers.append("Mission technical eligibility is INELIGIBLE: " + "; ".join(map(str, technical.get("reasons", []))))
    elif technical and not exact_technical:
        blockers.append("Mission technical receipt is stale, malformed, or does not match the PR head.")
    elif not technical:
        review_items.append("Pinned base/head mission technical receipt is missing.")

    if not pr.get("found"):
        unknowns.append("PR metadata was not available; provide GITHUB_TOKEN/repo/pr-number or run inside GitHub Actions.")

    if pr.get("state") not in {"open", "UNKNOWN"}:
        review_items.append(f"PR state is {pr.get('state')}; packet is review evidence only.")
    if pr.get("merged") is True:
        review_items.append("PR is already merged; no merge action remains for this packet.")

    if comments.get("input_failure_comment_present"):
        blockers.append("Command-runner input-failure evidence is present.")

    result_status = str(runner.get("result_status") or "UNKNOWN")
    warning_only_raw_failure = exact_technical and technical.get("raw_governance", {}).get("head", {}).get("exit_reason") == "warning_gating_blocked"
    if (result_status.endswith("FAILED") or result_status == "INPUT_VALIDATION_FAILED") and not (warning_only_raw_failure and result_status == "GOVERNANCE_FAILED"):
        blockers.append(f"Command-runner result status is {result_status}.")

    if runner.get("sha_match") is False:
        blockers.append("Checked-out SHA does not match PR head SHA.")
    elif runner.get("sha_match") == "UNKNOWN":
        review_items.append("Checked-out SHA vs PR head SHA could not be confirmed.")

    snapshot = str(governance.get("snapshot") or "UNKNOWN")
    trends = str(governance.get("trends") or "UNKNOWN")
    ai_packet = str(governance.get("ai_packet") or "UNKNOWN")

    if snapshot == "BLOCKED" or ai_packet == "BLOCKED":
        blockers.append(f"Governance status is blocking: snapshot={snapshot}, ai_packet={ai_packet}.")

    if not comments.get("normal_governance_summary_present") and not comments.get("command_runner_summary_present"):
        review_items.append("No PR governance summary comment was found.")
    if not comments.get("command_runner_summary_present"):
        review_items.append("No command-runner governance summary comment was found.")

    if snapshot not in {"SAFE", "UNKNOWN"}:
        review_items.append(f"Snapshot status requires review: {snapshot}.")
    if trends not in {"STABLE", "NO_HISTORY", "UNKNOWN"}:
        review_items.append(f"Trend status requires review: {trends}.")
    if ai_packet not in {"SAFE", "UNKNOWN"}:
        review_items.append(f"AI packet status requires review: {ai_packet}.")

    overlap = technical.get("comparisons", {}).get("overlap", {}) if isinstance(technical.get("comparisons"), dict) else {}
    review_state, review_notes = assess_review_record(
        review.get("record", {}) if isinstance(review.get("record"), dict) else {},
        str(pr.get("head_sha") or ""),
        overlap_review_needed=bool(overlap.get("added") or overlap.get("changed")),
    )
    review["assessment"] = review_state
    if review_state == "BLOCKED":
        blockers.extend(review_notes)
    elif review_state != "ASSERTED_COMPLETE_UNAUTHENTICATED":
        review_items.extend(review_notes)
    else:
        review_items.append("Independent review record is an unauthenticated assertion; verify reviewer provenance and grounded citations before completion.")

    if blockers:
        return "BLOCKED", "Stop and resolve blocking PR/governance evidence before merge.", blockers + review_items + unknowns

    if unknowns and not comments.get("normal_governance_summary_present") and not comments.get("command_runner_summary_present"):
        return "UNKNOWN", "Gather PR metadata and governance evidence before making a review decision.", unknowns + review_items

    if review_items:
        return "REVIEW_REQUIRED", "Review the listed evidence gaps/warnings before deciding whether to continue or merge.", review_items + unknowns

    return "SAFE", "Continue human PR review; merge remains a human decision, not automation approval.", []


def markdown_list(values: Sequence[object], empty: str = "None") -> List[str]:
    if not values:
        return [f"- {empty}"]
    return [f"- `{value}`" for value in values]


def build_markdown(evidence: Dict[str, object], review_state: str, next_action: str, notes: Sequence[str]) -> str:
    pr = evidence.get("pr", {}) if isinstance(evidence.get("pr"), dict) else {}
    target_selection = evidence.get("target_selection", {}) if isinstance(evidence.get("target_selection"), dict) else {}
    governance = evidence.get("governance_status", {}) if isinstance(evidence.get("governance_status"), dict) else {}
    runner = evidence.get("command_runner", {}) if isinstance(evidence.get("command_runner"), dict) else {}
    comments = evidence.get("comments", {}) if isinstance(evidence.get("comments"), dict) else {}
    artifacts = evidence.get("artifact_presence", {}) if isinstance(evidence.get("artifact_presence"), dict) else {}
    technical = evidence.get("mission_eligibility", {}) if isinstance(evidence.get("mission_eligibility"), dict) else {}
    review = evidence.get("independent_review", {}) if isinstance(evidence.get("independent_review"), dict) else {}

    changed_files = evidence.get("changed_files", [])
    if not isinstance(changed_files, list):
        changed_files = []
    active_source_paths = target_selection.get("active_source_paths", [])
    if not isinstance(active_source_paths, list):
        active_source_paths = []

    lines: List[str] = []
    lines.append("# ZPE PR Review Packet")
    lines.append("")
    lines.append("This is generated review reporting. It does not approve, rewrite, auto-fix, mutate source, approve merge, or merge branches.")
    lines.append("")
    lines.append(f"Generated: `{evidence.get('generated_at_utc')}`")
    lines.append(f"Review state: **{review_state}**")
    lines.append("")
    lines.append("## PR")
    lines.append("")
    lines.append(f"- Repository: `{format_optional(evidence.get('repo'))}`")
    lines.append(f"- PR: `#{format_optional(pr.get('number'))}`")
    lines.append(f"- Title: `{format_optional(pr.get('title'))}`")
    lines.append(f"- State: `{format_optional(pr.get('state'))}`")
    lines.append(f"- Draft: `{format_optional(pr.get('draft'))}`")
    lines.append(f"- Merged: `{format_optional(pr.get('merged'))}`")
    lines.append(f"- Base: `{format_optional(pr.get('base_ref'))}`")
    lines.append(f"- Head: `{format_optional(pr.get('head_ref'))}`")
    lines.append(f"- Head SHA: `{format_optional(pr.get('head_sha'))}`")
    lines.append("")
    lines.append("## Changed Files")
    lines.append("")
    lines.extend(markdown_list(changed_files))
    lines.append("")
    lines.append("## Changed Active Source Documents")
    lines.append("")
    lines.append(f"- Count: `{format_optional(target_selection.get('active_source_document_count'))}`")
    lines.append(f"- Primary target: `{format_optional(target_selection.get('primary_target'))}`")
    lines.append(f"- Selection reason: `{format_optional(target_selection.get('target_selection_reason'))}`")
    lines.extend(markdown_list(active_source_paths))
    lines.append("")
    lines.append("## Governance Evidence")
    lines.append("")
    lines.append(f"- Normal governance summary comment: `{comments.get('normal_governance_summary_present')}`")
    lines.append(f"- Command-runner governance summary comment: `{comments.get('command_runner_summary_present')}`")
    lines.append(f"- Command-runner input-failure comment: `{comments.get('input_failure_comment_present')}`")
    lines.append(f"- Snapshot: `{format_optional(governance.get('snapshot'))}`")
    lines.append(f"- Trends: `{format_optional(governance.get('trends'))}`")
    lines.append(f"- AI packet: `{format_optional(governance.get('ai_packet'))}`")
    lines.append(f"- Raw warning status retained; technical eligibility: `{format_optional(technical.get('technical_status'))}`")
    lines.append(f"- Technical base/head: `{format_optional(technical.get('base_sha'))}` / `{format_optional(technical.get('head_sha'))}`")
    lines.append(f"- Independent review assertion: `{format_optional(review.get('assessment'))}` (CI does not authenticate its author)")
    lines.append("")
    lines.append("## Command Runner Evidence")
    lines.append("")
    lines.append(f"- Mode: `{format_optional(runner.get('run_mode'))}`")
    lines.append(f"- Result status: `{format_optional(runner.get('result_status'))}`")
    lines.append(f"- Checked-out SHA: `{format_optional(runner.get('checked_out_sha'))}`")
    lines.append(f"- Head SHA: `{format_optional(runner.get('head_sha'))}`")
    lines.append(f"- SHA match: `{format_optional(runner.get('sha_match'))}`")
    lines.append(f"- Resolved target: `{format_optional(runner.get('resolved_target'))}`")
    workflow_runs = runner.get("workflow_runs", {}) if isinstance(runner.get("workflow_runs"), dict) else {}
    lines.append(f"- Command-runner workflow runs for head SHA: `{format_optional(workflow_runs.get('count'))}`")
    lines.append(f"- Latest workflow conclusion: `{format_optional(workflow_runs.get('latest_conclusion'))}`")
    lines.append("")
    lines.append("## Local Artifact Presence")
    lines.append("")
    for name, exists in artifacts.items():
        lines.append(f"- `{LOCAL_ARTIFACTS.get(str(name), name)}` — {'OK' if exists else 'MISSING'}")
    lines.append("")
    lines.append("## Review Notes")
    lines.append("")
    lines.extend([f"- {note}" for note in notes] if notes else ["- None"])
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
    lines.append("")
    return "\n".join(lines)


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate a non-mutating ZPE PR review packet.")
    parser.add_argument("--repo", default=os.environ.get("GITHUB_REPOSITORY", ""), help="Repository in owner/name form.")
    parser.add_argument("--pr-number", type=int, default=None, help="Pull request number to review.")
    parser.add_argument("--repo-root", default=".", help="Repository root for local source metadata/artifact reads.")
    parser.add_argument("--token", default=os.environ.get("GITHUB_TOKEN", ""), help="GitHub token for PR metadata, comments, files, and workflow runs.")
    parser.add_argument("--output", default=str(LATEST_PACKET), help="Markdown packet output path.")
    parser.add_argument("--json-output", default=str(LATEST_PACKET_JSON), help="JSON packet output path.")
    parser.add_argument("--print", action="store_true", dest="print_output", help="Print markdown packet after writing it.")
    args = parser.parse_args(list(argv))

    if args.pr_number is None:
        print("ERROR: --pr-number is required for PR review packet generation.", file=sys.stderr)
        return 2
    if not args.repo:
        print("ERROR: --repo is required, or GITHUB_REPOSITORY must be set.", file=sys.stderr)
        return 2

    evidence = build_evidence(args)
    review_state, next_action, notes = determine_review_state(evidence)
    payload = {
        **evidence,
        "review_state": review_state,
        "recommended_next_action": next_action,
        "review_notes": list(notes),
    }

    markdown = build_markdown(evidence, review_state, next_action, notes)

    output = Path(args.output)
    json_output = Path(args.json_output)
    output.parent.mkdir(parents=True, exist_ok=True)
    json_output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(markdown + "\n", encoding="utf-8")
    json_output.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")

    print(f"Wrote PR review packet: {output}")
    print(f"Wrote PR review packet JSON: {json_output}")
    print(f"Review state: {review_state}")
    print(f"Recommended next action: {next_action}")

    if args.print_output:
        print(markdown)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
