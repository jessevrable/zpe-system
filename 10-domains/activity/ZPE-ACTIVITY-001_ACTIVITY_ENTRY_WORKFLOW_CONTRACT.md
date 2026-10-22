DOC_ID: ZPE-ACTIVITY-001
DOC_TITLE: Activity Entry Workflow Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-10-22
LAST_APPROVED: 2026-05-18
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
- ZPE-ACTIVITY-000

RELATED_DOCS:
- README.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-085

TAGS:
- ACTIVITY_ENTRY
- ACTIVITY_WORKFLOW
- OFFICIAL_STATE
- OPTIMISTIC_DISPLAY
- SHARED_VISIBILITY
- AUDIT_TRACE
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: ACTIVITY_ENTRY_WORKFLOW_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW

STATEMENT:
ZPE-ACTIVITY-001 defines the activity-domain workflow boundary for entering, editing, validating, confirming, displaying, sharing, refreshing, and tracing daily activity records before implementation work begins.

GOALS:
- DEFINE_ACTIVITY_ENTRY_WORKFLOW_BOUNDARY
- DEFINE_ACTIVITY_EDIT_WORKFLOW_BOUNDARY
- SEPARATE_PERSONAL_OPTIMISTIC_DISPLAY_FROM_OFFICIAL_ACTIVITY_STATE
- DEFINE_ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- DEFINE_ACTIVITY_SHARED_VISIBILITY_BOUNDARY
- DEFINE_ACTIVITY_FAILURE_BOUNDARY
- REQUIRE_ACTIVITY_TRACEABILITY
- PREVENT_SHARED_OUTPUTS_FROM_CONSUMING_UNCONFIRMED_ACTIVITY
- PREVENT_SCHEMA_OR_IMPLEMENTATION_SMUGGLING

NON_GOALS:
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_COMPONENTS
- DEFINE_BACKEND_FUNCTIONS
- DEFINE_UI_LAYOUT
- DEFINE_AUTH_PROVIDER_IMPLEMENTATION
- DEFINE_FIRESTORE_SECURITY_RULES
- DEFINE_METRIC_BUSINESS_MEANINGS
- DEFINE_COMPENSATION_RULES
- DEFINE_EXPORT_FORMATS
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_DEPLOYMENT_STEPS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

WORKFLOW_SCOPE_INCLUDES:
- Rep entering own activity.
- Rep editing own activity where permitted by owning source.
- Manager or admin assisted activity entry where permitted by owning source.
- Manager or admin correction path where permitted by owning source.
- Activity confirmation boundary for shared outputs.
- Activity failure and correction behavior at workflow level.
- Audit trace requirements at workflow level.

WORKFLOW_SCOPE_EXCLUDES:
- Metric definition source.
- Compensation calculation source.
- Storage schema source.
- UI design source.
- Backend implementation source.
- Export implementation source.
- Deployment source.

---

SECTION_ID: ACTIVITY_ENTRY_WORKFLOW_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- DRIFT_CONTROL

DOCTRINE:
Activity entry may feel immediate to the initiating user without becoming official activity state immediately.

DOCTRINE:
A personal row, card, table, or screen update is not proof that activity is official.

DOCTRINE:
Clicking submit, sending a request, receiving a request, or passing client-side validation is not proof that activity is official.

DOCTRINE:
Activity data may drive operational performance views only after the applicable official completion boundary is satisfied.

DOCTRINE:
Activity workflow source must distinguish personal optimistic display, submitted request, validated request, official activity state, shared-visible activity state, and export-safe activity state.

DOCTRINE:
Activity workflow source must not define metric business meaning unless a future ACTIVE source document explicitly grants that scope.

DOCTRINE:
Activity workflow source must not depend on prior chat memory, project memory, old sheets behavior, or uncommitted implementation artifacts to be interpreted correctly.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_DISPLAY_IS_NOT_ACTIVITY_AUTHORITY
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- ACTIVITY_OPTIMISTIC_DISPLAY_BOUNDARY
STATEMENT: Displaying activity data in a user interface does not make that activity data official.
RATIONALE: Activity display may be local, optimistic, cached, stale, incomplete, or pending official confirmation.
ENFORCEMENT: Shared outputs and official calculations must not consume activity display state as authority.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_SUBMIT_IS_NOT_ACTIVITY_AUTHORITY
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Submitting activity data does not make that activity data official.
RATIONALE: Submitted activity may still fail permission, validation, processing, trace, persistence, or confirmation boundaries.
ENFORCEMENT: Future implementations must distinguish submitted activity from officially completed activity.

