DOC_ID: ZPE-BUILD-034
DOC_TITLE: Architecture Guided Product Implementation Feedback Loop Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-15
LAST_UPDATED: 2026-06-15
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_PHASE
- ARCHITECTURE_BUILD_LEARN_ARCHITECTURE_LOOP
- CONTROLLED_IMPLEMENTATION_AS_ARCHITECTURE_DISCOVERY
- PRODUCT_CAPABILITY_TRANCHE_EXPECTATIONS
- IMPLEMENTATION_LEARNING_REPORT_REQUIREMENTS
- SOURCE_GAP_FEEDBACK_CAPTURE
- LARGER_PRODUCT_VISIBLE_TRANCHE_STEWARDSHIP
- HUMAN_REVIEW_AND_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B034_PURPOSE
- CURRENT_PHASE_TRANSITION_RATIONALE
- ARCHITECTURE_GUIDED_IMPLEMENTATION_DOCTRINE
- ARCHITECTURE_BUILD_LEARN_ARCHITECTURE_LOOP
- CONTROLLED_IMPLEMENTATION_AS_DISCOVERY_RULES
- PRODUCT_CAPABILITY_TRANCHE_STEWARDSHIP
- IMPLEMENTATION_LEARNING_REPORT_REQUIREMENTS
- SOURCE_GAP_FEEDBACK_CAPTURE_RULES
- EXPLICIT_NON_AUTHORIZATION_BOUNDARY
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS
- B034_ACCEPTANCE_CHECK
- B034_FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_OR_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- REGISTRY_BEHAVIOR
- BUILD_TARGET_STATE_DEFINITIONS
- SPECIFIC_IMPLEMENTATION_EXECUTION
- APP_CODE
- FIRESTORE_SCHEMA_OR_COLLECTION_DESIGN
- DATABASE_SCHEMA
- DTO_PAYLOAD_OR_API_CONTRACTS
- API_ROUTES
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- PERMISSIONS
- ROUTE_GUARDS
- SECURITY_RULES
- DEPLOYMENT
- INTEGRATIONS
- CUSTOMER_DATA_HANDLING
- PRODUCTION_DATA_HANDLING
- SCORING
- RANKING
- COMPENSATION
- OFFICIAL_FORMULAS
- OFFICIAL_DASHBOARD_TOPOLOGY
- WORKFLOW_ENGINES
- COACHING_WORKFLOWS
- NEXT_ACTION_AUTOMATION
- PACKAGE_LOCKFILE_CONFIG_DEPENDENCY_CHANGES
- GENERATED_ARTIFACT_COMMITS
- APPROVAL_AUTO_APPROVAL_MERGE_OR_AUTO_MERGE
- B035_PROMPT_OR_NEXT_PROMPT_CREATION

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
- ZPE-GIT-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-008
- ZPE-BUILD-014
- ZPE-BUILD-029
- ZPE-BUILD-030
- ZPE-BUILD-031
- ZPE-BUILD-032
- ZPE-BUILD-033
- ZPE-GRAPH-002
- ZPE-APP-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 00-source-control/ZPE-GIT-002_CODEX_RESOURCE_STEWARDSHIP_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-014_FIRST_RUNTIME_BUILD_TARGET_SELECTION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-029_ROSTER_REP_STATUS_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-030_ROSTER_REP_STATUS_READ_ONLY_UI_DISPLAY_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-031_ROSTER_REP_STATUS_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-032_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-033_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_SCOPE_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- ARCHITECTURE_GUIDED_IMPLEMENTATION
- PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP
- ARCHITECTURE_BUILD_LEARN_ARCHITECTURE
- IMPLEMENTATION_AS_DISCOVERY
- SOURCE_GAP_FEEDBACK
- PRODUCT_TRANCHE_STEWARDSHIP
- HUMAN_REVIEW_BOUNDARY
- SOURCE_ONLY
- RETRIEVAL_FIRST

---

SECTION_ID: B034_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_PHASE
- ARCHITECTURE_BUILD_LEARN_ARCHITECTURE_LOOP

