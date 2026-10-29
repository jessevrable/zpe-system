DOC_ID: ZPE-BUILD-085
DOC_TITLE: Activity Entered-Day Semantics and Autosave Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 0.5
CREATED_DATE: 2026-10-22
LAST_UPDATED: 2026-10-29
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PERSONAL_ACTIVITY_ENTERED_DAY_SEMANTICS
- ZERO_AS_BLANK_ACTIVITY_INPUT
- CONFIRMED_ACTIVITY_AUTOSAVE_AND_PENDING_EDIT_RECOVERY

OWNS:
- B085_SCOPED_AMENDMENT_CONTROL
- B085_ENTERED_DAY_AND_ZERO_BOUNDARY
- B085_AUTOSAVE_COMPLETION_AND_FAILURE_BOUNDARY
- B085_PENDING_EDIT_RECOVERY_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- ACTIVITY_METRIC_BUSINESS_DEFINITIONS
- AGENCY_WORKDAY_OR_PYRAMID_WEIGHTING
- GOAL_TARGETS_OR_COMPETITION_SCORING
- CROSS_REP_ACTIVITY_VISIBILITY_OR_AMENDMENT
- EXISTING_ACTIVITY_ROW_MIGRATION_OR_DELETION
- LOCAL_DEVICE_SECURITY_GUARANTEE
- SOURCE_PROMOTION_MERGE_OR_DEPLOYMENT

DEPENDS_ON:
- ZPE-SPEC-1
- ZPE-004
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-003
- ZPE-BUILD-073
- ZPE-TIME-001

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
- 10-domains/activity/ZPE-ACTIVITY-004_ACTIVITY_CORRECTION_AND_SUPERSESSION_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-005_ACTIVITY_AUDIT_AND_TRACE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-088

TAGS:
- SCOPED_CHANGE
- ACTIVITY
- AUTOSAVE
- ZERO_AS_BLANK
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B085_SCOPED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- PERSONAL_ACTIVITY_ENTERED_DAY_SEMANTICS
- CONFIRMED_ACTIVITY_AUTOSAVE_AND_PENDING_EDIT_RECOVERY

WORK_TYPE: SOURCE_DOCUMENT_MODIFICATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS:
- ZPE-ACTIVITY-001.ACTIVITY_INPUT_BOUNDARY_RULES
- ZPE-ACTIVITY-001.ACTIVITY_OFFICIAL_COMPLETION_RULES
- ZPE-ACTIVITY-001.ACTIVITY_FAILURE_BOUNDARY_RULES
- ZPE-ACTIVITY-001.ACTIVITY_REFRESH_BOUNDARY_RULES
- ZPE-ACTIVITY-003.ACTIVITY_STATE_CATEGORY_RULES
- ZPE-BUILD-073.CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS
- ZPE-BUILD-073.PERSONAL_CALCULATION_IMPLEMENTATION_REQUIREMENTS
- ZPE-BUILD-073.PROTECTED_STATE_IMPLEMENTATION_REQUIREMENTS
OVERRIDE_TYPE: EXTEND
CONFLICTS_WITH: NONE. B073 distinguishes accepted zero-valued rows from missing rows but does not define this entered-day predicate; that record and provenance distinction remains intact.
SUPERSEDES: NONE within other source. This ACTIVE amendment adds an entered-day classification without replacing B073's accepted-row-versus-absent-row rule.
MIGRATION_REQUIRED: NO. Existing accepted rows and traces remain in place; a compatibility read projection applies the new entered-day meaning after adoption.
VALIDATION_REQUIRED: Source grammar, routing, governance, complexity, exact-head independent review, and synthetic Activity, Home, Goals, Stats, save-conflict, recovery and browser regressions before implementation publication.
ACCEPTANCE_CRITERIA: Numeric zero is blank-equivalent for Activity entry and entered-day classification; only a positive numeric metric makes a day entered; official save feedback follows confirmed latest values; pending edits remain recoverable only within authorized account and target context; existing history is not rewritten.
INTEGRATION_TARGET: ZPE-ACTIVITY-001 workflow, ZPE-ACTIVITY-003 state, and ZPE-BUILD-073 production Activity implementation boundaries.
EXPIRATION_CONDITION: This ACTIVE scoped amendment controls only its declared AMENDS scope once merged to main, until explicitly integrated or superseded under ZPE-002.

SOURCE_STATUS_BOUNDARY:
This ACTIVE scoped amendment controls only its declared AMENDS scope once merged to main. Its status does not approve this PR's merge, deployment, production writes, migration, deletion, or any live permission change.

