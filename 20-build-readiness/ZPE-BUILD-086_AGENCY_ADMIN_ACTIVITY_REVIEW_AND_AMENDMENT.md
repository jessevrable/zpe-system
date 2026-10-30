DOC_ID: ZPE-BUILD-086
DOC_TITLE: Agency Admin Activity Review and Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.8
CREATED_DATE: 2026-10-22
LAST_UPDATED: 2026-10-30
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- AGENCY_ADMIN_ABSENT_DAY_CREATION
- STANDARD_ROLE_ACTIVITY_SCOPE_SEPARATION

OWNS:
- B086_SCOPED_AMENDMENT_CONTROL
- B086_STANDARD_ROLE_AND_TARGET_BOUNDARY
- B086_AGENCY_ADMIN_ACTIVITY_READ_BOUNDARY
- B086_AGENCY_ADMIN_AMENDMENT_BOUNDARY
- B086_AGENCY_ADMIN_ABSENT_DAY_CREATE_BOUNDARY
- B086_AMENDMENT_TRACE_AND_CONFLICT_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- CUSTOM_ROLES_OR_DIRECT_USER_PERMISSION_GRANTS
- REP_ACCESS_TO_OTHER_REPS
- MANAGER_OR_VIEWER_ACTIVITY_EXPANSION
- CROSS_AGENCY_OR_INACTIVE_TEST_REP_ACCESS
- BULK_IMPORT_OR_UNRESTRICTED_DATA_REPAIR
- BULK_MISSING_DAY_BACKFILL
- GOALS_COMPETITION_REPORT_EXPORT_OR_SHARED_OUTPUT_FEEDS
- LIVE_ROLE_ASSIGNMENT_OR_PERMISSION_GRANT
- SOURCE_PROMOTION_MERGE_OR_DEPLOYMENT

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-004
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-005
- ZPE-BUILD-062
- ZPE-BUILD-073
- ZPE-BUILD-084

RELATED_DOCS:
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.2

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-088

TAGS:
- SCOPED_CHANGE
- ACTIVITY
- ADMIN
- AGENCY_SCOPE
- AMENDMENT
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B086_SCOPED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- AGENCY_ADMIN_ABSENT_DAY_CREATION

WORK_TYPE: SOURCE_DOCUMENT_MODIFICATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS:
- ZPE-AUTH-004.DEFAULT_ROLE_STARTING_PROFILES
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG
- ZPE-BUILD-062.VISIBILITY_OVERLAY_BOUNDARY
- ZPE-BUILD-062.AMENDMENT_ACTION_OVERLAY_BOUNDARY
- ZPE-BUILD-062.ACTOR_AFFECTED_REP_TRACE_REQUIREMENT
- ZPE-BUILD-073.FUTURE_ALLOWED_ARTIFACT_CLASS_BOUNDARY
- ZPE-BUILD-073.FUTURE_BLOCKED_ARTIFACT_CLASS_BOUNDARY
- ZPE-BUILD-073.CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS
- ZPE-BUILD-073.CURRENT_REP_PERSONAL_READ_REQUIREMENTS
- ZPE-BUILD-077.LOCKED_ROLE_TEMPLATE_AND_RUNTIME_SCOPE
OVERRIDE_TYPE: EXTEND
CONFLICTS_WITH: B073's first-slice own-rep-only read/write exclusion and the absence of AMEND_ACTIVITY from the locked ADMIN template are extended only for the explicit agency ADMIN overlay defined here. This candidate also extends B073's missing-day creation exclusion only for an individually selected, eligible, nonfuture ADMIN create after an expected-absent check. B083's personal participation and OWN_REP separation remain intact.
SUPERSEDES: Only B073's own-rep exclusivity, its missing-day exclusion for the bounded ADMIN create, and AUTH-004's ADMIN default omission of AMEND_ACTIVITY for the explicit same-agency ADMIN overlay once this ACTIVE amendment is merged to main. No B083 personal-context invariant or unrelated authority is superseded.
MIGRATION_REQUIRED: NO for existing Activity rows, trace, Rep IDs or stored ADMIN assignments. B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY proposes standard ADMIN compatibility for the existing VIEW_REP_ACTIVITY and AMEND_ACTIVITY capabilities without a stored template-version upgrade. That compatibility replaces the former versioned template and assignment-transition prerequisite only after its separate source adoption and bounded runtime authorization. This candidate alone changes no assignment or live capability.
VALIDATION_REQUIRED: Source grammar, routing, governance, complexity and exact-head independent review; synthetic cross-agency, Rep self-only, target eligibility, older-date, concurrent Rep/Admin creation, audit, session-revocation, uncertain-save and browser tests before implementation publication.
ACCEPTANCE_CRITERIA: Only a currently authorized ADMIN may select an ACTIVE OPERATIONAL non-TEST rep in the same agency; view and action permissions are checked separately on every server request; older dates use explicit ADMIN authority; an absent-day creation requires an expected-absent precondition and distinct CREATE audit lineage; all accepted changes preserve actor, affected rep, before/after and conflict-safe lineage.
INTEGRATION_TARGET: ZPE-AUTH-004 default ADMIN Activity permissions, ZPE-BUILD-062 elevated overlay, ZPE-BUILD-073 production Activity read/write authorization, and Activity correction/audit source.
EXPIRATION_CONDITION: This ACTIVE scoped amendment controls only its declared AMENDS scope once merged to main, until explicitly integrated or superseded under ZPE-002.

