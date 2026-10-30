DOC_ID: ZPE-BUILD-060
DOC_TITLE: Rep Stats Analytics Clarification Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.6
CREATED_DATE: 2026-06-25
LAST_UPDATED: 2026-10-30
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

SELECTED_ADMIN_STATS_EXCEPTION: After separate adoption and bounded implementation invocation, the existing Stats page also permits a currently verified same-agency ADMIN to select one eligible Rep and consume that Rep's source-defined Stats. Every valid ADMIN sees the selector. An ADMIN with an eligible mapped personal Rep defaults to self; a non-participating ADMIN must explicitly select a verified target before any personal statistics appear. An ordinary REP remains own-only and receives no administrative selector. This is one standard Stats page, not an impersonated session, new Admin dashboard, aggregate view or private-planning consumer.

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

REPORT_ALIGNED_STATS_SOURCE_CANDIDATE:
This extension replaces the preceding first-package display/exclusion clauses after source adoption and a separate implementation invocation. The verified owner requested the actual Courtney/Sam August/September team-report statistics and explicitly directed unentered Activity to count as zero in Stats. Parent-verified report extraction supplies the reference structure and methods; this source does not claim that the drafting agent independently inspected the PDFs. COMP-002 owns exact formula/window/population semantics; ACTIVITY-006 owns metric meanings, and B073/B085/B087 plus GOALS-001/TIME-001 preserve input, calendar, goal and lifecycle boundaries. No conversation or source candidate itself approves runtime, publication, merge or deployment.

REPORT_ALIGNED_DISPLAY:
Expose primary activity/production, conversion/funnel, talk-time efficiency, reported households/bundles, premium/production value, daily performance, ordinary period comparisons and expandable calculation/source evidence as visible personal Stats sections. Promote useful averages and relationships rather than hiding them under dominant totals or Activity/Production tabs. One coordinated selected month/period context governs all sections; current Today/WTD/MTD shortcuts, if retained, cannot drift independently. Historical selected months use their own dated goal and full relevant calendar ranges. Totals and legitimate calculation results remain concise and readable; use tooltips/expandable evidence for formulas, zero-input assumption, dates, capacity, samples and sources. Small reporting coverage remains visible. Stats edits neither official goals nor private planning. The report/formula extension itself grants no selected-Rep authority; the separately adopted selected-ADMIN exception governs only its bounded same-agency consumer, never cross-agency analytics.

REPORT_ZERO_POLICY_AND_ENTERED_DAYS:
After a successful authoritative Activity read, missing dates and unentered fields contribute zero to Stats; confirmed empty periods display zero totals and zero averages with positive elapsed weighted scheduled capacity. Retain every elapsed eligible date at its working-hours/8 weight, including unentered dates. This statistical policy does not create Activity rows, prove no work/attendance, complete reporting, infer OOO, rewrite history or require explicit-zero/presence metadata. B085's positive-metric entered-day predicate remains unchanged for coverage and median/best-entered-day samples. Failed/loading/unauthorized/invalid or stale reads cannot become successful emptiness. Zero denominators remain not computable; missing official goals, configured zero and read failure stay distinct. The previously proposed field-presence redesign and inferred backfill are excluded.

REPORT_RELATIONSHIPS_AND_COMPARISON_CONTROLS:
Use COMP-002's pooled report relationships with distinct policies/items/households and correct currency/talk-hour units. Policy-to-quote is a recorded period ratio, not matched-customer probability, and may exceed 100%. H/B are submitted daily count sums, with no monthly deduplication or inferred bundle qualification; native FS referrals never alias historical Life Leads/Assets Uncovered. Generic halves are 1-15 / 16-end; prior-MTD/full-month windows are explicit. The current team-facing surface defers interactive high/low activity and selected-window concentration. Their COMP-002 pure formulas and tests may remain dormant; they do not require current controls or outputs. No Courtney/Sam threshold becomes a universal goal. Historical missing-input samples differ from the app's new zero policy; do not claim identical historical results. Display sample sizes and coverage. No generated coaching, causal conclusion or predictive insight is adopted.

REPORT_PREMIUM_PRECISION_AND_GOAL_HANDOFF:
The actual report precision requirement supports a bounded future-entry cents extension under B073 and COMP-002, through existing premium validation, normalization, review and persistence boundaries; it does not require a new field/store or reconstructed historical cents. Existing whole-dollar amounts and prior revisions remain unchanged by release. Selected-month official goal reads reuse dated histories under current own-Rep authority for personal Stats or the separately adopted B087 selected-ADMIN boundary for its explicit report target; the own-only endpoint/provider remains unchanged. The shared current-month Home/Stats projected finish expressly changes successful-empty Activity input to zero with valid required goal/calendar and positive capacity, preserving arithmetic and historical pyramid. Stats monthly Current SAI/attainment/remaining also use zero after confirmed empty reads. Unlisted Home pace/needed-rate and planner behavior remain unchanged.

