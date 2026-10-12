DOC_ID: ZPE-PATCH-001
DOC_TITLE: Patch Request Grammar and Lifecycle Doctrine
DOC_TYPE: DOCTRINE
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-05-25
LAST_UPDATED: 2026-10-12
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PATCH_REQUEST_GRAMMAR
- PATCH_REQUEST_LIFECYCLE
- GOVERNED_MUTATION_REQUESTS
- SECTION_BOUNDED_MUTATION
- MANIFEST_DRIVEN_MUTATION
- PATCH_EXECUTION_APPROVAL_BOUNDARIES
- MUTATION_AUDIT_TRAIL
- DRY_RUN_FIRST_PATCH_WORKFLOW

OWNS:
- PATCH_REQUEST_PURPOSE
- PATCH_REQUEST_OBJECT_MODEL
- PATCH_MANIFEST_GRAMMAR
- PATCH_OPERATION_TYPES
- SECTION_REPLACEMENT_RULES
- METADATA_REPLACEMENT_RULES
- REPLACEMENT_FILE_RULES
- PATCH_REQUEST_LIFECYCLE_STATES
- DRY_RUN_SEMANTICS
- WRITE_APPROVAL_BOUNDARIES
- PATCH_REPORTING_REQUIREMENTS
- PATCH_AUDIT_TRAIL_REQUIREMENTS
- PATCH_FIXTURE_REQUIREMENTS
- PATCH_REQUEST_ANTI_PATTERNS

DOES_NOT_OWN:
- DOCUMENT_GRAMMAR
- SECTION_GRAMMAR
- SOURCE_STATUS_BEHAVIOR
- SOURCE_SUPERSESSION_BEHAVIOR
- SOURCE_REGISTRY_BEHAVIOR
- DOMAIN_ARCHITECTURE_CONTRACTS
- FIRESTORE_SCHEMA
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- AUTONOMOUS_SOURCE_REWRITING
- UNAPPROVED_AUTO_FIXING
- AUTO_MERGING
- APPLICATION_RUNTIME_MUTATION

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-GIT-001
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5

RELATED_DOCS:
- 00-source-control/ZPE-GIT-003_STANDING_BOUNDED_AGENT_TEAM_MISSION_AUTHORIZATION_AMENDMENT.md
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
- tools/zpe_section_patch.py
- tools/zpe_apply_patch_request.py
- tools/zpe_apply_patch_request_multi.py

SUPERSEDES:
- SAME_DOC_ID_VERSION_1.0

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- PATCH_REQUESTS
- GOVERNED_MUTATION
- SECTION_PATCHING
- MANIFEST_DRIVEN_MUTATION
- DRY_RUN_FIRST
- MUTATION_SAFETY
- AI_ALIGNMENT
- DRIFT_CONTROL

---

SECTION_ID: PATCH_REQUEST_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- PATCH_REQUEST_GRAMMAR
- GOVERNED_MUTATION_REQUESTS
- SECTION_BOUNDED_MUTATION

STATEMENT:
ZPE-PATCH-001 defines the source-control doctrine for governed patch requests: bounded, manifest-driven repository mutation proposals that replace unsafe full-document AI rewriting with deterministic, reviewable, auditable mutation execution.

GOALS:
- DEFINE_PATCH_REQUEST_GRAMMAR
- DEFINE_PATCH_REQUEST_LIFECYCLE
- DEFINE_DRY_RUN_FIRST_PATCH_WORKFLOW
- DEFINE_WRITE_APPROVAL_BOUNDARIES
- DEFINE_MANIFEST_DRIVEN_MUTATION_RULES
- DEFINE_SECTION_BOUNDED_MUTATION_RULES
- DEFINE_METADATA_HEADER_MUTATION_RULES
- DEFINE_PATCH_REPORTING_REQUIREMENTS
- DEFINE_PATCH_AUDIT_TRAIL_REQUIREMENTS
- REQUIRE_FIXTURE_FIRST_MUTATION_VALIDATION
- PREVENT_FULL_DOCUMENT_AI_REWRITE_DRIFT
- PREVENT_UNAPPROVED_AUTONOMOUS_SOURCE_MUTATION

