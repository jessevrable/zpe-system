DOC_ID: ZPE-BUILD-039
DOC_TITLE: Build Mode Cadence and Doctrine Budget Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-17
LAST_UPDATED: 2026-06-17
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- BUILD_MODE_CADENCE
- DOCTRINE_BUDGET
- POST_B041_DEFAULT_NEXT_ACTION
- SOURCE_ONLY_BUILD_TRANSITION_CONTAINMENT

OWNS:
- B039_PURPOSE
- BUILD_MODE_TRANSITION_DOCTRINE_BUDGET
- DEFAULT_NEXT_ACTION_AND_DOCTRINE_EXCEPTION_RULES
- SOURCE_BLOCKER_AND_TIMELINE_VIOLATION_RULES
- BUILD_REVIEW_ADJUST_AND_PRODUCT_REALITY_RULES
- PROTECTED_BOUNDARY_AND_LOCAL_PROTOTYPE_ALLOWANCE
- B039_NON_AUTHORIZATION_CONTAINMENT_ACCEPTANCE_AND_FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_OR_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- REGISTRY_BEHAVIOR
- BUILD_TARGET_STATE_DEFINITIONS
- B040_OR_B041_SOURCE_CREATION
- FIRST_BUILD_TRANCHE_DETAILS
- APPLICATION_RUNTIME_OR_IMPLEMENTATION_ARTIFACTS
- PRODUCTION_PERSISTENCE_PROVIDER_SCHEMA_API_BACKEND_OR_FIRESTORE_IMPLEMENTATION
- AUTH_SECURITY_WRITE_AUTHORITY_OR_OFFICIAL_MUTATION_WORKFLOW_DETAILS
- PRIVATE_PLANNING_VISIBILITY_OR_DOWNSTREAM_OUTPUT_BEHAVIOR
- ACTIVITY_DASHBOARD_FORMULA_SCORING_COMPENSATION_INTEGRATION_OR_PRODUCTION_DATA_SCOPE
- PACKAGE_CONFIG_DEPENDENCY_GENERATED_TEST_OR_PROMPT_ARTIFACTS
- APPROVAL_AUTO_APPROVAL_MERGE_OR_AUTO_MERGE

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-BUILD-034
- ZPE-BUILD-038

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_MODE_CADENCE
- DOCTRINE_BUDGET
- FINAL_PRE_BUILD_MODE_SOURCE_PRS
- DEFAULT_NEXT_ACTION_FLIP
- SOURCE_BLOCKER_BURDEN
- TIMELINE_VIOLATION
- SOURCE_ONLY
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

---

SECTION_ID: B039_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- BUILD_MODE_CADENCE
- DOCTRINE_BUDGET
- FINAL_PRE_BUILD_MODE_SOURCE_PR_SEQUENCE

STATEMENT:
ZPE-BUILD-039 defines the source-only build-mode cadence and doctrine budget that prevents ZPE from continuing indefinitely in doctrine-only expansion before meaningful MVP product build work resumes.

GOALS:
- Make the remaining pre-build-mode source timeline source-controlled.
- Establish B039 as source PR 1 of the final 3 pre-build-mode source PRs.
- Identify B040 and B041 as the remaining planned source-budget slots without creating them.
- Require implementation/build work after B041 unless a specific source blocker is proven.
- Flip default next action after B041 from doctrine creation to implementation/build work when the requested work stays inside the approved build tranche.
- Preserve B034 Architecture -> Build -> Learn -> Architecture discipline.
- Preserve B038 and adjacent protected production, authority, schema, visibility, and downstream boundaries.

NON_GOALS:
- Create B040.
- Create B041.
- Define the B041 first build tranche details.
- Authorize immediate implementation planning or implementation execution.
- Create an implementation prompt.
- Implement app/runtime code.
- Define schema, API, backend, auth, security, deployment, Firestore/provider selection, write authority, official goal mutation workflow, private planning visibility behavior, or package/config/dependency behavior.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_039_IS_SOURCE_ONLY_CADENCE_CONTRACT
APPLIES_TO:
- ZPE-BUILD-039
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B039 defines build-mode cadence and doctrine-budget rules only and does not authorize immediate implementation planning or implementation execution.
RATIONALE: The repository needs a source-controlled transition away from indefinite doctrine expansion without collapsing source governance into unsourced build execution.
ENFORCEMENT: Treat app/runtime/schema/API/auth/security/deployment/package/config/generated/test or implementation-prompt work as not authorized by B039 unless later owning source and exact human approval authorize that separate scope.

