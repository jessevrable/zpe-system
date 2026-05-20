DOC_ID: ZPE-COMP-001
DOC_TITLE: Derived State and Computational Authority Topology Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-20
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- DERIVED_STATE_AUTHORITY
- COMPUTATIONAL_AUTHORITY
- CANONICAL_CALCULATION_BOUNDARIES
- AUTHORITATIVE_DERIVATION_SEMANTICS
- DERIVATIVE_OWNERSHIP
- AUTHORITATIVE_DERIVATION_DEPENDENCY_SEMANTICS
- AUTHORITATIVE_AGGREGATION_SEMANTICS
- CALCULATION_AUTHORITY_ISOLATION
- DERIVED_STATE_INVALIDATION_AUTHORITY
- SHARED_COMPUTATION_REUSE

OWNS:
- DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_PURPOSE
- CORE_COMPUTATIONAL_AUTHORITY_DEFINITIONS
- COMPUTATIONAL_AUTHORITY_DOCTRINE
- SOURCE_AUTHORITY_VS_DERIVATIVE_AUTHORITY_RULES
- CANONICAL_CALCULATION_OWNERSHIP_RULES
- AUTHORITATIVE_COMPUTATION_DOMAIN_RULES
- DERIVED_STATE_OWNERSHIP_RULES
- SHARED_DERIVED_OUTPUT_RULES
- DUPLICATED_CALCULATION_PREVENTION_RULES
- CALCULATION_AUTHORITY_ISOLATION_RULES
- DERIVATIVE_TRUST_PROPAGATION_RULES
- DERIVED_STATE_INVALIDATION_AUTHORITY_RULES
- AUTHORITATIVE_AGGREGATION_RULES
- AUTHORITATIVE_DERIVATION_TOPOLOGY_DETERMINISM_RULES
- COMPUTATIONAL_AUTHORITY_ANTI_PATTERNS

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
- OPERATIONAL_TRUTH_SEMANTICS
- FRESHNESS_SEMANTICS
- OFFICIALITY_SEMANTICS
- SYNCHRONIZATION_TOPOLOGY
- PROPAGATION_TOPOLOGY
- RECALCULATION_TOPOLOGY
- QUEUE_IMPLEMENTATION
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- PAYLOAD_SCHEMA
- EXPORT_FORMATS
- COMPONENT_DESIGN
- UI_LAYOUT
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
- FORMULA_IMPLEMENTATION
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
- ZPE-COMP-000
- ZPE-APP-001
- ZPE-APP-002
- ZPE-ACTIVITY-001
- ZPE-TRUTH-001
- ZPE-SYNC-001

RELATED_DOCS:
- README.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md

SUPERSEDES:
- ZPE-APP-014

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- DERIVED_STATE
- COMPUTATIONAL_AUTHORITY
- AUTHORITATIVE_DERIVATION
- CANONICAL_CALCULATIONS
- DERIVATIVE_OWNERSHIP
- AGGREGATION_AUTHORITY
- AUTHORITATIVE_DERIVATION_TOPOLOGY
- CALCULATION_REUSE
- DETERMINISTIC_DERIVATION
- OPERATIONAL_AUTHORITY
- RETRIEVAL_FIRST
- COMPUTATION_DOMAIN

---

SECTION_ID: DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- DERIVED_STATE_AUTHORITY
- COMPUTATIONAL_AUTHORITY
- AUTHORITATIVE_DERIVATION_SEMANTICS

STATEMENT:
ZPE-COMP-001 defines the canonical authority semantics governing derived operational state, authoritative computation ownership, derivative calculation boundaries, canonical derivation responsibility, and authoritative derivation dependency behavior within the Zimmerman Performance Engine before implementation work begins.

GOALS:
- DEFINE_DERIVED_STATE_AUTHORITY
- DEFINE_COMPUTATIONAL_AUTHORITY_BOUNDARIES
- DEFINE_CANONICAL_CALCULATION_OWNERSHIP
- DEFINE_DERIVATIVE_OWNERSHIP_RULES
- DEFINE_AUTHORITATIVE_AGGREGATION_SEMANTICS
- DEFINE_SHARED_COMPUTATION_REUSE
- PREVENT_DUPLICATED_CALCULATION_DRIFT
- PREVENT_HIDDEN_CALCULATION_AUTHORITY_TRANSFER
- PREVENT_COMPETING_DERIVATIVE_TRUTH
- PREVENT_NON_DETERMINISTIC_DERIVATION
- PREVENT_COMPUTATIONAL_SCOPE_EXPANSION

