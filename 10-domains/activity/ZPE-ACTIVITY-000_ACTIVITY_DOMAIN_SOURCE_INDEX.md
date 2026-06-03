DOC_ID: ZPE-ACTIVITY-000
DOC_TITLE: Activity Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-06-03
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- ACTIVITY_DOMAIN_SOURCE_DISCOVERY
- ACTIVITY_DOC_ID_ROUTING
- ACTIVITY_MIGRATION_ROUTING
- ACTIVITY_INDEX_MAINTENANCE

OWNS:
- ACTIVITY_DOMAIN_SOURCE_INDEX_PURPOSE
- ACTIVITY_DOMAIN_DISCOVERY_ROUTING
- ACTIVITY_DOMAIN_CONTRACT_INDEX_ENTRIES
- ACTIVITY_DOMAIN_MIGRATION_ROUTE_ENTRIES
- ACTIVITY_DOMAIN_NUMBERING_STATUS_ENTRIES
- ACTIVITY_DOMAIN_INDEX_MAINTENANCE_RULES
- ACTIVITY_DOMAIN_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- APPLICATION_BOUNDARY_BEHAVIOR
- APPLICATION_RUNTIME_BEHAVIOR
- ACTIVITY_ENTRY_BEHAVIOR
- ACTIVITY_METRIC_BEHAVIOR
- ACTIVITY_STATE_BEHAVIOR
- ACTIVITY_CORRECTION_BEHAVIOR
- ACTIVITY_AUDIT_BEHAVIOR
- OUTPUT_CONSUMPTION_BEHAVIOR
- AUTHORIZATION_BEHAVIOR
- OPERATIONAL_TRUTH_SEMANTICS
- SYNCHRONIZATION_TOPOLOGY
- COMPUTATIONAL_AUTHORITY
- EXCEPTION_GOVERNANCE
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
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
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- ACTIVITY_INDEX
- ACTIVITY_DOMAIN
- SOURCE_DISCOVERY
- DOC_ROUTING
- DOC_ID_RECLASSIFICATION
- MIGRATION_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: ACTIVITY_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- ACTIVITY_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-ACTIVITY-000 provides the maintained retrieval-first index for activity-domain source documents so future AI sessions can identify current activity source paths, historical APP trace references, document ownership lanes, DOC_ID routing, numbering status, and migration state before creating, modifying, migrating, or explaining activity-domain doctrine.

DOCTRINE:
This file is the maintained activity-domain index, not the complete repository source of truth.

DOCTRINE:
Owning activity source documents control their declared behavior scope after routing identifies them.

DOCTRINE:
This index routes discovery, numbering, and migration for activity-domain source but must not replace owning source document metadata or behavior.

DOCTRINE:
ZPE-ACTIVITY-001 through ZPE-ACTIVITY-006 are the current retrieval-first source documents for migrated or created activity-domain doctrine.

DOCTRINE:
ZPE-APP-003 through ZPE-APP-007 are historical trace references for the activity migration and must not be used as current activity-domain source after the corresponding ZPE-ACTIVITY document exists and is routed current here.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_ACTIVITY_DOMAIN_INDEX_BEFORE_ACTIVITY_DOC_WORK
APPLIES_TO:
- ACTIVITY_DOMAIN_SOURCE_DISCOVERY
- ACTIVITY_SOURCE_DOCUMENT_CREATION
- ACTIVITY_SOURCE_DOCUMENT_MIGRATION
STATEMENT: Activity-domain source work must review this index before assigning a DOC_ID, migrating an activity source document, or claiming a new activity ownership lane.
RATIONALE: Activity-domain source contains adjacent workflow, metric, state, correction, and audit authority lanes that can drift without maintained routing.
ENFORCEMENT: Activity source changes without index review require extra numbering, ownership-overlap, and migration-route validation.

---

SECTION_ID: ACTIVITY_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DOMAIN_SOURCE_DISCOVERY
- ACTIVITY_DOC_ID_ROUTING

