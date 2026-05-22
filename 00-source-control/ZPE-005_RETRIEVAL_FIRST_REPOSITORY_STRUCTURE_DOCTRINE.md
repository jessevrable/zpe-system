DOC_ID: ZPE-005
DOC_TITLE: Retrieval-First Repository Structure Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-22
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
- AI_OPTIMIZED_REPOSITORY_LAYOUT
- SOURCE_FAMILY_ROUTING
- AUTHORITY_LANE_FOLDERING
- REPOSITORY_MIGRATION_CONTROL
- RETRIEVAL_FIRST_SOURCE_CREATION
- SOURCE_FOLDER_PURPOSES

OWNS:
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_PURPOSE
- TARGET_REPOSITORY_STRUCTURE
- SOURCE_FAMILY_FOLDER_RULES
- AUTHORITY_LANE_FOLDER_RULES
- MIGRATION_PHASE_RULES
- OPTION_B_MIGRATION_RULES
- DOC_ID_RECLASSIFICATION_RULES
- SOURCE_INDEX_REQUIREMENTS
- SOURCE_CREATION_UPDATE_REQUIREMENTS
- MIGRATION_COMPLETION_CRITERIA
- RETRIEVAL_FIRST_STRUCTURE_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_ARCHITECTURE_CONTRACTS
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULE_DEFINITIONS
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- RETRIEVAL_FIRST
- AI_ROUTING
- REPOSITORY_STRUCTURE
- SOURCE_MIGRATION
- AUTHORITY_LANES
- SOURCE_INDEXES
- DRIFT_CONTROL

---

SECTION_ID: RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
- AI_OPTIMIZED_REPOSITORY_LAYOUT

STATEMENT:
ZPE-005 defines the retrieval-first repository structure for the Zimmerman Performance Engine source system so AI systems can route work requests, behavior questions, source creation, source modification, build planning, and drift investigation to the correct source families, authority lanes, indexes, maps, and controlling documents without relying on file-title guessing, conversational memory, or human-oriented folder browsing.

GOALS:
- DEFINE_RETRIEVAL_FIRST_REPOSITORY_LAYOUT
- DEFINE_SOURCE_FAMILY_FOLDERS
- DEFINE_AUTHORITY_LANE_FOLDERS
- DEFINE_REGISTRY_LAYER_REQUIREMENTS
- DEFINE_DOMAIN_SOURCE_INDEX_REQUIREMENTS
- DEFINE_OPTION_B_MIGRATION_PATH
- ENABLE_DETERMINISTIC_AI_SOURCE_ROUTING
- ENABLE_CONTROLLED_DOC_ID_RECLASSIFICATION
- PREVENT_HUMAN_TOPIC_FOLDER_DRIFT
- PREVENT_APP_FOLDER_OVERLOAD
- PREVENT_UNINDEXED_SOURCE_GROWTH
- PREVENT_DUPLICATE_CURRENT_TRUTH_DURING_MIGRATION

NON_GOALS:
- DEFINE_DOMAIN_RUNTIME_BEHAVIOR
- DEFINE_APPLICATION_FEATURES
- DEFINE_BUSINESS_RULES
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_IMPLEMENTATION
- DEFINE_BACKEND_IMPLEMENTATION
- EXECUTE_IMPLEMENTATION
- DEFINE_FULL_BUILD_SEQUENCE

DOCTRINE:
The repository is built primarily for AI retrieval, interpretation, maintenance, and source-controlled reasoning.

DOCTRINE:
Human readability matters, but source routing reliability for AI systems has priority over human-topic browsing convenience.

DOCTRINE:
Folders must organize source by retrieval function, source family, and authority lane rather than casual topic grouping.

DOCTRINE:
Every dense source family requires a maintained source index.

DOCTRINE:
Every future source creation workflow must update the relevant source indexes, routing maps, and dependency maps when the new source changes routing, authority, behavior explanation, or build readiness.

