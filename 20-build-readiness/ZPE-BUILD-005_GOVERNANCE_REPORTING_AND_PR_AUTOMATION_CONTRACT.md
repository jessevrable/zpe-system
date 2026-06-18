DOC_ID: ZPE-BUILD-005
DOC_TITLE: Governance Reporting and PR Automation Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.15
CREATED_DATE: 2026-05-24
LAST_UPDATED: 2026-06-18
LAST_APPROVED: 2026-05-27
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOVERNANCE_REPORTING
- PR_GOVERNANCE_SUMMARY
- CHANGED_FILE_AWARE_TARGETING
- COMMAND_RUNNER_OPERATOR_GUIDE
- GOVERNANCE_DASHBOARD_ARTIFACT
- GOVERNANCE_HISTORY_REPORTING
- NARROW_WARNING_GATED_ACCEPTANCE
- NON_MUTATING_PR_AUTOMATION
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- ONE_INPUT_PR_AUTO_WORKFLOW
- SOURCE_READ_EVIDENCE_REVIEW

OWNS:
- GOVERNANCE_REPORTING_PURPOSE
- PR_COMMENT_SUMMARY_CONTRACT
- SOURCE_READ_EVIDENCE_REVIEW_CONTRACT
- CHANGED_FILE_TARGET_SELECTION_CONTRACT
- COMMAND_RUNNER_OPERATOR_CONTRACT
- COMMENT_COMMAND_PR_AUTO_DISPATCH_CONTRACT
- ONE_INPUT_PR_AUTO_WORKFLOW_CONTRACT
- COMMAND_RUNNER_SAFE_USE_RULES
- GOVERNANCE_DASHBOARD_CONTRACT
- GOVERNANCE_HISTORY_CONTRACT
- NARROW_PLACEHOLDER_TARGETING_WARNING_ACCEPTANCE_CONTRACT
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
- 20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md
- .github/workflows/governance-pipeline.yml
- .github/workflows/zpe-command-runner.yml
- .github/workflows/pr-auto-dispatch.yml
- .github/workflows/run-pr-auto-governance.yml
- tools/zpe_governance_pipeline.py
- tools/zpe_pr_governance_summary.py
- tools/zpe_governance_dashboard.py
- tools/zpe_changed_file_targets.py
- tools/zpe_reporting_fixture_check.py
- tools/zpe_pr_run_context.py
- tools/zpe_source_expansion_preflight.py
- tools/zpe_route_verification.py
- tools/zpe_pr_source_read_evidence_check.py
- tools/zpe_pr_source_read_evidence_verifier.py
- tools/source_read_evidence_review_flow.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.14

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
- COMMENT_COMMAND_DISPATCH
- ONE_INPUT_WORKFLOW
- PR_AUTO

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

DOCTRINE:
One-input PR_AUTO workflow dispatch is allowed only as a fixed operator convenience wrapper around the approved PR_AUTO command-runner input pattern.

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
- route verification status, finding count, and severity counts when present
- source complexity review count
- source expansion preflight status, finding count, and severity counts when present
- mutation blast radius when available
- risk notes, including elevated mutation blast radius review pressure when present
- generated artifact pointers
- recommended next action

SUMMARY_COMMENT_RULE:
PR comments are allowed because they improve review ergonomics and do not mutate repository source.

SUMMARY_COMMENT_RULE:
PR comments must not claim approval beyond the generated governance status.

SUMMARY_COMMENT_RULE:
Normal PR governance summaries and command-runner governance summaries must use distinct PR comment markers so generic governance reporting does not overwrite command-runner run evidence.

SUMMARY_COMMENT_RULE:
Source expansion preflight output is generated review evidence and must be surfaced in PR summaries when present; it must not be treated as source approval, source rewrite authority, or merge approval.

SUMMARY_COMMENT_RULE:
Route verification output is generated review evidence and must be surfaced in PR summaries when present; it must not be treated as source approval, route approval, source rewrite authority, or merge approval.