DISCOVERY_RULE:
Activity-domain architecture work must inspect this index and then read the relevant owning activity documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new activity-domain document, review current activity number assignments, historical APP trace references, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
If repository search fails to surface an activity document referenced by this index, verify by direct path before assuming the document is absent.

DISCOVERY_RULE:
Activity source is current retrieval-first source only when the target ZPE-ACTIVITY document exists at the target path and this index routes it as current.

RULE_TYPE: REQUIREMENT
RULE_ID: INDEX_DOES_NOT_REPLACE_OWNING_ACTIVITY_DOCS
APPLIES_TO:
- ACTIVITY_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning activity documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding activity-domain architecture conclusions must rely on owning source document content, not this index alone.

---

SECTION_ID: ACTIVITY_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- ACTIVITY_DOMAIN_CONTRACT_INDEX
- ACTIVITY_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-ACTIVITY-001
DOC_TITLE: Activity Entry Workflow Contract
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-003
HISTORICAL_OLD_PATH: app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes activity entry workflow, activity edit workflow, official completion boundary, shared visibility boundary, and optimistic display boundary source.
PRIMARY_ROUTING_USE: Read before defining or changing activity entry, edit, validation, optimistic display, official completion, shared visibility, failure, refresh, or workflow trace behavior.

INDEX_ENTRY:
DOC_ID: ZPE-ACTIVITY-002
DOC_TITLE: Activity Metric Boundary Contract
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-004
HISTORICAL_OLD_PATH: app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes activity metric boundary, metric category, metric identity, metric value, input metric, derived metric, display metric, compensation-adjacent, and scoring-adjacent source.
PRIMARY_ROUTING_USE: Read before defining or changing activity metric identity, activity metric value rules, input metric boundaries, derived metric boundaries, display metric boundaries, or metric validation boundaries.

INDEX_ENTRY:
DOC_ID: ZPE-ACTIVITY-003
DOC_TITLE: Activity State Source Contract
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-005
HISTORICAL_OLD_PATH: app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes activity state source authority, official activity state, shared-visible activity state, export-safe activity state, and activity state authority boundary source.
PRIMARY_ROUTING_USE: Read before defining or changing activity state source authority, official activity state, shared-visible state, export-safe state, corrected state, rejected state, or historical activity state behavior.

INDEX_ENTRY:
DOC_ID: ZPE-ACTIVITY-004
DOC_TITLE: Activity Correction and Supersession Workflow Contract
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-006
HISTORICAL_OLD_PATH: app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes activity correction workflow, supersession workflow, void workflow, historical preservation, and activity reconciliation boundary source.
PRIMARY_ROUTING_USE: Read before defining or changing official activity correction, supersession, voiding, historical preservation, correction lineage, or shared-output reconciliation behavior.

INDEX_ENTRY:
DOC_ID: ZPE-ACTIVITY-005
DOC_TITLE: Activity Audit and Trace Boundary Contract
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-007
HISTORICAL_OLD_PATH: app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes activity audit boundary, activity trace boundary, traceability, reconstructability, and lineage boundary source.
PRIMARY_ROUTING_USE: Read before defining or changing activity audit behavior, traceability behavior, reconstructable operational lineage, correction lineage trace, or shared-output/export trace expectations.

INDEX_ENTRY:
DOC_ID: ZPE-ACTIVITY-006
DOC_TITLE: Activity Business Metric Catalog Contract
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
HISTORICAL_OLD_DOC_ID: NONE
HISTORICAL_OLD_PATH: NONE
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes canonical activity business metric catalog, official activity metric identities, metric business meanings, Allstate/non-Allstate item classification, pyramid-related metric references, and metric meaning usage boundaries.
PRIMARY_ROUTING_USE: Read after ZPE-ACTIVITY-002 when defining or interpreting the business meaning of calls, talk time, quotes, sold policies, Allstate items, non-Allstate items, premium, households, bundled households, referrals, or pyramid-related metric references.

