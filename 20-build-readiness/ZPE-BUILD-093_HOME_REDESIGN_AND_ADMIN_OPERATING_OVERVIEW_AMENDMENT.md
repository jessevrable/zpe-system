DOC_ID: ZPE-BUILD-093
DOC_TITLE: Home Redesign and Admin Operating Overview Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.1
CREATED_DATE: 2026-11-06
LAST_UPDATED: 2026-11-09
LAST_APPROVED: 2026-11-09
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- HOME_REP_FIRST_DRAFT_DISPLAY_PRIORITY
- HOME_ADMIN_OPERATING_OVERVIEW_FIRST_DRAFT
- HOME_ADMIN_SELECTED_REP_OPERATIONAL_VIEW

OWNS:
- B093_SKELETON_CHECKPOINT
- B093_SCOPED_CHANGE_AND_ADOPTION
- B093_REP_HOME_COMPOSITION
- B093_ADMIN_HOME_PERIOD_AND_SCOPE
- B093_ADMIN_HOME_METRIC_AND_COVERAGE_RULES
- B093_ADMIN_SELECTED_REP_PRIVACY
- B093_ACCEPTANCE_CHECK
- B093_FINAL_RULE

DOES_NOT_OWN:
- ACTIVITY_CAPTURE_VALIDATION_OR_MUTATION
- OFFICIAL_GOAL_OR_POSITION_MUTATION
- PRIVATE_PLANNING_SHARING
- NEW_ROLE_PERMISSION_OR_AUTHORIZATION_SCHEMA
- MANAGER_ASSIGNED_TEAM_OR_CUSTOM_ROLE_IMPLEMENTATION
- AGENCY_TARGET_REPORT_OVERRIDE_OR_PROJECTION_REINSTATEMENT
- COMPETITION_SCORING_OR_BADGES_SYSTEM
- FIRESTORE_SCHEMA_OR_PRODUCTION_DATA_MUTATION
- RUNTIME_MERGE_OR_DEPLOYMENT_APPROVAL

DEPENDS_ON:
- ZPE-004
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-053
- ZPE-BUILD-055
- ZPE-BUILD-060
- ZPE-BUILD-063
- ZPE-BUILD-064
- ZPE-BUILD-083
- ZPE-BUILD-086
- ZPE-BUILD-087
- ZPE-BUILD-089
- ZPE-BUILD-092
- ZPE-AUTH-004
- ZPE-TIME-001
- ZPE-ACTIVITY-006
- ZPE-COMP-002
- ZPE-OUTPUT-002
- ZPE-COMPETITION-001

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-055_REP_HOME_FOCUS_AND_COACHING_INTERPRETATION_LAYER_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md
- 20-build-readiness/ZPE-BUILD-083_ADMIN_PERSONAL_REP_PARTICIPATION_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-086_AGENCY_ADMIN_ACTIVITY_REVIEW_AND_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 20-build-readiness/ZPE-BUILD-092_HOME_COMPLETED_WORKDAY_PROJECTION_AMENDMENT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- HOME
- ADMIN_OPERATING_OVERVIEW
- REP_HOME
- SCOPED_AMENDMENT
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B093_SKELETON_CHECKPOINT
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_CREATION_CHECKPOINT
- HOME_REDESIGN_SOURCE_ROUTE

