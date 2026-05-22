DOC_ID: ZPE-VOCAB-2
DOC_TITLE: Operational State and Authority Vocabulary
DOC_TYPE: VOCABULARY
STATUS: DRAFT
VERSION: 0.2
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-18
LAST_APPROVED: UNAPPROVED
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- OPERATIONAL_STATE_VOCABULARY
- OPERATIONAL_AUTHORITY_VOCABULARY
- SEMANTIC_DISTINCTION_CONTROL
- CROSS_DOCUMENT_VOCABULARY_NORMALIZATION
- AI_RETRIEVAL_STABILITY

OWNS:
- OPERATIONAL_STATE_TERM_DEFINITIONS
- OPERATIONAL_AUTHORITY_TERM_DEFINITIONS
- LIFECYCLE_TERM_DEFINITIONS
- CORRECTION_AND_REPLACEMENT_TERM_DEFINITIONS
- SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION_TERM_DEFINITIONS
- DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TERM_DEFINITIONS
- EXCEPTION_AND_OVERRIDE_TERM_DEFINITIONS
- SEMANTIC_DISTINCTION_BOUNDARIES
- FORBIDDEN_EQUIVALENCE_RULES
- CROSS_DOCUMENT_NORMALIZATION_RULES
- AI_INTERPRETATION_CONSTRAINTS
- TERM_FAMILY_CLASSIFICATION

DOES_NOT_OWN:
- APPLICATION_RUNTIME_BEHAVIOR
- APP_CONTRACT_OWNERSHIP
- WORKFLOW_IMPLEMENTATION
- STATE_MACHINE_IMPLEMENTATION
- QUEUE_IMPLEMENTATION
- SECURITY_IMPLEMENTATION
- FIRESTORE_SCHEMA
- FRONTEND_TERMINOLOGY
- UX_COPY
- BUSINESS_GLOSSARY
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- WORKFLOW_OBJECT_GRAMMAR
- AUTHORITY_FLOW_GRAMMAR
- DATA_FLOW_GRAMMAR
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-VOCAB-1
- ZPE-GRAPH-1
- ZPE-APP-002
- ZPE-APP-005
- ZPE-APP-006
- ZPE-APP-007
- ZPE-APP-008
- ZPE-APP-009
- ZPE-APP-010
- ZPE-APP-011
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014
- ZPE-APP-015
- ZPE-APP-016

RELATED_DOCS:
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 02-vocabulary/ZPE-VOCAB-1_CANONICAL_ARCHITECTURE_VOCABULARY.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- VOCABULARY
- OPERATIONAL_STATE
- OPERATIONAL_AUTHORITY
- SEMANTIC_STABILITY
- AI_ALIGNMENT
- STATE_SEMANTICS
- AUTHORITY_SEMANTICS
- DRIFT_CONTROL

---

SECTION_ID: VOCABULARY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OPERATIONAL_STATE_VOCABULARY
- OPERATIONAL_AUTHORITY_VOCABULARY
- SEMANTIC_STABILITY
- AI_RETRIEVAL_STABILITY

STATEMENT:
ZPE-VOCAB-2 defines canonical terminology for operational state, operational authority, lifecycle semantics, synchronization semantics, computational authority, correction behavior, and exception governance so future AI sessions and source documents preserve the distinctions required by Zimmerman Performance Engine architecture.

GOALS:
- PREVENT_SEMANTIC_COLLAPSE
- STABILIZE_OPERATIONAL_STATE_LANGUAGE
- STABILIZE_AUTHORITY_LANGUAGE
- NORMALIZE_CROSS_DOCUMENT_TERMS
- PROTECT_OFFICIAL_VS_FINALIZED_DISTINCTIONS
- PROTECT_VISIBILITY_VS_AUTHORITY_DISTINCTIONS
- PROTECT_STALE_VS_INVALID_DISTINCTIONS
- PROTECT_RESTORATION_VS_ROLLBACK_DISTINCTIONS
- PROTECT_RECALCULATION_VS_RECONCILIATION_DISTINCTIONS
- SUPPORT_AI_RETRIEVAL_AND_REASONING

NON_GOALS:
- DEFINE_APPLICATION_RUNTIME_BEHAVIOR
- DEFINE_WORKFLOW_IMPLEMENTATION
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_UI_COPY
- DEFINE_FRONTEND_IMPLEMENTATION
- DEFINE_BACKEND_IMPLEMENTATION
- DEFINE_BUSINESS_RULES
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

DOCTRINE:
Operational vocabulary exists to preserve semantic precision across source documents.

DOCTRINE:
Vocabulary definitions normalize terms but do not replace owning APP contracts.

DOCTRINE:
A term definition may identify the meaning of a concept without owning the workflow behavior, authorization behavior, lifecycle behavior, synchronization behavior, or implementation design governed by APP contracts.

DOCTRINE:
Future source documents must not treat similar operational terms as interchangeable unless this vocabulary or an owning ACTIVE contract explicitly permits equivalence.

---

SECTION_ID: DOCUMENT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VOCABULARY_BOUNDARY
- APP_CONTRACT_BOUNDARY
- SOURCE_AUTHORITY_BOUNDARY

BOUNDARY_RULE:
This document owns shared vocabulary meanings for operational state and authority terminology.

BOUNDARY_RULE:
This document does not own runtime behavior for application workflows.

BOUNDARY_RULE:
This document does not define implementation objects, database fields, frontend state objects, Firestore collections, security rules, payload schemas, queue states, or UI labels.

BOUNDARY_RULE:
Owning APP contracts control behavior when vocabulary meaning and behavior-specific rules must be interpreted together.

BOUNDARY_RULE:
When this vocabulary conflicts with an ACTIVE owning APP contract, the owning APP contract controls behavior and this vocabulary must be corrected.

RULE_TYPE: INVARIANT
RULE_ID: VOCABULARY_NORMALIZES_BUT_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- VOCABULARY_DOCUMENTS
- APP_CONTRACTS
- AI_INTERPRETATION
STATEMENT: Vocabulary documents normalize terminology but must not be treated as replacements for owning behavior contracts.
RATIONALE: Stable terms support doctrine, but behavior ownership remains with scoped APP contracts.
ENFORCEMENT: Resolve workflow, authorization, synchronization, lifecycle, and implementation behavior through owning APP contracts.

