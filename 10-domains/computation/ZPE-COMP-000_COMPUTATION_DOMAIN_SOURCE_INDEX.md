DOC_ID: ZPE-COMP-000
DOC_TITLE: Computation Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-06-04
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- COMPUTATION_DOMAIN_SOURCE_INDEX
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY
- COMPUTATION_DOC_ROUTING
- COMPUTATION_DOC_ID_FAMILY_CONTROL
- COMPUTATION_DOMAIN_MIGRATION_ROUTING

OWNS:
- COMPUTATION_DOMAIN_SOURCE_INDEX_PURPOSE
- COMPUTATION_DOMAIN_DISCOVERY_ROUTING
- COMPUTATION_DOMAIN_CONTRACT_INDEX_ENTRIES
- COMPUTATION_DOMAIN_HISTORICAL_TRACE_ENTRIES
- COMPUTATION_DOMAIN_NUMBERING_STATUS_ENTRIES
- COMPUTATION_DOMAIN_INDEX_MAINTENANCE_RULES
- COMPUTATION_DOMAIN_INDEX_ACCEPTANCE_CHECK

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
- SYNCHRONIZATION_TOPOLOGY
- PROPAGATION_TOPOLOGY
- RECALCULATION_TOPOLOGY
- EXCEPTION_GOVERNANCE
- FORMULA_IMPLEMENTATION
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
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
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- COMPUTATION_INDEX
- COMPUTATION_DOMAIN
- DERIVED_STATE
- COMPUTATIONAL_AUTHORITY
- CANONICAL_CALCULATION
- FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION
- AUTHORITATIVE_AGGREGATION
- DERIVATIVE_OWNERSHIP
- SOURCE_DISCOVERY
- DOC_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: COMPUTATION_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- COMPUTATION_DOMAIN_SOURCE_INDEX
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-COMP-000 provides the maintained retrieval-first index for computation-domain source documents so future AI sessions can identify current computation source paths, document ownership lanes, historical APP-numbered trace paths, and migration state before creating, modifying, migrating, or explaining derived state authority, computational authority, canonical calculation ownership, derivative ownership, authoritative aggregation, shared computation reuse, or derivative invalidation doctrine.

DOCTRINE:
This file is the maintained computation-domain index, not the complete repository source of truth.

DOCTRINE:
Owning computation source documents control their declared scope even when this index summarizes them.

DOCTRINE:
When this index conflicts with an ACTIVE owning computation source document, the owning source document controls and this index must be corrected.

DOCTRINE:
ZPE-COMP-001 is migrated current under `10-domains/computation/`.

DOCTRINE:
The old `app/` path for APP-014 is historical trace only after ZPE-COMP-001 is routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_COMPUTATION_DOMAIN_INDEX_BEFORE_COMP_DOC_WORK
APPLIES_TO:
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY
- COMPUTATION_SOURCE_CREATION
- COMPUTATION_SOURCE_MIGRATION
STATEMENT: Computation source work must review this index before assigning a ZPE-COMP DOC_ID, migrating a computation source document, or claiming a new computation ownership lane.
RATIONALE: Computation, synchronization, freshness, lifecycle, output, and truth lanes are adjacent and can drift without a maintained domain index.
ENFORCEMENT: Computation source changes without index review require extra numbering and overlap validation.

---

SECTION_ID: COMPUTATION_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY
- COMPUTATION_DOC_ROUTING

DISCOVERY_RULE:
Computation architecture work must inspect this index and then read the relevant owning computation documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new computation document, review current ZPE-COMP number assignments, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
Computational authority and derivation topology are separate from operational truth semantics and synchronization topology.

DISCOVERY_RULE:
Computation-domain source does not define operational truth semantics, authoritative state lifecycle semantics, synchronization topology, propagation topology, recalculation topology, authorization behavior, exception governance, formula implementation, metric definitions, business rule definitions, runtime implementation, Firestore schema, queue implementation, frontend implementation, backend implementation, cache implementation, payload schema, export formats, UI layout, or component design.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md` for current derived state authority, computational authority, canonical calculation ownership, derivative ownership, authoritative aggregation, calculation authority isolation, derivative trust propagation, derivative invalidation authority, and shared computation reuse behavior.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md` for current operational formula semantics, derived metric calculation meaning, pace semantics, projection semantics, what-it-takes semantics, needed-per-day semantics, close-ratio semantics, projected finish semantics, and projected gap or surplus semantics.

DISCOVERY_RULE:
The old APP-014 path may be read only as historical migration trace after ZPE-COMP-001 is routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: COMP_INDEX_DOES_NOT_REPLACE_OWNING_COMP_DOCS
APPLIES_TO:
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning computation documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding computation-domain conclusions must rely on owning computation source document content, not this index alone.

---

SECTION_ID: COMPUTATION_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- COMPUTATION_DOMAIN_CONTRACT_INDEX
- COMPUTATION_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-COMP-001
DOC_TITLE: Derived State and Computational Authority Topology Contract
CURRENT_PATH: 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-014
HISTORICAL_OLD_PATH: app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines derived state authority, computational authority, canonical calculation ownership, authoritative derivation semantics, derivative ownership, authoritative derivation dependency semantics, authoritative aggregation semantics, calculation authority isolation, derived-state invalidation authority, shared computation reuse, and deterministic derivation semantics.
PRIMARY_ROUTING_USE: Read before defining computational authority, derived operational state, canonical calculation ownership, equivalent operational meaning, authoritative aggregation, derivative trust propagation, shared derived output reuse, derivative invalidation, calculation authority isolation, or deterministic derivation behavior.

