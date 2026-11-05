DOC_ID: ZPE-BUILD-077
DOC_TITLE: Agency Setup Unified User Setup and First-Sign-In Implementation Authorization Contract
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.8
CREATED_DATE: 2026-07-14
LAST_UPDATED: 2026-11-05
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_SETUP_UNIFIED_USER_SETUP_CHANGE
- AGENCY_SETUP_FIRST_SIGN_IN_LINKING_IMPLEMENTATION_AUTHORIZATION
- ADMIN_AGENCY_SETUP_RUNTIME_AUTHORITY_BOUNDARY
- AGENCY_CONTEXT_AND_SERVER_SCOPE_BOUNDARY
- OPTIONAL_REP_PROFILE_AND_CURRENT_REP_MAPPING_BOUNDARY
- AGENCY_SETUP_SAVED_OPERATIONAL_STATE_MODEL
- AGENCY_SETUP_UNIFIED_SAVE_CONSISTENCY_BOUNDARY
- USER_ACCESS_DEACTIVATION_AND_HISTORICAL_PRESERVATION
- INITIAL_ADMIN_BOOTSTRAP_BOUNDARY
- MINIMAL_AGENCY_SETUP_AUDIT_BOUNDARY
- B077_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
- SOURCE_ONLY_CHANGE_PR_CONTAINMENT

OWNS:
- B077_PURPOSE_AND_SOURCE_ROUTING
- B065_B066_AMENDMENT_CONTROL
- DESIGN_EVIDENCE_INTERPRETATION_BOUNDARY
- IMPLEMENTATION_TARGET_AND_STATE
- UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
- VISIBLE_INTERACTION_AND_VALIDATION_CONTRACT
- UNIFIED_USER_SETUP_CONTRACT
- AGENCY_CONTEXT_AND_SERVER_SCOPE_BOUNDARY
- LOCKED_ROLE_TEMPLATE_AND_RUNTIME_SCOPE
- AGENCY_SETUP_PERMISSION_MAPPING_AND_SERVER_AUTHORITY
- OPTIONAL_REP_PROFILE_AND_CURRENT_REP_MAPPING_BOUNDARY
- VERIFIED_FIRST_SIGN_IN_LINKING
- EXISTING_PR_240_AUTH_FOUNDATION_COMPATIBILITY
- SAVED_OPERATIONAL_STATE_MODEL
- AGENCY_SETUP_TRUTH_AND_PROPAGATION_BOUNDARY
- UNIFIED_SAVE_AND_OFFICIAL_COMPLETION_BOUNDARY
- DEACTIVATION_REACTIVATION_AND_HISTORICAL_PRESERVATION
- INITIAL_ADMIN_BOOTSTRAP
- MINIMAL_SETUP_AUDIT
- EXPLICIT_IMPLEMENTATION_EXCLUSIONS
- SOURCE_PR_CONTAINMENT
- B077_VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- BROAD_AUTHENTICATION_OR_SESSION_DOCTRINE
- NON_GOOGLE_IDENTITY_PROVIDER_BEHAVIOR
- PUBLIC_SELF_ENROLLMENT
- GENERAL_USER_ACCOUNT_LIFECYCLE_OUTSIDE_THIS_TRANCHE
- GENERAL_REP_LIFECYCLE_TRANSITION_AUTHORITY
- REP_IDENTITY_REASSIGNMENT
- PROVIDER_IDENTITY_REASSIGNMENT
- LINKED_ACCOUNT_EMAIL_REPLACEMENT_WORKFLOW
- UNLINK_OR_RELINK_WORKFLOW
- CUSTOM_ROLES
- CUSTOM_PERMISSION_EDITOR
- DIRECT_USER_PERMISSION_GRANTS
- PERMISSION_OVERRIDE_OR_INHERITANCE_EDITING
- PRODUCING_MANAGER_OR_DUAL_ROLE_BEHAVIOR
- MANAGER_ASSIGNED_TEAM_RUNTIME_IMPLEMENTATION
- VIEWER_AGENCY_RUNTIME_IMPLEMENTATION
- FULL_TEAMS_MANAGEMENT
- GOAL_PROFILE_ADMINISTRATION
- OFFICIAL_GOAL_EDITING
- COMPETITION_SETUP
- LEADERBOARD_PRODUCTION_CONSUMPTION
- OPERATING_OVERVIEW_PRODUCTION_IMPLEMENTATION
- REPORTS
- EXPORTS
- COMPENSATION
- CRM_INTEGRATION
- ALLSTATE_INTEGRATION
- BRANDING_SETTINGS
- NOTIFICATION_SETTINGS
- INTEGRATION_SETTINGS
- USER_IMPERSONATION
- BULK_ONBOARDING_OR_BULK_EDITING
- EMAILED_INVITATION_DELIVERY
- BROAD_AUDIT_PLATFORM
- AUDIT_BROWSER
- BROAD_RUNTIME_MIGRATION_OR_CUTOVER_PLATFORM
- MULTI_AGENCY_BOOTSTRAP_OR_TENANCY_REDEFINITION
- DIRECT_BROWSER_FIRESTORE_ACCESS
- BROAD_FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- BROAD_DEPLOYMENT_PLANNING
- LOCAL_ACTIVITY_PERSISTENCE_REMOVAL
- ACTIVITY_FORMULA_CHANGES
- DOWNSTREAM_ACTIVITY_CONSUMER_CHANGES
- OTHER_PRODUCT_HANDOFF_PAGE_IMPLEMENTATION
- CURRENT_SOURCE_PR_RUNTIME_IMPLEMENTATION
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
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-REGISTRY-5
- ZPE-GRAPH-1
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-052
- ZPE-BUILD-063
- ZPE-BUILD-064
- ZPE-BUILD-065
- ZPE-BUILD-066
- ZPE-BUILD-072
- ZPE-BUILD-073
- ZPE-BUILD-074
- ZPE-BUILD-075
- ZPE-BUILD-076
- ZPE-APP-001
- ZPE-APP-002
- ZPE-IDENTITY-001
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-005
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-VOCAB-2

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
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-063_HOME_SURFACE_IDENTITY_AND_ROLE_CAPABILITY_MODE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-074_FIRESTORE_ACTIVITY_TRUTH_VERIFICATION_EVIDENCE.md
- 20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-076_ACTIVITY_TRUTH_LIVE_WRITE_READBACK_EVIDENCE.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-083
- ZPE-BUILD-084
- ZPE-BUILD-086
- ZPE-BUILD-090
- ZPE-BUILD-091

TAGS:
- BUILD_READINESS
- CHANGE
- SCOPED_AMENDMENT
- IMPLEMENTATION_GATE
- AGENCY_SETUP
- UNIFIED_USER_SETUP
- ADMIN
- LOCKED_ROLES
- REP_PROFILE
- GOOGLE_FIRST_SIGN_IN
- PROVIDER_BINDING
- VERIFIED_EMAIL
- FIRESTORE_TRANSACTION
- DEACTIVATION
- BOOTSTRAP
- AUDIT
- COMPATIBILITY
- FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
- SOURCE_ONLY_PR
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B077_PURPOSE_AND_SOURCE_ROUTING
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- AGENCY_SETUP_UNIFIED_USER_SETUP_CHANGE
- AGENCY_SETUP_IMPLEMENTATION_GATE
- SOURCE_CHANGE_ROUTING

STATEMENT:
ZPE-BUILD-077 creates a scoped change to ZPE-BUILD-065 and ZPE-BUILD-066 and authorizes one future human-invoked implementation tranche for an ADMIN-only unified Agency Setup workspace, verified Google first-sign-in automatic linking, locked initial roles, conditional Rep Profile setup, one-save consistency, access deactivation, initial ADMIN bootstrap, and minimal setup audit.

WORK_TYPE_CLASSIFICATION: SOURCE_DOCUMENT_CREATION
PRIMARY_SOURCE_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
SECONDARY_SOURCE_CHANGE_EFFECTS:
- IMPLEMENTATION_GATE_CHANGE
- SOURCE_DOCUMENT_MODIFICATION
- INDEX_ROUTE_MAP_UPDATE
TARGET_PATH: 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
DOC_ID_FAMILY: ZPE-BUILD
DOC_ID_SELECTION: ZPE-BUILD-077_IS_UNUSED_AND_FOLLOWS_HIGHEST_ASSIGNED_ZPE_BUILD_076
DOC_ID_ROUTING_CONFIDENCE: TREE_AND_METADATA_DERIVED
SOURCE_ROUTING_CONFIDENCE: HIGH

SKELETON_CHECKPOINT:
SKELETON_PRIMARY_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
SKELETON_SECONDARY_EFFECTS:
- IMPLEMENTATION_GATE_CHANGE
- SOURCE_DOCUMENT_MODIFICATION
- INDEX_ROUTE_MAP_UPDATE
SKELETON_DOC_ID: ZPE-BUILD-077
SKELETON_DOC_TITLE: Agency Setup Unified User Setup and First-Sign-In Implementation Authorization Contract
SKELETON_DOC_TYPE: CHANGE
SKELETON_STATUS: ACTIVE
SKELETON_TARGET_PATH: 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
SKELETON_SOURCE_FAMILY: 20-build-readiness
SKELETON_AMENDS:
- ZPE-BUILD-065
- ZPE-BUILD-066
SKELETON_PRIMARY_SCOPE:
- AGENCY_SETUP_UNIFIED_USER_SETUP_CHANGE
- AGENCY_SETUP_FIRST_SIGN_IN_LINKING_IMPLEMENTATION_AUTHORIZATION
- FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
- SOURCE_ONLY_CHANGE_PR_CONTAINMENT
SKELETON_OWNS:
- unified ADMIN user-setup product boundary
- locked initial roles and conditional Rep Profile boundary
- exact-one verified first-sign-in binding
- saved-state, unified-save, deactivation, bootstrap, and minimal-audit acceptance
- PR #240 authentication-foundation compatibility
SKELETON_DOES_NOT_OWN:
- broad authentication or identity-provider redesign
- custom roles, direct grants, permission overrides, producing-manager, Teams, Goals, Competition, reports, integrations, or unrelated product surfaces
- broad schema, migration, audit, deployment, or runtime work in this source PR
SKELETON_DEPENDENCIES:
- source-control foundation and Registries 1 through 5
- Graph 1 and Graph 002
- B000, B001, B002, B052, B063 through B066, and B072 through B076
- APP, IDENTITY, AUTH, LIFECYCLE, ACTIVITY, TRUTH, and vocabulary owning source listed in DEPENDS_ON
SKELETON_MAJOR_SECTIONS:
- B077_PURPOSE_AND_SOURCE_ROUTING
- B065_B066_AMENDMENT_CONTROL
- DESIGN_EVIDENCE_INTERPRETATION_BOUNDARY
- IMPLEMENTATION_TARGET_AND_STATE
- UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
- VISIBLE_INTERACTION_AND_VALIDATION_CONTRACT
- UNIFIED_USER_SETUP_CONTRACT
- AGENCY_CONTEXT_AND_SERVER_SCOPE_BOUNDARY
- LOCKED_ROLE_TEMPLATE_AND_RUNTIME_SCOPE
- AGENCY_SETUP_PERMISSION_MAPPING_AND_SERVER_AUTHORITY
- OPTIONAL_REP_PROFILE_AND_CURRENT_REP_MAPPING_BOUNDARY
- VERIFIED_FIRST_SIGN_IN_LINKING
- EXISTING_PR_240_AUTH_FOUNDATION_COMPATIBILITY
- SAVED_OPERATIONAL_STATE_MODEL
- AGENCY_SETUP_TRUTH_AND_PROPAGATION_BOUNDARY
- UNIFIED_SAVE_AND_OFFICIAL_COMPLETION_BOUNDARY
- DEACTIVATION_REACTIVATION_AND_HISTORICAL_PRESERVATION
- INITIAL_ADMIN_BOOTSTRAP
- MINIMAL_SETUP_AUDIT
- EXPLICIT_IMPLEMENTATION_EXCLUSIONS
- SOURCE_PR_CONTAINMENT
- B077_VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE
SKELETON_IMPLEMENTATION_TARGET: AUGUST_MVP_AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_TRANCHE
SKELETON_IMPLEMENTATION_STATE: AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY_AFTER_HUMAN_REVIEWED_MERGE
SKELETON_REQUIRED_ROUTE_UPDATES:
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-GRAPH-002
SKELETON_ALLOWED_SOURCE_PR_FILES:
- B077 plus B065, B066, B000, B002, Registries 1 through 4, and Graph 002
SKELETON_BLOCKED_SOURCE_PR_FILES:
- app, environment, package, generated-inventory, runtime-test, Firestore-rule, schema, deployment, screenshot, and external-handoff artifacts