---

SECTION_ID: ACTIVITY_ENTRY_ACTOR_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ENTRY_ACTOR_RULES
- ACTIVITY_PERMISSION_BOUNDARY_RULES

ACTOR_DEF:
INITIATING_ACTOR = The user or system role that starts an activity entry or edit request.

ACTOR_DEF:
AFFECTED_REP = The rep whose activity record would be created, edited, replaced, corrected, or confirmed.

ACTOR_DEF:
OWN_ACTIVITY_ACTOR = A rep initiating entry or edit for that rep's own activity.

ACTOR_DEF:
ASSISTED_ENTRY_ACTOR = A manager or admin initiating entry or edit for another rep where permitted by owning source.

ACTOR_DEF:
SYSTEM_SUPPORT_ACTOR = A non-human system process that refreshes, reconciles, confirms, rejects, or propagates workflow state without redefining activity meaning.

ACTOR_RULE:
Own activity entry and assisted activity entry are separate actor paths.

ACTOR_RULE:
Separate actor paths may belong to the same workflow family but must not be treated as the same authority path.

ACTOR_RULE:
The initiating actor must be known before activity can become official.

ACTOR_RULE:
The affected rep must be known before activity can become official.

ACTOR_RULE:
A system support actor may support workflow progression but must not invent activity meaning, metric meaning, permission meaning, or business rules.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_ACTOR_AND_AFFECTED_REP_REQUIRED
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
STATEMENT: Official activity completion requires identification of both the initiating actor and the affected rep.
RATIONALE: Activity records affect individual and shared performance truth, so actor and affected-rep context must be traceable.
ENFORCEMENT: Activity requests without sufficient actor and affected-rep context must not become official activity state.

RULE_TYPE: REQUIREMENT
RULE_ID: ASSISTED_ENTRY_SEPARATE_AUTHORITY_PATH
APPLIES_TO:
- ACTIVITY_ENTRY_ACTOR_RULES
- ACTIVITY_PERMISSION_BOUNDARY_RULES
STATEMENT: Manager or admin assisted activity entry must follow a separately identified authority path from a rep entering that rep's own activity.
RATIONALE: Editing another rep's activity carries different permission and traceability requirements.
ENFORCEMENT: Future workflow or implementation source must not collapse own-entry and assisted-entry permissions into one implied path.

---

SECTION_ID: ACTIVITY_INPUT_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_INPUT_BOUNDARY_RULES
- ACTIVITY_ENTRY_WORKFLOW

INPUT_BOUNDARY_DEF:
Activity input boundary is the contract-level set of activity information a workflow may accept before validation, without defining field names, request objects, collection names, form layout, or component state.

ACTIVITY_INPUT_MAY_INCLUDE:
- Affected rep identity.
- Initiating actor identity.
- Effective date.
- Activity metric values.
- Notes where permitted by owning source.
- Special detail values where required by owning source.
- Source context.
- Replacement or correction context where applicable.

ACTIVITY_INPUT_MUST_NOT_DEFINE:
- Firestore field names.
- Firestore collection names.
- API request structure.
- React state shape.
- Form component layout.
- Payload schema.
- Export column structure.
- Business meaning of each metric.
- Compensation treatment of each metric.

INPUT_RULE:
Activity input categories are not implementation data structures.

INPUT_RULE:
Activity input may include metric values without defining metric meaning.

INPUT_RULE:
Activity input may include special detail values only when owning source requires or permits those details.

INPUT_RULE:
Activity input must be validated before official completion.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_INPUT_BOUNDARY_NOT_SCHEMA
APPLIES_TO:
- ACTIVITY_INPUT_BOUNDARY_RULES
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
STATEMENT: Activity input boundaries must not be interpreted as Firestore schema, payload schema, API request structure, form state, or export format.
RATIONALE: Workflow input scope and implementation data shape are separate architecture concerns.
ENFORCEMENT: Schema or implementation structure requires separately approved source.

---

SECTION_ID: ACTIVITY_PERMISSION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_PERMISSION_BOUNDARY_RULES
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

