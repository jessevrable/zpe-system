DOC_ID: ZPE-REGISTRY-1
DOC_TITLE: Repository Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.8
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-21
LAST_APPROVED: 2026-05-21
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- REPOSITORY_SOURCE_INDEX
- SOURCE_FAMILY_ROUTING
- RETRIEVAL_FIRST_SOURCE_DISCOVERY
- MIGRATION_BRANCH_SOURCE_ROUTING
- AI_SESSION_SOURCE_ROUTING

OWNS:
- REPOSITORY_SOURCE_FAMILY_INDEX
- TOP_LEVEL_SOURCE_ROUTING
- MIGRATION_STAGE_SOURCE_ROUTING
- SOURCE_FAMILY_READ_ORDER
- CURRENT_SOURCE_CONTROL_INDEX
- PENDING_MIGRATION_SOURCE_INDEX
- REQUIRED_REGISTRY_LAYER_INDEX
- SOURCE_INDEX_MAINTENANCE_RULES

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- DOMAIN_ARCHITECTURE_CONTRACTS
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULES
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_PLANNING
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-003_SOURCE_DEFINITION_ROADMAP_HELPER_INDEX.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.7

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_INDEX
- REPOSITORY_ROUTING
- RETRIEVAL_FIRST
- AI_RETRIEVAL
- MIGRATION_ROUTING
- SOURCE_FAMILIES
- DRIFT_CONTROL

---

SECTION_ID: REPOSITORY_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- REPOSITORY_SOURCE_INDEX
- AI_SESSION_SOURCE_ROUTING

STATEMENT:
ZPE-REGISTRY-1 is the repository-wide source index for the retrieval-first Zimmerman Performance Engine source system. It routes AI sessions to the correct source family, source-control doctrine, domain index, vocabulary source, graph source, routing index, build-readiness source, source-definition helper context, or migration target before interpretation, modification, explanation, build-planning preparation, or implementation-gating analysis occurs.

DOCTRINE:
This index routes source discovery; it does not replace owning documents.

DOCTRINE:
During retrieval-first migration, this index may include temporary pending-migration entries so AI sessions can locate old-path source until each document is reclassified, migrated, superseded, archived, or removed from current routing.

DOCTRINE:
After migration completion, this index must point to retrieval-first source paths and must not rely on obsolete broad-folder routes.

RULE_TYPE: INVARIANT
RULE_ID: REPOSITORY_INDEX_ROUTES_DOES_NOT_CONTROL_DOMAIN_TRUTH
APPLIES_TO:
- REPOSITORY_SOURCE_INDEX
- AI_RETRIEVAL
STATEMENT: The repository source index routes AI sessions to source truth but does not define domain behavior truth.
RATIONALE: Indexes prevent retrieval drift but must not become duplicate doctrine.
ENFORCEMENT: Use target owning source documents for binding architecture claims.

---

SECTION_ID: REQUIRED_STARTUP_READ_ORDER
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AI_SESSION_SOURCE_ROUTING
- SOURCE_DISCOVERY

READ_ORDER:
1. README.md
2. 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
3. 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
4. 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
5. 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
6. 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
7. 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
8. 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
9. Applicable work-type, behavior-topic, authority-lane, domain, build-readiness, source-definition helper, or source-creation index.
10. Directly owning source documents.

---

SECTION_ID: SOURCE_FAMILY_ROUTES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- SOURCE_FAMILY_ROUTING
- REPOSITORY_SOURCE_INDEX

SOURCE_FAMILY_ROUTE:
ROUTE_ID: SOURCE_CONTROL_FOUNDATION
ROUTING_FAMILY: SOURCE_CONTROL
MIGRATION_STATUS: MIGRATED_CURRENT
READ_WHEN:
- starting any AI session
- creating source documents
- modifying source documents
- migrating source documents
- deciding source truth
- resolving source conflict
- preparing implementation routing
READ_FIRST:
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
CONTROLS_SUMMARY:
Source grammar, registry behavior, status/supersession behavior, folder behavior, change control, and retrieval-first structure.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: REGISTRY_LAYER
ROUTING_FAMILY: REGISTRIES
MIGRATION_STATUS: MIGRATED_CURRENT
READ_WHEN:
- routing source discovery
- selecting work-type routes
- answering behavior-route questions
- answering authority-lane questions
- creating or modifying source documents
READ_FIRST:
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
READ_NEXT:
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md

