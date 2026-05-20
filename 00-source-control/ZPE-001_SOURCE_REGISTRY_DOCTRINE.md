DOC_ID: ZPE-001
DOC_TITLE: Source Registry Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 2.0
CREATED_DATE: 2026-05-15
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- REGISTRY_BEHAVIOR
- SOURCE_DISCOVERY_CONTROL
- SOURCE_INDEX_BEHAVIOR
- DOMAIN_ROUTING
- AI_RETRIEVAL_ROUTING
- WORK_TYPE_ROUTING
- BEHAVIOR_TOPIC_ROUTING
- AUTHORITY_LANE_ROUTING
- SOURCE_CREATION_ROUTING
- REGISTRY_MAINTENANCE_BOUNDARY

OWNS:
- SOURCE_REGISTRY_PURPOSE
- REGISTRY_DOCUMENT_RULES
- SOURCE_INDEX_RULES
- MAINTAINED_SOURCE_INDEX_RULES
- WORK_TYPE_ROUTE_RULES
- BEHAVIOR_TOPIC_ROUTE_RULES
- AUTHORITY_LANE_ROUTE_RULES
- BUILD_TARGET_ROUTE_RULES
- QUESTION_PATTERN_ROUTE_RULES
- ROUTING_CONFIDENCE_RULES
- REGISTRY_ENTRY_RULES
- SOURCE_DISCOVERY_ROUTING
- DOMAIN_INDEX_RELATIONSHIP_RULES
- GENERATED_INVENTORY_RULES
- REGISTRY_MAINTENANCE_BOUNDARY
- REGISTRY_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- RULE_GRAMMAR
- SECTION_GRAMMAR
- README_BOOTSTRAP_PROTOCOL
- SYSTEM_GRAPH_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- RETRIEVAL_FIRST_REPOSITORY_STRUCTURE
- DOMAIN_ARCHITECTURE_CONTRACTS
- APP_CONTRACT_NUMBERING_CONTROL
- PRODUCT_FEATURE_DEFINITIONS
- IMPLEMENTATION_PLANNING
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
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
- SOURCE_REGISTRY
- AI_RETRIEVAL
- SOURCE_DISCOVERY
- DOMAIN_ROUTING
- WORK_TYPE_ROUTING
- BEHAVIOR_ROUTING
- AUTHORITY_LANE_ROUTING
- SOURCE_INDEXES
- DRIFT_CONTROL
- REGISTRY_DOCTRINE

---

SECTION_ID: REGISTRY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- SOURCE_DISCOVERY_CONTROL
- AI_RETRIEVAL_ROUTING

STATEMENT:
ZPE-001 defines how source registries, maintained source indexes, routing indexes, behavior-topic maps, authority-lane maps, source-creation indexes, and generated inventories route AI systems to the correct controlling source documents before interpretation, modification, explanation, build planning, or implementation work occurs.

GOALS:
- DEFINE_REGISTRY_BEHAVIOR
- DEFINE_MAINTAINED_SOURCE_INDEX_BEHAVIOR
- DEFINE_WORK_TYPE_ROUTING
- DEFINE_BEHAVIOR_TOPIC_ROUTING
- DEFINE_AUTHORITY_LANE_ROUTING
- DEFINE_QUESTION_PATTERN_ROUTING
- DEFINE_ROUTING_CONFIDENCE
- DEFINE_REGISTRY_ENTRY_GRAMMAR
- PREVENT_AI_RETRIEVAL_AMBIGUITY
- PREVENT_TITLE_BASED_SOURCE_SELECTION
- PREVENT_DUPLICATE_SOURCE_TRUTH
- SUPPORT_DETERMINISTIC_SOURCE_DISCOVERY
- SUPPORT_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE

NON_GOALS:
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_SOURCE_STATUS_BEHAVIOR
- DEFINE_SOURCE_CHANGE_CONTROL
- DEFINE_RETRIEVAL_FIRST_FOLDER_STRUCTURE
- DEFINE_DOMAIN_RUNTIME_BEHAVIOR
- DEFINE_PRODUCT_FEATURES
- DEFINE_IMPLEMENTATION_PLANS
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_OR_BACKEND_CODE

CORE_BOUNDARY:
A registry routes source discovery and source interpretation.

CORE_BOUNDARY:
A registry does not replace source metadata.

CORE_BOUNDARY:
A maintained source index is permitted when deterministic AI routing requires explicit source-family, work-type, behavior-topic, authority-lane, or creation-protocol routing.

CORE_BOUNDARY:
A maintained source index is not duplicate truth when it routes to owning documents and does not replace their metadata or behavioral authority.

CORE_BOUNDARY:
An index may be mandatory maintenance infrastructure within its declared routing scope.

---

