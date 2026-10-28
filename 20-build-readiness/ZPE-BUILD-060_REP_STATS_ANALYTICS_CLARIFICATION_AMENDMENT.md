DOC_ID: ZPE-BUILD-060
DOC_TITLE: Rep Stats Analytics Clarification Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.3
CREATED_DATE: 2026-06-25
LAST_UPDATED: 2026-10-28
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- REP_STATS_ANALYTICS_CLARIFICATION
- B058_AMENDMENT
- REP_FACING_TRUSTED_ANALYTICS_HUB
- PERIOD_BASED_STATS_BOUNDARY
- GROUPING_AND_FILTERING_BOUNDARY
- CHART_AND_TREND_DISPLAY_BOUNDARY
- PERSONAL_BESTS_BOUNDARY
- ACHIEVEMENTS_AND_MILESTONES_BOUNDARY
- SELF_COMPARISON_BOUNDARY
- COMPLEX_ANALYTICS_OUTPUT_BOUNDARY
- TRUSTED_NUMBERS_SURFACE_BOUNDARY
- GOAL_BENCHMARK_ONLY_BOUNDARY
- GOALS_PAGE_SEPARATION_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B060_PURPOSE
- B058_AMENDMENT_CONTROL
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- REP_STATS_REVISED_ANALYTICS_IDENTITY
- B059_GOALS_PAGE_SEPARATION
- OFFICIAL_GOAL_BENCHMARK_ONLY_BOUNDARY
- PERIOD_VIEW_BOUNDARY
- GROUPING_AND_FILTERING_BOUNDARY
- METRIC_FAMILY_ORGANIZATION_BOUNDARY
- CHART_AND_TREND_BLOCK_BOUNDARY
- PERSONAL_BESTS_BOUNDARY
- ACHIEVEMENTS_AND_PERSONAL_MILESTONES_BOUNDARY
- SELF_COMPARISON_BOUNDARY
- COMPLEX_ANALYTICS_OUTPUT_BOUNDARY
- TRUSTED_NUMBERS_SURFACE_BOUNDARY
- CALCULATION_METHODOLOGY_BOUNDARY
- METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY
- NO_INSIGHT_SUMMARY_BOUNDARY
- DATA_QUESTION_HANDOFF_BOUNDARY
- PROTECTED_STATE_AND_FRESHNESS_BOUNDARY
- ADJACENT_PAGE_HANDOFF_BOUNDARY
- EXPLICIT_BLOCKED_BEHAVIOR
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- PAGE_ROUTE
- ROUTE_RENAME
- DURABLE_PAGE_SHELL
- NAVIGATION_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- RUNTIME_BEHAVIOR
- FIRESTORE_SCHEMA
- PROVIDER_DESIGN
- DATA_COLLECTION_DESIGN
- FIELD_DESIGN
- DTO_OR_PAYLOAD_SCHEMA
- API_CONTRACTS
- SERVER_ACTIONS
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- OFFICIAL_GOAL_SETUP
- OFFICIAL_GOAL_MUTATION
- PRIVATE_PLANNING_TARGET_EDITING
- WHAT_IT_TAKES_PROJECTION_SANDBOX
- BASELINE_WINDOW_PLANNING_CONTROLS
- PLANNING_ASSUMPTIONS
- PLANNING_RESET_BEHAVIOR
- ACTIVITY_CORRECTION_WORKFLOW
- LATE_ACTIVITY_ENTRY_WORKFLOW
- HISTORICAL_ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_AUDIT_OR_RECONCILIATION_WORKFLOW
- OFFICIAL_FORMULA_ENGINE
- EXECUTABLE_FORMULAS
- CHART_FORMULAS
- TREND_FORMULAS
- CONVERSION_FORMULAS
- CLOSE_RATIO_FORMULAS
- ADVANCED_ANALYTICS_ALGORITHMS
- LEADERBOARD_RANKING
- LEADERBOARD_SCORING
- COMPETITION_RULES
- COMPENSATION_BONUS_PAYOUT_COMMISSION_OR_PAY_PLAN_LOGIC
- SHARED_DASHBOARD_TRUTH
- REPORTS
- EXPORTS
- CRM_INTEGRATION
- ALLSTATE_INTEGRATION
- PRODUCTION_DATA_INGESTION
- IMPLEMENTATION_PROMPT
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION_APPROVAL
- APPROVAL
- MERGE
- AUTO_APPROVAL
- AUTO_MERGE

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
- ZPE-GRAPH-002
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-034
- ZPE-BUILD-038
- ZPE-BUILD-040
- ZPE-BUILD-041
- ZPE-BUILD-052
- ZPE-BUILD-053
- ZPE-BUILD-055
- ZPE-BUILD-058
- ZPE-BUILD-059
- B044_POST_B042_NEXT_STEP_ROUTING_DECISION
- ZPE-APP-001
- ZPE-APP-002
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-TIME-001
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-ACTIVITY-006
- ZPE-COMP-002
- ZPE-OUTPUT-002
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-040_MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-055_REP_HOME_FOCUS_AND_COACHING_INTERPRETATION_LAYER_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-058_REP_STATS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/evidence/B044_POST_B042_NEXT_STEP_ROUTING_DECISION.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-000_GOALS_DOMAIN_SOURCE_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- app/src/roster-rep-status/README.md
- app/src/roster-rep-status/prototype-surface.tsx
- app/src/roster-rep-status/daily-action.ts
- app/src/roster-rep-status/daily-action-control.tsx
- app/src/roster-rep-status/daily-action-control.module.css

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
- CHANGE
- AMENDMENT
- REP_STATS
- REP_STATS_ANALYTICS
- TRUSTED_PERSONAL_ANALYTICS_HUB
- TRUSTED_NUMBERS_SURFACE
- PERIOD_VIEWS
- GROUPING_FILTERING
- CHARTS_TRENDS
- PERSONAL_BESTS
- ACHIEVEMENTS
- SELF_COMPARISON
- COMPLEX_ANALYTICS_OUTPUTS
- GOAL_BENCHMARK_ONLY
- GOALS_PAGE_SEPARATION
- SOURCE_ONLY
- NON_AUTHORIZATION

