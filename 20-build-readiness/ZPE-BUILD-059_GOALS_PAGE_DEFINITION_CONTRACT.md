DOC_ID: ZPE-BUILD-059
DOC_TITLE: Goals Page Definition Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.2
CREATED_DATE: 2026-06-24
LAST_UPDATED: 2026-10-26
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOALS_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION
- REP_FACING_GOALS_PAGE
- OFFICIAL_GOAL_DISPLAY_BOUNDARY
- PRIVATE_MONTHLY_TARGET_BOUNDARY
- SAVED_PRIVATE_PLANNING_CARRY_FORWARD_BOUNDARY
- RESET_TO_OFFICIAL_GOAL_BASELINE_BOUNDARY
- WHAT_IT_TAKES_PROJECTION_OUTPUT_BOUNDARY
- BASELINE_WINDOW_SELECTION_BOUNDARY
- ONE_ACTIVE_PLANNING_ASSUMPTION_BOUNDARY
- REP_HOME_PRIVATE_PLANNING_CONSUMPTION_BOUNDARY
- PYRAMID_GOAL_PROGRESS_DISPLAY_BOUNDARY
- MANAGER_ADMIN_GOAL_SETUP_NON_OWNERSHIP_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- GOALS_PAGE_DEFINITION_PURPOSE
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- GOALS_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- RELATIONSHIP_TO_REP_HOME
- RELATIONSHIP_TO_REP_STATS
- RELATIONSHIP_TO_OFFICIAL_GOALS
- RELATIONSHIP_TO_PRIVATE_PLANNING_SANDBOX
- GOALS_PAGE_AUDIENCE_AND_JOB_TO_BE_DONE
- OFFICIAL_GOALS_DISPLAY_SECTION
- PRIVATE_MONTHLY_TARGET_SECTION
- WHAT_IT_TAKES_PROJECTION_OUTPUT_SECTION
- BASELINE_WINDOW_SELECTOR_BOUNDARY
- ONE_ACTIVE_ASSUMPTION_PLANNING_BOUNDARY
- PRIVATE_PLANNING_CARRY_FORWARD_AND_RESET_BOUNDARY
- REP_HOME_PLANNING_OUTPUT_CONSUMPTION_BOUNDARY
- PYRAMID_GOAL_PROGRESS_SECTION
- FUTURE_MANAGER_ADMIN_GOAL_SETUP_NON_OWNERSHIP_BOUNDARY
- ADMIN_DIAGNOSTIC_SUPPORT_VISIBILITY_FUTURE_SOURCE_BOUNDARY
- PROTECTED_STATE_AND_SIMPLE_UI_STATUS_BEHAVIOR
- ADJACENT_PAGE_HANDOFFS
- FUTURE_COMPUTATION_DATA_AUTH_OUTPUT_NEEDS
- EXPLICIT_BLOCKED_BEHAVIOR
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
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
- DTO_OR_PAYLOAD_SCHEMA
- API_CONTRACTS
- SERVER_ACTIONS
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- PRODUCTION_PERSISTENCE
- BROWSER_STORAGE_IMPLEMENTATION
- OFFICIAL_GOAL_MUTATION_WORKFLOW
- MANAGER_ADMIN_GOAL_SETUP_SURFACE
- OFFICIAL_FORMULAS
- PROJECTION_ENGINE
- CLOSE_RATIO_FORMULAS
- WHAT_IT_TAKES_FORMULAS
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_TRACKING_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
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
- ZPE-BUILD-058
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
- ZPE-BUILD-089

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
- GOALS_PAGE
- OFFICIAL_GOALS
- PRIVATE_PLANNING
- WHAT_IT_TAKES
- BASELINE_WINDOW
- PYRAMID_GOALS
- REP_HOME_HANDOFF
- SOURCE_ONLY
- NON_AUTHORIZATION

---

SECTION_ID: GOALS_PAGE_DEFINITION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- GOALS_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-059 defines the source-only page definition contract for Goals, a future rep-facing page that helps a rep understand official goals, choose a private monthly planning target, inspect what-it-takes projection outputs, select an allowed baseline window, keep one active planning assumption clear at a time, and see lightweight pyramid goal progress without creating a route, durable page shell, runtime behavior, schema, API, auth, persistence, official formulas, workflows, leaderboard truth, compensation logic, reports, exports, CRM behavior, Allstate integration, implementation planning approval, or implementation execution approval.

