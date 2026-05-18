DOC_ID: ZPE-SPEC-1
DOC_TITLE: AI-Optimized Source Document Grammar
DOC_TYPE: SPEC_STANDARD
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_SYSTEM
- DOCUMENT_GRAMMAR
- AI_RETRIEVAL
- ARCHITECTURE_CONTROL

OWNS:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- RELATIONSHIP_GRAMMAR
- AMENDMENT_GRAMMAR
- METADATA_GRAMMAR

DOES_NOT_OWN:
- SOURCE_REGISTRY_BEHAVIOR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
- FIRESTORE_RUNTIME_ARCHITECTURE
- APPLICATION_WORKFLOWS
- BUSINESS_RULES
- PRODUCT_UI_BEHAVIOR

DEPENDS_ON:
- NONE

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- AI_OPTIMIZED
- SOURCE_SYSTEM
- DOCUMENT_GRAMMAR
- ARCHITECTURE_CONTROL
- STRUCTURED_DOCS

---

SECTION_ID: DOCUMENT_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_SYSTEM
- DOCUMENT_GRAMMAR

STATEMENT:
ZPE-SPEC-1 defines how Zimmerman Performance Engine source documents must be structured so ChatGPT and future AI systems can retrieve, interpret, amend, validate, and apply project architecture with minimal ambiguity.

GOALS:
- REDUCE_ARCHITECTURE_DRIFT
- REDUCE_DUPLICATED_TRUTH
- IMPROVE_AI_RETRIEVAL
- ENABLE_PRECISE_AMENDMENTS
- ENABLE_FUTURE_DOC_AUDITS
- ENABLE_ARCHITECTURE_GRAPHING
- PRESERVE_LONG_TERM_CONTEXT

NON_GOALS:
- HUMAN_NARRATIVE_DOCUMENTATION
- MARKETING_DOCUMENTATION
- GENERAL_PROJECT_NOTES
- IMPLEMENTATION_CODE

---

SECTION_ID: CORE_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- SOURCE_SYSTEM
- AI_RETRIEVAL
- ARCHITECTURE_CONTROL

DOCTRINE:
ZPE source files are structured architecture objects.

DOCTRINE:
The source system is designed primarily for AI interpretation and secondarily for human review.

DOCTRINE:
Conversation discovers architecture. Source documents freeze architecture.

DOCTRINE:
Stable doctrine should not be edited every time implementation details change.

DOCTRINE:
Future changes should amend bounded contracts or create scoped change documents instead of rewriting unrelated source files.

DOCTRINE:
Architecture truth should be stored once whenever practical.

---

SECTION_ID: DOCUMENT_OBJECT_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOCUMENT_GRAMMAR

REQUIRED_OBJECTS:
- METADATA_BLOCK
- SECTION_OBJECT
- RULE_OBJECT
- RELATIONSHIP_OBJECT
- AMENDMENT_OBJECT

OBJECT_RULE:
Every active source document must begin with a metadata block.

OBJECT_RULE:
Every major section must be an addressable SECTION_OBJECT.

OBJECT_RULE:
Every important architecture rule must be a typed RULE_OBJECT.

OBJECT_RULE:
Every cross-system dependency should be declared as a RELATIONSHIP_OBJECT.

OBJECT_RULE:
Every future change must target a specific document, section, rule, or scope whenever possible.

---

SECTION_ID: REQUIRED_METADATA_FIELDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- METADATA_GRAMMAR

REQUIRED_FIELDS:
- DOC_ID
- DOC_TITLE
- DOC_TYPE
- STATUS
- VERSION
- CREATED_DATE
- LAST_UPDATED
- LAST_APPROVED
- OWNER
- PRIMARY_SCOPE
- OWNS
- DOES_NOT_OWN
- DEPENDS_ON
- RELATED_DOCS
- SUPERSEDES
- SUPERSEDED_BY
- ACTIVE_AMENDMENTS
- TAGS

RULE_TYPE: INVARIANT
RULE_ID: DOC_ID_STABLE_UNIQUE
STATEMENT: Every source document must have one stable unique DOC_ID.

