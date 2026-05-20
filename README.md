DOC_ID: ZPE-000
DOC_TITLE: Repository Entrypoint and Source Discovery Protocol
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- REPOSITORY_ENTRYPOINT
- SOURCE_OF_TRUTH
- SOURCE_DISCOVERY
- AI_SESSION_BOOTSTRAP
- DRIFT_CONTROL

OWNS:
- REPOSITORY_SOURCE_OF_TRUTH_RULE
- SESSION_BOOTSTRAP_PROTOCOL
- SOURCE_DISCOVERY_PROTOCOL
- README_MAINTENANCE_BOUNDARY
- REPO_FIRST_OPERATING_DOCTRINE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SYSTEM_GRAPH_GRAMMAR
- DOMAIN_ARCHITECTURE_CONTRACTS
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- APPLICATION_UI_DESIGN
- BUSINESS_RULE_DEFINITIONS

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2

RELATED_DOCS:
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- REPO_FIRST
- SOURCE_OF_TRUTH
- AI_BOOTSTRAP
- SOURCE_DISCOVERY
- DRIFT_CONTROL
- REGISTRY
- RETRIEVAL_FIRST

---

SECTION_ID: REPOSITORY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- REPOSITORY_ENTRYPOINT
- SOURCE_OF_TRUTH

STATEMENT:
This repository is the source-of-truth container for Zimmerman Performance Engine architecture doctrine, source grammar, system contracts, workflow definitions, and future implementation-controlled source material.

GOALS:
- ESTABLISH_REPO_FIRST_TRUTH
- PREVENT_AI_SESSION_DRIFT
- DEFINE_STARTUP_READING_ORDER
- DEFINE_SOURCE_DISCOVERY_PROTOCOL
- AVOID_MANUAL_INDEX_MAINTENANCE
- PRESERVE_LONG_TERM_ARCHITECTURE_CONTINUITY
- PROTECT_DOCTRINE_FROM_CONVERSATIONAL_ASSUMPTIONS

NON_GOALS:
- LIST_EVERY_DOCUMENT
- DUPLICATE_THE_REPOSITORY_TREE
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_SYSTEM_GRAPH_GRAMMAR
- DEFINE_PRODUCT_FEATURES
- DEFINE_IMPLEMENTATION_TASKS
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_OR_BACKEND_CODE

DOCTRINE:
This file is a repository entrypoint and discovery protocol, not a complete manual index of every source document.

DOCTRINE:
The repository file tree, routing indexes, domain indexes, and document metadata define current source discovery.

DOCTRINE:
This README must remain stable and should not require edits every time a new doctrine, contract, change document, runbook, or reference file is added.

---

SECTION_ID: SOURCE_OF_TRUTH_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- SOURCE_OF_TRUTH
- ARCHITECTURE_CONTROL
- AI_RETRIEVAL

DOCTRINE:
The connected GitHub repository `jessevrable/zpe-system` is the source of truth for the current Zimmerman Performance Engine system architecture.

DOCTRINE:
Prior ChatGPT conversations, project memories, uploaded files, local working notes, old source notes, and historical implementation artifacts do not define current truth unless their content is committed into this repository as current source material.

DOCTRINE:
Repository source documents freeze architecture decisions. Conversation may discover architecture, but conversation does not become doctrine until committed to the repository.

DOCTRINE:
When repository source conflicts with conversational memory, repository source wins.

DOCTRINE:
When two repository source documents conflict, the document with ACTIVE status and direct ownership of the affected scope controls unless explicitly superseded by a newer ACTIVE document or scoped CHANGE document.

RULE_TYPE: INVARIANT
RULE_ID: REPO_IS_CURRENT_SOURCE_OF_TRUTH
APPLIES_TO:
- ALL_AI_SESSIONS
- ALL_ARCHITECTURE_WORK
- ALL_DOCTRINE_WORK
STATEMENT: Current Zimmerman Performance Engine architecture truth must be derived from the connected `jessevrable/zpe-system` repository before relying on any prior conversation, memory, upload, or external note.
RATIONALE: Repository-first truth prevents hidden drift between sessions.
ENFORCEMENT: Any architecture answer not grounded in current repository source should be treated as provisional.

