DOC_ID: ZPE-BUILD-053
DOC_TITLE: Rep Home Page Definition Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-06-22
LAST_UPDATED: 2026-10-27
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- REP_HOME_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION
- REP_FACING_DAILY_OPERATING_PAGE
- CURRENT_MONTH_SOLD_ALLSTATE_ITEMS_PACE_DISPLAY
- TODAYS_RECOMMENDED_FOCUS_DISPLAY
- SAME_DAY_QUICK_ACTIVITY_ENTRY_PLACEMENT
- PYRAMID_HIT_AND_STREAK_DISPLAY
- PRIVATE_PLANNING_CONTEXT_DISPLAY
- COMPACT_LEADERBOARD_SNAPSHOT_DISPLAY_BOUNDARY
- PROTECTED_STATE_AND_HANDOFF_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- REP_HOME_PAGE_DEFINITION_PURPOSE
- REP_HOME_SOURCE_ONLY_BOUNDARY
- REP_HOME_ROUTE_AND_PROTOTYPE_EVIDENCE_BOUNDARY
- REP_HOME_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- REP_HOME_AUDIENCE_AND_JOB_TO_BE_DONE
- REP_HOME_DISPLAY_COMPOSITION
- REP_HOME_SOLD_ALLSTATE_ITEMS_PACE_ANCHOR
- REP_HOME_SAME_DAY_QUICK_ACTIVITY_ENTRY_BOUNDARY
- REP_HOME_PYRAMID_HIT_AND_STREAK_DISPLAY_BOUNDARY
- REP_HOME_PRIVATE_PLANNING_CONTEXT_BOUNDARY
- REP_HOME_COMPACT_LEADERBOARD_SNAPSHOT_BOUNDARY
- REP_HOME_PROTECTED_STATES_AND_FRESHNESS_SEMANTICS
- REP_HOME_PRODUCT_LANGUAGE_RULES
- REP_HOME_ADJACENT_PAGE_HANDOFFS
- REP_HOME_FUTURE_COMPUTATION_DATA_AUTHORITY_NEEDS
- REP_HOME_EXPLICIT_BLOCKED_BEHAVIOR
- REP_HOME_VALIDATION_AND_HUMAN_REVIEW
- REP_HOME_ACCEPTANCE_CHECK
- REP_HOME_FINAL_RULE

DOES_NOT_OWN:
- ROUTE_CREATION
- ROUTE_RENAME
- DURABLE_PAGE_SHELL
- APPLICATION_RUNTIME_BEHAVIOR
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- PROVIDER_SELECTION
- COLLECTION_DESIGN
- FIELD_DESIGN
- DTO_DESIGN
- API_ROUTE_DESIGN
- SERVER_ACTION_DESIGN
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- ROUTE_GUARDS
- SECURITY_RULES
- DEPLOYMENT_WORKFLOWS
- PACKAGE_CONFIG
- DEPENDENCY_CHANGES
- GENERATED_ARTIFACTS
- EXECUTABLE_TESTS
- IMPLEMENTATION_PROMPT_CREATION
- OFFICIAL_ACTIVITY_WORKFLOW
- OFFICIAL_ACTIVITY_TRACKING
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_AUDIT_WORKFLOW
- LATE_ACTIVITY_ENTRY_WORKFLOW
- HISTORICAL_ACTIVITY_ENTRY_WORKFLOW
- OFFICIAL_GOAL_MUTATION
- OFFICIAL_FORMULA_ENGINE
- PROJECTION_ENGINE
- LEADERBOARD_FORMULA
- RANKING_TRUTH
- SCORING_TRUTH
- COMPETITION_RULES
- COMPENSATION_TRUTH
- BONUS_TRUTH
- PAYOUT_TRUTH
- PAY_PLAN_TRUTH
- SHARED_DASHBOARD_TRUTH
- REPORTS
- EXPORTS
- MANAGER_COMPARISON_ANALYTICS
- CRM_INTEGRATION
- ALLSTATE_INTEGRATION
- PRODUCTION_DATA_INGESTION
- PR_APPROVAL
- MERGE_APPROVAL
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
- app/src/roster-rep-status/prototype-surface.tsx
- app/src/roster-rep-status/daily-action-control.tsx
- app/src/roster-rep-status/daily-action.ts

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
- REP_HOME
- REP_DAILY_OPERATING_PAGE
- SOLD_ALLSTATE_ITEMS
- PYRAMID_HIT
- PRIVATE_PLANNING
- LEADERBOARD_SNAPSHOT_BOUNDARY
- SOURCE_ONLY
- DRIFT_CONTROL
- RETRIEVAL_FIRST

