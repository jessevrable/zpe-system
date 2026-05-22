#!/usr/bin/env python3
"""Scan ZPE source docs for stale old-path routing references.

This tool classifies old retrieval paths as either valid historical trace
or suspicious current-routing residue. It is a governance review aid, not
doctrine.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Optional

DEFAULT_OUTPUT = Path("80-generated-inventory/zpe_stale_route_report.json")

SKIP_DIRS = {
    ".git",
    ".github",
    "__pycache__",
    "80-generated-inventory",
    "90-archive",
    "node_modules",
}

OLD_PATH_RE = re.compile(
    r"(?<![A-Za-z0-9_/-])(" 
    r"ai-source/[A-Za-z0-9_./-]+\.md"
    r"|app/ZPE-[A-Za-z0-9_-]+\.md"
    r")"
)

HISTORICAL_BLOCKS = {
    "SUPERSEDES",
    "HISTORICAL_OLD_PATHS",
    "HISTORICAL_TRACE",
    "MIGRATION_TRACE",
    "SOURCE_MIGRATION_TRACE",
    "MIGRATED_FROM_PATH",
}

HISTORICAL_INLINE_KEYS = {
    "HISTORICAL_OLD_PATH",
    "OLD_PATH",
    "HISTORICAL_TRACE_LOCATION",
    "HISTORICAL_OLD_DOC_ID",
}

SUSPICIOUS_BLOCKS = {
    "RELATED_DOCS",
    "CURRENT_PATHS",
    "READ_FIRST",
    "READ_NEXT",
    "REQUIRED_SOURCE_READS",
}

SUSPICIOUS_INLINE_KEYS = {
    "CURRENT_PATH",
    "TARGET_PATH",
    "DOMAIN_INDEX_TARGET",
}

HISTORICAL_PHRASES = (
    "historical trace",
    "historical migration trace",
    "historical old path",
    "old `app/` path",
    "old app path",
    "old-path",
    "old system-graph path",
    "old source-family path",
)


def iter_markdown(repo_root: Path) -> Iterable[Path]:
    for path in sorted(repo_root.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def block_key(line: str) -> Optional[str]:
    match = re.match(r"^([A-Z0-9_]+):\s*$", line.strip())
    return match.group(1) if match else None


def inline_key(line: str) -> Optional[str]:
    match = re.match(r"^([A-Z0-9_]+):\s+(.+)$", line.strip())
    return match.group(1) if match else None


def classify(line: str, current_block: Optional[str], current_inline: Optional[str]) -> Dict[str, str]:
    lowered = line.lower()

    if current_inline in HISTORICAL_INLINE_KEYS:
        return {
            "classification": "HISTORICAL_TRACE",
            "severity": "APPROVED",
            "reason": f"Old path appears under historical inline key {current_inline}.",
        }

    if current_block in HISTORICAL_BLOCKS:
        return {
            "classification": "HISTORICAL_TRACE",
            "severity": "APPROVED",
            "reason": f"Old path appears under historical block {current_block}.",
        }

    if any(phrase in lowered for phrase in HISTORICAL_PHRASES):
        return {
            "classification": "HISTORICAL_TRACE",
            "severity": "APPROVED",
            "reason": "Line text marks old path as historical trace.",
        }

    if current_inline in SUSPICIOUS_INLINE_KEYS:
        return {
            "classification": "SUSPICIOUS_ACTIVE_ROUTING",
            "severity": "REVIEW",
            "reason": f"Old path appears under active-routing inline key {current_inline}.",
        }

    if current_block in SUSPICIOUS_BLOCKS:
        return {
            "classification": "SUSPICIOUS_ACTIVE_ROUTING",
            "severity": "REVIEW",
            "reason": f"Old path appears under active-routing block {current_block}.",
        }

    if "ai-source/" in line or "system-graph/" in line:
        return {
            "classification": "SUSPICIOUS_OLD_SOURCE_CONTROL_PATH",
            "severity": "REVIEW",
            "reason": "Old source-family path appears outside an approved historical context.",
        }

    return {
        "classification": "UNCLASSIFIED_OLD_PATH_REFERENCE",
        "severity": "REVIEW",
        "reason": "Old app path appears outside a recognized historical trace context.",
    }


def scan_file(path: Path, repo_root: Path) -> List[Dict[str, object]]:
    findings: List[Dict[str, object]] = []
    current_block: Optional[str] = None

    lines = path.read_text(encoding="utf-8-sig").splitlines()
    relative = str(path.relative_to(repo_root)).replace("\\", "/")

    for index, line in enumerate(lines, start=1):
        new_block = block_key(line)
        if new_block:
            current_block = new_block
            continue

        stripped = line.strip()
        if current_block and stripped and not stripped.startswith("- ") and not OLD_PATH_RE.search(line):
            # Leaving a metadata list block.
            current_block = None

        current_inline = inline_key(line)
        matches = OLD_PATH_RE.findall(line)
        for old_path in matches:
            decision = classify(line, current_block, current_inline)
            findings.append({
                "path": relative,
                "line": index,
                "old_path": old_path,
                "block": current_block,
                "inline_key": current_inline,
                "line_text": line.strip(),
                **decision,
            })

    return findings


def build_report(repo_root: Path) -> Dict[str, object]:
    findings: List[Dict[str, object]] = []
    scanned = 0

    for path in iter_markdown(repo_root):
        scanned += 1
        findings.extend(scan_file(path, repo_root))

    severity_counts: Dict[str, int] = {}
    classification_counts: Dict[str, int] = {}

    for finding in findings:
        severity = str(finding.get("severity", "REVIEW"))
        classification = str(finding.get("classification", "UNKNOWN"))
        severity_counts[severity] = severity_counts.get(severity, 0) + 1
        classification_counts[classification] = classification_counts.get(classification, 0) + 1

    review_findings = [
        finding for finding in findings
        if finding.get("severity") not in {"APPROVED", "IGNORE"}
    ]

    return {
        "report_id": "ZPE_STALE_ROUTE_REPORT",
        "authority_limit": "GOVERNANCE_REVIEW_AID_NOT_DOCTRINE",
        "scanned_file_count": scanned,
        "old_path_reference_count": len(findings),
        "review_finding_count": len(review_findings),
        "severity_counts": severity_counts,
        "classification_counts": classification_counts,
        "review_findings": review_findings,
        "findings": findings,
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Scan ZPE docs for stale route references.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    repo_root = Path(args.repo_root)
    report = build_report(repo_root)
    text = json.dumps(report, indent=2, sort_keys=True) + "\n"

    if args.print_output:
        print(text)
    else:
        output = Path(args.output)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(text, encoding="utf-8")
        print(f"Wrote stale route report: {output}")
        print(f"Old-path references: {report['old_path_reference_count']}")
        print(f"Review findings: {report['review_finding_count']}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())