SECTION_ID: REGISTRY_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- REGISTRY_BEHAVIOR
- AI_RETRIEVAL
- SOURCE_DISCOVERY_CONTROL
- DRIFT_CONTROL

DOCTRINE:
Registries and indexes exist so AI systems can determine what to read for a specific work request before interpreting, modifying, explaining, planning, or building any part of the system.

DOCTRINE:
Maintained source indexes are source-routing infrastructure, not optional convenience, when source density or adjacency makes metadata-only discovery unreliable.

DOCTRINE:
The enemy is duplicate truth, not maintained indexes.

DOCTRINE:
A maintained source index may list every source document inside its declared routing scope when the list is necessary for deterministic retrieval and maintenance.

DOCTRINE:
A maintained source index must route to owning documents without becoming the behavioral source of truth for those documents.

DOCTRINE:
Metadata remains the authority boundary; indexes route readers to metadata and owning content.

DOCTRINE:
Repository structure alone is not sufficient when source families become dense, adjacent, cross-dependent, numbered, behavior-specific, or implementation-facing.

DOCTRINE:
AI systems must identify the applicable source route before making architecture claims, source changes, behavior explanations, build recommendations, or implementation decisions.

DOCTRINE:
When no route exists for a requested work type, behavior topic, authority lane, or build target, the missing route must be named as a source-routing gap.

RULE_TYPE: INVARIANT
RULE_ID: INDEXES_ROUTE_OWNING_DOCS_CONTROL
APPLIES_TO:
- ALL_REGISTRY_DOCUMENTS
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: Indexes and registries route AI systems to source truth; owning documents control source truth within their declared scope.
RATIONALE: Routing infrastructure must not become competing doctrine.
ENFORCEMENT: Binding behavior, authority, workflow, lifecycle, synchronization, computation, or implementation claims must resolve through owning source documents after routing.

RULE_TYPE: INVARIANT
RULE_ID: AI_WORK_REQUIRES_ROUTE_BEFORE_INTERPRETATION
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DOCUMENT_WORK
- BEHAVIOR_EXPLANATION
- BUILD_PLANNING
- IMPLEMENTATION_WORK
STATEMENT: Before interpreting, modifying, explaining, planning, or building any ZPE system area, AI systems must identify the applicable source route, read the minimum required documents, and state whether routing confidence is direct, index-routed, metadata-routed, inferred, or unresolved.
RATIONALE: AI drift occurs when related documents are read without confirming which source documents control the requested work.
ENFORCEMENT: If no route exists or routing is unresolved, the AI must name the routing gap before making architecture or implementation claims.

---

SECTION_ID: REGISTRY_OBJECT_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGISTRY_DOCUMENT_RULES
- SOURCE_INDEX_RULES

APPROVED_REGISTRY_TYPES:
- REPOSITORY_ENTRYPOINT
- SOURCE_DISCOVERY_REGISTRY
- MAINTAINED_SOURCE_INDEX
- REPOSITORY_SOURCE_INDEX
- DOMAIN_SOURCE_INDEX
- FOUNDATIONAL_SOURCE_INDEX
- WORK_TYPE_ROUTING_INDEX
- BEHAVIOR_TOPIC_ROUTING_INDEX
- AUTHORITY_LANE_ROUTING_INDEX
- SOURCE_CREATION_PROTOCOL_INDEX
- BUILD_READINESS_INDEX
- GENERATED_INVENTORY
- HISTORICAL_REGISTRY

REGISTRY_TYPE_DEF:
REPOSITORY_ENTRYPOINT = Defines repository-level startup and source discovery protocol.

REGISTRY_TYPE_DEF:
SOURCE_DISCOVERY_REGISTRY = Defines rules for locating source documents across repository scopes.

REGISTRY_TYPE_DEF:
MAINTAINED_SOURCE_INDEX = Human-maintained registry document that lists source documents within a declared routing scope because deterministic AI discovery requires explicit routing.

REGISTRY_TYPE_DEF:
REPOSITORY_SOURCE_INDEX = Maintained source index that routes source families and points AI sessions to the correct family index, domain index, or controlling source document.

REGISTRY_TYPE_DEF:
DOMAIN_SOURCE_INDEX = Maintained source index for one source domain or authority lane.

REGISTRY_TYPE_DEF:
FOUNDATIONAL_SOURCE_INDEX = Maintained index for source-control, vocabulary, graph, and repository-level doctrine.

REGISTRY_TYPE_DEF:
WORK_TYPE_ROUTING_INDEX = Maintained routing index that maps user work types to minimum required reading sets and routing confidence requirements.

REGISTRY_TYPE_DEF:
BEHAVIOR_TOPIC_ROUTING_INDEX = Maintained routing index that maps behavior questions to controlling source documents, verifying source documents, and non-controlling context.

