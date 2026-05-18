DOC_ID: ZPE-004
DOC_TITLE: Source Change Control Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 2.0
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_CHANGE_CONTROL
- CHANGE_DOCUMENT_BEHAVIOR
- AMENDMENT_CONTROL
- SOURCE_CLEANUP_CONTROL
- SOURCE_EDIT_BOUNDARIES
- CHANGE_APPROVAL_GATING
- CHANGE_INTEGRATION_ROUTING
- RETRIEVAL_FIRST_MIGRATION_CONTROL
- OPTION_B_RECLASSIFICATION_CONTROL
- INDEX_ROUTE_MAP_UPDATE_CONTROL

OWNS:
- SOURCE_CHANGE_DEFINITIONS
- CHANGE_CLASSIFICATION_RULES
- CHANGE_DOCUMENT_REQUIREMENTS
- DIRECT_EDIT_RULES
- AMENDMENT_RULES
- SOURCE_CLEANUP_RULES
- RETRIEVAL_FIRST_MIGRATION_RULES
- OPTION_B_RECLASSIFICATION_RULES
- INDEX_ROUTE_MAP_UPDATE_RULES
- CHANGE_APPROVAL_RULES
- CHANGE_INTEGRATION_ROUTING_RULES
- CHANGE_STATUS_PATH_RULES
- IMPLEMENTATION_GATE_RULES
- CHANGE_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_FOLDER_BEHAVIOR
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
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
- ZPE-003
- ZPE-005

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_CHANGE_CONTROL
- AMENDMENTS
- SOURCE_CLEANUP
- CHANGE_DOCUMENTS
- RETRIEVAL_FIRST
- OPTION_B_MIGRATION
- INDEX_MAINTENANCE
- ROUTING_UPDATES
- DRIFT_CONTROL
- AI_ALIGNMENT

---

SECTION_ID: CHANGE_CONTROL_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_CHANGE_CONTROL
- CHANGE_DOCUMENT_BEHAVIOR
- RETRIEVAL_FIRST_MIGRATION_CONTROL

STATEMENT:
ZPE-004 defines how source changes are classified, when direct edits are allowed, when scoped CHANGE documents are required, how amendments are controlled, how accepted changes are routed toward integration, how retrieval-first migration is controlled, and how index, route, and map updates are required when source changes affect AI retrieval.

GOALS:
- DEFINE_SOURCE_CHANGE_CLASSIFICATION
- DEFINE_DIRECT_EDIT_BOUNDARIES
- DEFINE_CHANGE_DOCUMENT_REQUIREMENTS
- DEFINE_AMENDMENT_CONTROL
- DEFINE_SOURCE_CLEANUP_CONTROL
- DEFINE_RETRIEVAL_FIRST_MIGRATION_CONTROL
- DEFINE_OPTION_B_RECLASSIFICATION_CONTROL
- DEFINE_INDEX_ROUTE_MAP_UPDATE_CONTROL
- DEFINE_CHANGE_APPROVAL_GATING
- DEFINE_IMPLEMENTATION_GATE_SEPARATION
- PREVENT_HIDDEN_ARCHITECTURE_CHANGE
- PREVENT_UNROUTED_SOURCE_CREATION
- PREVENT_DUPLICATE_CURRENT_TRUTH

NON_GOALS:
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_STATUS_BEHAVIOR
- DEFINE_SUPERSESSION_BEHAVIOR
- DEFINE_REGISTRY_BEHAVIOR
- DEFINE_FOLDER_BEHAVIOR
- DEFINE_RETRIEVAL_FIRST_STRUCTURE
- DEFINE_PRODUCT_ARCHITECTURE
- DEFINE_IMPLEMENTATION_PLANS
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_OR_BACKEND_CODE

---

SECTION_ID: CHANGE_CONTROL_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- SOURCE_CHANGE_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST_MIGRATION_CONTROL

