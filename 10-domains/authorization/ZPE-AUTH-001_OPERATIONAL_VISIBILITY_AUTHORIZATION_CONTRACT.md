DOC_ID: ZPE-AUTH-001
DOC_TITLE: Operational Visibility Authorization Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-19
LAST_APPROVED: 2026-05-19
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- VISIBILITY_ELIGIBILITY
- VISIBILITY_SCOPE_BOUNDARIES
- VISIBILITY_LEAKAGE_PREVENTION
- VISIBILITY_SCOPE_SEPARATION

OWNS:
- AUTH_001_MIGRATION_TRACE
- OPERATIONAL_VISIBILITY_AUTHORIZATION_PURPOSE
- OPERATIONAL_VISIBILITY_AUTHORIZATION_DOCTRINE
- OPERATIONAL_VISIBILITY_SCOPE_RULES
- VISIBILITY_ELIGIBILITY_RULES
- VISIBILITY_BOUNDARY_SEPARATION_RULES
- AUTHORIZATION_CONTEXT_BOUNDARY_RULES
- VISIBILITY_SCOPE_INHERITANCE_RULES
- VISIBILITY_LEAKAGE_PREVENTION_RULES
- OUTPUT_VISIBILITY_AUTHORIZATION_RULES
- VISIBILITY_AUTHORIZATION_NON_OWNERSHIP_RULES
- VISIBILITY_AUTHORIZATION_DRIFT_PREVENTION_RULES
- VISIBILITY_AUTHORIZATION_ANTI_PATTERNS
- VISIBILITY_AUTHORIZATION_ACCEPTANCE_CHECK
- VISIBILITY_AUTHORIZATION_FINAL_RULES

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- FIREBASE_AUTH_IMPLEMENTATION
- JWT_ARCHITECTURE
- SESSION_MANAGEMENT
- FIRESTORE_SECURITY_RULES
- AUTH_PROVIDER_IMPLEMENTATION
- ROUTE_MIDDLEWARE
- PAYLOAD_SCHEMA
- USER_SCHEMA
- ROLE_SCHEMA
- ACL_SCHEMA
- FRONTEND_AUTHORIZATION_IMPLEMENTATION
- BACKEND_AUTHORIZATION_IMPLEMENTATION
- UI_LAYOUT
- SYNCHRONIZATION_ARCHITECTURE
- CACHE_ARCHITECTURE
- MUTATION_AUTHORITY
- WORKFLOW_EXECUTION_AUTHORITY
- OPERATIONAL_TRUTH_AUTHORITY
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
- ZPE-AUTH-000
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
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- VISIBILITY_AUTHORIZATION
- VISIBILITY_BOUNDARIES
- OUTPUT_VISIBILITY
- AUTHORIZATION_DOCTRINE
- LEAKAGE_PREVENTION
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: AUTH_001_MIGRATION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- SOURCE_MIGRATION
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY

MIGRATION_ACTION:
OPTION_B_RECLASSIFICATION_COMPLETED

MIGRATED_FROM_DOC_ID:
ZPE-APP-009

MIGRATED_FROM_PATH:
app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md

MIGRATED_TO_DOC_ID:
ZPE-AUTH-001

MIGRATED_TO_PATH:
10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md

MIGRATION_RULE:
ZPE-AUTH-001 is the current retrieval-first authorization-domain source for operational visibility authorization behavior after creation, read-back verification, and routing through ZPE-AUTH-000.

MIGRATION_RULE:
The old APP-009 path is historical trace only after this document is routed current.

MIGRATION_RULE:
This document is a full inline migration of the accepted APP-009 source behavior. It is not a wrapper, placeholder, partial migration stub, or inherits-unchanged reference.

---

SECTION_ID: OPERATIONAL_VISIBILITY_AUTHORIZATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OPERATIONAL_VISIBILITY_AUTHORIZATION

STATEMENT:
ZPE-AUTH-001 defines operational visibility authorization boundaries, operational visibility eligibility behavior, and operational visibility scope separation before implementation work begins.

