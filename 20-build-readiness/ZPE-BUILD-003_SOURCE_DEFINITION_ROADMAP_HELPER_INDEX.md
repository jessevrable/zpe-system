DOC_ID: ZPE-BUILD-003
DOC_TITLE: Source Definition Roadmap Helper Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-06-05
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_DEFINITION_ROADMAP_HELPER
- NEXT_SOURCE_AREA_ORIENTATION
- SOURCE_GAP_ORIENTATION
- REPOSITORY_BUILDOUT_HELPER_INDEX
- NON_RANDOM_SOURCE_DISCOVERY_SUPPORT

OWNS:
- SOURCE_DEFINITION_HELPER_PURPOSE
- HELPER_INDEX_BOUNDARY_RULES
- HELPER_STATUS_LABELS
- SOURCE_AREA_HINT_INDEX
- HELPER_INDEX_MAINTENANCE_NOTES
- HELPER_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- SOURCE_CREATION_SEQUENCE
- SOURCE_MODIFICATION_SEQUENCE
- SOURCE_MIGRATION_SEQUENCE
- DOC_ID_ASSIGNMENT_PROTOCOL
- FOLDER_SELECTION_PROTOCOL
- SKELETON_CHECKPOINT_PROTOCOL
- FULL_DOCUMENT_CREATION_PROTOCOL
- POST_CREATION_VERIFICATION_PROTOCOL
- REQUIRED_INDEX_UPDATE_PROTOCOL
- REQUIRED_ROUTE_UPDATE_PROTOCOL
- REQUIRED_MAP_UPDATE_PROTOCOL
- BUILD_TARGET_STATE_DEFINITIONS
- BUILD_TARGET_SELECTION_RULES
- READINESS_STATE_DEFINITIONS
- IMPLEMENTATION_GATE_SEPARATION_RULES
- DOMAIN_DEPENDENCY_ROUTING
- DOMAIN_CONTRACT_BEHAVIOR
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
- FIRESTORE_SCHEMA
- SECURITY_RULES
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- QUEUE_IMPLEMENTATION
- DEPLOYMENT_RUNBOOKS
- IMPLEMENTATION_TASKS
- CODE_EXECUTION
- DEPLOYMENT_EXECUTION
- IMPLEMENTATION_EXECUTION_APPROVAL

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-GRAPH-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_DEFINITION_HELPER
- ROADMAP_HELPER
- SOURCE_GAP_ORIENTATION
- NEXT_DOC_SELECTION
- BUILD_READINESS_SUPPORT
- DRIFT_CONTROL

---

SECTION_ID: SOURCE_DEFINITION_HELPER_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_DEFINITION_ROADMAP_HELPER
- NEXT_SOURCE_AREA_ORIENTATION

STATEMENT:
ZPE-BUILD-003 is a thin helper index for orienting future AI sessions toward likely source-definition review areas without becoming owning doctrine, a source-creation protocol, a dependency map, a build target route, or implementation approval.

DOCTRINE:
This document may point to likely source areas, but it does not control source creation, source modification, source migration, source acceptance, build-readiness gates, target states, dependency routing, domain behavior, schema, code, deployment, or implementation execution.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_INDEX_IS_NOT_OWNING_DOCTRINE
APPLIES_TO:
- SOURCE_DEFINITION_ROADMAP_HELPER
- AI_RESPONSES
STATEMENT: ZPE-BUILD-003 must defer to directly owning source documents whenever another ACTIVE source controls the relevant route, rule, gate, workflow, or domain behavior.
RATIONALE: The helper exists to reduce navigation friction without creating duplicate truth.
ENFORCEMENT: When this helper conflicts with owning source, the owning source controls.

---

SECTION_ID: HELPER_INDEX_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HELPER_INDEX_BOUNDARY
- DRIFT_CONTROL

BOUNDARY_RULE:
ZPE-REGISTRY-5 controls source creation, source modification, source migration, DOC_ID assignment, folder selection, skeleton checkpoint, full document creation, read-back verification, and required index/route/map updates.

