DOC_ID: ZPE-IDENTITY-001
DOC_TITLE: User and Rep Mapping Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- USER_IDENTITY_BOUNDARIES
- REP_IDENTITY_BOUNDARIES
- USER_TO_REP_MAPPING
- OPERATIONAL_ACTOR_CONTEXT
- ACTIVITY_OWNERSHIP_CONTEXT
- AUDIT_ACTOR_ATTRIBUTION
- IDENTITY_TO_AUTHORIZATION_HANDOFF

OWNS:
- USER_AND_REP_MAPPING_PURPOSE
- IDENTITY_MAPPING_DOCTRINE
- IDENTITY_PRIMITIVE_DEFINITIONS
- USER_IDENTITY_BOUNDARY_RULES
- REP_IDENTITY_BOUNDARY_RULES
- USER_TO_REP_MAPPING_RULES
- ACTIVITY_OWNERSHIP_MAPPING_RULES
- OPERATIONAL_ACTOR_CONTEXT_RULES
- AUDIT_ACTOR_ATTRIBUTION_RULES
- IDENTITY_TO_AUTHORIZATION_HANDOFF_RULES
- IDENTITY_MAPPING_NON_OWNERSHIP_RULES
- IDENTITY_MAPPING_DRIFT_PREVENTION_RULES
- IDENTITY_MAPPING_ANTI_PATTERNS
- IDENTITY_MAPPING_ACCEPTANCE_CHECK
- IDENTITY_MAPPING_FINAL_RULES

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- VISIBILITY_AUTHORIZATION
- ACTION_AUTHORIZATION
- ROLE_AUTHORIZATION
- SCOPE_AUTHORIZATION
- MUTATION_AUTHORITY
- WORKFLOW_EXECUTION_AUTHORITY
- OPERATIONAL_TRUTH_AUTHORITY
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_STATE_SOURCE_BOUNDARY
- ACTIVITY_AUDIT_TRACE_SCHEMA
- FIREBASE_AUTH_IMPLEMENTATION
- SESSION_MANAGEMENT
- JWT_ARCHITECTURE
- AUTH_PROVIDER_IMPLEMENTATION
- USER_SCHEMA
- REP_SCHEMA
- ROLE_SCHEMA
- SCOPE_SCHEMA
- CLAIMS_SCHEMA
- ACL_SCHEMA
- FIRESTORE_SECURITY_RULES
- ROUTE_MIDDLEWARE
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-IDENTITY-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-APP-002
- ZPE-GRAPH-002

RELATED_DOCS:
- 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- USER_IDENTITY
- REP_MAPPING
- ACTOR_CONTEXT
- ACTIVITY_OWNERSHIP
- AUDIT_ATTRIBUTION
- IDENTITY_BOUNDARIES
- RETRIEVAL_FIRST

---

SECTION_ID: USER_AND_REP_MAPPING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- USER_IDENTITY_BOUNDARIES
- USER_TO_REP_MAPPING
- OPERATIONAL_ACTOR_CONTEXT

STATEMENT:
ZPE-IDENTITY-001 defines the architecture-level boundaries for operational user identity, rep identity, user-to-rep mapping, activity ownership context, operational actor context, audit actor attribution, and identity-to-authorization handoff before implementation work begins.

GOALS:
- DEFINE_USER_IDENTITY_BOUNDARIES
- DEFINE_REP_IDENTITY_BOUNDARIES
- DEFINE_USER_TO_REP_MAPPING_BOUNDARIES
- DEFINE_ACTIVITY_OWNERSHIP_CONTEXT
- DEFINE_OPERATIONAL_ACTOR_CONTEXT
- DEFINE_AUDIT_ACTOR_ATTRIBUTION_BOUNDARIES
- SEPARATE_IDENTITY_FROM_AUTHORIZATION
- SEPARATE_ACTOR_CONTEXT_FROM_WORKFLOW_TOPOLOGY
- SEPARATE_ACTIVITY_OWNERSHIP_FROM_TRUTH_AND_COMPUTATION_AUTHORITY
- PREVENT_REP_MAPPING_FROM_BECOMING_PERMISSION
- PREVENT_AUTHENTICATION_FROM_BECOMING_OPERATIONAL_AUTHORITY
- PREVENT_IMPLEMENTATION_SMUGGLING

