DOC_ID: ZPE-BUILD-084
DOC_TITLE: Agency Setup Reliable Setup and No-History Deletion Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.5
CREATED_DATE: 2026-10-19
LAST_UPDATED: 2026-11-05
LAST_APPROVED: 2026-10-20
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_SETUP_COMPLETE_CREATE_AND_RELIABLE_EDIT
- AGENCY_SETUP_WORKSPACE_USABILITY
- AGENCY_SETUP_SAFE_DEACTIVATION
- NO_HISTORY_ZPE_USER_AND_EXCLUSIVE_REP_DELETION
- ACTIVITY_AND_SESSION_DELETION_FENCE

OWNS:
- B084_SCOPED_AMENDMENT_CONTROL
- B084_COMPLETE_CREATE_AND_REPLAY_BOUNDARY
- B084_RELIABLE_EDIT_AND_RECOVERY_BOUNDARY
- B084_WORKSPACE_AND_ACCESSIBILITY_BOUNDARY
- B084_SAFE_DEACTIVATION_BOUNDARY
- B084_NO_HISTORY_DELETE_ELIGIBILITY_AND_AUTHORITY
- B084_DELETE_ATOMICITY_AND_CONCURRENCY
- B084_IDENTITY_REUSE_AND_SESSION_BOUNDARY
- ACCEPTANCE_CHECK
- B084_REVIEW_AND_EXECUTION_BOUNDARY

DOES_NOT_OWN:
- GENERAL_USER_OR_REP_DELETION
- DELETION_OF_OPERATIONAL_HISTORY
- REP_ID_REUSE_OR_IDENTITY_REASSIGNMENT
- FIREBASE_AUTH_OR_GOOGLE_ACCOUNT_DELETION
- CUSTOM_ROLES_OR_GENERAL_PERMISSION_EDITOR
- BULK_USER_OPERATIONS
- GENERAL_REP_LIFECYCLE_TRANSITIONS
- ACTIVITY_METRIC_OR_FORMULA_SEMANTICS
- BROAD_AUDIT_PLATFORM_OR_RETENTION_PROGRAM
- CLOUD_IAM_OR_DEPLOYMENT
- SOURCE_PROMOTION_OR_MERGE_APPROVAL

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-BUILD-077
- ZPE-BUILD-083
- ZPE-AUTH-004
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-BUILD-073

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-075_ACTIVITY_TRUTH_SMOKE_IDENTITY_BOUNDARY_CONTRACT.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.2

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-088
- ZPE-BUILD-090
- ZPE-BUILD-091

TAGS:
- SCOPED_CHANGE
- AGENCY_SETUP
- COMPLETE_CREATE
- RELIABLE_SAVE
- ACCESSIBILITY
- NO_HISTORY_DELETE
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B084_SCOPED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- AGENCY_SETUP_COMPLETE_CREATE_AND_RELIABLE_EDIT
- AGENCY_SETUP_WORKSPACE_USABILITY
- NO_HISTORY_ZPE_USER_AND_EXCLUSIVE_REP_DELETION
- SOURCE_CHANGE_CONTROL

WORK_TYPE: SOURCE_DOCUMENT_MODIFICATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT

AMENDS:
- ZPE-BUILD-077.UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
- ZPE-BUILD-077.VISIBLE_INTERACTION_AND_VALIDATION_CONTRACT
- ZPE-BUILD-077.UNIFIED_USER_SETUP_CONTRACT
- ZPE-BUILD-077.OPTIONAL_REP_PROFILE_AND_CURRENT_REP_MAPPING_BOUNDARY
- ZPE-BUILD-077.AGENCY_SETUP_PERMISSION_MAPPING_AND_SERVER_AUTHORITY
- ZPE-BUILD-077.VERIFIED_FIRST_SIGN_IN_LINKING
- ZPE-BUILD-077.EXISTING_PR_240_AUTH_FOUNDATION_COMPATIBILITY
- ZPE-BUILD-077.SAVED_OPERATIONAL_STATE_MODEL
- ZPE-BUILD-077.AGENCY_SETUP_TRUTH_AND_PROPAGATION_BOUNDARY
- ZPE-BUILD-077.UNIFIED_SAVE_AND_OFFICIAL_COMPLETION_BOUNDARY
- ZPE-BUILD-077.DEACTIVATION_REACTIVATION_AND_HISTORICAL_PRESERVATION
- ZPE-BUILD-077.MINIMAL_SETUP_AUDIT
- ZPE-BUILD-077.EXPLICIT_IMPLEMENTATION_EXCLUSIONS
- ZPE-BUILD-077.ACCEPTANCE_CHECK
- ZPE-BUILD-083.B083_UNIFIED_SAVE_AND_ONBOARDING_BOUNDARY
- ZPE-BUILD-083.B083_ADMIN_ADMISSION_AND_PERSONAL_CONTEXT_SEPARATION
- ZPE-BUILD-073.CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS

OVERRIDE_TYPE: REPLACE
CONFLICTS_WITH: B077's six-card and compact persisted-draft composition, CREATE_DRAFT transaction, initial-draft marker, AGENCY_SETUP_TRUTH_AND_PROPAGATION_BOUNDARY.OFFICIAL_COMPLETION_BOUNDARY reference to Create Draft, and ACCEPTANCE_CHECK criteria requiring prepared-user creation and first unified Save; B077's unconditional preservation of an eligible no-history user and exclusive Rep setup; and B083's reference to ADMIN Draft creation. B077's facet permission mapping and B073's Activity write requirements are extended within their stated boundaries, not replaced. AUTH-004's create/edit/deactivate-only MANAGE_USERS meaning and all operational-history preservation rules remain unchanged.
SUPERSEDES: Within the declared AMENDS sections, the B077/B083 six-card and prepared-user composition, initial first-Save completion, and absolute preservation language only for an eligible, dependency-proven no-history user and exclusive Rep. Existing MANAGE_USERS meaning, facet permissions, identity, lifecycle, admission, role, scope, historical attribution, and last-ADMIN protections remain.
MIGRATION_REQUIRED: NO automatic existing-user migration, operational-history rewrite, or live backfill is authorized. A separately approved exhaustive read-only baseline inventory under a write freeze after old writers are drained, and an owner-controlled schema-coverage attestation, are prerequisites to enabling target-specific deletion proof for existing users. If that inventory cannot establish complete legacy coverage, deletion remains closed; any data repair or backfill requires its own source and owner decision. New command receipts and restricted deletion evidence may be introduced prospectively only in the approved candidate implementation.
VALIDATION_REQUIRED: Source grammar, routing, dependency, governance, complexity, vocabulary and independent exact-head review; integration and browser tests for creation, replay, editing, deactivation, ordinary-ADMIN API denial, absence of in-app Delete controls, admission/session reuse, Activity smoke compatibility, keyboard and mobile behavior; and synthetic command tests for target-specific deletion proof and races. Synthetic deletion validation must include missing operator configuration and credentials, wrong target identities, more than 5,000 unrelated records across relevant agencies and roots, measured target-bounded query and hierarchy work, missing-parent and malformed legacy cases, absent or invalid coverage attestation or release pin, missing index behavior, repeated preview/final deletion, and concurrent Activity, Save and first-sign-in writes. Deployed index verification, the legacy baseline inventory, and control of out-of-band writers remain separate owner-controlled prerequisites, not results of emulator tests.
ACCEPTANCE_CRITERIA: The ACCEPTANCE_CHECK section.
INTEGRATION_TARGET: B077 owns Agency Setup workflow and first-sign-in behavior; B083 owns ADMIN personal Rep participation; AUTH-004's locked MANAGE_USERS meaning remains create/edit/deactivate only; B073 owns current-Rep Activity write requirements. A later human-approved integration must remove competing amendment truth and refresh routes.
EXPIRATION_CONDITION: This ACTIVE scoped amendment controls only its declared AMENDS scope until explicitly integrated or superseded. Material owner-source, writer, index, or coverage drift requires renewed review; deletion proof remains closed when its attested premise is lost.

HISTORICAL_CANDIDATE_APPROVAL:
The following decision covered candidate planning and the command-only revision, not the later source-adoption decision.
APPROVAL_SCOPE: The verified owner task approved bounded Agency Setup source and implementation candidate preparation through tested, independently reviewed draft PRs, including the 2026-10-20 command-only deletion revision.
APPROVED_BY: Jesse, verified through the parent task's trusted owner instructions approving this source-and-implementation program on 2026-10-19 and the command-only revision on 2026-10-20.
APPROVED_DATE: 2026-10-20
PLANNING_USE_LIMIT: Candidate source, application changes, tests, validation, independent review and draft PRs within the approved program. No source promotion, merge, deployment, cloud mutation or actual-user deletion is approved by this block.
CURRENT_TRUTH_LIMIT: The historical DRAFT planning use did not control current truth or approve source promotion.
HISTORICAL_PLANNING_EXPIRATION: Planning use expired on owner revocation, material scope change or relevant owner-source drift; source adoption required a separate decision.

