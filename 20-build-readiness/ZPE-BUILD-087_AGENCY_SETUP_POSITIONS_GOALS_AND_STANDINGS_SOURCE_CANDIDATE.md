DOC_ID: ZPE-BUILD-087
DOC_TITLE: Agency Setup Positions Goals and Standings Scoped Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.11
CREATED_DATE: 2026-10-23
LAST_UPDATED: 2026-11-06
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SCOPED_AMENDMENT
- AGENCY_SETUP_SOURCE_ADOPTION_DECISION
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_IMPLEMENTATION_TARGET

OWNS:
- B087_SKELETON_CHECKPOINT
- B087_AMENDMENT_CHANGE_CONTROL
- B087_ADOPTED_SCOPE_AND_STATUS
- B087_SETUP_SURFACE_AMENDMENT
- B087_GOAL_AND_POSITION_AMENDMENT
- B087_AGENCY_ACTUALS_AMENDMENT
- B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY
- B087_LEGACY_ADMIN_READ_COMPATIBILITY_AMENDMENT
- B087_LEGACY_ADMIN_REPORT_SUBMISSION_COMPATIBILITY_AMENDMENT
- B087_SOURCE_ADOPTION_DEPENDENCIES
- B087_REVIEW_AND_IMPLEMENTATION_GATE

DOES_NOT_OWN:
- GOAL_OR_METRIC_TRUTH_OUTSIDE_DECLARED_AMENDMENTS
- CALENDAR_OR_PYRAMID_CALCULATION_OUTSIDE_DECLARED_AMENDMENTS
- ACTIVITY_OR_COMPETITION_TRUTH_OUTSIDE_DECLARED_AMENDMENTS
- ROLE_OR_PERMISSION_AUTHORITY_OUTSIDE_DECLARED_AMENDMENTS
- FIRESTORE_SCHEMA_OR_SECURITY_RULES
- APPLICATION_IMPLEMENTATION_IN_THIS_SOURCE_PR
- PRODUCTION_DATA_OR_MIGRATION
- DEPLOYMENT_OR_MERGE_APPROVAL

DEPENDS_ON:
- ZPE-BUILD-053
- ZPE-BUILD-061
- ZPE-BUILD-063
- ZPE-002
- ZPE-004
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-065
- ZPE-BUILD-077
- ZPE-GOALS-001
- ZPE-OUTPUT-003
- ZPE-ACTIVITY-004
- ZPE-ACTIVITY-006
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-TIME-001
- ZPE-TRUTH-001
- ZPE-COMP-002
- ZPE-BUILD-064
- ZPE-BUILD-059
- ZPE-BUILD-060
- ZPE-BUILD-083
- ZPE-BUILD-086

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-062_ACTIVITY_PERMISSION_OVERLAY_AND_AMENDMENT_AUTHORITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-073_PRODUCTION_ACTIVITY_TRUTH_IMPLEMENTATION_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-061_ACTIVITY_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-063_HOME_SURFACE_IDENTITY_AND_ROLE_CAPABILITY_MODE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-084_AGENCY_SETUP_RELIABLE_SETUP_AND_NO_HISTORY_DELETION_AMENDMENT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/competition/ZPE-COMPETITION-001_COMPETITION_AND_LEADERBOARD_AUTHORITY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-089
- ZPE-BUILD-090
- ZPE-BUILD-091
- ZPE-BUILD-092

TAGS:
- AGENCY_SETUP
- POSITIONS
- GOALS
- STANDINGS
- SCOPED_AMENDMENT
- IMPLEMENTATION_GATE

---

SECTION_ID: B087_SKELETON_CHECKPOINT
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_CREATION_CHECKPOINT

CHECKPOINT_WORK_TYPE: SCOPED_CHANGE_DOCUMENT and source creation for an owner-approved Agency Setup amendment.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; B087 was selected as the next unassigned number after B086 and is recorded as ASSIGNED_ACTIVE in ZPE-BUILD-000 after adoption.
CHECKPOINT_OWNERS: B065 owns Agency Setup page definition; B077 owns its existing bounded implementation tranche; GOALS-001 owns official goals and pyramid goal boundaries; TIME-001 owns calendar classification; AUTH-002 and AUTH-003 own action authority and role/scope separation; OUTPUT-003 owns the existing agency item display floor; COMPETITION-001 owns Leaderboard standings.
CHECKPOINT_INTENT: Record exact scoped source handoffs. The owner approved these rules and the source-only merge; the amendment becomes controlling only after human-reviewed merge.
CHECKPOINT_NON_OWNED_SCOPE: Unlisted current doctrine, runtime behavior in this source PR, storage representation, security rules, deployment, production migration, and live records.
CHECKPOINT_ROUTING: B000 numbering, ZPE-REGISTRY-1, and B002 must identify this ACTIVE scoped amendment and its bounded implementation target only after human-reviewed source merge.

FIRST_PACKAGE_CHECKPOINT: Source document modification of existing B087 and its directly affected owners and routes for standard same-agency ADMIN compatibility, role-aware official Goals management, and shared own-goal consumption by personal Home, Goals and Stats. The preserved owner direction on 2026-10-26 selects the product rule and authorizes source-candidate preparation; the revised source requires separate human adoption and merge before its bounded runtime implementation is invoked. This checkpoint does not approve its own adoption.
FIRST_PACKAGE_NON_GOALS: No new permission vocabulary, custom grants, assignment migration, new storage model, calendar or calculation semantics, agency projection, new Stats ratios, competition implementation, private planner redesign, new Admin Home mode, live data, deployment, IAM or credentials.

FOLLOWUP_CHECKPOINT: The 2026-10-27 owner-requested tweaks extend this same bounded target through source document modification. The read set includes B053/B060/B061/B063/B064/B083/B086, TIME-001, GOALS-001 and AUTH-004. The first delivery step is compact shared Home results, Setup-only reporting, shared header consistency and optional non-working Activity date visibility. A separate runtime delivery step adds durable per-Rep projection working-date choices. Agency forecast numerator and cutoff remain unresolved. This candidate writes no application, storage schema, production data, IAM or deployment artifact and requires separate human source adoption and merge.

CURRENT_REVISION_SCOPE: Local version 1.9 prepares the owner-requested Admin Rep selector on the standard Stats page and guarded explicit Activity context navigation. Existing Stats formulas and period memory, Home/Goals personal identity and all prior source protections remain. Existing AUTH-004 VIEW_REP_STATS plus VIEW_REP_DATA are wired only by a later separately authorized runtime/release; no new permission name or stored assignment migration is proposed.

---
SECTION_ID: B087_AMENDMENT_CHANGE_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- SCOPED_CHANGE_TRACEABILITY
- SOURCE_ADOPTION_BOUNDARY

WORK_TYPE: SOURCE_DOCUMENT_MODIFICATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS:
- ZPE-BUILD-053.REP_HOME_DISPLAY_COMPOSITION
- ZPE-BUILD-060.CALCULATION_METHODOLOGY_BOUNDARY
- ZPE-BUILD-060.REP_STATS_REVISED_ANALYTICS_IDENTITY
- ZPE-BUILD-060.COMPLEX_ANALYTICS_OUTPUT_BOUNDARY
- ZPE-BUILD-060.PROTECTED_STATE_AND_FRESHNESS_BOUNDARY
- ZPE-BUILD-060.ADJACENT_PAGE_HANDOFF_BOUNDARY
- ZPE-BUILD-060.ACCEPTANCE_CHECK
- ZPE-BUILD-086.B086_AGENCY_ADMIN_ACTIVITY_READ_BOUNDARY
- ZPE-BUILD-061.DAILY_ACTIVITY_ROW_MODEL
- ZPE-BUILD-061.CLEAN_OFFICIAL_ROW_DEFAULT_BEHAVIOR
- ZPE-BUILD-061.ROW_STATE_AND_PROTECTED_STATE_BEHAVIOR
- ZPE-BUILD-063.DEFAULT_HOME_MODE_AND_RESOLUTION_BOUNDARY
- ZPE-TIME-001.AGENCY_WORKDAY_AND_NON_WORKING_DAY_SEMANTICS
- ZPE-TIME-001.TEMPORAL_HANDOFF_BOUNDARIES
- ZPE-GOALS-001.WEIGHTED_WORKDAY_RULES
- ZPE-BUILD-059.RELATIONSHIP_TO_OFFICIAL_GOALS
- ZPE-BUILD-059.FUTURE_MANAGER_ADMIN_GOAL_SETUP_NON_OWNERSHIP_BOUNDARY
- ZPE-BUILD-083.B083_CLIENT_CONTEXT_AND_HOME_BOUNDARY
- ZPE-BUILD-086.B086_SCOPED_AMENDMENT_CONTROL
- ZPE-BUILD-086.B086_STANDARD_ROLE_AND_TARGET_BOUNDARY
- ZPE-BUILD-065.AGENCY_SETUP_MAJOR_AREA_MODEL
- ZPE-BUILD-065.EXPLICIT_BLOCKED_BEHAVIOR
- ZPE-BUILD-077.IMPLEMENTATION_TARGET_AND_STATE
- ZPE-BUILD-077.UNIFIED_AGENCY_SETUP_WORKSPACE_AND_INTERACTION_CONTRACT
- ZPE-BUILD-077.AGENCY_SETUP_PERMISSION_MAPPING_AND_SERVER_AUTHORITY
- ZPE-BUILD-077.EXPLICIT_IMPLEMENTATION_EXCLUSIONS
- ZPE-GOALS-001.BASELINE_AND_PERIOD_GOAL_RULES
- ZPE-GOALS-001.GOAL_RESOLUTION_RULES
- ZPE-GOALS-001.REP_MONTHLY_GOAL_RULES
- ZPE-GOALS-001.AGENCY_MONTHLY_GOAL_RULES
- ZPE-GOALS-001.PYRAMID_DAILY_GOAL_RULES
- ZPE-GOALS-001.GOAL_METRIC_COVERAGE_RULES
- ZPE-OUTPUT-003.AGENCY_ITEM_OVERRIDE_CONSUMER_BOUNDARIES
- ZPE-OUTPUT-003.AGENCY_ITEM_OVERRIDE_NON_CONSUMER_BOUNDARIES
- ZPE-AUTH-002.MUTATION_AUTHORITY_BOUNDARY_RULES
- ZPE-AUTH-003.ROLE_SCOPE_SEPARATION_RULES
- ZPE-AUTH-004.DEFAULT_ROLE_STARTING_PROFILES
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG_BOUNDARY
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG
- ZPE-AUTH-004.FUTURE_SOURCE_NEEDS
- ZPE-ACTIVITY-004.ACTIVITY_SHARED_OUTPUT_RECONCILIATION_RULES
- ZPE-TRUTH-001.AUTHORITATIVE_DATA_BOUNDARY_RULES
- ZPE-COMP-002.DERIVED_METRIC_CALCULATION_SEMANTICS
- ZPE-BUILD-064.PRIMARY_AGENCY_GOAL_PROGRESS_SECTION
CONFLICTS_WITH: B065 and B077 formerly require one cohesive Agency Setup workspace and exclude goal editing and adjacent agency actuals. GOALS-001 formerly covers only Sold Allstate Items as the official monthly agency metric and period overrides do not persist. OUTPUT-003 remains a distinct display floor, not an official dated report. This amendment replaces only the stated B065/B077 boundary and adds the exact scoped behavior below; unrelated authority remains.
OVERRIDE_TYPE: SCOPED_AMENDMENT_TO_DECLARED_SECTIONS_ONLY; no whole-document supersession or authority from document recency.
MIGRATION_REQUIRED: No production migration or live data write is authorized by this source change. Future runtime work must preserve existing accounts, individual goal history, Activity history, baseline/correction history, and attribution. Any representation transition requires compatibility with those records.
VALIDATION_REQUIRED: Formal source grammar and routing checks, goal/output/authority conflict review, vocabulary and language review, independent exact-head review, and later meaningful synthetic implementation tests. Production records must not be used as test fixtures.
ACCEPTANCE_CRITERIA: The ACCEPTANCE_CHECK section.
INTEGRATION_TARGET: B065 and B077 for the page and implementation boundary; GOALS-001, AUTH-002/003/004, ACTIVITY-004, OUTPUT-003, TRUTH-001, COMP-002, and B064 for their enumerated behavior. ACTIVITY-006 supplies unchanged item classification; TIME-001 supplies unchanged period semantics; COMPETITION-001 remains unchanged.
EXPIRATION_CONDITION: This scoped amendment controls its exact AMENDS scope only while ACTIVE and unsuperseded. Relevant source drift requires review; workflow success does not supply merge or deployment approval.