GOALS:
- REPLACE_THE_REP_CENTRIC_SETUP_PRODUCT_ABSTRACTION_WITH_ONE_UNIFIED_USER_SETUP
- AUTHORIZE_ADMIN_ONLY_AGENCY_SETUP_RUNTIME_ACCESS_AND_MUTATION
- AUTHORIZE_EXACT_ONE_VERIFIED_GOOGLE_FIRST_SIGN_IN_BINDING
- PRESERVE_USER_REP_PROVIDER_ROLE_PERMISSION_AND_LIFECYCLE_SEPARATION
- AUTHORIZE_ONE_SERVER_SIDE_FIRESTORE_CONSISTENCY_BOUNDARY_PER_CRITICAL_OPERATION
- PRESERVE_CURRENT_REP_ACTIVITY_ACCESS_BOUNDARIES
- AUTHORIZE_ONE_BOUNDED_INITIAL_ADMIN_BOOTSTRAP_PATH
- AUTHORIZE_MINIMAL_RECONSTRUCTABLE_SETUP_AUDIT
- PRESERVE_AND_ADOPT_CURRENT_PROVIDER_BOUND_REP_IDENTITY_RECORDS_WITHOUT_ACCESS_REGRESSION
- KEEP_THE_SOURCE_PR_FREE_OF_RUNTIME_IMPLEMENTATION

NON_GOALS:
- BROADEN_AGENCY_SETUP_TO_OTHER_ADMIN_DOMAINS
- REDEFINE_GENERAL_AUTHENTICATION_IDENTITY_AUTHORIZATION_OR_REP_LIFECYCLE_DOCTRINE
- IMPLEMENT_CURRENT_RUNTIME_CODE_IN_THIS_SOURCE_PR
- AUTHORIZE_AUTOMATIC_EXECUTION_APPROVAL_MERGE_OR_AUTO_MERGE

---

SECTION_ID: B065_B066_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- B065_SCOPED_AMENDMENT
- B066_SCOPED_AMENDMENT
- SOURCE_CHANGE_CONTROL

AMENDS:
- ZPE-BUILD-065
- ZPE-BUILD-065.B065_PURPOSE
- ZPE-BUILD-065.SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- ZPE-BUILD-065.AGENCY_SETUP_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- ZPE-BUILD-065.AGENCY_SETUP_MAJOR_AREA_MODEL
- ZPE-BUILD-065.REPS_AREA_RESPONSIBILITIES
- ZPE-BUILD-065.SELECTED_REP_SETUP_PANEL_BOUNDARY
- ZPE-BUILD-065.GOOGLE_ACCOUNT_LINKING_SETUP_BOUNDARY
- ZPE-BUILD-065.ROLE_PERMISSION_ASSIGNMENT_ENTRY_POINT_BOUNDARY
- ZPE-BUILD-065.SETUP_VALIDATION_STATE_DISPLAY_BOUNDARY
- ZPE-BUILD-065.ASSIGNMENT_VS_EDITING_DISTINCTION
- ZPE-BUILD-065.AUDIT_HISTORY_FUTURE_SOURCE_NEEDS
- ZPE-BUILD-065.PERMISSION_SOURCE_CONSUMPTION_BOUNDARY
- ZPE-BUILD-065.FUTURE_SOURCE_NEEDS
- ZPE-BUILD-065.EXPLICIT_BLOCKED_BEHAVIOR
- ZPE-BUILD-065.ACCEPTANCE_CHECK
- ZPE-BUILD-065.FINAL_RULE
- ZPE-BUILD-066
- ZPE-BUILD-066.B066_PURPOSE
- ZPE-BUILD-066.SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- ZPE-BUILD-066.TARGET_ID_AND_READINESS_STATE
- ZPE-BUILD-066.AGENCY_SETUP_MINIMUM_MVP_SCOPE
- ZPE-BUILD-066.REQUIRED_SOURCE_GAPS_BEFORE_IMPLEMENTATION_EXECUTION
- ZPE-BUILD-066.READINESS_BOUNDARY_AND_PHASE_HANDOFF
- ZPE-BUILD-066.ACCEPTANCE_CHECK
- ZPE-BUILD-066.FINAL_RULE

SUPERSEDES:
- B065_REP_CENTRIC_AGENCY_SETUP_INTERPRETATION_WITHIN_THE_DECLARED_AMENDMENT_SCOPE
- B066_AGENCY_SETUP_IMPLEMENTATION_BLOCKER_CLASSIFICATION_WITHIN_THE_DECLARED_AMENDMENT_SCOPE

CONFLICTS_WITH:
- NONE_AFTER_APPLYING_THIS_SCOPED_AMENDMENT

OVERRIDE_TYPE:
- REPLACE

MIGRATION_REQUIRED:
- YES

MIGRATION_SCOPE:
- SOURCE_INTEGRATION_REQUIRED
- EXISTING_PR_240_PROVIDER_BOUND_REP_COMPATIBILITY_REQUIRED
- NO_BROAD_RUNTIME_MIGRATION_OR_CUTOVER_SUBSYSTEM_AUTHORIZED

VALIDATION_REQUIRED:
- YES

INTEGRATION_TARGET:
- ZPE-BUILD-065
- ZPE-BUILD-066
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-GRAPH-002

EXPIRATION_CONDITION:
- B077_MAY_BE_INTEGRATED_AND_RETIRED_ONLY_AFTER_ITS_CURRENT_TRUTH_IS_INCORPORATED_INTO_ACTIVE_OWNING_SOURCE_AND_ALL_ROUTES_ARE_UPDATED_UNDER_HUMAN_REVIEW

ACCEPTANCE_CRITERIA:
- B077 remains a bounded CHANGE document rather than a silent direct rewrite.
- B065 and B066 list B077 as an active amendment.
- B077 replaces only the enumerated rep-centric and implementation-gate meanings.
- B065 and B066 remain controlling outside the declared amendment scope.
- Required index, work-type, behavior, authority, target, and dependency-map routes identify B077.
- The B077 source PR contains no runtime implementation.

AMENDMENT_RULE:
B077 does not supersede B065 or B066 as whole documents. Within the exact amended sections, B077 controls the unified-user interpretation and future implementation authorization until integration or supersession under ZPE-004.

---

SECTION_ID: DESIGN_EVIDENCE_INTERPRETATION_BOUNDARY
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- PRODUCT_DESIGN_EVIDENCE_INTERPRETATION
- SOURCE_AUTHORITY_BOUNDARY

EVIDENCE_CONTEXT:
- An owner-approved written product-experience and implementation handoff informed this scoped source change.
- Agency Setup screenshots 08 through 14 informed visual hierarchy and state examples.
- The written interaction contract controls product-intent interpretation when a screenshot conflicts with written behavior.

SOURCE_RULE:
The external product handoff and screenshots are evidence, not repository doctrine, source routing, schema authority, implementation authority, or approval to merge. B077 records the bounded decisions that become repository current truth after human review and merge.

CONFLICT_RULE:
Screenshot-only representations of selectable Active, Awaiting first sign-in, or Setup issue status do not make those statuses administrator inputs. The only administrator access setting in this tranche is `READY_FOR_FIRST_SIGN_IN` or `INACTIVE`; the saved operational state is derived.

CONFLICT_RULE:
A complete pre-link Rep Profile is `READY`, not `ACTIVE`. Missing required REP fields produce `DRAFT`, not `SETUP_ISSUE`.

PLACEMENT_RULE:
The external handoff package and screenshots are not added to repository source folders by this change because no active repository evidence family and placement route authorizes them.

---

SECTION_ID: IMPLEMENTATION_TARGET_AND_STATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BOUNDED_IMPLEMENTATION_TARGET
- FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
- IMPLEMENTATION_ARTIFACT_CONTAINMENT

TARGET_ID: AUGUST_MVP_AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_TRANCHE
TARGET_STATE: AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY
CURRENT_SOURCE_PR_STATE: SOURCE_ONLY_NO_RUNTIME_IMPLEMENTATION
PAGE_LIFECYCLE_STATE: BOUNDED_IMPLEMENTATION_READY_AFTER_MERGE_AND_EXPLICIT_HUMAN_INVOCATION

PAGE_LIFECYCLE_REPLACEMENT_RULE:
Within the declared B065 amendment scope, this value replaces `DEFINED_SOURCE_ONLY_NOT_SHELL_READY` for the exact B077 target. It permits the existing Agency Setup route, shell, UI, protected server behavior, and bounded persistence only after B077 is human-reviewed and merged and a human explicitly invokes the target. It does not make another B065 area, adjacent admin domain, deployment, or this source PR implementation-ready.

