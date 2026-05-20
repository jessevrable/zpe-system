DOC_ID: ZPE-APP-002
DOC_TITLE: Application Runtime Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-19
LAST_APPROVED: 2026-05-19
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- APPLICATION_RUNTIME_BOUNDARY
- APP_RUNTIME_AUTHORITY_BOUNDARY
- APP_RUNTIME_STATE_BOUNDARY
- APP_VISIBILITY_BOUNDARY
- APP_OFFICIAL_STATE_BOUNDARY

OWNS:
- APPLICATION_RUNTIME_BOUNDARY_PURPOSE
- APP_RUNTIME_ROLE_BOUNDARY_RULES
- APP_RUNTIME_STATE_CLASS_RULES
- APP_FRONTEND_AUTHORITY_LIMITS
- APP_AUTHORITY_PROCESSING_LIMITS
- APP_OFFICIAL_STATE_BOUNDARY_RULES
- APP_OPTIMISTIC_STATE_BOUNDARY_RULES
- APP_SHARED_VISIBILITY_BOUNDARY_RULES
- APP_USER_FACING_PROCESSING_LANGUAGE_RULES
- APP_RUNTIME_REFRESH_BOUNDARY_RULES
- APP_RUNTIME_WORKFLOW_REQUIREMENT_RULES
- APP_RUNTIME_BOUNDARY_ANTI_PATTERNS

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
- ACTIVITY_SUBMISSION_WORKFLOW_DETAILS
- MANAGER_WORKFLOW_DETAILS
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
- ZPE-005
- ZPE-DOMAINS-000
- ZPE-APP-000
- ZPE-APP-001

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
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

SUPERSEDES:
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- APPLICATION_RUNTIME_BOUNDARY
- APP_RUNTIME_AUTHORITY
- OFFICIAL_STATE
- OPTIMISTIC_STATE
- SHARED_VISIBILITY
- IMPLEMENTATION_APPROVAL_BOUNDARY
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: APP_002_MIGRATION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- SOURCE_MIGRATION
- APP_DOMAIN_SOURCE_DISCOVERY

MIGRATION_ACTION:
OPTION_B_RECLASSIFICATION_COMPLETED

MIGRATED_FROM_DOC_ID:
ZPE-APP-002

MIGRATED_FROM_PATH:
app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

MIGRATED_TO_DOC_ID:
ZPE-APP-002

MIGRATED_TO_PATH:
10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

MIGRATION_RULE:
ZPE-APP-002 is the current retrieval-first app-domain source for application runtime boundary behavior after creation, read-back verification, and routing through ZPE-APP-000.

MIGRATION_RULE:
The old `app/` path for ZPE-APP-002 is historical trace only after this document is routed current.

MIGRATION_RULE:
This document is a full inline migration of the accepted APP-002 source behavior. It is not a wrapper, placeholder, partial migration stub, or inherits-unchanged reference.

---

SECTION_ID: APPLICATION_RUNTIME_BOUNDARY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- APPLICATION_RUNTIME_BOUNDARY
- APP_RUNTIME_AUTHORITY_BOUNDARY
- APP_OFFICIAL_STATE_BOUNDARY

STATEMENT:
ZPE-APP-002 defines the application runtime boundary for how the Zimmerman Performance Engine app separates user-visible display, optimistic interaction, submitted requests, validation, official state, shared visibility, and export-safe state before implementation work begins.

GOALS:
- SEPARATE_DISPLAY_FROM_OFFICIAL_TRUTH
- SEPARATE_OPTIMISTIC_STATE_FROM_OFFICIAL_STATE
- DEFINE_APP_RUNTIME_AUTHORITY_BOUNDARIES
- DEFINE_SHARED_VISIBILITY_BOUNDARIES
- PREVENT_FRONTEND_AUTHORITY_DRIFT
- PREVENT_CACHE_OR_PAYLOAD_AUTHORITY_DRIFT
- REQUIRE_OFFICIAL_COMPLETION_BOUNDARIES_FOR_FUTURE_WORKFLOWS
- SUPPORT_FAST_USER_EXPERIENCE_WITHOUT_COMPROMISING_OFFICIAL_TRUTH