NON_GOALS:
- DEFINE_FORMULAS
- DEFINE_METRIC_MEANINGS
- DEFINE_QUEUE_IMPLEMENTATION
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_IMPLEMENTATION
- DEFINE_BACKEND_IMPLEMENTATION
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_EXPORT_FORMATS
- DEFINE_COMPONENT_DESIGN
- DEFINE_SYNCHRONIZATION_TOPOLOGY
- DEFINE_PROPAGATION_TOPOLOGY
- DEFINE_RECALCULATION_TOPOLOGY
- DEFINE_WORKFLOW_GRAPH_GRAMMAR
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines authoritative computational ownership semantics.

CORE_BOUNDARY:
This document does not define implementation mechanics.

CORE_BOUNDARY:
This document does not redefine operational truth semantics owned by ZPE-TRUTH-001.

CORE_BOUNDARY:
This document does not redefine synchronization, propagation, or recalculation topology owned by ZPE-SYNC-001.

CORE_BOUNDARY:
This document does not redefine workflow graph grammar owned by ZPE-GRAPH-1.

---

SECTION_ID: CORE_COMPUTATIONAL_AUTHORITY_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- DERIVED_STATE_AUTHORITY
- COMPUTATIONAL_AUTHORITY
- AUTHORITATIVE_DERIVATION_SEMANTICS

COMPUTATION_DEF:
DERIVED_OPERATIONAL_STATE = Runtime state produced through computational transformation, aggregation, interpretation, summarization, projection, or derivation from upstream operational state.

COMPUTATION_DEF:
COMPUTATIONAL_AUTHORITY = The bounded operational ownership responsible for producing, defining, validating, and maintaining canonical derived state for a defined scope.

COMPUTATION_DEF:
CANONICAL_CALCULATION = The authoritative derivation path approved as the operational source for a bounded derived result.

COMPUTATION_DEF:
AUTHORITATIVE_COMPUTATION_DOMAIN = The bounded operational scope whose authoritative derivative outputs are owned by a defined computational authority.

COMPUTATION_DEF:
DERIVATIVE_OWNERSHIP = The bounded responsibility for producing and maintaining authoritative derived operational outputs.

COMPUTATION_DEF:
DERIVATIVE_DEPENDENCY = A computational relationship where one derived output depends on upstream authoritative or derivative state.

COMPUTATION_DEF:
AUTHORITATIVE_AGGREGATION = A canonical derived operational output whose authority depends on approved aggregation semantics for a bounded operational scope.

COMPUTATION_DEF:
SHARED_DERIVED_OUTPUT = Derived operational state consumed across multiple operational consumers, views, workflows, payloads, or exports.

COMPUTATION_DEF:
COMPUTATIONAL_REUSE = Reuse of a canonical derived result instead of recomputing equivalent operational meaning independently.

COMPUTATION_DEF:
EQUIVALENT_OPERATIONAL_MEANING = Multiple derived outputs, calculations, views, aggregations, or operational consumers representing the same bounded authoritative business interpretation.

COMPUTATION_DEF:
COMPETING_DERIVATIVE_AUTHORITY = Multiple independent computational paths attempting to own the same bounded operational meaning simultaneously.

COMPUTATION_DEF:
CALCULATION_AUTHORITY_ISOLATION = The bounded separation preventing unrelated computational domains from redefining or overriding canonical derivative ownership.

COMPUTATION_DEF:
DERIVATIVE_INVALIDATION = Loss of operational trust validity for previously authoritative derived state due to upstream authoritative mutation, dependency invalidation, correction workflows, or authoritative recalculation events.

COMPUTATION_DEF:
DERIVATION_DETERMINISM = The operational property where equivalent authoritative inputs and dependency conditions produce semantically consistent canonical derivative outputs.

COMPUTATION_DEF:
AUTHORITATIVE_DERIVATION_CHAIN = A bounded computational dependency hierarchy connecting upstream authoritative state to downstream authoritative derivatives through canonical derivation relationships.

---

