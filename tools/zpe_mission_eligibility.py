#!/usr/bin/env python3
"""Compare pinned governance evidence for a scoped mission.

This is a technical comparison, not owner authentication, source approval, or
merge authority. Raw governance results and exit codes are never rewritten.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Any, Iterable


REPORTS = {
    "pipeline": "latest_governance_pipeline_result.json",
    "overlap": "zpe_overlap_report.json",
    "vocabulary": "zpe_vocab_report.json",
    "authority": "zpe_authority_boundary_report.json",
    "routes": "zpe_route_verification_report.json",
    "preflight": "zpe_source_expansion_preflight_report.json",
    "stale_routes": "zpe_stale_route_report.json",
    "complexity": "zpe_source_complexity_report.json",
}
FORMAL_ROOTS = ("00-source-control/", "01-registries/", "02-vocabulary/", "03-system-graph/", "10-domains/", "20-build-readiness/")
REQUIRED_SOURCE_METADATA = ("DOC_ID", "DOC_TITLE", "DOC_TYPE", "STATUS", "VERSION", "CREATED_DATE", "LAST_UPDATED",
                            "LAST_APPROVED", "OWNER", "PRIMARY_SCOPE", "OWNS", "DOES_NOT_OWN", "DEPENDS_ON",
                            "RELATED_DOCS", "SUPERSEDES", "SUPERSEDED_BY", "ACTIVE_AMENDMENTS", "TAGS")
BAD_SEVERITIES = {"BLOCKED", "BLOCKER", "CRITICAL", "ERROR", "FAIL", "HIGH"}
SECTION_TYPES = {"PURPOSE", "DOCTRINE", "INVARIANT", "CONTRACT", "WORKFLOW", "ENTITY", "RELATIONSHIP",
                 "DEPENDENCY", "OWNERSHIP", "VOCABULARY", "AMENDMENT", "VALIDATION", "CHECKLIST",
                 "ANTI_PATTERN", "REFERENCE", "EXAMPLE", "MIGRATION"}
RULE_TYPES = {"INVARIANT", "CONTRACT", "REQUIREMENT", "DEFAULT", "RECOMMENDATION", "OPTION",
              "ANTI_PATTERN", "DEPRECATED"}
RULE_FIELDS = ("RULE_TYPE", "RULE_ID", "APPLIES_TO", "STATEMENT", "RATIONALE", "ENFORCEMENT")


def command(args: list[str], cwd: Path, *, check: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(args, cwd=cwd, text=True, capture_output=True, check=check)


def git(repo: Path, *args: str) -> str:
    return command(["git", *args], repo).stdout.strip()


def read_report(root: Path, name: str) -> dict[str, Any]:
    path = root / "80-generated-inventory" / REPORTS[name]
    try:
        value = json.loads(path.read_text(encoding="utf-8-sig"))
    except (OSError, ValueError):
        return {}
    return value if isinstance(value, dict) else {}


def canonical(value: Any) -> str:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def map_delta(base: dict[str, Any], head: dict[str, Any]) -> dict[str, Any]:
    base_keys, head_keys = set(base), set(head)
    return {
        "added": {key: head[key] for key in sorted(head_keys - base_keys)},
        "removed": {key: base[key] for key in sorted(base_keys - head_keys)},
        "changed": {key: {"base": base[key], "head": head[key]} for key in sorted(base_keys & head_keys) if canonical(base[key]) != canonical(head[key])},
    }


def finding_map(report: dict[str, Any], field: str) -> dict[str, Any]:
    rows = report.get(field, [])
    if not isinstance(rows, list):
        return {}
    # Line shifts in an edited source are not new authority findings. Raw
    # reports retain exact line numbers; the comparison uses semantic rows.
    normalized = ({key: value for key, value in row.items() if key != "line"}
                  for row in rows if isinstance(row, dict))
    return {canonical(row): row for row in normalized}


def vocab_map(report: dict[str, Any]) -> dict[str, dict[str, Any]]:
    result: dict[str, dict[str, Any]] = {}
    for file in report.get("files", []):
        if not isinstance(file, dict):
            continue
        path = str(file.get("path", ""))
        for finding in file.get("findings", []):
            if not isinstance(finding, dict) or finding.get("severity") in {"APPROVED", "IGNORE"}:
                continue
            identity = (path, finding.get("type"), finding.get("variant"), finding.get("status"), finding.get("severity"), finding.get("preferred"))
            result[canonical(identity)] = {"path": path, **finding}
    return result


def new_vocab(base: dict[str, Any], head: dict[str, Any]) -> list[dict[str, Any]]:
    old, new = vocab_map(base), vocab_map(head)
    return [row for key, row in sorted(new.items()) if int(row.get("count", 0)) > int(old.get(key, {}).get("count", 0))]


def new_severe_findings(base: dict[str, Any], head: dict[str, Any], field: str = "findings") -> list[dict[str, Any]]:
    old = finding_map(base, field)
    new = finding_map(head, field)
    return [row for key, row in sorted(new.items()) if key not in old and str(row.get("severity", "")).upper() in BAD_SEVERITIES]


def assess_review_record(record: dict[str, Any], head_sha: str, *, overlap_review_needed: bool = False) -> tuple[str, list[str]]:
    """Check a review assertion's shape/head; this cannot authenticate its author."""
    if not record:
        return "MISSING", ["Independent grounded review record is missing."]
    blockers: list[str] = []
    missing: list[str] = []
    if not head_sha or record.get("head_sha") != head_sha:
        blockers.append("Independent review record is stale or has a different head SHA.")
    if record.get("unsupported_claims"):
        blockers.append("Independent review found unsupported material claims.")
    if record.get("authority_drift_found") is True:
        blockers.append("Independent review found actual authority/source drift.")
    if record.get("language_format_issues"):
        blockers.append("Independent review found unresolved language or format issues.")
    for field in ("reviewer_task", "owner_task_reference"):
        if not str(record.get(field) or "").strip():
            missing.append(f"Independent review record lacks {field}.")
    if record.get("independent") is not True:
        missing.append("Independent reviewer relationship was not asserted.")
    if record.get("material_claims_grounded") is not True:
        missing.append("Grounding of material claims was not asserted.")
    if not isinstance(record.get("source_citations"), list) or not record["source_citations"]:
        missing.append("Independent review has no current owning-source citations.")
    if overlap_review_needed and record.get("overlap_authority_assessment") != "NO_ACTUAL_DRIFT":
        missing.append("Changed overlaps lack an explicit no-drift assessment.")
    if blockers:
        return "BLOCKED", blockers + missing
    if missing:
        return "INCOMPLETE", missing
    return "ASSERTED_COMPLETE_UNAUTHENTICATED", []