RULE_TYPE: INVARIANT
RULE_ID: OWNERSHIP_REQUIRED
STATEMENT: Every source document must declare OWNS and DOES_NOT_OWN.

RULE_TYPE: REQUIREMENT
RULE_ID: METADATA_FIRST
STATEMENT: Metadata must appear before all section objects.

---

SECTION_ID: APPROVED_DOC_TYPES
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- DOCUMENT_GRAMMAR

DOC_TYPE_VALUES:
- SPEC_STANDARD
- DOCTRINE
- REGISTRY
- CONTRACT
- CHANGE
- CHECKLIST
- VOCABULARY
- SYSTEM_GRAPH
- RUNBOOK
- REFERENCE
- HISTORICAL

DOC_TYPE_DEF:
SPEC_STANDARD = Defines how source documents are structured.

DOC_TYPE_DEF:
DOCTRINE = Defines stable operating rules, interpretation rules, or system invariants.

DOC_TYPE_DEF:
REGISTRY = Routes AI systems to the correct active source documents.

DOC_TYPE_DEF:
CONTRACT = Defines current architecture for one bounded system area.

DOC_TYPE_DEF:
CHANGE = Defines a scoped amendment to an existing doctrine, contract, workflow, or registry.

DOC_TYPE_DEF:
SYSTEM_GRAPH = Defines systems, entities, workflows, relationships, and dependency maps.

DOC_TYPE_DEF:
CHECKLIST = Defines required validation steps.

DOC_TYPE_DEF:
VOCABULARY = Defines canonical terms and approved meanings.

DOC_TYPE_DEF:
RUNBOOK = Defines operational steps.

DOC_TYPE_DEF:
REFERENCE = Contains lookup information without owning architecture truth.

DOC_TYPE_DEF:
HISTORICAL = Preserved context only. Does not define current truth.

---

SECTION_ID: APPROVED_STATUS_VALUES
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- DOCUMENT_GRAMMAR

STATUS_VALUES:
- DRAFT
- ACTIVE
- IMPLEMENTED
- INTEGRATED
- SUPERSEDED
- REJECTED
- HISTORICAL

STATUS_RULE:
DRAFT = Does not define current truth unless explicitly approved for planning use.

STATUS_RULE:
ACTIVE = Defines current truth within declared scope.

STATUS_RULE:
IMPLEMENTED = Change has been built but may still need integration into a contract.

STATUS_RULE:
INTEGRATED = Change has been absorbed into an active contract or doctrine.

STATUS_RULE:
SUPERSEDED = Replaced by newer source material.

STATUS_RULE:
REJECTED = Intentionally not adopted.

STATUS_RULE:
HISTORICAL = Context only.

---

SECTION_ID: SECTION_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SECTION_GRAMMAR

REQUIRED_SECTION_FIELDS:
- SECTION_ID
- SECTION_TYPE
- SECTION_SCOPE

APPROVED_SECTION_TYPES:
- PURPOSE
- DOCTRINE
- INVARIANT
- CONTRACT
- WORKFLOW
- ENTITY
- RELATIONSHIP
- DEPENDENCY
- OWNERSHIP
- VOCABULARY
- AMENDMENT
- VALIDATION
- CHECKLIST
- ANTI_PATTERN
- REFERENCE
- EXAMPLE
- MIGRATION

RULE_TYPE: INVARIANT
RULE_ID: SECTION_ID_REQUIRED
STATEMENT: Every major source section must have a stable SECTION_ID.

RULE_TYPE: REQUIREMENT
RULE_ID: SECTION_SCOPE_REQUIRED
STATEMENT: Every section must declare SECTION_SCOPE.

---

SECTION_ID: RULE_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RULE_GRAMMAR

APPROVED_RULE_TYPES:
- INVARIANT
- CONTRACT
- REQUIREMENT
- DEFAULT
- RECOMMENDATION
- OPTION
- ANTI_PATTERN
- DEPRECATED

RULE_OBJECT_FORMAT:
- RULE_TYPE
- RULE_ID
- APPLIES_TO
- STATEMENT
- RATIONALE
- ENFORCEMENT

RULE_TYPE_DEF:
INVARIANT = Must not be violated unless a newer ACTIVE doctrine explicitly supersedes it.

