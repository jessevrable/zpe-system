"""Lifecycle context is visible without suppressing complexity evidence."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))

from zpe_source_complexity_review import build_entry, build_report


def source(status="ACTIVE", doc_id="ZPE-TEST-001"):
    return {
        "DOC_ID": doc_id,
        "DOC_TITLE": "Review fixture",
        "DOC_TYPE": "CONTRACT",
        "STATUS": status,
        "path": f"10-domains/test/{doc_id}.md",
        "DEPENDS_ON": [f"DEP-{i}" for i in range(25)],
        "OWNS": [f"OWN-{i}" for i in range(20)],
        "PRIMARY_SCOPE": ["TEST_SCOPE"],
        "RELATED_DOCS": ["test-related.md"],
        "RULE_ID": ["TEST_RULE"],
        "SECTION_ID": ["TEST_SECTION"],
    }


class ComplexityLifecycleTests(unittest.TestCase):
    def test_status_is_context_only_for_all_lifecycle_values(self):
        baseline = build_entry(source())
        for status in ("ACTIVE", "HISTORICAL", "SUPERSEDED", "DRAFT", "INTEGRATED", "UNRECOGNIZED"):
            with self.subTest(status=status):
                row = build_entry(source(status))
                self.assertEqual(status, row["STATUS"])
                self.assertEqual(
                    {k: v for k, v in baseline.items() if k != "STATUS"},
                    {k: v for k, v in row.items() if k != "STATUS"},
                )
                self.assertTrue(row["actionable"])
                self.assertEqual("UNEXPECTED_COMPLEXITY_PRESSURE", row["policy_status"])

    def test_missing_blank_or_malformed_status_is_unknown(self):
        for value in (None, "", "  ", [], {"status": "ACTIVE"}):
            with self.subTest(value=value):
                row = build_entry(source(value))
                self.assertEqual("UNKNOWN", row["STATUS"])
                self.assertTrue(row["actionable"])

    def test_status_is_normalized_without_promoting_it(self):
        self.assertEqual("DRAFT", build_entry(source(" draft "))["STATUS"])
        self.assertEqual("INTEGRATED", build_entry(source("integrated"))["STATUS"])

    def test_report_keeps_historical_and_unknown_rows_and_counts(self):
        entries = [source(status, f"ZPE-TEST-{i:03}") for i, status in enumerate(
            ("ACTIVE", "ACTIVE", "HISTORICAL", "DRAFT", None), start=1
        )]
        with tempfile.TemporaryDirectory() as temp:
            inventory = Path(temp) / "inventory.json"
            inventory.write_text(json.dumps({"entries": entries}), encoding="utf-8")
            report = build_report(inventory)
        self.assertEqual(5, report["entry_count"])
        self.assertEqual(5, report["raw_review_surface_count"])
        self.assertEqual(5, report["actionable_review_surface_count"])
        expected = {"ACTIVE": 2, "HISTORICAL": 1, "DRAFT": 1, "UNKNOWN": 1}
        self.assertEqual(expected, report["source_status_counts"])
        self.assertEqual(expected, report["actionable_source_status_counts"])
        self.assertEqual({e["DOC_ID"] for e in entries}, {e["DOC_ID"] for e in report["all_entries"]})

    def test_existing_role_policy_and_raw_score_are_preserved(self):
        row = build_entry(source("DRAFT", "ZPE-VOCAB-2"))
        self.assertEqual("DRAFT", row["STATUS"])
        self.assertEqual(120, row["complexity_score"])
        self.assertEqual("HIGH_REVIEW", row["raw_severity"])
        self.assertEqual("APPROVED_CENTRAL_HUB", row["policy_status"])
        self.assertFalse(row["actionable"])


if __name__ == "__main__":
    unittest.main()
