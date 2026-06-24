DOC_ID: ZPE-GOALS-002
DOC_TITLE: Planning Target and Projection Sandbox Boundary Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-21
LAST_UPDATED: 2026-06-24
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
- SAVED_PRIVATE_PLANNING_CARRY_FORWARD_BOUNDARY
- PERIOD_ROLLOVER_RECALCULATION_BOUNDARY
- RESET_TO_OFFICIAL_GOAL_BASELINE_BOUNDARY
- ADMIN_DIAGNOSTIC_SUPPORT_VISIBILITY_FUTURE_SOURCE_BOUNDARY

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
- PERIOD_ROLLOVER_RECALCULATION_RULES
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

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-GOALS-000
- ZPE-GOALS-001

RELATED_DOCS:
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GOALS
- PROJECTIONS
- WHAT_IT_TAKES
- PLANNING
- COACHING
- PROJECTION_SANDBOX
- WHAT_IF
- SAVED_PRIVATE_PLANNING
- CARRY_FORWARD
- RESET_BOUNDARY
- RETRIEVAL_FIRST

---

SECTION_ID: PLANNING_TARGET_PURPOSE
SECTION_TYPE: PURPOSE

STATEMENT:
ZPE-GOALS-002 defines the source boundary for private planning targets and historically anchored projection sandbox behavior.

CORE_BOUNDARY:
A planning target is a desired target outcome selected by the user.

CORE_BOUNDARY:
A projection sandbox is a projection interpretation environment that recalculates expected outcomes from authoritative historical operational performance and limited user-adjustable planning assumptions.

CORE_BOUNDARY:
Projection sandbox behavior is projection-only and must not mutate operational truth.

DOCTRINE:
Projection sandbox behavior exists to help users understand what operational behavior changes may affect projected goal outcomes.

DOCTRINE:
Projection sandbox behavior should remain operationally interpretable and should not become unrestricted spreadsheet-style simulation.

---

SECTION_ID: PROJECTION_SANDBOX_DEFINITIONS
SECTION_TYPE: DEFINITIONS

DEFINITION:
TERM: PLANNING_TARGET
MEANING: A desired operational outcome target selected by the user for projection interpretation.

DEFINITION:
TERM: PROJECTION_SANDBOX
MEANING: A private projection interpretation environment that recalculates expected outcomes from historical operational performance and limited user-adjustable assumptions.

DEFINITION:
TERM: HISTORICALLY_ANCHORED_PROJECTION
MEANING: Projection behavior derived from authoritative historical operational performance rather than unrestricted manual overrides.

DEFINITION:
TERM: USER_ADJUSTABLE_VARIABLE
MEANING: A limited planning assumption exposed to the user for projection recalculation.

DEFINITION:
TERM: DERIVED_PROJECTION_OUTPUT
MEANING: A recalculated projection interpretation result produced from baseline operational performance and projection assumptions.

DEFINITION:
TERM: SAVED_PLANNING_CONFIGURATION
MEANING: A private saved projection configuration containing selected planning assumptions, private target preferences, and baseline-window preferences.

DEFINITION:
TERM: SAVED_PRIVATE_PLANNING_TARGET_PREFERENCE
MEANING: A private saved user preference for the active planning target, such as a private monthly Sold Allstate Items target that may differ from the official goal.

DEFINITION:
TERM: CURRENT_PERIOD_PROJECTION_OUTPUT
MEANING: A derived private projection output recalculated for the active operational period from current source-defined context, historical baseline inputs, saved planning configuration, and computation-owned formula semantics.

DEFINITION:
TERM: PERIOD_ROLLOVER_RECALCULATION
MEANING: The transition where a new operational period may recalculate private planning outputs from carried-forward saved planning configuration without resetting that configuration to the official goal baseline.

DEFINITION:
TERM: EXPLICIT_PLANNING_RESET
MEANING: A user-chosen action that returns the active private planning view to the official goal baseline where available and clears private planning overrides for that active planning view.

---

SECTION_ID: SINGLE_VARIABLE_PROJECTION_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection behavior should derive assumptions from authoritative historical operational performance rather than unrestricted manual override inputs.

