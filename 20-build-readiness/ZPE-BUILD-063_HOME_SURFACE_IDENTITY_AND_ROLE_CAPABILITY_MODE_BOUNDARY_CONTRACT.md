DOC_ID: ZPE-BUILD-063
DOC_TITLE: Home Surface Identity and Role/Capability Mode Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-06-25
LAST_UPDATED: 2026-10-27
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- HOME_MODE_BOUNDARY
- HOME_ROLE_CAPABILITY_MODE_BOUNDARY
- PRODUCT_PAGE_IDENTITY_VS_ROUTE_LABEL_BOUNDARY
- HOME_REP_MODE_INTERPRETATION_BOUNDARY
- HOME_MANAGER_ADMIN_MODE_FUTURE_SOURCE_BOUNDARY
- ACTIVE_HOME_CONTEXT_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B063_PURPOSE
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- RELATIONSHIP_TO_B052
- RELATIONSHIP_TO_B053
- RELATIONSHIP_TO_B062
- HOME_SURFACE_IDENTITY
- PAGE_IDENTITY_ROUTE_IDENTITY_DISPLAY_LABEL_BOUNDARY
- HOME_MODE_DEFINITION
- INITIAL_HOME_MODE_TAXONOMY
- ACTIVE_HOME_CONTEXT
- HOME_CONTEXT_LEGIBILITY_REQUIREMENT
- ROLE_CAPABILITY_SCOPE_SEPARATION
- DEFAULT_HOME_MODE_AND_RESOLUTION_BOUNDARY
- NAVIGATION_IMPLICATION_BOUNDARY
- FUTURE_SOURCE_NEEDS
- EXPLICIT_BLOCKED_BEHAVIOR
- HIGH_RISK_LANGUAGE_BLOCK
- ALLOWED_PRODUCT_LANGUAGE
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- B052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM
- B053_REP_HOME_DISPLAY_RESPONSIBILITIES
- B055_REP_HOME_FOCUS_INTERPRETATION
- B058_REP_STATS_PAGE_DEFINITION
- B059_GOALS_PAGE_DEFINITION
- B061_ACTIVITY_PAGE_DEFINITION
- B062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY
- MANAGER_HOME_MODE_DEFINITION
- ADMIN_HOME_MODE_DEFINITION
- HOME_MODE_RESOLVER_ALGORITHM
- HOME_MODE_PRIORITY_ORDER
- ROUTE_CREATION
- ROUTE_RENAME
- PAGE_SHELL_IMPLEMENTATION
- NAVIGATION_IMPLEMENTATION
- DISPLAY_LABEL_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- DATABASE_SCHEMA
- API_CONTRACTS
- DTO_DESIGN
- PAYLOAD_STRUCTURES
- AUTH_CLAIMS
- ROLE_SCHEMA
- PERMISSION_SCHEMA
- ACL_SCHEMA
- SECURITY_RULES
- ROUTE_GUARDS
- AUTHORIZATION_IMPLEMENTATION
- PERSISTENCE_IMPLEMENTATION
- ACTIVITY_WORKFLOW_BEHAVIOR
- GOAL_BEHAVIOR
- FORMULA_SEMANTICS
- DERIVED_METRIC_CALCULATION
- SHARED_OUTPUT_BEHAVIOR
- LEADERBOARD_RANKING
- COMPETITION_SCORING
- COMPENSATION_OR_PAY_PLAN_LOGIC
- REPORTS_OR_EXPORTS
- CRM_OR_ALLSTATE_INTEGRATION
- PRODUCTION_INGESTION
- GENERATED_ARTIFACTS
- TEST_IMPLEMENTATION
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION_APPROVAL
- SOURCE_PROMOTION_APPROVAL
- MERGE_APPROVAL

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
- ZPE-BUILD-062
- ZPE-AUTH-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-TIME-001
- ZPE-GOALS-001
- ZPE-GOALS-002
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
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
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
- ZPE-BUILD-083
- ZPE-BUILD-087

TAGS:
- BUILD_READINESS
- HOME_SURFACE
- HOME_MODE
- PRODUCT_PAGE_IDENTITY
- ROLE_CAPABILITY_SEPARATION
- PAGE_MODE_BOUNDARY
- SOURCE_ONLY
- NON_AUTHORIZATION
- RETRIEVAL_FIRST

---

SECTION_ID: B063_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- HOME_MODE_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-063 defines Home as the canonical product page identity and landing surface boundary while treating Rep Home, Manager Home, and Admin Home as source-defined Home modes by default unless future ACTIVE source proves a separate page identity is required.