SOURCE_ADOPTION_DECISION:
Jesse approved the bounded Agency Setup release-candidate preparation on 2026-10-20 at 18:17 UTC through the verified parent task, expressly including an update to the controlling specification. This records the separate human source-adoption decision; tests, this document, and a draft PR do not supply it.
SOURCE_ADOPTION_SCOPE: Promote the reviewed B084 scoped amendment to ACTIVE, make its declared B077/B083/B073 precedence and affected routes explicit, and preserve its reviewed complete-create, reliable-edit, accessible-workspace, safe-deactivation, and default-closed command-only deletion boundaries.
SOURCE_ADOPTION_LIMIT: Prepare a reviewable source and application candidate with independent evidence. This decision does not approve merge, deployment, live deletion, owner/operator or scope configuration, baseline/backfill, index deployment, IAM, credentials, or cloud mutation.

SKELETON_CHECKPOINT:
The adoption retains B084's DOC_ID, CHANGE type, build-readiness path, owner, declared scope, dependencies, non-owned areas, command-only behavior and future integration targets. It changes DRAFT to ACTIVE as one scoped amendment, adds the B077 preservation and conditional Rep sections to AMENDS, records Jesse's separate adoption decision, and updates B077/B083/B073 amendment pointers, build and registry routes, and the critical graph topology. The existing candidate-planning approval remains historical. No new source document, permission grant, deletion gate activation, cloud change, merge or deployment is part of this checkpoint.

---

SECTION_ID: B084_COMPLETE_CREATE_AND_REPLAY_BOUNDARY
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- COMPLETE_USER_CREATION
- ATOMIC_INITIAL_SETUP
- REPLAY_SAFE_CREATE

CREATE_RULE:
Add User opens a complete, focused creation state in the Agency Setup workspace. Before submission it marks name, approved Google email, locked role, and access as required, and marks Rep display name and hire date when REP participation is required or an ADMIN explicitly enables own-Rep participation. Team and Goal Profile remain nonblocking. No partial prepared user is persisted by opening, editing, canceling, or failing the form.

CREATE_TRANSACTION:
One protected server-side transaction validates the acting ADMIN, same-agency scope, facet permissions, unique canonical email, exact locked role, access setting, conditional Rep completeness, Rep identity and mapping uniqueness, lifecycle eligibility, last-ADMIN invariants, and all current B077/B083 constraints. It atomically creates the stable user, role assignment, approved-email reservation, optional exclusive Rep and current mapping, state projection, activation authorization when needed, operation receipt, and minimum audit meaning. An incomplete create commits none of these. No second normal-path Save is required to complete a new user.

CREATE_PERMISSION_RULE:
The complete-create transaction keeps B077's AGENCY_SETUP_PERMISSION_MAPPING_AND_SERVER_AUTHORITY facet checks: MANAGE_USERS for the user, ASSIGN_ROLE_TO_USER for the role, MANAGE_GOOGLE_ACCOUNT_LINK for approved-email preparation, and the applicable Rep Profile, CREATE_REP, mapping and bounded MANAGE_REP_STATUS prerequisites when it creates a Rep or onboarding authorization. MANAGE_USERS alone grants none of those other mutations. This changes the transaction timing, not the permission catalog or locked-role semantics.

CREATE_STATE_RULE:
Ready unlinked complete setup becomes AWAITING_FIRST_SIGN_IN. Inactive setup becomes INACTIVE without requiring an operationally complete optional Rep. The server derives states and never treats a chosen label, local preview, or an issued request as official. The ADMIN role remains one locked role; optional own-Rep participation is a separate saved relationship.

REPLAY_RULE:
The client supplies one opaque operation identifier per intended create. The server binds it to the acting user, agency, normalized request and resulting canonical user in the same transaction. A replay of the same intent returns that canonical result without creating a second user, Rep, reservation, mapping, authorization or audit event. Reusing the identifier with different intent fails closed. A different operation against an already reserved email remains a real duplicate conflict and must not be represented as the first operation's success.

UNCERTAIN_RESULT_RULE:
If a response is lost after a possible commit, the client preserves entered values and reconciles the operation identifier with confirmed server state before offering a fresh create attempt. It must not silently send a new create identifier or infer success from a duplicate email alone. The retry or recovery view explains whether creation succeeded, failed, or still cannot be confirmed without exposing another user's setup.

---

SECTION_ID: B084_RELIABLE_EDIT_AND_RECOVERY_BOUNDARY
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- VERSIONED_USER_EDIT
- IN_FLIGHT_EDITOR_PROTECTION
- UNCERTAIN_SAVE_RECOVERY

SAVE_RULE:
Each edit submits one immutable snapshot of the selected user's fields with its canonical base version and one opaque operation identifier. The server checks current version, same-agency and current actor authority, exact facet permissions, uniqueness, identity and lifecycle invariants, and writes all changed records, state, receipt and audit in one transaction. A same-intent retry returns the already committed canonical result; a changed-intent replay or stale unrelated write conflicts without overwriting another ADMIN's changes.