---

SECTION_ID: ACTIVITY_DOMAIN_MIGRATION_ROUTE_ENTRIES
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- ACTIVITY_MIGRATION_ROUTING
- ACTIVITY_DOC_ID_ROUTING

MIGRATION_ROUTE:
OLD_DOC_ID: ZPE-APP-003
OLD_PATH: app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
TARGET_DOC_ID: ZPE-ACTIVITY-001
TARGET_PATH: 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
MIGRATION_ACTION: OPTION_B_RECLASSIFICATION_COMPLETED
TRACE_STATUS: HISTORICAL_TRACE_ONLY

MIGRATION_ROUTE:
OLD_DOC_ID: ZPE-APP-004
OLD_PATH: app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
TARGET_DOC_ID: ZPE-ACTIVITY-002
TARGET_PATH: 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
MIGRATION_ACTION: OPTION_B_RECLASSIFICATION_COMPLETED
TRACE_STATUS: HISTORICAL_TRACE_ONLY

MIGRATION_ROUTE:
OLD_DOC_ID: ZPE-APP-005
OLD_PATH: app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md
TARGET_DOC_ID: ZPE-ACTIVITY-003
TARGET_PATH: 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
MIGRATION_ACTION: OPTION_B_RECLASSIFICATION_COMPLETED
TRACE_STATUS: HISTORICAL_TRACE_ONLY

MIGRATION_ROUTE:
OLD_DOC_ID: ZPE-APP-006
OLD_PATH: app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
TARGET_DOC_ID: ZPE-ACTIVITY-004
TARGET_PATH: 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
MIGRATION_ACTION: OPTION_B_RECLASSIFICATION_COMPLETED
TRACE_STATUS: HISTORICAL_TRACE_ONLY

MIGRATION_ROUTE:
OLD_DOC_ID: ZPE-APP-007
OLD_PATH: app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
TARGET_DOC_ID: ZPE-ACTIVITY-005
TARGET_PATH: 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
MIGRATION_ACTION: OPTION_B_RECLASSIFICATION_COMPLETED
TRACE_STATUS: HISTORICAL_TRACE_ONLY

MIGRATION_RULE:
Old APP activity documents are no longer current activity source after their corresponding ZPE-ACTIVITY documents are created, verified, and routed current in this index.

MIGRATION_RULE:
Old APP activity document references may remain only as historical trace references, supersession references, or migration audit references until old files are removed or archived by explicit cleanup action.

MIGRATION_RULE:
Future migrated activity source discovery must route to ZPE-ACTIVITY-001 through ZPE-ACTIVITY-005, not APP-003 through APP-007.

MIGRATION_RULE:
ZPE-ACTIVITY-006 is created-current activity source with no historical APP lineage and must not be assigned a historical APP trace reference.

---

SECTION_ID: ACTIVITY_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- ACTIVITY_DOC_ID_ROUTING
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained activity-domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-001
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-003
HISTORICAL_OLD_PATH: app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-002
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-004
HISTORICAL_OLD_PATH: app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-003
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-005
HISTORICAL_OLD_PATH: app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-004
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-006
HISTORICAL_OLD_PATH: app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-005
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-007
HISTORICAL_OLD_PATH: app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-006
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
HISTORICAL_OLD_DOC_ID: NONE
HISTORICAL_OLD_PATH: NONE
NOTES: Created-current activity-domain source for activity business metric catalog and metric business meaning boundaries.

NUMBERING_STATUS:
DOC_ID: ZPE-ACTIVITY-007
STATUS: NEXT_UNASSIGNED
PATH: NONE
NOTES: Next available activity-domain DOC_ID after activity business metric catalog source.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_DOMAIN_INDEX_UPDATED_WITH_ACTIVITY_DOC_CHANGES
APPLIES_TO:
- ACTIVITY_INDEX_MAINTENANCE
- ACTIVITY_SOURCE_DOCUMENT_CREATION
- ACTIVITY_SOURCE_DOCUMENT_SUPERSESSION
- ACTIVITY_SOURCE_MIGRATION
STATEMENT: This activity-domain index must be updated when an activity-domain source document is created, migrated, moved, renamed, superseded, archived, or assigned a new DOC_ID.
RATIONALE: Activity-domain retrieval depends on exact path, DOC_ID, and migration routing.
ENFORCEMENT: Activity source work is incomplete until this index reflects the current routing state or an ACTIVE source decision explicitly defers the update.