CHECKPOINT_WORK_TYPE: SCOPED_CHANGE_DOCUMENT under ZPE-004 for owner-approved Home first-draft behavior.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-093_HOME_REDESIGN_AND_ADMIN_OPERATING_OVERVIEW_AMENDMENT.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; ZPE-BUILD-093 is unassigned on verified main a0231741.
CHECKPOINT_OWNERS: B053/B055 own Rep Home presentation and focus-layer obligations; B063/B064 own canonical Home mode and operating overview responsibility; B089 controls agency scorecard retirement; AUTH-004, TIME-001, ACTIVITY-006, COMP-002 and OUTPUT-002 retain their authority and calculation boundaries.
CHECKPOINT_NON_GOALS: This amendment does not authorize a new agency target/report/scorecard, private planning sharing, manager all-rep fallback, role or permission schema, Activity workflow, production data mutation, runtime merge or deployment.
CHECKPOINT_ROUTING: B000, B002, REGISTRY-1/2/3/4 and GRAPH-002 must expose the scoped amendment after its reviewed adoption. Existing owning source remains in place with this exact bounded replacement.
SOURCE_ADOPTION_UPDATE: On 2026-11-09 Jesse explicitly approved adopting the requested personal-Home default for rep-enabled users and reporting-period controls only on Team overview as part of this fix. This same-document update does not expand Manager permissions or authorize runtime merge or deployment.

SOURCE_ADOPTION_DECISION: On 2026-11-06 Jesse explicitly approved adopting the described Home Admin design amendment, after approving implementation of both reviewed Home first drafts. This source-only branch is provisional until reviewed merge; runtime merge and deployment remain separate decisions.

---

SECTION_ID: B093_SCOPED_CHANGE_AND_ADOPTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_FIRST_DRAFT_SOURCE_CONFLICT
- SOURCE_ADOPTION_BOUNDARY

AMENDS:
- ZPE-BUILD-053.REP_HOME_DISPLAY_COMPOSITION
- ZPE-BUILD-053.REP_HOME_PYRAMID_HIT_AND_STREAK_DISPLAY_BOUNDARY
- ZPE-BUILD-053.REP_HOME_COMPACT_LEADERBOARD_SNAPSHOT_BOUNDARY
- ZPE-BUILD-055.ONE_PRIMARY_FOCUS_RULE
- ZPE-BUILD-063.DEFAULT_HOME_MODE_AND_RESOLUTION_BOUNDARY
- ZPE-BUILD-063.NAVIGATION_IMPLICATION_BOUNDARY for ADMIN Home landing
- ZPE-BUILD-063.EXPLICIT_BLOCKED_BEHAVIOR for this exact approved Home route, view selector and read-only data presentation
- ZPE-BUILD-064.OPERATING_OVERVIEW_REQUIRED_SECTION_MODEL
- ZPE-BUILD-064.SELECTED_PERIOD_SUPPORT_ACTIVITY_SECTION
- ZPE-BUILD-064.PODIUM_SECTION_RESPONSIBILITY
- ZPE-BUILD-064.REP_SUMMARY_FOCUS_SECTION
- ZPE-BUILD-064.METRIC_PRIORITY_AND_EXCLUSION_RULES
- ZPE-BUILD-083.B083_CLIENT_CONTEXT_AND_HOME_BOUNDARY.HOME_RULE
- ZPE-BUILD-087.B087_SETUP_SURFACE_AMENDMENT.HOME_ACCESS_BOUNDARY for ADMIN Home landing and agency-only presentation
- ZPE-COMP-002.DERIVED_METRIC_CALCULATION_SEMANTICS for Home-only complete-team pooling of Policies per Quote and Sold Allstate Items per Quote
SUPERSEDES: Only the listed Home first-draft presentation, focus, Admin mode, navigation, operating-overview and Home-only ratio requirements where this document states a replacement. No whole-document supersession.
CONFLICTS_WITH: B053 requires a recommended focus, Pyramid streak and compact leaderboard; B055 requires one primary coaching focus; B063/B083/B087 preserve Agency Setup as non-Rep ADMIN default landing and leave Operating Overview unimplemented; B064's older Today/week/month support-only period selector and podium priority do not express the approved period-bound Admin first draft. B089 independently retired the agency Allstate/VC scorecards, targets and projections and already controls that retirement. COMP-002's own-Rep recorded-ratio population does not authorize Admin team pooling, and its general items-per-quote I/Q is not the requested Home SAI-per-quote AI/Q.
OVERRIDE_TYPE: SCOPED_REPLACEMENT_AFTER_SEPARATELY_APPROVED_ADOPTION_MERGE.
MIGRATION_REQUIRED: None. Preserve saved Activity, official dated goals, calendar, competition, user and audit data. This is a read/display change, apart from invoking existing authorized Activity entry on personal Home.
VALIDATION_REQUIRED: Source validation and exact-head human review; connected synthetic browser tests for period scope, incomplete reads, roles, selected Rep privacy, entry save, responsive views and existing-page links.
ACCEPTANCE_CRITERIA: The bounded Rep and Admin compositions and protections below render from authorized connected inputs. No retired agency scorecard or fabricated streak/coverage appears.
INTEGRATION_TARGET: B053/B055 for Rep composition; B063/B064 and the named B083/B087 Admin landing/presentation handoffs for Admin mode and operating overview; COMP-002 for both bounded complete-team pooled 100*P/Q and AI/Q relationships. B089, B092 and all unlisted calculation, Activity, authorization, goal and time source remain controlling.
EXPIRATION_CONDITION: This approved source branch is provisional until reviewed adoption merge. After that merge this exact scope controls until integrated or superseded under ZPE-002.

