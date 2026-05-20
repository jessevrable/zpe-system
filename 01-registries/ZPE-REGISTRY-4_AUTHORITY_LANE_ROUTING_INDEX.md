DOC_ID: ZPE-REGISTRY-4
DOC_TITLE: Authority Lane Routing Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 0.5
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- AUTHORITY_CONCEPT_ROUTING
- AUTHORIZATION_QUESTION_ROUTING
- SOURCE_AUTHORITY_SELECTION
- CROSS_DOMAIN_AUTHORITY_READING_ROUTES

OWNS:
- AUTHORITY_LANE_ROUTE_INDEX
- AUTHORITY_QUESTION_PATTERN_FAMILIES
- AUTHORITY_ROUTE_MINIMUM_READING
- AUTHORITY_VERIFICATION_RULES
- AUTHORITY_NON_CONTROLLING_CONTEXT_RULES
- AUTHORITY_ROUTE_MAINTENANCE_RULES

DOES_NOT_OWN:
- WORK_TYPE_ROUTING_INDEX
- BEHAVIOR_TOPIC_ROUTING_INDEX
- SOURCE_CREATION_PROTOCOL_STEPS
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
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.4

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- AUTHORITY_ROUTING
- AUTHORIZATION_ROUTING
- AUTHORITY_LANES
- AI_RETRIEVAL
- SOURCE_DISCOVERY
- DRIFT_CONTROL

---

SECTION_ID: AUTHORITY_LANE_ROUTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- AUTHORITY_CONCEPT_ROUTING

STATEMENT:
ZPE-REGISTRY-4 maps authority questions and authority concepts to controlling source documents, verifying vocabulary, supporting source families, and non-controlling context so AI systems can answer who can see, act, mutate, approve, execute workflow, calculate, synchronize, override, or control truth without collapsing adjacent authority concepts.

DOCTRINE:
Authority questions must route through the controlling authority lane before answer, source change, build planning, or implementation work.

DOCTRINE:
Authority-lane routing distinguishes visibility authorization, action authorization, mutation authority, workflow execution authority, role/scope, operational truth authority, computational authority, synchronization responsibility, lifecycle authority, and exception/override authority.

DOCTRINE:
Authority-lane routing does not replace work-type routing, behavior-topic routing, vocabulary source, domain indexes, or owning source documents.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_CLAIMS_REQUIRE_AUTHORITY_ROUTE
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AUTHORITY_ANALYSIS
- AI_RESPONSES
STATEMENT: AI systems must route authority questions through authority-lane routing or directly owning authority source before making authority claims.
RATIONALE: Authority concepts are adjacent and high-risk for semantic collapse.
ENFORCEMENT: If no authority route exists, name the missing route before giving any binding authority answer.

---

SECTION_ID: AUTHORITY_QUESTION_PATTERN_FAMILIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZATION_QUESTION_ROUTING

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CAN_SEE
PATTERNS:
- who can see this
- who can view this
- why can this user see this
- visibility permission
ROUTE_BY:
- visibility authorization
- role and scope boundary
- affected domain

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CAN_ACT
PATTERNS:
- who can edit this
- who can submit this
- who can approve this
- who can change this
- who can run this action
ROUTE_BY:
- action authorization
- mutation authority
- workflow execution authority
- role and scope boundary
- affected workflow

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CONTROLS_TRUTH
PATTERNS:
- what is source of truth
- who controls official state
- what owns current truth
- which state should be trusted
ROUTE_BY:
- operational truth source
- lifecycle source
- vocabulary verification
- affected domain

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_OWNS_CALCULATION
PATTERNS:
- who owns this calculation
- what controls this total
- canonical calculation
- computational authority
ROUTE_BY:
- computation source
- upstream truth source
- output consumer

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_OWNS_SYNCHRONIZATION
PATTERNS:
- who controls sync
- what propagates this state
- why does downstream state wait
- who owns refresh or recalculation topology
ROUTE_BY:
- synchronization source
- truth source
- output source
- affected domain

QUESTION_PATTERN_FAMILY:
FAMILY_ID: WHO_CAN_OVERRIDE_OR_DEVIATE
PATTERNS:
- who can override this
- exception authority
- temporary deviation
- emergency deviation
- bypass normal workflow
ROUTE_BY:
- exception source
- action authorization source
- affected workflow source

QUESTION_PATTERN_FAMILY:
FAMILY_ID: AUTHORITY_CONCEPT_BOUNDARY
PATTERNS:
- difference between visibility and action
- role versus permission
- mutation authority versus workflow execution
- official state versus visible state
- authority lane
ROUTE_BY:
- vocabulary source
- affected authority source
- source-control current truth if conflict exists

RULE_TYPE: REQUIREMENT
RULE_ID: ROUTE_AUTHORITY_BY_CONCEPT_BOUNDARY
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AUTHORITY_ANALYSIS
STATEMENT: Authority questions must be routed by concept boundary and affected domain rather than by role name, UI surface, or keyword alone.
RATIONALE: Role names, UI labels, and route access often appear related but do not prove authority.
ENFORCEMENT: Map authority questions to the controlling authority concept before selecting source documents.

