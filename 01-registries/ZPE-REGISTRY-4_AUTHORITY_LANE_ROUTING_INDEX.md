DOC_ID: ZPE-REGISTRY-4
DOC_TITLE: Authority Lane Routing Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.22
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-11-04
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- AUTHORITY_CONCEPT_ROUTING
- AUTHORIZATION_QUESTION_ROUTING
- SOURCE_AUTHORITY_SELECTION
- CROSS_DOMAIN_AUTHORITY_READING_ROUTES
- ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_CATALOG_ROUTING
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_ROUTING
- COMPETITION_LEADERBOARD_AUTHORITY_ROUTING
- AGENCY_SETUP_ADMIN_USER_PROVISIONING_AND_PROVIDER_BINDING_AUTHORITY_ROUTING

OWNS:
- AUTHORITY_LANE_ROUTE_INDEX
- AUTHORITY_QUESTION_PATTERN_FAMILIES
- AUTHORITY_ROUTE_MINIMUM_READING
- AUTHORITY_VERIFICATION_RULES
- AUTHORITY_NON_CONTROLLING_CONTEXT_RULES
- AUTHORITY_ROUTE_MAINTENANCE_RULES

DOES_NOT_OWN:
- WORK_TYPE_ROUTING_INDEX
- BEHAVIOR_TOPIC_ROUTING_INDEX
- SOURCE_CREATION_PROTOCOL_STEPS
- DOMAIN_ARCHITECTURE_CONTRACTS
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULES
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
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2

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
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 10-domains/time/ZPE-TIME-000_TIME_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.8

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- AUTHORITY_ROUTING
- AUTHORIZATION_ROUTING
- AUTHORITY_LANES
- ROLE_TEMPLATE
- CUSTOM_ROLE
- PERMISSION_CATALOG
- PERMISSION_DEPENDENCY
- AGENCY_ITEM_OVERRIDE
- OUTPUT_AUTHORITY
- COMPETITION
- LEADERBOARD
- HALL_OF_FAME
- AI_RETRIEVAL
- SOURCE_DISCOVERY
- DRIFT_CONTROL

---

SECTION_ID: AUTHORITY_LANE_ROUTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- AUTHORITY_CONCEPT_ROUTING

STATEMENT:
ZPE-REGISTRY-4 maps authority questions and authority concepts to controlling source documents, verifying vocabulary, supporting source families, and non-controlling context so AI systems can answer who can see, act, mutate, approve, execute workflow, calculate, synchronize, override, identify operational actors, attribute audit actors, control truth, or interpret roster/rep status without collapsing adjacent authority concepts.

DOCTRINE:
Authority questions must route through the controlling authority lane before answer, source change, build planning, or implementation work.

DOCTRINE:
Authority-lane routing distinguishes identity mapping, roster/rep status interpretation, visibility authorization, action authorization, mutation authority, workflow execution authority, role/scope, role-template/custom-role/permission-catalog boundaries, operational truth authority, computational authority, synchronization responsibility, authoritative-state lifecycle authority, and exception/override authority.

DOCTRINE:
Authority-lane routing does not replace work-type routing, behavior-topic routing, vocabulary source, domain indexes, or owning source documents.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_CLAIMS_REQUIRE_AUTHORITY_ROUTE
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AUTHORITY_ANALYSIS
- AI_RESPONSES
STATEMENT: AI systems must route authority questions through authority-lane routing or directly owning authority source before making authority claims.
RATIONALE: Authority concepts are adjacent and high-risk for semantic collapse.
ENFORCEMENT: If no authority route exists, name the missing route before giving any binding authority answer.

---

SECTION_ID: AUTHORITY_QUESTION_PATTERN_FAMILIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZATION_QUESTION_ROUTING

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_IS_THE_ACTOR
PATTERNS:
- who is this actor
- which user is this
- which rep does this user map to
- user to rep mapping
- actor attribution
- audit actor
- operational actor context
ROUTE_BY:
- identity mapping
- role and scope boundary
- affected workflow

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHAT_IS_ROSTER_REP_STATUS
PATTERNS:
- is this rep active
- is this rep inactive
- is this rep archived
- is this a test rep
- what roster status applies
- what rep status applies
- can this rep be deleted
- can this rep id be reused
- historical rep preservation
ROUTE_BY:
- roster/rep status source
- identity mapping when user-to-rep mapping affects interpretation
- authorization source when status is being confused with visibility or action authority
- truth source when status is being confused with authoritative-state validity or invalidation

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CAN_SEE
PATTERNS:
- who can see this
- who can view this
- why can this user see this
- visibility permission
ROUTE_BY:
- identity mapping when actor or rep identity is ambiguous
- visibility authorization
- role and scope boundary
- roster/rep status source when archived, inactive, or test status affects interpretation
- affected domain

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CAN_ACT
PATTERNS:
- who can edit this
- who can submit this
- who can approve this
- who can change this
- who can run this action
ROUTE_BY:
- identity mapping when actor or rep identity is ambiguous
- action authorization
- mutation authority
- workflow execution authority
- role and scope boundary
- roster/rep status source when archived, inactive, or test status affects interpretation
- affected workflow

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CONTROLS_TRUTH
PATTERNS:
- what is source of truth
- who controls official state
- what owns current truth
- which state should be trusted
ROUTE_BY:
- operational truth source
- authoritative-state lifecycle source
- vocabulary verification
- affected domain

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_OWNS_CALCULATION
PATTERNS:
- who owns this calculation
- what controls this total
- canonical calculation
- computational authority
ROUTE_BY:
- computation source
- upstream truth source
- output consumer

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_OWNS_SYNCHRONIZATION
PATTERNS:
- who controls sync
- what propagates this state
- why does downstream state wait
- who owns refresh or recalculation topology
ROUTE_BY:
- synchronization source
- truth source
- output source
- affected domain

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CAN_OVERRIDE_OR_DEVIATE
PATTERNS:
- who can override this
- exception authority
- temporary deviation
- emergency deviation
- bypass normal workflow
ROUTE_BY:
- identity mapping when actor or rep identity is ambiguous
- exception source
- action authorization source
- affected workflow source

