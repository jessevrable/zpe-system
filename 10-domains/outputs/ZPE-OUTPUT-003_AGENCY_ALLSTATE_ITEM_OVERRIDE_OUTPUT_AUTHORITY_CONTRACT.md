DOC_ID: ZPE-OUTPUT-003
DOC_TITLE: Agency Allstate Item Override Output Authority Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.2
CREATED_DATE: 2026-06-30
LAST_UPDATED: 2026-10-23
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- AGENCY_SOLD_ALLSTATE_ITEMS_DISPLAY_PRECEDENCE
- CURRENT_PERIOD_AGENCY_ITEM_DISPLAY_FLOOR
- OVERRIDE_PROVENANCE_BOUNDARY
- AGENCY_OVERRIDE_OUTPUT_CONSUMER_BOUNDARY
- SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY

OWNS:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_PURPOSE
- AGENCY_ALLSTATE_ITEM_OVERRIDE_VOCABULARY
- AGENCY_ITEM_OVERRIDE_SCOPE_RULES
- AGENCY_ITEM_OVERRIDE_DISPLAY_PRECEDENCE_RULES
- AGENCY_ITEM_OVERRIDE_CAUGHT_UP_RULES
- AGENCY_ITEM_OVERRIDE_LIFECYCLE_AND_PROVENANCE_RULES
- AGENCY_ITEM_OVERRIDE_VALIDITY_RULES
- AGENCY_ITEM_OVERRIDE_CONSUMER_BOUNDARIES
- AGENCY_ITEM_OVERRIDE_NON_CONSUMER_BOUNDARIES
- REPORT_EXPORT_COMPETITION_COMPENSATION_GUARDRAILS
- AGENCY_ITEM_OVERRIDE_PERMISSION_VOCABULARY_REQUIREMENTS
- AGENCY_ITEM_OVERRIDE_AUDIT_HISTORY_FUTURE_SOURCE_REQUIREMENTS
- AGENCY_ITEM_OVERRIDE_NON_OWNERSHIP_RULES
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_SUPERSESSION_WORKFLOW
- RAW_ACTIVITY_TRUTH
- RAW_ACTIVITY_ITEM_COUNT_CORRECTION
- OFFICIAL_ACTIVITY_STATE
- ALLSTATE_ITEM_CLASSIFICATION
- REPORTED_OR_EXPORTED_TRUTH
- REP_TOTALS
- REP_GOALS
- REP_PROGRESS
- REP_PACE
- REP_NEEDED_PER_DAY
- REP_SUMMARY_ROWS
- TEAM_TOTALS
- TEAM_GOALS
- TEAM_PROGRESS
- MANAGER_ASSIGNED_TEAM_FOCUS
- LEADERBOARD_SCORING
- COMPETITION_SCORING
- PODIUM_RANKING
- REPORT_BEHAVIOR
- EXPORT_BEHAVIOR
- COMPENSATION
- PAY_PLAN
- COMMISSION
- HOME_PAGE_IDENTITY
- HOME_OPERATING_OVERVIEW_LAYOUT
- AGENCY_SETUP_PAGE_DEFINITION
- AGENCY_SETUP_ENTRY_POINT_PLACEMENT
- UI_LABELS
- UI_TEXT
- UI_ICONS
- UI_COLORS
- UI_LAYOUT
- COMPONENT_DESIGN
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- FIRESTORE_SCHEMA
- DATABASE_SCHEMA
- COLLECTION_DESIGN
- DTO_OR_PAYLOAD_SCHEMA
- API_CONTRACTS
- SERVER_ACTIONS
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- AUTH_CLAIMS
- ROLE_SCHEMA
- PERMISSION_SCHEMA
- ACL_SCHEMA
- ROUTE_GUARDS
- SECURITY_RULES
- AUDIT_STORAGE
- HISTORY_STORAGE
- IMPLEMENTATION_PROMPT
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION_APPROVAL
- SOURCE_PROMOTION_APPROVAL
- BRANCH_APPROVAL
- PR_APPROVAL
- MERGE_APPROVAL
- AUTO_APPROVAL
- AUTO_MERGE

DEPENDS_ON:
- ZPE-000
- ZPE-SPEC-1
- ZPE-001
- ZPE-002
- ZPE-003
- ZPE-004
- ZPE-005
- ZPE-REGISTRY-1
- ZPE-REGISTRY-2
- ZPE-REGISTRY-5
- ZPE-GRAPH-002
- ZPE-OUTPUT-000
- ZPE-OUTPUT-001
- ZPE-OUTPUT-002
- ZPE-ACTIVITY-006
- ZPE-COMP-001
- ZPE-COMP-002
- ZPE-GOALS-001
- ZPE-TIME-001
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-AUTH-004
- ZPE-BUILD-064
- ZPE-BUILD-065

