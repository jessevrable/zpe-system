"""Structural scoped-acceptance evidence, not source approval or validation.

ZPE-SPEC-1 requires addressable, typed, scoped sections. Retain the existing
literal FINAL_RULE/ACCEPTANCE_CHECK fallback for older inventory files. A scoped
name alone is not evidence: require an approved validation/checklist type and
criteria in that same section. Other grammar defects remain validator concerns.
"""

from __future__ import annotations

import re
from collections import Counter
from typing import Mapping

SCOPED_ID = re.compile(r"[A-Z0-9]+(?:_[A-Z0-9]+)*_ACCEPTANCE_CHECK\Z")
FIELD = re.compile(r"^([A-Z][A-Z0-9_]*):[ \t]*(.*)$")
PLACEHOLDERS = {"NONE", "N/A", "TBD", "TODO", "PENDING"}


def meaningful_list(value: object) -> bool:
    return isinstance(value, list) and bool(value) and all(
        isinstance(item, str) and bool(item.strip())
        and item.strip().upper() not in PLACEHOLDERS for item in value
    )


def valid_scoped_acceptance(section: Mapping[str, object]) -> bool:
    section_id = section.get("SECTION_ID")
    return (
        isinstance(section_id, str) and SCOPED_ID.fullmatch(section_id) is not None
        and section.get("SECTION_TYPE") in ("VALIDATION", "CHECKLIST")
        and meaningful_list(section.get("SECTION_SCOPE"))
        and meaningful_list(section.get("ACCEPTANCE_CRITERIA"))
    )


def scoped_acceptance_sections(text: str) -> list[dict[str, object]]:
    """Extract unambiguous scoped acceptance blocks, excluding fenced examples.

    Separators and every SECTION_ID terminate a block, so missing fields cannot
    be borrowed from its neighbor. Duplicate IDs/fields do not supply evidence.
    """
    sections: list[dict[str, object]] = []
    current: dict[str, object] | None = None
    seen: set[str] = set()
    invalid = False
    active_list: str | None = None
    fence: str | None = None
    ids: list[str] = []

    def finish() -> None:
        if current is not None and not invalid and valid_scoped_acceptance(current):
            sections.append(current)

    # HTML comments are not source declarations either.
    text = re.sub(r"<!--.*?(?:-->|\Z)", "", text, flags=re.DOTALL)
    for line in text.splitlines():
        marker = re.match(r"^ {0,3}(`{3,}|~{3,})", line)
        if fence is not None:
            if re.fullmatch(r" {0,3}" + re.escape(fence[0]) + "{" + str(len(fence)) + r",}[ \t]*", line):
                fence = None
            continue
        if marker:
            fence = marker.group(1)
            active_list = None
            continue
        field = FIELD.fullmatch(line)
        if line.strip() == "---" or (field and field.group(1) == "SECTION_ID"):
            finish()
            current, seen, invalid, active_list = None, set(), False, None
            if field:
                section_id = field.group(2).strip()
                ids.append(section_id)
                current = {"SECTION_ID": section_id}
                seen.add("SECTION_ID")
            continue
        if current is None:
            continue
        if field:
            key, value = field.group(1), field.group(2).strip()
            active_list = None
            if key in ("SECTION_TYPE", "SECTION_SCOPE", "ACCEPTANCE_CRITERIA"):
                invalid = invalid or key in seen
                seen.add(key)
                current[key] = value if value or key == "SECTION_TYPE" else []
                if isinstance(current[key], list):
                    active_list = key
        elif active_list and line.startswith("- "):
            current[active_list].append(line[2:].strip())
        elif line.strip():
            active_list = None
    finish()
    counts = Counter(ids)
    return [section for section in sections if counts[section["SECTION_ID"]] == 1]


def has_final_or_acceptance(entry: Mapping[str, object]) -> bool:
    ids = entry.get("SECTION_ID", [])
    if not isinstance(ids, list):
        return False
    if "FINAL_RULE" in ids or "ACCEPTANCE_CHECK" in ids:
        return True
    evidence = entry.get("SCOPED_ACCEPTANCE_SECTIONS", [])
    if not isinstance(evidence, list):
        return False
    return any(
        isinstance(section, dict) and valid_scoped_acceptance(section)
        and ids.count(section["SECTION_ID"]) == 1
        for section in evidence
    )
