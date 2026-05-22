DOC_ID: ZPE-VOCAB-1
DOC_TITLE: Canonical Architecture Vocabulary
DOC_TYPE: VOCABULARY
STATUS: DRAFT
VERSION: 0.3
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-18
LAST_APPROVED: UNAPPROVED
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- CANONICAL_VOCABULARY
- ARCHITECTURE_ONTOLOGY
- SEMANTIC_STABILITY
- AI_RETRIEVAL

OWNS:
- CANONICAL_TERMS
- ARCHITECTURE_ENTITY_MEANINGS
- APPROVED_ARCHITECTURE_LANGUAGE
- SEMANTIC_DRIFT_PREVENTION

DOES_NOT_OWN:
- IMPLEMENTATION_CODE
- FIRESTORE_SCHEMA
- UI_LAYOUTS
- BUSINESS_RULE_LOGIC
- RUNTIME_CONFIGURATION

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-GRAPH-1

RELATED_DOCS:
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- FUTURE: ZPE-001_SYSTEM_INVARIANTS
- FUTURE: ZPE-100_RUNTIME_ENGINE_CONTRACT

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.2

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- VOCABULARY
- ONTOLOGY
- SEMANTIC_STABILITY
- AI_ALIGNMENT
- ARCHITECTURE_LANGUAGE

---

SECTION_ID: VOCABULARY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- CANONICAL_VOCABULARY
- SEMANTIC_STABILITY
- AI_RETRIEVAL

STATEMENT:
ZPE-VOCAB-1 defines canonical architecture terminology so Zimmerman Performance Engine systems, workflows, contracts, entities, and runtime behavior maintain stable semantic meaning over time.

GOALS:
- REDUCE_SEMANTIC_DRIFT
- ENABLE_CONSISTENT_AI_REASONING
- ENABLE_STABLE_ARCHITECTURE_REFERENCES
- ENABLE_GRAPH_TRAVERSAL_CONSISTENCY
- ENABLE_PRECISE_CONTRACT_LANGUAGE
- REDUCE_AMBIGUOUS_TERMINOLOGY
- ENABLE_LONG_TERM_ARCHITECTURE_CONTINUITY

NON_GOALS:
- HUMAN_MARKETING_LANGUAGE
- CASUAL_DOCUMENTATION
- UI_COPY_STANDARDIZATION
- IMPLEMENTATION_CODE_STYLE

DOCTRINE:
Architecture-critical terms must maintain one canonical meaning across ACTIVE source documents.

DOCTRINE:
Different terms must not represent the same architecture concept unless explicitly declared as aliases.

DOCTRINE:
Canonical vocabulary exists to stabilize architecture reasoning across AI sessions, future maintainers, and future implementations.

DOCTRINE:
Architecture contracts should reference canonical terms instead of redefining concepts repeatedly.

DOCTRINE:
Undefined architecture terminology is a long-term source of semantic drift.

DOCTRINE:
Vocabulary stability is required for stable graph traversal, workflow reasoning, and impact analysis.

---

SECTION_ID: VOCABULARY_OBJECT_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CANONICAL_VOCABULARY
- ONTOLOGY
- TERM_DEFINITIONS

VOCABULARY_OBJECT_FORMAT:
- TERM_ID
- TERM_STATUS
- CANONICAL_TERM
- TERM_TYPE
- DEFINITION
- OWNED_BY
- RELATED_TERMS
- ALLOWED_ALIASES
- DISALLOWED_ALIASES
- USAGE_NOTES

APPROVED_TERM_TYPES:
- RUNTIME_CONCEPT
- WORKFLOW_CONCEPT
- STATE_CONCEPT
- AUTHORITY_CONCEPT
- STORAGE_CONCEPT
- PAYLOAD_CONCEPT
- SECURITY_CONCEPT
- GRAPH_CONCEPT
- ENTITY_CONCEPT
- PROCESS_CONCEPT
- MIGRATION_CONCEPT
- AUDIT_CONCEPT

APPROVED_TERM_STATUS_VALUES:
- ACTIVE
- DEPRECATED
- MIGRATION_ONLY
- HISTORICAL

RULE_TYPE: REQUIREMENT
RULE_ID: TERM_IDS_STABLE
STATEMENT: TERM_ID values must remain stable once approved unless intentionally superseded.

RULE_TYPE: REQUIREMENT
RULE_ID: TERM_STATUS_DECLARED
STATEMENT: Vocabulary objects must declare TERM_STATUS.

