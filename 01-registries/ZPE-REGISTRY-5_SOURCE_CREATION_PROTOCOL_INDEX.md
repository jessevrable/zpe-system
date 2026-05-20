DOC_ID: ZPE-REGISTRY-5
DOC_TITLE: Source Creation Protocol Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_CREATION_PROTOCOL_INDEX
- SOURCE_DOCUMENT_CREATION_ROUTING
- SOURCE_DOCUMENT_MODIFICATION_ROUTING
- SOURCE_MIGRATION_PROTOCOL
- INDEX_ROUTE_MAP_UPDATE_PROTOCOL
- SOURCE_VERIFICATION_PROTOCOL

OWNS:
- SOURCE_CREATION_SEQUENCE
- SOURCE_MODIFICATION_SEQUENCE
- SOURCE_MIGRATION_SEQUENCE
- DOC_ID_ASSIGNMENT_PROTOCOL
- FOLDER_SELECTION_PROTOCOL
- SKELETON_CHECKPOINT_PROTOCOL
- FULL_DOCUMENT_CREATION_PROTOCOL
- POST_CREATION_VERIFICATION_PROTOCOL
- REQUIRED_INDEX_UPDATE_PROTOCOL
- REQUIRED_ROUTE_UPDATE_PROTOCOL
- REQUIRED_MAP_UPDATE_PROTOCOL
- SOURCE_CREATION_ACCEPTANCE_CRITERIA

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_DOCTRINE
- DOMAIN_FOLDER_BEHAVIOR
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
- DOMAIN_ARCHITECTURE_CONTRACTS
- APPLICATION_RUNTIME_BEHAVIOR
- BUSINESS_RULES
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
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_CREATION
- SOURCE_MODIFICATION
- SOURCE_MIGRATION
- SOURCE_PROTOCOL
- INDEX_UPDATES
- ROUTE_UPDATES
- MAP_UPDATES
- VERIFICATION
- DRIFT_CONTROL

---

SECTION_ID: SOURCE_CREATION_PROTOCOL_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_CREATION_PROTOCOL_INDEX
- SOURCE_DOCUMENT_CREATION_ROUTING

STATEMENT:
ZPE-REGISTRY-5 defines the required mechanical protocol for creating, modifying, migrating, reclassifying, verifying, and routing source documents so future source work updates the correct folder, DOC_ID family, indexes, routes, maps, metadata, and current-truth relationships.

DOCTRINE:
A source document is not complete merely because the file exists.

DOCTRINE:
A source document is complete only when it is placed correctly, named correctly, assigned correct metadata, verified from the repository, and routed through every affected index, route, and map.

DOCTRINE:
Source creation must be mechanical enough that AI systems can repeat the workflow without relying on memory, title guessing, or human improvisation.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_CREATION_REQUIRES_ROUTING_INTEGRATION
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source creation, modification, or migration is incomplete until required index, route, and map updates are completed or explicitly deferred by ACTIVE source decision.
RATIONALE: Unrouted source becomes hidden doctrine.
ENFORCEMENT: Treat missing routing integration as a source-change blocker.

---

SECTION_ID: PRE_WORK_CLASSIFICATION_PROTOCOL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_CREATION_SEQUENCE
- SOURCE_MODIFICATION_SEQUENCE
- SOURCE_MIGRATION_SEQUENCE

PRE_WORK_SEQUENCE:
1. Classify user request using ZPE-REGISTRY-2 work-type routing.
2. Identify whether the work is source creation, source modification, source migration, source cleanup, index update, route update, map update, or implementation work.
3. Read the source-control foundation.
4. Read ZPE-REGISTRY-1 repository source index.
5. Read the applicable work-type route.
6. Read applicable behavior-topic route when behavior is affected.
7. Read applicable authority-lane route when authority is affected.
8. Read target domain index when available.
9. Read directly owning source documents.
10. Identify routing confidence.
11. Name missing route/index/map gaps before creating or modifying source.

RULE_TYPE: REQUIREMENT
RULE_ID: CLASSIFICATION_BEFORE_SOURCE_WORK
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source work must be classified before files are created, edited, moved, renamed, reclassified, superseded, archived, or deleted.
RATIONALE: Classification determines required reading, approval, metadata, routing updates, and verification.
ENFORCEMENT: Stop and classify before changing source.

---

SECTION_ID: SOURCE_CREATION_SEQUENCE
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- SOURCE_DOCUMENT_CREATION_ROUTING
- SOURCE_CREATION_SEQUENCE

