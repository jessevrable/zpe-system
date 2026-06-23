DOC_ID: ZPE-BUILD-058
DOC_TITLE: Rep Stats Page Definition Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-23
LAST_UPDATED: 2026-06-23
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- REP_STATS_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION
- REP_FACING_PERSONAL_PERFORMANCE_DETAIL_PAGE
- PERSONAL_PERFORMANCE_DETAIL_DISPLAY_BOUNDARY
- SOLD_ALLSTATE_ITEMS_DETAIL_DISPLAY_BOUNDARY
- SUPPORTING_ACTIVITY_METRIC_DETAIL_BOUNDARY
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
- REP_STATS_PERSONAL_PERFORMANCE_TREND_BOUNDARIES
- PROTECTED_STATE_AND_FRESHNESS_BEHAVIOR
- PRIVATE_PLANNING_AND_FOCUS_LAYER_BOUNDARIES
- LEADERBOARD_COMPARISON_NON_OWNERSHIP_BOUNDARY
- ACTIVITY_WORKFLOW_NON_OWNERSHIP_BOUNDARY
- GOALS_PLANNING_NON_OWNERSHIP_BOUNDARY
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
- NONE

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
- REP_STATS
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
ZPE-BUILD-058 defines the source-only page definition contract for Rep Stats, a future rep-facing personal performance detail page that helps a rep inspect deeper personal performance context after Rep Home without creating a route, page shell, app code, schema, API, auth, official formulas, workflows, reports, exports, leaderboard truth, compensation logic, CRM behavior, Allstate integration, or implementation approval.

SKELETON_CHECKPOINT:
This source creates a bounded Rep Stats page definition with identity, audience, job-to-be-done, Rep Home relationship, display composition, allowed metric families, supported user decisions, input signal boundaries, period/time boundaries, personal trend context, protected states, adjacent page handoffs, future source needs, explicit blocked behavior, acceptance criteria, and final non-authorization rule.

GOALS:
- DEFINE_REP_STATS_PAGE_IDENTITY
- DEFINE_REP_STATS_AUDIENCE_AND_JOB_TO_BE_DONE
- DEFINE_REP_STATS_RELATIONSHIP_TO_REP_HOME
- DEFINE_REP_STATS_REQUIRED_DISPLAY_COMPOSITION
- DEFINE_REP_STATS_ALLOWED_DISPLAY_VALUE_FAMILIES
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
PAGE_CATEGORY: REP_FACING_PERSONAL_PERFORMANCE_DETAIL_PAGE
PRIMARY_ACTOR: REP
PRIMARY_VISIBILITY_INTENT: OWN_OPERATIONAL_VISIBILITY
PRIMARY_PERIOD_CONTEXT: CURRENT_DAY_CURRENT_MONTH_WITH_OPTIONAL_SOURCE_DEFINED_HISTORICAL_CONTEXT
PAGE_LIFECYCLE_STATE: DEFINED_SOURCE_ONLY_NOT_SHELL_READY

IDENTITY_RULE:
Rep Stats is the deeper personal performance detail page adjacent to Rep Home.

IDENTITY_RULE:
Rep Stats is not Rep Home, not Activity Review, not Goals / Planning, not Leaderboard, not Reports, not Exports, not Manager Dashboard, not Admin Dashboard, not CRM, not Allstate integration, and not an implementation target by itself.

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
Rep Stats helps a rep answer: "How am I doing in more detail than Rep Home can show, what source-safe signals explain that performance, what values need protection or review, and where should I go next if I need planning, activity history, comparison, or reporting context?"

SUPPORTED_DECISION:
- Understand personal current-period performance detail.
- Inspect Sold Allstate Items as the primary personal performance detail anchor where source-defined.
- Inspect supporting activity metric context without converting it into workflow assignment.
- Notice protected or stale values before relying on them.
- Decide whether to open Activity Review for history, corrections, late entries, or audit context.
- Decide whether to open Goals / Planning for private planning or official goal context.
- Decide whether to return to Rep Home for daily focus.
- Decide whether a future Leaderboard, Report, or Export handoff is needed after owning source exists.

