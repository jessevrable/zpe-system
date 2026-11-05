DOC_ID: ZPE-BUILD-065
DOC_TITLE: Agency Setup Page Definition Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-06-30
LAST_UPDATED: 2026-10-23
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_SETUP_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION
- ADMIN_FACING_SETUP_CONFIGURATION_PAGE
- AGENCY_OPERATING_STRUCTURE_SETUP_BOUNDARY
- REPS_AND_AGENCY_SETUP_AREA_MODEL
- SELECTED_REP_SETUP_PANEL_BOUNDARY
- GOOGLE_ACCOUNT_LINKING_SETUP_BOUNDARY
- TEAM_SETUP_AND_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- ROLE_PERMISSION_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- GOAL_PROFILE_REP_GOAL_TEMPLATE_BOUNDARY
- AGENCY_GOAL_SETUP_ENTRY_POINT_BOUNDARY
- ALLSTATE_ITEM_OVERRIDE_ENTRY_POINT_FUTURE_SOURCE_BOUNDARY
- SETUP_VALIDATION_STATE_DISPLAY_BOUNDARY
- HIGH_IMPACT_SETUP_CHANGE_FUTURE_SOURCE_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B065_PURPOSE
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- RELATIONSHIP_TO_B052
- RELATIONSHIP_TO_B059
- RELATIONSHIP_TO_B063_AND_B064
- RELATIONSHIP_TO_AUTH_004
- AGENCY_SETUP_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- AGENCY_SETUP_MAJOR_AREA_MODEL
- REPS_AREA_RESPONSIBILITIES
- SELECTED_REP_SETUP_PANEL_BOUNDARY
- GOOGLE_ACCOUNT_LINKING_SETUP_BOUNDARY
- TEAM_SETUP_AND_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- ROLE_PERMISSION_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- GOAL_PROFILE_REP_GOAL_TEMPLATE_BOUNDARY
- AGENCY_SECTION_RESPONSIBILITIES
- ALLSTATE_ITEM_OVERRIDE_ENTRY_POINT_BOUNDARY
- SETUP_VALIDATION_STATE_DISPLAY_BOUNDARY
- ASSIGNMENT_VS_EDITING_DISTINCTION
- BULK_ACTION_EXCLUSION_BOUNDARY
- AUDIT_HISTORY_FUTURE_SOURCE_NEEDS
- PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
- FUTURE_SOURCE_NEEDS
- EXPLICIT_BLOCKED_BEHAVIOR
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- PAGE_ROUTE
- DURABLE_PAGE_SHELL
- NAVIGATION_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- DATABASE_SCHEMA
- COLLECTION_DESIGN
- DTO_OR_PAYLOAD_SCHEMA
- API_CONTRACTS
- SERVER_ACTIONS
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- AUTH_CLAIMS
- ROLE_SCHEMA
- PERMISSION_SCHEMA
- ACL_SCHEMA
- ROUTE_GUARDS
- SECURITY_RULES
- GOOGLE_WORKSPACE_ADMIN
- GOOGLE_ACCOUNT_CREATION
- GOOGLE_OAUTH_FLOW
- SIGN_IN_UI
- PASSWORD_OR_MFA_BEHAVIOR
- SESSION_MANAGEMENT
- USER_SCHEMA
- REP_SCHEMA
- TEAM_SCHEMA
- GOAL_PROFILE_SCHEMA
- ROLE_EDITOR_UI
- PERMISSION_EDITOR_UI
- TEAM_BUILDER_IMPLEMENTATION
- TEAM_ASSIGNMENT_IMPLEMENTATION
- SELECTED_REP_RUNTIME_STATE
- MODAL_DRAWER_POPOUT_OR_OVERLAY_BEHAVIOR
- SAVE_VALIDATION_OR_MUTATION_IMPLEMENTATION
- ROUTE_PARAMS
- URL_QUERY_STATE
- PRODUCTION_PERSISTENCE
- REP_LIFECYCLE_MUTATION_SEMANTICS
- USER_LIFECYCLE_MUTATION_SEMANTICS
- GOAL_PROPAGATION
- EFFECTIVE_DATE_SEMANTICS
- HISTORY_STORAGE
- AUDIT_STORAGE
- OFFICIAL_GOAL_FORMULAS
- GOAL_PROGRESS_FORMULAS
- PACE_FORMULAS
- GAP_OR_NEEDED_PER_DAY_FORMULAS
- HOME_OPERATING_OVERVIEW_CALCULATIONS
- OUTPUT_DISPLAY_PRECEDENCE
- ALLSTATE_ITEM_OVERRIDE_AUTHORITY
- ALLSTATE_ITEM_OVERRIDE_MATH
- ALLSTATE_ITEM_OVERRIDE_EXPIRATION
- ALLSTATE_ITEM_OVERRIDE_AUDIT
- ALLSTATE_ITEM_OVERRIDE_DOWNSTREAM_CONSUMERS
- COMPETITION_SETUP
- LEADERBOARD_SCORING
- PARTICIPANT_RULES
- REPORTS_OR_EXPORTS
- BULK_ACTIONS
- IMPLEMENTATION_PROMPT
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION_APPROVAL
- SOURCE_PROMOTION_APPROVAL
- BRANCH_APPROVAL
- PR_APPROVAL
- MERGE_APPROVAL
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
- ZPE-BUILD-052
- ZPE-BUILD-053
- ZPE-BUILD-055
- ZPE-BUILD-058
- ZPE-BUILD-059
- ZPE-BUILD-061
- ZPE-BUILD-062
- ZPE-BUILD-063
- ZPE-BUILD-064
- ZPE-AUTH-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-TIME-001
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-ACTIVITY-000
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-ACTIVITY-006
- ZPE-COMP-001
- ZPE-COMP-002
- ZPE-OUTPUT-001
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
- 20-build-readiness/ZPE-BUILD-052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-055_REP_HOME_FOCUS_AND_COACHING_INTERPRETATION_LAYER_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-058_REP_STATS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-063_HOME_SURFACE_IDENTITY_AND_ROLE_CAPABILITY_MODE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-077
- ZPE-BUILD-089
- ZPE-BUILD-090

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
- AGENCY_SETUP
- ADMIN_SETUP
- REP_SETUP
- SELECTED_REP_SETUP_PANEL
- GOAL_PROFILE
- REP_GOAL_TEMPLATE
- GOOGLE_ACCOUNT_LINKING
- TEAM_ASSIGNMENT
- ROLE_ASSIGNMENT
- AGENCY_GOALS
- SOURCE_ONLY
- NON_IMPLEMENTATION
- RETRIEVAL_FIRST

