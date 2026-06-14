DOC_ID: ZPE-BUILD-031
DOC_TITLE: Roster Rep Status Static Read Only Prototype App Surface Scope Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-14
LAST_UPDATED: 2026-06-14
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- POST_B030_STATIC_READ_ONLY_ROSTER_REP_STATUS_PROTOTYPE_APP_SURFACE_SCOPE
- STATIC_READ_ONLY_ROSTER_REP_STATUS_PROTOTYPE_APP_SURFACE
- DEDICATED_ROSTER_REP_STATUS_ROUTE_SCOPE
- MODULE_LOCAL_PRESENTATIONAL_PROTOTYPE_SCOPE
- SOURCE_ONLY_FUTURE_INVOCATION_GATE
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- PR_137_COMPLETION_AND_REMAINING_SCOPE_RECORD
- FUTURE_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_AUTHORITY_DECISION
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE
- DEDICATED_ROUTE_AND_ROOT_PAGE_SCOPE_RULES
- MODULE_LOCAL_PRESENTATIONAL_COMPONENT_RULES
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS
- CURRENT_SOURCE_ONLY_CONTAINMENT
- B031_ACCEPTANCE_CHECK
- B031_FINAL_RULE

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
- STATIC_READ_ONLY_PROTOTYPE
- PROTOTYPE_APP_SURFACE
- DEDICATED_ROUTE
- B030_FOLLOW_ON
- SOURCE_ONLY
- IMPLEMENTATION_GATE
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally authorizes a larger later static prototype surface than B030 because PR #137 proved the B029 projection can be displayed read-only. The larger tranche remains fail-closed because it keeps the future scope static, synthetic, read-only, deterministic, non-mutating, and limited to exact path classes.

---

SECTION_ID: B031_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- POST_B030_STATIC_READ_ONLY_ROSTER_REP_STATUS_PROTOTYPE_APP_SURFACE_SCOPE

STATEMENT:
ZPE-BUILD-031 records the repository-authorized next source-only contract after PR #137 / B030 and defines whether a later exact-human-invoked implementation run may build a more complete static read-only prototype app surface for roster/rep status.

GOALS:
- Record what PR #137 completed.
- Record what remains blocked after PR #137.
- Define a broader fail-closed future static read-only prototype app surface tranche.
- Authorize a narrow dedicated route or page for roster/rep status only after later exact human invocation.
- Name exact future allowed path classes and artifact classes.
- Decide whether client-side presentation state is authorized.
- Preserve current-run source-only containment.
- Preserve human review and merge boundaries.

NON_GOALS:
- Implement the prototype app surface in this run.
- Create route files, app page changes, CSS changes, module components, schema, API, auth, persistence, package/config changes, tests, generated artifacts, workflow logic, mutation logic, synchronization logic, recalculation logic, compensation logic, scoring logic, implementation plans, or deployment assets in this run.
- Treat this contract, validation success, workflow success, source maturity, PR creation, or merge history as implementation approval or merge approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_031_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- B031_SOURCE_PR
STATEMENT: B031 is a source-only future-scope contract and does not itself create, modify, or execute app artifacts in the current run.
RATIONALE: The repository may define a larger next static prototype tranche without bypassing exact later human invocation.
ENFORCEMENT: Stop before modifying `app/**`, tools, package/config files, generated artifacts, schema, API, auth, persistence, deployment, or tests during the B031 source-only PR.

---

SECTION_ID: B031_PR_137_RECORD
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_137_COMPLETION_RECORD
- POST_B030_REMAINING_SCOPE

STATEMENT:
PR #137 completed the B030 read-only display implementation by rendering the B029 synthetic roster/rep status projection in the existing root app surface.

COMPLETED_BY_PR_137:
- Module-local `RosterRepStatusReadOnlyDisplay` component under `app/src/roster-rep-status/**`.
- Root page import and rendering of the B029 synthetic read-only projection.
- Scoped stylesheet support for static summary cards, synthetic records, boundary notes, and source references.
- Module export and README boundary updates for B030 display-only scope.
- Display-only consumption of `SYNTHETIC_ROSTER_REP_STATUS_READ_ONLY_PROJECTION`.