RELATED_DOCS:
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-3_BEHAVIOR_TOPIC_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-4_AUTHORITY_LANE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 10-domains/outputs/ZPE-OUTPUT-000_OUTPUT_DOMAIN_SOURCE_INDEX.md
- 10-domains/outputs/ZPE-OUTPUT-001_ACTIVITY_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/computation/ZPE-COMP-001_DERIVED_STATE_AND_COMPUTATIONAL_AUTHORITY_TOPOLOGY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-004_ROLE_TEMPLATE_CUSTOM_ROLE_PERMISSION_SCOPE_AND_DEPENDENCY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-064_HOME_OPERATING_OVERVIEW_MODE_RESPONSIBILITY_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-065_AGENCY_SETUP_PAGE_DEFINITION_CONTRACT.md

SUPERSEDES:
- NONE

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087
- ZPE-BUILD-089

TAGS:
- OUTPUT_DOMAIN
- AGENCY_ALLSTATE_ITEM_OVERRIDE
- SOLD_ALLSTATE_ITEMS
- DISPLAY_PRECEDENCE
- OUTPUT_AUTHORITY
- OVERRIDE_PROVENANCE
- SOURCE_ONLY
- NON_IMPLEMENTATION
- RETRIEVAL_FIRST

---

SECTION_ID: AGENCY_ALLSTATE_ITEM_OVERRIDE_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY

STATEMENT:
ZPE-OUTPUT-003 defines the source-only output authority contract for an Admin-controlled, agency-level, current-period displayed output floor for Sold Allstate Items operating outputs.

CORE_DECISION:
Agency Allstate Item Override is an output display precedence rule. It is not raw Activity correction, not rep or team editing, not report or export truth, not compensation or pay-plan truth, and not implementation approval.

CORE_DECISION:
The override is agency-only, current-goal-period-only, Sold-Allstate-Items-only, whole-number, non-negative, and Admin-default at the source vocabulary level.

CORE_DECISION:
ZPE-BUILD-065 owns only the future Agency Setup entry-point visibility placeholder. This document owns the output meaning of the override after that entry point becomes source-defined by this contract.

CORE_DECISION:
ZPE-BUILD-064 owns Home Operating Overview Mode responsibility. This document owns whether the agency Sold Allstate Items output consumed by that mode may use an effective displayed value rather than the calculated value.

NON_GOALS:
- CORRECT_RAW_ACTIVITY
- CHANGE_ACTIVITY_STATE_SOURCE
- CHANGE_ALLSTATE_ITEM_CLASSIFICATION
- CREATE_REP_OR_TEAM_OVERRIDES
- DEFINE_REPORT_EXPORT_TRUTH
- DEFINE_COMPENSATION_OR_PAY_PLAN_TRUTH
- DEFINE_UI_LABELS_OR_LAYOUT
- DEFINE_SCHEMA_STORAGE_OR_PERSISTENCE
- DEFINE_RUNTIME_AUTHORIZATION_CHECKS
- AUTHORIZE_IMPLEMENTATION_PLANNING_OR_EXECUTION

SKELETON_CHECKPOINT:
This source is created as an output-domain source contract with DOC_ID ZPE-OUTPUT-003, target path `10-domains/outputs/ZPE-OUTPUT-003_AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY_CONTRACT.md`, source family `10-domains/outputs`, status ACTIVE, LAST_APPROVED PENDING, routing impact to ZPE-OUTPUT-000, ZPE-REGISTRY-1, ZPE-REGISTRY-3, ZPE-REGISTRY-4, ZPE-GRAPH-002, and a narrow AUTH-004 permission vocabulary update, and it does not authorize app runtime, schema, auth/security, route, generated artifact, test, implementation prompt, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge work.

---

SECTION_ID: AGENCY_ALLSTATE_ITEM_OVERRIDE_VOCABULARY
SECTION_TYPE: VOCABULARY
SECTION_SCOPE:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- OVERRIDE_PROVENANCE_BOUNDARY

OUTPUT_TERM:
CALCULATED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL = The ordinary calculated agency Sold Allstate Items total for a source-defined agency and CURRENT_GOAL_PERIOD, derived from approved upstream Activity, metric, computation, goals, time, truth, and output source.

OUTPUT_TERM:
AGENCY_ALLSTATE_ITEM_OVERRIDE_VALUE = An Admin-set whole-number, non-negative agency-level Sold Allstate Items display floor for one source-defined agency and one CURRENT_GOAL_PERIOD.

OUTPUT_TERM:
EFFECTIVE_DISPLAYED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL = The agency Sold Allstate Items operating output after OUTPUT-003 display precedence is applied, preserving whether the displayed value is calculated or override-influenced.

OUTPUT_TERM:
OVERRIDE_PROVENANCE = The source-readable state and meaning that explains whether an agency Sold Allstate Items output is calculated, actively override-influenced, caught up, cleared, expired, invalid, unavailable, or blocked pending future source.