SECTION_ID: COMPUTATIONAL_AUTHORITY_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- COMPUTATIONAL_AUTHORITY
- DERIVED_STATE_AUTHORITY
- CANONICAL_CALCULATION_BOUNDARIES

DOCTRINE:
Derived operational state requires bounded computational authority ownership.

DOCTRINE:
Computational authority is separate from synchronization responsibility.

DOCTRINE:
Computational authority is separate from visibility.

DOCTRINE:
Computational authority is separate from storage location.

DOCTRINE:
Consuming authoritative state does not automatically grant authority to recompute equivalent operational meaning independently.

DOCTRINE:
Canonical derivation paths must remain explicit.

DOCTRINE:
Equivalent operational meaning must not be independently recomputed through competing authority paths by default.

DOCTRINE:
Shared operational outputs should prefer canonical derivative reuse over duplicated calculation logic.

DOCTRINE:
Computational ownership must remain deterministic and bounded.

RULE_TYPE: INVARIANT
RULE_ID: COMPUTATIONAL_AUTHORITY_MUST_BE_EXPLICIT
APPLIES_TO:
- COMPUTATIONAL_AUTHORITY
- DERIVED_OPERATIONAL_STATE
STATEMENT: Derived operational state must identify bounded computational authority ownership explicitly.
RATIONALE: Hidden derivative ownership creates operational ambiguity and competing truth behavior.
ENFORCEMENT: Future workflows and shared outputs must identify authoritative computational ownership for authoritative derivatives.

---

SECTION_ID: SOURCE_AUTHORITY_VS_DERIVATIVE_AUTHORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPUTATIONAL_AUTHORITY
- DERIVATIVE_OWNERSHIP

AUTHORITY_RULE:
Source operational authority and derivative computational authority are separate operational concepts.

AUTHORITY_RULE:
Authoritative source ownership does not automatically imply ownership of all downstream derivatives.

AUTHORITY_RULE:
Derivative authority must remain bounded to explicitly approved operational meaning.

AUTHORITY_RULE:
Derived operational outputs may become authoritative for bounded operational scopes without replacing upstream source authority.

RULE_TYPE: INVARIANT
RULE_ID: DERIVATIVE_AUTHORITY_DOES_NOT_REPLACE_SOURCE_AUTHORITY
APPLIES_TO:
- COMPUTATIONAL_AUTHORITY
- DERIVATIVE_OWNERSHIP
STATEMENT: Authoritative derivative ownership must not silently replace upstream authoritative source ownership.
RATIONALE: Upstream operational truth and downstream computational ownership are separate operational concerns.
ENFORCEMENT: Future workflows and shared outputs must preserve explicit distinction between source authority and derivative authority.

RULE_TYPE: INVARIANT
RULE_ID: CONSUMPTION_NOT_EQUAL_DERIVATIVE_OWNERSHIP
APPLIES_TO:
- SHARED_DERIVED_OUTPUT
- COMPUTATIONAL_AUTHORITY
STATEMENT: Consuming authoritative derived state does not automatically grant authority to redefine or independently own equivalent derivative meaning.
RATIONALE: Consumption and authoritative derivation ownership are separate operational relationships.
ENFORCEMENT: Shared consumers must preserve canonical derivative ownership boundaries.

---

SECTION_ID: CANONICAL_CALCULATION_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CANONICAL_CALCULATION_BOUNDARIES
- COMPUTATIONAL_AUTHORITY

CANONICAL_RULE:
Equivalent operational meaning should map to one canonical calculation authority path unless a future ACTIVE source explicitly defines bounded multi-authority semantics.

CANONICAL_RULE:
Canonical calculations must remain semantically identifiable.

CANONICAL_RULE:
Canonical calculations must remain reusable across downstream consumers.

CANONICAL_RULE:
Canonical calculations must not depend on view-specific interpretation drift.

RULE_TYPE: INVARIANT
RULE_ID: CANONICAL_CALCULATION_REQUIRED_FOR_SHARED_OPERATIONAL_MEANING
APPLIES_TO:
- CANONICAL_CALCULATION
- SHARED_DERIVED_OUTPUT
- EQUIVALENT_OPERATIONAL_MEANING
STATEMENT: Shared operational meaning must not rely on competing independent calculation authority paths by default.
RATIONALE: Multiple independent derivations of equivalent meaning create trust drift and reconciliation instability.
ENFORCEMENT: Future workflows and shared outputs must identify canonical derivative ownership for shared operational meaning.

