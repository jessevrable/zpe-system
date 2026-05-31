DOC_ID: ZPE-BUILD-004
DOC_TITLE: Governance Pipeline Orchestration Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.3
CREATED_DATE: 2026-05-23
LAST_UPDATED: 2026-05-31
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
  
SUPERSEDES:
- SAME_DOC_ID_VERSION_1.2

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
- --output-dir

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
9. run stale route reference scan
10. run route impact analysis for target
11. run route impact verification
12. run retrieval neighborhood generation for target
13. run governance snapshot
14. run governance trend analysis
15. run governance history report generation
16. run mutation plan for target and change context
17. run AI governance packet generation unless explicitly skipped
18. run governance dashboard generation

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
New default stages must not approve source changes, rewrite source documents, merge branches, auto-fix findings, or replace human review.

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

ALLOWED_AGGREGATE_STATUS_VALUES:
- SAFE
- WARNING
- BLOCKED

OUTPUT_AUTHORITY_LIMIT:
Generated pipeline artifacts and summaries are validation evidence only. They do not approve source changes, authorize merge, or supersede ACTIVE source doctrine.

---

SECTION_ID: GOVERNANCE_PIPELINE_ACCEPTANCE_CRITERIA
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION
- GOVERNANCE_PIPELINE_OUTPUTS

ACCEPTANCE_CRITERIA:
- The pipeline runs source inventory before downstream source-dependent checks.
- The pipeline runs source expansion preflight before source-routing and mutation-planning evidence is treated as complete.
- The pipeline runs authority boundary scanning before downstream overlap, vocabulary, route, and mutation-planning review.
- The pipeline produces inspectable generated artifacts for default governance stages.
- The pipeline does not approve source changes, rewrite source documents, merge branches, auto-fix findings, or replace human review.
- The pipeline final summary includes generated artifact paths and aggregate governance status.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOVERNANCE_PIPELINE_ORCHESTRATION

RULE_TYPE: INVARIANT
RULE_ID: GOVERNANCE_PIPELINE_IS_PRE_MERGE_SAFETY_INFRASTRUCTURE
APPLIES_TO:
- GOVERNANCE_PIPELINE_ORCHESTRATION
- SOURCE_PROMOTION
STATEMENT: The governance pipeline is pre-merge safety infrastructure for repeatable source validation.
RATIONALE: Safe repository growth requires repeatable validation before source promotion.
ENFORCEMENT: Major source changes should run the governance pipeline before merge once the pipeline tool exists.