DOCTRINE:
Source changes must be classified before source files are created, edited, moved, renamed, reclassified, integrated, archived, or superseded.

DOCTRINE:
Direct edits are allowed only when the edit does not require separate change traceability.

DOCTRINE:
Scoped CHANGE documents are required when a proposed change affects current truth, ownership, supersession, source routing, read order, implementation gating, or multiple source documents.

DOCTRINE:
Retrieval-first migration is a source-control event, not cosmetic folder cleanup.

DOCTRINE:
Option B reclassification is a controlled source migration that may change path, filename, DOC_ID family, and routing identity when the old classification misroutes AI retrieval.

DOCTRINE:
Accepted change material must eventually resolve into one controlling current-truth location.

DOCTRINE:
Change document status must be controlled by metadata, not status-based folders.

DOCTRINE:
Index, route, and map updates are part of source change completion when the change affects AI retrieval.

DOCTRINE:
Change control exists to prevent duplicate current truth, hidden assumptions, unindexed documents, broken routes, and undocumented architecture drift.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_CHANGES_REQUIRE_CLASSIFICATION
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source changes must be classified before source files are created, edited, moved, renamed, reclassified, integrated, archived, superseded, or deleted.
RATIONALE: Unclassified edits create drift, broken routing, and duplicate truth.
ENFORCEMENT: Do not perform source changes until the change type is identified.

---

SECTION_ID: SOURCE_CHANGE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- SOURCE_CHANGE_DEFINITIONS
- CHANGE_CLASSIFICATION_RULES

SOURCE_CHANGE_DEF:
A source change is any repository modification that affects current truth, source interpretation, source routing, ownership boundaries, status, supersession, integration, read order, implementation gating, architecture-control behavior, index routing, behavior-topic routing, authority-lane routing, or build-readiness routing.

DIRECT_EDIT_DEF:
A direct edit changes an existing source document without creating a separate CHANGE document.

SCOPED_CHANGE_DOCUMENT_DEF:
A scoped CHANGE document proposes or records a bounded amendment to existing source, future source, source routing, source status, source cleanup, source migration, or implementation gating.

ORDINARY_EDIT_DEF:
An ordinary edit is a source edit that does not change current truth, ownership, status, supersession, registry routing, required read order, implementation gating, source authority, source path, DOC_ID, index routing, or source-family placement.

SOURCE_CLEANUP_DEF:
Source cleanup is a controlled change that resolves misplaced files, duplicate truth, metadata mismatch, status mismatch, stale routing, folder mismatch, supersession gaps, broken related-doc paths, or source-family misclassification.

RETRIEVAL_FIRST_MIGRATION_DEF:
Retrieval-first migration is a controlled source-system change that moves the repository toward a structure optimized for deterministic AI retrieval through source-control folders, registries, vocabulary folders, graph folders, authority-lane domain folders, build-readiness folders, generated inventory, and archive locations.

OPTION_B_RECLASSIFICATION_DEF:
Option B reclassification is a retrieval-first migration action that assigns a source document a new path, filename, and DOC_ID family when its prior broad source family misroutes future AI retrieval.

INDEX_ROUTE_MAP_UPDATE_DEF:
An index, route, or map update is a required routing maintenance change when source files are created, moved, renamed, reclassified, superseded, archived, or materially changed in a way that affects future AI retrieval.

AMENDMENT_DEF:
An amendment is a scoped change that modifies the meaning, rule behavior, workflow behavior, ownership boundary, routing behavior, or acceptance criteria of an existing source document.

IMPLEMENTATION_GATING_DEF:
Implementation gating is source-controlled permission to begin implementation planning, schema design, code work, deployment work, or build execution for a defined scope.

---

SECTION_ID: CHANGE_CLASSIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_CLASSIFICATION_RULES
- SOURCE_CHANGE_CONTROL