REPORT_SCOPE_LIMITS_AND_OOO_HANDOFF:
This package includes report-style own-Rep month history, comparisons and the exact source-defined statistics, not Reports/Exports authority, customer matching, household identity deduplication, referral qualification, new manual production tracking, YTD expansion, achievements, automatic concentration, agency forecasts, scoring, compensation or security changes. Availability remains a personal calendar declaration, not HR/PTO/payroll approval. B087 separately supplies the minimal requested OOO usability correction with dates, Out all day, Half day, Partial day with blank working-hours input and contextual Full day restoration. The accepted Add weekend day checklist and underlying calendar/audit/conflict rules remain unchanged.

CURRENT_INTERACTIVE_ANALYSIS_DEFERRAL:
After adoption of this bounded source amendment and a separate runtime invocation, omit both High / low activity and Selected production window from current team-facing Rep Stats, including an ADMIN's personal Stats. This narrows only the preceding report extension's interactive threshold, outcome-timing and selected-production-window surface. Do not retain those controls, results or dedicated instructions in an ADMIN-only playground, alternate tab, query flag or replacement route. Pure analysis helpers, calculation definitions and isolated tests may remain for later work, without a current UI or new API consumer. Unused control state must not continue supplying hidden user-selected analysis to the page.

PRESERVED_PERSONAL_STATS_SURFACE:
Retain primary and calculated metrics, daily and clipped weekly breakdowns, median/best-day evidence, official goal benchmarks, ordinary current/prior MTD or full-month comparisons, and first-half/second-half comparisons. Preserve report month selection, readable date context, confirmed Activity refresh/navigation behavior, source evidence, zero/missing-input protections and every existing formula/population. Remove only evidence or guidance dedicated to the deferred interactive panels; do not hide unrelated calculation methods or failure/freshness distinctions. The interactive-analysis deferral itself introduces no selected-Rep authority. The separately adopted SELECTED_ADMIN_STATS_EXCEPTION permits only its explicitly bounded same-agency administrative consumer; no cross-agency authority follows.

FUTURE_ANALYSIS_CONCEPT_ONLY:
System-observed analysis or reporting is a future product concept requiring its own definition and invocation. This amendment adopts no monitoring, scheduled job, generated insight, notification, automated concentration, coaching, causal conclusion or forecast. It does not replace the removed panels with an automatically running analysis feature.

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
Wrong, stale, unresolved, unavailable, invalidated, recalculation-pending or not-computable inputs remain protected. The expressly scoped report zero policy supplies statistical zero for unentered Activity only after a successful current authoritative read; it does not convert failed reads or missing goals into zero.

TRUSTED_NUMBERS_RULE:
Rep Stats must not present placeholders, demo/fallback or stale values as real. The report zero policy is an explicit statistical input assumption for successfully read unentered Activity, disclosed in calculation evidence, not a claim of saved source zeros, completed reporting or attendance.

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
For the report-aligned candidate read COMP-002.DERIVED_METRIC_CALCULATION_SEMANTICS for formulas, zero policy, windows, distributions, samples and precision; ACTIVITY-006 for submitted metric meanings; B073 for future premium cents; and GOALS-001/B087 for selected-month goals, existing weighted calendar and shared official projection. Only the named Stats consumption and successful-empty shared-projection input exception changes; unlisted consumers retain their methods. OUTPUT-002 protections remain authoritative for actual failed/unavailable input and unresolved goals. No presence metadata or historical backfill is required.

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
Zero means source-defined zero only, including the express report statistical treatment of unentered Activity after a successful read. It never replaces unavailable, unauthorized, invalid, stale, ineligible, recalculation-pending or failed-read state, missing official goals, or zero denominators. Activity entered-day/history meaning remains B085-owned.

PROTECTED_STATE_RULE:
Freshness labels must preserve source, period, scope, and update context without implying synchronization completion, report readiness, export readiness, leaderboard readiness, compensation readiness, CRM readiness, Allstate readiness, visibility authorization, action authorization, or workflow completion.

