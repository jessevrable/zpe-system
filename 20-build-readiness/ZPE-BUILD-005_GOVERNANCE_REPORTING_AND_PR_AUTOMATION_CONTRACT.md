DOC_ID: ZPE-BUILD-005
DOC_TITLE: Governance Reporting and PR Automation Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-05-24
LAST_UPDATED: 2026-05-26
LAST_APPROVED: 2026-05-24
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOVERNANCE_REPORTING
- PR_GOVERNANCE_SUMMARY
- CHANGED_FILE_AWARE_TARGETING
- COMMAND_RUNNER_OPERATOR_GUIDE
- GOVERNANCE_DASHBOARD_ARTIFACT
- GOVERNANCE_HISTORY_REPORTING
- NON_MUTATING_PR_AUTOMATION

OWNS:
- GOVERNANCE_REPORTING_PURPOSE
- PR_COMMENT_SUMMARY_CONTRACT
- CHANGED_FILE_TARGET_SELECTION_CONTRACT
- COMMAND_RUNNER_OPERATOR_CONTRACT
- COMMAND_RUNNER_SAFE_USE_RULES
- GOVERNANCE_DASHBOARD_CONTRACT
- GOVERNANCE_HISTORY_CONTRACT
- NON_MUTATION_BOUNDARY
- ACCEPTANCE_CRITERIA

DOES_NOT_OWN:
- INDIVIDUAL_GOVERNANCE_TOOL_LOGIC
- SOURCE_DOCUMENT_GRAMMAR
- SOURCE_CHANGE_CONTROL
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_ARCHITECTURE_CONTRACTS
- BRANCH_PROTECTION_POLICY
- AUTOMATIC_MERGE_POLICY
- AUTONOMOUS_SOURCE_REWRITE
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-GIT-001
- ZPE-REGISTRY-1
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-004

RELATED_DOCS:
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- .github/workflows/governance-pipeline.yml
- .github/workflows/zpe-command-runner.yml
- tools/zpe_governance_pipeline.py
- tools/zpe_pr_governance_summary.py
- tools/zpe_changed_file_targets.py
- tools/zpe_pr_run_context.py

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GOVERNANCE_REPORTING
- PR_AUTOMATION
- COMMAND_RUNNER
- MOBILE_GOVERNANCE
- CHANGED_FILE_TARGETING
- GOVERNANCE_DASHBOARD
- GOVERNANCE_HISTORY
- NON_MUTATING_AUTOMATION

---

SECTION_ID: GOVERNANCE_REPORTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- GOVERNANCE_REPORTING
- NON_MUTATING_PR_AUTOMATION
- COMMAND_RUNNER_OPERATOR_GUIDE

STATEMENT:
ZPE-BUILD-005 defines reporting, pull-request automation, and command-runner operator behavior that makes governance results easier to inspect, easier for AI sessions to consume, and easier for operators to trust without allowing automation to rewrite source.

DOCTRINE:
Governance reporting may summarize, comment, upload artifacts, select targets, expose history, and run approved non-mutating validation commands when explicitly invoked by an operator.

DOCTRINE:
Governance reporting must not rewrite source documents, auto-fix findings, auto-merge pull requests, or modify repository truth.

DOCTRINE:
Mobile-friendly governance execution is allowed only when the command surface remains explicit, whitelisted, auditable, and non-mutating.

---

SECTION_ID: PR_COMMENT_SUMMARY_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_GOVERNANCE_SUMMARY

SUMMARY_COMMENT_SHOULD_INCLUDE:
- aggregate governance status
- target or target set used for validation
- inventory entry count
- actionable overlap count
- actionable vocabulary count
- stale route review count
- source complexity review count
- mutation blast radius when available
- generated artifact pointers
- recommended next action

SUMMARY_COMMENT_RULE:
PR comments are allowed because they improve review ergonomics and do not mutate repository source.

SUMMARY_COMMENT_RULE:
PR comments must not claim approval beyond the generated governance status.

SUMMARY_COMMENT_RULE:
Normal PR governance summaries and command-runner governance summaries must use distinct PR comment markers so generic governance reporting does not overwrite command-runner run evidence.

SUMMARY_COMMENT_MARKERS:
- NORMAL_GOVERNANCE_SUMMARY: `<!-- ZPE_GOVERNANCE_SUMMARY_COMMENT -->`
- COMMAND_RUNNER_GOVERNANCE_SUMMARY: `<!-- ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT -->`
- COMMAND_RUNNER_INPUT_FAILURE: `<!-- ZPE_COMMAND_RUNNER_INPUT_FAILURE_COMMENT -->`

---

SECTION_ID: CHANGED_FILE_TARGET_SELECTION_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGED_FILE_AWARE_TARGETING

TARGET_SELECTION_RULE:
When a PR changes one or more active source documents, governance reporting should prefer changed active source documents as route-impact, neighborhood, and mutation-plan targets.

TARGET_SELECTION_RULE:
When multiple active source documents change, reporting may select a primary target and list additional changed source paths.

