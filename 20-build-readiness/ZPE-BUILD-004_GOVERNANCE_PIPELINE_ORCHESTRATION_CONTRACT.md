DOC_ID: ZPE-BUILD-004
DOC_TITLE: Governance Pipeline Orchestration Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.8
CREATED_DATE: 2026-05-23
LAST_UPDATED: 2026-06-11
LAST_APPROVED: 2026-05-23
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION
- GOVERNANCE_COMMAND_SEQUENCE
- GOVERNANCE_PIPELINE_INPUTS
- GOVERNANCE_PIPELINE_OUTPUTS
- GOVERNANCE_STATUS_SUMMARY

OWNS:
- GOVERNANCE_PIPELINE_PURPOSE
- GOVERNANCE_PIPELINE_BOUNDARY
- GOVERNANCE_PIPELINE_INPUT_CONTRACT
- GOVERNANCE_PIPELINE_EXECUTION_ORDER
- GOVERNANCE_PIPELINE_STAGE_EXTENSION_RULES
- GOVERNANCE_PIPELINE_FAILURE_BEHAVIOR
- GOVERNANCE_PIPELINE_OUTPUT_CONTRACT
- GOVERNANCE_PIPELINE_ACCEPTANCE_CRITERIA

DOES_NOT_OWN:
- INDIVIDUAL_GOVERNANCE_TOOL_LOGIC
- SOURCE_DOCUMENT_GRAMMAR
- SOURCE_CHANGE_CONTROL
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_ARCHITECTURE_CONTRACTS
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-GIT-001
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- tools/zpe_governance_pipeline.py
- tools/zpe_source_expansion_preflight.py
- tools/zpe_authority_boundary_scanner.py
- tools/zpe_review_lifecycle_scanner.py
- tools/zpe_retrieval_determinism_validator.py
  
SUPERSEDES:
- SAME_DOC_ID_VERSION_1.7

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GOVERNANCE_PIPELINE
- BUILD_READINESS
- SAFE_MUTATION
- DRIFT_CONTROL
- ORCHESTRATION
- RETRIEVAL_DETERMINISM
- REVIEW_LIFECYCLE

---

SECTION_ID: GOVERNANCE_PIPELINE_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION

STATEMENT:
ZPE-BUILD-004 defines the contract for a one-command governance pipeline that runs existing governance tools in a repeatable order before major source changes are promoted.

DOCTRINE:
The governance pipeline is an orchestration layer, not a replacement governance engine.

DOCTRINE:
The pipeline exists to reduce manual governance steps and prevent forgotten validation commands.

---

SECTION_ID: GOVERNANCE_PIPELINE_INPUT_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_INPUTS

REQUIRED_ARGUMENTS:
- --target
- --change-summary
- --change-type

OPTIONAL_ARGUMENTS:
- --history
- --fail-on-warning
- --skip-ai-packet

PLAN_AND_ENVIRONMENT_ARGUMENTS:
- --dry-run
- --report-first
- --repo-root
- --python

PLAN_AND_ENVIRONMENT_ARGUMENT_RULE:
`--dry-run` and `--report-first` may print the ordered governance pipeline plan without running downstream governance commands. They are non-mutating review aids and do not generate governance evidence, approve source changes, approve implementation planning, approve implementation execution, or approve merge.

PLAN_AND_ENVIRONMENT_ARGUMENT_RULE:
`--repo-root` and `--python` may control local execution context for the governance pipeline. They do not change source authority, generated artifact authority, governance stage membership, warning acceptance, implementation approval, source promotion approval, or merge approval.

DEFERRED_ARGUMENTS:
- --output-dir

DEFERRED_ARGUMENT_RULE:
`--output-dir` is not an active governance pipeline argument. Generated governance artifacts remain in the fixed `80-generated-inventory/` evidence lane until a future source-approved multi-tool implementation explicitly adds alternate output-directory support across the pipeline, reporting surfaces, artifact references, cleanup expectations, and operator guidance.

---

SECTION_ID: GOVERNANCE_PIPELINE_EXECUTION_ORDER
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_EXECUTION_ORDER