RULE_TYPE: INVARIANT
RULE_ID: VIEW_SPECIFIC_RECALCULATION_PROHIBITED_BY_DEFAULT
APPLIES_TO:
- CANONICAL_CALCULATION
- SHARED_DERIVED_OUTPUT
- EQUIVALENT_OPERATIONAL_MEANING
STATEMENT: Independent view-specific recomputation of equivalent authoritative operational meaning is prohibited by default.
RATIONALE: Independent recalculation creates conflicting derivative truth behavior.
ENFORCEMENT: Shared operational views should consume canonical derivative outputs rather than independently recreating equivalent operational meaning.

---

SECTION_ID: AUTHORITATIVE_COMPUTATION_DOMAIN_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITATIVE_COMPUTATION_DOMAIN
- COMPUTATIONAL_AUTHORITY

DOMAIN_RULE:
Computational authority must remain bounded to explicit operational domains.

DOMAIN_RULE:
Different authoritative computation domains may exist simultaneously.

DOMAIN_RULE:
Computation domains must preserve explicit scope boundaries.

DOMAIN_RULE:
Unrelated computation domains must not silently inherit derivative ownership responsibilities.

RULE_TYPE: INVARIANT
RULE_ID: COMPUTATIONAL_DOMAINS_MUST_REMAIN_BOUNDED
APPLIES_TO:
- AUTHORITATIVE_COMPUTATION_DOMAIN
- COMPUTATIONAL_AUTHORITY
STATEMENT: Computational authority must remain bounded to explicitly defined operational domains.
RATIONALE: Unbounded derivative ownership creates operational ambiguity and authority drift.
ENFORCEMENT: Future workflows must define computational authority scope explicitly.

RULE_TYPE: INVARIANT
RULE_ID: UNRELATED_DOMAINS_MUST_NOT_INHERIT_COMPUTATIONAL_AUTHORITY
APPLIES_TO:
- AUTHORITATIVE_COMPUTATION_DOMAIN
- CALCULATION_AUTHORITY_ISOLATION
STATEMENT: Unrelated operational domains must not inherit derivative ownership responsibilities without explicit authoritative dependency relationships.
RATIONALE: Implicit authority inheritance creates hidden computational coupling.
ENFORCEMENT: Future workflows must identify cross-domain derivative authority explicitly.

---

SECTION_ID: DERIVED_STATE_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVATIVE_OWNERSHIP
- DERIVED_STATE_AUTHORITY

OWNERSHIP_RULE:
Authoritative derived outputs must identify their owning computational authority.

OWNERSHIP_RULE:
Derivative ownership must remain deterministic.

OWNERSHIP_RULE:
Derivative ownership must remain traceable through authoritative derivation chains.

OWNERSHIP_RULE:
Derivative ownership may depend on upstream authoritative or derivative state without inheriting all upstream authority responsibilities.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITATIVE_DERIVATIVES_REQUIRE_EXPLICIT_OWNERSHIP
APPLIES_TO:
- DERIVED_OPERATIONAL_STATE
- DERIVATIVE_OWNERSHIP
STATEMENT: Authoritative derived operational state must identify explicit derivative ownership boundaries.
RATIONALE: Anonymous derivative authority creates operational trust ambiguity.
ENFORCEMENT: Future workflows and shared outputs must identify authoritative derivative ownership explicitly.

RULE_TYPE: INVARIANT
RULE_ID: DERIVATIVE_OWNERSHIP_MUST_BE_DIRECTIONAL
APPLIES_TO:
- AUTHORITATIVE_DERIVATION_CHAIN
- DERIVATIVE_DEPENDENCY
STATEMENT: Derivative ownership relationships must preserve explicit directional derivation semantics.
RATIONALE: Non-directional derivative ownership creates ambiguous recalculation and authority behavior.
ENFORCEMENT: Future workflows must preserve directional authoritative derivation chains.

---

SECTION_ID: SHARED_DERIVED_OUTPUT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SHARED_COMPUTATION_REUSE
- SHARED_DERIVED_OUTPUT

SHARED_RULE:
Shared operational outputs should consume canonical derived outputs whenever operational meaning is equivalent.

SHARED_RULE:
Shared derivative reuse does not transfer derivative ownership to consuming outputs.