GOALS:
- DEFINE_HOME_AS_CANONICAL_PRODUCT_PAGE_IDENTITY
- PRESERVE_B053_AS_CURRENT_REP_FACING_HOME_MODE_SOURCE
- INTERPRET_MANAGER_HOME_AND_ADMIN_HOME_AS_HOME_MODES_BY_DEFAULT
- SEPARATE_HOME_MODE_FROM_ROUTE_LABEL_AND_IMPLEMENTATION
- SEPARATE_ROLE_CAPABILITY_SCOPE_VISIBILITY_AND_ACTION_AUTHORITY
- PRESERVE_B062_ROLE_CAPABILITY_SEPARATION_PATTERN_FOR_HOME_CONTEXT
- PREVENT_PAGE_PROLIFERATION_WITHOUT_SOURCE_REVIEW
- PREVENT_IMPLEMENTATION_AUTHORIZATION_DRIFT

NON_GOALS:
- REWRITE_B052
- REWRITE_B053
- DEFINE_MANAGER_HOME_MODE
- DEFINE_ADMIN_HOME_MODE
- DEFINE_HOME_ROUTE
- DEFINE_HOME_NAVIGATION
- DEFINE_HOME_LAYOUT
- DEFINE_MODE_RESOLVER_ALGORITHM
- DEFINE_AUTHORIZATION_IMPLEMENTATION
- DEFINE_SCHEMA_OR_PERMISSION_STORAGE
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

SKELETON_CHECKPOINT:
This source was created as a build-readiness source document with DOC_ID ZPE-BUILD-063, target path `20-build-readiness/ZPE-BUILD-063_HOME_SURFACE_IDENTITY_AND_ROLE_CAPABILITY_MODE_BOUNDARY_CONTRACT.md`, target family `20-build-readiness`, status ACTIVE, LAST_APPROVED PENDING, routing impact to ZPE-BUILD-000, ZPE-REGISTRY-1, and ZPE-GRAPH-002, and it does not authorize runtime, app, schema, auth, security, generated artifact, test, implementation prompt, implementation planning, implementation execution, approval, merge, or auto-merge work.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

DOCTRINE:
B063 is source doctrine only.

DOCTRINE:
B063 does not authorize Home route creation, route rename, route redirects, page shell creation, app code, component code, navigation changes, labels, tabs, menus, role switchers, permission switchers, schema, auth claims, security rules, route guards, persistence, backend work, frontend work, generated artifact updates, tests, implementation prompts, implementation planning, implementation execution, approval, merge, or auto-merge.

DOCTRINE:
Workflow success, validation success, source maturity, or routing completeness remains evidence only and does not approve source promotion, implementation planning, implementation execution, branch approval, PR approval, or merge.

RULE_TYPE: INVARIANT
RULE_ID: B063_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- B063
- IMPLEMENTATION_CONTROL
STATEMENT: ZPE-BUILD-063 must not be treated as permission to create or modify runtime artifacts, route artifacts, schema artifacts, authorization artifacts, security artifacts, generated artifacts, tests, deployment files, or implementation plans.
RATIONALE: Home identity and Home mode doctrine must stay separate from implementation execution.
ENFORCEMENT: Future implementation requests must route through owning source and require exact human approval for the defined implementation scope.

---

SECTION_ID: RELATIONSHIP_TO_B052
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_ROUTING
- HOME_SURFACE_IDENTITY_BOUNDARY

SOURCE_RELATIONSHIP:
ZPE-BUILD-052 remains the controlling product surface build-order and page-definition program source.

SOURCE_RELATIONSHIP:
B052 candidate page entries for Rep Home, Manager Home, and Admin Home are now routed through B063 when the question is whether those labels are separate product page identities or modes of the Home surface.

SOURCE_RELATIONSHIP:
B063 does not replace B052 page-definition sequencing, page lifecycle states, candidate inventory discipline, page shell constraints, or product-surface non-authorization boundaries.

DOCTRINE:
Under B063, the default source interpretation is that Rep Home, Manager Home, and Admin Home are Home modes rather than separate page identities unless future ACTIVE source explicitly proves and routes a separate page identity.

RULE_TYPE: REQUIREMENT
RULE_ID: HOME_SPLIT_REQUIRES_SOURCE_REVIEW
APPLIES_TO:
- HOME_SURFACE_IDENTITY_BOUNDARY
- PAGE_DEFINITION_PROGRAM
STATEMENT: A future claim that Manager Home, Admin Home, or another Home-adjacent surface is a separate page identity must route through B052 and B063 and must identify the source-controlled reason a Home mode is insufficient.
RATIONALE: B052 warns against page proliferation and allows candidate surfaces to split, merge, rename, defer, reject, or replace through source-controlled review.
ENFORCEMENT: Treat unsourced Home page splitting as product-surface drift.