NON_GOALS:
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_COMPONENTS
- DEFINE_BACKEND_FUNCTIONS
- DEFINE_UI_LAYOUT
- DEFINE_BUSINESS_RULES
- DEFINE_ACTIVITY_SUBMISSION_WORKFLOW_DETAILS
- DEFINE_MANAGER_WORKFLOW_DETAILS
- DEFINE_EXPORT_FORMATS
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_DEPLOYMENT_STEPS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines application runtime authority boundaries.

CORE_BOUNDARY:
This document does not define storage schema, service implementation, component design, or deployment mechanics.

CORE_BOUNDARY:
This document does not define complete workflow topology.

CORE_BOUNDARY:
Future workflow documents must define their own official completion boundaries before implementation approval.

---

SECTION_ID: RUNTIME_BOUNDARY_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- APPLICATION_RUNTIME_BOUNDARY
- APP_RUNTIME_AUTHORITY_BOUNDARY
- DRIFT_CONTROL

DOCTRINE:
The application should feel fast to users without allowing fast display behavior to become official runtime truth.

DOCTRINE:
Frontend display, local state, cached state, optimistic state, submitted requests, validated requests, official state, shared-visible state, and export-safe state are separate runtime concerns.

DOCTRINE:
A user-visible update is not proof that official state changed.

DOCTRINE:
A request submission is not proof that official state changed.

DOCTRINE:
Client-side validation is not proof that official state changed.

DOCTRINE:
Shared views must prioritize confirmed official state over immediate appearance.

DOCTRINE:
Personal views may use bounded optimistic behavior when the UI clearly remains subject to official confirmation.

DOCTRINE:
The application runtime must preserve the distinction between polished user experience and protected operational authority.

RULE_TYPE: INVARIANT
RULE_ID: DISPLAY_IS_NOT_AUTHORITY
APPLIES_TO:
- APP_RUNTIME_STATE
- APP_FRONTEND_BEHAVIOR
- APP_SHARED_VISIBILITY
STATEMENT: Displaying a value does not grant authority to that value and does not make the value official runtime truth.
RATIONALE: User-visible state can be local, cached, stale, optimistic, or partial.
ENFORCEMENT: Shared outputs, official calculations, exports, and manager-facing totals must not treat display state as official state.

RULE_TYPE: INVARIANT
RULE_ID: SUBMISSION_IS_NOT_OFFICIAL_COMPLETION
APPLIES_TO:
- APP_RUNTIME_WORKFLOWS
- APP_OFFICIAL_STATE_BOUNDARY
STATEMENT: Submitting a request does not create official state unless the future owning workflow defines submission as part of a completed official authority path.
RATIONALE: Submitted requests may fail validation, permission checks, persistence, synchronization, or downstream refresh.
ENFORCEMENT: Future workflows must define official completion before submitted data can drive shared or export-safe outputs.

---

SECTION_ID: APP_RUNTIME_ROLE_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_RUNTIME_AUTHORITY_BOUNDARY
- APP_RUNTIME_ROLE_BOUNDARY_RULES

RUNTIME_ROLE_DEF:
USER_INTERFACE_ROLE = The logical role that captures input, presents state, gives user feedback, and may perform bounded client-side validation or optimistic display.

RUNTIME_ROLE_DEF:
REQUEST_PROCESSING_ROLE = The logical role that receives submitted requests, performs server-side or protected validation when implementation exists, and coordinates official mutation only when an approved workflow grants that authority.

RUNTIME_ROLE_DEF:
OFFICIAL_STATE_ROLE = The logical role that represents protected accepted runtime truth after the applicable authority and validation boundaries have been satisfied.