NOT_SUPPORTED_DECISION:
- Assign work to the rep.
- Require a task, follow-up, or workflow action.
- Approve or reject activity.
- Mutate official goals.
- Publish private planning context.
- Rank, score, compensate, or bonus a rep.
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
PURPOSE: Present Sold Allstate Items as the primary source-routed personal performance detail anchor where the value, goal context, and formula semantics are source-defined.
BOUNDARY: This section does not define item formulas, goal targets, close ratio, projection math, payout logic, competition scoring, leaderboard points, CRM updates, Allstate integration, or official workflow status.

DISPLAY_SECTION:
SECTION_NAME: SUPPORTING_ACTIVITY_METRICS
PURPOSE: Present source-safe supporting activity metrics such as calls, policy quotes, talk time minutes, sold policies, pyramid-related references, and other cataloged metrics when source-defined.
BOUNDARY: This section consumes activity metric identity and business meaning from ZPE-ACTIVITY-006 and does not define activity entry, correction, late entry, audit, reconciliation, or official completion workflow.

DISPLAY_SECTION:
SECTION_NAME: PERSONAL_TREND_CONTEXT
PURPOSE: Show recent personal performance context when an owning source defines the period, window, value category, freshness, and formula meaning.
BOUNDARY: Trend context is explanatory only unless future computation/output source declares official trend semantics and consumption. This section does not invent trend windows, formulas, smoothing, averages, or projections.

DISPLAY_SECTION:
SECTION_NAME: GOAL_AND_PLANNING_CONTEXT
PURPOSE: Separate official goal context from private planning context and identify handoffs to Goals / Planning.
BOUNDARY: This section does not mutate official goals, publish private planning values, define planning formulas, or create manager-visible commitments.

DISPLAY_SECTION:
SECTION_NAME: PROTECTED_STATES_AND_FRESHNESS
PURPOSE: Preserve unknown, unavailable, unresolved, ineligible, stale, not-entered, not-yet-updated, and not-computable states before display interpretation.
BOUNDARY: Protected states must not be collapsed into zero or current official truth.

DISPLAY_SECTION:
SECTION_NAME: ADJACENT_HANDOFFS
PURPOSE: Give source-safe exits to Rep Home, Activity Review, Goals / Planning, future Leaderboard, future Reports, and future Exports.
BOUNDARY: Handoff visibility does not create implementation routes, action authority, shared output approval, report/export behavior, or cross-page navigation code.

COMPOSITION_RULE:
Rep Stats should be detail-rich compared with Rep Home, but detail richness does not authorize dense implementation, query design, data schema, route structure, component design, or runtime performance decisions.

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
DISPLAY_USE: May identify current day, current month, or future source-defined historical period context.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: SOLD_ALLSTATE_ITEMS
SOURCE_BOUNDARY: ZPE-ACTIVITY-006 owns business metric identity and meaning; ZPE-GOALS-001 owns official goal-bearing status; ZPE-COMP-002 owns formula semantics; ZPE-OUTPUT-002 owns derived output consumption.
DISPLAY_USE: Primary personal performance detail anchor where upstream source-defined values exist.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: SUPPORTING_ACTIVITY_METRICS
SOURCE_BOUNDARY: ZPE-ACTIVITY-006 owns metric catalog meaning for calls, talk time minutes, policy quotes, sold policies, sold item families, premium families, household families, financial services referrals, and pyramid hit reference.
DISPLAY_USE: Supporting personal activity/performance context without workflow ownership.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: OFFICIAL_GOAL_CONTEXT
SOURCE_BOUNDARY: ZPE-GOALS-001 owns official goals, goal target values, goal resolution, goal-bearing metrics, pyramid goals, and unresolved-versus-zero goal behavior.
DISPLAY_USE: May display official goal context where source-defined and authorized.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: PRIVATE_PLANNING_CONTEXT
SOURCE_BOUNDARY: ZPE-GOALS-002 owns private planning target and projection sandbox boundaries; ZPE-OUTPUT-002 blocks shared output consumption by default.
DISPLAY_USE: May show private planning context only as private, non-official, non-shared, and non-manager-approved context.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: DERIVED_FORMULA_CONTEXT
SOURCE_BOUNDARY: ZPE-COMP-002 owns pace, projection, what-it-takes, needed-per-day, close-ratio, projected-finish, gap, surplus, and protected formula-state semantics.
DISPLAY_USE: May consume source-defined formula semantics without defining formulas or executable calculations.

