DOC_ID: ZPE-AUTH-004
DOC_TITLE: Role Template, Custom Role, Permission Scope, and Dependency Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.13
CREATED_DATE: 2026-06-26
LAST_UPDATED: 2026-10-29
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ROLE_TEMPLATE_BOUNDARY
- CUSTOM_ROLE_BOUNDARY
- PERMISSION_SCOPE_BOUNDARY
- PERMISSION_DEPENDENCY_BOUNDARY
- INITIAL_PERMISSION_CATALOG_BOUNDARY
- DEFAULT_ROLE_PROFILE_BOUNDARY
- AGENCY_SETUP_PERMISSION_CATALOG_BOUNDARY
- AGENCY_ITEM_OVERRIDE_PERMISSION_CATALOG_BOUNDARY
- COMPETITION_PERMISSION_CATALOG_BOUNDARY
- SOURCE_ONLY_AUTHORIZATION_VOCABULARY

OWNS:
- AUTH_004_PURPOSE
- ROLE_ASSIGNMENT_AND_TEMPLATE_DOCTRINE
- LOCKED_DEFAULT_ROLE_RULES
- CUSTOM_ROLE_RULES
- NO_DIRECT_USER_PERMISSION_GRANT_RULES
- PERMISSION_ATOMICITY_AND_EFFECT_NAMING_RULES
- PERMISSION_SCOPE_VOCABULARY
- PERMISSION_METADATA_REQUIREMENTS
- PERMISSION_DEPENDENCY_RELATIONSHIP_TYPES
- PERMISSION_DEPENDENCY_AND_SCOPE_COMPATIBILITY_RULES
- DEFAULT_ROLE_TEMPLATE_BOUNDARIES
- DEFAULT_ROLE_STARTING_PROFILES
- B064_PERMISSION_MAPPING_CLARIFICATION
- B065_AGENCY_SETUP_PERMISSION_MAPPING
- OUTPUT_003_AGENCY_ITEM_OVERRIDE_PERMISSION_MAPPING
- COMPETITION_PERMISSION_MAPPING
- INITIAL_PERMISSION_CATALOG
- FUTURE_UI_LEGIBILITY_EXPECTATIONS
- FUTURE_PAGE_PERMISSION_UPDATE_RULE
- FUTURE_SOURCE_NEEDS
- EXPLICIT_BLOCKED_BEHAVIOR
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- OPERATIONAL_ACTION_AUTHORIZATION
- OPERATIONAL_ROLE_AND_SCOPE_SEPARATION
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_AUDIT_TRACE_WORKFLOW
- GOAL_VALUE_DEFINITION
- PRIVATE_PLANNING_OUTPUT_BEHAVIOR
- HOME_PAGE_IDENTITY
- HOME_MODE_RESOLUTION
- COMPETITION_ENGINE_AUTHORITY
- COMPETITION_SETUP_BEHAVIOR
- LEADERBOARD_BEHAVIOR
- HALL_OF_FAME_BEHAVIOR
- ACTIVITY_PAGE_DEFINITION
- REPORT_BEHAVIOR
- EXPORT_BEHAVIOR
- TEAM_BUILDER_WORKFLOW
- TEAM_ASSIGNMENT_WORKFLOW
- AGENCY_SETUP_PAGE_DEFINITION
- GOOGLE_ACCOUNT_PROVISIONING
- GOAL_PROFILE_BEHAVIOR
- AGENCY_TRUE_UP_WORKFLOW
- AGENCY_MANUAL_OVERRIDE_WORKFLOW
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- OUTPUT_DISPLAY_PRECEDENCE
- USER_SCHEMA
- ROLE_SCHEMA
- PERMISSION_SCHEMA
- PERMISSION_METADATA_SCHEMA
- CLAIMS_SCHEMA
- ACL_SCHEMA
- FIREBASE_AUTH_IMPLEMENTATION
- FIRESTORE_SECURITY_RULES
- ROUTE_GUARDS
- AUTHORIZATION_CHECK_IMPLEMENTATION
- ROLE_EDITOR_UI
- PERMISSION_CHECKBOX_UI
- TEAM_BUILDER_UI
- TEAM_ASSIGNMENT_UI
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_COLLECTION_DESIGN
- DATABASE_COLLECTION_DESIGN
- API_CONTRACTS
- DTO_OR_PAYLOAD_SCHEMA
- DEFAULT_ROLE_RECORDS
- USER_ROLE_ASSIGNMENT_RECORDS
- ACTUAL_USER_PERMISSION_GRANTS
- PACKAGE_OR_CONFIG_CHANGES
- DEPENDENCY_OR_LOCK_FILE_CHANGES
- GENERATED_INVENTORY
- EXECUTABLE_TESTS
- DEPLOYMENT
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
- ZPE-ACTIVITY-000
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-ACTIVITY-006
- ZPE-COMP-001
- ZPE-COMP-002
- ZPE-COMPETITION-000
- ZPE-COMPETITION-001
- ZPE-OUTPUT-001
- ZPE-OUTPUT-002
- ZPE-OUTPUT-003
- ZPE-BUILD-052
- ZPE-BUILD-053
- ZPE-BUILD-055
- ZPE-BUILD-058
- ZPE-BUILD-059
- ZPE-BUILD-061
- ZPE-BUILD-062
- ZPE-BUILD-063
- ZPE-BUILD-064
- ZPE-BUILD-065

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
- 10-domains/competition/ZPE-COMPETITION-000_COMPETITION_DOMAIN_SOURCE_INDEX.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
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
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-055_REP_HOME_FOCUS_AND_COACHING_INTERPRETATION_LAYER_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-058_REP_STATS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-063_HOME_SURFACE_IDENTITY_AND_ROLE_CAPABILITY_MODE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.4

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-083
- ZPE-BUILD-086
- ZPE-BUILD-088
- ZPE-BUILD-089
- ZPE-BUILD-090

TAGS:
- AUTHORIZATION_DOMAIN
- ROLE_TEMPLATES
- DEFAULT_ROLES
- CUSTOM_ROLES
- PERMISSION_SCOPE
- PERMISSION_DEPENDENCIES
- PERMISSION_CATALOG
- ROLE_CAPABILITY_SEPARATION
- OPERATING_OVERVIEW
- AGENCY_SETUP
- AGENCY_ITEM_OVERRIDE
- COMPETITION
- LEADERBOARD
- HALL_OF_FAME
- SOURCE_ONLY
- NON_IMPLEMENTATION

---

SECTION_ID: AUTH_004_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ROLE_TEMPLATE_BOUNDARY
- CUSTOM_ROLE_BOUNDARY
- PERMISSION_SCOPE_BOUNDARY
- PERMISSION_DEPENDENCY_BOUNDARY

STATEMENT:
ZPE-AUTH-004 defines the source-only conceptual boundary for locked default role templates, custom roles, scoped permissions, permission dependency relationships, and an initial permission catalog so future page, section, action, export, mutation, report, admin tool, selected-scope behavior, private/protected section, and role-sensitive display source can route through explicit permission vocabulary before implementation planning.

SKELETON_CHECKPOINT:
AUTH-004 is created as an authorization-domain source contract with DOC_ID ZPE-AUTH-004, target path `10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md`, source family `10-domains/authorization`, status ACTIVE, LAST_APPROVED PENDING, routing impact to ZPE-AUTH-000, ZPE-REGISTRY-1, and ZPE-GRAPH-002, and no authorization to modify app runtime, schema, auth/security, route guards, UI, packages, generated inventory, implementation prompts, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

GOALS:
- DEFINE_LOCKED_DEFAULT_ROLE_TEMPLATE_BOUNDARIES
- DEFINE_CUSTOM_ROLE_AS_ONLY_CUSTOM_PERMISSION_PATH
- DEFINE_NO_DIRECT_USER_PERMISSION_GRANTS
- DEFINE_PERMISSION_SCOPE_VOCABULARY
- EXCLUDE_SELECTED_REPS_SCOPE
- DEFINE_PERMISSION_DEPENDENCY_RELATIONSHIP_TYPES
- DEFINE_PERMISSION_ATOMICITY_AND_EFFECT_NAMING_RULES
- DEFINE_INITIAL_PERMISSION_CATALOG
- DEFINE_COMPETITION_PERMISSION_VOCABULARY
- DEFINE_DEFAULT_ROLE_STARTING_PROFILES
- DEFINE_FUTURE_PERMISSION_CATALOG_UPDATE_RULE
- PRESERVE_AUTH_001_VISIBILITY_BOUNDARIES
- PRESERVE_AUTH_002_ACTION_BOUNDARIES
- PRESERVE_AUTH_003_ROLE_SCOPE_SEPARATION
- PRESERVE_B062_ACTIVITY_PERMISSION_OVERLAY_PRECEDENT
- PRESERVE_B063_HOME_MODE_NON_AUTHORITY_BOUNDARY
- PREVENT_PERMISSION_SCHEMA_OR_IMPLEMENTATION_DRIFT

NON_GOALS:
- IMPLEMENT_ROLES
- IMPLEMENT_CUSTOM_ROLES
- IMPLEMENT_PERMISSION_MODEL
- IMPLEMENT_PERMISSION_SCHEMA
- IMPLEMENT_ROLE_SCHEMA
- IMPLEMENT_PERMISSION_METADATA_SCHEMA
- IMPLEMENT_ROLE_EDITOR_UI
- IMPLEMENT_PERMISSION_DEPENDENCY_UI
- IMPLEMENT_TEAM_BUILDER
- IMPLEMENT_CLAIMS_ACLS_ROUTE_GUARDS_OR_SECURITY_RULES
- IMPLEMENT_REPORTS_OR_EXPORTS
- IMPLEMENT_ACTIVITY_AMENDMENT
- IMPLEMENT_GOAL_EDITING
- IMPLEMENT_USER_OR_ROLE_MANAGEMENT
- IMPLEMENT_ADMIN_OPERATOR_DEBUG_TOOLS
- IMPLEMENT_AGENCY_TRUE_UP
- AUTHORIZE_IMPLEMENTATION_PLANNING_OR_EXECUTION

DOCTRINE:
AUTH-004 is authorization-domain source vocabulary and boundary doctrine only.

DOCTRINE:
AUTH-004 defines permissions as explicit source vocabulary for future authorization source and page/source routing. It does not define runtime permission records, role records, storage shape, claims, ACLs, security rules, route guards, UI controls, or authorization-check implementation.

---

SECTION_ID: ROLE_ASSIGNMENT_AND_TEMPLATE_DOCTRINE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROLE_TEMPLATE_BOUNDARY
- CUSTOM_ROLE_BOUNDARY
- ROLE_ASSIGNMENT_BOUNDARY

ROLE_ASSIGNMENT_RULE:
Every user must have exactly one assigned role.

ROLE_ASSIGNMENT_RULE:
A user's assigned role must be either a locked default role or a custom role.

ROLE_ASSIGNMENT_RULE:
Direct user-level custom permission grants are prohibited.

ROLE_ASSIGNMENT_RULE:
If a user needs a customized set of permissions, an authorized user must create a custom role and assign that role to the user through future source-defined role management.

ROLE_ASSIGNMENT_RULE:
AUTH-004 does not define role assignment storage, role assignment UI, user management implementation, claims representation, ACL representation, security rules, route guards, or runtime authorization checks.

RULE_TYPE: INVARIANT
RULE_ID: USER_HAS_EXACTLY_ONE_ASSIGNED_ROLE
APPLIES_TO:
- ROLE_TEMPLATE_BOUNDARY
- CUSTOM_ROLE_BOUNDARY
- FUTURE_ROLE_MANAGEMENT_SOURCE
STATEMENT: Every user must have exactly one assigned role, and that role must be either a locked default role or a custom role.
RATIONALE: Role assignment must remain deterministic while permission sets remain explicit.
ENFORCEMENT: Future role-management source must not create multiple assigned roles per user or role-free users unless a newer ACTIVE source explicitly supersedes this invariant.

RULE_TYPE: INVARIANT
RULE_ID: NO_DIRECT_USER_LEVEL_CUSTOM_PERMISSION_GRANTS
APPLIES_TO:
- PERMISSION_SCOPE_BOUNDARY
- CUSTOM_ROLE_BOUNDARY
- FUTURE_ROLE_MANAGEMENT_SOURCE
STATEMENT: ZPE must not support loose direct user-level custom permission grants; customized permission sets require custom roles.
RATIONALE: Direct user grants create hidden authority, audit difficulty, and role-template drift.
ENFORCEMENT: Future schema, UI, claims, ACL, security-rule, or implementation source must route custom access through custom roles, not direct user permission grants.

---

SECTION_ID: LOCKED_DEFAULT_ROLE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEFAULT_ROLE_TEMPLATE_BOUNDARY
- LOCKED_ROLE_BOUNDARY

DEFAULT_ROLE_DEF:
REP = Locked default role template for own-rep production experience and own rep-facing product use.

DEFAULT_ROLE_DEF:
MANAGER = Locked default role template for assigned-team visibility and future manager/team oversight where source-defined.

DEFAULT_ROLE_DEF:
ADMIN = Locked default role template for broad agency/admin and operator context where source-defined.

DEFAULT_ROLE_DEF:
VIEWER = Locked default role template for limited read-only access where source-defined.

DEFAULT_ROLE_RULE:
Default roles are system-defined and locked.

DEFAULT_ROLE_RULE:
Default roles cannot be edited.

DEFAULT_ROLE_RULE:
A default role may be copied into a custom role where future source authorizes role management.

DEFAULT_ROLE_RULE:
A copied custom role becomes independent after copy.

DEFAULT_ROLE_RULE:
A copied custom role must not silently inherit future default-role changes unless future ACTIVE source explicitly defines a sync, update, comparison, or migration workflow.

DEFAULT_ROLE_RULE:
Admin is the broad top default role. AUTH-004 does not create a separate Agency Owner role.