CHANGE_CLASSIFICATION_REQUIRED:
Before editing source, classify the change as exactly one primary type:
- ORDINARY_EDIT
- DIRECT_DOCTRINE_EDIT
- SCOPED_CHANGE_DOCUMENT
- SOURCE_CLEANUP
- SUPERSESSION_CHANGE
- INTEGRATION_CHANGE
- REGISTRY_ROUTING_CHANGE
- INDEX_ROUTE_MAP_UPDATE
- FOLDER_PLACEMENT_CHANGE
- RETRIEVAL_FIRST_MIGRATION
- OPTION_B_RECLASSIFICATION
- DOC_ID_RECLASSIFICATION
- DOMAIN_INDEX_UPDATE
- IMPLEMENTATION_GATE_CHANGE

CLASSIFICATION_RULE:
A change may have secondary effects, but it must have one primary classification.

CLASSIFICATION_RULE:
When classification cannot be determined from current source metadata, stop and name the classification gap.

CLASSIFICATION_RULE:
The selected classification must determine whether direct edit, scoped CHANGE document, source cleanup, migration branch work, or source-index update is required.

CLASSIFICATION_RULE:
Retrieval-first migration changes may proceed in bounded batches when the governing migration doctrine explicitly defines the target structure and acceptance criteria.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_CHANGES_REQUIRE_PRIMARY_CLASSIFICATION
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Every source change must have one primary classification before repository files are modified.
RATIONALE: Source change classification determines traceability, approval, index updates, and cleanup obligations.
ENFORCEMENT: Unclassified source edits must be treated as incomplete or invalid.

---

SECTION_ID: DIRECT_EDIT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_EDIT_BOUNDARIES
- DIRECT_EDIT_CONTROL

DIRECT_EDIT_ALLOWED_WHEN:
- The edit corrects spelling, formatting, punctuation, or broken structure without changing source meaning.
- The edit clarifies existing doctrine without changing rule behavior.
- The edit adds examples that do not expand or narrow current truth.
- The edit updates metadata that does not change ownership, status, supersession, read order, routing, path, DOC_ID, source family, or current truth.
- The edit integrates previously approved source material into the accepting ACTIVE source according to ZPE-002.
- The edit updates path references as part of a source migration already governed by ACTIVE migration doctrine.

DIRECT_EDIT_PROHIBITED_WHEN:
- The edit changes current truth.
- The edit changes ownership scope.
- The edit changes `DOES_NOT_OWN`.
- The edit changes source status behavior.
- The edit creates or removes implementation gating.
- The edit changes required read order.
- The edit changes registry routing.
- The edit changes behavior-topic routing.
- The edit changes authority-lane routing.
- The edit changes source-family placement.
- The edit supersedes another document, section, rule, workflow, or scope.
- The edit affects multiple source documents without traceability.
- The edit would erase rejected, historical, or superseded context needed for audit.

RULE_TYPE: REQUIREMENT
RULE_ID: DIRECT_EDITS_MUST_NOT_HIDE_ARCHITECTURE_CHANGE
APPLIES_TO:
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Direct edits must not hide architecture changes that require scoped traceability.
RATIONALE: Hidden architecture changes create false continuity.
ENFORCEMENT: Use a scoped CHANGE document, source cleanup path, migration path, supersession path, or integration path when meaning, ownership, routing, status, supersession, source family, DOC_ID, or gating changes.

---

SECTION_ID: CHANGE_DOCUMENT_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_DOCUMENT_BEHAVIOR
- AMENDMENT_CONTROL

CHANGE_DOCUMENT_REQUIRED_WHEN:
- Current truth changes before the owning ACTIVE document is ready to absorb the change.
- A proposal affects multiple source documents outside a governed migration batch.
- A proposal affects source ownership.
- A proposal affects supersession or integration.
- A proposal affects registry routing.
- A proposal affects behavior-topic routing.
- A proposal affects authority-lane routing.
- A proposal affects domain folder placement outside an approved migration plan.
- A proposal creates implementation gating.
- A proposal changes workflow, authority, dependency, or impact-analysis behavior.
- A proposal requires acceptance criteria before integration.