---

SECTION_ID: B060_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- REP_STATS_ANALYTICS_CLARIFICATION
- B058_AMENDMENT
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-060 creates a source-only scoped amendment to ZPE-BUILD-058 so Rep Stats is clearly defined as the rep-facing trusted personal analytics hub for holistic number review, not as a goal-planning page, projection sandbox, activity workflow surface, leaderboard surface, report/export source, compensation source, CRM source, Allstate integration source, or implementation authorization.

SKELETON_CHECKPOINT:
B060 purpose; amendment relationship to B058; source-only non-authorization boundary; Rep Stats revised analytics identity; Goals page separation after B059; official goal benchmark-only boundary; period views; grouping and filtering; metric family organization; charts and trend blocks; personal bests; achievements and personal milestones; compared-to-myself section; complex analytics output boundary; trusted numbers surface and report-level accuracy discipline; calculation methodology boundary; metric-definition non-duplication boundary; no-insight-summary boundary; data-question handoff to Activity Review; protected states and freshness behavior; adjacent page handoffs; explicit blocked behavior; validation and human review boundary; acceptance criteria; final rule.

GOALS:
- CLARIFY_REP_STATS_AS_TRUSTED_PERSONAL_ANALYTICS_HUB
- AMEND_B058_WITHOUT_CREATING_IMPLEMENTATION_AUTHORITY
- SEPARATE_REP_STATS_FROM_B059_GOALS_PAGE_PLANNING_RESPONSIBILITY
- DEFINE_GOAL_BENCHMARK_ONLY_CONTEXT
- DEFINE_PERIOD_GROUPING_FILTERING_METRIC_FAMILY_AND_ANALYTICS_DISPLAY_BOUNDARIES
- DEFINE_PERSONAL_BESTS_ACHIEVEMENTS_SELF_COMPARISON_AND_COMPLEX_OUTPUT_BOUNDARIES
- DEFINE_TRUSTED_NUMBERS_SURFACE_DISCIPLINE
- PRESERVE_METRIC_FORMULA_WORKFLOW_AUTHORIZATION_REPORT_EXPORT_AND_INTEGRATION_BOUNDARIES

NON_GOALS:
- AUTHORIZE_ROUTE_OR_PAGE_SHELL_WORK
- AUTHORIZE_FRONTEND_BACKEND_SCHEMA_API_AUTH_SECURITY_OR_PERSISTENCE_WORK
- AUTHORIZE_FORMULAS_ALGORITHMS_QUERY_DESIGN_OR_CHART_IMPLEMENTATION
- AUTHORIZE_ACTIVITY_CORRECTION_LATE_ENTRY_AUDIT_OR_RECONCILIATION_WORKFLOWS
- AUTHORIZE_LEADERBOARD_SCORING_RANKING_COMPETITION_COMPENSATION_REPORT_EXPORT_CRM_OR_ALLSTATE_BEHAVIOR
- AUTHORIZE_IMPLEMENTATION_PLANNING_EXECUTION_APPROVAL_MERGE_AUTO_APPROVAL_OR_AUTO_MERGE

---

SECTION_ID: B058_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- B058_AMENDMENT
- SOURCE_CHANGE_CONTROL

AMENDS:
- ZPE-BUILD-058
- ZPE-BUILD-058.REP_STATS_PAGE_DEFINITION_PURPOSE
- ZPE-BUILD-058.REP_STATS_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- ZPE-BUILD-058.REP_STATS_AUDIENCE_AND_JOB_TO_BE_DONE
- ZPE-BUILD-058.REP_STATS_REQUIRED_DISPLAY_COMPOSITION
- ZPE-BUILD-058.REP_STATS_ALLOWED_VALUES_AND_METRIC_FAMILIES
- ZPE-BUILD-058.REP_STATS_PERIOD_TIME_CONTEXT_BOUNDARIES
- ZPE-BUILD-058.REP_STATS_PERSONAL_PERFORMANCE_TREND_BOUNDARIES
- ZPE-BUILD-058.PRIVATE_PLANNING_AND_FOCUS_LAYER_BOUNDARIES
- ZPE-BUILD-058.GOALS_PLANNING_NON_OWNERSHIP_BOUNDARY
- ZPE-BUILD-058.OUTPUT_REPORT_EXPORT_NON_OWNERSHIP_BOUNDARY
- ZPE-BUILD-058.ADJACENT_PAGE_HANDOFFS
- ZPE-BUILD-058.EXPLICIT_BLOCKED_BEHAVIOR
- ZPE-BUILD-058.ACCEPTANCE_CHECK
- ZPE-BUILD-058.FINAL_RULE

SUPERSEDES:
- B058_GOAL_AND_PLANNING_CONTEXT_INTERPRETATION_WITHIN_DECLARED_AMENDMENT_SCOPE