DEFAULT_ROLE_RULE:
Admin includes export permissions by default as explicit permissions with dependencies and scope compatibility; Admin is not magic unrestricted authority.

DEFAULT_ROLE_RULE:
There must be no `EDIT_DEFAULT_ROLE` permission. Default roles are locked.

RULE_TYPE: INVARIANT
RULE_ID: DEFAULT_ROLES_LOCKED_AND_NOT_EDITABLE
APPLIES_TO:
- DEFAULT_ROLE_TEMPLATE_BOUNDARY
- FUTURE_ROLE_MANAGEMENT_SOURCE
STATEMENT: Default roles are locked system-defined templates and must not be edited.
RATIONALE: Locked defaults preserve source-defined baseline authority and prevent hidden mutation of expected role behavior.
ENFORCEMENT: Future role-management source must support copy-to-custom rather than direct default-role editing.

RULE_TYPE: INVARIANT
RULE_ID: COPIED_DEFAULT_ROLE_BECOMES_INDEPENDENT_CUSTOM_ROLE
APPLIES_TO:
- DEFAULT_ROLE_TEMPLATE_BOUNDARY
- CUSTOM_ROLE_BOUNDARY
STATEMENT: A copied default role becomes an independent custom role after copy and must not silently inherit later default-role changes.
RATIONALE: Silent inheritance can change a user's authority without explicit review.
ENFORCEMENT: Future source must define any default-to-custom sync or update workflow explicitly before relying on it.

RULE_TYPE: INVARIANT
RULE_ID: EDIT_DEFAULT_ROLE_PERMISSION_PROHIBITED
APPLIES_TO:
- INITIAL_PERMISSION_CATALOG
- DEFAULT_ROLE_TEMPLATE_BOUNDARY
STATEMENT: The permission catalog must not include `EDIT_DEFAULT_ROLE`.
RATIONALE: Default roles are locked and editable-default behavior would contradict the role-template boundary.
ENFORCEMENT: Future permission catalog extension source must reject `EDIT_DEFAULT_ROLE` unless a newer ACTIVE source explicitly supersedes locked default-role doctrine.

---

SECTION_ID: CUSTOM_ROLE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CUSTOM_ROLE_BOUNDARY
- CUSTOM_PERMISSION_SET_BOUNDARY

CUSTOM_ROLE_DEF:
CUSTOM_ROLE = Editable role created from scratch or copied from a locked default role through future source-defined role-management authority.

CUSTOM_ROLE_RULE:
Custom roles are the only supported path for customized permission sets.

CUSTOM_ROLE_RULE:
A custom role may be created from scratch where future source authorizes role management.

CUSTOM_ROLE_RULE:
A custom role may be copied from a locked default role where future source authorizes role management.

CUSTOM_ROLE_RULE:
A custom role can preserve a default Home mode while adding or removing permissions only where source-defined permission rules allow.

CUSTOM_ROLE_RULE:
Custom-role creation, editing, deletion, assignment, audit, storage, and UI require future source before implementation.

RULE_TYPE: REQUIREMENT
RULE_ID: CUSTOM_PERMISSION_SETS_REQUIRE_CUSTOM_ROLES
APPLIES_TO:
- CUSTOM_ROLE_BOUNDARY
- FUTURE_ROLE_MANAGEMENT_SOURCE
STATEMENT: Customized permission sets must be represented through custom roles, not direct user grants or mutable default-role edits.
RATIONALE: Custom roles preserve reviewable permission bundles and reduce hidden authorization drift.
ENFORCEMENT: Future role editor, schema, claims, ACL, or security source must preserve custom-role routing for custom permission sets.

---

SECTION_ID: PERMISSION_ATOMICITY_AND_EFFECT_NAMING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_CATALOG_BOUNDARY
- PERMISSION_DEPENDENCY_BOUNDARY

PERMISSION_RULE:
Permissions must be atomic, explicit, and effect-named.

PERMISSION_RULE:
Each permission must define what it grants.

PERMISSION_RULE:
Each permission must define what it does not grant.

PERMISSION_RULE:
View permission is required before edit, export, manage, amend, or inspect permissions.

PERMISSION_RULE:
Export permission is required separately from view permission.

PERMISSION_RULE:
Manage permission is required separately from view and edit permission.

PERMISSION_RULE:
No permission may silently grant, unlock, hide, alter, disable, scope, or modify another permission, page, section, action, export, role behavior, visible result, or implementation behavior unless that relationship is explicitly source-defined.

PERMISSION_RULE:
Permission existence in AUTH-004 does not authorize implementation.

RULE_TYPE: INVARIANT
RULE_ID: PERMISSIONS_MUST_BE_EXPLICIT_ATOMIC_AND_EFFECT_NAMED
APPLIES_TO:
- PERMISSION_CATALOG_BOUNDARY
- FUTURE_PERMISSION_CATALOG_EXTENSION
STATEMENT: Permissions must be atomic, explicit, and effect-named, and must state what they grant and what they do not grant.
RATIONALE: Permission vocabulary must be inspectable before it becomes implementation-facing.
ENFORCEMENT: Future permission catalog entries must not use vague, bundled, or role-title-based permission names when an explicit effect name is required.

RULE_TYPE: INVARIANT
RULE_ID: PERMISSION_RELATIONSHIPS_MUST_BE_EXPLICIT
APPLIES_TO:
- PERMISSION_DEPENDENCY_BOUNDARY
- FUTURE_PERMISSION_CATALOG_EXTENSION
STATEMENT: No permission may silently grant, unlock, hide, alter, disable, scope, or modify another permission, page, section, action, export, role behavior, visible result, or implementation behavior unless that relationship is explicitly source-defined.
RATIONALE: Hidden permission coupling creates authorization drift and UI ambiguity.
ENFORCEMENT: Future role, permission, UI, or implementation source must surface dependency and scope relationships explicitly before relying on them.

---

SECTION_ID: PERMISSION_SCOPE_VOCABULARY
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- PERMISSION_SCOPE_BOUNDARY
- ROLE_SCOPE_SEPARATION

PERMISSION_SCOPE_DEF:
OWN_REP = User's own rep or performance identity only.

PERMISSION_SCOPE_DEF:
ASSIGNED_TEAM = Reps included in one or more teams assigned through future team assignment source.

PERMISSION_SCOPE_DEF:
ALL_REPS = All reps in the agency.

PERMISSION_SCOPE_DEF:
AGENCY_AGGREGATE = Agency-level totals or overview without necessarily granting row-level all-rep detail.

PERMISSION_SCOPE_DEF:
SYSTEM = System, admin, operator, configuration, user, role, team, audit, or debug surfaces where source-defined.

PERMISSION_SCOPE_DEF:
NONE = Permission is not rep-scoped or scope does not apply.

EXCLUDED_SCOPE:
SELECTED_REPS = Not a supported permission scope.

SCOPE_RULE:
`SELECTED_REPS` must not be used as a supported permission scope.

SCOPE_RULE:
If a user needs access to more than their own rep, access should be modeled through `ASSIGNED_TEAM`, `ALL_REPS`, `AGENCY_AGGREGATE`, or `SYSTEM` scopes as applicable.

SCOPE_RULE:
If a user needs access to a subset of reps, that access should be modeled through teams, not arbitrary selected-rep permissions.

SCOPE_RULE:
`ASSIGNED_TEAM` depends on future team-builder and team-assignment source before implementation.

SCOPE_RULE:
Permission scope vocabulary does not define team records, team assignment records, selected-rep controls, filters, route params, claims, ACLs, security rules, or implementation checks.

RULE_TYPE: INVARIANT
RULE_ID: SELECTED_REPS_SCOPE_EXCLUDED
APPLIES_TO:
- PERMISSION_SCOPE_BOUNDARY
- FUTURE_PERMISSION_CATALOG_EXTENSION
STATEMENT: `SELECTED_REPS` is not a supported permission scope.
RATIONALE: Arbitrary selected-rep grants create hard-to-govern authority; subset access should be modeled through source-defined teams.
ENFORCEMENT: Future permission source must use `ASSIGNED_TEAM`, `ALL_REPS`, `AGENCY_AGGREGATE`, or `SYSTEM` as applicable and route team-subset access to future team source.

---

SECTION_ID: PERMISSION_METADATA_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_CATALOG_BOUNDARY
- PERMISSION_METADATA_REQUIREMENTS

METADATA_REQUIREMENT:
Each permission in the active permission catalog should eventually have source-readable metadata.

PERMISSION_METADATA_FIELDS:
- permission ID
- human label
- category
- action type
- what it grants
- what it does not grant
- allowed scopes
- required prerequisites
- scope compatibility rules
- whether it is sensitive or high-risk
- whether future audit is required
- whether future UI legibility is required
- default role inclusion
- whether future source is required before implementation

BOUNDARY_RULE:
Permission metadata in AUTH-004 is source vocabulary only.

BOUNDARY_RULE:
AUTH-004 does not define a permission metadata schema, database schema, JSON shape, TypeScript type, claims structure, ACL structure, UI form model, validation implementation, or persistence implementation.

RULE_TYPE: REQUIREMENT
RULE_ID: PERMISSION_METADATA_MUST_BE_SOURCE_READABLE
APPLIES_TO:
- PERMISSION_CATALOG_BOUNDARY
- FUTURE_PERMISSION_CATALOG_EXTENSION
STATEMENT: Permission catalog entries should expose enough source-readable metadata for future source review to determine grants, non-grants, scopes, dependencies, risk, audit need, UI legibility need, default role inclusion, and future source blockers.
RATIONALE: Future permission work must be reviewable before it becomes implementation-facing.
ENFORCEMENT: Permission catalog extension work must add or update explicit metadata rather than relying on hidden implementation naming.

---

SECTION_ID: PERMISSION_DEPENDENCY_RELATIONSHIP_TYPES
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- PERMISSION_DEPENDENCY_BOUNDARY
- PERMISSION_RELATIONSHIP_VOCABULARY

DEPENDENCY_RELATIONSHIP_TYPE:
REQUIRES = Permission cannot be enabled unless the prerequisite permission is enabled.

DEPENDENCY_RELATIONSHIP_TYPE:
SCOPE_COMPATIBLE_WITH = Dependent permission cannot exceed the prerequisite permission's scope.

DEPENDENCY_RELATIONSHIP_TYPE:
DOES_NOT_GRANT = Permission explicitly does not grant adjacent behavior.

DEPENDENCY_RELATIONSHIP_TYPE:
HIGH_RISK = Permission is sensitive and likely requires future audit, additional validation, or special UI treatment.

DEPENDENCY_RELATIONSHIP_TYPE:
FUTURE_SOURCE_REQUIRED = Permission category exists as source vocabulary but cannot be implemented until its owning page, workflow, schema, UI, security, audit, or implementation source exists.

EXAMPLE_RELATIONSHIP:
`EXPORT_REPORTS` REQUIRES `VIEW_REPORTS`.

EXAMPLE_RELATIONSHIP:
`EXPORT_REPORTS` with `ALL_REPS` SCOPE_COMPATIBLE_WITH `VIEW_REPORTS` with `ALL_REPS` or another source-defined compatible or broader scope.

EXAMPLE_RELATIONSHIP:
`VIEW_REPORTS` DOES_NOT_GRANT `EXPORT_REPORTS`.

HIGH_RISK_EXAMPLES:
- exports
- Activity amendment
- official goal edits
- user management
- role management
- debug/view-as
- system refresh

---

SECTION_ID: PERMISSION_DEPENDENCY_AND_SCOPE_COMPATIBILITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_DEPENDENCY_BOUNDARY
- PERMISSION_SCOPE_BOUNDARY

DEPENDENCY_RULE:
A dependent permission cannot be enabled unless required prerequisite permissions are enabled.

DEPENDENCY_RULE:
A dependent permission cannot exceed the scope of its prerequisite permission unless a future ACTIVE source defines an explicit compatible-scope relationship.

DEPENDENCY_RULE:
View permission is required before edit, export, manage, amend, or inspect permissions.

DEPENDENCY_RULE:
Export permission is required separately from view permission.

DEPENDENCY_RULE:
Manage permission is required separately from view and edit permission.

DEPENDENCY_RULE:
Permission dependencies must remain source-defined and legible before a role is saved, applied, assigned, or treated as valid by future implementation source.

DEPENDENCY_RULE:
The system must not silently add, remove, upgrade, downgrade, or scope-expand permissions without user-facing explanation where future UI source defines role management.

RULE_TYPE: INVARIANT
RULE_ID: DEPENDENT_PERMISSION_REQUIRES_PREREQUISITES
APPLIES_TO:
- PERMISSION_DEPENDENCY_BOUNDARY
- FUTURE_ROLE_EDITOR_SOURCE
STATEMENT: A dependent permission cannot be enabled unless its required prerequisite permissions are enabled.
RATIONALE: Dependencies preserve explicit authority layering and prevent orphaned sensitive actions.
ENFORCEMENT: Future role-management source must make missing prerequisites visible and must not silently ignore dependency requirements.

RULE_TYPE: INVARIANT
RULE_ID: DEPENDENT_PERMISSION_SCOPE_CANNOT_EXCEED_PREREQUISITE
APPLIES_TO:
- PERMISSION_SCOPE_BOUNDARY
- FUTURE_ROLE_EDITOR_SOURCE
STATEMENT: A dependent permission cannot exceed the scope of its prerequisite permission unless future ACTIVE source defines explicit compatible or broader scope behavior.
RATIONALE: Scope escalation through dependent permissions would bypass visibility and action boundaries.
ENFORCEMENT: Future permission UI, schema, security, or authorization checks must enforce source-defined scope compatibility.

---

SECTION_ID: DEFAULT_ROLE_TEMPLATE_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEFAULT_ROLE_TEMPLATE_BOUNDARY
- ROLE_CAPABILITY_SEPARATION

