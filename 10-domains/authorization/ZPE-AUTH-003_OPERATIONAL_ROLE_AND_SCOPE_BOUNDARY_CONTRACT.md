DOC_ID: ZPE-AUTH-003
DOC_TITLE: Operational Role and Scope Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-17
LAST_UPDATED: 2026-05-19
LAST_APPROVED: 2026-05-19
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_SCOPE_BOUNDARIES
- ROLE_SCOPE_SEPARATION
- ROLE_PERMISSION_SEPARATION
- ROLE_INHERITANCE_BOUNDARIES
- OPERATIONAL_SCOPE_DRIFT_PREVENTION

OWNS:
- AUTH_003_MIGRATION_TRACE
- OPERATIONAL_ROLE_AND_SCOPE_PURPOSE
- OPERATIONAL_ROLE_AND_SCOPE_DOCTRINE
- OPERATIONAL_ROLE_CATEGORY_RULES
- ROLE_SCOPE_SEPARATION_RULES
- ROLE_PERMISSION_SEPARATION_RULES
- REP_SCOPE_RULES
- MANAGER_SCOPE_RULES
- ADMIN_SCOPE_RULES
- VIEWER_SCOPE_RULES
- TEMPORARY_AND_ELEVATED_SCOPE_RULES
- ROLE_INHERITANCE_RULES
- ROLE_SCOPE_NON_OWNERSHIP_RULES
- ROLE_SCOPE_DRIFT_PREVENTION_RULES
- ROLE_SCOPE_ANTI_PATTERNS
- ROLE_SCOPE_ACCEPTANCE_CHECK
- ROLE_SCOPE_FINAL_RULES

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
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTION_ELIGIBILITY
- MUTATION_AUTHORITY
- WORKFLOW_EXECUTION_AUTHORITY
- USER_SCHEMA
- ROLE_SCHEMA
- ACL_SCHEMA
- CLAIMS_SCHEMA
- PAYLOAD_SCHEMA
- FIREBASE_AUTH_IMPLEMENTATION
- FIRESTORE_SECURITY_RULES
- ROUTE_MIDDLEWARE
- SESSION_MANAGEMENT
- FRONTEND_AUTHORIZATION_IMPLEMENTATION
- BACKEND_AUTHORIZATION_IMPLEMENTATION
- ROLE_STORAGE_IMPLEMENTATION
- SCOPE_STORAGE_IMPLEMENTATION
- PERMISSION_STORAGE_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- DEPLOYMENT_IMPLEMENTATION
- EXECUTION_APPROVAL

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-GRAPH-1
- ZPE-DOMAINS-000
- ZPE-AUTH-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-APP-001
- ZPE-APP-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-OUTPUT-001

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md

SUPERSEDES:
- app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- OPERATIONAL_ROLES
- OPERATIONAL_SCOPE
- ROLE_BOUNDARIES
- SCOPE_BOUNDARIES
- ROLE_PERMISSION_SEPARATION
- DRIFT_CONTROL
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: AUTH_003_MIGRATION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- SOURCE_MIGRATION
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY

MIGRATION_ACTION:
OPTION_B_RECLASSIFICATION_COMPLETED

MIGRATED_FROM_DOC_ID:
ZPE-APP-011

MIGRATED_FROM_PATH:
app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md

MIGRATED_TO_DOC_ID:
ZPE-AUTH-003

MIGRATED_TO_PATH:
10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md

MIGRATION_RULE:
ZPE-AUTH-003 is the current retrieval-first authorization-domain source for operational role and scope boundary behavior after creation, read-back verification, and routing through ZPE-AUTH-000.

MIGRATION_RULE:
The old APP-011 path is historical trace only after this document is routed current.

MIGRATION_RULE:
This document is a full inline migration of the accepted APP-011 source behavior. It is not a wrapper, placeholder, partial migration stub, or inherits-unchanged reference.

---

SECTION_ID: OPERATIONAL_ROLE_AND_SCOPE_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_SCOPE_BOUNDARIES

STATEMENT:
ZPE-AUTH-003 defines operational role boundaries, operational scope boundaries, role-scope separation behavior, role-permission separation behavior, and role inheritance boundaries before implementation work begins.

