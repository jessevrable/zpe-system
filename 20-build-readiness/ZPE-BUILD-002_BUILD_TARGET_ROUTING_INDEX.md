DOC_ID: ZPE-BUILD-002
DOC_TITLE: Build Target Routing Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 2.19
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-06-18
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- BUILD_TARGET_ROUTING_INDEX
- BUILD_TARGET_SELECTION_ROUTING
- BUILD_TARGET_APPROVAL_STATE
- BUILD_TARGET_SOURCE_READ_ROUTING
- NO_APPROVED_TARGET_BEHAVIOR
- SELECTED_FOR_ALIGNMENT_BEHAVIOR
- FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_TARGET_ROUTING
- POST_B035_NEXT_AUTHORITY_ROUTING_TARGET_ROUTING
- POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_TARGET_ROUTING
- PRODUCTION_PERSISTENCE_BOUNDARY_TARGET_ROUTING
- MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_TARGET_ROUTING
- FIRST_BUILD_TRANCHE_AUTHORIZATION_TARGET_ROUTING
- FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE_TARGET_ROUTING
- SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_TARGET_ROUTING

OWNS:
- BUILD_TARGET_ROUTING_PURPOSE
- BUILD_TARGET_STATE_DEFINITIONS
- BUILD_TARGET_SELECTION_RULES
- CURRENT_BUILD_TARGET_ROUTE_INDEX
- BUILD_TARGET_REQUIRED_READING_RULES
- BUILD_TARGET_BLOCKER_RULES
- NO_APPROVED_TARGET_BEHAVIOR_RULES
- SELECTED_FOR_ALIGNMENT_BEHAVIOR_RULES
- BUILD_TARGET_ROUTING_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_CONTRACT_BEHAVIOR
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
- FIRESTORE_SCHEMA
- SECURITY_RULES
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- QUEUE_IMPLEMENTATION
- DEPLOYMENT_RUNBOOKS
- IMPLEMENTATION_TASKS
- CODE_EXECUTION
- DEPLOYMENT_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-BUILD-000
- ZPE-BUILD-001

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-006_PR_AUTO_COMMENT_COMMAND_OPERATOR_GUIDE.md
- 20-build-readiness/ZPE-BUILD-010_FIRST_PRODUCT_SKELETON_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-014_FIRST_RUNTIME_BUILD_TARGET_SELECTION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-015_BUILD_ROSTER_REP_STATUS_IMPLEMENTATION_PLANNING_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-016_BUILD_ROSTER_REP_STATUS_EXECUTION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-017_B016_GOVERNANCE_HISTORY_WATCH_ACCEPTANCE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-018_B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-019_POST_B016_FRAMEWORK_PACKAGE_RUNTIME_AUTHORIZATION_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-020_POST_B019_FRAMEWORK_PACKAGE_RUNTIME_FOUNDATION_ARTIFACT_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-021_POST_B020_RUNTIME_FOUNDATION_ARTIFACT_ROUTE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-022_POST_B021_EXACT_VALUE_READINESS_CHECKPOINT_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-023_RUNTIME_FOUNDATION_VALUE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-024_RUNTIME_FOUNDATION_ARTIFACT_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-027_LIFECYCLE_002_STATIC_TYPESCRIPT_REPRESENTATION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-028_B027_APP_ARTIFACT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-029_ROSTER_REP_STATUS_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-030_ROSTER_REP_STATUS_READ_ONLY_UI_DISPLAY_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-031_ROSTER_REP_STATUS_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-032_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-033_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-037_POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-040_MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md
- .github/workflows/run-pr-auto-governance.yml
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_2.10

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_TARGET_ROUTING
- TARGET_SELECTION
- IMPLEMENTATION_GATE
- BUILD_PLANNING
- GOVERNANCE_INFRASTRUCTURE
- PR_AUTO
- ONE_INPUT_WORKFLOW
- NO_APPROVED_TARGET
- DRIFT_CONTROL

---