RULE_TYPE: INVARIANT
RULE_ID: REPOSITORY_STRUCTURE_OPTIMIZES_AI_RETRIEVAL
APPLIES_TO:
- REPOSITORY_STRUCTURE
- SOURCE_DISCOVERY
- AI_RESPONSES
STATEMENT: Repository structure must optimize deterministic AI source retrieval before human browsing convenience.
RATIONALE: The repository exists to prevent AI drift across long-running architecture and implementation work.
ENFORCEMENT: Folder placement, index design, source migration, and source creation must prioritize routing accuracy.

---

SECTION_ID: TARGET_REPOSITORY_STRUCTURE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
- SOURCE_FOLDER_PURPOSES

TARGET_STRUCTURE:
README.md

TARGET_STRUCTURE:
00-source-control/
- Source grammar, source registry doctrine, source status doctrine, folder doctrine, change control doctrine, and retrieval-first repository structure doctrine.

TARGET_STRUCTURE:
01-registries/
- Repository-wide source index, work-type routing index, behavior-topic routing index, authority-lane routing index, source-creation protocol index, and planned source roadmap when approved.

TARGET_STRUCTURE:
02-vocabulary/
- Canonical vocabulary documents and semantic-stability documents.

TARGET_STRUCTURE:
03-system-graph/
- System graph grammar, relationship maps, dependency maps, authority-flow maps, and source dependency maps.

TARGET_STRUCTURE:
10-domains/
- Current source-family domains grouped by authority lane and operational behavior ownership.

TARGET_STRUCTURE:
20-build-readiness/
- Future implementation readiness indexes, build target routing, and build sequence material after implementation planning is explicitly approved.

TARGET_STRUCTURE:
80-generated-inventory/
- Machine-generated source inventories and navigation-only outputs.

TARGET_STRUCTURE:
90-archive/
- Historical, superseded, rejected, or retired source material retained for traceability.

RULE_TYPE: REQUIREMENT
RULE_ID: TOP_LEVEL_FOLDERS_HAVE_RETRIEVAL_PURPOSE
APPLIES_TO:
- REPOSITORY_STRUCTURE
- SOURCE_FOLDER_PURPOSES
STATEMENT: Each top-level folder must have a retrieval purpose that tells AI systems how to route work before interpreting source truth.
RATIONALE: Folder structure participates in AI source routing.
ENFORCEMENT: New top-level folders require retrieval-purpose justification and source-control alignment.

---

SECTION_ID: SOURCE_FAMILY_FOLDER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_FAMILY_ROUTING
- SOURCE_FOLDER_PURPOSES

SOURCE_FAMILY_DEF:
A source family is a group of source documents that serve the same retrieval function or authority lane, such as source-control doctrine, registries, vocabulary, system graph, application boundary, activity workflows, authorization, truth semantics, synchronization, computation, exceptions, or build readiness.

SOURCE_FAMILY_RULE:
Source families must be represented through retrieval-first folders when the family contains or is expected to contain multiple documents.

SOURCE_FAMILY_RULE:
A source family folder must contain a source index when it contains multiple current documents, adjacent concepts, numbering sequences, or behavior routes.

SOURCE_FAMILY_RULE:
Source family indexes must route to owning documents without replacing their metadata or behavioral authority.

SOURCE_FAMILY_RULE:
Source family folders must not group documents only because they are generally app-related, generally runtime-related, or generally convenient for humans.

RULE_TYPE: REQUIREMENT
RULE_ID: DENSE_SOURCE_FAMILIES_REQUIRE_INDEXES
APPLIES_TO:
- SOURCE_FAMILY_FOLDERS
- SOURCE_DISCOVERY
STATEMENT: Dense source families require maintained source indexes that identify current documents, routing purpose, read conditions, and next-number or next-source status when applicable.
RATIONALE: Dense source families cannot rely on folder inspection and title matching alone.
ENFORCEMENT: Do not add additional documents to a dense source family without updating or creating its source index.

