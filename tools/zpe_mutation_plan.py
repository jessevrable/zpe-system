#!/usr/bin/env python3
"""Build an AI-assisted governed mutation planning packet for ZPE source work.

The mutation plan consumes the retrieval neighborhood output and current
governance artifacts to identify the smallest useful context set, likely
affected source files, governance risk surfaces, blast radius, sequencing,
and validation commands before source mutations are made.

This is a planning aid, not doctrine.
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Tuple

BASE_DIR = Path("80-generated-inventory")

DEFAULT_NEIGHBORHOOD = BASE_DIR / "latest_retrieval_neighborhood.json"
DEFAULT_INVENTORY = BASE_DIR / "zpe_source_inventory.json"
DEFAULT_OVERLAP = BASE_DIR / "zpe_overlap_report.json"
DEFAULT_VOCAB = BASE_DIR / "zpe_vocab_report.json"
DEFAULT_SNAPSHOT = BASE_DIR / "latest_governance_snapshot.json"
DEFAULT_TRENDS = BASE_DIR / "latest_governance_trends.json"
DEFAULT_OUTPUT = BASE_DIR / "latest_mutation_plan.json"

ROUTING_PATH_PREFIXES = ("00-source-control/", "01-registries/", "03-system-graph/", "20-build-readiness/")
DOMAIN_INDEX_HINTS = ("INDEX", "REGISTRY", "ROUTING", "GRAPH", "MAP")
HIGH_RISK_SEVERITIES = {"HIGH", "BLOCKED"}
REVIEW_RISK_SEVERITIES = {"REVIEW", "CAUTION", "WATCH"}
NON_ACTIONABLE_SEVERITIES = {"IGNORE", "APPROVED"}


def load_json(path: Path) -> Dict[str, object]:
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    return data if isinstance(data, dict) else {}


def as_list(value: object) -> List[str]:
    if not isinstance(value, list):
        return []
    return [str(item) for item in value if str(item).strip()]


def normalize_doc_ref(doc_id: object = None, path: object = None) -> Tuple[str, str]:
    return (str(doc_id or "").strip(), str(path or "").strip())


def find_entry(entries: List[Dict[str, object]], doc_id: str = "", path: str = "") -> Optional[Dict[str, object]]:
    for entry in entries:
        entry_doc_id, entry_path = normalize_doc_ref(entry.get("DOC_ID"), entry.get("path"))
        if doc_id and entry_doc_id == doc_id:
            return entry
        if path and entry_path == path:
            return entry
    return None


def load_entries(inventory: Dict[str, object]) -> List[Dict[str, object]]:
    entries = inventory.get("entries", [])
    return [entry for entry in entries if isinstance(entry, dict)] if isinstance(entries, list) else []


def target_from_inputs(target_arg: str, neighborhood: Dict[str, object], entries: List[Dict[str, object]]) -> Dict[str, object]:
    target = neighborhood.get("target", {})
    if not isinstance(target, dict):
        target = {}

    doc_id, path = normalize_doc_ref(target.get("DOC_ID"), target.get("path"))

    if target_arg:
        by_arg = find_entry(entries, doc_id=target_arg, path=target_arg)
        if by_arg:
            arg_doc_id, arg_path = normalize_doc_ref(by_arg.get("DOC_ID"), by_arg.get("path"))
            return {"DOC_ID": arg_doc_id, "path": arg_path}
        if "/" in target_arg:
            return {"DOC_ID": doc_id or "UNKNOWN", "path": target_arg}
        return {"DOC_ID": target_arg, "path": path or "UNKNOWN"}

    if doc_id or path:
        return {"DOC_ID": doc_id or "UNKNOWN", "path": path or "UNKNOWN"}

    return {"DOC_ID": "UNKNOWN", "path": "UNKNOWN"}


def add_doc(
    docs: Dict[str, Dict[str, object]],
    doc_id: object = None,
    path: object = None,
    reason: str = "RELATED",
    weight: int = 1,
    source: str = "UNKNOWN",
) -> None:
    norm_doc_id, norm_path = normalize_doc_ref(doc_id, path)
    if not norm_doc_id and not norm_path:
        return
    key = norm_doc_id or norm_path
    item = docs.setdefault(
        key,
        {
            "DOC_ID": norm_doc_id or "UNKNOWN",
            "path": norm_path or "UNKNOWN",
            "reasons": [],
            "sources": [],
            "score": 0,
            "risk_flags": [],
        },
    )
    if norm_doc_id and item.get("DOC_ID") == "UNKNOWN":
        item["DOC_ID"] = norm_doc_id
    if norm_path and item.get("path") == "UNKNOWN":
        item["path"] = norm_path
    if reason not in item["reasons"]:
        item["reasons"].append(reason)
    if source not in item["sources"]:
        item["sources"].append(source)
    item["score"] = int(item.get("score", 0)) + weight


def path_is_routing_surface(path: str) -> bool:
    return path.startswith(ROUTING_PATH_PREFIXES)


def entry_is_routing_surface(entry: Dict[str, object]) -> bool:
    path = str(entry.get("path") or "")
    doc_type = str(entry.get("DOC_TYPE") or "")
    doc_id = str(entry.get("DOC_ID") or "")
    title = str(entry.get("DOC_TITLE") or "")
    combined = " ".join([doc_type, doc_id, title]).upper()
    return path_is_routing_surface(path) or any(hint in combined for hint in DOMAIN_INDEX_HINTS)


def add_risk_flag(item: Dict[str, object], flag: str) -> None:
    flags = item.setdefault("risk_flags", [])
    if isinstance(flags, list) and flag not in flags:
        flags.append(flag)


def enrich_docs_from_inventory(docs: Dict[str, Dict[str, object]], entries: List[Dict[str, object]]) -> None:
    entries_by_doc = {str(entry.get("DOC_ID")): entry for entry in entries if entry.get("DOC_ID")}
    entries_by_path = {str(entry.get("path")): entry for entry in entries if entry.get("path")}

    for item in docs.values():
        doc_id = str(item.get("DOC_ID") or "")
        path = str(item.get("path") or "")
        entry = entries_by_doc.get(doc_id) or entries_by_path.get(path)
        if not entry:
            continue
        if item.get("DOC_ID") == "UNKNOWN" and entry.get("DOC_ID"):
            item["DOC_ID"] = entry.get("DOC_ID")
        if item.get("path") == "UNKNOWN" and entry.get("path"):
            item["path"] = entry.get("path")
        if entry_is_routing_surface(entry):
            add_risk_flag(item, "ROUTING_SURFACE")
            item["score"] = int(item.get("score", 0)) + 3
        status = str(entry.get("STATUS") or "")
        if status and status != "ACTIVE":
            add_risk_flag(item, f"NON_ACTIVE_STATUS:{status}")
            item["score"] = int(item.get("score", 0)) + 2


def build_likely_affected_docs(
    target: Dict[str, object],
    neighborhood: Dict[str, object],
    entries: List[Dict[str, object]],
) -> List[Dict[str, object]]:
    docs: Dict[str, Dict[str, object]] = {}

    add_doc(docs, target.get("DOC_ID"), target.get("path"), "MUTATION_TARGET", 25, "TARGET")

    collections = [
        ("direct_dependencies", "DIRECT_DEPENDENCY", 10),
        ("reverse_dependencies", "REVERSE_DEPENDENCY", 8),
        ("recommended_retrieval_set", "RECOMMENDED_RETRIEVAL", 6),
        ("route_impact_neighbors", "ROUTE_IMPACT_NEIGHBOR", 7),
        ("shared_token_neighbors", "SHARED_TOPOLOGY", 3),
    ]

    for key, reason, weight in collections:
        values = neighborhood.get(key, [])
        if not isinstance(values, list):
            continue
        for item in values:
            if isinstance(item, dict):
                add_doc(docs, item.get("DOC_ID"), item.get("path"), reason, weight, key)

    overlaps = neighborhood.get("overlap_surfaces", [])
    if isinstance(overlaps, list):
        entries_by_doc = {str(entry.get("DOC_ID")): entry for entry in entries if entry.get("DOC_ID")}
        for overlap in overlaps:
            if not isinstance(overlap, dict):
                continue
            for doc_id in as_list(overlap.get("related_docs")):
                entry = entries_by_doc.get(doc_id, {})
                add_doc(docs, doc_id, entry.get("path"), "OVERLAP_SURFACE", 9, "overlap_surfaces")

    enrich_docs_from_inventory(docs, entries)

    out = list(docs.values())
    out.sort(key=lambda item: (-int(item.get("score", 0)), str(item.get("DOC_ID")), str(item.get("path"))))
    return out


def minimum_required_context(target: Dict[str, object], affected_docs: List[Dict[str, object]]) -> List[Dict[str, object]]:
    required_reasons = {
        "MUTATION_TARGET",
        "DIRECT_DEPENDENCY",
        "REVERSE_DEPENDENCY",
        "OVERLAP_SURFACE",
        "ROUTING_SURFACE",
    }
    required: List[Dict[str, object]] = []

    for item in affected_docs:
        reasons = set(as_list(item.get("reasons")))
        flags = set(as_list(item.get("risk_flags")))
        if "MUTATION_TARGET" in reasons or reasons.intersection(required_reasons) or "ROUTING_SURFACE" in flags:
            required.append({
                "DOC_ID": item.get("DOC_ID"),
                "path": item.get("path"),
                "why_required": sorted(reasons.union(flags).intersection(required_reasons.union({"MUTATION_TARGET", "ROUTING_SURFACE"}))),
            })

    if not required:
        required.append({
            "DOC_ID": target.get("DOC_ID"),
            "path": target.get("path"),
            "why_required": ["MUTATION_TARGET"],
        })

    return required[:15]


def risk_level_from_severity(severity: str, adjudication: str = "") -> str:
    if adjudication == "APPROVED_OVERLAP" or severity in NON_ACTIONABLE_SEVERITIES:
        return "LOW"
    if severity in HIGH_RISK_SEVERITIES:
        return "BLOCKING"
    if severity in REVIEW_RISK_SEVERITIES or severity == "UNKNOWN":
        return "REVIEW"
    return "LOW"


def overlap_risk_surfaces(neighborhood: Dict[str, object]) -> List[Dict[str, object]]:
    surfaces = []
    overlaps = neighborhood.get("overlap_surfaces", [])
    if not isinstance(overlaps, list):
        return surfaces

    for item in overlaps:
        if not isinstance(item, dict):
            continue
        severity = str(item.get("severity") or "UNKNOWN")
        adjudication = str(item.get("adjudication") or "UNADJUDICATED")
        surfaces.append({
            "type": "OVERLAP_SURFACE",
            "token": item.get("token"),
            "severity": severity,
            "adjudication": adjudication,
            "related_docs": as_list(item.get("related_docs")),
            "risk_level": risk_level_from_severity(severity, adjudication),
        })
    return surfaces


def vocab_risk_surfaces(vocab: Dict[str, object], affected_docs: List[Dict[str, object]]) -> List[Dict[str, object]]:
    affected_paths = {str(item.get("path")) for item in affected_docs if item.get("path") and item.get("path") != "UNKNOWN"}
    files = vocab.get("files", [])
    surfaces: List[Dict[str, object]] = []
    if not isinstance(files, list):
        return surfaces

    for file_item in files:
        if not isinstance(file_item, dict):
            continue
        path = str(file_item.get("path") or "")
        if path not in affected_paths:
            continue
        findings = file_item.get("findings", [])
        if not isinstance(findings, list):
            continue
        for finding in findings:
            if not isinstance(finding, dict):
                continue
            severity = str(finding.get("severity") or "REVIEW")
            surfaces.append({
                "type": "VOCABULARY_SURFACE",
                "path": path,
                "severity": severity,
                "finding": finding,
                "risk_level": risk_level_from_severity(severity, str(finding.get("adjudication") or "")),
            })
    return surfaces


def governance_state_surfaces(snapshot: Dict[str, object], trends: Dict[str, object]) -> List[Dict[str, object]]:
    surfaces: List[Dict[str, object]] = []

    if snapshot:
        snapshot_status = str(snapshot.get("status") or "UNKNOWN")
        if snapshot_status != "SAFE":
            surfaces.append({
                "type": "GOVERNANCE_SNAPSHOT_STATUS",
                "status": snapshot_status,
                "risk_level": "BLOCKING" if snapshot_status == "BLOCKED" else "REVIEW",
                "detail": "Latest governance snapshot is not SAFE.",
            })

    if trends:
        trend_status = str(trends.get("status") or "UNKNOWN")
        if trend_status not in {"STABLE", "NO_HISTORY"}:
            surfaces.append({
                "type": "GOVERNANCE_TREND_STATUS",
                "status": trend_status,
                "risk_level": "REVIEW",
                "risk_notes": trends.get("risk_notes", []),
            })

    return surfaces


def routing_risk_surfaces(affected_docs: List[Dict[str, object]]) -> List[Dict[str, object]]:
    surfaces = []
    for item in affected_docs:
        flags = set(as_list(item.get("risk_flags")))
        if "ROUTING_SURFACE" in flags:
            surfaces.append({
                "type": "ROUTING_SURFACE",
                "DOC_ID": item.get("DOC_ID"),
                "path": item.get("path"),
                "risk_level": "REVIEW",
                "reason": "Mutation may affect source routing, indexes, graph, or build-readiness routing.",
            })
    return surfaces


def artifact_availability_surfaces(paths: Dict[str, Path]) -> List[Dict[str, object]]:
    missing = [name for name, path in paths.items() if not path.exists()]
    if not missing:
        return []
    return [{
        "type": "MISSING_GENERATED_ARTIFACTS",
        "risk_level": "REVIEW",
        "missing": missing,
        "reason": "Mutation planning confidence is reduced when expected generated artifacts are absent.",
    }]


def build_risk_surfaces(
    neighborhood: Dict[str, object],
    vocab: Dict[str, object],
    snapshot: Dict[str, object],
    trends: Dict[str, object],
    affected_docs: List[Dict[str, object]],
    artifact_paths: Dict[str, Path],
) -> List[Dict[str, object]]:
    surfaces: List[Dict[str, object]] = []
    surfaces.extend(governance_state_surfaces(snapshot, trends))
    surfaces.extend(overlap_risk_surfaces(neighborhood))
    surfaces.extend(vocab_risk_surfaces(vocab, affected_docs))
    surfaces.extend(routing_risk_surfaces(affected_docs))
    surfaces.extend(artifact_availability_surfaces(artifact_paths))

    priority = {"BLOCKING": 0, "REVIEW": 1, "LOW": 2}
    surfaces.sort(key=lambda item: (priority.get(str(item.get("risk_level")), 9), str(item.get("type"))))
    return surfaces


def classify_blast_radius(affected_docs: List[Dict[str, object]], risk_surfaces: List[Dict[str, object]]) -> Dict[str, object]:
    affected_count = len(affected_docs)
    routing_count = sum(1 for doc in affected_docs if "ROUTING_SURFACE" in as_list(doc.get("risk_flags")))
    blocking_count = sum(1 for item in risk_surfaces if item.get("risk_level") == "BLOCKING")
    review_count = sum(1 for item in risk_surfaces if item.get("risk_level") == "REVIEW")

    if blocking_count:
        level = "BLOCKED"
        reason = "Blocking governance risk surface detected."
    elif affected_count > 15 or routing_count >= 3:
        level = "HIGH"
        reason = "Mutation touches a broad or routing-heavy source surface."
    elif affected_count > 6 or routing_count >= 1 or review_count >= 1:
        level = "MEDIUM"
        reason = "Mutation touches multiple docs or at least one review surface."
    else:
        level = "LOW"
        reason = "Mutation appears bounded with no active blocking or review surfaces."

    return {
        "level": level,
        "reason": reason,
        "affected_doc_count": affected_count,
        "routing_surface_count": routing_count,
        "blocking_surface_count": blocking_count,
        "review_surface_count": review_count,
    }


def recommended_sequence(blast_radius: Dict[str, object], risk_surfaces: List[Dict[str, object]]) -> List[Dict[str, object]]:
    blocked = blast_radius.get("level") == "BLOCKED"

    sequence = [
        {
            "step": 1,
            "phase": "CONFIRM_MUTATION_SCOPE",
            "action": "Confirm target DOC_ID/path, requested architectural change, and primary source-change classification.",
            "required": True,
        },
        {
            "step": 2,
            "phase": "READ_MINIMUM_CONTEXT",
            "action": "Read every document in minimum_required_retrieval_context before drafting source changes.",
            "required": True,
        },
        {
            "step": 3,
            "phase": "REVIEW_GOVERNANCE_SURFACES",
            "action": "Review overlap, vocabulary, routing, snapshot, and trend surfaces before mutation.",
            "required": True,
        },
    ]

    if blocked:
        sequence.append({
            "step": 4,
            "phase": "STOP_FOR_GOVERNANCE_BLOCKER",
            "action": "Resolve blocking governance surfaces before changing source.",
            "required": True,
        })
        return sequence

    sequence.extend([
        {
            "step": 4,
            "phase": "DRAFT_MUTATION_SKELETON",
            "action": "Prepare a bounded mutation skeleton that names target sections, expected routing updates, and validation expectations.",
            "required": True,
        },
        {
            "step": 5,
            "phase": "APPLY_SOURCE_MUTATION",
            "action": "Apply the smallest source change that satisfies the approved mutation scope.",
            "required": True,
        },
        {
            "step": 6,
            "phase": "UPDATE_ROUTING_SURFACES",
            "action": "Update affected repository indexes, domain indexes, routes, and maps when the mutation changes source existence, path, status, ownership, read order, behavior routing, authority routing, or dependency topology.",
            "required": bool(risk_surfaces),
        },
        {
            "step": 7,
            "phase": "RUN_VALIDATION_PIPELINE",
            "action": "Run the recommended validation pipeline and inspect generated artifacts for new actionable findings.",
            "required": True,
        },
        {
            "step": 8,
            "phase": "REGENERATE_AI_OPERATING_CONTEXT",
            "action": "Regenerate governance snapshot, trends, neighborhood, mutation plan, and AI packet after the source batch.",
            "required": True,
        },
    ])
    return sequence


def validation_pipeline(target: Dict[str, object]) -> Dict[str, List[str]]:
    target_ref = str(target.get("DOC_ID") or target.get("path") or "<TARGET_DOC_ID_OR_PATH>")
    return {
        "pre_mutation": [
            "python tools/zpe_inventory.py",
            f"python tools/zpe_route_impact.py {target_ref}",
            f"python tools/zpe_neighborhood.py {target_ref}",
            f"python tools/zpe_mutation_plan.py --target {target_ref}",
        ],
        "post_mutation": [
            "python tools/zpe_inventory.py",
            "python tools/zpe_overlap_check.py",
            "python tools/zpe_vocab_check.py",
            f"python tools/zpe_route_impact.py {target_ref}",
            f"python tools/zpe_neighborhood.py {target_ref}",
            "python tools/zpe_governance_snapshot.py --history",
            "python tools/zpe_governance_trends.py",
            f"python tools/zpe_mutation_plan.py --target {target_ref}",
            "python tools/zpe_ai_packet.py",
        ],
    }


def blocking_conditions(risk_surfaces: List[Dict[str, object]]) -> List[Dict[str, object]]:
    return [item for item in risk_surfaces if item.get("risk_level") == "BLOCKING"]


def build_mutation_plan(
    target_arg: str,
    change_summary: str,
    change_type: str,
    neighborhood: Dict[str, object],
    inventory: Dict[str, object],
    vocab: Dict[str, object],
    snapshot: Dict[str, object],
    trends: Dict[str, object],
    artifact_paths: Dict[str, Path],
) -> Dict[str, object]:
    entries = load_entries(inventory)
    target = target_from_inputs(target_arg, neighborhood, entries)
    affected_docs = build_likely_affected_docs(target, neighborhood, entries)
    min_context = minimum_required_context(target, affected_docs)
    risks = build_risk_surfaces(neighborhood, vocab, snapshot, trends, affected_docs, artifact_paths)
    blast = classify_blast_radius(affected_docs, risks)

    return {
        "report_id": "ZPE_MUTATION_PLAN",
        "authority_limit": "AI_MUTATION_PLANNING_AID_NOT_DOCTRINE",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "target": target,
        "change_request": {
            "change_summary": change_summary or "UNSPECIFIED",
            "change_type": change_type or "UNSPECIFIED",
        },
        "governance_state": {
            "snapshot_status": snapshot.get("status", "UNKNOWN"),
            "trend_status": trends.get("status", "UNKNOWN"),
            "trend_risk_notes": trends.get("risk_notes", []),
        },
        "mutation_blast_radius": blast,
        "minimum_required_retrieval_context": min_context,
        "governance_risk_surfaces": risks,
        "likely_affected_docs": affected_docs[:30],
        "recommended_mutation_sequence": recommended_sequence(blast, risks),
        "recommended_validation_pipeline": validation_pipeline(target),
        "blocking_conditions": blocking_conditions(risks),
        "planning_notes": [
            "Generated artifacts are review aids and do not replace owning source documents.",
            "A mutation plan does not approve implementation work.",
            "Source changes that alter routing are incomplete until affected indexes, routes, and maps are updated or explicitly deferred by ACTIVE source.",
        ],
    }


def main(argv: Iterable[str] = sys.argv[1:]) -> int:
    parser = argparse.ArgumentParser(description="Generate governed mutation planning packet from ZPE retrieval neighborhood.")
    parser.add_argument("--target", default="", help="Target DOC_ID or path. Defaults to the target in the retrieval neighborhood.")
    parser.add_argument("--change-summary", default="", help="Human-readable summary of the intended source mutation.")
    parser.add_argument("--change-type", default="UNCLASSIFIED", help="Primary source-change classification when known.")
    parser.add_argument("--neighborhood", default=str(DEFAULT_NEIGHBORHOOD))
    parser.add_argument("--inventory", default=str(DEFAULT_INVENTORY))
    parser.add_argument("--overlap", default=str(DEFAULT_OVERLAP))
    parser.add_argument("--vocab", default=str(DEFAULT_VOCAB))
    parser.add_argument("--snapshot", default=str(DEFAULT_SNAPSHOT))
    parser.add_argument("--trends", default=str(DEFAULT_TRENDS))
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT))
    parser.add_argument("--print", action="store_true", dest="print_output")
    args = parser.parse_args(list(argv))

    artifact_paths = {
        "neighborhood": Path(args.neighborhood),
        "inventory": Path(args.inventory),
        "vocab": Path(args.vocab),
        "snapshot": Path(args.snapshot),
        "trends": Path(args.trends),
    }

    try:
        neighborhood = load_json(Path(args.neighborhood))
        if not neighborhood and not args.target:
            raise RuntimeError("retrieval neighborhood missing or empty; provide --target or generate latest_retrieval_neighborhood.json first")

        plan = build_mutation_plan(
            args.target,
            args.change_summary,
            args.change_type,
            neighborhood,
            load_json(Path(args.inventory)),
            load_json(Path(args.vocab)),
            load_json(Path(args.snapshot)),
            load_json(Path(args.trends)),
            artifact_paths,
        )
        text = json.dumps(plan, indent=2, sort_keys=True) + "\n"

        if args.print_output:
            print(text)
        else:
            output = Path(args.output)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(text, encoding="utf-8")
            print(f"Wrote mutation plan: {output}")
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