OUTPUT_TERM:
AGENCY_ITEM_OVERRIDE_INSTANCE = One source-defined override instance tying one AGENCY_ALLSTATE_ITEM_OVERRIDE_VALUE to one agency and one CURRENT_GOAL_PERIOD, with lifecycle, provenance, reason/note, audit/history, and validity requirements before implementation.

OUTPUT_TERM:
CURRENT_GOAL_PERIOD = The current source-defined goal period for agency Sold Allstate Items, governed by goals and time source. In current source context, agency monthly official goals and monthly period keys are the active controlling period frame unless future ACTIVE source supersedes that meaning.

VOCABULARY_RULE:
OUTPUT-003 vocabulary is architecture/source vocabulary only. It is not schema, field names, enum implementation, payload shape, Firestore collection design, UI label text, component state, API behavior, or authorization implementation.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_SCOPE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ITEM_OVERRIDE_SCOPE_RULES
- CURRENT_PERIOD_AGENCY_ITEM_DISPLAY_FLOOR

SCOPE_RULE:
An Agency Allstate Item Override applies only at agency aggregate scope.

SCOPE_RULE:
An Agency Allstate Item Override applies only to Sold Allstate Items operating outputs.

SCOPE_RULE:
An Agency Allstate Item Override applies only to the CURRENT_GOAL_PERIOD.

SCOPE_RULE:
An Agency Allstate Item Override value must be a whole-number item count.

SCOPE_RULE:
An Agency Allstate Item Override value must be non-negative.

SCOPE_RULE:
Admin is the default role-template inclusion for Agency Allstate Item Override permission vocabulary in AUTH-004.

SCOPE_RULE:
One active AGENCY_ITEM_OVERRIDE_INSTANCE may exist per agency per CURRENT_GOAL_PERIOD unless future ACTIVE source explicitly defines multiple active instances, replacement behavior, priority, or clearing semantics.

SCOPE_RULE:
Agency Allstate Item Override does not apply to premium, non-Allstate items, households, quotes, talk time, calls, pyramid metrics, rep-level Sold Allstate Items, team-level Sold Allstate Items, individual goal overrides, private planning targets, leaderboard ranking, competition scoring, reports, exports, compensation, pay-plan, or commission.

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_ITEM_OVERRIDE_SCOPE_IS_NARROW
APPLIES_TO:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- SCOPE_CONTROL
STATEMENT: Agency Allstate Item Override must remain agency-only, current-goal-period-only, Sold-Allstate-Items-only, whole-number, non-negative, and Admin-default unless a newer ACTIVE source explicitly supersedes this scope.
RATIONALE: The override exists to stabilize one agency operating output without changing raw production truth or adjacent domains.
ENFORCEMENT: Reject rep, team, historical, non-item, premium, competition, report/export, compensation, schema, or implementation expansion unless future source explicitly authorizes the defined scope.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_DISPLAY_PRECEDENCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_SOLD_ALLSTATE_ITEMS_DISPLAY_PRECEDENCE
- CURRENT_PERIOD_AGENCY_ITEM_DISPLAY_FLOOR

DISPLAY_PRECEDENCE_RULE:
When a valid active AGENCY_ITEM_OVERRIDE_INSTANCE exists for the source-defined agency and CURRENT_GOAL_PERIOD, agency-level operating output consumers approved by this document may display the higher source-level display value between CALCULATED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL and AGENCY_ALLSTATE_ITEM_OVERRIDE_VALUE.

DISPLAY_PRECEDENCE_RULE:
The display precedence rule is a source-level conceptual floor, not executable formula code, not query logic, not UI state, not runtime reducer logic, and not schema.

DISPLAY_PRECEDENCE_RULE:
If no valid active override applies, the agency-level operating output must not invent an override-influenced value.

DISPLAY_PRECEDENCE_RULE:
If calculated total, override value, agency, period, metric identity, or provenance cannot be resolved safely, the output must preserve an appropriate protected state rather than applying an unsafe override.

DISPLAY_PRECEDENCE_RULE:
Consumers of EFFECTIVE_DISPLAYED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL must preserve OVERRIDE_PROVENANCE so users and future audit/source review can distinguish calculated output from override-influenced output.

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_ITEM_OVERRIDE_IS_DISPLAY_PRECEDENCE_ONLY
APPLIES_TO:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- ACTIVITY_STATE_SOURCE
- OUTPUT_CONSUMPTION
STATEMENT: Agency Allstate Item Override changes display precedence for approved agency-level operating outputs only and must not be treated as raw Activity correction, official production truth mutation, or source-of-record replacement.
RATIONALE: The override is an operating display floor, not a correction workflow or production truth rewrite.
ENFORCEMENT: Route raw activity, source-of-record production, correction, supersession, report/export truth, and compensation claims to their owning source before making any authority claim.