EDITOR_RULE:
Controls may be temporarily locked during the request or later typing may remain editable, but a response must never erase input entered after submission. Success adopts the canonical saved snapshot while preserving any later changes as dirty. Failure keeps the submitted and later input, last confirmed state, actionable error, and available retry or discard. Discard restores only a known confirmed version after a clear user action.

CONFLICT_RULE:
When the server version differs, present a concise changed-elsewhere state and a safe way to compare or reload current values. Retain local input for review. Do not automatically merge identity, access, role, participation or Rep fields, or overwrite confirmed data from stale browser state.

RESULT_RULE:
A transport timeout or lost response is uncertain rather than a proven failed transaction. Reconcile by operation identifier and canonical read. Show success only after the committed result is confirmed; show retry only when the command is known uncommitted or the same identifier makes replay safe.

NAVIGATION_RULE:
Selecting another person, starting creation, leaving the page, or using browser navigation with dirty or unresolved input offers Save, Discard, or Cancel. A pending request and post-request edits remain protected. A context or session refresh cannot silently clear an Admin's unfinished editor while their account and Agency Setup permission remain valid.

---

SECTION_ID: B084_WORKSPACE_AND_ACCESSIBILITY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SETUP_PEOPLE_WORKSPACE
- VISIBLE_VALIDATION
- ACCESSIBLE_EDITOR

WORKSPACE_RULE:
Use a compact saved-state summary and discoverable People search/filter controls in place of B077's six large cards. Keep the selected person apparent and stable through filtering, save, and refresh; if a filter excludes the selected person, show a clear selection indicator and path back to that person. Distinguish viewing an existing user, editing unsaved fields, and creating a new user. The compact layout remains one Agency Setup page and does not activate Teams, Goals, or other future areas.

SEMANTICS_RULE:
Show the locked role, access setting, and separate Rep participation in plain language, with a short explanation beside conditional Rep fields. Confirmed access and optional personal eligibility have distinct status. Unsaved previews are labeled as such and never grant permission. Avoid repeated lengthy permission copy, technical IDs, and false claims that optional Rep setup failure removes valid ADMIN admission.

VALIDATION_RULE:
Required fields are marked before submission. Field-specific errors are associated with their controls, and a visible accessible summary links to the errors. On submit, focus and scroll to the first invalid control or the summary where appropriate. Server-side authorization, duplicate, stale, integrity, transaction, and audit failures receive specific safe messages without clearing user input or claiming an unconfirmed save.

SAVE_CONTROL_RULE:
A prominent Save and Discard pattern remains available when editing is actionable, clearly displays unsaved, saving, saved, uncertain and failed states, and remains reachable by keyboard and on mobile. Reusable presentation may serve other compatible forms only without changing their source-defined semantics. A save action that is blocked by validation explains why.

ACCESSIBILITY_RULE:
People selection, search, filters, conditional fields, modal or inline creation, validation summary and navigation guard support keyboard focus, labels, status announcements, and logical focus return. Mobile stacking preserves access to selection, field errors and Save/Discard without clipped or obscured controls. Agency Setup exposes no Delete control or deletion confirmation to any signed-in user, including the configured maintenance operator.

---

SECTION_ID: B084_SAFE_DEACTIVATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- USER_ACCESS_DEACTIVATION
- OPTIONAL_REP_SETUP_FAILURE
- LAST_ADMIN_PROTECTION

DEACTIVATION_RULE:
An authorized explicit switch to INACTIVE may save even when optional Rep fields are incomplete or a personal Rep relationship is damaged, because deactivation reduces user access. It must not create, repair, activate, reassign, or delete a Rep, mapping, provider binding or historical record merely to pass readiness validation. It preserves stable identity, reserved email, provider binding, Rep profile and lineage, and retains current B077 audit and last-linked-ADMIN protection.

REACTIVATION_RULE:
Returning to READY_FOR_FIRST_SIGN_IN requires the complete current role-specific setup, provider/email integrity, optional ADMIN participation checks when enabled, valid unique mapping, and permitted lifecycle path. No inactive or archived Rep is silently activated. A failed reactivation keeps the account inactive and the editor input available.

ADMIN_RULE:
An otherwise valid linked ADMIN retains base Agency Setup admission when optional own-Rep participation is incomplete or fails later; personal production fails closed separately. Explicit deactivation or role removal still uses the last-ADMIN guard. The Rep recovery fence from B083 remains server-controlled.

---

SECTION_ID: B084_NO_HISTORY_DELETE_ELIGIBILITY_AND_AUTHORITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NO_HISTORY_DELETE_AUTHORITY
- DEPENDENCY_PROOF
- DESTRUCTIVE_CONFIRMATION

