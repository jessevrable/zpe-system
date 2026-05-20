DOC_ID: ZPE-002
DOC_TITLE: Source Status and Supersession Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_STATUS_DOCTRINE
- SUPERSESSION_DOCTRINE
- SOURCE_LIFECYCLE_CONTROL
- CONFLICT_RESOLUTION
- CHANGE_INTEGRATION_CONTROL
- CURRENT_TRUTH_SELECTION

OWNS:
- STATUS_BEHAVIOR_RULES
- STATUS_TRANSITION_RULES
- SUPERSESSION_RULES
- SAME_DOCUMENT_UPDATE_RULES
- INTEGRATION_RULES
- HISTORICAL_SOURCE_RULES
- CONFLICT_RESOLUTION_RULES
- CURRENT_TRUTH_SELECTION_RULES
- DRAFT_PLANNING_USE_RULES

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_ROUTING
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

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SOURCE_STATUS
- SUPERSESSION
- SOURCE_LIFECYCLE
- CONFLICT_RESOLUTION
- CURRENT_TRUTH
- CHANGE_INTEGRATION

---

SECTION_ID: STATUS_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_STATUS_DOCTRINE
- SUPERSESSION_DOCTRINE
- CURRENT_TRUTH_SELECTION

STATEMENT:
ZPE-002 defines how source document status values behave, how current truth is selected, how source material is superseded, how accepted changes are integrated, and how lifecycle conflicts are resolved.

NON_GOALS:
- DEFINE_APPROVED_STATUS_VOCABULARY_FROM_SCRATCH
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_SOURCE_REGISTRY_BEHAVIOR
- DEFINE_DOMAIN_ARCHITECTURE
- DEFINE_PRODUCT_FEATURES
- DEFINE_IMPLEMENTATION_PLANS

DOCTRINE:
Status values are source-control signals, not labels for convenience.

DOCTRINE:
A source document controls current truth only when status, ownership scope, and supersession metadata support that authority.

---

SECTION_ID: STATUS_BEHAVIOR_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STATUS_BEHAVIOR_RULES
- CURRENT_TRUTH_SELECTION_RULES

STATUS_BEHAVIOR:
DRAFT = Planning material. Does not control current truth. May be used for planning only when explicit planning-use approval applies to the requested scope.

STATUS_BEHAVIOR:
ACTIVE = Current controlling source only within declared `PRIMARY_SCOPE` and `OWNS`, excluding anything declared in `DOES_NOT_OWN`, superseded for the requested scope, or limited by ACTIVE amendments.

STATUS_BEHAVIOR:
IMPLEMENTED = Built or applied work that may still require integration into an ACTIVE source document before becoming stable doctrine.

STATUS_BEHAVIOR:
INTEGRATED = Previously separate source whose accepted content has been absorbed into an ACTIVE accepting source document. The accepting source carries current truth after integration.

STATUS_BEHAVIOR:
SUPERSEDED = Replaced by newer source material for the declared superseded document, section, rule, workflow, or scope.

STATUS_BEHAVIOR:
REJECTED = Intentionally not adopted and must not be used as current truth.

STATUS_BEHAVIOR:
HISTORICAL = Preserved context only and must not control current architecture unless an ACTIVE source document explicitly incorporates a specific historical section, rule, or scope.

RULE_TYPE: INVARIANT
RULE_ID: STATUS_ALONE_NOT_AUTHORITY
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
STATEMENT: Status alone does not grant source authority; authority requires matching status, declared ownership scope, and non-superseded control over the requested scope.
RATIONALE: ACTIVE status without scope creates false authority.
ENFORCEMENT: Do not treat a document as controlling source unless status and scope both support control.

---

SECTION_ID: CURRENT_TRUTH_SELECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CURRENT_TRUTH_SELECTION_RULES
- CONFLICT_RESOLUTION

TRUTH_SELECTION_ORDER:
1. User-specified repository path, only when the target document exists, has `STATUS: ACTIVE`, explicitly owns the requested scope through `PRIMARY_SCOPE` or `OWNS`, and is not superseded for that scope.
2. ACTIVE source document that explicitly owns the requested scope through `PRIMARY_SCOPE` or `OWNS`.
3. ACTIVE scoped CHANGE document that explicitly amends the owning source and has not been integrated, superseded, rejected, or expired.
4. ACTIVE registry only for routing, not for domain truth unless the registry explicitly owns the affected registry scope.
5. DRAFT source only for planning use and only when an explicit planning-use approval block applies to the requested scope.
6. HISTORICAL, REJECTED, SUPERSEDED, and non-incorporated INTEGRATED documents as context only.