FIRST_PACKAGE_AMENDMENT_SCOPE: The proposed extension supersedes only the former assignment-version capability tiers for the seven existing standard ADMIN actions named in B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY, B059's exclusion of the separately sourced ADMIN official-management facet, and B083's personal-only interpretation of the Goals destination. B059's Rep/private facet, B083's OWN_REP safeguards, B086's feature-specific target and mutation rules, and all existing goal formulas, history and effective-month meanings remain unchanged. Compatible assignment versions remain valid historical representations; unknown or invalid assignments are not accepted.
FIRST_PACKAGE_ADOPTION_STATE: PENDING human source adoption and source merge. This branch proposes the extension to the existing ACTIVE amendment; historical adoption records do not approve this revision or its runtime release.

FOLLOWUP_AMENDMENT_SCOPE: The new clauses below replace only Home report editing and the restriction against the declared shared agency-only Home summary; the named holiday list's informational-only restriction for the specified Activity visibility and projection calendar consumers; and the default zero projection weight of an explicitly selected weekend or holiday for that Rep only. Earlier FIRST_PACKAGE fields describe the preceding package and do not prohibit this separately adopted followup. B053 protected states, B083 personal eligibility, all agency boundaries, Activity rows and history, OOO semantics and historical pyramid eligibility, weighting, hits and streaks remain unchanged. This is not Operating Overview implementation, a general calendar framework or agency forecast formula adoption.

SCOPED_AMENDMENT:
The 2026-10-29 full-day OOO Activity correction extends only the existing per-Rep availability consumer into Activity editing eligibility and its presentation. It amends this document's B087_SETUP_SURFACE_AMENDMENT, B087_GOAL_AND_POSITION_AMENDMENT and B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY; B073.CURRENT_REP_SELF_ENTRY_WRITE_REQUIREMENTS and PROTECTED_STATE_IMPLEMENTATION_REQUIREMENTS; and B085's autosave and pending-edit recovery boundaries. The same business condition applies to B086's existing ADMIN creation and amendment actions without replacing B086 identity, target, date, revision or audit requirements. It changes no Activity values, actuals population, permission name, role assignment, calendar weight, historical pyramid calculation, schema or stored history. Existing DOC_IDs, paths, status and authority lanes remain unchanged; related-source and active-amendment pointers must expose the owning clauses. This local source candidate requires independent review and separate adoption before runtime work.

SELECTED_STATS_SCOPE: This revision extends only B060's named own-only output/handoff exclusions for the bounded same-agency Admin Stats consumer and B086's read handoff. It preserves personal identity, existing formulas and protected inputs. It separately permits validated contextual Activity navigation without changing ordinary selector defaults. The source revision is a local candidate until normal owner-approved merge; no runtime or live capability is supplied by preparation.

---
SECTION_ID: B087_ADOPTED_SCOPE_AND_STATUS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_SOURCE_STATUS
- EXISTING_AUTHORITY_BOUNDARY

PRIOR_SOURCE_FINDING:
B077's earlier target permits a bounded unified ADMIN user setup and verified first sign-in. Its explicit exclusions included goal-profile administration and official-goal editing. This amendment adds a separate bounded target and leaves the B077 identity and first-sign-in safety contracts in force. Competition setup and Leaderboard production consumption remain excluded.

PRIOR_SOURCE_FINDING:
GOALS-001 establishes Sold Allstate Items monthly goals, rep baseline goals, performance-role baselines, period overrides, and daily pyramid goal resolution. A period override still expires with its selected month. The continuing individual value adopted here is a rep baseline goal, not a carrying period override.

PRIOR_SOURCE_FINDING:
Earlier source did not establish Executive Service Manager and Executive Account Manager positions, 40-item defaults, 250-call threshold, VC item targets and reporting cutoff, or the manual Allstate through-yesterday baseline plus later qualifying Activity rule. B059's pyramid figures are display examples; the scoped values below control this target.

ADOPTION_RULE:
After human-reviewed source merge, this ACTIVE document amends only the listed sections. It does not alter any unlisted owner, authorize a runtime merge or deployment, or make this source-only PR an implementation PR.

FIRST_PACKAGE_OWNER_DIRECTION: On 2026-10-26 at 22:24:26 UTC Jesse directed starting the accepted backlog progressively; at 22:25:36 UTC Jesse confirmed that Admins should be able to do anything after being asked about same-agency management without the version-upgrade process. The verified parent task 01a173bb-a619-7048-809d-a0826a5b50e1 bounds this to existing application-level management within the actor's agency, including the existing B086 Activity overlay. It does not approve live records, cloud IAM, migration, deployment, cross-agency access or bypass of destructive-action safeguards.
FIRST_PACKAGE_APPROVAL_BOUNDARY: Product policy is resolved and source-candidate preparation, validation, independent review, commits, push and draft source PR are authorized through the verified parent task. Source adoption and merge, bounded runtime invocation, runtime merge and effective production access expansion remain separate decisions. No historical source decision is retroactively expanded.

FOLLOWUP_OWNER_DIRECTION: In the verified parent task 01a173bb-a619-7048-809d-a0826a5b50e1, Jesse requested the agreed tweaks on 2026-10-27. Home agency results are compact and read-only for admitted same-agency users; actuals editing stays in Agency Setup. Agency holidays are distinct from Rep OOO and behave like weekends for optional Activity table visibility. Weekends and agency holidays are excluded from default projection workdays; worked Activity still counts in actuals. Explicit Rep-added working dates affect only that Rep's projection calendar, never the agency calendar, even when all Reps select a holiday. The parent authorizes this bounded source candidate and later runtime work only after source adoption. Agency forecast numerator/cutoff remains unanswered; source adoption, merge and release decisions remain separate.

---

SECTION_ID: B087_SETUP_SURFACE_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_AGENCY_SETUP_PAGE_MODEL
- ADOPTED_POSITION_AND_ACCESS_SEPARATION

SCOPED_RULE:
Present a compact top-navigation Setup dropdown usable by hover, click, tap, and keyboard, linking distinct People, Positions & goals, and Agency settings pages. Provide contextual cross-links and no Setup sidebar. People keeps identity/access configuration and Rep participation independent, allows position assignment and individual official-goal configuration, and preserves existing accounts and history. Positions are editable ADMIN agency configuration and never grant access. Agency settings contains agency monthly targets, a simple annual named holiday date list, and agency standings updates, without a calendar UI or PTO management. Active named holiday dates supply only the Activity visibility and projection-calendar effects explicitly adopted below. Saving a holiday does not alter OOO, historical pyramid eligibility, weekend scoring, unrelated pace calculations, or Activity truth. Competition setup remains separate; individual standings remain on Leaderboard.

SCOPED_RULE:
Preserve the existing locked security-role model and server-side agency authorization. A tracked ADMIN can also be a Rep under B083, but ADMIN agency controls remain available in the same agency section; a non-Rep ADMIN does not receive irrelevant personal widgets. Offboarding access does not erase Rep participation or historical attribution.

SCOPED_RULE:
Unfinished Positions & goals and Agency settings form values remain editor-only drafts during client-side navigation in the same open tab. A cancelable navigation may offer Stay, which keeps the page and draft in place. When the browser requires traversal, retain the draft for the same ADMIN to review on return without claiming that the current URL can be held. This draft continuity creates no official goal, report, holiday, authorization, or audit event and never submits automatically.

SCOPED_RULE:
Keep those performance drafts only in tab memory, scoped to the currently verified agency and ADMIN user, form and entity, effective month or report period, and originating saved version. On return, load current authoritative state and recheck the ADMIN's current edit permission before restoring a matching draft. If the saved version or period has changed, keep the draft separate for explicit conflict review or discard; never silently overwrite current source. A pending, failed, or uncertain save retains the draft. A confirmed save clears only the submitted draft, preserving newer edits, and an explicit Discard clears the selected draft. Clear drafts on confirmed sign-out, account or agency change, or lost edit permission. No device storage, server-side draft record, or recovery on another tab or device is adopted. Full-document exit, reload, and tab close remain subject to browser leave warnings and are outside this in-memory continuity guarantee. B077/B084 People drafts and existing Activity recovery behavior remain unchanged.

SCOPED_AMENDMENT:
This section replaces B065's earlier single-area page presentation and B077's one-workspace restriction only for this target. B077's identity, access, first-sign-in, audit, and consistency protections remain. AUTH-002/AUTH-003 and AUTH-004 apply standard-role same-agency ADMIN authorization to the new mutations. Position names cannot be substituted for access roles or security permissions. B083's tracked ADMIN personal Rep context remains separate.