RULE_TYPE: INVARIANT
RULE_ID: CHAT_MEMORY_IS_NOT_DOCTRINE
APPLIES_TO:
- ALL_AI_SESSIONS
- ALL_ARCHITECTURE_WORK
STATEMENT: Chat memory, project notes, and prior conversations must not be treated as current doctrine unless the relevant content exists in repository source documents.
RATIONALE: Conversation is not stable enough to function as architecture control.
ENFORCEMENT: AI systems must verify doctrine against repository files before making source claims.

---

SECTION_ID: SESSION_BOOTSTRAP_PROTOCOL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AI_SESSION_BOOTSTRAP
- SOURCE_DISCOVERY
- DRIFT_CONTROL

BOOTSTRAP_SEQUENCE:
1. Confirm target repository: `jessevrable/zpe-system`.
2. Confirm target branch: default branch unless user specifies another branch.
3. Read this README.
4. Read source-control foundation:
   - `00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md`
   - `00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md`
   - `00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md`
   - `00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md`
   - `00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md`
   - `00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md`
5. Read repository routing:
   - `01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md`
   - `01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md`
6. Use applicable work-type, behavior-topic, authority-lane, domain, build-readiness, or source-creation indexes to select directly owning source.
7. Read all directly relevant source documents by metadata scope, ownership, dependencies, related-doc declarations, and route requirements.
8. Read `03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md` before creating or modifying relationship, workflow, dependency, authority-flow, impact-analysis, or system graph documents.
9. Produce a skeleton checkpoint before generating a full new source document.
10. Do not begin implementation planning, Firestore schema design, collection design, frontend coding, backend coding, deployment planning, or implementation execution unless explicitly approved.

RULE_TYPE: REQUIREMENT
RULE_ID: README_FIRST
APPLIES_TO:
- NEW_AI_SESSIONS
- SOURCE_DOCUMENT_WORK
STATEMENT: AI sessions working on Zimmerman Performance Engine source documents must read this repository entrypoint before creating, modifying, or interpreting doctrine.
RATIONALE: The entrypoint defines how source truth is discovered without depending on prior sessions.
ENFORCEMENT: If this file has not been read, source modification work has not been properly bootstrapped.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_CONTROL_FOUNDATION_BEFORE_DOC_WORK
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Source-control foundation documents must be read before creating, modifying, or migrating source documents.
RATIONALE: Source grammar, source status, folder placement, change control, and retrieval-first routing control source work.
ENFORCEMENT: Source work performed without source-control foundation review should be validated before acceptance.

RULE_TYPE: REQUIREMENT
RULE_ID: GRAPH_GRAMMAR_BEFORE_WORKFLOW_WORK
APPLIES_TO:
- WORKFLOW_DOCUMENTS
- RELATIONSHIP_DOCUMENTS
- SYSTEM_GRAPH_DOCUMENTS
- IMPACT_ANALYSIS_DOCUMENTS
STATEMENT: ZPE-GRAPH-1 must be read before creating or modifying documents that define workflows, relationships, authority flow, system graph objects, dependency traversal, or impact analysis.
RATIONALE: Workflow topology and authority boundaries must remain explicit and machine-traversable.
ENFORCEMENT: Workflow-related documents not aligned to ZPE-GRAPH-1 must be corrected before implementation work begins.

---

SECTION_ID: SOURCE_DISCOVERY_PROTOCOL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_DISCOVERY
- AI_RETRIEVAL
- REPOSITORY_NAVIGATION

DISCOVERY_RULE:
Source documents must be discovered through repository structure, routing indexes, domain indexes, build-readiness indexes, dependency maps, and document metadata, not through a manually maintained list in this README.

DISCOVERY_RULE:
AI systems must read the repository source index and work-type routing index before selecting domain or build-readiness source for architecture work, source work, behavior explanation, authority review, build planning, implementation work, or drift investigation.

DISCOVERY_RULE:
AI systems must inspect relevant repository folders and read candidate document metadata before deciding which files control a requested scope.

DISCOVERY_RULE:
The metadata fields `DOC_ID`, `DOC_TYPE`, `STATUS`, `PRIMARY_SCOPE`, `OWNS`, `DOES_NOT_OWN`, `DEPENDS_ON`, `RELATED_DOCS`, `SUPERSEDES`, `SUPERSEDED_BY`, and `ACTIVE_AMENDMENTS` determine source relevance.

DISCOVERY_RULE:
A document owns only the scope it explicitly declares in `OWNS` and `PRIMARY_SCOPE`.

DISCOVERY_RULE:
A document does not control scopes listed in `DOES_NOT_OWN`.

