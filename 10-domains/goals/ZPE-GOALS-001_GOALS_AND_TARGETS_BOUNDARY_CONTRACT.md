DOC_ID: ZPE-GOALS-001
DOC_TITLE: Goals and Targets Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.5
CREATED_DATE: 2026-05-21
LAST_UPDATED: 2026-10-29
LAST_APPROVED: PENDING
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
- WHAT_IF_SCENARIO_BOUNDARY
- GOAL_CONSUMPTION_BOUNDARY

OWNS:
- GOALS_AND_TARGETS_PURPOSE
- GOAL_PRIMITIVE_DEFINITIONS
- OFFICIAL_GOAL_RULES
- BASELINE_GOAL_RULES
- PERIOD_GOAL_RULES
- GOAL_TARGET_VALUE_RULES
- GOAL_SCOPE_RULES
- GOAL_RESOLUTION_RULES
- REP_MONTHLY_GOAL_RULES
- AGENCY_MONTHLY_GOAL_RULES
- PYRAMID_DAILY_GOAL_RULES
- ROLE_BASELINE_GOAL_RULES
- REP_OVERRIDE_RULES
- PERIOD_OVERRIDE_RULES
- ELIGIBLE_PYRAMID_DAY_RULES
- WEIGHTED_WORKDAY_RULES
- UNRESOLVED_VS_ZERO_GOAL_RULES
- GOAL_AUTHORITY_BUSINESS_RULES
- PLANNING_TARGET_BOUNDARY_RULES
- WHAT_IF_SCENARIO_BOUNDARY_RULES
- GOAL_CONSUMPTION_RULES
- GOAL_METRIC_COVERAGE_RULES
- GOAL_AUDIT_HISTORY_RULES
- GOAL_NON_OWNERSHIP_RULES
- GOAL_DRIFT_PREVENTION_RULES
- GOAL_ANTI_PATTERNS
- GOAL_ACCEPTANCE_CHECK
- GOAL_FINAL_RULES

DOES_NOT_OWN:
- FORMULA_DEFINITIONS
- PACE_FORMULAS
- PROJECTION_FORMULAS
- WHAT_IT_TAKES_FORMULAS
- CLOSE_RATIO_FORMULAS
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
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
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
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-088
- ZPE-BUILD-089

TAGS:
- GOALS
- TARGETS
- BASELINE_GOALS
- PERIOD_GOALS
- PYRAMID_GOALS
- PLANNING_TARGETS
- WHAT_IF_SCENARIOS
- GOAL_RESOLUTION
- WEIGHTED_WORKDAYS
- RETRIEVAL_FIRST

---

SECTION_ID: GOALS_AND_TARGETS_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- GOALS_AND_TARGETS_BOUNDARY
- OFFICIAL_GOAL_BOUNDARY

STATEMENT:
ZPE-GOALS-001 defines the source boundary for official goals, baseline goals, period goals, goal target values, pyramid daily goals, goal scope, goal resolution, planning-target boundaries, what-if scenario boundaries, and goal consumption eligibility before implementation work begins.

GOALS:
- DEFINE_OFFICIAL_GOAL_BOUNDARIES
- DEFINE_GOAL_TARGET_VALUE_BOUNDARIES
- DEFINE_BASELINE_GOAL_BOUNDARIES
- DEFINE_PERIOD_GOAL_BOUNDARIES
- DEFINE_GOAL_RESOLUTION
- DEFINE_REP_MONTHLY_GOALS
- DEFINE_AGENCY_MONTHLY_GOALS
- DEFINE_PYRAMID_DAILY_GOALS
- DEFINE_ELIGIBLE_PYRAMID_DAYS
- DEFINE_WEIGHTED_WORKDAY_BOUNDARIES
- DEFINE_PLANNING_TARGET_BOUNDARIES
- DEFINE_GOAL_CONSUMPTION_ELIGIBILITY
- PREVENT_GOALS_FROM_DRIFTING_INTO_FORMULA_SCORING_COMPENSATION_OR_COMPETITION_SOURCE

NON_GOALS:
- DEFINE_FORMULAS
- DEFINE_PROJECTION_MATH
- DEFINE_WHAT_IF_CALCULATION_MATH
- DEFINE_SCORING_RULES
- DEFINE_COMPETITION_RULES
- DEFINE_COMPENSATION_RULES
- DEFINE_PAY_PLAN_RULES
- DEFINE_SCHEMA
- DEFINE_UI_LAYOUT
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION

CORE_BOUNDARY:
This document defines goals-domain meaning and ownership.

CORE_BOUNDARY:
This document does not define calculation formulas, runtime schema, UI implementation, backend implementation, compensation payout logic, or competition scoring.

