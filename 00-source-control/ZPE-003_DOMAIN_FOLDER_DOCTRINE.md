DOC_ID: ZPE-003
DOC_TITLE: Domain Folder Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 2.0
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- RETRIEVAL_FIRST_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL
- SOURCE_FAMILY_FOLDER_CONTROL
- AUTHORITY_LANE_FOLDER_CONTROL
- DOMAIN_BOUNDARY_CONTROL
- FOLDER_OWNERSHIP_RULES
- CROSS_FOLDER_SOURCE_CONTROL
- DUPLICATE_TRUTH_PREVENTION

OWNS:
- DOMAIN_FOLDER_PURPOSE
- RETRIEVAL_FIRST_FOLDER_RULES
- TOP_LEVEL_FOLDER_RULES
- SOURCE_FAMILY_FOLDER_RULES
- AUTHORITY_LANE_FOLDER_RULES
- FOLDER_NAMING_RULES
- FOLDER_OWNERSHIP_RULES
- CROSS_FOLDER_BOUNDARY_RULES
- DOMAIN_INDEX_REQUIREMENTS
- FILE_PLACEMENT_RULES
- DUPLICATE_TRUTH_RULES
- FOLDER_MIGRATION_RULES

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- RULE_GRAMMAR
- SECTION_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_PURPOSE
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
- ZPE-005

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- DOMAIN_FOLDERS
- RETRIEVAL_FIRST
- REPOSITORY_STRUCTURE
- SOURCE_DISCOVERY
- AUTHORITY_LANES
- DOMAIN_BOUNDARIES
- DUPLICATE_TRUTH_PREVENTION
- DRIFT_CONTROL

---

SECTION_ID: DOMAIN_FOLDER_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- RETRIEVAL_FIRST_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL

STATEMENT:
ZPE-003 defines how repository folders represent retrieval-first source-discovery boundaries, source-family lanes, authority-lane domains, cross-folder control relationships, and file placement rules so AI systems can locate controlling source without relying on broad topic folders, title guessing, or conversational memory.

GOALS:
- DEFINE_FOLDERS_AS_RETRIEVAL_BOUNDARIES
- DEFINE_METADATA_AS_AUTHORITY_BOUNDARY
- DEFINE_RETRIEVAL_FIRST_FOLDER_RULES
- DEFINE_SOURCE_FAMILY_FOLDER_RULES
- DEFINE_AUTHORITY_LANE_FOLDER_RULES
- DEFINE_FILE_PLACEMENT_RULES
- DEFINE_DOMAIN_INDEX_REQUIREMENTS
- PREVENT_BROAD_APP_FOLDER_OVERLOAD
- PREVENT_DUPLICATE_CURRENT_TRUTH
- SUPPORT_OPTION_B_MIGRATION

NON_GOALS:
- DEFINE_PRODUCT_ARCHITECTURE
- DEFINE_DOMAIN_SPECIFIC_CONTRACTS
- DEFINE_IMPLEMENTATION_PLANS
- DEFINE_FIRESTORE_COLLECTIONS
- DEFINE_FRONTEND_OR_BACKEND_CODE
- REPLACE_DOCUMENT_METADATA
- REPLACE_SOURCE_REGISTRY_DOCTRINE
- REPLACE_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE

DOCTRINE:
A folder is a retrieval boundary and source-discovery aid, not automatic source authority.

DOCTRINE:
Document metadata controls source authority.

DOCTRINE:
Retrieval-first folders must reduce AI routing ambiguity by grouping documents according to retrieval function, source family, and authority lane.

DOCTRINE:
Broad human-topic buckets are prohibited when they hide distinct authority lanes.

DOCTRINE:
A folder must not contain competing current truth without registry routing, amendment metadata, supersession metadata, or explicit ownership narrowing.

RULE_TYPE: INVARIANT
RULE_ID: FOLDERS_ROUTE_METADATA_CONTROLS
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
- REPOSITORY_STRUCTURE
STATEMENT: Repository folders route source discovery; document metadata controls source authority.
RATIONALE: Folder structure is navigational and retrieval-oriented. Metadata is authoritative.
ENFORCEMENT: If folder structure and metadata conflict, name the mismatch and use metadata until source cleanup resolves it.

---

