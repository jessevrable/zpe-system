DOC_ID: ZPE-GIT-001
DOC_TITLE: Repository Operating Workflow
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 1.2
CREATED_DATE: 2026-05-22
LAST_UPDATED: 2026-10-12
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- REPOSITORY_OPERATION_WORKFLOW
- GIT_OPERATIONAL_CONCEPTS
- SAFE_MUTATION_WORKFLOW
- BRANCH_AND_PR_DISCIPLINE
- AI_ASSISTED_REPOSITORY_OPERATION
- CODEX_PRE_PR_HARD_STOPS
- MOBILE_SAFE_REPOSITORY_OPERATION
- GOVERNANCE_BEFORE_PROMOTION
- FAILURE_RECOVERY_WORKFLOW

OWNS:
- REPOSITORY_OPERATION_PURPOSE
- REPOSITORY_OPERATION_CONCEPTS
- MAIN_BRANCH_TRUTH_MODEL
- SAFE_MUTATION_WORKFLOW
- AI_ASSISTED_MUTATION_RULES
- CODEX_AI_AGENT_OPERATING_PROTOCOL
- CODEX_PRE_PR_HARD_STOP_RULES
- GOVERNANCE_BEFORE_MERGE_RULES
- MOBILE_OPERATION_RULES
- FAILURE_RECOVERY_RULES
- REPOSITORY_CONFIDENCE_RULES
- FUTURE_AUTOMATION_DIRECTION

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_CHANGE_CLASSIFICATION
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_ARCHITECTURE_CONTRACTS
- PRODUCT_FEATURE_DEFINITIONS
- IMPLEMENTATION_PLANNING
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- IMPLEMENTATION_EXECUTION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2

RELATED_DOCS:
- 00-source-control/ZPE-GIT-003_STANDING_BOUNDED_AGENT_TEAM_MISSION_AUTHORIZATION_AMENDMENT.md
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-004_GOVERNANCE_PIPELINE_ORCHESTRATION_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GIT
- REPOSITORY_WORKFLOW
- SAFE_MUTATION
- BRANCH_DISCIPLINE
- PULL_REQUESTS
- PRE_PR_HARD_STOPS
- GOVERNANCE
- MOBILE_WORKFLOW
- AI_ASSISTED_DEVELOPMENT
- DRIFT_CONTROL

---

SECTION_ID: REPOSITORY_OPERATION_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- REPOSITORY_OPERATION_WORKFLOW
- SAFE_MUTATION_WORKFLOW

STATEMENT:
ZPE-GIT-001 defines the operational workflow for safely creating, modifying, reviewing, validating, and promoting repository source changes inside the Zimmerman Performance Engine source system.

GOALS:
- DEFINE_SAFE_REPOSITORY_OPERATION
- DEFINE_BRANCH_AND_PR_DISCIPLINE
- DEFINE_SAFE_AI_ASSISTED_MUTATION
- DEFINE_GOVERNANCE_BEFORE_PROMOTION
- DEFINE_MOBILE_SAFE_OPERATION
- REDUCE_OPERATOR_FEAR
- PREVENT_ACCIDENTAL_MAIN_BRANCH_MUTATION
- PREVENT_UNVALIDATED_SOURCE_PROMOTION
- SUPPORT_LONG_TERM_MULTI_PROJECT_REUSE

NON_GOALS:
- DEFINE_DOCUMENT_GRAMMAR
- DEFINE_SOURCE_STATUS_BEHAVIOR
- DEFINE_SOURCE_CHANGE_CLASSIFICATION
- DEFINE_DOMAIN_ARCHITECTURE
- DEFINE_PRODUCT_FEATURES
- DEFINE_IMPLEMENTATION_CODE

---

SECTION_ID: REPOSITORY_OPERATION_CONCEPTS
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- GIT_OPERATIONAL_CONCEPTS

