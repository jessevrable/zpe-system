DOC_ID: ZPE-BUILD-089
DOC_TITLE: Goals What-If and Agency Scorecard Retirement Source Candidate
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-11-04
LAST_UPDATED: 2026-11-05
LAST_APPROVED: 2026-11-05
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- GOALS_PRIVATE_SINGLE_LEVER_WHAT_IF_SOURCE_CANDIDATE
- HISTORICAL_BASELINE_AND_COVERAGE_SOURCE_CANDIDATE
- PLANNING_HISTORY_ELIGIBILITY_SOURCE_CANDIDATE
- AGENCY_SCORECARD_AND_TARGET_SURFACE_RETIREMENT_SOURCE_CANDIDATE
- SHARED_DAILY_GOAL_LAUNCH_CUTOFF_SOURCE_CANDIDATE

OWNS:
- B089_SKELETON_CHECKPOINT
- B089_SCOPED_AMENDMENT_CONTROL
- B089_CONFIRMED_OWNER_DIRECTION
- B089_PRIVATE_SCENARIO_CONTEXT_AND_CUTOFF
- B089_HISTORICAL_BASELINE_AND_SINGLE_LEVER
- B089_PLANNING_HISTORY_ELIGIBILITY_CANDIDATE
- B089_DAILY_GOAL_CUTOFF_COORDINATION
- B089_CAPACITY_AND_FORMULA_HANDOFF
- B089_PRIVATE_SAVED_ASSUMPTION_BOUNDARY
- B089_AGENCY_SCORECARD_RETIREMENT
- B089_PRESERVED_SHARED_FUNCTIONS
- B089_SOURCE_AND_IMPLEMENTATION_GATES
- B089_RESOLVED_DEFAULTS_AND_LAUNCH_BINDING
- B089_ACCEPTANCE_CHECK
- B089_FINAL_RULE

DOES_NOT_OWN:
- ACTIVITY_METRIC_IDENTITY_OR_ACTIVITY_MUTATION
- OFFICIAL_MONTHLY_REP_GOAL_VALUE_OR_UNLISTED_GOAL_RESOLUTION
- MONTHLY_REP_GOAL_OR_HISTORICAL_DAILY_GOAL_REWRITE
- COMPUTATION_FORMULAS_OUTSIDE_DECLARED_AMENDMENT
- CALENDAR_OR_AVAILABILITY_SOURCE_TRUTH
- COMPETITION_SCORING_OR_RESULTS
- FIRESTORE_SCHEMA_API_SECURITY_RULES_OR_RUNTIME_IMPLEMENTATION
- SOURCE_PROMOTION_MERGE_DEPLOYMENT_OR_PRODUCTION_MUTATION

DEPENDS_ON:
- ZPE-004
- ZPE-REGISTRY-5
- ZPE-BUILD-000
- ZPE-BUILD-002
- ZPE-GOALS-002
- ZPE-BUILD-087

RELATED_DOCS:
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-085_ACTIVITY_ENTRY_SEMANTICS_AND_AUTOSAVE_AMENDMENT.md
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- 20-build-readiness/ZPE-BUILD-090_PEOPLE_PROFILE_AND_MANAGER_REP_SCOPED_SOURCE_CANDIDATE.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- GOALS
- WHAT_IF
- PRIVATE_PLANNING
- HISTORICAL_COVERAGE
- AGENCY_SCORECARD_RETIREMENT
- SCOPED_AMENDMENT
- SOURCE_CANDIDATE

COMPLEXITY_PRESSURE_NOTE:
This scoped amendment spans private scenario computation and agency scorecard retirement because both are part of Jesse's one Goals product decision and share Goals, agency Setup, Home, and output boundaries. It enumerates each affected owner and preserves unlisted authority. Source status does not grant runtime, schema, production-data, publication, merge, or deployment authority.

---

SECTION_ID: B089_SKELETON_CHECKPOINT
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- SOURCE_CREATION_CHECKPOINT
- SOURCE_ROUTE_AND_STATUS

