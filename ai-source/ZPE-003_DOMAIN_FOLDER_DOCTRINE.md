DOC_ID: ZPE-003
DOC_TITLE: Domain Folder Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-15
LAST_APPROVED: 2026-05-15
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL
- DOMAIN_BOUNDARY_CONTROL
- FOLDER_OWNERSHIP_RULES
- CROSS_FOLDER_SOURCE_CONTROL
- DUPLICATE_TRUTH_PREVENTION

OWNS:
- DOMAIN_FOLDER_PURPOSE
- DOMAIN_FOLDER_RULES
- FOLDER_NAMING_RULES
- FOLDER_OWNERSHIP_RULES
- CROSS_FOLDER_BOUNDARY_RULES
- DOMAIN_REGISTRY_REQUIREMENTS
- FILE_PLACEMENT_RULES
- DUPLICATE_TRUTH_RULES

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- RULE_GRAMMAR
- SECTION_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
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
- ZPE-001
- ZPE-002

RELATED_DOCS:
- README.md
- ai-source/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- ai-source/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- ai-source/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- DOMAIN_FOLDERS
- REPOSITORY_STRUCTURE
- SOURCE_DISCOVERY
- DOMAIN_BOUNDARIES
- DUPLICATE_TRUTH_PREVENTION
- DRIFT_CONTROL

---

SECTION_ID: DOMAIN_FOLDER_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL

STATEMENT:
ZPE-003 defines how repository folders represent source-discovery domains, how source files are placed into folders, how cross-folder control is declared, and how folder structure helps prevent duplicate current truth.

NON_GOALS:
- DEFINE_PRODUCT_ARCHITECTURE
- DEFINE_DOMAIN_SPECIFIC_CONTRACTS
- DEFINE_IMPLEMENTATION_PLANS
- DEFINE_FIRESTORE_COLLECTIONS
- DEFINE_FRONTEND_OR_BACKEND_CODE
- REPLACE_DOCUMENT_METADATA
- REPLACE_SOURCE_REGISTRY_DOCTRINE

---

SECTION_ID: DOMAIN_FOLDER_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- DOMAIN_BOUNDARY_CONTROL
- DRIFT_CONTROL

DOCTRINE:
A folder is a source-discovery boundary, not automatic source authority.

DOCTRINE:
Folder location helps route source discovery but does not override document metadata.

DOCTRINE:
A document controls only the scope declared in its metadata, even when located inside a domain folder.

DOCTRINE:
Domain folders group source documents by declared source domain, not by temporary implementation task.

DOCTRINE:
A folder must not contain competing current truth without registry routing, amendment metadata, supersession metadata, or explicit ownership narrowing.

DOCTRINE:
Cross-folder control relationships must be explicit when they affect ownership, read order, supersession, workflow behavior, source incorporation, migration, or implementation gating.

---

SECTION_ID: DOMAIN_FOLDER_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL

SOURCE_DOMAIN_DEF:
A source domain is a bounded architecture concern identified by source document metadata through `PRIMARY_SCOPE`, `OWNS`, and `DOES_NOT_OWN`.

DOMAIN_FOLDER_DEF:
A domain folder is a repository folder used to group source documents for source discovery within one primary source domain.

SOURCE_DISCOVERY_BOUNDARY_DEF:
A source discovery boundary is a repository location used to narrow which source documents must be inspected for a requested scope.

OWNERSHIP_BOUNDARY_DEF:
An ownership boundary is the explicit source authority declared by document metadata through `PRIMARY_SCOPE`, `OWNS`, and `DOES_NOT_OWN`.

PATH_HINT_DEF:
A path hint is a repository folder or file location that helps source discovery but does not define source authority.

CROSS_FOLDER_CONTROL_DEF:
Cross-folder control exists when a document in one folder amends, supersedes, constrains, routes, incorporates, migrates from, or defines required reading order for source material in another folder.

DUPLICATE_TOPIC_DEF:
A duplicated topic exists when two or more documents mention the same concept.

DUPLICATE_TRUTH_DEF:
Duplicate truth exists when two or more source documents have `STATUS: ACTIVE` and declare overlapping `PRIMARY_SCOPE` or `OWNS` values without explicit routing, amendment, supersession, or ownership narrowing.

ROUTING_AMBIGUITY_DEF:
Routing ambiguity exists when repository path plus source metadata cannot identify one controlling source document for a requested scope.

---

SECTION_ID: FOLDER_AUTHORITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FOLDER_OWNERSHIP_RULES
- DOMAIN_BOUNDARY_CONTROL