SECTION_ID: DOMAIN_FOLDER_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL
- RETRIEVAL_FIRST_FOLDER_DOCTRINE

SOURCE_DOMAIN_DEF:
A source domain is a bounded architecture concern identified by source document metadata through `PRIMARY_SCOPE`, `OWNS`, and `DOES_NOT_OWN`.

SOURCE_FAMILY_DEF:
A source family is a group of source documents that serve the same retrieval function or authority lane.

DOMAIN_FOLDER_DEF:
A domain folder is a repository folder used to group source documents for source discovery within one source domain or authority lane.

AUTHORITY_LANE_FOLDER_DEF:
An authority-lane folder is a domain folder organized by the behavior or source authority it controls, not by broad product area or UI surface.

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
Routing ambiguity exists when repository path, source metadata, and maintained indexes cannot identify one controlling source path or reading route for a requested scope.

---

SECTION_ID: TOP_LEVEL_FOLDER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RETRIEVAL_FIRST_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL

APPROVED_TOP_LEVEL_FOLDERS:
- 00-source-control
- 01-registries
- 02-vocabulary
- 03-system-graph
- 10-domains
- 20-build-readiness
- 80-generated-inventory
- 90-archive

TOP_LEVEL_FOLDER_RULE:
`00-source-control/` contains source grammar, registry doctrine, status doctrine, folder doctrine, change control doctrine, and retrieval-first repository structure doctrine.

TOP_LEVEL_FOLDER_RULE:
`01-registries/` contains maintained source indexes and routing maps.

TOP_LEVEL_FOLDER_RULE:
`02-vocabulary/` contains canonical vocabulary and semantic-stability documents.

TOP_LEVEL_FOLDER_RULE:
`03-system-graph/` contains system graph grammar, relationship maps, dependency maps, authority-flow maps, and source dependency maps.

TOP_LEVEL_FOLDER_RULE:
`10-domains/` contains current source-family domains grouped by authority lane and operational behavior ownership.

TOP_LEVEL_FOLDER_RULE:
`20-build-readiness/` contains implementation-readiness and build-target routing documents only when source-control doctrine permits build-readiness definition.

TOP_LEVEL_FOLDER_RULE:
`80-generated-inventory/` contains generated inventory and navigation-only outputs.

TOP_LEVEL_FOLDER_RULE:
`90-archive/` contains historical, superseded, rejected, or retired source material retained for traceability.

RULE_TYPE: REQUIREMENT
RULE_ID: TOP_LEVEL_FOLDER_PURPOSE_REQUIRED
APPLIES_TO:
- REPOSITORY_STRUCTURE
STATEMENT: Every top-level folder must have a source-discovery purpose defined by ACTIVE source doctrine.
RATIONALE: Top-level folder names are part of AI routing.
ENFORCEMENT: Do not create top-level folders without retrieval-purpose authority.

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
When folder location and document metadata conflict, document metadata controls until corrected, superseded, migrated, or explicitly routed by an ACTIVE index.

RULE_TYPE: INVARIANT
RULE_ID: FOLDER_LOCATION_NOT_AUTHORITY
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: Folder location does not grant source authority.
RATIONALE: Metadata defines control; folders route discovery.
ENFORCEMENT: Do not treat a file as controlling source based only on its folder path.

RULE_TYPE: INVARIANT
RULE_ID: PATH_NEVER_OVERRIDES_METADATA
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: File path must not override `DOC_ID`, `STATUS`, `PRIMARY_SCOPE`, `OWNS`, `DOES_NOT_OWN`, `DEPENDS_ON`, `SUPERSEDES`, `SUPERSEDED_BY`, or `ACTIVE_AMENDMENTS`.
RATIONALE: Path is a retrieval hint, not a source-control field.
ENFORCEMENT: Source decisions based on path alone are invalid.

---

SECTION_ID: AUTHORITY_LANE_FOLDER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_LANE_FOLDER_CONTROL
- SOURCE_FAMILY_FOLDER_CONTROL
- DOMAIN_BOUNDARY_CONTROL

APPROVED_INITIAL_AUTHORITY_LANE_FOLDERS:
- 10-domains/app
- 10-domains/activity
- 10-domains/outputs
- 10-domains/authorization
- 10-domains/truth
- 10-domains/synchronization
- 10-domains/computation
- 10-domains/exceptions