CHECKPOINT_WORK_TYPE: SCOPED_CHANGE_DOCUMENT for the owner-requested Goals what-if and agency scorecard retirement.
CHECKPOINT_PATH: 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md
CHECKPOINT_DOC_ID_FAMILY: ZPE-BUILD; B000 names B089 as the next unassigned build number on verified main ce19564b6b3b6316655b99d1edb35fe7ed175982. Parent task coordination assigns B089 to Goals and B090 to the integrated People candidate; both must share one concrete frozen daily-override launch month before runtime rollout.
CHECKPOINT_OWNERS: GOALS-002 owns private planning state and single-lever boundary; COMP-002 owns formula semantics; GOALS-001/B087 own the shared daily-goal cutoff and official targets; ACTIVITY-006/B085 own metric and entered-day meaning; TIME-001/B087 own calendar inputs; B059 owns Goals page responsibility; B064/B065/B087 own affected agency surfaces; AUTH-004 and OUTPUT-002/003 own authority and output boundaries.
CHECKPOINT_NON_GOALS: No application, storage, authorization implementation, actual record change, historical deletion, competition scoring change, source adoption, PR publication, merge, or deployment.
CHECKPOINT_ROUTING: B000, B002, REGISTRY-1/3/4, and GRAPH-002 must expose this scoped amendment as current source only after its separately reviewed adoption merge, without presenting source status as implementation authority.
SOURCE_ADOPTION_DECISION: On 2026-11-05 Jesse responded "lets get on it, I want to see some results" to the verified parent task's explicit question whether to adopt the People and Goals designs and build both together. This approves preparation of one coordinated source adoption package for the reviewed B089/B090 behavior. The prior approval to merge PR #310 adopted neither DRAFT by itself. This branch's ACTIVE status and route changes are provisional until separately authorized human-reviewed merge into main; no runtime, production-data, deployment, or merge approval follows from this decision.

---

SECTION_ID: B089_SCOPED_AMENDMENT_CONTROL
SECTION_TYPE: AMENDMENT
SECTION_SCOPE:
- SCOPED_CHANGE_TRACEABILITY
- SOURCE_ADOPTION_BOUNDARY

