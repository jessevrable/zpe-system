DOC_ID: ZPE-DOMAINS-000
DOC_TITLE: Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.4
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-21
LAST_APPROVED: 2026-05-21
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- DOMAIN_SOURCE_INDEX
- RETRIEVAL_FIRST_DOMAIN_ROUTING
- AUTHORITY_LANE_DOMAIN_ROUTING
- DOMAIN_INDEX_DISCOVERY
- APP_DOC_RECLASSIFICATION_ROUTING

OWNS:
- DOMAIN_SOURCE_INDEX_PURPOSE
- DOMAIN_FOLDER_ROUTE_INDEX
- DOMAIN_INDEX_TARGETS
- DOMAIN_DOC_FAMILY_ROUTING
- DOMAIN_MIGRATION_SEQUENCE
- DOMAIN_INDEX_MAINTENANCE_RULES

DOES_NOT_OWN:
- SOURCE_CONTROL_DOCTRINE
- REPOSITORY_SOURCE_INDEX
- WORK_TYPE_ROUTING
- BEHAVIOR_TOPIC_ROUTING
- AUTHORITY_LANE_ROUTING
- SOURCE_CREATION_PROTOCOL
- DOMAIN_CONTRACT_BEHAVIOR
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
- ZPE-REGISTRY-5

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.3

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- DOMAIN_INDEX
- RETRIEVAL_FIRST
- AUTHORITY_LANES
- SOURCE_DISCOVERY
- MIGRATION_ROUTING
- DRIFT_CONTROL

---

SECTION_ID: DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- DOMAIN_SOURCE_INDEX
- RETRIEVAL_FIRST_DOMAIN_ROUTING

STATEMENT:
ZPE-DOMAINS-000 routes source discovery across retrieval-first domain folders so AI sessions can identify the correct domain index before reading, creating, modifying, migrating, or explaining domain source documents.

DOCTRINE:
The domain source index routes domain discovery; it does not replace domain indexes or owning domain source documents.

DOCTRINE:
Each domain folder must have a maintained domain index before source documents are migrated into that folder as current source.

DOCTRINE:
During migration, this index may route to pending old-path source through repository and domain indexes, but final retrieval-first structure must point to `10-domains/` paths.

RULE_TYPE: INVARIANT
RULE_ID: DOMAIN_INDEXES_REQUIRED_BEFORE_DOMAIN_MIGRATION
APPLIES_TO:
- SOURCE_MIGRATION
- DOMAIN_SOURCE_ROUTING
STATEMENT: Domain indexes must exist before domain source documents are migrated into retrieval-first domain folders as current source.
RATIONALE: Destination indexes prevent migrated source from becoming hidden doctrine.
ENFORCEMENT: Do not complete domain source migration until the target domain index exists and routes the migrated document.

---

SECTION_ID: DOMAIN_FOLDER_ROUTE_INDEX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- DOMAIN_FOLDER_ROUTE_INDEX
- DOMAIN_DOC_FAMILY_ROUTING

DOMAIN_ROUTE:
DOMAIN_ID: APP_BOUNDARY
DOMAIN_FOLDER: 10-domains/app/
DOMAIN_INDEX_TARGET: 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-APP
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-000_APPLICATION_SOURCE_INDEX.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
ROUTES_SOURCE_FOR:
- application boundary
- application runtime boundary
- app domain source discovery
- implementation approval boundary

DOMAIN_ROUTE:
DOMAIN_ID: ACTIVITY
DOMAIN_FOLDER: 10-domains/activity/
DOMAIN_INDEX_TARGET: 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-ACTIVITY
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md
- app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
ROUTES_SOURCE_FOR:
- activity entry
- activity metrics
- activity state
- activity correction
- activity audit and trace

DOMAIN_ROUTE:
DOMAIN_ID: OUTPUTS
DOMAIN_FOLDER: 10-domains/outputs/
DOMAIN_INDEX_TARGET: 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-OUTPUT
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
ROUTES_SOURCE_FOR:
- shared output consumption
- output visibility timing
- export and report consumption