---

SECTION_ID: RELATIONSHIP_TO_B053
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_REP_MODE_INTERPRETATION_BOUNDARY
- REP_HOME_PAGE_DEFINITION_ROUTING

SOURCE_RELATIONSHIP:
ZPE-BUILD-053 remains ACTIVE and is not deleted, invalidated, superseded, renamed, or narrowed by B063.

SOURCE_RELATIONSHIP:
B053 remains the current owning source for the rep-facing Home responsibilities that B053 defines, including daily operating surface responsibilities, Sold Allstate Items pace anchor, same-day quick activity entry placement, pyramid/streak context, private planning context, compact leaderboard snapshot boundary, protected states, language rules, handoffs, future source needs, and non-authorization boundaries.

SOURCE_RELATIONSHIP:
B063 adds a higher-level page identity interpretation: after B063, B053 is also read as the current source for Home: Rep Mode.

SOURCE_RELATIONSHIP:
The label "Rep Home" may continue to appear in B053 and related source as the current rep-facing human-language identity for that mode. B063 does not require a source rewrite of B053 language.

DOCTRINE:
Home: Rep Mode consumes B053 for current rep-facing page responsibilities and must not redefine those responsibilities inside B063.

RULE_TYPE: INVARIANT
RULE_ID: B053_REMAINS_REP_HOME_SOURCE
APPLIES_TO:
- HOME_REP_MODE_INTERPRETATION_BOUNDARY
- REP_HOME_PAGE_DEFINITION
STATEMENT: B053 remains the current source for rep-facing Home mode responsibilities and is not superseded by B063.
RATIONALE: B063 clarifies page identity and mode taxonomy without duplicating active Rep Home display truth.
ENFORCEMENT: Future Home: Rep Mode claims must cite B053 for rep-facing page responsibilities and B063 for Home identity/mode boundary.

---

SECTION_ID: RELATIONSHIP_TO_B062
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_ROLE_CAPABILITY_MODE_BOUNDARY
- ROLE_CAPABILITY_SEPARATION

SOURCE_RELATIONSHIP:
B062 remains the controlling Activity permission overlay and amendment authority boundary source.

SOURCE_RELATIONSHIP:
B063 reuses B062's architecture pattern for Home identity: elevated or alternate operational context should be modeled as a capability/context overlay or Home mode by default rather than prematurely splitting a separate page identity.

SOURCE_RELATIONSHIP:
B063 does not move Activity permission overlay, Activity amendment authority, selected affected-rep Activity review, Household Detail elevated review, or Activity actor/affected-rep trace ownership into Home.

DOCTRINE:
The same separation B062 requires for Activity applies to Home context vocabulary: operational role, performance identity, elevated capability, visibility authorization, action authorization, and selected/affected rep context must remain separately governable.

RULE_TYPE: INVARIANT
RULE_ID: HOME_DOES_NOT_ABSORB_ACTIVITY_AUTHORITY
APPLIES_TO:
- HOME_SURFACE_IDENTITY_BOUNDARY
- ACTIVITY_PERMISSION_OVERLAY_BOUNDARY
STATEMENT: B063 must not be used to move Activity review, amendment authority, selected affected-rep Activity controls, Household Detail review, or Activity trace requirements into Home source ownership.
RATIONALE: B062 owns those Activity overlay boundaries.
ENFORCEMENT: Route Activity overlay claims to B062 and Activity/authorization source.

---

SECTION_ID: HOME_SURFACE_IDENTITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- PRODUCT_PAGE_IDENTITY_BOUNDARY

TERM:
TERM_ID: HOME
DEFINITION: The canonical ZPE product page identity for the primary operational landing surface, interpreted through source-defined Home modes and bounded by the actor's identity, role, scope, visibility authorization, action authorization, and active operational context.
BOUNDARY: Home is a product page identity and source-boundary concept, not a route, URL, file path, component name, navigation label, implementation shell, storage object, claims object, ACL, permission table, or resolver algorithm.

DOCTRINE:
Home is the canonical product page identity for the primary operating landing surface.

DOCTRINE:
Home may present different mode-specific responsibilities for different source-defined contexts without becoming multiple page identities by default.

DOCTRINE:
Home is not a marketing landing page, public homepage, authentication page, route guard, dashboard engine, report surface, admin console, or schema boundary.

DOCTRINE:
Home identity does not independently grant visibility, action authority, mutation authority, workflow execution authority, export authority, report authority, admin authority, or implementation authority.