REPOSITORY_DEF:
The repository is the durable source-of-truth container for architecture doctrine, contracts, registries, governance tooling, and future implementation-controlled source.

MAIN_BRANCH_DEF:
The `main` branch is the current official truth lane for approved repository source.

BRANCH_DEF:
A branch is an isolated mutation lane used to safely create or modify source without immediately affecting official truth.

COMMIT_DEF:
A commit is a durable checkpoint representing a bounded repository state.

PULL_REQUEST_DEF:
A pull request is a controlled review and promotion boundary between a mutation branch and `main`.

MERGE_DEF:
A merge promotes approved branch changes into official repository truth.

GOVERNANCE_CHECK_DEF:
A governance check is a validation step that evaluates repository safety, retrieval integrity, overlap risk, vocabulary stability, routing integrity, or mutation impact before promotion.

ROLLBACK_DEF:
Rollback is the controlled restoration of a prior known-safe repository state.

DOCTRINE:
Branches exist to make experimentation and controlled refinement safe.

DOCTRINE:
Commits reduce risk by preserving recoverable checkpoints.

DOCTRINE:
Pull requests exist to prevent accidental promotion into official truth.

---

SECTION_ID: MAIN_BRANCH_TRUTH_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- MAIN_BRANCH_TRUTH_MODEL
- SAFE_MUTATION_WORKFLOW

TRUTH_MODEL_RULE:
`main` represents the official repository truth lane.

TRUTH_MODEL_RULE:
New source creation and major source modification should occur on isolated branches before promotion.

TRUTH_MODEL_RULE:
Direct edits to `main` should be minimized unless the change is extremely small, low-risk, and operationally obvious.

TRUTH_MODEL_RULE:
A branch may contain provisional or in-progress work without affecting official truth until merged.

RULE_TYPE: INVARIANT
RULE_ID: MAIN_IS_OFFICIAL_TRUTH
APPLIES_TO:
- REPOSITORY_OPERATION
- SOURCE_CONTROL
STATEMENT: The `main` branch is the official repository truth lane.
RATIONALE: Stable truth boundaries reduce drift and accidental mutation.
ENFORCEMENT: Treat unmerged branches as provisional until promoted.

---

SECTION_ID: SAFE_MUTATION_WORKFLOW
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SAFE_MUTATION_WORKFLOW
- BRANCH_AND_PR_DISCIPLINE

STANDARD_MUTATION_SEQUENCE:
1. Refresh remote refs before branch-scoped mutation.
2. Confirm target repository, working tree state, current branch, and `origin/main`.
3. Compare `origin/main` to the latest known main SHA when one is supplied.
4. Read repository bootstrap and source-control doctrine.
5. Identify the requested work type.
6. Read owning source documents.
7. Create or use a dedicated mutation branch from verified current `origin/main` unless explicitly instructed otherwise.
8. Produce skeleton checkpoint when required.
9. Create or modify source.
10. Run required governance validation.
11. Open pull request.
12. Review routing, overlap, vocabulary, and mutation findings.
13. Merge only after governance state is acceptable and human review approves promotion.
14. Verify final repository state after merge.

DOCTRINE:
Mutation should occur in bounded, reviewable units.

DOCTRINE:
Large uncontrolled multi-scope edits increase drift risk.

DOCTRINE:
Governance validation is part of mutation completion, not optional cleanup.

RULE_TYPE: REQUIREMENT
RULE_ID: BRANCH_BEFORE_MAJOR_MUTATION
APPLIES_TO:
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Major source creation or source modification should occur on a dedicated branch before promotion into `main`.
RATIONALE: Branch isolation reduces accidental truth mutation.
ENFORCEMENT: Large direct-to-main edits should be treated as elevated-risk changes.

---

SECTION_ID: AI_ASSISTED_MUTATION_RULES
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- AI_ASSISTED_REPOSITORY_OPERATION
- SAFE_MUTATION_WORKFLOW

