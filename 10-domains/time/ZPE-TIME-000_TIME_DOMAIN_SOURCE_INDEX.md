DOC_ID: ZPE-TIME-000
DOC_TITLE: Time Domain Source Index
DOC_TYPE: REGISTRY
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-06-03
LAST_UPDATED: 2026-10-14
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- TIME_DOMAIN_SOURCE_INDEX
- TIME_SOURCE_FAMILY_ROUTING
- OPERATIONAL_CALENDAR_SOURCE_DISCOVERY
- PERIOD_AND_WORKDAY_SOURCE_DISCOVERY

OWNS:
- TIME_DOMAIN_SOURCE_FAMILY_INDEX
- TIME_DOMAIN_DOC_ID_NUMBERING
- TIME_DOMAIN_SOURCE_DISCOVERY
- TIME_DOMAIN_ROUTE_BOUNDARY
- TIME_DOMAIN_CONTRACT_LIST
- TIME_DOMAIN_INDEX_MAINTENANCE

DOES_NOT_OWN:
- OPERATIONAL_CALENDAR_BEHAVIOR_DETAILS
- PERIOD_KEY_BEHAVIOR_DETAILS
- WORKDAY_STATE_BEHAVIOR_DETAILS
- FORMULAS
- AGGREGATION_MATH
- GOAL_VALUES
- GOAL_SCORING
- ACTIVITY_ENTRY_WORKFLOW
- CORRECTION_WORKFLOW
- AUTHORIZATION_OR_ROLE_PERMISSIONS
- TRUTH_FRESHNESS_OFFICIALITY_INVALIDATION_SEMANTICS
- LIFECYCLE_OR_REP_STATUS
- HR_PTO_PAYROLL_ATTENDANCE_APPROVAL
- SCHEMA
- UI_FRONTEND_BACKEND_RUNTIME_DEPLOYMENT_SECURITY_OR_ROUTE_GUARD_IMPLEMENTATION
- COMPETITION_OR_COMPENSATION_LOGIC

DEPENDS_ON:
- ZPE-DOMAINS-000
- ZPE-REGISTRY-1
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-REGISTRY-5
- ZPE-GRAPH-002

RELATED_DOCS:
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-002_CENTRAL_AGENCY_CALENDAR_AMENDMENT.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- TIME_DOMAIN
- DOMAIN_SOURCE_INDEX
- CALENDAR
- WORKDAY
- PERIOD_KEY
- OOO
- SOURCE_ROUTING

---

SECTION_ID: TIME_DOMAIN_SOURCE_INDEX_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- TIME_DOMAIN_SOURCE_INDEX
- TIME_SOURCE_FAMILY_ROUTING

STATEMENT:
ZPE-TIME-000 is the source index for the time domain. It routes discovery for operational calendar primitives, agency workday semantics, non-working-day classification, period-key semantics, close windows, late-entry windows, reset boundaries, OOO marker/workday-state semantics, and temporal handoff boundaries.

GOALS:
- ROUTE_TIME_DOMAIN_SOURCE
- PRESERVE_TIME_DOMAIN_DOC_ID_NUMBERING
- IDENTIFY_CURRENT_TIME_DOMAIN_CONTRACTS
- SEPARATE_TIME_PRIMITIVES_FROM_GOALS_ACTIVITY_AUTHORIZATION_TRUTH_AND_IMPLEMENTATION
- SUPPORT_RETRIEVAL_FIRST_TIME_SOURCE_DISCOVERY

NON_GOALS:
- DEFINE_OPERATIONAL_CALENDAR_BEHAVIOR_DETAILS
- DEFINE_GOAL_SPECIFIC_PERIOD_INTERPRETATION
- DEFINE_ACTIVITY_ENTRY_OR_CORRECTION_WORKFLOW
- DEFINE_AUTHORIZATION_OR_ROLE_PERMISSIONS
- DEFINE_TRUTH_OR_INVALIDATION_SEMANTICS
- DEFINE_SCHEMA_OR_IMPLEMENTATION

DOCTRINE:
Use this index before reading or creating time-domain source.

DOCTRINE:
Use ZPE-TIME-001 for operational calendar, workday, period-key, close-window, late-entry-window, reset-boundary, OOO marker, workday-state, and temporal handoff boundary interpretation.

DOCTRINE:
Use the adjacent owning source when a time primitive is consumed by goals, activity, authorization, truth, synchronization, computation, output, lifecycle, exception, compensation, competition, or implementation concerns.

---

SECTION_ID: CURRENT_TIME_DOMAIN_SOURCE
SECTION_TYPE: REGISTRY
SECTION_SCOPE:
- TIME_DOMAIN_SOURCE_DISCOVERY
- CURRENT_TIME_SOURCE