AUTHORIZATION_PRECONDITIONS:
- B077 is approved and merged through human review.
- A human explicitly invokes the exact target after merge.
- The implementation begins from the then-current `origin/main` and rereads current source and implementation evidence.
- Any newer ACTIVE amendment or superseding source is applied.

AUTHORIZED_FUTURE_IMPLEMENTATION_OUTCOME:
An ADMIN creates and manages one user setup, enters one approved Google email, assigns one locked role template, completes a Rep Profile only for REP, and saves the setup through one protected operation. A first sign-in with exactly one matching verified Google identity binds the stable provider UID and activates valid enabled access automatically without a second ADMIN linking action.

APP_ADMISSION_PRESENTATION_BOUNDARY:
The owner-invoked allowed-user entry tranche may place the existing verified Google flow on one dedicated Login page and enforce the current allowed-user admission check on every app page render, direct route, deep link, session exchange, existing-session read, and protected API request. Unauthenticated or unadmitted visitors receive Login and no app shell or operational page. Protected APIs retain their JSON denial and independent role/scope checks; navigation hiding and a shared layout alone are insufficient.

ENTRY_RECOVERY_RULE:
Missing or expired sessions, loading, access denial, provider failure, and unavailable role workspaces remain distinguishable on Login. Return paths are limited to supported same-site app routes and cannot redirect externally or loop through Login or APIs. A rejected verified account-switch attempt must not retain a prior account's browser session. Sign-out reports failure honestly and confirms application-cookie removal before completion; no raw token or cookie reaches a display projection.

ACCOUNT_PRESENTATION_RULE:
Only after successful admission may the header project the Agency Setup user name and associated approved email through a minimal server-read display DTO. The name opens an accessible dropdown containing read-only email and Sign Out. It grants no profile editing, email replacement, role changes, Rep authority, or permission controls. Missing identity is not fabricated from Google display names or client claims. Existing authorized Agency Setup email boundaries remain in force.

PRESENTATION_CONTAINMENT_RULE:
The same explicitly owner-invoked foundation tranche may simplify existing Home styling, remove its decorative hero image, and use a repo-native Z tab icon. Home continues to consume B053/B063 and the current personal computation/read-state contracts: no formula, official-goal, private-planning, Central-Time, shared-preview, role-mode, persistence, or downstream meaning changes. This does not authorize the deferred Agency Setup redesign, dual use, custom roles, or deployment.

ALLOWED_FUTURE_IMPLEMENTATION_ARTIFACT_CLASSES:
- existing Agency Setup route, page, scoped presentation components, styles, and responsive behavior
- ADMIN-only route and server-mutation protection
- server-side Agency Setup queries, commands, validation, authorization, and DTO boundaries
- minimal Firestore record representation for user setup, role assignment, approved-email uniqueness, provider binding, conditional Rep Profile, user-to-rep mapping, version-bound onboarding activation authorization, saved-state projection, setup audit, and one-shot bootstrap completion
- server-only Firestore repositories and transaction boundaries for the authorized record families
- Firebase verified-claim inspection, session-boundary operational identity resolution, first-sign-in linking, and protected-access denial
- dedicated Login, server-checked app-page admission, safe entry recovery and return paths, and minimal read-only account-menu presentation
- presentation-only cleanup of existing Home and repo-native tab icon within the stated containment rule
- one local operator-invoked initial ADMIN bootstrap command using Firebase Admin Application Default Credentials
- bounded compatibility handling for existing PR #240 provider-bound REP records when required, preserving stable user, provider, rep, mapping, agency, Activity, and audit identity
- focused unit, integration, route, authorization, transaction-failure, and smoke validation for this tranche
- minimal operator documentation and non-secret configuration needed for the bounded bootstrap and compatibility handling

ARTIFACT_LIMIT:
Exact collection, document, and field representation must be the smallest server-only Firestore design that satisfies this contract and current provider/source constraints. It must not expand into a general identity platform, general audit platform, direct browser data model, or unrelated schema redesign.

AUTHORIZATION_RULE:
This section authorizes only later human-invoked implementation. It does not authorize code, schema, tests, configuration, deployment, or live-data mutation in the B077 source PR.

---

SECTION_ID: UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SETUP_PAGE_IDENTITY
- UNIFIED_USER_WORKSPACE
- INITIAL_INTERACTION_BOUNDARY

PAGE_ID: AGENCY_SETUP
PRIMARY_AUDIENCE: ADMIN
PRIMARY_PRODUCT_OBJECT: USER_SETUP

WORKSPACE_RULE:
Agency Setup is one cohesive page. The initial tranche must not split People, Roles, Rep Profiles, Teams, Goals, Agency, or Google linking into separate administrator workflows.

PAGE_COMPOSITION:
- compact saved-state summary and discoverable People search/filter controls under ACTIVE B084
- searchable People list with exactly one selected user
- unified selected-user editor
- complete Add User creation state under ACTIVE B084
- fixed save bar while dirty
- Save, Discard, and Cancel navigation guard

SUMMARY_CARD_SET:
- ACTIVE_USERS
- AWAITING_FIRST_SIGN_IN
- INACTIVE_USERS
- SETUP_ISSUES
- ACTIVE_REP_PROFILES
- MISSING_REP_SETUP

SUMMARY_RULE:
The compact summary and filters derive counts from confirmed saved state, expose the selected filter and support clearing it. These six categories are available as filter meanings without requiring six large cards. Prototype counts are not production defaults or seed data.

PEOPLE_SEARCH_RULE:
Search supports name, approved Google email, and role. No production ordering rule is established by B077; implementation must choose a deterministic accessible order without treating prototype order as source truth.

EDITOR_DISPLAY_ORDER:
- identity and prominent saved operational state
- operational snapshot
- User Details
- Access
- conditional Rep Profile
- Google Connection
- Setup Status

ADD_USER_RULE:
ACTIVE B084 replaces the initial persisted `CREATE_DRAFT` workflow with one complete Add User creation state and protected transaction. Name, approved Google email, locked role and access are required; conditional Rep fields are required before create when REP participation applies. Opening, editing, canceling or failing the form persists no partial prepared user. The remaining `CREATE_DRAFT` terms below describe the superseded B077 workflow and are not a second current entry point.

CREATE_DRAFT_ACTOR: AUTHORIZED_ADMIN

CREATE_DRAFT_REQUIRED_PERMISSIONS:
- MANAGE_USERS
- ASSIGN_ROLE_TO_USER
- MANAGE_GOOGLE_ACCOUNT_LINK

CREATE_DRAFT_TRANSACTION:
- allocate one stable user identity
- derive and persist the target agency ID from the acting ADMIN context
- persist name, approved Google email, locked role, and access setting
- create the locked role assignment
- claim the unique approved-email reservation
- set `INITIAL_DRAFT_PENDING_FIRST_UNIFIED_SAVE`
- derive and persist the saved operational state through the normal precedence: `INACTIVE` when the selected access setting is inactive; otherwise `DRAFT` while the initial-draft marker remains
- write `USER_SETUP_CREATED` audit meaning

CREATE_DRAFT_OFFICIAL_COMPLETION_RULE:
Create Draft is official only when one server-side Firestore transaction commits every listed record and returns the selected canonical prepared-user state. Duplicate email, invalid input, missing authority, stale conflict, transaction failure, or audit failure creates no user, role assignment, reservation, saved state, or audit fragment.

CREATE_DRAFT_TO_SAVE_RULE:
The initial-draft marker and first-Save completion rule apply only to existing prepared-user records created under the earlier B077 workflow. ACTIVE B084 completes a new user in one atomic create without this marker or a second Save. Ordinary later edits still use coordinated versioned Save; `INACTIVE` retains precedence when selected.

DIRTY_STATE_RULE:
Any editor change creates editor-only `UNSAVED` state. Selecting another user, opening Add User, navigating away, or leaving the page while dirty must use Save changes, Discard changes, or Cancel behavior. Save continues only after official completion, Discard restores the last confirmed state, and Cancel stays on the current editor.

RESPONSIVE_RULE:
Desktop may place People beside the editor. Tablet and mobile stack summary cards, People, editor sections, role cards, modal, and save bar into one usable workflow. Responsive layout must not change authorization, required data, state meaning, or save behavior.

---

SECTION_ID: VISIBLE_INTERACTION_AND_VALIDATION_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PEOPLE_EDITOR_INTERACTION
- LOCKED_ROLE_AND_PERMISSION_PRESENTATION
- GOOGLE_CONNECTION_AND_SETUP_STATUS_PRESENTATION
- CONTROLLED_VALIDATION_AND_DIRTY_ACTIONS

PEOPLE_ROW_CONTENT:
- initials
- name
- overall saved operational state or editor-only Unsaved
- approved Google email
- locked role
- Google Connection state

PEOPLE_SELECTION_RULE:
Exactly one People row is selected and visibly emphasized. While that user's editor is dirty, `Unsaved` replaces the row's saved-state badge without changing confirmed state. Issue rows show a Setup issue badge plus concise nontechnical meaning such as `Email mismatch` or `Duplicate/conflict`.

OPERATIONAL_SNAPSHOT_FIELDS:
- locked role
- source-aligned scope description
- Google account state
- Rep Profile state

SNAPSHOT_RULE:
The selected-user header shows one prominent text saved state and the approved Google email. Snapshot values use product language, never provider UID, mapping, collection, or database terminology.

ROLE_SELECTION_EFFECT:
Selecting REP, MANAGER, ADMIN, or VIEWER immediately updates the unsaved editor preview for selected role, scope description, visible permission context, operational snapshot, conditional Rep Profile visibility, and validation. It does not mutate confirmed state before Save.

VISIBLE_PERMISSION_CONTEXT:
- Personal Activity
- Personal performance
- Team performance
- Agency performance
- Agency Setup
- Official goals

PERMISSION_PRESENTATION_RULE:
Enabled permissions are visible consequences of the locked template, never editable grants. A source-defined capability that is not implemented may appear only as clearly unavailable or future template context and must not appear as a functioning action. B077 does not activate MANAGER team behavior, VIEWER agency behavior, Official goals administration, custom roles, overrides, inheritance editing, or per-user toggles merely because a label is visible.

GOOGLE_CONNECTION_PROGRESSION:
1. Approved Google email.
2. Awaiting first Google sign-in or first sign-in received.
3. Google account verified.
4. Access active.

GOOGLE_CONNECTION_RULE:
The progression reads as one display-only onboarding sequence, not four unrelated cards or a manual identity wizard. Pending copy must explain automatic verified matching and activation when valid. Completed copy must explain that no ADMIN follow-up is needed. Mismatch, duplicate/conflict, inactive, and incomplete states show the corresponding protected outcome without exposing another user or technical identifiers.

