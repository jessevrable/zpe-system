DOC_ID: ZPE-BUILD-092
DOC_TITLE: Home Completed Workday Projection Amendment
DOC_TYPE: CHANGE
STATUS: ACTIVE
VERSION: 1.0
CREATED_DATE: 2026-11-06
LAST_UPDATED: 2026-11-06
LAST_APPROVED: 2026-11-06
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- HOME_PERSONAL_PROJECTED_FINISH
- HOME_PROJECTION_CUTOFF_AND_ITEM_DISPLAY

OWNS:
- B092_SCOPED_CHANGE_AND_ADOPTION
- B092_HOME_PROJECTION_WINDOW
- B092_CALENDAR_CAPACITY_AND_PROTECTION
- B092_HOME_DISPLAY_AND_REFRESH
- B092_CONNECTED_VALIDATION
- B092_FINAL_RULE

DOES_NOT_OWN:
- STATS_CALCULATIONS_OR_FORMATTING
- ACTIVITY_ACTUALS_OR_WRITE_ELIGIBILITY
- OFFICIAL_GOAL_RESOLUTION_OR_MUTATION
- OTHER_HOME_PACE_NEEDED_RATE_OR_PYRAMID_VALUES
- PRIVATE_PLANNING_OR_AGENCY_FORECAST_POLICY
- AUTHORIZATION_SCHEMA_OR_LIVE_DATA_CHANGES
- SOURCE_MERGE_RUNTIME_MERGE_OR_DEPLOYMENT_APPROVAL

DEPENDS_ON:
- ZPE-004
- ZPE-BUILD-053
- ZPE-BUILD-060
- ZPE-BUILD-087
- ZPE-TIME-001
- ZPE-COMP-002

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-089_GOALS_WHAT_IF_AND_AGENCY_SCORECARD_RETIREMENT_SOURCE_CANDIDATE.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-002_CENTRAL_AGENCY_CALENDAR_AMENDMENT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- NONE

TAGS:
- HOME
- SCOPED_AMENDMENT
- PROJECTION
- HUMAN_REVIEW_REQUIRED

---

SECTION_ID: B092_SCOPED_CHANGE_AND_ADOPTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_PROJECTION_SOURCE_CONFLICT
- SOURCE_ADOPTION_BOUNDARY

AMENDS:
- ZPE-BUILD-087.B087_GOAL_AND_POSITION_AMENDMENT.REP_PROJECTION_CONSUMPTION
- ZPE-BUILD-087.B087_GOAL_AND_POSITION_AMENDMENT.PROPOSED_AVAILABILITY_CONSUMERS
- ZPE-BUILD-087.B087_REVIEW_AND_IMPLEMENTATION_GATE.FOLLOWUP_SYNTHETIC_ACCEPTANCE
SUPERSEDES: Only Home's requirement to share Stats' inclusive-through-today projection window and retain its existing projected-item output formatting. No whole-document supersession.
CONFLICTS_WITH: Unamended B087 requires the same today-inclusive Home/Stats projection cutoff and existing output formatting. After its approved reviewed adoption merge, this amendment replaces only those Home requirements with the defined completed-day cutoff and whole-item display.
OVERRIDE_TYPE: SCOPED_REPLACEMENT_AFTER_SEPARATELY_APPROVED_ADOPTION_MERGE.
MIGRATION_REQUIRED: None. Preserve all saved Activity, dated goals, holidays, working-date selections, availability, histories and audits; no source adoption or deployment writes those records.
VALIDATION_REQUIRED: Source validation, conflict/route review, independent exact-head review and the connected synthetic acceptance below.
ACCEPTANCE_CRITERIA: Home produces the aligned cutoff and display in the named examples; Stats and all unlisted consumers retain current behavior; no failed read or zero capacity fabricates a forecast.
INTEGRATION_TARGET: B087's named projection/availability and acceptance clauses, with B053 remaining the Home display consumer and TIME-001 retaining agency calendar ownership.
EXPIRATION_CONDITION: Provisional ACTIVE metadata on this approved adoption branch does not replace current main before reviewed merge. After that merge this exact scoped amendment controls until integrated or superseded under ZPE-002; unrelated source remains unchanged.