RULE_TYPE: INVARIANT
RULE_ID: HOME_IS_PAGE_IDENTITY_NOT_ROUTE
APPLIES_TO:
- HOME_SURFACE_IDENTITY_BOUNDARY
- ROUTE_CREATION
STATEMENT: Home is a product page identity and must not be interpreted as a route, URL, file path, route alias, route redirect, component tree, nav item, tab, shell, or runtime object.
RATIONALE: Page identity source and implementation topology are separate concerns.
ENFORCEMENT: Future route or navigation work requires separately approved implementation source and exact human approval.

---

SECTION_ID: PAGE_IDENTITY_ROUTE_IDENTITY_DISPLAY_LABEL_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_PAGE_IDENTITY_VS_ROUTE_LABEL_BOUNDARY
- DRIFT_CONTROL

BOUNDARY_RULE:
Product page identity answers what product surface the source recognizes.

BOUNDARY_RULE:
Route identity answers how a future implementation locates a surface technically.

BOUNDARY_RULE:
Display label answers what text a future implementation shows to a user.

BOUNDARY_RULE:
Mode label answers which source-defined Home context is legible to a user, reviewer, or future source reader.

BOUNDARY_RULE:
B063 defines Home product page identity and Home mode boundaries only.

BOUNDARY_RULE:
B063 does not define route identity, route names, URL paths, redirect behavior, display labels, nav labels, tab labels, breadcrumbs, menu text, component names, or file names.

RULE_TYPE: REQUIREMENT
RULE_ID: PAGE_ROUTE_LABEL_SEPARATION_REQUIRED
APPLIES_TO:
- HOME_SURFACE_IDENTITY_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Future work must not treat Home page identity, Home route identity, Home display label, and Home mode label as the same source concern.
RATIONALE: Collapsing these concerns causes naming doctrine to smuggle implementation and UI decisions.
ENFORCEMENT: Route and label implementation claims require future source and exact implementation approval.

---

SECTION_ID: HOME_MODE_DEFINITION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_MODE_BOUNDARY
- HOME_ROLE_CAPABILITY_MODE_BOUNDARY

TERM:
TERM_ID: HOME_MODE
DEFINITION: A source-defined interpretation of the Home surface for a bounded operational context, role/scope relationship, visibility boundary, action boundary, and capability set.
BOUNDARY: A Home mode is not a route, page split, component, schema, role object, permission bundle, claims object, ACL, user setting, frontend state object, backend resolver, or implementation artifact.

DOCTRINE:
A Home mode may change Home composition, ordering, sections, cards, metrics, handoffs, protected-state wording, and mode-specific operational emphasis when owning source defines those responsibilities.

DOCTRINE:
A Home mode does not grant any authority by existing.

DOCTRINE:
A Home mode must consume directly owning source for page responsibilities, authorization, identity, lifecycle, activity, goals, computation, output, and time where those concerns affect what the mode may show or do.

DOCTRINE:
Different Home modes may share the Home product page identity without requiring identical layout, identical data, identical controls, identical action surfaces, or identical protected states.

RULE_TYPE: INVARIANT
RULE_ID: HOME_MODE_NOT_AUTHORITY
APPLIES_TO:
- HOME_MODE_BOUNDARY
- AUTHORIZATION_REVIEW
STATEMENT: Home mode classification does not independently grant visibility authorization, action authorization, mutation authority, workflow execution authority, export authority, report authority, admin authority, or implementation authority.
RATIONALE: Mode context and operational authority are separate architecture concepts.
ENFORCEMENT: Visibility and action claims must route to authorization source and any directly owning domain/page source.

---

SECTION_ID: INITIAL_HOME_MODE_TAXONOMY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_MODE_BOUNDARY
- HOME_MANAGER_ADMIN_MODE_FUTURE_SOURCE_BOUNDARY

HOME_MODE:
MODE_ID: HOME_REP_MODE
CURRENT_SOURCE: ZPE-BUILD-053
INTERPRETATION: The current rep-facing Home mode. B053 owns this mode's current rep-facing page responsibilities.
MODE_STATUS: CURRENT_ACTIVE_SOURCE_DEFINED

HOME_MODE:
MODE_ID: HOME_MANAGER_MODE
CURRENT_SOURCE: FUTURE_ACTIVE_SOURCE_REQUIRED
INTERPRETATION: A future possible Home mode for approved manager/supervisory operational context.
MODE_STATUS: FUTURE_SOURCE_GAP

HOME_MODE:
MODE_ID: HOME_ADMIN_OPERATOR_MODE
CURRENT_SOURCE: FUTURE_ACTIVE_SOURCE_REQUIRED
INTERPRETATION: A future possible Home mode for approved administrative/operator operational context.
MODE_STATUS: FUTURE_SOURCE_GAP