---

SECTION_ID: REP_HOME_PAGE_DEFINITION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- REP_HOME_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION

STATEMENT:
ZPE-BUILD-053 defines the source-only Rep Home page definition required by ZPE-BUILD-052 before any durable Rep Home shell, route, implementation, schema, auth, security, persistence, output, formula, or deployment work is planned or executed.

GOALS:
- DEFINE_CANONICAL_REP_HOME_PAGE_IDENTITY
- DEFINE_REP_HOME_AUDIENCE_AND_JOB_TO_BE_DONE
- DEFINE_REP_HOME_REQUIRED_DISPLAY_SECTIONS
- DEFINE_REP_HOME_VALUES_METRICS_AND_USER_DECISIONS
- DEFINE_REP_HOME_INPUT_PLACEMENT_AND_BOUNDARIES
- DEFINE_REP_HOME_FUTURE_COMPUTATION_AND_DATA_NEEDS
- DEFINE_REP_HOME_ADJACENT_PAGE_HANDOFFS
- PRESERVE_SOURCE_ONLY_NON_AUTHORIZATION

NON_GOALS:
- CREATE_ROUTE
- RENAME_ROUTE
- CREATE_DURABLE_PAGE_SHELL
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION
- DEFINE_SCHEMA_OR_API
- DEFINE_AUTH_OR_SECURITY_IMPLEMENTATION
- DEFINE_OFFICIAL_FORMULAS
- DEFINE_LEADERBOARD_RANKING_TRUTH
- DEFINE_COMPENSATION_OR_PAY_PLAN_TRUTH

DOCTRINE:
The Rep Home page is a rep-facing daily operating surface. It helps a rep understand current-month Sold Allstate Items pace, today's recommended focus, same-day local activity entry, pyramid hit or streak context, private planning context, and compact competitive context without becoming the owner of official workflow, official computation, shared output, production persistence, or authorization implementation.

---

SECTION_ID: REP_HOME_SOURCE_ONLY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY:
This document is source-only.

BOUNDARY:
This document does not authorize app code changes, route creation, route renaming, runtime implementation, frontend implementation, backend implementation, schema design, provider selection, data ingestion, security rules, auth implementation, deployment work, generated artifact updates, executable tests, implementation prompt creation, PR approval, merge approval, auto-approval, or auto-merge.

BOUNDARY:
Workflow success, validation success, review evidence, or the existence of B053 as ACTIVE source is not human approval to plan or execute implementation.

RULE_TYPE: INVARIANT
RULE_ID: B053_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- REP_HOME_PAGE_DEFINITION
- IMPLEMENTATION_CONTROL
STATEMENT: B053 defines the Rep Home page contract only and must not be treated as implementation approval.
RATIONALE: Page definition, shell creation, runtime behavior, production data, and authorization enforcement are separate governance steps.
ENFORCEMENT: Stop at source definition unless a later exact human request and current repository doctrine approve a defined implementation target.

---

SECTION_ID: REP_HOME_ROUTE_AND_PROTOTYPE_EVIDENCE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SURFACE_PAGE_DEFINITION
- EVIDENCE_BOUNDARY

