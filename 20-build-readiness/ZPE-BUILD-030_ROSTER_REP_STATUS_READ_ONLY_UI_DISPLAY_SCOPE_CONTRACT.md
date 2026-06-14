DOC_ID: ZPE-BUILD-030
DOC_TITLE: Roster Rep Status Read Only UI Display Scope Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-14
LAST_UPDATED: 2026-06-14
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- POST_B029_READ_ONLY_UI_DISPLAY_SCOPE
- ROSTER_REP_STATUS_B029_PROJECTION_DISPLAY_BOUNDARY
- EXISTING_APP_SURFACE_STATIC_DISPLAY_BOUNDARY
- SOURCE_ONLY_FUTURE_INVOCATION_GATE
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- PR_135_COMPLETION_AND_REMAINING_SCOPE_RECORD
- FUTURE_READ_ONLY_UI_DISPLAY_AUTHORITY_DECISION
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE
- B029_PROJECTION_CONSUMPTION_RULES
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS
- CURRENT_SOURCE_ONLY_CONTAINMENT
- B030_ACCEPTANCE_CHECK
- B030_FINAL_RULE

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
- DTO_PAYLOAD_OR_API_CONTRACTS
- AUTHENTICATION_AUTHORIZATION_OR_SECURITY_RULE_IMPLEMENTATION
- ROUTE_GUARDS
- DEPLOYMENT
- EXTERNAL_INTEGRATIONS
- CUSTOMER_DATA_REAL_REP_DATA_OR_PRODUCTION_DATA_HANDLING
- BUSINESS_WORKFLOW_MUTATION_SYNC_OR_RECALCULATION_LOGIC
- COMPENSATION_OR_SCORING_LOGIC
- BROAD_UI_REDESIGN_OR_NAVIGATION_EXPANSION
- PACKAGE_LOCKFILE_CONFIG_DEPENDENCY_OR_GENERATED_ARTIFACT_CHANGES
- EXECUTABLE_TEST_RUNNER_OR_APP_TESTS_SCOPE
- IMPLEMENTATION_PLANS_OR_RUNTIME_TASK_SEQUENCES
- CURRENT_RUN_ARTIFACT_CREATION_OR_IMPLEMENTATION_EXECUTION
- AUTO_APPROVAL_AUTO_MERGE_OR_MERGE

DEPENDS_ON:
- ZPE-BUILD-016
- ZPE-BUILD-024
- ZPE-BUILD-027
- ZPE-BUILD-029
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
- READ_ONLY_UI_DISPLAY
- B029_PROJECTION
- STATIC_DISPLAY
- EXISTING_APP_SURFACE
- SOURCE_ONLY
- IMPLEMENTATION_GATE
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally answers only the next post-B029 display-scope question. It does not approve broader UI design, navigation expansion, runtime workflows, schema, API, auth, persistence, package/config changes, or implementation execution in this source-only run.

---

SECTION_ID: B030_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- POST_B029_READ_ONLY_UI_DISPLAY_SCOPE

STATEMENT:
ZPE-BUILD-030 records the exact repository-authorized next tranche after PR #135 / B029 and defines whether a later exact-human-invoked implementation run may display the B029 synthetic read-only projection in the existing app surface.

GOALS:
- Record what PR #135 completed.
- Record what remains blocked after PR #135.
- Define a fail-closed future read-only UI/display tranche for the B029 projection.
- Name exact future allowed path classes and artifact classes.
- Preserve current-run source-only containment.
- Preserve human review and merge boundaries.

NON_GOALS:
- Implement the UI/display tranche in this run.
- Create UI components, app page changes, app shell changes, schema, API, auth, persistence, package/config changes, tests, generated artifacts, workflow logic, mutation logic, synchronization logic, recalculation logic, compensation logic, scoring logic, implementation plans, or deployment assets in this run.
- Treat this contract, validation success, workflow success, source maturity, PR creation, or merge history as implementation approval or merge approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_030_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- B030_SOURCE_PR
STATEMENT: B030 is a source-only future-scope contract and does not itself create, modify, or execute app artifacts in the current run.
RATIONALE: The repository may define the next bounded display tranche without bypassing exact later human invocation.
ENFORCEMENT: Stop before modifying `app/**`, tools, package/config files, generated artifacts, schema, API, auth, persistence, deployment, or tests during the B030 source-only PR.

---

SECTION_ID: B030_PR_135_RECORD
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_135_COMPLETION_RECORD
- POST_B029_REMAINING_SCOPE

STATEMENT:
PR #135 completed the B029 module-local static/read-only implementation tranche under `app/src/roster-rep-status/**`.

