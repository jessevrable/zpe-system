DOC_ID: ZPE-TRUTH-001
DOC_TITLE: Operational Truth and Freshness Semantics Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-17
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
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
- TRUTH_001_MIGRATION_TRACE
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
- ZPE-005
- ZPE-GRAPH-1
- ZPE-DOMAINS-000
- ZPE-TRUTH-000
- ZPE-APP-001
- ZPE-APP-002
- ZPE-ACTIVITY-001

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md

SUPERSEDES:
- app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- OPERATIONAL_TRUTH
- FRESHNESS
- OFFICIAL_STATE
- FINALIZED_STATE
- SYNCHRONIZATION
- PROPAGATION
- QUEUE_BACKED_ARCHITECTURE
- TRUST_SEMANTICS
- STALE_STATE
- RECALCULATION
- RETRIEVAL_FIRST

---

SECTION_ID: TRUTH_001_MIGRATION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- SOURCE_MIGRATION
- TRUTH_DOMAIN_SOURCE_DISCOVERY

MIGRATION_ACTION:
OPTION_B_RECLASSIFICATION_COMPLETED

MIGRATED_FROM_DOC_ID:
ZPE-APP-012

MIGRATED_FROM_PATH:
app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md

MIGRATED_TO_DOC_ID:
ZPE-TRUTH-001

MIGRATED_TO_PATH:
10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md

MIGRATION_RULE:
ZPE-TRUTH-001 is the current retrieval-first truth-domain source for operational truth and freshness semantics after creation, read-back verification, and routing through ZPE-TRUTH-000.

MIGRATION_RULE:
The old APP-012 path is historical trace only after this document is routed current.

MIGRATION_RULE:
This document is a full inline migration of the accepted APP-012 source behavior. It is not a wrapper, placeholder, partial migration stub, or inherits-unchanged reference.

---

SECTION_ID: OPERATIONAL_TRUTH_SEMANTICS_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OPERATIONAL_TRUTH_SEMANTICS
- FRESHNESS_SEMANTICS
- OFFICIALITY_SEMANTICS

STATEMENT:
ZPE-TRUTH-001 defines the canonical semantic meaning of operational truth, visibility state, officiality, freshness, synchronization, propagation, invalidation, recalculation, and trust behavior for the Zimmerman Performance Engine application runtime before implementation work begins.

GOALS:
- DEFINE_OPERATIONAL_TRUTH_SEMANTICS
- DEFINE_OFFICIALITY_SEMANTICS
- DEFINE_FRESHNESS_SEMANTICS
- DEFINE_STALE_STATE_SEMANTICS
- DEFINE_RECALCULATION_SEMANTICS
- DEFINE_SYNCHRONIZATION_SEMANTICS
- DEFINE_PROPAGATION_SEMANTICS
- DEFINE_TRUST_SEMANTICS
- PREVENT_VISIBILITY_AUTHORITY_DRIFT
- PREVENT_UI_CONFIDENCE_DRIFT
- PREVENT_QUEUE_STATE_CONFUSION
- PREVENT_EXPORT_TRUTH_DRIFT
- PREVENT_PROPAGATION_AUTHORITY_DRIFT

NON_GOALS:
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_QUEUE_IMPLEMENTATION
- DEFINE_FRONTEND_IMPLEMENTATION
- DEFINE_BACKEND_IMPLEMENTATION
- DEFINE_CACHE_IMPLEMENTATION
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_UI_LAYOUT
- DEFINE_COMPONENT_DESIGN
- DEFINE_BUSINESS_RULES
- DEFINE_METRIC_MEANING
- DEFINE_EXPORT_FORMATS
- DEFINE_DEPLOYMENT_STEPS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines semantic truth boundaries.

CORE_BOUNDARY:
This document does not define implementation mechanics.

CORE_BOUNDARY:
This document defines semantic meaning beneath future workflow contracts.

CORE_BOUNDARY:
This document does not redefine graph grammar or workflow topology grammar.

---

SECTION_ID: CORE_SEMANTIC_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- OPERATIONAL_TRUTH_SEMANTICS
- OFFICIALITY_SEMANTICS
- FRESHNESS_SEMANTICS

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

---