EVIDENCE_BOUNDARY:
The existing `/roster-rep-status` route and `app/src/roster-rep-status/**` prototype files are implementation evidence only.

EVIDENCE_BOUNDARY:
The current prototype may inform product-source review because it demonstrates local, synthetic, non-production rep-facing display assistance, protected unknown or not-computable states, and non-official boundary language.

EVIDENCE_BOUNDARY:
The current prototype does not own canonical page identity, durable route identity, product language, page responsibilities, activity workflow, formula truth, ranking truth, official output truth, or source authorization.

EVIDENCE_BOUNDARY:
B045 app artifact observations, screenshots, UI text, code structure, component names, and the existing `/roster-rep-status` path must not be treated as controlling doctrine.

ROUTE_IDENTITY_RULE:
The canonical human-facing product page name is `Rep Home`.

ROUTE_IDENTITY_RULE:
`/roster-rep-status` is a technical/prototype route evidence label unless and until later source explicitly promotes, replaces, or maps it.

ROUTE_IDENTITY_RULE:
`Roster Rep Status` and `roster-rep-status` must not be used as canonical product-language labels for the Rep Home page definition.

---

SECTION_ID: REP_HOME_PAGE_IDENTITY_AND_LIFECYCLE_STATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_HOME_PAGE_DEFINITION
- PAGE_LIFECYCLE_STATE

PAGE_IDENTITY:
PAGE_NAME: Rep Home
PAGE_CATEGORY: REP_FACING_DAILY_OPERATING_PAGE
PRIMARY_ACTOR: REP
PRIMARY_SCOPE: OWN_REP_OPERATIONAL_CONTEXT
PRIMARY_PERIOD_CONTEXT: CURRENT_DAY_AND_CURRENT_MONTH

PAGE_LIFECYCLE_STATE:
B053 creates the Rep Home page-definition contract. Under ZPE-BUILD-052, Rep Home reaches `PAGE_DEFINITION_CONTRACT_CREATED` only after B053 is human-reviewed and merged.

PAGE_LIFECYCLE_STATE:
`PAGE_DEFINITION_CONTRACT_CREATED` does not equal `PAGE_SHELL_AUTHORIZED`, `PAGE_IMPLEMENTATION_AUTHORIZED`, `FORMULA_AUTHORIZED`, `PERSISTENCE_AUTHORIZED`, `AUTHORIZATION_IMPLEMENTATION_AUTHORIZED`, or `SHARED_OUTPUT_AUTHORIZED`.

PAGE_IDENTITY_RULE:
Rep Home is the rep's first daily product surface for answering "Where am I this month, what should I focus on today, what can I update now, and what context should I keep in mind?"

PAGE_IDENTITY_RULE:
Rep Home is not a manager dashboard, admin console, report builder, export surface, CRM workspace, Allstate system of record, compensation calculator, official leaderboard engine, or shared output authority.

---

SECTION_ID: REP_HOME_AUDIENCE_AND_JOB_TO_BE_DONE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_FACING_DAILY_OPERATING_PAGE
- USER_DECISIONS

AUDIENCE:
The primary audience is a rep viewing their own current operational context.

JOB_TO_BE_DONE:
Rep Home must help the rep quickly decide:
- whether current-month Sold Allstate Items pace needs attention;
- what today's recommended focus should be;
- whether same-day activity values should be entered or reviewed;
- whether pyramid hit or streak context needs protection;
- whether private planning assumptions change today's interpretation;
- whether compact competitive context matters enough to open the full Leaderboard later.

USER_DECISION_BOUNDARY:
Rep Home may guide attention, planning, and navigation.

USER_DECISION_BOUNDARY:
Rep Home must not assign official work, mutate official goals, record official activity truth, approve corrections, publish shared output, determine compensation, or grant cross-rep visibility.

---

