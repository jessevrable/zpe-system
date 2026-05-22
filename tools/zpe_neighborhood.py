#!/usr/bin/env python3
"""Generate an AI retrieval neighborhood for one ZPE source.

The output is a bounded context packet for source review and mutation planning.
It is a retrieval aid, not doctrine.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Set, Tuple

BASE_DIR = Path("80-generated-inventory")
DEFAULT_INVENTORY = BASE_DIR / "zpe_source_inventory.json"
DEFAULT_OVERLAP = BASE_DIR / "zpe_overlap_report.json"
DEFAULT_ROUTE = BASE_DIR / "zpe_route_impact_report.json"
DEFAULT_OUTPUT = BASE_DIR / "latest_retrieval_neighborhood.json"


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    return json.loads(path.read_text(encoding="utf-8-sig"))


def as_list(value: object) -> List[str]:
    return [str(v) for v in value if str(v).strip()] if isinstance(value, list) else []


def find_target(entries: List[Dict[str, object]], target: str) -> Dict[str, object]:
    matches = [entry for entry in entries if entry.get("DOC_ID") == target or entry.get("path") == target]
    if not matches:
        raise RuntimeError(f"target not found in inventory: {target}")
    if len(matches) > 1:
        raise RuntimeError(f"target ambiguous in inventory: {target}")
    return matches[0]


def token_set(entry: Dict[str, object]) -> Set[str]:
    tokens: Set[str] = set()
    for key in ["DOC_ID", "path", "DOC_TYPE", "STATUS"]:
        value = entry.get(key)
        if value:
            tokens.add(str(value))
    for key in ["PRIMARY_SCOPE", "OWNS", "DOES_NOT_OWN", "DEPENDS_ON", "RELATED_DOCS", "SECTION_ID", "RULE_ID"]:
        tokens.update(as_list(entry.get(key)))
    return tokens


def direct_dependencies(target: Dict[str, object], entries_by_doc: Dict[str, Dict[str, object]]) -> List[Dict[str, object]]:
    out = []
    for dep in as_list(target.get("DEPENDS_ON")):
        entry = entries_by_doc.get(dep)
        if entry:
            out.append({"DOC_ID": dep, "path": entry.get("path"), "reason": "TARGET_DEPENDS_ON"})
    return out


def reverse_dependencies(target_doc_id: str, entries: List[Dict[str, object]]) -> List[Dict[str, object]]:
    out = []
    for entry in entries:
        if entry.get("DOC_ID") == target_doc_id:
            continue
        if target_doc_id in as_list(entry.get("DEPENDS_ON")):
            out.append({"DOC_ID": entry.get("DOC_ID"), "path": entry.get("path"), "reason": "DEPENDS_ON_TARGET"})
    return out


def shared_token_neighbors(target: Dict[str, object], entries: List[Dict[str, object]]) -> List[Dict[str, object]]:
    target_tokens = token_set(target)
    neighbors = []
    for entry in entries:
        if entry is target:
            continue
        shared = sorted(target_tokens.intersection(token_set(entry)))
        if shared:
            neighbors.append({
                "DOC_ID": entry.get("DOC_ID"),
                "path": entry.get("path"),
                "score": len(shared),
                "shared_tokens": shared[:20],
                "reason": "SHARED_TOPOLOGY_TOKENS",
            })
    neighbors.sort(key=lambda item: int(item["score"]), reverse=True)
    return neighbors[:15]


def overlap_neighbors(target_doc_id: str, overlap: Dict[str, object]) -> List[Dict[str, object]]:
    out = []
    collisions = overlap.get("collisions", {})
    if not isinstance(collisions, dict):
        return out
    for token, detail in collisions.items():
        if not isinstance(detail, dict):
            continue
        owners = detail.get("owners", [])
        if not isinstance(owners, list):
            continue
        owner_docs = [str(owner.get("DOC_ID")) for owner in owners if isinstance(owner, dict)]
        if target_doc_id in owner_docs:
            out.append({
                "token": token,
                "severity": detail.get("severity"),
                "adjudication": detail.get("adjudication"),
                "related_docs": sorted(doc for doc in owner_docs if doc != target_doc_id),
                "reason": "OVERLAP_SURFACE",
            })
    return out


def route_neighbors(target_doc_id: str, route: Dict[str, object]) -> List[Dict[str, object]]:
    likely = route.get("likely_affected", [])
    if not isinstance(likely, list):
        return []
    return [item for item in likely[:15] if isinstance(item, dict) and item.get("DOC_ID") != target_doc_id]


def build_neighborhood(target: str, inventory: Dict[str, object], overlap: Dict[str, object], route: Dict[str, object]) -> Dict[str, object]:
    entries = inventory.get("entries", [])
    if not isinstance(entries, list):
        raise RuntimeError("inventory entries missing or invalid")
    typed_entries = [entry for entry in entries if isinstance(entry, dict)]
    target_entry = find_target(typed_entries, target)
    target_doc_id = str(target_entry.get("DOC_ID"))
    entries_by_doc = {str(entry.get("DOC_ID")): entry for entry in typed_entries if entry.get("DOC_ID")}

    deps = direct_dependencies(target_entry, entries_by_doc)
    rev_deps = reverse_dependencies(target_doc_id, typed_entries)
    shared = shared_token_neighbors(target_entry, typed_entries)
    overlaps = overlap_neighbors(target_doc_id, overlap)
    route_surface = route_neighbors(target_doc_id, route)

    recommended_docs: Dict[str, Dict[str, object]] = {}
    for collection in [deps, rev_deps, shared, route_surface]:
        for item in collection:
            doc_id = str(item.get("DOC_ID"))
            if not doc_id or doc_id == "None":
                continue
            recommended_docs.setdefault(doc_id, {"DOC_ID": doc_id, "path": item.get("path"), "reasons": []})
            recommended_docs[doc_id]["reasons"].append(item.get("reason", "RELATED"))

    for item in overlaps:
        for doc_id in item.get("related_docs", []):
            recommended_docs.setdefault(doc_id, {"DOC_ID": doc_id, "path": entries_by_doc.get(doc_id, {}).get("path"), "reasons": []})
            recommended_docs[doc_id]["reasons"].append("OVERLAP_SURFACE")

    return {
        "report_id": "ZPE_RETRIEVAL_NEIGHBORHOOD",
        "authority_limit": "AI_RETRIEVAL_AID_NOT_DOCTRINE",
        "target": {"DOC_ID": target_doc_id, "path": target_entry.get("path")},
        "direct_dependencies": deps,
        "reverse_dependencies": rev_deps[:15],
        "shared_token_neighbors": shared,
        "overlap_surfaces": overlaps,
        "route_impact_neighbors": route_surface,
        "recommended_retrieval_set": sorted(recommended_docs.values(), key=lambda item: str(item.get("DOC_ID")))[:25],
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate ZPE retrieval neighborhood for one source.")
    parser.add_argument("target", help="Target DOC_ID or path")
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--overlap", default=str(DEFAULT_OVERLAP))
    parser.add_argument("--route", default=str(DEFAULT_ROUTE))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    try:
        report = build_neighborhood(
            args.target,
            load_json(Path(args.inventory)),
            load_json(Path(args.overlap)),
            load_json(Path(args.route)),
        )
        text = json.dumps(report, indent=2, sort_keys=True) + "\n"
        if args.print_output:
            print(text)
        else:
            output = Path(args.output)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote retrieval neighborhood: {output}")
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