---

SECTION_ID: ACTIVITY_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_INDEX_MAINTENANCE

UPDATE_THIS_INDEX_WHEN:
- an activity-domain source document is created
- an activity-domain source document is migrated into `10-domains/activity/`
- an old APP activity document is superseded, archived, removed from current routing, or retained as historical trace
- an activity source document is renamed or moved
- an activity source document status changes
- an activity DOC_ID assignment changes
- activity-domain read order changes
- activity-domain ownership lanes change
- activity-domain migration status changes
- repository, work-type, behavior-topic, authority-lane, or graph routes require updated activity paths

DO_NOT_UPDATE_THIS_INDEX_FOR:
- ordinary wording changes inside activity source documents
- implementation file changes
- conversations not committed to repo source
- generated inventory changes unless they affect activity-domain routing
- business metric value changes that do not affect source routing or ownership

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_INDEX_MUST_TRACK_ACTIVITY_SOURCE_ROUTING
APPLIES_TO:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- SOURCE_MIGRATION
STATEMENT: The activity-domain index must track every active, pending-migration, superseded, archived, or historical-trace activity source route within the activity DOC_ID family.
RATIONALE: Activity source has adjacent authority lanes and requires deterministic retrieval.
ENFORCEMENT: Activity source creation or migration is incomplete until this index is updated or explicitly deferred by ACTIVE source decision.

---

SECTION_ID: ACTIVITY_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index declares `DOC_TYPE: REGISTRY` and `STATUS: ACTIVE`.
- The index routes current ZPE-ACTIVITY source paths.
- The index routes ZPE-ACTIVITY-006 as current activity business metric catalog source.
- The index identifies old APP IDs and paths as historical trace references only.
- The index owns activity-domain source discovery, activity DOC_ID routing, activity migration routing, and activity index maintenance.
- The index does not own activity behavior itself.
- The index requires direct reading of owning activity documents for binding behavior claims.
- The index includes maintenance rules.
- The index includes final invariants.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify current activity source paths, historical APP trace references, DOC_ID routing, migration state, and required verification steps without treating this index as activity behavior doctrine.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- SOURCE_DISCOVERY
- SOURCE_MIGRATION

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_DOCS_CURRENT_ONLY_WHEN_INDEX_ROUTED
APPLIES_TO:
- ACTIVITY_SOURCE_MIGRATION
- ACTIVITY_DOMAIN_SOURCE_ROUTING
STATEMENT: Activity source documents are current retrieval-first source only when their target `ZPE-ACTIVITY` documents exist at target paths and are routed through this index.
RATIONALE: Retrieval-first activity source depends on deterministic index-based source discovery.
ENFORCEMENT: Missing activity-domain index routing is source migration drift.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- ACTIVITY_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: This activity-domain index routes activity source discovery but does not own behavior defined by activity contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning activity source documents for binding activity behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: OLD_APP_ACTIVITY_IDS_ARE_HISTORICAL_TRACE_ONLY
APPLIES_TO:
- ACTIVITY_DOC_ID_ROUTING
- SOURCE_MIGRATION
STATEMENT: ZPE-APP-003 through ZPE-APP-007 are historical trace references for completed activity-domain migration and must not be treated as current retrieval-first activity DOC_ID assignments.
RATIONALE: Option B reclassification requires activity-domain DOC_ID stability after migration.
ENFORCEMENT: Activity-domain discovery must use the `ZPE-ACTIVITY` DOC_ID family after target document migration is completed and verified.