SUMMARY_COMMENT_RULE:
Severity counts are reporting context only. Severity-count display must not convert generated evidence into source approval, auto-fix authority, auto-merge authority, or repository-truth mutation.

SUMMARY_COMMENT_RULE:
Mutation blast radius output is generated review evidence and must be surfaced in PR summaries when present; elevated blast radius may affect risk notes and recommended next action, but must not be treated as source approval, auto-fix authority, merge approval, or repository-truth mutation.

SUMMARY_COMMENT_MARKERS:
- NORMAL_GOVERNANCE_SUMMARY: `<!-- ZPE_GOVERNANCE_SUMMARY_COMMENT -->`
- COMMAND_RUNNER_GOVERNANCE_SUMMARY: `<!-- ZPE_COMMAND_RUNNER_GOVERNANCE_SUMMARY_COMMENT -->`
- COMMAND_RUNNER_INPUT_FAILURE: `<!-- ZPE_COMMAND_RUNNER_INPUT_FAILURE_COMMENT -->`
- PR_AUTO_COMMENT_DISPATCH: `<!-- ZPE_PR_AUTO_COMMENT_DISPATCH_COMMENT -->`

---

SECTION_ID: SOURCE_READ_EVIDENCE_REVIEW_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_READ_EVIDENCE_REVIEW
- PR_GOVERNANCE_SUMMARY
- OPERATOR_EVIDENCE_REVIEW

SOURCE_READ_EVIDENCE_REVIEW_RULE:
When a pull request body includes a source-read evidence table, source-read summary, or source-to-section map, review must expect machine-checkable source-read evidence before treating the PR body as repo-grounded review evidence.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
PR source-read summaries must use exact repository paths.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
Verified source-read entries must include exact path, DOC_ID, DOC_TITLE, STATUS, and verification method.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
DOC_ID-only source-read claims are not sufficient unless paired with exact repository path.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
Source-to-section maps may use DOC_ID shorthand only if those DOC_IDs appear in a verified source-read table or linked machine-checkable evidence.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
Claimed source paths must be machine-checkable.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
If source paths cannot be verified, they must be marked unverified or omitted from verified source-read evidence.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
Source-read evidence check output is review evidence only.

SOURCE_READ_EVIDENCE_REVIEW_RULE:
Source-read evidence check output does not approve source changes, implementation, merge, auto-approval, auto-merge, or product-build resumption.

RULE_TYPE: REQUIREMENT
RULE_ID: PR_SOURCE_READ_EVIDENCE_MUST_BE_PATH_BASED
APPLIES_TO:
- PR_GOVERNANCE_SUMMARY
- SOURCE_READ_SUMMARIES
- SOURCE_TO_SECTION_MAPS
STATEMENT: Source-read evidence used in PR review must be exact-path, metadata-verified, and machine-checkable before it is treated as verified review evidence.
RATIONALE: Exact source paths and metadata checks prevent PR-body source-read drift from old paths, title paraphrase, renamed documents, or DOC_ID-only shorthand.
ENFORCEMENT: If source-read evidence cannot be verified, mark it unverified, omit it from verified evidence, or stop merge review until the PR body is corrected.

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
When no active source document changes directly, reporting should inspect ACTIVE source document `RELATED_DOCS` relationships and may select an ACTIVE source document that declares the changed file as a related implementation, workflow, or tooling surface.

TARGET_SELECTION_RULE:
When a changed tooling or workflow file maps to an ACTIVE source document through `RELATED_DOCS`, that mapped source document should be preferred over the generic `README.md` fallback so PR_AUTO validates the relevant governance contract instead of an unrelated stable anchor.

TARGET_SELECTION_RULE:
When no active source document changes and no related active source document is detectable, reporting may use README.md or another stable repository anchor for global governance checks.

