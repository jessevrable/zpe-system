DOC_ID: ZPE-BUILD-011
DOC_TITLE: First Product Scaffold Path Authorization Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.2
CREATED_DATE: 2026-06-06
LAST_UPDATED: 2026-06-11
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- NO_BUSINESS_LOGIC_SCAFFOLD_BOUNDARY
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF

OWNS:
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_PURPOSE
- CURRENT_APPROVAL_FINDING
- FUTURE_SCAFFOLD_TARGET
- FUTURE_ALLOWED_PATH_DECISION
- FUTURE_ALLOWED_ARTIFACT_CLASSES
- FUTURE_PROHIBITED_ARTIFACT_CLASSES
- NO_BUSINESS_LOGIC_AND_DATA_BOUNDARIES
- FUTURE_SCAFFOLD_REQUIRED_READS
- FUTURE_SCAFFOLD_VALIDATION_COMMANDS
- GENERATED_ARTIFACT_CONTAINMENT_RULES
- HUMAN_APPROVAL_AND_REVIEW_BOUNDARIES
- FUTURE_SCAFFOLD_STOP_CONDITIONS
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_ACCEPTANCE_CHECK

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- BUILD_TARGET_STATE_DEFINITIONS
- APPLICATION_RUNTIME_BEHAVIOR
- APPLICATION_WORKFLOW_BEHAVIOR
- BUSINESS_RULE_DEFINITIONS
- METRIC_DEFINITIONS
- FIRESTORE_SCHEMA
- FIRESTORE_SECURITY_RULES
- AUTHENTICATION_IMPLEMENTATION
- ROUTE_GUARD_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- UI_LAYOUT
- DASHBOARD_BEHAVIOR
- DEPLOYMENT_CONFIGURATION
- PRODUCTION_CONFIGURATION
- REAL_INTEGRATIONS
- CUSTOMER_DATA_HANDLING
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION
- MERGE_APPROVAL

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-BUILD-010
- ZPE-APP-001
- ZPE-APP-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-010_FIRST_PRODUCT_SKELETON_AUTHORIZATION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- FIRST_PRODUCT_SCAFFOLD
- PATH_AUTHORIZATION
- SOURCE_ONLY_HANDOFF
- NO_BUSINESS_LOGIC
- IMPLEMENTATION_GATING
- DRIFT_CONTROL

---

SECTION_ID: FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF

STATEMENT:
ZPE-BUILD-011 defines the exact future first product scaffold path boundary that a later, separately approved scaffold PR may use for harmless placeholder artifacts only.

DOCTRINE:
This contract is source/governance work.

DOCTRINE:
This contract is not implementation execution, build planning approval, app scaffold execution, runtime code, frontend code, backend code, schema design, security-rule design, deployment configuration, dashboard definition, route-guard definition, production configuration, real integration work, or customer-data handling.

DOCTRINE:
This contract does not create product files or folders. It names the path and artifact boundary that a later PR may use only after explicit human approval for that later scaffold execution scope.

RULE_TYPE: INVARIANT
RULE_ID: PATH_AUTHORIZATION_IS_NOT_SCAFFOLD_EXECUTION
APPLIES_TO:
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: First product scaffold path authorization does not create scaffold files and does not authorize implementation execution.
RATIONALE: Current repository doctrine separates source-controlled handoff contracts from implementation execution.
ENFORCEMENT: Stop before creating product files, folders, package manifests, dependency files, runtime code, schema, security rules, deployment configuration, dashboards, route guards, integrations, business logic, or customer-data behavior unless a later explicit human approval names the exact execution scope.

---

SECTION_ID: CURRENT_APPROVAL_FINDING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- IMPLEMENTATION_GATING

FINDING:
ZPE-BUILD-010 is ACTIVE and authorizes only a source-controlled first product skeleton lane.

FINDING:
ZPE-BUILD-010 does not authorize implementation scaffold execution, app scaffold files, runtime code, frontend code, backend code, schema, security rules, route guards, dashboards, deployment configuration, production configuration, real integrations, or customer-data handling.

FINDING:
ZPE-APP-001 and ZPE-APP-002 define application source and runtime boundaries, but they explicitly do not authorize frontend implementation, backend implementation, Firestore schema, UI layout, component design, deployment, or implementation execution.

