DOC_ID: ZPE-AUTH-002
DOC_TITLE: Operational Action Authorization Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-17
LAST_UPDATED: 2026-05-19
LAST_APPROVED: 2026-05-19
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTION_ELIGIBILITY
- ACTION_SCOPE_BOUNDARIES
- MUTATION_AUTHORITY_BOUNDARIES
- WORKFLOW_EXECUTION_AUTHORIZATION
- ACTION_AUTHORITY_DRIFT_PREVENTION

OWNS:
- AUTH_002_MIGRATION_TRACE
- OPERATIONAL_ACTION_AUTHORIZATION_PURPOSE
- OPERATIONAL_ACTION_AUTHORIZATION_DOCTRINE
- OPERATIONAL_ACTION_SCOPE_CATEGORY_RULES
- ACTION_ELIGIBILITY_RULES
- MUTATION_AUTHORITY_BOUNDARY_RULES
- WORKFLOW_EXECUTION_AUTHORITY_RULES
- OVERRIDE_AND_ESCALATION_BOUNDARY_RULES
- ACTION_SCOPE_INHERITANCE_RULES
- ACTION_AUTHORIZATION_CONTEXT_RULES
- ACTION_AUTHORIZATION_NON_OWNERSHIP_RULES
- ACTION_AUTHORIZATION_DRIFT_PREVENTION_RULES
- ACTION_AUTHORIZATION_ANTI_PATTERNS
- ACTION_AUTHORIZATION_ACCEPTANCE_CHECK
- ACTION_AUTHORIZATION_FINAL_RULES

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
- OPERATIONAL_VISIBILITY_AUTHORIZATION
- VISIBILITY_ELIGIBILITY
- VISIBILITY_SCOPE_BOUNDARIES
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_SHARED_OUTPUT_CONSUMPTION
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
- COMPONENT_DESIGN
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- SYNCHRONIZATION_ARCHITECTURE
- CACHE_ARCHITECTURE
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
- ZPE-GRAPH-1
- ZPE-DOMAINS-000
- ZPE-AUTH-000
- ZPE-AUTH-001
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
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- ACTION_AUTHORIZATION
- MUTATION_AUTHORITY
- WORKFLOW_EXECUTION_AUTHORITY
- ACTION_ELIGIBILITY
- AUTHORIZATION_BOUNDARIES
- DRIFT_CONTROL
- ARCHITECTURE_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: AUTH_002_MIGRATION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- SOURCE_MIGRATION
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY

MIGRATION_ACTION:
OPTION_B_RECLASSIFICATION_COMPLETED

MIGRATED_FROM_DOC_ID:
ZPE-APP-010

MIGRATED_FROM_PATH:
app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md

MIGRATED_TO_DOC_ID:
ZPE-AUTH-002

MIGRATED_TO_PATH:
10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md

MIGRATION_RULE:
ZPE-AUTH-002 is the current retrieval-first authorization-domain source for operational action authorization behavior after creation, read-back verification, and routing through ZPE-AUTH-000.

MIGRATION_RULE:
The old APP-010 path is historical trace only after this document is routed current.

MIGRATION_RULE:
This document is a full inline migration of the accepted APP-010 source behavior. It is not a wrapper, placeholder, partial migration stub, or inherits-unchanged reference.

---

SECTION_ID: OPERATIONAL_ACTION_AUTHORIZATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTION_ELIGIBILITY

STATEMENT:
ZPE-AUTH-002 defines operational action authorization boundaries, action eligibility behavior, mutation authority boundaries, workflow execution authorization boundaries, override boundaries, and action scope separation before implementation work begins.

GOALS:
- DEFINE_OPERATIONAL_ACTION_AUTHORIZATION_BOUNDARIES
- DEFINE_ACTION_ELIGIBILITY_BEHAVIOR
- SEPARATE_ACTION_AUTHORIZATION_FROM_VISIBILITY_AUTHORIZATION
- SEPARATE_MUTATION_AUTHORITY_FROM_WORKFLOW_EXECUTION_AUTHORITY
- SEPARATE_ACTION_AUTHORITY_FROM_OPERATIONAL_TRUTH_AUTHORITY
- PREVENT_ACTION_AUTHORIZATION_DRIFT
- PREVENT_HIDDEN_SUPERUSER_BEHAVIOR
- PREVENT_IMPLEMENTATION_SMUGGLING