RULE_TYPE: CONTRACT
RULE_ID: B087_ROLE_AWARE_OFFICIAL_GOALS
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: Use the existing Goals destination as one role-aware surface. A currently verified same-agency ADMIN may manage eligible Reps' official monthly and daily goals, performance-position assignment and individual exceptions without personal Rep participation. Reuse the existing goal history, resolution and authorized commands. People and Positions retain contextual links into this workflow rather than separate conflicting official goal truth. The non-Rep ADMIN landing remains Agency Setup, with an obvious Goals entry; this package creates no new Admin Home mode.

FIRST_PACKAGE_PERSONAL_BOUNDARY:
Ordinary Reps retain own-only official goal viewing. An eligible participating ADMIN may additionally use its separately resolved personal Goals context. ADMIN management visibility never exposes another Rep's private planner, and management selection never substitutes for the actor's OWN_REP identity. Existing personal Home and Stats remain personal surfaces. B059 retains the Rep/private facet and B083 retains conditional personal eligibility; this scoped facet is their explicit exception for ADMIN official management only.

FIRST_PACKAGE_EDITOR_LIFETIME:
Administrative goal drafts follow verified account, agency and ADMIN role independently of optional personal Rep availability. Losing personal eligibility resets only the personal repositories and planner, not same-account management edits. Actual account, agency or role changes, lost management authority and confirmed sign-out clear the affected administrative context. Preserve originating versions, effective month, explicit discard, uncertain-save retention and conflict review from the existing tab-only performance draft contract; no new draft persistence or automatic submission is introduced.

RATIONALE: One official management destination must preserve the separate personal and private context.
ENFORCEMENT: Review role-aware navigation and synthetic editor-lifetime cases; a personal-context failure must not grant personal access or discard same-account management edits.

RULE_TYPE: CONTRACT
RULE_ID: B087_COMPACT_SHARED_HOME_RESULTS
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: Immediately below the Home heading/context and before the personal pyramid and cards, show one compact read-only agency section containing only current-month Sold Allstate Items actual, its month projection, VC actual and its month projection. Remove the Home report editor, report-history/editor payload and monthly-target display. Agency Setup's Agency settings page remains the reporting and correction destination with existing version, audit and draft protections. Preserve concise accessible cutoff/provenance, unavailable, unreported and retry distinctions; do not replace missing data with zero. While agency projection numerator/cutoff policy is unresolved, its projection cells explicitly remain unavailable rather than showing a fabricated forecast, target or zero.

HOME_ACCESS_BOUNDARY: Every currently valid admitted same-agency ADMIN or REP may see this agency summary. A non-participating ADMIN receives only shared agency content on Home, with a discoverable Home entry and existing Agency Setup landing; personal Home widgets and private planning still require separately resolved OWN_REP eligibility. Non-participating ADMIN Activity and selected-Rep Stats use only their independently adopted B086/B060/B087 exceptions; this summary creates no such authority. This is not a new elevated Home mode, a mode switcher, Manager/Viewer activation or cross-agency access. Home uses a narrow server-resolved summary, never the full Setup, selected-Rep goal, report editor or private-planning payload. Retain context fencing and refresh current summary on route entry, visible return, relevant confirmed saves and agency-month rollover.

HEADER_PRESENTATION_RULE: People, Positions & goals and Agency settings use consistent shared header alignment, navigation baselines and typography. Preserve responsive wrapping, focus, keyboard/dropdown behavior, sign-out and unsaved-work guards. Do not compensate for divergent header layout with a page-specific positional offset.

ACTIVITY_TABLE_PRESENTATION: Keep today's row highlight. Modestly reduce table column widths and row height so editable cells fit cleanly, and separate focused/editing-cell borders from the today-row highlight without overlapping outlines. Desktop is the priority. Preserve readable complete values, hover/focus states, visible keyboard focus, Tab/arrow navigation, existing metrics, autosave and row inclusion. Verify the layout in local synthetic rendering and screenshots rather than assuming fixed pixel offsets solve it.

ACTIVITY_VISIBILITY_RULE: Keep weekend and agency-holiday classification separate. In the Activity table, an otherwise unused weekend or active agency holiday is hidden by default. Reuse existing safeguards: incomplete Activity reads, saved positive metrics, saved household detail, dirty drafts and explicit reveals keep the date reachable. A saved zero-only empty row may remain hidden like today's weekend behavior, but its identity, revision and history remain stored and Add day restores that same row. Preserve invalid, conflicted, pending, failed and unconfirmed work through calendar refreshes. Table filtering never filters authoritative Activity, actuals, save/recovery processing or totals.

ADD_DAY_PRESENTATION: Use one Add day path for optional non-working dates, deduplicating a holiday that falls on a weekend. Keep calendar date cells in place; an unused non-working cell may use the same compact opt-in presentation. Today navigation targets Add day when its unused date is not displayed and does not silently reveal or select it. Existing self-edit and ADMIN target restrictions still apply. The proposed selected-month calendar-planning exception below changes only calendar declaration dates; future Activity remains prohibited. The first delivery step may reuse temporary visibility reveals; it must not claim these are durable working-day choices or change projections. The later durable step below replaces that limitation explicitly.

HOLIDAY_READ_BOUNDARY: Activity receives only validated active agency/month holiday dates and names through its authorized server context, not the full Admin Setup payload. Use exact dated records and the agency calendar, without annual recurrence or inferred observed dates. Fence old responses across account, agency, target Rep and month changes. An unavailable calendar is not an empty calendar: retain saved/pending work and safe visibility, expose retry/status concisely, and withhold dependent projections rather than silently assuming weekday-only capacity. Holiday add, rename, removal or refresh never deletes Activity or discards a draft.

RATIONALE: Compact shared results and consistent editing presentation reduce clutter while calendar visibility remains separate from saved Activity and personal access.
ENFORCEMENT: Verify narrow role-aware Home payloads, Setup-only reporting, protected Activity visibility, complete readable cells, keyboard focus/navigation and shared header baselines with synthetic desktop fixtures.

PROPOSED_ACTIVITY_GEAR_POPUPS:
Keep the exact gear entry items "Add OOO" and "Add weekend day"; dates and hours belong in their scoped popups, not a long gear menu. Add OOO uses a clear date picker and three primary choices: Out all day (0 working hours), Half day (4 working hours) and Partial day with an initially blank working-hours input. The existing 0-8 range and precision below apply, including 2-hour days; blank custom input cannot save and no arbitrary custom amount is prefilled. Provide explicit Full day restoration while reviewing an existing availability exception rather than as a competing new-absence choice. A multi-date submission applies its reviewed availability to those dates; disclose different existing declarations before replacing them. Availability never adds a weekend/holiday working-date selection. Identify unselected non-working dates as outside scheduled capacity and offer the separate Add weekend day path only when pertinent to the selected task; do not impose a large unconditional detour on ordinary-weekday OOO entry. Preserve scoped access, current state, atomic batch, conflict/retry, focus and navigation protections. The separate weekend/holiday checklist and Add to calendar behavior below remain unchanged.

PROPOSED_WEEKEND_HOLIDAY_CHECKLIST:
Add weekend day opens a checklist displaying all weekend dates and active dated agency holidays in the selected Activity month, deduplicating a holiday on a weekend. Do not silently omit future dates or dates already visible because of saved Activity, details or drafts; unused/hidden status is not eligibility. Dates with confirmed selections may appear as Added and must not create another selection or a fictional audit transition. Distinguish displaying a date from authority to select it. The bounded calendar-planning exception below permits eligible future dates in the selected month; it does not permit future Activity. Preserve existing own past-edit and ADMIN target restrictions, and explain genuinely ineligible dates concisely. An unavailable calendar/authority cannot be treated as an empty list. Multiple eligible unselected dates can be checked, then the exact "Add to calendar" action submits one bounded batch. This Add action is additive, not removal of unchecked existing selections. Preserve the existing explicit removal path and all saved work, drafts and availability declarations.

PROPOSED_POPUP_INTERACTION_BOUNDARY:
Keep the popup tied to the opening account, agency, Rep and selected month. Provide a labelled dialog, accessible date controls, initial focus, keyboard/Escape behavior and return focus to the gear trigger. Cancel before submission changes nothing. Pending submission cannot be duplicated; closing or navigating after submission must not claim the request was cancelled or undone. Preserve dirty-Activity navigation safeguards and tab memory. Scope changes fence old results and clear only the affected popup draft; reopening/reloading reconciles authoritative state before creating a replacement request. A concise success state appears only after the whole batch is confirmed; conflict, failed read and uncertain save remain distinguishable.

SCOPED_AMENDMENT:
After separate adoption and implementation invocation, show a confirmed full-day OOO date as a muted Activity row with an explicit OOO badge and read-only metric, premium and household-detail editors. Retain visible saved values and a usable read-only detail view. A confirmed partial day remains editable only under its ordinary Activity eligibility and displays its declared working hours, including 2-hour days; normal full capacity need not add another badge. Color alone cannot identify OOO, and muting must not conceal Today, validation, pending, failure, conflict or unconfirmed states. No absent Activity, blank field, holiday, weekend or unknown availability may infer an OOO declaration.

SCOPED_AMENDMENT:
Provide a keyboard-accessible Change availability action for the affected date, reusing Add OOO and its current date/hour review and Full day restoration. Preserve native Tab behavior, arrow navigation across editable dates, focus trapping, Escape, opener return and safe focus relocation when a focused editor becomes locked. The same restoration path must be usable for an eligible selected Rep in ADMIN Activity, including a non-Rep ADMIN; existing VIEW_REP_ACTIVITY and AMEND_ACTIVITY authority already governs that target's availability API. Do not impose personal Rep participation or the own-Rep past cutoff on that ADMIN path. Restoring full or partial hours does not bypass any remaining Activity date, identity, agency, target, validation or revision condition.

SCOPED_AMENDMENT:
When reviewing Out all day, state concisely that saved Activity stays in totals and editing will be locked; the final action explicitly confirms marking the selected dates OOO. Existing Activity or detail must never be deleted, zeroed, hidden as missing or silently rewritten. Before applying OOO to a selected date with pending, invalid, saving, uncertain or conflicted Activity, settle that date through its existing save, explicit discard, refresh or conflict-review flow. Do not automatically save or discard drafts to mark OOO, and do not block unrelated dates merely because another date has a pending edit. Keep the existing atomic availability batch, expected versions, immutable request identity, retry/readback and account/agency/Rep/month response fencing.

UNIFIED_ACTIVITY_ADMIN_PRESENTATION_CANDIDATE:
After source adoption and a separate runtime invocation, use one standard Activity page and month table, with its normal metric/detail editors, rather than separate My Activity and Agency Rep Activity tabs or a bespoke ADMIN single-day form. B062's same-page permission overlay and B086's same-page interface already permit this presentation. B083/B086 continue to own separate personal and administrative authority contexts; one visual page does not merge those contexts or confer authority through a selector.