RULE_TYPE: REQUIREMENT
RULE_ID: CANONICAL_TERMS_SINGLE_MEANING
STATEMENT: ACTIVE source documents must not define conflicting meanings for the same CANONICAL_TERM.

RULE_TYPE: REQUIREMENT
RULE_ID: ARCHITECTURE_TERMS_DEFINED
STATEMENT: Architecture-critical concepts must have canonical vocabulary definitions.

RULE_TYPE: REQUIREMENT
RULE_ID: DISALLOWED_ALIASES_DECLARED
STATEMENT: Vocabulary objects should declare disallowed aliases whenever semantic confusion is likely.

RULE_TYPE: REQUIREMENT
RULE_ID: ALIAS_BEHAVIOR_EXPLICIT
STATEMENT: Aliases should be explicitly declared as ALLOWED_ALIASES or DISALLOWED_ALIASES whenever semantic ambiguity risk exists.

RULE_TYPE: RECOMMENDATION
RULE_ID: CONTRACTS_REFERENCE_CANONICAL_TERMS
STATEMENT: Contracts should reference canonical terms instead of redefining architecture concepts repeatedly.

RULE_TYPE: ANTI_PATTERN
RULE_ID: MULTIPLE_TERMS_SAME_MEANING
STATEMENT: Multiple competing terms for the same architecture concept create semantic drift risk.

---

SECTION_ID: AUTHORITY_AND_STATE_VOCABULARY
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- AUTHORITY_CONCEPTS
- STATE_CONCEPTS
- RUNTIME_CONCEPTS

TERM_ID: TERM_OFFICIAL_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: OFFICIAL_STATE
TERM_TYPE: STATE_CONCEPT

DEFINITION:
Backend-confirmed runtime state that has completed required validation and synchronization steps and may be used for shared operational outputs, payload generation, exports, audits, snapshots, and authoritative calculations.

OWNED_BY:
- FUTURE: QUEUE_RUNTIME
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- OPTIMISTIC_STATE
- RESOLVED_STATE
- PAYLOAD_STATE
- SYNCHRONIZED_STATE

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- frontend truth
- displayed state
- cached state
- temporary state

USAGE_NOTES:
OFFICIAL_STATE is operational truth for its declared scope.

---

TERM_ID: TERM_OPTIMISTIC_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: OPTIMISTIC_STATE
TERM_TYPE: STATE_CONCEPT

DEFINITION:
Temporary frontend or local runtime state presented before official backend confirmation completes.

OWNED_BY:
- FUTURE: FRONTEND_RUNTIME

RELATED_TERMS:
- OFFICIAL_STATE
- SYNCHRONIZED_STATE

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- official state
- saved state
- authoritative state

USAGE_NOTES:
OPTIMISTIC_STATE may improve user experience but must not be treated as authoritative operational truth.

---

TERM_ID: TERM_RESOLVED_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: RESOLVED_STATE
TERM_TYPE: STATE_CONCEPT

DEFINITION:
Current canonical operational state derived from valid runtime events, synchronization rules, authority rules, and resolution logic.

OWNED_BY:
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- OFFICIAL_STATE
- EVENT_LEDGER
- SYNCHRONIZED_STATE

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- raw event log
- temporary state

USAGE_NOTES:
RESOLVED_STATE may depend on event resolution, corrections, voids, overrides, synchronization rules, and authority validation.

---

TERM_ID: TERM_AUTHORITY
TERM_STATUS: ACTIVE
CANONICAL_TERM: AUTHORITY
TERM_TYPE: AUTHORITY_CONCEPT

DEFINITION:
Explicit operational permission to validate, mutate, approve, synchronize, override, or expose runtime truth.

OWNED_BY:
- FUTURE: SECURITY_RUNTIME
- FUTURE: AUTH_RUNTIME

RELATED_TERMS:
- OFFICIAL_AUTHORITY
- WRITE_AUTHORITY
- SECURITY_AUTHORITY

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- visibility
- possession
- cached access

USAGE_NOTES:
Data visibility does not imply AUTHORITY.

---

TERM_ID: TERM_OFFICIAL_AUTHORITY
TERM_STATUS: ACTIVE
CANONICAL_TERM: OFFICIAL_AUTHORITY
TERM_TYPE: AUTHORITY_CONCEPT

DEFINITION:
Explicit authority to create, mutate, validate, synchronize, approve, or expose OFFICIAL_STATE.

OWNED_BY:
- FUTURE: SECURITY_RUNTIME
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- AUTHORITY
- OFFICIAL_STATE
- WRITE_AUTHORITY

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- display access
- payload visibility
- cache ownership

