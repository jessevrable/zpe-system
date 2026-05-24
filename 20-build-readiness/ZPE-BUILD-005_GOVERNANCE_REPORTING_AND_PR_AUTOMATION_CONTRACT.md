DOC_ID: ZPE-BUILD-005
DOC_TITLE: Governance Reporting and PR Automation Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-05-24
LAST_UPDATED: 2026-05-24
LAST_APPROVED: 2026-05-24
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOVERNANCE_REPORTING
- PR_GOVERNANCE_SUMMARY
- CHANGED_FILE_AWARE_TARGETING
- GOVERNANCE_DASHBOARD_ARTIFACT
- GOVERNANCE_HISTORY_REPORTING
- NON_MUTATING_PR_AUTOMATION

OWNS:
- GOVERNANCE_REPORTING_PURPOSE
- PR_COMMENT_SUMMARY_CONTRACT
- CHANGED_FILE_TARGET_SELECTION_CONTRACT
- GOVERNANCE_DASHBOARD_CONTRACT
- GOVERNANCE_HISTORY_CONTRACT
- NON_MUTATION_BOUNDARY
- ACCEPTANCE_CRITERIA

DOES_NOT_OWN:
- INDIVIDUAL_GOVERNANCE_TOOL_LOGIC
- SOURCE_DOCUMENT_GRAMMAR
- SOURCE_CHANGE_CONTROL
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_ARCHITECTURE_CONTRACTS
- BRANCH_PROTECTION_POLICY
- AUTOMATIC_MERGE_POLICY
- AUTONOMOUS_SOURCE_REWRITE
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-GIT-001
- ZPE-REGISTRY-1
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-004

RELATED_DOCS:
- 00-source-control/ZPE-GIT-001_REPOSITORY_OPERATING_WORKFLOW.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md
- .github/workflows/governance-pipeline.yml
- tools/zpe_governance_pipeline.py

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GOVERNANCE_REPORTING
- PR_AUTOMATION
- CHANGED_FILE_TARGETING
- GOVERNANCE_DASHBOARD
- GOVERNANCE_HISTORY
- NON_MUTATING_AUTOMATION

---

SECTION_ID: GOVERNANCE_REPORTING_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- GOVERNANCE_REPORTING
- NON_MUTATING_PR_AUTOMATION

STATEMENT:
ZPE-BUILD-005 defines reporting and pull-request automation behavior that makes governance results easier to inspect, easier for AI sessions to consume, and easier for operators to trust without allowing automation to rewrite source.

DOCTRINE:
Governance reporting may summarize, comment, upload artifacts, select targets, and expose history.

DOCTRINE:
Governance reporting must not rewrite source documents, auto-fix findings, auto-merge pull requests, or modify repository truth.

---

SECTION_ID: PR_COMMENT_SUMMARY_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PR_GOVERNANCE_SUMMARY

SUMMARY_COMMENT_SHOULD_INCLUDE:
- aggregate governance status
- target or target set used for validation
- inventory entry count
- actionable overlap count
- actionable vocabulary count
- stale route review count
- source complexity review count
- mutation blast radius when available
- generated artifact pointers
- recommended next action

SUMMARY_COMMENT_RULE:
PR comments are allowed because they improve review ergonomics and do not mutate repository source.

SUMMARY_COMMENT_RULE:
PR comments must not claim approval beyond the generated governance status.

---

SECTION_ID: CHANGED_FILE_TARGET_SELECTION_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CHANGED_FILE_AWARE_TARGETING

TARGET_SELECTION_RULE:
When a PR changes one or more active source documents, governance reporting should prefer changed active source documents as route-impact, neighborhood, and mutation-plan targets.

TARGET_SELECTION_RULE:
When multiple active source documents change, reporting may select a primary target and list additional changed source paths.

TARGET_SELECTION_RULE:
When no active source document changes, reporting may use README.md or another stable repository anchor for global governance checks.

TARGET_SELECTION_RULE:
Target selection must be transparent in the PR summary and generated dashboard.

---

SECTION_ID: GOVERNANCE_DASHBOARD_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_DASHBOARD_ARTIFACT

DASHBOARD_ARTIFACT:
PATH: 80-generated-inventory/latest_governance_dashboard.md
PURPOSE: Provide a single human-readable governance summary for PR review, mobile review, and AI session handoff.

DASHBOARD_SHOULD_INCLUDE:
- aggregate status
- target context
- stage status summary
- artifact list
- governance counts
- risk notes
- next recommended action

DASHBOARD_RULE:
The dashboard is a generated review artifact and not doctrine.

---

SECTION_ID: GOVERNANCE_HISTORY_CONTRACT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_HISTORY_REPORTING

HISTORY_RULE:
Governance history may track repeated snapshot, trend, and dashboard outputs over time for observability.

HISTORY_RULE:
History is observability and must not become source truth.

HISTORY_RULE:
History should help operators detect governance regression, increased review surfaces, stale routing pressure, or source complexity growth.

---

SECTION_ID: NON_MUTATION_BOUNDARY
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- NON_MUTATING_PR_AUTOMATION

RULE_TYPE: INVARIANT
RULE_ID: GOVERNANCE_REPORTING_MUST_NOT_REWRITE_SOURCE
APPLIES_TO:
- PR_GOVERNANCE_SUMMARY
- GOVERNANCE_DASHBOARD_ARTIFACT
- GOVERNANCE_HISTORY_REPORTING
- CHANGED_FILE_AWARE_TARGETING
STATEMENT: Governance reporting automation must not rewrite source documents, auto-fix governance findings, auto-merge branches, or mutate official repository truth.
RATIONALE: Reporting improves safety; autonomous mutation would collapse review authority.
ENFORCEMENT: Keep PR automation limited to checks, comments, artifacts, and reporting unless a future ACTIVE source explicitly expands the boundary.

---

SECTION_ID: ACCEPTANCE_CRITERIA
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- GOVERNANCE_REPORTING

ACCEPTANCE_CRITERIA:
- PR governance summaries are available without reading every artifact manually.
- Changed active source documents are preferred as governance targets when detectable.
- A generated dashboard artifact summarizes governance state.
- History remains observability, not doctrine.
- Automation does not rewrite source, auto-fix findings, or auto-merge PRs.
- Reporting supports mobile review and future AI session handoff.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- GOVERNANCE_REPORTING

RULE_TYPE: INVARIANT
RULE_ID: REPORTING_IMPROVES_VISIBILITY_WITHOUT_AUTHORITY_TRANSFER
APPLIES_TO:
- GOVERNANCE_REPORTING
- PR_AUTOMATION
STATEMENT: Governance reporting may improve visibility and review discipline without transferring source-change authority away from human review and repository doctrine.
RATIONALE: The project needs better ergonomics without autonomous source mutation.
ENFORCEMENT: Keep reporting automation non-mutating and review-centered.