AUTHORITY_RULE:
MANAGE_USERS remains create/edit/deactivate only. The ADMIN role, its permissions, agency scope, app admission, and even possession of application API credentials never grant deletion. Agency Setup exposes no Delete UI or application endpoint that invokes deletion; ordinary agency ADMIN requests must be denied even when the target otherwise qualifies. Only a restricted, operator-run maintenance command outside the application request surface may preview or execute the proven no-history ZPE user and exclusive Rep deletion in this candidate. It is not general user deletion authority, historical Rep deletion authority, Firebase Auth account management, provider UID reassignment, or an editable custom grant. A user cannot delete their own account or the last valid linked ADMIN.

MAINTENANCE_OPERATOR_RULE:
Both command operations require a short-lived Firebase ID token supplied through standard input, never a command argument, stored receipt or log. The command verifies the token with revocation checking, resolves it to the current linked ZPE user and rechecks that user's valid ADMIN admission and exact agency at operation time. Independently, an owner-controlled allowlist must pin the permitted canonical ZPE actor ID and provider UID together with exact Firebase project, Firestore database and agency identities; all pins are absent by default in the candidate and no role, email, CLI flag, environment variable or self-asserted claim may substitute for them. A missing, mismatched, stale, revoked or unverifiable identity or scope denies preview and execution. Owner identity and scope have not been established by this amendment; configuring them, granting credentials or enabling live deletion requires a separate owner decision. The command takes exact project, database, agency and target user IDs for every invocation and checks them against the owner pins, current actor/target records, verified Firestore client identity and coverage attestation before reading or mutating target data. No global or cross-agency authority is inferred.

ELIGIBILITY_RULE:
The target user and any Rep proposed for deletion must have no operational history as actor, owner, participant or referenced identity in every currently authoritative operational store. Activity rows and traces, corrections, goals or other persisted production/administrative actions affecting other records, historical mappings, and output dependencies are included wherever present. A TEST label, inactive state, empty recent view, empty People row, absence of current Activity, or a newly introduced history marker alone is not proof of older data. An existing canonical prelaunch user may qualify without being recreated or migrated only when the coverage attestation includes the user's writer era, the target query finds exactly one canonical `USER_SETUP_CREATED` audit at setup version 1 and exactly one `USER_SETUP_UPDATED` audit for every later version through the current setup version, other observed setup events carry coherent versions, and the complete target-specific dependency proof succeeds. The separately reviewed baseline must establish that covered old writers emitted the required audit lineage; target queries alone cannot prove an omitted legacy event never existed. Unknown genesis, ambiguous old writer behavior, incomplete audit lineage, or unattested legacy data blocks deletion. Setup-only events about the target may be replaced by the restricted deletion record; an actor history needed to explain changes to other users or operational records blocks deletion.

REP_RULE:
A linked or previously participating account can be deleted only if its Rep identity is exclusively associated with that user, has no operational history or foreign reference, and every current or historical mapping and recovery marker is accounted for. Targeted mapping, role, Rep, setup-audit and deletion-ledger selectors must establish that lineage, including prior participation. The complete Activity subtree beneath that Rep identity must be checked even when an Activity root or row parent document is missing; a missing parent with a live child is not proof of absence. A shared, ambiguous, foreign, reused, unknown or history-bearing Rep blocks deletion. An eligible exclusive Rep Profile, stable Rep identity and mapping lineage may be removed with the user. No existing Rep ID or user ID may be reused for a different person or context.

PROOF_RULE:
The maintenance command constructs a server-side impact preview from authoritative sources and classifies each dependency as absent, deletable setup-only material, preserved restricted evidence, or blocking history. It may inventory known root collection names but must not enumerate documents across agencies or whole setup and Activity roots to prove one target absent. It uses exact target point reads, indexed equality selectors for target user, approved email, provider, Rep, actor and owner references, and the target Rep's own Activity row/trace subtree. Every touched target reference, including the user and Rep, mapping, role, email reservation, provider binding, create and Save receipts, setup audits, email and provider cutoff references, and absent user or Rep tombstone references, must be checked for unexpected descendants; a missing document can still have live children. Missing indexes, unreadable or malformed dependencies, unknown future collections, partial target traversal, races and errors fail closed. Target-only safety ceilings may deny an unusually complex target, but unrelated agency or user growth must not consume them. The command preview describes the effect in plain language, including provider account untouched, sign-in consequences, email availability and irreversibility within ZPE. It never mutates data or appears in the app.