REGISTRY_TYPE_DEF:
AUTHORITY_LANE_ROUTING_INDEX = Maintained routing index that maps authority concepts to controlling source documents by authority lane.

REGISTRY_TYPE_DEF:
SOURCE_CREATION_PROTOCOL_INDEX = Maintained index or checklist that defines required read, create, verify, update, and map steps for future source document creation or modification.

REGISTRY_TYPE_DEF:
BUILD_READINESS_INDEX = Maintained index that maps approved build targets, source readiness, missing source blockers, read-before-planning requirements, and next-build routing after implementation planning is approved.

REGISTRY_TYPE_DEF:
GENERATED_INVENTORY = Machine-generated source listing used for navigation only.

REGISTRY_TYPE_DEF:
HISTORICAL_REGISTRY = Preserved index that does not define current truth.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRY_TYPE_REQUIRED
APPLIES_TO:
- REGISTRY_DOCUMENTS
STATEMENT: Registry documents must declare their routing type through `DOC_TYPE`, `PRIMARY_SCOPE`, `OWNS`, section scope, and routing sections.
RATIONALE: Registry behavior differs by purpose and must be bounded.
ENFORCEMENT: A registry without clear routing type must be treated as incomplete.

---

SECTION_ID: MAINTAINED_SOURCE_INDEX_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MAINTAINED_SOURCE_INDEX_RULES
- SOURCE_DISCOVERY_CONTROL
- AI_RETRIEVAL_ROUTING

MAINTAINED_INDEX_REQUIRED_WHEN:
- A source family contains multiple ACTIVE documents with adjacent or overlapping concepts.
- A source family contains numbering sequences that must not drift.
- AI sessions cannot reliably determine current routing from folder inspection alone.
- A source family contains cross-dependent documents where read order matters.
- A source family contains broad doctrine and specialized contracts.
- A source family contains current and non-current documents that could be confused without routing.
- Missing index entries would cause new documents to be created in the wrong folder, with wrong DOC_ID, or with duplicate ownership.
- A folder contains behavior-specific, authority-specific, or build-facing source documents.

MAINTAINED_INDEX_ALLOWED_WHEN:
- The index improves deterministic source discovery.
- The index routes to owning documents without replacing them.
- The index has explicit maintenance triggers.
- The index summarizes ownership lanes instead of copying full metadata.
- The index defines read-first, read-next, verify-with, or do-not-route-here guidance.

MAINTAINED_INDEX_PROHIBITED_WHEN:
- It claims ownership beyond routing.
- It duplicates full document metadata.
- It restates behavioral doctrine from target documents.
- It is maintained in a document whose scope is not source discovery or routing.
- It becomes a substitute for reading owning documents.

RULE_TYPE: REQUIREMENT
RULE_ID: MAINTAINED_INDEX_REQUIRED_FOR_DENSE_SOURCE_FAMILY
APPLIES_TO:
- SOURCE_FAMILIES
- SOURCE_DISCOVERY
STATEMENT: Dense, adjacent, numbered, cross-dependent, or implementation-facing source families must have maintained source indexes.
RATIONALE: Mature source families cannot rely on title matching or metadata search alone.
ENFORCEMENT: Do not add or migrate source into a dense family without creating or updating the family index.

RULE_TYPE: INVARIANT
RULE_ID: MAINTAINED_INDEX_NOT_DUPLICATE_TRUTH
APPLIES_TO:
- MAINTAINED_SOURCE_INDEXES
- ARCHITECTURE_CONTROL
STATEMENT: A maintained source index is not duplicate truth when it routes to owning documents and avoids replacing their metadata, behavior, or authority.
RATIONALE: Routing infrastructure is necessary for AI retrieval but must not become a competing source of behavior.
ENFORCEMENT: Index summaries must remain concise and routing-focused.

---

SECTION_ID: ROUTING_OBJECT_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGISTRY_ENTRY_RULES
- AI_RETRIEVAL_ROUTING

ROUTING_OBJECT_FIELDS:
- ROUTE_ID
- ROUTE_TYPE
- ROUTING_SCOPE
- USER_REQUEST_PATTERNS
- READ_FIRST
- READ_NEXT
- VERIFY_WITH
- DO_NOT_ROUTE_HERE_FOR
- MINIMUM_REQUIRED_READING
- CONTROLLING_SOURCE
- SUPPORTING_SOURCE
- NON_CONTROLLING_CONTEXT
- ROUTING_CONFIDENCE_RULE
- UPDATE_WHEN
- NOTES