NON_GOALS:
- DEFINE_GENERAL_DOCUMENT_GRAMMAR
- DEFINE_GENERAL_SECTION_GRAMMAR
- DEFINE_SOURCE_STATUS_BEHAVIOR
- DEFINE_SOURCE_SUPERSESSION_BEHAVIOR
- DEFINE_DOMAIN_ARCHITECTURE
- DEFINE_APPLICATION_RUNTIME_MUTATION
- DEFINE_FIRESTORE_SCHEMA
- DEFINE_FRONTEND_OR_BACKEND_CODE
- AUTHORIZE_AUTO_MERGE
- AUTHORIZE_UNAPPROVED_AUTO_FIXING

---

SECTION_ID: PATCH_REQUEST_CORE_DOCTRINE
SECTION_TYPE: DOCTRINE
SECTION_SCOPE:
- GOVERNED_MUTATION_REQUESTS
- AI_ALIGNMENT
- DRIFT_CONTROL

DOCTRINE:
Patch requests exist to let AI sessions propose bounded source changes without replacing entire source documents.

DOCTRINE:
A patch request is a mutation proposal, not approval to change official repository truth.

DOCTRINE:
A patch request must identify the target file, operation type, bounded target object, and replacement source explicitly.

DOCTRINE:
Patch execution must be deterministic enough that the same manifest and same repository state produce the same patch result.

DOCTRINE:
Patch execution must prefer dry-run verification before write execution.

DOCTRINE:
Governance automation may validate patch requests, produce reports, and prepare reviewable outputs. It must not autonomously approve source mutation or merge patch outputs. In-scope repair and validated branch writes may use the verified owner-granted mission path in WRITE_APPROVAL_BOUNDARIES; automation cannot create that authority.

DOCTRINE:
Successful patch application does not prove the architecture change is correct; it proves only that the bounded mutation request satisfied patch execution rules.

RULE_TYPE: INVARIANT
RULE_ID: PATCH_REQUEST_IS_MUTATION_PROPOSAL_NOT_APPROVAL
APPLIES_TO:
- PATCH_REQUESTS
- AI_ASSISTED_REPOSITORY_OPERATION
- SOURCE_MUTATION
STATEMENT: A governed patch request is a bounded mutation proposal and must not be treated as autonomous approval to change repository truth.
RATIONALE: Mutation safety requires separate proposal, verification, approval, and promotion boundaries.
ENFORCEMENT: Require explicit operator approval before write execution and repository promotion.

RULE_TYPE: INVARIANT
RULE_ID: PATCH_REQUESTS_MUST_NOT_ENABLE_FULL_DOCUMENT_AI_REWRITES
APPLIES_TO:
- PATCH_REQUESTS
- SOURCE_DOCUMENT_MODIFICATION
STATEMENT: Patch request workflows must not support unbounded full-document AI replacement.
RATIONALE: Full-document replacement creates overwrite risk, separator-boundary corruption risk, and hidden drift.
ENFORCEMENT: Reject patch request operations that do not name an approved bounded target object.

---

SECTION_ID: PATCH_REQUEST_OBJECT_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PATCH_REQUEST_OBJECT_MODEL
- MANIFEST_DRIVEN_MUTATION

REQUIRED_OBJECTS:
- PATCH_REQUEST_MANIFEST
- TARGET_FILE
- OPERATION
- REPLACEMENT_FILE
- PATCH_DIFF
- PATCH_REPORT
- VERIFICATION_RESULT
- AUDIT_TRAIL_ENTRY

OBJECT_RULE:
A PATCH_REQUEST_MANIFEST is the structured request object that declares the target file and operation list.

OBJECT_RULE:
A TARGET_FILE is the repo-relative Markdown source file proposed for bounded mutation.

OBJECT_RULE:
An OPERATION is one bounded mutation instruction inside a manifest.

OBJECT_RULE:
A REPLACEMENT_FILE is a separate repo-relative file containing replacement content for one operation.

OBJECT_RULE:
A PATCH_DIFF is the preview of changes produced by applying the manifest to the current target file state.

OBJECT_RULE:
A PATCH_REPORT is the generated validation output describing operation count, write mode, verification status, and failures.

OBJECT_RULE:
A VERIFICATION_RESULT is the deterministic evaluation of whether requested replacements are present after patch construction or write execution.

OBJECT_RULE:
An AUDIT_TRAIL_ENTRY records the durable history of a patch request, validation result, approval boundary, write execution, or rejection.

---