NON_GOALS:
- DEFINE_FIREBASE_AUTH
- DEFINE_JWT_ARCHITECTURE
- DEFINE_SESSION_MANAGEMENT
- DEFINE_FIRESTORE_SECURITY_RULES
- DEFINE_AUTH_PROVIDER_IMPLEMENTATION
- DEFINE_ROUTE_MIDDLEWARE
- DEFINE_ROLE_STORAGE
- DEFINE_USER_SCHEMA
- DEFINE_ACL_SCHEMA
- DEFINE_FRONTEND_AUTHORIZATION_IMPLEMENTATION
- DEFINE_BACKEND_AUTHORIZATION_IMPLEMENTATION
- DEFINE_WORKFLOW_IMPLEMENTATION
- DEFINE_UI_LAYOUT
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines who may be eligible to perform operational actions at the architecture-boundary level.

CORE_BOUNDARY:
This document does not define how action authorization is technically implemented.

CORE_BOUNDARY:
This document does not define visibility authorization; ZPE-AUTH-001 owns operational visibility authorization.

CORE_BOUNDARY:
This document does not define activity correction workflow mechanics; ZPE-ACTIVITY-004 owns activity correction and supersession workflow boundaries.

---

SECTION_ID: OPERATIONAL_ACTION_AUTHORIZATION_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- OPERATIONAL_ACTION_AUTHORIZATION
- DRIFT_CONTROL

DOCTRINE:
Operational action authorization controls eligibility to perform operational actions.

DOCTRINE:
Authentication success does not independently establish operational action authorization.

DOCTRINE:
Visibility authorization does not imply action authorization.

DOCTRINE:
Operational visibility does not imply mutation authority.

DOCTRINE:
Operational visibility does not imply workflow execution authority.

DOCTRINE:
UI presence does not imply action authorization.

DOCTRINE:
Route access does not imply action authorization.

DOCTRINE:
Synchronization access does not imply workflow execution authority.

DOCTRINE:
Operational action authority must be explicit, bounded, and scoped to the actor, action, target, and operational context.

DOCTRINE:
Higher operational responsibility does not automatically create unrestricted action authority.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_NOT_ACTION_AUTHORITY
APPLIES_TO:
- OPERATIONAL_ACTION_AUTHORIZATION
- OPERATIONAL_VISIBILITY_AUTHORIZATION
STATEMENT: Approved operational visibility must not be treated as approval to perform operational actions.
RATIONALE: Seeing operational information and acting on operational truth are separate authority concerns.
ENFORCEMENT: Future workflows and implementations must validate action eligibility separately from visibility eligibility.

RULE_TYPE: INVARIANT
RULE_ID: ACTION_AUTHORITY_MUST_BE_EXPLICIT
APPLIES_TO:
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTION_ELIGIBILITY
STATEMENT: Operational action authority must be explicitly approved for the relevant actor, action type, target scope, and operational context.
RATIONALE: Unbounded action authority creates hidden superuser behavior and operational risk.
ENFORCEMENT: Do not infer action authority from authentication, visibility, role title, route access, UI presence, payload access, or synchronization access.

---

SECTION_ID: OPERATIONAL_ACTION_SCOPE_CATEGORY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTION_SCOPE_BOUNDARIES
- OPERATIONAL_ACTION_AUTHORIZATION

ACTION_SCOPE_DEF:
OWN_OPERATIONAL_ACTION = An action performed by an actor against that actor's own approved operational scope.

ACTION_SCOPE_DEF:
CROSS_REP_OPERATIONAL_ACTION = An action performed by an actor against another rep's operational scope.

ACTION_SCOPE_DEF:
MANAGER_OPERATIONAL_ACTION = An action performed under approved supervisory operational scope.

ACTION_SCOPE_DEF:
ADMIN_OPERATIONAL_ACTION = An action performed under approved administrative operational scope.

ACTION_SCOPE_DEF:
AGENCY_OPERATIONAL_ACTION = An action affecting agency-level operational scope.

ACTION_SCOPE_DEF:
EXPORT_REPORT_ACTION = An action that creates, exposes, triggers, or distributes export, report, or snapshot output.

ACTION_SCOPE_DEF:
CORRECTION_ACTION = An action requesting, approving, rejecting, voiding, restoring, superseding, or otherwise changing previously official operational state through an approved correction workflow.

