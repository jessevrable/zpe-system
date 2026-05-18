DOC_ID: ZPE-APP-004
DOC_TITLE: Operational Truth and Freshness Semantics Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-17
LAST_UPDATED: 2026-05-17
LAST_APPROVED: 2026-05-17
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OPERATIONAL_TRUTH_SEMANTICS
- FRESHNESS_SEMANTICS
- OFFICIALITY_SEMANTICS
- VISIBILITY_AUTHORITY_BOUNDARY
- QUEUE_BACKED_TRUTH_SEMANTICS
- SYNCHRONIZATION_SEMANTICS
- PROPAGATION_SEMANTICS
- TRUST_SEMANTICS

OWNS:
- OPERATIONAL_TRUTH_SEMANTICS_PURPOSE
- CORE_SEMANTIC_DEFINITIONS
- OPERATIONAL_TRUTH_DOCTRINE
- VISIBILITY_VS_AUTHORITY_RULES
- OFFICIAL_COMPLETION_SEMANTICS
- OFFICIAL_VS_FINALIZED_SEMANTICS
- QUEUE_BACKED_TRUTH_RULES
- SYNCHRONIZATION_BOUNDARY_RULES
- AUTHORITATIVE_DATA_BOUNDARY_RULES
- FRESHNESS_AND_STALENESS_RULES
- STALE_SHARED_OUTPUT_RULES
- INVALIDATION_AND_RECALCULATION_RULES
- PROPAGATION_TIMING_RULES
- EXPORT_OFFICIALITY_RULES
- USER_TRUST_AND_FRESHNESS_COMMUNICATION_RULES
- TRUST_SEMANTICS_RULES
- WORKFLOW_AUTHORITY_TRANSITION_REQUIREMENTS
- OPERATIONAL_TRUTH_ANTI_PATTERNS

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
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- QUEUE_IMPLEMENTATION
- CACHE_IMPLEMENTATION
- PAYLOAD_SCHEMA
- EXPORT_FORMATS
- UI_LAYOUT
- COMPONENT_DESIGN
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
- COMPENSATION_RULES
- DEPLOYMENT_RUNBOOKS
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-GRAPH-1
- ZPE-APP-001
- ZPE-APP-002
- ZPE-APP-003

SECTION_ID: CORE_SEMANTIC_DEFINITIONS
SECTION_TYPE: VOCABULARY

SEMANTIC_DEF:
VISIBLE_STATE = Runtime state currently visible to a user, system, payload, cache, export, or downstream consumer.

SEMANTIC_DEF:
OPTIMISTIC_STATE = Temporary visible state shown before official confirmation.

SEMANTIC_DEF:
SUBMITTED_STATE = Runtime state representing a request that entered a protected workflow path but has not yet reached official completion.

SEMANTIC_DEF:
VALIDATED_STATE = Runtime state that satisfied defined validation boundaries but is not necessarily official.

SEMANTIC_DEF:
OFFICIAL_STATE = Runtime truth accepted through the owning workflow's official completion boundary.

SEMANTIC_DEF:
FINALIZED_STATE = Official state that has completed all required downstream synchronization, propagation, recalculation, and workflow-defined post-processing boundaries.

SEMANTIC_DEF:
SYNCHRONIZED_STATE = Runtime state whose workflow-defined synchronized consumers have received the applicable official state according to the owning synchronization boundaries.

SEMANTIC_DEF:
EXPORT_SAFE_STATE = Runtime state approved for durable export, reporting, audit, compensation-adjacent use, or external operational reliance.

SEMANTIC_DEF:
STALE_STATE = Visible or consumed state known or expected to lag behind the latest applicable official state.

SEMANTIC_DEF:
INVALIDATED_STATE = Runtime state no longer considered trustworthy for operational use because a newer authoritative state, recalculation trigger, correction event, or synchronization event superseded its trust validity.

SEMANTIC_DEF:
RECALCULATION_PENDING_STATE = Runtime condition where downstream official derivatives, summaries, aggregates, payloads, or synchronized outputs may not yet reflect the latest official source truth.

SEMANTIC_DEF:
AUTHORITATIVE_SOURCE = The workflow-approved runtime source whose official state controls operational truth for a bounded scope.

SEMANTIC_DEF:
AUTHORITATIVE_DERIVATIVE_STATE = Derived runtime state approved as authoritative for a bounded operational scope through workflow-defined recalculation and synchronization boundaries.

SEMANTIC_DEF:
PROPAGATION = Movement of approved official state into downstream systems, views, payloads, exports, caches, mirrors, summaries, or synchronized consumers.

SEMANTIC_DEF:
TRUSTWORTHY_STATE = Runtime state whose authoritative ownership, freshness characteristics, synchronization status, and workflow boundaries are known well enough for the intended operational use.

SEMANTIC_DEF:
QUEUE_BACKED_TRUTH = Operational truth architecture where official mutation, synchronization, propagation, recalculation, or downstream updates may occur asynchronously after workflow initiation.

SEMANTIC_DEF:
OFFICIAL_COMPLETION_BOUNDARY = The workflow boundary where submitted runtime state becomes accepted official state.

SEMANTIC_DEF:
FINALIZATION_BOUNDARY = The workflow boundary where all required downstream propagation and synchronization obligations are considered complete for the bounded scope.

SECTION_ID: OPERATIONAL_TRUTH_DOCTRINE
SECTION_TYPE: DOCTRINE

DOCTRINE:
Visibility does not imply authority.

DOCTRINE:
Visibility does not imply freshness.

DOCTRINE:
Official state and finalized state are separate operational concepts.

DOCTRINE:
Queue-backed systems must preserve the distinction between accepted truth and fully propagated truth.

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_NOT_EQUAL_FULLY_PROPAGATED
APPLIES_TO:
- OFFICIAL_STATE
- FINALIZED_STATE
- SYNCHRONIZATION_SEMANTICS

STATEMENT: Official state does not automatically imply that all downstream systems, payloads, exports, summaries, or synchronized consumers already reflect that state.

SECTION_ID: OFFICIAL_VS_FINALIZED_SEMANTICS
SECTION_TYPE: CONTRACT

FINALIZATION_RULE:
Finalized state does not automatically imply immutability, permanence, or prohibition of future correction workflows.

SECTION_ID: AUTHORITATIVE_DATA_BOUNDARY_RULES
SECTION_TYPE: CONTRACT

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITATIVE_DERIVATIVES_MUST_DECLARE_SOURCE_BOUNDARIES
APPLIES_TO:
- AUTHORITATIVE_DERIVATIVE_STATE
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE

STATEMENT:
Derived operational outputs treated as authoritative for a bounded scope must identify the authoritative source boundaries and recalculation semantics that govern them.

RATIONALE:
Derived authority without explicit source boundaries creates hidden truth drift.

ENFORCEMENT:
Future workflow and reporting contracts must identify authoritative source dependencies for authoritative derivatives.

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT

RULE_TYPE: INVARIANT
RULE_ID: OPERATIONAL_TRUTH_SEMANTICS_MUST_REMAIN_EXPLICIT
APPLIES_TO:
- APP_RUNTIME_WORKFLOWS
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE

STATEMENT: Operational truth, freshness, synchronization, recalculation, officiality, propagation, and trust semantics must remain explicit and workflow-bounded rather than implied through UI appearance, payload timing, cache presence, queue activity, export existence, or conversational assumptions.