DOCTRINE:
AI systems may assist with source discovery, architecture reasoning, drafting, validation guidance, governance interpretation, and mutation planning.

DOCTRINE:
AI-generated source is provisional until reviewed and promoted through repository workflow.

DOCTRINE:
AI systems propose repository mutations; governance tooling validates repository integrity; human operators approve promotion.

DOCTRINE:
AI assistance does not replace repository doctrine.

RULE_TYPE: INVARIANT
RULE_ID: AI_PROPOSES_GOVERNANCE_VERIFIES_HUMAN_APPROVES
APPLIES_TO:
- AI_ASSISTED_REPOSITORY_OPERATION
- SOURCE_MUTATION
STATEMENT: AI systems propose changes, governance verifies repository safety, and human operators approve promotion.
RATIONALE: Stable authority boundaries reduce AI drift and accidental architecture mutation.
ENFORCEMENT: Do not treat AI output alone as approved truth.

---

SECTION_ID: CODEX_AI_AGENT_OPERATING_PROTOCOL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AI_ASSISTED_REPOSITORY_OPERATION
- SAFE_MUTATION_WORKFLOW
- BRANCH_AND_PR_DISCIPLINE

CODEX_BRANCH_WORK_SEQUENCE:
1. Run `git fetch origin` before branch-scoped work.
2. Verify working tree state.
3. Verify current branch.
4. Verify `origin/main`.
5. Compare `origin/main` to the latest known main SHA when supplied.
6. If local git cannot resolve the latest known main SHA, fetch before branch creation or mutation.
7. Branch from verified current `origin/main` unless the operator explicitly instructs a different base.
8. Keep edits bounded to the human-approved source route and target files, or the verified owner-granted mission boundaries defined below.
9. Read changed source back after editing.
10. Run required validation and treat results as review evidence only.
11. Open a pull request for human review.
12. After merge, verify the pull request merged state and capture the merge commit SHA as the new known main checkpoint.

CODEX_READ_ONLY_EXCEPTION:
Connector-only read-only inspection is allowed when no local branch work is being performed.

CODEX_READ_ONLY_EXCEPTION:
Connector-only inspection must be labeled as connector-only evidence and must not be represented as local branch verification.

CODEX_ALLOWED_SCOPE:
- read-only investigation
- source-routing review
- narrow source-document edits
- governance-tooling review
- validation
- pull request creation
- post-merge verification

CODEX_PROHIBITED_ACTIONS:
- auto-approve source changes
- auto-merge pull requests
- self-approve
- weaken governance
- delete or rewrite governance history
- convert readiness evidence into implementation work
- autonomously rewrite source outside the approved scope
- auto-fix governance findings without approved source scope

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_FETCH_FIRST_BEFORE_BRANCH_WORK
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- BRANCH_SCOPED_MUTATION
STATEMENT: Codex and AI agents must refresh remote refs, verify `origin/main`, verify working tree state, verify current branch, and compare any supplied latest known main SHA before branch creation or mutation.
RATIONALE: Branch-scoped AI work must start from current repository truth rather than stale local branch state.
ENFORCEMENT: If local git cannot resolve the latest known main SHA, fetch before proceeding with branch-scoped work.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_BRANCHES_FROM_VERIFIED_MAIN
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- BRANCH_AND_PR_DISCIPLINE
STATEMENT: For branch-scoped work, Codex must branch from verified current `origin/main` unless explicitly instructed otherwise.
RATIONALE: Mutation branches must begin from the official truth lane to avoid hidden drift.
ENFORCEMENT: Branches created from another base require explicit operator instruction or must be treated as elevated-risk.