RULE_TYPE_DEF:
CONTRACT = Official architecture behavior for a bounded system area.

RULE_TYPE_DEF:
REQUIREMENT = Required for implementation acceptance.

RULE_TYPE_DEF:
DEFAULT = Expected behavior unless explicitly overridden by an ACTIVE contract or CHANGE document.

RULE_TYPE_DEF:
RECOMMENDATION = Preferred architecture pattern. Exceptions must be explicitly documented in an ACTIVE contract or CHANGE document.

RULE_TYPE_DEF:
OPTION = Permitted choice with no obligation to implement.

RULE_TYPE_DEF:
ANTI_PATTERN = Known bad approach. Must not be used unless explicitly approved by an ACTIVE CHANGE document.

RULE_TYPE_DEF:
DEPRECATED = Previously valid approach that must not be used for new architecture or implementation work.

RULE_TYPE: REQUIREMENT
RULE_ID: EXCEPTIONS_MUST_BE_EXPLICIT
STATEMENT: Any exception to a DEFAULT, RECOMMENDATION, CONTRACT, or ANTI_PATTERN rule must be explicitly documented in an ACTIVE contract or CHANGE document.

RULE_TYPE: REQUIREMENT
RULE_ID: RULE_TYPES_REQUIRED
STATEMENT: Important architecture rules must declare RULE_TYPE and RULE_ID.

RULE_TYPE: REQUIREMENT
RULE_ID: RULE_IDS_STABLE
STATEMENT: RULE_ID values should remain stable once approved unless intentionally superseded.

---

SECTION_ID: OWNERSHIP_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OWNERSHIP_GRAMMAR
- ARCHITECTURE_CONTROL

OWNERSHIP_FIELDS:
- PRIMARY_OWNER
- PARTICIPATING_SYSTEMS
- DEPENDENCY_SYSTEMS
- DOES_NOT_OWN

RULE_TYPE: CONTRACT
RULE_ID: PRIMARY_OWNER_REQUIRED_FOR_WORKFLOWS
STATEMENT: Every workflow contract must identify one PRIMARY_OWNER.

RULE_TYPE: CONTRACT
RULE_ID: OVERLAP_ALLOWED_AUTHORITY_NOT_AMBIGUOUS
STATEMENT: Workflows may cross multiple systems, but authority for each workflow must be explicitly assigned.

RATIONALE:
Overlap is normal. Ambiguous ownership is the problem.

---

SECTION_ID: RELATIONSHIP_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RELATIONSHIP_GRAMMAR
- SYSTEM_GRAPH

APPROVED_RELATIONSHIP_TYPES:
- OWNS
- DEPENDS_ON
- PARTICIPATES_IN
- CONSUMES_FROM
- EXPOSES_TO
- GENERATES
- READS
- WRITES
- VALIDATES
- AMENDS
- SUPERSEDES
- CONFLICTS_WITH
- PROTECTS
- SYNCES_TO
- MIGRATES_FROM
- MIRRORS

RELATIONSHIP_OBJECT_FORMAT:
- RELATIONSHIP_TYPE
- FROM
- TO
- SCOPE
- DESCRIPTION

RULE_TYPE: REQUIREMENT
RULE_ID: RELATIONSHIPS_EXPLICIT_WHEN_CROSS_DOMAIN
STATEMENT: Cross-domain workflows should declare participating systems and dependencies explicitly.

---

SECTION_ID: ENTITY_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ENTITY_GRAMMAR
- ONTOLOGY
- ARCHITECTURE_CONTROL

ENTITY_OBJECT_PURPOSE:
Entity objects define canonical architecture concepts so AI systems and future contracts use stable meanings and stable references.

ENTITY_OBJECT_RULE:
Architecture-critical concepts should be declared as ENTITY_OBJECTS whenever practical.

ENTITY_OBJECT_RULE:
Canonical entities should not have multiple competing definitions across active source documents.

REQUIRED_ENTITY_FIELDS:
- ENTITY_ID
- ENTITY_TYPE
- CANONICAL_NAME
- OWNED_BY
- DEFINED_BY
- DESCRIPTION

