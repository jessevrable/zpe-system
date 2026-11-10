"""Exact-owner receipts and lifecycle context must never hide source drift."""
from __future__ import annotations

import copy
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from zpe_overlap_check import adjudicate, build_overlap_report, load_overrides


class OverlapAdjudicationTests(unittest.TestCase):
    token = "OWNS:TEST_BOUNDARY"

    def setUp(self):
        self.entries = [
            {"DOC_ID": "ZPE-A", "path": "10-domains/a.md", "STATUS": "ACTIVE", "OWNS": ["TEST_BOUNDARY"]},
            {"DOC_ID": "ZPE-B", "path": "10-domains/b.md", "STATUS": "ACTIVE", "OWNS": ["TEST_BOUNDARY"]},
        ]
        # Synthetic receipt, not repository approval evidence.
        self.receipt = {
            "status": "APPROVED_SHARED_BOUNDARY", "reason": "Synthetic test boundary.",
            "binding": {"schema_version": 1, "owners": [
                {key: entry[key] for key in ("DOC_ID", "path", "STATUS")} for entry in self.entries
            ]},
        }
        self.overrides = {"approved_review_overlaps": {self.token: self.receipt}}

    def row(self):
        return build_overlap_report(self.entries, self.overrides)["collisions"][self.token]

    def assert_review(self, issue):
        row = self.row()
        self.assertEqual(row["base_severity"], "REVIEW")
        self.assertEqual(row["severity"], "REVIEW")
        self.assertEqual(row["adjudication"], "REVIEW_REQUIRED")
        self.assertEqual(row["adjudication_issue"], issue)
        self.assertEqual(build_overlap_report(self.entries, self.overrides)["actionable_collision_count"], 1)

    def test_exact_match_and_order_independence(self):
        self.entries.reverse()
        self.assertEqual(self.row()["severity"], "APPROVED")
        self.assertEqual(build_overlap_report(self.entries, self.overrides)["collision_count"], 1)

    def test_changed_owner_path_and_status(self):
        for key, value in (("DOC_ID", "ZPE-C"), ("path", "90-archive/b.md"), ("STATUS", "HISTORICAL")):
            with self.subTest(key=key):
                original = self.entries[1][key]
                self.entries[1][key] = value
                self.assert_review("OWNER_BINDING_MISMATCH")
                self.entries[1][key] = original

    def test_extra_owner(self):
        self.entries.append({"DOC_ID": "ZPE-C", "path": "c.md", "STATUS": "ACTIVE", "OWNS": ["TEST_BOUNDARY"]})
        self.assert_review("OWNER_BINDING_MISMATCH")

    def test_removed_owner(self):
        self.receipt["binding"]["owners"].append({"DOC_ID": "ZPE-C", "path": "c.md", "STATUS": "ACTIVE"})
        self.assert_review("OWNER_BINDING_MISMATCH")

    def test_legacy_three_argument_call_cannot_approve_bound_receipt(self):
        result = adjudicate(self.token, "REVIEW", self.overrides)
        self.assertEqual(result["adjudication"], "REVIEW_REQUIRED")
        self.assertEqual(result["adjudication_issue"], "INVALID_CURRENT_OWNERS")

    def test_unknown_missing_and_malformed_current_status(self):
        for status in ("FUTURE", "active", "", None, ["ACTIVE"]):
            with self.subTest(status=status):
                self.entries[1]["STATUS"] = status
                self.assert_review("INVALID_CURRENT_OWNERS")
                self.assertIn("UNKNOWN", self.row()["owner_contexts"])

    def test_legacy_receipt(self):
        del self.receipt["binding"]
        self.assert_review("MISSING_OWNER_BINDING")
        self.assertEqual(adjudicate(self.token, "REVIEW", self.overrides)["adjudication"], "REVIEW_REQUIRED")

    def test_malformed_receipts_and_bindings(self):
        cases = [None, [], "approved", {}, {"status": []},
                 {"status": "APPROVED_SHARED_BOUNDARY", "reason": " "}]
        for decision in cases:
            with self.subTest(decision=decision):
                self.overrides["approved_review_overlaps"][self.token] = decision
                self.assert_review("MALFORMED_RECEIPT")
        self.overrides["approved_review_overlaps"][self.token] = self.receipt
        for binding in ([], {}, {"schema_version": True}, {"schema_version": 2}, {"schema_version": 1, "owners": []}):
            with self.subTest(binding=binding):
                self.receipt["binding"] = binding
                self.assert_review("MALFORMED_OWNER_BINDING")

    def test_invalid_bound_identity(self):
        original = copy.deepcopy(self.receipt["binding"])
        for key, value in (("DOC_ID", ""), ("STATUS", "FUTURE"), ("path", "../a.md"), ("path", "C:/a.md"), ("path", "/a.md")):
            with self.subTest(key=key, value=value):
                self.receipt["binding"] = copy.deepcopy(original)
                self.receipt["binding"]["owners"][0][key] = value
                self.assert_review("MALFORMED_OWNER_BINDING")
        self.receipt["binding"] = original
        self.receipt["binding"]["owners"].append(copy.deepcopy(original["owners"][0]))
        self.assert_review("MALFORMED_OWNER_BINDING")

    def test_high_never_approved_even_with_matching_binding(self):
        for entry in self.entries:
            entry["OWNS"] = ["SOURCE_OF_TRUTH"]
        self.token = "OWNS:SOURCE_OF_TRUTH"
        self.overrides = {"approved_review_overlaps": {self.token: self.receipt}}
        row = self.row()
        self.assertEqual(row["base_severity"], "HIGH")
        self.assertEqual(row["severity"], "HIGH")
        self.assertEqual(row["adjudication"], "REVIEW_REQUIRED")

    def test_active_historical_draft_and_other_rows_retained(self):
        entries = []
        for index, status in enumerate(("ACTIVE", "HISTORICAL", "DRAFT", "INTEGRATED", "SUPERSEDED", "REJECTED", "IMPLEMENTED", "FUTURE")):
            entries.append({"DOC_ID": f"ZPE-{index}", "path": f"{index}.md", "STATUS": status,
                            "OWNS": ["TEST_BOUNDARY", "SOURCE_OF_TRUTH", "HISTORICAL_TEST", "MIGRATION_TRACE"]})
        report = build_overlap_report(entries, {})
        self.assertEqual(report["collision_count"], 4)
        self.assertEqual(report["severity_counts"], {"REVIEW": 1, "HIGH": 1, "LOW": 1, "IGNORE": 1})
        self.assertEqual(report["severity_counts"], report["base_severity_counts"])
        self.assertEqual(report["actionable_collision_count"], 3)
        for row in report["collisions"].values():
            self.assertEqual(len(row["owners"]), 8)
            self.assertEqual(row["active_owner_count"], 1)
            self.assertEqual(row["status_context"], "MIXED")
            self.assertEqual(row["owner_contexts"], ["ACTIVE", "DRAFT", "HISTORICAL", "OTHER_LIFECYCLE", "UNKNOWN"])

    def test_historical_only_collision_is_not_exempt(self):
        for entry in self.entries:
            entry["STATUS"] = "HISTORICAL"
        self.overrides = {}
        self.assertEqual(self.row()["status_context"], "HISTORICAL")
        self.assertEqual(self.row()["severity"], "REVIEW")

    def test_refactor_stays_high_and_precedes_approval(self):
        self.overrides["requires_refactor_overlaps"] = {self.token: {"reason": "Synthetic refactor"}}
        self.assertEqual(self.row()["severity"], "HIGH")
        self.assertEqual(self.row()["adjudication"], "REQUIRES_REFACTOR")

    def test_repository_legacy_intent_is_preserved_not_auto_bound(self):
        root = Path(__file__).resolve().parents[1]
        policy = load_overrides(root / "tools/zpe_overlap_policy_overrides.json")
        self.assertEqual(len(policy["approved_review_overlaps"]), 8)
        for token, receipt in policy["approved_review_overlaps"].items():
            self.assertTrue(receipt["reason"])
            self.assertNotIn("binding", receipt)
            self.assertEqual(adjudicate(token, "REVIEW", policy)["adjudication"], "REVIEW_REQUIRED")


if __name__ == "__main__":
    unittest.main()
