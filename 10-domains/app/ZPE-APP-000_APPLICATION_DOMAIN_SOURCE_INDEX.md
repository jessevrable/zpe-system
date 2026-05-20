DOC_ID: ZPE-APP-000
DOC_TITLE: Application Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 3.1
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- APPLICATION_DOMAIN_SOURCE_INDEX
- APP_DOMAIN_SOURCE_DISCOVERY
- APP_BOUNDARY_DOMAIN_ROUTING
- APP_CONTRACT_NUMBERING_CONTROL
- APP_DOCUMENT_ROUTING
- APP_INDEX_MAINTENANCE

OWNS:
- APPLICATION_DOMAIN_SOURCE_INDEX_PURPOSE
- APP_DOMAIN_DISCOVERY_ROUTING
- APP_DOMAIN_CONTRACT_INDEX_ENTRIES
- APP_DOMAIN_NUMBERING_STATUS_ENTRIES
- APP_DOMAIN_INDEX_MAINTENANCE_RULES
- APP_DOMAIN_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- ACTIVITY_WORKFLOW_RULES
- OUTPUT_CONSUMPTION_BEHAVIOR
- AUTHORIZATION_BEHAVIOR
- OPERATIONAL_TRUTH_SEMANTICS
- SYNCHRONIZATION_TOPOLOGY
- COMPUTATIONAL_AUTHORITY
- AUTHORITATIVE_STATE_LIFECYCLE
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
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

SUPERSEDES:
- app/ZPE-APP-000_APPLICATION_SOURCE_INDEX.md
- SAME_DOC_ID_VERSION_2.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- APPLICATION_INDEX
- APP_DOMAIN
- SOURCE_DISCOVERY
- DOC_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: APPLICATION_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- APPLICATION_DOMAIN_SOURCE_INDEX
- APP_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-APP-000 provides the maintained retrieval-first index for application-boundary domain source documents so future AI sessions can identify current app-boundary source paths, document ownership lanes, active next-number status, historical app-folder trace paths, and migration state before creating, modifying, or migrating application-boundary doctrine.

DOCTRINE:
This file is the maintained application-boundary domain index, not the complete repository source of truth.

DOCTRINE:
Owning source documents control their declared scope even when this index summarizes them.

DOCTRINE:
When this index conflicts with an ACTIVE owning source document, the owning source document controls and this index must be corrected.

DOCTRINE:
ZPE-APP-001 and ZPE-APP-002 are migrated current under `10-domains/app/`.

DOCTRINE:
Old `app/` paths for ZPE-APP-001 and ZPE-APP-002 are historical trace only after migration completion.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_APP_DOMAIN_INDEX_BEFORE_APP_BOUNDARY_DOC_WORK
APPLIES_TO:
- APPLICATION_DOMAIN_SOURCE_DISCOVERY
- APPLICATION_BOUNDARY_SOURCE_CREATION
- APPLICATION_BOUNDARY_SOURCE_MIGRATION
STATEMENT: Application-boundary source work must review this index before assigning a DOC_ID, migrating an app-boundary source document, or claiming a new application-boundary ownership lane.
RATIONALE: App-boundary numbering and ownership lanes can drift without a maintained domain index.
ENFORCEMENT: App-boundary source changes without index review require extra numbering and overlap validation.

---

SECTION_ID: APP_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_DOMAIN_SOURCE_DISCOVERY
- DOC_ROUTING

DISCOVERY_RULE:
Application-boundary architecture work must inspect this index and then read the relevant owning APP documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new APP-boundary document, review current APP number assignments, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
If repository search fails to surface an APP document referenced by this index, verify by direct path before assuming the document is absent.

DISCOVERY_RULE:
Activity, output, authorization, truth, synchronization, computation, and exception documents are no longer owned by the app-boundary domain index after their target domain indexes exist.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md` for current application-boundary behavior.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md` for current application-runtime behavior.

DISCOVERY_RULE:
Old `app/` copies of ZPE-APP-001 and ZPE-APP-002 may be read only as historical migration trace after routing is current.

RULE_TYPE: REQUIREMENT
RULE_ID: INDEX_DOES_NOT_REPLACE_OWNING_APP_DOCS
APPLIES_TO:
- APP_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning APP documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding architecture conclusions must rely on owning source document content, not this index alone.

---

SECTION_ID: APP_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- APP_DOMAIN_CONTRACT_INDEX
- APP_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-APP-001
DOC_TITLE: Application Boundary Contract
CURRENT_PATH: 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATH: app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines the application source domain boundary, app-layer boundary, app folder placement, source discovery boundary, and implementation approval boundary.
PRIMARY_ROUTING_USE: Read before creating or modifying application-domain source documents.

INDEX_ENTRY:
DOC_ID: ZPE-APP-002
DOC_TITLE: Application Runtime Boundary Contract
CURRENT_PATH: 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATH: app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines application runtime authority boundaries, official state boundary, optimistic state boundary, shared visibility boundary, and frontend authority limits.
PRIMARY_ROUTING_USE: Read before defining application runtime state, visibility, authority, optimistic behavior, or official state behavior.