TARGET_SELECTION_RULE:
When no active source document changes, reporting may use README.md or another stable repository anchor for global governance checks.

TARGET_SELECTION_RULE:
Target selection must be transparent in the PR summary and generated dashboard.

---

SECTION_ID: COMMAND_RUNNER_OPERATOR_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMMAND_RUNNER_OPERATOR_GUIDE
- MOBILE_GOVERNANCE
- NON_MUTATING_PR_AUTOMATION

COMMAND_RUNNER_WORKFLOW:
1. Open or identify a pull request that needs governance validation.
2. Navigate to GitHub Actions.
3. Select `ZPE Command Runner`.
4. Select `Run workflow`.
5. Use `command: governance`.
6. Use `target: AUTO` when a PR number is supplied and the operator wants changed-file-aware target selection.
7. Use `ref: AUTO` when a PR number is supplied and the operator wants validation tied to the PR head.
8. Enter the target PR number in `pr_number`.
9. Run the workflow.
10. Review the generated PR governance summary comment, workflow result, and uploaded artifacts before deciding whether to continue review or merge.

PREFERRED_PR_AUTO_INPUT:
command: governance
target: AUTO
ref: AUTO
pr_number: <TARGET_PR_NUMBER>

COMMAND_RUNNER_EXPECTED_OUTPUT:
- workflow result status
- governance summary PR comment when `pr_number` is supplied
- command-runner context when run through PR_AUTO mode
- checked-out SHA and PR head SHA comparison
- resolved target
- generated governance artifacts
- blocking failure status when governance fails or warnings are configured as blocking

COMMAND_RUNNER_INPUT_FAILURE_OUTPUT:
- failed workflow result
- command-runner input-failure PR comment when a numeric `pr_number` is supplied
- workflow run link in the failure comment when available
- `zpe-command-runner-input-failure` artifact
- `80-generated-inventory/latest_command_runner_result.json`
- `80-generated-inventory/latest_command_runner_input_failure.md`
- explicit safety-boundary fields showing no checkout, no governance, no source mutation, and no merge attempted

COMMAND_RUNNER_REVIEW_RULE:
A successful command-runner workflow confirms that the approved governance command completed for the resolved target and checked-out ref; it does not approve source changes, approve merge, or replace human review.

COMMAND_RUNNER_REVIEW_RULE:
A failed command-runner workflow must be treated as a stop-and-review signal until the failed stage, warning, or blocker is understood.

COMMAND_RUNNER_REVIEW_RULE:
An input-validation failure must stop before checkout and before governance execution. It is expected to produce review evidence, not repository source changes.

COMMAND_RUNNER_MOBILE_OPERATOR_CHECKLIST:
- Confirm `Mode` is `PR_AUTO` when validating a pull request through AUTO inputs.
- Confirm `Checked-out SHA` equals `Head SHA` before treating the run as PR-head validation evidence.
- Confirm Snapshot, Trends, and AI packet statuses are acceptable.
- Review changed files and generated artifacts before deciding whether to continue review or merge.
- Treat command-runner comments as governance evidence only; human approval is still required for merge.

---

SECTION_ID: COMMAND_RUNNER_SAFE_USE_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- COMMAND_RUNNER_OPERATOR_GUIDE
- NON_MUTATING_PR_AUTOMATION
- MOBILE_GOVERNANCE

RULE_TYPE: REQUIREMENT
RULE_ID: COMMAND_RUNNER_MUST_USE_WHITELISTED_COMMANDS
APPLIES_TO:
- COMMAND_RUNNER
- MOBILE_GOVERNANCE
STATEMENT: The command runner must expose only approved command choices rather than accepting arbitrary shell command input.
RATIONALE: Phone-friendly governance execution must not become open-ended remote command execution.
ENFORCEMENT: Do not add command-runner commands unless the command is explicitly scoped, non-mutating by default, auditable, and approved through source review.

RULE_TYPE: REQUIREMENT
RULE_ID: COMMAND_RUNNER_PR_AUTO_PREFERS_EXACT_PR_HEAD
APPLIES_TO:
- COMMAND_RUNNER
- PR_AUTO_MODE
STATEMENT: PR_AUTO command-runner validation should resolve and report the PR head SHA so operators can confirm governance ran against the intended review state.
RATIONALE: Branch names can move; governance review should remain tied to the reviewed PR state.
ENFORCEMENT: Command-runner summaries should expose checked-out SHA, head SHA, resolved ref, and resolved target when available.

RULE_TYPE: REQUIREMENT
RULE_ID: COMMAND_RUNNER_INPUT_FAILURE_STOPS_BEFORE_CHECKOUT
APPLIES_TO:
- COMMAND_RUNNER
- INPUT_VALIDATION
STATEMENT: Command-runner input-validation failures must stop before checkout and before governance execution.
RATIONALE: Bad input should not create ambiguity about which repository state was inspected or whether governance was attempted.
ENFORCEMENT: Input-failure reporting should explicitly state that checkout, governance, source mutation, and merge were not attempted.