SECTION_ID: REP_HOME_DISPLAY_COMPOSITION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_HOME_DISPLAY_COMPOSITION
- REQUIRED_DISPLAY_INVENTORY

REQUIRED_DISPLAY_SECTION:
Rep Home must include a page header or context band that establishes the rep-visible current-day and current-month context without exposing source doctrine labels as product UI.

REQUIRED_DISPLAY_SECTION:
Rep Home must include a current-month Sold Allstate Items pace area.

REQUIRED_DISPLAY_SECTION:
Rep Home must include a today's recommended focus area.

REQUIRED_DISPLAY_SECTION:
Rep Home must include same-day quick activity entry placement.

REQUIRED_DISPLAY_SECTION:
Rep Home must include pyramid hit and streak context.

REQUIRED_DISPLAY_SECTION:
Rep Home must include private planning context.

REQUIRED_DISPLAY_SECTION:
Rep Home must include a compact leaderboard snapshot display boundary.

REQUIRED_DISPLAY_SECTION:
Rep Home must include freshness, unavailable, not-entered, not-computable, or review-needed state surfaces when applicable.

REQUIRED_DISPLAY_SECTION:
Rep Home must include navigation or handoff affordances to adjacent pages when deeper analysis, historical review, full leaderboard, manager views, report/export, or admin/source review is needed.

DISPLAY_PRIORITY_RULE:
Rep Home should privilege fast rep interpretation over exhaustive detail.

DISPLAY_PRIORITY_RULE:
Deep diagnostic details, source trace, admin review details, manager comparison analytics, and report/export concerns must route away from Rep Home unless later source explicitly changes the page responsibility.

AMENDMENT_HANDOFF:
Read B087_SETUP_SURFACE_AMENDMENT and B087_AGENCY_ACTUALS_AMENDMENT for the compact read-only agency context near the top of Home, its bounded display inventory, Setup editor handoff and protected projection availability. Shared header and navigation presentation also routes to B087_SETUP_SURFACE_AMENDMENT. These handoffs do not widen the personal Rep widgets or transfer detailed agency reporting into Rep Home.

---

SECTION_ID: REP_HOME_SOLD_ALLSTATE_ITEMS_PACE_ANCHOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CURRENT_MONTH_SOLD_ALLSTATE_ITEMS_PACE_DISPLAY
- SOLD_ALLSTATE_ITEMS

PACE_ANCHOR:
Sold Allstate Items is the primary current-month outcome anchor for Rep Home.

PACE_ANCHOR:
Rep Home may display monthly goal, month-to-date progress, projected finish, projected gap or surplus, needed per remaining eligible workday, and a narrative pace interpretation only when future computation source defines the calculation behavior and protected-state handling required for those values.

PACE_ANCHOR:
Rep Home must preserve the distinction between official goal context and private planning context.

PACE_ANCHOR:
Rep Home must not define new metric identity, official formula logic, projection algorithm, goal mutation workflow, compensation interpretation, pay plan interpretation, or shared output truth.

SOURCE_ROUTING:
Sold Allstate Items metric identity and meaning route to ZPE-ACTIVITY-006.

SOURCE_ROUTING:
Official goal meaning and goal boundaries route to ZPE-GOALS-001.

SOURCE_ROUTING:
Planning target and projection sandbox boundaries route to ZPE-GOALS-002.

SOURCE_ROUTING:
Formula and derived metric calculation behavior routes to ZPE-COMP-002.

---

SECTION_ID: REP_HOME_SAME_DAY_QUICK_ACTIVITY_ENTRY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SAME_DAY_QUICK_ACTIVITY_ENTRY_PLACEMENT
- ACTIVITY_ENTRY_BOUNDARY

QUICK_ENTRY_RULE:
Rep Home owns same-day quick activity entry placement as a page-definition requirement.

QUICK_ENTRY_RULE:
Rep Home may place quick entry controls or entry affordances near the Sold Allstate Items pace, today's focus, or pyramid context when later implementation source authorizes a shell or controls.