PERMISSION_BOUNDARY_DEF:
Activity permission boundary is the point before official activity mutation where the workflow determines whether the initiating actor may create, edit, replace, correct, or confirm activity for the affected rep and effective date.

PERMISSION_MUST_CHECK:
- Initiating actor identity.
- Affected rep identity.
- Whether the actor may enter own activity.
- Whether the actor may enter or edit another rep's activity.
- Whether the effective date is editable.
- Whether the requested action is entry, edit, replacement, correction, or confirmation.
- Whether source-defined restrictions apply to the requested activity action.

PERMISSION_RULE:
Permission validation is required before activity data can become official.

PERMISSION_RULE:
Permission failure must prevent official activity completion.

PERMISSION_RULE:
Permission failure must not be hidden behind successful personal display.

PERMISSION_RULE:
This document does not define auth provider, permission table schema, Firestore security rules, or role storage.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_PERMISSION_BEFORE_OFFICIAL_MUTATION
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Activity entry or edit data must pass the applicable permission boundary before it may become official activity state.
RATIONALE: Activity state affects operational performance truth and must not be mutated by unauthorized actors.
ENFORCEMENT: Activity requests that fail permission must remain non-official and must not drive shared-visible or export-safe outputs.

---

SECTION_ID: ACTIVITY_VALIDATION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_VALIDATION_BOUNDARY_RULES
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

VALIDATION_BOUNDARY_DEF:
Activity validation boundary is the workflow point where submitted activity is checked for required source-defined conditions before official completion.

VALIDATION_MUST_CHECK_WHEN_APPLICABLE:
- Actor validity.
- Affected rep validity.
- Effective date validity.
- Metric value shape.
- Required versus optional activity fields.
- Entry versus edit action validity.
- Editability of the target activity date or record.
- Replacement or correction context.
- Required special details.
- Workflow source constraints.

VALIDATION_RULE:
Validation must happen before official activity completion.

VALIDATION_RULE:
Validation does not create official activity state unless the owning workflow explicitly defines validation as sufficient for official completion.

VALIDATION_RULE:
Client-side validation may improve user experience but is not sufficient for official completion by default.

VALIDATION_RULE:
This document does not define metric formulas, metric business meanings, compensation calculations, or exact validation code.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_VALIDATION_BEFORE_OFFICIAL_COMPLETION
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
STATEMENT: Activity entry or edit data must satisfy applicable validation boundaries before it may become official activity state.
RATIONALE: Invalid activity data must not drive shared performance views.
ENFORCEMENT: Activity data that fails validation must remain non-official and must not feed shared-visible or export-safe outputs.

---

SECTION_ID: ACTIVITY_OPTIMISTIC_DISPLAY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_OPTIMISTIC_DISPLAY_BOUNDARY
- ACTIVITY_ENTRY_WORKFLOW

OPTIMISTIC_ACTIVITY_DEF:
Optimistic activity display is temporary personal display of an activity entry or edit before official activity completion.

OPTIMISTIC_DISPLAY_ALLOWED_WHEN:
- The display is personal to the initiating user's context.
- The display does not publish to shared outputs by default.
- The display can be replaced, corrected, or rolled back after official confirmation or failure.
- The user-facing language does not overstate official completion.
- The owning workflow defines how confirmation, failure, timeout, or corrected values are handled.

OPTIMISTIC_DISPLAY_MUST_NOT:
- Create official activity state.
- Feed manager-visible totals by default.
- Feed team-visible totals by default.
- Feed leaderboards by default.
- Feed live tracker shared outputs by default.
- Feed exports by default.
- Hide permission failure.
- Hide validation failure.
- Hide official confirmation failure.

OPTIMISTIC_DISPLAY_RULE:
Personal optimistic activity display is allowed for speed and usability.

OPTIMISTIC_DISPLAY_RULE:
Optimistic activity display must remain bounded to personal context until confirmed official or explicitly permitted by a future ACTIVE source.

OPTIMISTIC_DISPLAY_RULE:
Optimistic display must not be used as a workaround for official completion.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_OPTIMISTIC_DISPLAY_PERSONAL_ONLY_BY_DEFAULT
APPLIES_TO:
- ACTIVITY_OPTIMISTIC_DISPLAY_BOUNDARY
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY
STATEMENT: Optimistic activity display may appear in the initiating user's personal context but must not feed shared-visible, export-safe, manager-visible, leaderboard, live tracker, public board, or official calculation outputs by default.
RATIONALE: Optimistic display improves speed but is not confirmed operational truth.
ENFORCEMENT: Shared outputs must wait for official activity state unless a future ACTIVE workflow source explicitly grants a bounded exception.