RULE_TYPE: REQUIREMENT
RULE_ID: COMMAND_RUNNER_SUMMARY_COMMENTS_USE_DISTINCT_MARKERS
APPLIES_TO:
- COMMAND_RUNNER
- PR_GOVERNANCE_SUMMARY
STATEMENT: Command-runner governance summary comments must use a distinct marker from normal governance summary comments.
RATIONALE: Command-runner run evidence must not be overwritten by generic PR governance reporting.
ENFORCEMENT: Use `ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT` for command-runner governance summaries and `ZPE_GOVERNANCE_SUMMARY_COMMENT` for normal governance summaries.

RULE_TYPE: INVARIANT
RULE_ID: COMMAND_RUNNER_DOES_NOT_APPROVE_MERGE
APPLIES_TO:
- COMMAND_RUNNER
- PR_GOVERNANCE_SUMMARY
STATEMENT: Command-runner success is evidence for review, not approval to merge.
RATIONALE: Governance automation reports status; source promotion remains a human/repository review decision.
ENFORCEMENT: Do not treat workflow success, generated comments, or uploaded artifacts as autonomous approval.

RULE_TYPE: INVARIANT
RULE_ID: COMMAND_RUNNER_DOES_NOT_MUTATE_SOURCE
APPLIES_TO:
- COMMAND_RUNNER
- NON_MUTATING_PR_AUTOMATION
STATEMENT: The command runner must not rewrite source documents, auto-fix findings, auto-merge branches, or mutate official repository truth.
RATIONALE: The command runner exists to make review executable from mobile without transferring source-change authority to automation.
ENFORCEMENT: Keep command-runner behavior limited to checkout, validation, generated artifacts, and PR comments unless a future ACTIVE source explicitly expands the boundary.

---

SECTION_ID: GOVERNANCE_DASHBOARD_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_DASHBOARD_ARTIFACT

DASHBOARD_ARTIFACT:
PATH: 80-generated-inventory/latest_governance_dashboard.md
PURPOSE: Provide a single human-readable governance summary for PR review, mobile review, and AI session handoff.

DASHBOARD_SHOULD_INCLUDE:
- aggregate status
- target context
- stage status summary
- artifact list
- governance counts
- risk notes
- next recommended action

DASHBOARD_RULE:
The dashboard is a generated review artifact and not doctrine.

---

SECTION_ID: GOVERNANCE_HISTORY_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_HISTORY_REPORTING

HISTORY_RULE:
Governance history may track repeated snapshot, trend, and dashboard outputs over time for observability.

HISTORY_RULE:
History is observability and must not become source truth.

HISTORY_RULE:
History should help operators detect governance regression, increased review surfaces, stale routing pressure, or source complexity growth.

---

SECTION_ID: NON_MUTATION_BOUNDARY
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- NON_MUTATING_PR_AUTOMATION

RULE_TYPE: INVARIANT
RULE_ID: GOVERNANCE_REPORTING_MUST_NOT_REWRITE_SOURCE
APPLIES_TO:
- PR_GOVERNANCE_SUMMARY
- GOVERNANCE_DASHBOARD_ARTIFACT
- GOVERNANCE_HISTORY_REPORTING
- CHANGED_FILE_AWARE_TARGETING
- COMMAND_RUNNER
STATEMENT: Governance reporting automation must not rewrite source documents, auto-fix governance findings, auto-merge branches, or mutate official repository truth.
RATIONALE: Reporting improves safety; autonomous mutation would collapse review authority.
ENFORCEMENT: Keep PR automation limited to checks, comments, artifacts, and reporting unless a future ACTIVE source explicitly expands the boundary.

---

SECTION_ID: ACCEPTANCE_CRITERIA
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOVERNANCE_REPORTING
- COMMAND_RUNNER_OPERATOR_GUIDE

ACCEPTANCE_CRITERIA:
- PR governance summaries are available without reading every artifact manually.
- Changed active source documents are preferred as governance targets when detectable.
- A generated dashboard artifact summarizes governance state.
- History remains observability, not doctrine.
- Automation does not rewrite source, auto-fix findings, or auto-merge PRs.
- Reporting supports mobile review and future AI session handoff.
- Command-runner operator guidance documents the preferred PR_AUTO input pattern.
- Command-runner output distinguishes validation evidence from merge approval.
- Command-runner safety rules preserve non-mutating, whitelisted command execution.
- Command-runner input failures produce a failure comment and artifact when possible.
- Command-runner input failures stop before checkout and governance execution.
- Command-runner failure comments include a workflow run link when available.
- Command-runner governance summaries and normal governance summaries do not overwrite each other.
- A mobile operator can determine whether to continue, stop, or merge from PR comments plus artifacts without relying on chat memory.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOVERNANCE_REPORTING

RULE_TYPE: INVARIANT
STATEMENT: Governance reporting and PR automation may make governance easier to execute and review, but they must not become autonomous source-change authority.