---

SECTION_ID: B065_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- AGENCY_SETUP_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-065 defines the source-only page definition contract for Agency Setup, an admin-facing setup and configuration page responsible for maintaining the agency operating structure ZPE depends on.

CORE_DECISION:
Agency Setup is the setup/configuration page for agency structure: reps, teams, official goals, goal profiles, role assignment entry points, Google account linking, and agency setup values.

CORE_DECISION:
Agency Setup is not a generic Admin Inputs page, admin junk drawer, dashboard, report surface, workflow engine, formula source, schema source, or implementation approval.

GOALS:
- DEFINE_AGENCY_SETUP_PAGE_IDENTITY
- DEFINE_REPS_AND_AGENCY_SETUP_AREAS
- DEFINE_SELECTED_REP_SETUP_PANEL_AS_SOURCE_ONLY_SETUP_CONTEXT
- DEFINE_GOOGLE_ACCOUNT_LINKING_AS_EXTERNAL_ACCOUNT_MAPPING_ENTRY_POINT
- DEFINE_TEAM_SETUP_AND_ASSIGNMENT_ENTRY_POINTS_WITHOUT_IMPLEMENTATION
- DEFINE_ROLE_PERMISSION_ASSIGNMENT_ENTRY_POINTS_WITHOUT_ROLE_EDITOR_IMPLEMENTATION
- DEFINE_GOAL_PROFILE_AND_REP_GOAL_TEMPLATE_BOUNDARIES
- DEFINE_AGENCY_SECTION_RESPONSIBILITIES
- DEFINE_ALLSTATE_ITEM_OVERRIDE_AS_FUTURE_ENTRY_POINT_ONLY
- DEFINE_SETUP_VALIDATION_STATE_DISPLAY_BOUNDARY
- DEFINE_HIGH_IMPACT_SETUP_CHANGE_FUTURE_SOURCE_NEEDS
- PREVENT_SCHEMA_AUTH_FORMULA_ROUTE_RUNTIME_BULK_ACTION_COMPETITION_AND_OVERRIDE_DRIFT

NON_GOALS:
- AUTHORIZE_ROUTE_OR_PAGE_SHELL
- DEFINE_FRONTEND_OR_BACKEND_IMPLEMENTATION
- DEFINE_SCHEMA_API_OR_PERSISTENCE
- DEFINE_AUTHENTICATION_AUTHORIZATION_SECURITY_RULES_OR_ROUTE_GUARDS
- DEFINE_GOOGLE_ACCOUNT_PROVISIONING_OR_SIGN_IN
- DEFINE_TEAM_BUILDER_OR_TEAM_ASSIGNMENT_IMPLEMENTATION
- DEFINE_ROLE_EDITOR_OR_PERMISSION_EDITOR_IMPLEMENTATION
- DEFINE_GOAL_PROFILE_SCHEMA_PROPAGATION_EFFECTIVE_DATES_OR_AUDIT
- DEFINE_FORMULAS_OR_OUTPUT_DISPLAY_PRECEDENCE
- DEFINE_COMPETITION_SETUP
- DEFINE_BULK_ACTIONS
- DEFINE_ALLSTATE_ITEM_OVERRIDE_AUTHORITY_OR_MATH
- AUTHORIZE_IMPLEMENTATION_PLANNING_EXECUTION_APPROVAL_MERGE_OR_AUTO_MERGE

SKELETON_CHECKPOINT:
This source is created as a build-readiness source document with DOC_ID ZPE-BUILD-065, target path `20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md`, source family `20-build-readiness`, status ACTIVE, LAST_APPROVED PENDING, routing impact to ZPE-BUILD-000, ZPE-REGISTRY-1, ZPE-GRAPH-002, and narrow AUTH-004 permission-catalog alignment, and it does not authorize runtime, app, schema, auth/security, route, resolver, generated artifact, test, implementation prompt, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge work.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY_RULE:
B065 is source doctrine only.

BOUNDARY_RULE:
B065 does not authorize route creation, page shell creation, navigation changes, app code, component code, CSS, frontend implementation, backend implementation, schema, collections, DTOs, APIs, server actions, persistence, auth claims, permission schema, role schema, ACLs, route guards, security rules, Google account provisioning, Google OAuth behavior, sign-in UI, session behavior, save behavior, validation implementation, selected-rep runtime state, modal/drawer/popout behavior, formula implementation, output implementation, report/export behavior, generated artifacts, tests, implementation prompts, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

BOUNDARY_RULE:
Validation success, branch creation, commit creation, pull request creation, workflow success, or source maturity is evidence only and does not approve doctrine, source promotion, implementation planning, implementation execution, PR approval, merge, auto-approval, or auto-merge.

RULE_TYPE: INVARIANT
RULE_ID: B065_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- AGENCY_SETUP_PAGE_DEFINITION
- IMPLEMENTATION_CONTROL
STATEMENT: B065 defines Agency Setup page responsibility boundaries only and must not be treated as implementation approval.
RATIONALE: Setup page definition must remain separate from routes, runtime, schema, authorization checks, formulas, UI, Google account provisioning, and deployment.
ENFORCEMENT: Future implementation requests must route through owning source and require exact human approval for a defined implementation scope.

---

SECTION_ID: RELATIONSHIP_TO_B052
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PAGE_DEFINITION_PROGRAM
- AGENCY_SETUP_PAGE_DEFINITION