---

SECTION_ID: ACTIVITY_OFFICIAL_COMPLETION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_OFFICIAL_COMPLETION_RULES
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

OFFICIAL_COMPLETION_DEF:
Activity official completion is the workflow boundary where activity entry or edit data becomes accepted official activity state for the affected rep and effective date.

NOT_OFFICIAL_COMPLETION_BY_ITSELF:
- Row changed on screen.
- Card changed on screen.
- Submit button clicked.
- Request sent.
- Request received.
- Client-side validation passed.
- Personal optimistic display updated.
- Section refreshed.
- Payload refreshed.
- Shared page opened.
- Export generated.

OFFICIAL_COMPLETION_REQUIRES:
- Initiating actor identified.
- Affected rep identified.
- Effective date identified.
- Activity input received.
- Permission boundary satisfied.
- Validation boundary satisfied.
- Workflow authority boundary satisfied.
- Official activity mutation accepted through the owning workflow.
- Required traceability captured at workflow level.
- Failure state absent for the official mutation attempt.

OFFICIAL_COMPLETION_RULE:
Official completion is required before activity drives shared-visible state.

OFFICIAL_COMPLETION_RULE:
Official completion is required before activity drives export-safe state.

OFFICIAL_COMPLETION_RULE:
Official completion is required before activity drives official calculations.

OFFICIAL_COMPLETION_RULE:
Official completion must be traceable.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_IS_NOT_OFFICIAL_UNTIL_COMPLETION
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- OFFICIAL_APP_STATE
STATEMENT: Activity entry or edit data must not be treated as official activity state until the activity workflow's official completion boundary has been satisfied.
RATIONALE: Activity data drives shared performance views and must not be confused with local display, optimistic display, submitted request, or partial validation state.
ENFORCEMENT: Shared outputs, manager views, leaderboards, exports, and official calculations must consume confirmed activity state only.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_OFFICIAL_COMPLETION_TRACEABLE
APPLIES_TO:
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- ACTIVITY_AUDIT_TRACE_REQUIREMENTS
STATEMENT: Official activity completion must preserve enough trace context to identify who initiated the change, which rep and date were affected, what activity was submitted, and when the change became official.
RATIONALE: Activity records affect operational performance truth and must be auditable.
ENFORCEMENT: Activity changes without required trace context must not be treated as completed official activity.

---

SECTION_ID: ACTIVITY_SHARED_VISIBILITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

SHARED_ACTIVITY_OUTPUTS_INCLUDE:
- Manager views.
- Team pages.
- Leaderboards.
- Live tracker shared outputs.
- Public boards.
- Agency summaries.
- Shared payloads.
- Exports.
- Reports.
- Official calculations.
- Compensation-adjacent summaries.

SHARED_VISIBILITY_RULE:
Shared activity outputs must consume official activity state or a stricter ACTIVE source-defined state.

SHARED_VISIBILITY_RULE:
Shared activity outputs must not consume local display state.

SHARED_VISIBILITY_RULE:
Shared activity outputs must not consume optimistic activity display state by default.

SHARED_VISIBILITY_RULE:
Shared activity outputs must not consume submitted activity request state.

SHARED_VISIBILITY_RULE:
Shared activity outputs must not independently calculate official truth from separate local formulas when official activity state exists.

SHARED_VISIBILITY_RULE:
Manager and admin views should favor confirmed activity state over immediate optimistic appearance.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_SHARED_OUTPUTS_REQUIRE_OFFICIAL_STATE
APPLIES_TO:
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE
STATEMENT: Shared activity outputs must use official activity state or a stricter ACTIVE source-defined state, not local display, optimistic display, submitted request, or partial validation state.
RATIONALE: Shared activity outputs represent operational performance truth beyond one user's immediate screen.
ENFORCEMENT: Future shared-output contracts must identify their confirmed activity state source before implementation approval.

---

SECTION_ID: ACTIVITY_FAILURE_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_FAILURE_BOUNDARY_RULES
- ACTIVITY_ENTRY_WORKFLOW