QUESTION_PATTERN_FAMILY:
FAMILY_ID: AUTHORITY_CONCEPT_BOUNDARY
PATTERNS:
- difference between identity and authorization
- difference between actor and rep
- difference between status and authorization
- difference between roster status and validity
- difference between visibility and action
- role versus permission
- role template versus permission
- custom role permission set
- permission catalog
- permission dependency
- scoped permission
- mutation authority versus workflow execution
- official state versus visible state
- computational authority versus source authority
- authority lane
ROUTE_BY:
- vocabulary source
- affected authority source
- source-control current truth if conflict exists

---

SECTION_ID: AUTHORITY_LANE_ROUTES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTE_INDEX
- AUTHORITY_ROUTE_MINIMUM_READING

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_IDENTITY_AND_ACTOR_CONTEXT
AUTHORITY_LANE: IDENTITY_AND_ACTOR_CONTEXT
QUESTION_PATTERNS:
- who is this actor
- which user maps to this rep
- which rep owns this activity
- actor attribution
- audit actor attribution
- identity to authorization handoff
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects identity interpretation.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Identity mapping identifies operational actor context and rep mapping boundaries only. Do not infer roster/rep status, visibility authorization, action authorization, role/scope authority, mutation authority, workflow execution authority, schema design, claims design, security rules, or implementation behavior.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_ROSTER_REP_STATUS_INTERPRETATION
AUTHORITY_LANE: ROSTER_REP_STATUS_INTERPRETATION
QUESTION_PATTERNS:
- roster status
- rep status
- active rep
- inactive rep
- archived rep
- test rep
- historical rep preservation
- rep deletion
- rep id reuse
- roster/rep status transition
- roster/rep record
- rep record
- roster read model
- roster/rep read model
- roster/rep display projection
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
- WT_DATA_TRUTH_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md when roster/rep record, rep record, roster, read-model, conceptual attribute, identifier handoff, or future display projection interpretation is affected.
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when user-to-rep mapping, rep identity, acting user, or affected rep context affects status interpretation.
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when status is being interpreted as visibility eligibility.
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md when status is being interpreted as action eligibility, mutation authority, or workflow execution authority.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md when status is being interpreted as role or scope.
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md when status is being interpreted as authoritative-state validity, invalidation, restoration, or retirement.
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md when status transition effects on propagation, refresh, or recalculation topology are affected.
ANSWER_LIMIT:
Roster/rep status and record/read-model source controls lifecycle interpretation only. Do not infer visibility authorization, action authorization, role/scope authority, authoritative-state validity, authoritative-state invalidation, synchronization topology, recalculation mechanics, schema, payloads, APIs, UI state, auth claims, or implementation behavior from roster/rep status, record, or read-model source alone.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_VISIBILITY_AUTHORIZATION
AUTHORITY_LANE: VISIBILITY_AUTHORIZATION
QUESTION_PATTERNS:
- who can see this
- who can view this
- what data is visible to this role
- public board visibility
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, rep mapping, or identity handoff affects visibility interpretation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when archived, inactive, or test rep status affects visibility interpretation.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when permission catalog, default-role profile, custom-role inclusion, permission dependency, or permission scope vocabulary affects the visibility answer.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Visibility authorization permits seeing information only. Do not infer action, mutation, workflow execution, override authority, or roster/rep status behavior.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_ACTION_AUTHORIZATION
AUTHORITY_LANE: ACTION_AUTHORIZATION
QUESTION_PATTERNS:
- who can edit this
- who can approve this
- who can submit this
- who can perform this action
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, rep mapping, or identity handoff affects action interpretation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when archived, inactive, or test rep status affects action interpretation.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when permission catalog, default-role profile, custom-role inclusion, permission dependency, or permission scope vocabulary affects the action answer.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Action authorization is action-specific and target-specific. Do not infer global permission from one approved action or from roster/rep status.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_ROLE_AND_SCOPE
AUTHORITY_LANE: ROLE_SCOPE
QUESTION_PATTERNS:
- what does this role mean
- manager scope
- admin scope
- rep scope
- viewer scope
- role versus permission
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when user/rep mapping or actor attribution affects scope interpretation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects scope interpretation.
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when role-template, locked default role, custom role, permission catalog, permission dependency, or permission scope vocabulary is affected.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Role and scope classify operational context. They do not automatically grant visibility, action, mutation, workflow execution, override authority, or roster/rep status behavior.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_CATALOG
AUTHORITY_LANE: ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_CATALOG
QUESTION_PATTERNS:
- role template
- locked default role
- default role profile
- custom role
- custom permission set
- permission catalog
- permission scope vocabulary
- permission dependency
- direct user permission grants
- selected reps permission scope
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when visibility eligibility or visibility scope is affected.
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md when action eligibility, mutation authority, workflow execution authority, amendment authority, export authority, or manage authority is affected.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md when operational role/scope separation or role-scope interpretation is affected.
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, user-to-rep mapping, or role assignment interpretation is affected.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects role assignment or permission interpretation.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Role-template/custom-role/permission-catalog source defines source vocabulary and dependency boundaries only. Do not infer permission schema, role schema, direct user grants, claims, ACLs, security rules, route guards, UI, reports, exports, Activity amendment, agency true-up, implementation planning, or implementation execution from permission vocabulary.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_MUTATION_AND_WORKFLOW_EXECUTION_AUTHORITY
AUTHORITY_LANE: MUTATION_AND_WORKFLOW_EXECUTION
QUESTION_PATTERNS:
- who can change state
- who can submit workflow
- who can approve workflow
- who can complete workflow
- mutation authority
- workflow execution authority
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, rep mapping, or audit actor attribution affects workflow authority interpretation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects workflow authority interpretation.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when permission catalog, permission dependency, default-role profile, custom-role inclusion, or permission scope vocabulary affects workflow authority interpretation.
- relevant workflow source from domain index
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate mutation authority from workflow execution authority, official completion authority, and roster/rep status interpretation.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_AGENCY_SETUP_ADMIN_USER_PROVISIONING_AND_PROVIDER_BINDING
AUTHORITY_LANE: AGENCY_SETUP_ADMIN_USER_PROVISIONING_AND_PROVIDER_BINDING
QUESTION_PATTERNS:
- who can open Agency Setup
- who can create, edit, deactivate, or reactivate a user
- who can assign a locked role
- who can create or edit the conditional Rep Profile
- who authorizes automatic first-sign-in linking
- who authorizes and executes the bounded REP PENDING to ACTIVE onboarding transition
- why can the signing user not choose the linked user
- who can run the initial ADMIN bootstrap
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
- WT_WORKFLOW_REVIEW
- WT_IMPLEMENTATION_EXECUTION
READ_CONTROLLING_SOURCE:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
ANSWER_LIMIT:
B077 authorizes only explicit ADMIN permission-mapped Agency Setup actions, the `MANAGE_REP_STATUS` plus `VIEW_REP_PROFILE`-gated REP `PENDING` to `ACTIVE` onboarding transition, a server-system exact-one link transition prepared by an authorized ADMIN, and one local zero-existing-ADMIN bootstrap exception. Do not infer unrestricted ADMIN authority, signer link-management authority, any rep-lifecycle mutation beyond that exact onboarding transition, provider reassignment, public enrollment, custom permission behavior, schema authority outside the target, or implementation before human invocation.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_AGENCY_SETUP_GOALS_AND_ACTUALS_ADMIN_MUTATIONS
AUTHORITY_LANE: AGENCY_SETUP_GOALS_AND_ACTUALS
QUESTION_PATTERNS:
- who may assign positions and persistent individual monthly goals
- who may edit agency Allstate or VC item targets and dated actuals
- why does an admitted non-Rep Admin see only agency Home results
- who may correct an agency report and inspect audit history
- does a position or tracked Admin Rep context grant access
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
- WT_WORKFLOW_REVIEW
- WT_IMPLEMENTATION_EXECUTION
READ_CONTROLLING_SOURCE:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
ANSWER_LIMIT: Read existing B087 standard ADMIN management compatibility and its proposed Home/calendar extension with AUTH-004, B083 and B086. Agency Home results are a bounded read-only summary; Setup report writes retain existing permissions, agency scope and audited concurrency. A non-Rep Admin receives no fallback personal identity. Calendar Add/remove uses only B087's explicitly mapped existing own-Activity or same-agency Admin permissions after separate adoption, merge and bounded invocation. Preserve identity, entity, prerequisites, audit, versions and last-ADMIN safeguards; no custom grant, cross-agency, Leaderboard or live-data authority follows.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_OPERATIONAL_TRUTH_AUTHORITY
AUTHORITY_LANE: OPERATIONAL_TRUTH
QUESTION_PATTERNS:
- who controls truth
- what is operational source of truth
- what makes state official
- which state controls current truth
WORK_TYPE_ROUTE:
- WT_DATA_TRUTH_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status is being interpreted as operational truth, validity, or officiality.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
ANSWER_LIMIT:
Separate operational source of truth, official state, visible state, synchronized state, export-safe state, valid state, authoritative-state lifecycle, roster/rep status, and current source-document truth.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_COMPUTATIONAL_AUTHORITY
AUTHORITY_LANE: COMPUTATIONAL_AUTHORITY
QUESTION_PATTERNS:
- who owns this calculation
- canonical calculation
- derived state authority
- authoritative aggregation
WORK_TYPE_ROUTE:
- WT_COMPUTATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula semantics, derived metric calculation meaning, pace, projection, what-it-takes, needed-per-day, close-ratio, projected finish, projected gap, or projected surplus are the authority question.
READ_VERIFY_WITH:
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects derived interpretation but not calculation authority.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when shared output consumption, display eligibility, private planning output, or derived-value freshness labeling is affected.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Computational authority owns derived meaning. It does not replace upstream operational source of truth, roster/rep status interpretation, or shared output consumption authority.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_SHARED_DERIVED_OUTPUT_CONSUMPTION
AUTHORITY_LANE: SHARED_OUTPUTS
QUESTION_PATTERNS:
- what owns derived value shared output consumption
- who owns whether projected finish, projected gap, or projected surplus appears in shared output
- who controls shared consumption of pace, projection, what-it-takes, needed-per-day, close-ratio, or goal progress
- who controls whether private planning values are shared
WORK_TYPE_ROUTE:
- WT_BEHAVIOR_QUESTION
- WT_COMPUTATION_REVIEW
- WT_FRESHNESS_OR_SYNC_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when official activity-state shared output consumption or shared output scope separation is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula semantics or derived metric meanings are affected.
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when canonical derivative ownership, shared computation reuse, or authoritative aggregation is affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when official goals, target values, planning target privacy, or goal consumption eligibility are affected.
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md when private planning projection outputs or saved planning configuration behavior is affected.
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md when invalidation, supersession, or restoration affects derived output trust.
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when actor, role, scope, or shared visibility eligibility is affected.
ANSWER_LIMIT:
Output source controls the shared consumption boundary only. Formula semantics, goal authority, truth/freshness state, synchronization topology, authorization, UI topology, leaderboard ranking, compensation, schema, and implementation remain owned elsewhere or unresolved.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
AUTHORITY_LANE: SHARED_OUTPUTS_AND_OVERRIDE_AUTHORITY
QUESTION_PATTERNS:
- who owns Agency Allstate Item Override output authority
- who can set agency item override
- who can clear agency item override
- who can view agency item override history
- who controls whether agency Sold Allstate Items uses an override
- who controls caught-up override behavior
- who controls effective displayed agency Sold Allstate Items total
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
- WT_BEHAVIOR_QUESTION
- WT_EXCEPTION_OR_OVERRIDE_REVIEW
- WT_COMPUTATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when permission catalog vocabulary, default-role inclusion, scope compatibility, or permission dependency is affected.
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when viewing override context, history, or effective displayed output is affected.
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md when set, clear, mutation, workflow execution, override, or audit action authority is affected.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md when Admin, Manager, custom role, or scope interpretation is affected.
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when official activity-state shared output consumption or shared output scope separation is affected.
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md when derived goal progress, gap, pace, projection, or needed-per-day output consumption is affected.
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when Sold Allstate Items metric meaning or Allstate item classification is affected.
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when calculated agency total or derived-state authority is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula semantics or derived metric meanings are affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when official agency goals, current goal period, or agency goal consumption eligibility is affected.
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md when period or eligible workday semantics are affected.
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md when Home Operating Overview Mode agency progress responsibility is affected.
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md when Agency Setup entry-point visibility or non-ownership boundaries are affected.
ANSWER_LIMIT:
Separate Agency Allstate Item Override output authority, permission vocabulary, visibility authorization, action authorization, formula meaning, raw Activity truth, Home responsibility, Agency Setup entry-point placement, reports/exports, leaderboards/competition, compensation, schema, UI, and implementation approval.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_COMPETITION_LEADERBOARD_AND_HALL_OF_FAME_AUTHORITY
AUTHORITY_LANE: COMPETITION_LEADERBOARD_HALL_OF_FAME
QUESTION_PATTERNS:
- who can see competition standings
- who can view leaderboard
- who can view Hall of Fame
- who can manage competition setup
- who can finalize competition
- who can reopen or refinalize competition
- who can view competition audit
- who controls participant eligibility
- who controls competition scoring inputs
- who controls Home competition podium preview
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
- WT_BEHAVIOR_QUESTION
- WT_COMPUTATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md when permission vocabulary, default-role profile inclusion, custom-role inclusion, permission dependency, or scope compatibility is affected.
READ_VERIFY_WITH:
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when standings, podium, Hall of Fame, or metric-value visibility is affected.
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md when setup, manage, finalization, reopen, refinalization, audit, lifecycle, or mutation authority is affected.
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md when rep, manager, admin, viewer, role, or scope interpretation is affected.
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, participant identity, affected rep, or finalization actor attribution is affected.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when active, inactive, archived, deactivated, or test rep status affects participant eligibility or historical result preservation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md when roster/rep record or read-model boundaries affect participant display context.
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md when scoring input metric identity or business meaning is affected.
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md when period, weekly lock, or agency operating time semantics are affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when official goals, pyramid daily goals, eligible pyramid days, or weighted workdays are affected.
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md when private planning/projection values are being confused with competition inputs.
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md when derived-state authority or authoritative aggregation is affected.
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md when formula semantics or derived metric meanings are affected.
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md when Agency Allstate Item Override non-consumer boundaries or display precedence are being confused with competition authority.
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md when Home competition podium preview context is affected.
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md when Agency Setup non-ownership of competition setup is affected.
ANSWER_LIMIT:
Separate competition engine authority, leaderboard visibility, standings visibility, Home podium preview, Hall of Fame preservation, participant eligibility, scoring input authority, setup/manage/finalization action authority, permission vocabulary, Activity truth, Time periods, Goals, computation formulas, output consumption, Agency Allstate Item Override, reports/exports, compensation, schema, UI, security, route guards, and implementation approval.