DEFAULT_ROLE_TEMPLATE:
ROLE_ID: REP
ROLE_STATUS: LOCKED_DEFAULT
ROLE_PURPOSE: Own rep production experience, own Home: Rep Mode, own goals, private planning, stats, and activity, with limited agency summary context where source-defined.
DOES_NOT_GRANT: Cross-rep authority, manager authority, admin authority, export authority, amendment authority, official-goal-edit authority, user management, role management, team management, route authority, schema authority, security authority, or implementation authority.

DEFAULT_ROLE_TEMPLATE:
ROLE_ID: MANAGER
ROLE_STATUS: LOCKED_DEFAULT
ROLE_PURPOSE: Assigned-team visibility and future manager/team oversight where source-defined.
DEFAULT_SCOPE_PATTERN: Uses `ASSIGNED_TEAM` scope where applicable.
DOES_NOT_GRANT: Admin, all-rep, export, amendment, official-goal-edit, user-management, role-management, team-management, system, or implementation authority unless explicitly included in the role.

DEFAULT_ROLE_TEMPLATE:
ROLE_ID: ADMIN
ROLE_STATUS: LOCKED_DEFAULT
ROLE_PURPOSE: Broad agency/admin role that replaces a separate Agency Owner role.
DEFAULT_SCOPE_PATTERN: Uses `ALL_REPS`, `AGENCY_AGGREGATE`, and `SYSTEM` scopes where explicit permissions allow.
DOES_NOT_GRANT: Magic unrestricted authority, route authority, schema authority, security-rule authority, implementation authority, source approval, merge approval, or behavior not explicitly permissioned and source-defined.

DEFAULT_ROLE_TEMPLATE:
ROLE_ID: VIEWER
ROLE_STATUS: LOCKED_DEFAULT
ROLE_PURPOSE: Limited read-only access where explicitly permitted.
DEFAULT_SCOPE_PATTERN: Future-source-defined read-only scope.
DOES_NOT_GRANT: Edit, export, manage, amend, admin, operator, debug, system refresh, implementation, source approval, or merge authority by default.

DEFAULT_ROLE_TEMPLATE:
ROLE_ID: CUSTOM_ROLE
ROLE_STATUS: EDITABLE_CUSTOM
ROLE_PURPOSE: Editable role created from scratch or copied from a locked default role through future role-management source.
DEFAULT_SCOPE_PATTERN: Source-defined per permission.
DOES_NOT_GRANT: Direct user-level custom permission grants, default-role editing, silent default-role inheritance, schema authority, UI authority, claims/ACL/security authority, or implementation authority.

RULE_TYPE: INVARIANT
RULE_ID: ADMIN_REPLACES_AGENCY_OWNER_ROLE
APPLIES_TO:
- DEFAULT_ROLE_TEMPLATE_BOUNDARY
STATEMENT: Admin is the broad top default role; AUTH-004 does not create a separate Agency Owner role.
RATIONALE: A separate Agency Owner role would create unnecessary role taxonomy drift before source requires it.
ENFORCEMENT: Future role-template source must route owner-like needs through Admin or create explicit ACTIVE source before adding another top role.

---

SECTION_ID: DEFAULT_ROLE_STARTING_PROFILES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEFAULT_ROLE_PROFILE_BOUNDARY
- PERMISSION_CATALOG_BOUNDARY

PROFILE_BOUNDARY:
Default role starting profiles are source guidance only and are not implementation records, database seed data, claims, ACLs, role fixtures, tests, or executable configuration.

DEFAULT_ROLE_PROFILE:
ROLE_ID: REP
STARTING_PERMISSIONS:
- `VIEW_HOME_REP_MODE` with `OWN_REP`
- `VIEW_HOME_AGENCY_SUMMARY_COMPACT` with `AGENCY_AGGREGATE`
- `VIEW_OWN_GOALS` with `OWN_REP`
- `EDIT_OWN_PRIVATE_PLANNING` with `OWN_REP`
- `VIEW_PRIVATE_PLANNING` with `OWN_REP`
- `VIEW_OWN_STATS` with `OWN_REP`
- `VIEW_OWN_ACTIVITY` with `OWN_REP`
- `EDIT_OWN_RECENT_ACTIVITY` with `OWN_REP`
- `VIEW_LEADERBOARD` with rep/source-defined scope if future leaderboard source allows
- `VIEW_LEADERBOARD_PREVIEW` if future source allows
- `VIEW_COMPETITION_STANDINGS` with own-rep/source-defined scope where future competition source allows
- `VIEW_HALL_OF_FAME` with source-defined scope where future competition source allows

DEFAULT_ROLE_PROFILE:
ROLE_ID: MANAGER
STARTING_PERMISSIONS:
- `VIEW_HOME_TEAM_OVERVIEW` with `ASSIGNED_TEAM`
- `VIEW_HOME_AGENCY_OVERVIEW` with `AGENCY_AGGREGATE` for Home Operating Overview Mode shared agency context
- `VIEW_REP_LIST` with `ASSIGNED_TEAM`
- `VIEW_REP_PROFILE` with `ASSIGNED_TEAM`
- `VIEW_REP_DATA` with `ASSIGNED_TEAM`
- `VIEW_REP_OFFICIAL_GOALS` with `ASSIGNED_TEAM`
- `VIEW_AGENCY_GOALS` with `AGENCY_AGGREGATE` for Home Operating Overview Mode shared agency context
- `VIEW_REP_STATS` with `ASSIGNED_TEAM`
- `VIEW_TEAM_STATS` with `ASSIGNED_TEAM`
- `VIEW_REP_ACTIVITY` with `ASSIGNED_TEAM`
- `VIEW_AGENCY_DATA` with `AGENCY_AGGREGATE` for Home Operating Overview Mode shared agency context
- `VIEW_AGENCY_OVERVIEW` with `AGENCY_AGGREGATE` for Home Operating Overview Mode shared agency context
- `VIEW_AGENCY_ITEM_TOTAL` with `AGENCY_AGGREGATE` for Home Operating Overview Mode shared agency context
- `VIEW_AGENCY_GOAL_PROGRESS` with `AGENCY_AGGREGATE` for Home Operating Overview Mode shared agency context
- `VIEW_AGENCY_REP_SUMMARY` with `ASSIGNED_TEAM` for Home Operating Overview Mode rep summary focus
- `VIEW_LEADERBOARD` with assigned-team/source-defined scope or agency aggregate weekly competition preview scope if future leaderboard source allows
- `VIEW_LEADERBOARD_PREVIEW` with compatible scope where future source allows
- `VIEW_HOME_LEADERBOARD_PREVIEW` with compatible scope where future Home and leaderboard source allows
- `VIEW_COMPETITION_STANDINGS` with assigned-team/source-defined scope or agency aggregate weekly competition preview scope where future competition source allows
- `VIEW_HALL_OF_FAME` with compatible source-defined scope where future competition source allows
- `VIEW_REPORTS` with `ASSIGNED_TEAM` if future report source allows
DEFAULT_EXCLUSION:
Manager has no export by default unless later ACTIVE source changes the Manager default role.

DEFAULT_ROLE_PROFILE:
ROLE_ID: ADMIN
STARTING_PERMISSIONS:
- `VIEW_HOME_AGENCY_OVERVIEW` with `AGENCY_AGGREGATE`
- `VIEW_REP_LIST` with `ALL_REPS`
- `VIEW_REP_PROFILE` with `ALL_REPS`
- `VIEW_REP_DETAIL` with `ALL_REPS` if future source allows
- `VIEW_REP_DATA` with `ALL_REPS`
- `VIEW_REP_OFFICIAL_GOALS` with `ALL_REPS`
- `VIEW_AGENCY_GOALS` with `AGENCY_AGGREGATE`
- `VIEW_REP_STATS` with `ALL_REPS`
- `VIEW_AGENCY_STATS` with `AGENCY_AGGREGATE`
- `VIEW_STATS_TRENDS` with compatible all-rep or agency scope
- `VIEW_REP_ACTIVITY` with `ALL_REPS`
- `AMEND_ACTIVITY` with `ALL_REPS` only for the same-agency ADMIN overlay in ACTIVE B086: revision-checked existing-row amendment and, after B086's separately reviewed source expansion is adopted, expected-absent creation of one eligible nonfuture day. B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY proposes compatibility for every currently valid, active, same-agency locked ADMIN assignment, including compatible legacy assignments, without a stored template-version upgrade. That proposal replaces the former versioned assignment-transition prerequisite only after separate source adoption and bounded runtime authorization; this source entry changes no live assignment or permission and preserves B086's actor, target, date, conflict and trace boundaries.
- `VIEW_ACTIVITY_AUDIT` with `ALL_REPS` if future source allows
- `VIEW_LEADERBOARD` with agency/source-defined scope
- `VIEW_LEADERBOARD_PREVIEW` with compatible scope
- `VIEW_COMPETITION_STANDINGS` with agency/source-defined scope where future competition source allows
- `VIEW_HALL_OF_FAME` with agency/source-defined scope where future competition source allows
- `VIEW_COMPETITION_SETUP` with `SYSTEM` where future competition setup source allows
- `MANAGE_COMPETITION_SETUP` with `SYSTEM` where future competition setup source allows
- `VIEW_COMPETITION_AUDIT` with `SYSTEM` where future competition audit/history source allows
- `MANAGE_COMPETITION_FINALIZATION` with `SYSTEM` where future competition finalization source allows
- `VIEW_REPORTS` with `ALL_REPS` and/or `AGENCY_AGGREGATE`
- `VIEW_REP_REPORTS` with `ALL_REPS`
- `VIEW_AGENCY_REPORTS` with `AGENCY_AGGREGATE`
- `EXPORT_REPORTS` with compatible report scope
- `EXPORT_REP_DATA` with `ALL_REPS`
- `EXPORT_AGENCY_DATA` with `AGENCY_AGGREGATE`
- `VIEW_EXPORT_HISTORY` if future source allows
- `VIEW_USERS` with `SYSTEM`
- `MANAGE_USERS` with `SYSTEM`
- `VIEW_ROLES` with `SYSTEM`
- `COPY_DEFAULT_ROLE` with `SYSTEM`
- `CREATE_CUSTOM_ROLE` with `SYSTEM`
- `EDIT_CUSTOM_ROLE` with `SYSTEM`
- `DELETE_CUSTOM_ROLE` with `SYSTEM`
- `ASSIGN_ROLE_TO_USER` with `SYSTEM`
- `VIEW_TEAM_ASSIGNMENTS` with `SYSTEM`
- `MANAGE_TEAM_ASSIGNMENTS` with `SYSTEM`
- `VIEW_TEAMS` with `SYSTEM`
- `CREATE_TEAM` with `SYSTEM`
- `EDIT_TEAM` with `SYSTEM`
- `DEACTIVATE_TEAM` with `SYSTEM`
- `VIEW_ADMIN_TOOLS` with `SYSTEM`
- `VIEW_AUDIT_LOG` with `SYSTEM`
- `VIEW_SYSTEM_HEALTH` with `SYSTEM`
- `VIEW_DATA_FRESHNESS` with `SYSTEM`
- `INSPECT_PERMISSION_RESOLUTION` with `SYSTEM`
- `DEBUG_VIEW_AS` with `SYSTEM` if future source allows
- `RUN_MANUAL_REFRESH` with `SYSTEM` if future source allows
- `VIEW_SETTINGS` with `SYSTEM`
- `VIEW_ORG_SETTINGS` with `SYSTEM`
- `MANAGE_ORG_SETTINGS` with `SYSTEM`
- `VIEW_INTEGRATION_STATUS` with `SYSTEM`
- `MANAGE_INTEGRATIONS` with `SYSTEM`
- `VIEW_AGENCY_SETUP` with `SYSTEM`
- `VIEW_REP_SETUP` with `ALL_REPS`
- `CREATE_REP` with `SYSTEM`
- `EDIT_REP_DETAILS` with `ALL_REPS`
- `VIEW_GOAL_PROFILES` with `SYSTEM`
- `MANAGE_GOAL_PROFILES` with `SYSTEM`
- `ASSIGN_GOAL_PROFILE_TO_REP` with `SYSTEM`
- `VIEW_GOOGLE_ACCOUNT_LINK` with `SYSTEM`
- `MANAGE_GOOGLE_ACCOUNT_LINK` with `SYSTEM`
- `VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` with `SYSTEM`
- `VIEW_AGENCY_ITEM_OVERRIDE` with `SYSTEM`
- `SET_AGENCY_ITEM_OVERRIDE` with `SYSTEM`
- `CLEAR_AGENCY_ITEM_OVERRIDE` with `SYSTEM`
- `VIEW_AGENCY_ITEM_OVERRIDE_HISTORY` with `SYSTEM`

DEFAULT_ROLE_PROFILE:
ROLE_ID: VIEWER
STARTING_PERMISSIONS:
- read-only permissions only
- exact view scope remains future-source-defined
- `VIEW_LEADERBOARD` with compatible source-defined scope where future leaderboard source allows
- `VIEW_LEADERBOARD_PREVIEW` with compatible source-defined scope where future leaderboard source allows
- `VIEW_HOME_LEADERBOARD_PREVIEW` with compatible source-defined scope where future Home and leaderboard source allows
- `VIEW_COMPETITION_STANDINGS` with compatible source-defined scope where future competition source allows
- `VIEW_HALL_OF_FAME` with compatible source-defined scope where future competition source allows
DEFAULT_EXCLUSION:
Viewer has no edit, export, manage, amend, debug, operator, admin, or implementation permissions by default.

---

SECTION_ID: B064_PERMISSION_MAPPING_CLARIFICATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEFAULT_ROLE_PROFILE_BOUNDARY
- HOME_OPERATING_OVERVIEW_PERMISSION_MAPPING