SOURCE_FAMILY_ROUTE:
ROUTE_ID: VOCABULARY_SOURCE
ROUTING_FAMILY: VOCABULARY
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 02-vocabulary/ZPE-VOCAB-1_CANONICAL_ARCHITECTURE_VOCABULARY.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
READ_WHEN:
- clarifying canonical architecture terms
- preventing semantic collapse
- verifying operational state or authority terms

SOURCE_FAMILY_ROUTE:
ROUTE_ID: SYSTEM_GRAPH_SOURCE
ROUTING_FAMILY: SYSTEM_GRAPH
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
READ_WHEN:
- defining relationships
- defining workflows
- defining authority flow
- defining dependency maps
- performing impact analysis

SOURCE_FAMILY_ROUTE:
ROUTE_ID: APPLICATION_BOUNDARY_SOURCE
ROUTING_FAMILY: APP_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-000_APPLICATION_SOURCE_INDEX.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
TARGET_FOLDER:
- 10-domains/app/
READ_WHEN:
- defining app boundary
- defining app runtime boundary
- routing app-domain source

SOURCE_FAMILY_ROUTE:
ROUTE_ID: ACTIVITY_SOURCE
ROUTING_FAMILY: ACTIVITY_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md
- app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
TARGET_FOLDER:
- 10-domains/activity/
TARGET_DOC_ID_FAMILY:
- ZPE-ACTIVITY
READ_WHEN:
- activity entry workflows
- activity metrics
- activity state source
- activity correction and supersession
- activity audit and trace

SOURCE_FAMILY_ROUTE:
ROUTE_ID: OUTPUT_SOURCE
ROUTING_FAMILY: OUTPUT_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
TARGET_FOLDER:
- 10-domains/outputs/
TARGET_DOC_ID_FAMILY:
- ZPE-OUTPUT
READ_WHEN:
- shared output consumption
- team-visible output timing
- output trust boundaries
- export/report consumption routing

SOURCE_FAMILY_ROUTE:
ROUTE_ID: AUTHORIZATION_SOURCE
ROUTING_FAMILY: AUTHORIZATION_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
TARGET_FOLDER:
- 10-domains/authorization/
TARGET_DOC_ID_FAMILY:
- ZPE-AUTH
READ_WHEN:
- visibility authorization
- action authorization
- mutation authority
- workflow execution authority
- role and scope boundaries

SOURCE_FAMILY_ROUTE:
ROUTE_ID: IDENTITY_SOURCE
ROUTING_FAMILY: IDENTITY_DOMAIN
MIGRATION_STATUS: CREATED_CURRENT
CURRENT_PATHS:
- 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- NONE
TARGET_FOLDER:
- 10-domains/identity/
TARGET_DOC_ID_FAMILY:
- ZPE-IDENTITY
READ_WHEN:
- user identity boundaries
- rep identity boundaries
- user-to-rep mapping
- operational actor context
- audit actor attribution
- identity-to-authorization handoff
CONTROLS_SUMMARY:
Identity-domain source discovery and user/rep mapping boundary source.
DOES_NOT_CONTROL_SUMMARY:
Visibility authorization, action authorization, role/scope authorization, Firebase auth implementation, user schema, claims schema, security rules, frontend implementation, backend implementation, or implementation execution.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: LIFECYCLE_SOURCE
ROUTING_FAMILY: LIFECYCLE_DOMAIN
MIGRATION_STATUS: CREATED_CURRENT
CURRENT_PATHS:
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- NONE
TARGET_FOLDER:
- 10-domains/lifecycle/
TARGET_DOC_ID_FAMILY:
- ZPE-LIFECYCLE
READ_WHEN:
- roster status
- rep status
- historical rep preservation
- roster/rep status transitions
- roster/rep continuity semantics
- archived or inactive rep interpretation
- test rep interpretation
- roster/rep cross-domain handoff interpretation
CONTROLS_SUMMARY:
Lifecycle-domain source discovery and roster/rep status boundary source.
DOES_NOT_CONTROL_SUMMARY:
User-to-rep mapping implementation, visibility authorization, action authorization, role/scope authority, authoritative-state validity or invalidation, synchronization topology, recalculation mechanics, computational authority, schema, frontend implementation, backend implementation, or implementation execution.