ACTIVE_AMENDMENT_CONTEXT: 20-build-readiness/ZPE-BUILD-088_COMPETITION_SETUP_SCORING_AND_RESULTS_IMPLEMENTATION_SCOPE_AMENDMENT.md defines the adopted bounded competition capability mapping and contest-local Activity consumer after its approved activation merge. Current identity, agency, entity, lifecycle and role checks remain; no archived user is reauthorized, no disqualification or reward is inferred, and no live capability, custom grant, schema, runtime or deployment is authorized by this route. Preserve the unchanged resolved policies and require a separate bounded runtime invocation.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_SYNCHRONIZATION_AND_PROPAGATION_RESPONSIBILITY
AUTHORITY_LANE: SYNCHRONIZATION_TOPOLOGY
QUESTION_PATTERNS:
- who controls sync
- what propagates this state
- why does downstream state wait
- who owns refresh or recalculation topology
WORK_TYPE_ROUTE:
- WT_FRESHNESS_OR_SYNC_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status transition effects are being interpreted.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Synchronization and propagation do not create source truth, transfer authority, or define roster/rep status unless owning source explicitly says so.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_STATE_LIFECYCLE_AUTHORITY
AUTHORITY_LANE: AUTHORITATIVE_STATE_LIFECYCLE
QUESTION_PATTERNS:
- who can invalidate state
- who can restore state
- why is this superseded
- why is this retired
- authoritative-state lifecycle authority
WORK_TYPE_ROUTE:
- WT_DATA_TRUTH_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status is being confused with authoritative-state lifecycle semantics.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate invalidation, supersession, replacement, restoration, authoritative-state retirement, roster/rep status, and audit lineage.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_EXCEPTION_AND_OVERRIDE_AUTHORITY
AUTHORITY_LANE: EXCEPTION_GOVERNANCE
QUESTION_PATTERNS:
- who can override
- who can create exception
- who can bypass normal workflow
- who can approve temporary deviation
WORK_TYPE_ROUTE:
- WT_EXCEPTION_OR_OVERRIDE_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, rep mapping, or audit actor attribution affects exception/override interpretation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects exception/override interpretation.
- 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md when Agency Allstate Item Override output authority, display precedence, caught-up behavior, or effective displayed agency Sold Allstate Items total is affected.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Exception and override authority are bounded. They do not become baseline authority, unrestricted admin power, or roster/rep status ownership.


AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_TEMPORAL_MARKER_AND_WINDOW_ACTION_CONTEXT
AUTHORITY_LANE: TEMPORAL_MARKER_AND_WINDOW_ACTION_CONTEXT
QUESTION_PATTERNS:
- who can mark OOO
- who can remove OOO
- who can change OOO
- who can approve late entry
- who can enter after close
- who can reopen a closed date
- who can change close windows
- who can reset period-scoped state
- who can change calendar configuration
- who can override a holiday or workday
- who may add or remove a Rep projection working date
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
- WT_WORKFLOW_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md for the proposed explicit existing-permission mapping to durable Rep added-working-date intent after separate source adoption and merge.
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md for the exact OWN_REP and same-agency ADMIN action scopes and prerequisites.
- 10-domains/time/ZPE-TIME-000_TIME_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, rep mapping, or audit actor attribution affects temporal action interpretation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects historical temporal interpretation.
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md when late-entry, close-window, or effective-date activity workflow consequences are affected.
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md when goal-specific weighted workday use, eligible pyramid day logic, or period-goal behavior is affected.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Explain temporal classification separately from action authority. Time source defines calendar, OOO, close-window, late-entry-window, reset-boundary, and temporal handoff semantics. Authorization source controls who may act. Do not treat OOO as HR approval, PTO approval, payroll approval, attendance tracking, or manager approval. After separate adoption and merge, B087 explicitly maps own working-date/availability writes to EDIT_OWN_RECENT_ACTIVITY with VIEW_OWN_ACTIVITY and eligible selected-Rep writes to same-agency ADMIN AMEND_ACTIVITY with VIEW_REP_ACTIVITY; scoped reads require only the applicable VIEW right. Its proposed selected-month planning exception permits future calendar declarations, while retaining the own past-edit cutoff and current ADMIN target boundaries. Calendar intent and availability remain separate from Activity creation/amendment and require their own versioned audit. No Manager expansion, future Activity or implementation authority follows.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_GOAL_MUTATION_AND_PLANNING_TARGET_AUTHORITY
AUTHORITY_LANE: GOAL_MUTATION_AND_PLANNING_TARGET_AUTHORITY
QUESTION_PATTERNS:
- who can change official goals
- who can edit rep goals
- who can set baseline goals
- who can set period overrides
- who can change agency goals
- who can change pyramid goals
- can reps change their goals
- can reps change planning targets
- can managers change scoped rep goals
- can admins change agency goals
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md for its scoped per-user private scenario state, fixed-month individual daily-goal cutoff, and agency target/override-surface retirement after its adoption merge; existing goal and authorization owners remain controlling outside declared AMENDS scope.
READ_VERIFY_WITH:
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md when actor identity, rep mapping, or audit actor attribution affects goal authority interpretation.
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md when roster/rep status affects goal authority interpretation.
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md when planning target privacy or goal visibility affects the answer.
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Explain goal business authority separately from implementation authorization. Reps cannot change official goals. Reps can change only their private planning assumptions within B089's own-user scope after adoption. Managers' proposed personal Rep participation does not grant team goal editing. Admins retain same-agency individual Rep-goal and position authority; B089 retires new agency target mutations after adoption while retaining historical records. Do not infer goal mutation authority from visibility, route access, role name alone, or UI button visibility.
MIGRATION_NOTE:
App runtime, activity, output, authorization, truth, synchronization, computation, and exception paths are migrated current. Identity, lifecycle, and goals source are created current as retrieval-first source families.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_ADMIN_PERSONAL_REP_PARTICIPATION_CANDIDATE
QUESTION_PATTERNS:
- does an Admin's own Rep participation grant another Rep's data
- does losing personal eligibility remove valid Admin access
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
READ_VERIFY_WITH:
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
ANSWER_LIMIT: Apply ACTIVE B083 only within its declared B077/AUTH-004 amendment scope. The fixed OWN_REP profile requires explicit saved participation and exact current eligibility under one ADMIN role; it is not a custom direct grant, agency-scoped Activity, role union, another Rep's context or independent execution approval.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_PEOPLE_MANAGER_OWN_REP_SCOPED_AMENDMENT
AUTHORITY_LANE: USER_SETUP_AND_PERSONAL_REP_ELIGIBILITY
QUESTION_PATTERNS:
- may a Manager also be a Rep
- which own-Rep capabilities would a participating Manager receive
- who may edit hire date, access role or Rep participation on People
- does a failed optional Rep mapping remove base Manager admission
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
- WT_SOURCE_DOCUMENT_MODIFICATION
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-090_PEOPLE_PROFILE_AND_MANAGER_REP_SCOPED_SOURCE_CANDIDATE.md as scoped People/Manager source after its adoption merge
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md as scoped owner of per-user own-Rep planner privacy and persistence after its adoption merge, separate from B090's conditional Manager admission
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-091_PEOPLE_DIALOG_SAVE_AND_POSITION_TIMING_AMENDMENT.md as the scoped ACTIVE People dialog Save and person Position timing amendment after its approved reviewed adoption merge; current main remains controlling before that merge.
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
ANSWER_LIMIT: After the separately approved adoption merge, B090 controls exactly seven conditional OWN_REP capabilities for a participating Manager and ADMIN-only protected People edits, with no team or agency authority. B089 controls private saved-planning scope; B083 still controls unrelated Admin participation and last-effective-Admin protections. This provisional branch changes no current permission check or Manager workspace. Runtime authority remains separate.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_NO_HISTORY_ZPE_ACCOUNT_DELETION_CANDIDATE
AUTHORITY_LANE: USER_SETUP_DELETION_AND_HISTORY_PRESERVATION
QUESTION_PATTERNS:
- who could delete a no-history ZPE user and exclusive Rep
- why does operational or smoke history block permanent deletion
- what prevents concurrent Activity or old sessions from reviving a deleted account
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md as the ACTIVE scoped amendment
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md
ANSWER_LIMIT: MANAGE_USERS covers create/edit/deactivate only, and ACTIVE B084 keeps that meaning. B084 allows narrow, dependency-proven no-history ZPE deletion only through an owner-restricted maintenance command, with no app Delete UI or ordinary ADMIN endpoint authority, default-unset exact actor and scope pins, preserved actor/owner history, last-ADMIN protection, fresh-session cutoff and no Firebase/Google account deletion. Source adoption does not enable live deletion or establish an operator.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT
AUTHORITY_LANE: ACTIVITY_VISIBILITY_AND_AMENDMENT_AUTHORIZATION
QUESTION_PATTERNS:
- who may view another rep's Activity
- who may amend an older locked Activity row
- who may create an absent older Activity day for an eligible rep
- does selecting a rep give an Admin edit authority
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md as ACTIVE scoped amendment once merged to main
READ_VERIFY_WITH:
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md
ANSWER_LIMIT: Revised B086's same-agency ADMIN selected-rep read, existing-row amendment and expected-absent nonfuture day create are separate server-authorized boundaries once source is adopted and implementation is approved. An otherwise eligible ADMIN create has no extra historical cutoff; future dates remain blocked. B073's own-Rep personal path remains self-only. A role title, selector or visible row does not grant authority, and source status does not activate live permissions or authorize merge or deployment.