SECTION_ID: OPERATIONAL_TRUTH_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- OPERATIONAL_TRUTH_SEMANTICS
- OFFICIALITY_SEMANTICS
- TRUST_SEMANTICS

DOCTRINE:
Operational truth is separate from immediate visibility.

DOCTRINE:
Visibility does not imply authority.

DOCTRINE:
Visibility does not imply freshness.

DOCTRINE:
Visibility does not imply synchronization.

DOCTRINE:
Visibility does not imply officiality.

DOCTRINE:
Official state and finalized state are separate operational concepts.

DOCTRINE:
Official state may exist before downstream synchronization completes.

DOCTRINE:
Official state may exist before exports, payloads, mirrors, aggregates, summaries, or leaderboards refresh.

DOCTRINE:
Queue-backed systems must preserve the distinction between accepted truth and fully propagated truth.

DOCTRINE:
Operational trust depends on authoritative boundaries, synchronization boundaries, freshness boundaries, and workflow-defined completion semantics.

DOCTRINE:
A fast user experience must not weaken operational truth semantics.

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_NOT_EQUAL_FULLY_PROPAGATED
APPLIES_TO:
- OFFICIAL_STATE
- FINALIZED_STATE
- SYNCHRONIZATION_SEMANTICS
STATEMENT: Official state does not automatically imply that all downstream systems, payloads, exports, summaries, or synchronized consumers already reflect that state.
RATIONALE: Queue-backed and distributed systems propagate truth asynchronously.
ENFORCEMENT: Future workflows must distinguish official acceptance from downstream propagation completion.

---

SECTION_ID: VISIBILITY_VS_AUTHORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VISIBILITY_AUTHORITY_BOUNDARY
- OPERATIONAL_TRUTH_SEMANTICS

VISIBILITY_RULE:
Displaying runtime state does not grant authority to that state.

VISIBILITY_RULE:
A visible value may be optimistic, stale, cached, invalidated, partial, unsynchronized, or pending recalculation.

VISIBILITY_RULE:
Operational authority must be determined by the owning workflow and authoritative source boundary.

VISIBILITY_RULE:
A synchronized display is not automatically authoritative.

VISIBILITY_RULE:
A payload consumer may display authoritative state without owning authority over that state.

RULE_TYPE: INVARIANT
RULE_ID: DISPLAY_NOT_PROOF_OF_TRUTH
APPLIES_TO:
- VISIBLE_STATE
- OPERATIONAL_TRUTH_SEMANTICS
STATEMENT: Visible runtime state must not be treated as proof of official or finalized operational truth by default.
RATIONALE: Visibility and authority are separate runtime concerns.
ENFORCEMENT: Shared outputs, exports, and calculations must identify authoritative state sources explicitly.

---

SECTION_ID: OFFICIAL_COMPLETION_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OFFICIALITY_SEMANTICS
- OPERATIONAL_TRUTH_SEMANTICS

OFFICIAL_COMPLETION_RULE:
Official completion occurs only when the owning workflow accepts runtime mutation through its defined authority path.

NOT_OFFICIAL_BY_ITSELF:
- UI update
- Request sent
- Request received
- Queue enqueue
- Queue processing started
- Cache refresh
- Payload refresh
- Export generation
- Recalculation trigger
- Shared page refresh

OFFICIAL_COMPLETION_RULE:
Official completion must be workflow-traceable.

OFFICIAL_COMPLETION_RULE:
Official completion must precede workflow-defined shared operational use unless an ACTIVE workflow source explicitly grants a bounded exception.

RULE_TYPE: REQUIREMENT
RULE_ID: OFFICIAL_COMPLETION_REQUIRED_FOR_OFFICIAL_STATE
APPLIES_TO:
- OFFICIAL_STATE
- OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Runtime state must not become official state until the applicable workflow's official completion boundary has been satisfied.
RATIONALE: Protected operational truth requires bounded authority completion.
ENFORCEMENT: Future workflow contracts must define official completion boundaries explicitly.

---

SECTION_ID: OFFICIAL_VS_FINALIZED_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OFFICIALITY_SEMANTICS
- SYNCHRONIZATION_SEMANTICS
- PROPAGATION_SEMANTICS

SEMANTIC_RULE:
Official state and finalized state are not equivalent.

