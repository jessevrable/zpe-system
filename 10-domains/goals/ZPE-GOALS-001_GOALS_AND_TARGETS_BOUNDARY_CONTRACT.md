DOC_ID: ZPE-GOALS-001
DOC_TITLE: Goals and Targets Boundary Contract
DOC_TYPE: CONTRACT
STATUS: DRAFT
VERSION: 0.1
CREATED_DATE: 2026-05-21
LAST_UPDATED: 2026-05-21
LAST_APPROVED: NONE
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOALS_AND_TARGETS_BOUNDARY
- OFFICIAL_GOAL_BOUNDARY
- BASELINE_GOAL_BOUNDARY
- PERIOD_GOAL_BOUNDARY
- GOAL_TARGET_VALUE_BOUNDARY
- GOAL_SCOPE_AND_RESOLUTION
- PYRAMID_DAILY_GOAL_BOUNDARY
- AGENCY_GOAL_BOUNDARY
- PLANNING_TARGET_BOUNDARY
- GOAL_CONSUMPTION_BOUNDARY

OWNS:
- GOALS_AND_TARGETS_PURPOSE
- GOAL_PRIMITIVE_DEFINITIONS
- OFFICIAL_GOAL_RULES
- BASELINE_GOAL_RULES
- PERIOD_GOAL_RULES
- GOAL_RESOLUTION_RULES
- PYRAMID_DAILY_GOAL_RULES
- ELIGIBLE_PYRAMID_DAY_RULES
- WEIGHTED_WORKDAY_RULES
- GOAL_AUTHORITY_BUSINESS_RULES
- GOAL_METRIC_COVERAGE_RULES
- PLANNING_TARGET_BOUNDARY_RULES
- GOAL_CONSUMPTION_RULES
- GOAL_AUDIT_HISTORY_RULES
- GOAL_NON_OWNERSHIP_RULES
- GOAL_DRIFT_PREVENTION_RULES

DOES_NOT_OWN:
- FORMULA_DEFINITIONS
- PACE_FORMULAS
- PROJECTION_FORMULAS
- WHAT_IT_TAKES_FORMULAS
- WHAT_IF_PROJECTION_MATH
- SCORING_RULES
- LEADERBOARD_RANKING_RULES
- COMPETITION_RULES
- BADGE_RULES
- COMPENSATION_RULES
- PAY_PLAN_RULES
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
- UI_LAYOUT
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- SECURITY_RULES_IMPLEMENTATION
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
- ZPE-GOALS-000
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-ACTIVITY-002
- ZPE-OUTPUT-001
- ZPE-TRUTH-001
- ZPE-COMP-001
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003

RELATED_DOCS:
- README.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/truth/ZPE-TRUTH-001_OPERATIONAL_TRUTH_AND_FRESHNESS_SEMANTICS_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GOALS
- TARGETS
- BASELINE_GOALS
- PERIOD_GOALS
- PYRAMID_GOALS
- PLANNING_TARGETS
- GOAL_RESOLUTION
- SKELETON_CHECKPOINT

---

SECTION_ID: SKELETON_CHECKPOINT_NOTICE
SECTION_TYPE: STATUS
SECTION_SCOPE:
- SOURCE_DOCUMENT_CREATION

STATEMENT:
This file is a skeleton checkpoint for review before full goals-and-targets source creation.

DOCTRINE:
This DRAFT document does not create ACTIVE controlling goals doctrine.

---

SECTION_ID: GOALS_AND_TARGETS_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- GOALS_AND_TARGETS_BOUNDARY

STATEMENT:
ZPE-GOALS-001 is intended to define official goals, baseline goals, period goals, goal target values, pyramid daily goals, goal resolution, planning-target boundaries, and goal consumption eligibility before implementation work begins.

---

SECTION_ID: GOAL_PRIMITIVE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- GOAL_PRIMITIVE_DEFINITIONS

PLANNED_DEFINITIONS:
- GOAL
- GOAL_TARGET_VALUE
- BASELINE_GOAL
- PERIOD_GOAL
- PERIOD_OVERRIDE
- PLANNING_TARGET
- WHAT_IF_SCENARIO
- PYRAMID_DAILY_GOAL
- PYRAMID_HIT
- ELIGIBLE_PYRAMID_DAY
- WEIGHTED_WORKDAY
- UNRESOLVED_GOAL
- ZERO_VALUE_GOAL

---

SECTION_ID: BASELINE_AND_PERIOD_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BASELINE_GOAL_BOUNDARY
- PERIOD_GOAL_BOUNDARY
- GOAL_RESOLUTION

PLANNED_RULE:
Baseline goals define default expectations.

PLANNED_RULE:
Period goals define official targets for a specific period.

PLANNED_RULE:
Period-specific overrides change only that period and do not mutate baseline goals or future periods.

PLANNED_RULE:
The latest period goal value controls calculations for that period while prior values remain audit history only.

---

SECTION_ID: GOAL_RESOLUTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_SCOPE_AND_RESOLUTION

REP_MONTHLY_GOAL_RESOLUTION:
1. Rep period override.
2. Rep baseline goal.
3. Performance-role baseline goal.
4. Unresolved goal state.

PYRAMID_DAILY_GOAL_RESOLUTION:
1. Rep period pyramid override.
2. Rep baseline pyramid override.
3. Performance-role pyramid baseline.
4. Unresolved pyramid goal state.