RULE_TYPE: REQUIREMENT
RULE_ID: ACTIVE_OVERRIDE_FLOORS_AGENCY_DISPLAYED_TOTAL
APPLIES_TO:
- EFFECTIVE_DISPLAYED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL
- AGENCY_OPERATING_OUTPUTS
STATEMENT: A valid active override may affect approved agency-level operating outputs only as a current-period displayed floor for Sold Allstate Items.
RATIONALE: The source intent is to let current agency operating progress avoid under-display while calculated Activity totals catch up.
ENFORCEMENT: Future source and implementation planning must not use the override as a subtractive adjustment, raw correction, team/rep value, report/export value, leaderboard value, or compensation value.

RULE_TYPE: REQUIREMENT
RULE_ID: OVERRIDE_PROVENANCE_MUST_BE_PRESERVED
APPLIES_TO:
- OVERRIDE_PROVENANCE
- EFFECTIVE_DISPLAYED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL
STATEMENT: Any output that consumes an override-influenced effective displayed total must preserve OVERRIDE_PROVENANCE.
RATIONALE: Output users and future audit/history source must be able to distinguish calculated display from override-influenced display.
ENFORCEMENT: Future output, schema, UI, API, audit, and implementation source must not hide or erase provenance for override-influenced values.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_CAUGHT_UP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ITEM_OVERRIDE_CAUGHT_UP_RULES
- OVERRIDE_LIFECYCLE_BOUNDARY

CAUGHT_UP_RULE:
When CALCULATED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL reaches or exceeds the AGENCY_ALLSTATE_ITEM_OVERRIDE_VALUE for the same agency and CURRENT_GOAL_PERIOD, the active override is caught up, satisfied, and ended for display-precedence purposes.

CAUGHT_UP_RULE:
A caught-up override must no longer actively floor the displayed total.

CAUGHT_UP_RULE:
A caught-up override must not silently reactivate if later corrections, invalidations, data refreshes, synchronization changes, or recalculations reduce CALCULATED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL below the old override value.

CAUGHT_UP_RULE:
If a later reduction creates a new operational need for a display floor, an authorized Admin must create a new AGENCY_ITEM_OVERRIDE_INSTANCE under future source-defined workflow and audit/history requirements.

RULE_TYPE: INVARIANT
RULE_ID: CAUGHT_UP_OVERRIDE_DOES_NOT_REACTIVATE
APPLIES_TO:
- AGENCY_ITEM_OVERRIDE_INSTANCE
- OVERRIDE_PROVENANCE
- DISPLAY_PRECEDENCE
STATEMENT: A caught-up Agency Allstate Item Override must not silently become active again because later source changes reduce the calculated total below the old override value.
RATIONALE: Silent reactivation would hide new data changes behind an old override and weaken auditability.
ENFORCEMENT: Future source and implementation planning must require a new override instance for renewed display-floor behavior after catch-up.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_LIFECYCLE_AND_PROVENANCE_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- OVERRIDE_PROVENANCE_BOUNDARY
- AGENCY_ITEM_OVERRIDE_LIFECYCLE_AND_PROVENANCE_RULES

PROVENANCE_STATE:
CALCULATED = The effective displayed agency Sold Allstate Items total is the calculated agency total and is not actively override-influenced.

PROVENANCE_STATE:
OVERRIDE_ACTIVE = A valid active override currently floors the effective displayed agency Sold Allstate Items total above the calculated agency total.

PROVENANCE_STATE:
CAUGHT_UP = A prior override for the same agency and period is satisfied because the calculated total reached or exceeded the override value; the override is ended for active display-precedence purposes.

PROVENANCE_STATE:
CLEARED = An authorized future source-defined action cleared the override instance or removed active override effect before normal catch-up or expiry.

PROVENANCE_STATE:
EXPIRED = The override instance no longer applies because its source-defined period or lifecycle window ended.

PROVENANCE_STATE:
INVALID = The override instance or calculated state is invalid for safe use because source-defined validity requirements are not met.

PROVENANCE_STATE:
UNAVAILABLE = Required calculated, agency, period, override, or provenance information is unavailable.

PROVENANCE_STATE:
FUTURE_SOURCE_REQUIRED = A requested override interpretation requires future ACTIVE source before a safe answer or output can be defined.

PROVENANCE_RULE:
The provenance state must remain source-readable wherever an effective displayed total is consumed.

PROVENANCE_RULE:
Lifecycle and provenance states are source meaning only until future implementation source defines persistence, storage, events, state transitions, UI display, API payloads, or audit records.

RULE_TYPE: REQUIREMENT
RULE_ID: OVERRIDE_LIFECYCLE_STATE_MUST_BE_EXPLICIT
APPLIES_TO:
- AGENCY_ITEM_OVERRIDE_INSTANCE
- OVERRIDE_PROVENANCE
STATEMENT: Agency Allstate Item Override output behavior must preserve explicit provenance and lifecycle meaning rather than collapsing all values into a naked item count.
RATIONALE: Display floors require traceability to remain trustworthy and bounded.
ENFORCEMENT: Future source must define how lifecycle state is captured before implementation may persist or display override-influenced values.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_VALIDITY_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ITEM_OVERRIDE_VALIDITY_RULES
- PROTECTED_STATE_BOUNDARY