RULE_TYPE: INVARIANT
RULE_ID: CODEX_WORKFLOW_SUCCESS_IS_EVIDENCE_ONLY
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- GOVERNANCE_VALIDATION
- PULL_REQUEST_REVIEW
STATEMENT: Workflow success, validation success, generated evidence, or AI completion does not approve source changes, implementation planning, implementation execution, or merge.
RATIONALE: Evidence and approval are separate authority boundaries.
ENFORCEMENT: Human review remains required before merge, and successful evidence must not be converted into implementation work.

RULE_TYPE: ANTI_PATTERN
RULE_ID: CODEX_AUTONOMOUS_PROMOTION_OR_IMPLEMENTATION_CONVERSION
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_PROMOTION
- IMPLEMENTATION_CONTROL
STATEMENT: Codex must not auto-approve, auto-merge, self-approve, weaken governance, delete or rewrite governance history, or convert readiness evidence into implementation work.
RATIONALE: AI-assisted repository operation must preserve governance authority and human promotion control.
ENFORCEMENT: Stop at bounded source work, validation evidence, PR creation, or post-merge verification unless a human explicitly approves a different source-controlled scope.

OWNER_GRANTED_TEAM_MISSION:
After human-reviewed adoption of this operating rule, an owner may authorize a bounded mission for a persistent lead and local builders/reviewer. That grant may cover the complete candidate outcome, necessary prerequisites, validation, bounded repair, branch commits, push, and a draft review pull request without a separate approval for each routine step. It confers only the actions, work types, path areas, artifact classes, and limits actually granted; implementation still requires current ACTIVE target authority and an explicit owner invocation for that defined target. A new source contract is not required for each mission.

IMMUTABLE_GRANT_FIELDS:
- mission identifier and revision
- preserved actual owner decision, decision reference, scope digest, and verified trusted approval channel or parent-grant chain
- repository, verified starting base, applicable ACTIVE owners, defined outcome, and work types
- narrow allowed path areas or exact paths, allowed artifact classes, permitted actions, and prerequisite boundary
- required validation, independent review, completion evidence, and review outputs
- retry, time, resource, and concurrency limits
- expiry, revocation, completion, relevant source/authority drift stops, and explicit refresh/rebase permission if any
- protected exclusions, any frozen inherited-warning baseline and allowed deltas, and progress/evidence location separate from the grant

GRANT_PROVENANCE:
A trusted owner decision must be verified through the approved authenticated decision channel or an already verified parent grant that permits delegation. Agent names, credentials, GitHub author login, copied text alone, and a lead-written approval flag do not establish approval. The lead may record evidence of the decision but cannot create or expand it. The immutable grant and its digest are separate from editable progress; changing progress does not amend authority. A changed grant needs a new verified owner decision.

PARENT_AND_CHILD_SCOPE:
A parent grant may approve narrow path areas and artifact classes, allowing necessary related files within those areas and classes without another request. The lead must identify exact child file/action slices, related owning source, and dependency boundaries before execution; children cannot enlarge the parent scope or alter the grant. Use isolated branches/worktrees and one writer per overlapping file slice. Independent review supplies evidence, never owner approval.

REPAIR_AND_RESUME:
Prerequisite fixes and failed validation or patch repairs may continue within the unchanged grant, current owning source, supported operations, and remaining limits. Read back and revalidate changed files before checkpointing. Preserve existing user work and evidence. Resume by verifying the grant, current repository state, remaining limits, and approval provenance. Relevant source or authority drift stops the affected slice. Unrelated main advancement may be refreshed or rebased only when the grant already permits it, with renewed containment, source, and validation checks. Existing exact-SHA, single-attempt, or narrower invocation limits remain binding and are never enlarged retroactively.

RESERVED_OWNER_DECISIONS:
Merge and source promotion require separate human decisions. Security/authentication/authorization behavior, schema, credentials, IAM/Firebase/cloud mutation, production data, deployment, or spending require their separately defined explicit owner invocation and current target source; this operating mode alone grants none of them. Standing authority, grant/provenance controls, governance thresholds, validator behavior, and this source-control policy require explicit owner invocation rather than team self-repair. An owner-approved normal merge may be assisted through the enforced repository route; automatic merge, force/admin bypass, and inferred approval remain prohibited.