AGENCY_MONTHLY_GOAL_RESOLUTION:
1. Agency period override.
2. Agency baseline goal.
3. Unresolved agency goal state.

PLANNED_RULE:
Agency goals must never default to or derive from the sum of rep goals.

PLANNED_RULE:
Unresolved goals may fall through to lower-priority defaults, but intentionally zero-valued goals are resolved values and must not fall through.

---

SECTION_ID: PYRAMID_DAILY_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PYRAMID_DAILY_GOAL_BOUNDARY

PLANNED_RULE:
Pyramid goals are official role-based daily operating goals.

PLANNED_RULE:
Pyramid goals are defined by performance role, not app access role.

PLANNED_RULE:
A pyramid hit is a derived daily state when a rep satisfies at least one eligible pyramid item on an eligible pyramid day.

PLANNED_RULE:
Half days remain fully pyramid-eligible and do not reduce pyramid item target values.

---

SECTION_ID: ELIGIBLE_DAYS_AND_WEIGHTED_WORKDAYS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ELIGIBLE_PYRAMID_DAY_RULES
- WEIGHTED_WORKDAY_RULES

PLANNED_RULE:
Standard Monday-Friday workdays are eligible by default.

PLANNED_RULE:
Weekends, agency holidays, and OOO days are not pyramid-eligible by default and must not break pyramid streaks.

PLANNED_RULE:
OOO is a self-declared ZPE non-working-day marker for goal, pyramid, and projection calculations, not HR approval or attendance tracking.

PLANNED_RULE:
Weighted workdays use 1.0 for full workday, 0.5 for half day, and 0.0 for OOO, holiday, and default non-working weekend days.

PLANNED_RULE:
Weighted workdays adjust calculation denominators only and do not mutate official goal target values.

---

SECTION_ID: GOAL_AUTHORITY_BUSINESS_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_AUTHORITY_BUSINESS_RULES

PLANNED_RULE:
Reps cannot change official goals.

PLANNED_RULE:
Reps can change private planning targets only.

PLANNED_RULE:
Managers can change baseline goals and period overrides for scoped reps only.

PLANNED_RULE:
Admins can change all rep, role, agency, and future team goals.

PLANNED_RULE:
Agency goals are admin-only.

ROUTING_NOTE:
Goal mutation authority may require future goal-specific authorization source or authorization-route updates before implementation.

---

SECTION_ID: GOAL_METRIC_COVERAGE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_METRIC_COVERAGE_RULES

CURRENT_OFFICIAL_GOAL_METRICS:
- REP_MONTHLY_GOAL: SOLD_ALLSTATE_ITEMS
- AGENCY_MONTHLY_GOAL: SOLD_ALLSTATE_ITEMS
- PYRAMID_DAILY_GOALS: CALLS
- PYRAMID_DAILY_GOALS: POLICY_QUOTES
- PYRAMID_DAILY_GOALS: SOLD_POLICIES
- PYRAMID_DAILY_GOALS: TALK_TIME_MINUTES

PLANNED_RULE:
Other tracked metrics do not become official goal-bearing metrics unless future source explicitly adds them.

---

SECTION_ID: PLANNING_TARGET_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PLANNING_TARGET_BOUNDARY

PLANNED_RULE:
Planning targets and what-if scenarios are private, user-controlled, non-official, and period-scoped by default.

PLANNED_RULE:
Planning targets may default from official period goals and reset when a new period begins.

PLANNED_RULE:
What-if scenarios may adjust one planning input metric at a time.

PLANNED_RULE:
What-if scenarios recalculate projections, gaps, needed values, and scenario outputs, not official goals.

PLANNED_RULE:
Detailed what-if behavior requires future goals-side source, and projection math requires computation-owned source.

---

SECTION_ID: GOAL_CONSUMPTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_CONSUMPTION_BOUNDARY

PLANNED_RULE:
Official goals may be consumed by authorized operational outputs, dashboards, reports, exports, computation, and future overlays according to each consuming source's rules.

PLANNED_RULE:
Planning targets must not feed shared outputs, manager views, reports, exports, competitions, compensation, or official operational interpretation by default.

---

SECTION_ID: GOAL_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_NON_OWNERSHIP_RULES

NON_OWNERSHIP_RULE:
This document will not define formulas, projection math, scoring, compensation, competition behavior, schema, or implementation.

---

SECTION_ID: GOAL_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_DRIFT_PREVENTION_RULES

PLANNED_DRIFT_RULE:
Planning targets must not become official goals.

PLANNED_DRIFT_RULE:
Agency goals must not derive from rep goal sums.

PLANNED_DRIFT_RULE:
Rep period overrides must not mutate rep baseline goals or future periods.

PLANNED_DRIFT_RULE:
Unresolved goals must not be treated as intentionally zero-valued goals.

PLANNED_DRIFT_RULE:
Performance roles must not be confused with app access roles.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOALS_AND_TARGETS_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: DRAFT_GOALS_CONTRACT_NOT_CURRENT_TRUTH
APPLIES_TO:
- GOALS_AND_TARGETS_BOUNDARY
STATEMENT: This DRAFT skeleton must not be treated as current controlling goals doctrine.
RATIONALE: Skeleton source supports alignment before full source generation and routing.
ENFORCEMENT: Promote to ACTIVE only after full source creation, verification, and required routing updates.