WORK_TYPE: SOURCE_DOCUMENT_CREATION
PRIMARY_CHANGE_CLASSIFICATION: SCOPED_CHANGE_DOCUMENT
AMENDS:
- ZPE-GOALS-002.SINGLE_VARIABLE_PROJECTION_RULES
- ZPE-GOALS-002.PROJECTION_BASELINE_WINDOW_RULES
- ZPE-GOALS-002.USER_ADJUSTABLE_VARIABLE_RULES
- ZPE-GOALS-002.SAVED_PLANNING_CONFIGURATION_RULES
- ZPE-GOALS-002.PERIOD_ROLLOVER_RECALCULATION_RULES
- ZPE-GOALS-002.PROJECTION_CONSUMPTION_RULES
- ZPE-GOALS-001.BASELINE_AND_PERIOD_GOAL_RULES
- ZPE-GOALS-001.GOAL_RESOLUTION_RULES
- ZPE-GOALS-001.AGENCY_MONTHLY_GOAL_RULES
- ZPE-GOALS-001.PYRAMID_DAILY_GOAL_RULES
- ZPE-GOALS-001.GOAL_AUTHORITY_BUSINESS_RULES
- ZPE-GOALS-001.GOAL_ACCEPTANCE_CHECK
- ZPE-COMP-002.PROJECTION_CALCULATION_SEMANTICS
- ZPE-COMP-002.WHAT_IT_TAKES_AND_NEEDED_PER_DAY_SEMANTICS
- ZPE-COMP-002.ROUNDING_NULL_AND_EXCEPTION_BOUNDARIES
- ZPE-BUILD-059.PRIVATE_MONTHLY_TARGET_SECTION
- ZPE-BUILD-059.BASELINE_WINDOW_SELECTOR_BOUNDARY
- ZPE-BUILD-059.ONE_ACTIVE_ASSUMPTION_PLANNING_BOUNDARY
- ZPE-BUILD-059.WHAT_IT_TAKES_PROJECTION_OUTPUT_SECTION
- ZPE-BUILD-059.ACCEPTANCE_CHECK
- ZPE-BUILD-059.FINAL_RULE
- ZPE-BUILD-064.PRIMARY_AGENCY_GOAL_PROGRESS_SECTION
- ZPE-BUILD-064.OPERATING_OVERVIEW_REQUIRED_SECTION_MODEL
- ZPE-BUILD-064.SELECTED_PERIOD_SUPPORT_ACTIVITY_SECTION
- ZPE-BUILD-064.METRIC_PRIORITY_AND_EXCLUSION_RULES
- ZPE-BUILD-064.FINAL_RULE
- ZPE-BUILD-064.ACCEPTANCE_CHECK
- ZPE-BUILD-065.AGENCY_SECTION_RESPONSIBILITIES
- ZPE-BUILD-065.ALLSTATE_ITEM_OVERRIDE_ENTRY_POINT_BOUNDARY
- ZPE-BUILD-065.ACCEPTANCE_CHECK
- ZPE-BUILD-065.FINAL_RULE
- ZPE-BUILD-087.B087_GOAL_AND_POSITION_AMENDMENT
- ZPE-BUILD-087.B087_SETUP_SURFACE_AMENDMENT
- ZPE-BUILD-087.B087_AGENCY_ACTUALS_AMENDMENT
- ZPE-BUILD-087.B087_PERMISSION_CATALOG_AND_SERVER_AUTHORITY
- ZPE-BUILD-087.ACCEPTANCE_CHECK
- ZPE-AUTH-004.INITIAL_PERMISSION_CATALOG
- ZPE-OUTPUT-002.PRIVATE_PLANNING_OUTPUT_BOUNDARY
- ZPE-OUTPUT-003.AGENCY_ITEM_OVERRIDE_CONSUMER_BOUNDARIES
- ZPE-OUTPUT-003.AGENCY_ITEM_OVERRIDE_SCOPE_RULES
- ZPE-OUTPUT-003.AGENCY_ITEM_OVERRIDE_PERMISSION_VOCABULARY_REQUIREMENTS
- ZPE-OUTPUT-003.AGENCY_ALLSTATE_ITEM_OVERRIDE_PURPOSE
- ZPE-OUTPUT-003.ACCEPTANCE_CHECK
- ZPE-OUTPUT-003.FINAL_RULE
CONFLICTS_WITH: GOALS-002 and B059 currently list 30/60-day windows and only an initial private Sold Allstate Items lever; B087 currently requires agency Allstate/VC actuals and target/report Setup controls, a compact agency Home summary, and ongoing individual daily exceptions; B064 requires agency goal progress in several sections; GOALS-001 permits ongoing agency goal mutation and individual daily override resolution; B065/OUTPUT-003 retain a dormant agency Allstate override entry point and output floor. After its separately approved merge, this scoped amendment replaces only those declared conflicts and leaves unrelated active rules in force.
OVERRIDE_TYPE: SCOPED_REPLACEMENT_OF_DECLARED_BEHAVIOR_AFTER_ADOPTION_MERGE; no whole-document supersession.
MIGRATION_REQUIRED: No live data migration or deletion. A later separately authorized runtime change must preserve agency reports, targets, audit events, rep-goal histories, positions, holidays, Activity, and competition records.
VALIDATION_REQUIRED: Formal source grammar, route/index/map checks, language/vocabulary and complexity review, exact source/authority conflict review, independent read-only review tied to the exact candidate head, and later isolated synthetic runtime checks.
ACCEPTANCE_CRITERIA: B089_ACCEPTANCE_CHECK.
INTEGRATION_TARGET: GOALS-002 and COMP-002 for private scenario semantics; GOALS-001/B087 for the coordinated fixed-month daily-override cutoff and agency-goal retirement; B059 for Goals presentation; B064/B065/B087 for agency-surface retirement; AUTH-004 and OUTPUT-002/003 for permissions and output consumption. ACTIVITY-006/B085, TIME-001, and unlisted owners retain their existing meanings except any separately enumerated handoff.
EXPIRATION_CONDITION: After adoption merge, this scoped amendment controls its exact declared scope until integrated or superseded; material owner/source drift requires renewed review. The unmerged branch does not change main's current truth.

---

