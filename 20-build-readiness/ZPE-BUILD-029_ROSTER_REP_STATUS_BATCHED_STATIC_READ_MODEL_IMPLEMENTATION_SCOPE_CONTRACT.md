DOC_ID: ZPE-BUILD-029
DOC_TITLE: Roster Rep Status Batched Static Read Model Implementation Scope Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-14
LAST_UPDATED: 2026-06-14
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- POST_B027_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE
- ROSTER_REP_STATUS_MODULE_LOCAL_STATIC_DATA_AND_PROJECTION_BOUNDARY
- SOURCE_ONLY_FUTURE_INVOCATION_GATE
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- PR_131_COMPLETION_AND_REMAINING_SCOPE_RECORD
- FUTURE_BATCHED_TRANCHE_AUTHORITY_DECISION
- ALLOWED_FUTURE_ARTIFACT_SCOPE
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS
- CURRENT_SOURCE_ONLY_CONTAINMENT
- B029_ACCEPTANCE_CHECK
- B029_FINAL_RULE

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
- BROAD_UI_DESIGN_OR_APP_SHELL_USAGE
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
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_ROSTER_REP_STATUS
- BATCHED_IMPLEMENTATION_TRANCHE
- STATIC_READ_MODEL
- STATIC_DEMO_DATA
- READ_ONLY_PROJECTION
- TYPE_ONLY_HELPERS
- STATIC_ASSERTIONS
- SOURCE_ONLY
- IMPLEMENTATION_GATE
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

COMPLEXITY_PRESSURE_NOTE:
This contract intentionally combines the narrow post-B027 static data, read-only projection, type-helper, and static-assertion questions because they share the same source read set, module path, and non-mutating lifecycle/identity boundary. It does not authorize current-run implementation or broaden runtime authority.

---

SECTION_ID: B029_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- POST_B027_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE

STATEMENT:
ZPE-BUILD-029 records the remaining source-routed implementation scope after PR #131 / B027 and defines the exact bounded tranche that may be implemented only in a later run after exact human invocation.

GOALS:
- Record that PR #131 completed only the B027 static TypeScript boundary representation in `app/src/roster-rep-status/boundary.ts`.
- Define why the next static/read-only work may be batched under one future invocation.
- Preserve source-only status for the current PR.
- Keep all future artifact authority contained to `app/src/roster-rep-status/**`.

NON_GOALS:
- Implement any application artifact in this run.
- Create sample data, projection helpers, tests, packages, config, schema, UI, API, auth, deployment, or generated artifacts in this run.
- Treat workflow success, source maturity, or this contract as human approval to implement or merge.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_029_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- B029_SOURCE_PR
STATEMENT: B029 is a source-only future-scope contract and does not itself create implementation authority for the current run.
RATIONALE: Source-controlled batching may prepare the next governed step without bypassing human invocation or review.
ENFORCEMENT: Stop before modifying app artifacts unless a later human request explicitly invokes B029 implementation scope and every B029 condition is satisfied.

---

SECTION_ID: B029_PR_131_RECORD
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_131_COMPLETION_RECORD
- REMAINING_POST_B027_SCOPE

STATEMENT:
PR #131 completed the B027 app artifact warning acceptance route by adding the static TypeScript boundary representation at `app/src/roster-rep-status/boundary.ts`.

COMPLETED_SCOPE:
- Constants, types, and non-mutating helpers representing lifecycle roster and rep status terminology.
- References to ZPE-LIFECYCLE-001, ZPE-LIFECYCLE-002, and ZPE-IDENTITY-001 boundary language.
- Static source representation only.

NOT_COMPLETED_SCOPE:
- Static roster/rep read-model sample data.
- Read-only projection mapping that consumes the B027 representation.
- UI consumption or app shell usage.
- Executable tests, package scripts, dependencies, configuration, generated inventories, runtime schema, API, auth, persistence, mutation, workflow, synchronization, recalculation, or business logic.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_029_STARTS_FROM_PR_131_COMPLETION
APPLIES_TO:
- FUTURE_B029_INVOCATION
STATEMENT: Any later B029 implementation run must start from the PR #131 completed scope and may not infer additional completed work from memory, folder order, candidate backlog, or implementation observations.
RATIONALE: Repo-first continuity requires the merged source and current checkout to control.
ENFORCEMENT: Re-read B027, B028, this B029 contract, and the current `app/src/roster-rep-status/**` files before implementation.

---

SECTION_ID: B029_BATCH_AUTHORITY_DECISION
SECTION_TYPE: AUTHORITY
SECTION_SCOPE:
- FUTURE_BATCHED_TRANCHE_AUTHORITY_DECISION

