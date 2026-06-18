DOC_ID: ZPE-BUILD-051
DOC_TITLE: Source Read Evidence Integrity Repair Contract
DOC_TYPE: CONTRACT
STATUS: HISTORICAL
VERSION: 0.2
CREATED_DATE: 2026-06-18
LAST_UPDATED: 2026-06-18
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR
- B050_PR_METADATA_EVIDENCE_DRIFT_INCIDENT_RECORD
- TEMPORARY_REPAIR_SEQUENCE_CONTROL
- SOURCE_READ_EVIDENCE_REQUIREMENTS
- SOURCE_READ_VERIFIER_TOOLING_AUTHORIZATION
- PRODUCT_BUILD_PROMPT_PAUSE_CONTROL
- REPAIR_CONTRACT_EXIT_AND_TRANSITION_CONTROL

OWNS:
- B051_PURPOSE
- B050_EVIDENCE_INTEGRITY_INCIDENT_RECORD
- TEMPORARY_ACTIVE_REPAIR_SCOPE
- REPAIR_PHASE_SEQUENCE
- PROMPT_SEQUENCE_CONTROL
- SOURCE_READ_EVIDENCE_REQUIREMENTS
- FUTURE_SOURCE_READ_VERIFIER_TOOLING_REQUIREMENT
- EXIT_AND_TRANSITION_RULES
- B051_CURRENT_SOURCE_ONLY_CONTAINMENT
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- PRODUCT_BEHAVIOR
- REP_HOME_UI
- APPLICATION_RUNTIME_BEHAVIOR
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- DATABASE_SCHEMA
- COLLECTION_DESIGN
- DTO_OR_PAYLOAD_SCHEMA
- API_ROUTES
- SERVER_ACTIONS
- AUTH_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- ROUTE_GUARDS
- SECURITY_RULES
- DEPLOYMENT_WORKFLOWS
- DOMAIN_TRUTH
- PERSISTENCE_BEHAVIOR
- SCORING
- COMPENSATION
- INTEGRATIONS
- SOURCE_READ_VERIFIER_TOOL_IMPLEMENTATION_IN_THIS_PR
- TEST_IMPLEMENTATION_IN_THIS_PR
- PACKAGE_OR_CONFIG_CHANGES
- GENERATED_INVENTORY
- PR_APPROVAL
- MERGE_APPROVAL
- AUTO_APPROVAL
- AUTO_MERGE

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-034
- ZPE-BUILD-039
- ZPE-BUILD-041

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_READ_EVIDENCE
- EVIDENCE_INTEGRITY
- TEMPORARY_REPAIR_CONTRACT
- HISTORICAL_CONTEXT
- B050_INCIDENT_RECORD
- GOVERNANCE_REPAIR
- BUILD_READINESS
- HUMAN_REVIEW_BOUNDARY
- SOURCE_ONLY
- RETRIEVAL_FIRST

HISTORICAL_CONTEXT_NOTE:
This document is preserved historical context for the B050 / PR #162 source-read evidence integrity repair sequence. It no longer defines current source-read evidence review truth after Phase 5 permanent rule absorption and Phase 6 transition.

CURRENT_TRUTH_LOCATIONS:
- 20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-006_PR_AUTO_COMMENT_COMMAND_OPERATOR_GUIDE.md
- tools/source_read_evidence_review_flow.md
- 20-build-readiness/evidence/B050_SOURCE_READ_EVIDENCE_CORRECTION_NOTE.md for B050 incident evidence context only.

---

SECTION_ID: B051_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR
- TEMPORARY_REPAIR_SEQUENCE_CONTROL

STATEMENT:
ZPE-BUILD-051 preserves the historical temporary repair contract for source-read evidence integrity after B050 / PR #162 included source path and title claims in PR metadata that did not match current repository source paths and titles.

GOALS:
- Record the B050 source-read evidence concern without overstating committed source contamination.
- Define a temporary repair sequence before normal product-build prompts resume.
- Require exact source-read evidence in future PR bodies.
- Authorize a later exact-human-invoked source-read evidence verifier implementation PR.
- Define the exit path for this temporary contract under repository status and supersession lifecycle rules.