FOLDER_AUTHORITY_RULE:
Folder location does not create source authority.

FOLDER_AUTHORITY_RULE:
A source document inside a folder controls only the scope declared by its own metadata.

FOLDER_AUTHORITY_RULE:
A folder name must not be used as proof that every file inside the folder controls that folder's domain.

FOLDER_AUTHORITY_RULE:
A document may reference or depend on another folder, but cross-folder references must not silently transfer ownership.

FOLDER_AUTHORITY_RULE:
When folder location and document metadata conflict, document metadata controls until corrected or superseded.

RULE_TYPE: INVARIANT
RULE_ID: FOLDER_LOCATION_NOT_AUTHORITY
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: Folder location does not grant source authority.
RATIONALE: Metadata defines control; folders route discovery.
ENFORCEMENT: Do not treat a file as controlling source based only on its folder path.

RULE_TYPE: INVARIANT
RULE_ID: DOCUMENT_METADATA_CONTROLS_FOLDER_LOCATION
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- DOMAIN_FOLDER_DOCTRINE
STATEMENT: When folder location and document metadata disagree, document metadata controls until a source cleanup, move, amendment, or supersession resolves the mismatch.
RATIONALE: Metadata is the explicit authority boundary.
ENFORCEMENT: Name the mismatch before relying on folder placement.

---

SECTION_ID: FOLDER_NAMING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FOLDER_NAMING_RULES
- REPOSITORY_STRUCTURE_CONTROL

APPROVED_FOLDER_NAME_PATTERN:
- lowercase-kebab-case

FOLDER_NAMING_RULE:
Folder names must identify source-discovery purpose, not status, urgency, implementation sequence, or temporary planning state.

FOLDER_NAMING_RULE:
Folder names must not contain status words unless the folder is explicitly scoped as historical, generated, or migration material by ACTIVE doctrine.

FOLDER_NAMING_RULE:
Folder names must not use sequence labels as the only domain identifier.

PROHIBITED_FOLDER_NAME_VALUES:
- misc
- temp
- old
- new
- final
- latest
- working
- random
- stuff
- drafts
- ideas

PROHIBITED_FOLDER_NAME_PATTERNS:
- status-only names
- urgency-only names
- implementation-step-only names
- phase-number-only names
- owner-name-only names
- date-only names

RULE_TYPE: REQUIREMENT
RULE_ID: FOLDER_NAMES_MUST_DECLARE_DISCOVERY_PURPOSE
APPLIES_TO:
- REPOSITORY_STRUCTURE_CONTROL
STATEMENT: Folder names must identify source-discovery purpose and must not rely on temporary state, sequence, urgency, or implementation timing.
RATIONALE: Folder names participate in retrieval and must remain durable.
ENFORCEMENT: Temporary grouping must be handled through document status, metadata, or scoped registry rules.

---

SECTION_ID: FILE_PLACEMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FILE_PLACEMENT_RULES
- SOURCE_DISCOVERY

FILE_PLACEMENT_RULE:
A source document must be placed according to the scope it owns, not according to every topic it mentions.

FILE_PLACEMENT_RULE:
A source document owns a scope only when that scope appears in `PRIMARY_SCOPE` or `OWNS`.

FILE_PLACEMENT_RULE:
A source document does not own a scope listed in `DOES_NOT_OWN`, even if the file path or title references that scope.

FILE_PLACEMENT_RULE:
A source document that owns repository-level AI/source-control behavior belongs in `ai-source/`.

FILE_PLACEMENT_RULE:
A source document that owns system graph, relationship, workflow, authority-flow, dependency-traversal, or impact-analysis grammar belongs in `system-graph/` unless an ACTIVE doctrine supersedes that placement.

FILE_PLACEMENT_RULE:
A document that only references a domain must not be placed in that domain folder solely because of the reference.

FILE_PLACEMENT_RULE:
A document that depends on, amends, or supersedes another domain remains placed according to its own primary ownership scope unless the document's own `PRIMARY_SCOPE` or `OWNS` transfers ownership.

FILE_PLACEMENT_RULE:
If no existing folder corresponds to the document's primary owned scope, the next action must be one of:
- create a new domain folder
- create a domain registry
- amend folder doctrine
- revise document metadata
- stop and name the placement gap

