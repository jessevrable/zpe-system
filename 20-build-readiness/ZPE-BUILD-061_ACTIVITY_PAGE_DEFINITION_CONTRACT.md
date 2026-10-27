DOC_ID: ZPE-BUILD-061
DOC_TITLE: Activity Page Definition Contract
DOC_TYPE: CONTRACT
STATUS: ACTIVE
VERSION: 0.2
CREATED_DATE: 2026-06-25
LAST_UPDATED: 2026-10-27
LAST_APPROVED: PENDING
OWNER: Zimmerman Performance Engine

PRIMARY_SCOPE:
- ACTIVITY_PAGE_DEFINITION
- REP_FACING_ACTIVITY_PAGE
- DAILY_ACTIVITY_ROW_REVIEW_BOUNDARY
- ACTIVITY_ROW_EDIT_WINDOW_BOUNDARY
- ACTIVITY_ROW_STATUS_MARKER_BOUNDARY
- TODAY_ROW_HIGHLIGHT_BOUNDARY
- HOUSEHOLD_DETAIL_REQUIREMENT_BOUNDARY
- ADMIN_AMENDMENT_FUTURE_SURFACE_BOUNDARY
- ACTIVITY_AUDIT_TRACE_DISPLAY_BOUNDARY
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

OWNS:
- B061_PURPOSE
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- ACTIVITY_PAGE_IDENTITY_AND_LIFECYCLE_STATE
- RELATIONSHIP_TO_ACTIVITY_DOMAIN_SOURCE
- RELATIONSHIP_TO_REP_HOME
- RELATIONSHIP_TO_REP_STATS
- RELATIONSHIP_TO_GOALS
- NAVIGATION_NON_OWNERSHIP_BOUNDARY
- ACTIVITY_PAGE_AUDIENCE_AND_JOB_TO_BE_DONE
- DAILY_ACTIVITY_ROW_MODEL
- REQUIRED_ROW_METRIC_FIELDS
- ENTRY_NOTE_NON_DEFAULT_COLUMN_BOUNDARY
- TODAY_ROW_HIGHLIGHT_BOUNDARY
- ROW_STATUS_ACTION_MARKER_BOUNDARY
- CLEAN_OFFICIAL_ROW_DEFAULT_BEHAVIOR
- RECENT_SELF_EDIT_WINDOW_BOUNDARY
- FIELD_EDITABILITY_BOUNDARY
- OLDER_ROW_ADMIN_AMENDMENT_BOUNDARY
- HOUSEHOLD_DETAIL_REQUIREMENT_BOUNDARY
- HOUSEHOLD_DETAIL_ADMIN_MONTH_END_REVIEW_FUTURE_NEED
- ROW_STATE_AND_PROTECTED_STATE_BEHAVIOR
- AUDIT_TRACE_CONTEXT
- METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY
- CALCULATION_FORMULA_NON_OWNERSHIP_BOUNDARY
- REPORT_EXPORT_LEADERBOARD_COMPENSATION_CRM_ALLSTATE_NON_OWNERSHIP_BOUNDARY
- FUTURE_ADMIN_AMENDMENT_SURFACE_BOUNDARY
- FUTURE_IMPLEMENTATION_DATA_AUTH_SOURCE_NEEDS
- IMPLEMENTATION_EVIDENCE_NON_CONTROLLING_BOUNDARY
- EXPLICIT_BLOCKED_BEHAVIOR
- VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
- ACCEPTANCE_CHECK
- FINAL_RULE

DOES_NOT_OWN:
- PAGE_ROUTE
- ROUTE_RENAME
- DURABLE_PAGE_SHELL
- NAVIGATION_IMPLEMENTATION
- FRONTEND_IMPLEMENTATION
- BACKEND_IMPLEMENTATION
- RUNTIME_BEHAVIOR
- FIRESTORE_SCHEMA
- PROVIDER_DESIGN
- DATA_COLLECTION_DESIGN
- FIELD_DESIGN
- DTO_OR_PAYLOAD_SCHEMA
- API_CONTRACTS
- SERVER_ACTIONS
- AUTHENTICATION_IMPLEMENTATION
- AUTHORIZATION_IMPLEMENTATION
- SECURITY_RULES
- ROUTE_GUARDS
- EDITABLE_CELL_IMPLEMENTATION
- SAVE_BUTTON_IMPLEMENTATION
- ACTIVITY_ENTRY_WORKFLOW
- ACTIVITY_VALIDATION_WORKFLOW
- ACTIVITY_OFFICIAL_COMPLETION_WORKFLOW
- ACTIVITY_CORRECTION_WORKFLOW
- ACTIVITY_AMENDMENT_WORKFLOW_IMPLEMENTATION
- ADMIN_AMENDMENT_PAGE
- ADMIN_AMENDMENT_ROUTE
- ADMIN_AMENDMENT_COMPONENT
- ADMIN_AMENDMENT_PERMISSION_TABLE
- ADMIN_AMENDMENT_SCHEMA
- ADMIN_AMENDMENT_API
- AUDIT_TABLE_IMPLEMENTATION
- LEDGER_SCHEMA
- HOUSEHOLD_DETAIL_STORAGE_DESIGN
- HOUSEHOLD_DETAIL_PRIVACY_IMPLEMENTATION
- OFFICIAL_FORMULA_ENGINE
- EXECUTABLE_FORMULAS
- ANALYTICS
- CHARTS
- PERSONAL_BESTS
- ACHIEVEMENTS
- SELF_COMPARISON
- GOAL_PLANNING
- PRIVATE_TARGET_EDITING
- WHAT_IT_TAKES_PROJECTIONS
- LEADERBOARD_RANKING
- LEADERBOARD_SCORING
- COMPENSATION_BONUS_PAYOUT_COMMISSION_OR_PAY_PLAN_LOGIC
- SHARED_DASHBOARD_TRUTH
- REPORTS
- EXPORTS
- CRM_INTEGRATION
- ALLSTATE_INTEGRATION
- PRODUCTION_DATA_INGESTION
- REAL_DATA_HANDLING
- PACKAGE_OR_CONFIG_CHANGES
- DEPENDENCY_OR_LOCK_FILE_CHANGES
- GENERATED_INVENTORY
- EXECUTABLE_TESTS
- DEPLOYMENT
- IMPLEMENTATION_PROMPT
- IMPLEMENTATION_PLANNING_APPROVAL
- IMPLEMENTATION_EXECUTION_APPROVAL
- APPROVAL
- MERGE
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
- ZPE-BUILD-000
- ZPE-BUILD-001
- ZPE-BUILD-002
- ZPE-BUILD-034
- ZPE-BUILD-038
- ZPE-BUILD-040
- ZPE-BUILD-041
- ZPE-BUILD-052
- ZPE-BUILD-053
- ZPE-BUILD-055
- ZPE-BUILD-058
- ZPE-BUILD-059
- ZPE-BUILD-060
- B044_POST_B042_NEXT_STEP_ROUTING_DECISION
- ZPE-ACTIVITY-001
- ZPE-ACTIVITY-002
- ZPE-ACTIVITY-006
- ZPE-TIME-001
- ZPE-IDENTITY-001
- ZPE-LIFECYCLE-001
- ZPE-LIFECYCLE-002
- ZPE-AUTH-001
- ZPE-AUTH-002
- ZPE-AUTH-003
- ZPE-GOALS-001
- ZPE-GOALS-002
- ZPE-COMP-002
- ZPE-OUTPUT-002

