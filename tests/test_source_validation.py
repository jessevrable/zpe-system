"""Bounded metadata and qualified amendment-target validation regressions."""

from __future__ import annotations

import contextlib
import io
import re
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))

from zpe_validate_source import (
    LIST_METADATA, STRICT_METADATA, ValidationError, main, validate_file,
    validate_metadata, validate_qualified_targets,
)
from zpe_mission_eligibility import validate_changed_sources


class SourceValidationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)

    def source(self, name="source.md", doc_id="ZPE-TEST-001", status="ACTIVE", body=""):
        values = {"DOC_ID": doc_id, "DOC_TITLE": "Test", "DOC_TYPE": "CONTRACT", "STATUS": status}
        text = "".join(
            f"{key}:\n- NONE\n" if key in LIST_METADATA else f"{key}: {values.get(key, 'PENDING')}\n"
            for key in STRICT_METADATA
        )
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text + "\n---\n\nSECTION_ID: PURPOSE\nSECTION_TYPE: PURPOSE\nSECTION_SCOPE:\n- TEST\n" + body, encoding="utf-8")
        return path

    def test_strict_accepts_complete_header_and_body_repeated_fields(self):
        path = self.source(body="SUPERSEDES:\n- BODY_SCOPE\n")
        self.assertEqual([], validate_file(path, strict=True, repo_root=self.root))

    def test_strict_detects_b069_style_missing_fields_default_stays_compatible(self):
        path = self.source()
        path.write_text(path.read_text().replace("ACTIVE_AMENDMENTS:\n- NONE\n", "").replace("TAGS:\n- NONE\n", ""))
        self.assertEqual([], validate_file(path))
        self.assertEqual(["missing required metadata: ACTIVE_AMENDMENTS", "missing required metadata: TAGS"],
                         validate_file(path, strict=True, repo_root=self.root))

    def test_body_fields_cannot_fill_header_omissions(self):
        path = self.source(body="TAGS:\n- BODY\n")
        text = path.read_text().replace("TAGS:\n- NONE\n", "", 1)
        self.assertEqual(["missing required metadata: TAGS"], validate_metadata(text))

    def test_hidden_header_metadata_cannot_satisfy_required_fields(self):
        for key in ("TAGS", "ACTIVE_AMENDMENTS"):
            for start, end in (("<!--\n", "-->\n"), ("```text\n", "```\n"), ("~~~\n", "~~~\n")):
                with self.subTest(key=key, start=start):
                    path = self.source()
                    text = path.read_text().replace(f"{key}:\n- NONE\n", f"{start}{key}:\n- NONE\n{end}")
                    path.write_text(text)
                    self.assertEqual([f"missing required metadata: {key}"],
                                     validate_file(path, strict=True, repo_root=self.root))

    def test_hidden_header_section_does_not_truncate_metadata_or_duplicate_section(self):
        for start, end in (("<!--\n", "-->\n"), ("```text\n", "```\n"), ("~~~\n", "~~~\n")):
            with self.subTest(start=start):
                path = self.source()
                text = path.read_text().replace("OWNER: PENDING\n", f"OWNER: PENDING\n{start}SECTION_ID: PURPOSE\n{end}")
                path.write_text(text)
                self.assertEqual([], validate_file(path, strict=True, repo_root=self.root))
                self.assertIn("duplicate SECTION_ID: PURPOSE", validate_file(path))

    def test_empty_scalar_cannot_consume_next_line_and_empty_list_fails(self):
        path = self.source()
        text = path.read_text().replace("OWNER: PENDING", "OWNER: ").replace("TAGS:\n- NONE\n", "TAGS:\n")
        self.assertEqual(["empty required metadata: OWNER", "empty required metadata: TAGS"], validate_metadata(text))

    def test_duplicate_header_metadata_and_section_ids_fail(self):
        path = self.source(body="SECTION_ID: PURPOSE\n")
        path.write_text(path.read_text().replace("OWNER: PENDING", "OWNER: PENDING\nOWNER: OTHER"))
        errors = validate_file(path, strict=True, repo_root=self.root)
        self.assertIn("duplicate metadata field: OWNER", errors)
        self.assertIn("duplicate SECTION_ID: PURPOSE", errors)

    def test_exact_section_and_rule_targets_inline_and_list(self):
        self.source(body="RULE_ID: EXACT_RULE\n")
        text = "AMENDS:\n- ZPE-TEST-001.PURPOSE\n- ZPE-TEST-001.EXACT_RULE\nCHANGE_TARGET: ZPE-TEST-001.PURPOSE\n"
        self.assertEqual([], validate_qualified_targets(text, self.root))

    def test_stale_b060_style_target_is_not_satisfied_by_mentions(self):
        self.source(body="STATEMENT: OLD_SECTION exists only in prose.\nSECTION_ID: NEW_SECTION\n")
        text = "AMENDS:\n- ZPE-TEST-001.OLD_SECTION\n- ZPE-TEST-001.NEW_SECTION\n"
        self.assertEqual(["missing qualified AMENDS target: ZPE-TEST-001.OLD_SECTION"],
                         validate_qualified_targets(text, self.root))

    def test_fenced_and_commented_owner_identifiers_do_not_satisfy_targets(self):
        for field in ("SECTION_ID", "RULE_ID"):
            for example in (
                f"```text\n{field}: REMOVED\n```\n",
                f"   ~~~~text\n{field}: REMOVED\n   ~~~~~\n",
                f"<!--\n{field}: REMOVED\n-->\n",
                f"```text\n{field}: REMOVED\n",
                f"<!--\n{field}: REMOVED\n",
            ):
                with self.subTest(field=field, example=example):
                    self.source(body=example)
                    self.assertEqual(
                        ["missing qualified AMENDS target: ZPE-TEST-001.REMOVED"],
                        validate_qualified_targets("AMENDS: ZPE-TEST-001.REMOVED", self.root),
                    )

    def test_commented_and_fenced_requester_declarations_are_not_targets(self):
        for key in ("AMENDS", "CHANGE_TARGET"):
            for example in (
                f"```\n{key}: ZPE-MISSING.REMOVED\n```\n",
                f"~~~text\n{key}:\n- ZPE-MISSING.REMOVED\n~~~\n",
                f"<!--\n{key}: ZPE-MISSING.REMOVED\n-->\n",
            ):
                with self.subTest(key=key, example=example):
                    self.assertEqual([], validate_qualified_targets(example, self.root))

    def test_real_owner_identifier_survives_excluded_duplicate_examples(self):
        self.source(body="```\nSECTION_ID: PURPOSE\n```\n<!--\nRULE_ID: PURPOSE\n-->\n")
        self.assertEqual([], validate_qualified_targets("AMENDS: ZPE-TEST-001.PURPOSE", self.root))

    def test_mismatched_or_short_fence_does_not_expose_owner_identifiers(self):
        self.source(body="````text\n```\n~~~\nSECTION_ID: REMOVED\n````\nRULE_ID: REAL\n")
        self.assertEqual(["missing qualified AMENDS target: ZPE-TEST-001.REMOVED"],
                         validate_qualified_targets("AMENDS: ZPE-TEST-001.REMOVED\nCHANGE_TARGET: ZPE-TEST-001.REAL", self.root))

    def test_current_owner_wins_over_archived_same_id(self):
        self.source()
        self.source("90-archive/old.md", status="SUPERSEDED", body="SECTION_ID: OLD_SECTION\n")
        self.assertEqual(["missing qualified AMENDS target: ZPE-TEST-001.OLD_SECTION"],
                         validate_qualified_targets("AMENDS: ZPE-TEST-001.OLD_SECTION", self.root))

    def test_duplicate_eligible_owner_missing_document_and_duplicate_identifier_fail(self):
        self.source()
        self.source("other.md")
        errors = validate_qualified_targets("AMENDS: ZPE-TEST-001.PURPOSE", self.root)
        self.assertIn("ambiguous DOC_ID", errors[0])
        errors = validate_qualified_targets("CHANGE_TARGET: ZPE-MISSING.PURPOSE", self.root)
        self.assertIn("target not found", errors[0])
        self.source("unique.md", doc_id="ZPE-UNIQUE", body="RULE_ID: PURPOSE\n")
        self.assertEqual(["ambiguous qualified AMENDS target: ZPE-UNIQUE.PURPOSE"],
                         validate_qualified_targets("AMENDS: ZPE-UNIQUE.PURPOSE", self.root))

    def test_fixture_cannot_satisfy_target_and_malformed_qualified_target_fails(self):
        self.source("tests/fake.md")
        errors = validate_qualified_targets("AMENDS: ZPE-TEST-001.PURPOSE", self.root)
        self.assertIn("target not found", errors[0])
        self.assertEqual(["unsupported qualified AMENDS target: ZPE-TEST-001.PURPOSE.extra"],
                         validate_qualified_targets("AMENDS: ZPE-TEST-001.PURPOSE.extra", self.root))

    def test_unqualified_scopes_and_explicit_future_references_are_outside_check(self):
        self.assertEqual([], validate_qualified_targets(
            "AMENDS:\n- ZPE-MISSING\n- NAMED_SCOPE\n- FUTURE: ZPE-MISSING.SECTION\n", self.root))

    def test_strict_requires_explicit_root_and_cli_preserves_exit_codes(self):
        path = self.source()
        with self.assertRaises(ValidationError):
            validate_file(path, strict=True)
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            self.assertEqual(0, main([str(path), "--strict", "--repo-root", str(self.root)]))
            self.assertEqual(2, main([str(self.root / "absent.md")]))
            with self.assertRaises(SystemExit) as raised:
                main([str(path), "--strict"])
            self.assertEqual(2, raised.exception.code)
            path.write_text("DOC_ID: ZPE-TEST\n")
            self.assertEqual(1, main([str(path)]))