QUICK_ENTRY_RULE:
Quick entry placement may be used to refresh local display interpretation for Sold Allstate Items, pyramid context, and today's recommended focus only within the authority granted by later source.

QUICK_ENTRY_RULE:
Rep Home does not own official activity workflow, official activity tracking, persistence, validation, audit, reconciliation, correction, late entry, historical entry, manager approval, reports, exports, or output publication.

HANDOFF_RULE:
Late entry, historical entry, correction, audit, reconciliation, official activity workflow, and activity review concerns must hand off to Activity Review or later owning source.

---

SECTION_ID: REP_HOME_PYRAMID_HIT_AND_STREAK_DISPLAY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PYRAMID_HIT_AND_STREAK_DISPLAY
- GOAL_DISPLAY

PYRAMID_RULE:
Pyramid hit and streak context is core Rep Home display content, not an optional decorative metric.

PYRAMID_RULE:
Rep Home may show whether the rep is on track for today's pyramid hit, whether a pyramid hit is recorded or still needed, and whether streak context is protected or at risk by consuming GOALS-001 pyramid and eligible-day semantics, while future source must still define remaining computation, freshness, display, and protected-state behavior before official implementation.

PYRAMID_RULE:
Rep Home must preserve eligible-day semantics, half-day semantics, weekend and holiday semantics, out-of-office semantics, new-rep semantics, inactive/archived/test-rep semantics, and unresolved state semantics from owning source.

PYRAMID_RULE:
Pyramid hit and streak language must be motivational and operationally useful without becoming scoring, bonus, compensation, pay plan, disciplinary, or official leaderboard truth.

NON_OWNERSHIP_RULE:
Rep Home does not define pyramid formula logic, streak formula logic, official hit validation, compensation, bonus eligibility, persistence, manager approval, ranking, leaderboard points, or output publication.

SOURCE_ROUTING:
Goal and pyramid target meaning routes to ZPE-GOALS-001.

SOURCE_ROUTING:
Activity metric identity routes to ZPE-ACTIVITY-006.

SOURCE_ROUTING:
Formula and derived metric calculation behavior routes to ZPE-COMP-002.

---

SECTION_ID: REP_HOME_PRIVATE_PLANNING_CONTEXT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_PLANNING_CONTEXT_DISPLAY
- PRIVATE_PLANNING_BOUNDARY

PRIVATE_PLANNING_RULE:
Rep Home may display private planning context to the rep as a planning interpretation aid.

PRIVATE_PLANNING_RULE:
Private planning context is rep-visible and private by default unless later source explicitly defines another visibility boundary.

PRIVATE_PLANNING_RULE:
Private planning context must not be treated as official goal mutation, official commitment, manager-visible promise, shared dashboard truth, report/export truth, leaderboard truth, compensation truth, or pay plan input.

PRIVATE_PLANNING_RULE:
Private planning context may help explain "what it takes" or "today's focus" only as a private planning interpretation, not as official calculation authority.

SOURCE_ROUTING:
Private planning target and projection sandbox boundaries route to ZPE-GOALS-002.

SOURCE_ROUTING:
Visibility and sharing boundaries route to ZPE-AUTH-001, ZPE-AUTH-002, ZPE-AUTH-003, ZPE-OUTPUT-002, and future source as applicable.

---

SECTION_ID: REP_HOME_COMPACT_LEADERBOARD_SNAPSHOT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- COMPACT_LEADERBOARD_SNAPSHOT_DISPLAY_BOUNDARY
- LEADERBOARD_CAUTION

LEADERBOARD_SNAPSHOT_RULE:
Rep Home must reserve a compact leaderboard snapshot display area for future active competition context once later source defines leaderboard rank, points, eligibility, freshness, and official competition behavior.

