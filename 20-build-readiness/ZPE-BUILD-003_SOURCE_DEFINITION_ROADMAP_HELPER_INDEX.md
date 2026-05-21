DOC_ID: ZPE-BUILD-003
DOC_TITLE: Source Definition Roadmap Helper Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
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
- CANDIDATE_SOURCE_GAP_HINTS
- SOURCE_AREA_ORIENTATION_HINTS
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
- CURRENT_BUILD_TARGET_ROUTE_INDEX
- BUILD_TARGET_APPROVAL_STATE
- NO_APPROVED_TARGET_BEHAVIOR
- READINESS_STATE_DEFINITIONS
- IMPLEMENTATION_GATE_SEPARATION_RULES
- BUILD_SEQUENCE_GATING_RULES
- SOURCE_READINESS_CHECK_RULES
- READINESS_BLOCKER_RULES
- NO_BUILD_WITHOUT_TARGET_RULES
- APP_DOCTRINE_DEPENDENCY_MAP
- CONCERN_DEPENDENCY_MAP
- BUILD_INTENT_ROUTING_RULES
- MANDATORY_CONDITIONAL_SOURCE_READ_ROUTING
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
- SAME_DOC_ID_VERSION_0.1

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
ZPE-BUILD-003 is a helper index for orienting future AI sessions toward likely next source-definition areas while building out the Zimmerman Performance Engine repository.

GOALS:
- HELP_IDENTIFY_LIKELY_NEXT_SOURCE_AREA
- REDUCE_RANDOM_NEXT_DOC_SELECTION
- SURFACE_KNOWN_SOURCE_GAPS
- POINT_TO_RELEVANT_DOCS_BEFORE_SOURCE_WORK
- SUPPORT_REPOSITORY_BUILDOUT_WITHOUT_DUPLICATING_DOCTRINE
- PRESERVE_EXISTING_BUILD_READINESS_AND_SOURCE_CREATION_BOUNDARIES

NON_GOALS:
- DEFINE_SOURCE_CREATION_MECHANICS
- DEFINE_SOURCE_MODIFICATION_MECHANICS
- DEFINE_SOURCE_MIGRATION_MECHANICS
- DEFINE_BUILD_TARGET_STATES
- DEFINE_BUILD_TARGET_SELECTION_RULES
- DEFINE_READINESS_GATES
- DEFINE_DEPENDENCY_ROUTING
- DEFINE_DOMAIN_BEHAVIOR
- DEFINE_IMPLEMENTATION_SEQUENCE
- APPROVE_BUILD_PLANNING
- APPROVE_IMPLEMENTATION_EXECUTION
- DEFINE_SCHEMA
- DEFINE_CODE
- DEFINE_DEPLOYMENT_STEPS

DOCTRINE:
This document is a helper index only.

DOCTRINE:
This document may suggest likely source areas to inspect next, but it does not control how source documents are created, modified, migrated, verified, routed, or accepted.

DOCTRINE:
This document may identify source gaps, but source gap closure must follow ZPE-REGISTRY-5.

DOCTRINE:
This document may mention future implementation candidates only to explain why source definition may eventually matter; it does not create implementation targets or implementation approval.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_INDEX_IS_NOT_OWNING_DOCTRINE
APPLIES_TO:
- SOURCE_DEFINITION_ROADMAP_HELPER
- AI_RESPONSES
STATEMENT: ZPE-BUILD-003 is an orientation helper and must not be treated as owning doctrine when another ACTIVE source document owns the relevant rule, gate, route, workflow, or protocol.
RATIONALE: The helper index exists to reduce navigation friction without creating duplicate truth.
ENFORCEMENT: When ZPE-BUILD-003 conflicts with an owning source document, the owning source document controls.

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

BOUNDARY_RULE:
Helper statuses are informal orientation labels only. They are not readiness states, build target states, approval states, source status values, or implementation approval states.

BOUNDARY_RULE:
The order of helper entries is not canonical source sequence, build sequence, dependency sequence, target priority, or implementation order.