FAILURE_BOUNDARY_DEF:
Activity failure boundary is the workflow point where an activity entry or edit cannot proceed to official completion because permission, validation, processing, trace, confirmation, or another required boundary failed.

FAILURE_TYPES_INCLUDE:
- Permission failure.
- Validation failure.
- Processing failure.
- Official confirmation failure.
- Required trace failure.
- Connectivity or availability interruption.
- Corrected-value mismatch after processing.

FAILURE_RULE:
Failure must prevent official activity completion for the failed request.

FAILURE_RULE:
Failure must prevent failed activity from feeding shared-visible state.

FAILURE_RULE:
Failure must prevent failed activity from feeding export-safe state.

FAILURE_RULE:
Failure must not be hidden behind successful optimistic display.

FAILURE_RULE:
Personal optimistic display must be rolled back, corrected, replaced, or clearly marked as unconfirmed when the request fails.

FAILURE_RULE:
User-facing failure language must be clear enough for correction or retry when correction or retry is possible.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_FAILURE_VISIBLE_ENOUGH_TO_CORRECT
APPLIES_TO:
- ACTIVITY_FAILURE_BOUNDARY_RULES
- ACTIVITY_OPTIMISTIC_DISPLAY_BOUNDARY
STATEMENT: If an activity entry or edit fails permission, validation, processing, or official confirmation, the app must not silently preserve the failed optimistic result as if it were saved.
RATIONALE: Silent failure creates false user confidence and corrupts operational trust.
ENFORCEMENT: Future UI behavior and workflow implementation must roll back, correct, replace, or clearly identify failed unconfirmed activity.

---

SECTION_ID: ACTIVITY_REFRESH_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_REFRESH_BOUNDARY_RULES
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY

REFRESH_BOUNDARY_DEF:
Activity refresh boundary defines how activity-related views may update after entry, edit, confirmation, or failure without making refresh behavior an authority transition.

REFRESH_RULE:
Refreshing personal activity display does not create official activity state.

REFRESH_RULE:
Refreshing shared activity display does not create official activity state.

REFRESH_RULE:
Refreshing payloads does not create official activity state.

REFRESH_RULE:
Personal activity views may refresh from optimistic display state before confirmation when allowed by owning source.

REFRESH_RULE:
Personal activity views must reconcile to official state, corrected state, or failure state after official confirmation or failure.

REFRESH_RULE:
Shared activity views must refresh from official activity state or stricter ACTIVE source-defined state.

REFRESH_RULE:
Section refresh is preferred over full-page reload where future implementation permits it, but this document does not define implementation architecture.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_REFRESH_NOT_AUTHORITY
APPLIES_TO:
- ACTIVITY_REFRESH_BOUNDARY_RULES
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Refreshing an activity row, card, table, dashboard section, payload, shared view, or export does not create official activity authority.
RATIONALE: Refresh is display or synchronization behavior, not official completion.
ENFORCEMENT: Official activity state must be created through the activity workflow's official completion boundary.

---

SECTION_ID: ACTIVITY_AUDIT_TRACE_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_AUDIT_TRACE_REQUIREMENTS
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

TRACE_REQUIREMENT_DEF:
Activity traceability is the workflow-level requirement that official activity changes preserve enough context to reconstruct who changed what, for whom, for which date, through which action type, and with what official outcome.

OFFICIAL_ACTIVITY_TRACE_MUST_IDENTIFY:
- Initiating actor.
- Affected rep.
- Effective date.
- Activity action type.
- Submitted activity values at workflow level.
- Official completion outcome.
- Official completion timing or ordering context.
- Replacement, correction, or assisted-entry context where applicable.
- Failure context where trace is required by owning source.

TRACE_RULE:
Official activity entry requires traceability.

TRACE_RULE:
Official activity edit, replacement, or correction requires traceability.

TRACE_RULE:
Manager or admin assisted activity entry requires traceability distinct from own-entry trace.

TRACE_RULE:
Traceability requirements do not define ledger schema, audit table shape, Firestore collection names, or storage implementation.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVITY_TRACE_REQUIRED_FOR_OFFICIAL_CHANGES
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_EDIT_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Official activity changes must preserve workflow-level traceability for actor, affected rep, effective date, submitted values, action type, official outcome, and correction or replacement context where applicable.
RATIONALE: Official activity changes affect shared performance truth and must be reviewable.
ENFORCEMENT: Future implementation must satisfy traceability requirements before activity changes are treated as official.