GOALS:
- DEFINE_VISIBILITY_AUTHORIZATION_BOUNDARIES
- DEFINE_VISIBILITY_SCOPE_BOUNDARIES
- DEFINE_VISIBILITY_ELIGIBILITY_BEHAVIOR
- SEPARATE_VISIBILITY_FROM_MUTATION_AUTHORITY
- SEPARATE_VISIBILITY_FROM_WORKFLOW_AUTHORITY
- PREVENT_VISIBILITY_LEAKAGE
- PREVENT_AUTHORIZATION_DRIFT
- PREVENT_IMPLEMENTATION_SMUGGLING

NON_GOALS:
- DEFINE_FIREBASE_AUTH
- DEFINE_JWT_ARCHITECTURE
- DEFINE_FIRESTORE_RULES
- DEFINE_ROUTE_GUARDS
- DEFINE_ROLE_STORAGE
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_RUNTIME_AUTHORIZATION
- DEFINE_UI_IMPLEMENTATION
- AUTHORIZE_IMPLEMENTATION_EXECUTION

---

SECTION_ID: OPERATIONAL_VISIBILITY_AUTHORIZATION_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- DRIFT_CONTROL

DOCTRINE:
Visibility authorization controls operational visibility eligibility.

DOCTRINE:
Authentication success does not independently establish operational visibility authorization.

DOCTRINE:
Operational visibility authorization is primarily governed through approved operational visibility scopes rather than implicit object-level visibility assumptions.

DOCTRINE:
UI presence does not independently establish operational visibility authorization.

DOCTRINE:
Visibility authorization does not imply mutation authority.

DOCTRINE:
Visibility authorization does not imply workflow authority.

DOCTRINE:
Visibility authorization does not imply operational truth authority.

DOCTRINE:
Synchronization visibility does not independently establish visibility authorization.

DOCTRINE:
Route accessibility does not independently establish operational visibility authorization.

DOCTRINE:
Export accessibility does not independently establish public operational visibility.

---

SECTION_ID: OPERATIONAL_VISIBILITY_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VISIBILITY_SCOPE_BOUNDARIES

VISIBILITY_SCOPE_DEF:
LOCAL_PERSONAL_VISIBILITY = Operational visibility restricted to one isolated workflow context.

VISIBILITY_SCOPE_DEF:
OWN_OPERATIONAL_VISIBILITY = Operational visibility associated with a user's own operational activity scope.

DOCTRINE:
Own-operational visibility remains bounded by approved operational visibility rules.

VISIBILITY_SCOPE_DEF:
MANAGER_SUPERVISED_VISIBILITY = Operational visibility bounded to approved supervisory operational scope.

VISIBILITY_SCOPE_DEF:
TEAM_VISIBILITY = Operational visibility bounded to approved operational team scope.

VISIBILITY_SCOPE_DEF:
AGENCY_VISIBILITY = Operational visibility bounded to approved agency-level operational scope.

VISIBILITY_SCOPE_DEF:
PUBLIC_VISIBILITY = Operational visibility exposed outside restricted internal operational visibility boundaries.

VISIBILITY_SCOPE_DEF:
EXPORT_REPORT_VISIBILITY = Operational visibility exposed through export, reporting, or snapshot behavior.

VISIBILITY_SCOPE_DEF:
HISTORICAL_RECONSTRUCTABLE_VISIBILITY = Operational visibility associated with reconstructable operational history.

VISIBILITY_SCOPE_DEF:
RESTRICTED_OPERATIONAL_VISIBILITY = Operational visibility requiring explicit bounded visibility eligibility approval.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_SCOPES_NOT_IMPLEMENTATION_ROLES
APPLIES_TO:
- VISIBILITY_SCOPE_BOUNDARIES
STATEMENT: Operational visibility scopes must not be interpreted as implementation roles, database roles, claims structures, route structures, or frontend authorization objects.
RATIONALE: Operational visibility doctrine and implementation structure are separate concerns.
ENFORCEMENT: Technical representation requires separate approved source ownership.

---