NON_GOALS:
- DEFINE_FIREBASE_AUTH
- DEFINE_SESSION_MANAGEMENT
- DEFINE_JWT_ARCHITECTURE
- DEFINE_CLAIMS_SCHEMA
- DEFINE_USER_SCHEMA
- DEFINE_REP_SCHEMA
- DEFINE_FIRESTORE_SECURITY_RULES
- DEFINE_ROUTE_MIDDLEWARE
- DEFINE_FRONTEND_AUTHORIZATION_IMPLEMENTATION
- DEFINE_BACKEND_AUTHORIZATION_IMPLEMENTATION
- DEFINE_ACTIVITY_WORKFLOW_MECHANICS
- DEFINE_WORKFLOW_SEQUENCING
- DEFINE_WORKFLOW_TOPOLOGY
- DEFINE_TRUTH_AUTHORITY
- DEFINE_COMPUTATIONAL_AUTHORITY
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines identity mapping and actor context meaning at the architecture-definition level.

CORE_BOUNDARY:
This document does not define how identity, users, reps, claims, sessions, roles, scopes, permissions, or audit fields are technically represented.

CORE_BOUNDARY:
This document identifies the actor context that authorization, workflow, audit, output, truth, and exception source may consume, but it does not grant authority by itself.

---

SECTION_ID: IDENTITY_MAPPING_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- USER_IDENTITY_BOUNDARIES
- REP_IDENTITY_BOUNDARIES
- IDENTITY_TO_AUTHORIZATION_HANDOFF
- DRIFT_CONTROL

DOCTRINE:
Identity mapping answers who the operational actor is and which rep context may apply.

DOCTRINE:
Authorization answers what the operational actor may see or do.

DOCTRINE:
Authentication success does not independently establish operational identity mapping.

DOCTRINE:
Operational identity mapping does not independently establish visibility authorization.

DOCTRINE:
Operational identity mapping does not independently establish action authorization.

DOCTRINE:
User-to-rep mapping does not independently establish mutation authority, workflow execution authority, override authority, export authority, or public visibility.

DOCTRINE:
Rep identity represents an operational production identity, not necessarily a login account, security principal, person record, role, permission bundle, or authorization grant.

DOCTRINE:
A user identity may act in more than one operational context only when the applicable source explicitly permits and bounds that context.

DOCTRINE:
Operational actor context identifies identity meaning relevant to a workflow or event, but it does not define workflow sequencing, workflow topology, approval state, or execution authority.

DOCTRINE:
Operational actor context and role/scope interpretation are related but non-equivalent concepts.

DOCTRINE:
Identity context may influence scope interpretation, but identity source does not define scope boundaries.

DOCTRINE:
Audit actor attribution must preserve who initiated or performed an operationally meaningful action without silently rewriting actor context as rep ownership.

RULE_TYPE: INVARIANT
RULE_ID: IDENTITY_IS_NOT_AUTHORIZATION
APPLIES_TO:
- USER_IDENTITY_BOUNDARIES
- USER_TO_REP_MAPPING
- AUTHORIZATION_REVIEW
STATEMENT: Identity mapping, user-to-rep mapping, rep association, operational actor context, or audit actor attribution must not be treated as visibility authorization, action authorization, mutation authority, workflow execution authority, override authority, or implementation authority.
RATIONALE: Actor identification and authority grants are separate architecture concerns.
ENFORCEMENT: Use identity source for actor context and authorization source for authority claims.

