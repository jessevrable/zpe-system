DOC_ID: ZPE-BUILD-010
DOC_TITLE: First Product Skeleton Authorization Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-06
LAST_UPDATED: 2026-06-06
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- FIRST_PRODUCT_SKELETON_AUTHORIZATION
- PRODUCT_SKELETON_ARTIFACT_BOUNDARY
- PRODUCT_SKELETON_APPROVAL_GATE
- PRODUCT_SKELETON_VALIDATION_GATE

OWNS:
- FIRST_PRODUCT_SKELETON_AUTHORIZATION_PURPOSE
- CURRENT_DOCTRINE_FINDING
- FIRST_PRODUCT_SKELETON_TARGET
- FUTURE_SKELETON_ARTIFACT_BOUNDARIES
- EXPLICITLY_PROHIBITED_SKELETON_WORK
- REQUIRED_SOURCE_READ_SET
- APPROVAL_BOUNDARY_RULES
- VALIDATION_AND_GOVERNANCE_RULES
- FUTURE_PR_HANDOFF_RULES
- FIRST_PRODUCT_SKELETON_AUTHORIZATION_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- BUILD_TARGET_STATE_DEFINITIONS
- APPLICATION_RUNTIME_BEHAVIOR
- APPLICATION_WORKFLOW_BEHAVIOR
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- AUTHENTICATION_IMPLEMENTATION
- ROUTE_GUARD_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- DASHBOARD_BEHAVIOR
- DEPLOYMENT_CONFIGURATION
- PRODUCTION_CONFIGURATION
- REAL_INTEGRATIONS
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION
- MERGE_APPROVAL

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-004
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-008

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-009_RAPID_ARCHITECTURE_SOURCE_EXPANSION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- FIRST_PRODUCT_SKELETON
- PRODUCT_SKELETON_AUTHORIZATION
- SOURCE_ONLY_AUTHORIZATION
- IMPLEMENTATION_GATING
- DRIFT_CONTROL

---

SECTION_ID: FIRST_PRODUCT_SKELETON_AUTHORIZATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- FIRST_PRODUCT_SKELETON_AUTHORIZATION
- PRODUCT_SKELETON_TARGET_ALIGNMENT

STATEMENT:
ZPE-BUILD-010 defines the narrow first product skeleton authorization lane after current repository doctrine review, so future AI sessions can identify the first permitted skeleton target, the source-only artifact boundary, the required read set, the prohibited implementation work, the governance checks, and the human approval boundary before any product scaffold work is attempted.

DOCTRINE:
This contract is a source-governance authorization contract, not an implementation PR, build plan, app scaffold, schema design, deployment plan, dashboard definition, route-guard definition, or production configuration.

DOCTRINE:
Current ACTIVE repository doctrine does not already authorize creation of actual product scaffold files, app runtime files, frontend files, backend files, schema files, security rules, deployment configuration, route guards, dashboards, real integrations, or customer-data handling.

RULE_TYPE: INVARIANT
RULE_ID: FIRST_PRODUCT_SKELETON_AUTHORIZATION_IS_SOURCE_ONLY
APPLIES_TO:
- FIRST_PRODUCT_SKELETON_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: This contract authorizes a source-controlled first product skeleton lane only; it does not authorize implementation execution.
RATIONALE: Current repository doctrine separates source authorization, build planning, implementation readiness, and execution approval.
ENFORCEMENT: Stop before creating app scaffold files, runtime code, schema, security rules, deployment configuration, route guards, dashboards, production configuration, real integrations, or customer-data handling unless a later ACTIVE source and explicit human approval authorize that exact scope.

---

SECTION_ID: CURRENT_DOCTRINE_FINDING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SKELETON_TARGET_ALIGNMENT
- IMPLEMENTATION_GATING

FINDING:
Current doctrine supports source-definition work, build-readiness routing, readiness evaluation, target alignment, and approval-state clarification.

FINDING:
Current doctrine does not support actual product scaffold execution without a later explicit approval scope.

FINDING:
Application boundary source defines app source placement, app runtime boundaries, frontend authority limits, official state boundaries, optimistic state boundaries, and implementation approval boundaries, but it does not define or approve implementation files.

FINDING:
Build target routing currently permits target alignment and source-routing updates, but candidate or alignment targets are not build-planning approval and are not implementation execution approval.

DECISION:
The first build-facing PR after this authorization should remain source-controlled unless a later human request explicitly approves implementation execution for a defined first skeleton target scope.