ACTION_SCOPE_DEF:
OVERRIDE_ACTION = An action that bypasses, replaces, escalates, or modifies ordinary operational workflow behavior through explicit bounded authority.

ACTION_SCOPE_DEF:
RECONCILIATION_ACTION = An action that triggers, approves, or controls reconciliation of downstream outputs to approved current operational state.

ACTION_SCOPE_DEF:
WORKFLOW_EXECUTION_ACTION = An action that starts, advances, retries, cancels, approves, rejects, or completes an operational workflow path.

CATEGORY_RULE:
Operational action categories are architecture vocabulary boundaries rather than implementation roles, database fields, claims, UI buttons, API routes, or permission records.

CATEGORY_RULE:
An action category does not automatically imply eligibility to perform that action.

CATEGORY_RULE:
One actor may be eligible for one action category without being eligible for another action category.

CATEGORY_RULE:
Correction actions must remain aligned with ZPE-ACTIVITY-004 correction and supersession workflow boundaries.

CATEGORY_RULE:
Export and report actions must remain aligned with ZPE-OUTPUT-001 shared output and export consumption boundaries.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTION_CATEGORIES_NOT_SCHEMA
APPLIES_TO:
- ACTION_SCOPE_BOUNDARIES
- FIRESTORE_SCHEMA
- USER_SCHEMA
- ROLE_SCHEMA
- ACL_SCHEMA
STATEMENT: Operational action categories must not be interpreted as implementation schema, role schema, ACL schema, claims structure, route structure, or frontend authorization object shape.
RATIONALE: Action authorization doctrine and technical representation are separate concerns.
ENFORCEMENT: Technical representation requires separate approved implementation or schema source ownership.

---

SECTION_ID: ACTION_ELIGIBILITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTION_ELIGIBILITY
- OPERATIONAL_ACTION_AUTHORIZATION

ACTION_ELIGIBILITY_DEF:
Action eligibility is the approved authority for an actor to perform a specific operational action against a specific operational target within a specific operational context.

ELIGIBILITY_MUST_CONSIDER:
- Actor identity.
- Actor operational scope.
- Requested action type.
- Target operational scope.
- Affected rep where applicable.
- Effective date or time window where applicable.
- Workflow state where applicable.
- Visibility authorization where visibility is required but not sufficient.
- Mutation authority where official state may change.
- Correction authority where previously official state may change.
- Export or report authority where operational output may be exposed.
- Escalation or override authority where ordinary workflow behavior is bypassed or modified.

ELIGIBILITY_RULE:
Action eligibility must be evaluated separately from visibility eligibility.

ELIGIBILITY_RULE:
Action eligibility must be evaluated before an operational action mutates official state, executes workflow authority, exposes restricted output, or triggers reconciliation behavior.

ELIGIBILITY_RULE:
A successful eligibility check for one action does not automatically approve other action types.

ELIGIBILITY_RULE:
Action eligibility must not be inferred from button visibility, route access, payload access, role title, or authentication status alone.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTION_ELIGIBILITY_REQUIRES_ACTOR_ACTION_TARGET_CONTEXT
APPLIES_TO:
- ACTION_ELIGIBILITY
- OPERATIONAL_ACTION_AUTHORIZATION
STATEMENT: Operational action eligibility requires actor, action type, target scope, and operational context to be known before the action is authorized.
RATIONALE: Operational action risk depends on who is acting, what they are doing, what they are acting on, and the workflow context.
ENFORCEMENT: Actions without sufficient actor-action-target-context must not proceed as authorized operational actions.

RULE_TYPE: INVARIANT
RULE_ID: ONE_ACTION_APPROVAL_NOT_GLOBAL_ACTION_APPROVAL
APPLIES_TO:
- ACTION_ELIGIBILITY
- ACTION_SCOPE_BOUNDARIES
STATEMENT: Approval for one operational action must not be treated as approval for all operational actions.
RATIONALE: Different actions carry different operational risk and authority requirements.
ENFORCEMENT: Future workflows must validate action eligibility at the applicable action boundary.

---

SECTION_ID: MUTATION_AUTHORITY_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MUTATION_AUTHORITY_BOUNDARIES
- OPERATIONAL_ACTION_AUTHORIZATION

MUTATION_AUTHORITY_DEF:
Mutation authority is the approved eligibility to change operational state, workflow state, correction state, visibility state, or output state through an authorized operational action.

MUTATION_RULE:
Visibility authorization is not mutation authority.