SECTION_ID: B089_CONFIRMED_OWNER_DIRECTION
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- OWNER_REQUEST_EVIDENCE
- SCOPE_LIMITS

OWNER_DIRECTION: The verified parent task 01a18ec5-184b-72ec-9d6a-c1e00e96e0c1 supplied Jesse's Goals what-if and agency removal directions on 2026-11-04. He confirmed removing agency Allstate/VC actuals, projections, manual entries, and agency-wide target controls while preserving saved records and rep-level features.
OWNER_DIRECTION: Jesse resolved the private what-if cutoff in message Sentinel_2afcefcafc488191a0a16248db6b7490: today's entered data is zero for scenario purposes; use actuals through yesterday and count today as actionable when calendar-eligible. Actual Activity remains untouched.
OWNER_DIRECTION: Jesse initially requested in message Sentinel_b465fdcf3dc88191bc22023433186cd2 that a new Rep wait for one full month of recorded data. He then accepted the more precise replacement in Sentinel_60daaf2dab8881919c94aebda3077f8e: ten entered dates in the selected history period, where an entered date has at least one positive Activity value. The selected history period retains its previous 1/3/12 complete-month date boundaries.
OWNER_DIRECTION: Parent task coordination on 2026-11-04 reserved B089 for Goals and assigned this candidate the shared fixed launch-month individual daily-goal cutoff contract. The concurrent People candidate must use that same month and preserve earlier override history. The actual month value was not provided in this delegation.
OWNER_DIRECTION: Parent task coordination subsequently confirmed technical defaults consistent with Jesse's direction: household and premium remain tracked numeric choices; unavailable required data or denominators protect individual calculations with reasons; privacy remains per user; rounding is for display only; and the individual daily-override cutoff is the current agency month at launch, frozen as one concrete month for People and Goals.
SOURCE_USE_LIMIT: The earlier 2026-11-04 messages authorized local source and planning candidate preparation only. Jesse's later 2026-11-05 decision above authorizes preparation of this coordinated adoption package; it does not approve the adoption merge, runtime execution, deployment, historical deletion, or live mutation.

---

SECTION_ID: B089_PRIVATE_SCENARIO_CONTEXT_AND_CUTOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERSONAL_PRIVATE_SCENARIO_CONTEXT
- TODAY_ZERO_SCENARIO_CUTOFF

SCOPED_RULE: The what-if scenario is scoped to the authenticated user's own operational Rep and the current agency-calendar month. An ADMIN with personal Rep participation uses only that own Rep planning context; selected-ADMIN Stats access is not private-planning access.
SCOPED_RULE: Scenario starting values consume accepted, current-version, same-Rep Activity dated in the month strictly before agency today. Today's saved Activity contributes zero to the scenario starting values even if it exists and remains official for its ordinary consumers. This is a scenario-only interpretation, not a zero Activity row, correction, deletion, or change to official Home/Stats projections.
SCOPED_RULE: Label the starting balance as actuals through yesterday for this private scenario and label future requirements as work from the beginning of today. Never call it remaining work as of the current moment, official current actual, or a completed-day assertion.
SCOPED_RULE: Accepted work on a weekend, holiday, or OOO date before today remains in the actuals starting value under the existing Activity population; calendar capacity does not erase accepted work.

---

SECTION_ID: B089_HISTORICAL_BASELINE_AND_SINGLE_LEVER
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- APPROVED_PRIVATE_BASELINE_CHOICES
- SINGLE_SELECTED_TRACKED_METRIC
- BASELINE_COVERAGE

