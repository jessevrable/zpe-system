DOC_ID: ZPE-BUILD-062
DOC_TITLE: Activity Permission Overlay and Amendment Authority Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-06-25
LAST_UPDATED: 2026-10-23
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
- ACTIVITY_AMENDMENT_AUTHORITY_BOUNDARY
- ACTIVITY_SAME_PAGE_OVERLAY_MODEL
- ACTIVITY_ROLE_CAPABILITY_SEPARATION_BOUNDARY
- ACTIVITY_VISIBILITY_OVERLAY_BOUNDARY
- ACTIVITY_ACTION_AUTHORIZATION_OVERLAY_BOUNDARY
- ACTIVITY_ACTOR_AFFECTED_REP_TRACE_BOUNDARY
- HOUSEHOLD_DETAIL_REVIEW_OVERLAY_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B062_PURPOSE
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- RELATIONSHIP_TO_B061
- ACTIVITY_SAME_PAGE_OVERLAY_MODEL
- ROLE_VS_CAPABILITY_SEPARATION_BOUNDARY
- VISIBILITY_OVERLAY_BOUNDARY
- AMENDMENT_ACTION_OVERLAY_BOUNDARY
- ACTOR_AFFECTED_REP_TRACE_REQUIREMENT
- HOUSEHOLD_DETAIL_REVIEW_BOUNDARY
- RELATIONSHIP_TO_AUTHORIZATION_SOURCE
- RELATIONSHIP_TO_ACTIVITY_DOMAIN_SOURCE
- FUTURE_SOURCE_NEEDS
- EXPLICIT_BLOCKED_BEHAVIOR
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- PAGE_ROUTE
- ACTIVITY_ROUTE
- ADMIN_ACTIVITY_ROUTE
- ROUTE_RENAME
- DURABLE_PAGE_SHELL
- NAVIGATION_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- RUNTIME_BEHAVIOR
- FIRESTORE_SCHEMA
- PROVIDER_DESIGN
- DATA_COLLECTION_DESIGN
- FIELD_DESIGN
- DTO_OR_PAYLOAD_SCHEMA
- API_CONTRACTS
- SERVER_ACTIONS
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- PERMISSION_SCHEMA
- ROLE_SCHEMA
- CLAIMS_SCHEMA
- ACL_SCHEMA
- CUSTOM_ROLE_IMPLEMENTATION
- PERMISSION_MANAGEMENT_UI
- SELECTED_REP_CONTROL_IMPLEMENTATION
- EDITABLE_ROW_IMPLEMENTATION
- EDITABLE_CELL_IMPLEMENTATION
- SAVE_BUTTON_IMPLEMENTATION
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_VALIDATION_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_AMENDMENT_WORKFLOW_IMPLEMENTATION
- ADMIN_AMENDMENT_PAGE
- ADMIN_AMENDMENT_ROUTE
- ADMIN_AMENDMENT_COMPONENT
- AUDIT_TABLE_IMPLEMENTATION
- LEDGER_SCHEMA
- HOUSEHOLD_DETAIL_STORAGE_DESIGN
- HOUSEHOLD_DETAIL_PRIVACY_IMPLEMENTATION
- HOUSEHOLD_DETAIL_REPORT_EXPORT_BEHAVIOR
- OFFICIAL_FORMULA_ENGINE
- EXECUTABLE_FORMULAS
- ANALYTICS
- REPORTS
- EXPORTS
- LEADERBOARD_RANKING
- LEADERBOARD_SCORING
- COMPENSATION_BONUS_PAYOUT_COMMISSION_OR_PAY_PLAN_LOGIC
- CRM_INTEGRATION
- ALLSTATE_INTEGRATION
- PRODUCTION_DATA_INGESTION
- PACKAGE_OR_CONFIG_CHANGES
- DEPENDENCY_OR_LOCK_FILE_CHANGES
- GENERATED_INVENTORY
- EXECUTABLE_TESTS
- DEPLOYMENT
- IMPLEMENTATION_PROMPT
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION_APPROVAL
- APPROVAL
- MERGE
- AUTO_APPROVAL
- AUTO_MERGE

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-034
- ZPE-BUILD-038
- ZPE-BUILD-040
- ZPE-BUILD-041
- ZPE-BUILD-052
- ZPE-BUILD-053
- ZPE-BUILD-055
- ZPE-BUILD-058
- ZPE-BUILD-059
- ZPE-BUILD-060
- ZPE-BUILD-061
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-ACTIVITY-006
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-TIME-001
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-COMP-002
- ZPE-OUTPUT-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-040_MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-055_REP_HOME_FOCUS_AND_COACHING_INTERPRETATION_LAYER_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-058_REP_STATS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-086

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
- ACTIVITY_PAGE
- PERMISSION_OVERLAY
- CAPABILITY_OVERLAY
- ROLE_CAPABILITY_SEPARATION
- VISIBILITY_AUTHORIZATION
- ACTION_AUTHORIZATION
- AMENDMENT_AUTHORITY
- ACTOR_AFFECTED_REP_TRACE
- HOUSEHOLD_DETAIL
- SOURCE_ONLY
- NON_AUTHORIZATION