SKELETON_CHECKPOINT:
This source creates a bounded Goals page definition with identity, audience, job-to-be-done, relationship to Rep Home and Rep Stats, official goal display, private monthly target behavior, saved private planning carry-forward and reset behavior, what-it-takes projection output boundaries, baseline-window selection, one-active-assumption planning controls, Rep Home private planning consumption, pyramid goal progress display, future manager/admin goal setup non-ownership, future admin diagnostic/support visibility routing, protected states, adjacent page handoffs, future source needs, explicit blocked behavior, acceptance criteria, and final non-authorization rule.

GOALS:
- DEFINE_GOALS_PAGE_IDENTITY
- DEFINE_GOALS_PAGE_AUDIENCE_AND_JOB_TO_BE_DONE
- DEFINE_OFFICIAL_GOAL_DISPLAY_RESPONSIBILITY
- DEFINE_PRIVATE_MONTHLY_TARGET_RESPONSIBILITY
- DEFINE_SAVED_PRIVATE_PLANNING_CARRY_FORWARD_AND_RESET_BOUNDARY
- DEFINE_WHAT_IT_TAKES_PROJECTION_OUTPUT_RESPONSIBILITY
- DEFINE_BASELINE_WINDOW_SELECTOR_BOUNDARY
- DEFINE_ONE_ACTIVE_PLANNING_ASSUMPTION_BOUNDARY
- DEFINE_REP_HOME_PRIVATE_PLANNING_CONSUMPTION_BOUNDARY
- DEFINE_PYRAMID_GOAL_PROGRESS_DISPLAY_RESPONSIBILITY
- NAME_MANAGER_ADMIN_GOAL_SETUP_AS_FUTURE_NON_OWNED_SURFACE
- NAME_FUTURE_SOURCE_NEEDS_WITHOUT_IMPLEMENTATION_APPROVAL
- PREVENT_FORMULA_PERSISTENCE_AUTH_SCHEMA_LEADERBOARD_COMPENSATION_REPORT_EXPORT_AND_INTEGRATION_DRIFT

NON_GOALS:
- DEFINE_ROUTE_OR_DURABLE_PAGE_SHELL
- DEFINE_FRONTEND_OR_BACKEND_IMPLEMENTATION
- DEFINE_FIRESTORE_SCHEMA_DTO_API_OR_SERVER_ACTIONS
- DEFINE_AUTHENTICATION_AUTHORIZATION_SECURITY_RULES_OR_ROUTE_GUARDS
- DEFINE_PRODUCTION_PERSISTENCE_OR_BROWSER_STORAGE_IMPLEMENTATION
- DEFINE_OFFICIAL_FORMULAS_PROJECTIONS_CLOSE_RATIO_OR_WHAT_IT_TAKES_CALCULATIONS
- DEFINE_ACTIVITY_ENTRY_TRACKING_CORRECTION_LATE_HISTORY_OR_AUDIT_WORKFLOW
- DEFINE_MANAGER_ADMIN_GOAL_SETUP_WORKFLOW
- DEFINE_LEADERBOARD_RANKING_SCORING_COMPETITION_OR_COMPENSATION
- DEFINE_REPORTS_EXPORTS_CRM_OR_ALLSTATE_INTEGRATION
- AUTHORIZE_IMPLEMENTATION_PLANNING_EXECUTION_APPROVAL_MERGE_OR_AUTO_MERGE

DOCTRINE:
Goals page definition is a product-surface source contract only. It may define what a future Goals page must help a rep understand and adjust privately, but it does not authorize implementation or promote any adjacent value into official formula, workflow, persistence, output, authorization, leaderboard, reporting, compensation, CRM, or integration truth.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY_RULE:
This contract is source-only and does not authorize page route creation, durable shell creation, React component work, CSS work, data models, Firestore collections, provider selection, DTOs, API routes, server actions, authentication, authorization, security rules, route guards, browser storage, production persistence, package changes, dependency changes, tests, generated inventory commits, deployment, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

BOUNDARY_RULE:
Workflow success, validation success, branch creation, commit creation, and pull request creation are evidence only and do not approve this source, promote the source, approve implementation planning, approve implementation execution, approve merge, or approve product behavior.

BOUNDARY_RULE:
Future implementation work may cite this contract only after human review and after the then-current repository routing confirms a defined target scope.

