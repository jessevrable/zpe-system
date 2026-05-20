DOC_ID: ZPE-EXCEPTION-000
DOC_TITLE: Exception Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- EXCEPTION_DOMAIN_SOURCE_INDEX
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY
- EXCEPTION_DOC_ROUTING
- EXCEPTION_DOC_ID_FAMILY_CONTROL
- EXCEPTION_DOMAIN_MIGRATION_ROUTING

OWNS:
- EXCEPTION_DOMAIN_SOURCE_INDEX_PURPOSE
- EXCEPTION_DOMAIN_DISCOVERY_ROUTING
- EXCEPTION_DOMAIN_CONTRACT_INDEX_ENTRIES
- EXCEPTION_DOMAIN_HISTORICAL_TRACE_ENTRIES
- EXCEPTION_DOMAIN_NUMBERING_STATUS_ENTRIES
- EXCEPTION_DOMAIN_INDEX_MAINTENANCE_RULES
- EXCEPTION_DOMAIN_INDEX_ACCEPTANCE_CHECK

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
- COMPUTATIONAL_AUTHORITY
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
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- EXCEPTION_INDEX
- EXCEPTION_DOMAIN
- OPERATIONAL_EXCEPTION
- OVERRIDE_GOVERNANCE
- OPERATIONAL_DEVIATION
- EXCEPTION_CONTINUITY
- SOURCE_DISCOVERY
- DOC_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: EXCEPTION_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- EXCEPTION_DOMAIN_SOURCE_INDEX
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-EXCEPTION-000 provides the maintained retrieval-first index for exception-domain source documents so future AI sessions can identify current exception source paths, document ownership lanes, historical APP-numbered trace paths, and migration state before creating, modifying, migrating, or explaining operational exception governance, override governance, operational deviation governance, exception continuity, exception expiration, or exception drift-prevention doctrine.

DOCTRINE:
This file is the maintained exception-domain index, not the complete repository source of truth.

DOCTRINE:
Owning exception source documents control their declared scope even when this index summarizes them.

DOCTRINE:
When this index conflicts with an ACTIVE owning exception source document, the owning source document controls and this index must be corrected.

DOCTRINE:
ZPE-EXCEPTION-001 is migrated current under `10-domains/exceptions/`.

DOCTRINE:
The old `app/` path for APP-016 is historical trace only after ZPE-EXCEPTION-001 is routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_EXCEPTION_DOMAIN_INDEX_BEFORE_EXCEPTION_DOC_WORK
APPLIES_TO:
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY
- EXCEPTION_SOURCE_CREATION
- EXCEPTION_SOURCE_MIGRATION
STATEMENT: Exception source work must review this index before assigning a ZPE-EXCEPTION DOC_ID, migrating an exception source document, or claiming a new exception ownership lane.
RATIONALE: Exception governance, authorization, truth, lifecycle, synchronization, computation, output, and workflow lanes are adjacent and can drift without a maintained domain index.
ENFORCEMENT: Exception source changes without index review require extra numbering and overlap validation.

---

SECTION_ID: EXCEPTION_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY
- EXCEPTION_DOC_ROUTING

DISCOVERY_RULE:
Exception architecture work must inspect this index and then read the relevant owning exception documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new exception document, review current ZPE-EXCEPTION number assignments, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
Exception governance is separate from authorization, operational truth, lifecycle, synchronization, computation, correction workflow, and implementation authority.

