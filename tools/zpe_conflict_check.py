#!/usr/bin/env python3
"""Heuristic conflict detector for ZPE source docs.

MVP limitation: this is deterministic text-pattern scanning, not semantic AI reasoning.
It flags likely contradictions for review; it does not define doctrine.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List

SKIP_DIRS = {".git", "node_modules", "__pycache__", "80-generated-inventory"}
CONFLICT_PATTERNS = [
    ("MUST_NOT_VS_MAY", r"must not", r"may"),
    ("PROHIBITED_VS_ALLOWED", r"prohibited", r"allowed"),
    ("PRIVATE_VS_SHARED", r"private", r"shared|public"),
    ("DOES_NOT_OWN_VS_OWNS", r"DOES_NOT_OWN", r"OWNS"),
    ("NOT_OFFICIAL_VS_OFFICIAL", r"not official|interpretation-only", r"official"),
]


def iter_markdown(repo_root: Path):
    for path in sorted(repo_root.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def doc_id_for(text: str, fallback: str) -> str:
    match = re.search(r"^DOC_ID:\s*(.+)$", text, re.MULTILINE)
    return match.group(1).strip() if match else fallback


def ownership_tokens(text: str) -> List[str]:
    tokens: List[str] = []
    for block_name in ["PRIMARY_SCOPE", "OWNS"]:
        match = re.search(rf"^{block_name}:\n((?:- .+\n?)+)", text, re.MULTILINE)
        if match:
            tokens.extend(line[2:].strip() for line in match.group(1).splitlines() if line.startswith("- "))
    return tokens


def scan_docs(repo_root: Path) -> List[Dict[str, object]]:
    docs = []
    for path in iter_markdown(repo_root):
        text = path.read_text(encoding="utf-8-sig")
        docs.append({
            "path": str(path.relative_to(repo_root)).replace("\\", "/"),
            "doc_id": doc_id_for(text, path.name),
            "text": text,
            "tokens": ownership_tokens(text),
        })
    return docs


def build_report(repo_root: Path) -> Dict[str, object]:
    docs = scan_docs(repo_root)
    findings: List[Dict[str, object]] = []

    for i, left in enumerate(docs):
        for right in docs[i + 1:]:
            shared_tokens = sorted(set(left["tokens"]).intersection(set(right["tokens"])))
            if not shared_tokens:
                continue
            left_text = str(left["text"]).lower()
            right_text = str(right["text"]).lower()
            for pattern_id, negative, positive in CONFLICT_PATTERNS:
                left_neg = re.search(negative, left_text)
                right_pos = re.search(positive, right_text)
                right_neg = re.search(negative, right_text)
                left_pos = re.search(positive, left_text)
                if (left_neg and right_pos) or (right_neg and left_pos):
                    findings.append({
                        "pattern_id": pattern_id,
                        "left_doc": left["doc_id"],
                        "left_path": left["path"],
                        "right_doc": right["doc_id"],
                        "right_path": right["path"],
                        "shared_tokens": shared_tokens[:10],
                        "severity": "REVIEW",
                    })
                    break

    return {
        "report_id": "ZPE_CONFLICT_REPORT",
        "authority_limit": "HEURISTIC_REVIEW_AID_NOT_DOCTRINE",
        "finding_count": len(findings),
        "findings": findings[:50],
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Run heuristic ZPE conflict checks.")
    parser.add_argument("--repo-root", default=".")
    parser.add_argument("--output", default="80-generated-inventory/zpe_conflict_report.json")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    report = build_report(Path(args.repo_root))
    output = json.dumps(report, indent=2, sort_keys=True) + "\n"
    if args.print_output:
        print(output)
    else:
        output_path = Path(args.output)
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(output, encoding="utf-8")
        print(f"Wrote conflict report: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