BOUNDARY_RULE:
Omission from this helper index does not mean a source area is invalid, unnecessary, lower priority, or outside the repository roadmap.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_INDEX_MUST_DEFER_TO_OWNING_DOCS
APPLIES_TO:
- SOURCE_DISCOVERY
- SOURCE_DOCUMENT_WORK
- AI_RESPONSES
STATEMENT: ZPE-BUILD-003 must defer to directly owning source documents for source creation mechanics, build-readiness gates, target states, dependency routing, and domain behavior.
RATIONALE: Helper indexes must not become duplicate doctrine.
ENFORCEMENT: Use this document only to orient next-source discussion; read and apply the owning source before making binding claims or changing files.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_STATUS_IS_NOT_TARGET_OR_READINESS_STATUS
APPLIES_TO:
- HELPER_STATUS
- SOURCE_DISCOVERY
- AI_RESPONSES
STATEMENT: Helper status values in ZPE-BUILD-003 must not be treated as build target states, readiness states, source status values, or approval states.
RATIONALE: ZPE-BUILD-001, ZPE-BUILD-002, and source-control doctrine own those state systems.
ENFORCEMENT: Use helper status only to orient source-discovery discussion.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_ENTRY_ORDER_IS_NOT_SEQUENCE
APPLIES_TO:
- SOURCE_AREA_HINT_INDEX
- SOURCE_DISCOVERY
- AI_RESPONSES
STATEMENT: The order of entries in this helper index must not be treated as canonical source-definition sequence, build sequence, dependency order, target priority, or implementation order.
RATIONALE: ZPE-BUILD-001, ZPE-BUILD-002, ZPE-REGISTRY-5, and ZPE-GRAPH-002 control actual gates, mechanics, and dependency routing.
ENFORCEMENT: Use entry order only as lightweight orientation.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_OMISSION_IS_NOT_DOCTRINE
APPLIES_TO:
- SOURCE_DISCOVERY
- AI_RESPONSES
STATEMENT: Absence from ZPE-BUILD-003 must not be treated as evidence that a source area is invalid, unnecessary, out of scope, or lower priority.
RATIONALE: This helper is an orientation aid, not a complete source inventory or canonical roadmap.
ENFORCEMENT: Use repository routing, domain indexes, build-readiness docs, source-creation protocol, and dependency maps for binding source discovery.

---

SECTION_ID: HELPER_STATUS_LABELS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- HELPER_STATUS
- SOURCE_AREA_HINT_INDEX

HELPER_STATUS:
LIKELY_NEXT_SOURCE_GAP = An informal helper label indicating that the area appears likely to need source-definition review soon, but no source change is approved by this label.

HELPER_STATUS:
SOURCE_BACKED_AREA_TO_REVIEW = An informal helper label indicating that current source appears to exist for the area, but source sufficiency should be reviewed before future planning.

HELPER_STATUS:
PARTIALLY_SOURCE_BACKED_AREA = An informal helper label indicating that some relevant source exists, but narrower source, routing, or placement may be needed later.

HELPER_STATUS:
FUTURE_SOURCE_GAP = An informal helper label indicating that the area describes a future capability or source family that should not be planned until source placement and ownership are reviewed.

RULE_TYPE: INVARIANT
RULE_ID: HELPER_STATUS_LABELS_ARE_LOCAL_ONLY
APPLIES_TO:
- HELPER_STATUS
- SOURCE_DISCOVERY
- AI_RESPONSES
STATEMENT: Helper status labels are local orientation labels inside ZPE-BUILD-003 only and must not be interpreted as source status, readiness status, target state, approval state, or implementation readiness.
RATIONALE: Existing source-control, build-readiness, and target-routing documents own formal status and readiness systems.
ENFORCEMENT: Use helper status labels only to orient source-area review.

---

SECTION_ID: SOURCE_AREA_HINT_INDEX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- SOURCE_GAP_ORIENTATION
- SOURCE_AREA_ORIENTATION_HINTS

HELPER_HINT_RULE:
Entries in this index are orientation hints, not approved source changes.

HELPER_HINT_RULE:
Entry order is provisional and may change after reading owning docs.

HELPER_HINT_RULE:
Every helper entry must identify relevant docs to inspect before the next actual decision.

