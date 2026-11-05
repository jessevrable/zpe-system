DOC_ID: ZPE-BUILD-064
DOC_TITLE: Home Operating Overview Mode Responsibility Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-06-30
LAST_UPDATED: 2026-10-27
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY
- HOME_OPERATING_OVERVIEW_MODE_PAGE_MODEL
- ADMIN_MANAGER_HOME_OPERATING_OVERVIEW_BOUNDARY
- AGENCY_OPERATING_CONTEXT_BOUNDARY
- TEAM_FOCUS_LENS_BOUNDARY
- HOME_OPERATING_OVERVIEW_SECTION_RESPONSIBILITY
- HOME_OPERATING_OVERVIEW_METRIC_HIERARCHY
- HOME_OPERATING_OVERVIEW_PROTECTED_STATE_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B064_PURPOSE
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- RELATIONSHIP_TO_B063
- RELATIONSHIP_TO_B053
- RELATIONSHIP_TO_AUTH_004
- HOME_OPERATING_OVERVIEW_MODE_IDENTITY
- OPERATING_OVERVIEW_SCOPE_EXPRESSIONS
- OPERATING_OVERVIEW_AGENCY_AND_TEAM_CONTEXT_RULES
- OPERATING_OVERVIEW_REQUIRED_SECTION_MODEL
- PRIMARY_AGENCY_GOAL_PROGRESS_SECTION
- SELECTED_PERIOD_SUPPORT_ACTIVITY_SECTION
- PODIUM_SECTION_RESPONSIBILITY
- REP_SUMMARY_FOCUS_SECTION
- METRIC_PRIORITY_AND_EXCLUSION_RULES
- VALUE_LEVEL_PROTECTED_STATE_RULES
- PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
- FUTURE_SOURCE_NEEDS
- EXPLICIT_BLOCKED_BEHAVIOR
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- HOME_PAGE_IDENTITY
- HOME_REP_MODE_RESPONSIBILITIES
- HOME_MODE_RESOLUTION
- HOME_MODE_PRIORITY_ORDER
- ROUTE_CREATION
- ROUTE_RENAME
- NAVIGATION_IMPLEMENTATION
- PAGE_SHELL_IMPLEMENTATION
- DISPLAY_LABEL_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- DATABASE_SCHEMA
- COLLECTION_DESIGN
- API_CONTRACTS
- DTO_OR_PAYLOAD_SCHEMA
- AUTH_CLAIMS
- ROLE_SCHEMA
- PERMISSION_SCHEMA
- ACL_SCHEMA
- ROUTE_GUARDS
- AUTHORIZATION_CHECK_IMPLEMENTATION
- SECURITY_RULES
- PERSISTENCE_IMPLEMENTATION
- ACTIVITY_WORKFLOW_BEHAVIOR
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_AUDIT_WORKFLOW
- HOUSEHOLD_DETAIL_REVIEW_WORKFLOW
- GOAL_MUTATION_WORKFLOW
- FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION
- AGGREGATION_MATH
- LEADERBOARD_RANKING
- COMPETITION_SCORING
- WEEKLY_COMPETITION_MECHANICS
- COMPENSATION_OR_PAY_PLAN_LOGIC
- REPORTS_OR_EXPORTS
- CRM_OR_ALLSTATE_INTEGRATION
- PRODUCTION_INGESTION
- GENERATED_ARTIFACTS
- TEST_IMPLEMENTATION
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
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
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
- SAME_DOC_ID_VERSION_0.2

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-089

TAGS:
- BUILD_READINESS
- HOME_SURFACE
- HOME_MODE
- OPERATING_OVERVIEW
- ADMIN_MANAGER_HOME_MODE
- AGENCY_OPERATING_CONTEXT
- TEAM_FOCUS_LENS
- SOLD_ALLSTATE_ITEMS
- SUPPORT_ACTIVITY_METRICS
- WEEKLY_COMPETITION
- SOURCE_ONLY
- NON_IMPLEMENTATION
- RETRIEVAL_FIRST

---

SECTION_ID: B064_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-064 defines the source-only Home Operating Overview Mode responsibility boundary for admin, manager, and future custom-role operating contexts under the canonical Home product page identity defined by ZPE-BUILD-063.

GOALS:
- DEFINE_ONE_HOME_OPERATING_OVERVIEW_MODE
- PRESERVE_HOME_AS_ONE_PRODUCT_PAGE_IDENTITY
- PRESERVE_B053_AS_HOME_REP_MODE_SOURCE
- DEFINE_ADMIN_MANAGER_SCOPE_EXPRESSIONS_FOR_OPERATING_OVERVIEW
- DEFINE_AGENCY_TOTALS_AS_SHARED_OPERATING_CONTEXT
- DEFINE_TEAM_SCOPE_AS_FOCUS_LENS
- DEFINE_OPERATING_OVERVIEW_SECTION_RESPONSIBILITIES
- DEFINE_METRIC_PRIORITY_AND_EXCLUSIONS
- DEFINE_VALUE_LEVEL_PROTECTED_STATE_BOUNDARIES
- NAME_FUTURE_SOURCE_NEEDS_WITHOUT_IMPLEMENTATION_APPROVAL
- PREVENT_PAGE_SPLIT_AUTH_FORMULA_SCHEMA_LEADERBOARD_AND_IMPLEMENTATION_DRIFT