SOURCE_RELATIONSHIP:
ZPE-BUILD-052 remains the controlling product-surface build-order and page-definition program source.

SOURCE_RELATIONSHIP:
B065 creates a page-definition contract under the B052 program but does not make Agency Setup shell-ready, route-ready, implementation-ready, schema-ready, auth-ready, or production-ready.

PAGE_PROGRAM_RULE:
Agency Setup is source-defined as a page definition before durable shell, route, computation, persistence, schema, API, auth, security, or implementation work may be considered.

---

SECTION_ID: RELATIONSHIP_TO_B059
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_PAGE_DEFINITION
- GOAL_SETUP_NON_OWNERSHIP_BOUNDARY

SOURCE_RELATIONSHIP:
ZPE-BUILD-059 remains the rep-facing Goals page definition source and explicitly does not own manager/admin goal setup.

SOURCE_RELATIONSHIP:
B065 defines Agency Setup as the admin-facing setup page that may include official goal setup entry points, goal profile/rep goal template entry points, assigned goal profile display, official rep goal setup context, and individual goal override placeholder language.

SOURCE_RELATIONSHIP:
B065 does not change B059 private planning target behavior, private planning visibility, what-it-takes projection behavior, baseline-window behavior, or rep-facing Goals page responsibilities.

BOUNDARY_RULE:
Rep-facing private planning and admin-facing goal setup must remain separate concepts.

---

SECTION_ID: RELATIONSHIP_TO_B063_AND_B064
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY
- AGENCY_SETUP_PAGE_DEFINITION

SOURCE_RELATIONSHIP:
ZPE-BUILD-063 remains the controlling source for Home page identity and Home mode vocabulary.

SOURCE_RELATIONSHIP:
ZPE-BUILD-064 remains the controlling source for Home Operating Overview Mode responsibility, agency operating context, team focus lens, Manager assigned-team rep focus, and the rule that Manager missing assigned-team resolution must not silently fall back to all reps.

SOURCE_RELATIONSHIP:
B065 may define Agency Setup entry points that maintain the team, role, goal-profile, and agency setup values that Home Operating Overview Mode may later depend on, but B065 does not define Home calculations, Home display, Home mode resolution, Home route behavior, Home permissions implementation, or Home output behavior.

RULE_TYPE: INVARIANT
RULE_ID: B065_PRESERVES_B064_NO_ALL_REP_FALLBACK
APPLIES_TO:
- AGENCY_SETUP
- TEAM_ASSIGNMENT
- MANAGER_SCOPE
STATEMENT: Agency Setup team assignment responsibilities must preserve B064's rule that a Manager with no assigned team must not silently receive all-rep focus.
RATIONALE: Setup gaps must not become hidden authorization expansion.
ENFORCEMENT: Future team setup, assignment, and Home implementation work must show a protected/setup state or source gap when Manager assigned-team resolution is missing.

---

SECTION_ID: RELATIONSHIP_TO_AUTH_004
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
- ROLE_CAPABILITY_SEPARATION

SOURCE_RELATIONSHIP:
ZPE-AUTH-004 owns role template, custom role, permission scope, permission dependency, permission catalog, default-role starting profile, no direct user-level permission grant, and future access-need mapping/update rules.

SOURCE_RELATIONSHIP:
B065 consumes AUTH-004 permission vocabulary for Agency Setup visibility and setup entry-point language, but B065 does not define authorization check implementation, role schema, permission schema, claims, ACLs, route guards, security rules, or runtime permission resolution.

SOURCE_RELATIONSHIP:
B065 requires AUTH-004-compatible vocabulary for Agency Setup, Rep Setup, rep creation/edit entry points, goal profiles, Google account link status/linking, and future Allstate Item Override entry-point visibility before implementation planning.

RULE_TYPE: INVARIANT
RULE_ID: B065_CONSUMES_AUTH_004_WITHOUT_IMPLEMENTING_AUTH
APPLIES_TO:
- AGENCY_SETUP_PAGE_DEFINITION
- AUTHORIZATION_REVIEW
STATEMENT: B065 may identify which permission-source concepts Agency Setup consumes, but it does not define runtime authorization checks or grant access by itself.
RATIONALE: Page setup responsibility and authorization implementation are separate governance lanes.
ENFORCEMENT: Future implementation must route to authorization source and exact human approval before claims, route guards, permission checks, or security rules are created.

---

SECTION_ID: AGENCY_SETUP_PAGE_IDENTITY_AND_LIFECYCLE_STATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SETUP_PAGE_DEFINITION
- PAGE_LIFECYCLE_STATE

PAGE_IDENTITY:
PAGE_ID: AGENCY_SETUP
PRODUCT_NAME: Agency Setup
PAGE_TYPE: ADMIN_FACING_SETUP_CONFIGURATION_PAGE
PRIMARY_AUDIENCE: ADMIN
PRIMARY_JOB: Maintain the agency operating structure ZPE depends on.
PAGE_LIFECYCLE_STATE: DEFINED_SOURCE_ONLY_NOT_SHELL_READY

PAGE_DEFINITION_RULE:
Agency Setup is the canonical product page identity for admin-facing agency structure setup unless future ACTIVE source supersedes it.

PAGE_DEFINITION_RULE:
Agency Setup is not a generic Admin Inputs page. New setup topics must fit the agency operating structure job or route to a separate future page/source.

PAGE_DEFINITION_RULE:
Agency Setup is not shell-ready until future source and exact human approval authorize a page shell and exact implementation scope.

---

SECTION_ID: AGENCY_SETUP_MAJOR_AREA_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SETUP_PAGE_DEFINITION
- REPS_AND_AGENCY_SETUP_AREA_MODEL

MAJOR_PAGE_AREA:
AREA_ID: REPS
AREA_NAME: Reps
PRIMARY_PURPOSE: Maintain rep-level operating structure, setup relationships, account link status, team assignment, permission role assignment, goal profile assignment, official rep goal setup context, and lifecycle/status setup context.

