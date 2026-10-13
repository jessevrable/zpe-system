"""Regression checks for bounded mission technical evidence and review records."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))

from zpe_mission_eligibility import (  # noqa: E402
    REPORTS,
    assess_review_record,
    compare_reports,
    finding_map,
    scan_changed_source_targets,
)
from zpe_apply_patch_request_multi import build_report as build_patch_report  # noqa: E402
from zpe_pr_review_packet import determine_review_state  # noqa: E402


HEAD = "b" * 40
BASE = "a" * 40


def reports() -> dict[str, dict]:
    return {
        "pipeline": {"aggregate_governance_status": "BLOCKED", "exit_reason": "warning_gating_blocked",
                     "exit_code": 2, "stage_failures": [], "blocking_surfaces": [],
                     "warning_gated_surfaces": [{"surface": "governance_snapshot", "status": "CAUTION"}]},
        "overlap": {"actionable_collisions": {"OWNS:X": {"owners": [{"DOC_ID": "A", "path": "a.md"}], "severity": "REVIEW"}}},
        "vocabulary": {"files": []},
        "authority": {"status": "READY", "findings": []},
        "routes": {"status": "VERIFIED", "findings": []},
        "preflight": {"status": "READY", "findings": []},
        "stale_routes": {"review_findings": []},
        "complexity": {"actionable_review_surfaces": [{"path": "a.md", "score": 5}]},
    }


class DelegatedWorkflowTest(unittest.TestCase):
    def setUp(self) -> None:
        self.temp = tempfile.TemporaryDirectory(dir=Path(__file__).resolve().parents[1])
        self.addCleanup(self.temp.cleanup)
        root = Path(self.temp.name)
        self.base, self.head = root / "base", root / "head"
        self.base.mkdir()
        self.head.mkdir()
        self.base_reports = reports()
        self.head_reports = reports()

    def run_comparison(self, changed_files: list[str] | None = None, review_record: dict | None = None) -> dict:
        for root, values in ((self.base, self.base_reports), (self.head, self.head_reports)):
            directory = root / "80-generated-inventory"
            directory.mkdir(exist_ok=True)
            for name, filename in REPORTS.items():
                (directory / filename).write_text(json.dumps(values[name]), encoding="utf-8")
        return compare_reports(self.base, self.head, base_sha=BASE, head_sha=HEAD,
                               tooling_sha=BASE, history_tree_sha="history", changed_files=changed_files or [],
                               raw_exit_codes={"base": 2, "head": 2}, review_record=review_record)

    def test_identical_inherited_warning_keeps_raw_failure_and_allows_draft(self) -> None:
        result = self.run_comparison()
        self.assertEqual("TECHNICALLY_ELIGIBLE", result["technical_status"])
        self.assertEqual("REVIEW_REQUIRED", result["completion_status"])
        self.assertEqual(2, result["raw_governance"]["head"]["exit_code"])
        self.assertFalse(result["comparisons"]["overlap"]["changed"])

    def test_new_overlap_and_complexity_are_reviewed_not_blanket_blocked(self) -> None:
        self.head_reports["overlap"]["actionable_collisions"]["OWNS:Y"] = {"owners": [{"DOC_ID": "B"}], "severity": "REVIEW"}
        self.head_reports["complexity"]["actionable_review_surfaces"].append({"path": "b.md", "score": 99})
        result = self.run_comparison()
        self.assertEqual("TECHNICALLY_ELIGIBLE", result["technical_status"])
        self.assertTrue(result["comparisons"]["overlap"]["added"])
        self.assertTrue(result["comparisons"]["complexity"]["diagnostic_only"])
        self.assertTrue(any("authority/source drift" in item for item in result["review_required"]))

    def test_changed_overlap_owner_identity_is_detected(self) -> None:
        self.head_reports["overlap"]["actionable_collisions"]["OWNS:X"]["owners"] = [{"DOC_ID": "B", "path": "b.md"}]
        result = self.run_comparison()
        self.assertIn("OWNS:X", result["comparisons"]["overlap"]["changed"])

    def test_moved_authority_line_is_not_a_new_finding(self) -> None:
        old = {"findings": [{"severity": "REVIEW", "type": "AUTHORITY_CLAIM", "path": "a.md", "text": "same claim", "line": 10}]}
        moved = {"findings": [{"severity": "REVIEW", "type": "AUTHORITY_CLAIM", "path": "a.md", "text": "same claim", "line": 30}]}
        self.assertEqual(finding_map(old, "findings"), finding_map(moved, "findings"))

    def test_new_actionable_vocabulary_and_authority_defect_block(self) -> None:
        self.head_reports["vocabulary"]["files"] = [{"path": "a.md", "findings": [
            {"variant": "bad term", "type": "FORBIDDEN", "severity": "REVIEW", "status": "FORBIDDEN", "count": 1}]}]
        self.head_reports["authority"]["status"] = "BLOCKED"
        self.head_reports["authority"]["findings"] = [{"type": "AUTHORITY_DRIFT", "severity": "ERROR"}]
        result = self.run_comparison()
        self.assertEqual("INELIGIBLE", result["technical_status"])
        self.assertTrue(any("vocabulary" in item for item in result["reasons"]))
        self.assertTrue(any("authority" in item for item in result["reasons"]))

    def test_stage_failure_cannot_be_renamed_inherited_warning(self) -> None:
        self.head_reports["pipeline"].update(exit_reason="blocking_governance_condition", stage_failures=["route_verification"])
        result = self.run_comparison()
        self.assertEqual("INELIGIBLE", result["technical_status"])

    def test_changed_source_target_scanner_catches_new_high_authority_surface(self) -> None:
        relative = "00-source-control/ZPE-TEST.md"
        inventory = {"entries": [{"path": relative, "DOC_ID": "ZPE-TEST", "DOC_TYPE": "DOCTRINE",
                                  "STATUS": "ACTIVE", "RELATED_DOCS": ["tools/unsafe.py"]}]}
        for root, automation in ((self.base, "print('safe')\n"), (self.head, "git push origin main\n")):
            source = root / relative
            source.parent.mkdir(parents=True)
            source.write_text("DOC_ID: ZPE-TEST\n", encoding="utf-8")
            tool = root / "tools/unsafe.py"
            tool.parent.mkdir()
            tool.write_text(automation, encoding="utf-8")
            generated = root / "80-generated-inventory"
            generated.mkdir()
            (generated / "zpe_source_inventory.json").write_text(json.dumps(inventory), encoding="utf-8")
        targeted, blockers, _review = scan_changed_source_targets(self.base, self.head, [relative])
        self.assertTrue(targeted[relative]["authority"]["new_severe"])
        self.assertTrue(any("target-scoped authority" in message for message in blockers))

    def test_new_mutation_plan_blocker_is_not_a_warning(self) -> None:
        self.head_reports["pipeline"]["mutation_plan_blocking_surface_count"] = 1
        result = self.run_comparison()
        self.assertEqual("INELIGIBLE", result["technical_status"])

    def test_changed_formal_source_structure_blocks(self) -> None:
        path = self.head / "00-source-control" / "ZPE-TEST.md"
        path.parent.mkdir()
        path.write_text("DOC_ID: ZPE-TEST\nSECTION_ID: BROKEN\n", encoding="utf-8")
        result = self.run_comparison(["00-source-control/ZPE-TEST.md"])
        self.assertEqual("INELIGIBLE", result["technical_status"])
        self.assertIn("00-source-control/ZPE-TEST.md", result["comparisons"]["changed_source_structure_errors"])

    def test_changed_source_rejects_invalid_section_and_rule_grammar(self) -> None:
        from zpe_mission_eligibility import REQUIRED_SOURCE_METADATA, validate_changed_sources

        relative = "00-source-control/ZPE-TEST.md"
        path = self.head / relative
        path.parent.mkdir()
        header = "\n".join(f"{field}: VALUE" for field in REQUIRED_SOURCE_METADATA)
        path.write_text(header + "\n\n---\n\nSECTION_ID: BROKEN\nSECTION_TYPE: INVENTED\n"
                        "SECTION_SCOPE:\n\nRULE_TYPE: INVENTED\nRULE_ID: X\nAPPLIES_TO:\n- X\n"
                        "STATEMENT: X\nRATIONALE:\nENFORCEMENT: X\n", encoding="utf-8")
        errors = validate_changed_sources(self.head, [relative])[relative]
        self.assertTrue(any("invalid SECTION_TYPE" in error for error in errors))
        self.assertTrue(any("nonempty SECTION_SCOPE" in error for error in errors))
        self.assertTrue(any("invalid RULE_TYPE" in error for error in errors))
        self.assertTrue(any("empty RATIONALE" in error for error in errors))

    def test_deleted_formal_source_needs_explicit_route_assessment(self) -> None:
        result = self.run_comparison(["00-source-control/ZPE-OLD.md"])
        self.assertEqual("TECHNICALLY_ELIGIBLE", result["technical_status"])
        self.assertEqual("REVIEW_REQUIRED", result["completion_status"])
        self.assertTrue(any("Deleted formal source" in note for note in result["review_required"]))

    def test_review_record_is_head_bound_and_never_authenticated_by_ci(self) -> None:
        complete = {"head_sha": HEAD, "reviewer_task": "independent-review-1", "owner_task_reference": "owner-task-1",
                    "independent": True, "material_claims_grounded": True,
                    "source_citations": ["00-source-control/ZPE-GIT-001#CODEX_AI_AGENT_OPERATING_PROTOCOL"],
                    "unsupported_claims": [], "authority_drift_found": False, "language_format_issues": []}
        self.assertEqual("ASSERTED_COMPLETE_UNAUTHENTICATED", assess_review_record(complete, HEAD)[0])
        result = self.run_comparison(review_record=complete)
        self.assertEqual("READY_FOR_HUMAN_DECISION", result["completion_status"])
        self.assertIs(result["independent_review"]["authenticated_by_ci"], False)
        self.assertEqual("BLOCKED", assess_review_record({**complete, "head_sha": BASE}, HEAD)[0])
        self.assertEqual("BLOCKED", assess_review_record({**complete, "unsupported_claims": ["Claim X"]}, HEAD)[0])
        self.assertEqual("INCOMPLETE", assess_review_record(complete, HEAD, overlap_review_needed=True)[0])


class PatchWriteBoundaryTest(unittest.TestCase):
    """Exercise the existing patch fixtures in an isolated disposable root."""

    def setUp(self) -> None:
        self.repo = Path(__file__).resolve().parents[1]
        self.temp = tempfile.TemporaryDirectory(dir=self.repo)
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        fixtures = self.root / "tests/fixtures/patching"
        shutil.copytree(self.repo / "tests/fixtures/patching", fixtures)
        tools = self.root / "tools"
        tools.mkdir()
        shutil.copy2(self.repo / "tools/zpe_section_patch.py", tools / "zpe_section_patch.py")
        self.target = fixtures / "fixture_doc.md"
        self.original = self.target.read_text(encoding="utf-8").replace(
            "Updated section A content.", "Original section A content."
        ).replace("Updated section B content.", "Original section B content.")
        self.target.write_text(self.original, encoding="utf-8")

    def run_tool(self, tool: str, *args: str) -> subprocess.CompletedProcess[str]:
        return subprocess.run([sys.executable, str(self.repo / "tools" / tool), *args],
                              cwd=self.root, capture_output=True, text=True, check=False)

    def test_multi_fixture_gates_write_and_audits_actual_result(self) -> None:
        args = ("--repo-root", str(self.root), "--manifest", "tests/fixtures/patching/manifest_multi.json")
        dry = self.run_tool("zpe_apply_patch_request_multi.py", *args, "--approved-for-write")
        self.assertEqual(0, dry.returncode, dry.stderr)
        self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))
        report_path = self.root / "80-generated-inventory/latest_patch_request_report.json"
        report = json.loads(report_path.read_text(encoding="utf-8"))
        self.assertEqual("DRY_RUN_VALIDATED", report["lifecycle_state"])
        self.assertEqual("NOT_APPROVED_FOR_WRITE", report["approval_status"])
        for flags in (("--write", "--approval-record", "owner-task-123"),
                      ("--write", "--approved-for-write"),
                      ("--write", "--approved-for-write", "--approval-record", "   ")):
            denied = self.run_tool("zpe_apply_patch_request_multi.py", *args, *flags)
            self.assertEqual(2, denied.returncode, denied.stderr)
            self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))
        written = self.run_tool("zpe_apply_patch_request_multi.py", *args, "--write", "--approved-for-write",
                                "--approval-record", "owner-task-123")
        self.assertEqual(0, written.returncode, written.stderr)
        updated = self.target.read_text(encoding="utf-8")
        self.assertIn("Updated section A content.", updated)
        self.assertEqual(self.original.split("SECTION_ID: SECTION_C", 1)[1],
                         updated.split("SECTION_ID: SECTION_C", 1)[1])
        final = json.loads(report_path.read_text(encoding="utf-8"))
        self.assertEqual("POST_WRITE_VERIFIED", final["lifecycle_state"])
        self.assertIs(final["write_applied"], True)
        self.assertIs(final["approval_provenance_verified_by_tool"], False)
        audit_path = self.root / "80-generated-inventory/patch_request_audit_log.jsonl"
        events = [json.loads(line) for line in audit_path.read_text(encoding="utf-8").splitlines()]
        assertive = [event for event in events if event.get("write_applied") is True]
        self.assertEqual(["POST_WRITE_VERIFIED"], [event["lifecycle_state"] for event in assertive])
        self.assertIn("WRITE_PENDING", [event["lifecycle_state"] for event in events])
        self.assertLess([event["lifecycle_state"] for event in events].index("WRITE_PENDING"),
                        [event["lifecycle_state"] for event in events].index("POST_WRITE_VERIFIED"))

    def test_multi_malformed_fixture_never_writes(self) -> None:
        manifests = ("manifest_bad_extra_section_id.json", "manifest_bad_metadata.json",
                     "manifest_duplicate_section.json", "manifest_missing_section.json",
                     "manifest_wrong_replacement_section.json")
        for manifest in manifests:
            with self.subTest(manifest=manifest):
                denied = self.run_tool("zpe_apply_patch_request_multi.py", "--repo-root", str(self.root),
                                       "--manifest", f"tests/fixtures/patching/{manifest}",
                                       "--write", "--approved-for-write", "--approval-record", "owner-task-123")
                self.assertEqual(2, denied.returncode, denied.stderr)
                self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))
        missing_target = self.root / "missing-target.json"
        missing_target.write_text(json.dumps({"request_id": "MISSING-TARGET", "target_file": "absent.md",
                                              "operations": [{"operation_type": "section", "section_id": "SECTION_A",
                                                              "replacement_file": "tests/fixtures/patching/replacement_section_a.md"}]}),
                                  encoding="utf-8")
        denied = self.run_tool("zpe_apply_patch_request_multi.py", "--repo-root", str(self.root),
                               "--manifest", "missing-target.json", "--write", "--approved-for-write",
                               "--approval-record", "owner-task-123")
        self.assertEqual(2, denied.returncode)
        self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))

    def test_multi_failed_readback_never_claims_verified(self) -> None:
        common = ("fixture", Path("manifest.json"), Path("target.md"), [], True, "owner-task-123")
        failed = build_patch_report(*common[:4], True, *common[4:], ["readback mismatch"],
                                    write_attempted=True)
        uncertain = build_patch_report(*common[:4], None, *common[4:], ["write/readback failed"],
                                       write_attempted=True)
        self.assertEqual("POST_WRITE_VERIFICATION_FAILED", failed["lifecycle_state"])
        self.assertIs(failed["write_applied"], True)
        self.assertEqual("WRITE_RESULT_UNKNOWN", uncertain["lifecycle_state"])
        self.assertIsNone(uncertain["write_applied"])

    def test_single_wrapper_and_direct_section_gate_and_verify(self) -> None:
        manifest = self.root / "single.json"
        manifest.write_text(json.dumps({"target_file": "tests/fixtures/patching/fixture_doc.md",
                                        "section_id": "SECTION_A",
                                        "replacement_file": "tests/fixtures/patching/replacement_section_a.md"}), encoding="utf-8")
        paths = ("--file", str(self.target), "--section-id", "SECTION_A", "--replacement-file",
                 str(self.root / "tests/fixtures/patching/replacement_section_a.md"))
        cases = (("zpe_section_patch.py", paths),
                 ("zpe_apply_patch_request.py", ("--repo-root", str(self.root), "--manifest", "single.json")))
        for tool, args in cases:
            with self.subTest(tool=tool):
                self.target.write_text(self.original, encoding="utf-8")
                self.assertEqual(0, self.run_tool(tool, *args).returncode)
                self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))
                for flags in (("--write", "--approval-record", "owner-task-123"),
                              ("--write", "--approved-for-write")):
                    self.assertEqual(2, self.run_tool(tool, *args, *flags).returncode)
                    self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))
                result = self.run_tool(tool, *args, "--write", "--approved-for-write",
                                       "--approval-record", "owner-task-123")
                self.assertEqual(0, result.returncode, result.stderr)
                self.assertIn("Updated section A content.", self.target.read_text(encoding="utf-8"))

    def test_legacy_yaml_entrypoint_uses_same_write_boundary(self) -> None:
        patch = self.root / "patch.json"
        patch.write_text(json.dumps({"target_file": "tests/fixtures/patching/fixture_doc.md",
                                     "operations": [{"action": "insert_after_anchor", "section_id": "SECTION_A",
                                                     "anchor": "Original section A content.", "content": "Added line."}]}),
                         encoding="utf-8")
        args = (str(patch), "--repo-root", str(self.root))
        self.assertEqual(0, self.run_tool("zpe_patch.py", *args).returncode)
        self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))
        self.assertEqual(2, self.run_tool("zpe_patch.py", *args, "--write", "--approved-for-write").returncode)
        self.assertEqual(self.original, self.target.read_text(encoding="utf-8"))
        result = self.run_tool("zpe_patch.py", *args, "--write", "--approved-for-write",
                               "--approval-record", "owner-task-123")
        self.assertEqual(0, result.returncode, result.stderr)
        self.assertIn("Added line.", self.target.read_text(encoding="utf-8"))

class PacketReviewBoundaryTest(unittest.TestCase):
    def test_pr_packet_retains_runner_sha_mismatch_even_with_eligible_receipt(self) -> None:
        evidence = {
            "pr": {"found": True, "state": "open", "merged": False, "head_sha": HEAD},
            "comments": {"input_failure_comment_present": False, "normal_governance_summary_present": True,
                         "command_runner_summary_present": True},
            "governance_status": {"snapshot": "CAUTION", "trends": "WATCH", "ai_packet": "CAUTION"},
            "command_runner": {"result_status": "GOVERNANCE_FAILED", "sha_match": False},
            "mission_eligibility": {"technical_status": "TECHNICALLY_ELIGIBLE", "head_sha": HEAD,
                                    "raw_governance": {"head": {"exit_reason": "warning_gating_blocked"}},
                                    "comparisons": {"overlap": {"added": {}, "changed": {}}}},
            "independent_review": {"record": {}},
        }
        state, _, notes = determine_review_state(evidence)
        self.assertEqual("BLOCKED", state)
        self.assertTrue(any("Checked-out SHA" in note for note in notes))
        evidence["command_runner"]["sha_match"] = True
        state, _, notes = determine_review_state(evidence)
        self.assertEqual("REVIEW_REQUIRED", state)
        self.assertFalse(any("result status" in note for note in notes))


if __name__ == "__main__":
    unittest.main()