SECTION_ID: VISIBILITY_ELIGIBILITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VISIBILITY_ELIGIBILITY

ELIGIBILITY_RULE:
Operational visibility requires approved visibility eligibility.

ELIGIBILITY_RULE:
Visibility eligibility may differ across operational visibility scopes.

ELIGIBILITY_RULE:
Visibility eligibility is separate from mutation authority.

ELIGIBILITY_RULE:
Visibility eligibility is separate from workflow execution authority.

ELIGIBILITY_RULE:
Visibility eligibility is separate from synchronization visibility.

ELIGIBILITY_RULE:
Historical reconstructability does not automatically imply unrestricted visibility eligibility.

ELIGIBILITY_RULE:
Approved visibility eligibility in one operational scope does not automatically imply visibility eligibility in another operational scope.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_NOT_MUTATION_AUTHORITY
APPLIES_TO:
- VISIBILITY_ELIGIBILITY
- MUTATION_AUTHORITY
STATEMENT: Approved operational visibility does not independently establish operational mutation authority.
RATIONALE: Visibility and operational mutation are separate concerns.
ENFORCEMENT: Mutation authority requires separate approved authority boundaries.

---

SECTION_ID: VISIBILITY_BOUNDARY_SEPARATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VISIBILITY_SCOPE_BOUNDARIES
- DRIFT_CONTROL

BOUNDARY_RULE:
Visibility authorization is separate from workflow authority.

BOUNDARY_RULE:
Visibility authorization is separate from mutation authority.

BOUNDARY_RULE:
Visibility authorization is separate from operational truth authority.

BOUNDARY_RULE:
Visibility authorization is separate from synchronization visibility.

BOUNDARY_RULE:
Visibility authorization is separate from export visibility.

BOUNDARY_RULE:
Visibility authorization is separate from historical reconstructable visibility.

BOUNDARY_RULE:
Visibility eligibility in one operational boundary does not automatically imply eligibility in another operational boundary.

RULE_TYPE: INVARIANT
RULE_ID: SYNCHRONIZATION_NOT_AUTHORIZATION
APPLIES_TO:
- VISIBILITY_SCOPE_BOUNDARIES
- SYNCHRONIZATION_ARCHITECTURE
STATEMENT: Synchronization behavior must not independently establish operational visibility authorization.
RATIONALE: Synchronization behavior and visibility authorization are separate concerns.
ENFORCEMENT: Visibility authorization requires approved visibility eligibility boundaries.

---

SECTION_ID: AUTHORIZATION_CONTEXT_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- VISIBILITY_SCOPE_BOUNDARIES

CONTEXT_RULE:
Visibility authorization in one operational context does not automatically establish persistent visibility authorization across future operational contexts.

CONTEXT_RULE:
Temporary operational visibility does not automatically become permanent operational visibility.

CONTEXT_RULE:
Escalated operational visibility does not automatically establish unrestricted operational visibility.

CONTEXT_RULE:
Troubleshooting visibility does not automatically establish operational ownership or unrestricted historical visibility.

CONTEXT_RULE:
Audit review visibility does not automatically establish operational mutation authority.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORIZATION_CONTEXTS_NOT_RUNTIME_IMPLEMENTATION
APPLIES_TO:
- OPERATIONAL_VISIBILITY_AUTHORIZATION
STATEMENT: Authorization context boundaries must not be interpreted as support tooling, escalation tooling, audit tooling, session mechanics, or runtime authorization implementation.
RATIONALE: Authorization doctrine and implementation mechanics are separate concerns.
ENFORCEMENT: Runtime implementation requires separate approved source ownership.

---

SECTION_ID: VISIBILITY_SCOPE_INHERITANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VISIBILITY_SCOPE_BOUNDARIES

INHERITANCE_RULE:
Visibility inheritance must be explicitly approved.

INHERITANCE_RULE:
Manager-supervised visibility does not automatically imply unrestricted operational visibility.

INHERITANCE_RULE:
Agency visibility does not automatically imply public visibility.

