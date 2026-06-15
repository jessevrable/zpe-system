DOC_ID: ZPE-BUILD-033
DOC_TITLE: Static Synthetic Rep Performance Snapshot Prototype Scope Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-15
LAST_UPDATED: 2026-06-15
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- POST_B032_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_SCOPE
- STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE
- REP_PERFORMANCE_SNAPSHOT_STATIC_DISPLAY_BOUNDARY
- STATIC_SYNTHETIC_ACTIVITY_METRIC_SNAPSHOT_BOUNDARY
- STATIC_TARGET_GAP_AND_ATTENTION_SUMMARY_PROTOTYPE_BOUNDARY
- SOURCE_ONLY_FUTURE_INVOCATION_GATE
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- PR_141_COMPLETION_AND_REMAINING_SCOPE_RECORD
- FUTURE_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_AUTHORITY_DECISION
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE
- STATIC_PERFORMANCE_SNAPSHOT_CONCEPT_RULES
- METRIC_GOAL_FORMULA_AND_OUTPUT_HANDOFF_RULES
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS
- CURRENT_SOURCE_ONLY_CONTAINMENT
- B033_ACCEPTANCE_CHECK
- B033_FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_OR_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- BUILD_TARGET_STATE_DEFINITIONS
- ACTIVITY_METRIC_BUSINESS_MEANING
- ACTIVITY_ENTRY_WORKFLOW
- OFFICIAL_ACTIVITY_STATE
- OFFICIAL_GOALS_OR_TARGET_VALUES
- PYRAMID_DAILY_GOAL_RULES
- FORMULA_DEFINITIONS_OR_PROJECTION_MATH
- OUTPUT_CONSUMPTION_BEHAVIOR
- APPLICATION_RUNTIME_BEHAVIOR
- FIRESTORE_SCHEMA_OR_COLLECTION_DESIGN
- DATABASE_SCHEMA
- DTO_PAYLOAD_OR_API_CONTRACTS
- AUTHENTICATION_AUTHORIZATION_OR_SECURITY_RULE_IMPLEMENTATION
- AUTH_CLAIMS
- ROUTE_GUARDS
- SECURITY_RULES
- DEPLOYMENT
- EXTERNAL_INTEGRATIONS
- TELEMETRY
- ENVIRONMENT_CONFIGURATION
- CUSTOMER_DATA_REAL_REP_DATA_OR_PRODUCTION_DATA_HANDLING
- SEED_OR_MIGRATION_DATA
- BUSINESS_WORKFLOW_MUTATION_SYNC_OR_RECALCULATION_LOGIC
- COMPENSATION_OR_SCORING_LOGIC
- LEADERBOARD_RANKING_OR_COMPETITION_LOGIC
- CLIENT_SIDE_INTERACTION_BEHAVIOR
- BROAD_UI_REDESIGN_OR_NAVIGATION_EXPANSION
- SHARED_DESIGN_SYSTEM
- PACKAGE_LOCKFILE_CONFIG_DEPENDENCY_OR_GENERATED_ARTIFACT_CHANGES
- EXECUTABLE_TEST_RUNNER_OR_APP_TESTS_SCOPE
- IMPLEMENTATION_PLANS_OR_RUNTIME_TASK_SEQUENCES
- CURRENT_RUN_ARTIFACT_CREATION_OR_IMPLEMENTATION_EXECUTION
- AUTO_APPROVAL_AUTO_MERGE_OR_MERGE

DEPENDS_ON:
- ZPE-BUILD-032
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-006
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-COMP-002
- ZPE-OUTPUT-002
- ZPE-APP-002

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-032_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT
- ACTIVITY_METRIC_PROTOTYPE
- TARGET_GAP_PROTOTYPE
- ATTENTION_SUMMARY_PROTOTYPE
- B032_FOLLOW_ON
- SOURCE_ONLY
- IMPLEMENTATION_GATE
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally creates a new build-readiness gate after B032 because PR #141 completed the static synthetic roster/rep scenario prototype and the next useful product-facing prototype surface touches performance metric concepts. B033 keeps that future surface fail-closed by confining it to static, synthetic, read-only, deterministic, visibly non-production, prototype-only data and display artifacts with no official metric calculation, formula, workflow, persistence, scoring, compensation, or production data authority.

---