AUTHORITY_DECISION:
FUTURE_BATCHED_TRANCHE_STATUS: AUTHORIZED_PENDING_LATER_EXACT_HUMAN_INVOCATION

STATEMENT:
The next governed post-B027 tranche may batch static sample data, read-only projection mapping, type-only helper refinement, and minimal static assertion checks because the work shares the same source read set, lifecycle/identity boundaries, module path, and non-mutating read-model character.

INVOCATION_CONDITIONS:
- The human explicitly invokes B029 implementation scope in a later run.
- The branch is dedicated to that implementation scope.
- The required source read set is re-read at implementation time.
- No blocked scope is added.
- Human review remains required after any implementation PR.

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_029_REQUIRES_LATER_EXACT_HUMAN_INVOCATION
APPLIES_TO:
- CODEX_FUTURE_IMPLEMENTATION_RUNS
STATEMENT: B029 authorizes only a future possible tranche and cannot be used as current-run implementation approval.
RATIONALE: Architecture-definition-first governance separates source authorization from execution.
ENFORCEMENT: Treat any attempt to implement B029 scope without later exact human invocation as blocked.

---

SECTION_ID: B029_ALLOWED_FUTURE_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ALLOWED_FUTURE_ARTIFACT_SCOPE

ALLOWED_PATH_SCOPE:
- `app/src/roster-rep-status/**`

ALLOWED_FUTURE_ARTIFACTS:
- Synthetic, non-production, non-customer, non-real-rep static roster/rep read-model sample data.
- Module-local read-only projection or mapping helpers that consume the B027 boundary representation.
- Type-only helper refinements that clarify B027 static concepts without changing lifecycle or identity meaning.
- Minimal module-local static assertion checks that run through existing TypeScript, lint, or build tooling only.
- Module-local exports or Markdown boundary notes only when needed to expose the allowed artifacts inside the same module.

STATIC_DATA_REQUIREMENTS:
- Data must be visibly synthetic.
- Data must not be seed data, migration data, persistence data, API payload data, customer data, real rep data, or production evidence.
- Data must not define schema, authorization, compensation, scoring, workflow, mutation, synchronization, recalculation, or business rules.

READ_ONLY_PROJECTION_REQUIREMENTS:
- Projection code must be deterministic and non-mutating.
- Projection code must remain inside `app/src/roster-rep-status/**`.
- Projection code must not read from Firestore, call APIs, introduce persistence, mutate runtime state, or create UI route behavior.

STATIC_ASSERTION_REQUIREMENTS:
- Static assertions may use only existing tooling already present in the repo.
- Static assertions must not add a test runner, package script, dependency, lockfile entry, config file, or `app/tests/**` content.

RULE_TYPE: AUTHORIZATION
RULE_ID: BUILD_029_ALLOWED_SCOPE_IS_MODULE_LOCAL_AND_READ_ONLY
APPLIES_TO:
- FUTURE_B029_INVOCATION
STATEMENT: Later B029 implementation is authorized only for static, synthetic, read-only, module-local artifacts under `app/src/roster-rep-status/**`.
RATIONALE: The future tranche is safe to batch only while it stays non-mutating and within the same B027 boundary surface.
ENFORCEMENT: Reject any future change outside the allowed path or artifact categories unless a separate source route authorizes it first.

---

SECTION_ID: B029_BLOCKED_SCOPE
SECTION_TYPE: EXCLUSION
SECTION_SCOPE:
- BLOCKED_SCOPE_AND_FAIL_CLOSED_CONDITIONS

BLOCKED_SCOPE:
- Application UI usage outside `app/src/roster-rep-status/**`, including `app/src/app/**`.
- Firestore schema, collection design, DTOs, payloads, APIs, auth, claims, security rules, route guards, persistence, deployment, and integrations.
- Real user, customer, or rep data.
- Business logic, workflow logic, mutation logic, synchronization logic, recalculation logic, compensation logic, or scoring logic.
- Package manifests, lockfiles, dependency folders, dependency installation, package-manager config, TypeScript config, lint config, framework config, or generated inventory commits.
- Executable test-runner adoption or `app/tests/**` changes.
- Implementation plans, build execution plans, autonomous repair workflows, auto-fix behavior, auto-merge behavior, self-approval, or merge.