SCOPED_AMENDMENT_REFERENCE: 20-build-readiness/ZPE-BUILD-092_HOME_COMPLETED_WORKDAY_PROJECTION_AMENDMENT.md
SCOPED_AMENDMENT_LIMIT: After its approved reviewed adoption merge, B092 controls only Home personal Projected Finish using matching Activity/capacity dates through yesterday before the owner-confirmed 17:00 America/Chicago cutoff and through today at or after it, with floor-only whole-item display. Read B053, B087, B060, TIME-001 and COMP-002 first. Stats and all unlisted consumers retain current semantics. Current main controls before merge; source adoption grants no runtime merge, deployment or live-data authority.

SCOPED_AMENDMENT_REFERENCE: 20-build-readiness/ZPE-BUILD-093_HOME_REDESIGN_AND_ADMIN_OPERATING_OVERVIEW_AMENDMENT.md
SCOPED_AMENDMENT_LIMIT: After reviewed adoption merge, B093 controls Admin Home default and selected-Rep view only under existing same-agency authorization and private-planning exclusion. Read B053/B055/B063/B064, B089/B092, AUTH-004 and B086. It grants no new role, permission, write scope, runtime merge or deployment.

---
SECTION_ID: AUTHORITY_VERIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_VERIFICATION_RULES

