DOC_ID: ZPE-BUILD-091
DOC_TITLE: People Dialog Save and Position Timing Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-11-05
LAST_UPDATED: 2026-11-05
LAST_APPROVED: 2026-11-05
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- PEOPLE_DIALOG_DRAFT_AND_SAVE
- PERSON_POSITION_ASSIGNMENT_TIMING

OWNS:
- B091_SCOPED_CHANGE_AND_ADOPTION
- B091_DIALOG_PRESENTATION
- B091_POPUP_DRAFT_AND_ATOMIC_SAVE
- B091_POSITION_AND_MONTHLY_GOAL_TIMING
- B091_CONNECTED_VALIDATION
- B091_FINAL_RULE

DOES_NOT_OWN:
- ROLE_OR_PERMISSION_EXPANSION
- LINKED_EMAIL_REPLACEMENT
- GOAL_FORMULAS_OR_DAILY_CUTOFF
- PRIVATE_PLANNER_RULES
- POSITION_DEFINITION_TIMING
- HISTORY_DELETION_OR_LIVE_DATA_MUTATION
- MERGE_OR_DEPLOYMENT_APPROVAL

DEPENDS_ON:
- ZPE-004
- ZPE-BUILD-077
- ZPE-BUILD-084
- ZPE-BUILD-087
- ZPE-BUILD-090

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- PEOPLE
- SCOPED_AMENDMENT
- ATOMIC_SAVE
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B091_SCOPED_CHANGE_AND_ADOPTION
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- PEOPLE_DIALOG_DRAFT_AND_SAVE
- PERSON_POSITION_ASSIGNMENT_TIMING

SOURCE_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT.
AMENDS:
- ZPE-BUILD-090.B090_PEOPLE_TABLE_AND_PERSON_DIALOG
- ZPE-BUILD-090.B090_PERSON_GOALS_FACET_HANDOFF
- ZPE-BUILD-090.B090_VALIDATION_AND_ADOPTION_GATE
- ZPE-BUILD-077.UNIFIED_SAVE_AND_OFFICIAL_COMPLETION_BOUNDARY
- ZPE-BUILD-077.AGENCY_SETUP_TRUTH_AND_PROPAGATION_BOUNDARY
- ZPE-BUILD-084.B084_RELIABLE_EDIT_AND_RECOVERY_BOUNDARY
- ZPE-BUILD-084.B084_WORKSPACE_AND_ACCESSIBILITY_BOUNDARY
- ZPE-BUILD-087.B087_GOAL_AND_POSITION_AMENDMENT
SUPERSEDES: Only the declared requirements for separate person Goals commands, tab-switch save guards, saved-Rep-only goal drafting, and a shared current/next-month choice for person Position assignment and individual monthly goals. No whole-document supersession.
CONFLICTS_WITH: B090 requires a confirmed participation Save before showing Rep goal controls, separate goal commands, and a Save/Discard/Stay guard on tab switch. Its shared current/next timing permits a person Position change to remain ineffective until next month. This candidate replaces exactly those behaviors after adoption.
OVERRIDE_TYPE: SCOPED_REPLACEMENT_AFTER_SEPARATELY_APPROVED_ADOPTION_MERGE.
MIGRATION_REQUIRED: Preserve existing identities, dated histories, future entries, individual overrides, receipts, attribution and audit. No live backfill, stored-value deletion, provider/account change or production mutation is authorized by this candidate.
VALIDATION_REQUIRED: Source grammar, affected routing, vocabulary, complexity and governance evidence; independent exact-head source review; then authorized synthetic transaction, connected-page and rendered-browser validation described in B091_CONNECTED_VALIDATION.
ACCEPTANCE_CRITERIA: B091_CONNECTED_VALIDATION.ACCEPTANCE_CHECK.
INTEGRATION_TARGET: The exact AMENDS sections above. B089 and GOALS-001 remain the owners of daily cutoff, resolution and private planning. Existing authorization, identity, lifecycle, deletion proof and competition capture rules remain controlling.
EXPIRATION_CONDITION: Provisional ACTIVE amendment on this approved adoption branch; current main remains controlling until the separately approved reviewed adoption merge. After that merge, this scoped amendment applies until integrated or superseded; relevant owner-source drift requires renewed review.