COMPLETED_BY_PR_135:
- Visibly synthetic, non-production roster/rep read-model sample records.
- Deterministic, non-mutating read-only projection helpers that consume the B027 boundary representation.
- Type-only static assertions for lifecycle status coverage and synthetic data-kind preservation.
- Module exports for the boundary, static data, projection, and type-only assertions.
- Module-local README boundary notes.

NOT_COMPLETED_BY_PR_135:
- UI consumption or display of the B029 projection.
- App shell or page updates that import the B029 projection.
- Module-local presentational components.
- New app routes, navigation, routing decisions, user input, forms, state mutation, workflow behavior, synchronization, recalculation, persistence, schema, API, auth, package/config changes, generated artifact commits, or deployment.

CURRENT_APP_SURFACE_OBSERVATION:
The current checkout contains an existing static app surface under `app/src/app/**` that displays roster/rep status boundary values. That surface is implementation observation only; B030 uses it only to bound future path classes and does not treat implementation observation as doctrine.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_030_STARTS_FROM_PR_135_COMPLETION
APPLIES_TO:
- FUTURE_B030_INVOCATION
STATEMENT: Any later B030 implementation run must start from the merged PR #135 B029 module state and the current `app/src/app/**` files in the target checkout, not from memory or prior implementation assumptions.
RATIONALE: Repo-first continuity requires the merged source and current checkout to control future display work.
ENFORCEMENT: Re-read B029, B030, the current `app/src/roster-rep-status/**` files, and the current relevant `app/src/app/**` files before implementation.

---

SECTION_ID: B030_AUTHORITY_DECISION
SECTION_TYPE: AUTHORITY
SECTION_SCOPE:
- FUTURE_READ_ONLY_UI_DISPLAY_AUTHORITY_DECISION

AUTHORITY_DECISION:
FUTURE_READ_ONLY_UI_DISPLAY_TRANCHE_STATUS: AUTHORIZED_PENDING_LATER_EXACT_HUMAN_INVOCATION

STATEMENT:
A later exact-human-invoked implementation run may display the B029 synthetic read-only projection in the existing app surface when the work remains static, deterministic, read-only, non-mutating, and limited to the exact path and artifact classes named by this contract.

INVOCATION_CONDITIONS:
- The human explicitly invokes B030 implementation scope in a later run.
- The future branch is dedicated to the B030 display tranche.
- The required source and app read set is re-read at implementation time.
- The future changed files remain inside B030 allowed path and artifact classes.
- The future implementation imports only from `app/src/roster-rep-status/**` for roster/rep projection data.
- No blocked scope is added.
- Human review remains required after any implementation PR.

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_030_REQUIRES_LATER_EXACT_HUMAN_INVOCATION
APPLIES_TO:
- CODEX_FUTURE_IMPLEMENTATION_RUNS
STATEMENT: B030 authorizes only a future possible read-only display tranche and cannot be used as current-run implementation approval.
RATIONALE: Architecture-definition-first governance separates source authorization from execution.
ENFORCEMENT: Treat any attempt to implement B030 scope without later exact human invocation as blocked.

---

SECTION_ID: B030_ALLOWED_FUTURE_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXACT_ALLOWED_FUTURE_PATH_AND_ARTIFACT_SCOPE

ALLOWED_FUTURE_PATH_SCOPE:
- `app/src/roster-rep-status/**`
- `app/src/app/page.tsx`
- `app/src/app/globals.css`
- `app/src/app/layout.tsx` only when the later exact approval names static shell metadata or layout alignment directly required for the display surface

APP_SRC_APP_SCOPE_RULE:
B030 does not authorize the whole `app/src/app/**` folder. It authorizes only the exact existing app page, global stylesheet, and conditional layout file listed in this section.

MODULE_LOCAL_UI_PRESENTATION_SCOPE_RULE:
New module-local presentational component files are authorized only under `app/src/roster-rep-status/**` and only when they consume or display the B029 projection without introducing state mutation, forms, user input, routing, auth, persistence, schema assumptions, APIs, workflow logic, or business logic.

ALLOWED_FUTURE_ARTIFACTS:
- Read-only display of `SYNTHETIC_ROSTER_REP_STATUS_READ_ONLY_PROJECTION` or equivalent B029 projection helpers exported from `app/src/roster-rep-status/**`.
- Existing app page updates only enough to render the B029 synthetic projection in the existing app surface.
- Existing global stylesheet updates only enough to support the bounded read-only display.
- Existing layout metadata or shell text updates only when directly required by the later exact B030 approval.
- Module-local presentational code under `app/src/roster-rep-status/**` only when tightly scoped to read-only display of the B029 projection.
- Module-local exports or README boundary notes only when needed to expose or document the allowed display artifacts inside the same module.