SECTION_ID: PATCH_MANIFEST_GRAMMAR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PATCH_MANIFEST_GRAMMAR
- MANIFEST_DRIVEN_MUTATION

REQUIRED_MANIFEST_FIELDS:
- request_id
- target_file
- operations

REQUIRED_OPERATION_FIELDS:
- operation_type
- replacement_file

CONDITIONAL_OPERATION_FIELDS:
- section_id when operation_type is section

MANIFEST_RULE:
A patch request manifest must be a JSON object.

MANIFEST_RULE:
The `request_id` value must be stable enough to identify the patch request across dry-run, approval, write, report, and audit surfaces.

MANIFEST_RULE:
The `target_file` value must be repo-relative.

MANIFEST_RULE:
The `target_file` value must not be absolute.

MANIFEST_RULE:
The `target_file` value must not contain `..` path traversal.

MANIFEST_RULE:
The `operations` value must be a non-empty array.

MANIFEST_RULE:
Each operation must be an object.

MANIFEST_RULE:
Each operation must declare an approved `operation_type`.

MANIFEST_RULE:
Each operation must declare one repo-relative `replacement_file`.

MANIFEST_RULE:
Patch request manifests must not rely on conversational context to infer targets, operation types, section identifiers, or replacement files.

RULE_TYPE: REQUIREMENT
RULE_ID: PATCH_MANIFEST_MUST_BE_EXPLICIT
APPLIES_TO:
- PATCH_REQUEST_MANIFESTS
- MANIFEST_DRIVEN_MUTATION
STATEMENT: Patch request manifests must explicitly declare target file, operation type, bounded target object, and replacement file without relying on conversational inference.
RATIONALE: Implicit patch targets create hidden mutation risk.
ENFORCEMENT: Reject incomplete or inference-dependent manifests.

---

SECTION_ID: PATCH_OPERATION_TYPES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PATCH_OPERATION_TYPES
- SECTION_BOUNDED_MUTATION
- METADATA_HEADER_MUTATION

APPROVED_OPERATION_TYPES:
- metadata_header
- section

OPERATION_TYPE_DEF:
metadata_header = Replace the metadata block from the beginning of a Markdown source document through the first metadata delimiter.

OPERATION_TYPE_DEF:
section = Replace exactly one SECTION_ID-bounded section in a Markdown source document.

OPERATION_RULE:
Full document replacement is not an approved operation type.

OPERATION_RULE:
Freeform search-and-replace is not an approved operation type.

OPERATION_RULE:
Line-number replacement is not an approved operation type because line numbers drift as documents change.

OPERATION_RULE:
Operation types must remain intentionally narrow until fixture-backed validation proves additional bounded mutation types are safe.

RULE_TYPE: INVARIANT
RULE_ID: PATCH_OPERATION_TYPES_ARE_ALLOWLISTED
APPLIES_TO:
- PATCH_REQUESTS
- PATCH_EXECUTION
STATEMENT: Patch execution may apply only allowlisted operation types defined by active patch request doctrine.
RATIONALE: Mutation surfaces should expand only through governed doctrine and fixture validation.
ENFORCEMENT: Reject unknown operation types.

---

SECTION_ID: SECTION_REPLACEMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SECTION_REPLACEMENT_RULES
- SECTION_BOUNDED_MUTATION

SECTION_REPLACEMENT_RULE:
A section operation must declare `section_id`.

SECTION_REPLACEMENT_RULE:
The target file must contain exactly one matching `SECTION_ID` for the requested section operation.

SECTION_REPLACEMENT_RULE:
A missing target `SECTION_ID` must fail the patch request.

SECTION_REPLACEMENT_RULE:
Duplicate matching `SECTION_ID` values in the target file must fail the patch request.

SECTION_REPLACEMENT_RULE:
Duplicate operations for the same `section_id` in one manifest must fail the patch request.

SECTION_REPLACEMENT_RULE:
The replacement file for a section operation must begin with the same `SECTION_ID` line declared by the operation.

SECTION_REPLACEMENT_RULE:
A replacement file whose first nonblank line declares the wrong `SECTION_ID` must fail the patch request.

SECTION_REPLACEMENT_RULE:
Section replacement must preserve all non-targeted sections unless an approved operation explicitly targets them.