NON_GOALS:
- Resume product building.
- Judge B050 implementation code quality.
- Modify app, runtime, UI, backend, schema, auth, deployment, tooling, tests, packages, configs, or generated inventory.
- Implement the source-read evidence verifier tool in B051.
- Approve source promotion, PR approval, merge, auto-approval, or auto-merge.

RULE_TYPE: INVARIANT
RULE_ID: B051_WAS_TEMPORARY_SOURCE_ONLY_REPAIR_CONTROL
APPLIES_TO:
- ZPE-BUILD-051
- B056_TRANSITION_PR
- SOURCE_READ_EVIDENCE_REPAIR_SEQUENCE
STATEMENT: B051 historically controlled only the temporary source-read evidence integrity repair sequence and does not create current product behavior, runtime implementation, tooling implementation, test implementation, merge approval, or current source-read evidence review truth.
RATIONALE: The incident affects repo-first evidence trust; the first repair must define the repair sequence without expanding into product or tooling work.
ENFORCEMENT: Use current accepting ACTIVE sources for source-read evidence review truth and preserve B051 as historical incident and sequence context only.

---

SECTION_ID: B050_EVIDENCE_INTEGRITY_INCIDENT_RECORD
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B050_PR_METADATA_EVIDENCE_DRIFT_INCIDENT_RECORD
- SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR

INCIDENT_RECORD:
INCIDENT_ID: B050_SOURCE_READ_EVIDENCE_INTEGRITY_CONCERN
AFFECTED_PR: PR #162
AFFECTED_BUILD_LABEL: B050
MERGE_COMMIT_EXPECTED: 9b932b3e1e0afc9fc96347f80f220eb1b8cc69b0
INCIDENT_SUMMARY: The B050 PR body included source-read path and title claims that did not match current repository source paths and titles, including `30-build-readiness/...`, renamed B033/B038/B039/B040/B041 titles, `10-domains/compensation/...` for `ZPE-COMP-002`, and `10-domains/output/...` for `ZPE-OUTPUT-002`.

EVIDENCE_CLASSIFICATION:
CLASSIFICATION_ID: COMMITTED_SOURCE_FILE_CONTAMINATION
CURRENT_B051_FINDING: NOT_VERIFIED_IN_B051
MEANING: B051 does not claim committed source files were contaminated by the incorrect PR body paths or titles unless later verifier or review evidence proves that contamination.

EVIDENCE_CLASSIFICATION:
CLASSIFICATION_ID: PR_METADATA_EVIDENCE_DRIFT
CURRENT_B051_FINDING: VERIFIED_CONCERN
MEANING: PR #162 metadata contained source-read evidence claims that did not match current repository paths and titles.

EVIDENCE_CLASSIFICATION:
CLASSIFICATION_ID: ROUTING_OR_INDEX_DEFECT
CURRENT_B051_FINDING: NOT_PROVEN_BY_B051
MEANING: B051 does not claim the repository indexes are defective unless source review or later verifier evidence proves stale, missing, or misleading routing.

EVIDENCE_CLASSIFICATION:
CLASSIFICATION_ID: SOURCE_READ_VERIFICATION_TOOLING_GAP
CURRENT_B051_FINDING: VERIFIED_GAP
MEANING: The repository does not yet have a required source-read evidence verifier wired into PR or governance review flow to machine-check claimed source paths, DOC_IDs, DOC_TITLEs, STATUS values, and source-to-section DOC_ID references.

RULE_TYPE: REQUIREMENT
RULE_ID: INCIDENT_RECORD_MUST_NOT_OVERSTATE_B050
APPLIES_TO:
- B050_EVIDENCE_INTEGRITY_INCIDENT_RECORD
- FUTURE_REPAIR_PROMPTS
STATEMENT: The B050 incident must be described as source-read evidence integrity concern and PR metadata/evidence drift unless committed source contamination, routing/index defect, or implementation defect is separately verified.
RATIONALE: Repo-first repair requires precision; overstating the defect would create another evidence problem.
ENFORCEMENT: Future repair prompts and PR bodies must distinguish verified PR metadata drift from unverified source contamination or code defects.