SCOPED_RULE: Default to the previous complete agency-calendar month. The other options are the previous three complete months and previous twelve complete months. Display the exact inclusive start/end dates, chosen month count, entered-date coverage, eligible-date capacity, and applicable field-detail coverage. A complete calendar month means its last agency date has passed; it does not prove complete daily reporting.
SCOPED_RULE: Do not silently replace a chosen window with a shorter window, blend in the current partial month, borrow another Rep's data, infer agency totals, or use industry averages. If the exact selected window cannot be read authoritatively, show the window as unavailable and retain the choice.
SCOPED_RULE: The user may select any one source-supported numeric Activity measure from ACTIVITY-006 as the active scenario lever, with one finite nonnegative amount and either monthly-total or per-full-workday cadence. Household and premium measures remain eligible choices; when accepted household detail or premium values needed for a calculation are unavailable, protect that calculation with a specific reason rather than hiding the metric or fabricating a value. PYRAMID_HIT_REFERENCE is a derived display reference, not a numeric Activity measure, and cannot be a lever. Currency and count units remain native to the selected metric. No second independently editable metric, close ratio, calendar weight, or generic conversion assumption is exposed as a simultaneous lever.
SCOPED_RULE: Other metrics derive from directly paired recorded historical totals over the exact selected window. The ten-entered-date gate is the only overall sample threshold; do not invent a further minimum day count or coverage percentage for a metric pair. A pair is calculable only when its required accepted totals are authoritative, its driver denominator is positive, and its native value/detail is valid. Otherwise show that pair as unavailable with the specific missing-data, zero-denominator, or invalid-value reason and retain visible coverage. A historical relationship is descriptive, not a customer-level conversion probability or causal forecast. Do not chain ratios or claim an entered date establishes every field's completeness.
SCOPED_RULE: Saving a different lever or window changes only private planning state, not Activity, official goals, historical source records, or shared outputs.

---

SECTION_ID: B089_PLANNING_HISTORY_ELIGIBILITY_CANDIDATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TEN_ENTERED_DATES_IN_SELECTED_HISTORY
- HISTORICAL_WINDOW_COVERAGE_AND_LOCKED_STATE

CONFIRMED_OWNER_RULE: Private scenario inputs, saved-assumption mutation, and calculated what-if outputs remain locked until the selected historical window has at least ten distinct entered agency dates for the authenticated user's own Rep. An entered date has at least one positive accepted Activity value under B085; multiple positive fields or revisions on the same date count once. Official personal Goals, Activity, Home, and Stats remain usable under their existing permissions and protected states.
ELIGIBILITY_WINDOW: Use the exact selected previous 1, 3, or 12 complete agency-calendar months. The previous month remains the initial default. The baseline-window selector stays available while scenario controls are locked so a Rep may select a longer eligible window; selecting one window never silently substitutes another. Current partial-month Activity does not enter the selected historical window even when it contains ten positive dates.
ELIGIBILITY_EVIDENCE: Require a successful authoritative own-Rep Activity read covering the full selected date range and verified actor/Rep/agency context. Count distinct dates with at least one positive accepted numeric Activity value, including accepted work on a non-working date. Saved zero-only rows, blank dates, pending drafts, rejected or superseded values, and another Rep's data do not count. Do not infer that an entered date has complete values for every metric. A mutable hire date or inferred production start is not an additional gate.
LOCKED_STATE: Show the selected inclusive date range and entered-date count as N of 10, plus eligible-date and field-detail coverage when authoritatively available. If N is below ten, keep scenario editing and output locked while allowing window choice. Failed or incomplete Activity reads, unresolved identity, and stale context have protected states rather than a guessed count or unlock. Recheck on each planning read; a stale cached unlock cannot bypass the gate.
METRIC_PAIR_BOUNDARY: Reaching ten entered dates qualifies the overall planning surface only. It does not establish a valid denominator, field completeness, or a statistically supported relationship for every chosen driver/output pair. Protect each unusable ratio independently; the selected metric's own target gap or planned volume can remain calculable without a historical ratio when other required inputs are valid.

---

SECTION_ID: B089_CAPACITY_AND_FORMULA_HANDOFF
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_FUTURE_CAPACITY
- HISTORICAL_MIX_FORMULA_HANDOFF