RUNTIME_ROLE_DEF:
SHARED_OUTPUT_ROLE = The logical role that exposes official or approved shared-visible state to team pages, manager views, leaderboards, exports, summaries, payloads, or public displays.

RUNTIME_ROLE_BOUNDARY:
Runtime roles are logical architecture boundaries, not implementation components.

RUNTIME_ROLE_BOUNDARY:
Runtime roles do not define Firebase services, Firestore collections, API endpoints, React components, Apps Script functions, queues, jobs, payload documents, or deployment assets.

RUNTIME_ROLE_BOUNDARY:
A future implementation may map one runtime role to one or more technical systems only after implementation planning is explicitly approved.

RUNTIME_ROLE_BOUNDARY:
No runtime role may create business meaning not already defined by owning source documents.

RULE_TYPE: INVARIANT
RULE_ID: RUNTIME_ROLES_ARE_NOT_IMPLEMENTATION_DESIGN
APPLIES_TO:
- APPLICATION_RUNTIME_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Runtime roles defined by this document are logical authority boundaries and must not be treated as implementation architecture, service design, code structure, Firestore schema, or deployment plan.
RATIONALE: Runtime authority must be defined before implementation, but runtime authority does not authorize implementation design.
ENFORCEMENT: Do not convert runtime role definitions into technical build plans without explicit implementation approval.

---

SECTION_ID: APP_RUNTIME_STATE_CLASS_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_RUNTIME_STATE_BOUNDARY
- APP_OFFICIAL_STATE_BOUNDARY

STATE_CLASS_BOUNDARY:
State classes in this document are application runtime boundary vocabulary.

STATE_CLASS_BOUNDARY:
State classes are not database fields, enum requirements, UI labels, graph STATE_NODE objects, queue states, implementation states, or Firestore document schemas.

APP_RUNTIME_STATE_CLASS:
LOCAL_DISPLAY_STATE = State currently shown in a user interface that may be derived from local memory, cached payloads, optimistic changes, or official state.

APP_RUNTIME_STATE_CLASS:
OPTIMISTIC_DISPLAY_STATE = Temporary user-visible state that reflects a requested change before official confirmation.

APP_RUNTIME_STATE_CLASS:
SUBMITTED_REQUEST_STATE = A requested change that has been sent from the user interface toward protected processing but has not yet satisfied official completion.

APP_RUNTIME_STATE_CLASS:
VALIDATED_REQUEST_STATE = A requested change that has passed defined validation boundaries for the applicable workflow but is not official unless the workflow defines validation as sufficient for official completion.

APP_RUNTIME_STATE_CLASS:
OFFICIAL_APP_STATE = Accepted runtime truth for the application scope after the applicable authority, validation, persistence, and completion boundaries defined by the owning workflow have been satisfied.

APP_RUNTIME_STATE_CLASS:
SHARED_VISIBLE_STATE = State approved for display outside the initiating user's local context, including team pages, manager views, leaderboards, public boards, summaries, or shared operational outputs.

APP_RUNTIME_STATE_CLASS:
EXPORT_SAFE_STATE = State approved for exports, reports, audit views, compensation-adjacent summaries, or other durable external use according to the owning export or reporting source.

APP_RUNTIME_STATE_CLASS:
REJECTED_REQUEST_STATE = A requested change that failed validation, permission, processing, or official completion and must not become official state unless corrected and resubmitted through an approved workflow.

STATE_CLASS_RULE:
A state class may be represented by different technical mechanisms in future implementation only after implementation approval.

STATE_CLASS_RULE:
A state class must not be used to infer storage location, table shape, collection design, queue design, component structure, or API design.

RULE_TYPE: INVARIANT
RULE_ID: FRONTEND_DISPLAY_IS_NOT_OFFICIAL_STATE
APPLIES_TO:
- LOCAL_DISPLAY_STATE
- OPTIMISTIC_DISPLAY_STATE
- OFFICIAL_APP_STATE
STATEMENT: Frontend display, local cache, optimistic UI, and user-visible confirmation must not be treated as official runtime truth unless the official authority boundary for the applicable workflow has been satisfied.
RATIONALE: Fast interaction must not bypass protected source of truth.
ENFORCEMENT: Future app workflows must define how official state is reached before shared outputs or exports consume changed values.