ALLOWED_VALUE_FAMILY:
FAMILY_ID: DERIVED_OUTPUT_FRESHNESS_CONTEXT
SOURCE_BOUNDARY: ZPE-OUTPUT-002 owns derived-value shared output consumption and freshness labeling boundaries.
DISPLAY_USE: May label or suppress derived context according to source-defined status, scope, and freshness.

EXCLUDED_VALUE_FAMILY:
- LEADERBOARD_RANK_POINTS_SCORE_OR_STANDING_TRUTH
- COMPENSATION_BONUS_PAYOUT_PAY_PLAN_OR_COMMISSION_VALUE
- REPORT_READY_OR_EXPORT_READY_TRUTH
- CRM_RECORD_OR_ALLSTATE_INTEGRATION_VALUE
- PRODUCTION_INGESTION_STATE
- MANAGER_APPROVAL_STATE
- TASK_QUEUE_OR_WORKFLOW_ASSIGNMENT_STATE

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

TIME_RULE:
Rep Stats may use current day, current month, daily period key, weekly period key, monthly period key, workday context, and optional future source-defined historical period context only through ZPE-TIME-001 and consumer-owned source behavior.

TIME_RULE:
Rep Stats does not define workday calculation, weighted workday use, holiday handling, OOO handling, close windows, late-entry windows, reset behavior, goal period behavior, projection reset behavior, or remaining-capacity formulas.

TIME_RULE:
Historical or recent context must identify whether it is personal display context, source-defined formula output, private planning context, or shared output context.

BLOCKED_TIME_CLAIM:
Do not infer that a period selector, trend label, date range, or recent-window label approves database querying, aggregation math, formula definitions, history reconstruction, report generation, export generation, or route implementation.

---

SECTION_ID: REP_STATS_PERSONAL_PERFORMANCE_TREND_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSONAL_TREND_CONTEXT_BOUNDARY
- DERIVED_METRIC_BOUNDARY

TREND_RULE:
Rep Stats may say that personal trend context is a future display need.

TREND_RULE:
Rep Stats may not define trend windows, moving averages, smoothing, weighting, projections, pace math, close ratios, conversion ratios, outlier handling, comparative benchmarks, or trend scoring.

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

SECTION_ID: PRIVATE_PLANNING_AND_FOCUS_LAYER_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_PLANNING_BOUNDARY
- FOCUS_LAYER_BOUNDARY

PRIVATE_PLANNING_RULE:
Private planning context remains private by default and non-official. Rep Stats may display or hand off to private planning only according to ZPE-GOALS-002, ZPE-OUTPUT-002, and authorization source.

PRIVATE_PLANNING_RULE:
Private planning values must not feed shared dashboards, reports, exports, leaderboards, manager views, compensation, or official operational interpretation by default.

FOCUS_LAYER_RULE:
B055 owns Rep Home focus interpretation. Rep Stats may explain personal performance detail related to a focus handoff, but it must not define the one-primary-focus algorithm, coaching recommendation categories, daily focus selection, or focus-card presentation.

FOCUS_LAYER_RULE:
Rep Stats must not use leaderboard position, rank, points, competition score, compensation state, bonus state, or manager approval as a focus input unless a future owning source explicitly authorizes that behavior.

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

ACTIVITY_WORKFLOW_RULE:
Same-day quick entry placement belongs to Rep Home source and existing prototype evidence only where separately authorized. Rep Stats does not create a same-day input form or persistence behavior.

---

SECTION_ID: GOALS_PLANNING_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_BOUNDARY
- PLANNING_BOUNDARY

GOAL_RULE:
Rep Stats may display official goal context where source-defined and authorized, but it does not create, modify, override, retire, reset, approve, reject, or audit official goals.

GOAL_RULE:
Rep Stats may show private planning context as private explanatory context or hand off to Goals / Planning, but it does not define saved planning configuration behavior, projection sandbox formulas, persistence, sharing, manager visibility, or official commitments.