VERIFY_WITH_RULE:
Use time source when an answer depends on operational calendar primitives, period keys, workday states, holidays, OOO markers, close windows, late-entry windows, reset boundaries, or temporal handoff boundaries.

VERIFY_WITH_RULE:
Use identity source when an answer depends on actor identity, user-to-rep mapping, operational actor context, audit actor attribution, or identity-to-authorization handoff.

VERIFY_WITH_RULE:
Use lifecycle source when an answer depends on roster status, rep status, active/inactive/archived/test interpretation, rep deletion, rep ID reuse, historical rep preservation, or roster/rep status transition interpretation.

VERIFY_WITH_RULE:
Use vocabulary source when an answer depends on authority term distinctions such as identity versus authorization, actor versus rep, roster/rep status versus authorization, roster/rep status versus authoritative-state validity, visibility authorization versus action authorization, role versus permission, mutation authority versus workflow execution authority, override authority versus exception governance, computational authority versus source authority, synchronization topology versus source authority, or truth validity versus visibility/freshness.

VERIFY_WITH_RULE:
Use ZPE-AUTH-004 when an authority answer depends on role templates, locked default roles, custom roles, custom permission sets, permission catalog vocabulary, permission scope vocabulary, permission dependencies, direct user permission grants, default role profiles, `SELECTED_REPS` exclusion, or future permission catalog update rules.