TARGET_SELECTION_RULE:
Target selection must be transparent in the PR summary and generated dashboard, including whether the selected target was directly changed or mapped through a related-source relationship.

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
- Review source expansion preflight status and finding counts when present.
- Review route verification status and finding counts when present.
- Review generated severity counts when present as review context only.
- Review mutation blast radius when present as review context only.
- Review changed files and generated artifacts before deciding whether to continue review or merge.
- Treat command-runner comments as governance evidence only; human approval is still required for merge.

---

SECTION_ID: COMMENT_COMMAND_PR_AUTO_DISPATCH_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- COMMAND_RUNNER_OPERATOR_GUIDE
- MOBILE_GOVERNANCE
- NON_MUTATING_PR_AUTOMATION

DISPATCH_COMMENT_COMMAND:
`/zpe run-pr-auto`

STATEMENT:
A comment-command PR_AUTO dispatch lane may trigger the existing `ZPE Command Runner` workflow for a specific pull request only after an operator explicitly authorizes that narrow validation action by posting the exact approved command on the target pull request.

COMMENT_COMMAND_DISPATCH_WORKFLOW:
1. An operator identifies an open pull request that needs PR_AUTO governance validation.
2. The operator explicitly authorizes the dispatch action by posting `/zpe run-pr-auto` as a pull-request comment.
3. The comment dispatch workflow validates that the comment event targets an open pull request against `main`.
4. The comment dispatch workflow verifies that the actor has repository write, maintain, or admin permission.
5. The comment dispatch workflow uploads a dispatch receipt artifact.
6. The comment dispatch workflow may attempt to post or update a PR dispatch receipt comment, but receipt-comment posting is best-effort and must not block command-runner dispatch after validation succeeds.
7. The comment dispatch workflow dispatches `ZPE Command Runner` using the fixed PR_AUTO input pattern.
8. The command runner produces its normal governance summary comment and artifacts.
9. Human review remains required before merge.

FIXED_DISPATCH_INPUT:
command: governance
target: AUTO
ref: AUTO
pr_number: <COMMENTED_PR_NUMBER>

COMMENT_COMMAND_DISPATCH_RULE:
The comment command workflow must not expose arbitrary command, target, ref, or shell input.

COMMENT_COMMAND_DISPATCH_RULE:
The comment command workflow must not dispatch validation for closed pull requests, merged pull requests, or pull requests whose base branch is not `main`.

COMMENT_COMMAND_DISPATCH_RULE:
The comment command workflow must upload a dispatch receipt artifact because artifact evidence is more reliable than comment posting across GitHub event contexts.

COMMENT_COMMAND_DISPATCH_RULE:
The comment command workflow may post or update a PR dispatch receipt comment because comments improve review ergonomics, but receipt-comment failure must not prevent validated command-runner dispatch.

COMMENT_COMMAND_DISPATCH_RULE:
Posting `/zpe run-pr-auto` is approval to run non-mutating PR_AUTO governance validation only. It is not approval to merge, approve source changes, auto-fix findings, rewrite source, or mutate repository truth.

COMMENT_COMMAND_DISPATCH_RULE:
The label-based `zpe:run-pr-auto` dispatch lane is not active doctrine because validation showed PR label events were not reliable in this repository setup. Do not preserve or rebuild label dispatch unless a future ACTIVE source explicitly re-approves it with fresh validation evidence.

---

SECTION_ID: ONE_INPUT_PR_AUTO_WORKFLOW_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ONE_INPUT_PR_AUTO_WORKFLOW
- COMMAND_RUNNER_OPERATOR_GUIDE
- MOBILE_GOVERNANCE
- NON_MUTATING_PR_AUTOMATION

ONE_INPUT_WORKFLOW:
`Run PR_AUTO Governance`

STATEMENT:
A one-input PR_AUTO workflow may dispatch the existing `ZPE Command Runner` workflow for a specific pull request only after an operator explicitly supplies the target pull request number through the workflow-dispatch input.