CHANGE_DOCUMENT_NOT_REQUIRED_WHEN:
- The change is already governed by an ACTIVE retrieval-first migration doctrine and performed within its migration branch, migration scope, and acceptance criteria.
- The change is a same-document direct edit allowed by DIRECT_EDIT_RULES.
- The change is an index update required by an already approved source creation or migration action and does not independently change doctrine.

CHANGE_DOCUMENT_MUST_DECLARE:
- AMENDS
- SUPERSEDES
- CONFLICTS_WITH
- OVERRIDE_TYPE
- MIGRATION_REQUIRED
- VALIDATION_REQUIRED
- ACCEPTANCE_CRITERIA
- INTEGRATION_TARGET
- EXPIRATION_CONDITION

RULE_TYPE: REQUIREMENT
RULE_ID: CHANGE_DOC_REQUIRED_FOR_TRACEABLE_ARCHITECTURE_CHANGE
APPLIES_TO:
- SOURCE_CHANGE_CONTROL
- AMENDMENT_CONTROL
STATEMENT: A scoped CHANGE document is required when a source change must remain independently traceable before integration and is not already governed by ACTIVE migration doctrine.
RATIONALE: Traceable changes prevent silent doctrine mutation.
ENFORCEMENT: Do not bury traceable architecture changes inside ordinary edits.

---

SECTION_ID: AMENDMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AMENDMENT_CONTROL
- SOURCE_CHANGE_CONTROL

AMENDMENT_RULE:
An amendment must identify the exact document, section, rule, workflow, entity, relationship, route, index entry, or scope it modifies.

AMENDMENT_RULE:
An amendment must not imply broader authority than its declared scope.

AMENDMENT_RULE:
An amendment must declare whether it extends, replaces, clarifies, deprecates, migrates, reclassifies, or temporarily overrides the target source.

AMENDMENT_RULE:
An amendment must identify whether migration, index update, route update, map update, or validation is required.

AMENDMENT_RULE:
An amendment must define acceptance criteria before it can be implemented or integrated.

RULE_TYPE: REQUIREMENT
RULE_ID: AMENDMENTS_MUST_BE_SCOPED
APPLIES_TO:
- CHANGE_DOCUMENTS
- AMENDMENTS
STATEMENT: Amendments must identify the exact source material and scope they modify.
RATIONALE: Unscoped amendments create uncontrolled doctrine.
ENFORCEMENT: Amendments without target scope must be rejected or rewritten.

---

SECTION_ID: SOURCE_CLEANUP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_CLEANUP_CONTROL
- DRIFT_CONTROL

SOURCE_CLEANUP_ALLOWED_ACTIONS:
- MOVE_FILE
- RENAME_FILE
- UPDATE_METADATA
- CREATE_OR_UPDATE_REGISTRY
- CREATE_OR_UPDATE_INDEX
- CREATE_OR_UPDATE_ROUTE
- CREATE_OR_UPDATE_MAP
- CREATE_SCOPED_CHANGE
- ADD_SUPERSESSION_METADATA
- MARK_SUPERSEDED
- MARK_HISTORICAL
- MARK_REJECTED
- INTEGRATE_ACCEPTED_SOURCE
- RECLASSIFY_DOC_ID_FAMILY
- NAME_UNRESOLVED_CONFLICT

SOURCE_CLEANUP_REQUIRED_WHEN:
- Folder path and metadata disagree.
- Two or more source documents appear to control the same scope.
- A registry routes to a non-owning, moved, deleted, rejected, superseded, or historical source.
- A document has status that does not match lifecycle behavior under ZPE-002.
- A source file is placed by topic mention instead of declared ownership.
- A source document has ambiguous current-truth authority.
- A source document depends on prior chat memory to be interpreted correctly.
- A source document exists in a broad folder that obscures its authority lane.
- A source document is not represented in required indexes.
- A source route references an old path after migration.