MUTATION_RULE:
Workflow visibility is not mutation authority.

MUTATION_RULE:
Payload access is not mutation authority.

MUTATION_RULE:
Export access is not mutation authority.

MUTATION_RULE:
UI editability appearance is not mutation authority.

MUTATION_RULE:
Mutation authority must be validated before official state mutation, correction action completion, workflow authority transition, or operational output exposure.

MUTATION_RULE:
Mutation authority does not independently create official operational truth unless the owning workflow defines a completed official authority path.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_NOT_MUTATION_AUTHORITY_APP_010
APPLIES_TO:
- MUTATION_AUTHORITY_BOUNDARIES
- OPERATIONAL_VISIBILITY_AUTHORIZATION
STATEMENT: Operational visibility must not be treated as authority to mutate operational state.
RATIONALE: Visibility and mutation are separate operational controls.
ENFORCEMENT: Future implementation and workflow source must validate mutation authority separately from visibility authorization.

RULE_TYPE: REQUIREMENT
RULE_ID: MUTATION_REQUIRES_ACTION_AUTHORIZATION
APPLIES_TO:
- MUTATION_AUTHORITY_BOUNDARIES
- OPERATIONAL_ACTION_AUTHORIZATION
STATEMENT: Any operational action that can change official state, workflow state, correction state, visibility state, or output state requires approved action authorization.
RATIONALE: Operational mutation can affect shared truth, traceability, visibility, or downstream outputs.
ENFORCEMENT: Mutation-capable actions must not execute based on UI presence, route access, or visibility alone.

---

SECTION_ID: WORKFLOW_EXECUTION_AUTHORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WORKFLOW_EXECUTION_AUTHORIZATION
- OPERATIONAL_ACTION_AUTHORIZATION

WORKFLOW_EXECUTION_AUTHORITY_DEF:
Workflow execution authority is approved eligibility to start, advance, approve, reject, retry, cancel, complete, void, restore, supersede, override, or reconcile an operational workflow path.

WORKFLOW_EXECUTION_RULE:
Workflow execution authority is separate from visibility authorization.

WORKFLOW_EXECUTION_RULE:
Workflow execution authority is separate from mutation authority, although a workflow action may also require mutation authority.

WORKFLOW_EXECUTION_RULE:
Workflow execution authority is separate from operational truth authority.

WORKFLOW_EXECUTION_RULE:
Permission to view workflow status does not authorize advancing the workflow.

WORKFLOW_EXECUTION_RULE:
Permission to submit a request does not authorize approval of that request.

WORKFLOW_EXECUTION_RULE:
Permission to retry or reconcile processing does not authorize correction, override, or truth mutation unless separately approved.

WORKFLOW_EXECUTION_RULE:
Workflow execution authority must respect the official completion, validation, authority, and failure boundaries of the owning workflow source.

RULE_TYPE: REQUIREMENT
RULE_ID: WORKFLOW_EXECUTION_AUTHORITY_SEPARATE
APPLIES_TO:
- WORKFLOW_EXECUTION_AUTHORIZATION
- OPERATIONAL_ACTION_AUTHORIZATION
STATEMENT: Workflow execution authority must be validated separately from visibility authorization and must be scoped to the requested workflow action.
RATIONALE: Observing a workflow and executing a workflow step carry different authority requirements.
ENFORCEMENT: Future workflow source must identify which operational actions require execution authorization.

RULE_TYPE: INVARIANT
RULE_ID: REQUEST_SUBMISSION_NOT_APPROVAL_AUTHORITY
APPLIES_TO:
- WORKFLOW_EXECUTION_AUTHORIZATION
- ACTION_ELIGIBILITY
STATEMENT: Authority to submit an operational request must not be treated as authority to approve, reject, override, or complete that request.
RATIONALE: Submission and approval are separate workflow authority events.
ENFORCEMENT: Future workflows must separate request initiation from request approval when both exist.

---

SECTION_ID: OVERRIDE_AND_ESCALATION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTION_SCOPE_BOUNDARIES

OVERRIDE_AUTHORITY_DEF:
Override authority is approved eligibility to bypass, replace, escalate, modify, or resolve ordinary operational workflow behavior through an explicitly bounded action path.

ESCALATION_AUTHORITY_DEF:
Escalation authority is approved eligibility to move an operational action, workflow, or decision into a higher review or authority context without automatically granting final mutation or override authority.