NON_GOALS:
- DEFINE_ROUTE_OR_PAGE_SHELL
- DEFINE_HOME_MODE_RESOLUTION
- DEFINE_NAVIGATION_OR_UI_LAYOUT
- DEFINE_AUTHORIZATION_CHECK_IMPLEMENTATION
- DEFINE_SCHEMA_OR_API
- DEFINE_FORMULAS_OR_AGGREGATION_MATH
- DEFINE_LEADERBOARD_RANKING_OR_WEEKLY_COMPETITION_MECHANICS
- DEFINE_HOUSEHOLD_DETAIL_REVIEW
- AUTHORIZE_IMPLEMENTATION_PLANNING_OR_EXECUTION

SKELETON_CHECKPOINT:
This source is created as a build-readiness source document with DOC_ID ZPE-BUILD-064, target path `20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md`, source family `20-build-readiness`, status ACTIVE, LAST_APPROVED PENDING, routing impact to ZPE-BUILD-000, ZPE-REGISTRY-1, ZPE-GRAPH-002, and a narrow AUTH-004 permission-profile alignment, and it does not authorize runtime, app, schema, auth/security, route, resolver, generated artifact, test, implementation prompt, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge work.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY_RULE:
B064 is source doctrine only.

BOUNDARY_RULE:
B064 does not authorize Home route creation, route rename, route redirects, page shell creation, app code, component code, navigation changes, Home mode resolver behavior, mode switchers, manager controls, admin controls, selected-rep controls, frontend implementation, backend implementation, schema, auth claims, permission schema, role schema, ACLs, route guards, security rules, generated artifacts, tests, implementation prompts, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

BOUNDARY_RULE:
Validation success, branch creation, commit creation, pull request creation, workflow success, or source maturity is evidence only and does not approve doctrine, source promotion, implementation planning, implementation execution, PR approval, merge, auto-approval, or auto-merge.

RULE_TYPE: INVARIANT
RULE_ID: B064_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- IMPLEMENTATION_CONTROL
STATEMENT: B064 defines Home Operating Overview Mode responsibility boundaries only and must not be treated as implementation approval.
RATIONALE: Home mode responsibility source must remain separate from routes, runtime, schema, authorization checks, formulas, UI, and deployment.
ENFORCEMENT: Future implementation requests must route through owning source and require exact human approval for a defined implementation scope.

---

SECTION_ID: RELATIONSHIP_TO_B063
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- HOME_MODE_BOUNDARY

SOURCE_RELATIONSHIP:
ZPE-BUILD-063 remains the controlling source for Home product page identity, Home mode vocabulary, Active Home Context, and the rule that Manager Home and Admin Home are Home modes by default unless future ACTIVE source proves a separate page identity.

SOURCE_RELATIONSHIP:
B064 consumes B063 and defines one Home mode responsibility set: Home Operating Overview Mode.

SOURCE_RELATIONSHIP:
B064 does not create separate Admin Home, Manager Home, Agency Overview, Team Overview, Admin Dashboard, Manager Dashboard, or Team Dashboard page identities.

DOCTRINE:
Home Operating Overview Mode is a mode of the canonical Home page identity, not a new route or separate product page.

RULE_TYPE: INVARIANT
RULE_ID: B064_DOES_NOT_SPLIT_HOME_PAGE_IDENTITY
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- HOME_SURFACE_IDENTITY_BOUNDARY
STATEMENT: Admin, Manager, agency, and team operating overview needs must use one Home Operating Overview Mode page model under Home unless future ACTIVE source explicitly proves a separate page identity.
RATIONALE: B063 blocks premature Home page proliferation.
ENFORCEMENT: Treat Admin Home, Manager Home, Agency Overview, or Team Overview split claims as source gaps unless routed through B052, B063, and future owning source.

---

SECTION_ID: RELATIONSHIP_TO_B053
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_REP_MODE_INTERPRETATION_BOUNDARY
- REP_HOME_PAGE_DEFINITION

SOURCE_RELATIONSHIP:
ZPE-BUILD-053 remains the current source for Home: Rep Mode and is not superseded, narrowed, renamed, or invalidated by B064.

