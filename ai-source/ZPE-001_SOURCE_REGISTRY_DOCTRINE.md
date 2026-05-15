DOC_ID: ZPE-001
DOC_TITLE: Source Registry Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-15
LAST_APPROVED: 2026-05-15
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- REGISTRY_BEHAVIOR
- SOURCE_DISCOVERY_CONTROL
- DOMAIN_ROUTING
- REGISTRY_MAINTENANCE_BOUNDARY

OWNS:
- SOURCE_REGISTRY_PURPOSE
- REGISTRY_DOCUMENT_RULES
- DOMAIN_REGISTRY_RULES
- REGISTRY_ENTRY_RULES
- SOURCE_DISCOVERY_ROUTING
- REGISTRY_MAINTENANCE_BOUNDARY
- REGISTRY_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- RULE_GRAMMAR
- SECTION_GRAMMAR
- README_BOOTSTRAP_PROTOCOL
- SYSTEM_GRAPH_GRAMMAR
- DOMAIN_ARCHITECTURE_CONTRACTS
- PRODUCT_FEATURE_DEFINITIONS
- IMPLEMENTATION_PLANNING
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1

RELATED_DOCS:
- README.md
- ai-source/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_REGISTRY
- AI_RETRIEVAL
- SOURCE_DISCOVERY
- DOMAIN_ROUTING
- DRIFT_CONTROL
- REGISTRY_DOCTRINE

---

SECTION_ID: REGISTRY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- SOURCE_DISCOVERY_CONTROL

STATEMENT:
ZPE-001 defines what source registries are, when they are required, how they route AI systems to controlling source documents, and how they avoid becoming manually maintained file indexes.

GOALS:
- DEFINE_REGISTRY_BEHAVIOR
- DEFINE_DOMAIN_ROUTING_RULES
- DEFINE_REGISTRY_ENTRY_GRAMMAR
- PREVENT_MANUAL_INDEX_DRIFT
- PROTECT_DOCUMENT_METADATA_AUTHORITY
- SUPPORT_DETERMINISTIC_SOURCE_DISCOVERY
- REDUCE_AI_RETRIEVAL_AMBIGUITY

NON_GOALS:
- LIST_EVERY_SOURCE_DOCUMENT
- DUPLICATE_REPOSITORY_TREE
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_SYSTEM_GRAPH_GRAMMAR
- DEFINE_DOMAIN_ARCHITECTURE
- DEFINE_PRODUCT_FEATURES
- DEFINE_IMPLEMENTATION_PLANS
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_OR_BACKEND_CODE

CORE_BOUNDARY:
A registry routes source discovery.

CORE_BOUNDARY:
A registry does not replace source metadata.

CORE_BOUNDARY:
A registry does not duplicate every document.

CORE_BOUNDARY:
A registry does not own domain truth unless explicitly declared in its metadata and supported by its scope.

---

SECTION_ID: REGISTRY_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- REGISTRY_BEHAVIOR
- AI_RETRIEVAL
- DRIFT_CONTROL

DOCTRINE:
Source registries exist to route interpretation, not to duplicate the repository tree.

DOCTRINE:
Repository structure and document metadata remain the primary discovery mechanism.

DOCTRINE:
Registries may define domain boundaries, owning folders, required foundational documents, and controlled routing rules.

DOCTRINE:
Registries must not become mandatory maintenance points for every source document addition.

DOCTRINE:
A registry may list foundational documents only when those documents are required to determine source authority, required reading order, document grammar, domain ownership, or implementation gating.

DOCTRINE:
A registry must distinguish controlling source, related source, future source, historical source, and generated inventory when those categories appear inside the registry scope.

DOCTRINE:
A registry must not override the declared metadata of a target source document.

RULE_TYPE: INVARIANT
RULE_ID: REGISTRIES_ROUTE_DO_NOT_DUPLICATE
APPLIES_TO:
- ALL_REGISTRY_DOCUMENTS
STATEMENT: Source registries route AI systems to controlling source documents; they must not become manually maintained duplicates of the repository tree.
RATIONALE: Routing scales. Manual duplication drifts.
ENFORCEMENT: Registry documents that require updates for every source document addition must be redesigned or replaced with generated inventory.