SOURCE_CREATION_REQUIRED_STEPS:
1. Classify work type.
2. Read GLOBAL_READ_FIRST from ZPE-REGISTRY-2.
3. Read ZPE-REGISTRY-1 source-family route.
4. Confirm target source family.
5. Confirm target folder under ZPE-003 and ZPE-005.
6. Confirm whether a domain index exists.
7. Confirm DOC_ID family.
8. Confirm next DOC_ID number from domain index or repository source index.
9. Confirm document type.
10. Confirm status.
11. Confirm PRIMARY_SCOPE.
12. Confirm OWNS.
13. Confirm DOES_NOT_OWN.
14. Confirm DEPENDS_ON.
15. Confirm RELATED_DOCS.
16. Confirm SUPERSEDES and SUPERSEDED_BY.
17. Confirm whether source is same-document update, new source, scoped change, or replacement source.
18. Produce skeleton checkpoint when scope is material.
19. Generate full document only after skeleton alignment.
20. Save document on the active branch.
21. Read the document back from the repository.
22. Verify metadata, required sections, final rules, and route-sensitive content.
23. Update repository source index.
24. Update domain source index.
25. Update work-type route if required.
26. Update behavior-topic route if behavior is affected.
27. Update authority-lane route if authority is affected.
28. Update dependency map if relationships changed.
29. Update README if bootstrap sequence changed.
30. Verify no duplicate active truth was created.

RULE_TYPE: REQUIREMENT
RULE_ID: NEW_SOURCE_REQUIRES_READ_BACK_VERIFICATION
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
STATEMENT: New source documents must be read back from the repository after creation before being treated as complete.
RATIONALE: File creation without verification can hide truncation, path errors, formatting loss, or missing sections.
ENFORCEMENT: Do not mark source creation complete until repository read-back verification succeeds.

---

SECTION_ID: SOURCE_MODIFICATION_SEQUENCE
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- SOURCE_DOCUMENT_MODIFICATION_ROUTING
- SOURCE_MODIFICATION_SEQUENCE

SOURCE_MODIFICATION_REQUIRED_STEPS:
1. Identify target source path.
2. Read target source document.
3. Confirm current status and ownership scope.
4. Classify change under ZPE-004.
5. Determine whether direct edit, scoped CHANGE, source cleanup, supersession, integration, migration, or index update is required.
6. Identify affected indexes, routes, and maps before editing.
7. Apply the smallest safe source change.
8. Update VERSION and LAST_UPDATED when source meaning or routing changes.
9. Preserve traceability when current truth changes.
10. Read modified file back from repository.
11. Verify changed sections and final rules.
12. Update affected indexes, routes, maps, and related-doc paths.
13. Confirm no duplicate active truth was created.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_MODIFICATION_REQUIRES_CHANGE_CLASSIFICATION
APPLIES_TO:
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Source modification must be classified before editing.
RATIONALE: Classification determines whether direct edit is allowed and what routing updates are required.
ENFORCEMENT: Do not edit source documents before change classification.

---

SECTION_ID: SOURCE_MIGRATION_SEQUENCE
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- SOURCE_MIGRATION_PROTOCOL
- SOURCE_MIGRATION_SEQUENCE

SOURCE_MIGRATION_REQUIRED_STEPS:
1. Confirm migration branch.
2. Read ZPE-005 retrieval-first structure doctrine.
3. Read ZPE-004 change-control doctrine.
4. Read ZPE-003 folder doctrine.
5. Read ZPE-002 status and supersession doctrine.
6. Read ZPE-REGISTRY-1 repository source index.
7. Read old source document.
8. Identify true authority lane.
9. Decide migration action: MIGRATE_AS_CURRENT, SUPERSEDE_WITH_NEW_DOC, ARCHIVE_AS_HISTORICAL, or REJECT_OR_REMOVE_IF_NOT_VALID_SOURCE.
10. Decide whether DOC_ID family must change.
11. Assign target folder.
12. Assign target DOC_ID.
13. Assign target filename.
14. Update metadata and path references.
15. Preserve traceability from old DOC_ID/path to new DOC_ID/path.
16. Create migrated source at new path.
17. Read migrated source back from repository.
18. Remove, supersede, archive, or exclude old path from current routing.
19. Update repository source index.
20. Update domain source index.
21. Update behavior-topic routes when behavior source moved.
22. Update authority-lane routes when authority source moved.
23. Update dependency maps when relationships changed.
24. Verify no obsolete old-path source remains active for the same scope.

RULE_TYPE: REQUIREMENT
RULE_ID: MIGRATION_REQUIRES_OLD_TO_NEW_TRACEABILITY
APPLIES_TO:
- SOURCE_MIGRATION
- OPTION_B_RECLASSIFICATION
STATEMENT: Source migration and Option B reclassification require traceability from old DOC_ID/path to new DOC_ID/path.
RATIONALE: Retrieval-first migration must not erase source history.
ENFORCEMENT: Use metadata, index entries, archive records, or source maps to preserve old-to-new traceability.