CONFLICTS_WITH:
- NONE_AFTER_B058_DIRECT_AMENDMENT

OVERRIDE_TYPE:
- CLARIFY

MIGRATION_REQUIRED:
- NO

VALIDATION_REQUIRED:
- YES

INTEGRATION_TARGET:
- ZPE-BUILD-058
- ZPE-BUILD-000
- ZPE-REGISTRY-1
- ZPE-GRAPH-002

EXPIRATION_CONDITION:
- NONE

ACCEPTANCE_CRITERIA:
- B060 exists as a source-only scoped change document.
- B058 directly reflects the Rep Stats trusted personal analytics hub interpretation.
- B058 no longer gives Rep Stats meaningful Goals planning responsibility.
- Routing surfaces identify B060 as the active B058 analytics clarification amendment.
- Changed-file containment remains source-only.

AMENDMENT_RULE:
B060 clarifies and narrows B058. It does not create a broader implementation gate or transfer ownership from Goals, Activity Review, computation/output, authorization, leaderboard, reports/exports, compensation, CRM, Allstate, or implementation source into Rep Stats.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY_RULE:
This amendment is source-only. It does not authorize route creation, route rename, durable page shell creation, frontend work, backend work, runtime behavior, Firestore/provider/schema/collection/field/DTO/API/server-action design, auth implementation, security implementation, route guards, package/config/dependency/lock-file changes, generated inventory commits, executable tests, deployment, production data ingestion, implementation prompt creation, implementation planning approval, implementation execution approval, approval, merge, auto-approval, or auto-merge.

BOUNDARY_RULE:
Validation success, branch creation, commit creation, PR creation, workflow success, or generated governance output is evidence only. It does not approve this source, promote this source, approve implementation planning, approve implementation execution, approve merge, or approve product behavior.

BOUNDARY_RULE:
Implementation evidence under `app/src/roster-rep-status/**` remains non-controlling prototype evidence. It may inform source review as evidence only and must not define Rep Stats doctrine, production behavior, schema, route, formula, auth, report/export truth, leaderboard truth, compensation truth, CRM behavior, Allstate behavior, or real data handling.

---

SECTION_ID: REP_STATS_REVISED_ANALYTICS_IDENTITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_STATS_ANALYTICS_CLARIFICATION
- REP_FACING_TRUSTED_ANALYTICS_HUB

IDENTITY_RULE:
Rep Stats is the rep-facing trusted personal analytics hub for holistic number review.

IDENTITY_RULE:
Rep Stats is numbers-heavy by design and exists for reps who want detailed visibility into their own source-defined numbers.

IDENTITY_RULE:
Rep Stats organizes source-defined rep metrics across Today, week to date, month to date, year to date, and future source-defined period views; supports grouping, filtering, charts, personal bests, achievements, self-comparison, and complex source-defined analytics outputs; and treats displayed values with report-level accuracy discipline without becoming a Reports/Exports authority source.

IDENTITY_RULE:
Rep Stats should represent source-defined personal number questions that do not belong to Goals, Activity Review, Leaderboard, Reports/Exports, Manager Home, Admin, CRM, or Allstate integration.

IDENTITY_RULE:
Rep Stats may be detail-rich and analytics-heavy, but it must remain organized, source-safe, trust-sensitive, and bounded to page-definition responsibility.

IDENTITY_RULE:
Rep Stats must not become Rep Home, Goals, Activity Review, Leaderboard, Reports, Exports, Manager Home, Admin Home, CRM, Allstate integration, formula authority, workflow authority, shared output authority, or implementation authority.

---

SECTION_ID: B059_GOALS_PAGE_SEPARATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_PAGE_SEPARATION_BOUNDARY
- B058_AMENDMENT

SEPARATION_RULE:
After ZPE-BUILD-059, the page name is Goals. B058 must not continue to treat "Goals / Planning" as the current page identity unless explicitly citing historical text.

SEPARATION_RULE:
Goals owns official-goal planning, private monthly Sold Allstate Items target review and editing, what-it-takes output framing, baseline-window planning controls, one-active-assumption planning behavior, reset-to-official-goal-baseline behavior, saved private planning carry-forward, and goal setup/mutation non-ownership boundaries.

SEPARATION_RULE:
Rep Stats may hand off to Goals when a rep needs official-goal planning, private monthly planning target work, what-it-takes projections, baseline-window selection, planning assumptions, reset behavior, or goal setup/mutation context.

SEPARATION_RULE:
Rep Stats must not own private planning target editing, projection sandbox behavior, what-it-takes projections, baseline-window controls, planning assumptions, planning reset, official goal setup, or official goal mutation.

---

SECTION_ID: OFFICIAL_GOAL_BENCHMARK_ONLY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_BENCHMARK_ONLY_BOUNDARY
- GOALS_PAGE_SEPARATION_BOUNDARY

BENCHMARK_RULE:
Rep Stats may show official goal values only as lightweight benchmarks attached to relevant source-defined metrics.

BENCHMARK_EXAMPLE:
28 / 40 official monthly goal.

BENCHMARK_RULE:
A goal benchmark on Rep Stats is metric context only. It is not goal setup, goal mutation, planning target editing, private planning advice, a projection sandbox, a what-it-takes output, a planning assumption, reset behavior, or a manager/admin goal workflow.