COVERAGE_ATTESTATION_RULE:
Deletion proof is disabled by default. Before any live enablement, a separately approved exhaustive read-only baseline inventory under a write freeze must account for every old authoritative root and descendant, including missing-parent and malformed orphan Activity rows/traces, legacy writers, and any record capable of referring to a user or Rep. All old writers must be drained before that inventory is certified. The restricted report must identify its issuer and review decision, project and database, inventory snapshot, complete root and descendant manifest, required deployed-index manifest, query manifest version, and exact covered schema and writer generation. Its SHA-256 digest must be independently reviewed and pinned in owner-controlled release configuration; `ZPE_AGENCY_SETUP_DELETION_REPORT_SHA256` is absent by default. The runtime `zpeAgencySetupDeletionProofCoverage/current` record is accepted only with `status: VERIFIED`, `schemaVersion: 1`, `writerGeneration: B084_TARGET_SCOPED_V1`, `queryManifestVersion: 1`, and 64-character lowercase hexadecimal `rootManifestDigest`, `descendantManifestDigest`, `indexManifestDigest`, and `reportDigest` fields. The first three digests must match the candidate's exact expected manifests; `reportDigest` must match the independent release pin. Its `projectId` and `databaseId` must match both the separately owner-controlled `ZPE_AGENCY_SETUP_DELETION_PROJECT_ID` and `ZPE_AGENCY_SETUP_DELETION_DATABASE_ID` release identities and the actual Firestore client project and database identity; if the connected client's identity cannot be verified, the gate remains closed. An absent release identity or pin also closes the gate. A syntactically valid digest or self-asserted `VERIFIED` record alone proves nothing, and runtime manifest matching does not by itself verify deployed index state or the report's issuer. No application request may create or self-certify the record or release pin. All subsequent relevant writers must use the certified generation, complete indexed reference fields, and the shared deletion fence. A missing, stale, malformed, mismatched, closed or unverifiable attestation blocks preview and final deletion. This candidate neither performs the live inventory nor activates the gate.

COVERAGE_CHANGE_CONTROL_RULE:
The coverage attestation is valid only for its recorded authoritative roots, descendant shapes, indexes, query manifest and writer generation. Before adding or changing any relevant store, reference shape, writer, index exemption or deletion query, the gate must return to closed and remain closed until the revised baseline and exact writer generation are independently checked and reattested by the owner. Discovery of an unknown root, orphan or malformed record, out-of-band writer, incomplete prior inventory, or missing index also requires closure and renewed review; a new marker or successful query cannot retroactively certify legacy absence. Runtime target queries cannot detect arbitrary unrelated out-of-band nested records written after attestation, so deletion safety depends on the owner maintaining the certified writer boundary and closing the gate when that premise is lost. An emulator test cannot establish deployed coverage or that operational premise.

TARGET_QUERY_INDEX_RULE:
The target proof requires enabled collection-scope equality indexes for each structured setup selector on user, Rep, approved-email, provider, mapping, activation authorization, command receipt, setup-audit and restricted deletion evidence. Its Activity actor and owner probes require collection-group-scope single-field indexes on `activityRows.actingUserId` and `activityRows.activityOwnerRepId`; collection-scope indexes do not substitute for those scopes. Each query and its exact deployed index or default-index exemption state must be reviewed before the coverage attestation is verified. Current one-field equality and document-ID paging selectors do not request a composite index, but an actual provider index error or unverifiable deployed metadata fails closed. Index deployment and verification are not authorized by this candidate.

TARGET_SELECTOR_INDEX_MAP:
- Collection-scope equality: `zpeAgencySetupRoleAssignments.userId`; `zpeAgencySetupEmailReservations.userId` and `.canonicalEmail`; `zpeAgencySetupProviderBindings.userId`, `.providerUid` and `.canonicalEmail`.
- Collection-scope equality: `zpeAgencySetupCreateRequests.userId` and `.actorUserId`; `zpeAgencySetupSaveRequests.userId` and `.actorUserId`; `zpeAgencySetupAuditEvents.targetUserId`, `.actorUserId` and `.targetRepId`.
- Collection-scope equality: `zpeOperationalUsers.approvedEmail`, `.verifiedEmail`, `.providerUid`, `.repId`, `.mappingId`, `.activationAuthorization.repId`, `.activationAuthorization.mappingId`, `.activationAuthorization.userId` and `.activationAuthorization.approvedEmail`; `zpeOperationalUserRepMappings.userId` and `.repId`.
- Collection-scope equality: `zpeAgencySetupDeletionAuditEvents.actorUserId`, `.targetUserId`, `.targetRepId` and `.targetMappingId`; `zpeAgencySetupDeletedUserIds.actorUserId`; `zpeAgencySetupDeletedRepIds.userId`.
- Collection-group equality: `activityRows.actingUserId` and `activityRows.activityOwnerRepId`, each at COLLECTION_GROUP scope. The known target user, exclusive Rep, cutoffs, tombstones, receipts and bootstrap marker also use exact document-ID reads; these are not substitutes for the reference selectors above.