FINAL_RULE:
If a future request treats B059 as approval to build the Goals route, shell, data layer, auth layer, persistence layer, formula layer, workflow layer, manager/admin setup surface, reports, exports, leaderboard, compensation, CRM, Allstate integration, or production ingestion, the request must be classified as outside B059 authority and routed to owning source plus explicit human approval.

---

SECTION_ID: GOALS_PAGE_IDENTITY_AND_LIFECYCLE_STATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_PAGE_DEFINITION
- PAGE_LIFECYCLE_STATE

PAGE_IDENTITY:
PAGE_NAME: Goals
PAGE_CATEGORY: REP_FACING_PRODUCT_SURFACE
PRIMARY_USER: REP
PRIMARY_JOB: Help a rep understand current official goals, set or review a private planning target, and see what it will take to hit either the official goal or private target.
PAGE_LIFECYCLE_STATE: DEFINED_SOURCE_ONLY_NOT_SHELL_READY

PAGE_DEFINITION_RULE:
Goals is the canonical page name for this page definition. "Goals / Planning" may remain a descriptive adjacent-handoff label in older page-definition source, but this contract defines the product page identity as Goals.

PAGE_DEFINITION_RULE:
Goals page definition is not shell-ready until a future source or approval explicitly authorizes a page shell and exact implementation scope.

---

SECTION_ID: RELATIONSHIP_TO_REP_HOME
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_HOME_PRIVATE_PLANNING_CONSUMPTION_BOUNDARY
- PAGE_HANDOFF_BOUNDARY

RELATIONSHIP_RULE:
Rep Home remains the daily operating page and may show a compact private planning context summary, private planning output, or focus-consumable planning signal when authorized by its owning source.

RELATIONSHIP_RULE:
Goals owns the deeper private planning target review and planning-input experience. Rep Home must not become the owning editor for Goals private planning controls unless future source explicitly changes that ownership.

RELATIONSHIP_RULE:
Rep Home focus interpretation may consume private planning context under ZPE-BUILD-055, but that consumption does not convert private planning into official goal truth, manager-visible truth, leaderboard input, report input, assigned work, or activity workflow.

---

SECTION_ID: RELATIONSHIP_TO_REP_STATS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_STATS_HANDOFF_BOUNDARY
- PAGE_HANDOFF_BOUNDARY

RELATIONSHIP_RULE:
Rep Stats owns deeper personal performance detail after Rep Home, including Sold Allstate Items detail, supporting activity metric detail, personal trend context, protected states, and personal performance inspection.

RELATIONSHIP_RULE:
Goals owns private planning target entry, saved planning assumption review, what-it-takes projection output framing, baseline-window selection, and goal-oriented private planning context.

RELATIONSHIP_RULE:
Rep Stats may display planning-adjacent context only as a non-editing downstream detail or handoff unless future source changes the ownership boundary.

---

SECTION_ID: RELATIONSHIP_TO_OFFICIAL_GOALS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OFFICIAL_GOAL_DISPLAY_BOUNDARY
- GOAL_AUTHORITY_BOUNDARY

RELATIONSHIP_RULE:
ZPE-GOALS-001 owns official goals, baseline goals, period goals, goal target values, pyramid daily goal boundaries, goal scope, goal resolution, agency goal boundaries, planning-target boundaries, goal metric coverage, and goal consumption boundaries.

RELATIONSHIP_RULE:
Goals page may display official goal values for the rep when visibility and data-source authority are later defined, but this page definition does not grant reps official goal mutation authority.

RELATIONSHIP_RULE:
B087_SETUP_SURFACE_AMENDMENT separately defines the bounded same-agency ADMIN official-goal management facet reached through the role-aware Goals destination, including ADMIN accounts without eligible personal Rep participation. This B059 rep-facing contract does not define that management workflow, setup permissions, schema, audit, or implementation. Official management and personal Goals remain separately authorized facets; sharing a destination does not grant a Rep permission to edit official goals or an ADMIN access to another Rep's private planning.

---

SECTION_ID: RELATIONSHIP_TO_PRIVATE_PLANNING_SANDBOX
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_MONTHLY_TARGET_BOUNDARY
- WHAT_IT_TAKES_PROJECTION_OUTPUT_BOUNDARY

RELATIONSHIP_RULE:
ZPE-GOALS-002 owns private planning targets, projection sandbox behavior, historically anchored projection interpretation, baseline-window projection behavior, saved planning configuration boundaries, saved private planning carry-forward and reset behavior, projection non-mutation boundaries, and private planning visibility boundaries.

