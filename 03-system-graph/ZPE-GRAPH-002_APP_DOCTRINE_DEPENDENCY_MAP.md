DOC_ID: ZPE-GRAPH-002
DOC_TITLE: Application Doctrine Dependency Map
DOC_TYPE: SYSTEM_GRAPH
STATUS: ACTIVE
VERSION: 2.4
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-20
LAST_APPROVED: 2026-05-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- APP_DOCTRINE_DEPENDENCY_MAP
- APP_SOURCE_ROUTING
- DOMAIN_MIGRATION_DEPENDENCY_ROUTING
- APP_DOCTRINE_READ_ORDER
- APP_OWNERSHIP_ROUTING
- BUILD_INTENT_ROUTING
- AI_RETRIEVAL_GUIDANCE
- APP_001_TO_APP_016_ROUTING

OWNS:
- APP_DOCTRINE_DEPENDENCY_MAP_PURPOSE
- APP_DOCTRINE_ROUTING_SCOPE_RULES
- APP_AND_DOMAIN_LAYER_STACK
- APP_DOCTRINE_READ_ORDER_RULES
- MIGRATED_DOMAIN_ROUTING_MATRIX
- PENDING_APP_ROUTING_MATRIX
- CONCERN_DEPENDENCY_MAP
- BUILD_INTENT_ROUTING_RULES
- APP_UNOWNED_INTENT_RULES
- APP_ANTI_DRIFT_ROUTING_RULES
- APP_DEPENDENCY_MAP_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- APPLICATION_DOCTRINE_CONTENT
- DOMAIN_CONTRACT_CONTENT
- APP_CONTRACT_OWNERSHIP
- DOMAIN_CONTRACT_OWNERSHIP
- APP_DOC_NUMBERING_CONTROL
- DOMAIN_INDEX_MAINTENANCE
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- RUNTIME_IMPLEMENTATION
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- QUEUE_IMPLEMENTATION
- SECURITY_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-GRAPH-1
- ZPE-DOMAINS-000
- ZPE-APP-000
- ZPE-APP-001
- ZPE-APP-002
- ZPE-ACTIVITY-000
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-OUTPUT-000
- ZPE-OUTPUT-001
- ZPE-AUTH-000
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-TRUTH-000
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-SYNC-000
- ZPE-SYNC-001
- ZPE-APP-014
- ZPE-APP-016

RELATED_DOCS:
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-000_AUTHORIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-000_TRUTH_DOMAIN_SOURCE_INDEX.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- 10-domains/synchronization/ZPE-SYNC-000_SYNCHRONIZATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_2.3

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SYSTEM_GRAPH
- APP_DOCTRINE_MAP
- DOMAIN_MIGRATION
- APP_ROUTING
- AI_RETRIEVAL
- BUILD_INTENT_ROUTING
- DEPENDENCY_MAP
- ARCHITECTURE_CONTROL

---

SECTION_ID: APP_DOCTRINE_DEPENDENCY_MAP_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- APP_DOCTRINE_DEPENDENCY_MAP
- AI_RETRIEVAL_GUIDANCE

STATEMENT:
ZPE-GRAPH-002 routes architecture and build-intent discovery across migrated app, activity, output, authorization, truth, synchronization source and remaining pending APP-numbered computation and exception source so AI sessions can identify the correct application, activity, output, authorization, truth, synchronization, computation, and exception doctrine sources before architecture, implementation planning, or build work begins.

GOALS:
- ROUTE_MIGRATED_APP_DISCOVERY
- ROUTE_MIGRATED_ACTIVITY_DISCOVERY
- ROUTE_MIGRATED_OUTPUT_DISCOVERY
- ROUTE_MIGRATED_AUTHORIZATION_DISCOVERY
- ROUTE_MIGRATED_TRUTH_DISCOVERY
- ROUTE_MIGRATED_SYNCHRONIZATION_DISCOVERY
- ROUTE_PENDING_APP_DOC_RECLASSIFICATION
- IDENTIFY_MANDATORY_DOCS_BY_CONCERN
- IDENTIFY_CONDITIONAL_DOCS_BY_CONCERN
- DEFINE_READ_ORDER_FOR_MIXED_MIGRATION_STATE
- PRESERVE_APP_AND_DOMAIN_OWNERSHIP_BOUNDARIES
- PREVENT_SOURCE_ROUTING_DRIFT

