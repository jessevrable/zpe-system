DOC_ID: ZPE-BUILD-081
DOC_TITLE: B078 Build Identity Source Amendment Warning Acceptance Routing Clarification Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-09-25
LAST_UPDATED: 2026-09-25
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- B078_BUILD_IDENTITY_SOURCE_AMENDMENT_WARNING_ACCEPTANCE_ROUTING
- PR_249_B078_SOURCE_AMENDMENT_WARNING_GATED_REVIEW_EVIDENCE
- EXACT_PR_249_ACCEPTED_WARNING_BOUNDARY
- IMMUTABLE_HISTORICAL_EVIDENCE_SNAPSHOT
- AUTHORIZED_CURRENT_MAIN_ADVANCEMENT_BOUNDARY
- LIVE_BASE_CANDIDATE_REEVALUATION_BOUNDARY
- FUTURE_B004_B005_TOOLING_CONSUMPTION_HANDOFF
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B081_SOURCE_ONLY_WARNING_ACCEPTANCE_ROUTING_PURPOSE
- B081_EXACT_PR_249_CASE_DEFINITION
- B081_IMMUTABLE_HISTORICAL_EVIDENCE_SNAPSHOT
- B081_AUTHORIZED_CURRENT_MAIN_ADVANCEMENT_BOUNDARY
- B081_LIVE_BASE_CANDIDATE_REEVALUATION_BOUNDARY
- B081_REQUIRED_EVIDENCE_MATCH_CONDITIONS
- B081_ACCEPTED_WARNING_SURFACE_SET
- B081_FUTURE_TOOLING_CONSUMPTION_BOUNDARY
- B081_NON_ACCEPTANCE_AND_STOP_CONDITIONS
- B081_REPORTING_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- PR_249_MODIFICATION_OR_STATUS_CHANGE
- B078_SOURCE_AMENDMENT
- B078_IMPLEMENTATION_AUTHORITY
- GOVERNANCE_TOOLING_IMPLEMENTATION
- GOVERNANCE_PIPELINE_OR_WORKFLOW_CHANGE
- WARNING_ACCEPTANCE_PREDICATE_IMPLEMENTATION
- GLOBAL_WARNING_ACCEPTANCE_OR_SUPPRESSION
- FAIL_ON_WARNING_WEAKENING
- APPLICATION_OR_FIRESTORE_IMPLEMENTATION
- CLOUD_RESOURCE_OR_DEPLOYMENT_MUTATION
- SOURCE_PROMOTION_OR_IMPLEMENTATION_APPROVAL
- PR_APPROVAL_OR_MERGE_APPROVAL
- AUTO_APPROVAL_OR_AUTO_MERGE

DEPENDS_ON:
- ZPE-004
- ZPE-006
- ZPE-BUILD-004
- ZPE-BUILD-005
- ZPE-BUILD-017
- ZPE-BUILD-018
- ZPE-BUILD-028
- ZPE-BUILD-078

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-006_GOVERNANCE_ADJUDICATION_POLICY_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-017_B016_GOVERNANCE_HISTORY_WATCH_ACCEPTANCE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-018_B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-028_B027_APP_ARTIFACT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-079_B078_CLOUD_RUN_PHASE_A_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-080_B079_ACTIVATION_REPAIR_AUTHORIZATION_AMENDMENT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- B078
- PR_249
- SOURCE_ONLY
- WARNING_ACCEPTANCE
- REVIEW_EVIDENCE
- AUTHORIZED_BASE_ADVANCEMENT
- LIVE_REEVALUATION
- FAIL_CLOSED
- HUMAN_REVIEW_BOUNDARY

---

SECTION_ID: B081_SOURCE_ONLY_WARNING_ACCEPTANCE_ROUTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- B078_BUILD_IDENTITY_SOURCE_AMENDMENT_WARNING_ACCEPTANCE_ROUTING
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
B081 defines a source-only, fail-closed route by which the exact warning-gated governance evidence of B078 source-amendment PR #249 may later be treated as review evidence. Activation requires the human-reviewed merge of this B081 source PR and the separate, later human-reviewed merge of one exact B004/B005 tooling consumer. B081 itself neither implements the consumer nor changes PR #249 or its checks.