ADOPTION_BOUNDARY:
These definitions operate only after owner-reviewed acceptance into the ACTIVE operating owner. ZPE-GIT-003 remains DRAFT adoption context and is not a mission grant or required operational authority. DOT installation, bridge capabilities, and mission grants require their own approved scope. No prior Auth, IAM, exact-base, or one-attempt permission is renewed by this adoption.

WORKFLOW_NODE:
WORKFLOW_ID: OWNER_GRANTED_BOUNDED_TEAM_MISSION
NODE_TYPE: WORKFLOW_NODE
GRAPH_STATUS: PLANNED
WORKFLOW_CRITICALITY: CRITICAL
CANONICAL_NAME: Owner-granted bounded team mission
PRIMARY_OWNER: HUMAN_REPOSITORY_OWNER
PARTICIPATING_SYSTEMS:
- PERSISTENT_MISSION_LEAD
- LOCAL_CODEX_BUILDERS
- INDEPENDENT_REVIEWER
DEPENDENCY_SYSTEMS:
- ACTIVE_REPOSITORY_OPERATING_SOURCE
- VERIFIED_OWNER_APPROVAL_CHANNEL
TRIGGER: Verified explicit owner grant after operating-policy adoption.
INPUTS:
- Immutable grant and current owning source
- Verified repository state and required baseline evidence
OUTPUTS:
- Reviewable candidate and validation/repair history
- Completion report or exact owner decision needed
AUTHORITY_BOUNDARY: Agents act only inside the verified grant; review evidence does not approve promotion, protected actions, or standing policy changes.
STATE_TRANSITIONS:
- PROPOSED -> OWNER_GRANTED -> RUNNING -> VALIDATING -> REVIEW_READY
- VALIDATING -> RUNNING only for in-scope repair within remaining limits
- RUNNING or VALIDATING -> NEEDS_OWNER when required authority or limits are missing
- Any live state -> REVOKED or EXPIRED when the grant requires stopping
VALIDATION_POINTS:
- Approval provenance and grant scope
- Current owning source, file containment, and remaining limits
- Exact dry-run/write/readback evidence where applicable
- Required fresh validation and independent review
DESCRIPTION: A persistent lead coordinates bounded local work to a candidate outcome; owner approval remains separate from progress and evidence.

RULE_TYPE: REQUIREMENT
RULE_ID: GIT_BOUNDED_MISSIONS_REQUIRE_VERIFIED_OWNER_SCOPE
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- AI_ASSISTED_REPOSITORY_OPERATION
STATEMENT: A team mission must have verified owner provenance, an immutable bounded grant, current target source, exact child slices, and enforceable remaining limits before delegated action.
RATIONALE: One approved outcome can include routine prerequisite repairs without transferring ownership of scope or approval to the team.
ENFORCEMENT: Stop affected work on missing provenance, relevant authority drift, scope expansion, exhausted limits, expiry, or revocation; report the concrete decision needed and continue only independent authorized slices.

---

SECTION_ID: CODEX_PRE_PR_HARD_STOP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CODEX_AI_AGENT_WORK
- CODEX_PRE_PR_HARD_STOPS
- BRANCH_AND_PR_DISCIPLINE
- GOVERNANCE_BEFORE_PROMOTION

DOCTRINE:
Codex pre-PR checks are hard stops, not cleanup preferences.

DOCTRINE:
Generated governance artifacts, changed-file containment, source complexity review, governance status, and final operator reporting must be resolved before Codex opens a pull request for source creation or major source modification. The owner-granted review-only inherited-finding path below is a narrow source-defined exception for draft visibility; it does not mark raw findings resolved or authorize merge.