AUTHORITY_LANE_RULE:
Application boundary and runtime boundary source belongs in `10-domains/app/`.

AUTHORITY_LANE_RULE:
Activity entry, activity metrics, activity state, activity correction, and activity audit source belongs in `10-domains/activity/`.

AUTHORITY_LANE_RULE:
Shared output consumption, export/report consumption, and output reconciliation source belongs in `10-domains/outputs/` unless an ACTIVE source defines a more specific lane.

AUTHORITY_LANE_RULE:
Visibility authorization, action authorization, mutation authority, workflow execution authority, role boundaries, and scope boundaries belong in `10-domains/authorization/`.

AUTHORITY_LANE_RULE:
Operational truth, freshness, officiality, validity, invalidation, lifecycle, restoration, survivability, and state retirement source belongs in `10-domains/truth/`.

AUTHORITY_LANE_RULE:
Synchronization topology, propagation topology, recalculation topology, refresh orchestration, dependency propagation, and blast-radius source belongs in `10-domains/synchronization/`.

AUTHORITY_LANE_RULE:
Derived state, computational authority, canonical calculation ownership, authoritative aggregation, and derivative ownership source belongs in `10-domains/computation/`.

AUTHORITY_LANE_RULE:
Operational exception governance, override governance, temporary deviation, emergency deviation, exception continuity, and exception expiration source belongs in `10-domains/exceptions/`.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_LANE_PLACEMENT_BEATS_BROAD_TOPIC_PLACEMENT
APPLIES_TO:
- DOMAIN_FOLDERING
- SOURCE_DOCUMENT_CREATION
- SOURCE_MIGRATION
STATEMENT: Authority-lane placement controls over broad topic or broad application grouping when a document owns a specific operational behavior lane.
RATIONALE: Authority-lane folders improve AI retrieval by making behavior ownership visible through structure and indexes.
ENFORCEMENT: Documents with specific authority-lane ownership must be placed in their authority-lane folder.

---

SECTION_ID: FOLDER_NAMING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FOLDER_NAMING_RULES
- REPOSITORY_STRUCTURE_CONTROL

APPROVED_FOLDER_NAME_PATTERN:
- lowercase-kebab-case
- retrieval-prefix-plus-kebab-case for top-level retrieval folders

FOLDER_NAMING_RULE:
Folder names must identify source-discovery purpose, not status, urgency, implementation sequence, or temporary planning state.

FOLDER_NAMING_RULE:
Top-level numeric prefixes are allowed only when they define retrieval order or source-family grouping under retrieval-first structure doctrine.

FOLDER_NAMING_RULE:
Folder names must not contain status words unless the folder is explicitly scoped as archive, generated inventory, or non-current material by ACTIVE doctrine.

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
- status-only names outside archive or generated scopes
- urgency-only names
- implementation-step-only names
- owner-name-only names
- date-only names

RULE_TYPE: REQUIREMENT
RULE_ID: FOLDER_NAMES_MUST_DECLARE_DISCOVERY_PURPOSE
APPLIES_TO:
- REPOSITORY_STRUCTURE_CONTROL
STATEMENT: Folder names must identify source-discovery purpose and must not rely on temporary state, urgency, or implementation timing.
RATIONALE: Folder names participate in retrieval and must remain durable.
ENFORCEMENT: Temporary grouping must be handled through document status, metadata, or scoped registry rules.

---

SECTION_ID: FILE_PLACEMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FILE_PLACEMENT_RULES
- SOURCE_DISCOVERY
- RETRIEVAL_FIRST_FOLDER_DOCTRINE

FILE_PLACEMENT_RULE:
A source document must be placed according to the scope it owns, not according to every topic it mentions.

FILE_PLACEMENT_RULE:
A source document owns a scope only when that scope appears in `PRIMARY_SCOPE` or `OWNS`.

FILE_PLACEMENT_RULE:
A source document does not own a scope listed in `DOES_NOT_OWN`, even if the file path or title references that scope.

FILE_PLACEMENT_RULE:
A source document that owns source-control behavior belongs in `00-source-control/`.

FILE_PLACEMENT_RULE:
A source document that owns registry, routing, or index behavior belongs in `01-registries/` unless it is one of the foundational source-control doctrines in `00-source-control/`.

