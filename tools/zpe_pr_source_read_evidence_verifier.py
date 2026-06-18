#!/usr/bin/env python3
"""Verify PR-body source-read evidence against repository source files.

Purpose:
  This Phase 2 verifier checks whether a local PR body contains exact,
  machine-checkable source-read evidence. It validates repository-relative
  POSIX paths, DOC_ID, DOC_TITLE, STATUS, verification methods, source-looking
  prose paths, DOC_ID shorthand references, and source-to-section references.

Supported source-read table format:
  | Path | DOC_ID | DOC_TITLE | STATUS | Verification method |

Example commands:
  python tools/zpe_pr_source_read_evidence_verifier.py --pr-body pr_body.md
  python tools/zpe_pr_source_read_evidence_verifier.py --pr-body pr_body.md --json
  python tools/zpe_pr_source_read_evidence_verifier.py --pr-body pr_body.md --strict
  python tools/zpe_pr_source_read_evidence_verifier.py --fixture-dir tools/fixtures/source_read_evidence

Exit codes:
  0 = PASS
  1 = FAIL
  2 = REVIEW

Known limitations:
  The verifier does not prove that the author actually read a source file. It
  checks whether source-read evidence is path/header consistent and
  machine-checkable. It does not fetch GitHub PR bodies, modify PR bodies,
  auto-fix evidence, approve or reject merges, replace human review, or wire
  itself into governance/PR workflows. Product-build prompts remain paused
  until later Phase 3 review-flow wiring exists under B051 control.

Parser limitations:
  The parser intentionally supports a narrow markdown table contract and
  best-effort source-looking path and DOC_ID scans. Known-bad/unverified
  detection is based on headings or nearby phrases such as "Known bad",
  "Unverified", "Incident example", "Bad B050 path example", "Non-source
  evidence", and "Evidence drift example". Ambiguous cases return REVIEW or
  FAIL rather than PASS.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, Iterable, List, Mapping, Optional, Sequence, Set, Tuple

SCHEMA_VERSION = "1.0"
TABLE_COLUMNS = ("path", "doc id", "doc title", "status", "verification method")
SOURCE_PREFIXES = (
    "00-source-control/",
    "01-registries/",
    "02-vocabulary/",
    "03-system-graph/",
    "10-domains/",
    "20-build-readiness/",
    "30-build-readiness/",
)
APPROVED_METHODS = {
    "direct file read",
    "direct file read from current branch",
    "git ls-files path check plus metadata header read",
    "source-read evidence verifier result after phase 2 exists",
    "github source file read from target ref",
}
KNOWN_BAD_PHRASES = (
    "known bad",
    "known bad path",
    "unverified",
    "incident example",
    "bad b050 path example",
    "non-source evidence",
    "evidence drift example",
    "context-only",
    "context only",
)
DOC_ID_RE = re.compile(r"\bZPE-[A-Z0-9]+(?:-[A-Z0-9]+)*-\d{1,3}\b")
SOURCE_PATH_RE = re.compile(
    r"(?<![\w/.-])("
    r"README\.md|"
    r"(?:00-source-control|01-registries|02-vocabulary|03-system-graph|10-domains|20-build-readiness|30-build-readiness)"
    r"/[A-Za-z0-9_./-]*(?:\.md|\.{3})"
    r")"
)
HEADER_RE = re.compile(r"^([A-Z_]+):\s*(.*?)\s*$")


@dataclass(frozen=True)
class TableRow:
    line_number: int
    path: str
    doc_id: str
    doc_title: str
    status: str
    verification_method: str


def normalize_cell(value: str) -> str:
    text = value.strip()
    if text.startswith("`") and text.endswith("`") and len(text) >= 2:
        text = text[1:-1]
    return text.strip()


def normalize_path(value: str) -> str:
    return normalize_cell(value).strip().strip("<>").strip()


def normalize_method(value: str) -> str:
    method = normalize_cell(value).lower()
    method = re.sub(r"\s+", " ", method)
    return method.strip(" .")


def add_finding(
    findings: List[Dict[str, object]],
    severity: str,
    finding_id: str,
    message: str,
    line_number: Optional[int] = None,
    path: Optional[str] = None,
    doc_id: Optional[str] = None,
    suggested_fix: Optional[str] = None,
) -> None:
    findings.append(
        {
            "severity": severity,
            "finding_id": finding_id,
            "message": message,
            "line_number": line_number,
            "path": path,
            "doc_id": doc_id,
            "suggested_fix": suggested_fix,
        }
    )


def find_repo_root(start: Optional[Path]) -> Path:
    if start is not None:
        root = start.resolve()
        if (root / ".git").exists():
            return root
        raise RuntimeError(f"repo root does not contain .git: {root}")

    try:
        result = subprocess.run(
            ["git", "rev-parse", "--show-toplevel"],
            check=True,
            capture_output=True,
            text=True,
        )
        return Path(result.stdout.strip()).resolve()
    except Exception:
        current = Path.cwd().resolve()
        for candidate in (current, *current.parents):
            if (candidate / ".git").exists():
                return candidate
    raise RuntimeError("could not auto-detect repository root")


def git_ls_files(repo_root: Path) -> Set[str]:
    result = subprocess.run(
        ["git", "ls-files"],
        cwd=repo_root,
        check=True,
        capture_output=True,
        text=True,
    )
    return {line.strip().replace("\\", "/") for line in result.stdout.splitlines() if line.strip()}


def read_metadata_header(repo_root: Path, rel_path: str) -> Dict[str, str]:
    path = repo_root / rel_path
    text = path.read_text(encoding="utf-8-sig")
    metadata: Dict[str, str] = {}
    for line in text.splitlines():
        if line.strip() == "---":
            break
        match = HEADER_RE.match(line)
        if match:
            metadata[match.group(1)] = match.group(2)
    return metadata


def split_markdown_row(line: str) -> List[str]:
    stripped = line.strip()
    if stripped.startswith("|"):
        stripped = stripped[1:]
    if stripped.endswith("|"):
        stripped = stripped[:-1]
    return [cell.strip() for cell in stripped.split("|")]


def is_separator_row(cells: Sequence[str]) -> bool:
    return bool(cells) and all(re.fullmatch(r":?-{3,}:?", cell.strip()) for cell in cells)


def header_key(cell: str) -> str:
    return normalize_cell(cell).lower().replace("_", " ").replace("-", " ")


def parse_source_read_tables(lines: Sequence[str]) -> Tuple[List[TableRow], Set[int]]:
    rows: List[TableRow] = []
    table_line_numbers: Set[int] = set()
    index = 0
    while index < len(lines):
        line = lines[index]
        if "|" not in line:
            index += 1
            continue
        cells = split_markdown_row(line)
        normalized = tuple(header_key(cell) for cell in cells)
        if normalized != TABLE_COLUMNS:
            index += 1
            continue

        table_line_numbers.add(index + 1)
        data_index = index + 1
        if data_index < len(lines):
            sep_cells = split_markdown_row(lines[data_index])
            if is_separator_row(sep_cells):
                table_line_numbers.add(data_index + 1)
                data_index += 1

        while data_index < len(lines):
            data_line = lines[data_index]
            if "|" not in data_line:
                break
            data_cells = split_markdown_row(data_line)
            if len(data_cells) < len(TABLE_COLUMNS):
                break
            if is_separator_row(data_cells):
                table_line_numbers.add(data_index + 1)
                data_index += 1
                continue
            table_line_numbers.add(data_index + 1)
            rows.append(
                TableRow(
                    line_number=data_index + 1,
                    path=normalize_path(data_cells[0]),
                    doc_id=normalize_cell(data_cells[1]),
                    doc_title=normalize_cell(data_cells[2]),
                    status=normalize_cell(data_cells[3]),
                    verification_method=normalize_cell(data_cells[4]),
                )
            )
            data_index += 1
        index = data_index
    return rows, table_line_numbers


def is_invalid_verified_path(path: str) -> bool:
    if not path:
        return True
    if path.startswith(("http://", "https://", "file://")):
        return True
    if re.match(r"^[A-Za-z]:[\\/]", path):
        return True
    if path.startswith(("/", "\\")):
        return True
    if "\\" in path:
        return True
    if ".." in Path(path).parts:
        return True
    return False


def source_like_path(path: str) -> bool:
    return path == "README.md" or path.startswith(SOURCE_PREFIXES)


def clean_path_match(value: str) -> str:
    return value.strip().strip("`").strip("<>").rstrip(".,;:)")


def current_heading_context(lines: Sequence[str]) -> Dict[int, str]:
    context: Dict[int, str] = {}
    current = ""
    for index, line in enumerate(lines, start=1):
        stripped = line.strip()
        if stripped.startswith("#"):
            current = stripped.lstrip("#").strip()
        context[index] = current
    return context


def known_bad_context(lines: Sequence[str], headings: Mapping[int, str], line_number: int) -> bool:
    heading = headings.get(line_number, "").lower()
    if any(phrase in heading for phrase in KNOWN_BAD_PHRASES):
        return True
    start = max(1, line_number - 3)
    window = " ".join(lines[i - 1].lower() for i in range(start, line_number + 1))
    return any(phrase in window for phrase in KNOWN_BAD_PHRASES)


def source_claim_context(lines: Sequence[str], headings: Mapping[int, str], line_number: int) -> bool:
    heading = headings.get(line_number, "").lower()
    line = lines[line_number - 1].lower()
    stripped = line.strip()
    if stripped.startswith("`python ") or stripped.startswith("- `python "):
        return False
    if any(
        phrase in heading
        for phrase in (
            "source read",
            "source-read",
            "source to section",
            "source-to-section",
            "source review",
            "source evidence",
        )
    ):
        return True
    return any(
        phrase in line
        for phrase in (
            "read ",
            "read:",
            "used ",
            "used:",
            "controlling source",
            "source-read",
            "source read",
            "source review",
        )
    )


def scan_source_paths(
    lines: Sequence[str],
    table_line_numbers: Set[int],
    headings: Mapping[int, str],
    verified_paths: Set[str],
    git_paths: Set[str],
    findings: List[Dict[str, object]],
    strict: bool,
) -> List[Dict[str, object]]:
    unverified: List[Dict[str, object]] = []
    seen: Set[Tuple[int, str]] = set()
    for line_number, line in enumerate(lines, start=1):
        if line_number in table_line_numbers:
            continue
        for match in SOURCE_PATH_RE.finditer(line):
            path = clean_path_match(match.group(1))
            if (line_number, path) in seen:
                continue
            seen.add((line_number, path))
            if path in verified_paths:
                continue
            is_claim = source_claim_context(lines, headings, line_number)
            if known_bad_context(lines, headings, line_number):
                unverified.append({"path": path, "line_number": line_number, "classification": "KNOWN_BAD_OR_UNVERIFIED"})
                add_finding(
                    findings,
                    "REVIEW",
                    "KNOWN_BAD_OR_UNVERIFIED_SOURCE_PATH",
                    "Source-looking path is present only in known-bad or unverified context.",
                    line_number=line_number,
                    path=path,
                    suggested_fix="Keep this outside verified source-read evidence or add verified exact path metadata if it was actually read.",
                )
            elif path not in git_paths and (is_claim or strict):
                add_finding(
                    findings,
                    "FAIL",
                    "SOURCE_LOOKING_PATH_NOT_IN_GIT",
                    "Source-looking path outside verified evidence is not present in git ls-files.",
                    line_number=line_number,
                    path=path,
                    suggested_fix="Replace with the exact repository path or mark it as a known-bad/unverified incident example.",
                )
            elif source_like_path(path) and (is_claim or strict):
                add_finding(
                    findings,
                    "REVIEW",
                    "SOURCE_PATH_OUTSIDE_VERIFIED_EVIDENCE",
                    "Existing source-looking path appears outside verified source-read evidence.",
                    line_number=line_number,
                    path=path,
                    suggested_fix="Add it to the source-read evidence table if it was read or used.",
                )
    return unverified


def scan_doc_ids(
    lines: Sequence[str],
    table_line_numbers: Set[int],
    headings: Mapping[int, str],
    verified_doc_ids: Set[str],
    findings: List[Dict[str, object]],
    strict: bool,
) -> List[Dict[str, object]]:
    unverified: List[Dict[str, object]] = []
    seen: Set[Tuple[int, str]] = set()
    for line_number, line in enumerate(lines, start=1):
        if line_number in table_line_numbers:
            continue
        for match in DOC_ID_RE.finditer(line):
            doc_id = match.group(0)
            if (line_number, doc_id) in seen:
                continue
            seen.add((line_number, doc_id))
            is_known_bad = known_bad_context(lines, headings, line_number)
            is_claim = source_claim_context(lines, headings, line_number)
            is_source_to_section_strict = strict and any(
                phrase in headings.get(line_number, "").lower() for phrase in ("source to section", "source-to-section")
            )
            if not (is_known_bad or is_claim or is_source_to_section_strict):
                continue

            classification = "VERIFIED" if doc_id in verified_doc_ids else "UNVERIFIED"
            if is_known_bad and doc_id not in verified_doc_ids:
                classification = "KNOWN_BAD_OR_UNVERIFIED"
            unverified.append({"doc_id": doc_id, "line_number": line_number, "classification": classification})

            if doc_id in verified_doc_ids:
                continue
            if is_known_bad:
                add_finding(
                    findings,
                    "REVIEW",
                    "KNOWN_BAD_OR_UNVERIFIED_DOC_ID",
                    "DOC_ID appears only in known-bad or unverified context.",
                    line_number=line_number,
                    doc_id=doc_id,
                    suggested_fix="Keep this marked as context-only or add verified source-read evidence.",
                )
            elif is_claim or is_source_to_section_strict:
                add_finding(
                    findings,
                    "FAIL",
                    "DOC_ID_REFERENCE_NOT_VERIFIED",
                    "DOC_ID reference is not backed by verified source-read evidence in this PR body.",
                    line_number=line_number,
                    doc_id=doc_id,
                    suggested_fix="Add the exact path, DOC_ID, DOC_TITLE, STATUS, and verification method to the source-read table.",
                )
    return unverified


def validate_rows(
    rows: Sequence[TableRow],
    repo_root: Path,
    git_paths: Set[str],
    findings: List[Dict[str, object]],
) -> List[Dict[str, object]]:
    verified_sources: List[Dict[str, object]] = []
    doc_id_paths: Dict[str, Set[str]] = {}
    path_doc_ids: Dict[str, Set[str]] = {}

    for row in rows:
        if not row.path:
            add_finding(findings, "FAIL", "MISSING_VERIFIED_PATH", "Verified source-read row is missing Path.", row.line_number)
            continue
        if not row.doc_id:
            add_finding(findings, "FAIL", "MISSING_VERIFIED_DOC_ID", "Verified source-read row is missing DOC_ID.", row.line_number, row.path)
            continue
        if not row.doc_title:
            add_finding(findings, "FAIL", "MISSING_VERIFIED_DOC_TITLE", "Verified source-read row is missing DOC_TITLE.", row.line_number, row.path, row.doc_id)
            continue
        if not row.status:
            add_finding(findings, "FAIL", "MISSING_VERIFIED_STATUS", "Verified source-read row is missing STATUS.", row.line_number, row.path, row.doc_id)
            continue
        if not row.verification_method:
            add_finding(
                findings,
                "FAIL",
                "MISSING_VERIFICATION_METHOD",
                "Verified source-read row is missing Verification method.",
                row.line_number,
                row.path,
                row.doc_id,
            )
            continue

        if is_invalid_verified_path(row.path) or not source_like_path(row.path):
            add_finding(
                findings,
                "FAIL",
                "INVALID_VERIFIED_SOURCE_PATH",
                "Verified source path must be a repository-relative POSIX source path.",
                row.line_number,
                row.path,
                row.doc_id,
                "Use the exact git ls-files repository-relative path.",
            )
            continue

        method = normalize_method(row.verification_method)
        if method not in APPROVED_METHODS:
            add_finding(
                findings,
                "REVIEW",
                "UNRECOGNIZED_VERIFICATION_METHOD",
                "Verification method is present but is not one of the approved method values.",
                row.line_number,
                row.path,
                row.doc_id,
                "Use an approved B051 verification method value.",
            )

        doc_id_paths.setdefault(row.doc_id, set()).add(row.path)
        path_doc_ids.setdefault(row.path, set()).add(row.doc_id)

        if row.path not in git_paths:
            finding_id = "VERIFIED_PATH_NOT_IN_GIT"
            if row.path.startswith("30-build-readiness/"):
                finding_id = "B050_30_BUILD_READINESS_PATH_NOT_IN_GIT"
            elif row.path.startswith("10-domains/output/"):
                finding_id = "B050_OUTPUT_SINGULAR_PATH_NOT_IN_GIT"
            elif row.path.startswith("10-domains/compensation/"):
                finding_id = "B050_COMPENSATION_PATH_NOT_IN_GIT"
            add_finding(
                findings,
                "FAIL",
                finding_id,
                "Verified source-read path is not present in git ls-files.",
                row.line_number,
                row.path,
                row.doc_id,
                "Replace with the exact current repository source path.",
            )
            continue

        try:
            metadata = read_metadata_header(repo_root, row.path)
        except Exception as exc:
            add_finding(
                findings,
                "FAIL",
                "VERIFIED_SOURCE_FILE_UNREADABLE",
                f"Verified source file could not be read: {exc}",
                row.line_number,
                row.path,
                row.doc_id,
            )
            continue

        for key, claim in (("DOC_ID", row.doc_id), ("DOC_TITLE", row.doc_title), ("STATUS", row.status)):
            actual = metadata.get(key)
            if not actual:
                add_finding(
                    findings,
                    "FAIL",
                    f"HEADER_{key}_MISSING",
                    f"Verified source file header is missing {key}.",
                    row.line_number,
                    row.path,
                    row.doc_id,
                )
            elif claim != actual:
                add_finding(
                    findings,
                    "FAIL",
                    f"HEADER_{key}_MISMATCH",
                    f"Claimed {key} does not match file header.",
                    row.line_number,
                    row.path,
                    row.doc_id,
                    f"Use exact header value: {actual}",
                )

        verified_sources.append(
            {
                "path": row.path,
                "doc_id": row.doc_id,
                "doc_title": row.doc_title,
                "status": row.status,
                "verification_method": row.verification_method,
                "line_number": row.line_number,
            }
        )

    for doc_id, paths in sorted(doc_id_paths.items()):
        if len(paths) > 1:
            add_finding(
                findings,
                "FAIL",
                "DOC_ID_POINTS_TO_MULTIPLE_PATHS",
                "The same DOC_ID points to multiple verified paths in this PR body.",
                None,
                ", ".join(sorted(paths)),
                doc_id,
                "Keep one exact verified path per DOC_ID.",
            )
    for path, doc_ids in sorted(path_doc_ids.items()):
        if len(doc_ids) > 1:
            add_finding(
                findings,
                "FAIL",
                "PATH_CLAIMS_MULTIPLE_DOC_IDS",
                "The same path claims multiple DOC_IDs in this PR body.",
                None,
                path,
                ", ".join(sorted(doc_ids)),
                "Keep one exact DOC_ID per verified path.",
            )

    return verified_sources


def status_from_findings(findings: Sequence[Mapping[str, object]]) -> str:
    severities = {str(finding.get("severity")) for finding in findings}
    if "FAIL" in severities:
        return "FAIL"
    if "REVIEW" in severities:
        return "REVIEW"
    return "PASS"


def build_counts(findings: Sequence[Mapping[str, object]], verified_sources: Sequence[Mapping[str, object]], unverified: Sequence[Mapping[str, object]], doc_refs: Sequence[Mapping[str, object]]) -> Dict[str, int]:
    counts = {
        "findings": len(findings),
        "fail": 0,
        "review": 0,
        "verified_sources": len(verified_sources),
        "unverified_or_known_bad_paths": len([item for item in unverified if item.get("path")]),
        "source_to_section_references": len(doc_refs),
    }
    for finding in findings:
        severity = str(finding.get("severity", "")).lower()
        if severity in counts:
            counts[severity] += 1
    return counts


def verify_pr_body(pr_body: Path, repo_root: Path, strict: bool = False) -> Dict[str, object]:
    text = pr_body.read_text(encoding="utf-8-sig")
    lines = text.splitlines()
    git_paths = git_ls_files(repo_root)
    rows, table_line_numbers = parse_source_read_tables(lines)
    headings = current_heading_context(lines)
    findings: List[Dict[str, object]] = []

    verified_sources = validate_rows(rows, repo_root, git_paths, findings)
    verified_paths = {str(item["path"]) for item in verified_sources}
    verified_doc_ids = {str(item["doc_id"]) for item in verified_sources}

    unverified_paths = scan_source_paths(lines, table_line_numbers, headings, verified_paths, git_paths, findings, strict)
    unverified_doc_ids = scan_doc_ids(lines, table_line_numbers, headings, verified_doc_ids, findings, strict)

    source_claims_present = bool(rows or unverified_paths or unverified_doc_ids)
    body_has_source_read_language = any("source read" in line.lower() or "source-read" in line.lower() for line in lines)
    if not rows and (source_claims_present or body_has_source_read_language):
        severity = "REVIEW"
        if any(str(finding.get("severity")) == "FAIL" for finding in findings):
            severity = "FAIL"
        add_finding(
            findings,
            severity,
            "NO_VERIFIED_SOURCE_READ_TABLE",
            "PR body appears to contain source-read evidence or source claims but no supported verified source-read table was parsed.",
            None,
            None,
            None,
            "Add the standard Path/DOC_ID/DOC_TITLE/STATUS/Verification method table.",
        )

    source_to_section_references = [
        {"doc_id": item["doc_id"], "line_number": item["line_number"], "classification": item["classification"]}
        for item in unverified_doc_ids
    ]
    unverified_or_known_bad_paths = [
        {"path": item["path"], "line_number": item["line_number"], "classification": item["classification"]}
        for item in unverified_paths
    ]
    status = status_from_findings(findings)
    counts = build_counts(findings, verified_sources, unverified_or_known_bad_paths, source_to_section_references)

    return {
        "schema_version": SCHEMA_VERSION,
        "status": status,
        "summary": {
            "message": f"{status}: {counts['verified_sources']} verified source(s), {counts['findings']} finding(s).",
            "verified_source_count": counts["verified_sources"],
            "finding_count": counts["findings"],
        },
        "counts": counts,
        "findings": findings,
        "verified_sources": verified_sources,
        "unverified_or_known_bad_paths": unverified_or_known_bad_paths,
        "source_to_section_references": source_to_section_references,
        "input": str(pr_body),
        "repo_root": str(repo_root),
    }


def exit_code_for_status(status: str, strict: bool = False) -> int:
    if status == "PASS":
        return 0
    if status == "FAIL":
        return 1
    if status == "REVIEW":
        return 2 if strict else 2
    return 1


def render_human(report: Mapping[str, object]) -> str:
    counts = report.get("counts", {})
    if not isinstance(counts, Mapping):
        counts = {}
    lines = [
        f"Source-read evidence verifier status: {report.get('status')}",
        f"Summary: {report.get('summary', {}).get('message') if isinstance(report.get('summary'), Mapping) else ''}",
        f"Verified sources: {counts.get('verified_sources', 0)}",
        f"Unverified/known-bad paths: {counts.get('unverified_or_known_bad_paths', 0)}",
        f"Source-to-section DOC_ID references: {counts.get('source_to_section_references', 0)}",
        f"Findings: {counts.get('findings', 0)} (FAIL={counts.get('fail', 0)}, REVIEW={counts.get('review', 0)})",
    ]
    findings = report.get("findings", [])
    if isinstance(findings, list) and findings:
        lines.append("")
        lines.append("Findings:")
        for finding in findings:
            if not isinstance(finding, Mapping):
                continue
            location = []
            if finding.get("line_number") is not None:
                location.append(f"line {finding.get('line_number')}")
            if finding.get("path"):
                location.append(str(finding.get("path")))
            if finding.get("doc_id"):
                location.append(str(finding.get("doc_id")))
            suffix = f" ({', '.join(location)})" if location else ""
            lines.append(f"- {finding.get('severity')} {finding.get('finding_id')}: {finding.get('message')}{suffix}")
            if finding.get("suggested_fix"):
                lines.append(f"  Suggested fix: {finding.get('suggested_fix')}")
    return "\n".join(lines) + "\n"


def expected_status_from_fixture(path: Path) -> Tuple[Optional[str], str]:
    expected: Optional[str] = None
    purpose = ""
    for line in path.read_text(encoding="utf-8-sig").splitlines()[:20]:
        if line.lower().startswith("expected status:"):
            expected = line.split(":", 1)[1].strip().upper()
        if line.lower().startswith("purpose:"):
            purpose = line.split(":", 1)[1].strip()
    return expected, purpose


def run_fixture_dir(fixture_dir: Path, repo_root: Path) -> Dict[str, object]:
    findings: List[Dict[str, object]] = []
    results: List[Dict[str, object]] = []
    for fixture in sorted(fixture_dir.glob("*.md")):
        if fixture.name.lower() == "readme.md":
            continue
        expected, purpose = expected_status_from_fixture(fixture)
        report = verify_pr_body(fixture, repo_root)
        actual = str(report.get("status"))
        exit_code = exit_code_for_status(actual)
        matched = expected == actual
        if not matched:
            add_finding(
                findings,
                "FAIL",
                "FIXTURE_EXPECTATION_MISMATCH",
                "Fixture actual status did not match expected status.",
                None,
                str(fixture),
                None,
                f"Expected {expected}, got {actual}.",
            )
        results.append(
            {
                "fixture": str(fixture),
                "expected": expected,
                "actual": actual,
                "exit_code": exit_code,
                "purpose": purpose,
                "matched": matched,
            }
        )
    status = "PASS" if results and all(item["matched"] for item in results) else "FAIL"
    return {
        "schema_version": SCHEMA_VERSION,
        "status": status,
        "summary": {
            "message": f"{status}: {sum(1 for item in results if item['matched'])}/{len(results)} fixture expectation(s) matched.",
            "fixture_count": len(results),
            "matched_count": sum(1 for item in results if item["matched"]),
        },
        "counts": {
            "fixtures": len(results),
            "matched": sum(1 for item in results if item["matched"]),
            "mismatched": sum(1 for item in results if not item["matched"]),
            "findings": len(findings),
            "fail": len(findings),
            "review": 0,
            "verified_sources": 0,
            "unverified_or_known_bad_paths": 0,
            "source_to_section_references": 0,
        },
        "findings": findings,
        "verified_sources": [],
        "unverified_or_known_bad_paths": [],
        "source_to_section_references": [],
        "fixture_results": results,
        "input": str(fixture_dir),
        "repo_root": str(repo_root),
    }


def render_fixture_human(report: Mapping[str, object]) -> str:
    lines = [
        f"Source-read evidence fixture matrix status: {report.get('status')}",
        f"Summary: {report.get('summary', {}).get('message') if isinstance(report.get('summary'), Mapping) else ''}",
        "",
        "| Fixture | Expected | Actual | Exit Code | Result | Purpose |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for item in report.get("fixture_results", []):
        if not isinstance(item, Mapping):
            continue
        result = "PASS" if item.get("matched") else "FAIL"
        lines.append(
            f"| {Path(str(item.get('fixture'))).name} | {item.get('expected')} | {item.get('actual')} | {item.get('exit_code')} | {result} | {item.get('purpose')} |"
        )
    return "\n".join(lines) + "\n"


def emit_report(report: Mapping[str, object], args: argparse.Namespace, fixture_mode: bool = False) -> None:
    if args.json:
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
    elif fixture_mode:
        text = render_fixture_human(report)
    else:
        text = render_human(report)

    if args.output:
        output = Path(args.output)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(text, encoding="utf-8")
        if args.print_output:
            print(text, end="")
        else:
            print(f"Wrote source-read evidence verifier output: {output}")
            print(f"Source-read evidence verifier status: {report.get('status')}")
    else:
        print(text, end="")


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Verify local PR-body source-read evidence.")
    parser.add_argument("--pr-body", help="Local PR body markdown/text file to verify.")
    parser.add_argument("--repo-root", help="Repository root. Defaults to git rev-parse/ancestor auto-detection.")
    parser.add_argument("--json", action="store_true", help="Emit machine-readable JSON.")
    parser.add_argument("--output", help="Optional output path. The tool writes only when this is provided.")
    parser.add_argument("--strict", action="store_true", help="Treat REVIEW as non-zero. REVIEW already exits 2 by default.")
    parser.add_argument("--print", action="store_true", dest="print_output", help="Print output even when --output is used.")
    parser.add_argument("--fixture-dir", help="Run all fixture PR body markdown files in a directory.")
    args = parser.parse_args(list(argv))

    if not args.pr_body and not args.fixture_dir:
        parser.error("one of --pr-body or --fixture-dir is required")
    if args.pr_body and args.fixture_dir:
        parser.error("--pr-body and --fixture-dir are mutually exclusive")

    try:
        repo_root = find_repo_root(Path(args.repo_root) if args.repo_root else None)
        if args.fixture_dir:
            report = run_fixture_dir(Path(args.fixture_dir), repo_root)
            emit_report(report, args, fixture_mode=True)
            return 0 if report["status"] == "PASS" else 1

        pr_body = Path(args.pr_body)
        if not pr_body.exists():
            raise RuntimeError(f"PR body file not found: {pr_body}")
        report = verify_pr_body(pr_body, repo_root, strict=args.strict)
        emit_report(report, args)
        return exit_code_for_status(str(report["status"]), strict=args.strict)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