NON_GOALS:
- REDEFINE_APP_CONTRACT_CONTENT
- REDEFINE_DOMAIN_CONTRACT_CONTENT
- REPLACE_APP_CONTRACTS
- REPLACE_DOMAIN_CONTRACTS
- REPLACE_DOMAIN_INDEXES
- DEFINE_RUNTIME_IMPLEMENTATION
- DEFINE_SCHEMA_IMPLEMENTATION
- DEFINE_SECURITY_IMPLEMENTATION
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

DOCTRINE:
This map exists to route source discovery and dependency traversal while remaining APP-domain source is being reclassified into retrieval-first authority-lane domains.

DOCTRINE:
This map must not be used as a substitute for owning APP contracts, domain indexes, or domain contracts when binding architecture interpretation is required.

DOCTRINE:
Migrated domains must route to their retrieval-first DOC_ID families, not historical APP paths.

DOCTRINE:
Pending domains may still route to old APP paths until their target domain indexes and current migrated source documents exist.

---

SECTION_ID: APP_DOCTRINE_ROUTING_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_001_TO_APP_016_ROUTING
- DOMAIN_MIGRATION_DEPENDENCY_ROUTING
- MAP_BOUNDARY_CONTROL

ROUTING_SCOPE_RULE:
This map routes source discovery across APP-001 through APP-016 only as current retrieval-first app/domain source or historical migration inputs.

ROUTING_SCOPE_RULE:
For migrated app-boundary behavior, route to ZPE-APP-001 and ZPE-APP-002 under `10-domains/app/`.

ROUTING_SCOPE_RULE:
For migrated activity behavior, route to ZPE-ACTIVITY-001 through ZPE-ACTIVITY-005.

ROUTING_SCOPE_RULE:
For migrated output behavior, route to ZPE-OUTPUT-001.

ROUTING_SCOPE_RULE:
For migrated authorization behavior, route to ZPE-AUTH-001 through ZPE-AUTH-003.

ROUTING_SCOPE_RULE:
For migrated truth behavior, route to ZPE-TRUTH-001 through ZPE-TRUTH-002.

ROUTING_SCOPE_RULE:
For migrated synchronization behavior, route to ZPE-SYNC-001 under `10-domains/synchronization/`.

ROUTING_SCOPE_RULE:
For computation and exception behavior not yet migrated, route to their APP old-path sources until target domain indexes and migrated current source documents exist.

ROUTING_SCOPE_RULE:
This map must be amended when any remaining APP old-path source is migrated, superseded, archived, or removed from current routing.

RULE_TYPE: INVARIANT
RULE_ID: GRAPH_002_ROUTES_CURRENT_DOMAIN_PATHS_WHEN_MIGRATED
APPLIES_TO:
- APP_DOCTRINE_DEPENDENCY_MAP
- DOMAIN_MIGRATION_DEPENDENCY_ROUTING
STATEMENT: When an APP-numbered document is reclassified into a retrieval-first domain and routed current, this map must route future discovery to the retrieval-first domain path and treat the old APP path as historical trace only.
RATIONALE: Dependency maps must not preserve obsolete APP routing after domain migration completes.
ENFORCEMENT: Update this map whenever source-family migration changes current paths.

---

SECTION_ID: APP_AND_DOMAIN_LAYER_STACK
SECTION_TYPE: SYSTEM_GRAPH
SECTION_SCOPE:
- APP_DOCTRINE_DEPENDENCY_MAP
- APP_LAYERING
- DOMAIN_LAYERING

LAYER:
LAYER_ID: SOURCE_AND_DOMAIN_BOUNDARY
PRIMARY_DOCS:
- ZPE-APP-000
- ZPE-APP-001
- ZPE-DOMAINS-000
ROLE: Route app-domain discovery, domain discovery, numbering, placement, source-boundary interpretation, and domain handoff interpretation.

LAYER:
LAYER_ID: RUNTIME_BOUNDARY
PRIMARY_DOCS:
- ZPE-APP-002
ROLE: Define app runtime authority, official state, optimistic state, shared visibility, frontend authority limits, and refresh boundaries.

LAYER:
LAYER_ID: ACTIVITY_OPERATING_MODEL
PRIMARY_DOCS:
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
ROLE: Define activity entry/edit workflow, activity metrics, activity state authority, correction/supersession, audit/trace, and related activity-domain behavior.

LAYER:
LAYER_ID: OUTPUT_OPERATING_MODEL
PRIMARY_DOCS:
- ZPE-OUTPUT-001
ROLE: Define activity shared output consumption, shared output visibility, output reconciliation, output scope separation, output consistency, output freshness boundary, and export/report consumption.

LAYER:
LAYER_ID: AUTHORIZATION_AND_SCOPE_MODEL
PRIMARY_DOCS:
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
ROLE: Define visibility authorization, action authorization, mutation/workflow execution authority, role boundaries, and operational scope boundaries.