NOT_COMPLETED_BY_PR_137:
- Dedicated roster/rep status page or route.
- More complete prototype app surface for roster/rep status.
- Larger static summary, lifecycle overview, source-reference, or blocked-scope panels beyond the B030 display.
- Client-side presentation state.
- Filters, tabs, toggles, local React state, forms, inputs, search, click handlers, workflow behavior, synchronization, recalculation, persistence, schema, API, auth, package/config changes, generated artifact commits, deployment, or real data handling.

CURRENT_APP_SURFACE_OBSERVATION:
The current checkout contains a static root page at `app/src/app/page.tsx`, static global stylesheet at `app/src/app/globals.css`, static layout metadata at `app/src/app/layout.tsx`, and module-local roster/rep status artifacts under `app/src/roster-rep-status/**`. These files are implementation observation only; B031 uses them only to bound future path classes and does not treat implementation observation as doctrine.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_031_STARTS_FROM_PR_137_COMPLETION
APPLIES_TO:
- FUTURE_B031_INVOCATION
STATEMENT: Any later B031 implementation run must start from merged PR #137, current `origin/main`, and the current target checkout files, not from memory or prior implementation assumptions.
RATIONALE: Repo-first continuity requires merged source and current checkout state to control future prototype work.
ENFORCEMENT: Re-read B029, B030, B031, current `app/src/roster-rep-status/**`, and current relevant `app/src/app/**` files before implementation.

---

SECTION_ID: B031_AUTHORITY_DECISION
SECTION_TYPE: AUTHORITY
SECTION_SCOPE:
- FUTURE_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_AUTHORITY_DECISION

AUTHORITY_DECISION:
FUTURE_STATIC_READ_ONLY_ROSTER_REP_STATUS_PROTOTYPE_APP_SURFACE_STATUS: AUTHORIZED_PENDING_LATER_EXACT_HUMAN_INVOCATION

STATEMENT:
A later exact-human-invoked implementation run may build a static, synthetic, read-only, deterministic, non-mutating roster/rep status prototype app surface when the work remains limited to the exact path and artifact classes named by this contract.

INVOCATION_CONDITIONS:
- The human explicitly invokes B031 implementation scope in a later run.
- The future branch is dedicated to the B031 prototype app surface tranche.
- The required source and app read set is re-read at implementation time.
- The future changed files remain inside B031 allowed path and artifact classes.
- The future implementation imports roster/rep projection data only from `app/src/roster-rep-status/**`.
- The future implementation remains static, synthetic, read-only, display-only, deterministic, and non-mutating.
- No blocked scope is added.
- Human review remains required after any implementation PR.

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_031_REQUIRES_LATER_EXACT_HUMAN_INVOCATION
APPLIES_TO:
- CODEX_FUTURE_IMPLEMENTATION_RUNS
STATEMENT: B031 authorizes only a future possible static read-only prototype app surface tranche and cannot be used as current-run implementation approval.
RATIONALE: Architecture-definition-first governance separates source authorization from execution.
ENFORCEMENT: Treat any attempt to implement B031 scope without later exact human invocation as blocked.

---

SECTION_ID: B031_ALLOWED_FUTURE_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE

ALLOWED_FUTURE_PATH_SCOPE:
- `app/src/app/roster-rep-status/page.tsx`
- `app/src/app/page.tsx`
- `app/src/app/globals.css`
- `app/src/app/layout.tsx` only when the later exact approval names static metadata or layout alignment directly required for the prototype surface
- `app/src/roster-rep-status/**`

APP_SRC_APP_SCOPE_RULE:
B031 does not authorize the whole `app/src/app/**` folder. It authorizes only the exact dedicated route page, exact root page, exact global stylesheet, and conditional layout file listed in this section.

DEDICATED_ROUTE_SCOPE_RULE:
A future B031 implementation may create `app/src/app/roster-rep-status/page.tsx` only as a static, read-only roster/rep status prototype page. The route must not include route guards, dynamic route parameters, server actions, API calls, forms, user input, local state, click handlers, or runtime workflow behavior.

ROOT_PAGE_SCOPE_RULE:
A future B031 implementation may update `app/src/app/page.tsx` only to link to or summarize the dedicated roster/rep status prototype surface. It must not expand navigation beyond the exact route/link surface authorized by this contract.