GOALS:
- DEFINE_OPERATIONAL_ROLE_BOUNDARIES
- DEFINE_OPERATIONAL_SCOPE_BOUNDARIES
- SEPARATE_ROLE_FROM_SCOPE
- SEPARATE_ROLE_FROM_PERMISSION
- PREVENT_ROLE_AS_PERMISSION_DRIFT
- PREVENT_ADMIN_AS_SUPERUSER_DRIFT
- PREVENT_SCOPE_DRIFT
- PREVENT_IMPLEMENTATION_SMUGGLING

NON_GOALS:
- DEFINE_FIREBASE_AUTH
- DEFINE_FIRESTORE_SECURITY_RULES
- DEFINE_ROLE_SCHEMA
- DEFINE_USER_SCHEMA
- DEFINE_ACL_SCHEMA
- DEFINE_CLAIMS_SCHEMA
- DEFINE_PERMISSION_STORAGE
- DEFINE_ROLE_STORAGE
- DEFINE_SCOPE_STORAGE
- DEFINE_ROUTE_MIDDLEWARE
- DEFINE_FRONTEND_AUTHORIZATION_IMPLEMENTATION
- DEFINE_BACKEND_AUTHORIZATION_IMPLEMENTATION
- DEFINE_UI_LAYOUT
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines operational role and operational scope meaning boundaries at the architecture-definition level.

CORE_BOUNDARY:
This document does not define implementation representation for roles, scopes, permissions, claims, users, or authorization systems.

CORE_BOUNDARY:
This document does not define operational visibility authorization; ZPE-AUTH-001 owns operational visibility authorization.

CORE_BOUNDARY:
This document does not define operational action authorization; ZPE-AUTH-002 owns operational action authorization.

---

SECTION_ID: OPERATIONAL_ROLE_AND_SCOPE_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_SCOPE_BOUNDARIES

DOCTRINE:
Operational roles identify operational category context.

DOCTRINE:
Operational scope identifies operational relationship boundaries.

DOCTRINE:
Operational roles and operational scopes are separate architecture concepts.

DOCTRINE:
Operational roles do not independently grant visibility authorization.

DOCTRINE:
Operational roles do not independently grant action authorization.

DOCTRINE:
Operational roles do not independently grant mutation authority.

DOCTRINE:
Operational roles do not independently grant workflow execution authority.

DOCTRINE:
Operational scope does not independently grant visibility authorization or action authorization.

DOCTRINE:
Roles, scopes, visibility authorization, and action authorization must remain separately governable.

DOCTRINE:
Administrative responsibility does not automatically create unrestricted operational authority.

RULE_TYPE: INVARIANT
RULE_ID: ROLE_NOT_PERMISSION_BUNDLE
APPLIES_TO:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_ACTION_AUTHORIZATION
- OPERATIONAL_VISIBILITY_AUTHORIZATION
STATEMENT: Operational roles must not be treated as implicit permission bundles.
RATIONALE: Roles describe operational context, not unrestricted authority.
ENFORCEMENT: Visibility and action authorization require separately approved authority boundaries.

RULE_TYPE: INVARIANT
RULE_ID: ROLE_SCOPE_PERMISSION_SEPARATION_REQUIRED
APPLIES_TO:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: Operational role, operational scope, visibility authorization, and action authorization must remain separate architecture concerns.
RATIONALE: Combining these concerns creates hidden authority drift and unclear governance boundaries.
ENFORCEMENT: Future implementation source must not collapse these concepts into implied equivalence.

---

SECTION_ID: OPERATIONAL_ROLE_CATEGORY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_ROLE_BOUNDARIES
- ROLE_CLASSIFICATION

ROLE_CATEGORY_DEF:
REP = Operational role category primarily associated with an actor's own operational production scope.

ROLE_CATEGORY_DEF:
MANAGER = Operational role category primarily associated with approved supervisory operational scope.

ROLE_CATEGORY_DEF:
ADMIN = Operational role category primarily associated with approved administrative operational scope.

ROLE_CATEGORY_DEF:
VIEWER = Operational role category primarily associated with read-oriented operational visibility scope.

CATEGORY_RULE:
Operational role categories are architecture vocabulary boundaries rather than implementation schema, claims structure, ACL structure, frontend role object shape, or route middleware structure.

CATEGORY_RULE:
Operational role categories do not independently define visibility authorization.

CATEGORY_RULE:
Operational role categories do not independently define action authorization.

CATEGORY_RULE:
Operational role categories do not independently define mutation authority.

CATEGORY_RULE:
Operational role categories do not independently define workflow execution authority.

