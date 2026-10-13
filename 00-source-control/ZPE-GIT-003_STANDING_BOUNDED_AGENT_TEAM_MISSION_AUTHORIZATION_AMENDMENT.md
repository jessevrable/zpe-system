DOC_ID: ZPE-GIT-003
DOC_TITLE: Standing Bounded Agent Team Mission Authorization Amendment
DOC_TYPE: CHANGE
STATUS: DRAFT
VERSION: 0.2
CREATED_DATE: 2026-10-12
LAST_UPDATED: 2026-10-12
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ONE_TIME_STANDING_MISSION_ADOPTION
- EXISTING_OPERATING_OWNER_INTEGRATION

OWNS:
- MISSION_ADOPTION_TRACE
- MISSION_AMENDMENT_MAP
- MISSION_ADOPTION_ACCEPTANCE

DOES_NOT_OWN:
- CURRENT_MISSION_AUTHORITY
- PRODUCT_FEATURE_AUTHORITY
- SECURITY_OR_CLOUD_AUTHORIZATION
- SOURCE_PROMOTION_OR_MERGE
- DOT_INSTALLATION_OR_PLATFORM_ACCESS
- GOVERNANCE_TOOL_IMPLEMENTATION_DETAILS
- AUTH_ARTIFACT_WRITE_AUTHORIZATION

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-002
- ZPE-004
- ZPE-GIT-001
- ZPE-GIT-002
- ZPE-PATCH-001

RELATED_DOCS:
- AGENTS.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- TEAM_MISSIONS
- OWNER_APPROVAL
- BOUNDED_REPAIR
- DRAFT_REVIEW
- ADOPTION_CONTEXT

---

SECTION_ID: ADOPTION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ONE_TIME_STANDING_MISSION_ADOPTION

PURPOSE:
Record the source-controlled adoption proposal for a lead coordinating local Codex builders and an independent reviewer toward explicitly scoped owner tasks. The operating definitions are proposed in existing GIT-001, GIT-002, and PATCH-001 sections, with routing guidance aligned. The same reviewed package includes bounded repository tooling, CI, packets, and tests. This DRAFT CHANGE records traceability, not execution authority.

---

SECTION_ID: ADOPTION_AMENDMENT_MAP
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MISSION_AMENDMENT_MAP

AMENDS:
- ZPE-GIT-001 / CODEX_AI_AGENT_OPERATING_PROTOCOL
- ZPE-GIT-001 / CODEX_PRE_PR_HARD_STOP_RULES
- ZPE-GIT-001 / FAILURE_RECOVERY_RULES
- ZPE-GIT-002 / CODEX_EXECUTION_RESOURCE_RULES, DISCOVERY_BEFORE_CODEX_RULES, TARGET_OUTCOME_REQUIREMENTS
- ZPE-PATCH-001 / PATCH_REQUEST_PURPOSE
- ZPE-PATCH-001 / PATCH_REQUEST_CORE_DOCTRINE
- ZPE-PATCH-001 / DRY_RUN_FIRST_WORKFLOW
- ZPE-PATCH-001 / PATCH_REQUEST_LIFECYCLE
- ZPE-PATCH-001 / WRITE_APPROVAL_BOUNDARIES
- ZPE-PATCH-001 / PATCH_REQUEST_ANTI_PATTERNS
- ZPE-PATCH-001 / ACCEPTANCE_CHECK
- AGENTS.md / Human Review Boundary, allowed/disallowed scope, Source Work Rules, Response Discipline, Persistent Team Missions
- ZPE-REGISTRY-1 / SOURCE_FAMILY_ROUTES
- ZPE-REGISTRY-2 / GLOBAL_MINIMUM_READING

OVERRIDE_TYPE: EXTEND

CONFLICTS_WITH:
- ZPE-GIT-001.CODEX_PRE_PR_HARD_STOP_RULES: warning-gated and complexity-score publication stops without a retained-safeguard defect
- ZPE-PATCH-001.DRY_RUN_FIRST_WORKFLOW, PATCH_REQUEST_LIFECYCLE and WRITE_APPROVAL_BOUNDARIES: unconditional per-request approval timing and renewed approval after correction
- AGENTS.md: corresponding small-scope and repair guidance

SCOPED_EFFECT:
Apply an explicit scoped owner task to bounded implementation, repair, validation, and PR preparation. Keep warning and complexity findings visible as diagnostics. Block actual source/authority drift, invalid structure, new actionable language/vocabulary violations, unsupported material claims found in independent review, stale review, and out-of-scope work. Preserve raw governance status and separate promotion.

MIGRATION_REQUIRED:
No product, runtime, schema, cloud, IAM, installation, bridge, credential, platform setting, or GitHub protection migration is authorized. The approved repository tooling/CI implementation remains provisional until this source policy receives separate human adoption.

VALIDATION_REQUIRED:
Validate every changed formal source, existing section identities, exact 18-path package containment, typed workflow fields/status, owner-task provenance boundary, current accepting owner definitions, DRAFT context routing, patch dry-run/write boundaries, retained-safeguard checks, independent head-tied review, and raw governance/complexity evidence before source publication.

ACCEPTANCE_CRITERIA:
Complete ACCEPTANCE_CHECK and exact 18-path source/tooling review; human acceptance of the proposed accepting-owner revisions is required before operation.