RULE:
Projection sandbox behavior should normally expose one primary user-adjustable planning variable at a time.

RULE:
Remaining projection assumptions should derive from historically anchored operational performance and computation-owned projection logic.

RULE:
Projection behavior should prioritize explainable operational interpretation.

EXAMPLE:
A user may adjust expected calls per day while the remaining projection assumptions continue deriving from authoritative historical performance.

---

SECTION_ID: HISTORICAL_BASELINE_ANCHOR_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection behavior should derive baseline assumptions from authoritative historical operational performance.

RULE:
Projection source may consume computation-owned historical averages and projection calculations.

RULE:
Projection source does not own averaging formulas, smoothing behavior, weighting behavior, statistical models, decay models, or outlier handling.

RULE:
Projection behavior must preserve operational-truth-first interpretation.

---

SECTION_ID: PROJECTION_BASELINE_WINDOW_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection behavior may allow users to select from approved historical baseline windows.

RULE:
Baseline-window selection affects projection assumptions only.

RULE:
Projection source does not define averaging formulas, weighting formulas, smoothing behavior, decay models, or outlier handling.

CURRENT_APPROVED_BASELINE_WINDOWS:
- LAST_30_DAYS
- LAST_60_DAYS
- LAST_FULL_MONTH
- LAST_3_FULL_MONTHS

DOCTRINE:
Different baseline windows may intentionally produce different projection interpretations.

EXAMPLE:
A shorter baseline window may reflect recent momentum while a longer baseline window may reflect longer-term operational averages.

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

RULE:
Projection sandbox behavior should avoid unrestricted simultaneous manual override of multiple operational assumptions.

---

SECTION_ID: DERIVED_PROJECTION_OUTPUT_RULES
SECTION_TYPE: CONTRACT

DERIVED_OUTPUTS_MAY_INCLUDE:
- PROJECTED_FINISH
- PROJECTED_GOAL_GAP
- PROJECTED_GOAL_SURPLUS
- PROJECTED_REQUIRED_CALLS
- PROJECTED_REQUIRED_QUOTES
- ITEMS_NEEDED_PER_DAY
- WHAT_IT_TAKES_OUTPUTS
- PROJECTED_PACE

RULE:
Derived projection outputs are interpretation outputs only and are not official operational truth.

RULE:
Projection outputs must remain explainable from authoritative historical performance and projection assumptions.

---

SECTION_ID: PRIVATE_PROJECTION_VISIBILITY_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection sandbox state is private by default.

RULE:
Projection sandbox state must not appear in shared operational outputs unless future source explicitly authorizes it.

RULE:
Projection outputs may be consumed by future authorized coaching or managerial interpretation surfaces according to future authorization and output source.

---

SECTION_ID: SAVED_PLANNING_CONFIGURATION_RULES
SECTION_TYPE: CONTRACT

RULE:
Users may maintain one active saved private planning configuration for the active planning context.

RULE:
Saved planning configuration remains private by default.

RULE:
Saved planning configuration must not mutate official goals or operational truth.

RULE:
Saved planning configuration stores planning assumptions, private target preferences, and baseline-window preferences rather than authoritative operational truth.

RULE:
Saved private planning target/configuration carries forward across operational periods unless the user changes it or explicitly resets it.

RULE:
Period rollover must not silently reset saved private planning target/configuration to the official goal baseline.

RULE:
Private planning configuration is not manager-visible, admin-visible, report-visible, export-visible, leaderboard-visible, or shared-output-visible by default.

RULE:
Future admin diagnostic or support visibility into saved private planning configuration requires future authorization, role/scope, privacy, audit, support-workflow, and implementation source.

---

SECTION_ID: PERIOD_ROLLOVER_RECALCULATION_RULES
SECTION_TYPE: CONTRACT

RULE:
When a new operational period begins, current-period projection outputs may be recalculated from the carried-forward saved private planning configuration, current period context, source-defined official goal context, source-defined historical baseline inputs, and computation-owned formula semantics.

RULE:
Period rollover recalculation may change current-period projection outputs without changing the saved private planning target/configuration.