SCOPED_RULE: Private what-if future capacity starts on agency today and ends on the current month's last date. Consume confirmed Rep projection dates, agency holidays, explicit Rep-added non-working dates, and source-defined eight-hour availability weights from TIME-001/B087. A date with zero availability or no eligible working-date intent contributes zero capacity. A half day contributes one-half of a full-day equivalent. No intraday completion fraction or fabricated work on an unselected holiday, weekend, or OOO date is implied.
SCOPED_RULE: Missing or failed calendar/availability reads are protected rather than assumed to be normal full capacity. A successfully confirmed absent availability marker retains the source-defined normal scheduled capacity. Future plans affect their own future dates, not earlier elapsed actuals.
COMPUTATION_HANDOFF: COMP-002 must define direct pooled selected-window pair ratios, monthly-target remaining need from yesterday's scenario starting value, per-full-workday scenario contribution over future capacity including eligible today, month-end interpretation, zero denominator, zero capacity, missing household/premium or other field data, overflow, and output precision. Retain full precision through intermediate arithmetic, comparisons, and subsequent derived outputs; apply unit-appropriate rounding only when displaying a final value, without changing its goal-state meaning. The selected metric itself must not require a historical ratio to compute its own target gap or future planned volume.
COMPUTATION_HANDOFF: Keep existing official Home/Stats projection inputs and inclusive-through-today arithmetic unchanged. The private today-zero cutoff is not a new official pace or Stats reporting rule.

---

SECTION_ID: B089_DAILY_GOAL_CUTOFF_COORDINATION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIXED_LAUNCH_MONTH_DAILY_OVERRIDE_CUTOFF
- PEOPLE_AND_GOALS_SHARED_RESOLUTION

COORDINATED_DIRECTION: B090's People source handoff ends individual daily goal overrides at the current agency-calendar month when the change launches and preserves earlier history. B089 owns the Goals-side cutoff contract and must use the same month as People. At approved launch, bind that current month to one concrete `YYYY-MM` value in the shared deployment design before runtime activation. Thereafter the value is fixed; later reads and later months must not recalculate a moving `current month` cutoff. If launch shifts into another month before activation, revise the concrete value and review both shared consumers together.
SCOPED_RULE: For dates before the fixed launch month, historical individual daily baseline and period overrides remain saved and resolve under their existing effective-dated hierarchy. For that month and every later month, individual daily baseline and period overrides are not eligible resolved daily goals and no new individual daily override write is accepted. The position's official daily pyramid thresholds continue to resolve under existing position-effective history. Do not delete, zero, or redate earlier overrides or audit.
SCOPED_RULE: Individual **monthly** Rep goals, baseline/period override history and position assignment remain under their existing rules. The cutoff is specific to individual daily thresholds. Personal Home, Goals, Stats and competition must consume one shared date-aware daily resolver so historical views retain their earlier values while launch-month and later views use the position daily baseline. People editing and Goals editing must apply the same write boundary.
SOURCE_HANDOFF: GOALS-001 owns the effective-dated resolution rule; B087 owns the current person/Goals editing and shared personal-consumer handoff. B090 consumes this one cutoff in the People Goals facet and Manager own-Rep access; it does not define a second daily resolver or private-planning persistence rule. This candidate defines the binding rule, while the exact `YYYY-MM` value is recorded once in the separately authorized launch design; it does not define runtime storage, migration, or permission implementation.

---

SECTION_ID: B089_PRIVATE_SAVED_ASSUMPTION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PRIVATE_PLANNING_LIFECYCLE
- SAVED_ASSUMPTION_VISIBILITY

SCOPED_RULE: Save only the authenticated user's selected metric, amount, cadence, and baseline-window preference in the user's own Rep planning context. Recalculate current-period outputs from current authoritative inputs; projected values and copied actuals are not saved as operational truth.
SCOPED_RULE: Period rollover carries the selected assumption forward under GOALS-002 without silently resetting it to an official goal. Explicit reset retains GOALS-002's unavailable-official-baseline protection. Account, agency, user, or own-Rep changes invalidate stale reads and cached state.
SCOPED_RULE: The saved assumption and derived scenario outputs are private to the authenticated user, including when another user maps to the same Rep or an ADMIN can manage agency setup. No managerial, selected-ADMIN Stats, report, export, competition, leaderboard, compensation, CRM, Allstate, or shared agency consumer is created. Any future support visibility requires separate source.

---

SECTION_ID: B089_AGENCY_SCORECARD_RETIREMENT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ACTUAL_AND_PROJECTION_SURFACE_RETIREMENT
- AGENCY_REPORT_AND_TARGET_CONTROL_RETIREMENT

