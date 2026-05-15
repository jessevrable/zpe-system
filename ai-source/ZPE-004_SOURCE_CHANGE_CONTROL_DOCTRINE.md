DOC_ID: ZPE-004
DOC_TITLE: Source Change Control Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-15
LAST_APPROVED: 2026-05-15
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_CHANGE_CONTROL
- CHANGE_DOCUMENT_BEHAVIOR
- AMENDMENT_CONTROL
- SOURCE_CLEANUP_CONTROL
- SOURCE_EDIT_BOUNDARIES
- CHANGE_APPROVAL_GATING
- CHANGE_INTEGRATION_ROUTING

OWNS:
- SOURCE_CHANGE_DEFINITIONS
- CHANGE_CLASSIFICATION_RULES
- CHANGE_DOCUMENT_REQUIREMENTS
- DIRECT_EDIT_RULES
- AMENDMENT_RULES
- SOURCE_CLEANUP_RULES
- CHANGE_APPROVAL_RULES
- CHANGE_INTEGRATION_ROUTING_RULES
- CHANGE_STATUS_PATH_RULES
- CHANGE_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_FOLDER_BEHAVIOR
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

RELATED_DOCS:
- README.md
- ai-source/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- ai-source/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- ai-source/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- ai-source/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_CHANGE_CONTROL
- AMENDMENTS
- SOURCE_CLEANUP
- CHANGE_DOCUMENTS
- DRIFT_CONTROL
- AI_ALIGNMENT

---

SECTION_ID: CHANGE_CONTROL_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_CHANGE_CONTROL
- CHANGE_DOCUMENT_BEHAVIOR

STATEMENT:
ZPE-004 defines how source changes are classified, when direct edits are allowed, when scoped CHANGE documents are required, how amendments are controlled, how accepted changes are routed toward integration, and how change document paths remain stable across lifecycle status changes.

NON_GOALS:
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_STATUS_BEHAVIOR
- DEFINE_SUPERSESSION_BEHAVIOR
- DEFINE_REGISTRY_BEHAVIOR
- DEFINE_FOLDER_BEHAVIOR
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

DOCTRINE:
Source changes must be classified before source files are edited.

DOCTRINE:
Direct edits are allowed only when the edit does not require separate change traceability.

DOCTRINE:
Scoped CHANGE documents are required when a proposed change affects current truth, ownership, supersession, source routing, read order, implementation gating, or multiple source documents.

DOCTRINE:
Core doctrine must not be rewritten for ordinary implementation details.

DOCTRINE:
Accepted change material must eventually resolve into one controlling current-truth location.

DOCTRINE:
Change document status must be controlled by metadata, not status-based folders.

DOCTRINE:
Change control exists to prevent duplicate current truth, hidden assumptions, and undocumented architecture drift.

---

SECTION_ID: SOURCE_CHANGE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- SOURCE_CHANGE_DEFINITIONS
- CHANGE_CLASSIFICATION_RULES

SOURCE_CHANGE_DEF:
A source change is any repository modification that affects current truth, source interpretation, source routing, ownership boundaries, status, supersession, integration, read order, implementation gating, or architecture-control behavior.

DIRECT_EDIT_DEF:
A direct edit changes an existing source document without creating a separate CHANGE document.

SCOPED_CHANGE_DOCUMENT_DEF:
A scoped CHANGE document proposes or records a bounded amendment to existing source, future source, source routing, source status, source cleanup, or implementation gating.

ORDINARY_EDIT_DEF:
An ordinary edit is a source edit that does not change current truth, ownership, status, supersession, registry routing, required read order, implementation gating, or source authority.

SOURCE_CLEANUP_DEF:
Source cleanup is a controlled change that resolves misplaced files, duplicate truth, metadata mismatch, status mismatch, stale routing, folder mismatch, or supersession gaps.

AMENDMENT_DEF:
An amendment is a scoped change that modifies the meaning, rule behavior, workflow behavior, ownership boundary, or acceptance criteria of an existing source document.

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
- FOLDER_PLACEMENT_CHANGE
- IMPLEMENTATION_GATE_CHANGE

