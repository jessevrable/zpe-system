"""Discovery/resolution regressions: fixtures are not doctrine; archives survive."""

from __future__ import annotations

import os
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))

from zpe_changed_file_targets import source_metadata_by_path
from zpe_inventory import build_inventory
from zpe_mutation_plan import enrich_docs_from_inventory, find_entry
from zpe_neighborhood import build_neighborhood
from zpe_required_reading_packet import build_doc_index, build_packet
from zpe_route_impact import find_target
from zpe_source_discovery import SKIP_DIRS, find_source, index_by_doc_id, iter_markdown_files
from zpe_stale_route_scan import iter_markdown as stale_markdown


class DiscoveryTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        # A skipped word in an ancestor must not hide the repository itself.
        self.root = Path(self.temp.name) / "tests" / "repo"
        self.root.mkdir(parents=True)

    def source(self, path, doc_id="ZPE-TEST-001", status="ACTIVE", depends_on=()):
        target = self.root / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(
            f"DOC_ID: {doc_id}\nDOC_TITLE: Test source\nDOC_TYPE: CONTRACT\nSTATUS: {status}\n"
            + "DEPENDS_ON:\n" + "".join(f"- {item}\n" for item in depends_on),
            encoding="utf-8",
        )
        return target

    def test_prunes_fixtures_dependencies_and_outputs_before_descent(self):
        self.source("10-domains/current.md")
        self.source("90-archive/old.md", status="SUPERSEDED")
        self.source("README.md", "ZPE-000")
        for directory in SKIP_DIRS:
            self.source(f"{directory}/fake.md", "ZPE-FAKE")
            self.source(f"10-domains/{directory}/nested.md", "ZPE-FAKE")
        original = os.scandir

        def guard(path):
            relative = Path(path).relative_to(self.root)
            self.assertFalse(set(relative.parts) & SKIP_DIRS, f"entered {path}")
            return original(path)

        with patch.object(os, "scandir", side_effect=guard):
            actual = [p.relative_to(self.root).as_posix() for p in iter_markdown_files(self.root)]
        self.assertEqual(["10-domains/current.md", "90-archive/old.md", "README.md"], actual)
        self.assertEqual(3, len(build_inventory(self.root)))
        self.assertEqual(set(actual), set(source_metadata_by_path(self.root)))
        self.assertEqual(["10-domains/current.md", "README.md"],
                         [p.relative_to(self.root).as_posix() for p in stale_markdown(self.root)])

    def test_file_and_directory_symlinks_are_not_read(self):
        outside = Path(self.temp.name) / "outside"
        outside.mkdir()
        (outside / "linked.md").write_text("DOC_ID: LINKED\nSTATUS: ACTIVE\n", encoding="utf-8")
        try:
            (self.root / "linked-file.md").symlink_to(outside / "linked.md")
            (self.root / "linked-directory").symlink_to(outside, target_is_directory=True)
        except OSError as exc:
            self.skipTest(f"Host cannot create symlinks: {exc}")
        self.assertEqual([], list(iter_markdown_files(self.root)))

    def test_active_metadata_wins_in_either_order_and_archive_remains_addressable(self):
        active = {"DOC_ID": "ZPE-X", "STATUS": "ACTIVE", "path": "10-domains/x.md"}
        archive = {"DOC_ID": "ZPE-X", "STATUS": "SUPERSEDED", "path": "90-archive/x.md"}
        for entries in ([active, archive], [archive, active]):
            self.assertIs(active, index_by_doc_id(entries)["ZPE-X"])
            self.assertIs(active, find_target(entries, "ZPE-X"))
            self.assertIs(archive, find_source(entries, "90-archive/x.md"))
            self.assertIs(archive, find_entry(entries, "ZPE-X", "90-archive/x.md"))

    def test_duplicate_active_and_unresolved_history_are_not_chosen_by_path_or_recency(self):
        for status in ("ACTIVE", "SUPERSEDED"):
            entries = [
                {"DOC_ID": "ZPE-X", "STATUS": status, "path": "a.md", "VERSION": "9"},
                {"DOC_ID": "ZPE-X", "STATUS": status, "path": "b.md", "VERSION": "1"},
            ]
            with self.assertRaisesRegex(RuntimeError, "ambiguous DOC_ID ZPE-X"):
                index_by_doc_id(entries)
            self.assertEqual("a.md", find_source(entries, "a.md")["path"])

    def test_required_reading_prefers_current_and_ignores_fixture_and_generated_ids(self):
        self.source("10-domains/x.md", "ZPE-X")
        archived = self.source("90-archive/x.md", "ZPE-X", "SUPERSEDED")
        self.source("tests/fixtures/x.md", "ZPE-X")
        self.source("80-generated-inventory/report.md", "ZPE-X")
        self.assertEqual({"ZPE-X": "10-domains/x.md"}, build_doc_index(self.root))
        self.assertTrue(archived.exists())
        self.assertEqual(2, len(build_inventory(self.root)))

    def test_neighborhood_and_mutation_enrichment_do_not_replace_current_with_archive(self):
        active = {"DOC_ID": "ZPE-X", "STATUS": "ACTIVE", "path": "10-domains/x.md"}
        archive = {"DOC_ID": "ZPE-X", "STATUS": "SUPERSEDED", "path": "90-archive/x.md"}
        target = {"DOC_ID": "ZPE-T", "STATUS": "ACTIVE", "path": "10-domains/t.md", "DEPENDS_ON": ["ZPE-X"]}
        entries = [target, active, archive]
        neighborhood = build_neighborhood("ZPE-T", {"entries": entries}, {}, {})
        self.assertEqual("10-domains/x.md", neighborhood["direct_dependencies"][0]["path"])
        recommendation = next(item for item in neighborhood["recommended_retrieval_set"] if item["DOC_ID"] == "ZPE-X")
        self.assertEqual("10-domains/x.md", recommendation["path"])
        docs = {"ZPE-X": {"DOC_ID": "ZPE-X", "path": "10-domains/x.md", "score": 0}}
        enrich_docs_from_inventory(docs, entries)
        self.assertNotIn("NON_ACTIVE_STATUS:SUPERSEDED", docs["ZPE-X"].get("risk_flags", []))
        docs["ZPE-X"]["path"] = "90-archive/x.md"
        enrich_docs_from_inventory(docs, entries)
        self.assertIn("NON_ACTIVE_STATUS:SUPERSEDED", docs["ZPE-X"].get("risk_flags", []))

    def test_stale_generated_context_is_not_presented_as_latest_reading(self):
        self.source("README.md", "ZPE-000")
        directory = self.root / "80-generated-inventory"
        directory.mkdir()
        (directory / "latest_governance_dashboard.md").write_text("Old SAFE report", encoding="utf-8")
        snapshot = directory / "latest_governance_snapshot.json"
        snapshot.write_text(json.dumps({"git_sha": "a" * 40}), encoding="utf-8")
        with patch("zpe_required_reading_packet.subprocess.check_output", return_value="b" * 40):
            packet = build_packet(self.root, "README.md")
        self.assertEqual("STALE_OR_UNVERIFIED", packet["governance_context_provenance"]["status"])
        self.assertFalse(any("80-generated" in row["path"] for row in packet["required_reading"]))
        with patch("zpe_required_reading_packet.subprocess.check_output", return_value="a" * 40):
            packet = build_packet(self.root, "README.md")
        self.assertEqual("MATCHING_COMMIT_REVIEW_REQUIRED", packet["governance_context_provenance"]["status"])
        self.assertTrue(any(row["reason"] == "GENERATED_GOVERNANCE_CONTEXT_VERIFY_FRESHNESS" for row in packet["required_reading"]))


if __name__ == "__main__":
    unittest.main()