SCOPED_RULE: Retire agency Allstate/VC actual and month-projection cards on Home and Agency Setup, the manual Allstate/VC report submission and correction editor, agency monthly Allstate/VC target controls, and read-only current target/report scorecard displays. No replacement agency goal-progress or legacy display-floor card is implied.
SCOPED_RULE: Reject new agency report and target actions at the authoritative mutation boundary; hiding a button alone is insufficient. Existing reports, monthly targets, versions, correction reasons, and audit events remain historically retained and must not be deleted, zeroed, rewritten, migrated, or made into rep values.
SCOPED_RULE: Historical agency report, target, and override permission names may remain interpretable in old audit and source, but they supply no new report, target, override, or scorecard action after adoption. Preserve unrelated Rep-goal, position, holiday, Activity, and competition authority.
SCOPED_RULE: B064's primary agency goal-progress section and B087's compact shared agency Home result and Setup actual/target requirements cease to be active product obligations only after this scoped amendment is separately adopted. Unlisted Operating Overview, Home, and Setup responsibilities retain their controlling source.
SCOPED_RULE: The same retirement removes B064's required agency goal-progress section, its priority over support metrics, and its agency-goal clauses in the final overview rule. Any future Operating Overview must not reintroduce agency Allstate/VC actuals, targets, or projections under an older section label; its remaining support, Rep-focus and competition responsibilities require separate source review before activation. GOALS-001's agency monthly goal rules become historical interpretation only, with no new agency target mutation even for ADMIN. Existing agency target records stay retained.
SCOPED_RULE: Retire B065's dormant Agency Setup Allstate Item Override entry-point placeholder and any new agency operating-output consumption of OUTPUT-003's display floor, including future set/clear controls. Retain any historical override value/provenance/audit without applying it to Rep, planning, competition, report, or compensation truth. OUTPUT-003 cannot be relabeled as an official agency actual or private Rep planning input.
SCOPED_RULE: In B059, B064, B065, B087, GOALS-001 and OUTPUT-003, enumerated acceptance and final-rule summaries must be read with this exact scoped replacement after adoption. Retired agency-scorecard clauses explain retained historical records only; individual daily-override clauses continue to explain dates before the fixed launch month only. Neither reauthorizes later displays, actions, or overrides. Unrelated conditions in those summaries remain in force.

---

SECTION_ID: B089_PRESERVED_SHARED_FUNCTIONS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_GOAL_AND_HOLIDAY_PRESERVATION
- SHARED_SERVICE_DEPENDENCY_PROTECTION

SCOPED_RULE: Preserve performance positions, assignment histories, individual official monthly goals, historical individual daily override records, position daily thresholds, own-official-goal read behavior, personal Home and Stats projections, selected-ADMIN Stats authority, Activity, and competition scoring under their existing owners. Coordinate the one fixed launch-month daily-override cutoff and shared goal-resolution files with B090's People Goals facet; do not retroactively change pre-cutoff history.
SCOPED_RULE: Preserve agency named holidays and their agency/Rep calendar effects and competition journal. Agency settings may remain a holiday-management destination after scorecard controls are removed.
SCOPED_RULE: The existing personal Home Activity repository status currently shares the agency Home component and must remain visible in the personal Home composition. Goal/holiday save refresh behavior must remain effective if a shared agency-performance event or payload is split.
SCOPED_RULE: Positions, People goal forms, and holidays currently consume agency actuals only to obtain current agency month/day context. Later implementation must replace that incidental date dependency with a source-bounded calendar context before removing agency actual reads. The retained holiday editor must not depend on retired report/target permissions.

---

SECTION_ID: B089_SOURCE_AND_IMPLEMENTATION_GATES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_REVIEW_GATE
- IMPLEMENTATION_NON_AUTHORIZATION

GATE_RULE: This branch proposes an ACTIVE scoped amendment. It controls only its declared scope after separate human-reviewed merge into main. Source approval and validation do not by themselves authorize runtime code, schema/API/security design, production mutation, publication, merge, or deployment. The combined People and Goals runtime request remains subject to the current-source and launch gates.
GATE_RULE: Use the confirmed ten-entered-date selected-window gate without inventing a full-month tenure or hire-date requirement. The pairwise invalid-input, household/premium, display-only rounding, and per-user privacy defaults control the declared scope after adoption merge. Bind the current agency month to a concrete shared launch value before separately authorized runtime activation. Source adoption and implementation invocation remain separate owner decisions.
GATE_RULE: Later runtime work must use isolated synthetic fixtures and show that retired agency writes fail, historical records remain, own goals/positions/holidays/personal Home/Stats/competition retain their behavior, and private assumptions never leak across user/Rep/agency contexts.

