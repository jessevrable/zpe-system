DOC_ID: ZPE-BUILD-072
DOC_TITLE: Production Provider and Schema Decision Contract
DOC_TYPE: BUILD_READINESS_CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-07-06
LAST_UPDATED: 2026-07-06
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PRODUCTION_PROVIDER_AND_SCHEMA_DECISION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE_PROVIDER_DECISION
- PRODUCTION_SCHEMA_REPRESENTATION_BOUNDARY
- PRODUCTION_AUTH_SECURITY_BOUNDARY_CLASSIFICATION
- PRODUCTION_ACTIVITY_WRITE_READ_BOUNDARY_CLASSIFICATION
- PRODUCTION_PERSONAL_CALCULATION_READ_MODEL_POSTURE
- PRODUCTION_PROTECTED_STATE_BEHAVIOR
- NO_DOWNSTREAM_EXPANSION_CONSTRAINTS
- SOURCE_ONLY_IMPLEMENTATION_AUTHORIZATION_HANDOFF

OWNS:
- B072_PURPOSE
- B072_SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- PRODUCTION_PROVIDER_DECISION
- CONCEPTUAL_RECORD_FAMILY_DECISION
- AUTH_SECURITY_DECISION_BOUNDARY
- FIRST_WRITE_AND_READ_CLASS_BOUNDARY
- PERSONAL_CALCULATION_READ_MODEL_POSTURE
- PROTECTED_STATE_BEHAVIOR_DECISION
- VALIDATION_STRATEGY_BOUNDARY
- NO_DOWNSTREAM_EXPANSION_BOUNDARY
- IMPLEMENTATION_HANDOFF_DECISION
- B072_SOURCE_ONLY_CONTAINMENT
- B072_ACCEPTANCE_CHECK
- B072_FINAL_RULE

DOES_NOT_OWN:
- APPLICATION_RUNTIME_BEHAVIOR
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- DATABASE_IMPLEMENTATION
- FIRESTORE_COLLECTION_DESIGN
- FIRESTORE_DOCUMENT_PATH_DESIGN
- DATABASE_FIELD_DESIGN
- DATABASE_INDEX_DESIGN
- DTO_DESIGN
- API_DESIGN
- SERVER_ACTION_DESIGN
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- DEPLOYMENT_WORKFLOWS
- DATA_IMPORT_PIPELINES
- MIGRATION_SCRIPTS
- EXECUTABLE_TEST_IMPLEMENTATION
- PACKAGE_OR_DEPENDENCY_CHANGES
- GENERATED_INVENTORY
- LEADERBOARD_CONSUMPTION
- COMPETITION_CONSUMPTION
- OPERATING_OVERVIEW_OFFICIAL_METRICS_CONSUMPTION
- REPORTS
- EXPORTS
- COMPENSATION_OR_PAY_PLAN_BEHAVIOR
- CRM_INTEGRATIONS
- ALLSTATE_INTEGRATIONS
- IMPLEMENTATION_EXECUTION_APPROVAL
- SOURCE_PROMOTION_APPROVAL
- BRANCH_APPROVAL
- PR_APPROVAL
- MERGE_APPROVAL
- AUTO_APPROVAL
- AUTO_MERGE

DEPENDS_ON:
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
- ZPE-BUILD-038
- ZPE-BUILD-066
- ZPE-BUILD-067
- ZPE-BUILD-068
- ZPE-BUILD-069
- ZPE-BUILD-070
- ZPE-BUILD-071
- ZPE-APP-001
- ZPE-APP-002
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-ACTIVITY-006
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-TIME-001
- ZPE-SYNC-001
- ZPE-COMP-001
- ZPE-COMP-002
- ZPE-OUTPUT-001
- ZPE-OUTPUT-002
- ZPE-OUTPUT-003
- ZPE-COMPETITION-001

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
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-066_AUGUST_MVP_IMPLEMENTATION_SCOPE_AND_ROLLOUT_TARGET_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-067_OFFICIAL_RUNTIME_TRUTH_AND_PERSISTENCE_HANDOFF_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-068_MVP_RUNTIME_DATA_MODEL_AND_STORAGE_BOUNDARY_PLAN.md
- 20-build-readiness/ZPE-BUILD-069_OFFICIAL_ACTIVITY_PERSISTENCE_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-070_ACTIVITY_DURABLE_PERSISTENCE_VERTICAL_SLICE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-071_PRODUCTION_DATA_FOUNDATION_AND_CALCULATION_READINESS_CONTRACT.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- PRODUCTION_PROVIDER_DECISION
- FIRESTORE
- CONCEPTUAL_SCHEMA_BOUNDARY
- PRODUCTION_ACTIVITY_TRUTH
- AUGUST_MVP
- AUTH_SECURITY_BOUNDARY
- PROTECTED_STATE
- COMPUTE_ON_READ
- SOURCE_ONLY
- IMPLEMENTATION_AUTHORIZATION_HANDOFF
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B072_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- PRODUCTION_PROVIDER_AND_SCHEMA_DECISION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE_PROVIDER_DECISION

STATEMENT:
ZPE-BUILD-072 defines the source-only production provider, conceptual schema representation, auth/security boundary, first write/read class, protected-state behavior, validation strategy, and downstream non-expansion constraints required after ZPE-BUILD-071 before `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE` can move toward an implementation authorization source.

SKELETON_CHECKPOINT:
DOC_ID `ZPE-BUILD-072`, target path `20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md`, source family `20-build-readiness`, work type `SOURCE_DOCUMENT_CREATION`, source-only scope, status ACTIVE, LAST_APPROVED PENDING, routing impact to ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002, with no app/runtime/schema/auth/security/deployment/generated/package/test changes.

DOCTRINE:
This document may decide provider suitability and conceptual record-family responsibility for the first production Activity truth slice. It must not define executable provider implementation, Firestore collection names, document paths, field names, indexes, DTOs, API routes, server-action signatures, auth claims, ACLs, security rules, route guards, deployment, imports, migrations, or tests.