DOCTRINE:
Workflow success, governance success, source complexity success, and clean changed-file containment are review evidence only and do not approve source changes, implementation planning, implementation execution, pull request merge, or source promotion.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_GENERATED_GOVERNANCE_ARTIFACTS_HARD_STOP
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- GOVERNANCE_VALIDATION
STATEMENT: Codex must not commit generated governance artifacts under `80-generated-inventory/` unless explicitly approved for the current source scope.
RATIONALE: Generated inventory artifacts are navigation and validation evidence, not source truth by default.
ENFORCEMENT: After validation, Codex must restore or remove generated artifacts with `git restore -- 80-generated-inventory` and `git clean -fd -- 80-generated-inventory` before commit unless the operator explicitly approves retaining those artifacts as artifact-scope evidence only; artifact retention does not approve source changes, source promotion, or merge. If generated files remain changed or staged outside approved scope, Codex must stop and report before committing or opening a pull request.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_CHANGED_FILE_CONTAINMENT_HARD_STOP
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- BRANCH_AND_PR_DISCIPLINE
- SOURCE_MUTATION
STATEMENT: Before commit and before pull request creation, Codex must list changed files and verify that all changed files are inside the approved source scope.
RATIONALE: Changed-file containment prevents adjacent source, generated artifact, tooling, or implementation drift from entering a PR accidentally.
ENFORCEMENT: If changed files include anything outside approved scope, Codex must stop and report the file list instead of committing or opening a pull request.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_SOURCE_COMPLEXITY_HARD_STOP
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- PULL_REQUEST_CREATION
STATEMENT: Before opening a source-creation or major source-modification pull request, Codex must run source complexity review.
RATIONALE: Source complexity review catches broad dependency surfaces, excessive relationship declarations, unclear boundaries, and expansion risk before review begins.
ENFORCEMENT: If the primary new or modified source appears as an actionable source-complexity surface, Codex may perform exactly one narrow self-correction pass limited to reducing top-level `DEPENDS_ON` and `RELATED_DOCS` to immediate required source, moving broad consumer relationships into body-level handoff notes, preserving non-goal boundaries, not splitting the document unless explicitly approved, not changing governance tooling, and not broadening scope. If actionable complexity remains after one narrow pass, Codex must stop and report instead of opening the pull request, except for the owner-granted review-only inherited-finding path below. A verified mission may authorize additional in-scope correction attempts within its stated retry limits; it does not permit stripping unrelated metadata, changing thresholds, or broadening source scope.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_METADATA_DEPENDENCIES_STAY_NARROW
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- SOURCE_DOCUMENT_CREATION
- SOURCE_DOCUMENT_MODIFICATION
- METADATA_GRAMMAR
STATEMENT: New source documents should keep top-level `DEPENDS_ON` and `RELATED_DOCS` narrow.
RATIONALE: Broad top-level dependency metadata creates noisy retrieval surfaces and can imply false authority relationships.
ENFORCEMENT: Top-level `DEPENDS_ON` should include only documents required to define authority, grammar, routing, owning domain, and immediate boundary source. Consumer domains should usually appear as body-level handoff notes unless required to establish the document's authority. Do not list every consumer domain as a top-level dependency.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_GOVERNANCE_STATUS_HARD_STOP
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- GOVERNANCE_VALIDATION
- PULL_REQUEST_CREATION
STATEMENT: Codex should run PR-style governance validation before opening a pull request when practical.
RATIONALE: PR-style governance validation gives reviewers repeatable evidence before source promotion review begins.
ENFORCEMENT: If governance is `BLOCKED` or warning-gated, Codex must stop and report unless current source doctrine explicitly treats the warning as acceptable for the approved scope or the verified owner-granted review-only inherited-finding path below is satisfied. Raw status remains unchanged. Workflow success and governance success remain evidence only, not approval.