RULE_TYPE: INVARIANT
RULE_ID: ACTOR_CONTEXT_NOT_WORKFLOW_TOPOLOGY
APPLIES_TO:
- OPERATIONAL_ACTOR_CONTEXT
- WORKFLOW_EXECUTION_AUTHORITY
- ACTIVITY_WORKFLOWS
STATEMENT: Operational actor context must not be treated as workflow sequencing, workflow topology, approval state, official completion, or execution authority.
RATIONALE: Identity meaning and workflow mechanics are separate concerns.
ENFORCEMENT: Use identity source for actor context and workflow/authorization source for sequencing, approval, completion, and execution authority.

---

SECTION_ID: IDENTITY_PRIMITIVE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- USER_IDENTITY_BOUNDARIES
- REP_IDENTITY_BOUNDARIES
- OPERATIONAL_ACTOR_CONTEXT

IDENTITY_PRIMITIVE_DEF:
USER_IDENTITY = The operationally recognized user-level identity context associated with an actor interacting with the Zimmerman Performance Engine.

IDENTITY_PRIMITIVE_DEF:
REP_IDENTITY = The stable operational production identity used to associate activity, production ownership, goals, output grouping, and rep-level operational views with a rep context.

IDENTITY_PRIMITIVE_DEF:
USER_TO_REP_MAPPING = The approved operational relationship that associates a user identity with one or more rep identities for interpretation by workflows, outputs, audits, and authorization handoff.

IDENTITY_PRIMITIVE_DEF:
OPERATIONAL_ACTOR = The actor context relevant to an operational action, workflow step, submission, correction, override, output interaction, or audit event.

IDENTITY_PRIMITIVE_DEF:
ACTIVITY_OWNER_REP = The rep identity to which activity, production credit, operational totals, and rep-output grouping are attributed.

IDENTITY_PRIMITIVE_DEF:
ACTING_USER = The user identity that initiates, performs, submits, corrects, reviews, overrides, or otherwise participates in an operational action.

IDENTITY_PRIMITIVE_DEF:
TARGET_REP_CONTEXT = The rep identity or rep operational context affected by an action, correction, output, review, or workflow step.

IDENTITY_PRIMITIVE_DEF:
AUDIT_ACTOR_ATTRIBUTION = The preserved actor context that identifies the acting user, affected rep context, and relevant identity handoff context needed to reconstruct or explain an operational action.

IDENTITY_PRIMITIVE_RULE:
Identity primitives are architecture vocabulary boundaries, not database fields, claims objects, Firebase users, Firestore documents, frontend objects, backend DTOs, or schema requirements.

IDENTITY_PRIMITIVE_RULE:
Rep identity and user identity must remain separately interpretable even when they commonly represent the same operational person.

RULE_TYPE: REQUIREMENT
RULE_ID: IDENTITY_PRIMITIVES_NOT_SCHEMA
APPLIES_TO:
- USER_SCHEMA
- REP_SCHEMA
- CLAIMS_SCHEMA
- IMPLEMENTATION_CONTROL
STATEMENT: Identity primitive definitions must not be interpreted as implementation schema, claims shape, route middleware behavior, frontend state shape, backend object shape, or Firestore collection structure.
RATIONALE: Architecture identity meaning and technical representation are separate concerns.
ENFORCEMENT: Technical representation requires separate approved implementation ownership.

RULE_TYPE: INVARIANT
RULE_ID: USER_IDENTITY_AND_REP_IDENTITY_SEPARATELY_INTERPRETABLE
APPLIES_TO:
- USER_IDENTITY_BOUNDARIES
- REP_IDENTITY_BOUNDARIES
- USER_TO_REP_MAPPING
STATEMENT: User identity and rep identity must remain separately interpretable even when a normal steady-state mapping causes them to represent the same operational person.
RATIONALE: Manager, admin, correction, support, migration, and delegated contexts require actor identity and rep attribution to remain distinct.
ENFORCEMENT: Future workflow, audit, output, and implementation source must not collapse user identity and rep identity when the distinction materially affects interpretation.