---

SECTION_ID: BUILD_MODE_TRANSITION_DOCTRINE_BUDGET
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOCTRINE_BUDGET
- FINAL_PRE_BUILD_MODE_SOURCE_PR_SEQUENCE

DOCTRINE_BUDGET_RULE:
Starting with B039, the repository has a maximum of three remaining planned pre-build-mode source PRs.

DOCTRINE_BUDGET_SLOT:
SLOT_NUMBER: 1
SLOT_DOC_ID: ZPE-BUILD-039
SLOT_PURPOSE: Build-mode cadence and doctrine budget.
SLOT_STATE: CONSUMED_BY_THIS_SOURCE

DOCTRINE_BUDGET_SLOT:
SLOT_NUMBER: 2
EXPECTED_DOC_ID: ZPE-BUILD-040
EXPECTED_PURPOSE: Minimal MVP authority compression boundary.
SLOT_STATE: PLANNED_NOT_CREATED_BY_B039

DOCTRINE_BUDGET_SLOT:
SLOT_NUMBER: 3
EXPECTED_DOC_ID: ZPE-BUILD-041
EXPECTED_PURPOSE: First build tranche authorization.
SLOT_STATE: PLANNED_NOT_CREATED_BY_B039

CADENCE_RULE:
B042, or the next PR after B041, must be an implementation/build PR unless a specific source blocker is proven under `SOURCE_BLOCKER_CLAIM`.

CADENCE_RULE:
After B041, doctrine is exception-only, not the default next action.

CADENCE_RULE:
After B041, implementation/build work becomes the default next action when the requested work stays inside the approved build tranche.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_MODE_SOURCE_BUDGET_LIMITS_PRE_BUILD_DOCTRINE
APPLIES_TO:
- FUTURE_SOURCE_SELECTION
- BUILD_MODE_TRANSITION
- POST_B041_NEXT_ACTION
STATEMENT: The planned pre-build-mode source budget is limited to B039, B040, and B041; after B041, the next PR must be implementation/build unless a valid source blocker claim proves otherwise.
RATIONALE: Source governance must protect the build, not postpone MVP product reality through indefinite doctrine expansion.
ENFORCEMENT: Treat proposed post-B041 doctrine PRs without a valid source blocker claim as `TIMELINE_VIOLATION: BUILD_MODE_REQUIRES_IMPLEMENTATION_NEXT`.

---

SECTION_ID: DEFAULT_NEXT_ACTION_FLIP_AFTER_B041
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEFAULT_NEXT_ACTION_FLIP
- POST_B041_NEXT_ACTION

BEFORE_B041_RULE:
Before B039, B040, and B041 are complete, source work may finish the build-mode unlock sequence.

AFTER_B041_RULE:
After B041 is merged, the default next action must be implementation/build work, not new source creation, when the requested build stays inside the approved tranche.

AFTER_B041_RULE:
After B041 is merged, a request inside the approved build tranche must not be rerouted to new doctrine merely because adjacent future concerns exist.

AFTER_B041_RULE:
After B041 is merged, local/prototype/non-production implementation within the approved tranche may proceed when it preserves protected boundaries and does not imply production authority.

RULE_TYPE: DEFAULT
RULE_ID: POST_B041_DEFAULT_NEXT_ACTION_IS_BUILD
APPLIES_TO:
- POST_B041_WORK_SELECTION
- BUILD_PLANNING
- IMPLEMENTATION_CONTROL
STATEMENT: After B041, build work inside the approved tranche is the default next action.
RATIONALE: B039-B041 are the final planned source unlock before build-mode work resumes.
ENFORCEMENT: Future operators must choose implementation/build over new doctrine unless they can complete a valid `SOURCE_BLOCKER_CLAIM`.

---

SECTION_ID: DOCTRINE_EXCEPTION_RULE_AFTER_B041
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_BLOCKER_BURDEN
- POST_B041_DOCTRINE_EXCEPTION

EXCEPTION_RULE:
After B041, new doctrine may be created only when a specific build blocker is identified and cannot be resolved inside the current approved build tranche.

EXCEPTION_RULE:
After B041, a missing ideal future doctrine surface is not enough to justify new source if the requested build can proceed with local, prototype, read-only, synthetic, non-production, or otherwise contained implementation boundaries.

