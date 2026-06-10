DOC_ID: ZPE-BUILD-018
DOC_TITLE: B016 Post-Merge Validation Routing Clarification Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.1
CREATED_DATE: 2026-06-10
LAST_UPDATED: 2026-06-10
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION
- BUILD_ROSTER_REP_STATUS_APP_ARTIFACT_VALIDATION_ROUTING
- NON_SOURCE_INVENTORY_APP_ARTIFACT_TARGET_REPORTING
- FUTURE_B016_APP_ARTIFACT_PR_VALIDATION_BOUNDARY

OWNS:
- SOURCE_ONLY_VALIDATION_ROUTING_CLARIFICATION_PURPOSE
- B016_APP_ARTIFACT_TARGET_CLASSIFICATION_RULES
- NON_SOURCE_INVENTORY_TARGET_REPORTING_RULES
- FUTURE_B016_APP_ARTIFACT_VALIDATION_REQUIREMENTS
- CONTROLLING_SOURCE_ROUTE_FALLBACK_RULES
- B017_WARNING_EVIDENCE_PRESERVATION_RULES
- NON_AUTHORIZATION_AND_SCOPE_BOUNDARY_RULES
- B016_POST_MERGE_VALIDATION_ROUTING_ACCEPTANCE_CHECK
- BUILD_018_FINAL_VALIDATION_ROUTING_INVARIANT

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- GOVERNANCE_TOOLING_IMPLEMENTATION
- SOURCE_INVENTORY_TOOLING
- ROUTE_IMPACT_TOOLING
- GOVERNANCE_HISTORY_REWRITE
- GLOBAL_WARNING_ACCEPTANCE
- IMPLEMENTATION_PLANNING
- IMPLEMENTATION_EXECUTION
- MERGE_APPROVAL
- APPLICATION_RUNTIME_BEHAVIOR
- LIFECYCLE_DOMAIN_BEHAVIOR
- IDENTITY_MAPPING_BEHAVIOR
- AUTHORIZATION_BEHAVIOR
- OPERATIONAL_TRUTH_BEHAVIOR
- SYNCHRONIZATION_TOPOLOGY
- COMPUTATIONAL_AUTHORITY
- FIRESTORE_SCHEMA
- PAYLOAD_DESIGN
- API_CONTRACTS
- AUTH_OR_ROUTE_GUARD_DESIGN
- DEPLOYMENT_OR_INTEGRATION_DESIGN
- CUSTOMER_DATA_HANDLING
- BUSINESS_LOGIC
- UI_COMPONENT_INSTRUCTIONS
- PACKAGE_OR_FRAMEWORK_DECISIONS
- EXECUTABLE_TEST_DESIGN

DEPENDS_ON:
- ZPE-BUILD-004
- ZPE-BUILD-014
- ZPE-BUILD-015
- ZPE-BUILD-016
- ZPE-BUILD-017
- ZPE-GIT-001
- ZPE-APP-001
- ZPE-APP-002
- ZPE-LIFECYCLE-001

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-014_FIRST_RUNTIME_BUILD_TARGET_SELECTION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-015_BUILD_ROSTER_REP_STATUS_IMPLEMENTATION_PLANNING_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-016_BUILD_ROSTER_REP_STATUS_EXECUTION_SCOPE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-017_B016_GOVERNANCE_HISTORY_WATCH_ACCEPTANCE_CONTRACT.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/app/ZPE-APP-001_APPLICATION_BOUNDARY_CONTRACT.md
- 10-domains/app/ZPE-APP-002_APPLICATION_RUNTIME_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- BUILD_ROSTER_REP_STATUS
- B016_VALIDATION_ROUTING
- APP_ARTIFACT_VALIDATION
- SOURCE_ONLY
- GOVERNANCE_VALIDATION
- REVIEW_EVIDENCE
- HUMAN_REVIEW_BOUNDARY
- RETRIEVAL_FIRST

---

SECTION_ID: SOURCE_ONLY_VALIDATION_ROUTING_CLARIFICATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION
- BUILD_ROSTER_REP_STATUS_APP_ARTIFACT_VALIDATION_ROUTING

STATEMENT:
ZPE-BUILD-018 clarifies how future B016-scoped app artifact pull requests validate and report non-doctrine app artifacts when target-level source-inventory validation is unavailable or inapplicable, and does not authorize implementation or approval.