RELATED_DOCS:
- 20-build-readiness/ZPE-BUILD-087_AGENCY_SETUP_POSITIONS_GOALS_AND_STANDINGS_SOURCE_CANDIDATE.md
- README.md
- 00-source-control/ZPE-SPEC-1_AI_OPTIMIZED_SOURCE_DOCUMENT_GRAMMAR.md
- 00-source-control/ZPE-001_SOURCE_REGISTRY_DOCTRINE.md
- 00-source-control/ZPE-002_SOURCE_STATUS_AND_SUPERSESSION_DOCTRINE.md
- 00-source-control/ZPE-003_DOMAIN_FOLDER_DOCTRINE.md
- 00-source-control/ZPE-004_SOURCE_CHANGE_CONTROL_DOCTRINE.md
- 00-source-control/ZPE-005_RETRIEVAL_FIRST_REPOSITORY_STRUCTURE_DOCTRINE.md
- 01-registries/ZPE-REGISTRY-1_REPOSITORY_SOURCE_INDEX.md
- 01-registries/ZPE-REGISTRY-2_WORK_TYPE_ROUTING_INDEX.md
- 01-registries/ZPE-REGISTRY-5_SOURCE_CREATION_PROTOCOL_INDEX.md
- 03-system-graph/ZPE-GRAPH-002_APP_DOCTRINE_DEPENDENCY_MAP.md
- 20-build-readiness/ZPE-BUILD-000_BUILD_READINESS_SOURCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-001_IMPLEMENTATION_READINESS_AND_SEQUENCE_INDEX.md
- 20-build-readiness/ZPE-BUILD-002_BUILD_TARGET_ROUTING_INDEX.md
- 20-build-readiness/ZPE-BUILD-034_ARCHITECTURE_GUIDED_PRODUCT_IMPLEMENTATION_FEEDBACK_LOOP_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-038_PRODUCTION_PERSISTENCE_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-040_MINIMAL_MVP_AUTHORITY_COMPRESSION_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-041_FIRST_BUILD_TRANCHE_AUTHORIZATION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-052_PRODUCT_SURFACE_BUILD_ORDER_AND_PAGE_DEFINITION_PROGRAM_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-053_REP_HOME_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-055_REP_HOME_FOCUS_AND_COACHING_INTERPRETATION_LAYER_BOUNDARY_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-058_REP_STATS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-059_GOALS_PAGE_DEFINITION_CONTRACT.md
- 20-build-readiness/ZPE-BUILD-060_REP_STATS_ANALYTICS_CLARIFICATION_AMENDMENT.md
- 20-build-readiness/evidence/B044_POST_B042_NEXT_STEP_ROUTING_DECISION.md
- 10-domains/activity/ZPE-ACTIVITY-000_ACTIVITY_DOMAIN_SOURCE_INDEX.md
- 10-domains/activity/ZPE-ACTIVITY-001_ACTIVITY_ENTRY_WORKFLOW_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-002_ACTIVITY_METRIC_BOUNDARY_CONTRACT.md
- 10-domains/activity/ZPE-ACTIVITY-006_ACTIVITY_BUSINESS_METRIC_CATALOG_CONTRACT.md
- 10-domains/time/ZPE-TIME-001_OPERATIONAL_CALENDAR_PERIOD_AND_WORKDAY_BOUNDARY_CONTRACT.md
- 10-domains/identity/ZPE-IDENTITY-001_USER_AND_REP_MAPPING_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-001_ROSTER_AND_REP_STATUS_BOUNDARY_CONTRACT.md
- 10-domains/lifecycle/ZPE-LIFECYCLE-002_ROSTER_REP_RECORD_AND_READ_MODEL_BOUNDARY_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-001_OPERATIONAL_VISIBILITY_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-002_OPERATIONAL_ACTION_AUTHORIZATION_CONTRACT.md
- 10-domains/authorization/ZPE-AUTH-003_OPERATIONAL_ROLE_AND_SCOPE_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-001_GOALS_AND_TARGETS_BOUNDARY_CONTRACT.md
- 10-domains/goals/ZPE-GOALS-002_PLANNING_TARGET_AND_PROJECTION_SANDBOX_BOUNDARY_CONTRACT.md
- 10-domains/computation/ZPE-COMP-002_OPERATIONAL_FORMULA_AND_DERIVED_METRIC_CALCULATION_CONTRACT.md
- 10-domains/outputs/ZPE-OUTPUT-002_DERIVED_VALUE_SHARED_OUTPUT_CONSUMPTION_CONTRACT.md
- app/src/roster-rep-status/README.md
- app/src/roster-rep-status/prototype-surface.tsx
- app/src/roster-rep-status/daily-action.ts
- app/src/roster-rep-status/daily-action-control.tsx
- app/src/roster-rep-status/daily-action-control.module.css

SUPERSEDES:
- SAME_DOC_ID_VERSION_0.1

SUPERSEDED_BY:
- NONE

ACTIVE_AMENDMENTS:
- ZPE-BUILD-087

TAGS:
- BUILD_READINESS
- PRODUCT_SURFACE
- PAGE_DEFINITION
- ACTIVITY_PAGE
- DAILY_ACTIVITY_ROW
- REP_FACING_ACTIVITY
- ROW_REVIEW
- ROW_STATUS_MARKERS
- TODAY_ROW
- SELF_EDIT_WINDOW
- ADMIN_AMENDMENT
- HOUSEHOLD_DETAIL
- AUDIT_TRACE
- ACTIVITY_METRICS
- PROTECTED_STATES
- SOURCE_ONLY
- NON_AUTHORIZATION

---

SECTION_ID: B061_PURPOSE
SECTION_TYPE: PURPOSE
SECTION_SCOPE:
- ACTIVITY_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

STATEMENT:
ZPE-BUILD-061 defines the source-only page definition contract for Activity, the future rep-facing daily activity row review page. Activity helps a rep review one source-defined activity row per affected rep and effective activity date, see which row is today, distinguish clean official rows from rows needing attention, understand recent self-edit boundaries, identify older rows that require future admin amendment, identify Household Detail requirements, and inspect source-defined audit or trace context without creating a route, page shell, runtime behavior, schema, API, auth, security, formula, analytics, report, export, compensation, CRM, Allstate, production ingestion, implementation prompt, implementation planning approval, or implementation execution approval.