MAJOR_PAGE_AREA:
AREA_ID: AGENCY
AREA_NAME: Agency
PRIMARY_PURPOSE: Maintain agency-level official setup values, goal profiles/rep goal templates, future agency operating settings, and future Allstate Item Override entry-point visibility where source allows.

AREA_RULE:
The page must keep Reps and Agency setup responsibilities distinct enough that rep setup concerns do not become generic agency settings and agency setup concerns do not become selected-rep mutation shortcuts.

AREA_RULE:
Competition setup is out of scope for B065 and requires future separate page/source review.

---

SECTION_ID: REPS_AREA_RESPONSIBILITIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REPS_AREA_RESPONSIBILITY
- SELECTED_REP_SETUP_PANEL_BOUNDARY

REPS_AREA_MAY_INCLUDE:
- active rep list
- archived, deactivated, or inactive reps hidden by default
- optional filter to include archived, deactivated, or inactive reps
- add new rep entry point
- select rep behavior at source responsibility level
- selected rep setup panel
- basic rep details
- lifecycle/status context
- linked Google account status
- team assignment
- assigned permission role
- advanced role/permission details entry point
- assigned goal profile
- official rep goal setup context
- individual goal override placeholder

DEFAULT_DISPLAY_RULE:
Active reps are the default rep list. Archived, deactivated, and inactive reps must be hidden by default while remaining available through an explicit source-defined filter or future historical/setup view.

SOURCE_ROUTING:
Rep identity and user-to-rep mapping semantics route to ZPE-IDENTITY-001.

SOURCE_ROUTING:
Rep lifecycle/status interpretation routes to ZPE-LIFECYCLE-001 and ZPE-LIFECYCLE-002.

SOURCE_ROUTING:
Official rep goal meaning and mutation authority route to ZPE-GOALS-001 and authorization source before implementation.

NON_OWNERSHIP_RULE:
B065 does not define add-rep implementation, edit-rep implementation, lifecycle mutation semantics, lifecycle transition workflow, schema, auth behavior, Google account creation, route params, selected-rep runtime state, modal/drawer/popout implementation, save behavior, validation implementation, persistence, or downstream propagation.

---

SECTION_ID: SELECTED_REP_SETUP_PANEL_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SELECTED_REP_SETUP_PANEL_BOUNDARY
- REPS_AREA_RESPONSIBILITY

SOURCE_CONCEPT:
SOURCE_NAME: SELECTED_REP_SETUP_PANEL
PURPOSE: Allow an admin to select a rep and view or edit source-defined setup fields in one focused setup context.

PANEL_RESPONSIBILITY:
The selected rep setup panel may show the selected rep's basic details, lifecycle/status context, linked Google account status, team assignment, assigned permission role, advanced role/permission details entry point, assigned goal profile, official rep goal setup context, and individual goal override placeholder.

BOUNDARY_RULE:
The word panel is source vocabulary for a focused setup context. It does not define modal, drawer, popout, overlay, page transition, screen transition, route param, URL query state, component layout, state management, persistence, save behavior, validation behavior, or frontend implementation.

BOUNDARY_RULE:
The selected rep setup panel does not authorize direct user-level permission grants, user/login creation, Google account creation, goal propagation, lifecycle transition semantics, team assignment implementation, role assignment implementation, goal assignment implementation, or auth checks.

---

SECTION_ID: GOOGLE_ACCOUNT_LINKING_SETUP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOOGLE_ACCOUNT_LINKING_SETUP_BOUNDARY
- IDENTITY_MAPPING_HANDOFF

GOOGLE_ACCOUNT_LINKING_RESPONSIBILITY:
Agency Setup may include source-level responsibility for linking an existing Google account or email to a ZPE user identity and rep identity context.

IDENTITY_DISTINCTION:
GOOGLE_ACCOUNT = External login account controlled outside ZPE.

IDENTITY_DISTINCTION:
ZPE_USER_IDENTITY = Internal user identity recognized by ZPE after sign-in and used for actor context, authorization handoff, and audit attribution.

IDENTITY_DISTINCTION:
ZPE_REP_RECORD = Lifecycle/production/team/goal/role operating record context tied to rep identity and setup interpretation.

BOUNDARY_RULE:
Google accounts are created outside ZPE.

BOUNDARY_RULE:
B065 does not define Google Workspace administration, Google account provisioning, OAuth flow, sign-in provider behavior, login UI, password behavior, MFA behavior, session behavior, claims, ACLs, route guards, security rules, or auth provider implementation.

BOUNDARY_RULE:
B065 does not decide the durable mapping key between email, Google account ID, provider subject, user identity, or rep identity. That requires future identity/auth/schema source before implementation.

SOURCE_ROUTING:
User identity, rep identity, user-to-rep mapping, acting user context, and audit actor attribution route to ZPE-IDENTITY-001.

---

SECTION_ID: TEAM_SETUP_AND_ASSIGNMENT_ENTRY_POINT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TEAM_SETUP_AND_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- MANAGER_ASSIGNED_TEAM_SUPPORT

TEAM_SETUP_RESPONSIBILITY:
Agency Setup may provide team setup and team assignment entry points inside the Reps area or a neighboring setup section when future source defines the exact placement.

TEAM_ENTRY_POINTS_MAY_INCLUDE:
- create team entry point
- edit team entry point
- deactivate or archive team entry point
- assign reps to team entry point
- assign manager/team relationship entry point where future source allows
- show protected or setup-required state when Manager has no assigned team

TEAM_BOUNDARY_RULE:
Team builder and team assignment are related but distinct setup concerns. Team builder creates or maintains the team object; team assignment links reps, managers, or future source-defined participants to that team.