RULE:
Period rollover recalculation must preserve the distinction between saved private planning target/configuration and current-period projection output.

RULE:
Period rollover recalculation must not mutate official goals, operational truth, activity truth, leaderboard truth, compensation state, pyramid truth, reports, exports, CRM state, Allstate state, or operational audit history.

---

SECTION_ID: PROJECTION_RESET_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection output may recalculate when a new operational period begins, but saved private planning target/configuration does not reset merely because the period changed.

RULE:
Users may explicitly reset saved planning configuration state for the active planning view.

RULE:
Explicit reset returns the active private planning view to the official goal baseline where available and clears private planning overrides for that active planning view.

RULE:
If the official goal baseline is unavailable, unresolved, not set, stale, invalidated, or not computable, reset behavior must preserve that protected state rather than inventing a target.

RULE:
Resetting projection state must not mutate official goals, operational truth, activity truth, leaderboard truth, compensation state, pyramid truth, reports, exports, CRM state, Allstate state, or operational audit history.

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
- official exports
- official reports
- CRM state
- Allstate state

RULE:
Projection sandbox behavior must remain interpretation-only.

---

SECTION_ID: PROJECTION_CONSUMPTION_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection outputs may be consumed by private rep planning surfaces.

RULE:
Projection outputs may be consumed by future authorized coaching surfaces or compact Rep Home planning summaries only when goals, output, authorization, and page-definition source allow that consumption.

RULE:
Projection outputs must not automatically feed:
- compensation systems
- official reporting
- competitions
- leaderboards
- operational truth systems
- CRM systems
- Allstate systems

unless a future directly owning source explicitly authorizes such behavior.

---

SECTION_ID: PROJECTION_DRIFT_PREVENTION_RULES
SECTION_TYPE: CONTRACT

RULE:
Projection sandbox behavior must not become operational truth.

RULE:
Projection sandbox behavior must not become unrestricted spreadsheet simulation.

RULE:
Historical operational truth must remain authoritative.

RULE:
Projection sandbox behavior must remain explainable to operational users.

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

STATEMENT:
Projection outputs must not be interpreted as guaranteed operational commitments or production promises.

RATIONALE:
Projection outputs are interpretive planning outputs derived from historical operational behavior and limited planning assumptions.

---

SECTION_ID: PROJECTION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION

ACCEPTANCE_CRITERIA:
- The source distinguishes planning targets from projection sandbox behavior.
- The source preserves operational-truth-first interpretation.
- The source preserves computation ownership of formulas.
- The source defines projection outputs as interpretation-only.
- The source prevents unrestricted spreadsheet-style simulation.
- The source defines selectable baseline windows.
- The source defines single-variable projection philosophy.
- The source defines saved private planning carry-forward across periods unless changed or explicitly reset.
- The source distinguishes saved private planning target/configuration from current-period projection outputs.
- The source defines period rollover recalculation without resetting saved private planning configuration.
- The source defines explicit reset to official goal baseline as private planning reset behavior only.
- The source preserves private planning as private by default and routes admin diagnostic/support visibility to future source.
- The source prevents projection mutation of operational truth.
- The source avoids compensation, competition, and implementation ownership.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can distinguish operational truth from projection interpretation behavior without leaking computation, compensation, implementation, leaderboard, or competition ownership into goals-domain projection doctrine.

---

SECTION_ID: PROJECTION_FINAL_RULES
SECTION_TYPE: INVARIANT

RULE_TYPE: INVARIANT
RULE_ID: PROJECTION_SOURCE_OWNS_PROJECTION_BOUNDARY_NOT_FORMULAS
STATEMENT: Projection sandbox source owns projection-boundary meaning, planning-state behavior, saved private planning carry-forward, period rollover recalculation boundaries, and explicit reset-to-official-goal-baseline behavior, but does not own formulas, computation mechanics, persistence implementation, authorization implementation, compensation, scoring, or competition behavior.

RATIONALE:
Projection sandbox doctrine should remain bounded to interpretation and planning behavior while adjacent domains own formulas, outputs, authorization, implementation, compensation, and operational truth.