---

SECTION_ID: TEMPORARY_ACTIVE_REPAIR_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TEMPORARY_ACTIVE_REPAIR_SCOPE
- PRODUCT_BUILD_PROMPT_PAUSE_CONTROL

TEMPORARY_SCOPE:
B051 was an ACTIVE temporary repair contract controlling the source-read evidence integrity repair sequence only before Phase 6 transition.

OWNS_FOR_TEMPORARY_REPAIR:
- ordered repair phases
- source-read evidence requirements
- future verifier minimum requirements
- repair prompt sequence control
- normal product-build prompt pause until verifier existence and review-flow wiring
- transition out of ACTIVE control after permanent controls exist

DOES_NOT_OWN_FOR_TEMPORARY_REPAIR:
- product behavior
- rep-home UI
- runtime implementation
- domain truth
- schema
- auth
- backend
- deployment
- persistence
- scoring
- compensation
- integrations
- merge approval

RULE_TYPE: INVARIANT
RULE_ID: HISTORICAL_REPAIR_SCOPE_DOES_NOT_OWN_PRODUCT_OR_DOMAIN_TRUTH
APPLIES_TO:
- SOURCE_READ_EVIDENCE_REPAIR_SEQUENCE
- FUTURE_REPAIR_PROMPTS
STATEMENT: B051 must not be used to define current product behavior, domain truth, runtime implementation, schema, auth, backend, deployment, persistence, scoring, compensation, integrations, PR approval, merge approval, or current source-read evidence review truth.
RATIONALE: Source-read evidence repair is a governance trust repair, not product architecture expansion.
ENFORCEMENT: Route current source-read evidence review claims to B005, B006, and the review-flow guide; route product, runtime, domain, schema, auth, backend, deployment, persistence, scoring, compensation, or integration claims to their owning source.

---

SECTION_ID: REPAIR_PHASE_SEQUENCE
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- REPAIR_PHASE_SEQUENCE
- SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR

REPAIR_PHASE:
PHASE_ID: PHASE_1
PHASE_NAME: B051_INCIDENT_RECORD_AND_TEMPORARY_REPAIR_CONTRACT
PHASE_STATUS: COMPLETE
ALLOWED_WORK: Create this temporary repair contract and update required routing/index/map surfaces for discovery.
DISALLOWED_WORK: Tool implementation, workflow integration implementation, product build work, app/runtime changes, tests, generated inventory commits, package/config/dependency changes, approval, merge, or auto-merge.

REPAIR_PHASE:
PHASE_ID: PHASE_2
PHASE_NAME: SOURCE_READ_EVIDENCE_VERIFIER_TOOL_IMPLEMENTATION
PHASE_STATUS: COMPLETE
ALLOWED_WORK: Implement a source-read evidence verifier tool only after exact human invocation for that phase.
DISALLOWED_WORK: Product build work unless explicitly overridden under emergency scope.

REPAIR_PHASE:
PHASE_ID: PHASE_3
PHASE_NAME: PR_OR_GOVERNANCE_WORKFLOW_INTEGRATION
PHASE_STATUS: COMPLETE
ALLOWED_WORK: Wire the verifier into PR/governance workflow or command-runner review flow after the verifier exists.
DISALLOWED_WORK: Auto-fix, auto-approval, auto-merge, or product implementation.

REPAIR_PHASE:
PHASE_ID: PHASE_4
PHASE_NAME: B050_EVIDENCE_CORRECTION_OR_SOURCE_CONTROLLED_REVIEW_NOTE
PHASE_STATUS: COMPLETE
ALLOWED_WORK: Backfill or correct B050 evidence only through a source-controlled review note or other human-approved evidence correction path.
DISALLOWED_WORK: Rewriting history, pretending PR metadata was correct, or converting evidence correction into product implementation.

REPAIR_PHASE:
PHASE_ID: PHASE_5
PHASE_NAME: PERMANENT_RULE_INTEGRATION
PHASE_STATUS: COMPLETE
ALLOWED_WORK: Integrate accepted source-read evidence requirements into owning source-control, governance tooling, PR body, workflow, or operator docs.
DISALLOWED_WORK: Leaving B051 as permanent parallel truth when accepted controls have an ACTIVE accepting source.