GOALS:
- CLARIFY_B016_APP_ARTIFACT_VALIDATION_ROUTING
- DISTINGUISH_APP_ARTIFACTS_FROM_SOURCE_INVENTORY_TARGETS
- REQUIRE_EXPLICIT_REPORTING_OF_UNAVAILABLE_TARGET_LEVEL_VALIDATION
- PRESERVE_CHANGED_FILE_CONTAINMENT
- PRESERVE_READ_BACK_VERIFICATION
- PRESERVE_DIFF_WHITESPACE_VALIDATION
- PRESERVE_GENERATED_ARTIFACT_CLEANUP
- PRESERVE_CONTROLLING_SOURCE_GOVERNANCE_VALIDATION
- PRESERVE_B017_WARNING_EVIDENCE_LIMITS
- BLOCK_GOVERNANCE_BYPASS_FROM_TARGET_ROUTING_GAPS

NON_GOALS:
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION
- MODIFY_APP_SRC
- CREATE_RUNTIME_ARTIFACTS
- MODIFY_GOVERNANCE_TOOLING
- MODIFY_SOURCE_INVENTORY_TOOLING
- MODIFY_ROUTE_IMPACT_TOOLING
- WEAKEN_GOVERNANCE
- ACCEPT_WARNING_GATED_SURFACES_BEYOND_B017
- COMMIT_GENERATED_ARTIFACTS
- APPROVE_MERGE
- AUTO_APPROVE
- SELF_APPROVE
- ENABLE_AUTO_MERGE
- AUTO_MERGE
- EXPAND_B016_SCOPE

CORE_BOUNDARY:
This document is source-only. It defines validation-routing clarification and reporting rules for future B016-scoped app artifact PRs and does not modify governance tooling, source inventory tooling, route-impact tooling, or app runtime artifacts.

CORE_BOUNDARY:
This document does not authorize implementation planning, implementation execution, source promotion, merge, auto-approval, self-approval, auto-merge, enabling auto-merge, generated artifact commits, or scope expansion.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_018_IS_SOURCE_ONLY_VALIDATION_ROUTING_CLARIFICATION
APPLIES_TO:
- B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION
- GOVERNANCE_VALIDATION
- IMPLEMENTATION_CONTROL
STATEMENT: B018 clarifies validation routing and reporting only and does not authorize implementation planning, implementation execution, governance weakening, merge, auto-approval, self-approval, auto-merge, or scope expansion.
RATIONALE: Validation-routing ambiguity must be resolved without converting a reporting gap into implementation or promotion authority.
ENFORCEMENT: Stop if B018 is used as permission to bypass governance, edit app artifacts, approve merge, or expand B016 scope; B018 is not permission for those actions.

---

SECTION_ID: B016_APP_ARTIFACT_TARGET_CLASSIFICATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- BUILD_ROSTER_REP_STATUS_APP_ARTIFACT_VALIDATION_ROUTING
- NON_SOURCE_INVENTORY_APP_ARTIFACT_TARGET_REPORTING

APP_ARTIFACT_SCOPE:
Future B016-scoped app artifact PRs may contain only the app artifact paths and artifact classes authorized by ZPE-BUILD-016 and exact future human approval.

APP_ARTIFACT_SCOPE:
`app/src/roster-rep-status/boundary.ts` and similar app artifacts are non-doctrine app artifacts unless active source explicitly routes them as source-inventory targets; B018 does not promote them into source inventory.

APP_ARTIFACT_SCOPE:
App artifacts under `app/src/roster-rep-status/**` may represent lifecycle-owned roster/rep status boundary concepts only within B016's exact future path and artifact-class limits.

TARGET_CLASSIFICATION_RULE:
An app artifact path is not automatically a source-inventory target because it is committed, changed, validated, or located under a B016-approved app path class.

TARGET_CLASSIFICATION_RULE:
Target-level source-inventory validation applies only when current active source and repository tooling route the target as a source-inventory target.

TARGET_CLASSIFICATION_RULE:
If a future B016 app artifact target is unavailable or inapplicable for source-inventory route-impact validation, the future PR must report the target-level validation as unavailable or inapplicable rather than treating the gap as success.