INHERITANCE_RULE:
Export visibility does not automatically imply public visibility.

INHERITANCE_RULE:
Historical reconstructable visibility does not automatically imply unrestricted visibility.

INHERITANCE_RULE:
Synchronization visibility does not automatically imply authorized visibility.

RULE_TYPE: INVARIANT
RULE_ID: HIGHER_SCOPE_NOT_AUTOMATICALLY_UNRESTRICTED
APPLIES_TO:
- VISIBILITY_SCOPE_BOUNDARIES
STATEMENT: Higher operational visibility scope does not automatically establish unrestricted operational visibility eligibility.
RATIONALE: Visibility scope escalation requires explicit approval boundaries.
ENFORCEMENT: Visibility inheritance requires explicit operational approval.

---

SECTION_ID: VISIBILITY_LEAKAGE_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VISIBILITY_SCOPE_BOUNDARIES
- DRIFT_CONTROL

LEAKAGE_RULE:
Operational visibility exposure must remain bounded to approved visibility eligibility.

LEAKAGE_RULE:
Payload synchronization visibility must not independently establish visibility authorization.

LEAKAGE_RULE:
Export visibility must not independently establish public operational visibility.

LEAKAGE_RULE:
Historical reconstructable visibility must not independently establish unrestricted operational visibility.

LEAKAGE_RULE:
UI structure must not independently establish visibility authorization.

LEAKAGE_RULE:
Operational visibility controls should consider both direct operational visibility and materially derived operational visibility when the distinction materially affects operational interpretation.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_LEAKAGE_PROHIBITED
APPLIES_TO:
- VISIBILITY_SCOPE_BOUNDARIES
STATEMENT: Operational visibility leakage across unauthorized visibility scopes is prohibited.
RATIONALE: Visibility exposure must remain bounded to approved visibility authorization.
ENFORCEMENT: Visibility expansion requires explicit approved visibility eligibility.

---

SECTION_ID: OUTPUT_VISIBILITY_AUTHORIZATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OUTPUT_VISIBILITY
- VISIBILITY_SCOPE_BOUNDARIES

OUTPUT_RULE:
Shared operational outputs may consume approved operational activity state only within approved operational visibility authorization boundaries.

OUTPUT_RULE:
Visibility authorization requirements remain applicable to synchronized operational outputs, exports, reports, payloads, and shared operational visibility surfaces.

OUTPUT_RULE:
Shared-output consumption approval does not independently establish visibility authorization eligibility.

RULE_TYPE: INVARIANT
RULE_ID: OUTPUT_CONSUMPTION_NOT_VISIBILITY_APPROVAL
APPLIES_TO:
- OUTPUT_VISIBILITY
- VISIBILITY_ELIGIBILITY
STATEMENT: Approval for operational output consumption does not independently establish operational visibility authorization eligibility.
RATIONALE: Output consumption doctrine and visibility authorization doctrine are separate concerns.
ENFORCEMENT: Outputs require both approved state consumption and approved visibility authorization.

---

SECTION_ID: VISIBILITY_AUTHORIZATION_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_CONTROL

NON_OWNERSHIP_RULE:
This document does not define Firebase authentication implementation.

NON_OWNERSHIP_RULE:
This document does not define JWT or session architecture.

NON_OWNERSHIP_RULE:
This document does not define Firestore security rules.

NON_OWNERSHIP_RULE:
This document does not define claims implementation.

NON_OWNERSHIP_RULE:
This document does not define route middleware.

NON_OWNERSHIP_RULE:
This document does not define frontend authorization implementation.

NON_OWNERSHIP_RULE:
This document does not define backend authorization implementation.

NON_OWNERSHIP_RULE:
This document does not define payload schema.

NON_OWNERSHIP_RULE:
This document does not define user schema.

NON_OWNERSHIP_RULE:
This document does not define role schema.

NON_OWNERSHIP_RULE:
This document does not authorize implementation execution.