---

SECTION_ID: DOC_ID_AND_FOLDER_PROTOCOL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOC_ID_ASSIGNMENT_PROTOCOL
- FOLDER_SELECTION_PROTOCOL

DOC_ID_SELECTION_RULE:
DOC_ID family must match source family or authority lane.

DOC_ID_SELECTION_RULE:
Do not preserve obsolete broad DOC_ID family when it materially misroutes AI retrieval.

DOC_ID_SELECTION_RULE:
Do not change DOC_ID family for cosmetic preference alone.

DOC_ID_SELECTION_RULE:
Existing DOC_ID values must not be reused for unrelated source.

FOLDER_SELECTION_RULE:
Folder placement follows declared ownership in PRIMARY_SCOPE and OWNS.

FOLDER_SELECTION_RULE:
Documents that own source-control behavior belong in `00-source-control/`.

FOLDER_SELECTION_RULE:
Documents that own registry, routing, or index behavior belong in `01-registries/` unless they are foundational source-control doctrines.

FOLDER_SELECTION_RULE:
Vocabulary source belongs in `02-vocabulary/`.

FOLDER_SELECTION_RULE:
Graph, dependency, relationship, and impact-analysis source belongs in `03-system-graph/`.

FOLDER_SELECTION_RULE:
Runtime domain source belongs in the appropriate `10-domains/` authority-lane folder.

FOLDER_SELECTION_RULE:
Build-readiness source belongs in `20-build-readiness/` only when build-readiness definition is source-approved.

FOLDER_SELECTION_RULE:
Generated inventory belongs in `80-generated-inventory/`.

FOLDER_SELECTION_RULE:
Non-current retained material belongs in `90-archive/`.

RULE_TYPE: REQUIREMENT
RULE_ID: DOC_ID_AND_FOLDER_MUST_ROUTE_SAME_SOURCE_FAMILY
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_MIGRATION
STATEMENT: DOC_ID family and folder path must route to the same source family or authority lane unless an ACTIVE source explicitly explains the mismatch.
RATIONALE: DOC_ID/path mismatch creates retrieval ambiguity.
ENFORCEMENT: Resolve mismatches before treating source as complete.

---

SECTION_ID: REQUIRED_INDEX_ROUTE_MAP_UPDATES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REQUIRED_INDEX_UPDATE_PROTOCOL
- REQUIRED_ROUTE_UPDATE_PROTOCOL
- REQUIRED_MAP_UPDATE_PROTOCOL

UPDATE_REPOSITORY_SOURCE_INDEX_WHEN:
- source document is created
- source document is moved
- source document is renamed
- source document changes DOC_ID
- source document changes source family
- source document changes authority lane
- source document changes status
- source document is superseded, archived, rejected, or removed from current routing
- new source family or domain index is created

UPDATE_DOMAIN_SOURCE_INDEX_WHEN:
- document is created inside the domain
- document is moved into or out of the domain
- domain numbering changes
- domain read order changes
- domain ownership lane changes
- domain source status changes

UPDATE_WORK_TYPE_ROUTE_WHEN:
- required reading for a work type changes
- new work type is recognized
- work-type route is found missing
- build or implementation gating changes

UPDATE_BEHAVIOR_TOPIC_ROUTE_WHEN:
- behavior-controlling source changes
- behavior-controlling source path or DOC_ID changes
- recurring behavior question has no route
- behavior explanation requires new source family routing

UPDATE_AUTHORITY_LANE_ROUTE_WHEN:
- authority-controlling source changes
- authority-controlling source path or DOC_ID changes
- authority concept boundary changes
- recurring authority question has no route

UPDATE_DEPENDENCY_MAP_WHEN:
- source dependencies change
- supersession relationships change
- source-family relationships change
- cross-folder control relationships change
- build-readiness dependencies change

RULE_TYPE: REQUIREMENT
RULE_ID: UPDATE_ALL_AFFECTED_ROUTING_SURFACES
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source work must update every affected index, route, and map required for future deterministic retrieval.
RATIONALE: Partial routing updates create future AI drift.
ENFORCEMENT: Missing routing updates must be named as explicit deferrals or blockers.

---

SECTION_ID: SKELETON_CHECKPOINT_PROTOCOL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SKELETON_CHECKPOINT_PROTOCOL
- FULL_DOCUMENT_CREATION_PROTOCOL

SKELETON_REQUIRED_WHEN:
- creating foundational doctrine
- creating registry or routing index
- creating domain contract
- creating source that affects multiple source families
- creating source that affects behavior explanation
- creating source that affects authority lanes
- creating source that affects build readiness
- reclassifying DOC_ID family

