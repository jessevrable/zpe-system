DOC_ID: ZPE-APP-000
DOC_TITLE: Application Source Index
DOC_TYPE: REGISTRY
STATUS: SUPERSEDED
VERSION: 1.2
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- APPLICATION_SOURCE_INDEX
- APP_DOMAIN_SOURCE_DISCOVERY
- APP_CONTRACT_NUMBERING_CONTROL
- APP_DOCUMENT_ROUTING
- APP_INDEX_MAINTENANCE

OWNS:
- APPLICATION_SOURCE_INDEX_PURPOSE
- APP_DOMAIN_DISCOVERY_ROUTING
- APP_CONTRACT_INDEX_ENTRIES
- APP_NUMBERING_STATUS_ENTRIES
- APP_INDEX_MAINTENANCE_RULES
- APP_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- APPLICATION_RUNTIME_CONTRACTS
- APPLICATION_WORKFLOW_DETAILS
- OPERATIONAL_TRUTH_SEMANTICS
- FRESHNESS_SEMANTICS
- SYNCHRONIZATION_TOPOLOGY
- COMPUTATIONAL_AUTHORITY
- AUTHORITATIVE_STATE_LIFECYCLE
- ACTIVITY_WORKFLOW_RULES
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
- ZPE-APP-001

RELATED_DOCS:
- README.md
- ai-source/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- ai-source/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- ai-source/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- ai-source/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- ai-source/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- APPLICATION_INDEX
- APP_DOMAIN
- SOURCE_DISCOVERY
- DOC_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL

---

SECTION_ID: APPLICATION_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- APPLICATION_SOURCE_INDEX
- APP_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-APP-000 provides a maintained index of active application-domain source documents so future AI sessions can identify current APP contract numbering, source paths, document ownership lanes, and active next-number status before creating or modifying application doctrine.

GOALS:
- ROUTE_APP_DOMAIN_SOURCE_DISCOVERY
- TRACK_ACTIVE_APP_CONTRACT_NUMBERS
- TRACK_NEXT_APP_CONTRACT_NUMBER
- REDUCE_DUPLICATE_APP_CONTRACT_CREATION
- SUPPORT_OVERLAP_REVIEW_BEFORE_NEW_APP_DOCS
- PRESERVE_REPO_FIRST_APP_DISCOVERY

NON_GOALS:
- REPLACE_REPOSITORY_TREE_INSPECTION
- REPLACE_DOCUMENT_METADATA
- REPLACE_OWNING_APP_CONTRACTS
- DEFINE_APP_RUNTIME_BEHAVIOR
- DEFINE_WORKFLOW_BEHAVIOR
- DEFINE_IMPLEMENTATION_DETAILS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

DOCTRINE:
This file is a maintained application-domain index, not the complete repository source of truth.

DOCTRINE:
Owning source documents control their declared scope even when this index summarizes them.

DOCTRINE:
When this index conflicts with an ACTIVE owning source document, the owning source document controls and this index must be corrected.

---

SECTION_ID: APP_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_DOMAIN_SOURCE_DISCOVERY
- DOC_ROUTING

DISCOVERY_RULE:
Application-domain architecture work must inspect this index and then read the relevant owning APP documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new APP document, review current APP number assignments, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
If repository search fails to surface an APP document referenced by this index, verify by direct path before assuming the document is absent.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_APP_INDEX_BEFORE_NEW_APP_DOC
APPLIES_TO:
- APPLICATION_SOURCE_CREATION
- APPLICATION_CONTRACT_CREATION
STATEMENT: New APP source document work must review this index before assigning a DOC_ID or claiming a new application-domain ownership lane.
RATIONALE: APP numbering and ownership lanes can drift without a maintained domain index.
ENFORCEMENT: APP documents created without index review require extra numbering and overlap validation.

RULE_TYPE: REQUIREMENT
RULE_ID: INDEX_DOES_NOT_REPLACE_OWNING_DOCS
APPLIES_TO:
- APP_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning APP documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding architecture conclusions must cite or rely on owning source document content, not this index alone.

---

SECTION_ID: APP_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- APP_CONTRACT_INDEX
- APP_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-APP-001
DOC_TITLE: Application Boundary Contract
PATH: app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines the application source domain boundary, app-layer boundary, app folder placement, source discovery boundary, and implementation approval boundary.
PRIMARY_ROUTING_USE: Read before creating or modifying application-domain source documents.

INDEX_ENTRY:
DOC_ID: ZPE-APP-002
DOC_TITLE: Application Runtime Boundary Contract
PATH: app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines application runtime authority boundaries, official state boundary, optimistic state boundary, shared visibility boundary, and frontend authority limits.
PRIMARY_ROUTING_USE: Read before defining runtime state, visibility, authority, optimistic behavior, or official state behavior.