SKELETON_CHECKPOINT:
B061 purpose; source-only non-authorization boundary; Activity page identity; relationship to Activity domain source; relationship to Rep Home; relationship to Rep Stats; relationship to Goals; audience and job-to-be-done; daily activity row model; required row metric fields; today-row highlight boundary; row status/action marker boundary; clean official row default behavior; recent self-edit window; older-row admin amendment boundary; Household Detail requirement when Total Households Sold is 3 or more; Household Detail admin/month-end review future need; row state/protected-state behavior; audit/trace context; metric-definition non-duplication boundary; calculation/formula non-ownership boundary; report/export/leaderboard/compensation/CRM/Allstate non-ownership boundary; future admin amendment surface boundary; future implementation/data/auth/source needs; explicit blocked behavior; validation and human review boundary; acceptance criteria; final rule.

GOALS:
- DEFINE_ACTIVITY_PAGE_IDENTITY
- DEFINE_REP_FACING_DAILY_ACTIVITY_ROW_REVIEW_RESPONSIBILITY
- DEFINE_ROW_LEVEL_REVIEW_BOUNDARY_WITHOUT_IMPLEMENTATION_AUTHORITY
- DEFINE_EXPECTED_ACTIVITY_ROW_METRIC_FIELDS
- DEFINE_TODAY_ROW_HIGHLIGHT_AS_PAGE_CONCEPT_ONLY
- DEFINE_CLEAN_OFFICIAL_ROW_QUIET_DEFAULT_BEHAVIOR
- DEFINE_STATUS_ACTION_MARKER_CONCEPTS_FOR_NON_STANDARD_OR_ACTION_NEEDED_ROWS
- DEFINE_RECENT_SELF_EDIT_WINDOW_BOUNDARY
- DEFINE_OLDER_ROW_ADMIN_AMENDMENT_FUTURE_SURFACE_BOUNDARY
- DEFINE_HOUSEHOLD_DETAIL_REQUIREMENT_BOUNDARY
- PRESERVE_ACTIVITY_DOMAIN_WORKFLOW_METRIC_AND_AUDIT_AUTHORITY
- PRESERVE_REP_HOME_REP_STATS_AND_GOALS_PAGE_OWNERSHIP
- PREVENT_SCHEMA_AUTH_FORMULA_ANALYTICS_REPORT_EXPORT_LEADERBOARD_COMPENSATION_CRM_ALLSTATE_AND_IMPLEMENTATION_DRIFT

NON_GOALS:
- DEFINE_ROUTE_OR_DURABLE_PAGE_SHELL
- DEFINE_FRONTEND_OR_BACKEND_IMPLEMENTATION
- DEFINE_FIRESTORE_SCHEMA_PROVIDER_COLLECTION_FIELD_DTO_API_OR_SERVER_ACTIONS
- DEFINE_AUTHENTICATION_AUTHORIZATION_SECURITY_RULES_OR_ROUTE_GUARDS
- DEFINE_EDITABLE_CELL_SAVE_BUTTON_OR_MUTATION_IMPLEMENTATION
- DEFINE_ADMIN_AMENDMENT_IMPLEMENTATION
- DEFINE_AUDIT_TABLE_LEDGER_SCHEMA_OR_HOUSEHOLD_DETAIL_STORAGE
- DEFINE_METRIC_MEANINGS_OR_EXECUTABLE_FORMULAS
- DEFINE_ANALYTICS_CHARTS_PERSONAL_BESTS_ACHIEVEMENTS_OR_SELF_COMPARISON
- DEFINE_GOAL_PLANNING_PRIVATE_TARGET_EDITING_OR_WHAT_IT_TAKES_PROJECTIONS
- DEFINE_REPORTS_EXPORTS_LEADERBOARD_COMPENSATION_CRM_ALLSTATE_OR_PRODUCTION_INGESTION
- AUTHORIZE_IMPLEMENTATION_PLANNING_EXECUTION_APPROVAL_MERGE_AUTO_APPROVAL_OR_AUTO_MERGE

DOCTRINE:
Activity page definition is a product-surface source contract only. It may define what a future Activity page must help a rep review at row level, but it does not authorize implementation or promote any adjacent value into official workflow, schema, authorization, formula, analytics, report/export, leaderboard, compensation, CRM, Allstate, production, approval, or merge truth.

---

SECTION_ID: SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY
- IMPLEMENTATION_CONTROL

BOUNDARY_RULE:
This contract is source-only and does not authorize route creation, route rename, durable shell creation, React component work, CSS work, runtime behavior, Firestore/provider/schema/collection/field/DTO/API/server-action design, authentication implementation, authorization implementation, security rule work, route guards, editable-cell implementation, save-button implementation, admin amendment implementation, audit table implementation, Household Detail storage design, package/config/dependency/lock-file changes, generated inventory commits, executable tests, deployment, production data ingestion, implementation prompt creation, implementation planning approval, implementation execution approval, approval, merge, auto-approval, or auto-merge.

BOUNDARY_RULE:
Validation success, branch creation, commit creation, PR creation, workflow success, or generated governance output is evidence only. It does not approve this source, promote this source, approve implementation planning, approve implementation execution, approve merge, or approve product behavior.

BOUNDARY_RULE:
Future implementation work may cite this contract only after human review and after the then-current repository routing confirms a defined target scope and owning source separately authorizes the required implementation lane.

FINAL_RULE:
If a future request treats B061 as approval to build the Activity route, shell, data layer, auth layer, schema layer, editable-row behavior, admin amendment behavior, audit table, Household Detail storage, formula layer, analytics layer, reports, exports, leaderboard, compensation, CRM, Allstate integration, or production ingestion, the request must be classified as outside B061 authority and routed to owning source plus explicit human approval.

---

SECTION_ID: ACTIVITY_PAGE_IDENTITY_AND_LIFECYCLE_STATE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_PAGE_DEFINITION
- PAGE_LIFECYCLE_STATE

PAGE_IDENTITY:
PAGE_NAME: Activity
PAGE_CATEGORY: REP_FACING_ACTIVITY_ROW_REVIEW_PAGE
PRIMARY_ACTOR: REP
PRIMARY_SCOPE: OWN_REP_ACTIVITY_ROWS
PRIMARY_PERIOD_CONTEXT: CURRENT_MONTH_AND_RECENT_ACTIVITY_HISTORY_WITH_SOURCE_DEFINED_LIMITS
PAGE_LIFECYCLE_STATE: DEFINED_SOURCE_ONLY_NOT_SHELL_READY

IDENTITY_RULE:
Activity is the product page name for this page definition.