SECTION_ID: B033_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- POST_B032_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_SCOPE

STATEMENT:
ZPE-BUILD-033 records the repository-authorized next source-only contract after PR #141 / B032 and defines whether a later exact-human-invoked implementation run may create a static synthetic rep performance snapshot prototype surface.

GOALS:
- Record what PR #141 completed.
- Record the source boundary gap for rep performance snapshot concepts after B032.
- Authorize only a later exact-human-invoked static synthetic rep performance snapshot prototype tranche.
- Authorize static synthetic records for calls, quotes, talk time, pyramid hits, targets, gaps, attention summaries, dashboard summaries, and projection helpers.
- Preserve activity metric, goals, computation, output, and app runtime ownership boundaries.
- Name exact future allowed path classes and artifact classes.
- Decide whether client-side presentation state is authorized.
- Preserve current-run source-only containment.
- Preserve human review and merge boundaries.

NON_GOALS:
- Implement the performance snapshot prototype in this run.
- Modify app implementation files in this run.
- Define official metrics, official activity state, official goals, official targets, formulas, projection math, pyramid-hit scoring, compensation logic, ranking logic, workflow behavior, schemas, APIs, auth, persistence, deployment, package/config files, tests, generated inventory, or runtime implementation.
- Create implementation plans, build execution plans, runtime task sequences, autonomous repair workflows, auto-fix behavior, auto-approval, auto-merge, or merge approval.
- Treat this contract, validation success, workflow success, source maturity, PR creation, or merge history as implementation approval or merge approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_033_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- B033_SOURCE_PR
STATEMENT: B033 is a source-only future-scope contract and does not itself create, modify, or execute app artifacts in the current run.
RATIONALE: The repository may authorize the next static performance snapshot prototype boundary without bypassing exact later human invocation.
ENFORCEMENT: Stop before modifying `app/**`, tools, package/config files, generated artifacts, schema, API, auth, persistence, deployment, or tests during the B033 source-only PR.

---

SECTION_ID: B033_PR_141_RECORD
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_141_COMPLETION_RECORD
- POST_B032_REMAINING_SCOPE

STATEMENT:
PR #141 completed the B032 static synthetic roster/rep prototype data and projection expansion implementation.

COMPLETED_BY_PR_141:
- Richer module-local synthetic roster/rep scenario data.
- Static scenario groups for pending onboarding, active selling, inactive/historical, test/training rep, and archived/retained concepts.
- Deterministic read-only projection helpers for scenario cards, group summaries, lifecycle counts, dashboard summaries, and source/boundary notes.
- Expanded static prototype surface display for roster/rep status.
- Module export, README, TypeScript-only static assertion, root page copy, and scoped CSS updates within B032-authorized paths.

NOT_COMPLETED_BY_PR_141:
- Static synthetic rep performance snapshot records.
- Static call count examples.
- Static quote count examples.
- Static talk-time examples.
- Static pyramid-hit examples.
- Static target/gap examples.
- Static "what needs attention" summaries.
- Static dashboard summary helpers for rep performance snapshot concepts.
- Static projection helpers for rep performance snapshot concepts.
- A separate static prototype route or display surface for rep performance snapshots.

BOUNDARY_GAP:
Performance snapshot concepts use activity metric identities, goal/target references, formula/projection labels, and output/dashboard-like display language. Those concepts are adjacent to existing source-owned domains and must not be implemented under B032 roster/rep status authority.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_033_STARTS_AFTER_PR_141_COMPLETION
APPLIES_TO:
- FUTURE_B033_INVOCATION
STATEMENT: Any later B033 implementation run must start from merged PR #141, current `origin/main`, and current repository source, not from memory or prior implementation assumptions.
RATIONALE: Repo-first continuity requires merged source and current checkout state to control future performance snapshot prototype work.
ENFORCEMENT: Re-read B033 and its required source set before implementation.

---

SECTION_ID: B033_AUTHORITY_DECISION
SECTION_TYPE: AUTHORITY
SECTION_SCOPE:
- FUTURE_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_AUTHORITY_DECISION

AUTHORITY_DECISION:
FUTURE_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_STATUS: AUTHORIZED_PENDING_LATER_EXACT_HUMAN_INVOCATION

AUTHORIZED_FUTURE_IMPLEMENTATION_TRANCHE:
STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE

STATEMENT:
A later exact-human-invoked implementation run may create a static, synthetic, read-only, deterministic, visibly non-production rep performance snapshot prototype surface when the work remains limited to the exact path and artifact classes named by this contract.

INVOCATION_CONDITIONS:
- The human explicitly invokes B033 implementation scope in a later run.
- The future branch is dedicated to the B033 static synthetic rep performance snapshot prototype tranche.
- The required source and app read set is re-read at implementation time.
- The future changed files remain inside B033 allowed path and artifact classes.
- The future implementation imports performance snapshot prototype data only from `app/src/rep-performance-snapshot/**`.
- The future implementation remains static, synthetic, read-only, deterministic, non-mutating, prototype-only, visibly non-production, and display-only.
- No blocked scope is added.
- Human review remains required after any implementation PR.

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_033_REQUIRES_LATER_EXACT_HUMAN_INVOCATION
APPLIES_TO:
- CODEX_FUTURE_IMPLEMENTATION_RUNS
STATEMENT: B033 authorizes only a future possible static synthetic rep performance snapshot prototype tranche and cannot be used as current-run implementation approval.
RATIONALE: Architecture-definition-first governance separates source authorization from execution.
ENFORCEMENT: Treat any attempt to implement B033 scope without later exact human invocation as blocked.

---

SECTION_ID: B033_ALLOWED_FUTURE_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE

ALLOWED_FUTURE_PATH_SCOPE:
- `app/src/rep-performance-snapshot/**`
- `app/src/app/rep-performance-snapshot/page.tsx`
- `app/src/app/page.tsx` only for static summary or link copy if needed
- `app/src/app/globals.css` only for scoped static prototype display styles

APP_SRC_APP_SCOPE_RULE:
B033 does not authorize the whole `app/src/app/**` folder. It authorizes only the exact dedicated route page, exact root page summary/link copy if needed, and exact global stylesheet listed in this section.

LAYOUT_SCOPE_DECISION:
B033 does not authorize `app/src/app/layout.tsx` because the future tranche is a static prototype display surface and does not require layout or metadata authority.

ROSTER_REP_STATUS_SCOPE_DECISION:
B033 does not authorize changes under `app/src/roster-rep-status/**` except a future separately sourced static linking or reference-language change if current source later requires it. The preferred B033 implementation boundary is separate from roster/rep status.

MODULE_LOCAL_DATA_SCOPE_RULE:
New or modified synthetic performance snapshot data, projection helpers, dashboard summary helpers, attention summary helpers, static assertions, module exports, and module README artifacts are authorized only under `app/src/rep-performance-snapshot/**`.

PROTOTYPE_SURFACE_DISPLAY_SCOPE_RULE:
The dedicated route page, root page, and global stylesheet may be updated only enough to display or link to the static synthetic rep performance snapshot prototype. They must not introduce broad app navigation, route groups, dynamic routing, shared design system work, client-side presentation state, user input, auth, persistence, schema assumptions, APIs, workflow logic, business logic, package/config changes, or generated artifact retention.

ALLOWED_FUTURE_ARTIFACTS:
- `app/src/rep-performance-snapshot/boundary.ts` or equivalent module-local boundary reminders.
- `app/src/rep-performance-snapshot/static-data.ts`.
- `app/src/rep-performance-snapshot/projection.ts`.
- `app/src/rep-performance-snapshot/prototype-surface.tsx`.
- `app/src/rep-performance-snapshot/static-assertions.ts`.
- `app/src/rep-performance-snapshot/index.ts`.
- `app/src/rep-performance-snapshot/README.md`.
- `app/src/app/rep-performance-snapshot/page.tsx`.
- Scoped CSS additions in `app/src/app/globals.css`.
- Minimal root page static link or copy update in `app/src/app/page.tsx`.