---

SECTION_ID: AUTHORITY_LANE_FOLDER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_LANE_FOLDERING
- DOMAIN_FOLDERING
- SOURCE_DISCOVERY

AUTHORITY_LANE_DEF:
An authority lane is a source family organized by the behavior or source authority it controls, not by broad product area or UI surface.

APPROVED_INITIAL_DOMAIN_LANES:
- app
- activity
- outputs
- authorization
- truth
- synchronization
- computation
- exceptions

DOMAIN_LANE_RULE:
Application boundary and runtime boundary source belongs in `10-domains/app/`.

DOMAIN_LANE_RULE:
Activity entry, activity metrics, activity state, activity correction, and activity audit source belongs in `10-domains/activity/`.

DOMAIN_LANE_RULE:
Shared output consumption, export/report consumption, and output reconciliation source belongs in `10-domains/outputs/` unless an ACTIVE source defines a more specific lane.

DOMAIN_LANE_RULE:
Visibility authorization, action authorization, mutation authority, workflow execution authority, role boundaries, and scope boundaries belong in `10-domains/authorization/`.

DOMAIN_LANE_RULE:
Operational truth, freshness, officiality, validity, invalidation, lifecycle, restoration, survivability, and state retirement source belongs in `10-domains/truth/`.

DOMAIN_LANE_RULE:
Synchronization topology, propagation topology, recalculation topology, refresh orchestration, dependency propagation, and blast-radius source belongs in `10-domains/synchronization/`.

DOMAIN_LANE_RULE:
Derived state, computational authority, canonical calculation ownership, authoritative aggregation, and derivative ownership source belongs in `10-domains/computation/`.

DOMAIN_LANE_RULE:
Operational exception governance, override governance, temporary deviation, emergency deviation, exception continuity, and exception expiration source belongs in `10-domains/exceptions/`.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_LANES_BEAT_BROAD_APP_BUCKETS
APPLIES_TO:
- DOMAIN_FOLDERING
- APP_SOURCE_MIGRATION
STATEMENT: Authority-lane folders control placement over broad app-related grouping when a document owns a specific operational behavior lane.
RATIONALE: Broad app folders overload retrieval and cause AI routing ambiguity.
ENFORCEMENT: Documents formerly located in broad app folders must migrate to their true authority lane during Option B migration.

---

SECTION_ID: OPTION_B_MIGRATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REPOSITORY_MIGRATION_CONTROL
- OPTION_B_MIGRATION
- SOURCE_LIFECYCLE_CONTROL

OPTION_B_MIGRATION_DEF:
Option B migration is the controlled source-system migration where existing documents are moved into retrieval-first folders, reclassified into true authority lanes, and assigned new source-family DOC_ID values when the old DOC_ID reflects an obsolete broad source family.

OPTION_B_RULE:
Option B migration may re-home and rename documents when the new DOC_ID better represents the document's true source family and retrieval lane.

OPTION_B_RULE:
Option B migration must preserve traceability from old DOC_ID to new DOC_ID through supersession metadata, migration indexes, source maps, or archive records.

OPTION_B_RULE:
Option B migration must not leave old and new documents as simultaneous ACTIVE current truth for the same scope.

OPTION_B_RULE:
Option B migration must process documents one by one or in explicitly bounded batches.

OPTION_B_RULE:
Option B migration must verify each migrated document by reading it back from the repository branch after creation or update.

MIGRATION_ACTION_VALUES:
- MIGRATE_AS_CURRENT
- SUPERSEDE_WITH_NEW_DOC
- ARCHIVE_AS_HISTORICAL
- REJECT_OR_REMOVE_IF_NOT_VALID_SOURCE