RULE_TYPE: REQUIREMENT
RULE_ID: SECTION_PATCH_REQUIRES_EXACT_SECTION_ID_MATCH
APPLIES_TO:
- SECTION_PATCH_OPERATIONS
STATEMENT: A section patch operation must target exactly one existing SECTION_ID and the replacement must begin with the same SECTION_ID line.
RATIONALE: SECTION_ID identity is the mutation boundary that prevents wrong-section replacement.
ENFORCEMENT: Reject missing, duplicate, or mismatched SECTION_ID targets.

---

SECTION_ID: METADATA_REPLACEMENT_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- METADATA_REPLACEMENT_RULES
- METADATA_HEADER_MUTATION

METADATA_REPLACEMENT_RULE:
A metadata_header operation targets only the metadata block from the beginning of the document through the first metadata delimiter.

METADATA_REPLACEMENT_RULE:
Only one metadata_header operation is allowed in a single manifest.

METADATA_REPLACEMENT_RULE:
A metadata replacement file must contain exactly one metadata delimiter line.

METADATA_REPLACEMENT_RULE:
A metadata replacement file must not contain `SECTION_ID:`.

METADATA_REPLACEMENT_RULE:
Metadata replacement must not be used to replace section content.

METADATA_REPLACEMENT_RULE:
Metadata replacement must preserve source document grammar requirements unless the patch request is explicitly rejected or corrected before write execution.

RULE_TYPE: REQUIREMENT
RULE_ID: METADATA_PATCH_MUST_NOT_CONTAIN_SECTION_OBJECTS
APPLIES_TO:
- METADATA_PATCH_OPERATIONS
STATEMENT: Metadata replacement content must not contain SECTION_ID declarations.
RATIONALE: Metadata mutation and section mutation are separate bounded operations.
ENFORCEMENT: Reject metadata replacement files that contain section objects.

---

SECTION_ID: REPLACEMENT_FILE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REPLACEMENT_FILE_RULES
- MANIFEST_DRIVEN_MUTATION

REPLACEMENT_FILE_RULE:
Replacement content must live in a separate repo-relative file.

REPLACEMENT_FILE_RULE:
Replacement file paths must not be absolute.

REPLACEMENT_FILE_RULE:
Replacement file paths must not contain `..` path traversal.

REPLACEMENT_FILE_RULE:
Replacement files must be reviewed as source-adjacent mutation inputs, not invisible tool parameters.

REPLACEMENT_FILE_RULE:
Replacement files must contain the complete replacement object for the operation they serve.

REPLACEMENT_FILE_RULE:
Replacement files must not depend on AI memory, prompt context, hidden state, or unstated assumptions.

RULE_TYPE: REQUIREMENT
RULE_ID: PATCH_REPLACEMENT_SOURCE_MUST_BE_REVIEWABLE
APPLIES_TO:
- PATCH_REQUESTS
- REPLACEMENT_FILES
STATEMENT: Patch replacement content must be reviewable as an explicit file before write execution.
RATIONALE: Hidden replacement text recreates full-document AI mutation risk through another channel.
ENFORCEMENT: Reject patch requests whose replacement content is not stored in an explicit replacement file.

---

SECTION_ID: DRY_RUN_FIRST_WORKFLOW
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DRY_RUN_FIRST_PATCH_WORKFLOW
- DRY_RUN_SEMANTICS
- PATCH_EXECUTION_APPROVAL_BOUNDARIES

DRY_RUN_RULE:
Patch request execution must default to dry-run mode.

DRY_RUN_RULE:
Dry-run mode must not mutate the target source file.

DRY_RUN_RULE:
Dry-run mode may produce generated governance output, such as patch request reports, when that output is classified as generated inventory or governance telemetry rather than source truth.

DRY_RUN_RULE:
Dry-run output must include enough information for review before write execution.

DRY_RUN_RULE:
A patch request that fails dry-run validation must not proceed to write execution.

DRY_RUN_RULE:
Dry-run success does not approve write execution.

RULE_TYPE: REQUIREMENT
RULE_ID: DRY_RUN_REQUIRED_BEFORE_PATCH_WRITE
APPLIES_TO:
- PATCH_REQUESTS
- PATCH_EXECUTION
STATEMENT: Patch requests must pass fresh exact dry-run validation before write execution; ordinary per-request approval follows validation, while a previously verified owner mission may cover the validated write subject to WRITE_APPROVAL_BOUNDARIES.
RATIONALE: Dry-run-first workflow catches malformed manifests, wrong target boundaries, and replacement mismatches before source files are changed.
ENFORCEMENT: Do not execute write mode for unvalidated patch requests.