ONE_INPUT_WORKFLOW_DISPATCH:
1. An operator opens GitHub Actions.
2. The operator selects `Run PR_AUTO Governance`.
3. The operator selects `Run workflow`.
4. The operator enters the target pull request number in `pr_number`.
5. The workflow validates that `pr_number` is present, single-line, and numeric.
6. The workflow dispatches `ZPE Command Runner` using the fixed PR_AUTO input pattern.
7. The command runner resolves the target pull request, validates the current PR head, and produces its normal governance summary comment and artifacts.
8. Human review remains required before merge.

ONE_INPUT_FIXED_DISPATCH_INPUT:
command: governance
target: AUTO
ref: AUTO
pr_number: <WORKFLOW_INPUT_PR_NUMBER>

ONE_INPUT_WORKFLOW_RULE:
The one-input workflow must not expose arbitrary command, target, ref, or shell input.

ONE_INPUT_WORKFLOW_RULE:
The one-input workflow must validate that the supplied pull request number is numeric before dispatching command-runner validation.

ONE_INPUT_WORKFLOW_RULE:
The one-input workflow is a convenience wrapper around the approved PR_AUTO command-runner pattern; it must not implement independent governance logic, approval logic, source mutation, or merge behavior.

ONE_INPUT_WORKFLOW_RULE:
Running `Run PR_AUTO Governance` is approval to run non-mutating PR_AUTO governance validation only. It is not approval to merge, approve source changes, auto-fix findings, rewrite source, or mutate repository truth.

---

SECTION_ID: COMMAND_RUNNER_SAFE_USE_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- COMMAND_RUNNER_OPERATOR_GUIDE
- NON_MUTATING_PR_AUTOMATION
- MOBILE_GOVERNANCE
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- ONE_INPUT_PR_AUTO_WORKFLOW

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

RULE_TYPE: REQUIREMENT
RULE_ID: COMMENT_COMMAND_DISPATCH_REQUIRES_EXACT_COMMAND
APPLIES_TO:
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- AI_ASSISTED_PR_AUTOMATION
STATEMENT: The PR_AUTO comment dispatch lane must require the exact `/zpe run-pr-auto` command on the target pull request.
RATIONALE: Exact-command matching prevents broad PR comments from becoming unintended workflow triggers.
ENFORCEMENT: Do not dispatch command-runner validation from loose, partial, or natural-language comment matches.

RULE_TYPE: REQUIREMENT
RULE_ID: COMMENT_COMMAND_DISPATCH_IS_FIXED_PR_AUTO_ONLY
APPLIES_TO:
- COMMENT_COMMAND_PR_AUTO_DISPATCH
STATEMENT: Comment command dispatch must invoke only the fixed PR_AUTO command-runner input pattern and must not accept arbitrary commands, targets, refs, or shell input.
RATIONALE: The comment command is safe because it maps to one non-mutating validation action.
ENFORCEMENT: Keep comment command dispatch hard-coded to `command=governance`, `target=AUTO`, `ref=AUTO`, and the commented PR number.

RULE_TYPE: REQUIREMENT
RULE_ID: COMMENT_COMMAND_DISPATCH_REQUIRES_AUTHORIZED_ACTOR
APPLIES_TO:
- COMMENT_COMMAND_PR_AUTO_DISPATCH
STATEMENT: Comment command dispatch must verify the commenting actor has repository write, maintain, or admin permission before dispatching command-runner validation.
RATIONALE: Pull-request comments are easier to create than workflow dispatches; authorization must remain explicit and auditable.
ENFORCEMENT: Stop before command-runner dispatch when actor permission cannot be verified or is below write-level access.

RULE_TYPE: REQUIREMENT
RULE_ID: COMMENT_COMMAND_RECEIPT_COMMENT_IS_BEST_EFFORT
APPLIES_TO:
- COMMENT_COMMAND_PR_AUTO_DISPATCH
STATEMENT: PR_AUTO comment-dispatch receipt comments are best-effort review ergonomics and must not block validated command-runner dispatch when GitHub refuses comment creation or update.
RATIONALE: The authoritative review evidence is the workflow run, uploaded dispatch receipt artifact, and command-runner governance summary; GitHub token context may restrict secondary comment writes.
ENFORCEMENT: Upload dispatch receipt artifacts before attempting receipt-comment posting, and keep receipt-comment posting non-blocking.