HISTORICAL_CANDIDATE_APPROVAL:
APPROVAL_SCOPE: Owner-requested source candidate and implementation planning for the stated Activity zero, entered-day, autosave and temporary recovery scope.
APPROVED_BY: Jesse through the verified parent task; owner message Sentinel_07a78f82b40881918f5f2d3e9f8adc51.
APPROVED_DATE: 2026-10-22
PLANNING_USE_LIMIT: This earlier approval covered isolated source and implementation candidates, synthetic validation, independent review and draft PR preparation; it did not itself adopt source or approve merge.
CURRENT_TRUTH_LIMIT: Historical DRAFT planning use did not alter ACTIVE Activity rules or grant production authority.
HISTORICAL_PLANNING_EXPIRATION: The planning-use block ended with the separate source-adoption decision below.

SOURCE_ADOPTION_DECISION:
Jesse separately approved promoting the agreed B085 and B086 rule scope from DRAFT to ACTIVE and updating related routing and references on 2026-10-22 at 19:41 UTC through the verified parent task; owner message Sentinel_3ebe8d819f548191bc7c96afdc1f25e7. This records the human source-adoption decision, not a merge decision.
SOURCE_ADOPTION_SCOPE: Promote only the reviewed zero-as-blank entered-day, confirmed autosave and bounded pending-edit recovery amendment, with B073 and owning Activity precedence made explicit.
SOURCE_ADOPTION_LIMIT: No merge, deployment, live permission or data change, migration, deletion, quote definition, pyramid calculation or other product expansion follows from this decision.

SKELETON_CHECKPOINT:
The adoption retains B085's DOC_ID, CHANGE type, build-readiness path, owner, declared scope, dependencies, non-owned areas and implementation test gates. It changes DRAFT to ACTIVE, records the separate owner decision, updates affected Activity/B073 amendment pointers and retrieval routes, and preserves accepted-row history and official confirmation safeguards. The earlier candidate approval remains historical. No application code, live state or merge is changed by this checkpoint.

SCOPED_AMENDMENT:
The separately gated B087 full-day OOO editing candidate extends only autosave eligibility and paused pending-edit handling in B085_AUTOSAVE_COMPLETION_AND_FAILURE_BOUNDARY and B085_PENDING_EDIT_RECOVERY_BOUNDARY. It does not redefine entered days, zero-as-blank, stored zero rows, positive accepted Activity, actuals, recovery ownership, expiry, or source promotion. The new business-state lock requires separate source adoption and runtime invocation.

---

SECTION_ID: B085_ENTERED_DAY_AND_ZERO_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSONAL_ACTIVITY_ENTERED_DAY_SEMANTICS
- ZERO_AS_BLANK_ACTIVITY_INPUT

ENTERED_DAY_RULE:
An affected rep's effective Activity date is an entered or active Activity day only when at least one accepted numeric Activity input metric has a value greater than zero. This includes accepted premium input values and does not change existing validation or establish a new premium-only entry rule. Zero and an empty field are equivalent for Activity entry meaning. Text notes or detail alone must be preserved but do not make a day active.

PRESERVATION_RULE:
An accepted row with no positive numeric metric remains a real historical row with its identity, revision, actor, affected rep, detail, trace and operational-history markers. It projects as Not entered for personal day and saved-day presentation but must not be deleted, migrated, silently voided, or mistaken for a failed read. A saved row and an absent row remain distinguishable to authorization, revision, audit and recovery logic.

CLEAR_RULE:
Changing a previously positive numeric metric to zero or blank is a substantive full-row update requiring the current write permission, validation, expected revision and accepted trace. Other positive values and all existing meaningful detail are preserved. Clearing the final positive metric changes the personal entered-day classification only after the update is confirmed.

DETAIL_RULE:
Zero is not a completed premium detail when a positive sale requires that detail. A row containing text or detail but no positive numeric Activity metric remains non-active and must expose its retained detail for review; it must not be silently discarded or classified as a positive Activity day.

CALCULATION_RULE:
Personal Activity, Home, Goals and Stats must apply the same entered-day predicate to day counts, no-data state, charts and progress presentation. Numeric metric totals still use accepted current values. Scheduled eligible workdays and remaining-workday pace must not be replaced with entered-day counts or improved by a missing day. This amendment does not define pyramid weights, official goal formulas or compensation behavior.