SOURCE_STATUS_BOUNDARY:
This ACTIVE scoped amendment controls only its declared AMENDS scope once merged to main. It does not activate a runtime grant, approve implementation against unmerged source, or authorize merge, deployment or production-data mutation.

COMPATIBILITY_CANDIDATE_BOUNDARY:
The proposed B087 standard ADMIN compatibility rule remains pending separate source adoption. Earlier B086 adoption and merge decisions are preserved as historical records and do not adopt this later compatibility change. Any future approved release must preserve current actor, assignment, scope, agency, target, date, revision, expected-absent and audit checks; source validation does not activate live permissions.

HISTORICAL_CANDIDATE_APPROVAL:
APPROVAL_SCOPE: Owner-requested source candidate and implementation planning for standard-role agency ADMIN Activity review and amendment of existing rows, including older locked months.
APPROVED_BY: Jesse through the verified parent task; owner message Sentinel_07a78f82b40881918f5f2d3e9f8adc51.
APPROVED_DATE: 2026-10-22
PLANNING_USE_LIMIT: This earlier approval covered isolated source and implementation candidates, synthetic validation, independent review and draft PR preparation; it did not itself adopt source or approve merge.
CURRENT_TRUTH_LIMIT: Historical DRAFT planning use did not alter ACTIVE role or Activity rules or grant a live permission.
HISTORICAL_PLANNING_EXPIRATION: The planning-use block ended with the separate source-adoption decision below.

SOURCE_ADOPTION_DECISION:
Jesse separately approved promoting the agreed B085 and B086 rule scope from DRAFT to ACTIVE and updating related routing and references on 2026-10-22 at 19:41 UTC through the verified parent task; owner message Sentinel_3ebe8d819f548191bc7c96afdc1f25e7. This records the human source-adoption decision, not a merge decision.
SOURCE_ADOPTION_SCOPE: Promote only the reviewed standard-role, same-agency ADMIN selected-rep Activity read and audited existing-row amendment boundary, including older locked months, with B073/AUTH-004/B062/B077 precedence made explicit.
SOURCE_ADOPTION_LIMIT: No merge, deployment, live permission or data change, missing-day creation, inactive or TEST target access, custom role, cross-agency authority or production write follows from this decision.

SKELETON_CHECKPOINT:
The adoption retains B086's DOC_ID, CHANGE type, build-readiness path, owner, declared scope, dependencies, non-owned areas and implementation test gates. It changes DRAFT to ACTIVE, records the separate owner decision, updates the affected B073/B062/B077/AUTH-004 amendment pointers and retrieval routes, and preserves server-verified role, agency, target, revision and audit safeguards. The earlier candidate approval remains historical. No application code, live grant, data or merge is changed by this checkpoint.

