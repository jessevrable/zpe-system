#!/usr/bin/env python3
"""Generate and optionally upsert a PR governance summary comment.

This is non-mutating source governance reporting. Posting or updating a PR
comment is allowed review ergonomics; this tool must not rewrite source files,
auto-fix findings, approve changes, or merge branches.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Optional

BASE_DIR = Path("80-generated-inventory")
LATEST_SUMMARY = BASE_DIR / "latest_pr_governance_summary.md"
COMMENT_MARKER = "<!-- ZPE_GOVERNANCE_SUMMARY_COMMENT -->"
COMMAND_RUNNER_COMMENT_MARKER = "<!-- ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT -->"

ARTIFACTS = {
    "command_runner_result": BASE_DIR / "latest_command_runner_result.json",
    "governance_pipeline_result": BASE_DIR / "latest_governance_pipeline_result.json",
    "pr_run_context": BASE_DIR / "latest_pr_run_context.json",
    "changed_file_targets": BASE_DIR / "latest_changed_file_targets.json",
    "governance_dashboard": BASE_DIR / "latest_governance_dashboard.md",
    "governance_snapshot": BASE_DIR / "latest_governance_snapshot.json",
    "governance_trends": BASE_DIR / "latest_governance_trends.json",
    "governance_history_report": BASE_DIR / "latest_governance_history_report.json",
    "stale_route": BASE_DIR / "zpe_stale_route_report.json",
    "route_verification": BASE_DIR / "zpe_route_verification_report.json",
    "source_complexity": BASE_DIR / "zpe_source_complexity_report.json",
    "source_expansion_preflight": BASE_DIR / "zpe_source_expansion_preflight_report.json",
    "mutation_plan": BASE_DIR / "latest_mutation_plan.json",
    "ai_packet": BASE_DIR / "latest_ai_packet.md",
}

OPTIONAL_ARTIFACTS = {
    "command_runner_result",
    "pr_run_context",
}

COMMAND_RUNNER_WORKFLOW_NAME = "ZPE Command Runner"


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def read_status_from_markdown(path: Path) -> str:
    if not path.exists():
        return "MISSING"
    try:
        for line in path.read_text(encoding="utf-8-sig").splitlines():
            if line.startswith("STATUS:"):
                return line.split(":", 1)[1].strip() or "UNKNOWN"
    except Exception:
        return "UNREADABLE"
    return "UNKNOWN"


def artifact_state_lines(include_optional_missing: bool = False) -> List[str]:
    lines: List[str] = []
    for name, path in ARTIFACTS.items():
        state = "OK" if path.exists() else "MISSING"
        if name in OPTIONAL_ARTIFACTS and state == "MISSING" and not include_optional_missing:
            continue
        lines.append(f"- `{path}` — {state}")
    return lines


def get_event_pr_number() -> Optional[int]:
    event_path = os.environ.get("GITHUB_EVENT_PATH")
    if not event_path:
        return None
    try:
        event = json.loads(Path(event_path).read_text(encoding="utf-8"))
    except Exception:
        return None
    pr_number = event.get("pull_request", {}).get("number") if isinstance(event.get("pull_request"), dict) else None
    return int(pr_number) if isinstance(pr_number, int) else None


def format_optional(value: object) -> str:
    text = str(value or "")
    return text if text else "UNKNOWN"


def format_enabled(value: object) -> str:
    if isinstance(value, bool):
        return "enabled" if value else "disabled"
    return "UNKNOWN"


def format_yes_no(value: object) -> str:
    if isinstance(value, bool):
        return "yes" if value else "no"
    return "UNKNOWN"


def format_warning_surfaces(surfaces: object) -> str:
    if not isinstance(surfaces, list) or not surfaces:
        return "none"

    labels: List[str] = []
    for item in surfaces:
        if not isinstance(item, dict):
            continue
        surface = format_optional(item.get("surface"))
        status = format_optional(item.get("status"))
        labels.append(f"{surface}={status}")
    return ", ".join(labels) if labels else "none"


def format_accepted_warning_surfaces(surfaces: object) -> str:
    if not isinstance(surfaces, list) or not surfaces:
        return "none"

    labels: List[str] = []
    for item in surfaces:
        if not isinstance(item, dict):
            continue
        surface = format_optional(item.get("surface"))
        status = format_optional(item.get("status"))
        rule = format_optional(item.get("acceptance_rule"))
        labels.append(f"{surface}={status} ({rule})")
    return ", ".join(labels) if labels else "none"


def mutation_blast_radius_level(mutation_plan: Dict[str, object]) -> str:
    blast_radius = mutation_plan.get("mutation_blast_radius")
    if isinstance(blast_radius, dict):
        return format_optional(blast_radius.get("level"))
    return format_optional(mutation_plan.get("blast_radius"))


def format_mutation_blast_radius(mutation_plan: Dict[str, object]) -> str:
    blast_radius = mutation_plan.get("mutation_blast_radius")
    if isinstance(blast_radius, dict):
        level = format_optional(blast_radius.get("level"))
        affected = blast_radius.get("affected_doc_count", "UNKNOWN")
        routing = blast_radius.get("routing_surface_count", "UNKNOWN")
        review = blast_radius.get("review_surface_count", "UNKNOWN")
        blocking = blast_radius.get("blocking_surface_count", "UNKNOWN")
        return f"{level} (affected docs: {affected}; routing surfaces: {routing}; review surfaces: {review}; blocking surfaces: {blocking})"
    return format_optional(mutation_plan.get("blast_radius", mutation_plan.get("blast_radius_count")))


def is_command_runner_summary(run_context: Dict[str, object], command_runner_result: Dict[str, object]) -> bool:
    return bool(run_context or command_runner_result or os.environ.get("GITHUB_WORKFLOW") == COMMAND_RUNNER_WORKFLOW_NAME)


def select_comment_marker(run_context: Dict[str, object], command_runner_result: Dict[str, object]) -> str:
    if is_command_runner_summary(run_context, command_runner_result):
        return COMMAND_RUNNER_COMMENT_MARKER
    return COMMENT_MARKER


def extract_comment_marker(body: str) -> str:
    first_line = body.splitlines()[0] if body.splitlines() else ""
    if first_line in {COMMENT_MARKER, COMMAND_RUNNER_COMMENT_MARKER}:
        return first_line
    return COMMENT_MARKER


def build_command_runner_lines(run_context: Dict[str, object], command_runner_result: Dict[str, object]) -> List[str]:
    if not run_context and not command_runner_result:
        return []

    lines: List[str] = []
    lines.append("### Command Runner Context")
    lines.append("")
    source = run_context if run_context else command_runner_result
    lines.append(f"- Mode: `{format_optional(source.get('run_mode'))}`")
    lines.append(f"- Command: `{format_optional(source.get('command'))}`")
    result_status = command_runner_result.get("status")
    if result_status:
        lines.append(f"- Command-runner result: `{format_optional(result_status)}`")
    pr_number = source.get("pr_number")
    if pr_number not in {None, ""}:
        lines.append(f"- Validated PR: `#{pr_number}`")
    lines.append(f"- Checked-out SHA: `{format_optional(source.get('checked_out_sha'))}`")
    lines.append(f"- Head SHA: `{format_optional(source.get('head_sha'))}`")
    lines.append(f"- Current main SHA: `{format_optional(source.get('current_base_sha'))}`")
    lines.append(f"- Merge-base SHA: `{format_optional(source.get('merge_base_sha'))}`")
    lines.append(f"- Merge-candidate SHA: `{format_optional(source.get('candidate_sha'))}`")
    lines.append(f"- Resolved ref: `{format_optional(source.get('resolved_ref'))}`")
    lines.append(f"- Resolved target: `{format_optional(source.get('resolved_target'))}`")
    workflow_run_url = str(source.get("workflow_run_url") or command_runner_result.get("workflow_run_url") or "")
    if workflow_run_url:
        lines.append(f"- Workflow run: {workflow_run_url}")
    lines.append("")
    return lines


def build_operator_checklist_lines(run_context: Dict[str, object]) -> List[str]:
    if not run_context:
        return []

    lines: List[str] = []
    lines.append("### Operator Review Checklist")
    lines.append("")
    lines.append("- Confirm `Mode` is `PR_AUTO` when validating a pull request through AUTO inputs.")
    lines.append("- Confirm `Checked-out SHA` equals `Head SHA` before treating the run as PR-head validation evidence.")
    lines.append("- For B079 evidence, confirm current-main tooling evaluated the recorded merge candidate and that current base/candidate comparison evidence is present.")
    lines.append("- Confirm Snapshot, Trends, and AI packet statuses are acceptable.")
    lines.append("- Review source expansion preflight status and finding counts when present.")
    lines.append("- Review route verification status and finding counts when present.")
    lines.append("- Review generated severity counts when present as review context only.")
    lines.append("- Review mutation blast radius when present as review context only.")
    lines.append("- Review changed files and generated artifacts before deciding whether to continue review or merge.")
    lines.append("- Treat this comment as governance evidence only; human approval is still required for merge.")
    lines.append("")
    return lines


def build_summary(args: argparse.Namespace) -> str:
    command_runner_result = load_json(ARTIFACTS["command_runner_result"])
    pipeline_result = load_json(ARTIFACTS["governance_pipeline_result"])
    run_context = load_json(ARTIFACTS["pr_run_context"])
    targets = load_json(ARTIFACTS["changed_file_targets"])
    snapshot = load_json(ARTIFACTS["governance_snapshot"])
    trends = load_json(ARTIFACTS["governance_trends"])
    history_report = load_json(ARTIFACTS["governance_history_report"])
    stale_route = load_json(ARTIFACTS["stale_route"])
    route_verification = load_json(ARTIFACTS["route_verification"])
    source_complexity = load_json(ARTIFACTS["source_complexity"])
    source_expansion_preflight = load_json(ARTIFACTS["source_expansion_preflight"])
    mutation_plan = load_json(ARTIFACTS["mutation_plan"])

    snapshot_status = snapshot.get("status", "UNKNOWN")
    trend_status = trends.get("status", "UNKNOWN")
    history_report_status = history_report.get("status", "UNKNOWN")
    ai_packet_status = read_status_from_markdown(ARTIFACTS["ai_packet"])
    pipeline_aggregate_status = pipeline_result.get("aggregate_governance_status", "UNKNOWN")
    fail_on_warning_enabled = pipeline_result.get("fail_on_warning_enabled")
    warning_gating_caused_failure = pipeline_result.get("warning_gating_caused_failure")
    warning_gated_surfaces = pipeline_result.get("warning_gated_surfaces", [])
    accepted_warning_surfaces = pipeline_result.get("accepted_warning_surfaces", [])
    accepted_warning_acceptance = pipeline_result.get("accepted_warning_acceptance", {})
    b079_acceptance = pipeline_result.get("b079_warning_acceptance", {})
    b081_acceptance = pipeline_result.get("b081_warning_acceptance", {})
    raw_warning_surfaces = pipeline_result.get("raw_warning_surfaces", [])
    pipeline_exit_reason = pipeline_result.get("exit_reason", "UNKNOWN")
    mutation_plan_blocking_surfaces = pipeline_result.get("mutation_plan_blocking_surface_count", "UNKNOWN")

    risk_notes: List[str] = []
    trend_risks = trends.get("risk_notes", [])
    if isinstance(trend_risks, list):
        risk_notes.extend(str(item) for item in trend_risks)

    history_risks = history_report.get("risk_notes", [])
    if isinstance(history_risks, list):
        risk_notes.extend(f"Governance history report: {item}" for item in history_risks)

    stale_count = stale_route.get("review_finding_count")
    if isinstance(stale_count, int) and stale_count > 0:
        risk_notes.append(f"Stale route scan has {stale_count} review finding(s).")

    route_verification_status = route_verification.get("status", "UNKNOWN")
    route_verification_count = route_verification.get("finding_count", "UNKNOWN")
    if route_verification_status == "BLOCKED":
        risk_notes.append(f"Route verification is BLOCKED with {route_verification_count} finding(s).")
    elif route_verification_status == "REVIEW":
        risk_notes.append(f"Route verification needs review with {route_verification_count} finding(s).")

    complexity_count = source_complexity.get("actionable_review_surface_count")
    if isinstance(complexity_count, int) and complexity_count > 0:
        risk_notes.append(f"Source complexity review has {complexity_count} actionable review surface(s).")

    preflight_status = source_expansion_preflight.get("status", "UNKNOWN")
    preflight_count = source_expansion_preflight.get("finding_count", "UNKNOWN")
    if preflight_status == "BLOCKED":
        risk_notes.append(f"Source expansion preflight is BLOCKED with {preflight_count} finding(s).")
    elif preflight_status == "REVIEW":
        risk_notes.append(f"Source expansion preflight needs review with {preflight_count} finding(s).")

    blast_radius_level = mutation_blast_radius_level(mutation_plan)
    if blast_radius_level == "BLOCKED":
        risk_notes.append("Mutation blast radius is BLOCKED; review blocking mutation-planning surfaces before merge.")
    elif blast_radius_level == "HIGH":
        risk_notes.append("Mutation blast radius is HIGH; review affected documents and routing surfaces before merge.")
    elif blast_radius_level == "MEDIUM":
        risk_notes.append("Mutation blast radius is MEDIUM; review mutation-plan context before merge.")

    command_runner_status = command_runner_result.get("status")
    if isinstance(command_runner_status, str) and command_runner_status.endswith("FAILED"):
        risk_notes.append(f"Command-runner result is {command_runner_status}.")

    if warning_gating_caused_failure is True:
        risk_notes.append("Governance pipeline failed because warning surfaces are configured as blocking.")
    if isinstance(accepted_warning_acceptance, dict) and accepted_warning_acceptance.get("applied") is True:
        if accepted_warning_acceptance.get("rule_id") == "ZPE-BUILD-079":
            risk_notes.append(
                "The exact B078 PR #244 warning tuple is accepted as visible REVIEW_EVIDENCE_ONLY evidence under ZPE-BUILD-079; this does not approve PR readiness, merge, deployment, cloud mutation, or Phase B."
            )
        elif accepted_warning_acceptance.get("rule_id") == "ZPE-BUILD-028":
            risk_notes.append(
                "Accepted warning surfaces are review evidence only under ZPE-BUILD-028; they do not approve merge, PR readiness, scope expansion, warning suppression, or governance bypass."
            )
        else:
            risk_notes.append("Accepted warning surfaces remain review evidence under a narrow governance automation hardening rule.")

    if warning_gating_caused_failure is True:
        next_action = "Review warning-gated governance surfaces and uploaded artifacts before merge."
    elif snapshot_status == "SAFE" and trend_status in {"STABLE", "NO_HISTORY", "UNKNOWN"} and ai_packet_status in {"SAFE", "UNKNOWN"} and not risk_notes:
        next_action = "Review the uploaded governance artifacts, then continue human PR review."
    elif snapshot_status == "BLOCKED" or ai_packet_status == "BLOCKED" or preflight_status == "BLOCKED" or route_verification_status == "BLOCKED" or blast_radius_level == "BLOCKED":
        next_action = "Stop and resolve blocking governance findings before merge."
    else:
        next_action = "Review warning surfaces and uploaded governance artifacts before merge."

    primary_target = args.target or run_context.get("resolved_target") or targets.get("primary_target", "UNKNOWN")
    additional_targets = targets.get("additional_active_source_paths", [])
    if not isinstance(additional_targets, list):
        additional_targets = []

    include_optional_missing = bool(run_context) or os.environ.get("GITHUB_WORKFLOW") == COMMAND_RUNNER_WORKFLOW_NAME

    lines: List[str] = []
    lines.append(select_comment_marker(run_context, command_runner_result))
    lines.append("## ZPE Governance Summary")
    lines.append("")
    lines.append("This is generated governance reporting. It confirms governance execution only. It does not approve, rewrite, auto-fix, mutate source, approve merge, or merge branches.")
    lines.append("")
    lines.append(f"Generated: `{datetime.now(timezone.utc).isoformat()}`")
    lines.append("")
    lines.extend(build_command_runner_lines(run_context, command_runner_result))
    lines.append("### Status")
    lines.append("")
    lines.append(f"- Pipeline aggregate status: **{pipeline_aggregate_status}**")
    lines.append(f"- Fail on warning: **{format_enabled(fail_on_warning_enabled)}**")
    lines.append(f"- Warning-gated workflow failure: **{format_yes_no(warning_gating_caused_failure)}**")
    lines.append(f"- Pipeline exit reason: `{pipeline_exit_reason}`")
    lines.append(f"- Warning-gated surfaces: `{format_warning_surfaces(warning_gated_surfaces)}`")
    lines.append(f"- Accepted warning surfaces: `{format_accepted_warning_surfaces(accepted_warning_surfaces)}`")
    lines.append(f"- Mutation-plan blocking surfaces: `{mutation_plan_blocking_surfaces}`")
    lines.append("- Mutation-plan blocking surfaces are distinct from warning-gated workflow failure.")
    lines.append(f"- Snapshot: **{snapshot_status}**")
    lines.append(f"- Trends: **{trend_status}**")
    lines.append(f"- History report: **{history_report_status}**")
    lines.append(f"- AI packet: **{ai_packet_status}**")
    lines.append("")
    if isinstance(b079_acceptance, dict) and b079_acceptance.get("applicable") is True:
        historical = b079_acceptance.get("historical_evidence", {})
        live = b079_acceptance.get("live_evidence", {})
        non_mutation = b079_acceptance.get("non_mutation_evidence", {})
        if not isinstance(historical, dict):
            historical = {}
        if not isinstance(live, dict):
            live = {}
        if not isinstance(non_mutation, dict):
            non_mutation = {}
        lines.append("### B079 Exact Review Evidence")
        lines.append("")
        lines.append(f"- Acceptance route: `ZPE-BUILD-079`")
        lines.append(f"- Case: `{b079_acceptance.get('case_id', 'UNKNOWN')}`")
        lines.append(f"- Applied: `{format_yes_no(b079_acceptance.get('applied'))}`")
        lines.append(f"- Effect: `{b079_acceptance.get('acceptance_effect', 'UNAVAILABLE')}`")
        lines.append(f"- Immutable historical base: `{historical.get('base_sha', 'UNKNOWN')}`")
        historical_run = historical.get("run", {})
        historical_metrics = historical.get("metrics", {})
        lines.append(f"- Immutable historical run: `{json.dumps(historical_run, sort_keys=True)}`")
        lines.append(f"- Immutable historical metrics: `{json.dumps(historical_metrics, sort_keys=True)}`")
        lines.append(f"- Current live base: `{live.get('current_base_sha', 'UNKNOWN')}`")
        lines.append(f"- Current merge base: `{live.get('merge_base_sha', 'UNKNOWN')}`")
        lines.append(f"- Exact head: `{live.get('head_sha', 'UNKNOWN')}`")
        lines.append(f"- Current merge candidate: `{live.get('candidate_sha', 'UNKNOWN')}`")
        lines.append(f"- Authorized advancement commits: `{json.dumps(live.get('advancement_commits', []), sort_keys=True)}`")
        lines.append(f"- Authorized advancement files: `{json.dumps(live.get('advancement_files', []), sort_keys=True)}`")
        lines.append(f"- Current-base metrics: `{json.dumps(live.get('base_metrics', {}), sort_keys=True)}`")
        lines.append(f"- Current-candidate metrics: `{json.dumps(live.get('candidate_metrics', {}), sort_keys=True)}`")
        consumer = live.get("consumer_provenance", {})
        attestation = live.get("owner_attestation", {})
        focused_validation = live.get("focused_validation", {})
        if not isinstance(consumer, dict):
            consumer = {}
        if not isinstance(attestation, dict):
            attestation = {}
        if not isinstance(focused_validation, dict):
            focused_validation = {}
        validation = consumer.get("validation_evidence", {})
        if not isinstance(validation, dict):
            validation = {}
        lines.append(f"- Consumer PR: `#{consumer.get('pr_number', 'UNKNOWN')}`")
        lines.append(f"- Consumer provenance: `{consumer.get('status', 'UNKNOWN')}`")
        lines.append(f"- Consumer final reviewed head: `{consumer.get('final_head_sha', 'UNKNOWN')}`")
        lines.append(f"- Consumer merge commit/current main: `{consumer.get('merge_commit_sha', 'UNKNOWN')}`")
        lines.append(f"- Consumer merged by: `{consumer.get('merged_by', 'UNKNOWN')}`")
        lines.append(f"- Consumer effective diff matches reviewed PR: `{format_yes_no(consumer.get('effective_diff_matches_pr'))}`")
        lines.append(f"- Consumer branch PR_AUTO proof run: `{validation.get('workflow_run_id', 'UNKNOWN')}`")
        lines.append(f"- Consumer branch PR_AUTO proof status: `{validation.get('status', 'UNKNOWN')}`")
        lineage_steps = consumer.get("steps", {})
        if not isinstance(lineage_steps, dict):
            lineage_steps = {}
        for label, title in [
            ("b079_source", "B079 source PR #245"),
            ("original_consumer", "Original B079 consumer PR #246"),
            ("b080_source", "B080 source PR #247"),
            ("final_repair", "Final B080 activation-repair consumer"),
        ]:
            step = lineage_steps.get(label, {})
            if not isinstance(step, dict):
                step = {}
            lines.append(
                f"- {title}: `{step.get('status', 'UNKNOWN')}`; "
                f"PR `#{step.get('pr_number', 'UNKNOWN')}`; "
                f"head `{step.get('final_head_sha', 'UNKNOWN')}`; "
                f"merge `{step.get('merge_commit_sha', 'UNKNOWN')}`"
            )
        lines.append(f"- Final repair associated-PR count: `{consumer.get('repair_candidate_count', 'UNKNOWN')}`")
        lines.append(f"- Owner attestation: `{attestation.get('status', 'UNKNOWN')}`")
        lines.append(f"- Owner attestation author: `{attestation.get('author', 'UNKNOWN')}`")
        lines.append(f"- Owner attestation timestamp: `{attestation.get('created_at', 'UNKNOWN')}`")
        lines.append(f"- Owner attestation comment: {attestation.get('comment_url', 'UNKNOWN')}")
        lines.append(f"- Focused validation classification: `{focused_validation.get('evidence_classification', 'UNKNOWN')}`")
        lines.append(f"- Focused validation run: `{focused_validation.get('workflow_run_id', 'UNKNOWN')}`")
        lines.append(f"- Cloud resource mutations: `{non_mutation.get('cloud_resource_mutation_count', 'UNKNOWN')}`")
        lines.append(f"- Deployments: `{non_mutation.get('deployment_count', 'UNKNOWN')}`")
        lines.append(f"- Phase B started: `{non_mutation.get('phase_b_started', 'UNKNOWN')}`")
        lines.append(f"- Independent B078 blockers: `{json.dumps(non_mutation.get('independent_b078_blockers', 'UNKNOWN'), sort_keys=True)}`")
        lines.append(f"- Current non-mutation evidence source: `{non_mutation.get('evidence_source', 'UNKNOWN')}`")
        failures = b079_acceptance.get("failures", [])
        if isinstance(failures, list) and failures:
            lines.append("- Fail-closed mismatches:")
            for failure in failures:
                lines.append(f"  - {failure}")
        else:
            lines.append("- Fail-closed mismatches: `none`")
        lines.append("- Human review remains required; accepted evidence is not workflow-success fabrication or approval.")
        lines.append("")
    if isinstance(b081_acceptance, dict) and b081_acceptance:
        live = b081_acceptance.get("live_evidence", {})
        live = live if isinstance(live, dict) else {}
        comparison = live.get("comparison", {})
        comparison = comparison if isinstance(comparison, dict) else {}
        source = live.get("source_merge", {})
        source = source if isinstance(source, dict) else {}
        consumer = live.get("consumer_merge", {})
        consumer = consumer if isinstance(consumer, dict) else {}
        accepted_b081 = [item for item in accepted_warning_surfaces if isinstance(item, dict)
                         and item.get("acceptance_rule") == "ZPE-BUILD-081"]
        lines.extend([
            "### B081 Exact PR #249 Review Evidence", "",
            f"- Route: `ZPE-BUILD-081`; case: `{b081_acceptance.get('case_id', 'UNKNOWN')}`.",
            f"- Decision: `{b081_acceptance.get('status', 'UNKNOWN')}`; reason: `{b081_acceptance.get('reason_code', 'UNKNOWN')}`.",
            f"- Raw warning surfaces: `{format_warning_surfaces(raw_warning_surfaces)}`.",
            f"- Remaining warning gate: `{format_warning_surfaces(warning_gated_surfaces)}`.",
            f"- B081 accepted records: `{json.dumps(accepted_b081, sort_keys=True)}`.",
            "- Immutable provenance: Governance Pipeline run #429, run ID `36169374328`, job ID `108184886796`; raw tuple `CAUTION/WATCH/WATCH/CAUTION`.",
            f"- B081 source merge: `{source.get('merge_sha', 'UNKNOWN')}`; source head: `{source.get('head_sha', 'UNKNOWN')}`.",
            f"- Consumer PR: `#{consumer.get('pr_number', 'UNKNOWN')}`; merge: `{consumer.get('merge_sha', 'UNKNOWN')}`; reviewed head: `{consumer.get('head_sha', 'UNKNOWN')}`; merger: `{consumer.get('merged_by', 'UNKNOWN')}`; reviews: `{json.dumps(consumer.get('reviews', []), sort_keys=True)}`.",
            f"- Live base/head/candidate/merge base: `{live.get('current_base_sha', 'UNKNOWN')}` / `{live.get('head_sha', 'UNKNOWN')}` / `{live.get('candidate_sha', 'UNKNOWN')}` / `{live.get('merge_base_sha', 'UNKNOWN')}`.",
            f"- Triple-dot exact six-file match: `{format_yes_no(sorted(live.get('triple_dot_files', [])) == sorted(run_context.get('triple_dot_changed_files', [])) and len(live.get('triple_dot_files', [])) == 6)}`.",
            f"- Normalized base/candidate equivalent: `{format_yes_no(comparison.get('equivalent'))}`; differences: `{json.dumps(comparison.get('differences', []), sort_keys=True)}`.",
            f"- Source, repository, and application validation: `{json.dumps(comparison.get('validations', {}), sort_keys=True)}`.",
            f"- Non-warning blockers: `{json.dumps(pipeline_result.get('blocking_surfaces', []), sort_keys=True)}`; mutation blockers: `{mutation_plan_blocking_surfaces}`.",
            f"- Route verification: `{route_verification_status}` with `{route_verification_count}` findings; source expansion preflight: `{preflight_status}` with `{preflight_count}` findings.",
            f"- Fail-closed mismatches: `{json.dumps(b081_acceptance.get('failures', []), sort_keys=True)}`.",
            "- Owner attestation: `NO_OWNER_ATTESTATION_REQUIRED_FOR_SOURCE_ONLY_CASE`.",
            "- Workflow success is governance evidence, not PR approval. PR #249 still requires human review.",
            "- No B078 implementation, IAM, build, deployment, or cloud authority follows from this route.",
            "",
        ])
    lines.append("### Target Selection")
    lines.append("")
    lines.append(f"- Primary target: `{primary_target}`")
    lines.append(f"- Selection reason: `{targets.get('target_selection_reason', 'UNKNOWN')}`")
    lines.append(f"- Changed files: `{targets.get('changed_file_count', 'UNKNOWN')}`")
    lines.append(f"- Changed active source docs: `{targets.get('active_source_document_count', 'UNKNOWN')}`")
    related_active_count = targets.get("related_active_source_document_count")
    if related_active_count not in {None, ""}:
        lines.append(f"- Related active source docs: `{related_active_count}`")
    if additional_targets:
        lines.append("- Additional active source targets:")
        for path in additional_targets:
            lines.append(f"  - `{path}`")
    lines.append("")
    lines.append("### Governance Counts")
    lines.append("")
    lines.append(f"- Inventory entries: `{snapshot.get('inventory_entries', 'UNKNOWN')}`")
    lines.append(f"- Actionable overlap collisions: `{snapshot.get('actionable_overlap_collisions', 'UNKNOWN')}`")
    lines.append(f"- Actionable vocabulary findings: `{snapshot.get('actionable_vocab_findings', 'UNKNOWN')}`")
    lines.append(f"- Stale route review findings: `{stale_route.get('review_finding_count', 'UNKNOWN')}`")
    lines.append(f"- Route verification status: `{route_verification_status}`")
    lines.append(f"- Route verification findings: `{route_verification_count}`")
    route_verification_severities = route_verification.get("severity_counts")
    if isinstance(route_verification_severities, dict) and route_verification_severities:
        lines.append(f"- Route verification severities: `{json.dumps(route_verification_severities, sort_keys=True)}`")
    lines.append(f"- Source complexity actionable surfaces: `{source_complexity.get('actionable_review_surface_count', 'UNKNOWN')}`")
    lines.append(f"- Source expansion preflight status: `{preflight_status}`")
    lines.append(f"- Source expansion preflight findings: `{preflight_count}`")
    severity_counts = source_expansion_preflight.get("severity_counts")
    if isinstance(severity_counts, dict) and severity_counts:
        lines.append(f"- Source expansion preflight severities: `{json.dumps(severity_counts, sort_keys=True)}`")
    lines.append(f"- Mutation blast radius: `{format_mutation_blast_radius(mutation_plan)}`")
    lines.append("")
    lines.append("### Risk Notes")
    lines.append("")
    if risk_notes:
        for note in risk_notes:
            lines.append(f"- {note}")
    else:
        lines.append("- None")
    lines.append("")
    lines.append("### Artifact Pointers")
    lines.append("")
    lines.extend(artifact_state_lines(include_optional_missing=include_optional_missing))
    lines.append("")
    lines.extend(build_operator_checklist_lines(run_context))
    lines.append("### Recommended Next Action")
    lines.append("")
    lines.append(f"- {next_action}")
    lines.append("")
    return "\n".join(lines)


def github_request(method: str, url: str, token: str, payload: Optional[Dict[str, object]] = None) -> object:
    data = None if payload is None else json.dumps(payload).encode("utf-8")
    request = urllib.request.Request(url, data=data, method=method)
    request.add_header("Accept", "application/vnd.github+json")
    request.add_header("Author" + "ization", "Bearer " + token)
    request.add_header("X-GitHub-Api-Version", "2022-11-28")
    if payload is not None:
        request.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(request, timeout=30) as response:
        body = response.read().decode("utf-8")
        return json.loads(body) if body else {}


def find_existing_comment(repo: str, pr_number: int, token: str, marker: str) -> Optional[int]:
    url = f"https://api.github.com/repos/{repo}/issues/{pr_number}/comments?per_page=100"
    comments = github_request("GET", url, token)
    if not isinstance(comments, list):
        return None
    for comment in comments:
        if not isinstance(comment, dict):
            continue
        body = comment.get("body", "")
        if isinstance(body, str) and marker in body:
            comment_id = comment.get("id")
            return int(comment_id) if isinstance(comment_id, int) else None
    return None


def upsert_pr_comment(repo: str, pr_number: int, token: str, body: str) -> str:
    marker = extract_comment_marker(body)
    existing_comment_id = find_existing_comment(repo, pr_number, token, marker)
    if existing_comment_id:
        url = f"https://api.github.com/repos/{repo}/issues/comments/{existing_comment_id}"
        github_request("PATCH", url, token, {"body": body})
        return "updated"

    url = f"https://api.github.com/repos/{repo}/issues/{pr_number}/comments"
    github_request("POST", url, token, {"body": body})
    return "created"


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate and optionally post a ZPE PR governance summary.")
    parser.add_argument("--target", default="", help="Governance target used by the pipeline.")
    parser.add_argument("--output", default=str(LATEST_SUMMARY))
    parser.add_argument("--print", action="store_true", dest="print_output")
    parser.add_argument("--post-comment", action="store_true", help="Upsert the summary as a PR comment using GITHUB_TOKEN.")
    parser.add_argument("--repo", default=os.environ.get("GITHUB_REPOSITORY", ""))
    parser.add_argument("--pr-number", type=int, default=None)
    parser.add_argument("--token", default=os.environ.get("GITHUB_TOKEN", ""))
    args = parser.parse_args(list(argv))

    summary = build_summary(args)

    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(summary + "\n", encoding="utf-8")
    print(f"Wrote PR governance summary: {output}")

    if args.print_output:
        print(summary)

    if args.post_comment:
        pr_number = args.pr_number if args.pr_number is not None else get_event_pr_number()
        if not args.repo or not pr_number or not args.token:
            print("ERROR: --post-comment requires repo, PR number, and token.", file=sys.stderr)
            return 2
        try:
            action = upsert_pr_comment(args.repo, pr_number, args.token, summary)
        except urllib.error.HTTPError as error:
            print(f"ERROR: failed to post PR governance summary: HTTP {error.code}", file=sys.stderr)
            print(error.read().decode("utf-8", errors="replace"), file=sys.stderr)
            return 2
        print(f"PR governance summary comment {action}.")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
