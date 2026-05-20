DOC_ID: ZPE-SYNC-000
DOC_TITLE: Synchronization Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SYNCHRONIZATION_DOMAIN_SOURCE_INDEX
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY
- SYNCHRONIZATION_DOC_ROUTING
- SYNCHRONIZATION_DOC_ID_FAMILY_CONTROL
- SYNCHRONIZATION_DOMAIN_MIGRATION_ROUTING

OWNS:
- SYNCHRONIZATION_DOMAIN_SOURCE_INDEX_PURPOSE
- SYNCHRONIZATION_DOMAIN_DISCOVERY_ROUTING
- SYNCHRONIZATION_DOMAIN_CONTRACT_INDEX_ENTRIES
- SYNCHRONIZATION_DOMAIN_HISTORICAL_TRACE_ENTRIES
- SYNCHRONIZATION_DOMAIN_NUMBERING_STATUS_ENTRIES
- SYNCHRONIZATION_DOMAIN_INDEX_MAINTENANCE_RULES
- SYNCHRONIZATION_DOMAIN_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- APPLICATION_BOUNDARY_BEHAVIOR
- APPLICATION_RUNTIME_BEHAVIOR
- ACTIVITY_WORKFLOW_RULES
- OUTPUT_CONSUMPTION_BEHAVIOR
- AUTHORIZATION_BEHAVIOR
- OPERATIONAL_TRUTH_SEMANTICS
- STATE_LIFECYCLE_SEMANTICS
- COMPUTATIONAL_AUTHORITY
- EXCEPTION_GOVERNANCE
- FIRESTORE_SCHEMA
- QUEUE_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- CACHE_IMPLEMENTATION
- PAYLOAD_SCHEMA
- EXPORT_FORMATS
- UI_LAYOUT
- COMPONENT_DESIGN
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-DOMAINS-000
- ZPE-REGISTRY-1
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-REGISTRY-5

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SYNCHRONIZATION_INDEX
- SYNCHRONIZATION_DOMAIN
- PROPAGATION_TOPOLOGY
- RECALCULATION_TOPOLOGY
- REFRESH_ORCHESTRATION
- DEPENDENCY_PROPAGATION
- BLAST_RADIUS_CONTROL
- SOURCE_DISCOVERY
- DOC_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: SYNCHRONIZATION_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SYNCHRONIZATION_DOMAIN_SOURCE_INDEX
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-SYNC-000 provides the maintained retrieval-first index for synchronization-domain source documents so future AI sessions can identify current synchronization source paths, document ownership lanes, historical APP-numbered trace paths, and migration state before creating, modifying, migrating, or explaining synchronization topology, propagation topology, recalculation topology, refresh orchestration, dependency propagation, or blast-radius doctrine.

DOCTRINE:
This file is the maintained synchronization-domain index, not the complete repository source of truth.

DOCTRINE:
Owning synchronization source documents control their declared scope even when this index summarizes them.

DOCTRINE:
When this index conflicts with an ACTIVE owning synchronization source document, the owning source document controls and this index must be corrected.

DOCTRINE:
ZPE-SYNC-001 is migrated current under `10-domains/synchronization/`.

DOCTRINE:
The old `app/` path for APP-013 is historical trace only after ZPE-SYNC-001 is routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_SYNCHRONIZATION_DOMAIN_INDEX_BEFORE_SYNC_DOC_WORK
APPLIES_TO:
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY
- SYNCHRONIZATION_SOURCE_CREATION
- SYNCHRONIZATION_SOURCE_MIGRATION
STATEMENT: Synchronization source work must review this index before assigning a ZPE-SYNC DOC_ID, migrating a synchronization source document, or claiming a new synchronization ownership lane.
RATIONALE: Synchronization, freshness, lifecycle, computation, and output lanes are adjacent and can drift without a maintained domain index.
ENFORCEMENT: Synchronization source changes without index review require extra numbering and overlap validation.

---

SECTION_ID: SYNCHRONIZATION_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY
- SYNCHRONIZATION_DOC_ROUTING

DISCOVERY_RULE:
Synchronization architecture work must inspect this index and then read the relevant owning synchronization documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new synchronization document, review current ZPE-SYNC number assignments, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
Synchronization topology and propagation topology are separate from operational truth semantics and computational authority.

