DOC_ID: ZPE-REGISTRY-1
DOC_TITLE: Repository Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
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

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.9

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
ZPE-REGISTRY-1 is the repository-wide source index for the retrieval-first Zimmerman Performance Engine source system. It routes AI sessions to the correct source family, source-control doctrine, domain index, vocabulary source, graph source, routing index, or migration target before interpretation, modification, explanation, or build-planning preparation occurs.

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
9. Applicable work-type, behavior-topic, authority-lane, domain, or source-creation index.
10. Directly owning source documents.

RULE_TYPE: REQUIREMENT
RULE_ID: REPOSITORY_INDEX_READ_AFTER_SOURCE_CONTROL_STACK
APPLIES_TO:
- AI_SESSION_BOOTSTRAP
- SOURCE_DOCUMENT_WORK
- SOURCE_MIGRATION
STATEMENT: AI sessions must read the source-control stack before applying this repository source index.
RATIONALE: The index depends on source grammar, status, registry, folder, change-control, and retrieval-first structure doctrine.
ENFORCEMENT: Source routing from this index is incomplete without the source-control stack.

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
DOES_NOT_CONTROL_SUMMARY:
Domain runtime behavior, implementation code, Firestore schema, UI behavior, or business logic.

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
CONTROLS_SUMMARY:
Repository source routing and work-type, behavior-topic, authority-lane, and source-creation routing.
DOES_NOT_CONTROL_SUMMARY:
Owning source behavior outside registry/routing scope.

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
CONTROLS_SUMMARY:
Canonical vocabulary and semantic-stability terminology.
DOES_NOT_CONTROL_SUMMARY:
Runtime behavior, implementation mechanics, authorization execution, or source routing.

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
CONTROLS_SUMMARY:
Graph grammar, relationship workflow grammar, and dependency maps.
DOES_NOT_CONTROL_SUMMARY:
Domain contract behavior unless explicitly defined by the graph document's ownership scope.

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
CONTROLS_SUMMARY:
Application boundary and runtime boundary.
DOES_NOT_CONTROL_SUMMARY:
Activity-specific behavior, authorization behavior, truth/freshness semantics, computation, synchronization, or exceptions when those lanes have dedicated source.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: ACTIVITY_SOURCE
ROUTING_FAMILY: ACTIVITY_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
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
CONTROLS_SUMMARY:
Activity workflows, activity state, activity correction, and activity audit behavior.
DOES_NOT_CONTROL_SUMMARY:
Global app boundary, authorization, truth/freshness, computation, synchronization, or exception governance outside activity-specific scope.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: OUTPUT_SOURCE
ROUTING_FAMILY: OUTPUT_DOMAIN
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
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
CONTROLS_SUMMARY:
Shared output consumption and output visibility timing.
DOES_NOT_CONTROL_SUMMARY:
Source truth, activity entry source of truth, or computation ownership unless explicitly owned.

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
CONTROLS_SUMMARY:
Operational visibility, action, role, and scope authority.
DOES_NOT_CONTROL_SUMMARY:
Business behavior, UI rendering, computation, truth semantics, security implementation, runtime authorization implementation, or schema implementation unless explicitly participating.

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
- lifecycle and restoration
- current truth behavior
CONTROLS_SUMMARY:
Operational truth, freshness, state lifecycle, validity, invalidation, restoration, and state-retirement behavior.
DOES_NOT_CONTROL_SUMMARY:
Visibility authorization, action authorization, synchronization topology, computation ownership, exception governance, or implementation mechanics unless explicitly participating.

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
CONTROLS_SUMMARY:
Synchronization, propagation, recalculation topology, refresh dependency behavior, synchronization containment, and blast-radius behavior.
DOES_NOT_CONTROL_SUMMARY:
Source truth creation, operational truth semantics, computational authority, authorization authority, exception governance, or implementation mechanics unless explicitly participating.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: COMPUTATION_SOURCE
ROUTING_FAMILY: COMPUTATION_DOMAIN
MIGRATION_STATUS: PENDING_MIGRATION
CURRENT_PATHS:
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
Derived state and computational authority behavior after migration.
DOES_NOT_CONTROL_SUMMARY:
Upstream source truth, action authorization, or UI presentation logic unless explicitly owned.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: EXCEPTION_SOURCE
ROUTING_FAMILY: EXCEPTION_DOMAIN
MIGRATION_STATUS: PENDING_MIGRATION
CURRENT_PATHS:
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
Exception and override governance behavior after migration.
DOES_NOT_CONTROL_SUMMARY:
Baseline workflow behavior outside explicit exception or override scope.

