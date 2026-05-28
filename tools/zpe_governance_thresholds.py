#!/usr/bin/env python3
"""Shared governance status threshold policy for generated ZPE artifacts.

This module centralizes generated governance status interpretation so snapshot,
AI packet, dashboard, and future reporting tools do not drift into separate
threshold definitions. It is tooling policy for generated observability only;
it does not define source doctrine, approve changes, mutate source, or authorize
merge decisions.
"""

from __future__ import annotations

from typing import Dict, Tuple

SAFE = "SAFE"
CAUTION = "CAUTION"
BLOCKED = "BLOCKED"
WATCH = "WATCH"
NO_HISTORY = "NO_HISTORY"
UNKNOWN = "UNKNOWN"


def _count(mapping: object, key: str) -> int:
    if not isinstance(mapping, dict):
        return 0
    try:
        return int(mapping.get(key, 0) or 0)
    except Exception:
        return 0


def determine_governance_status(
    *,
    overlap_severity_counts: object,
    vocab_severity_counts: object,
    actionable_overlap_count: int,
    actionable_vocab_count: int,
    trend_status: str = NO_HISTORY,
) -> Tuple[str, str]:
    """Return a generated governance status and human-readable reason.

    Threshold semantics:
    - HIGH overlap or vocabulary findings block generated governance readiness.
    - WATCH trend state places generated governance readiness in caution.
    - Any REVIEW severity or actionable overlap/vocabulary finding places generated
      governance readiness in caution.
    - No active instability indicators is safe.
    """

    overlap_high = _count(overlap_severity_counts, "HIGH")
    vocab_high = _count(vocab_severity_counts, "HIGH")
    overlap_review = _count(overlap_severity_counts, "REVIEW")
    vocab_review = _count(vocab_severity_counts, "REVIEW")

    actionable_overlap = int(actionable_overlap_count or 0)
    actionable_vocab = int(actionable_vocab_count or 0)
    normalized_trend = str(trend_status or NO_HISTORY)

    if overlap_high >= 1 or vocab_high >= 1:
        return (BLOCKED, "High-risk governance finding detected.")
    if normalized_trend == WATCH:
        return (CAUTION, "Governance trend report indicates watch state.")
    if overlap_review >= 1 or actionable_overlap >= 1 or vocab_review >= 1 or actionable_vocab >= 1:
        return (CAUTION, "Actionable governance review indicators detected.")
    return (SAFE, "No actionable governance instability indicators detected.")