---

SECTION_ID: GOAL_PRIMITIVE_DEFINITIONS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- GOAL_PRIMITIVE_DEFINITIONS

GOAL_PRIMITIVE_DEF:
GOAL = An official expected achievement set by manager, admin, system, or approved source for a defined scope, metric, and period.

GOAL_PRIMITIVE_DEF:
GOAL_TARGET_VALUE = The specific numeric target value inside an official goal.

GOAL_PRIMITIVE_DEF:
BASELINE_GOAL = The default expectation used to resolve future period goals when no period-specific override exists.

GOAL_PRIMITIVE_DEF:
PERIOD_GOAL = The official goal value for a specific period key.

GOAL_PRIMITIVE_DEF:
PERIOD_OVERRIDE = A period-specific goal value that overrides baseline resolution for that period only.

GOAL_PRIMITIVE_DEF:
PLANNING_TARGET = A private user-controlled what-if value used for personal planning calculations and not an official goal.

GOAL_PRIMITIVE_DEF:
WHAT_IF_SCENARIO = A private user planning scenario that adjusts one planning input metric at a time to recalculate projections, gaps, needed values, or scenario outputs.

GOAL_PRIMITIVE_DEF:
PYRAMID_DAILY_GOAL = An official role-based daily operating goal tied to one eligible pyramid metric and one target value.

GOAL_PRIMITIVE_DEF:
PYRAMID_HIT = A derived daily achievement state produced when a rep satisfies at least one eligible pyramid daily goal on an eligible pyramid day.

GOAL_PRIMITIVE_DEF:
ELIGIBLE_PYRAMID_DAY = A day that counts for pyramid hit, streak, and bonus-qualification interpretation.

GOAL_PRIMITIVE_DEF:
WEIGHTED_WORKDAY = A working-day weight used by computation to interpret goal pace, projections, needed-per-day values, and related planning outputs.

GOAL_PRIMITIVE_DEF:
UNRESOLVED_GOAL = A state where no official goal value has resolved through the applicable goal hierarchy.

GOAL_PRIMITIVE_DEF:
ZERO_VALUE_GOAL = An official goal intentionally set to zero.

RULE_TYPE: INVARIANT
RULE_ID: GOAL_TARGET_VALUE_NOT_WHOLE_GOAL
APPLIES_TO:
- GOAL
- GOAL_TARGET_VALUE
STATEMENT: A goal target value is the numeric value inside a goal and must not be treated as the entire goal object.
RATIONALE: Goal meaning depends on scope, metric, period, source, and resolution context.
ENFORCEMENT: Future schema, computation, and output source must preserve enough context to distinguish target value from official goal meaning.

---

SECTION_ID: OFFICIAL_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OFFICIAL_GOAL_BOUNDARY

OFFICIAL_GOAL_RULE:
Official goals are manager/admin-controlled business expectations.

OFFICIAL_GOAL_RULE:
Reps must not create, modify, or override official goals.

OFFICIAL_GOAL_RULE:
Official goals may be consumed by computation, dashboards, reports, exports, live trackers, manager views, and future overlays only according to owning consuming-source rules.

OFFICIAL_GOAL_RULE:
A planning target must not create, mutate, override, or replace an official goal.

RULE_TYPE: INVARIANT
RULE_ID: PLANNING_TARGET_NOT_OFFICIAL_GOAL
APPLIES_TO:
- PLANNING_TARGET
- OFFICIAL_GOAL_BOUNDARY
STATEMENT: Planning targets and what-if scenario inputs must not be treated as official goals.
RATIONALE: Personal planning values are not manager/admin-set business expectations.
ENFORCEMENT: Shared outputs, manager views, reports, exports, competition overlays, and compensation logic must not consume planning targets as official goal truth.

---

SECTION_ID: BASELINE_AND_PERIOD_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BASELINE_GOAL_BOUNDARY
- PERIOD_GOAL_BOUNDARY

BASELINE_RULE:
Baseline goals define default expectations for future periods.

BASELINE_RULE:
Baseline goals do not automatically represent a period-specific override.

PERIOD_RULE:
Period goals define the official target for a specific period key.

PERIOD_RULE:
A monthly period goal applies to the entire month identified by its period key.

PERIOD_RULE:
Changing a period goal during an open month changes the official goal for that whole month.

PERIOD_RULE:
Changing a period goal must not mutate the baseline goal or future period defaults.

PERIOD_RULE:
New periods resolve from applicable baseline goals unless explicitly overridden for that period.

AUDIT_RULE:
Prior values inside a period may remain audit history but must not remain competing goal truth.