DISCOVERY_RULE:
Exception-domain source does not define authorization behavior, role/scope semantics, operational truth semantics, authoritative state lifecycle semantics, synchronization topology, propagation topology, recalculation topology, computational authority, formula implementation, metric definitions, business rule definitions, runtime implementation, Firestore schema, queue implementation, frontend implementation, backend implementation, cache implementation, payload schema, export formats, UI layout, or component design.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md` for current operational exception governance, operational override governance, operational deviation governance, emergency operational deviation context, temporary operational deviation, exception continuity, exception traceability, exception expiration, exception boundary, and exception drift-prevention behavior.

DISCOVERY_RULE:
The old APP-016 path may be read only as historical migration trace after ZPE-EXCEPTION-001 is routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: EXCEPTION_INDEX_DOES_NOT_REPLACE_OWNING_EXCEPTION_DOCS
APPLIES_TO:
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning exception documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding exception-domain conclusions must rely on owning exception source document content, not this index alone.

---

SECTION_ID: EXCEPTION_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- EXCEPTION_DOMAIN_CONTRACT_INDEX
- EXCEPTION_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-EXCEPTION-001
DOC_TITLE: Operational Exception and Override Governance Contract
CURRENT_PATH: 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-016
HISTORICAL_OLD_PATH: app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines operational exception governance, operational override governance, operational deviation governance, emergency operational deviation contexts, temporary operational deviations, exception continuity semantics, exception traceability, exception expiration, exception boundaries, and exception drift prevention.
PRIMARY_ROUTING_USE: Read before defining operational exceptions, overrides, temporary deviations, emergency deviation contexts, exception continuity, exception expiration, exception traceability, exception governance boundaries, or exception drift-prevention behavior.

---

SECTION_ID: EXCEPTION_DOMAIN_HISTORICAL_TRACE_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- EXCEPTION_DOMAIN_MIGRATION_ROUTING
- HISTORICAL_TRACE_ROUTING

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-016
OLD_PATH: app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
TARGET_DOC_ID: ZPE-EXCEPTION-001
TARGET_PATH: 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

---

SECTION_ID: EXCEPTION_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- EXCEPTION_DOC_ID_FAMILY_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-EXCEPTION-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained exception-domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-EXCEPTION-001
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-016
HISTORICAL_OLD_PATH: app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-EXCEPTION-002
STATUS: NEXT_UNASSIGNED_AFTER_MIGRATION_DECISION
PATH: NONE
NOTES: Do not assign ZPE-EXCEPTION-002 until the exception domain explicitly needs a new exception source document.

RULE_TYPE: REQUIREMENT
RULE_ID: EXCEPTION_DOMAIN_INDEX_UPDATED_WITH_EXCEPTION_DOC_CHANGES
APPLIES_TO:
- EXCEPTION_DOMAIN_INDEX_MAINTENANCE
- EXCEPTION_SOURCE_DOCUMENT_CREATION
- EXCEPTION_SOURCE_DOCUMENT_SUPERSESSION
- EXCEPTION_SOURCE_MIGRATION
STATEMENT: This index must be updated when an exception document is created, renamed, superseded, retired, renumbered, migrated, or materially changes its ownership lane.
RATIONALE: The index is useful only if it reflects current exception source routing.
ENFORCEMENT: Exception source changes that do not update this index require follow-up index correction.

---

SECTION_ID: EXCEPTION_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXCEPTION_DOMAIN_INDEX_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- EXCEPTION_DOCUMENT_CREATED
- EXCEPTION_DOCUMENT_RENAMED
- EXCEPTION_DOCUMENT_RENUMBERED
- EXCEPTION_DOCUMENT_SUPERSEDED
- EXCEPTION_DOCUMENT_RETIRED
- EXCEPTION_DOCUMENT_STATUS_CHANGED
- EXCEPTION_DOCUMENT_OWNERSHIP_LANE_MATERIALLY_CHANGED
- EXCEPTION_DOCUMENT_MIGRATED
- EXCEPTION_DOC_ID_ASSIGNED
- NEXT_EXCEPTION_DOC_ID_CHANGED
- EXCEPTION_DOMAIN_HANDOFF_STATUS_CHANGED

DO_NOT_UPDATE_THIS_INDEX_FOR:
- MINOR_WORDING_CHANGES_INSIDE_EXCEPTION_DOCS
- NON_EXCEPTION_DOMAIN_DOC_CHANGES
- IMPLEMENTATION_FILES
- ORDINARY_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full document content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When an exception document is superseded, the index must identify the superseding document and current routing path.

RULE_TYPE: ANTI_PATTERN
RULE_ID: EXCEPTION_DOMAIN_INDEX_AS_DUPLICATE_SOURCE_OF_TRUTH
APPLIES_TO:
- EXCEPTION_DOMAIN_INDEX_MAINTENANCE
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Treating this index as a duplicate full source of truth for exception behavior is prohibited.
RATIONALE: Duplicate truth drifts from owning exception contracts.
ENFORCEMENT: Keep this index as routing and numbering control only.

---

SECTION_ID: EXCEPTION_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- EXCEPTION_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index routes exception-domain source documents.
- The index routes ZPE-EXCEPTION-001 as migrated current.
- The index identifies old APP-016 as historical trace only.
- The index distinguishes exception governance from authorization, truth, lifecycle, synchronization, computation, correction workflow, formula, metric, and implementation scopes.
- The index identifies adjacent authorization, truth, lifecycle, synchronization, computation, activity, output, and implementation scopes it does not own.
- The index does not redefine owning exception contract behavior.
- The index defines when it must be maintained.
- The index blocks untracked numbering drift.
- The index does not authorize implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to discover current exception source documents, avoid accidental ZPE-EXCEPTION numbering drift, identify historical APP handoffs, and avoid confusing exception governance doctrine with authorization, truth semantics, lifecycle semantics, synchronization topology, computational authority, formula implementation, metric definitions, business rule definitions, correction workflow mechanics, output consumption, or runtime implementation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- EXCEPTION_DOMAIN_SOURCE_INDEX
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: EXCEPTION_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- EXCEPTION_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: The exception domain source index routes exception source discovery but does not own behavior defined by exception contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning exception source documents for binding exception behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: EXCEPTION_IMPLEMENTATION_NOT_DEFINED_BY_EXCEPTION_INDEX
APPLIES_TO:
- EXCEPTION_DOMAIN_SOURCE_DISCOVERY
- IMPLEMENTATION_CONTROL
STATEMENT: This index does not define runtime implementation, schema implementation, queue implementation, deployment work, or execution work.
RATIONALE: Exception doctrine and runtime implementation are separate source concerns.
ENFORCEMENT: Do not use this index as implementation approval, schema design, queue design, or code-execution source.