DOCTRINE:
Implementation observations from the current app-local Activity repository, local storage adapter, setup seed, personal calculation helpers, and synthetic leaderboard are evidence only. Active source documents control production meaning, authority, freshness, validity, output eligibility, and implementation approval.

RULE_TYPE: INVARIANT
RULE_ID: B072_IS_SOURCE_ONLY_DECISION_BOUNDARY
APPLIES_TO:
- PRODUCTION_PROVIDER_AND_SCHEMA_DECISION
- IMPLEMENTATION_CONTROL
STATEMENT: B072 is a source-only provider and conceptual schema decision boundary; it does not authorize runtime implementation, database implementation, auth/security implementation, app edits, deployment, package changes, generated inventory staging, approval, merge, auto-approval, or auto-merge.
RATIONALE: Provider selection can otherwise be mistaken for execution approval.
ENFORCEMENT: Future work must route through the implementation handoff source and exact human approval before execution.

---

SECTION_ID: B072_SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- HUMAN_REVIEW_BOUNDARY

NON_AUTHORIZATION:
B072 does not implement Firestore, create collections, create documents, create indexes, create fields, create DTOs, create APIs, create server actions, create route guards, create security rules, install packages, configure deployment, write migrations, write imports, write executable tests, or modify app runtime files.

NON_AUTHORIZATION:
B072 does not authorize Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, pay plan, CRM, Allstate integration, data import pipelines, setup mutation, goal mutation, private planning mutation, manager/admin views, team views, all-rep views, or shared team views to consume production Activity rows.

HUMAN_REVIEW_REQUIRED_FOR:
- Source change acceptance.
- Branch or PR approval.
- Merge.
- Source promotion.
- Implementation planning approval.
- Implementation execution approval.
- Firestore implementation.
- Auth/security implementation.
- Deployment.
- Downstream consumer expansion.

RULE_TYPE: INVARIANT
RULE_ID: PROVIDER_SELECTION_NOT_EXECUTION_APPROVAL
APPLIES_TO:
- FIRESTORE_PROVIDER_SELECTION
- IMPLEMENTATION_CONTROL
STATEMENT: Selecting Firestore as the provider for the first Activity truth slice does not approve Firestore implementation, schema design, collections, paths, fields, indexes, auth/security enforcement, deployment, tests, imports, migrations, or runtime edits.
RATIONALE: Provider suitability and executable provider design are separate governance steps.
ENFORCEMENT: Stop before implementation unless a future ACTIVE implementation authorization source and exact human approval authorize the defined target.

---

SECTION_ID: PRODUCTION_PROVIDER_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_PROVIDER_DECISION
- FIRESTORE_PROVIDER_BOUNDARY

PROVIDER_DECISION:
SELECTED_PROVIDER: FIRESTORE
SELECTED_FOR: FIRST_PRODUCTION_ACTIVITY_TRUTH_SLICE_ONLY
TARGET_ID: AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
DECISION_STATUS: SOURCE_SELECTED_IMPLEMENTATION_BLOCKED

RATIONALE:
Firestore is selected as the bounded production provider candidate for the first production Activity truth slice because current ZPE source needs a durable production provider for official Activity row persistence, same-actor readback, supporting identity and lifecycle context, protected-state handling, trace/provenance, and personal read consumption while preserving a narrow first-slice boundary.

RATIONALE:
The selected slice is document-oriented, identity-scoped, authorization-sensitive, and traceable. Those needs fit a provider that can durably store operational records and support future security-rule and server-authorized access patterns, provided later source defines the exact representation and enforcement.

PROVIDER_ALLOWED_TO_OWN:
- Durable production persistence substrate for the first Activity truth slice.
- Production persistence availability and read/write failure classification as provider-operation outcomes.
- Storage-level enforcement substrate after future auth/security source approves exact rules.
- Record retrieval substrate for current-rep self-entry readback and personal calculation reads after future implementation authorization.

PROVIDER_DOES_NOT_OWN:
- Activity metric meaning.
- Activity workflow meaning.
- Officiality, freshness, validity, invalidation, or supersession semantics.
- Identity, user-to-rep mapping, role, scope, or action authority meaning.
- Rep lifecycle meaning.
- Goal meaning or private planning meaning.
- Formula or calculation meaning.
- Output eligibility.
- Competition or leaderboard authority.
- Reports, exports, compensation, CRM, Allstate integration, or deployment behavior.
- Collection names, document paths, fields, indexes, DTOs, APIs, server actions, route guards, security rules, claims, ACLs, imports, migrations, or tests in this source PR.

SOURCE_CONTROLLED_OUTSIDE_PROVIDER:
- Activity source controls Activity row meaning, metric identity, official state, correction/supersession, and trace meaning.
- Identity source controls actor identity, rep identity, user-to-rep mapping, and actor attribution meaning.
- Authorization source controls visibility, action authority, role/scope separation, permissions, and capability boundaries.
- Lifecycle source controls active/non-test rep requirements and historical rep status interpretation.
- Truth source controls freshness, officiality, protected state, validity, invalidation, replacement, and survivability semantics.
- Time source controls operational date, period, workday, close-window, late-entry-window, and reset primitives.
- Goals source controls official goals and private planning separation.
- Computation and Output source control derived value semantics and output consumption.
- Competition source controls Leaderboard and Competition exclusion until future source authorizes consumption.

IMPLEMENTATION_STILL_BLOCKED_UNTIL:
- A future implementation authorization source defines exact approved artifact classes and execution scope.
- Exact human approval authorizes implementation execution for that target.
- Future source or implementation authorization defines exact Firestore representation, access paths, auth/security enforcement, validation tests, deployment/environment setup, and operational rollback/import boundaries.