---

SECTION_ID: AUTHORITY_LANE_ROUTES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTE_INDEX
- AUTHORITY_ROUTE_MINIMUM_READING

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_VISIBILITY_AUTHORIZATION
AUTHORITY_LANE: VISIBILITY_AUTHORIZATION
QUESTION_PATTERNS:
- who can see this
- who can view this
- what data is visible to this role
- public board visibility
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_FIRST:
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
MIGRATION_NOTE:
Authorization, truth, and synchronization paths are migrated current. Computation and exception paths may still include old APP routes until their domain migrations complete.
ANSWER_LIMIT:
Visibility authorization permits seeing information only. Do not infer action, mutation, workflow execution, or override authority.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_ACTION_AUTHORIZATION
AUTHORITY_LANE: ACTION_AUTHORIZATION
QUESTION_PATTERNS:
- who can edit this
- who can approve this
- who can submit this
- who can perform this action
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Action authorization is action-specific and target-specific. Do not infer global permission from one approved action.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_ROLE_AND_SCOPE
AUTHORITY_LANE: ROLE_SCOPE
QUESTION_PATTERNS:
- what does this role mean
- manager scope
- admin scope
- rep scope
- viewer scope
- role versus permission
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Role and scope classify operational context. They do not automatically grant visibility, action, mutation, workflow execution, or override authority.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_MUTATION_AND_WORKFLOW_EXECUTION_AUTHORITY
AUTHORITY_LANE: MUTATION_AND_WORKFLOW_EXECUTION
QUESTION_PATTERNS:
- who can change state
- who can submit workflow
- who can approve workflow
- who can complete workflow
- mutation authority
- workflow execution authority
WORK_TYPE_ROUTE:
- WT_AUTHORIZATION_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- relevant workflow source from domain index
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate mutation authority from workflow execution authority and official completion authority.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_OPERATIONAL_TRUTH_AUTHORITY
AUTHORITY_LANE: OPERATIONAL_TRUTH
QUESTION_PATTERNS:
- who controls truth
- what is operational source of truth
- what makes state official
- which state controls current truth
WORK_TYPE_ROUTE:
- WT_DATA_TRUTH_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
READ_VERIFY_WITH:
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
ANSWER_LIMIT:
Separate operational source of truth, official state, visible state, synchronized state, export-safe state, valid state, lifecycle state, and current source-document truth.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_COMPUTATIONAL_AUTHORITY
AUTHORITY_LANE: COMPUTATIONAL_AUTHORITY
QUESTION_PATTERNS:
- who owns this calculation
- canonical calculation
- derived state authority
- authoritative aggregation
WORK_TYPE_ROUTE:
- WT_COMPUTATION_REVIEW
READ_CONTROLLING_SOURCE:
- app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Computational authority owns derived meaning. It does not replace upstream operational source of truth.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_SYNCHRONIZATION_AND_PROPAGATION_RESPONSIBILITY
AUTHORITY_LANE: SYNCHRONIZATION_TOPOLOGY
QUESTION_PATTERNS:
- who controls sync
- what propagates this state
- why does downstream state wait
- who owns refresh or recalculation topology
WORK_TYPE_ROUTE:
- WT_FRESHNESS_OR_SYNC_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Synchronization and propagation do not create source truth or transfer authority unless owning source explicitly says so.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_STATE_LIFECYCLE_AUTHORITY
AUTHORITY_LANE: STATE_LIFECYCLE
QUESTION_PATTERNS:
- who can invalidate state
- who can restore state
- why is this superseded
- why is this retired
- lifecycle authority
WORK_TYPE_ROUTE:
- WT_DATA_TRUTH_REVIEW
READ_CONTROLLING_SOURCE:
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Separate invalidation, supersession, replacement, restoration, retirement, and audit lineage.

AUTHORITY_LANE_ROUTE:
ROUTE_ID: ALR_EXCEPTION_AND_OVERRIDE_AUTHORITY
AUTHORITY_LANE: EXCEPTION_GOVERNANCE
QUESTION_PATTERNS:
- who can override
- who can create exception
- who can bypass normal workflow
- who can approve temporary deviation
WORK_TYPE_ROUTE:
- WT_EXCEPTION_OR_OVERRIDE_REVIEW
READ_CONTROLLING_SOURCE:
- app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
READ_VERIFY_WITH:
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 02-vocabulary/ZPE-VOCAB-2_OPERATIONAL_STATE_AND_AUTHORITY_VOCABULARY.md
ANSWER_LIMIT:
Exception and override authority are bounded. They do not become baseline authority or unrestricted admin power.

---

SECTION_ID: AUTHORITY_VERIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_VERIFICATION_RULES

VERIFY_WITH_RULE:
Use vocabulary source when an answer depends on authority term distinctions such as visibility authorization versus action authorization, role versus permission, mutation authority versus workflow execution authority, override authority versus exception governance, computational authority versus source authority, synchronization topology versus source authority, or truth validity versus visibility/freshness.