PREPARATION_RECORD: Jesse's verified parent task on 2026-11-05 requested correction of the deployed People popup and connected behavior, including one popup-wide Save and current-month Position changes. It authorizes preparing this candidate, presentation corrections and validation, not source promotion, merge, deployment or live data writes. The skeleton was reviewed independently before full creation. Local validation and candidate status do not change main's current truth.

SOURCE_ADOPTION_DECISION: On 2026-11-05 Jesse explicitly approved promoting and normally merging B091 as the controlling design in verified parent task 01a1a9ce-6623-737d-b35b-8bc9de1a1006. This approves the provisional ACTIVE metadata, necessary owner and discovery routes, reviewed PR update and normal adoption merge without bypass. Main remains current truth until that merge.
IMPLEMENTATION_HANDOFF: After the approved source merge, refresh this exact source and continue the already authorized People and Goals correction, including atomic popup Save and current-month person Position assignment. Source adoption does not approve runtime publication, runtime merge, deployment or live customer data writes.

---

SECTION_ID: B091_DIALOG_PRESENTATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PEOPLE_DIALOG_PRESENTATION

SCOPED_RULE:
Keep the People table and Profile, Access and Goals tabs. Use concise field labels and actionable errors. Remove repeated setup summaries, generic setup banners, static connection steps, saved-history display and duplicated unconfigured goal summaries. Required labels appear only while the relevant field is empty; validation and accessible required semantics remain. The popup header, person title and X remain visible while the body scrolls, as does the bottom Save changes and Discard bar at desktop, narrow and short viewport sizes.

SCOPED_RULE:
Profile contains approved Google email and an inline Linked, Unlinked or Invalid status derived from actual provider binding and validated errors. Entered email does not claim a link, and bound email remains read-only. Optional Rep participation uses a compact Create rep profile checkbox with a question control whose help is exactly: "Personal Activity, Home, Goals and Stats become available after eligible setup is saved." Show the Rep name field when participation is selected. The requested checkbox label describes participation only: checking it must reuse an eligible validated preserved Rep identity when one exists; it grants no replacement, remapping or automatic lifecycle reactivation authority. Access shows the role choice without inventing Manager responsibilities or repeating optional participation as a Manager role description.

---
SECTION_ID: B091_POPUP_DRAFT_AND_ATOMIC_SAVE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PEOPLE_DIALOG_DRAFT_AND_SAVE

SCOPED_RULE:
Profile, Access, Position and individual monthly Sold Allstate Items edits form one person-dialog draft. Switching tabs retains all entries and does not prompt a save. The persistent footer serves every tab. X, Escape, backdrop close, person change and navigation offer Save, Discard or Stay when entries are unsaved. Save continues departure only after confirmation. Discard removes local unsaved intent; it never compensates or reverses a confirmed write. An in-flight or uncertain command cannot be discarded or resubmitted under a new identity to evade confirmation.

SCOPED_RULE:
One server-controlled command validates the complete changed intent and commits all changed facets atomically, retaining each facet's current permission, agency, expected version, dependency and audit checks. No separately committed sequence may claim popup-wide success. Read and validate all dependencies before writes; invalid fields, stale versions, calendar rollover, changed Position dependencies, lost authority or inconsistent identity cause no facet to commit. Only changed facets write, advance their versions or emit their corresponding audit. A Goals-only Save must not advance setupVersion, rewrite setup, or invalidate pending first-sign-in authorization. A Profile-only Save must not rewrite position or individual-goal histories. Existing protected setup, provider binding, exact mapping, last-effective-Admin and deactivation safeguards remain.

SCOPED_RULE:
The request binds the original actor, target, changed facet intent, relevant expected versions and effective months in a canonical versioned fingerprint with an idempotent receipt. Distinguish composite intent from existing setup-only receipt semantics; do not reinterpret old requests or require a live receipt migration. A lost response retains the exact submitted request and later local edits until authenticated readback or replay confirms its outcome. Replay cannot repeat writes or audit, bypass newly revoked authority, or silently replace newer saved values. A confirmed commit followed by a failed projection refresh is reported as saved with refresh unavailable; later confirmation must not submit the mutation again.

SCOPED_RULE:
An Admin may stage Position and monthly goal values alongside enabling an eligible new Rep profile. These are editor-only previews until the composite Save confirms; they grant no personal admission, official saved-goal state, Rep-scoped read or action authority. The server derives and validates the exact same-user Rep identity inside the protected transaction, including a newly created eligible identity, rather than accepting a client-selected Rep. A draft checkbox cannot select another Rep, create an official read context or bypass incomplete setup. If participation is turned off before saving, protect the staged edits for review and require an explicit discard or restored participation; do not commit orphaned goals or silently lose entries. Ineligible or revoked participation prevents the combined write, with the full draft retained.

