DOC_ID: ZPE-BUILD-058
DOC_TITLE: Rep Stats Page Definition Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.2
CREATED_DATE: 2026-06-23
LAST_UPDATED: 2026-06-25
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- REP_STATS_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION
- REP_FACING_TRUSTED_PERSONAL_ANALYTICS_HUB
- REP_STATS_ANALYTICS_CLARIFICATION
- PERSONAL_PERFORMANCE_DETAIL_DISPLAY_BOUNDARY
- SOLD_ALLSTATE_ITEMS_DETAIL_DISPLAY_BOUNDARY
- SUPPORTING_ACTIVITY_METRIC_DETAIL_BOUNDARY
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
- PERSONAL_TREND_CONTEXT_BOUNDARY
- PROTECTED_STATE_AND_FRESHNESS_DISPLAY_BOUNDARY
- ADJACENT_PAGE_HANDOFF_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- REP_STATS_PAGE_DEFINITION_PURPOSE
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- REP_STATS_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- REP_STATS_AUDIENCE_AND_JOB_TO_BE_DONE
- REP_STATS_RELATIONSHIP_TO_REP_HOME
- REP_STATS_REQUIRED_DISPLAY_COMPOSITION
- REP_STATS_ALLOWED_VALUES_AND_METRIC_FAMILIES
- REP_STATS_USER_DECISIONS_SUPPORTED
- REP_STATS_INPUT_SIGNAL_BOUNDARIES
- REP_STATS_PERIOD_TIME_CONTEXT_BOUNDARIES
- REP_STATS_GROUPING_AND_FILTERING_BOUNDARIES
- REP_STATS_CHART_AND_TREND_BLOCK_BOUNDARIES
- REP_STATS_PERSONAL_BESTS_BOUNDARIES
- REP_STATS_ACHIEVEMENTS_AND_MILESTONES_BOUNDARIES
- REP_STATS_SELF_COMPARISON_BOUNDARIES
- REP_STATS_COMPLEX_ANALYTICS_OUTPUT_BOUNDARIES
- TRUSTED_NUMBERS_SURFACE_AND_ACCURACY_DISCIPLINE
- CALCULATION_METHODOLOGY_BOUNDARY
- METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY
- REP_STATS_PERSONAL_PERFORMANCE_TREND_BOUNDARIES
- PROTECTED_STATE_AND_FRESHNESS_BEHAVIOR
- GOAL_BENCHMARK_AND_FOCUS_LAYER_BOUNDARIES
- NO_INSIGHT_SUMMARY_BOUNDARY
- LEADERBOARD_COMPARISON_NON_OWNERSHIP_BOUNDARY
- ACTIVITY_WORKFLOW_NON_OWNERSHIP_BOUNDARY
- GOALS_NON_OWNERSHIP_BOUNDARY
- OUTPUT_REPORT_EXPORT_NON_OWNERSHIP_BOUNDARY
- AUTHORIZATION_VISIBILITY_ACTION_RISKS
- ADJACENT_PAGE_HANDOFFS
- FUTURE_COMPUTATION_DATA_AUTHORITY_NEEDS
- EXPLICIT_BLOCKED_BEHAVIOR
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- PAGE_ROUTE
- DURABLE_PAGE_SHELL
- NAVIGATION_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- DATA_COLLECTION_DESIGN
- API_CONTRACTS
- SERVER_ACTIONS
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- OFFICIAL_ACTIVITY_WORKFLOW
- ACTIVITY_TRACKING_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- LATE_OR_HISTORICAL_ACTIVITY_WORKFLOW
- ACTIVITY_AUDIT_WORKFLOW
- OFFICIAL_GOAL_MUTATION
- OFFICIAL_FORMULAS
- TREND_FORMULAS
- PROJECTION_ENGINE
- CLOSE_RATIO_FORMULAS
- WHAT_IT_TAKES_FORMULAS
- LEADERBOARD_RANKING
- LEADERBOARD_SCORING
- COMPETITION_SCORING
- COMPENSATION_BONUS_PAYOUT_OR_PAY_PLAN_LOGIC
- SHARED_DASHBOARD_TRUTH
- REPORTS
- EXPORTS
- CRM_INTEGRATION
- ALLSTATE_INTEGRATION
- PRODUCTION_INGESTION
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
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
- 20-build-readiness/evidence/B044_POST_B042_NEXT_STEP_ROUTING_DECISION.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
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
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-060

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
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
- PERSONAL_PERFORMANCE_DETAIL
- REP_HOME_HANDOFF
- PROTECTED_STATES
- SOURCE_ONLY
- NON_AUTHORIZATION

---

SECTION_ID: REP_STATS_PAGE_DEFINITION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- REP_STATS_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-058 defines the source-only page definition contract for Rep Stats, a future rep-facing trusted personal analytics hub that helps a rep inspect holistic own-rep numbers, period views, metric breakdowns, charts, personal bests, achievements, self-comparison, protected states, and source-defined complex analytics outputs after Rep Home without creating a route, page shell, app code, schema, API, auth, official formulas, workflows, reports, exports, leaderboard truth, compensation logic, CRM behavior, Allstate integration, or implementation approval.

SKELETON_CHECKPOINT:
This source creates a bounded Rep Stats page definition with identity, audience, job-to-be-done, Rep Home relationship, display composition, allowed metric families, supported user decisions, input signal boundaries, period views, grouping and filtering, metric family organization, charts and trend blocks, personal bests, achievements and personal milestones, compared-to-myself self-comparison, complex analytics output boundaries, trusted numbers surface discipline, calculation methodology boundaries, metric-definition non-duplication, no-insight-summary boundaries, protected states, adjacent page handoffs, future source needs, explicit blocked behavior, acceptance criteria, and final non-authorization rule.