FUTURE_DISPLAY_MUST_REMAIN:
- static
- deterministic
- read-only
- synthetic-data-only
- non-mutating
- no-user-input
- no-form
- no-api-call
- no-persistence
- no-schema-assumption
- no-auth-or-route-guard
- no-business-logic
- no-workflow-logic
- no-synchronization-or-recalculation

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_030_ALLOWED_SCOPE_IS_READ_ONLY_DISPLAY_ONLY
APPLIES_TO:
- FUTURE_B030_INVOCATION
STATEMENT: Later B030 implementation is authorized only for read-only display of the B029 synthetic projection in the existing app surface and tightly scoped module-local presentation files.
RATIONALE: The next tranche can be inspectable in the app only while it remains static display and does not become runtime workflow, schema, API, auth, persistence, or broad UI design.
ENFORCEMENT: Reject any future change outside the allowed path or artifact categories unless separate ACTIVE source and exact human approval authorize it first.

---

SECTION_ID: B029_PROJECTION_CONSUMPTION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- B029_PROJECTION_CONSUMPTION_RULES
- ROSTER_REP_STATUS_B029_PROJECTION_DISPLAY_BOUNDARY

IMPORT_RULE:
Future B030 display code may import roster/rep display data only from `app/src/roster-rep-status/**`.

PROJECTION_RULE:
Future B030 display code may render the B029 synthetic read-only projection records, status summary, source references, and boundary notes as display-only context.

PROJECTION_RULE:
Future B030 display code must not reinterpret lifecycle statuses, rename statuses, merge statuses, create new statuses, or alter B029 projection semantics.

PROJECTION_RULE:
Future B030 display code must preserve the distinction between display and authority from ZPE-APP-002.

PROJECTION_RULE:
Future B030 display code must preserve the distinction between lifecycle status and authorization, truth, synchronization, computation, schema, payloads, API, auth, persistence, customer data, business logic, workflow logic, mutation logic, and recalculation logic.

UI_COMPONENT_DECISION:
New UI/presentation components are authorized only when they are module-local under `app/src/roster-rep-status/**`, display-only, and directly consume the B029 projection. Broad component systems, design systems, shared UI libraries, route components, forms, inputs, and interactive workflows remain blocked.

RULE_TYPE: REQUIREMENT
RULE_ID: BUILD_030_DISPLAY_CONSUMES_B029_WITHOUT_REINTERPRETATION
APPLIES_TO:
- FUTURE_B030_INVOCATION
STATEMENT: Future B030 display work must consume the B029 projection without changing lifecycle, identity, app-runtime, or projection meaning.
RATIONALE: Displaying a projection must not convert projection data into domain truth, authority, schema, API, or business behavior.
ENFORCEMENT: Stop and reroute if future display work needs semantic changes, data-shape changes beyond presentation, runtime state, API access, persistence, or user interaction.

---

SECTION_ID: B030_BLOCKED_SCOPE
SECTION_TYPE: EXCLUSION
SECTION_SCOPE:
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS

BLOCKED_SCOPE:
- Real customer, user, or rep data.
- Firestore schema, collection design, database schema, DTOs, payload contracts, API routes, server actions, persistence, imports, exports, seed data, migration data, or production data.
- Authentication, authorization implementation, auth claims, route guards, security rules, permissions, roles, scopes, visibility authorization, action authorization, or mutation authority.
- Deployment, production configuration, Firebase config, external integrations, telemetry, or environment configuration.
- State mutation, create/update/delete behavior, forms, user input, workflow logic, synchronization, recalculation, compensation logic, scoring logic, business logic, official-state transitions, shared-output generation, or export-safe behavior.
- Package manifests, dependency lockfiles, dependency installation, dependency folders, package-manager configuration, framework configuration, TypeScript configuration, lint configuration, build-tool configuration, or generated inventory commits.
- Executable test-runner adoption, new test infrastructure, or `app/tests/**`.
- Broad UI redesign, navigation expansion, new routes, route groups, route decisions, shared component systems, or app-wide design-system work.
- Implementation plans, build execution plans, autonomous repair workflows, auto-fix behavior, auto-approval, self-approval, auto-merge, or merge.