FUTURE_PERFORMANCE_SNAPSHOT_PROTOTYPE_MUST_REMAIN:
- static
- synthetic
- read-only
- deterministic
- non-mutating
- visibly non-production
- prototype-only
- no real data
- no production data
- no seed data
- no migration data
- no official business formula
- no scoring logic
- no compensation logic
- no workflow logic
- no API calls
- no persistence
- no schema assumptions
- no auth or route guards

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_033_ALLOWED_SCOPE_IS_STATIC_SYNTHETIC_PERFORMANCE_SNAPSHOT_ONLY
APPLIES_TO:
- FUTURE_B033_INVOCATION
STATEMENT: Later B033 implementation is authorized only for static synthetic rep performance snapshot prototype data, deterministic read-only projection helpers, static assertion coverage, and exact prototype display updates inside the named path and artifact scope.
RATIONALE: The next useful prototype tranche can introduce performance snapshot concepts only while it remains synthetic, deterministic, display-only, non-mutating, non-interactive, and separate from roster/rep status implementation scope.
ENFORCEMENT: Reject any future change outside the allowed path or artifact categories unless separate ACTIVE source and exact human approval authorize it first.

---

SECTION_ID: B033_STATIC_PERFORMANCE_SNAPSHOT_CONCEPT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STATIC_PERFORMANCE_SNAPSHOT_CONCEPT_RULES
- STATIC_SYNTHETIC_ACTIVITY_METRIC_SNAPSHOT_BOUNDARY
- STATIC_TARGET_GAP_AND_ATTENTION_SUMMARY_PROTOTYPE_BOUNDARY

ALLOWED_FUTURE_STATIC_SYNTHETIC_DISPLAY_CONCEPTS:
- calls
- quotes
- talk time
- pyramid hits
- target
- gap
- today static label
- this week static label
- static attention summaries
- static goal-progress labels

SYNTHETIC_DATA_RULE:
Future B033 data must be visibly synthetic, non-production, non-customer, and non-real-rep. It must not be seed data, migration data, import/export data, executable test fixture data, production evidence, CRM data, Allstate data, financial data, compensation data, or customer-data handling.

DISPLAY_CONCEPT_RULE:
Future B033 static calls, quotes, talk time, pyramid hits, target, gap, today, this week, attention summary, and goal-progress labels are prototype display concepts only. They must not define official metric truth, official goal truth, official projection truth, official target values, official formula results, official pyramid-hit tracking, compensation logic, scoring logic, workflow state, or output consumption behavior.

ATTENTION_SUMMARY_RULE:
Static "what needs attention" summaries may group or label synthetic snapshot concepts for prototype display only. They must not define coaching workflows, manager tasks, alerts, notifications, prioritization algorithms, lead routing, performance management, ranking, or required actions.

DASHBOARD_SUMMARY_RULE:
Static dashboard summary helpers may assemble deterministic prototype labels, counts, and display groupings only. They must not define dashboard topology, report behavior, export behavior, live tracker behavior, official shared output behavior, or production dashboard requirements.

PROJECTION_HELPER_RULE:
Future B033 projection helpers must be deterministic, read-only, non-mutating, and module-local. They may group, summarize, label, compare static synthetic values, or expose source/boundary references from synthetic data.

PROJECTION_HELPER_RULE:
Future B033 projection helpers must not read external state, call APIs, read Firestore, persist data, mutate state, synchronize data, recalculate operational values, validate production data, authorize access, define workflow transitions, score reps, calculate compensation, rank reps, create leaderboards, or create business-rule results.

STATIC_ASSERTION_RULE:
Future B033 TypeScript-only static assertions may verify synthetic data labeling, allowed concept coverage, prototype-only source references, and no-real-data labels through existing TypeScript/lint/build tooling only.

STATIC_ASSERTION_RULE:
Future B033 static assertions must not add a test runner, package script, dependency, lockfile entry, config file, or `app/tests/**` content.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_033_STATIC_CONCEPTS_DO_NOT_CREATE_RUNTIME_BEHAVIOR
APPLIES_TO:
- FUTURE_B033_INVOCATION
STATEMENT: Future B033 performance snapshot concepts must remain static display/projection artifacts and must not create metric, goal, formula, output, workflow, authority, truth, schema, API, persistence, scoring, compensation, ranking, leaderboard, or business behavior.
RATIONALE: Performance snapshot concepts are product-useful but high-drift unless they remain separated from official operational authority.
ENFORCEMENT: Stop and reroute if future performance snapshot work needs runtime state, APIs, persistence, schema, auth, interaction, workflow, scoring, compensation, ranking, official formulas, or business logic.

---

SECTION_ID: B033_HANDOFF_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- METRIC_GOAL_FORMULA_AND_OUTPUT_HANDOFF_RULES

