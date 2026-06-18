DOC_ID: ZPE-BUILD-006
DOC_TITLE: PR_AUTO Comment Command Operator Guide
DOC_TYPE: OPERATOR_GUIDE
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-05-27
LAST_UPDATED: 2026-06-18
LAST_APPROVED: 2026-05-27
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PR_AUTO_COMMENT_COMMAND
- PR_AUTO_ONE_INPUT_WORKFLOW
- MOBILE_GOVERNANCE
- COMMAND_RUNNER_REVIEW
- OPERATOR_EVIDENCE_REVIEW
- SOURCE_READ_EVIDENCE_REVIEW

OWNS:
- PR_AUTO_COMMENT_COMMAND_QUICKSTART
- PR_AUTO_ONE_INPUT_WORKFLOW_QUICKSTART
- PR_AUTO_OPERATOR_PATH_SELECTION
- SOURCE_READ_EVIDENCE_REVIEW_GUIDE
- PR_AUTO_SUCCESS_EVIDENCE_CHECKLIST
- PR_AUTO_FAILURE_EVIDENCE_CHECKLIST
- PR_AUTO_OPERATOR_BOUNDARY
- FINAL_RULE

DOES_NOT_OWN:
- COMMAND_RUNNER_IMPLEMENTATION
- PR_AUTO_DISPATCH_IMPLEMENTATION
- GOVERNANCE_PIPELINE_IMPLEMENTATION
- SOURCE_CHANGE_APPROVAL
- MERGE_AUTHORITY
- AUTONOMOUS_SOURCE_REWRITE
- APPLICATION_RUNTIME_FEATURES
- NON_MUTATING_PR_AUTOMATION_BOUNDARY

DEPENDS_ON:
- ZPE-BUILD-005
- ZPE-BUILD-004
- ZPE-GIT-001

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- .github/workflows/pr-auto-dispatch.yml
- .github/workflows/run-pr-auto-governance.yml
- .github/workflows/zpe-command-runner.yml
- tools/zpe_pr_source_read_evidence_check.py
- tools/source_read_evidence_review_flow.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.2

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- PR_AUTO
- COMMENT_COMMAND
- ONE_INPUT_WORKFLOW
- MOBILE_GOVERNANCE
- COMMAND_RUNNER
- OPERATOR_GUIDE
- NON_MUTATING_AUTOMATION

---

SECTION_ID: PR_AUTO_COMMENT_COMMAND_QUICKSTART
SECTION_TYPE: OPERATOR_GUIDE
SECTION_SCOPE:
- PR_AUTO_COMMENT_COMMAND
- MOBILE_GOVERNANCE

WHEN_TO_USE:
Use the PR_AUTO comment command when an open pull request needs governance validation against its current head SHA and the operator is already reviewing the pull request conversation.

COMMAND:
`/zpe run-pr-auto`

OPERATOR_STEPS:
1. Open the target pull request.
2. Confirm the pull request is open and targets `main`.
3. Add a new pull-request conversation comment containing exactly `/zpe run-pr-auto`.
4. Wait for the `ZPE Command Runner` governance summary comment.
5. Confirm the summary says `Mode: PR_AUTO`.
6. Confirm `Command-runner result: GOVERNANCE_COMPLETED`.
7. Confirm `Checked-out SHA` equals `Head SHA`.
8. Confirm Snapshot, Trends, and AI packet statuses are acceptable.
9. Review mutation blast radius when present, including whether elevated blast-radius levels create warning or stop-and-review pressure.
10. Review any warning surfaces, artifacts, changed files, and risk notes.
11. Continue review, stop, or merge only through an explicit human decision.

COMMENT_COMMAND_RULE:
The comment must be exact. Do not rely on natural-language requests, partial commands, labels, reactions, or edited historical comments as the dispatch authority.

---

SECTION_ID: PR_AUTO_ONE_INPUT_WORKFLOW_QUICKSTART
SECTION_TYPE: OPERATOR_GUIDE
SECTION_SCOPE:
- PR_AUTO_ONE_INPUT_WORKFLOW
- MOBILE_GOVERNANCE