SECTION_ID: BUILD_TARGET_ROUTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- BUILD_TARGET_ROUTING_INDEX
- BUILD_TARGET_SELECTION_ROUTING

STATEMENT:
ZPE-BUILD-002 defines how build targets are routed, selected, approved, blocked, and read before build planning or implementation execution proceeds.

DOCTRINE:
A build target must be source-controlled or explicitly selected by the user before build planning becomes specific.

DOCTRINE:
This document may list candidate build target routes and selected-for-alignment routes but does not automatically approve build planning or implementation execution.

DOCTRINE:
A candidate target becomes selected only when a source-controlled route or explicit user instruction identifies it as the target for alignment, build planning, or implementation.

DOCTRINE:
Implementation execution remains separate from target selection.

---

SECTION_ID: BUILD_TARGET_STATE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- BUILD_TARGET_APPROVAL_STATE
- BUILD_TARGET_SELECTION_ROUTING

TARGET_STATE_DEF:
CANDIDATE_TARGET = A potential build target that may be considered but is not selected or approved.

TARGET_STATE_DEF:
SELECTED_FOR_ALIGNMENT = A target selected for source alignment, required reading, blocker review, and readiness summary only.

TARGET_STATE_DEF:
SELECTED_FOR_BUILD_PLANNING = A target explicitly approved for build-planning discussion.

TARGET_STATE_DEF:
SELECTED_FOR_IMPLEMENTATION = A target explicitly approved for implementation execution.

TARGET_STATE_DEF:
BLOCKED_TARGET = A target that lacks required source, routing, approval, or readiness prerequisites.

TARGET_STATE_DEF:
NO_APPROVED_TARGET = No current build target has been selected for build planning or implementation.

---

SECTION_ID: BUILD_TARGET_SELECTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_TARGET_SELECTION_ROUTING
- BUILD_TARGET_APPROVAL_STATE

TARGET_SELECTION_RULE:
Build targets must be selected by explicit user instruction or source-controlled route.

TARGET_SELECTION_RULE:
A target selected for alignment is not selected for build planning or implementation.

TARGET_SELECTION_RULE:
A target selected for build planning is not selected for implementation execution.

TARGET_SELECTION_RULE:
A target selected for implementation execution must identify explicit approval scope.

TARGET_SELECTION_RULE:
If target state is unclear, classify as `SELECTED_FOR_ALIGNMENT` at most.

RULE_TYPE: INVARIANT
RULE_ID: TARGET_SELECTION_SCOPE_MUST_BE_EXPLICIT
APPLIES_TO:
- BUILD_TARGET_SELECTION_ROUTING
- IMPLEMENTATION_CONTROL
STATEMENT: Build target selection must identify whether the target is selected for alignment, build planning, or implementation execution.
RATIONALE: Target ambiguity creates implementation drift.
ENFORCEMENT: If selection scope is unclear, stop at alignment.

---

SECTION_ID: CURRENT_BUILD_TARGET_ROUTE_INDEX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- BUILD_TARGET_ROUTING_INDEX
- BUILD_TARGET_APPROVAL_STATE

CURRENT_BUILD_TARGET_STATE:
STATE: SELECTED_FOR_ALIGNMENT
TARGET_ID: GOVERNANCE_INFRASTRUCTURE_HARDENING
RATIONALE: The repository has an active governance-infrastructure track for non-mutating governance orchestration, reporting, PR automation, PR_AUTO operator guidance, anti-drift tooling, and review-evidence hardening. This target is selected for source alignment and blocker review only; it does not approve runtime implementation, app work, schema work, deployment work, auto-fixing, auto-approval, or auto-merge.

SELECTED_TARGET_ROUTE:
TARGET_ID: GOVERNANCE_INFRASTRUCTURE_HARDENING
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align and harden repository governance infrastructure, including governance pipeline orchestration, governance reporting, changed-file-aware targeting, PR summary/dashboard evidence, PR_AUTO comment-command validation, one-input PR_AUTO workflow validation, anti-drift tooling, and governed repository operations.
REQUIRED_SOURCE_READS:
- README.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-005_GOVERNANCE_REPORTING_AND_PR_AUTOMATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-006_PR_AUTO_COMMENT_COMMAND_OPERATOR_GUIDE.md
OUTPUT_LIMIT: Source alignment, governance-tooling review, validation evidence, and PR routing hardening only; no app/runtime/frontend/backend/schema/deployment implementation execution.

