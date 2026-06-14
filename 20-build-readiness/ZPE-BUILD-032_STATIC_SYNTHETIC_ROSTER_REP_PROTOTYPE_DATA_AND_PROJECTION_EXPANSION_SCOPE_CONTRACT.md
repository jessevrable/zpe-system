DOC_ID: ZPE-BUILD-032
DOC_TITLE: Static Synthetic Roster Rep Prototype Data and Projection Expansion Scope Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-14
LAST_UPDATED: 2026-06-14
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- POST_B031_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE
- STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION
- ROSTER_REP_STATUS_STATIC_SCENARIO_GROUP_BOUNDARY
- MODULE_LOCAL_READ_ONLY_PROJECTION_HELPER_BOUNDARY
- STATIC_PROTOTYPE_SURFACE_DATA_DISPLAY_BOUNDARY
- SOURCE_ONLY_FUTURE_INVOCATION_GATE
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- PR_139_COMPLETION_AND_REMAINING_SCOPE_RECORD
- FUTURE_STATIC_SYNTHETIC_DATA_EXPANSION_AUTHORITY_DECISION
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE
- STATIC_SCENARIO_GROUP_AND_PROJECTION_RULES
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS
- CURRENT_SOURCE_ONLY_CONTAINMENT
- B032_ACCEPTANCE_CHECK
- B032_FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_OR_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- BUILD_TARGET_STATE_DEFINITIONS
- LIFECYCLE_DOMAIN_BEHAVIOR
- IDENTITY_MAPPING_BEHAVIOR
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
- CLIENT_SIDE_INTERACTION_BEHAVIOR
- BROAD_UI_REDESIGN_OR_NAVIGATION_EXPANSION
- SHARED_DESIGN_SYSTEM
- PACKAGE_LOCKFILE_CONFIG_DEPENDENCY_OR_GENERATED_ARTIFACT_CHANGES
- EXECUTABLE_TEST_RUNNER_OR_APP_TESTS_SCOPE
- IMPLEMENTATION_PLANS_OR_RUNTIME_TASK_SEQUENCES
- CURRENT_RUN_ARTIFACT_CREATION_OR_IMPLEMENTATION_EXECUTION
- AUTO_APPROVAL_AUTO_MERGE_OR_MERGE

DEPENDS_ON:
- ZPE-BUILD-016
- ZPE-BUILD-024
- ZPE-BUILD-027
- ZPE-BUILD-028
- ZPE-BUILD-029
- ZPE-BUILD-030
- ZPE-BUILD-031
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-IDENTITY-001
- ZPE-APP-002

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-016_BUILD_ROSTER_REP_STATUS_EXECUTION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-024_RUNTIME_FOUNDATION_ARTIFACT_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-027_LIFECYCLE_002_STATIC_TYPESCRIPT_REPRESENTATION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-028_B027_APP_ARTIFACT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-029_ROSTER_REP_STATUS_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-030_ROSTER_REP_STATUS_READ_ONLY_UI_DISPLAY_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-031_ROSTER_REP_STATUS_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_SCOPE_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_ROSTER_REP_STATUS
- STATIC_SYNTHETIC_DATA_EXPANSION
- SCENARIO_GROUPS
- READ_ONLY_PROJECTION_HELPERS
- PROTOTYPE_DASHBOARD_DATA
- B031_FOLLOW_ON
- SOURCE_ONLY
- IMPLEMENTATION_GATE
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally authorizes a larger later implementation tranche than B031 because PR #139 completed the static read-only prototype app surface and exposed the next useful gap: richer synthetic data and deterministic read-only projection depth. The future tranche remains fail-closed because it is confined to synthetic, static, read-only, deterministic, non-mutating, module-local data/projection work and exact prototype display path classes.

---

SECTION_ID: B032_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- POST_B031_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE

STATEMENT:
ZPE-BUILD-032 records the repository-authorized next source-only contract after PR #139 / B031 and defines whether a later exact-human-invoked implementation run may expand the static synthetic roster/rep prototype data, scenario groups, read-only projection helpers, and prototype surface display helpers behind the roster/rep status prototype.