STATEMENT:
ZPE-BUILD-034 defines the source-only operating phase boundary for moving Zimmerman Performance Engine from a mostly architecture-definition-first mode into an architecture-guided product implementation feedback loop.

GOALS:
- Declare that ZPE has enough source, vocabulary, governance, runtime boundary foundation, and prototype evidence to use implementation as disciplined architectural learning.
- Preserve architecture, routing, source ownership, and human approval as controlling authority.
- Define the Architecture -> Build -> Learn -> Architecture loop as the default product implementation feedback model.
- Allow larger cohesive product-visible tranches when current ACTIVE source and exact human invocation support them.
- Require implementation learnings to be captured as review evidence and routed back into source-gap feedback.

NON_GOALS:
- Approve a concrete implementation target.
- Create B035.
- Implement app code.
- Define schema, API, auth, package, deployment, persistence, runtime, workflow engine, scoring, compensation, formula, or dashboard topology.
- Treat prototype evidence, validation success, workflow success, or PR creation as human approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_034_IS_SOURCE_ONLY_PHASE_BOUNDARY
APPLIES_TO:
- ZPE-BUILD-034
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B034 is a source-only phase and feedback-loop boundary; it does not implement product behavior or authorize a concrete implementation target.
RATIONALE: The repository can define the next operating model without executing product work in the same PR.
ENFORCEMENT: Stop before modifying app, schema, API, auth, package, deployment, generated, or runtime artifacts under B034.

---

SECTION_ID: CURRENT_PHASE_TRANSITION_RATIONALE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_PHASE
- CURRENT_PHASE_TRANSITION_RATIONALE

PHASE_TRANSITION:
PREVIOUS_DOMINANT_MODE: ARCHITECTURE_DEFINITION_FIRST
NEW_DOMINANT_LOOP: ARCHITECTURE_BUILD_LEARN_ARCHITECTURE

DOCTRINE:
Architecture-definition-first governance remains valid and authoritative.

DOCTRINE:
The dominant operating posture is now refined: source-guided implementation may be used as a controlled discovery mechanism when active source and exact human invocation authorize a defined tranche.

DOCTRINE:
The repository should not stay indefinitely in architecture-only mode when active source, route coverage, governance tooling, and prototype evidence are sufficient to support disciplined product implementation tranches.

DOCTRINE:
Implementation evidence may expose source gaps, source friction, missing definitions, overdefined boundaries, validation problems, product-experience uncertainty, or dependency-map drift. That evidence is review material, not automatic doctrine.

RULE_TYPE: REQUIREMENT
RULE_ID: ARCHITECTURE_FIRST_REFINES_INTO_FEEDBACK_LOOP
APPLIES_TO:
- BUILD_READINESS
- IMPLEMENTATION_CONTROL
STATEMENT: ZPE transitions from mostly architecture-definition-first work into an architecture-guided implementation feedback loop without discarding source-first governance.
RATIONALE: Mature source must guide implementation, and controlled implementation must reveal where source needs refinement.
ENFORCEMENT: Future implementation PRs must preserve source authority and report implementation learnings rather than treating implementation observations as doctrine.

---

SECTION_ID: ARCHITECTURE_GUIDED_IMPLEMENTATION_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- ARCHITECTURE_GUIDED_IMPLEMENTATION_DOCTRINE
- IMPLEMENTATION_CONTROL

DOCTRINE:
Architecture remains authoritative.

DOCTRINE:
Source ownership, source routing, work-type classification, build-readiness routing, and dependency maps remain authoritative for deciding what can be planned, implemented, reviewed, or reported.

DOCTRINE:
Human approval remains required for source changes, implementation planning approval, implementation execution approval, branch/PR approval, source promotion, and merge.

DOCTRINE:
Implementation is allowed only when separately authorized by current ACTIVE source and exact human invocation for a defined scope.

DOCTRINE:
Implementation must be treated as source-guided execution that produces learning, not as permission to backfill doctrine from code.