RELATIONSHIP_RULE:
Goals page may expose private planning controls only within the behavior defined by ZPE-GOALS-002 and adjacent owning source.

RELATIONSHIP_RULE:
Computation source owns formula meaning for pace, projection, needed-per-day, close ratio, what-it-takes, projected finish, projected gap, and projected surplus. This page definition does not define formula math, calculation code, rounding, smoothing, or data derivation.

---

SECTION_ID: GOALS_PAGE_AUDIENCE_AND_JOB_TO_BE_DONE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_FACING_GOALS_PAGE
- USER_DECISION_BOUNDARY

AUDIENCE:
PRIMARY_AUDIENCE: REP
SECONDARY_AUDIENCE: FUTURE_AUTHORIZED_SUPPORT_OR_ADMIN_DIAGNOSTIC_VIEWER_ONLY_WHEN_SOURCE_DEFINES_IT

JOB_TO_BE_DONE:
- Show the rep what their official goals are.
- Show the rep whether each official goal is achieved, in progress, not set, unavailable, unresolved, stale, invalidated, not computable, or awaiting recalculation.
- Let the rep compare an official monthly goal to a private monthly planning target.
- Let the rep ask what it would take to hit the official goal.
- Let the rep ask what it would take to hit a private target, such as 50 Sold Allstate Items when the official goal is 40.
- Let the rep inspect a small set of source-defined projection output states without treating those outputs as official truth.
- Let the rep choose one allowed baseline window for planning interpretation.
- Let the rep adjust one active planning assumption at a time.
- Let the rep reset private planning assumptions to the official goal baseline when they explicitly choose to reset.

SUPPORTED_USER_DECISION:
The Goals page may support private planning decisions and self-orientation decisions. It must not create assigned work, manager commitments, activity workflow tasks, official goal changes, leaderboard entries, compensation claims, report entries, CRM updates, or Allstate updates.

---

SECTION_ID: OFFICIAL_GOALS_DISPLAY_SECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OFFICIAL_GOAL_DISPLAY_BOUNDARY
- PROTECTED_STATE_AND_FRESHNESS_DISPLAY

DISPLAY_SECTION:
SECTION_NAME: Official Goals
PRIMARY_PURPOSE: Show the rep the current official goal context without allowing rep-side mutation.

DISPLAY_RULE:
The official goals section must distinguish official goals from private planning targets.

DISPLAY_RULE:
The first official monthly goal display target for this page definition is Sold Allstate Items when official goal source makes that target available to the rep.

DISPLAY_RULE:
Allowed high-level status labels include ACHIEVED, IN_PROGRESS, and NOT_SET when owning source supports those states.

PROTECTED_STATE_RULE:
The official goals section must preserve zero, unknown, unavailable, unresolved, ineligible, stale, not-entered, not-yet-updated, not-computable, invalidated, and recalculation-pending states. These states must not be collapsed into zero, hidden behind happy-path progress, or converted into official completion.

NON_MUTATION_RULE:
The Goals page does not allow a rep to create, edit, approve, override, or delete official goal values.

---

SECTION_ID: PRIVATE_MONTHLY_TARGET_SECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_MONTHLY_TARGET_BOUNDARY
- SAVED_PRIVATE_PLANNING_CARRY_FORWARD_BOUNDARY

DISPLAY_SECTION:
SECTION_NAME: Private Monthly Target
PRIMARY_PURPOSE: Let the rep define or review a private monthly planning target for self-orientation without mutating official goals.

PRIVATE_TARGET_RULE:
The initial private monthly target lane for this page definition is Sold Allstate Items.

PRIVATE_TARGET_RULE:
A rep may set a private target that differs from the official goal. Example: a rep may privately plan against 50 Sold Allstate Items while the official monthly goal remains 40.

PRIVATE_TARGET_RULE:
Private monthly targets are private planning assumptions. They are not official goals, manager approvals, quota changes, leaderboard inputs, competition inputs, compensation inputs, report values, export values, CRM values, Allstate values, activity workflow tasks, or shared operational truth.

PRIVATE_TARGET_RULE:
The page may conceptually support saving a private monthly target and related planning preferences, but this contract does not authorize production persistence, browser storage, schema, API, or implementation mechanics.