SOURCE_FAMILY_ROUTE:
ROUTE_ID: GOALS_SOURCE
ROUTING_FAMILY: GOALS_DOMAIN
MIGRATION_STATUS: CREATED_CURRENT
CURRENT_PATHS:
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- NONE
TARGET_FOLDER:
- 10-domains/goals/
TARGET_DOC_ID_FAMILY:
- ZPE-GOALS
READ_WHEN:
- official goals
- goal target values
- baseline goals
- period goals
- period overrides
- rep monthly goals
- agency monthly goals
- pyramid daily goals
- eligible pyramid days
- weighted workday boundaries
- planning target boundaries
- what-if scenario boundaries
- goal resolution
- goal consumption eligibility
- goal authority business rules
READ_FIRST:
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
READ_NEXT:
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
CONTROLS_SUMMARY:
Goals-domain source controls official goal meaning, goal target values, baseline goals, period goals, pyramid daily goal boundaries, planning-target boundaries, goal resolution, and goal consumption eligibility. It does not control formulas, compensation, competition, schema, or implementation.
SOURCE_FAMILY_ROUTE:
ROUTE_ID: TRUTH_SOURCE
ROUTING_FAMILY: TRUTH_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
TARGET_FOLDER:
- 10-domains/truth/
TARGET_DOC_ID_FAMILY:
- ZPE-TRUTH
READ_WHEN:
- operational truth
- freshness
- official state
- stale state
- validity and invalidation
- authoritative-state lifecycle and restoration
- current truth behavior

SOURCE_FAMILY_ROUTE:
ROUTE_ID: SYNCHRONIZATION_SOURCE
ROUTING_FAMILY: SYNCHRONIZATION_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
TARGET_FOLDER:
- 10-domains/synchronization/
TARGET_DOC_ID_FAMILY:
- ZPE-SYNC
READ_WHEN:
- synchronization topology
- propagation topology
- recalculation domains
- refresh orchestration
- dependency propagation
- blast-radius containment

SOURCE_FAMILY_ROUTE:
ROUTE_ID: COMPUTATION_SOURCE
ROUTING_FAMILY: COMPUTATION_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
TARGET_FOLDER:
- 10-domains/computation/
TARGET_DOC_ID_FAMILY:
- ZPE-COMP
READ_WHEN:
- derived state
- computational authority
- canonical calculation
- authoritative aggregation
- derivative ownership
CONTROLS_SUMMARY:
Derived state and computational authority behavior.
DOES_NOT_CONTROL_SUMMARY:
Upstream source truth, action authorization, synchronization topology, formula implementation, metric definitions, or UI presentation logic unless explicitly owned.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: EXCEPTION_SOURCE
ROUTING_FAMILY: EXCEPTION_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
TARGET_FOLDER:
- 10-domains/exceptions/
TARGET_DOC_ID_FAMILY:
- ZPE-EXCEPTION
READ_WHEN:
- operational exceptions
- override governance
- temporary deviations
- emergency deviations
- exception continuity
- exception expiration
CONTROLS_SUMMARY:
Exception and override governance behavior.
DOES_NOT_CONTROL_SUMMARY:
Baseline authorization, truth, roster/rep status, authoritative-state lifecycle, synchronization, computation, correction workflow mechanics, schema, or implementation execution unless explicitly owned.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: BUILD_READINESS_SOURCE
ROUTING_FAMILY: BUILD_READINESS
MIGRATION_STATUS: CREATED_CURRENT
CURRENT_PATHS:
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
ACTIVE_HELPER_PATHS:
- 20-build-readiness/ZPE-BUILD-003_SOURCE_DEFINITION_ROADMAP_HELPER_INDEX.md
TARGET_FOLDER:
- 20-build-readiness/
TARGET_DOC_ID_FAMILY:
- ZPE-BUILD
READ_WHEN:
- user asks to build the next thing
- implementation planning is explicitly approved
- build readiness needs source-controlled sequencing
- build target routing is needed
- source-definition orientation is requested
- next-source-area discussion needs helper context
CONTROLS_SUMMARY:
Build readiness routing, implementation-gating separation, build target route states, source readiness checks, blockers, and no-approved-target behavior. Active helper paths may provide source-definition orientation context only.
DOES_NOT_CONTROL_SUMMARY:
Domain behavior, source creation mechanics, dependency routing, schema, frontend implementation, backend implementation, deployment steps, runtime code, or implementation execution.

---

SECTION_ID: REQUIRED_REGISTRY_LAYER
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- REQUIRED_REGISTRY_LAYER_INDEX
- SOURCE_DISCOVERY_CONTROL

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-1
DOC_ID: ZPE-REGISTRY-1
TARGET_PATH: 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Repository-wide source family routing.

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-2
DOC_ID: ZPE-REGISTRY-2
TARGET_PATH: 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Route source reading by user work type.

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-3
DOC_ID: ZPE-REGISTRY-3
TARGET_PATH: 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Route behavior-explanation questions to controlling source.

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-4
DOC_ID: ZPE-REGISTRY-4
TARGET_PATH: 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Route authority concepts to controlling source.

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-5
DOC_ID: ZPE-REGISTRY-5
TARGET_PATH: 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Define mechanical source creation, verification, and index update protocol.