---

SECTION_ID: ACTIVITY_WORKFLOW_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- ACTIVITY_WORKFLOW_ANTI_PATTERNS
- DRIFT_CONTROL

ANTI_PATTERN:
Treating a changed activity row as official activity.

ANTI_PATTERN:
Treating submit clicked as official activity.

ANTI_PATTERN:
Treating request received as official activity.

ANTI_PATTERN:
Treating client-side validation as official activity.

ANTI_PATTERN:
Allowing optimistic activity display to drive leaderboards, manager views, live tracker, public boards, exports, or official calculations by default.

ANTI_PATTERN:
Silently hiding failed saves behind successful-looking optimistic display.

ANTI_PATTERN:
Letting rep views and manager views calculate official activity truth independently from different state sources.

ANTI_PATTERN:
Using activity workflow source to define Firestore schema.

ANTI_PATTERN:
Using activity workflow source to define frontend implementation.

ANTI_PATTERN:
Using activity workflow source to define backend implementation.

ANTI_PATTERN:
Using activity workflow source to define business metric meaning or compensation treatment.

RULE_TYPE: ANTI_PATTERN
RULE_ID: ACTIVITY_UI_SAYS_SO_AUTHORITY
APPLIES_TO:
- ACTIVITY_OPTIMISTIC_DISPLAY_BOUNDARY
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Treating activity as official because the user interface shows it is prohibited.
RATIONALE: UI display may be optimistic, cached, stale, partial, or failed.
ENFORCEMENT: Official activity must come from the workflow's official completion boundary.

RULE_TYPE: ANTI_PATTERN
RULE_ID: ACTIVITY_SCHEMA_SMUGGLING
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
STATEMENT: Activity workflow source must not define Firestore schema, payload schema, API shape, form state shape, or export format.
RATIONALE: Workflow authority and implementation data shape are separate source concerns.
ENFORCEMENT: Move schema and payload decisions to properly scoped source after explicit approval.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines activity entry workflow scope.
- The document defines activity edit workflow scope.
- The document separates personal optimistic display from official activity state.
- The document defines actor categories.
- The document separates own-entry and assisted-entry authority paths.
- The document defines activity input boundaries without schema.
- The document defines permission boundaries without auth implementation.
- The document defines validation boundaries without metric business rules.
- The document defines optimistic display boundaries.
- The document defines official completion boundaries.
- The document defines shared visibility boundaries.
- The document defines failure boundaries.
- The document defines refresh boundaries without creating authority.
- The document defines audit trace requirements without ledger schema.
- The document blocks shared outputs from consuming unconfirmed activity by default.
- The document blocks independent official truth calculations from different view sources.
- The document does not define Firestore schema.
- The document does not define frontend implementation.
- The document does not define backend implementation.
- The document does not define UI layout.
- The document does not define metric business meanings.
- The document does not define compensation rules.
- The document does not redefine graph grammar.
- The document does not authorize implementation planning or execution.
- The document aligns with ZPE-APP-001 and ZPE-APP-002.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can determine when activity entry or edit is merely displayed, submitted, validated, official, shared-visible, export-safe, failed, refreshed, or traceable without relying on implementation assumptions or prior conversation memory.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
- ACTIVITY_SHARED_VISIBILITY_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_OFFICIAL_BEFORE_SHARED
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE
STATEMENT: Activity data must become official activity state before it may drive shared-visible, export-safe, manager-visible, leaderboard, live tracker, public board, or official calculation outputs.
RATIONALE: Activity workflow output affects operational performance truth beyond one user's immediate screen.
ENFORCEMENT: Future activity implementations and output contracts must consume confirmed activity state for shared or export-safe use unless an ACTIVE source document explicitly defines a stricter boundary.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_WORKFLOW_SOURCE_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- ACTIVITY_ENTRY_WORKFLOW
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of the activity entry workflow contract does not authorize Firestore schema design, frontend implementation, backend implementation, UI design, deployment work, or build execution.
RATIONALE: Workflow source approval and implementation approval are separate controls.
ENFORCEMENT: Stop at activity workflow source definition unless implementation is explicitly approved for the affected scope.
