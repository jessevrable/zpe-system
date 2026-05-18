DOC_ID: ZPE-GRAPH-002
DOC_TITLE: Application Doctrine Dependency Map
DOC_TYPE: SYSTEM_GRAPH
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-18
LAST_UPDATED: 2026-05-18
LAST_APPROVED: 2026-05-18
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- APP_DOCTRINE_DEPENDENCY_MAP
- APP_SOURCE_ROUTING
- APP_DOCTRINE_READ_ORDER
- APP_OWNERSHIP_ROUTING
- BUILD_INTENT_ROUTING
- AI_RETRIEVAL_GUIDANCE
- APP_001_TO_APP_016_ROUTING

OWNS:
- APP_DOCTRINE_DEPENDENCY_MAP_PURPOSE
- APP_DOCTRINE_ROUTING_SCOPE_RULES
- APP_DOCTRINE_LAYER_STACK
- APP_DOCTRINE_READ_ORDER_RULES
- APP_OWNERSHIP_ROUTING_MATRIX
- APP_CONCERN_DEPENDENCY_MAP
- APP_REQUIRED_DOC_CLUSTERS
- APP_AUTHORITY_PRECEDENCE_RULES
- APP_BUILD_INTENT_ROUTING_RULES
- APP_UNOWNED_INTENT_RULES
- APP_ANTI_DRIFT_ROUTING_RULES
- APP_DEPENDENCY_MAP_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- APPLICATION_DOCTRINE_CONTENT
- APP_CONTRACT_OWNERSHIP
- APP_DOC_NUMBERING_CONTROL
- APP_INDEX_MAINTENANCE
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
- ZPE-APP-000
- ZPE-APP-001
- ZPE-APP-002
- ZPE-APP-003
- ZPE-APP-004
- ZPE-APP-005
- ZPE-APP-006
- ZPE-APP-007
- ZPE-APP-008
- ZPE-APP-009
- ZPE-APP-010
- ZPE-APP-011
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014
- ZPE-APP-015
- ZPE-APP-016

RELATED_DOCS:
- 03-system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- app/ZPE-APP-000_APPLICATION_SOURCE_INDEX.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- app/ZPE-APP-004_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- app/ZPE-APP-005_ACTIVITY_STATE_SOURCE_CONTRACT.md
- app/ZPE-APP-006_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- app/ZPE-APP-007_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- app/ZPE-APP-008_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- app/ZPE-APP-009_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- app/ZPE-APP-010_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- app/ZPE-APP-011_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- app/ZPE-APP-012_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- app/ZPE-APP-013_SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_TOPOLOGY_CONTRACT.md
- app/ZPE-APP-014_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- app/ZPE-APP-015_AUTHORITATIVE_STATE_LIFECYCLE_AND_INVALIDATION_SEMANTICS_CONTRACT.md
- app/ZPE-APP-016_OPERATIONAL_EXCEPTION_AND_OVERRIDE_GOVERNANCE_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SYSTEM_GRAPH
- APP_DOCTRINE_MAP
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
ZPE-GRAPH-002 routes architecture and build-intent discovery across ZPE-APP-001 through ZPE-APP-016 so AI sessions can identify the correct application doctrine sources before architecture, implementation planning, or build work begins.

GOALS:
- ROUTE_APP_001_TO_APP_016_DISCOVERY
- IDENTIFY_MANDATORY_APP_DOCS_BY_CONCERN
- IDENTIFY_CONDITIONAL_APP_DOCS_BY_CONCERN
- DEFINE_READ_ORDER_FOR_APP_DOCTRINE
- PRESERVE_APP_OWNERSHIP_BOUNDARIES
- PREVENT_SOURCE_ROUTING_DRIFT
- SUPPORT_FUTURE_DEPENDENCY_MAP_CREATION
- SUPPORT_FUTURE_MAP_OF_MAPS_CREATION