BENCHMARK_RULE:
If official goal context is missing, unresolved, stale, unavailable, invalidated, recalculation pending, or unauthorized, Rep Stats must suppress the benchmark or present a protected-state message rather than infer or invent the goal value.

---

SECTION_ID: PERIOD_VIEW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERIOD_BASED_STATS_BOUNDARY
- TIME_HANDOFF_BOUNDARY

PERIOD_VIEW:
- TODAY
- WEEK_TO_DATE
- MONTH_TO_DATE
- YEAR_TO_DATE

FUTURE_SOURCE_DEFINED_PERIOD_VIEW:
- LAST_7_DAYS
- LAST_30_DAYS
- PRIOR_WEEK
- PRIOR_MONTH
- PRIOR_YEAR
- CUSTOM_RANGE

PERIOD_RULE:
Rep Stats may organize source-defined metrics and analytics outputs by approved period view when temporal meaning, period window, freshness, and protected-state behavior are source-defined.

PERIOD_RULE:
Future period views require source-defined time semantics before display and do not authorize date-range picker implementation, query implementation, route state, UI state, database queries, indexes, persistence, storage, aggregation, or formula behavior.

---

SECTION_ID: GROUPING_AND_FILTERING_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GROUPING_AND_FILTERING_BOUNDARY
- METRIC_FAMILY_ORGANIZATION_BOUNDARY

GROUPING_FILTERING_CONCEPT:
- period
- metric family
- time grain
- metric type
- production metrics
- activity metrics
- efficiency metrics
- consistency metrics
- pyramid-related metrics
- goal-bearing versus non-goal-bearing metrics when future source defines that distinction

GROUPING_FILTERING_RULE:
Grouping and filtering are page-concept boundaries for organizing source-defined analytics. They do not define UI controls, dropdowns, tabs, query parameters, route state, frontend state, database queries, Firestore indexes, persistence, cache behavior, or implementation.

GROUPING_FILTERING_RULE:
If a grouping or filtering category is not source-defined, Rep Stats must treat the category as a future source gap rather than invent local meaning.

---

SECTION_ID: METRIC_FAMILY_ORGANIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- METRIC_FAMILY_ORGANIZATION_BOUNDARY
- METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY

METRIC_FAMILY:
- PRODUCTION_METRICS
- ACTIVITY_METRICS
- EFFICIENCY_METRICS
- CONSISTENCY_METRICS
- PYRAMID_RELATED_METRICS
- TREND_METRICS
- COMPLEX_ANALYTICS_OUTPUTS

SOURCE_DEFINED_METRIC_EXAMPLE:
- Sold Allstate Items
- sold policies
- calls
- quotes
- talk time minutes
- pyramid-related metric references
- future source-defined production, activity, efficiency, or consistency metrics

METRIC_FAMILY_RULE:
Metric families organize display and review. They do not redefine business metric identity, activity workflow, formula semantics, goal-bearing status, reporting truth, export truth, leaderboard truth, compensation truth, CRM state, Allstate state, schema, or implementation.

---

SECTION_ID: CHART_AND_TREND_BLOCK_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHART_AND_TREND_DISPLAY_BOUNDARY
- TRUSTED_NUMBERS_SURFACE_BOUNDARY

CHART_TREND_BLOCK_EXAMPLE:
- calls by day, week, or month
- quotes by day, week, or month
- talk time by day, week, or month
- items by day, week, or month
- sold policies by period
- current month versus prior month
- current week versus prior week
- YTD trend
- month progress chart
- year progress chart
- activity mix chart
- production mix chart
- personal trend chart

CHART_TREND_RULE:
Rep Stats may reserve space for future charts and visual analytics blocks only when the displayed value, period window, aggregation meaning, freshness, and protected-state behavior are source-defined.

CHART_TREND_RULE:
B060 does not define chart implementation, visualization libraries, UI components, chart formulas, trend formulas, aggregation implementation, database query design, route state, or persistence.

---

SECTION_ID: PERSONAL_BESTS_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSONAL_BESTS_BOUNDARY
- SELF_COMPARISON_BOUNDARY

PERSONAL_BEST_EXAMPLE:
- best call day
- best quote day
- best talk-time day
- best items day
- best policy day
- best week for calls
- best week for quotes
- best month for Sold Allstate Items
- highest talk-time week
- highest production day
- highest production week
- highest production month

PERSONAL_BEST_RULE:
Personal bests are own-rep historical analytics. They are not leaderboard rank, competition points, compensation, bonus qualification, manager approval, official reports, export truth, or cross-rep comparison.

PERSONAL_BEST_RULE:
Personal bests require source-defined period, metric identity, calculation method, freshness, and protected-state behavior before display.

---

SECTION_ID: ACHIEVEMENTS_AND_PERSONAL_MILESTONES_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACHIEVEMENTS_AND_MILESTONES_BOUNDARY
- REP_FACING_TRUSTED_ANALYTICS_HUB

ACHIEVEMENT_EXAMPLE:
- hit 100 calls in a day
- first 5-quote day
- beat prior best month
- achieved a new personal high
- reached a source-defined milestone
- maintained a source-defined consistency pattern

ACHIEVEMENT_RULE:
Achievements and personal milestones are personal own-rep analytics unless future Leaderboard source explicitly defines a broader shared or competitive meaning.

ACHIEVEMENT_RULE:
Achievements are not badges, points, rewards, bonuses, compensation, leaderboard scoring, competition scoring, manager approval, or gamification authority by default.

