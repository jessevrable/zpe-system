DOC_ID: ZPE-APP-005
DOC_TITLE: System Synchronization and Propagation Topology Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-17
LAST_UPDATED: 2026-05-17
LAST_APPROVED: 2026-05-17
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- SYSTEM_SYNCHRONIZATION_TOPOLOGY
- PROPAGATION_TOPOLOGY
- RECALCULATION_DOMAIN_TOPOLOGY
- SYNCHRONIZATION_DOMAIN_BOUNDARIES
- PROPAGATION_DOMAIN_BOUNDARIES
- DERIVED_STATE_PROPAGATION_RULES
- PAYLOAD_DEPENDENCY_BOUNDARIES
- REFRESH_ORCHESTRATION_TOPOLOGY
- TOPOLOGY_SCOPED_RECALCULATION
- SYNCHRONIZATION_CONTAINMENT

OWNS:
- SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_PURPOSE
- CORE_TOPOLOGY_DEFINITIONS
- SYNCHRONIZATION_TOPOLOGY_DOCTRINE
- PROPAGATION_TOPOLOGY_DOCTRINE
- AUTHORITATIVE_MUTATION_TRIGGER_RULES
- DOWNSTREAM_DEPENDENCY_PROPAGATION_RULES
- DERIVATIVE_DEPENDENCY_HIERARCHY_RULES
- RECALCULATION_DOMAIN_RULES
- PROPAGATION_CONTAINMENT_RULES
- PAYLOAD_REFRESH_RELATIONSHIP_RULES
- INVALIDATION_PROPAGATION_RULES
- BOUNDED_REFRESH_AND_BLAST_RADIUS_RULES
- SYNCHRONIZATION_SEQUENCING_RULES
- PARTIAL_SYNCHRONIZATION_RULES
- SYNCHRONIZATION_ISOLATION_RULES
- SHARED_OUTPUT_SYNCHRONIZATION_RULES
- SYNCHRONIZATION_RESPONSIBILITY_RULES
- REFRESH_ORCHESTRATION_AUTHORITY_RULES
- TOPOLOGY_DRIFT_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- RULE_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_FOLDER_BEHAVIOR
- SYSTEM_GRAPH_GRAMMAR
- WORKFLOW_OBJECT_GRAMMAR
- AUTHORITY_FLOW_GRAMMAR
- DATA_FLOW_GRAMMAR
- STATE_NODE_GRAMMAR
- IMPACT_ANALYSIS_GRAMMAR
- OFFICIALITY_SEMANTICS
- FRESHNESS_SEMANTICS
- TRUST_SEMANTICS
- QUEUE_IMPLEMENTATION
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- CACHE_IMPLEMENTATION
- PAYLOAD_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- COMPONENT_DESIGN
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
- EXPORT_FORMATS
- DEPLOYMENT_RUNBOOKS
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-GRAPH-1
- ZPE-APP-001
- ZPE-APP-002
- ZPE-APP-003
- ZPE-APP-004

RELATED_DOCS:
- README.md
- system-graph/ZPE-GRAPH-1_RELATIONSHIP_WORKFLOW_GRAMMAR.md
- app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- app/ZPE-APP-003_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- app/ZPE-APP-004_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- SYNCHRONIZATION_TOPOLOGY
- PROPAGATION_TOPOLOGY
- RECALCULATION_DOMAINS
- DERIVED_STATE
- PAYLOAD_DEPENDENCIES
- REFRESH_ORCHESTRATION
- TOPOLOGY_CONTAINMENT
- SYNCHRONIZATION_ISOLATION
- BLAST_RADIUS_CONTROL
- OPERATIONAL_TOPOLOGY

---

SECTION_ID: SYSTEM_SYNCHRONIZATION_AND_PROPAGATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- SYSTEM_SYNCHRONIZATION_TOPOLOGY
- PROPAGATION_TOPOLOGY
- RECALCULATION_DOMAIN_TOPOLOGY

STATEMENT:
ZPE-APP-005 defines the canonical topology semantics governing how authoritative runtime mutation propagates through synchronized consumers, derived operational outputs, recalculation domains, refresh relationships, invalidation boundaries, and bounded synchronization scopes within the Zimmerman Performance Engine before implementation work begins.

GOALS:
- DEFINE_SYNCHRONIZATION_TOPOLOGY
- DEFINE_PROPAGATION_TOPOLOGY
- DEFINE_DERIVED_STATE_PROPAGATION_RULES
- DEFINE_RECALCULATION_DOMAIN_BEHAVIOR
- DEFINE_TOPOLOGY_SCOPED_RECALCULATION
- DEFINE_SYNCHRONIZATION_CONTAINMENT
- DEFINE_PROPAGATION_BOUNDARIES
- DEFINE_DEPENDENCY_TRIGGER_SEMANTICS
- DEFINE_REFRESH_RELATIONSHIP_SEMANTICS
- DEFINE_SYNCHRONIZATION_RESPONSIBILITY_BOUNDARIES
- PREVENT_GLOBAL_REFRESH_DRIFT
- PREVENT_HIDDEN_DEPENDENCY_DRIFT
- PREVENT_CIRCULAR_PROPAGATION_DRIFT
- PREVENT_DERIVED_AUTHORITY_DRIFT
- PREVENT_SYNCHRONIZATION_SCOPE_EXPANSION