FINDING:
Current doctrine supports naming a future no-business-logic placeholder scaffold boundary as source-controlled handoff material.

FINDING:
Current doctrine does not support creating the placeholder scaffold in this PR.

DECISION:
The future first product scaffold target remains `SELECTED_FOR_ALIGNMENT` only.

RULE_TYPE: REQUIREMENT
RULE_ID: CURRENT_FINDING_LIMITS_TARGET_TO_ALIGNMENT
APPLIES_TO:
- BUILD_TARGET_APPROVAL_STATE
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF
STATEMENT: Current doctrine supports no target state higher than `SELECTED_FOR_ALIGNMENT` for the first product scaffold path boundary.
RATIONALE: No ACTIVE source or human approval has promoted the scope to build planning or implementation execution.
ENFORCEMENT: Future AI sessions must report that approval for build planning and implementation execution is not granted by this source and remains required.

---

SECTION_ID: FUTURE_SCAFFOLD_TARGET
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- BUILD_TARGET_APPROVAL_STATE

TARGET_ID:
FIRST_PRODUCT_NO_BUSINESS_LOGIC_PLACEHOLDER_SCAFFOLD

TARGET_STATE:
SELECTED_FOR_ALIGNMENT

TARGET_KIND:
NO_BUSINESS_LOGIC_PLACEHOLDER_SCAFFOLD_BOUNDARY

TARGET_SUMMARY:
A later, separately approved PR may create only source-controlled placeholder product scaffold artifacts under the exact allowed paths in this contract, with no business logic, no customer data, no runtime behavior, no package manager files, no generated files, no framework install, no schema, no security rules, no route guards, no dashboard behavior, no deployment configuration, no production configuration, and no real integrations.

TARGET_OUTPUT_LIMIT:
Placeholder directories represented by approved placeholder files, README-only explanatory files, validation evidence, generated-artifact containment evidence, and PR review evidence.

TARGET_DOES_NOT_AUTHORIZE:
- build planning
- implementation execution
- frontend source code
- backend source code
- runtime state code
- framework installation
- package manager files
- dependency lockfiles
- schema files
- security rules
- authentication implementation
- route guards
- dashboards
- UI layout
- business logic
- customer-data handling
- production configuration
- deployment configuration
- real integrations
- merge approval

---

SECTION_ID: FUTURE_ALLOWED_PATH_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF

FUTURE_ALLOWED_PATHS_FOR_SEPARATELY_APPROVED_SCAFFOLD_PR:
- app/
- app/README.md
- app/.gitkeep
- app/docs/
- app/docs/README.md
- app/tests/
- app/tests/README.md

PATH_DECISION:
`app/` is future-authorized only as the top-level container for the first product placeholder scaffold in a later, explicitly approved scaffold PR.

PATH_DECISION:
`app/README.md` is future-authorized only as a README-only explanatory file that states the scaffold is non-runtime, non-executable, no-business-logic, no-customer-data, and not implementation approval.

PATH_DECISION:
`app/.gitkeep` is future-authorized only as an empty placeholder marker when needed to preserve the container path.

PATH_DECISION:
`app/docs/` and `app/docs/README.md` are future-authorized only for no-runtime explanatory placeholder documentation about the scaffold boundary.

PATH_DECISION:
`app/tests/` and `app/tests/README.md` are future-authorized only for no-runtime placeholder test-surface documentation and must not contain executable tests, test data, fixtures, business assertions, customer data, generated outputs, or framework configuration.

DEFERRED_OR_BLOCKED_PATHS_UNDER_CURRENT_DOCTRINE:
- app/src/
- app/src/README.md

DEFERRED_OR_BLOCKED_PATH_REASON:
`app/src/` and `app/src/README.md` are source-code-adjacent and could imply frontend, backend, runtime, or implementation-source structure. They remain deferred until a later ACTIVE source or explicit human approval names `app/src/` as an allowed no-runtime placeholder path with exact artifact classes and stop conditions.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_SCAFFOLD_MUST_USE_ONLY_AUTHORIZED_PATHS
APPLIES_TO:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- PULL_REQUEST_REVIEW
STATEMENT: A later first product placeholder scaffold PR may create only the future-allowed paths in this section unless a newer ACTIVE source or explicit human approval expands the exact path set.
RATIONALE: Exact path containment prevents source-only handoff from becoming broad implementation setup.
ENFORCEMENT: If a later scaffold PR includes any path not listed as future-authorized, stop and report changed-file containment failure.