CATEGORY_RULE:
Operational role categories may overlap operationally without becoming equivalent authority categories.

RULE_TYPE: REQUIREMENT
RULE_ID: ROLE_CATEGORIES_NOT_IMPLEMENTATION_SCHEMA
APPLIES_TO:
- ROLE_CLASSIFICATION
- ROLE_SCHEMA
- CLAIMS_SCHEMA
- ACL_SCHEMA
STATEMENT: Operational role categories must not be interpreted as implementation schema, claims structure, ACL structure, route middleware structure, or frontend authorization object shape.
RATIONALE: Architecture role meaning and implementation representation are separate concerns.
ENFORCEMENT: Technical representation requires separate approved implementation ownership.

---

SECTION_ID: ROLE_SCOPE_SEPARATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROLE_SCOPE_SEPARATION
- OPERATIONAL_SCOPE_BOUNDARIES

ROLE_SCOPE_DEF:
Operational role defines operational category context.

ROLE_SCOPE_DEF:
Operational scope defines the operational relationship area relevant to the actor.

SEPARATION_RULE:
Operational role does not independently determine which reps, teams, workflows, outputs, or operational domains the actor may access.

SEPARATION_RULE:
Operational scope does not independently determine operational visibility authorization or operational action authorization.

SEPARATION_RULE:
One operational role may exist across multiple operational scopes.

SEPARATION_RULE:
One operational scope may contain multiple operational roles.

SEPARATION_RULE:
Operational scope boundaries must remain explicitly governable.

RULE_TYPE: INVARIANT
RULE_ID: ROLE_NOT_SCOPE
APPLIES_TO:
- ROLE_SCOPE_SEPARATION
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: Operational role must not be treated as equivalent to operational scope.
RATIONALE: Role and scope answer different operational questions.
ENFORCEMENT: Future implementation and workflow source must preserve separate role and scope interpretation.

---

SECTION_ID: ROLE_PERMISSION_SEPARATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROLE_PERMISSION_SEPARATION
- OPERATIONAL_ACTION_AUTHORIZATION
- OPERATIONAL_VISIBILITY_AUTHORIZATION

SEPARATION_RULE:
Operational role is not equivalent to visibility authorization.

SEPARATION_RULE:
Operational role is not equivalent to action authorization.

SEPARATION_RULE:
Operational role is not equivalent to mutation authority.

SEPARATION_RULE:
Operational role is not equivalent to workflow execution authority.

SEPARATION_RULE:
Operational role is not equivalent to export authority.

SEPARATION_RULE:
Operational role is not equivalent to override authority.

SEPARATION_RULE:
Visibility authorization and action authorization must be governed by their owning contracts.

RULE_TYPE: INVARIANT
RULE_ID: ROLE_NOT_ACTION_OR_VISIBILITY_AUTHORITY
APPLIES_TO:
- ROLE_PERMISSION_SEPARATION
- OPERATIONAL_ACTION_AUTHORIZATION
- OPERATIONAL_VISIBILITY_AUTHORIZATION
STATEMENT: Operational role must not independently authorize visibility, mutation, workflow execution, export, override, or operational actions.
RATIONALE: Operational authority must remain explicit and bounded.
ENFORCEMENT: Future workflows and implementations must validate authorization separately from role category.

---

SECTION_ID: REP_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_SCOPE_BOUNDARIES
- ROLE_CLASSIFICATION

REP_SCOPE_RULE:
REP role category is primarily associated with own-operational production scope.

REP_SCOPE_RULE:
REP role category does not independently authorize cross-rep operational access.

REP_SCOPE_RULE:
REP role category does not independently authorize operational corrections, exports, overrides, or reconciliation outside approved workflow boundaries.

REP_SCOPE_RULE:
REP role category does not independently authorize unrestricted historical mutation authority.

REP_SCOPE_RULE:
REP operational scope remains bounded by approved workflow, visibility, action, correction, and operational truth boundaries.

RULE_TYPE: REQUIREMENT
RULE_ID: REP_SCOPE_BOUNDED
APPLIES_TO:
- REP_SCOPE_RULES
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: REP operational scope must remain bounded to approved operational context and approved authorization boundaries.
RATIONALE: Own-operational context does not equal unrestricted operational authority.
ENFORCEMENT: Future workflows and implementations must preserve rep-scope boundaries.

---

SECTION_ID: MANAGER_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_SCOPE_BOUNDARIES
- ROLE_CLASSIFICATION