NON_GOALS:
- REDEFINE_APP_CONTRACT_CONTENT
- REPLACE_APP_CONTRACTS
- REPLACE_APP_SOURCE_INDEX
- DEFINE_RUNTIME_IMPLEMENTATION
- DEFINE_SCHEMA_IMPLEMENTATION
- DEFINE_SECURITY_IMPLEMENTATION
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

DOCTRINE:
This map exists to route source discovery and dependency traversal for ZPE-APP-001 through ZPE-APP-016.

DOCTRINE:
This map must not be used as a substitute for owning APP contracts when binding architecture interpretation is required.

DOCTRINE:
This map must reduce AI source-search burden without creating false ownership or false coverage.

---

SECTION_ID: APP_DOCTRINE_ROUTING_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_001_TO_APP_016_ROUTING
- MAP_BOUNDARY_CONTROL

ROUTING_SCOPE_RULE:
This map routes ZPE-APP-001 through ZPE-APP-016.

ROUTING_SCOPE_RULE:
This map is the authoritative routing map for application doctrine covered by ZPE-APP-001 through ZPE-APP-016.

ROUTING_SCOPE_RULE:
This map must not be expanded to route unrelated future doctrine domains unless those domains directly overlap ZPE-APP-001 through ZPE-APP-016.

ROUTING_SCOPE_RULE:
Future APP doctrine groups may require separate dependency maps rather than replacement of this map.

ROUTING_SCOPE_RULE:
If a future APP document overlaps the ownership lanes of ZPE-APP-001 through ZPE-APP-016, this map must be amended to preserve accurate routing.

MAP_EXTENSION_RULE:
This map may be used as a foundation for future dependency maps, workflow maps, build-state maps, and map-of-maps documents, but future maps must declare their own scope and must not silently override routing for ZPE-APP-001 through ZPE-APP-016.

RULE_TYPE: INVARIANT
RULE_ID: GRAPH_002_ROUTES_APP_001_TO_APP_016
APPLIES_TO:
- APP_DOCTRINE_DEPENDENCY_MAP
- AI_RETRIEVAL_GUIDANCE
STATEMENT: ZPE-GRAPH-002 routes ZPE-APP-001 through ZPE-APP-016 and must not claim universal routing coverage for unrelated future doctrine domains.
RATIONALE: Precise map scope prevents false routing confidence as the doctrine system grows.
ENFORCEMENT: Create additional maps for unrelated future doctrine groups unless direct overlap requires amendment to this map.

---

SECTION_ID: APP_DOCTRINE_LAYER_STACK
SECTION_TYPE: SYSTEM_GRAPH
SECTION_SCOPE:
- APP_DOCTRINE_DEPENDENCY_MAP
- APP_LAYERING

LAYER:
LAYER_ID: SOURCE_AND_DOMAIN_BOUNDARY
PRIMARY_DOCS:
- ZPE-APP-000
- ZPE-APP-001
ROLE: Route app-domain discovery, numbering, placement, and source-boundary interpretation.

LAYER:
LAYER_ID: RUNTIME_BOUNDARY
PRIMARY_DOCS:
- ZPE-APP-002
ROLE: Define app runtime authority, official state, optimistic state, shared visibility, frontend authority limits, and refresh boundaries.

LAYER:
LAYER_ID: ACTIVITY_OPERATING_MODEL
PRIMARY_DOCS:
- ZPE-APP-003
- ZPE-APP-004
- ZPE-APP-005
- ZPE-APP-006
- ZPE-APP-007
- ZPE-APP-008
ROLE: Define activity entry/edit workflow, activity metrics, activity state authority, correction/supersession, audit/trace, and shared output consumption.

LAYER:
LAYER_ID: AUTHORIZATION_AND_SCOPE_MODEL
PRIMARY_DOCS:
- ZPE-APP-009
- ZPE-APP-010
- ZPE-APP-011
ROLE: Define visibility authorization, action authorization, mutation/workflow execution authority, role boundaries, and operational scope boundaries.