---

SECTION_ID: REFERENCED_NON_APP_DOMAIN_MIGRATION_ROUTES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- APP_DOC_RECLASSIFICATION_ROUTING
- DOMAIN_HANDOFF

HANDOFF_ENTRY:
OLD_DOC_ID_RANGE: ZPE-APP-003 through ZPE-APP-007
TARGET_DOMAIN: ACTIVITY
TARGET_DOMAIN_INDEX: 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
TARGET_DOC_ID_FAMILY: ZPE-ACTIVITY
ROUTING_NOTE: These old APP-numbered documents have been reclassified into activity-domain source. See the activity domain index for current paths and historical trace handling.

HANDOFF_ENTRY:
OLD_DOC_ID: ZPE-APP-008
TARGET_DOMAIN: OUTPUTS
TARGET_DOMAIN_INDEX: 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
TARGET_DOC_ID_FAMILY: ZPE-OUTPUT
TARGET_DOC_ID: ZPE-OUTPUT-001
TARGET_PATH: 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
ROUTING_NOTE: This old APP-numbered document has been reclassified into output-domain source. APP-008 is historical trace only after ZPE-OUTPUT-001 is routed current.

HANDOFF_ENTRY:
OLD_DOC_ID_RANGE: ZPE-APP-009 through ZPE-APP-011
TARGET_DOMAIN: AUTHORIZATION
TARGET_DOMAIN_INDEX: 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
TARGET_DOC_ID_FAMILY: ZPE-AUTH
ROUTING_NOTE: These old APP-numbered documents have been reclassified into authorization-domain source. See the authorization domain index for current paths and archived historical trace handling.

HANDOFF_ENTRY:
OLD_DOC_ID_RANGE: ZPE-APP-012 and ZPE-APP-015
TARGET_DOMAIN: TRUTH
TARGET_DOMAIN_INDEX: 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
TARGET_DOC_ID_FAMILY: ZPE-TRUTH
ROUTING_NOTE: These old APP-numbered documents have been reclassified into truth-domain source. See the truth domain index for current paths and archived historical trace handling.

HANDOFF_ENTRY:
OLD_DOC_ID: ZPE-APP-013
TARGET_DOMAIN: SYNCHRONIZATION
TARGET_DOMAIN_INDEX: 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
TARGET_DOC_ID_FAMILY: ZPE-SYNC
ROUTING_NOTE: This old APP-numbered document has been reclassified into synchronization-domain source. See the synchronization domain index for current paths and archived historical trace handling.

HANDOFF_ENTRY:
OLD_DOC_ID: ZPE-APP-014
TARGET_DOMAIN: COMPUTATION
TARGET_DOMAIN_INDEX: 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
TARGET_DOC_ID_FAMILY: ZPE-COMP
ROUTING_NOTE: This old APP-numbered document has been reclassified into computation-domain source. See the computation domain index for current paths and archived historical trace handling.

HANDOFF_ENTRY:
OLD_DOC_ID: ZPE-APP-016
TARGET_DOMAIN: EXCEPTIONS
TARGET_DOMAIN_INDEX: 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
TARGET_DOC_ID_FAMILY: ZPE-EXCEPTION
ROUTING_NOTE: This old APP-numbered document has been reclassified into exception-domain source. See the exception domain index for current paths and archived historical trace handling.

---

SECTION_ID: APP_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- APP_CONTRACT_NUMBERING_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-APP-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained application-boundary domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-APP-001
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATH: app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-002
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATH: app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-003_THROUGH_ZPE-APP-008
STATUS: RESERVED_FOR_HISTORICAL_APP_NUMBER_TRACE_ONLY
NOTES: APP-003 through APP-008 have been reclassified into retrieval-first domain-specific DOC_ID families. Do not assign new app-boundary meaning to these historical APP numbers during migration.

NUMBERING_STATUS:
DOC_ID: ZPE-APP-009_THROUGH_ZPE-APP-016
STATUS: RESERVED_FOR_HISTORICAL_APP_NUMBER_TRACE_ONLY
NOTES: APP-009 through APP-016 have been reclassified into retrieval-first domain-specific DOC_ID families and are archived as historical trace only. Do not assign new app-boundary meaning to these historical APP numbers.

NUMBERING_STATUS:
DOC_ID: ZPE-APP-017
STATUS: NEXT_UNASSIGNED_AFTER_MIGRATION_DECISION
PATH: NONE
NOTES: Do not assign APP-017 until the app-boundary domain explicitly needs a new application-boundary source document.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_DOMAIN_INDEX_UPDATED_WITH_APP_BOUNDARY_DOC_CHANGES
APPLIES_TO:
- APP_INDEX_MAINTENANCE
- APP_SOURCE_DOCUMENT_CREATION
- APP_SOURCE_DOCUMENT_SUPERSESSION
- APP_SOURCE_MIGRATION
STATEMENT: This index must be updated when an app-boundary document is created, renamed, superseded, retired, renumbered, migrated, or materially changes its ownership lane.
RATIONALE: The index is useful only if it reflects current app-boundary source routing.
ENFORCEMENT: App-boundary source changes that do not update this index require follow-up index correction.