MANAGER_SCOPE_RULE:
MANAGER role category is primarily associated with approved supervisory operational scope.

MANAGER_SCOPE_RULE:
MANAGER role category does not independently authorize visibility into all operational domains.

MANAGER_SCOPE_RULE:
MANAGER role category does not independently authorize all cross-rep operational actions.

MANAGER_SCOPE_RULE:
MANAGER role category does not independently authorize unrestricted exports, overrides, corrections, or reconciliation actions.

MANAGER_SCOPE_RULE:
Manager-supervised operational scope must remain explicitly bounded.

MANAGER_SCOPE_RULE:
Manager operational scope may differ between teams, workflows, operational domains, outputs, or time contexts.

RULE_TYPE: INVARIANT
RULE_ID: MANAGER_NOT_UNIVERSAL_SCOPE
APPLIES_TO:
- MANAGER_SCOPE_RULES
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: MANAGER operational role must not be treated as universal operational scope.
RATIONALE: Supervisory context is not equivalent to unrestricted operational authority.
ENFORCEMENT: Manager scope boundaries must remain explicit.

RULE_TYPE: ANTI_PATTERN
RULE_ID: MANAGER_MEANS_ALL_REPS
APPLIES_TO:
- MANAGER_SCOPE_RULES
- ROLE_SCOPE_DRIFT_PREVENTION
STATEMENT: Treating MANAGER role category as automatic authority over all reps, teams, workflows, outputs, or operational domains is prohibited.
RATIONALE: Manager authority may vary operationally.
ENFORCEMENT: Manager scope must remain explicitly bounded.

---

SECTION_ID: ADMIN_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_SCOPE_BOUNDARIES
- ROLE_CLASSIFICATION

ADMIN_SCOPE_RULE:
ADMIN role category is primarily associated with approved administrative operational scope.

ADMIN_SCOPE_RULE:
Administrative responsibility does not independently create unrestricted operational authority.

ADMIN_SCOPE_RULE:
ADMIN role category does not independently authorize unrestricted mutation authority.

ADMIN_SCOPE_RULE:
ADMIN role category does not independently authorize unrestricted override authority.

ADMIN_SCOPE_RULE:
ADMIN role category does not independently authorize unrestricted export authority.

ADMIN_SCOPE_RULE:
ADMIN role category does not independently authorize unrestricted workflow execution authority.

ADMIN_SCOPE_RULE:
Sensitive operational authority must remain explicitly bounded even for ADMIN operational roles.

RULE_TYPE: INVARIANT
RULE_ID: ADMIN_NOT_UNRESTRICTED_SUPERUSER
APPLIES_TO:
- ADMIN_SCOPE_RULES
- ROLE_SCOPE_DRIFT_PREVENTION
STATEMENT: ADMIN operational role must not be treated as unrestricted operational superuser authority unless explicitly approved by ACTIVE source.
RATIONALE: Administrative responsibility and unrestricted operational authority are separate concerns.
ENFORCEMENT: Sensitive operational authority must remain explicitly scoped.

---

SECTION_ID: VIEWER_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_SCOPE_BOUNDARIES
- ROLE_CLASSIFICATION

VIEWER_SCOPE_RULE:
VIEWER role category is primarily associated with read-oriented operational visibility scope.

VIEWER_SCOPE_RULE:
VIEWER role category does not independently authorize public operational visibility.

VIEWER_SCOPE_RULE:
VIEWER role category does not independently authorize export authority.

VIEWER_SCOPE_RULE:
VIEWER role category does not independently authorize mutation authority.

VIEWER_SCOPE_RULE:
VIEWER role category does not independently authorize workflow execution authority.

VIEWER_SCOPE_RULE:
VIEWER role category does not independently authorize override authority.

RULE_TYPE: REQUIREMENT
RULE_ID: VIEWER_SCOPE_READ_ORIENTED
APPLIES_TO:
- VIEWER_SCOPE_RULES
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: VIEWER operational role should remain read-oriented unless explicit ACTIVE source grants additional operational authority.
RATIONALE: Viewer context exists primarily for visibility rather than mutation or workflow control.
ENFORCEMENT: Additional authority requires separate explicit approval.

---

SECTION_ID: TEMPORARY_AND_ELEVATED_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_SCOPE_BOUNDARIES
- ROLE_SCOPE_DRIFT_PREVENTION

TEMPORARY_SCOPE_RULE:
Temporary operational scope must remain bounded to the approved operational context.