ACHIEVEMENT_RULE:
Achievement display requires source-defined criteria, metric, period, freshness, protected-state behavior, and visibility authorization before display.

ACHIEVEMENT_RULE:
B060 does not define badge systems, reward systems, points, scoring, compensation, or gamification authority.

---

SECTION_ID: SELF_COMPARISON_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SELF_COMPARISON_BOUNDARY
- COMPARED_TO_MYSELF_BOUNDARY

SELF_COMPARISON_EXAMPLE:
- today versus average day
- this week versus last week
- this month versus last month
- MTD versus prior MTD
- YTD versus prior YTD
- current month versus best month
- current week versus average week
- current period versus personal average
- current period versus personal best

SELF_COMPARISON_RULE:
Self-comparison is personal analytics. It is not cross-rep comparison, leaderboard ranking, manager scoring, compensation logic, bonus logic, or official report/export truth.

SELF_COMPARISON_RULE:
Self-comparison requires source-defined period windows, calculation methods, protected states, and freshness before display.

---

SECTION_ID: COMPLEX_ANALYTICS_OUTPUT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPLEX_ANALYTICS_OUTPUT_BOUNDARY
- CALCULATION_METHODOLOGY_BOUNDARY

COMPLEX_ANALYTICS_OUTPUT_EXAMPLE:
- average calls per working day
- average quotes per working day
- average talk time per working day
- average Sold Allstate Items per working day
- quote-to-item relationship
- calls-to-quotes relationship
- activity-to-production relationship
- pace versus prior period
- pace versus personal average
- consistency measures
- volatility or variability
- best-period comparisons
- personal trend indicators
- workday-adjusted pace
- source-defined advanced performance measures

COMPLEX_OUTPUT_RULE:
Rep Stats may display complex analytics outputs only when source-defined.

COMPLEX_OUTPUT_RULE:
Computation/output source owns formulas, windows, denominators, rounding, freshness, protected-state semantics, and consumption status.

COMPLEX_OUTPUT_RULE:
B060 does not define executable formulas, official formula engines, chart formulas, trend formulas, conversion formulas, close-ratio formulas, advanced analytics algorithms, projection engines, coaching recommendations, or next-action recommendations.

FIRST_CALCULATED_STATS_SOURCE_CANDIDATE:
In the verified parent task 01a173bb-a619-7048-809d-a0826a5b50e1, Jesse selected recorded output per elapsed scheduled Rep workday, then explicitly set 8 hours as standard and requested partial days including 2 working hours. Missing Activity dates remain scheduled capacity; full-day OOO removes that capacity and declared working hours reduce it proportionally. This local source proposal is not adopted source, implementation execution or publication permission. Formula ownership stays in COMP-002; calendar and availability lifetime/authority hand off to the proposed bounded B087 extension, using TIME-001 and GOALS-001 primitives.

FIRST_CALCULATED_STATS_DISPLAY:
The proposed first package shows recorded daily rates for Calls, Quotes, Talk Minutes, Sold Policies, SAI and Non-SAI; recorded talk minutes per call and calls per sold policy; separate Allstate and Non-Allstate premium per item; SAI item share; and the existing monthly official SAI goal attainment, remaining and projected finish. Reuse raw totals and official goal resolution rather than rebuilding either store. One Today / WTD / MTD selector and Activity / Production grouping organize this desktop-first surface. These controls are proposed changes, not a claim that current runtime already has them. The monthly goal context remains explicitly monthly when another period is selected. Formula, cutoff and coverage belong in concise accessible tooltips, not repeated page prose. Stats does not edit official goals or the private planner and gains no selected-Rep or cross-agency analytics scope.

AVAILABILITY_PREREQUISITE_AND_RESOLVED_OWNER_DIRECTION:
Current runtime has no OOO/partial-day editor or durable availability input; its saved working-date intent is not an availability record. The proposed package therefore needs usable, confirmed, durable availability entry and readback before it can claim availability-adjusted rates. Jesse resolved the previous product choice: standard full day 8 working hours, proportional partial days, OOO 0, and a Half day shortcut of 4 hours. The resulting weight is working hours divided by 8. The bounded candidate proposes validated working hours from 0 through 8 inclusive, up to two decimal places, no silent rounding or clipping and no capacity above 1.0. Full-day restoration is explicit and auditable. These precision/range bounds are reviewable source proposals, not pre-existing runtime rules. Agency forecast cutoff remains a separate unresolved policy.

FIRST_PACKAGE_EXCLUSIONS:
Quote close rates, items-per-quote close-rate labels, bundle percentage, household matching/deduplication, referral conversion, new manual production tracking, YTD/history expansion, charts/achievements, agency forecasts, scoring and compensation remain deferred. Agency forecast numerator/cutoff is separate and does not block personal Stats. Availability entry is a personal calendar declaration, not HR/PTO/payroll/attendance approval. Source adoption, runtime invocation, PR publication, merge, live access and release retain their separate required decisions.

RESOLVED_FUTURE_CALENDAR_PLANNING_DIRECTION:
Jesse explicitly confirmed advance OOO, partial-day and working weekend/holiday declarations within the selected month in verified parent task 01a173bb-a619-7048-809d-a0826a5b50e1, owner message Sentinel_731d427a64148191a1cb045a7cd95473. The requested popup displays the complete selected-month weekend/holiday candidate list and allows future calendar declarations under the bounded B087 exception. Confirmed future selections and availability contribute to total planned monthly Rep capacity; elapsed capacity includes only arrived dates through agency today. Future calendar records never create Activity rows, add future actuals to a numerator or enable future calls/production entry. This product answer does not authorize source publication, adoption/merge, runtime execution or release.