WHEN_TO_USE:
Use the one-input PR_AUTO workflow when the operator wants the simplest GitHub Actions path and only needs to provide the pull request number.

WORKFLOW:
`Run PR_AUTO Governance`

OPERATOR_STEPS:
1. Open GitHub Actions.
2. Select `Run PR_AUTO Governance`.
3. Select `Run workflow`.
4. Enter the target pull request number in `pr_number`.
5. Run the workflow.
6. Wait for the `ZPE Command Runner` governance summary comment on the target pull request.
7. Confirm the summary says `Mode: PR_AUTO`.
8. Confirm `Command-runner result: GOVERNANCE_COMPLETED`.
9. Confirm `Checked-out SHA` equals `Head SHA`.
10. Confirm Snapshot, Trends, and AI packet statuses are acceptable.
11. Review mutation blast radius when present, including whether elevated blast-radius levels create warning or stop-and-review pressure.
12. Review any warning surfaces, artifacts, changed files, and risk notes.
13. Continue review, stop, or merge only through an explicit human decision.

ONE_INPUT_WORKFLOW_RULE:
The one-input workflow is an operator convenience wrapper. It accepts only `pr_number` and relies on the command runner to produce PR_AUTO evidence.

---

SECTION_ID: PR_AUTO_OPERATOR_PATH_SELECTION
SECTION_TYPE: OPERATOR_GUIDE
SECTION_SCOPE:
- PR_AUTO_COMMENT_COMMAND
- PR_AUTO_ONE_INPUT_WORKFLOW
- COMMAND_RUNNER_REVIEW

PATH_SELECTION:
- Use `/zpe run-pr-auto` when already reviewing the pull request conversation.
- Use `Run PR_AUTO Governance` when on mobile and the simplest Actions path is preferred.
- Use `ZPE Command Runner` directly only when the full manual input surface is needed.

PATH_SELECTION_RULE:
All PR_AUTO operator paths must still result in command-runner PR_AUTO evidence before being treated as validation evidence.

---

SECTION_ID: SOURCE_READ_EVIDENCE_REVIEW_GUIDE
SECTION_TYPE: OPERATOR_GUIDE
SECTION_SCOPE:
- SOURCE_READ_EVIDENCE_REVIEW
- OPERATOR_EVIDENCE_REVIEW
- COMMAND_RUNNER_REVIEW

WHEN_TO_USE:
Use the source-read evidence check when a pull request body includes a source-read evidence table, source-read summary, or source-to-section map.

LOCAL_REVIEW_FLOW_ENTRYPOINT:
`python tools/zpe_pr_source_read_evidence_check.py`

COMMON_COMMAND:
`python tools/zpe_pr_source_read_evidence_check.py --pr-body path/to/pr_body.md`

STATUS_MEANINGS:
- `PASS` means source-read evidence is internally consistent and normal human review may continue.
- `REVIEW` means human judgment is required for ambiguous, intentionally unverified, or known-bad evidence.
- `FAIL` means stop merge review until source-read evidence is corrected and rerun.
- `UNAVAILABLE` means do not treat source-read evidence as verified until the check runs successfully.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
The check is review evidence only. It is not merge approval and does not replace human review.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
A `PASS` result does not prove the author actually read every listed source; it confirms the PR body evidence is internally consistent against repository paths and metadata.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
A `REVIEW`, `FAIL`, or `UNAVAILABLE` result must be disclosed in PR review context before a human decides whether review can continue.

---

SECTION_ID: PR_AUTO_SUCCESS_EVIDENCE_CHECKLIST
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- COMMAND_RUNNER_REVIEW
- PR_AUTO_COMMENT_COMMAND
- PR_AUTO_ONE_INPUT_WORKFLOW

SUCCESS_EVIDENCE:
- A command-runner PR comment appears with marker `ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT`.
- `Mode` is `PR_AUTO`.
- `Command` is `governance`.
- `Command-runner result` is `GOVERNANCE_COMPLETED`.
- `Validated PR` matches the intended pull request number.
- `Checked-out SHA` equals `Head SHA`.
- `Resolved ref` equals the checked-out/head SHA when PR_AUTO resolves to the PR head.
- `Resolved target` is listed.
- Snapshot status is acceptable.
- Trends status is acceptable.
- AI packet status is acceptable.
- Mutation blast radius is reviewed when present.
- Artifact pointers are present.
- Any risk notes or warning surfaces have been reviewed.