DOMAIN_ROUTE:
DOMAIN_ID: AUTHORIZATION
DOMAIN_FOLDER: 10-domains/authorization/
DOMAIN_INDEX_TARGET: 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-AUTH
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
ROUTES_SOURCE_FOR:
- visibility authorization
- action authorization
- mutation authority
- workflow execution authority
- role and scope boundaries

DOMAIN_ROUTE:
DOMAIN_ID: IDENTITY
DOMAIN_FOLDER: 10-domains/identity/
DOMAIN_INDEX_TARGET: 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-IDENTITY
MIGRATION_STATUS: CREATED_CURRENT
CURRENT_PATHS:
- 10-domains/identity/ZPE-IDENTITY-000_IDENTITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- NONE
ROUTES_SOURCE_FOR:
- user identity boundaries
- rep identity boundaries
- user-to-rep mapping
- operational actor context
- audit actor attribution
- identity-to-authorization handoff

DOMAIN_ROUTE:
DOMAIN_ID: LIFECYCLE
DOMAIN_FOLDER: 10-domains/lifecycle/
DOMAIN_INDEX_TARGET: 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-LIFECYCLE
MIGRATION_STATUS: CREATED_CURRENT
CURRENT_PATHS:
- 10-domains/lifecycle/ZPE-LIFECYCLE-000_LIFECYCLE_DOMAIN_SOURCE_INDEX.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- NONE
ROUTES_SOURCE_FOR:
- roster status
- rep status
- historical rep preservation
- roster/rep transition interpretation
- roster/rep continuity semantics
- roster/rep cross-domain handoff interpretation


DOMAIN_ROUTE:
DOMAIN_ID: GOALS
DOMAIN_FOLDER: 10-domains/goals/
DOMAIN_INDEX_TARGET: 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-GOALS
MIGRATION_STATUS: CREATED_CURRENT
CURRENT_PATHS:
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- NONE
ROUTES_SOURCE_FOR:
- official goals
- goal target values
- baseline goals
- period goals
- rep monthly goals
- agency monthly goals
- pyramid daily goals
- eligible pyramid days
- weighted workday boundaries
- planning target boundaries
- what-if scenario boundaries
- goal resolution
- goal consumption eligibility
DOMAIN_ROUTE:
DOMAIN_ID: TRUTH
DOMAIN_FOLDER: 10-domains/truth/
DOMAIN_INDEX_TARGET: 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-TRUTH
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
ROUTES_SOURCE_FOR:
- operational truth
- freshness
- officiality
- validity
- authoritative-state lifecycle
- invalidation
- restoration

DOMAIN_ROUTE:
DOMAIN_ID: SYNCHRONIZATION
DOMAIN_FOLDER: 10-domains/synchronization/
DOMAIN_INDEX_TARGET: 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-SYNC
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
ROUTES_SOURCE_FOR:
- synchronization topology
- propagation topology
- recalculation domains
- refresh orchestration
- dependency propagation
- blast-radius containment

DOMAIN_ROUTE:
DOMAIN_ID: COMPUTATION
DOMAIN_FOLDER: 10-domains/computation/
DOMAIN_INDEX_TARGET: 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-COMP
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/computation/ZPE-COMP-000_COMPUTATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
ROUTES_SOURCE_FOR:
- derived state
- computational authority
- canonical calculation
- authoritative aggregation

DOMAIN_ROUTE:
DOMAIN_ID: EXCEPTIONS
DOMAIN_FOLDER: 10-domains/exceptions/
DOMAIN_INDEX_TARGET: 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
DOC_ID_FAMILY: ZPE-EXCEPTION
MIGRATION_STATUS: MIGRATED_CURRENT
CURRENT_PATHS:
- 10-domains/exceptions/ZPE-EXCEPTION-000_EXCEPTION_DOMAIN_SOURCE_INDEX.md
- 10-domains/exceptions/ZPE-EXCEPTION-001_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
HISTORICAL_OLD_PATHS:
- app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md
ROUTES_SOURCE_FOR:
- exception governance
- override governance
- temporary deviation
- emergency deviation