SOURCE_CLEANUP_RULE:
Cleanup must preserve traceability when current truth is affected.

SOURCE_CLEANUP_RULE:
Cleanup must not erase historical context required to understand supersession, rejection, integration, migration, or reclassification.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_CLEANUP_REQUIRED_FOR_BROKEN_ROUTING
APPLIES_TO:
- SOURCE_DISCOVERY
- SOURCE_MIGRATION
- SOURCE_INDEXES
STATEMENT: Broken, stale, missing, or misleading source routing requires source cleanup.
RATIONALE: Routing errors cause AI retrieval drift even when source content is correct.
ENFORCEMENT: Update metadata, indexes, routes, maps, paths, or supersession records until routing is deterministic.

---

SECTION_ID: RETRIEVAL_FIRST_MIGRATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- RETRIEVAL_FIRST_MIGRATION_CONTROL
- SOURCE_MIGRATION

RETRIEVAL_FIRST_MIGRATION_ALLOWED_WHEN:
- ACTIVE retrieval-first structure doctrine defines the target structure.
- Migration occurs on a migration branch.
- Migration scope is bounded by folder, source family, authority lane, or source-control phase.
- Each migrated source is verified after creation or move.
- Old active paths are removed, superseded, archived, or otherwise excluded from current routing.
- Affected indexes, routes, and maps are updated or explicitly deferred.

RETRIEVAL_FIRST_MIGRATION_RULE:
Main branch remains current truth until the migration branch is accepted and merged.

RETRIEVAL_FIRST_MIGRATION_RULE:
Partial migration branch state must not be treated as final source truth.

RETRIEVAL_FIRST_MIGRATION_RULE:
Migration may occur in bounded batches when the batch has clear acceptance criteria and avoids duplicate active truth.

RETRIEVAL_FIRST_MIGRATION_RULE:
Migration must prioritize source-control foundation before domain contract reclassification.

RULE_TYPE: REQUIREMENT
RULE_ID: RETRIEVAL_FIRST_MIGRATION_MUST_BE_BRANCH_BOUND
APPLIES_TO:
- SOURCE_MIGRATION
- REPOSITORY_STRUCTURE
STATEMENT: Retrieval-first repository migration must occur on a dedicated migration branch before merge to main.
RATIONALE: Partial migration must not destabilize current source truth.
ENFORCEMENT: Broad retrieval-first restructuring must not be performed directly on main.

---

SECTION_ID: OPTION_B_RECLASSIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPTION_B_RECLASSIFICATION_CONTROL
- DOC_ID_RECLASSIFICATION
- SOURCE_MIGRATION

OPTION_B_RECLASSIFICATION_ALLOWED_WHEN:
- The old DOC_ID family reflects an obsolete broad source family.
- The old folder path materially misroutes AI retrieval.
- The document controls a narrower source family or authority lane.
- The new DOC_ID family improves deterministic routing.
- Traceability from old identity to new identity is preserved.

OPTION_B_RECLASSIFICATION_RULE:
Reclassification may change DOC_ID, filename, path, related-doc references, dependency references, and index entries.

OPTION_B_RECLASSIFICATION_RULE:
The new document must identify the old DOC_ID in `SUPERSEDES` or in an explicit migration trace.

OPTION_B_RECLASSIFICATION_RULE:
The old document must not remain ACTIVE current truth after its replacement becomes current on the migration branch.

OPTION_B_RECLASSIFICATION_RULE:
DOC_ID reclassification must not be used merely for cosmetic naming preference.

RULE_TYPE: REQUIREMENT
RULE_ID: OPTION_B_RECLASSIFICATION_REQUIRES_TRACEABILITY
APPLIES_TO:
- DOC_ID_RECLASSIFICATION
- SOURCE_MIGRATION
STATEMENT: Option B reclassification requires traceability from the old DOC_ID/path to the new DOC_ID/path.
RATIONALE: Retrieval-first naming must not erase source history.
ENFORCEMENT: Use supersession metadata, migration records, repository index entries, archive records, or source maps to preserve traceability.