RULE_TYPE: INVARIANT
RULE_ID: METADATA_REMAINS_CONTROLLING_SOURCE
APPLIES_TO:
- ALL_REGISTRY_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: Registry entries must not override `DOC_ID`, `DOC_TYPE`, `STATUS`, `PRIMARY_SCOPE`, `OWNS`, `DOES_NOT_OWN`, `DEPENDS_ON`, `SUPERSEDES`, `SUPERSEDED_BY`, or `ACTIVE_AMENDMENTS` declared by target source documents.
RATIONALE: Source metadata is the authority boundary for document control.
ENFORCEMENT: If a registry conflicts with target document metadata, the conflict must be corrected by updating the registry, amending the target document, or creating a scoped supersession.

---

SECTION_ID: REGISTRY_OBJECT_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGISTRY_DOCUMENT_RULES
- REGISTRY_ENTRY_RULES

APPROVED_REGISTRY_TYPES:
- REPOSITORY_ENTRYPOINT
- SOURCE_DISCOVERY_REGISTRY
- DOMAIN_REGISTRY
- SYSTEM_REGISTRY
- GENERATED_INVENTORY
- HISTORICAL_REGISTRY

REGISTRY_TYPE_DEF:
REPOSITORY_ENTRYPOINT = Defines repository-level startup and source discovery protocol.

REGISTRY_TYPE_DEF:
SOURCE_DISCOVERY_REGISTRY = Defines rules for locating source documents across repository scopes.

REGISTRY_TYPE_DEF:
DOMAIN_REGISTRY = Routes a bounded domain to controlling source documents, relevant folders, and required read order.

REGISTRY_TYPE_DEF:
SYSTEM_REGISTRY = Routes a runtime or system area to controlling contracts, workflow documents, and graph documents.

REGISTRY_TYPE_DEF:
GENERATED_INVENTORY = Machine-generated source inventory that may list every source document because it is not manually maintained.

REGISTRY_TYPE_DEF:
HISTORICAL_REGISTRY = Preserved index that does not define current truth.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRY_TYPE_REQUIRED
APPLIES_TO:
- REGISTRY_DOCUMENTS
STATEMENT: Registry documents must declare their registry type through `DOC_TYPE`, `PRIMARY_SCOPE`, `OWNS`, and section-level scope.
RATIONALE: Registry behavior differs by purpose and must be bounded.
ENFORCEMENT: A registry without a clear type must be treated as incomplete.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRY_SCOPE_BOUNDED
APPLIES_TO:
- REGISTRY_DOCUMENTS
STATEMENT: Registry documents must declare the source discovery scope they route and the scopes they do not control.
RATIONALE: Registry scope prevents accidental authority expansion.
ENFORCEMENT: Registry documents with unbounded routing scope must be revised before use as controlling source.

---

SECTION_ID: DOMAIN_REGISTRY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOMAIN_ROUTING
- SOURCE_DISCOVERY_CONTROL

RULE_INTENT:
Define when domain registries are required, optional, or prohibited.

REGISTRY_REQUIRED_WHEN:
- A domain contains multiple ACTIVE source documents with overlapping `PRIMARY_SCOPE` or `OWNS` values.
- A domain contains current and non-current documents that could be confused without routing.
- A domain has required reading order not fully resolved by `DEPENDS_ON` and `RELATED_DOCS`.
- A domain spans multiple folders.
- A domain includes migration, supersession, or amendment relationships that affect source interpretation.
- A domain contains implementation-facing contracts where incorrect source selection could affect build decisions.
- A domain contains generated inventory that must be distinguished from controlling source.
- A domain contains multiple valid source paths for the same user-facing architecture topic.

REGISTRY_NOT_REQUIRED_WHEN:
- The folder contains exactly one source document with `STATUS: ACTIVE`.
- That ACTIVE document declares `OWNS` values that cover the folder's current source-discovery need.
- No other ACTIVE document in the folder declares overlapping `PRIMARY_SCOPE` or `OWNS` values.
- No DRAFT document in the folder is explicitly approved for planning use within the same scope.
- No HISTORICAL, SUPERSEDED, REJECTED, or INTEGRATED document in the folder could be selected as current controlling source by following the repository discovery protocol.
- The folder does not require a read order beyond the ACTIVE document's own `DEPENDS_ON` and `RELATED_DOCS`.
- The folder does not contain competing domain names, migration material, generated inventory, or implementation-facing contracts that require routing.

REGISTRY_PROHIBITED_WHEN:
- The registry would only duplicate file names already discoverable from repository structure.
- The registry would require updates for every ordinary source document addition.
- The registry would restate ownership already declared by source metadata without adding routing value.
- The registry would create a second source of truth for document status, ownership, or scope.
- The registry would route a domain without reading the target documents' metadata.