TEMPORARY_SCOPE_RULE:
Temporary operational scope must not silently become persistent operational scope.

ELEVATED_SCOPE_RULE:
Elevated operational scope must remain explicitly bounded.

ELEVATED_SCOPE_RULE:
Troubleshooting operational scope does not independently become unrestricted operational authority.

ELEVATED_SCOPE_RULE:
Migration operational scope does not independently become steady-state operational scope.

ELEVATED_SCOPE_RULE:
Delegated operational scope must remain explicitly governed.

RULE_TYPE: REQUIREMENT
RULE_ID: TEMPORARY_SCOPE_CONTEXT_BOUNDED
APPLIES_TO:
- TEMPORARY_AND_ELEVATED_SCOPE_RULES
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: Temporary, elevated, delegated, troubleshooting, migration, or emergency operational scope must remain bounded to the approved operational context.
RATIONALE: Temporary scope frequently becomes permanent through operational drift when not bounded.
ENFORCEMENT: Future source must explicitly define elevated-scope boundaries where applicable.

---

SECTION_ID: ROLE_INHERITANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROLE_INHERITANCE_BOUNDARIES
- ROLE_SCOPE_DRIFT_PREVENTION

INHERITANCE_RULE:
Operational role inheritance must be explicit.

INHERITANCE_RULE:
REP operational role does not independently inherit MANAGER or ADMIN authority.

INHERITANCE_RULE:
MANAGER operational role does not independently inherit unrestricted ADMIN authority.

INHERITANCE_RULE:
ADMIN operational role does not independently inherit unrestricted authority across all operational domains.

INHERITANCE_RULE:
VIEWER operational role does not independently inherit REP, MANAGER, or ADMIN authority.

INHERITANCE_RULE:
Operational overlap does not independently create inherited authority.

RULE_TYPE: INVARIANT
RULE_ID: ROLE_INHERITANCE_NOT_IMPLICIT
APPLIES_TO:
- ROLE_INHERITANCE_BOUNDARIES
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: Operational role inheritance must not occur implicitly unless explicitly approved by ACTIVE source.
RATIONALE: Hidden inheritance creates unclear operational authority and governance instability.
ENFORCEMENT: Future workflows and implementations must not assume inherited authority without explicit source approval.

---

SECTION_ID: ROLE_SCOPE_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_CONTROL
- OPERATIONAL_ROLE_BOUNDARIES

NON_OWNERSHIP_RULE:
This document does not define Firebase authentication implementation.

NON_OWNERSHIP_RULE:
This document does not define Firestore security rules.

NON_OWNERSHIP_RULE:
This document does not define user schema.

NON_OWNERSHIP_RULE:
This document does not define role schema.

NON_OWNERSHIP_RULE:
This document does not define ACL schema.

NON_OWNERSHIP_RULE:
This document does not define claims schema.

NON_OWNERSHIP_RULE:
This document does not define permission storage implementation.

NON_OWNERSHIP_RULE:
This document does not define role storage implementation.

NON_OWNERSHIP_RULE:
This document does not define scope storage implementation.

NON_OWNERSHIP_RULE:
This document does not define route middleware.

NON_OWNERSHIP_RULE:
This document does not define frontend authorization implementation.

NON_OWNERSHIP_RULE:
This document does not define backend authorization implementation.

NON_OWNERSHIP_RULE:
This document does not authorize runtime implementation execution.

RULE_TYPE: INVARIANT
RULE_ID: AUTH_003_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- IMPLEMENTATION_CONTROL
- OPERATIONAL_ROLE_BOUNDARIES
STATEMENT: Approval of AUTH-003 does not authorize schema implementation, authorization implementation, deployment work, or execution work.
RATIONALE: Architecture definition and implementation execution are separate governance concerns.
ENFORCEMENT: Stop at architecture-definition level unless explicit implementation approval is granted.

---

SECTION_ID: ROLE_SCOPE_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROLE_SCOPE_DRIFT_PREVENTION
- DRIFT_CONTROL

DRIFT_RULE:
Role-as-permission behavior is prohibited.

DRIFT_RULE:
Role-as-scope behavior is prohibited.

DRIFT_RULE:
Admin-as-unrestricted-superuser behavior is prohibited unless explicitly approved by ACTIVE source.

DRIFT_RULE:
Manager-as-all-reps behavior is prohibited.