RULE_TYPE: INVARIANT
RULE_ID: FIRESTORE_SELECTION_IS_SLICE_BOUNDED
APPLIES_TO:
- FIRESTORE_PROVIDER_SELECTION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
STATEMENT: Firestore is selected only for the first production Activity truth slice and must not be treated as blanket provider approval for all ZPE data families.
RATIONALE: Provider choice for one narrow slice must not expand across goals, setup, competition, reports, integrations, or future product domains by implication.
ENFORCEMENT: Future provider claims outside the first Activity truth slice require owning source and exact human approval.

---

SECTION_ID: CONCEPTUAL_RECORD_FAMILY_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_SCHEMA_REPRESENTATION_BOUNDARY
- CONCEPTUAL_RECORD_FAMILY_CLASSIFICATION

SCHEMA_DECISION:
Production representation is approved only at conceptual record-family level in B072. The record families below identify required responsibilities, access posture, creation posture, owning source, readiness, and blockers. They are not collection names, document paths, field names, index definitions, DTOs, API payloads, or server-action signatures.

RECORD_FAMILY:
FAMILY_ID: USER_IDENTITY_CONTEXT
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: SUPPORTING_CONTEXT
FIRST_SLICE_ACCESS: READ_ONLY
CREATION_POSTURE: SEEDED_OR_IMPORTED_OR_AUTH_PROVIDER_LINKED_BY_FUTURE_SOURCE
OWNING_SOURCE: ZPE-IDENTITY-001; ZPE-AUTH-001; ZPE-AUTH-002; ZPE-AUTH-003; ZPE-AUTH-004
IMPLEMENTATION_READINESS: BLOCKED
BLOCKERS: Exact auth provider binding, user identity representation, session handoff, role assignment representation, and failure behavior remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: REP_IDENTITY_CONTEXT
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: SUPPORTING_CONTEXT
FIRST_SLICE_ACCESS: READ_ONLY
CREATION_POSTURE: SEEDED_OR_IMPORTED
OWNING_SOURCE: ZPE-IDENTITY-001; ZPE-LIFECYCLE-001; ZPE-LIFECYCLE-002
IMPLEMENTATION_READINESS: BLOCKED
BLOCKERS: Exact production rep representation, stable rep identifier enforcement, history preservation, and initialization route remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: USER_TO_REP_MAPPING_CONTEXT
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: SUPPORTING_CONTEXT
FIRST_SLICE_ACCESS: READ_ONLY
CREATION_POSTURE: SEEDED_OR_IMPORTED_OR_MANUALLY_CONFIGURED_BY_FUTURE_SOURCE
OWNING_SOURCE: ZPE-IDENTITY-001; ZPE-AUTH-002; ZPE-AUTH-003; ZPE-AUTH-004
IMPLEMENTATION_READINESS: BLOCKED
BLOCKERS: Exact mapping representation, active primary mapping selection, ambiguity behavior, mapping history, and authorization handoff remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: REP_LIFECYCLE_STATUS_CONTEXT
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: SUPPORTING_CONTEXT
FIRST_SLICE_ACCESS: READ_ONLY
CREATION_POSTURE: SEEDED_OR_IMPORTED
OWNING_SOURCE: ZPE-LIFECYCLE-001; ZPE-LIFECYCLE-002
IMPLEMENTATION_READINESS: BLOCKED
BLOCKERS: Exact lifecycle representation, active/non-test filtering, inactive/archive history, and test-rep separation remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: ROLE_CAPABILITY_CONTEXT
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: SUPPORTING_CONTEXT
FIRST_SLICE_ACCESS: READ_ONLY
CREATION_POSTURE: SEEDED_OR_MANUALLY_CONFIGURED_BY_FUTURE_SOURCE
OWNING_SOURCE: ZPE-AUTH-001; ZPE-AUTH-002; ZPE-AUTH-003; ZPE-AUTH-004
IMPLEMENTATION_READINESS: BLOCKED
BLOCKERS: Exact role/permission representation, claims or ACL mapping, security-rule enforcement, route guard policy, and action-authority checks remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: OFFICIAL_ACTIVITY_ROW
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: SOURCE_OF_TRUTH_RECORD
FIRST_SLICE_ACCESS: WRITE_CAPABLE_FOR_CURRENT_REP_SELF_ENTRY_ONLY
CREATION_POSTURE: USER_CREATED
OWNING_SOURCE: ZPE-ACTIVITY-001; ZPE-ACTIVITY-002; ZPE-ACTIVITY-003; ZPE-ACTIVITY-006; ZPE-TIME-001; ZPE-AUTH-002
IMPLEMENTATION_READINESS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION
BLOCKERS: Exact Firestore representation, write path, idempotency, self-edit window enforcement, validation test strategy, failure semantics, and server-authorized mutation boundary remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: ACTIVITY_TRACE_PROVENANCE
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: TRACE_AND_PROVENANCE
FIRST_SLICE_ACCESS: WRITE_CAPABLE_WITH_ACTIVITY_ROW_ONLY
CREATION_POSTURE: COMPUTED_FROM_ACCEPTED_OR_REJECTED_ACTIVITY_ACTION
OWNING_SOURCE: ZPE-ACTIVITY-005; ZPE-ACTIVITY-003; ZPE-ACTIVITY-004; ZPE-IDENTITY-001; ZPE-TRUTH-002
IMPLEMENTATION_READINESS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION
BLOCKERS: Exact trace representation, actor/owner reconstruction, retained validation outcome, correction lineage boundary, and production audit retention remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: PROTECTED_STATE_FRESHNESS_METADATA
FIRST_SLICE_REQUIRED: YES
FAMILY_ROLE: PROTECTED_STATE_METADATA
FIRST_SLICE_ACCESS: WRITE_CAPABLE_AS_PART_OF_READ_OR_WRITE_OUTCOME_ONLY
CREATION_POSTURE: COMPUTED
OWNING_SOURCE: ZPE-TRUTH-001; ZPE-TRUTH-002; ZPE-SYNC-001; ZPE-COMP-001; ZPE-OUTPUT-002
IMPLEMENTATION_READINESS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION
BLOCKERS: Exact representation for unavailable, stale, invalid, unauthorized, unresolved, not-computable, and version-mismatch outcomes remains future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: PERSONAL_DERIVED_CALCULATION_READ_CONTEXT
FIRST_SLICE_REQUIRED: YES_FOR_PERSONAL_HOME_GOALS_REP_STATS_READS
FAMILY_ROLE: DERIVED_READ_CONTEXT
FIRST_SLICE_ACCESS: READ_ONLY_COMPUTE_ON_READ
CREATION_POSTURE: COMPUTED
OWNING_SOURCE: ZPE-GOALS-001; ZPE-GOALS-002; ZPE-COMP-001; ZPE-COMP-002; ZPE-OUTPUT-002; ZPE-TIME-001
IMPLEMENTATION_READINESS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION
BLOCKERS: Exact read boundary, upstream official row availability, official goal context availability, workday context, protected-state outputs, and validation strategy remain future implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: OFFICIAL_GOAL_CONTEXT
FIRST_SLICE_REQUIRED: YES_FOR_OFFICIAL_GOAL_PROGRESS_ONLY
FAMILY_ROLE: SUPPORTING_CONTEXT
FIRST_SLICE_ACCESS: READ_ONLY
CREATION_POSTURE: SEEDED_OR_MANUALLY_CONFIGURED_BY_FUTURE_SOURCE
OWNING_SOURCE: ZPE-GOALS-001; ZPE-AUTH-002; ZPE-TRUTH-001
IMPLEMENTATION_READINESS: BLOCKED
BLOCKERS: Exact official-goal production representation, goal mutation workflow, goal history, and setup authority remain future source or implementation-authorization scope.