---

SECTION_ID: APP_DOMAIN_OVERLAP_REVIEW_GUIDE
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- APP_SOURCE_CREATION
- OVERLAP_REVIEW

OVERLAP_REVIEW_STEPS:
1. Identify the proposed ownership lane for the new APP-boundary document.
2. Read this index.
3. Read APP-001 and APP-002 for application and runtime boundaries.
4. Read ZPE-DOMAINS-000 to verify the proposed source belongs in app-boundary and not activity, outputs, authorization, truth, synchronization, computation, or exceptions.
5. Read applicable repository, work-type, behavior-topic, authority-lane, and system-graph routes.
6. Name any overlaps and declare explicit DOES_NOT_OWN boundaries before drafting the new document.
7. Update this index after the new document is approved and committed.

RULE_TYPE: REQUIREMENT
RULE_ID: OVERLAP_REVIEW_BEFORE_NEW_APP_BOUNDARY_CONTRACT
APPLIES_TO:
- APPLICATION_CONTRACT_CREATION
- SOURCE_REVIEW
STATEMENT: New app-boundary contract creation must include overlap review against current app-boundary and domain ownership lanes before full document generation.
RATIONALE: Retrieval-first domain folders are adjacent and must not duplicate ownership.
ENFORCEMENT: New app-boundary documents without overlap review should be treated as provisional until reviewed.

---

SECTION_ID: APP_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_INDEX_MAINTENANCE

UPDATE_THIS_INDEX_WHEN:
- APP_BOUNDARY_DOCUMENT_CREATED
- APP_BOUNDARY_DOCUMENT_RENAMED
- APP_BOUNDARY_DOCUMENT_RENUMBERED
- APP_BOUNDARY_DOCUMENT_SUPERSEDED
- APP_BOUNDARY_DOCUMENT_RETIRED
- APP_BOUNDARY_DOCUMENT_STATUS_CHANGED
- APP_BOUNDARY_DOCUMENT_OWNERSHIP_LANE_MATERIALLY_CHANGED
- APP_BOUNDARY_DOCUMENT_MIGRATED
- APP_NUMBER_ASSIGNED
- NEXT_APP_NUMBER_CHANGED
- DOMAIN_HANDOFF_STATUS_CHANGED

DO_NOT_UPDATE_THIS_INDEX_FOR:
- MINOR_WORDING_CHANGES_INSIDE_APP_DOCS
- NON_APP_BOUNDARY_DOMAIN_DOC_CHANGES
- IMPLEMENTATION_FILES
- ORDINARY_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full document content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When an app-boundary document is superseded, the index must identify the superseding document and current routing path.

RULE_TYPE: ANTI_PATTERN
RULE_ID: APP_DOMAIN_INDEX_AS_DUPLICATE_SOURCE_OF_TRUTH
APPLIES_TO:
- APP_INDEX_MAINTENANCE
- APP_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Treating this index as a duplicate full source of truth for app-boundary architecture behavior is prohibited.
RATIONALE: Duplicate truth drifts from owning contracts.
ENFORCEMENT: Keep this index as routing and numbering control only.

---

SECTION_ID: APP_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- APPLICATION_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index routes app-boundary source documents.
- The index routes APP-001 and APP-002 as migrated current.
- The index identifies old app-folder paths for APP-001 and APP-002 as historical trace only.
- The index hands off APP-003 through APP-016 to target retrieval-first domain folders.
- The index identifies historical APP numbering constraints during migration.
- The index does not redefine owning APP contract behavior.
- The index defines when it must be maintained.
- The index blocks untracked numbering drift.
- The index supports overlap review before new app-boundary document creation.
- The index does not authorize implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to discover current app-boundary source documents, avoid accidental APP numbering drift, identify domain handoffs for historical APP documents, and perform overlap review before creating new app-boundary doctrine.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- APPLICATION_DOMAIN_SOURCE_INDEX
- APP_DOMAIN_SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: APP_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- APPLICATION_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: The application domain source index routes app-boundary source discovery but does not own behavior defined by app-boundary contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning app-boundary source documents for binding behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: HISTORICAL_APP_DOCS_HAND_OFF_TO_DOMAIN_INDEXES
APPLIES_TO:
- APP_DOC_RECLASSIFICATION_ROUTING
- SOURCE_MIGRATION
STATEMENT: Historical APP-003 through APP-016 documents must be routed to their target retrieval-first domain indexes before they are migrated as current source.
RATIONALE: Option B reclassification must preserve traceability while ending broad app-folder routing.
ENFORCEMENT: Do not migrate APP-003 through APP-016 as current source without a target domain index route.