VALIDITY_REQUIREMENT:
The override value must be a whole-number item count.

VALIDITY_REQUIREMENT:
The override value must be non-negative.

VALIDITY_REQUIREMENT:
The override must be tied to a source-defined agency.

VALIDITY_REQUIREMENT:
The override must be tied to the CURRENT_GOAL_PERIOD.

VALIDITY_REQUIREMENT:
The calculated agency total must be available and valid before an active override can safely compare against it.

VALIDITY_REQUIREMENT:
The metric must be Sold Allstate Items as defined by activity metric catalog source.

INVALID_APPLICATION:
An override must not apply when the agency is unresolved, the period is unresolved, the calculated total is unavailable, the calculated total is invalid, the override value is negative, the override value is non-numeric, the override value is ambiguous, the metric is not Sold Allstate Items, or the period is a closed historical period unless future ACTIVE source explicitly defines that behavior.

VALIDITY_RULE:
If validity cannot be established, the output must use INVALID, UNAVAILABLE, or FUTURE_SOURCE_REQUIRED provenance rather than silently applying a display floor.

RULE_TYPE: INVARIANT
RULE_ID: UNSAFE_OVERRIDE_VALUES_MUST_NOT_APPLY
APPLIES_TO:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- PROTECTED_STATE_BOUNDARY
STATEMENT: Invalid, unavailable, unresolved, ambiguous, negative, non-numeric, wrong-metric, wrong-period, or closed-historical-period override inputs must not apply to the effective displayed agency Sold Allstate Items total unless future ACTIVE source explicitly authorizes the exact behavior.
RATIONALE: A display-floor authority can mislead operators if unsafe inputs are treated as valid.
ENFORCEMENT: Future implementation source must fail safe and preserve provenance for unsafe override conditions.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_CONSUMER_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ITEM_OVERRIDE_CONSUMER_BOUNDARIES
- AGENCY_OPERATING_OUTPUTS

APPROVED_OUTPUT_CONSUMER:
AGENCY_DISPLAYED_SOLD_ALLSTATE_ITEMS_TOTAL = May consume EFFECTIVE_DISPLAYED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL when agency, period, validity, and provenance are source-resolved.

APPROVED_OUTPUT_CONSUMER:
AGENCY_GOAL_HIT_PERCENT = May consume the effective displayed agency Sold Allstate Items total for agency-level operating progress only when formula/output source defines the surrounding percent semantics.

APPROVED_OUTPUT_CONSUMER:
AGENCY_GAP_REMAINING = May consume the effective displayed agency Sold Allstate Items total for agency-level operating gap only when formula/output source defines the surrounding gap semantics.

APPROVED_OUTPUT_CONSUMER:
AGENCY_ITEMS_NEEDED_PER_REMAINING_ELIGIBLE_WORKDAY = May consume the effective displayed agency Sold Allstate Items total for agency-level operating needed-per-day output only when formula/output/time/goals source defines the surrounding semantics.

APPROVED_OUTPUT_CONSUMER:
HOME_OPERATING_OVERVIEW_AGENCY_PROGRESS = May consume source-defined agency-level operating outputs affected by OUTPUT-003 because B064 makes Sold Allstate Items agency goal progress the primary Home Operating Overview Mode priority while leaving output authority to output source.

APPROVED_OUTPUT_CONSUMER:
OTHER_SOURCE_DEFINED_AGENCY_LEVEL_OPERATING_OUTPUT = May consume OUTPUT-003 only when future ACTIVE source explicitly names OUTPUT-003 or EFFECTIVE_DISPLAYED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL as an allowed input.

CONSUMER_RULE:
Approved consumers consume output display precedence only. They do not gain raw Activity correction authority, formula ownership, report/export truth, leaderboard scoring, compensation authority, schema authority, or implementation approval.

CONSUMER_RULE:
Any consumer that uses the effective displayed value must preserve OVERRIDE_PROVENANCE.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_NON_CONSUMER_BOUNDARIES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ITEM_OVERRIDE_NON_CONSUMER_BOUNDARIES
- DRIFT_CONTROL

NON_CONSUMERS:
- rep totals
- rep official goals
- rep progress
- rep pace
- rep items needed per day
- rep summary rows
- teams
- team totals
- team goals
- team progress
- Manager assigned-team focus
- podiums
- competition
- leaderboard
- Activity rows
- Activity audit
- Household Detail
- reports
- exports
- compensation
- pay-plan
- commission
- source-of-record production
- raw calculated production
- historical activity
- correction workflows

