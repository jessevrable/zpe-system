# Source-Read Evidence Review Flow

This review flow runs the B052 verifier through the Phase 3 wrapper:

```powershell
python tools/zpe_pr_source_read_evidence_check.py --pr-body path/to/pr_body.md
```

Machine-readable JSON report:

```powershell
python tools/zpe_pr_source_read_evidence_check.py --pr-body path/to/pr_body.md --json
```

Write JSON and Markdown review artifacts:

```powershell
python tools/zpe_pr_source_read_evidence_check.py --pr-body path/to/pr_body.md --json-output 80-generated-inventory/source_read_evidence.json --markdown-output 80-generated-inventory/source_read_evidence.md
```

The integrated check preserves raw verifier `PASS`, `REVIEW`, and `FAIL` status. It adds `UNAVAILABLE` only when PR-body input or verifier execution cannot be completed.

Exit codes:

- `0` = PASS
- `1` = FAIL
- `2` = REVIEW
- `3` = UNAVAILABLE

This check verifies source-read evidence consistency only. It does not approve source changes, implementation, merge, auto-approval, auto-merge, or product-build resumption. Human review remains required.