NON_GOALS:
- Change the B078 amendment or implementation authority.
- Make PR #249 green, approve it, merge it, or modify its metadata.
- Suppress warnings or relax `--fail-on-warning` globally.
- Invent a cloud-state owner attestation for this source-only case.
- Authorize IAM, buckets, builds, triggers, deployment, Phase B continuation, or other cloud mutation.

RULE_TYPE: INVARIANT
RULE_ID: B081_SOURCE_ROUTE_IS_NOT_TOOLING_OR_APPROVAL
APPLIES_TO:
- B081_SOURCE_PR
- PR_249_REVIEW
STATEMENT: B081 is review-evidence routing only; acceptance cannot occur until a separate B004/B005 consumer is reviewed and merged and all live conditions pass.
RATIONALE: Source authority, tooling behavior, workflow result, and human approval are distinct.
ENFORCEMENT: Keep this source PR to the exact five source/routing files and retain human review for both PRs and for PR #249.

---

SECTION_ID: B081_EXACT_PR_249_CASE_DEFINITION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_249_B078_SOURCE_AMENDMENT_WARNING_GATED_REVIEW_EVIDENCE
- EXACT_PR_249_ACCEPTED_WARNING_BOUNDARY

EXACT_PR_IDENTITY:
- Repository: `jessevrable/zpe-system`.
- PR: `#249`, title `[codex] Amend B078 build identity and source transport boundaries`.
- Base branch: `main`; historical evidence base: `f032723da69699a1e468c324b19a2e85df55e7af`.
- Head branch: `codex/b078-build-identity-source-amendment`; unchanged head: `34928b83fecf06808d26163429388dbd9febfc87`.
- Exact one-commit set: `34928b83fecf06808d26163429388dbd9febfc87`, subject `[codex] Amend B078 build identity and source transport boundaries`.
- At evidence capture: open, non-draft, mergeable, unmerged, auto-merge disabled.

EXACT_PR_CHANGED_FILES:
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

CHANGED_FILE_RULE:
The future consumer must derive PR #249's changed-file set with merge-base-aware triple-dot semantics between current main and the unchanged head. A two-dot comparison that includes authorized current-main-only B081 or consumer changes is invalid.

HISTORICAL_TARGET_SELECTION:
- Changed files: `6`; changed ACTIVE source documents: `6`; related ACTIVE source documents: `81`.
- Primary target: `01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md`.
- Selection reason: `CHANGED_ACTIVE_SOURCE_DOCUMENT`.

---

SECTION_ID: B081_IMMUTABLE_HISTORICAL_EVIDENCE_SNAPSHOT
SECTION_TYPE: EVIDENCE
SECTION_SCOPE:
- IMMUTABLE_HISTORICAL_EVIDENCE_SNAPSHOT
- PR_249_B078_SOURCE_AMENDMENT_WARNING_GATED_REVIEW_EVIDENCE

EVIDENCE_DATE: 2026-09-25
WORKFLOW_EVIDENCE:
- Governance Pipeline run `429`, run ID `36169374328`, job ID `108184886796`, event `pull_request`, checked PR `#249`.
- Checked-out historical merge candidate `594f4bb40f3e8b4e30b89e8c1eac6da798986b65`; validated head `34928b83fecf06808d26163429388dbd9febfc87`.
- Historical current main and merge base `f032723da69699a1e468c324b19a2e85df55e7af`.
- Aggregate `BLOCKED` with `--fail-on-warning` enabled; warning-gated failure `warning_gating_blocked`.
- Accepted warning surfaces before B081 consumption: none. Non-warning blocking surfaces: none. Mutation-plan blocking surfaces: `0`.

HISTORICAL_WARNING_SURFACES:
- `governance_snapshot = CAUTION`.
- `governance_trends = WATCH`.
- `governance_history_report = WATCH`.
- `ai_packet = CAUTION`.

HISTORICAL_CONTEXT:
- Inventory entries `149`; actionable overlap collisions `99`; actionable vocabulary findings `0`; stale-route review findings `0`.
- Route verification `VERIFIED` with `0` findings; source expansion preflight `READY` with `0` findings.
- Source complexity actionable surfaces `38`.
- Mutation blast radius `HIGH`; affected documents `49`, routing surfaces `47`, review surfaces `49`, blocking surfaces `0`.