SEMANTIC_RULE:
Official state may exist while downstream synchronization remains incomplete.

SEMANTIC_RULE:
Finalized state requires completion of workflow-defined downstream synchronization and propagation obligations.

SEMANTIC_RULE:
A workflow may define finalized state differently depending on operational scope.

SEMANTIC_RULE:
Some workflows may intentionally never require finalized global synchronization.

FINALIZATION_RULE:
Finalized state does not automatically imply immutability, permanence, or prohibition of future correction workflows.

RULE_TYPE: INVARIANT
RULE_ID: FINALIZATION_REQUIRES_MORE_THAN_ACCEPTANCE
APPLIES_TO:
- OFFICIAL_STATE
- FINALIZED_STATE
STATEMENT: Finalized state requires more than official acceptance when downstream synchronization, recalculation, export generation, propagation, or shared operational refresh remains workflow-relevant.
RATIONALE: Distributed runtime systems often separate acceptance from downstream completion.
ENFORCEMENT: Future workflows must define whether finalized state differs from official state.

---

SECTION_ID: QUEUE_BACKED_TRUTH_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- QUEUE_BACKED_TRUTH_SEMANTICS
- SYNCHRONIZATION_SEMANTICS

QUEUE_RULE:
Queue presence does not create official state.

QUEUE_RULE:
Queue processing does not automatically create finalized state.

QUEUE_RULE:
Queue-backed propagation may lag behind official completion.

QUEUE_RULE:
Downstream recalculation may lag behind official completion.

QUEUE_RULE:
Queue-backed workflows must define:
- enqueue boundaries
- processing boundaries
- synchronization boundaries
- official completion boundaries
- finalization boundaries

RULE_TYPE: REQUIREMENT
RULE_ID: QUEUE_BACKED_WORKFLOWS_DEFINE_PROPAGATION_BOUNDARIES
APPLIES_TO:
- QUEUE_BACKED_TRUTH
- APP_RUNTIME_WORKFLOWS
STATEMENT: Queue-backed workflows must define where official acceptance ends and downstream propagation responsibilities begin.
RATIONALE: Queue-backed systems create asynchronous truth propagation.
ENFORCEMENT: Future queue-backed workflows must not collapse propagation semantics into one implied state.

---

SECTION_ID: SYNCHRONIZATION_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SYNCHRONIZATION_SEMANTICS
- PROPAGATION_SEMANTICS

SYNCHRONIZATION_RULE:
Synchronization is separate from official acceptance.

SYNCHRONIZATION_RULE:
Different consumers may synchronize at different times.

SYNCHRONIZATION_RULE:
A synchronized consumer may still become stale after synchronization.

SYNCHRONIZATION_RULE:
Synchronization boundaries must be workflow-defined.

SYNCHRONIZATION_RULE:
Shared outputs must not imply synchronization completeness unless synchronization status is actually known.

RULE_TYPE: INVARIANT
RULE_ID: SYNCHRONIZATION_NOT_IMPLIED
APPLIES_TO:
- SYNCHRONIZED_STATE
- SHARED_VISIBLE_STATE
STATEMENT: Runtime synchronization must not be implied merely because multiple views appear visually aligned.
RATIONALE: Distributed systems may expose stale alignment accidentally.
ENFORCEMENT: Workflow-defined synchronization boundaries control synchronization meaning.

---

SECTION_ID: AUTHORITATIVE_DATA_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITATIVE_DATA_BOUNDARY_RULES
- OPERATIONAL_TRUTH_SEMANTICS

AUTHORITATIVE_BOUNDARY_RULE:
Every workflow affecting operational truth must identify its authoritative source.

AUTHORITATIVE_BOUNDARY_RULE:
Payloads, caches, mirrors, exports, summaries, and shared outputs may consume authoritative data without becoming authoritative themselves.