REPAIR_PHASE:
PHASE_ID: PHASE_6
PHASE_NAME: TRANSITION_B051_OUT_OF_ACTIVE_CONTROL
PHASE_STATUS: COMPLETE_IN_B056
ALLOWED_WORK: Mark B051 HISTORICAL according to ZPE-002 because direct ACTIVE -> INTEGRATED is not an allowed status transition and the temporary repair-sequence scope is retired.
DISALLOWED_WORK: Leaving B051 ACTIVE indefinitely after its temporary control purpose is complete or treating B051 as parallel active source-read evidence review truth.

RULE_TYPE: REQUIREMENT
RULE_ID: REPAIR_PHASES_MUST_RUN_IN_ORDER
APPLIES_TO:
- SOURCE_READ_EVIDENCE_REPAIR_SEQUENCE
- FUTURE_REPAIR_PROMPTS
STATEMENT: The source-read evidence repair must proceed in the ordered B051 phases unless the human explicitly overrides with a named emergency scope.
RATIONALE: Prompt order matters before tooling exists; later implementation work depends on first defining exact evidence expectations.
ENFORCEMENT: Future repair prompts must identify the current phase and must not skip to later phases without explicit human override.

---

SECTION_ID: B056_PHASE_6_TRANSITION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- REPAIR_CONTRACT_EXIT_AND_TRANSITION_CONTROL
- SOURCE_LIFECYCLE_CONTROL
- SOURCE_READ_EVIDENCE_REVIEW

TRANSITION_TRACE:
TRANSITION_ID: B056_TRANSITION_B051_OUT_OF_ACTIVE_CONTROL
TRANSITIONED_SOURCE_DOC_ID: ZPE-BUILD-051
TRANSITIONED_SOURCE_PATH: 20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md
PRIOR_STATUS: ACTIVE
NEW_STATUS: HISTORICAL
TRANSITION_DATE: 2026-06-18
LIFECYCLE_DECISION: ACTIVE_TO_HISTORICAL
ZPE_002_JUSTIFICATION: Direct ACTIVE -> INTEGRATED is not an allowed status transition. B051 served temporary incident and repair-sequence control; after B055 permanent absorption, the temporary repair-sequence scope is retired and B051 must not remain parallel active truth.

TRANSITION_REASON:
Phase 1 through Phase 5 repair work is complete, accepted source-read evidence review requirements now live in ACTIVE accepting sources and review-flow guidance, and B051 is preserved only as historical incident and sequence context.

ACCEPTED_CURRENT_TRUTH_LOCATIONS:
- 20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-006_PR_AUTO_COMMENT_COMMAND_OPERATOR_GUIDE.md
- tools/source_read_evidence_review_flow.md

PRESERVED_HISTORICAL_EVIDENCE_CONTEXT:
- 20-build-readiness/evidence/B050_SOURCE_READ_EVIDENCE_CORRECTION_NOTE.md
- 20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md

TRANSITIONED_SCOPE:
- source-read evidence requirements
- source-read checker review-flow usage
- operator review behavior
- review status semantics
- non-approval boundary
- B050 incident evidence correction context

CURRENT_TRUTH_RULE:
B051 no longer controls current source-read evidence review truth. Accepted source-read evidence review requirements must be read from B005, B006, and the source-read evidence review-flow guide. The B050 correction note remains evidence context only.

PRODUCT_BUILD_BOUNDARY:
B051 Phase 6 transition does not itself approve product-build work. Future product-build work may proceed only through the active post-repair build/source routing then in force, exact human invocation, and human review.

RULE_TYPE: INVARIANT
RULE_ID: B051_HISTORICAL_NOT_PARALLEL_ACTIVE_TRUTH
APPLIES_TO:
- ZPE-BUILD-051
- SOURCE_READ_EVIDENCE_REVIEW
- FUTURE_PR_REVIEW
STATEMENT: B051 must not be treated as parallel active truth for source-read evidence review after B056 transition.
RATIONALE: Permanent accepting sources now carry current source-read evidence review requirements.
ENFORCEMENT: Use B005, B006, and tools/source_read_evidence_review_flow.md for current review behavior; use B051 and the B050 correction note only as historical context unless a future ACTIVE source explicitly incorporates a specific historical scope.