2026-10-23_CANDIDATE_EXPANSION:
Jesse approved preparing a source and implementation draft for same-agency ADMIN creation on an absent nonfuture Activity day, including older locked months, through the verified parent task on 2026-10-23; owner message Sentinel_6a661c15751c81919a216a7f16c38c74. Jesse subsequently chose no extra historical cutoff for ADMIN creation on a valid past or current day, while future dates stay blocked; owner message Sentinel_c10d283c9dcc8191a60f5c413f4f9149 on 2026-10-23. These candidate and date decisions alone did not approve this source revision's merge, a live grant, deployment, or production-data entry. The earlier 2026-10-22 source-adoption limit above remains a historical record of version 0.2 and is not retroactively rewritten.

V0_3_SOURCE_ADOPTION_DECISION:
Jesse separately approved updating draft PR280, formally adopting the reviewed no-extra-historical-cutoff rule, and merging that source-only PR after final review on 2026-10-23 through the verified parent task; owner message Sentinel_bdcf1cbfa2e08191861d9ad29799e983. This is an explicit source-adoption and source-only merge decision, subject to exact-head governance, independent review, repository merge requirements and verification that merge cannot trigger an unapproved deployment.
V0_3_SOURCE_ADOPTION_SCOPE: Only the individually selected, eligible same-agency ADMIN expected-absent CREATE of a valid past or current Activity day, including older locked months without an additional historical cutoff, with the existing permission, actor/target, audit, conflict, zero/detail and recovery boundaries declared here and in the affected source pointers.
V0_3_SOURCE_ADOPTION_LIMIT: This decision does not approve PR279 merge, deployment, live role or permission changes, production-data entry, migration, deletion, bulk backfill, custom roles, cross-agency access or future-date creation. Application implementation remains a separately approved, isolated draft candidate under this adopted source once merged to main.

V0_3_SKELETON_CHECKPOINT:
This adoption retains B086's DOC_ID, CHANGE type, build-readiness path, owner, dependencies and non-owned boundaries. It confirms ACTIVE version 0.3 and its source pointers for the bounded expected-absent CREATE without altering version 0.2's historical adoption record. The server authorization, transaction, audit and validation requirements remain mandatory; source adoption alone does not grant live capability or alter data.

---

SECTION_ID: B086_STANDARD_ROLE_AND_TARGET_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STANDARD_ROLE_ACTIVITY_SCOPE_SEPARATION
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY

ROLE_RULE:
The existing locked REP role retains only current mapped own-Rep Activity read and recent self-edit authority. MANAGER and VIEWER receive no new Activity permission. Once the proposed B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY compatibility rule is separately adopted and its bounded runtime implementation is authorized, every currently valid, active, same-agency locked ADMIN assignment, including a compatible legacy assignment, may resolve the existing VIEW_REP_ACTIVITY and AMEND_ACTIVITY capabilities with ALL_REPS scope within the actor's agency without a stored template-version upgrade. Current actor admission, assignment, permission prerequisites and scope must still be verified on every protected server request and authoritative mutation. The compatibility changes no target eligibility or read, amendment, absent-day create, date, conflict or trace boundary below. This candidate supplies no live permission; bounded runtime authorization and release approval remain separate. No per-user custom grant, custom-role editor or second assigned role is created.

PARTICIPATION_RULE:
Agency ADMIN review, amendment and bounded absent-day creation do not require the ADMIN to participate as a personal Rep. Optional ADMIN own-Rep participation remains a separate OWN_REP context and must never be substituted for selected-rep agency authority.

TARGET_RULE:
Every selected affected rep must be resolved by the server as an ACTIVE OPERATIONAL non-TEST Rep in the ADMIN actor's agency. An inactive, test, missing, ambiguous, cross-agency or unauthorized target fails closed. A selected name, client rep ID, route, query string, cached session or visible row does not confer permission.

SCOPED_HANDOFF:
For the separate working-date and availability read/write exceptions, follow B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY with the current ADMIN actor, compatible scope and eligible same-agency target. B087's proposed bounded selected-month planning exception permits future calendar declarations only; it does not change the nonfuture Activity creation/amendment limits here. B087_GOAL_AND_POSITION_AMENDMENT controls calendar intent, availability and projection effects. This pointer does not redefine calendar actions as Activity CREATE/AMEND, widen B086's Activity workflow or grant broader access.

---

SECTION_ID: B086_AGENCY_ADMIN_ACTIVITY_READ_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY

READ_RULE:
An ADMIN with current valid VIEW_REP_ACTIVITY and compatible ALL_REPS scope may read the selected eligible rep's Activity rows, including older dates, only through a separately authorized server boundary. The server rechecks current actor admission, role assignment, capability, agency and target on each request. The existing own-Rep read path must not be widened by accepting a client-selected owner parameter.

OUTPUT_RULE:
Selected-rep Activity is an ADMIN review context, not the ADMIN's personal Home, Goals or Stats identity. It does not authorize Leaderboard, Operating Overview, report, export, competition, integration, or another shared feed. REP sessions never receive the selected-rep control or other-rep rows.

PROTECTED_RULE:
Read failure, incomplete pagination, revocation or a target/context change must not become an editable empty day, zero result or stale cross-target display. A selection change must protect pending edits and clear prior target readback before presenting the new target.

SCOPED_HANDOFF: The independent B060/B087 selected-ADMIN Stats consumer may reuse this already-authorized selected Activity read after its separate adoption and invocation. It does not reinterpret the Activity selector as personal identity or create a shared feed. Explicit contextual Activity navigation follows B087's guarded exception; existing actor, target, date, read/write and audit boundaries remain.

---
SECTION_ID: B086_AGENCY_ADMIN_AMENDMENT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ADMIN_ACTIVITY_AMENDMENT

ACTION_RULE:
An ADMIN write requires current valid AMEND_ACTIVITY with ALL_REPS scope, its VIEW_REP_ACTIVITY prerequisite, actor/agency/target eligibility and Activity validation on every request. It may correct an eligible selected rep's existing present or past effective Activity row, including a month outside the self-edit window. The separately bounded create rule below may establish one absent past or current day for that rep; future dates, bulk backfill and unrestricted repair remain excluded.

CORRECTION_RULE:
An ADMIN change to another rep's Activity is an elevated action, not self-entry. The same-page Activity interface must make the selected affected rep and whether the action creates an absent day or corrects a saved row clear. Viewing a row does not make it editable, and changing the selector cannot silently save under a different rep.

REVISION_RULE:
An existing-row amendment requires the exact observed revision. An absent-day create requires an explicit expected-absent precondition rather than a fabricated revision. Stale, conflicting, revoked, unauthorized, invalid or uncertain requests fail closed or reconcile before retry; an ADMIN may not silently overwrite a rep's later save. Local drafts and autosave remain scoped to actor, agency, affected rep, effective date and create-versus-amendment origin.

ACCEPTANCE_FENCE_RULE:
At the authoritative acceptance boundary, current actor admission, locked ADMIN role, VIEW_REP_ACTIVITY and AMEND_ACTIVITY capabilities, actor/target agency match, target ACTIVE OPERATIONAL non-TEST eligibility, the B084 target deletion fence and the applicable exact-revision or expected-absent condition must be revalidated with the mutation. A preflight check, selected UI context or earlier session result is insufficient. Revocation, lifecycle change, deletion race, concurrent row edit or concurrent Rep/Admin creation before acceptance fails closed without creating or replacing official Activity.

---

SECTION_ID: B086_AGENCY_ADMIN_ABSENT_DAY_CREATE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ADMIN_ABSENT_DAY_CREATION

CREATE_RULE:
An individually selected, currently eligible Rep's genuinely absent nonfuture Activity day may be created by a currently authorized agency ADMIN through a separate server-checked create action, including an older locked month. A saved zero-only row is present history and remains an amendment target, not an absent day. An incomplete, failed, unauthorized or stale read must not be treated as proof of absence.

DATE_DECISION_RULE:
For an otherwise eligible selected Rep, ADMIN creation of a genuinely absent day has no additional earliest historical cutoff: any valid past or current effective Activity date may be selected, including an older locked month. Existing date validation and target eligibility still apply. Future dates remain blocked. No client or server may invent a cutoff from a Rep name, current status, page month, or the self-edit window.

ZERO_AND_DETAIL_RULE:
An empty or zero-only form must not create an official row. Meaningful text detail alone may create a preserved, audited row, but does not make the day active; only an accepted positive numeric Activity value does so under B085. Existing validation and required detail rules still apply.