LAYER:
LAYER_ID: OPERATIONAL_TRUTH_AND_TOPOLOGY
PRIMARY_DOCS:
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014
- ZPE-APP-015
ROLE: Define truth/freshness, synchronization/propagation topology, computational authority, derived state authority, lifecycle, invalidation, and restoration semantics.

LAYER:
LAYER_ID: EXCEPTIONAL_GOVERNANCE
PRIMARY_DOCS:
- ZPE-APP-016
ROLE: Define operational exception governance, override governance, operational deviation governance, and exception continuity semantics.

---

SECTION_ID: APP_DOCTRINE_READ_ORDER_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_DOCTRINE_READ_ORDER
- AI_RETRIEVAL_GUIDANCE

READ_ORDER_RULE:
Always read ZPE-APP-000 before choosing APP docs.

READ_ORDER_RULE:
Always read owning docs before supporting docs.

READ_ORDER_RULE:
Read ZPE-APP-001 and ZPE-APP-002 before app-layer build work that touches application boundaries, runtime state, frontend authority, official state, optimistic state, shared visibility, or refresh behavior.

READ_ORDER_RULE:
Read ZPE-APP-003 through ZPE-APP-008 before activity workflow, activity metric, activity state, correction, trace, or shared output work.

READ_ORDER_RULE:
Read ZPE-APP-009 through ZPE-APP-011 before access, permission, role, visibility, action, mutation authority, workflow execution authority, or scope work.

READ_ORDER_RULE:
Read ZPE-APP-012 through ZPE-APP-015 before truth, freshness, officiality, trust, synchronization, propagation, recalculation, computational authority, derived state, lifecycle, invalidation, replacement, restoration, or survivability work.

READ_ORDER_RULE:
Read ZPE-APP-016 before exception, override, emergency deviation, temporary operational deviation, or exceptional governance work.

---

SECTION_ID: APP_OWNERSHIP_ROUTING_MATRIX
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- APP_OWNERSHIP_ROUTING

ROUTE:
DOC_ID: ZPE-APP-001
OWNS_ROUTING_FOR: Application boundary, app source domain boundary, app folder placement, implementation approval boundary.

ROUTE:
DOC_ID: ZPE-APP-002
OWNS_ROUTING_FOR: Runtime boundary, runtime authority, official state boundary, optimistic state boundary, shared visibility boundary, frontend authority limits, refresh boundary.

ROUTE:
DOC_ID: ZPE-APP-003
OWNS_ROUTING_FOR: Activity entry workflow, activity edit workflow, official completion boundary, optimistic display, shared visibility, failure boundary, refresh boundary, activity audit trace requirements.

ROUTE:
DOC_ID: ZPE-APP-004
OWNS_ROUTING_FOR: Activity metric categories, metric identity, metric values, input metric boundaries, derived metric boundaries, display metric boundaries, metric validation, scoring/compensation boundaries.

ROUTE:
DOC_ID: ZPE-APP-005
OWNS_ROUTING_FOR: Activity state source, official activity state, shared activity state, export-safe activity state, activity state authority, activity state consumption.

ROUTE:
DOC_ID: ZPE-APP-006
OWNS_ROUTING_FOR: Activity correction workflow, activity supersession workflow, activity void workflow, activity historical preservation, activity correction authority, activity shared-output reconciliation.

ROUTE:
DOC_ID: ZPE-APP-007
OWNS_ROUTING_FOR: Activity audit boundary, trace boundary, traceability, reconstructability, lineage, required trace context, historical trace, shared output/export trace.

ROUTE:
DOC_ID: ZPE-APP-008
OWNS_ROUTING_FOR: Activity shared output consumption, shared output visibility, shared output reconciliation, output scope separation, output consistency, output freshness boundary, export/report consumption.

ROUTE:
DOC_ID: ZPE-APP-009
OWNS_ROUTING_FOR: Operational visibility authorization, visibility eligibility, visibility scope boundaries, visibility leakage prevention, output visibility authorization.

ROUTE:
DOC_ID: ZPE-APP-010
OWNS_ROUTING_FOR: Operational action authorization, action eligibility, mutation authority boundaries, workflow execution authorization, override/escalation action boundaries, action authority drift prevention.