---

SECTION_ID: PROMPT_SEQUENCE_CONTROL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_BUILD_PROMPT_PAUSE_CONTROL
- FUTURE_REPAIR_PROMPTS

PROMPT_PAUSE_RULE:
Normal product-build prompts were paused during the temporary B051 repair sequence until the source-read evidence verifier existed and review-flow wiring was represented in current source. After B056 transition, future product-build work remains subject to active build-readiness routing, exact human invocation, and human review.

EMERGENCY_OVERRIDE_REQUIREMENTS:
- OVERRIDE_SCOPE_NAME
- WHY_REPAIR_SEQUENCE_IS_BEING_BYPASSED
- ALLOWED_FILES
- DISALLOWED_FILES
- REQUIRED_VALIDATION
- HUMAN_REVIEW_BOUNDARY
- WHETHER_PRODUCT_BUILD_WORK_REMAINS_PAUSED_AFTER_THE_OVERRIDE

EACH_REPAIR_PROMPT_MUST_IDENTIFY:
- current repair phase
- allowed files
- disallowed files
- required validation
- whether product-build work remains paused

RULE_TYPE: REQUIREMENT
RULE_ID: REPAIR_PROMPTS_MUST_DECLARE_PHASE_AND_FILE_BOUNDARIES
APPLIES_TO:
- FUTURE_REPAIR_PROMPTS
- SOURCE_READ_EVIDENCE_REPAIR_SEQUENCE
STATEMENT: Every source-read evidence repair prompt must identify current phase, allowed files, disallowed files, required validation, and product-build pause state.
RATIONALE: Until tooling exists, explicit prompt boundaries are the active control preventing repair work from drifting into product build or unrelated governance expansion.
ENFORCEMENT: If a future repair prompt lacks these declarations, stop and request or define the missing prompt boundary before editing.

RULE_TYPE: INVARIANT
RULE_ID: PRODUCT_BUILD_PROMPTS_PAUSED_UNTIL_VERIFIER_WIRED
APPLIES_TO:
- POST_B051_WORK_SELECTION
- PRODUCT_BUILD_PROMPTS
STATEMENT: The B051 temporary product-build prompt pause is closed as a B051 repair-sequence control after Phase 6 transition; future product-build work may proceed only through active post-repair build/source routing and exact human approval.
RATIONALE: B050 undermined repo-first trust at the PR evidence layer; build progression should not continue on unchecked source-read evidence.
ENFORCEMENT: Do not route current product-build approval through B051. Use active build-readiness source and human approval boundaries then in force.

---

SECTION_ID: SOURCE_READ_EVIDENCE_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_READ_EVIDENCE_REQUIREMENTS
- PR_BODY_SOURCE_READ_SUMMARY

SOURCE_READ_EVIDENCE_REQUIREMENT:
PR body source-read summaries must use exact repository paths.

SOURCE_READ_EVIDENCE_REQUIREMENT:
PR body source-read summaries must not paraphrase filenames or invent friendly titles.

SOURCE_READ_EVIDENCE_REQUIREMENT:
Every verified source-read entry must include exact path, DOC_ID, DOC_TITLE, STATUS, and verification method.

SOURCE_READ_EVIDENCE_REQUIREMENT:
DOC_ID-only claims are insufficient unless paired with exact path.

SOURCE_READ_EVIDENCE_REQUIREMENT:
Source-to-section maps may use DOC_ID shorthand only if those DOC_IDs appear in a verified source-read table in the same PR body or in a linked machine-checkable evidence artifact.

SOURCE_READ_EVIDENCE_REQUIREMENT:
If a source path cannot be verified, the PR body must mark it unverified or omit it from the verified source-read list.

SOURCE_READ_EVIDENCE_REQUIREMENT:
Claimed source paths must be machine-checkable.

SOURCE_READ_TABLE_REQUIRED_FIELDS:
- exact repository path
- DOC_ID
- DOC_TITLE
- STATUS
- verification method