GOAL_RULE:
Unresolved goals and intentionally zero-valued goals must remain distinguishable wherever goal state affects interpretation.

---

SECTION_ID: OUTPUT_REPORT_EXPORT_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OUTPUT_BOUNDARY
- REPORT_EXPORT_BOUNDARY

OUTPUT_RULE:
Rep Stats is a page definition for personal performance detail, not a shared output authority source.

OUTPUT_RULE:
Rep Stats may consume derived output only when formula meaning, goal authority, freshness state, output consumption, and authorization source allow it.

OUTPUT_RULE:
Rep Stats does not define report formats, export formats, snapshots, official dashboard truth, public visibility, manager dashboard truth, agency dashboard truth, notification outputs, or chat outputs.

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
USE: Review history, late entry, correction, audit, or source-value questions.
BOUNDARY: Activity Review or owning activity source controls workflow and correction behavior.

HANDOFF:
TARGET: Goals / Planning
USE: Review official goal context, private planning target, projection sandbox, or planning assumptions.
BOUNDARY: Goals and planning source own goal/planning authority; Rep Stats does not mutate or publish those values.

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
Define exact personal trend semantics, if any, through computation/output source before a trend is treated as authoritative.

FUTURE_SOURCE_NEED:
Define exact display value categories, freshness labels, and suppress/display behavior before shared or official derived values appear.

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
Treating Rep Stats personal performance detail as official formula, trend calculation, projection engine, close ratio, what-it-takes, needed-per-day, leaderboard, compensation, bonus, payout, pay-plan, or competition authority.

ANTI_PATTERN:
Treating Rep Stats display values as activity workflow state, tracking state, correction state, late-entry state, historical reconstruction, audit, reconciliation, official completion, approval, or manager assignment.

ANTI_PATTERN:
Treating private planning context as shared, manager-visible, report-visible, export-visible, leaderboard-visible, compensation-visible, or official operational truth by default.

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
- The contract defines Rep Stats as a source-only rep-facing personal performance detail page.
- The contract states that Rep Stats is deeper personal performance detail after Rep Home.
- The contract preserves Rep Home ownership of daily operating summary and B055 focus interpretation.
- The contract defines audience, job-to-be-done, supported user decisions, and non-supported decisions.
- The contract defines required display composition without route, shell, app, schema, API, auth, or security implementation.
- The contract allows Sold Allstate Items and supporting activity metric detail only through owning source boundaries.
- The contract separates activity metric meaning from official activity workflow, correction, late-entry, historical, and audit behavior.
- The contract separates official goal context from private planning context.
- The contract preserves protected states and freshness without flattening them into zero or official truth.
- The contract identifies personal trend context as future source-defined only.
- The contract blocks leaderboard, ranking, scoring, competition, compensation, bonus, payout, and pay-plan ownership.
- The contract blocks reports, exports, CRM integration, Allstate integration, and production ingestion ownership.
- The contract identifies authorization risks and routes visibility, action, role, and scope claims to authorization source.
- The contract identifies adjacent handoffs without creating routes, menus, links, tabs, or navigation implementation.
- The contract names future source needs as blockers or routing notes rather than implementation tasks.
- The contract does not authorize implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can describe what Rep Stats should own as a page definition while refusing to treat that page definition as route, shell, implementation, schema, API, auth, formula, workflow, leaderboard, compensation, report, export, CRM, Allstate, production ingestion, approval, or merge authority.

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
STATEMENT: Rep Stats defines a future page responsibility boundary for personal performance detail; it does not define official formulas, activity workflows, shared output truth, leaderboard behavior, competition scoring, compensation, reports, exports, CRM behavior, Allstate integration, production ingestion, or implementation.
RATIONALE: Personal performance detail is a high-drift surface where formulas, activity workflow, outputs, leaderboards, and compensation can be accidentally inferred from display language.
ENFORCEMENT: Claims outside page-definition responsibility must route to directly owning source or be classified as a source gap.

FINAL_INVARIANT:
Rep Stats is the source-only deeper personal performance detail page definition after Rep Home; it is not a route, shell, implementation plan, formula engine, workflow authority, leaderboard authority, compensation authority, report/export authority, CRM/Allstate authority, production ingestion authority, approval, merge, or auto-merge.