DISCOVERY_RULE:
A document referenced as `FUTURE` is not current controlling doctrine.

DISCOVERY_RULE:
A document with `HISTORICAL`, `SUPERSEDED`, or `REJECTED` status does not define current truth unless a current source document explicitly incorporates it.

DISCOVERY_RULE:
If repository search tools fail to surface files, AI systems must use available repository structure, known paths, recent commits, direct file reads, or user-provided repo paths before concluding that source files do not exist.

RULE_TYPE: INVARIANT
RULE_ID: DISCOVER_DOCS_BY_METADATA_AND_ROUTES
APPLIES_TO:
- SOURCE_DISCOVERY
- AI_RETRIEVAL
- ARCHITECTURE_CONTROL
STATEMENT: Active source documents must be discovered by repository structure, routing indexes, domain indexes, build-readiness indexes, dependency maps, and document metadata, not by a manually maintained README list.
RATIONALE: Manual complete indexes drift as the repository grows.
ENFORCEMENT: Do not reject or ignore a source document because it is absent from README.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_OWNING_DOCS_BEFORE_DECIDING
APPLIES_TO:
- ARCHITECTURE_QUESTIONS
- SOURCE_MODIFICATION
- IMPLEMENTATION_APPROVAL
STATEMENT: Before deciding architecture for a scope, read the document or documents that explicitly own that scope.
RATIONALE: Related documents may provide context, but owning documents control decisions.
ENFORCEMENT: Answers based only on non-owning references are provisional.

RULE_TYPE: REQUIREMENT
RULE_ID: SEARCH_FAILURE_IS_NOT_ABSENCE
APPLIES_TO:
- REPOSITORY_NAVIGATION
- AI_RETRIEVAL
STATEMENT: Repository search failure must not be treated as proof that a document does not exist.
RATIONALE: Code search indexing can lag or omit newly committed files.
ENFORCEMENT: Verify through direct paths, commits, or repository tree inspection whenever practical.

---

SECTION_ID: README_MAINTENANCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- README_MAINTENANCE
- DRIFT_CONTROL

UPDATE_THIS_README_WHEN:
- REPOSITORY_SOURCE_OF_TRUTH_RULE_CHANGES
- SESSION_BOOTSTRAP_PROTOCOL_CHANGES
- REQUIRED_FOUNDATIONAL_READING_ORDER_CHANGES
- TOP_LEVEL_REPOSITORY_STRUCTURE_CHANGES
- DOCUMENT_DISCOVERY_PROTOCOL_CHANGES
- PHASE_GATE_RULES_CHANGE
- THIS_README_IS_SUPERSEDED

DO_NOT_UPDATE_THIS_README_FOR:
- ADDING_ORDINARY_DOCTRINE_FILES
- ADDING_ORDINARY_CONTRACT_FILES
- ADDING_ORDINARY_CHANGE_FILES
- ADDING_ORDINARY_RUNBOOKS
- ADDING_ORDINARY_REFERENCE_FILES
- UPDATING_DOMAIN_SPECIFIC_ARCHITECTURE
- UPDATING_FEATURE_LEVEL_DEFINITIONS
- UPDATING_IMPLEMENTATION_DETAILS
- ADDING_CODE_FILES

RULE_TYPE: ANTI_PATTERN
RULE_ID: MANUAL_DOC_INDEX_DRIFT
APPLIES_TO:
- README_MAINTENANCE
- SOURCE_DISCOVERY
STATEMENT: Maintaining this README as a manually updated list of every doctrine file is prohibited unless the list is generated or intentionally scoped.
RATIONALE: Complete manual indexes become stale and create false confidence.
ENFORCEMENT: Use repository structure, routing indexes, domain indexes, dependency maps, and metadata discovery instead.

RULE_TYPE: ANTI_PATTERN
RULE_ID: README_AS_COMPLETE_SOURCE_TREE
APPLIES_TO:
- README_MAINTENANCE
- SOURCE_DISCOVERY
STATEMENT: Treating README as a complete source tree is prohibited.
RATIONALE: README is an entrypoint and discovery protocol, not the source inventory.
ENFORCEMENT: AI systems must inspect repository files directly for source discovery.

RULE_TYPE: REQUIREMENT
RULE_ID: README_STAYS_STABLE
APPLIES_TO:
- README_MAINTENANCE
STATEMENT: This README should change only when repository-level source discovery, source authority, bootstrap, or maintenance rules change.
RATIONALE: The entrypoint must remain stable enough to prevent maintenance churn.
ENFORCEMENT: Ordinary source document additions should not require README edits.