RULE_TYPE: REQUIREMENT
RULE_ID: STATE_CLASSES_DO_NOT_DEFINE_SCHEMA
APPLIES_TO:
- APP_RUNTIME_STATE_CLASS_RULES
- FIRESTORE_SCHEMA
STATEMENT: App runtime state classes must not be interpreted as Firestore fields, collection names, enum values, payload schemas, or implementation data structures.
RATIONALE: Runtime boundary vocabulary must not smuggle schema design into source definition.
ENFORCEMENT: Schema source requires separate explicit approval and a properly scoped document.

---

SECTION_ID: APP_FRONTEND_AUTHORITY_LIMITS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_FRONTEND_AUTHORITY_LIMITS
- APP_RUNTIME_AUTHORITY_BOUNDARY

FRONTEND_MAY:
- Display official state received from approved sources.
- Display cached state with appropriate freshness treatment when future source defines caching behavior.
- Capture user input.
- Preserve in-progress input locally.
- Perform bounded client-side validation for user experience.
- Show optimistic display state in personal context when allowed by the owning workflow.
- Show polished status messages.
- Request section refreshes.
- Request protected writes through approved workflows.

FRONTEND_MUST_NOT:
- Declare official state.
- Bypass protected authority validation.
- Treat local display as shared truth.
- Publish optimistic state to shared outputs.
- Create export-safe state.
- Decide final permissions.
- Override official state.
- Define business meaning.
- Mutate shared-visible state directly unless a future ACTIVE source explicitly grants and bounds that authority.

FRONTEND_AUTHORITY_RULE:
The frontend may request official change but must not become official authority by default.

FRONTEND_AUTHORITY_RULE:
The frontend may make user experience faster, but it must not make official truth less protected.

FRONTEND_AUTHORITY_RULE:
Client-side validation is a user-experience aid unless an owning ACTIVE source explicitly defines otherwise.

RULE_TYPE: INVARIANT
RULE_ID: FRONTEND_NOT_OFFICIAL_AUTHORITY_FOR_APP_STATE
APPLIES_TO:
- APP_FRONTEND_BEHAVIOR
- APP_OFFICIAL_STATE_BOUNDARY
STATEMENT: The frontend must not be treated as official authority for app state unless an ACTIVE source document explicitly grants a bounded authority exception.
RATIONALE: Frontend-controlled official truth creates security, audit, consistency, and trust risk.
ENFORCEMENT: Official state changes must pass through the applicable protected authority path before shared or export-safe use.

---

SECTION_ID: APP_AUTHORITY_PROCESSING_LIMITS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_AUTHORITY_PROCESSING_LIMITS
- APP_RUNTIME_AUTHORITY_BOUNDARY

AUTHORITY_PROCESSING_MAY:
- Receive submitted requests.
- Validate request shape when implementation exists.
- Validate permissions when implementation exists.
- Apply business rules only when those rules are defined by owning source.
- Mutate official state only through approved workflows.
- Preserve audit traces when required by owning source.
- Confirm or reject submitted requests.
- Trigger downstream refresh only when the owning workflow permits it.

AUTHORITY_PROCESSING_MUST_NOT:
- Invent business rules not defined by owning source.
- Treat successful request receipt as official completion.
- Treat successful validation as official completion unless the owning workflow explicitly defines that boundary.
- Treat payload refresh as source of official truth.
- Treat export generation as source of official truth.
- Hide rejection, validation failure, permission failure, or processing failure behind successful UI appearance.

AUTHORITY_PROCESSING_RULE:
Authority processing is bounded by source-defined workflow rules.

AUTHORITY_PROCESSING_RULE:
Authority processing may confirm official state only when the applicable workflow defines official completion.