TEAM_BOUNDARY_RULE:
B065 does not define team builder implementation, team assignment implementation, team schema, team history, manager scope implementation, manager-team resolution algorithm, assignment UI, save behavior, or authorization checks.

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_SETUP_TEAM_GAP_DOES_NOT_EXPAND_MANAGER_SCOPE
APPLIES_TO:
- TEAM_ASSIGNMENT
- MANAGER_SCOPE
- HOME_OPERATING_OVERVIEW_MODE
STATEMENT: If a Manager has no assigned team, future implementation must not silently show all reps as a fallback.
RATIONALE: Setup gaps must remain visible/protected rather than becoming hidden all-rep access.
ENFORCEMENT: Future team setup and Home Operating Overview work must preserve a protected/setup-required state when assigned-team resolution is missing.

---

SECTION_ID: ROLE_PERMISSION_ASSIGNMENT_ENTRY_POINT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROLE_PERMISSION_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- ROLE_CAPABILITY_SEPARATION

ROLE_ASSIGNMENT_RESPONSIBILITY:
Agency Setup may show and provide entry points for assigning a permission role to a user/rep identity context where authorization source allows.

ROLE_SETUP_RULE:
Default roles are primary.

ROLE_SETUP_RULE:
Custom role creation is advanced, deliberate, and future-source-defined.

ROLE_SETUP_RULE:
Direct user-level custom permission grants are prohibited. Permission customization must happen through custom role creation/editing and assignment of a role.

ROLE_SETUP_RULE:
Permission roles and goal profiles are separate setup concepts. Permission roles control what a user can see or do. Goal profiles control default production expectations. Individual goal overrides control exceptions.

SELECTED_REP_ROLE_SETUP_MAY_SHOW:
- assigned permission role
- default role choices where source allows
- custom role choices where source allows
- advanced role/permission details entry point
- deliberate custom role creation entry point

HIGH_IMPACT_ROLE_RULE:
Editing a custom role can affect every assigned user. Future role-management source must define affected-user preview, confirmation, audit/history, and high-impact change behavior before implementation.

NON_OWNERSHIP_RULE:
B065 does not define role editor UI, permission editor UI, checkbox behavior, role creation/copying implementation, custom role edit implementation, permission dependency UI, mutation behavior, claims, ACLs, route guards, security checks, permission schema, role schema, or direct user-level permission grants.

RULE_TYPE: INVARIANT
RULE_ID: ROLE_CHANGES_DO_NOT_CHANGE_GOAL_PROFILES
APPLIES_TO:
- ROLE_ASSIGNMENT
- GOAL_PROFILE_ASSIGNMENT
STATEMENT: Changing a permission role must not silently change the assigned goal profile.
RATIONALE: Authorization capability and production expectations are separate setup authorities.
ENFORCEMENT: Future role and goal-profile implementation planning must preserve separate mutation paths and audit meaning.

---

SECTION_ID: GOAL_PROFILE_REP_GOAL_TEMPLATE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_PROFILE_REP_GOAL_TEMPLATE_BOUNDARY
- OFFICIAL_REP_GOAL_SETUP_CONTEXT

VOCABULARY:
GOAL_PROFILE = Source-defined default production expectation profile assignable to a rep where future goals/setup source allows.

VOCABULARY:
REP_GOAL_TEMPLATE = Product-facing synonym or adjacent label for goal profile when the context emphasizes reusable rep goal defaults.

VOCABULARY:
ASSIGNED_GOAL_PROFILE = The goal profile currently assigned to a rep for setup interpretation where future source allows.

VOCABULARY:
INDIVIDUAL_GOAL_OVERRIDE = A future exception placeholder for a rep-specific official goal value or exception where goals source and authorization source allow.

GOAL_PROFILE_RULE:
Goal Profiles / Rep Goal Templates are a major Agency Setup concept and are not part of permissions.

GOAL_PROFILE_RULE:
Goal profiles control default production expectations. Permission roles control see/do authority. Individual goal overrides control exceptions. These concepts must remain separate.

AGENCY_SETUP_MAY_INCLUDE:
- goal profiles / rep goal templates section
- create goal profile entry point
- edit goal profile entry point
- deactivate goal profile entry point
- assign goal profile to rep entry point
- official goal values where source allows
- future effective-date placeholder
- affected-rep preview placeholder
- audit/history placeholder

SELECTED_REP_PANEL_MAY_INCLUDE:
- assigned goal profile
- official rep goal setup context
- individual goal override placeholder

HIGH_IMPACT_GOAL_PROFILE_RULE:
Editing a goal profile can affect every assigned rep. Future source must define affected-rep preview, confirmation, effective period, override preservation, audit/history, and recalculation behavior before implementation.

NON_OWNERSHIP_RULE:
B065 does not define goal profile schema, propagation mechanics, current-vs-next-month behavior, effective-date semantics, history storage, audit storage, formulas, projections, Home calculations, private planning visibility, report/export consumption, or goal-profile mutation implementation.

RULE_TYPE: INVARIANT
RULE_ID: GOAL_PROFILE_CHANGES_DO_NOT_CHANGE_PERMISSIONS
APPLIES_TO:
- GOAL_PROFILE_ASSIGNMENT
- ROLE_ASSIGNMENT
STATEMENT: Changing a goal profile must not silently change permissions.
RATIONALE: Production expectation setup and authorization capability setup are separate authority lanes.
ENFORCEMENT: Future goal-profile and role implementation planning must preserve separate mutation paths and audit meaning.

---

SECTION_ID: AGENCY_SECTION_RESPONSIBILITIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SECTION_RESPONSIBILITIES
- AGENCY_OPERATING_STRUCTURE_SETUP_BOUNDARY

AGENCY_SECTION_MAY_INCLUDE:
- agency official goals
- goal profiles / rep goal templates
- future agency operating settings
- future Allstate Item Override entry point

AGENCY_GOAL_RULE:
Agency official goals route to ZPE-GOALS-001 for goal meaning, goal authority, agency goal independence, unresolved-vs-zero semantics, and audit/history expectations.

FORMULA_ROUTING_RULE:
Progress, needed-per-day, gap, surplus, projection, pace, goal progress percent, and any other derived values route to computation and output source before implementation.