ADMIN_ACTIVITY_SELECTION_AND_MONTH_DEFAULTS:
Show the Rep selector only to a currently verified ADMIN under existing agency/visibility authority. An ADMIN with an eligible own personal Rep defaults to that Rep and the current agency month. An ADMIN without an eligible own Rep must choose a verified same-agency target before Activity rows are shown; do not choose the first Rep, a cached different target or the newest saved row automatically. Every successful Rep selection change starts at the current agency month, even when the preceding target was displaying a past month. Apply the existing pending-change guard before changing target or resetting the month; a cancelled switch preserves the old target, month and legitimate work. A standard REP retains only their existing own-Rep view and no ADMIN selector.

HISTORICAL_ACTIVITY_VIEW_AND_OPERATION_LANES:
The ADMIN month selector permits any valid past month and the current agency month under existing read, lifecycle and retention boundaries, without a new arbitrary lookback cutoff. Future Activity/month entry remains rejected. Do not reset the selected month to a saved row's date. Reuse existing verified ADMIN reads and filter/display the selected month through the standard table; do not inject selected-target records into the personal Activity repository, session identity, Home, Goals or Stats.
Own recent eligible entry keeps its existing OWN_REP autosave path. Other-Rep edits and older own dates use the existing authorized ADMIN create/amend path, including expected absence/revision, actor-versus-owner trace, conflict handling and protected rejection. The affected Rep and administrative action remain concise and explicit on the common surface. No new correction-reason field or mandatory submit workflow is introduced. Never promote a failed or denied own save into an ADMIN retry automatically, and never infer an administrative capability from the dropdown or personal Rep mapping.

SELECTED_ACTIVITY_CONTEXT_AND_CALENDAR_HANDOFF:
Fence rows, drafts, in-flight commands, uncertain results, conflicts and readback by actor, agency, affected Rep, month/date and operation origin. Only accepted context transitions reset the month. Late responses cannot populate another target or attach an amendment to personal self-entry. Preserve current confirmed-save refresh/navigation behavior and legitimate recovery across interruption.
Calendar/availability/OOO commands use the same verified selected Rep and month. Existing selected-target ADMIN availability authority, including selected self and non-Rep ADMIN, supplies historical restoration where currently allowed; ordinary own-Rep calendar commands retain their own date restrictions. No calendar, Activity or identity grant is added. Full-day OOO locking and restoration apply through the separately named candidate clauses without changing workday weights, actuals or historical pyramid rules.

EXPLICIT_ACTIVITY_NAVIGATION_EXCEPTION: Normal Activity entry and ordinary ADMIN Rep-selector changes retain the current agency-month default above. A separately authorized contextual link may explicitly request an eligible Rep, permitted current or historical month and a date within that month. Verify that intent against current actor/agency/target/date authority before consuming it once; malformed, duplicated, mismatched, revoked or unauthorized context cannot select another target or silently fall back to unrelated personal data. An ordinary REP can target only its current own Rep. Apply existing pending, invalid, in-flight, uncertain and conflicted-work departure/context guards before applying the requested context; cancel preserves prior target/month/work. Fence later or superseded navigation, including queued Today focus, against the accepted explicit intent. Navigation only selects/reveals/focuses an authorized saved or eligible date: it never creates Activity, saves values, adds a working date, marks availability or bypasses OOO, future-Activity or other write restrictions. The normal no-context current-month default remains unchanged.

---
SECTION_ID: B087_GOAL_AND_POSITION_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_POSITION_BASELINES
- ADOPTED_INDIVIDUAL_GOAL_CONFIGURATION
- ADOPTED_PYRAMID_DEFAULTS

SCOPED_RULE:
Initial configurable performance positions are Executive Service Manager and Executive Account Manager. Both start with a 40 Sold Allstate Items monthly official rep baseline. A continuing individual value maps to GOALS-001's rep baseline goal and takes priority over the assigned position baseline until changed or reset. Reset removes that rep baseline and restores position fallback. Existing period overrides retain their one-month semantics. Historical resolved goals and baseline changes must remain reconstructable.

SCOPED_RULE:
Monthly target editing defaults to next month, with explicit current-month selection. A midmonth position default or individual baseline change preserves the already resolved current-month goal and applies from the next month unless the editor explicitly selects the current month. An explicit current-month change affects that entire month under GOALS-001 period semantics. There is no automatic proration or scheduler. New months resolve from current baselines, while past monthly goals remain preserved.

SCOPED_RULE:
Daily pyramid thresholds are Executive Service Manager 100 calls and Executive Account Manager 250 calls, with either position also able to hit 5 policy quotes OR 2 sold policies OR 180 talk-time minutes. Per-person exceptions follow GOALS-001's rep baseline pyramid override resolution. These are daily pyramid goals, distinct from monthly Sold Allstate Items targets. No quote-definition tooltip is added.

SCOPED_AMENDMENT:
This section amends only GOALS-001's stated baseline, resolution, monthly goal, pyramid, and coverage sections. Agency monthly VC goals are item counts and are distinct from Sold Allstate Items. Standard-role same-agency ADMIN writes are server authorized under AUTH-002. The preceding goal/position package adopted no holiday, OOO, weekend, half-day or pacing change. The followup adopts only the projection-calendar inputs below; historical pyramid behavior, OOO and half-day semantics remain unchanged.

RULE_TYPE: CONTRACT
RULE_ID: B087_SHARED_PERSONAL_OFFICIAL_GOAL_INPUTS
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: Personal Home, Goals and Stats consume the same server-resolved official monthly and daily goal for the verified own Rep and agency month, using the existing individual-over-position hierarchy and reset semantics. Supply that resolved daily goal to both Home progress and daily target plans, and supply the same monthly/daily inputs to Stats. A shared scoped read-state and mapping boundary must distinguish loading, read failure, unconfigured goal, explicit zero and resolved value; failure must not masquerade as unconfigured or zero. Ignore obsolete responses after account, agency, Rep or month changes and refresh consumers after confirmed relevant saves and month rollover. Personal Home and personal Stats do not receive the full ADMIN setup payload or another Rep's private data; the separately authorized selected-ADMIN Stats read model below remains distinct from those own-only consumers.

FIRST_PACKAGE_CALCULATION_BOUNDARY:
Reuse existing personal calculation functions and Activity populations unchanged. This package supplies missing inputs; it changes no pace, projection, workday, holiday, OOO, weekend, half-day, pyramid scoring or rounding formula. Monthly/current-next-month behavior, daily OR alternatives, historical reconstructability, null reset and intentional zero remain as defined above. Personal Stats retains its B058/B060 official-goal benchmarks; the separately bounded selected-ADMIN consumer below changes only the authorized report context, not any ratio, analytics family or agency projection. Existing optional private planning remains session-only and separate.

RATIONALE: Supplying consistent official inputs repairs the disconnected personal surfaces without redefining calculations.
ENFORCEMENT: Verify matching own-Rep/month inputs and protected read states across Home, Goals and Stats; reject stale context responses and preserve the current arithmetic.

FOLLOWUP_PROJECTION_CALENDAR: Default agency projection workdays are Monday through Friday excluding active dated agency holidays. Count a calendar date once, not once per Rep. A Rep's explicit added weekend/holiday date never changes agency workdays, even when every Rep selects it. The Rep projection calendar uses those default dates plus that Rep's confirmed active added non-working dates, each with full-day projection weight 1.0 and no duplicate for a weekend holiday. A blank selected elapsed day counts as elapsed capacity; missing Activity must not improve a projection by removing that day from its denominator. Worked accepted Activity always remains in actuals, whether its date is selected or non-working.

REP_SELECTION_LIFETIME: Treat a working-date selection as durable, versioned per-Rep agency/date intent, separate from Activity rows, Activity drafts, UI visibility, holiday configuration and OOO. Blank Add creates or restores only that calendar intent and may reveal the date; it must not create a zero Activity row or claim entered/complete Activity. Confirmed selections survive navigation and reload and are not cleared by Activity Discard or pending-edit recovery expiry. Pending or failed selection writes remain distinguishable from confirmed calendar state. Saved positive metrics never infer a selection, and historical Activity never triggers a backfill or migration of missing intent.

REP_SELECTION_REMOVAL: An authorized selection/removal action remains available for an already-visible saved non-working date. Removal changes only that Rep's projection calendar: preserve Activity values, detail, saved zero rows, revisions, audit/history, actuals and saved-content visibility. Activity must not silently reselect the date. Repeated identical requests must not duplicate a date or audit a fictional transition; concurrent changes require expected-version conflict handling and review. Keep calendar intent history independently reconstructable with actor, agency, Rep, date, server time and before/after state.

REP_SELECTION_DATE_BOUNDARY: Preserve the existing own past-edit cutoff and B086 eligible same-agency ADMIN target boundary without an additional ADMIN historical cutoff. The proposed selected-month calendar-planning exception below permits future working-date and availability declarations only within that verified month after separate source adoption; it does not permit future Activity. A selection on a date that later becomes an ordinary agency workday is redundant, never a second day. Agency holiday changes do not fabricate per-Rep selections or erase prior intent.

REP_PROJECTION_CONSUMPTION: Official personal Home and Stats projected finish and their displayed projection workday context consume the same confirmed Rep calendar. Preserve the qualifying own-Rep saved-Activity population, current-month window, inclusive-through-today cutoff, goal prerequisites and run-rate arithmetic; only this expressly sourced input-state correction changes: a successful confirmed-empty Activity read supplies zero numerator on both surfaces. It creates no stored row or completion claim. Failed/unavailable Activity or calendar reads, missing required goal context and zero elapsed capacity remain distinct protected/not-computable states. Keep intermediate arithmetic unrounded and retain existing output formatting. Historical selected-month Stats resolves its dated goal, actual, attainment and remaining; no current-month projection is relabelled as a historical forecast. Isolate this input from other monthly pace/needed-rate outputs, private planning, pyramid eligibility/weights/hits/streaks and daily targets. COMP-002 owns the separately reviewed B060 report-aligned ratios; this projection-calendar clause does not define them.

AGENCY_PROJECTION_DEFERRED: The agency workday set is resolved, but the agency numerator and data cutoff are not. The live reconciled Allstate actual and independently dated manual VC actual cannot be divided by an invented common elapsed-today denominator. This source adopts no report-only forecast, intraday fraction, completion assumption, stale-after-N-days threshold, projection floor or numeric agency formula. Keep agency projection unavailable pending that separate owner/source decision; all actuals and report reconciliation remain unchanged.

