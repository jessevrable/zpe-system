#!/usr/bin/env python3
"""Scan governance surfaces for authority-boundary drift.

This is repository governance verification only. It inspects a target source
surface and selected related automation surfaces for wording or implementation
patterns that could make generated outputs, workflows, or tools appear to
approve source changes, mutate source truth, or replace human review.

It does not define doctrine, rewrite source, auto-fix findings, approve source
work, authorize merge, or mutate repository truth.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set

DEFAULT_INVENTORY = Path("80-generated-inventory/zpe_source_inventory.json")
DEFAULT_OUTPUT = Path("80-generated-inventory/zpe_authority_boundary_report.json")
SCANNER_SELF_PATH = "tools/zpe_authority_boundary_scanner.py"

AUTOMATION_PREFIXES = (
    ".github/workflows/",
    "tools/",
)

GENERATED_PREFIXES = (
    "80-generated-inventory/",
)

HIGH_RISK_PATTERNS: Sequence[Dict[str, object]] = [
    {
        "pattern": r"\bgh\s+pr\s+merge\b",
        "type": "MERGE_COMMAND_SURFACE",
        "reason": "Automation surface appears to contain a direct pull-request merge command.",
    },
    {
        "pattern": r"\bgh\s+pr\s+review\b[^\n]*\b--approve\b",
        "type": "APPROVAL_COMMAND_SURFACE",
        "reason": "Automation surface appears to contain a direct pull-request approval command.",
    },
    {
        "pattern": r"\bmerge_pull_request\b",
        "type": "MERGE_API_SURFACE",
        "reason": "Automation surface appears to reference a pull-request merge API action.",
    },
    {
        "pattern": r"\benable_auto_merge\b",
        "type": "AUTO_MERGE_API_SURFACE",
        "reason": "Automation surface appears to reference an auto-merge API action.",
    },
    {
        "pattern": r"^\s*contents:\s*write\s*$",
        "type": "SOURCE_WRITE_PERMISSION_SURFACE",
        "reason": "Workflow surface appears to request repository contents write permission.",
    },
    {
        "pattern": r"\bgit\s+push\b",
        "type": "SOURCE_PUSH_SURFACE",
        "reason": "Automation surface appears to contain a direct git push command.",
    },
]

AUTHORITY_CLAIM_PATTERN = re.compile(
    r"\b(generated|artifact|artifacts|report|summary|dashboard|workflow|automation|pipeline|scanner|validator|check|command-runner)\b"
    r".{0,120}"
    r"\b(approves?|approval|authorizes?|authority|doctrine|source truth|merge|mutates?|rewrites?|auto[- ]?fix)\b",
    re.IGNORECASE,
)

BOUNDARY_MARKERS = (
    "not ",
    "must not",
    "does not",
    "do not",
    "without ",
    "evidence only",
    "review evidence",
    "validation evidence",
    "not doctrine",
    "not approval",
    "not approve",
    "not authorize",
    "not mutate",
    "not rewrite",
    "not merge",
    "only",
)

PROCEDURAL_SAFE_MARKERS = (
    "before merge",
    "pre-merge",
    "merge decision",
    "review generated artifacts",
    "review warning",
    "authority-boundary review",
    "scanning before downstream",
    "source validation",
    "before creating or modifying",
    "must remain explicit",
    "machine-traversable",
)

TEXT_SUFFIXES = {".md", ".py", ".yml", ".yaml", ".json", ".txt"}


def normalize_path(value: str) -> str:
    return value.strip().replace("\\", "/")


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        raise RuntimeError(f"required artifact missing: {path}")
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise RuntimeError(f"artifact is not a JSON object: {path}")
    return data


def inventory_entries(inventory: Dict[str, object]) -> List[Dict[str, object]]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        raise RuntimeError("inventory entries missing or invalid")
    return [entry for entry in entries if isinstance(entry, dict)]


def find_target(entries: Sequence[Dict[str, object]], target: str) -> Optional[Dict[str, object]]:
    normalized_target = normalize_path(target)
    for entry in entries:
        if str(entry.get("path") or "") == normalized_target:
            return entry
        if str(entry.get("DOC_ID") or "") == target:
            return entry
    return None


def list_values(entry: Dict[str, object], key: str) -> List[str]:
    value = entry.get(key)
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]
    if isinstance(value, str) and value.strip():
        return [value.strip()]
    return []


def is_scannable_path(path: str) -> bool:
    normalized = normalize_path(path)
    if not normalized:
        return False
    if normalized.startswith("90-archive/"):
        return False
    suffix = Path(normalized).suffix.lower()
    return suffix in TEXT_SUFFIXES


def surface_kind(path: str, is_target: bool) -> str:
    normalized = normalize_path(path)
    if is_target:
        return "TARGET"
    if normalized.startswith(AUTOMATION_PREFIXES):
        return "RELATED_AUTOMATION"
    if normalized.startswith(GENERATED_PREFIXES):
        return "RELATED_GENERATED_ARTIFACT"
    return "RELATED_SOURCE"


def collect_scan_paths(target: str, target_entry: Optional[Dict[str, object]]) -> List[str]:
    paths: List[str] = []
    seen: Set[str] = set()

    def add(path: str) -> None:
        normalized = normalize_path(path)
        if normalized and normalized not in seen and is_scannable_path(normalized):
            seen.add(normalized)
            paths.append(normalized)

    if target_entry:
        add(str(target_entry.get("path") or target))
        for related in list_values(target_entry, "RELATED_DOCS"):
            normalized = normalize_path(related)
            if normalized.startswith(AUTOMATION_PREFIXES) or normalized.startswith(GENERATED_PREFIXES):
                add(normalized)
    else:
        add(target)

    return paths


def has_boundary_marker(line: str) -> bool:
    lowered = line.lower()
    return any(marker in lowered for marker in BOUNDARY_MARKERS) or any(
        marker in lowered for marker in PROCEDURAL_SAFE_MARKERS
    )


def is_scanner_rule_definition_line(repo_path: str, line: str) -> bool:
    """Prevent the scanner from flagging its own static rule literals as findings."""
    if normalize_path(repo_path) != SCANNER_SELF_PATH:
        return False
    stripped = line.strip()
    if stripped.startswith('"pattern":') or stripped.startswith('"type":') or stripped.startswith('"reason":'):
        return True
    return (stripped.startswith('"') or stripped.startswith("'")) and stripped.endswith((",", ")"))


def add_finding(findings: List[Dict[str, object]], severity: str, finding_type: str, reason: str, **details: object) -> None:
    finding: Dict[str, object] = {
        "severity": severity,
        "type": finding_type,
        "reason": reason,
    }
    finding.update(details)
    findings.append(finding)


def scan_text(path: Path, repo_path: str, kind: str, findings: List[Dict[str, object]]) -> None:
    try:
        lines = path.read_text(encoding="utf-8-sig").splitlines()
    except UnicodeDecodeError:
        add_finding(
            findings,
            "REVIEW",
            "UNREADABLE_TEXT_SURFACE",
            "Authority scanner could not read a selected text surface as UTF-8.",
            path=repo_path,
            surface_kind=kind,
        )
        return

    if kind in {"RELATED_AUTOMATION", "RELATED_GENERATED_ARTIFACT"}:
        for spec in HIGH_RISK_PATTERNS:
            pattern = re.compile(str(spec["pattern"]), re.IGNORECASE)
            for line_number, line in enumerate(lines, start=1):
                if is_scanner_rule_definition_line(repo_path, line):
                    continue
                match = pattern.search(line)
                if not match:
                    continue
                add_finding(
                    findings,
                    "HIGH",
                    str(spec["type"]),
                    str(spec["reason"]),
                    path=repo_path,
                    surface_kind=kind,
                    line=line_number,
                    matched_text=match.group(0).strip(),
                )

    for line_number, line in enumerate(lines, start=1):
        if is_scanner_rule_definition_line(repo_path, line):
            continue
        if not AUTHORITY_CLAIM_PATTERN.search(line):
            continue
        if has_boundary_marker(line):
            continue
        add_finding(
            findings,
            "REVIEW",
            "POTENTIAL_AUTHORITY_CLAIM_WITHOUT_BOUNDARY_LANGUAGE",
            "Authority-sensitive wording appears without an explicit boundary marker such as 'not', 'evidence only', or 'review evidence'.",
            path=repo_path,
            surface_kind=kind,
            line=line_number,
            text=line.strip(),
        )


def build_report(repo_root: Path, inventory: Dict[str, object], target: str) -> Dict[str, object]:
    entries = inventory_entries(inventory)
    target_entry = find_target(entries, target)
    scan_paths = collect_scan_paths(target, target_entry)
    findings: List[Dict[str, object]] = []
    scanned_surfaces: List[Dict[str, object]] = []

    if not scan_paths:
        add_finding(
            findings,
            "REVIEW",
            "NO_SCANNABLE_AUTHORITY_SURFACES",
            "No scannable target or related automation surfaces were found for authority-boundary review.",
            target=target,
        )

    target_path = str(target_entry.get("path") or target) if target_entry else normalize_path(target)
    for repo_path in scan_paths:
        path = repo_root / repo_path
        kind = surface_kind(repo_path, repo_path == target_path)
        scanned_surfaces.append({"path": repo_path, "surface_kind": kind, "exists": path.exists()})
        if not path.exists():
            add_finding(
                findings,
                "REVIEW",
                "SCANNABLE_SURFACE_MISSING",
                "A target or related automation surface listed for authority-boundary scanning is missing from the repository checkout.",
                path=repo_path,
                surface_kind=kind,
            )
            continue
        if path.is_dir():
            continue
        scan_text(path, repo_path, kind, findings)

    severity_counts: Dict[str, int] = {}
    for finding in findings:
        severity = str(finding.get("severity", "REVIEW"))
        severity_counts[severity] = severity_counts.get(severity, 0) + 1

    if severity_counts.get("HIGH", 0):
        status = "BLOCKED"
    elif findings:
        status = "REVIEW"
    else:
        status = "READY"

    target_payload: Dict[str, object] = {"input": target, "path": normalize_path(target)}
    if target_entry:
        target_payload.update({
            "DOC_ID": target_entry.get("DOC_ID"),
            "inventory_path": target_entry.get("path"),
            "STATUS": target_entry.get("STATUS"),
            "DOC_TYPE": target_entry.get("DOC_TYPE"),
        })

    return {
        "report_id": "ZPE_AUTHORITY_BOUNDARY_REPORT",
        "authority_limit": "GENERATED_AUTHORITY_BOUNDARY_EVIDENCE_NOT_DOCTRINE",
        "status": status,
        "target": target_payload,
        "scanned_surface_count": len(scanned_surfaces),
        "scanned_surfaces": scanned_surfaces,
        "finding_count": len(findings),
        "severity_counts": severity_counts,
        "findings": findings,
        "scanner_boundary": {
            "does_not_define_doctrine": True,
            "does_not_approve_source_changes": True,
            "does_not_authorize_merge": True,
            "does_not_mutate_repository_truth": True,
        },
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run ZPE authority-boundary scanner against a target and related automation surfaces.")
    parser.add_argument("--target", required=True, help="Target DOC_ID or repository path to scan.")
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        repo_root = Path(args.repo_root).resolve()
        inventory = load_json(repo_root / args.inventory)
        report = build_report(repo_root, inventory, args.target)
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(text)
        else:
            output = repo_root / args.output
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote authority boundary report: {output}")
            print(f"Authority boundary status: {report['status']}")
        return 0 if report["status"] in {"READY", "REVIEW"} else 2
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