NON_CONSUMER_RULE:
Rep, team, podium, competition, leaderboard, report, export, compensation, pay-plan, commission, Activity, Household Detail, historical, raw production, and correction workflows must not consume Agency Allstate Item Override by default.

NON_CONSUMER_RULE:
Manager assigned-team focus must not be widened or altered by Agency Allstate Item Override.

NON_CONSUMER_RULE:
Rep summary rows in Home Operating Overview Mode must not consume Agency Allstate Item Override; they remain rep-level rows routed to their own source-defined values.

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_ITEM_OVERRIDE_DOES_NOT_AFFECT_REP_TEAM_OR_COMPETITION_OUTPUTS
APPLIES_TO:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- NON_CONSUMER_BOUNDARY
STATEMENT: Agency Allstate Item Override must not affect rep totals, team totals, Manager assigned-team focus, podiums, competitions, leaderboards, reports, exports, compensation, pay-plan, commission, raw production, Activity rows, Household Detail, or correction workflows unless future ACTIVE source explicitly creates a separate allowed consumer.
RATIONALE: Agency output display stabilization must not leak into adjacent truth, ranking, pay, or review domains.
ENFORCEMENT: Treat adjacent-domain use as blocked and route to future owning source before planning or implementation.

---

SECTION_ID: REPORT_EXPORT_COMPETITION_COMPENSATION_GUARDRAILS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REPORT_EXPORT_COMPETITION_COMPENSATION_GUARDRAILS
- DRIFT_CONTROL

GUARDRAIL:
Agency Allstate Item Override has no podium, competition, or leaderboard effect unless future leaderboard or competition source explicitly creates a separate allowed output consumer and defines ranking, scoring, eligibility, tie, period, freshness, provenance, and authorization boundaries.

GUARDRAIL:
Reports and exports must not consume Agency Allstate Item Override by default. Future report/export source must decide whether a given report/export uses calculated value, effective displayed value, both, neither, or a source-defined presentation of provenance.

GUARDRAIL:
Compensation, pay-plan, commission, payout, bonus, and financial interpretation must not consume Agency Allstate Item Override unless future ACTIVE source explicitly defines the use and human approval authorizes the defined scope.

GUARDRAIL:
Home Operating Overview display responsibility does not override these guardrails.

RULE_TYPE: INVARIANT
RULE_ID: OVERRIDE_NOT_REPORT_EXPORT_COMPETITION_OR_COMP_TRUTH
APPLIES_TO:
- REPORT_EXPORT_COMPETITION_COMPENSATION_GUARDRAILS
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
STATEMENT: Agency Allstate Item Override is not report truth, export truth, competition truth, leaderboard truth, compensation truth, pay-plan truth, or commission truth by default.
RATIONALE: Operating display floors and externalized/financial/ranking outputs carry different trust and governance requirements.
ENFORCEMENT: Future report/export, leaderboard/competition, or compensation use must be separately sourced and explicitly approved.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_PERMISSION_VOCABULARY_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- PERMISSION_VOCABULARY_REQUIREMENTS
- AUTHORIZATION_HANDOFF

AUTHORIZATION_HANDOFF:
ZPE-AUTH-004 owns permission catalog vocabulary, dependency, default-role inclusion, and scope compatibility for Agency Allstate Item Override permissions.

PERMISSION_VOCABULARY_REQUIRED:
- VIEW_AGENCY_ITEM_OVERRIDE
- SET_AGENCY_ITEM_OVERRIDE
- CLEAR_AGENCY_ITEM_OVERRIDE
- VIEW_AGENCY_ITEM_OVERRIDE_HISTORY

PERMISSION_RULE:
`VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` remains entry-point visibility only and does not grant VIEW_AGENCY_ITEM_OVERRIDE, SET_AGENCY_ITEM_OVERRIDE, CLEAR_AGENCY_ITEM_OVERRIDE, VIEW_AGENCY_ITEM_OVERRIDE_HISTORY, override authority, display precedence, audit/history access, schema, or implementation.

PERMISSION_RULE:
VIEW_AGENCY_ITEM_OVERRIDE allows source-defined viewing of Agency Allstate Item Override value/provenance context where future source allows. It does not grant set, clear, history, schema, runtime permission checks, or implementation.

PERMISSION_RULE:
SET_AGENCY_ITEM_OVERRIDE allows source-defined eligibility to set a new AGENCY_ITEM_OVERRIDE_INSTANCE where OUTPUT-003 and future source allow. It does not grant clear authority unless future source says so, does not grant history access, and does not authorize implementation.

PERMISSION_RULE:
CLEAR_AGENCY_ITEM_OVERRIDE allows source-defined eligibility to clear an active override where OUTPUT-003 and future source allow. It does not grant set authority unless future source says so, does not grant history access, and does not authorize implementation.

PERMISSION_RULE:
VIEW_AGENCY_ITEM_OVERRIDE_HISTORY allows source-defined viewing of override history where future source allows. It does not grant set, clear, schema, audit storage, or implementation.