RECORD_FAMILY:
FAMILY_ID: PRIVATE_PLANNING_CONTEXT
FIRST_SLICE_REQUIRED: NO_FOR_ACTIVITY_WRITE; OPTIONAL_FOR_PERSONAL_PRIVATE_PROGRESS
FAMILY_ROLE: DERIVED_READ_CONTEXT
FIRST_SLICE_ACCESS: FUTURE_SOURCE_REQUIRED
CREATION_POSTURE: FUTURE_SOURCE_REQUIRED
OWNING_SOURCE: ZPE-GOALS-002
IMPLEMENTATION_READINESS: BLOCKED
BLOCKERS: Production private planning persistence, carry-forward/reset behavior, privacy enforcement, and shared-output exclusion remain unresolved outside the first Activity truth write slice.

RULE_TYPE: INVARIANT
RULE_ID: B072_RECORD_FAMILIES_ARE_NOT_SCHEMA
APPLIES_TO:
- CONCEPTUAL_RECORD_FAMILY_CLASSIFICATION
- FIRESTORE_SCHEMA
STATEMENT: B072 record-family names and responsibilities are conceptual source representation only and must not be treated as Firestore collections, document paths, field names, indexes, DTOs, payloads, or server-action contracts.
RATIONALE: Conceptual source readiness must not smuggle executable schema design.
ENFORCEMENT: Future technical representation requires implementation authorization source and exact human approval.

---

SECTION_ID: AUTH_SECURITY_DECISION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_AUTH_SECURITY_BOUNDARY_CLASSIFICATION
- CURRENT_REP_SELF_ENTRY_AUTHORITY

AUTH_SECURITY_POSTURE:
The first production Activity truth slice requires authenticated actor context, resolved user identity, resolved active primary user-to-rep mapping, active non-test activity owner rep context, role/capability context, action authority for current-rep self-entry, and fail-closed behavior for missing, unauthorized, ambiguous, inactive, test, or unavailable identity/security state.

AUTH_SECURITY_CLASS:
CLASS_ID: CURRENT_REP_SELF_ENTRY
FIRST_SLICE_DECISION: ALLOWED_AFTER_IMPLEMENTATION_AUTHORIZATION
SOURCE_MEANING: The acting user may create or update only that user's own Activity row for the mapped active non-test rep, inside the source-defined editable window, after action authority is confirmed.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: ACTOR_IDENTITY
FIRST_SLICE_DECISION: REQUIRED
SOURCE_MEANING: The acting user must be distinguishable from activity owner rep context and preserved for trace/provenance.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: ACTIVITY_OWNER_REP
FIRST_SLICE_DECISION: REQUIRED
SOURCE_MEANING: The Activity row owner is the mapped active non-test rep receiving production attribution.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: USER_TO_REP_MAPPING
FIRST_SLICE_DECISION: REQUIRED
SOURCE_MEANING: Active primary mapping must resolve unambiguously and must not grant authority by itself.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: ACTIVE_NON_TEST_REP_LIFECYCLE
FIRST_SLICE_DECISION: REQUIRED
SOURCE_MEANING: Inactive, archived, pending, deactivated, missing, or test rep context must block production Activity self-entry rather than defaulting to operational eligibility.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: ACTION_AUTHORITY
FIRST_SLICE_DECISION: REQUIRED
SOURCE_MEANING: Authorization source must allow the self-entry create/update action for the actor, target rep, period, and Activity workflow context.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: UNAUTHORIZED_MISSING_AMBIGUOUS_IDENTITY_FAILURE
FIRST_SLICE_DECISION: FAIL_CLOSED
SOURCE_MEANING: Missing auth, missing actor, unresolved mapping, ambiguous mapping, inactive mapping, wrong owner rep, inactive rep, test rep, or missing role/capability context must return protected state and must not create or update Activity truth.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: ROUTE_GUARD_AND_SECURITY_RULE_EXPECTATION
FIRST_SLICE_DECISION: REQUIRED_AS_FUTURE_IMPLEMENTATION_BOUNDARY
SOURCE_MEANING: Future implementation must include route-level and storage-level enforcement appropriate to the selected provider, but B072 does not design or implement either.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: PERSONAL_HOME_GOALS_REP_STATS_READ_VISIBILITY
FIRST_SLICE_DECISION: ALLOWED_AFTER_IMPLEMENTATION_AUTHORIZATION
SOURCE_MEANING: Current-rep personal readback may feed Activity, Home, Goals, and Rep Stats only for the same authorized personal context and only with protected-state preservation.
IMPLEMENTATION_STATUS: BLOCKED_PENDING_IMPLEMENTATION_AUTHORIZATION