CLARIFICATION:
ZPE-BUILD-064 requires Manager default-role vocabulary to distinguish Home Operating Overview Mode shared agency aggregate context from Manager assigned-team rep focus.

CLARIFICATION:
Manager agency aggregate permissions for Home Operating Overview Mode are limited to shared agency operating context, including agency totals, agency goal context, agency Sold Allstate Items goal progress, and universal weekly competition preview where future source allows.

CLARIFICATION:
Manager agency aggregate Home context does not grant all-rep row detail, all-rep reports, exports, Rep Detail, private planning visibility, Activity amendment, admin/operator tools, agency true-up, manual agency item override, team-builder authority, team-assignment authority, or implementation authority.

CLARIFICATION:
Manager rep summary focus under Home Operating Overview Mode remains `ASSIGNED_TEAM` by default and must not silently fall back to all reps when no assigned team is source-resolved.

CLARIFICATION:
Universal weekly competition preview visibility is placement or podium context only. It does not grant deeper all-rep operational access, competition scoring, leaderboard mechanics, compensation, report/export behavior, or competition management.

CLARIFICATION:
Viewer leaderboard and Home leaderboard preview inclusions are future-source-dependent read-only preview vocabulary only. They do not grant edit, export, manage, amend, debug, operator, admin, report, or implementation permissions.

RULE_TYPE: INVARIANT
RULE_ID: B064_MANAGER_AGENCY_CONTEXT_NOT_ALL_REP_ACCESS
APPLIES_TO:
- MANAGER
- AGENCY_AGGREGATE
- HOME_OPERATING_OVERVIEW_MODE
STATEMENT: Manager `AGENCY_AGGREGATE` Home Operating Overview permissions are shared agency context only and must not be interpreted as all-rep operational detail access.
RATIONALE: B064 needs managers to see agency operating context while preserving assigned-team rep focus.
ENFORCEMENT: Future source and implementation planning must preserve separate `AGENCY_AGGREGATE`, `ASSIGNED_TEAM`, and `ALL_REPS` meanings.

---

SECTION_ID: COMPETITION_PERMISSION_MAPPING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEFAULT_ROLE_PROFILE_BOUNDARY
- COMPETITION_PERMISSION_CATALOG_BOUNDARY
- SOURCE_ONLY_AUTHORIZATION_VOCABULARY

CLARIFICATION:
ZPE-COMPETITION-001 requires authorization vocabulary that distinguishes generic leaderboard visibility from competition standings visibility, Hall of Fame visibility, competition setup visibility, competition setup management, competition audit visibility, and competition finalization management.

CLARIFICATION:
`VIEW_LEADERBOARD` and `VIEW_LEADERBOARD_PREVIEW` remain generic leaderboard/preview visibility vocabulary and must not be interpreted as competition setup, competition audit, finalization, reopen, refinalization, report/export, compensation, schema, security, route guard, or implementation authority.

CLARIFICATION:
`VIEW_COMPETITION_STANDINGS` is competition standings visibility only. It may expose source-approved standings and selected scoring metric values only where competition and authorization source allow, and it must not grant broader Activity row detail, Household Detail, setup management, reports, exports, compensation, or implementation authority.

CLARIFICATION:
`VIEW_HALL_OF_FAME` is finalized historical competition result visibility only. It must not grant live leaderboard management, setup authority, all-rep operational detail, report/export authority, compensation authority, or implementation authority.

CLARIFICATION:
`VIEW_COMPETITION_SETUP`, `MANAGE_COMPETITION_SETUP`, `VIEW_COMPETITION_AUDIT`, and `MANAGE_COMPETITION_FINALIZATION` are future-source-dependent high-risk competition administration vocabulary. They do not define setup UI, audit UI, finalization workflow implementation, reopen/refinalize implementation, schema, route guards, security rules, claims, or ACLs.

RULE_TYPE: INVARIANT
RULE_ID: COMPETITION_VIEW_PERMISSIONS_DO_NOT_GRANT_MANAGE_AUTHORITY
APPLIES_TO:
- COMPETITION_PERMISSION_CATALOG_BOUNDARY
- VISIBILITY_ACTION_SEPARATION
STATEMENT: Competition view permissions must not grant setup, manage, audit mutation, finalization, reopen, refinalization, export, report, compensation, schema, security, route guard, UI, or implementation authority.
RATIONALE: Competition visibility and competition action authority must remain separate.
ENFORCEMENT: Future implementation planning must route through competition source and authorization source before any competition access behavior is implemented.

---

SECTION_ID: B065_AGENCY_SETUP_PERMISSION_MAPPING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DEFAULT_ROLE_PROFILE_BOUNDARY
- AGENCY_SETUP_PERMISSION_CATALOG_BOUNDARY

CLARIFICATION:
ZPE-BUILD-065 requires Agency Setup vocabulary for admin-facing setup/configuration access, including Agency Setup visibility, Rep Setup visibility, rep create/edit entry points, goal profile setup, Google account link status/linking, and future Allstate Item Override entry-point visibility.

CLARIFICATION:
Agency Setup permission vocabulary is source-only. It does not define route guards, claims, security rules, role schema, permission schema, UI implementation, schema, Google provisioning, team assignment implementation, role assignment implementation, goal profile implementation, or Allstate override authority.

CLARIFICATION:
`VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` is entry-point visibility only. It does not grant manual override authority, override math, display precedence, expiration, audit, downstream consumer authority, or implementation permission.

CLARIFICATION:
After OUTPUT-003, Agency Allstate Item Override permission vocabulary includes `VIEW_AGENCY_ITEM_OVERRIDE`, `SET_AGENCY_ITEM_OVERRIDE`, `CLEAR_AGENCY_ITEM_OVERRIDE`, and `VIEW_AGENCY_ITEM_OVERRIDE_HISTORY` as source-only permission IDs. OUTPUT-003 owns the output authority, display precedence, caught-up behavior, provenance, consumers, non-consumers, and audit/history future source requirements.

CLARIFICATION:
Goal profile permission vocabulary is separate from role permission vocabulary. Permission roles control see/do authority; goal profiles control production expectation defaults; individual goal overrides are future goals/setup exceptions.

RULE_TYPE: INVARIANT
RULE_ID: B065_AGENCY_SETUP_PERMISSIONS_DO_NOT_IMPLEMENT_SETUP
APPLIES_TO:
- AGENCY_SETUP_PERMISSION_CATALOG_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Agency Setup permission IDs in AUTH-004 are access vocabulary only and do not implement Agency Setup, Google account linking, role assignment, goal profile assignment, team assignment, or Allstate Item Override behavior.
RATIONALE: Permission vocabulary must exist before implementation planning without becoming implementation approval.
ENFORCEMENT: Future setup implementation requests must route through B065 plus owning authorization, identity, lifecycle, goals, team, computation, output, schema, auth/security, and implementation source as applicable.

---

SECTION_ID: OUTPUT_003_AGENCY_ITEM_OVERRIDE_PERMISSION_MAPPING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ITEM_OVERRIDE_PERMISSION_CATALOG_BOUNDARY
- PERMISSION_DEPENDENCY_BOUNDARY

CLARIFICATION:
ZPE-OUTPUT-003 requires permission vocabulary for viewing, setting, clearing, and viewing history for Agency Allstate Item Override context.

CLARIFICATION:
Agency Item Override permissions are source-only access vocabulary. They do not define output math, display precedence, expiration, audit storage, history storage, UI implementation, schema, permission checks, route guards, security rules, API behavior, or implementation.

CLARIFICATION:
`VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` remains entry-point visibility only and does not grant `VIEW_AGENCY_ITEM_OVERRIDE`, `SET_AGENCY_ITEM_OVERRIDE`, `CLEAR_AGENCY_ITEM_OVERRIDE`, or `VIEW_AGENCY_ITEM_OVERRIDE_HISTORY`.

CLARIFICATION:
`VIEW_AGENCY_ITEM_OVERRIDE` does not grant set, clear, history, schema, UI, route guard, security-rule, or implementation authority.

CLARIFICATION:
`SET_AGENCY_ITEM_OVERRIDE` and `CLEAR_AGENCY_ITEM_OVERRIDE` are separate high-risk action permissions. Set does not grant clear, and clear does not grant set unless future ACTIVE source explicitly defines that relationship.

CLARIFICATION:
`VIEW_AGENCY_ITEM_OVERRIDE_HISTORY` does not grant set or clear authority.

RULE_TYPE: INVARIANT
RULE_ID: OUTPUT_003_PERMISSION_VOCABULARY_DOES_NOT_IMPLEMENT_OVERRIDE
APPLIES_TO:
- AGENCY_ITEM_OVERRIDE_PERMISSION_CATALOG_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Agency Item Override permission IDs in AUTH-004 are source vocabulary only and do not implement Agency Allstate Item Override output authority, display precedence, audit/history, storage, UI, permission checks, route guards, security rules, or runtime behavior.
RATIONALE: Permission vocabulary must exist before implementation planning without becoming implementation approval.
ENFORCEMENT: Future Agency Item Override implementation requests must route through OUTPUT-003, AUTH-004, audit/history source, schema/auth/security source, and exact human implementation approval before execution.

---

SECTION_ID: INITIAL_PERMISSION_CATALOG_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- INITIAL_PERMISSION_CATALOG_BOUNDARY
- SOURCE_ONLY_AUTHORIZATION_VOCABULARY

CATALOG_BOUNDARY:
The initial permission catalog is source-controlled, extendable permission vocabulary.

CATALOG_BOUNDARY:
The initial permission catalog is detailed enough to guide future page/source work but must not be treated as final schema, final implementation authority, executable configuration, database seed data, claims values, ACL entries, route guards, security rules, UI controls, tests, or runtime behavior.

CATALOG_BOUNDARY:
Permission IDs in this catalog are stable source vocabulary until superseded or amended by future ACTIVE source.

CATALOG_BOUNDARY:
Permission IDs may be extended by future source only when the future page, section, action, export, mutation, report, admin tool, selected-scope behavior, private/protected section, or role-sensitive display behavior cannot map to an existing active permission.

---

SECTION_ID: INITIAL_PERMISSION_CATALOG
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- INITIAL_PERMISSION_CATALOG
- PERMISSION_CATALOG_BOUNDARY

