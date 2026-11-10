"""Scoped acceptance must be supported by same-section structural evidence."""

from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))

from zpe_inventory import parse_source
from zpe_source_creation_protocol_verifier import validate_source_entry
from zpe_source_expansion_preflight import verify_existing_source
from zpe_source_sections import has_final_or_acceptance, scoped_acceptance_sections


BLOCK = """SECTION_ID: B093_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_REVIEW

ACCEPTANCE_CRITERIA:
- Verify that source review preserves the approval boundary.
"""


class ScopedAcceptanceTests(unittest.TestCase):
    def entry(self, text=BLOCK):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            path = root / "source.md"
            path.write_text("DOC_ID: ZPE-TEST-001\n" + text, encoding="utf-8")
            return parse_source(path, root)

    def assert_warning(self, entry, expected):
        findings = []
        verify_existing_source(entry, findings)
        self.assertEqual(expected, any(f["type"] == "NO_FINAL_RULE_OR_ACCEPTANCE_SECTION" for f in findings))
        findings = []
        validate_source_entry("source.md", entry, set(), findings)
        self.assertEqual(expected, any(f["type"] == "CHANGED_SOURCE_LACKS_FINAL_OR_ACCEPTANCE_SECTION" for f in findings))

    def test_approved_types_and_inventory_consumers(self):
        for section_type in ("VALIDATION", "CHECKLIST"):
            with self.subTest(section_type=section_type):
                entry = self.entry(BLOCK.replace("VALIDATION", section_type))
                self.assertTrue(has_final_or_acceptance(entry))
                self.assert_warning(entry, False)

    def test_legacy_literal_ids_remain_compatible(self):
        for section_id in ("FINAL_RULE", "ACCEPTANCE_CHECK"):
            self.assertTrue(has_final_or_acceptance({"SECTION_ID": [section_id]}))

    def test_old_inventory_does_not_infer_scoped_acceptance_from_name(self):
        entry = {"SECTION_ID": ["B093_ACCEPTANCE_CHECK"]}
        self.assertFalse(has_final_or_acceptance(entry))
        self.assert_warning(entry, True)

    def test_negative_source_regressions(self):
        invalid_blocks = {
            "wrong_type": BLOCK.replace("VALIDATION", "CONTRACT"),
            "non_grammar_type": BLOCK.replace("VALIDATION", "ACCEPTANCE_CHECK"),
            "non_grammar_acceptance_type": BLOCK.replace("VALIDATION", "ACCEPTANCE"),
            "example_type": BLOCK.replace("VALIDATION", "EXAMPLE"),
            "missing_scope": BLOCK.replace("SECTION_SCOPE:\n- SOURCE_REVIEW\n", ""),
            "empty_scope": BLOCK.replace("- SOURCE_REVIEW", ""),
            "empty_criteria": BLOCK.split("- Verify")[0],
            "placeholder_criteria": BLOCK.split("- Verify")[0] + "- TBD\n",
            "whitespace_criteria": BLOCK.split("- Verify")[0] + "-   \n",
            "wrong_field": BLOCK.replace("ACCEPTANCE_CRITERIA:", "NOT_ACCEPTANCE_CRITERIA:"),
            "lookalike_id": BLOCK.replace("B093_ACCEPTANCE_CHECK", "B093_ACCEPTANCE_CHECK_NOTES"),
            "acceptance_in_name": BLOCK.replace("B093_ACCEPTANCE_CHECK", "NON_ACCEPTANCE_AND_STOP_CONDITIONS"),
            "field_in_neighbor": BLOCK.replace("ACCEPTANCE_CRITERIA:", "SECTION_ID: NEXT_SECTION\nACCEPTANCE_CRITERIA:"),
            "field_after_separator": BLOCK.replace("ACCEPTANCE_CRITERIA:", "---\nACCEPTANCE_CRITERIA:"),
            "duplicate_type": BLOCK + "SECTION_TYPE: CONTRACT\n",
            "duplicate_criteria": BLOCK + "ACCEPTANCE_CRITERIA:\n- Second declaration\n",
            "duplicate_id": BLOCK + "---\n" + BLOCK,
            "fenced_example": "```text\n" + BLOCK + "```\n",
            "tilde_example": "~~~~text\n" + BLOCK + "~~~~\n",
            "comment_example": "<!--\n" + BLOCK + "-->\n",
        }
        for name, text in invalid_blocks.items():
            with self.subTest(name=name):
                self.assertEqual([], scoped_acceptance_sections(text))
                self.assert_warning(self.entry(text), True)

    def test_evidence_must_match_inventory_and_have_valid_shape(self):
        entry = self.entry()
        evidence = entry["SCOPED_ACCEPTANCE_SECTIONS"]
        cases = [
            {"SECTION_ID": ["OTHER"], "SCOPED_ACCEPTANCE_SECTIONS": evidence},
            {"SECTION_ID": ["B093_ACCEPTANCE_CHECK"] * 2, "SCOPED_ACCEPTANCE_SECTIONS": evidence},
            {"SECTION_ID": ["B093_ACCEPTANCE_CHECK"], "SCOPED_ACCEPTANCE_SECTIONS": True},
            {"SECTION_ID": ["B093_ACCEPTANCE_CHECK"], "SCOPED_ACCEPTANCE_SECTIONS": [True, {}]},
            {"SECTION_ID": ["B093_ACCEPTANCE_CHECK"], "SCOPED_ACCEPTANCE_SECTIONS": [dict(evidence[0], ACCEPTANCE_CRITERIA=[])]},
        ]
        for malformed in cases:
            self.assertFalse(has_final_or_acceptance(malformed))
            self.assert_warning(malformed, True)

    def test_scoped_acceptance_does_not_hide_other_findings(self):
        entry = self.entry()
        findings = []
        verify_existing_source(entry, findings)
        self.assertIn("REQUIRED_METADATA_MISSING", {f["type"] for f in findings})
        findings = []
        validate_source_entry("source.md", entry, {"source.md"}, findings)
        types = {f["type"] for f in findings}
        self.assertTrue({"CHANGED_SOURCE_METADATA_INCOMPLETE", "CHANGED_SOURCE_NOT_ACTIVE", "REPOSITORY_SOURCE_INDEX_NOT_CHANGED"}.issubset(types))

    def test_missing_section_ids_remains_high(self):
        entry = {"SECTION_ID": [], "SCOPED_ACCEPTANCE_SECTIONS": scoped_acceptance_sections(BLOCK)}
        findings = []
        verify_existing_source(entry, findings)
        self.assertIn("NO_SECTION_IDS", {f["type"] for f in findings})
        findings = []
        validate_source_entry("source.md", entry, set(), findings)
        self.assertIn("CHANGED_SOURCE_HAS_NO_SECTION_IDS", {f["type"] for f in findings})


if __name__ == "__main__":
    unittest.main()