SUCCESS_RULE:
A successful PR_AUTO command-runner summary is validation evidence only, regardless of whether it was started from a PR comment, the one-input workflow, or the command runner. It does not approve source changes, approve merge, rewrite source, auto-fix findings, or merge branches.

---

SECTION_ID: PR_AUTO_FAILURE_EVIDENCE_CHECKLIST
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- COMMAND_RUNNER_REVIEW
- PR_AUTO_COMMENT_COMMAND
- PR_AUTO_ONE_INPUT_WORKFLOW

FAILURE_EVIDENCE:
- No command-runner summary appears within the expected workflow window.
- The comment-dispatch workflow fails before dispatch.
- The one-input workflow fails before dispatch.
- The one-input workflow rejects the pull request number input.
- A dispatch receipt artifact exists but command-runner dispatch does not follow.
- The command-runner summary reports a failed result.
- `Checked-out SHA` does not equal `Head SHA`.
- Snapshot, Trends, or AI packet status is not acceptable.
- Mutation blast radius is BLOCKED or otherwise elevated and not understood.
- Risk notes identify unresolved governance review surfaces.
- Artifact pointers are missing or invalid.

FAILURE_RULE:
Any failure evidence is a stop-and-review signal until the failed stage is understood. Do not merge based on partial dispatch evidence.

FAILURE_RULE:
Receipt-comment failure alone is not a command-runner validation failure when the dispatch receipt artifact exists and the command-runner PR_AUTO governance summary follows.

---

SECTION_ID: PR_AUTO_OPERATOR_BOUNDARY
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- MOBILE_GOVERNANCE
- PR_AUTO_COMMENT_COMMAND
- PR_AUTO_ONE_INPUT_WORKFLOW
- OPERATOR_EVIDENCE_REVIEW

RULE_TYPE: INVARIANT
RULE_ID: PR_AUTO_OPERATOR_PATH_DOES_NOT_PROMOTE_SOURCE
STATEMENT: Posting `/zpe run-pr-auto` or running `Run PR_AUTO Governance` authorizes only non-mutating governance validation for the target pull request.
RATIONALE: Dispatching validation and promoting source must remain separate authority boundaries.
ENFORCEMENT: Do not treat the comment command, one-input workflow, dispatch receipt, workflow success, or command-runner summary as merge approval.

RULE_TYPE: INVARIANT
RULE_ID: PR_AUTO_OPERATOR_PATH_DOES_NOT_MUTATE_SOURCE
STATEMENT: PR_AUTO operator paths must not rewrite source, auto-fix findings, approve pull requests, or merge branches.
RATIONALE: Mobile-friendly automation exists to reduce operator friction without transferring source-change authority to automation.
ENFORCEMENT: Keep operator paths limited to validation, artifacts, comments, and fixed command-runner dispatch unless a future ACTIVE source explicitly changes the boundary.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- MOBILE_GOVERNANCE
- PR_AUTO_COMMENT_COMMAND
- PR_AUTO_ONE_INPUT_WORKFLOW
- OPERATOR_EVIDENCE_REVIEW

RULE_TYPE: INVARIANT
RULE_ID: PR_AUTO_OPERATOR_GUIDE_EVIDENCE_NOT_AUTHORITY
APPLIES_TO:
- PR_AUTO_COMMENT_COMMAND
- PR_AUTO_ONE_INPUT_WORKFLOW
- COMMAND_RUNNER_REVIEW
STATEMENT: PR_AUTO operator guidance tells humans how to review generated validation evidence; it does not grant approval, merge, source mutation, or implementation authority.
RATIONALE: Operator ergonomics must remain separate from source-promotion authority.
ENFORCEMENT: Treat PR_AUTO comments, workflow runs, artifacts, risk notes, warning surfaces, and mutation blast-radius output as review evidence only until a human explicitly approves merge after acceptable governance evidence.