NON_OWNERSHIP_RULE:
B065 does not define competition setup, templates outside goal profiles, scoring, participant rules, report/export setup, bulk actions, override authority, override math, formulas, output precedence, dashboard behavior, or implementation.

---

SECTION_ID: ALLSTATE_ITEM_OVERRIDE_ENTRY_POINT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ALLSTATE_ITEM_OVERRIDE_ENTRY_POINT_FUTURE_SOURCE_BOUNDARY
- OVERRIDE_NON_AUTHORIZATION_BOUNDARY

ENTRY_POINT_RULE:
Agency Setup may contain a future Allstate Item Override entry point only.

ENTRY_POINT_RULE:
The Allstate Item Override entry point is a future-source-required placeholder and does not define override authority, override math, display precedence, expiration, audit, downstream consumers, schema, UI, workflow, or implementation.

EXPLICITLY_BLOCKED_RULE:
B065 must not authorize or imply this rule: "Use override total when calculated total is lower than active override, then resume calculated total when calculated total reaches/exceeds override."

SOURCE_ROUTING:
Any Allstate Item Override authority, formula, display precedence, expiration, audit, downstream consumption, or implementation behavior requires future owning source before planning or execution.

---

SECTION_ID: SETUP_VALIDATION_STATE_DISPLAY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SETUP_VALIDATION_STATE_DISPLAY_BOUNDARY
- PROTECTED_STATE_DISPLAY

SETUP_VALIDATION_STATES:
- rep has no linked Google account
- Google account is already linked elsewhere
- Manager has no assigned team
- rep has no assigned permission role
- rep has no assigned goal profile
- rep has no official goal
- team has no manager
- custom role dependency issue
- goal profile affected reps
- archived, deactivated, or inactive reps hidden by default
- Allstate override future source required
- future source required

DISPLAY_RULE:
Setup validation states are page-level safe display states only.

DISPLAY_RULE:
Setup validation states must preserve missing, unresolved, protected, duplicate, future-source-required, hidden-by-default, and high-impact-preview meanings without converting them into alerts, tasks, workflow items, or remediation obligations.

NON_WORKFLOW_RULE:
B065 does not define alerts, task assignment, notifications, review queues, workflow engines, remediation workflows, issue queues, escalation behavior, validation code, or implementation.

---

SECTION_ID: ASSIGNMENT_VS_EDITING_DISTINCTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ASSIGNMENT_VS_EDITING_DISTINCTION
- HIGH_IMPACT_SETUP_CHANGE_FUTURE_SOURCE_BOUNDARY

ASSIGNMENT_ENTRY_POINTS:
Agency Setup may provide entry points for assigning:
- rep to team
- manager to team
- rep or user to role
- rep to goal profile
- Google account to ZPE user identity and rep identity context

EDITING_HIGH_IMPACT_SETUP_CHANGES:
- editing a custom role can affect assigned users
- editing a goal profile can affect assigned reps
- editing a team can affect Manager scope and B064 assigned-team focus
- editing agency goals can affect Home Operating Overview outputs
- editing linked Google account mapping can affect sign-in identity interpretation

HIGH_IMPACT_RULE:
High-impact setup changes require future source-defined confirmation, affected-user or affected-rep preview where applicable, audit/history, effective behavior, and rollback or correction considerations before implementation.

BOUNDARY_RULE:
B065 names high-impact setup categories as future source needs only. It does not define confirmation UI, audit schema, rollback behavior, effective periods, mutation semantics, validation code, or implementation.

---

SECTION_ID: BULK_ACTION_EXCLUSION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BULK_ACTION_EXCLUSION_BOUNDARY
- HIGH_IMPACT_SETUP_CHANGE_FUTURE_SOURCE_BOUNDARY

BULK_ACTIONS_EXCLUDED:
- bulk role change
- bulk team assignment
- bulk goal profile assignment
- bulk goal update
- bulk archive
- bulk deactivate
- bulk Google account linking
- bulk custom role assignment

BULK_ACTION_RULE:
Bulk setup actions are excluded from B065 because they require stronger audit, preview, confirmation, rollback, effective-period, and permission doctrine before implementation.

NON_AUTHORIZATION_RULE:
B065 does not create backlog tasks, implementation tasks, or implementation approval for bulk action source.

---

SECTION_ID: AUDIT_HISTORY_FUTURE_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUDIT_HISTORY_FUTURE_SOURCE_NEEDS
- FUTURE_SOURCE_GAPS

AUDIT_HISTORY_FUTURE_SOURCE_NEEDED_FOR:
- role assignment changes
- custom role changes
- permission changes
- official rep goal changes
- goal profile changes
- team assignment changes
- rep lifecycle/status changes
- agency goal changes
- Google account link changes
- Allstate Item Override changes

AUDIT_HISTORY_RULE:
Audit/history needs named in B065 are blocker classification and routing guidance only. They are not audit schema, audit UI, ledger implementation, storage design, or execution approval.

SOURCE_ROUTING:
Activity audit and trace source controls Activity audit behavior only. Setup audit/history beyond Activity requires future owning source before implementation.

---

SECTION_ID: PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
- ROLE_CAPABILITY_SEPARATION

EXISTING_PERMISSION_VOCABULARY_EXPECTED:
- `VIEW_USERS`
- `MANAGE_USERS`
- `VIEW_ROLES`
- `ASSIGN_ROLE_TO_USER`
- `CREATE_CUSTOM_ROLE`
- `EDIT_CUSTOM_ROLE`
- `VIEW_TEAM_ASSIGNMENTS`
- `MANAGE_TEAM_ASSIGNMENTS`
- `VIEW_TEAMS`
- `CREATE_TEAM`
- `EDIT_TEAM`
- `DEACTIVATE_TEAM`
- `VIEW_AGENCY_GOALS`
- `MANAGE_AGENCY_GOALS`
- `VIEW_REP_OFFICIAL_GOALS`
- `EDIT_OFFICIAL_REP_GOALS`
- `VIEW_ORG_SETTINGS`
- `MANAGE_ORG_SETTINGS`