---

SECTION_ID: RELATIONSHIP_TO_EXISTING_SOURCE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CROSS_DOCUMENT_NORMALIZATION
- SOURCE_ALIGNMENT
- AI_RETRIEVAL_STABILITY

NORMALIZATION_RULE:
ZPE-APP-012 controls operational truth, freshness, officiality, synchronization, propagation, and trust semantics.

NORMALIZATION_RULE:
ZPE-APP-013 controls synchronization, propagation, recalculation, refresh, dependency, and topology behavior.

NORMALIZATION_RULE:
ZPE-APP-014 controls derived state, computational authority, canonical calculation, derivative ownership, and authoritative aggregation behavior.

NORMALIZATION_RULE:
ZPE-APP-015 controls authoritative lifecycle, validity, invalidation, replacement, survivability, restoration, and retirement semantics.

NORMALIZATION_RULE:
ZPE-APP-009 controls operational visibility authorization behavior.

NORMALIZATION_RULE:
ZPE-APP-010 controls operational action authorization, mutation authority, workflow execution authority, override authority, and escalation authority behavior.

NORMALIZATION_RULE:
ZPE-APP-011 controls operational role and operational scope meaning.

NORMALIZATION_RULE:
ZPE-APP-016 controls operational exception, override governance, emergency deviation, temporary deviation, exception continuity, and exception expiration semantics.

NORMALIZATION_RULE:
ZPE-VOCAB-2 provides shared term discipline across these documents without replacing their ownership.

RULE_TYPE: REQUIREMENT
RULE_ID: VOCABULARY_REFERENCES_OWNING_CONTRACTS
APPLIES_TO:
- VOCABULARY_TERMS
- APP_CONTRACTS
STATEMENT: Vocabulary terms that correspond to APP-owned behavior must reference the owning APP contract family rather than independently redefining behavior.
RATIONALE: Cross-document vocabulary must not create duplicate current truth.
ENFORCEMENT: Use vocabulary for meaning and APP contracts for behavior.

---

SECTION_ID: VOCABULARY_OBJECT_EXTENSION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VOCABULARY_OBJECT_GRAMMAR
- TERM_DEFINITION_GRAMMAR

VOCABULARY_OBJECT_FORMAT:
- TERM_ID
- TERM_STATUS
- CANONICAL_TERM
- TERM_TYPE
- TERM_FAMILY
- DEFINITION
- SEMANTIC_BOUNDARY
- CONTROLLING_SOURCE_REFERENCES
- FORBIDDEN_EQUIVALENCE
- MUST_NOT_IMPLY
- NORMALIZATION_NOTES

APPROVED_TERM_FAMILIES:
- OPERATIONAL_STATE
- OPERATIONAL_AUTHORITY
- LIFECYCLE
- CORRECTION_AND_REPLACEMENT
- SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION
- DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY
- EXCEPTION_AND_OVERRIDE

TERM_OBJECT_RULE:
TERM_ID values must remain stable once approved unless intentionally superseded.

TERM_OBJECT_RULE:
CANONICAL_TERM values must not be reused for conflicting meanings.

TERM_OBJECT_RULE:
FORBIDDEN_EQUIVALENCE identifies concepts the term must not be treated as equivalent to.

TERM_OBJECT_RULE:
MUST_NOT_IMPLY identifies concepts the term must not silently grant, create, or prove.

TERM_OBJECT_RULE:
CONTROLLING_SOURCE_REFERENCES must identify owning source documents when the term corresponds to behavior owned outside this vocabulary.

RULE_TYPE: REQUIREMENT
RULE_ID: VOCABULARY_TERMS_DECLARE_SEMANTIC_BOUNDARY
APPLIES_TO:
- VOCABULARY_OBJECTS
STATEMENT: Operational vocabulary terms must declare semantic boundaries when adjacent terms could be confused.
RATIONALE: Semantic boundaries prevent AI sessions from collapsing close architecture concepts.
ENFORCEMENT: Terms without boundaries must not be used to make binding architecture claims when ambiguity exists.

---

SECTION_ID: OPERATIONAL_STATE_TERMS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- OPERATIONAL_STATE_VOCABULARY
- OPERATIONAL_TRUTH_SEMANTICS
- STATE_SEMANTIC_DISTINCTIONS

TERM_ID: TERM_VISIBLE_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: VISIBLE_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: OPERATIONAL_STATE

DEFINITION:
Runtime state currently visible to a user, system, payload, cache, export, or downstream consumer.

SEMANTIC_BOUNDARY:
VISIBLE_STATE describes exposure, not authority, freshness, validity, synchronization, finalization, or trust.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012

FORBIDDEN_EQUIVALENCE:
- OFFICIAL_STATE
- FINALIZED_STATE
- SYNCHRONIZED_STATE
- TRUSTWORTHY_STATE
- EXPORT_SAFE_STATE

MUST_NOT_IMPLY:
- official completion
- operational authority
- freshness
- synchronization completion
- export safety

NORMALIZATION_NOTES:
A value being visible proves only that it is exposed in a context.

---

TERM_ID: TERM_OFFICIAL_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: OFFICIAL_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: OPERATIONAL_STATE

DEFINITION:
Runtime truth accepted through the owning workflow's official completion boundary.

SEMANTIC_BOUNDARY:
OFFICIAL_STATE may exist before downstream synchronization, recalculation, export generation, payload refresh, shared output refresh, or finalization completes.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-002
- ZPE-APP-005
- ZPE-APP-012

FORBIDDEN_EQUIVALENCE:
- FINALIZED_STATE
- SYNCHRONIZED_STATE
- PROPAGATED_STATE
- EXPORT_SAFE_STATE
- VISIBLE_STATE
- RECALCULATED_STATE

MUST_NOT_IMPLY:
- all consumers have refreshed
- all payloads are current
- all exports are current
- all derivatives have recalculated
- all shared views show the accepted state