PRIVATE_TARGET_RULE:
Saved private monthly target and planning preferences carry forward across operational periods unless the rep changes them or explicitly resets them under ZPE-GOALS-002.

---

SECTION_ID: WHAT_IT_TAKES_PROJECTION_OUTPUT_SECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WHAT_IT_TAKES_PROJECTION_OUTPUT_BOUNDARY
- PROJECTION_OUTPUT_BOUNDARY

DISPLAY_SECTION:
SECTION_NAME: What It Takes
PRIMARY_PURPOSE: Show source-bounded projection outputs that help the rep understand remaining work toward the official goal or private planning target.

OUTPUT_FAMILY:
- PROJECTED_FINISH
- PROJECTED_GAP
- PROJECTED_SURPLUS
- NEEDED_PER_REMAINING_WORKDAY
- WHAT_IT_TAKES_TO_HIT_OFFICIAL_GOAL
- WHAT_IT_TAKES_TO_HIT_PRIVATE_TARGET

OUTPUT_RULE:
Projection outputs are planning interpretation only. They must not mutate official goals, official activity truth, operational truth, compensation truth, leaderboard truth, competition truth, report truth, export truth, CRM truth, Allstate truth, or shared dashboard truth.

OUTPUT_RULE:
Projection output labels must preserve whether the target boundary is official or private.

OUTPUT_RULE:
If required inputs are unknown, unavailable, stale, invalidated, unresolved, ineligible, or not computable, the page must show or suppress the output honestly rather than substituting zero or invented values.

NON_FORMULA_RULE:
This section does not define formulas, pace math, projection math, close-ratio math, average math, smoothing, rounding, workday denominator math, or executable calculation behavior.

---

SECTION_ID: BASELINE_WINDOW_SELECTOR_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BASELINE_WINDOW_SELECTION_BOUNDARY
- PROJECTION_SANDBOX_BOUNDARY

DISPLAY_SECTION:
SECTION_NAME: Baseline Window
PLACEMENT: Top of the what-it-takes planning area or equivalent source-defined planning context.

ALLOWED_BASELINE_WINDOWS:
- LAST_30_DAYS
- LAST_60_DAYS
- LAST_FULL_MONTH
- LAST_3_FULL_MONTHS

SELECTOR_RULE:
The selected baseline window affects private planning projection outputs only. It does not mutate official goals, activity truth, operational truth, historical source values, reports, exports, leaderboard results, compensation, CRM, Allstate state, or shared dashboards.

SELECTOR_RULE:
This contract does not define baseline averaging, weighting, smoothing, inclusion rules, exclusion rules, close ratio math, denominator selection, historical reconstruction, or calculation implementation.

---

SECTION_ID: ONE_ACTIVE_ASSUMPTION_PLANNING_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ONE_ACTIVE_PLANNING_ASSUMPTION_BOUNDARY
- PLANNING_CONTROL_BOUNDARY

RULE:
The Goals page should expose one primary active planning assumption at a time so the rep understands what changed.

INITIAL_ACTIVE_ASSUMPTION:
The first active assumption is the private monthly Sold Allstate Items target.

RULE:
Other potential assumptions, such as expected close ratio, quote volume, call volume, talk time, weighted workdays, or other future levers, are deferred until future source defines their meaning, formula impact, display rules, and authority boundaries.

RULE:
Inactive or derived assumptions may be visible for explanation only when source-defined, but they must not appear to be simultaneously user-editable unless future source explicitly authorizes multi-variable planning.

DRIFT_PREVENTION_RULE:
The page must not let implementation convenience turn a one-assumption planning model into an unsourced multi-variable projection engine.

---

SECTION_ID: PRIVATE_PLANNING_CARRY_FORWARD_AND_RESET_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SAVED_PRIVATE_PLANNING_CARRY_FORWARD_BOUNDARY
- RESET_TO_OFFICIAL_GOAL_BASELINE_BOUNDARY
- PERIOD_ROLLOVER_RECALCULATION_BOUNDARY

CARRY_FORWARD_RULE:
Saved private planning target/configuration carries forward across operational periods unless the rep changes it or explicitly resets it.

CARRY_FORWARD_RULE:
A new operational period may recalculate private planning outputs using the saved private target/configuration, the current period context, source-defined official goal context, source-defined historical baseline inputs, and source-defined formula semantics. Period rollover must not silently replace the saved private planning target with the official goal.