LAYER:
LAYER_ID: TRUTH_AND_LIFECYCLE_MODEL
PRIMARY_DOCS:
- ZPE-TRUTH-001
- ZPE-TRUTH-002
ROLE: Define operational truth, freshness, officiality, trust, lifecycle, validity, invalidation, replacement, restoration, retirement, and survivability semantics.

LAYER:
LAYER_ID: SYNCHRONIZATION_TOPOLOGY
PRIMARY_DOCS:
- ZPE-SYNC-001
ROLE: Define synchronization/propagation topology, recalculation topology, dependency propagation, refresh orchestration topology, synchronization containment, and blast-radius behavior.

LAYER:
LAYER_ID: COMPUTATION_TOPOLOGY
PRIMARY_DOCS:
- ZPE-APP-014
ROLE: Define computational authority, derived state authority, canonical calculation ownership, derivative ownership, and authoritative aggregation until computation migration completes.

LAYER:
LAYER_ID: EXCEPTIONAL_GOVERNANCE
PRIMARY_DOCS:
- ZPE-APP-016
ROLE: Define operational exception governance, override governance, operational deviation governance, and exception continuity semantics until exception migration completes.

---

SECTION_ID: APP_DOCTRINE_READ_ORDER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_DOCTRINE_READ_ORDER
- AI_RETRIEVAL_GUIDANCE

READ_ORDER_RULE:
Always read ZPE-REGISTRY-1 and ZPE-DOMAINS-000 before choosing domain documents during migration.

READ_ORDER_RULE:
Always read the applicable domain index before reading migrated domain source.

READ_ORDER_RULE:
Always read owning docs before supporting docs.

READ_ORDER_RULE:
Read ZPE-APP-001 and ZPE-APP-002 under `10-domains/app/` before app-layer work that touches application boundaries, runtime state, frontend authority, official state, optimistic state, shared visibility, or refresh behavior.

READ_ORDER_RULE:
Read ZPE-ACTIVITY-001 through ZPE-ACTIVITY-005 before activity workflow, activity metric, activity state, correction, trace, or activity-domain behavior work.

READ_ORDER_RULE:
Read ZPE-OUTPUT-001 before shared output, export/report output, downstream shared visibility, output consistency, output reconciliation, or output freshness behavior work.

READ_ORDER_RULE:
Read ZPE-AUTH-001 through ZPE-AUTH-003 before access, permission, role, visibility, action, mutation authority, workflow execution authority, or scope work.

READ_ORDER_RULE:
Read ZPE-TRUTH-001 through ZPE-TRUTH-002 before truth, freshness, officiality, trust, lifecycle, invalidation, replacement, restoration, retirement, or survivability work.

READ_ORDER_RULE:
Read ZPE-SYNC-000 and ZPE-SYNC-001 before synchronization, propagation, refresh orchestration, dependency propagation, blast-radius, recalculation topology, or topology work.

READ_ORDER_RULE:
Read ZPE-APP-014 before computational authority, derived state, canonical calculation, authoritative aggregation, or derivative ownership work until computation migration completes.

READ_ORDER_RULE:
Read ZPE-APP-016 before exception, override, emergency deviation, temporary operational deviation, or exceptional governance work until exception migration completes.

---

SECTION_ID: MIGRATED_DOMAIN_ROUTING_MATRIX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- DOMAIN_MIGRATION_DEPENDENCY_ROUTING
- APP_OWNERSHIP_ROUTING

ROUTE:
DOC_ID: ZPE-APP-001
HISTORICAL_OLD_PATH: app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
CURRENT_PATH: 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
OWNS_ROUTING_FOR: Application boundary, app source domain boundary, app folder placement, implementation approval boundary.

ROUTE:
DOC_ID: ZPE-APP-002
HISTORICAL_OLD_PATH: app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
CURRENT_PATH: 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
OWNS_ROUTING_FOR: Runtime boundary, runtime authority, official state boundary, optimistic state boundary, shared visibility boundary, frontend authority limits, refresh boundary.

ROUTE:
DOC_ID: ZPE-ACTIVITY-001
HISTORICAL_OLD_DOC_ID: ZPE-APP-003
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
OWNS_ROUTING_FOR: Activity entry workflow, activity edit workflow, official completion boundary, optimistic display, shared visibility, failure boundary, refresh boundary, activity audit trace requirements.