APPROVED_ROUTE_TYPES:
- SOURCE_FAMILY_ROUTE
- WORK_TYPE_ROUTE
- BEHAVIOR_TOPIC_ROUTE
- AUTHORITY_LANE_ROUTE
- QUESTION_PATTERN_ROUTE
- BUILD_TARGET_ROUTE
- SOURCE_CREATION_ROUTE
- DRIFT_INVESTIGATION_ROUTE

ROUTING_RULE:
READ_FIRST identifies documents or indexes that must be read before selecting controlling source.

ROUTING_RULE:
READ_NEXT identifies supporting documents that must be read after initial route selection.

ROUTING_RULE:
VERIFY_WITH identifies vocabulary, graph, status, registry, or dependency material used to confirm interpretation.

ROUTING_RULE:
DO_NOT_ROUTE_HERE_FOR identifies adjacent documents, folders, outputs, code, or context that must not be treated as controlling source for the route.

ROUTING_RULE:
MINIMUM_REQUIRED_READING identifies the smallest non-optional reading set required before answering or acting.

RULE_TYPE: REQUIREMENT
RULE_ID: ROUTES_DECLARE_MINIMUM_READING
APPLIES_TO:
- ROUTING_OBJECTS
STATEMENT: Work-type, behavior-topic, authority-lane, build-target, and source-creation routes must declare minimum required reading when the route supports binding architecture or implementation claims.
RATIONALE: Required reading removes AI discretion from source selection.
ENFORCEMENT: Routes without minimum required reading cannot support binding decisions unless the user explicitly provides the controlling path.

---

SECTION_ID: WORK_TYPE_ROUTE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WORK_TYPE_ROUTING
- AI_RETRIEVAL_ROUTING

APPROVED_WORK_TYPES:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- BEHAVIOR_QUESTION
- BUILD_PLANNING
- IMPLEMENTATION_EXECUTION
- BUG_OR_DRIFT_INVESTIGATION
- UI_BEHAVIOR_REVIEW
- DATA_TRUTH_REVIEW
- AUTHORIZATION_REVIEW
- WORKFLOW_REVIEW
- FRESHNESS_OR_SYNC_REVIEW
- SOURCE_MIGRATION
- DEPENDENCY_MAP_REVIEW

WORK_TYPE_RULE:
AI systems must classify the user's request into a work type before selecting source documents when the request affects architecture, behavior explanation, source changes, or implementation.

WORK_TYPE_RULE:
A work type may route to a repository source index, domain source index, behavior-topic route, authority-lane route, or build-readiness route.

WORK_TYPE_RULE:
If no existing work-type route matches, the AI must name the missing route instead of inventing an implicit reading order.

RULE_TYPE: REQUIREMENT
RULE_ID: REGISTRIES_ROUTE_BY_WORK_TYPE
APPLIES_TO:
- WORK_TYPE_ROUTING_INDEXES
- AI_RESPONSES
STATEMENT: Maintained source indexes must route AI sessions by requested work type, not only by document title or folder location.
RATIONALE: The same document may be relevant differently for creation, explanation, build planning, implementation, or drift investigation.
ENFORCEMENT: Work-type routing must be read before source interpretation when a work-type index exists for the requested scope.

---

SECTION_ID: BEHAVIOR_TOPIC_ROUTE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BEHAVIOR_TOPIC_ROUTING
- BEHAVIOR_EXPLANATION

BEHAVIOR_TOPIC_ROUTE_DEF:
A behavior-topic route maps a system behavior question to controlling source documents, verifying source documents, supporting source documents, and non-controlling context.

BEHAVIOR_TOPIC_RULE:
Behavior-topic routes must support natural-language questions such as why something updates, does not update, appears, disappears, differs, becomes stale, becomes official, becomes export-safe, or is visible but not editable.

BEHAVIOR_TOPIC_RULE:
Behavior-topic routes must distinguish controlling behavior source from vocabulary verification, implementation code, UI state, cache state, exports, and historical context.

BEHAVIOR_TOPIC_RULE:
Behavior-topic routes should use question pattern families rather than attempting to enumerate every possible user wording.

QUESTION_PATTERN_FAMILIES:
- WHY_BEHAVIOR_HAPPENS
- WHY_BEHAVIOR_DOES_NOT_HAPPEN
- WHY_OUTPUT_DIFFERS
- WHY_STATE_IS_STALE
- WHY_STATE_IS_OFFICIAL_OR_NOT_OFFICIAL
- WHY_USER_CAN_SEE_BUT_NOT_ACT
- WHY_SHARED_OUTPUT_WAITS
- WHY_EXPORT_DIFFERS_FROM_SCREEN
- WHERE_BEHAVIOR_IS_DEFINED