---

SECTION_ID: B062_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
- ACTIVITY_AMENDMENT_AUTHORITY_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-062 defines the source-only Activity permission overlay and amendment authority boundary. It preserves Activity as one source-defined page responsibility instead of splitting Activity into a separate Admin Activity page too early, defines how broader Activity visibility and broader amendment authority must be treated as explicit source-defined authorization overlays, and prevents role title, route access, selected affected-rep context, visible rows, editable-looking controls, clicked submits, or successful UI changes from becoming official Activity authority.

SKELETON_CHECKPOINT:
B062 purpose; source-only non-authorization boundary; relationship to B061; same-page overlay model; role versus capability separation; visibility overlay boundary; amendment/action overlay boundary; actor versus affected rep trace requirement; Household Detail review boundary; relationship to authorization source; relationship to Activity domain source; future source needs; explicit blocked behavior; validation and human review boundary; acceptance criteria; final invariant.

GOALS:
- DEFINE_ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
- PRESERVE_ACTIVITY_AS_ONE_PAGE_IDENTITY
- DEFINE_SAME_PAGE_ELEVATED_ACTIVITY_MODE_BOUNDARY
- SEPARATE_OPERATIONAL_ROLE_FROM_ELEVATED_CAPABILITY
- SEPARATE_PERFORMANCE_IDENTITY_FROM_SYSTEM_AUTHORITY
- REQUIRE_EXPLICIT_VISIBILITY_AUTHORIZATION_FOR_BROADER_ROW_VISIBILITY
- REQUIRE_EXPLICIT_ACTION_AUTHORIZATION_FOR_AMENDMENT_AUTHORITY
- PRESERVE_RECENT_SELF_EDIT_AND_OLDER_AMENDMENT_BOUNDARIES_FROM_B061
- PRESERVE_ACTIVITY_WORKFLOW_OFFICIAL_COMPLETION_AUTHORITY
- PRESERVE_ACTOR_VERSUS_AFFECTED_REP_TRACE_CONTEXT
- PRESERVE_HOUSEHOLD_DETAIL_REVIEW_AS_ACTIVITY_ROW_CONCERN
- PREVENT_ADMIN_ACTIVITY_PAGE_OR_IMPLEMENTATION_DRIFT

NON_GOALS:
- CREATE_A_NEW_ACTIVITY_ROUTE
- CREATE_AN_ADMIN_ACTIVITY_ROUTE
- CREATE_A_DURABLE_PAGE_SHELL
- DEFINE_FRONTEND_OR_BACKEND_IMPLEMENTATION
- DEFINE_SELECTED_REP_CONTROLS
- DEFINE_EDITABLE_ROW_OR_SAVE_BUTTON_BEHAVIOR
- DEFINE_PERMISSION_ROLE_CLAIMS_OR_ACL_SCHEMA
- DEFINE_ROUTE_GUARDS_OR_AUTHORIZATION_CHECK_IMPLEMENTATION
- DEFINE_DATABASE_PERSISTENCE
- DEFINE_ADMIN_AMENDMENT_WORKFLOW_IMPLEMENTATION
- DEFINE_HOUSEHOLD_DETAIL_STORAGE_PRIVACY_REPORT_OR_EXPORT_BEHAVIOR
- AUTHORIZE_IMPLEMENTATION_PLANNING_EXECUTION_APPROVAL_MERGE_AUTO_APPROVAL_OR_AUTO_MERGE

DOCTRINE:
B062 is an Activity build-readiness source contract only. It may define permission-overlay and amendment-authority boundaries for future Activity page responsibility, but it does not authorize implementation or move authorization, Activity workflow, correction, audit, trace, schema, role, claims, ACL, route guard, persistence, report, export, or admin workflow authority into build-readiness source.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY_RULE:
This contract is source-only and does not authorize route creation, route rename, durable shell creation, React component work, CSS work, runtime behavior, selected-rep controls, editable rows, save buttons, Firestore/provider/schema/collection/field/DTO/API/server-action design, authentication implementation, authorization implementation, claims implementation, ACL implementation, security rule work, route guards, permission-management UI, custom-role implementation, admin amendment implementation, audit table implementation, Household Detail storage design, package/config/dependency/lock-file changes, generated inventory commits, executable tests, deployment, production data ingestion, implementation prompt creation, implementation planning approval, implementation execution approval, approval, merge, auto-approval, or auto-merge.

