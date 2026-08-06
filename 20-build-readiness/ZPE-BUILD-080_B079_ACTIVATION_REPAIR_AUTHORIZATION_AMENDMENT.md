DOC_ID: ZPE-BUILD-080
DOC_TITLE: B079 Activation Repair Authorization Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-08-06
LAST_UPDATED: 2026-08-06
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- B079_ACTIVATION_REPAIR_AUTHORIZATION
- PR_244_RUN_423_FAILURE_RECORD
- EXACT_CURRENT_MAIN_REPAIR_PROGRESSION
- B004_B005_ACTIVATION_REPAIR_HANDOFF
- FINAL_REPAIR_ATTESTATION
- ORDERED_POST_REPAIR_VALIDATION_GATE

OWNS:
- B080_SOURCE_ONLY_PURPOSE
- B080_SCOPED_AMENDMENT_CONTROL
- B080_RUN_423_FAILURE_RECORD
- B080_AUTHORIZED_CURRENT_MAIN_PROGRESSION
- B080_EXACT_ACTIVATION_REPAIR_HANDOFF
- B080_FINAL_ATTESTATION_AND_VALIDATION_GATE
- B080_EXPIRATION_AND_STOP_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- B079_IMMUTABLE_HISTORICAL_EVIDENCE
- B079_EXACT_CASE_PREDICATE
- GENERAL_WARNING_ACCEPTANCE
- GENERAL_GOVERNANCE_PIPELINE_BEHAVIOR
- GENERAL_PR_AUTO_BEHAVIOR
- GOVERNANCE_THRESHOLD_POLICY
- SOURCE_COMPLEXITY_ALLOWLISTING
- SOURCE_COMPLEXITY_TOOLING
- GOVERNANCE_TOOLING_IMPLEMENTATION
- PR_244_MODIFICATION
- PR_244_STATE_CHANGE
- APPLICATION_RUNTIME_BEHAVIOR
- PACKAGE_OR_LOCKFILE_CHANGE
- FIREBASE_OR_CLOUD_RUN_IMPLEMENTATION
- SCHEMA_OR_SECURITY_RULE_CHANGE
- GENERATED_ARTIFACT_CHANGE
- CLOUD_RESOURCE_MUTATION
- DEPLOYMENT_EXECUTION
- B078_PHASE_B
- SOURCE_PROMOTION_APPROVAL
- PR_APPROVAL
- PR_READINESS_APPROVAL
- MERGE_APPROVAL
- DEPLOYMENT_APPROVAL
- AUTO_APPROVAL
- AUTO_MERGE

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-006
- ZPE-GIT-001
- ZPE-BUILD-004
- ZPE-BUILD-005
- ZPE-BUILD-078
- ZPE-BUILD-079

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-006_GOVERNANCE_ADJUDICATION_POLICY_DOCTRINE.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-006_PR_AUTO_COMMENT_COMMAND_OPERATOR_GUIDE.md
- 20-build-readiness/ZPE-BUILD-078_CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-079_B078_CLOUD_RUN_PHASE_A_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- B079
- B078
- PR_244
- ACTIVATION_REPAIR
- SOURCE_ONLY
- REVIEW_EVIDENCE
- FAIL_CLOSED
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

---

SECTION_ID: B080_SOURCE_ONLY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- B079_ACTIVATION_REPAIR_AUTHORIZATION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-080 is the narrow source-only amendment for one activation repair after the post-PR-246 validation of the exact ZPE-BUILD-079 PR #244 case failed before producing valid live governance evidence.

CASE_REFERENCE:
- CASE_ID: B078_PR_244_CLOUD_RUN_PHASE_A_WARNING_GATED_REVIEW_EVIDENCE
- UNDERLYING_CASE_SOURCE: ZPE-BUILD-079_VERSION_0.2
- CONTROLLING_IMPLEMENTATION_AUTHORITY: ZPE-BUILD-078
- TARGET: CURRENT_MAIN_CLOUD_RUN_CONTINUOUS_HOSTING
- REPAIR_TARGET_ID: B079_ACTIVATION_REPAIR
- PHASE: B078_CLOUD_RUN_PHASE_A_ONLY
- B079 retains the complete immutable run #416 evidence, repository, PR number, title, head, three-commit set, merge base, exact 13-file set, warning-acceptance predicate, authority checks, blockers, reporting duties, and fail-closed conditions.
- B080 incorporates that exact case by reference and changes none of those facts or predicates.