FILE_PLACEMENT_RULE:
A source document that owns canonical vocabulary or semantic-stability terms belongs in `02-vocabulary/`.

FILE_PLACEMENT_RULE:
A source document that owns system graph, relationship, workflow grammar, authority-flow maps, dependency maps, or impact-analysis maps belongs in `03-system-graph/` unless an ACTIVE doctrine supersedes that placement.

FILE_PLACEMENT_RULE:
A source document that owns runtime domain behavior belongs in the appropriate `10-domains/` authority-lane folder.

FILE_PLACEMENT_RULE:
A source document that owns build readiness or build sequencing belongs in `20-build-readiness/` only when implementation planning or build-readiness definition is explicitly approved.

FILE_PLACEMENT_RULE:
Generated inventory belongs in `80-generated-inventory/` and must not control doctrine unless explicitly granted by ACTIVE source.

FILE_PLACEMENT_RULE:
Historical, superseded, rejected, or retired material retained for traceability belongs in `90-archive/`.

FILE_PLACEMENT_RULE:
If no existing folder corresponds to the document's primary owned scope, the next action must be one of:
- create a new authority-lane folder
- create or update a routing index
- amend folder doctrine
- revise document metadata
- stop and name the placement gap

RULE_TYPE: REQUIREMENT
RULE_ID: FILE_PLACEMENT_FOLLOWS_DECLARED_OWNERSHIP
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source documents must be placed according to declared ownership in `PRIMARY_SCOPE` and `OWNS`, not casual topic mentions, title wording, or implementation convenience.
RATIONALE: Topic references do not equal ownership.
ENFORCEMENT: Check `PRIMARY_SCOPE`, `OWNS`, and `DOES_NOT_OWN` before choosing a path.

---

SECTION_ID: DOMAIN_INDEX_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOMAIN_INDEX_REQUIREMENTS
- SOURCE_DISCOVERY
- DOMAIN_BOUNDARY_CONTROL

DOMAIN_INDEX_REQUIRED_WHEN:
- A domain folder contains multiple ACTIVE source documents.
- A domain folder contains numbered source documents.
- A domain folder contains adjacent or overlapping concepts.
- A domain folder contains current and non-current documents that could be confused without routing.
- A domain folder has required read order not fully resolved by metadata.
- A domain folder participates in behavior-topic or authority-lane routes.
- A domain folder is used during source creation or migration.

DOMAIN_INDEX_NOT_REQUIRED_WHEN:
- The folder contains exactly one ACTIVE source document.
- That ACTIVE document declares `OWNS` values that cover the folder's current source-discovery need.
- No other ACTIVE or approved-planning document overlaps the requested scope.
- No numbering, source creation, or behavior routing occurs inside the folder.

DOMAIN_INDEX_RULE:
Domain indexes must route discovery and numbering but must not replace owning source documents.

DOMAIN_INDEX_RULE:
Domain indexes must identify current documents, read conditions, ownership summaries, next-number status when applicable, and non-controlling context.

RULE_TYPE: REQUIREMENT
RULE_ID: DOMAIN_INDEX_REQUIRED_FOR_AUTHORITY_LANE_FOLDERS
APPLIES_TO:
- AUTHORITY_LANE_FOLDERS
- SOURCE_DISCOVERY
STATEMENT: Authority-lane folders with multiple current documents or active numbering must have a domain source index.
RATIONALE: Authority-lane folders are retrieval infrastructure and require deterministic routing.
ENFORCEMENT: Do not add or migrate multiple active documents into an authority-lane folder without a domain index or explicit deferral.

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
Cross-folder references must use metadata fields, explicit relationship objects, or registry routes when they affect source interpretation.

CROSS_FOLDER_RULE:
Cross-folder references must not create ownership transfer unless ownership transfer is explicitly declared through `OWNS`, `DOES_NOT_OWN`, supersession metadata, scoped CHANGE, or migration source.

CROSS_FOLDER_RULE:
A document that amends, supersedes, constrains, or incorporates source in another folder must identify the target document, section, rule, workflow, or scope.

CROSS_FOLDER_RULE:
A source document may depend on another folder's source without owning that folder's domain.

CROSS_FOLDER_RULE:
When a workflow spans folders, graph grammar and routing indexes must identify participating source families.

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

SECTION_ID: FOLDER_MIGRATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_MIGRATION
- RETRIEVAL_FIRST_FOLDER_DOCTRINE