---

SECTION_ID: TRUSTED_NUMBERS_SURFACE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TRUSTED_NUMBERS_SURFACE_BOUNDARY
- REPORT_LEVEL_ACCURACY_DISCIPLINE

TRUSTED_NUMBERS_RULE:
Rep Stats is a trusted numbers surface. It is not a Reports/Exports authority source, official report generation source, official export generation source, or report-ready/export-ready truth source.

TRUSTED_NUMBERS_RULE:
Every displayed value on Rep Stats is trust-sensitive and must behave with report-level accuracy discipline.

TRUSTED_NUMBERS_RULE:
If a number is wrong, stale, unresolved, unavailable, not entered, not updated, invalidated, recalculation pending, or not computable, Rep Stats must say so, suppress the value, or show a protected-state message.

TRUSTED_NUMBERS_RULE:
Rep Stats must not use placeholder, guessed, demo, fallback, stale, or zero-filled values as if they are real.

TRUSTED_NUMBERS_RULE:
Rep Stats must preserve freshness, period, scope, and source context for trust-sensitive values.

FAILURE_MODE:
A rep losing trust in Rep Stats numbers is a product failure mode.

---

SECTION_ID: CALCULATION_METHODOLOGY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CALCULATION_METHODOLOGY_BOUNDARY
- COMPLEX_ANALYTICS_OUTPUT_BOUNDARY

CALCULATION_RULE:
Rep Stats may display calculated or complex outputs only when calculation method, period window, denominator, rounding, freshness, and protected-state behavior are source-defined.

CALCULATION_RULE:
ZPE-COMP-002 and ZPE-OUTPUT-002 own formula semantics, calculation method authority, derived output status, and output consumption boundaries.

CALCULATION_RULE:
Rep Stats may require future calculation-method transparency or traceability for trust, but B060 does not define the executable calculation.

CALCULATION_RULE:
Rep Stats does not define formulas, algorithms, denominators, smoothing, weighting, rounding, conversion rates, close-ratio math, correlation math, volatility math, or executable calculations.

AMENDMENT_HANDOFF:
Read B087_GOAL_AND_POSITION_AMENDMENT for the bounded saved Rep projection-calendar handoff and its explicitly affected monthly projection output. Unlisted monthly pace outputs retain their existing methodology; this pointer changes no OOO handling, historical pyramid treatment, private-planner calculation, other denominator or rounding rule. Agency projection availability remains separately controlled by B087_AGENCY_ACTUALS_AMENDMENT and is not supplied by the Rep calendar.

CALCULATED_STATS_CANDIDATE_HANDOFF:
For this proposed first calculated package, read COMP-002.DERIVED_METRIC_CALCULATION_SEMANTICS for the exact recorded-rate, efficiency, mix, premium, goal and missingness formulas, and B087_GOAL_AND_POSITION_AMENDMENT plus B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY for the proposed availability extension. The older B087 projection-only restriction describes its preceding delivery; this candidate expands only the explicitly listed new Stats rates and shared official projected finish after adoption. All unlisted consumers retain their current methods. Existing OUTPUT-002 protections remain authoritative; an entered date is not a complete metric report.

---

SECTION_ID: METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY
- ACTIVITY_METRIC_HANDOFF

METRIC_DEFINITION_RULE:
Rep Stats consumes source-defined and team-standard metric identity.

METRIC_DEFINITION_RULE:
Business metric identity remains owned by activity/business metric source.

METRIC_DEFINITION_RULE:
Rep Stats does not redefine what counts as a call, quote, talk time minute, Sold Allstate Item, policy, pyramid-related metric, or other team-standard metric.

METRIC_DEFINITION_RULE:
If a metric's identity is disputed or undefined in source, the result is a source gap, not local Rep Stats invention.

---

SECTION_ID: NO_INSIGHT_SUMMARY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NO_INSIGHT_SUMMARY_BOUNDARY
- COACHING_NON_OWNERSHIP

INSIGHT_SUMMARY_RULE:
Rep Stats does not own generated insight summaries, coaching summaries, action recommendations, next-best-action language, formal coaching statements, manager-style interpretations, or private planning advice.

INSIGHT_SUMMARY_RULE:
Rep Stats may show numbers, charts, comparisons, personal bests, achievements, protected states, and source-defined complex outputs, but it must not tell the rep what to do.

INSIGHT_SUMMARY_RULE:
If future insight summaries are desired, they require future source.

---

SECTION_ID: DATA_QUESTION_HANDOFF_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DATA_QUESTION_HANDOFF_BOUNDARY
- ACTIVITY_REVIEW_HANDOFF

DATA_QUESTION_EXAMPLE:
- why is this number missing?
- why is this stale?
- why does this not match what I entered?
- where did this value come from?
- why is this not computable?

HANDOFF_RULE:
Rep Stats may surface data questions, but it does not answer them through workflow.

HANDOFF_RULE:
Activity Review or the owning activity/source controls history, late entry, corrections, audit, reconciliation, value dispute workflow, and correction workflow behavior.

HANDOFF_RULE:
Rep Stats may hand off to Activity Review for data questions.

HANDOFF_RULE:
Rep Stats must not create correction, edit, dispute, audit, reconciliation, late-entry, or historical-entry workflows.

---