USAGE_NOTES:
OFFICIAL_AUTHORITY must never be inferred from data possession or frontend rendering alone.

---

SECTION_ID: WORKFLOW_AND_RUNTIME_VOCABULARY
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- WORKFLOW_CONCEPTS
- RUNTIME_CONCEPTS
- STORAGE_CONCEPTS
- PAYLOAD_CONCEPTS

TERM_ID: TERM_RUNTIME
TERM_STATUS: ACTIVE
CANONICAL_TERM: RUNTIME
TERM_TYPE: RUNTIME_CONCEPT

DEFINITION:
Operational system layer responsible for executing, coordinating, validating, synchronizing, storing, exposing, or processing application behavior and operational state.

OWNED_BY:
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- FRONTEND_RUNTIME
- QUEUE_RUNTIME
- FIRESTORE_RUNTIME
- MIRROR_RUNTIME

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- ui only
- static export
- documentation layer

USAGE_NOTES:
RUNTIME implies operational participation in application behavior or operational state management.

---

TERM_ID: TERM_WORKFLOW
TERM_STATUS: ACTIVE
CANONICAL_TERM: WORKFLOW
TERM_TYPE: WORKFLOW_CONCEPT

DEFINITION:
Structured operational progression of triggers, validations, authority transitions, state transitions, synchronization boundaries, and completion stages across participating runtime systems.

OWNED_BY:
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- OFFICIAL_STATE
- AUTHORITY
- SYNCHRONIZED_STATE
- QUEUE_RUNTIME

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- random process
- frontend interaction only

USAGE_NOTES:
WORKFLOW topology represents operational truth, not implementation convenience.

---

TERM_ID: TERM_EVENT_LEDGER
TERM_STATUS: ACTIVE
CANONICAL_TERM: EVENT_LEDGER
TERM_TYPE: STORAGE_CONCEPT

DEFINITION:
Append-only historical runtime event record preserving operational activity, mutation history, correction history, and audit traceability.

OWNED_BY:
- FUTURE: STORAGE_RUNTIME
- FUTURE: AUDIT_RUNTIME

RELATED_TERMS:
- RESOLVED_STATE
- OFFICIAL_STATE
- AUDIT_EVENT

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- current state
- resolved data
- frontend state

USAGE_NOTES:
EVENT_LEDGER preserves historical operational activity and must not be treated as the resolved canonical runtime state directly.

---

TERM_ID: TERM_PAYLOAD
TERM_STATUS: ACTIVE
CANONICAL_TERM: PAYLOAD
TERM_TYPE: PAYLOAD_CONCEPT

DEFINITION:
Structured runtime data object exposed for application consumption, rendering, synchronization, export, caching, or downstream processing.

OWNED_BY:
- FUTURE: PAYLOAD_RUNTIME

RELATED_TERMS:
- OFFICIAL_STATE
- MIRROR
- SYNCHRONIZED_STATE

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- authority
- runtime owner
- operational truth

USAGE_NOTES:
PAYLOAD objects may expose runtime truth without owning runtime authority.

---

TERM_ID: TERM_QUEUE_RUNTIME
TERM_STATUS: ACTIVE
CANONICAL_TERM: QUEUE_RUNTIME
TERM_TYPE: PROCESS_CONCEPT

DEFINITION:
Runtime workflow processing layer responsible for ordered execution, synchronization, validation progression, official completion handling, and operational consistency management.

OWNED_BY:
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- OFFICIAL_STATE
- SYNCHRONIZED_STATE
- EVENT_LEDGER

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- frontend runtime
- payload renderer

USAGE_NOTES:
QUEUE_RUNTIME exists to coordinate official operational progression independently from frontend interaction timing.

---

TERM_ID: TERM_SYNCHRONIZED_STATE
TERM_STATUS: ACTIVE
CANONICAL_TERM: SYNCHRONIZED_STATE
TERM_TYPE: STATE_CONCEPT

DEFINITION:
Runtime state that has completed required synchronization boundaries between participating operational systems.

OWNED_BY:
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- OFFICIAL_STATE
- RESOLVED_STATE
- PAYLOAD_STATE

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- optimistic state
- temporary cache

USAGE_NOTES:
SYNCHRONIZED_STATE may exist before or after OFFICIAL_STATE depending on workflow topology.

---

TERM_ID: TERM_MIRROR_RUNTIME
TERM_STATUS: ACTIVE
CANONICAL_TERM: MIRROR_RUNTIME
TERM_TYPE: RUNTIME_CONCEPT