RULE_TYPE: INVARIANT
RULE_ID: PERIOD_OVERRIDE_DOES_NOT_MUTATE_BASELINE
APPLIES_TO:
- PERIOD_OVERRIDE
- BASELINE_GOAL
STATEMENT: Period-specific overrides must not mutate baseline goals or future period defaults.
RATIONALE: A manager may lower or raise a goal for one period without changing the normal expectation.
ENFORCEMENT: Future implementation must preserve baseline and period override distinction.

---

SECTION_ID: GOAL_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_SCOPE_AND_RESOLUTION

SUPPORTED_CURRENT_GOAL_SCOPES:
- REP
- PERFORMANCE_ROLE
- AGENCY

FUTURE_ALLOWED_GOAL_SCOPES:
- TEAM

SCOPE_RULE:
Rep goals apply to a rep identity.

SCOPE_RULE:
Performance-role goals apply to reps assigned to the relevant operational performance role.

SCOPE_RULE:
Performance role is not equivalent to app access role.

SCOPE_RULE:
Agency goals apply to the agency-level operating scope.

SCOPE_RULE:
Team goals are future-allowed but not required for current operation.

RULE_TYPE: INVARIANT
RULE_ID: PERFORMANCE_ROLE_NOT_ACCESS_ROLE
APPLIES_TO:
- PERFORMANCE_ROLE
- AUTHORIZATION_REVIEW
STATEMENT: Performance roles used for goal defaults must not be treated as app access roles or authorization grants.
RATIONALE: ESM/EAM-style operating roles define performance expectations, while ADMIN/MANAGER/REP/VIEWER-style access roles define app authority.
ENFORCEMENT: Authorization source controls visibility and action authority; goals source controls performance expectation boundaries.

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

RESOLUTION_RULE:
Unresolved goals may fall through to lower-priority defaults according to the applicable hierarchy.

RESOLUTION_RULE:
Intentionally zero-valued goals are resolved values and must not fall through to lower-priority defaults.

RESOLUTION_RULE:
Agency goals must never default to, derive from, or automatically equal the sum of rep goals.

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_GOAL_NOT_SUM_OF_REP_GOALS
APPLIES_TO:
- AGENCY_MONTHLY_GOAL
- GOAL_RESOLUTION
STATEMENT: Agency goals must not default to, derive from, or automatically equal the sum of rep goals.
RATIONALE: Agency target-setting is an independent business expectation.
ENFORCEMENT: Future computation and output source must not infer agency goal values from rep goal totals.

RULE_TYPE: INVARIANT
RULE_ID: ZERO_VALUE_GOAL_STOPS_FALLTHROUGH
APPLIES_TO:
- ZERO_VALUE_GOAL
- GOAL_RESOLUTION
STATEMENT: An intentionally zero-valued goal is a resolved goal and must not fall through to default goals.
RATIONALE: Unconfigured state and intentional zero are materially different.
ENFORCEMENT: Goal resolution must preserve unresolved vs zero state.

SCOPED_AMENDMENT:
For B060 report-aligned personal Stats, resolve the selected current or historical report month's official own-Rep goal through this hierarchy and existing dated goal/position history. The month is read context, not authority: recheck the current authenticated identity, agency, personal Rep mapping and existing own-goal read capability on the server, bind the result to that exact month, and fence obsolete-context responses. A month selection cannot select another Rep, grant management rights, change a goal or retroactively apply today's goal to an earlier period. No historical report target for total items, including a 45-total-item target, may be reclassified as an official Sold Allstate Items goal.

---

SECTION_ID: REP_MONTHLY_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_MONTHLY_GOAL_RULES

REP_MONTHLY_RULE:
Current rep monthly official goals support Sold Allstate Items only.

REP_MONTHLY_RULE:
Rep monthly goals normally resolve from rep baseline goals or performance-role baseline goals unless a rep period override exists.

REP_MONTHLY_RULE:
Rep monthly period overrides affect only the selected period.

REP_MONTHLY_RULE:
Rep monthly period overrides do not carry into future months.

REP_MONTHLY_RULE:
Rep monthly goals may be consumed by dashboards, reports, exports, computation, and future authorized views according to consuming-source rules.

---

SECTION_ID: AGENCY_MONTHLY_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_MONTHLY_GOAL_RULES
- AGENCY_GOAL_BOUNDARY

AGENCY_GOAL_RULE:
Current agency monthly official goals support Sold Allstate Items only.

AGENCY_GOAL_RULE:
Agency goals are independent official goals.

AGENCY_GOAL_RULE:
Agency goals remain unresolved or display as zero until explicitly set by admin.

AGENCY_GOAL_RULE:
Agency baseline goals carry forward into future periods unless changed.

AGENCY_GOAL_RULE:
Agency period overrides affect only the selected period.