SETUP_STATUS_PRESENTATION:
- ACTIVE: `Setup valid and active`; the approved Google account is connected and access is active.
- AWAITING_FIRST_SIGN_IN: `Ready for first sign-in`; the first matching sign-in will connect and activate automatically.
- DRAFT: `Setup is not complete`; complete required fields before awaiting sign-in.
- SETUP_ISSUE: `Setup needs attention`; fix the listed conflict before activation.
- INACTIVE: `Access is inactive`; sign-in remains denied until an ADMIN explicitly restores access.

SETUP_STATUS_RULE:
Setup Status summarizes the confirmed state and the next real action. It must not suggest an unavailable recovery path, a second normal-path ADMIN link action, manual Firestore repair, or provider reassignment.

CONTROLLED_VALIDATION_MEANING:
- Name is required.
- Google email is required.
- Enter a valid Google email address.
- The approved Google email must be unique.
- Role and locked-template context are required.
- Rep display name is required for REP.
- Hire date is required for REP.
- The signed-in verified Google account does not match the approved email.
- The Google account is already connected to another user.
- Save failed; nothing was changed and the ADMIN may retry or discard.

VALIDATION_PRESENTATION_RULE:
Validation appears beside the relevant field where practical and is summarized by Setup Status. User-visible wording remains concise and nontechnical. Team and Goal Profile cannot become blocking validation until authoritative source and implementation own them.

SAVE_AVAILABILITY_RULE:
Save changes is unavailable while required field validation errors remain. Server authorization, uniqueness, stale-write, integrity, and transaction checks still run on every submitted Save and may fail closed without clearing dirty state.

ADD_USER_ACTIONS:
- Create complete user under ACTIVE B084
- Cancel
- accessible close control

ADD_USER_CANCEL_RULE:
Cancel or the accessible close control dismisses the modal without creating a user, role, email reservation, state, or audit record. Failed submission retains safe entered values and shows actionable validation without granting access.

---

SECTION_ID: UNIFIED_USER_SETUP_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- UNIFIED_USER_SETUP
- TECHNICAL_RECORD_SEPARATION
- ADMIN_PRODUCT_ABSTRACTION

USER_SETUP_CONTAINS:
- person identity and display name
- approved Google email
- access setting
- exactly one locked role assignment
- visible locked-template permissions and availability
- optional Rep Profile when role is REP
- Google Connection state
- one confirmed saved operational state

PRODUCT_ABSTRACTION_RULE:
The ADMIN manages one user setup and one user-visible Save operation. The UI must not require the ADMIN to separately create, select, link, or save provider identity, role assignment, rep record, user-to-rep mapping, permission grants, state projection, or audit records.

TECHNICAL_SEPARATION_RULE:
User identity, Firebase authentication identity, stable provider UID, role assignment, permission resolution, Rep Profile, rep identity, user-to-rep mapping, lifecycle context, and audit attribution remain distinct authoritative concepts even when one product workflow coordinates them.

FIELD_RULE:
Name, valid approved Google email, locked role, and access setting are required for a user setup. REP additionally requires a complete minimum Rep Profile before the setup can become `AWAITING_FIRST_SIGN_IN` or `ACTIVE`.

ACCESS_SETTING:
- READY_FOR_FIRST_SIGN_IN
- INACTIVE

ACCESS_RULE:
The ADMIN does not directly choose `ACTIVE`, `AWAITING_FIRST_SIGN_IN`, `DRAFT`, or `SETUP_ISSUE`. Those are server-derived saved operational states.

IDENTITY_RULE:
Authentication success alone does not establish ZPE operational identity, role, permissions, rep mapping, or access. Unknown authenticated users are not automatically enrolled.

---

SECTION_ID: AGENCY_CONTEXT_AND_SERVER_SCOPE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTING_AND_TARGET_AGENCY_CONTEXT
- CROSS_AGENCY_FAIL_CLOSED_BOUNDARY
- GLOBAL_PROVIDER_AND_APPROVED_EMAIL_UNIQUENESS

AGENCY_CONTEXT_RULE:
Every Agency Setup read or mutation derives one current acting agency ID from the authenticated operational ADMIN context. The browser cannot submit, select, replace, or override that agency ID. Every selected user, role assignment, Rep Profile, rep identity, user-to-rep mapping, saved-state projection, and setup audit target must belong to the same agency.

CROSS_AGENCY_RULE:
Missing, ambiguous, stale, or mismatched acting, target, user, rep, mapping, audit, or bootstrap agency context fails closed before any read disclosure or mutation. An ADMIN receives no Agency Setup visibility or authority outside the one configured agency context authorized by this tranche.

GLOBAL_IDENTITY_UNIQUENESS_RULE:
Approved-email reservation and provider-UID binding uniqueness are application-global because one verified Google identity must resolve to exactly one prepared ZPE user. Agency scope must not permit the same canonical email or provider UID to bind to users in multiple agencies.

INITIAL_TRANCHE_SCOPE_RULE:
B077 authorizes one current Agency Setup agency context and does not define multi-agency administration, cross-agency membership, tenant switching, or one-bootstrap-per-agency behavior. Application-global approved-email and provider-UID uniqueness still applies so one verified Google identity cannot resolve to multiple prepared users.

OPERATOR_COMMAND_SCOPE_RULE:
The bootstrap command accepts one explicit trusted configured agency ID required by the current operational identity model, validates it against the intended environment, and includes it in created user, role, state, marker, and audit meaning. The agency value is not inferred from email, provider claims, the first record found, or a client-controlled value; it does not make the bootstrap reusable for another agency after the first ADMIN exists.

---

SECTION_ID: LOCKED_ROLE_TEMPLATE_AND_RUNTIME_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- INITIAL_LOCKED_ROLE_TEMPLATES
- ROLE_CAPABILITY_SEPARATION
- INITIAL_RUNTIME_SCOPE

INITIAL_LOCKED_ROLE:
- REP
- MANAGER
- ADMIN
- VIEWER

ROLE_RULE:
Every prepared user has exactly one assigned locked role in this tranche. Default templates are system-defined and not editable. Custom roles, copied roles, per-user permission toggles, direct grants, overrides, and inheritance editing are excluded without repealing AUTH-004 future custom-role doctrine.

ROLE_RULE:
Role title is not independent authority. Every protected view and action must resolve explicit current permissions, scopes, user access state, identity context, and target context on the server.

ROLE_RUNTIME_SCOPE:
ROLE_ID: ADMIN
AUTHORIZED_INITIAL_BEHAVIOR: Agency Setup visibility and the exact protected user, role, Rep Profile, provider-link preparation, access, and audit mutations defined by B077 when explicit AUTH-004 permissions resolve.
NOT_AUTHORIZED: Magic unrestricted authority, direct Firestore access, unrelated admin settings, user impersonation, broad audit browsing, source approval, or merge authority.
ACTIVE_SCOPED_AMENDMENT: ZPE-BUILD-086 adds only a separate server-verified same-agency ADMIN selected-rep Activity read, existing-row amendment and bounded expected-absent nonfuture day creation boundary after its source adoption and current server authorization. The proposed B087 standard ADMIN compatibility replaces the former capability tiers without a stored assignment upgrade only after its separate source adoption and bounded runtime authorization; this pointer itself grants no live permission. An otherwise eligible ADMIN create has no extra historical cutoff. B077's ADMIN admission does not require personal Rep participation and does not itself grant Activity capability; selected context is never user impersonation or an override of the admission and authorization checks above.

ROLE_RUNTIME_SCOPE:
ROLE_ID: REP
AUTHORIZED_INITIAL_BEHAVIOR: Existing own-rep Activity and personal-surface authority only after active user access, locked REP role, exactly one valid current user-to-rep mapping, active eligible rep context, and existing permission checks resolve.
NOT_AUTHORIZED: Agency Setup, cross-rep, manager, admin, or system authority.

ROLE_RUNTIME_SCOPE:
ROLE_ID: MANAGER
AUTHORIZED_INITIAL_BEHAVIOR: Template storage, display, verified identity binding, and only behavior already independently implemented and source-authorized.
NOT_AUTHORIZED: Fabricated assigned-team, agency-wide, reporting, setup, producing-rep, or dual-role behavior.

ROLE_RUNTIME_SCOPE:
ROLE_ID: VIEWER
AUTHORIZED_INITIAL_BEHAVIOR: Template storage, display, verified identity binding, and only behavior already independently implemented and source-authorized.
NOT_AUTHORIZED: Fabricated agency read access, mutation, setup, reporting, or admin behavior.

PROTECTED_STATE_RULE:
An active MANAGER or VIEWER with no implemented authorized surface must receive an explicit protected or unavailable state rather than fallback REP, all-rep, agency, admin, or synthetic authority.

---

SECTION_ID: AGENCY_SETUP_PERMISSION_MAPPING_AND_SERVER_AUTHORITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_AGENCY_SETUP_AUTHORITY
- EXISTING_PERMISSION_CATALOG_MAPPING
- COMPOSITE_SAVE_AUTHORIZATION

PAGE_VISIBILITY_PERMISSION_MAPPING:
- VIEW_ADMIN_TOOLS
- VIEW_AGENCY_SETUP
- VIEW_USERS
- VIEW_ROLES

USER_MUTATION_PERMISSION_MAPPING:
- MANAGE_USERS

ROLE_ASSIGNMENT_PERMISSION_MAPPING:
- ASSIGN_ROLE_TO_USER

REP_PROFILE_PERMISSION_MAPPING:
- VIEW_REP_LIST
- VIEW_REP_PROFILE with ALL_REPS scope as the AUTH-004 prerequisite for MANAGE_REP_STATUS
- VIEW_REP_SETUP
- CREATE_REP when a new REP identity and profile are required
- EDIT_REP_DETAILS when an existing Rep Profile is changed

REP_ONBOARDING_LIFECYCLE_PERMISSION_MAPPING:
- MANAGE_REP_STATUS with ALL_REPS scope for only the bounded `PENDING` to `ACTIVE` onboarding transition defined by B077

LOCKED_ADMIN_TEMPLATE_PERMISSION_RULE:
B077 is the future source required by AUTH-004 to include `MANAGE_REP_STATUS` with `ALL_REPS` scope in the locked ADMIN template for this exact onboarding transition. The locked ADMIN template must also include `VIEW_REP_PROFILE` with `ALL_REPS` scope as its explicit prerequisite and the other mapped B077 page, user, role, Rep Profile, and Google-link permissions with their compatible scopes. This does not activate general rep-status editing, custom roles, direct grants, or any other lifecycle transition.

GOOGLE_CONNECTION_PERMISSION_MAPPING:
- VIEW_GOOGLE_ACCOUNT_LINK
- MANAGE_GOOGLE_ACCOUNT_LINK