CONFIRMATION_RULE:
Final command deletion requires an explicit typed confirmation of the exact project, database, agency and target user identities, plus a fresh server-issued preview reference and target version. The command repeats operator authentication, owner/scope pin matching, target authorization and complete dependency proof in the final operation; a stale or changed preview fails closed. A historical or uncertain target is rejected with a safe reason and separately governed alternatives, never a disguised deletion or automatic deactivation. No live account is deleted by source or test work.

---

SECTION_ID: B084_DELETE_ATOMICITY_AND_CONCURRENCY
SECTION_TYPE: WORKFLOW
SECTION_SCOPE:
- ATOMIC_NO_HISTORY_DELETE
- ACTIVITY_WRITE_FENCE
- SETUP_AND_LINK_CONCURRENCY

CONSISTENCY_RULE:
Final deletion coordinates removal of the eligible ZPE user setup, role assignment, approved-email reservation, provider binding, exclusive Rep Profile and mappings, optional activation authorization, and eligible setup-only records with one official bounded consistency boundary. The final operation repeats the complete target-specific indexed proof and target hierarchy check; the transaction reads and fingerprints the same verified coverage attestation and target fence. Firestore hierarchy listing outside the transaction is safe only under the attested premise that every relevant writer shares that serializable target fence; an unregistered or out-of-band writer invalidates coverage and blocks deletion. A changed attestation, target or dependency blocks deletion. A restricted deletion record and any authentication cutoff are committed with the removal. If the bounded transaction cannot include all target proof and writes or the external hierarchy check cannot be fenced equivalently, deletion fails closed; no partial cleanup is official. The operation has a replay-safe identifier so a lost response cannot cause a second destructive action or a misleading failure.

FENCE_RULE:
Every protected writer that could create the first operational reference for this user or Rep, including current-Rep Activity entry, must share a transactional deletion fence or equivalent serializable precondition with deletion. Setup Save, first-sign-in linking, onboarding activation and another deletion must share the same target version/fence. The final operation repeats no-history proof, and the delete transaction revalidates indexed target dependencies while holding that fence; target hierarchy listing outside the transaction relies on the same certified writer premise. A concurrent writer either commits first and blocks deletion, or observes deletion and fails; neither order leaves an orphaned Activity row or revived user.

ACTIVITY_BOUNDARY:
The B073 current-Rep self-entry writer must recheck the current user, Rep and mapping inside its authoritative write transaction, share the deletion fence, and set monotonic has-operational-Activity evidence on both user and Rep when committing the row and trace. Certified writers must persist the actor and owner reference fields required by the collection-group probes in the same transaction. Deletion checks the marker, indexed actor/owner rows and target Rep subtree, including legacy traces and missing parents; a missing marker alone never proves no history, and the pre-attestation era is covered only by the separate baseline evidence. The separate B075 route-limited smoke identity and its preserved smoke rows remain valid verification evidence and outside eligible deletion; no smoke cleanup is authorized. This amendment does not change Activity metric meanings, accepted row shape, formulas, correction authority or downstream outputs.

AUDIT_RULE:
Successful deletion retains only the minimum restricted evidence needed to prove actor, agency, action, target user and optional Rep IDs, time, eligibility decision, nonreuse, and authentication cutoff. It must not retain ordinary display name, approved email, raw tokens or provider claims in the general setup audit. Setup-only personal records that are removed must not remain discoverable through the normal roster or setup API. Access to the restricted record is server controlled; it is not a broad audit browser or retention program.

FAILURE_RULE:
Any failed dependency read, preview mismatch, forbidden authority, conflict, incomplete transaction or audit failure leaves all authoritative target records intact and returns a safe actionable outcome. A partial or uncertain command response is reconciled through the replay-safe operation identifier and authoritative state before reporting success or suggesting another deletion attempt.

---

SECTION_ID: B084_IDENTITY_REUSE_AND_SESSION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EMAIL_REUSE
- PROVIDER_REBINDING
- OLD_SESSION_DENIAL

REUSE_RULE:
Successful eligible deletion releases the canonical approved-email reservation and provider-to-user binding inside the deletion boundary. A later authorized new setup may use that email with a new user identity and, if applicable, a new Rep identity. Old user and Rep IDs remain nonreusable. A deleted provider UID must never be silently assigned to another existing user.

SESSION_RULE:
The server maintains restricted deletion cutoffs for both a previously linked provider principal and a cryptographic hash of the canonical approved email, including when the deleted user was never provider-linked. The cutoff stores no raw email. Existing ZPE session cookies and any first-sign-in attempt whose verified authentication time does not prove a fresh sign-in after the applicable email or provider cutoff cannot admit or bind a newly created account, even when email and provider UID match. Protected requests check both current admission and applicable cutoffs. A fresh verified sign-in may bind only through B077's exact-one approved-email path and all current role, agency, access, mapping and lifecycle checks. No Firebase Auth or Google account is deleted.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- CANDIDATE_BEHAVIOR_REGRESSION
- SOURCE_AND_IMPLEMENTATION_REVIEW