SOURCE_RELATIONSHIP:
B064 does not redefine Rep Home daily operating responsibilities, one-primary-focus interpretation, same-day quick activity entry placement, private planning display, pyramid/streak context, compact rep leaderboard snapshot, protected states, or rep-facing handoffs.

DEFAULT_RULE:
Rep users remain routed to Home: Rep Mode under B053/B063 unless future ACTIVE source changes Home mode routing.

RULE_TYPE: INVARIANT
RULE_ID: REP_MODE_REMAINS_B053
APPLIES_TO:
- HOME_REP_MODE_INTERPRETATION_BOUNDARY
- HOME_OPERATING_OVERVIEW_MODE
STATEMENT: B064 must not be used to move rep-facing Home mode responsibilities out of B053.
RATIONALE: Operating overview responsibility for admin/manager/custom contexts must not duplicate or override active Rep Home source.
ENFORCEMENT: Rep Home responsibility claims must cite B053 and B063, not B064.

---

SECTION_ID: RELATIONSHIP_TO_AUTH_004
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
- ROLE_CAPABILITY_SEPARATION

SOURCE_RELATIONSHIP:
ZPE-AUTH-004 owns role template, custom role, permission scope, permission dependency, permission catalog, and default-role starting profile vocabulary.

SOURCE_RELATIONSHIP:
B064 consumes AUTH-004 permission vocabulary for Home Operating Overview Mode visibility language, but B064 does not define authorization check implementation, role schema, permission schema, claims, ACLs, route guards, security rules, or runtime permission resolution.

SOURCE_RELATIONSHIP:
B064 requires AUTH-004 to preserve the difference between Manager assigned-team rep focus and Manager agency aggregate Home operating context.

DOCTRINE:
Home Operating Overview Mode visibility must be permission-source-compatible before implementation planning. Permission-source compatibility is source evidence only, not implementation approval.

RULE_TYPE: INVARIANT
RULE_ID: B064_CONSUMES_AUTH_004_WITHOUT_IMPLEMENTING_AUTH
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- AUTHORIZATION_REVIEW
STATEMENT: B064 may identify which permission-source concepts the mode consumes, but it does not define runtime authorization checks or grant access by itself.
RATIONALE: Home mode responsibility and authorization implementation are separate governance lanes.
ENFORCEMENT: Future implementation must route to authorization source and exact human approval before claims, route guards, permission checks, or security rules are created.

---

SECTION_ID: HOME_OPERATING_OVERVIEW_MODE_IDENTITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_OPERATING_OVERVIEW_MODE_PAGE_MODEL
- HOME_MODE_BOUNDARY

HOME_MODE:
MODE_ID: HOME_OPERATING_OVERVIEW_MODE
MODE_NAME: Home Operating Overview Mode
PAGE_IDENTITY: Home
MODE_CATEGORY: ADMIN_MANAGER_OPERATING_OVERVIEW
MODE_STATUS: SOURCE_DEFINED_RESPONSIBILITY_BOUNDARY

MODE_RULE:
Home Operating Overview Mode uses the same page model for Admin and Manager contexts.

MODE_RULE:
Admin and Manager operating overview differences are scope-expression and visibility-focus differences, not separate page identities.

MODE_RULE:
The mode may support future custom-role contexts only when future source and AUTH-004-compatible permissions define that custom role's operating overview scope.

MODE_RULE:
This mode is not a dashboard engine, report surface, export surface, competition engine, agency true-up workflow, team builder, data-quality review workflow, Household Detail review surface, schema boundary, route boundary, or implementation target by itself.

RULE_TYPE: REQUIREMENT
RULE_ID: ONE_OPERATING_OVERVIEW_MODE
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- HOME_SURFACE_IDENTITY_BOUNDARY
STATEMENT: There is one Home Operating Overview Mode for Admin, Manager, and future custom-role operating overview contexts.
RATIONALE: Admin and Manager need a shared operating page model with different source-defined scopes rather than duplicated page doctrine.
ENFORCEMENT: Claims that B064 creates separate Admin, Manager, Agency, or Team Home pages must be rejected unless future ACTIVE source supersedes this rule.

---

SECTION_ID: OPERATING_OVERVIEW_SCOPE_EXPRESSIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_MANAGER_HOME_OPERATING_OVERVIEW_BOUNDARY
- AGENCY_OPERATING_CONTEXT_BOUNDARY
- TEAM_FOCUS_LENS_BOUNDARY

SCOPE_EXPRESSION:
ROLE_CONTEXT: ADMIN
MODE_INTERPRETATION: Home Operating Overview Mode
AGENCY_CONTEXT: Agency/all-rep operating focus where source-defined authorization allows.
REP_SUMMARY_FOCUS: All reps where source-defined authorization allows.
DEFAULT_BOUNDARY: Admin is broad but not unrestricted.