RULE_TYPE: REQUIREMENT
RULE_ID: B016_APP_ARTIFACTS_NOT_AUTOMATIC_SOURCE_TARGETS
APPLIES_TO:
- FUTURE_B016_EXECUTION_PR_REVIEW_BOUNDARY
- GOVERNANCE_VALIDATION
- SOURCE_DISCOVERY
STATEMENT: B016-approved app artifacts are not automatic source-inventory targets unless active source explicitly routes them that way.
RATIONALE: B016 authorizes a future path and artifact-class boundary; it does not convert non-doctrine app artifacts into source documents or inventory targets by implication.
ENFORCEMENT: Report unavailable or inapplicable target-level source validation explicitly and validate through the controlling source route when app artifact target validation is unavailable.

---

SECTION_ID: NON_SOURCE_INVENTORY_TARGET_REPORTING_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NON_SOURCE_INVENTORY_APP_ARTIFACT_TARGET_REPORTING
- GOVERNANCE_VALIDATION

REPORTING_RULE:
A route-impact failure caused by targeting a non-source-inventory app artifact is a validation-routing gap or reporting condition.

REPORTING_RULE:
A route-impact failure caused by targeting a non-source-inventory app artifact is not permission to bypass governance.

REPORTING_RULE:
A route-impact failure caused by targeting a non-source-inventory app artifact is not permission to broaden validation scope into unrelated app paths, implementation files, package files, tests, schema, auth, deployment, integrations, customer data, business logic, or generated artifact commits.

REPORTING_RULE:
The future PR body must identify which target-level validation was unavailable or inapplicable, why the app artifact was not treated as a source-inventory target, and which controlling source route was used for governance validation instead.

RULE_TYPE: REQUIREMENT
RULE_ID: TARGET_ROUTING_GAP_MUST_BE_REPORTED_NOT_BYPASSED
APPLIES_TO:
- GOVERNANCE_VALIDATION
- PULL_REQUEST_REVIEW
- DRIFT_CONTROL
STATEMENT: A validation-routing gap caused by a non-source-inventory app artifact target must be reported and routed to controlling source validation, not bypassed or treated as governance success.
RATIONALE: Governance must fail closed when target classification is unavailable or inapplicable.
ENFORCEMENT: Stop if a future session uses target-level route-impact failure as permission to skip governance, omit reporting, or expand scope.

---

SECTION_ID: FUTURE_B016_APP_ARTIFACT_VALIDATION_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- FUTURE_B016_APP_ARTIFACT_PR_VALIDATION_BOUNDARY
- GOVERNANCE_VALIDATION

REQUIRED_VALIDATION_FOR_FUTURE_B016_APP_ARTIFACT_PR:
- verify repository, branch, current `origin/main`, and exact future approval scope
- read B014, B015, B016, B017, B018, ZPE-APP-001, ZPE-APP-002, and ZPE-LIFECYCLE-001
- preserve exact changed-file containment inside B016-approved path and artifact-class boundaries
- read changed app artifacts back before commit and PR creation
- run `git diff --check`
- clean generated artifacts before commit and PR creation
- run available source validation for any modified source documents
- run available source creation protocol verification when source documents are created or modified
- run available route verification when routing documents are modified
- run governance validation against the controlling B016, B017, B018, and build-readiness source route when app artifact target validation is unavailable or inapplicable
- explicitly report unavailable or inapplicable target-level validation

VALIDATION_RULE:
The controlling source route for future B016 app artifact validation includes B016 for execution-scope boundaries, B017 for the exact governance-history WATCH evidence boundary when applicable, and B018 for validation-routing clarification.

VALIDATION_RULE:
The future PR body must distinguish app artifact read-back verification from source-inventory target validation.

VALIDATION_RULE:
Validation success, clean diffs, app artifact read-back, governance evidence, generated evidence, local commits, CI success, PR creation, or AI completion are evidence only and do not approve implementation execution, source promotion, merge, auto-approval, self-approval, auto-merge, or scope expansion.

RULE_TYPE: REQUIREMENT
RULE_ID: FUTURE_B016_VALIDATION_USES_CONTROLLING_SOURCE_ROUTE_WHEN_APP_TARGET_UNAVAILABLE
APPLIES_TO:
- FUTURE_B016_EXECUTION_PR_REVIEW_BOUNDARY
- GOVERNANCE_VALIDATION
STATEMENT: Future B016 app artifact validation must use the controlling B016/B017/B018/build-readiness source route when target-level validation against a non-source-inventory app artifact is unavailable or inapplicable.
RATIONALE: Controlling source validation preserves governance discipline while making target-level validation limitations visible.
ENFORCEMENT: Stop if controlling source route validation is skipped, target-level validation unavailability is not reported, or validation evidence is treated as approval.