LEADERBOARD_SNAPSHOT_RULE:
The compact snapshot may display current rep rank and points, current leader and points, a small group of reps immediately above and below the current rep, listed reps' points, and a link or handoff to the full Leaderboard page once later source defines those values.

LEADERBOARD_SNAPSHOT_RULE:
The compact snapshot must remain shallow. It must not display deeper peer stat comparisons, why another rep is ahead, close ratio, conversion, trend analysis, manager notes, compensation, bonus, payout, pay plan interpretation, or "you need X to pass" messaging unless later source explicitly authorizes the behavior.

LEADERBOARD_SNAPSHOT_RULE:
Rep Home does not define points formula, rank formula, scoring formula, competition rules, reset behavior, eligibility, tie behavior, official leaderboard truth, compensation truth, bonus truth, payout truth, or pay plan truth.

HANDOFF_RULE:
Detailed ranking, points explanation, competition rules, tie handling, reset behavior, and leaderboard history must hand off to a later full Leaderboard source.

---

SECTION_ID: REP_HOME_PROTECTED_STATES_AND_FRESHNESS_SEMANTICS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PROTECTED_STATE_AND_HANDOFF_BOUNDARY
- FRESHNESS_DISPLAY

PROTECTED_STATE_RULE:
Rep Home must not collapse unknown, unavailable, unresolved, ineligible, not-entered, not-computable, stale, or not-yet-updated states into zero.

PROTECTED_STATE_RULE:
Rep Home may use compact rep-facing labels such as `Not entered yet`, `Updated today`, `Not enough information`, `Goal not set`, `Leaderboard not updated`, `Projection unavailable`, `Private planning`, or `Needs review` when those labels preserve source distinctions.

PROTECTED_STATE_RULE:
Product UI may simplify state language for reps, but source, admin, audit, debug, formula, and future implementation behavior must preserve the underlying distinctions.

PROTECTED_STATE_RULE:
Freshness, last-updated, and not-yet-updated language must not imply official tracking, persistence, synchronization, or shared output unless later source defines those behaviors.

SOURCE_ROUTING:
Protected calculation states route to ZPE-COMP-002.

SOURCE_ROUTING:
Shared output and derived-value consumption boundaries route to ZPE-OUTPUT-002.

SOURCE_ROUTING:
Lifecycle, roster, and rep status boundaries route to ZPE-LIFECYCLE-001 and ZPE-LIFECYCLE-002.

---

SECTION_ID: REP_HOME_PRODUCT_LANGUAGE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_LANGUAGE
- REP_HOME_DISPLAY

LANGUAGE_RULE:
Rep Home product language should be plain-English, rep-facing, motivational, and operationally useful.

LANGUAGE_RULE:
Rep Home product language must avoid source IDs, doctrine labels, internal contract vocabulary, implementation labels, route labels, and debug-state language in normal user-facing UI.

LANGUAGE_RULE:
Rep Home product language must not shame, surveil, discipline, threaten, or imply manager or company judgment from private planning or protected state values.

LANGUAGE_RULE:
Rep Home product language must not imply official assignment, official approval, compensation effect, leaderboard truth, or pay plan effect unless later source explicitly defines that behavior.

BLOCKED_LANGUAGE_EXAMPLES:
- `ZPE-GOALS-002 private planning sandbox`
- `roster-rep-status`
- `B045 source-backed state`
- `You failed your pyramid`
- `Manager will see this plan`
- `Guaranteed payout`
- `Official rank change`

ALLOWABLE_LANGUAGE_EXAMPLES:
- `Private planning`
- `Updated today`
- `Not entered yet`
- `Focus for today`
- `On pace`
- `Needs review`
- `Open Leaderboard`

---

SECTION_ID: REP_HOME_ADJACENT_PAGE_HANDOFFS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADJACENT_PAGE_HANDOFFS
- PAGE_RESPONSIBILITY_BOUNDARY