ACTIVITY_METRIC_HANDOFF:
Calls, quotes, talk time, and pyramid-related metric references must preserve ZPE-ACTIVITY-002 metric boundary rules and ZPE-ACTIVITY-006 metric catalog meanings. B033 may reference those concepts for static synthetic prototype display only and must not redefine them.

GOALS_HANDOFF:
Targets, gaps, goal-progress labels, pyramid hits, and pyramid-related labels must preserve ZPE-GOALS-001 and ZPE-GOALS-002 boundaries. B033 may show static synthetic target/gap labels but must not define official goals, target values, pyramid daily goal rules, planning targets, or what-if behavior.

COMPUTATION_HANDOFF:
Projection helpers, gaps, and goal-progress labels must preserve ZPE-COMP-002 formula and projection semantics. B033 may create static deterministic prototype helpers but must not define formula math, pace math, projection math, what-it-takes math, needed-per-day math, close-ratio math, projected finish math, or official calculation behavior.

OUTPUT_HANDOFF:
Dashboard summaries and shared-looking snapshot sections must preserve ZPE-OUTPUT-002 output consumption boundaries. B033 may create display-only prototype summaries but must not define dashboard topology, shared output consumption, reports, exports, live tracker behavior, leaderboard behavior, freshness labels, officiality labels, or output visibility authorization.

APP_RUNTIME_HANDOFF:
B033 prototype display must preserve ZPE-APP-002 runtime boundaries. Displaying a static synthetic value must not make that value official app state, shared-visible state, export-safe state, or runtime truth.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_033_DOES_NOT_REDEFINE_ADJACENT_SOURCE
APPLIES_TO:
- FUTURE_B033_INVOCATION
- SOURCE_REVIEW
STATEMENT: B033 may authorize a static synthetic prototype surface that references adjacent metric, goal, formula, output, and app runtime concepts, but it must not redefine those concepts.
RATIONALE: The performance snapshot prototype depends on existing source-owned meanings and must not become duplicate truth.
ENFORCEMENT: If implementation needs new official metric meanings, goal rules, formulas, output behavior, or app runtime authority, stop and route that need to the owning source family before proceeding.

---

SECTION_ID: B033_CLIENT_SIDE_PRESENTATION_STATE_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
- STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE

CLIENT_SIDE_PRESENTATION_STATE_STATUS:
BLOCKED_PENDING_SEPARATE_SOURCE_AUTHORIZATION

STATEMENT:
B033 does not authorize client-side presentation state, local React state, filters, tabs, toggles, forms, inputs, search, click handlers, browser storage, or interaction behavior.

BLOCKED_INTERACTIVE_ARTIFACTS:
- `useState`, `useReducer`, `useEffect`, or equivalent local state/effect behavior for the prototype surface.
- Client components added for interaction behavior.
- Filters, tabs, toggles, accordions, menus, segmented controls, search, sort controls, pagination controls, or click handlers.
- Forms, inputs, selects, textareas, buttons that change displayed state, or user-entered values.
- URL state, query-string state, dynamic route state, local storage, session storage, cookies, browser storage, or persisted display preferences.

PRESENTATION_STATE_RULE:
Static layout, static grouping, static headings, static source references, static labels, static counts, static target/gap examples, static attention summaries, and deterministic rendering of synthetic projection data are allowed. Runtime stateful interaction remains blocked.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_033_CLIENT_SIDE_STATE_REMAINS_BLOCKED
APPLIES_TO:
- FUTURE_B033_INVOCATION
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
STATEMENT: Future B033 implementation must not add client-side presentation state, effects, or interactive controls.
RATIONALE: The next milestone should introduce static performance snapshot concepts, not runtime interaction behavior.
ENFORCEMENT: Stop and request separate source authorization if the future implementation needs filters, tabs, toggles, local state, effects, forms, inputs, search, click handlers, browser storage, or client-side interaction behavior.

---

SECTION_ID: B033_BLOCKED_SCOPE
SECTION_TYPE: EXCLUSION
SECTION_SCOPE:
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS

BLOCKED_SCOPE:
- Real customer data.
- Real user data.
- Real rep data.
- Production data.
- Seed data.
- Migration data.
- Imports.
- Exports.
- CRM data.
- Allstate data.
- Financial data.
- Compensation data.
- Official scorecards.
- Official goals.
- Official call logs.
- Official quote logs.
- Official talk-time logs.
- Official pyramid-hit tracking.
- Firestore schema.
- Collection design.
- Database schema.
- DTOs.
- Payload contracts.
- API routes.
- Server actions.
- Authentication.
- Authorization implementation.
- Auth claims.
- Route guards.
- Security rules.
- Persistence.
- Deployment.
- External integrations.
- Telemetry.
- Environment configuration.
- State mutation.
- Create/update/delete behavior.
- Forms.
- User input.
- Search.
- Filters.
- Tabs.
- Toggles.
- Click handlers.
- Local React state.
- `useState`.
- `useReducer`.
- `useEffect`.
- Client-side presentation state.
- Browser storage.
- Workflow logic.
- Synchronization logic.
- Recalculation logic.
- Official formula logic.
- Score calculation.
- Compensation logic.
- Ranking logic.
- Leaderboard logic.
- Business logic.
- Package manifests.
- Dependency lockfiles.
- Dependency installation.
- Dependency folders.
- Package-manager configuration.
- TypeScript configuration.
- Lint configuration.
- Framework configuration.
- Generated inventory commits.
- Executable test-runner adoption.
- `app/tests/**`.
- Broad UI redesign.
- Shared design system work.
- Broad `app/src/app/**` authorization.
- `app/src/app/layout.tsx`.
- Implementation plans.
- Build execution plans.
- Autonomous repair workflows.
- Auto-fix behavior.
- Auto-approval.
- Self-approval.
- Auto-merge.
- Enable auto-merge.
- Merge.

FAIL_CLOSED_CONDITIONS:
- The future requested scope includes any blocked path or artifact class.
- Current repo source contradicts B033 or its dependencies.
- The future prototype cannot keep data and projection helpers under `app/src/rep-performance-snapshot/**`.
- The future prototype needs real data, production data, seed data, migration data, external state, runtime state, persistence, API access, mutation, forms, user input, interactive state, routing expansion, schema assumptions, auth, package/config changes, generated artifact retention, new test infrastructure, business logic, workflow logic, synchronization, recalculation, official formulas, compensation, scoring, ranking, or leaderboards.
- Validation requires new tooling, dependencies, config, scripts, generated artifacts, package changes, or test-runner adoption.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_033_FAILS_CLOSED_ON_SCOPE_EXPANSION
APPLIES_TO:
- FUTURE_B033_INVOCATION
STATEMENT: B033 fails closed if the work cannot stay inside static synthetic rep performance snapshot prototype scope and exact prototype display updates within the allowed path and artifact scope.
RATIONALE: A performance snapshot prototype is safe only while it remains static, synthetic, display-only, non-mutating, non-interactive, and non-operational.
ENFORCEMENT: Stop at blocker classification and request new source routing instead of expanding implementation.

---

SECTION_ID: B033_VALIDATION_AND_CONTAINMENT_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS

FUTURE_REQUIRED_SOURCE_READS_BEFORE_B033_IMPLEMENTATION:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-032_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-033_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_SCOPE_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- current `app/src/rep-performance-snapshot/**` if it exists
- current `app/src/app/page.tsx`
- current `app/src/app/rep-performance-snapshot/page.tsx` if it exists
- current `app/src/app/globals.css`

FUTURE_VALIDATION_REQUIREMENTS:
- Verify repository, target branch, current `origin/main`, PR lineage when relevant, and clean tracked working tree before editing.
- Read changed files back after editing.
- Confirm changed-file containment before commit and before PR creation.
- Run existing lint, TypeScript, and build validation only through tooling already present in the repository.
- Run source validation for any modified source documents.
- Run route verification when routing documents are modified.
- Run source expansion preflight, source complexity review, and governance pipeline when appropriate and available.
- Run diff whitespace validation.
- Report unavailable commands explicitly.
- Remove or restore generated artifacts unless a later exact approval authorizes retention.

VALIDATION_RULE:
Validation success, app build success, source readback, clean diffs, governance success, PR creation, or AI completion are evidence only and do not approve implementation expansion, source promotion, merge, auto-approval, or auto-merge.

---

