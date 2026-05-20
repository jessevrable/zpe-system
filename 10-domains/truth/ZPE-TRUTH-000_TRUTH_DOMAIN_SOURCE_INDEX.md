DOC_ID: ZPE-TRUTH-000
DOC_TITLE: Truth Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- TRUTH_DOMAIN_SOURCE_INDEX
- TRUTH_DOMAIN_SOURCE_DISCOVERY
- TRUTH_DOC_ROUTING
- TRUTH_DOC_ID_FAMILY_CONTROL
- TRUTH_DOMAIN_MIGRATION_ROUTING

OWNS:
- TRUTH_DOMAIN_SOURCE_INDEX_PURPOSE
- TRUTH_DOMAIN_DISCOVERY_ROUTING
- TRUTH_DOMAIN_CONTRACT_INDEX_ENTRIES
- TRUTH_DOMAIN_HISTORICAL_TRACE_ENTRIES
- TRUTH_DOMAIN_NUMBERING_STATUS_ENTRIES
- TRUTH_DOMAIN_INDEX_MAINTENANCE_RULES
- TRUTH_DOMAIN_INDEX_ACCEPTANCE_CHECK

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
- SYNCHRONIZATION_TOPOLOGY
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
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- TRUTH_INDEX
- TRUTH_DOMAIN
- OPERATIONAL_TRUTH
- FRESHNESS
- LIFECYCLE
- INVALIDATION
- SOURCE_DISCOVERY
- DOC_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: TRUTH_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- TRUTH_DOMAIN_SOURCE_INDEX
- TRUTH_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-TRUTH-000 provides the maintained retrieval-first index for truth-domain source documents so future AI sessions can identify current truth source paths, document ownership lanes, historical APP-numbered trace paths, and migration state before creating, modifying, migrating, or explaining operational truth, freshness, officiality, validity, invalidation, restoration, or lifecycle doctrine.

DOCTRINE:
This file is the maintained truth-domain index, not the complete repository source of truth.

DOCTRINE:
Owning truth source documents control their declared scope even when this index summarizes them.

DOCTRINE:
When this index conflicts with an ACTIVE owning truth source document, the owning source document controls and this index must be corrected.

DOCTRINE:
ZPE-TRUTH-001 and ZPE-TRUTH-002 are migrated current under `10-domains/truth/`.

DOCTRINE:
Old `app/` paths for APP-012 and APP-015 are historical trace only after corresponding ZPE-TRUTH documents are routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_TRUTH_DOMAIN_INDEX_BEFORE_TRUTH_DOC_WORK
APPLIES_TO:
- TRUTH_DOMAIN_SOURCE_DISCOVERY
- TRUTH_SOURCE_CREATION
- TRUTH_SOURCE_MIGRATION
STATEMENT: Truth source work must review this index before assigning a ZPE-TRUTH DOC_ID, migrating a truth source document, or claiming a new truth ownership lane.
RATIONALE: Truth, freshness, lifecycle, synchronization, and computation lanes are adjacent and can drift without a maintained domain index.
ENFORCEMENT: Truth source changes without index review require extra numbering and overlap validation.

---

SECTION_ID: TRUTH_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TRUTH_DOMAIN_SOURCE_DISCOVERY
- TRUTH_DOC_ROUTING

DISCOVERY_RULE:
Truth architecture work must inspect this index and then read the relevant owning truth documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new truth document, review current ZPE-TRUTH number assignments, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
Operational truth/freshness semantics and authoritative state lifecycle/invalidation semantics are separate truth-domain lanes.

DISCOVERY_RULE:
Truth-domain source does not define synchronization topology, computational authority, exception governance, runtime implementation, Firestore schema, queue implementation, frontend implementation, backend implementation, cache implementation, payload schema, export formats, UI layout, or component design.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md` for current operational truth and freshness semantics.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md` for current authoritative state lifecycle and invalidation semantics.

DISCOVERY_RULE:
Old APP-012 and APP-015 paths may be read only as historical migration trace after corresponding ZPE-TRUTH documents are routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: TRUTH_INDEX_DOES_NOT_REPLACE_OWNING_TRUTH_DOCS
APPLIES_TO:
- TRUTH_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning truth documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding truth-domain conclusions must rely on owning truth source document content, not this index alone.

---

SECTION_ID: TRUTH_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- TRUTH_DOMAIN_CONTRACT_INDEX
- TRUTH_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-TRUTH-001
DOC_TITLE: Operational Truth and Freshness Semantics Contract
CURRENT_PATH: 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-012
HISTORICAL_OLD_PATH: app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines operational truth semantics, freshness semantics, officiality semantics, queue-backed truth semantics, propagation semantics, trust semantics, and semantic boundaries between visible, optimistic, submitted, validated, official, finalized, synchronized, stale, invalidated, recalculation-pending, and export-safe state.
PRIMARY_ROUTING_USE: Read before defining operational truth, visible-vs-official state, stale-vs-invalid state, official-vs-finalized state, export officiality, queue-backed truth, or trust communication semantics.