NORMALIZATION_NOTES:
OFFICIAL_STATE protects the queue-backed vision by separating accepted truth from fully propagated truth.

---

TERM_ID: TERM_FINALIZED_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: FINALIZED_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: OPERATIONAL_STATE

DEFINITION:
Official state that has completed all workflow-defined downstream synchronization, propagation, recalculation, and post-processing obligations required for the bounded operational scope.

SEMANTIC_BOUNDARY:
FINALIZED_STATE requires more than official acceptance when the owning workflow defines downstream obligations.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012
- ZPE-APP-013

FORBIDDEN_EQUIVALENCE:
- OFFICIAL_STATE
- VISIBLE_STATE
- QUEUE_BACKED_TRUTH
- SYNCHRONIZED_STATE

MUST_NOT_IMPLY:
- immutability
- permanence
- immunity from future correction
- deletion of prior state

NORMALIZATION_NOTES:
A workflow may define official and finalized as equivalent only when no downstream finalization obligations exist.

---

TERM_ID: TERM_STALE_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: STALE_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: OPERATIONAL_STATE

DEFINITION:
Visible or consumed state known or expected to lag behind the latest applicable official or authoritative state.

SEMANTIC_BOUNDARY:
STALE_STATE describes freshness lag, not invalidity.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012
- ZPE-APP-015

FORBIDDEN_EQUIVALENCE:
- INVALID_STATE
- REJECTED_STATE
- SUPERSEDED_STATE
- DELETED_STATE

MUST_NOT_IMPLY:
- invalidation
- rejection
- correction requirement
- deletion
- operational failure

NORMALIZATION_NOTES:
Stale state may remain operationally acceptable when workflow-defined trust requirements tolerate bounded lag.

---

TERM_ID: TERM_INVALID_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: INVALID_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: OPERATIONAL_STATE

DEFINITION:
State no longer considered trustworthy for its bounded operational use because workflow-defined invalidation semantics have removed its validity.

SEMANTIC_BOUNDARY:
INVALID_STATE describes loss of trust validity, not deletion, invisibility, or historical erasure.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012
- ZPE-APP-015

FORBIDDEN_EQUIVALENCE:
- STALE_STATE
- DELETED_STATE
- SUPERSEDED_STATE
- HIDDEN_STATE

MUST_NOT_IMPLY:
- physical deletion
- historical erasure
- loss of audit trace
- public visibility
- automatic replacement

NORMALIZATION_NOTES:
Invalidity must be workflow-bounded and traceable.

---

TERM_ID: TERM_EXPORT_SAFE_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: EXPORT_SAFE_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: OPERATIONAL_STATE

DEFINITION:
Runtime state approved for export, reporting, snapshot, audit, compensation-adjacent use, or durable external operational reliance according to the owning workflow, reporting, or export boundary.

SEMANTIC_BOUNDARY:
EXPORT_SAFE_STATE is approval for export use; it is not created or proven by the existence of an export.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-005
- ZPE-APP-008
- ZPE-APP-012

FORBIDDEN_EQUIVALENCE:
- EXPORT_EXISTS
- VISIBLE_STATE
- OFFICIAL_STATE
- FINALIZED_STATE
- SNAPSHOT_OUTPUT

MUST_NOT_IMPLY:
- export already exists
- export is current
- exported state was correct merely because exported
- public visibility
- permanent truth

NORMALIZATION_NOTES:
Exports consume approved state; exports do not prove approval by existing.

---

TERM_ID: TERM_OPERATIONAL_SOURCE_OF_TRUTH
TERM_STATUS: ACTIVE
CANONICAL_TERM: OPERATIONAL_SOURCE_OF_TRUTH
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: OPERATIONAL_STATE

DEFINITION:
The runtime authority boundary that owns accepted operational truth for a declared operational scope.

SEMANTIC_BOUNDARY:
OPERATIONAL_SOURCE_OF_TRUTH applies to runtime truth and must not be confused with the repository source-of-truth rule for doctrine.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-005
- ZPE-APP-012
- ZPE-APP-014

FORBIDDEN_EQUIVALENCE:
- REPOSITORY_SOURCE_OF_TRUTH
- PAYLOAD
- CACHE
- EXPORT
- MIRROR
- VISIBLE_STATE

MUST_NOT_IMPLY:
- GitHub doctrine authority
- implementation storage location
- frontend ownership
- export authority
- visibility authorization

NORMALIZATION_NOTES:
Use OPERATIONAL_SOURCE_OF_TRUTH for runtime truth so doctrine-source truth and runtime-source truth remain separate.

---

SECTION_ID: OPERATIONAL_AUTHORITY_TERMS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- OPERATIONAL_AUTHORITY_VOCABULARY
- AUTHORITY_SEMANTIC_DISTINCTIONS

TERM_ID: TERM_OPERATIONAL_AUTHORITY
TERM_STATUS: ACTIVE
CANONICAL_TERM: OPERATIONAL_AUTHORITY
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: OPERATIONAL_AUTHORITY

DEFINITION:
Explicit permission or ownership to validate, mutate, approve, reject, synchronize, override, expose, compute, or govern operational state within a bounded scope.

SEMANTIC_BOUNDARY:
OPERATIONAL_AUTHORITY is a general family term; specific authority types must remain separately defined.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-GRAPH-1
- ZPE-APP-009
- ZPE-APP-010
- ZPE-APP-011
- ZPE-APP-012
- ZPE-APP-014
- ZPE-APP-016

FORBIDDEN_EQUIVALENCE:
- VISIBILITY
- ROLE
- SCOPE
- AUTHENTICATION
- UI_ACCESS
- PAYLOAD_ACCESS

MUST_NOT_IMPLY:
- universal permission
- mutation authority
- visibility authorization
- workflow execution authority
- override authority

NORMALIZATION_NOTES:
Authority must be explicit, bounded, and scoped.

---

TERM_ID: TERM_VISIBILITY_AUTHORIZATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: VISIBILITY_AUTHORIZATION
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: OPERATIONAL_AUTHORITY

DEFINITION:
Approved eligibility to see operational information within a bounded operational visibility scope.