AUTHORITATIVE_BOUNDARY_RULE:
Derived views must not silently replace authoritative truth ownership.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITATIVE_SOURCE_EXPLICIT
APPLIES_TO:
- OFFICIAL_STATE
- AUTHORITATIVE_SOURCE
STATEMENT: Operational truth ownership must be explicitly bounded to an authoritative source.
RATIONALE: Hidden authority transfer creates trust drift.
ENFORCEMENT: Future workflow contracts must identify authoritative state sources explicitly.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITATIVE_DERIVATIVES_MUST_DECLARE_SOURCE_BOUNDARIES
APPLIES_TO:
- AUTHORITATIVE_DERIVATIVE_STATE
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE
STATEMENT: Derived operational outputs treated as authoritative for a bounded scope must identify the authoritative source boundaries and recalculation semantics that govern them.
RATIONALE: Derived authority without explicit source boundaries creates hidden truth drift.
ENFORCEMENT: Future workflow and reporting contracts must identify authoritative source dependencies for authoritative derivatives.

---

SECTION_ID: FRESHNESS_AND_STALENESS_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FRESHNESS_SEMANTICS
- STALE_STATE

FRESHNESS_RULE:
Freshness is contextual to workflow scope and operational use.

FRESHNESS_RULE:
State may be operationally acceptable while technically stale.

FRESHNESS_RULE:
Stale state is not automatically invalid state.

FRESHNESS_RULE:
Operational trust requires awareness of meaningful freshness boundaries.

FRESHNESS_RULE:
Shared outputs should prefer fresher confirmed state when practical.

RULE_TYPE: REQUIREMENT
RULE_ID: STALE_STATE_NOT_ASSUMED_INVALID
APPLIES_TO:
- STALE_STATE
- TRUSTWORTHY_STATE
STATEMENT: Stale runtime state must not automatically be treated as invalid unless workflow-defined operational trust requirements require invalidation.
RATIONALE: Distributed systems may intentionally tolerate bounded freshness lag.
ENFORCEMENT: Future workflows must define when stale becomes operationally unacceptable.

---

SECTION_ID: STALE_SHARED_OUTPUT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STALE_SHARED_OUTPUT_RULES
- SHARED_VISIBLE_STATE

SHARED_STALENESS_RULE:
Shared outputs may temporarily display stale state while synchronization or recalculation remains pending.

SHARED_STALENESS_RULE:
Shared stale state must not falsely imply finalized synchronization.

SHARED_STALENESS_RULE:
Manager, leaderboard, export, and agency-level outputs should prioritize operational trust over immediate appearance.

RULE_TYPE: INVARIANT
RULE_ID: SHARED_OUTPUTS_MUST_NOT_FAKE_SYNCHRONIZATION
APPLIES_TO:
- SHARED_VISIBLE_STATE
- FINALIZED_STATE
STATEMENT: Shared outputs must not imply finalized synchronization when downstream propagation or recalculation remains incomplete.
RATIONALE: False synchronization confidence damages operational trust.
ENFORCEMENT: Future workflows and UI contracts must preserve synchronization honesty.

---

SECTION_ID: INVALIDATION_AND_RECALCULATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- INVALIDATION_AND_RECALCULATION_RULES
- RECALCULATION_PENDING_STATE

INVALIDATION_RULE:
Previously trustworthy state may become invalidated by:
- newer authoritative state
- correction workflows
- recalculation triggers
- synchronization failures
- workflow-defined replacement events

RECALCULATION_RULE:
Recalculation pending state does not automatically invalidate source official truth.

RECALCULATION_RULE:
Derived summaries, payloads, aggregates, exports, and synchronized consumers may remain stale while recalculation is pending.

RULE_TYPE: INVARIANT
RULE_ID: DERIVED_STATE_MAY_LAG_SOURCE_TRUTH
APPLIES_TO:
- RECALCULATION_PENDING_STATE
- OFFICIAL_STATE
STATEMENT: Derived operational outputs may temporarily lag behind authoritative official state during recalculation or propagation windows.
RATIONALE: Queue-backed recalculation is asynchronous by design.
ENFORCEMENT: Future workflows must distinguish source truth from recalculated derivatives.

---

SECTION_ID: PROPAGATION_TIMING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROPAGATION_SEMANTICS
- SYNCHRONIZATION_SEMANTICS

PROPAGATION_RULE:
Propagation timing may differ across consumers.

PROPAGATION_RULE:
Not all runtime consumers require identical propagation timing.

PROPAGATION_RULE:
Workflow-defined trust requirements determine acceptable propagation lag.