---

SECTION_ID: USER_IDENTITY_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- USER_IDENTITY_BOUNDARIES

USER_IDENTITY_RULE:
User identity identifies the operational actor context associated with a user-level participant.

USER_IDENTITY_RULE:
A user identity must not be assumed to equal a rep identity unless an approved user-to-rep mapping establishes that operational relationship.

USER_IDENTITY_RULE:
A user identity must not be assumed to equal a role, scope, permission set, claims object, session, or authentication provider identity.

USER_IDENTITY_RULE:
A user identity may be relevant to audit attribution even when the affected activity or output is owned by a different rep identity.

USER_IDENTITY_RULE:
Authentication success may provide input to user identity resolution, but authentication success alone does not define ZPE operational identity behavior.

RULE_TYPE: INVARIANT
RULE_ID: AUTHENTICATION_NOT_OPERATIONAL_IDENTITY_AUTHORITY
APPLIES_TO:
- USER_IDENTITY_BOUNDARIES
- AUTH_PROVIDER_IMPLEMENTATION
- AUTHORIZATION_REVIEW
STATEMENT: Authentication success must not be treated as complete operational identity mapping or operational authority.
RATIONALE: Login identity, operational actor context, rep mapping, and authorization are separate concerns.
ENFORCEMENT: Operational workflows must rely on approved identity mapping and authorization boundaries before interpreting actor authority.

---

SECTION_ID: REP_IDENTITY_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_IDENTITY_BOUNDARIES
- ACTIVITY_OWNERSHIP_CONTEXT

REP_IDENTITY_RULE:
Rep identity represents the operational production identity used for rep-level activity ownership, goals, summaries, dashboards, outputs, and performance interpretation.

REP_IDENTITY_RULE:
Rep identity must remain stable enough to preserve historical activity ownership, audit interpretation, and output reconstruction.

REP_IDENTITY_RULE:
Rep identity is not equivalent to a user account, authentication principal, role, scope, permission bundle, manager assignment, or employment status unless another owning source explicitly defines such a relationship.

REP_IDENTITY_RULE:
A rep identity may remain relevant to historical outputs even if the corresponding person, user account, role, manager assignment, or active status changes.

REP_IDENTITY_RULE:
Rep identity must not be reused for a materially different operational person or production context when reuse would corrupt historical interpretation.

REP_IDENTITY_RULE:
Governed rep-identity transition behavior, if ever permitted, must preserve reconstructable historical interpretation boundaries.

RULE_TYPE: INVARIANT
RULE_ID: REP_IDENTITY_STABILITY_REQUIRED
APPLIES_TO:
- REP_IDENTITY_BOUNDARIES
- ACTIVITY_OWNERSHIP_CONTEXT
- AUDIT_ACTOR_ATTRIBUTION
STATEMENT: Rep identity must remain stable across operational history unless an owning source explicitly defines a governed identity transition.
RATIONALE: Rep reuse or silent remapping can corrupt history, outputs, goals, audit, and reconstruction.
ENFORCEMENT: Future roster, user, or rep lifecycle source must preserve historical rep identity interpretation.

---

SECTION_ID: USER_TO_REP_MAPPING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- USER_TO_REP_MAPPING

MAPPING_RULE:
User-to-rep mapping establishes the approved operational relationship between a user identity and a rep identity.

MAPPING_RULE:
A user identity may map to zero, one, or multiple rep identities only when the applicable source explicitly permits and bounds the operational context.

MAPPING_RULE:
A rep identity may be associated with zero, one, or multiple user identities only when the applicable source explicitly permits and bounds the operational context.

MAPPING_RULE:
The normal steady-state interpretation should favor one active user identity mapped to one active rep identity when the user is acting as that rep's own operational production context.

MAPPING_RULE:
Any one-to-many or many-to-one mapping must preserve actor attribution, target rep context, authorization handoff, and audit reconstruction boundaries.