GOALS:
- Record what PR #139 completed.
- Record what remains blocked after PR #139.
- Define a broader fail-closed future static synthetic data and projection expansion tranche.
- Authorize richer synthetic roster/rep scenario records.
- Authorize static scenario groupings.
- Authorize additional deterministic read-only projection helpers.
- Authorize prototype surface updates that display the expanded static data.
- Name exact future allowed path classes and artifact classes.
- Decide whether client-side presentation state is authorized.
- Preserve current-run source-only containment.
- Preserve human review and merge boundaries.

NON_GOALS:
- Implement the data/projection expansion in this run.
- Modify app implementation files in this run.
- Modify package manifests, lockfiles, dependency folders, package-manager configuration, TypeScript configuration, lint configuration, framework configuration, generated inventory, tools, schemas, APIs, auth, persistence, deployment, tests, runtime implementation files, or source-generated artifacts in this run.
- Create implementation plans, build execution plans, runtime task sequences, autonomous repair workflows, auto-fix behavior, auto-approval, auto-merge, or merge approval.
- Treat this contract, validation success, workflow success, source maturity, PR creation, or merge history as implementation approval or merge approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_032_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- B032_SOURCE_PR
STATEMENT: B032 is a source-only future-scope contract and does not itself create, modify, or execute app artifacts in the current run.
RATIONALE: The repository may authorize a larger next static prototype data/projection tranche without bypassing exact later human invocation.
ENFORCEMENT: Stop before modifying `app/**`, tools, package/config files, generated artifacts, schema, API, auth, persistence, deployment, or tests during the B032 source-only PR.

---

SECTION_ID: B032_PR_139_RECORD
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_139_COMPLETION_RECORD
- POST_B031_REMAINING_SCOPE

STATEMENT:
PR #139 completed the B031 static read-only prototype app surface implementation for roster/rep status.

COMPLETED_BY_PR_139:
- Dedicated static `/roster-rep-status` route backed by `app/src/app/roster-rep-status/page.tsx`.
- Root page static link or summary for the roster/rep status prototype route.
- Module-local `RosterRepStatusPrototypeSurface` under `app/src/roster-rep-status/**`.
- Display-only static overview counts derived from the B029/B030 projection.
- Static lifecycle overview, conceptual read-model references, source references, boundary notes, and blocked-scope reminders.
- Scoped global CSS for the root link and prototype surface.
- Module export and README boundary updates for B031.

NOT_COMPLETED_BY_PR_139:
- Richer synthetic roster/rep prototype data beyond the minimal status-covering sample records.
- Named static scenario groups such as pending onboarding, active selling, inactive/historical, test/training rep, or archived/retained.
- Static scenario group summaries.
- Static derived projection helpers beyond the current B029/B030 projection surface.
- Static prototype dashboard data helpers.
- Status-count projections beyond the current simple projection summary.
- Source/boundary projection helpers beyond the current source references and boundary notes.
- Prototype surface display helpers for expanded static scenarios.
- TypeScript-only synthetic data coverage and preservation assertions beyond the current B029 static assertions.
- Any client-side presentation state, filters, tabs, toggles, forms, inputs, search, click handlers, local React state, browser storage, workflow behavior, synchronization, recalculation, persistence, schema, API, auth, package/config changes, generated artifact commits, deployment, real data handling, or implementation approval.

CURRENT_APP_SURFACE_OBSERVATION:
The current checkout contains `app/src/app/page.tsx`, `app/src/app/roster-rep-status/page.tsx`, `app/src/app/globals.css`, `app/src/app/layout.tsx`, and module-local roster/rep status artifacts under `app/src/roster-rep-status/**`. These files are implementation observation only; B032 uses them only to bound future path classes and does not treat implementation observation as doctrine.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_032_STARTS_FROM_PR_139_COMPLETION
APPLIES_TO:
- FUTURE_B032_INVOCATION
STATEMENT: Any later B032 implementation run must start from merged PR #139, current `origin/main`, and the current target checkout files, not from memory or prior implementation assumptions.
RATIONALE: Repo-first continuity requires merged source and current checkout state to control future data/projection expansion work.
ENFORCEMENT: Re-read B029, B030, B031, B032, current `app/src/roster-rep-status/**`, and current relevant `app/src/app/**` files before implementation.