INDEX_ENTRY:
DOC_ID: ZPE-APP-003
DOC_TITLE: Activity Entry Workflow Contract
PATH: app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines activity entry and edit workflow boundaries, validation boundaries, optimistic display boundaries, official completion, shared visibility, failure handling, refresh expectations, and audit trace requirements.
PRIMARY_ROUTING_USE: Read before defining activity entry, activity edit, activity submission, or activity official completion behavior.

INDEX_ENTRY:
DOC_ID: ZPE-APP-004
DOC_TITLE: Activity Metric Boundary Contract
PATH: app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines activity metric categories, metric identity, metric value handling, input metric boundaries, derived metric boundaries, display metric boundaries, and metric validation boundaries.
PRIMARY_ROUTING_USE: Read before defining metric categories, activity metric meaning boundaries, activity input metrics, or derived/display metric behavior.

INDEX_ENTRY:
DOC_ID: ZPE-APP-005
DOC_TITLE: Activity State Source Contract
PATH: app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines activity state source boundaries, official activity state, shared activity state, export-safe activity state, activity state consumption, and activity state authority boundaries.
PRIMARY_ROUTING_USE: Read before defining which activity state source is official, shared-visible, export-safe, or authoritative.

INDEX_ENTRY:
DOC_ID: ZPE-APP-006
DOC_TITLE: Activity Correction and Supersession Workflow Contract
PATH: app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines activity correction workflows, activity supersession workflows, activity void workflows, activity historical preservation, correction authority, correction lineage, and shared-output reconciliation for activity correction.
PRIMARY_ROUTING_USE: Read before defining correction, supersession, void, restoration, reconciliation, or historical preservation behavior for activity state.

INDEX_ENTRY:
DOC_ID: ZPE-APP-007
DOC_TITLE: Activity Audit and Trace Boundary Contract
PATH: app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines activity audit boundaries, trace boundaries, traceability, reconstructability, lineage, required trace context, audit context, and audit-as-non-authority behavior.
PRIMARY_ROUTING_USE: Read before defining audit, traceability, reconstructability, correction lineage trace, or operational history behavior for activity workflows.

INDEX_ENTRY:
DOC_ID: ZPE-APP-008
DOC_TITLE: Activity Shared Output Consumption Contract
PATH: app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines activity shared output consumption, shared output visibility boundaries, shared output reconciliation, output scope separation, output consistency, freshness boundaries, export/report consumption behavior, and output drift prevention.
PRIMARY_ROUTING_USE: Read before defining how shared outputs consume activity state or reconcile after activity changes.

INDEX_ENTRY:
DOC_ID: ZPE-APP-009
DOC_TITLE: Operational Visibility Authorization Contract
PATH: app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines operational visibility authorization, visibility eligibility, visibility scope boundaries, visibility leakage prevention, authorization context boundaries, and visibility-vs-authority separation.
PRIMARY_ROUTING_USE: Read before defining what actors can see, what outputs are visible, or how visibility scope is bounded.

INDEX_ENTRY:
DOC_ID: ZPE-APP-010
DOC_TITLE: Operational Action Authorization Contract
PATH: app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines operational action authorization, action eligibility, mutation authority boundaries, workflow execution authorization, override and escalation boundaries, action scope inheritance, and action authority drift prevention.
PRIMARY_ROUTING_USE: Read before defining who may perform operational actions, mutate state, execute workflow steps, approve or reject requests, perform overrides, escalate decisions, trigger reconciliation, or perform correction actions.

INDEX_ENTRY:
DOC_ID: ZPE-APP-011
DOC_TITLE: Operational Role and Scope Boundary Contract
PATH: app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines operational role boundaries, operational scope boundaries, role-scope separation, role-permission separation, rep/manager/admin/viewer scope behavior, temporary/elevated scope boundaries, and role inheritance limits.
PRIMARY_ROUTING_USE: Read before defining operational role meaning, operational scope meaning, role inheritance, manager/admin/viewer scope behavior, or any role-vs-permission boundary.

INDEX_ENTRY:
DOC_ID: ZPE-APP-012
DOC_TITLE: Operational Truth and Freshness Semantics Contract
PATH: app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines operational truth semantics, freshness semantics, officiality semantics, trust semantics, queue-backed truth semantics, stale state interpretation, propagation timing semantics, and user trust communication boundaries.
PRIMARY_ROUTING_USE: Read before defining operational truth, freshness, officiality, trust, stale output, or queue-backed interpretation semantics.