PROPOSED_STATS_AVAILABILITY_EXTENSION:
The preceding packages' OOO and new-ratio exclusions remain accurate for those deliveries. The separately reviewed B060 report-aligned Stats correction extends the named daily-rate and descriptive date-context consumers; COMP-002 owns its formulas and sample populations. Preserve the agency workdate population and the Rep's explicit added-date population. Availability is a separate per-Rep agency/date declaration applied only after date eligibility, using GOALS-001's 8-hour standard and working-hours normalization. Full day is 8/1.0, Half day is 4/0.5, OOO is 0/0.0 and a 2-hour day is 0.25. An absent marker after a successful authoritative read means normal scheduled capacity, not proof of attendance or reporting. An unreadable marker population is not empty/default-full.

PROPOSED_AVAILABILITY_LIFETIME:
Provide the Activity gear popup flow defined below for OOO, Half day, custom Working hours and explicit Full day restoration. The proposed range is 0 through 8 inclusive with at most two decimal places; reject malformed, blank, nonfinite, negative, over-8 or excess-precision input rather than silently rounding or capping it. Zero is OOO, 4 hours is half capacity and 8 is full capacity; no overtime capacity is granted. Keep full intermediate hours/8 precision. Confirmed availability survives navigation/reload and Activity Discard. Changing or clearing it never creates an Activity row, erases saved work/detail, changes working-date selection or agency holiday configuration, or infers availability from positive metrics, blank fields or missing dates. Clearing or restoring Full day returns normal scheduled capacity and retains immutable history. Preserve current account/agency/Rep/date scoping, server-confirmed read/write states, expected-version/expected-absence conflict checks, idempotent replay and distinct before/after audit with actor and server time. Preserve the declared hours, eight-hour standard and applicable calculation-policy context for reconstruction; a future baseline change must not reinterpret earlier values. Existing working-date selections retain their prior meaning and are not rewritten. An explicitly authorized past-date declaration is a dated auditable correction, never a migration or a backfill inferred from Activity. The bounded future-calendar exception below now permits advance availability declarations within the selected month; no marker enables future Activity.

PROPOSED_AVAILABILITY_CONSUMERS:
After adoption, confirmed weighted Rep availability supplies B060's report-aligned recorded daily rates, their displayed capacity and descriptive date context, and shared current-month official personal Home/Stats projected finish. It may reduce an otherwise eligible date proportionally down to zero, never make an unselected non-working date eligible. Missing Activity retains scheduled weight and contributes zero statistical output under B060/COMP-002 after a successful read. Preserve actuals, inclusive-through-today cutoff, goal prerequisites and run-rate arithmetic; confirmed empty current-month Activity supplies zero projection numerator on both Home and Stats. Failed reads and zero elapsed capacity remain protected. Total monthly planned capacity includes the complete date set, confirmed added working dates and availability, including future plans; elapsed capacity includes only arrived eligible dates through agency today. Historical selected-month Stats reads the complete required calendar range without gaining past-write authority. A future plan cannot change an elapsed rate before its date arrives. Keep all unlisted pace, needed-rate, private planning and historical pyramid consumers isolated. No general calendar framework, HR approval or agency forecast formula is adopted.

PROPOSED_SELECTED_MONTH_CALENDAR_PLANNING_EXCEPTION:
Jesse approved calendar planning ahead within the selected month while future Activity remains blocked. After separate source adoption, this is the only future-date exception to ADD_DAY_PRESENTATION, REP_SELECTION_DATE_BOUNDARY, FOLLOWUP_CALENDAR_AUTHORITY and the preceding followup acceptance rule: authorized working-date SET/REMOVE and availability set/change/clear may address future dates only inside the verified selected Activity month. Retain the existing own past-edit cutoff, current identity/agency/Rep checks and ADMIN eligible-target rules. Recheck selected-month/date matching on the server; a browser-selected month is context, not authority. This does not adopt a new arbitrary-range planner or change which months the Activity selector offers. Scoped reads must accept these authorized future calendar declarations rather than reject their entire snapshot, while preserving malformed-data and foreign-context denials. Planned dates may be shown in calendar/date context but must not create a zero Activity row, enable a future metric editor, trigger future autosave or bypass any Activity write-date guard. Activity creation, amendment, actuals and historical pyramid rules retain their nonfuture and existing effective-date boundaries. Rep choices never modify the agency's default projection calendar.

PROPOSED_MONTHLY_CALENDAR_BATCH_LIFETIME:
Each popup submission addresses one verified agency/Rep and selected month, with no more than that month's unique dates and no duplicate date operations. Availability batches and added-working-date batches remain separate intents. Validate current authority, every date/value, relevant holiday eligibility and each expected version or expected absence before committing any transition. Save the entire batch atomically or none of it: one conflict, invalid value or newly ineligible date must not leave a partially applied selection. Do not loop single-date calls and label their mixed outcomes as one successful save. Already-confirmed equivalent values are no-op results, not new state versions or fictional audit transitions. Each real transition retains distinct before/after trace and its shared batch identity.

PROPOSED_BATCH_RETRY_AND_RECONCILIATION:
Use one immutable request identity and fingerprint for the complete action, verified target/month, ordered unique dates, requested values and expected versions. The response confirms all per-date results together. Retry an uncertain outcome with the identical request identity and payload; replay must not repeat transitions or audit. After a definitive conflict, refresh and show changed dates while preserving reviewable selections/hours; a revised intent after review uses a new request. If a reload loses the retry identity, first read authoritative state rather than blindly recreating the old batch. A response from an obsolete account/agency/Rep/month must never confirm the new context. Adding or removing working-date intent never clears an existing availability declaration: removed eligibility gives the date no capacity, and a later explicit re-add uses its then-current saved availability. Activity values, premium/household detail, drafts, correction/history and agency holidays are untouched throughout.

SCOPED_AMENDMENT:
The full-day OOO editing consumer uses the same confirmed per-Rep agency/date availability declaration: exactly 0 working hours locks Activity editing; positive hours up to 8 retain ordinary eligibility. Successful authoritative absence is normal capacity, while failed, malformed, stale or foreign-context availability cannot authorize an editable blank day or a write. The declaration is a business-state condition, not a new permission or evidence of attendance. Actuals and existing saved work remain included under their unchanged qualifying populations regardless of the editing lock. No capacity, hours/8, projection, entered-day, weekend/holiday, private-planning or historical pyramid arithmetic changes. Restoring availability alone creates no Activity row, working-date selection or historical backfill.

SELECTED_ADMIN_STATS_INPUTS: The separately adopted B060 selected-ADMIN consumer may resolve the selected eligible Rep's dated official goals from existing histories, plus that same Rep's confirmed selected/comparison-month calendars, availability, relevant agency holidays and authorized saved Activity. Reuse existing resolution, metric populations and calculations without copying current Admin personal goals or inferring another Rep's targets. Return only the selected report's required goal/context read model, not full Setup, unrelated Rep histories or private planning. Keep the existing own-goal endpoint/provider own-only. Selecting a Stats target never overwrites personal Home, Goals, Activity repository identity or planner state; no new date/period-reset behavior is implied.

---
SECTION_ID: B087_AGENCY_ACTUALS_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADOPTED_ALLSTATE_MONTH_TO_DATE_ACTUALS
- ADOPTED_VC_INDEPENDENCE
- ADOPTED_AUDIT_AND_CONCURRENCY

SCOPED_RULE:
The ADMIN-entered official Allstate month-to-date baseline is through yesterday in the agency calendar, never intraday. Select the latest valid coverage date in the current month, regardless of report submission or correction time; a correction replaces its own dated report and recomputes the selected baseline. The new agency Allstate actual adds current saved qualifying Sold Allstate Items Activity dated after that selected coverage date within the same month. A missed update uses the last available baseline and every subsequent eligible date. Repeated saves, edits, voids, and corrections resolve from current authoritative row versions, never by accumulating event deltas or counting a row twice. The value records baseline coverage and calculation provenance. A new month starts at zero actuals with no fabricated official report and no prior-month actual carry. Before that month's first official baseline, the actual equals the sum of current-month saved qualifying Activity and is explicitly marked non-report-derived; the system must not label it an official report. VC actual starts at zero until an ADMIN supplies a current-month independent item report. Targets and configured position and individual goals persist under their effective-period rules.

SCOPED_RULE:
Allow one ordinary submission per agency day per Allstate or VC report stream. Later changes to that stream and day are explicit audited corrections with a reason; typos remain correctable. VC manual actuals and monthly targets are item counts, independent of Allstate, with an independently entered reporting coverage date and no inferred VC sales from Activity. A compact icon explains on hover, focus, and tap when newer Allstate sales may not yet be reflected in the VC report. Do not add a verbose disclaimer.

SCOPED_AMENDMENT:
OUTPUT-003's existing display floor remains available only to separately labeled, explicitly approved legacy agency operating outputs with its provenance. It is not the official report baseline and must never feed or floor the new agency Allstate actual or its derived new progress. Where a Home surface shows the new agency actual, B064 consumes this dated reconciliation rather than presenting the old floor as that actual. ACTIVITY-006 defines Sold Allstate Items classification; ACTIVITY-004 current saved row correction and supersession govern eligible additions. TIME-001 governs coverage-date and month boundaries. TRUTH-001 and COMP-002 govern officiality, freshness, and recomputation. Every admitted same-agency ADMIN or REP Home shows only the compact shared read-only agency results defined above. Actuals editing and corrections are in Agency Setup only; a non-Rep ADMIN gains no personal widgets. Competition setup remains separate and no new Leaderboard feed, ranking, scoring input, or production consumption is authorized.

SCOPED_RULE:
Every goal, performance position, position assignment, holiday, and agency actual mutation added by this target requires server actor, server time, agency, entity, period, reason where relevant, immutable before/after history, atomicity with the authoritative write, and optimistic concurrency. Existing People mutations retain B077 and B084 audit protections. An audit UI is not required; authorized backend inspection must be possible. A failed or conflicting save leaves both value and history unchanged. All writes require standard-role same-agency server authorization; a Rep without ADMIN authority cannot mutate agency setup or actuals.

NON_WORKING_DATE_ACTUALS: Accepted qualifying weekend or holiday Activity remains included in its existing personal and reconciled agency actuals populations regardless of table visibility or working-date selection. Preserve coverage-date baseline selection, post-baseline additions, no double counting, independent VC reporting, new-month reset and immutable correction history exactly. Calendar classification and projection availability cannot suppress actuals or fabricate an official report.

---

SECTION_ID: B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- LOCKED_ADMIN_TEMPLATE_ADDITIONS
- AGENCY_SETUP_MUTATION_PERMISSION_MAPPING