ROUTE:
DOC_ID: ZPE-ACTIVITY-002
HISTORICAL_OLD_DOC_ID: ZPE-APP-004
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
OWNS_ROUTING_FOR: Activity metric categories, metric identity, metric values, input metric boundaries, derived metric boundaries, display metric boundaries, metric validation, scoring/compensation boundaries.

ROUTE:
DOC_ID: ZPE-ACTIVITY-003
HISTORICAL_OLD_DOC_ID: ZPE-APP-005
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-003_ACTIVITY_STATE_SOURCE_CONTRACT.md
OWNS_ROUTING_FOR: Activity state source, official activity state, shared activity state, export-safe activity state, activity state authority, activity state consumption.

ROUTE:
DOC_ID: ZPE-ACTIVITY-004
HISTORICAL_OLD_DOC_ID: ZPE-APP-006
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
OWNS_ROUTING_FOR: Activity correction workflow, activity supersession workflow, activity void workflow, activity historical preservation, activity correction authority, activity shared-output reconciliation.

ROUTE:
DOC_ID: ZPE-ACTIVITY-005
HISTORICAL_OLD_DOC_ID: ZPE-APP-007
CURRENT_PATH: 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
OWNS_ROUTING_FOR: Activity audit boundary, trace boundary, traceability, reconstructability, lineage, required trace context, historical trace, shared output/export trace.

ROUTE:
DOC_ID: ZPE-OUTPUT-001
HISTORICAL_OLD_DOC_ID: ZPE-APP-008
CURRENT_PATH: 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
OWNS_ROUTING_FOR: Activity shared output consumption, shared output visibility, shared output reconciliation, output scope separation, output consistency, output freshness boundary, export/report consumption.

ROUTE:
DOC_ID: ZPE-AUTH-001
HISTORICAL_OLD_DOC_ID: ZPE-APP-009
CURRENT_PATH: 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
OWNS_ROUTING_FOR: Operational visibility authorization, visibility eligibility, visibility scope boundaries, visibility leakage prevention, output visibility authorization.

ROUTE:
DOC_ID: ZPE-AUTH-002
HISTORICAL_OLD_DOC_ID: ZPE-APP-010
CURRENT_PATH: 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
OWNS_ROUTING_FOR: Operational action authorization, action eligibility, mutation authority boundaries, workflow execution authorization, override/escalation action boundaries, action authority drift prevention.

ROUTE:
DOC_ID: ZPE-AUTH-003
HISTORICAL_OLD_DOC_ID: ZPE-APP-011
CURRENT_PATH: 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
OWNS_ROUTING_FOR: Operational role boundaries, operational scope boundaries, role-scope separation, role-permission separation, rep/manager/admin/viewer scope behavior, temporary/elevated scope boundaries, role inheritance.

ROUTE:
DOC_ID: ZPE-TRUTH-001
HISTORICAL_OLD_DOC_ID: ZPE-APP-012
CURRENT_PATH: 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
OWNS_ROUTING_FOR: Operational truth semantics, freshness semantics, officiality semantics, trust semantics, queue-backed truth, stale shared output interpretation, propagation timing semantics, export officiality.

ROUTE:
DOC_ID: ZPE-TRUTH-002
HISTORICAL_OLD_DOC_ID: ZPE-APP-015
CURRENT_PATH: 10-domains/truth/ZPE-TRUTH-002_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
OWNS_ROUTING_FOR: Authoritative lifecycle, validity semantics, invalidation semantics, authoritative replacement, superseded authoritative state, operational survivability, restoration, retirement.

ROUTE:
DOC_ID: ZPE-SYNC-001
HISTORICAL_OLD_DOC_ID: ZPE-APP-013
CURRENT_PATH: 10-domains/synchronization/ZPE-SYNC-001_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
OWNS_ROUTING_FOR: Synchronization topology, propagation topology, recalculation domain topology, dependency propagation, refresh orchestration topology, blast-radius containment, synchronization sequencing, synchronization isolation, shared-output synchronization.

---

SECTION_ID: PENDING_APP_ROUTING_MATRIX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- APP_OWNERSHIP_ROUTING
- PENDING_DOMAIN_MIGRATION_ROUTING

ROUTE:
DOC_ID: ZPE-APP-014
OWNS_ROUTING_FOR: Derived state authority, computational authority, canonical calculation ownership, derivative ownership, authoritative aggregation, calculation authority isolation, derivative trust propagation.
MIGRATION_STATUS: ACTIVE_PENDING_COMPUTATION_DOMAIN_MIGRATION

ROUTE:
DOC_ID: ZPE-APP-016
OWNS_ROUTING_FOR: Operational exception governance, operational override governance, operational deviation governance, emergency operational deviation contexts, exception continuity, exception expiration, exception drift prevention.
MIGRATION_STATUS: ACTIVE_PENDING_EXCEPTION_DOMAIN_MIGRATION