GOALS:
- DEFINE_REP_STATS_PAGE_IDENTITY
- DEFINE_REP_STATS_AUDIENCE_AND_JOB_TO_BE_DONE
- DEFINE_REP_STATS_RELATIONSHIP_TO_REP_HOME
- DEFINE_REP_STATS_REQUIRED_DISPLAY_COMPOSITION
- DEFINE_REP_STATS_ALLOWED_DISPLAY_VALUE_FAMILIES
- DEFINE_REP_STATS_AS_TRUSTED_PERSONAL_ANALYTICS_HUB
- DEFINE_REP_STATS_PERIOD_GROUPING_FILTERING_AND_METRIC_FAMILY_BOUNDARIES
- DEFINE_REP_STATS_CHART_PERSONAL_BEST_ACHIEVEMENT_SELF_COMPARISON_AND_COMPLEX_ANALYTICS_BOUNDARIES
- DEFINE_REP_STATS_GOAL_BENCHMARK_ONLY_CONTEXT
- SEPARATE_REP_STATS_FROM_GOALS_PAGE_PLANNING_RESPONSIBILITY_AFTER_B059
- DEFINE_REP_STATS_TRUSTED_NUMBERS_SURFACE_DISCIPLINE
- DEFINE_REP_STATS_PROTECTED_STATE_BEHAVIOR
- DEFINE_REP_STATS_ADJACENT_PAGE_HANDOFFS
- NAME_FUTURE_SOURCE_NEEDS_WITHOUT_IMPLEMENTATION_APPROVAL
- PREVENT_FORMULA_WORKFLOW_LEADERBOARD_COMPENSATION_REPORT_EXPORT_AND_SCHEMA_DRIFT

NON_GOALS:
- DEFINE_ROUTE_OR_DURABLE_PAGE_SHELL
- DEFINE_FRONTEND_OR_BACKEND_IMPLEMENTATION
- DEFINE_FIRESTORE_SCHEMA_OR_API_CONTRACTS
- DEFINE_AUTHENTICATION_AUTHORIZATION_SECURITY_RULES_OR_ROUTE_GUARDS
- DEFINE_OFFICIAL_FORMULAS_TRENDS_PROJECTIONS_OR_CLOSE_RATIO_CALCULATIONS
- DEFINE_GROUPING_FILTERING_UI_QUERY_ROUTE_STATE_OR_PERSISTENCE
- DEFINE_CHART_UI_AGGREGATION_QUERY_OR_VISUALIZATION_LIBRARY_IMPLEMENTATION
- DEFINE_PERSONAL_BEST_ACHIEVEMENT_SELF_COMPARISON_OR_COMPLEX_ANALYTICS_FORMULAS
- DEFINE_GENERATED_INSIGHT_SUMMARIES_COACHING_SUMMARIES_ACTION_RECOMMENDATIONS_OR_PRIVATE_PLANNING_ADVICE
- DEFINE_ACTIVITY_WORKFLOW_TRACKING_CORRECTION_LATE_HISTORY_OR_AUDIT_BEHAVIOR
- DEFINE_LEADERBOARD_RANKING_SCORING_COMPETITION_OR_COMPENSATION
- DEFINE_REPORTS_EXPORTS_CRM_OR_ALLSTATE_INTEGRATION
- AUTHORIZE_IMPLEMENTATION_PLANNING_EXECUTION_APPROVAL_MERGE_OR_AUTO_MERGE

DOCTRINE:
Rep Stats page definition is a product-surface source contract only. It may identify what a future Rep Stats page must help a rep understand, but it does not authorize implementation or promote any adjacent value into official formula, workflow, output, authorization, reporting, leaderboard, compensation, CRM, or integration truth.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY_RULE:
This contract is source-only and does not authorize page route creation, durable shell creation, React component work, CSS work, data models, Firestore collections, API routes, server actions, authentication, authorization, security rules, route guards, package changes, dependency changes, tests, generated inventory commits, deployment, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

BOUNDARY_RULE:
Workflow success, validation success, branch creation, commit creation, and pull request creation are evidence only and do not approve this source, promote the source, approve implementation planning, approve implementation execution, approve merge, or approve product behavior.

BOUNDARY_RULE:
Future implementation work may cite this contract only after human review and after the then-current repository routing confirms a defined target scope.

FINAL_RULE:
If a future request treats B058 as approval to build the Rep Stats route, shell, data layer, auth layer, formula layer, workflow layer, reports, exports, leaderboard, compensation, CRM, Allstate integration, or production ingestion, the request must be classified as outside B058 authority and routed to owning source plus explicit human approval.

---

SECTION_ID: REP_STATS_PAGE_IDENTITY_AND_LIFECYCLE_STATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_STATS_PAGE_DEFINITION
- PAGE_LIFECYCLE_STATE

PAGE_IDENTITY:
PAGE_NAME: Rep Stats
PAGE_CATEGORY: REP_FACING_TRUSTED_PERSONAL_ANALYTICS_HUB
PRIMARY_ACTOR: REP
PRIMARY_VISIBILITY_INTENT: OWN_OPERATIONAL_VISIBILITY
PRIMARY_PERIOD_CONTEXT: TODAY_WEEK_TO_DATE_MONTH_TO_DATE_YEAR_TO_DATE_WITH_FUTURE_SOURCE_DEFINED_PERIOD_VIEWS
PAGE_LIFECYCLE_STATE: DEFINED_SOURCE_ONLY_NOT_SHELL_READY

IDENTITY_RULE:
Rep Stats is the rep-facing trusted personal analytics hub for holistic own-rep number review.

IDENTITY_RULE:
Rep Stats is numbers-heavy by design and exists for reps who want detailed visibility into their own source-defined numbers.

IDENTITY_RULE:
Rep Stats organizes source-defined rep metrics across Today, week to date, month to date, year to date, and future source-defined period views; supports grouping, filtering, charts, personal bests, achievements, self-comparison, and complex source-defined analytics outputs; and treats displayed values with report-level accuracy discipline without becoming a Reports/Exports authority source.

IDENTITY_RULE:
Rep Stats should represent source-defined personal number questions that do not belong to Goals, Activity Review, Leaderboard, Reports/Exports, Manager Home, Admin, CRM, or Allstate integration.

IDENTITY_RULE:
Rep Stats may be detail-rich and analytics-heavy, but it must remain organized, source-safe, trust-sensitive, and bounded to page-definition responsibility.

IDENTITY_RULE:
Rep Stats is not Rep Home, not Activity Review, not Goals, not Leaderboard, not Reports, not Exports, not Manager Dashboard, not Admin Dashboard, not CRM, not Allstate integration, and not an implementation target by itself.

IDENTITY_RULE:
Rep Stats may be considered a future page shell candidate only after this source is reviewed and a later approved source or human instruction defines exact route, shell, and implementation scope.

LIFECYCLE_RULE:
The current lifecycle state is source-defined page contract only. It is not route-ready, shell-ready, data-ready, auth-ready, schema-ready, formula-ready, report-ready, or implementation-ready.

---

SECTION_ID: REP_STATS_AUDIENCE_AND_JOB_TO_BE_DONE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_STATS_AUDIENCE
- JOB_TO_BE_DONE

AUDIENCE:
Primary audience is the rep reviewing that rep's own operational performance context.

AUDIENCE_BOUNDARY:
Manager, admin, agency, viewer, export, public, cross-rep, CRM, and Allstate contexts are not owned by this page definition.

