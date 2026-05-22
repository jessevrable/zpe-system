DOC_ID: ZPE-GOALS-002
DOC_TITLE: Planning Target and Projection Sandbox Boundary Contract
DOC_TYPE: CONTRACT
STATUS: DRAFT
VERSION: 0.1
CREATED_DATE: 2026-05-21
LAST_UPDATED: 2026-05-21
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PLANNING_TARGET_BOUNDARY
- PROJECTION_SANDBOX_BOUNDARY
- WHAT_IF_PROJECTION_BOUNDARY
- SINGLE_VARIABLE_PROJECTION_MODEL
- HISTORICALLY_ANCHORED_PROJECTION_BEHAVIOR
- PRIVATE_PROJECTION_CONTEXT
- PROJECTION_CONSUMPTION_BOUNDARY
- PROJECTION_BASELINE_WINDOW_BOUNDARY

OWNS:
- PLANNING_TARGET_PURPOSE
- PROJECTION_SANDBOX_DEFINITIONS
- SINGLE_VARIABLE_PROJECTION_RULES
- HISTORICAL_BASELINE_ANCHOR_RULES
- PROJECTION_BASELINE_WINDOW_RULES
- USER_ADJUSTABLE_VARIABLE_RULES
- DERIVED_PROJECTION_OUTPUT_RULES
- PRIVATE_PROJECTION_VISIBILITY_RULES
- SAVED_PLANNING_CONFIGURATION_RULES
- PROJECTION_RESET_RULES
- PROJECTION_NON_MUTATION_RULES
- PROJECTION_CONSUMPTION_RULES
- PROJECTION_DRIFT_PREVENTION_RULES
- PROJECTION_ANTI_PATTERNS
- PROJECTION_ACCEPTANCE_CHECK
- PROJECTION_FINAL_RULES

DOES_NOT_OWN:
- PROJECTION_FORMULAS
- CLOSE_RATIO_FORMULAS
- PACE_FORMULAS
- WHAT_IT_TAKES_FORMULAS
- CALCULATION_IMPLEMENTATION
- COMPUTATION_PIPELINES
- LEADERBOARD_RULES
- COMPETITION_RULES
- COMPENSATION_RULES
- PAY_PLAN_RULES
- FIRESTORE_SCHEMA
- PAYLOAD_SCHEMA
- UI_LAYOUT
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- SECURITY_RULES_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

---

SECTION_ID: PLANNING_TARGET_PURPOSE
SECTION_TYPE: PURPOSE

STATEMENT:
ZPE-GOALS-002 defines the source boundary for private planning targets and historically anchored projection sandbox behavior before implementation work begins.

CORE_BOUNDARY:
A planning target is a desired target outcome selected by the user.

CORE_BOUNDARY:
A projection sandbox is a projection interpretation environment that recalculates expected outcomes from authoritative historical operational performance and limited user-adjustable planning assumptions.

CORE_BOUNDARY:
Projection sandbox behavior is projection-only and must not mutate operational truth.

---

SECTION_ID: SINGLE_VARIABLE_PROJECTION_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection behavior should derive assumptions from authoritative historical operational performance rather than unrestricted manual override inputs.

RULE:
Projection sandbox behavior should normally expose one primary user-adjustable planning variable at a time.

RULE:
Remaining projection assumptions should derive from historically anchored operational performance and computation-owned projection logic.

---

SECTION_ID: PROJECTION_BASELINE_WINDOW_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection behavior may allow users to select from approved historical baseline windows.

RULE:
Baseline-window selection affects projection assumptions only.

RULE:
Projection source does not define averaging formulas, weighting formulas, smoothing behavior, decay models, or outlier handling.

CURRENT_FUTURE_CANDIDATE_WINDOWS:
- LAST_30_DAYS
- LAST_60_DAYS
- LAST_FULL_MONTH
- LAST_3_FULL_MONTHS

---

SECTION_ID: USER_ADJUSTABLE_VARIABLE_RULES
SECTION_TYPE: CONTRACT

FUTURE_ADJUSTABLE_VARIABLES:
- EXPECTED_CALLS_PER_DAY
- EXPECTED_QUOTES_PER_DAY
- EXPECTED_ITEMS_PER_DAY
- EXPECTED_CLOSE_RATIO
- EXPECTED_WEIGHTED_WORKDAYS_REMAINING

RULE:
Future computation source may restrict which variables are directly editable versus derived-only.

---

SECTION_ID: PRIVATE_PROJECTION_VISIBILITY_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection sandbox state is private by default.

RULE:
Projection sandbox state must not appear in shared operational outputs unless future source explicitly authorizes it.

---

SECTION_ID: SAVED_PLANNING_CONFIGURATION_RULES
SECTION_TYPE: CONTRACT

RULE:
Users may maintain one saved planning configuration per period.

RULE:
Saved planning configuration remains private.

RULE:
Saved planning configuration must not mutate official goals or operational truth.

---

SECTION_ID: PROJECTION_NON_MUTATION_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection sandbox behavior must not mutate:
- official goals
- activity truth
- leaderboard truth
- compensation state
- pyramid truth
- operational audit history

---

SECTION_ID: PROJECTION_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN

ANTI_PATTERN:
PATTERN_ID: FREEFORM_FANTASY_SIMULATION

ANTI_PATTERN:
PATTERN_ID: PROJECTION_AS_OFFICIAL_TRUTH

ANTI_PATTERN:
PATTERN_ID: MULTI_VARIABLE_UNRESTRICTED_MANUAL_OVERRIDE

ANTI_PATTERN:
PATTERN_ID: PROJECTION_STATE_FEEDING_SHARED_OUTPUTS

ANTI_PATTERN:
PATTERN_ID: PROJECTION_OUTPUT_AS_MANAGERIAL_COMMITMENT

---

SECTION_ID: PROJECTION_FINAL_RULES
SECTION_TYPE: INVARIANT

RULE_TYPE: INVARIANT
RULE_ID: PROJECTION_SOURCE_OWNS_PROJECTION_BOUNDARY_NOT_FORMULAS
STATEMENT: Projection sandbox source owns projection-boundary meaning and planning-state behavior, but does not own formulas, computation mechanics, implementation, compensation, scoring, or competition behavior.