---

SECTION_ID: CONCERN_DEPENDENCY_MAP
SECTION_TYPE: SYSTEM_GRAPH
SECTION_SCOPE:
- APP_SOURCE_ROUTING
- APP_DEPENDENCY_TRAVERSAL

CONCERN_CLUSTER:
CLUSTER_ID: ACTIVITY_ENTRY_AND_EDIT
MANDATORY_DOCS:
- ZPE-APP-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-003
- ZPE-AUTH-002
- ZPE-TRUTH-001
CONDITIONAL_DOCS:
- ZPE-ACTIVITY-002 when metric meaning, metric value, input metric, derived metric, display metric, scoring, or compensation boundaries are affected.
- ZPE-ACTIVITY-005 when traceability, reconstructability, audit context, lineage, or operational review are affected.
- ZPE-OUTPUT-001 when shared outputs, exports, reports, or downstream shared visibility are affected.
- ZPE-AUTH-001 when visibility eligibility or visibility scope is affected.
- ZPE-AUTH-003 when role/scope interpretation is affected.
- ZPE-SYNC-001 when refresh, propagation, synchronization, dependency sequencing, or downstream recalculation topology are affected.
- ZPE-APP-014 when derived computation or aggregation ownership is affected.
- ZPE-TRUTH-002 when validity, invalidation, replacement, restoration, or lifecycle interpretation is affected.
- ZPE-APP-016 when exception, override, or temporary deviation behavior is affected.

CONCERN_CLUSTER:
CLUSTER_ID: ACTIVITY_CORRECTION
MANDATORY_DOCS:
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-TRUTH-001
- ZPE-TRUTH-002
CONDITIONAL_DOCS:
- ZPE-ACTIVITY-002 when corrected values affect metric meaning, metric validation, derived metric interpretation, scoring, or compensation boundaries.
- ZPE-ACTIVITY-003 when corrected state source, official state, shared state, or export-safe state is affected.
- ZPE-OUTPUT-001 when correction affects shared outputs, exports, reports, or reconciliation.
- ZPE-AUTH-001 when correction visibility is affected.
- ZPE-SYNC-001 when correction triggers propagation, refresh, or downstream recalculation topology.
- ZPE-APP-014 when correction affects derived state or canonical computation.
- ZPE-APP-016 when correction occurs through exception, override, emergency deviation, or temporary governance deviation.

CONCERN_CLUSTER:
CLUSTER_ID: SHARED_OUTPUTS
MANDATORY_DOCS:
- ZPE-ACTIVITY-003
- ZPE-OUTPUT-001
- ZPE-AUTH-001
- ZPE-TRUTH-001
CONDITIONAL_DOCS:
- ZPE-ACTIVITY-002 when output includes activity metrics, scoring, compensation, or derived/display metric interpretation.
- ZPE-ACTIVITY-005 when output must remain reconstructable, traceable, or reviewable.
- ZPE-AUTH-002 when output generation, exposure, export, distribution, reconciliation, or mutation requires action authorization.
- ZPE-AUTH-003 when output visibility depends on role/scope interpretation.
- ZPE-SYNC-001 when output refresh, propagation, synchronization, or dependency sequencing is affected.
- ZPE-APP-014 when output depends on derived state, aggregation, or canonical computation.
- ZPE-TRUTH-002 when output validity depends on lifecycle, invalidation, supersession, restoration, or retirement semantics.
- ZPE-APP-016 when output behavior involves exception or override governance.

CONCERN_CLUSTER:
CLUSTER_ID: AUTHORIZATION
MANDATORY_DOCS:
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
CONDITIONAL_DOCS:
- ZPE-APP-002 when runtime authority, frontend authority limits, or shared visibility boundaries are affected.
- ZPE-ACTIVITY-001 when activity workflow permission boundaries are affected.
- ZPE-ACTIVITY-004 when correction authority is affected.
- ZPE-OUTPUT-001 when output visibility or export/report exposure is affected.
- ZPE-TRUTH-001 when authorization affects officiality, trust interpretation, or visibility-vs-authority semantics.
- ZPE-APP-016 when override, escalation, emergency deviation, or temporary authority context is affected.