BOUNDARY_RULE:
Validation success, branch creation, commit creation, PR creation, workflow success, or generated governance output is evidence only. It does not approve this source, promote this source, approve implementation planning, approve implementation execution, approve merge, or approve product behavior.

BOUNDARY_RULE:
Future implementation work may cite this contract only after human review and after then-current repository routing confirms a defined implementation target, owning source has authorized the required implementation lane, and explicit human approval exists for that target.

FINAL_RULE:
If a future request treats B062 as approval to build a selected-rep control, editable Activity table, Admin Activity page, route guard, permission system, claims or ACL representation, admin amendment workflow, Household Detail storage, audit ledger, report/export, schema, backend, frontend, or production implementation, the request must be classified as outside B062 authority and routed to owning source plus explicit human approval.

---

SECTION_ID: RELATIONSHIP_TO_B061
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_PAGE_DEFINITION
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY

RELATIONSHIP_RULE:
ZPE-BUILD-061 defines Activity as the rep-facing daily activity row review page.

RELATIONSHIP_RULE:
B062 amends and extends Activity page-definition discussion only by defining permission overlay, capability separation, and amendment authority boundaries.

RELATIONSHIP_RULE:
B062 must not replace B061's Activity page identity, daily row model, required row metric fields, today-row highlight, clean official row quiet default behavior, row status/action marker concepts, Household Detail requirement, recent self-edit window, older-row admin amendment boundary, audit/trace display context, protected-state behavior, metric-definition non-duplication boundary, or source-only non-authorization rule.

RELATIONSHIP_RULE:
Activity remains one page identity. Elevated Activity access must be modeled as a permission or capability overlay on Activity unless future ACTIVE source explicitly defines a different page identity after routing review.

RELATIONSHIP_RULE:
B061 remains required source before B062 for Activity page identity and row-review responsibility claims.

---

SECTION_ID: ACTIVITY_SAME_PAGE_OVERLAY_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_SAME_PAGE_OVERLAY_MODEL
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY

OVERLAY_MODEL:
Activity may have multiple authorized modes over the same page/layout concept.

MODE_CONCEPT:
REP_MODE = The default own-rep Activity row review experience defined by B061.

MODE_CONCEPT:
ELEVATED_ACTIVITY_REVIEW_MODE = A source-defined elevated capability overlay that may allow broader Activity row review or amendment context when visibility and action authorization allow.

OVERLAY_RULE:
Rep mode is the default Activity experience.

OVERLAY_RULE:
Elevated Activity review must not create a separate Admin Activity page identity by default.

OVERLAY_RULE:
The same Activity row model may be used for own-rep Activity review and elevated Activity review.

OVERLAY_RULE:
The overlay may conceptually allow an authorized actor to select an affected rep for review or amendment context.

OVERLAY_RULE:
Selected affected-rep context is a source concept only. It must not be treated as route implementation, query implementation, frontend state, schema, permission table, claims representation, ACL representation, route guard, or authorization-check implementation.

OVERLAY_RULE:
Same-page overlay language must preserve the difference between what the page may conceptually support and what any future implementation is authorized to build.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_OVERLAY_DOES_NOT_CREATE_ADMIN_ACTIVITY_PAGE
APPLIES_TO:
- ACTIVITY_PAGE_DEFINITION
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
STATEMENT: Elevated Activity capabilities must be modeled as an overlay on the Activity page identity unless future ACTIVE source explicitly authorizes a different page identity after routing review.
RATIONALE: Splitting Activity into a separate Admin Activity page too early creates duplicate page truth and premature implementation assumptions.
ENFORCEMENT: Future page, route, or admin-surface work must treat B062 as same-page overlay guidance only and obtain separate source authorization before creating a new page identity.

---

SECTION_ID: ROLE_VS_CAPABILITY_SEPARATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ROLE_CAPABILITY_SEPARATION_BOUNDARY
- OPERATIONAL_ROLE_BOUNDARIES

SEPARATION_RULE:
Operational role is not the same as permission.

SEPARATION_RULE:
Performance identity is not the same as elevated system authority.