AUTH_SECURITY_CLASS:
CLASS_ID: BROADER_MANAGER_ADMIN_TEAM_ALL_REP_VISIBILITY
FIRST_SLICE_DECISION: BLOCKED
SOURCE_MEANING: Manager, admin, team, selected-rep, assigned-team, all-rep, and agency aggregate reads are outside the first production Activity truth slice.
IMPLEMENTATION_STATUS: FUTURE_SOURCE_REQUIRED

AUTH_SECURITY_CLASS:
CLASS_ID: LEADERBOARD_COMPETITION_CONSUMPTION
FIRST_SLICE_DECISION: BLOCKED
SOURCE_MEANING: Leaderboard and Competition must not consume first-slice Activity rows by default.
IMPLEMENTATION_STATUS: FUTURE_SOURCE_REQUIRED

RULE_TYPE: INVARIANT
RULE_ID: B072_AUTH_BOUNDARY_FAILS_CLOSED
APPLIES_TO:
- PRODUCTION_AUTH_SECURITY_BOUNDARY_CLASSIFICATION
- CURRENT_REP_SELF_ENTRY_AUTHORITY
STATEMENT: Missing, ambiguous, unauthorized, inactive, test, unresolved, or unavailable identity/authorization context must block production Activity writes and protected reads; it must not silently become zero performance, fallback access, or current-rep authority.
RATIONALE: Identity and authorization ambiguity can corrupt official Activity truth.
ENFORCEMENT: Future implementation authorization must preserve fail-closed behavior before execution.

---

SECTION_ID: FIRST_WRITE_AND_READ_CLASS_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_ACTIVITY_WRITE_READ_BOUNDARY_CLASSIFICATION
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE

ALLOWED_WRITE_CLASS:
WRITE_CLASS_ID: CURRENT_REP_SELF_ENTRY_OFFICIAL_ACTIVITY_ROW_CREATE_UPDATE
WRITE_CLASS_STATUS: ALLOWED_AFTER_IMPLEMENTATION_AUTHORIZATION
BOUNDARY: Current mapped active non-test rep may create or update that rep's own official Activity row inside the source-defined editable window after validation and authorization succeed.

BLOCKED_WRITE_CLASS:
- manager-assisted entry
- admin amendment
- older-row amendment
- bulk entry
- import/backfill
- correction/supersession workflow
- goal mutation
- private planning mutation
- competition mutation
- setup mutation outside required seed/context
- reports/exports/CRM/Allstate integration writes
- compensation or pay-plan writes
- agency override writes
- team or role mutation

ALLOWED_READ_CLASS:
READ_CLASS_ID: CURRENT_REP_PERSONAL_ACTIVITY_AND_DERIVED_READBACK
READ_CLASS_STATUS: ALLOWED_AFTER_IMPLEMENTATION_AUTHORIZATION
BOUNDARY: The current authorized rep may read back personal production Activity rows for Activity, Home, Goals, and Rep Stats, and may receive derived personal calculations only where existing computation/output/goals/time source supports the meaning.

BLOCKED_READ_CLASS:
- Leaderboard
- Competition standings
- Operating Overview official metrics
- reports
- exports
- compensation
- pay plan
- CRM
- Allstate integrations
- manager all-rep views
- admin all-rep views
- assigned-team shared views
- selected-rep shared views
- public or external views

RULE_TYPE: INVARIANT
RULE_ID: FIRST_SLICE_WRITE_READ_BOUNDARY_IS_PERSONAL_ONLY
APPLIES_TO:
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
- PRODUCTION_ACTIVITY_WRITE_READ_BOUNDARY_CLASSIFICATION
STATEMENT: The first production Activity truth slice is limited to current-rep self-entry write/readback and personal Home, Goals, and Rep Stats read consumption after implementation authorization; all shared, manager, admin, team, competition, report, export, compensation, CRM, and Allstate consumption remains blocked.
RATIONALE: A narrow first slice protects production trust while provider/schema/auth boundaries mature.
ENFORCEMENT: Future implementation must reject scope expansion unless future ACTIVE source authorizes the exact consumer.

---

SECTION_ID: PERSONAL_CALCULATION_READ_MODEL_POSTURE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_PERSONAL_CALCULATION_READ_MODEL_POSTURE
- COMPUTED_OUTPUT_BOUNDARY

CALCULATION_POSTURE:
For the first production Activity truth slice, personal Activity-fed values should compute on read by default. Materialization and caching remain blocked until future source authorizes exact freshness, invalidation, cache ownership, and downstream consumption behavior.

CALCULATION_AREA:
CALCULATION_ID: MONTHLY_SAI_TOTAL
POSTURE: COMPUTE_ON_READ
PERSONAL_ONLY: YES
SHARED_OUTPUT_ELIGIBLE: NO
SOURCE_READY: READY_FOR_IMPLEMENTATION_AUTHORIZATION_BOUNDARY
FUTURE_SOURCE_REQUIRED: FOR_SHARED_OR_MATERIALIZED_USE

CALCULATION_AREA:
CALCULATION_ID: DAY_WEEK_MONTH_ROLLUPS
POSTURE: COMPUTE_ON_READ
PERSONAL_ONLY: YES
SHARED_OUTPUT_ELIGIBLE: NO
SOURCE_READY: READY_FOR_IMPLEMENTATION_AUTHORIZATION_BOUNDARY
FUTURE_SOURCE_REQUIRED: FOR_SHARED_OR_MATERIALIZED_USE