CSS_SCOPE_RULE:
A future B031 implementation may update `app/src/app/globals.css` only for scoped static presentation of the roster/rep status prototype surface and the exact root-page link or summary. It must not create a shared design system, broad app redesign, unrelated page styling, or package/config dependency on a design library.

MODULE_LOCAL_PRESENTATION_SCOPE_RULE:
New module-local presentational component files are authorized only under `app/src/roster-rep-status/**` and only when they consume or display the B029/B030 synthetic projection without introducing state mutation, forms, user input, routing behavior, auth, persistence, schema assumptions, APIs, workflow logic, or business logic.

ALLOWED_FUTURE_ARTIFACTS:
- Dedicated static read-only route/page for roster/rep status.
- Root page link to or static summary of the roster/rep status prototype surface.
- Module-local display components under `app/src/roster-rep-status/**`.
- Static projection display sections.
- Static summary cards.
- Synthetic record list or sections.
- Lifecycle status overview.
- Source-reference panels.
- Boundary or blocked-scope notes.
- Non-production, synthetic, read-only labels.
- README or module export updates under `app/src/roster-rep-status/**` only when needed to expose or document the allowed prototype artifacts.
- Scoped CSS for the display surface.
- Optional static metadata or layout alignment in `app/src/app/layout.tsx` only when explicitly necessary and later exact approval names it.

FUTURE_PROTOTYPE_MUST_REMAIN:
- static
- synthetic
- read-only
- deterministic
- non-mutating
- display-only
- no real data
- no API calls
- no persistence
- no schema assumptions
- no auth or route guards
- no business logic
- no workflow logic
- no synchronization or recalculation
- no compensation or scoring

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_031_ALLOWED_SCOPE_IS_STATIC_READ_ONLY_PROTOTYPE_ONLY
APPLIES_TO:
- FUTURE_B031_INVOCATION
STATEMENT: Later B031 implementation is authorized only for a static read-only roster/rep status prototype app surface inside the exact path and artifact scope.
RATIONALE: A larger app-visible milestone is acceptable only while it remains synthetic, deterministic, display-only, and non-mutating.
ENFORCEMENT: Reject any future change outside the allowed path or artifact categories unless separate ACTIVE source and exact human approval authorize it first.

---

SECTION_ID: B031_CLIENT_SIDE_PRESENTATION_STATE_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
- STATIC_READ_ONLY_ROSTER_REP_STATUS_PROTOTYPE_APP_SURFACE

CLIENT_SIDE_PRESENTATION_STATE_STATUS:
BLOCKED_PENDING_SEPARATE_SOURCE_AUTHORIZATION

STATEMENT:
B031 does not authorize client-side presentation state, local React state, filters, tabs, toggles, forms, inputs, search, click handlers, or interaction behavior.

BLOCKED_INTERACTIVE_ARTIFACTS:
- `useState`, `useReducer`, or equivalent local state for the prototype surface.
- Client components added for interaction behavior.
- Filters, tabs, toggles, accordions, menus, segmented controls, search, sort controls, pagination controls, or click handlers.
- Forms, inputs, selects, textareas, buttons that change displayed state, or user-entered values.
- URL state, query-string state, dynamic route state, local storage, session storage, cookies, browser storage, or persisted display preferences.

PRESENTATION_STATE_RULE:
Static layout, static grouping, static headings, static sections, static source references, static labels, and deterministic rendering of existing synthetic projection data are allowed. Runtime stateful interaction is blocked.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_031_CLIENT_SIDE_STATE_REMAINS_BLOCKED
APPLIES_TO:
- FUTURE_B031_INVOCATION
- CLIENT_SIDE_PRESENTATION_STATE_DECISION
STATEMENT: Future B031 implementation must not add client-side presentation state or interactive controls.
RATIONALE: The next milestone should be larger and app-visible without turning static prototype display into runtime behavior.
ENFORCEMENT: Stop and request separate source authorization if the future implementation needs filters, tabs, toggles, local state, forms, inputs, search, click handlers, or client-side interaction behavior.

---

