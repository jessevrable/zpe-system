DOC_ID: ZPE-TIME-001
DOC_TITLE: Operational Calendar, Period, and Workday Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-06-03
LAST_UPDATED: 2026-10-28
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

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

OWNS:
- OPERATIONAL_DATE_AND_DAY_BOUNDARY
- AGENCY_WORKDAY_CLASSIFICATION
- HOLIDAY_AND_NON_WORKING_DAY_CLASSIFICATION
- DAILY_WEEKLY_MONTHLY_PERIOD_KEY_BOUNDARY
- CLOSE_WINDOW_TEMPORAL_BOUNDARY
- LATE_ENTRY_WINDOW_TEMPORAL_BOUNDARY
- RESET_BOUNDARY_SEMANTICS
- OOO_MARKER_SEMANTICS
- WORKDAY_STATE_SEMANTICS
- TEMPORAL_HANDOFF_TO_CONSUMER_DOMAINS

DOES_NOT_OWN:
- FORMULAS
- AGGREGATION_MATH
- GOAL_VALUES
- GOAL_SCORING
- GOAL_SPECIFIC_INTERPRETATION
- WEIGHTED_WORKDAY_USE_IN_GOALS_OR_PROJECTIONS
- ELIGIBLE_PYRAMID_DAY_LOGIC
- PERIOD_GOAL_BEHAVIOR
- WHAT_IT_TAKES_INTERPRETATION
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
- ZPE-TIME-000
- ZPE-REGISTRY-1
- ZPE-REGISTRY-3
- ZPE-REGISTRY-4
- ZPE-GRAPH-002
- ZPE-ACTIVITY-001
- ZPE-GOALS-001

RELATED_DOCS:
- 10-domains/time/ZPE-TIME-000_TIME_DOMAIN_SOURCE_INDEX.md
- 10-domains/time/ZPE-TIME-002_CENTRAL_AGENCY_CALENDAR_AMENDMENT.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087

TAGS:
- TIME_DOMAIN
- CALENDAR
- WORKDAY
- HOLIDAY
- PERIOD_KEY
- CLOSE_WINDOW
- LATE_ENTRY_WINDOW
- RESET_BOUNDARY
- OOO
- TEMPORAL_HANDOFF

---

SECTION_ID: OPERATIONAL_CALENDAR_PERIOD_WORKDAY_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- OPERATIONAL_CALENDAR_PRIMITIVES
- PERIOD_AND_WORKDAY_BOUNDARY

STATEMENT:
ZPE-TIME-001 defines the underlying operational calendar, period-key, agency workday, holiday/non-working-day, close-window, late-entry-window, reset-boundary, OOO marker, workday-state, and temporal handoff primitives consumed by activity, goals, truth, synchronization, computation, output, authorization, and lifecycle source.

GOALS:
- DEFINE_OPERATIONAL_CALENDAR_PRIMITIVES
- DEFINE_AGENCY_WORKDAY_CALENDAR_SEMANTICS
- DEFINE_HOLIDAY_AND_NON_WORKING_DAY_CLASSIFICATION
- DEFINE_DAILY_WEEKLY_MONTHLY_PERIOD_KEY_SEMANTICS
- DEFINE_CLOSE_WINDOW_TEMPORAL_BOUNDARIES
- DEFINE_LATE_ENTRY_WINDOW_TEMPORAL_BOUNDARIES
- DEFINE_RESET_BOUNDARY_SEMANTICS
- DEFINE_OOO_MARKER_AND_WORKDAY_STATE_SEMANTICS
- DEFINE_TEMPORAL_HANDOFF_BOUNDARIES
- PRESERVE_CONSUMER_DOMAIN_AUTHORITY

NON_GOALS:
- DEFINE_FORMULAS_OR_AGGREGATION_MATH
- DEFINE_GOAL_VALUES_GOAL_SCORING_OR_GOAL_SPECIFIC_INTERPRETATION
- DEFINE_ACTIVITY_ENTRY_OR_CORRECTION_WORKFLOW
- DEFINE_AUTHORIZATION_OR_ROLE_PERMISSIONS
- DEFINE_TRUTH_FRESHNESS_OFFICIALITY_OR_INVALIDATION_SEMANTICS
- DEFINE_LIFECYCLE_OR_REP_STATUS
- DEFINE_HR_PTO_PAYROLL_OR_ATTENDANCE_APPROVAL
- DEFINE_SCHEMA_OR_IMPLEMENTATION
- DEFINE_COMPETITION_OR_COMPENSATION_LOGIC

DOCTRINE:
Time source owns temporal primitives and temporal boundaries. Consumer domains own what those primitives mean inside their own authority lanes.

DOCTRINE:
Goals source remains owner for goal-specific interpretation, weighted workday use in goals/projections, eligible pyramid day logic, period-goal behavior, projection reset behavior, and what-it-takes interpretation.