AGENCY_GOAL_RULE:
Agency goals are admin-only.

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_GOAL_ADMIN_ONLY
APPLIES_TO:
- AGENCY_GOAL_BOUNDARY
- GOAL_AUTHORITY_BUSINESS_RULES
STATEMENT: Agency baseline goals and agency period overrides are admin-only goal actions.
RATIONALE: Agency-level targets exceed scoped manager authority.
ENFORCEMENT: Future authorization source must enforce agency goal mutation as admin-only if implemented.

---

SECTION_ID: PYRAMID_DAILY_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PYRAMID_DAILY_GOAL_BOUNDARY

PYRAMID_RULE:
Pyramid daily goals are official role-based daily operating goals.

PYRAMID_RULE:
Pyramid goals are defined primarily by performance role.

PYRAMID_RULE:
Rep-specific pyramid overrides are allowed when manager/admin authority applies.

PYRAMID_RULE:
Each pyramid item is an individual daily goal tied to one eligible metric and one target value.

PYRAMID_RULE:
A pyramid hit is achieved when a rep satisfies at least one eligible pyramid daily goal on an eligible pyramid day.

PYRAMID_RULE:
A rep does not need to hit all pyramid items for a pyramid hit.

PYRAMID_RULE:
Pyramid hits may be compensation-adjacent, but goals source does not define compensation payout treatment.

CURRENT_PYRAMID_GOAL_METRICS:
- CALLS
- POLICY_QUOTES
- SOLD_POLICIES
- TALK_TIME_MINUTES

RULE_TYPE: INVARIANT
RULE_ID: PYRAMID_GOALS_ARE_GOALS
APPLIES_TO:
- PYRAMID_DAILY_GOAL
STATEMENT: Pyramid daily goals are official goals, not merely informal productivity labels.
RATIONALE: Pyramid goals define daily role expectations and may be used for bonus-adjacent qualification.
ENFORCEMENT: Future computation and output source must treat pyramid daily goals as official goal-bearing inputs when pyramid interpretation is required.

---

SECTION_ID: ELIGIBLE_PYRAMID_DAY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ELIGIBLE_PYRAMID_DAY_RULES

ELIGIBLE_DAY_RULE:
Standard Monday-Friday workdays are eligible pyramid days by default.

ELIGIBLE_DAY_RULE:
Weekends are not pyramid-eligible by default.

ELIGIBLE_DAY_RULE:
Agency holidays are not pyramid-eligible by default.

ELIGIBLE_DAY_RULE:
OOO days are not pyramid-eligible.

ELIGIBLE_DAY_RULE:
Half days remain pyramid-eligible.

ELIGIBLE_DAY_RULE:
Weekend or holiday work must not break pyramid streaks when no pyramid hit occurs.

ELIGIBLE_DAY_RULE:
New reps count only from their applicable start or role-effective context.

ELIGIBLE_DAY_RULE:
Inactive, archived, and test reps are excluded from current production pyramid eligibility by default, while historical interpretation must remain reconstructable through lifecycle source.

OOO_RULE:
OOO is a self-declared ZPE non-working-day marker for goal, pyramid, and projection calculations.

OOO_RULE:
OOO is not HR approval, PTO approval, payroll approval, attendance tracking, or manager approval.

RULE_TYPE: INVARIANT
RULE_ID: WEEKEND_WORK_DOES_NOT_BREAK_PYRAMID_STREAK
APPLIES_TO:
- ELIGIBLE_PYRAMID_DAY
- PYRAMID_HIT
STATEMENT: Weekend or holiday activity must not break pyramid streaks when the day is not pyramid-eligible.
RATIONALE: Voluntary non-eligible-day work should not create a missed required pyramid day.
ENFORCEMENT: Pyramid streak logic must evaluate eligible pyramid days, not all activity days.

---

SECTION_ID: WEIGHTED_WORKDAY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WEIGHTED_WORKDAY_RULES

WORKDAY_WEIGHT_RULE:
A full workday has a weight of 1.0.

WORKDAY_WEIGHT_RULE:
A half day has a weight of 0.5.

WORKDAY_WEIGHT_RULE:
OOO days have a weight of 0.0.

WORKDAY_WEIGHT_RULE:
Agency holidays have a weight of 0.0.

WORKDAY_WEIGHT_RULE:
Default non-working weekend days have a weight of 0.0.

WORKDAY_WEIGHT_RULE:
Weighted workdays adjust calculation denominators only.

WORKDAY_WEIGHT_RULE:
Weighted workdays must not mutate official goal target values.

WORKDAY_WEIGHT_RULE:
Half days do not reduce pyramid item target values.