AUTHORITY_RULE:
The locked ADMIN template must include the required AUTH-004 permissions and compatible SYSTEM or ALL_REPS scope defined above, but the title `ADMIN` alone must never bypass a missing, invalid, inactive, or incompatible permission context.

COMPOSITE_SAVE_RULE:
One user-visible Save may coordinate multiple technical mutations, but each changed facet must pass its own atomic permission and prerequisite checks. Visibility does not grant mutation; user management does not silently grant role assignment, Rep Profile mutation, provider linking, the bounded rep onboarding transition, or unrelated admin authority.

SYSTEM_LINKING_RULE:
Automatic first-sign-in binding is a narrowly bounded system-executed continuation of the `MANAGE_GOOGLE_ACCOUNT_LINK` preparation saved by an authorized ADMIN. For a `PENDING` REP it additionally requires a valid same-user, same-rep, same-agency, version-bound onboarding-activation authorization written by an ADMIN whose current `MANAGE_REP_STATUS` permission and scope passed during unified Save. The signing user receives neither permission and cannot select or alter the target user.

DEACTIVATION_PERMISSION_RULE:
User-access deactivation uses `MANAGE_USERS` and never changes rep lifecycle. Reactivation uses `MANAGE_USERS`; when its same transaction must perform the bounded `PENDING` to `ACTIVE` REP transition, it also requires current `MANAGE_REP_STATUS` with `ALL_REPS` scope. B077 does not map either action to `MANAGE_REP_RECORDS` or authorize any silent or general rep-lifecycle cascade.

---

SECTION_ID: OPTIONAL_REP_PROFILE_AND_CURRENT_REP_MAPPING_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPTIONAL_REP_PROFILE
- PERSONAL_ACTIVITY_OWNERSHIP
- USER_TO_REP_MAPPING

REP_PROFILE_REQUIREMENT:
ROLE_ID: REP
REQUIRED: YES
MINIMUM_REQUIRED_FIELDS:
- rep display name
- hire date

REP_PROFILE_REQUIREMENT:
ROLE_ID: MANAGER
REQUIRED: NO

REP_PROFILE_REQUIREMENT:
ROLE_ID: ADMIN
REQUIRED: NO

REP_PROFILE_REQUIREMENT:
ROLE_ID: VIEWER
REQUIRED: NO

OPTIONAL_CONTEXT:
- Team may be `UNASSIGNED` until authoritative Teams source and implementation exist.
- Goal Profile may be unavailable or not configured until authoritative Goals administration exists.
- Neither Team nor Goal Profile blocks initial REP personal Activity access in this tranche.

PERSONAL_PRODUCTION_RULE:
Personal production access is derived from the locked REP template plus current identity, access, permission, lifecycle, and mapping eligibility. It is not an independent administrator toggle.

MAPPING_RULE:
A valid REP user requires exactly one explicit current primary user-to-rep mapping and one stable rep identity before personal Activity access can activate. REP role alone does not create authority; the protected save workflow creates or validates the explicit relationship.

NEW_REP_ONBOARDING_RULE:
For existing prepared users, when unified Save first receives a complete minimum Rep Profile and no preserved rep identity exists, it may create one stable rep identity with canonical lifecycle `PENDING`, must not classify it as `TEST`, and creates exactly one explicit current primary mapping. Incomplete REP fields leave that existing setup in `DRAFT` and do not create a partial rep or mapping. ACTIVE B084 requires the conditional Rep fields before a new complete-user create and creates no partial setup.

BOUNDED_REP_ACTIVATION_RULE:
The only rep-lifecycle mutation authorized by B077 is `PENDING` to `ACTIVE` for a complete, non-TEST, uniquely mapped REP setup. The verified first-sign-in transaction performs it when the user is unlinked; unified Save performs it when the same ready user already has a valid provider binding, including role change or reactivation. An already `ACTIVE` eligible rep remains unchanged. An existing `INACTIVE`, `ARCHIVED`, `TEST`, ambiguous, or agency-mismatched rep cannot be silently reactivated, repurposed, or reassigned and produces a protected conflict outcome.

SYSTEM_ACTIVATION_AUTHORIZATION_RULE:
When unified Save leaves a complete ready REP unlinked and lifecycle `PENDING`, the same transaction requires current `MANAGE_REP_STATUS` and writes a version-bound onboarding-activation authorization for the exact user, rep, agency, role, mapping, and setup version. The authorization has no time expiration and remains valid without another ADMIN action until consumed or until a later change to access, role, Rep Profile, mapping, rep lifecycle, agency, or approved email invalidates it. Successful first-sign-in linking consumes it in the same transaction as `PENDING` to `ACTIVE`; missing, stale, mismatched, or already-consumed authorization fails closed.

NON_REP_RULE:
MANAGER, ADMIN, and VIEWER do not require a Rep Profile or user-to-rep mapping in this tranche. Any preserved historical rep association on a non-REP user does not grant own-rep or impersonation authority.

ROLE_CHANGE_RULE:
Changing from REP to a non-REP role preserves the rep identity, Rep Profile, mapping lineage, lifecycle, and history but removes current REP-template personal-production eligibility. Changing to REP requires a valid minimum Rep Profile, an explicit unique mapping, and the bounded lifecycle handling above before Awaiting or Active state.

REP_PROFILE_STATE:
- NEEDS_SETUP when REP-required fields or mapping are incomplete
- READY when REP setup is complete, access is ready, and provider identity is not linked
- ACTIVE when REP setup is complete, access is active, provider identity is linked, and current-rep resolution succeeds
- NOT_REQUIRED for MANAGER, ADMIN, and VIEWER
- PRESERVED_BUT_NOT_OPERATIONAL when user access is inactive

LIFECYCLE_RULE:
B077 does not redefine general roster/rep lifecycle status and authorizes no lifecycle change except the exact onboarding `PENDING` to `ACTIVE` transition above. User deactivation never cascades to rep lifecycle. An inactive user cannot use a preserved Rep Profile, but the rep record, rep ID, mapping lineage, Activity history, and audit history remain preserved and must not be deleted, reused, or reassigned.

---

SECTION_ID: VERIFIED_FIRST_SIGN_IN_LINKING
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- VERIFIED_GOOGLE_FIRST_SIGN_IN
- EXACT_ONE_PREPARED_USER_MATCH
- PROVIDER_UID_BINDING
- AUTOMATIC_ACTIVATION

PRIMARY_OWNER: ZPE_APPLICATION_SERVER_RUNTIME

WORKFLOW_ACTOR:
- AUTHENTICATED_GOOGLE_FIREBASE_PRINCIPAL
- SERVER_SYSTEM_LINKING_WORKFLOW

REQUIRED_VERIFIED_CLAIMS:
- valid Firebase ID token verified by Firebase Admin
- stable Firebase provider UID
- Google provider context
- email claim present
- email_verified equals true

EMAIL_CANONICALIZATION_RULE:
Approved and claimed emails are trimmed and compared case-insensitively through one server-defined canonical key. No Gmail dot removal, plus-address removal, alias expansion, domain guessing, or fuzzy matching is allowed.

PREPARED_USER_MATCH_RULE:
The canonical verified email must resolve to exactly one prepared user record and one unique approved-email reservation. Zero matches, multiple records, duplicate reservations, or inconsistent reservation ownership fail closed.

ELIGIBILITY_REQUIREMENTS:
- user access setting is READY_FOR_FIRST_SIGN_IN
- saved setup is complete and conflict-free
- exactly one valid locked role is assigned
- approved email is present and uniquely reserved
- user has no conflicting provider binding
- provider UID is not bound to another user
- REP has a complete Rep Profile, exactly one valid current primary mapping, eligible non-TEST rep context, and lifecycle `PENDING` or `ACTIVE`
- lifecycle `PENDING` REP has one valid version-bound onboarding-activation authorization for the exact user, rep, agency, role, mapping, and setup version
- non-REP does not depend on Rep Profile completion

SUCCESSFUL_FIRST_SIGN_IN_TRANSITION:
- bind the stable provider UID to the prepared user
- establish one unique provider-to-user binding
- preserve the approved-email reservation
- transition an eligible REP from lifecycle `PENDING` to `ACTIVE`, or preserve its existing eligible `ACTIVE` lifecycle
- derive and confirm ACTIVE saved operational state
- make REP current-rep access eligible only after all existing REP checks pass
- write link and activation audit meaning
- allow protected application access without a second ADMIN action

OFFICIAL_COMPLETION_RULE:
Provider binding, unique-binding enforcement, eligible REP `PENDING` to `ACTIVE` transition and onboarding-authorization consumption when applicable, Active-state confirmation, and required audit meaning complete atomically in one server-side Firestore transaction. No client-only link, optimistic access, partial provider binding, partial lifecycle transition, reusable activation authorization, or false Active display is official.

FAIL_CLOSED_OUTCOMES:
- ZERO_PREPARED_USER_MATCH
- DUPLICATE_APPROVED_EMAIL
- DUPLICATE_OR_CONFLICTING_RESERVATION
- PROVIDER_UID_CONFLICT
- EXISTING_DIFFERENT_PROVIDER_BINDING
- INACTIVE_USER
- INCOMPLETE_SETUP
- INVALID_ROLE_ASSIGNMENT
- MISSING_OR_AMBIGUOUS_REP_MAPPING
- INACTIVE_OR_INELIGIBLE_REP_CONTEXT
- NON_GOOGLE_PROVIDER_CONTEXT
- UNVERIFIED_OR_MISSING_EMAIL
- TRANSACTION_OR_AUDIT_FAILURE

FAILURE_RULE:
A failed match does not bind, activate, auto-enroll, choose a likely user, issue operational authority, fall back to email-only access, or expose another user's setup details. Protected access remains denied.

SUBSEQUENT_SIGN_IN_RULE:
After successful binding, subsequent operational identity resolution uses the stable bound provider UID and revalidates current user access, role, permissions, mapping, and rep eligibility. It does not rematch or reassign by email.

LINKED_EMAIL_RULE:
The approved Google email is editable only before provider binding. In this tranche it becomes read-only after binding. Linked-account email replacement, unlink, relink, provider transfer, and provider reassignment require a future explicit controlled workflow and must never occur silently.

---

SECTION_ID: EXISTING_PR_240_AUTH_FOUNDATION_COMPATIBILITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CURRENT_PROVIDER_BOUND_REP_COMPATIBILITY
- IDENTIFIER_AND_HISTORY_PRESERVATION
- ADDITIVE_ADMIN_AND_PREPARED_USER_BOUNDARY