---

SECTION_ID: INDEX_ROUTE_MAP_UPDATE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- INDEX_ROUTE_MAP_UPDATE_CONTROL
- SOURCE_INDEX_MAINTENANCE
- SOURCE_ROUTING

INDEX_ROUTE_MAP_UPDATE_REQUIRED_WHEN:
- A source document is created.
- A source document is moved.
- A source document is renamed.
- A source document changes DOC_ID.
- A source document changes source family.
- A source document changes authority lane.
- A source document changes status.
- A source document is superseded, archived, rejected, or removed from current routing.
- A source change affects required read order.
- A source change affects behavior explanation routing.
- A source change affects authority-lane routing.
- A source change affects build-readiness or implementation gating.

INDEX_ROUTE_MAP_UPDATE_RULE:
Repository source index updates are required for source existence, path, status, DOC_ID, source-family, or routing-family changes.

INDEX_ROUTE_MAP_UPDATE_RULE:
Domain source index updates are required for source changes inside that domain or authority lane.

INDEX_ROUTE_MAP_UPDATE_RULE:
Behavior-topic route updates are required when source changes define or modify explainable system behavior.

INDEX_ROUTE_MAP_UPDATE_RULE:
Authority-lane route updates are required when source changes define or modify visibility, action, role, scope, truth, computation, synchronization, lifecycle, or exception authority.

INDEX_ROUTE_MAP_UPDATE_RULE:
Source dependency map updates are required when source dependencies, supersession, routing hierarchy, or cross-folder relationships change.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_CHANGE_INCOMPLETE_UNTIL_ROUTING_UPDATED
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: A source change that affects routing is incomplete until required indexes, routes, and maps are updated or explicitly deferred by ACTIVE source decision.
RATIONALE: Source without routing becomes hidden doctrine.
ENFORCEMENT: Treat unindexed or unmapped source changes as migration blockers before merge.

---

SECTION_ID: CHANGE_STATUS_PATH_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_STATUS_PATH_RULES
- CHANGE_DOCUMENT_BEHAVIOR
- SOURCE_LIFECYCLE_CONTROL

CHANGE_STATUS_PATH_RULE:
CHANGE document status must be declared in metadata through `STATUS`.

CHANGE_STATUS_PATH_RULE:
CHANGE document status must not be controlled by folder location.

CHANGE_STATUS_PATH_RULE:
CHANGE document paths should remain stable across lifecycle transitions unless folder placement itself is incorrect under folder doctrine.

CHANGE_STATUS_PATH_RULE:
Moving a CHANGE document only to represent `STATUS` change is prohibited.

CHANGE_STATUS_PATH_RULE:
Status-based source folders such as `active`, `integrated`, or `superseded` must not be used as authoritative lifecycle controls outside explicitly scoped archive or generated inventory use.

RULE_TYPE: INVARIANT
RULE_ID: STATUS_LIVES_IN_METADATA_NOT_PATH
APPLIES_TO:
- CHANGE_DOCUMENTS
- SOURCE_LIFECYCLE_CONTROL
STATEMENT: Source document status must be declared in metadata and must not be controlled by folder location.
RATIONALE: Moving files to represent lifecycle status creates unstable paths, duplicate status signals, and reference drift.
ENFORCEMENT: Do not create status-based source folders such as `active`, `integrated`, or `superseded` as authoritative lifecycle controls unless scoped as archive or generated inventory.

RULE_TYPE: REQUIREMENT
RULE_ID: CHANGE_DOC_PATH_STABLE_ACROSS_STATUS
APPLIES_TO:
- CHANGE_DOCUMENTS
STATEMENT: CHANGE document paths should remain stable across status transitions unless folder placement itself is incorrect under folder doctrine.
RATIONALE: Stable paths preserve references, Git history, and source traceability.
ENFORCEMENT: Update `STATUS`, integration metadata, and supersession metadata instead of moving files for lifecycle-only changes.