TAXONOMY_RULE:
The initial Home mode taxonomy is a source routing aid, not a product implementation requirement.

TAXONOMY_RULE:
Home Manager Mode and Home Admin Operator Mode are named future source gaps only; B063 does not define their responsibilities, visibility, actions, layout, metrics, workflows, or route behavior.

TAXONOMY_RULE:
Future Home modes may be added, split, merged, renamed, deferred, rejected, or replaced only through source-controlled review under B052 and B063.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_HOME_MODES_REQUIRE_ACTIVE_SOURCE
APPLIES_TO:
- HOME_MODE_BOUNDARY
- SOURCE_DOCUMENT_CREATION
STATEMENT: Manager, admin, support, viewer, delegated, diagnostic, or other Home modes require future ACTIVE owning source before they can be treated as defined product behavior.
RATIONALE: Mode names are useful for routing but must not become hidden product behavior.
ENFORCEMENT: Treat unsourced mode details as future source gaps.

---

SECTION_ID: ACTIVE_HOME_CONTEXT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVE_HOME_CONTEXT_BOUNDARY
- HOME_MODE_BOUNDARY

TERM:
TERM_ID: ACTIVE_HOME_CONTEXT
DEFINITION: The source-interpretable context that explains why the Home surface is being viewed in a particular mode, including actor identity, rep identity or affected rep context when applicable, operational role category, operational scope, visibility authorization, action authorization, and relevant capability context.
BOUNDARY: Active Home Context is source vocabulary only and is not a session object, route param, query param, local storage value, browser state, server state, schema, claim, ACL, role table, permission table, or resolver implementation.

CONTEXT_MAY_CONSIDER:
- acting user identity
- rep identity or user-to-rep mapping where applicable
- affected rep context where applicable
- operational role category
- operational scope
- approved visibility authorization
- approved action authorization
- active operational period or temporal context where applicable
- page-specific responsibilities from owning Home mode source
- protected state or freshness context from owning source

CONTEXT_RULE:
Active Home Context must remain explicit enough for future source review to distinguish own-rep Home use from manager, admin, delegated, diagnostic, or cross-rep Home use when that distinction affects visibility, actions, audit, output, or protected states.

CONTEXT_RULE:
Active Home Context does not define how a future implementation resolves, stores, switches, persists, displays, validates, audits, or secures that context.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVE_HOME_CONTEXT_NOT_IMPLEMENTATION_OBJECT
APPLIES_TO:
- ACTIVE_HOME_CONTEXT_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Active Home Context must not be interpreted as a frontend state object, backend resolver, session object, schema object, auth claim, ACL record, role table, permission table, route param, query param, or persistence design.
RATIONALE: Source vocabulary must not smuggle implementation representation.
ENFORCEMENT: Technical representation requires separate approved implementation source.

---

SECTION_ID: HOME_CONTEXT_LEGIBILITY_REQUIREMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVE_HOME_CONTEXT_BOUNDARY
- PRODUCT_LANGUAGE_BOUNDARY

DOCTRINE:
When a future Home mode exposes materially different data, actions, or operational scope, the mode context should be legible enough to prevent a user, reviewer, or operator from mistaking one operational context for another.

LEGIBILITY_RULE:
Home mode context may need future source-defined product language, source review notes, labels, headings, warnings, protected-state language, or audit context when the difference materially affects interpretation.

LEGIBILITY_RULE:
Legibility does not require B063 to define display labels, UI copy, badges, banners, tabs, switchers, breadcrumbs, route names, nav text, or layout.

LEGIBILITY_RULE:
Legibility must not be satisfied by hiding authority assumptions inside role titles, route names, or implementation state.

RULE_TYPE: REQUIREMENT
RULE_ID: MATERIAL_HOME_CONTEXT_DIFFERENCES_MUST_BE_LEGIBLE
APPLIES_TO:
- ACTIVE_HOME_CONTEXT_BOUNDARY
- PRODUCT_LANGUAGE_BOUNDARY
STATEMENT: Future Home mode source must make materially different Home contexts legible enough to prevent role, scope, visibility, action, or affected-rep ambiguity.
RATIONALE: Home is a primary operating surface; hidden context can create authorization, audit, and interpretation drift.
ENFORCEMENT: If Home context ambiguity affects authority or interpretation, route to B063, identity source, authorization source, and the directly owning mode/page source before implementation approval.

---

SECTION_ID: ROLE_CAPABILITY_SCOPE_SEPARATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROLE_CAPABILITY_SEPARATION
- HOME_ROLE_CAPABILITY_MODE_BOUNDARY