SEPARATION_RULE:
Rep, manager, admin, and viewer may be default role categories or future role templates, but role title alone must not create visibility authority, mutation authority, amendment authority, workflow authority, admin authority, export authority, route authority, or implementation authority.

SEPARATION_RULE:
A user may retain a Rep operational role or performance identity while receiving elevated Activity visibility, support, amendment, developer, administrative, or software-operation capability where ACTIVE source explicitly grants that capability.

SEPARATION_RULE:
A user may have an Admin operational role while still requiring explicit visibility authorization and explicit action authorization for sensitive Activity actions.

EXAMPLE_ONLY:
A user such as Jesse may remain a Rep for production, goals, stats, pyramid, and performance identity while separately receiving developer/admin-like capabilities for software operation or data amendment where ACTIVE source explicitly grants those capabilities. This example does not create a user-specific authority grant, implementation role, claims representation, ACL representation, or permission schema.

FUTURE_TEMPLATE_RULE:
Default roles, custom roles, role templates, capability grants, permission grants, permission revocation, and permission-management UI are future source needs only.

BOUNDARY_RULE:
B062 does not define role schema, permission schema, claims schema, ACL schema, capability storage, permission storage, role storage, permission management UI, revocation workflow, route guard behavior, or runtime authorization checks.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_ROLE_TITLE_DOES_NOT_AUTHORIZE_CAPABILITY
APPLIES_TO:
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_ACTION_AUTHORIZATION
- OPERATIONAL_VISIBILITY_AUTHORIZATION
STATEMENT: Activity visibility, amendment authority, mutation authority, workflow authority, admin authority, and implementation authority must not be inferred from role title alone.
RATIONALE: Role, scope, visibility authorization, and action authorization are separate architecture concerns under authorization source.
ENFORCEMENT: Future Activity workflows and implementations must validate explicit authorization separately from operational role or performance identity.

---

SECTION_ID: VISIBILITY_OVERLAY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_VISIBILITY_OVERLAY_BOUNDARY
- OPERATIONAL_VISIBILITY_AUTHORIZATION

ACTIVE_SCOPED_AMENDMENT:
ZPE-BUILD-086 supplies only the separately authorized, same-agency ADMIN selected-rep Activity read overlay for currently ACTIVE OPERATIONAL non-TEST reps. The visibility rules below still require current server-verified capability, agency and target eligibility; selection or role title never supplies authority.

VISIBILITY_RULE:
Own-rep Activity visibility remains bounded to own operational visibility where source-defined visibility eligibility allows.

VISIBILITY_RULE:
Broader Activity row visibility requires explicit visibility authorization.

VISIBILITY_RULE:
An actor may view another rep's Activity rows only where source-defined visibility eligibility and scope allow.

VISIBILITY_RULE:
Broader visibility may be bounded by operational scope, time context, affected rep scope, support context, audit context, correction context, or other future ACTIVE source-defined limits.

VISIBILITY_RULE:
Visibility authorization does not imply mutation authority, amendment authority, workflow authority, export authority, report authority, admin authority, or implementation authority.

VISIBILITY_RULE:
UI visibility, route accessibility, selected affected-rep context, payload access, synchronized output visibility, exported data access, or historical reconstructability must not independently establish Activity visibility authorization.

AUTHORIZATION_HANDOFF:
ZPE-AUTH-001 owns operational visibility authorization. B062 depends on and defers to ZPE-AUTH-001 for broader Activity visibility eligibility and scope.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_VISIBILITY_OVERLAY_REQUIRES_VISIBILITY_AUTHORIZATION
APPLIES_TO:
- ACTIVITY_VISIBILITY_OVERLAY_BOUNDARY
- OPERATIONAL_VISIBILITY_AUTHORIZATION
STATEMENT: Activity visibility beyond own-rep operational visibility requires explicit source-defined visibility authorization and must not be inferred from role title, route access, selected affected-rep context, UI structure, or implementation state.
RATIONALE: Broader Activity row visibility exposes operational performance context and must remain bounded by authorization source.
ENFORCEMENT: Future Activity source or implementation planning must route broader visibility claims through ZPE-AUTH-001.

---

SECTION_ID: AMENDMENT_ACTION_OVERLAY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_AMENDMENT_AUTHORITY_BOUNDARY
- OPERATIONAL_ACTION_AUTHORIZATION

ACTIVE_SCOPED_AMENDMENT:
ZPE-BUILD-086 supplies separately authorized ADMIN correction of an eligible selected rep's existing row and bounded expected-absent creation of one selected nonfuture day, including older locked months without an extra historical cutoff once the revised source is adopted. Both actions require actor-versus-owner trace. It does not authorize bulk backfill, future dates, cross-agency targets, MANAGER or VIEWER expansion, or a live grant by source status alone.