IDENTITY_RULE:
Activity Review may be used only as a descriptive phrase when needed for row-level review, late-entry, correction, audit, or reconciliation context. It must not be treated as the product page identity for B061.

IDENTITY_RULE:
Activity is the rep-facing daily activity row review page. It shows one source-defined activity row per affected rep and effective activity date, highlights today, keeps clean official rows visually quiet, marks only rows needing attention or non-standard state, identifies recent self-edit boundaries, and routes older changes to future admin amendment with audit trail.

IDENTITY_RULE:
Activity is not a passive analytics page. Rep Stats owns analytics; Activity owns row-level review and source-defined edit/amendment boundaries.

LIFECYCLE_RULE:
The current lifecycle state is source-defined page contract only. It is not route-ready, shell-ready, data-ready, auth-ready, schema-ready, formula-ready, report-ready, admin-amendment-ready, or implementation-ready.

---

SECTION_ID: RELATIONSHIP_TO_ACTIVITY_DOMAIN_SOURCE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_DOMAIN_HANDOFF
- ACTIVITY_WORKFLOW_AUTHORITY_BOUNDARY

RELATIONSHIP_RULE:
ZPE-ACTIVITY-001 owns activity entry/edit workflow, permission, validation, optimistic display, official completion, shared visibility, failure, refresh, and audit trace requirements.

RELATIONSHIP_RULE:
B061 may define Activity page responsibilities around row review, page-level recent self-edit boundaries, older-row amendment routing, row action state, Household Detail requirements, and audit/trace display context. B061 must not supersede ZPE-ACTIVITY-001 workflow authority.

RELATIONSHIP_RULE:
ZPE-ACTIVITY-002 owns the activity metric boundary framework, including metric category and value-boundary concepts.

RELATIONSHIP_RULE:
ZPE-ACTIVITY-006 owns activity/business metric identities and business meanings. B061 may list expected row metric fields for Activity display, but it must not redefine those metric meanings or formulas.

RELATIONSHIP_RULE:
If Activity needs a metric identity, permission condition, validation condition, official completion condition, trace requirement, row state, or workflow behavior not defined by ACTIVE source, the result is a source gap, not local Activity page invention.

---

SECTION_ID: RELATIONSHIP_TO_REP_HOME
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_HOME_HANDOFF
- PAGE_RESPONSIBILITY_BOUNDARY

RELATIONSHIP_RULE:
Rep Home owns daily focus and same-day quick-entry context where separately authorized by source.

RELATIONSHIP_RULE:
Activity owns broader row-level activity review, recent self-edit context, row action state, Household Detail requirement review, and audit/trace review context.

RELATIONSHIP_RULE:
Activity must not become Rep Home, the one-primary-focus surface, the same-day quick-entry authority source, or the daily coaching/focus interpretation surface.

---

SECTION_ID: RELATIONSHIP_TO_REP_STATS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_STATS_HANDOFF
- ANALYTICS_NON_OWNERSHIP_BOUNDARY

RELATIONSHIP_RULE:
Rep Stats owns analytics, charts, period views, personal bests, achievements, self-comparison, grouping/filtering, complex analytics outputs, and trusted personal number review.

RELATIONSHIP_RULE:
Activity owns row-level activity review, recent self-edit boundary, row action state, Household Detail requirement review, and audit/trace context.

RELATIONSHIP_RULE:
Activity must not become the analytics page. It must not define charts, trends, personal bests, achievements, self-comparison, complex analytics, grouping/filtering, or generated insight summaries.

RELATIONSHIP_RULE:
Rep Stats may hand off to Activity when a rep needs row history, row correction context, late-entry context, audit context, source trace context, missing detail, locked-row context, or amendment routing.

---

SECTION_ID: RELATIONSHIP_TO_GOALS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- GOALS_HANDOFF
- GOAL_PLANNING_NON_OWNERSHIP_BOUNDARY

RELATIONSHIP_RULE:
Goals owns official goal planning, private monthly target planning, what-it-takes projection output framing, baseline-window planning controls, one-active-assumption planning behavior, reset behavior, and goal setup/mutation boundaries.

RELATIONSHIP_RULE:
Activity may include source-defined activity row values that are also goal-bearing metrics, but Activity does not become the goal-planning page.

RELATIONSHIP_RULE:
Activity must not define official goal setup, official goal mutation, private target editing, what-it-takes projections, baseline-window controls, planning assumptions, planning reset, or goal-planning formula behavior.

---

SECTION_ID: NAVIGATION_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- NAVIGATION_NON_OWNERSHIP
- PAGE_HANDOFF_BOUNDARY

NAVIGATION_RULE:
B061 does not define top navigation, tabs, handoff buttons, page links, route structure, route names, route creation, route rename, or navigation UI.

NAVIGATION_RULE:
Adjacent page relationships in B061 identify responsibility boundaries only. They do not authorize navigation implementation or route availability.

---

SECTION_ID: ACTIVITY_PAGE_AUDIENCE_AND_JOB_TO_BE_DONE
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REP_FACING_ACTIVITY_PAGE
- JOB_TO_BE_DONE

AUDIENCE:
PRIMARY_AUDIENCE: REP
PRIMARY_REVIEW_SCOPE: OWN_REP_ACTIVITY_ROWS_WHERE_VISIBILITY_IS_SOURCE_DEFINED
SECONDARY_AUDIENCE: FUTURE_AUTHORIZED_ADMIN_OR_SUPPORT_REVIEWER_ONLY_WHEN_SOURCE_DEFINES_IT

JOB_TO_BE_DONE:
- Help a rep answer what activity rows exist for that rep.
- Help a rep answer what the rep entered or what activity values are recorded for each date.
- Help a rep identify which row is today.
- Help a rep identify which rows are clean and need no attention.
- Help a rep identify which rows need action.
- Help a rep identify which rows are locked because they are outside the rep self-edit window.
- Help a rep identify which rows are pending, failed, stale, amended, missing required detail, or not entered.
- Help a rep understand whether a row is within the recent self-edit boundary where permission and validation may allow self-edit.
- Help a rep understand whether a row requires future admin amendment.
- Help a rep identify whether a row requires Household Detail because Total Households Sold is 3 or more.
- Help a rep inspect what source-defined trace or audit context is available for a row.

SUPPORTED_DECISION:
- Decide whether a visible row needs no attention.
- Decide whether the current row needs review.
- Decide whether the rep should conceptually supply source-defined missing detail.
- Decide whether the row is too old for rep self-edit and needs future admin amendment.
- Decide whether the row is pending, failed, stale, not entered, locked, amended, recalculation pending, unresolved, unavailable, or otherwise protected.

NOT_SUPPORTED_DECISION:
- Assign work.
- Approve or reject activity.
- Confirm official activity.
- Mutate official activity records.
- Approve corrections.
- Run analytics.
- Plan goals.
- Rank, score, compensate, bonus, pay, report, export, CRM-update, or Allstate-update a row.