JOB_TO_BE_DONE:
Rep Stats helps a rep answer: "What do my own numbers show in source-defined detail, how do they look by period, metric family, chart, personal best, achievement, self-comparison, or complex analytics output, which values are trustworthy or protected, and where should I go if I need goal planning, activity review, comparison, reporting, or source correction context?"

SUPPORTED_DECISION:
- Understand personal current-period performance detail.
- Inspect Sold Allstate Items as the primary personal performance detail anchor where source-defined.
- Inspect supporting activity metric context without converting it into workflow assignment.
- Review Today, week-to-date, month-to-date, year-to-date, and future source-defined period views.
- Review source-defined grouping, filtering, metric-family organization, chart, trend, personal-best, achievement, self-comparison, and complex analytics context.
- Compare current own-rep performance to source-defined personal history, personal average, or personal best when calculation method and protected-state behavior are source-defined.
- Use official goal values only as lightweight metric benchmarks where source-defined, such as `28 / 40 official monthly goal`.
- Notice protected or stale values before relying on them.
- Decide whether to open Activity Review for history, corrections, late entries, or audit context.
- Decide whether to open Goals for official-goal planning, private planning target editing, what-it-takes output, baseline-window controls, planning assumptions, or reset context.
- Decide whether to return to Rep Home for daily focus.
- Decide whether a future Leaderboard, Report, or Export handoff is needed after owning source exists.

NOT_SUPPORTED_DECISION:
- Assign work to the rep.
- Require a task, follow-up, or workflow action.
- Approve or reject activity.
- Mutate official goals.
- Edit private planning targets.
- Run what-it-takes projections, baseline-window planning controls, planning assumptions, or planning reset.
- Publish private planning context.
- Rank, score, compensate, or bonus a rep.
- Tell the rep what to do through generated insight summaries, coaching summaries, action recommendations, next-best-action language, formal coaching statements, manager-style interpretations, or private planning advice.
- Create a report, export, CRM update, Allstate update, or production ingestion action.

---

SECTION_ID: REP_STATS_RELATIONSHIP_TO_REP_HOME
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_HOME_HANDOFF
- ADJACENT_PAGE_BOUNDARY

RELATIONSHIP_RULE:
Rep Home remains the daily operating surface and owns first-glance daily focus, today-oriented summary, compact context, and B055 focus interpretation routing.

RELATIONSHIP_RULE:
Rep Stats owns deeper personal performance detail after Rep Home handoff. It may explain the source-safe detail behind performance context, but it must not absorb Rep Home's daily focus responsibility or override the B055 one-primary-focus interpretation layer.

RELATIONSHIP_RULE:
Rep Home may hand off to Rep Stats when the rep needs more detail than a daily summary should carry.

RELATIONSHIP_RULE:
Rep Stats must not become a second Rep Home, a task queue, a coaching-command surface, a manager assignment surface, a workflow execution surface, or a leaderboard-driven focus surface.

LANGUAGE_BOUNDARY:
Rep Stats may use explanatory language such as "Review your detail", "See the values behind the summary", "Some values need review", and "Open Activity Review if the history needs attention."

LANGUAGE_BOUNDARY:
Rep Stats must not use authority language such as "You must complete", "Manager approved", "Official assignment", "Required task", "Leaderboard says", "Compensation impact", "Bonus qualification", "Allstate submission", or "report-ready truth" unless a future owning source explicitly approves that behavior.

---

SECTION_ID: REP_STATS_REQUIRED_DISPLAY_COMPOSITION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REQUIRED_DISPLAY_COMPOSITION
- PERSONAL_PERFORMANCE_DETAIL_DISPLAY_BOUNDARY

DISPLAY_SECTION:
SECTION_NAME: REP_CONTEXT_AND_PERIOD_HEADER
PURPOSE: Identify the selected own-rep context, current period context, and visible source/freshness status for the page.
BOUNDARY: Identity context, lifecycle status, period key, and freshness indicators are display context only and do not authorize visibility, action, route access, schema, or workflow behavior.

DISPLAY_SECTION:
SECTION_NAME: SOLD_ALLSTATE_ITEMS_DETAIL
PURPOSE: Present Sold Allstate Items as a primary source-routed personal analytics anchor where the value, official goal benchmark context, and calculation semantics are source-defined.
BOUNDARY: This section does not define item formulas, goal targets, close ratio, projection math, payout logic, competition scoring, leaderboard points, CRM updates, Allstate integration, or official workflow status.

DISPLAY_SECTION:
SECTION_NAME: SUPPORTING_ACTIVITY_METRICS
PURPOSE: Present source-safe supporting activity metrics such as calls, policy quotes, talk time minutes, sold policies, pyramid-related references, and other cataloged metrics when source-defined.
BOUNDARY: This section consumes activity metric identity and business meaning from ZPE-ACTIVITY-006 and does not define activity entry, correction, late entry, audit, reconciliation, or official completion workflow.

DISPLAY_SECTION:
SECTION_NAME: PERIOD_VIEWS
PURPOSE: Organize source-defined metrics across Today, week to date, month to date, year to date, and future source-defined period views.
BOUNDARY: Period views do not authorize date-range picker implementation, route state, UI state, database queries, indexes, storage, aggregation, or formula behavior.

DISPLAY_SECTION:
SECTION_NAME: GROUPING_AND_FILTERING_CONTEXT
PURPOSE: Organize source-defined analytics by period, metric family, time grain, metric type, and future source-defined grouping/filtering categories.
BOUNDARY: Grouping and filtering are page concepts only. They do not define UI controls, dropdowns, tabs, query parameters, route state, frontend state, database queries, Firestore indexes, persistence, cache behavior, or implementation.

DISPLAY_SECTION:
SECTION_NAME: METRIC_FAMILY_ORGANIZATION
PURPOSE: Organize source-defined metrics into production, activity, efficiency, consistency, pyramid-related, trend, and complex analytics output families where source-defined.
BOUNDARY: Metric families organize review and do not redefine metric identity, formula semantics, goal ownership, workflow behavior, reporting truth, export truth, leaderboard truth, compensation truth, CRM state, Allstate state, schema, or implementation.

DISPLAY_SECTION:
SECTION_NAME: CHART_AND_TREND_BLOCKS
PURPOSE: Reserve future source-defined visual analytics blocks for calls, quotes, talk time, items, sold policies, current-versus-prior period context, YTD trend, month/year progress, activity mix, production mix, and personal trend displays.
BOUNDARY: Chart and trend blocks do not define chart implementation, visualization library, UI component, chart formula, trend formula, aggregation implementation, database query design, route state, or persistence.