RULE_TYPE: REQUIREMENT
RULE_ID: PROPAGATION_TIMING_EXPLICIT_WHEN_OPERATIONALLY_RELEVANT
APPLIES_TO:
- PROPAGATION_SEMANTICS
- APP_RUNTIME_WORKFLOWS
STATEMENT: Workflows affecting shared operational truth should define propagation timing expectations when propagation timing materially affects trust or operational interpretation.
RATIONALE: Unbounded propagation ambiguity creates interpretation drift.
ENFORCEMENT: Future workflow contracts should identify meaningful propagation timing assumptions.

---

SECTION_ID: EXPORT_OFFICIALITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPORT_OFFICIALITY_RULES
- EXPORT_SAFE_STATE

EXPORT_RULE:
Exports must not automatically be treated as authoritative merely because they exist.

EXPORT_RULE:
Exports may lag behind official state.

EXPORT_RULE:
Export-safe state must originate from workflow-approved authoritative truth.

EXPORT_RULE:
Export generation does not create official truth.

RULE_TYPE: INVARIANT
RULE_ID: EXPORT_NOT_SOURCE_OF_TRUTH
APPLIES_TO:
- EXPORT_SAFE_STATE
- OFFICIAL_STATE
STATEMENT: Exports, reports, snapshots, and generated summaries must not become authoritative truth sources unless an ACTIVE source explicitly grants that authority.
RATIONALE: Generated outputs consume operational truth but do not inherently own it.
ENFORCEMENT: Future exports must identify authoritative source dependencies.

---

SECTION_ID: USER_TRUST_AND_FRESHNESS_COMMUNICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TRUST_SEMANTICS
- FRESHNESS_SEMANTICS

COMMUNICATION_RULE:
User-facing communication must not overstate synchronization, officiality, freshness, or completion status.

COMMUNICATION_RULE:
User-facing communication should preserve operational trust without exposing unnecessary implementation detail.

COMMUNICATION_RULE:
Rep-facing UI should remain polished while preserving semantic honesty.

COMMUNICATION_RULE:
Manager, audit, and admin experiences may expose deeper synchronization or freshness context when future source explicitly defines that visibility.

RULE_TYPE: REQUIREMENT
RULE_ID: USER_COMMUNICATION_MUST_PRESERVE_TRUST
APPLIES_TO:
- USER_FACING_STATUS
- TRUST_SEMANTICS
STATEMENT: User-facing communication must preserve semantic honesty about confirmation, synchronization, freshness, recalculation, and operational trust boundaries.
RATIONALE: Operational trust depends on accurate interpretation of runtime state.
ENFORCEMENT: Future UI contracts must not imply finalized truth when only partial synchronization exists.

---

SECTION_ID: TRUST_SEMANTICS_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TRUST_SEMANTICS
- OPERATIONAL_TRUTH_SEMANTICS

TRUST_RULE:
Operational trust is stronger than visual confidence.

TRUST_RULE:
Operational trust requires bounded authority, synchronization, freshness, and recalculation semantics.

TRUST_RULE:
A visually polished system may still expose stale or unsynchronized state if semantics are preserved honestly.

TRUST_RULE:
Trustworthy state depends on intended operational use.

RULE_TYPE: INVARIANT
RULE_ID: TRUST_REQUIRES_SEMANTIC_HONESTY
APPLIES_TO:
- TRUSTWORTHY_STATE
- USER_FACING_STATUS
STATEMENT: Operational trust requires semantic honesty about officiality, freshness, synchronization, recalculation, and authoritative ownership boundaries.
RATIONALE: Hidden runtime ambiguity damages long-term operational trust.
ENFORCEMENT: Future workflows and shared outputs must preserve semantic distinctions instead of collapsing them into oversimplified success states.

---

SECTION_ID: WORKFLOW_AUTHORITY_TRANSITION_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_TRUTH_SEMANTICS
- WORKFLOW_AUTHORITY_TRANSITION_REQUIREMENTS

FUTURE_WORKFLOWS_MUST_DEFINE:
- authoritative source
- official completion boundary
- synchronization boundaries
- finalization boundaries
- recalculation behavior
- invalidation behavior
- stale-state handling
- propagation behavior
- export-safe boundaries
- trust-sensitive outputs