SCOPE_EXPRESSION:
ROLE_CONTEXT: MANAGER
MODE_INTERPRETATION: Home Operating Overview Mode
AGENCY_CONTEXT: Agency operating context.
REP_SUMMARY_FOCUS: Assigned-team reps by default.
DEFAULT_BOUNDARY: Manager must not silently fall back to all reps if no assigned team is resolved.

SCOPE_EXPRESSION:
ROLE_CONTEXT: CUSTOM_ROLE
MODE_INTERPRETATION: Future Home Operating Overview Mode eligibility only when future source and AUTH-004-compatible custom-role permissions define the scope.
AGENCY_CONTEXT: Future source-defined.
REP_SUMMARY_FOCUS: Future source-defined.
DEFAULT_BOUNDARY: Custom role behavior is not inferred from Admin or Manager.

SCOPE_EXPRESSION:
ROLE_CONTEXT: REP
MODE_INTERPRETATION: Home: Rep Mode under B053/B063.
DEFAULT_BOUNDARY: Rep does not use Home Operating Overview Mode by default.

RULE_TYPE: INVARIANT
RULE_ID: MANAGER_NO_TEAM_DOES_NOT_FALL_BACK_TO_ALL_REPS
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- MANAGER_SCOPE
- ASSIGNED_TEAM
STATEMENT: If a Manager context lacks a source-defined assigned team, Manager rep summary focus must be unavailable, protected, or source-gap classified rather than silently falling back to all reps.
RATIONALE: Missing team assignment must not become hidden all-rep access.
ENFORCEMENT: Future source or implementation must preserve the no-fallback rule and route missing team assignment to authorization/team-assignment source.

---

SECTION_ID: OPERATING_OVERVIEW_AGENCY_AND_TEAM_CONTEXT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_OPERATING_CONTEXT_BOUNDARY
- TEAM_FOCUS_LENS_BOUNDARY

DOCTRINE:
Agency totals are shared operating context for Home Operating Overview Mode.

DOCTRINE:
Team scope is a focus lens, not a complete secrecy boundary.

AGENCY_CONTEXT_RULE:
Manager may see agency totals and universal weekly competition context where source-defined permissions allow, while Manager rep summary defaults to assigned-team reps only.

TEAM_FOCUS_RULE:
Assigned-team focus affects which reps appear in manager rep summary and team-scoped podium sections, but it does not erase agency-level context that source explicitly defines as shared operating context.

TEAM_FOCUS_RULE:
Team focus must not expand into all-rep row detail, all-rep reports, exports, individual rep detail, private planning visibility, activity amendment, or admin tools without separate source-defined authorization.

RULE_TYPE: INVARIANT
RULE_ID: TEAM_SCOPE_IS_FOCUS_LENS_NOT_COMPLETE_SECRECY
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- AGENCY_OPERATING_CONTEXT
- TEAM_FOCUS_LENS
STATEMENT: Team scope in Home Operating Overview Mode narrows manager rep-focus sections but does not make agency aggregate operating context completely secret from managers by default.
RATIONALE: The operating overview needs shared agency totals while still protecting detailed all-rep access.
ENFORCEMENT: Future source must distinguish agency aggregate context from all-rep detail and from assigned-team rep focus.

---

SECTION_ID: OPERATING_OVERVIEW_REQUIRED_SECTION_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_OPERATING_OVERVIEW_SECTION_RESPONSIBILITY
- REQUIRED_DISPLAY_INVENTORY

REQUIRED_SECTION:
SECTION_NAME: OPERATING_CONTEXT_HEADER
PURPOSE: Establish Home Operating Overview Mode context, active role/scope expression, agency operating context, support-period selection context, and protected state language where context cannot be resolved.
BOUNDARY: Does not define UI layout, route params, query state, labels, nav, resolver behavior, or implementation state.

REQUIRED_SECTION:
SECTION_NAME: PRIMARY_AGENCY_GOAL_PROGRESS
PURPOSE: Surface current-month or goal-period Sold Allstate Items agency progress before secondary support metrics.
BOUNDARY: Does not define formulas, aggregation math, goal mutation, or output truth.

REQUIRED_SECTION:
SECTION_NAME: SELECTED_PERIOD_SUPPORT_ACTIVITY
PURPOSE: Surface selected-period Quotes, Talk time, and Calls as support metrics.
BOUNDARY: Does not let support metrics outrank Sold Allstate Items goal progress.

REQUIRED_SECTION:
SECTION_NAME: OPERATING_PODIUMS
PURPOSE: Surface source-defined podium context for Sold Allstate Items focus and universal weekly competition context.
BOUNDARY: Does not define leaderboard ranking, scoring, tie behavior, eligibility, reset, or competition mechanics.

REQUIRED_SECTION:
SECTION_NAME: REP_SUMMARY_FOCUS
PURPOSE: Surface high-level rep summary rows according to Admin all-rep focus, Manager assigned-team focus, or future custom-role scope.
BOUNDARY: Does not create Rep Detail, reports, exports, private planning visibility, row-level activity review, Household Detail review, or all-rep fallback for managers.