SELECTED_TARGET_ROUTE:
TARGET_ID: SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Temporarily align and repair source-read evidence integrity after B050 / PR #162 metadata evidence drift. This route points future repair work through B051 phases, exact source-read evidence requirements, later source-read verifier implementation, PR/governance review-flow wiring, B050 evidence correction or review-note backfill, permanent rule integration, and B051 transition out of ACTIVE control. Normal product-build prompts remain paused until the verifier exists and is wired into review flow unless the human explicitly overrides with a named emergency scope.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-051_SOURCE_READ_EVIDENCE_INTEGRITY_REPAIR_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
OUTPUT_LIMIT: Source-read evidence integrity repair alignment and phase-controlled repair work only; no product-build work, app/runtime/frontend/backend/schema/deployment implementation, tooling implementation before Phase 2 exact human invocation, tests, generated inventory commits, package/config/dependency changes, approval, merge, auto-approval, or auto-merge.

SELECTED_TARGET_ROUTE:
TARGET_ID: FIRST_PRODUCT_SOURCE_CONTROLLED_SKELETON_CONTRACT
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align the first product skeleton lane through source-controlled authorization before any implementation scaffold files, app runtime folders, schema, security rules, route guards, dashboard behavior, deployment configuration, production configuration, customer-data handling, or real integrations are created.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-010_FIRST_PRODUCT_SKELETON_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
OUTPUT_LIMIT: Source-only product skeleton authorization, approval-state clarification, validation evidence, and future handoff boundaries only; no implementation planning or execution without separate explicit approval.

SELECTED_TARGET_ROUTE:
TARGET_ID: FIRST_PRODUCT_NO_BUSINESS_LOGIC_PLACEHOLDER_SCAFFOLD
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align the future first product placeholder scaffold boundary through exact allowed paths and allowed artifact classes before any app scaffold files are created. This target remains limited to no-business-logic placeholder path authorization and does not approve build planning or implementation execution.
REQUIRED_SOURCE_READS:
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
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-010_FIRST_PRODUCT_SKELETON_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
OUTPUT_LIMIT: Source alignment, exact placeholder path boundary review, validation evidence, and approval-state clarification only; no product scaffold file creation without separate explicit human approval for the later scaffold PR.

CANDIDATE_TARGET_ROUTE:
TARGET_ID: RETRIEVAL_FIRST_MIGRATION_COMPLETION_VERIFICATION
TARGET_STATE: CANDIDATE_TARGET
TARGET_SUMMARY: Verify retrieval-first migration acceptance criteria after migrated domains, indexes, routes, maps, and README bootstrap are current.
REQUIRED_SOURCE_READS:
- README.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
OUTPUT_LIMIT: Alignment and verification only; no implementation execution.

CANDIDATE_TARGET_ROUTE:
TARGET_ID: README_BOOTSTRAP_PROTOCOL_ALIGNMENT
TARGET_STATE: CANDIDATE_TARGET
TARGET_SUMMARY: Align README bootstrap protocol to retrieval-first source-control paths and routing layer after migration.
REQUIRED_SOURCE_READS:
- README.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
OUTPUT_LIMIT: README/source-discovery update only; no implementation execution.