SEMANTIC_BOUNDARY:
VISIBILITY_AUTHORIZATION controls seeing operational information, not acting on it.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-009
- ZPE-APP-011

FORBIDDEN_EQUIVALENCE:
- ACTION_AUTHORIZATION
- MUTATION_AUTHORITY
- WORKFLOW_EXECUTION_AUTHORITY
- OPERATIONAL_TRUTH_AUTHORITY
- OVERRIDE_AUTHORITY

MUST_NOT_IMPLY:
- authority to edit
- authority to approve
- authority to correct
- authority to export
- authority to override

NORMALIZATION_NOTES:
Seeing operational data never proves authority to mutate operational truth.

---

TERM_ID: TERM_ACTION_AUTHORIZATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: ACTION_AUTHORIZATION
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: OPERATIONAL_AUTHORITY

DEFINITION:
Approved eligibility for an actor to perform a specific operational action against a specific target scope within a specific operational context.

SEMANTIC_BOUNDARY:
ACTION_AUTHORIZATION is action-specific and must not be treated as global permission.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-010
- ZPE-APP-011

FORBIDDEN_EQUIVALENCE:
- VISIBILITY_AUTHORIZATION
- ROLE
- ROUTE_ACCESS
- BUTTON_VISIBILITY
- AUTHENTICATION

MUST_NOT_IMPLY:
- all-action approval
- mutation authority for unrelated domains
- workflow approval authority
- override authority
- export authority

NORMALIZATION_NOTES:
One action approval is not global action approval.

---

TERM_ID: TERM_MUTATION_AUTHORITY
TERM_STATUS: ACTIVE
CANONICAL_TERM: MUTATION_AUTHORITY
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: OPERATIONAL_AUTHORITY

DEFINITION:
Approved eligibility to change operational state, workflow state, correction state, visibility state, or output state through an authorized operational action.

SEMANTIC_BOUNDARY:
MUTATION_AUTHORITY permits bounded change but does not independently define official completion.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-010
- ZPE-APP-012

FORBIDDEN_EQUIVALENCE:
- VISIBILITY_AUTHORIZATION
- WORKFLOW_EXECUTION_AUTHORITY
- OPERATIONAL_TRUTH_AUTHORITY
- ROLE
- UI_EDITABILITY

MUST_NOT_IMPLY:
- official completion
- finalization
- unrestricted action authority
- correction authority outside scope
- override authority

NORMALIZATION_NOTES:
A mutation-capable action still needs the owning workflow's official completion boundary before creating official state.

---

TERM_ID: TERM_WORKFLOW_EXECUTION_AUTHORITY
TERM_STATUS: ACTIVE
CANONICAL_TERM: WORKFLOW_EXECUTION_AUTHORITY
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: OPERATIONAL_AUTHORITY

DEFINITION:
Approved eligibility to start, advance, approve, reject, retry, cancel, complete, void, restore, supersede, override, or reconcile an operational workflow path.

SEMANTIC_BOUNDARY:
WORKFLOW_EXECUTION_AUTHORITY governs workflow movement and must not be inferred from visibility or request submission.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-010
- ZPE-GRAPH-1

FORBIDDEN_EQUIVALENCE:
- VISIBILITY_AUTHORIZATION
- MUTATION_AUTHORITY
- REQUEST_SUBMISSION_AUTHORITY
- ROUTE_ACCESS
- UI_ACCESS

MUST_NOT_IMPLY:
- authority to approve what was submitted
- authority to override
- authority to mutate unrelated state
- authority to change role or scope

NORMALIZATION_NOTES:
Submitting a request and approving or completing a request are separate authority events.

---

TERM_ID: TERM_COMPUTATIONAL_AUTHORITY
TERM_STATUS: ACTIVE
CANONICAL_TERM: COMPUTATIONAL_AUTHORITY
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: OPERATIONAL_AUTHORITY

DEFINITION:
Bounded operational ownership responsible for producing, validating, and maintaining canonical derived state for a defined operational meaning.

SEMANTIC_BOUNDARY:
COMPUTATIONAL_AUTHORITY owns canonical derivation meaning, not upstream source truth, display visibility, or synchronization responsibility.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-014

FORBIDDEN_EQUIVALENCE:
- OPERATIONAL_SOURCE_OF_TRUTH
- VISIBILITY_AUTHORIZATION
- SYNCHRONIZATION_RESPONSIBILITY
- PRESENTATION_LOGIC
- LOCAL_CALCULATION

MUST_NOT_IMPLY:
- source authority replacement
- authority to recompute unrelated meaning
- authority to mutate source state
- ownership by every consumer

NORMALIZATION_NOTES:
Shared consumers should reuse canonical derivatives instead of independently recomputing equivalent operational meaning.

---

SECTION_ID: LIFECYCLE_TERMS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- LIFECYCLE_TERM_DEFINITIONS
- VALIDITY_SEMANTICS
- INVALIDATION_SEMANTICS

TERM_ID: TERM_VALIDITY
TERM_STATUS: ACTIVE
CANONICAL_TERM: VALIDITY
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: LIFECYCLE

DEFINITION:
The condition that authoritative state remains operationally trustworthy for its bounded operational scope under workflow-defined lifecycle semantics.

SEMANTIC_BOUNDARY:
VALIDITY is separate from freshness, synchronization, visibility, and officiality.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-015

FORBIDDEN_EQUIVALENCE:
- FRESHNESS
- SYNCHRONIZATION
- VISIBILITY
- FINALIZATION

MUST_NOT_IMPLY:
- current display
- full propagation
- export safety
- immutability

NORMALIZATION_NOTES:
Valid authoritative state may be stale or not yet synchronized.

---

TERM_ID: TERM_INVALIDATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: INVALIDATION
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: LIFECYCLE

DEFINITION:
Workflow-bounded transition where authoritative or derivative state loses trust validity for a defined operational scope.

SEMANTIC_BOUNDARY:
INVALIDATION is not deletion, erasure, supersession, or ordinary staleness.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012
- ZPE-APP-015