SHARED_RULE:
Shared outputs may present derived state differently without redefining derivative ownership.

RULE_TYPE: INVARIANT
RULE_ID: SHARED_DERIVATIVES_SHOULD_REUSE_CANONICAL_OUTPUTS
APPLIES_TO:
- SHARED_DERIVED_OUTPUT
- COMPUTATIONAL_REUSE
- EQUIVALENT_OPERATIONAL_MEANING
STATEMENT: Shared operational consumers should reuse canonical derivative outputs instead of independently recomputing equivalent operational meaning whenever practical.
RATIONALE: Canonical reuse reduces conflicting operational interpretation and derivative drift.
ENFORCEMENT: Future shared-output workflows should preserve canonical derivative reuse boundaries.

RULE_TYPE: INVARIANT
RULE_ID: PRESENTATION_NOT_EQUAL_COMPUTATIONAL_OWNERSHIP
APPLIES_TO:
- SHARED_DERIVED_OUTPUT
- COMPUTATIONAL_AUTHORITY
STATEMENT: Presenting derived operational state does not grant computational ownership over that derived state.
RATIONALE: Presentation and derivative ownership are separate operational concerns.
ENFORCEMENT: Shared consumers must preserve upstream computational authority boundaries.

---

SECTION_ID: DUPLICATED_CALCULATION_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CANONICAL_CALCULATION_BOUNDARIES
- SHARED_COMPUTATION_REUSE

DUPLICATION_RULE:
Equivalent operational meaning must not be independently recalculated through competing authority paths by default.

DUPLICATION_RULE:
Independent duplicated derivation creates operational reconciliation risk.

DUPLICATION_RULE:
Calculation duplication prevention applies to operational meaning, not implementation reuse mechanics.

RULE_TYPE: INVARIANT
RULE_ID: COMPETING_DERIVATIVE_AUTHORITY_PROHIBITED_BY_DEFAULT
APPLIES_TO:
- COMPETING_DERIVATIVE_AUTHORITY
- CANONICAL_CALCULATION
- EQUIVALENT_OPERATIONAL_MEANING
STATEMENT: Multiple independent authoritative calculation paths for equivalent bounded operational meaning are prohibited by default.
RATIONALE: Competing derivative authority creates inconsistent operational truth interpretation.
ENFORCEMENT: Future workflows must identify canonical calculation ownership for authoritative derivatives.

RULE_TYPE: INVARIANT
RULE_ID: EQUIVALENT_OPERATIONAL_MEANING_REQUIRES_CANONICAL_AUTHORITY
APPLIES_TO:
- CANONICAL_CALCULATION
- COMPUTATIONAL_AUTHORITY
- EQUIVALENT_OPERATIONAL_MEANING
STATEMENT: Equivalent operational meaning must resolve through canonical computational authority boundaries.
RATIONALE: Equivalent meaning with divergent ownership creates operational ambiguity.
ENFORCEMENT: Future workflows must not create duplicate derivative ownership implicitly.

---

SECTION_ID: CALCULATION_AUTHORITY_ISOLATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CALCULATION_AUTHORITY_ISOLATION
- AUTHORITATIVE_COMPUTATION_DOMAIN

ISOLATION_RULE:
Computational authority must remain isolated from unrelated operational domains unless explicit dependency relationships exist.

ISOLATION_RULE:
Computational ownership must not expand through implementation convenience.

ISOLATION_RULE:
Derivative authority override behavior must remain explicit and bounded.

RULE_TYPE: INVARIANT
RULE_ID: COMPUTATIONAL_AUTHORITY_ISOLATION_REQUIRED
APPLIES_TO:
- CALCULATION_AUTHORITY_ISOLATION
- COMPUTATIONAL_AUTHORITY
STATEMENT: Computational authority boundaries must remain explicitly isolated from unrelated operational domains.
RATIONALE: Hidden derivative coupling creates authority instability and computational drift.
ENFORCEMENT: Future workflows must preserve bounded derivative ownership isolation.

RULE_TYPE: INVARIANT
RULE_ID: COMPUTATIONAL_OVERRIDE_REQUIRES_EXPLICIT_BOUNDARY
APPLIES_TO:
- COMPUTATIONAL_AUTHORITY
- DERIVATIVE_OWNERSHIP
STATEMENT: One computational domain must not silently override another domain's canonical derivative ownership.
RATIONALE: Silent override behavior creates non-deterministic operational interpretation.
ENFORCEMENT: Future workflows must define explicit override semantics where override behavior is permitted.