ACCEPTANCE_CRITERIA:
- Complete creation with required REP or enabled ADMIN own-Rep fields commits one user setup and no intermediate draft; incomplete, duplicate, unauthorized or audit-failed creation commits nothing.
- Same-intent create and Save retries return the same canonical result; changed-intent key reuse and duplicate-email conflicts fail without a second account.
- A lost response is reconciled without false success, duplicate creation, erased input or unsafe repeated deletion.
- In-flight edits survive responses; stale unrelated versions cannot overwrite another ADMIN's changes; navigation and context refresh preserve dirty input.
- Required markings, conditional help, inline errors, focus/scroll, summary links, status announcements, keyboard operations and narrow mobile layout are verified in rendered interaction tests.
- Compact filters and search preserve a clear route to the selected user; confirmed role, access and Rep participation remain distinct from previews.
- Explicit deactivation succeeds despite incomplete optional Rep setup while preserving identity/history, but fails for the last linked ADMIN; reactivation remains fully guarded.
- Agency Setup has no Delete control or deletion confirmation for any user, including the configured operator. Ordinary ADMIN application requests and any remaining app deletion endpoint are denied; MANAGE_USERS does not grant deletion.
- Both command preview and execution deny missing owner actor/scope pins, absent or invalid/revoked/stale token, actor ID/provider mismatch, lost ADMIN admission, cross-agency actor or target, and wrong explicit project, database, agency or target user. Token material stays out of arguments, receipts and logs; the actual Firestore client identity is checked independently.
- No-history deletion preview finds owner and actor Activity references, setup dependencies, exclusive Rep lineage and other authoritative records; unknown or raced dependencies block.
- Deletion remains unavailable with no independently pinned report digest, no verified coverage attestation, a wrong project/database, manifest, query version or writer generation, incomplete legacy inventory, missing deployed query index, unknown root or descendant, or a malformed orphan Activity trace. A forged `VERIFIED` value or new per-user marker never certifies old records. Tests of a missing or mismatched gate demonstrate fail-closed behavior, not runtime discovery of every post-attestation out-of-band anomaly.
- With a separately verified baseline and synthetic gate fixture, an existing canonical prelaunch no-history user with coherent genesis/audit may be deleted without migration. More than 5,000 unrelated setup, audit and Activity records across agencies do not cause a target's proof ceilings or whole-root document enumeration to block that deletion; genuine target dependencies and oversized target history still fail closed.
- A linked eligible user and its exclusive no-history Rep may be removed from ZPE with minimal restricted evidence; historical, shared, ambiguous, self and last-ADMIN targets cannot.
- Execution requires typed exact project/database/agency/user confirmation, a fresh preview reference and target version; changed or replayed intent, stale preview, failed re-proof and uncertain outcomes fail or reconcile without a second destructive action.
- Concurrent Activity first write, Save, first sign-in and deletion cannot produce orphaned history or revived admission; monotonic user/Rep evidence and legacy-row checks agree, while the existing B075 Activity write/readback smoke path remains isolated and its rows are not deleted.
- Released email may be used in a new authorized setup while deleted IDs remain unavailable and old sessions or stale authentication cannot admit or rebind it.
- Custom roles, bulk operations, Firebase/Google account deletion, live account action, cloud mutation, merge and deployment remain outside this candidate.

---

SECTION_ID: B084_REVIEW_AND_EXECUTION_BOUNDARY
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVE_SCOPED_AMENDMENT_STATUS
- SEPARATE_MERGE_AND_RELEASE_DECISIONS
- REVIEWABLE_IMPLEMENTATION

STATEMENT:
This ACTIVE scoped amendment controls only its declared B077, B083 and B073 AMENDS scope when adopted on main. B077, B083, B073, AUTH-004, IDENTITY-001 and LIFECYCLE-001 retain all unrelated authority. Source adoption and candidate validation do not approve merge or deployment, configure an owner/operator or scope, open the deletion gate, or authorize deleting actual users.

RULE_TYPE: REQUIREMENT
RULE_ID: B084_ACTIVE_REQUIRES_EXACT_REVIEW_AND_SEPARATE_RELEASE
APPLIES_TO:
- AGENCY_SETUP_CANDIDATE
STATEMENT: Candidate source and application changes require changed-source validation, raw governance and complexity findings, meaningful integration and browser tests, independent review of the exact head and separate human merge, deployment and live-deletion decisions.
RATIONALE: Source adoption, candidate execution, successful tests and review evidence cannot create production authority.
ENFORCEMENT: Stop publication on an unresolved source or authority defect, out-of-scope change or stale review; report remaining blockers without claiming merge, deployment or live-deletion authority.