RULE_TYPE: INVARIANT
RULE_ID: ARCHITECTURE_REMAINS_AUTHORITY_DURING_IMPLEMENTATION
APPLIES_TO:
- IMPLEMENTATION_WORK
- BUILD_PLANNING
- SOURCE_REVIEW
STATEMENT: Architecture source remains authoritative during product implementation; implementation cannot override source ownership or routing.
RATIONALE: The feedback loop is useful only if implementation remains governed by source.
ENFORCEMENT: If implementation and source conflict, treat the conflict as source feedback or implementation drift, not as automatic source amendment.

---

SECTION_ID: ARCHITECTURE_BUILD_LEARN_ARCHITECTURE_LOOP
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- ARCHITECTURE_BUILD_LEARN_ARCHITECTURE_LOOP
- SOURCE_GAP_FEEDBACK_CAPTURE

LOOP_STEP:
STEP_ID: ARCHITECTURE
MEANING: Use current ACTIVE source, routing indexes, build-readiness contracts, dependency maps, and exact human invocation to define the allowed implementation tranche.

LOOP_STEP:
STEP_ID: BUILD
MEANING: Execute only the authorized implementation scope, paths, artifact classes, validation expectations, and containment boundaries.

LOOP_STEP:
STEP_ID: LEARN
MEANING: Capture source friction, product-experience uncertainty, missing definitions, overdefined boundaries, validation gaps, route gaps, and implementation constraints as review evidence.

LOOP_STEP:
STEP_ID: ARCHITECTURE_UPDATE
MEANING: Route accepted learnings back into source updates, source-gap records, future build-readiness contracts, dependency-map updates, or blocker classifications only after human review and source-control alignment.

RULE_TYPE: REQUIREMENT
RULE_ID: IMPLEMENTATION_LEARNING_ROUTES_BACK_TO_SOURCE
APPLIES_TO:
- FUTURE_IMPLEMENTATION_PRS
- SOURCE_REVIEW
STATEMENT: Future implementation work should report what the implementation taught the architecture and route those learnings back into source review.
RATIONALE: The new operating loop depends on capturing what building reveals about the architecture.
ENFORCEMENT: PRs that implement product-visible tranches should include learning evidence in addition to validation output when practical.

---

SECTION_ID: CONTROLLED_IMPLEMENTATION_AS_DISCOVERY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CONTROLLED_IMPLEMENTATION_AS_ARCHITECTURE_DISCOVERY
- IMPLEMENTATION_CONTROL

CONTROLLED_DISCOVERY_RULE:
Implementation may reveal architecture gaps but must not silently fill them.

CONTROLLED_DISCOVERY_RULE:
Implementation may reveal overdefined boundaries but must not weaken those boundaries without a later source change.

CONTROLLED_DISCOVERY_RULE:
Implementation may reveal product-experience uncertainty but must not convert UI preference, prototype convenience, or implementation observation into doctrine.

CONTROLLED_DISCOVERY_RULE:
Implementation may reveal validation gaps, tooling gaps, or route gaps but must not bypass governance to proceed.

CONTROLLED_DISCOVERY_RULE:
Implementation may produce review evidence that supports later source work. Evidence alone does not approve source changes, implementation expansion, or merge.

RULE_TYPE: INVARIANT
RULE_ID: IMPLEMENTATION_DISCOVERY_MUST_NOT_BECOME_UNSOURCED_DOCTRINE
APPLIES_TO:
- FUTURE_IMPLEMENTATION_PRS
- SOURCE_GAP_FEEDBACK
STATEMENT: Discoveries from implementation must be captured as evidence or source gaps until accepted through source-control rules.
RATIONALE: Controlled learning prevents implementation observations from becoming hidden architecture.
ENFORCEMENT: Treat unsourced implementation-derived claims as provisional until routed into ACTIVE source.

---

SECTION_ID: PRODUCT_CAPABILITY_TRANCHE_STEWARDSHIP
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_CAPABILITY_TRANCHE_EXPECTATIONS
- LARGER_PRODUCT_VISIBLE_TRANCHE_STEWARDSHIP

TRANCHE_STEWARDSHIP_RULE:
Future product-visible implementation tranches may be larger than tiny prototype-only increments when current source permits cohesive scope, exact human invocation names the tranche, and changed-file containment remains inspectable.

TRANCHE_STEWARDSHIP_RULE:
Larger tranches must remain source-routed, bounded by exact paths and artifact classes, and fail closed on scope expansion.