SELECTED_TARGET_ROUTE:
TARGET_ID: FIRST_RUNTIME_BUILD_TARGET_SELECTION
TARGET_STATE: SELECTED_FOR_BUILD_PLANNING
SELECTED_BUILD_INTENT_OPTION: BUILD_ROSTER_REP_STATUS
TARGET_SUMMARY: Select BUILD_ROSTER_REP_STATUS as the first runtime build target option for future build-planning consideration only after source review, while routing the future execution-scope approval boundary through ZPE-BUILD-016, routing future B016 governance history WATCH review-evidence acceptance through ZPE-BUILD-017, routing future B016 app artifact validation-routing clarification through ZPE-BUILD-018, routing post-B016 framework/package/runtime foundation approval-gap review through ZPE-BUILD-019, routing post-B019 framework/package/runtime-foundation artifact authorization boundary review through ZPE-BUILD-020, routing post-B020 runtime-foundation artifact route-definition placeholder review through ZPE-BUILD-021, routing post-B021 exact-value readiness checkpoint review through ZPE-BUILD-022, routing runtime foundation value authorization through ZPE-BUILD-023, routing runtime foundation artifact scope authorization through ZPE-BUILD-024, routing lifecycle 002 static TypeScript representation scope through ZPE-BUILD-027, routing B027 app-artifact warning acceptance review through ZPE-BUILD-028, routing post-B027 batched static read-model implementation scope through ZPE-BUILD-029, routing post-B029 read-only UI/display scope through ZPE-BUILD-030, routing post-B030 static read-only prototype app surface scope through ZPE-BUILD-031, routing post-B031 static synthetic roster/rep prototype data and projection expansion scope through ZPE-BUILD-032, routing post-B032 static synthetic rep performance snapshot prototype scope through ZPE-BUILD-033, routing architecture-guided product implementation feedback loop interpretation through ZPE-BUILD-034, routing first persisted rep and goal foundation scope through ZPE-BUILD-035, and preserving implementation execution without later exact human invocation, artifact creation in the current source-only run, app/src mutation outside later-approved B024/B027/B029/B030/B031/B032/B033 paths or future source-authorized tranches, client-side presentation state, package contents, lockfile contents, dependency installation, dependency folders, dependency version selection, package-manager behavior, build-tool behavior, TypeScript/bundler behavior, executable test infrastructure, schema, auth, deployment, integrations, broad UI redesign, navigation expansion beyond the exact route/link surface, customer-data handling, real/production/seed/migration/CRM/Allstate/financial/compensation data, official formulas, business logic, workflow logic, mutation logic, synchronization logic, recalculation logic, compensation logic, scoring logic, ranking logic, leaderboard logic, generated artifact commits, governance tooling changes, B035 implementation without later exact human invocation, auto-approval, auto-merge, and merge approval as blocked without separate exact human approval and human review.
REQUIRED_SOURCE_READS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-014_FIRST_RUNTIME_BUILD_TARGET_SELECTION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-015_BUILD_ROSTER_REP_STATUS_IMPLEMENTATION_PLANNING_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-016_BUILD_ROSTER_REP_STATUS_EXECUTION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-017_B016_GOVERNANCE_HISTORY_WATCH_ACCEPTANCE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-018_B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-019_POST_B016_FRAMEWORK_PACKAGE_RUNTIME_AUTHORIZATION_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-020_POST_B019_FRAMEWORK_PACKAGE_RUNTIME_FOUNDATION_ARTIFACT_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-021_POST_B020_RUNTIME_FOUNDATION_ARTIFACT_ROUTE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-022_POST_B021_EXACT_VALUE_READINESS_CHECKPOINT_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-023_RUNTIME_FOUNDATION_VALUE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-024_RUNTIME_FOUNDATION_ARTIFACT_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-027_LIFECYCLE_002_STATIC_TYPESCRIPT_REPRESENTATION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-028_B027_APP_ARTIFACT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-029_ROSTER_REP_STATUS_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-030_ROSTER_REP_STATUS_READ_ONLY_UI_DISPLAY_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-031_ROSTER_REP_STATUS_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-032_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-033_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
OUTPUT_LIMIT: Target-selection authorization, future build-planning consideration, source-read alignment, blocker review, validation evidence, and human review handoff only; no implementation planning execution or implementation execution without separate exact human approval.