---

SECTION_ID: PRIMARY_AGENCY_GOAL_PROGRESS_SECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIMARY_AGENCY_GOAL_PROGRESS_SECTION
- SOLD_ALLSTATE_ITEMS

DISPLAY_RESPONSIBILITY:
Home Operating Overview Mode must prioritize Sold Allstate Items agency goal progress before selected-period support metrics, podiums, and rep summary focus.

DISPLAY_VALUE_FAMILY:
- agency Sold Allstate Items current progress
- official agency Sold Allstate Items goal where source-defined
- agency goal progress percent where source-defined by computation/output source
- agency goal gap or surplus where source-defined by computation/output source
- items needed per remaining eligible workday where source-defined by computation/output source

PERIOD_RULE:
The primary agency goal progress section uses the current month or source-defined goal period. It is not changed by the support activity period selector.

SOURCE_ROUTING:
Sold Allstate Items metric meaning routes to ZPE-ACTIVITY-006.

SOURCE_ROUTING:
Official agency goal values and agency goal boundaries route to ZPE-GOALS-001.

SOURCE_ROUTING:
Goal progress, gap, surplus, pace, projection, and needed-per-day semantics route to ZPE-COMP-002 and ZPE-OUTPUT-002 before implementation.

NON_OWNERSHIP_RULE:
B064 does not define agency item aggregation math, goal target values, goal mutation, weighted workday math, rounding, projection algorithms, formula code, or authoritative derived state implementation.

AMENDMENT_HANDOFF:
B087_AGENCY_ACTUALS_AMENDMENT controls the separate compact read-only agency block on the current Home surface, including its bounded inventory, unavailable projections pending the agency numerator policy and Setup-only report editing. That compact block does not inherit this Operating Overview section's broader goal-progress display inventory or authorize another aggregate mode. Read B087_SETUP_SURFACE_AMENDMENT for its admitted-role and navigation boundary.

---

SECTION_ID: SELECTED_PERIOD_SUPPORT_ACTIVITY_SECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SELECTED_PERIOD_SUPPORT_ACTIVITY_SECTION
- SUPPORT_ACTIVITY_METRICS

SUPPORT_METRICS:
- POLICY_QUOTES displayed as Quotes
- TALK_TIME_MINUTES displayed as Talk time
- CALLS displayed as Calls

SUPPORT_PERIOD_SELECTOR:
ALLOWED_VALUES:
- Today
- Current week
- Current month
DEFAULT_VALUE: Current week

PERIOD_RULE:
The support activity period selector applies only to selected-period support activity metrics and selected-period support fields in the rep summary focus section.

SCOPE_RULE:
Selected-period support activity metrics in the selected-period support activity section are agency-level shared operating context by default for Admin and Manager where source-defined authorization allows.

SCOPE_RULE:
Selected-period support activity fields inside rep summary focus are scoped to rep summary focus and preserve the Manager assigned-team focus and no-all-rep-fallback rule.

PERIOD_RULE:
The support activity period selector must not change current-month or goal-period Sold Allstate Items goal progress, agency goal values, Allstate Items podium periods, official goals, or monthly households in rep summary.

PRIORITY_RULE:
Quotes, Talk time, and Calls are support metrics. They do not outrank Sold Allstate Items goal progress in Home Operating Overview Mode.

NON_OWNERSHIP_RULE:
B064 does not define activity capture, validation, official completion, metric aggregation, telephony integration, quote integration, dashboard formulas, filters, query state, UI controls, or implementation.

---

SECTION_ID: PODIUM_SECTION_RESPONSIBILITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PODIUM_SECTION_RESPONSIBILITY
- WEEKLY_COMPETITION_BOUNDARY

PODIUM_SECTION:
PODIUM_ID: SOLD_ALLSTATE_ITEMS_FOCUS_PODIUM
PURPOSE: Show a shallow top-three Sold Allstate Items podium for the current month or source-defined goal period within the current rep-summary focus scope.
ADMIN_SCOPE: All reps where source-defined authorization allows.
MANAGER_SCOPE: Assigned-team reps by default.
CUSTOM_ROLE_SCOPE: Future source-defined.
BOUNDARY: Does not define ranking formula, tie behavior, eligibility, leaderboard truth, competition scoring, compensation, or implementation.

PODIUM_SECTION:
PODIUM_ID: UNIVERSAL_WEEKLY_COMPETITION_PODIUM
PURPOSE: Show a shallow top-three current weekly competition podium as universal internal competition context where future leaderboard/competition source allows.
SCOPE: Universal internal competition context, not team-scoped by Manager focus.
AUDIENCE: All users may see this podium only where future leaderboard/Home source and authorization source allow.
BOUNDARY: Does not grant deeper all-rep operational access, all-rep rep detail, all-rep reports, exports, competition management, leaderboard scoring, ranking mechanics, compensation, or implementation.