OWNER_DIRECTION:
The verified parent task 01a1a9ce-6623-737d-b35b-8bc9de1a1006 conveyed Jesse's direction on 2026-11-06: the current workday must not count as completed in the morning; include today toward the end of the day as a preview; display projected items rounded down and indicate that unobtrusively. The parent initially clarified that 5:00 p.m. Central was only proposed. Jesse subsequently explicitly confirmed the time: "5p is good, perfect really. I approve the design change". The example is 5 items over 4 completed workdays in a 19-workday month: 23.75 displays as 23. The trusted parent now directs the required source adoption and already requested implementation/testing under repository rules. This approved source promotion and normal adoption path does not authorize runtime merge or deployment.

SOURCE_ADOPTION_DECISION: Jesse confirmed 17:00 America/Chicago and approved adopting this design through verified parent task 01a1a9ce-6623-737d-b35b-8bc9de1a1006 on 2026-11-06. Prepare ACTIVE source and its owner/discovery pointers, validate and review the exact head, and use the normal source-adoption merge without bypass. Main remains controlling before that merge; afterward resume the already authorized runtime correction. No runtime merge, deployment or live-data mutation follows from source approval.

---
SECTION_ID: B092_HOME_PROJECTION_WINDOW
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_PROJECTION_ACTIVITY_WINDOW
- HOME_COMPLETED_WORKDAY_CUTOFF

HOME_CUTOFF:
The owner-confirmed cutoff is 17:00 America/Chicago. Keep it in one named Home-only policy parameter so a later reviewed change does not require changing shared Stats behavior or scattered literals; no settings UI or cloud configuration is introduced. Interpret the current instant in America/Chicago, including daylight-saving transitions. Before 17:00 agency time, Home's personal current-month Projected Finish uses qualifying saved Activity dated through yesterday and elapsed scheduled capacity through that same date. At and after that cutoff, both include agency today. Never use the browser/server host timezone, a fixed UTC offset, elapsed time since midnight, an assumed attendance time or the presence of an Activity row to decide when a day counts.

HOME_NUMERATOR:
Retain the existing qualifying own-Rep saved-Activity population and current-month scope, narrowed only by the Home cutoff date. Include accepted work on non-working dates or zero-capacity dates within that window under existing actuals rules; do not require a date selection or positive capacity to retain saved sales. Exclude today's saved work before the cutoff and all future-dated work. Missing Activity on an elapsed scheduled date contributes zero output after a successful read and does not remove capacity. Unconfirmed drafts never count.

HOME_FORMULA:
Projected Finish equals qualifying Sold Allstate Items through the Home cutoff divided by elapsed weighted Rep calendar capacity through the same cutoff, multiplied by the complete current month's planned weighted Rep calendar capacity. Keep all intermediate arithmetic unrounded. This is a Home projection policy only. Current SAI and all saved actuals retain their existing through-today display; their differing forecast coverage is available through concise accessible context.

STATS_BOUNDARY:
Stats retains its existing inclusive-through-today projection, recorded daily rates, descriptive date context, current/historical month handling, calculations and output formatting. Reuse the confirmed calendar population without changing the shared default cutoff for other consumers. Other Home pace, target, needed-per-day, pyramid, daily execution, trend and private planning rules remain unchanged. This amendment adopts no agency numeric projection and changes no goal.

---
SECTION_ID: B092_CALENDAR_CAPACITY_AND_PROTECTION
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_SCHEDULED_CAPACITY
- HOME_PROJECTION_PROTECTED_STATES

CAPACITY_RULE:
Preserve B087's default weekdays minus dated agency holidays, plus that Rep's confirmed explicitly added non-working dates, deduplicated per date. Apply confirmed declared working hours divided by the existing eight-hour standard only after date eligibility: 8 hours is 1, 4 is 0.5, 2 is 0.25 and 0 is zero. A partial day becomes elapsed at the same reviewed Home cutoff; no work-start or work-end schedule is defined from which to infer an earlier cutoff. Positive Activity never creates a working-date selection or availability declaration.

MONTH_RULE:
Total planned monthly capacity still includes the complete eligible month and confirmed future calendar plans. Elapsed capacity includes only eligible dates at or before the Home cutoff. Holiday, working-date and availability changes affect only their existing scoped calendar inputs and preserve saved Activity/history. A weekend or holiday never receives capacity merely because the reviewed cutoff passed; an explicit eligible added date retains its declared weight.