def validate_changed_sources(head_root: Path, changed_files: list[str]) -> dict[str, list[str]]:
    # Existing source validator is intentionally minimal. Preserve its exact
    # diagnostics, then check section and rule shape from ZPE-SPEC-1.
    from zpe_validate_source import validate_file

    errors: dict[str, list[str]] = {}
    for relative in changed_files:
        if not relative.endswith(".md") or relative != "README.md" and not relative.startswith(FORMAL_ROOTS):
            continue
        path = head_root / relative
        if not path.is_file():
            continue  # Deletion requires separate status/routing review below.
        findings = validate_file(path)
        text = path.read_text(encoding="utf-8-sig")
        header = text.split("\n---\n", 1)[0]
        if not header.lstrip().startswith("DOC_ID:"):
            findings.append("source metadata must precede section objects")
        for field in REQUIRED_SOURCE_METADATA:
            count = len(re.findall(rf"^{field}:\s*", header, re.MULTILINE))
            if count != 1:
                findings.append(f"required source metadata {field} appears {count} times")
        sections = text.split("\n---\n")[1:]
        if not sections:
            findings.append("missing SECTION_ID")
        for section_number, block in enumerate(sections, start=1):
            if not block.strip():
                continue  # A final source separator is not another section.
            def values(field: str, source: str = block) -> list[str]:
                return re.findall(rf"(?m)^{field}:[ \t]*([^\r\n]*)$", source)

            section_ids = values("SECTION_ID")
            section_types = values("SECTION_TYPE")
            scopes = values("SECTION_SCOPE")
            if len(section_ids) != 1 or not section_ids[0].strip():
                findings.append(f"section {section_number} needs one nonempty SECTION_ID")
            section_type = section_types[0].strip() if len(section_types) == 1 else ""
            # Current ACTIVE registry indexes already use REGISTRY sections;
            # do not turn that inherited SPEC-1 inconsistency into a new gate.
            inherited_registry_type = section_type == "REGISTRY" and relative.startswith("01-registries/")
            if not section_type or section_type not in SECTION_TYPES and not inherited_registry_type:
                findings.append(f"section {section_number} has missing or invalid SECTION_TYPE")
            if len(scopes) != 1 or not re.search(r"(?m)^SECTION_SCOPE:[ \t]*(?:\r?\n)[ \t]*-[ \t]*\S", block):
                findings.append(f"section {section_number} needs a nonempty SECTION_SCOPE list")
            rule_starts = list(re.finditer(r"(?m)^RULE_TYPE:[ \t]*([^\r\n]*)$", block))
            for rule_number, start in enumerate(rule_starts, start=1):
                end = rule_starts[rule_number].start() if rule_number < len(rule_starts) else len(block)
                rule = block[start.start():end]
                if start.group(1).strip() not in RULE_TYPES:
                    findings.append(f"section {section_number} rule {rule_number} has invalid RULE_TYPE")
                for field in RULE_FIELDS[1:]:
                    entries = values(field, rule)
                    if len(entries) != 1:
                        findings.append(f"section {section_number} rule {rule_number} needs one {field}")
                    elif field == "APPLIES_TO":
                        if not re.search(r"(?m)^APPLIES_TO:[ \t]*(?:\r?\n)[ \t]*-[ \t]*\S", rule):
                            findings.append(f"section {section_number} rule {rule_number} needs a nonempty APPLIES_TO list")
                    elif not entries[0].strip():
                        findings.append(f"section {section_number} rule {rule_number} has empty {field}")
        if findings:
            errors[relative] = sorted(set(findings))
    return errors