INDEX_ENTRY:
DOC_ID: ZPE-TRUTH-002
DOC_TITLE: Authoritative State Lifecycle and Invalidation Semantics Contract
CURRENT_PATH: 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-015
HISTORICAL_OLD_PATH: app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines authoritative state lifecycle semantics, validity semantics, invalidation semantics, authoritative replacement, superseded authoritative state, operational survivability, restoration, retirement, and invalidation containment.
PRIMARY_ROUTING_USE: Read before defining validity, invalidity, lifecycle transitions, supersession, replacement, restoration, retirement, survivability, or invalidation authority semantics.

---

SECTION_ID: TRUTH_DOMAIN_HISTORICAL_TRACE_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- TRUTH_DOMAIN_MIGRATION_ROUTING
- HISTORICAL_TRACE_ROUTING

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-012
OLD_PATH: app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
TARGET_DOC_ID: ZPE-TRUTH-001
TARGET_PATH: 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-015
OLD_PATH: app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
TARGET_DOC_ID: ZPE-TRUTH-002
TARGET_PATH: 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

---

SECTION_ID: TRUTH_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- TRUTH_DOC_ID_FAMILY_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-TRUTH-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained truth-domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-TRUTH-001
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-012
HISTORICAL_OLD_PATH: app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-TRUTH-002
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-015
HISTORICAL_OLD_PATH: app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-TRUTH-003
STATUS: NEXT_UNASSIGNED_AFTER_MIGRATION_DECISION
PATH: NONE
NOTES: Do not assign ZPE-TRUTH-003 until the truth domain explicitly needs a new truth source document.

RULE_TYPE: REQUIREMENT
RULE_ID: TRUTH_DOMAIN_INDEX_UPDATED_WITH_TRUTH_DOC_CHANGES
APPLIES_TO:
- TRUTH_DOMAIN_INDEX_MAINTENANCE
- TRUTH_SOURCE_DOCUMENT_CREATION
- TRUTH_SOURCE_DOCUMENT_SUPERSESSION
- TRUTH_SOURCE_MIGRATION
STATEMENT: This index must be updated when a truth document is created, renamed, superseded, retired, renumbered, migrated, or materially changes its ownership lane.
RATIONALE: The index is useful only if it reflects current truth source routing.
ENFORCEMENT: Truth source changes that do not update this index require follow-up index correction.

---

SECTION_ID: TRUTH_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TRUTH_DOMAIN_INDEX_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- TRUTH_DOCUMENT_CREATED
- TRUTH_DOCUMENT_RENAMED
- TRUTH_DOCUMENT_RENUMBERED
- TRUTH_DOCUMENT_SUPERSEDED
- TRUTH_DOCUMENT_RETIRED
- TRUTH_DOCUMENT_STATUS_CHANGED
- TRUTH_DOCUMENT_OWNERSHIP_LANE_MATERIALLY_CHANGED
- TRUTH_DOCUMENT_MIGRATED
- TRUTH_DOC_ID_ASSIGNED
- NEXT_TRUTH_DOC_ID_CHANGED
- TRUTH_DOMAIN_HANDOFF_STATUS_CHANGED

DO_NOT_UPDATE_THIS_INDEX_FOR:
- MINOR_WORDING_CHANGES_INSIDE_TRUTH_DOCS
- NON_TRUTH_DOMAIN_DOC_CHANGES
- IMPLEMENTATION_FILES
- ORDINARY_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full document content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When a truth document is superseded, the index must identify the superseding document and current routing path.

RULE_TYPE: ANTI_PATTERN
RULE_ID: TRUTH_DOMAIN_INDEX_AS_DUPLICATE_SOURCE_OF_TRUTH
APPLIES_TO:
- TRUTH_DOMAIN_INDEX_MAINTENANCE
- TRUTH_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Treating this index as a duplicate full source of truth for truth behavior is prohibited.
RATIONALE: Duplicate truth drifts from owning truth contracts.
ENFORCEMENT: Keep this index as routing and numbering control only.

---

SECTION_ID: TRUTH_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- TRUTH_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index routes truth-domain source documents.
- The index routes ZPE-TRUTH-001 and ZPE-TRUTH-002 as migrated current.
- The index identifies old APP paths for APP-012 and APP-015 as historical trace only.
- The index distinguishes operational truth/freshness semantics from lifecycle/invalidation semantics.
- The index identifies adjacent synchronization, computation, authorization, exception, and implementation scopes it does not own.
- The index does not redefine owning truth contract behavior.
- The index defines when it must be maintained.
- The index blocks untracked numbering drift.
- The index does not authorize implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to discover current truth source documents, avoid accidental ZPE-TRUTH numbering drift, identify historical APP handoffs, and avoid confusing truth doctrine with synchronization, computation, authorization, exception governance, or runtime implementation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- TRUTH_DOMAIN_SOURCE_INDEX
- TRUTH_DOMAIN_SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: TRUTH_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- TRUTH_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: The truth domain source index routes truth source discovery but does not own behavior defined by truth contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning truth source documents for binding truth behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: TRUTH_IMPLEMENTATION_NOT_DEFINED_BY_TRUTH_INDEX
APPLIES_TO:
- TRUTH_DOMAIN_SOURCE_DISCOVERY
- IMPLEMENTATION_CONTROL
STATEMENT: This index does not define runtime implementation, queue implementation, schema implementation, deployment work, or execution work.
RATIONALE: Truth doctrine and runtime implementation are separate source concerns.
ENFORCEMENT: Do not use this index as implementation approval or schema design source.
