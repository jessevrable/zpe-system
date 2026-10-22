DOC_ID: ZPE-BUILD-086
DOC_TITLE: Agency Admin Activity Review and Amendment
DOC_TYPE: CHANGE
STATUS: DRAFT
VERSION: 0.1
CREATED_DATE: 2026-10-22
LAST_UPDATED: 2026-10-22
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- STANDARD_ROLE_ACTIVITY_SCOPE_SEPARATION

OWNS:
- B086_SCOPED_AMENDMENT_CONTROL
- B086_STANDARD_ROLE_AND_TARGET_BOUNDARY
- B086_AGENCY_ADMIN_ACTIVITY_READ_BOUNDARY
- B086_AGENCY_ADMIN_AMENDMENT_BOUNDARY
- B086_AMENDMENT_TRACE_AND_CONFLICT_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- CUSTOM_ROLES_OR_DIRECT_USER_PERMISSION_GRANTS
- REP_ACCESS_TO_OTHER_REPS
- MANAGER_OR_VIEWER_ACTIVITY_EXPANSION
- CROSS_AGENCY_OR_INACTIVE_TEST_REP_ACCESS
- BULK_IMPORT_OR_UNRESTRICTED_DATA_REPAIR
- MISSING_DAY_CREATION_OR_BACKFILL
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

RELATED_DOCS:
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-077_AGENCY_SETUP_UNIFIED_USER_SETUP_AND_FIRST_SIGN_IN_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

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

WORK_TYPE: SOURCE_DOCUMENT_CREATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS:
- ZPE-AUTH-004.DEFAULT_ROLE_STARTING_PROFILES
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG
- ZPE-BUILD-062.VISIBILITY_OVERLAY_BOUNDARY
- ZPE-BUILD-062.AMENDMENT_ACTION_OVERLAY_BOUNDARY
- ZPE-BUILD-062.ACTOR_AFFECTED_REP_TRACE_REQUIREMENT
- ZPE-BUILD-073.CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS
- ZPE-BUILD-073.CURRENT_REP_PERSONAL_READ_REQUIREMENTS
- ZPE-BUILD-077.LOCKED_ROLE_TEMPLATE_AND_RUNTIME_SCOPE
OVERRIDE_TYPE: EXTEND
CONFLICTS_WITH: B073's first-slice own-rep-only read/write exclusion and the absence of AMEND_ACTIVITY from the locked ADMIN template are extended only for the explicit agency ADMIN overlay defined here. B083's personal participation and OWN_REP separation remain intact.
SUPERSEDES: Only B073's own-rep exclusivity and AUTH-004's ADMIN default omission of AMEND_ACTIVITY for the explicit same-agency ADMIN overlay after adoption. No B083 personal-context invariant or unrelated authority is superseded.
MIGRATION_REQUIRED: NO for existing Activity rows, trace or Rep IDs. Adding AMEND_ACTIVITY to the locked ADMIN template requires an explicit versioned template and assignment-compatibility transition before any live grant; adoption alone does not mutate an assignment or confer permission.
VALIDATION_REQUIRED: Source grammar, routing, governance, complexity and exact-head independent review; synthetic cross-agency, Rep self-only, target eligibility, older-date, concurrency, audit, session-revocation and browser tests before implementation publication.
ACCEPTANCE_CRITERIA: Only a currently authorized ADMIN may select an ACTIVE OPERATIONAL non-TEST rep in the same agency; view and amendment permissions are checked separately on every server request; older dates use explicit amendment authority; all accepted changes preserve actor, affected rep, before/after and conflict-safe lineage.
INTEGRATION_TARGET: ZPE-AUTH-004 default ADMIN Activity permissions, ZPE-BUILD-062 elevated overlay, ZPE-BUILD-073 production Activity read/write authorization, and Activity correction/audit source.
EXPIRATION_CONDITION: Remains a scoped candidate until separately adopted, integrated, superseded, or rejected under ZPE-002.

SOURCE_STATUS_BOUNDARY:
This DRAFT change does not supply current Activity authority, activate a runtime grant, approve an implementation against unmerged source, or authorize merge, deployment or production-data mutation.

PLANNING_USE_APPROVAL:
APPROVAL_SCOPE: Owner-requested source candidate and implementation planning for standard-role agency ADMIN Activity review and amendment of existing rows, including older locked months.
APPROVED_BY: Jesse through the verified parent task; owner message Sentinel_07a78f82b40881918f5f2d3e9f8adc51.
APPROVED_DATE: 2026-10-22
PLANNING_USE_LIMIT: Only isolated source and implementation candidates, synthetic validation, independent review and draft PR preparation within this stated scope.
CURRENT_TRUTH_LIMIT: DRAFT planning use does not alter ACTIVE role or Activity rules or authorize runtime implementation before separate source adoption, source promotion, merge, deployment, live permission changes or production-data mutation.
EXPIRATION_CONDITION: Planning use ends when this candidate is adopted, rejected or superseded, or when material owner, source, role or agency scope changes require renewed review.

---