CATALOG_CATEGORY:
HOME_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_HOME_REP_MODE
LABEL: View Home Rep Mode
ACTION_TYPE: VIEW
GRANTS: Allows viewing own rep-facing Home mode where identity and visibility allow.
DOES_NOT_GRANT: Manager Home mode, Admin Home mode, cross-rep Home visibility, action authority, route implementation, or mode resolver behavior.
ALLOWED_SCOPES:
- OWN_REP
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_HOME_AGENCY_SUMMARY_COMPACT
LABEL: View Home Agency Summary Compact
ACTION_TYPE: VIEW
GRANTS: Allows compact agency summary context on rep-facing Home where future Home source allows.
DOES_NOT_GRANT: Row-level all-rep detail, reports, exports, agency overview mode, or admin/operator context.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_HOME_REP_MODE where displayed inside Home: Rep Mode
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_HOME_TEAM_OVERVIEW
LABEL: View Home Team Overview
ACTION_TYPE: VIEW
GRANTS: Allows future team-scoped Home overview.
DOES_NOT_GRANT: All-rep Home overview, team management, reports, exports, selected-rep permission scope, or route implementation.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
REQUIRES:
- VIEW_REP_DATA with ASSIGNED_TEAM where team rep data is shown
DEFAULT_ROLE_INCLUSION:
- MANAGER
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_HOME_AGENCY_OVERVIEW
LABEL: View Home Agency Overview
ACTION_TYPE: VIEW
GRANTS: Allows future agency-level Home overview.
DOES_NOT_GRANT: Row-level all-rep detail unless paired with scoped rep data permissions, reports, exports, admin tools, or route implementation.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_DATA
DEFAULT_ROLE_INCLUSION:
- MANAGER with AGENCY_AGGREGATE for Home Operating Overview Mode shared agency context
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_HOME_LEADERBOARD_PREVIEW
LABEL: View Home Leaderboard Preview
ACTION_TYPE: VIEW
GRANTS: Allows compact Home leaderboard or podium preview where future leaderboard/Home source allows.
DOES_NOT_GRANT: Full leaderboard surface, ranking implementation, scoring, competition setup, or leaderboard management.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_LEADERBOARD
SCOPE_COMPATIBLE_WITH:
- VIEW_LEADERBOARD
DEFAULT_ROLE_INCLUSION:
- REP where future source allows
- MANAGER where future source allows
- ADMIN where future source allows
- VIEWER where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_HOME_ADMIN_OPERATOR_CONTEXT
LABEL: View Home Admin Operator Context
ACTION_TYPE: VIEW
GRANTS: Allows future admin/operator Home context if defined.
DOES_NOT_GRANT: Admin Home mode definition, admin action authority, debug authority, user management, role management, route implementation, or unrestricted authority.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ADMIN_TOOLS
DEFAULT_ROLE_INCLUSION:
- ADMIN where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
REP_DATA_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_LIST
LABEL: View Rep List
ACTION_TYPE: VIEW
GRANTS: Allows viewing the list of reps available within assigned scope.
DOES_NOT_GRANT: Rep profile detail, rep production data, rep record management, user management, or selected-rep permission grants.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_PROFILE
LABEL: View Rep Profile
ACTION_TYPE: VIEW
GRANTS: Allows viewing basic rep profile/status.
DOES_NOT_GRANT: Broad production data, private planning, official goal editing, rep record management, or status management.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_LIST
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_DETAIL
LABEL: View Rep Detail
ACTION_TYPE: VIEW
GRANTS: Allows future selected/scoped rep detail view if future source defines it.
DOES_NOT_GRANT: Edit authority, private planning visibility, reports, exports, or selected-rep permission scope.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_PROFILE
DEFAULT_ROLE_INCLUSION:
- ADMIN with ALL_REPS where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_DATA
LABEL: View Rep Data
ACTION_TYPE: VIEW
GRANTS: Allows viewing rep production data broadly.
DOES_NOT_GRANT: Editing, exporting, official goal editing, Activity amendment, private planning visibility, or reports.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_PROFILE
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_REP_RECORDS
LABEL: Manage Rep Records
ACTION_TYPE: MANAGE
GRANTS: Allows future create, edit, or deactivate rep records if source defines it.
DOES_NOT_GRANT: User account management, role assignment, status semantics outside lifecycle source, schema design, or implementation.
ALLOWED_SCOPES:
- ALL_REPS
REQUIRES:
- VIEW_REP_LIST
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_REP_STATUS
LABEL: Manage Rep Status
ACTION_TYPE: MANAGE
GRANTS: Allows future change of active/inactive/status-type rep fields if source defines it.
DOES_NOT_GRANT: Lifecycle doctrine changes, historical rep deletion, rep ID reuse, user management, or implementation.
ALLOWED_SCOPES:
- ALL_REPS
REQUIRES:
- VIEW_REP_PROFILE
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
GOALS_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_OWN_GOALS
LABEL: View Own Goals
ACTION_TYPE: VIEW
GRANTS: Allows viewing own official goals.
DOES_NOT_GRANT: Private planning edit, other-rep goals, agency goals, official goal editing, or goal management.
ALLOWED_SCOPES:
- OWN_REP
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_OFFICIAL_GOALS
LABEL: View Rep Official Goals
ACTION_TYPE: VIEW
GRANTS: Allows viewing selected/scoped rep official goals.
DOES_NOT_GRANT: Editing official goals, private planning visibility, agency goal management, or exports.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_PROFILE
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_GOALS
LABEL: View Agency Goals
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency-level goals.
DOES_NOT_GRANT: Managing agency goals, rep official goal editing, reports, exports, or agency true-up.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_DATA
DEFAULT_ROLE_INCLUSION:
- MANAGER with AGENCY_AGGREGATE for Home Operating Overview Mode shared agency context
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: EDIT_OWN_PRIVATE_PLANNING
LABEL: Edit Own Private Planning
ACTION_TYPE: EDIT
GRANTS: Allows editing own private planning target/assumptions where Goals source allows.
DOES_NOT_GRANT: Official goal editing, manager/admin visibility into another rep's private planning, agency goal editing, or persistence schema.
ALLOWED_SCOPES:
- OWN_REP
REQUIRES:
- VIEW_OWN_GOALS
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_PRIVATE_PLANNING
LABEL: View Private Planning
ACTION_TYPE: VIEW
GRANTS: Allows viewing private planning section.
DOES_NOT_GRANT: Manager/admin visibility into another rep's private planning by default, official goal editing, private planning mutation, reports, or exports.
ALLOWED_SCOPES:
- OWN_REP
REQUIRES:
- VIEW_OWN_GOALS for own planning
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: EDIT_OFFICIAL_REP_GOALS
LABEL: Edit Official Rep Goals
ACTION_TYPE: EDIT
GRANTS: Allows editing official rep goals where future source authorizes.
DOES_NOT_GRANT: Agency goal management, private planning access, schema, route guards, implementation, or agency true-up.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_OFFICIAL_GOALS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_AGENCY_GOALS
LABEL: Manage Agency Goals
ACTION_TYPE: MANAGE
GRANTS: Allows editing agency-level goals where future source authorizes.
DOES_NOT_GRANT: Agency true-up/manual override, official rep goal editing unless separately granted, schema, security, or implementation.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_GOALS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
STATS_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_OWN_STATS
LABEL: View Own Stats
ACTION_TYPE: VIEW
GRANTS: Allows viewing own Stats page.
DOES_NOT_GRANT: Other-rep stats, team stats, agency stats, exports, reports, or analytics implementation.
ALLOWED_SCOPES:
- OWN_REP
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_STATS
LABEL: View Rep Stats
ACTION_TYPE: VIEW
GRANTS: Allows viewing selected/scoped rep stats.
DOES_NOT_GRANT: Team aggregate stats, agency aggregate stats, exports, reports, or private planning visibility.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_DATA
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_TEAM_STATS
LABEL: View Team Stats
ACTION_TYPE: VIEW
GRANTS: Allows viewing team aggregate stats.
DOES_NOT_GRANT: Team management, all-rep stats, exports, or selected-rep arbitrary subsets.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
REQUIRES:
- VIEW_REP_STATS
SCOPE_COMPATIBLE_WITH:
- VIEW_REP_STATS with ASSIGNED_TEAM
DEFAULT_ROLE_INCLUSION:
- MANAGER
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_STATS
LABEL: View Agency Stats
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency aggregate stats.
DOES_NOT_GRANT: Row-level all-rep detail, exports, reports, or agency true-up.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_DATA
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_STATS_TRENDS
LABEL: View Stats Trends
ACTION_TYPE: VIEW
GRANTS: Allows viewing trend/baseline comparisons where Stats source allows.
DOES_NOT_GRANT: Formula ownership, analytics implementation, exports, or reports.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_REP_STATS or VIEW_AGENCY_STATS
SCOPE_COMPATIBLE_WITH:
- prerequisite scope
DEFAULT_ROLE_INCLUSION:
- ADMIN with compatible all-rep/agency scope
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_STATS_ACHIEVEMENTS
LABEL: View Stats Achievements
ACTION_TYPE: VIEW
GRANTS: Allows viewing achievements/personal bests where Stats source allows.
DOES_NOT_GRANT: Competition scoring, leaderboard ranking, compensation, exports, or reports.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_STATS
SCOPE_COMPATIBLE_WITH:
- VIEW_REP_STATS
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
ACTIVITY_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_OWN_ACTIVITY
LABEL: View Own Activity
ACTION_TYPE: VIEW
GRANTS: Allows viewing own Activity rows. B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY supplies the bounded own-Rep calendar/availability read interpretation, including authorized future calendar declarations inside the verified selected month. Read authority alone does not permit calendar or availability writes.
DOES_NOT_GRANT: Other-rep Activity rows, Activity amendment, audit access, Household Detail elevated review, reports, or exports.
ALLOWED_SCOPES:
- OWN_REP
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_ACTIVITY
LABEL: View Rep Activity
ACTION_TYPE: VIEW
GRANTS: Allows viewing selected/scoped rep Activity rows. B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY supplies the bounded calendar/availability read interpretation only for the B086 same-agency ADMIN overlay, including authorized future calendar declarations inside the verified selected month, without expanding MANAGER, VIEWER or custom-role access. Read authority alone does not permit calendar or availability writes.
DOES_NOT_GRANT: Activity amendment, correction management, audit access, exports, reports, or selected-rep permission scope.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_PROFILE
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: EDIT_OWN_RECENT_ACTIVITY
LABEL: Edit Own Recent Activity
ACTION_TYPE: EDIT
GRANTS: Allows editing own current-month plus previous-two-calendar-month Activity rows where Activity source allows. B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY supplies the bounded own-Rep working-date SET/REMOVE and availability declaration exception, preserving the existing past self-edit cutoff while permitting advance calendar declarations only inside the verified selected month. This calendar-only exception never permits future Activity. Calendar and availability changes require distinct version, audit and idempotency state and are not Activity CREATE/AMEND operations.
DOES_NOT_GRANT: Older Activity amendment, other-rep Activity edit, correction workflow management, audit access, reports, or exports.
ALLOWED_SCOPES:
- OWN_REP
REQUIRES:
- VIEW_OWN_ACTIVITY
DEFAULT_ROLE_INCLUSION:
- REP
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: AMEND_ACTIVITY
LABEL: Amend Activity
ACTION_TYPE: AMEND
GRANTS: Allows future amendment/correction of Activity rows beyond self-edit boundary where Activity source allows. B086's separately adopted scoped exception also permits an authorized ADMIN to create one expected-absent eligible nonfuture same-agency Rep day under the same high-risk permission, with distinct CREATE trace; the permission label and ACTION_TYPE do not redefine that CREATE as an amendment. B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY supplies separate working-date SET/REMOVE and availability declaration exceptions only for a currently authorized B086 ADMIN with ALL_REPS scope within the actor's agency, preserving B086 target eligibility while permitting advance calendar declarations only inside the verified selected month. B086 Activity creation/amendment remains subject to its nonfuture limits. Calendar and availability changes require distinct version, audit and idempotency state and are not Activity CREATE/AMEND operations.
DOES_NOT_GRANT: Correction or create workflow implementation, audit table implementation, official completion bypass, schema, reports, exports, bulk backfill, or unrestricted admin amendment or creation.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_ACTIVITY
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN with ALL_REPS only for the ACTIVE B086 same-agency overlay; B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY proposes compatibility for valid active same-agency locked ADMIN assignments, including compatible legacy assignments, without a stored template-version upgrade, subject to separate source adoption and bounded runtime authorization; no live grant follows from this candidate or source adoption alone
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES
B086_SCOPED_SOURCE_EXCEPTION: ACTIVE B086 supplies the source only for its stated ADMIN overlay: revision-checked amendment of a saved row and, once B086's reviewed absent-day expansion is adopted, expected-absent creation of one eligible nonfuture same-agency Rep Activity day without an extra historical cutoff. Any MANAGER, other-scope, bulk backfill or broader correction use still requires later ACTIVE source and a separate human implementation decision. This pointer does not activate a live permission or authorize implementation against an unmerged source candidate.