HELPER_HINT_RULE:
A helper entry may not bypass ZPE-REGISTRY-5 source creation protocol.

HELPER_HINT_RULE:
A helper entry may not bypass ZPE-BUILD-001 or ZPE-BUILD-002 gates.

HELPER_HINT_RULE:
A helper entry may not replace ZPE-GRAPH-002 dependency routing.

---

SOURCE_AREA_HINT:
AREA_ID: IDENTITY_ACCESS_REP_MAPPING
HELPER_STATUS: LIKELY_NEXT_SOURCE_GAP
WHY_THIS_MATTERS:
- Activity entry needs a stable actor identity.
- Activity ownership needs rep mapping.
- Manager/admin scope depends on role and scope interpretation.
- Audit trails require actor identity and authority context.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
DEFER_TO:
- ZPE-REGISTRY-5 for source creation mechanics.
- ZPE-BUILD-001 for readiness gates.
- ZPE-BUILD-002 for target-state interpretation.
- ZPE-GRAPH-002 for dependency routing.
ORIENTATION_QUESTION:
Does identity/user/rep mapping belong inside the authorization domain, or does it require a new source family/domain?
SUGGESTED_HELPER_OUTPUT:
Source-alignment summary and relevant-doc read list only.

---

SOURCE_AREA_HINT:
AREA_ID: ACTIVITY_STATE_AND_OFFICIAL_RECORDS
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
WHY_THIS_MATTERS:
- Activity entry needs an official destination.
- Shared outputs must not consume draft or optimistic state as official truth.
- Corrections and audit depend on official state boundaries.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
DEFER_TO:
- Activity domain for activity state ownership.
- Truth domain for officiality/freshness/lifecycle semantics.
- Output domain for shared output consumption.
ORIENTATION_QUESTION:
Is current activity-state source sufficient for future build planning, or does it need a narrower runtime-state/source-schema boundary document later?
SUGGESTED_HELPER_OUTPUT:
Source sufficiency review only.

---

SOURCE_AREA_HINT:
AREA_ID: ACTIVITY_METRIC_BOUNDARIES
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
WHY_THIS_MATTERS:
- Activity entry needs stable metric meaning.
- Dashboards and shared outputs depend on metric category boundaries.
- Competitions and scoring overlays depend on metric boundaries.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
DEFER_TO:
- Activity domain for metric boundary ownership.
- Computation domain for derived state and computational authority.
ORIENTATION_QUESTION:
Does ZPE need a separate metric catalog/business metric source, or are metric boundaries sufficient for now?
SUGGESTED_HELPER_OUTPUT:
Source gap review only.

---

SOURCE_AREA_HINT:
AREA_ID: TRUTH_SYNC_AND_COMPUTATION_FOUNDATION
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
WHY_THIS_MATTERS:
- Shared outputs need stable truth/freshness semantics.
- Corrections and recalculation depend on lifecycle and invalidation rules.
- Dashboards, leaderboards, and live tracker depend on synchronization and computation authority.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
DEFER_TO:
- Truth domain for officiality/freshness/lifecycle.
- Synchronization domain for propagation and refresh topology.
- Computation domain for derived state and aggregation authority.
ORIENTATION_QUESTION:
Which foundation should be source-reviewed first before dashboard/shared-output planning: truth, sync, or computation?
SUGGESTED_HELPER_OUTPUT:
Source alignment recommendation only.

---

SOURCE_AREA_HINT:
AREA_ID: SHARED_OUTPUTS_AND_REP_EXPERIENCE
HELPER_STATUS: PARTIALLY_SOURCE_BACKED_AREA
WHY_THIS_MATTERS:
- Rep dashboard, leaderboard, live tracker, exports, and reports depend on shared output boundaries.
- Shared output timing must respect official state and freshness.
- Output visibility must respect role/scope authorization.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
DEFER_TO:
- Output domain for consumption rules.
- Authorization domain for visibility.
- Truth/sync/computation domains for freshness and derived output behavior.
ORIENTATION_QUESTION:
Does the repo need narrower source for rep dashboard read payloads, leaderboard output, live tracker output, exports, or reports?
SUGGESTED_HELPER_OUTPUT:
Source gap review only.