SECTION_ID: B086_STANDARD_ROLE_AND_TARGET_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STANDARD_ROLE_ACTIVITY_SCOPE_SEPARATION
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY

ROLE_RULE:
The existing locked REP role retains only current mapped own-Rep Activity read and recent self-edit authority. MANAGER and VIEWER receive no new Activity permission. The locked ADMIN role may receive VIEW_REP_ACTIVITY and AMEND_ACTIVITY with ALL_REPS scope within the actor's agency only after this amendment is adopted and implemented. No per-user custom grant, custom-role editor or second assigned role is created.

PARTICIPATION_RULE:
Agency ADMIN review and amendment do not require the ADMIN to participate as a personal Rep. Optional ADMIN own-Rep participation remains a separate OWN_REP context and must never be substituted for selected-rep agency authority.

TARGET_RULE:
Every selected affected rep must be resolved by the server as an ACTIVE OPERATIONAL non-TEST Rep in the ADMIN actor's agency. An inactive, test, missing, ambiguous, cross-agency or unauthorized target fails closed. A selected name, client rep ID, route, query string, cached session or visible row does not confer permission.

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

---

SECTION_ID: B086_AGENCY_ADMIN_AMENDMENT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ADMIN_ACTIVITY_AMENDMENT

ACTION_RULE:
An ADMIN amendment requires current valid AMEND_ACTIVITY with ALL_REPS scope, its VIEW_REP_ACTIVITY prerequisite, actor/agency/target eligibility and Activity validation on every request. It may correct an eligible selected rep's existing present or past effective Activity row, including a month outside the self-edit window. Future dates and creation or backfill of a missing day remain outside this amendment.

CORRECTION_RULE:
An ADMIN change to another rep's row is a correction or amendment action, not a self-entry update. The same-page Activity interface must make the selected affected rep and elevated action clear. Viewing a row does not make it editable, and changing the selector cannot silently save under a different rep.

REVISION_RULE:
An existing-row amendment requires the exact observed revision. Stale, conflicting, revoked, unauthorized, invalid or uncertain requests fail closed or reconcile before retry; an ADMIN may not silently overwrite a rep's later save. Local drafts and autosave must remain scoped to actor, agency, affected rep and effective date.

---

SECTION_ID: B086_AMENDMENT_TRACE_AND_CONFLICT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
- ACTIVITY_AUDIT_TRACE_DISPLAY_BOUNDARY

TRACE_RULE:
Every accepted amendment must preserve immutable initiating actor identity and role/capability context separately from the affected rep, agency, effective date, action category, prior official values and revision, submitted values, resulting official values and revision, confirmation outcome, timing, and correction lineage. Rejected or uncertain attempts retain the failure context required by owning Activity audit source. A saved Admin amendment must never appear historically as if the rep performed it.

HISTORY_RULE:
Prior official values, traces, operational-history markers and rep identity are preserved. Zero-as-blank projection under B085 is not deletion or erasure of a prior amendment. Shared outputs remain outside this slice and must not ingest an unapproved selected-rep feed.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY
- AGENCY_ADMIN_ACTIVITY_AMENDMENT

ACCEPTANCE_CRITERIA:
- REP requests for another rep, forged selected IDs and cross-agency targets are denied on read and write.
- ADMIN without personal Rep participation can use agency review only after current role/capability verification; own-Rep participation grants no cross-rep authority by itself.
- Missing, inactive, TEST, revoked and unauthorized actors or targets fail closed without leaking a row or accepting a write.
- Older-month amendments to existing rows require AMEND_ACTIVITY, validation and explicit affected-rep context; missing-day creation is excluded.
- Concurrent rep/Admin edits, stale revisions, retries and uncertain outcomes never silently overwrite newer official values.
- Accepted amendments retain actor-versus-owner, prior and resulting values, date, outcome and correction lineage; personal rows and history remain reconstructable.
- Synthetic tests cover selector changes with pending drafts, account switch, Admin session revocation and normal REP self-only behavior.
- No permission is granted to a live account and no production Activity record is written by source validation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- STANDARD_ROLE_ACTIVITY_SCOPE_SEPARATION
- AGENCY_ADMIN_ACTIVITY_AMENDMENT

RULE_TYPE: INVARIANT
RULE_ID: B086_ADMIN_AMENDMENT_REQUIRES_SERVER_ACTION_AUTHORITY
APPLIES_TO:
- AGENCY_ADMIN_SELECTED_REP_ACTIVITY_VISIBILITY
- AGENCY_ADMIN_ACTIVITY_AMENDMENT
STATEMENT: Agency ADMIN visibility and amendment require separate current server-verified capabilities and same-agency affected-rep eligibility; an amendment to another rep's Activity is revision-checked, traceable correction state, never authority inferred from role label or selected UI context.
RATIONALE: A broad Activity selector must not become impersonation or a silent path to rewriting another rep's operational truth.
ENFORCEMENT: After separate source adoption and implementation approval, test actor, target, capability, date, revision, audit and denied-path behavior on every server boundary; this DRAFT document grants no current authority.