EXECUTION_ORDER:
1. validate repository root and required arguments
2. run source inventory generation
3. run source expansion preflight
4. run authority boundary scan for target and related automation surfaces
5. run overlap detection
6. run source complexity review
7. run complexity action packet generation
8. run vocabulary drift check
9. run review lifecycle scan for governance review override entries
10. run stale route reference scan
11. run route impact analysis for target
12. run route impact verification
13. run retrieval neighborhood generation for target
14. run retrieval determinism validation for target
15. run governance snapshot
16. run governance trend analysis
17. run governance history report generation
18. run mutation plan for target and change context
19. run AI governance packet generation unless explicitly skipped
20. run governance dashboard generation

---

SECTION_ID: GOVERNANCE_PIPELINE_STAGE_EXTENSION_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION
- GOVERNANCE_PIPELINE_EXECUTION_ORDER

RULE:
New default governance pipeline stages may be added only when they remain non-mutating, review-evidence-only, and bounded to repository governance.

RULE:
New default stages must produce inspectable output through generated artifacts, terminal summaries, or both.

RULE:
New default stages must preserve the human review boundary and must not alter source truth or complete source promotion.

RULE:
When the default execution order changes materially, this contract must be updated so source doctrine and tool behavior remain aligned.

---

SECTION_ID: GOVERNANCE_PIPELINE_OUTPUT_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_OUTPUTS

FINAL_SUMMARY_MUST_INCLUDE:
- target
- change summary
- change type
- stage results
- generated artifact paths
- aggregate governance status
- authority-boundary scan status when generated
- review lifecycle scan status when generated
- retrieval determinism validation status when generated

ALLOWED_AGGREGATE_STATUS_VALUES:
- SAFE
- WARNING
- BLOCKED

OUTPUT_AUTHORITY_LIMIT:
Generated pipeline artifacts and summaries are validation evidence only. They do not complete source promotion or supersede ACTIVE source doctrine.

OUTPUT_ARTIFACT_CONTAINMENT_RULE:
Generated pipeline artifacts are evidence only and must be restored or removed before commit unless explicit artifact-scope approval exists for the current source change. Artifact retention does not approve source changes, source promotion, implementation planning, implementation execution, or merge.

---

SECTION_ID: GOVERNANCE_PIPELINE_ACCEPTANCE_CRITERIA
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION
- GOVERNANCE_PIPELINE_OUTPUTS

ACCEPTANCE_CRITERIA:
- The pipeline runs source inventory before downstream source-dependent checks.
- The pipeline input contract identifies active required, optional, and plan/environment support arguments exposed by the current pipeline entrypoint.
- The pipeline input contract keeps `--output-dir` deferred until a future source-approved multi-tool implementation adds alternate output-directory behavior across affected surfaces.
- The pipeline runs source expansion preflight before source-routing and mutation-planning evidence is treated as complete.
- The pipeline runs authority boundary scanning before downstream overlap, vocabulary, route, and mutation-planning review.
- The pipeline runs review lifecycle scanning before governance review override evidence is treated as complete.
- The pipeline runs retrieval determinism validation after route impact, route verification, and retrieval neighborhood artifacts are generated.
- The pipeline produces inspectable generated artifacts for default governance stages.
- The pipeline preserves the human review boundary and does not alter source truth.
- The pipeline final summary includes generated artifact paths and aggregate governance status.

---

SECTION_ID: GOVERNANCE_PIPELINE_WARNING_ACCEPTANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION
- GOVERNANCE_PIPELINE_OUTPUTS
- GOVERNANCE_PIPELINE_FAILURE_BEHAVIOR

RULE_ID: PLACEHOLDER_SCAFFOLD_WARNING_ACCEPTANCE_PIPELINE_HARDENING_IS_EXACT_SCOPE_ONLY
RULE_TYPE: EXACT_SCOPE_REVIEW_EVIDENCE_ACCEPTANCE
APPLIES_TO:
- PR_103_EXACT_GOVERNANCE_PIPELINE_HARDENING_CASE
- governance_history_report=WATCH

STATEMENT:
The governance pipeline may disclose and accept governance_history_report=WATCH as review evidence only for the exact PR #103 governance-pipeline hardening case that adds narrow B011 placeholder scaffold warning acceptance behavior and fixture coverage under B004 ownership.