FOUNDATION_RULE:
The merged PR #240 provider-UID resolver, authenticated session-cookie boundary, current operational user, current primary user-to-rep mapping, eligible REP context, and own-rep Activity protection remain the starting implementation evidence. B077 adds ADMIN and prepared-user behavior without widening the existing REP resolver. The allowed-user entry amendment adds an approved-email match as an admission condition alongside stable UID; it does not make email independent role, scope, or Rep authority.

PRESERVATION_RULE:
Future implementation must preserve stable identity and all operational-history meaning and must not rekey, merge, split, silently duplicate or reassign an existing identity. The sole deletion exception is ACTIVE B084's restricted, dependency-proven no-history ZPE user and exclusive Rep command, with permanent nonreuse of deleted user and Rep IDs, preserved actor/owner history, verified coverage, and a closed-by-default gate. No ordinary ADMIN action, deactivation or setup Save deletes a user or Rep.

BOUND_PROVIDER_RULE:
An existing provider-bound identity is not relinked or reassigned by email. Provider UID remains the stable operational identity key. App admission additionally requires the server-verified Google email to canonically match the approved email of that same currently active operational user listed in Agency Setup, with enabled current access. A missing listing, missing approved email, mismatch, unverified or non-Google identity, inactive access, ambiguity, or conflict denies admission, including for an existing session. Email suffixes, domains, browser identity claims, and a cached role never supply admission or role authority.

ADDITIVE_REPRESENTATION_RULE:
If a current provider-bound REP lacks B077 setup, locked-role, approved-email, Rep Profile, saved-state, or audit representation, the implementation may add only the smallest compatible representation required by this contract. It must use the existing stable identities and mapping, verified provider evidence for provider-owned facts, and explicit authorized ADMIN input for missing product facts such as hire date; it must not guess or best-match.

ROLLOUT_RULE:
Prior provider binding, a previously issued cookie, or prior eligibility does not grandfather app admission past the current allowed-user and approved-email checks. Missing admission inputs fail closed until resolved through the existing authorized Agency Setup workflow; this change performs no automatic enrollment, repair, migration, identity reassignment, or data deletion. Existing own-rep Activity authority still requires its current role, mapping, lifecycle, scope, and capability checks after admission. Valid ADMIN admission does not require a Rep Profile or mapping. MANAGER and VIEWER workspace availability remains bounded by their existing implemented behavior, without new capabilities.

PREVIEW_DATA_RULE:
Static Agency Setup preview users, roles, reps, mappings, teams, goals, counts, and statuses are presentation evidence only. They are not production records, migration inputs, seed authority, or schema truth.

COMPATIBILITY_LIMIT:
B077 authorizes bounded compatibility work inside the exact future implementation target, but does not require or authorize a general migration framework, manifest/fence system, cutover platform, destructive reseed, provider reassignment, manual Firestore repair process, or multi-agency migration design. Exact compatible representation remains an implementation decision constrained by this source and current provider evidence.

---

SECTION_ID: SAVED_OPERATIONAL_STATE_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SETUP_SAVED_OPERATIONAL_STATE
- DERIVED_STATE_PRECEDENCE
- EDITOR_STATE_SEPARATION

SAVED_OPERATIONAL_STATE:
- DRAFT
- AWAITING_FIRST_SIGN_IN
- ACTIVE
- INACTIVE
- SETUP_ISSUE

EDITOR_ONLY_STATE:
- UNSAVED

STATE_PRECEDENCE:
1. INACTIVE
2. SETUP_ISSUE
3. DRAFT
4. ACTIVE
5. AWAITING_FIRST_SIGN_IN

STATE_RULE:
`INACTIVE` applies when the authoritative access setting is inactive, regardless of preserved provider binding or Rep Profile completeness.

STATE_RULE:
`SETUP_ISSUE` applies to a persisted conflict or invalid integrity condition such as duplicate approved email, conflicting provider bindings, invalid role assignment, or contradictory persisted mapping. It does not replace Draft for ordinary missing required fields.

STATE_RULE:
`DRAFT` applies to an existing prepared user while `INITIAL_DRAFT_PENDING_FIRST_UNIFIED_SAVE` remains or when required persisted setup is incomplete. Missing required REP display name, hire date, rep identity, or valid explicit mapping produces Draft for an existing setup. ACTIVE B084 does not persist a new incomplete user through Add User.

STATE_RULE:
`ACTIVE` applies when access is ready, setup is complete and conflict-free, a unique provider UID is bound, and role-specific runtime identity requirements resolve, including eligible `ACTIVE` lifecycle for REP.

STATE_RULE:
`AWAITING_FIRST_SIGN_IN` applies when access is ready, setup is complete and conflict-free, no legacy initial-draft marker remains, approved email is uniquely reserved, no provider UID is yet bound, and REP lifecycle is eligible `PENDING` or `ACTIVE` when applicable. ACTIVE B084's complete create does not introduce that marker.

AUTHORITATIVE_INPUT_RULE:
Access setting, stable identity, any legacy initial-draft marker, approved-email reservation, role assignment, provider binding, Rep Profile completeness, current mapping, lifecycle eligibility, existing-auth compatibility, and persisted conflict facts are authoritative inputs. The saved operational state is a server-derived product projection and is never independent authorization.

MATERIALIZATION_RULE:
The implementation may materialize saved operational state for list filtering and counts only when it is recomputed and written in the same protected consistency boundary as its authoritative inputs. Protected access must revalidate the underlying current inputs rather than trust a potentially stale display label alone.

CONSISTENCY_RULE:
People row, selected-user header, operational snapshot, Google Connection, Rep Profile summary, Setup Status, and summary counts must derive from the same confirmed saved state. Unsaved previews must be explicitly marked and must not overwrite confirmed state before Save succeeds.

---

SECTION_ID: AGENCY_SETUP_TRUTH_AND_PROPAGATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITATIVE_SOURCE_AND_OFFICIAL_COMPLETION
- INVALIDATION_AND_RECALCULATION
- SYNCHRONIZATION_PROPAGATION_AND_EXPORT_LIMITS

AUTHORITATIVE_SOURCE:
The current server-read Firestore user setup, role assignment, approved-email reservation, provider binding, conditional Rep Profile, explicit user-to-rep mapping, lifecycle context, onboarding-activation authorization, and minimal audit records are authoritative within their declared scopes. Browser state, preview seed data, displayed email, status badge, role title, and optimistic response state are not authoritative substitutes.

OFFICIAL_COMPLETION_BOUNDARY:
Complete create under ACTIVE B084, versioned unified Save, first-sign-in binding/activation, deactivation/reactivation, and bootstrap become official only when their required server-side Firestore transaction commits every authoritative change, operation receipt where required, and audit meaning. Historical Create Draft was official only after its bounded transaction committed. Request receipt, button click, local preview, cookie creation, or partial write is not official completion.

FINALIZATION_BOUNDARY:
Transaction commit finalizes only the exact operation and returned canonical setup version. B077 creates no separate approval, asynchronous finalization, deployment, or downstream-publication stage.

SYNCHRONIZATION_BOUNDARY:
No background synchronization workflow, external provider write-back, queue, event bus, or cross-system replication is authorized in this tranche. Firebase supplies verified identity evidence; Firestore remains the bounded operational source for the saved setup and binding result.

PROPAGATION_BOUNDARY:
After commit, the editor, People row, summary counts, connection state, and protected application access may consume the confirmed canonical result. Protected access re-resolves current identity and eligibility on the next request; B077 does not authorize Activity formula changes, shared-output propagation, reports, exports, Leaderboard consumption, or Operating Overview consumption.

RECALCULATION_BOUNDARY:
Saved operational state and visible setup projections are recomputed from current authoritative inputs inside the same protected transaction that changes those inputs. Protected access independently revalidates current inputs and never trusts the materialized label alone.

INVALIDATION_BOUNDARY:
Changing access, role, approved email before link, Rep Profile, mapping, rep lifecycle, agency context, or setup version invalidates any incompatible saved projection and any unconsumed onboarding-activation authorization in the same transaction. Deactivation invalidates current access on the next protected request without deleting the provider binding, rep identity, mapping lineage, Activity history, or audit history.

STALE_STATE_BOUNDARY:
A stale editor version, stale activation authorization, stale session-derived role, stale selected-user projection, or mismatched transaction precondition fails closed and cannot become official. The client retains the last confirmed state and dirty editor until a fresh successful operation returns canonical state.

EXPORT_SAFE_BOUNDARY:
B077 defines no export-safe Agency Setup dataset and authorizes no report, export, compensation, CRM, Allstate, Leaderboard, Operating Overview, or other downstream consumer.

TRUST_SENSITIVE_OUTPUT_BOUNDARY:
Saved operational state, badges, counts, and Google Connection display are trust-sensitive administrative projections only. They must expose confirmed state and conflict meaning consistently but never grant access, mutation authority, lifecycle authority, provider authority, or downstream truth by themselves.

---

SECTION_ID: UNIFIED_SAVE_AND_OFFICIAL_COMPLETION_BOUNDARY
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- UNIFIED_SAVE
- FIRESTORE_CONSISTENCY_BOUNDARY
- OFFICIAL_COMPLETION
- PARTIAL_FAILURE_PROTECTION

PRIMARY_OWNER: SERVER_SIDE_AGENCY_SETUP_COMMAND

WORKFLOW_ACTOR: AUTHORIZED_ADMIN
WORKFLOW_TARGET: ONE_SELECTED_USER_SETUP
USER_VISIBLE_ACTION: SAVE_CHANGES
AUTHORITATIVE_PROCESSOR: SERVER_SIDE_AGENCY_SETUP_COMMAND

SAVE_INPUTS:
- person fields
- approved Google email before link
- access setting
- locked role assignment
- conditional Rep Profile fields

SERVER_VALIDATION:
- authenticated operational ADMIN identity
- one unambiguous acting agency and same-agency target context
- explicit current permissions and compatible scopes for each changed facet
- target user and current version or precondition
- required fields and role value
- approved-email format and uniqueness
- linked-email immutability
- conditional Rep Profile structural validity and completeness classification
- user-to-rep mapping uniqueness and rep identity stability
- provider-binding conflict protection
- bounded REP onboarding lifecycle eligibility and permission
- onboarding-activation authorization creation, invalidation, or direct-transition validity when applicable
- legacy initial-draft marker transition validity where present
- existing-auth compatibility and stable-identity preservation
- state derivation and transition validity
- last-operational-ADMIN protection

CONSISTENCY_BOUNDARY:
One server-side Firestore transaction coordinates every required authoritative record for the same-agency selected Save, including the user setup, role assignment, approved-email reservation, conditional Rep Profile, explicit user-to-rep mapping, legacy initial-draft marker clearance when present, bounded REP onboarding lifecycle transition or version-bound system-activation authorization when applicable, derived saved-state projection, operation receipt under ACTIVE B084, and minimal audit event.