EXCEPTION_RULE:
After B041, source exception work must be the smallest possible source change that unblocks the approved build tranche.

EXCEPTION_RULE:
After B041, source exception work must not expand into unrelated product, production, schema, authority, or governance modeling.

RULE_TYPE: REQUIREMENT
RULE_ID: POST_B041_DOCTRINE_REQUIRES_SPECIFIC_BUILD_BLOCKER
APPLIES_TO:
- POST_B041_SOURCE_WORK
- BUILD_MODE_TRANSITION
STATEMENT: Post-B041 doctrine requires a specific blocker to the approved build tranche and must be limited to the smallest source change needed to unblock building.
RATIONALE: Exception-only doctrine preserves source safety while preventing doctrine from becoming the default substitute for product implementation.
ENFORCEMENT: Reject or stop post-B041 doctrine proposals that cannot complete the required source blocker claim.

---

SECTION_ID: SOURCE_BLOCKER_CLAIM_BURDEN
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- SOURCE_BLOCKER_BURDEN
- POST_B041_DOCTRINE_EXCEPTION

SOURCE_BLOCKER_CLAIM:
- Requested build action:
- Exact source file blocking it:
- Exact unresolved authority gap:
- Why current source does not cover it:
- Why the build cannot proceed with local/prototype/non-production containment:
- Smallest possible source change needed:

BLOCKER_BURDEN_RULE:
If Codex or any future AI/human operator cannot complete every field of `SOURCE_BLOCKER_CLAIM`, it must not recommend new doctrine before a build PR.

BLOCKER_BURDEN_RULE:
A valid source blocker claim must cite current ACTIVE source, not prior chat memory, implementation intuition, candidate backlog language, or generated artifacts.

BLOCKER_BURDEN_RULE:
A valid source blocker claim must distinguish a blocker to the approved build tranche from a future production concern that can remain blocked while local/prototype/non-production building proceeds.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_BLOCKER_CLAIM_REQUIRED_BEFORE_POST_B041_DOCTRINE
APPLIES_TO:
- POST_B041_SOURCE_WORK
- AI_RESPONSES
- BUILD_PLANNING
STATEMENT: Post-B041 doctrine recommendations require a complete source blocker claim.
RATIONALE: The blocker burden prevents vague unease or speculative future needs from consuming the build-mode source budget.
ENFORCEMENT: If the claim cannot be completed, recommend an implementation/build PR within the approved tranche instead of new doctrine.

---

SECTION_ID: TIMELINE_VIOLATION_STOP_CONDITION
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- TIMELINE_VIOLATION_RULE
- POST_B041_NEXT_ACTION

STOP_CONDITION:
TIMELINE_VIOLATION: BUILD_MODE_REQUIRES_IMPLEMENTATION_NEXT

APPLIES_WHEN:
- B041 has been merged.
- A new doctrine PR is proposed.
- The proposed doctrine PR lacks a valid `SOURCE_BLOCKER_CLAIM`.
- The requested build work stays inside the B041-approved build tranche or can proceed with local/prototype/non-production containment.

STOP_ACTION:
Stop the doctrine proposal and route the next action to implementation/build work inside the approved tranche.

RULE_TYPE: INVARIANT
RULE_ID: TIMELINE_VIOLATION_BLOCKS_UNSUPPORTED_POST_B041_DOCTRINE
APPLIES_TO:
- POST_B041_WORK_SELECTION
- BUILD_MODE_TRANSITION
STATEMENT: After B041, proposing new doctrine without a valid source blocker claim is a timeline violation.
RATIONALE: The repository must not silently continue doctrine-only expansion after the source budget is consumed.
ENFORCEMENT: Name `TIMELINE_VIOLATION: BUILD_MODE_REQUIRES_IMPLEMENTATION_NEXT` and stop before drafting, editing, staging, or PRing the unsupported doctrine.

---

SECTION_ID: NO_SPECULATIVE_DOCTRINE_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NO_SPECULATIVE_DOCTRINE_RULE
- DOCTRINE_BUDGET

NO_SPECULATIVE_DOCTRINE:
Do not create source documents for hypothetical future product concerns unless they block the current approved build tranche.

NO_SPECULATIVE_DOCTRINE:
Future production, integration, dashboard, scoring, compensation, deployment, schema, auth, or data-ingestion concerns may remain protected and blocked while local/prototype/non-production build work proceeds inside the approved tranche.