ORDINARY_SOURCE_DOCUMENT_DEF:
An ordinary source document is a source document that does not change repository-level bootstrap, domain routing, required reading order, source authority, ownership boundaries, supersession state, registry behavior, or implementation gating.

RULE_TYPE: REQUIREMENT
RULE_ID: DOMAIN_REGISTRY_REQUIRED_FOR_OVERLAP
APPLIES_TO:
- DOMAIN_REGISTRIES
- SOURCE_DISCOVERY
STATEMENT: A domain with multiple ACTIVE source documents declaring overlapping `PRIMARY_SCOPE` or `OWNS` values must have a registry or another ACTIVE routing document.
RATIONALE: Overlapping ownership requires deterministic routing.
ENFORCEMENT: Do not choose between overlapping ACTIVE documents by file name, recency, length, or conversational memory.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRY_NOT_REQUIRED_TESTS_EXPLICIT
APPLIES_TO:
- DOMAIN_REGISTRIES
- SOURCE_DISCOVERY
STATEMENT: A registry may be omitted only when current source control can be determined by explicit metadata and repository path conditions.
RATIONALE: Registry omission must be based on testable conditions, not subjective interpretation.
ENFORCEMENT: If ownership cannot be determined by the listed tests, create or update a registry.

RULE_TYPE: ANTI_PATTERN
RULE_ID: SUBJECTIVE_OWNING_DOC_SELECTION
APPLIES_TO:
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: Selecting an owning source document because it appears obvious, best named, most recent, longest, or most familiar is prohibited.
RATIONALE: Source control must be deterministic.
ENFORCEMENT: Ownership must be determined by metadata, repository path, status, scope, dependencies, and supersession declarations.

---

SECTION_ID: REGISTRY_ENTRY_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGISTRY_ENTRY_RULES
- SOURCE_DISCOVERY_CONTROL

REGISTRY_ENTRY_FIELDS:
- ENTRY_ID
- ENTRY_TYPE
- TARGET_PATH
- TARGET_DOC_ID
- STATUS
- ROUTING_SCOPE
- CONTROLS
- DOES_NOT_CONTROL
- READ_WHEN
- DEPENDS_ON
- NOTES

APPROVED_ENTRY_TYPES:
- CONTROLLING_SOURCE
- REQUIRED_FOUNDATION
- DOMAIN_ROUTE
- SYSTEM_ROUTE
- RELATED_CONTEXT
- FUTURE_SOURCE
- HISTORICAL_CONTEXT
- GENERATED_INVENTORY

ENTRY_TYPE_DEF:
CONTROLLING_SOURCE = Active source that controls the declared routing scope.

ENTRY_TYPE_DEF:
REQUIRED_FOUNDATION = Source that must be read before interpreting the routing scope.

ENTRY_TYPE_DEF:
DOMAIN_ROUTE = Route from a domain topic to the relevant controlling source document or folder.

ENTRY_TYPE_DEF:
SYSTEM_ROUTE = Route from a runtime or system area to controlling contracts or graph documents.

ENTRY_TYPE_DEF:
RELATED_CONTEXT = Source that may help interpretation but does not control the routing scope.

ENTRY_TYPE_DEF:
FUTURE_SOURCE = Planned source that does not define current truth.

ENTRY_TYPE_DEF:
HISTORICAL_CONTEXT = Preserved context that does not define current truth.

ENTRY_TYPE_DEF:
GENERATED_INVENTORY = Machine-generated listing used for navigation only.

ENTRY_RULE:
Registry entries must route to source documents by `TARGET_PATH` and `TARGET_DOC_ID` when practical.

ENTRY_RULE:
Registry entries must state the condition under which the target document should be read.

ENTRY_RULE:
Registry entries must not silently imply ownership beyond target document metadata.

ENTRY_RULE:
Registry entries must identify non-controlling context as non-controlling context.

ENTRY_RULE:
Registry entries must not identify FUTURE, HISTORICAL, SUPERSEDED, REJECTED, or GENERATED inventory as controlling source unless an ACTIVE source document explicitly incorporates it.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRY_ENTRIES_DECLARE_READ_WHEN
APPLIES_TO:
- REGISTRY_ENTRIES
STATEMENT: Registry entries must declare `READ_WHEN` or an equivalent routing condition.
RATIONALE: Read conditions prevent registries from becoming undifferentiated file lists.
ENFORCEMENT: Entries without read conditions should be treated as incomplete.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRY_ENTRIES_DECLARE_CONTROL_BOUNDARY
APPLIES_TO:
- REGISTRY_ENTRIES
STATEMENT: Registry entries must declare what the target controls and what it does not control when the distinction affects source interpretation.
RATIONALE: Control boundaries prevent accidental authority expansion.
ENFORCEMENT: Entries with ambiguous control boundaries must not be used to make binding architecture decisions.