PERMISSION_DEPENDENCY_RULE:
VIEW_AGENCY_ITEM_OVERRIDE depends on VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT and/or VIEW_AGENCY_SETUP where source-compatible.

PERMISSION_DEPENDENCY_RULE:
SET_AGENCY_ITEM_OVERRIDE, CLEAR_AGENCY_ITEM_OVERRIDE, and VIEW_AGENCY_ITEM_OVERRIDE_HISTORY require VIEW_AGENCY_ITEM_OVERRIDE.

PERMISSION_DEPENDENCY_RULE:
Set does not grant clear, clear does not grant set, and history does not grant set or clear unless future ACTIVE source explicitly defines an additional relationship.

PERMISSION_DEPENDENCY_RULE:
No broad manage/admin, team, rep, competition, report, export, compensation, or pay-plan permission is created by OUTPUT-003.

PERMISSION_RULE:
Agency Allstate Item Override set and clear actions are high-risk source vocabulary.

PERMISSION_RULE:
Permission existence does not authorize implementation, permission schema, role schema, claims, ACLs, route guards, security rules, permission checks, UI controls, API behavior, audit storage, or execution.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_AUDIT_HISTORY_FUTURE_SOURCE_REQUIREMENTS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- AGENCY_ITEM_OVERRIDE_AUDIT_HISTORY_FUTURE_SOURCE_REQUIREMENTS
- FUTURE_SOURCE_GAPS

FUTURE_SOURCE_REQUIRED:
Reason/note and audit/history behavior are required before implementation of Agency Allstate Item Override set, clear, caught-up, expired, invalidated, superseded, corrected, or history-visible behavior.

FUTURE_AUDIT_HISTORY_MINIMUM_FIELDS:
- actor
- timestamp
- agency
- period
- old value
- new value
- reason/note
- action type set/clear/caught-up/expired/invalidated/superseded/corrected
- prior calculated total where source allows
- effective displayed impact where source allows
- provenance transition
- whether Home Operating Overview was affected

AUDIT_HISTORY_RULE:
The minimum audit/history fields are source requirements for future source only. They are not field names, storage schema, event schema, collection design, UI copy, API payload, or implementation.

AUDIT_HISTORY_RULE:
No Agency Allstate Item Override implementation may proceed without future source defining reason/note capture, audit/history ownership, actor attribution handoff, persistence/storage boundaries, and review/reconstruction behavior.

---

SECTION_ID: AGENCY_ITEM_OVERRIDE_NON_OWNERSHIP_RULES
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NON_OWNERSHIP
- IMPLEMENTATION_CONTROL

NON_OWNERSHIP_RULE:
Activity source owns Activity entry, official completion, correction, supersession, audit, and trace behavior.

NON_OWNERSHIP_RULE:
Activity metric catalog source owns Sold Allstate Items metric meaning and Allstate item classification.

NON_OWNERSHIP_RULE:
Computation source owns canonical calculation, formula semantics, goal progress, gap, pace, projection, and needed-per-day meaning.

NON_OWNERSHIP_RULE:
Goals source owns official agency goal values, unresolved-vs-zero semantics, goal periods, and goal mutation authority.

NON_OWNERSHIP_RULE:
Time source owns period keys, current period boundaries, workday/eligible workday semantics, and temporal handoff meaning.

NON_OWNERSHIP_RULE:
Authorization source owns visibility, action, role/scope, permission vocabulary, permission dependencies, and action eligibility boundaries.

NON_OWNERSHIP_RULE:
Home Operating Overview source owns Home mode responsibility and section priority; it does not own override output authority.

NON_OWNERSHIP_RULE:
Agency Setup source owns future entry-point placement and page responsibility only; it does not own override output authority.

NON_OWNERSHIP_RULE:
OUTPUT-003 does not define UI, schema, storage, API, runtime auth checks, route guards, security rules, frontend implementation, backend implementation, generated inventory, tests, implementation prompts, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