DEFINITION:
Non-authoritative runtime system maintaining synchronized operational data copies for reporting, migration, export, compatibility, analytics, or legacy support purposes.

OWNED_BY:
- FUTURE: MIGRATION_RUNTIME
- FUTURE: EXPORT_RUNTIME

RELATED_TERMS:
- PAYLOAD
- OFFICIAL_STATE
- EVENT_LEDGER

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- runtime authority
- source of truth

USAGE_NOTES:
MIRROR_RUNTIME systems may expose synchronized operational data without becoming operational authority owners.

---

SECTION_ID: MIGRATION_AND_RUNTIME_BOUNDARY_VOCABULARY
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- MIGRATION_CONCEPTS
- RUNTIME_BOUNDARIES
- SYSTEM_AUTHORITY

TERM_ID: TERM_SOURCE_OF_TRUTH
TERM_STATUS: ACTIVE
CANONICAL_TERM: SOURCE_OF_TRUTH
TERM_TYPE: AUTHORITY_CONCEPT

DEFINITION:
The runtime system currently owning authoritative operational truth for a declared scope.

OWNED_BY:
- FUTURE: RUNTIME_ENGINE
- FUTURE: SECURITY_RUNTIME

RELATED_TERMS:
- OFFICIAL_STATE
- OFFICIAL_AUTHORITY
- MIRROR_RUNTIME

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- cached copy
- mirrored data
- reporting export

USAGE_NOTES:
Only one SOURCE_OF_TRUTH should exist per declared operational scope unless an ACTIVE migration contract explicitly defines coexistence rules.

---

TERM_ID: TERM_MIGRATION_RUNTIME
TERM_STATUS: ACTIVE
CANONICAL_TERM: MIGRATION_RUNTIME
TERM_TYPE: MIGRATION_CONCEPT

DEFINITION:
Temporary operational runtime layer supporting controlled transition between legacy architecture systems and target runtime systems.

OWNED_BY:
- FUTURE: MIGRATION_ENGINE

RELATED_TERMS:
- MIRROR_RUNTIME
- SOURCE_OF_TRUTH
- SYNCHRONIZED_STATE

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- permanent runtime
- official authority

USAGE_NOTES:
MIGRATION_RUNTIME exists to support transitional coexistence and should not become permanent architecture accidentally.

---

TERM_ID: TERM_LEGACY_RUNTIME
TERM_STATUS: ACTIVE
CANONICAL_TERM: LEGACY_RUNTIME
TERM_TYPE: MIGRATION_CONCEPT

DEFINITION:
Previously authoritative runtime system retained temporarily for compatibility, migration support, historical access, export continuity, or operational transition purposes.

OWNED_BY:
- FUTURE: MIGRATION_ENGINE

RELATED_TERMS:
- MIGRATION_RUNTIME
- MIRROR_RUNTIME
- SOURCE_OF_TRUTH

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- future runtime
- target runtime

USAGE_NOTES:
LEGACY_RUNTIME systems may remain operational during migration phases without remaining long-term runtime authority owners.

---

TERM_ID: TERM_FIRESTORE_RUNTIME
TERM_STATUS: ACTIVE
CANONICAL_TERM: FIRESTORE_RUNTIME
TERM_TYPE: STORAGE_CONCEPT

DEFINITION:
Primary long-term runtime storage and operational synchronization platform for Zimmerman Performance Engine authenticated application workflows and runtime state management.

OWNED_BY:
- FUTURE: RUNTIME_ENGINE

RELATED_TERMS:
- OFFICIAL_STATE
- SOURCE_OF_TRUTH
- QUEUE_RUNTIME

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- reporting mirror
- temporary bridge

USAGE_NOTES:
FIRESTORE_RUNTIME is the intended long-term runtime authority platform for authenticated operational workflows.

---

TERM_ID: TERM_SHEETS_MIRROR
TERM_STATUS: ACTIVE
CANONICAL_TERM: SHEETS_MIRROR
TERM_TYPE: MIGRATION_CONCEPT

DEFINITION:
Non-authoritative synchronized spreadsheet representation maintained for migration support, reporting, exports, compatibility workflows, operational visibility, or transitional administrative support.

OWNED_BY:
- FUTURE: MIGRATION_RUNTIME

RELATED_TERMS:
- MIRROR_RUNTIME
- LEGACY_RUNTIME
- SOURCE_OF_TRUTH

ALLOWED_ALIASES:
- NONE

DISALLOWED_ALIASES:
- runtime authority
- official runtime owner

USAGE_NOTES:
SHEETS_MIRROR may expose synchronized operational information without becoming authoritative runtime ownership.