RULE_TYPE: REQUIREMENT
RULE_ID: CURRENT_DOCTRINE_DOES_NOT_AUTHORIZE_APP_SCAFFOLD
APPLIES_TO:
- PRODUCT_SKELETON_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: In the current source state, a minimal no-business-logic app scaffold is not already authorized.
RATIONALE: The repository contains app boundary and runtime boundary doctrine, but those sources explicitly exclude frontend implementation, backend implementation, schema, security rules, deployment, route guards, dashboards, and implementation execution.
ENFORCEMENT: Treat any request to create product scaffold files as blocked until explicit implementation execution approval names the target, artifact boundary, and allowed paths.

---

SECTION_ID: FIRST_PRODUCT_SKELETON_TARGET
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SKELETON_TARGET_ALIGNMENT
- BUILD_TARGET_APPROVAL_STATE

TARGET_ID:
FIRST_PRODUCT_SOURCE_CONTROLLED_SKELETON_CONTRACT

TARGET_STATE:
SELECTED_FOR_ALIGNMENT

TARGET_KIND:
SOURCE_CONTROLLED_SKELETON_CONTRACT

TARGET_SUMMARY:
Define the first product skeleton lane as a source-controlled contract that identifies allowed future scaffold boundaries, required reads, prohibited work, validation gates, generated-artifact containment, and approval boundaries before any implementation scaffold files are created, while not approving implementation execution.

TARGET_OUTPUT_LIMIT:
Source contract, routing updates, validation evidence, PR review evidence, and approval-state clarification only.

TARGET_DOES_NOT_AUTHORIZE:
- actual app scaffold files
- runtime implementation folders
- frontend code
- backend code
- database schema
- security rules
- authentication
- route guards
- dashboards
- deployment configuration
- production configuration
- customer-data handling
- real integrations
- implementation execution

RULE_TYPE: REQUIREMENT
RULE_ID: FIRST_PRODUCT_TARGET_STATE_ALIGNMENT_ONLY
APPLIES_TO:
- BUILD_TARGET_ROUTING
- PRODUCT_SKELETON_AUTHORIZATION
STATEMENT: The first product skeleton target is selected for alignment only and must not be treated as selected for build planning or selected for implementation.
RATIONALE: Current doctrine permits source alignment but requires separate explicit approval before planning or execution.
ENFORCEMENT: Future AI sessions must report the target state as `SELECTED_FOR_ALIGNMENT` and must not report the scope as promoted unless a later ACTIVE source and explicit human approval promote the scope.

---

SECTION_ID: FUTURE_SKELETON_ARTIFACT_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SKELETON_ARTIFACT_BOUNDARY
- FUTURE_PR_HANDOFF

FUTURE_SOURCE_ONLY_SKELETON_PR_MAY_CREATE:
- one narrow build-readiness source contract under `20-build-readiness/` if the future PR needs a separate skeleton handoff packet
- required updates to `20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md`
- required updates to `20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md`
- required updates to `01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md`
- required updates to `03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md` only when build-readiness dependency routing changes

FUTURE_SOURCE_ONLY_SKELETON_PR_MUST_NOT_CREATE:
- implementation top-level folders
- app runtime folders
- frontend source folders
- backend source folders
- package manifests
- dependency lockfiles
- database schema files
- security rule files
- deployment files
- production configuration
- generated governance artifacts intended for commit

FUTURE_IMPLEMENTATION_SCAFFOLD_PR_MAY_CREATE:
- no implementation files under this contract alone

FUTURE_IMPLEMENTATION_SCAFFOLD_PATH_RULE:
Before any implementation scaffold PR creates product files or folders, a later ACTIVE source or explicit operator approval must name the exact repository paths, artifact classes, no-business-logic limits, validation commands, and generated-artifact containment rule for that PR.

RULE_TYPE: INVARIANT
RULE_ID: NO_IMPLEMENTATION_FILES_FROM_SOURCE_ONLY_SKELETON
APPLIES_TO:
- PRODUCT_SKELETON_ARTIFACT_BOUNDARY
- FUTURE_PR_HANDOFF
STATEMENT: A source-only skeleton PR must not create implementation files or implementation folders.
RATIONALE: Source-controlled authorization and implementation execution are separate repository operations.
ENFORCEMENT: If implementation files appear in a source-only skeleton PR, stop and report changed-file containment failure.

---

SECTION_ID: EXPLICITLY_PROHIBITED_SKELETON_WORK
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SKELETON_ARTIFACT_BOUNDARY
- IMPLEMENTATION_CONTROL

PROHIBITED_WORK:
- defining actual frontend implementation
- defining actual backend implementation
- defining Firestore or database schema
- defining Firebase or security rules
- defining authentication behavior
- defining route guards
- defining deployment steps
- defining production configuration
- defining UI layout
- defining dashboard behavior
- defining customer data storage
- defining real integrations
- creating business logic
- creating product implementation tasks
- creating a large implementation plan
- committing generated governance artifacts without explicit artifact-scope approval
- treating validation success as approval
- treating PR creation as approval
- authorizing Codex or any AI agent to merge