RULE_TYPE: REQUIREMENT
RULE_ID: BEHAVIOR_ANSWERS_REQUIRE_BEHAVIOR_ROUTE
APPLIES_TO:
- BEHAVIOR_QUESTION
- AI_RESPONSES
STATEMENT: Behavior explanations must route through behavior-topic routes or directly owning behavior documents before answering.
RATIONALE: Behavior explanations are high-risk for drift when based on related documents or implementation observation alone.
ENFORCEMENT: If no behavior route exists, identify the likely controlling source and name the missing route gap before answering.

---

SECTION_ID: AUTHORITY_LANE_ROUTE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTING
- SOURCE_DISCOVERY_CONTROL

AUTHORITY_LANE_ROUTE_DEF:
An authority-lane route maps a source authority concept to the document or documents that control its meaning or behavior.

INITIAL_AUTHORITY_LANES:
- SOURCE_CONTROL
- DOCUMENT_GRAMMAR
- REGISTRY_ROUTING
- VOCABULARY_MEANING
- SYSTEM_GRAPH_GRAMMAR
- APPLICATION_BOUNDARY
- APPLICATION_RUNTIME_BOUNDARY
- ACTIVITY_WORKFLOW
- ACTIVITY_STATE
- ACTIVITY_CORRECTION
- ACTIVITY_AUDIT
- SHARED_OUTPUTS
- VISIBILITY_AUTHORIZATION
- ACTION_AUTHORIZATION
- ROLE_SCOPE
- OPERATIONAL_TRUTH
- SYNCHRONIZATION_TOPOLOGY
- COMPUTATIONAL_AUTHORITY
- STATE_LIFECYCLE
- EXCEPTION_GOVERNANCE
- BUILD_READINESS

AUTHORITY_LANE_RULE:
Authority-lane routes must identify controlling source, supporting source, vocabulary verification, and adjacent non-controlling documents.

AUTHORITY_LANE_RULE:
Authority-lane routes must prevent role, visibility, action authority, mutation authority, workflow execution authority, computational authority, and source truth from collapsing into one another.

RULE_TYPE: REQUIREMENT
RULE_ID: AUTHORITY_QUESTIONS_REQUIRE_AUTHORITY_LANE_ROUTE
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AUTHORITY_ANALYSIS
- AI_RESPONSES
STATEMENT: Questions about who can see, act, mutate, approve, override, calculate, synchronize, or control truth must route through the relevant authority-lane route before answering.
RATIONALE: Authority concepts are adjacent and high-risk for semantic collapse.
ENFORCEMENT: Use authority-lane routing and vocabulary verification before making authority claims.

---

SECTION_ID: BUILD_TARGET_ROUTE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_TARGET_ROUTING
- BUILD_PLANNING
- IMPLEMENTATION_GATING

BUILD_TARGET_ROUTE_DEF:
A build-target route maps an approved or proposed implementation target to required source documents, readiness status, blockers, missing source, read-before-planning requirements, and next-build sequencing.

BUILD_TARGET_RULE:
Build-target routing belongs in build-readiness indexes after implementation planning is explicitly approved or when source-control doctrine authorizes build-readiness definition.

BUILD_TARGET_RULE:
If a build-readiness index does not exist, AI systems must not infer the next build target from memory, excitement, prior chat, or apparent document order.

BUILD_TARGET_RULE:
A build target may be READY, NOT_READY, BLOCKED_BY_MISSING_SOURCE, or DEFERRED_BY_SOURCE_CONTROL only when those statuses are defined by an ACTIVE build-readiness index.

RULE_TYPE: REQUIREMENT
RULE_ID: NEXT_BUILD_TARGET_REQUIRES_BUILD_ROUTE
APPLIES_TO:
- BUILD_PLANNING
- IMPLEMENTATION_WORK
STATEMENT: AI systems must not claim to know the next build target unless a build-readiness or build-target route identifies it, or the user explicitly specifies the target.
RATIONALE: Build sequencing must be source-controlled, not memory-controlled.
ENFORCEMENT: If no build route exists, name the missing build-readiness source before recommending implementation sequence.

---

SECTION_ID: ROUTING_CONFIDENCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROUTING_CONFIDENCE
- AI_RESPONSE_REQUIREMENTS

ROUTING_CONFIDENCE_VALUES:
- DIRECT_PATH_PROVIDED
- INDEX_ROUTED
- METADATA_ROUTED
- INFERRED_LOW_CONFIDENCE
- UNRESOLVED_CONFLICT

ROUTING_CONFIDENCE_DEF:
DIRECT_PATH_PROVIDED = User supplied a repository path and the file exists.

ROUTING_CONFIDENCE_DEF:
INDEX_ROUTED = A maintained index or routing map identified the controlling source path.

ROUTING_CONFIDENCE_DEF:
METADATA_ROUTED = Source was selected through metadata review without an explicit routing index.