RULE_TYPE: REQUIREMENT
RULE_ID: FILE_PLACEMENT_FOLLOWS_DECLARED_OWNERSHIP
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Source documents must be placed according to declared ownership in `PRIMARY_SCOPE` and `OWNS`, not casual topic mentions, title wording, or implementation convenience.
RATIONALE: Topic references do not equal ownership.
ENFORCEMENT: Check `PRIMARY_SCOPE`, `OWNS`, and `DOES_NOT_OWN` before choosing a path.

---

SECTION_ID: DOMAIN_REGISTRY_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOMAIN_REGISTRY_REQUIREMENTS
- DOMAIN_BOUNDARY_CONTROL

ROUTING_AMBIGUITY_EXISTS_WHEN:
- Two or more ACTIVE documents in the same folder declare overlapping `PRIMARY_SCOPE` values.
- Two or more ACTIVE documents in the same folder declare overlapping `OWNS` values.
- ACTIVE documents in different folders declare overlapping `PRIMARY_SCOPE` or `OWNS` values for the requested scope.
- A DRAFT document has explicit planning-use approval for a scope also controlled by an ACTIVE document.
- A folder contains ACTIVE and non-current documents with overlapping `PRIMARY_SCOPE` or `OWNS` values and no registry or supersession metadata resolves routing.
- Required reading order cannot be determined from `DEPENDS_ON`, `RELATED_DOCS`, and `ACTIVE_AMENDMENTS`.
- A domain spans multiple folders and no ACTIVE routing document declares which folder or document controls the requested scope.
- A generated inventory exists in the same folder as controlling source and is not clearly marked as non-controlling inventory.

DOMAIN_REGISTRY_REQUIRED_WHEN:
- ROUTING_AMBIGUITY_EXISTS_WHEN is true.
- A folder contains multiple ACTIVE documents with overlapping ownership scope.
- A source domain spans multiple folders.
- A domain contains generated inventory that must be separated from controlling source.
- A domain contains current and non-current documents with overlapping ownership metadata.
- A domain has required read order not fully resolved by metadata.

DOMAIN_REGISTRY_NOT_REQUIRED_WHEN:
- The requested scope maps to exactly one ACTIVE source document by `PRIMARY_SCOPE` or `OWNS`.
- No other ACTIVE document declares overlapping `PRIMARY_SCOPE` or `OWNS` values for the requested scope.
- No DRAFT document has active planning-use approval for the requested scope.
- No generated inventory can be mistaken for controlling source under ZPE-001.
- Read order is fully determined by `DEPENDS_ON`, `RELATED_DOCS`, and `ACTIVE_AMENDMENTS`.

DOMAIN_REGISTRY_PROHIBITED_WHEN:
- The registry would only duplicate file names.
- The registry would restate metadata already controlled by target source documents.
- The registry would create a second source of truth for status, ownership, or scope.
- The registry would require updates for ordinary source document additions.

RULE_TYPE: REQUIREMENT
RULE_ID: FOLDER_REGISTRY_REQUIRED_FOR_ROUTING_AMBIGUITY
APPLIES_TO:
- DOMAIN_FOLDERS
- SOURCE_DISCOVERY
STATEMENT: A domain folder must have a registry or ACTIVE routing document when repository path and source metadata cannot deterministically route source discovery.
RATIONALE: Ambiguous routing creates duplicate truth risk.
ENFORCEMENT: Create a domain registry, source cleanup, or supersession update before making architecture decisions from ambiguous folder contents.

---

SECTION_ID: CROSS_FOLDER_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CROSS_FOLDER_SOURCE_CONTROL
- DOMAIN_BOUNDARY_CONTROL

CROSS_FOLDER_REFERENCE_TYPES:
- DEPENDS_ON
- RELATED_DOCS
- SUPERSEDES
- SUPERSEDED_BY
- ACTIVE_AMENDMENTS
- AMENDS
- CONFLICTS_WITH
- ROUTES_TO
- INCORPORATES
- MIGRATES_FROM

CROSS_FOLDER_RULE:
Cross-folder references must use metadata fields or explicit relationship objects when they affect source interpretation.

CROSS_FOLDER_RULE:
Cross-folder references must not create ownership transfer unless ownership transfer is explicitly declared through `OWNS`, `DOES_NOT_OWN`, supersession metadata, or scoped CHANGE.

CROSS_FOLDER_RULE:
A document that amends, supersedes, constrains, or incorporates source in another folder must identify the target document, section, rule, workflow, or scope.

CROSS_FOLDER_RULE:
A source document may depend on another folder's source without owning that folder's domain.

CROSS_FOLDER_RULE:
When a workflow spans folders, ZPE-GRAPH-1 controls relationship and workflow graph grammar.