SCOPED_RULE:
For this target, ACTIVE B087 satisfies AUTH-004's future-source prerequisite for `EDIT_OFFICIAL_REP_GOALS` with `ALL_REPS` scope and `MANAGE_AGENCY_GOALS` with `AGENCY_AGGREGATE` scope. Include both and their AUTH-004 view prerequisites in the locked ADMIN template; they do not enter the REP or MANAGER templates. `EDIT_OFFICIAL_REP_GOALS` covers individual monthly baseline and daily pyramid exceptions, while `MANAGE_AGENCY_GOALS` covers Allstate and VC monthly targets. The existing `SET_AGENCY_ITEM_OVERRIDE` is the separate OUTPUT-003 display floor and never authorizes dated report submission.

SCOPED_RULE:
Add `MANAGE_PERFORMANCE_POSITIONS` at `SYSTEM` scope for same-agency position definitions and monthly/daily defaults, requiring `VIEW_AGENCY_SETUP`; `ASSIGN_PERFORMANCE_POSITION_TO_REP` at `ALL_REPS` scope for same-agency Rep assignments, requiring `VIEW_REP_PROFILE` at `ALL_REPS` and `VIEW_AGENCY_SETUP`; `MANAGE_AGENCY_HOLIDAY_LIST` at `SYSTEM` scope for informational named dates, requiring `VIEW_AGENCY_SETUP`; `SUBMIT_AGENCY_ALLSTATE_REPORT` and `SUBMIT_AGENCY_VC_REPORT` at `AGENCY_AGGREGATE` scope for each stream's dated ordinary submissions and reasoned corrections, requiring `VIEW_AGENCY_SETUP` and `VIEW_AGENCY_ITEM_TOTAL` at `AGENCY_AGGREGATE`. These five named actions are distinct AUTH-004 catalog entries for this target and belong only to the locked ADMIN template with the stated scopes. They grant no role-template editor, direct permission builder, cross-agency write, old display-floor mutation, Leaderboard feed, or general agency true-up.

SCOPED_RULE:
The B077 composite Save rule applies to each changed People, goal, or assignment facet. Resolve current active user, locked role template, permission, compatible scope, prerequisite, agency membership, entity eligibility, and expected version on the server for each write, including corrections. ADMIN title, page visibility, Rep participation, and position name alone grant no mutation. Reject unauthorized or conflicting writes before authoritative value and immutable audit history change.

RULE_TYPE: CONTRACT
RULE_ID: B087_STANDARD_ADMIN_MANAGEMENT_COMPATIBILITY
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: Every currently valid active same-agency locked ADMIN assignment, including existing compatible version 1 and version 2 assignments, resolves the existing standard ADMIN management capabilities without assignment-version capability tiers. The seven newly effective version 1 actions are VIEW_REP_ACTIVITY, AMEND_ACTIVITY, EDIT_OFFICIAL_REP_GOALS and ASSIGN_PERFORMANCE_POSITION_TO_REP at ALL_REPS scope within the actor's agency; MANAGE_AGENCY_GOALS at AGENCY_AGGREGATE scope; and MANAGE_PERFORMANCE_POSITIONS and MANAGE_AGENCY_HOLIDAY_LIST at SYSTEM scope for actor-agency configuration only. Report and relevant read compatibility already defined here remain. No new permission name, custom grant, second role or cross-agency authority is created. Future competition management remains dependent on its separately implemented owning source and is not implemented or pre-granted by this package.

FIRST_PACKAGE_SAFEGUARDS:
Resolve current active identity, provider binding, compatible assignment, locked role, prerequisites, agency and feature-specific eligible entity on every protected request and transaction. Preserve expected-version or expected-absent checks, atomic authoritative value and audit history, last-effective-ADMIN protection and meaningful destructive-operation confirmation. B086's eligible same-agency target, nonfuture date, selected-row scope and trace rules remain unchanged. ADMIN management does not grant fallback personal identity or another Rep's private planner. Invalid or unknown assignments still fail closed.

FIRST_PACKAGE_UPGRADE_RETIREMENT:
Normal standard-role resolution requires no stored assignment rewrite or migration. Retire the obsolete peer-only version-upgrade interface and prevent new no-longer-required upgrade requests from changing assignment/setup versions or creating empty permission-grant audit events. Return the actual stored representation without claiming a version transition that did not occur. Preserve historical assignments, completed upgrade requests and immutable audits, including any existing authenticated historical request readback required by its retry contract; no new upgrade ceremony or self-grant workflow replaces the old one.

FIRST_PACKAGE_RELEASE_EFFECT:
An eventual approved runtime release makes the seven existing actions effective for valid legacy ADMINs without a stored migration. Source-candidate publication and source adoption do not themselves change effective production access. Release-time confirmation must explicitly include that application access expansion; cloud IAM, secrets, live assignments and records remain excluded.

RATIONALE: Standard ADMIN authority must not depend on a user-facing legacy upgrade ceremony while existing safeguards remain authoritative.
ENFORCEMENT: Verify all seven named compatibility effects and feature-specific denials, no assignment migration or empty grant audit, preserved history and separate release confirmation.

FOLLOWUP_CALENDAR_AUTHORITY: The existing Activity permission names cover only the following separately adopted working-date intent exception. A verified OWN_REP actor requires VIEW_OWN_ACTIVITY and EDIT_OWN_RECENT_ACTIVITY, its current mapped Rep and agency, the existing past self-edit cutoff and selected-month date scope for Add/remove. The proposed selected-month calendar-planning exception permits advance calendar dates only, without authorizing future Activity. A valid active same-agency ADMIN requires VIEW_REP_ACTIVITY and AMEND_ACTIVITY, current compatible scope and the B086 active operational non-test selected target and the same bounded calendar-only selected-month date exception. VIEW alone never writes; optional personal participation never supplies selected-Rep authority. Manager/Viewer, cross-agency, stale identity/assignment and ineligible targets gain no authority. Every calendar mutation rechecks actor, role, prerequisites, agency, target/date and expected version on the server and atomically records calendar state with distinct calendar set/remove trace. It is not Activity create/amend, does not alter Activity history, and creates no permission name, assignment migration, custom grant or live grant from source adoption.

FOLLOWUP_CALENDAR_READ: VIEW_OWN_ACTIVITY permits only the verified actor's current mapped OWN_REP calendar intent and its agency's relevant holiday dates. VIEW_REP_ACTIVITY permits the same narrow calendar read for a currently authorized B086 same-agency ADMIN selected eligible Rep. Resolve actor, assignment, scope, agency and target on each read; browser agency/Rep identifiers and cached capabilities are not authority. Return only the scoped date selections, necessary versions/read state and active agency holiday dates/names, not another Rep's calendar, private planner, full Setup, report history or unrelated configuration. Read capability never authorizes calendar SET/REMOVE.

PROPOSED_STATS_AVAILABILITY_AUTHORITY:
Only after separate source adoption and implementation invocation, extend the narrow calendar exception to scoped availability set/change/clear and readback. A read requires VIEW_OWN_ACTIVITY for the current verified personal Rep and mapped agency, or VIEW_REP_ACTIVITY for a currently valid same-agency ADMIN's B086 eligible selected target. Reads do not require the corresponding write permission. An OWN_REP availability write additionally requires EDIT_OWN_RECENT_ACTIVITY and the existing current-plus-previous-two-month past-edit cutoff; an ADMIN selected-Rep availability write additionally requires AMEND_ACTIVITY and B086's active operational non-test same-agency target. Both calendar contexts may plan ahead only within the verified selected month under PROPOSED_SELECTED_MONTH_CALENDAR_PLANNING_EXCEPTION; this exception also applies to the separately versioned working-date SET/REMOVE operation, never to Activity entry. Recheck current identity, assignment, capability, agency and target on every read; additionally recheck date/month and expected version in the authoritative write transaction. Preserve invalid-assignment, cross-agency and ineligible-target denials. VIEW alone cannot write. Return only relevant scoped availability, necessary versions/read states and the existing scoped selections/holiday inputs, including authorized future calendar dates. Availability transitions require their own versioned immutable audit and replay semantics, independent of Activity and selection transitions. This proposal adds no permission name, role, custom grant, stored assignment migration, live grant or access to another Rep's private planner. It is an explicit proposed exception, not a claim that existing Add/remove authority already permits availability writes.

SCOPED_AMENDMENT:
After this correction's separate source adoption, each own-Rep Activity create/update and each B086 ADMIN selected-Rep create/amend transaction must read and validate the current scoped availability for that effective date before accepting the Activity mutation. Reject a full-day OOO mutation without changing its saved row, values, revision, operational-history markers or audit. Protect unavailable or invalid required availability separately from successful absence. Client disabling alone is insufficient: concurrent Activity and availability transactions must serialize through the same authoritative availability state. A write committed before OOO may remain accepted and visible; an OOO commit first prevents the later Activity write until availability is restored. Existing identity, role, agency, target, deletion, mapping, date and expected-row revision/absence checks remain in force, as do confirmed-write and replay safeguards. Use existing scoped availability and Activity stores/audits; add no Activity-version acknowledgement store, permanent override, new capability, migration or live grant. Existing own recent-write and selected ADMIN target rights continue to govern availability restoration.

SELECTED_ADMIN_STATS_AUTHORITY: Only under a separately adopted bounded invocation, each currently valid active same-agency locked ADMIN assignment, including existing compatible versions without stored upgrade, resolves the existing AUTH-004 VIEW_REP_STATS permission at ALL_REPS scope with its catalogued VIEW_REP_DATA prerequisite at ALL_REPS. These are existing catalog names; the runtime currently omits them, so the future implementation makes this exact two-name dependency closure effective for the bounded Stats consumer. It adds no role, permission vocabulary, custom grant, migration, Manager/Viewer surface or cross-agency authority. Every selected Stats read independently verifies current admitted identity, provider binding, active compatible assignment, role, capability/dependency scopes, actor agency and active operational non-test non-deleted selected Rep. Existing VIEW_REP_ACTIVITY remains required for reuse of the selected raw Activity/calendar read path; VIEW_REP_OFFICIAL_GOALS remains required for the selected official-goal read. Do not alias those rights, use a client selector as authority, or accept a selected owner on the own-only API. Read-only Stats never requires AMEND_ACTIVITY and never grants writes. Source adoption changes no live account. Release review must disclose the exact newly effective catalogued Stats rights; IAM, secrets, stored assignments and production facts remain outside scope.

---
SECTION_ID: B087_LEGACY_ADMIN_READ_COMPATIBILITY_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SAME_AGENCY_ADMIN_PERFORMANCE_READ_COMPATIBILITY
- LEGACY_LOCKED_ADMIN_ASSIGNMENT_BOUNDARY
- HOME_AGENCY_PAYLOAD_BOUNDARY