OVERRIDE_RULE:
Override authority must be explicit and bounded.

OVERRIDE_RULE:
Override authority must not be inferred from admin visibility, manager visibility, role title, route access, UI presence, or troubleshooting access.

OVERRIDE_RULE:
Override authority does not automatically imply authority for unrelated operational domains.

OVERRIDE_RULE:
Escalation authority does not automatically imply approval authority.

OVERRIDE_RULE:
Override and escalation actions should preserve traceability when operational truth, correction lineage, visibility, or shared outputs are affected.

OVERRIDE_RULE:
Future security or workflow source may impose stricter requirements on override and escalation behavior.

RULE_TYPE: INVARIANT
RULE_ID: OVERRIDE_AUTHORITY_EXPLICIT_AND_BOUNDED
APPLIES_TO:
- OVERRIDE_AND_ESCALATION_BOUNDARY_RULES
- ACTION_ELIGIBILITY
STATEMENT: Override authority must be explicitly approved and bounded to the relevant operational scope, action type, and context.
RATIONALE: Hidden override authority creates uncontrolled operational risk.
ENFORCEMENT: Do not infer override eligibility from general admin, manager, troubleshooting, or visibility status.

RULE_TYPE: INVARIANT
RULE_ID: ESCALATION_NOT_APPROVAL
APPLIES_TO:
- OVERRIDE_AND_ESCALATION_BOUNDARY_RULES
- WORKFLOW_EXECUTION_AUTHORIZATION
STATEMENT: Authority to escalate an operational action does not independently authorize approval, rejection, mutation, correction, override, or workflow completion.
RATIONALE: Escalation routes decisions; it does not necessarily resolve them.
ENFORCEMENT: Approval or mutation after escalation requires separately approved authority.

---

SECTION_ID: ACTION_SCOPE_INHERITANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTION_SCOPE_BOUNDARIES
- ACTION_ELIGIBILITY

INHERITANCE_RULE:
Action authority inheritance must be explicit.

INHERITANCE_RULE:
Own-operational action eligibility does not imply cross-rep action eligibility.

INHERITANCE_RULE:
Manager-supervised visibility does not imply manager action authority.

INHERITANCE_RULE:
Manager action authority does not imply admin action authority.

INHERITANCE_RULE:
Admin action authority does not imply unrestricted action authority.

INHERITANCE_RULE:
Agency-level visibility does not imply agency-level action authority.

INHERITANCE_RULE:
Export/report visibility does not imply export/report action authority.

INHERITANCE_RULE:
Correction authority in one operational scope does not imply correction authority in another operational scope.

INHERITANCE_RULE:
Workflow execution authority in one workflow does not imply execution authority in another workflow.

RULE_TYPE: INVARIANT
RULE_ID: ACTION_AUTHORITY_NOT_AUTOMATICALLY_INHERITED
APPLIES_TO:
- ACTION_SCOPE_INHERITANCE_RULES
- ACTION_ELIGIBILITY
STATEMENT: Operational action authority must not be automatically inherited across scopes, roles, workflows, or action categories unless an ACTIVE source explicitly approves the inheritance.
RATIONALE: Hidden inheritance creates broad unintended authority.
ENFORCEMENT: Future authorization source must define inheritance explicitly before relying on it.

RULE_TYPE: ANTI_PATTERN
RULE_ID: MANAGER_IS_SUPERUSER
APPLIES_TO:
- ACTION_SCOPE_INHERITANCE_RULES
- OPERATIONAL_ACTION_AUTHORIZATION
STATEMENT: Treating manager visibility, manager role, or manager supervision as unrestricted operational action authority is prohibited.
RATIONALE: Supervisory context does not equal universal mutation, correction, export, override, or workflow execution authority.
ENFORCEMENT: Manager action authority must be explicitly scoped.

---

SECTION_ID: ACTION_AUTHORIZATION_CONTEXT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTION_ELIGIBILITY
- OPERATIONAL_ACTION_AUTHORIZATION

CONTEXT_RULE:
Temporary action authority does not automatically become persistent action authority.

CONTEXT_RULE:
Troubleshooting action authority does not automatically become operational ownership authority.

CONTEXT_RULE:
Migration action authority does not automatically become steady-state action authority.

CONTEXT_RULE:
Emergency or exception action authority must remain bounded to the approved exception context.

CONTEXT_RULE:
Audit review authority does not automatically become mutation or workflow execution authority.