---

SECTION_ID: CONTROLLING_SOURCE_ROUTE_FALLBACK_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CONTROLLING_SOURCE_ROUTE_FALLBACK_RULES
- GOVERNANCE_VALIDATION

FALLBACK_ROUTE_RULE:
When future B016 app artifact target-level validation is unavailable or inapplicable, the validation route must fall back to the controlling source route rather than to unrelated implementation paths or broad app paths.

FALLBACK_ROUTE_RULE:
The controlling source route for the B016 app artifact validation boundary is the active build-readiness route that includes B016 for execution scope, B017 for exact governance-history WATCH evidence when applicable, B018 for validation-routing clarification, and the directly owning app and lifecycle boundary source required by B016.

FALLBACK_ROUTE_RULE:
Fallback validation must preserve target-level limitation reporting. It must not relabel the unavailable app artifact target validation as passed.

FALLBACK_ROUTE_RULE:
Fallback validation does not expand allowed changed files, allowed artifact classes, warning acceptance, implementation approval, generated artifact retention, or merge authority.

RULE_TYPE: REQUIREMENT
RULE_ID: FALLBACK_VALIDATION_ROUTE_STAYS_ON_CONTROLLING_SOURCE
APPLIES_TO:
- FUTURE_B016_APP_ARTIFACT_PR_VALIDATION_BOUNDARY
- GOVERNANCE_VALIDATION
STATEMENT: Future B016 app artifact validation fallback must stay on the controlling source route and must not broaden into unrelated app, implementation, or tooling surfaces.
RATIONALE: A missing target-level source-inventory route should produce clearer review evidence, not broader mutation or validation authority.
ENFORCEMENT: Stop if fallback validation is used to skip reporting, broaden scope, or treat non-source target validation as successful.

---

SECTION_ID: B017_WARNING_EVIDENCE_PRESERVATION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_HISTORY_REPORT_WATCH_REVIEW_EVIDENCE
- FUTURE_B016_EXECUTION_PR_REVIEW_BOUNDARY

PRESERVATION_RULE:
B017 remains the only active source that may accept `governance_history_report = WATCH` as review evidence for future B016 execution PRs.

PRESERVATION_RULE:
B018 does not accept, broaden, suppress, hide, or downgrade any warning-gated governance surface.

PRESERVATION_RULE:
B017 acceptance applies only under B017's exact conditions, only for future B016 execution PR review evidence, and only when no other warning-gated or blocking surface exists.

PRESERVATION_RULE:
For this source-only B018 scope, warning-gated governance surfaces are not accepted unless an active source explicitly accepts them for this exact source-only validation-routing clarification scope.

RULE_TYPE: INVARIANT
RULE_ID: BUILD_018_DOES_NOT_EXPAND_B017_WARNING_ACCEPTANCE
APPLIES_TO:
- B016_GOVERNANCE_HISTORY_WATCH_ACCEPTANCE
- GOVERNANCE_VALIDATION
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B018 preserves B017's exact warning-evidence limits and does not accept any warning-gated surface beyond B017's exact future B016 execution PR conditions.
RATIONALE: Validation-routing clarification must not weaken warning-gated governance.
ENFORCEMENT: Stop if any warning-gated surface is treated as accepted under B018 without active source acceptance for the exact scope.

---

SECTION_ID: NON_AUTHORIZATION_AND_SCOPE_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

NON_AUTHORIZATION_RULE:
B018 does not authorize implementation planning.

NON_AUTHORIZATION_RULE:
B018 does not authorize implementation execution.

NON_AUTHORIZATION_RULE:
B018 does not authorize runtime artifact creation, app artifact mutation, package changes, executable tests, schema, payload structures, APIs, auth, route guards, deployment, integrations, customer-data handling, business logic, UI component instructions, broad implementation plans, or runtime task sequences.

NON_AUTHORIZATION_RULE:
B018 does not authorize governance tooling changes, source inventory tooling changes, route-impact tooling changes, governance-history deletion, governance-history rewrite, generated artifact commits, warning suppression, warning broadening, or governance weakening.

NON_AUTHORIZATION_RULE:
B018 does not approve source promotion, merge, auto-approval, self-approval, auto-merge, enabling auto-merge, or scope expansion.