PERMISSION_ENTRY:
PERMISSION_ID: REVIEW_HOUSEHOLD_DETAIL
LABEL: Review Household Detail
ACTION_TYPE: REVIEW
GRANTS: Allows reviewing Household Detail rows where Activity/Household Detail source allows.
DOES_NOT_GRANT: Household Detail storage, privacy behavior, report/export behavior, amendment authority, or separate Household Detail page.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_ACTIVITY
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_ACTIVITY_AUDIT
LABEL: View Activity Audit
ACTION_TYPE: VIEW
GRANTS: Allows viewing Activity audit/trace context where source allows.
DOES_NOT_GRANT: Amendment authority, correction management, audit schema, export history, or debug/view-as authority.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_ACTIVITY
SCOPE_COMPATIBLE_WITH:
- VIEW_REP_ACTIVITY
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN with ALL_REPS where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_ACTIVITY_CORRECTIONS
LABEL: Manage Activity Corrections
ACTION_TYPE: MANAGE
GRANTS: Allows future correction/supersession workflow management where Activity source allows.
DOES_NOT_GRANT: Correction workflow implementation, schema, admin route, report/export behavior, or official-completion bypass.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_ACTIVITY_AUDIT
- AMEND_ACTIVITY
SCOPE_COMPATIBLE_WITH:
- VIEW_ACTIVITY_AUDIT
- AMEND_ACTIVITY
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
LEADERBOARD_COMPETITION_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_LEADERBOARD
LABEL: View Leaderboard
ACTION_TYPE: VIEW
GRANTS: Allows viewing leaderboard surface where future source allows.
DOES_NOT_GRANT: Competition scoring, leaderboard settings, exports, compensation, or ranking formula ownership.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- AGENCY_AGGREGATE
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- REP where future source allows
- MANAGER where future source allows
- ADMIN where future source allows
- VIEWER where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_LEADERBOARD_PREVIEW
LABEL: View Leaderboard Preview
ACTION_TYPE: VIEW
GRANTS: Allows compact leaderboard preview/podium where future source allows.
DOES_NOT_GRANT: Full leaderboard, scoring, settings, exports, or competition management.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_LEADERBOARD
SCOPE_COMPATIBLE_WITH:
- VIEW_LEADERBOARD
DEFAULT_ROLE_INCLUSION:
- REP where future source allows
- MANAGER where future source allows
- ADMIN where future source allows
- VIEWER where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_COMPETITION_STANDINGS
LABEL: View Competition Standings
ACTION_TYPE: VIEW
GRANTS: Allows viewing competition standings, ranking context, and source-approved competition scoring metric values where competition source allows.
DOES_NOT_GRANT: Competition setup, finalization, reopen/refinalization, audit mutation, full Activity row detail, Household Detail, reports, exports, compensation, schema, route guards, security rules, or implementation.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_LEADERBOARD
SCOPE_COMPATIBLE_WITH:
- VIEW_LEADERBOARD
DEFAULT_ROLE_INCLUSION:
- REP where future competition source allows
- MANAGER where future competition source allows
- ADMIN where future competition source allows
- VIEWER where future competition source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_HALL_OF_FAME
LABEL: View Hall of Fame
ACTION_TYPE: VIEW
GRANTS: Allows viewing finalized historical competition results where competition source allows.
DOES_NOT_GRANT: Live standings management, setup management, finalization, reopen/refinalization, full Activity row detail, reports, exports, compensation, schema, route guards, security rules, or implementation.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_LEADERBOARD
SCOPE_COMPATIBLE_WITH:
- VIEW_LEADERBOARD
DEFAULT_ROLE_INCLUSION:
- REP where future competition source allows
- MANAGER where future competition source allows
- ADMIN where future competition source allows
- VIEWER where future competition source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_RANK_INDICATOR
LABEL: View Rep Rank Indicator
ACTION_TYPE: VIEW
GRANTS: Allows viewing rank indicator near rep name/card where future source allows.
DOES_NOT_GRANT: Full leaderboard access, competition scoring, rep data edit, reports, or exports.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_LEADERBOARD
- VIEW_REP_DATA
SCOPE_COMPATIBLE_WITH:
- VIEW_LEADERBOARD
- VIEW_REP_DATA
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_COMPETITION_SETTINGS
LABEL: Manage Competition Settings
ACTION_TYPE: MANAGE
GRANTS: Allows future competition setup if source defines it.
DOES_NOT_GRANT: Compensation/pay plan logic, leaderboard scoring implementation, schema, route guards, or implementation.
ALLOWED_SCOPES:
- SYSTEM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_ADMIN_TOOLS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_COMPETITION_SETUP
LABEL: View Competition Setup
ACTION_TYPE: VIEW
GRANTS: Allows viewing future competition setup context where competition setup source allows.
DOES_NOT_GRANT: Editing setup, starting competitions, pausing/resuming, finalizing, reopening, refinalizing, audit mutation, schema, route guards, security rules, UI, or implementation.
ALLOWED_SCOPES:
- SYSTEM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_ADMIN_TOOLS
SCOPE_COMPATIBLE_WITH:
- VIEW_ADMIN_TOOLS
DEFAULT_ROLE_INCLUSION:
- ADMIN where future competition setup source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_COMPETITION_SETUP
LABEL: Manage Competition Setup
ACTION_TYPE: MANAGE
GRANTS: Allows future competition setup management where competition setup source allows.
DOES_NOT_GRANT: Finalization, reopen/refinalization, compensation/pay plan logic, formula implementation, schema, route guards, security rules, UI, or implementation.
ALLOWED_SCOPES:
- SYSTEM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_COMPETITION_SETUP
- VIEW_ADMIN_TOOLS
SCOPE_COMPATIBLE_WITH:
- VIEW_COMPETITION_SETUP
- VIEW_ADMIN_TOOLS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN where future competition setup source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_COMPETITION_AUDIT
LABEL: View Competition Audit
ACTION_TYPE: VIEW
GRANTS: Allows viewing future competition setup/finalization audit context where competition audit/history source allows.
DOES_NOT_GRANT: Mutating audit history, changing competition setup, finalizing, reopening, refinalizing, schema, route guards, security rules, UI, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_COMPETITION_SETUP
- VIEW_AUDIT_LOG
SCOPE_COMPATIBLE_WITH:
- VIEW_COMPETITION_SETUP
- VIEW_AUDIT_LOG
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN where future competition audit/history source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_COMPETITION_FINALIZATION
LABEL: Manage Competition Finalization
ACTION_TYPE: MANAGE
GRANTS: Allows future competition finalization, reopen, or refinalization actions where competition finalization source allows.
DOES_NOT_GRANT: Scoring formula ownership, Activity correction authority, compensation/pay plan logic, report/export behavior, schema, route guards, security rules, UI, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- MANAGE_COMPETITION_SETUP
- VIEW_COMPETITION_AUDIT
SCOPE_COMPATIBLE_WITH:
- MANAGE_COMPETITION_SETUP
- VIEW_COMPETITION_AUDIT
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN where future competition finalization source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_LEADERBOARD_SETTINGS
LABEL: Manage Leaderboard Settings
ACTION_TYPE: MANAGE
GRANTS: Allows future leaderboard display/scoring settings if source defines it.
DOES_NOT_GRANT: Compensation/pay plan logic, competition setup, reports, exports, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_ADMIN_TOOLS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
REPORTS_EXPORT_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REPORTS
LABEL: View Reports
ACTION_TYPE: VIEW
GRANTS: Allows viewing reports area where future report source allows.
DOES_NOT_GRANT: Exporting reports, report schema, report generation implementation, all underlying data permissions, or public disclosure.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
- AGENCY_AGGREGATE
REQUIRES:
- relevant data view permissions
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM where future source allows
- ADMIN with ALL_REPS and/or AGENCY_AGGREGATE
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_REPORTS
LABEL: View Rep Reports
ACTION_TYPE: VIEW
GRANTS: Allows viewing rep-level reports.
DOES_NOT_GRANT: Exporting rep data, agency reports, report generation implementation, or all-rep detail beyond scope.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_DATA
DEFAULT_ROLE_INCLUSION:
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_TEAM_REPORTS
LABEL: View Team Reports
ACTION_TYPE: VIEW
GRANTS: Allows viewing team reports.
DOES_NOT_GRANT: Exporting team reports, team management, all-rep reports, or selected-rep arbitrary reports.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
REQUIRES:
- VIEW_REP_DATA
SCOPE_COMPATIBLE_WITH:
- VIEW_REP_DATA with ASSIGNED_TEAM
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_REPORTS
LABEL: View Agency Reports
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency reports.
DOES_NOT_GRANT: Exporting agency data, row-level all-rep detail unless paired with rep data permission, or agency true-up.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_DATA
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: EXPORT_REPORTS
LABEL: Export Reports
ACTION_TYPE: EXPORT
GRANTS: Allows exporting reports where future source allows.
DOES_NOT_GRANT: Viewing reports without prerequisite, exporting rep data without compatible report permission, public disclosure, export schema, or export implementation.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_REPORTS
SCOPE_COMPATIBLE_WITH:
- VIEW_REPORTS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN with compatible report scope
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: EXPORT_REP_DATA
LABEL: Export Rep Data
ACTION_TYPE: EXPORT
GRANTS: Allows exporting rep-level data where future source allows.
DOES_NOT_GRANT: Agency aggregate export, reports without prerequisite, public disclosure, schema, or implementation.
ALLOWED_SCOPES:
- OWN_REP
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_REPORTS
SCOPE_COMPATIBLE_WITH:
- VIEW_REP_REPORTS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: EXPORT_AGENCY_DATA
LABEL: Export Agency Data
ACTION_TYPE: EXPORT
GRANTS: Allows exporting agency-level data where future source allows.
DOES_NOT_GRANT: Row-level all-rep export unless separately granted, agency true-up, public disclosure, schema, or implementation.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_REPORTS
SCOPE_COMPATIBLE_WITH:
- VIEW_AGENCY_REPORTS with AGENCY_AGGREGATE
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_EXPORT_HISTORY
LABEL: View Export History
ACTION_TYPE: VIEW
GRANTS: Allows viewing export history/audit where future source allows.
DOES_NOT_GRANT: Export authority, audit log authority beyond export history, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- EXPORT_REPORTS or future admin audit source
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
USERS_ROLES_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_USERS
LABEL: View Users
ACTION_TYPE: VIEW
GRANTS: Allows viewing users where future source allows.
DOES_NOT_GRANT: User creation, user editing, deactivation, role assignment, schema, claims, ACLs, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_USERS
LABEL: Manage Users
ACTION_TYPE: MANAGE
GRANTS: Allows future create/edit/deactivate user accounts where source allows.
DOES_NOT_GRANT: Role editing, security-rule editing, claims implementation, schema, or unrestricted authority.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_USERS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_ROLES
LABEL: View Roles
ACTION_TYPE: VIEW
GRANTS: Allows viewing default and custom roles where future source allows.
DOES_NOT_GRANT: Creating, editing, deleting, or assigning roles; viewing users; schema; or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: COPY_DEFAULT_ROLE
LABEL: Copy Default Role
ACTION_TYPE: CREATE
GRANTS: Allows copying locked default role into a custom role where future source allows.
DOES_NOT_GRANT: Editing default roles, creating arbitrary role schema, assigning copied role to users, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ROLES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: CREATE_CUSTOM_ROLE
LABEL: Create Custom Role
ACTION_TYPE: CREATE
GRANTS: Allows creating a custom role where future source allows.
DOES_NOT_GRANT: Editing default roles, assigning roles, user management, claims/ACL implementation, or schema.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ROLES
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: EDIT_CUSTOM_ROLE
LABEL: Edit Custom Role
ACTION_TYPE: EDIT
GRANTS: Allows editing custom role permissions where future source allows.
DOES_NOT_GRANT: Editing default roles, direct user grants, role assignment, claims/ACL implementation, or schema.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ROLES
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: DELETE_CUSTOM_ROLE
LABEL: Delete Custom Role
ACTION_TYPE: DELETE
GRANTS: Allows deleting/deactivating custom role where future source allows.
DOES_NOT_GRANT: Editing default roles, deleting users, direct user grant cleanup, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ROLES
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: ASSIGN_ROLE_TO_USER
LABEL: Assign Role To User
ACTION_TYPE: MANAGE
GRANTS: Allows assigning role to user where future source allows.
DOES_NOT_GRANT: Direct user-level permission grants, default role editing, user schema implementation, claims implementation, or security rules.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_USERS
- VIEW_ROLES
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_RULE:
There is no `EDIT_DEFAULT_ROLE` permission. Default roles are locked.

CATALOG_CATEGORY:
TEAMS_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_TEAM_ASSIGNMENTS
LABEL: View Team Assignments
ACTION_TYPE: VIEW
GRANTS: Allows viewing team/supervised-rep assignments where future source allows.
DOES_NOT_GRANT: Managing team assignments, creating teams, selected-rep grants, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_USERS
- VIEW_REP_LIST
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_TEAM_ASSIGNMENTS
LABEL: Manage Team Assignments
ACTION_TYPE: MANAGE
GRANTS: Allows assigning reps/users/managers to teams where future team source allows.
DOES_NOT_GRANT: User management, role management, team schema, selected-rep grants, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_TEAM_ASSIGNMENTS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_TEAMS
LABEL: View Teams
ACTION_TYPE: VIEW
GRANTS: Allows viewing team records where future team source allows.
DOES_NOT_GRANT: Creating, editing, deactivating, or assigning teams; schema; or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: CREATE_TEAM
LABEL: Create Team
ACTION_TYPE: CREATE
GRANTS: Allows creating team records where future team source allows.
DOES_NOT_GRANT: Team assignment, user management, selected-rep grants, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_TEAMS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: EDIT_TEAM
LABEL: Edit Team
ACTION_TYPE: EDIT
GRANTS: Allows editing team records where future team source allows.
DOES_NOT_GRANT: Team assignment, user management, selected-rep grants, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_TEAMS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: DEACTIVATE_TEAM
LABEL: Deactivate Team
ACTION_TYPE: DELETE
GRANTS: Allows deactivating team records where future team source allows.
DOES_NOT_GRANT: User deactivation, rep deactivation, selected-rep grants, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_TEAMS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
AGENCY_SETUP_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_SETUP
LABEL: View Agency Setup
ACTION_TYPE: VIEW
GRANTS: Allows viewing Agency Setup where future page source allows.
DOES_NOT_GRANT: Editing setup values, user management, role management, team assignment, goal profile management, Google linking, Allstate override authority, schema, route guards, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ADMIN_TOOLS
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_REP_SETUP
LABEL: View Rep Setup
ACTION_TYPE: VIEW
GRANTS: Allows viewing rep setup context, including source-defined selected rep setup fields, where future Agency Setup source allows.
DOES_NOT_GRANT: Rep creation, rep editing, lifecycle mutation, team assignment, role assignment, goal profile assignment, Google linking, schema, or implementation.
ALLOWED_SCOPES:
- ALL_REPS
REQUIRES:
- VIEW_AGENCY_SETUP
- VIEW_REP_LIST
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: CREATE_REP
LABEL: Create Rep
ACTION_TYPE: CREATE
GRANTS: Allows future add-rep entry point authority where future source allows.
DOES_NOT_GRANT: Rep schema, user account creation, Google account creation, lifecycle mutation semantics, role assignment, team assignment, goal assignment, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_SETUP
- VIEW_REP_SETUP
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: EDIT_REP_DETAILS
LABEL: Edit Rep Details
ACTION_TYPE: EDIT
GRANTS: Allows future basic rep setup detail editing where future source allows.
DOES_NOT_GRANT: Lifecycle transition semantics, rep deletion, user account edits, role assignment, team assignment, goal assignment, Google linking, schema, or implementation.
ALLOWED_SCOPES:
- ALL_REPS
REQUIRES:
- VIEW_REP_SETUP
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_GOAL_PROFILES
LABEL: View Goal Profiles
ACTION_TYPE: VIEW
GRANTS: Allows viewing goal profiles / rep goal templates where future source allows.
DOES_NOT_GRANT: Creating, editing, deactivating, assigning goal profiles, goal propagation, formulas, official goal mutation, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_SETUP
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_GOAL_PROFILES
LABEL: Manage Goal Profiles
ACTION_TYPE: MANAGE
GRANTS: Allows future create/edit/deactivate goal profile behavior where future goals/setup source allows.
DOES_NOT_GRANT: Permission role editing, goal profile assignment to reps, automatic goal propagation, formulas, effective-date behavior, audit implementation, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_GOAL_PROFILES
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: ASSIGN_GOAL_PROFILE_TO_REP
LABEL: Assign Goal Profile To Rep
ACTION_TYPE: MANAGE
GRANTS: Allows assigning a goal profile / rep goal template to a rep where future source allows.
DOES_NOT_GRANT: Creating or editing goal profiles, permission role assignment, direct goal mutation, goal propagation, formulas, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_GOAL_PROFILES
- VIEW_REP_SETUP
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_GOOGLE_ACCOUNT_LINK
LABEL: View Google Account Link
ACTION_TYPE: VIEW
GRANTS: Allows viewing Google account link status where future identity/auth source allows.
DOES_NOT_GRANT: Linking, unlinking, Google account creation, Google Workspace admin, OAuth/sign-in behavior, claims, ACLs, route guards, security rules, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_SETUP
- VIEW_USERS
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_GOOGLE_ACCOUNT_LINK
LABEL: Manage Google Account Link
ACTION_TYPE: MANAGE
GRANTS: Allows linking or unlinking an existing Google account to ZPE identity context where future identity/auth source allows.
DOES_NOT_GRANT: Google account creation, Google Workspace admin, OAuth/sign-in behavior, password, MFA, sessions, claims, ACLs, route guards, security rules, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_GOOGLE_ACCOUNT_LINK
- VIEW_USERS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT
LABEL: View Agency Item Override Entry Point
ACTION_TYPE: VIEW
GRANTS: Allows viewing a future Allstate Item Override entry point where future source allows.
DOES_NOT_GRANT: VIEW_AGENCY_ITEM_OVERRIDE, SET_AGENCY_ITEM_OVERRIDE, CLEAR_AGENCY_ITEM_OVERRIDE, VIEW_AGENCY_ITEM_OVERRIDE_HISTORY, override authority, override math, display precedence, expiration, audit, downstream consumer authority, true-up behavior, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_SETUP
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_ITEM_OVERRIDE
LABEL: View Agency Item Override
ACTION_TYPE: VIEW
GRANTS: Allows viewing Agency Allstate Item Override value and provenance context where OUTPUT-003 and future source allow.
DOES_NOT_GRANT: Setting, clearing, history access, override math, display precedence implementation, audit storage, schema, UI, route guards, security rules, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_SETUP
- VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: SET_AGENCY_ITEM_OVERRIDE
LABEL: Set Agency Item Override
ACTION_TYPE: SET
GRANTS: Allows source-defined eligibility to set a new Agency Allstate Item Override instance where OUTPUT-003 and future source allow.
DOES_NOT_GRANT: Clearing an override, viewing history, raw Activity correction, report/export truth, compensation truth, schema, UI, route guards, security rules, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_ITEM_OVERRIDE
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: CLEAR_AGENCY_ITEM_OVERRIDE
LABEL: Clear Agency Item Override
ACTION_TYPE: CLEAR
GRANTS: Allows source-defined eligibility to clear an active Agency Allstate Item Override instance where OUTPUT-003 and future source allow.
DOES_NOT_GRANT: Setting an override, viewing history, raw Activity correction, report/export truth, compensation truth, schema, UI, route guards, security rules, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_ITEM_OVERRIDE
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_ITEM_OVERRIDE_HISTORY
LABEL: View Agency Item Override History
ACTION_TYPE: VIEW
GRANTS: Allows viewing Agency Allstate Item Override history where future audit/history source allows.
DOES_NOT_GRANT: Setting, clearing, audit storage, history storage, schema, UI, route guards, security rules, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_AGENCY_ITEM_OVERRIDE
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
AGENCY_DATA_OVERVIEW_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_DATA
LABEL: View Agency Data
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency-level aggregate data.
DOES_NOT_GRANT: Row-level all-rep detail, agency true-up, exports, reports, or management.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- MANAGER with AGENCY_AGGREGATE for Home Operating Overview Mode shared agency context
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_OVERVIEW
LABEL: View Agency Overview
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency overview sections.
DOES_NOT_GRANT: Row-level all-rep detail, management, reports, exports, or agency true-up.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_DATA
DEFAULT_ROLE_INCLUSION:
- MANAGER with AGENCY_AGGREGATE for Home Operating Overview Mode shared agency context
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_ITEM_TOTAL
LABEL: View Agency Item Total
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency Sold Allstate Items total.
DOES_NOT_GRANT: Manual agency item override, true-up, correction workflow, reports, exports, or item formula ownership.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_DATA
DEFAULT_ROLE_INCLUSION:
- MANAGER with AGENCY_AGGREGATE for Home Operating Overview Mode shared agency context
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_GOAL_PROGRESS
LABEL: View Agency Goal Progress
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency progress vs goals.
DOES_NOT_GRANT: Goal management, agency true-up, reports, exports, or formula ownership.
ALLOWED_SCOPES:
- AGENCY_AGGREGATE
REQUIRES:
- VIEW_AGENCY_GOALS
- VIEW_AGENCY_DATA
DEFAULT_ROLE_INCLUSION:
- MANAGER with AGENCY_AGGREGATE for Home Operating Overview Mode shared agency context
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: NO

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AGENCY_REP_SUMMARY
LABEL: View Agency Rep Summary
ACTION_TYPE: VIEW
GRANTS: Allows viewing high-level rep summaries under agency overview where source allows.
DOES_NOT_GRANT: Private planning visibility, Activity amendment, row-level details beyond scope, reports, exports, or selected-rep grants.
ALLOWED_SCOPES:
- ASSIGNED_TEAM
- ALL_REPS
REQUIRES:
- VIEW_REP_DATA
DEFAULT_ROLE_INCLUSION:
- MANAGER with ASSIGNED_TEAM for Home Operating Overview Mode rep summary focus
- ADMIN with ALL_REPS
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