RULE_TYPE: INVARIANT
RULE_ID: HALF_DAY_DOES_NOT_REDUCE_PYRAMID_TARGET
APPLIES_TO:
- PYRAMID_DAILY_GOAL
- WEIGHTED_WORKDAY
STATEMENT: A half day remains fully pyramid-eligible and does not reduce pyramid item target values.
RATIONALE: Half-day designation affects projection capacity, not daily pyramid expectation.
ENFORCEMENT: Future pyramid computation must require full pyramid item target values on eligible half days.

SCOPED_AMENDMENT:
B087_GOAL_AND_POSITION_AMENDMENT supplies the bounded official projection-calendar exception to the default weekend and agency-holiday weights above. It defines separate agency and Rep projection-date populations and explicit Rep added-date inclusion. Follow that owning section without changing this document's ELIGIBLE_PYRAMID_DAY_RULES, OOO or half-day interpretation, official goal values, historical pyramid behavior or private planning. Calendar selection and removal do not determine which accepted Activity contributes to actuals.

PROPOSED_STATS_AVAILABILITY_HANDOFF:
The separately reviewed B060/B087 calculated Stats candidate proposes consuming full-day, partial-day and OOO capacity for recorded daily rates and shared official projected finish. Jesse explicitly chose 8 working hours as the standard full day and proportional partial availability, including common 2-hour days. For these named consumers only, weight equals declared working hours divided by the recorded standard of 8: full day 8/1.0, Half day shortcut 4/0.5, OOO 0/0.0 and 2 hours/0.25. B087 defines the proposed 0-8 input range, precision and durable declaration safeguards. Apply availability only to otherwise eligible Rep dates, preserving agency-versus-Rep calendar separation, official goals and full daily pyramid target values. Do not backfill declarations from Activity, rewrite existing selections or reinterpret historical values through a later normalization baseline. No historical pyramid eligibility, weighting, hit or streak implementation change follows from this proposal.

---

SECTION_ID: GOAL_AUTHORITY_BUSINESS_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_AUTHORITY_BUSINESS_RULES

AUTHORITY_RULE:
Reps cannot change official goals.

AUTHORITY_RULE:
Reps can change private planning targets only.

AUTHORITY_RULE:
Managers can change baseline goals and period overrides for scoped reps only.

AUTHORITY_RULE:
Managers cannot change goals for reps outside their scope.

AUTHORITY_RULE:
Managers cannot change agency goals.

AUTHORITY_RULE:
Admins can change all rep, role, agency, and future team goals.

AUTHORITY_RULE:
Agency goals are admin-only.

AUTHORITY_RULE:
Goal mutation authority may require future goal-specific authorization source or authorization-route updates before implementation.

RULE_TYPE: REQUIREMENT
RULE_ID: GOAL_MUTATION_AUTHORITY_REQUIRES_AUTHORIZATION_HANDOFF
APPLIES_TO:
- GOAL_AUTHORITY_BUSINESS_RULES
- AUTHORIZATION_REVIEW
STATEMENT: Goal mutation authority must be routed through authorization source before implementation enforcement.
RATIONALE: Goals source defines business authority meaning, while authorization source controls app action authority.
ENFORCEMENT: Future implementation planning must read authorization source before building goal mutation controls.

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

FUTURE_CANDIDATE_GOAL_METRICS:
- FINANCIAL_SERVICES_REFERRALS

NOT_GOAL_BEARING_BY_DEFAULT:
- SOLD_ALLSTATE_PREMIUM
- SOLD_NON_ALLSTATE_ITEMS
- SOLD_NON_ALLSTATE_PREMIUM
- TOTAL_HOUSEHOLDS_SOLD
- BUNDLED_HOUSEHOLDS
- COFFEE
- MYSTERY_BONUS
- FIRST_ITEM
- HAT_TRICK_DETAILS

METRIC_RULE:
Other tracked metrics do not become official goal-bearing metrics unless future source explicitly adds them.

METRIC_RULE:
What-if planning may use tracked metric inputs without making those metrics official goal-bearing metrics.

RULE_TYPE: INVARIANT
RULE_ID: TRACKED_METRIC_NOT_AUTOMATIC_GOAL_METRIC
APPLIES_TO:
- GOAL_METRIC_COVERAGE_RULES
- ACTIVITY_METRICS
STATEMENT: A tracked metric must not become an official goal-bearing metric merely because it exists in activity or output source.
RATIONALE: Goal-bearing status is a goals-domain decision.
ENFORCEMENT: Future metric additions require explicit goal metric coverage updates if they are intended to become official goals.

---

SECTION_ID: PLANNING_TARGET_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PLANNING_TARGET_BOUNDARY
- WHAT_IF_SCENARIO_BOUNDARY