---

SECTION_ID: DOMAIN_MIGRATION_SEQUENCE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_DOC_RECLASSIFICATION_ROUTING
- SOURCE_MIGRATION

MIGRATION_SEQUENCE:
1. Create or migrate the app boundary domain index.
2. Create the activity domain index.
3. Create the outputs domain index.
4. Create the authorization domain index.
5. Create the identity domain index when identity/user/rep mapping source is approved as a separate source family.
6. Create the lifecycle domain index when roster/rep status source is approved as a separate source family.
7. Create the truth domain index.
8. Create the synchronization domain index.
9. Create the computation domain index.
10. Create the exceptions domain index.
11. Update this domain source index so all domain index routes are ACTIVE.
12. Reclassify and migrate source documents into their destination domain folders under their target DOC_ID families.
13. Update repository, work-type, behavior-topic, authority-lane, and graph routes affected by path or DOC_ID changes.
14. Verify old `app/` active paths are removed, superseded, archived, or excluded from current routing.

MIGRATION_RULE:
Domain indexes may initially point to old-path source during migration, but each index must be updated to retrieval-first paths as documents are migrated.

MIGRATION_RULE:
Old-path APP documents must not remain final current source after domain migration completes.

---

SECTION_ID: DOMAIN_INDEX_MAINTENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOMAIN_INDEX_MAINTENANCE_RULES

UPDATE_THIS_INDEX_WHEN:
- a domain index is created
- a domain index is moved, renamed, superseded, or archived
- a domain route changes DOC_ID family
- a domain route changes folder
- old-path source is migrated into a domain folder
- domain migration status changes
- new domain folder is created
- domain ownership lane changes

DO_NOT_UPDATE_THIS_INDEX_FOR:
- ordinary wording changes inside domain source documents
- implementation file changes
- conversations not committed to repo source
- generated inventory changes unless they affect domain routing

RULE_TYPE: REQUIREMENT
RULE_ID: DOMAIN_SOURCE_INDEX_MUST_TRACK_DOMAIN_INDEXES
APPLIES_TO:
- DOMAIN_SOURCE_INDEX
- SOURCE_MIGRATION
STATEMENT: The domain source index must track every active domain index and each domain migration status.
RATIONALE: Domain source routing requires deterministic folder and DOC_ID-family discovery.
ENFORCEMENT: Domain index creation or migration is incomplete until this index is updated or explicitly deferred.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index identifies all retrieval-first domain folders.
- The index identifies target domain indexes.
- The index identifies DOC_ID families for each domain.
- The index identifies current old-path source during migration where migration is not complete.
- The index identifies migrated current paths where migration is complete.
- The index identifies created current paths where a new retrieval-first source family is created without historical APP-path migration.
- The index defines migration sequence.
- The index defines maintenance triggers.
- The index does not define domain behavior.
- The index does not authorize implementation work.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- DOMAIN_SOURCE_INDEX
- SOURCE_DISCOVERY

RULE_TYPE: INVARIANT
RULE_ID: DOMAIN_INDEX_BEFORE_DOMAIN_DOC_CURRENT_ROUTING
APPLIES_TO:
- SOURCE_MIGRATION
- DOMAIN_SOURCE_ROUTING
STATEMENT: A domain source document must not be treated as fully migrated current source until its target domain index exists and routes it.
RATIONALE: Retrieval-first structure depends on deterministic index-based source discovery.
ENFORCEMENT: Missing domain index routing is source migration drift.

RULE_TYPE: INVARIANT
RULE_ID: DOMAIN_SOURCE_INDEX_ROUTES_DOES_NOT_OWN_BEHAVIOR
APPLIES_TO:
- DOMAIN_SOURCE_INDEX
- AI_RESPONSES
STATEMENT: This domain source index routes domain source discovery but does not own behavior defined by domain contracts.
RATIONALE: Routing indexes must not become duplicate domain doctrine.
ENFORCEMENT: Use owning domain source documents for binding behavior claims.