RULE_TYPE: REQUIREMENT
RULE_ID: CODEX_FINAL_PRE_PR_REPORT_REQUIRED
APPLIES_TO:
- CODEX_AI_AGENT_WORK
- PULL_REQUEST_CREATION
STATEMENT: Before opening a pull request, Codex must report final changed files, generated artifact cleanup status, source complexity actionable surface count, governance aggregate status, warning-gated surfaces, and whether it is about to open the pull request.
RATIONALE: The operator needs a final containment and validation checkpoint before Codex crosses the PR boundary.
ENFORCEMENT: If Codex cannot produce the final pre-PR report, Codex must stop and report the missing evidence before opening the pull request.

OWNER_GRANTED_REVIEW_ONLY_INHERITED_FINDINGS:
A verified mission may permit commit, push, and opening/updating a DRAFT review pull request with inherited warning gates or actionable complexity only when all of these conditions hold:
- The actual owner grant freezes the approved-main source/tool/options/history baseline, inherited finding identities and statuses, affected owner sets, complexity signatures/metrics, and any narrowly allowed deltas before execution.
- Fresh main and candidate validation use the same approved validators, options, and relevant history window; evidence records actual base/head/file/tool hashes. Relevant baseline drift stops for owner review.
- Compare stable finding identity, affected owners, classification, status, and metrics rather than counts alone. Differences are only the explicitly owner-approved deltas; there is no new actionable finding, attributable regression, non-warning failure, failed stage, or mutation-test failure.
- Required source/route/authority checks, supported patch dry runs, file containment, generated-artifact cleanup, current work-type checks, and independent review pass.
- Preserve the raw aggregate BLOCKED state, unaccepted warnings, exit codes, complexity metrics, and missing-history/report limitations in the final pre-PR report and draft PR. Do not invent SAFE, accepted warnings, successful stages, or altered validator results.
- The permission covers draft review visibility only. Human acceptance, source promotion, normal merge, and enforced GitHub requirements remain separate.

VALIDATION_RECEIPT_BOUNDARY:
A validation receipt records grant revision/digest and decision reference, base/head and exact changed-file hashes, approved tool hashes, commands/options/history inputs, full finding identities/statuses/owner sets/metrics and deltas, exit codes/stage failures, containment/cleanup, and independent review. It is evidence, not an approval token. This source amendment does not implement or activate a BUILD-004/BUILD-005 consumer or change validator output/schema. Until a separately approved consumer exists, use existing reports and verified manual comparisons; do not claim automatic equivalence or gate success.

---

SECTION_ID: GOVERNANCE_BEFORE_MERGE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOVERNANCE_BEFORE_PROMOTION
- SAFE_MUTATION_WORKFLOW

MINIMUM_GOVERNANCE_EXPECTATIONS:
- inventory generation
- overlap review
- vocabulary review
- mutation impact review
- retrieval route review
- governance snapshot generation
- governance trend awareness

DOCTRINE:
Governance automation exists to reduce hidden repository drift.

DOCTRINE:
Governance checks should become increasingly automated over time.

RULE_TYPE: REQUIREMENT
RULE_ID: GOVERNANCE_BEFORE_PROMOTION
APPLIES_TO:
- SOURCE_PROMOTION
- PULL_REQUEST_REVIEW
STATEMENT: Governance validation should occur before major repository changes are merged into `main`.
RATIONALE: Validation before promotion reduces long-term architecture instability.
ENFORCEMENT: Unvalidated changes should be treated as provisional or elevated-risk.

---

SECTION_ID: MOBILE_OPERATION_RULES
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- MOBILE_SAFE_REPOSITORY_OPERATION
- SAFE_MUTATION_WORKFLOW

DOCTRINE:
Mobile operation is permitted when repository safety boundaries remain intact.

DOCTRINE:
Mobile devices should function primarily as command, review, planning, and promotion interfaces rather than unrestricted mutation environments.

DOCTRINE:
Working Copy, GitHub Mobile, browser-based repository tools, cloud agents, and future orchestration systems are permitted when repository governance rules are preserved.