INDEX_ENTRY:
DOC_ID: ZPE-APP-013
DOC_TITLE: System Synchronization and Propagation Topology Contract
PATH: app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines synchronization topology, propagation topology, recalculation domain topology, dependency propagation, derivative dependency hierarchy, refresh orchestration topology, blast-radius containment, and synchronization sequencing.
PRIMARY_ROUTING_USE: Read before defining synchronization, propagation, recalculation topology, refresh orchestration, or downstream dependency propagation.

INDEX_ENTRY:
DOC_ID: ZPE-APP-014
DOC_TITLE: Derived State and Computational Authority Topology Contract
PATH: app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines derived state authority, computational authority, canonical calculation ownership, derivative ownership, authoritative derivation dependency semantics, aggregation authority, and calculation authority isolation.
PRIMARY_ROUTING_USE: Read before defining computation ownership, derived state authority, canonical calculation boundaries, or aggregation semantics.

INDEX_ENTRY:
DOC_ID: ZPE-APP-015
DOC_TITLE: Authoritative State Lifecycle and Invalidation Semantics Contract
PATH: app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines authoritative state lifecycle, validity semantics, invalidation semantics, authoritative state transitions, operational state survivability, authoritative replacement, superseded authoritative state, restoration, and state retirement.
PRIMARY_ROUTING_USE: Read before defining validity, invalidation, replacement, supersession, survivability, restoration, retirement, or authoritative lifecycle interpretation.

INDEX_ENTRY:
DOC_ID: ZPE-APP-016
DOC_TITLE: Operational Exception and Override Governance Contract
PATH: app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
STATUS: SUPERSEDED
OWNERSHIP_SUMMARY: Defines operational exception governance, operational override governance, operational deviation governance, exception continuity semantics, emergency operational deviation contexts, exception expiration, exception traceability continuity, and exception drift prevention.
PRIMARY_ROUTING_USE: Read before defining bounded exceptional governance behavior, override interpretation, temporary operational deviations, emergency operational deviation contexts, or exception continuity semantics.

---

SECTION_ID: APP_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- APP_CONTRACT_NUMBERING_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-APP-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: app/ZPE-APP-000_APPLICATION_SOURCE_INDEX.md
NOTES: Maintained application-domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-APP-001
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-002
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-003
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-004
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-005
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-006
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-007
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-008
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-009
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-010
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-011
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-012
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
NOTES: Earlier commit history referenced operational truth/freshness work under APP-004 before renumbering. Current active DOC_ID and path are APP-012.

NUMBERING_STATUS:
DOC_ID: ZPE-APP-013
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
NOTES: Earlier commit history referenced synchronization/propagation topology work under APP-005 before renumbering. Current active DOC_ID and path are APP-013.

NUMBERING_STATUS:
DOC_ID: ZPE-APP-014
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-015
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-016
STATUS: ASSIGNED_ACTIVE
PATH: app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-APP-017
STATUS: NEXT_UNASSIGNED
PATH: NONE
NOTES: Next available APP contract number after current active APP-001 through APP-016 sequence.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_INDEX_UPDATED_WITH_APP_DOC_CHANGES
APPLIES_TO:
- APP_INDEX_MAINTENANCE
- APP_SOURCE_DOCUMENT_CREATION
- APP_SOURCE_DOCUMENT_SUPERSESSION
STATEMENT: This index must be updated when an APP document is created, renamed, superseded, retired, renumbered, or materially changes its ownership lane.
RATIONALE: The index is useful only if it reflects current app-domain source routing.
ENFORCEMENT: APP source changes that do not update this index require follow-up index correction.

RULE_TYPE: REQUIREMENT
RULE_ID: NEXT_APP_NUMBER_EXPLICIT
APPLIES_TO:
- APP_CONTRACT_NUMBERING_CONTROL
- SOURCE_DOCUMENT_CREATION
STATEMENT: The next available APP contract number must be explicitly identified in this index.
RATIONALE: Explicit next-number status prevents accidental reuse, hidden gaps, and incorrect document numbering.
ENFORCEMENT: Update this index whenever a new APP number is assigned.

---

SECTION_ID: APP_OVERLAP_REVIEW_GUIDE
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- APP_SOURCE_CREATION
- OVERLAP_REVIEW