RULE_TYPE: REQUIREMENT
RULE_ID: OPTION_B_REQUIRES_TRACEABLE_RECLASSIFICATION
APPLIES_TO:
- SOURCE_MIGRATION
- DOC_ID_RECLASSIFICATION
STATEMENT: Re-homing and renaming an existing document into a new source family requires traceable reclassification from the old DOC_ID to the new DOC_ID.
RATIONALE: Retrieval-first naming must not erase source history or create duplicate current truth.
ENFORCEMENT: Every reclassified document must identify its old source identity and current source identity through supersession or migration tracking.

RULE_TYPE: INVARIANT
RULE_ID: NO_DUPLICATE_ACTIVE_TRUTH_DURING_MIGRATION
APPLIES_TO:
- SOURCE_MIGRATION
- CURRENT_TRUTH_SELECTION
STATEMENT: Option B migration must not leave two ACTIVE source documents controlling the same scope after migration completion.
RATIONALE: Retrieval-first structure cannot create competing truth.
ENFORCEMENT: Old sources must be superseded, archived, rejected, or removed from active routing when replacement sources become current.

---

SECTION_ID: DOC_ID_RECLASSIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOC_ID_RECLASSIFICATION
- SOURCE_FAMILY_ROUTING

DOC_ID_RECLASSIFICATION_RULE:
A DOC_ID may change during Option B migration when the previous DOC_ID encodes an obsolete source family or broad folder bucket.

DOC_ID_RECLASSIFICATION_RULE:
The new DOC_ID must reflect the target authority lane or source family.

DOC_ID_RECLASSIFICATION_RULE:
The old DOC_ID must not be reused for new unrelated source.

DOC_ID_RECLASSIFICATION_RULE:
The migrated document's `SUPERSEDES` metadata must identify the old DOC_ID when a new DOC_ID replaces it.

DOC_ID_RECLASSIFICATION_RULE:
The old document, if retained, must identify `SUPERSEDED_BY` with the new DOC_ID or be removed only when repository history and migration records sufficiently preserve traceability.

INITIAL_DOC_ID_FAMILIES:
- ZPE-APP
- ZPE-ACTIVITY
- ZPE-OUTPUT
- ZPE-AUTH
- ZPE-TRUTH
- ZPE-SYNC
- ZPE-COMP
- ZPE-EXCEPTION
- ZPE-REGISTRY
- ZPE-VOCAB
- ZPE-GRAPH
- ZPE-BUILD

RULE_TYPE: REQUIREMENT
RULE_ID: DOC_ID_FAMILY_MUST_MATCH_SOURCE_FAMILY
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_MIGRATION
STATEMENT: New or reclassified DOC_ID family values must match the document's source family or authority lane.
RATIONALE: DOC_ID values participate in AI retrieval and must not preserve obsolete broad buckets.
ENFORCEMENT: Option B migration should rename broad APP documents into source-family DOC_ID values when they control a narrower authority lane.

---

SECTION_ID: SOURCE_INDEX_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_INDEX_REQUIREMENTS
- AI_RETRIEVAL_ROUTING

REQUIRED_INDEX_TYPES:
- REPOSITORY_SOURCE_INDEX
- WORK_TYPE_ROUTING_INDEX
- BEHAVIOR_TOPIC_ROUTING_INDEX
- AUTHORITY_LANE_ROUTING_INDEX
- SOURCE_CREATION_PROTOCOL_INDEX
- DOMAIN_SOURCE_INDEX

REPOSITORY_SOURCE_INDEX_DEF:
A maintained index that routes source families and points AI sessions to the correct family index, domain index, or controlling source document.

WORK_TYPE_ROUTING_INDEX_DEF:
A maintained index that maps user work types to minimum required reading sets and routing confidence requirements.

BEHAVIOR_TOPIC_ROUTING_INDEX_DEF:
A maintained index that maps system behavior questions to controlling source documents, verifying source documents, and non-controlling context.

AUTHORITY_LANE_ROUTING_INDEX_DEF:
A maintained index that maps authority concepts to controlling source documents by authority lane.