DISPLAY_SECTION:
SECTION_NAME: PERSONAL_BESTS
PURPOSE: Show own-rep historical personal bests where metric, period, calculation method, freshness, and protected-state behavior are source-defined.
BOUNDARY: Personal bests are not leaderboard rank, competition points, compensation, bonus qualification, manager approval, official reports, export truth, or cross-rep comparison.

DISPLAY_SECTION:
SECTION_NAME: ACHIEVEMENTS_AND_MILESTONES
PURPOSE: Show future source-defined personal achievements and milestones such as new personal highs, source-defined milestone thresholds, or source-defined consistency patterns.
BOUNDARY: Achievements are personal own-rep analytics by default and do not create badges, points, rewards, bonuses, compensation, leaderboard scoring, competition scoring, manager approval, or gamification authority.

DISPLAY_SECTION:
SECTION_NAME: COMPARED_TO_MYSELF
PURPOSE: Show source-defined self-comparison such as today versus average day, this week versus last week, this month versus last month, current period versus personal average, and current period versus personal best.
BOUNDARY: Self-comparison is personal analytics only and is not cross-rep comparison, leaderboard ranking, manager scoring, compensation logic, bonus logic, or report/export truth.

DISPLAY_SECTION:
SECTION_NAME: COMPLEX_ANALYTICS_OUTPUTS
PURPOSE: Reserve space for source-defined complex analytics outputs such as working-day averages, activity-to-production relationships, pace versus prior period, consistency measures, variability, best-period comparisons, personal trend indicators, workday-adjusted pace, and source-defined advanced performance measures.
BOUNDARY: Complex analytics outputs require source-defined formula semantics, calculation method, period window, denominator, rounding, freshness, and protected-state behavior before display. This section does not define formulas, algorithms, projection engines, or recommendations.

DISPLAY_SECTION:
SECTION_NAME: METRIC_BENCHMARK_CONTEXT
PURPOSE: Show official goal values only as lightweight benchmarks attached to relevant metrics, such as `28 / 40 official monthly goal`.
BOUNDARY: Metric benchmark context does not create official goal setup, goal mutation, private planning target editing, what-it-takes projection, baseline-window control, planning assumption, planning reset, or manager/admin goal workflow behavior.

DISPLAY_SECTION:
SECTION_NAME: PROTECTED_STATES_AND_FRESHNESS
PURPOSE: Preserve unknown, unavailable, unresolved, ineligible, stale, not-entered, not-yet-updated, and not-computable states before display interpretation.
BOUNDARY: Protected states must not be collapsed into zero or current official truth.

DISPLAY_SECTION:
SECTION_NAME: ADJACENT_HANDOFFS
PURPOSE: Give source-safe exits to Rep Home, Activity Review, Goals, future Leaderboard, future Reports, and future Exports.
BOUNDARY: Handoff visibility does not create implementation routes, action authority, shared output approval, report/export behavior, or cross-page navigation code.

COMPOSITION_RULE:
Rep Stats should be detail-rich compared with Rep Home, but detail richness does not authorize dense implementation, query design, data schema, route structure, component design, or runtime performance decisions.

COMPOSITION_RULE:
Rep Stats is numbers-heavy by design, but analytics richness must remain source-safe, organized, protected-state-aware, and bounded by owning source for metric identity, formulas, workflow, authorization, output, reports, exports, leaderboard, compensation, CRM, Allstate, and implementation behavior.

---

SECTION_ID: REP_STATS_ALLOWED_VALUES_AND_METRIC_FAMILIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ALLOWED_VALUES
- METRIC_FAMILY_BOUNDARY

ALLOWED_VALUE_FAMILY:
FAMILY_ID: OWN_REP_CONTEXT
SOURCE_BOUNDARY: ZPE-IDENTITY-001, ZPE-LIFECYCLE-001, and ZPE-LIFECYCLE-002 own actor/rep mapping, roster/rep status, and read-model boundary meaning.
DISPLAY_USE: May identify which own-rep context the page is describing when visibility is otherwise authorized.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: PERIOD_CONTEXT
SOURCE_BOUNDARY: ZPE-TIME-001 owns operational date, period key, workday, and temporal primitive meaning.
DISPLAY_USE: May identify Today, week-to-date, month-to-date, year-to-date, and future source-defined historical or custom period context.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: SOLD_ALLSTATE_ITEMS
SOURCE_BOUNDARY: ZPE-ACTIVITY-006 owns business metric identity and meaning; ZPE-GOALS-001 owns official goal-bearing status; ZPE-COMP-002 owns formula semantics; ZPE-OUTPUT-002 owns derived output consumption.
DISPLAY_USE: Primary personal performance detail anchor where upstream source-defined values exist.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: PRODUCTION_METRICS
SOURCE_BOUNDARY: ZPE-ACTIVITY-006 owns metric catalog meaning for calls, talk time minutes, policy quotes, sold policies, sold item families, premium families, household families, financial services referrals, and pyramid hit reference.
DISPLAY_USE: Source-defined production metric context such as Sold Allstate Items, sold policies, and future source-defined production metrics without workflow, report, export, leaderboard, compensation, CRM, or Allstate ownership.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: ACTIVITY_METRICS
SOURCE_BOUNDARY: ZPE-ACTIVITY-006 owns metric catalog meaning for calls, quotes, talk time minutes, sold policies, Sold Allstate Items, pyramid-related metric references, and future source-defined activity metrics.
DISPLAY_USE: Supporting personal activity/performance analytics context without activity entry, correction, late-entry, audit, reconciliation, or workflow ownership.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: EFFICIENCY_METRICS
SOURCE_BOUNDARY: ZPE-COMP-002 and ZPE-OUTPUT-002 own calculation method and derived output consumption when efficiency values are source-defined.
DISPLAY_USE: Future source-defined efficiency analytics only; Rep Stats does not define conversion, close-ratio, denominator, rounding, weighting, or executable calculation.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: CONSISTENCY_METRICS
SOURCE_BOUNDARY: ZPE-COMP-002 and ZPE-OUTPUT-002 own calculation method and derived output consumption when consistency values are source-defined.
DISPLAY_USE: Future source-defined consistency analytics only; Rep Stats does not define streak, variance, volatility, smoothing, weighting, or executable calculation.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: PYRAMID_RELATED_METRICS
SOURCE_BOUNDARY: ZPE-ACTIVITY-006 owns metric identity and ZPE-GOALS-001 owns pyramid goal context where source-defined.
DISPLAY_USE: Future source-defined pyramid-related personal analytics context without defining goal setup, official activity workflow, scoring, ranking, or compensation.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: TREND_METRICS
SOURCE_BOUNDARY: ZPE-COMP-002 and ZPE-OUTPUT-002 own trend formula semantics, derived output consumption, freshness, and protected-state behavior when trend values are source-defined.
DISPLAY_USE: Source-defined personal trend context without defining trend formulas, chart formulas, smoothing, moving averages, weighting, projections, close ratios, conversion ratios, or trend scoring.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: COMPLEX_ANALYTICS_OUTPUTS
SOURCE_BOUNDARY: ZPE-COMP-002 and ZPE-OUTPUT-002 own complex calculation methods, windows, denominators, rounding, freshness, protected states, and output consumption status.
DISPLAY_USE: Source-defined complex analytics outputs only; Rep Stats does not define formulas, algorithms, projection engines, or recommendations.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: METRIC_BENCHMARK_CONTEXT
SOURCE_BOUNDARY: ZPE-GOALS-001 owns official goals and goal target values; ZPE-GOALS-002 owns private planning target and projection sandbox boundaries; ZPE-BUILD-059 owns Goals page planning behavior.
DISPLAY_USE: May show official goal values only as lightweight metric benchmarks where source-defined and authorized, such as `28 / 40 official monthly goal`. Must not show or edit private planning targets as Rep Stats-owned behavior.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: DERIVED_OUTPUT_FRESHNESS_CONTEXT
SOURCE_BOUNDARY: ZPE-OUTPUT-002 owns derived-value shared output consumption and freshness labeling boundaries.
DISPLAY_USE: May label or suppress derived context according to source-defined status, scope, and freshness.