CONTEXT_RULE:
Report generation authority does not automatically become export distribution authority.

CONTEXT_RULE:
Synchronization or reconciliation authority does not automatically become correction or override authority.

RULE_TYPE: REQUIREMENT
RULE_ID: TEMPORARY_ACTION_AUTHORITY_BOUNDED
APPLIES_TO:
- ACTION_AUTHORIZATION_CONTEXT_RULES
- ACTION_ELIGIBILITY
STATEMENT: Temporary, troubleshooting, migration, emergency, or exception action authority must remain bounded to the approved context and must not silently become persistent operational authority.
RATIONALE: Temporary access often creates long-term drift when not bounded.
ENFORCEMENT: Future source must identify context limits when granting non-standard action authority.

---

SECTION_ID: ACTION_AUTHORIZATION_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_CONTROL
- OPERATIONAL_ACTION_AUTHORIZATION

NON_OWNERSHIP_RULE:
This document does not define Firebase authentication implementation.

NON_OWNERSHIP_RULE:
This document does not define JWT architecture.

NON_OWNERSHIP_RULE:
This document does not define session management.

NON_OWNERSHIP_RULE:
This document does not define Firestore security rules.

NON_OWNERSHIP_RULE:
This document does not define auth provider implementation.

NON_OWNERSHIP_RULE:
This document does not define route middleware.

NON_OWNERSHIP_RULE:
This document does not define frontend authorization implementation.

NON_OWNERSHIP_RULE:
This document does not define backend authorization implementation.

NON_OWNERSHIP_RULE:
This document does not define user schema.

NON_OWNERSHIP_RULE:
This document does not define role schema.

NON_OWNERSHIP_RULE:
This document does not define ACL schema.

NON_OWNERSHIP_RULE:
This document does not define payload schema.

NON_OWNERSHIP_RULE:
This document does not define UI layout.

NON_OWNERSHIP_RULE:
This document does not authorize implementation execution.

RULE_TYPE: INVARIANT
RULE_ID: AUTH_002_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- OPERATIONAL_ACTION_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of AUTH-002 does not authorize runtime authorization implementation, security implementation, schema implementation, deployment work, or execution work.
RATIONALE: Architecture authorization doctrine and implementation execution are separate governance concerns.
ENFORCEMENT: Stop at source-definition level unless explicit implementation approval is granted.

---

SECTION_ID: ACTION_AUTHORIZATION_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTION_AUTHORITY_DRIFT_PREVENTION
- DRIFT_CONTROL

DRIFT_RULE:
Visibility-implies-action behavior is prohibited.

DRIFT_RULE:
Route-access-implies-action behavior is prohibited.

DRIFT_RULE:
Button-visible-implies-authorized behavior is prohibited.

DRIFT_RULE:
Payload-access-implies-action behavior is prohibited.

DRIFT_RULE:
Synchronization-access-implies-execution-authority behavior is prohibited.

DRIFT_RULE:
Manager-is-superuser behavior is prohibited.

DRIFT_RULE:
Admin-is-unrestricted-superuser behavior is prohibited unless explicitly bounded by ACTIVE source.

DRIFT_RULE:
Submit-authority-implies-approval-authority behavior is prohibited.

DRIFT_RULE:
Escalation-authority-implies-approval-authority behavior is prohibited.

DRIFT_RULE:
Override authority must not remain implicit.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTION_AUTHORIZATION_DRIFT_MUST_BE_NAMED
APPLIES_TO:
- ACTION_AUTHORITY_DRIFT_PREVENTION
- SOURCE_REVIEW
STATEMENT: Operational action authorization ambiguity or drift affecting operational interpretation, mutation, workflow execution, correction, override, export, or reconciliation must be explicitly resolved before implementation approval.
RATIONALE: Hidden action authority assumptions create operational and security instability.
ENFORCEMENT: Resolve through approved source clarification, amendment, supersession, or explicit bounded authority definition.

---

SECTION_ID: ACTION_AUTHORIZATION_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- ACTION_AUTHORITY_DRIFT_PREVENTION
- OPERATIONAL_ACTION_AUTHORIZATION

ANTI_PATTERN:
Treating successful authentication as automatic operational action authorization.

ANTI_PATTERN:
Treating operational visibility as operational action authorization.

ANTI_PATTERN:
Treating route access as action approval.

ANTI_PATTERN:
Treating button or menu presence as action approval.