---

SECTION_ID: DAILY_ACTIVITY_ROW_MODEL
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DAILY_ACTIVITY_ROW_REVIEW_BOUNDARY
- ROW_MODEL_BOUNDARY

ROW_MODEL_RULE:
B061 defines a page-level row model concept only. It does not define implementation schema, Firestore collection names, fields, DTOs, payloads, API responses, server actions, database indexes, cache models, or UI component props.

DAILY_ACTIVITY_ROW:
ONE_ROW_REPRESENTS:
- one affected rep
- one effective activity date
- source-defined daily activity metric values
- source-defined row state or protected state
- source-defined audit or trace context where available

ROW_IDENTITY_RULE:
One visible Activity row should represent one affected rep and one effective activity date. A row must not silently merge multiple dates, multiple affected reps, or unresolved amendment contexts into one untraceable display value.

ROW_VALUE_RULE:
Displayed row values are source-defined row values. UI display alone does not make values official, editable, completed, report-ready, export-ready, compensation-ready, CRM-ready, Allstate-ready, or production-ingested.

AMENDMENT_HANDOFF:
Read B087_SETUP_SURFACE_AMENDMENT for the bounded table presentation that hides unused weekend and named-holiday dates. This visibility handoff does not remove saved records, merge row identities, clear drafts or change Activity officiality and eligibility.

---

SECTION_ID: REQUIRED_ROW_METRIC_FIELDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DAILY_ACTIVITY_ROW_REVIEW_BOUNDARY
- ACTIVITY_METRIC_DISPLAY_BOUNDARY

REQUIRED_DISPLAYED_ROW_METRIC_FIELD:
- Date
- Calls
- Talk Time
- Policy Quotes
- Sold Policies
- Sold Allstate Items
- Sold Non-Allstate Items
- Sold Allstate Premium
- Sold Non-Allstate Premium
- Total Households Sold
- Bundled Households
- Financial Services Referrals
- Household Detail

FIELD_RULE:
Household Detail is conditionally required when source-defined by the household threshold rule in B061.

FIELD_RULE:
The required field list identifies expected Activity row display responsibilities only. It does not define field names, storage names, DTO names, data types, validation code, table layout, column order, responsive behavior, query behavior, formulas, or implementation.

FIELD_RULE:
Metric identity and business meaning for Calls, Talk Time, Policy Quotes, Sold Policies, Sold Allstate Items, Sold Non-Allstate Items, Sold Allstate Premium, Sold Non-Allstate Premium, Total Households Sold, Bundled Households, and Financial Services Referrals remain owned by activity/business metric source.

---

SECTION_ID: ENTRY_NOTE_NON_DEFAULT_COLUMN_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- DAILY_ACTIVITY_ROW_REVIEW_BOUNDARY
- COLUMN_DISCIPLINE

ENTRY_NOTE_RULE:
Entry Note is not part of the default Activity page row model.

ENTRY_NOTE_RULE:
Activity already has many required row fields. Generic notes are not a core expected workflow for the default row.

ENTRY_NOTE_RULE:
If notes are needed later, they must route to future source-defined expanded row detail, admin amendment note, or audit context. They must not be invented as a default Activity row column by B061.

HOUSEHOLD_DETAIL_DISTINCTION_RULE:
Household Detail is separately representable from generic notes because it has a specific source-level threshold requirement and future admin/month-end review need.

---

SECTION_ID: TODAY_ROW_HIGHLIGHT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- TODAY_ROW_HIGHLIGHT_BOUNDARY
- PAGE_CONCEPT_ONLY

TODAY_ROW_RULE:
Activity should visually distinguish the row for today.

BOUNDARY_RULE:
Today-row highlight is a page concept only. B061 does not define CSS, class names, color, layout, component hierarchy, table behavior, responsive behavior, animation, iconography, or implementation.

BOUNDARY_RULE:
Today-row highlight does not make the row official, editable, completed, report-ready, export-ready, compensation-ready, CRM-ready, Allstate-ready, or production-ingested.

BOUNDARY_RULE:
Today-row highlight may coexist with other row action markers if source-defined row state requires attention.

---

SECTION_ID: ROW_STATUS_ACTION_MARKER_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ROW_STATUS_MARKER_BOUNDARY
- ROW_ACTION_STATE_BOUNDARY

MARKER_RULE:
Rows should be visually clean by default.

MARKER_RULE:
If a row is official, complete, current, and requires no action, the row should not need a visible status pill or marker.

MARKER_RULE:
Status/action markers appear only when a row is today, non-standard, unresolved, locked, failed, amended, stale, pending, missing required detail, not entered, recalculation pending, or otherwise needs attention.

ALLOWED_FUTURE_MARKER_CONCEPT:
- Today
- Action Needed
- Missing Household Detail
- Pending
- Failed
- Locked
- Amended
- Stale
- Not Entered
- Recalculation Pending

BOUNDARY_RULE:
Markers and pills are page concepts only. B061 does not define exact visual style, color, CSS, component, layout, icon, badge system, sort behavior, filter behavior, or interaction behavior.

BOUNDARY_RULE:
B061 does not require every row to display a status pill.

BOUNDARY_RULE:
B061 does not require an Official pill by default on clean official rows unless future source explicitly changes that UI convention.

---

SECTION_ID: CLEAN_OFFICIAL_ROW_DEFAULT_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CLEAN_OFFICIAL_ROW_DEFAULT_BEHAVIOR
- ACTIVITY_ROW_STATUS_MARKER_BOUNDARY

CLEAN_ROW_RULE:
A clean official row should be visually quiet by default.

CLEAN_ROW_RULE:
Clean official row means the row is source-defined as official, complete, current, not stale, not unresolved, not failed, not pending, not locked for an action that needs rep attention, not amended in a way that requires review, not missing required detail, not recalculation pending, and not otherwise source-defined as needing action.

CLEAN_ROW_RULE:
Quiet default behavior does not hide required row values, trace availability, protected state, or required review context when owning source says a row needs attention.

AMENDMENT_HANDOFF:
B087_SETUP_SURFACE_AMENDMENT controls the bounded unused-date table visibility rule. Quiet presentation alone does not authorize hiding saved content, draft or recovery context, or a row needing attention; preserve the owning rule's distinctions between explicit saved zero, not entered and unavailable.

---

SECTION_ID: RECENT_SELF_EDIT_WINDOW_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_ROW_EDIT_WINDOW_BOUNDARY
- RECENT_SELF_EDIT_BOUNDARY

SELF_EDIT_WINDOW_RULE:
Reps may self-edit their own Activity rows for the current month plus previous two calendar months where permission and validation allow.