AUTHORITY_PROCESSING_RULE:
Authority processing must not silently expand app authority beyond the document that owns the requested workflow.

RULE_TYPE: REQUIREMENT
RULE_ID: AUTHORITY_PROCESSING_REQUIRES_OWNING_WORKFLOW
APPLIES_TO:
- APP_RUNTIME_WORKFLOWS
- APP_OFFICIAL_STATE_BOUNDARY
STATEMENT: A runtime action may become official only through an owning workflow that defines validation, authority, completion, and downstream visibility boundaries.
RATIONALE: Official app state must be traceable to bounded source authority.
ENFORCEMENT: Do not approve implementation for official mutations until the owning workflow defines these boundaries.

---

SECTION_ID: APP_OFFICIAL_STATE_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_OFFICIAL_STATE_BOUNDARY_RULES
- APP_RUNTIME_STATE_BOUNDARY

OFFICIAL_STATE_RULE:
Official app state is accepted runtime truth for the application scope after source-defined authority and validation boundaries are satisfied.

OFFICIAL_STATE_RULE:
Official state must be distinguished from local display, optimistic display, submitted requests, validation status, queue presence, cache refresh, payload generation, and export generation.

OFFICIAL_STATE_RULE:
Official state must be the source for shared-visible state unless an ACTIVE source document explicitly defines a different bounded source.

OFFICIAL_STATE_RULE:
Official state must be the source for export-safe state unless an ACTIVE export or reporting source defines stricter requirements.

OFFICIAL_STATE_RULE:
Official state must not depend on a user interface remaining open, a local cache remaining present, or an optimistic value remaining displayed.

NOT_OFFICIAL_BY_ITSELF:
- UI row update.
- Form success animation.
- Local storage change.
- Browser memory change.
- Client-side validation pass.
- Request sent.
- Request received.
- Queue job created.
- Payload refreshed.
- Section refreshed.
- Manager page displayed.
- Export file generated.

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_STATE_REQUIRES_DEFINED_COMPLETION
APPLIES_TO:
- OFFICIAL_APP_STATE
- APP_RUNTIME_WORKFLOWS
STATEMENT: Official app state requires a defined official completion boundary for the applicable workflow.
RATIONALE: Without a completion boundary, runtime state can be mistaken for truth at the wrong stage.
ENFORCEMENT: Future workflow contracts must define official completion before official state can be implemented for that workflow.

---

SECTION_ID: APP_OPTIMISTIC_STATE_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_OPTIMISTIC_STATE_BOUNDARY_RULES
- APP_RUNTIME_STATE_BOUNDARY

OPTIMISTIC_STATE_RULE:
Optimistic display may be used only to improve the initiating user's experience before official confirmation.

OPTIMISTIC_STATE_RULE:
Optimistic display must be reversible, correctable, or replaceable by official state.

OPTIMISTIC_STATE_RULE:
Optimistic display must not update shared-visible outputs by default.

OPTIMISTIC_STATE_RULE:
Optimistic display must not update export-safe outputs.

OPTIMISTIC_STATE_RULE:
Optimistic display must not hide official rejection or processing failure.

OPTIMISTIC_STATE_RULE:
Future workflows that permit optimistic display must define what happens when official confirmation succeeds, fails, times out, or returns corrected values.

RULE_TYPE: INVARIANT
RULE_ID: OPTIMISTIC_STATE_PERSONAL_UNTIL_CONFIRMED
APPLIES_TO:
- OPTIMISTIC_DISPLAY_STATE
- SHARED_VISIBLE_STATE
STATEMENT: Optimistic display state must remain personal to the initiating user context until confirmed as official state or explicitly approved for bounded shared display by an ACTIVE workflow source.
RATIONALE: Shared outputs must not publish unconfirmed user requests as operational truth.
ENFORCEMENT: Leaderboards, manager views, exports, public boards, team summaries, and agency totals must not consume optimistic display state by default.

---