---

SECTION_ID: DISCOVERY_PRIORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AI_RETRIEVAL
- SOURCE_DISCOVERY_CONTROL

DISCOVERY_PRIORITY:
1. User-specified repository path.
2. README bootstrap protocol.
3. ZPE-SPEC-1 grammar.
4. Directly owning source documents.
5. ACTIVE scoped registries.
6. Related documents declared by metadata.
7. FUTURE references.
8. HISTORICAL references.

DISCOVERY_RULE:
Owning documents control over related documents.

DISCOVERY_RULE:
ACTIVE documents control over DRAFT documents unless the DRAFT document is explicitly approved for planning use within the same scope.

DISCOVERY_RULE:
SUPERSEDED, REJECTED, and HISTORICAL documents do not define current truth unless incorporated by an ACTIVE document.

DISCOVERY_RULE:
INTEGRATED documents do not control current truth after their content has been absorbed into an ACTIVE contract or doctrine.

DISCOVERY_RULE:
FUTURE references identify planned source material and do not define current truth.

DISCOVERY_RULE:
Generated inventories may help locate files but do not determine source authority.

RULE_TYPE: INVARIANT
RULE_ID: OWNING_DOCS_CONTROL_RELATED_DOCS
APPLIES_TO:
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: A directly owning source document controls over a related or contextual source document for the same scope.
RATIONALE: Related context cannot override direct ownership.
ENFORCEMENT: If related context conflicts with an owning document, use the owning document and flag the conflict.

RULE_TYPE: REQUIREMENT
RULE_ID: NON_CURRENT_STATUS_NOT_CONTROLLING
APPLIES_TO:
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: SUPERSEDED, REJECTED, HISTORICAL, and non-incorporated INTEGRATED documents must not be treated as current controlling source.
RATIONALE: Status values define whether a document can control current truth.
ENFORCEMENT: If non-current material appears relevant, identify it as context only unless incorporated by ACTIVE source.

---

SECTION_ID: REGISTRY_MAINTENANCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGISTRY_MAINTENANCE_BOUNDARY
- DRIFT_CONTROL

UPDATE_REGISTRY_WHEN:
- Domain routing changes.
- A new domain folder is created and the folder requires routing under DOMAIN_REGISTRY_RULES.
- A controlling source document changes ownership.
- Required reading order changes.
- A source document is superseded and the registry routes the affected scope.
- A registry routes to superseded, renamed, moved, deleted, rejected, or non-owning source documents.
- A registry omits a required controlling source document for a scope it claims to route.
- A registry's routing instructions conflict with current source metadata.
- Registry scope, registry type, or registry authority changes.

DO_NOT_UPDATE_REGISTRY_FOR:
- Adding ordinary source documents discoverable by metadata.
- Adding ordinary change documents.
- Adding ordinary runbooks.
- Adding ordinary reference files.
- Adding implementation files.
- Editing wording that does not change source routing.
- Updating feature-level details controlled by owning domain contracts.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRY_UPDATES_REQUIRE_ROUTING_CHANGE
APPLIES_TO:
- REGISTRY_MAINTENANCE
STATEMENT: Registry updates must correspond to a source routing, ownership, read-order, supersession, domain-boundary, or registry-authority change.
RATIONALE: Registries must remain stable and must not become maintenance chores.
ENFORCEMENT: Proposed registry edits that do not change routing or authority should be rejected or moved to the owning source document.

RULE_TYPE: ANTI_PATTERN
RULE_ID: REGISTRY_AS_CHANGE_LOG
APPLIES_TO:
- REGISTRY_MAINTENANCE
STATEMENT: Using a registry as a change log for ordinary document additions or wording edits is prohibited.
RATIONALE: Change logs and registries serve different purposes.
ENFORCEMENT: Track changes through Git history or scoped CHANGE documents, not registry churn.

---

SECTION_ID: REGISTRY_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- REGISTRY_BEHAVIOR

ANTI_PATTERN:
Manual complete source indexes.

