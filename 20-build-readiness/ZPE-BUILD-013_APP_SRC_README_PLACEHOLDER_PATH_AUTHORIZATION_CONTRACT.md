DOC_ID: ZPE-BUILD-013
DOC_TITLE: App Src README Placeholder Path Authorization Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-08
LAST_UPDATED: 2026-06-08
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- IMPLEMENTATION_ADJACENT_PLACEHOLDER_BOUNDARY
- README_ONLY_PLACEHOLDER_DOCUMENTATION_AUTHORIZATION
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY

OWNS:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION_PURPOSE
- CURRENT_PLACEHOLDER_SCAFFOLD_FINDING
- APP_SRC_README_TARGET_DECISION
- FUTURE_ALLOWED_PATH_AND_ARTIFACT_CLASS
- FUTURE_PROHIBITED_PATHS_AND_ARTIFACT_CLASSES
- REQUIRED_FUTURE_APPROVAL_LANGUAGE
- FUTURE_CHANGED_FILE_CONTAINMENT_RULES
- FUTURE_VALIDATION_AND_EVIDENCE_RULES
- FUTURE_STOP_CONDITIONS
- RELATIONSHIP_TO_PRIOR_BUILD_READINESS_SOURCE
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION_ACCEPTANCE_CHECK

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
- EXECUTABLE_TESTS
- PACKAGE_MANIFESTS
- BROAD_APP_SRC_STRUCTURE
- MERGE_APPROVAL

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-GIT-001
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-010
- ZPE-BUILD-011
- ZPE-BUILD-012
- ZPE-APP-001
- ZPE-APP-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-008_IMPLEMENTATION_READINESS_EVALUATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-010_FIRST_PRODUCT_SKELETON_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-011_FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-012_FIRST_AUTHORIZED_IMPLEMENTATION_LANE_CONTRACT.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_READINESS
- APP_SRC_README
- PLACEHOLDER_PATH_AUTHORIZATION
- README_ONLY_PLACEHOLDER
- SOURCE_ONLY_AUTHORIZATION
- IMPLEMENTATION_ADJACENT_BOUNDARY
- IMPLEMENTATION_GATING
- DRIFT_CONTROL

---

SECTION_ID: APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- IMPLEMENTATION_ADJACENT_PLACEHOLDER_BOUNDARY

STATEMENT:
ZPE-BUILD-013 defines the narrow future path authorization for a separately approved PR to create only `app/src/README.md` as README-only non-runtime placeholder documentation.

DOCTRINE:
This contract is source-only build-readiness authorization.

DOCTRINE:
This contract does not create `app/src/`, does not create `app/src/README.md`, and does not authorize implementation execution in this PR.

DOCTRINE:
`app/src/README.md` is implementation-adjacent because the `src` path can imply runtime source structure, frontend code, backend code, framework setup, executable tests, or broad application implementation.

RULE_TYPE: INVARIANT
RULE_ID: APP_SRC_README_AUTHORIZATION_IS_SOURCE_ONLY
APPLIES_TO:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: This contract authorizes only future source-controlled path permission for `app/src/README.md`; it does not create product files or approve implementation execution.
RATIONALE: The repository must keep path authorization, placeholder execution, implementation authorization, implementation execution, and merge approval separate.
ENFORCEMENT: Stop before creating `app/src/`, `app/src/README.md`, code, package manifests, executable tests, schema, auth, deployment, integrations, customer-data handling, or business logic unless a later explicit human approval names that exact future placeholder execution scope.

---

SECTION_ID: CURRENT_PLACEHOLDER_SCAFFOLD_FINDING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CURRENT_PLACEHOLDER_SCAFFOLD_STATE
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY

FINDING:
ZPE-BUILD-011 authorized exact placeholder scaffold paths for a later separately approved scaffold PR and explicitly deferred `app/src/` and `app/src/README.md` under current doctrine.

FINDING:
A prior placeholder scaffold PR created the already authorized top-level placeholder scaffold artifacts: `app/.gitkeep`, `app/README.md`, `app/docs/README.md`, and `app/tests/README.md`.

FINDING:
Repeating authorization or execution for the already-created placeholder scaffold would be redundant and would not create a genuinely new implementation-adjacent lane.

FINDING:
ZPE-BUILD-012 authorizes readiness review and future implementation-lane scoping criteria only, and does not authorize broad `app/src/` creation or executable implementation work.

FINDING:
The smallest non-redundant next implementation-adjacent lane is source-only authorization for the single README-only placeholder path `app/src/README.md`.