ROUTING_CONFIDENCE_DEF:
INFERRED_LOW_CONFIDENCE = Source selection required inference because no route or clear metadata path exists.

ROUTING_CONFIDENCE_DEF:
UNRESOLVED_CONFLICT = Multiple plausible sources or missing route prevents deterministic source selection.

ROUTING_CONFIDENCE_RULE:
AI systems should disclose routing confidence when answering architecture, source-control, behavior, build, implementation, or drift questions.

ROUTING_CONFIDENCE_RULE:
INFERRED_LOW_CONFIDENCE and UNRESOLVED_CONFLICT require naming the routing gap before making binding claims.

RULE_TYPE: REQUIREMENT
RULE_ID: ROUTING_CONFIDENCE_REQUIRED_FOR_SOURCE_CLAIMS
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DISCOVERY
STATEMENT: AI systems must identify routing confidence before making source-control, behavior, build-planning, implementation, or architecture claims.
RATIONALE: Source confidence must be visible when routing may affect correctness.
ENFORCEMENT: Responses that cannot identify routing confidence must be treated as provisional.

---

SECTION_ID: REGISTRY_ENTRY_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGISTRY_ENTRY_RULES
- SOURCE_DISCOVERY_CONTROL

REGISTRY_ENTRY_FIELDS:
- ENTRY_ID
- ENTRY_TYPE
- DOC_ID
- DOC_TITLE
- TARGET_PATH
- DOC_TYPE
- STATUS
- ROUTING_FAMILY
- PRIMARY_ROUTING_USE
- READ_WHEN
- CONTROLS_SUMMARY
- DOES_NOT_CONTROL_SUMMARY
- INDEX_RELATIONSHIP
- DEPENDS_ON
- NOTES

APPROVED_ENTRY_TYPES:
- CONTROLLING_SOURCE
- REQUIRED_FOUNDATION
- SOURCE_FAMILY_ROUTE
- DOMAIN_ROUTE
- SYSTEM_ROUTE
- WORK_TYPE_ROUTE
- BEHAVIOR_TOPIC_ROUTE
- AUTHORITY_LANE_ROUTE
- SOURCE_CREATION_ROUTE
- BUILD_TARGET_ROUTE
- RELATED_CONTEXT
- FUTURE_SOURCE
- HISTORICAL_CONTEXT
- GENERATED_INVENTORY

ENTRY_RULE:
Registry entries must route to source documents by `TARGET_PATH` and `DOC_ID` when practical.

ENTRY_RULE:
Registry entries must state the condition under which the target document should be read.

ENTRY_RULE:
Registry entries must use `CONTROLS_SUMMARY` rather than duplicating full target metadata.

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
4. Source-control doctrine stack.
5. Applicable maintained source index.
6. Applicable work-type route.
7. Applicable behavior-topic route.
8. Applicable authority-lane route.
9. Directly owning source documents.
10. Domain-specific indexes.
11. Related documents declared by metadata.
12. Generated inventories for navigation only.
13. Historical or non-current sources as context only.

DISCOVERY_RULE:
Indexes route before selecting owning documents when the index exists for the requested scope.

DISCOVERY_RULE:
Owning documents control over related documents.

DISCOVERY_RULE:
ACTIVE documents control over DRAFT documents unless DRAFT planning use is explicitly approved.

DISCOVERY_RULE:
SUPERSEDED, REJECTED, and HISTORICAL documents do not define current truth unless incorporated by an ACTIVE document.

DISCOVERY_RULE:
Generated inventories may help locate files but do not determine source authority.

RULE_TYPE: INVARIANT
RULE_ID: ROUTING_BEFORE_OWNERSHIP_SELECTION
APPLIES_TO:
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: When a maintained index exists for the requested scope, AI systems must use the index to route source selection before deciding which owning documents to read.
RATIONALE: Indexes exist to prevent selecting plausible but incorrect owning documents.
ENFORCEMENT: Do not bypass a relevant maintained index when making source claims.

---

SECTION_ID: DOMAIN_INDEX_RELATIONSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOMAIN_SOURCE_INDEXES
- INDEX_HIERARCHY
- SOURCE_DISCOVERY_CONTROL

INDEX_HIERARCHY:
README.md = Repository entrypoint and bootstrap protocol.

INDEX_HIERARCHY:
ZPE-001 = Registry and source-index doctrine.

INDEX_HIERARCHY:
ZPE-005 = Retrieval-first repository structure doctrine.

INDEX_HIERARCHY:
ZPE-REGISTRY-1 = Repository-wide source index.

INDEX_HIERARCHY:
ZPE-REGISTRY-2 = Work-type routing index.

INDEX_HIERARCHY:
ZPE-REGISTRY-3 = Behavior-topic routing index.

INDEX_HIERARCHY:
ZPE-REGISTRY-4 = Authority-lane routing index.