DISCOVERY_RULE:
Synchronization-domain source does not define operational truth semantics, authoritative state lifecycle semantics, computational authority, exception governance, runtime implementation, Firestore schema, queue implementation, frontend implementation, backend implementation, cache implementation, payload schema, export formats, UI layout, or component design.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md` for current synchronization, propagation, recalculation topology, dependency propagation, refresh orchestration, synchronization containment, and blast-radius behavior.

DISCOVERY_RULE:
The old APP-013 path may be read only as historical migration trace after ZPE-SYNC-001 is routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: SYNC_INDEX_DOES_NOT_REPLACE_OWNING_SYNC_DOCS
APPLIES_TO:
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning synchronization documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding synchronization-domain conclusions must rely on owning synchronization source document content, not this index alone.

---

SECTION_ID: SYNCHRONIZATION_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- SYNCHRONIZATION_DOMAIN_CONTRACT_INDEX
- SYNCHRONIZATION_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-SYNC-001
DOC_TITLE: System Synchronization and Propagation Topology Contract
CURRENT_PATH: 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-013
HISTORICAL_OLD_PATH: app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines synchronization topology, propagation topology, recalculation domain topology, derived-state propagation rules, payload dependency boundaries, refresh orchestration topology, topology-scoped recalculation, synchronization containment, synchronization isolation, shared-output synchronization, and blast-radius containment.
PRIMARY_ROUTING_USE: Read before defining synchronization topology, propagation topology, dependency propagation, refresh orchestration, synchronization containment, shared-output synchronization, recalculation topology, partial synchronization, or blast-radius behavior.

---

SECTION_ID: SYNCHRONIZATION_DOMAIN_HISTORICAL_TRACE_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- SYNCHRONIZATION_DOMAIN_MIGRATION_ROUTING
- HISTORICAL_TRACE_ROUTING

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-013
OLD_PATH: app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
TARGET_DOC_ID: ZPE-SYNC-001
TARGET_PATH: 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

---

SECTION_ID: SYNCHRONIZATION_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- SYNCHRONIZATION_DOC_ID_FAMILY_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-SYNC-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained synchronization-domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-SYNC-001
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-013
HISTORICAL_OLD_PATH: app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-SYNC-002
STATUS: NEXT_UNASSIGNED_AFTER_MIGRATION_DECISION
PATH: NONE
NOTES: Do not assign ZPE-SYNC-002 until the synchronization domain explicitly needs a new synchronization source document.

RULE_TYPE: REQUIREMENT
RULE_ID: SYNCHRONIZATION_DOMAIN_INDEX_UPDATED_WITH_SYNC_DOC_CHANGES
APPLIES_TO:
- SYNCHRONIZATION_DOMAIN_INDEX_MAINTENANCE
- SYNCHRONIZATION_SOURCE_DOCUMENT_CREATION
- SYNCHRONIZATION_SOURCE_DOCUMENT_SUPERSESSION
- SYNCHRONIZATION_SOURCE_MIGRATION
STATEMENT: This index must be updated when a synchronization document is created, renamed, superseded, retired, renumbered, migrated, or materially changes its ownership lane.
RATIONALE: The index is useful only if it reflects current synchronization source routing.
ENFORCEMENT: Synchronization source changes that do not update this index require follow-up index correction.

---

SECTION_ID: SYNCHRONIZATION_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SYNCHRONIZATION_DOMAIN_INDEX_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- SYNCHRONIZATION_DOCUMENT_CREATED
- SYNCHRONIZATION_DOCUMENT_RENAMED
- SYNCHRONIZATION_DOCUMENT_RENUMBERED
- SYNCHRONIZATION_DOCUMENT_SUPERSEDED
- SYNCHRONIZATION_DOCUMENT_RETIRED
- SYNCHRONIZATION_DOCUMENT_STATUS_CHANGED
- SYNCHRONIZATION_DOCUMENT_OWNERSHIP_LANE_MATERIALLY_CHANGED
- SYNCHRONIZATION_DOCUMENT_MIGRATED
- SYNCHRONIZATION_DOC_ID_ASSIGNED
- NEXT_SYNCHRONIZATION_DOC_ID_CHANGED
- SYNCHRONIZATION_DOMAIN_HANDOFF_STATUS_CHANGED

DO_NOT_UPDATE_THIS_INDEX_FOR:
- MINOR_WORDING_CHANGES_INSIDE_SYNCHRONIZATION_DOCS
- NON_SYNCHRONIZATION_DOMAIN_DOC_CHANGES
- IMPLEMENTATION_FILES
- ORDINARY_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full document content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When a synchronization document is superseded, the index must identify the superseding document and current routing path.

RULE_TYPE: ANTI_PATTERN
RULE_ID: SYNCHRONIZATION_DOMAIN_INDEX_AS_DUPLICATE_SOURCE_OF_TRUTH
APPLIES_TO:
- SYNCHRONIZATION_DOMAIN_INDEX_MAINTENANCE
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Treating this index as a duplicate full source of truth for synchronization behavior is prohibited.
RATIONALE: Duplicate truth drifts from owning synchronization contracts.
ENFORCEMENT: Keep this index as routing and numbering control only.

---

SECTION_ID: SYNCHRONIZATION_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SYNCHRONIZATION_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index routes synchronization-domain source documents.
- The index routes ZPE-SYNC-001 as migrated current.
- The index identifies old APP-013 as historical trace only.
- The index distinguishes synchronization topology from operational truth, state lifecycle, computation, authorization, exception, and implementation scopes.
- The index identifies adjacent truth, computation, authorization, exception, output, and implementation scopes it does not own.
- The index does not redefine owning synchronization contract behavior.
- The index defines when it must be maintained.
- The index blocks untracked numbering drift.
- The index does not authorize implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to discover current synchronization source documents, avoid accidental ZPE-SYNC numbering drift, identify historical APP handoffs, and avoid confusing synchronization doctrine with truth semantics, computational authority, authorization, exception governance, output consumption, or runtime implementation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SYNCHRONIZATION_DOMAIN_SOURCE_INDEX
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: SYNCHRONIZATION_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- SYNCHRONIZATION_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: The synchronization domain source index routes synchronization source discovery but does not own behavior defined by synchronization contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning synchronization source documents for binding synchronization behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: SYNCHRONIZATION_IMPLEMENTATION_NOT_DEFINED_BY_SYNC_INDEX
APPLIES_TO:
- SYNCHRONIZATION_DOMAIN_SOURCE_DISCOVERY
- IMPLEMENTATION_CONTROL
STATEMENT: This index does not define runtime implementation, queue implementation, schema implementation, deployment work, or execution work.
RATIONALE: Synchronization doctrine and runtime implementation are separate source concerns.
ENFORCEMENT: Do not use this index as implementation approval or schema design source.