DECISION:
This contract authorizes future approval language and containment rules for `TARGET_ID APP_SRC_README_PLACEHOLDER_PATH` only.

RULE_TYPE: REQUIREMENT
RULE_ID: DO_NOT_REPEAT_PRIOR_PLACEHOLDER_SCAFFOLD_EXECUTION
APPLIES_TO:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- PULL_REQUEST_REVIEW
STATEMENT: Future work in this lane must not recreate, reauthorize as new, or expand the prior top-level placeholder scaffold artifacts already created from ZPE-BUILD-011 authority.
RATIONALE: Redundant placeholder scaffold work obscures the next real boundary and creates unnecessary source churn.
ENFORCEMENT: If a future PR changes existing `app/`, `app/README.md`, `app/.gitkeep`, `app/docs/README.md`, or `app/tests/README.md` without exact separate approval, stop and report changed-file containment failure.

---

SECTION_ID: APP_SRC_README_TARGET_DECISION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- BUILD_TARGET_APPROVAL_STATE

TARGET_ID:
APP_SRC_README_PLACEHOLDER_PATH

TARGET_STATE:
SELECTED_FOR_ALIGNMENT

TARGET_KIND:
README_ONLY_PLACEHOLDER_DOCUMENTATION_PATH

TARGET_PATH:
app/src/README.md

TARGET_SUMMARY:
A later, separately approved placeholder execution PR may create only `app/src/README.md` as README-only non-runtime placeholder documentation that states `app/src/` remains non-executable, non-runtime, no-business-logic, no-customer-data, and not implementation approval.

TARGET_OUTPUT_LIMIT:
Future placeholder execution may create only the single README-only file at `app/src/README.md` and may report validation evidence in the PR body.

TARGET_DOES_NOT_AUTHORIZE:
- creating `app/src/README.md` in this PR
- creating broad `app/src/` structure beyond the parent path needed for the README file in the later PR
- source code
- runtime files
- frontend files
- backend files
- package manifests
- dependency lockfiles
- framework setup
- executable tests
- test fixtures
- schema
- security rules
- authentication
- route guards
- deployment
- production configuration
- integrations
- customer-data handling
- business logic
- auto-merge
- AI self-approval

RULE_TYPE: REQUIREMENT
RULE_ID: APP_SRC_README_TARGET_IS_SINGLE_PATH_ONLY
APPLIES_TO:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
STATEMENT: `TARGET_ID APP_SRC_README_PLACEHOLDER_PATH` authorizes only the future single path `app/src/README.md` as README-only placeholder documentation.
RATIONALE: A single README path is the smallest path expansion that can clarify `app/src/` without authorizing implementation structure.
ENFORCEMENT: Any future changed file outside `app/src/README.md` blocks this lane unless a newer ACTIVE source or exact human approval authorizes the additional path.

---

SECTION_ID: FUTURE_ALLOWED_PATH_AND_ARTIFACT_CLASS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- README_ONLY_PLACEHOLDER_DOCUMENTATION_AUTHORIZATION

FUTURE_ALLOWED_PATH_FOR_SEPARATELY_APPROVED_PLACEHOLDER_PR:
- app/src/README.md

FUTURE_ALLOWED_ARTIFACT_CLASS:
- README-only placeholder documentation

FUTURE_ALLOWED_CONTENT_MAY_STATE:
- `app/src/` is a reserved application source placeholder path.
- The file is non-runtime and non-executable.
- The file does not authorize frontend code, backend code, runtime behavior, package setup, tests, schema, auth, deployment, integrations, customer-data handling, or business logic.
- Future implementation work requires exact source-controlled approval and human PR review.

FUTURE_ALLOWED_CONTENT_MUST_NOT_DEFINE:
- product features
- application workflows
- UI layout
- component design
- frontend architecture
- backend architecture
- runtime state behavior
- schema
- auth behavior
- route guard behavior
- deployment behavior
- integration behavior
- customer-data behavior
- business logic
- implementation tasks

RULE_TYPE: REQUIREMENT
RULE_ID: APP_SRC_README_CONTENT_IS_PLACEHOLDER_DOCUMENTATION_ONLY
APPLIES_TO:
- README_ONLY_PLACEHOLDER_DOCUMENTATION_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: Future `app/src/README.md` content must remain README-only placeholder documentation and must not define runtime, code, schema, auth, deployment, integration, customer-data, business, or implementation behavior.
RATIONALE: The `src` path is source-code-adjacent and must not become hidden implementation source through README text.
ENFORCEMENT: If future README content defines implementation behavior or product behavior, stop and report scope violation.