RULE_TYPE: INVARIANT
RULE_ID: VALIDATION_ROUTING_CLARIFICATION_NOT_EXECUTION_OR_PROMOTION_AUTHORITY
APPLIES_TO:
- B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION
- IMPLEMENTATION_CONTROL
- HUMAN_REVIEW_BOUNDARY
STATEMENT: B018 validation-routing clarification cannot be used as implementation authority, promotion authority, merge approval, governance-tooling authorization, or scope-expansion authority.
RATIONALE: Clarifying how to report unavailable target-level validation must not create new implementation or promotion permissions.
ENFORCEMENT: Stop before any action that treats B018 as approval rather than routing/reporting source.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- STOP_CONDITIONS
- ACCEPTANCE_CRITERIA_AND_FINAL_INVARIANT
- QUALITY_CONTROL

STOP_CONDITION:
Stop if future validation treats a non-source-inventory app artifact as a source-inventory target without active source routing.

STOP_CONDITION:
Stop if target-level validation unavailability or inapplicability is not reported.

STOP_CONDITION:
Stop if controlling B016/B017/B018/build-readiness source validation is skipped when app artifact target validation is unavailable.

STOP_CONDITION:
Stop if changed-file containment includes files outside B016-approved path and artifact-class boundaries.

STOP_CONDITION:
Stop if generated artifacts remain changed or staged without exact generated-artifact retention approval.

STOP_CONDITION:
Stop if any warning-gated surface is treated as accepted under B018 or outside B017's exact future B016 execution PR conditions.

STOP_CONDITION:
Stop if governance is blocked for any reason not accepted by active source for the exact scope.

STOP_CONDITION:
Stop if B018 is used to authorize implementation planning, implementation execution, app/src mutation, governance tooling changes, generated artifact commits, source promotion, merge, auto-approval, self-approval, auto-merge, enabling auto-merge, or scope expansion; B018 does not authorize those actions.

ACCEPTANCE_CRITERIA:
- The document states that it is source-only.
- The document states that it does not authorize implementation planning.
- The document states that it does not authorize implementation execution.
- The document states that it does not approve merge.
- The document states that it does not modify governance tooling.
- The document states that it does not weaken governance.
- The document clarifies that B016-approved app artifacts are not automatic source-inventory targets.
- The document clarifies that route-impact failure against a non-source-inventory app artifact is a validation-routing gap or reporting condition, not governance bypass.
- The document requires exact changed-file containment for future B016 app artifact PRs.
- The document requires app artifact read-back verification for future B016 app artifact PRs.
- The document requires `git diff --check` for future B016 app artifact PRs.
- The document requires generated artifact cleanup for future B016 app artifact PRs.
- The document requires controlling source route validation when app artifact target validation is unavailable or inapplicable.
- The document requires explicit reporting of unavailable or inapplicable target-level validation.
- The document preserves B017's exact `governance_history_report = WATCH` review-evidence limits.
- The document does not accept warning-gated surfaces beyond B017's exact future B016 execution PR scope.
- The document defines stop conditions.
- The document does not define tooling behavior, schema, payloads, APIs, auth, route guards, deployment, integrations, customer-data handling, business logic, UI components, implementation plans, or runtime tasks.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can validate B016-scoped app artifact PRs by reporting unavailable app-artifact target validation, preserving exact containment and artifact cleanup, routing governance through controlling source when target-level validation is unavailable, and avoiding any inference that a routing gap weakens governance or approves implementation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION
- GOVERNANCE_VALIDATION
- IMPLEMENTATION_CONTROL

RULE_TYPE: INVARIANT
RULE_ID: BUILD_018_REPORTS_TARGET_VALIDATION_GAPS_WITHOUT_WEAKENING_GOVERNANCE
APPLIES_TO:
- B016_POST_MERGE_VALIDATION_ROUTING_CLARIFICATION
- GOVERNANCE_VALIDATION
- PULL_REQUEST_REVIEW
STATEMENT: B018 requires non-source-inventory app artifact validation gaps to be explicitly reported and routed through controlling source validation without weakening governance or expanding B016 authority.
RATIONALE: Future B016 app artifact PRs need clear validation evidence even when target-level source-inventory validation is unavailable.
ENFORCEMENT: Treat unreported target-validation gaps, governance bypass, warning broadening, generated artifact commits, or scope expansion as blockers.