WEEKLY_COMPETITION_RULE:
The universal weekly competition podium is context only. It is not a source-defined team view, not deeper all-rep operational visibility, and not a permission to inspect why another rep is ahead.

FUTURE_SOURCE_REQUIRED:
Weekly competition podium mechanics, scoring, eligibility, tie behavior, reset period, freshness, status, and official output behavior require future leaderboard/competition source before implementation.

---

SECTION_ID: REP_SUMMARY_FOCUS_SECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_SUMMARY_FOCUS_SECTION
- ADMIN_MANAGER_HOME_OPERATING_OVERVIEW_BOUNDARY

REP_SUMMARY_SCOPE_RULE:
Admin rep summary focus is all reps where source-defined authorization allows.

REP_SUMMARY_SCOPE_RULE:
Manager rep summary focus is assigned-team reps by default.

REP_SUMMARY_SCOPE_RULE:
Manager rep summary must not silently fall back to all reps if no assigned team is resolved.

REP_SUMMARY_SCOPE_RULE:
Custom-role rep summary focus is future source-defined.

MONTHLY_OR_GOAL_PERIOD_FIELDS:
- rep name
- official Sold Allstate Items goal where source-defined
- current Sold Allstate Items
- goal progress percent where source-defined by computation/output source
- projected monthly pace where source-defined by computation/output source
- items needed per remaining eligible workday where source-defined by computation/output source
- monthly households as TOTAL_HOUSEHOLDS_SOLD where source-defined

SELECTED_SUPPORT_PERIOD_FIELDS:
- Quotes
- Talk time
- Calls

HOUSEHOLD_RULE:
Monthly households may appear only in the rep summary focus section. Monthly households must not become a primary agency overview metric in Home Operating Overview Mode.

NON_OWNERSHIP_RULE:
Rep summary focus does not create Rep Detail, manager comparison analytics, reports, exports, Activity row review, Household Detail review, private planning visibility, or all-rep fallback behavior.

---

SECTION_ID: METRIC_PRIORITY_AND_EXCLUSION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_OPERATING_OVERVIEW_METRIC_HIERARCHY
- METRIC_EXCLUSION_BOUNDARY

PRIMARY_METRIC_RULE:
Sold Allstate Items goal progress is the primary operating overview priority.

SECONDARY_METRIC_RULE:
Quotes, Talk time, and Calls are selected-period support metrics.

TERTIARY_CONTEXT_RULE:
Podiums and rep summary focus support operating interpretation after primary goal progress and support metrics.

ALLOWED_MONTHLY_HOUSEHOLDS_RULE:
Monthly households may appear only as a rep summary field when source-defined. It must not appear as a primary agency overview card or primary agency context metric under B064.

EXCLUDED_FROM_B064:
- premium
- SOLD_ALLSTATE_PREMIUM
- SOLD_NON_ALLSTATE_PREMIUM
- Household Detail review
- Household Detail admin/month-end review
- data-quality workflow
- correction workflow
- report/export workflow
- agency true-up
- manual agency item override
- competition mechanics
- leaderboard scoring
- compensation or pay-plan interpretation

RULE_TYPE: INVARIANT
RULE_ID: PREMIUM_AND_HOUSEHOLD_DETAIL_REVIEW_EXCLUDED
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- METRIC_EXCLUSION_BOUNDARY
STATEMENT: Premium and Household Detail review are excluded from Home Operating Overview Mode responsibility.
RATIONALE: Premium and Household Detail review create adjacent compensation, reporting, privacy, and activity-review implications outside this source.
ENFORCEMENT: Route premium, Household Detail review, data-quality review, and month-end review behavior to future owning source before implementation claims.

---

SECTION_ID: VALUE_LEVEL_PROTECTED_STATE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_OPERATING_OVERVIEW_PROTECTED_STATE_BOUNDARY
- VALUE_LEVEL_PROTECTED_STATES

PROTECTED_VALUE_STATES:
- ZERO
- UNKNOWN
- UNAVAILABLE
- UNRESOLVED
- INELIGIBLE
- STALE
- NOT_ENTERED
- NOT_YET_UPDATED
- INVALIDATED
- RECALCULATION_PENDING
- NOT_COMPUTABLE
- PROTECTED
- NO_ASSIGNED_TEAM
- FUTURE_SOURCE_REQUIRED

PROTECTED_STATE_RULE:
Home Operating Overview Mode must preserve value-level protected states and must not collapse unknown, unavailable, unresolved, stale, invalidated, not computable, no assigned team, or future-source-required states into zero.

