DOC_ID: ZPE-APP-003
DOC_TITLE: Activity Entry Workflow Contract
DOC_TYPE: CONTRACT
STATUS: DRAFT
VERSION: 0.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-15
LAST_APPROVED: UNAPPROVED
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY
- ACTIVITY_OPTIMISTIC_DISPLAY_BOUNDARY

OWNS:
- ACTIVITY_ENTRY_WORKFLOW_PURPOSE
- ACTIVITY_ENTRY_ACTOR_RULES
- ACTIVITY_INPUT_BOUNDARY_RULES
- ACTIVITY_PERMISSION_BOUNDARY_RULES
- ACTIVITY_VALIDATION_BOUNDARY_RULES
- ACTIVITY_OPTIMISTIC_DISPLAY_RULES
- ACTIVITY_OFFICIAL_COMPLETION_RULES
- ACTIVITY_SHARED_VISIBILITY_RULES
- ACTIVITY_FAILURE_BOUNDARY_RULES
- ACTIVITY_REFRESH_BOUNDARY_RULES
- ACTIVITY_AUDIT_TRACE_REQUIREMENTS
- ACTIVITY_WORKFLOW_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- WORKFLOW_OBJECT_GRAMMAR
- AUTHORITY_FLOW_GRAMMAR
- DATA_FLOW_GRAMMAR
- STATE_NODE_GRAMMAR
- IMPACT_ANALYSIS_GRAMMAR
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- BUSINESS_RULE_DEFINITIONS
- COMPENSATION_RULES
- EXPORT_FORMATS
- PAYLOAD_SCHEMA
- DEPLOYMENT_RUNBOOKS
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-APP-001
- ZPE-APP-002

RELATED_DOCS:
- README.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- ACTIVITY_ENTRY
- ACTIVITY_WORKFLOW
- OFFICIAL_STATE
- OPTIMISTIC_DISPLAY
- SHARED_VISIBILITY
- AUDIT_TRACE
- ARCHITECTURE_CONTROL

---

SECTION_ID: ACTIVITY_ENTRY_WORKFLOW_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW

SKELETON_INTENT:
Define the bounded purpose of activity entry and activity edit workflow source without defining storage schema, UI layout, backend implementation, or deployment mechanics.

MUST_ADDRESS_IN_FULL_CONTRACT:
- What activity entry means at workflow level.
- What activity edit means at workflow level.
- Which activity outcomes may become official state.
- Which activity outcomes may become shared-visible state.
- Which activity outcomes require audit traceability.

---

SECTION_ID: ACTIVITY_ENTRY_WORKFLOW_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- DRIFT_CONTROL

SKELETON_INTENT:
Declare the core doctrine that activity entry may appear immediately in personal display, but activity data must not become official, shared-visible, export-safe, or calculation-safe until the workflow's official completion boundary is satisfied.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Personal display behavior versus official activity state.
- Submitted request versus official completion.
- Activity state as a driver of shared performance views.
- Repository source as the only authority for workflow meaning.

---

SECTION_ID: ACTIVITY_ENTRY_ACTOR_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ENTRY_ACTOR_RULES
- ACTIVITY_PERMISSION_BOUNDARY_RULES

SKELETON_INTENT:
Define the actor categories allowed to initiate or participate in activity entry or edit workflows without defining auth provider, user table schema, security rule syntax, or implementation mechanics.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Rep entering own activity.
- Manager or admin assisted entry.
- Manager or admin correction path if allowed.
- System-triggered refresh or reconciliation as non-initiating workflow support.
- Actor identity requirement before official mutation.

---

SECTION_ID: ACTIVITY_INPUT_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_INPUT_BOUNDARY_RULES
- ACTIVITY_ENTRY_WORKFLOW

SKELETON_INTENT:
Define the contract-level activity input boundary without defining Firestore field names, payload schema, form layout, component state, or backend request structure.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Effective date boundary.
- Rep identity boundary.
- Metric value boundary.
- Notes or special detail boundary when applicable.
- Source context boundary.
- Distinction between allowed activity input categories and implementation data shape.

---

SECTION_ID: ACTIVITY_PERMISSION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_PERMISSION_BOUNDARY_RULES
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

SKELETON_INTENT:
Define that permission validation is required before activity entry or edit data can become official state without defining the permission implementation.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Permission check before official mutation.
- Own-entry permission boundary.
- Other-user edit permission boundary.
- Date editability permission boundary.
- Permission failure behavior.
- Non-ownership of auth implementation and Firestore security rules.

---

SECTION_ID: ACTIVITY_VALIDATION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_VALIDATION_BOUNDARY_RULES
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

SKELETON_INTENT:
Define validation boundaries required before activity data can become official without defining exact formulas, business rules, storage schema, or code.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Actor validation.
- Date validation.
- Metric shape validation.
- Ownership validation.
- Editability validation.
- Special detail validation when applicable.
- Validation failure behavior.

---

SECTION_ID: ACTIVITY_OPTIMISTIC_DISPLAY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_OPTIMISTIC_DISPLAY_BOUNDARY
- ACTIVITY_ENTRY_WORKFLOW