NO_SPECULATIVE_DOCTRINE:
Potential future usefulness is not a source blocker.

NO_SPECULATIVE_DOCTRINE:
Completeness anxiety is not a source blocker.

RULE_TYPE: INVARIANT
RULE_ID: SPECULATIVE_FUTURE_CONCERNS_DO_NOT_JUSTIFY_SOURCE_EXPANSION
APPLIES_TO:
- FUTURE_SOURCE_SELECTION
- POST_B041_WORK_SELECTION
STATEMENT: New doctrine must not be created for hypothetical future product concerns unless those concerns block the current approved build tranche.
RATIONALE: MVP product progress requires distinguishing current build blockers from future architecture topics.
ENFORCEMENT: Preserve future concerns as blocked scope or learning-report notes unless they satisfy the source blocker burden.

---

SECTION_ID: BUILD_REVIEW_ADJUST_LOOP
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- BUILD_REVIEW_ADJUST_LOOP
- ARCHITECTURE_BUILD_LEARN_ARCHITECTURE_LOOP

LOOP_STEP:
STEP_ID: BUILD
MEANING: Implement only the approved build tranche, with source-owned containment, exact human invocation, and protected boundaries preserved.

LOOP_STEP:
STEP_ID: REVIEW
MEANING: Review the build for source alignment, product usefulness, containment, validation evidence, generated artifact handling, and human review boundary.

LOOP_STEP:
STEP_ID: IMPROVE_BUILD
MEANING: Improve the build inside the approved tranche when the issue can be resolved without new source.

LOOP_STEP:
STEP_ID: EDIT_DOCTRINE_ONLY_IF_BLOCKED
MEANING: Edit or create doctrine only if a specific source blocker or source gap is proven and cannot be resolved inside the approved tranche.

LOOP_STEP:
STEP_ID: CONTINUE_BUILDING
MEANING: Return to implementation/build work after the blocker is resolved or when no blocker exists.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_REVIEW_ADJUST_IS_DEFAULT_POST_B041_LOOP
APPLIES_TO:
- POST_B041_WORK_SELECTION
- FUTURE_IMPLEMENTATION_PRS
STATEMENT: After B041, the intended cycle is build, review, improve build, edit doctrine only for proven blockers, and continue building.
RATIONALE: This preserves B034 learning discipline while preventing doctrine-only drift.
ENFORCEMENT: Future PR planning should route ordinary product-learning issues to build improvement and reserve doctrine edits for complete source blocker claims.

---

SECTION_ID: PRODUCT_REALITY_RULE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- BUILD_MODE_CADENCE
- PRODUCT_REALITY

PRODUCT_REALITY:
ZPE is a solo/small-team MVP product effort, not an enterprise engineering organization.

PRODUCT_REALITY:
Governance must prevent dangerous drift, protect source authority, preserve human review, and keep production boundaries explicit.

PRODUCT_REALITY:
Governance must not require enterprise-scale source modeling before useful MVP product slices can be built.

PRODUCT_REALITY:
Source should be sufficient for the approved tranche, not exhaustive for every future product, production, operational, or integration concern.

RULE_TYPE: REQUIREMENT
RULE_ID: MVP_SOURCE_GOVERNANCE_MUST_ENABLE_PRODUCT_REALITY
APPLIES_TO:
- BUILD_MODE_TRANSITION
- FUTURE_SOURCE_SELECTION
- FUTURE_BUILD_WORK
STATEMENT: ZPE governance must protect source authority while enabling useful MVP product slices once the approved tranche is source-bounded.
RATIONALE: Over-modeling before build mode creates product risk by delaying learning from real product slices.
ENFORCEMENT: Treat enterprise-scale pre-modeling demands as speculative doctrine unless they block the approved build tranche under a valid source blocker claim.

---

SECTION_ID: PROTECTED_BOUNDARY_PRESERVATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROTECTED_BOUNDARY_PRESERVATION
- FUTURE_IMPLEMENTATION_FAIL_CLOSED_ROUTING

PROTECTED_BOUNDARY:
Production persistence remains gated by B038 and future owning source.

PROTECTED_BOUNDARY:
Firestore/provider selection remains gated by owning source.

PROTECTED_BOUNDARY:
Schema, API, backend, DTO, payload, collection, server action, and database field work remain gated by owning source.