---

SECTION_ID: PATCH_REQUEST_LIFECYCLE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PATCH_REQUEST_LIFECYCLE
- PATCH_REQUEST_LIFECYCLE_STATES

APPROVED_LIFECYCLE_STATES:
- PROPOSED
- DRY_RUN_VALIDATED
- DRY_RUN_FAILED
- APPROVED_FOR_WRITE
- WRITE_PENDING
- WRITE_APPLIED
- POST_WRITE_VERIFIED
- POST_WRITE_VERIFICATION_FAILED
- WRITE_RESULT_UNKNOWN
- REJECTED
- SUPERSEDED

LIFECYCLE_STATE_DEF:
PROPOSED = Patch request manifest and replacement files have been created or drafted but not yet validated by dry run.

LIFECYCLE_STATE_DEF:
DRY_RUN_VALIDATED = Patch request has produced a successful dry-run result and reviewable diff/report.

LIFECYCLE_STATE_DEF:
DRY_RUN_FAILED = Patch request failed validation, target discovery, replacement validation, verification, or diff generation.

LIFECYCLE_STATE_DEF:
APPROVED_FOR_WRITE = A human operator has explicitly approved the exact dry-run-validated write, or the verified original scoped owner task covers that validated request and a recorded scope/limit check confirms coverage. Applying an existing task is not new approval by an agent.

LIFECYCLE_EVIDENCE_BOUNDARY:
`APPROVED_FOR_WRITE` is an authority state established by the responsible operator's verification of the original owner decision and exact scope. A CLI report of `APPROVAL_REFERENCE_ASSERTED` means only that a caller supplied a nonempty reference. It does not transition a request to `APPROVED_FOR_WRITE`, authenticate approval, or prove the task's full scope. Preserve `approval_provenance_verified_by_tool: false` when the tool did not verify provenance.

LIFECYCLE_STATE_DEF:
WRITE_APPLIED = The patch request was executed in write mode against the target file.

LIFECYCLE_STATE_DEF:
WRITE_PENDING = The validated write was recorded immediately before an attempted mutation; no file write or post-write verification is claimed yet.

LIFECYCLE_STATE_DEF:
POST_WRITE_VERIFIED = Written target file was read or verified after write execution and the applied replacement matched expectations.

LIFECYCLE_STATE_DEF:
POST_WRITE_VERIFICATION_FAILED = A write occurred but read-back or bounded verification did not pass; the changed target requires inspection and repair within actual owner scope.

LIFECYCLE_STATE_DEF:
WRITE_RESULT_UNKNOWN = The write or read-back raised an error, so the audit cannot determine whether the target was partly or fully changed; inspect the target before any retry.

LIFECYCLE_STATE_DEF:
REJECTED = Patch request was intentionally not applied or not promoted.

LIFECYCLE_STATE_DEF:
SUPERSEDED = Patch request was replaced by a newer patch request before or after execution.

LIFECYCLE_RULE:
Patch lifecycle state must not be inferred from file existence alone.

LIFECYCLE_RULE:
Patch lifecycle state must be determined from manifest status, dry-run result, approval record, write execution, verification report, or audit trail.

---

SECTION_ID: WRITE_APPROVAL_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- WRITE_APPROVAL_BOUNDARIES
- PATCH_EXECUTION_APPROVAL_BOUNDARIES
- GOVERNED_MUTATION_REQUESTS

WRITE_APPROVAL_RULE:
Write execution requires explicit operator approval after exact dry-run validation, or an actual scoped owner task verified under ACTIVE ZPE-GIT-001 that covers the validated write. Dry-run success alone never supplies approval.

WRITE_APPROVAL_RULE:
Governance automation must not treat dry-run success as approval to pass `--write`.

WRITE_APPROVAL_RULE:
A failed patch request must not be written. A verified owner task may cover corrections and repeated dry runs inside its unchanged path areas, artifact classes, supported operations, prerequisite boundary, and any stated retry/time/resource limits. Otherwise renewed explicit owner approval is required before the corrected write.

WRITE_APPROVAL_RULE:
Write execution does not approve merge into `main`.

WRITE_APPROVAL_RULE:
Write execution on a mutation branch remains provisional until repository promotion rules are satisfied.