APPROVED_VERIFICATION_METHOD_VALUES:
- direct file read from current branch
- `git ls-files` path check plus metadata header read
- source-read evidence verifier result after Phase 2 exists
- GitHub source file read from target ref

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_READ_EVIDENCE_REQUIRES_EXACT_PATH_AND_METADATA
APPLIES_TO:
- FUTURE_PR_BODIES
- SOURCE_READ_SUMMARIES
- SOURCE_TO_SECTION_MAPS
STATEMENT: Future PR source-read evidence must pair exact repository paths with DOC_ID, DOC_TITLE, STATUS, and verification method before source-read claims may be treated as verified.
RATIONALE: Exact path and metadata checks prevent source-read evidence drift from title paraphrase, old paths, renamed documents, or DOC_ID-only shorthand.
ENFORCEMENT: PR bodies that cannot verify a source path must mark it unverified or omit it from verified source-read evidence.

---

SECTION_ID: FUTURE_SOURCE_READ_VERIFIER_TOOLING_REQUIREMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_READ_VERIFIER_TOOLING_AUTHORIZATION
- FUTURE_TOOLING_SCOPE

FUTURE_TOOLING_AUTHORIZATION:
B051 historically authorized a later exact-human-invoked implementation PR to create a source-read evidence verifier tool. Current verifier review behavior is routed through B005, B006, and the review-flow guide after Phase 5 absorption.

CURRENT_B051_TOOLING_BOUNDARY:
B051 does not implement the verifier tool, tests, workflow integration, command-runner integration, package/config/dependency changes, or generated inventory updates.

FUTURE_VERIFIER_MINIMUM_CHECKS:
- each claimed source path exists in `git ls-files`
- each claimed source file has a readable metadata header
- claimed DOC_ID matches the file header
- claimed DOC_TITLE matches the file header
- claimed STATUS matches the file header
- source-to-section map references only verified source-read DOC_IDs
- source-looking paths in PR bodies do not point to missing files

FUTURE_VERIFIER_SCOPE_LIMIT:
The verifier may machine-check evidence integrity. It must not auto-fix PR bodies, auto-approve source changes, auto-merge PRs, mutate product source, or treat workflow success as human approval.

RULE_TYPE: REQUIREMENT
RULE_ID: VERIFIER_IMPLEMENTATION_REQUIRES_LATER_EXACT_HUMAN_INVOCATION
APPLIES_TO:
- PHASE_2
- FUTURE_TOOLING_PR
STATEMENT: The source-read evidence verifier may be implemented only in a later exact-human-invoked PR and must not be implemented in B051.
RATIONALE: B051 defines the repair contract; tooling implementation requires a separate reviewable scope.
ENFORCEMENT: Any verifier code, tests, workflow wiring, package/config/dependency change, or generated artifact in B051 is out of scope.

---

SECTION_ID: EXIT_AND_TRANSITION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REPAIR_CONTRACT_EXIT_AND_TRANSITION_CONTROL
- SOURCE_LIFECYCLE_CONTROL

EXIT_RULE:
B051 must not remain ACTIVE after Phase 6 transition.

EXIT_CONDITION:
Permanent controls exist when accepted source-read evidence requirements are represented in ACTIVE accepting source, governance tooling, PR body guidance, workflow/operator guidance, or command-runner review flow and the ordered repair phases are complete.

TRANSITION_OPTION:
OPTION_ID: ACTIVE_TO_INTEGRATED
USE_WHEN: Accepted B051 controls are represented in ACTIVE accepting source or tooling docs.
REQUIRED_TRACE: Identify accepting source paths, integrated scope, integrated date, and current truth location under ZPE-002 integration trace expectations.
FOLLOW_ON: B051 may later transition from INTEGRATED to HISTORICAL under ZPE-002.

TRANSITION_OPTION:
OPTION_ID: ACTIVE_TO_HISTORICAL
USE_WHEN: B051 served only as temporary incident and sequence control and no longer defines current truth after repair phases complete.
REQUIRED_TRACE: State that the owned temporary scope is retired and no replacement controlling document is required.

