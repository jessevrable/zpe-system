# Source Read Evidence Verifier Fixtures

These fixtures exercise `tools/zpe_pr_source_read_evidence_verifier.py`.

Run the full matrix:

```powershell
python tools/zpe_pr_source_read_evidence_verifier.py --fixture-dir tools/fixtures/source_read_evidence
```

Run one fixture:

```powershell
python tools/zpe_pr_source_read_evidence_verifier.py --pr-body tools/fixtures/source_read_evidence/pass_valid_source_read_table.md
```

Run JSON output:

```powershell
python tools/zpe_pr_source_read_evidence_verifier.py --pr-body tools/fixtures/source_read_evidence/pass_valid_source_read_table.md --json
```

Run strict mode:

```powershell
python tools/zpe_pr_source_read_evidence_verifier.py --pr-body tools/fixtures/source_read_evidence/review_known_bad_path_marked_unverified.md --strict
```

The verifier checks PR-body evidence integrity only. It does not prove the
author actually read the files, fetch GitHub PR bodies, modify PR bodies,
auto-fix evidence, approve merges, replace human review, or wire itself into
governance workflows. Phase 3 may decide how to pass PR body text into this
tool and how to consume the stable JSON output.

Exit codes for single PR-body verification:

- `0` = PASS
- `1` = FAIL
- `2` = REVIEW