SOURCE_CREATION_PROTOCOL_INDEX_DEF:
A maintained index/checklist that defines required read, create, verify, update, and map steps for future source document creation or modification.

DOMAIN_SOURCE_INDEX_DEF:
A maintained index inside a source family or domain folder that routes documents within that family and tracks current numbering or next-source status when applicable.

RULE_TYPE: REQUIREMENT
RULE_ID: RETRIEVAL_FIRST_REPO_REQUIRES_ROUTING_LAYER
APPLIES_TO:
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: A retrieval-first repository requires a routing layer made of repository, work-type, behavior-topic, authority-lane, source-creation, and domain source indexes.
RATIONALE: Metadata and folders alone are not sufficient for a mature AI-maintained source system.
ENFORCEMENT: Migration is incomplete until the required routing indexes exist or an ACTIVE source explicitly defers them.

---

SECTION_ID: SOURCE_CREATION_UPDATE_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RETRIEVAL_FIRST_SOURCE_CREATION
- SOURCE_INDEX_MAINTENANCE
- SOURCE_MAP_MAINTENANCE

SOURCE_CREATION_SEQUENCE:
1. Classify work type.
2. Read README and source-control doctrine.
3. Read repository source index.
4. Read applicable work-type route.
5. Read applicable domain source index.
6. Confirm target folder.
7. Confirm DOC_ID family and next number.
8. Confirm ownership lane.
9. Produce skeleton checkpoint.
10. Generate full document.
11. Save or commit document.
12. Read document back from repository.
13. Update repository source index.
14. Update domain source index.
15. Update work-type route when relevant.
16. Update behavior-topic route when behavior is affected.
17. Update authority-lane route when authority is affected.
18. Update source dependency map when relationships change.
19. Update build-readiness index when implementation readiness changes.
20. Verify no duplicate active truth was created.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_CREATION_MUST_UPDATE_ROUTING
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Source creation or modification must update every affected index, route, and map required to keep future AI source retrieval deterministic.
RATIONALE: Source files without routing integration become hidden doctrine.
ENFORCEMENT: A new source document is incomplete until its required routing updates are completed or explicitly deferred by an ACTIVE source decision.

---

SECTION_ID: MIGRATION_PHASE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REPOSITORY_MIGRATION_CONTROL
- MIGRATION_SEQUENCE

MIGRATION_PHASES:
1. Create migration branch.
2. Create retrieval-first repository structure doctrine.
3. Rewrite or move source-control doctrine into `00-source-control/`.
4. Create required registry/routing layer in `01-registries/`.
5. Move vocabulary source into `02-vocabulary/`.
6. Move system graph source into `03-system-graph/`.
7. Reclassify and migrate app-folder documents into authority-lane domain folders.
8. Create or update domain source indexes.
9. Create or update source dependency maps.
10. Update README bootstrap protocol.
11. Archive or supersede obsolete old-path source documents.
12. Verify all active source routes.
13. Open migration PR for approval.
14. Merge only after acceptance criteria pass.

MIGRATION_RULE:
Main branch remains the current source of truth until the migration branch is completed, reviewed, and merged.

MIGRATION_RULE:
Partially migrated branch content must not be treated as final source truth until migration acceptance criteria pass.

RULE_TYPE: REQUIREMENT
RULE_ID: MIGRATION_BRANCH_REQUIRED_FOR_RETRIEVAL_FIRST_RESTRUCTURE
APPLIES_TO:
- REPOSITORY_MIGRATION
STATEMENT: Retrieval-first repository restructure must occur on a migration branch before merge to main.
RATIONALE: Partial migration must not destabilize current source truth.
ENFORCEMENT: Do not perform broad retrieval-first source moves directly on main.

---

SECTION_ID: MIGRATION_COMPLETION_CRITERIA
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- REPOSITORY_MIGRATION_CONTROL
- QUALITY_CONTROL