BOUNDARY_RULE:
ZPE-BUILD-001 controls readiness-state vocabulary, implementation gate separation, build sequence gating, source-readiness checks, readiness blockers, and no-build-without-target behavior.

BOUNDARY_RULE:
ZPE-BUILD-002 controls build target states, target selection rules, target approval state, current build target route index, no-approved-target behavior, and target source-read routing.

BOUNDARY_RULE:
ZPE-GRAPH-002 controls dependency routing, concern clusters, build-intent routing, and mandatory/conditional source-read routing.

BOUNDARY_RULE:
Domain indexes and domain contracts control their own behavior, authority, state, output, truth, synchronization, computation, exception, and runtime boundaries.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_LABELS_AND_ORDER_ARE_LOCAL_ONLY
APPLIES_TO:
- HELPER_STATUS
- SOURCE_AREA_HINT_INDEX
- AI_RESPONSES
STATEMENT: Helper statuses and entry order are local orientation aids only and must not be treated as source status, readiness status, target state, approval state, canonical source sequence, dependency order, target priority, or implementation order.
RATIONALE: Existing source-control, build-readiness, and dependency documents own formal status, gates, and ordering.
ENFORCEMENT: Use helper entries only to choose what source to read next.

---

SECTION_ID: HELPER_STATUS_LABELS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- HELPER_STATUS
- SOURCE_AREA_HINT_INDEX

HELPER_STATUS:
SOURCE_BACKED_AREA_TO_REVIEW = Current source appears to exist for the area, but source sufficiency should be reviewed before future planning.

HELPER_STATUS:
PARTIALLY_SOURCE_BACKED_AREA = Some relevant source exists, but narrower source, routing, or placement may be needed later.

HELPER_STATUS:
FUTURE_SOURCE_GAP = The area describes a future capability or source family that should not be planned until source placement and ownership are reviewed.

---

SECTION_ID: SOURCE_AREA_HINT_INDEX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- SOURCE_GAP_ORIENTATION
- SOURCE_AREA_ORIENTATION_HINTS

HELPER_HINT_RULE:
Entries in this index are orientation hints, not approved source changes, source sufficiency findings, implementation targets, or canonical sequence.

HELPER_HINT_RULE:
Every helper entry must point to relevant source to inspect before the next actual decision and must defer to owning source after inspection.

SOURCE_AREA_HINT:
AREA_ID: IDENTITY_ACCESS_REP_MAPPING
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
ORIENTATION_SOURCE_TO_READ:
- 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
DEFER_TO:
- Identity domain for user identity, rep identity, user-to-rep mapping, actor context, activity ownership context, audit actor attribution, and identity-to-authorization handoff.
- Authorization domain, not this helper, controls visibility, action, role, scope, mutation, workflow execution, and override authority.
ORIENTATION_QUESTION: Is current identity-domain source sufficient for requested identity/access/rep mapping review, or does a narrow follow-up belong in identity source after reading adjacent authorization handoff docs?
SUGGESTED_HELPER_OUTPUT: Source sufficiency review or route-update recommendation only.

SOURCE_AREA_HINT:
AREA_ID: ACTIVITY_STATE_AND_OFFICIAL_RECORDS
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source sufficiency review only.

SOURCE_AREA_HINT:
AREA_ID: ACTIVITY_METRIC_BOUNDARIES
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source gap review only.

SOURCE_AREA_HINT:
AREA_ID: TRUTH_SYNC_AND_COMPUTATION_FOUNDATION
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
ORIENTATION_SOURCE_TO_READ:
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source alignment recommendation only.

SOURCE_AREA_HINT:
AREA_ID: SHARED_OUTPUTS_AND_REP_EXPERIENCE
HELPER_STATUS: PARTIALLY_SOURCE_BACKED_AREA
ORIENTATION_SOURCE_TO_READ:
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source gap review only.
SOURCE_AREA_NOTE: Derived-value shared output consumption is source-backed through ZPE-OUTPUT-002. Dashboard, page, live tracker, export/report format, notification, manager workflow, leaderboard ranking, scoring, compensation, and full surface topology remain separate source-placement gaps.