CLASSIFICATION_RULE:
A change may have secondary effects, but it must have one primary classification.

CLASSIFICATION_RULE:
When classification cannot be determined from current source metadata, stop and name the classification gap.

CLASSIFICATION_RULE:
The selected classification must determine whether direct edit, scoped CHANGE document, or source cleanup is required.

RULE_TYPE: REQUIREMENT
RULE_ID: SOURCE_CHANGES_REQUIRE_CLASSIFICATION
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Source changes must be classified before source files are created, edited, moved, integrated, or superseded.
RATIONALE: Unclassified edits create drift.
ENFORCEMENT: Do not edit source until the change type is identified.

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
- The edit updates metadata that does not change ownership, status, supersession, read order, routing, or current truth.
- The edit integrates previously approved source material into the accepting ACTIVE source according to ZPE-002.

DIRECT_EDIT_PROHIBITED_WHEN:
- The edit changes current truth.
- The edit changes ownership scope.
- The edit changes `DOES_NOT_OWN`.
- The edit changes source status behavior.
- The edit creates or removes implementation gating.
- The edit changes required read order.
- The edit changes registry routing.
- The edit supersedes another document, section, rule, workflow, or scope.
- The edit affects multiple source documents without traceability.
- The edit would erase rejected, historical, or superseded context needed for audit.

RULE_TYPE: REQUIREMENT
RULE_ID: DIRECT_EDITS_MUST_NOT_HIDE_ARCHITECTURE_CHANGE
APPLIES_TO:
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Direct edits must not hide architecture changes that require scoped traceability.
RATIONALE: Hidden architecture changes create false continuity.
ENFORCEMENT: Use a scoped CHANGE document or source cleanup path when meaning, ownership, routing, status, supersession, or gating changes.

---

SECTION_ID: CHANGE_DOCUMENT_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_DOCUMENT_BEHAVIOR
- AMENDMENT_CONTROL

CHANGE_DOCUMENT_REQUIRED_WHEN:
- Current truth changes before the owning ACTIVE document is ready to absorb the change.
- A proposal affects multiple source documents.
- A proposal affects source ownership.
- A proposal affects supersession or integration.
- A proposal affects registry routing.
- A proposal affects domain folder placement.
- A proposal creates implementation gating.
- A proposal changes workflow, authority, dependency, or impact-analysis behavior.
- A proposal requires acceptance criteria before integration.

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
STATEMENT: A scoped CHANGE document is required when a source change must remain independently traceable before integration.
RATIONALE: Traceable changes prevent silent doctrine mutation.
ENFORCEMENT: Do not bury traceable architecture changes inside ordinary edits.

---

SECTION_ID: AMENDMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AMENDMENT_CONTROL
- SOURCE_CHANGE_CONTROL

AMENDMENT_RULE:
An amendment must identify the exact document, section, rule, workflow, entity, relationship, or scope it modifies.

AMENDMENT_RULE:
An amendment must not imply broader authority than its declared scope.

AMENDMENT_RULE:
An amendment must declare whether it extends, replaces, clarifies, deprecates, or temporarily overrides the target source.

AMENDMENT_RULE:
An amendment must identify whether migration or validation is required.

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
- UPDATE_METADATA
- CREATE_OR_UPDATE_REGISTRY
- CREATE_SCOPED_CHANGE
- ADD_SUPERSESSION_METADATA
- MARK_SUPERSEDED
- MARK_HISTORICAL
- MARK_REJECTED
- INTEGRATE_ACCEPTED_SOURCE
- NAME_UNRESOLVED_CONFLICT

SOURCE_CLEANUP_REQUIRED_WHEN:
- Folder path and metadata disagree.
- Two or more source documents appear to control the same scope.
- A registry routes to a non-owning, moved, deleted, rejected, superseded, or historical source.
- A document has status that does not match lifecycle behavior under ZPE-002.
- A source file is placed by topic mention instead of declared ownership.
- A source document has ambiguous current-truth authority.
- A source document depends on prior chat memory to be interpreted correctly.