FORBIDDEN_EQUIVALENCE:
- DELETION
- STALENESS
- SUPERSESSION
- REPLACEMENT
- HIDDEN_VISIBILITY

MUST_NOT_IMPLY:
- physical removal
- loss of historical trace
- automatic replacement
- public invisibility

NORMALIZATION_NOTES:
Invalidated state may remain historically traceable.

---

TERM_ID: TERM_SUPERSESSION
TERM_STATUS: ACTIVE
CANONICAL_TERM: SUPERSESSION
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: LIFECYCLE

DEFINITION:
Workflow-bounded condition where prior authoritative state is replaced for current-truth purposes by newer authoritative state for the same affected operational scope.

SEMANTIC_BOUNDARY:
SUPERSESSION is replacement for current authority; it is not invalidation, deletion, or historical erasure.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-006
- ZPE-APP-015

FORBIDDEN_EQUIVALENCE:
- INVALIDATION
- DELETION
- REJECTION
- ERASURE
- RECENCY

MUST_NOT_IMPLY:
- prior state never existed
- prior state is invalid for historical context
- deletion of audit lineage
- current authority based on recency alone

NORMALIZATION_NOTES:
Superseded state must not remain current authority for the superseded scope.

---

TERM_ID: TERM_RESTORATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: RESTORATION
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: LIFECYCLE

DEFINITION:
Workflow-defined transition where previously invalid, voided, retired, or non-current state re-enters valid or current use through approved authority.

SEMANTIC_BOUNDARY:
RESTORATION is not rollback, erasure, deletion of intervening history, or proof that prior correction events never occurred.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-006
- ZPE-APP-015

FORBIDDEN_EQUIVALENCE:
- ROLLBACK
- HISTORY_ERASURE
- DELETION_REVERSAL
- CORRECTION_CANCELLATION

MUST_NOT_IMPLY:
- intervening lineage disappears
- prior corrections did not happen
- audit history should be rewritten
- restoration is automatic

NORMALIZATION_NOTES:
Restoration must preserve lifecycle continuity and correction lineage.

---

SECTION_ID: CORRECTION_AND_REPLACEMENT_TERMS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- CORRECTION_AND_REPLACEMENT_TERM_DEFINITIONS
- ACTIVITY_CORRECTION_SEMANTICS

TERM_ID: TERM_CORRECTION
TERM_STATUS: ACTIVE
CANONICAL_TERM: CORRECTION
TERM_TYPE: WORKFLOW_CONCEPT
TERM_FAMILY: CORRECTION_AND_REPLACEMENT

DEFINITION:
Authority-controlled workflow behavior that modifies, replaces, voids, restores, or supersedes previously official operational state while preserving required lineage.

SEMANTIC_BOUNDARY:
CORRECTION changes operational truth through workflow authority; it is not display editing, payload refresh, or silent overwrite.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-006
- ZPE-APP-007
- ZPE-APP-010

FORBIDDEN_EQUIVALENCE:
- DISPLAY_EDIT
- PAYLOAD_REFRESH
- SILENT_OVERWRITE
- RECONCILIATION
- RECALCULATION

MUST_NOT_IMPLY:
- history deletion
- loss of audit lineage
- automatic shared output update
- authorization by visibility alone

NORMALIZATION_NOTES:
Correction must remain traceable and authority-controlled.

---

TERM_ID: TERM_VOIDED_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: VOIDED_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: CORRECTION_AND_REPLACEMENT

DEFINITION:
Operational state removed from current official use through approved authority while remaining historically distinguishable.

SEMANTIC_BOUNDARY:
VOIDED_STATE is not deleted state.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-006

FORBIDDEN_EQUIVALENCE:
- DELETED_STATE
- INVALID_STATE
- REJECTED_STATE
- HIDDEN_STATE

MUST_NOT_IMPLY:
- erased history
- loss of lineage
- removal from audit context
- automatic public invisibility

NORMALIZATION_NOTES:
Voiding changes current operational use without erasing operational existence.

---

SECTION_ID: SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION_TERMS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION_TERM_DEFINITIONS
- PROPAGATION_SEMANTICS
- RECALCULATION_SEMANTICS
- RECONCILIATION_SEMANTICS

TERM_ID: TERM_SYNCHRONIZATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: SYNCHRONIZATION
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION

DEFINITION:
Workflow-defined alignment of runtime state across participating consumers, systems, outputs, mirrors, payloads, or views.

SEMANTIC_BOUNDARY:
SYNCHRONIZATION is not official acceptance, propagation authority, finalization, or visibility authorization.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012
- ZPE-APP-013

FORBIDDEN_EQUIVALENCE:
- OFFICIAL_COMPLETION
- FINALIZATION
- PROPAGATION
- VISIBILITY_AUTHORIZATION
- OPERATIONAL_AUTHORITY

MUST_NOT_IMPLY:
- all consumers are current
- all derivatives recalculated
- official truth created
- action authority granted

NORMALIZATION_NOTES:
Synchronization boundaries must be workflow-defined.

---

TERM_ID: TERM_PROPAGATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: PROPAGATION
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION

DEFINITION:
Movement of approved official or authoritative state into downstream systems, views, payloads, exports, caches, mirrors, summaries, or synchronized consumers.

SEMANTIC_BOUNDARY:
PROPAGATION moves state downstream; it does not create original operational truth authority.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012
- ZPE-APP-013

FORBIDDEN_EQUIVALENCE:
- OFFICIAL_COMPLETION
- COMPUTATIONAL_AUTHORITY
- RECONCILIATION
- RECALCULATION
- FINALIZATION

MUST_NOT_IMPLY:
- all consumers synchronized
- derivatives recalculated
- output correctness proven
- authority transferred

NORMALIZATION_NOTES:
Propagation may be partial, scoped, delayed, or bounded by topology.

---

TERM_ID: TERM_RECALCULATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: RECALCULATION
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION

DEFINITION:
Recomputing derived, aggregate, summary, ranking, payload, or reportable outputs from approved source state or approved derivative dependencies.

SEMANTIC_BOUNDARY:
RECALCULATION produces or updates derived outputs; it is not the same as reconciliation.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014