SELF_EDIT_RULE:
Recent own-row self-edit remains bounded by B061's current month plus previous two calendar months where permission and validation allow.

OLDER_ROW_RULE:
Rows older than the current month plus previous two calendar months require elevated amendment authority.

AMENDMENT_RULE:
Changes to an existing Activity row by an elevated actor are amendments or corrections, never silent overwrites. B086's bounded creation of a genuinely absent day is a separate elevated CREATE under the same explicit ADMIN action authorization; it requires an expected-absent transactional precondition and immutable ABSENT-to-created audit trace. An existing saved zero-only row is still a present row and follows amendment rules.

AMENDMENT_RULE:
Amendment authority requires explicit action authorization.

AMENDMENT_RULE:
Action authorization for Activity amendment is separate from visibility authorization. Seeing a row does not authorize changing it.

AMENDMENT_RULE:
Action authorization for Activity amendment is separate from role title. Being called manager, admin, developer, support, owner, or viewer does not independently authorize amendment.

AMENDMENT_RULE:
Action authorization for Activity amendment is separate from implementation affordance. An editable-looking control, selected affected rep, clicked submit, route access, visible row, successful client validation, successful UI change, or refreshed display must not create official activity state.

OFFICIALITY_RULE:
Official completion remains owned by Activity workflow source.

OFFICIALITY_RULE:
An elevated amendment or B086 expected-absent CREATE must satisfy the applicable Activity workflow, validation, authorization, and trace requirements before it may become official activity state. A note-only created record remains non-active under B085; an empty or zero-only form does not create a record.

AUTHORIZATION_HANDOFF:
ZPE-AUTH-002 owns operational action authorization, mutation authority, and workflow execution authority boundaries. B062 depends on and defers to ZPE-AUTH-002 for Activity amendment and mutation authority.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_AMENDMENT_REQUIRES_EXPLICIT_ACTION_AUTHORIZATION
APPLIES_TO:
- ACTIVITY_AMENDMENT_AUTHORITY_BOUNDARY
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Activity amendment authority requires explicit source-defined action authorization and must not be inferred from visibility, role title, route access, selected affected-rep context, editable-looking UI, clicked submit, successful UI change, or client-side validation.
RATIONALE: Amending Activity rows can change operational performance truth and must remain governed by action authorization and Activity workflow source.
ENFORCEMENT: Future Activity amendment workflow or implementation planning must route through ZPE-AUTH-002 and Activity workflow/correction source before execution approval.

---

SECTION_ID: ACTOR_AFFECTED_REP_TRACE_REQUIREMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ACTOR_AFFECTED_REP_TRACE_BOUNDARY
- ACTIVITY_AUDIT_TRACE_DISPLAY_BOUNDARY

TRACE_RULE:
B062 preserves the distinction between initiating actor and affected rep.

TRACE_RULE:
Any elevated Activity amendment must preserve trace and audit context sufficient to identify who initiated the action, whose Activity row was affected, what date and action were affected, what values were submitted, what outcome occurred, and how the action relates to correction or amendment history.

ELEVATED_AMENDMENT_TRACE_MINIMUM:
- initiating actor
- initiating actor's operational role or context where source-defined
- initiating actor's elevated capability or action authorization context where source-defined
- affected rep
- effective activity date
- action type
- submitted values
- official completion outcome
- timing or ordering context
- correction or amendment context
- failure context where source requires it

TRACE_RULE:
Trace context is required for elevated amendment boundary definition, but B062 does not define ledger schema, audit table shape, event schema, Firestore collection names, payload structure, API shape, event stream, queue, UI implementation, trace detail panel, route, export, report, or production ingestion behavior.

ACTIVITY_HANDOFF:
ZPE-ACTIVITY-005 owns Activity audit and trace boundaries. ZPE-ACTIVITY-004 owns correction and supersession workflow boundaries. B062 depends on and defers to those documents for audit/trace and correction workflow doctrine.

RULE_TYPE: REQUIREMENT
RULE_ID: ELEVATED_ACTIVITY_AMENDMENT_TRACE_MUST_IDENTIFY_ACTOR_AND_AFFECTED_REP
APPLIES_TO:
- ACTIVITY_AMENDMENT_AUTHORITY_BOUNDARY
- ACTIVITY_AUDIT_TRACE_DISPLAY_BOUNDARY
STATEMENT: Elevated Activity amendment must preserve initiating-actor and affected-rep trace context before it may be treated as official Activity amendment state.
RATIONALE: Elevated amendment can affect another rep's operational performance truth and must remain auditable.
ENFORCEMENT: Future amendment source or implementation planning must route to Activity audit, trace, correction, and workflow source before implementation execution.