MAPPING_RULE:
User-to-rep mapping must not silently override role/scope, visibility authorization, action authorization, or workflow authority.

MAPPING_RULE:
Mapping ambiguity must be treated as unresolved identity context until resolved by approved source or workflow behavior.

RULE_TYPE: REQUIREMENT
RULE_ID: AMBIGUOUS_REP_MAPPING_MUST_NOT_DEFAULT_TO_AUTHORITY
APPLIES_TO:
- USER_TO_REP_MAPPING
- AUTHORIZATION_REVIEW
STATEMENT: Ambiguous user-to-rep mapping must not default to elevated visibility, action authority, mutation authority, workflow execution authority, override authority, or output access.
RATIONALE: Ambiguity in identity context can create unauthorized access or incorrect attribution.
ENFORCEMENT: If mapping is ambiguous, route through identity source and the relevant authorization/workflow source before authority is interpreted.

---

SECTION_ID: ACTIVITY_OWNERSHIP_MAPPING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_OWNERSHIP_CONTEXT
- USER_TO_REP_MAPPING

OWNERSHIP_RULE:
Activity ownership identifies the rep identity that receives operational production attribution for activity, totals, outputs, goals, and rep-level performance context.

OWNERSHIP_RULE:
Activity ownership context identifies operational production attribution only and does not independently establish workflow authority, truth authority, computational authority, synchronization authority, or lifecycle authority.

OWNERSHIP_RULE:
Activity ownership is not necessarily identical to the acting user identity.

OWNERSHIP_RULE:
Own-rep activity submission commonly involves the acting user and activity owner rep representing the same operational person, but this equivalence must not be assumed for manager/admin/support/correction contexts.

OWNERSHIP_RULE:
Manager, admin, support, correction, override, migration, or reconstruction workflows may involve an acting user modifying, reviewing, correcting, or reconstructing state for a target rep without becoming the activity owner rep.

OWNERSHIP_RULE:
Activity owner rep context must remain separately identifiable from acting user context when the distinction matters to audit, correction, attribution, output, or authorization interpretation.

RULE_TYPE: INVARIANT
RULE_ID: ACTING_USER_NOT_ALWAYS_ACTIVITY_OWNER
APPLIES_TO:
- ACTIVITY_OWNERSHIP_CONTEXT
- AUDIT_ACTOR_ATTRIBUTION
- ACTIVITY_WORKFLOWS
STATEMENT: Acting user identity must not always be treated as the activity owner rep identity.
RATIONALE: Corrections, manager actions, admin actions, migrations, and support workflows can affect another rep's operational state.
ENFORCEMENT: Future workflow and audit source must preserve acting-user context separately from target/owner rep context when materially relevant.

RULE_TYPE: INVARIANT
RULE_ID: ACTIVITY_OWNERSHIP_NOT_AUTHORITY_OWNERSHIP
APPLIES_TO:
- ACTIVITY_OWNERSHIP_CONTEXT
- OPERATIONAL_TRUTH_AUTHORITY
- COMPUTATIONAL_AUTHORITY
STATEMENT: Activity ownership context must not be treated as workflow authority, operational truth authority, computational authority, synchronization authority, or lifecycle authority.
RATIONALE: Production attribution and authority ownership are separate concepts.
ENFORCEMENT: Use identity source for activity ownership attribution and the applicable authority source for truth, workflow, computation, synchronization, or lifecycle authority.

---

SECTION_ID: OPERATIONAL_ACTOR_CONTEXT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_ACTOR_CONTEXT

ACTOR_CONTEXT_RULE:
Operational actor context must identify the actor meaning needed by the affected workflow, output, audit, authorization, or exception review.

ACTOR_CONTEXT_RULE:
Operational actor context may include acting user identity, activity owner rep, target rep context, delegated context, correction context, override context, or support context when materially relevant.