VERIFY_WITH_RULE:
Use ZPE-OUTPUT-003 when an authority answer depends on Agency Allstate Item Override output authority, agency Sold Allstate Items display precedence, effective displayed agency Sold Allstate Items total, caught-up/non-reactivation behavior, override provenance, approved consumers, non-consumers, or Agency Item Override permission vocabulary requirements.

VERIFY_WITH_RULE:
Use behavior-topic routing when the authority answer is part of a behavior explanation.

VERIFY_WITH_RULE:
Use source status doctrine when selecting current controlling source is unclear.

VERIFY_WITH_RULE:
Use workflow or domain source when authority depends on a specific workflow step, submission, approval, correction, completion, restoration, propagation, synchronization, computation, override, or roster/rep status transition.

RULE_TYPE: REQUIREMENT
RULE_ID: AUTHORITY_ROUTE_MUST_VERIFY_SEMANTIC_BOUNDARIES
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AI_RESPONSES
STATEMENT: Authority routes must verify adjacent semantic boundaries when those boundaries affect the answer.
RATIONALE: Authority drift often comes from treating related authority concepts as equivalent.
ENFORCEMENT: Use identity source, lifecycle source, vocabulary, behavior-topic, status, domain index, or workflow source as needed before answering.

---

SECTION_ID: AUTHORITY_NON_CONTROLLING_CONTEXT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_NON_CONTROLLING_CONTEXT_RULES