SKELETON_MUST_INCLUDE:
- DOC_ID
- DOC_TITLE
- DOC_TYPE
- STATUS
- PRIMARY_SCOPE
- OWNS
- DOES_NOT_OWN
- DEPENDS_ON
- RELATED_DOCS
- target path
- source family
- routing impact
- index/map update requirements

SKELETON_RULE:
Full document generation should occur only after skeleton alignment when the source is material.

RULE_TYPE: REQUIREMENT
RULE_ID: MATERIAL_SOURCE_NEEDS_SKELETON_CHECKPOINT
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
STATEMENT: Material source documents require a skeleton checkpoint before full generation unless the user explicitly instructs otherwise under source-control limits.
RATIONALE: Skeleton checkpoints prevent long-form drift before the source boundary is approved.
ENFORCEMENT: Use skeleton-first workflow for material source creation.

---

SECTION_ID: VERIFICATION_PROTOCOL
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- POST_CREATION_VERIFICATION_PROTOCOL
- SOURCE_VERIFICATION_PROTOCOL

VERIFY_AFTER_CREATE_OR_UPDATE:
- file exists at expected path
- DOC_ID matches intended source identity
- DOC_TITLE matches intended title
- DOC_TYPE is valid
- STATUS is valid
- PRIMARY_SCOPE is present
- OWNS is present
- DOES_NOT_OWN is present
- DEPENDS_ON is present
- RELATED_DOCS are path-aligned when possible
- SUPERSEDES and SUPERSEDED_BY are correct
- final rule or acceptance section exists when required
- old path is removed, superseded, archived, or excluded when replacement occurred
- repository source index updated when required
- domain source index updated when required
- behavior route updated when required
- authority route updated when required
- dependency map updated when required

VERIFY_BY_READING:
- beginning of file
- route/contract body when applicable
- ending/final rules

RULE_TYPE: REQUIREMENT
RULE_ID: VERIFY_BEGINNING_BODY_AND_ENDING
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Created, modified, or migrated source should be verified by reading the beginning, body, and ending sections when practical.
RATIONALE: Long source documents can truncate or lose important final rules.
ENFORCEMENT: Do not mark material source work complete without read-back verification.

---

SECTION_ID: SOURCE_CREATION_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- SOURCE_CREATION_PROTOCOL_INDEX
- DRIFT_CONTROL

ANTI_PATTERN:
Creating a source file without adding it to required indexes.

ANTI_PATTERN:
Creating a source file in the right folder but with the wrong DOC_ID family.

ANTI_PATTERN:
Creating a source file with good content but no behavior route, authority route, or domain index entry when those routes are affected.

ANTI_PATTERN:
Generating a full material document before agreeing on its metadata and ownership boundary.

ANTI_PATTERN:
Treating file creation as complete without reading the file back from the repository.

ANTI_PATTERN:
Leaving old and new source documents active for the same scope after migration.

ANTI_PATTERN:
Updating repository source index but forgetting domain source index.

ANTI_PATTERN:
Changing behavior source without updating behavior-topic routing.

ANTI_PATTERN:
Changing authority source without updating authority-lane routing.

RULE_TYPE: ANTI_PATTERN
RULE_ID: FILE_EXISTS_BUT_SOURCE_NOT_ROUTED
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_MIGRATION
STATEMENT: A file that exists but is not routed through required indexes, routes, or maps is hidden doctrine.
RATIONALE: Hidden doctrine defeats retrieval-first source control.
ENFORCEMENT: Complete routing integration or explicitly mark the source incomplete.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_CREATION_PROTOCOL_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index defines pre-work classification.
- The index defines source creation sequence.
- The index defines source modification sequence.
- The index defines source migration sequence.
- The index defines DOC_ID and folder protocol.
- The index defines required index, route, and map updates.
- The index defines skeleton checkpoint rules.
- The index defines verification protocol.
- The index defines source creation anti-patterns.
- The index does not define domain behavior.
- The index does not authorize implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_CREATION_PROTOCOL_INDEX
- SOURCE_DOCUMENT_CREATION_ROUTING

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_IS_NOT_COMPLETE_UNTIL_CREATED_VERIFIED_AND_ROUTED
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source work is not complete until the source is created or updated, verified from the repository, and routed through all required indexes, routes, and maps.
RATIONALE: Correct content without correct routing still creates AI drift.
ENFORCEMENT: Treat unverified or unrouted source as incomplete.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_CREATION_PROTOCOL_PROTECTS_FUTURE_AI_RETRIEVAL
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: The source creation protocol exists to protect future AI retrieval, not merely to standardize document formatting.
RATIONALE: Future AI sessions must be able to find and apply source truth deterministically.
ENFORCEMENT: Prefer explicit routing work over faster but unrouted source creation.