VERIFY_WITH_RULE:
Use behavior-topic routing when the authority answer is part of a behavior explanation.

VERIFY_WITH_RULE:
Use source status doctrine when selecting current controlling source is unclear.

VERIFY_WITH_RULE:
Use workflow source when authority depends on a specific workflow step, submission, approval, correction, completion, restoration, propagation, synchronization, or override.

RULE_TYPE: REQUIREMENT
RULE_ID: AUTHORITY_ROUTE_MUST_VERIFY_SEMANTIC_BOUNDARIES
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AI_RESPONSES
STATEMENT: Authority routes must verify adjacent semantic boundaries when those boundaries affect the answer.
RATIONALE: Authority drift often comes from treating related authority concepts as equivalent.
ENFORCEMENT: Use vocabulary, behavior-topic, status, or workflow source as needed before answering.

---

SECTION_ID: AUTHORITY_NON_CONTROLLING_CONTEXT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_NON_CONTROLLING_CONTEXT_RULES

NON_CONTROLLING_FOR_AUTHORITY:
- role name alone
- UI button visibility
- route access
- authentication
- visibility authorization alone
- implementation observation
- prior chat memory
- generated inventory
- pending-migration path alone
- file title alone
- historical trace source

CONTEXT_RULE:
Non-controlling context may help identify the authority question but must not define authority.

CONTEXT_RULE:
A visible button, hidden button, accessible page, or visible data surface does not prove authority unless controlling source defines that relationship.

CONTEXT_RULE:
Pending-migration paths remain usable for reading current content during migration but must not be treated as final retrieval-first placement.

CONTEXT_RULE:
Historical trace source may be used to audit migration history but must not be treated as current controlling authority source.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_CONTEXT_CANNOT_OVERRIDE_SOURCE
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AI_RESPONSES
STATEMENT: Authority context must not override controlling authority source.
RATIONALE: Authority must be source-controlled and bounded.
ENFORCEMENT: If observed authority behavior conflicts with source, classify as bug/drift investigation rather than rewriting authority in the answer.

---

SECTION_ID: AUTHORITY_ROUTE_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORITY_ROUTE_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- a source change defines or changes authority behavior
- a source change moves an authority-controlling document
- a source change reclassifies an authority-controlling DOC_ID
- a recurring authority question has no route
- authority source is migrated from old path to retrieval-first path
- vocabulary changes affect authority distinctions
- behavior-topic routing changes affect authority explanation
- workflow source changes authority-bearing workflow steps

DO_NOT_UPDATE_THIS_INDEX_FOR:
- wording edits that do not affect authority or route
- typo fixes
- implementation changes that do not affect source-controlled authority routes
- generated inventory changes

RULE_TYPE: REQUIREMENT
RULE_ID: AUTHORITY_ROUTE_UPDATES_REQUIRED_FOR_AUTHORITY_SOURCE_CHANGES
APPLIES_TO:
- AUTHORITY_LANE_ROUTING_INDEX
- SOURCE_DOCUMENT_MODIFICATION
- SOURCE_MIGRATION
STATEMENT: Authority routes must be updated when authority-controlling source paths, DOC_IDs, ownership, semantics, or route requirements change.
RATIONALE: Authority routes are only useful when they point to current controlling source.
ENFORCEMENT: Treat stale authority routes as source-routing drift.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index defines authority-question pattern families.
- The index routes migrated visibility authorization source through retrieval-first paths.
- The index routes migrated action authorization source through retrieval-first paths.
- The index routes migrated role and scope source through retrieval-first paths.
- The index routes mutation and workflow execution authority through migrated authorization source.
- The index routes migrated operational truth authority through retrieval-first paths.
- The index routes computational authority.
- The index routes migrated synchronization and propagation responsibility through retrieval-first paths.
- The index routes migrated state lifecycle authority through retrieval-first paths.
- The index routes exception and override authority.
- The index defines verification rules.
- The index defines non-controlling authority context.
- The index defines maintenance triggers.
- The index does not define domain behavior.
- The index does not authorize implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- AUTHORITY_LANE_ROUTING_INDEX
- AUTHORITY_CONCEPT_ROUTING

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_ROUTE_BEFORE_AUTHORITY_CLAIM
APPLIES_TO:
- AUTHORIZATION_REVIEW
- AUTHORITY_ANALYSIS
- AI_RESPONSES
STATEMENT: AI systems must route authority questions through authority-lane routing or directly owning authority source before making authority claims.
RATIONALE: Authority claims become unreliable when based on role names, UI observations, visible controls, or adjacent source.
ENFORCEMENT: If no route exists, name the missing authority route and use source-control limits before answering.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORITY_ROUTE_DOES_NOT_REPLACE_OWNING_SOURCE
APPLIES_TO:
- AUTHORITY_LANE_ROUTING_INDEX
- AI_RESPONSES
STATEMENT: Authority-lane routes identify what to read; they do not replace the owning source documents.
RATIONALE: Routing must not become duplicate authority doctrine.
ENFORCEMENT: Binding authority explanations must rely on owning source documents after route selection.