DOCTRINE:
Convenience must not override governance discipline.

RULE_TYPE: ANTI_PATTERN
RULE_ID: MOBILE_CONVENIENCE_OVER_GOVERNANCE
APPLIES_TO:
- MOBILE_OPERATION
- SOURCE_MUTATION
STATEMENT: Bypassing branch discipline, governance checks, or repository review because a workflow is mobile-convenient is prohibited.
RATIONALE: Convenience-driven shortcuts create silent drift.
ENFORCEMENT: Mobile workflows must preserve the same promotion safety boundaries as desktop workflows.

---

SECTION_ID: FAILURE_RECOVERY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FAILURE_RECOVERY_WORKFLOW
- SAFE_MUTATION_WORKFLOW

FAILURE_RECOVERY_RULE:
Branches may be discarded without damaging official truth when work has not yet been merged.

FAILURE_RECOVERY_RULE:
Commits provide recoverable checkpoints.

FAILURE_RECOVERY_RULE:
Rollback is safer and more controlled than manual reconstruction.

FAILURE_RECOVERY_RULE:
Fear of mutation should be reduced through branch isolation, commits, governance validation, and recoverable history.

RULE_TYPE: INVARIANT
RULE_ID: REPOSITORY_HISTORY_IS_RECOVERABLE
APPLIES_TO:
- REPOSITORY_OPERATION
- FAILURE_RECOVERY_WORKFLOW
STATEMENT: Repository history is intentionally recoverable through commits, branches, pull requests, and rollback workflows.
RATIONALE: Recoverability enables safe iterative refinement.
ENFORCEMENT: Prefer controlled recovery workflows over panic-driven manual correction.

MISSION_RECOVERY_RULE:
Within a verified grant, the lead may resolve ordinary prerequisites and validation failures in the same mission, preserving user work, immutable approval, remaining limits, and repair evidence. Coordinate exclusive writers and recover through authorized branch checkpoints; do not destroy user work or rewrite shared history. If an affected slice needs new authority, report the exact proposed change and decision while continuing independent authorized slices rather than creating speculative permission documents.

---

SECTION_ID: REPOSITORY_CONFIDENCE_RULES
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- REPOSITORY_CONFIDENCE_RULES
- SAFE_MUTATION_WORKFLOW

DOCTRINE:
Repository confidence comes from repeatable workflow discipline, not perfect memory.

DOCTRINE:
The repository is designed to support iterative refinement rather than one-shot perfection.

DOCTRINE:
Governance exists to catch drift before drift becomes architecture damage.

DOCTRINE:
Operator confidence should increase through repetition, recoverability, and controlled promotion boundaries.

---

SECTION_ID: FUTURE_AUTOMATION_DIRECTION
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- FUTURE_AUTOMATION_DIRECTION
- AI_ASSISTED_REPOSITORY_OPERATION

DOCTRINE:
Future repository workflows may automate governance execution, issue-driven mutation planning, pull request generation, repository orchestration, and controlled AI-assisted build execution.

DOCTRINE:
Future automation must preserve repository truth boundaries, governance validation, and human approval authority; automation success must not be treated as approval.

DOCTRINE:
Automation exists to improve operational consistency and scalability, not to bypass repository governance.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SAFE_MUTATION_WORKFLOW
- REPOSITORY_OPERATION_WORKFLOW

RULE_TYPE: INVARIANT
RULE_ID: SAFE_MUTATION_BEFORE_PROMOTION
APPLIES_TO:
- REPOSITORY_OPERATION
- SOURCE_MUTATION
STATEMENT: Safe mutation workflow must occur before repository promotion into official truth.
RATIONALE: Stable repository evolution requires isolated mutation, governance validation, and controlled promotion.
ENFORCEMENT: Direct uncontrolled mutation into official truth should be treated as elevated-risk repository behavior.