INDEX_ENTRY:
DOC_ID: ZPE-COMP-002
DOC_TITLE: Operational Formula and Derived Metric Calculation Contract
CURRENT_PATH: 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines operational formula meaning, derived metric calculation semantics, pace semantics, projection semantics, what-it-takes and needed-per-day semantics, close-ratio interpretation boundaries, projected finish semantics, projected gap and surplus semantics, and formula input/output authority handoffs.
PRIMARY_ROUTING_USE: Read before defining or interpreting pace, projection, what-it-takes, needed-per-day, close-ratio, projected finish, projected gap, projected surplus, or related derived metric formula semantics.

---

SECTION_ID: COMPUTATION_DOMAIN_HISTORICAL_TRACE_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- COMPUTATION_DOMAIN_MIGRATION_ROUTING
- HISTORICAL_TRACE_ROUTING

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-014
OLD_PATH: app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
TARGET_DOC_ID: ZPE-COMP-001
TARGET_PATH: 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

---

SECTION_ID: COMPUTATION_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- COMPUTATION_DOC_ID_FAMILY_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-COMP-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained computation-domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-COMP-001
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-014
HISTORICAL_OLD_PATH: app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-COMP-002
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
NOTES: Operational formula and derived metric calculation semantics source.

NUMBERING_STATUS:
DOC_ID: ZPE-COMP-003
STATUS: NEXT_UNASSIGNED_AFTER_FORMULA_SEMANTICS_SOURCE
PATH: NONE
NOTES: Do not assign ZPE-COMP-003 until the computation domain explicitly needs a new computation source document.

RULE_TYPE: REQUIREMENT
RULE_ID: COMPUTATION_DOMAIN_INDEX_UPDATED_WITH_COMP_DOC_CHANGES
APPLIES_TO:
- COMPUTATION_DOMAIN_INDEX_MAINTENANCE
- COMPUTATION_SOURCE_DOCUMENT_CREATION
- COMPUTATION_SOURCE_DOCUMENT_SUPERSESSION
- COMPUTATION_SOURCE_MIGRATION
STATEMENT: This index must be updated when a computation document is created, renamed, superseded, retired, renumbered, migrated, or materially changes its ownership lane.
RATIONALE: The index is useful only if it reflects current computation source routing.
ENFORCEMENT: Computation source changes that do not update this index require follow-up index correction.

---

SECTION_ID: COMPUTATION_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPUTATION_DOMAIN_INDEX_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- COMPUTATION_DOCUMENT_CREATED
- COMPUTATION_DOCUMENT_RENAMED
- COMPUTATION_DOCUMENT_RENUMBERED
- COMPUTATION_DOCUMENT_SUPERSEDED
- COMPUTATION_DOCUMENT_RETIRED
- COMPUTATION_DOCUMENT_STATUS_CHANGED
- COMPUTATION_DOCUMENT_OWNERSHIP_LANE_MATERIALLY_CHANGED
- COMPUTATION_DOCUMENT_MIGRATED
- COMPUTATION_DOC_ID_ASSIGNED
- NEXT_COMPUTATION_DOC_ID_CHANGED
- COMPUTATION_DOMAIN_HANDOFF_STATUS_CHANGED

DO_NOT_UPDATE_THIS_INDEX_FOR:
- MINOR_WORDING_CHANGES_INSIDE_COMPUTATION_DOCS
- NON_COMPUTATION_DOMAIN_DOC_CHANGES
- IMPLEMENTATION_FILES
- ORDINARY_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full document content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When a computation document is superseded, the index must identify the superseding document and current routing path.

RULE_TYPE: ANTI_PATTERN
RULE_ID: COMPUTATION_DOMAIN_INDEX_AS_DUPLICATE_SOURCE_OF_TRUTH
APPLIES_TO:
- COMPUTATION_DOMAIN_INDEX_MAINTENANCE
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Treating this index as a duplicate full source of truth for computation behavior is prohibited.
RATIONALE: Duplicate truth drifts from owning computation contracts.
ENFORCEMENT: Keep this index as routing and numbering control only.

---

SECTION_ID: COMPUTATION_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- COMPUTATION_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index routes computation-domain source documents.
- The index routes ZPE-COMP-001 as migrated current.
- The index routes ZPE-COMP-002 as current formula semantics source.
- The index identifies old APP-014 as historical trace only.
- The index distinguishes computational authority from operational truth, state lifecycle, synchronization, propagation, recalculation, authorization, exception, formula, metric, and implementation scopes.
- The index identifies adjacent truth, lifecycle, synchronization, authorization, exception, output, and implementation scopes it does not own.
- The index does not redefine owning computation contract behavior.
- The index defines when it must be maintained.
- The index blocks untracked numbering drift.
- The index does not authorize implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to discover current computation source documents, avoid accidental ZPE-COMP numbering drift, identify historical APP handoffs, and avoid confusing computational authority doctrine with truth semantics, synchronization topology, authorization, exception governance, formula implementation, metric definitions, business rule definitions, output consumption, or runtime implementation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- COMPUTATION_DOMAIN_SOURCE_INDEX
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: COMPUTATION_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- COMPUTATION_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: The computation domain source index routes computation source discovery but does not own behavior defined by computation contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning computation source documents for binding computation behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: COMPUTATION_IMPLEMENTATION_NOT_DEFINED_BY_COMP_INDEX
APPLIES_TO:
- COMPUTATION_DOMAIN_SOURCE_DISCOVERY
- IMPLEMENTATION_CONTROL
STATEMENT: This index does not define runtime implementation, formula implementation, metric definitions, schema implementation, deployment work, or execution work.
RATIONALE: Computation doctrine and runtime implementation are separate source concerns.
ENFORCEMENT: Do not use this index as implementation approval, formula definition, metric definition, schema design, or code-execution source.