SECTION_ID: APP_SHARED_VISIBILITY_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_SHARED_VISIBILITY_BOUNDARY_RULES
- APP_VISIBILITY_BOUNDARY

SHARED_OUTPUTS_INCLUDE:
- Team pages.
- Manager views.
- Leaderboards.
- Live tracker views.
- Agency summaries.
- Public boards.
- Exports.
- Reports.
- Shared payloads.
- Compensation-adjacent summaries.

SHARED_VISIBILITY_RULE:
Shared outputs must consume official app state or approved shared-visible state.

SHARED_VISIBILITY_RULE:
Shared outputs must not consume local display state.

SHARED_VISIBILITY_RULE:
Shared outputs must not consume optimistic display state by default.

SHARED_VISIBILITY_RULE:
Shared outputs must not calculate official values independently from separate local formulas when an official state source exists.

SHARED_VISIBILITY_RULE:
Shared outputs may show freshness or last-confirmed context when useful, but this document does not define UI layout or copy.

SHARED_VISIBILITY_RULE:
Manager and admin views should favor confirmed state over immediate optimistic appearance.

RULE_TYPE: INVARIANT
RULE_ID: SHARED_OUTPUTS_REQUIRE_CONFIRMED_STATE
APPLIES_TO:
- SHARED_VISIBLE_STATE
- SHARED_OUTPUTS
STATEMENT: Team-visible, manager-visible, export-safe, public, or compensation-adjacent outputs must use official app state or approved shared-visible state, not local or optimistic display state.
RATIONALE: Shared outputs represent operational truth and must be protected from unconfirmed user-interface state.
ENFORCEMENT: Future workflow and output contracts must identify the confirmed state source used for shared outputs.

---

SECTION_ID: APP_USER_FACING_PROCESSING_LANGUAGE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_USER_FACING_PROCESSING_LANGUAGE_RULES
- APP_VISIBILITY_BOUNDARY

LANGUAGE_BOUNDARY:
Internal processing state and user-facing status language are separate concerns.

INTERNAL_PROCESSING_TERMS_NOT_FOR_DEFAULT_REP_UI:
- QUEUE_PENDING
- QUEUE_PROCESSING
- JOB_RETRYING
- MUTATION_PENDING
- PAYLOAD_REBUILDING
- SYNC_RETRY
- PROCESSING_LOCKED
- BACKEND_RECONCILING

USER_FACING_STATUS_MAY_EXPRESS:
- Saved.
- Updating.
- Could not save.
- Please retry.
- Connection interrupted.
- Waiting for confirmation.
- Latest confirmed data.
- Changes will appear after confirmation.

LANGUAGE_RULE:
Default rep-facing UI should not expose raw internal processing labels.

LANGUAGE_RULE:
User-facing language must not claim official completion before official completion occurs.

LANGUAGE_RULE:
Manager, admin, audit, or debug views may expose more precise processing state when future source explicitly defines that visibility.

RULE_TYPE: REQUIREMENT
RULE_ID: USER_LANGUAGE_MUST_NOT_OVERSTATE_CONFIRMATION
APPLIES_TO:
- APP_USER_FACING_STATUS
- APP_OFFICIAL_STATE_BOUNDARY
STATEMENT: User-facing status language must not imply official confirmation until the applicable official completion boundary has been satisfied.
RATIONALE: Polished feedback must not misrepresent operational truth.
ENFORCEMENT: Future UI behavior contracts must distinguish request receipt, update in progress, successful official confirmation, and failure when the distinction affects trust.

---

SECTION_ID: APP_RUNTIME_REFRESH_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_RUNTIME_REFRESH_BOUNDARY_RULES
- APP_RUNTIME_STATE_BOUNDARY

REFRESH_RULE:
Refreshing a page section does not create official state.

REFRESH_RULE:
Refreshing a payload does not create official state.

REFRESH_RULE:
Refreshing a displayed table, card, chart, summary, or dashboard section reflects the current available state source for that view.