SOURCE_AREA_HINT:
AREA_ID: MANAGER_ADMIN_CORRECTIONS_AND_EXCEPTIONS
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source sufficiency review only.

SOURCE_AREA_HINT:
AREA_ID: COMPETITION_OVERLAYS
HELPER_STATUS: FUTURE_SOURCE_GAP
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source placement review only.

SOURCE_AREA_HINT:
AREA_ID: NOTIFICATIONS_AND_CHAT_OUTPUTS
HELPER_STATUS: FUTURE_SOURCE_GAP
ORIENTATION_SOURCE_TO_READ:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source placement review only.

SOURCE_AREA_HINT:
AREA_ID: DIAGNOSTICS_AUDIT_RECONSTRUCTION_AND_SELF_HEALING
HELPER_STATUS: FUTURE_SOURCE_GAP
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
SUGGESTED_HELPER_OUTPUT: Source placement review only.

---

SECTION_ID: HELPER_INDEX_MAINTENANCE_NOTES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HELPER_INDEX_MAINTENANCE

MAINTENANCE_NOTE:
Update this helper when a major source area is created, retired, superseded, or no longer useful as an orientation hint.

MAINTENANCE_NOTE:
Do not update this helper for every ordinary source document change.

MAINTENANCE_NOTE:
If this helper starts duplicating source-creation protocol, build-readiness gates, dependency routing, or domain behavior, shrink it back to orientation hints.

MAINTENANCE_NOTE:
If a source area becomes fully owned and easy to discover through repository/domain/graph routing, it may be removed from this helper index.

RULE_TYPE: REQUIREMENT
RULE_ID: HELPER_INDEX_MUST_STAY_THIN
APPLIES_TO:
- HELPER_INDEX_MAINTENANCE
- DRIFT_CONTROL
STATEMENT: ZPE-BUILD-003 must remain a thin orientation helper and must not expand into a duplicate roadmap doctrine, source creation protocol, dependency map, or implementation plan.
RATIONALE: The helper exists to reduce retrieval friction, not create competing source authority.
ENFORCEMENT: Remove or rewrite helper content that duplicates owning documents.

---

SECTION_ID: HELPER_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_DEFINITION_ROADMAP_HELPER
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document identifies itself as a helper index only.
- The document points to relevant docs before any source work.
- The document defers source creation mechanics to ZPE-REGISTRY-5.
- The document defers readiness gates to ZPE-BUILD-001.
- The document defers target-state behavior to ZPE-BUILD-002.
- The document defers dependency routing to ZPE-GRAPH-002.
- The document defers domain behavior to domain indexes and owning contracts.
- The document does not define implementation plans, schema, code, deployment, or execution tasks.
- The document does not treat helper statuses or entry order as formal source status, readiness status, target state, approval state, sequence, dependency order, target priority, or implementation order.
- The document uses suggested helper outputs rather than authoritative output limits.

VALIDATION_STATEMENT:
This helper index is valid only if it helps future AI sessions find likely next source-definition areas faster while preserving all existing ownership boundaries.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_DEFINITION_ROADMAP_HELPER
- SOURCE_DISCOVERY
- DRIFT_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: HELPER_INDEX_POINTS_DOES_NOT_CONTROL
APPLIES_TO:
- SOURCE_DISCOVERY
- SOURCE_DOCUMENT_WORK
- AI_RESPONSES
STATEMENT: ZPE-BUILD-003 may point to candidate source areas and orientation questions, but it does not control source creation mechanics, target states, readiness gates, dependency routing, domain behavior, or implementation authority.
RATIONALE: A helper index is useful only if it reduces friction without becoming duplicate doctrine.
ENFORCEMENT: Before acting on any helper entry, read and follow the directly owning source documents.