---

SECTION_ID: FUTURE_ALLOWED_ARTIFACT_CLASSES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- FUTURE_ALLOWED_ARTIFACT_CLASSES

FUTURE_ALLOWED_ARTIFACT_CLASSES_FOR_SEPARATELY_APPROVED_SCAFFOLD_PR:
- empty placeholder directories represented by approved placeholder files
- `.gitkeep` placeholder marker files
- README-only explanatory files
- no-runtime placeholder docs
- validation evidence reported in the PR body

FUTURE_ALLOWED_ARTIFACT_RULE:
Allowed artifact classes must remain non-executable, non-runtime, no-business-logic, no-customer-data, and no-integration.

FUTURE_ALLOWED_ARTIFACT_RULE:
README-only explanatory files may describe boundaries, non-goals, required future approval, and validation expectations, but must not define product features, workflows, UI layout, schema, auth behavior, deployment behavior, runtime state, or implementation tasks.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_ALLOWED_ARTIFACTS_ARE_PLACEHOLDERS_ONLY
APPLIES_TO:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Future allowed artifact classes are placeholders only and must not be converted into implementation source.
RATIONALE: Placeholder scaffolding can create durable path boundaries without smuggling execution authority.
ENFORCEMENT: Treat executable code, generated files, package files, configuration, schema, security rules, test logic, or product behavior as prohibited.

---

SECTION_ID: FUTURE_PROHIBITED_ARTIFACT_CLASSES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- FUTURE_PROHIBITED_ARTIFACT_CLASSES

FUTURE_PROHIBITED_PATHS_AND_ARTIFACTS:
- package.json
- dependency lockfiles
- node_modules
- Vite install artifacts
- React install artifacts
- Next install artifacts
- Firebase install artifacts
- TypeScript config
- build tooling
- frontend source code
- backend source code
- runtime state code
- executable tests
- test fixtures with business meaning
- generated files
- schema
- security rules
- authentication implementation
- route guards
- dashboards
- UI layout
- customer data
- production configuration
- deployment configuration
- real integrations
- business logic
- implementation tasks
- large implementation plans

RULE_TYPE: ANTI_PATTERN
RULE_ID: PLACEHOLDER_SCAFFOLD_AS_IMPLEMENTATION_BACKDOOR
APPLIES_TO:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Using a placeholder scaffold to introduce runtime structure, package files, schema, auth, route guards, dashboards, integrations, customer data, business logic, or implementation tasks is prohibited.
RATIONALE: First product scaffold path authorization must preserve the separation between path handoff and implementation execution.
ENFORCEMENT: If prohibited artifacts appear in a later scaffold PR, stop and report the exact file paths and artifact classes.

---

SECTION_ID: NO_BUSINESS_LOGIC_AND_DATA_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NO_BUSINESS_LOGIC_SCAFFOLD_BOUNDARY
- CUSTOMER_DATA_HANDLING

NO_BUSINESS_LOGIC_BOUNDARY:
The future placeholder scaffold must not encode product behavior, workflow behavior, formulas, metric definitions, authorization decisions, validation rules, state transitions, UI behavior, dashboard behavior, export behavior, notifications, compensation logic, competition logic, or operational decisions.

NO_CUSTOMER_DATA_BOUNDARY:
The future placeholder scaffold must not create, store, import, export, transform, display, model, seed, simulate, retain, or document customer data.

NO_AUTH_SECURITY_SCHEMA_DEPLOYMENT_BOUNDARY:
The future placeholder scaffold must not define authentication, authorization implementation, role claims, security rules, route guards, schema, indexes, storage buckets, backend services, API routes, deployment targets, production configuration, dashboards, or real integrations.

RULE_TYPE: INVARIANT
RULE_ID: FIRST_PRODUCT_PLACEHOLDER_HAS_NO_BUSINESS_LOGIC_OR_CUSTOMER_DATA
APPLIES_TO:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: The first product placeholder scaffold must contain no business logic and no customer-data handling.
RATIONALE: Placeholder paths must not become unreviewed product behavior or data responsibility.
ENFORCEMENT: Any business logic or customer-data behavior in a later scaffold PR blocks that PR.