NON_GOALS:
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_QUEUE_IMPLEMENTATION
- DEFINE_FRONTEND_REFRESH_IMPLEMENTATION
- DEFINE_BACKEND_FUNCTIONS
- DEFINE_CACHE_IMPLEMENTATION
- DEFINE_PAYLOAD_SCHEMA
- DEFINE_COMPONENT_BEHAVIOR
- DEFINE_WORKFLOW_GRAPH_GRAMMAR
- DEFINE_OFFICIALITY_SEMANTICS
- DEFINE_FRESHNESS_SEMANTICS
- DEFINE_TRUST_SEMANTICS
- DEFINE_EXPORT_IMPLEMENTATION
- DEFINE_DEPLOYMENT_STEPS
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines topology behavior governing propagation and synchronization relationships.

CORE_BOUNDARY:
This document does not define implementation mechanics.

CORE_BOUNDARY:
This document does not redefine operational truth semantics owned by ZPE-APP-004.

CORE_BOUNDARY:
This document does not redefine workflow graph grammar owned by ZPE-GRAPH-1.

RULE_TYPE: INVARIANT
RULE_ID: TOPOLOGY_NOT_EXECUTION_MECHANISM
APPLIES_TO:
- SYSTEM_SYNCHRONIZATION_TOPOLOGY
- PROPAGATION_TOPOLOGY
STATEMENT: Topology relationships define bounded operational dependency behavior, not execution engines, scheduling systems, transport mechanisms, runtime infrastructure, or processing implementations.
RATIONALE: Operational topology and implementation mechanics are separate architecture concerns.
ENFORCEMENT: Future implementation source must not treat topology doctrine as execution architecture approval.

---

SECTION_ID: CORE_TOPOLOGY_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- SYSTEM_SYNCHRONIZATION_TOPOLOGY
- PROPAGATION_TOPOLOGY
- RECALCULATION_DOMAIN_TOPOLOGY

TOPOLOGY_DEF:
SYNCHRONIZATION_DOMAIN = The bounded operational scope whose consumers participate in a shared synchronization relationship for a defined authoritative source or derivative scope.

TOPOLOGY_DEF:
PROPAGATION_DOMAIN = The bounded downstream topology scope eligible to receive propagated runtime changes from a triggering authoritative mutation.

TOPOLOGY_DEF:
RECALCULATION_DOMAIN = The bounded topology scope whose derivative state may require recalculation after authoritative mutation or invalidation.

TOPOLOGY_DEF:
DERIVED_STATE = Runtime state computed from one or more authoritative or derivative upstream sources.

TOPOLOGY_DEF:
AUTHORITATIVE_MUTATION = A workflow-approved official runtime change originating from an authoritative source boundary.

TOPOLOGY_DEF:
DEPENDENCY_TRIGGER = A topology-defined relationship event causing downstream propagation, invalidation, synchronization, or recalculation consideration.

TOPOLOGY_DEF:
INVALIDATION_TRIGGER = A topology-defined relationship event causing previously trusted downstream derivative state to lose operational trust validity.

TOPOLOGY_DEF:
SYNCHRONIZATION_BLAST_RADIUS = The maximum bounded topology scope eligible for synchronization impact from a triggering authoritative mutation.

TOPOLOGY_DEF:
TOPOLOGY_SCOPED_RECALCULATION = Recalculation behavior restricted to topology-relevant downstream dependency scopes rather than unrestricted global recomputation.

TOPOLOGY_DEF:
PROPAGATION_CONTAINMENT = The bounded limitation of downstream synchronization, recalculation, invalidation, or refresh obligations to topology-relevant scopes.

TOPOLOGY_DEF:
REFRESH_ORCHESTRATION = The topology-defined relationship behavior governing downstream refresh eligibility after authoritative mutation without granting authority to refresh behavior itself.

TOPOLOGY_DEF:
SYNCHRONIZATION_ISOLATION = The bounded separation preventing unrelated topology domains from inheriting synchronization obligations unnecessarily.

TOPOLOGY_DEF:
AUTHORITATIVE_DERIVATIVE_CHAIN = A topology-defined dependency hierarchy where derivative state depends on upstream authoritative or derivative sources through explicit dependency relationships.

TOPOLOGY_DEF:
SHARED_SYNCHRONIZED_OUTPUT = A synchronized operational output consumed outside the initiating workflow context.

TOPOLOGY_DEF:
DOWNSTREAM_CONSUMER = A runtime participant, derivative scope, payload, workflow, synchronized output, export, cache, summary, or operational view that consumes upstream authoritative or derivative state through a topology-defined dependency relationship.

---