SELECTED_TARGET_ROUTE:
TARGET_ID: FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align the future first persisted product-foundation tranche through ZPE-BUILD-035 only as source-routed future implementation scope. The target may be implemented only after later exact human invocation and current source verification; B035 itself does not authorize current-run implementation, app artifacts, Firestore/schema/API/auth, activity tracking, dashboards, formulas, scoring, compensation, CRM/Allstate integration, generated artifacts, implementation prompt creation, approval, or merge.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when adjacent metric or activity concern appears as blocked scope.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula, projection, pace, or what-it-takes concern appears as blocked scope.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when dashboard or shared output concern appears as blocked scope.
OUTPUT_LIMIT: Source alignment, future scope boundary review, blocker review, validation evidence, B034 learning-loop handoff, and human review handoff only; no implementation execution without later exact human invocation.

SELECTED_TARGET_ROUTE:
TARGET_ID: POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align post-B035 local persisted foundation learning and next-authority routing through ZPE-BUILD-036 only as a source-routed review and routing target. The target may classify PR #147 localStorage evidence, production persistence gaps, backend/API/schema gaps, auth/security/write-authority gaps, official goal mutation authority gaps, private planning visibility gaps, and activity/dashboard/formula/output expansion blockers, but it does not authorize implementation planning, implementation execution, app artifacts, Firestore/schema/API/auth/security work, generated artifacts, approval, merge, or auto-merge.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when activity/dashboard expansion concern appears as blocked scope.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula, projection, pace, or what-it-takes concern appears as blocked scope.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when dashboard or shared output concern appears as blocked scope.
OUTPUT_LIMIT: Source alignment, PR #147 evidence classification, source-gap classification, next-authority routing, blocker review, validation evidence, and human review handoff only; no implementation planning or implementation execution.

SELECTED_TARGET_ROUTE:
TARGET_ID: POST_B036_PRODUCTION_AUTHORITY_BOUNDARY
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align the post-B036 production authority boundary through ZPE-BUILD-037 only as a source-routed gap-grouping and fail-closed routing target. The target may route production persistence, write authority/auth-security, backend/API/schema, official goal mutation workflow, private planning visibility and consumption, and continued downstream expansion blockers to future source targets, but it does not define those detailed sub-boundaries or authorize implementation planning, implementation execution, app artifacts, Firestore/schema/API/auth/security work, generated artifacts, approval, merge, or auto-merge.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-037_POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when activity/dashboard expansion concern appears as blocked scope.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula, projection, pace, or what-it-takes concern appears as blocked scope.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when dashboard, shared output, or private planning consumption concern appears as blocked scope.
OUTPUT_LIMIT: Source alignment, production authority boundary review, fail-closed source-gap classification, blocker review, validation evidence, and human review handoff only; no implementation planning or implementation execution.

SELECTED_TARGET_ROUTE:
TARGET_ID: PRODUCTION_PERSISTENCE_BOUNDARY
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align the production persistence boundary through ZPE-BUILD-038 only as a source-routed persistence-boundary and blocker-classification target. The target may define production persistence as a future architecture concern, preserve B035 local/browser-only persistence as evidence only, identify unanswered source questions, route write authority/auth-security, backend/API/schema, official goal mutation workflow, and private planning visibility or consumption to future source targets, and keep downstream expansion blocked, but it does not authorize implementation planning, implementation execution, app artifacts, provider selection, Firestore/schema/API/auth/security work, generated artifacts, approval, merge, or auto-merge.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-037_POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
OUTPUT_LIMIT: Source alignment, production persistence boundary review, local-versus-production separation, source-question routing, blocker review, validation evidence, and human review handoff only; no implementation planning or implementation execution.