CONCERN_CLUSTER:
CLUSTER_ID: TRUTH_AND_FRESHNESS
MANDATORY_DOCS:
- ZPE-ACTIVITY-003
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-SYNC-001
- ZPE-APP-014
CONDITIONAL_DOCS:
- ZPE-ACTIVITY-001 when activity official completion or optimistic-vs-official workflow interpretation is affected.
- ZPE-ACTIVITY-004 when truth changes through activity correction, supersession, void, or restoration workflow.
- ZPE-ACTIVITY-005 when truth interpretation must remain traceable/reconstructable.
- ZPE-OUTPUT-001 when truth/freshness affects shared outputs, exports, reports, or reconciliation.
- ZPE-AUTH-002 when truth-affecting action authorization is involved.
- ZPE-APP-016 when exceptional governance affects truth interpretation.

CONCERN_CLUSTER:
CLUSTER_ID: SYNC_AND_RECALCULATION
MANDATORY_DOCS:
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-SYNC-001
- ZPE-APP-014
CONDITIONAL_DOCS:
- ZPE-ACTIVITY-003 when activity source state or export-safe state participates.
- ZPE-ACTIVITY-004 when recalculation follows correction, supersession, void, or restoration.
- ZPE-ACTIVITY-005 when recalculation must preserve traceability/reconstructability.
- ZPE-OUTPUT-001 when shared outputs are refreshed or reconciled.
- ZPE-AUTH-002 when refresh/recalculation/reconciliation actions require action authorization.
- ZPE-APP-016 when refresh/recalculation happens through exception or override governance.

CONCERN_CLUSTER:
CLUSTER_ID: EXCEPTIONS_AND_OVERRIDES
MANDATORY_DOCS:
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-APP-016
CONDITIONAL_DOCS:
- ZPE-ACTIVITY-004 when exception/override affects activity correction, supersession, void, or restoration workflow.
- ZPE-ACTIVITY-005 when exception/override must preserve traceability, audit, reconstructability, or lineage.
- ZPE-OUTPUT-001 when exception/override affects shared outputs, exports, reports, or reconciliation.
- ZPE-AUTH-001 when exception/override affects visibility eligibility or visibility scope.
- ZPE-TRUTH-001 when exception/override affects truth, freshness, officiality, trust, or stale-state interpretation.
- ZPE-SYNC-001 when exception/override affects propagation, synchronization, refresh sequencing, or recalculation topology.
- ZPE-APP-014 when exception/override affects derived state or computational authority.
- ZPE-TRUTH-002 when exception/override affects lifecycle, invalidation, replacement, restoration, survivability, or retirement.

---

SECTION_ID: BUILD_INTENT_ROUTING_RULES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- BUILD_INTENT_ROUTING
- AI_RETRIEVAL_GUIDANCE

BUILD_INTENT:
INTENT_ID: BUILD_ACTIVITY_SUBMIT_EDIT
MANDATORY_READ:
- ZPE-APP-002
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-003
- ZPE-AUTH-002
- ZPE-TRUTH-001
CONDITIONAL_READ:
- ZPE-ACTIVITY-002 if metrics are being defined, validated, displayed, scored, compensated, or derived.
- ZPE-ACTIVITY-005 if audit, traceability, lineage, or reconstructability is affected.
- ZPE-OUTPUT-001 if shared outputs, exports, reports, or downstream visibility are affected.
- ZPE-AUTH-001 if visibility eligibility is affected.
- ZPE-AUTH-003 if role/scope behavior is affected.
- ZPE-SYNC-001 if refresh, propagation, synchronization, dependency sequencing, or downstream recalculation topology are affected.
- ZPE-APP-014 if derived state or computation is affected.
- ZPE-TRUTH-002 if lifecycle, validity, invalidation, or restoration is affected.
- ZPE-APP-016 if exception/override behavior is affected.

BUILD_INTENT:
INTENT_ID: BUILD_MANAGER_CORRECTION_FLOW
MANDATORY_READ:
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-TRUTH-001
- ZPE-TRUTH-002
CONDITIONAL_READ:
- ZPE-ACTIVITY-002 if metric meaning, validation, scoring, compensation, or derived metric handling is affected.
- ZPE-ACTIVITY-003 if official/shared/export-safe activity state source is affected.
- ZPE-OUTPUT-001 if shared outputs, exports, reports, or reconciliation are affected.
- ZPE-AUTH-001 if correction visibility is affected.
- ZPE-SYNC-001 if correction triggers refresh, propagation, synchronization, or recalculation topology.
- ZPE-APP-014 if correction affects derived state or computation.
- ZPE-APP-016 if the correction uses override, exception, emergency deviation, or temporary deviation governance.