PROTECTED_STATE_RULE:
Unavailable, incomplete, unauthorized, stale or failed reads remain protected. Zero-as-blank must never turn a failed read into a successful empty month or an editable blank day.

SCOPED_AMENDMENT:
The B060 report-aligned Stats and COMP-002 consumption exception does not change this entered-day or Activity input predicate. Successful missing/unentered Activity contributes zero to those statistical outputs, while reporting coverage and explicitly labelled entered-day samples still require a positive accepted metric. B087 applies the same confirmed-empty zero numerator only to shared current-month official Home/Stats projected finish with valid required inputs and positive elapsed capacity. Neither exception makes a missing date entered, creates an Activity row, clears an action-needed detail or turns a failed read into zero. Personal Activity day/saved-row presentation, unlisted Home pace, private planning and historical pyramid behavior remain unchanged. No field-presence metadata or historical backfill is introduced.

---

SECTION_ID: B085_AUTOSAVE_COMPLETION_AND_FAILURE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CONFIRMED_ACTIVITY_AUTOSAVE_AND_PENDING_EDIT_RECOVERY
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY

AUTOSAVE_RULE:
Autosave may submit only validated, authorized, changed row snapshots. A bounded pause or field departure may trigger a save, but each affected rep/date must serialize and coalesce submissions so a stale response cannot erase newer local edits. A new unsaved all-blank day does not create an official zero row merely because focus left a field.

CONFIRMATION_RULE:
The interface may say Saved only for the latest values confirmed by the official mutation boundary. Saving, local pending, invalid, failed, offline, unconfirmed and conflict states remain distinguishable. A confirmed earlier snapshot does not clear or label a newer edit Saved.

FAILURE_RULE:
Failed or uncertain writes retain the pending values and show an actionable status. An uncertain write must be reconciled against authoritative readback before retry; a stale-revision conflict requires explicit user review, not silent overwrite. Departure protection remains while values or write outcomes are pending.

OFFICIALITY_RULE:
Debounce timers, local persistence, optimistic display, blur, navigation, client validation and a sent request are not official completion. Actor, affected rep, effective date, accepted values, revision and trace remain bound to the confirmed mutation.

SCOPED_AMENDMENT:
After adoption of B087's OOO editing consumer, do not submit a pending row while its current verified date is full-day OOO or its required availability cannot be confirmed. Keep the draft and existing saved values, display the paused reason and preserve ordinary save/conflict/uncertain/departure protection; a disabled input, changed availability or confirmed calendar response is not Activity completion. For dates selected for OOO, settle pending, invalid, saving, uncertain or conflicted Activity through its existing explicit flow before applying availability. Do not silently save, clear, discard or relabel those values as Saved. A response from a prior account, agency, Rep, month or date cannot unlock or confirm the new context. Once availability is restored, recheck authoritative Activity revision and all normal write conditions before autosave or explicit save can resume.

---

SECTION_ID: B085_PENDING_EDIT_RECOVERY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CONFIRMED_ACTIVITY_AUTOSAVE_AND_PENDING_EDIT_RECOVERY

RECOVERY_RULE:
Temporary device recovery may retain only pending Activity edits and minimal scope metadata for a bounded seven-day period. It stores no credentials, session tokens or permission grants. Its key must distinguish authenticated user, agency, affected rep and effective date. Confirmation purges only the exact confirmed snapshot and preserves any newer pending edit for that same scope. Sign-out purges the signed-out user's pending records.

REAUTHORIZATION_RULE:
After reload or a new session, recovery is not displayed or applied until the same user is freshly authenticated and currently authorized for that agency, affected rep, date and action. Changed, revoked, inactive or ambiguous context blocks restoration and purges pending records whose ownership or authority cannot be re-established. Expired records are removed without display. Recovery must compare with current authoritative row and revision before an edit becomes eligible for save; a mismatch requires explicit conflict review.

DEVICE_LIMIT:
Temporary local recovery does not protect pending values from another local device user, browser-profile access, private-mode clearing, storage eviction, or a crash before the recovery write completes. The interface must not promise guaranteed abrupt-close or offline saving.

SCOPED_AMENDMENT:
A confirmed OOO business-state lock alone is not identity or role revocation and must not purge legitimate pending edits. Within the existing reauthorized user/agency/Rep/date scope and seven-day limit, retain them for review without submitting while OOO; preserve an explicit safe discard path and availability-restoration path. Actual ownership/authority loss, sign-out and expiry retain their existing purge boundaries. On restoration or return to another pending month, verify that date's current scoped availability and authoritative Activity revision, not the currently visible month's calendar, before a recovered edit becomes eligible to save. If availability changes in another tab or during an in-flight write, reconcile the official outcome and retain any newer draft instead of manufacturing confirmation or deleting it.