OWNER_DIRECTION:
Jesse approved implementation of the reviewed Rep and Admin first-draft designs and explicitly approved adoption of the described Admin design amendment on 2026-11-06. Home is a daily workspace. The Pyramid should be a meaningful visual even before Activity is entered. Admin Home serves Howie's operating overview and permits authorized inspection of an individual's operational Home without private planning. The prototypes are design examples, not live facts or a new calculation authority. Source adoption does not approve runtime merge, deployment or production-data mutation.

---

SECTION_ID: B093_REP_HOME_COMPOSITION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_HOME_FIRST_DRAFT
- PERSONAL_PYRAMID_AND_CONTEXT

REP_DEFAULT:
An operational REP opens their own Home. An ADMIN with a separately authorized eligible own-Rep participation scope defaults to their own personal Home and may explicitly choose Team overview. Do not infer Manager or custom-role participation. The greeting is warm and concise; no explanatory banner is required for ordinary complete state.

PERSONAL_SUMMARY:
Lead with current-month saved qualifying Sold Allstate Items and current-month reported household count, clearly identifying the period. Current SAI actuals remain distinct from B092's Home projected finish window. Households are reported Activity counts, not a derived unique-customer claim. Preserve official dated goal context and protected missing-goal/read states. Do not place a monthly SAI target against a daily chart; the old chart is omitted from this first draft.

PYRAMID:
Render the existing Pyramid as an integrated, prominent visual with four independent qualifying goal paths. Use the current governing Pyramid goal and qualifying-Activity definitions; one path's success does not imply another's. Show a ready-to-start state before any qualifying Activity. A streak or recognition appears only when its exact qualifying definition and complete historical data are available; otherwise omit it or state progress without a streak claim. Do not create a general badge system.

DAILY_WORKSPACE:
Offer a same-day quick-entry popup through the existing authorized Activity workflow, with a visible save result and draft-discard protection. Refresh Home from confirmed saved Activity, not draft values. Show an active authorized competition snapshot when one exists; otherwise show a personal current-week momentum summary with an explicit period. Recognition is conditional and truthful. Keep the user's own private goals on their own Home under B089's private-planning boundary. The first draft does not require B055's fixed-order one-primary-focus suggestion or a compact leaderboard when no relevant competition exists. No unsupported coaching inference may be labeled as intelligent guidance.

---

SECTION_ID: B093_ADMIN_HOME_PERIOD_AND_SCOPE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_DEFAULT_HOME_MODE
- ADMIN_PERIOD_AND_POPULATION