TRUTH_SELECTION_RULE:
A document controls only the scope it explicitly owns.

TRUTH_SELECTION_RULE:
ACTIVE status does not grant global authority.

TRUTH_SELECTION_RULE:
A newer document does not supersede an older document unless supersession is explicit.

TRUTH_SELECTION_RULE:
A file's location, name, length, recency, version number, or perceived quality does not determine controlling truth.

RULE_TYPE: INVARIANT
RULE_ID: CURRENT_TRUTH_REQUIRES_STATUS_AND_SCOPE
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
STATEMENT: A source document defines current truth only when its status, ownership scope, and supersession metadata support that authority.
RATIONALE: Current truth must be deterministic.
ENFORCEMENT: Documents must not be treated as controlling source based on title, file path, version number, recency, or familiarity alone.

---

SECTION_ID: DRAFT_PLANNING_USE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_STATUS_DOCTRINE
- PLANNING_USE_CONTROL

PLANNING_USE_APPROVAL_REQUIRED_FIELDS:
- APPROVAL_SCOPE
- APPROVED_BY
- APPROVED_DATE
- PLANNING_USE_LIMIT
- CURRENT_TRUTH_LIMIT
- EXPIRATION_CONDITION

PLANNING_USE_RULE:
DRAFT documents do not control current truth.

PLANNING_USE_RULE:
A DRAFT document may be used for planning only when it contains explicit planning-use approval for the requested scope.

PLANNING_USE_RULE:
Planning approval does not convert DRAFT source into ACTIVE doctrine.

RULE_TYPE: REQUIREMENT
RULE_ID: DRAFT_PLANNING_APPROVAL_EXPLICIT
APPLIES_TO:
- DRAFT_SOURCE_DOCUMENTS
STATEMENT: A DRAFT document may be used for planning only when it contains an explicit planning-use approval block defining scope, approver, date, limits, and expiration condition.
RATIONALE: DRAFT planning use must not become hidden current truth.
ENFORCEMENT: DRAFT documents without valid planning-use approval are context only.

RULE_TYPE: INVARIANT
RULE_ID: DRAFT_NEVER_CONTROLS_CURRENT_TRUTH
APPLIES_TO:
- DRAFT_SOURCE_DOCUMENTS
STATEMENT: DRAFT documents must not define current truth.
RATIONALE: Drafts are not approved doctrine.
ENFORCEMENT: Promote to ACTIVE or create an ACTIVE amendment before treating draft content as controlling source.

---

SECTION_ID: SAME_DOCUMENT_UPDATE_VS_SUPERSESSION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SUPERSESSION_DOCTRINE
- SAME_DOCUMENT_UPDATE_RULES
- SOURCE_LIFECYCLE_CONTROL

SAME_DOCUMENT_UPDATE_DEF:
A same-document update changes the contents of an existing `DOC_ID` without creating a new controlling source document.

SUPERSESSION_DEF:
Supersession replaces one controlling source document, section, rule, workflow, or scope with another controlling source document, section, rule, workflow, or scope.

SAME_DOCUMENT_UPDATE_RULE:
A same-document update may change `VERSION`, `LAST_UPDATED`, sections, rules, or metadata while preserving the same `DOC_ID`.

SUPERSESSION_RULE:
Supersession must be explicit and may be full or partial.

SUPERSESSION_RULE:
Partial supersession must identify the affected document, section, rule, workflow, or scope.

RULE_TYPE: REQUIREMENT
RULE_ID: VERSION_UPDATE_NOT_SUPERSESSION
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
STATEMENT: Updating `VERSION` or `LAST_UPDATED` on the same `DOC_ID` is not supersession unless `SUPERSEDES`, `SUPERSEDED_BY`, or a scoped supersession section declares it.
RATIONALE: Version changes and replacement are different lifecycle events.
ENFORCEMENT: Do not infer supersession from a version number or updated date.

RULE_TYPE: REQUIREMENT
RULE_ID: SUPERSESSION_MUST_BE_EXPLICIT
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
STATEMENT: Supersession must identify the replaced document, section, rule, workflow, or scope.
RATIONALE: Supersession changes current truth and must be traceable.
ENFORCEMENT: Treat unclear replacement as unresolved conflict, not supersession.

---

SECTION_ID: INTEGRATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGE_INTEGRATION_CONTROL
- SOURCE_LIFECYCLE_CONTROL

INTEGRATION_TRACE_REQUIRED_FIELDS:
- INTEGRATED_SOURCE_DOC_ID
- INTEGRATED_SOURCE_PATH
- ACCEPTING_DOC_ID
- ACCEPTING_SOURCE_PATH
- INTEGRATED_SCOPE
- INTEGRATED_DATE
- CURRENT_TRUTH_LOCATION