RESET_RULE:
An explicit rep reset returns the private planning view to the official goal baseline for the active planning context and clears private planning overrides for that active planning view. Reset does not mutate official goals, operational truth, activity truth, leaderboard truth, compensation state, reports, exports, CRM state, Allstate state, or historical planning evidence beyond the future source-defined private planning reset behavior.

RESET_RULE:
If official goal baseline is unavailable, unresolved, not set, stale, invalidated, or not computable, reset behavior must preserve that protected state rather than inventing a target.

AUTHORITY_RULE:
Carry-forward and reset behavior is planning-state doctrine only. This contract does not define persistence technology, storage location, schema, API, server action, browser storage, auth, security, audit implementation, or production data handling.

---

SECTION_ID: REP_HOME_PLANNING_OUTPUT_CONSUMPTION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_HOME_PRIVATE_PLANNING_CONSUMPTION_BOUNDARY
- PRIVATE_PLANNING_OUTPUT_BOUNDARY

CONSUMPTION_RULE:
Rep Home may consume a compact private planning output, private target summary, or focus-relevant planning signal only when Rep Home source and adjacent goals/output/authorization source allow that consumption.

CONSUMPTION_RULE:
Goals owns deeper editing and review of private planning targets and planning assumptions. Rep Home consumption must remain summary or focus-assistance unless future source changes that ownership.

CONSUMPTION_RULE:
Private planning output on Rep Home remains private planning context by default. It is not official goal truth, not shared operational truth, not manager approval, not report/export truth, not leaderboard input, and not compensation input.

---

SECTION_ID: PYRAMID_GOAL_PROGRESS_SECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PYRAMID_GOAL_PROGRESS_DISPLAY_BOUNDARY
- PROTECTED_STATE_AND_FRESHNESS_DISPLAY

DISPLAY_SECTION:
SECTION_NAME: Today's Pyramid Goals
PRIMARY_PURPOSE: Show lightweight daily pyramid goal progress as rep-facing context without defining scoring, compensation, or validation.

EXAMPLE_DISPLAY_VALUES:
- Calls 56/100
- Quotes 3/5
- Talk time 100/180 minutes
- Policies 0/2

DISPLAY_RULE:
Today's Pyramid Goals must distinguish current progress from target, unknown from zero, unavailable from zero, ineligible from failed, not-yet-updated from zero, stale from current, invalidated from current, and not-computable from zero.

NON_OWNERSHIP_RULE:
This section does not define pyramid daily goal rules, eligible day logic, streak formulas, scoring, ranking, competition points, compensation, validation workflows, activity tracking, telemetry, or implementation.

---

SECTION_ID: FUTURE_MANAGER_ADMIN_GOAL_SETUP_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MANAGER_ADMIN_GOAL_SETUP_NON_OWNERSHIP_BOUNDARY
- FUTURE_SOURCE_GAP

FUTURE_SURFACE_NOTE:
Read B087_SETUP_SURFACE_AMENDMENT for the bounded same-agency ADMIN official-goal management workflow and its role-aware Goals destination. This facet reuses the existing official position, individual-goal and effective-month boundaries; it is distinct from the personal official-goal display and private-planning facet defined here.

NON_OWNERSHIP_RULE:
B059 does not define that page identity, setup workflow, permission model, edit authority, approval workflow, schema, audit behavior, route, component, backend service, security rule, or deployment path.

NON_OWNERSHIP_RULE:
B059 continues to own only the rep-facing Goals definition. B087 supplies the separately sourced ADMIN facet without requiring personal Rep participation; an ADMIN's own personal facet still requires its eligible OWN_REP context. Unlisted manager or other management behavior remains outside this handoff. Candidate source changes do not establish adoption, merge, runtime implementation or live access; those require their applicable separate human decisions.

---

SECTION_ID: ADMIN_DIAGNOSTIC_SUPPORT_VISIBILITY_FUTURE_SOURCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_PLANNING_VISIBILITY_BOUNDARY
- ADMIN_DIAGNOSTIC_SUPPORT_VISIBILITY_FUTURE_SOURCE_BOUNDARY

VISIBILITY_RULE:
Private planning targets, saved private planning configuration, baseline-window preferences, and private projection outputs are not manager-visible, admin-visible, report-visible, export-visible, leaderboard-visible, or shared-output values by default.

VISIBILITY_RULE:
Future admin diagnostic or support visibility may exist only when authorization, role/scope, privacy, audit, support workflow, and implementation source explicitly define it.