CALCULATION_AREA:
CALCULATION_ID: OFFICIAL_GOAL_PROGRESS
POSTURE: COMPUTE_ON_READ
PERSONAL_ONLY: YES
SHARED_OUTPUT_ELIGIBLE: NO
SOURCE_READY: READY_FOR_IMPLEMENTATION_AUTHORIZATION_BOUNDARY_IF_OFFICIAL_GOAL_CONTEXT_IS_READABLE
FUTURE_SOURCE_REQUIRED: FOR_GOAL_MUTATION_OR_SHARED_USE

CALCULATION_AREA:
CALCULATION_ID: PRIVATE_PLANNING_TARGET_PROGRESS
POSTURE: BLOCKED_FOR_PRODUCTION_PERSISTED_PRIVATE_TARGETS
PERSONAL_ONLY: YES
SHARED_OUTPUT_ELIGIBLE: NO
SOURCE_READY: NO
FUTURE_SOURCE_REQUIRED: YES

CALCULATION_AREA:
CALCULATION_ID: PACE_GAP_NEEDED_PER_WORKDAY
POSTURE: COMPUTE_ON_READ
PERSONAL_ONLY: YES
SHARED_OUTPUT_ELIGIBLE: NO
SOURCE_READY: READY_FOR_IMPLEMENTATION_AUTHORIZATION_BOUNDARY_IF_TIME_AND_GOAL_CONTEXT_ARE_READABLE
FUTURE_SOURCE_REQUIRED: FOR_SHARED_OR_MATERIALIZED_USE

CALCULATION_AREA:
CALCULATION_ID: PROJECTED_FINISH
POSTURE: COMPUTE_ON_READ
PERSONAL_ONLY: YES
SHARED_OUTPUT_ELIGIBLE: NO
SOURCE_READY: READY_FOR_IMPLEMENTATION_AUTHORIZATION_BOUNDARY_IF_INPUTS_ARE_COMPUTABLE
FUTURE_SOURCE_REQUIRED: FOR_SHARED_OR_MATERIALIZED_USE

CALCULATION_AREA:
CALCULATION_ID: DAILY_ACTIVITY_GOAL_HIT
POSTURE: COMPUTE_ON_READ
PERSONAL_ONLY: YES
SHARED_OUTPUT_ELIGIBLE: NO
SOURCE_READY: READY_FOR_IMPLEMENTATION_AUTHORIZATION_BOUNDARY_IF_DAILY_GOAL_CONTEXT_IS_READABLE
FUTURE_SOURCE_REQUIRED: FOR_SHARED_OR_MATERIALIZED_USE

RULE_TYPE: INVARIANT
RULE_ID: FIRST_PRODUCTION_CALCULATIONS_ARE_COMPUTE_ON_READ_PERSONAL
APPLIES_TO:
- PRODUCTION_PERSONAL_CALCULATION_READ_MODEL_POSTURE
- COMPUTED_OUTPUT_BOUNDARY
STATEMENT: First-slice Activity-fed personal calculations are compute-on-read personal values by default and must not be materialized, cached, shared, exported, ranked, compensated, reported, or integrated unless future ACTIVE source authorizes that exact use.
RATIONALE: Personal derived display can validate production Activity readback without creating shared-output drift.
ENFORCEMENT: Future implementation authorization must block cache/materialization/shared-output expansion by default.

---

SECTION_ID: PROTECTED_STATE_BEHAVIOR_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCTION_PROTECTED_STATE_BEHAVIOR
- TRUTH_AND_FRESHNESS_BOUNDARY

PROTECTED_STATE_RULE:
Every missing, unavailable, unauthorized, unresolved, stale, invalid, rejected, not-computable, version-mismatched, or incomplete production state must remain distinguishable from zero performance.

PROTECTED_STATE:
STATE_ID: PROVIDER_UNAVAILABLE
BEHAVIOR: Return protected unavailable state; do not read, write, or compute zero.

PROTECTED_STATE:
STATE_ID: READ_FAILURE
BEHAVIOR: Return protected read failure state; preserve prior trustworthy display only if future source authorizes stale display labeling.

PROTECTED_STATE:
STATE_ID: WRITE_FAILURE
BEHAVIOR: Reject official write completion; preserve trace/provenance of the failed attempt when future implementation authorization defines that representation.

PROTECTED_STATE:
STATE_ID: AUTH_UNAVAILABLE
BEHAVIOR: Fail closed; do not infer actor, rep, role, mapping, or access.

PROTECTED_STATE:
STATE_ID: UNAUTHORIZED_ACTOR
BEHAVIOR: Reject write/read beyond authorized personal context; do not leak row existence or shared metrics.

PROTECTED_STATE:
STATE_ID: UNRESOLVED_USER_TO_REP_MAPPING
BEHAVIOR: Fail closed; do not default to current user, selected rep, first rep, manager, admin, or all-rep scope.

PROTECTED_STATE:
STATE_ID: INACTIVE_OR_TEST_REP
BEHAVIOR: Block operational Activity write; preserve lifecycle-specific protected state instead of treating the rep as active.

PROTECTED_STATE:
STATE_ID: INVALID_ACTIVITY_ROW
BEHAVIOR: Reject official row acceptance; do not persist invalid values as official truth.

PROTECTED_STATE:
STATE_ID: STALE_OR_NOT_YET_LOADED_DATA
BEHAVIOR: Preserve stale/loading distinction; do not compute current progress as zero.

PROTECTED_STATE:
STATE_ID: MISSING_REQUIRED_CONTEXT
BEHAVIOR: Return protected missing-context state for user, rep, mapping, lifecycle, role/capability, goal, time, or provider context.