SCOPED_RULE:
Every currently valid, active, same-agency locked ADMIN assignment, including an existing version 1 assignment, may resolve `VIEW_REP_OFFICIAL_GOALS` with `ALL_REPS` scope and `VIEW_AGENCY_GOALS` and `VIEW_AGENCY_ITEM_TOTAL` with `AGENCY_AGGREGATE` scope for the B087 Setup and agency-performance reads. The server must verify the current user access state, identity, assignment, permission scopes, and agency context on each protected read. The ADMIN title or client-visible capability list alone is insufficient. REP access remains limited to the source-authorized agency Home summary and the Rep's own goal; neither this rule nor a performance position grants REP, MANAGER, or VIEWER access to ADMIN Setup or report detail.

SCOPED_RULE:
This read compatibility preserves the three named read permissions and the agency-report compatibility below. The proposed first-package standard ADMIN compatibility in B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY replaces the former capability tiers only after its separate human source adoption and merge and bounded runtime implementation. No existing assignment is rewritten by a read or unrelated People edit. Server authorization and the declared data scopes remain required.

SCOPED_RULE:
Home agency reads remain a narrow same-agency summary for currently admitted ADMIN and REP users under B087_SETUP_SURFACE_AMENDMENT. Home receives no report editor/history or full Setup payload. Setup-only authorized report reads and writes retain their existing server prerequisites; this read boundary never substitutes a selected Rep or agency for OWN_REP personal access.

ADOPTION_BOUNDARY:
This version 1 read compatibility changes effective read access when an approved runtime release is deployed, without a stored assignment migration. This source-only amendment does not grant live access, approve deployment, change any assignment, or authorize runtime implementation before its separately reviewed source merge. The prior B087 adoption decision does not approve this later compatibility change.

SELECTED_STATS_GOAL_READ: For the independently authorized selected-ADMIN Stats consumer only, a current compatible ADMIN with VIEW_REP_STATS and its VIEW_REP_DATA dependency plus existing VIEW_REP_OFFICIAL_GOALS may read the selected eligible same-agency Rep's resolved official benchmark for the validated report month. Reuse dated histories and current entity/deletion checks without a personal Rep mapping, full Setup response or own-goal API expansion. Absent target, failed goal read, missing goal and intentional configured zero remain distinct. This is a read-model consumer, not goal management or a grant to REP/MANAGER/VIEWER.

---
SECTION_ID: B087_LEGACY_ADMIN_REPORT_SUBMISSION_COMPATIBILITY_AMENDMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SAME_AGENCY_ADMIN_AGENCY_REPORT_SUBMISSION
- LEGACY_LOCKED_ADMIN_ASSIGNMENT_BOUNDARY
- VERSION_TRANSITION_PERMISSION_DELTA

SCOPED_RULE:
Every currently valid, active, same-agency locked ADMIN assignment, including an existing version 1 assignment, may resolve `SUBMIT_AGENCY_ALLSTATE_REPORT` and `SUBMIT_AGENCY_VC_REPORT` at `AGENCY_AGGREGATE` scope. The server must verify current user access state, identity, assignment, locked role, compatible scope, `VIEW_AGENCY_SETUP`, `VIEW_AGENCY_ITEM_TOTAL`, and agency context for each report write. ADMIN title or client-visible capabilities alone do not authorize a write. REP, MANAGER, and VIEWER assignments gain neither permission.

SCOPED_RULE:
This compatibility covers only dated ordinary submissions and reasoned corrections of agency Allstate and VC actuals. It preserves the B087 previous-day Allstate baseline, subsequent qualifying saved Activity additions, independent manual VC value and cutoff, expected-version concurrency, and atomic immutable before/after audit with actor, server time, entity, period, and correction reason. Report submission permissions do not themselves authorize other setup or Activity actions; the existing named standard ADMIN capabilities are governed separately by B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY. No cross-agency write authority is introduced.

SCOPED_RULE:
This compatibility does not rewrite a stored version 1 assignment. Under the proposed first-package standard ADMIN rule, retire new no-longer-required version-upgrade mutations without deleting historical assignments, requests or audits; preserve actual stored-version truth and authenticated historical retry readback. Do not create an empty grant event for rights already effective through current role resolution.

ADOPTION_BOUNDARY:
This source amendment does not grant live report-editing access, approve deployment, change an assignment or actual, or authorize runtime implementation before its separately reviewed source merge. An approved runtime release would expand effective report-editing access for existing valid version 1 ADMIN assignments without a stored migration; that release requires its own explicit decision.

---

SECTION_ID: B087_SOURCE_ADOPTION_DEPENDENCIES
SECTION_TYPE: CHECKLIST
SECTION_SCOPE:
- ADOPTED_SCOPE_CLASSIFICATION
- IMPLEMENTATION_PREREQUISITES

IMPLEMENTATION_PREREQUISITE:
- Human-reviewed source merge, exact-head governance validation, and explicit human invocation of the bounded implementation target are required.
- Implement only the explicitly invoked bounded subset: existing three Setup pages and their declared behavior, or the first package for standard ADMIN compatibility, role-aware official Goals management, shared own-goal consumption by personal Home/Goals/Stats and scoped management draft lifetime. Preserve B077/B083 identity and access safety, existing records, Activity history and historical attribution. A first-package invocation does not authorize the rest of the backlog.
- Recheck current owning source, domain indexes, behavior-topic and authority-lane routes, build-readiness route, dependency map, and implementation evidence from current main before coding.
- Use synthetic records for tests and do not perform production migration, live writes, deployment, IAM or credential changes.

TARGET_ID: AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
TARGET_STATE: AUTHORIZED_FOR_FUTURE_HUMAN_INVOKED_IMPLEMENTATION_ONLY_AFTER_HUMAN_REVIEWED_MERGE
TARGET_ARTIFACTS: Bounded frontend pages, server-authorized agency commands and reads, compatible existing persistence, audit, tests and a separate draft implementation PR. The proposed first package includes role-aware Goals navigation/composition and reusable official editors; standard ADMIN resolver/session compatibility and obsolete-upgrade retirement; shared own-goal read states and mapping into personal Home/Goals/Stats; and administrative/personal draft-lifetime separation. No deployment, runtime merge, production migration or data write, IAM, credential or security-rule change is authorized.

FIRST_PACKAGE_DELIVERY_ORDER: After separate source adoption and human-reviewed merge, explicitly invoke the first package under this target. Align standard ADMIN resolution and obsolete-upgrade handling; compose the role-aware official Goals workflow using existing editors/history; connect shared own-goal read states and unchanged calculations; validate synthetic acceptance and independent exact-head review; then stop for runtime merge and release decisions. These are cohesive implementation phases, not authority to execute from this source candidate.

FOLLOWUP_DELIVERY_ORDER: After separate human source adoption and merge, implement two reviewable runtime steps under the verified owner request. First deliver compact shared Home/Setup-only reporting, header consistency and safe holiday/weekend Activity visibility using existing report and Activity truth. Then deliver durable Rep working-date intent, explicit scoped server actions/history and official Rep projection calendar consumption. The second step is persistence/authorization integration, not a CSS tweak, and must not be represented as complete by temporary reveal state. Each runtime candidate receives exact-head validation/review and separate merge/release decisions. No agency numeric forecast is a prerequisite to the first step, and neither step supplies its unresolved formula.

FOLLOWUP_ARTIFACT_BOUNDARY: Permit only the bounded shared Home/header/Activity visibility and calendar read plumbing, and the separate compatible server-side per-Rep working-date persistence/actions/read states, projection input mapping and synthetic tests. Storage representation remains an implementation detail under existing server-only data boundaries; this source defines no collection schema or security-rule change. No real records, historical backfill, stored assignments, cloud IAM, credentials, deployment or migration are authorized by this source candidate.

---

SECTION_ID: B087_REVIEW_AND_IMPLEMENTATION_GATE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- HUMAN_SOURCE_ADOPTION
- BOUNDED_IMPLEMENTATION_BOUNDARY

RULE_TYPE: REQUIREMENT
RULE_ID: B087_SOURCE_PR_CANNOT_CONTAIN_IMPLEMENTATION
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: This source PR contains no runtime implementation. Runtime work starts only after this scoped source amendment is human-reviewed, merged, routed, and the exact target is human-invoked.
RATIONALE: Source approval, execution, runtime merge and deployment are separate decisions.
ENFORCEMENT: Do not mix runtime artifacts into the source PR or treat CI as human review, merge, deployment, or production-data approval.

REVIEW_CHECK:
Owner approved next-month/no-proration position timing, persistent rep baseline classification, VC item units and independent cutoff, OUTPUT-003 separation, and qualifying saved Allstate Activity reconciliation. Independent read-only exact-head review must verify that the adopted text and routes reflect those decisions.

VALIDATION_NOTE:
No production migration, live write, fake preview data, deployment, IAM, credential change, new Activity target/row semantics, Leaderboard feed or deferred pyramid/pace calculation change is authorized. Existing B086 eligibility and overlay remain; the proposed seven-right ADMIN compatibility has only its explicitly gated effective-access consequence.

RULE_TYPE: INVARIANT
RULE_ID: B087_FIRST_PACKAGE_SOURCE_RUNTIME_RELEASE_GATE
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: The verified owner product direction is not source adoption, merge, runtime invocation or release approval. This revised source candidate stops at draft source PR and exact-head evidence until separately adopted and merged. Runtime work then requires the parent's bounded first-package instruction. No actual user testing, production seeding, live assignment/report write, migration or deployment follows automatically. An eventual release confirmation must name the seven-right legacy ADMIN effective-access expansion.

RATIONALE: The resolved product decision and candidate evidence cannot supply source promotion or production authority.
ENFORCEMENT: Stop this source candidate at draft PR until separate human adoption and merge; require bounded runtime invocation and separate release confirmation before effective production expansion.

FOLLOWUP_GATE: The 2026-10-27 quick-tweaks instruction permits bounded source preparation, validation, independent exact-head review and a draft source PR. It does not adopt or merge this amendment. The already requested runtime work may proceed only after the necessary source has been separately adopted and merged; stop each runtime candidate before merge or deployment. Preserve unresolved agency projection cells and never imply that workflow success, a source pointer or this record supplies owner approval.

STATS_AVAILABILITY_CANDIDATE_GATE:
The B060 calculated Stats and availability extension is a local source candidate using the explicit eight-hour standard, proportional partial-day direction, requested Activity popups and confirmed selected-month future calendar planning. It still requires source validation, independent review, adoption/merge and a separate bounded implementation invocation. It is not authorized for current-run runtime changes, publication, production access, source promotion or deployment. Adoption must identify the exact formulas, proposed precision/range, calendar-only future-date exception and consumers; later release review must disclose the new durable availability, atomic batch and advance-calendar actions under existing scoped rights. Future Activity remains prohibited and no agency forecast cutoff is supplied by this candidate.