ROUTE:
DOC_ID: ZPE-APP-011
OWNS_ROUTING_FOR: Operational role boundaries, operational scope boundaries, role-scope separation, role-permission separation, rep/manager/admin/viewer scope behavior, temporary/elevated scope boundaries, role inheritance.

ROUTE:
DOC_ID: ZPE-APP-012
OWNS_ROUTING_FOR: Operational truth semantics, freshness semantics, officiality semantics, trust semantics, queue-backed truth, stale shared output interpretation, propagation timing semantics, export officiality.

ROUTE:
DOC_ID: ZPE-APP-013
OWNS_ROUTING_FOR: Synchronization topology, propagation topology, recalculation domain topology, dependency propagation, refresh orchestration topology, blast-radius containment, synchronization sequencing.

ROUTE:
DOC_ID: ZPE-APP-014
OWNS_ROUTING_FOR: Derived state authority, computational authority, canonical calculation ownership, derivative ownership, authoritative aggregation, calculation authority isolation, derivative trust propagation.

ROUTE:
DOC_ID: ZPE-APP-015
OWNS_ROUTING_FOR: Authoritative lifecycle, validity semantics, invalidation semantics, authoritative replacement, superseded authoritative state, operational survivability, restoration, retirement.

ROUTE:
DOC_ID: ZPE-APP-016
OWNS_ROUTING_FOR: Operational exception governance, operational override governance, operational deviation governance, emergency operational deviation contexts, exception continuity, exception expiration, exception drift prevention.

---

SECTION_ID: APP_CONCERN_DEPENDENCY_MAP
SECTION_TYPE: SYSTEM_GRAPH
SECTION_SCOPE:
- APP_SOURCE_ROUTING
- APP_DEPENDENCY_TRAVERSAL

CONCERN_CLUSTER:
CLUSTER_ID: ACTIVITY_ENTRY_AND_EDIT
MANDATORY_DOCS:
- ZPE-APP-002
- ZPE-APP-003
- ZPE-APP-005
- ZPE-APP-010
- ZPE-APP-012
CONDITIONAL_DOCS:
- ZPE-APP-004 when metric meaning, metric value, input metric, derived metric, display metric, scoring, or compensation boundaries are affected.
- ZPE-APP-007 when traceability, reconstructability, audit context, lineage, or operational review are affected.
- ZPE-APP-008 when shared outputs, exports, reports, or downstream shared visibility are affected.
- ZPE-APP-009 when visibility eligibility or visibility scope is affected.
- ZPE-APP-011 when role/scope interpretation is affected.
- ZPE-APP-013 when refresh, propagation, synchronization, or downstream recalculation are affected.
- ZPE-APP-014 when derived computation or aggregation ownership is affected.
- ZPE-APP-015 when validity, invalidation, replacement, restoration, or lifecycle interpretation is affected.
- ZPE-APP-016 when exception, override, or temporary deviation behavior is affected.

CONCERN_CLUSTER:
CLUSTER_ID: ACTIVITY_CORRECTION
MANDATORY_DOCS:
- ZPE-APP-006
- ZPE-APP-007
- ZPE-APP-010
- ZPE-APP-012
- ZPE-APP-015
CONDITIONAL_DOCS:
- ZPE-APP-004 when corrected values affect metric meaning, metric validation, derived metric interpretation, scoring, or compensation boundaries.
- ZPE-APP-005 when corrected state source, official state, shared state, or export-safe state is affected.
- ZPE-APP-008 when correction affects shared outputs, exports, reports, or reconciliation.
- ZPE-APP-009 when correction visibility is affected.
- ZPE-APP-011 when manager/admin/rep scope affects correction authority interpretation.
- ZPE-APP-013 when correction triggers propagation, refresh, or downstream recalculation.
- ZPE-APP-014 when correction affects derived state or canonical computation.
- ZPE-APP-016 when correction occurs through exception, override, emergency deviation, or temporary governance deviation.