PLANNING_TARGET_RULE:
Planning targets are private by default.

PLANNING_TARGET_RULE:
Planning targets are user-controlled.

PLANNING_TARGET_RULE:
Planning targets are non-official.

PLANNING_TARGET_RULE:
Planning targets are period-scoped.

PLANNING_TARGET_RULE:
Planning targets may default from official period goals.

PLANNING_TARGET_RULE:
Planning targets may persist for the current user and period.

PLANNING_TARGET_RULE:
Planning targets reset when a new period begins unless future source defines carry-forward behavior.

PLANNING_TARGET_RULE:
Planning targets may be above, below, or equal to the official period goal.

WHAT_IF_RULE:
What-if scenarios may adjust one planning input metric at a time.

WHAT_IF_RULE:
What-if scenarios recalculate projections, gaps, needed values, and scenario outputs, not official goals.

WHAT_IF_RULE:
What-if scenarios must not mutate official goals.

WHAT_IF_RULE:
What-if scenarios must not mutate activity truth.

WHAT_IF_RULE:
Detailed what-if behavior requires future goals-side source.

WHAT_IF_RULE:
Projection math requires computation-owned source.

RULE_TYPE: INVARIANT
RULE_ID: WHAT_IF_RECALCULATES_OUTPUTS_NOT_GOALS
APPLIES_TO:
- WHAT_IF_SCENARIO
- OFFICIAL_GOAL_BOUNDARY
STATEMENT: What-if scenarios may recalculate projections, gaps, needed values, and scenario outputs, but must not recalculate or mutate official goals.
RATIONALE: Scenario planning is not business target-setting.
ENFORCEMENT: Future planning scenario source and computation source must preserve official goal immutability.

---

SECTION_ID: GOAL_CONSUMPTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_CONSUMPTION_BOUNDARY

CONSUMPTION_RULE:
Official goals may be consumed by authorized operational outputs, dashboards, reports, exports, computation, and future overlays according to each consuming source's rules.

CONSUMPTION_RULE:
Rep dashboards may display official goals and the rep's own private planning targets if future UI source permits.

CONSUMPTION_RULE:
Manager dashboards may display official goals for scoped reps according to authorization and output source.

CONSUMPTION_RULE:
Agency live tracker may consume agency official goals according to output and computation source.

CONSUMPTION_RULE:
Reports and exports may consume official period goals according to output/export source.

CONSUMPTION_RULE:
Leaderboards may consume official goals only if leaderboard behavior is explicitly defined by owning source.

CONSUMPTION_RULE:
Competition overlays may consume official goals only if competition source explicitly defines that behavior.

CONSUMPTION_RULE:
Compensation/pay-plan logic may consume official goals or pyramid hits only if compensation source explicitly defines that behavior.

CONSUMPTION_RULE:
Planning targets must not feed shared outputs, manager views, reports, exports, leaderboards, competitions, compensation, or official operational interpretation by default.

RULE_TYPE: INVARIANT
RULE_ID: PRIVATE_PLANNING_TARGET_NOT_SHARED_OUTPUT
APPLIES_TO:
- PLANNING_TARGET
- SHARED_OUTPUTS
STATEMENT: Planning targets must not be consumed by shared operational outputs by default.
RATIONALE: Private what-if values are not official expectations or commitments.
ENFORCEMENT: Future output source must explicitly authorize any shared visibility of planning targets.

SCOPED_AMENDMENT:
B060/COMP-002 define the report-aligned personal Stats monthly actual, official-goal, attainment and remaining display using the selected month's dated goal. Confirmed empty Activity contributes zero to those Stats inputs; missing official goal and failed Activity/goal reads remain distinct protected states. Shared official Home/Stats projected finish remains current-month only and uses zero after a successful confirmed-empty Activity read when the goal context and positive elapsed capacity are valid. Missing/unreadable calendar or goal context and zero elapsed capacity protect that projection. A historical month's actual, goal, attainment and remaining must not carry the current month's projection or an invented historical forecast. This changes no target values, expected-pace/needed-rate helper, private planner or historical pyramid eligibility, weighting, target, hit or streak. COMP-002 owns the formulas and final display precision.

---

SECTION_ID: UNRESOLVED_VS_ZERO_GOAL_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- UNRESOLVED_VS_ZERO_GOAL_RULES

UNRESOLVED_RULE:
Unresolved goal state means no official goal value resolved through the applicable hierarchy.

ZERO_VALUE_RULE:
Zero-value goal state means an official goal was intentionally set to zero.

UNRESOLVED_RULE:
Unresolved goals may continue through fallback resolution.

ZERO_VALUE_RULE:
Zero-valued goals must stop fallback resolution.

