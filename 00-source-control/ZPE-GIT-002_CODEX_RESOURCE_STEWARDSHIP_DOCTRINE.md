DOC_ID: ZPE-GIT-002
DOC_TITLE: Codex Resource Stewardship Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 0.2
CREATED_DATE: 2026-06-14
LAST_UPDATED: 2026-10-12
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- CODEX_RESOURCE_STEWARDSHIP
- CODEX_USAGE_BOUNDARY
- AI_ASSISTED_REPOSITORY_OPERATION
- EXECUTION_RESOURCE_CONSERVATION
- DISCOVERY_VERSUS_EXECUTION_BOUNDARY

OWNS:
- CODEX_RESOURCE_STEWARDSHIP_PURPOSE
- CODEX_EXECUTION_RESOURCE_RULES
- DISCOVERY_BEFORE_CODEX_RULES
- EXPLORATORY_CODEX_BOUNDARY_RULES
- TARGET_OUTCOME_REQUIREMENTS
- CODEX_STEWARDSHIP_ACCEPTANCE_CHECK
- CODEX_STEWARDSHIP_FINAL_RULE

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_OR_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CONTROL
- SOURCE_CREATION_MECHANICS
- REPOSITORY_OPERATING_WORKFLOW
- BRANCH_AND_PR_DISCIPLINE
- BUILD_READINESS_OR_IMPLEMENTATION_GATING
- IMPLEMENTATION_PLANNING
- IMPLEMENTATION_EXECUTION
- RUNTIME_CODE
- APPLICATION_RUNTIME_BEHAVIOR
- FIRESTORE_SCHEMA_OR_COLLECTION_DESIGN
- DATABASE_SCHEMA
- DTO_PAYLOAD_OR_API_CONTRACTS
- AUTHENTICATION_AUTHORIZATION_OR_SECURITY_RULE_IMPLEMENTATION
- DEPLOYMENT
- PACKAGE_LOCKFILE_CONFIG_DEPENDENCY_CHANGES
- GENERATED_ARTIFACT_COMMITS
- AUTO_APPROVAL_AUTO_MERGE_OR_MERGE

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-003
- ZPE-004
- ZPE-REGISTRY-1
- ZPE-REGISTRY-5
- ZPE-GIT-001

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- CODEX
- RESOURCE_STEWARDSHIP
- AI_ASSISTED_REPOSITORY_OPERATION
- EXECUTION_RESOURCE
- DISCOVERY_BOUNDARY
- DRIFT_CONTROL

---

SECTION_ID: CODEX_RESOURCE_STEWARDSHIP_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- CODEX_RESOURCE_STEWARDSHIP
- EXECUTION_RESOURCE_CONSERVATION
- AI_ASSISTED_REPOSITORY_OPERATION

STATEMENT:
ZPE-GIT-002 defines how Zimmerman Performance Engine operators should conserve Codex usage by reserving Codex primarily for bounded repository execution where a clear source, validation, commit, or PR outcome is expected.

GOALS:
- DEFINE_CODEX_AS_FINITE_EXECUTION_RESOURCE
- REDUCE_UNBOUNDED_CODEX_DISCOVERY
- PRESERVE_CODEX_FOR_REPOSITORY_EXECUTION
- REQUIRE_CLEAR_REPOSITORY_OUTCOMES_BEFORE_CODEX_RUNS
- SEPARATE_DISCOVERY_WORK_FROM_EXECUTION_WORK
- PREVENT_RESOURCE_STEWARDSHIP_FROM_AUTHORIZING_IMPLEMENTATION

NON_GOALS:
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_SOURCE_CHANGE_CONTROL
- DEFINE_REPOSITORY_OPERATING_WORKFLOW
- DEFINE_BRANCH_OR_PR_DISCIPLINE
- AUTHORIZE_BUILD_PLANNING
- AUTHORIZE_IMPLEMENTATION_PLANNING
- AUTHORIZE_IMPLEMENTATION_EXECUTION
- AUTHORIZE_RUNTIME_CODE
- AUTHORIZE_SCHEMA_DESIGN
- AUTHORIZE_DEPENDENCY_CHANGES
- AUTHORIZE_SOURCE_APPROVAL_OR_MERGE

DOCTRINE:
Codex is a finite repository execution resource.

DOCTRINE:
Codex should be treated primarily as an execution engine, not a discovery engine.

---

SECTION_ID: CODEX_EXECUTION_RESOURCE_RULES
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- CODEX_USAGE_BOUNDARY
- EXECUTION_RESOURCE_CONSERVATION
- AI_ASSISTED_REPOSITORY_OPERATION

DOCTRINE:
Codex should primarily be used for bounded execution, multi-file edits, implementation when explicitly authorized by current source and the human operator, validation, testing, commit preparation, and PR work.