PROHIBITED_TRANSITION:
B051 must not invent an `ARCHIVE` status. Use current repository status values from ZPE-SPEC-1 and ZPE-002.

RULE_TYPE: REQUIREMENT
RULE_ID: B051_EXIT_REQUIRES_STATUS_LIFECYCLE_TRACE
APPLIES_TO:
- PHASE_6
- SOURCE_LIFECYCLE_CONTROL
STATEMENT: B051 has transitioned out of ACTIVE control after permanent controls exist and repair phases are complete, using HISTORICAL because ZPE-002 does not allow direct ACTIVE -> INTEGRATED.
RATIONALE: Temporary repair doctrine must not become permanent parallel truth.
ENFORCEMENT: Future sessions must treat B051 as historical context only and use current accepting ACTIVE sources for source-read evidence review truth.

---

SECTION_ID: B051_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B051_CURRENT_PR
- SOURCE_CHANGE_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- 20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

CURRENT_RUN_BLOCKED_CHANGED_FILES:
- app/**
- tools/**
- .github/**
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
- deployment files
- runtime implementation files
- test files
- implementation prompt files

VALIDATION_REQUIREMENTS:
- read changed files back after edit
- run git diff whitespace validation
- run available source/governance validation already present in the repo when appropriate and non-mutating
- report generated or unrelated artifacts as unstaged
- confirm no app files, tooling files, test files, package/config/dependency files, workflow files, or generated inventory are staged

RULE_TYPE: INVARIANT
RULE_ID: B051_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- B051_CURRENT_PR
- CURRENT_BRANCH
STATEMENT: The B051/B056 repair-transition PRs may change only B051 and required routing/index/map surfaces and must not include product app files, tooling, tests, workflows, package/config/dependency changes, generated inventory, implementation prompts, or unrelated dirty worktree changes.
RATIONALE: The current work defines a temporary repair contract only.
ENFORCEMENT: Stage only the allowed B051 source/routing files and stop if required routing demands broader changes.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACCEPTANCE_CHECK
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B051 records the B050 evidence defect without overstating it.
- B051 distinguishes committed source-file contamination, PR metadata/evidence drift, routing/index defect, and source-read verification tooling gap.
- B051 creates clear temporary phase control.
- B051 defines prompt sequence control and product-build prompt pause requirements.
- B051 defines exact source-read evidence requirements.
- B051 authorizes tooling as a later exact-human-invoked phase without implementing it.
- B051 defines minimum future verifier checks.
- B051 updates routing/index/map files enough for discovery.
- B051 does not modify product app files.
- B051 does not create implementation, tooling, test, workflow, package/config/dependency, generated inventory, or build artifacts.
- B051 preserves human review and merge boundaries.
- B051 defines an exit and transition rule using INTEGRATED or HISTORICAL lifecycle language from current source-status doctrine.

VERIFICATION_METHOD:
- Repository verification.
- Required source readback.
- Source read evidence incident review from PR #162 metadata.
- Current repo search for known bad B050 path examples when available.
- Created source readback.
- Routing/index/map readback.
- Diff whitespace validation.
- Available source/governance validation when practical and non-mutating.
- Changed-file containment review.
- Human review of the PR.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR
- PRODUCT_BUILD_PROMPT_PAUSE_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: REPO_FIRST_BUILD_TRUST_REQUIRES_MACHINE_CHECKABLE_SOURCE_READ_EVIDENCE
APPLIES_TO:
- FUTURE_PR_BODIES
- SOURCE_READ_EVIDENCE_REPAIR_SEQUENCE
- PRODUCT_BUILD_PROMPTS
STATEMENT: Repo-first build trust requires source-read evidence to be exact, path-based, metadata-verified, and machine-checkable; current review truth lives in the ACTIVE accepting sources after B051 Phase 6 transition.
RATIONALE: Product building depends on reliable source routing evidence; unverified PR body source-read claims can undermine repo-first trust even when committed source files are correct.
ENFORCEMENT: Use B005, B006, and tools/source_read_evidence_review_flow.md for current source-read evidence review behavior. Use B051 only as historical repair-sequence context after B056 transition.