def scan_changed_source_targets(base_root: Path, head_root: Path,
                                changed_files: list[str]) -> tuple[dict[str, Any], list[str], list[str]]:
    """Run target-scoped authority and routing checks for every changed formal source.

    The shared README pipeline target keeps baseline findings comparable, but its
    target-scoped stages cannot establish coverage of other changed documents.
    """
    from zpe_authority_boundary_scanner import build_report as authority_report
    from zpe_route_impact import find_target, impact_report
    from zpe_route_verification import inventory_indexes, verify_route
    from zpe_source_expansion_preflight import build_report as preflight_report

    inventory: dict[str, dict[str, Any]] = {}
    for side, root in (("base", base_root), ("head", head_root)):
        path = root / "80-generated-inventory/zpe_source_inventory.json"
        try:
            value = json.loads(path.read_text(encoding="utf-8-sig"))
        except (OSError, ValueError):
            value = {}
        inventory[side] = value if isinstance(value, dict) else {}

    results: dict[str, Any] = {}
    blockers: list[str] = []
    review: list[str] = []
    for relative in changed_files:
        if not relative.endswith(".md") or not relative.startswith(FORMAL_ROOTS):
            continue
        if not (head_root / relative).is_file():
            continue  # Deletion has a separate source-status and route review.
        reports: dict[str, dict[str, Any]] = {}
        for side, root in (("base", base_root), ("head", head_root)):
            if not (root / relative).is_file():
                continue
            source_inventory = inventory[side]
            entries = source_inventory.get("entries", [])
            if not isinstance(entries, list):
                blockers.append(f"{side} source inventory is missing for {relative}.")
                continue
            try:
                target = find_target(entries, relative)
                route = verify_route(impact_report(entries, target), inventory_indexes(source_inventory))
                reports[side] = {
                    "authority": authority_report(root, source_inventory, relative),
                    "preflight": preflight_report(source_inventory, relative, "PR_GOVERNANCE_VALIDATION", "Pinned delegated mission comparison"),
                    "routes": route,
                }
            except (KeyError, RuntimeError, ValueError) as error:
                blockers.append(f"{side} target-scoped route could not be checked for {relative}: {error}")
        head_reports = reports.get("head", {})
        base_reports = reports.get("base", {})
        result: dict[str, Any] = {}
        for name in ("authority", "preflight", "routes"):
            head_report = head_reports.get(name, {})
            base_report = base_reports.get(name, {})
            delta = map_delta(finding_map(base_report, "findings"), finding_map(head_report, "findings"))
            severe = new_severe_findings(base_report, head_report)
            result[name] = {
                "base_status": base_report.get("status", "NOT_PRESENT"),
                "head_status": head_report.get("status", "MISSING"),
                "finding_delta": delta,
                "new_severe": severe,
            }
            if not head_report or severe or (head_report.get("status") == "BLOCKED" and base_report.get("status") != "BLOCKED"):
                blockers.append(f"Changed source {relative} has missing or new blocking target-scoped {name} evidence.")
            elif delta["added"] or delta["changed"]:
                review.append(f"Changed source {relative} has new target-scoped {name} review findings.")
        results[relative] = result
    return results, blockers, review