DRIFT_RULE:
Viewer-as-public-visibility behavior is prohibited.

DRIFT_RULE:
Temporary-scope-becomes-permanent behavior is prohibited.

DRIFT_RULE:
Role-title-implies-action-authority behavior is prohibited.

RULE_TYPE: REQUIREMENT
RULE_ID: ROLE_SCOPE_DRIFT_MUST_BE_RESOLVED
APPLIES_TO:
- ROLE_SCOPE_DRIFT_PREVENTION
- SOURCE_REVIEW
STATEMENT: Ambiguity involving operational role meaning, operational scope meaning, inheritance behavior, or role-authority interpretation must be explicitly resolved before implementation approval.
RATIONALE: Hidden role and scope assumptions create long-term operational instability.
ENFORCEMENT: Resolve through approved source clarification, amendment, or supersession.

---

SECTION_ID: ROLE_SCOPE_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- ROLE_SCOPE_DRIFT_PREVENTION
- OPERATIONAL_ROLE_BOUNDARIES

ANTI_PATTERN:
Treating operational role as implicit permission bundle.

ANTI_PATTERN:
Treating operational role as operational scope.

ANTI_PATTERN:
Treating ADMIN role as unrestricted operational superuser.

ANTI_PATTERN:
Treating MANAGER role as automatic authority over all reps or workflows.

ANTI_PATTERN:
Treating VIEWER role as public operational visibility.

ANTI_PATTERN:
Treating temporary scope as permanent scope.

ANTI_PATTERN:
Treating operational title as operational authority.

ANTI_PATTERN:
Using operational role vocabulary to imply implementation schema or authorization implementation.

RULE_TYPE: ANTI_PATTERN
RULE_ID: ROLE_TITLE_AS_AUTHORITY
APPLIES_TO:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_ACTION_AUTHORIZATION
STATEMENT: Treating operational title, role label, or organizational category as proof of operational authority is prohibited.
RATIONALE: Operational authority requires explicit bounded authorization.
ENFORCEMENT: Visibility and action authority must remain separately approved.

---

SECTION_ID: ROLE_SCOPE_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- OPERATIONAL_ROLE_BOUNDARIES
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines operational role boundaries.
- The document defines operational scope boundaries.
- The document separates role from scope.
- The document separates role from visibility authorization.
- The document separates role from action authorization.
- The document blocks role-as-permission drift.
- The document blocks admin-as-superuser drift.
- The document blocks manager-as-all-reps drift.
- The document blocks viewer-as-public drift.
- The document defines temporary and elevated scope boundaries.
- The document defines inheritance boundaries.
- The document prevents implementation smuggling.
- The document does not define Firebase auth implementation.
- The document does not define Firestore security rules.
- The document does not define user, role, ACL, or claims schema.
- The document does not redefine ZPE-AUTH-001 visibility authorization.
- The document does not redefine ZPE-AUTH-002 action authorization.
- The document aligns with ZPE-AUTH-001, ZPE-AUTH-002, migrated app/activity/output source, and ZPE-GRAPH-1.

VALIDATION_STATEMENT:
This document is valid when future architecture and implementation discussions can reason about operational role and operational scope without conflating role, scope, visibility authorization, action authorization, mutation authority, workflow authority, or implementation representation.

---

SECTION_ID: ROLE_SCOPE_FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_SCOPE_BOUNDARIES

RULE_TYPE: INVARIANT
RULE_ID: ROLE_AND_SCOPE_NOT_INDEPENDENT_AUTHORITY
APPLIES_TO:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_SCOPE_BOUNDARIES
STATEMENT: Operational role and operational scope help define operational context but do not independently grant visibility authorization, action authorization, mutation authority, workflow execution authority, export authority, or override authority.
RATIONALE: Operational authority must remain explicit and bounded.
ENFORCEMENT: Future workflows and implementations must validate authorization separately from role and scope categories.

RULE_TYPE: INVARIANT
RULE_ID: AUTH_003_NOT_EXECUTION_APPROVAL
APPLIES_TO:
- IMPLEMENTATION_CONTROL
- OPERATIONAL_ROLE_BOUNDARIES
STATEMENT: Approval of AUTH-003 does not authorize implementation execution, schema implementation, deployment work, or runtime authorization implementation.
RATIONALE: Architecture definition and implementation execution are separate governance concerns.
ENFORCEMENT: Stop at architecture-definition level unless explicit implementation approval is granted.