---

SECTION_ID: FUTURE_SCAFFOLD_REQUIRED_READS
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF
- PRODUCT_SCAFFOLD_VALIDATION_GATE

REQUIRED_READS_BEFORE_LATER_PLACEHOLDER_SCAFFOLD_PR:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 10-domains/ZPE-DOMAINS-000_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-000_APPLICATION_DOMAIN_SOURCE_INDEX.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-009_RAPID_ARCHITECTURE_SOURCE_EXPANSION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-010_FIRST_PRODUCT_SKELETON_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

READ_SET_RULE:
If the later scaffold request expands beyond placeholder paths, the future session must read any directly owning domain, behavior-topic, authority-lane, dependency-map, or build-readiness source surfaced by the expanded scope before editing.

RULE_TYPE: REQUIREMENT
RULE_ID: LATER_SCAFFOLD_PR_REQUIRES_BUILD_AND_APP_READ_SET
APPLIES_TO:
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF
- PRODUCT_SCAFFOLD_VALIDATION_GATE
STATEMENT: A later placeholder scaffold PR must read the required build-readiness, source-control, app-boundary, runtime-boundary, and dependency-map sources before creating placeholder files.
RATIONALE: Even harmless placeholder paths sit near implementation boundaries and require repo-first containment.
ENFORCEMENT: Missing required reads block future scaffold execution.

---

SECTION_ID: FUTURE_SCAFFOLD_VALIDATION_COMMANDS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- PRODUCT_SCAFFOLD_VALIDATION_GATE
- GOVERNANCE_VALIDATION

REQUIRED_VALIDATION_BEFORE_LATER_PLACEHOLDER_SCAFFOLD_PR:
- `python tools/zpe_validate_source.py 20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md`
- `python tools/zpe_source_complexity_review.py --print`
- `python tools/zpe_governance_pipeline.py --target 20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md --change-summary "Validate first product placeholder scaffold boundary before scaffold execution" --change-type SOURCE_MODIFICATION --fail-on-warning`
- `git diff --check`

VALIDATION_RULE:
The later scaffold PR must also run any validation command required by newer ACTIVE source, repository workflow doctrine, or affected generated-artifact containment rules, and those results are review evidence only.

VALIDATION_RULE:
Validation success is review evidence only and does not approve implementation execution, build planning, source promotion, or merge.

RULE_TYPE: REQUIREMENT
RULE_ID: LATER_SCAFFOLD_PR_REQUIRES_WARNING_GATED_GOVERNANCE
APPLIES_TO:
- PRODUCT_SCAFFOLD_VALIDATION_GATE
- PULL_REQUEST_REVIEW
STATEMENT: A later placeholder scaffold PR must pass source validation, source complexity review, warning-gated governance, changed-file containment, generated-artifact containment, and diff whitespace checks before PR creation.
RATIONALE: The first product scaffold boundary is implementation-adjacent and must keep governance evidence clean.
ENFORCEMENT: If validation is blocked or warning-gated without a narrow ACTIVE acceptance rule for the exact scaffold scope, stop and report instead of opening the PR.

B011_APP_README_HYGIENE_SCAFFOLD_BOUNDARY_WATCH_REVIEW_EVIDENCE:
B011 may treat `governance_history_report = WATCH` as accepted review evidence only for a current or later B011-routed `app/README.md` README-only hygiene correction that satisfies every condition in this section.

B011_APP_README_HYGIENE_ACCEPTED_SURFACE:
SURFACE: governance_history_report
WARNING_STATUS: WATCH
ACCEPTANCE_SCOPE: B011_APP_README_HYGIENE_SCAFFOLD_BOUNDARY_ONLY
ACCEPTANCE_MEANING: REVIEW_EVIDENCE_ONLY

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
The accepted warning surface is only `governance_history_report = WATCH`.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
The changed files must be exactly `app/README.md`.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
The `app/README.md` content must be README-only, non-runtime, non-executable, no-business-logic, no-customer-data, and limited to correcting stale scaffold or path-boundary documentation.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
Mutation-plan blocking surfaces must be `0`.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
Route verification must be `VERIFIED` with `0` findings.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
Source expansion preflight must be `READY` with `0` findings.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
Source complexity actionable surfaces must be `0`.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
Snapshot must be `SAFE`, trends must be `STABLE`, and AI packet must be `SAFE`.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
No other warning-gated or blocking surface may exist.

