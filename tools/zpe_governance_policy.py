"""Shared policy constants for ZPE Source Ops tooling.

This module is tooling policy, not source doctrine. It helps generated reports distinguish
intentional source-system patterns from governance risks.
"""

ALLOWED_SHARED_TOKENS = {
    "HISTORICAL_TRACE_POINTER",
    "SUPERSESSION_TRACE",
    "OLD_APP_PATH_REFERENCE",
    "ARCHIVED_SOURCE_REFERENCE",
    "APP_DOC_RECLASSIFICATION_TRACE",
    "ACTIVITY_DOMAIN_MIGRATION_TRACE",
    "APP_DOMAIN_MIGRATION_TRACE",
    "AUTHORIZATION_DOMAIN_MIGRATION_TRACE",
    "OPTION_B_MIGRATION_TRACE",
    "MIGRATION_TRACE",
    "SOURCE_MIGRATION_TRACE",
}

LOW_RISK_TOKEN_PREFIXES = (
    "OLD_",
    "HISTORICAL_",
    "ARCHIVED_",
)

HIGH_RISK_SHARED_TOKENS = {
    "SOURCE_OF_TRUTH",
    "OPERATIONAL_TRUTH",
    "OFFICIAL_STATE",
    "AUTHORITY_BOUNDARY",
    "ACTION_AUTHORIZATION",
    "VISIBILITY_AUTHORIZATION",
    "MUTATION_AUTHORITY",
    "COMPUTATIONAL_AUTHORITY",
    "OFFICIAL_COMPLETION_BOUNDARY",
    "VALIDATION_BOUNDARY",
    "IMPLEMENTATION_GATING",
    "CURRENT_TRUTH_SELECTION",
}

VOCABULARY_ALIASES = {
    "operational truth": ["runtime truth", "live truth"],
    "projection sandbox": ["projection simulator", "projection tool"],
    "source of truth": ["single source of truth"],
}

FORBIDDEN_TERMS = {
    "master doc": "Prefer retrieval-first/source-index terminology unless explicitly intended.",
    "freeform simulation": "Projection terminology should stay bounded and doctrine-consistent.",
}

STATUS_THRESHOLDS = {
    "blocked_high_risk_overlap_count": 1,
    "caution_total_overlap_count": 3,
    "caution_vocab_finding_count": 10,
}


def overlap_severity(token: str) -> str:
    """Return IGNORE, LOW, HIGH, or REVIEW for a shared overlap token."""
    raw = token.split(":", 1)[-1]
    if raw in ALLOWED_SHARED_TOKENS:
        return "IGNORE"
    if raw.startswith(LOW_RISK_TOKEN_PREFIXES):
        return "LOW"
    if raw in HIGH_RISK_SHARED_TOKENS:
        return "HIGH"
    return "REVIEW"