WRITE_APPROVAL_RULE:
Patch execution approval and architecture approval are separate boundaries.

RULE_TYPE: INVARIANT
RULE_ID: PATCH_WRITE_REQUIRES_EXPLICIT_APPROVAL
APPLIES_TO:
- PATCH_EXECUTION
- GOVERNANCE_AUTOMATION
STATEMENT: Patch write execution requires explicit operator approval and must not be triggered solely by automated dry-run success.
RATIONALE: Write mode changes repository files and must remain inside human-approved mutation boundaries.
ENFORCEMENT: The responsible lead verifies actual owner approval and exact validated scope before write. A patch CLI's task reference and `--write` flag are required audit inputs, not proof of authenticated approval; automation cannot create, expand, or renew the owner task.

MISSION_WRITE_EVIDENCE:
Before each task-covered write, record the stable owner-task reference and original decision location, current base and owning source, exact target paths/operations, manifest and replacement hashes, successful fresh dry-run result/diff, and applicable remaining limits. Read back after write. Changed progress, agent identity, credentials, a GitHub login, or a CLI approval flag do not establish permission. Do not claim that a CLI can authenticate a caller-supplied reference.

MISSION_WRITE_LIMITS:
Task authority does not add unsupported patch operations, remove same-SECTION_ID replacement requirements, permit unbounded full-document rewriting, or authorize merge. Source-control self-policy, approval/provenance rules, task expansion, and validator/threshold changes require explicit owner invocation. Source creation and nonformal guidance use their existing routed mechanisms; they are not falsely represented as supported PATCH operations.

---

SECTION_ID: PATCH_REPORTING_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PATCH_REPORTING_REQUIREMENTS
- PATCH_AUDIT_TRAIL_REQUIREMENTS

PATCH_REPORT_REQUIRED_FIELDS:
- report_id
- status
- target_file
- operation_count
- write_applied
- verification_failures
- operations

PATCH_REPORT_RULE:
Patch request reports must identify whether write mode was applied.

PATCH_REPORT_RULE:
Patch request reports must list operation type, section target when applicable, and replacement file for each operation.

PATCH_REPORT_RULE:
Patch request reports must record verification failures explicitly.

PATCH_REPORT_RULE:
Patch request reports are generated governance artifacts unless promoted into source doctrine by an approved source change.

PATCH_REPORT_RULE:
Patch request reports must not be treated as architecture approval.

AUDIT_TRAIL_RULE:
Durable patch audit trails should record request id, target file, operation summary, dry-run result, approval boundary, write result, verification result, branch, commit, and promotion status when available.

AUDIT_TRAIL_RULE:
A failed patch request should remain diagnosable from its manifest, replacement files, report, or audit trail.

RULE_TYPE: REQUIREMENT
RULE_ID: PATCH_REPORTS_MUST_DISTINGUISH_VALIDATION_FROM_APPROVAL
APPLIES_TO:
- PATCH_REPORTS
- GOVERNANCE_REPORTING
STATEMENT: Patch reports must distinguish technical validation status from human approval or repository promotion status.
RATIONALE: Technical success does not equal architectural acceptance.
ENFORCEMENT: Do not use patch report success as merge approval.

---

SECTION_ID: PATCH_FIXTURE_REQUIREMENTS
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- PATCH_FIXTURE_REQUIREMENTS
- MUTATION_SAFETY

FIXTURE_REQUIRED_FOR:
- NEW_PATCH_OPERATION_TYPES
- PATCH_BOUNDARY_DETECTION_CHANGES
- PATCH_VERIFICATION_CHANGES
- PATCH_WRITE_EXECUTION_CHANGES
- PATCH_REPORT_SCHEMA_CHANGES
- PATCH_LIFECYCLE_AUTOMATION_CHANGES

MINIMUM_FIXTURE_SCENARIOS:
- metadata replacement succeeds
- single section replacement succeeds
- multi-section replacement succeeds
- metadata plus section replacement succeeds
- duplicate section operation fails
- missing section target fails
- malformed metadata replacement fails
- wrong replacement SECTION_ID fails
- write execution can be verified after write
- untouched section preservation is checked

FIXTURE_RULE:
New patch capabilities must be fixture-backed before being treated as governance-safe.

FIXTURE_RULE:
Failure fixtures are as important as success fixtures.