SOURCE_FAMILY_ROUTE:
ROUTE_ID: BUILD_READINESS_SOURCE
ROUTING_FAMILY: BUILD_READINESS
MIGRATION_STATUS: NOT_YET_CREATED
TARGET_FOLDER:
- 20-build-readiness/
READ_WHEN:
- user asks to build the next thing
- implementation planning is explicitly approved
- build readiness needs source-controlled sequencing
CONTROLS_SUMMARY:
Future build readiness, build target routing, implementation blockers, read-before-planning requirements, and next-build sequencing after approval.
DOES_NOT_CONTROL_SUMMARY:
Current implementation authorization before source-controlled build-readiness exists.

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
READ_WHEN:
- every source-discovery task
- every migration task
- every new source creation task

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-2
DOC_ID: ZPE-REGISTRY-2
TARGET_PATH: 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Route source reading by user work type.
READ_WHEN:
- source creation
- source modification
- behavior questions
- build planning
- implementation execution
- drift investigation

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-3
DOC_ID: ZPE-REGISTRY-3
TARGET_PATH: 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Route behavior-explanation questions to controlling source.
READ_WHEN:
- why does this behave this way
- why does this update or not update
- why does this output differ
- why does this state appear stale

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-4
DOC_ID: ZPE-REGISTRY-4
TARGET_PATH: 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Route authority concepts to controlling source.
READ_WHEN:
- visibility authorization
- action authorization
- role scope
- operational truth authority
- computational authority
- exception authority

REGISTRY_LAYER_ENTRY:
ENTRY_ID: ZPE-REGISTRY-5
DOC_ID: ZPE-REGISTRY-5
TARGET_PATH: 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
PRIMARY_ROUTING_USE: Define mechanical source creation, verification, and index update protocol.
READ_WHEN:
- creating any source document
- modifying source routing
- migrating source documents

---

SECTION_ID: SOURCE_CONTROL_DOCUMENT_INDEX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- CURRENT_SOURCE_CONTROL_INDEX

SOURCE_DOCUMENT_ENTRY:
ENTRY_ID: ZPE-SPEC-1
DOC_ID: ZPE-SPEC-1
DOC_TITLE: AI-Optimized Source Document Grammar
TARGET_PATH: 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
DOC_TYPE: SPEC_STANDARD
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
ROUTING_FAMILY: SOURCE_CONTROL
PRIMARY_ROUTING_USE: Defines source document grammar.
READ_WHEN:
- before creating or modifying source documents
- before validating document structure
- before interpreting source grammar
CONTROLS_SUMMARY: Metadata, section, rule, entity, relationship, amendment, and document grammar.
DOES_NOT_CONTROL_SUMMARY: Domain behavior, runtime architecture, implementation.

SOURCE_DOCUMENT_ENTRY:
ENTRY_ID: ZPE-001
DOC_ID: ZPE-001
DOC_TITLE: Source Registry Doctrine
TARGET_PATH: 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
ROUTING_FAMILY: SOURCE_CONTROL
PRIMARY_ROUTING_USE: Defines registry, index, route, and routing-confidence doctrine.
READ_WHEN:
- source discovery
- index creation
- route creation
- source routing questions
CONTROLS_SUMMARY: Registry and source-index behavior.
DOES_NOT_CONTROL_SUMMARY: Domain behavior or implementation.