FOLDER_MIGRATION_RULE:
Option B migration may move and rename documents into retrieval-first folders when the old path or DOC_ID family reflects obsolete broad grouping.

FOLDER_MIGRATION_RULE:
Migration must preserve source traceability through supersession metadata, migration records, repository source indexes, or archive records.

FOLDER_MIGRATION_RULE:
A migrated replacement document must not leave the old source document active for the same scope.

FOLDER_MIGRATION_RULE:
Path migration without DOC_ID change is allowed when the DOC_ID family still matches source ownership.

FOLDER_MIGRATION_RULE:
DOC_ID reclassification is required when the old DOC_ID family materially misroutes future AI retrieval.

RULE_TYPE: REQUIREMENT
RULE_ID: FOLDER_MIGRATION_MUST_UPDATE_INDEXES
APPLIES_TO:
- SOURCE_MIGRATION
- SOURCE_INDEXES
STATEMENT: Moving or renaming source documents must update affected repository indexes, domain indexes, behavior-topic routes, authority-lane routes, and dependency maps.
RATIONALE: Moved source without updated routing becomes hidden doctrine.
ENFORCEMENT: Migration is incomplete until affected indexes and routes are updated or explicitly deferred by ACTIVE source.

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
Creating a domain registry that only repeats file names without routing conditions.

ANTI_PATTERN:
Allowing multiple folders to define current truth for the same scope without explicit routing.

ANTI_PATTERN:
Moving source documents without checking metadata, dependencies, registries, supersession, and related docs.

ANTI_PATTERN:
Using implementation folders as doctrine folders without explicit source scope.

ANTI_PATTERN:
Keeping broad app-related documents together when they control distinct authority lanes.

RULE_TYPE: ANTI_PATTERN
RULE_ID: BROAD_APP_FOLDER_OVERLOAD
APPLIES_TO:
- DOMAIN_FOLDERING
- APP_SOURCE_MIGRATION
STATEMENT: Keeping operational truth, authorization, synchronization, computation, activity workflow, shared output, and exception governance documents together only because they are app-related is prohibited.
RATIONALE: Broad app grouping hides authority lanes and causes AI routing ambiguity.
ENFORCEMENT: Reclassify broad app documents into their true retrieval-first authority-lane folders.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines folders as retrieval boundaries, not automatic authority.
- The document preserves metadata as source authority.
- The document defines retrieval-first top-level folders.
- The document defines source family and authority-lane folders.
- The document defines file placement rules for source-control, registry, vocabulary, graph, domain, build-readiness, generated inventory, and archive folders.
- The document defines when domain indexes are required.
- The document defines cross-folder control rules.
- The document defines duplicate truth prevention.
- The document defines migration rules for Option B restructuring.
- The document blocks folder-location-based truth selection.
- The document blocks broad app folder overload.
- The document does not define product architecture.
- The document does not define implementation plans.
- The document aligns with README, ZPE-SPEC-1, ZPE-001, ZPE-002, ZPE-004, and ZPE-005.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- DOMAIN_FOLDER_DOCTRINE
- REPOSITORY_STRUCTURE_CONTROL
- RETRIEVAL_FIRST_FOLDER_DOCTRINE

RULE_TYPE: INVARIANT
RULE_ID: RETRIEVAL_FIRST_FOLDERS_ROUTE_METADATA_CONTROLS
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_DISCOVERY
- REPOSITORY_STRUCTURE
STATEMENT: Retrieval-first folders route AI source discovery; document metadata controls source authority.
RATIONALE: Retrieval-first foldering improves source selection, but source truth still lives in explicit document metadata and owning source content.
ENFORCEMENT: If retrieval-first placement and metadata conflict, name the mismatch and perform source cleanup before relying on the path.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_LANE_STRUCTURE_PREVENTS_ROUTING_DRIFT
APPLIES_TO:
- DOMAIN_FOLDERS
- SOURCE_DISCOVERY
STATEMENT: Authority-lane folder structure must be used to prevent broad-topic grouping from obscuring controlling source ownership.
RATIONALE: AI retrieval requires knowing which behavior or authority lane a document controls before answering or building.
ENFORCEMENT: Source documents that control distinct authority lanes must not be hidden inside broad human-topic folders.