CONCERN_CLUSTER:
CLUSTER_ID: SHARED_OUTPUTS
MANDATORY_DOCS:
- ZPE-APP-005
- ZPE-APP-008
- ZPE-APP-009
- ZPE-APP-012
CONDITIONAL_DOCS:
- ZPE-APP-004 when output includes activity metrics, scoring, compensation, or derived/display metric interpretation.
- ZPE-APP-007 when output must remain reconstructable, traceable, or reviewable.
- ZPE-APP-010 when output generation, exposure, export, distribution, reconciliation, or mutation requires action authorization.
- ZPE-APP-011 when output visibility depends on role/scope interpretation.
- ZPE-APP-013 when output refresh, propagation, synchronization, or dependency sequencing is affected.
- ZPE-APP-014 when output depends on derived state, aggregation, or canonical computation.
- ZPE-APP-015 when output validity depends on lifecycle, invalidation, supersession, restoration, or retirement semantics.
- ZPE-APP-016 when output behavior involves exception or override governance.

CONCERN_CLUSTER:
CLUSTER_ID: AUTHORIZATION
MANDATORY_DOCS:
- ZPE-APP-009
- ZPE-APP-010
- ZPE-APP-011
CONDITIONAL_DOCS:
- ZPE-APP-002 when runtime authority, frontend authority limits, or shared visibility boundaries are affected.
- ZPE-APP-003 when activity workflow permission boundaries are affected.
- ZPE-APP-006 when correction authority is affected.
- ZPE-APP-008 when output visibility or export/report exposure is affected.
- ZPE-APP-012 when authorization affects officiality, trust interpretation, or visibility-vs-authority semantics.
- ZPE-APP-016 when override, escalation, emergency deviation, or temporary authority context is affected.

CONCERN_CLUSTER:
CLUSTER_ID: TRUTH_AND_FRESHNESS
MANDATORY_DOCS:
- ZPE-APP-005
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014
- ZPE-APP-015
CONDITIONAL_DOCS:
- ZPE-APP-003 when activity official completion or optimistic-vs-official workflow interpretation is affected.
- ZPE-APP-006 when truth changes through activity correction, supersession, void, or restoration workflow.
- ZPE-APP-007 when truth interpretation must remain traceable/reconstructable.
- ZPE-APP-008 when truth/freshness affects shared outputs, exports, reports, or reconciliation.
- ZPE-APP-010 when truth-affecting action authorization is involved.
- ZPE-APP-016 when exceptional governance affects truth interpretation.

CONCERN_CLUSTER:
CLUSTER_ID: SYNC_AND_RECALCULATION
MANDATORY_DOCS:
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014
- ZPE-APP-015
CONDITIONAL_DOCS:
- ZPE-APP-005 when activity source state or export-safe state participates.
- ZPE-APP-006 when recalculation follows correction, supersession, void, or restoration.
- ZPE-APP-007 when recalculation must preserve traceability/reconstructability.
- ZPE-APP-008 when shared outputs are refreshed or reconciled.
- ZPE-APP-010 when refresh/recalculation/reconciliation actions require action authorization.
- ZPE-APP-016 when refresh/recalculation happens through exception or override governance.

CONCERN_CLUSTER:
CLUSTER_ID: EXCEPTIONS_AND_OVERRIDES
MANDATORY_DOCS:
- ZPE-APP-010
- ZPE-APP-011
- ZPE-APP-016
CONDITIONAL_DOCS:
- ZPE-APP-006 when exception/override affects activity correction, supersession, void, or restoration workflow.
- ZPE-APP-007 when exception/override must preserve traceability, audit, reconstructability, or lineage.
- ZPE-APP-008 when exception/override affects shared outputs, exports, reports, or reconciliation.
- ZPE-APP-009 when exception/override affects visibility eligibility or visibility scope.
- ZPE-APP-012 when exception/override affects truth, freshness, officiality, trust, or stale-state interpretation.
- ZPE-APP-013 when exception/override affects propagation, synchronization, refresh sequencing, or recalculation topology.
- ZPE-APP-014 when exception/override affects derived state or computational authority.
- ZPE-APP-015 when exception/override affects lifecycle, invalidation, replacement, restoration, survivability, or retirement.

