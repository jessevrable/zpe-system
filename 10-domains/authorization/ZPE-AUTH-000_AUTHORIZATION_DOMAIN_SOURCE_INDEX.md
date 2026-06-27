DOC_ID: ZPE-AUTH-000
DOC_TITLE: Authorization Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-05-19
LAST_UPDATED: 2026-06-26
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AUTHORIZATION_DOMAIN_SOURCE_INDEX
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY
- AUTHORIZATION_DOC_ROUTING
- AUTHORIZATION_DOC_ID_FAMILY_CONTROL
- AUTHORIZATION_DOMAIN_MIGRATION_ROUTING

OWNS:
- AUTHORIZATION_DOMAIN_SOURCE_INDEX_PURPOSE
- AUTHORIZATION_DOMAIN_DISCOVERY_ROUTING
- AUTHORIZATION_DOMAIN_CONTRACT_INDEX_ENTRIES
- AUTHORIZATION_DOMAIN_HISTORICAL_TRACE_ENTRIES
- AUTHORIZATION_DOMAIN_NUMBERING_STATUS_ENTRIES
- AUTHORIZATION_DOMAIN_INDEX_MAINTENANCE_RULES
- AUTHORIZATION_DOMAIN_INDEX_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- APPLICATION_BOUNDARY_BEHAVIOR
- APPLICATION_RUNTIME_BEHAVIOR
- ACTIVITY_WORKFLOW_RULES
- OUTPUT_CONSUMPTION_BEHAVIOR
- OPERATIONAL_TRUTH_SEMANTICS
- SYNCHRONIZATION_TOPOLOGY
- COMPUTATIONAL_AUTHORITY
- AUTHORITATIVE_STATE_LIFECYCLE
- EXCEPTION_GOVERNANCE
- FIREBASE_AUTH_IMPLEMENTATION
- FIRESTORE_SECURITY_RULES
- USER_SCHEMA
- ROLE_SCHEMA
- PERMISSION_SCHEMA
- PERMISSION_METADATA_SCHEMA
- ACL_SCHEMA
- CLAIMS_SCHEMA
- FRONTEND_AUTHORIZATION_IMPLEMENTATION
- BACKEND_AUTHORIZATION_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-DOMAINS-000
- ZPE-REGISTRY-1
- ZPE-REGISTRY-4
- ZPE-REGISTRY-5

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- AUTHORIZATION_INDEX
- AUTHORIZATION_DOMAIN
- SOURCE_DISCOVERY
- DOC_ROUTING
- NUMBERING_CONTROL
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: AUTHORIZATION_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- AUTHORIZATION_DOMAIN_SOURCE_INDEX
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY

STATEMENT:
ZPE-AUTH-000 provides the maintained retrieval-first index for authorization-domain source documents so future AI sessions can identify current authorization source paths, document ownership lanes, historical APP-numbered trace paths, and migration state before creating, modifying, migrating, or explaining authorization doctrine.

DOCTRINE:
This file is the maintained authorization-domain index, not the complete repository source of truth.

DOCTRINE:
Owning authorization source documents control their declared scope even when this index summarizes them.

DOCTRINE:
When this index conflicts with an ACTIVE owning authorization source document, the owning source document controls and this index must be corrected.

DOCTRINE:
ZPE-AUTH-001 through ZPE-AUTH-003 are migrated current under `10-domains/authorization/`.

DOCTRINE:
ZPE-AUTH-004 is created current under `10-domains/authorization/` as the role-template, custom-role, permission-scope, and dependency boundary contract.

DOCTRINE:
Old `app/` paths for APP-009 through APP-011 are historical trace only after corresponding ZPE-AUTH documents are routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: READ_AUTHORIZATION_DOMAIN_INDEX_BEFORE_AUTHORIZATION_DOC_WORK
APPLIES_TO:
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY
- AUTHORIZATION_SOURCE_CREATION
- AUTHORIZATION_SOURCE_MIGRATION
STATEMENT: Authorization source work must review this index before assigning a ZPE-AUTH DOC_ID, migrating an authorization source document, or claiming a new authorization ownership lane.
RATIONALE: Authorization lanes are adjacent and can drift without a maintained domain index.
ENFORCEMENT: Authorization source changes without index review require extra numbering and overlap validation.

---

SECTION_ID: AUTHORIZATION_DOMAIN_DISCOVERY_ROUTING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY
- AUTHORIZATION_DOC_ROUTING

DISCOVERY_RULE:
Authorization architecture work must inspect this index and then read the relevant owning authorization documents directly.

DISCOVERY_RULE:
This index may route discovery, but it must not be treated as a substitute for reading owning document metadata.

DISCOVERY_RULE:
Before creating a new authorization document, review current ZPE-AUTH number assignments, direct ownership lanes, and related source dependencies.

DISCOVERY_RULE:
Visibility authorization, action authorization, and role/scope boundaries are separate authorization-domain lanes.