FORBIDDEN_EQUIVALENCE:
- RECONCILIATION
- OFFICIAL_COMPLETION
- PROPAGATION
- SYNCHRONIZATION
- CORRECTION

MUST_NOT_IMPLY:
- correction authority
- official source mutation
- all downstream outputs aligned
- export correctness proven

NORMALIZATION_NOTES:
Recalculation may be one step inside reconciliation, but it is not the whole reconciliation concept.

---

TERM_ID: TERM_RECONCILIATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: RECONCILIATION
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION

DEFINITION:
Bringing downstream outputs, payloads, reports, summaries, shared views, or derived results back into alignment with currently approved operational state after correction, supersession, void, restoration, invalidation, propagation lag, or recalculation lag.

SEMANTIC_BOUNDARY:
RECONCILIATION is broader than recalculation and may include refresh, propagation, state replacement, invalidation handling, and shared-output alignment.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-006
- ZPE-APP-008
- ZPE-APP-013

FORBIDDEN_EQUIVALENCE:
- RECALCULATION
- CORRECTION_AUTHORITY
- OFFICIAL_COMPLETION
- PAYLOAD_REFRESH
- SYNCHRONIZATION

MUST_NOT_IMPLY:
- authority to correct source truth
- one specific technical mechanism
- all history erased
- recalculation is always sufficient

NORMALIZATION_NOTES:
Reconciliation may involve recalculation, but reconciliation resolves downstream alignment to approved current state.

---

TERM_ID: TERM_REFRESH
TERM_STATUS: ACTIVE
CANONICAL_TERM: REFRESH
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: SYNCHRONIZATION_PROPAGATION_AND_RECALCULATION

DEFINITION:
Updating a displayed section, payload, view, table, card, chart, export surface, or consumer-visible representation from an available state source.

SEMANTIC_BOUNDARY:
REFRESH is display or consumer update behavior; it is not authority creation.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-002
- ZPE-APP-008
- ZPE-APP-012
- ZPE-APP-013

FORBIDDEN_EQUIVALENCE:
- OFFICIAL_COMPLETION
- SYNCHRONIZATION_COMPLETION
- RECONCILIATION
- RECALCULATION
- OPERATIONAL_AUTHORITY

MUST_NOT_IMPLY:
- official truth created
- payload source authoritative
- all dependencies current
- user action authorized

NORMALIZATION_NOTES:
Refreshing a page section can improve user experience without changing operational authority.

---

SECTION_ID: DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TERMS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TERM_DEFINITIONS
- COMPUTATIONAL_AUTHORITY_SEMANTICS

TERM_ID: TERM_DERIVED_OPERATIONAL_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: DERIVED_OPERATIONAL_STATE
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY

DEFINITION:
Runtime state produced through computational transformation, aggregation, interpretation, summarization, projection, or derivation from upstream operational state.

SEMANTIC_BOUNDARY:
DERIVED_OPERATIONAL_STATE is not upstream source truth, even when authoritative for a bounded derived meaning.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-014

FORBIDDEN_EQUIVALENCE:
- SOURCE_OPERATIONAL_STATE
- OPERATIONAL_SOURCE_OF_TRUTH
- PRESENTATION_LOGIC
- LOCAL_CALCULATION

MUST_NOT_IMPLY:
- ownership of upstream truth
- permission to recompute equivalent meaning independently
- synchronization authority
- mutation authority

NORMALIZATION_NOTES:
Derived state may be authoritative for its own bounded operational meaning.

---

TERM_ID: TERM_CANONICAL_CALCULATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: CANONICAL_CALCULATION
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY

DEFINITION:
The authoritative derivation path approved as the operational source for a bounded derived result.

SEMANTIC_BOUNDARY:
CANONICAL_CALCULATION defines approved computational meaning, not implementation formula placement.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-014

FORBIDDEN_EQUIVALENCE:
- VIEW_SPECIFIC_FORMULA
- LOCAL_RECALCULATION
- PRESENTATION_LOGIC
- DUPLICATED_CALCULATION

MUST_NOT_IMPLY:
- implementation location
- frontend ownership
- backend ownership
- unrelated computational authority

NORMALIZATION_NOTES:
Equivalent operational meaning should resolve through canonical calculation ownership.

---

TERM_ID: TERM_AUTHORITATIVE_AGGREGATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: AUTHORITATIVE_AGGREGATION
TERM_TYPE: STATE_CONCEPT
TERM_FAMILY: DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY

DEFINITION:
Canonical derived operational output whose authority depends on approved aggregation semantics for a bounded operational scope.

SEMANTIC_BOUNDARY:
AUTHORITATIVE_AGGREGATION is derived authority, not source authority.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-014

FORBIDDEN_EQUIVALENCE:
- SOURCE_OPERATIONAL_TRUTH
- VIEW_TOTAL
- LOCAL_SUMMARY
- PAYLOAD_TOTAL

MUST_NOT_IMPLY:
- independent recomputation by each view
- source truth replacement
- frontend authority
- export proof

NORMALIZATION_NOTES:
Shared outputs should consume authoritative aggregations rather than recomputing equivalent aggregation meaning independently.

---

SECTION_ID: EXCEPTION_AND_OVERRIDE_TERMS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- EXCEPTION_AND_OVERRIDE_TERM_DEFINITIONS
- EXCEPTION_GOVERNANCE_SEMANTICS

TERM_ID: TERM_OPERATIONAL_EXCEPTION
TERM_STATUS: ACTIVE
CANONICAL_TERM: OPERATIONAL_EXCEPTION
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: EXCEPTION_AND_OVERRIDE

DEFINITION:
Bounded deviation from ordinary operational workflow or governance behavior.

SEMANTIC_BOUNDARY:
OPERATIONAL_EXCEPTION is not default workflow behavior and does not redefine ordinary governance.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-016

FORBIDDEN_EQUIVALENCE:
- DEFAULT_BEHAVIOR
- UNRESTRICTED_AUTHORITY
- PERMANENT_GOVERNANCE
- IMPLEMENTATION_SHORTCUT