UNIFIED_ACTIVITY_CONTEXT_SWITCH_RECOVERY:
The common ADMIN/own-Rep table must preserve existing recovery boundaries across Rep selection and historical month changes. Do not switch target or reset its month until the existing pending-change guard permits departure. Never auto-save, discard, purge or reclassify a pending edit merely to change Rep/month. A cancelled switch preserves prior context and work. Save/readback/uncertain/conflict state remains fenced by actor, agency, affected Rep, month/date and own/admin operation origin; a stale completion cannot become the new context's saved state. After an accepted Rep change, display the current agency month rather than carrying a previous target's historical month. OOO locking/restoration does not weaken these boundaries.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- PERSONAL_ACTIVITY_ENTERED_DAY_SEMANTICS
- CONFIRMED_ACTIVITY_AUTOSAVE_AND_PENDING_EDIT_RECOVERY

ACCEPTANCE_CRITERIA:
- New zero-only input stays Not entered without creating a row; legacy accepted zero-only rows retain history while projecting as Not entered.
- Mixed positive and zero values retain the positive Activity, with zero fields blank-equivalent.
- Clearing the last positive value uses revision-checked update and preserves notes, detail, trace and operational-history markers.
- A zero required premium remains action-needed; detail-only rows remain inspectable and non-active.
- Activity row counts, Home today state and entered-day samples share the positive-metric predicate. B060/COMP-002 report-aligned Stats uses zero-filled totals and daily averages after a confirmed empty read, preserving a zero entered-date coverage count and all elapsed weighted scheduled capacity. B087 shared current-month official Home/Stats projected finish uses that zero numerator with valid goal/calendar inputs and positive elapsed capacity. Failed reads, missing required context and zero denominators remain protected; unlisted Goals/Home/private-planning and historical pyramid behavior are unchanged.
- Rapid edits, edits during an in-flight write, offline failure, uncertain outcome, stale revision, partial multi-day progress, Back and reload never produce a false Saved claim.
- Recovery is bounded to the same reauthorized user, agency, rep and date; sign-out and confirmed save purge pending records; stale or changed account/target context cannot restore.
- Tests use synthetic or isolated nonproduction data only.

SCOPED_AMENDMENT:
- Marking OOO never creates, deletes or zeros Activity, removes retained detail, or purges a legitimate pending draft solely because of the lock.
- OOO selected-date review settles pending/invalid/in-flight/unconfirmed/conflicted work without implicit save or discard; other dates remain independently usable.
- Cross-tab and concurrent calendar/Activity results retain truthful official confirmation, revision conflict handling and newer drafts. Restoring full or partial availability rechecks current scope, date, calendar and row revision before submission, including pending dates outside the visible month.
- Keyboard and read-only presentation expose the OOO state and restoration path without erasing Today, pending, error or conflict distinctions.

UNIFIED_ACTIVITY_RECOVERY_ACCEPTANCE:
- Dirty, invalid, saving, uncertain and conflicted selected-target edits survive declined navigation and remain recoverable under their original origin. Confirmed context switches reset only the new target to current agency month; late responses, reload and repeated commands cannot cross target/month or own/admin lanes.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSONAL_ACTIVITY_ENTERED_DAY_SEMANTICS
- CONFIRMED_ACTIVITY_AUTOSAVE_AND_PENDING_EDIT_RECOVERY

RULE_TYPE: INVARIANT
RULE_ID: B085_PENDING_IS_NOT_OFFICIAL_AND_ZERO_IS_NOT_ENTERED
APPLIES_TO:
- PERSONAL_ACTIVITY_ENTERED_DAY_SEMANTICS
- ACTIVITY_OFFICIAL_COMPLETION_BOUNDARY
STATEMENT: Numeric zero is blank-equivalent for entered-day meaning, and an Activity day becomes entered only after an accepted current row contains a positive numeric Activity metric; neither pending local recovery nor autosave initiation constitutes official completion.
RATIONALE: A saved zero-only row must remain auditable without making an unworked day active, and fast entry must not create false save confidence.
ENFORCEMENT: Once this ACTIVE amendment is merged to main and implementation execution is authorized, validate the common predicate and confirmed-write boundary across every personal consumer; source status alone grants no merge, deployment or production-data authority.