SECTION_ID: PROTECTED_STATE_AND_FRESHNESS_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROTECTED_STATE_AND_FRESHNESS_BOUNDARY
- TRUSTED_NUMBERS_SURFACE_BOUNDARY

PROTECTED_STATE_RULE:
Rep Stats must preserve source-defined protected states and freshness behavior for all trust-sensitive values.

PROTECTED_STATE_RULE:
Zero means source-defined zero only. It must not replace unknown, unavailable, unresolved, ineligible, stale, not-entered, not-updated, invalidated, recalculation-pending, or not-computable state.

PROTECTED_STATE_RULE:
Freshness labels must preserve source, period, scope, and update context without implying synchronization completion, report readiness, export readiness, leaderboard readiness, compensation readiness, CRM readiness, Allstate readiness, visibility authorization, action authorization, or workflow completion.

---

SECTION_ID: ADJACENT_PAGE_HANDOFF_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADJACENT_PAGE_HANDOFF_BOUNDARY
- PAGE_TO_PAGE_ROUTING

HANDOFF:
TARGET: Rep Home
USE: Daily operating surface, same-day quick-entry context, first-glance summary, and B055 focus interpretation.
BOUNDARY: Rep Stats must not duplicate Rep Home's daily operating role or one-primary-focus interpretation layer.

HANDOFF:
TARGET: Goals
USE: Official goals, private monthly target, what-it-takes outputs, baseline-window planning controls, one-active-assumption planning, reset behavior, and planning context.
BOUNDARY: Rep Stats may show official goal benchmarks only and must hand planning to Goals.

HANDOFF:
TARGET: Activity Review
USE: History, late entry, correction, audit, reconciliation, value-source questions, or data mismatch questions.
BOUNDARY: Rep Stats may surface the question but must not create the workflow.

HANDOFF:
TARGET: Leaderboard
USE: Future cross-rep comparison, rank, score, points, competition, or badge context after owning source exists.
BOUNDARY: Rep Stats does not define leaderboard truth, scoring, ranking, competition, rewards, compensation, or gamification authority.

HANDOFF:
TARGET: Reports / Exports
USE: Future report/export generation, snapshot, download, CSV, PDF, or distribution context after owning source exists.
BOUNDARY: Rep Stats is not a Reports/Exports authority source.

HANDOFF:
TARGET: Manager or Admin Surfaces
USE: Future supervisory or administrative context after owning page and authorization source exist.
BOUNDARY: Rep Stats does not create manager/admin views, cross-rep access, elevated visibility, or elevated action authority.

HANDOFF_RULE:
Handoff labels are source-definition relationships, not implementation navigation, routes, menus, buttons, tabs, links, UI controls, or permissions.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- IMPLEMENTATION_CONTROL

ANTI_PATTERN:
Treating Rep Stats as the official report.

ANTI_PATTERN:
Treating Rep Stats as exporting official reports.

ANTI_PATTERN:
Treating Rep Stats as determining compensation, bonuses, payouts, commission, or pay-plan truth.

ANTI_PATTERN:
Treating Rep Stats as calculating leaderboard rank, points, scores, competition standing, rewards, badges, or gamification truth.

ANTI_PATTERN:
Treating Rep Stats as owning formulas, algorithms, denominators, chart formulas, trend formulas, conversion formulas, close-ratio formulas, or advanced analytics algorithms.

ANTI_PATTERN:
Treating Rep Stats as predicting what the rep should do, recommending next actions, generating coaching summaries, or giving private planning advice.

ANTI_PATTERN:
Treating Rep Stats as changing goals, editing private planning targets, setting official goals, mutating official goals, or running what-it-takes planning controls.

ANTI_PATTERN:
Treating Rep Stats as allowing reps to correct activity, enter late activity, reconcile values, dispute values, audit activity, or mutate history.

ANTI_PATTERN:
Treating Rep Stats as sending values to CRM, syncing with Allstate, ingesting production data, creating shared dashboard truth, generating reports, generating exports, or authorizing implementation.

ANTI_PATTERN:
Treating B060 as page route, route rename, page shell, frontend, backend, runtime, schema, API, auth, security, persistence, formula, workflow, generated inventory, executable test, package, config, dependency, lock-file, deployment, implementation prompt, approval, merge, auto-approval, or auto-merge authorization.

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

VALIDATION_RULE:
Changed files must be read back after editing.

VALIDATION_RULE:
Source validation, route impact, route verification, stale route scan, vocabulary/source checks, and whitespace checks are evidence only.

VALIDATION_RULE:
Generated inventory or generated reports must not be staged unless current source explicitly requires regeneration and staging for this amendment.