ACTOR_CONTEXT_RULE:
Operational actor context identifies identity meaning relevant to a workflow or event, but it does not define workflow sequencing, workflow topology, approval state, or execution authority.

ACTOR_CONTEXT_RULE:
Operational actor context must remain explicit enough to support downstream authorization handoff and audit reconstruction.

ACTOR_CONTEXT_RULE:
Operational actor context must not be inferred solely from UI route, button visibility, display state, local cache, authentication success, or previously visible output.

ACTOR_CONTEXT_RULE:
When actor context changes across workflow steps, future workflow source must preserve the distinction between initiator, submitter, approver, corrector, reviewer, target rep, and affected owner rep where materially relevant.

RULE_TYPE: REQUIREMENT
RULE_ID: OPERATIONAL_ACTOR_CONTEXT_MUST_BE_EXPLICIT_WHEN_MATERIAL
APPLIES_TO:
- OPERATIONAL_ACTOR_CONTEXT
- WORKFLOW_AUTHORITY
- AUDIT_ACTOR_ATTRIBUTION
STATEMENT: Operational actor context must be explicit when actor identity, rep ownership, delegation, correction, override, or audit meaning materially affects interpretation.
RATIONALE: Implicit actor context creates authorization drift and audit ambiguity.
ENFORCEMENT: Future workflow and implementation source must not collapse materially distinct actor contexts.

---

SECTION_ID: AUDIT_ACTOR_ATTRIBUTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUDIT_ACTOR_ATTRIBUTION

AUDIT_RULE:
Audit actor attribution must preserve the acting user identity when an operationally meaningful action is initiated, submitted, corrected, overridden, reviewed, reconstructed, or otherwise performed.

AUDIT_RULE:
Audit actor attribution must preserve the affected rep identity or target rep context when an action affects rep-owned operational state, output, or history.

AUDIT_RULE:
Audit actor attribution must not rewrite manager/admin/support/correction actions as if they were directly performed by the activity owner rep.

AUDIT_RULE:
Audit actor attribution must not rewrite delegated or elevated actions as ordinary own-rep activity without preserving the relevant actor context.

AUDIT_RULE:
Audit actor attribution is not itself permission approval, workflow completion, truth authority, or implementation schema.

AUDIT_RULE:
Historical audit interpretation must preserve enough actor context for reconstructable interpretation by the owning audit/trace source even when user-to-rep mapping, role, scope, active status, or manager assignment changes later.

RULE_TYPE: INVARIANT
RULE_ID: AUDIT_ATTRIBUTION_MUST_PRESERVE_ACTOR_AND_TARGET_CONTEXT
APPLIES_TO:
- AUDIT_ACTOR_ATTRIBUTION
- ACTIVITY_CORRECTION
- EXCEPTION_GOVERNANCE
STATEMENT: Audit actor attribution must preserve materially relevant acting-user context and affected-rep context without collapsing them into a single identity.
RATIONALE: Audit and reconstruction require knowing who acted and whose operational state was affected.
ENFORCEMENT: Future audit, correction, exception, and implementation source must preserve actor/target distinctions where materially relevant.

---

SECTION_ID: IDENTITY_TO_AUTHORIZATION_HANDOFF_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IDENTITY_TO_AUTHORIZATION_HANDOFF

HANDOFF_RULE:
Identity source may provide actor context, user-to-rep mapping, activity owner rep, target rep context, and audit actor attribution for authorization source to consume.

HANDOFF_RULE:
Authorization source must control visibility authorization, action authorization, role/scope interpretation, mutation authority, workflow execution authority, and override authority.

HANDOFF_RULE:
A resolved identity mapping may be required before authorization can be interpreted, but resolved identity mapping is not itself authorization approval.

HANDOFF_RULE:
Role and scope interpretation may depend on identity context, but role/scope source controls role and scope boundaries.

HANDOFF_RULE:
Visibility and action authorization may depend on identity context, but authorization source controls visibility and action approval.