DOCTRINE:
Time source does not authorize actions, define roles, approve workflow execution, establish officiality, define formulas, or create implementation requirements.

COMPLEXITY_PRESSURE_NOTE:
This contract is intentionally a temporal handoff hub, but only the time index, routing indexes, dependency map, activity boundary, and goals boundary are top-level metadata relationships. Truth, synchronization, computation, output, authorization, lifecycle, exception, compensation, competition, schema, and implementation concerns are consumer handoffs in the body rather than direct metadata dependencies.

---

SECTION_ID: OPERATIONAL_CALENDAR_PRIMITIVES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OPERATIONAL_CALENDAR_PRIMITIVES
- AGENCY_CALENDAR_BOUNDARY

TERM:
TERM_ID: OPERATIONAL_DATE
DEFINITION: A calendar date used by ZPE for activity, goals, output grouping, temporal eligibility, and reconstruction.
BOUNDARY: Operational dates are temporal primitives only; they do not by themselves determine authorization, officiality, activity validity, goal interpretation, or calculation output.

TERM:
TERM_ID: OPERATIONAL_DAY
DEFINITION: The ZPE interpretation of one operational date within the agency calendar.
BOUNDARY: Operational day semantics route to this source before consumer-domain interpretation.

TERM:
TERM_ID: AGENCY_CALENDAR
DEFINITION: The ZPE calendar context used to classify operational days, workdays, holidays, non-working days, OOO markers, period keys, close windows, late-entry windows, and reset boundaries.
BOUNDARY: Agency calendar semantics do not define HR, PTO, payroll, attendance approval, or implementation storage.

TERM:
TERM_ID: TEMPORAL_HANDOFF
DEFINITION: The point at which a time primitive is passed to another source family for domain-specific interpretation.
BOUNDARY: Temporal handoff does not transfer ownership of the primitive; it identifies which consumer source must be read next.

FINAL_RULE:
All ZPE source interpretation that depends on dates, periods, workdays, holidays, OOO markers, close windows, late-entry windows, reset boundaries, or temporal handoffs must read this source before applying consumer-domain behavior.

RULE_TYPE: CONTRACT
RULE_ID: AGENCY_CALENDAR_USES_CENTRAL_TIME
APPLIES_TO:
- OPERATIONAL_DATE_AND_DAY_BOUNDARY
- DAILY_WEEKLY_MONTHLY_PERIOD_KEY_BOUNDARY
- TEMPORAL_HANDOFF_BOUNDARIES
STATEMENT: The agency calendar uses America/Chicago Central Time, including its daylight-saving transitions. An operational date and the current day, week, and month are interpreted in this agency calendar, not in the server host timezone, browser device timezone, or a fixed UTC offset.
RATIONALE: One agency calendar must determine temporal eligibility and period grouping across consumer surfaces.
ENFORCEMENT: Consumers resolve the same instant to the same agency operational date before applying their own date, period, or window rules. Calendar interpretation does not reinterpret existing effective-date keys or history, change UTC audit instants, alter edit-window length, or grant action authority.

INTEGRATION_TRACE:
INTEGRATED_SOURCE_DOC_ID: ZPE-TIME-002
INTEGRATED_SOURCE_PATH: 10-domains/time/ZPE-TIME-002_CENTRAL_AGENCY_CALENDAR_AMENDMENT.md
ACCEPTING_DOC_ID: ZPE-TIME-001
ACCEPTING_SOURCE_PATH: 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
INTEGRATED_SCOPE: OPERATIONAL_CALENDAR_PRIMITIVES / AGENCY_CALENDAR_USES_CENTRAL_TIME
INTEGRATED_DATE: 2026-10-14
CURRENT_TRUTH_LOCATION: ZPE-TIME-001 / OPERATIONAL_CALENDAR_PRIMITIVES / AGENCY_CALENDAR_USES_CENTRAL_TIME

---

SECTION_ID: AGENCY_WORKDAY_AND_NON_WORKING_DAY_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_WORKDAY_CALENDAR_SEMANTICS
- HOLIDAY_AND_NON_WORKING_DAY_CLASSIFICATION
- OOO_MARKER_AND_WORKDAY_STATE_SEMANTICS

TERM:
TERM_ID: AGENCY_WORKDAY
DEFINITION: An operational day classified as a ZPE agency workday for source-boundary interpretation.
BOUNDARY: Agency workday classification identifies temporal eligibility context only; it does not define goal denominator math, compensation, payroll, attendance, permissions, or implementation.

TERM:
TERM_ID: NON_WORKING_DAY
DEFINITION: An operational day classified as not an agency workday for ZPE temporal interpretation.
BOUNDARY: Non-working-day classification may be consumed by goals, activity, output, synchronization, computation, or authorization source but does not itself define their behavior.