---

SECTION_ID: CHANGE_APPROVAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_APPROVAL_GATING
- SOURCE_CHANGE_CONTROL

APPROVAL_REQUIRED_FOR:
- Promoting DRAFT to ACTIVE.
- Marking source IMPLEMENTED.
- Marking source INTEGRATED.
- Marking source SUPERSEDED.
- Creating implementation gating.
- Retiring ACTIVE source to HISTORICAL.
- Changing ownership boundaries.
- Changing registry routing.
- Changing behavior-topic routing.
- Changing authority-lane routing.
- Changing folder placement rules.
- Changing source status doctrine.
- Changing source discovery doctrine.
- Performing Option B reclassification.
- Merging retrieval-first migration branch into main.

APPROVAL_RULE:
Approval must identify approved scope.

APPROVAL_RULE:
Approval must identify whether the change is approved for planning, source modification, source migration, implementation planning, implementation execution, or integration.

APPROVAL_RULE:
Approval for source definition does not automatically approve implementation work.

RULE_TYPE: REQUIREMENT
RULE_ID: APPROVAL_SCOPE_REQUIRED
APPLIES_TO:
- CHANGE_APPROVAL_GATING
STATEMENT: Approval must declare the scope and type of approved action.
RATIONALE: Ambiguous approval creates implementation and source-routing drift.
ENFORCEMENT: Treat approval without scope as insufficient for source status changes, migration completion, reclassification, or implementation gating.

---

SECTION_ID: CHANGE_INTEGRATION_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_INTEGRATION_ROUTING_RULES
- SOURCE_CHANGE_CONTROL

INTEGRATION_ROUTING_RULE:
A CHANGE document must identify its intended accepting source when practical.

INTEGRATION_ROUTING_RULE:
Accepted change material must be integrated into the owning ACTIVE source or into a newly created ACTIVE source that explicitly owns the affected scope.

INTEGRATION_ROUTING_RULE:
After integration, the accepting ACTIVE source carries current truth.

INTEGRATION_ROUTING_RULE:
The integrated CHANGE document must not remain competing current truth.

INTEGRATION_ROUTING_RULE:
Integration must follow ZPE-002 integration and status behavior.

INTEGRATION_ROUTING_RULE:
Integration that changes source routing must also update affected indexes, routes, and maps.

RULE_TYPE: REQUIREMENT
RULE_ID: CHANGE_DOCS_REQUIRE_INTEGRATION_TARGET
APPLIES_TO:
- CHANGE_DOCUMENTS
- CHANGE_INTEGRATION_CONTROL
STATEMENT: CHANGE documents must identify an integration target or explicitly state why no integration target exists yet.
RATIONALE: Change docs should not become permanent parallel truth.
ENFORCEMENT: Do not treat unintegrated change material as stable doctrine unless ZPE-002 current-truth rules allow it.

---

SECTION_ID: IMPLEMENTATION_GATE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_APPROVAL_GATING
- IMPLEMENTATION_CONTROL

IMPLEMENTATION_GATE_RULE:
Source approval and implementation approval are separate.

IMPLEMENTATION_GATE_RULE:
A source document may define architecture without approving implementation.

IMPLEMENTATION_GATE_RULE:
Implementation planning requires explicit approval for the affected source scope.

IMPLEMENTATION_GATE_RULE:
Implementation execution requires explicit approval separate from doctrine discussion unless the user directly requests implementation.

IMPLEMENTATION_GATE_RULE:
A CHANGE document may define implementation gating, but it does not execute implementation.

IMPLEMENTATION_GATE_RULE:
A build-readiness index may route implementation planning only after implementation planning is explicitly approved or source-control doctrine authorizes readiness definition.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_APPROVAL_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- SOURCE_CHANGE_CONTROL
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of source doctrine, source migration, source routing, or a source change does not automatically approve implementation planning, schema design, code work, deployment work, or build execution.
RATIONALE: Doctrine and execution are separate phases.
ENFORCEMENT: Stop at source definition unless implementation is explicitly approved.