DOCTRINE:
Codex runs should be scoped around an expected repository outcome rather than open-ended conversation.

DOCTRINE:
Codex resource stewardship protects source quality by reducing unbounded repository exploration, unnecessary context consumption, and drift-prone task expansion.

DOCTRINE:
An explicit scoped owner task with a defined repository outcome may cover necessary route discovery, implementation, bounded repair, validation, independent review coordination, and PR preparation as one run. Do not split that outcome into repeated approval requests merely to conserve Codex use. Apply ACTIVE ZPE-GIT-001 for task authority and keep this stewardship advice from becoming an additional publication gate.

RULE_TYPE: RECOMMENDATION
RULE_ID: CODEX_PRIMARY_USE_IS_BOUNDED_EXECUTION
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- AI_ASSISTED_REPOSITORY_OPERATION
- SOURCE_WORK
STATEMENT: Codex should be reserved primarily for bounded repository execution where the expected change, validation, review output, commit, or PR result is identifiable before execution.
RATIONALE: Codex is most valuable when applied to constrained repository work with concrete outputs.
ENFORCEMENT: If the work request is mostly open-ended discovery, narrow the route or perform non-Codex analysis when practical. Do not halt a bounded, owner-approved task to move routine prerequisite discovery to another venue.

---

SECTION_ID: DISCOVERY_BEFORE_CODEX_RULES
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- DISCOVERY_VERSUS_EXECUTION_BOUNDARY
- CODEX_USAGE_BOUNDARY
- EXECUTION_RESOURCE_CONSERVATION

DOCTRINE:
Repository discovery, doctrine interpretation, authority tracing, routing analysis, and next-step determination should occur outside Codex whenever reasonably practical.

DOCTRINE:
Non-Codex analysis should identify the likely source route, target files, work type, and expected repository outcome before invoking Codex for execution.

DOCTRINE:
Codex should not be used as the default venue for broad doctrine research when the repository locations, routes, or decision target have not yet been narrowed.

RULE_TYPE: RECOMMENDATION
RULE_ID: DISCOVERY_BEFORE_CODEX_WHEN_PRACTICAL
APPLIES_TO:
- SOURCE_DISCOVERY
- SOURCE_ROUTING
- AI_ASSISTED_REPOSITORY_OPERATION
STATEMENT: Repository discovery, doctrine interpretation, authority tracing, routing analysis, and next-step determination should occur outside Codex whenever reasonably practical.
RATIONALE: Separating discovery from execution preserves Codex for bounded repository mutation and validation work.
ENFORCEMENT: If the controlling source route cannot be identified concisely, investigate it within an existing scoped task when allowed. Stop affected work for a genuine unresolved authority gap, not merely because discovery consumes Codex time.

---

SECTION_ID: EXPLORATORY_CODEX_BOUNDARY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLORATORY_CODEX_BOUNDARY_RULES
- CODEX_USAGE_BOUNDARY
- DISCOVERY_VERSUS_EXECUTION_BOUNDARY

EXPLORATORY_CODEX_RULE:
Exploratory Codex usage should be avoided unless the scope is narrow, the repository locations or route targets are explicitly identified, and the expected output is bounded.

EXPLORATORY_CODEX_RULE:
Exploratory Codex usage may be appropriate for narrow source inspection, limited route verification, targeted validation troubleshooting, or bounded PR review when repository paths or route targets are already known.

EXPLORATORY_CODEX_RULE:
Exploratory Codex usage must not silently expand into implementation planning, runtime implementation, schema design, dependency changes, generated artifact commits, approval, merge, auto-approval, or auto-merge.

RULE_TYPE: REQUIREMENT
RULE_ID: EXPLORATORY_CODEX_SCOPE_MUST_BE_BOUNDED
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_DISCOVERY
- SOURCE_WORK
STATEMENT: Exploratory Codex usage should be avoided unless the scope is narrow, the repository locations or route targets are explicitly identified, and the expected output is bounded.
RATIONALE: Narrow exploration can support repository work, but broad exploration consumes execution capacity and increases source-routing drift risk.
ENFORCEMENT: Narrow a genuinely open-ended request. Within a defined owner task, investigate and correct routine route or validation gaps inside its path/action limits.

---

SECTION_ID: TARGET_OUTCOME_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TARGET_OUTCOME_REQUIREMENTS
- CODEX_RESOURCE_STEWARDSHIP
- EXECUTION_RESOURCE_CONSERVATION

TARGET_OUTCOME_RULE:
Before a Codex run is initiated, the expected repository outcome should be clearly identifiable.

TARGET_OUTCOME_RULE:
Expected repository outcomes may include a bounded source edit, validation result, testing result, review finding set, commit, PR, route verification, or source-only governance summary.