TRANCHE_STEWARDSHIP_RULE:
Larger tranches must identify the owning source and adjacent non-owned source before implementation begins.

TRANCHE_STEWARDSHIP_RULE:
Larger tranches should optimize for coherent product learning while preserving reviewability, containment, validation, and human approval.

TRANCHE_STEWARDSHIP_RULE:
Prototype evidence may justify larger future tranches only when the evidence is current, repo-first, source-routed, and not contradicted by ACTIVE source.

RULE_TYPE: REQUIREMENT
RULE_ID: LARGER_TRANCHES_REQUIRE_SOURCE_AND_INVOCATION
APPLIES_TO:
- FUTURE_PRODUCT_IMPLEMENTATION
- BUILD_READINESS
STATEMENT: Larger product-visible implementation tranches are allowed only when ACTIVE source permits them and the human exactly invokes the defined scope.
RATIONALE: ZPE needs meaningful product progress without returning to uncontrolled implementation drift.
ENFORCEMENT: If the tranche cannot be bounded by source, paths, artifact classes, validation, and prohibited scope, stop and create or update source first.

---

SECTION_ID: IMPLEMENTATION_LEARNING_REPORT_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_LEARNING_REPORT_REQUIREMENTS
- FUTURE_IMPLEMENTATION_PRS

FUTURE_PR_SHOULD_REPORT:
- Source used to guide the implementation.
- Exact human invocation and scope.
- What the implementation confirmed about the source.
- What the implementation exposed as source friction, source gap, product uncertainty, or overdefined boundary.
- Validation evidence.
- Changed-file containment.
- Blocked or deferred source questions.
- Human review boundary.

LEARNING_REPORT_RULE:
The learning report should be concise and reviewable.

LEARNING_REPORT_RULE:
Learning reports must distinguish implementation evidence from doctrine.

LEARNING_REPORT_RULE:
Learning reports must not approve their own source follow-up, implementation expansion, PR approval, auto-approval, auto-merge, or merge.

RULE_TYPE: RECOMMENDATION
RULE_ID: FUTURE_IMPLEMENTATION_PRS_INCLUDE_LEARNING_SECTION
APPLIES_TO:
- FUTURE_IMPLEMENTATION_PRS
STATEMENT: Future implementation PRs should include an implementation learning or source feedback section in addition to validation results.
RATIONALE: The new operating loop depends on capturing what building reveals about the architecture.
ENFORCEMENT: If a future implementation PR omits learning evidence, reviewers should treat missing source-feedback capture as a review gap when the implementation exposed architecture questions.

---

SECTION_ID: SOURCE_GAP_FEEDBACK_CAPTURE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_GAP_FEEDBACK_CAPTURE
- DRIFT_CONTROL

SOURCE_GAP_FEEDBACK_MAY_INCLUDE:
- Missing source definition.
- Missing source route.
- Stale route.
- Dependency-map gap.
- Behavior-topic route gap.
- Authority-lane route gap.
- Overdefined implementation boundary.
- Underdefined validation expectation.
- Product-experience uncertainty.
- Prototype evidence that suggests a future source update.

SOURCE_GAP_RULE:
Source gaps discovered during implementation must be named directly.

SOURCE_GAP_RULE:
Source gaps must be routed to the owning source family, build-readiness source, dependency map, behavior-topic route, authority-lane route, source-creation route, or blocker outcome before they are acted on.

SOURCE_GAP_RULE:
When a source gap affects current implementation safety, the implementation must fail closed or stop at blocker classification.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_GAPS_FROM_IMPLEMENTATION_MUST_BE_CAPTURED
APPLIES_TO:
- FUTURE_IMPLEMENTATION_PRS
- SOURCE_REVIEW
STATEMENT: Implementation-discovered source gaps must be captured as review evidence or source follow-up before future source or implementation work relies on them.
RATIONALE: Uncaptured learning becomes repeated drift.
ENFORCEMENT: Do not use uncaptured implementation learning as controlling doctrine in later work.

---

SECTION_ID: EXPLICIT_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