ABSENCE_AND_RETRY_RULE:
The authoritative transaction must read the affected rep/date row and accept CREATE only while that row is absent, with the actor, agency, capability, target eligibility and deletion fence checked in the same transaction. If a Rep or another Admin creates the date first, reject the stale create as a conflict, keep pending values and require fresh readback; never convert the create into an overwrite. An uncertain response may be confirmed only by matching the exact accepted actor, affected rep, date, submitted values and immutable CREATE receipt, not by matching values alone.

RECOVERY_RULE:
Pending device recovery must distinguish expected absence from an observed saved-row revision. Recovery after reload requires fresh actor/target authorization and authoritative readback; a newly present row becomes an explicit conflict or exact-receipt reconciliation, never an automatic amendment. Existing account, agency, rep, date, retention, sign-out and confirmed-cleanup safeguards remain.

---

SECTION_ID: B086_AMENDMENT_TRACE_AND_CONFLICT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- AGENCY_ADMIN_ABSENT_DAY_CREATION
- ACTIVITY_AUDIT_TRACE_DISPLAY_BOUNDARY

TRACE_RULE:
Every accepted ADMIN create or amendment must preserve immutable initiating actor identity and role/capability context separately from the affected rep, agency, effective date, action category, submitted values, resulting official values and revision, confirmation outcome and timing. An amendment retains prior official values and revision plus correction lineage; a CREATE records prior state as ABSENT without inventing zero values or a prior revision. Rejected or uncertain attempts retain the failure context required by owning Activity audit source. A saved ADMIN action must never appear historically as if the rep performed it.

HISTORY_RULE:
Prior official values where present, traces, operational-history markers and rep identity are preserved. Zero-as-blank projection under B085 is not deletion or erasure of an ADMIN create or amendment. Shared outputs remain outside this slice and must not ingest an unapproved selected-rep feed.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- AGENCY_ADMIN_ABSENT_DAY_CREATION

ACCEPTANCE_CRITERIA:
- REP requests for another rep, forged selected IDs and cross-agency targets are denied on read and write.
- ADMIN without personal Rep participation can use agency review only after current role/capability verification; own-Rep participation grants no cross-rep authority by itself.
- Missing, inactive, TEST, revoked and unauthorized actors or targets fail closed without leaking a row or accepting a write.
- Transaction-time revocation, target lifecycle/deletion-fence changes and row revision races fail closed even when preflight or UI checks had passed.
- Older-month amendments and individually selected absent-day creates require AMEND_ACTIVITY, validation and explicit affected-rep context; an eligible ADMIN create has no extra historical cutoff but future dates remain blocked.
- An absent-day CREATE fails on concurrent Rep/Admin creation, keeps the pending draft and records prior state as ABSENT; a saved zero-only row remains revision-checked history.
- Empty and zero-only forms do not create a row; accepted meaningful note-only records remain non-active under B085.
- Concurrent rep/Admin edits, stale revisions, retries and uncertain outcomes never silently overwrite newer official values.
- Accepted ADMIN creates and amendments retain actor-versus-owner, accurate absent or prior state, resulting values, date, outcome and lineage; personal rows and history remain reconstructable.
- Synthetic tests cover selector changes with pending drafts, account switch, Admin session revocation and normal REP self-only behavior.
- No permission is granted to a live account and no production Activity record is written by source validation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STANDARD_ROLE_ACTIVITY_SCOPE_SEPARATION
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- AGENCY_ADMIN_ABSENT_DAY_CREATION

RULE_TYPE: INVARIANT
RULE_ID: B086_ADMIN_AMENDMENT_REQUIRES_SERVER_ACTION_AUTHORITY
APPLIES_TO:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- AGENCY_ADMIN_ABSENT_DAY_CREATION
STATEMENT: Agency ADMIN visibility, bounded absent-day creation and amendment require separate current server-verified capabilities and same-agency affected-rep eligibility; a create is expected-absent and an amendment is revision-checked, with traceable actor-versus-owner lineage never inferred from role label or selected UI context.
RATIONALE: A broad Activity selector must not become impersonation or a silent path to rewriting another rep's operational truth.
ENFORCEMENT: Once this ACTIVE amendment is merged to main and implementation execution is authorized, test actor, target, capability, date, revision, audit and denied-path behavior on every server boundary; source status alone grants no live permission, merge, deployment or production-data authority.