HISTORICAL_EVIDENCE_LIMIT:
The date, SHAs, run/job IDs, warning tuple, selection data, and absolute totals above preserve the 2026-09-25 provenance. They do not require a future current-main SHA or repository-wide absolute count to equal the historical values. A one-time historical match is insufficient for acceptance; fresh live evaluation is mandatory.

---

SECTION_ID: B081_AUTHORIZED_CURRENT_MAIN_ADVANCEMENT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZED_CURRENT_MAIN_ADVANCEMENT_BOUNDARY
- PR_249_B078_SOURCE_AMENDMENT_WARNING_GATED_REVIEW_EVIDENCE

AUTHORIZED_ADVANCEMENT_1:
One human-reviewed merge of this B081 source PR, with effective changed files exactly the B081 contract, ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002. Its merge must be verified, not inferred from a passing check.

AUTHORIZED_ADVANCEMENT_2:
One later, separately invoked, source-routed, human-reviewed B004/B005 governance tooling consumer for this exact B081/PR #249 case. Its minimum necessary governance tooling, reporting, context, workflow, and fixture file allowlist must be defined after direct inspection of then-current main and reviewed in that later PR. Its effective changed files must match that reviewed allowlist; it may contain no application, package, lockfile, Firebase, Cloud Run, deployment, generated inventory, or PR #249 source file.

ADVANCEMENT_VERIFICATION:
- Current main must descend from the historical evidence base.
- PR #249 head must remain unchanged.
- The current-main/head merge base must remain `f032723da69699a1e468c324b19a2e85df55e7af` unless separately reviewed source explicitly proves another safe relation.
- Verify GitHub PR metadata and reviews, Git ancestry, merge-parent evidence, and exact effective changed files for each advancement; do not hardcode unknown future merge SHAs.
- No unrelated commit may occur in the advancement range. Any third main advancement or unrelated main commit before activation fails closed.
- A current base SHA different from the historical base is expected after authorized advancement and is not, alone, drift.

RULE_TYPE: REQUIREMENT
RULE_ID: B081_ADVANCEMENT_REQUIRES_EXACT_TWO_REVIEWED_MERGES
APPLIES_TO:
- FUTURE_B004_B005_TOOLING_CONSUMER
- PR_249_REVIEW
STATEMENT: B081 consumption requires exactly the B081 source merge followed by one approved B004/B005 consumer merge and no other current-main advancement.
RATIONALE: Acceptance must survive its own source merge without admitting unrelated repository evolution.
ENFORCEMENT: Reject missing, additional, reordered, unreviewed, or file-expanded advancement.

---

SECTION_ID: B081_LIVE_BASE_CANDIDATE_REEVALUATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- LIVE_BASE_CANDIDATE_REEVALUATION_BOUNDARY
- NO_WARNING_REGRESSION

LIVE_REEVALUATION:
At the future activation point, evaluate the then-current `main` tip and the current PR #249 merge candidate with identical current governance source, tooling, history, inputs, and options. Require verifiable candidate construction from that main tip and the unchanged PR head; record both SHAs and their merge base. Compare normalized evidence, not historical absolute counts.

EQUIVALENCE_REQUIREMENT:
The candidate must introduce no warning or blocker regression attributable to PR #249. Overlap, complexity, retrieval, route, preflight, mutation, vocabulary, stale-route, and blast-radius evidence must be equivalent between current main and candidate except for the exact expected six-file PR #249 topology. Inventory and other repository totals may change through only the authorized advancement, but may not hide candidate regression, weakened thresholds, altered history, or warning suppression. All repository and application validation evidence must remain successful.

RULE_TYPE: REQUIREMENT
RULE_ID: B081_FRESH_EQUIVALENCE_PRECEDES_ACCEPTANCE
APPLIES_TO:
- FUTURE_B004_B005_TOOLING_CONSUMER
STATEMENT: Fresh live base-versus-candidate equivalence is required after both authorized merges.
RATIONALE: The historical run cannot prove a future merge candidate remains safe.
ENFORCEMENT: Fail closed on missing or non-equivalent live evidence.