PROTECTED_STATE_RULE:
Protected states are value-level display safety states only under B064. They do not create a data-quality module, review queue, correction workflow, Household Detail review workflow, issue workflow, task system, alerting system, or admin remediation surface.

SAFE_LABEL_RULE:
Future product language may use simple safe labels such as `Unavailable`, `Not enough information`, `Not computable`, `No assigned team`, `Protected`, or `Future source required` when those labels preserve source meaning.

NON_WORKFLOW_RULE:
B064 does not define data-quality review, value dispute, correction, assignment, notification, or remediation behavior.

---

SECTION_ID: PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
- ROLE_CAPABILITY_SEPARATION

PERMISSION_CONSUMPTION:
B064 expects Home Operating Overview Mode source to consume AUTH-004 vocabulary where applicable, including:
- `VIEW_HOME_AGENCY_OVERVIEW`
- `VIEW_HOME_TEAM_OVERVIEW`
- `VIEW_HOME_LEADERBOARD_PREVIEW`
- `VIEW_AGENCY_DATA`
- `VIEW_AGENCY_OVERVIEW`
- `VIEW_AGENCY_ITEM_TOTAL`
- `VIEW_AGENCY_GOAL_PROGRESS`
- `VIEW_AGENCY_GOALS`
- `VIEW_AGENCY_REP_SUMMARY`
- `VIEW_REP_DATA`
- `VIEW_REP_OFFICIAL_GOALS`
- `VIEW_LEADERBOARD`
- `VIEW_LEADERBOARD_PREVIEW`

PERMISSION_RULE:
Manager agency aggregate Home context is limited to shared agency operating context. It does not grant all-rep row detail, all-rep reports, exports, Rep Detail, private planning visibility, Activity amendment, admin tools, agency true-up, or team builder authority.

PERMISSION_RULE:
Universal weekly competition preview visibility is placement or podium context only. It does not grant deeper all-rep operational visibility or competition mechanics.

PERMISSION_RULE:
Permission existence does not authorize implementation.

PERMISSION_RULE:
View permission does not grant edit, export, manage, amend, inspect, debug, or operator permission.

---

SECTION_ID: FUTURE_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SOURCE_GAPS
- NON_AUTHORIZATION_BOUNDARY

FUTURE_SOURCE_NEED:
Home mode resolution, default mode priority, ambiguous multi-mode behavior, custom-role Home behavior, switching, and persistence of mode context require future source before implementation.

FUTURE_SOURCE_NEED:
Future leaderboard/competition source must define weekly competition mechanics, scoring, eligibility, tie behavior, reset behavior, freshness, output trust, and visibility boundaries before weekly competition podium implementation.

FUTURE_SOURCE_NEED:
Computation and output source must define any exact goal progress, pace, projection, gap, surplus, needed-per-day, ranking, not-computable, freshness, or display suppression semantics before implementation.

FUTURE_SOURCE_NEED:
Team-builder/team-assignment source must define assigned-team resolution before Manager assigned-team focus can be implemented.

FUTURE_SOURCE_NEED:
Data/persistence source must define durable data needs, schema, provider, collections, fields, DTOs, APIs, indexes, and synchronization before implementation.

FUTURE_SOURCE_NEED:
Authorization implementation source must define runtime checks, claims, role/permission representations, route guards, fail-closed behavior, and security rules before implementation.

FUTURE_SOURCE_NEED:
Report/export source is required before any Home Operating Overview Mode report, export, snapshot, download, or distribution behavior is planned.

NON_AUTHORIZATION_RULE:
Future source needs are blocker classifications and routing guidance only. They are not implementation tasks, implementation plans, backlog approvals, or execution approval.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_BLOCKED_BEHAVIOR
- DRIFT_CONTROL

BLOCKED_BEHAVIOR:
- creating a Home route from B064
- creating an Admin Home route from B064
- creating a Manager Home route from B064
- creating an Agency Overview route from B064
- creating a Team Overview route from B064
- creating a durable page shell from B064
- modifying app runtime behavior from B064
- modifying frontend implementation from B064
- modifying backend implementation from B064
- defining Home mode resolver behavior from B064
- defining mode priority or fallback logic from B064
- defining schema, collections, fields, DTOs, APIs, server actions, indexes, or payloads from B064
- defining auth claims, role schema, permission schema, ACLs, route guards, security rules, or authorization checks from B064
- defining formulas, aggregation math, pace math, projection math, ranking math, or competition scoring from B064
- defining weekly competition mechanics from B064
- defining Household Detail review or data-quality workflow from B064
- defining premium display from B064
- defining reports, exports, snapshots, downloads, or distribution from B064
- defining compensation, bonus, payout, commission, or pay-plan truth from B064
- staging generated inventory from B064
- creating tests or implementation prompts from B064
- treating validation, workflow success, branch creation, commit creation, PR creation, source maturity, or source readiness as source approval, PR approval, merge approval, implementation planning approval, implementation execution approval, auto-approval, or auto-merge