SKELETON_INTENT:
Define when personal activity display may update optimistically and what optimistic activity display must not be allowed to control.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Personal optimistic display allowance.
- Optimistic row or card update boundary.
- Reversal or correction behavior after failure.
- Prohibition against publishing optimistic activity to shared outputs by default.
- User-facing language boundaries for pending or unconfirmed activity.

---

SECTION_ID: ACTIVITY_OFFICIAL_COMPLETION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_OFFICIAL_COMPLETION_RULES
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

SKELETON_INTENT:
Define the exact contract-level boundary where activity entry or edit becomes official activity state.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Request received is not official completion.
- Client validation is not official completion.
- Personal display update is not official completion.
- Required authority and validation conditions for official completion.
- Official completion as prerequisite for shared-visible and export-safe use.

DRAFT_CORE_RULE_CANDIDATE:
RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_IS_NOT_OFFICIAL_UNTIL_COMPLETION
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- OFFICIAL_APP_STATE
STATEMENT: Activity entry or edit data must not be treated as official activity state until the activity workflow's official completion boundary has been satisfied.
RATIONALE: Activity data drives shared performance views and must not be confused with local display, optimistic display, submitted request, or partial validation state.
ENFORCEMENT: Shared outputs, manager views, leaderboards, exports, and official calculations must consume confirmed activity state only.

---

SECTION_ID: ACTIVITY_SHARED_VISIBILITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

SKELETON_INTENT:
Define when activity data may be consumed by shared views and outputs.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Team page consumption boundary.
- Manager view consumption boundary.
- Leaderboard consumption boundary.
- Live tracker consumption boundary.
- Export-safe consumption boundary.
- Prohibition against shared output consumption of local or optimistic activity state by default.

---

SECTION_ID: ACTIVITY_FAILURE_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_FAILURE_BOUNDARY_RULES
- ACTIVITY_ENTRY_WORKFLOW

SKELETON_INTENT:
Define what must happen when activity entry or edit fails permission, validation, processing, or official completion.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Permission failure.
- Validation failure.
- Processing failure.
- Official confirmation failure.
- Optimistic display rollback or correction requirement.
- User-facing failure language boundary.
- Shared-output protection after failure.

---

SECTION_ID: ACTIVITY_REFRESH_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_REFRESH_BOUNDARY_RULES
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY

SKELETON_INTENT:
Define how activity-related personal and shared views may refresh after entry or edit without making refresh behavior an authority transition.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Personal view refresh after optimistic entry.
- Personal view refresh after official confirmation.
- Shared view refresh only from official or approved shared-visible state.
- Section refresh versus full page refresh as non-authority behavior.
- Downstream refresh boundary.

---

SECTION_ID: ACTIVITY_AUDIT_TRACE_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_AUDIT_TRACE_REQUIREMENTS
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

SKELETON_INTENT:
Define that official activity entry and edit workflows require traceability without defining ledger schema, table names, collection names, or audit implementation.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Actor trace requirement.
- Effective date trace requirement.
- Submitted value trace requirement.
- Official completion trace requirement.
- Replacement or correction trace requirement where applicable.
- Non-ownership of audit schema.

---

SECTION_ID: ACTIVITY_WORKFLOW_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- ACTIVITY_WORKFLOW_ANTI_PATTERNS
- DRIFT_CONTROL

SKELETON_INTENT:
Identify prohibited interpretations and implementation-adjacent shortcuts that would weaken activity workflow source control.

MUST_ADDRESS_IN_FULL_CONTRACT:
- UI row changed equals official activity.
- Submit clicked equals official activity.
- Client validation equals official activity.
- Optimistic activity drives leaderboard.
- Failed save hidden behind successful display.
- Rep and manager views independently calculate official truth from different sources.
- Activity workflow source defines Firestore schema.
- Activity workflow source defines frontend or backend implementation.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- QUALITY_CONTROL

SKELETON_INTENT:
Define acceptance criteria for the completed activity entry workflow contract.

MUST_ADDRESS_IN_FULL_CONTRACT:
- Activity entry and edit boundaries are defined.
- Actor boundary is defined.
- Input boundary is defined.
- Permission boundary is defined.
- Validation boundary is defined.
- Optimistic display boundary is defined.
- Official completion boundary is defined.
- Shared visibility boundary is defined.
- Failure boundary is defined.
- Refresh boundary is defined.
- Audit trace requirement is defined.
- Firestore schema is not defined.
- Frontend implementation is not defined.
- Backend implementation is not defined.
- Business rules are not invented.
- Graph grammar is not redefined.
- Implementation is not approved.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY

SKELETON_INTENT:
Lock the final invariant for the completed contract.

DRAFT_FINAL_RULE_CANDIDATE:
RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_OFFICIAL_BEFORE_SHARED
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE
STATEMENT: Activity data must become official activity state before it may drive shared-visible, export-safe, manager-visible, leaderboard, live tracker, public board, or official calculation outputs.
RATIONALE: Activity workflow output affects operational performance truth beyond one user's immediate screen.
ENFORCEMENT: Future activity implementations and output contracts must consume confirmed activity state for shared or export-safe use unless an ACTIVE source document explicitly defines a stricter boundary.