OPTIONAL_ENTITY_FIELDS:
- DEPENDS_ON
- PARTICIPATES_IN
- EXPOSED_TO
- RELATED_ENTITIES
- LIFECYCLE
- STATE_TRANSITIONS
- VALIDATION_RULES
- MIGRATION_NOTES

APPROVED_ENTITY_TYPES:
- RUNTIME_STATE
- WORKFLOW
- PAYLOAD
- EVENT
- LEDGER_RECORD
- USER_OBJECT
- SESSION_OBJECT
- PERMISSION_OBJECT
- QUEUE_OBJECT
- SNAPSHOT
- FRONTEND_STATE
- BACKEND_STATE
- EXPORT_OBJECT
- CONFIG_OBJECT
- AUDIT_OBJECT
- SYSTEM_OBJECT

ENTITY_OBJECT_FORMAT:
- ENTITY_ID
- ENTITY_TYPE
- CANONICAL_NAME
- OWNED_BY
- DEFINED_BY
- DESCRIPTION

EXAMPLE_ENTITY_OBJECT:

ENTITY_ID: OFFICIAL_STATE
ENTITY_TYPE: RUNTIME_STATE
CANONICAL_NAME: Official Runtime State

OWNED_BY:
- QUEUE_RUNTIME

DEFINED_BY:
- FUTURE: ZPE-130_ACTIVITY_RUNTIME

DESCRIPTION:
Backend-confirmed runtime state that has completed official synchronization and may be used for shared outputs, exports, payload generation, and team-visible calculations.

RULE_TYPE: REQUIREMENT
RULE_ID: ENTITY_IDS_STABLE
STATEMENT: ENTITY_ID values should remain stable once approved unless intentionally superseded.

RULE_TYPE: REQUIREMENT
RULE_ID: CANONICAL_ENTITIES_SINGLE_MEANING
STATEMENT: Active source documents must not define conflicting meanings for the same ENTITY_ID.

RULE_TYPE: RECOMMENDATION
RULE_ID: ENTITY_REFERENCE_OVER_DUPLICATE_DEFINITION
STATEMENT: Contracts should reference canonical entities instead of redefining the same concepts repeatedly.

---

SECTION_ID: AMENDMENT_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_MANAGEMENT
- AMENDMENT_GRAMMAR

REQUIRED_CHANGE_FIELDS:
- AMENDS
- SUPERSEDES
- CONFLICTS_WITH
- OVERRIDE_TYPE
- MIGRATION_REQUIRED
- VALIDATION_REQUIRED
- ACCEPTANCE_CRITERIA

APPROVED_OVERRIDE_TYPES:
- REPLACE
- EXTEND
- TEMPORARY
- EXPERIMENTAL
- CLARIFY
- DEPRECATE

RULE_TYPE: INVARIANT
RULE_ID: SCOPED_AMENDMENTS_ONLY
STATEMENT: Change documents must identify the exact documents, sections, rules, workflows, or scopes they amend whenever practical.

RULE_TYPE: REQUIREMENT
RULE_ID: CORE_DOCTRINE_STABLE
STATEMENT: Core doctrine documents should not be edited for ordinary implementation changes.

---

SECTION_ID: CONTROLLED_LANGUAGE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AI_RETRIEVAL
- VOCABULARY

LANGUAGE_RULE:
Use canonical terms consistently.

LANGUAGE_RULE:
Avoid multiple names for the same architectural concept.

LANGUAGE_RULE:
Define architecture-critical terms in a vocabulary document or owning contract.

LANGUAGE_RULE:
Prefer short structured declarations over long explanatory prose.

BANNED_OR_DISCOURAGED_WORDING:
- probably
- basically
- kind of
- sort of
- maybe
- should be fine
- just patch it
- temporary unless not labeled

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_SYSTEM
- ARCHITECTURE_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_DOCS_ARE_ARCHITECTURE_OBJECTS
STATEMENT: ZPE source documents are architecture control objects, not essays.

RULE_TYPE: INVARIANT
RULE_ID: OPTIMIZE_FOR_AI_ALIGNMENT
STATEMENT: ZPE source documents must optimize for reliable AI interpretation, scoped architectural truth, and future change safety.