INTEGRATION_RULE:
A document may be marked INTEGRATED only when its accepted content is represented in an ACTIVE accepting source document.

INTEGRATION_RULE:
An INTEGRATED document is no longer controlling source unless an ACTIVE source document explicitly incorporates it.

INTEGRATION_RULE:
The accepting ACTIVE document carries current truth after integration.

INTEGRATION_RULE:
Integration must not leave two separate documents claiming to control the same scope.

RULE_TYPE: REQUIREMENT
RULE_ID: INTEGRATED_CONTENT_MUST_HAVE_ACCEPTING_SOURCE
APPLIES_TO:
- INTEGRATED_SOURCE_DOCUMENTS
STATEMENT: A document may be marked INTEGRATED only when the accepted content is represented in an ACTIVE accepting source document.
RATIONALE: Integration without an accepting source creates missing current truth.
ENFORCEMENT: Do not mark source INTEGRATED until the accepting ACTIVE source carries the accepted content.

RULE_TYPE: INVARIANT
RULE_ID: INTEGRATED_SOURCE_NOT_COMPETING_TRUTH
APPLIES_TO:
- INTEGRATED_SOURCE_DOCUMENTS
STATEMENT: An INTEGRATED document must not remain separate controlling truth for the integrated scope.
RATIONALE: Integration collapses accepted truth into the accepting source.
ENFORCEMENT: Use the accepting ACTIVE source for current truth.

---

SECTION_ID: HISTORICAL_SOURCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HISTORICAL_SOURCE_RULES
- CURRENT_TRUTH_SELECTION_RULES

HISTORICAL_RULE:
HISTORICAL documents are preserved context only.

HISTORICAL_RULE:
HISTORICAL documents must not define current truth.

HISTORICAL_RULE:
An ACTIVE source document may explicitly incorporate a specific historical section, rule, or scope.

HISTORICAL_RULE:
Historical incorporation must identify the historical source and incorporated scope.

RULE_TYPE: INVARIANT
RULE_ID: HISTORICAL_NEVER_CONTROLS_CURRENT_TRUTH
APPLIES_TO:
- HISTORICAL_SOURCE_DOCUMENTS
STATEMENT: HISTORICAL documents must not define current truth unless an ACTIVE source document explicitly incorporates a specific historical section, rule, or scope.
RATIONALE: Historical source is context, not control.
ENFORCEMENT: Do not use historical material as controlling source without ACTIVE incorporation.

---

SECTION_ID: CONFLICT_RESOLUTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CONFLICT_RESOLUTION
- CURRENT_TRUTH_SELECTION_RULES

CONFLICT_RULE:
If two ACTIVE documents appear to control the same scope, compare `DOC_ID`, `STATUS`, `PRIMARY_SCOPE`, `OWNS`, `DOES_NOT_OWN`, `DEPENDS_ON`, `RELATED_DOCS`, `SUPERSEDES`, `SUPERSEDED_BY`, and `ACTIVE_AMENDMENTS`.

CONFLICT_RULE:
If one ACTIVE document directly owns the requested scope and the other only references it, the directly owning document controls.

CONFLICT_RULE:
If an ACTIVE scoped CHANGE document explicitly amends an owning source and has not expired, been integrated, been superseded, or been rejected, the scoped CHANGE controls only within its amendment scope.

CONFLICT_RULE:
If two documents still appear to control the same scope after metadata review, the conflict must be named.

CONFLICT_RULE:
Unresolved conflicts must not be silently resolved through guesswork.

RULE_TYPE: REQUIREMENT
RULE_ID: CONFLICTS_MUST_BE_NAMED
APPLIES_TO:
- CONFLICT_RESOLUTION
- AI_RESPONSES
STATEMENT: If current source control cannot be determined from metadata, the conflict must be named before any architecture decision is made.
RATIONALE: Hidden conflicts become hidden drift.
ENFORCEMENT: Do not choose a controlling document by intuition, memory, or preference.

---

SECTION_ID: STATUS_TRANSITION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_LIFECYCLE_CONTROL
- STATUS_TRANSITION_RULES

ALLOWED_STATUS_TRANSITIONS:
- DRAFT -> ACTIVE
- DRAFT -> REJECTED
- DRAFT -> HISTORICAL
- ACTIVE -> SUPERSEDED
- ACTIVE -> HISTORICAL
- DRAFT CHANGE -> IMPLEMENTED
- ACTIVE CHANGE -> IMPLEMENTED
- IMPLEMENTED CHANGE -> INTEGRATED
- IMPLEMENTED CHANGE -> ACTIVE
- INTEGRATED -> HISTORICAL
- SUPERSEDED -> HISTORICAL
- REJECTED -> HISTORICAL