---

SECTION_ID: DERIVATIVE_TRUST_PROPAGATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVATIVE_OWNERSHIP
- AUTHORITATIVE_DERIVATION_SEMANTICS

TRUST_RULE:
Derivative operational trust depends on upstream authoritative dependency trust.

TRUST_RULE:
Derivative trust propagation does not automatically transfer upstream authority ownership.

TRUST_RULE:
Derived operational trust may become invalidated through upstream authoritative invalidation events.

RULE_TYPE: INVARIANT
RULE_ID: DERIVATIVE_TRUST_DEPENDS_ON_UPSTREAM_AUTHORITY
APPLIES_TO:
- DERIVED_OPERATIONAL_STATE
- AUTHORITATIVE_DERIVATION_CHAIN
STATEMENT: Derived operational trust validity depends on upstream authoritative dependency validity.
RATIONALE: Derived outputs inherit dependency reliance even when derivative ownership remains bounded separately.
ENFORCEMENT: Future workflows must preserve explicit authoritative derivation dependency relationships.

RULE_TYPE: INVARIANT
RULE_ID: TRUST_PROPAGATION_NOT_EQUAL_AUTHORITY_TRANSFER
APPLIES_TO:
- DERIVED_OPERATIONAL_STATE
- COMPUTATIONAL_AUTHORITY
STATEMENT: Dependency trust propagation must not be interpreted as derivative authority transfer.
RATIONALE: Dependency reliance and ownership authority are separate operational concepts.
ENFORCEMENT: Future workflows must preserve explicit computational ownership boundaries.

---

SECTION_ID: DERIVED_STATE_INVALIDATION_AUTHORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVATIVE_INVALIDATION
- DERIVATIVE_OWNERSHIP

INVALIDATION_RULE:
Derived operational state may become invalidated through upstream authoritative mutation, correction workflows, dependency invalidation, or authoritative recalculation events.

INVALIDATION_RULE:
Derivative invalidation scope must remain dependency-bounded.

INVALIDATION_RULE:
Derivative invalidation does not automatically invalidate upstream authoritative source truth.

RULE_TYPE: INVARIANT
RULE_ID: DERIVATIVE_INVALIDATION_MUST_REMAIN_DEPENDENCY_SCOPED
APPLIES_TO:
- DERIVATIVE_INVALIDATION
- AUTHORITATIVE_DERIVATION_CHAIN
STATEMENT: Derived-state invalidation must remain bounded to dependency-relevant authoritative derivation scopes.
RATIONALE: Unbounded invalidation creates computational instability and unnecessary recalculation expansion.
ENFORCEMENT: Future workflows must preserve dependency-scoped invalidation semantics.

RULE_TYPE: INVARIANT
RULE_ID: INVALIDATED_DERIVATIVES_MUST_NOT_REMAIN_AUTHORITATIVE
APPLIES_TO:
- DERIVATIVE_INVALIDATION
- DERIVED_OPERATIONAL_STATE
STATEMENT: Invalidated derived operational state must not continue representing authoritative derivative truth for the invalidated scope.
RATIONALE: Invalidated derivatives no longer satisfy trustworthy operational derivation semantics.
ENFORCEMENT: Future workflows and shared outputs must distinguish invalidated derivatives from authoritative derivatives.

---

SECTION_ID: AUTHORITATIVE_AGGREGATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITATIVE_AGGREGATION
- COMPUTATIONAL_AUTHORITY

AGGREGATION_RULE:
Aggregated operational outputs may become authoritative derivatives for bounded operational scopes.

AGGREGATION_RULE:
Authoritative aggregation ownership must remain explicit.

AGGREGATION_RULE:
Aggregation consumers must not independently redefine equivalent authoritative aggregation meaning by default.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITATIVE_AGGREGATIONS_REQUIRE_EXPLICIT_OWNERSHIP
APPLIES_TO:
- AUTHORITATIVE_AGGREGATION
- COMPUTATIONAL_AUTHORITY
STATEMENT: Authoritative aggregated operational outputs must identify explicit derivative ownership boundaries.
RATIONALE: Aggregated operational truth affects broad shared interpretation and requires bounded authority.
ENFORCEMENT: Future workflows and shared outputs must identify authoritative aggregation ownership explicitly.