RULE_TYPE: INVARIANT
RULE_ID: OUTPUT_003_NOT_IMPLEMENTATION_APPROVAL
APPLIES_TO:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- IMPLEMENTATION_CONTROL
STATEMENT: Approval of OUTPUT-003 does not authorize app runtime behavior, schema, storage, API, auth/security, UI, generated artifact, test, implementation prompt, implementation planning, implementation execution, source promotion, branch approval, PR approval, merge, auto-approval, or auto-merge.
RATIONALE: Source authority must define behavior boundaries without becoming execution approval.
ENFORCEMENT: Stop before implementation unless future exact human approval and owning implementation/build source authorize the defined scope.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- OUTPUT-003 exists as a source-only Outputs-domain authority contract.
- OUTPUT-003 defines Agency Allstate Item Override as an Admin-controlled, agency-level, current-period displayed output floor for Sold Allstate Items operating outputs.
- OUTPUT-003 defines CALCULATED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL, AGENCY_ALLSTATE_ITEM_OVERRIDE_VALUE, EFFECTIVE_DISPLAYED_AGENCY_SOLD_ALLSTATE_ITEMS_TOTAL, OVERRIDE_PROVENANCE, AGENCY_ITEM_OVERRIDE_INSTANCE, and CURRENT_GOAL_PERIOD.
- OUTPUT-003 states the override is display precedence only, not raw Activity correction, rep/team edit, report/export truth, compensation/pay-plan truth, or implementation.
- OUTPUT-003 defines agency-only, current-goal-period-only, Sold-Allstate-Items-only, whole-number, non-negative, Admin-default scope.
- OUTPUT-003 defines one active override per agency per period unless future source defines multiple, replacement, priority, or clearing behavior.
- OUTPUT-003 defines active override display precedence as a source-level floor while avoiding executable formula code.
- OUTPUT-003 defines caught-up/satisfied/ended behavior once calculated total reaches or exceeds the override value.
- OUTPUT-003 blocks silent reactivation of a caught-up override after later corrections, data refreshes, invalidations, synchronization, or recalculation reduce the calculated total.
- OUTPUT-003 requires a new override instance for renewed display-floor behavior after catch-up.
- OUTPUT-003 defines OVERRIDE_PROVENANCE states CALCULATED, OVERRIDE_ACTIVE, CAUGHT_UP, CLEARED, EXPIRED, INVALID, UNAVAILABLE, and FUTURE_SOURCE_REQUIRED.
- OUTPUT-003 requires provenance preservation for effective displayed outputs.
- OUTPUT-003 defines validity requirements and blocks invalid, unavailable, unresolved, ambiguous, negative, non-numeric, wrong-metric, wrong-period, or closed-historical-period application unless future source allows.
- OUTPUT-003 allows agency displayed total, agency goal hit percent, agency gap remaining, agency items needed per remaining eligible workday, Home Operating Overview agency progress, and explicitly source-defined agency-level operating outputs as consumers.
- OUTPUT-003 excludes rep totals, rep goals/progress/pace/needed-per-day/summary rows, teams, Manager assigned-team focus, podiums, competition, leaderboard, Activity rows/audit, Household Detail, reports/exports, compensation/pay-plan/commission, raw production, source-of-record production, historical activity, and correction workflows as consumers.
- OUTPUT-003 defines report/export, leaderboard/competition, and compensation/pay-plan guardrails.
- OUTPUT-003 requires AUTH-004 permission vocabulary for VIEW_AGENCY_ITEM_OVERRIDE, SET_AGENCY_ITEM_OVERRIDE, CLEAR_AGENCY_ITEM_OVERRIDE, and VIEW_AGENCY_ITEM_OVERRIDE_HISTORY without creating implementation authority.
- OUTPUT-003 preserves B065 `VIEW_AGENCY_ITEM_OVERRIDE_ENTRY_POINT` as entry-point visibility only.
- OUTPUT-003 requires reason/note and audit/history future source before implementation.
- OUTPUT-003 names future audit/history minimum fields without defining schema, UI, storage, or persistence.
- OUTPUT-003 does not modify app/runtime, frontend, backend, schema, auth/security, route guards, package/config/dependency, generated inventory, test, or implementation prompt artifacts.
- Required routing/index/map files are updated.
- Changed files are read back after editing.
- Human review remains required.

VALIDATION_STATEMENT:
OUTPUT-003 is valid when future AI sessions can explain the Agency Allstate Item Override display-floor behavior, caught-up lifecycle, provenance, consumers, non-consumers, permission vocabulary, audit/history gaps, and non-implementation boundaries without treating the override as raw Activity truth, report/export truth, competition truth, compensation truth, schema, UI, or runtime implementation.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- SOURCE_ONLY_NON_IMPLEMENTATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: AGENCY_ALLSTATE_ITEM_OVERRIDE_FINAL_RULE
APPLIES_TO:
- AGENCY_ALLSTATE_ITEM_OVERRIDE_OUTPUT_AUTHORITY
- AI_RESPONSES
- FUTURE_WORK
STATEMENT: Agency Allstate Item Override is an Admin-controlled, agency-level, current-goal-period, Sold-Allstate-Items-only displayed output floor that may affect only source-approved agency-level operating outputs while preserving provenance; it is not raw Activity correction, not rep/team output mutation, not report/export truth, not competition or leaderboard truth, not compensation/pay-plan truth, not schema, not UI, and not implementation approval.
RATIONALE: ZPE needs a bounded way to stabilize current agency Sold Allstate Items operating display without rewriting production truth or leaking into adjacent domains.
ENFORCEMENT: Future claims must route through OUTPUT-003 plus the directly owning activity, computation, goals, time, authorization, Home, Agency Setup, report/export, leaderboard/competition, compensation, schema, or implementation source before expanding or executing any behavior.