PROTECTION_RULE:
Preserve current identity, agency, Rep, month, goal and successful-read prerequisites. Loading, failed, malformed, stale or foreign-context Activity/calendar reads cannot supply default capacity or a fabricated zero. If no positive elapsed capacity exists, including the first workday before cutoff, show an unavailable/not-computable forecast with concise completed-workday context. Do not divide by zero, count today early or fall back to the shared today-inclusive projection. A confirmed-empty Activity read with positive elapsed capacity may compute zero; missing goal context remains distinct from an explicit zero goal.

---
SECTION_ID: B092_HOME_DISPLAY_AND_REFRESH
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOME_PROJECTED_ITEM_FORMATTING
- HOME_CUTOFF_FRESHNESS

DISPLAY_RULE:
Floor only Home's final projected item display to the nearest whole item. For nonnegative 23.75 show 23; do not round to 24 or change saved values, intermediate calculations or Stats. Preserve computed zero as 0 and protected labels as protected. Identify rounding with a compact note or an accessible tooltip next to Projected Finish, without an explanatory banner. Keep the workday context concise and expose the forecast's coverage date and whether today is included through accessible context.

REFRESH_RULE:
An open Home updates at the confirmed Home cutoff (17:00 agency time) and at the agency date/month boundary without requiring reload; returning focus or visibility re-evaluates the current instant and scoped inputs. The first new-month morning must not reuse the previous month's numerator, goal or calendar. Refreshing time does not write data or change Stats' existing clock behavior. Preserve read-state and obsolete-response fencing.

---
SECTION_ID: B092_CONNECTED_VALIDATION
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- HOME_PROJECTION_CONNECTED_ACCEPTANCE
- STATS_REGRESSION_BOUNDARY

ACCEPTANCE_CRITERIA:
- With 19 planned workdays, 4 completed days and 5 saved items in the completed window, Home computes 23.75 and displays 23 with unobtrusive rounding context. Today's additional saved items do not affect that forecast before the reviewed cutoff, while Current SAI still shows their current total. At that cutoff, today's eligible capacity and saved Activity join together. The confirmed cutoff is 17:00 America/Chicago, including daylight-saving transitions.
- Cover immediately before, exactly at and immediately after the cutoff in standard/daylight time, host/device timezone differences, focus/visibility return, midnight and month rollover. Exercise the actual Home clock and rendered consumer rather than replacing both with test-only calculation logic.
- Cover the first workday before/after cutoff, confirmed empty and zero Activity, no completed capacity, holiday/weekend exclusion, selected added dates, duplicate dates, zero/2/4/8-hour declarations, future plans and accepted saved work on non-working/OOO dates. Verify no future Activity or unconfirmed draft enters the forecast.
- Cover unavailable/loading/stale/malformed calendar or Activity, missing and zero goals, context changes and late responses without fabricated forecasts, loss of actuals or a fallback to today-inclusive Home calculation.
- Exercise confirmed Activity/calendar/goal updates into the real Home composition, save/reopen/navigation refresh and the cutoff while Home remains open. Compare actual shared Stats current-month projection and recorded rates before/after; verify unchanged private planning, needed-rate, pyramid and agency forecast protection. Use synthetic transport or isolated local data only; do not mutate production records to test this amendment.
- Preserve exact commands, results, screenshots where useful and independent review limitations. Source validation precedes separate adoption; runtime implementation follows adoption. Neither tests nor review grant merge or deployment approval.

---
SECTION_ID: B092_FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- HOME_PROJECTION_ADOPTION_GATE

RULE_TYPE: INVARIANT
RULE_ID: B092_ADOPTION_PRECEDES_CONFLICTING_RUNTIME
APPLIES_TO:
- HOME_PERSONAL_PROJECTED_FINISH
- HOME_PROJECTION_CUTOFF_AND_ITEM_DISPLAY
STATEMENT: This branch's provisional ACTIVE status does not replace current main before its approved reviewed adoption merge. After that merge B092 controls only its declared Home projection amendment. Refresh the already authorized implementation against merged source before conflicting runtime work; validation and credentials confer no approval.
RATIONALE: The Home correction must remain traceable while Stats and all unlisted authority retain current source.
ENFORCEMENT: Keep source adoption, runtime review, merge and deployment decisions separate. No live user data, account/access, IAM, unrelated feature or repository audit is authorized by this candidate.