SEPARATION_RULE:
Operational role is not Home mode.

SEPARATION_RULE:
Home mode is not visibility authorization.

SEPARATION_RULE:
Home mode is not action authorization.

SEPARATION_RULE:
Operational scope is not visibility authorization.

SEPARATION_RULE:
Visibility authorization is not action authorization.

SEPARATION_RULE:
Display of a Home section is not authority to act on the data displayed.

SEPARATION_RULE:
Manager role, admin role, elevated capability, diagnostic context, support context, or delegated context must not become unrestricted Home authority.

SEPARATION_RULE:
Performance identity and elevated system capability must remain separately interpretable.

RULE_TYPE: INVARIANT
RULE_ID: HOME_ROLE_TITLE_NOT_AUTHORITY
APPLIES_TO:
- HOME_ROLE_CAPABILITY_MODE_BOUNDARY
- AUTHORIZATION_REVIEW
STATEMENT: Role title, page label, Home mode name, nav label, route name, display presence, or card presence must not be treated as proof of operational authority.
RATIONALE: Authorization source owns may-see and may-act boundaries.
ENFORCEMENT: Visibility and action authority require owning authorization source and directly owning domain/page source.

---

SECTION_ID: DEFAULT_HOME_MODE_AND_RESOLUTION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_MODE_BOUNDARY
- DEFAULT_HOME_MODE_BOUNDARY

DEFAULT_RULE:
For a normal own-rep operational context where identity and visibility allow, Home: Rep Mode is the current default source-defined Home mode and routes to B053.

DEFAULT_RULE:
B063 does not define how a future app determines default Home mode, resolves multiple possible modes, prioritizes modes, persists user preference, exposes switching, handles ambiguous mappings, or handles missing authorization.

DEFAULT_RULE:
Except for the exact B083 and B087 handoffs below, unlisted multi-mode users, delegated contexts, manager acting-on-own-rep contexts, diagnostic/support contexts and cross-rep contexts require future source before mode resolution can be treated as product behavior.

DEFAULT_RULE:
Ambiguous Home context must not default to elevated visibility, elevated action authority, cross-rep access, admin mode, manager mode, support mode, export/report access, or implementation behavior.

RULE_TYPE: INVARIANT
RULE_ID: AMBIGUOUS_HOME_CONTEXT_NOT_ELEVATED
APPLIES_TO:
- HOME_MODE_BOUNDARY
- AUTHORIZATION_REVIEW
STATEMENT: Ambiguous Home context must not default to elevated Home mode, broader visibility, cross-rep access, action authority, export authority, admin capability, manager capability, support capability, or implementation approval.
RATIONALE: Ambiguity in identity, role, scope, or capability can create unauthorized visibility or action drift.
ENFORCEMENT: Route ambiguity to identity source, authorization source, B063, and future mode-owning source before making authority or implementation claims.

AMENDMENT_HANDOFF:
B083 controls eligible ADMIN personal Rep participation. Read B087_SETUP_SURFACE_AMENDMENT and B087_AGENCY_ACTUALS_AMENDMENT for the narrow agency-only Home presentation and Home navigation available to a currently admitted valid ADMIN without personal Rep participation, alongside the authorized ADMIN and REP agency summary. The existing non-Rep ADMIN default landing remains Agency Setup. This agency presentation does not resolve a personal Rep identity or create another Home mode, cross-Rep personal context or Operating Overview implementation.

---

SECTION_ID: NAVIGATION_IMPLICATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- NAVIGATION_BOUNDARY

DOCTRINE:
Conceptually, a future product navigation system may point users to Home as the primary operating landing surface.

DOCTRINE:
B063 does not define whether Home is the root route, a redirect target, a sidebar item, a tab, a breadcrumb, a menu entry, a post-login destination, or a fallback page.

NAVIGATION_RULE:
Home identity may inform future source review for navigation, but B063 does not approve navigation implementation.

NAVIGATION_RULE:
Home mode naming must not force route proliferation.

NAVIGATION_RULE:
Home mode naming must not force a visible mode switcher, role switcher, persona switcher, tab set, dropdown, or segmented control.

RULE_TYPE: INVARIANT
RULE_ID: HOME_NAVIGATION_NOT_AUTHORIZED_BY_B063
APPLIES_TO:
- HOME_SURFACE_IDENTITY_BOUNDARY
- NAVIGATION_IMPLEMENTATION
STATEMENT: B063 does not authorize navigation, route, redirect, menu, label, tab, breadcrumb, or post-login destination implementation.
RATIONALE: Product identity doctrine and navigation implementation are separate concerns.
ENFORCEMENT: Future navigation work requires owning source and exact human implementation approval.