REFRESH_RULE:
A personal view may refresh from optimistic state, cached state, official state, or a combination when future UI source defines that behavior.

REFRESH_RULE:
A shared view must refresh from official app state or approved shared-visible state unless an ACTIVE source explicitly grants a bounded exception.

REFRESH_RULE:
Section refresh is preferred over full page reload where future implementation permits it, but this preference does not define implementation architecture.

RULE_TYPE: INVARIANT
RULE_ID: REFRESH_DOES_NOT_CREATE_AUTHORITY
APPLIES_TO:
- APP_RUNTIME_REFRESH
- APP_OFFICIAL_STATE_BOUNDARY
STATEMENT: Refreshing a section, payload, screen, table, chart, dashboard, or export does not create official authority over the refreshed values.
RATIONALE: Refresh is a display or synchronization action, not an authority transition.
ENFORCEMENT: Official state must be created by the owning authority workflow, not by refresh behavior.

---

SECTION_ID: APP_RUNTIME_WORKFLOW_REQUIREMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_RUNTIME_WORKFLOW_REQUIREMENT_RULES
- APP_OFFICIAL_STATE_BOUNDARY
- APP_RUNTIME_AUTHORITY_BOUNDARY

FUTURE_APP_WORKFLOW_MUST_DEFINE:
- Initiating actor.
- Input boundary.
- Permission boundary.
- Validation boundary.
- Authority boundary.
- Official completion boundary.
- Failure boundary.
- Optimistic display allowance.
- Shared visibility boundary.
- Export-safe boundary when applicable.
- Audit or trace boundary when applicable.
- Downstream refresh boundary when applicable.

WORKFLOW_REQUIREMENT_RULE:
This document does not define complete workflow topology.

WORKFLOW_REQUIREMENT_RULE:
Future app workflow documents must define official completion for their own scope.

WORKFLOW_REQUIREMENT_RULE:
Future app workflow documents must not assume the frontend owns authority unless an ACTIVE source explicitly grants that authority.

WORKFLOW_REQUIREMENT_RULE:
Future app workflow documents involving relationship, dependency, authority-flow, state-transition, synchronization, or impact-analysis behavior must check graph grammar and avoid redefining graph grammar.

WORKFLOW_REQUIREMENT_RULE:
Future app workflow documents must identify what state class each output may consume.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_WORKFLOWS_DEFINE_RUNTIME_BOUNDARIES
APPLIES_TO:
- APP_RUNTIME_WORKFLOWS
- SOURCE_DOCUMENT_CREATION
STATEMENT: Future app workflow source must define validation, authority, official completion, failure, shared visibility, and downstream refresh boundaries before implementation approval.
RATIONALE: Runtime workflows are where display state can accidentally become official truth.
ENFORCEMENT: Do not approve implementation for an app workflow until these boundaries are defined or explicitly ruled out as not applicable.

RULE_TYPE: REQUIREMENT
RULE_ID: GRAPH_GRAMMAR_NOT_REDEFINED_BY_APP_RUNTIME
APPLIES_TO:
- APP_RUNTIME_WORKFLOWS
- SYSTEM_GRAPH_GRAMMAR
STATEMENT: App runtime documents must not redefine system graph grammar, workflow object grammar, authority-flow grammar, data-flow grammar, state-node grammar, or impact-analysis grammar.
RATIONALE: App runtime contracts define app boundaries; graph source defines graph grammar.
ENFORCEMENT: Use graph source for graph grammar and keep app runtime source bounded to application runtime authority and visibility behavior.

---

SECTION_ID: APP_RUNTIME_BOUNDARY_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- APP_RUNTIME_BOUNDARY_ANTI_PATTERNS
- DRIFT_CONTROL

ANTI_PATTERN:
Treating frontend display as official state.

ANTI_PATTERN:
Treating optimistic display as shared truth.

ANTI_PATTERN:
Treating request submission as official completion.

ANTI_PATTERN:
Treating client-side validation as official acceptance.