METRIC_DEFINITION_RULE:
Rep Stats consumes source-defined and team-standard metric identity. It does not redefine what counts as a call, quote, talk time minute, Sold Allstate Item, policy, pyramid-related metric, or other team-standard metric.

METRIC_DEFINITION_RULE:
If a metric's identity is disputed or undefined in source, the result is a source gap, not local Rep Stats invention.

EXCLUDED_VALUE_FAMILY:
- LEADERBOARD_RANK_POINTS_SCORE_OR_STANDING_TRUTH
- COMPENSATION_BONUS_PAYOUT_PAY_PLAN_OR_COMMISSION_VALUE
- REPORT_READY_OR_EXPORT_READY_TRUTH
- CRM_RECORD_OR_ALLSTATE_INTEGRATION_VALUE
- PRODUCTION_INGESTION_STATE
- MANAGER_APPROVAL_STATE
- TASK_QUEUE_OR_WORKFLOW_ASSIGNMENT_STATE
- PRIVATE_PLANNING_TARGET_EDITING_STATE
- WHAT_IT_TAKES_PROJECTION_SANDBOX_STATE
- ACTIVITY_CORRECTION_OR_RECONCILIATION_STATE

---

SECTION_ID: REP_STATS_INPUT_SIGNAL_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- INPUT_SIGNAL_BOUNDARY
- SOURCE_HANDOFFS

INPUT_SIGNAL_RULE:
Rep Stats may consume source-defined display values, protected states, period context, own-rep context, and handoff labels. It must not define the systems, schemas, APIs, calculations, workflows, integrations, security rules, or runtime sources that provide those values.

INPUT_SIGNAL_RULE:
Implementation evidence under `app/src/roster-rep-status/**` is non-controlling prototype evidence. It may show existing local/synthetic handoff language but must not define Rep Stats doctrine, product behavior, production data, schema, route, formula, auth, or official output truth.

INPUT_SIGNAL_RULE:
If a future Rep Stats display needs an input not defined by active source, the correct result is a source gap, not local invention.

INPUT_SIGNAL_RULE:
Input freshness must remain visible when the value could affect interpretation. Unknown, unavailable, stale, unresolved, ineligible, not-entered, not-yet-updated, and not-computable signals must not become zero-valued truth.

---

SECTION_ID: REP_STATS_PERIOD_TIME_CONTEXT_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERIOD_TIME_CONTEXT
- TEMPORAL_HANDOFF_BOUNDARY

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

TIME_RULE:
Rep Stats may use Today, week-to-date, month-to-date, year-to-date, daily period key, weekly period key, monthly period key, yearly period key, workday context, and optional future source-defined historical or custom period context only through ZPE-TIME-001 and consumer-owned source behavior.

TIME_RULE:
Rep Stats does not define workday calculation, weighted workday use, holiday handling, OOO handling, close windows, late-entry windows, reset behavior, goal period behavior, projection reset behavior, or remaining-capacity formulas.

TIME_RULE:
Historical or recent context must identify whether it is personal display context, source-defined formula output, private planning context, or shared output context.

BLOCKED_TIME_CLAIM:
Do not infer that a period selector, trend label, date range, or recent-window label approves database querying, aggregation math, formula definitions, history reconstruction, report generation, export generation, or route implementation.

---

SECTION_ID: REP_STATS_GROUPING_AND_FILTERING_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GROUPING_AND_FILTERING_BOUNDARY
- METRIC_FAMILY_BOUNDARY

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
Rep Stats may group or filter source-defined analytics conceptually, but grouping and filtering do not define UI controls, dropdowns, tabs, query parameters, route state, frontend state, database queries, Firestore indexes, persistence, cache behavior, or implementation.

GROUPING_FILTERING_RULE:
If a grouping or filtering category is not source-defined, Rep Stats must treat the category as a future source gap rather than invent local meaning.

---

SECTION_ID: REP_STATS_PERSONAL_PERFORMANCE_TREND_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSONAL_TREND_CONTEXT_BOUNDARY
- DERIVED_METRIC_BOUNDARY

TREND_RULE:
Rep Stats may say that personal trend context, chart context, and visual analytics blocks are future display needs.

TREND_RULE:
Rep Stats may not define trend windows, moving averages, smoothing, weighting, projections, pace math, close ratios, conversion ratios, outlier handling, comparative benchmarks, chart formulas, aggregation methods, visualization libraries, or trend scoring.

TREND_RULE:
Where an ACTIVE computation/output source does not define the trend value and consumption status, Rep Stats must present trend work as a source gap or future source need.

TREND_RULE:
Trend language must remain personal and explanatory. It must not become ranking, comparison scoring, competition scoring, compensation interpretation, manager assignment, or workflow obligation.

ALLOWED_TREND_LANGUAGE:
- Recent personal context
- Current-period detail
- Needs source-defined trend calculation
- Not enough information
- Stale or not yet updated