NO_BUSINESS_LOGIC_RULE:
Future skeleton authorization must preserve a no-business-logic boundary until implementation execution is explicitly approved.

NO_CUSTOMER_DATA_RULE:
Future skeleton authorization must not create customer-data collection, storage, processing, display, import, export, or retention behavior.

RULE_TYPE: ANTI_PATTERN
RULE_ID: SKELETON_AUTHORIZATION_AS_IMPLEMENTATION_BACKDOOR
APPLIES_TO:
- PRODUCT_SKELETON_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: Using skeleton authorization to smuggle schema, auth, route guards, dashboards, production config, integrations, customer data, or business logic into source or code is prohibited.
RATIONALE: Skeleton work is a control lane; it must not become hidden implementation.
ENFORCEMENT: Convert implementation detail into an explicit blocker or later approval requirement instead of adding it to the source-only skeleton lane.

---

SECTION_ID: REQUIRED_SOURCE_READ_SET
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- PRODUCT_SKELETON_APPROVAL_GATE
- PRODUCT_SKELETON_VALIDATION_GATE

REQUIRED_READS_BEFORE_FUTURE_SOURCE_ONLY_SKELETON_PR:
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
- 20-build-readiness/ZPE-BUILD-010_FIRST_PRODUCT_SKELETON_AUTHORIZATION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

REQUIRED_READS_BEFORE_ANY_FUTURE_IMPLEMENTATION_SCAFFOLD_REQUEST:
- all REQUIRED_READS_BEFORE_FUTURE_SOURCE_ONLY_SKELETON_PR
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- any directly owning domain indexes and contracts for the proposed scaffold scope
- any behavior-topic, authority-lane, dependency-map, or build-target route surfaced by the proposed implementation scaffold scope

READ_SET_RULE:
The future read set must be expanded when the proposed scaffold touches app runtime state, shared visibility, authority, workflow, truth, synchronization, computation, output, exception, lifecycle, time, goals, or activity concerns.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_SKELETON_REQUIRES_SOURCE_READ_SET
APPLIES_TO:
- FUTURE_PR_HANDOFF
- PRODUCT_SKELETON_APPROVAL_GATE
STATEMENT: Future skeleton work must read this contract and the required source set before claiming readiness, planning, or execution authority.
RATIONALE: Skeleton work sits at the boundary between source definition and implementation and must remain repo-first.
ENFORCEMENT: Missing reads block future skeleton planning or implementation execution.

---

SECTION_ID: APPROVAL_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SKELETON_APPROVAL_GATE
- IMPLEMENTATION_CONTROL

APPROVAL_REQUIRED_BEFORE_FUTURE_BUILD_PLANNING:
Explicit human approval for build-planning discussion of a defined target scope.

APPROVAL_REQUIRED_BEFORE_IMPLEMENTATION_EXECUTION:
Explicit human approval for implementation execution of a defined target scope, exact allowed artifact boundary, and exact allowed repository paths.

APPROVAL_REQUIRED_BEFORE_APP_SCAFFOLD_FILES:
Explicit human approval that names the future app scaffold as implementation execution or an otherwise source-approved artifact class.

APPROVAL_REQUIRED_BEFORE_MERGE:
Human PR review and merge approval.

APPROVAL_NOT_CREATED_BY:
- source existence
- this contract
- target alignment state
- readiness evidence
- governance workflow success
- source validation success
- clean `git diff --check`
- PR creation
- AI statement of completion

RULE_TYPE: INVARIANT
RULE_ID: HUMAN_APPROVAL_REQUIRED_BEFORE_SKELETON_EXECUTION
APPLIES_TO:
- PRODUCT_SKELETON_APPROVAL_GATE
- IMPLEMENTATION_CONTROL
STATEMENT: Human approval remains required before build planning, implementation execution, PR merge, or source promotion.
RATIONALE: Repository doctrine separates evidence, readiness, approval, execution, and merge.
ENFORCEMENT: Do not auto-approve, self-approve, auto-merge, or convert validation success into execution authority.

---

SECTION_ID: VALIDATION_AND_GOVERNANCE_RULES
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- PRODUCT_SKELETON_VALIDATION_GATE
- GOVERNANCE_VALIDATION

VALIDATION_REQUIRED_BEFORE_PR:
- validate every new or modified non-index source document with `python tools/zpe_validate_source.py <path>`
- run `python tools/zpe_source_complexity_review.py --print`
- run `python tools/zpe_governance_pipeline.py --target <primary-source-doc> --change-summary "<summary>" --change-type SOURCE_CREATION --fail-on-warning`
- run `git diff --check`
- read changed files back before commit or PR
- confirm changed-file containment
- confirm generated governance artifacts are not committed unless explicitly approved
- confirm no implementation files were created
- confirm no app scaffold files were created
- confirm source complexity actionable surfaces are zero or stop and report the exact blocker
- confirm governance aggregate status and warning-gated surfaces