RULE_TYPE: INVARIANT
RULE_ID: COMMENT_COMMAND_DISPATCH_DOES_NOT_APPROVE_OR_MERGE
APPLIES_TO:
- COMMENT_COMMAND_PR_AUTO_DISPATCH
STATEMENT: Posting `/zpe run-pr-auto` is approval to run validation evidence only; it is not approval to merge, approve source changes, auto-fix findings, or mutate source.
RATIONALE: Validation execution and source promotion must remain separate authority boundaries.
ENFORCEMENT: Comment-dispatch workflows must not call approval, merge, source rewrite, or auto-fix actions.

RULE_TYPE: REQUIREMENT
RULE_ID: ONE_INPUT_WORKFLOW_IS_FIXED_PR_AUTO_ONLY
APPLIES_TO:
- ONE_INPUT_PR_AUTO_WORKFLOW
STATEMENT: The one-input workflow must invoke only the fixed PR_AUTO command-runner input pattern and must not accept arbitrary commands, targets, refs, or shell input.
RATIONALE: The one-input workflow is safe only because it narrows operator input to a target pull request number.
ENFORCEMENT: Keep the workflow hard-coded to `command=governance`, `target=AUTO`, `ref=AUTO`, and the supplied numeric `pr_number`.

RULE_TYPE: INVARIANT
RULE_ID: ONE_INPUT_WORKFLOW_DOES_NOT_APPROVE_OR_MERGE
APPLIES_TO:
- ONE_INPUT_PR_AUTO_WORKFLOW
STATEMENT: Running `Run PR_AUTO Governance` is approval to run validation evidence only; it is not approval to merge, approve source changes, auto-fix findings, or mutate source.
RATIONALE: Operator convenience wrappers must not become source-promotion authority.
ENFORCEMENT: One-input workflows must not call approval, merge, source rewrite, or auto-fix actions.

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
- target-selection reason
- changed-file count
- changed active source document count
- related active source document count
- mapped related-source relationships when present
- stage status summary
- artifact list, including the changed-file target selection artifact when present
- governance counts
- source expansion preflight status, finding count, and severity counts when present
- route verification status, finding count, and severity counts when present
- mutation blast radius when available
- risk notes, including elevated mutation blast radius review pressure when present
- next recommended action

DASHBOARD_RULE:
The dashboard is a generated review artifact and not doctrine.

DASHBOARD_RULE:
The dashboard should surface source expansion preflight results when present because preflight findings affect whether source-expansion work is ready, blocked, or review-required.

DASHBOARD_RULE:
The dashboard should surface route verification results when present because route verification findings affect whether generated route-impact evidence is internally consistent and inventory-resolvable.

DASHBOARD_RULE:
The dashboard should surface generated severity counts when present as review context only; severity-count display must not be treated as source approval, auto-fix approval, merge approval, or repository-truth mutation.

DASHBOARD_RULE:
The dashboard should surface target-selection details when present so operators can determine whether validation used a directly changed source document, a related active source document, or a fallback governance anchor.

DASHBOARD_RULE:
The dashboard should surface mutation blast radius when present because blast-radius level affects whether operators should continue normal review, review warning surfaces, or stop for blocking mutation-planning evidence.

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

SECTION_ID: NARROW_PLACEHOLDER_TARGETING_WARNING_ACCEPTANCE_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NARROW_WARNING_GATED_ACCEPTANCE
- CHANGED_FILE_AWARE_TARGETING
- NON_MUTATING_PR_AUTOMATION

STATEMENT:
A governance automation hardening PR may treat already-disclosed `governance_history_report=WATCH` and `authority_boundary=REVIEW` surfaces as review evidence rather than workflow-blocking surfaces only for the narrow placeholder scaffold target-selection hardening case defined in this section.