MUST_NOT_IMPLY:
- ongoing approval
- ordinary behavior changed
- exception may persist silently
- traceability not required

NORMALIZATION_NOTES:
Exceptions must remain bounded, governable, distinguishable, and interpretable.

---

TERM_ID: TERM_OPERATIONAL_OVERRIDE
TERM_STATUS: ACTIVE
CANONICAL_TERM: OPERATIONAL_OVERRIDE
TERM_TYPE: AUTHORITY_CONCEPT
TERM_FAMILY: EXCEPTION_AND_OVERRIDE

DEFINITION:
Explicitly bounded exceptional operational action that bypasses, alters, escalates, or resolves ordinary workflow behavior through approved governance.

SEMANTIC_BOUNDARY:
OPERATIONAL_OVERRIDE is an exceptional authority path, not ordinary action authority.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-010
- ZPE-APP-016

FORBIDDEN_EQUIVALENCE:
- ADMIN_ROLE
- MANAGER_ROLE
- TROUBLESHOOTING_ACCESS
- DEFAULT_ACTION_AUTHORITY
- UNRESTRICTED_AUTHORITY

MUST_NOT_IMPLY:
- permanent authority
- unrelated domain authority
- approval by role title alone
- ordinary governance changed

NORMALIZATION_NOTES:
Override behavior must remain explicit, bounded, traceable, and reviewable.

---

TERM_ID: TERM_TEMPORARY_OPERATIONAL_DEVIATION
TERM_STATUS: ACTIVE
CANONICAL_TERM: TEMPORARY_OPERATIONAL_DEVIATION
TERM_TYPE: PROCESS_CONCEPT
TERM_FAMILY: EXCEPTION_AND_OVERRIDE

DEFINITION:
Temporary departure from ordinary operational workflow, sequencing, authority, or timing expectations through approved governance.

SEMANTIC_BOUNDARY:
TEMPORARY_OPERATIONAL_DEVIATION must expire, restore ordinary governance, or be explicitly renewed.

CONTROLLING_SOURCE_REFERENCES:
- ZPE-APP-016

FORBIDDEN_EQUIVALENCE:
- PERMANENT_GOVERNANCE
- DEFAULT_BEHAVIOR
- UNRESTRICTED_AUTHORITY
- HIDDEN_EXCEPTION

MUST_NOT_IMPLY:
- persistence
- unrestricted authority
- ordinary behavior changed
- no traceability needed

NORMALIZATION_NOTES:
Temporary deviation must not silently become permanent operational behavior.

---

SECTION_ID: FORBIDDEN_EQUIVALENCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SEMANTIC_DISTINCTION_BOUNDARIES
- AI_INTERPRETATION_CONSTRAINTS

RULE_TYPE: INVARIANT
RULE_ID: VISIBLE_STATE_NOT_OFFICIAL_STATE
APPLIES_TO:
- VISIBLE_STATE
- OFFICIAL_STATE
STATEMENT: Visible state must not be interpreted as official state.
RATIONALE: Visibility can be local, optimistic, stale, cached, partial, or unsynchronized.
ENFORCEMENT: Shared outputs and exports must identify approved authoritative state sources.

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_STATE_NOT_FINALIZED_STATE
APPLIES_TO:
- OFFICIAL_STATE
- FINALIZED_STATE
STATEMENT: Official state must not be interpreted as finalized, synchronized, propagated, export-safe, or recalculated state unless the owning workflow explicitly defines that equivalence.
RATIONALE: Queue-backed architecture separates accepted truth from downstream propagation completion.
ENFORCEMENT: Future workflows must distinguish official completion from finalization when downstream obligations exist.

RULE_TYPE: INVARIANT
RULE_ID: STALE_STATE_NOT_INVALID_STATE
APPLIES_TO:
- STALE_STATE
- INVALID_STATE
STATEMENT: Stale state must not be interpreted as invalid state unless lifecycle or workflow semantics explicitly invalidate it.
RATIONALE: Bounded freshness lag may be operationally acceptable.
ENFORCEMENT: Invalidation requires workflow-bounded invalidation semantics.

RULE_TYPE: INVARIANT
RULE_ID: EXPORT_EXISTS_NOT_EXPORT_SAFE_STATE
APPLIES_TO:
- EXPORT_SAFE_STATE
- EXPORT_AND_REPORT_OUTPUT
STATEMENT: The existence of an export, report, or snapshot must not be interpreted as proof that the exported state was export-safe, current, finalized, or operationally correct.
RATIONALE: Outputs consume state; they do not prove source authority.
ENFORCEMENT: Exports and reports must trace to approved state boundaries.

RULE_TYPE: INVARIANT
RULE_ID: VISIBILITY_AUTHORIZATION_NOT_ACTION_AUTHORIZATION
APPLIES_TO:
- VISIBILITY_AUTHORIZATION
- ACTION_AUTHORIZATION
STATEMENT: Visibility authorization must not be interpreted as action authorization, mutation authority, workflow execution authority, override authority, or operational truth authority.
RATIONALE: Seeing operational data and acting on operational data are separate concerns.
ENFORCEMENT: Operational actions require approved action eligibility.

RULE_TYPE: INVARIANT
RULE_ID: ROLE_NOT_AUTHORITY
APPLIES_TO:
- OPERATIONAL_ROLE_BOUNDARIES
- OPERATIONAL_AUTHORITY
STATEMENT: Operational role must not be interpreted as visibility authorization, action authorization, mutation authority, workflow execution authority, export authority, or override authority.
RATIONALE: Role identifies operational category context; authority requires explicit boundaries.
ENFORCEMENT: Future workflows must validate authorization separately from role.

RULE_TYPE: INVARIANT
RULE_ID: SUPERSESSION_NOT_INVALIDATION
APPLIES_TO:
- SUPERSESSION
- INVALIDATION
STATEMENT: Supersession and invalidation must remain separate lifecycle conditions.
RATIONALE: Replacement for current-truth purposes is not the same as loss of validity.
ENFORCEMENT: Future lifecycle and correction workflows must preserve explicit distinction.