---

SECTION_ID: B032_AUTHORITY_DECISION
SECTION_TYPE: AUTHORITY
SECTION_SCOPE:
- FUTURE_STATIC_SYNTHETIC_DATA_EXPANSION_AUTHORITY_DECISION

AUTHORITY_DECISION:
FUTURE_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_STATUS: AUTHORIZED_PENDING_LATER_EXACT_HUMAN_INVOCATION

STATEMENT:
A later exact-human-invoked implementation run may expand synthetic roster/rep prototype data, static scenario groups, read-only projection helpers, static prototype dashboard data helpers, TypeScript-only static assertions, module exports, module README notes, and the static prototype surface display when the work remains limited to the exact path and artifact classes named by this contract.

INVOCATION_CONDITIONS:
- The human explicitly invokes B032 implementation scope in a later run.
- The future branch is dedicated to the B032 static synthetic data/projection expansion tranche.
- The required source and app read set is re-read at implementation time.
- The future changed files remain inside B032 allowed path and artifact classes.
- The future implementation imports roster/rep prototype data only from `app/src/roster-rep-status/**`.
- The future implementation remains static, synthetic, read-only, display-only, deterministic, non-mutating, and module-local except for exact allowed prototype surface display files.
- No blocked scope is added.
- Human review remains required after any implementation PR.

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_032_REQUIRES_LATER_EXACT_HUMAN_INVOCATION
APPLIES_TO:
- CODEX_FUTURE_IMPLEMENTATION_RUNS
STATEMENT: B032 authorizes only a future possible static synthetic data/projection expansion tranche and cannot be used as current-run implementation approval.
RATIONALE: Architecture-definition-first governance separates source authorization from execution.
ENFORCEMENT: Treat any attempt to implement B032 scope without later exact human invocation as blocked.

---

SECTION_ID: B032_ALLOWED_FUTURE_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE

ALLOWED_FUTURE_PATH_SCOPE:
- `app/src/roster-rep-status/**`
- `app/src/app/roster-rep-status/page.tsx`
- `app/src/app/page.tsx` only for static summary or link copy if needed
- `app/src/app/globals.css`

APP_SRC_APP_SCOPE_RULE:
B032 does not authorize the whole `app/src/app/**` folder. It authorizes only the exact dedicated route page, exact root page summary/link copy if needed, and exact global stylesheet listed in this section.

LAYOUT_SCOPE_DECISION:
B032 does not authorize `app/src/app/layout.tsx` because the future tranche is data/projection/display-depth expansion, not metadata or layout alignment.

MODULE_LOCAL_DATA_SCOPE_RULE:
New or modified synthetic data, scenario group, projection helper, summary helper, dashboard data helper, static assertion, module export, and module README artifacts are authorized only under `app/src/roster-rep-status/**`.

PROTOTYPE_SURFACE_DISPLAY_SCOPE_RULE:
The dedicated route page, root page, and global stylesheet may be updated only enough to display or link to the expanded static synthetic data and projection helpers. They must not introduce broad app navigation, route groups, dynamic routing, shared design system work, client-side presentation state, user input, auth, persistence, schema assumptions, APIs, workflow logic, business logic, package/config changes, or generated artifact retention.

ALLOWED_FUTURE_ARTIFACTS:
- Richer synthetic roster/rep scenario records.
- Static scenario groups.
- Static read-only scenario summaries.
- Static derived projection helpers.
- Static prototype dashboard data helpers.
- Status-count projections.
- Source/boundary projection helpers.
- Prototype surface display helpers.
- TypeScript-only static assertions for synthetic data coverage and preservation.
- Module-local exports for the expanded static artifacts.
- Module-local README updates for the expanded static artifacts.
- Dedicated route display updates in `app/src/app/roster-rep-status/page.tsx` only when needed to display the expanded static prototype data.
- Root page static summary or link copy updates in `app/src/app/page.tsx` only when needed.
- Scoped CSS updates in `app/src/app/globals.css` only for the expanded static prototype display.