CORE_DECISION:
The failed activation may advance only through one human-reviewed B080 source merge followed by one later, separately invoked, human-reviewed B004/B005 activation-repair consumer merge. This source does not implement the repair and does not authorize any other main advancement.

SKELETON_CHECKPOINT:
This source uses DOC_ID ZPE-BUILD-080, path `20-build-readiness/ZPE-BUILD-080_B079_ACTIVATION_REPAIR_AUTHORIZATION_AMENDMENT.md`, source family `20-build-readiness`, type CHANGE, status ACTIVE, and routing updates limited to ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.

ROUTING_DECISION:
ZPE-REGISTRY-2, ZPE-REGISTRY-3, and ZPE-REGISTRY-4 do not change because B080 creates no general work type, behavior topic, or authority-lane meaning. The existing SCOPED_CHANGE_DOCUMENT route remains sufficient; exact repair discovery belongs in B002 and exact dependency/read-order discovery belongs in GRAPH-002.

SOURCE_PR_CONTAINMENT:
The B080 source PR contains only this new CHANGE document and those four source routing surfaces. It does not modify B079, PR #244, `tools/**`, `.github/**`, `app/**`, package files, lockfiles, generated inventory, Firebase, Cloud Run, schema, security rules, deployment artifacts, or cloud resources.

---

SECTION_ID: B080_SCOPED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- AMENDMENT_CONTROL
- B079_AUTHORIZED_CURRENT_MAIN_ADVANCEMENT_BOUNDARY
- B079_FUTURE_TOOLING_CONSUMPTION_BOUNDARY

AMENDS:
- ZPE-BUILD-079.B079_BASE_VERSUS_HEAD_EVIDENCE_EQUIVALENCE.AUTHORIZED_CURRENT_MAIN_ADVANCEMENT
- ZPE-BUILD-079.B079_FUTURE_TOOLING_CONSUMPTION_BOUNDARY
- ZPE-BUILD-079.B079_NON_ACCEPTANCE_AND_STOP_CONDITIONS.AUTHORIZED_CURRENT_MAIN_ADVANCEMENT_LIMITS
- ZPE-BUILD-079.B079_REPORTING_AND_HUMAN_REVIEW_BOUNDARY
- ZPE-BUILD-079.FINAL_RULE.AUTHORIZED_CURRENT_MAIN_ADVANCEMENT

SUPERSEDES:
- NONE; ZPE-BUILD-079 version 0.2 remains ACTIVE and controlling outside this exact temporary amendment

CONFLICTS_WITH:
- ZPE-BUILD-079 two-step current-main advancement ceiling for the exact case after the original consumer merge; this conflict is resolved only by the exact temporary progression declared in B080

OVERRIDE_TYPE:
- TEMPORARY

MIGRATION_REQUIRED:
- NO

VALIDATION_REQUIRED:
- YES

INTEGRATION_TARGET:
- ZPE-BUILD-079 exact pinned PR #244 activation path
- one later ZPE-BUILD-004 and ZPE-BUILD-005 activation-repair consumer
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-REGISTRY-1
- ZPE-GRAPH-002

EXPIRATION_CONDITION:
- PR #244 head or changed-file set changes
- PR #244 is merged or permanently closed
- ZPE-BUILD-078 or ZPE-BUILD-079 is superseded or no longer controlling
- any unrelated commit enters the authorized current-main progression
- the exact repair merge and both required validation modes complete with accepted evidence
- the activation repair is abandoned or replaced by a separately human-approved route