FAIL_CLOSED_CONDITIONS:
- The future requested scope includes any blocked path or artifact.
- Current repo source contradicts B029 or its dependencies.
- Static data cannot be kept synthetic and non-production.
- Projection needs runtime state, persistence, API access, mutation, UI route behavior, or schema assumptions.
- Validation requires new tooling, dependencies, config, scripts, or generated artifacts.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_029_FAILS_CLOSED_ON_SCOPE_EXPANSION
APPLIES_TO:
- FUTURE_B029_INVOCATION
STATEMENT: B029 fails closed if the work cannot stay inside the allowed module-local static/read-only scope.
RATIONALE: A batched tranche is acceptable only while every part remains inside the same governed boundary.
ENFORCEMENT: Stop at blocker classification and request new source routing instead of expanding implementation.

---

SECTION_ID: B029_CURRENT_SOURCE_ONLY_CONTAINMENT
SECTION_TYPE: CHANGE_CONTROL
SECTION_SCOPE:
- CURRENT_SOURCE_ONLY_CONTAINMENT

CURRENT_RUN_ALLOWED_CHANGED_FILES:
- `20-build-readiness/ZPE-BUILD-029_ROSTER_REP_STATUS_BATCHED_STATIC_READ_MODEL_IMPLEMENTATION_SCOPE_CONTRACT.md`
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
- Run source validation for B029 and every changed existing source document.
- Run diff whitespace validation.
- Run route-impact and route-verification tooling when available.
- Report any review-level governance findings rather than treating them as approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_029_CURRENT_PR_IS_SOURCE_ONLY
APPLIES_TO:
- CURRENT_RUN
- CURRENT_BRANCH
STATEMENT: The B029 source PR may change only the listed source files and must not include application, tooling, generated, package, config, schema, or test artifacts.
RATIONALE: The current work defines future authority; it does not execute it.
ENFORCEMENT: Exclude unrelated or blocked files from staging and stop if required routing demands broader changes.

---

SECTION_ID: B029_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: REVIEW_BOUNDARY
SECTION_SCOPE:
- HUMAN_REVIEW_AND_NON_IMPLEMENTATION_BOUNDARY

STATEMENT:
Workflow success, validation success, source maturity, merge history, or this contract is evidence only. None of those signals approve source promotion, implementation execution, PR approval, merge, or future build execution.

HUMAN_REVIEW_REQUIRED_FOR:
- Source changes.
- Branch or PR approval.
- Source promotion.
- Merge decisions.
- Implementation planning approval.
- Implementation execution approval.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_029_EVIDENCE_NOT_APPROVAL
APPLIES_TO:
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B029 preserves human review for all approval, promotion, implementation, and merge decisions.
RATIONALE: ZPE governance does not allow Codex to convert evidence into approval.
ENFORCEMENT: Do not auto-approve, self-approve, mark ready for review, auto-merge, or merge.

---

SECTION_ID: B029_ACCEPTANCE_CHECK
SECTION_TYPE: ACCEPTANCE_CHECK
SECTION_SCOPE:
- B029_ACCEPTANCE_CHECK

ACCEPTANCE_CRITERIA:
- B029 is ACTIVE, source-only, and indexed by ZPE-BUILD-000, ZPE-BUILD-002, ZPE-REGISTRY-1, and ZPE-GRAPH-002.
- B029 records PR #131 completion and remaining post-B027 scope.
- B029 authorizes a later exact-human-invoked batched tranche only under `app/src/roster-rep-status/**`.
- B029 allows only synthetic static data, read-only projection mapping, type-only helper refinement, and static assertions through existing tooling.
- B029 blocks UI usage outside the module, schema, API, auth, persistence, package/config/dependency changes, executable test-runner work, generated artifact commits, implementation planning, implementation execution in this run, auto-approval, and merge.
- Current-run changed files remain limited to the five source files listed in `B029_CURRENT_SOURCE_ONLY_CONTAINMENT`.

VERIFICATION_METHOD:
- Source readback.
- Source validator execution.
- Diff whitespace validation.
- Changed-file target selection review.
- Route-impact and route-verification review.
- Human review of any review-level governance findings.

---

SECTION_ID: B029_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B029_FINAL_RULE

RULE_TYPE: INVARIANT
RULE_ID: BUILD_029_AUTHORIZES_LATER_BATCH_SCOPE_ONLY
APPLIES_TO:
- ZPE-BUILD-029
- FUTURE_B029_INVOCATION
- CURRENT_SOURCE_ONLY_PR
STATEMENT: B029 authorizes only a later exact-human-invoked, module-local, static/read-only roster rep status tranche and does not authorize implementation, package/config/test-runner/schema/UI/API/auth/persistence/deployment work, approval, or merge in the current run.
RATIONALE: The next governed step after B027 can be batched only because its remaining artifacts are static, synthetic, read-only, and confined to the same module boundary.
ENFORCEMENT: If a requested change exceeds B029, stop and route the new work through current ACTIVE source before planning or implementing.