REQUIRED_MATCH:
- primary target is 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- change summary is PR governance validation for Accept narrow placeholder scaffold warning surface
- change type is PR_GOVERNANCE_VALIDATION
- changed files are limited to tools/zpe_governance_pipeline.py, tools/zpe_reporting_fixture_check.py, and optionally this B004 contract
- no app/ files are changed
- no generated governance artifacts are changed or committed
- no package files, lockfiles, framework files, source code, executable tests, schema, security/auth, route guards, dashboards, deployment config, production config, customer data, integrations, business logic, or implementation tasks are changed
- mutation-plan blocking surfaces are 0
- source complexity actionable surfaces are 0
- route verification is VERIFIED with 0 findings
- source expansion preflight is READY with 0 findings
- snapshot is SAFE
- trends are STABLE
- AI packet is SAFE
- overlap, vocabulary, and stale-route actionable findings are 0
- B011 placeholder scaffold acceptance regression coverage remains passing
- accepted warning surfaces are disclosed
- warning-gated surfaces are empty only for this exact clean case

AUTHORITY_LIMITS:
- This rule keeps governance_history_report=WATCH visible as accepted review evidence.
- This rule does not remove history WATCH detection.
- This rule does not disable --fail-on-warning.
- This rule does not suppress warnings broadly.
- This rule does not approve merge.
- This rule does not approve implementation.
- This rule does not authorize app files, app/src, package files, runtime code, source code, executable tests, schema, security/auth, dashboards, deployment, production config, customer data, integrations, business logic, generated artifacts, or broader app paths.

RULE_ID: B011_APP_README_HYGIENE_TOOLING_SUPPORT_WARNING_ACCEPTANCE_IS_EXACT_SCOPE_ONLY
RULE_TYPE: EXACT_SCOPE_REVIEW_EVIDENCE_ACCEPTANCE
APPLIES_TO:
- B011_APP_README_HYGIENE_TOOLING_SUPPORT_CASE
- governance_history_report=WATCH

STATEMENT:
The governance pipeline may disclose and accept governance_history_report=WATCH as review evidence only for the exact B011 app README hygiene tooling-support case that adds narrow B011 app README hygiene warning acceptance behavior and fixture coverage under B004 ownership.

REQUIRED_MATCH:
- primary target is 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- change summary is Add B011 app README hygiene governance acceptance
- change type is SOURCE_MODIFICATION
- changed files are limited to tools/zpe_governance_pipeline.py, tools/zpe_reporting_fixture_check.py, and this B004 contract
- no app/ files are changed
- no generated governance artifacts are changed or committed
- no package files, lockfiles, framework files, source code, executable tests, schema, security/auth, route guards, dashboards, deployment config, production config, customer data, integrations, business logic, or implementation tasks are changed
- mutation-plan blocking surfaces are 0
- source complexity actionable surfaces are 0
- route verification is VERIFIED with 0 findings
- source expansion preflight is READY with 0 findings
- snapshot is SAFE
- trends are STABLE
- AI packet is SAFE
- overlap, vocabulary, and stale-route actionable findings are 0
- B011 app README hygiene acceptance regression coverage remains passing
- accepted warning surfaces are disclosed
- warning-gated surfaces are empty only for this exact clean case

AUTHORITY_LIMITS:
- This rule keeps governance_history_report=WATCH visible as accepted review evidence.
- This rule does not remove history WATCH detection.
- This rule does not disable --fail-on-warning.
- This rule does not suppress warnings broadly.
- This rule does not approve merge.
- This rule does not approve implementation.
- This rule does not authorize app files, app/src, package files, runtime code, source code, executable tests, schema, security/auth, route guards, dashboards, deployment, production config, customer data, integrations, business logic, generated artifacts, or broader app paths.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION

RULE_TYPE: INVARIANT
RULE_ID: GOVERNANCE_PIPELINE_IS_PRE_PROMOTION_SAFETY_INFRASTRUCTURE
APPLIES_TO:
- GOVERNANCE_PIPELINE_ORCHESTRATION
- SOURCE_PROMOTION
STATEMENT: The governance pipeline is pre-promotion safety infrastructure for repeatable source validation.
RATIONALE: Safe repository growth requires repeatable validation before source promotion.
ENFORCEMENT: Major source changes should run the governance pipeline before source promotion once the pipeline tool exists.