RULE_TYPE: INVARIANT
RULE_ID: AGGREGATION_RECOMPUTATION_NOT_IMPLICITLY_ALLOWED
APPLIES_TO:
- AUTHORITATIVE_AGGREGATION
- SHARED_DERIVED_OUTPUT
- EQUIVALENT_OPERATIONAL_MEANING
STATEMENT: Shared operational consumers must not independently recompute equivalent authoritative aggregation meaning by default.
RATIONALE: Independent aggregation paths create conflicting operational interpretation.
ENFORCEMENT: Shared outputs should consume canonical authoritative aggregation outputs.

---

SECTION_ID: AUTHORITATIVE_DERIVATION_TOPOLOGY_DETERMINISM_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DERIVATION_DETERMINISM
- AUTHORITATIVE_DERIVATION_SEMANTICS

DETERMINISM_RULE:
Equivalent authoritative dependency conditions should produce semantically consistent canonical derivative outputs.

DETERMINISM_RULE:
Authoritative derivation topology must preserve explicit dependency traversal semantics.

DETERMINISM_RULE:
Non-deterministic derivative authority behavior is prohibited unless a future ACTIVE source explicitly defines bounded exception semantics.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITATIVE_DERIVATION_TOPOLOGY_MUST_REMAIN_DETERMINISTIC
APPLIES_TO:
- DERIVATION_DETERMINISM
- AUTHORITATIVE_DERIVATION_CHAIN
STATEMENT: Authoritative derivation behavior must remain semantically deterministic for equivalent bounded operational conditions.
RATIONALE: Non-deterministic derivation behavior damages operational trust and reconciliation integrity.
ENFORCEMENT: Future workflows must preserve deterministic derivative ownership semantics.

RULE_TYPE: INVARIANT
RULE_ID: DERIVATION_PATHS_MUST_REMAIN_EXPLICIT
APPLIES_TO:
- AUTHORITATIVE_DERIVATION_CHAIN
- DERIVATIVE_DEPENDENCY
STATEMENT: Canonical derivation paths must remain explicit, directional, and semantically traversable.
RATIONALE: Hidden derivation behavior creates computational ambiguity and trust drift.
ENFORCEMENT: Future workflows and shared outputs must preserve explicit derivation dependency semantics.

RULE_TYPE: INVARIANT
RULE_ID: DERIVATION_TOPOLOGY_NOT_SYNCHRONIZATION_TOPOLOGY
APPLIES_TO:
- AUTHORITATIVE_DERIVATION_CHAIN
- COMPUTATIONAL_AUTHORITY
STATEMENT: Authoritative derivation relationships and synchronization propagation relationships are separate operational concerns and must not be treated as interchangeable topology ownership domains.
RATIONALE: Derivation authority determines who owns canonical computational meaning, while synchronization topology determines how operational state propagates across consumers and refresh domains.
ENFORCEMENT: Future workflows and systems must preserve explicit separation between derivation authority semantics and synchronization propagation semantics.

---

SECTION_ID: COMPUTATIONAL_AUTHORITY_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- COMPUTATIONAL_AUTHORITY
- DRIFT_CONTROL

ANTI_PATTERN:
Allowing multiple independent authoritative calculations for equivalent operational meaning.

ANTI_PATTERN:
Allowing shared outputs to independently redefine authoritative derivatives.

ANTI_PATTERN:
Treating presentation logic as computational authority ownership.

ANTI_PATTERN:
Allowing derivative authority inheritance implicitly.

ANTI_PATTERN:
Allowing unrelated domains to inherit derivative ownership responsibilities.

ANTI_PATTERN:
Allowing implementation convenience to redefine computational boundaries.

ANTI_PATTERN:
Allowing hidden derivative override behavior.

ANTI_PATTERN:
Allowing circular authoritative derivation ownership implicitly.

ANTI_PATTERN:
Treating synchronized visibility as computational authority.

ANTI_PATTERN:
Allowing non-deterministic derivative ownership semantics.