BUILD_INTENT:
INTENT_ID: BUILD_PERMISSIONS_ACCESS
MANDATORY_READ:
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
CONDITIONAL_READ:
- ZPE-APP-002 if runtime authority or frontend/shared visibility boundaries are affected.
- ZPE-ACTIVITY-001 if activity workflow permission boundaries are affected.
- ZPE-ACTIVITY-004 if correction authority is affected.
- ZPE-OUTPUT-001 if output visibility, export, report, or distribution authority is affected.
- ZPE-TRUTH-001 if visibility-vs-authority, trust, or officiality semantics are affected.
- ZPE-APP-016 if override, escalation, emergency deviation, or temporary elevated scope is affected.

BUILD_INTENT:
INTENT_ID: BUILD_LEADERBOARD_SHARED_OUTPUT
MANDATORY_READ:
- ZPE-ACTIVITY-003
- ZPE-OUTPUT-001
- ZPE-AUTH-001
- ZPE-TRUTH-001
- ZPE-SYNC-001
- ZPE-APP-014
CONDITIONAL_READ:
- ZPE-ACTIVITY-002 if activity metric meaning, display, scoring, compensation, or derived metric interpretation is included.
- ZPE-ACTIVITY-005 if output reconstructability, traceability, lineage, or audit is required.
- ZPE-AUTH-002 if generation, refresh, export, reconciliation, or distribution requires action authorization.
- ZPE-AUTH-003 if output scope depends on role/scope.
- ZPE-TRUTH-002 if lifecycle validity, invalidation, supersession, or restoration affects output eligibility.
- ZPE-APP-016 if exceptional output handling or override governance is involved.

BUILD_INTENT:
INTENT_ID: BUILD_REFRESH_RECALC_ENGINE
MANDATORY_READ:
- ZPE-TRUTH-001
- ZPE-TRUTH-002
- ZPE-SYNC-001
- ZPE-APP-014
CONDITIONAL_READ:
- ZPE-ACTIVITY-003 if activity state source participates.
- ZPE-ACTIVITY-004 if correction/supersession/void/restoration triggers recalculation.
- ZPE-ACTIVITY-005 if recalculation must preserve traceability or reconstructability.
- ZPE-OUTPUT-001 if shared outputs are refreshed or reconciled.
- ZPE-AUTH-002 if refresh/recalculation/reconciliation requires action authorization.
- ZPE-APP-016 if override or exception governance affects refresh behavior.

BUILD_INTENT:
INTENT_ID: BUILD_EXCEPTION_OVERRIDE_FLOW
MANDATORY_READ:
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-APP-016
CONDITIONAL_READ:
- ZPE-ACTIVITY-004 if correction/supersession/void/restoration workflow is affected.
- ZPE-ACTIVITY-005 if audit, traceability, reconstructability, or lineage is affected.
- ZPE-OUTPUT-001 if shared outputs, exports, or reconciliation are affected.
- ZPE-AUTH-001 if visibility eligibility or scope is affected.
- ZPE-TRUTH-001 if truth, freshness, officiality, or trust interpretation is affected.
- ZPE-SYNC-001 if synchronization, propagation, or recalculation topology is affected.
- ZPE-APP-014 if derived state or computational authority is affected.
- ZPE-TRUTH-002 if lifecycle, invalidation, replacement, restoration, survivability, or retirement is affected.

BUILD_INTENT:
INTENT_ID: BUILD_AUDIT_DEBUG_RECONSTRUCTION
MANDATORY_READ:
- ZPE-ACTIVITY-005
- ZPE-TRUTH-001
CONDITIONAL_READ:
- ZPE-ACTIVITY-001 if activity entry/edit workflow is reconstructed.
- ZPE-ACTIVITY-004 if correction, supersession, void, restoration, or historical preservation is reconstructed.
- ZPE-OUTPUT-001 if shared output/export/report reconstruction is involved.
- ZPE-AUTH-002 if audit/debug action authority is involved.
- ZPE-AUTH-003 if audit/debug scope depends on role or operational scope.
- ZPE-SYNC-001 if synchronization/propagation/recalculation path reconstruction is involved.
- ZPE-APP-014 if derived computation or aggregation reconstruction is involved.
- ZPE-TRUTH-002 if lifecycle, invalidation, replacement, restoration, or retirement reconstruction is involved.
- ZPE-APP-016 if exception, override, emergency deviation, or temporary deviation reconstruction is involved.

---

SECTION_ID: APP_UNOWNED_INTENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_INTENT_ROUTING
- UNOWNED_INTENT_HANDLING

UNOWNED_INTENT_RULE:
If a build intent cannot be routed to current app/domain source through this map, do not force-fit the intent into the closest source document.