FAIL_CLOSED_CONDITIONS:
- The future requested scope includes any blocked path or artifact class.
- Current repo source contradicts B030 or its dependencies.
- The future display cannot import only from `app/src/roster-rep-status/**` for roster/rep projection data.
- The future display needs real data, external state, runtime state, persistence, API access, mutation, forms, user input, routing expansion, schema assumptions, auth, package/config changes, generated artifact retention, new test infrastructure, business logic, workflow logic, synchronization, recalculation, compensation, or scoring.
- Validation requires new tooling, dependencies, config, scripts, generated artifacts, or package changes.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_030_FAILS_CLOSED_ON_SCOPE_EXPANSION
APPLIES_TO:
- FUTURE_B030_INVOCATION
STATEMENT: B030 fails closed if the work cannot stay inside read-only display of the B029 synthetic projection within the allowed path and artifact scope.
RATIONALE: Read-only UI/display scope is safe only while it remains static, synthetic, display-only, and non-mutating.
ENFORCEMENT: Stop at blocker classification and request new source routing instead of expanding implementation.

---

SECTION_ID: B030_VALIDATION_AND_CONTAINMENT_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- VALIDATION_AND_CONTAINMENT_REQUIREMENTS

FUTURE_REQUIRED_SOURCE_READS_BEFORE_B030_IMPLEMENTATION:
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
- 20-build-readiness/ZPE-BUILD-029_ROSTER_REP_STATUS_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-030_ROSTER_REP_STATUS_READ_ONLY_UI_DISPLAY_SCOPE_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- all current files under `app/src/roster-rep-status/**`
- current relevant app files under `app/src/app/**`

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

SECTION_ID: B030_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- CURRENT_SOURCE_ONLY_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-030_ROSTER_REP_STATUS_READ_ONLY_UI_DISPLAY_SCOPE_CONTRACT.md`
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
- Run source validation for B030 and every changed existing source document.
- Run diff whitespace validation.
- Run route verification and source expansion preflight when available.
- Run source complexity review and governance validation when practical.
- Report any review-level governance findings rather than treating them as approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_030_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B030 source PR may change only the listed source files and must not include application, tooling, generated, package, config, schema, runtime, implementation, or test artifacts.
RATIONALE: The current work defines future authority; it does not execute it.
ENFORCEMENT: Exclude unrelated or blocked files from staging and stop if required routing demands broader changes.

---

SECTION_ID: B030_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: REVIEW_BOUNDARY
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

STATEMENT:
Workflow success, validation success, source maturity, merge history, B030 source existence, or PR creation is evidence only. None of those signals approve source promotion, implementation execution, PR approval, merge, or future build execution.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_030_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B030 preserves human review for all approval, promotion, implementation, and merge decisions.
RATIONALE: ZPE governance does not allow Codex to convert evidence into approval.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, auto-merge, enable auto-merge, or merge.

---

SECTION_ID: B030_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B030_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B030 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B030 records PR #135 completion and remaining post-B029 display scope.
- B030 states that the current run does not implement the UI/display tranche.
- B030 authorizes only a later exact-human-invoked read-only display tranche for the B029 synthetic projection.
- B030 identifies exact future allowed app paths and module-local path classes.
- B030 answers that `app/src/app/**` as a folder is not broadly authorized; only exact existing page, stylesheet, and conditional layout files are allowed.
- B030 answers that module-local UI/presentation files are authorized only under `app/src/roster-rep-status/**` and only for read-only projection display.
- B030 requires imports for roster/rep projection data to come only from `app/src/roster-rep-status/**`.
- B030 blocks real data, schema, API, auth, persistence, package/config/dependency changes, generated artifact commits, executable test-runner work, broad UI redesign, routing expansion, navigation expansion, forms, user input, mutation, workflow logic, synchronization, recalculation, compensation, scoring, implementation planning, implementation execution in this run, auto-approval, and merge.
- Current-run changed files remain limited to the five source files listed in `B030_CURRENT_SOURCE_ONLY_CONTAINMENT`.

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

SECTION_ID: B030_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B030_FINAL_RULE

RULE_TYPE: INVARIANT
RULE_ID: BUILD_030_AUTHORIZES_LATER_READ_ONLY_DISPLAY_SCOPE_ONLY
APPLIES_TO:
- ZPE-BUILD-030
- FUTURE_B030_INVOCATION
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B030 authorizes only a later exact-human-invoked read-only display tranche for the B029 synthetic roster/rep status projection and does not authorize current-run app changes, schema, API, auth, persistence, package/config/test-runner/generated-artifact work, mutation, workflow, sync, recalculation, compensation, scoring, approval, or merge.
RATIONALE: The next governed step after B029/PR #135 can be UI-visible only because it is synthetic, static, read-only, and confined to exact display path classes.
ENFORCEMENT: If a requested change exceeds B030, stop and route the new work through current ACTIVE source before planning or implementing.