RULE_TYPE: ANTI_PATTERN
RULE_ID: DUPLICATED_OPERATIONAL_MEANING_AUTHORITY
APPLIES_TO:
- COMPETING_DERIVATIVE_AUTHORITY
- SHARED_DERIVED_OUTPUT
- EQUIVALENT_OPERATIONAL_MEANING
STATEMENT: Independent authoritative recomputation of equivalent operational meaning across multiple consumers is prohibited by default.
RATIONALE: Competing derivative authority creates operational inconsistency and reconciliation instability.
ENFORCEMENT: Future workflows must preserve canonical derivative ownership boundaries.

RULE_TYPE: ANTI_PATTERN
RULE_ID: IMPLEMENTATION_CONVENIENCE_AUTHORITY_DRIFT
APPLIES_TO:
- COMPUTATIONAL_AUTHORITY
- AUTHORITATIVE_COMPUTATION_DOMAIN
STATEMENT: Computational authority boundaries must not expand or shift implicitly through implementation convenience.
RATIONALE: Convenience-driven authority drift creates hidden operational coupling.
ENFORCEMENT: Future workflows and implementations must preserve explicit computational ownership boundaries.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- DERIVED_STATE_AUTHORITY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines derived operational state semantics.
- The document defines computational authority semantics.
- The document defines canonical calculation ownership semantics.
- The document defines equivalent operational meaning.
- The document defines derivative ownership semantics.
- The document defines authoritative aggregation semantics.
- The document defines shared computation reuse semantics.
- The document defines computational authority isolation semantics.
- The document defines derivative invalidation authority semantics.
- The document defines deterministic derivation semantics.
- The document separates derivation topology from synchronization topology.
- The document prevents competing derivative authority drift.
- The document prevents duplicated calculation drift.
- The document prevents hidden authority inheritance drift.
- The document prevents view-specific authoritative recomputation drift.
- The document prevents implementation-convenience authority drift.
- The document does not define formulas.
- The document does not define metric meaning.
- The document does not define synchronization topology.
- The document does not define propagation topology.
- The document does not define recalculation topology.
- The document does not define queue implementation.
- The document does not define Firestore schema.
- The document does not define frontend implementation.
- The document does not redefine operational truth semantics.
- The document does not redefine propagation topology semantics.
- The document does not redefine graph grammar.
- The document does not authorize implementation planning or execution.
- The document aligns with ZPE-GRAPH-1, ZPE-ACTIVITY-001, ZPE-TRUTH-001, and ZPE-SYNC-001.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can determine who owns authoritative derivation responsibility for bounded operational meaning, how canonical calculations remain deterministic and reusable, how derivative ownership remains isolated and explicit, and how shared operational consumers avoid competing derivative authority without relying on implementation assumptions or conversational memory.

---

SECTION_ID: COMPUTATION_OPTION_B_MIGRATION_TRACE
SECTION_TYPE: MIGRATION
SECTION_SCOPE:
- OPTION_B_MIGRATION_TRACE
- COMPUTATION_DOMAIN_MIGRATION_ROUTING

MIGRATION_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-014
OLD_PATH: app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
NEW_DOC_ID: ZPE-COMP-001
NEW_PATH: 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
MIGRATION_STATUS: MIGRATED_CURRENT

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- COMPUTATIONAL_AUTHORITY
- DERIVED_STATE_AUTHORITY
- CANONICAL_CALCULATION_BOUNDARIES

RULE_TYPE: INVARIANT
RULE_ID: CANONICAL_DERIVATIVE_AUTHORITY_MUST_REMAIN_EXPLICIT
APPLIES_TO:
- COMPUTATIONAL_AUTHORITY
- DERIVED_OPERATIONAL_STATE
- SHARED_DERIVED_OUTPUT
- AUTHORITATIVE_AGGREGATION
STATEMENT: Canonical derivative ownership, authoritative aggregation responsibility, computational authority boundaries, derivation dependency semantics, and shared operational calculation reuse behavior must remain explicit, bounded, deterministic, and semantically identifiable rather than implied through duplicated implementation logic, synchronized visibility, payload coincidence, presentation behavior, convenience-driven recalculation, or conversational assumptions.
RATIONALE: Durable operational trust and computational consistency require explicit canonical derivation ownership semantics.
ENFORCEMENT: Future workflows, shared outputs, derivative systems, aggregation systems, synchronization systems, and operational consumers must preserve explicit computational authority boundaries and canonical derivation semantics.