RULE_TYPE: REQUIREMENT
RULE_ID: WORKFLOWS_DEFINE_TRUTH_BOUNDARIES
APPLIES_TO:
- APP_RUNTIME_WORKFLOWS
- SHARED_RUNTIME_WORKFLOWS
STATEMENT: Future workflows affecting operational truth must explicitly define authority, officiality, synchronization, freshness, recalculation, invalidation, and propagation boundaries.
RATIONALE: Distributed operational systems require explicit semantic truth control.
ENFORCEMENT: Future workflow contracts must not rely on implied runtime truth semantics.

---

SECTION_ID: OPERATIONAL_TRUTH_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- OPERATIONAL_TRUTH_ANTI_PATTERNS
- DRIFT_CONTROL

ANTI_PATTERN:
Treating visible state as authoritative truth.

ANTI_PATTERN:
Treating official state as globally synchronized truth.

ANTI_PATTERN:
Treating queue enqueue as official completion.

ANTI_PATTERN:
Treating payload refresh as synchronization completion.

ANTI_PATTERN:
Treating export generation as proof of authoritative truth.

ANTI_PATTERN:
Treating stale state as automatically invalid without workflow-defined trust requirements.

ANTI_PATTERN:
Publishing unsynchronized derived state as finalized truth.

ANTI_PATTERN:
Collapsing official state and finalized state into one implied runtime condition.

ANTI_PATTERN:
Hiding recalculation lag behind misleading UI confidence.

ANTI_PATTERN:
Allowing different shared outputs to silently consume conflicting authoritative sources.

RULE_TYPE: ANTI_PATTERN
RULE_ID: UI_CONFIDENCE_DRIFT
APPLIES_TO:
- USER_FACING_STATUS
- SHARED_VISIBLE_STATE
STATEMENT: Using polished visual behavior to imply synchronization, freshness, or finalized truth that is not actually known is prohibited.
RATIONALE: False operational confidence damages long-term trust.
ENFORCEMENT: Future UI and workflow contracts must preserve semantic honesty.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- OPERATIONAL_TRUTH_SEMANTICS
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines operational truth semantics.
- The document defines freshness semantics.
- The document defines stale-state semantics.
- The document defines invalidation semantics.
- The document defines recalculation semantics.
- The document defines synchronization semantics.
- The document defines propagation semantics.
- The document defines authoritative source semantics.
- The document separates visible state from authoritative truth.
- The document separates official state from finalized state.
- The document defines queue-backed truth semantics.
- The document defines export officiality semantics.
- The document defines trust semantics.
- The document prevents synchronization-confidence drift.
- The document prevents visibility-authority drift.
- The document prevents propagation-authority drift.
- The document does not define Firestore schema.
- The document does not define queue implementation.
- The document does not define frontend implementation.
- The document does not define backend implementation.
- The document does not redefine graph grammar.
- The document does not authorize implementation planning or execution.
- The document aligns with ZPE-GRAPH-1, ZPE-APP-001, ZPE-APP-002, and ZPE-ACTIVITY-001.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can distinguish operational truth, visible state, official completion, finalized synchronization, freshness, recalculation, invalidation, export safety, and trust semantics without relying on implementation assumptions or conversational memory.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- OPERATIONAL_TRUTH_SEMANTICS
- TRUST_SEMANTICS
- SYNCHRONIZATION_SEMANTICS

RULE_TYPE: INVARIANT
RULE_ID: OPERATIONAL_TRUTH_SEMANTICS_MUST_REMAIN_EXPLICIT
APPLIES_TO:
- APP_RUNTIME_WORKFLOWS
- SHARED_VISIBLE_STATE
- EXPORT_SAFE_STATE
STATEMENT: Operational truth, freshness, synchronization, recalculation, officiality, propagation, and trust semantics must remain explicit and workflow-bounded rather than implied through UI appearance, payload timing, cache presence, queue activity, export existence, or conversational assumptions.
RATIONALE: Durable operational trust requires explicit semantic boundaries.
ENFORCEMENT: Future workflow and runtime contracts must preserve semantic distinctions between visible, optimistic, submitted, validated, official, synchronized, finalized, stale, invalidated, recalculation-pending, and export-safe state.