FIXTURE_RULE:
A patch tool that has not been validated against malformed input must not be treated as governance-safe for automated execution.

RULE_TYPE: REQUIREMENT
RULE_ID: PATCH_CAPABILITIES_REQUIRE_FAILURE_FIXTURES
APPLIES_TO:
- PATCH_TOOLING
- PATCH_REQUESTS
- GOVERNANCE_AUTOMATION
STATEMENT: Patch tooling capabilities must include failure fixtures before the capability is considered governance-safe.
RATIONALE: Mutation safety depends on proving unsafe inputs are rejected, not merely proving safe inputs pass.
ENFORCEMENT: Do not expand automation around unfixture-tested mutation behavior.

---

SECTION_ID: PATCH_REQUEST_ANTI_PATTERNS
SECTION_TYPE: ANTI_PATTERN
SECTION_SCOPE:
- PATCH_REQUEST_ANTI_PATTERNS
- DRIFT_CONTROL
- MUTATION_SAFETY

ANTI_PATTERN:
Using a patch request to replace an entire source document.

ANTI_PATTERN:
Using patch tooling to avoid reading owning source documents.

ANTI_PATTERN:
Treating a generated patch diff as architecture approval.

ANTI_PATTERN:
Treating dry-run success as write approval.

ANTI_PATTERN:
Treating write success as merge approval.

ANTI_PATTERN:
Correcting and applying a failed patch request without successful fresh dry-run validation and actual approval covering the corrected write, whether exact per-request approval or a verified unchanged owner mission.

ANTI_PATTERN:
Allowing AI to infer missing target files, section ids, operation types, or replacement files from conversation.

ANTI_PATTERN:
Expanding patch operation types without doctrine and failure fixtures.

ANTI_PATTERN:
Allowing generated reports to become hidden source truth.

RULE_TYPE: ANTI_PATTERN
RULE_ID: PATCH_TOOLING_AS_ARCHITECTURE_AUTHORITY
APPLIES_TO:
- PATCH_REQUESTS
- PATCH_EXECUTION
- AI_RESPONSES
STATEMENT: Treating patch tooling success as authority that the proposed architecture change is correct is prohibited.
RATIONALE: Patch tooling validates mutation mechanics, not source truth correctness.
ENFORCEMENT: Architecture approval must still route through owning source documents, governance review, and human promotion boundaries.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- PATCH_REQUEST_GRAMMAR
- PATCH_REQUEST_LIFECYCLE
- MUTATION_SAFETY

ACCEPTANCE_CRITERIA:
- The document defines patch requests as bounded mutation proposals.
- The document defines manifest grammar.
- The document defines allowed operation types.
- The document rejects full-document AI replacement.
- The document defines section replacement requirements.
- The document defines metadata replacement requirements.
- The document defines replacement file requirements.
- The document defines dry-run-first workflow.
- The document defines lifecycle states.
- The document separates dry-run success, write approval, and merge approval.
- The document defines report and audit requirements.
- The document requires fixture-backed patch capability expansion.
- The document names patch request anti-patterns.
- The document does not authorize unbounded source rewriting, unapproved repair/auto-fixing, or auto-merging; approved scoped-task repairs remain bounded by WRITE_APPROVAL_BOUNDARIES.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can distinguish patch proposal, dry-run validation, write approval, write execution, verification, audit, and repository promotion without relying on conversational assumptions.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- PATCH_REQUEST_GRAMMAR
- GOVERNED_MUTATION_REQUESTS
- AI_ALIGNMENT

RULE_TYPE: INVARIANT
RULE_ID: GOVERNED_PATCH_REQUESTS_REQUIRE_BOUNDED_TARGETS_AND_HUMAN_APPROVAL
APPLIES_TO:
- PATCH_REQUESTS
- PATCH_EXECUTION
- GOVERNANCE_AUTOMATION
- AI_ASSISTED_REPOSITORY_OPERATION
STATEMENT: Governed patch requests must use explicit bounded targets, deterministic validation, dry-run-first execution, and human-approved write and promotion boundaries.
RATIONALE: Mutation safety requires preventing unbounded AI overwrite, stale boundary corruption, hidden source drift, and autonomous truth mutation.
ENFORCEMENT: Reject patch workflows that bypass bounded target declaration, dry-run validation, explicit write approval, or repository promotion review.