SELECTED_TARGET_ROUTE:
TARGET_ID: BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align build-mode cadence and doctrine budget through ZPE-BUILD-039 only as a source-routed cadence, budget, and post-B041 default-next-action target. The target may define the final three planned pre-build-mode source PR slots, the post-B041 doctrine exception rule, the source blocker burden, timeline violation stop condition, no speculative doctrine rule, build-review-adjust loop, protected boundary preservation, and local/prototype/non-production build allowance, but it does not authorize implementation planning, implementation execution, app artifacts, first build tranche details, B040 creation, B041 creation, provider selection, Firestore/schema/API/auth/security work, generated artifacts, approval, merge, or auto-merge.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-037_POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
OUTPUT_LIMIT: Source alignment, build-mode cadence review, doctrine-budget review, source blocker burden review, timeline violation classification, protected boundary review, validation evidence, and human review handoff only; no implementation planning or implementation execution.

SELECTED_TARGET_ROUTE:
TARGET_ID: MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY
TARGET_STATE: SELECTED_FOR_ALIGNMENT
TARGET_SUMMARY: Align minimal MVP authority compression through ZPE-BUILD-040 only as a source-routed compression-boundary and B041 handoff target. The target may define local/prototype user/rep context allowance, local/prototype goal/planning allowance, local/prototype activity display allowance, local/prototype calculation display assistance allowance, local/browser-only persistence containment, visibility/sharing containment, B039 timeline preservation, B041 handoff rules, protected boundary preservation, current source-only containment, and non-authorization rules, but it does not authorize implementation planning, implementation execution, app artifacts, B041 creation, implementation prompt creation, provider selection, Firestore/schema/API/auth/security work, generated artifacts, tests, approval, merge, or auto-merge.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-035_FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-036_POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-037_POST_B036_PRODUCTION_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-040_MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
OUTPUT_LIMIT: Source alignment, minimal MVP authority compression review, local/prototype containment review, B041 handoff review, protected boundary review, validation evidence, and human review handoff only; no implementation planning or implementation execution.

SELECTED_TARGET_ROUTE:
TARGET_ID: FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE
TARGET_STATE: SELECTED_FOR_IMPLEMENTATION
ACTIVATION_CONDITION: AFTER_B041_MERGE_AND_EXACT_HUMAN_INVOCATION
TARGET_SUMMARY: Route the first build-mode implementation tranche through ZPE-BUILD-041. The target is a contained local/prototype rep-facing daily action surface for B042 inside exact approved app surface paths and artifact classes. It may improve the existing roster/rep status prototype into a clearer "what do I do today?" surface with selected local rep context, local goal or planning target context, today-focused guidance, current-state-to-target gap display, simple display-assistance values, and visible non-production labels, but it does not authorize current B041 app artifacts, production persistence, Firestore/provider selection, schema/API/backend/auth/security/deployment work, package/config/dependency changes, generated artifacts, tests, official formulas, official activity tracking, shared dashboards, reports, exports, scoring, ranking, leaderboard, compensation, CRM/Allstate integration, production ingestion, approval, merge, or auto-merge.
REQUIRED_SOURCE_READS:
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
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-039_BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-040_MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
OUTPUT_LIMIT: After B041 merge and exact human invocation, B042 local/prototype implementation only inside ZPE-BUILD-041 path and artifact-class containment; current B041 work remains source-only.

---

SECTION_ID: BUILD_TARGET_REQUIRED_READING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_TARGET_SOURCE_READ_ROUTING
- BUILD_PLANNING

READING_RULE:
Every selected build target must identify required source reads before planning.

READING_RULE:
Selected-for-alignment targets must identify required source reads before source-alignment work proceeds.

READING_RULE:
Runtime implementation targets must read directly owning domain sources and dependency maps.

READING_RULE:
Permission-sensitive targets must read authorization and authority-lane routes.

READING_RULE:
Behavior-sensitive targets must read behavior-topic routes and owning domain docs.

READING_RULE:
Data freshness, recalculation, or propagation targets must read truth and synchronization source.

READING_RULE:
Calculation targets must read computation source.

READING_RULE:
Exception-sensitive targets must read exception source.

RULE_TYPE: REQUIREMENT
RULE_ID: TARGET_ROUTE_REQUIRES_READ_SET
APPLIES_TO:
- BUILD_TARGET_ROUTING
- BUILD_PLANNING
STATEMENT: A selected build target must identify a source-read set before build planning proceeds.
RATIONALE: Target planning without required reads causes drift.
ENFORCEMENT: Missing read set blocks detailed planning.