DISPLAY_RULE:
User-facing UI may display unresolved goals as zero or blank only where the consuming source expressly permits that presentation. B060 report-aligned Stats and shared official Home/Stats goal progress must distinguish missing configuration from a configured zero; the zero-filled Activity policy never fabricates an official goal.

DISPLAY_RULE:
Calculation, audit, admin, and debug logic must preserve unresolved vs zero distinction.

RULE_TYPE: INVARIANT
RULE_ID: UNRESOLVED_NOT_EQUAL_ZERO
APPLIES_TO:
- UNRESOLVED_GOAL
- ZERO_VALUE_GOAL
STATEMENT: Unresolved goals and intentionally zero-valued goals are materially different and must remain distinguishable.
RATIONALE: Missing configuration and deliberate zero target have different operational meaning.
ENFORCEMENT: Future schema, computation, output, and admin/debug source must preserve this distinction where goal resolution affects interpretation.

---

SECTION_ID: GOAL_AUDIT_HISTORY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_AUDIT_HISTORY_RULES

AUDIT_RULE:
Goals are editable configuration with audit.

AUDIT_RULE:
Goal changes do not require draft, approval, review, or complex workflow states.

AUDIT_RULE:
Prior goal values remain audit context only.

AUDIT_RULE:
Prior goal values must not remain competing goal truth after a period goal changes.

AUDIT_RULE:
Goal change audit should preserve old value, new value, changed by, changed at, and change type when future implementation defines storage.

GOAL_STATE_RULE:
Goal state should remain simple.

GOAL_STATE_RULE:
Current baseline and period goals are active values.

GOAL_STATE_RULE:
Retired baseline goals may stop applying going forward.

RULE_TYPE: INVARIANT
RULE_ID: GOALS_EDITABLE_CONFIG_WITH_AUDIT
APPLIES_TO:
- GOAL_AUDIT_HISTORY_RULES
STATEMENT: Goals should be treated as editable business configuration with audit, not as a complex approval workflow.
RATIONALE: Goal management should stay operationally simple.
ENFORCEMENT: Future implementation source must not add complex goal lifecycle states without new approved source.

---

SECTION_ID: GOAL_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_NON_OWNERSHIP_RULES

NON_OWNERSHIP_RULE:
This document does not define calculation formulas.

NON_OWNERSHIP_RULE:
This document does not define pace formulas.

NON_OWNERSHIP_RULE:
This document does not define projection formulas.

NON_OWNERSHIP_RULE:
This document does not define what-it-takes formulas.

NON_OWNERSHIP_RULE:
This document does not define what-if projection math.

NON_OWNERSHIP_RULE:
This document does not define scoring rules.

NON_OWNERSHIP_RULE:
This document does not define leaderboard ranking rules.

NON_OWNERSHIP_RULE:
This document does not define competition rules.

NON_OWNERSHIP_RULE:
This document does not define badge rules.

NON_OWNERSHIP_RULE:
This document does not define compensation rules or pay-plan rules.

NON_OWNERSHIP_RULE:
This document does not define Firestore schema, payload schema, UI layout, frontend implementation, backend implementation, security rules implementation, or implementation execution.

---

SECTION_ID: GOAL_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_DRIFT_PREVENTION_RULES

DRIFT_RULE:
Planning targets must not become official goals.

DRIFT_RULE:
Agency goals must not derive from rep goal sums.

DRIFT_RULE:
Rep period overrides must not mutate rep baseline goals.

DRIFT_RULE:
Current period overrides must not carry into future periods.

DRIFT_RULE:
Unresolved goals must not be treated as intentionally zero-valued goals.

DRIFT_RULE:
Pyramid half days must not reduce pyramid item target values.

DRIFT_RULE:
Weekend or holiday work must not break pyramid streaks.

DRIFT_RULE:
Performance roles must not be confused with app access roles.

DRIFT_RULE:
Tracked metrics must not become goal-bearing metrics by default.

DRIFT_RULE:
Goal source must not become formula, scoring, competition, compensation, schema, or implementation source.

---

SECTION_ID: GOAL_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- GOAL_DRIFT_PREVENTION_RULES

ANTI_PATTERN:
PATTERN_ID: PLANNING_TARGET_AS_OFFICIAL_GOAL
STATEMENT: Treating a private planning target as an official goal is prohibited.
RATIONALE: What-if values are personal planning inputs, not manager/admin expectations.

ANTI_PATTERN:
PATTERN_ID: AGENCY_GOAL_AS_REP_SUM
STATEMENT: Calculating agency goal by summing rep goals by default is prohibited.
RATIONALE: Agency goals are independent business targets.