ACCEPTANCE_CRITERIA:
- B080 remains a bounded CHANGE document rather than a direct B079 rewrite.
- B079 remains unchanged and retains the complete underlying case contract.
- B080 records only the run #423 failure facts necessary to authorize repair.
- B080 declares only the exact current-main progression and one later repair consumer.
- B080 preserves all B079 warning, blocker, authority, cloud, deployment, and Phase B boundaries.
- B080 is routed through B000, B002, REGISTRY-1, and GRAPH-002.
- The B080 source PR remains exactly five source files.

AMENDMENT_RULE:
Within the exact activation-repair scope and only while this authorization is available, B080 controls the current-main progression, final attestation timing, and ordered validation requirements. B079 remains controlling for every other case fact, predicate, warning, blocker, authority, reporting, and stop condition.

---

SECTION_ID: B080_RUN_423_FAILURE_RECORD
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- PR_244_RUN_423_FAILURE_RECORD
- ACTIVATION_REPAIR_JUSTIFICATION

FAILURE_RECORD:
- PR #246 merged at `b47c6c9e518cbb01d71e2116edea3a64cab9e8ef`.
- PR #244 remained unchanged at head `1be32c6924d93df4ca59eba477052507acd3b8c7`, three commits, and exactly 13 changed files.
- As failure evidence only, normal PR #244 governance run #423, workflow run ID `31016392744`, job ID `92341440725`, was invoked after the PR #246 merge; invocation did not authorize any later action.
- Verified-context collection failed with GitHub HTTP 403 `Resource not accessible by integration` while retrieving GitHub Actions run evidence.
- The Governance Pipeline step did not run.
- The generated governance summary therefore contained UNKNOWN or incomplete live evidence.
- That result is neither a passing governance result nor evidence of a Cloud Run implementation defect.
- The marked owner attestation available during run #423 omitted `consumer_merge_sha` and is not valid activation evidence.
- A new activation attempt is required after the exact repair authorized by B080.

EVIDENCE_BOUNDARY:
Run #423 is failure provenance only. It does not replace immutable run #416 evidence, create warning acceptance, approve PR #244, prove an implementation blocker, or authorize a repair beyond the exact B080 handoff.

---

SECTION_ID: B080_AUTHORIZED_CURRENT_MAIN_PROGRESSION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_CURRENT_MAIN_REPAIR_PROGRESSION
- GIT_HISTORY_PROVENANCE
- FAIL_CLOSED_ADVANCEMENT_BOUNDARY

AUTHORIZED_PROGRESSION:
1. Historical B079 evidence base `552be9b6231b0cdd52a25cfcd51b83c60ed703a1`.
2. Human-reviewed B079 source merge / PR #245 merge `2c8fa3d59ef88b5f6c8dc43074053b96862431d5`.
3. Original human-reviewed B079 consumer / PR #246 merge `b47c6c9e518cbb01d71e2116edea3a64cab9e8ef`.
4. One human-reviewed B080 source-amendment merge, unknown until the B080 draft source PR is separately approved and merged by a human.
5. One later, separately invoked, human-reviewed activation-repair consumer merge, unknown until that exact repair PR is separately approved and merged by a human.

PROGRESSION_RULE:
- No other current-main commit or effective change is authorized between steps 1 through 5.
- Step 4 must contain only the exact five-file B080 source and routing diff.
- Step 5 must remain within the exact B080 repair file and behavior ceiling.
- The repair consumer must verify commit ancestry, merge parents, effective changed files, and GitHub PR metadata for steps 2 through 5.
- Commit-message text alone is insufficient provenance.
- The merge base of current main and exact PR #244 head remains `552be9b6231b0cdd52a25cfcd51b83c60ed703a1`.
- Any absent step, reordered step, extra main advancement, unexpected parentage, unexpected file, or unknown provenance fails closed.