---

SECTION_ID: B089_RESOLVED_DEFAULTS_AND_LAUNCH_BINDING
SECTION_TYPE: REFERENCE
SECTION_SCOPE:
- CONFIRMED_PRODUCT_DEFAULTS
- SHARED_LAUNCH_MONTH_BINDING

CONFIRMED_DECISION: Ten distinct entered dates within the selected previous 1/3/12 complete-month window unlock private planning. Each entered date has at least one positive accepted Activity value; this is an overall eligibility gate, not metric-pair completeness.
CONFIRMED_DIRECTION: Household and premium measures are eligible tracked numeric choices. The ten entered dates do not authorize invented metric values; missing required detail, nonpositive denominator, invalid values or unavailable authoritative input protect only the affected calculation and show a reason. Do not add an arbitrary metric-pair sample or coverage threshold.
CONFIRMED_DIRECTION: Planning assumptions and outputs stay private per authenticated user and own Rep. Preserve full calculation precision; round only at final display without changing the underlying comparison or saved assumption.
LAUNCH_BINDING_REQUIRED: Freeze the current agency-calendar month at approved launch as one concrete `YYYY-MM` cutoff shared by People and Goals before runtime activation. Prior months retain dated daily overrides and audit; launch and later months resolve position daily thresholds. This is a launch record to produce, not an open question about a moving cutoff.

---

SECTION_ID: B089_ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- SOURCE_CANDIDATE_VALIDATION

ACCEPTANCE_CRITERIA:
- The candidate distinguishes private scenario base through yesterday from real Activity and official current actuals.
- The candidate counts today only when confirmed Rep calendar and availability permit positive capacity and labels work from the beginning of today.
- The candidate offers only previous 1, 3, or 12 complete months and exposes exact dates and coverage without silent fallback.
- The candidate supports one selected tracked metric with monthly or per-full-workday cadence and protects unsupported pairwise outputs.
- The selectable set includes source-supported numeric household and premium Activity measures and excludes only nonnumeric/display references such as PYRAMID_HIT_REFERENCE; missing required values or a nonpositive driver denominator protect the affected result with a visible reason.
- The planning lock uses ten distinct positive-entered dates in the selected complete-month history window, shows the exact range and N of 10, and permits window selection while locked without fabricating missing dates or metric-pair ratios.
- One fixed launch-month boundary ends individual daily override selection and writes prospectively, preserves earlier daily history and all monthly Rep goals, and matches the concurrent People source.
- The current agency month is captured as one concrete shared launch-month cutoff before runtime activation; future month changes never move it.
- Agency scorecard, report, and target controls retire without deleting records or disabling rep goals, holidays, Home personal status, Stats, Activity, or competition behavior.
- Private saved assumptions remain separate from official goals and all shared outputs.
- Routing and dependency updates identify the scoped ACTIVE amendment after merge and preserve directly owning source precedence outside its declared AMENDS scope.
- No source-validation result is treated as owner adoption or implementation authority.

---

SECTION_ID: B089_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- SCOPED_CHANGE_CONTROL
- SOURCE_ADOPTION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B089_ACTIVE_SCOPE_REQUIRES_ADOPTION_MERGE
APPLIES_TO:
- B089_SOURCE_CANDIDATE
STATEMENT: This scoped CHANGE controls only its declared private-planning, daily-goal cutoff, and agency-scorecard replacement after its separately reviewed adoption merge; existing ACTIVE owners retain every unlisted scope.
RATIONALE: A provisional branch, validation, or source status alone cannot change main's current truth or authorize runtime and live-data actions.
ENFORCEMENT: Verify the adoption merge and exact shared People/Goals launch-month binding before runtime activation; reject claims of broader goal, permission, production-data, or deployment authority.