BLOCKED_TREND_LANGUAGE:
- Official trend score
- Leaderboard trend rank
- Bonus-impact trend
- Manager-approved trend
- Allstate production trend
- Report-ready trend

---

SECTION_ID: REP_STATS_CHART_AND_TREND_BLOCK_BOUNDARIES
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
Rep Stats does not define chart implementation, visualization libraries, UI components, chart formulas, trend formulas, aggregation implementation, database query design, route state, or persistence.

---

SECTION_ID: REP_STATS_PERSONAL_BESTS_BOUNDARIES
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

SECTION_ID: REP_STATS_ACHIEVEMENTS_AND_MILESTONES_BOUNDARIES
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

---

SECTION_ID: REP_STATS_SELF_COMPARISON_BOUNDARIES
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

SECTION_ID: REP_STATS_COMPLEX_ANALYTICS_OUTPUT_BOUNDARIES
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
Rep Stats does not define formulas, algorithms, projection engines, generated insights, coaching recommendations, or next-action recommendations.

---

SECTION_ID: TRUSTED_NUMBERS_SURFACE_AND_ACCURACY_DISCIPLINE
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
Rep Stats may require future calculation-method transparency or traceability for trust, but it does not define the executable calculation.

CALCULATION_RULE:
Rep Stats does not define formulas, algorithms, denominators, smoothing, weighting, rounding, conversion rates, close-ratio math, correlation math, volatility math, or executable calculations.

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

SECTION_ID: PROTECTED_STATE_AND_FRESHNESS_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROTECTED_STATES
- FRESHNESS_DISPLAY

PROTECTED_STATE:
- ZERO
- UNKNOWN
- UNAVAILABLE
- UNRESOLVED
- INELIGIBLE
- STALE
- NOT_ENTERED
- NOT_YET_UPDATED
- NOT_COMPUTABLE
- INVALIDATED
- RECALCULATION_PENDING

PROTECTED_STATE_RULE:
Zero means a source-defined zero value. It must not be used as a convenient display replacement for unknown, unavailable, unresolved, ineligible, stale, not-entered, not-yet-updated, invalidated, recalculation-pending, or not-computable state.

PROTECTED_STATE_RULE:
If source-defined status cannot be preserved, Rep Stats must suppress the value or present a protected-state message rather than present false current official truth.

PROTECTED_STATE_RULE:
Protected state presentation does not approve workflow correction, data mutation, manager escalation, backend reconciliation, refresh behavior, or recalculation behavior.

FRESHNESS_RULE:
Freshness labels must be semantically honest and must not imply synchronization completion, officiality, visibility authorization, action authorization, report readiness, or export readiness.

---

SECTION_ID: GOAL_BENCHMARK_AND_FOCUS_LAYER_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOAL_BENCHMARK_ONLY_BOUNDARY
- GOALS_PAGE_SEPARATION_BOUNDARY
- FOCUS_LAYER_BOUNDARY

GOAL_BENCHMARK_RULE:
After ZPE-BUILD-059, Goals owns private monthly Sold Allstate Items target planning, what-it-takes outputs, baseline-window planning controls, one-active-assumption planning behavior, reset behavior, saved private planning carry-forward, and goal setup/mutation non-ownership boundaries.

GOAL_BENCHMARK_RULE:
Rep Stats may show official goal values only as lightweight metric benchmarks attached to relevant metrics, such as `28 / 40 official monthly goal`.

GOAL_BENCHMARK_RULE:
Rep Stats must not own private planning target editing, projection sandbox behavior, what-it-takes projections, baseline-window controls, planning assumptions, planning reset, official goal setup, or official goal mutation.

GOAL_BENCHMARK_RULE:
Private planning values must not feed Rep Stats as shared dashboards, reports, exports, leaderboards, manager views, compensation, or official operational interpretation by default.

FOCUS_LAYER_RULE:
B055 owns Rep Home focus interpretation. Rep Stats may explain personal performance detail related to a focus handoff, but it must not define the one-primary-focus algorithm, coaching recommendation categories, daily focus selection, or focus-card presentation.

FOCUS_LAYER_RULE:
Rep Stats must not use leaderboard position, rank, points, competition score, compensation state, bonus state, or manager approval as a focus input unless a future owning source explicitly authorizes that behavior.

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

SECTION_ID: LEADERBOARD_COMPARISON_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- LEADERBOARD_BOUNDARY
- COMPARISON_BOUNDARY

LEADERBOARD_RULE:
Rep Stats may include a future handoff to Leaderboard or comparison context, but it does not define leaderboard identity, route, page, ranking, points, scoring, competition rules, comparison formulas, freshness, authorization, compensation effect, badge logic, or display behavior.

LEADERBOARD_RULE:
Rep Stats must not present leaderboard position as the reason a rep should act.

LEADERBOARD_RULE:
Rep Stats must not turn personal performance detail into cross-rep comparison unless future Leaderboard / Comparison source defines the comparison value, visibility scope, output consumption, and protected-state behavior.

BLOCKED_LEADERBOARD_CLAIM:
Do not claim that Rep Stats "shows where the rep ranks", "calculates points", "drives competition", "affects bonuses", or "determines leaderboard standing."

---

SECTION_ID: ACTIVITY_WORKFLOW_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_WORKFLOW_NON_OWNERSHIP
- ACTIVITY_REVIEW_HANDOFF

ACTIVITY_WORKFLOW_RULE:
Rep Stats may display activity metric detail where source-defined, but it does not define official activity entry, tracking, validation, correction, supersession, late entry, historical reconstruction, audit, reconciliation, approval, rejection, or workflow state.

ACTIVITY_WORKFLOW_RULE:
Questions about activity history, corrections, late entries, audit, or reconciliation must hand off to Activity Review or the directly owning activity source.

DATA_QUESTION_EXAMPLE:
- why is this number missing?
- why is this stale?
- why does this not match what I entered?
- where did this value come from?
- why is this not computable?

ACTIVITY_WORKFLOW_RULE:
Rep Stats may surface data questions, but it does not answer them through workflow.

ACTIVITY_WORKFLOW_RULE:
Activity Review or the owning activity/source controls history, late entry, corrections, audit, reconciliation, value dispute workflow, and correction workflow behavior.

ACTIVITY_WORKFLOW_RULE:
Same-day quick entry placement belongs to Rep Home source and existing prototype evidence only where separately authorized. Rep Stats does not create a same-day input form or persistence behavior.

---

SECTION_ID: GOALS_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_BOUNDARY
- GOALS_PAGE_SEPARATION_BOUNDARY
- GOAL_BENCHMARK_ONLY_BOUNDARY