---

SECTION_ID: APP_REQUIRED_DOC_CLUSTERS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_SOURCE_ROUTING
- BUILD_INTENT_ROUTING

REQUIRED_CLUSTER_RULE:
Any activity entry/edit work must include the ACTIVITY_ENTRY_AND_EDIT mandatory docs.

REQUIRED_CLUSTER_RULE:
Any activity correction work must include the ACTIVITY_CORRECTION mandatory docs.

REQUIRED_CLUSTER_RULE:
Any shared output work must include the SHARED_OUTPUTS mandatory docs.

REQUIRED_CLUSTER_RULE:
Any permission, access, role, scope, visibility, action authorization, mutation authority, or workflow execution authority work must include the AUTHORIZATION mandatory docs.

REQUIRED_CLUSTER_RULE:
Any operational truth, freshness, officiality, trust, state authority, derived state, validity, or lifecycle work must include the TRUTH_AND_FRESHNESS mandatory docs.

REQUIRED_CLUSTER_RULE:
Any refresh, synchronization, propagation, recalculation, derived-state refresh, or downstream dependency propagation work must include the SYNC_AND_RECALCULATION mandatory docs.

REQUIRED_CLUSTER_RULE:
Any exception, override, emergency deviation, escalation, or temporary operational deviation work must include the EXCEPTIONS_AND_OVERRIDES mandatory docs.

---

SECTION_ID: APP_AUTHORITY_PRECEDENCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_OWNERSHIP_ROUTING
- AUTHORITY_PRECEDENCE

PRECEDENCE_RULE:
Owning APP contracts control over this map.

PRECEDENCE_RULE:
ZPE-APP-000 controls app document discovery and numbering.

PRECEDENCE_RULE:
ZPE-APP-010 controls who may perform operational actions.

PRECEDENCE_RULE:
ZPE-APP-011 controls operational role and scope meaning.

PRECEDENCE_RULE:
ZPE-APP-012 controls truth, freshness, officiality, and trust interpretation.

PRECEDENCE_RULE:
ZPE-APP-013 controls synchronization, propagation, and recalculation topology.

PRECEDENCE_RULE:
ZPE-APP-014 controls computational authority and derived state ownership.

PRECEDENCE_RULE:
ZPE-APP-015 controls lifecycle, invalidation, replacement, restoration, and retirement interpretation.

PRECEDENCE_RULE:
ZPE-APP-016 controls exception, override, and operational deviation governance interpretation.

---

SECTION_ID: APP_BUILD_INTENT_ROUTING_RULES
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- BUILD_INTENT_ROUTING
- AI_RETRIEVAL_GUIDANCE

BUILD_INTENT:
INTENT_ID: BUILD_ACTIVITY_SUBMIT_EDIT
MANDATORY_READ:
- ZPE-APP-002
- ZPE-APP-003
- ZPE-APP-005
- ZPE-APP-010
- ZPE-APP-012
CONDITIONAL_READ:
- ZPE-APP-004 if metrics are being defined, validated, displayed, scored, compensated, or derived.
- ZPE-APP-007 if audit, traceability, lineage, or reconstructability is affected.
- ZPE-APP-008 if shared outputs, exports, reports, or downstream visibility are affected.
- ZPE-APP-009 if visibility eligibility is affected.
- ZPE-APP-011 if role/scope behavior is affected.
- ZPE-APP-013 if refresh, propagation, or synchronization is affected.
- ZPE-APP-014 if derived state or computation is affected.
- ZPE-APP-015 if lifecycle, validity, invalidation, or restoration is affected.
- ZPE-APP-016 if exception/override behavior is affected.