AGENCY_SETUP_PERMISSION_VOCABULARY_EXPECTED:
- `VIEW_AGENCY_SETUP`
- `VIEW_REP_SETUP`
- `CREATE_REP`
- `EDIT_REP_DETAILS`
- `VIEW_GOAL_PROFILES`
- `MANAGE_GOAL_PROFILES`
- `ASSIGN_GOAL_PROFILE_TO_REP`
- `VIEW_GOOGLE_ACCOUNT_LINK`
- `MANAGE_GOOGLE_ACCOUNT_LINK`
- `VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT`

PERMISSION_RULE:
Permission existence does not authorize implementation.

PERMISSION_RULE:
View permission does not grant edit, manage, assign, link, create, deactivate, archive, override, export, report, inspect, debug, schema, security, or implementation authority.

PERMISSION_RULE:
`VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` is entry-point visibility only and must not be interpreted as manual override authority, override math, override display precedence, override expiration, override audit, downstream consumer authority, or implementation permission.

---

SECTION_ID: FUTURE_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SOURCE_GAPS
- NON_IMPLEMENTATION_BOUNDARY

FUTURE_SOURCE_NEED:
Route creation, page shell creation, navigation, app runtime, layout, selected-rep state, save behavior, validation behavior, and UI implementation require future source and exact human approval.

FUTURE_SOURCE_NEED:
Identity/auth source must define durable Google account to ZPE user identity and rep identity mapping before implementation.

FUTURE_SOURCE_NEED:
Team builder and team assignment source must define team object behavior, assignment behavior, manager-team resolution, history, protected states, and no-all-rep-fallback preservation before implementation.

FUTURE_SOURCE_NEED:
Role-management source must define custom role creation/editing, affected-user preview, high-impact confirmation, audit/history, dependency legibility, and assignment behavior before implementation.

FUTURE_SOURCE_NEED:
Goal-profile source must define profile values, assignment, affected-rep preview, effective period, override preservation, audit/history, recalculation, and propagation behavior before implementation.

FUTURE_SOURCE_NEED:
Goals source must define official goal setup behavior, agency goal mutation behavior, individual rep goal override behavior, audit/history, and authority handoff before implementation.

FUTURE_SOURCE_NEED:
Computation and output source must define progress, pace, gap, surplus, projection, needed-per-day, freshness, not-computable, suppression, and output consumption semantics before implementation.

FUTURE_SOURCE_NEED:
Allstate Item Override authority, math, precedence, expiration, audit, downstream consumers, and implementation require future owning source before planning or execution.

FUTURE_SOURCE_NEED:
Bulk actions require future source with stronger audit, preview, confirmation, rollback, effective-period, and permission doctrine before implementation.

NON_AUTHORIZATION_RULE:
Future source needs are blocker classifications and routing guidance only. They are not implementation tasks, implementation plans, backlog approvals, prompts, or execution approval.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_BLOCKED_BEHAVIOR
- DRIFT_CONTROL

BLOCKED_BEHAVIOR:
- creating an Agency Setup route from B065
- creating a durable Agency Setup shell from B065
- modifying app runtime behavior from B065
- modifying frontend implementation from B065
- modifying backend implementation from B065
- defining schema, collections, fields, DTOs, APIs, server actions, indexes, or payloads from B065
- defining auth claims, role schema, permission schema, ACLs, route guards, security rules, or authorization checks from B065
- creating Google accounts from B065
- defining Google Workspace admin behavior from B065
- defining Google OAuth, sign-in, password, MFA, sessions, or login UI from B065
- defining selected-rep runtime state from B065
- defining modal, drawer, popout, overlay, save, validation, URL query state, or route params from B065
- defining team builder implementation from B065
- defining team assignment implementation from B065
- defining role editor or permission editor implementation from B065
- granting direct user-level permissions from B065
- editing default roles from B065
- defining goal profile schema, propagation, effective dates, history, audit, or recalculation from B065
- defining private planning visibility from B065
- defining Home calculations from B065
- defining formulas, aggregation math, pace math, projection math, ranking math, or output display precedence from B065
- defining competition setup from B065
- defining reports, exports, snapshots, downloads, or distribution from B065
- defining bulk actions from B065
- defining Allstate Item Override authority, math, display precedence, expiration, audit, downstream consumers, or implementation from B065
- staging generated inventory from B065
- creating tests or implementation prompts from B065
- treating validation, workflow success, branch creation, commit creation, PR creation, source maturity, or source readiness as source approval, PR approval, merge approval, implementation planning approval, implementation execution approval, auto-approval, or auto-merge

HIGH_RISK_LANGUAGE_BLOCK:
- "Agency Setup is Admin Inputs."
- "Agency Setup owns every admin setting."
- "Agency Setup creates Google accounts."
- "Agency Setup defines OAuth."
- "Agency Setup grants direct user permissions."
- "Goal profile is a permission role."
- "Role change updates goal profile."
- "Goal profile change updates permissions."
- "Manager with no team sees all reps."
- "Agency Setup defines Home formulas."
- "Agency Setup defines goal progress math."
- "Agency Setup defines competition setup."
- "Agency Setup authorizes bulk changes."
- "Agency Setup authorizes Allstate override math."
- "Use override total when calculated total is lower than active override, then resume calculated total when calculated total reaches/exceeds override."
- "B065 authorizes implementation."

ALLOWED_PRODUCT_LANGUAGE_EXAMPLES:
- "Agency Setup"
- "Reps"
- "Agency"
- "Selected Rep Setup Panel"
- "linked Google account status"
- "assigned permission role"
- "advanced role/permission details"
- "Goal Profile"
- "Rep Goal Template"
- "Assigned Goal Profile"
- "Individual Goal Override"
- "official rep goal"
- "agency official goals"
- "future Allstate Item Override entry point"
- "future source required"

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
B065 creation is valid only when the new source file and required routing/index/dependency-map updates are read back after editing.