OVERLAP_REVIEW_STEPS:
1. Identify the proposed ownership lane for the new APP document.
2. Read this index.
3. Read APP-001 and APP-002 for application and runtime boundaries.
4. Read any APP document whose OWNERSHIP_SUMMARY overlaps the proposed scope.
5. Read APP-009 through APP-016 before creating generalized semantics documents involving authorization, role/scope, truth, freshness, synchronization, computation, lifecycle, invalidation, replacement, survivability, exception governance, override governance, or authority.
6. Identify whether the new document is domain-specific, cross-domain, semantic, workflow-specific, authorization-specific, role/scope-specific, exception-governance-specific, or topology-specific.
7. Name any overlaps and declare explicit DOES_NOT_OWN boundaries before drafting the new document.
8. Update this index after the new document is approved and committed.

RULE_TYPE: REQUIREMENT
RULE_ID: OVERLAP_REVIEW_BEFORE_NEW_APP_CONTRACT
APPLIES_TO:
- APPLICATION_CONTRACT_CREATION
- SOURCE_REVIEW
STATEMENT: New APP contract creation must include overlap review against current APP ownership lanes before full document generation.
RATIONALE: APP contracts are increasingly adjacent and must not duplicate ownership.
ENFORCEMENT: New APP documents without overlap review should be treated as provisional until reviewed.

---

SECTION_ID: APP_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_INDEX_MAINTENANCE

UPDATE_THIS_INDEX_WHEN:
- APP_DOCUMENT_CREATED
- APP_DOCUMENT_RENAMED
- APP_DOCUMENT_RENUMBERED
- APP_DOCUMENT_SUPERSEDED
- APP_DOCUMENT_RETIRED
- APP_DOCUMENT_STATUS_CHANGED
- APP_DOCUMENT_OWNERSHIP_LANE_MATERIALLY_CHANGED
- APP_NUMBER_ASSIGNED
- NEXT_APP_NUMBER_CHANGED

DO_NOT_UPDATE_THIS_INDEX_FOR:
- MINOR_WORDING_CHANGES_INSIDE_APP_DOCS
- NON_APP_DOMAIN_DOC_CHANGES
- IMPLEMENTATION_FILES
- ORDINARY_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full document content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When an APP document is superseded, the index must identify the superseding document and current routing path.

MAINTENANCE_RULE:
When an APP number is intentionally skipped or reserved, the index must state that explicitly.

RULE_TYPE: ANTI_PATTERN
RULE_ID: INDEX_AS_DUPLICATE_SOURCE_OF_TRUTH
APPLIES_TO:
- APP_INDEX_MAINTENANCE
- APP_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Treating this index as a duplicate full source of truth for APP architecture behavior is prohibited.
RATIONALE: Duplicate truth drifts from owning contracts.
ENFORCEMENT: Keep this index as routing and numbering control only.

RULE_TYPE: ANTI_PATTERN
RULE_ID: UNTRACKED_APP_NUMBER_REUSE
APPLIES_TO:
- APP_CONTRACT_NUMBERING_CONTROL
STATEMENT: Reusing or assigning APP numbers without updating this index is prohibited.
RATIONALE: Untracked numbering creates source discovery ambiguity.
ENFORCEMENT: Update this index before or during APP document creation.

---

SECTION_ID: APP_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- APPLICATION_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index identifies active APP documents verified during the app-domain review.
- The index routes future AI sessions to relevant APP documents by ownership lane.
- The index identifies APP-010 as assigned active.
- The index identifies APP-011 as assigned active.
- The index identifies APP-016 as assigned active.
- The index identifies APP-017 as next unassigned.
- The index does not redefine owning APP contract behavior.
- The index defines when it must be maintained.
- The index blocks untracked numbering drift.
- The index supports overlap review before new APP document creation.
- The index does not authorize implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to discover application-domain source documents, avoid accidental APP numbering drift, identify the next available APP number, and perform overlap review before creating new APP doctrine.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- APPLICATION_SOURCE_INDEX
- APP_CONTRACT_NUMBERING_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: APP_INDEX_ROUTES_BUT_DOES_NOT_OWN_RUNTIME_BEHAVIOR
APPLIES_TO:
- APP_DOMAIN_SOURCE_DISCOVERY
- APPLICATION_RUNTIME_CONTRACTS
STATEMENT: The APP source index routes discovery and tracks numbering but does not own application runtime behavior.
RATIONALE: Runtime behavior belongs to the active owning APP contracts.
ENFORCEMENT: Resolve behavioral questions by reading owning APP documents directly.

RULE_TYPE: INVARIANT
RULE_ID: APP_NUMBERING_MUST_REMAIN_EXPLICIT
APPLIES_TO:
- APP_CONTRACT_NUMBERING_CONTROL
STATEMENT: APP document numbering status must remain explicit in this index once the index exists.
RATIONALE: Explicit numbering prevents hidden gaps, accidental reuse, and mistaken next-document assignment.
ENFORCEMENT: Update this index whenever APP numbering status changes.