PROTECTED_STATE:
STATE_ID: CALCULATION_NOT_COMPUTABLE
BEHAVIOR: Return not-computable state; do not divide by zero, treat missing goals as zero targets, or treat missing rows as zero performance when protected context is required.

PROTECTED_STATE:
STATE_ID: SCHEMA_OR_VERSION_MISMATCH
BEHAVIOR: Fail closed for affected read/write path until future migration or compatibility source resolves the mismatch.

PROTECTED_STATE:
STATE_ID: MIGRATION_OR_IMPORT_NOT_COMPLETE
BEHAVIOR: Return protected initialization state; do not treat absent imported rows, users, reps, goals, mappings, roles, or lifecycle context as empty production truth.

RULE_TYPE: INVARIANT
RULE_ID: MISSING_UNAVAILABLE_NOT_ZERO_PERFORMANCE
APPLIES_TO:
- PRODUCTION_PROTECTED_STATE_BEHAVIOR
- PERSONAL_CALCULATION_READS
STATEMENT: Missing, unavailable, unauthorized, unresolved, invalid, stale, failed, not-computable, version-mismatched, or incomplete state must not silently become zero performance in Activity, Home, Goals, Rep Stats, or downstream outputs.
RATIONALE: Zero is a real operational value and must not hide protected states.
ENFORCEMENT: Future implementation authorization and validation must test protected-state preservation.

---

SECTION_ID: VALIDATION_STRATEGY_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_STRATEGY_BOUNDARY
- IMPLEMENTATION_AUTHORIZATION_HANDOFF

VALIDATION_REQUIRED_BEFORE_IMPLEMENTATION_EXECUTION:
- Source validation for the B072 contract and routing updates.
- Future implementation authorization source validating exact artifact containment.
- Provider unavailable, read failure, write failure, auth unavailable, unauthorized actor, unresolved mapping, inactive/test rep, invalid row, stale/loading, missing context, not-computable, schema/version mismatch, and migration/import incomplete protected-state cases.
- Current-rep self-entry create/update happy path.
- Current-rep self-entry blocked outside the source-defined editable window.
- Personal Activity readback.
- Personal Home, Goals, and Rep Stats compute-on-read behavior.
- Explicit downstream non-consumption for Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, CRM, and Allstate integrations.

VALIDATION_NOT_AUTHORIZED_BY_B072:
- Executable test implementation in this PR.
- App test edits in this PR.
- Firestore emulator setup in this PR.
- Security rule test implementation in this PR.
- Deployment validation in this PR.
- Generated inventory staging in this PR unless future source tooling requires it.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_IMPLEMENTATION_AUTHORIZATION_MUST_TEST_PROTECTED_STATES
APPLIES_TO:
- IMPLEMENTATION_AUTHORIZATION_HANDOFF
- PRODUCTION_PROTECTED_STATE_BEHAVIOR
STATEMENT: Future implementation authorization must require protected-state validation before production Activity truth execution.
RATIONALE: The first production slice is only trustworthy if unavailable and unsafe states remain explicit.
ENFORCEMENT: Do not execute implementation without protected-state validation scope.

---

SECTION_ID: NO_DOWNSTREAM_EXPANSION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NO_DOWNSTREAM_EXPANSION_CONSTRAINTS
- DOWNSTREAM_CONSUMER_BLOCK

EXPLICITLY_BLOCKED_FROM_FIRST_SLICE:
- Leaderboard consumption.
- Competition consumption.
- Operating Overview official metrics consumption.
- Reports.
- Exports.
- Compensation.
- Pay plan.
- CRM.
- Allstate integration.
- Data import pipelines.
- Manager all-rep reads.
- Admin all-rep reads.
- Shared team views.
- Assigned-team derived output views.
- Agency aggregate official metrics.
- External-public display.
- Agency Allstate Item Override reads or writes.
- Competition scoring inputs.
- Hall of Fame.

RULE_TYPE: INVARIANT
RULE_ID: FIRST_ACTIVITY_TRUTH_SLICE_HAS_NO_DOWNSTREAM_EXPANSION
APPLIES_TO:
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
- NO_DOWNSTREAM_EXPANSION_CONSTRAINTS
STATEMENT: Production Activity rows from the first truth slice must not feed Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, pay plan, CRM, Allstate integrations, imports, manager/admin all-rep views, shared team views, or agency aggregates without future ACTIVE source and exact human approval.
RATIONALE: Production input trust must be established before shared consumers rely on it.
ENFORCEMENT: Future implementation authorization must include explicit downstream exclusion checks.

---

SECTION_ID: IMPLEMENTATION_HANDOFF_DECISION
SECTION_TYPE: HANDOFF
SECTION_SCOPE:
- SOURCE_ONLY_IMPLEMENTATION_AUTHORIZATION_HANDOFF
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE

NEXT_SOURCE_TARGET:
TARGET_ID: AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION
TARGET_STATE: RECOMMENDED_NEXT_SOURCE_ONLY_IMPLEMENTATION_AUTHORIZATION_HANDOFF
HANDOFF_PURPOSE: Create a future source-only implementation authorization contract for the first production Activity truth slice that translates B072's provider, conceptual record-family, auth/security, write/read, calculation, protected-state, validation, and downstream exclusion boundaries into exact approved implementation artifact classes and execution constraints.

HANDOFF_ALLOWED_TO_DECIDE:
- Exact implementation artifact classes for the first production Activity truth slice.
- Exact containment of Firestore implementation work for the first slice.
- Exact validation and test scope required before implementation execution.
- Exact route/API/server-action/security-rule implementation scope if authorized by owning source and human approval.
- Exact package/config/deployment handling if required and approved.

HANDOFF_MUST_NOT_IMPLY:
- Automatic implementation execution.
- Auto-approval.
- Auto-merge.
- Downstream consumer expansion.
- Leaderboard or Competition implementation.
- Reports, exports, compensation, CRM, or Allstate implementation.
- Provider selection for unrelated ZPE data families.