BUILD_INTENT:
INTENT_ID: BUILD_MANAGER_CORRECTION_FLOW
MANDATORY_READ:
- ZPE-APP-006
- ZPE-APP-007
- ZPE-APP-010
- ZPE-APP-011
- ZPE-APP-012
- ZPE-APP-015
CONDITIONAL_READ:
- ZPE-APP-004 if metric meaning, validation, scoring, compensation, or derived metric handling is affected.
- ZPE-APP-005 if official/shared/export-safe activity state source is affected.
- ZPE-APP-008 if shared outputs, exports, reports, or reconciliation are affected.
- ZPE-APP-009 if correction visibility is affected.
- ZPE-APP-013 if correction triggers refresh, propagation, or recalculation.
- ZPE-APP-014 if correction affects derived state or computation.
- ZPE-APP-016 if the correction uses override, exception, emergency deviation, or temporary deviation governance.

BUILD_INTENT:
INTENT_ID: BUILD_PERMISSIONS_ACCESS
MANDATORY_READ:
- ZPE-APP-009
- ZPE-APP-010
- ZPE-APP-011
CONDITIONAL_READ:
- ZPE-APP-002 if runtime authority or frontend/shared visibility boundaries are affected.
- ZPE-APP-003 if activity workflow permission boundaries are affected.
- ZPE-APP-006 if correction authority is affected.
- ZPE-APP-008 if output visibility, export, report, or distribution authority is affected.
- ZPE-APP-012 if visibility-vs-authority, trust, or officiality semantics are affected.
- ZPE-APP-016 if override, escalation, emergency deviation, or temporary elevated scope is affected.

BUILD_INTENT:
INTENT_ID: BUILD_LEADERBOARD_SHARED_OUTPUT
MANDATORY_READ:
- ZPE-APP-005
- ZPE-APP-008
- ZPE-APP-009
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014
CONDITIONAL_READ:
- ZPE-APP-004 if activity metric meaning, display, scoring, compensation, or derived metric interpretation is included.
- ZPE-APP-007 if output reconstructability, traceability, lineage, or audit is required.
- ZPE-APP-010 if generation, refresh, export, reconciliation, or distribution requires action authorization.
- ZPE-APP-011 if output scope depends on role/scope.
- ZPE-APP-015 if lifecycle validity, invalidation, supersession, or restoration affects output eligibility.
- ZPE-APP-016 if exceptional output handling or override governance is involved.

BUILD_INTENT:
INTENT_ID: BUILD_REFRESH_RECALC_ENGINE
MANDATORY_READ:
- ZPE-APP-012
- ZPE-APP-013
- ZPE-APP-014
- ZPE-APP-015
CONDITIONAL_READ:
- ZPE-APP-005 if activity state source participates.
- ZPE-APP-006 if correction/supersession/void/restoration triggers recalculation.
- ZPE-APP-007 if recalculation must preserve traceability or reconstructability.
- ZPE-APP-008 if shared outputs are refreshed or reconciled.
- ZPE-APP-010 if refresh/recalculation/reconciliation requires action authorization.
- ZPE-APP-016 if override or exception governance affects refresh behavior.

BUILD_INTENT:
INTENT_ID: BUILD_EXCEPTION_OVERRIDE_FLOW
MANDATORY_READ:
- ZPE-APP-010
- ZPE-APP-011
- ZPE-APP-016
CONDITIONAL_READ:
- ZPE-APP-006 if correction/supersession/void/restoration workflow is affected.
- ZPE-APP-007 if audit, traceability, reconstructability, or lineage is affected.
- ZPE-APP-008 if shared outputs, exports, or reconciliation are affected.
- ZPE-APP-009 if visibility eligibility or scope is affected.
- ZPE-APP-012 if truth, freshness, officiality, or trust interpretation is affected.
- ZPE-APP-013 if synchronization, propagation, or recalculation topology is affected.
- ZPE-APP-014 if derived state or computational authority is affected.
- ZPE-APP-015 if lifecycle, invalidation, replacement, restoration, survivability, or retirement is affected.