ACCEPTANCE_SCOPE:
- primary governance target is `20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md`
- change summary is `Harden placeholder scaffold governance target selection`
- change type is `SOURCE_MODIFICATION`
- changed files are limited to B005 source alignment, changed-file target-selection tooling, reporting fixture coverage, pipeline acceptance logic, and PR summary disclosure tooling
- no `app/` files are changed
- no generated governance artifacts are changed or committed
- no product scaffold, implementation, package, runtime, schema, security, deployment, production, customer-data, integration, business-logic, or implementation-task files are changed
- mutation-plan blocking surfaces are zero
- source complexity actionable review surfaces are zero
- route verification is `VERIFIED` with zero findings
- source expansion preflight is `READY` with zero findings
- the exact PR #101 placeholder scaffold changed-file set routes to ZPE-BUILD-011 with `PLACEHOLDER_SCAFFOLD_AUTHORIZED_BY_B011`
- negative app/source/package cases do not route to ZPE-BUILD-011 through the placeholder scaffold shortcut
- `--fail-on-warning` remains enabled
- governance output still discloses the accepted WATCH/REVIEW surfaces

ACCEPTANCE_RULE:
When every acceptance-scope condition is true, the accepted WATCH/REVIEW surfaces remain generated review evidence and may be excluded from workflow-blocking warning-gated surfaces for that run only.

ACCEPTANCE_RULE:
If any acceptance-scope condition is false, `governance_history_report=WATCH` and `authority_boundary=REVIEW` must remain warning-gated under `--fail-on-warning`.

ACCEPTANCE_RULE:
This acceptance does not approve source changes, approve merge, lower global risk classification, remove history WATCH detection, remove authority boundary REVIEW detection, disable warning gates, or authorize implementation.

RULE_TYPE: REQUIREMENT
RULE_ID: PLACEHOLDER_TARGETING_WARNING_ACCEPTANCE_IS_EXACT_SCOPE_ONLY
APPLIES_TO:
- GOVERNANCE_REPORTING
- CHANGED_FILE_AWARE_TARGETING
- PR_GOVERNANCE_SUMMARY
STATEMENT: Placeholder scaffold target-selection warning acceptance is valid only for the exact governance automation hardening scope and clean evidence conditions defined in this section.
RATIONALE: The repository needs a reviewable path for this narrow governance-targeting fix without weakening warning-gated governance for broader source, app, implementation, or automation changes.
ENFORCEMENT: Preserve warning-gated failure for all broader or dirty cases, and surface accepted warning evidence in generated reporting instead of erasing it.

---

SECTION_ID: NON_MUTATION_BOUNDARY
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- NON_MUTATING_PR_AUTOMATION
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- ONE_INPUT_PR_AUTO_WORKFLOW

RULE_TYPE: INVARIANT
RULE_ID: GOVERNANCE_REPORTING_MUST_NOT_REWRITE_SOURCE
APPLIES_TO:
- PR_GOVERNANCE_SUMMARY
- GOVERNANCE_DASHBOARD_ARTIFACT
- GOVERNANCE_HISTORY_REPORTING
- CHANGED_FILE_AWARE_TARGETING
- COMMAND_RUNNER
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- ONE_INPUT_PR_AUTO_WORKFLOW
STATEMENT: Governance reporting automation must not rewrite source documents, auto-fix governance findings, auto-merge branches, or mutate official repository truth.
RATIONALE: Reporting improves safety; autonomous mutation would collapse review authority.
ENFORCEMENT: Keep PR automation limited to checks, comments, artifacts, dispatch receipts, fixed PR_AUTO dispatch wrappers, and reporting unless a future ACTIVE source explicitly expands the boundary.

---

SECTION_ID: ACCEPTANCE_CRITERIA
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOVERNANCE_REPORTING
- COMMAND_RUNNER_OPERATOR_GUIDE
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- ONE_INPUT_PR_AUTO_WORKFLOW

