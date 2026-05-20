DOC_ID: ZPE-BUILD-001
DOC_TITLE: Implementation Readiness and Sequence Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- IMPLEMENTATION_READINESS_INDEX
- BUILD_SEQUENCE_GATING
- IMPLEMENTATION_PLANNING_GATE
- IMPLEMENTATION_EXECUTION_GATE
- READINESS_STATE_ROUTING

OWNS:
- IMPLEMENTATION_READINESS_PURPOSE
- READINESS_STATE_DEFINITIONS
- IMPLEMENTATION_GATE_SEPARATION_RULES
- BUILD_SEQUENCE_GATING_RULES
- SOURCE_READINESS_CHECK_RULES
- READINESS_BLOCKER_RULES
- NO_BUILD_WITHOUT_TARGET_RULES
- IMPLEMENTATION_READINESS_ACCEPTANCE_CHECK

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
- BUILD_TARGET_SELECTION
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
- ZPE-BUILD-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- IMPLEMENTATION_READINESS
- BUILD_SEQUENCE
- IMPLEMENTATION_GATE
- READINESS_GATE
- BUILD_PLANNING
- DRIFT_CONTROL

---

SECTION_ID: IMPLEMENTATION_READINESS_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- IMPLEMENTATION_READINESS_INDEX
- BUILD_SEQUENCE_GATING

STATEMENT:
ZPE-BUILD-001 defines readiness-state vocabulary and gating rules for moving from source definition into build planning or implementation execution without confusing migrated architecture source with approved implementation work.

DOCTRINE:
Architecture-definition readiness, build-planning readiness, implementation readiness, and implementation-execution approval are separate states.

DOCTRINE:
Source migration completion does not equal build readiness.

DOCTRINE:
Build-readiness source may identify prerequisites, blockers, and required read paths without selecting a build target or authorizing implementation execution.

DOCTRINE:
Implementation execution requires explicit approval separate from source definition and build-readiness routing.

---

SECTION_ID: READINESS_STATE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- READINESS_STATE_ROUTING
- IMPLEMENTATION_GATE_SEPARATION

READINESS_DEF:
ARCHITECTURE_DEFINED = The relevant source documents exist and own the necessary architectural scope, but no build planning or implementation execution is approved by that fact alone.

READINESS_DEF:
BUILD_PLANNING_READY = The source set is sufficiently defined to discuss a build plan after explicit build-planning approval or when a source-controlled build target has been selected by the user.

READINESS_DEF:
IMPLEMENTATION_READY = The source set, target route, dependencies, blockers, and approval scope are defined enough that implementation execution can be requested explicitly.

READINESS_DEF:
IMPLEMENTATION_APPROVED = The user has explicitly approved implementation execution for a defined target scope.

READINESS_DEF:
BLOCKED_BY_SOURCE_GAP = A build or implementation target lacks required current source, routing, authority, behavior, schema, or readiness definition.

READINESS_DEF:
NO_APPROVED_BUILD_TARGET = No source-controlled build target has been selected or approved for planning.

---

SECTION_ID: IMPLEMENTATION_GATE_SEPARATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_PLANNING_GATE
- IMPLEMENTATION_EXECUTION_GATE

GATE_RULE:
Source definition approval does not authorize build planning.

GATE_RULE:
Build planning approval does not authorize implementation execution.

GATE_RULE:
Implementation execution approval must identify a target scope.

GATE_RULE:
A build-readiness index may route planning work but must not create implementation approval by itself.

GATE_RULE:
If approval scope is ambiguous, stop at alignment and name the approval gap.

RULE_TYPE: INVARIANT
RULE_ID: READINESS_DOES_NOT_AUTHORIZE_EXECUTION
APPLIES_TO:
- IMPLEMENTATION_READINESS_INDEX
- IMPLEMENTATION_CONTROL
STATEMENT: Readiness classification does not authorize implementation execution.
RATIONALE: Readiness and approval are separate controls.
ENFORCEMENT: Do not write code, design schema, create deployment steps, or execute implementation without explicit implementation approval.

---

SECTION_ID: BUILD_SEQUENCE_GATING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_SEQUENCE_GATING
- BUILD_PLANNING

SEQUENCE_RULE:
Before recommending a build sequence, read ZPE-BUILD-000 and ZPE-BUILD-002.

SEQUENCE_RULE:
A build sequence must be target-driven, not inferred from repository folder order.