HANDOFF_RULE:
Workflow authority may depend on identity context, but workflow and authorization source control workflow authority and official completion boundaries.

RULE_TYPE: INVARIANT
RULE_ID: IDENTITY_HANDOFF_REQUIRES_AUTHORIZATION_SOURCE_FOR_AUTHORITY
APPLIES_TO:
- IDENTITY_TO_AUTHORIZATION_HANDOFF
- AUTHORIZATION_REVIEW
STATEMENT: Identity-to-authorization handoff must route authority claims to the relevant authorization source after actor context is identified.
RATIONALE: Identity source provides context, not authority grant.
ENFORCEMENT: Binding authority answers must cite or rely on authorization source after identity context is resolved.

---

SECTION_ID: IDENTITY_MAPPING_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_CONTROL

NON_OWNERSHIP_RULE:
This document does not define Firebase authentication implementation.

NON_OWNERSHIP_RULE:
This document does not define session, JWT, provider, claims, ACL, role, scope, permission, user, or rep storage schema.

NON_OWNERSHIP_RULE:
This document does not define Firestore security rules.

NON_OWNERSHIP_RULE:
This document does not define route middleware, frontend guards, backend guards, or service-layer implementation.

NON_OWNERSHIP_RULE:
This document does not define activity workflow mechanics, correction mechanics, queue mechanics, synchronization mechanics, or output payload shape.

NON_OWNERSHIP_RULE:
This document does not define whether a user may see, submit, correct, approve, override, export, reconcile, or mutate operational state.

NON_OWNERSHIP_RULE:
This document does not authorize implementation planning, implementation execution, deployment work, or runtime code changes.

RULE_TYPE: INVARIANT
RULE_ID: IDENTITY_001_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of ZPE-IDENTITY-001 does not authorize identity implementation, authorization implementation, security rules, schema design, runtime code, deployment work, or execution work.
RATIONALE: Architecture-source approval and implementation approval are separate governance controls.
ENFORCEMENT: Stop at source-definition level unless explicit implementation approval is granted.

---

SECTION_ID: IDENTITY_MAPPING_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DRIFT_CONTROL

DRIFT_RULE:
Authentication-implies-operational-identity behavior is prohibited.

DRIFT_RULE:
Identity-implies-authorization behavior is prohibited.

DRIFT_RULE:
Rep-mapping-implies-permission behavior is prohibited.

DRIFT_RULE:
Role-implies-user-to-rep mapping behavior is prohibited.

DRIFT_RULE:
Manager-can-act-as-any-rep-by-mapping behavior is prohibited unless explicitly approved by owning source.

DRIFT_RULE:
Admin-can-act-as-any-rep-by-mapping behavior is prohibited unless explicitly approved by owning source.

DRIFT_RULE:
Acting-user-equals-activity-owner behavior is prohibited when manager/admin/support/correction/override context is materially relevant.

DRIFT_RULE:
Audit-rewrite-to-target-rep behavior is prohibited when a different acting user performed the action.

DRIFT_RULE:
Current mapping overwrites historical actor interpretation behavior is prohibited.

RULE_TYPE: INVARIANT
RULE_ID: CURRENT_MAPPING_MUST_NOT_REWRITE_HISTORY
APPLIES_TO:
- USER_TO_REP_MAPPING
- AUDIT_ACTOR_ATTRIBUTION
- HISTORICAL_RECONSTRUCTION
STATEMENT: Current user-to-rep mapping changes must not silently rewrite historical activity ownership, acting-user attribution, audit interpretation, or reconstructable operational history.
RATIONALE: Identity and role changes over time must not corrupt historical truth or audit lineage.
ENFORCEMENT: Historical interpretation requires preserved context or explicitly governed transition behavior.

---

SECTION_ID: IDENTITY_MAPPING_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- IMPLEMENTATION_CONTROL