EMAIL_RESERVATION_RULE:
The implementation must use a server-maintained deterministic approved-email uniqueness reservation or an equivalently atomic uniqueness mechanism. Before-link email changes release and claim reservations in the same transaction. Inactive and linked identities retain their reservation except for ACTIVE B084's restricted, proven no-history deletion, which releases it inside the final deletion boundary. Ordinary setup actions cannot release it through a replacement workflow.

PROVIDER_BINDING_RULE:
Provider UID uniqueness must be enforced through a deterministic server-side binding record or an equivalently atomic uniqueness mechanism. A provider UID cannot be silently reassigned.

OFFICIAL_COMPLETION_RULE:
Save becomes official only when the transaction commits and the server returns the confirmed canonical user setup and saved state. Button click, optimistic local display, request receipt, or partial technical writes are not official completion.

SUCCESS_RULE:
On success, the editor adopts the returned confirmed state, every visible state projection updates consistently, and dirty state clears.

FAILURE_RULE:
On validation, authorization, conflict, stale-write, transaction, or audit failure, no authoritative record in the attempted Save changes. The last confirmed state remains authoritative, the editor remains dirty, and the UI presents actionable non-technical failure without showing false complete or Active state.

NO_ENTERPRISE_TRANSACTION_RULE:
The Firestore transaction is the approved minimum consistency primitive for this unreleased tranche. B077 does not require a distributed workflow engine, event-sourcing platform, external transaction coordinator, or enterprise audit bus.

---

SECTION_ID: DEACTIVATION_REACTIVATION_AND_HISTORICAL_PRESERVATION
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- USER_ACCESS_DEACTIVATION
- USER_ACCESS_REACTIVATION
- HISTORICAL_PRESERVATION

PRIMARY_OWNER: SERVER_SIDE_AGENCY_SETUP_COMMAND

DEACTIVATION_TRIGGER:
An authorized ADMIN saves access setting `INACTIVE` for a selected user.

DEACTIVATION_RESULT:
- saved operational state becomes INACTIVE
- subsequent protected access fails closed
- existing provider binding remains bound to the same user
- approved-email reservation remains held
- Rep Profile is preserved but unavailable for current operational use
- user-to-rep mapping and lineage are preserved
- historical Activity, goals, audit, identity, and rep references remain preserved
- user, Rep Profile, rep identity, mapping, and history are not deleted

DEACTIVATION_BOUNDARY:
This is user-access deactivation under `MANAGE_USERS`. It does not silently set roster/rep lifecycle status, delete or archive the rep, reuse the rep ID, release the provider UID, or reassign the approved email.

PROTECTED_ACCESS_RULE:
Every protected request must revalidate current user access. An existing session, cached role, stale UI, provider binding, or prior Active state must not preserve access after deactivation.

REACTIVATION_TRIGGER:
An authorized ADMIN explicitly saves access setting `READY_FOR_FIRST_SIGN_IN` after current setup passes validation.

REACTIVATION_RESULT:
- valid linked setup derives ACTIVE
- valid unlinked setup derives AWAITING_FIRST_SIGN_IN
- incomplete setup derives DRAFT
- persisted conflict derives SETUP_ISSUE
- sign-in alone never reactivates an inactive user

REACTIVATION_LIFECYCLE_RULE:
If a valid linked reactivation includes a `PENDING` REP, the same Save must require `MANAGE_REP_STATUS` and atomically transition that rep to `ACTIVE`; no later sign-in or system continuation is required. An unlinked ready `PENDING` REP instead receives a fresh version-bound onboarding-activation authorization under the same permission and remains Awaiting first sign-in.

LAST_ADMIN_RULE:
The protected Save must reject deactivation or role change that would leave the configured application scope with zero active linked ADMIN users after first-ADMIN bootstrap. The consumed bootstrap path must not silently reopen as recovery.

HISTORY_RULE:
Current role, mapping, email, access, or lifecycle changes must never rewrite who performed historical Activity or setup actions. Acting ADMIN, affected user, affected rep, and system-trigger context remain distinct.

---

SECTION_ID: INITIAL_ADMIN_BOOTSTRAP
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIRST_ADMIN_BOOTSTRAP
- BOUNDED_OPERATOR_EXCEPTION
- APPLICATION_DEFAULT_CREDENTIALS

AUTHORIZED_MECHANISM: LOCAL_OPERATOR_INVOKED_BOOTSTRAP_COMMAND
VISIBLE_IN_AGENCY_SETUP: NO
PUBLIC_ROUTE: PROHIBITED

BOOTSTRAP_INPUT_BOUNDARY:
- explicit trusted configured target agency ID
- explicit non-empty candidate display name supplied by the operator
- explicit configured candidate approved Google email
- short-lived already-authenticated Firebase ID token supplied through non-logged local input
- Firebase Admin verification through current Application Default Credentials posture

BOOTSTRAP_REQUIRED_CLAIMS:
- valid Firebase token
- Google provider context
- verified email
- canonical verified email exactly equals the explicitly configured candidate email
- stable Firebase provider UID

BOOTSTRAP_PRECONDITIONS:
- no ADMIN role assignment exists anywhere in the configured application environment
- no bootstrap completion marker exists in the configured application environment
- provider UID is not bound to another user
- approved email is not reserved to another user
- candidate display name is structurally valid and is not inferred from email
- command is explicitly invoked by an operator in a trusted local or administrator-controlled environment

BOOTSTRAP_TRANSACTION:
- create the configured application environment's first unified ADMIN user setup with the explicit candidate display name and configured agency ID
- assign locked ADMIN role
- set access ready and derive ACTIVE because provider binding is established
- create unique approved-email reservation
- create unique provider binding
- create one application-wide bootstrap completion marker
- write minimal bootstrap audit meaning with operator and configured-agency attribution

BOOTSTRAP_FAILURE_RULE:
Any missing or invalid agency, display name, claim, mismatch, existing ADMIN, consumed bootstrap marker, duplicate, provider conflict, transaction failure, or audit failure leaves no partial ADMIN and returns no access.

BOOTSTRAP_DISABLEMENT_RULE:
The command is permanently fail closed after any ADMIN role assignment or bootstrap completion marker exists in the configured application environment. Deactivation, demotion, or deletion attempts must not make the bootstrap path available again. B077 does not authorize a second-agency or multi-tenant bootstrap exception.

SECURITY_RULE:
The bootstrap must not accept the first arbitrary Google signer, expose public self-enrollment, require routine manual Firestore field editing, require a downloadable service-account key, log a raw token, or remain a general user/role creation utility.

---

SECTION_ID: MINIMAL_SETUP_AUDIT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SETUP_AUDIT
- SERVER_WRITTEN_ATTRIBUTION
- RECONSTRUCTABLE_CRITICAL_TRANSITIONS

AUDIT_EVENT_TYPES:
- USER_SETUP_CREATED
- USER_SETUP_UPDATED
- ROLE_CHANGED
- REP_PROFILE_CREATED
- REP_PROFILE_CHANGED
- PROVIDER_LINKED
- ACCESS_ACTIVATED
- REP_LIFECYCLE_ACTIVATED
- ONBOARDING_ACTIVATION_AUTHORIZATION_ISSUED
- ONBOARDING_ACTIVATION_AUTHORIZATION_INVALIDATED
- ONBOARDING_ACTIVATION_AUTHORIZATION_CONSUMED
- USER_DEACTIVATED
- USER_REACTIVATED
- INITIAL_ADMIN_BOOTSTRAPPED

OPTIONAL_SECURITY_AUDIT_EVENT_TYPES:
- FIRST_SIGN_IN_LINK_REJECTED

MINIMUM_AUDIT_CONTEXT:
- server-generated event identifier
- server timestamp
- acting ADMIN user identity when ADMIN initiated
- authenticated Firebase principal and provider UID when first sign-in initiated
- bounded system actor when the server completed linking or bootstrap transition
- explicit target agency ID
- operator execution identity when bootstrap initiated
- affected user identity when applicable; bootstrap and ordinary setup events must not invent an unrelated user
- affected rep identity when applicable
- action or transition type
- setup version and onboarding-activation authorization identifier, version, issuance, invalidation, consumption, and reason meaning when applicable
- prior and resulting approved-email, role, access, saved-state, provider-link, Rep Profile, and lifecycle meaning as applicable
- success or rejected reason category

ATTRIBUTION_RULE:
Automatic linking records the authenticated principal that triggered the attempt, the affected operational user when one is safely identifiable, and the server system transition separately. It must not record the signing user as an ADMIN link manager or record the ADMIN as the affected REP actor.

TRANSACTION_RULE:
Every successful critical state change writes its audit event in the same Firestore transaction as the authoritative change. Audit failure prevents official completion.

REJECTION_RULE:
Rejected or ambiguous first-sign-in attempts remain denied and may write a best-effort server-only minimal security audit event without identifying or exposing an unrelated prepared user. Failure to write that optional rejection event does not change or weaken the already-denied result.

AUDIT_BOUNDARY:
Audit evidence supports reconstruction and review but is not the authoritative user, provider, role, mapping, Rep Profile, lifecycle, or Activity state. B077 does not authorize an audit browser, export, enterprise event platform, cross-domain audit redesign, retention program, or client-written audit.

SECRET_RULE:
Audit must not store raw Firebase tokens, credentials, service-account material, session cookies, or unnecessary sensitive claim payloads.

---

SECTION_ID: EXPLICIT_IMPLEMENTATION_EXCLUSIONS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- B077_SCOPE_CONTAINMENT
- IMPLEMENTATION_DRIFT_CONTROL

EXCLUDED_FROM_TARGET:
- custom roles
- custom permission editor
- permission overrides
- permission inheritance editing
- direct user permission grants
- bulk onboarding
- bulk editing
- emailed invitation delivery
- full Teams management
- producing-manager or dual-role behavior
- manager assigned-team runtime behavior
- goal-profile administration
- official-goal editing
- Competition setup
- Leaderboard production consumption
- Operating Overview production implementation
- reports or exports
- compensation behavior
- CRM integration
- Allstate integration
- branding settings
- notification settings
- integration settings
- user impersonation or view-as
- direct browser Firestore access
- broad deployment planning
- local Activity persistence removal
- Activity formula changes
- Activity downstream consumer changes
- unrelated page implementation from external design evidence
- linked-account email replacement
- provider unlink, relink, transfer, or reassignment
- general rep lifecycle mutation
- broad audit browser or platform

ANTI_PATTERN:
Treating ADMIN as an unrestricted superuser.

ANTI_PATTERN:
Treating verified authentication, role title, visible page, provider email, materialized status, or a successful client request as sufficient operational authority.