HANDOFF_PAGE:
Rep Stats owns deeper personal performance detail beyond the Rep Home summary.

HANDOFF_PAGE:
Goals / Planning owns deeper private planning and goal-context work beyond the Rep Home summary.

HANDOFF_PAGE:
Activity Review owns historical activity, late entry, correction, audit, review, and reconciliation workflows.

HANDOFF_PAGE:
Full Leaderboard owns detailed competition context, ranking explanation, points detail, and leaderboard history after later source defines those behaviors.

HANDOFF_PAGE:
Manager Home, Manager Rep Detail, and Manager Comparison own manager-facing summaries, supervised-scope visibility, and comparison analytics after later source defines those behaviors.

HANDOFF_PAGE:
Reports / Export owns official report and export concerns after later source defines output behavior.

HANDOFF_PAGE:
Admin / Source / Prototype Review owns admin, source trace, debug, review, and validation details.

HANDOFF_RULE:
Rep Home may summarize or link to adjacent concerns, but it must not absorb deep analysis, workflow authority, shared output authority, or manager/admin authority.

---

SECTION_ID: REP_HOME_FUTURE_COMPUTATION_DATA_AUTHORITY_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_COMPUTATION_NEEDS
- FUTURE_DATA_NEEDS
- AUTHORITY_GAP_CLASSIFICATION

FUTURE_COMPUTATION_NEED:
Current-month Sold Allstate Items pace display requires later source to define current progress, projected finish, projected gap or surplus, needed per remaining eligible workday, protected-state handling, freshness, and non-zero-collapse behavior before official implementation.

FUTURE_COMPUTATION_NEED:
Today's recommended focus requires later source to define allowed inputs, priority behavior, protected states, and whether the recommendation is display assistance, official workflow, or another class of output.

FUTURE_COMPUTATION_NEED:
Pyramid hit and streak display must consume GOALS-001 pyramid daily goal, pyramid hit, eligible pyramid day, eligible-day/streak, half-day, weekend/holiday, OOO, new-rep, inactive/archived/test-rep, and unresolved-state semantics; future source must define any remaining computation, freshness, protected-state display, official-output, persistence, or implementation behavior before official implementation.

FUTURE_COMPUTATION_NEED:
Compact leaderboard snapshot requires later source to define points, rank, competition eligibility, tie behavior, reset behavior, freshness, protected states, and official/non-official boundaries before official values appear.

FUTURE_DATA_NEED:
Rep Home future implementation must identify required data needs before schema, provider, Firestore, collection, field, DTO, API, server action, backend, or ingestion design.

FUTURE_AUTHORITY_NEED:
Private planning visibility, same-day activity entry authority, leaderboard visibility, manager handoffs, shared outputs, and report/export access require future authorization and output source before implementation.

BOUNDARY:
These are future source needs, not implementation tasks.

---

SECTION_ID: REP_HOME_EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BLOCKED_BEHAVIOR
- DRIFT_CONTROL

BLOCKED_BEHAVIOR:
B053 must not create, rename, move, or implement any route.

BLOCKED_BEHAVIOR:
B053 must not modify application runtime behavior, frontend code, backend code, Firestore schema, collection design, field design, DTOs, API routes, server actions, auth, authorization, route guards, security rules, deployment, package config, dependencies, generated artifacts, tests, or implementation prompts.

BLOCKED_BEHAVIOR:
B053 must not define official activity entry workflow, tracking workflow, correction workflow, audit workflow, late entry workflow, historical entry workflow, official validation behavior, or persistence behavior.

BLOCKED_BEHAVIOR:
B053 must not define official goal mutation, official formulas, projection engines, leaderboard formulas, ranking truth, scoring truth, competition rules, compensation, bonus, payout, pay plan, shared dashboard truth, report behavior, export behavior, manager comparison analytics, CRM integration, Allstate integration, or production data ingestion.