INDEX_HIERARCHY:
ZPE-REGISTRY-5 = Source-creation protocol index.

INDEX_HIERARCHY:
Domain source indexes = Domain-specific routing and numbering control.

INDEX_HIERARCHY:
Target source documents = Owning source truth.

RELATIONSHIP_RULE:
Repository-wide indexes route to domain indexes and owning source documents.

RELATIONSHIP_RULE:
Domain indexes route inside their source family.

RELATIONSHIP_RULE:
Behavior-topic and authority-lane routes may cross domain indexes when behavior spans source families.

RELATIONSHIP_RULE:
Target owning source documents control behavior after routing identifies them.

RULE_TYPE: INVARIANT
RULE_ID: INDEX_HIERARCHY_MUST_REMAIN_EXPLICIT
APPLIES_TO:
- REGISTRY_DOCUMENTS
- SOURCE_DISCOVERY
STATEMENT: Repository, work-type, behavior-topic, authority-lane, source-creation, and domain indexes must have explicit hierarchy and routing responsibilities.
RATIONALE: Ambiguous index hierarchy creates routing loops and duplicate confidence.
ENFORCEMENT: New indexes must declare how they relate to repository-wide and domain-specific routing.

---

SECTION_ID: REGISTRY_MAINTENANCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REGISTRY_MAINTENANCE_BOUNDARY
- DRIFT_CONTROL

UPDATE_REPOSITORY_SOURCE_INDEX_WHEN:
- New source document is created.
- Source document is renamed.
- Source document is moved.
- Source document status changes.
- Source document ownership lane materially changes.
- Source document is superseded, rejected, retired, or promoted.
- New source family is created.
- Source family index is created or updated.
- Read order changes.
- Routing family changes.

UPDATE_DOMAIN_SOURCE_INDEX_WHEN:
- Source document is created within the domain.
- Source document is renamed, moved, superseded, rejected, retired, or promoted within the domain.
- Domain numbering status changes.
- Domain ownership lane changes.
- Domain read order changes.
- Domain route changes.

UPDATE_WORK_TYPE_ROUTE_WHEN:
- A source change alters required reading for a work type.
- A new work type is recognized.
- A work type becomes implementation-facing.
- A work type route is found missing during source work.

UPDATE_BEHAVIOR_TOPIC_ROUTE_WHEN:
- A source change defines or changes system behavior.
- A recurring behavior question has no route.
- A behavior explanation requires multiple source families.

UPDATE_AUTHORITY_LANE_ROUTE_WHEN:
- A source change defines or changes visibility, action, role, scope, mutation, workflow execution, truth, computation, synchronization, lifecycle, or exception authority.

DO_NOT_UPDATE_INDEXES_FOR:
- Minor wording changes inside indexed documents.
- Typo fixes.
- Examples added without route change.
- Internal section edits that do not affect routing.
- Implementation files unless the index routes implementation source.
- Conversational decisions not committed to repo.

RULE_TYPE: REQUIREMENT
RULE_ID: INDEX_UPDATES_REQUIRED_FOR_ROUTING_CHANGES
APPLIES_TO:
- REGISTRY_MAINTENANCE
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Maintained indexes must be updated when source changes affect document existence, path, status, source family, authority lane, read order, routing, or source selection.
RATIONALE: A maintained index is useful only if it reflects current routing.
ENFORCEMENT: Source changes that do not update affected indexes require follow-up index correction before migration or source creation is complete.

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

SECTION_ID: ROUTING_EXAMPLES
SECTION_TYPE: EXAMPLE
SECTION_SCOPE:
- AI_RETRIEVAL_ROUTING
- BEHAVIOR_TOPIC_ROUTING
- BUILD_TARGET_ROUTING

EXAMPLE_ROUTE:
USER_REQUEST: Why does the leaderboard not update immediately after activity entry?
WORK_TYPE: BEHAVIOR_QUESTION
ROUTE:
1. Read repository source index.
2. Read work-type route for BEHAVIOR_QUESTION.
3. Read behavior-topic route for shared output timing.
4. Read activity entry workflow source.
5. Read shared output consumption source.
6. Read truth/freshness semantics source.
7. Verify visible/offical/finalized distinctions with operational state vocabulary.
ANSWER_LIMIT: Do not claim implementation mechanics unless implementation docs exist.

EXAMPLE_ROUTE:
USER_REQUEST: Build the next thing.
WORK_TYPE: BUILD_PLANNING
ROUTE:
1. Read repository source index.
2. Read work-type route for BUILD_PLANNING.
3. Read build-readiness index if it exists.
4. If build-readiness index does not exist, state that next-build routing is not yet source-defined.
5. Do not infer next build target from memory.