---

SECTION_ID: FUTURE_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SOURCE_GAPS
- HOME_MANAGER_ADMIN_MODE_FUTURE_SOURCE_BOUNDARY

FUTURE_SOURCE_NEEDED_FOR:
- Home Manager Mode responsibilities
- Home Admin Operator Mode responsibilities
- any separate Manager Home page identity
- any separate Admin Home page identity
- Home mode resolution rules
- Home mode priority behavior
- multi-mode user behavior
- Home context switching behavior
- manager/admin/support/delegated Home legibility requirements beyond B063
- Home route or navigation implementation
- Home display labels, headings, mode labels, or nav labels
- Home mode-specific data sources not already owned by B053
- Home mode-specific actions
- Home mode-specific authorization checks
- Home mode-specific audit and trace expectations
- Home mode-specific protected states
- shared output, report, export, leaderboard, competition, or compensation behavior from Home
- schema, auth, security, backend, frontend, persistence, generated, or deployment work

SOURCE_GAP_RULE:
Future Home source must identify whether it is defining a Home mode, amending an existing mode, proving a separate page identity, defining a page shell, defining navigation, or approving implementation.

SOURCE_GAP_RULE:
Future Manager Home or Admin Home source must preserve role/scope/permission separation from AUTH-003, visibility separation from AUTH-001, action separation from AUTH-002, identity handoff from IDENTITY-001, and relevant domain handoffs.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_HOME_SOURCE_MUST_CLASSIFY_OWNERSHIP
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- HOME_MODE_BOUNDARY
STATEMENT: Future Home-related source must classify whether it owns Home identity, Home mode responsibility, separate page identity, navigation, route/shell implementation, or another adjacent concern.
RATIONALE: Home is likely to attract role, routing, and dashboard ambiguity.
ENFORCEMENT: Unclassified Home-related source must be treated as incomplete under source-control doctrine.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_BLOCKED_BEHAVIOR
- IMPLEMENTATION_CONTROL

BLOCKED_BY_B063:
- creating a Home route
- renaming an existing route to Home
- redirecting root or post-login flows to Home
- creating route aliases for Rep Home, Manager Home, or Admin Home
- creating page shells
- creating app components
- changing navigation
- changing display labels
- adding role switchers
- adding mode switchers
- adding selected-rep controls
- adding manager/admin controls
- adding editable Home cards
- adding Home save behavior
- adding Home action buttons
- adding Home data fetches
- adding Home resolver logic
- adding Home mode priority logic
- adding schema
- adding auth claims
- adding role, permission, or ACL representations
- adding security rules
- adding route guards
- adding persistence
- adding backend APIs
- adding frontend state objects
- adding generated artifacts
- adding tests
- adding implementation prompts
- treating Home mode as authorization
- treating Home mode as implementation approval
- treating Manager Home as a separate page identity by default
- treating Admin Home as a separate page identity by default
- treating Admin Home as unrestricted superuser authority
- treating visible Home data as action authority
- treating route access as visibility authorization
- treating nav presence as operational authority

BLOCKED_LANGUAGE:
- "B063 authorizes the Home route."
- "B063 authorizes Manager Home implementation."
- "B063 authorizes Admin Home implementation."
- "Rep Home is deprecated by B063."
- "B053 is superseded by B063."
- "Manager Home is a separate page by default."
- "Admin Home is a separate page by default."
- "Admin mode means unrestricted access."
- "Role determines Home authority."
- "Home mode determines permission."
- "Visible on Home means editable."
- "Home can resolve mode from claims."
- "Home can implement route guards."
- "Home can add selected-rep controls."
- "Home can define manager/admin data access."

RULE_TYPE: INVARIANT
RULE_ID: B063_BLOCKS_HOME_IMPLEMENTATION_DRIFT
APPLIES_TO:
- EXPLICIT_BLOCKED_BEHAVIOR
- IMPLEMENTATION_CONTROL
STATEMENT: B063 does not authorize route, navigation, shell, component, resolver, schema, auth/security, generated artifact, test, or implementation prompt work; those surfaces remain blocked unless future owning source and exact human implementation approval exist.
RATIONALE: Home identity doctrine is intentionally source-only.
ENFORCEMENT: Treat blocked behavior as outside B063 authority.

---

SECTION_ID: HIGH_RISK_LANGUAGE_BLOCK
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- PRODUCT_LANGUAGE_BOUNDARY

ANTI_PATTERN:
Treating "Home" as a route path.

ANTI_PATTERN:
Treating "Home" as a component or page shell.

ANTI_PATTERN:
Treating "Rep Home" as deprecated.

ANTI_PATTERN:
Treating "Manager Home" as already defined product behavior.