---

SECTION_ID: CHANGE_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- SOURCE_CHANGE_CONTROL
- DRIFT_CONTROL

ANTI_PATTERN:
Editing core doctrine to hide ordinary implementation details.

ANTI_PATTERN:
Using direct edits to bypass traceable source change.

ANTI_PATTERN:
Creating CHANGE documents with no integration target.

ANTI_PATTERN:
Leaving accepted CHANGE documents as permanent parallel truth.

ANTI_PATTERN:
Treating approval to define source as approval to implement.

ANTI_PATTERN:
Changing ownership, status, supersession, registry routing, folder placement, source family, or DOC_ID without explicit change classification.

ANTI_PATTERN:
Moving files without updating indexes, routes, maps, and related-doc paths.

ANTI_PATTERN:
Renaming DOC_ID families for cosmetics rather than retrieval accuracy.

ANTI_PATTERN:
Resolving source conflict by rewriting whichever file is easier to edit.

ANTI_PATTERN:
Using CHANGE documents as brainstorming notes.

ANTI_PATTERN:
Using status-based source folders as authoritative lifecycle state outside approved archive or generated inventory scopes.

RULE_TYPE: ANTI_PATTERN
RULE_ID: UNINDEXED_SOURCE_CHANGE
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Creating, moving, renaming, reclassifying, or superseding source without required index, route, and map updates is prohibited.
RATIONALE: Unindexed source changes are hidden from future AI routing.
ENFORCEMENT: Complete required routing updates before treating the change as done.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_CHANGE_CONTROL
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines source change classifications.
- The document defines when direct edits are allowed.
- The document defines when CHANGE documents are required.
- The document defines amendment rules.
- The document defines cleanup rules.
- The document defines retrieval-first migration rules.
- The document defines Option B reclassification rules.
- The document defines required index, route, and map updates.
- The document defines approval scope requirements.
- The document separates source approval from implementation approval.
- The document defines integration routing.
- The document defines status-in-metadata and stable-path rules for CHANGE documents.
- The document blocks hidden architecture changes.
- The document blocks unindexed source changes.
- The document does not redefine document grammar.
- The document does not redefine status behavior.
- The document does not define implementation plans.
- The document aligns with README, ZPE-SPEC-1, ZPE-001, ZPE-002, ZPE-003, and ZPE-005.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_CHANGE_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST_MIGRATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: CHANGE_CONTROL_PREVENTS_HIDDEN_TRUTH_MUTATION
APPLIES_TO:
- ALL_SOURCE_CHANGES
STATEMENT: Source changes that affect current truth, ownership, routing, status, supersession, integration, source family, DOC_ID, folder placement, or implementation gating must be classified and traceable.
RATIONALE: Hidden truth mutation creates architecture drift.
ENFORCEMENT: Use direct edit only when allowed; otherwise use scoped CHANGE, source cleanup, migration, supersession, integration routing, or index/route/map update paths.

RULE_TYPE: INVARIANT
RULE_ID: ROUTING_UPDATES_ARE_PART_OF_SOURCE_CHANGE_COMPLETION
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source changes that affect AI retrieval are not complete until required indexes, routes, and maps are updated or explicitly deferred by ACTIVE source decision.
RATIONALE: Correct source content without correct routing still creates AI drift.
ENFORCEMENT: Treat missing routing updates as migration or source-change blockers.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_CHANGE_DOES_NOT_EQUAL_IMPLEMENTATION
APPLIES_TO:
- ALL_SOURCE_CHANGES
- IMPLEMENTATION_CONTROL
STATEMENT: Source change approval does not equal implementation approval.
RATIONALE: Doctrine and execution are separate phases.
ENFORCEMENT: Stop at source definition unless implementation is explicitly approved.