EXAMPLE_ROUTE:
USER_REQUEST: Why can a rep see something but not edit it?
WORK_TYPE: AUTHORIZATION_REVIEW
ROUTE:
1. Read repository source index.
2. Read work-type route for AUTHORIZATION_REVIEW.
3. Read authority-lane route for visibility authorization, action authorization, and role/scope.
4. Read the controlling authorization documents.
5. Verify with operational state and authority vocabulary.
ANSWER_LIMIT: Do not infer action authority from visibility.

---

SECTION_ID: REGISTRY_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- REGISTRY_BEHAVIOR

ANTI_PATTERN:
Treating maintained source indexes as replacements for reading owning documents.

ANTI_PATTERN:
Manual indexes that duplicate truth instead of routing truth.

ANTI_PATTERN:
Copying full source metadata into an index when a routing summary is sufficient.

ANTI_PATTERN:
Failing to update a maintained source index after creating a source document within its declared routing scope.

ANTI_PATTERN:
Using an unindexed dense source family as if repository search alone guarantees complete retrieval.

ANTI_PATTERN:
Selecting controlling source by file name, title, recency, folder location, or familiarity.

ANTI_PATTERN:
Answering behavior questions from implementation observation instead of behavior-topic routing.

ANTI_PATTERN:
Inferring next build target without a build-readiness route.

ANTI_PATTERN:
Treating generated inventory as controlling doctrine.

RULE_TYPE: ANTI_PATTERN
RULE_ID: UNROUTED_AI_SOURCE_SELECTION
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DISCOVERY
STATEMENT: Selecting source documents without using applicable maintained routes or naming the absence of a route is prohibited.
RATIONALE: Unrouted source selection recreates the drift risk this repository exists to prevent.
ENFORCEMENT: Use direct path, maintained index, metadata routing, or name the routing gap.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines what registries are for.
- The document allows maintained source indexes when deterministic AI routing requires them.
- The document distinguishes maintained source indexes from duplicate truth.
- The document defines work-type routing.
- The document defines behavior-topic routing.
- The document defines authority-lane routing.
- The document defines build-target routing limits.
- The document defines question pattern routing.
- The document defines routing confidence values.
- The document defines registry entry grammar.
- The document defines discovery priority with maintained indexes before ownership selection.
- The document defines index hierarchy.
- The document defines index maintenance triggers.
- The document defines generated inventory boundaries.
- The document includes routing examples.
- The document does not define product architecture.
- The document does not define implementation plans.
- The document aligns with README, ZPE-SPEC-1, ZPE-002, ZPE-003, ZPE-004, and ZPE-005.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can determine which indexes and source documents to read for source creation, source modification, behavior explanation, authority review, build planning, implementation work, and drift investigation without relying on title guessing, folder intuition, repository search alone, prior chat memory, or duplicated metadata.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SOURCE_REGISTRY_DOCTRINE
- SOURCE_DISCOVERY_CONTROL
- AI_RETRIEVAL_ROUTING

RULE_TYPE: INVARIANT
RULE_ID: REGISTRY_ROUTING_MUST_BE_DETERMINISTIC
APPLIES_TO:
- ALL_REGISTRY_DOCUMENTS
- SOURCE_DISCOVERY
- AI_RETRIEVAL
STATEMENT: Registry routing must be determined by source metadata, repository path, maintained indexes, work-type routes, behavior-topic routes, authority-lane routes, status, scope, dependencies, supersession declarations, and explicit read conditions.
RATIONALE: Deterministic routing prevents interpretation drift.
ENFORCEMENT: Any registry route based on subjective clarity, file-name intuition, recency, familiarity, or conversational memory must be rejected or rewritten.

RULE_TYPE: INVARIANT
RULE_ID: ROUTE_BEFORE_CLAIM
APPLIES_TO:
- AI_RESPONSES
- SOURCE_DISCOVERY
- ARCHITECTURE_CONTROL
- IMPLEMENTATION_CONTROL
STATEMENT: AI systems must route before making source, behavior, authority, build, or implementation claims.
RATIONALE: Correct answers require correct source selection before reasoning.
ENFORCEMENT: If routing cannot be determined, state the routing gap and avoid binding claims.

RULE_TYPE: INVARIANT
RULE_ID: REGISTRIES_DO_NOT_CREATE_DOMAIN_TRUTH
APPLIES_TO:
- ALL_REGISTRY_DOCUMENTS
- ARCHITECTURE_CONTROL
STATEMENT: Registries route to source truth; they do not create domain behavior truth unless their own metadata explicitly owns the affected registry scope.
RATIONALE: Registry authority must remain bounded.
ENFORCEMENT: Use owning doctrine, contracts, or scoped CHANGE documents to create source truth outside registry behavior.