STATUS_TRANSITION_RULE:
`CHANGE` is a `DOC_TYPE`, not a `STATUS`.

STATUS_TRANSITION_RULE:
A CHANGE document may have status DRAFT, ACTIVE, IMPLEMENTED, INTEGRATED, REJECTED, SUPERSEDED, or HISTORICAL according to lifecycle state.

STATUS_TRANSITION_RULE:
An ACTIVE document may transition to HISTORICAL only when its owned scope is no longer current and no replacement controlling document is required.

STATUS_TRANSITION_RULE:
If the owned scope remains current, ACTIVE must transition to SUPERSEDED, not HISTORICAL.

STATUS_TRANSITION_RULE:
Status transitions that affect current truth must update supersession, integration, amendment, or related-doc metadata.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVE_TO_HISTORICAL_REQUIRES_SCOPE_RETIREMENT
APPLIES_TO:
- ACTIVE_SOURCE_DOCUMENTS
STATEMENT: An ACTIVE document may transition to HISTORICAL only when its owned scope is no longer current and no replacement controlling document is required.
RATIONALE: Current source cannot disappear without replacement while its scope remains current.
ENFORCEMENT: If the scope remains current, transition to SUPERSEDED and identify the replacement source.

---

SECTION_ID: STATUS_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- SOURCE_LIFECYCLE_CONTROL

ANTI_PATTERN:
Treating newest file as controlling source.

ANTI_PATTERN:
Treating higher version number as supersession without explicit metadata.

ANTI_PATTERN:
Leaving an integrated change document as competing current truth.

ANTI_PATTERN:
Using DRAFT documents as binding doctrine without ACTIVE promotion or scoped ACTIVE amendment.

ANTI_PATTERN:
Using HISTORICAL documents as current source without explicit ACTIVE incorporation.

ANTI_PATTERN:
Resolving conflicts from memory instead of metadata.

ANTI_PATTERN:
Marking ACTIVE source as HISTORICAL while its owned scope remains current.

ANTI_PATTERN:
Marking source INTEGRATED without identifying an accepting ACTIVE source.

RULE_TYPE: ANTI_PATTERN
RULE_ID: RECENCY_BASED_TRUTH_SELECTION
APPLIES_TO:
- CURRENT_TRUTH_SELECTION
- AI_RETRIEVAL
STATEMENT: Selecting controlling truth because a file is newer, recently edited, higher versioned, or more familiar is prohibited.
RATIONALE: Recency is not authority.
ENFORCEMENT: Use status, scope, ownership, supersession, and amendments.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_STATUS_DOCTRINE
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines behavior for every approved status.
- The document defines how current truth is selected.
- The document prevents implied supersession.
- The document distinguishes same-document updates from supersession.
- The document defines DRAFT planning-use approval requirements.
- The document defines integration behavior and trace requirements.
- The document defines historical source behavior.
- The document defines conflict resolution behavior.
- The document blocks recency, path, name, version, and memory-based truth selection.
- The document clarifies that CHANGE is a DOC_TYPE, not a STATUS.
- The document prevents ACTIVE scope from disappearing into HISTORICAL without retirement.
- The document does not redefine document grammar.
- The document does not define implementation plans.
- The document aligns with README, ZPE-SPEC-1, ZPE-001, ZPE-003, ZPE-004, and ZPE-005.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_STATUS_DOCTRINE
- CURRENT_TRUTH_SELECTION_RULES

RULE_TYPE: INVARIANT
RULE_ID: CURRENT_TRUTH_MUST_BE_DETERMINISTIC
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- CURRENT_TRUTH_SELECTION
STATEMENT: Current truth must be selected through deterministic status, scope, ownership, supersession, integration, amendment, and registry-routing rules.
RATIONALE: Deterministic source control prevents architecture drift.
ENFORCEMENT: If deterministic selection fails, name the conflict or gap before making architecture decisions.

RULE_TYPE: INVARIANT
RULE_ID: SOURCE_LIFECYCLE_MUST_BE_TRACEABLE
APPLIES_TO:
- ALL_SOURCE_DOCUMENTS
- SOURCE_LIFECYCLE_CONTROL
STATEMENT: Source lifecycle changes that affect current truth must preserve traceability through metadata, explicit transition rules, or scoped source cleanup.
RATIONALE: Untraceable lifecycle changes create ambiguous doctrine.
ENFORCEMENT: Do not rely on lifecycle changes that cannot be traced to metadata or an ACTIVE source decision.