NON_CONTROLLING_FOR_AUTHORITY:
- role name alone
- UI button visibility
- route access
- authentication
- identity mapping alone
- roster/rep status alone
- visibility authorization alone
- temporal classification alone
- implementation observation
- prior chat memory
- generated inventory
- pending-migration path alone
- file title alone
- historical trace source

CONTEXT_RULE:
Non-controlling context may help identify the authority question but must not define authority.

CONTEXT_RULE:
A mapped user, mapped rep, visible button, hidden button, accessible page, visible data surface, ACTIVE rep status, INACTIVE rep status, ARCHIVED rep status, or TEST rep status does not prove authority unless controlling source defines that relationship.

CONTEXT_RULE:
Pending-migration paths remain usable for reading current content during migration but must not be treated as final retrieval-first placement.

CONTEXT_RULE:
Historical trace source may be used to audit migration history but must not be treated as current controlling authority source.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_CONTEXT_CANNOT_OVERRIDE_SOURCE
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AI_RESPONSES
STATEMENT: Authority context must not override controlling authority source.
RATIONALE: Authority must be source-controlled and bounded.
ENFORCEMENT: If observed authority behavior conflicts with source, classify as bug/drift investigation rather than rewriting authority in the answer.

---

SECTION_ID: AUTHORITY_ROUTE_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_ROUTE_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- a source change defines or changes authority behavior
- a source change moves an authority-controlling document
- a source change reclassifies an authority-controlling DOC_ID
- a source change creates or changes identity-to-authorization handoff behavior
- a source change creates or changes roster/rep status interpretation that affects authority routing
- a recurring authority question has no route
- authority source is migrated from old path to retrieval-first path
- vocabulary changes affect authority distinctions
- behavior-topic routing changes affect authority explanation
- workflow source changes authority-bearing workflow steps

DO_NOT_UPDATE_THIS_INDEX_FOR:
- wording edits that do not affect authority or route
- typo fixes
- implementation changes that do not affect source-controlled authority routes
- generated inventory changes

RULE_TYPE: REQUIREMENT
RULE_ID: AUTHORITY_ROUTE_UPDATES_REQUIRED_FOR_AUTHORITY_SOURCE_CHANGES
APPLIES_TO:
- AUTHORITY_LANE_ROUTING_INDEX
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Authority routes must be updated when authority-controlling source paths, DOC_IDs, ownership, semantics, or route requirements change.
RATIONALE: Authority routes are only useful when they point to current controlling source.
ENFORCEMENT: Treat stale authority routes as source-routing drift.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index defines authority-question pattern families.
- The index routes identity and actor context source through retrieval-first paths.
- The index routes roster/rep status interpretation source through retrieval-first paths.
- The index routes migrated visibility authorization source through retrieval-first paths.
- The index routes migrated action authorization source through retrieval-first paths.
- The index routes migrated role and scope source through retrieval-first paths.
- The index routes created role-template, custom-role, permission-scope, permission-dependency, and permission-catalog source through retrieval-first paths.
- The index routes mutation and workflow execution authority through migrated authorization source.
- The index routes Agency Setup ADMIN user provisioning, locked-role assignment, conditional Rep Profile mutation, verified first-sign-in provider binding, user-access deactivation/reactivation, and initial ADMIN bootstrap through B077 and owning authority source.
- The index routes migrated operational truth authority through retrieval-first paths.
- The index routes migrated computational authority through retrieval-first paths.
- The index routes shared derived output consumption authority through retrieval-first paths.
- The index routes competition, leaderboard, Home competition podium preview, Hall of Fame, participant eligibility, scoring input, setup, finalization, and audit authority through retrieval-first paths.
- The index routes migrated synchronization and propagation responsibility through retrieval-first paths.
- The index routes migrated authoritative-state lifecycle authority through retrieval-first paths.
- The index routes migrated exception and override authority through retrieval-first paths.
- The index routes temporal marker and window action context through time and authorization source.
- The index routes goals mutation and planning target authority through goals and authorization source.
- The index defines verification rules.
- The index defines non-controlling authority context.
- The index defines maintenance triggers.
- The index does not define domain behavior.
- The index does not authorize implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- AUTHORITY_CONCEPT_ROUTING

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_ROUTE_BEFORE_AUTHORITY_CLAIM
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AUTHORITY_ANALYSIS
- AI_RESPONSES
STATEMENT: AI systems must route authority questions through authority-lane routing or directly owning authority source before making authority claims.
RATIONALE: Authority claims become unreliable when based on role names, UI observations, visible controls, identity mappings, roster/rep statuses, or adjacent source.
ENFORCEMENT: If no route exists, name the missing authority route and use source-control limits before answering.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_ROUTE_DOES_NOT_REPLACE_OWNING_SOURCE
APPLIES_TO:
- AUTHORITY_LANE_ROUTING_INDEX
- AI_RESPONSES
STATEMENT: Authority-lane routes identify what to read; they do not replace the owning source documents.
RATIONALE: Routing must not become duplicate authority doctrine.
ENFORCEMENT: Binding authority explanations must rely on owning source documents after route selection.