FUTURE_PROTOTYPE_DATA_EXPANSION_MUST_REMAIN:
- static
- synthetic
- read-only
- deterministic
- non-mutating
- module-local for data and projection helpers
- visibly non-production
- no real data
- no production data
- no seed data
- no migration data
- no API calls
- no persistence
- no schema assumptions
- no auth or route guards
- no business logic
- no workflow logic
- no synchronization or recalculation
- no compensation or scoring

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_032_ALLOWED_SCOPE_IS_STATIC_SYNTHETIC_DATA_AND_PROJECTION_ONLY
APPLIES_TO:
- FUTURE_B032_INVOCATION
STATEMENT: Later B032 implementation is authorized only for static synthetic roster/rep prototype data, static scenario groups, deterministic read-only projection helpers, static assertion coverage, and exact prototype display updates inside the named path and artifact scope.
RATIONALE: The next useful prototype tranche can broaden product-like depth only while it remains synthetic, deterministic, display-only, non-mutating, and confined to exact module and prototype surface path classes.
ENFORCEMENT: Reject any future change outside the allowed path or artifact categories unless separate ACTIVE source and exact human approval authorize it first.

---

SECTION_ID: B032_SCENARIO_GROUP_AND_PROJECTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STATIC_SCENARIO_GROUP_AND_PROJECTION_RULES
- ROSTER_REP_STATUS_STATIC_SCENARIO_GROUP_BOUNDARY
- MODULE_LOCAL_READ_ONLY_PROJECTION_HELPER_BOUNDARY

AUTHORIZED_STATIC_SCENARIO_GROUPS:
- pending onboarding
- active selling
- inactive/historical
- test/training rep
- archived/retained

SCENARIO_GROUP_RULE:
Scenario groups are static synthetic display/projection groups only. They must not define workflow state, authorization groups, manager hierarchy, route access, operational assignment, output eligibility, schema fields, API resources, persistence collections, or production status.

SYNTHETIC_DATA_RULE:
Future B032 data must be visibly synthetic, non-production, non-customer, and non-real-rep. It must not be seed data, migration data, import/export data, executable test fixture data, production evidence, or customer-data handling.

PROJECTION_HELPER_RULE:
Future B032 projection helpers must be deterministic, read-only, non-mutating, and module-local. They may group, summarize, count, label, derive static display context, or expose source/boundary references from synthetic data.

PROJECTION_HELPER_RULE:
Future B032 projection helpers must not read external state, call APIs, read Firestore, persist data, mutate state, synchronize data, recalculate operational values, validate production data, authorize access, define workflow transitions, score reps, calculate compensation, or create business-rule results.

SOURCE_BOUNDARY_RULE:
Future B032 source/boundary projection helpers may display or reference ZPE-LIFECYCLE-001, ZPE-LIFECYCLE-002, ZPE-IDENTITY-001, ZPE-APP-002, and applicable build-readiness source as static review context only. They must not create new domain meaning.

STATIC_ASSERTION_RULE:
Future B032 TypeScript-only static assertions may verify synthetic data coverage, scenario group coverage, lifecycle status preservation, data-kind preservation, and no-real-data labeling through existing TypeScript/lint/build tooling only.

STATIC_ASSERTION_RULE:
Future B032 static assertions must not add a test runner, package script, dependency, lockfile entry, config file, or `app/tests/**` content.

PROTOTYPE_SURFACE_RULE:
Future B032 prototype surface display may show expanded static records, scenario groups, summaries, status counts, source/boundary projections, and dashboard-like static summaries only as display-only context.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_032_SCENARIOS_AND_PROJECTIONS_DO_NOT_CREATE_RUNTIME_BEHAVIOR
APPLIES_TO:
- FUTURE_B032_INVOCATION
STATEMENT: Future B032 scenario groups and projection helpers must remain static display/projection artifacts and must not create workflow, authority, truth, schema, API, persistence, scoring, compensation, or business behavior.
RATIONALE: Richer prototype data improves inspectability only if it remains synthetic and non-operational.
ENFORCEMENT: Stop and reroute if future data/projection work needs runtime state, APIs, persistence, schema, auth, interaction, workflow, scoring, compensation, or business logic.