RULE_TYPE: INVARIANT
RULE_ID: B080_AUTHORIZES_ONLY_EXACT_FIVE_STEP_LINEAGE
APPLIES_TO:
- ZPE-BUILD-079
- PR_244
- B078_PR_244_CLOUD_RUN_PHASE_A_WARNING_GATED_REVIEW_EVIDENCE
STATEMENT: B080 authorizes only the declared evidence-base, B079-source, original-consumer, B080-source, and final-repair progression for the exact unchanged case.
RATIONALE: Repair must not convert a narrow failed activation into open-ended main advancement.
ENFORCEMENT: Verify history and GitHub metadata and stop on every additional, missing, reordered, mismatched, or unknown advancement fact.

---

SECTION_ID: B080_EXACT_ACTIVATION_REPAIR_HANDOFF
SECTION_TYPE: AUTHORIZATION
SECTION_SCOPE:
- B004_B005_ACTIVATION_REPAIR_HANDOFF
- LEAST_PRIVILEGE_WORKFLOW_REPAIR
- EXACT_CONSUMER_PROVENANCE_REPAIR

HANDOFF_PRECONDITION:
B080 must first be human-reviewed and merged through step 4 of the authorized progression. Only a later, separately invoked task may create the exact repair under directly owning ZPE-BUILD-004 and ZPE-BUILD-005 authority.

AUTHORIZED_REPAIR:
- Add only `actions: read` as the minimum GitHub Actions permission needed to inspect workflow-run and job evidence.
- Preserve `contents: read`.
- Preserve existing `pull-requests: write` and `issues: write` comment/report permissions.
- Add no `contents: write` or other repository-content write permission.
- Extend exact B079 provenance to recognize the original B079 source merge, original PR #246 consumer merge, B080 source-amendment merge, and one final repair merge.
- Require the final owner attestation to identify the final repair merge through `consumer_merge_sha`.
- Retain the complete exact B079 repository, PR number, title, head, commit set, merge base, 13-file set, B078 authority, target, and Phase A conditions by reference.
- Preserve all four B079-accepted warnings as visible `REVIEW_EVIDENCE_ONLY`.
- Preserve every non-warning blocker and pipeline-stage failure as blocking.
- Add focused positive fixtures for exact lineage, correct post-repair attestation, PR_AUTO evidence, and later normal-workflow evidence.
- Add focused negative fixtures for wrong or missing repair SHA, wrong attestation timing, unrelated main advancement, wrong head or files, warning drift, non-warning blocker, mutation blocker, permission expansion, and missing evidence.
- Produce real GitHub-hosted integration evidence after the repair merge.

REPAIR_FILE_CEILING:
- `.github/workflows/governance-pipeline.yml`
- `.github/workflows/zpe-command-runner.yml`
- `tools/zpe_b079_warning_acceptance.py`
- `tools/zpe_governance_pipeline.py`
- `tools/zpe_pr_governance_summary.py`
- `tools/zpe_pr_run_context.py`
- `tools/zpe_reporting_fixture_check.py`
- The repair may modify only the minimum necessary subset of these existing files and may add no file.

REPAIR_EXCLUSIONS:
- No application, package, lockfile, Firebase, Cloud Run, schema, security-rule, deployment, generated-inventory, cloud-resource, or PR #244 change.
- The repair does not authorize general warning acceptance, global warning suppression, threshold weakening, source-complexity scanner change, B079 expected-breadth or central-hub allowlisting, auto-approval, or auto-merge.
- No repository content mutation by the validation workflows.
- No repair implementation in the B080 source PR.

---

SECTION_ID: B080_FINAL_ATTESTATION_AND_VALIDATION_GATE
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- FINAL_REPAIR_ATTESTATION
- ORDERED_POST_REPAIR_VALIDATION_GATE
- PR_244_DRAFT_ACTIVATION

FINAL_ATTESTATION_REQUIREMENTS:
- A repository-owner attestation is posted on PR #244 only after the exact repair consumer merge.
- The attestation author is `jessevrable`.
- Current main equals the exact final repair merge SHA when the attestation is posted and consumed.
- The newest top-level comment containing the exact marker controls; an older marked comment cannot satisfy the gate.
- The exact PR #244 head remains `1be32c6924d93df4ca59eba477052507acd3b8c7`.
- `consumer_merge_sha` equals the exact final activation-repair merge SHA, not the original PR #246 merge or the B080 source merge.