ANTI_PATTERN:
Treating payload refresh as official authority.

ANTI_PATTERN:
Treating export generation as proof that source state was official.

ANTI_PATTERN:
Publishing personal optimistic state to leaderboards, manager views, team summaries, or exports by default.

ANTI_PATTERN:
Using raw internal processing labels as normal rep-facing UI language.

ANTI_PATTERN:
Defining Firestore schema through runtime state classes.

ANTI_PATTERN:
Defining React component behavior through runtime boundary rules.

ANTI_PATTERN:
Letting manager and rep views independently calculate official truth from different state sources.

RULE_TYPE: ANTI_PATTERN
RULE_ID: UI_SAYS_SO_AUTHORITY
APPLIES_TO:
- APP_FRONTEND_BEHAVIOR
- APP_OFFICIAL_STATE_BOUNDARY
STATEMENT: Treating a user-interface update as proof that the official record changed is prohibited.
RATIONALE: UI can be optimistic, cached, stale, partial, or disconnected from authority processing.
ENFORCEMENT: Official state must come from the owning authority workflow, not from UI appearance.

RULE_TYPE: ANTI_PATTERN
RULE_ID: SHARED_OUTPUT_FROM_OPTIMISTIC_STATE
APPLIES_TO:
- OPTIMISTIC_DISPLAY_STATE
- SHARED_OUTPUTS
STATEMENT: Using optimistic display state as the source for shared outputs is prohibited unless a future ACTIVE workflow source explicitly grants a bounded exception.
RATIONALE: Shared outputs must protect operational trust.
ENFORCEMENT: Shared outputs must identify official or approved shared-visible state as their source.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- APPLICATION_RUNTIME_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document separates display state from official state.
- The document separates optimistic state from shared-visible state.
- The document defines runtime roles as logical authority boundaries, not implementation components.
- The document defines state classes as boundary vocabulary, not schema or enum design.
- The document defines frontend authority limits.
- The document defines authority-processing limits.
- The document defines official state boundary rules.
- The document defines optimistic display boundary rules.
- The document defines shared visibility boundary rules.
- The document defines user-facing processing language boundaries.
- The document defines refresh boundaries without creating implementation design.
- The document requires future workflows to define official completion boundaries.
- The document does not define Firestore schema.
- The document does not define frontend implementation.
- The document does not define backend implementation.
- The document does not define UI layout.
- The document does not define business rules.
- The document does not redefine graph grammar.
- The document does not authorize implementation planning or execution.
- The document aligns with ZPE-APP-001 and the source-control doctrine stack.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can determine that the app may feel fast and responsive while official truth remains protected by source-defined authority, validation, completion, visibility, and export boundaries.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- APPLICATION_RUNTIME_BOUNDARY
- APP_OFFICIAL_STATE_BOUNDARY
- APP_VISIBILITY_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: FAST_UI_MUST_NOT_WEAKEN_OFFICIAL_TRUTH
APPLIES_TO:
- APP_RUNTIME_STATE
- APP_FRONTEND_BEHAVIOR
- APP_OFFICIAL_STATE_BOUNDARY
STATEMENT: The app may provide fast, polished, optimistic user experience, but that experience must not weaken, bypass, or obscure the protected path to official runtime truth.
RATIONALE: Zimmerman Performance Engine requires both usability and trustworthy operational data.
ENFORCEMENT: Future implementation approval must preserve the separation between user-visible responsiveness and official authority.

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_TRUTH_BEFORE_SHARED_TRUTH
APPLIES_TO:
- OFFICIAL_APP_STATE
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE
STATEMENT: Shared-visible and export-safe app outputs must be derived from official app state or a stricter ACTIVE source-defined state, not from local display, optimistic display, request submission, or refresh behavior.
RATIONALE: Shared outputs and exports represent operational truth beyond one user's immediate screen.
ENFORCEMENT: Future shared output contracts must identify their official or stricter state source before implementation approval.
