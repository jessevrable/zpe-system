DOC_ID: ZPE-BUILD-002
DOC_TITLE: Build Target Routing Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- BUILD_TARGET_ROUTING_INDEX
- BUILD_TARGET_SELECTION_ROUTING
- BUILD_TARGET_APPROVAL_STATE
- BUILD_TARGET_SOURCE_READ_ROUTING
- NO_APPROVED_TARGET_BEHAVIOR

OWNS:
- BUILD_TARGET_ROUTING_PURPOSE
- BUILD_TARGET_STATE_DEFINITIONS
- BUILD_TARGET_SELECTION_RULES
- CURRENT_BUILD_TARGET_ROUTE_INDEX
- BUILD_TARGET_REQUIRED_READING_RULES
- BUILD_TARGET_BLOCKER_RULES
- NO_APPROVED_TARGET_BEHAVIOR_RULES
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
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_TARGET_ROUTING
- TARGET_SELECTION
- IMPLEMENTATION_GATE
- BUILD_PLANNING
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
This document may list candidate build target routes but does not automatically approve them.

DOCTRINE:
A candidate target becomes selected only when a source-controlled route or explicit user instruction identifies it as the target for build planning.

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
A target selected for alignment is not selected for implementation.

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
STATE: NO_APPROVED_TARGET
RATIONALE: The repository currently defines source-routing and build-readiness gates, but no target has been explicitly approved for implementation execution in source.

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

CANDIDATE_TARGET_ROUTE:
TARGET_ID: FIRST_RUNTIME_BUILD_TARGET_SELECTION
TARGET_STATE: CANDIDATE_TARGET
TARGET_SUMMARY: Select the first future runtime implementation target after repository migration is accepted and implementation planning is explicitly approved.
REQUIRED_SOURCE_READS:
- README.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
OUTPUT_LIMIT: Target-selection alignment only unless implementation planning is explicitly approved.

---

SECTION_ID: BUILD_TARGET_REQUIRED_READING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_TARGET_SOURCE_READ_ROUTING
- BUILD_PLANNING

READING_RULE:
Every selected build target must identify required source reads before planning.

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

SECTION_ID: BUILD_TARGET_ROUTING_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- BUILD_TARGET_ROUTING_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines build target states.
- The document defines target selection rules.
- The document declares current state as no approved build target.
- The document provides candidate target routes without approving implementation.
- The document defines required reading rules.
- The document defines blockers.
- The document defines no-approved-target behavior.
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