FINAL_ATTESTATION_FORMAT:
`<!-- ZPE_B079_OWNER_ATTESTATION -->`
`case_id=B078_PR_244_CLOUD_RUN_PHASE_A_WARNING_GATED_REVIEW_EVIDENCE`
`repository=jessevrable/zpe-system`
`pr_number=244`
`pr_head_sha=1be32c6924d93df4ca59eba477052507acd3b8c7`
`consumer_merge_sha=<EXACT_FINAL_ACTIVATION_REPAIR_MERGE_SHA>`
`no_cloud_resource_mutation=true`
`no_deployment=true`
`no_phase_b=true`
`no_new_independent_b078_blocker=true`

ORDERED_VALIDATION_GATE:
1. PR #244 remains draft throughout activation.
2. Fresh PR_AUTO validation runs first against the exact head and exact repaired current main.
3. PR_AUTO returns `SAFE`, names ZPE-BUILD-079, names case `B078_PR_244_CLOUD_RUN_PHASE_A_WARNING_GATED_REVIEW_EVIDENCE`, preserves all four accepted warning surfaces visibly as `REVIEW_EVIDENCE_ONLY`, reports zero remaining warning-gated surfaces, zero non-warning blockers, and zero mutation blockers.
4. Only after PR_AUTO succeeds may fresh normal pull-request workflow validation run.
5. As review evidence only, the normal workflow returns equivalent valid evidence for the same current main, merge base, PR identity, exact head, files, authority, accepted warnings, and zero blocker counts.
6. Only after both modes satisfy the gate may a human mark PR #244 ready for human merge review.

VALIDATION_BOUNDARY:
Both validation modes are review evidence only. Neither validation mode, the owner attestation, B079 acceptance, SAFE status, mergeability, nor readiness eligibility approves PR #244 or authorizes merge, deployment, cloud mutation, or Phase B. No workflow may mark ready, approve, merge, deploy, or start Phase B.

---

SECTION_ID: B080_EXPIRATION_AND_STOP_BOUNDARY
SECTION_TYPE: CONSTRAINT
SECTION_SCOPE:
- AUTHORIZATION_EXPIRATION
- FAIL_CLOSED_BOUNDARY
- HUMAN_REVIEW_BOUNDARY

AUTHORIZATION_BECOMES_UNAVAILABLE_WHEN:
- PR #244 head changes.
- PR #244 merge-base-aware changed-file set changes.
- PR #244 is merged or permanently closed.
- ZPE-BUILD-078 or ZPE-BUILD-079 is superseded or no longer controls the exact case.
- Any unrelated main commit occurs within the authorized progression.
- The exact repair merge completes and both validation modes produce accepted evidence; the one-use repair authorization is then exhausted.
- The activation repair is abandoned or replaced by a separately human-approved route.

FAIL_CLOSED_STOPS:
- Any additional, missing, reordered, mismatched, or unknown main advancement.
- Any application, package, lockfile, Firebase, Cloud Run, schema, security-rule, deployment, generated, or cloud artifact.
- Any PR #244 repository, number, title, state, head, commit-set, merge-base, file-set, B078 authority, target, or Phase A drift.
- Any warning-tuple drift, hidden accepted warning, non-warning blocker, mutation blocker, pipeline failure, validation mismatch, or unknown evidence.
- B080 does not authorize global warning acceptance, threshold weakening, source-complexity allowlisting, source-complexity scanner change, warning suppression, fabricated success, auto-approval, or auto-merge.
- Approval, ready-for-review mutation before both validations, merge, deployment, cloud mutation, or Phase B action.

FAIL_CLOSED_RULE:
If the authorization is unavailable, a stop is present, or a required fact is unknown, do not apply B079 acceptance and do not continue activation. Report the exact condition and require fresh owning-source alignment and human review.

