"""Regression checks for CI data/code boundaries; no external dependencies."""
from pathlib import Path
import re
import os
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]


def run_blocks(text):
    lines = text.splitlines()
    blocks = []
    for index, line in enumerate(lines):
        match = re.match(r"^(\s*)run:\s*(.*)$", line)
        if not match:
            continue
        indent = len(match.group(1))
        block = [match.group(2)]
        for following in lines[index + 1:]:
            if following.strip() and len(following) - len(following.lstrip()) <= indent:
                break
            block.append(following)
        blocks.append("\n".join(block))
    return blocks


class CIWorkflowTests(unittest.TestCase):
    def test_pr_metadata_is_not_interpolated_as_shell_code(self):
        # Inspect PR-event workflows, not manual source-ops/patch dispatch workflows.
        paths = ["governance-pipeline.yml", "pr-auto-dispatch.yml", "pr-review-packet.yml",
                 "validate-source.yml", "app-ci.yml"]
        for name in paths:
            text = (ROOT / ".github/workflows" / name).read_text(encoding="utf-8-sig")
            for block in run_blocks(text):
                self.assertNotRegex(block, r"\$\{\{[^}]*github\.event\.[^}]*\.(?:title|body|ref|label)[^}]*}}", name)

    def test_governance_title_and_target_are_quoted_data(self):
        text = (ROOT / ".github/workflows/governance-pipeline.yml").read_text()
        self.assertEqual(text.count('PR_TITLE: ${{ github.event.pull_request.title }}'), 2)
        self.assertEqual(text.count('--change-summary "PR governance validation for $PR_TITLE"'), 2)
        self.assertEqual(text.count('--target "$GOVERNANCE_TARGET"'), 4)
        for block in run_blocks(text):
            self.assertNotIn("${{ steps.target_selection.outputs.target }}", block)

    @unittest.skipUnless(os.name != "nt" and shutil.which("bash"), "Requires CI's Bash shell")
    def test_hostile_pr_title_remains_one_literal_argument(self):
        text = (ROOT / ".github/workflows/governance-pipeline.yml").read_text()
        blocks = [block for block in run_blocks(text) if "--change-summary" in block]
        title = '"; touch CODE_EXECUTED; # $(touch CODE_EXECUTED) `touch CODE_EXECUTED`\nsecond line'
        for block in blocks:
            script = "python() { printf '%s\\0' \"$@\"; };\n" + "\n".join(block.splitlines()[1:])
            with tempfile.TemporaryDirectory() as directory:
                env = dict(os.environ, PR_TITLE=title, GOVERNANCE_TARGET="AUTO", GITHUB_WORKSPACE=directory)
                result = subprocess.run(["bash", "-c", script], cwd=directory, env=env,
                                        capture_output=True, text=True, check=True)
                self.assertFalse((Path(directory) / "CODE_EXECUTED").exists())
                args = result.stdout.split("\0")
                index = args.index("--change-summary")
                self.assertEqual(args[index + 1], "PR governance validation for " + title)

    def test_manual_inputs_and_failure_details_are_not_shell_code(self):
        for name in ["run-patch.yml", "source-ops.yml", "zpe-command-runner.yml"]:
            text = (ROOT / ".github/workflows" / name).read_text()
            for block in run_blocks(text):
                self.assertNotRegex(block, r"\$\{\{[^}]*(?:inputs\.|failure_reason)[^}]*}}", name)
        for name in ["run-patch.yml", "source-ops.yml"]:
            text = (ROOT / ".github/workflows" / name).read_text()
            self.assertIn('PATCH_FILE: ${{ github.event.inputs.patch_file }}', text)
            self.assertIn('"$PATCH_FILE" --dry-run', text)
        text = (ROOT / ".github/workflows/source-ops.yml").read_text()
        self.assertIn('TARGET_DOC: ${{ github.event.inputs.target_doc }}', text)
        self.assertIn('python tools/zpe_route_impact.py "$TARGET_DOC"', text)

    def test_app_ci_is_read_only_and_runs_locked_aggregate(self):
        text = (ROOT / ".github/workflows/app-ci.yml").read_text(encoding="utf-8-sig")
        self.assertIn("contents: read", text)
        self.assertNotIn("write", text)
        self.assertNotIn("secrets.", text)
        self.assertNotIn("pull_request_target", text)
        self.assertIn("persist-credentials: false", text)
        self.assertIn("pnpm install --frozen-lockfile", text)
        self.assertIn("pnpm run check", text)
        self.assertIn("python -m unittest discover -s tests -v", text)
        self.assertNotIn("continue-on-error", text)


if __name__ == "__main__":
    unittest.main()