SECTION_ID: B031_PROJECTION_CONSUMPTION_AND_SOURCE_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STATIC_READ_ONLY_ROSTER_REP_STATUS_PROTOTYPE_APP_SURFACE
- ROSTER_REP_STATUS_B029_PROJECTION_DISPLAY_BOUNDARY

IMPORT_RULE:
Future B031 prototype display code may import roster/rep display data only from `app/src/roster-rep-status/**`.

PROJECTION_RULE:
Future B031 prototype display code may render the B029/B030 synthetic read-only projection records, status summary, lifecycle overview, source references, and boundary notes as display-only context.

PROJECTION_RULE:
Future B031 prototype display code must not reinterpret lifecycle statuses, rename statuses, merge statuses, create new statuses, or alter B029 projection semantics.

PROJECTION_RULE:
Future B031 prototype display code must preserve the distinction between display and authority from ZPE-APP-002.

PROJECTION_RULE:
Future B031 prototype display code must preserve the distinction between lifecycle status and authorization, truth, synchronization, computation, schema, payloads, API, auth, persistence, customer data, business logic, workflow logic, mutation logic, and recalculation logic.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_031_PROTOTYPE_CONSUMES_B029_WITHOUT_REINTERPRETATION
APPLIES_TO:
- FUTURE_B031_INVOCATION
STATEMENT: Future B031 prototype work must consume the B029/B030 projection without changing lifecycle, identity, app-runtime, or projection meaning.
RATIONALE: Displaying a larger prototype surface must not convert projection data into domain truth, authority, schema, API, or business behavior.
ENFORCEMENT: Stop and reroute if future prototype work needs semantic changes, data-shape changes beyond presentation, runtime state, API access, persistence, user interaction, or schema assumptions.

---

SECTION_ID: B031_BLOCKED_SCOPE
SECTION_TYPE: EXCLUSION
SECTION_SCOPE:
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS

BLOCKED_SCOPE:
- Real customer, user, or rep data.
- Firestore schema, collection design, database schema, DTOs, payload contracts, API routes, server actions, persistence, imports, exports, seed data, migration data, or production data.
- Authentication, authorization implementation, auth claims, route guards, security rules, permissions, roles, scopes, visibility authorization, action authorization, or mutation authority.
- Deployment, production configuration, Firebase config, external integrations, telemetry, or environment configuration.
- State mutation, create/update/delete behavior, forms, user input, search, filter interactions, tabs, toggles, click-handler behavior, local React state unless separately authorized, workflow logic, synchronization, recalculation, compensation logic, scoring logic, business logic, official-state transitions, shared-output generation, or export-safe behavior.
- Package manifests, dependency lockfiles, dependency installation, dependency folders, package-manager configuration, framework configuration, TypeScript configuration, lint configuration, build-tool configuration, or generated inventory commits.
- Executable test-runner adoption, new test infrastructure, or `app/tests/**`.
- Broad UI redesign, navigation expansion beyond the exact route/link surface, route groups, dynamic routing, shared component systems, or app-wide design-system work.
- Implementation plans, build execution plans, autonomous repair workflows, auto-fix behavior, auto-approval, self-approval, auto-merge, enable auto-merge, or merge.

FAIL_CLOSED_CONDITIONS:
- The future requested scope includes any blocked path or artifact class.
- Current repo source contradicts B031 or its dependencies.
- The future prototype cannot import only from `app/src/roster-rep-status/**` for roster/rep projection data.
- The future prototype needs real data, external state, runtime state, persistence, API access, mutation, forms, user input, interactive state, routing expansion, schema assumptions, auth, package/config changes, generated artifact retention, new test infrastructure, business logic, workflow logic, synchronization, recalculation, compensation, or scoring.
- Validation requires new tooling, dependencies, config, scripts, generated artifacts, or package changes.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_031_FAILS_CLOSED_ON_SCOPE_EXPANSION
APPLIES_TO:
- FUTURE_B031_INVOCATION
STATEMENT: B031 fails closed if the work cannot stay inside static read-only prototype display of the B029/B030 synthetic projection within the allowed path and artifact scope.
RATIONALE: The prototype app surface is safe only while it remains static, synthetic, display-only, and non-mutating.
ENFORCEMENT: Stop at blocker classification and request new source routing instead of expanding implementation.