ANTI_PATTERN:
Creating REP, MANAGER, ADMIN, and VIEWER as editable permission bundles or silently enabling future template capabilities.

ANTI_PATTERN:
Allowing an incomplete, inactive, duplicate, conflicting, unknown, or ambiguous Google sign-in to bind or activate.

ANTI_PATTERN:
Updating user, role, Rep Profile, mapping, provider binding, saved state, or audit through independent client-visible saves.

ANTI_PATTERN:
Deleting or reassigning a user, provider binding, rep identity, Rep Profile, mapping lineage, Activity history, or audit history during deactivation or role change.

---

SECTION_ID: SOURCE_PR_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B077_SOURCE_PR_CONTAINMENT
- SOURCE_ONLY_CHANGE

ALLOWED_FILES_FOR_B077_SOURCE_PR:
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

BLOCKED_FILES_FOR_B077_SOURCE_PR:
- app/**
- .env*
- package.json
- package-lock.json
- pnpm-lock.yaml
- yarn.lock
- generated inventory artifacts
- runtime tests
- Firestore rules
- runtime schema or collection artifacts
- frontend implementation
- backend implementation
- deployment workflows
- screenshots
- external product handoff files

RULE_TYPE: INVARIANT
RULE_ID: B077_SOURCE_PR_STAYS_SOURCE_ONLY
APPLIES_TO:
- B077_SOURCE_PR
STATEMENT: The B077 PR may contain only the new scoped CHANGE source, B065/B066 active-amendment metadata, and required build index, target route, repository route, work-type route, behavior route, authority route, and dependency-map updates.
RATIONALE: Source gating must remain separately inspectable from the implementation it may later authorize.
ENFORCEMENT: Remove or defer every runtime, generated, environment, package, test, schema, screenshot, or handoff artifact from the B077 source PR.

---

SECTION_ID: B077_VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_VALIDATION
- FUTURE_IMPLEMENTATION_VALIDATION
- HUMAN_REVIEW

SOURCE_VALIDATION_REQUIREMENTS:
- validate every changed source file against current source grammar
- run source-creation and source-change protocol checks
- verify repository, work-type, behavior, authority, build-target, and dependency-map routing
- scan for stale or missing B077 routes
- read back every changed file
- verify exact changed-file containment
- run whitespace and diff checks

FUTURE_IMPLEMENTATION_VALIDATION_EXPECTATIONS:
- state precedence and cross-surface consistency tests
- permission and scope tests for every composite Save facet
- same-agency read/mutation, cross-agency denial, application-global email reservation, and application-global provider-binding tests
- exact-one email reservation and provider-binding conflict tests
- verified Google claim and fail-closed first-sign-in tests
- transaction rollback and audit-failure tests
- linked-email immutability tests
- REP optional-profile and current-rep mapping tests
- new REP `PENDING` creation and atomic `PENDING` to `ACTIVE` onboarding tests for first sign-in, already-linked role change, and reactivation
- locked ADMIN `MANAGE_REP_STATUS` inclusion, conditional Save enforcement, version-bound system-activation authorization, invalidation, and single-consumption tests
- existing `INACTIVE`, `ARCHIVED`, `TEST`, ambiguous, and agency-mismatched REP conflict tests
- MANAGER and VIEWER no-fabricated-authority tests
- deactivation next-request denial and historical-preservation tests
- explicit reactivation tests
- concurrent application-wide first-ADMIN bootstrap tests with explicit configured agency and display-name validation
- application-wide last-operational-ADMIN protection tests
- existing provider-bound identity preservation, verified-fact-only compatibility, ambiguity denial, stable-ID protection, no-relink, and Activity access regression tests
- responsive and unsaved-change interaction checks
- existing auth and Activity boundary regression tests

HUMAN_REVIEW_RULE:
Human review remains required for source approval, source promotion, branch and PR approval, merge, later implementation invocation, implementation review, and any production or deployment decision.

EVIDENCE_RULE:
Validation success, commit creation, push, draft PR creation, workflow success, or future test success is evidence only and does not approve source, merge, deployment, or scope expansion.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- B077_ACCEPTANCE
- AGENCY_SETUP_IMPLEMENTATION_GATE

ACCEPTANCE_CRITERIA:
- B077 is an ACTIVE, human-review-pending CHANGE document with primary classification SCOPED_CHANGE_DOCUMENT.
- B077 explicitly amends the enumerated B065 and B066 sections without superseding either document wholesale.
- B065 and B066 list B077 under ACTIVE_AMENDMENTS.
- The target is `AUGUST_MVP_AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_TRANCHE` and is authorized only for future human-invoked implementation.
- The B065 Agency Setup page lifecycle is bounded implementation-ready only after B077 merge and explicit human invocation of the exact target.
- The current B077 PR remains source-only.
- Agency Setup is one ADMIN-only unified user workspace with the ACTIVE B084 compact saved-state summary and People filters, one selected user, one editor, one saved-state model, and clear Create and Save actions; six historical filter meanings do not require six large cards.
- Under ACTIVE B084, Add User atomically creates one complete setup, conditional exclusive Rep/mapping, role assignment, email reservation, derived saved state, operation receipt, and audit, or creates nothing on failure; no initial prepared-user draft or second normal-path Save is required.
- Agency Setup derives one acting agency from operational ADMIN context, restricts all target records to the one configured agency context authorized by this tranche, and fails closed for every cross-agency mismatch without defining multi-agency administration.
- Approved-email reservations and provider-UID bindings remain application-global and cannot duplicate across agencies.
- Initial roles are locked REP, MANAGER, ADMIN, and VIEWER templates with no custom or per-user permission editing.
- ADMIN Agency Setup behavior maps to explicit AUTH-004 view, user, role, rep, Google-link, and bounded `MANAGE_REP_STATUS` permissions rather than role title alone.
- REP retains only existing own-rep Activity and personal-surface authority after exact current-rep resolution.
- MANAGER and VIEWER do not receive fabricated team, agency, reporting, or setup runtime behavior.
- REP requires rep display name, hire date, stable rep identity, and exactly one valid current primary mapping.
- ADMIN, MANAGER, and VIEWER do not require Rep Profile.
- Team and Goal Profile do not block initial REP Activity access.
- A new complete REP is created with canonical lifecycle `PENDING` and is not `TEST`; only the bounded verified-link or already-linked unified-Save path may atomically transition it to `ACTIVE`.
- A pending unlinked REP can activate only through one version-bound same-user, same-rep, same-agency system authorization written under current ADMIN `MANAGE_REP_STATUS` and consumed by the linking transaction.
- Existing `INACTIVE`, `ARCHIVED`, `TEST`, ambiguous, or agency-mismatched rep context is never silently reactivated or repurposed.
- User, provider, role, permission, rep, mapping, lifecycle, and audit concepts remain distinct.
- A verified Google first sign-in uses canonical exact-one approved-email resolution, stable provider UID binding, and a server-side Firestore transaction.
- Zero match, duplicate, conflict, inactive, incomplete, invalid role, invalid REP mapping, non-Google, and unverified-email outcomes fail closed.
- Unknown authenticated users are not auto-enrolled.
- Successful normal-path linking and activation require no second ADMIN action.
- Linked approved email is read-only and cannot silently rebind, unlink, relink, transfer, or replace provider identity.
- Saved operational states are Draft, Awaiting first sign-in, Active, Inactive, and Setup issue with the required precedence.
- Unsaved is editor-only.
- Missing required REP setup produces Draft; persisted integrity conflict produces Setup issue.
- For an existing legacy prepared user, any initial-draft marker keeps the setup in Draft until a valid Save clears it; ACTIVE B084's new complete create introduces no marker and derives Awaiting first sign-in or Inactive from the confirmed transaction.
- Saved state is server-derived from authoritative inputs and does not independently grant access.
- Unified Save commits same-agency user, role, email reservation, conditional Rep Profile, mapping, activation authorization or direct lifecycle transition, state projection, and audit in one Firestore transaction.
- Failed Save makes no authoritative partial change, preserves the last confirmed state, and leaves the editor dirty.
- Deactivation fails protected access on the next request while preserving provider binding, email reservation, user, Rep Profile, rep identity, mapping lineage, Activity, goals, identity references, and audit.
- Deactivation does not silently mutate rep lifecycle status or reassign provider identity.
- Reactivation is an explicit ADMIN save and never occurs from sign-in alone.
- The last active linked ADMIN in the configured application scope cannot be deactivated or demoted through this tranche.
- Initial ADMIN bootstrap is one local operator command using an explicit configured agency, operator-supplied display name, verified Google/Firebase identity, and ADC; it succeeds only when no ADMIN or completion marker exists anywhere in the configured application environment, commits atomically, and permanently fails closed afterward.
- Existing provider-bound REP records preserve their stable IDs, bindings, mapping lineage, history, and eligible own-rep Activity access; any added B077 representation uses verified provider facts or explicit authorized ADMIN input without destructive reset, guessing, relinking, or a broad migration/cutover subsystem.
- Minimal server-written audit preserves actor, target, action, time, prior/new meaning, and system-trigger context without creating a broad audit platform.
- All explicit implementation exclusions remain blocked.
- B000, B002, Registries 1 through 4, and Graph 002 route B077.
- Every changed file is validated, read back, and contained before draft PR.

VALIDATION_STATEMENT:
B077 is valid when future AI sessions can retrieve one source-controlled Agency Setup implementation gate, preserve every cross-domain authority boundary, and refuse runtime execution until B077 is merged and a human invokes the exact target.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- AGENCY_SETUP_UNIFIED_USER_SETUP
- FIRST_SIGN_IN_LINKING
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_GATE
APPLIES_TO:
- ZPE-BUILD-065
- ZPE-BUILD-066
- AUGUST_MVP_AGENCY_SETUP_UNIFIED_USER_AND_FIRST_SIGN_IN_TRANCHE
STATEMENT: Agency Setup presents one ADMIN-managed user setup with locked role, conditional Rep Profile, one protected Save, server-derived state, and exact-one verified Google first-sign-in binding that activates valid enabled access automatically without a second ADMIN action.
RATIONALE: The product must hide coordinated technical records while preserving explicit identity, authorization, lifecycle, transaction, protected-state, and audit boundaries.
ENFORCEMENT: Route every Agency Setup implementation claim through B065, B066, and B077; fail closed for missing authority, ambiguity, conflict, inactivity, incompleteness, or partial failure; and reject any excluded scope or current source-PR implementation.

FINAL_INVARIANT:
B077 authorizes only future human-invoked implementation of the exact unified Agency Setup tranche after human-reviewed merge. It does not authorize runtime work in this source PR, silent provider or rep reassignment, public enrollment, custom permission behavior, unrelated admin domains, downstream expansion, deployment, approval, merge, auto-approval, or auto-merge.