DISCOVERY_RULE:
Authorization-domain source does not define runtime authorization implementation, Firebase auth, Firestore security rules, user schema, role schema, ACL schema, claims schema, frontend authorization implementation, or backend authorization implementation.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md` for current operational visibility authorization.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md` for current operational action authorization.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md` for current operational role and scope boundaries.

DISCOVERY_RULE:
Future AI sessions must use `10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md` for role templates, locked default roles, custom roles, permission scope vocabulary, permission dependencies, and permission catalog vocabulary.

DISCOVERY_RULE:
Old APP-009 through APP-011 paths may be read only as historical migration trace after corresponding ZPE-AUTH documents are routed current.

RULE_TYPE: REQUIREMENT
RULE_ID: AUTH_INDEX_DOES_NOT_REPLACE_OWNING_AUTH_DOCS
APPLIES_TO:
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY
- ARCHITECTURE_INTERPRETATION
STATEMENT: This index does not replace direct reading of ACTIVE owning authorization documents.
RATIONALE: Index summaries can become stale or incomplete.
ENFORCEMENT: Binding authorization conclusions must rely on owning authorization source document content, not this index alone.

---

SECTION_ID: AUTHORIZATION_DOMAIN_CONTRACT_INDEX_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- AUTHORIZATION_DOMAIN_CONTRACT_INDEX
- AUTHORIZATION_DOC_ROUTING

INDEX_ENTRY:
DOC_ID: ZPE-AUTH-001
DOC_TITLE: Operational Visibility Authorization Contract
CURRENT_PATH: 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-009
HISTORICAL_OLD_PATH: app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines operational visibility authorization, visibility eligibility, visibility scope boundaries, visibility leakage prevention, and output visibility authorization boundaries.
PRIMARY_ROUTING_USE: Read before defining who can see operational data, outputs, reports, or visibility scopes.

INDEX_ENTRY:
DOC_ID: ZPE-AUTH-002
DOC_TITLE: Operational Action Authorization Contract
CURRENT_PATH: 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-010
HISTORICAL_OLD_PATH: app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines operational action authorization, action eligibility, mutation authority, workflow execution authorization, override and escalation boundaries, and action-authority drift prevention.
PRIMARY_ROUTING_USE: Read before defining who can perform operational actions, mutations, workflow transitions, corrections, exports, overrides, or reconciliations.

INDEX_ENTRY:
DOC_ID: ZPE-AUTH-003
DOC_TITLE: Operational Role and Scope Boundary Contract
CURRENT_PATH: 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-011
HISTORICAL_OLD_PATH: app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines operational role boundaries, operational scope boundaries, role-scope separation, role-permission separation, role inheritance, and operational scope drift prevention.
PRIMARY_ROUTING_USE: Read before defining role categories, scope boundaries, role/scope relationships, or role/permission separation.

INDEX_ENTRY:
DOC_ID: ZPE-AUTH-004
DOC_TITLE: Role Template, Custom Role, Permission Scope, and Dependency Boundary Contract
CURRENT_PATH: 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: NONE
HISTORICAL_OLD_PATH: NONE
STATUS: CURRENT_ACTIVE
OWNERSHIP_SUMMARY: Defines locked default role templates, custom-role-only customized permission sets, permission scope vocabulary, permission dependency relationships, initial permission catalog vocabulary, and future permission catalog update rules.
PRIMARY_ROUTING_USE: Read before defining role templates, custom roles, permission IDs, permission scopes, permission dependencies, permission catalog entries, default role profiles, role-management source gaps, or permission-catalog implementation blockers.

---

SECTION_ID: AUTHORIZATION_DOMAIN_HISTORICAL_TRACE_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- AUTHORIZATION_DOMAIN_MIGRATION_ROUTING
- HISTORICAL_TRACE_ROUTING

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-009
OLD_PATH: app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
TARGET_DOC_ID: ZPE-AUTH-001
TARGET_PATH: 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-010
OLD_PATH: app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
TARGET_DOC_ID: ZPE-AUTH-002
TARGET_PATH: 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

HISTORICAL_TRACE_ENTRY:
OLD_DOC_ID: ZPE-APP-011
OLD_PATH: app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
TARGET_DOC_ID: ZPE-AUTH-003
TARGET_PATH: 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
TRACE_STATUS: MIGRATED_CURRENT

---

SECTION_ID: AUTHORIZATION_DOMAIN_NUMBERING_STATUS_ENTRIES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- AUTHORIZATION_DOC_ID_FAMILY_CONTROL
- NUMBERING_STATUS

NUMBERING_STATUS:
DOC_ID: ZPE-AUTH-000
STATUS: ASSIGNED_ACTIVE_INDEX
PATH: 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
NOTES: Maintained authorization-domain source index.

NUMBERING_STATUS:
DOC_ID: ZPE-AUTH-001
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-009
HISTORICAL_OLD_PATH: app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-AUTH-002
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-010
HISTORICAL_OLD_PATH: app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-AUTH-003
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_DOC_ID: ZPE-APP-011
HISTORICAL_OLD_PATH: app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md

NUMBERING_STATUS:
DOC_ID: ZPE-AUTH-004
STATUS: ASSIGNED_ACTIVE_CURRENT
PATH: 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
NOTES: Role-template, custom-role, permission-scope, dependency, and initial permission catalog boundary contract.

NUMBERING_STATUS:
DOC_ID: ZPE-AUTH-005
STATUS: NEXT_UNASSIGNED
PATH: NONE
NOTES: Do not assign ZPE-AUTH-005 until the authorization domain explicitly needs a new authorization source document.

RULE_TYPE: REQUIREMENT
RULE_ID: AUTHORIZATION_DOMAIN_INDEX_UPDATED_WITH_AUTH_DOC_CHANGES
APPLIES_TO:
- AUTHORIZATION_DOMAIN_INDEX_MAINTENANCE
- AUTHORIZATION_SOURCE_DOCUMENT_CREATION
- AUTHORIZATION_SOURCE_DOCUMENT_SUPERSESSION
- AUTHORIZATION_SOURCE_MIGRATION
STATEMENT: This index must be updated when an authorization document is created, renamed, superseded, retired, renumbered, migrated, or materially changes its ownership lane.
RATIONALE: The index is useful only if it reflects current authorization source routing.
ENFORCEMENT: Authorization source changes that do not update this index require follow-up index correction.

---

SECTION_ID: AUTHORIZATION_DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZATION_DOMAIN_INDEX_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- AUTHORIZATION_DOCUMENT_CREATED
- AUTHORIZATION_DOCUMENT_RENAMED
- AUTHORIZATION_DOCUMENT_RENUMBERED
- AUTHORIZATION_DOCUMENT_SUPERSEDED
- AUTHORIZATION_DOCUMENT_RETIRED
- AUTHORIZATION_DOCUMENT_STATUS_CHANGED
- AUTHORIZATION_DOCUMENT_OWNERSHIP_LANE_MATERIALLY_CHANGED
- AUTHORIZATION_DOCUMENT_MIGRATED
- AUTHORIZATION_DOC_ID_ASSIGNED
- NEXT_AUTHORIZATION_DOC_ID_CHANGED
- AUTHORIZATION_DOMAIN_HANDOFF_STATUS_CHANGED

DO_NOT_UPDATE_THIS_INDEX_FOR:
- MINOR_WORDING_CHANGES_INSIDE_AUTHORIZATION_DOCS
- NON_AUTHORIZATION_DOMAIN_DOC_CHANGES
- IMPLEMENTATION_FILES
- ORDINARY_CODE_CHANGES
- LOCAL_NOTES
- CONVERSATIONAL_DECISIONS_NOT_COMMITTED_TO_REPO

MAINTENANCE_RULE:
Index entries should stay concise and route discovery rather than duplicate full document content.

MAINTENANCE_RULE:
Index summaries must not override owning document metadata.

MAINTENANCE_RULE:
When an authorization document is superseded, the index must identify the superseding document and current routing path.

RULE_TYPE: ANTI_PATTERN
RULE_ID: AUTHORIZATION_DOMAIN_INDEX_AS_DUPLICATE_SOURCE_OF_TRUTH
APPLIES_TO:
- AUTHORIZATION_DOMAIN_INDEX_MAINTENANCE
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY
STATEMENT: Treating this index as a duplicate full source of truth for authorization behavior is prohibited.
RATIONALE: Duplicate truth drifts from owning authorization contracts.
ENFORCEMENT: Keep this index as routing and numbering control only.

---

SECTION_ID: AUTHORIZATION_DOMAIN_INDEX_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- AUTHORIZATION_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index routes authorization-domain source documents.
- The index routes ZPE-AUTH-001 through ZPE-AUTH-003 as migrated current.
- The index routes ZPE-AUTH-004 as created current.
- The index identifies old APP paths for APP-009 through APP-011 as historical trace only.
- The index distinguishes visibility authorization, action authorization, role/scope boundaries, and role-template/custom-role/permission-scope/dependency boundaries.
- The index identifies authorization implementation scopes it does not own.
- The index does not redefine owning authorization contract behavior.
- The index defines when it must be maintained.
- The index blocks untracked numbering drift.
- The index does not authorize implementation work.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to discover current authorization source documents, avoid accidental ZPE-AUTH numbering drift, identify historical APP handoffs, and avoid confusing authorization doctrine with runtime authorization implementation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- AUTHORIZATION_DOMAIN_SOURCE_INDEX
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: AUTHORIZATION_DOMAIN_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- AUTHORIZATION_DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: The authorization domain source index routes authorization source discovery but does not own behavior defined by authorization contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning authorization source documents for binding authorization behavior claims.

RULE_TYPE: INVARIANT
RULE_ID: AUTHORIZATION_IMPLEMENTATION_NOT_DEFINED_BY_AUTHORIZATION_INDEX
APPLIES_TO:
- AUTHORIZATION_DOMAIN_SOURCE_DISCOVERY
- IMPLEMENTATION_CONTROL
STATEMENT: This index does not define runtime authorization implementation, security implementation, schema implementation, deployment work, or execution work.
RATIONALE: Authorization doctrine and authorization implementation are separate source concerns.
ENFORCEMENT: Do not use this index as implementation approval or schema design source.