B011_APP_README_HYGIENE_ACCEPTANCE_CONDITION:
Generated artifacts, including `80-generated-inventory/**`, governance reports, validation outputs, temporary files, logs, and scratch artifacts, must not be changed, staged, or committed.

B011_APP_README_HYGIENE_EXCLUSION:
No package files, lockfiles, framework files, app runtime files, source code, executable tests, schema, authentication, route guards, dashboards, deployment configuration, production configuration, customer data, integrations, business logic, generated artifacts, `app/src` expansion, or broader app paths may be changed.

B011_APP_README_HYGIENE_EXCLUSION:
This acceptance is review evidence only.

B011_APP_README_HYGIENE_EXCLUSION:
This acceptance does not approve PR #116 automatically, does not approve merge, does not approve implementation, does not globally accept WATCH, and does not modify, suppress, delete, or rewrite governance history.

B011_APP_README_HYGIENE_REVIEW_RULE:
Human PR review and merge approval remain required before source promotion.

B011_APP_README_HYGIENE_ENFORCEMENT:
If any condition or exclusion fails, treat the warning as unaccepted and stop before commit, PR creation, merge, auto-approval, self-approval, implementation approval, or scope expansion.

---

SECTION_ID: GENERATED_ARTIFACT_CONTAINMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRODUCT_SCAFFOLD_VALIDATION_GATE
- GENERATED_ARTIFACT_CONTAINMENT

GENERATED_ARTIFACT_CONTAINMENT_RULE:
Generated governance artifacts under `80-generated-inventory/` are evidence only and must be restored or removed before commit unless explicit artifact-scope approval exists for the current PR.

GENERATED_ARTIFACT_CONTAINMENT_RULE:
A future placeholder scaffold PR must not commit generated inventory, generated reports, generated snapshots, generated dashboards, generated test output, build output, dependency output, or framework output.

RULE_TYPE: REQUIREMENT
RULE_ID: GENERATED_ARTIFACTS_NOT_PART_OF_FIRST_PLACEHOLDER_SCAFFOLD
APPLIES_TO:
- GENERATED_ARTIFACT_CONTAINMENT
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
STATEMENT: Generated artifacts are not part of the first product placeholder scaffold unless a later explicit approval names the exact artifact scope.
RATIONALE: Generated outputs can create hidden source, implementation, or review-surface drift.
ENFORCEMENT: If generated artifacts remain changed or staged in a later scaffold PR without explicit approval, stop and report before commit or PR creation.

---

SECTION_ID: HUMAN_APPROVAL_AND_REVIEW_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_GATING
- PULL_REQUEST_REVIEW

HUMAN_APPROVAL_REQUIRED_BEFORE_LATER_PLACEHOLDER_SCAFFOLD_EXECUTION:
Explicit human approval that names the later placeholder scaffold PR as execution of this path authorization contract and confirms the exact allowed paths and artifact classes.

HUMAN_APPROVAL_REQUIRED_BEFORE_IMPLEMENTATION_EXECUTION:
Explicit human approval for implementation execution of a defined target scope, exact allowed artifact boundary, and exact repository paths.

HUMAN_REVIEW_REQUIRED_BEFORE_MERGE:
Human PR review and merge approval.

APPROVAL_NOT_CREATED_BY:
- this source contract
- target alignment state
- source validation success
- source complexity success
- governance success
- clean diff checks
- PR creation
- AI completion statement
- generated evidence

RULE_TYPE: INVARIANT
RULE_ID: HUMAN_APPROVAL_REMAINS_REQUIRED_FOR_SCAFFOLD_AND_IMPLEMENTATION
APPLIES_TO:
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF
- IMPLEMENTATION_CONTROL
- PULL_REQUEST_REVIEW
STATEMENT: Human approval remains required before later placeholder scaffold execution, implementation execution, merge, or source promotion.
RATIONALE: Repository workflow treats validation output as evidence only and separates approval, execution, review, and merge.
ENFORCEMENT: Do not auto-approve, self-approve, auto-merge, or treat this contract as implementation approval.

---