VISIBILITY_RULE:
Support or diagnostic visibility must not silently convert private planning into manager approval, official goal truth, shared output truth, operational truth, report truth, export truth, leaderboard input, compensation input, CRM state, or Allstate state.

---

SECTION_ID: PROTECTED_STATE_AND_SIMPLE_UI_STATUS_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROTECTED_STATE_AND_FRESHNESS_DISPLAY
- SIMPLE_UI_STATUS_BEHAVIOR

PROTECTED_STATES:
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

STATUS_LABELS:
- ACHIEVED
- IN_PROGRESS
- NOT_SET

RULE:
The Goals page may use simple rep-facing status labels only when they preserve source meaning. Simple labels must not erase protected states.

RULE:
Zero must remain distinct from unknown, unavailable, unresolved, not entered, not yet updated, stale, invalidated, and not computable.

RULE:
The page must avoid product language that implies hidden manager approval, assigned work, official action plans, formal coaching, leaderboard rank, compensation eligibility, or guaranteed production correctness.

---

SECTION_ID: ADJACENT_PAGE_HANDOFFS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADJACENT_PAGE_HANDOFF_BOUNDARY
- PRODUCT_SURFACE_HANDOFFS

HANDOFF:
TARGET_PAGE_OR_SURFACE: Rep Home
HANDOFF_MEANING: Daily operating page may consume compact private planning summary or focus signal; Goals owns deeper planning review and target editing.

HANDOFF:
TARGET_PAGE_OR_SURFACE: Rep Stats
HANDOFF_MEANING: Deeper personal performance detail belongs to Rep Stats; Goals owns goal-oriented private planning and what-it-takes framing.

HANDOFF:
TARGET_PAGE_OR_SURFACE: Activity Review
HANDOFF_MEANING: Historical, late, correction, audit, or activity workflow review belongs outside Goals.

HANDOFF:
TARGET_PAGE_OR_SURFACE: Future Manager/Admin Goal Setup
HANDOFF_MEANING: Official goal setup and mutation authority require separate source and are not defined by B059.

HANDOFF:
TARGET_PAGE_OR_SURFACE: Future Leaderboard / Comparison
HANDOFF_MEANING: Ranking, scoring, competition, peer comparison, points, and public/shared competitive output remain outside Goals.

HANDOFF:
TARGET_PAGE_OR_SURFACE: Future Reports / Exports
HANDOFF_MEANING: Report/export formatting, distribution, eligibility, and visibility authority remain outside Goals.

---

SECTION_ID: FUTURE_COMPUTATION_DATA_AUTH_OUTPUT_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SOURCE_GAPS
- NON_AUTHORIZATION_BOUNDARY

FUTURE_SOURCE_NEED:
Computation source must define any executable formula semantics or exact calculation interpretation required for what-it-takes, needed-per-day, projected finish, projected gap, projected surplus, close ratio, baseline-window use, rounding, or protected calculation states.

FUTURE_SOURCE_NEED:
Data/persistence source must define any durable private planning target/configuration storage, period rollover recalculation storage behavior, reset storage behavior, audit behavior, production persistence, browser storage, Firestore schema, provider, collections, fields, DTOs, APIs, or server actions.

FUTURE_SOURCE_NEED:
Authorization source must define any future visibility or action eligibility for official goal setup, admin diagnostics, support visibility, goal mutation, private planning visibility, report/export exposure, or shared output consumption.

FUTURE_SOURCE_NEED:
Output source must define any shared output, dashboard, report, export, leaderboard, competition, or manager-visible consumption of Goals values.

FUTURE_SOURCE_NEED:
Activity source must define any activity entry, correction, late history, audit, or activity workflow behavior that a future Goals page links to or summarizes.

FUTURE_SOURCE_NEED:
Manager/admin setup source must define official goal setup page identity, workflow, mutation authority, validation, audit, and implementation authority before any official goal setup implementation is planned.

NON_AUTHORIZATION_RULE:
Naming a future source need here is blocker classification and routing guidance only. It is not an implementation task, implementation plan, or execution approval.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_BLOCKED_BEHAVIOR
- DRIFT_CONTROL