SELF_EDIT_WINDOW_RULE:
Rows older than the current month plus previous two calendar months are not rep-self-editable by default.

SELF_EDIT_WINDOW_RULE:
Older rows require future admin amendment.

SELF_EDIT_WINDOW_RULE:
The self-edit window is page/source doctrine only. It does not authorize implementation, schema, auth, security, validation code, backend mutation, editable cells, forms, save buttons, API routes, server actions, Firestore writes, audit tables, or production persistence.

SELF_EDIT_WINDOW_RULE:
ZPE-ACTIVITY-001 permission and validation boundaries still control whether an edit can become official.

TRACE_RULE:
The initiating actor and affected rep must remain traceable before official completion.

TIME_BOUNDARY_RULE:
ZPE-TIME-001 owns operational calendar and period semantics. B061 does not define calendar implementation, timezone code, workday logic, month-boundary code, late-entry windows, close-window behavior, or date-range querying.

---

SECTION_ID: FIELD_EDITABILITY_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FIELD_EDITABILITY_BOUNDARY
- ACTIVITY_ROW_EDIT_WINDOW_BOUNDARY

EDITABILITY_RULE:
Within the recent self-edit window, reps may eventually edit standard row activity fields where source-defined permission and validation allow.

EDITABILITY_RULE:
B061 does not lock specific standard row fields unless ACTIVE source requires that restriction.

EDITABILITY_RULE:
Future source may restrict fields or make certain fields admin-only.

EDITABILITY_RULE:
B061 does not authorize editable cells, row forms, field-level UI controls, save buttons, drafts, optimistic mutation implementation, backend mutation, validation implementation, permission implementation, or audit implementation.

OFFICIALITY_RULE:
A changed display value, clicked submit control, successful client validation, personal optimistic display, or refresh does not make activity official. Official completion requires owning workflow authority under activity source.

---

SECTION_ID: OLDER_ROW_ADMIN_AMENDMENT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_AMENDMENT_FUTURE_SURFACE_BOUNDARY
- ACTIVITY_ROW_EDIT_WINDOW_BOUNDARY

OLDER_ROW_RULE:
Activity should identify that rows older than the current month plus previous two calendar months require future admin amendment by default.

FUTURE_ADMIN_AMENDMENT_RULE:
Future admin amendment source or surface may allow admins to amend any date for any rep, including rows outside the rep self-edit window.

AUDIT_TRAIL_RULE:
Admin amendment must preserve audit trail.

ADMIN_AMENDMENT_AUDIT_TRACE_MINIMUM:
- initiating actor
- affected rep
- effective activity date
- activity action type
- submitted values
- official completion outcome
- official completion timing or ordering context
- replacement, correction, or amendment context where applicable
- failure context where source requires it

BOUNDARY_RULE:
B061 does not define the admin amendment page, route, component, implementation, permission table, schema, API, security rule, audit table, report/export behavior, or production ingestion behavior.

---

SECTION_ID: HOUSEHOLD_DETAIL_REQUIREMENT_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOUSEHOLD_DETAIL_REQUIREMENT_BOUNDARY
- DAILY_ACTIVITY_ROW_REVIEW_BOUNDARY

HOUSEHOLD_DETAIL_THRESHOLD_RULE:
If Total Households Sold is 3 or more on a daily Activity row, the row requires Household Detail.

HOUSEHOLD_DETAIL_RULE:
Use the term Household Detail for this requirement.

HOUSEHOLD_DETAIL_RULE:
Household Detail may include household names or equivalent source-defined household detail.

HOUSEHOLD_DETAIL_RULE:
The exact field shape, schema, privacy handling, storage, validation implementation, admin display implementation, and audit implementation are future source or implementation concerns.

ACTION_RULE:
A row with Total Households Sold >= 3 and missing Household Detail should be marked as needing action.

ACTION_RULE:
The row should show an Action Needed or Missing Household Detail marker.

ACTION_RULE:
The rep should be prompted conceptually to add Household Detail.

ACTION_RULE:
The row should remain action-needed until Household Detail is supplied or otherwise resolved by source-defined workflow.

REPRESENTATION_RULE:
Household Detail must be separately representable from generic notes so it can be reviewed cleanly later.

BOUNDARY_RULE:
B061 does not define Household Detail schema, storage, privacy implementation, UI component, row expansion, modal behavior, field validation implementation, persistence, report/export behavior, or admin review implementation.

---

SECTION_ID: HOUSEHOLD_DETAIL_ADMIN_MONTH_END_REVIEW_FUTURE_NEED
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- HOUSEHOLD_DETAIL_REQUIREMENT_BOUNDARY
- FUTURE_SOURCE_GAP

FUTURE_SOURCE_NEED:
Future admin/month-end review surface must be able to surface rows requiring Household Detail and the submitted Household Detail clearly for Howie/admin review.

BOUNDARY_RULE:
B061 does not define the admin page, admin route, admin component, month-end report, export, Howie-specific role authorization, schema, storage, privacy implementation, query implementation, or runtime implementation.

BOUNDARY_RULE:
This is a future source need and product requirement, not implementation approval.

---

SECTION_ID: ROW_STATE_AND_PROTECTED_STATE_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ROW_STATE_BOUNDARY
- PROTECTED_STATE_BOUNDARY

POSSIBLE_ROW_STATE_OR_PROTECTED_CONTEXT:
- official
- pending
- submitted
- optimistic/personal-only
- failed
- locked
- amended
- missing required detail
- stale
- not entered
- not yet updated
- unavailable
- unresolved
- invalidated
- recalculation pending
- not computable

ROW_STATE_RULE:
Clean official rows should be quiet by default.

ROW_STATE_RULE:
Non-standard, unresolved, failed, pending, locked, stale, missing-detail, or action-needed rows should be visibly distinguishable.

PROTECTED_STATE_RULE:
Missing, unknown, stale, not-updated, unavailable, unresolved, invalidated, recalculation-pending, and not-computable values must not be silently displayed as zero.

OFFICIALITY_RULE:
UI display alone does not make activity official.

OFFICIALITY_RULE:
Submit clicked does not make activity official.

OFFICIALITY_RULE:
Personal optimistic display does not make activity official.

OFFICIALITY_RULE:
Refresh does not make activity official.

OFFICIALITY_RULE:
Official completion requires owning workflow authority.

AMENDMENT_HANDOFF:
Apply the unused-weekend and named-holiday table visibility rule only within B087_SETUP_SURFACE_AMENDMENT. A failed, pending or incomplete read does not establish an unused date; saved content, drafts and required review or recovery states retain the visibility required by that owner. Hiding a date does not convert missing or unavailable values to zero or change authoritative row state.

---

SECTION_ID: AUDIT_TRACE_CONTEXT
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ACTIVITY_AUDIT_TRACE_DISPLAY_BOUNDARY
- TRACE_CONTEXT_BOUNDARY