SECTION_ID: B033_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- CURRENT_SOURCE_ONLY_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-033_STATIC_SYNTHETIC_REP_PERFORMANCE_SNAPSHOT_PROTOTYPE_SCOPE_CONTRACT.md`
- `20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md`
- `20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md`
- `01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md`
- `03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md`

CURRENT_RUN_BLOCKED_CHANGED_FILES:
- `app/**`
- `tools/**`
- `.github/**`
- package manifests, lockfiles, configs, generated inventories, schema files, runtime files, implementation files, and test files.

VALIDATION_REQUIREMENTS:
- Read changed files back after edit.
- Run source validation for B033 and every changed existing source document.
- Run diff whitespace validation.
- Run route verification and source expansion preflight when available.
- Run source complexity review and governance validation when practical.
- Report any review-level governance findings rather than treating them as approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_033_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B033 source PR may change only the listed source files and must not include application, tooling, generated, package, config, schema, runtime, implementation, or test artifacts.
RATIONALE: The current work defines future authority; it does not execute it.
ENFORCEMENT: Exclude unrelated or blocked files from staging and stop if required routing demands broader changes.

---

SECTION_ID: B033_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: REVIEW_BOUNDARY
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

STATEMENT:
Workflow success, validation success, source maturity, merge history, B033 source existence, or PR creation is evidence only. None of those signals approve source promotion, implementation execution, PR approval, merge, or future build execution.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_033_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B033 preserves human review for all approval, promotion, implementation, and merge decisions.
RATIONALE: ZPE governance does not allow Codex to convert evidence into approval.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, auto-merge, enable auto-merge, or merge.

---

SECTION_ID: B033_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B033_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B033 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B033 records PR #141 completion and remaining post-B032 static synthetic performance snapshot prototype scope.
- B033 states that the current run does not implement the performance snapshot prototype tranche.
- B033 authorizes only a later exact-human-invoked static synthetic rep performance snapshot prototype tranche.
- B033 authorizes static synthetic rep performance snapshot records, call count examples, quote count examples, talk-time examples, pyramid-hit examples, target/gap examples, static attention summaries, static dashboard summary helpers, static projection helpers, TypeScript-only static assertions, module README/export updates, and a static prototype route or display surface.
- B033 identifies exact future allowed app paths and module-local path classes.
- B033 answers that `app/src/app/**` as a folder is not broadly authorized.
- B033 does not authorize `app/src/app/layout.tsx`.
- B033 keeps client-side presentation state, filters, tabs, toggles, forms, inputs, search, click handlers, browser storage, `useState`, `useReducer`, and `useEffect` blocked.
- B033 blocks real data, production data, seed data, migration data, CRM data, Allstate data, financial data, compensation data, official scorecards, official goals, official logs, schema, API, auth, persistence, package/config/dependency changes, generated artifact commits, executable test-runner work, broad UI redesign, shared design system work, mutation, workflow logic, synchronization, recalculation, official formulas, compensation, scoring, ranking, leaderboards, implementation planning, implementation execution in this run, auto-approval, and merge.
- Current-run changed files remain limited to the five source files listed in `B033_CURRENT_SOURCE_ONLY_CONTAINMENT`.

VERIFICATION_METHOD:
- Source readback.
- Source validator execution when available.
- Route verification review when available.
- Source expansion preflight review when available.
- Source complexity review when available.
- Governance validation when practical and available.
- Diff whitespace validation.
- Changed-file containment review.
- Human review of any review-level governance findings.

---

SECTION_ID: B033_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B033_FINAL_RULE

RULE_TYPE: INVARIANT
RULE_ID: BUILD_033_AUTHORIZES_LATER_STATIC_SYNTHETIC_PERFORMANCE_SNAPSHOT_SCOPE_ONLY
APPLIES_TO:
- ZPE-BUILD-033
- FUTURE_B033_INVOCATION
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B033 authorizes only a later exact-human-invoked static synthetic rep performance snapshot prototype tranche and does not authorize current-run app changes, schema, API, auth, persistence, package/config/test-runner/generated-artifact work, client-side presentation state, mutation, workflow, sync, recalculation, official formulas, compensation, scoring, ranking, leaderboards, approval, or merge.
RATIONALE: The next governed step after B032/PR #141 can introduce performance snapshot prototype concepts only because it remains static, synthetic, read-only, deterministic, non-mutating, non-interactive, non-operational, and confined to exact prototype data/projection path classes.
ENFORCEMENT: If a requested change exceeds B033, stop and route the new work through current ACTIVE source before planning or implementing.