PROTECTED_BOUNDARY:
Auth, security, write authority, route guards, role, scope, permission, and security-rule work remain gated by owning authorization and implementation source.

PROTECTED_BOUNDARY:
Official goal mutation workflow remains gated by future owning workflow source.

PROTECTED_BOUNDARY:
Private planning visibility or consumption remains gated by owning source.

PROTECTED_BOUNDARY:
Production data ingestion, real customer data, CRM/Allstate integration, deployment, dashboards, formulas, activity tracking, scoring, ranking, leaderboards, compensation, and shared output implementation remain gated by owning source.

BOUNDARY_RULE:
B039 does not weaken any existing production, authority, schema/API/backend, auth/security, official mutation, private planning, downstream output, integration, deployment, data-ingestion, or real customer data boundary.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_039_DOES_NOT_WEAKEN_PROTECTED_BOUNDARIES
APPLIES_TO:
- ZPE-BUILD-039
- FUTURE_BUILD_WORK
- FUTURE_SOURCE_WORK
STATEMENT: The build-mode cadence and doctrine budget do not weaken protected production, authority, technical, visibility, downstream, integration, deployment, or real-data boundaries.
RATIONALE: Moving toward build mode must not convert blocked production concerns into implicit permission.
ENFORCEMENT: If requested build work touches protected boundaries outside the approved tranche, stop at blocker classification or owning source routing.

---

SECTION_ID: LOCAL_PROTOTYPE_BUILD_ALLOWANCE_AFTER_B041
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- LOCAL_PROTOTYPE_BUILD_ALLOWANCE
- POST_B041_NEXT_ACTION

LOCAL_PROTOTYPE_ALLOWANCE:
After B041, local/prototype/non-production build work may proceed when it stays inside the authorized build tranche and does not imply production authority.

LOCAL_PROTOTYPE_ALLOWANCE:
Local/prototype/non-production build work may use local, synthetic, browser-local, read-only, or other contained representations only when the approved tranche and current ACTIVE source permit the containment.

LOCAL_PROTOTYPE_ALLOWANCE:
Local/prototype/non-production build work must label or preserve its non-production boundary where needed to avoid implying official truth, shared truth, production persistence, backend authority, or implementation authority beyond the tranche.

LOCAL_PROTOTYPE_ALLOWANCE:
Local/prototype/non-production build work must still preserve human review, changed-file containment, validation, and generated artifact handling.

RULE_TYPE: REQUIREMENT
RULE_ID: LOCAL_PROTOTYPE_BUILD_CAN_PROCEED_WITHIN_APPROVED_TRANCHE
APPLIES_TO:
- POST_B041_BUILD_WORK
- LOCAL_PROTOTYPE_IMPLEMENTATION
STATEMENT: Local/prototype/non-production build work may proceed after B041 when it remains inside the approved tranche and preserves non-production containment.
RATIONALE: MVP progress can use contained implementation without prematurely claiming production authority.
ENFORCEMENT: Do not require new doctrine for contained local/prototype build work unless a valid source blocker claim proves current source cannot safely cover it.

---

SECTION_ID: B039_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

NON_AUTHORIZATION:
B039 does not authorize immediate implementation planning, immediate implementation execution, app code, runtime implementation, Firestore files, provider selection, schema files, database schema, collection design, database fields, DTOs, API routes, server actions, backend persistence, auth implementation, authorization implementation, write authority implementation, role/scope/permission implementation, route guards, security rules, deployment, package/config/dependency changes, generated artifacts, tests, activity tracking, dashboards, formulas/projection engines, shared output implementation, scoring/ranking/leaderboard/competition/compensation, CRM/Allstate integration, production data ingestion, real customer data handling, implementation prompt creation, approval, auto-approval, merge, or auto-merge.

NON_AUTHORIZATION:
B039 does not create B040 or B041.

NON_AUTHORIZATION:
B039 does not define the first build tranche.

NON_AUTHORIZATION:
B039 does not convert future B040/B041 expectations into current implementation authority.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.
- Any future B040, B041, implementation/build, or blocker-exception PR review.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_039_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: Workflow success, validation success, source maturity, B039 source existence, PR creation, or AI completion is evidence only and does not approve source promotion, implementation planning, implementation execution, PR approval, merge, auto-approval, or auto-merge.
RATIONALE: ZPE governance requires human review for approval and merge decisions.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, enable auto-merge, auto-merge, or merge.

---