IMPLEMENTATION_EXECUTION_REMAINS_BLOCKED_BY:
- Absence of future implementation authorization source.
- Absence of exact human implementation execution approval.
- Absence of exact artifact containment, validation, auth/security, deployment/environment, and rollback/import boundaries.

DOCTRINE:
B072 closes the source-level provider selection and conceptual schema decision gap for the first production Activity truth slice. It does not close executable implementation authorization. The next recommended step is a source-only implementation authorization contract, not direct runtime work.

---

SECTION_ID: B072_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- CHANGED_FILE_CONTAINMENT

CURRENT_PR_ALLOWED_FILES:
- 20-build-readiness/ZPE-BUILD-072_PRODUCTION_PROVIDER_AND_SCHEMA_DECISION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

CURRENT_PR_BLOCKED_FILES:
- app/**
- app/src/**
- app/package.json
- app/pnpm-lock.yaml
- app/tsconfig.tsbuildinfo
- .github/workflows/**
- tools/**
- 80-generated-inventory/**
- database files
- Firestore rules
- Firestore indexes
- generated artifacts
- runtime implementation files
- executable tests
- package/config/dependency files
- deployment files

DOCTRINE:
Workflow success, validation success, branch creation, commit creation, push success, and draft PR creation are evidence only. They do not approve doctrine, source promotion, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

---

SECTION_ID: B072_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- B072_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B072 exists as a source-only build-readiness contract.
- B072 selects Firestore as the bounded provider for the first production Activity truth slice only.
- B072 explains what Firestore may own and what remains owned by source documents outside the provider.
- B072 does not define Firestore collections, document paths, fields, indexes, DTOs, APIs, server actions, auth claims, ACLs, security rules, route guards, deployment, imports, migrations, tests, package changes, or app runtime edits.
- B072 defines conceptual record families for user identity context, rep identity context, user-to-rep mapping context, rep lifecycle/status context, role/capability context, official Activity row, Activity trace/provenance, protected-state/freshness metadata, and personal derived calculation read context.
- B072 classifies each conceptual record family by requirement, role, access posture, creation posture, owning source, readiness, and blockers.
- B072 defines auth/security expectations for current-rep self-entry, actor identity, activity owner rep, user-to-rep mapping, active non-test lifecycle requirement, action authority, fail-closed identity behavior, route guard/security rule expectations, personal read visibility, broader manager/admin/team/all-rep visibility block, and Leaderboard/Competition consumption block.
- B072 defines allowed first write class as current-rep self-entry official Activity row create/update inside the source-defined editable window after authorization.
- B072 blocks manager-assisted entry, admin amendment, older-row amendment, bulk entry, import/backfill, correction/supersession workflow, goal mutation, private planning mutation, competition mutation, setup mutation, reports/exports/CRM/Allstate writes, and compensation/pay-plan writes.
- B072 defines allowed first read class as current-rep personal Activity readback and personal Home, Goals, and Rep Stats consumption after implementation authorization.
- B072 blocks Leaderboard, Competition, Operating Overview official metrics, reports, exports, compensation, pay plan, CRM, Allstate integrations, manager/admin all-rep views, and shared team views.
- B072 prefers compute-on-read for first personal Home, Goals, and Rep Stats values.
- B072 classifies monthly SAI total, day/week/month rollups, official goal progress, private planning target progress, pace/gap/needed per workday, projected finish, and daily activity goal hit/not hit.
- B072 defines protected-state behavior for provider unavailable, read failure, write failure, auth unavailable, unauthorized actor, unresolved mapping, inactive/test rep, invalid Activity row, stale/not-yet-loaded data, missing required context, not-computable calculation, schema/version mismatch, and migration/import incomplete.
- B072 states missing/unavailable state must not silently become zero performance.
- B072 explicitly blocks runtime implementation, database implementation, collection/path/field/schema/DTO/payload/API/server-action design, auth/security implementation, route guards/security rules, deployment, package/dependency/config changes, generated inventory staging, executable tests, app runtime edits, Leaderboard/Competition consumption, Operating Overview official metrics, reports, exports, compensation, pay plan, CRM, Allstate integration, data import pipelines, auto-approval, and auto-merge.
- B072 recommends `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION` as the next source-only implementation authorization handoff.
- B072 is routed through ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- Changed files are read back after editing.
- Human review remains required.

VALIDATION_STATEMENT:
B072 is valid when future AI sessions can identify Firestore as the bounded provider decision for the first production Activity truth slice, understand the conceptual record-family and auth/read/write/calculation/protected-state boundaries, avoid exact schema or implementation design, preserve downstream exclusions, and route the next step to a source-only implementation authorization contract rather than runtime execution.

---

SECTION_ID: B072_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- PRODUCTION_PROVIDER_AND_SCHEMA_DECISION
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: B072_FINAL_RULE
APPLIES_TO:
- AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_SLICE
- FIRESTORE_PROVIDER_SELECTION
- CONCEPTUAL_RECORD_FAMILY_CLASSIFICATION
- IMPLEMENTATION_CONTROL
STATEMENT: B072 selects Firestore as the bounded production provider for the first Activity truth slice and defines conceptual record-family, auth/security, write/read, calculation, protected-state, validation, and downstream-exclusion boundaries, but it does not authorize implementation execution, exact Firestore schema, collections, paths, fields, indexes, DTOs, APIs, server actions, auth/security implementation, route guards, security rules, deployment, imports, migrations, tests, package changes, generated inventory, app runtime edits, Leaderboard/Competition consumption, Operating Overview official metrics, reports, exports, compensation, CRM, Allstate integration, approval, merge, auto-approval, or auto-merge.
RATIONALE: The first production provider decision must be concrete enough for the next authorization source while staying inside source-only governance.
ENFORCEMENT: Future implementation work must route through `AUGUST_MVP_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION` or equivalent ACTIVE source and exact human approval before execution.
