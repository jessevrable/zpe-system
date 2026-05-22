#!/usr/bin/env python3
"""Basic vocabulary enforcement and forbidden-term checker for ZPE docs."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List

DEFAULT_RULES = {
    "forbidden_terms": {
        "single source of truth": "Use 'source of truth' or repo doctrine phrasing consistently.",
        "master doc": "Prefer retrieval-first/source-index terminology unless explicitly intended.",
        "freeform simulation": "Projection terminology should stay bounded and doctrine-consistent.",
    },
    "preferred_terms": {
        "source of truth": ["single source of truth"],
        "projection sandbox": ["projection simulator", "projection tool"],
        "operational truth": ["live truth", "runtime truth"],
    },
}

SKIP_DIRS = {".git", "node_modules", "__pycache__", "80-generated-inventory"}


def iter_markdown(repo_root: Path):
    for path in sorted(repo_root.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def check_file(path: Path, rules: Dict[str, object]) -> List[Dict[str, object]]:
    text = path.read_text(encoding="utf-8-sig")
    findings: List[Dict[str, object]] = []

    forbidden = rules.get("forbidden_terms", {})
    if isinstance(forbidden, dict):
        for term, guidance in forbidden.items():
            count = len(re.findall(re.escape(term), text, re.IGNORECASE))
            if count:
                findings.append({
                    "type": "FORBIDDEN_TERM",
                    "term": term,
                    "count": count,
                    "guidance": guidance,
                })

    preferred = rules.get("preferred_terms", {})
    if isinstance(preferred, dict):
        for canonical, variants in preferred.items():
            if not isinstance(variants, list):
                continue
            for variant in variants:
                count = len(re.findall(re.escape(variant), text, re.IGNORECASE))
                if count:
                    findings.append({
                        "type": "CANONICAL_VOCAB_WARNING",
                        "variant": variant,
                        "preferred": canonical,
                        "count": count,
                    })

    return findings


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run vocabulary checks across ZPE docs.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--output", default="80-generated-inventory/zpe_vocab_report.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    repo_root = Path(args.repo_root)
    report = []

    for path in iter_markdown(repo_root):
        findings = check_file(path, DEFAULT_RULES)
        if findings:
            report.append({
                "path": str(path.relative_to(repo_root)).replace("\\", "/"),
                "findings": findings,
            })

    payload = {
        "report_id": "ZPE_VOCAB_REPORT",
        "finding_count": sum(len(item["findings"]) for item in report),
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