ANTI_PATTERN:
PATTERN_ID: LOGIN_EQUALS_REP
STATEMENT: Treating an authenticated login as automatically equivalent to a rep identity is prohibited.
RATIONALE: Authentication, user identity, and rep identity are separate architecture concepts.

ANTI_PATTERN:
PATTERN_ID: REP_MAPPING_EQUALS_PERMISSION
STATEMENT: Treating user-to-rep mapping as permission to see, edit, submit, correct, approve, override, export, or mutate data is prohibited.
RATIONALE: Mapping provides actor context, not authority.

ANTI_PATTERN:
PATTERN_ID: MANAGER_MAPPING_AS_IMPERSONATION
STATEMENT: Treating manager scope or admin responsibility as implicit user-to-rep impersonation is prohibited.
RATIONALE: Supervisory context and acting-as-rep behavior require explicit source boundaries.

ANTI_PATTERN:
PATTERN_ID: AUDIT_COLLAPSES_ACTOR_AND_TARGET
STATEMENT: Recording only the affected rep when a different user acted is prohibited where the distinction materially affects audit, correction, override, or reconstruction.
RATIONALE: Actor and target context must remain reconstructable.

ANTI_PATTERN:
PATTERN_ID: CURRENT_IDENTITY_REWRITES_HISTORICAL_IDENTITY
STATEMENT: Reinterpreting historical activity solely through current user/rep mappings is prohibited.
RATIONALE: Historical reconstruction must preserve the context that existed or was recorded at the time of action.

---

SECTION_ID: IDENTITY_MAPPING_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- ACCEPTANCE_VALIDATION

ACCEPTANCE_CRITERIA:
- The document defines user identity boundaries.
- The document defines rep identity boundaries.
- The document defines user-to-rep mapping boundaries.
- The document defines activity ownership context.
- The document defines operational actor context.
- The document defines audit actor attribution boundaries.
- The document defines identity-to-authorization handoff boundaries.
- The document separates identity mapping from visibility authorization.
- The document separates identity mapping from action authorization.
- The document separates operational actor context from workflow topology and execution authority.
- The document separates activity ownership from truth authority, computational authority, synchronization authority, and lifecycle authority.
- The document separates acting user from activity owner rep where materially relevant.
- The document protects historical interpretation from current mapping drift.
- The document does not define schema, claims, Firebase auth, security rules, frontend implementation, backend implementation, or runtime code.
- The document does not authorize implementation work.

---

SECTION_ID: IDENTITY_MAPPING_FINAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FINAL_RULES

RULE_TYPE: INVARIANT
RULE_ID: IDENTITY_SOURCE_OWNS_ACTOR_CONTEXT_NOT_AUTHORITY
APPLIES_TO:
- USER_IDENTITY_BOUNDARIES
- USER_TO_REP_MAPPING
- IDENTITY_TO_AUTHORIZATION_HANDOFF
STATEMENT: ZPE-IDENTITY-001 owns actor context, user-to-rep mapping, activity ownership context, and audit actor attribution boundaries, but it does not own authorization grants.
RATIONALE: Identity source and authorization source must remain separately governable.
ENFORCEMENT: Use identity source for who/which-rep questions and authorization source for may-see/may-act questions.

RULE_TYPE: INVARIANT
RULE_ID: IDENTITY_CONTEXT_MUST_BE_PRESERVED_FOR_AUDITABLE_OPERATIONS
APPLIES_TO:
- OPERATIONAL_ACTOR_CONTEXT
- AUDIT_ACTOR_ATTRIBUTION
- ACTIVITY_OWNERSHIP_CONTEXT
STATEMENT: Operationally meaningful actions must preserve enough identity context to distinguish acting user, affected rep, activity owner rep, and authorization handoff context when those distinctions materially affect audit or reconstruction.
RATIONALE: Auditability requires actor and target context, not just final state.
ENFORCEMENT: Future workflow, audit, exception, and implementation source must preserve identity context where materially relevant.