---

SECTION_ID: BUILD_TARGET_BLOCKER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_TARGET_BLOCKERS
- IMPLEMENTATION_CONTROL

BLOCKER_RULE:
No approved target blocks detailed build planning.

BLOCKER_RULE:
A target selected for alignment blocks detailed implementation planning until explicitly promoted to build-planning scope.

BLOCKER_RULE:
No implementation approval blocks execution.

BLOCKER_RULE:
Missing required source reads block target-specific planning.

BLOCKER_RULE:
Missing or stale repository routing blocks target-specific planning.

BLOCKER_RULE:
Superseded source cannot approve a build target.

BLOCKER_RULE:
Candidate targets cannot be treated as selected targets.

---

SECTION_ID: NO_APPROVED_TARGET_BEHAVIOR_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NO_APPROVED_TARGET_BEHAVIOR
- BUILD_PLANNING

NO_APPROVED_TARGET_RULE:
When current state is `NO_APPROVED_TARGET`, respond with readiness state, candidate target routes, blockers, and approval needed.

NO_APPROVED_TARGET_RULE:
Do not produce detailed schema, code, deployment, or implementation steps under `NO_APPROVED_TARGET`.

NO_APPROVED_TARGET_RULE:
Do not infer first runtime implementation target from memory or preference.

RULE_TYPE: INVARIANT
RULE_ID: NO_APPROVED_TARGET_LIMITS_RESPONSE
APPLIES_TO:
- BUILD_PLANNING
- AI_RESPONSES
STATEMENT: When no build target is approved, AI systems must limit responses to readiness alignment and candidate target selection.
RATIONALE: Targetless build planning creates implementation drift.
ENFORCEMENT: Require explicit target selection before detailed planning.

---

SECTION_ID: SELECTED_FOR_ALIGNMENT_BEHAVIOR_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_TARGET_APPROVAL_STATE
- BUILD_PLANNING
- IMPLEMENTATION_CONTROL

SELECTED_FOR_ALIGNMENT_RULE:
When current state is `SELECTED_FOR_ALIGNMENT`, respond with the selected alignment target, required source reads, current blockers, and the approval needed before build planning or implementation execution.

SELECTED_FOR_ALIGNMENT_RULE:
A selected-for-alignment target may support source-routing updates, governance review, and validation-evidence hardening within its output limit.

SELECTED_FOR_ALIGNMENT_RULE:
A selected-for-alignment target must not be treated as approval for schema design, application implementation, deployment planning, runtime code changes, auto-fixing, auto-approval, or auto-merge.

RULE_TYPE: INVARIANT
RULE_ID: SELECTED_FOR_ALIGNMENT_LIMITS_RESPONSE
APPLIES_TO:
- BUILD_PLANNING
- AI_RESPONSES
- IMPLEMENTATION_CONTROL
STATEMENT: When a target is selected for alignment only, AI systems must limit responses to source alignment, blocker review, validation evidence, and approval-state clarification unless the user explicitly approves build planning or implementation execution.
RATIONALE: Alignment selection should make repository governance work routable without collapsing into implementation authority.
ENFORCEMENT: Require explicit build-planning or implementation approval before producing detailed implementation plans or execution steps.

---