---

SECTION_ID: FUTURE_PROHIBITED_PATHS_AND_ARTIFACT_CLASSES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_ADJACENT_PLACEHOLDER_BOUNDARY
- FUTURE_PROHIBITED_ARTIFACT_CLASSES

FUTURE_PROHIBITED_PATHS_AND_ARTIFACTS:
- app/src files other than app/src/README.md
- app/src subdirectories beyond the parent path needed for app/src/README.md
- source code
- runtime files
- frontend files
- backend files
- package.json
- dependency lockfiles
- node_modules
- framework install artifacts
- build tooling
- executable tests
- test fixtures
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
- broad implementation plans

RULE_TYPE: ANTI_PATTERN
RULE_ID: APP_SRC_README_AS_IMPLEMENTATION_BACKDOOR
APPLIES_TO:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- IMPLEMENTATION_CONTROL
STATEMENT: Using `app/src/README.md` placeholder authorization to introduce source code, broad `app/src` structure, framework setup, executable tests, schema, auth, deployment, integrations, customer data, or business logic is prohibited.
RATIONALE: A source-code-adjacent README path must clarify a boundary without creating executable implementation authority.
ENFORCEMENT: If prohibited paths or artifact classes appear in a future PR, stop and report the exact files and prohibited classes.

---

SECTION_ID: REQUIRED_FUTURE_APPROVAL_LANGUAGE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- HUMAN_APPROVAL_BOUNDARY

APPROVAL_LANGUAGE_REQUIRED_BEFORE_FUTURE_PLACEHOLDER_EXECUTION:
A future human approval must include language equivalent to: `I approve implementation-adjacent placeholder execution only for TARGET_ID APP_SRC_README_PLACEHOLDER_PATH, only at path app/src/README.md, only for README-only non-runtime placeholder documentation, with no source code, package manifests, executable tests, schema, auth, deployment, integrations, customer data, business logic, or broad app/src structure, and human PR review still required before merge.`

APPROVAL_LANGUAGE_MUST_IDENTIFY:
- target ID: APP_SRC_README_PLACEHOLDER_PATH
- action type: implementation-adjacent placeholder execution
- exact allowed path: app/src/README.md
- exact allowed artifact class: README-only non-runtime placeholder documentation
- explicit prohibition of source code
- explicit prohibition of package manifests
- explicit prohibition of executable tests
- explicit prohibition of schema
- explicit prohibition of auth
- explicit prohibition of deployment
- explicit prohibition of integrations
- explicit prohibition of customer data
- explicit prohibition of business logic
- explicit prohibition of broad app/src structure
- human PR review and merge boundary

INSUFFICIENT_APPROVAL_LANGUAGE:
- proceed
- approved
- continue
- create src
- scaffold src
- make the app source folder
- start implementation
- add app source
- workflow passed
- governance passed

RULE_TYPE: REQUIREMENT
RULE_ID: APP_SRC_README_PLACEHOLDER_APPROVAL_MUST_NAME_EXACT_SCOPE
APPLIES_TO:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- PULL_REQUEST_REVIEW
STATEMENT: Future approval for this lane must name the exact target, action type, path, artifact class, prohibited scope, and human review boundary before `app/src/README.md` is created.
RATIONALE: Ambiguous approval could convert a README-only path into broad `app/src` implementation setup.
ENFORCEMENT: Approval without exact scope is insufficient and blocks future placeholder execution.

---

SECTION_ID: FUTURE_CHANGED_FILE_CONTAINMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- CHANGED_FILE_CONTAINMENT

FUTURE_PLACEHOLDER_EXECUTION_CHANGED_FILES_ALLOWED:
- app/src/README.md

FUTURE_PLACEHOLDER_EXECUTION_CHANGED_FILES_NOT_ALLOWED:
- any other `app/src/` path
- existing top-level placeholder scaffold files unless separately approved
- package manifests
- executable tests
- generated inventory
- runtime source files
- source-control docs unless a separate source-only PR scope authorizes them

CONTAINMENT_RULE:
The future placeholder execution PR must list changed files before commit and before PR creation.

CONTAINMENT_RULE:
The future placeholder execution PR must confirm every changed file is exactly inside the approved `app/src/README.md` scope.