---

SECTION_ID: MIGRATION_BACKLOG_INDEX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- PENDING_MIGRATION_SOURCE_INDEX
- OPTION_B_MIGRATION

PENDING_MIGRATION_ORDER:
1. Update README bootstrap protocol when source-discovery flow changes.
2. Verify no obsolete active old-path source remains.

COMPLETED_MIGRATION_ROUTES:
- APPLICATION_BOUNDARY_SOURCE
- ACTIVITY_SOURCE
- OUTPUT_SOURCE
- AUTHORIZATION_SOURCE
- TRUTH_SOURCE
- SYNCHRONIZATION_SOURCE
- COMPUTATION_SOURCE
- EXCEPTION_SOURCE
- BUILD_READINESS_SOURCE
CREATED_CURRENT_ROUTES:
- IDENTITY_SOURCE
- LIFECYCLE_SOURCE

MIGRATION_RULE:
This backlog is routing guidance only and must be executed under ZPE-004 change-control rules and ZPE-005 migration acceptance criteria.

---

SECTION_ID: INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_INDEX_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- a source document is created
- a source document is moved
- a source document is renamed
- a source document changes DOC_ID
- a source document changes source family
- a source document changes authority lane
- a source document changes status
- a source document is superseded, archived, rejected, or removed from current routing
- a new source family is created
- a domain index is created
- work-type, behavior-topic, authority-lane, or source-creation routing changes
- migration backlog state changes

DO_NOT_UPDATE_THIS_INDEX_FOR:
- typo fixes inside indexed documents
- wording clarifications that do not affect routing
- examples that do not affect read order or routing
- implementation file changes outside source-control scope
- conversations not committed into repo source

RULE_TYPE: REQUIREMENT
RULE_ID: REPOSITORY_SOURCE_INDEX_MUST_TRACK_ACTIVE_SOURCE_ROUTES
APPLIES_TO:
- REPOSITORY_SOURCE_INDEX
- SOURCE_DOCUMENT_CREATION
- SOURCE_MIGRATION
STATEMENT: The repository source index must track active source routes, helper/context routes, and migration-stage routes for source families within its scope.
RATIONALE: The index is the primary router for future AI source discovery.
ENFORCEMENT: Source creation or migration affecting repository-level routing is incomplete until this index is updated or explicitly deferred.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- REPOSITORY_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index identifies the source-control foundation.
- The index identifies the registry layer.
- The index identifies vocabulary source as migrated.
- The index identifies system graph source as migrated.
- The index identifies app-domain, activity, output, authorization, identity, lifecycle, truth, synchronization, computation, and exception source families as current.
- The index identifies build-readiness source as created current.
- The index identifies helper/context routes when a source family contains helper documents.
- The index gives read conditions for each source family.
- The index distinguishes routing from controlling domain truth.
- The index declares migration status for entries.
- The index defines maintenance triggers.
- The index does not define domain behavior.
- The index does not approve implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- REPOSITORY_SOURCE_INDEX
- AI_RETRIEVAL

RULE_TYPE: INVARIANT
RULE_ID: START_WITH_REPOSITORY_SOURCE_INDEX_AFTER_SOURCE_CONTROL
APPLIES_TO:
- AI_SESSION_BOOTSTRAP
- SOURCE_DISCOVERY
- SOURCE_MIGRATION
STATEMENT: After the source-control foundation is read, AI sessions must use the repository source index to route to the correct source family before selecting domain documents.
RATIONALE: The repository source index prevents title guessing and broad-folder drift.
ENFORCEMENT: Source-family selection that bypasses this index must be treated as provisional unless the user provided a direct path.

RULE_TYPE: INVARIANT
RULE_ID: PENDING_MIGRATION_ENTRIES_ARE_NOT_FINAL_STRUCTURE
APPLIES_TO:
- SOURCE_MIGRATION
- AI_RETRIEVAL
STATEMENT: Pending-migration entries identify known old-path source that still requires migration; they must not be treated as final retrieval-first structure.
RATIONALE: This index supports controlled migration without preserving obsolete broad-folder routing as final doctrine.
ENFORCEMENT: Update or remove pending-migration entries as each source family is migrated, reclassified, superseded, archived, or explicitly deferred.