RULE_TYPE: INVARIANT
RULE_ID: AUTH_001_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of AUTH-001 does not authorize runtime authorization implementation, security implementation, schema implementation, deployment work, or execution work.
RATIONALE: Architecture approval and implementation approval are separate governance controls.
ENFORCEMENT: Stop at source-definition level unless explicit implementation approval is granted.

---

SECTION_ID: VISIBILITY_AUTHORIZATION_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DRIFT_CONTROL

DRIFT_RULE:
Synchronization-implies-visibility behavior is prohibited.

DRIFT_RULE:
Manager-is-superuser behavior is prohibited.

DRIFT_RULE:
Visibility-is-mutation-authority behavior is prohibited.

DRIFT_RULE:
Export-is-public behavior is prohibited.

DRIFT_RULE:
Payload-is-authorization behavior is prohibited.

DRIFT_RULE:
Route-access-is-visibility-authority behavior is prohibited.

DRIFT_RULE:
Historical-reconstructability-is-unrestricted-visibility behavior is prohibited.

DRIFT_RULE:
UI presence implies visibility authorization behavior is prohibited.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_DRIFT_REQUIRES_EXPLICIT_RESOLUTION
APPLIES_TO:
- DRIFT_CONTROL
STATEMENT: Operational visibility ambiguity or drift affecting operational interpretation must be explicitly resolved before implementation approval.
RATIONALE: Hidden visibility assumptions create long-term authorization instability.
ENFORCEMENT: Resolve through approved source clarification, amendment, or supersession.

---

SECTION_ID: VISIBILITY_AUTHORIZATION_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL

ANTI_PATTERN:
Treating successful authentication as automatic operational visibility authorization.

ANTI_PATTERN:
Treating manager visibility as universal visibility.

ANTI_PATTERN:
Treating route access as operational visibility approval.

ANTI_PATTERN:
Treating payload access as visibility authorization.

ANTI_PATTERN:
Treating export access as public visibility.

ANTI_PATTERN:
Treating historical reconstructability as unrestricted visibility.

ANTI_PATTERN:
Treating visibility authorization as mutation authority.

ANTI_PATTERN:
Treating synchronization visibility as authorization approval.

ANTI_PATTERN:
Treating UI visibility as proof of approved operational visibility authorization.

ANTI_PATTERN:
Treating temporary operational visibility as permanent operational visibility.

---

SECTION_ID: VISIBILITY_AUTHORIZATION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines operational visibility authorization boundaries.
- The document defines operational visibility scopes.
- The document separates visibility authorization from mutation authority.
- The document separates visibility authorization from workflow authority.
- The document separates visibility authorization from operational truth authority.
- The document separates synchronization visibility from visibility authorization.
- The document prevents unauthorized visibility leakage.
- The document prevents visibility inheritance drift.
- The document prevents implementation smuggling.
- The document does not define Firebase authentication implementation.
- The document does not define Firestore security rules.
- The document does not define JWT architecture.
- The document does not define runtime authorization implementation.
- The document aligns with ZPE-ACTIVITY-003, ZPE-ACTIVITY-005, and ZPE-OUTPUT-001.

VALIDATION_STATEMENT:
This document is valid when future architecture and implementation discussions can determine who may see which operational visibility scopes without conflating visibility authorization, mutation authority, synchronization behavior, workflow authority, or implementation mechanics.

---

SECTION_ID: VISIBILITY_AUTHORIZATION_FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- VISIBILITY_SCOPE_BOUNDARIES

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_REQUIRES_APPROVED_ELIGIBILITY
APPLIES_TO:
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- VISIBILITY_ELIGIBILITY
STATEMENT: Operational visibility requires approved operational visibility eligibility boundaries.
RATIONALE: Visibility authorization must remain bounded to approved operational visibility doctrine.
ENFORCEMENT: Operational visibility exposure requires approved visibility eligibility.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of AUTH-001 does not authorize runtime authorization implementation, schema implementation, deployment work, or execution work.
RATIONALE: Visibility authorization doctrine and implementation execution are separate governance concerns.
ENFORCEMENT: Stop at architecture-definition level unless explicit implementation approval is granted.