SECTION_ID: BUILD_TARGET_ROUTING_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- BUILD_TARGET_ROUTING_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines build target states.
- The document defines target selection rules.
- The document declares the current target state.
- The document provides selected-for-alignment and candidate target routes without approving implementation.
- The document routes the first product source-controlled skeleton contract as selected for alignment only.
- The document routes the first product no-business-logic placeholder scaffold as selected for alignment only.
- The document routes FIRST_RUNTIME_BUILD_TARGET_SELECTION as selected for build-planning consideration only.
- The document identifies BUILD_ROSTER_REP_STATUS as the selected first runtime build intent option.
- The document routes BUILD_ROSTER_REP_STATUS implementation-planning boundary review through ZPE-BUILD-015.
- The document routes BUILD_ROSTER_REP_STATUS execution-scope authorization review through ZPE-BUILD-016.
- The document routes B016 governance history WATCH review-evidence acceptance through ZPE-BUILD-017.
- The document routes B016 app artifact validation-routing clarification through ZPE-BUILD-018.
- The document routes post-B016 framework/package/runtime foundation authorization boundary review through ZPE-BUILD-019.
- The document routes post-B019 framework/package/runtime-foundation artifact authorization boundary review through ZPE-BUILD-020.
- The document routes post-B020 runtime-foundation artifact route-definition placeholder review through ZPE-BUILD-021.
- The document routes post-B021 exact-value readiness checkpoint review through ZPE-BUILD-022.
- The document routes runtime foundation value authorization review through ZPE-BUILD-023.
- The document routes runtime foundation artifact scope authorization review through ZPE-BUILD-024.
- The document routes lifecycle 002 static TypeScript representation scope authorization review through ZPE-BUILD-027.
- The document routes B027 app-artifact warning acceptance review through ZPE-BUILD-028.
- The document routes post-B027 batched static read-model implementation scope review through ZPE-BUILD-029.
- The document routes post-B029 read-only UI display scope review through ZPE-BUILD-030.
- The document routes post-B030 static read-only prototype app surface scope review through ZPE-BUILD-031.
- The document routes post-B031 static synthetic roster/rep prototype data and projection expansion scope review through ZPE-BUILD-032.
- The document routes post-B032 static synthetic rep performance snapshot prototype scope review through ZPE-BUILD-033.
- The document routes architecture-guided product implementation feedback loop interpretation through ZPE-BUILD-034.
- The document routes first persisted rep and goal foundation scope review through ZPE-BUILD-035.
- The document routes FIRST_PERSISTED_REP_AND_GOAL_FOUNDATION as selected for alignment only.
- The document routes post-B035 local persisted foundation learning and next authority routing through ZPE-BUILD-036.
- The document routes POST_B035_LOCAL_PERSISTED_FOUNDATION_LEARNING_AND_NEXT_AUTHORITY_ROUTING as selected for alignment only.
- The document routes post-B036 production authority boundary through ZPE-BUILD-037.
- The document routes POST_B036_PRODUCTION_AUTHORITY_BOUNDARY as selected for alignment only.
- The document routes production persistence boundary through ZPE-BUILD-038.
- The document routes PRODUCTION_PERSISTENCE_BOUNDARY as selected for alignment only.
- The document routes build mode cadence and doctrine budget through ZPE-BUILD-039.
- The document routes BUILD_MODE_CADENCE_AND_DOCTRINE_BUDGET as selected for alignment only.
- The document routes minimal MVP authority compression boundary through ZPE-BUILD-040.
- The document routes MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY as selected for alignment only.
- The document routes first build tranche authorization through ZPE-BUILD-041.
- The document routes FIRST_BUILD_MODE_REP_DAILY_ACTION_SURFACE as selected for implementation with activation conditioned on B041 merge and exact human invocation.
- The document routes source-read evidence integrity repair through ZPE-BUILD-051 as selected for alignment only.
- The document preserves the B051 temporary product-build prompt pause until verifier and review-flow wiring exist or the human explicitly overrides with a named emergency scope.
- The document defines required reading rules.
- The document defines blockers.
- The document defines no-approved-target behavior.
- The document defines selected-for-alignment behavior.
- The document does not define schema, code, deployment, runtime tasks, or execution steps.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- BUILD_TARGET_ROUTING_INDEX
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: BUILD_TARGET_ROUTE_DOES_NOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- BUILD_TARGET_ROUTING
- IMPLEMENTATION_CONTROL
STATEMENT: Build target routing identifies candidate and selected target state but does not authorize implementation execution.
RATIONALE: Target routing and implementation approval are separate controls.
ENFORCEMENT: Require explicit implementation approval before execution.