---

SECTION_ID: B081_REQUIRED_EVIDENCE_MATCH_CONDITIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_PR_249_ACCEPTED_WARNING_BOUNDARY
- LIVE_BASE_CANDIDATE_REEVALUATION_BOUNDARY

REQUIRED_LIVE_PR_MATCH:
- Repository, PR number, title, base branch, head branch, head SHA, one-commit set, open/non-draft/mergeable/unmerged state, and disabled auto-merge match the exact case.
- Merge-base-aware changed-file set remains exactly six ACTIVE source/routing documents listed above; no application, workflow, tooling, generated, package, lockfile, environment, credential, Firebase, Firestore, deployment, or cloud-resource file enters PR #249.
- B078 source authority and source-only amendment scope remain unchanged; no new cloud or deployment claim is introduced.
- Historical run/job/merge-candidate evidence remains available and matches the immutable snapshot.

REQUIRED_LIVE_PIPELINE_MATCH:
- Before acceptance, raw aggregate remains `BLOCKED` only because `--fail-on-warning` is enabled and exit reason is `warning_gating_blocked`.
- Raw warning-gated surfaces are exactly the four declared statuses, with no other accepted-warning route, new surface, or status drift.
- No non-warning blocking surface or stage failure exists; mutation-plan blocking surfaces remain `0`.
- Route verification remains `VERIFIED`/`0`; source expansion preflight `READY`/`0`; actionable vocabulary findings `0`; stale-route findings `0`.
- Fresh base-versus-candidate comparison, exact source validation, repository validation, application validation, and metadata evidence all pass.

EVIDENCE_SOURCE_RULE:
Both immutable run #429 provenance and fresh live PR/workflow/ancestry/validation evidence are required. Neither may substitute for the other. Unknown, unavailable, contradictory, or unverified evidence fails closed.

---

SECTION_ID: B081_ACCEPTED_WARNING_SURFACE_SET
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_PR_249_ACCEPTED_WARNING_BOUNDARY
- REVIEW_EVIDENCE_ONLY

ACCEPTED_WARNING_SURFACES_FOR_THIS_CASE:
- `governance_snapshot = CAUTION`.
- `governance_trends = WATCH`.
- `governance_history_report = WATCH`.
- `ai_packet = CAUTION`.

ACCEPTANCE_EFFECT:
Only after every B081 match, advancement, equivalence, validation, and stop-condition check succeeds may the later consumer report these four visible surfaces as `REVIEW_EVIDENCE_ONLY` under ZPE-BUILD-081. The consumer may not delete, suppress, downgrade, rewrite, or globally accept them.

ACCEPTANCE_LIMIT:
Authority-boundary warnings or blockers, route/preflight/stale-route/vocabulary findings, mutation or non-warning blockers, changed statuses, new surfaces, hidden blocking surfaces, another PR, future B078 amendments, or another branch/head never qualify.

---

SECTION_ID: B081_FUTURE_TOOLING_CONSUMPTION_BOUNDARY
SECTION_TYPE: AUTHORIZATION
SECTION_SCOPE:
- FUTURE_B004_B005_TOOLING_CONSUMPTION_HANDOFF
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

FUTURE_HANDOFF:
Only after human review and merge of B081 may a separately invoked, human-reviewed B004/B005 consumer implement this exact predicate. This source PR contains no tooling or workflow changes.

FUTURE_CONSUMER_REQUIREMENTS:
- Identify PR #249 from a GitHub pull-request event (`PR_EVENT`) or verified `PR_AUTO` run context. Free-form summary, change-type, or target arguments alone are insufficient.
- Verify exact PR identity, commit set, triple-dot six-file set, two-merge main advancement, historical evidence, fresh base/candidate equivalence, warning tuple, zero blockers, route/preflight state, and validations.
- Preserve `--fail-on-warning` globally and fail closed for every nonmatching case.
- Keep all four warnings visible as `REVIEW_EVIDENCE_ONLY`; report B081 case ID, historical provenance, live main/head/candidate/merge-base SHAs, and normalized comparison.
- Provide positive fixtures for post-B081 and post-consumer states in both `PR_EVENT` and verified `PR_AUTO` context; provide negative fixtures for the B081 stop conditions.
- Do not alter PR #249, approve/merge a PR, or mutate cloud state.