SECTION_ID: FUTURE_SCAFFOLD_STOP_CONDITIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_IMPLEMENTATION_SCAFFOLD_HANDOFF
- PRODUCT_SCAFFOLD_VALIDATION_GATE

STOP_CONDITION:
Stop if the requested scaffold path is missing from `FUTURE_ALLOWED_PATHS_FOR_SEPARATELY_APPROVED_SCAFFOLD_PR`.

STOP_CONDITION:
Stop if a path authorization is ambiguous, stale, contradicted by app/source-control doctrine, or superseded without a clear replacement.

STOP_CONDITION:
Stop if `app/src/`, runtime source folders, frontend/backend folders, package manager files, dependency files, schema, security rules, route guards, dashboards, deployment configuration, production configuration, real integrations, customer data, business logic, executable tests, generated files, or implementation tasks appear in scope.

STOP_CONDITION:
Stop if current branch is not based on verified current `origin/main` for the later PR.

STOP_CONDITION:
Stop if changed-file containment includes files outside the exact later-approved path set.

STOP_CONDITION:
Stop if generated governance artifacts remain changed or staged without explicit approval.

STOP_CONDITION:
Stop if validation reports blockers, warning-gated surfaces without ACTIVE acceptance, source-complexity actionable surfaces after one narrow correction pass, or unresolved governance aggregate risk.

STOP_CONDITION:
Stop if human approval for the later scaffold execution scope is absent or does not name exact paths and artifact classes.

RULE_TYPE: REQUIREMENT
RULE_ID: AMBIGUOUS_OR_CONFLICTING_PATH_AUTHORIZATION_BLOCKS_SCAFFOLD
APPLIES_TO:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Missing, ambiguous, conflicting, or superseded path authorization blocks later first product scaffold execution.
RATIONALE: Exact path authority is the control boundary that keeps placeholder scaffolding from becoming implementation setup.
ENFORCEMENT: Produce a blocker report or create a source-only correction PR instead of creating scaffold files.

---

SECTION_ID: FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The contract identifies the purpose of first product scaffold path authorization.
- The contract states the current approval finding.
- The contract identifies the exact future scaffold target ID.
- The contract sets target state no higher than `SELECTED_FOR_ALIGNMENT`.
- The contract names exact future allowed paths for a later separately approved scaffold PR.
- The contract marks `app/src/` and `app/src/README.md` deferred under current doctrine.
- The contract names future allowed artifact classes.
- The contract names future prohibited paths and artifact classes.
- The contract preserves no-business-logic and no-customer-data boundaries.
- The contract preserves no-auth, no-security-rule, no-schema, no-deployment, no-dashboard, no-route-guard, no-production-config, and no-integration boundaries.
- The contract defines required reads before the later placeholder scaffold PR.
- The contract defines required validation commands before the later placeholder scaffold PR.
- The contract defines exact `app/README.md` hygiene review-evidence acceptance for `governance_history_report = WATCH` without globally accepting WATCH or approving merge.
- The contract defines generated-artifact containment rules.
- The contract requires human approval before later scaffold execution.
- The contract requires human approval before implementation execution.
- The contract preserves human review and merge boundaries.
- The contract defines stop conditions for missing, ambiguous, or conflicting path authorization.
- The contract creates no app scaffold files.
- The contract creates no package manifests or lockfiles.
- The contract creates no frontend, backend, runtime, schema, security, route-guard, dashboard, deployment, production, integration, or customer-data artifacts.
- The contract does not authorize Codex or any AI agent to merge.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify the exact later-approved placeholder scaffold path set, report that implementation execution is not approved by this source and still requires explicit human approval, and stop before creating any product scaffold artifact outside the approved no-business-logic placeholder boundary.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: FIRST_PRODUCT_SCAFFOLD_PATHS_ARE_BOUNDARY_NOT_BUILD
APPLIES_TO:
- FUTURE_PRODUCT_SCAFFOLD_PATH_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: First product scaffold paths are a future placeholder boundary, not build planning approval, implementation approval, runtime architecture, schema design, frontend/backend source structure, deployment configuration, or merge approval.
RATIONALE: Exact path authorization should make a later harmless scaffold PR reviewable without weakening implementation gates.
ENFORCEMENT: Keep later scaffold work inside exact placeholder paths and require separate explicit approval for any implementation execution.