BLOCKED_BEHAVIOR:
- Building a Goals route, durable shell, component, stylesheet, data layer, API, server action, auth layer, security rule, or persistence layer from B059 alone.
- Treating private target values as official goals.
- Letting reps mutate official goals from the Goals page.
- Treating saved private planning carry-forward as production persistence authorization.
- Treating reset to official goal baseline as official goal mutation.
- Treating what-it-takes projections as official formulas, official operational truth, compensation truth, leaderboard truth, or report/export truth.
- Treating baseline-window selection as global data filtering, official history mutation, or formula definition.
- Treating one-active-assumption planning as an executable projection engine.
- Making private planning manager-visible, admin-visible, report-visible, export-visible, leaderboard-visible, or shared-output-visible by default.
- Defining manager/admin goal setup inside the rep-facing Goals page definition.
- Defining pyramid scoring, pyramid streak scoring, competition scoring, compensation, or payout behavior.
- Defining CRM or Allstate integration behavior.
- Creating implementation prompts, tests, generated artifact commits, deployment steps, approval, merge, auto-approval, or auto-merge based on this contract.

HIGH_RISK_LANGUAGE_BLOCK:
- "The Goals page saves production planning targets."
- "The private target is the new goal."
- "The reset updates the official goal."
- "The projection is the official forecast."
- "The manager can see all private planning by default."
- "B059 authorizes the Goals implementation."

ALLOWED_PRODUCT_LANGUAGE_EXAMPLES:
- "Private planning target"
- "Planning assumption"
- "What it takes"
- "Projected finish"
- "Projected gap"
- "Projected surplus"
- "Needed per remaining workday"
- "Reset to official goal baseline"
- "Private by default"
- "Source-only page definition"

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
Automated validation and route checks may provide evidence that this source is well-formed and discoverable, but they do not approve doctrine, source promotion, implementation planning, implementation execution, or merge.

VALIDATION_RULE:
Human review remains required for this source change, branch/PR approval, source promotion, merge, implementation planning approval, and implementation execution approval.

VALIDATION_RULE:
Changed-file containment for this source PR must remain source-only and must exclude app runtime, route, schema, auth, security, generated inventory staging, test, package, dependency, deployment, CRM, Allstate, report, export, compensation, scoring, and leaderboard artifacts.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOALS_PAGE_DEFINITION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The contract defines Goals as a rep-facing page definition.
- The contract keeps the Goals page source-only and not shell-ready.
- The contract separates official goals from private planning targets.
- The contract allows private Sold Allstate Items target planning without mutating official goals.
- The contract defines saved private planning carry-forward across periods unless changed or reset.
- The contract defines reset to official goal baseline as private planning reset behavior only.
- The contract defines what-it-takes projection outputs as planning interpretation only.
- The contract defines baseline-window selection as private projection input only.
- The contract preserves one active planning assumption at a time.
- The contract allows Rep Home to consume compact private planning context only within source-defined boundaries.
- The contract defines Today's Pyramid Goals as lightweight display context without scoring, ranking, competition, compensation, or validation authority.
- The contract routes the separately owned role-aware ADMIN official-goal management facet to B087, while preserving personal Rep eligibility and private-planning privacy.
- The contract preserves private planning as private by default and routes admin diagnostic/support visibility to future source.
- The contract preserves protected states and simple status labels without collapsing unknown/unavailable/unresolved states into zero.
- The contract names future computation, data, auth, output, activity, and manager/admin setup source needs without turning them into implementation tasks.
- The contract blocks route, shell, app, schema, API, backend, auth, security, persistence, formula, report/export, leaderboard, compensation, CRM, Allstate, prompt, approval, merge, auto-approval, and auto-merge behavior.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify what the Goals page is responsible for, what adjacent sources own, what private planning carry-forward means, and why B059 does not authorize implementation planning or execution.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOALS_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B059_GOALS_PAGE_DEFINITION_DOES_NOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- GOALS_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION
- IMPLEMENTATION_CONTROL
STATEMENT: B059 defines the source-only Goals page contract for official goal display, private planning target review, what-it-takes planning outputs, baseline-window selection, one-active-assumption planning, carry-forward/reset behavior, Rep Home consumption boundaries, pyramid goal progress display, and manager/admin setup non-ownership; it does not authorize route creation, app implementation, schema, auth, persistence, formulas, reports, exports, leaderboard, compensation, CRM, Allstate integration, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.
RATIONALE: Page definition source must be useful for later product work without becoming implementation permission.
ENFORCEMENT: Future work must route to this contract for Goals page responsibility claims and must separately obtain owning source plus exact human approval before implementation planning or execution.