TRACE_CONTEXT_RULE:
Activity may show source-defined trace context for a row.

TRACE_CONTEXT_MAY_INCLUDE:
- who initiated entry, edit, or amendment
- affected rep
- effective date
- action type
- submitted values
- official completion outcome
- official completion timing or ordering context
- replacement, correction, or amendment context where applicable
- failure context where source requires it

BOUNDARY_RULE:
B061 does not define ledger schema, audit table shape, Firestore collection names, payload structure, API shape, event stream, queue, UI implementation, trace detail panel, route, export, report, or production ingestion behavior.

BOUNDARY_RULE:
Trace context is source-defined display context only unless future source authorizes workflow behavior.

---

SECTION_ID: METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- METRIC_DEFINITION_NON_DUPLICATION_BOUNDARY
- ACTIVITY_METRIC_DISPLAY_BOUNDARY

METRIC_DEFINITION_RULE:
Activity consumes official and team-standard metric identities from activity source.

METRIC_DEFINITION_RULE:
Activity must not redefine what counts as calls, quotes, talk time, Sold Allstate Items, sold policies, premiums, households, bundled households, financial services referrals, or any other source-defined metric.

METRIC_DEFINITION_RULE:
If metric identity or business meaning is missing, disputed, stale, or incomplete in ACTIVE source, the result is a source gap, not local Activity page invention.

METRIC_DEFINITION_RULE:
B061 may list row metric fields required for Activity review. That list is a page display requirement, not metric-definition authority.

---

SECTION_ID: CALCULATION_FORMULA_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- CALCULATION_FORMULA_NON_OWNERSHIP_BOUNDARY
- DERIVED_VALUE_BOUNDARY

CALCULATION_RULE:
ZPE-COMP-002 owns operational formula and derived metric calculation semantics.

OUTPUT_RULE:
ZPE-OUTPUT-002 owns derived-value shared output consumption boundaries.

NON_OWNERSHIP_RULE:
Activity does not define executable formulas, aggregation methods, denominator rules, conversion formulas, trend formulas, close-ratio formulas, pace formulas, projection formulas, report calculations, export calculations, leaderboard formulas, compensation formulas, CRM calculations, Allstate calculations, or production ingestion calculations.

NON_OWNERSHIP_RULE:
Activity may display source-defined row values, but it must not invent formula behavior to make a row appear complete, current, official, report-ready, export-ready, compensation-ready, CRM-ready, Allstate-ready, or production-ingested.

---

SECTION_ID: REPORT_EXPORT_LEADERBOARD_COMPENSATION_CRM_ALLSTATE_NON_OWNERSHIP_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- REPORT_EXPORT_NON_OWNERSHIP
- LEADERBOARD_COMPENSATION_CRM_ALLSTATE_NON_OWNERSHIP

NON_OWNERSHIP_RULE:
Activity does not define report behavior, export behavior, month-end report implementation, report eligibility, report distribution, export format, shared dashboard truth, leaderboard ranking, leaderboard scoring, competition scoring, compensation, bonus, payout, commission, pay-plan truth, CRM behavior, Allstate integration, production ingestion, or real data handling.

NON_OWNERSHIP_RULE:
Activity row review must not be treated as report-ready, export-ready, leaderboard-ready, compensation-ready, CRM-ready, Allstate-ready, or production-ready truth without owning source.

NON_OWNERSHIP_RULE:
Household Detail future admin/month-end review need does not define a month-end report or export.

---

SECTION_ID: FUTURE_ADMIN_AMENDMENT_SURFACE_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- ADMIN_AMENDMENT_FUTURE_SURFACE_BOUNDARY
- FUTURE_SOURCE_GAP

FUTURE_SURFACE_NOTE:
Future admin amendment may require a separate admin page, admin route, admin workflow, or admin/month-end review surface.

FUTURE_SURFACE_RULE:
That future surface must preserve actor, affected rep, effective date, action type, submitted values, official completion outcome, timing or ordering context, replacement/correction/amendment context, and source-required failure context.

NON_OWNERSHIP_RULE:
B061 does not define the future admin amendment page identity, route, route guard, role model, permission table, workflow, validation, audit table, schema, API, storage, report/export behavior, or implementation.

---

SECTION_ID: FUTURE_IMPLEMENTATION_DATA_AUTH_SOURCE_NEEDS
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- FUTURE_SOURCE_GAPS
- NON_AUTHORIZATION_BOUNDARY

FUTURE_SOURCE_NEED:
Activity workflow source may need to define row state behavior, row editability, edit validation, official completion outcomes, failure modes, replacement/correction/amendment behavior, and audit trace requirements before implementation planning.

FUTURE_SOURCE_NEED:
Authorization source must define any future visibility or action eligibility for own-rep row review, recent self-edit behavior, admin amendment, Household Detail review, support diagnostics, or admin/month-end review.

FUTURE_SOURCE_NEED:
Data/persistence source must define any durable Activity row representation, Household Detail representation, audit trail representation, production persistence, browser storage, Firestore provider, collections, fields, DTOs, APIs, server actions, indexes, or payloads.

FUTURE_SOURCE_NEED:
Computation/output source must define any derived row values, freshness values, recalculation pending semantics, report/export consumption, shared dashboard consumption, or downstream output behavior.

FUTURE_SOURCE_NEED:
Future admin amendment source must define amendment page identity, workflow, mutation authority, validation, audit, visibility, and implementation authority before admin amendment implementation is planned.

FUTURE_SOURCE_NEED:
Future Household Detail source may need to define exact detail shape, privacy handling, storage, review behavior, admin/month-end review behavior, and resolution semantics before implementation.

NON_AUTHORIZATION_RULE:
Naming a future source need here is blocker classification and routing guidance only. It is not an implementation task, implementation plan, implementation prompt, or execution approval.

---

SECTION_ID: IMPLEMENTATION_EVIDENCE_NON_CONTROLLING_BOUNDARY
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- IMPLEMENTATION_EVIDENCE_BOUNDARY
- NON_CONTROLLING_CONTEXT

EVIDENCE_RULE:
Implementation evidence under `app/src/roster-rep-status/**` is non-controlling prototype evidence only.

EVIDENCE_RULE:
Prototype files may show current local/synthetic Rep Home, daily action, same-day input, focus interpretation, planning target, activity snapshot, or handoff language. They must not define Activity doctrine, production behavior, schema, route, formula, auth, security, report/export truth, leaderboard truth, compensation truth, CRM behavior, Allstate behavior, real data handling, or implementation authority.

EVIDENCE_RULE:
If prototype/app evidence conflicts with ACTIVE source, ACTIVE source controls.

---

SECTION_ID: EXPLICIT_BLOCKED_BEHAVIOR
SECTION_TYPE: CONTRACT
SECTION_SCOPE:
- EXPLICIT_BLOCKED_BEHAVIOR
- DRIFT_CONTROL