---

SECTION_ID: B081_NON_ACCEPTANCE_AND_STOP_CONDITIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FAIL_CLOSED_WARNING_ACCEPTANCE
- PR_249_B078_SOURCE_AMENDMENT_WARNING_GATED_REVIEW_EVIDENCE

STOP_ON:
- Any PR other than #249, or wrong repository, title, branch, base, head SHA, commit count, commit SHA, open/draft/mergeable/merge state, or auto-merge state.
- PR #249 head movement, rebase, extra commit, changed-file expansion, source-scope expansion, or changed B078 authority.
- Any prohibited application, tooling, workflow, generated, package, lockfile, environment, credential, Firebase, Firestore, deployment, or cloud-resource file in PR #249.
- Missing, unreviewed, unrelated, reordered, file-expanded, or third main advancement; merge-base drift without separately reviewed safe source.
- Warning tuple/status drift, additional warning surface, non-warning or hidden blocker, mutation blocker, route other than `VERIFIED`/`0`, preflight other than `READY`/`0`, stale-route finding, or actionable vocabulary finding.
- Base/candidate governance regression attributable to PR #249, changed history or options, missing workflow/PR/ancestry evidence, failed or missing repository/application/source validation, or an independent source blocker.
- Missing human review, a new cloud/deployment claim, or treating warning acceptance as PR, merge, implementation, or deployment approval.

STOP_RESULT:
Do not consume B081 for the attempted run. Preserve normal `--fail-on-warning` behavior, disclose the mismatch, route any proposed change through owning source and human review, and do not silently broaden this exact exception.

---

SECTION_ID: B081_REPORTING_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HUMAN_REVIEW_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

REPORTING_RULE:
Report all four raw warning statuses and their exact `REVIEW_EVIDENCE_ONLY` effect separately from aggregate status, non-warning blockers, mutation blockers, routing, preflight, equivalence, and validation. Workflow success is evidence only, never source or merge approval.

HUMAN_REVIEW_RULE:
The B081 source PR requires human review and merge. The later B004/B005 consumer requires separate human review and merge. PR #249 then requires a fresh governance rerun and human review; neither B081 nor the consumer approves PR #249, B078 implementation, IAM, buckets, builds, triggers, cloud mutation, deployment, or Phase B continuation.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- B078_BUILD_IDENTITY_SOURCE_AMENDMENT_WARNING_ACCEPTANCE_ROUTING
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- Exact PR #249 identity, one commit, six source files, and run #429/job provenance are recorded without changing PR #249.
- Historical absolute counts remain provenance; live current-main and candidate comparison remains mandatory.
- Only the two human-reviewed main advancement merges may precede activation; effective files and Git ancestry must be verified.
- Four exact warnings may be visible review evidence only, with all non-warning and mutation blockers still blocking.
- Future B004/B005 consumption remains a separate PR and globally preserves `--fail-on-warning`.
- B081 does not approve PR #249, merge, implementation, cloud activity, or deployment.

VALIDATION_STATEMENT:
B081 is ready for human source review when its metadata, rule IDs, source routing, exact file containment, historical evidence, live predicate, and non-authorization boundaries validate. It becomes usable as an automated route only after both reviewed merges and a fresh passing case match.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- EXACT_PR_249_ACCEPTED_WARNING_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B081_WARNING_ACCEPTANCE_IS_EXACT_PR_249_REVIEW_EVIDENCE_ONLY
APPLIES_TO:
- PR_249_REVIEW
- FUTURE_B004_B005_TOOLING_CONSUMER
STATEMENT: B081 permits only exact PR #249 source-amendment warning-evidence acceptance after its source merge, one separate B004/B005 consumer merge, and fresh fail-closed live verification; all four warnings remain visible review evidence and no approval or implementation authority follows.
RATIONALE: Exact source routing can adjudicate inherited warnings without weakening global governance or human control.
ENFORCEMENT: Reject every unmatched, unverified, regressed, or broadened case and preserve normal blocking behavior.
