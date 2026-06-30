DOC_ID: ZPE-OUTPUT-000
DOC_TITLE: Output Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-05-19
LAST_UPDATED: 2026-06-30
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OUTPUT_DOMAIN_SOURCE_INDEX
- OUTPUT_DOMAIN_SOURCE_DISCOVERY
- OUTPUT_DOC_ID_ROUTING
- OUTPUT_MIGRATION_ROUTING
- OUTPUT_INDEX_MAINTENANCE

OWNS:
- OUTPUT_DOMAIN_SOURCE_INDEX_PURPOSE
- OUTPUT_DOMAIN_DISCOVERY_ROUTING
- OUTPUT_DOMAIN_CONTRACT_INDEX_ENTRIES
- OUTPUT_DOMAIN_MIGRATION_ROUTE_ENTRIES
- OUTPUT_DOMAIN_NUMBERING_STATUS_ENTRIES
- OUTPUT_DOMAIN_INDEX_MAINTENANCE_RULES
- OUTPUT_DOMAIN_INDEX_ACCEPTANCE_CHECK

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
- OUTPUT_VISIBILITY_BEHAVIOR
- OUTPUT_RECONCILIATION_BEHAVIOR
- EXPORT_REPORT_BEHAVIOR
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
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- OUTPUT_INDEX
- OUTPUT_DOMAIN
- SOURCE_DISCOVERY
- DOC_ROUTING
- DOC_ID_RECLASSIFICATION
- MIGRATION_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: OUTPUT_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OUTPUT_DOMAIN_SOURCE_INDEX
- OUTPUT_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-OUTPUT-000 provides the maintained retrieval-first index for output-domain source documents so future AI sessions can identify current output source paths, historical APP trace references, document ownership lanes, DOC_ID routing, numbering status, and migration state before creating, modifying, migrating, or explaining output-domain doctrine.

DOCTRINE:
This file is the maintained output-domain index, not the complete repository source of truth.

DOCTRINE:
Owning output source documents control their declared behavior scope after routing identifies them.

DOCTRINE:
This index routes discovery, numbering, and migration for output-domain source but must not replace owning source document metadata or behavior.

DOCTRINE:
ZPE-OUTPUT-001 is the current retrieval-first source document for activity shared output consumption.

DOCTRINE:
ZPE-OUTPUT-002 is the current retrieval-first source document for derived-value shared output consumption.

DOCTRINE:
ZPE-OUTPUT-003 is the current retrieval-first source document for Agency Allstate Item Override output authority, display precedence, provenance, caught-up behavior, consumers, non-consumers, and source-only permission vocabulary handoff.

DOCTRINE:
ZPE-APP-008 is historical trace only for the output-domain migration and must not be used as current output-domain source.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_OUTPUT_DOMAIN_INDEX_BEFORE_OUTPUT_DOC_WORK
APPLIES_TO:
- OUTPUT_DOMAIN_SOURCE_DISCOVERY
- OUTPUT_SOURCE_DOCUMENT_CREATION
- OUTPUT_SOURCE_DOCUMENT_MIGRATION
STATEMENT: Output-domain source work must review this index before assigning a DOC_ID, migrating an output source document, or claiming a new output ownership lane.
RATIONALE: Output-domain source contains adjacent shared-output, visibility, reconciliation, export, report, truth, synchronization, and computation concerns that can drift without maintained routing.
ENFORCEMENT: Output source changes without index review require extra numbering, ownership-overlap, and migration-route validation.

---

SECTION_ID: OUTPUT_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OUTPUT_DOMAIN_SOURCE_DISCOVERY
- OUTPUT_DOC_ID_ROUTING

DISCOVERY_RULE:
Output-domain architecture work must inspect this index and then read the relevant owning output documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new output-domain document, review current output number assignments, historical APP trace references, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
If repository search fails to surface an output document referenced by this index, verify by direct path before assuming the document is absent.