MIGRATION_ACCEPTANCE_CRITERIA:
- README points to the retrieval-first source discovery flow.
- `00-source-control/` contains current governing source-control doctrine.
- `01-registries/` contains required routing indexes or explicitly deferred routing indexes.
- `02-vocabulary/` contains current vocabulary source.
- `03-system-graph/` contains current graph and dependency-map source.
- `10-domains/` contains current domain source organized by authority lane.
- Every active source document appears in the repository source index.
- Every domain folder with multiple current documents has a source index.
- Every moved or renamed document has traceability from old path/DOC_ID to new path/DOC_ID.
- No obsolete old-path document remains ACTIVE for a scope now controlled by a migrated document.
- Behavior-topic routing exists for major current behavior topics or is explicitly deferred.
- Authority-lane routing exists for major authority concepts or is explicitly deferred.
- Source creation protocol defines future index/map update requirements.
- Source dependency map reflects current source relationships or is explicitly deferred.
- Migration branch is verified by direct file reads after migration.

VALIDATION_STATEMENT:
Retrieval-first migration is complete only when a future AI session can route source discovery, behavior explanation, source creation, and build-planning preparation through indexes and authority-lane folders without relying on old folder assumptions, broad app grouping, conversational memory, or title-based guessing.

---

SECTION_ID: RETRIEVAL_FIRST_STRUCTURE_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- REPOSITORY_STRUCTURE

ANTI_PATTERN:
Keeping broad app-related documents in one overloaded app folder when they control distinct authority lanes.

ANTI_PATTERN:
Creating future placeholder documents that appear to define doctrine before their scope is actually ready.

ANTI_PATTERN:
Renaming documents without supersession or migration traceability.

ANTI_PATTERN:
Moving files without updating routing indexes.

ANTI_PATTERN:
Letting old and new source paths remain simultaneously active for the same scope.

ANTI_PATTERN:
Treating folder cleanup as cosmetic rather than source-control migration.

ANTI_PATTERN:
Continuing domain definition work while the source-routing foundation is known to be inadequate.

RULE_TYPE: ANTI_PATTERN
RULE_ID: HUMAN_BROWSING_STRUCTURE_OVER_AI_RETRIEVAL_STRUCTURE
APPLIES_TO:
- REPOSITORY_STRUCTURE
- SOURCE_DISCOVERY
STATEMENT: Structuring source primarily for human browsing convenience when AI retrieval requires a different structure is prohibited.
RATIONALE: ZPE source exists to support durable AI interpretation and maintenance.
ENFORCEMENT: Use retrieval-first folder and index design when human convenience conflicts with AI routing reliability.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
- AI_RETRIEVAL
- SOURCE_MIGRATION

RULE_TYPE: INVARIANT
RULE_ID: RETRIEVAL_FIRST_STRUCTURE_IS_SOURCE_CONTROL_INFRASTRUCTURE
APPLIES_TO:
- REPOSITORY_STRUCTURE
- SOURCE_DISCOVERY
- SOURCE_DOCUMENT_CREATION
- SOURCE_MIGRATION
STATEMENT: Retrieval-first repository structure is source-control infrastructure, not cosmetic organization.
RATIONALE: Folder structure, indexes, maps, routes, and DOC_ID families determine whether AI systems can reliably locate and apply current doctrine.
ENFORCEMENT: Changes to retrieval-first structure must be classified, traceable, indexed, and verified.

RULE_TYPE: INVARIANT
RULE_ID: OPTION_B_MIGRATION_REQUIRES_CLEAN_CURRENT_TRUTH
APPLIES_TO:
- SOURCE_MIGRATION
- CURRENT_TRUTH_SELECTION
STATEMENT: Option B migration must produce clean current truth in the new retrieval-first structure without leaving obsolete broad-folder source as competing active doctrine.
RATIONALE: The migration exists to eliminate routing ambiguity, not preserve it under new paths.
ENFORCEMENT: Migration is not complete until old active paths are superseded, archived, rejected, or removed from current routing.