VALIDATION_RULE:
B065 creation is valid only when changed-file containment excludes app/runtime/backend/frontend/schema/auth/security/deployment/package/config/dependency/generated/test/prompt artifacts.

VALIDATION_RULE:
Repository validation, source validation, route/index verification, source-creation protocol verification, vocabulary validation, and diff whitespace checks must be run when available, or unavailable checks must be reported.

HUMAN_REVIEW_RULE:
Human review remains required for this source change, branch/PR approval, source promotion, merge, implementation planning approval, and implementation execution approval.

HUMAN_REVIEW_RULE:
Validation success is evidence only. It does not approve doctrine, source promotion, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- AGENCY_SETUP_PAGE_DEFINITION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B065 exists as a source-only Agency Setup page definition contract.
- B065 defines PAGE_ID `AGENCY_SETUP`.
- B065 defines PRODUCT_NAME `Agency Setup`.
- B065 defines PAGE_TYPE as admin-facing setup/configuration page.
- B065 defines PRIMARY_JOB as maintaining the agency operating structure ZPE depends on.
- B065 states Agency Setup is not a generic Admin Inputs junk drawer.
- B065 defines two major page areas: Reps and Agency.
- B065 defines Reps responsibilities for active rep list, hidden archived/deactivated/inactive reps by default with optional filter, add new rep entry point, selected rep setup panel, basic details, lifecycle/status context, linked Google account status, team assignment, assigned permission role, advanced role/permission details entry point, assigned goal profile, official rep goal, and individual goal override placeholder.
- B065 defines `SELECTED_REP_SETUP_PANEL` as source-only setup context without modal/drawer/popout/route/state/save/validation/schema/auth implementation.
- B065 defines Google account linking as linking an existing external Google account/email to ZPE identity context and states Google accounts are created outside ZPE.
- B065 distinguishes Google account, ZPE user identity, and ZPE rep record.
- B065 blocks Google Workspace admin, OAuth, sign-in, auth provider, password, MFA, session, claims, ACL, route guard, security rule, login UI, and provisioning behavior.
- B065 does not decide durable mapping as email versus Google account ID.
- B065 defines team setup and assignment entry points while preserving B064 Manager no-all-rep-fallback.
- B065 distinguishes team builder from team assignment.
- B065 defines role/permission assignment entry points with default roles primary, custom role creation deliberate, and no direct user-level permission grants.
- B065 separates permission roles from goal profiles.
- B065 states editing custom role can affect every assigned user and requires future affected-user preview/confirmation/audit source.
- B065 defines Goal Profile, Rep Goal Template, Assigned Goal Profile, and Individual Goal Override vocabulary.
- B065 defines Goal Profiles / Rep Goal Templates as major Agency Setup concepts not under permissions.
- B065 states role changes must not silently change goal profile and goal profile changes must not silently change permissions.
- B065 states editing goal profile can affect every assigned rep and requires future affected-rep preview, confirmation, effective period, override preservation, audit/history, and recalculation source.
- B065 defines Agency section responsibilities for agency official goals, goal profiles/rep goal templates, future agency operating settings, and future Allstate Item Override entry point.
- B065 excludes competition setup, scoring, participant rules, reports/exports, bulk actions, override authority, and override math.
- B065 routes agency goals to goals source and progress/needed-per-day/gap/pace derived values to computation/output source.
- B065 defines Allstate Item Override as future entry point only and blocks override authority, math, display precedence, expiration, audit, downstream consumers, implementation, and the explicit active-override resume rule.
- B065 defines setup validation states as page-level safe display only without alerts, tasks, notifications, review queues, workflow engines, remediation workflow, or implementation.
- B065 distinguishes assignment entry points from high-impact object editing.
- B065 names high-impact setup changes requiring future source-defined confirmation, audit/history, and effective behavior.
- B065 excludes bulk role change, team assignment, goal profile assignment, goal update, archive, deactivate, Google linking, and custom role assignment.
- B065 names audit/history future source needs for role assignment, custom role, permission, rep goal, goal profile, team assignment, rep lifecycle/status, agency goal, Google account link, and Allstate Item Override changes.
- B065 consumes AUTH-004 permission vocabulary without defining authorization implementation.
- B065 blocks route, shell, app, schema, API, backend, auth, security, persistence, formulas, output display precedence, Google provisioning, team/role/goal implementation, Allstate override implementation, bulk actions, report/export, generated inventory staging, tests, prompts, approval, merge, auto-approval, and auto-merge.
- B065 is routed through B000, REGISTRY-1, GRAPH-002, and narrowly aligned with AUTH-004 where permission vocabulary requires it.

VALIDATION_STATEMENT:
B065 is valid when future AI sessions can describe Agency Setup as an admin-facing source-only setup page for reps and agency operating structure without turning it into a generic admin input drawer, app implementation, schema, auth system, Google provisioning tool, formula source, competition setup page, bulk action engine, or Allstate override authority.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- AGENCY_SETUP_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_SETUP_PAGE_DEFINITION_FINAL_RULE
APPLIES_TO:
- AGENCY_SETUP
- AI_RESPONSES
- FUTURE_WORK
STATEMENT: Agency Setup is the source-defined admin-facing setup/configuration page for the agency operating structure ZPE depends on: reps, teams, official goals, goal profiles/rep goal templates, role assignment entry points, Google account link status/linking, agency setup values, and future Allstate Item Override entry-point visibility only; it is not a generic Admin Inputs drawer, does not own competition setup, does not define schema, auth/security, Google provisioning, formulas, output precedence, bulk actions, Allstate override authority or math, reports/exports, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.
RATIONALE: Agency setup needs a durable source boundary before implementation, but setup responsibility must not become hidden authority over identity, lifecycle, authorization, goals, teams, formulas, outputs, Google accounts, or overrides.
ENFORCEMENT: Future Agency Setup claims must route through B065 plus directly owning domain/source documents, and must stop before implementation unless future exact human approval and owning source authorize the defined scope.