SEQUENCE_RULE:
If no build target is selected, the correct output is an alignment summary and target-selection options, not an implementation plan.

SEQUENCE_RULE:
Build sequence recommendations must identify required source reads, blockers, and approval state.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_SEQUENCE_REQUIRES_TARGET_ROUTE
APPLIES_TO:
- BUILD_PLANNING
STATEMENT: Build sequence recommendations require a source-controlled build target route or an explicit user-selected target.
RATIONALE: Sequencing from intuition creates drift.
ENFORCEMENT: Without a target route or user-selected target, do not recommend a definitive build sequence.

---

SECTION_ID: SOURCE_READINESS_CHECK_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_READINESS_CHECKS
- BUILD_PLANNING

SOURCE_READINESS_CHECK:
Confirm source-control foundation is current.

SOURCE_READINESS_CHECK:
Confirm repository source index routes the target family.

SOURCE_READINESS_CHECK:
Confirm domain source index exists for the target domain when applicable.

SOURCE_READINESS_CHECK:
Confirm owning source documents are ACTIVE and not superseded.

SOURCE_READINESS_CHECK:
Confirm behavior-topic routes are current when behavior is affected.

SOURCE_READINESS_CHECK:
Confirm authority-lane routes are current when authority is affected.

SOURCE_READINESS_CHECK:
Confirm dependency maps are current when source relationships affect the target.

SOURCE_READINESS_CHECK:
Confirm no obsolete active old-path source controls the target scope.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_PLANNING_REQUIRES_SOURCE_READINESS_CHECK
APPLIES_TO:
- BUILD_PLANNING
- IMPLEMENTATION_CONTROL
STATEMENT: Build planning must identify relevant source-readiness checks before producing a plan.
RATIONALE: Plans built on stale or incomplete source create rework.
ENFORCEMENT: Missing source readiness must be named as a blocker or deferral.

---

SECTION_ID: READINESS_BLOCKER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- READINESS_BLOCKERS
- IMPLEMENTATION_CONTROL

BLOCKER_RULE:
Missing source route blocks source-controlled build planning unless the user explicitly specifies a target and accepts provisional planning limits.

BLOCKER_RULE:
Missing behavior route blocks behavior-sensitive build planning.

BLOCKER_RULE:
Missing authority route blocks permission-sensitive build planning.

BLOCKER_RULE:
Missing domain index blocks domain-specific implementation planning unless the owning source is otherwise explicitly identified.

BLOCKER_RULE:
Superseded or historical source cannot approve a build target.

BLOCKER_RULE:
Implementation execution is blocked until explicitly approved for a defined target.

---

SECTION_ID: NO_BUILD_WITHOUT_TARGET_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_PLANNING
- TARGET_SELECTION

NO_TARGET_RULE:
When no build target is selected, do not create a detailed implementation plan.

NO_TARGET_RULE:
When no build target is selected, identify available source-controlled target routes or ask for target selection only after providing current readiness state.

NO_TARGET_RULE:
The absence of a target should be treated as `NO_APPROVED_BUILD_TARGET`, not as permission to infer the next build.

RULE_TYPE: INVARIANT
RULE_ID: NO_TARGET_NO_IMPLEMENTATION_PLAN
APPLIES_TO:
- BUILD_PLANNING
- IMPLEMENTATION_CONTROL
STATEMENT: Without a source-controlled or user-selected build target, AI systems must not create a detailed implementation plan.
RATIONALE: Implementation planning must be intentional and target-bound.
ENFORCEMENT: Provide readiness state and target options instead of implementation details.

---

SECTION_ID: IMPLEMENTATION_READINESS_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- IMPLEMENTATION_READINESS_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines readiness-state vocabulary.
- The document separates architecture definition, build planning, implementation readiness, and implementation approval.
- The document defines build sequence gating rules.
- The document defines source-readiness checks.
- The document defines readiness blockers.
- The document blocks implementation plans without a selected target.
- The document does not select build targets.
- The document does not define schema, code, deployment, or execution steps.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- IMPLEMENTATION_READINESS_INDEX
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: BUILD_READINESS_IS_A_GATE_NOT_A_PLAN
APPLIES_TO:
- BUILD_PLANNING
- IMPLEMENTATION_CONTROL
STATEMENT: Build readiness source defines gates, blockers, and routing conditions; it does not by itself define or approve an implementation plan.
RATIONALE: Planning and execution require explicit target and approval control.
ENFORCEMENT: Stop at readiness classification unless target selection and approval are explicit.