INTEGRATION_TARGET:
Human-reviewed acceptance must place the complete operating definitions in the ACTIVE accepting GIT-001 and PATCH-001 revisions. GIT-003 may remain DRAFT context and must not be added as an ACTIVE amendment or used as mandatory mission authority.

EXPIRATION_CONDITION:
Reevaluate the adoption candidate on relevant source/authority drift. Each later task has its own owner-defined scope and any stated expiry, revocation, resource, or retry boundaries; this proposal creates no standing unrestricted grant.

---

SECTION_ID: SOURCE_BLOCKER_CLAIM
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MISSION_ADOPTION_TRACE

SOURCE_BLOCKER_CLAIM:
- Requested action: carry an explicitly scoped owner task through lead/builder/reviewer implementation, authorized repair, validation, candidate commit/push, and draft review without renewed repository-level approval for each routine step.
- Exact source file blocking it: ZPE-GIT-001 CODEX_PRE_PR_HARD_STOP_RULES; ZPE-PATCH-001 DRY_RUN_FIRST_WORKFLOW, PATCH_REQUEST_LIFECYCLE and WRITE_APPROVAL_BOUNDARIES; corresponding AGENTS.md instructions.
- Exact unresolved authority gap: no current clause lets one explicit scoped owner task cover validated branch writes and bounded patch retries while treating inherited warnings and complexity scores as diagnostics. Existing pre-PR clauses also lack a head-tied independent-review requirement for material claims.
- Why current source does not cover it: larger build tranches do not supersede these operating/write approval clauses. Evidence, credentials and agent identity cannot create owner approval.
- Why the work cannot proceed with local/prototype/non-production containment: scratch proposals can proceed and ordinary separately approved actions remain available, but containment alone cannot authorize the requested branch-write, repair and draft-publication mode. This is a blocker to that operating mode, not a claim that the separate Auth artifact candidate requires new doctrine.
- Smallest possible source change needed: integrate this scoped CHANGE into existing GIT-001/GIT-002/PATCH-001 owners, align AGENTS and two minimum routing indexes, and implement the bounded repository tooling/CI/packet/test consumer in the same reviewable package. Later tasks are approval records, not new source contracts.

IMPLEMENTATION_IN_THIS_PACKAGE:
The separately owner-approved 18-path package includes four PATCH entrypoints, one technical eligibility tool, two review packets, three workflows, and one test file. Their provisional implementation cannot authenticate caller-supplied owner/reviewer references, turn raw governance `SAFE`, approve this policy's adoption, or grant merge authority.

CONCURRENT_WORK:
Current Auth artifact alignment remains prepared and NEEDS_JESSE; this adoption proposal does not approve its write, testing mutation, cloud actions, or exhausted IAM attempt.

---

SECTION_ID: ADOPTION_EFFECT_AND_RESERVED_DECISIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MISSION_ADOPTION_TRACE

ADOPTION_EFFECT:
One actual scoped owner task can cover a defined candidate outcome, narrow areas/classes, prerequisites, supported validated repairs, limits, candidate checkpoints, and draft review. Children receive exact slices. Scope expansion and approval remain owned by the human, not by the lead or progress record.

RESERVED_DECISIONS:
Source-policy adoption, merge/promotion, protected product/security/cloud/data/deployment actions, provenance controls, and validator/threshold changes retain their explicit owner decisions. This proposal does not authorize those reserved actions, activate DOT, or renew any earlier task. Old exact-base and one-attempt limits are preserved.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- MISSION_ADOPTION_ACCEPTANCE

CHECKS:
- Exactly the owner-approved 18 repository paths are proposed; unrelated source, Auth artifacts, platform settings, and GitHub protections are unchanged.
- Accepting ACTIVE owner candidates contain the complete operational rules.
- Actual owner-task provenance and scope are separate from editable progress; CI does not authenticate a reference.
- Parent narrow areas/classes and exact child slices preserve scope.
- Fresh validated patch writes and bounded repairs do not enable unsupported operations.
- Relevant drift and remaining limits stop affected work; unrelated rebase requires prior grant permission.
- Warning comparison preserves identities, owners, metrics, raw BLOCKED, and separate merge; complexity and overlap findings are diagnostic until an actual retained-safeguard defect is established.
- Every changed formal source is structurally validated; new actionable language/vocabulary violations block.
- Independent read-only review cites owning source for material claims and is tied to the exact candidate head.
- Typed workflow is PLANNED and does not claim a deployed DOT service.
- No installation, bridge, task activation, Auth write, IAM retry, cloud action, merge, or source-policy self-adoption is authorized.
- Human acceptance and normal repository promotion remain separate from successful evidence.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- MISSION_ADOPTION_TRACE

RULE_TYPE: INVARIANT
RULE_ID: GIT003_DRAFT_ADOPTION_RECORD_IS_NOT_A_GRANT
APPLIES_TO:
- TEAM_MISSION_ADOPTION
STATEMENT: This DRAFT CHANGE records the proposed adoption and cannot grant a task, promote source, approve protected actions, or self-activate the provisional tooling consumer.
RATIONALE: Adoption context and operating authority must remain distinct.
ENFORCEMENT: Use only human-accepted ACTIVE operating owners and the verified actual scoped owner task for execution; preserve reserved decisions.

---