TARGET_OUTCOME_RULE:
If the expected repository change cannot be described concisely, additional non-Codex analysis should occur before invoking Codex.

RULE_TYPE: RECOMMENDATION
RULE_ID: CODEX_RUNS_REQUIRE_CLEAR_EXPECTED_OUTCOME
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_WORK
- VALIDATION
- PR_WORK
STATEMENT: Before a Codex run is initiated, the expected repository outcome should be clearly identifiable.
RATIONALE: Clear expected outcomes make Codex work bounded, reviewable, and less likely to drift into unauthorized scope.
ENFORCEMENT: If no bounded outcome can be stated, clarify it. Once the owner task states the outcome and limits, ordinary prerequisites and fixes are part of that task unless separately reserved by owning source.

---

SECTION_ID: CODEX_RESOURCE_STEWARDSHIP_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CODEX_RESOURCE_STEWARDSHIP
- CODEX_USAGE_BOUNDARY
- AI_ASSISTED_REPOSITORY_OPERATION

AUTHORIZATION_BOUNDARY:
This doctrine governs Codex usage stewardship only.

AUTHORIZATION_BOUNDARY:
This document does not authorize implementation planning, implementation execution, runtime code, schema, app behavior, dependency changes, generated artifact commits, source approval, PR approval, merge, auto-approval, or auto-merge.

AUTHORIZATION_BOUNDARY:
Implementation, build-readiness, schema, runtime, dependency, generated-artifact, approval, and merge authority must continue to resolve through directly owning ACTIVE source and human review.

RULE_TYPE: INVARIANT
RULE_ID: CODEX_STEWARDSHIP_DOES_NOT_AUTHORIZE_IMPLEMENTATION_OR_APPROVAL
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_WORK
- BUILD_PLANNING
- IMPLEMENTATION_EXECUTION
- PULL_REQUEST_REVIEW
STATEMENT: Codex resource stewardship does not authorize implementation planning, implementation execution, runtime code, schema, app behavior, dependency changes, generated artifact commits, source approval, PR approval, merge, auto-approval, or auto-merge.
RATIONALE: Resource stewardship must not become a hidden implementation or approval gate.
ENFORCEMENT: Treat any attempt to use this document as implementation, approval, or merge authority as out of scope.

---

SECTION_ID: CODEX_STEWARDSHIP_ACCEPTANCE_CHECK
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- CODEX_STEWARDSHIP_ACCEPTANCE_CHECK
- CODEX_RESOURCE_STEWARDSHIP
- CODEX_USAGE_BOUNDARY

ACCEPTANCE_CHECK:
- The Codex run has a concise expected repository outcome.
- The work type is identified before execution when source, validation, commit, or PR work is requested.
- The likely repository paths or route targets are named when exploratory Codex work is requested.
- The expected output is bounded.
- Any implementation, schema, runtime, dependency, generated-artifact, approval, or merge scope has separate authority outside this document.
- Human review remains required for source promotion and merge.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_STEWARDSHIP_ACCEPTANCE_CHECK_REQUIRED
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_WORK
- VALIDATION
- PR_WORK
STATEMENT: A Codex run satisfies this stewardship doctrine only when its expected repository outcome, scope boundary, route or target files, and authorization limits are identifiable before execution.
RATIONALE: Acceptance criteria make resource stewardship inspectable without granting new implementation authority.
ENFORCEMENT: If the acceptance check cannot be satisfied, obtain the missing task scope or owning source. Do not treat this resource guideline as a second approval or independent CI hard stop for an otherwise authorized task.

---

SECTION_ID: CODEX_STEWARDSHIP_FINAL_RULE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- CODEX_STEWARDSHIP_FINAL_RULE
- CODEX_RESOURCE_STEWARDSHIP
- DRIFT_CONTROL

FINAL_RULE:
Codex should be invoked when the repository work is bounded enough to execute, validate, review, commit, or prepare for PR.

FINAL_RULE:
When the next repository action has no bounded owner-approved outcome, narrow it before execution. Once scoped, Codex may complete authorized prerequisites and review preparation inside the same task.

RULE_TYPE: INVARIANT
RULE_ID: CODEX_EXECUTION_REQUIRES_STEWARDSHIP_BOUNDARY
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- AI_ASSISTED_REPOSITORY_OPERATION
STATEMENT: Codex usage must remain bounded by clear repository outcomes, current source authority, and human review boundaries.
RATIONALE: Codex resource stewardship preserves repository quality, reduces drift, and protects approval boundaries.
ENFORCEMENT: Do not treat Codex completion, validation success, commit creation, PR creation, or workflow success as human approval or merge authority.