SOURCE_DOCUMENT_ENTRY:
ENTRY_ID: ZPE-002
DOC_ID: ZPE-002
DOC_TITLE: Source Status and Supersession Doctrine
TARGET_PATH: 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
ROUTING_FAMILY: SOURCE_CONTROL
PRIMARY_ROUTING_USE: Defines current truth selection, status behavior, supersession, and integration.
READ_WHEN:
- deciding current source truth
- resolving supersession
- handling historical, rejected, draft, integrated, or superseded source
CONTROLS_SUMMARY: Status and lifecycle behavior for source documents.
DOES_NOT_CONTROL_SUMMARY: Runtime state lifecycle.

SOURCE_DOCUMENT_ENTRY:
ENTRY_ID: ZPE-003
DOC_ID: ZPE-003
DOC_TITLE: Domain Folder Doctrine
TARGET_PATH: 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
ROUTING_FAMILY: SOURCE_CONTROL
PRIMARY_ROUTING_USE: Defines retrieval-first folder behavior and file placement.
READ_WHEN:
- choosing source folder
- migrating files
- resolving folder/path mismatch
CONTROLS_SUMMARY: Folder placement, authority-lane foldering, duplicate truth tests, and migration folder rules.
DOES_NOT_CONTROL_SUMMARY: Domain behavior or registry route behavior.

SOURCE_DOCUMENT_ENTRY:
ENTRY_ID: ZPE-004
DOC_ID: ZPE-004
DOC_TITLE: Source Change Control Doctrine
TARGET_PATH: 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
ROUTING_FAMILY: SOURCE_CONTROL
PRIMARY_ROUTING_USE: Defines source change classification and completion requirements.
READ_WHEN:
- creating source
- editing source
- moving source
- reclassifying source
- updating indexes/routes/maps
CONTROLS_SUMMARY: Source change control, migration control, Option B reclassification, and routing update requirements.
DOES_NOT_CONTROL_SUMMARY: Implementation execution.

SOURCE_DOCUMENT_ENTRY:
ENTRY_ID: ZPE-005
DOC_ID: ZPE-005
DOC_TITLE: Retrieval-First Repository Structure Doctrine
TARGET_PATH: 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
MIGRATION_STATUS: MIGRATED_CURRENT
ROUTING_FAMILY: SOURCE_CONTROL
PRIMARY_ROUTING_USE: Defines retrieval-first repository structure and Option B migration rules.
READ_WHEN:
- retrieval-first migration
- folder structure decisions
- source-family and DOC_ID reclassification
CONTROLS_SUMMARY: Retrieval-first top-level structure, authority-lane folders, source creation update requirements, and migration acceptance.
DOES_NOT_CONTROL_SUMMARY: Domain behavior or implementation.

---

SECTION_ID: MIGRATION_BACKLOG_INDEX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- PENDING_MIGRATION_SOURCE_INDEX
- OPTION_B_MIGRATION

PENDING_MIGRATION_ORDER:
1. Create computation domain index and reclassify computation docs into `10-domains/computation/`.
2. Create exceptions domain index and reclassify exception docs into `10-domains/exceptions/`.
3. Create or defer build-readiness source according to implementation-gating doctrine.
4. Update README bootstrap protocol when source-discovery flow changes.
5. Verify no obsolete active old-path source remains.

COMPLETED_MIGRATION_ROUTES:
- APPLICATION_BOUNDARY_SOURCE
- ACTIVITY_SOURCE
- OUTPUT_SOURCE
- AUTHORIZATION_SOURCE
- TRUTH_SOURCE
- SYNCHRONIZATION_SOURCE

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
STATEMENT: The repository source index must track active source routes and migration-stage routes for source families within its scope.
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
- The index identifies app-domain, activity, output, authorization, truth, and synchronization source families as migrated current.
- The index identifies remaining authority-lane source families as pending migration.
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
