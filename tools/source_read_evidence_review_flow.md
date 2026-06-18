# Source-Read Evidence Review Flow

Purpose: run the source-read evidence checker when a PR body includes a source-read evidence table, source-read summary, or source-to-section map. The check verifies path and metadata consistency only.

Basic file input:

```powershell
python tools/zpe_pr_source_read_evidence_check.py --pr-body path/to/pr_body.md
```

Text or stdin input:

```powershell
python tools/zpe_pr_source_read_evidence_check.py --pr-body-text "PR body text"
Get-Content path/to/pr_body.md | python tools/zpe_pr_source_read_evidence_check.py --stdin
```

Machine-readable JSON:

```powershell
python tools/zpe_pr_source_read_evidence_check.py --pr-body path/to/pr_body.md --json
```

Optional generated review artifacts:

```powershell
python tools/zpe_pr_source_read_evidence_check.py --pr-body path/to/pr_body.md --json-output 80-generated-inventory/source_read_evidence.json --markdown-output 80-generated-inventory/source_read_evidence.md
```

Statuses:

- `PASS`: evidence is internally consistent; normal human review may continue.
- `REVIEW`: ambiguous, intentionally unverified, or known-bad evidence needs human judgment.
- `FAIL`: stop merge review until source-read evidence is corrected and rerun.
- `UNAVAILABLE`: do not treat source-read evidence as verified until the check runs successfully.

Exit codes:

- `0` = PASS
- `1` = FAIL
- `2` = REVIEW
- `3` = UNAVAILABLE

Generated reports under `80-generated-inventory/` are review artifacts and are not automatically committed.

This check does not prove the author read a source file. It does not approve source changes, implementation, merge, auto-approval, auto-merge, or product-build resumption. Human review remains required.