SECTION_ID: B039_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- SOURCE_ONLY_CADENCE_CONTAINMENT
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md`
- `20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md`
- `20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md`
- `01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md`
- `03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md`

CURRENT_RUN_BLOCKED_CHANGED_FILES:
- `app/**`
- `tools/**`
- `.github/**`
- package manifests
- lockfiles
- config files
- generated inventories
- schema files
- Firestore files
- API routes
- backend files
- auth files
- route guards
- security rules
- runtime implementation files
- test files
- generated artifacts
- implementation prompt files

VALIDATION_REQUIREMENTS:
- Read changed files back after edit.
- Run safe source validation, route verification, governance pipeline dry run or non-mutating governance check, source expansion preflight, authority boundary scan, and source complexity review when available and non-mutating.
- Run git diff whitespace validation.
- Confirm changed-file containment before commit and before PR creation.
- Confirm no generated artifacts are staged.
- Confirm no app files are staged.
- Report unavailable commands explicitly.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_039_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B039 source PR may change only B039 and required routing surfaces and must not include application, tooling, generated, package, config, schema, Firestore, API, backend, auth, runtime, implementation, test, or implementation-prompt artifacts.
RATIONALE: The current work defines cadence and doctrine budget only.
ENFORCEMENT: Stage only the allowed source/routing files and stop if required routing demands broader changes.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B039_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B039 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B039 establishes the remaining pre-build-mode source budget as a maximum of three planned source PRs starting with B039.
- B039 states that B039 consumes source-budget slot 1 of 3.
- B039 identifies B040 as the planned minimal MVP authority compression boundary without creating it.
- B039 identifies B041 as the planned first build tranche authorization without creating it.
- B039 states that B042, or the next PR after B041, must be implementation/build unless a specific source blocker is proven.
- B039 flips the default next action after B041 to implementation/build work when requested work stays inside the approved tranche.
- B039 defines the post-B041 doctrine exception rule.
- B039 defines `SOURCE_BLOCKER_CLAIM` with the required fields.
- B039 defines `TIMELINE_VIOLATION: BUILD_MODE_REQUIRES_IMPLEMENTATION_NEXT`.
- B039 blocks speculative doctrine for hypothetical future concerns that do not block the current approved build tranche.
- B039 defines the build, review, improve build, edit doctrine only if blocked, continue building loop.
- B039 states the product reality rule for a solo/small-team MVP effort.
- B039 preserves production persistence, Firestore/provider, schema/API/backend, auth/security/write authority, official goal mutation, private planning visibility/consumption, production ingestion, CRM/Allstate integration, compensation, scoring, ranking, leaderboard, real customer data, and deployment boundaries.
- B039 allows local/prototype/non-production build work after B041 when inside the approved tranche and not implying production authority.
- B039 does not authorize immediate implementation planning, implementation execution, app/runtime changes, generated artifacts, package/config/dependency changes, tests, implementation prompts, approval, merge, auto-approval, or auto-merge.
- B039 blocks app/runtime/schema/API/auth/security/deployment/package/config/generated-artifact/test/implementation-prompt changes in the current source-only run.

VERIFICATION_METHOD:
- Source readback.
- Diff whitespace validation.
- Changed-file containment review.
- Source validation when available.
- Route verification when available.
- Governance validation when practical and available.
- Source expansion preflight when available.
- Authority boundary scan when available.
- Source complexity review when practical and available.
- Human review of the PR.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B039_FINAL_RULE
- BUILD_MODE_CADENCE
- POST_B041_NEXT_ACTION

RULE_TYPE: INVARIANT
RULE_ID: BUILD_MODE_REQUIRES_IMPLEMENTATION_AFTER_SOURCE_BUDGET
APPLIES_TO:
- ZPE-BUILD-039
- FUTURE_SOURCE_WORK
- FUTURE_IMPLEMENTATION_WORK
STATEMENT: B039 starts the final three-PR pre-build-mode source budget, and after B041 the repository must default to implementation/build work inside the approved tranche unless a complete source blocker claim proves that the build cannot proceed.
RATIONALE: The source system must protect implementation without allowing source expansion to become indefinite avoidance of MVP product build work.
ENFORCEMENT: After B041, name `TIMELINE_VIOLATION: BUILD_MODE_REQUIRES_IMPLEMENTATION_NEXT` for unsupported doctrine proposals and route the next PR to build work inside the approved tranche.