SOURCE_ENTRY:
SOURCE_DOC_ID: ZPE-TIME-001
SOURCE_DOC_TITLE: Operational Calendar, Period, and Workday Boundary Contract
SOURCE_DOC_TYPE: CONTRACT
SOURCE_STATUS: ACTIVE
CURRENT_PATH: 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
PRIMARY_SCOPE:
- OPERATIONAL_CALENDAR_PRIMITIVES
- AGENCY_WORKDAY_CALENDAR_SEMANTICS
- HOLIDAY_AND_NON_WORKING_DAY_CLASSIFICATION
- PERIOD_KEY_SEMANTICS
- CLOSE_WINDOW_BOUNDARIES
- LATE_ENTRY_WINDOW_BOUNDARIES
- RESET_BOUNDARY_SEMANTICS
- OOO_MARKER_AND_WORKDAY_STATE_SEMANTICS
- TEMPORAL_HANDOFF_BOUNDARIES
READ_WHEN:
- Questions mention operational dates, agency workdays, holidays, non-working days, OOO markers, workday states, daily period keys, weekly period keys, monthly period keys, close windows, late-entry windows, reset boundaries, or temporal handoffs.
- Activity, goals, truth, synchronization, computation, output, authorization, or lifecycle source needs the underlying temporal primitive before applying its own authority lane.
BOUNDARY:
- Owns time/calendar/workday primitives and temporal handoff boundaries only.
- Does not own formulas, goal interpretation, activity workflow, permissions, truth semantics, lifecycle/rep status, HR/PTO/payroll/attendance approval, schema, implementation, competition, or compensation behavior.

---

SECTION_ID: TIME_DOMAIN_NUMBERING_CONTROL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DOC_ID_NUMBERING
- SOURCE_CREATION_CONTROL

NUMBERING_RULE:
ZPE-TIME-000 is reserved for the time domain index.

NUMBERING_RULE:
ZPE-TIME-001 is reserved for the operational calendar, period, and workday boundary contract.

NUMBERING_RULE:
ZPE-TIME-002 records the integrated Central agency calendar amendment. It is non-controlling trace; ZPE-TIME-001 carries the calendar rule.

NUMBERING_RULE:
Future time-domain contracts must use the next unassigned ZPE-TIME numeric identifier and must be added to this index before being treated as discoverable current source.

NEXT_AVAILABLE_DOC_ID:
- ZPE-TIME-003

---

SECTION_ID: TIME_DOMAIN_BOUNDARY_ROUTING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TIME_DOMAIN_ROUTE_BOUNDARY
- SOURCE_OWNERSHIP_BOUNDARY

ROUTING_RULE:
Route calendar primitives, agency workday semantics, holiday/non-working-day classification, period keys, close windows, late-entry windows, reset boundaries, OOO markers, workday states, and temporal handoff boundaries to ZPE-TIME-001.

ROUTING_RULE:
Route goal-specific interpretation, weighted workday use in goals/projections, eligible pyramid day logic, period-goal behavior, projection reset behavior, and what-it-takes interpretation to goals source after reading the time primitive.

ROUTING_RULE:
Route activity entry/edit workflow, correction workflow, official completion behavior, and activity trace behavior to activity source after reading any needed time primitive.

ROUTING_RULE:
Route action authority, role permission, visibility, mutation authority, and workflow execution authority to authorization source after reading any needed time primitive.

ROUTING_RULE:
Route truth, freshness, officiality, trust, authoritative-state lifecycle, invalidation, replacement, restoration, and retirement semantics to truth source after reading any needed time primitive.

ROUTING_RULE:
Route synchronization topology, propagation topology, recalculation topology, derived-state authority, aggregation authority, shared output consumption, lifecycle/rep status, exception governance, compensation, competition, schema, or implementation concerns to their owning source after reading any needed time primitive.

---

SECTION_ID: TIME_DOMAIN_INDEX_MAINTENANCE
SECTION_TYPE: GOVERNANCE
SECTION_SCOPE:
- TIME_DOMAIN_INDEX_MAINTENANCE
- RETRIEVAL_FIRST_DISCOVERY

MAINTENANCE_RULE:
When a time-domain source is created, superseded, relocated, or reclassified, update this index, ZPE-DOMAINS-000, ZPE-REGISTRY-1, behavior-topic routing if relevant, authority-lane routing if authority-bearing actions are affected, and ZPE-GRAPH-002.

MAINTENANCE_RULE:
Do not update domain-folder doctrine or retrieval doctrine merely because a time-domain folder exists; those doctrines require updates only when routing cannot be expressed through existing retrieval-first rules.

MAINTENANCE_RULE:
Do not use this index as approval for implementation planning or execution.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- TIME_DOMAIN_SOURCE_INDEX
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The index routes all current time-domain source documents.
- The index identifies ZPE-TIME-001 as the controlling source for operational calendar, period, workday, and temporal handoff boundaries.
- The index preserves goals, activity, authorization, truth, synchronization, computation, output, lifecycle, exception, compensation, competition, schema, and implementation ownership boundaries.
- The index does not define formulas, goal values, activity workflows, permissions, truth semantics, lifecycle status, HR/PTO/payroll/attendance approval, schema, frontend behavior, backend behavior, runtime behavior, deployment, security, route guards, competition, or compensation logic.

FINAL_INVARIANT:
Time-domain source discovery must start with ZPE-TIME-000 and must route binding temporal primitive interpretation to ZPE-TIME-001 before consumer-domain interpretation.