RULE_TYPE: INVARIANT
RULE_ID: RESTORATION_NOT_ROLLBACK
APPLIES_TO:
- RESTORATION
- CORRECTION_AND_REPLACEMENT
STATEMENT: Restoration must not be interpreted as rollback, erasure of intervening lineage, cancellation of prior correction events, or deletion of operational history.
RATIONALE: Restored state can re-enter valid use while correction lineage remains true.
ENFORCEMENT: Future restoration workflows must preserve lifecycle continuity.

RULE_TYPE: INVARIANT
RULE_ID: RECALCULATION_NOT_RECONCILIATION
APPLIES_TO:
- RECALCULATION
- RECONCILIATION
STATEMENT: Recalculation and reconciliation must not be treated as equivalent.
RATIONALE: Recalculation recomputes derived outputs; reconciliation aligns downstream outputs to currently approved operational state and may include more than recalculation.
ENFORCEMENT: Future synchronization and correction workflows must identify whether recalculation alone satisfies reconciliation needs.

RULE_TYPE: INVARIANT
RULE_ID: PROPAGATION_NOT_AUTHORITY_TRANSFER
APPLIES_TO:
- PROPAGATION
- OPERATIONAL_AUTHORITY
STATEMENT: Propagation must not be interpreted as authority transfer.
RATIONALE: Moving state downstream does not grant downstream consumers authority over that state.
ENFORCEMENT: Authority transfer requires explicit authority boundaries.

RULE_TYPE: INVARIANT
RULE_ID: COMPUTATIONAL_AUTHORITY_NOT_SOURCE_AUTHORITY
APPLIES_TO:
- COMPUTATIONAL_AUTHORITY
- OPERATIONAL_SOURCE_OF_TRUTH
STATEMENT: Computational authority over derived meaning must not be interpreted as upstream operational source-of-truth authority.
RATIONALE: Derived ownership and source ownership are separate operational concerns.
ENFORCEMENT: Future derived outputs must preserve upstream source authority boundaries.

RULE_TYPE: INVARIANT
RULE_ID: EXCEPTION_NOT_BASELINE_BEHAVIOR
APPLIES_TO:
- OPERATIONAL_EXCEPTION
- OPERATIONAL_OVERRIDE
STATEMENT: Operational exceptions and overrides must not be interpreted as baseline workflow behavior.
RATIONALE: Exceptional governance carries different operational assumptions and risk.
ENFORCEMENT: Ordinary governance remains controlled by owning contracts unless explicitly superseded.

---

SECTION_ID: AI_INTERPRETATION_CONSTRAINTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AI_RETRIEVAL_STABILITY
- SEMANTIC_DRIFT_PREVENTION

AI_RULE:
When terms appear similar, AI systems must preserve the strictest semantic distinction unless an ACTIVE owning source explicitly declares equivalence.

AI_RULE:
AI systems must not infer operational authority from visibility, display, role, route access, button visibility, payload access, export existence, synchronization, or implementation convenience.

AI_RULE:
AI systems must distinguish runtime operational source-of-truth from repository doctrine source-of-truth.

AI_RULE:
AI systems must not treat terms in this vocabulary as implementation names, schema fields, enum values, UI labels, or code identifiers.

AI_RULE:
AI systems must route behavior questions to owning APP contracts after using this vocabulary to clarify meaning.

RULE_TYPE: REQUIREMENT
RULE_ID: AI_MUST_PRESERVE_FORBIDDEN_EQUIVALENCE_RULES
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DOCUMENT_WORK
- ARCHITECTURE_INTERPRETATION
STATEMENT: AI systems must preserve forbidden-equivalence rules when interpreting or drafting ZPE source documents.
RATIONALE: Semantic collapse is a primary source of architecture drift.
ENFORCEMENT: Any source response that treats forbidden-equivalent terms as interchangeable must be corrected.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- OPERATIONAL_STATE_VOCABULARY
- OPERATIONAL_AUTHORITY_VOCABULARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines operational state vocabulary without replacing APP behavior contracts.
- The document defines operational authority vocabulary without replacing APP authorization contracts.
- The document separates visible state from official state.
- The document separates official state from finalized state.
- The document separates stale state from invalid state.
- The document separates export-safe state from export existence.
- The document separates runtime operational source-of-truth from repository source-of-truth.
- The document separates visibility authorization from action authorization.
- The document separates role from permission.
- The document separates mutation authority from workflow execution authority.
- The document separates supersession from invalidation.
- The document separates restoration from rollback.
- The document separates recalculation from reconciliation.
- The document separates propagation from authority transfer.
- The document separates computational authority from source authority.
- The document separates exceptions and overrides from baseline governance.
- The document prevents vocabulary terms from becoming implementation schema.
- The document supports future AI sessions without requiring conversational memory.
- The document does not authorize implementation planning or execution.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to preserve operational state and authority distinctions across ZPE source documents without collapsing officiality, freshness, visibility, validity, synchronization, computation, authorization, correction, or exception governance into ambiguous interchangeable terms.

---

SECTION_ID: FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SEMANTIC_STABILITY
- AI_ALIGNMENT
- DRIFT_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: OPERATIONAL_TERMS_MUST_NOT_COLLAPSE
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- AI_RESPONSES
- ARCHITECTURE_INTERPRETATION
STATEMENT: Operational state and authority terms must remain semantically distinct unless an ACTIVE owning source explicitly declares bounded equivalence.
RATIONALE: Zimmerman Performance Engine depends on precise separation between display, truth, authority, lifecycle, synchronization, computation, correction, and exception governance.
ENFORCEMENT: Treat semantic collapse as architecture drift requiring correction.

RULE_TYPE: INVARIANT
RULE_ID: VOCABULARY_PROTECTS_VISION_NOT_IMPLEMENTATION
APPLIES_TO:
- VOCABULARY_DOCUMENTS
- SOURCE_DOCUMENT_WORK
STATEMENT: This vocabulary protects the Zimmerman Performance Engine architecture vision by stabilizing meaning; it does not define implementation mechanics.
RATIONALE: Semantic stability enables future implementation without smuggling implementation decisions into doctrine.
ENFORCEMENT: Implementation work requires separate explicit approval and owning implementation source.