BUILD_INTENT:
INTENT_ID: BUILD_AUDIT_DEBUG_RECONSTRUCTION
MANDATORY_READ:
- ZPE-APP-007
- ZPE-APP-012
CONDITIONAL_READ:
- ZPE-APP-003 if activity entry/edit workflow is reconstructed.
- ZPE-APP-006 if correction, supersession, void, restoration, or historical preservation is reconstructed.
- ZPE-APP-008 if shared output/export/report reconstruction is involved.
- ZPE-APP-010 if audit/debug action authority is involved.
- ZPE-APP-011 if audit/debug scope depends on role or operational scope.
- ZPE-APP-013 if synchronization/propagation/recalculation path reconstruction is involved.
- ZPE-APP-014 if derived computation or aggregation reconstruction is involved.
- ZPE-APP-015 if lifecycle, invalidation, replacement, restoration, or retirement reconstruction is involved.
- ZPE-APP-016 if exception, override, emergency deviation, or temporary deviation reconstruction is involved.

---

SECTION_ID: APP_UNOWNED_INTENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_INTENT_ROUTING
- UNOWNED_INTENT_HANDLING

UNOWNED_INTENT_RULE:
If a build intent cannot be routed to ZPE-APP-001 through ZPE-APP-016, do not force-fit the intent into the closest APP document.

UNOWNED_INTENT_RULE:
Unroutable build intent must be marked UNOWNED_OR_UNDEFINED_FOR_APP_001_TO_APP_016.

UNOWNED_INTENT_RULE:
Unroutable build intent requires creation or request of required source doctrine or routing map before implementation planning.

UNOWNED_INTENT_RULE:
Future maps may own routing for future doctrine groups, but those maps must not silently override this map's routing for ZPE-APP-001 through ZPE-APP-016.

RULE_TYPE: INVARIANT
RULE_ID: DO_NOT_FORCE_FIT_UNOWNED_INTENT
APPLIES_TO:
- BUILD_INTENT_ROUTING
- AI_RETRIEVAL_GUIDANCE
STATEMENT: Build intent outside ZPE-APP-001 through ZPE-APP-016 coverage must be identified as unowned or undefined rather than force-fit into the nearest existing APP document.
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
Do not use summaries in this map to override owning APP contracts.

ANTI_DRIFT_RULE:
Do not route by filename alone when ownership scope is unclear.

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
- Routes ZPE-APP-001 through ZPE-APP-016.
- Preserves APP ownership boundaries.
- Shows app doctrine layer stack.
- Shows app doctrine read-order rules.
- Identifies ownership routing by APP document.
- Identifies mandatory docs by concern cluster.
- Identifies conditional docs by concern cluster.
- Identifies mandatory docs by build intent.
- Identifies conditional docs by build intent.
- Includes unowned intent handling.
- Supports future dependency map creation.
- Supports future map-of-maps creation.
- Prevents source-summary drift.
- Does not redefine APP doctrine.
- Does not authorize implementation planning.
- Does not authorize implementation execution.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can use it to route architecture or build-intent questions to the correct ZPE-APP-001 through ZPE-APP-016 sources without rereading all APP doctrine, while still preserving owning-contract authority and avoiding false coverage claims.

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
STATEMENT: ZPE-GRAPH-002 routes APP doctrine discovery but does not replace owning APP contracts.
RATIONALE: Routing maps must reduce retrieval burden without becoming duplicate doctrine.
ENFORCEMENT: Binding doctrine interpretation must defer to owning APP contracts.

RULE_TYPE: INVARIANT
RULE_ID: GRAPH_002_MUST_SUPPORT_PRECISE_AI_ROUTING
APPLIES_TO:
- AI_RETRIEVAL_GUIDANCE
- BUILD_INTENT_ROUTING
STATEMENT: ZPE-GRAPH-002 must allow AI sessions to identify the correct APP doctrine sources for covered concerns without relying on memory, guesswork, or full rereading of all APP documents.
RATIONALE: Dependency maps exist to preserve coherent source routing as doctrine volume grows.
ENFORCEMENT: Amend this map when APP-001 through APP-016 routing becomes incomplete, misleading, or overlapping.