DISCOVERY_RULE:
Output source is current retrieval-first source only when the target ZPE-OUTPUT document exists at the target path and this index routes it as current.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md` as the current source for output-domain activity shared output behavior.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md` as the current source for output-domain derived-value shared output consumption behavior.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md` as the current source for Agency Allstate Item Override output authority, current-period agency Sold Allstate Items display-floor precedence, override provenance, caught-up/non-reactivation behavior, approved output consumers, non-consumer boundaries, and source-only permission vocabulary requirements.

DISCOVERY_RULE:
`app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md` may be read only as historical migration trace after ZPE-OUTPUT-001 is routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: INDEX_DOES_NOT_REPLACE_OWNING_OUTPUT_DOCS
APPLIES_TO:
- OUTPUT_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning output documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding output-domain architecture conclusions must rely on owning source document content, not this index alone.

RULE_TYPE: REQUIREMENT
RULE_ID: OUTPUT_SOURCE_REQUIRES_READ_BACK_VERIFICATION
APPLIES_TO:
- OUTPUT_SOURCE_DOCUMENT_CREATION
- OUTPUT_SOURCE_DOCUMENT_MIGRATION
STATEMENT: Output-domain source documents must be read back from the repository after creation or migration before being routed current in this index.
RATIONALE: Output-domain routing depends on exact path, DOC_ID, metadata, and final invariant preservation.
ENFORCEMENT: Do not mark an output-domain document as current until repository read-back verification succeeds.

---

SECTION_ID: OUTPUT_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- OUTPUT_DOMAIN_CONTRACT_INDEX
- OUTPUT_DOC_ROUTING

INDEX_ENTRY:
ENTRY_DOC_ID: ZPE-OUTPUT-001
ENTRY_DOC_TITLE: Activity Shared Output Consumption Contract
CURRENT_PATH: 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-008
HISTORICAL_OLD_PATH: app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
ENTRY_STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes shared output consumption, shared operational visibility boundaries, output reconciliation, output consistency, freshness sensitivity, export/report consumption, and output non-ownership boundaries.
PRIMARY_ROUTING_USE: Read before defining or changing shared output consumption, output visibility timing, shared-visible state consumption, export/report consumption, output reconciliation, output consistency, or output freshness boundary behavior.

INDEX_ENTRY:
ENTRY_DOC_ID: ZPE-OUTPUT-002
ENTRY_DOC_TITLE: Derived Value Shared Output Consumption Contract
CURRENT_PATH: 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
HISTORICAL_OLD_DOC_ID: NONE
HISTORICAL_OLD_PATH: NONE
ENTRY_STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes derived-value shared output consumption, goal-progress output consumption, formula-output consumption, freshness/officiality labeling expectations, private planning output boundaries, synchronization visibility boundaries, and authorization handoff rules.
PRIMARY_ROUTING_USE: Read before defining or changing shared output consumption of goal progress, pace, projection, what-it-takes, needed-per-day, projected finish, projected gap, projected surplus, stale derived values, invalidated derived values, private planning derived values, or not-computable derived values.

INDEX_ENTRY:
ENTRY_DOC_ID: ZPE-OUTPUT-003
ENTRY_DOC_TITLE: Agency Allstate Item Override Output Authority Contract
CURRENT_PATH: 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: NONE
HISTORICAL_OLD_PATH: NONE
ENTRY_STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Routes Agency Allstate Item Override output authority, agency-level current-period Sold Allstate Items display-floor precedence, effective displayed agency item total, override provenance, caught-up/non-reactivation behavior, approved agency operating output consumers, non-consumer boundaries, report/export/competition/compensation guardrails, source-only permission vocabulary requirements, and audit/history future source requirements.
PRIMARY_ROUTING_USE: Read before defining or changing Agency Allstate Item Override authority, agency Sold Allstate Items displayed output floors, effective displayed agency Sold Allstate Items totals, override provenance, caught-up override behavior, Home Operating Overview agency progress consumption, or Agency Item Override permission vocabulary requirements.

---

SECTION_ID: OUTPUT_DOMAIN_MIGRATION_ROUTE_ENTRIES
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- OUTPUT_MIGRATION_ROUTING
- OUTPUT_DOC_ID_ROUTING

MIGRATION_ROUTE:
OLD_DOC_ID: ZPE-APP-008
OLD_PATH: app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
TARGET_DOC_ID: ZPE-OUTPUT-001
TARGET_PATH: 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
MIGRATION_ACTION: OPTION_B_RECLASSIFICATION_COMPLETED
TRACE_STATUS: HISTORICAL_TRACE_ONLY

MIGRATION_RULE:
APP-008 is no longer current output source after ZPE-OUTPUT-001 is created, read-back verified, and routed current in this index.

MIGRATION_RULE:
Old APP output document references may remain only as historical trace references, supersession references, or migration audit references until old files are removed or archived by explicit cleanup action.

MIGRATION_RULE:
Future output source discovery must route to ZPE-OUTPUT-001, not APP-008.

MIGRATION_RULE:
ZPE-OUTPUT-001 preserves output behavior content inline; wrapper documents, inherits-unchanged behavior, hidden doctrine, and partial migration stubs are prohibited.

---

SECTION_ID: OUTPUT_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- OUTPUT_DOC_ID_ROUTING
- NUMBERING_STATUS

NUMBERING_STATUS:
NUMBERING_DOC_ID: ZPE-OUTPUT-000
NUMBERING_STATE: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained output-domain source index.

NUMBERING_STATUS:
NUMBERING_DOC_ID: ZPE-OUTPUT-001
NUMBERING_STATE: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-008
HISTORICAL_OLD_PATH: app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md

NUMBERING_STATUS:
NUMBERING_DOC_ID: ZPE-OUTPUT-002
NUMBERING_STATE: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
NOTES: Derived-value shared output consumption source.

NUMBERING_STATUS:
NUMBERING_DOC_ID: ZPE-OUTPUT-003
NUMBERING_STATE: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
NOTES: Agency Allstate Item Override output authority source.

NUMBERING_STATUS:
NUMBERING_DOC_ID: ZPE-OUTPUT-004
NUMBERING_STATE: NEXT_UNASSIGNED
PATH: NONE
NOTES: Next available output-domain DOC_ID after Agency Allstate Item Override output authority source.

RULE_TYPE: REQUIREMENT
RULE_ID: OUTPUT_DOMAIN_INDEX_UPDATED_WITH_OUTPUT_DOC_CHANGES
APPLIES_TO:
- OUTPUT_INDEX_MAINTENANCE
- OUTPUT_SOURCE_DOCUMENT_CREATION
- OUTPUT_SOURCE_DOCUMENT_SUPERSESSION
- OUTPUT_SOURCE_MIGRATION
STATEMENT: This output-domain index must be updated when an output-domain source document is created, migrated, moved, renamed, superseded, archived, or assigned a new DOC_ID.
RATIONALE: Output-domain retrieval depends on exact path, DOC_ID, and migration routing.
ENFORCEMENT: Output source work is incomplete until this index reflects the current routing state or an ACTIVE source decision explicitly defers the update.

---

SECTION_ID: OUTPUT_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OUTPUT_INDEX_MAINTENANCE

UPDATE_THIS_INDEX_WHEN:
- an output-domain source document is created
- an output-domain source document is migrated into `10-domains/outputs/`
- an old APP output document is superseded, archived, removed from current routing, or retained as historical trace
- an output source document is renamed or moved
- an output source document status changes
- an output DOC_ID assignment changes
- output-domain read order changes
- output-domain ownership lanes change
- output-domain migration status changes
- repository, work-type, behavior-topic, authority-lane, or graph routes require updated output paths

DO_NOT_UPDATE_THIS_INDEX_FOR:
- ordinary wording changes inside output source documents
- implementation file changes
- conversations not committed to repo source
- generated inventory changes unless they affect output-domain routing
- business metric value changes that do not affect source routing or ownership

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full output behavior content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When an output-domain document is migrated, this index must identify the old APP trace reference, the current ZPE-OUTPUT path, and the next unassigned ZPE-OUTPUT number.

RULE_TYPE: REQUIREMENT
RULE_ID: OUTPUT_INDEX_MUST_TRACK_OUTPUT_SOURCE_ROUTING
APPLIES_TO:
- OUTPUT_DOMAIN_SOURCE_INDEX
- SOURCE_MIGRATION
STATEMENT: The output-domain index must track every active, pending-migration, superseded, archived, or historical-trace output source route within the output DOC_ID family.
RATIONALE: Output source has adjacent shared visibility, export/report, truth, synchronization, and computation boundaries and requires deterministic retrieval.
ENFORCEMENT: Output source creation or migration is incomplete until this index is updated or explicitly deferred by ACTIVE source decision.

---

SECTION_ID: OUTPUT_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- OUTPUT_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index declares `DOC_TYPE: REGISTRY` and `STATUS: ACTIVE`.
- The index routes current ZPE-OUTPUT source paths.
- The index identifies APP-008 as historical trace only after migration completion.
- The index routes ZPE-OUTPUT-002 as current active derived-value shared output consumption source.
- The index routes ZPE-OUTPUT-003 as current active Agency Allstate Item Override output authority source.
- The index owns output-domain source discovery, output DOC_ID routing, output migration routing, and output index maintenance.
- The index does not own output behavior itself.
- The index requires direct reading of owning output documents for binding behavior claims.
- The index requires repository read-back verification before routing migrated output documents current.
- The index defines numbering ownership and next unassigned output DOC_ID after ZPE-OUTPUT-003.
- The index includes maintenance rules.
- The index includes final invariants.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify current output source paths, historical APP trace treatment, DOC_ID routing, migration state, numbering status, and required verification steps without treating this index as output behavior doctrine.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- OUTPUT_DOMAIN_SOURCE_INDEX
- SOURCE_DISCOVERY
- SOURCE_MIGRATION

RULE_TYPE: INVARIANT
RULE_ID: OUTPUT_DOCS_CURRENT_ONLY_WHEN_INDEX_ROUTED
APPLIES_TO:
- OUTPUT_SOURCE_MIGRATION
- OUTPUT_DOMAIN_SOURCE_ROUTING
STATEMENT: Output source documents are current retrieval-first source only when their target `ZPE-OUTPUT` documents exist at target paths and are routed through this index.
RATIONALE: Retrieval-first output source depends on deterministic index-based source discovery.
ENFORCEMENT: Missing output-domain index routing is source migration drift.

RULE_TYPE: INVARIANT
RULE_ID: OUTPUT_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- OUTPUT_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: This output-domain index routes output source discovery but does not own behavior defined by output contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning output source documents for binding output behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: OLD_APP_008_IS_HISTORICAL_TRACE_ONLY
APPLIES_TO:
- OUTPUT_DOC_ID_ROUTING
- SOURCE_MIGRATION
STATEMENT: ZPE-APP-008 is a historical trace reference for completed output-domain migration and must not be treated as current retrieval-first output source.
RATIONALE: Option B reclassification requires output-domain DOC_ID stability after migration.
ENFORCEMENT: Output-domain discovery must use the `ZPE-OUTPUT` DOC_ID family after target document migration is completed and verified.
