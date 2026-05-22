#!/usr/bin/env python3
"""Generate Mermaid graph relationships from ZPE source inventory."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Set

DEFAULT_INVENTORY = "80-generated-inventory/zpe_source_inventory.json"


def load_inventory(path: Path) -> Dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8-sig"))


def as_list(value: object) -> List[str]:
    if isinstance(value, list):
        return [str(item) for item in value if str(item).strip()]
    return []


def build_graph(entries: List[Dict[str, object]]) -> str:
    known_doc_ids: Set[str] = {
        str(entry.get("DOC_ID"))
        for entry in entries
        if entry.get("DOC_ID")
    }

    lines = ["graph TD"]
    edges: Set[str] = set()

    for entry in entries:
        source = str(entry.get("DOC_ID") or "UNKNOWN")

        for dependency in as_list(entry.get("DEPENDS_ON")):
            if dependency in known_doc_ids:
                edges.add(f"    {source} --> {dependency}")

        for related in as_list(entry.get("RELATED_DOCS")):
            for doc_id in known_doc_ids:
                if doc_id in related:
                    edges.add(f"    {source} -.-> {doc_id}")

    lines.extend(sorted(edges))
    return "\n".join(lines) + "\n"


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate Mermaid graph from ZPE inventory.")
    parser.add_argument("--inventory", default=DEFAULT_INVENTORY)
    parser.add_argument("--output", default="80-generated-inventory/zpe_doc_graph.mmd")
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        inventory = load_inventory(Path(args.inventory))
        entries = inventory.get("entries", [])
        if not isinstance(entries, list):
            raise RuntimeError("inventory entries missing or invalid")
        graph = build_graph(entries)
        if args.print_output:
            print(graph)
        else:
            output_path = Path(args.output)
            output_path.parent.mkdir(parents=True, exist_ok=True)
            output_path.write_text(graph, encoding="utf-8")
            print(f"Wrote graph: {output_path}")
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