NON_AUTHORIZATION:
B034 does not authorize B035, a next prompt, any concrete implementation target, application code, app runtime behavior, schema, Firestore, database design, DTOs, payload contracts, API routes, auth, permissions, route guards, security rules, deployment, integrations, customer-data handling, production-data handling, scoring, ranking, compensation, official formulas, official dashboard topology, workflow engines, coaching workflows, next-action automation, package/config/dependency changes, generated artifact commits, source approval, PR approval, merge, auto-approval, or auto-merge.

NON_AUTHORIZATION:
B034 changes the operating model. It does not approve a concrete implementation target.

NON_AUTHORIZATION:
Future implementation still requires active source, exact human invocation, branch-scoped containment, validation, and human review.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_034_DOES_NOT_AUTHORIZE_CONCRETE_IMPLEMENTATION
APPLIES_TO:
- ZPE-BUILD-034
- FUTURE_IMPLEMENTATION_WORK
STATEMENT: B034 does not authorize any concrete implementation target, artifact, path, schema, API, auth behavior, package change, deployment, approval, or merge.
RATIONALE: The phase loop and concrete implementation authority are separate controls.
ENFORCEMENT: Route concrete implementation through the owning ACTIVE build-readiness contract and exact human invocation.

---

SECTION_ID: VALIDATION_AND_CONTAINMENT_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS
- CURRENT_SOURCE_ONLY_PR

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md`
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
- configs
- generated inventories
- schema files
- runtime files
- implementation files
- test files

VALIDATION_REQUIREMENTS:
- Verify repository, branch, latest `origin/main`, and PR #144 inclusion before editing.
- Read changed files back after editing.
- Run source validation when available.
- Run route verification when available.
- Run governance pipeline when available.
- Run source complexity review when available.
- Run git diff whitespace validation.
- Confirm changed-file containment before commit and before PR creation.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_034_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_SOURCE_ONLY_PR
STATEMENT: The B034 PR may change only B034 and required routing surfaces and must not include application, tooling, generated, package, config, schema, runtime, implementation, or test artifacts.
RATIONALE: The current work defines the feedback-loop contract only.
ENFORCEMENT: Exclude unrelated or blocked files from staging and stop if required routing demands broader changes.

---

SECTION_ID: B034_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B034_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B034 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B034 declares the transition from mostly architecture-definition-first work to the Architecture -> Build -> Learn -> Architecture loop.
- B034 preserves architecture, routing, source ownership, and human review as authoritative.
- B034 states that implementation requires separate ACTIVE source and exact human invocation.
- B034 recognizes controlled implementation as an architecture discovery mechanism.
- B034 requires implementation learning and source-gap feedback capture.
- B034 allows larger cohesive product-visible tranches only when current source permits them and exact human invocation names them.
- B034 explicitly does not authorize B035, app code, schema, API, auth, persistence, runtime behavior, package/config/dependency changes, generated artifacts, approval, auto-approval, merge, or auto-merge.
- Current-run changed files remain limited to the five source files listed in `CURRENT_RUN_ALLOWED_CHANGED_FILES`.

VERIFICATION_METHOD:
- Source readback.
- Source validator execution when available.
- Route verification review when available.
- Governance validation when available.
- Source complexity review when available.
- Diff whitespace validation.
- Changed-file containment review.
- Human review of any review-level governance findings.

---

SECTION_ID: B034_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B034_FINAL_RULE
- ARCHITECTURE_BUILD_LEARN_ARCHITECTURE_LOOP

RULE_TYPE: INVARIANT
RULE_ID: BUILD_034_ESTABLISHES_FEEDBACK_LOOP_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- ZPE-BUILD-034
- FUTURE_IMPLEMENTATION_WORK
- SOURCE_REVIEW
STATEMENT: ZPE now operates through Architecture -> Build -> Learn -> Architecture when active source and exact human invocation authorize implementation, but B034 itself does not approve any concrete implementation.
RATIONALE: Mature source should guide implementation, and disciplined implementation should improve source, without collapsing governance into execution.
ENFORCEMENT: Use source to guide implementation, use implementation to reveal missing source, update source from accepted learning, and repeat only under source-controlled boundaries and human review.