GOAL_RULE:
Rep Stats may display official goal values only as lightweight metric benchmarks where source-defined and authorized, but it does not create, modify, override, retire, reset, approve, reject, or audit official goals.

GOAL_RULE:
Goals owns official-goal planning, private monthly target editing, saved planning configuration behavior, projection sandbox behavior, what-it-takes outputs, baseline-window planning controls, one-active-assumption planning, reset behavior, persistence questions, sharing questions, manager/admin goal setup boundaries, and official commitments where source-defined.

GOAL_RULE:
Rep Stats may hand off to Goals for official-goal planning or private planning context, but it must not display private planning target editing as a Rep Stats-owned responsibility.

GOAL_RULE:
Unresolved goals and intentionally zero-valued goals must remain distinguishable wherever goal state affects interpretation.

---

SECTION_ID: OUTPUT_REPORT_EXPORT_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OUTPUT_BOUNDARY
- REPORT_EXPORT_BOUNDARY

OUTPUT_RULE:
Rep Stats is a trusted numbers page definition for personal analytics detail, not a shared output authority source, official report generation source, official export generation source, or report-ready/export-ready truth source.

OUTPUT_RULE:
Rep Stats may consume derived output only when formula meaning, goal authority, freshness state, output consumption, and authorization source allow it.

OUTPUT_RULE:
Rep Stats does not define report formats, export formats, snapshots, official dashboard truth, public visibility, manager dashboard truth, agency dashboard truth, notification outputs, or chat outputs.

OUTPUT_RULE:
Report-level accuracy discipline on Rep Stats means displayed values are trust-sensitive; it does not convert Rep Stats into Reports/Exports authority or report-ready/export-ready truth.

REPORT_EXPORT_RULE:
Any future report/export action, report-ready label, export-ready label, snapshot, download, CSV, PDF, or distribution behavior must route to output/report/export owning source and authorization source before implementation.

---

SECTION_ID: AUTHORIZATION_VISIBILITY_ACTION_RISKS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AUTHORIZATION_RISKS
- VISIBILITY_ACTION_BOUNDARY

AUTHORIZATION_RULE:
Rep Stats intended audience is own-rep context, but identity mapping, lifecycle status, role label, route access, UI presence, payload access, and synchronization visibility do not independently establish visibility authorization or action authorization.

AUTHORIZATION_RULE:
Operational visibility must route to ZPE-AUTH-001; operational actions must route to ZPE-AUTH-002; operational role and scope meaning must route to ZPE-AUTH-003.

AUTHORIZATION_RULE:
Rep Stats must not infer cross-rep visibility, manager visibility, admin visibility, report/export visibility, or public visibility from role title, operational scope, page existence, route existence, or local prototype evidence.

AUTHORIZATION_RULE:
Rep Stats must not expose private planning context, derived values, activity detail, historical context, or protected states to a manager, admin, report, export, leaderboard, or public output unless future source explicitly approves that visibility.

---

SECTION_ID: ADJACENT_PAGE_HANDOFFS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADJACENT_PAGE_HANDOFF_BOUNDARY
- PAGE_TO_PAGE_ROUTING

HANDOFF:
TARGET: Rep Home
USE: Return to the daily operating surface, daily focus, same-day quick-entry context, and compact summary.
BOUNDARY: Rep Home owns the daily operating role; Rep Stats must not duplicate or override it.

HANDOFF:
TARGET: Activity Review
USE: Review history, late entry, correction, audit, reconciliation, value-source questions, or data mismatch questions.
BOUNDARY: Activity Review or owning activity source controls workflow, correction, dispute, audit, and reconciliation behavior.

HANDOFF:
TARGET: Goals
USE: Review official goals, private planning target, what-it-takes outputs, baseline-window planning controls, one-active-assumption planning, reset behavior, or planning assumptions.
BOUNDARY: Goals owns goal-planning authority; Rep Stats may show official goal benchmarks only and does not mutate, edit, publish, or plan those values.

HANDOFF:
TARGET: Leaderboard
USE: Future detailed comparison or competition context after owning source exists.
BOUNDARY: Leaderboard source must own rank, scoring, points, freshness, visibility, and competition behavior.

HANDOFF:
TARGET: Reports / Exports
USE: Future report/export context after owning source exists.
BOUNDARY: Output/report/export and authorization source must own report/export behavior.

HANDOFF:
TARGET: Manager or Admin Surfaces
USE: Future supervisory or administrative context only after owning page and authorization source exist.
BOUNDARY: Rep Stats does not create manager/admin views, cross-rep access, or elevated action authority.

HANDOFF_RULE:
Handoff labels are source-definition relationships, not implementation navigation, routes, menus, buttons, tabs, links, or permissions.

---

SECTION_ID: FUTURE_COMPUTATION_DATA_AUTHORITY_NEEDS
SECTION_TYPE: NOTES
SECTION_SCOPE:
- FUTURE_SOURCE_NEEDS
- NON_IMPLEMENTATION_GAPS

FUTURE_SOURCE_NEED:
Define official Rep Stats route and durable page shell only after source review and explicit implementation approval.

FUTURE_SOURCE_NEED:
Define exact personal trend, chart, self-comparison, personal-best, achievement, and complex analytics semantics, if any, through computation/output source before an analytics output is displayed.

FUTURE_SOURCE_NEED:
Define exact display value categories, freshness labels, and suppress/display behavior before shared or official derived values appear.

FUTURE_SOURCE_NEED:
Define exact metric grouping and filtering categories through owning source before they are treated as source-defined analytics categories.

FUTURE_SOURCE_NEED:
Define exact data needs before any persistence, schema, API, provider, backend, collection, DTO, or server action design.

FUTURE_SOURCE_NEED:
Define exact visibility and action authorization before any route guard, security rule, role/scope implementation, or private planning visibility work.

FUTURE_SOURCE_NEED:
Define future Leaderboard / Comparison source before any rank, score, points, competition, comparison, or full leaderboard handoff becomes product behavior.

FUTURE_SOURCE_NEED:
Define future Reports / Exports source before any report-ready or export-ready behavior appears.

FUTURE_SOURCE_NEED:
Define CRM or Allstate integration source before any external system state, ingestion, export, update, sync, or integration behavior is claimed.

SOURCE_GAP_RULE:
Future needs are blocker classifications and routing notes only. They are not implementation tasks, backlog approvals, build sequencing approvals, or prompts.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- DRIFT_CONTROL
- IMPLEMENTATION_CONTROL