ACCEPTANCE_CRITERIA:
- PR governance summaries are available without reading every artifact manually.
- PR source-read summaries use exact paths, DOC_ID, DOC_TITLE, STATUS, and verification method before being treated as verified review evidence.
- Source-to-section DOC_ID shorthand is backed by verified source-read evidence or linked machine-checkable evidence.
- Source-read evidence check output remains review evidence only and does not approve source changes, implementation, merge, auto-approval, auto-merge, or product-build resumption.
- Changed active source documents are preferred as governance targets when detectable.
- Changed implementation, workflow, or tooling files may map to related active source documents through `RELATED_DOCS` before falling back to README.md.
- Source expansion preflight status, finding counts, and severity counts appear in PR summaries and dashboard artifacts when generated.
- Route verification status, finding counts, and severity counts appear in PR summaries and dashboard artifacts when generated.
- Mutation blast radius appears in PR summaries and dashboard artifacts when generated.
- Elevated mutation blast radius levels appear as risk notes and affect recommended next action when generated.
- A generated dashboard artifact summarizes governance state.
- A generated dashboard artifact exposes target-selection reason, changed-file counts, active-source counts, related-source counts, and mapped related-source relationships when generated.
- History remains observability, not doctrine.
- Narrow placeholder scaffold target-selection warning acceptance is exact-scope only and keeps accepted WATCH/REVIEW surfaces visible as review evidence.
- Automation does not rewrite source, auto-fix findings, or auto-merge PRs.
- Reporting supports mobile review and future AI session handoff.
- Command-runner operator guidance documents the preferred PR_AUTO input pattern.
- Command-runner output distinguishes validation evidence from merge approval.
- Command-runner safety rules preserve non-mutating, whitelisted command execution.
- Command-runner input failures produce a failure comment and artifact when possible.
- Command-runner input failures stop before checkout and governance execution.
- Command-runner failure comments include a workflow run link when available.
- Command-runner governance summaries and normal governance summaries do not overwrite each other.
- Comment-command PR_AUTO dispatch is fixed to the approved governance command and target PR number.
- Comment-command PR_AUTO dispatch requires the exact `/zpe run-pr-auto` command, authorized actor verification, and does not approve, merge, auto-fix, or mutate source.
- Comment-command PR_AUTO dispatch uploads dispatch receipt artifacts and treats receipt-comment posting as best-effort, non-blocking review ergonomics.
- One-input PR_AUTO workflow dispatch is fixed to the approved governance command and supplied pull request number.
- One-input PR_AUTO workflow dispatch validates numeric pull request input and does not expose arbitrary command, target, ref, or shell input.
- One-input PR_AUTO workflow dispatch does not approve, merge, auto-fix, or mutate source.
- Label-based PR_AUTO dispatch is not active doctrine after failed validation and must not be treated as supported automation.
- A mobile operator can determine whether to continue, stop, or merge from PR comments plus artifacts without relying on chat memory.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOVERNANCE_REPORTING
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- ONE_INPUT_PR_AUTO_WORKFLOW

RULE_TYPE: INVARIANT
RULE_ID: GOVERNANCE_REPORTING_EVIDENCE_NOT_SOURCE_AUTHORITY
APPLIES_TO:
- GOVERNANCE_REPORTING
- PR_GOVERNANCE_SUMMARY
- GOVERNANCE_DASHBOARD_ARTIFACT
- COMMAND_RUNNER
- COMMENT_COMMAND_PR_AUTO_DISPATCH
- ONE_INPUT_PR_AUTO_WORKFLOW
STATEMENT: Governance reporting and PR automation may make governance easier to execute and review, but they must not become autonomous source-change authority.
RATIONALE: Reporting and PR automation produce review evidence; source authority remains with ACTIVE source doctrine and human repository promotion boundaries.
ENFORCEMENT: Do not treat governance summaries, dashboard artifacts, command-runner success, dispatch receipts, workflow success, or generated evidence as approval to rewrite source, auto-fix findings, approve source changes, or merge branches.