ANTI_PATTERN:
Registries that duplicate metadata already declared by source documents.

ANTI_PATTERN:
Registries that imply ownership without requiring target document metadata review.

ANTI_PATTERN:
Registries that require edits for every ordinary source addition.

ANTI_PATTERN:
Registry entries that omit status, scope, or read conditions.

ANTI_PATTERN:
Registry entries that select controlling source by file name alone.

ANTI_PATTERN:
Registry entries that treat generated inventory as controlling doctrine.

ANTI_PATTERN:
Registry entries that hide historical, superseded, rejected, integrated, or future status.

RULE_TYPE: ANTI_PATTERN
RULE_ID: MANUAL_COMPLETE_INDEX
APPLIES_TO:
- REGISTRY_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: A manually maintained complete list of every source document is prohibited unless explicitly scoped as generated inventory or historical context.
RATIONALE: Complete manual indexes drift and create false source confidence.
ENFORCEMENT: Use repository structure, metadata discovery, and generated inventory when full listing is required.

RULE_TYPE: ANTI_PATTERN
RULE_ID: REGISTRY_DUPLICATES_METADATA
APPLIES_TO:
- REGISTRY_DOCUMENTS
STATEMENT: A registry must not restate target document metadata in a way that can conflict with the target document.
RATIONALE: Duplicated metadata creates multiple sources of truth.
ENFORCEMENT: Route to target metadata instead of copying it unless the copied field is generated or strictly necessary for routing.

---

SECTION_ID: GENERATED_INVENTORY_DOCTRINE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GENERATED_INVENTORY
- SOURCE_DISCOVERY_CONTROL

DOCTRINE:
Generated inventory is allowed because it can list repository files without creating manual maintenance burden.

DOCTRINE:
Generated inventory is navigational unless an ACTIVE source document explicitly grants it additional authority.

DOCTRINE:
Generated inventory must identify itself as generated, include generation date or source, and avoid declaring source ownership beyond target document metadata.

GENERATED_INVENTORY_REQUIRED_FIELDS:
- INVENTORY_ID
- GENERATED_AT
- GENERATED_FROM
- TARGET_SCOPE
- ENTRY_COUNT
- ENTRY_PATHS
- AUTHORITY_LIMIT

RULE_TYPE: REQUIREMENT
RULE_ID: GENERATED_INVENTORY_NOT_DOCTRINE
APPLIES_TO:
- GENERATED_INVENTORY
STATEMENT: Generated inventory must not define doctrine, ownership, status, or source authority unless an ACTIVE source document explicitly grants that authority.
RATIONALE: Inventory is for navigation, not architecture control.
ENFORCEMENT: Treat generated inventory as a lookup aid only.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines what registries are for.
- The document prevents registries from becoming manual file indexes.
- The document defines when a domain registry is required.
- The document defines when a registry is not required using explicit metadata-based tests.
- The document defines when a registry is prohibited.
- The document defines registry entry grammar.
- The document defines discovery priority.
- The document defines maintenance boundaries.
- The document defines ordinary source documents for registry maintenance purposes.
- The document defines generated inventory boundaries.
- The document does not define product architecture.
- The document does not define implementation plans.
- The document aligns with README and ZPE-SPEC-1.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can determine when to create, read, update, reject, or ignore a registry without relying on subjective file selection, manual complete indexes, prior chat memory, or duplicated metadata.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- SOURCE_DISCOVERY_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: REGISTRY_ROUTING_MUST_BE_DETERMINISTIC
APPLIES_TO:
- ALL_REGISTRY_DOCUMENTS
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: Registry routing must be determined by source metadata, repository path, status, scope, dependencies, supersession declarations, and explicit read conditions.
RATIONALE: Deterministic routing prevents interpretation drift.
ENFORCEMENT: Any registry route based on subjective clarity, file-name intuition, recency, familiarity, or conversational memory must be rejected or rewritten.

RULE_TYPE: INVARIANT
RULE_ID: REGISTRIES_DO_NOT_CREATE_SOURCE_TRUTH
APPLIES_TO:
- ALL_REGISTRY_DOCUMENTS
- ARCHITECTURE_CONTROL
STATEMENT: Registries route to source truth; they do not create source truth unless their own metadata explicitly owns the affected registry scope.
RATIONALE: Registry authority must remain bounded.
ENFORCEMENT: Use owning doctrine, contracts, or scoped CHANGE documents to create source truth outside registry behavior.