ANTI_PATTERN:
Treating Rep Stats source definition as route, shell, React, CSS, frontend, backend, schema, API, auth, security, test, package, dependency, deployment, generated inventory, or implementation prompt authorization.

ANTI_PATTERN:
Treating Rep Stats personal analytics detail as official formula, trend calculation, chart formula, projection engine, close ratio, what-it-takes, needed-per-day, conversion calculation, advanced analytics algorithm, leaderboard, compensation, bonus, payout, pay-plan, or competition authority.

ANTI_PATTERN:
Treating Rep Stats display values as activity workflow state, tracking state, correction state, late-entry state, historical reconstruction, audit, reconciliation, official completion, approval, or manager assignment.

ANTI_PATTERN:
Treating private planning context as shared, manager-visible, report-visible, export-visible, leaderboard-visible, compensation-visible, or official operational truth by default.

ANTI_PATTERN:
Treating Rep Stats as owning private planning target editing, official goal setup, official goal mutation, what-it-takes projection sandbox behavior, baseline-window planning controls, planning assumptions, or planning reset behavior.

ANTI_PATTERN:
Treating Rep Stats as owning generated insight summaries, coaching summaries, next-best-action language, action recommendations, formal coaching statements, manager-style interpretations, or private planning advice.

ANTI_PATTERN:
Treating role, scope, lifecycle status, UI presence, route access, payload access, or local prototype evidence as visibility authorization or action authorization.

ANTI_PATTERN:
Treating protected states as zero, current, resolved, official, report-ready, export-ready, leaderboard-ready, compensation-ready, CRM-ready, or Allstate-ready truth.

ANTI_PATTERN:
Treating B044 evidence or existing `app/src/roster-rep-status/**` prototype artifacts as controlling source doctrine for Rep Stats.

ANTI_PATTERN:
Treating validation success, generated reports, branch creation, commit creation, PR creation, or CI success as human approval, source promotion, implementation approval, or merge approval.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- REP_STATS_PAGE_DEFINITION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The contract defines Rep Stats as a source-only rep-facing trusted personal analytics hub.
- The contract states that Rep Stats is a numbers-heavy holistic own-rep number review page after Rep Home.
- The contract preserves Rep Home ownership of daily operating summary and B055 focus interpretation.
- The contract defines audience, job-to-be-done, supported user decisions, and non-supported decisions.
- The contract defines required display composition without route, shell, app, schema, API, auth, or security implementation.
- The contract allows Sold Allstate Items and supporting activity metric detail only through owning source boundaries.
- The contract defines Today, week-to-date, month-to-date, and year-to-date period views.
- The contract allows future source-defined period views without implementation approval.
- The contract defines grouping and filtering as page concepts without UI, query, route-state, database, index, persistence, or implementation approval.
- The contract defines metric family organization without redefining metric identity.
- The contract defines chart and trend blocks as future source-defined analytics displays without formula or chart implementation.
- The contract defines personal bests.
- The contract defines achievements and personal milestones.
- The contract defines compared-to-myself self-comparison.
- The contract reserves space for future complex analytics outputs.
- The contract defines trusted numbers surface and report-level accuracy discipline without becoming Reports/Exports authority.
- The contract preserves calculation method ownership in computation/output source.
- The contract avoids defining team-standard metric identity.
- The contract separates activity metric meaning from official activity workflow, correction, late-entry, historical, and audit behavior.
- The contract allows official goal values only as lightweight metric benchmarks.
- The contract routes official-goal planning, private monthly target editing, what-it-takes outputs, baseline-window controls, planning assumptions, reset behavior, and goal setup/mutation boundaries to Goals and goals source.
- The contract preserves protected states and freshness without flattening them into zero or official truth.
- The contract explicitly excludes generated insight summaries, coaching summaries, action recommendations, next-best-action language, formal coaching statements, manager-style interpretations, and private planning advice.
- The contract routes data questions to Activity Review or owning source without creating correction, edit, dispute, audit, reconciliation, late-entry, or historical-entry workflows.
- The contract blocks leaderboard, ranking, scoring, competition, compensation, bonus, payout, and pay-plan ownership.
- The contract blocks reports, exports, CRM integration, Allstate integration, and production ingestion ownership.
- The contract identifies authorization risks and routes visibility, action, role, and scope claims to authorization source.
- The contract identifies adjacent handoffs without creating routes, menus, links, tabs, or navigation implementation.
- The contract names future source needs as blockers or routing notes rather than implementation tasks.
- The contract does not authorize implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can describe Rep Stats as the trusted personal analytics hub while refusing to treat that page definition as route, shell, implementation, schema, API, auth, formula, workflow, goal-planning page, leaderboard, compensation, report, export, CRM, Allstate, production ingestion, approval, or merge authority.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- REP_STATS_PAGE_DEFINITION
- SOURCE_BOUNDARY_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: REP_STATS_DEFINITION_BEFORE_SHELL
APPLIES_TO:
- REP_STATS_PAGE_DEFINITION
- FUTURE_BUILD_PLANNING
STATEMENT: Rep Stats source definition must exist and be reviewed before any durable Rep Stats page shell, route, navigation, data layer, or implementation work is treated as build-ready.
RATIONALE: B052 requires page definitions before durable page shells so page responsibilities, data needs, authorization risks, and adjacent handoffs are source-defined before implementation.
ENFORCEMENT: Future Rep Stats implementation requests must cite this contract plus current build-readiness routing and explicit human approval for a defined implementation target.

RULE_TYPE: INVARIANT
RULE_ID: REP_STATS_NOT_FORMULA_WORKFLOW_OUTPUT_LEADERBOARD_OR_COMPENSATION_SOURCE
APPLIES_TO:
- REP_STATS_PAGE_DEFINITION
- AI_RESPONSES
STATEMENT: Rep Stats defines a future page responsibility boundary for trusted personal analytics; it does not define official formulas, activity workflows, shared output truth, goal-planning behavior, leaderboard behavior, competition scoring, compensation, reports, exports, CRM behavior, Allstate integration, production ingestion, or implementation.
RATIONALE: Personal performance detail is a high-drift surface where formulas, activity workflow, outputs, leaderboards, and compensation can be accidentally inferred from display language.
ENFORCEMENT: Claims outside page-definition responsibility must route to directly owning source or be classified as a source gap.

FINAL_INVARIANT:
Rep Stats is the source-only rep-facing trusted personal analytics hub definition after Rep Home; it is not a Goals planning page, route, shell, implementation plan, formula engine, workflow authority, leaderboard authority, compensation authority, report/export authority, CRM/Allstate authority, production ingestion authority, approval, merge, or auto-merge.