UNOWNED_INTENT_RULE:
Unroutable build intent must be marked UNOWNED_OR_UNDEFINED_FOR_CURRENT_APP_DOMAIN_SOURCE.

UNOWNED_INTENT_RULE:
Unroutable build intent requires creation or request of required source doctrine or routing map before implementation planning.

RULE_TYPE: INVARIANT
RULE_ID: DO_NOT_FORCE_FIT_UNOWNED_INTENT
APPLIES_TO:
- BUILD_INTENT_ROUTING
- AI_RETRIEVAL_GUIDANCE
STATEMENT: Build intent outside current app/domain source coverage must be identified as unowned or undefined rather than force-fit into the nearest existing document.
RATIONALE: False routing coverage creates architecture drift and implementation risk.
ENFORCEMENT: Stop before implementation planning and create or request required source doctrine or routing map.

---

SECTION_ID: APP_ANTI_DRIFT_ROUTING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_SOURCE_ROUTING
- DRIFT_CONTROL

ANTI_DRIFT_RULE:
Do not use this dependency map as doctrine replacement.

ANTI_DRIFT_RULE:
Do not use summaries in this map to override owning APP or domain contracts.

ANTI_DRIFT_RULE:
Do not route by filename alone when ownership scope is unclear.

ANTI_DRIFT_RULE:
Do not route to historical APP IDs or old APP paths when a retrieval-first domain source has been migrated current.

ANTI_DRIFT_RULE:
Do not create new APP doctrine until the app index and applicable dependency maps show a real uncovered ownership lane.

ANTI_DRIFT_RULE:
Do not begin implementation from this map alone.

ANTI_DRIFT_RULE:
Do not treat conditional routing as optional when the condition is present.

ANTI_DRIFT_RULE:
Do not treat mandatory routing as sufficient when conditional scope is clearly triggered.

---

SECTION_ID: APP_DEPENDENCY_MAP_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- APP_DOCTRINE_DEPENDENCY_MAP
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- Routes current app-boundary source through `10-domains/app/`.
- Routes migrated activity source through ZPE-ACTIVITY IDs.
- Routes migrated output source through ZPE-OUTPUT IDs.
- Routes migrated authorization source through ZPE-AUTH IDs.
- Routes migrated truth source through ZPE-TRUTH IDs.
- Routes migrated synchronization source through ZPE-SYNC IDs.
- Preserves pending APP routes for unmigrated computation and exception domains.
- Preserves APP and domain ownership boundaries.
- Shows mixed migration layer stack.
- Shows read-order rules.
- Identifies migrated domain routing.
- Identifies pending APP routing.
- Identifies mandatory docs by concern cluster.
- Identifies conditional docs by concern cluster.
- Identifies mandatory docs by build intent.
- Identifies conditional docs by build intent.
- Includes unowned intent handling.
- Prevents source-summary drift.
- Does not redefine APP doctrine.
- Does not redefine domain doctrine.
- Does not authorize implementation planning.
- Does not authorize implementation execution.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to route architecture or build-intent questions to the correct current app/domain sources while avoiding historical APP routing for migrated app, activity, output, authorization, truth, and synchronization domains.

---

SECTION_ID: FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- APP_DOCTRINE_DEPENDENCY_MAP
- AI_RETRIEVAL_GUIDANCE

RULE_TYPE: INVARIANT
RULE_ID: GRAPH_002_IS_ROUTING_NOT_REPLACEMENT
APPLIES_TO:
- APP_DOCTRINE_DEPENDENCY_MAP
- APP_CONTRACT_OWNERSHIP
- DOMAIN_CONTRACT_OWNERSHIP
STATEMENT: ZPE-GRAPH-002 routes app/domain doctrine discovery but does not replace owning APP or domain contracts.
RATIONALE: Routing maps must reduce retrieval burden without becoming duplicate doctrine.
ENFORCEMENT: Binding doctrine interpretation must defer to owning APP or domain contracts.

RULE_TYPE: INVARIANT
RULE_ID: GRAPH_002_MUST_ROUTE_MIGRATED_DOMAINS_TO_CURRENT_DOC_IDS
APPLIES_TO:
- AI_RETRIEVAL_GUIDANCE
- SOURCE_MIGRATION
- BUILD_INTENT_ROUTING
STATEMENT: ZPE-GRAPH-002 must route migrated domains to current retrieval-first DOC_ID families and must not preserve old APP IDs or old APP paths as current routing after migration completion.
RATIONALE: Dependency maps can create source drift if they keep old paths alive after migration.
ENFORCEMENT: Amend this map whenever APP-source reclassification changes current source paths.