---

SECTION_ID: B032_CLIENT_SIDE_PRESENTATION_STATE_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
- STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION

CLIENT_SIDE_PRESENTATION_STATE_STATUS:
BLOCKED_PENDING_SEPARATE_SOURCE_AUTHORIZATION

STATEMENT:
B032 does not authorize client-side presentation state, local React state, filters, tabs, toggles, forms, inputs, search, click handlers, browser storage, or interaction behavior.

BLOCKED_INTERACTIVE_ARTIFACTS:
- `useState`, `useReducer`, or equivalent local state for the prototype surface.
- Client components added for interaction behavior.
- Filters, tabs, toggles, accordions, menus, segmented controls, search, sort controls, pagination controls, or click handlers.
- Forms, inputs, selects, textareas, buttons that change displayed state, or user-entered values.
- URL state, query-string state, dynamic route state, local storage, session storage, cookies, browser storage, or persisted display preferences.

PRESENTATION_STATE_RULE:
Static layout, static grouping, static headings, static sections, static source references, static labels, static counts, static scenario groups, and deterministic rendering of synthetic projection data are allowed. Runtime stateful interaction remains blocked.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_032_CLIENT_SIDE_STATE_REMAINS_BLOCKED
APPLIES_TO:
- FUTURE_B032_INVOCATION
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
STATEMENT: Future B032 implementation must not add client-side presentation state or interactive controls.
RATIONALE: The next milestone should expand static data/projection depth, not introduce runtime interaction behavior.
ENFORCEMENT: Stop and request separate source authorization if the future implementation needs filters, tabs, toggles, local state, forms, inputs, search, click handlers, browser storage, or client-side interaction behavior.

---

SECTION_ID: B032_BLOCKED_SCOPE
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
- Search/filter interactions.
- Tabs, toggles, click handlers, local React state, client-side presentation state, browser storage, or other interaction behavior.
- Workflow logic.
- Synchronization.
- Recalculation.
- Compensation logic.
- Scoring logic.
- Business logic.
- Package manifests.
- Dependency lockfiles.
- Dependency installation.
- Dependency folders.
- Package-manager configuration.
- TypeScript configuration.
- Lint configuration.
- Framework configuration.
- Executable test-runner adoption.
- `app/tests/**`.
- Generated inventory commits.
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
- Current repo source contradicts B032 or its dependencies.
- The future prototype cannot import roster/rep synthetic data and projection helpers only from `app/src/roster-rep-status/**`.
- The future prototype needs real data, production data, seed data, migration data, external state, runtime state, persistence, API access, mutation, forms, user input, interactive state, routing expansion, schema assumptions, auth, package/config changes, generated artifact retention, new test infrastructure, business logic, workflow logic, synchronization, recalculation, compensation, or scoring.
- Validation requires new tooling, dependencies, config, scripts, generated artifacts, package changes, or test-runner adoption.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_032_FAILS_CLOSED_ON_SCOPE_EXPANSION
APPLIES_TO:
- FUTURE_B032_INVOCATION
STATEMENT: B032 fails closed if the work cannot stay inside static synthetic data/projection expansion and exact prototype display updates within the allowed path and artifact scope.
RATIONALE: A broader prototype data tranche is safe only while it remains static, synthetic, display-only, non-mutating, and non-interactive.
ENFORCEMENT: Stop at blocker classification and request new source routing instead of expanding implementation.

---

SECTION_ID: B032_VALIDATION_AND_CONTAINMENT_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS

FUTURE_REQUIRED_SOURCE_READS_BEFORE_B032_IMPLEMENTATION:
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
- 20-build-readiness/ZPE-BUILD-016_BUILD_ROSTER_REP_STATUS_EXECUTION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-024_RUNTIME_FOUNDATION_ARTIFACT_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-027_LIFECYCLE_002_STATIC_TYPESCRIPT_REPRESENTATION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-028_B027_APP_ARTIFACT_WARNING_ACCEPTANCE_ROUTING_CLARIFICATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-029_ROSTER_REP_STATUS_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-030_ROSTER_REP_STATUS_READ_ONLY_UI_DISPLAY_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-031_ROSTER_REP_STATUS_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-032_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- all current files under `app/src/roster-rep-status/**`
- `app/src/app/page.tsx`
- `app/src/app/roster-rep-status/page.tsx`
- `app/src/app/globals.css`
- `app/src/app/layout.tsx` read-only context only unless later source separately authorizes layout edits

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