HUMAN_REVIEW_RULE:
Human review remains required for source approval, source promotion, branch or PR approval, merge decisions, implementation planning approval, and implementation execution approval.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- REP_STATS_ANALYTICS_CLARIFICATION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B060 exists as a source-only amendment contract using grammar-compliant CHANGE document type.
- B058 is amended to define Rep Stats as the trusted personal analytics hub.
- B058 no longer frames Rep Stats as carrying meaningful Goals planning responsibility.
- B058 uses Goals as the current page name after B059.
- B058 allows official goal values only as lightweight metric benchmarks.
- B058 defines Today, week to date, month to date, and year to date period views.
- B058 allows future source-defined period ranges without implementation approval.
- B058 defines grouping and filtering as page concepts without UI, query, route, or persistence implementation.
- B058 defines metric family organization.
- B058 defines charts and trend blocks as future source-defined analytics displays.
- B058 defines personal bests.
- B058 defines achievements and personal milestones.
- B058 defines compared-to-myself self-comparison.
- B058 reserves space for future complex analytics outputs.
- B058 defines trusted numbers surface and report-level accuracy discipline without becoming Reports/Exports authority.
- B058 avoids defining team-standard metric identity.
- B058 preserves calculation method ownership in computation/output source.
- B058 explicitly excludes insight summaries and coaching recommendations for now.
- B058 routes data questions to Activity Review or owning source.
- B058 preserves protected states and freshness behavior.
- B058 blocks implementation, formulas, activity workflow, leaderboard, compensation, reports/exports, CRM, Allstate, schema/API/auth/security, approval, merge, and auto-merge.
- ZPE-BUILD-000, ZPE-REGISTRY-1, and ZPE-GRAPH-002 are updated as required by source-control routing.
- Changed-file containment remains source-only.

VALIDATION_STATEMENT:
This amendment is valid when future AI sessions route Rep Stats analytics claims through B058 plus B060, treat Goals planning work as B059-owned, and refuse to treat analytics clarification as implementation, formula, workflow, output, leaderboard, compensation, report/export, CRM, Allstate, approval, merge, or auto-merge authority.

FIRST_CALCULATED_STATS_SYNTHETIC_ACCEPTANCE:
- 120 recorded calls over three elapsed full scheduled dates, with Activity on two dates, yields 40.0 recorded calls per workday and truthful missing reporting; it does not yield 60.0 by dropping the missing date.
- Two full dates, one explicit half date, one missing full date and one OOO date yield 3.5 elapsed weighted workdays. A failed availability read protects the rate; a confirmed empty marker set uses normal scheduled capacity.
- Worked OOO/holiday/weekend Activity remains in actuals. An unselected non-working date contributes no capacity; a selected date contributes once and only to its Rep. All elapsed capacity zero preserves actuals but makes rates/projection not computable.
- No entered rows remains Not entered. A positive entered metric with zero recorded Calls can yield 0.0 recorded calls per workday with positive capacity; zero-only stored history is not converted to entered Activity.
- Missing premium for positive items, and premium without corresponding items, protect only the affected lane's premium/item ratio. The complete opposite lane remains calculable; pooled ratios are not averages of daily ratios.
- WTD spanning two months reads both scoped calendar/availability ranges. Reload, month rollover, changed Rep/agency, stale response, concurrent edits, retry and failed reads preserve correct context and protected states.
- Missing/zero/achieved goal, no Activity and zero capacity stay distinct. Goal stores, raw totals, historical pyramid, legacy pace/needed-rate, private planner and agency forecast behavior remain unchanged except for the expressly adopted availability input to shared official projected finish.
- Full desktop renders verify readable totals/rates, one period selector, Activity/Production grouping, accessible tooltips and keyboard operation without unnecessary explanatory prose or production-data tests.
- An explicit 2-hour day contributes 0.25 and the 4-hour shortcut contributes 0.5. Validate 0, 0.01, 2, 2.5, 4, 7.75 and 8; reject blank, nonfinite, negative, over-8 and excess-precision hours without silently changing input. A future normalization policy cannot reinterpret stored declaration context.
- Activity gear contains only the two named entry items and no long date list. Both popups preserve keyboard/focus and correct month/Rep scope. Weekend/holiday checklist includes visible saved/draft dates, deduplicates weekend holidays and never infers selection from metrics.
- Multi-date availability and working-date Add each save atomically for one verified Rep/month. One invalid or conflicted date saves none; lost-response retry replays the same whole batch; context changes cannot attach its result to another Rep/month. Activity, drafts and independent calendar declarations survive cancellation, reload, failed save, selection removal and re-add.
- A future OOO/2-hour date and an added future weekend/holiday adjust only total planned monthly Rep capacity until their dates arrive. Elapsed daily-rate denominators and recorded actuals remain unchanged before arrival. At agency-date rollover the saved weight enters elapsed capacity exactly once; future calls/production saves remain rejected throughout. Future date visibility does not authorize Activity input, create a zero row or infer reporting completion.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- REP_STATS_ANALYTICS_CLARIFICATION
- SOURCE_BOUNDARY_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: REP_STATS_IS_TRUSTED_ANALYTICS_HUB_NOT_PLANNING_PAGE
APPLIES_TO:
- ZPE-BUILD-058
- ZPE-BUILD-059
- FUTURE_REP_STATS_SOURCE_REVIEW
STATEMENT: Rep Stats is the rep-facing trusted personal analytics hub for holistic own-rep number review; Goals owns goal-planning behavior after B059.
RATIONALE: Rep Stats needs room for rich personal analytics without absorbing planning sandbox, workflow, formula, output, leaderboard, compensation, report/export, CRM, Allstate, or implementation authority.
ENFORCEMENT: Route Rep Stats analytics identity to B058 plus B060, route goal-planning behavior to B059 and goals source, and stop before implementation unless later current source and explicit human approval authorize a defined implementation target.

FINAL_INVARIANT:
B060 clarifies B058 only. It does not authorize implementation planning, implementation execution, route creation, route rename, app/runtime/frontend/backend changes, schema/API/auth/security/persistence, executable formulas, activity workflows, leaderboard scoring/ranking, compensation, reports/exports, CRM/Allstate integration, real data handling, PR approval, merge approval, auto-approval, or auto-merge.