def compare_reports(base_root: Path, head_root: Path, *, base_sha: str, head_sha: str,
                    tooling_sha: str, history_tree_sha: str, changed_files: list[str],
                    raw_exit_codes: dict[str, int] | None = None,
                    review_record: dict[str, Any] | None = None) -> dict[str, Any]:
    base = {name: read_report(base_root, name) for name in REPORTS}
    head = {name: read_report(head_root, name) for name in REPORTS}
    reasons: list[str] = []
    review_required: list[str] = []
    if any(not value for value in (*base.values(), *head.values())):
        reasons.append("A required base or head governance report is missing or invalid.")

    base_pipeline, head_pipeline = base["pipeline"], head["pipeline"]
    for side, report in (("base", base_pipeline), ("head", head_pipeline)):
        if report.get("stage_failures") or report.get("blocking_surfaces"):
            reasons.append(f"{side} has governance stage failures or blocking surfaces.")
        if report.get("aggregate_governance_status") == "BLOCKED" and report.get("exit_reason") != "warning_gating_blocked":
            reasons.append(f"{side} raw governance failure is not warning-only.")
    if int(head_pipeline.get("mutation_plan_blocking_surface_count") or 0) > int(base_pipeline.get("mutation_plan_blocking_surface_count") or 0):
        reasons.append("New mutation-plan blocking condition.")
    if raw_exit_codes:
        for side, code in raw_exit_codes.items():
            if code not in {0, 2}:
                reasons.append(f"{side} governance process exited unexpectedly: {code}.")
            if code != {"base": base_pipeline, "head": head_pipeline}[side].get("exit_code"):
                reasons.append(f"{side} process exit disagrees with its raw report.")

    overlap_delta = map_delta(base["overlap"].get("actionable_collisions", {}), head["overlap"].get("actionable_collisions", {}))
    if overlap_delta["added"] or overlap_delta["changed"]:
        review_required.append("New or changed overlap ownership requires independent assessment for actual authority/source drift.")
    vocabulary_added = new_vocab(base["vocabulary"], head["vocabulary"])
    if vocabulary_added:
        reasons.append("New or increased actionable vocabulary findings.")

    safeguards: dict[str, Any] = {}
    for name in ("authority", "routes", "preflight", "stale_routes"):
        field = "review_findings" if name == "stale_routes" else "findings"
        delta = map_delta(finding_map(base[name], field), finding_map(head[name], field))
        severe = new_severe_findings(base[name], head[name], field)
        safeguards[name] = {"delta": delta, "new_severe": severe, "base_status": base[name].get("status"), "head_status": head[name].get("status")}
        if severe or head[name].get("status") == "BLOCKED" and base[name].get("status") != "BLOCKED":
            reasons.append(f"New blocking {name} finding or status.")
        elif delta["added"] or delta["changed"]:
            review_required.append(f"Changed {name} findings require grounded review.")

    structure = validate_changed_sources(head_root, changed_files)
    if structure:
        reasons.append("Changed formal source has structural errors.")
    targeted, target_blockers, target_review = scan_changed_source_targets(base_root, head_root, changed_files)
    reasons.extend(target_blockers)
    review_required.extend(target_review)
    deleted_sources = [path for path in changed_files if (path == "README.md" or path.startswith(FORMAL_ROOTS))
                       and path.endswith(".md") and not (head_root / path).exists()]
    if deleted_sources:
        review_required.append("Deleted formal source requires explicit source-status and route assessment.")
    complexity_delta = map_delta(
        {canonical(row.get("path", row)): row for row in base["complexity"].get("actionable_review_surfaces", []) if isinstance(row, dict)},
        {canonical(row.get("path", row)): row for row in head["complexity"].get("actionable_review_surfaces", []) if isinstance(row, dict)},
    )
    if any(complexity_delta.values()):
        review_required.append("Complexity changed; diagnostic review only, unless a separate safeguard identifies a defect.")

    record = review_record or {}
    review_status, review_notes = assess_review_record(record, head_sha, overlap_review_needed=bool(overlap_delta["added"] or overlap_delta["changed"]))
    if deleted_sources and record.get("deleted_source_assessment") != "SOURCE_STATUS_AND_ROUTES_VALID":
        review_notes.append("Deleted formal source lacks explicit source-status and route assessment.")
        if review_status != "BLOCKED":
            review_status = "INCOMPLETE"
    completion_status = "BLOCKED" if reasons or review_status == "BLOCKED" else (
        "REVIEW_REQUIRED" if review_status != "ASSERTED_COMPLETE_UNAUTHENTICATED" else "READY_FOR_HUMAN_DECISION"
    )

    return {
        "report_id": "ZPE_MISSION_TECHNICAL_ELIGIBILITY",
        "authority_limit": "TECHNICAL_EVIDENCE_ONLY_NOT_OWNER_AUTHENTICATION_OR_APPROVAL_OR_MERGE_AUTHORITY",
        "base_sha": base_sha, "head_sha": head_sha, "tooling_sha": tooling_sha,
        "history_tree_sha": history_tree_sha, "changed_files": changed_files,
        "raw_governance": {side: {"aggregate_status": report.get("aggregate_governance_status"), "exit_reason": report.get("exit_reason"), "exit_code": report.get("exit_code"), "stage_failures": report.get("stage_failures"), "blocking_surfaces": report.get("blocking_surfaces"), "mutation_plan_blocking_surface_count": report.get("mutation_plan_blocking_surface_count"), "warning_gated_surfaces": report.get("warning_gated_surfaces")} for side, report in (("base", base_pipeline), ("head", head_pipeline))},
        "comparisons": {"overlap": overlap_delta, "new_actionable_vocabulary": vocabulary_added, "safeguards": safeguards, "targeted_changed_sources": targeted, "complexity": {"diagnostic_only": True, "delta": complexity_delta}, "changed_source_structure_errors": structure},
        "review_required": review_required,
        "independent_review": {"status": review_status, "notes": review_notes, "authenticated_by_ci": False,
                               "head_sha": record.get("head_sha", "")},
        "technical_status": "INELIGIBLE" if reasons else "TECHNICALLY_ELIGIBLE",
        "completion_status": completion_status,
        "reasons": reasons,
    }