BLOCKED_BEHAVIOR:
B053 must not convert readiness evidence, source maturity, prototype success, validation success, or local UI evidence into implementation tasks.

---

SECTION_ID: REP_HOME_VALIDATION_AND_HUMAN_REVIEW
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
B053 creation is valid only when the new source file and required routing/index/dependency-map updates are read back after editing.

VALIDATION_RULE:
B053 creation is valid only when changed-file containment excludes app/runtime/backend/frontend/schema/auth/security/deployment/package/config/dependency/generated/test/prompt artifacts.

VALIDATION_RULE:
B053 creation is valid only when repository validation, source validation, route/index verification, stale-route scan, vocabulary/source validation, and diff whitespace checks are run when available, or any unavailable checks are reported.

HUMAN_REVIEW_RULE:
Human review remains required for source changes, PR approval, source promotion, merge, implementation planning approval, and implementation execution approval.

HUMAN_REVIEW_RULE:
Validation success is evidence only. It does not approve doctrine, implementation planning, implementation execution, or merge.

---

SECTION_ID: REP_HOME_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- REP_HOME_PAGE_DEFINITION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The document defines canonical Rep Home page identity.
- The document treats `/roster-rep-status` as prototype evidence only.
- The document defines rep audience and daily operating job-to-be-done.
- The document requires current-month Sold Allstate Items pace display.
- The document requires today's recommended focus display.
- The document requires same-day quick activity entry placement while blocking official activity workflow ownership.
- The document requires pyramid hit and streak context while blocking scoring, compensation, and leaderboard truth.
- The document defines private planning context as rep-visible and private by default.
- The document reserves compact leaderboard snapshot display while blocking leaderboard formula, rank, scoring, and compensation truth.
- The document preserves unknown, unavailable, unresolved, ineligible, not-entered, not-computable, stale, and not-yet-updated state distinctions.
- The document defines rep-facing product language boundaries.
- The document defines adjacent page handoffs.
- The document classifies future computation, data, persistence, output, and authorization needs without converting them into implementation tasks.
- The document blocks route, app, runtime, frontend, backend, schema, auth, security, deployment, package, dependency, generated, test, and prompt changes.
- The document preserves human review and non-authorization boundaries.
- The document aligns with ZPE-BUILD-052 and does not modify B052 ownership.

VALIDATION_STATEMENT:
B053 is valid when future work can discuss Rep Home page responsibilities, display inventory, protected states, handoffs, and future source needs without using prototype code, route labels, leaderboard temptation, computation gaps, or implementation enthusiasm as controlling doctrine.

---

SECTION_ID: REP_HOME_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- REP_HOME_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: REP_HOME_DEFINITION_BEFORE_REP_HOME_SHELL
APPLIES_TO:
- REP_HOME_PAGE_DEFINITION
- PRODUCT_SURFACE_BUILD_ORDER
STATEMENT: Rep Home must be defined as a source page contract before a durable Rep Home shell, route, implementation plan, or runtime feature is authorized.
RATIONALE: ZPE-BUILD-052 requires page responsibility definition before shell refinement and implementation.
ENFORCEMENT: Use B053 for Rep Home page definition claims and require later exact human approval plus current source support before implementation planning or execution.

RULE_TYPE: INVARIANT
RULE_ID: REP_HOME_IS_NOT_OFFICIAL_TRUTH_ENGINE
APPLIES_TO:
- REP_HOME_PAGE_DEFINITION
- COMPUTATION_BOUNDARY
- OUTPUT_BOUNDARY
STATEMENT: Rep Home summarizes, guides, and routes rep-facing daily context, but it does not independently create official activity truth, formula truth, ranking truth, output truth, compensation truth, persistence authority, or authorization implementation.
RATIONALE: Rep-facing usefulness must not collapse separate source authority lanes.
ENFORCEMENT: Route official workflow, computation, output, persistence, auth, security, leaderboard, and compensation questions to owning future source before implementation.