BLOCKED_BEHAVIOR:
- Creating or renaming routes from B061.
- Creating a durable Activity page shell from B061.
- Modifying frontend implementation from B061.
- Modifying backend implementation from B061.
- Defining runtime behavior from B061.
- Defining Firestore, provider, schema, collection, field, DTO, API, or server-action design from B061.
- Defining auth, security, route guards, or security rules from B061.
- Implementing editable cells or save buttons from B061.
- Implementing admin amendment from B061.
- Implementing audit tables or ledger schemas from B061.
- Designing Household Detail storage from B061.
- Defining report/export behavior or month-end admin report implementation from B061.
- Defining metric definitions or business meanings from B061.
- Defining executable formulas from B061.
- Defining analytics, charts, personal bests, achievements, self-comparison, or complex analytics from B061.
- Defining goal planning, private target editing, or what-it-takes projections from B061.
- Defining leaderboard scoring/ranking from B061.
- Defining compensation, bonus, payout, commission, or pay-plan truth from B061.
- Defining shared dashboard truth from B061.
- Defining CRM or Allstate integration from B061.
- Defining production data ingestion from B061.
- Creating an implementation prompt from B061.
- Treating validation, workflow success, branch creation, commit creation, PR creation, source maturity, or source readiness as PR approval, merge approval, implementation planning approval, implementation execution approval, auto-approval, or auto-merge.

HIGH_RISK_LANGUAGE_BLOCK:
- "Activity saves production records"
- "Activity authorizes editing"
- "Activity defines the schema"
- "Activity confirms official state"
- "Activity creates official activity"
- "Activity approves correction"
- "Activity exports month-end household details"
- "Howie can view this report"
- "Rep can edit any date"
- "Official because the row changed"
- "Submitted means official"
- "Today row is official"
- "Missing value is zero"
- "Activity authorizes implementation"

ALLOWED_PRODUCT_LANGUAGE_EXAMPLES:
- "Activity"
- "daily activity row"
- "today row"
- "row needs action"
- "missing household detail"
- "current month plus previous two calendar months"
- "admin amendment"
- "audit trail"
- "trace context"
- "official completion"
- "pending"
- "failed"
- "locked"
- "amended"
- "not entered"
- "stale"
- "source-defined row value"
- "standard activity metric"
- "Household Detail"
- "future admin/month-end review need"

---

SECTION_ID: VALIDATION_AND_HUMAN_REVIEW_BOUNDARY
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- QUALITY_CONTROL
- HUMAN_REVIEW_BOUNDARY

VALIDATION_RULE:
Automated validation, route impact checks, route verification, stale route scans, vocabulary checks, diff checks, branch creation, commit creation, PR creation, or workflow success may provide evidence that this source is well-formed and discoverable, but they do not approve doctrine, source promotion, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.

VALIDATION_RULE:
Human review remains required for this source change, branch/PR approval, source promotion, merge, implementation planning approval, and implementation execution approval.

VALIDATION_RULE:
Changed-file containment for this source PR must remain source-only and must exclude app runtime, route, schema, auth, security, generated inventory staging, test, package, dependency, deployment, CRM, Allstate, report, export, compensation, scoring, leaderboard, executable formula, production ingestion, and implementation prompt artifacts.

---

SECTION_ID: ACCEPTANCE_CHECK
SECTION_TYPE: VALIDATION
SECTION_SCOPE:
- ACTIVITY_PAGE_DEFINITION
- QUALITY_CONTROL

ACCEPTANCE_CRITERIA:
- B061 exists as a source-only Activity page definition.
- The page name is Activity.
- B061 defines Activity as the rep-facing daily activity row review page.
- B061 defines one row per affected rep and effective activity date.
- B061 lists expected standard row metric fields.
- B061 excludes Entry Note from default row columns.
- B061 defines Household Detail as conditionally required when Total Households Sold is 3 or more.
- B061 says Household Detail must be separately representable from generic notes.
- B061 defines today-row highlight as a page concept only.
- B061 says clean official rows should not show status pills by default.
- B061 defines status/action markers only for today, non-standard, action-needed, or protected states.
- B061 defines rep self-edit window as current month plus previous two calendar months where permission and validation allow.
- B061 defines older rows as requiring future admin amendment.
- B061 defines admin amendment future surface and audit-trail needs without implementation.
- B061 preserves ZPE-ACTIVITY-001 workflow authority.
- B061 preserves ZPE-ACTIVITY-006 metric identity authority.
- B061 preserves protected states and prevents missing, stale, unknown, unresolved, unavailable, invalidated, recalculation-pending, and not-computable values from becoming zero.
- B061 blocks implementation, schema, auth/security, formulas, analytics, reports/exports, leaderboard, compensation, CRM, Allstate, production ingestion, approval, merge, auto-approval, and auto-merge.
- Required routing/index/map files are updated.
- Changed-file containment remains source-only.

VALIDATION_STATEMENT:
This document is valid when future AI sessions can identify what Activity owns at row-review level, what Activity does not authorize, what adjacent sources own, what the recent self-edit and older admin-amendment boundaries mean, how Household Detail is required, and why B061 does not authorize implementation planning or execution.

---

SECTION_ID: FINAL_RULE
SECTION_TYPE: INVARIANT
SECTION_SCOPE:
- ACTIVITY_PAGE_DEFINITION
- SOURCE_ONLY_NON_AUTHORIZATION_BOUNDARY

RULE_TYPE: INVARIANT
RULE_ID: B061_ACTIVITY_PAGE_DEFINITION_DOES_NOT_AUTHORIZE_IMPLEMENTATION
APPLIES_TO:
- ACTIVITY_PAGE_DEFINITION
- PRODUCT_SURFACE_PAGE_DEFINITION
- IMPLEMENTATION_CONTROL
STATEMENT: B061 defines the source-only Activity page contract for rep-facing daily activity row review, expected row metric fields, today-row highlight, clean official row quiet default behavior, row status/action markers, recent self-edit window, older-row admin amendment routing, Household Detail requirement, row/protected states, audit/trace context, and adjacent ownership boundaries; it does not authorize route creation, app implementation, schema, auth, security, persistence, editable-cell or save behavior, admin amendment implementation, Household Detail storage, formulas, analytics, reports, exports, leaderboard, compensation, CRM, Allstate integration, production ingestion, implementation planning, implementation execution, approval, merge, auto-approval, or auto-merge.
RATIONALE: Page definition source must be useful for later product work without becoming implementation permission or duplicating activity workflow, metric, formula, authorization, output, or implementation authority.
ENFORCEMENT: Future work must route to this contract for Activity page responsibility claims and must separately obtain owning source plus exact human approval before implementation planning or execution.