MODE:
An authorized ADMIN with eligible own-Rep participation lands on personal Home after login and opens personal Home through primary Home navigation. An authorized ADMIN without eligible own-Rep participation defaults to Home Operating Overview. An explicit Team overview choice remains available to an eligible participating ADMIN and is scoped to the current user, agency and own-Rep identity, not carried to another identity. This replaces only B063/B083/B087's non-Rep ADMIN Agency Setup default landing and narrow agency-only Home presentation; Agency Setup remains available through its existing authorized navigation. This exact owner-approved Home route/default, overview, subject selector and read-only data fetch/presentation are the bounded exceptions to B063's future-source and blocked-behavior lists; they do not authorize a role switcher, impersonation, new backend authority or unrelated navigation. A selected-Rep control may open that Rep's read-only operational Home within the same canonical Home route. It changes the display subject only, not actor identity, role, global Stats selection, write authority or private-planning owner. Ordinary REP Home stays own-Rep only. Manager-assigned team behavior and custom-role participation require later source and implementation work.

POPULATION:
Use currently active, operational, non-test Reps in the Admin's own agency for team summaries. A visible selector and server-side readers must both enforce same-agency eligibility. The actor's own Rep record participates only if it independently qualifies. Former, test, foreign-agency or unverified records are excluded or protected, never silently mixed into team totals.

PERIODS:
Provide Today, Yesterday, This Week and Month-to-Date on Team overview only in the agency's America/Chicago calendar, replacing B064's support-only Today/Current week/Current month selector for this Admin first draft. Label each selection and bind every team total, Rep row, ratio and recent-activity item, including Policies and SAI, to it. Today is an in-progress day; Yesterday and prior days are recorded history, not attendance assertions. Monthly individual goal pace is a separately labeled current-month view and consumes B092's Home forecast policy where a forecast is displayed. B064's monthly goal, agency scorecard and podium priorities are not required sections of this first-draft Admin overview; B089 independently prohibits retired scorecards. An active authorized competition may appear only as conditional context, with no fabricated podium. Do not reuse a selected operational period as an unlabeled monthly numerator or denominator.

---

SECTION_ID: B093_ADMIN_HOME_METRIC_AND_COVERAGE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_TEAM_OPERATING_METRICS
- READ_COMPLETENESS_AND_CALENDAR_CONTEXT

METRICS:
Show recorded Calls, Quotes, Policies and Sold Allstate Items from qualifying saved Activity for the selected period. For this Admin Home only, this amendment authorizes a complete same-agency eligible-team population across Reps for two pooled descriptive relationships: Policies per Quote is 100*P/Q percent, reusing COMP-002's arithmetic but explicitly extending its own-Rep population boundary here; Sold Allstate Items per Quote is AI/Q, with items-per-quote units and not the general I/Q items ratio. P, Q and AI are sums over the identical selected period and complete authorized roster, never averages of individual ratios. An individual selected-Rep context uses only that Rep's authorized data. Show both relationships with explicit numerator and denominator counts. These are recorded relationships, not matched-customer conversion measures; the policies percent may exceed 100 percent and the AI/Q item ratio may exceed one. Both require Q>0 and complete authorized input. Do not silently clamp or substitute zero for an unavailable ratio. Use existing metric eligibility and saved-row semantics; do not invent agency target or projection values.

ROLE_CONTEXT:
Calls may be compared with an eligible Rep's dated official Position daily-call target across that Rep's eligible calendar days in the selected period, if all required role, target and calendar inputs are confirmed. Identify the period and counted eligible days. Missing role/target/calendar remains neutral, not a missed goal. Do not infer an attendance requirement from zero Activity.

COVERAGE:
A team total or ratio is complete only after the authoritative eligible-roster read succeeds for the whole agency and every included Rep's authorized period read succeeds and resolves its eligibility; failed, denied, stale, malformed or incomplete roster or Activity reads protect the aggregate and identify coverage plainly. A confirmed empty successful Activity read may contribute zero. Rows with missing inputs show neutral unavailable context. Do not present a partial roster or sum as the whole agency. Obsolete responses from changed period, agency or selection cannot overwrite current state.