---

SECTION_ID: HOUSEHOLD_DETAIL_REVIEW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOUSEHOLD_DETAIL_REVIEW_OVERLAY_BOUNDARY
- DAILY_ACTIVITY_ROW_REVIEW_BOUNDARY

HOUSEHOLD_DETAIL_RULE:
Household Detail remains part of the Activity row review and amendment concern for now.

HOUSEHOLD_DETAIL_RULE:
B062 does not create a separate Household Detail page.

HOUSEHOLD_DETAIL_RULE:
Authorized elevated Activity overlay may conceptually support review of rows where Total Households Sold is 3 or more and Household Detail is missing or submitted.

HOUSEHOLD_DETAIL_RULE:
Household Detail review may require visibility authorization for the affected row and action authorization for any amendment, correction, resolution, or workflow action.

HOUSEHOLD_DETAIL_RULE:
Household Detail review remains source-only in B062 and must not define Household Detail schema, storage, privacy implementation, field shape, validation implementation, report behavior, export behavior, admin/month-end implementation, UI component, modal, row expansion, query behavior, or persistence behavior.

RELATIONSHIP_RULE:
B061 owns the Activity page Household Detail requirement boundary, including the Total Households Sold threshold and missing-detail action marker concept.

RULE_TYPE: INVARIANT
RULE_ID: HOUSEHOLD_DETAIL_REVIEW_REMAINS_ACTIVITY_OVERLAY_CONCERN
APPLIES_TO:
- HOUSEHOLD_DETAIL_REVIEW_OVERLAY_BOUNDARY
- ACTIVITY_PAGE_DEFINITION
STATEMENT: Household Detail review remains part of Activity row review and amendment overlay concern unless future ACTIVE source explicitly creates a separate page or source lane.
RATIONALE: Prematurely splitting Household Detail into a separate surface would create duplicate page truth and implementation drift.
ENFORCEMENT: Future Household Detail page, storage, privacy, report, export, or admin/month-end implementation work requires separate source authorization.

---

SECTION_ID: RELATIONSHIP_TO_AUTHORIZATION_SOURCE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZATION_SOURCE_HANDOFF
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY

AUTHORIZATION_DEPENDENCY:
ZPE-AUTH-001 owns visibility authorization.

AUTHORIZATION_DEPENDENCY:
ZPE-AUTH-002 owns action authorization, mutation authority, and workflow execution authority boundaries.

AUTHORIZATION_DEPENDENCY:
ZPE-AUTH-003 owns operational role and scope separation.

HANDOFF_RULE:
B062 depends on and defers to ZPE-AUTH-001 for Activity visibility eligibility and visibility scope.

HANDOFF_RULE:
B062 depends on and defers to ZPE-AUTH-002 for Activity amendment, mutation, correction-action, workflow-action, and sensitive-action authorization.

HANDOFF_RULE:
B062 depends on and defers to ZPE-AUTH-003 for role/scope separation and for preventing role-title-as-authority drift.

HANDOFF_RULE:
B062 must not edit, redefine, weaken, duplicate, or supersede authorization-domain contracts.

FUTURE_AUTHORIZATION_SOURCE_NEED:
Future authorization source may need to define customizable roles, default role templates, permission grants, capability grants, permission revocation, permission-management UI, implementation representation, and source-defined authorization checks before implementation planning.

BOUNDARY_RULE:
Naming future authorization source needs here is blocker classification and routing guidance only. It is not a permission model, implementation plan, implementation prompt, or execution approval.

---

SECTION_ID: RELATIONSHIP_TO_ACTIVITY_DOMAIN_SOURCE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DOMAIN_HANDOFF
- ACTIVITY_AMENDMENT_AUTHORITY_BOUNDARY

ACTIVITY_DEPENDENCY:
ZPE-ACTIVITY-001 owns activity entry/edit workflow, permission boundary, validation boundary, official completion, failure, refresh, and workflow trace requirements.

ACTIVITY_DEPENDENCY:
ZPE-ACTIVITY-004 owns correction and supersession workflow boundaries.

ACTIVITY_DEPENDENCY:
ZPE-ACTIVITY-005 owns audit and trace boundaries.

ACTIVITY_DEPENDENCY:
ZPE-ACTIVITY-006 owns activity/business metric identities and business meanings.

HANDOFF_RULE:
B062 must not redefine Activity workflow, Activity correction workflow, Activity audit/trace doctrine, or Activity metric identity.