AGENCY_TRUE_UP_EXCLUSION:
Agency true-up permissions are intentionally excluded from AUTH-004. Agency Allstate Item Override permissions are limited to OUTPUT-003 source vocabulary and do not create a broad manage/true-up permission. `VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` remains entry-point visibility only.

AGENCY_TRUE_UP_GAP:
Agency total correction, true-up, override math implementation, display precedence implementation, expiration implementation, audit/history implementation, downstream consumer expansion, schema, and implementation require future owning source before any additional action or manage permission IDs are introduced.

CATALOG_CATEGORY:
ADMIN_OPERATOR_DEBUG_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_ADMIN_TOOLS
LABEL: View Admin Tools
ACTION_TYPE: VIEW
GRANTS: Allows viewing future admin/operator tools area if future source defines it.
DOES_NOT_GRANT: Audit logs, user management, role management, debug/view-as, manual refresh, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_AUDIT_LOG
LABEL: View Audit Log
ACTION_TYPE: VIEW
GRANTS: Allows viewing audit logs where future source allows.
DOES_NOT_GRANT: Audit schema, Activity amendment, debug/view-as, export history unless separately granted, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ADMIN_TOOLS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_SYSTEM_HEALTH
LABEL: View System Health
ACTION_TYPE: VIEW
GRANTS: Allows viewing system/data health where future source allows.
DOES_NOT_GRANT: Manual refresh, integration management, debug/view-as, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ADMIN_TOOLS
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_DATA_FRESHNESS
LABEL: View Data Freshness
ACTION_TYPE: VIEW
GRANTS: Allows inspecting data freshness/sync status where future source allows.
DOES_NOT_GRANT: Manual refresh, sync implementation, integration management, reports, or exports.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_SYSTEM_HEALTH
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: INSPECT_PERMISSION_RESOLUTION
LABEL: Inspect Permission Resolution
ACTION_TYPE: INSPECT
GRANTS: Allows inspecting why a user can or cannot see/do something where future source allows.
DOES_NOT_GRANT: Debug view-as, user management, role management, claims implementation, route guards, security rules, or permission mutation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ADMIN_TOOLS
- VIEW_USERS
- VIEW_ROLES
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: DEBUG_VIEW_AS
LABEL: Debug View As
ACTION_TYPE: DEBUG
GRANTS: Allows future view-as/debug mode where source allows.
DOES_NOT_GRANT: User impersonation implementation, data mutation, role assignment, security bypass, audit bypass, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- INSPECT_PERMISSION_RESOLUTION
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: RUN_MANUAL_REFRESH
LABEL: Run Manual Refresh
ACTION_TYPE: RUN
GRANTS: Allows triggering manual data refresh if future source defines it.
DOES_NOT_GRANT: Sync implementation, correction authority, data mutation beyond source-defined refresh, audit bypass, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_SYSTEM_HEALTH
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN where future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

CATALOG_CATEGORY:
SETTINGS_INTEGRATIONS_PERMISSIONS

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_SETTINGS
LABEL: View Settings
ACTION_TYPE: VIEW
GRANTS: Allows viewing settings where future source allows.
DOES_NOT_GRANT: Editing settings, org settings visibility, integration status, schema, or implementation.
ALLOWED_SCOPES:
- NONE
- OWN_REP
- SYSTEM
REQUIRES:
- NONE
DEFAULT_ROLE_INCLUSION:
- ADMIN with SYSTEM
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: EDIT_OWN_PROFILE
LABEL: Edit Own Profile
ACTION_TYPE: EDIT
GRANTS: Allows editing own profile/preferences where future source allows.
DOES_NOT_GRANT: User management, role assignment, org settings, schema, or implementation.
ALLOWED_SCOPES:
- OWN_REP
- NONE
REQUIRES:
- VIEW_SETTINGS
DEFAULT_ROLE_INCLUSION:
- NONE until future source allows
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_ORG_SETTINGS
LABEL: View Org Settings
ACTION_TYPE: VIEW
GRANTS: Allows viewing agency/org settings where future source allows.
DOES_NOT_GRANT: Editing org settings, integration management, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_SETTINGS
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_ORG_SETTINGS
LABEL: Manage Org Settings
ACTION_TYPE: MANAGE
GRANTS: Allows editing agency/org settings where future source allows.
DOES_NOT_GRANT: Integration management unless separately granted, security rule changes, schema, or unrestricted admin authority.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_ORG_SETTINGS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: VIEW_INTEGRATION_STATUS
LABEL: View Integration Status
ACTION_TYPE: VIEW
GRANTS: Allows viewing integration/sync status where future source allows.
DOES_NOT_GRANT: Managing integrations, manual refresh, production ingestion, schema, or implementation.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_SYSTEM_HEALTH
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

PERMISSION_ENTRY:
PERMISSION_ID: MANAGE_INTEGRATIONS
LABEL: Manage Integrations
ACTION_TYPE: MANAGE
GRANTS: Allows configuring integrations where future source allows.
DOES_NOT_GRANT: Production ingestion implementation, manual refresh unless separately granted, security rules, schema, or unrestricted system authority.
ALLOWED_SCOPES:
- SYSTEM
REQUIRES:
- VIEW_INTEGRATION_STATUS
HIGH_RISK: YES
DEFAULT_ROLE_INCLUSION:
- ADMIN
FUTURE_SOURCE_REQUIRED_BEFORE_IMPLEMENTATION: YES

---

SECTION_ID: FUTURE_UI_LEGIBILITY_EXPECTATIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_ROLE_EDITOR_SOURCE
- PERMISSION_DEPENDENCY_UI_BOUNDARY
- SOURCE_ONLY_UI_EXPECTATIONS

UI_LEGIBILITY_RULE:
Future role-management UI should make permission dependencies and scope effects clear before a role is saved or applied.

UI_LEGIBILITY_RULE:
If `EXPORT_REPORTS` requires `VIEW_REPORTS`, future UI should clearly show that it requires View Reports.

UI_LEGIBILITY_RULE:
If a dependent permission is unavailable because a prerequisite is not selected, future UI should disable it or clearly prompt before adding prerequisites.

UI_LEGIBILITY_RULE:
The system should not silently add, remove, upgrade, downgrade, or scope-expand permissions without user-facing explanation.

UI_LEGIBILITY_RULE:
Future role editor source should make scope choices visible for scope-bearing permissions.

BOUNDARY_RULE:
UI legibility expectations in AUTH-004 are source expectations only.

BOUNDARY_RULE:
AUTH-004 does not define role editor layout, controls, checkbox behavior, disabled state behavior, copy, component design, interaction model, frontend state, backend validation, or implementation.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_PERMISSION_UI_MUST_MAKE_DEPENDENCIES_LEGIBLE
APPLIES_TO:
- FUTURE_ROLE_EDITOR_SOURCE
- PERMISSION_DEPENDENCY_BOUNDARY
STATEMENT: Future role-management UI source must make material permission dependencies and scope effects legible before a role is saved or applied.
RATIONALE: Users should not unknowingly create hidden authority, impossible permission combinations, or scope escalation.
ENFORCEMENT: Future UI implementation planning must route through role-editor and permission-dependency UI source before execution.

---

SECTION_ID: FUTURE_PAGE_PERMISSION_UPDATE_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_CATALOG_EXTENSION_RULE
- FUTURE_PAGE_SOURCE_ROUTING

UPDATE_RULE:
Any future page, section, action, export, mutation, report, admin tool, selected-scope behavior, private/protected section, or role-sensitive display behavior must either map to an existing permission in the active permission catalog or update the active permission catalog before implementation planning.

UPDATE_RULE:
If a future source introduces a new access need not covered by existing permissions, the active permission catalog must be extended before implementation planning.

UPDATE_RULE:
If a future source can map to an existing permission, it must identify the permission and scope compatibility rather than creating a duplicate permission.

UPDATE_RULE:
Permission catalog extension must preserve AUTH-001 visibility boundaries, AUTH-002 action boundaries, AUTH-003 role/scope separation, AUTH-004 dependency and scope rules, and source-only non-implementation boundaries.

RULE_TYPE: INVARIANT
RULE_ID: FUTURE_ACCESS_NEEDS_REQUIRE_PERMISSION_CATALOG_MAPPING_OR_UPDATE
APPLIES_TO:
- FUTURE_PAGE_SOURCE_ROUTING
- IMPLEMENTATION_PLANNING
- PERMISSION_CATALOG_EXTENSION_RULE
STATEMENT: Future page, section, action, export, mutation, report, admin tool, selected-scope behavior, private/protected section, or role-sensitive display behavior must map to an existing permission in the active permission catalog or update the active permission catalog before implementation planning.
RATIONALE: Access needs must become source-readable permission vocabulary before implementation creates implicit authorization behavior.
ENFORCEMENT: Future implementation planning must stop and route to permission catalog extension source when no active permission mapping exists.

---

SECTION_ID: FUTURE_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SOURCE_GAPS
- NON_IMPLEMENTATION_BOUNDARY

FUTURE_SOURCE_NEEDED_FOR:
- Permission catalog extension as pages are added.
- Agency Setup page implementation and setup-specific authorization behavior.
- Google account link mapping and auth/identity implementation.
- Team builder and team assignment source.
- Goal profile / rep goal template behavior.
- Role editor UI source.
- Permission dependency UI source.
- Permission persistence/schema source.
- Claims, ACL, route guard, and security-rule source.
- Audit source for high-risk permissions.
- Report and export source.
- Admin/operator/debug tools source.
- Agency total correction and true-up source.
- Agency Allstate Item Override audit/history, schema/auth/security, and implementation source after OUTPUT-003.
- Competition setup, finalization, Hall of Fame, standings visibility, and audit/history source after ZPE-COMPETITION-001.
- Implementation planning source.