CONTAINMENT_RULE:
If changed files include generated governance artifacts, the PR must restore or remove them before commit unless explicit artifact-scope approval exists.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_SRC_README_PR_CHANGED_FILES_SINGLE_PATH
APPLIES_TO:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- PULL_REQUEST_REVIEW
STATEMENT: A future `APP_SRC_README_PLACEHOLDER_PATH` execution PR must contain only `app/src/README.md` unless a newer ACTIVE source or exact human approval expands the path set.
RATIONALE: Single-path containment prevents accidental broad app source structure.
ENFORCEMENT: Any extra changed file blocks the future PR under this lane.

---

SECTION_ID: FUTURE_VALIDATION_AND_EVIDENCE_RULES
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- GOVERNANCE_VALIDATION

REQUIRED_VALIDATION_BEFORE_FUTURE_PLACEHOLDER_EXECUTION_PR:
- run required repository validation commands available in the environment
- run source validation for any modified source documents when source documents are modified
- run source complexity review when repository workflow doctrine requires it
- run governance pipeline validation when repository workflow doctrine requires it
- run diff whitespace checks when git tooling is available
- read changed files back before commit or PR creation
- confirm changed-file containment
- confirm no generated inventory is committed
- confirm no implementation files are created

EVIDENCE_NOT_APPROVAL:
- workflow success
- governance success
- source validation success
- source complexity success
- clean diff checks
- PR creation
- AI completion statement

VALIDATION_RULE:
Validation and workflow success are evidence only and do not approve placeholder execution, implementation execution, source promotion, merge, auto-approval, or AI self-approval.

RULE_TYPE: INVARIANT
RULE_ID: APP_SRC_README_EVIDENCE_IS_NOT_APPROVAL
APPLIES_TO:
- GOVERNANCE_VALIDATION
- HUMAN_APPROVAL_BOUNDARY
- PULL_REQUEST_REVIEW
STATEMENT: Evidence from validation, governance, workflow execution, changed-file containment, or AI review must not be treated as approval to execute, merge, or promote source.
RATIONALE: Repository workflow separates evidence from human approval.
ENFORCEMENT: Future PRs must state that human review and merge approval remain required.

---

SECTION_ID: FUTURE_STOP_CONDITIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- IMPLEMENTATION_ADJACENT_PLACEHOLDER_BOUNDARY

STOP_CONDITION:
Stop if this source is missing, superseded, contradicted, or not routed through current build-readiness indexes.

STOP_CONDITION:
Stop if approval does not name `TARGET_ID APP_SRC_README_PLACEHOLDER_PATH`, `app/src/README.md`, and README-only non-runtime placeholder documentation.

STOP_CONDITION:
Stop if the future request includes source code, runtime files, frontend files, backend files, package manifests, executable tests, test fixtures, schema, auth, deployment, integrations, customer data, business logic, or broad `app/src` structure.

STOP_CONDITION:
Stop if changed files include anything other than `app/src/README.md` without newer ACTIVE source or exact human approval.

STOP_CONDITION:
Stop if generated governance artifacts remain changed or staged without explicit artifact-scope approval.

STOP_CONDITION:
Stop if validation reports blockers, warning-gated surfaces without ACTIVE acceptance, source-complexity actionable surfaces after one narrow correction pass, or unresolved governance aggregate risk.

STOP_CONDITION:
Stop if workflow success, validation success, placeholder scaffold approval, PR creation, or AI completion is treated as approval to merge or implement.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_SRC_README_STOP_CONDITIONS_BLOCK_SCOPE_EXPANSION
APPLIES_TO:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: Stop conditions for `APP_SRC_README_PLACEHOLDER_PATH` block future placeholder execution when exact path, artifact, approval, validation, or containment requirements are not satisfied.
RATIONALE: The first `app/src` path must remain a single README-only placeholder boundary.
ENFORCEMENT: Future sessions must produce a blocker report instead of editing when any stop condition applies.

---

SECTION_ID: RELATIONSHIP_TO_PRIOR_BUILD_READINESS_SOURCE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION
- FIRST_AUTHORIZED_IMPLEMENTATION_LANE_CONTRACT

RELATIONSHIP_RULE:
ZPE-BUILD-010 establishes the source-only first product skeleton authorization lane.

RELATIONSHIP_RULE:
ZPE-BUILD-011 authorizes exact top-level no-business-logic placeholder scaffold paths and explicitly deferred `app/src/` and `app/src/README.md` until later exact source or human approval.

RELATIONSHIP_RULE:
ZPE-BUILD-012 authorizes readiness review and future implementation-lane scoping criteria only, and preserves the block on broad `app/src/` creation and executable artifacts without exact approval.