TERM:
TERM_ID: AGENCY_HOLIDAY
DEFINITION: A non-working-day classification representing an agency-recognized holiday for ZPE operational calendar interpretation.
BOUNDARY: Holiday classification does not define HR policy, payroll policy, PTO policy, attendance approval, or compensation treatment.

TERM:
TERM_ID: OOO_MARKER
DEFINITION: A ZPE temporal marker indicating that a person or work context is out of office for an operational day or period of operational days.
BOUNDARY: OOO marker semantics define temporal classification only. OOO action authority routes to authorization source. OOO calculation interpretation routes to goals, computation, or output source as applicable. OOO does not define HR, PTO, payroll, attendance approval, or manager approval policy.

TERM:
TERM_ID: WORKDAY_STATE
DEFINITION: The temporal state assigned to an operational day for ZPE interpretation, such as workday, non-working day, holiday, or OOO-affected day.
BOUNDARY: Workday state is a calendar primitive and must not be confused with activity state, truth state, lifecycle status, authorization state, or implementation state.

RULE:
Absent a future ACTIVE source amendment, weekdays Monday through Friday are default agency workdays unless classified as holidays, OOO-affected days, or other non-working days by active source.

RULE:
Absent a future ACTIVE source amendment, Saturday and Sunday are default non-working days.

RULE:
Holiday and OOO classifications may alter workday-state interpretation, but they do not define formulas, action authority, goal values, or official output state.

SCOPED_AMENDMENT:
For the bounded official projection calendar, B087_GOAL_AND_POSITION_AMENDMENT controls the Monday-Friday default minus active agency holidays and the explicit Rep-specific added-date exception. A Rep's selection never reclassifies the agency calendar. Read that section for projection-date inclusion; OOO, half-day and eligible-pyramid interpretation remain outside this exception.

---

SECTION_ID: PERIOD_KEY_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DAILY_WEEKLY_MONTHLY_PERIOD_KEY_BOUNDARY
- PERIOD_GROUPING_SEMANTICS

TERM:
TERM_ID: PERIOD_KEY
DEFINITION: A stable temporal identifier used to group operational dates into a daily, weekly, monthly, or future approved period scope.
BOUNDARY: Period keys define grouping identity only; they do not define aggregation math, goal scoring, visibility, officiality, schema, or implementation.

TERM:
TERM_ID: DAILY_PERIOD_KEY
DEFINITION: A period key representing one operational date.
BOUNDARY: Daily period keys route temporal grouping to time source and consumer behavior to the relevant domain.

TERM:
TERM_ID: WEEKLY_PERIOD_KEY
DEFINITION: A period key representing one operational week.
BOUNDARY: Weekly period keys identify a week only and do not define goal progress, output ranking, aggregation math, or competition scoring.

TERM:
TERM_ID: MONTHLY_PERIOD_KEY
DEFINITION: A period key representing one operational month.
BOUNDARY: Monthly period keys identify a month only and do not define period-goal behavior, projection reset behavior, what-it-takes interpretation, or month-end output behavior.

RULE:
Absent a future ACTIVE source amendment, weekly period keys use a Monday-through-Sunday operational week.

RULE:
Absent a future ACTIVE source amendment, monthly period keys use the calendar month containing the operational date.

RULE:
Consumers must not infer formula, score, target, output, competition, or compensation behavior from period-key existence.

---

SECTION_ID: CLOSE_LATE_ENTRY_AND_RESET_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CLOSE_WINDOW_TEMPORAL_BOUNDARY
- LATE_ENTRY_WINDOW_TEMPORAL_BOUNDARY
- RESET_BOUNDARY_SEMANTICS

TERM:
TERM_ID: CLOSE_WINDOW
DEFINITION: The temporal boundary after which an operational date, period, or window is considered closed for normal entry or change interpretation.
BOUNDARY: Close-window semantics define time boundary only. Entering after close, reopening a closed date or period, and changing closed-state consequences route to activity, authorization, truth, or exception source as applicable.

TERM:
TERM_ID: LATE_ENTRY_WINDOW
DEFINITION: The temporal boundary that identifies an entry, edit, or action as late relative to the operational date or period it affects.
BOUNDARY: Late-entry-window semantics define temporal classification only. Late-entry workflow, permission, exception, truth, and output effects route to their owning source.

TERM:
TERM_ID: RESET_BOUNDARY
DEFINITION: The temporal boundary at which period-scoped state interpretation starts over for the next applicable period.
BOUNDARY: Reset-boundary semantics define temporal transition only. Projection reset behavior, goal-period behavior, activity state handling, output refresh, and recalculation behavior route to their owning source.

RULE:
Close-window, late-entry-window, and reset-boundary interpretation must be read before consumer-domain consequences are determined.

RULE:
Temporal boundary existence is not permission to mutate, reopen, override, publish, recalculate, or implement anything.