SCOPED_AMENDMENT:
The report-aligned personal Stats source correction includes selected-month dated own-goal reads, confirmed-empty statistical inputs and shared current-month official projected finish, cent-preserving future premium entry, and the narrow Add OOO presentation cleanup. The currently verified instruction covers local source candidate preparation, validation and independent review only. It grants no publication, source adoption/merge, runtime implementation, deployment, new permission, production-record change, history backfill or presence-metadata redesign. Existing weekend popup behavior, agency calendar, agency forecast deferral and historical pyramid remain unchanged; older package approval records do not supply this candidate's later gates.

SCOPED_AMENDMENT:
The owner requested the full-day OOO Activity row flag and editing lock through verified parent task 01a173bb-a619-7048-809d-a0826a5b50e1 on 2026-10-29. The present bounded instruction covers only local preparation, governed source writes, validation and independent review of B087 with its narrowly affected B073/B085 clauses and necessary pointers. It does not adopt this new consumer, authorize runtime OOO locking, commit or publish this source candidate, merge, deploy, change production records, or widen access. Prior source and release approvals remain scoped to their completed deliveries. The pending date-display correction is separable, and no unlisted Stats analysis, automatic insight or monitoring feature follows from this amendment.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SCOPED_SOURCE_REVIEW

ACCEPTANCE_CRITERIA:
- The ACTIVE scoped CHANGE names its exact amendments and leaves unlisted authority unchanged.
- The one-workspace and goal-editing exclusions are replaced only for this bounded target.
- The new dated agency actual is distinct from OUTPUT-003's display floor; no Leaderboard feed is added.
- Routes name this target and preserve implementation, merge, deployment, and production-data gates.
- The proposed standard ADMIN compatibility resolves all seven existing management capabilities for valid legacy/current assignments without a stored migration, while current identity, agency, entity, prerequisites, concurrency, audit and last-ADMIN safeguards remain. Home/personal payloads stay bounded; invalid assignments fail closed.
- Performance editor drafts remain tab-only, actor-scoped and non-authoritative; stale versions require explicit review, and browser-mandated navigation does not falsely promise a Stay outcome. People and Activity recovery remain unchanged.
- No application code, production data, deployment, IAM, credential, or deferred calculation change accompanies this source PR.

FIRST_PACKAGE_SYNTHETIC_ACCEPTANCE:
- Legacy/current, participating/nonparticipating and sole ADMIN fixtures complete the same approved management workflow. REP, inactive, cross-agency, invalid-assignment and feature-ineligible attempts leave value and audit unchanged. No read or obsolete upgrade silently rewrites an assignment or emits an empty grant audit; historical requests/audits remain intact.
- Non-Rep ADMIN reaches official Goals directly and through navigation without enabling personal participation. Three Reps cover position default, continuing individual exception and unconfigured state; reset restores fallback, intentional zero stays distinct, next-month default preserves current month, explicit current-month changes use whole-month semantics and history remains reconstructable.
- Known accepted Activity produces matching official goals, unchanged pace/remaining calculations and daily OR-pyramid outcomes across personal Home/Goals/Stats. Read failure differs from unconfigured. Successful absence remains distinct in Activity history; the later B060/COMP-002 Stats and shared current-month official projected-finish consumption use zero after that successful read, without altering the earlier package's unlisted Home/Goals behavior. Slow old responses cannot replace newer identity/month state; confirmed save refreshes consumers and uncertain/conflicting save retains reviewable edits.
- Personal eligibility loss clears only personal context and does not discard same-account administrative goal edits. Account/agency/role changes clear affected contexts. Existing authorized ADMIN Activity review/amendment and bounded absent-day creation retain B086's date, entity, expected-version/absence and trace requirements.
- Source grammar, routing, language/vocabulary, complexity and independent exact-head review cover every changed formal source. Later implementation validation covers agency-performance/setup/auth/Activity regressions, rendered role navigation/goal propagation, lint and build using isolated synthetic data; no production-write smoke test is required or authorized.

FOLLOWUP_SYNTHETIC_ACCEPTANCE:
- Admitted REP, tracked ADMIN and non-Rep ADMIN receive the same own-agency compact actuals summary; only eligible personal contexts mount personal widgets. Non-Rep ADMIN keeps Setup landing and has a usable Home entry. Invalid assignment, unavailable verification, unsupported role and cross-agency requests fail closed. Home sends no report command and receives no full Setup/report-editor payload; Setup reporting/history/conflicts remain usable.
- Only SAI actual/projection and VC actual/projection occupy the compact agency strip near Home's top. Missing VC/report, saved zero, Activity-derived SAI, read failure and projection-unavailable states remain distinct. Existing reconciliation gives identical actuals before and after layout/calendar changes, including worked holidays/weekends and report catch-up/corrections.
- People/Positions/Settings share navigation vertical centers, header/type metrics and responsive behavior, including the prior breakpoint region; dropdown hover, click, tap, keyboard, focus, sign-out and dirty navigation remain intact. No page-specific positional offset hides the layout cause.
- Activity's today highlight and editing/focus boundary remain distinct at the denser desktop row/column sizes. Local computed layout and screenshots confirm no clipped values, text loss or overlap, with preserved hover, Tab/arrow navigation, metric fields, row inclusion, autosave and pending edits.
- Empty weekday holidays hide like unused weekends; ordinary weekdays remain visible; weekend holidays appear once. Saved positive content/detail, dirty/invalid drafts, conflicts and pending/unconfirmed work remain reachable. Zero-only saved history survives hiding/reveal. Read failure never silently empties the calendar or hides retained work. Today focus, month/year/agency rollover and late responses preserve correct context.
- Temporary reveal alone never persists a working date or changes a forecast. In the durable step, blank Add survives reload as calendar intent without Activity; Activity Discard leaves confirmed intent intact. Already-visible saved dates support explicit selection/removal; removal preserves Activity/history and never reselects from metrics. Concurrent/repeated/failed calendar actions preserve versions and truthful audit.
- Default weekends and agency holidays do not count for agency projections even when every Rep selects them. Each selected non-working date counts once only in its Rep projection, including blank elapsed dates; worked Activity remains in all actuals. Future Activity and unauthorized actor/target/date changes are rejected; valid selected-month future calendar declarations follow the proposed bounded exception above. No historical row backfill or inferred selections occur.
- Official personal projection uses the verified Rep calendar with the same own-Rep Activity population, current-month window, today-inclusive cutoff, target prerequisites and run-rate arithmetic. The explicit B060 correction gives both Home and Stats a zero numerator after successful empty Activity; failed reads, unknown calendar, missing required goal and zero elapsed dates remain protected. Historical months use dated goals and benchmarks without a current-month or invented historical forecast. Pyramid behavior, daily thresholds, OOO weights, private planning and unlisted monthly pace/needed-rate outputs remain unchanged. Agency numeric forecasts stay unavailable until their separate cutoff/numerator policy is adopted.

VALIDATION_STATEMENT:
Add OOO presents dates and Out all day, Half day or initially blank Partial day working hours; 2 hours and explicit eight-hour restoration work with unchanged authoritative versions, multi-date review, atomic saves, cancel, retry and conflict handling. Ordinary weekday absence does not require an unrelated weekend detour. The accepted Add weekend day checklist, complete selected-month candidates and additive Add to calendar behavior remain unchanged. Confirmed Activity, availability or goal updates refresh the relevant scoped Stats sections without mixing identity/month state or permitting production test writes.

VALIDATION_STATEMENT:
Synthetic validation of the OOO editing correction covers confirmed 0, 2, 4 and 8 hours, verified absence and failed/malformed availability; OOO and partial badges; retained saved metrics/premiums/household detail and unchanged actuals; pending/invalid/in-flight/unconfirmed/conflicting edits and recovery; repeated, canceled, uncertain and stale-context calendar actions; own and selected ADMIN transaction guards and their races; restoration by a participating or non-Rep ADMIN under existing same-agency target authority; role/date/agency/identity denials; and Tab, arrows, modal focus and read-only detail access. A future calendar plan never enables future Activity, and restoration never removes other write safeguards. Existing calendar weights, formulas, historical pyramid results, working-date intent and agency calendar remain unchanged. Source checks and independent review precede adoption; runtime and release decisions remain separate.

UNIFIED_ACTIVITY_ADMIN_ACCEPTANCE:
- ADMIN with own Rep opens the standard table for self/current agency month with the selector available. Non-Rep ADMIN sees an explicit unselected state without arbitrary Rep data. REP sees no administrative selector.
- Choose another Rep, inspect a past month, then choose a third Rep: the third target starts in the current agency month. Cancel a dirty/conflicted context switch: retain the previous target/month/draft. Late responses and lost-save recovery cannot cross those contexts.
- Current and arbitrary valid historical months display through the same table; empty confirmed months do not force selection to the newest row. Future entry and existing lifecycle/agency protections remain. Own recent and administrative older/other-target commands retain their distinct expected revision/absence and audit attribution.
- Selected ADMIN calendars and OOO restoration target the displayed Rep/month, including non-Rep ADMIN and selected self. Read-only/cross-agency/invalid-assignment contexts cannot write. No target selection changes personal Home/Goals/Stats identity.

ADMIN_STATS_ACCEPTANCE: Validate compatible legacy/current ADMIN with and without own Rep; own default, explicit non-Rep selection, every-Admin selector, ordinary REP own-only, no arbitrary target, and no write capability needed for reading. Two eligible Reps with different saved rows, dated goals, availability and holidays produce the unchanged correct selected/current-prior report while preserving the existing period. Rapid target/period/account/agency switches, delayed and revoked responses, failed roster/Activity/goal/calendar reads, confirmed-empty zero, explicit zero goals and missing goals never mix identities or masquerade as another Rep's data. Confirmed own and selected-Admin Activity saves refresh the relevant Stats on return without adopting unsaved/unconfirmed edits. Contextual Activity links preserve the explicitly authorized Rep/month/date after guards, including when Activity is already open; cancel retains pending work; default entry remains current month; no navigation auto-adds a non-working day, writes data or enables future Activity. Existing Activity selection does not implicitly retarget independent Stats; explicit approved navigation is the only contextual exception.

---
SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SCOPED_AMENDMENT_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B087_CONTROLS_ONLY_DECLARED_AMENDMENTS_AFTER_MERGE
APPLIES_TO:
- AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_TRANCHE
STATEMENT: After human-reviewed source merge, B087 controls only the exact listed amendment scope and bounded future implementation target.
RATIONALE: Unlisted owner rules and source-only versus runtime boundaries must remain clear.
ENFORCEMENT: Read B087 with current owning sources and later amendments. Do not infer broader access, Competition, deferred calculations, runtime merge, or deployment authority.