HUMAN_REVIEW_RULE:
Human review remains required for B080 approval and merge, the later repair PR approval and merge, the final attestation, PR #244 readiness, PR #244 approval and merge, deployment, cloud mutation, and B078 Phase B.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- B079_ACTIVATION_REPAIR_AUTHORIZATION
- SOURCE_ACCEPTANCE
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- ZPE-BUILD-080 is the next available build-readiness DOC_ID and is a narrow CHANGE document.
- B080 references rather than repeats B079's complete immutable run #416 evidence and full warning-acceptance predicate.
- B080 preserves the exact B079 case, PR #244 head, commit set, merge base, 13-file set, B078 authority, target, and Phase A scope.
- B080 records run #423 as a pre-pipeline HTTP 403 context-collection failure with UNKNOWN or incomplete evidence.
- B080 records the existing attestation as invalid because it omitted `consumer_merge_sha`.
- B080 authorizes only the exact five-step current-main progression and requires Git-history plus GitHub-metadata provenance.
- B080 authorizes only one later least-privilege B004/B005 repair within the declared seven-file ceiling.
- B080 preserves four visible accepted B079 warnings and every non-warning blocker.
- B080 requires the newest correctly marked post-repair owner attestation to reference the exact repair merge SHA and exact PR #244 head.
- B080 requires PR_AUTO SAFE evidence before equivalent normal-workflow evidence while PR #244 remains draft.
- B080 permits only a later human decision to mark PR #244 ready after both validation modes pass.
- B080 defines one-use expiration and fail-closed stops for identity, file, authority, progression, warning, blocker, validation, cloud, deployment, and approval drift.
- B080 does not authorize and explicitly prohibits global warning acceptance, threshold weakening, source-complexity allowlisting, scanner changes, warning suppression, auto-approval, and auto-merge.
- B080 changes no tooling, workflow, application, package, lockfile, Firebase, Cloud Run, schema, security-rule, generated inventory, deployment, cloud resource, or PR #244 artifact.
- B080 is routed through B000, B002, REGISTRY-1, and GRAPH-002.
- B080 itself is not an actionable source-complexity surface.
- The B080 source PR changes exactly five source files.

VALIDATION_STATEMENT:
B080 is valid when a future reviewer can distinguish the failed run #423 activation from B079's immutable case evidence, verify the only permitted current-main lineage, execute one separately reviewed least-privilege repair, and evaluate ordered PR_AUTO then normal-workflow evidence without inferring approval or weakening any B079 boundary.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B079_ACTIVATION_REPAIR_AUTHORIZATION
- EXACT_CURRENT_MAIN_REPAIR_PROGRESSION
- HUMAN_REVIEW_BOUNDARY
- FAIL_CLOSED_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B080_ACTIVATION_REPAIR_IS_ONE_USE_EXACT_AND_SOURCE_ONLY
APPLIES_TO:
- ZPE-BUILD-079
- ZPE-BUILD-078
- PR_244
- B078_PR_244_CLOUD_RUN_PHASE_A_WARNING_GATED_REVIEW_EVIDENCE
STATEMENT: ZPE-BUILD-080 temporarily supplements only the exact B079 PR #244 case by permitting the verified B079 source merge, original PR #246 consumer merge, one human-reviewed B080 source merge, and one later human-reviewed activation-repair merge, followed by a post-repair owner attestation and ordered PR_AUTO then normal validation while every B079 warning, blocker, authority, non-mutation, cloud, deployment, Phase B, and human-review boundary remains controlling.
RATIONALE: Run #423 failed because required GitHub Actions context was unavailable before the Governance Pipeline ran, so a bounded repair is necessary without turning the failure into implementation evidence, global warning acceptance, open-ended main advancement, or automated approval.
ENFORCEMENT: Require the exact progression, least-privilege repair, exact post-repair attestation SHA, exact unchanged PR #244 case, four visible accepted warnings, zero warning-gated/non-warning/mutation blockers, PR_AUTO-first validation, equivalent later normal validation, and human review. Stop on every mismatch, unknown, extra advancement, scope expansion, approval inference, deployment, cloud action, or Phase B action.