GENERATED_ARTIFACT_CONTAINMENT_RULE:
Generated governance artifacts under `80-generated-inventory/` are evidence only and must be restored or removed before commit unless explicit artifact-scope approval exists for the current PR.

RULE_TYPE: REQUIREMENT
RULE_ID: FIRST_PRODUCT_SKELETON_REQUIRES_WARNING_GATED_GOVERNANCE
APPLIES_TO:
- PRODUCT_SKELETON_VALIDATION_GATE
- PULL_REQUEST_REVIEW
STATEMENT: First product skeleton authorization work must pass source validation, source complexity review, warning-gated governance, changed-file containment, generated-artifact containment, and diff whitespace checks before PR creation.
RATIONALE: First product skeleton routing is a high-risk transition point from doctrine into future build work.
ENFORCEMENT: If validation is blocked or warning-gated without an ACTIVE acceptance rule for the exact scope, stop and report instead of opening the PR.

---

SECTION_ID: FUTURE_PR_HANDOFF_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PR_HANDOFF
- PRODUCT_SKELETON_ARTIFACT_BOUNDARY

HANDOFF_RULE:
The next PR in this lane must restate whether it is source-only or implementation execution.

HANDOFF_RULE:
The next PR in this lane must name the target ID, target state, exact approved artifact boundary, required reads completed, changed-file containment, generated-artifact containment, validation commands, and human approval still required, and must not treat those items as implementation approval.

HANDOFF_RULE:
If the next PR is source-only, it must not create app scaffold files.

HANDOFF_RULE:
If the next PR requests implementation scaffold execution, it must stop before editing until explicit human approval names the exact implementation scope and paths.

HANDOFF_RULE:
If path authorization is absent, the correct output is a blocker report or source-routing update, not guessed folder creation.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_PRODUCT_SKELETON_PR_MUST_RESTATE_SCOPE
APPLIES_TO:
- FUTURE_PR_HANDOFF
- PULL_REQUEST_REVIEW
STATEMENT: Future product skeleton PRs must restate source-only versus implementation scope before editing.
RATIONALE: The first product skeleton lane is where source alignment can otherwise collapse into product implementation.
ENFORCEMENT: Ambiguous scope must be classified as source-only alignment at most.

---

SECTION_ID: FIRST_PRODUCT_SKELETON_AUTHORIZATION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- FIRST_PRODUCT_SKELETON_AUTHORIZATION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The contract identifies the first permitted product skeleton target.
- The contract sets target state no higher than `SELECTED_FOR_ALIGNMENT`.
- The contract states that a minimal no-business-logic app scaffold is not already authorized by current doctrine.
- The contract defines future source-only skeleton artifact boundaries.
- The contract states that no implementation files or folders are authorized by this contract alone.
- The contract lists explicitly prohibited work.
- The contract defines required source reads before future skeleton work.
- The contract preserves no-business-logic and no-customer-data boundaries.
- The contract preserves no-auth, no-security-rule, no-schema, no-deployment, no-integration, no-dashboard, no-route-guard, and no-production-config boundaries.
- The contract requires explicit approval before build planning.
- The contract requires explicit approval before implementation execution.
- The contract requires governance validation before PR.
- The contract preserves generated-artifact containment.
- The contract preserves human review and merge boundaries.
- The contract does not define frontend implementation.
- The contract does not define backend implementation.
- The contract does not define Firestore/database schema.
- The contract does not define security rules.
- The contract does not define route guards.
- The contract does not define deployment steps.
- The contract does not define UI layout.
- The contract does not define product dashboard behavior.
- The contract does not define customer data storage.
- The contract does not create implementation tasks or a large implementation plan.
- The contract does not authorize Codex or any AI agent to merge.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify the first permitted product skeleton lane as source-only alignment, name the exact approval gap before app scaffold execution, preserve required source reads and governance validation, and avoid treating workflow success or source authorization as implementation approval.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- FIRST_PRODUCT_SKELETON_AUTHORIZATION
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: FIRST_PRODUCT_SKELETON_LANE_STOPS_BEFORE_IMPLEMENTATION
APPLIES_TO:
- PRODUCT_SKELETON_AUTHORIZATION
- FUTURE_PR_HANDOFF
- IMPLEMENTATION_CONTROL
STATEMENT: The first product skeleton lane is not implementation approval and stops at source-controlled authorization, target alignment, required reads, validation gates, artifact boundaries, and approval-state clarification until explicit human implementation approval is granted for an exact scope.
RATIONALE: The repository must make the path toward product building durable without letting source work become hidden implementation execution.
ENFORCEMENT: Future sessions must report the approval gap and must not create implementation files when exact implementation approval is absent.
