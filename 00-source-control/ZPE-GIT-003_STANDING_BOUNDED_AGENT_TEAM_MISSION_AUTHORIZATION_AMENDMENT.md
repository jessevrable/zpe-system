DOC_ID: ZPE-GIT-003
DOC_TITLE: Standing Bounded Agent Team Mission Authorization Amendment
DOC_TYPE: CHANGE
STATUS: DRAFT
VERSION: 0.1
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
- DOT_INSTALLATION_OR_CONSUMER_IMPLEMENTATION
- AUTH_ARTIFACT_WRITE_AUTHORIZATION

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-002
- ZPE-004
- ZPE-GIT-001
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
Record the source-controlled adoption proposal for a persistent lead coordinating local Codex builders and an independent reviewer toward owner-approved larger outcomes. The full operating definitions are proposed in the existing accepting GIT-001 and PATCH-001 sections; this DRAFT CHANGE is traceability, not execution authority.

---

SECTION_ID: ADOPTION_AMENDMENT_MAP
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MISSION_AMENDMENT_MAP

AMENDS:
- ZPE-GIT-001 / CODEX_AI_AGENT_OPERATING_PROTOCOL
- ZPE-GIT-001 / CODEX_PRE_PR_HARD_STOP_RULES
- ZPE-GIT-001 / FAILURE_RECOVERY_RULES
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
- ZPE-GIT-001.CODEX_PRE_PR_HARD_STOP_RULES: unconditional inherited-warning/complexity publication stops
- ZPE-PATCH-001.DRY_RUN_FIRST_WORKFLOW, PATCH_REQUEST_LIFECYCLE and WRITE_APPROVAL_BOUNDARIES: unconditional per-request approval timing and renewed approval after correction
- AGENTS.md: corresponding small-scope and repair guidance

SCOPED_EFFECT:
Extend candidate-operation and patch-write approval to verified owner grants covering bounded routine work and repair. Permit draft review visibility for exact owner-frozen inherited findings only; preserve raw status and separate promotion.

MIGRATION_REQUIRED:
No product, runtime, schema, cloud, IAM, installation, bridge, consumer, or generated-report-schema migration is authorized.

VALIDATION_REQUIRED:
Validate formal source grammar, existing section identities, exact six-file containment, typed workflow fields/status, grant provenance and immutable scope, current accepting owner definitions, DRAFT context routing, literal diff, patch reconstruction/dry run, and required fresh governance/complexity evidence before source publication.

ACCEPTANCE_CRITERIA:
Complete ACCEPTANCE_CHECK and exact six-file source review; human acceptance of the proposed accepting-owner revisions is required before operation.

INTEGRATION_TARGET:
Human-reviewed acceptance must place the complete operating definitions in the ACTIVE accepting GIT-001 and PATCH-001 revisions. GIT-003 may remain DRAFT context and must not be added as an ACTIVE amendment or used as mandatory mission authority.

EXPIRATION_CONDITION:
Reevaluate the adoption candidate on relevant source/authority drift. Each later mission has its own owner-defined expiry, revocation, completion, and resource/retry boundaries; this proposal creates no standing unrestricted grant.

---

SECTION_ID: SOURCE_BLOCKER_CLAIM
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MISSION_ADOPTION_TRACE

SOURCE_BLOCKER_CLAIM:
- Requested build action: carry a separately owner-invoked approved build target through a persistent bounded lead/builder/reviewer mission, including necessary authorized repairs and candidate commit/push/draft review without renewed human approval for each routine step.
- Exact source file blocking it: ZPE-GIT-001 CODEX_PRE_PR_HARD_STOP_RULES; ZPE-PATCH-001 DRY_RUN_FIRST_WORKFLOW, PATCH_REQUEST_LIFECYCLE and WRITE_APPROVAL_BOUNDARIES; corresponding AGENTS.md instructions.
- Exact unresolved authority gap: no current clause applies a trusted immutable parent mission to future exact validated branch writes and bounded patch retries; inherited pre-PR warning/complexity stops lack an owner-frozen draft-review path.
- Why current source does not cover it: larger build tranches do not supersede these operating/write approval clauses. Evidence, credentials and agent identity cannot create a grant.
- Why the build cannot proceed with local/prototype/non-production containment: scratch proposals can proceed and ordinary separately approved build actions remain available, but containment alone cannot authorize the requested persistent branch-write, repair and draft-publication mode. This is a blocker to that requested operating mode, not a claim that the concurrent Auth artifact candidate requires new doctrine.
- Smallest possible source change needed: one scoped adoption CHANGE integrating definitions into existing GIT-001/PATCH-001 owners, with AGENTS and the two minimum routing indexes aligned. Later missions are approval data, not new source contracts.

IMPLEMENTATION_AFTER_SOURCE:
Separately approve any necessary minimal local mission-record/provenance and frozen-validation receipt consumer under the accepted source. This source-only proposal implements none of it.

CONCURRENT_WORK:
Current Auth artifact alignment remains prepared and NEEDS_JESSE; this adoption proposal does not approve its write, testing mutation, cloud actions, or exhausted IAM attempt.

---

SECTION_ID: ADOPTION_EFFECT_AND_RESERVED_DECISIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MISSION_ADOPTION_TRACE

ADOPTION_EFFECT:
One actual owner grant can cover a defined larger candidate outcome, narrow areas/classes, prerequisites, supported validated repairs, limits, candidate checkpoints, and draft review. Children receive exact slices. Scope expansion and approval remain owned by the human, not by the lead or progress record.

RESERVED_DECISIONS:
Source-policy adoption, merge/promotion, protected product/security/cloud/data/deployment actions, provenance controls, and validator/threshold changes retain their explicit owner decisions. This proposal does not authorize those reserved actions, activate DOT, or renew any earlier grant. Old exact-base and one-attempt limits are preserved.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- MISSION_ADOPTION_ACCEPTANCE

CHECKS:
- Exactly the six reviewed adoption files are proposed; unrelated source and Auth artifacts are unchanged.
- Accepting ACTIVE owner candidates contain the complete operational rules.
- Actual trusted approval provenance and immutable grant scope are separate from progress.
- Parent narrow areas/classes and exact child slices preserve scope.
- Fresh validated patch writes and bounded repairs do not enable unsupported operations.
- Relevant drift and remaining limits stop affected work; unrelated rebase requires prior grant permission.
- Draft inherited-finding comparison preserves identities, owners, metrics, raw BLOCKED, and separate merge.
- Typed workflow is PLANNED and does not claim a deployed DOT service.
- No installation, bridge/consumer implementation, mission activation, Auth write, IAM retry, or cloud action is authorized.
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
STATEMENT: This DRAFT CHANGE records the proposed adoption and cannot grant a mission, promote source, approve protected actions, or activate a consumer.
RATIONALE: Adoption context and operating authority must remain distinct.
ENFORCEMENT: Use only human-accepted ACTIVE operating owners and verified actual owner grants for execution; preserve reserved decisions.

---