SOURCE_GAP_RULE:
`ASSIGNED_TEAM` permission scope depends on future team-builder and team-assignment source before implementation.

SOURCE_GAP_RULE:
Agency total correction and agency true-up permissions remain intentionally excluded from AUTH-004 until true-up source is better source-defined. Agency Allstate Item Override permission vocabulary is limited to `VIEW_AGENCY_ITEM_OVERRIDE`, `SET_AGENCY_ITEM_OVERRIDE`, `CLEAR_AGENCY_ITEM_OVERRIDE`, and `VIEW_AGENCY_ITEM_OVERRIDE_HISTORY` under OUTPUT-003 and remains source-only.

SOURCE_GAP_RULE:
Competition permission vocabulary is limited to source-readable view/manage/action labels after ZPE-COMPETITION-001 and remains source-only until future competition setup, finalization, audit/history, auth/security, and implementation source define exact behavior.

SOURCE_GAP_RULE:
Future source needs named here are blocker classification and routing guidance only. They are not implementation tasks, implementation plans, implementation prompts, or execution approval.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_BLOCKED_BEHAVIOR
- IMPLEMENTATION_CONTROL

BLOCKED_BEHAVIOR:
- implementing roles
- implementing custom roles
- implementing permission schema
- implementing role schema
- implementing permission metadata schema
- implementing role editor UI
- implementing checkbox dependency UI
- implementing team builder
- implementing team assignment UI
- implementing Agency Setup
- implementing Google account linking
- implementing goal profiles
- implementing claims
- implementing ACLs
- implementing route guards
- implementing security rules
- implementing permission checks
- implementing default role records
- assigning actual users to roles
- granting actual permissions to users
- implementing exports
- implementing reports
- implementing Activity amendment
- implementing goal editing
- implementing user management
- implementing role management
- implementing admin/operator/debug tools
- implementing agency true-up
- implementing Allstate Item Override authority or math
- implementing competition setup
- implementing competition finalization
- implementing competition audit/history
- implementing leaderboard or Hall of Fame pages
- modifying app/runtime files
- modifying package/config/dependency files
- staging generated inventory
- creating implementation prompts
- treating validation, PR creation, or source creation as approval
- auto-approval or auto-merge

BLOCKED_LANGUAGE:
- "AUTH-004 implements permissions."
- "AUTH-004 defines permission schema."
- "AUTH-004 defines role schema."
- "AUTH-004 creates default role records."
- "AUTH-004 grants permissions to users."
- "AUTH-004 authorizes route guards."
- "AUTH-004 authorizes security rules."
- "AUTH-004 authorizes role editor UI."
- "AUTH-004 authorizes permission checkboxes."
- "AUTH-004 authorizes team builder."
- "AUTH-004 authorizes Agency Setup implementation."
- "AUTH-004 authorizes Google account linking implementation."
- "AUTH-004 authorizes goal profile implementation."
- "AUTH-004 authorizes reports or exports."
- "AUTH-004 authorizes Activity amendment."
- "AUTH-004 authorizes official goal editing."
- "AUTH-004 authorizes user or role management implementation."
- "AUTH-004 authorizes agency true-up."
- "AUTH-004 authorizes Allstate Item Override authority or math."
- "AUTH-004 authorizes competition setup implementation."
- "AUTH-004 authorizes leaderboard implementation."
- "AUTH-004 authorizes Hall of Fame implementation."
- "VIEW_LEADERBOARD grants competition management."
- "VIEW_COMPETITION_STANDINGS grants all-rep detail."
- "VIEW_HALL_OF_FAME grants live standings management."
- "Admin is unrestricted."
- "Manager means all reps."
- "Selected reps is a scope."
- "View grants export."
- "Role title grants authority."
- "Permission existence grants implementation."

RULE_TYPE: INVARIANT
RULE_ID: AUTH_004_DOES_NOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- IMPLEMENTATION_CONTROL
- PERMISSION_CATALOG_BOUNDARY
- ROLE_TEMPLATE_BOUNDARY
STATEMENT: AUTH-004 does not authorize implementation of roles, custom roles, permission schema, role schema, metadata schema, role editor UI, checkbox dependency UI, team builder, Agency Setup, Google account linking, goal profiles, claims, ACLs, route guards, security rules, permission checks, default role records, user role assignment, user permission grants, reports, exports, Activity amendment, goal editing, user management, role management, admin/operator/debug tools, agency true-up, Allstate Item Override authority or math, competition setup, competition finalization, competition audit/history, leaderboard pages, Hall of Fame pages, app/runtime files, package/config/dependency files, generated inventory staging, or implementation prompts.
RATIONALE: Permission vocabulary must be defined before implementation but must not become implementation approval.
ENFORCEMENT: Future implementation requests must route through owning source and require exact human approval for a defined target.

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
Automated validation, route impact checks, route verification, stale route scans, vocabulary checks, diff checks, branch creation, commit creation, PR creation, workflow success, or generated governance output may provide evidence that AUTH-004 is well-formed and discoverable, but they do not approve doctrine, source promotion, implementation planning, implementation execution, branch approval, PR approval, merge, auto-approval, or auto-merge.

VALIDATION_RULE:
Human review remains required for this source change, source promotion, branch/PR approval, merge, implementation planning approval, and implementation execution approval.

VALIDATION_RULE:
Changed-file containment for AUTH-004 source work must remain source-only and must exclude app runtime, route, schema, auth, security, generated inventory staging, test, package, dependency, deployment, report/export implementation, Activity amendment implementation, goal-editing implementation, user/role-management implementation, admin/operator/debug implementation, agency true-up implementation, and implementation prompt artifacts.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ROLE_TEMPLATE_BOUNDARY
- CUSTOM_ROLE_BOUNDARY
- PERMISSION_SCOPE_BOUNDARY
- PERMISSION_DEPENDENCY_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- AUTH-004 exists as a source-only authorization-domain contract.
- AUTH-004 defines that every user must have exactly one assigned role.
- AUTH-004 defines that a role is either a locked default role or a custom role.
- AUTH-004 defines locked default roles for `REP`, `MANAGER`, `ADMIN`, and `VIEWER`.
- AUTH-004 defines `CUSTOM_ROLE` as the only supported path for customized permission sets.
- AUTH-004 blocks direct user-level custom permission grants.
- AUTH-004 blocks editing default roles and prohibits an `EDIT_DEFAULT_ROLE` permission.
- AUTH-004 allows default roles to be copied into independent custom roles.
- AUTH-004 states copied custom roles do not silently inherit default-role changes.
- AUTH-004 defines Admin as the broad top default role and does not create a separate Agency Owner role.
- AUTH-004 defines permission scope vocabulary for `OWN_REP`, `ASSIGNED_TEAM`, `ALL_REPS`, `AGENCY_AGGREGATE`, `SYSTEM`, and `NONE`.
- AUTH-004 explicitly excludes `SELECTED_REPS`.
- AUTH-004 states `ASSIGNED_TEAM` depends on future team-builder/team-assignment source before implementation.
- AUTH-004 defines permission metadata expectations as source vocabulary only.
- AUTH-004 defines `REQUIRES`, `SCOPE_COMPATIBLE_WITH`, `DOES_NOT_GRANT`, `HIGH_RISK`, and `FUTURE_SOURCE_REQUIRED` relationship types.
- AUTH-004 requires dependent permissions to have prerequisites enabled.
- AUTH-004 requires dependent permission scope to remain compatible with prerequisite scope.
- AUTH-004 requires view permission before edit, export, manage, amend, or inspect permissions.
- AUTH-004 requires export permission separately from view permission.
- AUTH-004 requires manage permission separately from view/edit permission.
- AUTH-004 includes the initial permission catalog categories and IDs required for Home, rep data, goals, stats, Activity, leaderboard/competition, reports/exports, users/roles, teams, Agency Setup, agency data/overview, admin/operator/debug, and settings/integrations.
- AUTH-004 includes competition permission vocabulary for `VIEW_COMPETITION_STANDINGS`, `VIEW_HALL_OF_FAME`, `VIEW_COMPETITION_SETUP`, `MANAGE_COMPETITION_SETUP`, `VIEW_COMPETITION_AUDIT`, and `MANAGE_COMPETITION_FINALIZATION`.
- AUTH-004 keeps competition standings visibility separate from competition setup, audit, finalization, report/export, compensation, schema, security, route guard, UI, and implementation authority.
- AUTH-004 includes B065 Agency Setup permission vocabulary for `VIEW_AGENCY_SETUP`, `VIEW_REP_SETUP`, `CREATE_REP`, `EDIT_REP_DETAILS`, `VIEW_GOAL_PROFILES`, `MANAGE_GOAL_PROFILES`, `ASSIGN_GOAL_PROFILE_TO_REP`, `VIEW_GOOGLE_ACCOUNT_LINK`, `MANAGE_GOOGLE_ACCOUNT_LINK`, and `VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT`.
- AUTH-004 defines `VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` as entry-point visibility only, not override authority, override math, display precedence, expiration, audit, downstream consumer authority, schema, or implementation.
- AUTH-004 includes OUTPUT-003 Agency Item Override permission vocabulary for `VIEW_AGENCY_ITEM_OVERRIDE`, `SET_AGENCY_ITEM_OVERRIDE`, `CLEAR_AGENCY_ITEM_OVERRIDE`, and `VIEW_AGENCY_ITEM_OVERRIDE_HISTORY`.
- AUTH-004 keeps `SET_AGENCY_ITEM_OVERRIDE` separate from `CLEAR_AGENCY_ITEM_OVERRIDE`, keeps history view separate from set/clear, and requires view before set, clear, or history.
- AUTH-004 excludes agency true-up permissions and broad manual agency item override manage permissions; Agency Item Override permissions are limited to OUTPUT-003 source vocabulary.
- AUTH-004 defines default role starting profiles as source guidance, not implementation records.
- AUTH-004 maps Manager Home Operating Overview shared agency aggregate context without granting Manager all-rep operational detail access.
- AUTH-004 maps Manager Home Operating Overview rep summary focus to `ASSIGNED_TEAM`.
- AUTH-004 preserves the B064 rule that Manager missing assigned-team resolution must not fall back to all reps.
- AUTH-004 maps universal weekly competition preview vocabulary as future-source-dependent read-only preview context without granting leaderboard mechanics, competition scoring, all-rep operational detail, reports, exports, or implementation authority.
- AUTH-004 maps competition setup/finalization/audit vocabulary as future-source-dependent high-risk administration vocabulary without granting implementation authority.
- AUTH-004 defines future UI legibility expectations without implementing UI.
- AUTH-004 requires future access needs to map to the active permission catalog or update the catalog before implementation planning.
- AUTH-004 preserves AUTH-001 visibility authorization boundaries.
- AUTH-004 preserves AUTH-002 action authorization boundaries.
- AUTH-004 preserves AUTH-003 role/scope separation.
- AUTH-004 preserves B062 Activity permission overlay precedent.
- AUTH-004 preserves B063 Home mode non-authority boundary.
- AUTH-004 blocks schema, auth/security, route guards, role editor UI, permission UI, team builder, Agency Setup implementation, Google account linking implementation, goal profile implementation, reports/exports, Activity amendment, goal editing, user/role management, admin/operator/debug, agency true-up, Allstate Item Override output-authority implementation/math/display precedence implementation, competition setup implementation, competition finalization implementation, competition audit/history implementation, leaderboard implementation, Hall of Fame implementation, app/runtime, package/config/dependency, generated inventory staging, implementation prompts, implementation planning, implementation execution, approval, merge, auto-approval, and auto-merge.
- Required routing/index/map files are updated.
- Changed-file containment remains source-only.

VALIDATION_STATEMENT:
AUTH-004 is valid when future AI sessions can route role-template, custom-role, permission-scope, permission-dependency, and permission-catalog questions through explicit authorization-domain source vocabulary without treating roles as implicit authority, scopes as permission grants, permissions as implementation approval, Admin as unrestricted, Manager as all-reps, selected reps as a supported scope, or source validation as human approval.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ROLE_TEMPLATE_BOUNDARY
- PERMISSION_CATALOG_BOUNDARY
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: ACTIVE_PERMISSION_CATALOG_REQUIRED_BEFORE_NEW_ACCESS_IMPLEMENTATION
APPLIES_TO:
- FUTURE_PAGE_SOURCE_ROUTING
- PERMISSION_CATALOG_BOUNDARY
- IMPLEMENTATION_PLANNING
STATEMENT: Any future page, section, action, export, mutation, report, admin tool, selected-scope behavior, private/protected section, or role-sensitive display behavior must either map to an existing permission in the active permission catalog or update the active permission catalog before implementation planning, while preserving locked default roles, custom-role-only customization, explicit scopes, explicit permission dependencies, no direct user-level custom permission grants, no `SELECTED_REPS` scope, no agency true-up permissions, no broad manual agency item override manage permission beyond OUTPUT-003 source vocabulary, no competition setup/finalization/audit implementation authority from competition permission vocabulary alone, and no implementation authority from source vocabulary alone.
RATIONALE: ZPE access behavior must remain source-readable before implementation creates hidden authorization behavior.
ENFORCEMENT: Future implementation planning must stop at source update or permission mapping when the active permission catalog does not cover the requested access behavior.

RULE_TYPE: INVARIANT
RULE_ID: AUTH_004_SOURCE_VOCABULARY_NOT_EXECUTION_APPROVAL
APPLIES_TO:
- IMPLEMENTATION_CONTROL
- AI_RESPONSES
STATEMENT: AUTH-004 is source-only permission vocabulary and role-template boundary doctrine; it does not approve implementation planning, implementation execution, source promotion, branch approval, PR approval, merge, auto-approval, or auto-merge.
RATIONALE: Authorization vocabulary must be explicit without collapsing source definition into execution permission.
ENFORCEMENT: Future work must obtain owning source and exact human approval before implementation planning or execution.