HANDOFF_RULE:
If Activity needs a permission condition, visibility condition, action condition, validation condition, official completion condition, trace requirement, correction workflow behavior, amendment workflow behavior, row state, or metric identity not defined by ACTIVE source, the result is a source gap, not local Activity overlay invention.

HANDOFF_RULE:
Activity overlay and amendment authority source must preserve Activity workflow doctrine that display, submit, selected affected-rep context, or UI change is not official completion.

---

SECTION_ID: FUTURE_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SOURCE_GAPS
- NON_AUTHORIZATION_BOUNDARY

FUTURE_SOURCE_NEED:
Future permission schema source may need to define technical representation for permissions, capabilities, grants, revocation, roles, scopes, claims, ACLs, or authorization state.

FUTURE_SOURCE_NEED:
Future role/capability management source may need to define default role templates, custom roles, capability grants, permission grants, permission revocation, and permission-management UI boundaries.

FUTURE_SOURCE_NEED:
Future route/auth/security implementation source may need to define route guards, security rules, runtime authorization checks, fail-closed behavior, and implementation representation.

FUTURE_SOURCE_NEED:
Future data/persistence source may need to define permissions, roles, capabilities, amendments, audit, Activity rows, Household Detail, persistence, collections, fields, DTOs, APIs, server actions, indexes, and payloads.

FUTURE_SOURCE_NEED:
Future Activity amendment source may need to define amendment page or overlay behavior, workflow, mutation authority, validation, correction semantics, audit, visibility, action authorization, and implementation authority before any admin amendment implementation is planned.

FUTURE_SOURCE_NEED:
Future Household Detail source may need to define exact detail shape, privacy handling, storage, review behavior, admin/month-end review behavior, resolution semantics, report behavior, or export behavior before implementation.

FUTURE_SOURCE_NEED:
Future implementation planning source must define any implementation target, path containment, allowed artifacts, validation expectations, and execution authorization before implementation work begins.

FUTURE_SOURCE_NEED:
Future report/export source is required only if report/export behavior is later desired.

NON_AUTHORIZATION_RULE:
Future source needs named here are blocker classification and routing guidance only. They are not implementation tasks, implementation plans, implementation prompts, or execution approval.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_BLOCKED_BEHAVIOR
- DRIFT_CONTROL

BLOCKED_BEHAVIOR:
- Creating a new Activity route from B062.
- Creating a new Admin Activity route from B062.
- Creating a durable page shell from B062.
- Editing frontend implementation from B062.
- Editing backend implementation from B062.
- Defining runtime behavior from B062.
- Implementing selected-rep controls from B062.
- Implementing editable rows from B062.
- Implementing editable cells from B062.
- Implementing save buttons from B062.
- Implementing permission schema from B062.
- Implementing role schema from B062.
- Implementing custom roles from B062.
- Implementing claims or ACLs from B062.
- Implementing route guards from B062.
- Implementing authorization checks from B062.
- Implementing database persistence from B062.
- Implementing admin amendment workflow from B062.
- Implementing Household Detail storage or privacy behavior from B062.
- Implementing reports or exports from B062.
- Defining compensation, leaderboard, scoring, CRM, Allstate, or production-ingestion behavior from B062.
- Creating implementation prompts from B062.
- Modifying package, config, dependency, or lock files from B062.
- Staging generated inventory from B062.
- Treating validation, workflow success, branch creation, commit creation, PR creation, source maturity, or source readiness as approval, merge approval, implementation planning approval, implementation execution approval, auto-approval, or auto-merge.

HIGH_RISK_LANGUAGE_BLOCK:
- "Activity Admin page is authorized"
- "Admin Activity route is authorized"
- "Rep selector is implemented by B062"
- "Visible row means editable"
- "Role title grants access"
- "Admin can amend by default"
- "Jesse is admin by default"
- "Selected rep creates permission"
- "Route access creates authorization"
- "Clicked submit makes it official"
- "UI changed means official"
- "Household Detail report is defined"
- "Permission schema is defined"
- "Custom roles are defined"
- "B062 authorizes implementation"

ALLOWED_PRODUCT_LANGUAGE_EXAMPLES:
- "Activity"
- "Activity permission overlay"
- "same-page overlay"
- "rep mode"
- "elevated Activity review"
- "selected affected rep context"
- "visibility authorization"
- "action authorization"
- "amendment authority"
- "role versus capability"
- "performance identity"
- "initiating actor"
- "affected rep"
- "current month plus previous two calendar months"
- "Household Detail"
- "future source need"
- "source-only boundary"

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
Automated validation, route impact checks, route verification, stale route scans, vocabulary checks, diff checks, branch creation, commit creation, PR creation, or workflow success may provide evidence that this source is well-formed and discoverable, but they do not approve doctrine, source promotion, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