ANTI_PATTERN:
Treating "Admin Home" as already defined product behavior.

ANTI_PATTERN:
Treating manager/admin Home wording as proof of separate page identity.

ANTI_PATTERN:
Treating Home mode as a permission bundle.

ANTI_PATTERN:
Treating Home mode as a claims object.

ANTI_PATTERN:
Treating Home mode as a schema object.

ANTI_PATTERN:
Treating Home mode as a route guard.

ANTI_PATTERN:
Treating Home mode as proof of visibility or action authority.

ANTI_PATTERN:
Treating a future Home surface as a dashboard engine that owns formulas, outputs, reports, exports, leaderboards, compensation, or competition.

---

SECTION_ID: ALLOWED_PRODUCT_LANGUAGE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_LANGUAGE_BOUNDARY
- HOME_MODE_BOUNDARY

ALLOWED_LANGUAGE:
- "Home is the canonical product page identity."
- "B053 remains the current source for Home: Rep Mode."
- "Rep Home remains the current human-facing source name for the rep-facing Home mode unless future ACTIVE source changes it."
- "Manager Home is a future Home mode source gap."
- "Admin Home is a future Home mode source gap."
- "Home mode does not grant authority."
- "Home mode is separate from role, scope, visibility authorization, and action authorization."
- "A separate Manager Home or Admin Home page identity would require future ACTIVE source."
- "B063 does not authorize implementation."

LANGUAGE_RULE:
Allowed product language must still defer implementation, route, nav, schema, auth, and security claims to future owning source and explicit human approval.

LANGUAGE_RULE:
Allowed product language must not be used to imply that B053 was superseded.

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
B063 validation may confirm source syntax, routing, read-back, registry updates, dependency map updates, and non-implementation containment.

VALIDATION_RULE:
B063 validation must not be treated as approval of Home doctrine, source promotion, branch approval, PR approval, implementation planning, implementation execution, or merge.

VALIDATION_RULE:
Human review remains required for source changes, source promotion, branch/PR approval, merge, and any later implementation planning or execution.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- HOME_MODE_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B063 exists as a source-only Home surface identity and role/capability mode boundary contract.
- B063 defines Home as the canonical product page identity and landing surface boundary.
- B063 preserves B053 as the current source for rep-facing Home responsibilities.
- B063 states that B053 is read as the current Home: Rep Mode source.
- B063 does not supersede, delete, invalidate, or rewrite B053.
- B063 routes B052 candidate Rep Home, Manager Home, and Admin Home treatment through Home mode review.
- B063 treats Manager Home and Admin Home as future Home mode source gaps by default.
- B063 requires future ACTIVE source before treating Manager Home or Admin Home as separate page identities.
- B063 separates Home mode from route identity, display label, navigation label, and implementation.
- B063 separates operational role, operational scope, Home mode, visibility authorization, action authorization, and elevated capability.
- B063 preserves B062's role/capability separation pattern without moving Activity overlay authority into Home.
- B063 defines Active Home Context as source vocabulary only.
- B063 does not authorize route, shell, app, schema, auth/security, generated artifact, test, implementation prompt, implementation planning, implementation execution, approval, merge, or auto-merge work.
- B063 identifies future source needs for Manager/Admin Home modes and mode resolution.
- B063 is routed through B000, REGISTRY-1, and GRAPH-002.

VALIDATION_STATEMENT:
B063 is valid when future AI sessions can discuss Home, Home: Rep Mode, future Manager/Admin Home modes, and Home role/capability context without proliferating pages prematurely, superseding B053, confusing modes with permissions, or treating source doctrine as implementation approval.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- HOME_SURFACE_IDENTITY_BOUNDARY
- HOME_MODE_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: HOME_IDENTITY_AND_MODE_BOUNDARY_FINAL_RULE
APPLIES_TO:
- HOME_SURFACE_IDENTITY_BOUNDARY
- HOME_MODE_BOUNDARY
- AI_RESPONSES
STATEMENT: Home is the canonical ZPE product page identity; Rep Home is preserved through B053 as the current Home: Rep Mode; Manager Home, Admin Home, and other Home-adjacent labels are Home modes by default unless future ACTIVE source explicitly proves a separate page identity; and Home identity or mode language does not grant route, implementation, visibility, action, schema, auth/security, permission, report/export, generated artifact, test, prompt, approval, merge, or execution authority.
RATIONALE: A primary product surface needs stable identity without hidden page proliferation or authorization drift.
ENFORCEMENT: Route Home responsibility claims through B063 plus directly owning page/domain source, and stop before implementation unless future exact human approval and owning source authorize the defined scope.