class RepairedRepositorySourceTests(unittest.TestCase):
    def test_b069_contract_and_final_rule_grammar(self):
        """Guard this repair without changing global legacy grammar policy."""
        root = Path(__file__).resolve().parents[1]
        relative_path = "20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md"
        text = (root / relative_path).read_text(encoding="utf-8-sig")
        header = text.split("SECTION_ID:", 1)[0]
        self.assertEqual(["CONTRACT"], re.findall(r"(?m)^DOC_TYPE: (.*)$", header), relative_path)
        final = text.split("SECTION_ID: OFFICIAL_ACTIVITY_PERSISTENCE_FINAL_RULE\n", 1)[1]
        for field in ("RULE_TYPE", "RULE_ID", "APPLIES_TO", "STATEMENT", "RATIONALE", "ENFORCEMENT"):
            with self.subTest(source=relative_path, field=field):
                values = re.findall(rf"(?m)^{field}:[ \t]*(.*)$", final)
                self.assertEqual(1, len(values), f"B069 final rule needs one {field}")
                if field != "APPLIES_TO":
                    self.assertTrue(values[0].strip(), f"B069 final rule needs nonempty {field}")
        self.assertIn("RULE_TYPE: INVARIANT\n", final)
        self.assertIn("APPLIES_TO:\n- OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT\n", final)

    def test_repaired_sources_pass_mission_structure_validation(self):
        root = Path(__file__).resolve().parents[1]
        for relative_path in (
            "20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md",
            "20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
        ):
            with self.subTest(source=relative_path):
                self.assertEqual({}, validate_changed_sources(root, [relative_path]))

    def test_repaired_sources_pass_strict_validation(self):
        """Gate only the two repaired sources, not inherited repository debt."""
        root = Path(__file__).resolve().parents[1]
        for relative_path in (
            "20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md",
            "20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md",
        ):
            with self.subTest(source=relative_path):
                errors = validate_file(root / relative_path, strict=True, repo_root=root)
                self.assertEqual([], errors, f"{relative_path}: {'; '.join(errors)}")


if __name__ == "__main__":
    unittest.main()