---

SECTION_ID: TEMPORAL_HANDOFF_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TEMPORAL_HANDOFF_TO_CONSUMER_DOMAINS
- SOURCE_OWNERSHIP_BOUNDARY

HANDOFF_RULE:
Activity source consumes time primitives for effective-date interpretation, workday-state context, close-window context, late-entry classification, and reset-boundary context; activity source owns activity entry/edit workflow, official completion, correction, supersession, audit, trace, and activity state behavior.

HANDOFF_RULE:
Goals source consumes time primitives for period keys, agency workdays, holidays/non-working days, OOO markers, reset boundaries, and temporal handoffs; goals source owns goal-specific interpretation, weighted workday use in goals/projections, eligible pyramid day logic, period-goal behavior, projection reset behavior, and what-it-takes interpretation.

HANDOFF_RULE:
Authorization source consumes time primitives when actions affect temporal markers, close windows, late-entry windows, reset boundaries, calendar configuration, or OOO/workday-state changes; authorization source owns who can see, mark, mutate, approve, reopen, override, or execute controlled actions.

HANDOFF_RULE:
Truth source consumes time primitives when officiality, freshness, trust, validity, invalidation, replacement, restoration, retirement, or survivability depends on temporal context; truth source owns those semantics.

HANDOFF_RULE:
Synchronization and computation source consume time primitives when propagation, refresh, recalculation, derived state, aggregation, or reconstruction depends on temporal context; synchronization and computation source own topology and computational authority.

HANDOFF_RULE:
Output source consumes time primitives when dashboards, shared outputs, reports, exports, leaderboards, or visible summaries depend on temporal grouping or workday-state context; output source owns output consumption and visibility boundaries.

HANDOFF_RULE:
Lifecycle source consumes time primitives only when roster/rep status and time interpretation must be compared; lifecycle source owns roster/rep status and time source owns calendar/workday primitives.

SCOPED_HANDOFF:
B087_GOAL_AND_POSITION_AMENDMENT owns the bounded official projection-calendar interpretation and its separation from Activity actuals. B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY owns the existing-permission read and calendar SET/REMOVE exception, including distinct calendar version, audit and idempotency state. These handoffs create no Activity row and do not change Activity correction/history, OOO, pyramid or private-planning authority.

PROPOSED_STATS_AVAILABILITY_HANDOFF:
Read the proposed B060 calculated Stats candidate and B087 availability extension for durable per-Rep date availability, scoped action authority and limited consumers; COMP-002 owns formulas and GOALS-001 owns full/half/OOO and the expressly proposed working-hours/8 capacity weights. This extension does not change agency holiday classification, automatically add a Rep working date or alter Activity truth. The eight-hour baseline is explicit owner direction, not a universal work schedule inferred by Time source. Existing historical pyramid and unlisted calendar consumers remain unchanged. Adoption and runtime invocation remain separate.

---

SECTION_ID: TIME_SOURCE_OVERLAP_PREVENTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OVERLAP_PREVENTION
- NON_GOALS

ANTI_PATTERN:
Do not duplicate ZPE-GOALS-001 by defining goal-specific weighted workday, eligible pyramid day, period-goal, projection reset, planning target, or what-it-takes behavior in time source.

ANTI_PATTERN:
Do not define formulas, pace math, projection math, close-ratio math, aggregation math, compensation payout logic, competition scoring, or business metric catalog semantics in time source.

ANTI_PATTERN:
Do not define activity entry workflow, correction workflow, authorization, truth, lifecycle/rep status, HR/PTO/payroll/attendance approval, schema, UI, frontend, backend, runtime, deployment, security, route guard, competition, or compensation implementation behavior in time source.

ANTI_PATTERN:
Do not infer a permission, action approval, official state, fresh state, valid state, invalidated state, recalculation outcome, output eligibility, goal status, or compensation outcome from a time primitive alone.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- TIME_DOMAIN_SOURCE
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The source defines operational calendar primitives without defining implementation.
- The source defines agency workday, holiday/non-working-day, OOO marker, and workday-state semantics without defining HR/PTO/payroll/attendance approval.
- The source defines daily, weekly, and monthly period-key semantics without defining aggregation math, goal scoring, competition scoring, compensation, or output behavior.
- The source defines close-window, late-entry-window, and reset-boundary semantics without defining action authority, activity workflow, truth semantics, or implementation.
- The source preserves ZPE-GOALS-001 ownership for goal-specific interpretation.
- The source routes consumer-domain consequences to activity, goals, authorization, truth, synchronization, computation, output, lifecycle, exception, compensation, competition, schema, or implementation source as applicable.

FINAL_INVARIANT:
Time source owns the calendar, period, workday, OOO marker, close-window, late-entry-window, reset-boundary, and temporal handoff primitives; consumer domains own what those primitives do inside their own authority lanes.