RECENT_ACTIVITY:
Show only the selected period's saved entries, with Rep name, Activity effective date and compact operational counts. Show an accepted save timestamp only when the authoritative transport supplies it, labeled separately from effective date; a later correction must not masquerade as the original Activity day. Do not expose Household Detail, private planning, audit-only data or an edit affordance in this overview. Empty confirmed history and unavailable history are visibly distinct.

---

SECTION_ID: B093_ADMIN_SELECTED_REP_PRIVACY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_SELECTED_REP_READ
- CROSS_PAGE_CONTEXT_AND_PRIVACY

SELECTED_REP:
The selected-Rep Home uses Today for its operational Activity, calendar target and recent entries; it has no reporting-period controls. Its separately labeled current-month pace remains current-month. Returning to Team overview restores that overview's selected period.

The selected subject must be an eligible same-agency active operational non-test Rep and each required read must use existing server-authorized Admin scope. The read-only operational Home may show that Rep's qualifying saved Activity, official dated goals, eligible calendar, Pyramid and competition context when separately authorized. It cannot show or fetch that Rep's private what-if plan, private notes or own-user-only goals, and cannot offer personal quick entry or a write based on selection. Missing or denied scope produces a protected state rather than falling back to actor data or guessed zeros.

LINKS:
Links to Activity or Stats must retain a verified authorized selected-Rep context when supported by that destination; otherwise lead to the Admin's ordinary page without implying the selected subject persists. Do not leak a selected Rep through a global user identity switch. Competition data must honor its own visibility authority. Admin selection is a view context, not role impersonation.

---

SECTION_ID: B093_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- HOME_CONNECTED_ACCEPTANCE

ACCEPTANCE_CRITERIA:
- Verify the real connected Rep Home with morning empty, populated, missing-goal and failed-read states; four independent Pyramid paths, monthly labels, conditional competition/recognition and B092 forecast remain truthful.
- Save Activity through the Home popup, reopen Home, navigate to Activity, Goals, Stats and competition, and verify confirmed data and period/subject boundaries. Unsaved drafts must not become actuals.
- Verify an eligible participating Admin defaults to personal Home, can choose Team overview, and returns to personal Home through primary Home navigation. Verify an Admin without eligible own-Rep access defaults to overview. Verify Team overview changes periods, sees complete and incomplete team coverage, selects a same-agency Rep and returns to overview. Verify denied, test, former and foreign-agency subject cases do not reveal data.
- Verify zero Quotes, ratios above 100 percent, no Activity, missing dated role/calendar inputs, recent-entry scope and neutral incomplete states. No agency scorecard, target or projection returns.
- Verify selected-Rep view never fetches or renders private planning or grants write; ordinary Rep cannot select another Rep. Check desktop and narrow mobile rendering and actual navigation with synthetic transport or isolated local data only. Preserve commands/results and review limitations; do not mutate production records to test.

---

SECTION_ID: B093_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- HOME_REDESIGN_ADOPTION_GATE

RULE_TYPE: INVARIANT
RULE_ID: B093_ADOPTION_PRECEDES_CONFLICTING_RUNTIME
APPLIES_TO:
- HOME_REP_FIRST_DRAFT_DISPLAY_PRIORITY
- HOME_ADMIN_OPERATING_OVERVIEW_FIRST_DRAFT
- HOME_ADMIN_SELECTED_REP_OPERATIONAL_VIEW
STATEMENT: This provisional source branch does not replace current main before its approved reviewed adoption merge. After that merge B093 controls only its declared Home first-draft scope; B089's retired scorecard protection and B092's Home projection remain in force. Source validation, credentials or tests do not authorize runtime merge or deployment.
RATIONALE: The first draft needs one traceable Home presentation authority while source owners retain all unlisted behavior.
ENFORCEMENT: Keep source adoption, runtime review, runtime merge and deployment separate. No live data mutation or account/access expansion follows from this amendment.