HIGH_RISK_LANGUAGE_BLOCK:
- "B064 creates Admin Home."
- "B064 creates Manager Home."
- "B064 creates Agency Overview."
- "B064 creates Team Overview."
- "Manager has all-rep access by default."
- "No assigned team means show all reps."
- "Team scope makes agency totals secret."
- "Weekly competition podium grants all-rep access."
- "Home calculates the formulas."
- "Home defines leaderboard ranking."
- "Home defines Household Detail review."
- "Home includes premium."
- "B064 authorizes implementation."

ALLOWED_PRODUCT_LANGUAGE_EXAMPLES:
- "Home Operating Overview Mode"
- "agency operating context"
- "assigned-team focus"
- "team focus lens"
- "agency totals"
- "Sold Allstate Items goal progress"
- "support period"
- "Quotes"
- "Talk time"
- "Calls"
- "weekly competition podium"
- "rep summary focus"
- "source-only boundary"

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
B064 creation is valid only when the new source file and required routing/index/dependency-map updates are read back after editing.

VALIDATION_RULE:
B064 creation is valid only when changed-file containment excludes app/runtime/backend/frontend/schema/auth/security/deployment/package/config/dependency/generated/test/prompt artifacts.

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
- HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B064 exists as a source-only Home Operating Overview Mode responsibility boundary contract.
- B064 defines one Home Operating Overview Mode under the canonical Home page identity.
- B064 does not create separate Admin, Manager, Agency, or Team pages.
- B064 preserves B053/B063 as Home: Rep Mode source for reps.
- B064 defines Admin as agency/all-rep operating focus where source-defined authorization allows.
- B064 defines Manager as agency operating context plus assigned-team rep focus.
- B064 defines custom-role operating overview behavior as future source-defined.
- B064 defines agency totals as shared operating context.
- B064 defines team scope as a focus lens, not complete secrecy.
- B064 states Manager sees agency totals and universal weekly competition context where future source allows.
- B064 states Manager rep summary defaults to assigned-team reps only.
- B064 blocks Manager fallback to all reps when no assigned team is resolved.
- B064 prioritizes Sold Allstate Items goal progress before selected-period support metrics, podiums, and rep summary focus.
- B064 defines support metrics as Quotes, Talk time, and Calls.
- B064 defines support period selector values as Today, Current week, and Current month, with Current week as default.
- B064 states the support period selector does not affect current-month or goal-period metrics.
- B064 excludes premium.
- B064 excludes Household Detail review.
- B064 allows monthly households only in rep summary and not as a primary agency overview metric.
- B064 defines value-level unavailable/protected states without creating a data-quality or review workflow.
- B064 defines universal weekly competition podium as internal competition context, not team-scoped and not deeper all-rep operational access.
- B064 requires future leaderboard/competition source before weekly competition mechanics are implemented.
- B064 consumes AUTH-004 permission vocabulary without defining authorization implementation.
- B064 blocks formulas, computation implementation, schema, routes, UI, auth checks, security rules, reports, exports, generated inventory staging, tests, prompts, approval, merge, auto-approval, and auto-merge.
- B064 is routed through B000, REGISTRY-1, GRAPH-002, and narrowly aligned with AUTH-004 where permission vocabulary requires it.

VALIDATION_STATEMENT:
B064 is valid when future AI sessions can describe Home Operating Overview Mode for Admin, Manager, and future custom roles without splitting Home into separate pages, erasing Rep Home, turning team focus into total secrecy, granting Manager all-rep fallback, inventing formulas or weekly competition mechanics, importing Household Detail review, or treating source definition as implementation approval.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: HOME_OPERATING_OVERVIEW_MODE_FINAL_RULE
APPLIES_TO:
- HOME_OPERATING_OVERVIEW_MODE
- AI_RESPONSES
- FUTURE_WORK
STATEMENT: Home Operating Overview Mode is one source-defined Home mode for Admin, Manager, and future custom-role operating overview contexts; it preserves B053/B063 Home: Rep Mode for reps, treats agency totals as shared operating context, treats team scope as a focus lens, blocks Manager all-rep fallback when assigned-team resolution is missing, prioritizes Sold Allstate Items goal progress, restricts support metrics to Quotes, Talk time, and Calls, excludes premium and Household Detail review, and does not authorize route, shell, UI, schema, auth/security, formula, leaderboard/competition mechanics, report/export, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge work.
RATIONALE: Admin and Manager Home needs must become source-safe operating overview responsibilities without page proliferation, authorization drift, formula drift, or implementation leakage.
ENFORCEMENT: Future Home operating overview claims must route through B064 plus directly owning domain/source documents, and must stop before implementation unless future exact human approval and owning source authorize the defined scope.