---

SECTION_ID: B091_POSITION_AND_MONTHLY_GOAL_TIMING
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSON_POSITION_ASSIGNMENT_TIMING
- INDIVIDUAL_MONTHLY_GOAL_ENTRY

SCOPED_RULE:
Changing or clearing a person's Position applies to the current whole agency month, including when saved midmonth, without proration. Position has one selector with a blank no-assignment option and no current/next timing control. This exception concerns person assignment only. Position definition and default edits retain B087's existing dated timing; Position daily and fallback monthly goals resolve through the existing month-specific contract. The individual monthly Sold Allstate Items override retains its own this-month or next-month choice. Blank means position fallback, explicit zero remains zero, and a missing value is not fabricated as zero.

SCOPED_RULE:
Preserve all other dated entries, including future Position assignments and individual overrides. If a later saved assignment will change the current selection in a future month, disclose that specific upcoming change concisely when editing; removing the history display must not conceal its practical effect or silently erase it. Current-month assignment never rewrites historical months. Daily thresholds come from the dated Position under B089's unchanged fixed launch-month daily-goal cutoff; no new individual daily editor, cutoff change, computation change or private-planning rule follows from this amendment. Existing captured competition goals and finalized results remain immutable under their owners.

---
SECTION_ID: B091_CONNECTED_VALIDATION
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- PEOPLE_DIALOG_VALIDATION

ACCEPTANCE_CHECK:
- Render the complete popup using synthetic existing and newly enabled Rep flows; freely switch tabs, save once, reopen, return to the table and refresh. Saved current-month Position and monthly override must agree across those reads.
- Verify desktop, narrow and short viewports, long names, scrolled content, keyboard focus, X, footer, backdrop, Escape and navigation guards; the close and Save/Discard controls remain visible and usable.
- Verify unchanged linked email protection, actual provider status, empty-only required labels, same-agency permissions, exact mapping, last-Admin protection, deactivation and personal-planner privacy.
- Verify atomic rollback for invalid goals after valid profile edits, concurrent setup or goal/default version changes, calendar rollover and authority revocation. No partial success or mixed saved projections may be claimed.
- Verify original request replay after lost response, legacy setup receipt compatibility, no duplicate audit, post-confirmation read failure, edits made during a request, and preservation of every still-unsaved field.
- Verify Goals-only Save leaves setupVersion and pending onboarding authorization intact; Profile-only Save leaves dated goals intact; a no-op Save writes nothing.
- Verify staged new-Rep goals have no official read or personal access before confirmation, use the server-derived identity on commit, and survive rejected saves without affecting another Rep.
- Verify blank Position, blank individual fallback, explicit zero, future dated assignments, historical individual daily overrides and existing dated audit remain distinct and preserved.
- Verify the new composite writer participates in existing B084 no-history-deletion evidence and concurrency fences; newly created assignment or goal history blocks deletion. Do not infer coverage from the prior writer.
- Exercise connected Home, Goals, Activity and Stats reads after saving, including actor-context refresh and shared goal invalidation; compare current and selected historical-month resolution. Verify competition capture consumes the same dated resolver while existing snapshots remain unchanged.
- Preserve exact command, browser, build and independent-review results, including gaps. Isolated unit tests do not establish connected-page success or live production correctness.

---

SECTION_ID: B091_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- PEOPLE_DIALOG_AMENDMENT_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B091_ADOPTION_PRECEDES_CONFLICTING_RUNTIME
APPLIES_TO:
- PEOPLE_DIALOG_DRAFT_AND_SAVE
- PERSON_POSITION_ASSIGNMENT_TIMING
STATEMENT: This branch's provisional ACTIVE status does not replace current main truth before its approved reviewed adoption merge. After that merge B091 controls only its declared amendment scope. Refresh the already authorized implementation against merged source before conflicting runtime work; presentation fixes and validation conforming to current source may continue.
RATIONALE: Requested workflow corrections must remain traceable without silently changing current source or treating tests as approval.
ENFORCEMENT: Keep source adoption, runtime review, merge and deployment decisions separate. No live account, access, customer data, IAM, unrelated feature or repository audit is authorized by this candidate.