RULE_TYPE: REQUIREMENT
RULE_ID: CROSS_FOLDER_CONTROL_EXPLICIT
APPLIES_TO:
- CROSS_FOLDER_REFERENCES
- SOURCE_DISCOVERY
STATEMENT: Cross-folder control relationships must be explicit when they affect ownership, supersession, amendment, required reading order, source incorporation, migration, or implementation gating.
RATIONALE: Hidden cross-folder control creates source drift.
ENFORCEMENT: Use metadata, relationship objects, registry entries, or scoped amendments.

---

SECTION_ID: DUPLICATE_TRUTH_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DUPLICATE_TRUTH_PREVENTION
- DRIFT_CONTROL

DUPLICATE_TRUTH_TEST:
Duplicate truth exists only when two or more source documents:
- have `STATUS: ACTIVE`
- declare overlapping `PRIMARY_SCOPE` or `OWNS` values
- are not separated by `DOES_NOT_OWN`
- are not resolved by `SUPERSEDES` or `SUPERSEDED_BY`
- are not resolved by `ACTIVE_AMENDMENTS`
- are not routed by an ACTIVE registry or routing document

DUPLICATE_TRUTH_RULE:
Duplicated topic is allowed.

DUPLICATE_TRUTH_RULE:
Duplicate current truth is prohibited.

DUPLICATE_TRUTH_RULE:
If duplicate truth is suspected, apply DUPLICATE_TRUTH_TEST before deciding control.

DUPLICATE_TRUTH_RULE:
If the test remains unresolved, the next action must be one of:
- update metadata
- create or update a registry
- create a scoped CHANGE document
- create supersession metadata
- move the misplaced file
- mark one document SUPERSEDED
- mark one document HISTORICAL
- mark one document REJECTED
- name the conflict as unresolved

RULE_TYPE: REQUIREMENT
RULE_ID: DUPLICATE_TRUTH_REQUIRES_METADATA_TEST
APPLIES_TO:
- DOMAIN_FOLDERS
- SOURCE_DISCOVERY
- CONFLICT_RESOLUTION
STATEMENT: Suspected duplicate truth must be evaluated through status, scope, ownership, non-ownership, supersession, amendment, and registry metadata.
RATIONALE: Duplicate topic is not duplicate truth; duplicate authority is.
ENFORCEMENT: Do not resolve duplicate truth through memory, title similarity, folder preference, file recency, or perceived document quality.

---

SECTION_ID: DOMAIN_FOLDER_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- DRIFT_CONTROL

ANTI_PATTERN:
Using folder location as proof of source authority.

ANTI_PATTERN:
Creating `misc`, `temp`, `latest`, `final`, or vague source folders.

ANTI_PATTERN:
Placing documents by topic mention instead of primary ownership.

ANTI_PATTERN:
Creating a domain registry that only repeats file names.

ANTI_PATTERN:
Allowing multiple folders to define current truth for the same scope without explicit routing.

ANTI_PATTERN:
Moving source documents without checking metadata, dependencies, registries, supersession, and related docs.

ANTI_PATTERN:
Using implementation folders as doctrine folders without explicit source scope.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines folders as source-discovery boundaries, not automatic authority.
- The document defines source domains through metadata.
- The document defines folder naming rules.
- The document defines file placement rules.
- The document defines when domain folders require registries.
- The document defines routing ambiguity tests.
- The document defines cross-folder control rules.
- The document defines duplicate truth prevention.
- The document blocks folder-location-based truth selection.
- The document does not define product architecture.
- The document does not define implementation plans.
- The document aligns with README, ZPE-SPEC-1, ZPE-001, and ZPE-002.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: FOLDERS_ROUTE_METADATA_CONTROLS
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: Repository folders route source discovery; document metadata controls source authority.
RATIONALE: Folder structure is navigational. Metadata is authoritative.
ENFORCEMENT: If folder structure and metadata conflict, name the mismatch and use metadata until source cleanup resolves it.

RULE_TYPE: INVARIANT
RULE_ID: PATH_NEVER_OVERRIDES_METADATA
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: File path must not override `DOC_ID`, `STATUS`, `PRIMARY_SCOPE`, `OWNS`, `DOES_NOT_OWN`, `DEPENDS_ON`, `SUPERSEDES`, `SUPERSEDED_BY`, or `ACTIVE_AMENDMENTS`.
RATIONALE: Path is a retrieval hint, not a source-control field.
ENFORCEMENT: Source decisions based on path alone are invalid.