---

SECTION_ID: PHASE_GATE_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- CURRENT_PHASE
- IMPLEMENTATION_CONTROL
- ARCHITECTURE_CONTROL

CURRENT_PHASE:
Architecture-definition-first and doctrine-first.

DOCTRINE:
The current phase prioritizes source definition, doctrine quality, architecture boundaries, workflow grammar, and source control discipline before implementation work.

DOCTRINE:
Implementation planning must not begin merely because enough information appears available.

DOCTRINE:
Firestore schema design, collection planning, frontend coding, backend coding, and deployment planning require explicit approval.

RULE_TYPE: REQUIREMENT
RULE_ID: DOCTRINE_BEFORE_IMPLEMENTATION
APPLIES_TO:
- CURRENT_PHASE
- SOURCE_DOCUMENT_WORK
- IMPLEMENTATION_WORK
STATEMENT: During the current phase, doctrine and definition work must precede implementation planning unless explicitly approved.
RATIONALE: Premature implementation creates drift before architecture boundaries are stable.
ENFORCEMENT: AI systems must provide alignment against source documents before moving into implementation work.

RULE_TYPE: ANTI_PATTERN
RULE_ID: IMPLEMENTATION_LEAP_WITHOUT_APPROVAL
APPLIES_TO:
- CURRENT_PHASE
- AI_SESSIONS
STATEMENT: Moving from doctrine discussion into implementation planning, schema design, frontend code, backend code, or deployment steps without explicit approval is prohibited.
RATIONALE: The project is intentionally architecture-definition-first.
ENFORCEMENT: Stop at doctrine, skeletons, definitions, and alignment checkpoints unless implementation is explicitly requested.

---

SECTION_ID: SOURCE_DOCUMENT_CREATION_PROTOCOL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- QUALITY_CONTROL

CREATION_SEQUENCE:
1. Confirm target repository and branch.
2. Read this README.
3. Read source-control foundation.
4. Read repository source index and work-type routing index.
5. Read applicable behavior-topic, authority-lane, domain, build-readiness, source-creation, or dependency-map routes.
6. Read any relevant owning or related source documents.
7. Confirm the target path.
8. Confirm the document type, status, scope, ownership, dependencies, and non-owned scope.
9. Produce a skeleton checkpoint.
10. Generate the full document only after the skeleton is aligned with the required grammar and target scope.
11. Commit the file with a clear docs-focused commit message.
12. Verify the committed file by reading it back from the repository.
13. Update affected repository indexes, domain indexes, behavior routes, authority routes, work-type routes, dependency maps, and README only when their maintenance rules require it.

QUALITY_RULE:
Every source document must be explicit enough that a future AI session can determine what the document owns, what it does not own, what it depends on, and how it should be applied.

QUALITY_RULE:
Source documents must prefer structured declarations over conversational explanation.

QUALITY_RULE:
Source documents must avoid ambiguous wording where architecture control is involved.

QUALITY_RULE:
Rules that affect architecture behavior must declare `RULE_TYPE` and `RULE_ID`.

QUALITY_RULE:
Important exceptions must be explicit and scoped.

RULE_TYPE: REQUIREMENT
RULE_ID: SKELETON_CHECKPOINT_REQUIRED
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: A skeleton checkpoint must be produced before generating a full new source document or major source rewrite.
RATIONALE: Skeletons expose scope errors before full document text hides them.
ENFORCEMENT: Full source documents created without skeleton review should be treated as needing extra validation.

RULE_TYPE: REQUIREMENT
RULE_ID: TARGET_PATH_REQUIRED
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Source document work must confirm the target repository path before writing.
RATIONALE: Incorrect paths create duplicate truth and retrieval drift.
ENFORCEMENT: Documents committed to the wrong path must be moved or superseded.

---

SECTION_ID: DRIFT_CONTROL_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- DRIFT_CONTROL
- AI_ALIGNMENT
- ARCHITECTURE_CONTROL

DOCTRINE:
Architecture drift occurs when implementation, discussion, memory, or documentation begins to imply behavior that the repository source does not explicitly support.

DOCTRINE:
Drift is prevented by reading the repository, identifying owning documents, naming assumptions, and refusing to treat memory as doctrine.

DOCTRINE:
The safest answer is the one grounded in the smallest relevant set of owning source documents.