def run_comparison(args: argparse.Namespace) -> dict[str, Any]:
    repo = args.repo_root.resolve()
    base_sha = git(repo, "rev-parse", "--verify", args.base_ref + "^{commit}")
    head_sha = git(repo, "rev-parse", "--verify", args.head_ref + "^{commit}")
    if args.expected_head and args.expected_head != head_sha:
        raise ValueError("PR head SHA differs from the authenticated expected head")
    base_history = git(repo, "rev-parse", f"{base_sha}:80-generated-inventory/history")
    head_history = git(repo, "rev-parse", f"{head_sha}:80-generated-inventory/history")
    if base_history != head_history:
        raise ValueError("base and head do not have identical tracked governance history")
    changed_files = git(repo, "diff", "--name-only", base_sha, head_sha).splitlines()
    output = args.output.resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="zpe-mission-eligibility-", dir=repo.parent) as directory:
        temp = Path(directory)
        base_root, head_root = temp / "base", temp / "head"
        try:
            command(["git", "worktree", "add", "--detach", str(base_root), base_sha], repo)
            command(["git", "worktree", "add", "--detach", str(head_root), head_sha], repo)
            exits: dict[str, int] = {}
            for side, root in (("base", base_root), ("head", head_root)):
                run = command([sys.executable, str(base_root / "tools/zpe_governance_pipeline.py"),
                               "--repo-root", str(root), "--tooling-root", str(base_root),
                               "--target", "README.md", "--change-summary", "Pinned delegated mission comparison",
                               "--change-type", "PR_GOVERNANCE_VALIDATION", "--history", "--fail-on-warning"], root, check=False)
                exits[side] = run.returncode
                evidence = output.parent / "mission-eligibility" / side
                evidence.mkdir(parents=True, exist_ok=True)
                (evidence / "pipeline.stdout.txt").write_text(run.stdout, encoding="utf-8")
                (evidence / "pipeline.stderr.txt").write_text(run.stderr, encoding="utf-8")
                for filename in REPORTS.values():
                    source = root / "80-generated-inventory" / filename
                    if source.is_file():
                        shutil.copy2(source, evidence / filename)
            review_record = {}
            if args.review_record:
                try:
                    review_record = json.loads(args.review_record.read_text(encoding="utf-8-sig"))
                except (OSError, ValueError):
                    review_record = {}
            result = compare_reports(base_root, head_root, base_sha=base_sha, head_sha=head_sha,
                                     tooling_sha=base_sha, history_tree_sha=base_history,
                                     changed_files=changed_files, raw_exit_codes=exits,
                                     review_record=review_record)
        finally:
            for root in (head_root, base_root):
                if root.exists():
                    command(["git", "worktree", "remove", "--force", str(root)], repo, check=False)
    return result


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo-root", type=Path, default=Path("."))
    parser.add_argument("--base-ref", required=True)
    parser.add_argument("--head-ref", required=True)
    parser.add_argument("--expected-head", default="")
    parser.add_argument("--review-record", type=Path, help="Optional out-of-branch reviewer record; its author is not authenticated by this tool.")
    parser.add_argument("--output", type=Path, default=Path("80-generated-inventory/latest_mission_eligibility.json"))
    args = parser.parse_args(list(argv))
    try:
        result = run_comparison(args)
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        result = {"report_id": "ZPE_MISSION_TECHNICAL_ELIGIBILITY", "authority_limit": "TECHNICAL_EVIDENCE_ONLY_NOT_APPROVAL", "technical_status": "INELIGIBLE", "reasons": [str(error)]}
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(f"Technical status: {result['technical_status']}; receipt: {args.output}")
    return 0 if result["technical_status"] == "TECHNICALLY_ELIGIBLE" else 1


if __name__ == "__main__":
    raise SystemExit(main())