SOURCE_CLEANUP_RULE:
Cleanup must preserve traceability when current truth is affected.

SOURCE_CLEANUP_RULE:
Cleanup must not erase historical context required to understand supersession, rejection, integration, or migration.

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
CHANGE document paths should remain stable across lifecycle transitions unless folder placement itself is incorrect under ZPE-003.

CHANGE_STATUS_PATH_RULE:
Moving a CHANGE document only to represent `STATUS` change is prohibited.

CHANGE_STATUS_PATH_RULE:
Status-based source folders such as `active`, `integrated`, or `superseded` must not be used as authoritative lifecycle controls.

RULE_TYPE: INVARIANT
RULE_ID: STATUS_LIVES_IN_METADATA_NOT_PATH
APPLIES_TO:
- CHANGE_DOCUMENTS
- SOURCE_LIFECYCLE_CONTROL
STATEMENT: Source document status must be declared in metadata and must not be controlled by folder location.
RATIONALE: Moving files to represent lifecycle status creates unstable paths, duplicate status signals, and reference drift.
ENFORCEMENT: Do not create status-based source folders such as `active`, `integrated`, or `superseded` unless they are explicitly generated inventory or non-authoritative navigation.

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
- Changing folder placement rules.
- Changing source status doctrine.
- Changing source discovery doctrine.

APPROVAL_RULE:
Approval must identify approved scope.

APPROVAL_RULE:
Approval must identify whether the change is approved for planning, source modification, implementation planning, implementation execution, or integration.

APPROVAL_RULE:
Approval for source definition does not automatically approve implementation work.

RULE_TYPE: REQUIREMENT
RULE_ID: APPROVAL_SCOPE_REQUIRED
APPLIES_TO:
- CHANGE_APPROVAL_GATING
STATEMENT: Approval must declare the scope and type of approved action.
RATIONALE: Ambiguous approval creates implementation drift.
ENFORCEMENT: Treat approval without scope as insufficient for source status changes or implementation gating.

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

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_APPROVAL_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- SOURCE_CHANGE_CONTROL
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of source doctrine or a source change does not automatically approve implementation planning, schema design, code work, deployment work, or build execution.
RATIONALE: The project is doctrine-first unless implementation is explicitly approved.
ENFORCEMENT: Do not move from source control into implementation work without explicit implementation approval.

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
Changing ownership, status, supersession, registry routing, or folder placement without explicit change classification.

ANTI_PATTERN:
Resolving source conflict by rewriting whichever file is easier to edit.

ANTI_PATTERN:
Using CHANGE documents as brainstorming notes.

ANTI_PATTERN:
Using status-based source folders as authoritative lifecycle state.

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
- The document defines approval scope requirements.
- The document separates source approval from implementation approval.
- The document defines integration routing.
- The document defines status-in-metadata and stable-path rules for CHANGE documents.
- The document blocks hidden architecture changes.
- The document does not redefine document grammar.
- The document does not redefine status behavior.
- The document does not define implementation plans.
- The document aligns with README, ZPE-SPEC-1, ZPE-001, ZPE-002, and ZPE-003.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_CHANGE_CONTROL
- DRIFT_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: CHANGE_CONTROL_PREVENTS_HIDDEN_TRUTH_MUTATION
APPLIES_TO:
- ALL_SOURCE_CHANGES
STATEMENT: Source changes that affect current truth, ownership, routing, status, supersession, integration, or implementation gating must be classified and traceable.
RATIONALE: Hidden truth mutation creates architecture drift.
ENFORCEMENT: Use direct edit only when allowed; otherwise use scoped CHANGE, source cleanup, supersession, or integration routing.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_CHANGE_DOES_NOT_EQUAL_IMPLEMENTATION
APPLIES_TO:
- ALL_SOURCE_CHANGES
- IMPLEMENTATION_CONTROL
STATEMENT: Source change approval does not equal implementation approval.
RATIONALE: Doctrine and execution are separate phases.
ENFORCEMENT: Stop at source definition unless implementation is explicitly approved.