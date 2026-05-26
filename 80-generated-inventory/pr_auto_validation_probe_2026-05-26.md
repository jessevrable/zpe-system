# PR_AUTO Validation Probe

Generated probe file for validating the ZPE Command Runner PR_AUTO workflow behavior.

Purpose:
- Create a harmless validation PR from current `main`.
- Provide a small changed file under `80-generated-inventory/`.
- Allow manual `ZPE Command Runner` execution with `command: governance`, `target: AUTO`, `ref: AUTO`, and this PR number.

Non-goals:
- No doctrine change.
- No runtime change.
- No source rewrite.
- No auto-fix, auto-merge, or autonomous mutation.

Expected validation checks after manual workflow execution:
- Workflow succeeds.
- Command Runner Context appears in the PR governance summary.
- Mode is `PR_AUTO`.
- Checked-out SHA equals Head SHA.
- Resolved ref equals the PR head SHA.
- Governance status is SAFE/STABLE/SAFE.
- Command-runner artifacts are uploaded.