ANTI_PATTERN:
Treating payload access as action authority.

ANTI_PATTERN:
Treating synchronization access as workflow execution authority.

ANTI_PATTERN:
Treating manager visibility as universal manager action authority.

ANTI_PATTERN:
Treating admin role as unrestricted action authority without explicit scope.

ANTI_PATTERN:
Treating request submission authority as request approval authority.

ANTI_PATTERN:
Treating escalation authority as final decision authority.

ANTI_PATTERN:
Treating override authority as implied by troubleshooting access.

ANTI_PATTERN:
Using action authorization vocabulary to imply implementation schema, claims structure, route middleware, frontend state, or backend service design.

RULE_TYPE: ANTI_PATTERN
RULE_ID: UI_PRESENCE_AS_ACTION_AUTHORITY
APPLIES_TO:
- OPERATIONAL_ACTION_AUTHORIZATION
- FRONTEND_IMPLEMENTATION
STATEMENT: Treating the presence of a UI control, button, route, page, menu, or form as proof of operational action authorization is prohibited.
RATIONALE: UI presence may reflect presentation, visibility, configuration, stale state, or implementation error rather than approved authority.
ENFORCEMENT: Operational actions require approved action eligibility independent of UI presence.

RULE_TYPE: ANTI_PATTERN
RULE_ID: AUTHENTICATION_AS_ACTION_AUTHORITY
APPLIES_TO:
- OPERATIONAL_ACTION_AUTHORIZATION
- AUTH_PROVIDER_IMPLEMENTATION
STATEMENT: Treating authentication success as proof of operational action authorization is prohibited.
RATIONALE: Authentication identifies or admits an actor; it does not grant every operational action.
ENFORCEMENT: Action eligibility must be evaluated separately from authentication state.

---

SECTION_ID: ACTION_AUTHORIZATION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- OPERATIONAL_ACTION_AUTHORIZATION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines operational action authorization boundaries.
- The document separates action authorization from visibility authorization.
- The document separates mutation authority from visibility authority.
- The document separates workflow execution authority from visibility authority.
- The document separates request submission authority from approval authority.
- The document defines operational action scope categories.
- The document defines action eligibility requirements.
- The document defines override and escalation boundaries.
- The document defines action inheritance limits.
- The document blocks manager-is-superuser drift.
- The document blocks UI-presence-as-authority drift.
- The document blocks route-access-as-authority drift.
- The document blocks synchronization-as-execution-authority drift.
- The document blocks implementation smuggling.
- The document does not define Firebase authentication implementation.
- The document does not define Firestore security rules.
- The document does not define JWT architecture.
- The document does not define role, user, ACL, or payload schema.
- The document does not define runtime authorization implementation.
- The document does not redefine ZPE-AUTH-001 visibility authorization.
- The document does not redefine ZPE-ACTIVITY-004 correction workflow mechanics.
- The document aligns with ZPE-AUTH-001, ZPE-APP-001, ZPE-APP-002, migrated activity/output source, and ZPE-GRAPH-1.

VALIDATION_STATEMENT:
This document is valid when future architecture and implementation discussions can determine who may perform which operational actions without conflating action authorization, visibility authorization, mutation authority, workflow execution authority, operational truth authority, or implementation mechanics.

---

SECTION_ID: ACTION_AUTHORIZATION_FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTION_ELIGIBILITY
- ACTION_SCOPE_BOUNDARIES

RULE_TYPE: INVARIANT
RULE_ID: OPERATIONAL_ACTIONS_REQUIRE_APPROVED_ELIGIBILITY
APPLIES_TO:
- OPERATIONAL_ACTION_AUTHORIZATION
- ACTION_ELIGIBILITY
STATEMENT: Operational actions require approved action eligibility for the actor, action type, target scope, and operational context.
RATIONALE: Operational action authority must be explicit, bounded, and separate from visibility, authentication, UI presence, and synchronization access.
ENFORCEMENT: Future workflows and implementations must not execute operational actions without approved action eligibility boundaries.

RULE_TYPE: INVARIANT
RULE_ID: ACTION_AUTHORIZATION_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- OPERATIONAL_ACTION_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of AUTH-002 does not authorize runtime authorization implementation, schema implementation, deployment work, or execution work.
RATIONALE: Action authorization doctrine and implementation execution are separate governance concerns.
ENFORCEMENT: Stop at architecture-definition level unless explicit implementation approval is granted.