---

SECTION_ID: B031_VALIDATION_AND_CONTAINMENT_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS

FUTURE_REQUIRED_SOURCE_READS_BEFORE_B031_IMPLEMENTATION:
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
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- all current files under `app/src/roster-rep-status/**`
- `app/src/app/page.tsx`
- `app/src/app/globals.css`
- `app/src/app/layout.tsx`

FUTURE_VALIDATION_REQUIREMENTS:
- Verify repository, target branch, current `origin/main`, and clean tracked working tree before editing.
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

SECTION_ID: B031_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- CURRENT_SOURCE_ONLY_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-031_ROSTER_REP_STATUS_STATIC_READ_ONLY_PROTOTYPE_APP_SURFACE_SCOPE_CONTRACT.md`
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
- Run source validation for B031 and every changed existing source document.
- Run diff whitespace validation.
- Run route verification and source expansion preflight when available.
- Run source complexity review and governance validation when practical.
- Report any review-level governance findings rather than treating them as approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_031_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B031 source PR may change only the listed source files and must not include application, tooling, generated, package, config, schema, runtime, implementation, or test artifacts.
RATIONALE: The current work defines future authority; it does not execute it.
ENFORCEMENT: Exclude unrelated or blocked files from staging and stop if required routing demands broader changes.

---

SECTION_ID: B031_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: REVIEW_BOUNDARY
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

STATEMENT:
Workflow success, validation success, source maturity, merge history, B031 source existence, or PR creation is evidence only. None of those signals approve source promotion, implementation execution, PR approval, merge, or future build execution.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_031_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B031 preserves human review for all approval, promotion, implementation, and merge decisions.
RATIONALE: ZPE governance does not allow Codex to convert evidence into approval.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, auto-merge, enable auto-merge, or merge.

---

SECTION_ID: B031_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B031_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B031 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B031 records PR #137 completion and remaining post-B030 prototype app surface scope.
- B031 states that the current run does not implement the prototype app surface tranche.
- B031 authorizes only a later exact-human-invoked static read-only roster/rep status prototype app surface.
- B031 authorizes a narrow dedicated route/page only at `app/src/app/roster-rep-status/page.tsx`.
- B031 identifies exact future allowed app paths and module-local path classes.
- B031 answers that `app/src/app/**` as a folder is not broadly authorized.
- B031 allows module-local presentational components only under `app/src/roster-rep-status/**`.
- B031 keeps client-side presentation state, filters, tabs, toggles, forms, inputs, search, click handlers, and local React state blocked.
- B031 blocks real data, schema, API, auth, persistence, package/config/dependency changes, generated artifact commits, executable test-runner work, broad UI redesign, navigation expansion beyond the exact route/link surface, mutation, workflow logic, synchronization, recalculation, compensation, scoring, implementation planning, implementation execution in this run, auto-approval, and merge.
- Current-run changed files remain limited to the five source files listed in `B031_CURRENT_SOURCE_ONLY_CONTAINMENT`.

VERIFICATION_METHOD:
- Source readback.
- Source validator execution.
- Route verification review.
- Source expansion preflight review.
- Source complexity review.
- Governance validation when practical.
- Diff whitespace validation.
- Changed-file containment review.
- Human review of any review-level governance findings.

---

SECTION_ID: B031_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B031_FINAL_RULE

RULE_TYPE: INVARIANT
RULE_ID: BUILD_031_AUTHORIZES_LATER_STATIC_READ_ONLY_PROTOTYPE_SCOPE_ONLY
APPLIES_TO:
- ZPE-BUILD-031
- FUTURE_B031_INVOCATION
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B031 authorizes only a later exact-human-invoked static read-only roster/rep status prototype app surface and does not authorize current-run app changes, schema, API, auth, persistence, package/config/test-runner/generated-artifact work, client-side presentation state, mutation, workflow, sync, recalculation, compensation, scoring, approval, or merge.
RATIONALE: The next governed step after B030/PR #137 can be larger only because it remains static, synthetic, read-only, deterministic, and confined to exact prototype path classes.
ENFORCEMENT: If a requested change exceeds B031, stop and route the new work through current ACTIVE source before planning or implementing.