SECTION_ID: B032_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- CURRENT_SOURCE_ONLY_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-032_STATIC_SYNTHETIC_ROSTER_REP_PROTOTYPE_DATA_AND_PROJECTION_EXPANSION_SCOPE_CONTRACT.md`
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
- Run source validation for B032 and every changed existing source document.
- Run diff whitespace validation.
- Run route verification and source expansion preflight when available.
- Run source complexity review and governance validation when practical.
- Report any review-level governance findings rather than treating them as approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_032_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B032 source PR may change only the listed source files and must not include application, tooling, generated, package, config, schema, runtime, implementation, or test artifacts.
RATIONALE: The current work defines future authority; it does not execute it.
ENFORCEMENT: Exclude unrelated or blocked files from staging and stop if required routing demands broader changes.

---

SECTION_ID: B032_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: REVIEW_BOUNDARY
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

STATEMENT:
Workflow success, validation success, source maturity, merge history, B032 source existence, or PR creation is evidence only. None of those signals approve source promotion, implementation execution, PR approval, merge, or future build execution.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_032_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B032 preserves human review for all approval, promotion, implementation, and merge decisions.
RATIONALE: ZPE governance does not allow Codex to convert evidence into approval.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, auto-merge, enable auto-merge, or merge.

---

SECTION_ID: B032_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B032_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B032 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B032 records PR #139 completion and remaining post-B031 static synthetic data/projection scope.
- B032 states that the current run does not implement the data/projection expansion tranche.
- B032 authorizes only a later exact-human-invoked static synthetic roster/rep prototype data and projection expansion tranche.
- B032 authorizes richer synthetic scenario records, static scenario groups, read-only scenario summaries, static derived projection helpers, prototype dashboard data helpers, status-count projections, source/boundary projection helpers, prototype surface display helpers, TypeScript-only static assertions, and module README/export updates.
- B032 identifies exact future allowed app paths and module-local path classes.
- B032 answers that `app/src/app/**` as a folder is not broadly authorized.
- B032 does not authorize `app/src/app/layout.tsx`.
- B032 keeps client-side presentation state, filters, tabs, toggles, forms, inputs, search, click handlers, browser storage, and local React state blocked.
- B032 blocks real data, production data, seed data, migration data, schema, API, auth, persistence, package/config/dependency changes, generated artifact commits, executable test-runner work, broad UI redesign, shared design system work, mutation, workflow logic, synchronization, recalculation, compensation, scoring, implementation planning, implementation execution in this run, auto-approval, and merge.
- Current-run changed files remain limited to the five source files listed in `B032_CURRENT_SOURCE_ONLY_CONTAINMENT`.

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

SECTION_ID: B032_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B032_FINAL_RULE

RULE_TYPE: INVARIANT
RULE_ID: BUILD_032_AUTHORIZES_LATER_STATIC_SYNTHETIC_DATA_PROJECTION_SCOPE_ONLY
APPLIES_TO:
- ZPE-BUILD-032
- FUTURE_B032_INVOCATION
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B032 authorizes only a later exact-human-invoked static synthetic roster/rep prototype data and projection expansion tranche and does not authorize current-run app changes, schema, API, auth, persistence, package/config/test-runner/generated-artifact work, client-side presentation state, mutation, workflow, sync, recalculation, compensation, scoring, approval, or merge.
RATIONALE: The next governed step after B031/PR #139 can be broader only because it remains static, synthetic, read-only, deterministic, non-mutating, non-interactive, and confined to exact prototype data/projection path classes.
ENFORCEMENT: If a requested change exceeds B032, stop and route the new work through current ACTIVE source before planning or implementing.