---

SOURCE_AREA_HINT:
AREA_ID: MANAGER_ADMIN_CORRECTIONS_AND_EXCEPTIONS
HELPER_STATUS: SOURCE_BACKED_AREA_TO_REVIEW
WHY_THIS_MATTERS:
- Corrections affect official state, audit, shared outputs, and trust.
- Manager/admin actions depend on authority and scope.
- Overrides and exceptions can create drift if not clearly governed.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
DEFER_TO:
- Activity domain for correction/audit.
- Authorization domain for manager/admin action authority.
- Exception domain for override/deviation governance.
ORIENTATION_QUESTION:
Is correction/exception source ready enough, or does manager/admin operational tooling require narrower source later?
SUGGESTED_HELPER_OUTPUT:
Source sufficiency review only.

---

SOURCE_AREA_HINT:
AREA_ID: COMPETITION_OVERLAYS
HELPER_STATUS: FUTURE_SOURCE_GAP
WHY_THIS_MATTERS:
- Competitions are expected overlays, not the core operating model.
- Competition scoring depends on official activity state, metric boundaries, computation, and output timing.
- Bonus and leaderboard behavior can create trust issues if not defined.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
DEFER_TO:
- Existing domains for adjacent boundaries.
- ZPE-REGISTRY-5 if a future competition source family/domain is created.
ORIENTATION_QUESTION:
Does ZPE need a competition domain/source family, or should competition overlays be defined inside an existing domain?
SUGGESTED_HELPER_OUTPUT:
Source placement review only.

---

SOURCE_AREA_HINT:
AREA_ID: NOTIFICATIONS_AND_CHAT_OUTPUTS
HELPER_STATUS: FUTURE_SOURCE_GAP
WHY_THIS_MATTERS:
- Notifications and chat outputs depend on official state and output freshness.
- Alerts can create trust problems if triggered from stale or unofficial data.
- Anti-spam and timing boundaries need source before implementation.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
DEFER_TO:
- Output domain for shared output behavior.
- Truth/sync domains for official timing.
- Exception domain for exceptional notification conditions.
- ZPE-REGISTRY-5 if a future notification/chat output source family is created.
ORIENTATION_QUESTION:
Does notification/chat behavior need its own source family before it can be planned?
SUGGESTED_HELPER_OUTPUT:
Source placement review only.

---

SOURCE_AREA_HINT:
AREA_ID: DIAGNOSTICS_AUDIT_RECONSTRUCTION_AND_SELF_HEALING
HELPER_STATUS: FUTURE_SOURCE_GAP
WHY_THIS_MATTERS:
- System trust depends on explainable state.
- Debugging official/shared output differences requires traceability.
- Queue/state diagnostics and self-healing require clear source boundaries before implementation.
ORIENTATION_SOURCE_TO_READ:
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
DEFER_TO:
- Existing audit/truth/sync/computation/exception source for adjacent boundaries.
- ZPE-REGISTRY-5 if a diagnostics/debug/self-healing source family is created.
ORIENTATION_QUESTION:
Does diagnostics/debug/self-healing need its own source family, or can it be routed through existing audit, truth, sync, and computation source?
SUGGESTED_HELPER_OUTPUT:
Source placement review only.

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
- The document explains what source areas may need future definition or review.
- The document points to relevant docs before any source work.
- The document defers source creation mechanics to ZPE-REGISTRY-5.
- The document defers readiness gates to ZPE-BUILD-001.
- The document defers target-state behavior to ZPE-BUILD-002.
- The document defers dependency routing to ZPE-GRAPH-002.
- The document does not define source creation steps.
- The document does not define build target states.
- The document does not define readiness gates.
- The document does not define dependency rules.
- The document does not define domain behavior.
- The document does not define implementation plans, schema, code, deployment, or execution tasks.
- The document does not treat helper statuses as target states, readiness states, source status values, or approval states.
- The document does not treat helper entry order as canonical sequence, dependency order, target priority, or implementation order.
- The document defines helper status labels as local orientation labels only.
- The document states that omission from the helper index is not doctrine.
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