SELECTED_STATS_CONTEXT: Bind roster eligibility, Activity inputs, dated official goals, selected and comparison calendars/availability/holidays, cached results and asynchronous reads to actor, agency, current capability context, selected Rep and report period. Reject stale or mismatched responses before rendering; an unselected target or failed/denied/incomplete read is not an empty zero report. Preserve the existing period selector, tab memory, formulas, rounding, confirmed-empty zero policy, missing-goal distinction and Activity-to-Stats refresh on route entry and visible return. A Rep selection introduces no new period-reset rule and changes no global personal Home/Goals/planner identity.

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
BOUNDARY: Except for the separately adopted SELECTED_ADMIN_STATS_EXCEPTION and its existing catalogued, server-verified authority under B087, Rep Stats creates no manager/admin view, cross-rep access or elevated action. The exception supplies read-only selected-Rep analytics, never aggregate Stats, Activity mutation, private planning, report/export or cross-agency authority.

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
- Confirmed empty Activity yields zero Stats totals and 0.0 daily rates with positive capacity, coverage 0/N, and zero shared current-month official projection with valid required inputs. It does not create rows or change B085 entered days. Failed reads and zero capacity remain protected.
- Unentered premium counts as zero in Stats; positive item denominators may yield zero premium/item. Both carrier lanes remain distinct and zero denominators are unavailable. Activity required-detail feedback remains independent; pool sums before division.
- WTD spanning two months reads both scoped calendar/availability ranges. Reload, month rollover, changed Rep/agency, stale response, concurrent edits, retry and failed reads preserve correct context and protected states.
- Selected-month official goals remain historical. Goal 40 and confirmed empty Stats Activity yield SAI 0, attainment 0%, remaining 40; goal 0 is configured with unavailable percentage. Missing goal/read failure stay distinct. Shared Home/Stats empty-input projection is 0 with valid required inputs/positive capacity; historical pyramid, other pace/needed-rate, planner and agency forecast remain unchanged.
- Populated desktop walkthroughs verify all report sections and independently expected useful calculations, one coordinated period, accessible evidence and keyboard operation, rather than only layout fit or formulas present behind Activity/Production tabs. No production-data tests are implied.
- An explicit 2-hour day contributes 0.25 and the 4-hour shortcut contributes 0.5. Validate 0, 0.01, 2, 2.5, 4, 7.75 and 8; reject blank, nonfinite, negative, over-8 and excess-precision hours without silently changing input. A future normalization policy cannot reinterpret stored declaration context.
- Activity gear contains only the two named entry items and no long date list. Both popups preserve keyboard/focus and correct month/Rep scope. Weekend/holiday checklist includes visible saved/draft dates, deduplicates weekend holidays and never infers selection from metrics.
- Multi-date availability and working-date Add each save atomically for one verified Rep/month. One invalid or conflicted date saves none; lost-response retry replays the same whole batch; context changes cannot attach its result to another Rep/month. Activity, drafts and independent calendar declarations survive cancellation, reload, failed save, selection removal and re-add.
- A future OOO/2-hour date and an added future weekend/holiday adjust only total planned monthly Rep capacity until their dates arrive. Elapsed daily-rate denominators and recorded actuals remain unchanged before arrival. At agency-date rollover the saved weight enters elapsed capacity exactly once; future calls/production saves remain rejected throughout. Future date visibility does not authorize Activity input, create a zero row or infer reporting completion.


REPORT_ALIGNED_ACCEPTANCE:
- All eight report sections expose useful recorded calculations. Pooled policy-to-quote, talk-hour units, currency per 100 calls, H/B sum semantics and native FS labels match COMP-002 without customer matching or qualification claims.
- Monthly/weekly/daily sums, median entered day, tie-aware best day and weekly capacity reconcile; the main average retains every elapsed weighted scheduled date. Empty entered samples have no invented best date.
- Current versus prior MTD, complete-month comparisons and 1-15 / 16-end halves show exact windows, capacity and coverage. High/low activity and selected-production-window controls/results are absent from current team-facing Stats, including ADMIN personal Stats; their pure helpers may remain dormant without altering ordinary comparisons.
- Future premium cents survive input, review, save and reload; edits 100.25 to 100.49 are real changes, excessive precision is rejected, and existing whole-dollar history remains intact without backfill.
- Corrections and read refreshes update affected sections without stale account/Rep/month results. Optional failed comparisons do not hide confirmed current totals; failed current sources never become zero.
- OOO date selection, Out all day, Half day and blank-input Partial day are understandable end to end, with contextual restoration and unchanged weekend flow. Existing conflict/retry/audit, keyboard, calendar separation and future-Activity denials remain.

INTERACTIVE_ANALYSIS_DEFERRAL_ACCEPTANCE:
- Rep and ADMIN personal Stats expose neither deferred panel, its controls/results, dedicated parameter instructions nor an alternate interactive entry. No automatic replacement or new API is introduced.
- Core metrics, daily/weekly views, current/prior and first-half/second-half comparisons retain their independently expected values, dates, coverage and protected states. Native report/date inputs and all calculation semantics remain unchanged.
- Activity save then Stats return still reflects confirmed recent input without stale Rep/month results. Removing analysis control state preserves ordinary report selection and read/refresh lifetime.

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