VALIDATION_RULE:
Human review remains required for this source change, branch/PR approval, source promotion, merge, implementation planning approval, and implementation execution approval.

VALIDATION_RULE:
Changed-file containment for this source PR must remain source-only and must exclude app runtime, route, schema, auth, security, generated inventory staging, test, package, dependency, deployment, CRM, Allstate, report, export, compensation, scoring, leaderboard, executable formula, production ingestion, and implementation prompt artifacts.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B062 exists as a source-only Activity permission overlay and amendment authority boundary contract.
- B062 preserves Activity as one page identity.
- B062 preserves B061 Activity page identity, row model, Household Detail requirement, recent self-edit window, older-row admin amendment boundary, audit/trace context, and non-authorization boundary.
- B062 defines rep mode as the default own-rep Activity review experience.
- B062 defines elevated Activity access as a permission or capability overlay, not a separate page identity.
- B062 defines selected affected-rep context as source-only and not route, query, frontend state, schema, permission table, claims, ACL, or route-guard implementation.
- B062 separates operational role from permission.
- B062 separates performance identity from elevated system authority.
- B062 blocks role-title-as-visibility or role-title-as-action authority.
- B062 allows future default roles, custom roles, role templates, capability grants, permission grants, revocation, and permission-management UI only as future source needs.
- B062 requires broader Activity row visibility to route through explicit visibility authorization.
- B062 states visibility does not imply mutation, amendment, workflow, export, report, admin, or implementation authority.
- B062 preserves recent own-row self-edit as current month plus previous two calendar months where permission and validation allow.
- B062 requires rows older than the current month plus previous two calendar months to have elevated amendment authority.
- B062 treats admin-like row changes as amendment or correction actions, not silent overwrites.
- B062 requires explicit action authorization for amendment authority.
- B062 preserves Activity workflow official completion authority.
- B062 requires elevated amendment trace context for initiating actor, actor context, capability or action authorization context where source-defined, affected rep, effective date, action type, submitted values, official completion outcome, timing/ordering context, correction/amendment context, and failure context where source requires it.
- B062 keeps Household Detail review inside Activity row review/amendment concern for now and does not create a separate Household Detail page.
- B062 depends on and defers to ZPE-AUTH-001, ZPE-AUTH-002, and ZPE-AUTH-003.
- B062 depends on and defers to ZPE-ACTIVITY-001, ZPE-ACTIVITY-004, ZPE-ACTIVITY-005, and ZPE-ACTIVITY-006.
- B062 blocks implementation, schema, auth/security, route guards, permission schema, role schema, claims/ACLs, custom roles, selected-rep controls, editable rows, save buttons, admin amendment workflow, Household Detail storage/privacy, reports/exports, compensation, leaderboard, scoring, CRM, Allstate, production ingestion, generated inventory staging, prompts, approval, merge, auto-approval, and auto-merge.
- Required routing/index/map files are updated.
- Changed-file containment remains source-only.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify Activity as one page with possible source-defined permission overlays, understand that broader visibility and amendment authority require explicit authorization, preserve role/capability separation, preserve actor/affected-rep trace requirements, keep Household Detail review in Activity for now, and avoid treating B062 as implementation approval.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B062_ACTIVITY_PERMISSION_OVERLAY_DOES_NOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- ACTIVITY_PAGE_DEFINITION
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
- ACTIVITY_AMENDMENT_AUTHORITY_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: B062 defines the source-only Activity permission overlay and amendment authority boundary, preserving Activity as one page identity while requiring explicit visibility authorization for broader row visibility, explicit action authorization for amendment authority, role/capability separation, actor/affected-rep trace preservation, Household Detail review containment, and Activity workflow official completion authority; it does not authorize route creation, Admin Activity page creation, app implementation, selected-rep controls, editable rows, save buttons, schema, auth, security, route guards, permissions, roles, claims, ACLs, persistence, admin amendment implementation, Household Detail storage, reports, exports, leaderboard, compensation, CRM, Allstate integration, production ingestion, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.
RATIONALE: Activity permission overlays must clarify future product responsibility without creating duplicate page identity, implicit admin authority, or premature implementation permission.
ENFORCEMENT: Future work must route to B062 for Activity permission-overlay and amendment-authority boundary claims and must separately obtain owning source plus exact human approval before implementation planning or execution.