RELATIONSHIP_RULE:
ZPE-BUILD-013 is the narrow later source that authorizes future single-path README-only placeholder execution for `app/src/README.md`.

RELATIONSHIP_RULE:
ZPE-BUILD-013 does not supersede ZPE-BUILD-010, ZPE-BUILD-011, or ZPE-BUILD-012.

RELATIONSHIP_RULE:
All exclusions in ZPE-BUILD-010, ZPE-BUILD-011, and ZPE-BUILD-012 remain active unless a later ACTIVE source and exact human approval supersede an exclusion for a named scope.

RULE_TYPE: REQUIREMENT
RULE_ID: APP_SRC_README_AUTHORIZATION_PRESERVES_PRIOR_EXCLUSIONS
APPLIES_TO:
- FIRST_PRODUCT_SCAFFOLD_PATH_AUTHORIZATION
- FIRST_AUTHORIZED_IMPLEMENTATION_LANE_CONTRACT
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
STATEMENT: ZPE-BUILD-013 narrows the previously deferred `app/src/README.md` placeholder path only and preserves prior exclusions against implementation execution and broad `app/src` structure.
RATIONALE: The repository needs incremental path authorization without weakening the existing scaffold and implementation-lane boundaries.
ENFORCEMENT: Future sessions must apply ZPE-BUILD-010, ZPE-BUILD-011, ZPE-BUILD-012, and ZPE-BUILD-013 together before touching `app/src/README.md`.

---

SECTION_ID: APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- The contract identifies `APP_SRC_README_PLACEHOLDER_PATH` as the target ID.
- The contract identifies `app/src/README.md` as the only future allowed path.
- The contract identifies README-only non-runtime placeholder documentation as the only future allowed artifact class.
- The contract states that this PR must not create `app/src/` or `app/src/README.md`.
- The contract states why repeating the prior placeholder scaffold execution is redundant.
- The contract states why `app/src/README.md` is the smallest non-redundant next lane.
- The contract preserves target state no higher than `SELECTED_FOR_ALIGNMENT`.
- The contract defines required future approval language.
- The contract defines changed-file containment requirements.
- The contract defines validation and evidence expectations.
- The contract defines generated-artifact containment expectations.
- The contract defines stop conditions.
- The contract relates to ZPE-BUILD-010, ZPE-BUILD-011, and ZPE-BUILD-012.
- The contract does not authorize source code.
- The contract does not authorize runtime, frontend, or backend files.
- The contract does not authorize package manifests.
- The contract does not authorize executable tests or fixtures.
- The contract does not authorize schema, security rules, auth, route guards, deployment, production configuration, integrations, customer-data handling, or business logic.
- The contract does not authorize broad `app/src` structure.
- The contract blocks auto-merge and AI self-approval.
- The contract preserves human PR review and merge approval boundaries.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify `app/src/README.md` as a single README-only placeholder path requiring separate exact human approval, avoid repeating the already-created placeholder scaffold, and stop before any implementation, broad `app/src`, package, test, schema, auth, deployment, integration, customer-data, or business-logic scope.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: APP_SRC_README_PLACEHOLDER_PATH_REQUIRES_SEPARATE_HUMAN_APPROVAL
APPLIES_TO:
- FUTURE_PLACEHOLDER_EXECUTION_APPROVAL_BOUNDARY
- IMPLEMENTATION_CONTROL
STATEMENT: `app/src/README.md` may be created only in a future separately approved PR that names `TARGET_ID APP_SRC_README_PLACEHOLDER_PATH`, the exact path, the README-only artifact class, explicit exclusions, validation expectations, and the human review boundary.
RATIONALE: The first `app/src` path is implementation-adjacent and must be introduced through exact single-path approval.
ENFORCEMENT: Until exact future approval exists, stop at source authorization, blocker reporting, or approval-state clarification.

RULE_TYPE: INVARIANT
RULE_ID: APP_SRC_README_AUTHORIZATION_DOES_NOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- APP_SRC_README_PLACEHOLDER_PATH_AUTHORIZATION
- IMPLEMENTATION_EXECUTION
STATEMENT: Authorization for future `app/src/README.md` placeholder documentation does not authorize implementation execution, code, manifests, tests, schema, auth, deployment, integrations, customer-data handling, business logic, broad `app/src` structure, merge, auto-approval, or AI self-approval.
RATIONALE: A README-only placeholder path must not collapse into runtime implementation authority.
ENFORCEMENT: Treat any implementation-adjacent expansion beyond `app/src/README.md` as blocked unless later exact source and human approval authorize it.