DOCTRINE:
When source is incomplete, the correct response is to identify the gap and propose a source document, section, rule, or amendment that would close it.

RULE_TYPE: INVARIANT
RULE_ID: UNSOURCED_ARCHITECTURE_IS_PROVISIONAL
APPLIES_TO:
- ARCHITECTURE_DISCUSSION
- AI_RESPONSES
STATEMENT: Architecture statements not grounded in current repository source are provisional.
RATIONALE: Unsourced architecture can accidentally become assumed truth.
ENFORCEMENT: Convert provisional architecture into repository source before treating it as binding.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_GAPS_MUST_BE_NAMED
APPLIES_TO:
- ARCHITECTURE_DISCUSSION
- SOURCE_REVIEW
STATEMENT: If current repository source does not define a needed rule, workflow, or boundary, the gap must be named directly.
RATIONALE: Named gaps can be resolved; hidden gaps become bugs.
ENFORCEMENT: Do not silently fill source gaps with assumptions.

RULE_TYPE: ANTI_PATTERN
RULE_ID: ASSUMPTION_BACKFILL
APPLIES_TO:
- AI_RESPONSES
- ARCHITECTURE_WORK
STATEMENT: Filling source gaps with prior project memory, likely intent, or implementation habit without labeling the assumption is prohibited.
RATIONALE: Assumption backfill creates false doctrine.
ENFORCEMENT: Label assumptions or create source before relying on them.

---

SECTION_ID: FAILURE_MODE_HANDLING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TOOL_FAILURES
- SOURCE_DISCOVERY
- AI_SESSION_BOOTSTRAP

FAILURE_RULE:
If repository metadata can be read but a file cannot be found, verify the path, branch, and recent commits before concluding the file is absent.

FAILURE_RULE:
If repository search returns no results, do not assume no files exist.

FAILURE_RULE:
If a required source document cannot be read, disclose the limitation and avoid making binding architecture claims for that scope.

FAILURE_RULE:
If multiple documents appear to own the same scope, identify the conflict and use status, supersession metadata, and direct ownership declarations to determine control.

FAILURE_RULE:
If control cannot be determined, propose a scoped registry, amendment, or source cleanup rather than guessing.

RULE_TYPE: REQUIREMENT
RULE_ID: TOOL_LIMITATIONS_DISCLOSED
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DISCOVERY
STATEMENT: Tool or retrieval limitations affecting source confidence must be disclosed before making repository-state claims.
RATIONALE: Hidden tool limitations create false certainty.
ENFORCEMENT: Repository-state answers should distinguish verified source from inferred source.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- README_ACCEPTANCE
- SOURCE_DISCOVERY
- DRIFT_CONTROL

ACCEPTANCE_CRITERIA:
- The README identifies the repository as the current source-of-truth container.
- The README does not require updating every time an ordinary source document is added.
- The README defines how source documents are discovered through repository structure, routing indexes, domain indexes, build-readiness indexes, dependency maps, and metadata.
- The README defines the required session bootstrap path.
- The README routes document grammar work to ZPE-SPEC-1.
- The README routes workflow and relationship work to ZPE-GRAPH-1.
- The README blocks implementation planning unless explicitly approved during the current phase.
- The README defines when it should and should not be updated.
- The README names anti-patterns that would create manual index drift or conversation-driven doctrine.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can start here, locate current source documents without relying on a manually maintained file list, avoid old project drift, and determine when additional source reading is required.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- REPOSITORY_ENTRYPOINT
- SOURCE_OF_TRUTH
- AI_ALIGNMENT

RULE_TYPE: INVARIANT
RULE_ID: START_FROM_REPO_NOT_MEMORY
APPLIES_TO:
- ALL_AI_SESSIONS
- ALL_ARCHITECTURE_WORK
STATEMENT: Start from the repository, not memory.
RATIONALE: The repository is durable; memory is not.
ENFORCEMENT: Any session that bypasses repository source must be treated as unaligned until source is verified.

RULE_TYPE: INVARIANT
RULE_ID: ENTRYPOINT_NOT_INDEX
APPLIES_TO:
- README_MAINTENANCE
- SOURCE_DISCOVERY
STATEMENT: This README is an entrypoint and discovery protocol, not a complete doctrine index.
RATIONALE: Discovery protocols scale; manual indexes drift.
ENFORCEMENT: Do not require README edits for ordinary source document additions.