ANTI_PATTERN:
PATTERN_ID: PERIOD_OVERRIDE_AS_BASELINE_CHANGE
STATEMENT: Treating a one-period override as a baseline goal change is prohibited.
RATIONALE: One-period relief or adjustment should not alter future expectations.

ANTI_PATTERN:
PATTERN_ID: UNRESOLVED_AS_ZERO
STATEMENT: Treating unresolved goals as intentionally zero-valued goals is prohibited.
RATIONALE: Missing configuration and deliberate zero have different operational meaning.

ANTI_PATTERN:
PATTERN_ID: PYRAMID_HALF_DAY_PRORATION
STATEMENT: Reducing pyramid target values because a day is marked half day is prohibited.
RATIONALE: Half days affect weighted workday calculations, not pyramid item expectations.

ANTI_PATTERN:
PATTERN_ID: GOALS_AS_FORMULA_SOURCE
STATEMENT: Defining projection, pace, close-ratio, or what-it-takes formulas inside goals source is prohibited.
RATIONALE: Computation source owns formulas.

---

SECTION_ID: GOAL_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOALS_AND_TARGETS_BOUNDARY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines official goals.
- The document defines goal target values.
- The document defines baseline goals.
- The document defines period goals.
- The document defines period overrides.
- The document defines goal resolution hierarchy.
- The document defines rep monthly goal boundaries.
- The document defines agency monthly goal boundaries.
- The document defines pyramid daily goal boundaries.
- The document defines eligible pyramid day rules.
- The document defines weighted workday boundaries.
- The document defines planning target boundaries.
- The document defines lightweight what-if scenario boundaries.
- The document defines current goal-bearing metrics.
- The document distinguishes unresolved goals from zero-valued goals.
- The document defines goal authority business rules.
- The document defines goal consumption boundaries.
- The document keeps formula ownership out of goals source.
- The document keeps scoring, compensation, and competition ownership out of goals source.
- The document does not define schema, UI, backend, frontend, security rules implementation, or implementation execution.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can distinguish official goals, target values, baseline goals, period goals, pyramid goals, planning targets, unresolved goal state, zero-valued goals, weighted workdays, and goal consumption boundaries without relying on conversational memory or implementation assumptions.

VALIDATION_STATEMENT:
Selected historical report months resolve their dated official Sold Allstate Items goal without applying a later baseline retroactively. A confirmed empty Stats month with goal 40 shows actual 0, attainment 0% and remaining 40; goal 0 remains configured with unavailable attainment percentage. Shared current-month Home/Stats projected finish is 0 with successful empty Activity and valid goal/calendar inputs and positive elapsed capacity, while missing goals, failed reads and zero elapsed capacity stay protected. Historical report months show no current-month or invented historical forecast. Existing pyramid and private planning fixtures remain unchanged.

---

SECTION_ID: GOAL_FINAL_RULES
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOALS_AND_TARGETS_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: GOALS_SOURCE_OWNS_GOAL_MEANING_NOT_FORMULAS
APPLIES_TO:
- GOALS_AND_TARGETS_BOUNDARY
- COMPUTATION_REVIEW
STATEMENT: Goals source owns official goal meaning, goal scope, goal target values, baseline/period resolution, pyramid goal boundaries, planning-target boundaries, and consumption eligibility, but it does not own formulas.
RATIONALE: Goal values and formula behavior are separate source concerns.
ENFORCEMENT: Use computation source for pace, projection, close-ratio, needed-per-day, what-it-takes, and what-if projection math.

RULE_TYPE: INVARIANT
RULE_ID: GOALS_SOURCE_NOT_COMPENSATION_OR_COMPETITION_SOURCE
APPLIES_TO:
- GOALS_AND_TARGETS_BOUNDARY
- COMPENSATION_RULES
- COMPETITION_RULES
STATEMENT: Goals source does not define compensation payout logic, pay-plan rules, competition scoring, leaderboard ranking, or badge eligibility.
RATIONALE: Goals may be consumed by adjacent domains without owning their downstream behavior.
ENFORCEMENT: Use future compensation, competition, scoring, leaderboard, or badge source for those behaviors when created.

RULE_TYPE: INVARIANT
RULE_ID: OFFICIAL_GOALS_AND_PLANNING_TARGETS_REMAIN_SEPARATE
APPLIES_TO:
- OFFICIAL_GOAL_BOUNDARY
- PLANNING_TARGET_BOUNDARY
STATEMENT: Official goals and private planning targets must remain separate operational concepts.
RATIONALE: Business expectations and personal what-if planning inputs have different authority, visibility, and consumption rules.
ENFORCEMENT: Future schema, UI, output, computation, and authorization source must preserve the separation.
