#!/usr/bin/env python3
"""Vocabulary enforcement and adjudication checker for ZPE docs.

This tooling performs governance-oriented vocabulary review and adjudication.
It does not define canonical architecture vocabulary authority.
Canonical vocabulary authority remains with ACTIVE source doctrine and
owning contracts.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List

POLICY_PATH = Path("tools/zpe_vocab_policy_overrides.json")
SKIP_DIRS = {".git", "node_modules", "__pycache__", "80-generated-inventory"}

DEFAULT_POLICY = {
    "approved_aliases": {},
    "deprecated_aliases": {},
    "forbidden_terms": {},
}


def load_policy(path: Path) -> Dict[str, object]:
    if not path.exists():
        return DEFAULT_POLICY
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    return data if isinstance(data, dict) else DEFAULT_POLICY


def iter_markdown(repo_root: Path):
    for path in sorted(repo_root.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def term_count(text: str, term: str) -> int:
    return len(re.findall(re.escape(term), text, re.IGNORECASE))


def path_allowed(relative_path: str, rule: Dict[str, object]) -> bool:
    allowed_paths = rule.get("allowed_paths")
    if not isinstance(allowed_paths, list) or not allowed_paths:
        return True
    return relative_path in {str(path) for path in allowed_paths}


def check_alias_group(
    text: str,
    relative_path: str,
    group: Dict[str, object],
    default_type: str,
    default_severity: str,
) -> List[Dict[str, object]]:
    findings: List[Dict[str, object]] = []
    for variant, rule in group.items():
        if not isinstance(rule, dict):
            continue
        count = term_count(text, variant)
        if not count:
            continue
        severity = str(rule.get("severity") or default_severity)
        status = str(rule.get("status") or default_type)
        allowed = path_allowed(relative_path, rule)
        if status == "TRANSITIONAL_ALIAS" and allowed:
            severity = "APPROVED"
        findings.append({
            "type": default_type,
            "variant": variant,
            "preferred": rule.get("preferred"),
            "status": status,
            "severity": severity,
            "count": count,
            "reason": rule.get("reason"),
            "path_allowed": allowed,
        })
    return findings


def check_file(path: Path, repo_root: Path, policy: Dict[str, object]) -> List[Dict[str, object]]:
    text = path.read_text(encoding="utf-8-sig")
    relative_path = str(path.relative_to(repo_root)).replace("\\", "/")
    findings: List[Dict[str, object]] = []

    approved_aliases = policy.get("approved_aliases", {})
    if isinstance(approved_aliases, dict):
        findings.extend(check_alias_group(text, relative_path, approved_aliases, "APPROVED_ALIAS", "APPROVED"))

    deprecated_aliases = policy.get("deprecated_aliases", {})
    if isinstance(deprecated_aliases, dict):
        findings.extend(check_alias_group(text, relative_path, deprecated_aliases, "DEPRECATED_ALIAS", "REVIEW"))

    forbidden_terms = policy.get("forbidden_terms", {})
    if isinstance(forbidden_terms, dict):
        for term, rule in forbidden_terms.items():
            if not isinstance(rule, dict):
                continue
            count = term_count(text, term)
            if count:
                findings.append({
                    "type": "FORBIDDEN_TERM",
                    "term": term,
                    "severity": rule.get("severity", "HIGH"),
                    "count": count,
                    "reason": rule.get("reason"),
                })

    return findings


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run vocabulary adjudication checks across ZPE docs.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--policy", default=str(POLICY_PATH))
    parser.add_argument("--output", default="80-generated-inventory/zpe_vocab_report.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    repo_root = Path(args.repo_root)
    policy = load_policy(Path(args.policy))
    report = []
    severity_counts: Dict[str, int] = {}

    for path in iter_markdown(repo_root):
        findings = check_file(path, repo_root, policy)
        if findings:
            for finding in findings:
                severity = str(finding.get("severity") or "REVIEW")
                severity_counts[severity] = severity_counts.get(severity, 0) + 1
            report.append({
                "path": str(path.relative_to(repo_root)).replace("\\", "/"),
                "findings": findings,
            })

    actionable_count = sum(
        1
        for item in report
        for finding in item["findings"]
        if finding.get("severity") not in {"APPROVED", "IGNORE"}
    )

    payload = {
        "report_id": "ZPE_VOCAB_REPORT",
        "authority_limit": "ADJUDICATION_REVIEW_OUTPUT_NOT_CANONICAL_DOCTRINE",
        "authority_chain": {
            "canonical_source_authority": "ACTIVE source doctrine and owning contracts",
            "vocabulary_reference_authority": "Vocabulary documents normalize terminology and may remain DRAFT during ontology expansion",
            "tooling_adjudication_authority": "Vocabulary tooling may classify or refine governance review interpretation but may not redefine canonical architecture truth"
        },
        "finding_count": sum(len(item["findings"]) for item in report),
        "actionable_finding_count": actionable_count,
        "severity_counts": severity_counts,
        "files": report,
    }

    output = json.dumps(payload, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(output)
    else:
        output_path = Path(args.output)
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(output, encoding="utf-8")
        print(f"Wrote vocab report: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
